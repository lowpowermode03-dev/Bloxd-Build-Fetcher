export const id = 112;
export const ids = [90, 112, 282];
export const modules = {
  43434: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => sm,
      f: () => tm,
      i: () => Xm,
      k: () => Mm,
      n: () => qm,
      o: () => cm
    });
    var dm = Um(50),
      xm = Um(65),
      Am = Um(3431),
      Dm = Um(3511),
      Bm = Um(13705),
      Pm = Um(2704),
      Lm = Um(5640),
      Fm = Um(2342),
      hm = Um(14),
      bm = Um(483),
      am = Um(1336),
      km = Um(1934),
      Rm = Um(13708),
      lm = (Um(43131), Um(1943)),
      Im = Um(1361);
    const Nm = Object.entries(Am.f),
      sm = 3e4;

    function pm(mm) {
      return (0, Lm.d)("profileEffect_candyCanes2026" === mm && (0, Dm.i)() ? `${mm} from pictures` : mm)
    }

    function Mm(mm) {
      return {
        index: mm,
        look: pm(Nm[mm][0]),
        asTile: !1
      }
    }

    function Km() {
      return null === Pm.gameBridge.untilState("players") ? Pm.gameBridge.latest("players") : null
    }

    function Qm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Km();
      if ("all" === mm || Pm.gameBridge.latest("connectedGame").replay) return Nm.map((mm => {
        let [Hm] = mm;
        return Hm
      }));
      if (null === Hm) return [];
      const Um = new Set;
      for (const Am of Hm.ids) {
        var dm, xm;
        Um.add(null === (dm = Hm.byId[Am]) || void 0 === dm || null === (xm = dm.cosmetics) || void 0 === xm ? void 0 : xm.profileEffect)
      }
      return Nm.flatMap((mm => {
        let [Hm] = mm;
        return Um.has(Hm) ? [Hm] : []
      }))
    }

    function qm(mm) {
      var Hm;
      const Um = Km(),
        dm = Qm(mm, Um).filter((mm => !(0, Lm.l)(pm(mm)))),
        xm = null === Um ? void 0 : function(mm) {
          var Hm, Um, dm;
          return null === mm.localId ? void 0 : null !== (Hm = null === (Um = mm.byId[mm.localId]) || void 0 === Um || null === (dm = Um.cosmetics) || void 0 === dm ? void 0 : dm.profileEffect) && void 0 !== Hm ? Hm : void 0
        }(Um),
        Am = null !== (Hm = dm.find((mm => mm === xm))) && void 0 !== Hm ? Hm : dm[0];
      return void 0 === Am ? void 0 : Nm.findIndex((mm => {
        let [Hm] = mm;
        return Hm === Am
      }))
    }

    function cm() {
      for (const [mm, [Hm]] of Nm.entries()) {
        const Um = (0, Lm.d)(Hm),
          dm = (0, Lm.l)(Um) || (0, Lm.l)((0, Lm.h)(Hm)),
          xm = Mm(mm);
        if (xm.look === Um ? !dm : !(0, Lm.l)(xm.look)) return xm;
        if (!dm) return {
          index: mm,
          look: Um,
          asTile: !0
        }
      }
    }

    function Xm() {
      const [mm, Hm] = (0, dm.useState)(null), Um = (0, dm.useRef)((() => {})), xm = (0, Bm.m)("chat effect", (mm => {
        const dm = "all" === (0, Fm.n)("chatWarm") ? "all" : "present",
          xm = (0, Bm.j)(Object.values(Dm.b), sm, {
            lowPriority: !0
          });
        let Am = "drew",
          Pm = null,
          km = !1,
          lm = !1,
          Im = !1,
          pm = !1,
          Km = !1;
        const Xm = () => {
            var mm;
            if (pm) return;
            pm = !0;
            const Hm = Km ? Am : 0 === Qm(dm).length ? "found no effect worn" : "drew in the join's waits";
            (0, Rm.E)("chat effect", Hm, performance.now() - (null !== (mm = Pm) && void 0 !== mm ? mm : performance.now()))
          },
          tm = () => {
            Im = !1, Xm()
          },
          jm = () => {
            const mm = qm(dm);
            if (void 0 !== mm) return {
              line: Mm(mm),
              why: "worn"
            };
            const Hm = function() {
              const mm = (0, am.F)(hm.d.get("menuStack"));
              return mm === bm.q.CUSTOMISATION || mm === bm.q.COSMETIC_SHOP || mm === bm.q.SEASON_PASS
            }() ? cm() : void 0;
            return void 0 === Hm ? void 0 : {
              line: Hm,
              why: "menu"
            }
          },
          Zm = () => {
            void 0 !== jm() ? (Im = !0, mm.whenIdle((Um => {
              const dm = jm();
              if (void 0 === dm) return Um(), void tm();
              const {
                line: xm,
                why: Am
              } = dm;
              "menu" === Am && Xm();
              const Dm = Nm[xm.index][0],
                Bm = performance.now();
              Hm(xm);
              const Pm = (0, Lm.p)(xm.look);
              mm.afterFrames((() => {
                Hm(null), Pm(), Um(), Km = !0, pm && (0, Rm.e)(Dm, performance.now() - Bm, Am), Zm()
              }))
            }))) : tm()
          };
        Um.current = () => {
          !lm || Im || mm.over() || mm.paused() || Zm()
        }, mm.whenShown((() => {
          Im = !1, lm = !1, Hm(null), Pm ??= performance.now(), xm.then((Hm => {
            mm.over() || mm.paused() || lm || (km || (km = !0, Am = "decoded" === Hm ? "drew" : "drew, its pictures timed out", (0, Rm.f)(dm, Qm("present"))), lm = !0, Um.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, dm.useEffect)((() => Pm.gameBridge.subscribe("players", (() => {
        Um.current()
      }))), []), (0, km.e)("appManagerUpdated|menuStack", (() => {
        Um.current()
      })), xm && null !== mm ? (0, Im.jsx)(tm, {
        ...mm
      }) : null
    }

    function tm(mm) {
      let {
        index: Hm,
        asTile: Um
      } = mm;
      const dm = Nm[Hm];
      if (void 0 === dm) return null;
      const [, Am] = dm;
      return (0, xm.createPortal)((0, Im.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Im.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Im.jsx)(Am, {
            className: Um ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, Im.jsx)("div", {
            className: "TextFromServer",
            children: (0, Im.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, lm.e)())
    }
  },
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  43075: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => jm,
      h: () => cm,
      i: () => Xm,
      l: () => Qm,
      n: () => qm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(5699),
      Bm = Um(483),
      Pm = Um(4965),
      Lm = Um(7083),
      Fm = Um(17),
      hm = Um(2727),
      bm = Um(25),
      am = Um(2755),
      km = Um(14),
      Rm = Um(2663),
      lm = Um(1867),
      Im = Um(13735),
      Nm = Um(2693),
      sm = Um(1471),
      pm = Um(43083),
      Mm = Um(1361);
    const Km = 7e3;

    function Qm() {
      const {
        loadingOverlayVisible: mm,
        menuStack: Hm
      } = (0, km.l)(["loadingOverlayVisible", "menuStack"]), Um = (0, Lm.f)();
      return mm || Hm.length > 0 || Um
    }

    function qm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um;
      const Am = (0, dm.useRef)({
        card: mm,
        ms: 0
      });
      (0, dm.useEffect)((() => {
        if (Hm || null === mm) return;
        Am.current.card !== mm && (Am.current = {
          card: mm,
          ms: 0
        });
        const Um = Am.current,
          dm = performance.now(),
          Dm = setTimeout((() => {
            xm.current()
          }), Km - Um.ms);
        return () => {
          clearTimeout(Dm), Um.ms += performance.now() - dm
        }
      }), [Hm, mm])
    }
    const cm = (0, dm.memo)((function() {
      const {
        isTouchScreen: mm
      } = (0, km.l)(["isTouchScreen"]), Hm = (0, lm.x)();
      (0, Dm.d)();
      const Um = (0, Pm.n)("showBasicMovementControls"),
        [xm, Lm] = (0, dm.useState)("movement"),
        hm = "movement" === xm,
        am = Hm && !1 !== Um;
      (0, dm.useEffect)((() => {
        "padActions" !== xm || am || Lm("done")
      }), [xm, am]);
      const Rm = Qm();
      qm("done" === xm ? null : xm, Rm, (() => {
        Lm("movement" === xm && (0, lm.n)() ? "padActions" : "done")
      }));
      const Im = bm.f.getItem(Bm.gc) > 2,
        Nm = (!mm || Hm) && hm && !1 !== Um,
        sm = "padActions" === xm && am,
        Km = (0, dm.useRef)(null);
      (0, pm.c)(!Im && !Rm && Nm, Km), (0, pm.c)(!Im && !Rm && sm);
      const cm = !Im && Nm;
      return (0, dm.useEffect)((() => {
        cm && !Rm && Fm.l.Oh("controlsTutorialShown", "movement")
      }), [cm, Rm]), Im ? (0, Mm.jsx)(Zm, {
        showingMovementControls: !1
      }) : (0, Mm.jsxs)(Mm.Fragment, {
        children: [Nm ? (0, Mm.jsxs)("div", {
          ref: Km,
          className: Am()("ControlsTutorialDiv", {
            Covered: Rm
          }),
          children: [(0, Mm.jsx)(Xm, {}), (0, Mm.jsx)(jm, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Mm.jsx)(jm, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, sm && (0, Mm.jsx)(tm, {
          covered: Rm
        }), (0, Mm.jsx)(Zm, {
          showingMovementControls: "done" !== xm
        })]
      })
    }));

    function Xm() {
      const mm = (0, lm.x)();
      return (0, Mm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Mm.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), mm && (0, Mm.jsx)(Rm.e, {
          noaAction: "forward"
        }), !mm && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Mm.jsx)(Rm.e, {
              noaAction: "forward"
            })
          }), (0, Mm.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Mm.jsx)(Rm.e, {
              noaAction: "left"
            }), (0, Mm.jsx)(Rm.e, {
              noaAction: "backward"
            }), (0, Mm.jsx)(Rm.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function tm(mm) {
      let {
        covered: Hm
      } = mm;
      const {
        t: Um
      } = (0, sm.I)(), dm = (0, Pm.n)("useInventory");
      return (0, Mm.jsxs)("div", {
        className: Am()("ControlsTutorialDiv", {
          Covered: Hm
        }),
        children: [(0, Mm.jsx)(jm, {
          header: Um("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== dm && (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function jm(mm) {
      let {
        header: Hm,
        noaAction: Um
      } = mm;
      return (0, Mm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Mm.jsx)("div", {
          className: "KeyHeader",
          children: Hm
        }), (0, Mm.jsx)(Rm.e, {
          noaAction: Um
        })]
      })
    }

    function Zm(mm) {
      let {
        showingMovementControls: Hm
      } = mm;
      const {
        isTouchScreen: Um
      } = (0, km.l)(["isTouchScreen"]), xm = (0, lm.x)(), Am = (0, Nm.d)("OpenShop"), [Dm, Bm] = (0, dm.useState)(!1), Lm = `SeenShopControls|${(0,am.g)("connectedGame",(mm=>mm.gameNameWithVariation))}`, Rm = () => (!(0, lm.n)() || null !== (0, Im.c)("OpenShop")) && !bm.f.getItem(Lm) && hm.c.get("shopInfo") && !Hm, sm = () => (Bm(!0), bm.f.setItem(Lm, !0), (0, lm.n)() || Fm.l.Oh("showShopTouchTutorial"), setTimeout((() => {
        Bm(!1)
      }), 7e3));
      (0, dm.useEffect)((() => {
        let mm;
        const Hm = Fm.l.subscribe("showShopTutorial", (() => {
          Rm() && (mm = sm())
        }));
        return () => {
          clearTimeout(mm), Fm.l.unsubscribe(Hm)
        }
      }), [Hm]);
      const pm = (0, dm.useRef)();
      return (0, Pm.l)("currencyAmounts", (mm => {
        if (Rm()) {
          let Um = !1;
          const dm = hm.c.get("shopInfo");
          for (const xm in dm) {
            for (const Am in dm[xm].items) {
              var Hm;
              const Dm = dm[xm].items[Am];
              if (void 0 !== Dm.currency && mm[Dm.currency] && Dm.cost <= mm[Dm.currency].amount && (null === (Hm = Dm.hidden) || void 0 === Hm || !Hm)) {
                Um = !0;
                break
              }
            }
            if (Um) break
          }
          Um && (pm.current = sm())
        }
      })), (0, dm.useEffect)((() => () => {
        clearTimeout(pm.current)
      }), [Hm]), !Dm || xm && !Am ? null : (0, Mm.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Um && !xm ? null : (0, Mm.jsx)(jm, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  43062: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => oN
    });
    Um(43058);
    var dm = Um(2573),
      xm = Um(1972),
      Am = Um(50),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(43067),
      Lm = Um(1934),
      Fm = Um(2660),
      hm = Um(1361);

    function bm() {
      const mm = 2e3,
        [Hm, Um] = (0, Am.useState)(null),
        [dm, xm] = (0, Am.useState)(null),
        Dm = (0, Am.useRef)(null);
      (0, Lm.e)("showBottomMessage", (Hm => {
        let {
          message: Um,
          timeoutLength: dm = mm,
          type: Am,
          raised: Bm
        } = Hm;
        xm({
          message: Um,
          type: Am,
          raised: Bm
        }), clearTimeout(Dm.current), Dm.current = setTimeout((() => {
          xm(null)
        }), dm)
      })), (0, Lm.e)("hideBottomMessage", (mm => {
        xm((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.message) === mm ? null : Hm))
      })), (0, Lm.e)("showPermanentBottomMessage", (mm => {
        Um(mm)
      })), (0, Am.useEffect)((() => ((0, Pm.b)((() => {
        Um(null)
      })), () => {
        clearTimeout(Dm.current)
      })), []);
      const bm = dm || Hm;
      return bm ? (0, hm.jsx)("div", {
        className: Bm()("BottomScreenMessage", bm.type, {
          Raised: bm.raised
        }),
        children: (0, hm.jsx)(Fm.d, {
          text: bm.message
        })
      }) : null
    }
    var am = Um(17),
      km = Um(2704),
      Rm = Um(1997),
      lm = Um(4972);

    function Im() {
      let mm;
      const Hm = () => {
          clearTimeout(mm), mm = setTimeout((() => {
            km.gameBridge.latest("connectedGame").replay || (am.l.Oh("kickedForAfk"), km.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Rm.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Um = () => {
          clearTimeout(mm)
        };
      return window.addEventListener("focus", Um), window.addEventListener("blur", Hm), () => {
        window.removeEventListener("blur", Hm), window.removeEventListener("focus", Um), clearTimeout(mm)
      }
    }
    var Nm = Um(43075),
      sm = Um(14),
      pm = Um(4965),
      Mm = Um(25),
      Km = Um(1471);
    const Qm = "SeenSurvivalTouchArm";

    function qm() {
      return (0, hm.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, hm.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const cm = (0, Am.memo)((function() {
      const {
        t: mm
      } = (0, Km.I)(), Hm = (0, Nm.l)(), [Um, dm] = (0, Am.useState)((() => !Mm.f.getItem(Qm))), xm = (0, Am.useRef)(0);
      if ((0, Am.useEffect)((() => {
          if (!Um || Hm) return;
          Mm.f.setItem(Qm, !0);
          const mm = performance.now(),
            Am = setTimeout((() => {
              dm(!1)
            }), 9e3 - xm.current);
          return () => {
            clearTimeout(Am), xm.current += performance.now() - mm
          }
        }), [Um, Hm]), !Um) return null;
      const Dm = [
        ["Stick", mm("controls:touchCardMove")],
        ["Swipe", mm("controls:touchCardLook")],
        ["Hold", mm("controls:touchCardBreak")],
        ["Jump", mm("controls:touchCardJump")]
      ];
      return (0, hm.jsx)("div", {
        className: Bm()("TouchControlsCard", {
          Covered: Hm
        }),
        children: Dm.map((mm => {
          let [Hm, Um] = mm;
          return (0, hm.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, hm.jsxs)("div", {
              className: Bm()("TouchCardPicture", Hm),
              children: [(0, hm.jsx)("div", {
                className: "TouchCardMark"
              }), (0, hm.jsx)(qm, {})]
            }), (0, hm.jsx)("div", {
              children: Um
            })]
          }, Hm)
        }))
      })
    }));
    var Xm = Um(5699),
      tm = Um(2438),
      jm = Um(4799);

    function Zm() {
      var mm;
      const Hm = null === (mm = document.querySelector(".JoystickZone")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return Hm && Hm.width > 0 ? Hm : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Cm = (0, Am.memo)((function() {
        const {
          t: mm
        } = (0, Km.I)(), Hm = (0, Nm.l)();
        (0, Xm.d)();
        const [Um, dm] = (0, Am.useState)((() => Mm.f.getItem(Qm) ? null : "move")), xm = (0, Am.useRef)({
          step: Um,
          covered: Hm
        });
        xm.current = {
          step: Um,
          covered: Hm
        };
        const Dm = null !== Um;
        (0, Am.useEffect)((() => {
          if (Dm) return (0, jm.e)()
        }), [Dm]), (0, Am.useEffect)((() => {
          if (!Dm) return;
          const mm = new Map,
            Hm = new Map,
            Um = Um => {
              if (xm.current.covered) return;
              const Am = Zm();
              for (const Lm of Array.from(Um.changedTouches)) {
                const Um = (Dm = Am, Bm = Lm.clientX, Pm = Lm.clientY, Bm >= Dm.left && Bm <= Dm.right && Pm >= Dm.top && Pm <= Dm.bottom);
                Hm.set(Lm.identifier, {
                  x: Lm.clientX,
                  onStick: Um
                }), "break" !== xm.current.step || Um || mm.set(Lm.identifier, setTimeout((() => {
                  dm("done")
                }), 700))
              }
              var Dm, Bm, Pm
            },
            Am = mm => {
              for (const Um of Array.from(mm.changedTouches)) {
                const mm = Hm.get(Um.identifier);
                void 0 === mm || xm.current.covered || ("move" === xm.current.step && mm.onStick ? dm("look") : "look" === xm.current.step && !mm.onStick && Math.abs(Um.clientX - mm.x) > 30 && dm("break"))
              }
            },
            Bm = Um => {
              for (const dm of Array.from(Um.changedTouches)) clearTimeout(mm.get(dm.identifier)), mm.delete(dm.identifier), Hm.delete(dm.identifier)
            };
          return document.addEventListener("touchstart", Um, {
            passive: !0
          }), document.addEventListener("touchmove", Am, {
            passive: !0
          }), document.addEventListener("touchend", Bm, {
            passive: !0
          }), document.addEventListener("touchcancel", Bm, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Um), document.removeEventListener("touchmove", Am), document.removeEventListener("touchend", Bm), document.removeEventListener("touchcancel", Bm);
            for (const Hm of mm.values()) clearTimeout(Hm)
          }
        }), [Dm]), (0, Am.useEffect)((() => {
          Dm && !Hm && Mm.f.setItem(Qm, !0)
        }), [Dm, Hm]);
        const [, Pm] = (0, Am.useState)(0);
        if ((0, Am.useEffect)((() => {
            if ("move" !== Um) return;
            const mm = setInterval((() => {
              Pm((mm => mm + 1))
            }), 500);
            return () => {
              clearInterval(mm)
            }
          }), [Um]), (0, Am.useEffect)((() => {
            if ("done" !== Um) return;
            const mm = setTimeout((() => {
              dm(null)
            }), 2500);
            return () => {
              clearTimeout(mm)
            }
          }), [Um]), null === Um) return null;
        const Lm = {
            move: mm("controls:touchCoachMove"),
            look: mm("controls:touchCoachLook"),
            break: mm("controls:touchCoachBreak"),
            done: mm("controls:touchCoachDone")
          } [Um],
          Fm = "move" === Um ? function() {
            var mm;
            const Hm = null === (mm = document.querySelector(".JoystickBase")) || void 0 === mm ? void 0 : mm.getBoundingClientRect(),
              Um = Hm && Hm.width > 0 ? Hm : Zm();
            return {
              left: Um.right + 4 * (0, tm.getRemInPx)(),
              top: Um.top + Um.height / 2
            }
          }() : null;
        return (0, hm.jsxs)("div", {
          className: Bm()("TouchControlsCoach", `Step-${Um}`, {
            Covered: Hm
          }),
          children: ["done" !== Um && (0, hm.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Fm ? {
              left: Fm.left,
              top: Fm.top
            } : void 0,
            children: ["move" !== Um && (0, hm.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, hm.jsx)(qm, {})]
          }), (0, hm.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Um && (0, hm.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Um) + 1, "/3"
              ]
            }), Lm]
          })]
        })
      })),
      nm = (0, Am.memo)((function() {
        const mm = (0, pm.n)("survivalOnboarding"),
          {
            isTouchScreen: Hm
          } = (0, sm.l)(["isTouchScreen"]);
        return mm ? (0, hm.jsxs)(hm.Fragment, {
          children: [Hm && "coach" === mm.touch && (0, hm.jsx)(Cm, {}), Hm && "card" === mm.touch && (0, hm.jsx)(cm, {})]
        }) : null
      }));
    var om = Um(2888);

    function zm(mm) {
      let {
        goals: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        steps: dm,
        current: xm
      } = Hm, Am = dm.filter((mm => mm.done)).length, Dm = dm[xm];
      return (0, hm.jsxs)("div", {
        className: Bm()("StarterGoalsCard", {
          AllDone: void 0 === Dm
        }),
        children: [(0, hm.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, hm.jsx)("span", {
            children: Um("classicGame:starterGoalsTitle")
          }), (0, hm.jsxs)("span", {
            children: [Am, "/", dm.length]
          })]
        }), Dm && (0, hm.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, hm.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, hm.jsx)(om.c, {
              itemName: Dm.icon,
              amount: 0
            })
          }), (0, hm.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, hm.jsx)("div", {
              children: Um(Dm.textKey)
            }), (0, hm.jsx)("div", {
              className: "StarterGoalsHint",
              children: Um(Dm.hintKey)
            })]
          })]
        }, Dm.textKey)]
      })
    }
    var Jm = Um(1844);
    const um = (0, Am.memo)((function() {
      return (0, Xm.d)(), (0, hm.jsx)(Tm, {})
    }));
    class Tm extends Am.Component {
      constructor(mm) {
        super(mm), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = am.l.subscribe("TopRightHelper", (mm => {
          this.showQueue.push(mm), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        am.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(mm, Hm) {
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
        let mm, Hm, Um, dm, xm, Am = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, mm = "slideIn") : "slideOut" === this.state.currState ? mm = "slideOut" : null === this.currMessage && (Am = !1), this.currMessage) {
          const Am = this.currMessage.color || "rgb(102, 102, 102)";
          Hm = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === mm ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Um = {
            backgroundColor: Am
          }, dm = {
            animation: "2s " + ("slideOut" === mm ? "CloseNotification" : "ExpandNotification")
          }, xm = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === mm ? "textDisappear" : "textAppear")
          }
        }
        return Am ? (0, hm.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...Hm
          },
          children: [(0, hm.jsx)("div", {
            className: "LeftSide",
            style: Um,
            children: (0, hm.jsx)(Jm.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, hm.jsx)("div", {
            className: "RightSide",
            style: dm,
            children: (0, hm.jsx)("div", {
              className: "HelperText",
              style: xm,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var em = Um(4741),
      Sm = Um(11022),
      rm = Um(2999),
      gm = Um(13742),
      ym = Um(7083),
      Em = Um(151),
      Vm = Um(483),
      Wm = Um(2895),
      Om = Um(2755);
    const fm = -2;
    var Gm = Um(40030),
      wm = Um(1867);
    const Ym = (mm, Hm) => (null === mm || void 0 === mm ? void 0 : mm.idx) === Hm ? mm.amount : null,
      im = (mm, Hm) => {
        let Um = mm,
          dm = !1;
        for (const xm of Hm) null !== xm && (dm = !0, Um > 0 && (Um -= xm));
        return {
          displayedAmt: Um,
          shown: !dm || Um > 0
        }
      };
    const mH = mm => {
      let {
        idx: Hm
      } = mm;
      return (0, wm.x)() ? null : (0, hm.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: Hm < 9 ? Hm + 1 : 0
      })
    };

    function HH(mm) {
      let {
        idx: Hm,
        draggedInfo: Um,
        specialItemInfo: dm,
        craftFlyHoldbackInfo: xm,
        ...Am
      } = mm;
      const Dm = Hm === fm ? dm : null;
      return (0, hm.jsx)(UH, {
        idx: Hm,
        draggedHeld: Ym(Um, Hm),
        specialHeld: Ym(dm, Hm),
        craftHeld: Ym(xm, Hm),
        specialName: null === Dm || void 0 === Dm ? void 0 : Dm.name,
        specialAmount: null === Dm || void 0 === Dm ? void 0 : Dm.amount,
        specialAttributes: null === Dm || void 0 === Dm ? void 0 : Dm.attributes,
        ...Am
      })
    }
    const UH = (0, Am.memo)((function(mm) {
      var Hm, Um, dm;
      let {
        idx: xm,
        setHovered: Am,
        pointerDown: Dm,
        pointerUp: Pm,
        draggedHeld: Lm,
        specialHeld: Fm,
        craftHeld: bm,
        specialName: am,
        specialAmount: Rm,
        specialAttributes: lm,
        defaultIconB64: Im = null,
        variation: Nm,
        isSelected: sm = !1,
        hotbarHighlighted: pm = !1,
        hoverDisabled: Mm = !1,
        showNumber: Km = !1,
        showNewDot: Qm = !1
      } = mm;
      const qm = (0, Om.g)("inventory", (mm => xm === fm ? null : (0, Gm.k)(mm, xm)));
      let cm, Xm, tm, jm;
      if (xm === fm) void 0 !== am && (cm = am, tm = Rm, jm = lm);
      else if (qm) {
        var Zm;
        cm = qm.name, Xm = qm.icon, tm = null !== (Zm = qm.amount) && void 0 !== Zm ? Zm : 0, jm = qm.attributes
      }
      const Cm = null === (Hm = jm) || void 0 === Hm || null === (Um = Hm.customAttributes) || void 0 === Um ? void 0 : Um.enchantmentTier,
        nm = (0, Wm.e)(jm),
        {
          displayedAmt: zm,
          shown: Jm
        } = im(tm, [Lm, Fm, bm]),
        um = cm && Jm,
        Tm = void 0 !== Nm && function(mm, Hm) {
          const {
            enchantable: Um,
            salvageable: dm
          } = km.gameBridge.latest("stationItems");
          return "Enchanting Table" === mm ? !0 === Um[Hm] : "Salvaging Table" === mm && !0 === dm[Hm]
        }(Nm, cm);
      return (0, hm.jsxs)("div", {
        className: Bm()("InvenItem", {
          Highlighted: um && Tm,
          Selected: sm,
          HotbarHighlighted: pm,
          HoverDisabled: Mm
        }),
        onPointerEnter: () => {
          null === Am || void 0 === Am || Am(!0)
        },
        onPointerLeave: () => {
          null === Am || void 0 === Am || Am(!1)
        },
        onPointerDown: Dm,
        onPointerUp: Pm,
        "data-inven-idx": xm,
        children: [um && (0, hm.jsx)(om.c, {
          itemName: null !== (dm = Xm) && void 0 !== dm ? dm : cm,
          amount: zm,
          enchantmentTier: Cm,
          bar: nm
        }), um && Qm && (0, hm.jsx)("div", {
          className: "InvenItemNewDot"
        }), Km && (0, hm.jsx)(mH, {
          idx: xm
        }), Im && !um && (0, hm.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${Im})`
          }
        })]
      })
    }));
    var dH = Um(13551),
      xH = Um(43087);

    function AH(mm) {
      var Hm, Um, dm, xm;
      let {
        slotIdx: Dm
      } = mm;
      const Pm = (0, Om.g)("hotbar", (mm => {
          var Hm;
          return null !== (Hm = mm.items[Dm]) && void 0 !== Hm ? Hm : null
        })),
        bm = (0, Om.g)("hotbar", (mm => mm.ammo)),
        am = (0, pm.h)("maxAuraLevel"),
        km = (0, ym.f)(),
        Rm = (0, em.e)(),
        lm = (0, Am.useMemo)((() => {
          if (Pm) {
            var mm, Hm, Um, dm;
            const Bm = Pm.displayName,
              Lm = [],
              Fm = Array.isArray(Bm) ? Bm : [Bm],
              hm = {
                fontStyle: null !== (mm = Pm.attributes.customAttributes) && void 0 !== mm && mm.author ? "italic" : "normal"
              };
            for (const mm of Fm) mm.str ? Lm.push(mm) : Lm.push({
              str: mm,
              style: hm
            });
            if (null !== (Hm = Pm.attributes.customAttributes) && void 0 !== Hm && Hm.enchantments) {
              Lm.push(" ");
              const mm = Object.entries(Pm.attributes.customAttributes.enchantments).sort(((mm, Hm) => Hm[1] - mm[1])),
                Hm = Pm.attributes.customAttributes.enchantmentData;
              for (const [Um, dm] of mm) {
                var xm, Am;
                const mm = null !== (xm = null === Hm || void 0 === Hm || null === (Am = Hm[Um]) || void 0 === Am ? void 0 : Am.icon) && void 0 !== xm ? xm : `${Um} Enchantment`;
                var Dm;
                if (dm < 4)
                  for (let Hm = 0; Hm < dm; Hm++) Lm.push({
                    icon: mm,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Lm.push({
                  icon: mm,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Lm.push(null !== (Dm = (0, Em.x)(dm)) && void 0 !== Dm ? Dm : dm.toString())
              }
            }
            return {
              displayName: Lm,
              enchantmentTier: null !== (Um = null === (dm = Pm.attributes.customAttributes) || void 0 === dm ? void 0 : dm.enchantmentTier) && void 0 !== Um ? Um : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Pm || void 0 === Pm ? void 0 : Pm.name, Dm, null === Pm || void 0 === Pm ? void 0 : Pm.instance, null === Pm || void 0 === Pm ? void 0 : Pm.displayName]),
        {
          displayName: Im,
          enchantmentTier: Nm
        } = lm,
        [sm, Mm] = (0, Am.useState)(null);
      (0, Am.useEffect)((() => {
        var mm;
        if (void 0 !== (null === Pm || void 0 === Pm || null === (mm = Pm.attributes.customAttributes) || void 0 === mm ? void 0 : mm.shotsLeft)) return;
        const Hm = setTimeout((() => {
          Mm(lm)
        }), 2e3);
        return () => {
          clearTimeout(Hm)
        }
      }), [lm]);
      const Km = null === Pm || void 0 === Pm || null === (Hm = Pm.attributes.customAttributes) || void 0 === Hm ? void 0 : Hm.shotsLeft,
        Qm = void 0 === Km ? null : (0, hm.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Km}|${Pm.requiresAmmo?`${bm}x${Pm.clipSize}`:Pm.clipSize}`
        }),
        qm = (0, dH.j)();
      (0, Lm.e)(xH.e, Rm);
      const cm = Pm && null !== (Um = null === (dm = (0, xH.j)()) || void 0 === dm ? void 0 : dm(Pm)) && void 0 !== Um ? Um : null;
      return (0, hm.jsx)(hm.Fragment, {
        children: lm === sm || !Pm || qm.showing || km ? null : (0, hm.jsxs)("div", {
          className: Bm()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === am,
            Enchanted: null !== Nm
          }),
          style: {
            "--enchantmentColour": null !== (xm = Em.Y[Nm]) && void 0 !== xm ? xm : Em.Y.None,
            "--duration": Nm ? (0, Em.V)(Nm) + "s" : void 0
          },
          children: [cm, null === cm && Nm && (0, hm.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, hm.jsx)(Fm.d, {
              text: Im
            }), Qm]
          }), null === cm && (0, hm.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, hm.jsx)(Fm.d, {
              text: Im
            }), Qm]
          })]
        })
      })
    }
    let DH = 0;

    function BH() {
      return DH += 1, DH
    }

    function PH(mm, Hm) {
      let Um = 0;
      for (const dm of mm) "ingredient" !== dm.kind && dm.ZP === Hm && (Um += dm.amount);
      return Um > 0 ? {
        idx: Hm,
        amount: Um
      } : null
    }

    function LH(mm) {
      var Hm, Um;
      let {
        anim: dm,
        onComplete: xm
      } = mm;
      const Dm = null !== (Hm = dm.delayMs) && void 0 !== Hm ? Hm : 0,
        Pm = null !== (Um = dm.durationMs) && void 0 !== Um ? Um : 350,
        [Lm, Fm] = (0, Am.useState)(dm.from),
        [bm, am] = (0, Am.useState)(0 === Dm),
        [km, Rm] = (0, Am.useState)(!1),
        lm = (0, Am.useRef)(!1);
      return (0, Am.useEffect)((() => {
        let mm, Hm;
        const Um = () => {
            lm.current = !0, am(!0), mm = requestAnimationFrame((() => {
              Hm = requestAnimationFrame((() => {
                Fm({
                  x: dm.to.x,
                  y: dm.to.y
                }), Rm(!0)
              }))
            }))
          },
          Am = lm.current ? 0 : Dm;
        let Bm;
        Am > 0 ? Bm = setTimeout(Um, Am) : Um();
        const Lm = setTimeout((() => {
          xm(dm.id)
        }), Am + Pm + 50);
        return () => {
          clearTimeout(Bm), cancelAnimationFrame(mm), cancelAnimationFrame(Hm), clearTimeout(Lm)
        }
      }), [dm.id, dm.to.x, dm.to.y, xm, Dm, Pm]), (0, hm.jsx)("div", {
        className: Bm()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === dm.kind,
          Waiting: !bm,
          Arrived: km
        }),
        style: {
          left: Lm.x,
          top: Lm.y,
          "--fly-duration": `${Pm}ms`
        },
        children: (0, hm.jsx)(om.c, {
          itemName: dm.itemName,
          amount: dm.amount
        })
      })
    }
    var FH = Um(1321),
      hH = Um(1336),
      bH = Um(469),
      aH = Um(8421),
      kH = Um(8415),
      RH = Um(5096),
      lH = Um(7033),
      IH = Um(8391),
      NH = Um(8356),
      sH = Um(8412);
    var pH = Um(8368),
      MH = Um(1373);
    const KH = "--touch-hotbar-moved-keys-reach";

    function QH(mm) {
      var Hm, Um, dm;
      const xm = mm.documentElement,
        Am = xm.classList,
        Dm = null === (Hm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === Hm ? void 0 : Hm.closest(".BottomMiddleElements"),
        Bm = mm.querySelector(".EntireInventoryWrapper"),
        Pm = null === Bm || void 0 === Bm ? void 0 : Bm.querySelector(".Inventory");
      if (!Am.contains("TouchHotbar") || !Am.contains("TouchHotbarKeysAbove") || !IH.h.some((mm => Am.contains(mm))) || null === Dm || void 0 === Dm || !Dm.classList.contains("TouchInventoryOpen") || !Bm || !Pm || !1 !== (null === (Um = mm.defaultView) || void 0 === Um || null === (dm = Um.matchMedia) || void 0 === dm ? void 0 : dm.call(Um, MH.g).matches)) return void xm.style.removeProperty(KH);
      const Lm = xm.style.getPropertyValue(KH);
      xm.style.setProperty(KH, "0px");
      const Fm = Pm.getBoundingClientRect();
      if (0 === Fm.width) return void("" === Lm ? xm.style.removeProperty(KH) : xm.style.setProperty(KH, Lm));
      const hm = Array.from(Dm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        bm = hm.filter((mm => mm.hasAttribute("data-pressing"))).map((mm => {
          const Hm = mm.style.transform;
          return mm.style.transform = "none", {
            key: mm,
            own: Hm
          }
        })),
        am = hm.map(pH.d).filter((mm => null !== mm));
      for (const {
          key: km,
          own: Rm
        }
        of bm) km.style.transform = Rm;
      xm.style.setProperty(KH, `${function(mm,Hm,Um){const dm=mm.filter((mm=>mm.left<Hm.right+IH.d&&mm.right>Hm.left-IH.d));if(0===dm.length)return 0;const xm=Math.min(...dm.map((mm=>mm.top)));return Math.max(0,Math.ceil(Um-xm))}(am,Fm,Bm.getBoundingClientRect().bottom)}px`)
    }
    var qH = Um(1556),
      cH = Um(2302),
      vH = Um(40069),
      XH = Um(40045),
      tH = Um(5e3);
    const jH = new Set(["inventory", "ironChestPasskeyInput"]);
    var ZH = Um(7214),
      CH = Um(3021);
    const nH = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      oH = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let zH = null;

    function JH() {
      var mm, Hm;
      return null !== (mm = null === (Hm = zH) || void 0 === Hm ? void 0 : Hm.state) && void 0 !== mm ? mm : null
    }

    function uH(mm) {
      const Hm = function(mm) {
          return oH.flatMap((Hm => {
            if ("draggedInfo" !== Hm && "specialItemInfo" !== Hm) return [mm[Hm]];
            const Um = mm[Hm];
            return [Um, ...nH.map((mm => null === Um || void 0 === Um ? void 0 : Um[mm]))]
          }))
        }(mm),
        Um = null === zH || (dm = zH.key, xm = Hm, !dm.every(((mm, Hm) => Object.is(mm, xm[Hm]))));
      var dm, xm;
      zH = {
        state: mm,
        key: Hm
      }, Um && am.l.Oh("inventoryDraggedItemUpdated", mm)
    }

    function TH() {
      zH = null
    }
    const eH = (0, Am.memo)((function() {
        const [mm, Hm] = (0, Am.useState)(0), Um = (0, pm.n)("useFullInventory"), dm = (0, pm.h)("highlightedHotbarSlots"), {
          isTouchScreen: xm,
          deathScreenShown: Dm
        } = (0, sm.l)(["isTouchScreen", "deathScreenShown"]), Pm = (0, FH.o)(), Fm = null !== Pm && "inventory" !== Pm, bm = (0, CH.c)(), am = function(mm, Hm, Um) {
          return mm && !Hm && !Um
        }(Dm, bm, (0, ZH.i)()), Rm = (0, kH.m)(), lm = xm && "above" === Rm;
        (0, aH.b)(xm, Rm, Um);
        const [Im, Nm] = (0, Sm.d)("changedHotbarUsingNumkeys", !0), Mm = (0, Om.g)("hotbar", (mm => mm.selectedSlot)), Km = null !== Mm && void 0 !== Mm ? Mm : mm, Qm = (0, ym.m)(), qm = (0, em.e)(), cm = (0, Am.useRef)(JH()), Xm = (0, Lm.h)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Lm.e)("inventoryDraggedItemUpdated", (mm => {
          cm.current = mm, qm()
        })), (0, Am.useEffect)((() => {
          const mm = JH();
          mm !== cm.current && (cm.current = mm, qm())
        }), [qm]), (0, Om.b)("hotbarScrolled", (mm => {
          null === Mm && jm(mm)
        })), (0, Om.b)("hotbarSlotRequested", (mm => {
          tm(mm), Nm(!1)
        })), (0, Om.b)("numberKeyPressed", (() => {
          Nm(!1)
        })), (0, Om.b)("hotbarDropRequested", (mm => {
          if (Qm) return;
          const Hm = km.gameBridge.latest("hotbar").items[Km];
          if (Hm) {
            var Um;
            const dm = mm && null !== (Um = Hm.amount) && void 0 !== Um ? Um : 1;
            km.gameBridge.send("removeInventoryItem", {
              slot: Km,
              amount: dm,
              drop: !0
            })
          }
        }));
        const tm = mm => {
            km.gameBridge.send("selectHotbarSlot", mm), Hm(mm)
          },
          jm = mm => {
            Qm || tm((Km + mm + bH.m) % bH.m)
          };
        let Zm, Cm = null,
          nm = null,
          om = mm => mm => {},
          zm = mm => Hm => {
            Qm || tm(mm)
          },
          Jm = mm => mm => {},
          um = [];
        if (bm) {
          var Tm;
          const mm = cm.current;
          if (null === mm || void 0 === mm || !mm.setHovered) return (0, hm.jsx)("div", {
            className: Bm()("HotBarContainer", {
              Touch: xm,
              KeysAbove: lm
            }),
            children: (0, hm.jsx)("div", {
              className: "HotBar"
            })
          });
          Cm = mm.draggedInfo, nm = mm.specialItemInfo, om = mm.setHovered, zm = mm.pointerDown, Jm = mm.pointerUp, Zm = mm.variation, um = null !== (Tm = mm.craftFlyAnims) && void 0 !== Tm ? Tm : []
        }
        return (0, hm.jsxs)("div", {
          className: Bm()("HotBarContainer", {
            Touch: xm,
            PopupOpen: xm && Fm,
            KeysAbove: lm
          }),
          children: [(0, hm.jsxs)("div", {
            className: Bm()("HotBar", {
              HoverDisabled: Xm
            }),
            children: [xm && (0, hm.jsx)(SH, {
              useFullInventory: Um,
              inventoryOpen: bm,
              bagHidden: am
            }), !xm && (0, hm.jsxs)(hm.Fragment, {
              children: [(0, hm.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, hm.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, hm.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((mm, Hm) => (0, hm.jsx)(HH, {
                idx: Hm,
                draggedInfo: Cm,
                specialItemInfo: nm,
                craftFlyHoldbackInfo: PH(um, Hm),
                setHovered: om(Hm),
                pointerDown: zm(Hm),
                pointerUp: Jm(Hm),
                variation: Zm,
                isSelected: Hm === Km,
                hotbarHighlighted: !0 === (null === dm || void 0 === dm ? void 0 : dm.includes(Hm)),
                hoverDisabled: Xm,
                showNumber: Im && !xm
              }, Hm)))
            }), !xm && (0, hm.jsxs)(hm.Fragment, {
              children: [(0, hm.jsx)("div", {
                className: "HotBarFiller"
              }), (0, hm.jsxs)("div", {
                className: Bm()("HotBarBagStack", {
                  NoBag: !Um
                }),
                children: [(0, hm.jsx)(rH, {
                  holdingItem: null !== Cm
                }), (0, hm.jsx)("div", {
                  className: Bm()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Um || am
                  }),
                  onPointerDown: EH,
                  children: (0, hm.jsx)(VH, {})
                })]
              })]
            })]
          }), (0, hm.jsx)(AH, {
            slotIdx: Km
          })]
        })
      })),
      SH = (0, Am.memo)((function(mm) {
        let {
          useFullInventory: Hm,
          inventoryOpen: Um,
          bagHidden: dm
        } = mm;
        const xm = (0, pm.h)("maxAuraLevel"),
          Dm = (0, Am.useRef)(null),
          Pm = (0, ym.i)(),
          Lm = (0, gm.b)() && !Pm;
        return (0, aH.e)(Dm, Lm, Um),
          function(mm, Hm, Um) {
            (0, Am.useLayoutEffect)((() => {
              var Hm;
              const dm = null === (Hm = mm.current) || void 0 === Hm ? void 0 : Hm.closest(".BottomMiddleElements");
              if (!dm || Um) return;
              const xm = document.querySelector(sH.i),
                Am = document.querySelector(sH.b),
                Dm = new ResizeObserver((() => {
                  km(!1)
                }));
              let Bm = "";
              const Pm = new MutationObserver((mm => {
                  const Hm = (0, sH.t)(mm[0].target);
                  Hm !== Bm && (Bm = Hm, km(!1))
                })),
                Lm = new MutationObserver((() => {
                  km(!1)
                })),
                Fm = () => {
                  Dm.disconnect(), Pm.disconnect(), Lm.disconnect();
                  const mm = document.querySelector(sH.f);
                  mm && Lm.observe(mm, {
                    childList: !0
                  });
                  const Hm = document.querySelector(".JoystickZone"),
                    Um = null === Hm || void 0 === Hm ? void 0 : Hm.querySelector(".Joystick");
                  Um && (Bm = (0, sH.t)(Um), Pm.observe(Um, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const xm of [Hm, document.querySelector(".BottomRightElements"), dm, dm.querySelector(".HotBarGameItemsContainer"), ...(0, IH.y)(dm), ...dm.querySelectorAll(IH.g), ...document.querySelectorAll(sH.l), mm]) xm && Dm.observe(xm)
                };
              let hm = null,
                bm = !1;
              const km = mm => {
                  bm ||= mm, hm ??= requestAnimationFrame((() => {
                    hm = null, bm && (bm = !1, Fm()), (0, NH.i)(document)
                  }))
                },
                Rm = new MutationObserver((() => {
                  km(!0)
                }));
              Rm.observe(dm, {
                childList: !0
              });
              for (const mm of (0, IH.C)(dm)) Rm.observe(mm, {
                childList: !0,
                subtree: !0
              });
              Rm.observe(xm, {
                childList: !0,
                subtree: !0
              }), Rm.observe(Am, {
                childList: !0
              }), (0, NH.i)(document), Fm();
              const lm = () => {
                  km(!0)
                },
                Im = [(0, am.p)(RH.f, lm), (0, am.p)(lH.e, lm)],
                Nm = new MutationObserver((() => {
                  km(!1)
                }));
              return mm.current && Nm.observe(mm.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Nm.disconnect(), null !== hm && cancelAnimationFrame(hm), Dm.disconnect(), Pm.disconnect(), Lm.disconnect(), Rm.disconnect();
                for (const mm of Im) mm()
              }
            }), [mm, Hm, Um])
          }(Dm, Lm, Um),
          function(mm, Hm) {
            (0, Am.useLayoutEffect)((() => {
              if (!Hm || !mm.current) return;
              const Um = new ResizeObserver((() => {
                Bm()
              }));
              let dm = null;
              const xm = () => {
                const mm = document.querySelector(".EntireInventoryWrapper .Inventory");
                return mm && mm !== dm && (dm = mm, Um.observe(mm)), null !== mm
              };
              let Am = null,
                Dm = 0;
              const Bm = () => {
                Am ??= requestAnimationFrame((() => {
                  Am = null;
                  const mm = xm();
                  QH(document), !mm && ++Dm < 60 && Bm()
                }))
              };
              xm(), QH(document), Bm(), Um.observe(mm.current), window.addEventListener("resize", Bm);
              const Pm = [(0, am.p)(RH.f, Bm), (0, am.p)(lH.e, Bm)];
              return () => {
                Um.disconnect(), window.removeEventListener("resize", Bm);
                for (const mm of Pm) mm();
                null !== Am && cancelAnimationFrame(Am), document.documentElement.style.removeProperty(KH)
              }
            }), [mm, Hm])
          }(Dm, Um), (0, hm.jsxs)("div", {
            ref: Dm,
            className: Bm()("TouchInventoryKeys", {
              NoAuraBar: 0 === xm,
              InventoryOpen: Um
            }),
            children: [(0, hm.jsx)(rH, {
              touchKey: !0
            }), (0, hm.jsx)("div", {
              className: Bm()("TouchInventoryKey BagKey", {
                Hidden: !Hm,
                HiddenByDeathScreen: dm
              }),
              ...qH.c,
              children: (0, hm.jsx)(VH, {
                touchKey: !0
              })
            })]
          })
      })),
      rH = (0, Am.memo)((function(mm) {
        var Hm, Um;
        let {
          touchKey: dm = !1,
          holdingItem: xm = !1
        } = mm;
        const Am = (0, gm.b)(),
          Dm = (0, ym.i)(),
          Pm = (0, vH.f)(),
          Lm = dm && null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.opens) && void 0 !== Hm ? Hm : null;
        return (0, hm.jsx)("div", {
          className: dm ? Bm()("TouchInventoryKey ShopKey", {
            Hidden: !Am || Dm,
            ShopKeyGlow: null !== Lm
          }) : Bm()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Am
          }),
          ...dm ? qH.c : {},
          children: (0, hm.jsx)(rm.c, {
            icon: (0, Em.Vb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: xm ? "off" : "on",
            onClick: () => {
              xm || (null !== Lm ? am.l.Oh(XH.j, Lm) : Am && FH.d.openPage(Vm.q.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.goldDot) && void 0 !== Um ? Um : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function gH(mm) {
      let {
        player: Hm
      } = mm;
      return Hm.some((mm => null !== mm && Em.Ac.includes(mm.name)))
    }

    function yH(mm) {
      mm.creative || Mm.f.getItem("LogInInventoryRedDotTutorialComplete") || (gH(mm) ? (am.l.Oh("RedDotOpenInventoryIcon", !0), am.l.Oh("TouchTutorialOpenInventoryIcon", !0)) : (am.l.Oh("RedDotOpenInventoryIcon", !1), am.l.Oh("TouchTutorialOpenInventoryIcon", !1)))
    }

    function EH() {
      (0, cH.k)(), FH.d.toggleDialog("inventory")
    }
    const VH = (0, Am.memo)((function(mm) {
      let {
        touchKey: Hm = !1
      } = mm;
      return (0, Am.useEffect)((() => {
        (0, ym.c)() || yH(km.gameBridge.latest("inventory"))
      }), []), (0, Om.b)("inventory", (mm => {
        (0, ym.c)() || yH(mm)
      })), (0, Lm.e)("appManagerUpdated|menuStack", (mm => {
        "inventory" === (0, hH.D)(mm) && !(0, ym.c)() && gH(km.gameBridge.latest("inventory")) && (Mm.f.setItem("LogInInventoryRedDotTutorialComplete", !0), am.l.Oh("RedDotOpenInventoryIcon", !1), am.l.Oh("TouchTutorialOpenInventoryIcon", !1))
      })), Hm ? (0, hm.jsx)(rm.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          FH.d.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, hm.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: EH,
        children: (0, hm.jsx)(rm.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: mm => {
            EH(), mm.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var WH = Um(6458),
      OH = Um(1882);
    const fH = (0, OH.e)((mm => mm.PadSneakChip));

    function GH(mm) {
      const [Hm, Um, dm] = function(mm) {
        const Hm = parseInt(mm.substring(1), 16),
          Um = (Hm >> 16) / 255,
          dm = (Hm >> 8 & 255) / 255,
          xm = (255 & Hm) / 255,
          Am = Math.max(Um, dm, xm),
          Dm = Math.min(Um, dm, xm),
          Bm = (Am + Dm) / 2,
          Pm = Am - Dm;
        if (0 === Pm) return [0, 0, Bm];
        const Lm = Pm / (1 - Math.abs(2 * Bm - 1));
        let Fm;
        Fm = Am === Um ? (dm - xm) / Pm % 6 : Am === dm ? (xm - Um) / Pm + 2 : (Um - dm) / Pm + 4;
        return [(60 * Fm + 360) % 360, Lm, Bm]
      }(mm), xm = 0 === Um ? 0 : Math.min(.6, Um + .03), Am = dm > .5 ? -1 : 1, Dm = wH(dm + .09 * Am);
      return {
        panel: mm,
        slot: YH(Hm, xm, Dm),
        slotSelected: YH(Hm, xm, wH(Dm + .2 * Am)),
        slotUnavailable: YH(Hm, xm, wH(dm + -.1 * Am))
      }
    }

    function wH(mm) {
      return Math.min(1, Math.max(0, mm))
    }

    function YH(mm, Hm, Um) {
      const dm = (1 - Math.abs(2 * Um - 1)) * Hm,
        xm = dm * (1 - Math.abs(mm / 60 % 2 - 1)),
        Am = Um - dm / 2;
      let Dm;
      return Dm = mm < 60 ? [dm, xm, 0] : mm < 120 ? [xm, dm, 0] : mm < 180 ? [0, dm, xm] : mm < 240 ? [0, xm, dm] : mm < 300 ? [xm, 0, dm] : [dm, 0, xm], "#" + Dm.map((mm => function(mm) {
        return Math.round(255 * mm).toString(16).padStart(2, "0")
      }(mm + Am))).join("")
    }
    var iH = Um(4980),
      mU = Um(39970),
      HU = Um(39979);

    function UU() {
      (0, Am.useEffect)((() => function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Um = null,
          dm = -1 / 0,
          xm = null;
        const Am = () => {
          xm = null;
          const Am = (0, mU.g)((0, HU.c)());
          Am !== Um && (Um = Am, dm = Hm(), mm(Am))
        };
        Am();
        const Dm = (0, HU.j)((() => {
          null === xm && (xm = setTimeout(Am, Math.max(0, dm + 500 - Hm())))
        }));
        return () => {
          Dm(), null !== xm && (clearTimeout(xm), xm = null)
        }
      }((mm => {
        km.gameBridge.send("setServerCookie", {
          key: iH.c,
          value: mm
        })
      }))), [])
    }
    var dU = Um(43092),
      xU = Um.n(dU),
      AU = Um(7636),
      DU = Um(92),
      BU = Um(801),
      PU = Um(2179),
      LU = Um(2321),
      FU = Um(2685),
      hU = Um(3014),
      bU = Um(3892),
      aU = Um(43096),
      kU = Um(4756),
      RU = Um(1968);

    function lU(mm, Hm) {
      for (let Um = 0; Um < mm.length; Um++)
        if (mm[Um].identifier === Hm) return mm[Um];
      return null
    }

    function IU(mm, Hm) {
      return null !== lU(mm, Hm)
    }
    var NU = Um(7559),
      sU = Um(1568);
    const pU = ["touchstart", "touchend", "touchcancel"];
    const MU = new class {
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
          for (const mm of pU) window.addEventListener(mm, this.countTouches, {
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
          y: Hm,
          viewportTop: Um,
          viewportLeft: dm
        } = this.saved, xm = window.visualViewport;
        if (window.scrollX === mm && window.scrollY === Hm && xm.offsetTop === Um && xm.offsetLeft === dm || window.scrollTo(mm, Hm), this.settled) {
          this.saved = null, this.settled = !1;
          for (const mm of pU) window.removeEventListener(mm, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    NU.c.onRelease((() => {
      MU.keyboardSettled()
    }));
    var KU = Um(13653),
      QU = Um(13651),
      qU = Um(1140);

    function cU() {
      const {
        t: mm
      } = (0, Km.I)(), [Hm, Um] = (0, Am.useState)(!1), [dm, xm] = (0, Am.useState)(0), [Dm, Pm] = (0, Am.useState)(null), Lm = (0, Am.useRef)(null), Fm = (0, Am.useRef)(null), bm = (0, KU.o)(), am = (0, KU.k)();
      (0, Am.useEffect)((() => {
        if (!Hm) return;
        const mm = mm => {
          var Hm;
          mm.target instanceof Node && null !== (Hm = Lm.current) && void 0 !== Hm && Hm.contains(mm.target) || Um(!1)
        };
        return document.addEventListener("pointerdown", mm, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", mm, {
            capture: !0
          })
        }
      }), [Hm]), (0, Am.useEffect)((() => {
        const mm = dm - performance.now();
        if (!Hm || mm <= 0) return;
        const Um = setTimeout((() => {
          xm(0)
        }), mm);
        return () => {
          clearTimeout(Um)
        }
      }), [Hm, dm]), (0, Am.useLayoutEffect)((() => {
        var mm;
        const Um = Fm.current,
          dm = Lm.current;
        if (!Hm || !Um || !dm) return void Pm(null);
        const xm = () => {
          const mm = dm.getBoundingClientRect(),
            Hm = window.innerWidth - 8 - mm.left;
          Um.style.maxWidth = `${Hm>=256?Hm:window.innerWidth-16}px`;
          const xm = Math.max(8, Math.min(mm.left, window.innerWidth - 8 - Um.offsetWidth));
          Pm({
            above: mm.bottom + Um.offsetHeight + 8 > window.innerHeight && mm.top > window.innerHeight - mm.bottom,
            shiftPx: xm - mm.left
          })
        };
        xm();
        const Am = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(xm);
        null === Am || void 0 === Am || Am.observe(null !== (mm = dm.closest(".Chat")) && void 0 !== mm ? mm : dm);
        const Dm = (0, qU.o)(xm);
        return () => {
          null === Am || void 0 === Am || Am.disconnect(), Dm()
        }
      }), [Hm]);
      const km = dm > performance.now();
      return (0, hm.jsxs)("div", {
        ref: Lm,
        className: "QuickChat",
        children: [(0, hm.jsx)("button", {
          type: "button",
          className: Bm()("QuickChatIconWrapper SmallTextLight", {
            Open: Hm
          }),
          "aria-label": mm("touchKeys:quickChat"),
          "aria-expanded": Hm,
          ...(0, RU.e)((() => {
            Um(!Hm), xm(QU.j.nextClaimMs())
          }), "pointerup"),
          children: (0, hm.jsx)(Jm.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), Hm && (0, hm.jsx)("div", {
          ref: Fm,
          className: Bm()("QuickChatMenu", {
            Above: null === Dm || void 0 === Dm ? void 0 : Dm.above
          }),
          style: {
            left: (null === Dm || void 0 === Dm ? void 0 : Dm.shiftPx) || void 0
          },
          role: "menu",
          children: bm.map(((mm, Hm) => (0, hm.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Bm()("QuickChatPhrase SmallTextLight", {
              Waiting: km
            }),
            "data-replay-mask-text": void 0 !== am[QU.f[Hm]] || void 0,
            "aria-disabled": km,
            ...(0, RU.e)((() => {
              var Hm;
              QU.j.claim(performance.now()) ? (Um(!1), null === (Hm = (0, LU.b)()) || void 0 === Hm || Hm.sendLine(mm)) : xm(QU.j.nextClaimMs())
            }), "pointerup"),
            children: (0, hm.jsx)("span", {
              className: "QuickChatPhraseText",
              children: mm
            })
          }, QU.f[Hm])))
        })]
      })
    }
    var vU = Um(43124),
      XU = Um(3511),
      tU = Um(4959),
      jU = Um(40253),
      ZU = Um(4750);
    const CU = "data-at-scroll-origin";
    class nU {
      constructor(mm, Hm) {
        this.list = mm, this.held = Hm, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.dN = mm => {
          let Hm = !1;
          for (const {
              target: Um,
              contentRect: dm
            }
            of mm) Um === this.list ? (Hm ||= 0 === this.width, this.width = dm.width) : (Hm ||= dm.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = dm.width);
          Hm && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, mm.toggleAttribute(CU, !0)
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
        this.atNewest = mm > -1, this.list.toggleAttribute(CU, 0 === mm)
      }
      slide(mm, Hm) {
        this.held() || (mm && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !Hm : this.atNewest || (this.sliding = !0, this.slidingOn = Hm, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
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
    var oU = Um(40236);
    const zU = Um(43139),
      JU = ["enter", "t", "/"];

    function uU() {
      var mm, Hm;
      (0, hU.d)();
      const Um = null !== (mm = null === (Hm = (0, OH.d)()) || void 0 === Hm ? void 0 : Hm.getBoundButton("keyboardChannel")) && void 0 !== mm ? mm : null;
      return Um ? (0, hm.jsx)(FU.b, {
        className: "ChatInputChannelGlyph",
        glyph: Um
      }) : null
    }

    function TU() {
      const {
        t: mm
      } = (0, Km.I)(), {
        isTouchScreen: Hm,
        isChatFoldedByPostMatch: Um,
        isUiHiddenByPostMatch: dm,
        isUiHiddenByCamera: xm
      } = (0, sm.l)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), Dm = (0, oU.b)("experimentalNewHud"), Pm = Dm && Hm && !dm && !Um, bm = (0, CH.c)(), am = Hm && bm, Rm = (0, wm.x)(), [Im, Nm] = (0, Am.useState)(!1), pm = (0, Am.useRef)(Im), Mm = (0, Am.useRef)(Im), Qm = mm => {
        Mm.current = mm, Nm(mm)
      }, qm = (0, Am.useRef)(null), cm = (0, ZU.e)(qm), {
        messages: Xm,
        reportedPlayers: jm,
        channel: Zm
      } = (0, bU.h)(), Cm = (0, Am.useRef)(0), nm = (0, Am.useRef)(""), om = (0, Am.useRef)(null);
      var zm;
      zm = om, (0, Am.useEffect)((() => {
        if (!(0, DU.isIOS)()) return;
        const mm = zm.current;
        let Hm = null;
        const Um = Um => {
            const dm = Um.changedTouches[0];
            Hm = "none" === getComputedStyle(mm).pointerEvents ? {
              id: dm.identifier,
              y: dm.clientY
            } : null
          },
          dm = Um => {
            const dm = Hm,
              xm = dm && lU(Um.changedTouches, dm.id);
            xm && (Um.preventDefault(), mm.scrollBy({
              top: dm.y - xm.clientY,
              behavior: "instant"
            }), dm.y = xm.clientY)
          };
        return mm.addEventListener("touchstart", Um, {
          passive: !0
        }), mm.addEventListener("touchmove", dm, {
          passive: !1
        }), () => {
          mm.removeEventListener("touchstart", Um), mm.removeEventListener("touchmove", dm)
        }
      }), [zm]);
      const [um, Tm] = (0, Am.useState)(!1), [em, Sm] = (0, Am.useState)(!1), rm = (0, Am.useRef)(um), gm = (0, Am.useRef)(null), ym = (0, Am.useRef)(!1), Vm = (0, Am.useRef)(null), Wm = (0, Am.useRef)(null), Om = (0, Am.useRef)(null), fm = (0, Am.useRef)(null), Gm = (0, Am.useRef)(UH);
      Gm.current = UH;
      const Ym = (0, lm.j)();

      function im() {
        Qm(!0), fm.current.style.display = "flex", (0, DU.isIOS)() && Om.current.focus()
      }

      function mH() {
        pm.current = !1, Qm(!1), Om.current.blur()
      }

      function HH(mm) {
        rm.current = mm, Tm(mm)
      }

      function UH() {
        const mm = Om.current.value;
        Om.current.value = "", dH(mm)
      }

      function dH(mm) {
        (0, bU.f)(mm), (0, vU.h)(), Cm.current = 0, HH(!1)
      }

      function xH(mm, Hm) {
        0 === Cm.current && (nm.current = Om.current.value);
        const Um = (0, bU.d)(Cm.current + mm, Hm);
        Cm.current = Um.stepsBack, Om.current.value = 0 === Um.stepsBack ? nm.current : Um.text, setTimeout((() => {
          Om.current && Om.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function AH() {
        var mm;
        let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (mm = Vm.current) || void 0 === mm || mm.scroll(Hm)
      }
      return (0, AU.c)(!0, Im, "ChatComponent", !0), (0, jU.c)("ChatOpen", Im), (0, Am.useEffect)((() => ((0, vU.r)(Im), () => {
          (0, vU.r)(!1)
        })), [Im]), (0, XU.m)(), (0, Lm.e)("appManagerUpdated|menuStack", (() => {
          (0, PU.q)() && Qm(!1)
        })), (0, Am.useEffect)((() => {
          Om.current.addEventListener("blur", (mm => {
            if (null === Om.current) return;
            Array.from(document.querySelectorAll(":hover")).some((mm => mm.classList.contains("ChatInputChannel") || mm.classList.contains("ChatMsgSelectWrapper"))) || ((0, DU.isMobile)() && pm.current && "" !== Om.current.value && Gm.current(), Qm(!1))
          }));
          const mm = mm => {
            qm.current.contains(mm.target) || (0, LU.k)(mm.target) || Qm(!1)
          };
          document.addEventListener("touchstart", mm, {
            capture: !0
          });
          const Hm = mm => {
            (0, kU.k)(mm.target) && (pm.current = !1, Qm(!1))
          };
          document.addEventListener("mousedown", Hm, {
            capture: !0
          });
          const Um = () => {
              clearTimeout(gm.current), HH(!0)
            },
            dm = () => {
              clearTimeout(gm.current), gm.current = setTimeout((() => {
                HH(!1), AH()
              }), 4e3)
            },
            xm = mm => {
              mm.preventDefault()
            },
            Am = () => {
              (0, DU.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", xm, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", xm, {
                capture: !0
              })), document.pointerLockElement ? (Mm.current && Qm(!1), Sm(!0), ym.current = !1, rm.current && HH(!1), AH()) : Sm(!1)
            },
            Dm = new nU(om.current, (() => rm.current));
          Vm.current = Dm, om.current.addEventListener("scroll", Dm.onScroll, {
            passive: !0
          }), om.current.addEventListener("scrollend", Dm.onScrollEnd, {
            passive: !0
          }), om.current.addEventListener("pointermove", (mm => {
            "touch" === mm.pointerType || ym.current || document.pointerLockElement || (ym.current = !0, clearTimeout(gm.current))
          })), om.current.addEventListener("pointerleave", (mm => {
            "touch" !== mm.pointerType && (ym.current = !1, rm.current && dm())
          })), om.current.addEventListener("pointerdown", (mm => {
            "touch" === mm.pointerType || document.pointerLockElement || (ym.current = !0, Um())
          })), om.current.addEventListener("wheel", (mm => {
            document.pointerLockElement || mm.deltaY >= 0 && Math.abs(om.current.scrollTop) < 1 || (Um(), ym.current || (gm.current = setTimeout((() => {
              HH(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), om.current.addEventListener("touchstart", Um), om.current.addEventListener("touchend", dm), om.current.addEventListener("touchcancel", dm), document.addEventListener("pointerlockchange", Am);
          const Bm = mm => {
            if (Ym.shown && (pm.current || ! function(mm) {
                if ((0, tm.isTypingInInput)()) return !0;
                const Hm = document.activeElement;
                return (Hm instanceof HTMLButtonElement || "button" === (null === Hm || void 0 === Hm ? void 0 : Hm.getAttribute("role"))) && ["Enter", " "].includes(mm.key)
              }(mm)) && !(0, tU.g)(FH.d.stack()) && !km.gameBridge.latest("connectedGame").replay)
              if (pm.current || !(0, PU.q)()) {
                if (pm.current) {
                  if ("ArrowUp" === mm.code || "ArrowDown" === mm.code) return xH("ArrowUp" === mm.code ? 1 : -1, !1), void mm.stopPropagation();
                  if ("Tab" === mm.code) return bU.b.selectNextChannel(), mm.stopPropagation(), void mm.preventDefault();
                  if (mm.ctrlKey && eU.includes(zU[mm.keyCode])) return mm.preventDefault(), void mm.stopPropagation()
                }
                if ([...JU, "esc"].includes(xU()(mm)))
                  if ("esc" !== xU()(mm)) {
                    if (!pm.current || "/" !== xU()(mm)) {
                      if ("t" === xU()(mm)) {
                        if (pm.current) return void mm.stopPropagation();
                        mm.preventDefault()
                      }
                      pm.current && "" !== Om.current.value && Gm.current(), mm.repeat || (pm.current || "/" === xU()(mm) && (Om.current.value = "/", mm.preventDefault()), Qm(!pm.current))
                    }
                  } else pm.current && (Qm(!1), mm.stopPropagation());
                else pm.current && mm.stopPropagation()
              } else JU.includes(xU()(mm)) && !(0, PU.G)() && (mm.preventDefault(), mm.stopPropagation(), (0, PU.c)(mm))
          };
          document.addEventListener("keydown", Bm, {
            capture: !0
          });
          const Pm = om.current;
          let Lm = !1;
          const Fm = new ResizeObserver((() => {
              Lm && (Lm = !1, AH(!0))
            })),
            hm = () => {
              Lm = !0, Fm.unobserve(Pm), Fm.observe(Pm)
            };
          Wm.current = hm;
          const bm = new ResizeObserver(Dm.dN);
          bm.observe(Pm), bm.observe(qm.current.parentElement);
          const am = new MutationObserver(hm);
          return am.observe(Pm, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", Bm, {
              capture: !0
            }), document.removeEventListener("touchstart", mm, {
              capture: !0
            }), document.removeEventListener("mousedown", Hm, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Am), document.removeEventListener("wheel", xm, {
              capture: !0
            }), Wm.current = null, Dm.dispose(), Vm.current = null, am.disconnect(), Fm.disconnect(), bm.disconnect(), clearTimeout(gm.current)
          }
        }), []), (0, LU.p)(Om, {
          open: () => {
            Qm(!0)
          },
          close: () => {
            mH()
          },
          submit: () => {
            "" !== Om.current.value && UH(), mH()
          },
          stepHistory: () => {
            xH(1, !0)
          },
          sendLine: mm => {
            dH(mm), mH()
          },
          selectNextChannel: () => {
            bU.b.selectNextChannel()
          }
        }), (0, Am.useEffect)((() => ((0, vU.v)(im), () => {
          (0, vU.v)(null)
        })), []), (0, Am.useEffect)((() => {
          var mm;
          (pm.current = Im, Om.current) && (Im ? (Cm.current = 0, Om.current.focus()) : (Om.current.blur(), null === (mm = Wm.current) || void 0 === mm || mm.call(Wm)))
        }), [Im]),
        function(mm, Hm) {
          (0, Am.useLayoutEffect)((() => {
            if (!Hm) return;
            NU.c.hold(), MU.keyboardUp();
            const Um = mm.current.closest(".InGameHeaderAndChat"),
              dm = (0, sU.d)((mm => {
                let {
                  top: Hm,
                  height: dm
                } = mm;
                Um.style.setProperty("--keyboard-top", `${Hm+dm}px`)
              }));
            return () => {
              dm(), Um.style.removeProperty("--keyboard-top"), NU.c.release(), MU.keyboardDown()
            }
          }), [mm, Hm])
        }(qm, Im && Hm), (0, hm.jsx)(hm.Fragment, {
          children: (0, hm.jsxs)("div", {
            ref: qm,
            className: Bm()("Chat", {
              Chatting: Im,
              OverTouchInventory: am && !Im,
              ClosedOverPostMatch: dm && !Im,
              MinTouchText: Dm && Hm
            }),
            "data-camera-keeper": Im && (xm || cm) ? "" : void 0,
            children: [(0, hm.jsx)("div", {
              ref: om,
              className: Bm()("ChatMessages", {
                HideScrollbar: !um && !Im,
                NoScrolling: !(0, DU.isMobile)() && em,
                LinesLimited: Dm && Hm && !Im
              }),
              children: (0, hm.jsx)(aU.c, {
                messages: Xm,
                reportedPlayers: jm,
                linesLimited: Dm && Hm
              })
            }), (Hm || Um) && !Pm && !Im && !am && (0, hm.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, hm.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": mm("general:chat"),
                ...(0, RU.e)(im, "pointerup"),
                children: (0, hm.jsx)(Jm.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), Hm && !Dm && (0, hm.jsx)(cU, {})]
            }), (0, hm.jsxs)("div", {
              ref: fm,
              className: "ChatInputWrapper",
              style: {
                display: "" + (Im ? "flex" : "none")
              },
              children: [Zm && (0, hm.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: Zm.elementBgColor
                },
                onClick: mm => {
                  bU.b.selectNextChannel(), Om.current.focus()
                },
                children: (0, hm.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, hm.jsx)(Fm.d, {
                    text: Zm.elementContent
                  })
                })
              }), Zm && Rm && (0, hm.jsx)(uU, {}), (0, hm.jsx)("input", {
                className: "ChatInput",
                maxLength: Em.Dc,
                ref: Om,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": mm("general:chat"),
                placeholder: Zm ? `${Zm.channelName} Chat${"touchOnly"===(0,BU.c)()||Rm?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const eU = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var SU = Um(4938),
      rU = Um(4943),
      gU = Um(43141),
      yU = Um(8343);
    const EU = "AtFloatingSpot",
      VU = "--floating-stick-size";

    function WU(mm, Hm, Um, dm) {
      mm.style.display = "";
      const xm = mm.offsetWidth,
        Am = mm.offsetHeight,
        Dm = Math.min(Math.max((Hm.left + Hm.right) / 2 - xm / 2, 8), window.innerWidth - 8 - xm);
      let Bm = Hm.top - Um - Am;
      const Pm = [...dm].sort(((mm, Hm) => Hm.top - mm.top));
      for (const Lm of Pm) Dm < Lm.right && Dm + xm > Lm.left && Bm < Lm.bottom && Bm + Am > Lm.top && (Bm = Lm.top - 8 - Am);
      return Bm < 8 ? (mm.style.display = "none", null) : (mm.style.transform = `translate(${Dm-Hm.left}px, ${Bm-Hm.top}px)`, {
        left: Dm,
        top: Bm,
        right: Dm + xm,
        bottom: Bm + Am
      })
    }

    function OU(mm) {
      const Hm = [];
      for (const Um of document.querySelectorAll(mm)) {
        const mm = Um.getBoundingClientRect();
        mm.width > 0 && "visible" === getComputedStyle(Um).visibility && Hm.push(mm)
      }
      return Hm
    }

    function fU(mm, Hm) {
      return mm.clientX >= Hm.left - 8 && mm.clientX <= Hm.right + 8 && mm.clientY >= Hm.top - 8 && mm.clientY <= Hm.bottom + 8
    }
    var GU = Um(13804);
    const wU = 1e3;
    class YU {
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
      hold(mm, Hm) {
        this.suspended || (this.offered ? Hm || this.setPhase("idle") : mm && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), wU)) : mm || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(mm) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const Hm = this.phase;
        this.phase = mm, this.deps.onPhase(mm, Hm)
      }
    }
    const iU = 25 * Math.PI / 180,
      md = 45 * Math.PI / 180;
    class Hd extends YU {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(mm, Hm, Um) {
        this.speed = Um;
        const dm = Math.hypot(mm, Hm),
          xm = dm > 0 ? Math.acos(Math.min(1, -Hm / dm)) : Math.PI;
        this.hold(dm >= .8 && xm <= iU, dm >= .5 && xm <= md)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var Ud = Um(5024);

    function dd(mm) {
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
    const xd = (0, Am.forwardRef)((function(mm, Hm) {
      let {
        className: Um
      } = mm;
      const dm = "round" === (0, Ud.rb)().hudShape;
      return (0, hm.jsx)("svg", {
        className: Um,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, hm.jsx)("rect", {
          ref: Hm,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: dm ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Ad = Um(1592);

    function Dd(mm, Hm) {
      const Um = (0, Am.useRef)(Hm);
      Um.current = Hm;
      const dm = (0, Am.useRef)(mm);
      dm.current = mm, (0, Am.useEffect)((() => {
        if (!mm) return;
        const Hm = mm => {
            Um.current(mm)
          },
          dm = () => {
            "hidden" === document.visibilityState && Hm({
              cause: "hidden"
            })
          },
          xm = () => {
            Hm({
              cause: "blur"
            })
          };
        let Am = window.innerWidth;
        const Dm = () => {
            const mm = window.innerWidth !== Am;
            Am = window.innerWidth, Hm({
              cause: "resize",
              widthChanged: mm
            })
          },
          Bm = (0, Ad.p)((mm => {
            let {
              keepsMovement: Um
            } = mm;
            Hm({
              cause: "unlock",
              keepsMovement: Um
            })
          }));
        return document.addEventListener("visibilitychange", dm), window.addEventListener("blur", xm), window.addEventListener("resize", Dm), () => {
          Bm(), document.removeEventListener("visibilitychange", dm), window.removeEventListener("blur", xm), window.removeEventListener("resize", Dm)
        }
      }), [mm]), (0, Om.b)("localPlayerAliveSet", (() => {
        dm.current && Um.current({
          cause: "aliveSet"
        })
      }))
    }

    function Bd(mm, Hm) {
      const Um = (0, Am.useRef)(null),
        dm = (0, Am.useRef)(Hm);
      return dm.current = Hm, (0, Am.useEffect)((() => {
        if (!mm) return;
        const {
          create: Hm,
          elementRef: xm,
          ringRef: Am,
          classPrefix: Dm
        } = dm.current, Bm = {
          charging: `${Dm}Charging`,
          armed: `${Dm}Armed`,
          ready: `${Dm}Ready`,
          locked: `${Dm}Locked`
        };
        let Pm = null;
        const Lm = Hm({
          onPhase: (mm, Hm) => {
            const Um = xm.current;
            if (null !== Um) {
              for (const [Hm, dm] of Object.entries(Bm)) Um.classList.toggle(dm, Hm === mm);
              if ("charging" === mm) Pm = dd(Am.current);
              else if ("idle" === mm) {
                var Dm;
                null === (Dm = Pm) || void 0 === Dm || Dm.cancel(), Pm = null
              }
              var Lm, Fm;
              if ("armed" === mm && "charging" === Hm && dm.current.onArmed(), "ready" === mm && GU.g.play("lockReady"), "locked" === mm) GU.g.play("lockLocked"), null === (Lm = (Fm = dm.current).onLocked) || void 0 === Lm || Lm.call(Fm);
              "locked" === Hm && dm.current.onUnlocked()
            }
          }
        });
        return Um.current = Lm, () => {
          Lm.cancel(), Um.current = null
        }
      }), [mm]), Dd(mm, (mm => {
        const Hm = Um.current;
        if (null === Hm) return;
        const {
          keptBehindMovementPanels: xm,
          resizeEnds: Am
        } = dm.current;
        "unlock" === mm.cause && mm.keepsMovement && xm || "resize" === mm.cause && !(Am && mm.widthChanged) ? Hm.suspendArming() : Hm.suspend()
      })), Um
    }
    const Pd = "data-joystick-tap";

    function Ld(mm) {
      var Hm, Um;
      const dm = null === (Hm = (Um = mm).closest) || void 0 === Hm ? void 0 : Hm.call(Um, `[${Pd}]`);
      return dm instanceof HTMLElement ? dm : null
    }
    class Fd {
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
      land(mm, Hm) {
        null === this.tap && (this.tap = {
          key: mm,
          id: Hm.identifier,
          x: Hm.clientX,
          y: Hm.clientY
        }, (0, qH.e)(mm, !0))
      }
      slidFrom(mm) {
        const Hm = this.tap,
          Um = Hm ? mm.find((mm => mm.identifier === Hm.id)) : void 0;
        if (!Um || Math.hypot(Um.clientX - Hm.x, Um.clientY - Hm.y) <= 12) return null;
        const dm = this.landed;
        return this.end(!1), dm
      }
      end(mm) {
        const Hm = this.tap;
        Hm && (this.tap = null, (0, qH.e)(Hm.key, !1), mm && Hm.key.click())
      }
    }
    var hd = Um(5087);

    function bd(mm, Hm, Um) {
      const dm = function(mm, Hm, Um) {
        const dm = Um.map((Um => ({
            left: Math.max(0, Um.left),
            top: Math.max(0, Um.top),
            right: Math.min(mm, Um.right),
            bottom: Math.min(Hm, Um.bottom)
          }))).filter((mm => mm.right > mm.left && mm.bottom > mm.top)),
          xm = [...new Set([0, Hm, ...dm.flatMap((mm => [mm.top, mm.bottom]))])].sort(((mm, Hm) => mm - Hm)),
          Am = [];
        for (let Dm = 0; Dm < xm.length - 1; Dm++) {
          const Hm = xm[Dm],
            Um = xm[Dm + 1],
            Bm = dm.filter((mm => mm.top <= Hm && mm.bottom >= Um)).map((mm => [mm.left, mm.right])).sort(((mm, Hm) => mm[0] - Hm[0]));
          let Pm = 0;
          for (const [mm, dm] of Bm) mm > Pm && Am.push({
            left: Pm,
            top: Hm,
            right: mm,
            bottom: Um
          }), Pm = Math.max(Pm, dm);
          Pm < mm && Am.push({
            left: Pm,
            top: Hm,
            right: mm,
            bottom: Um
          })
        }
        return Am
      }(mm, Hm, Um);
      if (0 === dm.length) return 'path("M0 0Z")';
      if (1 === dm.length && 0 === dm[0].left && 0 === dm[0].top && dm[0].right === mm && dm[0].bottom === Hm) return "";
      const xm = mm => Math.round(10 * mm) / 10;
      return `path("${dm.map((mm=>`M${xm(mm.left)} ${xm(mm.top)}H${xm(mm.right)}V${xm(mm.bottom)}H${xm(mm.left)}Z`)).join("")}")`
    }

    function kd(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const xm = [],
        Am = 2 * Um / dm;
      for (let Dm = 0; Dm < dm; Dm++) {
        const dm = Hm - Um + Dm * Am,
          Bm = dm + Am,
          Pm = Math.min(Math.max(Hm, dm), Bm) - Hm,
          Lm = Math.sqrt(Math.max(0, Um * Um - Pm * Pm));
        xm.push({
          left: mm - Lm,
          top: dm,
          right: mm + Lm,
          bottom: Bm
        })
      }
      return xm
    }
    var Rd = Um(8360);

    function ld(mm) {
      const Hm = mm.getBoundingClientRect(),
        Um = {
          left: Hm.left,
          top: Hm.top,
          right: Hm.right,
          bottom: Hm.bottom
        },
        dm = (0, gU.k)(mm);
      if (dm.whole) return [Um];
      const xm = function(mm) {
          const Hm = mm.right - mm.left,
            Um = mm.bottom - mm.top,
            dm = Math.min(Hm, Um) / 2,
            xm = (mm.left + mm.right) / 2,
            Am = (mm.top + mm.bottom) / 2;
          return Hm >= Um ? [{
            left: mm.left + dm,
            top: mm.top,
            right: mm.right - dm,
            bottom: mm.bottom
          }, ...kd(mm.left + dm, Am, dm), ...kd(mm.right - dm, Am, dm)] : [{
            left: mm.left,
            top: mm.top + dm,
            right: mm.right,
            bottom: mm.bottom - dm
          }, ...kd(xm, mm.top + dm, dm), ...kd(xm, mm.bottom - dm, dm)]
        }(Um),
        Am = dm.keyBox;
      if (Am) {
        const mm = (Um.left + Um.right) / 2,
          Hm = (Um.top + Um.bottom) / 2;
        xm.push({
          left: mm - Am.width / 2,
          top: Hm - Am.height / 2,
          right: mm + Am.width / 2,
          bottom: Hm + Am.height / 2
        })
      }
      return xm
    }

    function Id(mm) {
      const Hm = mm.getBoundingClientRect();
      return 0 === Hm.width && 0 === Hm.height || "visible" !== getComputedStyle(mm).visibility ? [] : [(0, Rd.s)(Hm, 44)]
    }

    function Nd(mm, Hm) {
      (0, Am.useEffect)((() => {
        const Um = mm.current;
        if (!Hm || !Um) return;
        const dm = () => {
          const mm = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            Hm = mm.find((mm => mm.classList.contains("TouchInteractHit")));
          Hm !== xm && (xm && Am.unobserve(xm), xm = Hm, Hm && Am.observe(Hm));
          const dm = Array.from(document.querySelectorAll(RH.d)),
            Dm = [...mm.flatMap((mm => ld(mm))), ...dm.flatMap(Id)],
            Bm = function(mm, Hm) {
              const Um = Hm.map((Hm => ({
                left: Hm.left - mm.left,
                top: Hm.top - mm.top,
                right: Hm.right - mm.left,
                bottom: Hm.bottom - mm.top
              })));
              return bd(Math.ceil(mm.width), Math.ceil(mm.height), Um)
            }(Um.getBoundingClientRect(), Dm);
          Um.style.clipPath !== Bm && (Um.style.clipPath = Bm)
        };
        let xm;
        const Am = new ResizeObserver((() => {
          dm()
        }));
        dm(), Am.observe(Um);
        const Dm = Um.closest(".InGameUi"),
          Bm = new MutationObserver(dm);
        Dm && Bm.observe(Dm, {
          attributes: !0,
          attributeFilter: ["class", kU.g]
        });
        const Pm = [(0, am.p)(lH.e, dm), (0, am.p)(RH.v, dm), (0, am.p)(RH.f, dm)];
        return () => {
          Am.disconnect(), Bm.disconnect();
          for (const mm of Pm) mm();
          Um.style.clipPath = ""
        }
      }), [mm, Hm])
    }
    var sd = Um(7532);

    function pd(mm) {
      let {
        onMove: Hm,
        mode: Um,
        speedCurve: dm,
        autorun: xm = !1,
        keys: Dm
      } = mm;
      const Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null),
        Lm = (0, Am.useRef)(null),
        Fm = (0, Am.useRef)(null),
        bm = (0, Am.useRef)(null),
        Rm = (0, Am.useRef)(null),
        lm = (0, Am.useRef)(null),
        Im = (0, Am.useRef)(new Fd).current,
        Nm = (0, Am.useRef)(null),
        pm = (0, Am.useRef)(null),
        Mm = (0, Am.useRef)(null),
        Qm = (0, Am.useRef)(!1),
        qm = (0, Am.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: cm
        } = (0, Km.I)(),
        Xm = (0, sd.t)(Um),
        tm = (0, sm.l)(["notchSize"]).notchSize,
        jm = tm.left,
        Zm = (0, Am.useRef)(16),
        Cm = (0, hd.f)(),
        [nm, om, zm] = "pinned" === Um ? (0, Ud.i)("joystick") : (0, Ud.I)(Cm.hudElements, "joystick"),
        um = "pinned" === Um ? null : Cm.hudSafe,
        Tm = Math.max(sd.o, sd.r * zm);
      Nd(Pm, "pinned" !== Um);
      const em = function(mm, Hm, Um, dm, xm) {
        const Dm = (0, Am.useRef)(null),
          Bm = () => {
            clearInterval(Dm.current), Dm.current = null
          },
          Pm = Bd(mm, {
            create: mm => new Hd(mm),
            elementRef: Hm,
            ringRef: Um,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: xm,
            onLocked: () => {
              Dm.current = setInterval((() => {
                km.gameBridge.lookup("dropAhead", null) && (GU.g.play("autorunLedgeStop"), Pm.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Bm(), dm()
            }
          });
        return (0, Am.useEffect)((() => Bm), []), Pm
      }(xm, Lm, Nm, (() => {
        fm(), Om()
      }), (() => {
        Sm(), null === Mm.current && em.current.suspend()
      }));

      function Sm() {
        const mm = Lm.current.getBoundingClientRect();
        Mm.current = WU(pm.current, mm, 80, OU(`.TouchInventoryKey, .TouchSprintKey, ${RH.d}`)), Qm.current = null !== Mm.current && fU(qm.current, Mm.current)
      }

      function rm() {
        const {
          innerWidth: mm,
          innerHeight: Hm
        } = window, Um = (0, RH.H)(um, mm, Hm, (0, RH.O)(tm, mm, Hm), Zm.current);
        return {
          left: Um[3],
          bottom: Um[2]
        }
      }

      function gm() {
        const {
          innerWidth: mm,
          innerHeight: Hm
        } = window, Um = rm(), dm = jm * mm / 100 + Um.left, xm = Bm.current.offsetHeight || Hm, Am = ((0, MH.i)(mm, Hm) ? sd.j : sd.g) + Um.bottom;
        return {
          x: Math.min(mm - Tm, Math.max(Tm, dm + sd.n + nm * mm)),
          y: Math.min(xm - Tm, Math.max(Tm, xm - Am + om * xm))
        }
      }

      function ym(mm) {
        Lm.current.style.transform = `translate(${mm.x-Tm}px, ${mm.y-Tm}px)`
      }

      function Em(mm) {
        const Hm = Lm.current;
        Hm.classList.add("Resting"), Hm.classList.remove("AutorunHome"), Hm.classList.toggle("Returning", mm), Hm.style.display = "fixed_hidden" === Um ? "none" : "block", ym(gm())
      }

      function Vm() {
        var mm;
        if (null !== (mm = em.current) && void 0 !== mm && mm.locked) {
          const mm = Lm.current;
          mm.classList.remove("Resting", "Returning"), mm.classList.add("AutorunHome"), mm.style.display = "block", ym(gm())
        } else Em(!1)
      }
      const Wm = (0, Am.useRef)({
        rehomeFixed: Vm,
        release: Gm
      });

      function Om() {
        Xm ? Em("fixed_shown" === Um) : "floating" === Um && (Lm.current.style.display = "none"), Hm({
          x: 0,
          y: 0
        })
      }

      function fm() {
        Rm.current = null, lm.current = null, bm.current = null, Lm.current.classList.remove("Held"), Fm.current.style.transform = "translate(-50%, -50%)"
      }

      function Gm(mm) {
        fm();
        const Um = em.current;
        mm && null !== Um && void 0 !== Um && Um.lift() ? Hm({
          x: 0,
          y: -Um.lockedSpeed
        }) : (null === Um || void 0 === Um || Um.cancel(), Om())
      }

      function wm(mm) {
        var Hm;
        if (Rm.current = mm.identifier, lm.current = {
            identifier: mm.identifier,
            clientX: mm.clientX,
            clientY: mm.clientY
          }, null === (Hm = em.current) || void 0 === Hm || Hm.startTouch(), Lm.current.classList.add("Held"), Lm.current.classList.remove(EU), "pinned" === Um) {
          const mm = Lm.current.getBoundingClientRect();
          bm.current = {
            x: mm.left + mm.width / 2,
            y: mm.top + mm.height / 2
          }
        } else {
          bm.current = {
            x: mm.clientX,
            y: mm.clientY
          }, Lm.current.classList.remove("Resting", "Returning", "AutorunHome"), Lm.current.style.display = "block";
          const Hm = Bm.current.getBoundingClientRect();
          ym({
            x: mm.clientX - Hm.left,
            y: mm.clientY - Hm.top
          }), xm && (qm.current = {
            clientX: mm.clientX,
            clientY: mm.clientY
          }, Sm())
        }
      }

      function Ym(mm) {
        const Um = Im.slidFrom(Array.from(mm.touches));
        Um && null === Rm.current && wm(Um);
        const xm = Array.from(mm.touches).find((mm => mm.identifier === Rm.current));
        if (null === bm.current || null === Rm.current || (0, bH.L)(xm)) return;
        const Am = em.current,
          Dm = xm.clientX - bm.current.x,
          Bm = xm.clientY - bm.current.y,
          Pm = Math.hypot(Dm, Bm),
          Lm = Pm > 0 ? Math.min(1, Tm / Pm) : 0,
          hm = Dm * Lm,
          am = Bm * Lm,
          km = Math.hypot(hm, am) / Tm,
          lm = dm && km > 0 ? dm(km) / km : 1;
        Fm.current.style.transform = `translate(calc(-50% + ${hm}px), calc(-50% + ${am}px))`;
        const Nm = hm / Tm,
          sm = am / Tm;
        if (Hm({
            x: Nm * lm,
            y: sm * lm
          }), null !== Am && null !== Mm.current) {
          Am.move(Nm, sm, km * lm), qm.current = {
            clientX: xm.clientX,
            clientY: xm.clientY
          };
          const mm = Qm.current;
          Qm.current = fU(xm, Mm.current), Qm.current !== mm && Am.target(Qm.current)
        }
      }
      return Wm.current = {
          rehomeFixed: Vm,
          release: Gm
        }, (0, Am.useLayoutEffect)((() => {
          if (!Xm) return;
          const mm = () => {
            Zm.current = (0, RH.S)(document)
          };
          mm(), null === Rm.current && Wm.current.rehomeFixed();
          const Hm = () => {
              mm(), null === Rm.current && Wm.current.rehomeFixed()
            },
            Um = new ResizeObserver(Hm);
          Um.observe(Bm.current);
          const dm = (0, am.p)(RH.f, Hm),
            xm = Lm.current;
          return () => {
            Um.disconnect(), dm(), xm.classList.remove("Resting", "Returning", "AutorunHome"), null === Rm.current && (xm.style.display = "", xm.style.transform = "")
          }
        }), [Xm, Um, tm, nm, om, Tm, um]),
        function(mm, Hm, Um) {
          (0, Am.useLayoutEffect)((() => {
            const dm = mm.current;
            if (dm.classList.toggle(EU, "floating" === Hm && "" === dm.style.display), "floating" !== Hm) return;
            const xm = document.documentElement.style;
            return xm.setProperty(VU, 2 * Um + "px"), () => {
              xm.removeProperty(VU)
            }
          }), [mm, Hm, Um])
        }(Lm, Um, Tm), (0, Am.useEffect)((() => {
          const mm = (mm, Hm) => {
              if (null === Hm) return null;
              const Um = lU(mm.changedTouches, Hm.identifier),
                dm = "touchstart" === mm.type && null !== Um && (Um.clientX !== Hm.clientX || Um.clientY !== Hm.clientY);
              return IU(mm.touches, Hm.identifier) && !dm ? null : {
                lifted: "touchend" === mm.type && null !== Um
              }
            },
            Hm = Hm => {
              const Um = mm(Hm, lm.current);
              Um && Wm.current.release(Um.lifted);
              const dm = mm(Hm, Im.landed);
              dm && Im.end(dm.lifted)
            },
            Um = () => {
              null !== Rm.current && Wm.current.release(!1), Im.end(!1)
            },
            dm = () => {
              "hidden" === document.visibilityState && Um()
            };
          document.addEventListener("touchstart", Hm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", Hm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", Hm, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", Hm, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Um), document.addEventListener("visibilitychange", dm);
          const xm = (0, Ad.p)((mm => {
            let {
              keepsMovement: Hm
            } = mm;
            Hm || Um()
          }));
          return () => {
            xm(), document.removeEventListener("touchstart", Hm, {
              capture: !0
            }), document.removeEventListener("touchmove", Hm, {
              capture: !0
            }), document.removeEventListener("touchend", Hm, {
              capture: !0
            }), document.removeEventListener("touchcancel", Hm, {
              capture: !0
            }), window.removeEventListener("blur", Um), document.removeEventListener("visibilitychange", dm)
          }
        }), []), (0, Am.useEffect)((() => {
          const mm = Bm.current,
            Hm = mm => {
              mm.preventDefault()
            };
          return mm.addEventListener("touchstart", Hm, {
            passive: !1
          }), () => {
            mm.removeEventListener("touchstart", Hm)
          }
        }), []), (0, hm.jsxs)("div", {
          ref: Bm,
          className: "JoystickZone",
          style: Xm && (nm > 0 || zm > 1 || rm().left > 0) ? {
            width: `max(35vw, calc(${jm+100*nm}vw + ${rm().left+sd.n+Tm+24}px))`
          } : void 0,
          onTouchStart: function(mm) {
            const Hm = Array.from(mm.changedTouches).filter((mm => {
              var Hm;
              return null === (Hm = Bm.current) || void 0 === Hm ? void 0 : Hm.contains(mm.target)
            }));
            for (const dm of Hm) {
              const mm = Ld(dm.target);
              mm && Im.land(mm, dm)
            }
            const Um = Hm.find((mm => null === Ld(mm.target)));
            Um && null === Rm.current && (wm(Um), Ym(mm))
          },
          onTouchMove: Ym,
          children: [(0, hm.jsx)("div", {
            ref: Pm,
            className: "JoystickTouchLayer"
          }), (0, hm.jsxs)("div", {
            ref: Lm,
            className: "Joystick",
            style: {
              width: 2 * Tm + "px",
              height: 2 * Tm + "px",
              transform: "pinned" === Um ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, hm.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * Tm + "px",
                height: 2 * Tm + "px"
              }
            }), xm && (0, hm.jsxs)(hm.Fragment, {
              children: [(0, hm.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, hm.jsx)("circle", {
                  ref: Nm,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, hm.jsxs)("div", {
                ref: pm,
                className: "AutorunTarget",
                children: [(0, hm.jsx)(Jm.d, {
                  name: "lock"
                }), cm("settingsMenu:autoRun")]
              })]
            }), (0, hm.jsx)("div", {
              ref: Fm,
              className: "JoystickKnob",
              style: {
                width: `${Tm}px`,
                height: `${Tm}px`
              }
            })]
          }), Dm]
        })
    }
    const Md = .35,
      Kd = .22;

    function Qd(mm) {
      if (mm < .1) return 0;
      if (mm < Md) {
        const Hm = (mm - .1) / (Md - .1);
        return .06 + .16 * Hm * Hm
      }
      return mm < .85 ? Kd + .78 * (mm - Md) / .5 : 1
    }
    var qd = Um(43147);
    class cd extends YU {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(mm, Hm) {
        this.start = {
          x: mm,
          y: Hm
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(mm, Hm, Um) {
        const dm = Math.hypot(mm - this.start.x, Hm - this.start.y) <= 12;
        this.moved ||= !dm;
        const xm = null !== Um && Hm < this.start.y - 12 && fU({
          clientX: mm,
          clientY: Hm
        }, Um);
        this.hold(!this.moved, dm || xm)
      }
    }
    var vd = Um(43151);

    function Xd(mm, Hm) {
      return null === Hm ? null : lU(mm.nativeEvent.changedTouches, Hm.id)
    }

    function td(mm) {
      let {
        lockable: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), dm = (0, Am.useRef)(!1);
      (0, qd.n)(SU.w.Jump, dm);
      const xm = (0, Am.useRef)(null),
        Dm = (0, Am.useRef)(null),
        Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null),
        Lm = (0, Am.useRef)(null),
        Fm = (0, Am.useRef)(null),
        bm = (0, Am.useRef)(!1),
        am = (mm, Hm) => {
          dm.current = mm, (0, rU.p)(SU.w.Jump, mm, Hm)
        },
        km = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          dm.current && (xm.current && (0, qH.e)(xm.current, !1), am(!1, mm))
        },
        Rm = Bd(Hm, {
          create: mm => new cd(mm),
          elementRef: xm,
          ringRef: Dm,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const mm = xm.current.getBoundingClientRect(),
              Hm = Bm.current.parentElement,
              Um = Hm.getBoundingClientRect(),
              dm = {
                left: Um.left + Hm.clientLeft,
                top: Um.top + Hm.clientTop,
                right: Um.right - Hm.clientLeft,
                bottom: Um.bottom - Hm.clientTop
              };
            if (Lm.current = WU(Bm.current, dm, 16, OU(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${RH.d}`)), null === Lm.current) return void Rm.current.suspend();
            const Am = Lm.current;
            Fm.current = {
              left: Math.min(mm.left, Am.left),
              top: Am.top,
              right: Math.max(mm.right, Am.right),
              bottom: mm.bottom
            }, bm.current = null !== Pm.current && fU({
              clientX: Pm.current.x,
              clientY: Pm.current.y
            }, Am)
          },
          onUnlocked: () => {
            null === Pm.current && km()
          }
        }),
        lm = mm => {
          var Hm;
          Pm.current = null, null === (Hm = Rm.current) || void 0 === Hm || Hm.cancel(), km(mm)
        },
        Im = (0, vd.e)((() => {
          lm()
        })),
        Nm = mm => {
          const Hm = Pm.current;
          var Um;
          return null === Hm ? null !== (Um = Rm.current) && void 0 !== Um && Um.locked ? null : "lifted" : Xd(mm, Hm) ? "lifted" : IU(mm.nativeEvent.touches, Hm.id) ? null : "dropped"
        };
      return (0, hm.jsxs)(qd.e, {
        ref: xm,
        slot: qd.g.Jump,
        className: "JumpKey",
        onTouchStart: mm => {
          Im.onTouchStart(mm), (0, qH.e)(mm.currentTarget, !0), null === Pm.current || IU(mm.nativeEvent.touches, Pm.current.id) || lm();
          const Hm = mm.changedTouches[0];
          var Um;
          null === Pm.current && Hm && (Pm.current = {
            id: Hm.identifier,
            x: Hm.clientX,
            y: Hm.clientY
          }, null === (Um = Rm.current) || void 0 === Um || Um.press(Hm.clientX, Hm.clientY));
          dm.current || am(!0, mm.nativeEvent)
        },
        onTouchMove: mm => {
          const Hm = Pm.current,
            Um = Xd(mm, Hm);
          if (!Um) return;
          const dm = Rm.current;
          if (null === dm || void 0 === dm || dm.move(Um.clientX, Um.clientY, Fm.current), null !== dm && void 0 !== dm && dm.offered) {
            const mm = fU(Um, Lm.current);
            mm !== bm.current && (bm.current = mm, dm.target(mm))
          }
          Hm.x = Um.clientX, Hm.y = Um.clientY
        },
        onTouchEnd: mm => {
          var Hm;
          Im.onTouchEnd(mm);
          const Um = Nm(mm);
          null !== Um && ("dropped" !== Um ? (Pm.current = null, null !== (Hm = Rm.current) && void 0 !== Hm && Hm.lift() ? (0, qH.e)(mm.currentTarget, !1) : km(mm.nativeEvent)) : lm(mm.nativeEvent))
        },
        onTouchCancel: mm => {
          Im.onTouchCancel(mm), null !== Nm(mm) && lm(mm.nativeEvent)
        },
        children: [(0, hm.jsx)(Jm.d, {
          name: "arrow-up-from-line"
        }), Hm && (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, hm.jsx)(Jm.d, {
              name: "lock"
            })
          }), (0, hm.jsx)(xd, {
            ref: Dm,
            className: "JumpLockRing"
          }), (0, hm.jsxs)("div", {
            ref: Bm,
            className: "JumpLockTarget",
            children: [(0, hm.jsx)(Jm.d, {
              name: "lock"
            }), Um("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var jd = Um(2300);

    function Zd(mm) {
      let {
        hidden: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), dm = (0, pm.n)("useInventory"), xm = (0, Am.useRef)(null), Dm = (0, Am.useRef)(null), Bm = (0, Am.useRef)(null), Pm = () => {
        var mm;
        const Hm = Bm.current;
        null !== Hm && (Bm.current = null, clearTimeout(Hm.timer), Hm.ring.cancel(), Hm.stopWatching(), null === (mm = xm.current) || void 0 === mm || mm.classList.remove("DropKeyCharging"))
      }, Lm = () => {
        Pm(), xm.current && (0, qH.e)(xm.current, !1)
      }, Fm = mm => {
        null !== Bm.current && Bm.current.pointerId !== mm.pointerId || Lm()
      };
      (0, Om.b)("hotbarSlotRequested", Pm), (0, Om.b)("hotbarScrolled", Pm);
      const bm = !1 !== dm;
      Dd(bm, Lm), (0, Am.useEffect)((() => {
        !Hm && bm || Lm()
      }), [Hm, bm]), (0, Am.useEffect)((() => Pm), []);
      const am = (0, vd.e)(Lm, {
        pressesOnPointerDown: !0
      });
      return bm ? (0, hm.jsxs)(qd.e, {
        ref: xm,
        slot: qd.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Um("touchKeys:drop"),
        ...am,
        onPointerDown: mm => {
          (0, qH.e)(mm.currentTarget, !0), "touch" !== mm.pointerType && (0, jd.b)(mm.currentTarget, mm.pointerId), Pm();
          const Hm = mm.nativeEvent;
          if (!(0, rU.e)(SU.w.Drop, Hm)) return;
          mm.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Um
          } = Hm, dm = mm => {
            mm.pointerId !== Um && Lm()
          };
          window.addEventListener("pointerdown", dm, {
            capture: !0
          });
          let xm = () => {};
          if (null === km.gameBridge.untilState("hotbar")) {
            const mm = km.gameBridge.latest("hotbar").selectedSlot;
            xm = km.gameBridge.subscribe("hotbar", (Hm => {
              Hm.selectedSlot !== mm && Lm()
            }))
          }
          const {
            isTrusted: Am
          } = Hm;
          Bm.current = {
            pointerId: Um,
            ring: dd(Dm.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", dm, {
                capture: !0
              }), xm()
            },
            timer: setTimeout((() => {
              Pm(), (0, rU.e)(SU.w.DropStack, {
                isTrusted: Am,
                timeStamp: performance.now()
              }) && GU.g.play("lockLocked")
            }), wU)
          }
        },
        onPointerUp: Fm,
        onPointerCancel: Fm,
        onPointerMove: mm => {
          null !== Bm.current && (Bm.current.pointerId !== mm.pointerId || fU(mm, mm.currentTarget.getBoundingClientRect()) || Lm())
        },
        children: [(0, hm.jsx)(Jm.d, {
          name: "hand-holding-box"
        }), (0, hm.jsx)(xd, {
          ref: Dm,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Cd = Um(13795);

    function nd(mm) {
      let {
        atHome: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), dm = (0, Cd.k)((0, pm.n)("runningSpeed"), (0, pm.n)("walkingSpeed")), xm = (0, Ud.t)((0, hd.f)().hudElements, "sprint"), Dm = (0, Lm.h)(Cd.b, (0, Cd.d)()), Pm = (0, CH.c)(), Fm = dm && !Pm, bm = (0, Am.useRef)(null), [am, km] = function(mm) {
        const [Hm, Um] = (0, Am.useState)(!1);
        return (0, Am.useEffect)((() => {
          if (!Hm) return;
          const dm = Hm => {
              Array.from(Hm.touches).some((Hm => {
                var Um;
                return null === (Um = mm.current) || void 0 === Um ? void 0 : Um.contains(Hm.target)
              })) || Um(!1)
            },
            xm = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const mm of xm) document.addEventListener(mm, dm, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const mm of xm) document.removeEventListener(mm, dm, {
              capture: !0
            })
          }
        }), [Hm, mm]), [Hm, () => {
          Um(!0)
        }]
      }(bm);
      return (0, Am.useEffect)((() => {
        dm && !xm || (0, Cd.h)(!0)
      }), [dm, xm]), (0, Am.useEffect)((() => () => {
        (0, Cd.h)(!0)
      }), []), Fm || am ? (0, hm.jsx)("div", {
        ref: bm,
        className: Fm ? Bm()("TouchSprintHit", {
          AtHome: Hm
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": Dm,
        "aria-label": Um("touchKeys:sprint"),
        [Pd]: "",
        style: Fm ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: km,
        onClick: () => {
          Fm && (0, Cd.h)(!(0, Cd.d)())
        },
        children: (0, hm.jsx)("div", {
          className: Fm ? Bm()("TouchKey TouchSprintKey", {
            Lit: Dm
          }) : void 0,
          children: (0, hm.jsx)(Jm.d, {
            name: Dm ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const od = new WeakMap;
    class zd {
      constructor(mm) {
        this.zones = mm, this.followed = new Map, this.onStart = mm => {
          if (this.releaseMissing(mm.touches), mm.target instanceof HTMLCanvasElement)
            for (let Um = 0; Um < mm.changedTouches.length; Um++) {
              var Hm;
              const {
                identifier: dm,
                clientX: xm,
                clientY: Am
              } = mm.changedTouches[Um];
              this.release(dm);
              const Dm = this.zones.hitZone(xm, Am);
              if (!Dm) continue;
              const {
                key: Bm
              } = Dm;
              null === (Hm = od.get(Bm)) || void 0 === Hm || Hm.cancel();
              const Pm = {
                hit: Dm.element,
                key: Bm,
                x: Dm.x,
                y: Dm.y,
                reach: .6 * Dm.radius
              };
              this.followed.set(dm, Pm), (0, qH.e)(Dm.element, !0), Jd(Pm, xm, Am)
            }
        }, this.onMove = mm => {
          this.releaseMissing(mm.touches);
          for (let Hm = 0; Hm < mm.changedTouches.length; Hm++) {
            const {
              identifier: Um,
              clientX: dm,
              clientY: xm
            } = mm.changedTouches[Hm], Am = this.followed.get(Um);
            Am && Jd(Am, dm, xm)
          }
        }, this.onEnd = mm => {
          for (let Hm = 0; Hm < mm.changedTouches.length; Hm++) this.release(mm.changedTouches[Hm].identifier)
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
        for (const Hm of [...this.followed.keys()]) IU(mm, Hm) || this.release(Hm)
      }
      releaseAll() {
        for (const mm of [...this.followed.keys()]) this.release(mm)
      }
      release(mm) {
        const Hm = this.followed.get(mm);
        if (!Hm) return;
        this.followed.delete(mm);
        for (const xm of this.followed.values())
          if (xm.key === Hm.key) return;
        (0, qH.e)(Hm.hit, !1);
        const {
          key: Um
        } = Hm, dm = Um.style.translate;
        Um.style.translate = "", dm && od.set(Um, Um.animate({
          translate: [dm, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Jd(mm, Hm, Um) {
      let {
        key: dm,
        x: xm,
        y: Am,
        reach: Dm
      } = mm;
      const Bm = Hm - xm,
        Pm = Um - Am,
        Lm = Math.min(1, Dm / (Math.hypot(Bm, Pm) || 1));
      dm.style.translate = `${Bm*Lm}px ${Pm*Lm}px`
    }
    var ud = Um(1814);
    const Td = "threeFingerHintShown",
      ed = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Sd = 0,
      rd = !1;

    function gd() {
      const mm = new Set;
      let Hm = -1 / 0,
        Um = -1 / 0,
        dm = null,
        Am = 0;
      const Dm = () => {
          mm.clear()
        },
        Bm = Dm => {
          if (Dm.touches.length > 0) return;
          for (let Hm = 0; Hm < Dm.changedTouches.length; Hm++) mm.add(Dm.changedTouches[Hm].identifier);
          const Bm = mm.size;
          if (Bm < 3 || !(0, Ad.A)()) return;
          if (Am = Bm, null !== dm) return;
          const Pm = performance.now(),
            Lm = Hm >= Pm - 200;
          dm = setTimeout((() => {
            if (dm = null, !(0, Ad.A)()) return;
            const mm = Um >= Pm - 200 || document.hidden;
            ! function(mm, Hm) {
              var Um;
              const dm = (0, DU.getOperatingSystem)();
              Sd < 5 && (Sd++, (0, xm.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === Hm ? `${dm}:${mm}` : `${dm}:${mm}:${Hm}`
              })), null === Hm && (rd || !0 === Mm.f.getItem(Td) || (rd = !0, Mm.f.setItem(Td, !0), ud.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Um = ed[dm]) && void 0 !== Um ? Um : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Am, mm ? "hide" : Lm ? "blur" : null)
          }), 500)
        },
        Pm = () => {
          Um = performance.now()
        },
        Lm = () => {
          Hm = performance.now()
        },
        Fm = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", Dm, Fm), document.addEventListener("touchcancel", Bm, Fm), document.addEventListener("visibilitychange", Pm), window.addEventListener("blur", Lm), window.addEventListener("resize", Pm), window.addEventListener("orientationchange", Pm), () => {
        document.removeEventListener("touchstart", Dm, Fm), document.removeEventListener("touchcancel", Bm, Fm), document.removeEventListener("visibilitychange", Pm), window.removeEventListener("blur", Lm), window.removeEventListener("resize", Pm), window.removeEventListener("orientationchange", Pm), null !== dm && clearTimeout(dm)
      }
    }
    var yd = Um(43157);
    const Ed = () => {
      const mm = (0, ZH.i)(),
        Hm = (0, wm.y)(),
        Um = (0, ym.i)();
      return mm || Hm || Um
    };

    function Vd(mm) {
      (0, gU.n)(mm.x, mm.y), 0 === mm.x && 0 === mm.y || am.l.Oh("stickMoved")
    }
    const Wd = (0, Am.memo)((function() {
        const mm = Ed(),
          Hm = (0, CH.c)(),
          {
            joystickMode: Um,
            touchSpeedCurve: dm,
            autorun: xm
          } = (0, sm.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Am.useEffect)((() => ((0, yU.j)(SU.z.TouchControls, SU.z.TouchControls), () => {
          (0, yU.j)(SU.z.TouchControls, 0), (0, gU.n)(0, 0)
        })), []), (0, Am.useEffect)(gd, []), (0, hm.jsx)("div", {
          className: Bm()("TouchMovementWrapper", {
            Hidden: mm,
            UnderInventory: Hm
          }),
          "data-camera-keeper": "",
          children: (0, hm.jsx)(pd, {
            onMove: Vd,
            mode: Um,
            speedCurve: dm ? Qd : void 0,
            autorun: xm,
            keys: (0, hm.jsx)(nd, {
              atHome: !(0, sd.t)(Um)
            })
          })
        })
      })),
      Od = (0, Am.memo)((function() {
        const mm = Ed(),
          Hm = (0, CH.c)(),
          Um = mm || Hm,
          {
            clientEscMenuOptions: dm
          } = (0, sm.l)(["clientEscMenuOptions"]),
          xm = dm.touchActionButtons;
        (0, Am.useEffect)((() => new zd(gU.m).start()), []), (0, Am.useEffect)((() => {
          am.l.Oh(lH.e)
        }), [Um]);
        const Dm = (0, Am.useRef)(null),
          Pm = (0, pH.f)(xm, Dm);
        return (0, hm.jsxs)("div", {
          ref: Dm,
          className: Bm()("TouchComponentsButtons", {
            Hidden: Um
          }),
          "data-camera-keeper": "",
          children: [(0, hm.jsx)(td, {
            lockable: dm.jumpLock && !Um
          }), (0, hm.jsx)(Bx, {
            hidden: Um,
            actionButtons: xm,
            contextSlots: Pm
          }), (0, hm.jsx)(fd, {}), (0, hm.jsx)(Gd, {}), (0, hm.jsx)(Zd, {
            hidden: Um
          })]
        })
      }));

    function fd() {
      const mm = (0, pm.n)("canCrouch"),
        Hm = (0, Om.h)("crouching"),
        {
          keyRef: Um,
          handlers: dm
        } = (0, qd.k)(SU.w.Crouch, !1 !== mm),
        xm = (0, yd.i)();
      return !1 === mm ? null : (0, hm.jsx)(qd.e, {
        ref: Um,
        slot: qd.g.Crouch,
        className: Bm()("CrouchKey", {
          CrouchKeyHinted: xm
        }),
        lit: Hm,
        ...dm,
        children: (0, hm.jsx)(Jm.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function Gd() {
      const {
        t: mm
      } = (0, Km.I)(), Hm = (0, pm.n)("canUseZoomKey"), {
        keyRef: Um,
        handlers: dm
      } = (0, qd.k)(SU.w.Zoom, !1 !== Hm);
      return !1 === Hm ? null : (0, hm.jsx)(qd.e, {
        ref: Um,
        slot: qd.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": mm("touchKeys:zoom"),
        ...dm,
        children: (0, hm.jsx)(Jm.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const wd = [{
        icon: "arrows-rotate"
      }],
      Yd = [{
        icon: "Arrow"
      }],
      mx = [{
        icon: "crosshairs"
      }],
      Hx = [{
        icon: "swords"
      }],
      Ux = [{
        icon: "hand-back-point-up"
      }],
      dx = [{
        icon: "Firecracker"
      }];

    function xx(mm, Hm, Um, dm) {
      return {
        id: JSON.stringify(Hm),
        render: xm => (0, hm.jsx)(Px, {
          code: mm,
          slot: xm,
          icon: Hm,
          label: dm,
          hidden: Um
        })
      }
    }

    function Ax(mm, Hm) {
      return {
        id: "fly",
        render: Um => (0, hm.jsx)(Dx, {
          slot: Um,
          flying: mm,
          label: Hm
        })
      }
    }

    function Dx(mm) {
      let {
        slot: Hm,
        flying: Um,
        label: dm
      } = mm;
      return (0, hm.jsx)(qd.e, {
        slot: Hm,
        className: "FlyKey",
        lit: Um,
        label: dm,
        ...(0, qd.j)(((mm, Hm) => {
          (0, rU.p)(SU.w.Fly, mm, Hm)
        })),
        children: (0, hm.jsx)(Jm.d, {
          name: "feather-pointed"
        })
      })
    }

    function Bx(mm) {
      var Hm, Um, dm, xm, Am, Dm;
      let {
        hidden: Bm,
        actionButtons: Pm,
        contextSlots: Lm
      } = mm;
      const {
        t: Fm
      } = (0, Km.I)(), {
        gun: bm,
        aimable: am,
        chargeName: km,
        dashName: Rm
      } = (0, Om.h)("heldItemAim"), lm = (0, Om.h)("gliderBoostFuel"), {
        canFly: Im,
        flying: Nm
      } = (0, Om.h)("flight"), sm = (0, pm.n)("touchscreenActionButton"), Mm = (0, Ud.t)((0, hd.f)().hudElements, "extra"), Qm = bm ? wd : sm, qm = am ? {
        icon: Yd,
        label: Fm("touchKeys:aim")
      } : null, cm = null !== km ? {
        icon: [{
          icon: km
        }]
      } : null, Xm = null !== Rm ? {
        icon: [{
          icon: Rm
        }],
        label: Fm("touchKeys:dash"),
        zone: gU.e.Use
      } : null, tm = bm && qm ? {
        icon: Hx,
        label: Fm("touchKeys:fire")
      } : null, jm = null !== (Hm = null !== (Um = null !== tm && void 0 !== tm ? tm : qm) && void 0 !== Um ? Um : cm) && void 0 !== Hm ? Hm : Xm, Zm = null !== (dm = null === (xm = null !== (Am = null !== cm && void 0 !== cm ? cm : qm) && void 0 !== Am ? Am : Xm) || void 0 === xm ? void 0 : xm.icon) && void 0 !== dm ? dm : Ux, Cm = [!Pm && jm ? xx(null !== (Dm = jm.zone) && void 0 !== Dm ? Dm : gU.e.Action2, jm.icon, Bm, jm.label) : null, bm ? xx(gU.e.Action3, mx, Bm, Fm("touchKeys:scope")) : null, Im ? Ax(Nm, Fm("touchKeys:fly")) : null];
      return (0, hm.jsxs)(hm.Fragment, {
        children: [Qm && (0, hm.jsx)(Px, {
          code: gU.e.Action1,
          slot: qd.g.Game,
          icon: Qm,
          label: bm ? Fm("touchKeys:reload") : void 0,
          hidden: Bm
        }, JSON.stringify(Qm)), Pm && (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)(Px, {
            code: gU.e.Attack,
            slot: qd.g.Attack,
            icon: Hx,
            name: Fm("touchKeys:attack"),
            hidden: Bm
          }), (!bm || Mm) && (0, hm.jsx)(Px, {
            code: gU.e.Use,
            slot: qd.g.Use,
            icon: Zm,
            name: Fm("touchKeys:use"),
            hidden: Bm
          })]
        }), (0, qd.i)(Cm, Lm), lm > 0 && (0, hm.jsx)(Px, {
          code: gU.e.Boost,
          slot: qd.g.Context,
          className: "BoostKey",
          icon: dx,
          label: Fm("touchKeys:boost", {
            fuel: lm > 99 ? "99+" : lm
          }),
          hidden: Bm
        })]
      })
    }

    function Px(mm) {
      let {
        code: Hm,
        slot: Um,
        icon: dm,
        label: xm,
        name: Am,
        hidden: Dm,
        className: Pm
      } = mm;
      const Lm = (0, qd.p)(Hm, Dm);
      return (0, hm.jsx)(qd.e, {
        ref: Lm,
        slot: Um,
        className: Bm()("TouchActionKey", Pm),
        canvasZone: !0,
        label: xm,
        role: void 0 !== Am ? "img" : void 0,
        "aria-label": Am,
        children: (0, hm.jsx)(Fm.d, {
          text: dm
        })
      })
    }
    var Lx = Um(4781),
      Fx = Um(1111),
      hx = Um(43083),
      bx = Um(1388),
      ax = Um.n(bx);

    function kx(mm) {
      return "string" === typeof mm ? mm : "str" in mm && "string" === typeof mm.str ? mm.str : null
    }

    function Rx(mm) {
      let Hm = null,
        Um = !1;
      for (let Am = 0; Am < mm.length; Am++) {
        const Dm = kx(mm[Am]);
        if (null === Dm) continue;
        const Bm = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(Dm);
        if (null !== Hm || null === Bm && /\d/.test(Dm)) return null;
        if (null !== Bm && (Um || Bm[1].includes("+"))) {
          var dm, xm;
          const mm = null !== (dm = null === (xm = Bm[3]) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0;
          Hm = {
            part: Am,
            before: Bm[1],
            amount: Number(0 === mm ? Bm[2] : `${Bm[2]}.${Bm[3]}`),
            decimals: mm
          }
        }
        Um ||= Dm.includes("+")
      }
      return Hm
    }

    function lx(mm) {
      return "string" === typeof mm ? "" : {
        ...mm,
        str: ""
      }
    }

    function Ix(mm, Hm) {
      const Um = Rx(mm),
        dm = Rx(Hm);
      if (null === Um || null === dm || mm.length !== Hm.length || Um.part !== dm.part || Um.before !== dm.before) return null;
      if (!mm.every(((mm, dm) => dm === Um.part ? ax()(lx(mm), lx(Hm[dm])) : ax()(mm, Hm[dm])))) return null;
      const xm = Math.max(Um.decimals, dm.decimals);
      if (xm > 20) return null;
      const Am = (Um.amount + dm.amount).toFixed(xm);
      if (Number(Am) > Number.MAX_SAFE_INTEGER) return null;
      const Dm = `${Um.before}${0===xm?Am:Am.replace(/\.?0+$/,"")} XP`;
      return mm.map(((mm, Hm) => Hm !== Um.part ? mm : "string" === typeof mm ? Dm : {
        ...mm,
        str: Dm
      }))
    }

    function Nx(mm) {
      return null !== Rx(mm)
    }
    const sx = (0, Am.memo)((function() {
      (0, Xm.d)();
      const mm = (0, Am.useRef)([]),
        Hm = (0, em.e)(),
        Um = (0, Am.useRef)(0),
        dm = (0, Am.useRef)(0),
        xm = (0, Am.useRef)([]),
        Dm = (0, Am.useRef)(null);

      function Bm(Hm) {
        mm.current = mm.current.filter((mm => mm.id !== Hm))
      }

      function Pm(Um, dm, xm, Am, Dm) {
        if (Dm && Nx(Um)) {
          const Hm = mm.current.filter((mm => mm.isMessage && Nx(mm.content)));
          Hm.length >= 6 && (clearTimeout(Hm[0].removeTimeout), Bm(Hm[0].id))
        }
        const Pm = (0, Fx.e)(),
          Lm = setTimeout((() => {
            Bm(Pm), Hm()
          }), Am);
        km.gameBridge.send("recordFlyingMiddleText", {
          content: Um,
          Hd: dm,
          angle: xm,
          Ud: Am
        }), mm.current.push({
          id: Pm,
          content: Um,
          Hd: dm,
          Ud: Am,
          removeTimeout: Lm,
          angle: xm,
          isMessage: Dm
        }), Hm()
      }
      return (0, Om.b)("shotDamageToShow", (mm => {
        let {
          damage: Hm,
          wasCrit: Um,
          distance: dm
        } = mm;
        const xm = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Pm(Um ? [{
          str: Hm.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [Hm.toString()], dm, xm, 1e3, !1)
      })), (0, Lm.e)("flyingMiddleMessage", (mm => {
        let {
          content: Hm,
          Hd: Am,
          Ud: Bm
        } = mm, Lm = !1;
        for (let Um = xm.current.length - 1; Um >= 0 && !Lm; Um--) {
          const mm = xm.current[Um],
            dm = mm.Hd === Am && mm.Ud === Bm ? Ix(mm.content, Hm) : null;
          null !== dm && (mm.content = dm, Lm = !0)
        }
        Lm || xm.current.push({
          content: Hm,
          Hd: Am,
          Ud: Bm
        });
        const Fm = () => {
          const {
            content: mm,
            Hd: Hm,
            Ud: Am
          } = xm.current.shift(), Dm = function(mm) {
            const Hm = -Math.PI / 4,
              Um = Math.PI / 4,
              dm = Um - Hm,
              xm = (1 + Math.sqrt(5)) / 2,
              Am = 2 * Math.PI / (xm * xm);
            let Dm = mm + Am;
            for (; Dm > Um;) Dm -= dm;
            for (; Dm < Hm;) Dm += dm;
            const Bm = Math.PI / 6;
            if (Math.abs(Dm - mm) < Bm) {
              Dm = mm + (Math.sign(Dm - mm) || 1) * Bm, Dm > Um && (Dm = mm - Bm), Dm < Hm && (Dm = mm + Bm)
            }
            return Dm
          }(dm.current);
          dm.current = Dm, Um.current = Date.now(), Pm(mm, Hm, Dm, Am, !0)
        };
        if (!Dm.current) {
          const mm = () => {
            xm.current.length > 0 && Fm(), 0 === xm.current.length && (clearInterval(Dm.current), Dm.current = null)
          };
          Dm.current = setInterval(mm, 200), Um.current + 200 < Date.now() && mm()
        }
        for (; xm.current.length > 4;) Fm()
      })), (0, Lm.e)("forceFlyingMiddleMessage", (mm => {
        let {
          content: Hm,
          Hd: Um,
          angle: dm,
          Ud: xm
        } = mm;
        Pm(Hm, Um, dm, xm, !0)
      })), (0, Am.useEffect)((() => () => {
        clearInterval(Dm.current), Dm.current = null;
        for (const Hm of mm.current) clearTimeout(Hm.removeTimeout)
      }), []), (0, hx.c)(mm.current.some((mm => mm.isMessage))), (0, hm.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: mm.current.map((mm => {
          const {
            id: Hm,
            content: Um,
            Hd: dm,
            Ud: xm,
            angle: Am
          } = mm;
          return mm.pos || (mm.pos = function(mm, Hm) {
            const Um = 50 / (mm ** .7 * .35);
            return {
              x: Um * Math.sin(Hm),
              y: -Um * Math.cos(Hm)
            }
          }(dm, Am)), (0, hm.jsx)(px, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: xm,
            enterActiveStyle: {
              transform: `translate(${mm.pos.x}vw, ${mm.pos.y}vh)`,
              transition: `transform ${xm}ms ease-out`
            },
            children: (0, hm.jsx)("div", {
              children: (0, hm.jsx)(Fm.d, {
                text: Um
              })
            })
          }, Hm)
        }))
      })
    }));

    function px(mm) {
      let {
        children: Hm,
        className: Um,
        classNames: dm,
        timeout: xm,
        enterActiveStyle: Dm
      } = mm;
      const [Bm, Pm] = (0, Am.useState)(!1), [Lm, Fm] = (0, Am.useState)(!1), bm = (0, Am.useRef)(null);
      return (0, Am.useEffect)((() => {
        Pm(!0)
      }), []), (0, hm.jsx)(Lx.e, {
        className: Um,
        classNames: dm || Um,
        in: Bm,
        timeout: xm,
        nodeRef: bm,
        onEntering: () => {
          Fm(!0)
        },
        children: (0, Am.cloneElement)(Hm, {
          ref: bm,
          style: Lm && Dm || void 0
        })
      })
    }
    var Mx = Um(43162);

    function Kx() {
      var mm, Hm;
      const Um = (0, Om.h)("health"),
        dm = null !== (mm = null === (Hm = (0, pm.n)("_spectatorHud")) || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null;
      return (0, hm.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, hm.jsx)(Mx.b, {
          placement: "statBars"
        }), (0, hm.jsx)(Qx, {
          actualValue: Um.shield,
          maxValue: Um.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, hm.jsx)(Qx, {
          actualValue: Um.health,
          maxValue: Um.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (xm = Um.health, Am = Um.maxHealth, null !== xm && null !== Am && Am > 0 && xm > 0 && Math.ceil(xm) < .2 * Am && (0, hm.jsx)(qx, {
            health: Um.health
          }, null !== dm && void 0 !== dm ? dm : ""))
        })]
      });
      var xm, Am
    }

    function Qx(mm) {
      let {
        actualValue: Hm,
        maxValue: Um,
        hideAtValue: dm,
        icon: xm,
        className: Am,
        outline: Dm
      } = mm;
      return (0, Xm.f)(), null === Hm || null === Um || Hm === dm || Um === dm ? null : (0, hm.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, hm.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, hm.jsx)("div", {
            className: `BottomScreenStatBar ${Am}`,
            style: {
              transform: `scaleX(${Math.max(Hm/Um,0)})`,
              transformOrigin: "left center"
            }
          }), (0, hm.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, hm.jsx)(Jm.d, {
              name: xm
            }), ` ${Math.ceil(Hm)}/${Um}`]
          })]
        }), Dm]
      })
    }

    function qx(mm) {
      let {
        health: Hm
      } = mm;
      const [Um, dm] = (0, Am.useState)({
        health: Hm,
        hits: 0
      });
      return Hm !== Um.health && dm({
        health: Hm,
        hits: Hm < Um.health ? Um.hits + 1 : Um.hits
      }), (0, hm.jsx)("div", {
        className: "LowHealthOutline"
      }, Um.hits)
    }
    var cx = Um(40010),
      vx = Um(7639),
      Xx = Um(115),
      tx = Um(1544),
      jx = Um(6302),
      Zx = Um(1946),
      Cx = Um(1748),
      nx = Um(7047),
      ox = Um(4208),
      zx = Um(2727),
      Jx = Um(3158),
      ux = Um(121),
      Tx = Um(7108),
      ex = Um(843);

    function Sx(mm, Hm) {
      let {
        shownName: Um,
        lifeformType: dm
      } = mm;
      return null !== Um ? Um : null !== dm ? Hm(`lifeform:${(0,Em.fd)(dm)}`) : null
    }
    var rx = Um(5226),
      gx = Um(5218),
      yx = Um(7196),
      Ex = Um(5261),
      Vx = Um(5878),
      Wx = Um(40222),
      Ox = Um(1376),
      fx = Um(5846);

    function Gx(mm) {
      let {
        config: Hm,
        track: Um,
        xp: dm,
        tileState: xm
      } = mm;
      const {
        t: Am
      } = (0, Km.I)(), Dm = (0, Ox.e)().userContext.getOwnedCosmeticPacks(), Pm = (0, Ex.h)(Hm, dm), Lm = (0, Ex.k)(Hm, dm), Fm = Pm < Hm.tierCount ? Pm + 1 : null, bm = Math.min(4, Hm.tierCount), am = Math.max(1, Math.min(Pm - 1, Hm.tierCount - bm + 1)), km = null !== Fm ? Fm - am : Pm - am, Rm = null !== Fm && Fm > am ? Fm - am : km + 1, lm = Lm.xpForNextTier - Lm.xpIntoTier, Im = Lm.xpForNextTier > 0 ? Lm.xpIntoTier / Lm.xpForNextTier : 1, Nm = {
        "--road-cols": bm,
        "--road-fill": km,
        "--road-chip": Rm
      }, sm = [];
      for (let Bm = 0; Bm < bm; Bm++) sm.push(am + Bm);
      return (0, hm.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Nm,
        children: [(0, hm.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, hm.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, hm.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), sm.map((mm => (0, hm.jsxs)("div", {
            className: Bm()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: mm === Fm,
              SeasonPassRoadColumnAhead: null !== Fm && mm > Fm
            }),
            children: [(0, hm.jsx)(Vx.d, {
              reward: (0, Ex.f)(Hm, {
                tier: mm,
                track: Um
              }),
              tileState: xm(mm),
              track: Um,
              size: "small",
              ownedSuperGems: (0, fx.h)(Hm, {
                tier: mm,
                track: Um
              }, Dm)
            }), (0, hm.jsx)(Wx.e, {
              tier: mm,
              state: mm === Fm ? "earning" : mm <= Pm ? "reached" : "locked",
              progress: Im,
              size: "small"
            })]
          }, mm))), null !== Fm && (0, hm.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Am("seasonPass:xpToGo", {
              xp: lm
            })
          })]
        }), am + bm - 1 < Hm.tierCount && (0, hm.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", Hm.tierCount]
        })]
      })
    }
    var wx = Um(5212);
    const Yx = (0, Am.memo)((function() {
      const {
        t: mm
      } = (0, Km.I)(), Hm = (0, yx.e)(), Um = (0, gx.k)("listen");
      if (null === Hm || Hm.seasonPassRoomXp <= 0) return null;
      const dm = "loaded" === Um.status ? Um.view : null,
        xm = dm ? dm.config : (0, wx.d)(),
        Am = gx.c.getProvisionalXp(Hm),
        Dm = Hm.seasonPassLifeXp > 0 ? mm("seasonPass:xpThisLife", {
          xp: Hm.seasonPassLifeXp
        }) : mm("seasonPass:xpSinceJoined", {
          xp: Hm.seasonPassRoomXp
        }),
        Bm = dm ? (0, rx.j)(dm) : null;
      return (0, hm.jsxs)(tx.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, hm.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [Dm, Bm && (0, hm.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, hm.jsx)(Jm.d, {
              name: "angles-up"
            }), " ", mm("seasonPass:xpBoostMultiplier", {
              multiplier: Bm.multiplier
            })]
          })]
        }), xm && null !== Am && (0, hm.jsx)(ix, {
          config: xm,
          view: dm,
          xp: Am
        })]
      })
    }));

    function ix(mm) {
      var Hm;
      let {
        config: Um,
        view: dm,
        xp: xm
      } = mm;
      const Am = null !== dm && void 0 !== dm && dm.state.hasHyperRank ? "hyper" : "free",
        Dm = dm ? {
          ...dm.state,
          xp: Math.max(xm, dm.state.xp)
        } : null;
      return (0, hm.jsx)(Gx, {
        config: Um,
        track: Am,
        xp: null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.xp) && void 0 !== Hm ? Hm : xm,
        tileState: mm => Dm ? (0, rx.m)(Um, Dm, {
          tier: mm,
          track: Am
        }) : "locked"
      })
    }
    var mA = Um(7056),
      HA = Um(7065),
      UA = Um(6510),
      dA = Um(7281);

    function xA() {
      const {
        isUiHiddenByPostMatch: mm
      } = (0, sm.l)(["isUiHiddenByPostMatch"]), Hm = !0 === (0, dA.j)();
      return mm && Hm && (0, UA.k)()
    }

    function AA() {
      const [mm] = (0, Xm.d)();
      return mm > 925
    }
    const DA = "postMatchPlayInLobby";

    function BA() {
      am.l.Oh(DA, null)
    }
    var PA = Um(43164),
      LA = Um(7039),
      FA = Um(7279);

    function hA(mm, Hm) {
      return mm.left < Hm.right && mm.right > Hm.left
    }
    const bA = `${FA.x}, .MiddleTextTop`;

    function aA(mm, Hm) {
      (0, Am.useLayoutEffect)((() => {
        const Um = mm.current,
          dm = null === Um || void 0 === Um ? void 0 : Um.firstElementChild;
        if (!Hm || !Um || !dm) return;
        let xm = 0,
          Am = null;
        const Dm = () => {
            const {
              top: mm,
              bottom: Hm,
              left: Dm,
              right: Bm,
              height: Pm
            } = dm.getBoundingClientRect();
            Am = Pm;
            let Lm = 0;
            if (sm.d.get("isTouchScreen") && window.matchMedia(MH.g).matches) {
              const dm = sm.d.get("notchSize").top * window.innerHeight / 100;
              Lm = function(mm, Hm, Um, dm) {
                if (!Hm || !hA(mm, Hm) || mm.bottom <= Hm.top || mm.top >= Hm.bottom) return 0;
                const xm = Um.filter((Hm => hA(mm, Hm))).reduce(((mm, Hm) => Math.max(mm, Hm.bottom)), dm),
                  Am = Math.floor(mm.top - xm - 4);
                return Math.max(0, Math.min(Math.ceil(mm.bottom - Hm.top), Am))
              }({
                top: mm + xm,
                bottom: Hm + xm,
                left: Dm,
                right: Bm
              }, function() {
                const mm = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  Hm = null === mm || void 0 === mm ? void 0 : mm.closest(".RightElements");
                if (!mm || !Hm || "hidden" === getComputedStyle(mm).visibility && "hidden" !== getComputedStyle(Hm).visibility) return null;
                const Um = (0, LA.c)(mm);
                return Um.height > 0 ? Um : null
              }(), function(mm) {
                var Hm, Um;
                const dm = null !== (Hm = null === (Um = mm.closest(".RespawnBackgroundScreen")) || void 0 === Um ? void 0 : Um.querySelectorAll(".BackButton")) && void 0 !== Hm ? Hm : [];
                return [...document.querySelectorAll(bA), ...dm].map((mm => mm.getBoundingClientRect())).filter((mm => mm.height > 0))
              }(Um), dm)
            }
            Lm !== xm && (xm = Lm, Um.style.top = Lm > 0 ? -Lm + "px" : "")
          },
          Bm = new ResizeObserver((() => {
            dm.getBoundingClientRect().height !== Am && Dm()
          }));
        Bm.observe(dm);
        let Pm = 0;
        const Lm = () => {
            Dm(), cancelAnimationFrame(Pm), Pm = requestAnimationFrame((() => {
              Pm = requestAnimationFrame(Dm)
            }))
          },
          Fm = (0, qU.o)(Lm),
          hm = (0, am.p)("appManagerUpdated|notchSize", Lm);
        return () => {
          cancelAnimationFrame(Pm), Bm.disconnect(), Fm(), hm(), Um.style.top = ""
        }
      }), [mm, Hm])
    }
    const kA = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      RA = {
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

    function lA(mm) {
      const Hm = (0, hH.D)(mm);
      return null === Hm ? (0, hH.i)(mm) : RA[Hm]
    }
    const IA = (0, Am.memo)((function() {
      var mm, Hm;
      const Um = (0, Xm.d)(),
        dm = (0, Rm.useNavigatePreserveSearch)(),
        {
          t: xm
        } = (0, Km.I)(),
        {
          loadingOverlayVisible: Dm
        } = (0, sm.l)(["loadingOverlayVisible"]),
        Pm = (0, wm.x)(),
        [Fm, bm] = (0, Am.useState)(!1),
        [am, lm] = (0, Am.useState)(!0),
        [Im, Nm] = (0, Am.useState)(null),
        Mm = (0, em.e)();
      (0, Lm.e)(tH.b, Mm);
      const Qm = (0, tH.A)(),
        qm = (0, tH.s)(),
        cm = (0, PA.d)(),
        tm = (0, pm.n)("respawnButtonText"),
        jm = (0, pm.n)("usePlayAgainButton"),
        Zm = (0, pm.n)("useRespawnButton"),
        {
          gameNameWithVariation: Cm
        } = (0, Om.h)("connectedGame"),
        nm = (0, Am.useRef)(zx.c.get("secsToRespawn")),
        om = (0, Am.useRef)(km.gameBridge.latest("localPlayerAlive")),
        zm = (0, Am.useRef)(zx.c.get("secsToRespawn")),
        um = (0, Am.useRef)(zx.c.get("autoRespawn")),
        Tm = (0, Am.useRef)(null);
      (0, Am.useEffect)((() => () => {
        clearInterval(Tm.current)
      }), []);
      const Sm = (0, Am.useRef)(0),
        rm = (0, Am.useRef)(0),
        [gm, ym] = (0, Am.useState)(!1),
        [Em, Vm] = (0, Am.useState)(!1),
        Wm = (0, Am.useRef)(!1),
        fm = (0, Am.useRef)(null),
        Gm = mm => {
          Wm.current = mm, Vm(mm), mm || (clearTimeout(fm.current), fm.current = null)
        };
      (0, Am.useEffect)((() => () => {
        clearTimeout(fm.current)
      }), []);
      const Ym = (0, Am.useRef)(null),
        im = (0, Am.useRef)(null),
        mH = (0, Am.useRef)(null),
        HH = (0, Am.useRef)(null);
      aA(HH, Fm), (0, pm.l)("secsToRespawn", (mm => {
        console.log("Received new secsToRespawn with", mm, "and current canRespawn value of ", um.current), zm.current = mm, AH()
      })), (0, pm.l)("autoRespawn", (mm => {
        console.log("Received autorespawn", mm, "current canRespawn value of ", nm.current), um.current = mm, AH()
      }));
      const UH = mm => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", mm), mm || Sm.current++, om.current = mm, AH()
      };
      (0, Om.b)("localPlayerAliveSet", UH), (0, Lm.e)(ox.x, (mm => {
        "connected" === mm && !om.current && um.current && nm.current <= 0 && (rm.current = 0, BH())
      })), (0, Lm.e)(DA, (() => {
        om.current || um.current || !zx.c.get("useRespawnButton") || (Gm(!0), DH(1e3 * Math.max(nm.current, 0)), nm.current <= 0 && BH())
      })), (0, Am.useEffect)((() => {
        const mm = km.gameBridge.latest("localPlayerAlive");
        mm === om.current ? (console.log("Updating respawn component from initial mount"), AH()) : UH(mm)
      }), []), (0, Am.useEffect)((() => {
        if (Fm) return sm.d.set({
          deathScreenShown: !0
        }), () => {
          sm.d.set({
            deathScreenShown: !1
          })
        }
      }), [Fm]), (0, Am.useEffect)((() => {
        if (Fm) {
          ym(!1);
          const mm = setTimeout((() => {
            ym(!0)
          }), 600);
          return () => {
            clearTimeout(mm)
          }
        }
        return () => {}
      }), [Fm]);
      (0, Om.b)("kill", (mm => {
        let {
          killer: Hm,
          victim: Um,
          withItem: dm
        } = mm;
        if (!Um.local) return;
        const Am = ((mm, Hm) => {
          if (mm.local) {
            const mm = kA[Hm];
            return mm ? xm(mm) : null
          }
          const Um = Sx(mm, xm);
          return Um ? xm("respawnPage:killedBy", {
            name: Um
          }) : null
        })(Hm, dm);
        Am && Nm({
          text: Am,
          deathCount: om.current ? Sm.current + 1 : Sm.current
        })
      }));
      const dH = () => {
          Fm && um.current && om.current && gm && bm(!1)
        },
        xH = Fm && um.current && om.current && gm && !Dm;
      (0, Lm.e)("usedKeyboard", (() => {
        dH()
      })), (0, HA.e)("respawn", xH, dH);
      const AH = () => {
          lm(zm.current >= 3 || !um.current), om.current ? (clearInterval(Tm.current), Tm.current = null, Wm.current && Gm(!1), um.current && !(0, tH.g)() ? Mm() : bm(!1)) : (bm(!0), nm.current = zm.current, Mm(), console.log("Running respawn stats updated", um.current, nm.current), um.current && nm.current <= 0 && BH(), clearInterval(Tm.current), nm.current > 0 && (Tm.current = setInterval((() => {
            nm.current = Math.max(nm.current - 1, 0), Mm(), nm.current <= 0 && (clearInterval(Tm.current), Tm.current = null, (zx.c.get("autoRespawn") || Wm.current) && BH())
          }), 1e3)))
        },
        DH = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          Wm.current && (clearTimeout(fm.current), fm.current = setTimeout((() => {
            Wm.current && !om.current && Gm(!1)
          }), 5e3 + mm))
        },
        BH = () => {
          if (Date.now() - rm.current > 1e3) {
            const mm = () => {
              km.gameBridge.send("respawn", null), rm.current = Date.now(), DH()
            };
            zx.c.get("autoRespawn") ? mm() : (clearTimeout(fm.current), fm.current = null, (0, Cx.ob)((() => {
              mm()
            }), "video_respawn"))
          } else DH()
        },
        PH = (0, Am.useMemo)((() => {
          var mm;
          return null === (mm = (0, ux.j)(Cm)) || void 0 === mm ? void 0 : mm.otherGameLinksOnRespawnPage
        }), [Cm]),
        LH = 0 === nm.current,
        hH = (null === Im || void 0 === Im ? void 0 : Im.deathCount) === Sm.current ? Im.text : null,
        bH = xA(),
        aH = !1 === (0, dA.j)(),
        kH = null === (0, pm.n)("postMatchReport"),
        [RH, lH] = (0, Am.useState)(!1),
        [IH, NH] = (0, Am.useState)(bH);
      IH !== bH ? (NH(bH), lH(!bH && kH)) : RH && Fm && lH(!1), (0, Am.useEffect)((() => {
        if (!RH) return;
        const mm = setTimeout((() => {
          lH(!1)
        }), 3e3);
        return () => {
          clearTimeout(mm)
        }
      }), [RH]);
      const sH = bH || RH && !Fm && !om.current || Em,
        pH = (Fm && am || sH) && !Dm,
        MH = function(mm, Hm) {
          const {
            isUiHiddenByPostMatch: Um
          } = (0, sm.l)(["isUiHiddenByPostMatch"]), dm = xA(), [xm, Dm] = (0, Am.useState)(!1), [Bm, Pm] = (0, Am.useState)(!1);
          !xm && mm && dm && Dm(!0), !Bm || xm && !Um ? xm && Bm && !mm && Dm(!1) : Pm(!1);
          const Lm = xm && !Um && !Bm && !Hm;
          return (0, Am.useEffect)((() => {
            if (!Lm) return;
            const mm = setTimeout((() => {
              Pm(!0)
            }), 1e4);
            return () => {
              clearTimeout(mm)
            }
          }), [Lm]), xm
        }(pH, Dm),
        KH = (0, FH.k)(lA),
        QH = Pm && xH && null !== (mm = null === (Hm = (0, OH.d)()) || void 0 === Hm ? void 0 : Hm.getBoundButton("menuConfirm")) && void 0 !== mm ? mm : null,
        qH = (mm, Hm) => xm("respawnPage:actionInSeconds", {
          action: mm,
          seconds: Hm
        }),
        cH = mm => LH ? mm : qH(mm, nm.current),
        vH = mm => {
          const Hm = zm.current;
          return (0, hm.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": Hm > 0 ? qH(mm, Hm) : mm,
            children: (0, hm.jsx)("span", {
              children: cH(mm)
            })
          })
        },
        XH = (0, hm.jsxs)(hm.Fragment, {
          children: [null === QH && (om.current ? xm("respawnPage:pressAnywhereToContinue") : LH ? xm("respawnPage:respawning") : cH(xm("general:respawn"))), null !== QH && (0, hm.jsx)(mA.b, {
            text: xm("controller:screensPressToContinue", {
              button: mA.d
            }),
            glyph: QH,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, hm.jsx)(cx.b, {
        showing: Fm && !Em,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, hm.jsx)(nx.b, {
          show: Fm || sH,
          className: Bm()({
            RespawnFramingPostMatch: sH,
            RespawnBannerTail: sH && !bH,
            RespawnOverGameResults: aH
          }),
          "data-holds-camera-keeper": "",
          children: (0, hm.jsxs)(vx.d, {
            close: dH,
            escDoesExit: om.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: um.current || Dm || Em ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, ex.is99NightsCrazyGamesBundle)() && (0, hm.jsx)(Zx.b, {
              onClick: Jx.g,
              children: xm("homePage:backToGames")
            }), (0, hm.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: dH,
              children: [(0, hm.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, hm.jsx)("div", {
                  ref: im,
                  className: "RespawnSideSquareBannerDiv",
                  children: Um[0] > 925 && (0, UA.k)() && (0, hm.jsx)(jx.e, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: im
                    },
                    showing: pH,
                    covered: KH,
                    coverPausesRefresh: !0,
                    keepsAd: MH,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, hm.jsx)("div", {
                  ref: HH,
                  className: "RespawnMainContent",
                  children: (0, hm.jsxs)(tx.d, {
                    level: 3,
                    surface: "page",
                    className: Bm()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: Pm
                    }),
                    children: [um.current && (null === Qm || void 0 === Qm ? void 0 : Qm({
                      secondsLeft: nm.current,
                      totalSeconds: zm.current,
                      alive: om.current,
                      showing: Fm,
                      status: XH
                    })), um.current && !Qm && (0, hm.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, hm.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, hm.jsx)(Jm.d, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), xm("respawnPage:youDied")]
                      }), (0, hm.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: XH
                      }), hH && (0, hm.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: hH
                      })]
                    }), !um.current && (jH = (0, hm.jsxs)(hm.Fragment, {
                      children: [(0, hm.jsxs)("div", {
                        className: Bm()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !PH
                        }),
                        children: [jm && (0, hm.jsx)(Zx.h, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: cm,
                          disabled: !LH || !gm,
                          touchPressOn: "pointerup",
                          children: vH(xm("respawnPage:playAgain"))
                        }), Zm && (0, hm.jsx)(Zx.d, {
                          className: "RespawnPageButton",
                          onClick: BH,
                          padDefaultFocus: !jm,
                          padBack: "sessionBasedGame:stayInLobby" === tm,
                          disabled: !LH || !gm,
                          touchPressOn: "pointerup",
                          children: vH(xm(tm))
                        }), !(0, ex.is99NightsCrazyGamesBundle)() && (0, hm.jsx)(Zx.N, {
                          className: "RespawnPageButton",
                          onClick: Jx.g,
                          disabled: !LH || !gm,
                          touchPressOn: "pointerup",
                          children: vH(xm("respawnPage:exitGame"))
                        })]
                      }), PH && (0, hm.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, hm.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: xm("respawnPage:orTry")
                        }), (0, hm.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: PH.map((mm => (0, hm.jsx)(Tx.e, {
                            source: {
                              type: "game",
                              gameNameWithVariation: mm
                            },
                            disabled: !LH || !gm,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, sm.j)("inGameReplay"), dm((0, Xx.c)(mm))
                            }
                          }, mm)))
                        })]
                      })]
                    }), qm ? qm(jH, Fm) : jH), Fm && (0, hm.jsx)(Yx, {})]
                  })
                }), (0, hm.jsx)("div", {
                  ref: mH,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, hm.jsx)("div", {
                ref: Ym,
                className: "RespawnBottom",
                children: (0, UA.k)() && (0, hm.jsx)(jx.e, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: Ym
                  },
                  showing: pH,
                  covered: KH,
                  coverPausesRefresh: !0,
                  keepsAd: MH,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var jH
    }));

    function NA(mm) {
      let {
        children: Hm
      } = mm;
      return (0, Om.g)("connectedGame", (mm => mm.replay)) ? null : (0, Am.createElement)(Am.Fragment, null, Hm)
    }
    var sA = Um(40258),
      pA = Um(1801),
      MA = Um(10854),
      KA = Um(10847),
      QA = Um(10844);

    function qA(mm) {
      let {
        children: Hm
      } = mm;
      return (0, hm.jsx)("div", {
        className: "PostMatchTitleBand",
        children: Hm
      })
    }

    function cA(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        report: dm,
        winningGroup: xm
      } = Hm;
      if ("victory" === Hm.result) return (0, hm.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Um("postMatch:victory")
      });
      const Am = (0, MA.v)(Hm),
        Dm = null !== Am && void 0 !== Am ? Am : Hm.winners[0];
      var Bm;
      if ("teamWin" === dm.outcome && void 0 !== xm && void 0 === Am) return (0, hm.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, hm.jsx)(KA.j, {
          report: dm,
          group: xm
        }), " ", Um(void 0 === (null === (Bm = dm.teamLabels) || void 0 === Bm ? void 0 : Bm[xm.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === dm.outcome && void 0 !== Dm) {
        const mm = Um("postMatch:playerWins", {
          name: Dm.name
        });
        return (0, hm.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: vA(mm),
          children: mm
        })
      }
      return (0, hm.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Um("draw" === dm.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function vA(mm) {
      return {
        "--nameChars": Math.max([...mm].length, 1)
      }
    }

    function XA(mm) {
      let {
        report: Hm,
        skip: Um
      } = mm;
      const dm = (0, Om.h)("players"),
        xm = (0, Am.useMemo)((() => {
          var mm;
          return (0, MA.j)(Hm, null !== (mm = dm.localId) && void 0 !== mm ? mm : null)
        }), [Hm, dm.localId]),
        Dm = xA(),
        Pm = AA();
      return (0, hm.jsx)(vx.d, {
        close: Um,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Bm()("PostMatchScreen", "PostMatchTitleScreen", `Result-${xm.result}`, {
          WithBanners: Dm,
          WithSideBanner: Dm && Pm
        }),
        cameraKeeper: !0,
        children: (0, hm.jsx)(qA, {
          children: (0, hm.jsx)(cA, {
            view: xm
          })
        })
      })
    }
    var tA = Um(43173),
      jA = Um(40264),
      ZA = Um(7284);
    const CA = (0, Am.lazy)((() => (0, pA.d)(Promise.all([Um.e(326), Um.e(325)]).then((() => Um(55361))), (mm => mm.PostMatchWinners)))),
      nA = (0, Am.memo)((function() {
        var mm;
        const Hm = (0, pm.n)("postMatchReport"),
          Um = (0, dA.j)(),
          dm = (0, sA.c)(),
          xm = !0 === Um && !dm,
          [Dm, Bm] = (0, Am.useState)(null),
          {
            isUiHidden: Pm
          } = (0, sm.l)(["isUiHidden"]),
          Lm = null !== Hm && xm && Dm !== Hm.matchKey && !Pm,
          Fm = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.matchKey) && void 0 !== mm ? mm : null,
          bm = (0, Am.useRef)({
            key: null,
            at: 0
          });
        null !== Fm && bm.current.key !== Fm && (bm.current = {
          key: Fm,
          at: performance.now()
        });
        const am = (0, pm.n)("postMatchLobby"),
          km = (0, Am.useRef)({
            lobby: null,
            at: 0
          });
        km.current.lobby !== am && (km.current = {
          lobby: am,
          at: performance.now()
        }), (0, Am.useEffect)((() => {
          null === Fm ? (0, dA.g)() : (0, dA.e)(Fm)
        }), [Fm]), (0, Am.useEffect)((() => {
          null !== Fm && void 0 !== Um && (0, dA.h)(Fm, Um)
        }), [Fm, Um]), (0, jA.m)(Lm), (0, jA.c)(Lm);
        const {
          titleShowing: Rm,
          skip: lm
        } = function(mm, Hm) {
          var Um;
          const dm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.matchKey) && void 0 !== Um ? Um : null,
            xm = (0, Am.useRef)({
              key: null,
              at: 0
            });
          Hm && null !== dm && xm.current.key !== dm && (xm.current = {
            key: dm,
            at: performance.now()
          });
          const Dm = null !== mm && (0, MA.u)(mm) && xm.current.key === dm ? xm.current.at + MA.e : null,
            [Bm, Pm] = (0, Am.useState)(null),
            Lm = null !== Dm && Bm !== Dm && performance.now() < Dm;
          return (0, Am.useEffect)((() => {
            if (null === Dm || !Lm) return;
            const mm = setTimeout((() => {
              Pm(Dm)
            }), Math.max(Dm - performance.now(), 0));
            return () => {
              clearTimeout(mm)
            }
          }), [Dm, Lm]), {
            titleShowing: Lm,
            skip: () => {
              Pm(Dm)
            }
          }
        }(Hm, Lm);
        return (0, hm.jsxs)(cx.b, {
          showing: Lm,
          globallyUniqueKey: "PostMatchScreen",
          children: [Lm && null !== Hm && Rm && (0, hm.jsx)(XA, {
            report: Hm,
            skip: lm
          }), Lm && null !== Hm && !Rm && (0, hm.jsx)(zA, {
            report: Hm,
            arrivedAt: bm.current.at,
            lobbyStartsAt: oA(am, km.current.at),
            close: () => {
              Bm(Hm.matchKey)
            }
          }, Hm.matchKey)]
        })
      }));

    function oA(mm, Hm) {
      if (null !== mm) return mm.neverStarts ? "never" : null === mm.startsInMs ? null : Hm + mm.startsInMs
    }

    function zA(mm) {
      let {
        report: Hm,
        arrivedAt: Um,
        lobbyStartsAt: dm,
        close: xm
      } = mm;
      const Dm = (0, Om.h)("players"),
        Pm = (0, Am.useMemo)((() => {
          var mm;
          return (0, MA.j)(Hm, null !== (mm = Dm.localId) && void 0 !== mm ? mm : null)
        }), [Hm, Dm.localId]),
        Lm = (0, tA.k)("number" === typeof dm ? dm : Um + 1e3 * Hm.secsUntilLobby),
        Fm = "number" === typeof dm,
        [bm] = (0, Am.useState)((() => performance.now())),
        am = (0, Am.useRef)({
          soon: Fm,
          at: 0
        });
      am.current.soon !== Fm && (am.current = {
        soon: Fm,
        at: performance.now()
      });
      const km = (0, jA.h)(bm),
        Rm = (0, jA.l)(am.current.at),
        [lm, Im] = (0, Am.useState)(!1),
        Nm = Pm.advanced.length > 0,
        pm = xA(),
        Mm = AA(),
        {
          isTouchScreen: Km
        } = (0, sm.l)(["isTouchScreen"]),
        Qm = Pm.winners.length > 0 && !lm,
        qm = (0, Am.useRef)(null),
        cm = (0, Am.useRef)(null);
      return function(mm, Hm) {
        (0, Am.useEffect)((() => {
          const Um = mm.current,
            dm = Hm.current;
          if (!Um || !dm || "undefined" === typeof ResizeObserver) return;
          const xm = new ResizeObserver((() => {
            Um.style.setProperty("--postMatchHeaderSide", `${Math.floor(dm.getBoundingClientRect().height)}px`)
          }));
          return xm.observe(dm, {
            box: "border-box"
          }), () => {
            xm.disconnect()
          }
        }), [mm, Hm])
      }(qm, cm), (0, hm.jsx)(vx.d, {
        close: xm,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Bm()("PostMatchScreen", `Result-${Pm.result}`, {
          WithBanners: pm,
          WithSideBanner: pm && Mm,
          TouchScreen: Km
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, hm.jsxs)("div", {
          className: "PostMatchLayout",
          ref: qm,
          children: [(0, hm.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, hm.jsx)(TA, {
              view: Pm
            }), Qm && (0, hm.jsx)(Am.Suspense, {
              fallback: null,
              children: (0, hm.jsx)(CA, {
                view: Pm
              })
            }), (0, hm.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: cm,
              children: ["never" !== dm && (0, hm.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === dm ? (0, hm.jsx)(uA, {}) : (0, hm.jsx)(JA, {
                  seconds: Lm
                })
              }), (0, hm.jsx)(SA, {
                enabled: km,
                settled: Rm,
                close: xm,
                inLobby: void 0 !== dm,
                startingSoon: Fm,
                advancedToggle: Nm ? {
                  open: lm,
                  toggle: () => {
                    Im(!lm)
                  }
                } : null
              }), (0, hm.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: ZA.c
              })]
            })]
          }), (0, hm.jsx)(QA.e, {
            report: Hm,
            view: Pm,
            advancedOpen: lm
          })]
        })
      })
    }

    function JA(mm) {
      let {
        seconds: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)();
      return (0, hm.jsx)(hm.Fragment, {
        children: Um("postMatch:nextGameIn", {
          seconds: String(Hm)
        })
      })
    }

    function uA() {
      const {
        t: mm
      } = (0, Km.I)();
      return (0, hm.jsx)(hm.Fragment, {
        children: mm("clientGameLobby:waiting")
      })
    }

    function TA(mm) {
      var Hm;
      let {
        view: Um
      } = mm;
      const {
        t: dm
      } = (0, Km.I)(), {
        report: xm,
        result: Am
      } = Um, Dm = Um.winningGroup;
      return (0, hm.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, hm.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: dm(QA.b[Am])
        }), (0, hm.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== xm.headline && (0, hm.jsx)(Fm.d, {
            text: xm.headline
          }), null === xm.headline && void 0 !== Dm && (0, hm.jsxs)("span", {
            children: [(0, hm.jsx)(KA.j, {
              report: xm,
              group: Dm
            }), " ", dm(void 0 === (null === (Hm = xm.teamLabels) || void 0 === Hm ? void 0 : Hm[Dm.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === xm.headline && void 0 === Dm && !xm.teams && (0, hm.jsx)(eA, {
            view: Um
          })]
        })]
      })
    }

    function eA(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        local: dm
      } = Hm, xm = Hm.rows.filter((mm => !0 !== mm.left)), Am = xm.find((mm => mm.won)), Dm = xm.filter((mm => !mm.isLocal));
      if (null !== dm && dm.won) {
        var Bm, Pm;
        if (2 === xm.length) return (0, hm.jsx)("span", {
          children: Um("postMatch:youBeat", {
            name: null !== (Bm = null === (Pm = Dm[0]) || void 0 === Pm ? void 0 : Pm.name) && void 0 !== Bm ? Bm : ""
          })
        });
        if (xm.length < 2) return null
      }
      return null !== dm && xm.length > 2 && (0, MA.n)(Hm.report) ? (0, hm.jsxs)("span", {
        children: [Um("postMatch:yourPlace", {
          place: String((0, MA.p)(dm)),
          count: String(Hm.rows.length)
        }), !dm.won && void 0 !== Am && ` \xb7 ${Um("postMatch:playerWins",{name:Am.name})}`]
      }) : void 0 !== Am ? (0, hm.jsx)("span", {
        children: Um("postMatch:playerWins", {
          name: Am.name
        })
      }) : null
    }

    function SA(mm) {
      let {
        enabled: Hm,
        settled: Um,
        close: dm,
        inLobby: xm,
        startingSoon: Am,
        advancedToggle: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Km.I)(), Pm = (0, PA.d)(), Lm = (0, pm.n)("usePlayAgainButton");
      return (0, hm.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== Dm && (0, hm.jsxs)(Zx.e, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: Dm.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: Dm.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, hm.jsx)(Jm.d, {
            name: Dm.open ? "arrow-left" : "list"
          }), " ", Bm(Dm.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Am && (0, hm.jsx)(Zx.h, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Um && (BA(), dm())
          },
          analyticsClick: Um ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !Hm,
          touchPressOn: "pointerup",
          children: Bm("postMatch:playInLobby")
        }), !Am && (0, hm.jsx)(Zx.d, {
          className: "PostMatchAction",
          onClick: () => {
            Um && (xm && BA(), dm())
          },
          analyticsClick: Um ? {
            id: "post_match.stay",
            value: xm ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Lm,
          padBack: !xm,
          disabled: !Hm,
          touchPressOn: "pointerup",
          children: Bm("sessionBasedGame:stayInLobby")
        }), !Am && Lm && (0, hm.jsx)(Zx.h, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Um ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Um && Pm()
          },
          disabled: !Hm,
          touchPressOn: "pointerup",
          children: Bm("respawnPage:playAgain")
        }), (0, ex.is99NightsCrazyGamesBundle)() ? (0, hm.jsx)(Zx.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            Hm && Um && (0, Jx.g)()
          },
          padDestructive: !0,
          children: Bm("homePage:backToGames")
        }) : (0, hm.jsx)(Zx.N, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Um ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Um && (0, Jx.g)()
          },
          disabled: !Hm,
          touchPressOn: "pointerup",
          children: Bm("respawnPage:exitGame")
        })]
      })
    }
    Um(39966);
    var rA = Um(43176),
      gA = Um(43182),
      yA = Um(39951),
      EA = Um(39961);
    const VA = (0, Am.memo)((function() {
      var mm;
      const {
        isTouchScreen: Hm,
        clientEscMenuOptions: Um,
        scriptedCameraFacing: dm,
        crosshairShownOverride: xm,
        crosshairGameView: Dm
      } = (0, sm.l)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Bm = (0, pm.n)("gunshotOrigin"), Pm = (0, Am.useRef)(null), Fm = (0, Am.useRef)(!1), [bm, am] = (0, Am.useState)(WA);
      (0, Lm.e)("cameraZoomSet", am), (0, Am.useEffect)((() => {
        am(WA())
      }), []);
      const km = (0, Om.h)("heldItemAim"),
        Rm = (0, HU.l)(),
        lm = (0, pm.n)("_spectatorHud"),
        Im = null !== (mm = null === lm || void 0 === lm ? void 0 : lm.watchingId) && void 0 !== mm ? mm : null,
        Nm = !0 === (null === lm || void 0 === lm ? void 0 : lm.close),
        Mm = null === lm || void 0 === lm ? void 0 : lm.viewedCrosshair,
        Km = null === lm || void 0 === lm ? void 0 : lm.holdsGun,
        Qm = (0, Am.useMemo)((() => function(mm, Hm) {
          if (null === mm || void 0 === mm || null === mm.watchingId || !mm.close) return null;
          const Um = void 0 === mm.viewedCrosshair ? null : (0, mU.e)(mm.viewedCrosshair);
          return {
            settings: null !== Um && void 0 !== Um ? Um : Hm,
            gun: !0 === mm.holdsGun
          }
        }({
          watchingId: Im,
          close: Nm,
          viewedCrosshair: Mm,
          holdsGun: Km
        }, Rm)), [Im, Nm, Mm, Km, Rm]),
        qm = null === Qm ? km.gun : Qm.gun,
        cm = null === Qm ? Rm : Qm.settings,
        Xm = (0, Am.useRef)(cm);
      Xm.current = cm;
      const tm = (0, Am.useRef)(!0);
      tm.current = null === Qm;
      const [jm, Zm] = (0, Am.useState)(!1);
      (0, Am.useEffect)((() => (0, gA.c)("crosshairAccuracy", mD)), []), (0, Lm.e)("mouseState", (mm => {
        var Hm;
        let {
          isDown: Um
        } = mm;
        const dm = Um && tm.current;
        Fm.current = dm, null === (Hm = Pm.current) || void 0 === Hm || Hm.call(Pm, dm), "shapes" === Xm.current.style && Zm(dm)
      }));
      const Cm = (0, yA.e)(Hm, Um.touchActionButtons),
        nm = (0, rA.c)(Dm, xm);
      if (null !== Qm) {
        if (!1 === nm) return null
      } else {
        if (!(null !== nm && void 0 !== nm ? nm : (0, rA.j)(km, bm > 1, Cm, Bm))) return null;
        if ("movement" === dm || "cursor" === dm) return null
      }
      return (0, hm.jsxs)(hm.Fragment, {
        children: [qm && (0, hm.jsx)(xD, {
          custom: cm.forGuns && "shapes" === cm.style ? cm : null,
          touch: Hm,
          watched: null !== Qm
        }), !qm && (0, hm.jsx)(EA.b, {
          settings: cm,
          touch: Hm,
          pressRef: Pm,
          pressed: "shapes" === cm.style ? jm : Fm.current
        })]
      })
    }));

    function WA() {
      return km.gameBridge.lookup("cameraZoom", null)
    }
    const OA = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      fA = {
        current: null
      },
      GA = {
        current: null
      };
    let wA = 0,
      YA = 0,
      iA = !1;

    function mD(mm) {
      YA = mm, OA[0].current || fA.current || GA.current ? dD(HD()) : wA = mm
    }

    function HD() {
      return iA ? 0 : YA
    }

    function UD(mm) {
      return ((0, rA.g)(mm) - (0, rA.g)(0)) * window.innerHeight / 100
    }

    function dD(mm) {
      var Hm;
      if (null === (Hm = GA.current) || void 0 === Hm || Hm.call(GA, UD(mm)), OA[0].current) {
        const Hm = `${(0,rA.g)(mm)}vh`;
        OA[0].current.style.transform = `translateX(calc(0px - ${Hm}))`, OA[1].current.style.transform = `translateX(calc(0px + ${Hm}))`, OA[2].current.style.transform = `translateY(calc(0px - ${Hm}))`, OA[3].current.style.transform = `translateY(calc(0px + ${Hm}))`
      }
      fA.current && (fA.current.style.filter = `blur(${Math.round(mm/10)}px)`)
    }

    function xD(mm) {
      let {
        custom: Hm,
        touch: Um,
        watched: dm
      } = mm;
      const xm = (0, Lm.h)("aimingOverlay", "none"),
        Dm = "1.2vh",
        Bm = "0.3vh";
      (0, Am.useEffect)((() => {
        wA && !iA && dD(wA)
      }), []);
      const Pm = (0, Am.useRef)(null !== Hm),
        Fm = (0, Am.useRef)(!1);
      return (0, Am.useLayoutEffect)((() => {
        var mm;
        (iA = dm, Hm) ? null === (mm = GA.current) || void 0 === mm || mm.call(GA, UD(HD())): (Pm.current || dm || Fm.current) && dD(HD());
        Pm.current = null !== Hm, Fm.current = dm
      }), [Hm, dm]), (0, Am.useLayoutEffect)((() => () => {
        iA = !1
      }), []), (0, hm.jsxs)(hm.Fragment, {
        children: ["sniper" === xm && (0, hm.jsxs)("div", {
          ref: fA,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, hm.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, hm.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, hm.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, hm.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, hm.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === xm ? 0 : 1
          },
          children: [Hm && (0, hm.jsx)(EA.b, {
            settings: Hm,
            touch: Um,
            spreadRef: GA
          }), !Hm && (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dm,
                height: Bm,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: OA[0]
            }), (0, hm.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dm,
                height: Bm,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: OA[1]
            }), (0, hm.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Bm,
                height: Dm,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: OA[2]
            }), (0, hm.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Bm,
                height: Dm,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: OA[3]
            })]
          })]
        })]
      })
    }
    const AD = [{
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
      DD = [{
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
      BD = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      PD = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      LD = (0, Am.memo)((function() {
        const mm = (0, Am.useRef)(null),
          Hm = (0, Am.useRef)(null);

        function Um(Um) {
          var dm;
          let {
            SA: xm,
            screenPos: Am
          } = Um;
          const Dm = mm.current;
          null === (dm = Hm.current) || void 0 === dm || dm.cancel(), Dm.classList.remove("HitmarkerCrit"), Am ? (Dm.style.left = `${Am.x}%`, Dm.style.top = `${Am.y}%`) : (Dm.style.left = "50%", Dm.style.top = "50%"), Dm.style.rotate = 16 * (Math.random() - .5) + "deg", xm && Dm.classList.add("HitmarkerCrit");
          const Bm = Dm.animate(xm ? DD : AD, xm ? PD : BD);
          Hm.current = Bm, Bm.onfinish = () => {
            Dm.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Lm.e)("localGunHitmarker", (mm => {
          let {
            SA: Hm
          } = mm;
          Um({
            SA: Hm
          })
        })), (0, Lm.e)("yourAttackHit", (mm => {
          let {
            SA: Hm,
            screenPos: dm
          } = mm;
          Um({
            SA: Hm,
            screenPos: sm.d.get("isTouchScreen") ? dm : void 0
          })
        })), (0, Lm.e)("sendHitmarker", (mm => {
          let {
            SA: Hm,
            screenPos: dm
          } = mm;
          Um({
            SA: Hm,
            screenPos: dm
          })
        })), (0, hm.jsxs)("div", {
          ref: mm,
          className: "Hitmarker",
          children: [(0, hm.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, hm.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, hm.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, hm.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var FD = Um(13597);

    function hD() {
      const mm = (0, Am.useRef)(!0);
      return (0, Lm.e)("localBlockMined", (() => {
        GU.g.play("blockMined")
      })), (0, Lm.e)("yourAttackHit", (0, FD.n)((() => {
        GU.g.play("hitLanded")
      }))), (0, Lm.e)("localGunHitmarker", (() => {
        GU.g.play("hitLanded")
      })), (0, Lm.e)("damagedByOtherPlayer", (0, FD.n)((() => {
        GU.g.play("damageTaken")
      }))), (0, Om.b)("localPlayerAliveSet", (Hm => {
        !Hm && mm.current && GU.g.play("death"), mm.current = Hm
      })), null
    }
    var bD = Um(5036),
      aD = Um.n(bD),
      kD = Um(2764),
      RD = Um(2741),
      lD = Um(6897),
      ID = Um(40051),
      ND = Um(2333);
    const sD = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      pD = sD[4];

    function MD(mm, Hm) {
      const {
        top: Um
      } = mm.getBoundingClientRect(), dm = [], xm = mm => {
        const Hm = dm.filter((Hm => Hm <= mm));
        return Hm.length > 0 ? Math.max(...Hm) : null
      };
      for (const Bm of null !== (Am = null === (Dm = mm.querySelector(".TextFromServer")) || void 0 === Dm ? void 0 : Dm.children) && void 0 !== Am ? Am : []) {
        var Am, Dm;
        for (const mm of Bm.getClientRects()) {
          if (0 === mm.width) continue;
          const Am = mm.bottom - Um;
          if (Am > Hm) return xm(Am - mm.height / 2);
          dm.push(Am)
        }
      }
      return xm(Hm)
    }

    function KD(mm, Hm, Um) {
      mm.style[Hm] !== Um && (mm.style[Hm] = Um)
    }

    function QD(mm) {
      const Hm = mm.querySelector(".RightInfoDivInner"),
        Um = mm.parentElement,
        dm = Um.parentElement;
      let xm = 0,
        Am = 0,
        Dm = !1,
        Bm = 0,
        Pm = 0,
        Lm = null,
        Fm = 0,
        hm = 0,
        bm = 0,
        am = "",
        km = 0,
        Rm = [],
        lm = null,
        Im = null,
        Nm = null;
      const sm = () => Hm.getBoundingClientRect().height,
        pm = Hm => {
          xm = Hm, mm.toggleAttribute("data-gaps", xm > 0), mm.toggleAttribute("data-tight", xm >= 2), mm.toggleAttribute("data-no-lead", xm >= 5), mm.toggleAttribute("data-no-gaps", xm >= 6), xm >= 2 ? mm.style.setProperty("--tight-line-height", String(sD[xm])) : mm.style.removeProperty("--tight-line-height")
        },
        Mm = () => Hm.hasAttribute("data-ranks"),
        Km = () => {
          xm < 2 ? Um.style.removeProperty(lH.i) : Um.style.setProperty(lH.i, `${Math.max(0,Am-Um.offsetWidth)}px`)
        },
        Qm = Hm => {
          Dm = Hm, mm.toggleAttribute("data-scrolls", Hm)
        },
        qm = () => {
          null !== Lm && (clearTimeout(Lm), Lm = null), Fm = 0
        },
        cm = () => {
          qm(), pm(0), Qm(!1), rm(), Um.style.removeProperty(lH.i)
        },
        Xm = () => {
          const mm = Fm;
          0 !== mm ? (qm(), pm(mm), Km()) : cm()
        },
        tm = (Hm, Um) => xm > 0 ? Hm <= Um + .5 : Hm <= Um + ND.e || mm.scrollHeight <= mm.clientHeight + ND.e,
        jm = (Hm, dm) => {
          Dm || (hm = mm.offsetHeight - mm.clientHeight);
          const Bm = dm - hm;
          if (tm(Hm, Bm)) return xm > 0 && (mm => {
            const Hm = xm;
            let Um = Fm;
            for (; Um < Hm && (pm(Um), !tm(sm(), mm)); Um++);
            pm(Hm), Um !== Hm ? (Fm = Um, Lm ??= setTimeout(Xm, 1e4)) : qm()
          })(Bm), Hm;
          qm();
          let Pm = Hm;
          for (; !tm(Pm, Bm) && xm < (Mm() ? 6 : 4);) xm + 1 === 2 && (Am = Um.offsetWidth), pm(xm + 1), Km(), Pm = sm();
          return Pm
        },
        Zm = Hm => Hm - (mm.getBoundingClientRect().top - Um.getBoundingClientRect().top),
        Cm = mm => mm.isPinned && "heading" === mm.kind,
        nm = mm => mm.isPinned && !mm.isTopOnly,
        om = Um => {
          const dm = parseFloat(getComputedStyle(Hm).paddingTop) || 0;
          let xm = dm;
          const Am = [...Hm.querySelectorAll(".RightInfoRow")].map((mm => {
              const {
                height: Hm
              } = mm.getBoundingClientRect(), Um = {
                element: mm,
                kind: mm.dataset.row,
                top: xm,
                height: Hm,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return xm += Hm, Um
            })),
            Dm = mm => Am.filter((Hm => Hm.kind === mm)),
            Bm = Dm("heading"),
            Pm = Dm("own"),
            Lm = 1 === Bm.length,
            Fm = mm.classList.contains("NoBackground") ? [] : [...Lm || Mm() ? [...Pm, ...Bm] : [...Bm, ...Pm], ...Dm("clock")];
          let hm = Um - (Mm() ? dm : 2 * zm(Am));
          for (const mm of Fm) {
            const {
              needs: Hm
            } = mm.element.dataset, Um = Am.filter((Um => void 0 !== Hm && Um.kind === Hm && Um.top < mm.top)), dm = [mm, ...Um.slice(-1)].filter((mm => {
              let {
                isPinned: Hm
              } = mm;
              return !Hm
            })), xm = dm.reduce(((mm, Hm) => mm + Hm.height), 0);
            if (xm <= hm) {
              for (const mm of dm) mm.isPinned = !0;
              hm -= xm
            }
          }
          Lm && (Bm[0].isTopOnly = !Pm.some((mm => mm.isPinned && mm.top > Bm[0].top)));
          let bm = 0;
          for (const mm of Am) mm.above = bm, bm += Cm(mm) ? mm.height : 0;
          let am = 0;
          for (const mm of [...Am].reverse()) mm.below = am, am += nm(mm) ? mm.height : 0;
          return Am
        },
        zm = mm => {
          var Hm;
          const Um = mm.filter((mm => {
            let {
              kind: Hm
            } = mm;
            return "text" === Hm
          })).map((mm => {
            let {
              height: Hm
            } = mm;
            return Hm
          })).sort(((mm, Hm) => mm - Hm));
          return null !== (Hm = Um[Math.floor(Um.length / 2)]) && void 0 !== Hm ? Hm : 0
        },
        Jm = (Hm, Um) => Hm.find((Hm => !nm(Hm) && Hm.top + Hm.height > Um + mm.clientHeight - Hm.below + 1)),
        um = Hm => {
          var Um;
          if (Im = null, null === lm) return;
          const dm = Jm(Hm, lm),
            xm = dm ? lm + mm.clientHeight - dm.below - dm.top : 0;
          if (!dm || xm <= 1) return;
          const Am = null !== (Um = MD(dm.element, xm + .5)) && void 0 !== Um ? Um : 0;
          xm - Am < 2 * zm(Hm) && (Im = {
            element: dm.element,
            clip: dm.height - Am
          })
        },
        Tm = () => null !== lm && Math.abs(mm.scrollTop - lm) <= 1 ? lm : mm.scrollTop,
        em = () => {
          Sm(), (() => {
            var mm;
            const Hm = Dm && Tm() === lm ? Im : null;
            Nm && Nm !== (null === Hm || void 0 === Hm ? void 0 : Hm.element) && KD(Nm, "clipPath", ""), Hm && KD(Hm.element, "clipPath", `inset(0px 0px ${Hm.clip.toFixed(1)}px)`), Nm = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.element) && void 0 !== mm ? mm : null
          })()
        },
        Sm = () => {
          if (0 === Rm.length) return;
          const {
            scrollTop: Hm,
            clientHeight: Um
          } = mm;
          for (const mm of Rm) {
            const dm = Cm(mm) && mm.top < Hm + mm.above - 1,
              xm = nm(mm) && mm.top + mm.height > Hm + Um - mm.below + 1;
            mm.element.toggleAttribute("data-displaced", dm || xm)
          }
        },
        rm = () => {
          var Um, Am;
          const Bm = .9 * bm,
            Pm = Dm ? Zm(dm.getBoundingClientRect().height) - Bm : 0;
          km = Pm;
          const Lm = Dm ? om(Pm) : [],
            Fm = null !== (Um = null === (Am = Lm[0]) || void 0 === Am ? void 0 : Am.top) && void 0 !== Um ? Um : 0,
            hm = Lm.reduce(((mm, Hm) => mm + (Hm.isPinned ? Hm.height : 0)), 0);
          let am = Mm() && hm > 0 ? Fm + hm : 0,
            Im = am;
          for (const mm of Lm) {
            const Hm = mm.top + mm.height + mm.below;
            if (Hm > Pm) {
              const Hm = MD(mm.element, Pm - mm.below - mm.top);
              null !== Hm && (am = mm.top + Hm + mm.below, Im = am);
              break
            }
            am = Hm, Im = "gap" === mm.kind || "none" === mm.kind ? Im : Hm
          }
          const Nm = (6 === xm ? sD[xm] : pD) * parseFloat(getComputedStyle(Hm).fontSize),
            sm = Dm && Im - Fm < 2 * Nm - .5 && Pm - Fm < 4 * Nm;
          mm.toggleAttribute("data-no-room", sm);
          const pm = Dm && am >= Pm / 2,
            Km = Math.floor(am + Bm);
          KD(mm, "maxHeight", pm ? `${Km}px` : "");
          const Qm = pm ? Hm.getBoundingClientRect().height - (Km - Bm) : 0,
            qm = Lm.find((mm => !Cm(mm) && mm.height > 0 && mm.top - mm.above >= Qm)),
            cm = pm && qm ? qm.top - qm.above - Qm : 0;
          KD(Hm, "marginBottom", cm > 0 && cm < 2 * zm(Lm) ? `${cm.toFixed(1)}px` : ""), Rm = Lm.filter((mm => mm.isPinned));
          for (const mm of Hm.querySelectorAll("[data-pinned]")) Rm.some((Hm => Hm.element === mm)) || (mm.removeAttribute("data-pinned"), mm.removeAttribute("data-displaced"), KD(mm, "top", ""), KD(mm, "bottom", ""));
          for (const mm of Rm) mm.element.toggleAttribute("data-pinned", !0), KD(mm.element, "top", Cm(mm) ? `${mm.above}px` : ""), KD(mm.element, "bottom", nm(mm) ? `${mm.below}px` : "");
          Dm || (lm = null), um(Lm), em()
        },
        gm = Hm => {
          const {
            left: Um,
            right: dm,
            bottom: xm
          } = mm.getBoundingClientRect(), Am = Hm.clientY >= xm - 36 && Math.abs(Hm.clientX - (Um + dm) / 2) <= 36, Bm = Hm.target instanceof Element && Hm.target.closest(".ClickableIndividualText"), {
            clientHeight: Pm,
            scrollHeight: Lm
          } = mm, Fm = Tm();
          if (!Dm || !Am || Bm || Fm + Pm >= Lm - ND.e) return;
          (0, cH.k)();
          const hm = om(km),
            bm = Jm(hm, Fm),
            am = bm ? bm.top - bm.above : 0;
          lm = Math.min(am > Fm + 2 ? am : Fm + Pm / 2, Lm - Pm), um(hm), mm.scrollTo({
            top: lm,
            behavior: "smooth"
          })
        },
        ym = () => {
          bm = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const mm = `${window.innerWidth} ${bm} ${Mm()}`;
          mm !== am && (am = mm, Bm = 0, cm());
          let Hm = sm();
          const Um = Zm((0, LA.c)(dm).height);
          0 === Hm || Um <= 0 || (Hm === Bm && Um === Pm || (Bm = Hm, Pm = Um, Hm = jm(Hm, Um)), Qm(!tm(Hm, Zm(dm.getBoundingClientRect().height) - hm)), rm())
        },
        Em = new ResizeObserver(ym);
      Em.observe(Hm), Em.observe(Um), Em.observe(dm);
      let Vm = 0;
      const Wm = new MutationObserver((() => {
        Dm && (cancelAnimationFrame(Vm), Vm = requestAnimationFrame(rm))
      }));
      return Wm.observe(Hm, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), Wm.observe(mm, {
        attributeFilter: ["class"]
      }), mm.addEventListener("click", gm), mm.addEventListener("scroll", em, {
        passive: !0
      }), {
        layout: ym,
        clear: () => {
          mm.removeEventListener("click", gm), mm.removeEventListener("scroll", em), Em.disconnect(), Wm.disconnect(), cancelAnimationFrame(Vm), cm()
        }
      }
    }
    const qD = Em.Yc ? 7e7 : 7e3,
      cD = aD()("#ffffff").alpha(.5).string();

    function vD(mm) {
      const Hm = (0, lD.e)(mm);
      return void 0 !== Hm && "Gun" === (0, ID.itemTypeOf)(Hm)
    }

    function XD(mm) {
      if (!mm) return console.error(`Killfeed colour was ${mm}`), null;
      try {
        return aD()(mm)
      } catch {
        return console.warn(`Killfeed colour ${mm} is not a colour`), null
      }
    }

    function tD(mm) {
      return (0, FD.h)(mm.id, (() => mm.local))
    }
    const jD = "MeasuringRows",
      ZD = "NoRoom";

    function CD(mm) {
      const Hm = mm.closest(".RightElements"),
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.querySelector(".RightInfoDivContainer"),
        dm = null === Um || void 0 === Um ? void 0 : Um.querySelector(".RightInfoDivInner[data-ranks]");
      if (!Hm || !Um || !dm) return 0;
      const xm = Hm.getBoundingClientRect().bottom - parseFloat(getComputedStyle(Hm).paddingBottom);
      return Math.max(0, Um.getBoundingClientRect().top + function(mm) {
        const Hm = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...mm.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((mm, Hm) => mm + Hm.getBoundingClientRect().height), (parseFloat(getComputedStyle(mm).paddingTop) || 0) + .9 * Hm)
      }(dm) - xm)
    }

    function nD(mm) {
      const [Hm, Um] = (0, Am.useState)(0), dm = (0, Am.useCallback)((mm => {
        const Hm = () => {
            var Hm, dm, xm, Am;
            mm.classList.add(jD);
            const Dm = [...mm.querySelectorAll(":scope > .IndividualKillWrapper")],
              Bm = Dm.map((mm => mm.getBoundingClientRect()));
            let Pm = Bm.length > 0 ? CD(mm) : 0;
            const Lm = Pm > 0 ? function(mm) {
              return (parseFloat(getComputedStyle(mm[0]).marginTop) || 0) + (parseFloat(getComputedStyle(mm.at(-1)).marginBottom) || 0)
            }(Dm) : 0;
            mm.classList.remove(jD);
            const Fm = Math.max(0, Bm.findIndex((mm => {
                let {
                  top: Hm,
                  bottom: Um
                } = mm;
                return Um > Hm
              }))),
              hm = null !== (Hm = null === (dm = Bm[Fm]) || void 0 === dm ? void 0 : dm.top) && void 0 !== Hm ? Hm : 0,
              bm = null !== (xm = null === (Am = Bm.at(-1)) || void 0 === Am ? void 0 : Am.bottom) && void 0 !== xm ? xm : 0;
            Pm > bm - hm + Lm && (Pm = 0);
            const am = [];
            let km = 1 / 0,
              Rm = -1 / 0;
            for (let mm = Bm.length - 1; mm >= 0; mm--) km = Math.min(km, Bm[mm].left), Rm = Math.max(Rm, Bm[mm].right), am[mm] = {
              left: km,
              right: Rm
            };
            let lm = Fm;
            for (; lm < Bm.length;) {
              const mm = Bm[lm].top - hm;
              if (mm < Pm) {
                lm++;
                continue
              }
              const Hm = (0, lH.n)(am[lm].left, am[lm].right, hm);
              if (null === Hm || bm - mm <= Hm - lH.h) break;
              lm++
            }
            Um(lm)
          },
          dm = document.querySelector(FA.k),
          xm = new ResizeObserver(Hm);
        return dm && xm.observe(dm), Hm(), {
          layout: Hm,
          clear: () => {
            xm.disconnect(), Um(0)
          }
        }
      }), []), xm = (0, lH.v)(mm, dm);
      return (0, Am.useLayoutEffect)((() => {
        xm()
      })), (0, Lm.e)(FA.f, xm), Hm
    }
    const oD = (0, Am.memo)((function() {
        const {
          t: mm
        } = (0, Km.I)(), Hm = (0, Am.useRef)([]), Um = (0, em.e)(), [dm, xm] = (0, Am.useState)(null), Dm = nD(dm), {
          isTouchScreen: Pm
        } = (0, sm.l)(["isTouchScreen"]), Fm = (0, oU.b)("experimentalNewHud") && Pm;
        (0, Lm.e)(xH.f, Um), (0, Om.b)("kill", (function(dm) {
          var xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am;
          const {
            killer: Rm,
            victim: lm,
            withItem: Im,
            killstreak: Nm
          } = dm, sm = Hm.current;
          if (sm.length >= 3) {
            const mm = sm.shift();
            clearTimeout(mm.timeout)
          }
          const pm = km.gameBridge.latest("hiddenPlayerNames"),
            Mm = (0, xH.k)(),
            Km = XD(Rm.colour),
            Qm = XD(lm.colour),
            qm = {
              deadName: Sx(lm, mm),
              killerName: Sx(Rm, mm),
              isFriend: {
                killer: (0, kD.f)(Rm.realName, pm),
                dead: (0, kD.f)(lm.realName, pm)
              },
              withItem: Im,
              wasHeadshot: null !== Rm.id && null !== lm.id && null !== (xm = null === Mm || void 0 === Mm || null === (Am = Mm.headshot) || void 0 === Am ? void 0 : Am.call(Mm, Rm.id, lm.id)) && void 0 !== xm && xm,
              killstreakLabel: Nm >= 2 && null !== (Dm = null === Mm || void 0 === Mm || null === (Bm = Mm.streakLabel) || void 0 === Bm ? void 0 : Bm.call(Mm, Nm)) && void 0 !== Dm ? Dm : null,
              killstreak: Nm,
              isLocal: tD(Rm) || tD(lm),
              timeout: setTimeout((() => {
                sm.shift(), Um()
              }), qD),
              reactId: `${null!==(Pm=Rm.id)&&void 0!==Pm?Pm:Rm.shownName}|${null!==(Lm=lm.id)&&void 0!==Lm?Lm:lm.shownName}|${Date.now()}`,
              kill: dm,
              arrivedAt: performance.now(),
              killerBackground: null !== (Fm = null === Km || void 0 === Km ? void 0 : Km.alpha(.5).string()) && void 0 !== Fm ? Fm : cD,
              deadBackground: null !== (hm = null === Qm || void 0 === Qm ? void 0 : Qm.alpha(.5).string()) && void 0 !== hm ? hm : cD,
              killerColour: null !== (bm = null === Km || void 0 === Km ? void 0 : Km.string()) && void 0 !== bm ? bm : null,
              deadColour: null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.string()) && void 0 !== am ? am : null
            };
          sm.push(qm), Um()
        })), (0, Am.useEffect)((() => {
          const mm = Hm.current;
          return () => {
            for (; mm.length > 0;) {
              const {
                timeout: Hm
              } = mm.pop();
              clearTimeout(Hm)
            }
          }
        }), []);
        const bm = (0, xH.k)(),
          am = new Set(Hm.current.slice(0, Dm).map((mm => {
            let {
              reactId: Hm
            } = mm;
            return Hm
          })));
        return (0, hm.jsx)("div", {
          ref: xm,
          className: Bm()("Killfeed", {
            TouchLarge: Fm
          }),
          children: Hm.current.map((mm => {
            var Hm, Um, dm;
            let {
              kill: xm,
              arrivedAt: Am,
              deadName: Dm,
              killerName: Pm,
              withItem: Lm,
              wasHeadshot: Fm,
              killstreak: km,
              killstreakLabel: Rm,
              isLocal: lm,
              killerBackground: Im,
              deadBackground: Nm,
              killerColour: sm,
              deadColour: pm,
              reactId: Mm,
              isFriend: Km
            } = mm;
            const Qm = null !== (Hm = null === bm || void 0 === bm || null === (Um = bm.mark) || void 0 === Um ? void 0 : Um.call(bm, xm, Am)) && void 0 !== Hm ? Hm : null;
            return (0, hm.jsxs)(tx.d, {
              level: 3,
              className: Bm()("IndividualKillWrapper SmallTextLight", null === Qm || void 0 === Qm ? void 0 : Qm.className, {
                Local: lm,
                [ZD]: am.has(Mm)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${Im} calc(100% - 10rem), ${Nm} 100%)`,
                "--killfeedKillerColour": null !== sm && void 0 !== sm ? sm : void 0,
                "--killfeedDeadColour": null !== pm && void 0 !== pm ? pm : void 0
              },
              children: [km >= 2 && null === Rm && (0, hm.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, Em.x)(km)
              }), (0, hm.jsx)("div", {
                className: "KillfeedKillerName",
                children: Pm
              }), Km.killer && (0, hm.jsx)(RD.b, {}), null !== Rm && (0, hm.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Rm
              }), (0, hm.jsx)("div", {
                className: Bm()("KillfeedItem", {
                  Gun: vD(Lm)
                }),
                children: (0, hm.jsx)(om.c, {
                  itemName: Lm,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), Fm ? (0, hm.jsx)(Jm.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === Qm || void 0 === Qm ? void 0 : Qm.tag) && (0, hm.jsx)("div", {
                className: "KillfeedTag",
                children: Qm.tag
              }), (0, hm.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (dm = null === Qm || void 0 === Qm ? void 0 : Qm.victimName) && void 0 !== dm ? dm : Dm
              }), Km.dead && (0, hm.jsx)(RD.b, {})]
            }, Mm)
          }))
        })
      })),
      zD = [JD()];

    function JD() {
      return {
        source: null,
        direction: null,
        XUm: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function uD(mm) {
      return zD.find((Hm => null !== Hm.source && Hm.source === mm))
    }

    function TD(mm) {
      clearTimeout(mm.timeout), mm.source = null, mm.direction = null, mm.writtenAngle = null, mm.XUm && (mm.XUm.style.rotate = "")
    }
    const eD = (0, Am.memo)((function() {
      const [, mm] = (0, Am.useReducer)((mm => mm + 1), 0);
      return (0, Lm.e)("damagedByOtherPlayer", (Hm => {
        let {
          PD: Um,
          direction: dm
        } = Hm;
        const xm = Um || "nonDirectional",
          Am = function(mm) {
            var Hm;
            const Um = null !== (Hm = uD(mm)) && void 0 !== Hm ? Hm : zD.find((mm => null === mm.source));
            if (Um) return Um;
            const dm = {
              source: null,
              direction: null,
              XUm: null,
              timeout: void 0,
              writtenAngle: null
            };
            return zD.push(dm), dm
          }(xm);
        clearTimeout(Am.timeout), Am.source = xm, Am.direction = dm, Am.timeout = setTimeout((() => {
          TD(Am), mm()
        }), 800), mm()
      })), (0, Om.b)("kill", (Hm => {
        let {
          killer: Um,
          victim: dm
        } = Hm;
        const xm = (0, FD.h)(Um.id, (() => Um.local)) && uD(dm.id);
        xm && (TD(xm), mm())
      })), (0, Am.useEffect)((() => {
        const mm = (0, gA.c)("turnDamageIndicators", SD);
        return () => {
          mm(), zD.forEach(TD)
        }
      }), []), (0, hm.jsx)("div", {
        className: "DirectionalDamage",
        children: zD.map(((mm, Hm) => (0, hm.jsx)("div", {
          ref: Hm => {
            mm.XUm = Hm
          },
          className: Bm()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, bH.L)(mm.direction),
            DamageIndicatorIdle: null === mm.source
          })
        }, Hm)))
      })
    }));

    function SD(mm) {
      for (const Hm of zD) {
        if (null === Hm.source || (0, bH.L)(Hm.direction)) continue;
        const Um = Hm.direction - mm;
        Um !== Hm.writtenAngle && (Hm.writtenAngle = Um, Hm.XUm.style.rotate = `${Um}rad`)
      }
    }
    var rD = Um(43187),
      gD = Um(43195);
    const yD = 20 * Math.PI / 180,
      ED = new Map,
      VD = 25 * Math.PI / 180,
      WD = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        XUm: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let OD = null,
      fD = null,
      GD = [];

    function wD(mm) {
      const Hm = "combat" === mm.kind || "explosion" === mm.kind,
        Um = null !== fD && null !== mm.writtenAngle && function(mm, Hm, Um, dm) {
          const xm = Hm.width / 3.8,
            Am = (dm ? .7 : .35) * xm + 1,
            Dm = (dm ? .175 : .1) * xm + 1,
            Bm = Hm.width / 2 - Dm,
            Pm = Math.sin(mm),
            Lm = Math.cos(mm),
            Fm = Hm.left + Hm.width / 2 + Pm * Bm,
            hm = Hm.top + Hm.height / 2 - Lm * Bm,
            bm = Math.abs(Lm) * Am + Math.abs(Pm) * Dm,
            am = Math.abs(Pm) * Am + Math.abs(Lm) * Dm;
          return Um.some((mm => Fm + bm > mm.left - 2 && Fm - bm < mm.right + 2 && hm + am > mm.top - 2 && hm - am < mm.bottom + 2))
        }(mm.writtenAngle, fD, GD, Hm);
      Um !== mm.away && mm.XUm && (mm.away = Um, mm.XUm.classList.toggle("SoundCueAway", Um))
    }
    let YD = 0;

    function iD(mm) {
      var Hm;
      clearTimeout(mm.timeout), null === (Hm = mm.fade) || void 0 === Hm || Hm.cancel(), mm.fade = null, mm.kind = null, mm.writtenAngle = null, mm.away = !1, mm.XUm && (mm.XUm.className = "SoundCue SoundCueIdle", mm.XUm.style.rotate = "")
    }

    function mB(mm, Hm) {
      var Um, dm, xm;
      const Am = performance.now();
      if (Math.abs((0, rD.x)(YD, Hm)) < yD || Am - (null !== (Um = ED.get(mm)) && void 0 !== Um ? Um : -1 / 0) < 250) return;
      ED.set(mm, Am), null === (dm = OD) || void 0 === dm || dm();
      const Dm = function(mm, Hm) {
          const Um = WD.find((Um => Um.kind === mm && Math.abs((0, rD.x)(Um.direction, Hm)) < VD));
          if (Um) return Um;
          return WD.find((mm => null === mm.kind)) || WD.reduce(((mm, Hm) => Hm.shownAt < mm.shownAt ? Hm : mm))
        }(mm, Hm),
        Bm = Dm.XUm;
      Bm && (clearTimeout(Dm.timeout), null === (xm = Dm.fade) || void 0 === xm || xm.cancel(), Dm.kind = mm, Dm.direction = Hm, Dm.shownAt = Am, Bm.className = `SoundCue SoundCue-${mm}`, Dm.away = !1, HB(Dm, YD), wD(Dm), Dm.fade = Bm.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Dm.timeout = setTimeout((() => {
        iD(Dm)
      }), 1200))
    }

    function HB(mm, Hm) {
      const Um = mm.direction - Hm;
      Um !== mm.writtenAngle && mm.XUm && (mm.writtenAngle = Um, mm.XUm.style.rotate = `${Um}rad`, wD(mm))
    }

    function UB(mm) {
      YD = mm;
      for (const Hm of WD) null !== Hm.kind && HB(Hm, mm)
    }
    const dB = (0, Am.memo)((function() {
        const mm = (0, Am.useRef)(null);
        return (0, Am.useEffect)((() => {
          const Hm = mm.current,
            Um = () => {
              const {
                anywhere: mm,
                boxes: Um
              } = (0, hx.b)();
              Hm.classList.toggle("SoundDirectionsHidden", mm), fD = Hm.getBoundingClientRect(), GD = Um;
              for (const Hm of WD) wD(Hm)
            };
          let dm = 0;
          const xm = () => {
            cancelAnimationFrame(dm), dm = requestAnimationFrame((() => {
              dm = requestAnimationFrame(Um)
            }))
          };
          Um(), OD = Um, window.addEventListener("resize", xm);
          const Am = (0, hx.f)(Um),
            Dm = new ResizeObserver(Um);
          return Dm.observe(Hm), () => {
            Dm.disconnect(), Am(), window.removeEventListener("resize", xm), cancelAnimationFrame(dm), OD = null, fD = null, GD = []
          }
        }), []), (0, Am.useEffect)((() => {
          const mm = (0, gA.c)("turnSoundCues", UB),
            Hm = (0, gD.b)(mB);
          return () => {
            Hm(), mm(), WD.forEach(iD), ED.clear()
          }
        }), []), (0, hm.jsx)("div", {
          ref: mm,
          className: "SoundDirections",
          children: WD.map(((mm, Hm) => (0, hm.jsx)("div", {
            ref: Hm => {
              mm.XUm = Hm
            },
            className: "SoundCue SoundCueIdle"
          }, Hm)))
        })
      })),
      xB = (0, Am.memo)((function() {
        const {
          clientEscMenuOptions: mm
        } = (0, sm.l)(["clientEscMenuOptions"]);
        return mm.showSoundDirections ? (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)(dB, {}), (0, hm.jsx)(AB, {})]
        }) : null
      })),
      AB = (0, Am.memo)((function() {
        const [mm, Hm] = (0, Am.useState)((() => {
          var mm;
          return null === (mm = km.gameBridge.latest("localPlayerAlive")) || void 0 === mm || mm
        }));
        return (0, Om.b)("localPlayerAliveSet", Hm), (0, hx.c)(!mm), null
      }));
    var DB = Um(42419);
    const BB = (0, Am.memo)((function() {
      const {
        clientEscMenuOptions: mm
      } = (0, sm.l)(["clientEscMenuOptions"]), Hm = mm.showTeamSymbols;
      return (0, Am.useEffect)((() => {
        (0, DB.h)(Hm)
      }), [Hm]), null
    }));
    var PB = Um(7026),
      LB = Um(43198),
      FB = Um(1603);
    const hB = {},
      bB = (0, Am.memo)((function() {
        const mm = (0, Am.useRef)({}),
          [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);
        (0, Lm.e)("setDirectionArrow", (Um => {
          let {
            id: dm,
            position: xm,
            style: Am,
            text: Dm,
            Mx: Bm
          } = Um;
          const Pm = mm.current,
            Lm = Am || hB,
            Fm = Dm,
            hm = Pm[dm];
          if (!hm) return Pm[dm] = {
            position: xm,
            style: Lm,
            text: Fm,
            shouldShowDistance: Bm,
            XUm: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void Hm();
          const bm = !ax()(hm.style, Lm) || !ax()(hm.text, Fm) || hm.shouldShowDistance !== Bm;
          hm.position = xm, hm.style = Lm, hm.text = Fm, hm.shouldShowDistance = Bm, bm && Hm()
        })), (0, Lm.e)("clearDirectionArrow", (Um => {
          let {
            id: dm
          } = Um;
          const xm = mm.current;
          if (null === dm)
            for (const mm in xm) delete xm[mm];
          else delete xm[dm];
          Hm()
        })), (0, Am.useEffect)((() => {
          const Hm = mm.current,
            Um = (0, FB.jb)((() => {
              ! function(mm) {
                const Hm = km.gameBridge.lookup("localPos", null),
                  Um = PB.c - aB,
                  dm = (0, PB.j)() - aB;
                for (const xm in mm) {
                  const Am = mm[xm];
                  if (!Am.XUm) continue;
                  const Dm = km.gameBridge.lookup("screenPos", Am.position),
                    Bm = Dm.x - 50,
                    Pm = Dm.y - 50;
                  Dm.x === Am.lastScreenX && Dm.y === Am.lastScreenY || (Am.lastScreenX = Dm.x, Am.lastScreenY = Dm.y, Am.XUm.style.translate = `${Dm.x}vw ${Dm.y}vh`, Am.chevronElement && (Am.chevronElement.style.rotate = `${Em.d.fastATan2(Pm,Bm)}rad`));
                  const Lm = Math.abs(Bm) < Um && Math.abs(Pm) < dm;
                  if (Lm !== Am.onScreen && (Am.onScreen = Lm, Am.XUm.classList.toggle("DirectionArrowOnScreen", Lm)), Am.shouldShowDistance && Am.distanceElement) {
                    const mm = Am.position[0] - Hm[0],
                      Um = Am.position[1] - Hm[1],
                      dm = Am.position[2] - Hm[2],
                      xm = Math.round(Math.sqrt(mm * mm + Um * Um + dm * dm));
                    (-1 === Am.lastRenderedDist || (0, LB.e)(xm, Am.lastRenderedDist, Am.lastDistUpdateTime)) && (Am.distanceElement.textContent = `${xm}m`, Am.lastRenderedDist = xm, Am.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(Hm)
            }));
          return () => {
            Um();
            for (const mm in Hm) delete Hm[mm]
          }
        }), []);
        const Um = mm.current;
        return (0, hm.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Um).map((mm => {
            var Hm;
            let [dm, xm] = mm;
            const Am = null !== (Hm = (0, Vm.Dc)(xm.style)) && void 0 !== Hm ? Hm : "#ffffff";
            return (0, hm.jsxs)("div", {
              ref: mm => {
                Um[dm] && (Um[dm].XUm = mm)
              },
              className: "DirectionArrow",
              style: {
                fontSize: xm.style.fontSize,
                opacity: xm.style.opacity
              },
              children: [(0, hm.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: mm => {
                  Um[dm] && (Um[dm].chevronElement = mm)
                },
                children: [(0, hm.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, hm.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, hm.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, hm.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, hm.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Am
                    }
                  }), (0, hm.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Am
                    }
                  })]
                })]
              }), (0, hm.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Am,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Am}`
                }
              }), xm.text && (0, hm.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Am,
                  fontWeight: xm.style.fontWeight,
                  fontStyle: xm.style.fontStyle
                },
                children: (0, hm.jsx)(Fm.d, {
                  text: xm.text
                })
              }), xm.shouldShowDistance && (0, hm.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: mm => {
                  Um[dm] && (Um[dm].distanceElement = mm)
                },
                style: {
                  color: Am,
                  fontWeight: xm.style.fontWeight,
                  fontStyle: xm.style.fontStyle
                }
              })]
            }, dm)
          }))
        })
      })),
      aB = .5;
    const kB = (0, Am.memo)((function(mm) {
        let {
          isTouchScreen: Hm
        } = mm;
        return (0, hm.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, hm.jsx)(NB, {}), Hm && (0, hm.jsx)(Od, {})]
        })
      })),
      RB = {
        readyForNext: 0,
        running: 1
      },
      lB = 50;

    function IB(mm) {
      console.assert(mm.state.current === RB.readyForNext);
      const Hm = mm.queue.current,
        Um = mm.foreground.current;
      if (Hm.length > 0 && Um) {
        const {
          toFraction: dm,
          toDuration: xm
        } = Hm.shift();
        mm.state.current = RB.running, Um.style.transition = `transform ${Math.max(xm-lB,0)}ms linear`, Um.classList.remove("Complete"), mm.timeout.current = setTimeout((() => {
          Um.style.transform = `scaleX(${dm})`, mm.timeout.current = setTimeout((() => {
            1 === dm && Um.classList.add("Complete"), mm.state.current = RB.readyForNext, IB(mm)
          }), Math.max(xm - lB, 0))
        }), lB)
      }
    }

    function NB() {
      const mm = (0, Am.useRef)([]),
        Hm = (0, Am.useRef)(RB.readyForNext),
        Um = (0, Am.useRef)(void 0),
        dm = (0, Am.useRef)(null),
        xm = (0, Am.useRef)({
          queue: mm,
          state: Hm,
          timeout: Um,
          foreground: dm
        }),
        Dm = (0, pm.h)("showProgressBar");
      if ((0, Am.useLayoutEffect)((() => (Dm && Hm.current === RB.readyForNext && IB(xm.current), () => {
          Hm.current = RB.readyForNext, clearTimeout(Um.current), Dm && (mm.current.length = 0)
        })), [Dm]), (0, Am.useEffect)((() => (0, FD.r)((() => {
          clearTimeout(Um.current), Hm.current = RB.readyForNext, mm.current.length = 0;
          const xm = dm.current;
          xm && (xm.style.transition = "none", xm.style.transform = "scaleX(0)", xm.classList.remove("Complete"))
        }))), []), (0, Lm.e)("progressBarUpdate", (Um => {
          let {
            toFraction: dm,
            toDuration: Am
          } = Um;
          mm.current.push({
            toFraction: dm,
            toDuration: Am
          }), Hm.current === RB.readyForNext && IB(xm.current)
        })), !Dm) return null;
      return (0, hm.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, hm.jsx)("div", {
          className: "ProgressBarForeground",
          ref: dm,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const sB = /[([]you[)\]]/i,
      pB = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      MB = /^[\s>\xb7\u2022]/,
      KB = /^\s*(\.{3}|\u2026)\s*$/,
      QB = /[\p{L}\p{N}_]/u,
      qB = /[+-]?\d+(?:[.,:/]\d+)*/g,
      cB = /^\d+$/,
      vB = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function XB() {
      return {
        said: [],
        counts: new Map
      }
    }

    function tB(mm) {
      return "object" === typeof mm && null !== mm && ("entityName" in mm || "translationKey" in mm)
    }

    function jB(mm) {
      if ("string" === typeof mm || tB(mm)) return mm;
      if ("object" !== typeof mm || null === mm) return "";
      if ((0, Vm.Vb)(mm) || (0, Vm.Rb)(mm) || "icon" in mm || "item" in mm) return null;
      const Hm = mm.str;
      return "string" === typeof Hm || tB(Hm) ? Hm : ""
    }

    function ZB(mm) {
      const Hm = jB(mm);
      return "string" === typeof Hm ? Hm : null
    }

    function CB(mm) {
      var Hm;
      const Um = jB(mm);
      if (null === Um || "string" === typeof Um) return [];
      if ("entityName" in Um) return [Um.entityName];
      return ("translationKey" in Um ? Object.values(null !== (Hm = Um.params) && void 0 !== Hm ? Hm : {}) : []).flatMap((mm => "object" === typeof mm && null !== mm && "entityName" in mm ? [mm.entityName] : []))
    }

    function nB(mm) {
      return mm.map((mm => {
        var Hm;
        const Um = jB(mm);
        if ("string" === typeof Um) return Um;
        return ` ${(tB(Um)&&"translationKey"in Um?Object.values(null!==(Hm=Um.params)&&void 0!==Hm?Hm:{}):[]).filter((mm=>"object"!==typeof mm)).join(" ")} `
      })).join("")
    }

    function oB(mm) {
      return [...mm.matchAll(qB)].map((Hm => {
        var Um;
        const [dm] = Hm, xm = null !== (Um = Hm.index) && void 0 !== Um ? Um : 0;
        return {
          number: dm,
          rest: mm.slice(0, xm) + "\ue000" + mm.slice(xm + dm.length)
        }
      }))
    }

    function zB(mm) {
      return vB.test(mm) ? mm.split(":").reduce(((mm, Hm) => 60 * mm + Number(Hm)), 0) : cB.test(mm) ? Number(mm) : NaN
    }

    function JB(mm, Hm) {
      const Um = new Map;
      Hm.forEach(((Hm, dm) => {
        const xm = void 0 === mm.said[dm] || mm.said[dm] === Hm ? [] : oB(mm.said[dm]);
        oB(Hm).forEach(((Hm, dm) => {
          var Am;
          let {
            number: Dm,
            rest: Bm
          } = Hm;
          const Pm = (null === (Am = xm[dm]) || void 0 === Am ? void 0 : Am.rest) === Bm ? zB(Dm) - zB(xm[dm].number) : 0,
            Lm = -1 === Pm ? "down" : 1 === Pm ? "up" : mm.counts.get(Bm);
          Lm && Um.set(Bm, Lm)
        }))
      })), mm.said = Hm, mm.counts = Um
    }
    const uB = /\bunranked\b/i;

    function TB(mm) {
      return "object" === typeof mm && null !== mm && "icon" in mm && "string" === typeof mm.icon ? mm.icon : null
    }

    function eB(mm) {
      var Hm;
      const [Um, dm, xm] = mm, Am = TB(xm);
      if (null === Am || 0 === CB(Um).length || "-" !== (null === (Hm = ZB(dm)) || void 0 === Hm ? void 0 : Hm.trim())) return {};
      const Dm = "Damage Reduction" === Am && uB.test(nB(mm.slice(3)));
      return {
        hasRank: !0,
        ...Dm && {
          isUnranked: Dm
        }
      }
    }

    function SB(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XB();
      const dm = function(mm) {
        const Hm = [
          []
        ];
        for (const Um of mm) {
          const mm = ZB(Um);
          if (null === mm || !mm.includes("\n")) {
            Hm[Hm.length - 1].push(Um);
            continue
          }
          const dm = mm.split("\n");
          if (Hm.length + dm.length > 200) return null;
          const xm = "string" === typeof Um ? null : Um;
          dm.forEach(((mm, Um) => {
            var Am;
            const Dm = Um === dm.length - 1,
              Bm = Dm ? mm : `${mm}\n`;
            ("" !== Bm || null !== xm && void 0 !== xm && null !== (Am = xm.style) && void 0 !== Am && Am.fontSize) && Hm[Hm.length - 1].push(xm ? {
              ...xm,
              str: Bm
            } : Bm), Dm || Hm.push([])
          }))
        }
        return Hm[Hm.length - 1].every((mm => "" === ZB(mm))) && Hm.pop(), Hm
      }(mm);
      if (!dm) return JB(Um, []), [{
        kind: "text",
        pieces: mm
      }];
      const xm = dm.map((mm => mm.flatMap(CB))),
        Am = dm.map((mm => mm.every((mm => {
          var Hm;
          return "" === (null === (Hm = ZB(mm)) || void 0 === Hm ? void 0 : Hm.trim())
        })))),
        Dm = dm.map(nB),
        Bm = Dm.map((mm => Hm.some((Hm => function(mm, Hm) {
          for (let xm = mm.indexOf(Hm); - 1 !== xm && "" !== Hm; xm = mm.indexOf(Hm, xm + 1)) {
            var Um, dm;
            if (!QB.test(null !== (Um = mm[xm - 1]) && void 0 !== Um ? Um : "") && !QB.test(null !== (dm = mm[xm + Hm.length]) && void 0 !== dm ? dm : "")) return !0
          }
          return !1
        }(mm, Hm))))),
        Pm = xm.findIndex((mm => mm.length > 0)),
        Lm = dm.map(((mm, Hm) => {
          var Um, dm;
          return !Am[Hm] && 0 === xm[Hm].length && (null !== (Um = null === (dm = xm[Hm + 1]) || void 0 === dm ? void 0 : dm.length) && void 0 !== Um ? Um : 0) > 0 && (Hm < Pm || Am[Hm - 1])
        })),
        Fm = Lm.indexOf(!0) === Lm.lastIndexOf(!0),
        hm = Lm.map(((mm, Hm) => mm && !(Fm && Bm[Hm]))),
        bm = Dm.map(((mm, Um) => !hm[Um] && (sB.test(mm) || Hm.some((mm => xm[Um].includes(mm)))))),
        am = bm.includes(!0) ? bm : Bm.map(((mm, Hm) => mm && !hm[Hm])),
        km = dm.map(((mm, Hm) => `${Dm[Hm]}\n${function(mm){return mm.flatMap((mm=>{const Hm=jB(mm);return tB(Hm)&&"translationKey"in Hm?[Hm.translationKey]:[]})).join(" ")}(mm)}`));
      JB(Um, km);
      const Rm = km.map(((mm, Hm) => am[Hm] || xm[Hm].length > 0 || pB.test(mm) ? 0 : function(mm, Hm) {
          let {
            counts: Um
          } = Hm;
          const dm = oB(mm).map((mm => {
            let {
              number: Hm,
              rest: dm
            } = mm;
            return vB.test(Hm) ? "up" === Um.get(dm) ? 0 : /\([^)]*\uE000[^(]*\)/.test(dm) ? 2 : 3 : "down" === Um.get(dm) ? 1 : 0
          }));
          return Math.max(0, ...dm)
        }(mm, Um))),
        lm = Math.max(...Rm),
        Im = lm > 0 ? Rm.indexOf(lm) : -1,
        {
          own: Nm,
          title: sm,
          needs: pm
        } = function(mm, Hm, Um, dm, xm, Am) {
          const Dm = mm.map((mm => mm.find((mm => "" !== ZB(mm))))),
            Bm = Dm.map(((mm, dm) => {
              var xm;
              return !Um[dm] && void 0 !== mm && (pB.test(Hm[dm]) || MB.test(null !== (xm = ZB(mm)) && void 0 !== xm ? xm : ""))
            })),
            Pm = Dm.map(((mm, Hm) => {
              const Um = void 0 === mm ? "" : jB(mm);
              return Bm[Hm] || tB(Um) && "entityName" in Um
            }));
          let Lm = dm.lastIndexOf(!0),
            Fm = Lm;
          if (Bm[Lm])
            for (; Bm[Fm] || KB.test(null !== (hm = Hm[Fm]) && void 0 !== hm ? hm : ""); Fm--) {
              var hm;
              Lm = dm[Fm] ? Fm : Lm
            } else
              for (; Fm >= 0 && !Um[Fm] && !xm[Fm];) Fm--;
          const bm = Um[Fm] ? -1 : Fm,
            am = Pm.lastIndexOf(!0, Fm);
          return !Pm[Lm] || Fm < 0 || -1 === am ? {
            own: Lm,
            title: bm
          } : -1 !== bm ? {
            own: Lm,
            title: bm,
            needs: bm === Am ? "clock" : "heading"
          } : Am > am && Am < Lm && Hm[Lm].trim() !== Hm[dm.indexOf(!0)].trim() ? {
            own: Lm,
            title: bm,
            needs: "clock"
          } : {
            own: -1,
            title: bm
          }
        }(dm, Dm, Am, am, hm, Im),
        Mm = Am.lastIndexOf(!1);
      return dm.map(((mm, Hm) => Am[Hm] ? {
        kind: Hm > 0 && Hm < Mm && !Am[Hm - 1] ? "gap" : "none",
        pieces: mm
      } : Hm === Nm ? {
        kind: "own",
        ...pm && {
          needs: pm
        },
        ...eB(mm),
        pieces: mm
      } : {
        kind: hm[Hm] ? "heading" : Hm === Im ? "clock" : Hm === sm ? "heading" : "text",
        ...eB(mm),
        pieces: mm
      }))
    }

    function rB(mm) {
      const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);
      return (0, Lm.e)(xH.b, Hm), (0, Am.useEffect)(Hm, [Hm]), (0, xH.m)() && null !== mm && function(mm) {
        return 2 === mm.filter((mm => {
          var Hm;
          let {
            kind: Um,
            pieces: [dm]
          } = mm;
          return "heading" === Um && (null === (Hm = TB(dm)) || void 0 === Hm ? void 0 : Hm.endsWith(" Bed"))
        })).length && mm.some((mm => {
          let {
            hasRank: Hm
          } = mm;
          return Hm
        }))
      }(mm)
    }
    var gB = Um(5081);
    const yB = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function EB() {
      const mm = document.documentElement;
      return Ud.M.map(RH.B).filter((Hm => mm.classList.contains(Hm)))
    }

    function VB(mm) {
      const Hm = document.documentElement;
      return Hm.classList.remove(...mm), () => {
        Hm.classList.add(...mm)
      }
    }

    function WB(mm) {
      const {
        isTouchScreen: Hm
      } = (0, sm.l)(["isTouchScreen"]);
      (0, Am.useLayoutEffect)((() => {
        if (!Hm) return;
        const Um = mm.current,
          dm = document.querySelector(`.${FA.y}`),
          xm = mm => {
            const Hm = () => {
              const Hm = mm.querySelector(gB.i),
                dm = EB();
              Hm && (0, gB.z)(Hm, dm.length > 0, (() => VB(dm)));
              const xm = `${Math.floor(function(mm,Hm,Um){const dm=document.documentElement,xm=dm.classList.contains((0,RH.E)("menu")),Am=dm.style.getPropertyValue((0,RH.N)("menu"));if(!xm&&""===Am)return mm.getBoundingClientRect().left;const Dm=Hm?(0,gB.m)(Hm):()=>{},Bm=VB(Um);dm.classList.remove((0,RH.E)("menu")),dm.style.removeProperty((0,RH.N)("menu"));const Pm=mm.getBoundingClientRect().left;return Bm(),Dm(),xm&&dm.classList.add((0,RH.E)("menu")),""!==Am&&dm.style.setProperty((0,RH.N)("menu"),Am),Pm}(mm,Hm,dm)-Um.getBoundingClientRect().left-4)}px`;
              Um.style.getPropertyValue("--InGameHeaderMaxWidth") !== xm && Um.style.setProperty("--InGameHeaderMaxWidth", xm)
            };
            Hm();
            const xm = new ResizeObserver(Hm);
            xm.observe(mm), xm.observe(dm), window.addEventListener("resize", Hm);
            const Am = () => yB.map((mm => document.documentElement.style.getPropertyValue(mm))).join();
            let Dm = Am();
            const Bm = new MutationObserver((() => {
              const mm = Am();
              mm !== Dm && (Dm = mm, Hm())
            }));
            Bm.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Pm = (0, am.p)(RH.f, Hm),
              Lm = new MutationObserver((() => {
                (function(mm) {
                  if (EB().length > 0) return !0;
                  const Hm = mm.querySelector(gB.i);
                  return null !== Hm && (0, gB.p)(Hm)
                })(mm) && Hm()
              }));
            return Lm.observe(mm, {
              childList: !0,
              subtree: !0
            }), () => {
              xm.disconnect(), Bm.disconnect(), Lm.disconnect(), Pm(), window.removeEventListener("resize", Hm);
              const Um = mm.querySelector(gB.i);
              Um && (0, gB.m)(Um)
            }
          },
          Am = () => dm.querySelector(".TopRightIconsContainer"),
          Dm = Am();
        let Bm;
        if (Dm) Bm = xm(Dm);
        else {
          const mm = new MutationObserver((() => {
            const Hm = Am();
            Hm && (mm.disconnect(), Bm = xm(Hm))
          }));
          mm.observe(dm, {
            childList: !0,
            subtree: !0
          }), Bm = () => {
            mm.disconnect()
          }
        }
        return () => {
          Bm(), Um.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [Hm, mm])
    }
    var OB = Um(4140),
      fB = Um(7205),
      GB = Um(1988),
      wB = Um(2191),
      YB = Um(2202),
      iB = Um(1385),
      mP = Um(4025),
      HP = Um(1820);
    const UP = 2e4,
      dP = 6e5,
      xP = new Set;

    function AP() {
      const {
        gameEntrySource: mm,
        loadingOverlayVisible: Hm
      } = (0, sm.l)(["gameEntrySource", "loadingOverlayVisible"]), Um = (0, Om.g)("connectedGame", (mm => (0, mP.i)(mm) ? mm.lobbyName : null)), dm = (0, Om.h)("localPlayerAlive"), Dm = (0, Om.g)("players", (mm => null !== mm.localId && void 0 !== mm.byId[mm.localId])), [Bm, Pm] = (0, Am.useState)(null);
      return !Hm && dm && Dm && null !== Um && Bm !== Um && Pm(Um), (0, Am.useEffect)((() => {
        if (!(0, mP.m)(mm) || null === Bm || Bm !== Um || xP.has(Bm)) return;
        const Hm = setTimeout((() => {
          xP.add(Bm), async function(mm) {
            const Hm = await iB.userContextManager.getCurrentUserContext();
            let Um;
            try {
              Um = (await GB.d.getWorldOwnerFriendOffer(Hm)).owner
            } catch (Am) {
              return void console.warn("Couldn't ask who owns this world", Am)
            }
            if (!Um || (0, mP.q)(Um.name, Date.now())) return;
            const dm = Um;
            ! function(mm, Hm) {
              const Um = Date.now() + dP;
              let dm = Date.now(),
                xm = 0;
              const Am = () => {
                const Dm = Date.now(),
                  Bm = km.gameBridge.latest("connectedGame");
                Bm.lobbyName !== mm || Dm > Um || (null === Bm.websocketUrl ? dm = 1 / 0 : dm === 1 / 0 && !sm.d.get("loadingOverlayVisible") && km.gameBridge.latest("localPlayerAlive") && (dm = Dm + UP), xm = Dm < dm || !km.gameBridge.latest("localPlayerAlive") || sm.d.get("isUiHidden") || sm.d.get("isUiHiddenByCamera") || (0, tm.isTypingInInput)() || sm.d.get("loadingOverlayVisible") || (0, PU.o)() || (0, OB.g)() || (0, HP.n)() ? 0 : xm + 1, xm >= 2 ? Hm() : setTimeout(Am, 500))
              };
              Am()
            }(mm, (() => {
              (0, mP.h)(wB.d.getSocialState().friends, dm.name) || ((0, mP.o)(dm.name, Date.now()), YB.h.showWorldOwnerOffer(dm), (0, xm.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Bm).catch((mm => {
            console.error("Failed to offer the world's owner as a friend", mm)
          }))
        }), UP);
        return () => {
          clearTimeout(Hm)
        }
      }), [mm, Bm, Um]), null
    }
    Um(4808);
    var DP = Um(65),
      BP = Um(825),
      PP = Um(3047),
      LP = Um(43204),
      FP = Um(5206),
      hP = Um(4122),
      bP = Um(4804),
      aP = Um(7305),
      kP = Um(1943);
    const RP = "dailyDropInGameAnnounced";

    function lP(mm) {
      const Hm = BP.d.save_prompt_where_v1;
      return mm.signIn && ("hud_chip" === Hm || "exit_sheet" === Hm) && (0, PP.d)("signIn")
    }

    function IP() {
      const {
        userContext: mm
      } = (0, Ox.e)(), Hm = (0, Am.useRef)(mm);
      Hm.current = mm;
      const {
        health: Um,
        shield: dm
      } = (0, Om.h)("health");
      NP(Um), NP(dm), (0, LP.c)((() => {
        (0, hP.I)(Date.now())
      })), (0, Am.useEffect)((() => {
        let mm = 0;
        const Um = setInterval((() => {
          const Um = Date.now();
          "inGame" === sm.d.get("gameState") && km.gameBridge.latest("localPlayerAlive") && !sm.d.get("loadingOverlayVisible") && !document.hidden && (0, hP.b)(1e3);
          const dm = (0, hP.z)();
          dm >= 18e4 && (0, hP.n)() && async function(mm) {
              var Hm;
              return {
                signIn: !mm.isLoggedIn() && (0, bP.f)().length > 0 && await (0, PP.f)(),
                appDownload: null !== (0, PP.m)(),
                dailyDrop: "ready" === (null === (Hm = (0, FP.h)(mm.dailyDrop, (0, wx.L)())) || void 0 === Hm ? void 0 : Hm.kind)
              }
            }(Hm.current).then((mm => {
              (0, hP.P)(mm),
              function(mm) {
                lP(mm) || mm.dailyDrop && (0, hP.v)("daily_drop_ingame_v1")
              }(mm)
            }), (mm => {
              console.error("Couldn't read who the in-game prompts may ask", mm)
            })), mm = (0, hP.E)(Um) ? 0 : mm + 1,
            function(mm, Hm, Um) {
              var dm;
              const xm = (0, hP.y)();
              if (null === xm || (0, hP.A)()) return;
              const Am = !mm.isLoggedIn(),
                Dm = BP.d.save_prompt_where_v1;
              if (xm.signIn && Am && "hud_chip" === Dm && Hm >= 3e5 && !(0, hP.f)() && (0, hP.j)("signIn", "hud")) return void(0, hP.Q)(!0);
              if (Am && lP(xm)) return;
              if (!Um) return;
              const Bm = mm.dailyDrop;
              if (null !== Bm && xm.dailyDrop && "toast" === BP.d.daily_drop_ingame_v1 && Hm >= 18e4 && "ready" === (null === (dm = (0, FP.h)(Bm, (0, wx.L)())) || void 0 === dm ? void 0 : dm.kind) && Mm.f.getItem(RP) !== Bm.collected.length && (0, hP.q)()) return Mm.f.setItem(RP, Bm.collected.length), (0, FP.r)("daily_drop.shown", "toast"), void YB.h.showInGamePrompt("dailyDrop");
              if (Hm < 6e5) return;
              const Pm = xm.signIn && Am && (0, PP.d)("signIn");
              Pm && (0, hP.v)("save_prompt_where_v1"), Pm && "in_game" === Dm && (0, hP.j)("signIn", "in_game") ? YB.h.showInGamePrompt("signIn") : xm.appDownload && !Pm && ((0, hP.v)("app_prompt_ingame_v1"), "in_game" === BP.d.app_prompt_ingame_v1 && (0, hP.j)("appDownload", "in_game") && YB.h.showInGamePrompt("appDownload"))
            }(Hm.current, dm, mm >= 2)
        }), 1e3);
        return () => {
          clearInterval(Um)
        }
      }), []), (0, Am.useEffect)((() => (0, aP.e)()), []);
      const [xm, Dm] = (0, Am.useState)(hP.H);
      return (0, Am.useEffect)((() => (Dm((0, hP.H)()), (0, hP.L)((() => {
        Dm((0, hP.H)())
      })))), []), !xm || mm.isLoggedIn() ? null : (0, hm.jsx)(sP, {})
    }

    function NP(mm) {
      const Hm = (0, Am.useRef)(null),
        Um = !(0, FD.k)();
      (0, Am.useEffect)((() => (0, FD.r)((() => {
        Hm.current = null
      }))), []), (0, Am.useEffect)((() => {
        var dm;
        Um && null !== mm && !0 === (null === (dm = Hm.current) || void 0 === dm ? void 0 : dm.own) && mm < Hm.current.value && (0, hP.I)(Date.now()), Hm.current = null === mm ? null : {
          value: mm,
          own: Um
        }
      }), [mm, Um])
    }

    function sP() {
      const {
        t: mm
      } = (0, Km.I)(), {
        menuStack: Hm,
        isTouchScreen: Um
      } = (0, sm.l)(["menuStack", "isTouchScreen"]), dm = Hm.length > 0;
      if (dm && Um) return null;
      const xm = (0, hm.jsxs)("div", {
        className: dm ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, hm.jsxs)(Zx.h, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, hP.u)() && (0, hP.O)("prompt.accept", "hud", "signIn"), (0, bP.l)("hud")
          },
          children: [(0, hm.jsx)(Jm.d, {
            name: "shield"
          }), mm("savePrompt:chip")]
        }), (0, hm.jsx)(Zx.X, {
          className: "SaveProgressChipClose",
          ariaLabel: mm("savePrompt:close"),
          onClick: () => {
            (0, hP.O)("prompt.dismiss", "hud", "signIn"), (0, hP.Q)(!1)
          },
          children: (0, hm.jsx)(Jm.d, {
            name: "xmark"
          })
        })]
      });
      return dm ? (0, DP.createPortal)(xm, (0, kP.e)()) : xm
    }
    var pP = Um(2873);
    const MP = (0, Am.memo)((function(mm) {
        let {
          durationMs: Hm,
          endsAtMs: Um
        } = mm;
        const [, dm] = (0, Am.useReducer)((mm => mm + 1), 0), xm = null === Um ? Hm : Math.max(Um - Date.now(), 0);
        return (0, Am.useEffect)((() => {
          if (null === Um || xm <= 0) return;
          const mm = setTimeout(dm, xm - 1e3 * (Math.ceil(xm / 1e3) - 1));
          return () => {
            clearTimeout(mm)
          }
        })), (0, hm.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Em.Q)(xm)
        })
      })),
      KP = (0, Am.memo)((function() {
        const mm = (0, Om.h)("localEffects");
        return (0, hm.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(mm).map((mm => {
            let [Hm, {
              icon: Um,
              displayName: dm,
              durationMs: xm,
              endsAtMs: Am,
              level: Dm
            }] = mm;
            return (0, hm.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, hm.jsx)(pP.e, {
                icon: Um,
                className: "EffectInfoIcon"
              }), (0, hm.jsxs)("div", {
                className: Bm()("EffectInfoRightSide", {
                  Untimed: null === xm
                }),
                children: [(0, hm.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, hm.jsx)(Fm.d, {
                    text: null !== dm && void 0 !== dm ? dm : Hm,
                    className: "EffectInfoName SmallTextBold"
                  }), Dm > 1 && (0, hm.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Em.x)(Dm)
                  })]
                }), null !== xm && (0, hm.jsx)(MP, {
                  durationMs: xm,
                  endsAtMs: Am
                })]
              })]
            }, Hm)
          })), (0, hm.jsx)(Mx.b, {
            placement: "bottomLeft"
          })]
        })
      }));
    var QP = Um(3008),
      qP = Um(7644);

    function cP(mm) {
      let {
        className: Hm,
        style: Um,
        vw: dm,
        maxPx: xm,
        children: Am
      } = mm;
      console.assert("number" === typeof dm && "number" === typeof xm, "vw and maxPx passed to Text must be numbers");
      const Dm = window.innerWidth * (dm / 100) > xm ? `${xm}px` : `${dm}vw`;
      return (0, hm.jsx)("div", {
        className: Hm,
        style: {
          ...Um,
          fontSize: Dm
        },
        children: Am
      })
    }
    var vP = Um(43207);

    function XP(mm) {
      let {
        tasks: Hm,
        lastDisplayedTasks: Um
      } = mm;
      return (0, hm.jsx)(hm.Fragment, {
        children: Object.keys(Hm).map((mm => (0, hm.jsx)(tP, {
          task: Hm[mm],
          lastDisplayedAs: Um[mm]
        }, Hm[mm].text)))
      })
    }

    function tP(mm) {
      let {
        task: Hm,
        lastDisplayedAs: Um
      } = mm;
      const [dm, xm] = (0, Am.useState)(null !== Um && void 0 !== Um && Um.progress ? Um.progress / Hm.goal : 0), [Dm, Bm] = (0, Am.useState)(!1), [Pm, Lm] = (0, Am.useState)(Hm.claimed || !1);
      return (0, Am.useEffect)((() => {
        xm(Hm.progress / Hm.goal)
      }), [Hm.progress, Hm.goal]), Pm ? null : (0, hm.jsxs)("div", {
        className: "Task",
        children: [(0, hm.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, hm.jsx)(cP, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: Hm.text
          })
        }), Hm.progress < Hm.goal ? (0, hm.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== dm ? (0, hm.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * dm + "%"
            }
          }) : null, (0, hm.jsx)("div", {
            className: "TaskProgressText",
            children: `${Hm.progress}/${Hm.goal}`
          })]
        }) : (0, hm.jsx)(Zx.h, {
          className: "ClaimRewardButton",
          onClick: () => {
            Bm(!0)
          },
          children: (0, hm.jsx)(cP, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), Dm ? (0, hm.jsx)(jP, {
          task: Hm,
          close: () => {
            Hm.claimed = !0, Lm(!0), Bm(!1)
          }
        }) : null]
      })
    }

    function jP(mm) {
      let {
        task: Hm,
        close: Um
      } = mm;
      const [dm, xm] = (0, Am.useState)({}), [Dm, Bm] = (0, Am.useState)("closed");
      (0, Am.useEffect)((() => {
        let mm;
        return "animStart" === Dm && (mm = setTimeout((() => {
          Bm("animEnd")
        }), 700)), () => {
          clearTimeout(mm)
        }
      }), [Dm]), (0, vP.c)((() => {
        km.gameBridge.send("completeTask", Hm.text)
      }));
      const Pm = (0, pm.n)("currencyAmounts");
      return (0, hm.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === Dm ? "off" : "on",
        onClick: () => {
          if ("animEnd" === Dm)
            if (0 === Hm.rewards.length) Um(), km.gameBridge.send("completeTask", Hm.text);
            else {
              const mm = {
                ...zx.c.get("currencyAmounts")
              };
              for (const Hm in dm) mm[Hm] = {
                ...mm[Hm],
                amount: mm[Hm].amount + dm[Hm]
              };
              zx.c.apply({
                currencyAmounts: mm
              }), Bm("closed")
            }
          else "closed" === Dm && (xm(Hm.rewards.pop()), Bm("animStart"))
        },
        children: [(0, hm.jsx)("img", {
          className: "Chest",
          alt: "closed" !== Dm ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==Dm?"open":"closed"}.png`
        }), (0, hm.jsx)("div", {
          className: "Rewards",
          children: "closed" !== Dm ? Object.keys(dm).map((mm => {
            const Hm = null === Pm || void 0 === Pm ? void 0 : Pm[mm];
            return !Hm || Hm.hidden ? null : (0, hm.jsxs)("div", {
              className: "Reward",
              children: [(0, hm.jsx)(Jm.d, {
                name: Hm.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: Hm.iconColour
                }
              }), (0, hm.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === Dm ? 0 : dm[mm]
              })]
            }, mm)
          })) : null
        }), "animStart" === Dm ? (0, hm.jsx)(ZP, {}) : null, (0, hm.jsx)("div", {
          className: "ChestsLeft",
          children: Hm.rewards.length
        })]
      })
    }

    function ZP() {
      const [mm, Hm] = (0, Am.useState)(0);
      (0, Am.useEffect)((() => {
        Hm(1)
      }), []);
      return (0, hm.jsx)(hm.Fragment, {
        children: Array.from({
          length: 40
        }).map(((Hm, Um) => (0, hm.jsx)(Jm.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * mm * Math.cos(Um / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * mm * Math.sin(Um / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === mm ? 1 : 0
          }
        }, Um)))
      })
    }

    function CP() {
      setTimeout((() => {
        const mm = new Image,
          Hm = new Image;
        mm.src = "/textures/miscImages/Treasure Chest open.png", Hm.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    sm.d.get("requiredLibrariesLoaded") ? CP() : am.l.subscribe("requiredLibrariesLoaded", CP);
    var nP = Um(5958),
      oP = Um(1957);

    function zP(mm) {
      var Hm, Um;
      let {
        byId: dm,
        localId: xm
      } = mm;
      return null === xm ? null : null !== (Hm = null === (Um = dm[xm]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : null
    }

    function JP(mm) {
      let {
        lbStats: Hm,
        storedState: Um = {}
      } = mm;
      const {
        userContext: dm
      } = (0, Ox.e)(), xm = (0, Om.g)("players", zP), [Dm, Bm] = (0, Am.useState)(Um.selectedCat || (null === Hm || void 0 === Hm ? void 0 : Hm[0]) || null), [Pm, bm] = (0, Am.useState)(Um.selectedTimeframe || "Today"), [am, Rm] = (0, Am.useState)(null);
      (0, Am.useEffect)((() => {
        null === Dm && null !== Hm && Hm.length > 0 && Bm(Hm[0])
      }), [Hm, Dm]);
      const [lm, Im] = (0, Am.useState)(Um.seeingTop || !1), [Nm, sm] = (0, Am.useState)(!1), pm = (0, Am.useRef)(null), Mm = (0, Am.useCallback)((() => {
        null !== Dm && null !== Pm && (pm.current = {
          category: Dm.value,
          timeframe: Pm,
          seeTop: lm
        }, km.gameBridge.send("requestLeaderboard", {
          category: Dm.value,
          timeframe: Pm,
          seeTop: lm
        }), Qm(!0), tm && jm(null))
      }), [Dm, Pm, Um, lm]);
      (0, Am.useEffect)((() => {
        Mm(), Um.selectedCat = Dm, Um.selectedTimeframe = Pm, Um.seeingTop = lm
      }), [Dm, Pm, Um, lm, Mm]), (0, Am.useEffect)((() => {
        if ((null === am || void 0 === am ? void 0 : am.length) > 0)
          if (lm) lm && sm(null === qm(am));
          else {
            for (const mm of am)
              if (1 === mm.place) return void sm(!1);
            sm(!0)
          }
      }), [am, lm]), (0, Lm.e)("leaderboardResponse", (mm => {
        let {
          category: Hm,
          timeframe: Um,
          seeTop: dm,
          data: xm
        } = mm;
        const Am = pm.current;
        Hm === (null === Am || void 0 === Am ? void 0 : Am.category) && Um === Am.timeframe && dm === Am.seeTop && (Rm(xm), Qm(!1))
      }));
      const [Km, Qm] = (0, Am.useState)(!0);

      function qm(mm) {
        const Hm = zP(km.gameBridge.latest("players"));
        for (let Um = 0; Um < mm.length; Um++)
          if (mm[Um].name === Hm) return mm[Um].place;
        return null
      }
      const [cm, Xm] = (0, Am.useState)(!1), [tm, jm] = (0, Am.useState)(null);
      return (0, Am.useEffect)((() => {
        if (am && !cm) {
          const mm = qm(am);
          null !== mm && mm < (Um.lastSeenPlayerPlace || 0) && jm(Um.lastSeenPlayerPlace - mm), Xm(!0)
        }
      }), [am, Um, cm]), (0, Am.useEffect)((() => () => {
        (null === am || void 0 === am ? void 0 : am.length) > 0 && (Um.lastSeenPlayerPlace = qm(am))
      }), [am, Um]), dm.isLoggedIn() ? (0, hm.jsxs)(hm.Fragment, {
        children: [(0, hm.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, hm.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, hm.jsx)(nP.d, {
              options: Hm,
              value: Dm,
              onChange: mm => {
                Bm(mm)
              }
            })
          }), (0, hm.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, hm.jsx)(nP.d, {
              options: Em.vc,
              value: Pm,
              onChange: mm => {
                bm(mm.label)
              }
            })
          }), Nm ? (0, hm.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              Im(!lm)
            },
            children: lm ? "See Yourself" : "See Top"
          }) : null]
        }), (0, hm.jsx)("div", {
          className: "LBTableWrapper",
          children: Km ? (0, hm.jsx)("div", {
            className: "LoaderContainer",
            children: (0, hm.jsx)(oP.e, {})
          }) : null === tm ? (0, hm.jsxs)("table", {
            className: "LBTable",
            children: [(0, hm.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, hm.jsxs)("tr", {
                children: [(0, hm.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, hm.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, hm.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: Dm.label.toUpperCase()
                })]
              })
            }), (0, hm.jsx)("tbody", {
              children: am.map((mm => (0, hm.jsxs)("tr", {
                className: "LBTableTR " + (mm.name === xm ? "LBTableTRYou" : ""),
                children: [(0, hm.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${mm.place}`
                }), (0, hm.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, hm.jsx)(Fm.d, {
                    text: [{
                      entityName: mm.name
                    }]
                  })
                }), (0, hm.jsx)("td", {
                  className: "LBTableTD",
                  children: mm.stat
                })]
              }, mm.place)))
            })]
          }) : (0, hm.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              jm(null)
            },
            children: (0, hm.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, hm.jsx)("div", {
                className: "TriangleUp"
              }), (0, hm.jsx)("div", {
                className: "LBIncreaseText",
                children: `${tm} Place${tm>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, hm.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, hm.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, hm.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var uP = Um(5113);
    const TP = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        onClose: Um
      } = mm;
      (0, Xm.d)();
      const dm = (0, pm.n)("_tasks"),
        xm = (0, pm.n)("_availableLeaderboards"),
        [Dm, Bm] = (0, Am.useState)({});
      dm && Object.keys(dm).length > 0 && 0 === Object.keys(Dm).length && Bm(dm);
      const [Pm] = (0, Am.useState)({
        tasks: {},
        leaderboard: {}
      }), Lm = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!dm && Object.keys(dm).length > 0,
          content: (0, hm.jsx)(XP, {
            tasks: dm,
            lastDisplayedTasks: Dm
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === xm || void 0 === xm ? void 0 : xm.length) > 0,
          content: (0, hm.jsx)(JP, {
            lbStats: xm,
            storedState: Pm.leaderboard
          })
        }
      };

      function Fm() {
        for (const mm in Lm)
          if (Lm[mm].getIsDefined()) return mm;
        return null
      }
      const [bm, am] = (0, Am.useState)(Fm());

      function km() {
        Bm({
          ...dm
        }), Um()
      }(0, Am.useEffect)((() => {
        bm || am(Fm())
      }), [Fm()]), (0, qP.e)(!0, bm && Hm), (0, Am.useEffect)((() => {
        Hm && !bm && (console.log("CLOSE"), km())
      }), [Hm, bm]);
      const [Rm, lm] = (0, Am.useState)(!1);
      return (0, Am.useEffect)((() => {
        Hm && bm && !Rm && lm(!0)
      }), [Hm, Rm, bm]), (0, Am.useEffect)((() => {
        !Rm && dm && "tasks" !== bm && am("tasks")
      }), [Rm, dm, bm]), (0, hm.jsx)(hm.Fragment, {
        children: bm ? (0, hm.jsx)(nx.b, {
          className: "RetentionFeaturesWrapper",
          show: Hm,
          children: (0, hm.jsxs)(vx.d, {
            close: km,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, hm.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, hm.jsx)(SP, {}), (0, hm.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, hm.jsx)(eP, {
                  setCategory: am,
                  menuCategories: Lm,
                  selectedCat: bm
                }), (0, hm.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Lm[bm].content
                })]
              })]
            }), (0, hm.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: DU.featureFlags.useDiscord && (0, hm.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, hm.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, hm.jsx)(rP, {
                    tasks: dm
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function eP(mm) {
      let {
        selectedCat: Hm,
        setCategory: Um,
        menuCategories: dm
      } = mm;
      return (0, hm.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(dm).map((mm => dm[mm].getIsDefined() ? (0, hm.jsx)(tx.d, {
          level: 2,
          className: "MenuHeaderCategory " + (mm === Hm ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            Um(mm)
          },
          children: dm[mm].Title
        }, mm) : null))
      })
    }

    function SP() {
      const mm = (0, pm.n)("currencyAmounts");
      return (0, hm.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== mm && void 0 !== mm ? mm : {}).map((Hm => {
          const Um = mm[Hm];
          return Um.hidden ? null : (0, hm.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, hm.jsx)(Jm.d, {
              name: Um.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Um.iconColour
              }
            }), (0, hm.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Um.amount
            })]
          }, Hm)
        }))
      })
    }

    function rP(mm) {
      let {
        tasks: Hm
      } = mm;
      return (0, hm.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Mm.f.setItem("DiscordPressed", !0), km.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, uP.d)("discord_visit"), "joinDiscord" in Hm && am.l.Oh("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, hm.jsx)(Jm.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, hm.jsx)(QP.b, {})]
      })
    }
    var gP = Um(39895),
      yP = Um(8729),
      EP = Um(454),
      VP = Um(1497),
      WP = Um(1822),
      OP = Um(3994),
      fP = Um(3206),
      GP = Um(3308),
      wP = Um(2770),
      YP = Um(1526),
      iP = Um(43211),
      mL = Um(43216),
      HL = Um(43220);

    function UL() {
      return (0, hm.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((mm, Hm) => (0, hm.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, hm.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, hm.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, hm.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, hm.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, hm.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, Hm)))
      })
    }
    var dL = Um(43222),
      xL = Um(43227),
      AL = Um(3402);

    function DL(mm) {
      let {
        playersHere: Hm,
        exclude: Um,
        ZC: dm
      } = mm;
      const {
        t: xm
      } = (0, Km.I)(), Dm = (0, AL.k)(AL.g), [Bm, Pm] = (0, Am.useState)([]), Lm = [], Fm = (mm, Hm) => {
        const dm = [...Um, ...Lm.map((mm => mm.player.name))];
        Lm.length < 3 && !(0, mL.k)(dm, mm.name) && Lm.push({
          player: mm,
          status: Hm
        })
      };
      for (const Am of Hm) Fm((0, xL.f)(Am.name, Am.cosmetics, Am.ranks), xm("worldSocial:inThisWorld"));
      if ("loaded" === Dm.state.status)
        for (const Am of Dm.state.recentPlayers) Am.preview.name && !Am.preview.isError && Fm({
          ...Am.preview,
          location: {
            status: "offline"
          }
        }, xm("worldSocial:playedWithYou"));
      const bm = mm => {
        Pm((Hm => [...Hm, mm])), dm(mm).finally((() => {
          Pm((Hm => Hm.filter((Hm => Hm !== mm))))
        }))
      };
      return (0, hm.jsx)(hm.Fragment, {
        children: Lm.map(((mm, Hm) => {
          let {
            player: Um,
            status: dm
          } = mm;
          return (0, hm.jsx)(xL.c, {
            zIndex: Lm.length - Hm,
            player: Um,
            status: dm,
            onSendFriendRequest: () => {
              bm(Um.name)
            },
            actions: (0, hm.jsx)(WP.d, {
              tooltipInner: (0, hm.jsx)(hm.Fragment, {
                children: xm("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, hm.jsx)(Zx.d, {
                className: "FriendRequestButton",
                disabled: Bm.includes(Um.name),
                ariaLabel: `${xm("recentPlayers:addFriend")} ${Um.name}`,
                onClick: () => {
                  bm(Um.name)
                },
                children: (0, hm.jsx)(Jm.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Um.name}`)
        }))
      })
    }
    var BL = Um(43240),
      PL = Um(3224),
      LL = Um(780),
      FL = Um(7735);
    const hL = ["auto", "auto_existing"];

    function bL(mm) {
      return hL.includes(mm)
    }

    function aL(mm, Hm) {
      const Um = (0, LL.gb)(mm);
      return null !== Hm && (0, LL.gb)(Hm) === Um || (0, FL.e)().some((mm => (0, LL.gb)(mm.name) === Um))
    }
    const kL = new Set;

    function RL(mm) {
      return `worldSocialSeen:${mm}`
    }

    function lL(mm) {
      return !mm || kL.has(mm) || !0 === Mm.f.getItem(RL(mm))
    }

    function IL(mm) {
      mm && !kL.has(mm) && (kL.add(mm), Mm.f.setItem(RL(mm), !0))
    }
    var NL = Um(4983),
      sL = Um(4989);

    function pL(mm) {
      let {
        show: Hm,
        onClose: Um,
        opener: dm
      } = mm;
      const {
        lobbyName: Dm,
        shownLobbyName: Bm
      } = (0, Om.h)("connectedGame");
      return (0, Am.useEffect)((() => {
        Hm && (0, xm.reportAnalyticsClick)({
          id: "world_social.open",
          value: dm
        })
      }), [Hm]), (0, hm.jsx)(vx.d, {
        show: Hm && null !== Dm,
        close: Um,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== dm,
        children: Hm && null !== Dm && (0, hm.jsx)(ML, {
          lobbyName: Dm,
          worldCode: null !== Bm && void 0 !== Bm ? Bm : Dm,
          onClose: Um
        }, Dm)
      })
    }

    function ML(mm) {
      var Hm;
      let {
        lobbyName: Um,
        worldCode: dm,
        onClose: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Km.I)(), Pm = (0, Am.useRef)(null), {
        settings: Lm,
        unconfirmed: Fm,
        loading: bm,
        change: am,
        retry: km
      } = (0, iP.i)(Um), Rm = (0, wB.l)(), lm = (0, Om.h)("players"), Im = (0, Om.h)("hiddenPlayerNames"), [Nm, sm] = (0, Am.useState)([]), [pm, Mm] = (0, Am.useState)([]), [Qm, qm] = (0, Am.useState)(!1), cm = (0, NL.e)(), Xm = (0, Am.useMemo)((() => {
        var mm, Hm;
        const Um = null === lm.localId ? null : null !== (mm = null === (Hm = lm.byId[lm.localId]) || void 0 === Hm ? void 0 : Hm.name) && void 0 !== mm ? mm : null;
        return lm.ids.flatMap((mm => {
          const Hm = lm.byId[mm];
          return null !== Hm && void 0 !== Hm && Hm.name && Hm.name !== Um ? [{
            name: Hm.name,
            cosmetics: Hm.cosmetics,
            ranks: Hm.ranks
          }] : []
        }))
      }), [lm]), tm = (0, Am.useMemo)((() => (0, mL.j)(Rm.friends, Um, Xm.map((mm => mm.name)))), [Rm.friends, Um, Xm]), jm = DU.featureFlags.canSeeRealPlayerNames ? Xm.filter((mm => null === (0, YP.d)(mm.name, Im))) : [], Zm = null !== Lm && void 0 !== Lm && Lm.canManage ? Lm : null, Cm = null !== Zm, nm = null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.visibility) && void 0 !== Hm ? Hm : null, om = "whitelist" === (null === Zm || void 0 === Zm ? void 0 : Zm.visibility), zm = "private" === nm || "whitelist" === nm && !Cm, {
        userContext: um
      } = (0, Ox.e)();
      (0, Am.useEffect)((() => {
        Cm && aL(Um, um.getPersonalWorldLobbyName()) && IL(um.whamm)
      }), [Cm, Um, um]);
      const Tm = zm ? Bm("whitelist" === nm ? "socialBar:inviteWorldManagersOnly" : Cm ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        em = null === Tm;
      (0, Am.useEffect)((() => zm ? void 0 : YB.h.quietFriendAdded()), [zm]), (0, Am.useEffect)((() => YB.h.quietFriendRequests()), []);
      const Sm = (0, Am.useRef)(!1);
      (0, Am.useEffect)((() => {
        const mm = Pm.current,
          Hm = !Sm.current;
        Sm.current = !0;
        const Um = null === document.activeElement || document.activeElement === document.body;
        null !== mm && void 0 !== mm && mm.contains(document.activeElement) || !Hm && !Um || (0, vU.f)() || null === mm || void 0 === mm || mm.focus({
          preventScroll: !0
        })
      }), [em]), (0, Am.useEffect)((() => {
        const mm = mm => {
          "Escape" !== mm.key || null !== document.activeElement && document.activeElement !== document.body || Dm()
        };
        return document.addEventListener("keydown", mm), () => {
          document.removeEventListener("keydown", mm)
        }
      }), [Dm]);
      const rm = Rm.loading && 0 === Rm.friends.length,
        gm = Rm.friends.flatMap((mm => mm.name ? [mm.name] : [])),
        ym = Nm.filter((mm => !(0, mL.k)(gm, mm))),
        Em = tm.length + 3,
        Vm = ym.length + Em,
        Wm = Qm ? Rm.requests : Rm.requests.slice(0, 1),
        fm = async function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Um of (0, mL.n)(mm, yP.C)) {
            if (!await am({
                whitelistAdd: Um
              }, (mm => (0, mL.t)(mm, Um, !0)), {
                quiet: Hm
              })) return !1
          }
          return !0
        }, Gm = mm => {
          if (om && Zm) return {
            on: (0, mL.k)(Zm.whitelist, mm),
            onChange: Hm => {
              (0, xm.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: Hm ? "on" : "off"
              }), am(Hm ? {
                whitelistAdd: [mm]
              } : {
                whitelistRemove: mm
              }, (Um => (0, mL.t)(Um, [mm], Hm)))
            }
          }
        }, wm = async (mm, Hm) => {
          (0, xm.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: Hm
          });
          const Um = await (0, GP.i)(mm, "world_social");
          return (0, GP.d)(Um, mm, {
            announceSent: !1
          }), "failed" !== Um.kind && ("sent" === Um.kind && sm((Hm => (0, mL.k)(Hm, mm) ? Hm : [...Hm, mm])), om && await fm([mm]), !0)
        };
      return (0, hm.jsxs)(tx.d, {
        level: 3,
        surface: "panel",
        ref: Pm,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: mm => {
          mm.target === mm.currentTarget && " " === mm.key && mm.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, hm.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, hm.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Bm("worldSocial:title")
          }), (0, hm.jsx)(Zx.f, {
            className: "WorldSocialClose",
            onClick: Dm
          })]
        }), (0, hm.jsx)(HL.c, {
          worldCode: dm,
          message: Tm,
          discordInvite: (0, ex.isDiscordClient)(),
          pending: Fm
        }), null === Lm && !bm && (0, hm.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: km,
          children: Bm("worldSocial:loadFailed")
        }), Cm && null !== nm && (0, hm.jsx)(dL.d, {
          visibility: nm,
          onPick: mm => {
            (async mm => {
              if (mm === nm) return;
              (0, xm.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: mm
              });
              const Hm = [...PL.f.getRecentlyInvited(Um), ...pm],
                dm = "whitelist" === mm && Lm ? (0, mL.i)(tm, Hm, Lm.whitelist) : [];
              await am({
                setVisibility: mm
              }, (Hm => ({
                ...Hm,
                visibility: mm
              }))) && await fm(dm)
            })(mm)
          }
        }), Rm.requests.length > 0 && (0, hm.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, hm.jsx)(OP.f, {
            label: (0, hm.jsxs)(hm.Fragment, {
              children: [(0, hm.jsx)(Jm.d, {
                name: wP.f
              }), " ", Bm("socialBar:requests")]
            }),
            meta: (0, hm.jsxs)(hm.Fragment, {
              children: [Rm.requests.length, Rm.requests.length === VP.p && (0, hm.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: Bm("socialBar:limitReached")
              }), !Qm && Rm.requests.length > 1 && (0, hm.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  qm(!0)
                },
                children: Bm("worldSocial:moreRequests", {
                  count: Rm.requests.length - 1
                })
              })]
            })
          }), (0, hm.jsx)("div", {
            className: "PlayerRows",
            children: Wm.map(((mm, Hm) => (0, hm.jsx)(xL.c, {
              zIndex: Wm.length - Hm,
              player: mm,
              actions: (0, hm.jsxs)(hm.Fragment, {
                children: [(0, hm.jsx)(WP.d, {
                  tooltipInner: (0, hm.jsx)(hm.Fragment, {
                    children: Bm("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, hm.jsx)(Zx.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Bm("general:accept")} ${mm.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, GP.e)(mm.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, hm.jsx)(Jm.d, {
                      name: "check"
                    })
                  })
                }), (0, hm.jsx)(WP.d, {
                  tooltipInner: (0, hm.jsx)(hm.Fragment, {
                    children: Bm("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, hm.jsx)(Zx.e, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Bm("general:decline")} ${mm.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, GP.e)(mm.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, hm.jsx)(Jm.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${mm.name}`)))
          })]
        }), (0, hm.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, hm.jsx)(OP.f, {
            label: (0, hm.jsxs)(hm.Fragment, {
              children: [(0, hm.jsx)(Jm.d, {
                name: wP.d
              }), " ", Bm("socialBar:friends")]
            }),
            meta: Rm.loaded && !zm ? Rm.friends.length : void 0
          }), (0, hm.jsx)(BL.b, {
            label: Bm("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: Bm("worldSocial:addFriendPlaceholder"),
            onSubmit: async mm => await wm(mm, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), rm && (0, hm.jsx)(UL, {}), !rm && (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsxs)("div", {
              className: "PlayerRows",
              children: [ym.map(((mm, Hm) => (0, hm.jsx)(xL.c, {
                zIndex: Vm - Hm,
                player: (0, xL.f)(mm, null),
                status: Bm("worldSocial:requestSent"),
                Rb: Gm(mm)
              }, `request:${mm}`))), !zm && tm.map(((mm, Hm) => (0, hm.jsx)(xL.b, {
                zIndex: Em - Hm,
                row: mm,
                Rb: Gm(mm.friend.name),
                canInvite: (0, mL.e)(Lm) && "here" !== mm.place,
                pending: Fm,
                invited: pm.includes(mm.friend.name),
                onInvite: () => {
                  (async mm => {
                    (0, xm.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const Hm = () => {
                      Mm((Hm => Hm.filter((Hm => Hm !== mm))))
                    };
                    Mm((Hm => [...Hm, mm]));
                    const dm = (0, mL.p)(Lm, mm);
                    if ("none" !== dm) {
                      const Um = fm([mm], "quiet" === dm);
                      if ("required" === dm && !await Um) return void Hm()
                    }
                    await (0, fP.n)(mm, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (PL.f.record(Um, mm), setTimeout(Hm, EP.C)) : Hm()
                  })(mm.friend.name)
                }
              }, mm.friend.name))), Rm.loaded && 0 === Rm.friends.length && (0, hm.jsx)(DL, {
                playersHere: jm,
                exclude: Nm,
                ZC: mm => wm(mm, "suggestion")
              })]
            }), om && Rm.loaded && 0 === Rm.friends.length && 0 === ym.length && (0, hm.jsx)("div", {
              className: "WorldSocialEmpty",
              children: Bm("worldSocial:whitelistNoFriends")
            })]
          })]
        }), cm && (0, hm.jsxs)(Zx.X, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, sL.f)({
              page: "players",
              source: "invite_popup"
            }), Dm()
          },
          children: [(0, hm.jsx)(Jm.d, {
            name: "users-gear"
          }), " ", Bm("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var KL = Um(5012);

    function QL(mm) {
      let {
        show: Hm,
        onClose: Um,
        option: dm
      } = mm;
      const xm = (0, Om.g)("connectedGame", (mm => (0, KL.c)(mm) ? mm.lobbyName : null));
      return function(mm) {
        const {
          gameEntrySource: Hm,
          loadingOverlayVisible: Um
        } = (0, sm.l)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: dm
        } = (0, Ox.e)(), xm = (0, Om.h)("localPlayerAlive"), Dm = (0, Om.g)("players", (mm => null !== mm.localId && void 0 !== mm.byId[mm.localId])), Bm = (0, lm.j)(), Pm = (0, Am.useRef)(null), Lm = (0, Am.useRef)(null), Fm = "worldCreation" === Hm, hm = dm.whamm, bm = dm.getPersonalWorldLobbyName();
        (0, Am.useEffect)((() => {
          var Hm;
          null !== mm && (null === (Hm = Lm.current) || void 0 === Hm ? void 0 : Hm.lobbyName) !== mm && null !== XL(mm, Fm, hm, bm) && (Lm.current = (0, iP.f)(mm))
        }), [Fm, mm, hm, bm]), (0, Am.useEffect)((() => {
          if (null !== mm && (!Um && xm && Dm)) return Bm.whenShown((() => {
            var Hm;
            const Um = Pm.current === mm ? null : XL(mm, Fm, hm, bm);
            if (null === Um) return;
            const dm = (null === (Hm = Lm.current) || void 0 === Hm ? void 0 : Hm.lobbyName) === mm ? Lm.current : (0, iP.f)(mm);
            Lm.current = null, Pm.current = mm,
              function(mm, Hm, Um, dm) {
                const {
                  lobbyName: xm
                } = mm, Am = () => {
                  ! function(mm, Hm) {
                    if (!nL()) return void Hm(!0);
                    const Um = performance.now() + ZL;
                    let dm = 0;
                    const xm = () => {
                      dm = nL() ? 0 : dm + 1, dm >= 2 ? Hm(!0) : !CL(mm) || performance.now() > Um ? Hm(!1) : setTimeout(xm, jL)
                    };
                    setTimeout(xm, jL)
                  }(xm, (Am => {
                    var Dm;
                    dm();
                    const Bm = "auto_existing" === Hm && lL(Um);
                    Am && CL(xm) && !cL(xm) && !Bm && (tL(mm) ? vL(xm) : (vL(xm), IL(Um), (0, iP.b)(mm), FH.d.toggleDialog("inviteLink", Hm), "inviteLink" !== (null === (Dm = FH.d.topDialog()) || void 0 === Dm ? void 0 : Dm.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === Hm && !tL(mm)) return void Am();
                mm.response.then((mm => {
                  if (!("error" in mm)) return mm.settings.canManage ? void Am() : (vL(xm), void dm());
                  dm()
                }))
              }(dm, Um, hm, (() => {
                Pm.current === mm && (Pm.current = null)
              }))
          }))
        }), [Bm, Fm, Um, mm, xm, Dm, hm, bm])
      }(xm), (0, Am.useEffect)((() => {
        Hm && null !== xm && vL(xm)
      }), [Hm, xm]), null !== xm ? (0, hm.jsx)(pL, {
        show: Hm,
        onClose: Um,
        opener: bL(dm) ? dm : "icon"
      }) : (0, hm.jsx)(gP.e, {
        show: Hm,
        onClose: Um
      })
    }
    const qL = new Set;

    function cL(mm) {
      return qL.has(mm) || !!Mm.i.getItem(`worldSocialShown:${mm}`)
    }

    function vL(mm) {
      qL.add(mm), Mm.i.setItem(`worldSocialShown:${mm}`, !0)
    }

    function XL(mm, Hm, Um, dm) {
      return cL(mm) ? null : function(mm) {
        let {
          justMade: Hm,
          playerId: Um,
          lobbyName: dm,
          personalWorld: xm
        } = mm;
        return Hm ? "auto" : !lL(Um) && aL(dm, xm) ? "auto_existing" : null
      }({
        justMade: Hm,
        playerId: Um,
        lobbyName: mm,
        personalWorld: dm
      })
    }

    function tL(mm) {
      let {
        answer: Hm
      } = mm;
      return null !== Hm && "settings" in Hm && !Hm.settings.canManage
    }
    const jL = 500,
      ZL = 3e4;

    function CL(mm) {
      return "inGame" === sm.d.get("gameState") && km.gameBridge.latest("connectedGame").lobbyName === mm
    }

    function nL() {
      return (0, vU.f)() || sm.d.get("loadingOverlayVisible") || (0, PU.o)()
    }
    var oL = Um(42467),
      zL = Um(6750),
      JL = Um(2672),
      uL = Um(6745);

    function TL(mm, Hm, Um) {
      return uL.e.overridesTexture(mm) ? uL.e.getTexture(mm, Hm).url : Um
    }
    var eL = Um(14853);
    const SL = (mm, Hm) => {
        (0, Am.useEffect)((() => {
          setTimeout((() => {
            mm && mm.current && mm.current.focus()
          }), 1)
        }), [Hm])
      },
      rL = (0, Am.memo)((function(mm) {
        let {
          isInputActive: Hm,
          onClose: Um,
          onChange: dm,
          textAreaRef: xm,
          fontSize: Am,
          lineHeight: Dm,
          currText: Bm
        } = mm;
        return (0, hm.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, hm.jsx)("img", {
            src: TL("board_full", zL.e.BLOCK, eL),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, hm.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Bm,
            ref: xm,
            style: {
              fontSize: `${Am}rem`,
              lineHeight: `${Dm}rem`
            },
            onKeyDown: mm => {
              "Escape" !== mm.key && (mm.stopPropagation(), "Tab" === mm.key && function(mm) {
                mm.preventDefault();
                const Hm = mm.target,
                  {
                    value: Um
                  } = Hm;
                let dm = Hm.selectionStart,
                  xm = Hm.selectionEnd,
                  Am = Um.slice(dm, xm);
                if (!Am.includes("\n") && !mm.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; dm > 0 && "\n" !== Um[dm - 1];) dm--;
                const Dm = "\n" === Um[xm - 1];
                Dm && xm--;
                Am = Um.slice(dm, xm);
                const Bm = Am.split("\n").map((Hm => mm.shiftKey ? Hm.replace(/^\t/, "") : "\t" + Hm)).join("\n");
                if (mm.shiftKey && Um.slice(dm, xm) === Bm) return;
                let {
                  selectionStart: Pm
                } = Hm;
                Hm.setSelectionRange(dm, xm), Pm > dm && (!mm.shiftKey || "\t" === Am[0]) && (Pm += mm.shiftKey ? -1 : 1);
                xm = dm + Bm.length + (Dm ? 1 : 0), document.execCommand("insertText", !1, Bm), Hm.setSelectionRange(Pm, xm)
              }(mm), (0, JL.w)(mm.code) && Um())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: dm
          })]
        })
      }));

    function gL(mm) {
      return 1.3 * mm
    }

    function yL(mm, Hm, Um) {
      return Um ? (0, oL.q)(mm, Hm, Um.width, Um.height) : (0, oL.k)(mm, Hm)
    }
    const EL = (0, Am.memo)((function(mm) {
        var Hm, Um, dm;
        let {
          show: xm,
          onOpen: Dm,
          onClose: Bm
        } = mm;
        const [Pm, Lm] = (0, Am.useState)(null), Fm = (0, Am.useRef)(null), bm = mm => {
          Fm.current = mm, Lm(mm)
        }, am = (0, Am.useCallback)((() => {
          const mm = Fm.current;
          Fm.current = null, mm && function(mm) {
            let {
              pos: Hm,
              noticeboardSpan: Um,
              text: dm,
              textSize: xm,
              openedWith: Am
            } = mm;
            Um && dm === Am.text && xm === Am.textSize || km.gameBridge.send("writeOnBoard", {
              pos: Hm,
              text: dm,
              GP: (0, oL.u)(Am.text),
              textSize: xm
            })
          }(mm)
        }), []);
        (0, Am.useLayoutEffect)((() => xm ? am : void 0), [xm, am]), (0, Om.b)("boardEditRequested", (mm => {
          var Hm, Um;
          if (!DU.featureFlags.canSeePlayerWrittenText) return;
          if (xm) return void Bm();
          if (null === mm) return;
          const {
            pos: dm,
            noticeboardSpan: Am,
            text: Pm
          } = mm, Lm = null !== (Hm = null !== (Um = mm.textSize) && void 0 !== Um ? Um : Mm.f.getItem("lastBoardTextSize")) && void 0 !== Hm ? Hm : 0;
          bm({
            pos: dm,
            noticeboardSpan: Am,
            text: Pm,
            typed: Pm,
            textSize: Lm,
            openedWith: {
              text: Pm,
              textSize: Lm
            }
          }), Mm.f.setItem("lastBoardTextSize", Lm), Dm()
        }));
        const Rm = (0, Am.useRef)(null);
        SL(Rm, xm), (0, LU.q)(Rm, {
          kind: "sign",
          submit: Bm
        });
        const lm = (0, Am.useRef)(null);
        (0, Am.useLayoutEffect)((() => {
          if (xm) return (0, sU.d)((mm => {
            var Hm;
            let {
              top: Um
            } = mm;
            null === (Hm = lm.current) || void 0 === Hm || Hm.style.setProperty("--visible-top", `${Um}px`)
          }))
        }), [xm]), (0, jU.c)("WriteOnBoardOpen", xm);
        const Im = null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.textSize) && void 0 !== Hm ? Hm : 0,
          Nm = function(mm, Hm) {
            const Um = oL.c[mm];
            if (!Hm) return Um.uiFontSize;
            const {
              numLines: dm,
              charsPerLine: xm
            } = (0, oL.w)(Hm.width, Hm.height, mm);
            return Um.uiFontSize * Math.min(Um.charsPerLine / xm, Um.numLines / dm)
          }(Im, null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.noticeboardSpan) && void 0 !== Um ? Um : null),
          sm = gL(Nm);
        return (0, hm.jsxs)(vx.d, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: Bm,
          escDoesExit: !0,
          show: xm,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, hm.jsx)(rL, {
            isInputActive: () => xm,
            onClose: Bm,
            onChange: mm => {
              const Hm = yL(mm.target.value, Im, Pm.noticeboardSpan);
              Hm !== Pm.text && bm({
                ...Pm,
                text: Hm,
                typed: Hm
              })
            },
            textAreaRef: Rm,
            fontSize: Nm,
            lineHeight: sm,
            currText: null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.text) && void 0 !== dm ? dm : ""
          }), (0, hm.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: lm,
            onMouseDown: mm => {
              mm.preventDefault()
            },
            children: [(0, hm.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, hm.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((mm, Hm) => (0, hm.jsx)(Zx.d, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var mm;
                  mm = Hm, bm({
                    ...Pm,
                    textSize: mm,
                    text: yL(Pm.typed, mm, Pm.noticeboardSpan)
                  }), Mm.f.setItem("lastBoardTextSize", mm)
                },
                disabled: Im === Hm,
                children: mm
              }, mm)))
            })]
          })]
        })
      })),
      VL = (0, Am.memo)((function(mm) {
        let {
          show: Hm,
          onOpen: Um,
          onClose: dm
        } = mm;
        const [xm, Dm] = (0, Am.useState)(""), Bm = () => {
          dm(), km.gameBridge.send("writeNameTag", xm)
        };
        (0, Lm.e)("EditNameTag", (mm => {
          DU.featureFlags.canSeePlayerWrittenText && null !== mm && (Dm(mm), Um())
        }));
        const Pm = (0, Am.useRef)(null);
        SL(Pm, Hm), (0, LU.q)(Pm, {
          kind: "nameTag",
          submit: Bm
        });
        const Fm = oL.H.nameTag.uiFontSize,
          bm = gL(Fm);
        return (0, hm.jsxs)(vx.d, {
          className: "WriteOnBoardBg",
          close: Bm,
          escDoesExit: !0,
          show: Hm,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, hm.jsx)("div", {
            className: "NameTagTrim",
            children: (0, hm.jsx)(rL, {
              isInputActive: () => Hm,
              onClose: Bm,
              onChange: mm => {
                const Hm = mm.target.value.replaceAll("\n", "");
                Dm((0, oL.r)(Hm, "nameTag"))
              },
              textAreaRef: Pm,
              fontSize: Fm,
              lineHeight: bm,
              currText: xm
            })
          }), (0, hm.jsx)(Zx.d, {
            onClick: Bm,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var WL = Um(793),
      OL = Um(22938);

    function fL(mm, Hm, Um, dm, xm) {
      const Am = (0, WL.Y)(mm);
      return Am[Hm] = Um, {
        pages: Am,
        title: dm,
        published: xm
      }
    }
    class GL {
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
        const Hm = this.sentAt + 600 - Date.now();
        Hm <= 0 ? this.sendIfChanged(mm) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), Hm))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(mm) {
        this.clearTimer();
        const Hm = JSON.stringify(mm);
        this.opening || Hm === this.sentKey || (this.sentKey = Hm, this.sentSinceOpen = !0, this.sentAt = Date.now(), km.gameBridge.send("writeBook", mm))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const wL = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        onOpen: Um,
        onClose: dm
      } = mm;
      const [xm, Dm] = (0, Am.useState)(""), [Bm, Pm] = (0, Am.useState)(0), [Fm, bm] = (0, Am.useState)(!1), [am, km] = (0, Am.useState)((0, WL.Y)([])), [Rm, lm] = (0, Am.useState)("Title"), [Im, Nm] = (0, Am.useState)(!0), sm = () => fL(am, Bm, xm, Rm, !Im), pm = (0, Am.useRef)(sm), [Mm] = (0, Am.useState)((() => new GL((() => pm.current()))));
      (0, Am.useLayoutEffect)((() => {
        pm.current = sm, Mm.rendered()
      })), (0, Am.useEffect)((() => {
        if (!Hm) return;
        const mm = () => {
            "hidden" === document.visibilityState && Mm.saveNow()
          },
          Um = () => {
            Mm.saveNow()
          };
        return document.addEventListener("visibilitychange", mm), window.addEventListener("pagehide", Um), () => {
          document.removeEventListener("visibilitychange", mm), window.removeEventListener("pagehide", Um), Mm.saveNow()
        }
      }), [Hm, Mm]);
      (0, Lm.e)("gameConnectionResumed", (() => {
        Mm.resumed()
      })), (0, Lm.e)("EditBook", (mm => {
        let {
          pages: Hm,
          title: dm,
          isPublished: xm
        } = mm;
        var Am, Bm;
        DU.featureFlags.canSeePlayerWrittenText && (null !== Hm ? (Mm.opened(fL(Hm, 0, null !== (Am = Hm[0]) && void 0 !== Am ? Am : "", dm, xm)), km(Hm), Dm(null !== (Bm = Hm[0]) && void 0 !== Bm ? Bm : ""), lm(dm), Pm(0), bm(!1), Nm(!xm), Um()) : km((0, WL.Y)([])))
      }));
      const Km = (0, Am.useRef)(null),
        Qm = (0, Am.useRef)(null);
      SL(Km, Hm), (0, LU.q)(Km, {
        kind: "book"
      }), (0, LU.q)(Qm, {
        kind: "hB"
      });
      const qm = oL.H.book.uiFontSize,
        cm = gL(qm),
        Xm = mm => {
          Fm && (am[Bm] = xm, bm(!1)), Dm(am[mm]), Pm(mm)
        };
      return (0, hm.jsxs)(vx.d, {
        className: "WriteOnBoardBg",
        close: () => {
          Mm.saveNow(), dm()
        },
        escDoesExit: !0,
        show: Hm,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, hm.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, hm.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Rm,
            ref: Qm,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${cm}rem`
            },
            onKeyDown: mm => {
              Im && mm.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: mm => {
              let Hm = mm.target.value;
              Hm = (0, oL.r)(Hm, "hB"), lm(Hm)
            },
            readOnly: !Im
          }), (0, hm.jsx)("img", {
            src: TL("book_page", zL.e.ITEM, OL),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, hm.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, hm.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: xm,
              ref: Km,
              style: {
                fontSize: `${qm}rem`,
                lineHeight: `${cm}rem`
              },
              onKeyDown: mm => {
                Im && mm.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: mm => {
                const Hm = mm.target.value;
                Dm((0, oL.r)(Hm, "book")), bm(!0)
              },
              readOnly: !Im
            })
          })]
        }), (0, hm.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, hm.jsx)(Zx.d, {
            disabled: 0 === Bm,
            onClick: () => {
              Xm(Bm - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, hm.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, hm.jsx)(Zx.d, {
            disabled: 9 === Bm,
            onClick: () => {
              Xm(Bm + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, hm.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, hm.jsx)(Zx.d, {
            onClick: () => {
              Nm(!Im), Mm.save({
                ...sm(),
                published: Im
              })
            },
            className: "BookNavButton",
            children: Im ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var YL = Um(5002),
      iL = Um(13542);

    function mF(mm) {
      let {
        show: Hm,
        buttons: Um
      } = mm;
      const {
        t: dm
      } = (0, Km.I)(), xm = (0, Am.useRef)(null);
      return (0, Am.useEffect)((() => {
        var mm, Um;
        const dm = Hm ? (0, YL.E)() : null;
        if (!dm || !(0, wm.n)()) return;
        const Am = (0, YL.m)().findIndex((mm => mm.id === dm));
        (0, iL.m)(null !== (mm = null === (Um = xm.current) || void 0 === Um ? void 0 : Um.children[Am]) && void 0 !== mm ? mm : null)
      }), [Hm]), 0 === Um.length ? null : (0, hm.jsx)("div", {
        ref: xm,
        className: "ClientGameInventoryButtons",
        onPointerDown: mm => {
          mm.stopPropagation()
        },
        onPointerUp: mm => {
          mm.stopPropagation()
        },
        children: Um.map((mm => {
          const Hm = dm(mm.labelKey);
          return (0, hm.jsxs)(Zx.h, {
            className: mm.className,
            disabled: mm.disabled,
            onClick: () => {
              (0, YL.u)(mm)
            },
            ariaLabel: mm.iconOnly ? Hm : void 0,
            title: mm.iconOnly ? Hm : void 0,
            children: [mm.icon && (0, hm.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === mm.icon.kind && (0, hm.jsx)(om.c, {
                itemName: mm.icon.name,
                amount: 0
              }), "image" === mm.icon.kind && (0, hm.jsx)("img", {
                src: mm.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === mm.icon.kind && (0, hm.jsx)(Jm.d, {
                name: mm.icon.name
              })]
            }), !mm.iconOnly && Hm]
          }, mm.id)
        }))
      })
    }
    var HF = Um(40244),
      UF = Um(39760),
      dF = Um(1771);
    let xF = null;
    window.setShowInventoryAdsOverride = mm => {
      xF = mm
    };
    const AF = 24e4;
    var DF = Um(2426),
      BF = Um(2803),
      PF = Um(6667),
      LF = Um(4766);
    let FF = !1;

    function hF(mm) {
      var Hm;
      let {
        draggedInfo: {
          name: Um,
          attributes: dm,
          amount: xm
        },
        toAddRef: Am
      } = mm;
      return (0, hm.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Am,
        children: (0, hm.jsx)(om.c, {
          itemName: Um,
          amount: xm,
          enchantmentTier: null === dm || void 0 === dm || null === (Hm = dm.customAttributes) || void 0 === Hm ? void 0 : Hm.enchantmentTier,
          bar: (0, Wm.e)(dm)
        })
      })
    }

    function bF(mm) {
      let {
        className: Hm = "",
        displayInfo: Um,
        domRef: dm
      } = mm;
      return (0, hm.jsxs)(tx.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${Hm}`,
        ref: dm,
        children: [(0, hm.jsx)(Fm.d, {
          text: (0, Em.gb)(Um.name, {
            fontStyle: Um.fontStyle
          })
        }), (0, hm.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, hm.jsx)(Fm.d, {
            text: Um.desc
          })
        })]
      })
    }

    function aF(mm) {
      let {
        info: Hm,
        draggedInfo: Um
      } = mm;
      const dm = (0, Am.useRef)(null);
      return (0, Am.useLayoutEffect)((() => {
        const mm = dm.current,
          {
            left: Um,
            top: xm
          } = function(mm, Hm, Um, dm) {
            const xm = dm.left * Um.width / 100 + 4,
              Am = Um.width - dm.right * Um.width / 100 - 4 - Hm.width,
              Dm = dm.top * Um.height / 100 + 4,
              Bm = Um.height - 4 - Hm.height;
            return {
              left: Math.max(xm, Math.min(mm.x - Hm.width / 2, Am)),
              top: Math.max(Dm, Math.min(mm.y - 48 - Hm.height, Bm))
            }
          }({
            x: Hm.initTouchX,
            y: Hm.initTouchY
          }, {
            width: mm.offsetWidth,
            height: mm.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, sm.d.get("notchSize"));
        mm.style.left = `${Um}px`, mm.style.top = `${xm}px`
      }), [Hm]), (0, hm.jsxs)(tx.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: dm,
        children: [(0, hm.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Um.amount / Hm.maxAmount * 100 + "%"
          }
        }), (0, hm.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Um.amount, "/", Hm.maxAmount]
        })]
      })
    }
    var kF = Um(911);
    const RF = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        onOpen: Um,
        onClose: dm
      } = mm;
      const xm = (0, Am.useRef)({
          pos: null
        }),
        [Dm, Bm] = (0, Am.useState)([0, 0, 0, 0]),
        {
          userContext: Pm
        } = (0, Ox.e)();
      (0, Om.b)("ironChestOpenRequested", (mm => {
        let {
          pos: Hm,
          ownerDbId: dm,
          cachedPasskey: Am
        } = mm;
        if (xm.current.pos = Hm, dm !== Pm.whamm) return null !== Am ? (Bm(Am), void Lm(Am)) : void Um();
        Lm(Dm)
      })), (0, Om.b)("localEffectUpdated", (mm => {
        "Thief" === mm && dm()
      }));
      const Lm = mm => {
        const {
          pos: Hm
        } = xm.current;
        km.gameBridge.send("openIronChest", {
          pos: Hm,
          pP: mm
        })
      };
      return (0, hm.jsx)(vx.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: dm,
        escDoesExit: !0,
        show: Hm,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, hm.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, hm.jsx)(lF, {
            pP: Dm,
            onPasskeyUpdated: Bm,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Lm(Dm)
            }
          })
        })
      })
    }));

    function lF(mm) {
      let {
        className: Hm = "",
        pP: Um,
        onPasskeyUpdated: dm,
        confirmText: xm,
        onConfirm: Am
      } = mm;
      const {
        t: Dm
      } = (0, Km.I)();
      return (0, hm.jsxs)("div", {
        className: `${Hm} IronChestPasskeyInput`,
        children: [(0, hm.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: Dm("ironChest:passkeyInputTitle")
        }), (0, hm.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(kF.h.ironChestPasskeyLength).fill(0).map(((mm, Hm) => (0, hm.jsx)(IF, {
            digit: Um[Hm],
            onPasskeyDigitUpdated: mm => {
              const xm = [...Um];
              xm[Hm] = mm, dm(xm)
            }
          }, Hm)))
        }), (0, hm.jsx)(Zx.h, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Am,
          children: Dm(xm)
        })]
      })
    }

    function IF(mm) {
      let {
        digit: Hm,
        onPasskeyDigitUpdated: Um
      } = mm;
      return (0, hm.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, hm.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, hm.jsx)(Zx.h, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Um(Em.d.mod(Hm + 1, 10))
            },
            children: (0, hm.jsx)(Jm.d, {
              name: "angle-up"
            })
          }), (0, hm.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: Hm
          }), (0, hm.jsx)(Zx.h, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Um(Em.d.mod(Hm - 1, 10))
            },
            children: (0, hm.jsx)(Jm.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function NF(mm, Hm) {
      return function(mm) {
        return "number" === typeof mm && Number.isFinite(mm) && mm > 0
      }(Hm) ? Math.floor((null !== mm && void 0 !== mm ? mm : 0) / Hm) : null
    }

    function sF(mm, Hm, Um) {
      const dm = NF(mm, Hm);
      return null === dm ? 0 : dm === Um ? 100 : (null !== mm && void 0 !== mm ? mm : 0) % Hm / Hm * 100
    }
    var pF = Um(40021),
      MF = Um(43242);

    function KF(mm) {
      let {
        specialItemInfo: Hm,
        setHovered: Um,
        pointerDown: dm,
        pointerUp: xm,
        enchantingTablePosition: Dm,
        enchantingTableBlockName: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Km.I)(), [Lm, Fm] = (0, Am.useState)(null), [bm, am] = (0, Am.useState)(null), Rm = (0, pm.n)("auraPerLevel"), lm = NF((0, Om.h)("aura"), Rm);
      (0, Am.useEffect)((() => {
        if (!Hm) return void Fm(null);
        let mm = !0;
        return km.gameBridge.query("enchantingOffer", {
          slot: Hm.idx,
          name: Hm.name,
          blockName: Bm
        }).then((Um => {
          var dm, xm;
          let {
            perks: Am,
            options: Dm
          } = Um;
          if (!mm) return;
          const Bm = {
            isEnchantable: Am.length > 0,
            possibleEnchantments: Am,
            options: Dm.map((mm => {
              let {
                level: Hm,
                odds: Um
              } = mm;
              return {
                level: Hm,
                possibilities: Object.fromEntries(Um.map(((mm, Hm) => [`Tier ${Hm+1}`, mm])))
              }
            })),
            isAlreadyEnchanted: Am.length > 0 && void 0 !== (null === (dm = Hm.attributes) || void 0 === dm || null === (xm = dm.customAttributes) || void 0 === xm ? void 0 : xm.enchantmentTier)
          };
          Fm(Bm), (mm => {
            const Hm = mm.options.map((mm => Object.entries(mm.possibilities).map((mm => {
              let [Hm, Um] = mm;
              return {
                str: `${Hm}: ${Um>0?Um<.01?Um.toPrecision(1):Um.toFixed(2):0}%\n`,
                style: {
                  color: Em.Y[Hm]
                }
              }
            }))));
            am(Hm)
          })(Bm)
        })), () => {
          mm = !1
        }
      }), [Hm, Dm, Bm]);
      const Im = [];
      for (let Am = 0; Am < MF.g; Am++) {
        const mm = null === Lm || void 0 === Lm ? void 0 : Lm.options[Am],
          dm = !mm || null === lm || mm.level > lm;
        Im.push((0, hm.jsx)(Zx.d, {
          className: "EnchantmentButton",
          onPointerEnter: mm ? mm => null === Um || void 0 === Um ? void 0 : Um()(!0, {
            name: "",
            desc: bm[Am]
          }, mm) : void 0,
          onPointerLeave: mm ? () => null === Um || void 0 === Um ? void 0 : Um()(!1) : void 0,
          onClick: dm ? void 0 : () => {
            km.gameBridge.send("enchantItem", {
              slot: Hm.idx,
              level: mm.level,
              tablePos: Dm
            }), Fm(null)
          },
          disabled: dm,
          children: mm ? (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Pm("enchantments:cost"), ": ", Pm("enchantments:levels", {
                level: mm.level
              })]
            }), (0, hm.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, hm.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, hm.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Pm("enchantments:tier")
                }), Object.entries(mm.possibilities).map((mm => {
                  let [Hm, Um] = mm;
                  return 0 === Um ? null : (0, hm.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Em.Y[Hm]
                    },
                    children: Hm
                  }, Hm)
                }))]
              }), (0, hm.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, hm.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Pm("enchantments:odds")
                }), Object.entries(mm.possibilities).map((mm => {
                  let [Hm, Um] = mm;
                  return 0 === Um ? null : (0, hm.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Em.Y[Hm]
                    },
                    children: [Um > 0 && Um < .1 ? "<0.1" : Um.toFixed(0 < Um && Um < .95 ? 1 : 0), "%"]
                  }, Hm)
                }))]
              })]
            })]
          }) : !1 === (null === Lm || void 0 === Lm ? void 0 : Lm.isEnchantable) ? (0, hm.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Pm("enchantments:notEnchantable")
          }) : (0, hm.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Pm("enchantments:enterItem")
          })
        }, Am))
      }
      return (0, hm.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, hm.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Bm
        }), (0, hm.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, hm.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, hm.jsx)(HH, {
              idx: fm,
              setHovered: mm => {
                null === Um || void 0 === Um || Um(fm)(mm)
              },
              pointerDown: dm,
              pointerUp: xm,
              draggedInfo: null,
              specialItemInfo: Hm,
              variation: "Enchanting Table"
            }), Lm && Lm.possibleEnchantments.length > 0 && (0, hm.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, hm.jsx)("h2", {
                children: "Possible Perks:"
              }), Lm.possibleEnchantments.map((mm => (0, hm.jsxs)(Am.Fragment, {
                children: [(0, hm.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, hm.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, hm.jsx)(om.c, {
                      itemName: `${mm} Enchantment`,
                      amount: 1
                    })
                  }), (0, hm.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: mm
                  })]
                }), (0, hm.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Pm((0, pF.h)(mm).translationKey)
                })]
              }, mm)))]
            })]
          }), (0, hm.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Lm && Lm.isAlreadyEnchanted && (0, hm.jsx)(tx.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Pm("enchantments:alreadyEnchanted")
            }), Im]
          })]
        })]
      })
    }
    var QF = Um(43245);

    function qF(mm) {
      var Hm;
      let {
        specialItemInfo: Um,
        setSpecialItemInfo: dm,
        setHovered: xm,
        pointerDown: Dm,
        pointerUp: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Km.I)(), Lm = (0, Om.g)("inventory", (mm => mm.freeSlots)), [Fm, bm] = (0, Am.useState)(null);
      (0, Am.useEffect)((() => {
        if (Um) {
          const mm = (0, QF.c)(Um.name, Um.amount);
          bm({
            salvageable: !!mm,
            produces: mm
          })
        } else bm(null)
      }), [Um, null === Um || void 0 === Um ? void 0 : Um.name, null === Um || void 0 === Um ? void 0 : Um.amount]);
      const am = !!Um && !(null === Fm || void 0 === Fm || !Fm.salvageable) && !(null !== (Hm = Fm.produces) && void 0 !== Hm && Hm.some((mm => {
        let {
          amt: Hm
        } = mm;
        return Hm < 1
      })));
      return (0, hm.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, hm.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Pm("item:salvagingTable")
        }), (0, hm.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, hm.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, hm.jsx)(HH, {
              idx: fm,
              setHovered: mm => {
                null === xm || void 0 === xm || xm(fm)(mm)
              },
              pointerDown: Dm,
              pointerUp: Bm,
              draggedInfo: null,
              specialItemInfo: Um,
              variation: "Salvaging Table"
            })
          }), (0, hm.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, hm.jsx)(Zx.d, {
              className: "SalvageButton",
              onClick: am ? () => {
                const {
                  idx: mm,
                  name: Hm,
                  amount: xm
                } = Um;
                km.gameBridge.send("salvageItem", {
                  slot: mm,
                  name: Hm,
                  amount: xm
                }) && (bm(null), dm(null))
              } : void 0,
              disabled: !am,
              children: Fm ? Fm.salvageable ? Fm.produces.some((mm => {
                let {
                  amt: Hm
                } = mm;
                return Hm < 1
              })) ? (0, hm.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, hm.jsx)("div", {
                  className: "SalvageText Error",
                  children: Pm("salvagingTable:notEnoughResources")
                })
              }) : Lm < Fm.produces.length ? (0, hm.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, hm.jsx)("div", {
                  className: "SalvageText Error",
                  children: Pm("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, hm.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, hm.jsx)("div", {
                  className: "SalvageText",
                  children: Pm("salvagingTable:salvage")
                }), (0, hm.jsx)("div", {
                  className: "SalvageIcons",
                  children: Fm.produces.map(((mm, Hm) => {
                    let {
                      item: Um,
                      amt: dm
                    } = mm;
                    return (0, hm.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: Um,
                        amount: Math.floor(dm)
                      })
                    }, Hm)
                  }))
                })]
              }) : (0, hm.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, hm.jsx)("div", {
                  className: "SalvageText Error",
                  children: Pm("salvagingTable:unsalvageable")
                })
              }) : (0, hm.jsx)(hm.Fragment, {})
            })
          })]
        })]
      })
    }
    var cF = Um(135),
      vF = Um(10466),
      XF = Um(3971),
      tF = Um(2317),
      jF = Um(13557),
      ZF = Um(2297);

    function CF(mm, Hm) {
      const Um = mm.map((mm => {
          let {
            items: Hm
          } = mm;
          return function(mm) {
            return JSON.stringify([...new Set(mm)].sort())
          }(Hm)
        })),
        dm = new Map;
      for (const Dm of Um) {
        var xm;
        dm.set(Dm, (null !== (xm = dm.get(Dm)) && void 0 !== xm ? xm : 0) + 1)
      }
      const Am = new Map;
      return mm.map(((mm, xm) => {
        let {
          items: Dm,
          amt: Bm
        } = mm, Pm = 0;
        const Lm = [];
        for (const Um of new Set(Dm)) {
          const mm = Hm(Um);
          Pm += mm, mm > 0 && Lm.push(Um)
        }
        0 === Lm.length && Lm.push(Dm[0]);
        const Fm = Um[xm];
        let hm = Pm;
        if (dm.get(Fm) > 1) {
          var bm;
          const mm = null !== (bm = Am.get(Fm)) && void 0 !== bm ? bm : Pm;
          hm = Math.max(Math.min(Bm, mm), 0), Am.set(Fm, mm - hm)
        }
        return {
          shownItems: Lm,
          need: Bm,
          have: hm,
          missing: Math.max(Bm - hm, 0)
        }
      }))
    }

    function nF(mm, Hm, Um) {
      const dm = mm.trim().toLowerCase();
      if ("" === dm) return 0;
      let xm = null;
      for (const Am of Hm) {
        const mm = Am.toLowerCase().indexOf(dm);
        if (0 === mm) return 0;
        mm > 0 && (xm = 1)
      }
      if (null !== xm) return xm;
      for (const Am of Um)
        if (Am.toLowerCase().includes(dm)) return 2;
      return null
    }

    function oF(mm) {
      return mm.map((mm => {
        var Hm;
        return mm ? {
          name: mm.name,
          amount: null !== (Hm = mm.amount) && void 0 !== Hm ? Hm : 1
        } : null
      }))
    }

    function zF(mm) {
      return mm < 1e3 ? `${mm}` : mm < 1e4 ? Math.floor(mm / 100) / 10 + "k" : `${Math.floor(mm/1e3)}k`
    }
    var JF = Um(43254),
      uF = Um(3805);
    const TF = Zx.d,
      eF = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      SF = () => {
        const mm = (0, OH.d)();
        return mm ? mm.getPadRepeatTiming(eF) : eF
      };

    function rF(mm, Hm, Um) {
      var dm, xm;
      const Am = (0, Gm.y)(Hm, mm);
      let Dm = null === (dm = Hm[mm]) || void 0 === dm ? void 0 : dm.description;
      if (Um && (null === (xm = (0, JF.h)().get(mm)) || void 0 === xm || !xm.hideIngredients)) {
        Dm ? (Dm = (0, Em.gb)(Dm), Dm.push({
          str: "\n"
        })) : Dm = [], Dm.push({
          str: "\n"
        }), Dm.push({
          str: "Can be crafted from:\n"
        });
        for (const mm of Um) "string" === typeof mm && (Dm.push({
          icon: mm,
          style: {
            fontSize: "1.5em"
          }
        }), Dm.push({
          str: " "
        }), Dm.push(...(0, Em.gb)((0, Gm.y)(Hm, mm))), Dm.push({
          str: "\n"
        }))
      }
      return {
        name: Am,
        desc: Dm
      }
    }

    function gF(mm) {
      let {
        name: Hm,
        rP: Um
      } = mm;
      return `${Hm}_${Um}`
    }

    function yF(mm) {
      var Hm;
      let {
        onClick: Um,
        itemName: dm,
        recipeId: xm,
        isSelected: Dm,
        haveIngredients: Pm,
        craftable: Lm,
        setHovered: bm,
        padActions: am,
        marked: km,
        lock: Rm,
        itemInfo: lm
      } = mm;
      const Im = (0, Am.useRef)(null);
      return (0, jF.f)(Im, {
        press: mm => !Pm || "secondary" === mm && !Lm ? (am.refuse(), !1) : "primary" === mm ? (am.choose(), !0) : am.craft(),
        release: am.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, hm.jsxs)("div", {
        ref: Im,
        className: Bm()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Pm && !Rm,
          CraftableItemMarked: km,
          CraftableItemLocked: void 0 !== Rm,
          CraftableItemLockedFar: (null !== (Hm = null === Rm || void 0 === Rm ? void 0 : Rm.stepsAway) && void 0 !== Hm ? Hm : 1) > 1
        }),
        "data-recipe-key": xm,
        "data-click-sound": "on",
        "data-pad-inventory-default": Dm ? "" : void 0,
        onClick: Um,
        style: {
          cursor: Dm ? null : "pointer"
        },
        onPointerEnter: mm => {
          null === bm || void 0 === bm || bm(!0, rF(dm, lm)), !Dm && (0, ZF.r)(mm.nativeEvent) && (0, dH.g)() && Um()
        },
        onPointerLeave: () => {
          null === bm || void 0 === bm || bm(!1)
        },
        children: [(0, hm.jsx)(om.c, {
          itemName: dm,
          amount: 1
        }), km && (0, hm.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Rm && (0, hm.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, hm.jsx)(Jm.d, {
            name: "lock"
          }), (0, hm.jsx)(Fm.d, {
            text: Rm.tag
          })]
        })]
      })
    }

    function EF(mm) {
      let {
        idx: Hm,
        status: Um,
        shownItem: dm,
        dim: xm,
        onHoverStart: Dm,
        onHoverEnd: Pm,
        onPadBack: Lm
      } = mm;
      const Fm = (0, Am.useRef)(null);
      (0, jF.f)(Fm, {
        press: () => !1,
        back: Lm,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const bm = Um.need > 0 ? Math.min(Um.have / Um.need, 1) : 1;
      return (0, hm.jsxs)("div", {
        ref: Fm,
        className: Bm()("CupTile", {
          Short: Um.missing > 0
        }),
        style: {
          width: xm,
          height: xm
        },
        "data-craft-ingredient": Hm,
        onPointerEnter: Dm,
        onPointerLeave: Pm,
        children: [(0, hm.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${bm})`
          }
        }), (0, hm.jsx)(om.c, {
          itemName: dm,
          amount: 0
        }), (0, hm.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [zF(Um.have), "/", zF(Um.need)]
        })]
      })
    }

    function VF(mm) {
      var Hm, Um, dm, xm, Dm;
      let {
        show: Pm,
        recipeItem: {
          name: Lm,
          rP: bm,
          requires: am,
          produces: Rm,
          haveIngredients: lm
        },
        detail: Im,
        onCraft: Nm,
        setHovered: sm,
        craftButtonRef: pm,
        onPadBack: Mm,
        showPadShortcut: Qm,
        refusedCount: qm,
        lock: cm,
        itemInfo: Xm
      } = mm;
      const {
        t: tm
      } = (0, Km.I)(), jm = null !== Im && !Im.roomForOne, Zm = null !== (Hm = null === Im || void 0 === Im ? void 0 : Im.craftAllTimes) && void 0 !== Hm ? Hm : 0, Cm = CF(am, (mm => {
        var Hm;
        return null !== (Hm = null === Im || void 0 === Im ? void 0 : Im.amounts[mm]) && void 0 !== Hm ? Hm : 0
      }));
      let nm = "4rem",
        zm = 4;
      3 === am.length || 4 === am.length ? nm = "3.75rem" : am.length >= 5 && (nm = "3rem"), 4 === am.length ? zm = 2 : am.length <= 6 && (zm = 3);
      const Jm = `calc(${zm} * ${nm} + ${zm-1} * 0.4rem + 1px)`,
        um = (0, Am.useRef)(null),
        Tm = (0, Am.useRef)(null);
      (0, Am.useLayoutEffect)((() => {
        um.current.scrollTop = 0
      }), [Lm, bm]);
      const em = (0, Am.useRef)(qm);
      (0, Am.useEffect)((() => {
        if (qm === em.current) return;
        em.current = qm;
        const mm = (0, uF.c)() ? [{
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
        for (const dm of null !== (Hm = null === (Um = um.current) || void 0 === Um ? void 0 : Um.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== Hm ? Hm : []) {
          var Hm, Um;
          dm.animate(mm, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [qm]);
      const Sm = (mm, Hm, Um) => {
          var dm;
          if ((0, JF.h)().has(Lm)) return void(Um && clearInterval(rm.current));
          const xm = null !== (dm = null === Im || void 0 === Im ? void 0 : Im.resultStackable) && void 0 !== dm && dm,
            Am = oF(km.gameBridge.latest("inventory").player),
            {
              gP: Dm,
              ZP: Bm,
              amountAddedToSlot: Pm
            } = km.gameBridge.send("craftRecipe", {
              name: Lm,
              rP: bm,
              times: Hm || mm && xm ? null : 1
            });
          if (Dm > 0) {
            const Hm = [],
              dm = new Set(am.flatMap((mm => {
                let {
                  items: Hm
                } = mm;
                return Hm
              }))),
              Dm = function(mm, Hm, Um) {
                const dm = [];
                for (let xm = 0; xm < mm.length; xm++) {
                  const Am = mm[xm];
                  if (!Am || !Um.has(Am.name)) continue;
                  const Dm = Hm[xm],
                    Bm = (null === Dm || void 0 === Dm ? void 0 : Dm.name) === Am.name ? Dm.amount : 0;
                  Bm < Am.amount && dm.push({
                    idx: xm,
                    itemName: Am.name,
                    amount: Am.amount - Bm
                  })
                }
                return dm
              }(Am, oF(km.gameBridge.latest("inventory").player), dm).slice(0, 12),
              hm = Um ? 0 : Math.min(50, 400 / Dm.length),
              bm = Um ? 220 : 320;
            for (const mm of Dm) {
              var Fm;
              const Um = am.findIndex((Hm => {
                  let {
                    items: Um
                  } = Hm;
                  return Um.includes(mm.itemName)
                })),
                dm = null === (Fm = um.current) || void 0 === Fm ? void 0 : Fm.querySelector(`[data-craft-ingredient="${Um}"]`),
                xm = (0, Gm.e)(mm.idx);
              dm && xm && Hm.push({
                kind: "ingredient",
                itemName: mm.itemName,
                amount: mm.amount,
                ZP: mm.idx,
                from: xm,
                to: (0, Gm.e)(dm),
                delayMs: Math.round(Hm.length * hm),
                durationMs: bm
              })
            }
            let Rm;
            if (null !== Bm && Pm > 0 && Tm.current) {
              const mm = Hm.length > 0 ? Hm[Hm.length - 1].delayMs + .6 * bm : 0;
              Rm = {
                itemName: Lm,
                amount: Pm,
                ZP: Bm,
                from: (0, Gm.e)(Tm.current),
                delayMs: Math.round(mm)
              }
            }
            Nm(Rm, mm && !xm ? Bm : null, Hm), UF.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        rm = (0, Am.useRef)(null);
      (0, Am.useEffect)((() => () => {
        clearInterval(rm.current)
      }), []);
      const gm = (mm, Hm) => {
          Sm(mm, !1, !1), clearInterval(rm.current), Hm && (rm.current = setTimeout((() => {
            rm.current = setInterval((() => {
              Sm(mm, !1, !0)
            }), Hm.intervalMs)
          }), Hm.initialDelayMs))
        },
        ym = () => {
          clearInterval(rm.current)
        },
        Em = !lm || jm || Boolean(cm),
        Vm = (0, Am.useRef)(null),
        Wm = null !== (Um = null === (dm = (0, hU.d)()) || void 0 === dm ? void 0 : dm.hideButtonHints) && void 0 !== Um && Um,
        Om = null !== (xm = null === (Dm = (0, OH.d)()) || void 0 === Dm ? void 0 : Dm.getBoundButton("inventorySecondary")) && void 0 !== xm ? xm : null,
        fm = () => !Em && (Sm(!1, !0, !1), !0);
      (0, jF.f)(pm, {
        press: mm => "secondary" === mm ? fm() : !Em && (gm(!1, SF()), !0),
        release: ym,
        back: Mm,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, jF.f)(Vm, {
        press: fm,
        back: Mm,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [wm, Ym] = (0, Am.useState)(0), [im, mH] = (0, Am.useState)(null);
      (0, Am.useEffect)((() => {
        if (!0 === Pm) {
          Ym(0);
          const mm = setInterval((() => {
            Ym((mm => mm + 1))
          }), 1e3);
          return () => {
            clearInterval(mm)
          }
        }
        return () => {}
      }), [Pm]);
      const HH = null === Im || void 0 === Im ? void 0 : Im.ingredientsCraftedFrom,
        UH = (0, Am.useRef)(sm);
      (0, Am.useEffect)((() => {
        UH.current = sm
      }), [sm]);
      const dH = !(null === cm || void 0 === cm || !cm.hideIngredients);
      (0, Am.useEffect)((() => {
        var mm, Hm;
        if (!im) return;
        if (dH) return mH(null), void(null === (Hm = UH.current) || void 0 === Hm || Hm.call(UH, !1));
        const Um = im[wm % im.length];
        null === (mm = UH.current) || void 0 === mm || mm.call(UH, !0, rF(Um, Xm, null === HH || void 0 === HH ? void 0 : HH[Um]))
      }), [im, wm, Xm, HH, dH]);
      const xH = !!cm,
        AH = (0, Am.useRef)(!1);
      (0, Am.useEffect)((() => {
        var mm;
        xH && (clearInterval(rm.current), dH && AH.current && (AH.current = !1, null === (mm = UH.current) || void 0 === mm || mm.call(UH, !1)))
      }), [xH, dH]);
      const DH = (0, Gm.y)(Xm, Lm);
      return (0, hm.jsxs)("div", {
        ref: um,
        className: "CraftableInfo SmallTextBold",
        children: [(0, hm.jsx)("div", {
          className: "CraftableHeader",
          children: (0, hm.jsx)(Fm.d, {
            text: DH
          })
        }), !dH && (0, hm.jsx)("div", {
          className: Bm()("CraftableIngredients", {
            Compact: am.length >= 5
          }),
          style: {
            maxWidth: Jm
          },
          children: Cm.map(((mm, Hm) => {
            const Um = mm.shownItems[wm % mm.shownItems.length];
            return (0, hm.jsx)(EF, {
              idx: Hm,
              status: mm,
              shownItem: Um,
              dim: nm,
              onHoverStart: () => {
                mH(mm.shownItems)
              },
              onHoverEnd: () => {
                mH(null), null === sm || void 0 === sm || sm(!1)
              },
              onPadBack: Mm
            }, Hm)
          }))
        }), cm && (0, hm.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, hm.jsx)(Fm.d, {
            text: cm.reason
          })
        }), !cm && (!lm || jm) && (0, hm.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!lm && "Missing ingredients", (0, hm.jsx)("br", {}), jm && "Inventory is full"]
        }), !dH && (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsxs)(TF, {
            ref: pm,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: mm => {
              gm((0, Gm.C)(mm), (0, ZF.r)(mm.nativeEvent) ? SF() : eF)
            },
            onPointerUp: ym,
            onPointerLeave: ym,
            disabled: Em,
            children: [Qm && Om && !Em && !Wm && (0, hm.jsx)(FU.b, {
              className: "CraftShortcutGlyph",
              glyph: Om
            }), (0, hm.jsx)("div", {
              ref: Tm,
              className: "DoCraftItem",
              onPointerEnter: () => {
                AH.current = !0, null === sm || void 0 === sm || sm(!0, rF(Lm, Xm))
              },
              onPointerLeave: () => {
                AH.current = !1, null === sm || void 0 === sm || sm(!1)
              },
              children: (0, hm.jsx)(om.c, {
                itemName: Lm,
                amount: Rm
              })
            })]
          }), (0, hm.jsxs)(TF, {
            ref: Vm,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: mm => {
              Sm((0, Gm.C)(mm), !0, !1)
            },
            disabled: Em,
            children: [(0, hm.jsx)("span", {
              className: "CraftAllLabel",
              children: tm("general:craftAll")
            }), Zm > 0 && (0, hm.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", zF(Zm)]
            })]
          })]
        })]
      })
    }

    function WF(mm) {
      let {
        selectedIdx: Hm,
        hidden: Um
      } = mm;
      const dm = (0, wm.x)(),
        xm = (0, Am.useRef)(null);
      return (0, Am.useLayoutEffect)((() => {
        const mm = xm.current,
          dm = null === mm || void 0 === mm ? void 0 : mm.parentElement;
        if (!dm || !mm) return;
        const Am = dm.querySelector(".CraftableItems");
        Um && (mm.style.opacity = "0");
        const Dm = new ResizeObserver((() => {
            var xm, Dm;
            if (Um) return void(mm.style.opacity = "0");
            const Bm = null === Am || void 0 === Am ? void 0 : Am.children[Hm],
              Pm = null === (xm = null !== (Dm = null === Bm || void 0 === Bm ? void 0 : Bm.querySelector(".InvenItem")) && void 0 !== Dm ? Dm : Bm) || void 0 === xm ? void 0 : xm.getBoundingClientRect();
            if (!Pm || 0 === Pm.width) return void(mm.style.opacity = "0");
            const Lm = dm.getBoundingClientRect();
            mm.style.opacity = "1", mm.style.width = `${Pm.width}px`, mm.style.height = `${Pm.height}px`, mm.style.transform = `translate(${Pm.left-Lm.left+dm.scrollLeft}px, ${Pm.top-Lm.top+dm.scrollTop}px)`
          })),
          Bm = new MutationObserver((() => {
            Dm.unobserve(dm), Dm.observe(dm)
          }));
        return Dm.observe(dm), Am && (Bm.observe(Am, {
          childList: !0,
          subtree: !0
        }), Dm.observe(Am)), () => {
          Bm.disconnect(), Dm.disconnect()
        }
      }), [Hm, Um]), (0, hm.jsx)("div", {
        ref: xm,
        className: Bm()("SelectionReticle", {
          Secondary: dm
        })
      })
    }

    function OF(mm, Hm, Um) {
      return mm ? (0, cF.c)(vF.k, mm) ? fF(mm, Hm, Um) : mm : Um("classicGame:handCrafting")
    }

    function fF(mm, Hm, Um) {
      var dm;
      const xm = null === (dm = Hm[mm]) || void 0 === dm ? void 0 : dm.displayName;
      if ("string" === typeof xm) return Um(xm);
      const Am = km.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(xm) ? xm.map((mm => {
        if ("string" === typeof mm) return mm;
        if ("translationKey" in mm) return Um(mm.translationKey, (0, Km.v)(mm.params, Am));
        if ("str" in mm) {
          if ("string" === typeof mm.str) return mm.str;
          if ("translationKey" in mm.str) return Um(mm.str.translationKey, (0, Km.v)(mm.str.params, Am))
        }
        return ""
      })).join("") : xm && "translationKey" in xm ? Um(xm.translationKey, (0, Km.v)(xm.params, Am)) : mm
    }

    function GF(mm, Hm) {
      return mm === Hm || null !== mm && null !== Hm && mm.name === Hm.name && mm.rP === Hm.rP
    }

    function wF(mm) {
      var Hm, Um, dm;
      let {
        show: xm,
        onCraft: Dm,
        dispatchSelectedCraftable: Bm,
        selectedCraftable: Pm,
        craftingStation: Lm,
        setHovered: Fm
      } = mm;
      const {
        t: bm
      } = (0, Km.I)(), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(0);
      (0, Am.useEffect)((() => {
        xm || (Rm(""), Im((mm => mm + 1)))
      }), [xm]);
      const [Nm, sm] = (0, Am.useState)(Lm);
      Nm !== Lm && (sm(Lm), "" !== am && (Rm(""), Im((mm => mm + 1))));
      const pm = (0, Am.useRef)(null),
        Mm = (0, Am.useRef)(null),
        Qm = (0, dH.j)(),
        qm = Qm.showing && "recipe" === Qm.kind,
        [cm, Xm] = (0, Am.useState)(0),
        tm = null !== Lm && void 0 !== Lm ? Lm : null,
        jm = (0, Am.useRef)(null),
        Zm = mm => {
          return !((Hm = jm.current) === (Um = mm) || null !== Hm && null !== Um && Hm.station === Um.station && GF(Hm.recipe, Um.recipe)) && (jm.current = mm, km.gameBridge.send("focusCrafting", mm), !0);
          var Hm, Um
        };
      Zm(xm ? {
        station: tm,
        recipe: (null === (Hm = jm.current) || void 0 === Hm ? void 0 : Hm.station) === tm ? jm.current.recipe : null
      } : null);
      let Cm = km.gameBridge.latest("crafting");
      const nm = (0, Om.h)("itemInfo"),
        om = "" !== am.trim(),
        zm = (0, JF.D)(),
        Jm = (0, JF.z)(),
        um = (0, JF.H)(),
        Tm = function(mm, Hm) {
          const [Um, dm] = (0, Am.useState)(!1);
          (0, Am.useEffect)((() => {
            if (!mm) return void dm(!1);
            const Hm = setTimeout((() => {
              dm(!0)
            }), 0);
            return () => {
              clearTimeout(Hm)
            }
          }), [mm]);
          const xm = mm && Um,
            Dm = (0, Am.useRef)({
              station: Hm,
              at: new Map
            });
          return (Dm.current.station !== Hm || !xm && Dm.current.at.size > 0) && (Dm.current = {
            station: Hm,
            at: new Map
          }), xm ? Dm.current.at : null
        }(xm, Lm);
      let em = Cm.recipes.filter((mm => {
        let {
          listed: Hm
        } = mm;
        return Hm
      }));
      if (om) {
        const mm = [];
        for (const Hm of Cm.recipes) {
          var Sm;
          const Um = null !== (Sm = Jm.get(Hm.name)) && void 0 !== Sm && Sm.hideIngredients ? [] : Hm.requires.flatMap((mm => {
              let {
                items: Hm
              } = mm;
              return Hm.flatMap((mm => [mm, fF(mm, nm, bm)]))
            })),
            dm = nF(am, [Hm.name, fF(Hm.name, nm, bm)], Um);
          null !== dm && mm.push({
            item: Hm,
            rank: dm
          })
        }
        mm.sort(((mm, Hm) => mm.rank - Hm.rank)), em = mm.map((mm => {
          let {
            item: Hm
          } = mm;
          return Hm
        }))
      } else {
        if (Tm && Tm.size > 0) {
          const mm = Cm.recipes.filter((mm => !mm.listed && Tm.has(gF(mm))));
          em = em.concat(mm)
        }
        em = (0, JF.l)(em, zm, Jm, um), Tm && (em = (0, JF.i)(em, Tm, gF))
      }
      const rm = mm => em.find((Hm => gF(Hm) === mm)),
        gm = `${Lm}|${am}`,
        [ym, Em] = (0, Am.useState)(null),
        Vm = (null === ym || void 0 === ym ? void 0 : ym.context) === gm ? ym.key : null,
        Wm = Pm ? gF(Pm) : null,
        fm = null !== (Um = null !== (dm = rm(Wm)) && void 0 !== dm ? dm : rm(Vm)) && void 0 !== Um ? Um : em[0],
        Gm = fm ? gF(fm) : null,
        wm = fm ? {
          name: fm.name,
          rP: fm.rP
        } : null;
      xm && Zm({
        station: tm,
        recipe: wm
      }) && (Cm = km.gameBridge.latest("crafting")), Gm !== Wm && Gm !== Vm && Em(Gm ? {
        context: gm,
        key: Gm
      } : null), (0, Am.useEffect)((() => () => {
        jm.current = null, km.gameBridge.send("focusCrafting", null)
      }), []);
      const Ym = GF(Cm.detail, wm) ? Cm.detail : null,
        im = null !== Ym && !Ym.roomForOne,
        mH = em.findIndex((mm => gF(mm) === gF(fm))),
        HH = () => Mm.current ? (0, jF.d)(Mm.current) : null,
        UH = (0, Am.useRef)(null),
        xH = (0, Am.useRef)(0);
      xH.current++;
      const AH = xH.current;
      (0, Am.useEffect)((() => {
        const mm = UH.current;
        if (!mm || AH <= mm.afterRender) return;
        if (UH.current = null, mm.key !== Gm) return;
        const Hm = HH();
        var Um;
        null !== Hm && void 0 !== Hm && Hm.press("primary") && !mm.held && (null === (Um = Hm.release) || void 0 === Um || Um.call(Hm))
      }));
      const DH = mm => {
          const Hm = {
            name: mm.name,
            rP: mm.rP
          };
          return {
            choose: () => {
              (0, cH.k)(), Bm(Hm), (0, iL.m)(Mm.current)
            },
            craft: () => {
              var mm, Um;
              return Bm(Hm), gF(Hm) !== gF(fm) ? (UH.current = {
                key: gF(Hm),
                held: !0,
                afterRender: xH.current
              }, !0) : null !== (mm = null === (Um = HH()) || void 0 === Um ? void 0 : Um.press("primary")) && void 0 !== mm && mm
            },
            stopCraft: () => {
              var mm, Hm;
              UH.current ? UH.current.held = !1 : null === (mm = HH()) || void 0 === mm || null === (Hm = mm.release) || void 0 === Hm || Hm.call(mm)
            },
            refuse: () => {
              gF(Hm) !== gF(fm) && Bm(Hm), Xm((mm => mm + 1))
            }
          }
        },
        BH = () => {
          var mm, Hm, Um;
          (0, iL.m)(null !== (mm = null === (Hm = pm.current) || void 0 === Hm || null === (Um = Hm.querySelector(".CraftableItems")) || void 0 === Um ? void 0 : Um.children[mH]) && void 0 !== mm ? mm : null)
        },
        PH = em.map(gF).join("|"),
        LH = (0, Am.useRef)(PH);
      return (0, Am.useEffect)((() => {
        LH.current !== PH && (LH.current = PH, qm && mH >= 0 && (0, dH.g)() && BH())
      })), (0, hm.jsxs)("div", {
        className: "Craftables",
        children: [(0, hm.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: OF(Lm, nm, bm)
        }), (0, hm.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, hm.jsx)(tF.b, {
            className: "CraftingSearch",
            placeholderText: bm("general:searchRecipes"),
            defaultValue: am,
            maxLength: 100,
            onValueChange: mm => {
              Rm(mm)
            },
            blurOnEnter: !0
          }, lm), 0 === em.length && om && (0, hm.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: bm("general:noRecipesMatchSearch")
          }), em.length > 0 && (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsxs)("div", {
              ref: pm,
              className: "CraftablesLeftSide",
              children: [(0, hm.jsx)(XF.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(em.map((mm => {
                  let {
                    name: Hm,
                    rP: Um,
                    haveIngredients: dm
                  } = mm;
                  return {
                    name: Hm,
                    rP: Um,
                    haveIngredients: dm
                  }
                })))],
                observing: xm,
                children: em.map((mm => {
                  const {
                    name: Hm,
                    rP: Um,
                    haveIngredients: dm
                  } = mm, xm = gF(mm);
                  return (0, hm.jsx)(yF, {
                    recipeId: xm,
                    itemName: Hm,
                    onClick: () => {
                      Bm({
                        name: Hm,
                        rP: Um
                      })
                    },
                    isSelected: gF(fm) === xm,
                    haveIngredients: dm,
                    craftable: dm && !Jm.has(Hm) && !(gF(fm) === xm && im),
                    setHovered: Fm,
                    padActions: DH(mm),
                    marked: zm.has(Hm),
                    lock: Jm.get(Hm),
                    itemInfo: nm
                  }, xm)
                }))
              }), (0, hm.jsx)(WF, {
                selectedIdx: mH,
                hidden: qm && Qm.steppingSlots
              })]
            }), (0, hm.jsx)(VF, {
              show: xm,
              recipeItem: fm,
              detail: Ym,
              onCraft: Dm,
              setHovered: Fm,
              craftButtonRef: Mm,
              onPadBack: BH,
              showPadShortcut: qm,
              refusedCount: cm,
              lock: Jm.get(fm.name),
              itemInfo: nm
            })]
          })]
        })]
      })
    }
    const YF = "ScrollbarTouchStrip";

    function iF(mm) {
      let {
        scrollerRef: Hm,
        panel: Um,
        stopAt: dm
      } = mm;
      const xm = (0, Am.useRef)(null);
      (0, Am.useEffect)((() => {
        const mm = Hm.current,
          Am = xm.current;
        if (!mm || !Am) return;
        const Dm = () => {
          var Hm, xm;
          const Dm = mm.scrollHeight - mm.clientHeight > 1;
          Am.style.display = Dm ? "" : "none";
          const Bm = Dm && Am.offsetParent ? function(mm, Hm) {
            let Um = 0,
              dm = 0,
              xm = mm;
            for (; xm !== Hm;) {
              Um += xm.offsetLeft, dm += xm.offsetTop;
              const mm = xm.offsetParent;
              if (!mm) return null;
              mm !== Hm && (Um += mm.clientLeft, dm += mm.clientTop), xm = mm
            }
            return {
              x: Um,
              y: dm
            }
          }(mm, Am.offsetParent) : null;
          if (!Bm) return void(Am.style.display = "none");
          const Pm = Bm.x + mm.clientLeft + mm.clientWidth,
            Lm = Bm.y + mm.clientTop;
          let Fm = 44;
          const hm = mm.getBoundingClientRect(),
            bm = mm.offsetWidth / Math.max(1, hm.width),
            am = hm.left + (mm.clientLeft + mm.clientWidth) / bm,
            km = null === dm || void 0 === dm || null === (Hm = dm()) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect(),
            Rm = !!km && km.top < hm.bottom && km.bottom > hm.top && km.left >= am && km ? km.left : null === Um || void 0 === Um || null === (xm = Um()) || void 0 === xm ? void 0 : xm.getBoundingClientRect().right;
          void 0 !== Rm && (Fm = Math.max(0, Math.min(Fm, (Rm - am) * bm))), Am.style.left = `${Pm}px`, Am.style.top = `${Lm}px`, Am.style.width = `${Fm}px`, Am.style.height = `${mm.clientHeight}px`
        };
        Dm(), window.addEventListener("resize", Dm);
        const Bm = new ResizeObserver(Dm);
        Bm.observe(mm);
        const Pm = () => {
          for (const Hm of mm.children) Bm.observe(Hm)
        };
        Pm();
        const Lm = new MutationObserver((() => {
          Pm(), Dm()
        }));
        Lm.observe(mm, {
          childList: !0
        });
        for (const Hm of [Am.parentElement, Am.offsetParent, null === Um || void 0 === Um ? void 0 : Um(), null === dm || void 0 === dm ? void 0 : dm()]) Hm && Bm.observe(Hm);
        return () => {
          window.removeEventListener("resize", Dm), Bm.disconnect(), Lm.disconnect()
        }
      }), [Hm, Um, dm]);
      return (0, hm.jsx)("div", {
        ref: xm,
        className: YF,
        onPointerDown: mm => {
          const Um = Hm.current,
            dm = xm.current;
          if (!Um || !dm) return;
          mm.preventDefault(), mm.stopPropagation();
          const Am = dm.getBoundingClientRect(),
            Dm = dm.offsetHeight / Math.max(1, Am.height),
            Bm = function(mm) {
              let {
                y: Hm,
                clientHeight: Um,
                scrollHeight: dm,
                scrollTop: xm
              } = mm;
              const Am = Um,
                Dm = Math.max(1, dm - Um),
                Bm = Math.min(Am, Am * Um / Math.max(1, dm)),
                Pm = (Am - Bm) * Math.min(Dm, Math.max(0, xm)) / Dm,
                Lm = Math.max(0, (44 - Bm) / 2);
              return Hm >= Pm - Lm && Hm <= Pm + Bm + Lm ? {
                kind: "drag",
                scrollPerPixel: Dm / Math.max(1, Am - Bm)
              } : {
                kind: "page",
                by: (Hm < Pm ? -1 : 1) * Um * .875
              }
            }({
              y: (mm.clientY - Am.top) * Dm,
              clientHeight: Um.clientHeight,
              scrollHeight: Um.scrollHeight,
              scrollTop: Um.scrollTop
            });
          if ("page" === Bm.kind) return void Um.scrollBy({
            top: Bm.by,
            behavior: "smooth"
          });
          dm.setPointerCapture(mm.pointerId);
          const Pm = mm.pointerId,
            Lm = mm.clientY,
            Fm = Um.scrollTop,
            hm = mm => {
              mm.pointerId === Pm && (Um.scrollTop = Fm + (mm.clientY - Lm) * Dm * Bm.scrollPerPixel)
            },
            bm = mm => {
              mm.pointerId === Pm && (dm.removeEventListener("pointermove", hm), dm.removeEventListener("pointerup", bm), dm.removeEventListener("pointercancel", bm))
            };
          dm.addEventListener("pointermove", hm), dm.addEventListener("pointerup", bm), dm.addEventListener("pointercancel", bm)
        },
        onWheel: mm => {
          const Um = Hm.current;
          if (Um) {
            const Hm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : mm.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Um.clientHeight : 1;
            Um.scrollTop += mm.deltaY * Hm
          }
        },
        onPointerUp: mm => mm.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var mh = Um(3036),
      Hh = Um(13534);
    class Uh {
      constructor(mm, Hm, Um) {
        this.commit = mm, this.delayMs = Hm, this.defers = Um, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const mm = this.pending;
          null !== mm && (this.pending = null, this.commit(mm))
        }
      }
      type(mm) {
        this.pending = mm, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(mm) {
        var Hm;
        return null !== (Hm = this.pending) && void 0 !== Hm ? Hm : mm
      }
      isHeld() {
        return this.held
      }
      setHeld(mm) {
        this.held = mm, mm || this.flush()
      }
    }

    function dh(mm, Hm) {
      for (let Um = mm.indexOf(Hm); - 1 !== Um; Um = mm.indexOf(Hm, Um + 1))
        if (0 === Um || !/[\p{L}\p{N}]/u.test(mm[Um - 1])) return !0;
      return !1
    }
    const xh = () => document.querySelector(".Inventory .InvenBodyRight"),
      Ah = () => document.querySelector(".Inventory .InvenLeftSide");

    function Dh(mm) {
      return null === mm ? "creativeInventory:all" : `creativeInventory:${mm}`
    }

    function Bh(mm) {
      let {
        category: Hm
      } = mm;
      return null === Hm ? (0, hm.jsx)(Jm.d, {
        name: "layer-group"
      }) : (0, hm.jsx)(om.c, {
        itemName: ID.creativeItemCategoryIcons[Hm],
        amount: 0
      })
    }

    function Ph(mm) {
      let {
        labelKey: Hm,
        isSelected: Um,
        onSelect: dm,
        setHovered: xm,
        children: Am
      } = mm;
      return (0, hm.jsx)("div", {
        className: Bm()("CreativeCategoryTab", {
          Selected: Um
        }),
        "data-click-sound": "on",
        onClick: dm,
        onPointerEnter: mm => {
          (0, Gm.u)(mm) || xm(!0, {
            name: {
              translationKey: Hm
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          xm(!1)
        },
        children: Am
      })
    }

    function Lh(mm) {
      let {
        categories: Hm,
        selectedCategory: Um,
        onSelect: dm
      } = mm;
      const {
        t: xm
      } = (0, Km.I)(), [Dm, Pm] = (0, Am.useState)(!1), Lm = (0, Am.useRef)(null), Fm = (0, Am.useCallback)((() => {
        Pm(!1)
      }), []);
      return (0, mh.b)(Lm, Fm), (0, hm.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Lm,
        children: [(0, hm.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            Pm(!Dm)
          },
          children: [(0, hm.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, hm.jsx)(Bh, {
              category: Um
            })
          }), (0, hm.jsx)("span", {
            children: xm(Dh(Um))
          }), (0, hm.jsx)(Jm.d, {
            name: Dm ? "caret-up" : "caret-down"
          })]
        }), Dm && (0, hm.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: Hm.map((mm => (0, hm.jsxs)("div", {
            className: Bm()("CreativeCategoryDropdownOption", {
              Selected: Um === mm
            }),
            "data-click-sound": "on",
            onClick: () => {
              dm(mm), Pm(!1)
            },
            children: [(0, hm.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, hm.jsx)(Bh, {
                category: mm
              })
            }), (0, hm.jsx)("span", {
              children: xm(Dh(mm))
            })]
          }, null !== mm && void 0 !== mm ? mm : "all")))
        })]
      })
    }
    const Fh = (0, Am.memo)((function(mm) {
      let {
        creativeScrollDiv: Hm,
        playerInvenNumSlots: Um,
        getSetHoveringForIdx: dm,
        getPointerDownForIdx: xm,
        getPointerUpForIdx: Dm,
        creativeSearchVal: Pm,
        setCreativeSearchVal: Fm,
        creativeCategory: bm,
        setCreativeCategory: am,
        show: Rm
      } = mm;
      const {
        t: lm
      } = (0, Km.I)(), Im = (0, Om.h)("creativeVisibility"), {
        userContext: Nm
      } = (0, Ox.e)(), Mm = (0, pm.n)("canUseDevCreativeItems"), Qm = Nm.playerHasRank("developer") || !!Mm, qm = (0, Am.useMemo)((() => bh("", Im, Qm)), [Im, Qm]);
      (0, Am.useEffect)((() => {
        const mm = (0, ID.creativeItemIds)();
        km.gameBridge.send("prewarmCreativeIcons", qm.filter((Hm => !(0, ID.showOnlyInCreativeCategory)(mm[Hm]))).slice(0, 63).map((Hm => String(mm[Hm]))))
      }), [qm]);
      const cm = (0, Am.useMemo)((() => {
          const mm = (0, ID.creativeItemIds)(),
            Hm = new Set(qm.map((Hm => (0, ID.creativeCategoryOf)(mm[Hm]))));
          return ID.creativeItemCategories.filter((mm => Hm.has(mm)))
        }), [qm]),
        Xm = null !== bm && cm.includes(bm) ? bm : null,
        tm = (0, Am.useMemo)((() => "" === Pm ? qm : bh(Pm, Im, Qm)), [qm, Pm, Im, Qm]),
        jm = (0, Am.useMemo)((() => {
          const mm = (0, ID.creativeItemIds)();
          if (null !== Xm) {
            const Hm = tm.filter((Hm => (0, ID.creativeCategoryOf)(mm[Hm]) === Xm));
            return "" !== Pm ? Hm : (0, ID.orderCreativeTabIdxs)(Hm)
          }
          return "" === Pm ? tm.filter((Hm => !(0, ID.showOnlyInCreativeCategory)(mm[Hm]))) : tm
        }), [tm, Xm, Pm]),
        Zm = dm();

      function Cm(mm) {
        am(mm), Hm.current.scrollTop = 0
      }
      const nm = [null, ...cm],
        {
          isTouchScreen: om
        } = (0, sm.l)(["isTouchScreen"]),
        zm = !om,
        um = (0, Am.useRef)(null),
        [Tm, em] = (0, Am.useState)(0);
      (0, Am.useEffect)((() => {
        const mm = um.current;
        if (!mm) return;
        const Hm = new ResizeObserver((mm => {
          em(mm[0].contentRect.height)
        }));
        return Hm.observe(mm), () => {
          Hm.disconnect()
        }
      }), [zm]);
      const Sm = (0, Am.useRef)(null),
        rm = (0, Am.useCallback)((function mm() {
          "up" === Sm.current ? Hm.current.scrollTop -= 10 : "down" === Sm.current && (Hm.current.scrollTop += 10), Sm.current && requestAnimationFrame(mm)
        }), [Hm]),
        gm = (0, Am.useCallback)((function(mm) {
          Sm.current || (Sm.current = mm, rm())
        }), [rm]);

      function ym() {
        Sm.current = null
      }
      const Em = (0, Am.useRef)({
        creativeSearchVal: Pm,
        setCreativeSearchVal: Fm
      });
      Em.current = {
        creativeSearchVal: Pm,
        setCreativeSearchVal: Fm
      };
      const [Vm] = (0, Am.useState)((() => new Uh((mm => {
        Em.current.setCreativeSearchVal(mm)
      }), 250, wm.n))), Wm = mm => {
        var Um;
        null === (Um = Hm.current) || void 0 === Um || Um.classList.toggle("CreativeItemSlotsStale", mm)
      };
      (0, Lm.e)(Hh.c, (mm => {
        Vm.setHeld(mm), mm || Wm(!1)
      })), (0, Am.useEffect)((() => Vm.flush), [Vm]);
      const fm = (0, hm.jsx)(tF.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Pm,
          maxLength: 1e4,
          onValueChange: (mm, Hm) => {
            "" === Vm.getTyped(Em.current.creativeSearchVal) && "" !== mm && am(null), Vm.type(mm), Wm(Vm.isHeld())
          },
          onEnter: Vm.flush,
          blurOnEnter: !0
        }),
        Gm = (0, hm.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [om && (0, hm.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, hm.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, cH.k)(), gm("up")
              },
              onPointerLeave: ym,
              onPointerUp: ym,
              children: (0, hm.jsx)(Jm.d, {
                name: "arrow-up"
              })
            }), (0, hm.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, cH.k)(), gm("down")
              },
              onPointerLeave: ym,
              onPointerUp: ym,
              children: (0, hm.jsx)(Jm.d, {
                name: "arrow-up"
              })
            })]
          }), (0, hm.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: Hm,
            children: [0 === jm.length && "" !== Pm && (0, hm.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: lm("general:noResults")
            }), (0, hm.jsx)(XF.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Pm, Xm],
              observerRoot: "CreativeItemSlots",
              observing: Rm,
              children: jm.map((mm => {
                const Hm = Um + mm;
                return (0, hm.jsx)(HH, {
                  idx: Hm,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: dm(Hm),
                  pointerDown: xm(Hm),
                  pointerUp: Dm(Hm)
                }, Hm)
              }))
            })]
          }), om && (0, hm.jsx)(iF, {
            scrollerRef: Hm,
            panel: Ah,
            stopAt: xh
          })]
        });
      return (0, hm.jsxs)("div", {
        className: Bm()("CreativeItemSlotsWrapper", zm ? "WithRail" : "WithDropdown"),
        children: [zm && (0, hm.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: um,
          style: {
            "--rail-height": Tm > 0 ? `${Tm}px` : void 0,
            "--tab-rows": Math.ceil(nm.length / 2)
          },
          children: nm.map((mm => (0, hm.jsx)(Ph, {
            labelKey: Dh(mm),
            isSelected: Xm === mm,
            onSelect: () => {
              Cm(mm)
            },
            setHovered: Zm,
            children: (0, hm.jsx)(Bh, {
              category: mm
            })
          }, null !== mm && void 0 !== mm ? mm : "all")))
        }), (0, hm.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, hm.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [fm, !zm && (0, hm.jsx)(Lh, {
              categories: nm,
              selectedCategory: Xm,
              onSelect: Cm
            })]
          }), Gm]
        })]
      })
    }));

    function hh(mm) {
      var Hm;
      return null !== (Hm = (0, lD.i)(mm)) && void 0 !== Hm ? Hm : ""
    }

    function bh(mm, Hm, Um) {
      let {
        publicLobby: dm,
        shownInGame: xm
      } = Hm;
      const Am = mm.toLowerCase(),
        Dm = (0, ID.creativeItemIds)(),
        Bm = mm => {
          var Hm;
          const Am = Dm[mm];
          return !(0, ID.itemIsDisabled)(Am, dm, null === (Hm = xm[hh(Am)]) || void 0 === Hm || Hm, Um)
        };
      if ("" === Am) return Dm.map(((mm, Hm) => Hm)).filter((mm => !(0, ID.showOnlyInCreativeSearch)(Dm[mm]))).filter(Bm);
      const Pm = function(mm, Hm) {
        const Um = [],
          dm = [],
          xm = [];
        for (const [Am, Dm] of mm.entries()) Dm === Hm ? Um.push(Am) : dh(Dm, Hm) ? dm.push(Am) : Dm.includes(Hm) && xm.push(Am);
        return [...Um, ...dm, ...xm]
      }(Dm.map((mm => hh(mm).toLowerCase())), Am);
      for (const [Lm, Fm] of(0, ID.creativeAltNames)())
        for (const mm of Fm)
          if (mm.toLowerCase().includes(Am)) {
            const mm = Dm.indexOf(Lm);
            Pm.includes(mm) || Pm.push(mm)
          } return Pm.filter(Bm)
    }
    var ah = Um(40038);

    function kh(mm) {
      return mm > bH.i
    }

    function Rh(mm) {
      const Hm = mm / 2,
        Um = [];
      for (let dm = 0; dm < Hm / 6; dm++)
        for (let mm = 0; mm < 12; mm++) {
          const xm = mm < 6 ? 0 : Hm;
          Um.push(xm + 6 * dm + mm % 6)
        }
      return Um
    }

    function lh(mm) {
      let {
        numSlots: Hm,
        renderSlot: Um
      } = mm;
      const {
        t: dm
      } = (0, Km.I)(), xm = (0, Am.useRef)(null);
      var Dm;
      return Dm = xm, (0, Am.useLayoutEffect)((() => {
        var mm;
        const Hm = null === (mm = Dm.current) || void 0 === mm ? void 0 : mm.closest(".InvenBody");
        if (!Hm) return;
        const Um = () => {
          Hm.style.zoom = "";
          const mm = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Um = window.innerWidth - 2 * mm,
            dm = Hm.getBoundingClientRect().width;
          dm > Um && (Hm.style.zoom = "" + Um / dm)
        };
        return Um(), window.addEventListener("resize", Um), () => {
          window.removeEventListener("resize", Um), Hm.style.zoom = ""
        }
      }), [Dm]), (0, hm.jsxs)("div", {
        ref: xm,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, hm.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: dm("doubleChest:title")
        }), (0, hm.jsx)("div", {
          className: "GridItemSlots",
          children: Rh(Hm).map((mm => Um(mm)))
        })]
      })
    }

    function Ih(mm) {
      let {
        VA: Hm,
        initialPasskey: Um
      } = mm;
      const {
        t: dm
      } = (0, Km.I)(), [xm, Dm] = (0, Am.useState)(Um), [Bm, Pm] = (0, Am.useState)(Um);
      (0, Am.useEffect)((() => {
        Dm(Um), Pm(Um)
      }), [...Hm]);
      return (0, hm.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, hm.jsx)("div", {
          className: "SmallTextBold",
          children: dm("ironChest:currentPasskey", {
            currentPasskey: xm.join("")
          })
        }), (0, hm.jsx)(lF, {
          className: "IronChestPasskeyEditor",
          pP: Bm,
          onPasskeyUpdated: Pm,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            km.gameBridge.send("changeIronChestPasskey", {
              pos: [...Hm],
              pP: [...Bm]
            }), Dm([...Bm])
          }
        })]
      })
    }

    function Nh(mm, Hm) {
      return "Iron" === mm.type && mm.ironChest.ownerDbId === Hm
    }

    function sh(mm) {
      let {
        variation: Hm,
        canCraft: Um,
        show: dm,
        creativeMounted: xm,
        specialItemRef: Am,
        draggedInfo: Dm,
        getSetHovering: Pm,
        getPointerDownForIdx: Lm,
        getPointerUpForIdx: Fm,
        enchantingTablePosition: bm,
        enchantingTableBlockName: am,
        selectedCraftable: km,
        dispatchSelectedCraftable: Rm,
        creativeScrollDiv: lm,
        creativeSearchVal: Im,
        setCreativeSearchVal: Nm,
        creativeCategory: sm,
        setCreativeCategory: pm,
        onCraft: Mm
      } = mm;
      const {
        userContext: Qm
      } = (0, Ox.e)(), {
        t: qm
      } = (0, Km.I)(), cm = (0, Om.g)("inventory", (mm => mm.chest)), Xm = (0, Om.g)("inventory", (mm => mm.player.length)), tm = (0, Om.g)("inventory", (mm => mm.creative));
      if (0 === Xm) return null;
      let jm, Zm;
      const Cm = mm => {
          const Hm = Xm + mm;
          return (0, hm.jsx)(HH, {
            idx: Hm,
            draggedInfo: Dm,
            specialItemInfo: Am.current,
            setHovered: Pm(Hm),
            pointerDown: Lm(Hm),
            pointerUp: Fm(Hm)
          }, Hm)
        },
        nm = cm ? (0, ah.d)(cm.type) : null;
      if (nm) jm = Bm()("InvenLeftSideChestCustom", nm.className), Zm = (0, hm.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: nm.render({
          VA: cm.pos,
          renderSlot: Cm
        })
      });
      else if (cm) {
        const mm = cm.pos,
          Hm = "Iron" === cm.type || "Moonstone" === cm.type ? cm.type : "Standard";
        jm = `InvenLeftSideChest${Hm}`;
        const Um = kh(cm.numSlots);
        Zm = (0, hm.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Nh(cm, Qm.whamm) && (0, hm.jsx)(Ih, {
            VA: mm,
            initialPasskey: cm.ironChest.pP
          }), Um && (0, hm.jsx)(lh, {
            numSlots: cm.numSlots,
            renderSlot: Cm
          }), !Um && (0, hm.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, hm.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: qm("Moonstone" === Hm ? "item:moonstoneChest" : "Iron" === Hm ? "item:ironChest" : "item:chest")
            }), (0, hm.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(cm.numSlots).fill(0).map(((mm, Hm) => Cm(Hm)))
            })]
          })]
        })
      } else if (!tm || Hm && Um)
        if (Um && "Enchanting Table" === Hm) jm = `InvenLeftSide${(null!==am&&void 0!==am?am:"").replace(/ /gi,"")}`, Zm = (0, hm.jsx)(KF, {
          specialItemInfo: Am.current,
          setHovered: Pm,
          pointerDown: Lm(fm),
          pointerUp: Fm(fm),
          enchantingTablePosition: bm,
          enchantingTableBlockName: am
        });
        else if (Um && "Salvaging Table" === Hm) jm = "InvenLeftSideSalvagingTable", Zm = (0, hm.jsx)(qF, {
        specialItemInfo: Am.current,
        setSpecialItemInfo: mm => {
          Am.current = mm
        },
        setHovered: Pm,
        pointerDown: Lm(fm),
        pointerUp: Fm(fm)
      });
      else {
        if (!Um) return null;
        jm = `InvenLeftSide${(null!==Hm&&void 0!==Hm?Hm:"HandCrafting").replace(/ /gi,"")}`, Zm = (0, hm.jsx)(wF, {
          show: dm,
          onCraft: Mm,
          craftingStation: Hm,
          selectedCraftable: km,
          dispatchSelectedCraftable: Rm,
          setHovered: Pm()
        })
      } else jm = "InvenLeftSideCreative", Zm = xm ? (0, hm.jsx)(Fh, {
        creativeScrollDiv: lm,
        playerInvenNumSlots: Xm,
        getSetHoveringForIdx: Pm,
        getPointerDownForIdx: Lm,
        getPointerUpForIdx: Fm,
        creativeSearchVal: Im,
        setCreativeSearchVal: Nm,
        creativeCategory: sm,
        setCreativeCategory: pm,
        show: dm
      }) : null;
      const om = !!cm || Um && !!Hm;
      return (0, hm.jsx)(tx.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${jm}`,
        "data-pad-inventory-start": om ? "" : void 0,
        children: Zm
      })
    }
    var ph = Um(456),
      Mh = Um(24911),
      Kh = Um(24916),
      Qh = Um(24921);
    const qh = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Um(24926)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Kh
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Qh
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Um(24935)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: Mh
      }
    };

    function ch(mm) {
      const {
        sprite: Hm,
        image: Um
      } = qh[mm];
      return TL(Hm, zL.e.ITEM, Um)
    }

    function vh(mm) {
      let {
        draggedInfo: Hm,
        specialItemInfo: Um,
        craftFlyAnims: dm,
        getSetHovering: xm,
        getPointerDownForIdx: Am,
        getPointerUpForIdx: Dm,
        variation: Bm,
        canCraft: Pm,
        isNewSlot: Lm
      } = mm;
      const Fm = (0, Om.g)("inventory", (mm => mm.player.length));
      return 0 === Fm ? null : (0, hm.jsxs)(tx.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, hm.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(ph.c.length).fill(0).map(((mm, bm) => {
            const am = Fm - ph.c.length + bm;
            return (0, hm.jsx)(HH, {
              idx: am,
              draggedInfo: Hm,
              specialItemInfo: Um,
              craftFlyHoldbackInfo: PH(dm, am),
              setHovered: xm(am),
              pointerDown: Am(am),
              pointerUp: Dm(am),
              defaultIconB64: ch(ph.c[bm]),
              variation: Pm ? Bm : void 0,
              showNewDot: Lm(am)
            }, am)
          }))
        }), (0, hm.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Fm - 10 - ph.c.length).fill(0).map(((mm, bm) => {
            const am = Fm - ph.c.length - bm - 1;
            return (0, hm.jsx)(HH, {
              idx: am,
              draggedInfo: Hm,
              specialItemInfo: Um,
              craftFlyHoldbackInfo: PH(dm, am),
              setHovered: xm(am),
              pointerDown: Am(am),
              pointerUp: Dm(am),
              variation: Pm ? Bm : void 0,
              showNewDot: Lm(am)
            }, am)
          }))
        })]
      })
    }
    var Xh = Um(6337);
    const th = {};

    function jh(mm, Hm) {
      var Um, dm, xm, Am, Dm, Bm, Pm, Lm;
      return mm.name === Hm.name && ((null === (Um = mm.attributes) || void 0 === Um || null === (dm = Um.customAttributes) || void 0 === dm ? void 0 : dm.stackKey) === (null === (xm = Hm.attributes) || void 0 === xm || null === (Am = xm.customAttributes) || void 0 === Am ? void 0 : Am.stackKey) && (!0 !== (null === (Dm = mm.attributes) || void 0 === Dm || null === (Bm = Dm.customAttributes) || void 0 === Bm ? void 0 : Bm.unstackable) && !0 !== (null === (Pm = Hm.attributes) || void 0 === Pm || null === (Lm = Pm.customAttributes) || void 0 === Lm ? void 0 : Lm.unstackable)))
    }

    function Zh(mm) {
      const {
        e: Hm,
        idx: Um
      } = mm, dm = (0, Gm.k)(mm.readInventory(), Um), xm = (0, Gm.s)(Hm); - 1 === Um ? function(mm, Hm) {
        const {
          draggedInfoRef: Um,
          removeItem: dm,
          removeDraggedInfoRef: xm,
          close: Am
        } = mm;
        if (Um.current) {
          const mm = Hm && Um.current.amount || 1;
          dm(Um.current.idx, mm, !0) && (Um.current.amount -= mm, Um.current.amount <= 0 && xm())
        } else Hm && Am()
      }(mm, xm) : Um === fm ? function(mm, Hm) {
        const {
          e: Um,
          draggedInfoRef: dm,
          specialItemRef: xm,
          moveAmtIntoSlot: Am,
          removeDraggedInfoRef: Dm
        } = mm;
        if ((0, Gm.C)(Um) && xm.current) xm.current = null;
        else if (dm.current && xm.current && (dm.current.idx === xm.current.idx || jh(dm.current, xm.current)) && dm.current.amount > 0 && xm.current.amount > 0 && xm.current.amount < kF.h.maxItemStackSize)
          if (dm.current.idx === xm.current.idx) {
            if (Hm) {
              const mm = Math.min(dm.current.amount, kF.h.maxItemStackSize - xm.current.amount);
              xm.current.amount += mm, dm.current.amount -= mm
            } else dm.current.amount--, xm.current.amount++;
            dm.current.amount <= 0 && Dm()
          } else if (Hm) {
          const mm = Math.min(dm.current.amount, kF.h.maxItemStackSize - xm.current.amount);
          Am(xm.current.idx, mm) && (xm.current.amount += mm)
        } else {
          Am(xm.current.idx, 1) && xm.current.amount++
        } else if (dm.current && !xm.current && !Hm && dm.current.amount > 0) dm.current.amount--, xm.current = {
          idx: dm.current.idx,
          name: dm.current.name,
          attributes: dm.current.attributes,
          amount: 1
        }, dm.current.amount <= 0 && Dm();
        else {
          const mm = dm.current;
          dm.current = xm.current, xm.current = mm
        }
      }(mm, xm) : (0, Gm.C)(Hm) ? function(mm, Hm) {
        var Um, dm;
        const {
          idx: xm,
          draggedInfoRef: Am,
          specialItemRef: Dm,
          canCraft: Bm,
          variation: Pm,
          swapSlots: Lm,
          moveIntoSlots: Fm
        } = mm;
        if (!Hm) return;
        let hm = Hm.amount;
        xm === (null === (Um = Am.current) || void 0 === Um ? void 0 : Um.idx) && (hm = Am.current.amount <= 0 ? 0 : Hm.amount - Am.current.amount);
        xm === (null === (dm = Dm.current) || void 0 === dm ? void 0 : dm.idx) && (hm = Dm.current.amount <= 0 ? 0 : Hm.amount - Dm.current.amount);
        if (0 === hm) return;
        const bm = mm.readInventory(),
          am = bm.player.length,
          km = bm.chest,
          Rm = am - ph.c.length,
          lm = () => {
            if (!(0, wm.n)()) return void Fm(10, Rm, xm, hm);
            const mm = mm => {
              const Um = (0, Gm.k)(bm, mm);
              return Um ? {
                amount: Um.amount,
                stacksWithMoved: jh(Um, Hm)
              } : null
            };
            for (const Hm of ((mm, Hm, Um, dm, xm) => {
                const Am = [];
                let Dm = dm;
                if (null !== dm) {
                  let Bm = 0;
                  for (let dm = Hm; dm < Um; dm++) {
                    const Hm = mm(dm);
                    null !== Hm && void 0 !== Hm && Hm.stacksWithMoved && null !== Hm.amount && Hm.amount > 0 && (Bm += Math.max(0, xm - Hm.amount))
                  }
                  const Pm = Math.min(dm, Bm);
                  if (Pm > 0 && (Am.push({
                      start: Hm,
                      end: Um,
                      amount: Pm
                    }), Dm = dm - Pm), Dm <= 0) return Am
                }
                for (let Bm = Um - 1; Bm >= Hm; Bm--)
                  if (null === mm(Bm)) {
                    Am.push({
                      start: Bm,
                      end: Bm + 1,
                      amount: Dm
                    });
                    break
                  } return Am
              })(mm, 10, Rm, hm, kF.h.maxItemStackSize)) Fm(Hm.start, Hm.end, xm, Hm.amount)
          };
        if (!Bm || "Enchanting Table" !== Pm && "Salvaging Table" !== Pm) {
          const Um = (0, Em.lb)(Hm.name),
            dm = Um ? (0, Em.hb)(Um) : null;
          if (!ph.c.includes(Um) || xm !== dm && (0, Gm.p)(bm, mm.itemInfo, dm, xm))
            if (km) {
              const [mm, Hm] = (0, Gm.A)(bm, xm);
              Fm(mm, Hm, xm, hm)
            } else bm.creative ? xm < 10 ? lm() : xm < am ? Fm(0, 10, xm, hm) : Fm(0, am - ph.c.length, xm, null !== Hm.amount ? kF.h.maxItemStackSize : null) : xm < 10 ? lm() : Fm(0, 10, xm, hm);
          else xm < am - ph.c.length || xm >= am ? !Lm(dm, xm) && (0, Gm.n)(bm, xm) && Fm(0, Rm, xm, hm) : (Fm(0, am - ph.c.length, dm, hm), UF.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else Dm.current = {
          idx: xm,
          name: Hm.name,
          attributes: Hm.attributes,
          amount: null !== Hm.amount ? hm : 0
        }
      }(mm, dm) : mm.draggedInfoRef.current ? function(mm, Hm, Um, dm) {
        const {
          draggedInfoRef: xm,
          specialItemRef: Am,
          moveAmtIntoSlot: Dm,
          swapSlots: Bm,
          removeItem: Pm,
          removeDraggedInfoRef: Lm
        } = mm, Fm = mm.readInventory(), hm = xm.current.idx;
        if (Um && (Hm === hm || jh(xm.current, Um)) && xm.current.amount > 0 && (0, Gm.d)(Um) > 0 && (Um.amount < kF.h.maxItemStackSize || Hm === hm)) dm ? Um.amount + xm.current.amount <= kF.h.maxItemStackSize || Hm === hm ? Dm(Hm, xm.current.amount) : Dm(Hm, kF.h.maxItemStackSize - Um.amount) : Dm(Hm, 1);
        else if (xm.current.amount > 0 && !Um) Dm(Hm, dm ? xm.current.amount : 1);
        else if (dm || Um || 0 === xm.current.amount)
          if ((0, Gm.n)(Fm, Hm)) {
            const mm = 0 === xm.current.amount ? 1 : xm.current.amount;
            Pm(xm.current.idx, mm, !1) && Lm()
          } else {
            var bm;
            const Um = (null === (bm = Am.current) || void 0 === bm ? void 0 : bm.idx) === Hm;
            if (Bm(Hm, xm.current.idx)) {
              const dm = mm.readInventory(),
                Dm = (0, Gm.k)(dm, hm),
                Bm = (0, Gm.n)(dm, xm.current.idx);
              if (Dm && xm.current.idx !== Hm && !Bm) {
                let mm = (0, Gm.d)(Dm);
                Um && (mm -= Am.current.amount), xm.current = Um && 0 === mm ? null : {
                  idx: xm.current.idx,
                  name: Dm.name,
                  attributes: Dm.attributes,
                  amount: mm
                }
              } else Lm()
            }
          }
        else Dm(Hm, 1)
      }(mm, Um, dm, xm) : function(mm, Hm, Um, dm) {
        var xm;
        const {
          draggedInfoRef: Am,
          specialItemRef: Dm
        } = mm;
        if (!Um) return;
        let Bm = (0, Gm.d)(Um);
        const Pm = (null === (xm = Dm.current) || void 0 === xm ? void 0 : xm.idx) === Hm;
        Pm && (Bm -= Dm.current.amount);
        dm || (Bm = Math.ceil(Bm / 2));
        Am.current = Pm && 0 === Bm ? null : {
          idx: Hm,
          name: Um.name,
          attributes: Um.attributes,
          amount: Bm
        }
      }(mm, Um, dm, xm)
    }

    function Ch(mm, Hm, Um) {
      return Math.round((Hm + mm) * Um) / Um - Hm
    }
    const nh = new WeakMap;

    function oh(mm) {
      const Hm = window.devicePixelRatio || 1,
        Um = nh.get(mm);
      if (Um && Um.pixelRatio === Hm && Um.width === window.innerWidth && Um.height === window.innerHeight) return Um;
      let dm = 0,
        xm = 0;
      const Am = mm.offsetParent;
      if (Am) {
        const mm = Am.getBoundingClientRect();
        dm = mm.left + Am.clientLeft, xm = mm.top + Am.clientTop
      }
      const Dm = {
        left: dm,
        top: xm,
        pixelRatio: Hm,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, RH.S)(document)
      };
      return nh.set(mm, Dm), Dm
    }

    function zh(mm, Hm, Um) {
      const {
        left: dm,
        top: xm,
        pixelRatio: Am
      } = oh(mm);
      return `translate(${Ch(Hm,dm,Am)}px, ${Ch(Um,xm,Am)}px)`
    }

    function Jh(mm) {
      const {
        halfRem: Hm
      } = oh(mm);
      return zh(mm, Hm, Hm)
    }

    function uh(mm, Hm) {
      return !!Hm && Hm.name === mm.name
    }

    function Th(mm) {
      return (0, Am.useMemo)((() => {
        const Hm = new Map;
        return function() {
          let Um = Hm.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Um && (Um = mm(...arguments), Hm.set(arguments.length <= 0 ? void 0 : arguments[0], Um)), Um
        }
      }), [mm])
    }
    var eh = Um(8555);

    function Sh(mm, Hm, Um) {
      let dm = 0,
        xm = null;
      const Am = () => {
        const Um = mm.slice(dm, dm + 12);
        return dm += Um.length, Hm(Um) && dm < mm.length
      };
      if (!Am()) return null;
      const Dm = () => {
        xm = function(mm) {
          let Hm = !1;
          const Um = (0, eh.A)((() => {
            Um(), queueMicrotask((() => {
              Hm || mm()
            }))
          }));
          return () => {
            Hm = !0, Um()
          }
        }((() => {
          xm = null;
          let mm = !1;
          try {
            mm = Am()
          } finally {
            mm ? Dm() : Um()
          }
        }))
      };
      return Dm(), {
        cancel: () => {
          var mm;
          null === (mm = xm) || void 0 === mm || mm(), xm = null
        }
      }
    }

    function rh(mm, Hm) {
      return Math.hypot(mm.x - Hm.x, mm.y - Hm.y) <= 24
    }

    function gh(mm, Hm) {
      const Um = mm.player.length;
      return !(Hm < 0) && (Hm < Um ? Hm < Um - ph.c.length : !!mm.chest && Hm < Um + mm.chest.numSlots)
    }

    function yh(mm, Hm, Um) {
      var dm, xm;
      const Am = (0, Gm.k)(mm, Hm.idx);
      if (!Am || null === Am.amount || Hm.amount <= 0 || !gh(mm, Hm.idx)) return null;
      const Dm = mm.player.length,
        Bm = !!(0, ah.d)(null !== (dm = null === (xm = mm.chest) || void 0 === xm ? void 0 : xm.type) && void 0 !== dm ? dm : null);
      if (Hm.idx >= Dm && Bm) return null;
      let Pm = kF.h.maxItemStackSize - Am.amount;
      const Lm = function(mm) {
          var Hm, Um;
          const dm = [],
            xm = mm.player.length + (null !== (Hm = null === (Um = mm.chest) || void 0 === Um ? void 0 : Um.numSlots) && void 0 !== Hm ? Hm : 0);
          for (let Am = 0; Am < xm; Am++) gh(mm, Am) && dm.push(Am);
          return dm
        }(mm).flatMap((dm => {
          const xm = (0, Gm.k)(mm, dm),
            Pm = dm >= Dm;
          return dm !== Hm.idx && dm !== (null === Um || void 0 === Um ? void 0 : Um.idx) && !(Bm && Pm) && !!xm && null !== xm.amount && xm.amount > 0 && jh(xm, Am) ? [{
            idx: dm,
            amount: xm.amount
          }] : []
        })),
        Fm = mm => mm >= kF.h.maxItemStackSize ? 1 : 0;
      Lm.sort(((mm, Hm) => Fm(mm.amount) - Fm(Hm.amount)));
      const hm = [];
      for (const am of Lm) {
        if (Pm <= 0) break;
        const mm = Math.min(am.amount, Pm);
        hm.push({
          from: am.idx,
          amount: mm
        }), Pm -= mm
      }
      if (0 === hm.length) return null;
      const bm = (null === Um || void 0 === Um ? void 0 : Um.idx) === Hm.idx ? Um.amount : 0;
      return {
        moves: hm,
        heldBase: Am.amount - bm
      }
    }

    function Eh(mm, Hm, Um, dm) {
      if (Hm.amount <= 0 || Um === (null === dm || void 0 === dm ? void 0 : dm.idx) || !gh(mm, Um) || (0, Gm.n)(mm, Hm.idx)) return null;
      const xm = (0, Gm.k)(mm, Um);
      var Am;
      if (Um === Hm.idx) return kF.h.maxItemStackSize - (xm ? (null !== (Am = xm.amount) && void 0 !== Am ? Am : 0) - Hm.amount : 0);
      if (!xm) return kF.h.maxItemStackSize;
      if (null === xm.amount || !jh(xm, Hm)) return null;
      const Dm = kF.h.maxItemStackSize - xm.amount;
      return Dm > 0 ? Dm : null
    }
    const Vh = "data-spread-amount";

    function Wh() {
      return km.gameBridge.latest("inventory")
    }
    const Oh = new WeakSet;

    function fh(mm, Hm, Um) {
      if (!uh(mm, Hm)) return null;
      const dm = Hm.amount - ((null === Um || void 0 === Um ? void 0 : Um.idx) === mm.idx ? Um.amount : 0);
      return function(mm) {
        return Oh.has(mm)
      }(mm) && dm < mm.amount ? dm > 0 ? dm : null : Hm.amount < mm.amount ? null : mm.amount
    }

    function Gh(mm) {
      return "mouse" === mm.pointerType && void 0 !== mm.pointerId && !(0, Gm.C)(mm)
    }

    function wh(mm) {
      return document.querySelectorAll(`[data-inven-idx="${mm}"]`)
    }

    function Yh(mm) {
      for (const Hm of mm) wh(Hm).forEach((mm => {
        mm.removeAttribute(Vh)
      }))
    }

    function ih(mm) {
      const {
        show: Hm
      } = mm, Um = (0, Am.useRef)(mm);
      Um.current = mm;
      const dm = (0, Am.useRef)(null),
        xm = (0, Am.useRef)(null),
        Dm = (0, Am.useRef)(null),
        Bm = (0, Am.useRef)(function() {
          let mm = null;
          return {
            Lb: Hm => {
              mm = {
                ...Hm,
                lifted: !1
              }
            },
            lift: (Hm, Um, dm, xm) => {
              var Am;
              (null === (Am = mm) || void 0 === Am ? void 0 : Am.pointerId) === Hm && (xm === mm.idx && rh(mm, {
                x: Um,
                y: dm
              }) ? mm.lifted = !0 : mm = null)
            },
            take: Hm => {
              const Um = mm;
              if (mm = null, null === Um || void 0 === Um || !Um.lifted || Um.idx !== Hm.idx) return !1;
              const dm = Hm.timeStamp - Um.timeStamp;
              return dm >= 0 && dm <= 400 && rh(Um, Hm)
            },
            forget: () => {
              mm = null
            }
          }
        }()),
        Pm = (0, Am.useRef)([]),
        Lm = (0, Am.useRef)(null),
        Fm = (0, Am.useRef)(null),
        hm = (mm, Hm) => function(mm, Hm, Um, dm, xm) {
          if (0 === Um.length) return [];
          const Am = "even" === dm ? Math.floor(Hm.amount / Um.length) : 1;
          return Um.map((Um => {
            var dm;
            return {
              idx: Um,
              amount: Math.min(Am, null !== (dm = Eh(mm, Hm, Um, xm)) && void 0 !== dm ? dm : 0)
            }
          })).filter((mm => mm.amount > 0))
        }(Wh(), Hm, mm.slots, mm.mode, Um.current.specialItemRef.current),
        bm = (0, Am.useCallback)((() => {
          var mm;
          const Hm = xm.current;
          return xm.current = null, null === (mm = Dm.current) || void 0 === mm || mm.remove(), Dm.current = null, Yh(Pm.current), Pm.current = [], Hm
        }), []),
        am = () => {
          Fm.current = null
        },
        Rm = (0, Am.useCallback)((() => {
          var mm;
          null === (mm = Fm.current) || void 0 === mm || mm.cancel(), Fm.current = null
        }), []),
        lm = mm => {
          const Hm = bm();
          null !== Hm && void 0 !== Hm && Hm.touch && (Lm.current = Hm.pointerId);
          const {
            draggedInfoRef: dm,
            click: xm,
            itemsMoveable: Am,
            moveAmtIntoSlot: Dm,
            rerender: Bm
          } = Um.current, Pm = dm.current;
          if (!Hm || !Pm || !Am) return;
          const km = mm ? Math.hypot(mm.clientX - Hm.press.clientX, mm.clientY - Hm.press.clientY) : 1 / 0,
            Rm = mm && mm.timeStamp - Hm.press.timeStamp <= 300 && km <= 8;
          if (Hm.iP && Rm && Nm(Hm.slots[0])) return;
          if (1 === Hm.slots.length) return void xm(Hm.press, Hm.slots[0]);
          const lm = hm(Hm, Pm).sort(((mm, Hm) => Number(mm.idx === Pm.idx) - Number(Hm.idx === Pm.idx)));
          Fm.current = Sh(lm, (mm => {
            if (dm.current !== Pm || !Um.current.itemsMoveable) return !1;
            for (const Hm of mm) dm.current && Dm(Hm.idx, Hm.amount);
            return Bm(), dm.current === Pm
          }), am)
        },
        Im = mm => {
          xm.current = mm;
          const Hm = mm => {
              var Hm;
              const dm = xm.current;
              if (!dm || mm.pointerId !== dm.pointerId || (0, ZF.r)(mm)) return;
              if (0 === (mm.buttons & (0 === dm.button ? 1 : 2))) return void lm(mm);
              const {
                draggedInfoRef: Am,
                specialItemRef: Dm
              } = Um.current, Bm = Am.current, Lm = null === (Hm = document.elementFromPoint(mm.clientX, mm.clientY)) || void 0 === Hm ? void 0 : Hm.closest("[data-inven-idx]"), Fm = Lm ? parseInt(Lm.getAttribute("data-inven-idx")) : NaN;
              Bm && !Number.isNaN(Fm) && function(mm, Hm, Um, dm, xm) {
                return !Um.includes(dm) && Um.length < Hm.amount && null !== Eh(mm, Hm, dm, xm)
              }(Wh(), Bm, dm.slots, Fm, Dm.current) && (dm.slots.push(Fm), (mm => {
                Yh(Pm.current);
                const Hm = Um.current.draggedInfoRef.current,
                  dm = Hm && mm.slots.length >= 2 ? hm(mm, Hm) : [];
                for (const Um of dm) wh(Um.idx).forEach((mm => {
                  mm.setAttribute(Vh, String(Um.amount))
                }));
                Pm.current = dm.map((mm => mm.idx))
              })(dm))
            },
            dm = mm => {
              const Hm = xm.current;
              mm.pointerId === (null === Hm || void 0 === Hm ? void 0 : Hm.pointerId) && (Hm.touch && "pointercancel" === mm.type ? bm() : lm(mm))
            },
            Am = () => {
              var mm;
              if (null !== (mm = xm.current) && void 0 !== mm && mm.touch) return Lm.current = xm.current.pointerId, void bm();
              lm()
            },
            Bm = mm => {
              mm.preventDefault()
            };
          document.addEventListener("pointermove", Hm, !0), document.addEventListener("pointerup", dm, !0), document.addEventListener("pointercancel", dm, !0), document.addEventListener("dragstart", Bm, !0), window.addEventListener("blur", Am), Dm.current = {
            remove: () => {
              document.removeEventListener("pointermove", Hm, !0), document.removeEventListener("pointerup", dm, !0), document.removeEventListener("pointercancel", dm, !0), document.removeEventListener("dragstart", Bm, !0), window.removeEventListener("blur", Am)
            }
          }
        },
        Nm = mm => {
          var Hm, dm;
          const {
            draggedInfoRef: xm,
            specialItemRef: Am,
            rerender: Dm
          } = Um.current, Bm = xm.current;
          if (!Bm || Bm.idx !== mm) return !1;
          const Pm = yh(Wh(), Bm, Am.current);
          if (!Pm) return !1;
          let Lm = 0;
          const hm = (null !== (Hm = null === (dm = (0, Gm.k)(Wh(), mm)) || void 0 === dm ? void 0 : dm.amount) && void 0 !== Hm ? Hm : 0) - Pm.heldBase;
          return Fm.current = Sh(Pm.moves, (Hm => {
            if (xm.current !== Bm || !Um.current.itemsMoveable) return !1;
            const dm = Lm;
            for (const Um of Hm) Am = mm, Fm = Um.from, bm = Um.amount, km.gameBridge.send("moveInventoryItem", {
              from: Fm,
              to: Am,
              amount: bm
            }) && (Lm += Um.amount);
            var Am, Fm, bm, am, Rm;
            Lm > dm && (Bm.amount = (null !== (am = null === (Rm = (0, Gm.k)(Wh(), mm)) || void 0 === Rm ? void 0 : Rm.amount) && void 0 !== am ? am : Pm.heldBase + Lm) - hm, Oh.add(Bm), Dm());
            return Lm > dm
          }), am), Lm > 0
        },
        sm = (mm, Hm) => !!Nm(Hm) && (Lm.current = mm.pointerId, !0),
        pm = (mm, Hm) => {
          var Am;
          const {
            draggedInfoRef: Dm,
            specialItemRef: Pm,
            click: hm
          } = Um.current, bm = function(mm) {
            return (0, Gm.u)(mm) && void 0 !== mm.pointerId && !(0, Gm.C)(mm)
          }(mm);
          if (Lm.current = null, Fm.current && (Gh(mm) || bm)) return void(bm && (Lm.current = mm.pointerId));
          if (!Gh(mm) && !bm || Hm < 0 || xm.current) return dm.current = null, Bm.current.forget(), void hm(mm, Hm);
          const am = dm.current;
          dm.current = null;
          const km = bm && 0 === mm.button ? {
              pointerId: mm.pointerId,
              idx: Hm,
              x: mm.clientX,
              y: mm.clientY,
              timeStamp: mm.timeStamp
            } : null,
            Rm = null !== km && Bm.current.take(km);
          km || Bm.current.forget();
          const lm = !bm && 0 === mm.button && (null === am || void 0 === am ? void 0 : am.idx) === Hm && mm.timeStamp - am.timeStamp <= 300,
            pm = Dm.current;
          if (Rm && (null === pm || void 0 === pm ? void 0 : pm.idx) === Hm && sm(mm, Hm)) return;
          if (pm && (bm ? 0 === mm.button : 0 === mm.button || 2 === mm.button) && null !== Eh(Wh(), pm, Hm, Pm.current)) return void Im({
            pointerId: mm.pointerId,
            button: mm.button,
            mode: 0 === mm.button ? "even" : "one",
            slots: [Hm],
            press: mm,
            touch: bm,
            iP: lm
          });
          if (lm && Nm(Hm)) return;
          hm(mm, Hm);
          const Mm = !pm && (null === (Am = Dm.current) || void 0 === Am ? void 0 : Am.idx) === Hm;
          if (!bm && Mm && 0 === mm.button && (dm.current = {
              idx: Hm,
              timeStamp: mm.timeStamp
            }), km && Mm) {
            if (Rm && sm(mm, Hm)) return;
            Bm.current.Lb(km)
          }
        },
        Mm = (0, Am.useRef)(pm);
      Mm.current = pm;
      const Km = (0, Am.useCallback)(((mm, Hm) => {
        Mm.current(mm, Hm)
      }), []);
      (0, Am.useEffect)((() => {
        if (!Hm) return;
        const mm = Bm.current,
          Um = Hm => {
            var Um;
            const dm = null === (Um = document.elementFromPoint(Hm.clientX, Hm.clientY)) || void 0 === Um ? void 0 : Um.closest("[data-inven-idx]");
            mm.lift(Hm.pointerId, Hm.clientX, Hm.clientY, dm ? parseInt(dm.getAttribute("data-inven-idx")) : NaN)
          },
          dm = () => {
            mm.forget()
          };
        return document.addEventListener("pointerup", Um, !0), document.addEventListener("pointercancel", dm, !0), () => {
          document.removeEventListener("pointerup", Um, !0), document.removeEventListener("pointercancel", dm, !0)
        }
      }), [Hm]), (0, Am.useEffect)((() => (Hm || (bm(), Rm(), dm.current = null, Bm.current.forget()), () => {
        bm(), Rm()
      })), [Hm, bm, Rm]);
      const Qm = (0, Am.useCallback)((() => null !== xm.current || null !== Fm.current), []),
        qm = (0, Am.useCallback)((mm => Lm.current === mm), []);
      return {
        slotPress: Km,
        spreadPending: Qm,
        consumeSpreadRelease: (0, Am.useCallback)((mm => {
          const Hm = Lm.current === mm;
          return Hm && (Lm.current = null), Hm
        }), []),
        touchPressConsumed: qm,
        cancelTouchSpread: (0, Am.useCallback)((() => {
          var mm;
          null !== (mm = xm.current) && void 0 !== mm && mm.touch && bm()
        }), [bm])
      }
    }

    function mb() {
      return km.gameBridge.latest("inventory")
    }

    function Hb(mm, Hm, Um) {
      return km.gameBridge.send("removeInventoryItem", {
        slot: mm,
        amount: Hm,
        drop: Um
      })
    }

    function Ub(mm) {
      return (0, Gm.h)(mm, km.gameBridge.latest("itemInfo"), km.gameBridge.latest("stationItems").enchantable)
    }

    function db(mm) {
      let {
        show: Hm,
        close: Um,
        canCraft: dm,
        variation: xm,
        inventoryItemsMoveable: Dm,
        setCraftFlyAnims: Bm
      } = mm;
      (0, Om.h)("itemInfo");
      const [Pm, Lm] = (0, Am.useState)(null), [Fm, hm] = (0, Am.useState)(null), [bm, am] = (0, Am.useState)(!1), Rm = (0, Am.useRef)(null), lm = (0, Am.useRef)(null), Im = (0, Am.useRef)(null), Nm = (0, Am.useRef)(null), [sm, pm] = (0, Am.useReducer)((mm => mm + 1), 0), Mm = (0, Am.useCallback)((() => {
        Hm && pm()
      }), [Hm, pm]), Km = (0, Am.useCallback)((() => {
        lm.current = null, rm.current = null, Mm()
      }), [Mm]), Qm = (0, Am.useCallback)(((mm, Hm) => {
        Bm((Um => Um.map((Um => "ingredient" === Um.kind ? Um : Um.ZP === mm ? {
          ...Um,
          ZP: Hm,
          to: (0, Gm.e)(Hm)
        } : Um.ZP === Hm ? {
          ...Um,
          ZP: mm,
          to: (0, Gm.e)(mm)
        } : Um))))
      }), [Bm]), qm = (0, Am.useCallback)(((mm, Hm) => {
        const Um = Vm.current;
        if (Um.x = mm, Um.y = Hm, Rm.current) !Wm.current.isTouch || Wm.current.itemBeingDragged && !rm.current ? (Rm.current.style.transform = zh(Rm.current, Um.x, Um.y), am(Wm.current.isTouch && !rm.current)) : (Rm.current.style.transform = Jh(Rm.current), am(!0));
        else if (Nm.current) {
          const Um = Nm.current;
          let dm = mm + 10,
            xm = Hm + 10;
          const Am = Um.offsetWidth,
            Dm = Um.offsetHeight;
          dm + Am > window.innerWidth && (dm = mm - Am - 10), xm + Dm > window.innerHeight && (xm = Hm - Dm - 10), dm < 0 && (dm = 0), xm < 0 && (xm = 0), Nm.current.style.transform = `translate(${dm}px, ${xm}px)`
        }
      }), []), cm = (0, Am.useCallback)((mm => (Hm, Um, dm) => {
        if (Lm(Hm && void 0 !== mm ? mm : null), Hm) {
          if (void 0 === mm && !Um) return void
          function(mm, Hm) {
            const Um = new Date;
            console.error(`${Um.getUTCHours()}:${Um.getUTCMinutes()}:${Um.getUTCSeconds()}`, mm, Hm, null === Hm || void 0 === Hm ? void 0 : Hm.stack), (0, Xh.logError)("warning", `${mm}\n ${Hm} "\n" ${null===Hm||void 0===Hm?void 0:Hm.stack}`);
            const dm = mm + Hm + (null === Hm || void 0 === Hm ? void 0 : Hm.stack);
            dm in th || ((0, Xh.logError)("error", `${mm}\n ${Hm} "\n" ${null===Hm||void 0===Hm?void 0:Hm.stack}`), th[dm] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== mm) {
            var xm;
            const Hm = mb();
            let Um;
            if (Um = mm === fm ? Im.current ? (0, Gm.k)(Hm, Im.current.idx) : null : (0, Gm.k)(Hm, mm), !Um) return void hm(null);
            if ((null === (xm = Im.current) || void 0 === xm ? void 0 : xm.idx) === mm) {
              if (0 === (0, Gm.d)(Um) - Im.current.amount) return void hm(null)
            }
            hm(Ub(Um))
          } else hm({
            name: Um.name,
            desc: Um.desc,
            fontStyle: "normal"
          })
        } else hm(null);
        dm && setTimeout((() => {
          qm(dm.pageX, dm.pageY)
        }), 0)
      }), [qm]), Xm = Th(cm), tm = (0, Am.useCallback)(((mm, Hm) => {
        const Um = km.gameBridge.send("moveInventoryItem", {
          from: lm.current.idx,
          to: mm,
          amount: Hm
        });
        return Um ? (lm.current.amount -= Hm, lm.current.amount <= 0 && Km()) : console.error("moveInventoryItem failed"), Um
      }), [Km]), jm = (0, Am.useCallback)(((mm, Hm) => {
        const Um = Im.current,
          dm = null === Um || void 0 === Um ? void 0 : Um.idx;
        Um && (Um.idx = function(mm, Hm, Um) {
          return mm === Hm ? Um : mm === Um ? Hm : mm
        }(dm, mm, Hm));
        const xm = km.gameBridge.send("swapInventorySlots", {
          a: mm,
          b: Hm
        });
        return xm ? Qm(mm, Hm) : Um && (Um.idx = dm), xm
      }), [Qm]), Zm = (0, Am.useCallback)(((mm, Hm, Um, dm) => {
        const xm = km.gameBridge.send("quickMoveInventoryItem", {
          slot: Um,
          start: mm,
          end: Hm,
          amount: dm
        });
        null !== xm && Qm(Um, xm)
      }), [Qm]), Cm = (0, Am.useCallback)(((mm, Hm) => {
        var Am;
        ((mm, Hm, Um) => {
          const dm = mm - (Um - ph.c.length);
          return !(!Hm || dm < 0 || dm >= ph.c.length) && (0, Em.lb)(Hm) !== ph.c[dm]
        })(Hm, null === (Am = lm.current) || void 0 === Am ? void 0 : Am.name, mb().player.length) || (Zh({
          e: mm,
          idx: Hm,
          readInventory: mb,
          itemInfo: km.gameBridge.latest("itemInfo"),
          draggedInfoRef: lm,
          specialItemRef: Im,
          moveAmtIntoSlot: tm,
          swapSlots: jm,
          moveIntoSlots: Zm,
          removeItem: Hb,
          removeDraggedInfoRef: Km,
          close: Um,
          canCraft: dm,
          variation: xm
        }), Mm())
      }), [dm, Um, tm, Zm, Km, jm, xm, Mm]), nm = {
        show: Hm,
        draggedInfoRef: lm,
        specialItemRef: Im,
        click: Cm,
        itemsMoveable: Dm,
        moveAmtIntoSlot: tm
      }, {
        slotPress: om,
        spreadPending: zm,
        consumeSpreadRelease: Jm,
        touchPressConsumed: um,
        cancelTouchSpread: Tm
      } = ih({
        ...nm,
        rerender: Mm
      }), em = (0, Am.useRef)(0), Sm = (0, Am.useRef)(null), rm = (0, Am.useRef)(null), gm = (0, Am.useRef)(null), ym = (0, Am.useRef)(new Set), Vm = (0, Am.useRef)({
        x: 0,
        y: 0
      }), Wm = (0, Am.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), wm = (0, Am.useCallback)((() => (gm.current = null, Wm.current.itemBeingDragged = !1, clearTimeout(Sm.current), !!rm.current && (rm.current = null, Mm(), !0))), [Mm]), Ym = (0, Am.useCallback)((() => {
        wm(), ym.current.clear(), Tm()
      }), [wm, Tm]);
      (0, Am.useEffect)((() => {
        Ym()
      }), [Hm]), (0, Am.useEffect)((() => {
        if (!Hm) return;
        const mm = mm => {
          var Hm;
          mm.isPrimary && mm.pointerType === (null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.type) && Ym()
        };
        return document.addEventListener("pointerdown", mm, !0), () => {
          document.removeEventListener("pointerdown", mm, !0)
        }
      }), [Hm, Ym]);
      const im = mm => void 0 !== mm && (ym.current.has(mm) || null !== gm.current && mm !== gm.current.id),
        mH = mm => {
          Wm.current.isTouch = (0, Gm.u)(mm)
        },
        HH = Th((0, Am.useCallback)((mm => Hm => {
          const dm = (0, Gm.u)(Hm);
          if (dm || qm(Hm.pageX, Hm.pageY), Dm)
            if (im(Hm.pointerId)) void 0 !== Hm.pointerId && ym.current.add(Hm.pointerId);
            else {
              if (mH(Hm), dm) {
                em.current = Hm.timeStamp, Wm.current.itemBeingDragged = !0, gm.current = {
                  id: Hm.pointerId,
                  type: Hm.pointerType
                };
                const Um = (0, Gm.k)(mb(), mm);
                if (Um && Um.amount && Um.amount > 0) {
                  const Um = Hm.pageX,
                    dm = Hm.pageY,
                    xm = Vm.current.x,
                    Am = Vm.current.y;
                  clearTimeout(Sm.current), Sm.current = setTimeout((() => {
                    if (lm.current && lm.current.idx === mm && (Math.abs(Um - Vm.current.x) < 20 && Math.abs(dm - Vm.current.y) < 20 || xm === Vm.current.x && Am === Vm.current.y) && Wm.current.itemBeingDragged && !zm() && !um(Hm.pointerId)) {
                      const mm = mb(),
                        Um = mm.creative && !mm.chest && lm.current.idx >= kF.h.numInvenSlots && null !== (0, Gm.k)(mm, lm.current.idx).amount ? kF.h.maxItemStackSize : lm.current.amount;
                      rm.current = {
                        initTouchX: Hm.pageX,
                        initTouchY: Hm.pageY,
                        maxAmount: Um
                      }, lm.current.amount = Math.ceil(lm.current.amount / 2), Rm.current.style.transform = Jh(Rm.current), am(!0), Mm()
                    }
                  }), 500)
                }
              }
              om(Hm, mm)
            }
          else - 1 === mm && (0, Gm.s)(Hm) && Um()
        }), [qm, Cm, om, zm, um, Dm, Um, Mm])),
        UH = Th((0, Am.useCallback)((mm => mm => {
          if (im(mm.pointerId)) return;
          const Hm = (0, Gm.u)(mm);
          if (mH(mm), wm()) return;
          const Um = Hm && Jm(mm.pointerId);
          if (Hm && !Um && Dm && lm.current && mm.timeStamp - em.current > 150) {
            const Hm = function(mm, Hm, Um) {
              var dm;
              const xm = mm.elementFromPoint(Hm, Um);
              return null !== xm && xm.classList.contains(YF) ? null !== (dm = mm.elementsFromPoint(Hm, Um).find((mm => !mm.classList.contains(YF)))) && void 0 !== dm ? dm : null : xm
            }(document, mm.clientX, mm.clientY);
            if (null !== Hm) {
              const Um = Hm.getAttribute("data-inven-idx");
              null !== Um ? Cm(mm, parseInt(Um)) : Hm.classList.contains("InventoryBackgroundScreen") && Cm(mm, -1)
            }
          }
          qm(mm.pageX, mm.pageY)
        }), [qm, Cm, wm, Jm, Dm]));
      (0, Am.useEffect)((() => {
        let mm;
        const Um = ["pointerup", "pointercancel"],
          dm = mm => {
            var Hm;
            ym.current.has(mm.pointerId) ? setTimeout((() => {
              ym.current.delete(mm.pointerId)
            }), 0) : mm.pointerId === (null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.id) && setTimeout((() => {
              var Hm;
              (null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.id) === mm.pointerId && wm()
            }), 0)
          };
        if (Hm) {
          for (const mm of Um) document.addEventListener(mm, dm, !0);
          if (!Wm.current.isTouch) {
            const mm = Vm.current;
            qm(mm.x, mm.y)
          }
          mm = mm => {
            var Hm;
            mm.preventDefault(), im(mm.pointerId) || (mH(mm), qm(mm.pageX, mm.pageY), rm.current && mm.pointerId === (null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.id) && (mm => {
              if (!lm.current) return rm.current = null, void Mm();
              const {
                initTouchX: Hm,
                maxAmount: Um
              } = rm.current, dm = (mm.pageX - Hm) * rm.current.maxAmount / 160, xm = Math.ceil(Um / 2) + Math.ceil(dm);
              lm.current.amount = Math.min(Um, Math.max(1, xm)), Mm()
            })(mm))
          }, document.addEventListener("pointermove", mm, !0)
        }
        return () => {
          document.removeEventListener("pointermove", mm, !0);
          for (const mm of Um) document.removeEventListener(mm, dm, !0)
        }
      }));
      const dH = (0, Am.useCallback)((() => {
          const mm = lm.current;
          if (mm) {
            const Hm = fh(mm, (0, Gm.k)(mb(), mm.idx), Im.current);
            null === Hm ? Km() : mm.amount = Hm
          }
        }), [Km]),
        xH = (0, Am.useCallback)((() => {
          const mm = lm.current;
          if (mm) {
            const Hm = (0, Gm.k)(mb(), mm.idx);
            uh(mm, Hm) && (mm.attributes = Hm.attributes)
          }
        }), []);
      return {
        draggedDomRef: Rm,
        draggedInfoRef: lm,
        specialItemRef: Im,
        hoverInfoDomRef: Nm,
        longHoldSplitInfoRef: rm,
        currHoveredIdx: Pm,
        currHoveredDisplayInfo: Fm,
        displayDraggedItemName: bm,
        forceRerenderIfVisible: Mm,
        removeDraggedInfoRef: Km,
        checkDraggedItemConsistencyWithInven: dH,
        refreshDraggedAttributes: xH,
        swapSlots: jm,
        getPointerDownForIdx: HH,
        getPointerUpForIdx: UH,
        getSetHovering: Xm,
        setCurrHoveredDisplayInfo: hm,
        moveFollowerTo: qm
      }
    }
    class xb {
      constructor(mm) {
        this.snapshot = [], this.newSlots = new Set, this.update(mm, !1)
      }
      update(mm, Hm) {
        const Um = mm.map((mm => {
          var Hm;
          return mm ? {
            name: mm.name,
            amount: null !== (Hm = mm.amount) && void 0 !== Hm ? Hm : 1
          } : null
        }));
        Um.forEach(((mm, Um) => {
          const dm = this.snapshot[Um],
            xm = (null === mm || void 0 === mm ? void 0 : mm.name) !== (null === dm || void 0 === dm ? void 0 : dm.name);
          (!mm || xm || mm.amount < dm.amount) && this.newSlots.delete(Um), Hm && mm && (xm || mm.amount > dm.amount) && this.newSlots.add(Um)
        })), this.snapshot = Um
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(mm) {
        return this.newSlots.has(mm)
      }
    }
    const Ab = (mm, Hm, Um) => ({
        button: Hm,
        shiftKey: Um,
        pageX: mm.clientX,
        pageY: mm.clientY,
        clientX: mm.clientX,
        clientY: mm.clientY,
        pointerType: "mouse"
      }),
      Db = mm => {
        const Hm = (0, Am.useRef)(mm);
        Hm.current = mm, (0, Am.useEffect)((() => {
          if (!mm.show) return;
          const Um = (mm, Um, dm, xm) => {
              const {
                getPointerDownForIdx: Am,
                getPointerUpForIdx: Dm
              } = Hm.current;
              Am(mm)(Ab(Um, dm, xm)), Dm(mm)(Ab(Um, dm, xm))
            },
            dm = {
              primary: (mm, Hm) => {
                Um(mm, Hm, 0, !1)
              },
              secondary: (mm, Hm) => {
                Um(mm, Hm, 2, !1)
              },
              quickMove: (mm, Hm) => {
                Um(mm, Hm, 0, !0)
              },
              dropHeld: (mm, Um) => {
                Hm.current.getPointerDownForIdx(-1)(Ab(Um, mm ? 0 : 2, !1))
              },
              dropSlot: (mm, Um) => {
                Hm.current.dropFromIdx(mm, Um)
              },
              swapWithHotbar: (mm, Um) => {
                Hm.current.swapWithHotbar(mm, Um)
              },
              cancel: () => {
                Hm.current.removeDraggedInfoRef()
              },
              isHolding: () => !!Hm.current.draggedInfoRef.current,
              hasItemAt: mm => {
                const {
                  draggedInfoRef: Um,
                  specialItemRef: dm
                } = Hm.current;
                if (mm === fm) return !!dm.current;
                const xm = (0, Gm.k)(km.gameBridge.latest("inventory"), mm);
                return !!xm && ((mm, Hm, Um) => im(Hm, Um.map((Hm => Ym(Hm, mm)))))(mm, (0, Gm.d)(xm), [Um.current, dm.current]).shown
              },
              hover: (mm, Um) => {
                const {
                  moveFollowerTo: dm,
                  getSetHovering: xm
                } = Hm.current;
                dm(Um.clientX, Um.clientY), xm(null !== mm && void 0 !== mm ? mm : void 0)(null !== mm, void 0, {
                  pageX: Um.clientX,
                  pageY: Um.clientY
                })
              },
              moveTo: mm => {
                Hm.current.moveFollowerTo(mm.clientX, mm.clientY)
              },
              close: () => {
                Hm.current.close()
              }
            };
          return (0, iL.k)(dm)
        }), [mm.show])
      };

    function Bb(mm, Hm) {
      return !!mm.chest && !!(0, Gm.k)(mm, Hm) && gh(mm, Hm)
    }

    function Pb(mm, Hm, Um) {
      const dm = mm.chest,
        xm = (0, Gm.k)(mm, Hm);
      if (!dm || !xm || !Bb(mm, Hm)) return null;
      if (Um) {
        const [Um, dm] = (0, Gm.A)(mm, Hm);
        return {
          kind: "push",
          slot: Hm,
          start: Um,
          end: dm,
          amount: null === xm.amount ? null : 1
        }
      }
      if (null === xm.amount || xm.amount >= kF.h.maxItemStackSize || (0, ah.d)(dm.type)) return null;
      const Am = mm.player.length,
        Dm = Hm < Am ? (Bm = Am, (kh(Pm = dm.numSlots) ? Rh(Pm) : Array.from({
          length: Pm
        }, ((mm, Hm) => Hm))).reverse().map((mm => Bm + mm))) : function(mm) {
          const Hm = mm - ph.c.length,
            Um = [];
          for (let dm = 9; dm >= 0; dm--) Um.push(dm);
          for (let dm = 10; dm < Hm; dm++) Um.push(dm);
          return Um
        }(Am);
      var Bm, Pm;
      const Lm = Dm.find((Hm => {
        const Um = (0, Gm.k)(mm, Hm);
        return null !== Um && null !== Um.amount && Um.amount > 0 && jh(Um, xm)
      }));
      return void 0 === Lm ? null : {
        kind: "pull",
        from: Lm,
        to: Hm
      }
    }
    class Lb {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(mm, Hm, Um, dm) {
        if (0 === mm) return 0;
        const xm = mm > 0 ? 1 : -1;
        let Am = null;
        const Dm = Math.abs(mm) >= 1;
        return 1 === Hm && Dm ? (this.notchLines = Math.min(this.notchLines, Math.abs(mm)), Am = Math.abs(mm) / this.notchLines) : 0 !== Hm && 1 !== Hm && Dm ? Am = Math.abs(mm) : 0 === Hm && Um && Um % 120 === 0 && Um !== -3 * mm && (Am = Math.abs(Um) / 120), null !== Am ? xm * Math.min(10, Math.max(1, Math.round(Am))) : dm - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = dm, xm)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Fb(mm) {
      return "push" === mm.kind ? null !== km.gameBridge.send("quickMoveInventoryItem", {
        slot: mm.slot,
        start: mm.start,
        end: mm.end,
        amount: mm.amount
      }) : km.gameBridge.send("moveInventoryItem", {
        from: mm.from,
        to: mm.to,
        amount: 1
      })
    }

    function hb(mm) {
      let {
        show: Hm,
        itemsMoveable: Um,
        draggedInfoRef: dm,
        specialItemRef: xm
      } = mm;
      const Dm = (0, Am.useRef)(null);
      (0, Am.useEffect)((() => {
        if (!Hm || !Um) return;
        Dm.current ??= new Lb;
        const mm = Dm.current,
          Am = Hm => {
            if (Hm.shiftKey || Hm.ctrlKey || Hm.altKey || Hm.metaKey || (0, ZF.r)(Hm)) return;
            const Um = function(mm) {
              const Hm = mm instanceof Element ? mm.closest("[data-inven-idx]") : null;
              return Hm ? Number(Hm.getAttribute("data-inven-idx")) : null
            }(Hm.target);
            if (null === Um || !Bb(km.gameBridge.latest("inventory"), Um) || dm.current || xm.current) return void mm.reset();
            const Am = Hm.deltaMode;
            if (0 === Hm.deltaY) return;
            Hm.preventDefault();
            const Dm = Hm.wheelDeltaY,
              Bm = mm.take(Hm.deltaY, Am, Dm, Hm.timeStamp);
            for (let mm = 0; mm < Math.abs(Bm); mm++) {
              const mm = Pb(km.gameBridge.latest("inventory"), Um, Bm > 0);
              if (!mm || !Fb(mm)) break
            }
          };
        return window.addEventListener("wheel", Am, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Am, {
            capture: !0
          })
        }
      }), [Hm, Um, dm, xm])
    }
    var bb = Um(40110),
      ab = Um(5303),
      kb = Um(40125),
      Rb = Um(42356),
      lb = Um(930),
      Ib = Um(7091),
      Nb = Um(40092);
    new URLSearchParams(window.location.search);
    const sb = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var pb = Um(43265);
    var Mb = Um(1607),
      Kb = Um(42521);
    let Qb = 0;

    function qb(mm, Hm) {
      (0, Am.useEffect)((() => mm ? function(mm) {
        const Hm = performance.now(),
          Um = (0, Rb.j)();
        let dm = !1;
        const xm = () => {
            var xm;
            if (dm) return;
            dm = !0, document.removeEventListener("visibilitychange", Am);
            const Dm = Um(),
              Bm = performance.now() - Hm;
            if (Bm < 1e3 || Qb >= 10) return;
            Qb++;
            const Pm = Bm / 1e3;
            (0, Mb.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Pm) / 10,
              draws: Dm.draws,
              draws_per_s: Math.round(Dm.draws / Pm * 10) / 10,
              draw_ms: 0 === Dm.draws ? 0 : Math.round(Dm.costMs / Dm.draws * 100) / 100,
              draw_max_ms: Math.round(100 * Dm.maxMs) / 100,
              main_ms_per_s: Math.round(Dm.costMs / Pm * 10) / 10
            }, {
              mode: mm,
              backend: null !== (xm = (0, Kb.T)()) && void 0 !== xm ? xm : "none",
              cost: "pass"
            })
          },
          Am = () => {
            "hidden" === document.visibilityState && xm()
          };
        return document.addEventListener("visibilitychange", Am), xm
      }(Hm) : void 0), [mm, Hm])
    }
    var cb = Um(3777);
    const vb = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${RH.d}`,
      Xb = ".EffectInfosWrapper, .ChatIcons",
      tb = {
        height: 0,
        top: 0
      };

    function jb(mm) {
      let {
        show: Hm
      } = mm;
      const Um = (0, Am.useRef)(null),
        {
          isTouchScreen: dm
        } = (0, sm.l)(["isTouchScreen"]),
        {
          height: xm,
          top: Dm
        } = function(mm, Hm, Um) {
          const [dm, xm] = (0, Am.useState)(tb), Dm = (0, Am.useCallback)((mm => {
            (0, DP.flushSync)((() => {
              xm((Hm => Hm.height === mm.height && Hm.top === mm.top ? Hm : mm))
            }))
          }), []);
          return (0, Am.useLayoutEffect)((() => {
            var dm;
            const xm = null === (dm = mm.current) || void 0 === dm ? void 0 : dm.parentElement,
              Am = null === xm || void 0 === xm ? void 0 : xm.querySelector(".InvenBody"),
              Bm = null === xm || void 0 === xm ? void 0 : xm.closest(".EntireInventoryWrapper");
            if (!xm || !(Am instanceof HTMLElement) || !(Bm instanceof HTMLElement)) return;
            const Pm = () => {
              if ("column" === getComputedStyle(Am).flexDirection) return void Dm(tb);
              const mm = xm.getBoundingClientRect().left,
                Hm = Am.getBoundingClientRect(),
                dm = Bm.getBoundingClientRect().left + (parseFloat(getComputedStyle(Bm).paddingLeft) || 0),
                Pm = Um ? function() {
                  const mm = document.querySelector(".InGameHeaderAndChat");
                  if (!(mm instanceof HTMLElement) || null === mm.querySelector(".Chat")) return null;
                  const Hm = mm.getBoundingClientRect();
                  if (0 === Hm.width) return null;
                  const Um = parseFloat(getComputedStyle(mm).maxHeight),
                    dm = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    xm = Number.isFinite(Um) ? Um : Math.min(22 * dm, .4 * window.innerHeight);
                  return {
                    floor: Hm.top + xm,
                    right: Hm.right
                  }
                }() : null,
                Lm = xm.getBoundingClientRect().top,
                Fm = Um => {
                  const dm = mm - Nb.g - Um * Ib.b,
                    xm = null !== Pm && Pm.right > dm ? Pm.floor : -1 / 0,
                    Am = Math.ceil(Math.max(Hm.top + (Hm.height - Um * (1 - Nb.d)) / 2, xm) - Lm);
                  return {
                    top: Am,
                    height: Math.min(Um, Math.floor((Hm.bottom - Lm - Am) / (1 - Nb.d)))
                  }
                },
                hm = (0, Nb.r)(mm - dm, Hm.height);
              if (0 === hm) return void Dm(tb);
              const bm = Hm.top + (Hm.height - hm * (1 - Nb.d)) / 2,
                am = null !== Pm && Pm.floor > bm ? Hm.bottom : bm + hm * (1 - Nb.d);
              let km = dm;
              for (const Um of document.querySelectorAll(vb)) {
                const Hm = Um.getBoundingClientRect();
                Hm.width > 0 && Hm.height > 0 && Hm.left < mm && Hm.top < am && Hm.bottom > bm && "visible" === getComputedStyle(Um).visibility && (km = Math.max(km, Hm.right))
              }
              const Rm = (0, Nb.r)(mm - km, Hm.height);
              let lm = Fm(Rm);
              if (null !== Pm) {
                const Hm = Fm(Math.min(Rm, Math.floor((mm - Nb.g - Pm.right) / Ib.b)));
                lm = Hm.height >= lm.height ? Hm : lm
              }
              Dm(lm.height < Nb.h ? tb : lm)
            };
            let Lm = null;
            const Fm = () => {
                Lm ??= (0, lb.e)((() => {
                  Lm = null, Pm()
                }), {
                  timeoutMs: 1e3
                })
              },
              hm = Hm ? Pm : Fm,
              bm = new ResizeObserver(hm);
            bm.observe(xm), bm.observe(Am), bm.observe(Bm);
            for (const mm of document.querySelectorAll(Xb)) bm.observe(mm);
            const am = document.querySelector(".TopLeftElements");
            Hm && Um && null !== am && bm.observe(am);
            const km = new MutationObserver(hm),
              Rm = document.querySelector(".InGameUi");
            return null !== Rm && km.observe(Rm, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var mm;
              bm.disconnect(), km.disconnect(), null === (mm = Lm) || void 0 === mm || mm()
            }
          }), [mm, Hm, Um, Dm]), dm
        }(Um, Hm, !dm),
        Pm = xm > 0,
        Lm = Hm && Pm,
        [Fm, bm] = (0, Am.useState)((() => (0, Nb.l)(Zb(km.gameBridge.latest("inventory").player)))),
        {
          rig: am,
          warmed: Rm,
          wornNow: Im
        } = function(mm, Hm, Um, dm) {
          var xm;
          const Dm = (0, Am.useRef)(null),
            [Bm, Pm] = (0, Am.useState)(!1),
            [Lm, Fm] = (0, Am.useState)(!1),
            hm = (0, lm.j)(),
            {
              userContext: bm
            } = (0, Ox.e)(),
            am = (0, Om.g)("players", (mm => {
              var Hm, Um;
              const dm = null === mm.localId ? null : null !== (Hm = null === (Um = mm.byId[mm.localId]) || void 0 === Um ? void 0 : Um.cosmetics) && void 0 !== Hm ? Hm : null;
              return null === dm ? null : JSON.stringify(dm)
            })),
            Rm = (0, Am.useMemo)((() => ({
              ...null === am ? bm.getPlayerCosmetics() : JSON.parse(am),
              ...sb.wear
            })), [am, bm]),
            Im = (0, Am.useRef)(Rm),
            Nm = (0, Am.useRef)(new Map),
            sm = (0, Am.useCallback)((() => {
              const mm = Dm.current;
              if (null !== mm)
                for (const Um of WL.q) {
                  var Hm;
                  const dm = null !== (Hm = Im.current[Um]) && void 0 !== Hm ? Hm : (0, ab.b)(Um);
                  Nm.current.get(Um) !== dm && (Nm.current.set(Um, dm), mm.setCosmetic(Um, dm))
                }
            }), []);
          (0, Am.useEffect)((() => {
            if (!Lm && Um) {
              if (!Hm) return hm.whenShown((() => function(mm) {
                let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pb.c,
                  dm = 0,
                  xm = 0;
                const Am = () => {
                  const Dm = Um();
                  null !== Dm ? (xm ||= performance.now() + 9e4, dm = Dm ? dm + 1 : 0, dm >= 4 || performance.now() >= xm ? mm() : Hm = setTimeout(Am, 500)) : 0 === xm && mm()
                };
                return Hm = setTimeout(Am, 6e3), () => {
                  clearTimeout(Hm)
                }
              }((() => {
                Fm(!0)
              }))));
              Fm(!0)
            }
          }), [Lm, Um, Hm, hm]), (0, Am.useEffect)((() => {
            const Hm = mm.current;
            if (!Lm || null === Hm) return;
            const Um = kb.h.openCharacter(Hm, "player");
            Dm.current = Um, Um.setStill(!0), Nm.current.clear(), sm(), Um.setArmour(Zb(km.gameBridge.latest("inventory").player));
            const dm = (0, Rb.y)();
            let xm = !1;
            const Am = Um.ready.then((() => {
              if (!xm) return Promise.all(WL.q.map((mm => Um.untilDrawn(mm))))
            })).then((() => {
              var mm;
              return xm || null === (mm = Um.untilShown) || void 0 === mm ? void 0 : mm.call(Um)
            }));
            let Bm;
            const Fm = new Promise((mm => {
              Bm = setTimeout(mm, 1e4)
            }));
            return Promise.race([Am, Fm]).catch((mm => {
              console.warn("[inventory-character] the character couldn't draw", mm)
            })).finally((() => {
              dm(), xm || Pm(!0)
            })), () => {
              xm = !0, clearTimeout(Bm), dm(), Dm.current = null, Um.close()
            }
          }), [Lm, mm, sm]), (0, Am.useEffect)((() => {
            Im.current = Rm;
            const mm = Dm.current;
            if (null === mm) return;
            if (sm(), !Hm) return void mm.setParked(Bm);
            let Um = requestAnimationFrame((() => {
              Um = requestAnimationFrame((() => {
                mm.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Um)
            }
          }), [Hm, Bm, Rm, sm]);
          const pm = null !== (xm = sb.fps) && void 0 !== xm ? xm : Nb.c,
            Mm = "still" === pm ? null : pm,
            Km = (0, Nb.v)(dm, (0, Nb.w)(Rm), null === Mm),
            Qm = "still" !== Km;
          return (0, Am.useEffect)((() => {
            const mm = Dm.current;
            if (!Lm || null === mm || !Qm || null === Mm) return;
            mm.setStill(!1);
            const Um = Hm && Mm > 0 ? (0, Rb.y)(Mm, {
              costAware: sb.costAware
            }) : void 0;
            return () => {
              null === Um || void 0 === Um || Um(), mm.setStill(!0)
            }
          }), [Lm, Hm, Qm, Mm]), qb(Lm && Hm, Km), (0, Am.useEffect)((() => {
            const Hm = mm.current;
            if (!Lm || null === Hm) return;
            const Um = new ResizeObserver((mm => {
              let [Hm] = mm;
              const {
                width: Um,
                height: dm
              } = Hm.contentRect;
              var xm;
              Um > 0 && dm > 0 && (null === (xm = Dm.current) || void 0 === xm || xm.resize(Um, dm))
            }));
            return Um.observe(Hm), () => {
              Um.disconnect()
            }
          }), [Lm, mm]), {
            rig: Dm,
            warmed: Bm,
            wornNow: Rm
          }
        }(Um, Lm, Pm, Fm),
        Nm = Lm && !Rm;
      (0, Om.b)("inventory", (mm => {
        var Hm;
        let {
          player: Um
        } = mm;
        const dm = Zb(Um);
        null === (Hm = am.current) || void 0 === Hm || Hm.setArmour(dm), bm((0, Nb.l)(dm))
      }));
      const pm = Math.round(xm * Ib.b);
      return (0, hm.jsx)("div", {
        ref: Um,
        className: Bm()("InventoryCharacter", {
          InventoryCharacterHidden: !Lm,
          InventoryCharacterLoading: Nm
        }),
        style: {
          height: xm,
          width: pm,
          right: `calc(100% + ${Nb.g}px)`,
          top: Dm
        },
        "aria-hidden": !0,
        children: Nm && (0, hm.jsx)(cb.h, {
          outfit: Im
        })
      })
    }

    function Zb(mm) {
      var Hm;
      return null !== (Hm = function(mm) {
        const Hm = sb.armour;
        return null === Hm ? null : Uint32Array.from(ph.c, (Um => {
          const dm = mm(`${Hm.material} ${Um}`);
          return void 0 === dm ? 0 : dm | Hm.tier << 16
        }))
      }(lD.e)) && void 0 !== Hm ? Hm : (0, Nb.n)(mm, lD.e)
    }
    const Cb = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      nb = Cb || "beside" === BP.d.inventory_character_v1;
    const ob = (0, Am.memo)((function(mm) {
      var Hm;
      let {
        show: Um,
        onOpen: dm,
        onClose: xm,
        variation: Dm
      } = mm;
      const Pm = (0, Am.useRef)(null),
        Fm = (0, Am.useRef)(null),
        {
          adsDue: bm,
          showAds: am
        } = function(mm) {
          const [Hm, Um] = (0, Am.useState)(!0), [dm, xm] = (0, Am.useState)(!1), Dm = (0, Am.useRef)(null), Bm = (0, Am.useRef)(null), Pm = (0, pm.n)("_shield"), Lm = (0, Am.useRef)(null), Fm = (0, pm.n)("_health"), hm = (0, Am.useRef)(null);

          function bm(mm) {
            const Hm = Date.now() + mm;
            Hm < Bm.current || (Um(!1), clearTimeout(Dm.current), Bm.current = Hm, Dm.current = setTimeout((() => {
              Um(!0)
            }), mm))
          }
          return (0, Am.useEffect)((() => {
            bm(AF);
            const mm = dF.d.subscribe("requestingPlayVideoAd", (() => {
              bm(AF)
            }));
            return () => {
              clearTimeout(Dm.current), dF.d.unsubscribe(mm)
            }
          }), []), (0, Am.useEffect)((() => {
            (Lm.current > Pm || hm.current > Fm) && bm(6e4), Lm.current = Pm, hm.current = Fm
          }), [Pm, Fm]), (0, Am.useEffect)((() => {
            let Hm = null;
            return mm ? Hm = setTimeout((() => {
              xm(!0)
            }), 250) : xm(!1), () => {
              clearTimeout(Hm)
            }
          }), [mm]), {
            adsDue: Hm,
            showAds: Hm && dm
          }
        }(Um),
        {
          hideAds: Rm
        } = (0, sm.l)(["hideAds"]),
        {
          onFit: Im,
          onFilled: Nm,
          waitsForCards: Mm
        } = function(mm, Hm) {
          const [Um, dm] = (0, Am.useState)(null), [xm, Dm] = (0, Am.useState)(!1), [Bm, Pm] = (0, Am.useState)(FF), [Lm, Fm] = (0, Am.useState)("none"), hm = (0, LF.l)(), bm = (0, PF.c)("top"), am = null === Um ? 1 / 0 : (window.innerWidth - Um.width) / 2 - bm.width / 2 * (0, tm.getRemInPx)(), km = hm > am, Rm = am < 38 * (0, tm.getRemInPx)(), lm = km && "under" !== Lm, Im = Hm && !lm && null !== Um;
          (0, Am.useLayoutEffect)((() => {
            if (!Im) return;
            const mm = () => {
              FF = xm, Pm(xm)
            };
            if (xm) return void mm();
            const Hm = setTimeout(mm, DF.c);
            return () => {
              clearTimeout(Hm)
            }
          }), [Im, xm]);
          const Nm = mm && Bm && null !== Um;
          (0, Am.useLayoutEffect)((() => {
            0 === hm ? Fm(Nm ? Rm ? "under" : "beside" : "none") : Nm && !km && Fm((mm => "none" === mm ? "beside" : mm))
          }), [hm, km, Rm, Nm]);
          const sm = "none" !== Lm;
          (0, Am.useLayoutEffect)((() => ((0, LF.c)(sm), () => {
            (0, LF.c)(!1)
          })), [sm]);
          const pm = (0, BF.usePurchasesAllowed)(),
            Mm = null !== Um && sm ? `calc(${Um.height}px + ${bm.height+(pm?1.6:0)}rem)` : null;
          return (0, jU.c)("InventoryAdUnderToasts", null !== Mm && "under" === Lm), (0, Am.useLayoutEffect)((() => {
            if (null === Mm) return;
            const mm = document.documentElement.style;
            return mm.setProperty("--inventory-ad-height", Mm), () => {
              mm.removeProperty("--inventory-ad-height")
            }
          }), [Mm]), {
            onFit: dm,
            onFilled: Dm,
            waitsForCards: lm
          }
        }(Um && bm && !Rm, Um && am && !Rm);
      (0, Lm.h)(YL.c, null);
      const Km = (0, YL.m)(),
        Qm = Km.some((mm => mm.panel)),
        {
          userContext: qm
        } = (0, Ox.e)(),
        cm = (0, Om.g)("inventory", (mm => {
          const Hm = mm.chest;
          return null !== Hm && (kh(Hm.numSlots) || Nh(Hm, qm.whamm))
        })),
        Xm = (0, bb.b)(Um),
        jm = (0, HF.c)(Um && Xm),
        Zm = (0, bb.b)(Um);
      (0, Am.useEffect)((() => {
        Um && (Cb || (0, BP.m)("inventory_character_v1"))
      }), [Um]);
      const [Cm, nm] = (0, Am.useState)([]), om = (0, Am.useCallback)((mm => {
        nm((Hm => Hm.filter((Hm => Hm.id !== mm))))
      }), []), zm = (0, Am.useRef)(null), Jm = (0, Am.useRef)(0), um = (0, Am.useCallback)((() => {
        zm.current && (Jm.current = zm.current.scrollTop), xm()
      }), [xm]), Tm = (0, ym.m)(), em = (0, pm.n)("inventoryItemsMoveable") && !Tm, Sm = (0, pm.n)("canCraft"), {
        clientEscMenuOptions: rm
      } = (0, sm.l)(["clientEscMenuOptions"]), gm = (0, Am.useRef)(null);
      gm.current || (gm.current = new xb(km.gameBridge.latest("inventory").player));
      const Vm = gm.current,
        {
          draggedDomRef: Wm,
          draggedInfoRef: wm,
          specialItemRef: Ym,
          hoverInfoDomRef: im,
          longHoldSplitInfoRef: mH,
          currHoveredIdx: HH,
          currHoveredDisplayInfo: UH,
          displayDraggedItemName: dH,
          forceRerenderIfVisible: xH,
          removeDraggedInfoRef: AH,
          checkDraggedItemConsistencyWithInven: DH,
          refreshDraggedAttributes: PH,
          swapSlots: FH,
          getPointerDownForIdx: hH,
          getPointerUpForIdx: bH,
          getSetHovering: aH,
          setCurrHoveredDisplayInfo: kH,
          moveFollowerTo: RH
        } = db({
          show: Um,
          close: um,
          canCraft: Sm,
          variation: Dm,
          inventoryItemsMoveable: em,
          setCraftFlyAnims: nm
        });
      (0, Am.useEffect)((() => {
        const mm = !Um && null !== km.gameBridge.latest("inventory").chest;
        if (mm && km.gameBridge.send("closeChest", null), Um || (Vm.clearMarks(), aH(null)(!1)), mm) {
          UF.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Um]), (0, Om.b)("chestToggled", (mm => {
        if (mm ? dm() : Um && um(), mm) {
          UF.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const lH = (0, lm.j)(),
        IH = (0, Am.useRef)(!1);
      (0, Om.b)("inventory", (mm => {
        let {
          player: Hm
        } = mm;
        const dm = (0, ym.c)();
        var xm, Am, Dm;
        (dm && !IH.current && Vm.clearMarks(), Vm.update(Hm, !Um && lH.shown && !dm && !IH.current), IH.current = dm, Ym.current) && (Ym.current = (Am = Ym.current, Dm = null !== (xm = Hm[Ym.current.idx]) && void 0 !== xm ? xm : null, uh(Am, Dm) ? (Am.attributes = Dm.attributes, null !== Dm.amount && Am.amount > Dm.amount && (Am.amount = Dm.amount), Am) : null));
        PH(), null !== HH && aH(HH)(!0), xH()
      })), (0, Am.useEffect)((() => (km.gameBridge.send("setInventoryOpen", Um), () => {
        km.gameBridge.send("setInventoryOpen", !1)
      })), [Um]);
      const NH = (mm, Hm) => {
        if (Tm) return;
        if (mm === fm) return void(mm => {
          const Hm = Ym.current;
          if (!Hm || null === (0, Gm.k)(km.gameBridge.latest("inventory"), Hm.idx)) return;
          const Um = mm ? Math.max(Hm.amount, 1) : 1,
            dm = Hm.amount - Um;
          if (!km.gameBridge.send("removeInventoryItem", {
              slot: Hm.idx,
              amount: Um,
              drop: !0
            })) return;
          const xm = Ym.current;
          xm && (xm.amount = Math.min(xm.amount, dm), xm.amount <= 0 && (Ym.current = null)), xH()
        })(Hm);
        const Um = km.gameBridge.latest("inventory");
        if (null !== mm && !em && (0, Gm.n)(Um, mm)) return;
        const dm = null === mm ? null : (0, Gm.k)(Um, mm);
        if (null !== dm) {
          var xm, Am, Dm;
          const Um = Hm && null !== (xm = dm.amount) && void 0 !== xm ? xm : 1;
          km.gameBridge.send("removeInventoryItem", {
            slot: mm,
            amount: Um,
            drop: !0
          }), mm === (null === (Am = wm.current) || void 0 === Am ? void 0 : Am.idx) && (wm.current.amount -= Um, wm.current.amount <= 0 && AH(), xH()), mm === (null === (Dm = Ym.current) || void 0 === Dm ? void 0 : Dm.idx) && (Ym.current = null, xH())
        }
      };
      (0, Om.b)("inventoryDropRequested", (mm => {
        Um && HH !== fm && NH(HH, mm)
      }));
      const sH = (mm, Hm) => {
        if (!em) return;
        let Um = Hm;
        if (Hm === fm) {
          if (!Ym.current) return;
          Um = Ym.current.idx
        }
        const dm = FH(mm, Um);
        if (dm && wm.current && (wm.current.idx === Um ? wm.current.idx = mm : wm.current.idx === mm && (wm.current.idx = Um)), dm && Hm === fm) {
          const mm = (0, Gm.k)(km.gameBridge.latest("inventory"), Um);
          Ym.current = mm ? {
            idx: Um,
            name: mm.name,
            attributes: mm.attributes,
            amount: (0, Gm.d)(mm)
          } : null
        }
        xH()
      };
      (0, Om.b)("numberKeyPressed", (mm => {
        null !== HH && Um && sH(mm - 1, HH)
      })), (0, Am.useEffect)((() => {
        Um || (Ym.current = null, AH(), kH(null))
      }), [Um, AH, kH, Ym]), (0, Am.useEffect)((() => {
        Tm && (Ym.current = null, AH())
      }), [Tm, AH, Ym]);
      const pH = Ym.current;
      (0, Am.useEffect)((() => {
        HH === fm && aH(fm)(!0)
      }), [pH, HH, aH]);
      const MH = () => {
        DH(), PH(), xH()
      };
      (0, Om.b)("chestRefreshed", MH), (0, Om.b)("inventorySynced", MH);
      const [KH, QH] = (0, Am.useState)(new Map), qH = null !== (Hm = KH.get(Dm)) && void 0 !== Hm ? Hm : null, cH = (mm, Hm) => {
        QH((Um => {
          const dm = Um.get(mm);
          return dm && dm.name === Hm.name && dm.rP === Hm.rP ? Um : new Map(Um).set(mm, Hm)
        }))
      };
      (0, Lm.e)("craftingRecipesEdited", (() => {
        xH()
      })), (0, Lm.e)(JF.d, (mm => {
        let {
          variation: Hm,
          itemName: Um
        } = mm;
        cH(Hm, {
          name: Um,
          rP: 0
        })
      }));
      const [vH, XH] = (0, Am.useState)(null), [tH, jH] = (0, Am.useState)(null);
      (0, Om.b)("enchantingTableOpened", (mm => {
        let {
          position: Hm,
          blockName: Um
        } = mm;
        XH(Hm), jH(Um)
      }));
      const [ZH, CH] = (0, Am.useState)(""), [nH, oH] = (0, Am.useState)(null);
      (0, Am.useEffect)((() => {
        Um && zm.current && (zm.current.scrollTop = Jm.current)
      }), [Um]);
      return hb({
        show: Um,
        itemsMoveable: em,
        draggedInfoRef: wm,
        specialItemRef: Ym
      }), Db({
        show: Um,
        close: um,
        draggedInfoRef: wm,
        specialItemRef: Ym,
        getPointerDownForIdx: hH,
        getPointerUpForIdx: bH,
        getSetHovering: aH,
        moveFollowerTo: RH,
        removeDraggedInfoRef: AH,
        dropFromIdx: NH,
        swapWithHotbar: sH
      }), (0, Am.useEffect)((() => {
        uH({
          draggedInfo: wm.current,
          specialItemInfo: Ym.current,
          setHovered: aH,
          pointerDown: hH,
          pointerUp: bH,
          variation: Sm ? Dm : void 0,
          craftFlyAnims: Cm
        })
      })), (0, Am.useEffect)((() => TH), []), (0, hm.jsxs)(nx.b, {
        show: Um,
        style: {
          touchAction: Um ? "none" : void 0
        },
        children: [wm.current && (0, hm.jsx)(hF, {
          draggedInfo: wm.current,
          toAddRef: Wm
        }), wm.current && dH && (0, hm.jsx)(bF, {
          className: "DraggedInvenItemName",
          displayInfo: Ub(wm.current),
          domRef: null
        }), !wm.current && UH && (0, hm.jsx)(bF, {
          displayInfo: UH,
          domRef: im
        }), mH.current && wm.current && (0, hm.jsx)(aF, {
          info: mH.current,
          draggedInfo: wm.current
        }), Cm.map((mm => (0, hm.jsx)(LH, {
          anim: mm,
          onComplete: om
        }, mm.id))), (0, hm.jsx)(vx.d, {
          show: Um,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: um,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: hH(-1),
          pointerUp: bH(-1),
          doGameplayStartStopOnShow: !0
        }), Xm && (0, hm.jsxs)("div", {
          ref: jm,
          className: "EntireInventoryWrapper",
          children: [(0, hm.jsx)("div", {
            ref: Pm,
            className: "InventoryAdOuter",
            children: (0, UA.k)() && (0, hm.jsx)(jx.e, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Pm
              },
              verticalAlign: "start",
              showing: Um && am && !Mm,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: Im,
              onFilled: Nm
            })
          }), (0, hm.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, hm.jsxs)("div", {
              className: Bm()("Inventory", {
                WithGameButtons: Km.length > 0,
                WithPanelButtons: Qm,
                WideChestOpen: cm
              }),
              children: [(0, hm.jsx)("div", {
                className: "InventoryFiller"
              }), (0, hm.jsx)(mF, {
                show: Um,
                buttons: Km
              }), (0, hm.jsxs)("div", {
                className: "InvenBody",
                children: [(0, hm.jsx)(sh, {
                  variation: Dm,
                  canCraft: Sm,
                  show: Um,
                  creativeMounted: Zm,
                  specialItemRef: Ym,
                  draggedInfo: wm.current,
                  getSetHovering: aH,
                  getPointerDownForIdx: hH,
                  getPointerUpForIdx: bH,
                  enchantingTablePosition: vH,
                  enchantingTableBlockName: tH,
                  selectedCraftable: qH,
                  dispatchSelectedCraftable: mm => {
                    cH(Dm, mm)
                  },
                  creativeScrollDiv: zm,
                  creativeSearchVal: ZH,
                  setCreativeSearchVal: CH,
                  creativeCategory: nH,
                  setCreativeCategory: oH,
                  onCraft: function(mm, Hm) {
                    let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (DH(), (mm || Um.length > 0) && nm((Hm => {
                        const dm = [...Hm],
                          xm = Hm.filter((mm => "ingredient" === mm.kind)).length;
                        for (const mm of Um.slice(0, Math.max(0, 24 - xm))) dm.push({
                          id: BH(),
                          ...mm,
                          to: mm.to
                        });
                        return mm && dm.push({
                          id: BH(),
                          ...mm,
                          to: (0, Gm.e)(mm.ZP)
                        }), dm
                      })), null !== Hm && em) {
                      var dm;
                      const mm = km.gameBridge.latest("inventory");
                      (0, Em.lb)(null === (dm = (0, Gm.k)(mm, Hm)) || void 0 === dm ? void 0 : dm.name) ? hH(Hm)({
                        button: 0,
                        shiftKey: !0
                      }): FH(Hm, mm.selectedSlot)
                    }
                  }
                }), (0, hm.jsx)(vh, {
                  draggedInfo: wm.current,
                  specialItemInfo: Ym.current,
                  craftFlyAnims: Cm,
                  getSetHovering: aH,
                  getPointerDownForIdx: hH,
                  getPointerUpForIdx: bH,
                  variation: Dm,
                  canCraft: Sm,
                  isNewSlot: mm => rm.showNewItemIndicator && Vm.isNew(mm)
                })]
              }), nb && (0, hm.jsx)(jb, {
                show: Um && !Tm
              })]
            }), (0, hm.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, hm.jsx)("div", {
                ref: Fm,
                className: "InventoryAd",
                children: (0, hm.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var zb = Um(1918);
    const Jb = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        onOpen: Um,
        onClose: dm
      } = mm;
      const xm = (0, Am.useRef)(0),
        Dm = () => (0, zb.l)() && !(0, zb.p)() && xm.current <= 2;
      Hm = Dm() && Hm;
      const Bm = () => {
        xm.current++, dm()
      };
      (0, Lm.e)("ctrlCrouchWithoutFullscreen", (() => {
        Dm() && Um()
      })), (0, Lm.e)("displaymodeFullscreenChange", (mm => {
        Hm && mm && Bm()
      }));
      const Pm = "crazygames" === ex.siteUsed;
      return (0, hm.jsx)(vx.d, {
        close: Bm,
        escDoesExit: !0,
        show: Hm,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, hm.jsxs)(tx.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, hm.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Pm && (0, hm.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, hm.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, hm.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Pm && (0, hm.jsx)(Zx.h, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, zb.y)(), Bm()
              },
              children: (0, hm.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, hm.jsx)(Zx.N, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Bm()
              },
              children: (0, hm.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var ub = Um(3863),
      Tb = Um(3889),
      eb = Um(3387),
      Sb = Um(3935),
      rb = Um(3842),
      gb = Um(3846);

    function yb(mm, Hm) {
      return (0, Sb.m)(!0, mm, Hm) ? () => {
        !async function(mm) {
          await eb.e.refresh();
          const {
            data: Hm,
            failed: Um
          } = eb.e.getState();
          if (null === Hm || Um) return;
          const dm = eb.e.getExclusion(mm);
          if ("blocked" === dm) return;
          const xm = null === dm;
          ud.NotificationProvider.showCustomPopup({
            body: Hm => {
              const Um = Um => ({
                text: rb.l[Um].text,
                onClick: () => {
                  Hm(), (0, gb.c)(Um, mm, null)
                }
              });
              return (0, hm.jsx)(HP.m, {
                title: xm ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: mm
                  }
                },
                secondary: xm ? Um("ignore") : void 0,
                confirm: Um("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: Hm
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
    Um(3873);
    const Eb = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        onOpen: Um,
        onClose: dm
      } = mm;
      const [xm, Dm] = (0, Am.useState)(""), [Bm, Pm] = (0, Am.useState)(""), [Fm, bm] = (0, Am.useState)(null), [am, Rm] = (0, Am.useState)(null), lm = (0, Om.h)("hiddenPlayerNames"), Im = {
        kind: "worldCodeLine",
        onSubmit: (mm, Hm) => {
          dm(), km.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: am,
            policy: mm,
            details: Hm
          })
        }
      }, Nm = {
        kind: "player",
        shownPlayerName: (0, YP.f)(xm, lm),
        onSubmit: (mm, Hm) => {
          dm(), (0, Tb.d)({
            playerId: Bm,
            playerName: xm,
            chatMsgId: am,
            policyId: mm,
            details: Hm,
            onAccepted: yb(xm, lm)
          })
        }
      };
      return (0, Lm.e)("OpenReportMenu", (mm => {
        let {
          playerEId: Hm,
          playerName: dm,
          BB: xm,
          serverChatMsgId: Am
        } = mm;
        Pm(Hm), Dm(dm), bm(xm), Rm(Am), Um()
      })), (0, hm.jsx)(vx.d, {
        show: Hm,
        close: dm,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, hm.jsx)(tx.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: Hm && (0, hm.jsx)(ub.c, {
            reported: null === Bm ? Im : Nm,
            chatMessage: Fm,
            inGame: !0,
            onCancel: dm
          })
        })
      })
    }));
    var Vb = Um(3939),
      Wb = Um(42812),
      Ob = Um(6100),
      fb = Um(3870);
    const Gb = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      wb = (0, Am.memo)((function(mm) {
        var Hm, Um;
        let {
          show: dm,
          onOpen: xm,
          onClose: Dm
        } = mm;
        const {
          t: Bm
        } = (0, Km.I)(), [Pm, Fm] = (0, Am.useState)(null), [bm, am] = (0, Am.useState)(0), [Rm, lm] = (0, Am.useState)(null);
        (0, Lm.e)("OpenDiscordReportBox", (mm => {
          let {
            playerId: Hm,
            policyId: Um
          } = mm;
          km.gameBridge.send("requestDiscordReportKey", Hm), lm((0, Vb.b)(Um)), Fm(null), am(0), xm()
        })), (0, Lm.e)("setDiscordReportKey", Fm);
        const Im = dm && null === Pm;
        (0, Am.useEffect)((() => {
          if (!Im) return;
          const mm = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Fm({
              Gd: null,
              wd: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(mm)
          }
        }), [Im]);
        const Nm = null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.Gd) && void 0 !== Hm ? Hm : null,
          sm = null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.wd) && void 0 !== Um ? Um : null;
        return (0, hm.jsx)(vx.d, {
          show: dm,
          close: Dm,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, hm.jsx)(tx.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, hm.jsxs)(HP.m, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === sm ? "report:discordReportDescription" : void 0,
              confirm: null === sm ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Wb.c, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === sm ? "general:cancel" : "general:ok",
                onClick: Dm
              },
              padStartsOn: "cancel",
              children: [null !== sm && (0, hm.jsx)(fb.e, {
                children: Bm(Gb[sm])
              }), null === sm && (0, hm.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, hm.jsx)(tx.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Nm && void 0 !== Nm ? Nm : Bm("report:loadingReportKey")
                }), (0, hm.jsx)(Zx.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, Ob.g)(Nm).then((() => {
                      am(Date.now())
                    }), (mm => {
                      console.error("Failed to copy report key:", mm)
                    }))
                  },
                  disabled: Date.now() - bm < 1e3 || !Nm,
                  children: Date.now() - bm < 1e3 ? Bm("general:copied") : Bm("general:copy")
                })]
              }), null === sm && null !== Rm && (0, hm.jsx)(fb.e, {
                children: Bm(Rm.translationKey, Rm.params)
              })]
            })
          })
        })
      })),
      Yb = {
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
      ib = (0, Am.memo)((function(mm) {
        let {
          show: Hm,
          onOpen: Um,
          onClose: dm
        } = mm;
        const [xm, Dm] = (0, Am.useState)(null), Bm = (0, Am.useRef)(0), Pm = (0, Am.useRef)(null), {
          t: Fm
        } = (0, Km.I)();
        (0, Lm.e)("EditCustomLobbyBlock", (mm => {
          let {
            pos: Hm
          } = mm;
          Dm(Hm), null !== Hm && Um(), Pm.current.scrollTo(0, Bm.current)
        }));
        const bm = mm => {
          km.gameBridge.send("setCustomLobbyBlock", {
            pos: xm,
            blockName: mm
          }), dm()
        };
        return (0, hm.jsx)(vx.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: dm,
          escDoesExit: !0,
          show: Hm,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, hm.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Pm,
            onScroll: () => {
              Bm.current = Pm.current.scrollTop
            },
            children: (0, hm.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Yb).map((mm => {
                let [Hm, Um] = mm;
                return (0, hm.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, hm.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Fm(Hm)
                  }), (0, hm.jsx)(tx.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Um).map((mm => {
                      let [Hm, {
                        tooltip: Um,
                        blocks: dm
                      }] = mm;
                      return (0, hm.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, hm.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Fm(Hm), (0, hm.jsx)(WP.c, {
                            hoverInfo: Fm(Um),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, hm.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: dm.map((mm => (0, hm.jsx)(ma, {
                            blockName: mm,
                            selectBlock: bm
                          }, mm)))
                        })]
                      }, Hm)
                    }))
                  })]
                }, Hm)
              }))
            })
          })
        })
      })),
      ma = (0, Am.memo)((function(mm) {
        var Hm;
        let {
          blockName: Um,
          selectBlock: dm
        } = mm;
        const xm = (0, lD.e)(Um),
          Am = null !== (Hm = void 0 === xm ? void 0 : (0, ID.displayNameOf)(xm)) && void 0 !== Hm ? Hm : Um,
          Dm = void 0 === xm ? void 0 : (0, ID.descriptionOf)(xm);
        return (0, hm.jsx)(WP.d, {
          tooltipInner: (0, hm.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, hm.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, hm.jsx)(Fm.d, {
                text: Am
              })
            }), Dm && (0, hm.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, hm.jsx)(Fm.d, {
                text: Dm
              })
            })]
          }),
          children: (0, hm.jsx)(tx.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => dm(Um),
            children: (0, hm.jsx)(om.c, {
              itemName: Um,
              amount: 1
            })
          })
        }, Um)
      }));
    var Ha = Um(4704);

    function Ua() {
      const mm = (0, Om.h)("itemInfo");
      return (0, Am.useMemo)((() => function(mm) {
        return {
          getDefaultItemStat(Hm, Um) {
            var dm;
            const xm = mm[Hm];
            return "description" === Um ? null === xm || void 0 === xm ? void 0 : xm.description : null !== (dm = null === xm || void 0 === xm ? void 0 : xm.displayName) && void 0 !== dm ? dm : Hm
          }
        }
      }(mm)), [mm])
    }
    const da = (0, Am.memo)((function(mm) {
        var Hm, Um, dm, xm, Dm, Pm, Fm, bm, am, km, Rm, lm, Im, Nm, sm, pm, Mm, Qm, qm, cm, Xm, tm, jm;
        let {
          togglePointerLock: Zm,
          show: Cm,
          onOpen: nm,
          onClose: zm
        } = mm;
        const {
          t: um
        } = (0, Km.I)(), Tm = Ua(), Sm = (0, Am.useRef)(null), rm = (0, Am.useRef)(Ha.c.MobHungerLevel.Hungry), gm = (0, Am.useRef)(null), ym = (0, em.e)(), Em = (0, Am.useRef)(null), Vm = (0, Am.useRef)(null), Wm = Sm.current;
        (0, Am.useEffect)((() => {
          if (!Cm) return;
          const mm = kb.h.openPet(Em.current);
          return Vm.current = mm, () => {
            mm.close(), Vm.current = null
          }
        }), [Cm]), (0, Am.useEffect)((() => {
          Cm && Wm && Vm.current.show(function(mm) {
            var Hm;
            let {
              mobType: Um,
              mobSettings: dm
            } = mm;
            return {
              mobType: Um,
              variation: null !== (Hm = dm.variation) && void 0 !== Hm ? Hm : "default",
              metaInfo: dm.metaInfo,
              tamed: !(0, bH.L)(dm.ownerDbId)
            }
          }(Wm))
        }), [Cm, Wm]), (0, gx.h)(Cm), (0, Am.useEffect)((() => {
          const mm = () => {
            var mm;
            const Hm = (0, wx.L)(),
              Um = null === (mm = Sm.current) || void 0 === mm ? void 0 : mm.mobSettings.petInfo.lastFedAt,
              dm = Ha.c.getMobHungerLevel(Um, Hm);
            if (dm !== rm.current && (rm.current = dm, ym()), gm.current) {
              const mm = Ha.c.getNextStateAt(Um, Hm);
              let dm = Math.floor((mm - Hm) / 1e3),
                xm = "";
              if (dm > 3600) {
                xm += Math.floor(dm / 60 / 60).toString().padStart(2, "0"), xm += ":", dm %= 3600
              }
              const Am = dm % 60;
              xm += Math.floor(dm / 60).toString().padStart(2, "0"), xm += ":", xm += Am.toString().padStart(2, "0"), gm.current.textContent = xm
            }
          };
          mm();
          const Hm = setInterval(mm, 250);
          return () => {
            clearInterval(Hm)
          }
        }), [Wm, ym]), (0, Lm.e)("showPetUi", (mm => {
          let {
            mobType: Hm,
            mobSettings: Um
          } = mm;
          Sm.current = {
            mobType: Hm,
            mobSettings: Um
          }, Cm || nm()
        }));
        const Om = null === (Hm = Sm.current) || void 0 === Hm ? void 0 : Hm.mobSettings.health,
          fm = null === (Um = Sm.current) || void 0 === Um ? void 0 : Um.mobSettings.maxHealth,
          Gm = Ha.c.getFriendshipLevelInfo(null !== (dm = null === (xm = Sm.current) || void 0 === xm ? void 0 : xm.mobSettings.petInfo.friendshipPoints) && void 0 !== dm ? dm : 0);
        return (0, hm.jsx)(vx.d, {
          className: "PetUIOuter",
          close: zm,
          escDoesExit: !0,
          show: Cm,
          togglePointerLock: Zm,
          forcePointerUnlock: Cm,
          globallyUniqueKey: "PetUI",
          children: (0, hm.jsx)("div", {
            className: "PetUI",
            children: (0, hm.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, hm.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, hm.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (Dm = null === (Pm = Sm.current) || void 0 === Pm ? void 0 : Pm.mobSettings.name) && void 0 !== Dm ? Dm : "Your Pet"
                }), (0, hm.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Em
                })]
              }), (0, hm.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, bH.L)(null === (Fm = Sm.current) || void 0 === Fm ? void 0 : Fm.mobSettings.petInfo.friendshipPoints) && (0, hm.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, hm.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: um("mobAiPlugin:friendshipTitle")
                  }), (0, hm.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Ha.c.getIconsFromFriendshipPoints(null !== (bm = Sm.current.mobSettings.petInfo.friendshipPoints) && void 0 !== bm ? bm : 0).map(((mm, Hm) => (0, hm.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, hm.jsx)(om.c, {
                        itemName: mm,
                        amount: 1
                      })
                    }, Hm)))
                  }), (0, hm.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, hm.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, hm.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Gm.totalPointsForNextLevel>0?Math.max(Gm.pointsIntoCurrentLevel/Gm.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, hm.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Ha.c.getFriendshipBarText(Gm)
                      })]
                    })
                  })]
                }), (0, hm.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, hm.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: um("mobAiPlugin:hungerTitle")
                  }), (0, hm.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Ha.c.hungerLevelIcons[rm.current].map(((mm, Hm) => (0, hm.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: mm,
                        amount: 1
                      })
                    }, Hm)))
                  }), (0, hm.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [um(Ha.c.hungerLevelTranslations[rm.current].translationKey), rm.current !== Ha.c.MobHungerLevel.Starving && !(0, bH.L)(null === (am = Sm.current) || void 0 === am ? void 0 : am.mobSettings.petInfo.lastFedAt) && (0, hm.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [um("mobAiPlugin:nextFeedIn", {
                        state: um(Ha.c.hungerLevelTranslations[rm.current + 1].translationKey)
                      }), ":", " ", (0, hm.jsx)("span", {
                        ref: gm
                      })]
                    })]
                  })]
                }), (0, hm.jsx)(WP.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, hm.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: um("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, hm.jsxs)("div", {
                    className: Bm()("PetUIQuickStatsItem", {
                      Disabled: (0, bH.L)(Om) || (0, bH.L)(fm)
                    }),
                    children: [(0, hm.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, hm.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, bH.L)(Om) || (0, bH.L)(fm) ? "" : (0, hm.jsxs)(hm.Fragment, {
                        children: [Math.ceil(Om), (0, hm.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(fm)]
                        })]
                      })
                    })]
                  })
                }), (0, hm.jsx)(WP.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, hm.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: um("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, hm.jsxs)("div", {
                    className: Bm()("PetUIQuickStatsItem", {
                      Disabled: (0, bH.L)(null === (km = Sm.current) || void 0 === km ? void 0 : km.mobSettings.attackDamage) || Sm.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, hm.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, hm.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Rm = Sm.current) || void 0 === Rm ? void 0 : Rm.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, hm.jsx)(WP.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, hm.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: um("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, hm.jsxs)("div", {
                    className: Bm()("PetUIQuickStatsItem", {
                      Disabled: (0, bH.L)(null === (lm = Sm.current) || void 0 === lm ? void 0 : lm.mobSettings.secondaryAttackDamage) || Sm.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, hm.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, hm.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Im = Sm.current) || void 0 === Im ? void 0 : Im.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, hm.jsx)(WP.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, hm.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: um("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, hm.jsxs)("div", {
                    className: Bm()("PetUIQuickStatsItem", {
                      Disabled: (0, bH.L)(null === (Nm = Sm.current) || void 0 === Nm ? void 0 : Nm.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, hm.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, hm.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (sm = null === (pm = Sm.current) || void 0 === pm || null === (Mm = pm.mobSettings.baseRunningSpeed) || void 0 === Mm ? void 0 : Mm.toFixed(2)) && void 0 !== sm ? sm : ""
                    })]
                  })
                }), (0, hm.jsx)(WP.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, hm.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: um("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, hm.jsxs)("div", {
                    className: Bm()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Qm = Sm.current) || void 0 === Qm ? void 0 : Qm.mobSettings.metaInfo)
                    }),
                    children: [(0, hm.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, hm.jsx)(om.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, hm.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (qm = Sm.current) || void 0 === qm ? void 0 : qm.mobSettings.metaInfo) ? (0, hm.jsx)(Jm.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, bH.L)(null === (cm = Sm.current) || void 0 === cm ? void 0 : cm.mobSettings.tameInfo) && (0, hm.jsxs)(hm.Fragment, {
                  children: [(0, hm.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, hm.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, hm.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, hm.jsx)(Aa, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Ha.c.feedTextColours[Ha.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, hm.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, hm.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: Sm.current.mobSettings.petInfo.superlikedFoodKnown ? (0, hm.jsx)(xa, {
                            food: Sm.current.mobSettings.petInfo.superlikedFood
                          }) : (0, hm.jsx)(Aa, {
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
                    }), (0, hm.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, hm.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, hm.jsx)(Aa, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Ha.c.feedTextColours[Ha.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, hm.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Xm = Sm.current.mobSettings.tameInfo.likedFoods) || void 0 === Xm ? void 0 : Xm.filter((mm => !Sm.current.mobSettings.petInfo.superlikedFoodKnown || mm !== Sm.current.mobSettings.petInfo.superlikedFood)).map((mm => (0, hm.jsx)(xa, {
                          food: mm
                        }, mm)))
                      })]
                    }), (0, hm.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, hm.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, hm.jsx)(Aa, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Ha.c.feedTextColours[Ha.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, hm.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (tm = Sm.current.mobSettings.tameInfo.neutralFoods) || void 0 === tm ? void 0 : tm.map((mm => (0, hm.jsx)(xa, {
                          food: mm
                        }, mm)))
                      })]
                    }), (0, hm.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, hm.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, hm.jsx)(Aa, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Ha.c.feedTextColours[Ha.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, hm.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (jm = Sm.current.mobSettings.tameInfo.dislikedFoods) || void 0 === jm ? void 0 : jm.map((mm => (0, hm.jsx)(xa, {
                          food: mm
                        }, mm)))
                      })]
                    })]
                  }), Sm.current.mobSettings.tameInfo.levelUpBonuses && (0, hm.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Ha.c.MAX_LEVEL + 1
                    }).map(((mm, Hm) => {
                      const Um = Hm;
                      if (0 === Um) return null;
                      const dm = Sm.current.mobSettings.tameInfo.levelUpBonuses[Um],
                        xm = Ha.c.getBonusDisplayInfo(Tm, Sm.current.mobSettings, Sm.current.mobType, dm);
                      return (0, hm.jsxs)("div", {
                        className: Bm()("PetUIFeedDropContainer", {
                          Selected: Um === Ha.c.getFriendshipLevelInfo(Sm.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, hm.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Um
                          }).map(((mm, Hm) => (0, hm.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, hm.jsx)(om.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Um}-${Hm}`)))
                        }), (0, hm.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: xm && (0, hm.jsx)(Aa, {
                            icon: xm.icon,
                            displayName: xm.displayName,
                            description: xm.description
                          })
                        })]
                      }, Um)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      xa = (0, Am.memo)((function(mm) {
        let {
          food: Hm,
          includeDescription: Um = !1
        } = mm;
        const dm = Ua(),
          xm = dm.getDefaultItemStat(Hm, "displayName"),
          Am = dm.getDefaultItemStat(Hm, "description");
        return (0, hm.jsx)(Aa, {
          icon: Hm,
          displayName: xm,
          description: Um ? Am : null
        })
      })),
      Aa = (0, Am.memo)((function(mm) {
        let {
          icon: Hm,
          displayName: Um,
          description: dm,
          tintColor: xm,
          className: Am = "PetUIFoodItem"
        } = mm;
        return (0, hm.jsx)(WP.d, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, hm.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, hm.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, hm.jsx)(Fm.d, {
                text: Um
              })
            }), dm && (0, hm.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, hm.jsx)(Fm.d, {
                text: dm
              })
            })]
          }),
          children: (0, hm.jsx)("div", {
            className: Am,
            children: (0, hm.jsx)(om.c, {
              itemName: Hm,
              amount: 1,
              tintColor: xm
            })
          })
        })
      }));
    var Da = Um(43273);

    function Ba(mm) {
      return "inventory" === mm
    }

    function Pa(mm) {
      return () => {
        FH.d.toggleDialog(mm)
      }
    }

    function La() {
      FH.d.closeDialog()
    }
    const Fa = {
        cantCrouchIfNotFullscreen: Pa("cantCrouchIfNotFullscreen"),
        makeReport: Pa("makeReport"),
        makeDiscordReport: Pa("makeDiscordReport"),
        editBook: Pa("editBook"),
        editNameTag: Pa("editNameTag"),
        inventory: () => {
          if (!km.gameBridge.latest("localPlayerAlive")) return void km.gameBridge.send("closeChest", null);
          const mm = FH.d.topDialog();
          "inventory" === (null === mm || void 0 === mm ? void 0 : mm.menu) && null === mm.opt || FH.d.toggleDialog("inventory")
        },
        writeOnBoard: Pa("writeOnBoard"),
        codeEditor: Pa("codeEditor"),
        customLobbyBlockEditor: Pa("customLobbyBlockEditor"),
        ironChestPasskeyInput: Pa("ironChestPasskeyInput"),
        petUi: Pa("petUi")
      },
      ha = (0, Am.memo)((function() {
        var mm, Hm;
        const Um = (0, FH.q)(),
          dm = null !== (mm = null === Um || void 0 === Um ? void 0 : Um.menu) && void 0 !== mm ? mm : null,
          xm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.opt) && void 0 !== Hm ? Hm : null,
          Dm = (0, Om.h)("fullInventory"),
          Bm = (0, lm.j)();
        return (0, Am.useEffect)((() => Bm.whenShown((() => FH.d.registerDialogGate((mm => ! function(mm, Hm) {
          return mm && "ironChestPasskeyInput" === Hm
        }(!km.gameBridge.latest("localPlayerAlive"), mm)))))), [Bm]), (0, Lm.e)("appManagerUpdated|menuStack", (mm => {
          const Hm = (0, hH.Q)(mm);
          null !== Hm && (0, Ad.x)(Ad.h, {
            keepsMovement: Ba(Hm.menu)
          })
        })), (0, Am.useEffect)((() => {
          null === dm && (0, Ad.u)(Ad.h)
        }), [dm]), (0, Om.b)("localPlayerAliveSet", (mm => {
          mm || function() {
            (0, tH.k)();
            const mm = FH.d.topDialog();
            null !== mm && jH.has(mm.menu) && FH.d.closeDialog()
          }()
        })), (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)(Mx.d, {
            show: "clientGame" === dm
          }), (0, hm.jsx)(Jb, {
            show: "cantCrouchIfNotFullscreen" === dm,
            onOpen: Fa.cantCrouchIfNotFullscreen,
            onClose: La
          }), (0, hm.jsx)(Eb, {
            show: "makeReport" === dm,
            onOpen: Fa.makeReport,
            onClose: La
          }), (0, hm.jsx)(wb, {
            show: "makeDiscordReport" === dm,
            onOpen: Fa.makeDiscordReport,
            onClose: La
          }), (0, hm.jsx)(wL, {
            show: "editBook" === dm,
            onOpen: Fa.editBook,
            onClose: La
          }), (0, hm.jsx)(VL, {
            show: "editNameTag" === dm,
            onOpen: Fa.editNameTag,
            onClose: La
          }), Dm && (0, hm.jsx)(ob, {
            show: "inventory" === dm,
            onOpen: Fa.inventory,
            onClose: La,
            variation: "inventory" === dm ? xm : null
          }), (0, hm.jsx)(QL, {
            show: "inviteLink" === dm,
            onClose: La,
            option: "inviteLink" === dm ? xm : null
          }), (0, hm.jsx)(TP, {
            show: "retentionFeatures" === dm,
            onClose: La
          }), (0, hm.jsx)(EL, {
            show: "writeOnBoard" === dm,
            onOpen: Fa.writeOnBoard,
            onClose: La
          }), (0, hm.jsx)(Da.CodeEditor, {
            show: "codeEditor" === dm,
            onOpen: Fa.codeEditor,
            onClose: La,
            isLobbyCode: !1
          }), (0, hm.jsx)(ib, {
            show: "customLobbyBlockEditor" === dm,
            onOpen: Fa.customLobbyBlockEditor,
            onClose: La
          }), (0, hm.jsx)(RF, {
            show: "ironChestPasskeyInput" === dm,
            onOpen: Fa.ironChestPasskeyInput,
            onClose: La
          }), (0, hm.jsx)(da, {
            togglePointerLock: !0,
            show: "petUi" === dm,
            onOpen: Fa.petUi,
            onClose: La
          })]
        })
      }));
    var ba = Um(7181),
      aa = Um(6330);
    var ka = Um(6368);

    function Ra(mm, Hm) {
      (0, Am.useLayoutEffect)((() => {
        let Hm, Um;
        const dm = requestAnimationFrame((() => {
          Um = setTimeout((() => {
            Um = void 0;
            const dm = mm();
            Hm = "function" === typeof dm ? dm : void 0
          }), 0)
        }));
        return () => {
          var mm;
          cancelAnimationFrame(dm), clearTimeout(Um), null === (mm = Hm) || void 0 === mm || mm()
        }
      }), Hm)
    }

    function la(mm, Hm) {
      const Um = Math.max(1, Math.round(mm));
      return {
        width: Math.max(1, Math.round(Um * Hm)),
        height: Um,
        fontSizePx: Um
      }
    }
    const Ia = [5, 5, 5],
      Na = [5, 4, 5],
      sa = [7, 4, 4, 4],
      pa = [6, 3.5, 3.5, 3.5];

    function Ma(mm) {
      return mm.reduce(((mm, Hm) => mm + Hm), 0)
    }

    function Ka(mm, Hm, Um, dm, xm) {
      const Am = mm.getContext("2d");
      if (!Am) return null;
      const Dm = Hm.color,
        Bm = Hm.fontWeight,
        Pm = Hm.fontFamily;
      let Lm = la(parseFloat(Hm.fontSize) * (window.devicePixelRatio || 1), Um);
      const Fm = () => {
        mm.width = Lm.width, mm.height = Lm.height, Am.fillStyle = Dm, Am.textAlign = "center", Am.textBaseline = "middle", Am.font = `${Bm} ${Lm.fontSizePx}px ${Pm}`, dm && (Am.strokeStyle = "black", Am.lineWidth = Lm.fontSizePx / 6, Am.lineJoin = "round")
      };
      Fm();
      const hm = function(mm, Hm) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Um = new ResizeObserver((mm => {
            var Um, dm;
            const xm = mm[mm.length - 1],
              Am = null === (Um = xm.devicePixelContentBoxSize) || void 0 === Um || null === (dm = Um[0]) || void 0 === dm ? void 0 : dm.blockSize,
              Dm = null !== Am && void 0 !== Am ? Am : xm.contentRect.height * (window.devicePixelRatio || 1);
            Dm > 0 && Hm(Dm)
          })),
          dm = () => {
            try {
              Um.observe(mm, {
                box: "device-pixel-content-box"
              })
            } catch {
              Um.observe(mm)
            }
          };
        dm();
        let xm = null;
        const Am = () => {
            Dm(), Um.unobserve(mm), dm()
          },
          Dm = () => {
            var mm, Hm;
            null === (mm = xm) || void 0 === mm || mm.removeEventListener("change", Am), xm = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (Hm = xm) || void 0 === Hm || Hm.addEventListener("change", Am)
          };
        return Dm(), () => {
          var mm;
          Um.disconnect(), null === (mm = xm) || void 0 === mm || mm.removeEventListener("change", Am)
        }
      }(mm, (mm => {
        const Hm = la(mm, Um);
        Hm.width === Lm.width && Hm.height === Lm.height && Hm.fontSizePx === Lm.fontSizePx || (Lm = Hm, Fm(), xm())
      }));
      return {
        ctx: Am,
        reset: Fm,
        fontSizePx: () => Lm.fontSizePx,
        stop: hm
      }
    }

    function Qa(mm) {
      var Hm;
      null === (Hm = mm.current) || void 0 === Hm || Hm.call(mm), mm.current = null
    }
    const qa = (0, Am.memo)((function(mm) {
      let {
        show: Hm,
        asText: Um,
        outlined: dm = !1
      } = mm;
      const xm = (0, Am.useRef)(null),
        Dm = (0, Am.useRef)(null),
        Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null),
        Lm = (0, Am.useRef)(null);
      (0, Am.useEffect)((() => () => {
        Qa(Lm)
      }), []);
      const Fm = (0, lm.j)();
      return (0, Am.useEffect)((() => Fm.whenShown((() => {
        let mm = 0,
          Hm = 0,
          Um = performance.now(),
          dm = 0;
        const xm = (0, FB.jb)((() => {
          var xm, Am, Dm;
          mm++, Hm++;
          const Lm = performance.now();
          if (Lm - Um < 1e3) return;
          const Fm = Math.round(mm / (Lm - Um) * 1e3);
          if (Bm.current = Fm, null === (xm = Pm.current) || void 0 === xm || xm.call(Pm, Fm), mm = 0, Um = Lm, Fm >= 55) return void(dm = 0);
          if (dm += 1, dm < 15) return;
          const hm = null !== (Am = Mm.f.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Am ? Am : 0,
            [bm, Rm] = zx.c.get("minChunkAddDist");
          if (function(mm, Hm) {
              const Um = km.gameBridge.lookup("kp", null);
              return null !== Um && (Um.horizontal > mm || Um.vertical > Hm)
            }(bm, Rm) && (null !== (Dm = Mm.f.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== Dm ? Dm : 0) + 432e5 < Date.now() && hm < 3) {
            Mm.f.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            ud.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((mm => {
              "notificationTornDown" !== mm && (mm ? (km.gameBridge.send("setChunkAddDistance", {
                horizontal: bm,
                vertical: Rm
              }), Mm.f.setItem("chunkHorizAddDist", bm), Mm.f.setItem("chunkVertAddDist", Rm), am.l.Oh("updatedChunkLoadDist"), Mm.f.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Mm.f.setItem("decreaseLoadDistPromptDeniedCount", hm + 1))
            }))
          }
        }));
        let Am = performance.now();
        Hm = 0;
        let Dm = !document.hidden,
          Lm = !1;

        function Fm() {
          const mm = performance.now() - Am,
            Um = 1e3 * Hm / mm;
          Dm && !Lm && aa.e.setFps(Um, Am), Hm = 0, Am = performance.now()
        }
        let hm = setInterval(Fm, ka.e);

        function bm() {
          Hm = 0, Am = performance.now(), clearInterval(hm), hm = setInterval(Fm, ka.e)
        }

        function Rm() {
          const mm = Dm;
          Dm = !document.hidden, !mm && Dm && bm()
        }
        document.addEventListener("visibilitychange", Rm);
        const lm = (0, am.p)(ox.x, (mm => {
          const Hm = Lm;
          Lm = (0, ox.C)(mm), Hm && !Lm && bm()
        }));
        return () => {
          xm(), document.removeEventListener("visibilitychange", Rm), lm(), clearInterval(hm)
        }
      }))), [Fm]), Ra((() => {
        if (Um) {
          Qa(Lm);
          const mm = document.createTextNode("");
          Dm.current.appendChild(mm);
          const Hm = function(mm) {
            return Hm => {
              const Um = Hm.toString();
              mm.data !== Um && (mm.data = Um)
            }
          }(mm);
          return Pm.current = Hm, null !== Bm.current && Hm(Bm.current), () => {
            mm.remove(), Pm.current = null
          }
        }
        if (!Hm || Pm.current) return;
        const mm = xm.current,
          Am = window.getComputedStyle(mm.parentElement),
          Fm = Ka(mm, Am, 3, dm, (() => {
            var mm;
            null !== Bm.current && (null === (mm = Pm.current) || void 0 === mm || mm.call(Pm, Bm.current))
          }));
        if (!Fm) return;
        Qa(Lm), Lm.current = Fm.stop;
        const {
          ctx: hm,
          reset: bm
        } = Fm, am = (0, DU.isWebKit)(), km = Hm => {
          am ? bm() : hm.clearRect(0, 0, mm.width, mm.height), dm && hm.strokeText(Hm.toString(), mm.width / 2, mm.height / 2), hm.fillText(Hm.toString(), mm.width / 2, mm.height / 2)
        };
        am || mm.addEventListener("contextrestored", (() => {
          bm(), null !== Bm.current && km(Bm.current)
        })), Pm.current = km, null !== Bm.current && km(Bm.current)
      }), [Hm, Um, dm]), (0, hm.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: Hm ? "flex" : "none"
        },
        children: [(0, hm.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Um && (0, hm.jsx)("span", {
          className: "FpsText",
          ref: Dm
        }), !Um && (0, hm.jsx)("canvas", {
          className: "FpsCanvas",
          ref: xm,
          width: 48,
          height: 16
        })]
      })
    }));

    function ca(mm) {
      return Math.sign(mm) * Math.round(100 * Math.abs(mm))
    }

    function va(mm) {
      let {
        getCoordinates: Hm,
        showChunkCoords: Um,
        columns: dm,
        outlined: xm
      } = mm;
      const Dm = (0, Am.useRef)(null);
      return Ra((() => {
        const mm = Dm.current,
          Am = window.getComputedStyle(mm.parentElement);
        let Bm = !0,
          Pm = null;
        const Lm = Ka(mm, Am, Ma(dm), xm, (() => {
          var mm;
          Bm = !0, null === (mm = Pm) || void 0 === mm || mm()
        }));
        if (!Lm) return;
        const {
          ctx: Fm,
          reset: hm
        } = Lm;
        let bm = 0,
          am = 0,
          Rm = 0,
          lm = 0,
          Im = 0,
          Nm = 0;
        const sm = () => {
          Bm = !0
        };
        document.fonts.load(Fm.font).then(sm, sm);
        const pm = () => {
          hm(), sm()
        };
        mm.addEventListener("contextrestored", pm);
        const Mm = (0, DU.isWebKit)();
        let Km = performance.now();
        const Qm = () => {
          var Am, Dm, Pm, pm, Qm, qm;
          const cm = performance.now();
          Mm && cm - Km >= 1e3 && (Km = cm, hm(), sm());
          const [Xm, tm, jm] = Hm(), Zm = ca(Xm), Cm = ca(tm), nm = ca(jm);
          let om = null;
          if (Um) {
            const mm = km.gameBridge.lookup("localPos", null);
            om = (0, bH.R)(mm[0], mm[1], mm[2])
          }
          const zm = null !== (Am = null === (Dm = om) || void 0 === Dm ? void 0 : Dm[0]) && void 0 !== Am ? Am : 0,
            Jm = null !== (Pm = null === (pm = om) || void 0 === pm ? void 0 : pm[1]) && void 0 !== Pm ? Pm : 0,
            um = null !== (Qm = null === (qm = om) || void 0 === qm ? void 0 : qm[2]) && void 0 !== Qm ? Qm : 0;
          if (!Bm && Zm === bm && Cm === am && nm === Rm && zm === lm && Jm === Im && um === Nm) return;
          Bm = !1, bm = Zm, am = Cm, Rm = nm, lm = zm, Im = Jm, Nm = um;
          const Tm = [(Zm / 100).toFixed(2), (Cm / 100).toFixed(2), (nm / 100).toFixed(2)];
          om && Tm.unshift(`${zm} ${Jm} ${um}`), Fm.clearRect(0, 0, mm.width, mm.height);
          const em = mm.height / 2;
          let Sm = 0;
          const rm = Lm.fontSizePx();
          for (let mm = 0; mm < Tm.length; mm++) {
            const Hm = rm * dm[mm];
            xm && Fm.strokeText(Tm[mm], Sm + Hm / 2, em, Hm), Fm.fillText(Tm[mm], Sm + Hm / 2, em, Hm), Sm += Hm
          }
        };
        Pm = Qm;
        const qm = (0, FB.ob)(Qm);
        return () => {
          qm(), Lm.stop(), mm.removeEventListener("contextrestored", pm)
        }
      }), [Hm, Um, dm, xm]), (0, hm.jsx)("div", {
        className: "CoordinateUI",
        children: (0, hm.jsx)("canvas", {
          ref: Dm,
          className: "CoordinateCanvas",
          width: 16 * Ma(dm),
          height: 16
        })
      })
    }
    const Xa = (0, Am.memo)((function(mm) {
        let {
          outlined: Hm = !1
        } = mm;
        const Um = (0, Am.useCallback)((() => {
          const mm = km.gameBridge.lookup("localPos", null);
          return [mm[0], mm[1], mm[2]]
        }), []);
        return (0, hm.jsx)(va, {
          getCoordinates: Um,
          showChunkCoords: !1,
          columns: Hm ? Na : Ia,
          outlined: Hm
        })
      })),
      ta = (0, Am.memo)((function(mm) {
        let {
          outlined: Hm = !1
        } = mm;
        const Um = (0, Am.useCallback)((() => {
          const mm = km.gameBridge.lookup("localPos", null),
            Hm = kF.h.Bb;
          let Um = mm[0] % Hm,
            dm = mm[1] % Hm,
            xm = mm[2] % Hm;
          return Um < 0 && (Um += Hm), dm < 0 && (dm += Hm), xm < 0 && (xm += Hm), [Um, dm, xm]
        }), []);
        return (0, hm.jsx)(va, {
          getCoordinates: Um,
          showChunkCoords: !0,
          columns: Hm ? pa : sa,
          outlined: Hm
        })
      }));
    var ja = Um(2990),
      Za = Um(1953);
    const Ca = (0, Am.memo)((function() {
      const mm = (0, pm.h)("maxAuraLevel");
      return 0 === mm ? null : (0, hm.jsx)(na, {
        maxLevel: mm
      })
    }));

    function na(mm) {
      let {
        maxLevel: Hm
      } = mm;
      const Um = (0, pm.h)("auraPerLevel"),
        dm = (0, Am.useRef)(Um);
      dm.current = Um;
      const [xm, Dm] = (0, Am.useState)((() => {
        var mm;
        return null !== (mm = km.gameBridge.latest("aura")) && void 0 !== mm ? mm : void 0
      })), [Bm, Pm] = (0, Am.useState)((() => sF(xm, Um, Hm))), [Lm, Fm] = (0, Am.useReducer)((mm => mm + 1), 0), bm = (0, Am.useRef)(null), am = (0, Am.useRef)([]), Rm = (0, Am.useRef)({
        width: 0,
        level: 0
      }), lm = (0, Am.useRef)(null), Im = (0, Am.useRef)(null), Nm = (0, Am.useRef)(!1);

      function sm() {
        clearTimeout(Im.current), clearTimeout(lm.current), Im.current = null, lm.current = null, am.current = [], Rm.current = {
          width: 0,
          level: 0
        }, Nm.current = !0, Dm(void 0), Pm(0)
      }

      function Mm(mm) {
        Im.current && clearTimeout(Im.current), Im.current = setTimeout((() => {
          const Um = Nm.current ? void 0 : xm;
          Nm.current = !1;
          const Am = dm.current,
            Bm = NF(mm, Am);
          if (null === Bm) return Im.current = null, void Dm(mm);
          const Pm = Math.floor(Um / Am),
            Lm = sF(mm, Am, Hm);
          mm > Um && UF.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Bm > Pm ? (Bm % 5 === 0 && UF.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Fm(), am.current.push({
            width: 100,
            level: Pm
          })) : Bm < Pm && am.current.push({
            width: 0,
            level: Pm
          }), mm === Um && Bm === Pm || am.current.push({
            width: Lm,
            level: Bm
          }), Dm(mm), Qm()
        }), 50)
      }(0, Am.useEffect)((() => () => {
        qm(), clearTimeout(Im.current), Im.current = null
      }), []), (0, Om.b)("aura", (mm => {
        null !== mm ? Mm(mm) : sm()
      }));
      const Km = (0, Am.useRef)(Mm);

      function Qm() {
        if (null !== lm.current) return;
        if (0 === am.current.length) return;
        const {
          width: mm,
          level: Hm
        } = am.current.shift();
        let Um;
        if (Hm !== Rm.current.level && Hm > Rm.current.level !== mm > Rm.current.width) {
          const dm = Hm > Rm.current.level;
          Um = dm ? mm : 100 - mm, bm.current.style.transition = "none", bm.current.style.width = dm ? "0%" : "100%", bm.current.offsetWidth
        } else Um = Math.abs(mm - Rm.current.width);
        const dm = 100 * Um / 20;
        bm.current.style.transition = `width ${dm}ms linear`, Pm(mm), Rm.current = {
          width: mm,
          level: Hm
        }, am.current.length > 0 && (lm.current = setTimeout((() => {
          lm.current = null, Qm()
        }), dm))
      }

      function qm() {
        clearTimeout(lm.current), lm.current = null, am.current = []
      }
      Km.current = Mm, (0, Am.useEffect)((() => (0, FD.r)((() => {
        sm();
        const mm = km.gameBridge.latest("aura");
        null !== mm && Km.current(mm)
      }))), []);
      const cm = NF(xm, Um),
        tm = null !== cm;
      return (0, Am.useLayoutEffect)((() => {
        if (qm(), !tm) return;
        const mm = sF(xm, Um, Hm);
        Rm.current = {
          width: mm,
          level: cm
        }, Pm(mm)
      }), [tm]), (0, Xm.f)(), tm ? (0, hm.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, hm.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, hm.jsx)(Za.b, {
            showSignal: Lm,
            particleElement: (0, hm.jsx)("img", {
              src: (0, uL.f)("glint"),
              alt: ""
            })
          }), (0, hm.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, uL.f)("glint"),
            alt: "aura"
          }), (0, hm.jsx)("div", {
            className: "AuraBarLabelText",
            children: cm
          })]
        }), (0, hm.jsx)(tx.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, hm.jsx)("div", {
            ref: bm,
            className: "AuraBarBackground",
            style: {
              width: `${Bm}%`
            }
          })
        })]
      }) : null
    }
    var oa = Um(6068);

    function za(mm) {
      mm.timed && (mm.endedAnimation = mm.timed.animation, mm.timed = null)
    }
    const Ja = (0, Am.memo)((function() {
      const mm = (0, Am.useRef)(null),
        Hm = (0, Am.useRef)(null),
        Um = (0, Am.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Lm.e)("middleScreenBarInitiate", (mm => {
        var dm;
        let {
          duration: xm,
          zD: Am,
          horizBarRemOffset: Dm
        } = mm;
        const Bm = Um.current;
        za(Bm);
        const Pm = Hm.current;
        if (!(xm >= 0) || !Pm) return;
        null === (dm = Bm.endedAnimation) || void 0 === dm || dm.cancel(), Bm.endedAnimation = null;
        const Lm = Pm.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: xm,
          fill: "forwards"
        });
        Bm.timed = {
          zD: Am,
          horizBarRemOffset: Dm,
          animation: Lm
        }
      })), (0, Lm.e)("middleScreenBarRemove", (() => {
        za(Um.current)
      })), (0, Am.useEffect)((() => {
        const dm = Um.current;
        let xm = Number.NaN,
          Am = Number.NaN,
          Dm = Number.NaN;
        return (0, FB.ib)((() => {
          var Um, Bm, Pm, Lm;
          const Fm = mm.current,
            hm = Hm.current;
          if (!Fm || !hm) return;
          null !== (Um = dm.timed) && void 0 !== Um && Um.zD && "finished" === dm.timed.animation.playState && za(dm), null === (Bm = dm.endedAnimation) || void 0 === Bm || Bm.cancel(), dm.endedAnimation = null;
          let bm = dm.timed ? 1 : 0;
          if (!dm.timed) {
            const mm = km.gameBridge.lookup("momentumFrac", null);
            bm = mm > 0 ? 1 : 0, mm !== Dm && (Dm = mm, hm.style.transform = `scaleX(${mm})`)
          }
          const am = null !== (Pm = null === (Lm = dm.timed) || void 0 === Lm ? void 0 : Lm.horizBarRemOffset) && void 0 !== Pm ? Pm : 0;
          am === xm && bm === Am || (xm = am, Am = bm, Fm.style.transform = `translateX(calc(-50% + ${am}rem)) scaleX(${bm})`)
        }))
      }), []), (0, hm.jsx)("div", {
        className: "MiddleScreenBar",
        ref: mm,
        children: (0, hm.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: Hm
        })
      })
    }));
    var ua = Um(7971),
      Ta = Um(6299);

    function ea() {
      const {
        t: mm
      } = (0, Km.I)(), Hm = (0, Lm.h)("serverUpdating", null), Um = (0, Ta.d)(250, null !== Hm);
      return null === Hm || Um - Hm > 3e4 ? null : (0, hm.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, hm.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: mm("updateWaiting:updatingIn", {
            countdown: (0, ua.j)(Hm - Um)
          })
        }), (0, hm.jsx)("div", {
          children: mm("updateWaiting:bringYouBack")
        })]
      })
    }
    var Sa = Um(43411),
      ra = Um(2693),
      ga = Um(2663);
    const ya = [{
        translationKey: "general:interact"
      }],
      Ea = (0, Am.memo)((function() {
        var mm;
        const Hm = (0, pm.h)("crosshairText"),
          {
            interactPrompt: Um,
            blockText: dm,
            neededTool: xm
          } = (0, Om.h)("crosshairTarget"),
          {
            isTouchScreen: Dm
          } = (0, sm.l)(["isTouchScreen"]),
          Bm = (0, wm.x)(),
          Pm = (0, ra.d)("alt-fire");
        (0, Am.useEffect)((() => {
          km.gameBridge.send("setCrosshairInteractPrompt", !Dm || Bm ? "key" : "touch")
        }), [Dm, Bm]);
        const [bm, am] = (0, Am.useReducer)((mm => mm + 1), 0);
        (0, Lm.e)("customBindingsChanged", am);
        const Rm = null !== Um && (Bm && null !== Pm || !Dm && null !== (0, JL.p)("alt-fire"));
        let lm = null;
        null !== dm ? lm = dm : null !== Hm && "" !== Hm ? lm = Hm : null !== xm && (lm = [{
          icon: xm,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const Im = (0, Am.useRef)(null),
          Nm = JSON.stringify(Rm ? null !== (mm = Um.label) && void 0 !== mm ? mm : ya : lm);
        var Mm;
        return (0, hx.c)(Rm || !!lm, Im, Nm), Rm ? (0, hm.jsxs)("div", {
          ref: Im,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, hm.jsx)(ga.e, {
            noaAction: "alt-fire"
          }), (0, hm.jsx)(Fm.d, {
            text: null !== (Mm = Um.label) && void 0 !== Mm ? Mm : ya
          })]
        }) : lm ? (0, hm.jsx)("div", {
          ref: Im,
          className: "CrosshairText SmallTextBold",
          children: (0, hm.jsx)(Fm.d, {
            text: lm
          })
        }) : null
      }));
    var Va = Um(6075);
    const Wa = (0, Am.memo)((function() {
      var mm;
      const {
        interactPrompt: Hm
      } = (0, Om.h)("crosshairTarget"), {
        menuStack: Um
      } = (0, sm.l)(["menuStack"]), dm = (0, Lm.h)("aimingOverlay", "none"), xm = (0, ZH.i)(), Am = (0, Va.e)();
      return null === Hm || Um.length > 0 || "sniper" === dm || xm || Am ? null : (0, hm.jsx)(Oa, {
        label: null !== (mm = Hm.label) && void 0 !== mm ? mm : ya
      })
    }));

    function Oa(mm) {
      let {
        label: Hm
      } = mm;
      const Um = (0, qd.p)(gU.e.Interact, !1);
      return (0, Am.useEffect)((() => (am.l.Oh(RH.v), () => {
        am.l.Oh(RH.v)
      })), []), (0, hm.jsx)("div", {
        ref: Um,
        className: "TouchInteractHit",
        children: (0, hm.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, hm.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, hm.jsx)(Jm.d, {
              name: "hand-back-point-up"
            })
          }), (0, hm.jsx)(Fm.d, {
            text: Hm
          })]
        })
      })
    }
    var fa = Um(39908),
      Ga = Um(2446),
      wa = Um(39913);
    const Ya = "ScreenshotMode";
    let ia = [];
    const mk = new Set;

    function Hk(mm) {
      ia = mm;
      for (const Hm of mk) Hm(mm)
    }
    const Uk = (0, Am.memo)((function() {
      const {
        screenshotMode: mm,
        isTouchScreen: Hm,
        menuStack: Um
      } = (0, sm.l)(["screenshotMode", "isTouchScreen", "menuStack"]), dm = Um.length > 0, xm = (0, Om.h)("localPlayerAlive");
      return (0, Am.useEffect)((() => {
        !mm || !dm && Hm && xm || (0, fa.h)()
      }), [mm, dm, Hm, xm]), (0, Am.useEffect)((() => fa.h), []), (0, Am.useEffect)((() => {
        if (mm) return document.documentElement.classList.add(Ya), (0, yU.j)(SU.z.ScreenshotMode, SU.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(Ya), (0, yU.j)(SU.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [mm]), mm ? (0, DP.createPortal)((0, hm.jsx)(dk, {}), (0, kP.e)()) : null
    }));

    function dk() {
      const {
        t: mm
      } = (0, Km.I)(), [Hm, Um] = (0, Am.useState)(!1), [dm, xm] = (0, Am.useState)(0), [Dm, Bm] = (0, Am.useState)(null), Pm = function() {
        const [mm, Hm] = (0, Am.useState)(ia);
        return (0, Am.useEffect)((() => (mk.add(Hm), Hm(ia), () => {
          mk.delete(Hm)
        })), []), mm
      }(), Lm = (0, Am.useRef)(), Fm = (0, Am.useRef)(!1);
      (0, Am.useEffect)((() => () => {
        clearTimeout(Lm.current)
      }), []);
      const bm = mm => {
          clearTimeout(Lm.current), Bm(mm), mm && (Lm.current = setTimeout((() => {
            Bm(null)
          }), 2e3))
        },
        am = (Hm, Um) => {
          switch (Hm) {
            case "saved":
              bm(mm("screenshotMode:saved"));
              break;
            case "denied":
              bm(mm("screenshotMode:denied"));
              break;
            case "needsTap":
              ia.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), bm(mm("screenshotMode:saveWaitingFirst"))) : Hk([...ia, Um])
          }
        },
        km = Hm => {
          console.error("Screenshot mode: the photo wasn't saved", Hm), bm(mm(Hm instanceof fa.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, hm.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, hm.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, hm.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), dm > 0 && (0, hm.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, dm), (0, hm.jsx)(tx.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": mm("screenshotMode:back"),
          onClick: fa.h,
          children: (0, hm.jsx)(Jm.d, {
            name: "arrow-left"
          })
        }), (0, hm.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": mm("screenshotMode:takePhoto"),
          "aria-busy": Hm,
          onClick: () => {
            (async () => {
              if (!Hm) {
                Um(!0), bm(null);
                try {
                  const mm = await (0, fa.l)();
                  xm((mm => mm + 1)), am(await (0, wa.d)(mm), mm)
                } catch (mm) {
                  km(mm)
                } finally {
                  Um(!1)
                }
              }
            })()
          },
          children: (0, hm.jsx)(Jm.d, {
            name: "camera-alt"
          })
        }), null !== Dm ? (0, hm.jsx)(tx.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: Dm
        }) : Pm.length > 0 && (0, hm.jsxs)(tx.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Fm.current) return;
            Fm.current = !0;
            const [mm] = ia;
            Hk(ia.slice(1));
            const Hm = Hm => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", Hm), (0, Ga.b)(mm, mm.name), am("saved", mm)
            };
            (0, wa.f)(mm).then((Um => {
              "needsTap" === Um ? Hm(Um) : am(Um, mm)
            }), Hm).catch(km).finally((() => {
              Fm.current = !1
            }))
          },
          children: [(0, hm.jsx)(Jm.d, {
            name: "image"
          }), mm("screenshotMode:savePhoto"), Pm.length > 1 && ` (${Pm.length})`]
        })]
      })
    }
    var xk = Um(8538),
      Ak = Um(8620);
    const Dk = (0, Am.forwardRef)((function(mm, Hm) {
        let {
          text: Um,
          className: dm,
          children: xm
        } = mm;
        return Um.hasText ? (0, hm.jsx)("div", {
          ref: Hm,
          className: Bm()("HudTextPanel", dm, {
            NoBackground: !Um.showBackground
          }),
          children: null !== xm && void 0 !== xm ? xm : (0, hm.jsx)(Fm.d, {
            text: Um.content
          })
        }) : null
      })),
      Bk = (0, Am.memo)((function() {
        const mm = (0, pm.p)("middleTextTop"),
          [Hm, Um] = (0, Am.useState)(null),
          dm = (0, FA.S)(Hm);
        return mm.hasText ? (0, hm.jsx)("div", {
          className: Bm()("MiddleTextTopContainer", {
            MiddleTextTopBelow: dm
          }),
          children: (0, hm.jsx)(Dk, {
            ref: Um,
            className: "MiddleTextTop",
            text: mm
          })
        }) : null
      }));
    var Pk = Um(144),
      Lk = Um(7726);
    const Fk = (0, Am.memo)((function() {
      const {
        t: mm
      } = (0, Km.I)(), [Hm, Um] = (0, Am.useState)(!1), dm = (0, Am.useRef)(!1), xm = function(mm) {
        let {
          gameNameWithVariation: Hm,
          lobbyName: Um
        } = mm;
        if ((0, Pk.i)(Hm)) return "customGame";
        if ((0, LL.x)(Um)) return "lobby";
        return null
      }((0, Om.h)("connectedGame"));
      if (!xm || Hm) return null;
      const Dm = Lk.e[xm];
      return (0, hm.jsx)(WP.d, {
        tooltipInner: (0, hm.jsx)("div", {
          children: mm(Dm.reportButtonTooltip)
        }),
        children: (0, hm.jsx)("div", {
          children: (0, hm.jsx)(Zx.T, {
            onClick: () => {
              dm.current || (dm.current = !0, (0, Lk.i)(Dm).then((mm => {
                null !== mm && void 0 !== mm && mm.selectedPolicyId && (km.gameBridge.send("reportLobbyOrGame", {
                  target: xm,
                  policy: mm.selectedPolicyId,
                  details: mm.cP
                }), Um(!0))
              })).finally((() => {
                dm.current = !1
              })))
            }
          })
        })
      })
    }));
    var hk = Um(40104);
    const bk = (0, Am.memo)((function(mm) {
      let {
        logoFace: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        userContext: dm,
        isUserContextUpdating: xm
      } = (0, Ox.e)(), {
        lobbyName: Dm,
        shownLobbyName: Bm
      } = (0, Om.h)("connectedGame"), Pm = (0, hk.d)(), [Lm, Fm] = (0, Am.useState)(null);
      return (0, Am.useEffect)((() => {
        xm || GB.d.getFavouriteLobbies(dm).then((mm => {
          console.log("Got favourite lobbies", mm), Fm(mm)
        }))
      }), [xm, dm]), (0, hm.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, hm.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: mm => {
            mm.stopPropagation(), mm.preventDefault()
          },
          onClick: () => {
            FH.d.toggleFromKey(hH.P)
          },
          children: [Hm && (0, hm.jsx)(oP.e, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, hm.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, hm.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Pm && (0, hm.jsx)(oP.e, {}), Pm]
        }), (0, hm.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, hm.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: Bm
        }), (0, LL.x)(Dm) && (0, hm.jsx)(WP.d, {
          tooltipInner: (0, hm.jsx)("div", {
            children: Um(null !== Lm && Lm.includes(Dm) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, hm.jsx)("div", {
            children: (0, hm.jsx)(Zx.v, {
              isLiked: null !== Lm && Lm.includes(Dm),
              onClick: () => {
                try {
                  if (!Lm) return;
                  Lm.includes(Dm) ? (GB.d.unfavouriteLobby(dm, Dm).catch((mm => {
                    console.error("Failed to favourite lobby", mm)
                  })), Fm(Lm.filter((mm => mm !== Dm)))) : (GB.d.favouriteLobby(dm, Dm).catch((mm => {
                    console.error("Failed to favourite lobby", mm)
                  })), Fm([...Lm, Dm]))
                } catch (mm) {
                  console.error("Failed to like lobby", mm)
                }
              },
              isLoading: null === Lm
            })
          })
        }), (0, hm.jsx)(Fk, {})]
      })
    }));
    var ak = Um(5192),
      kk = Um(4953);

    function Rk(mm) {
      let {
        hudId: Hm,
        glyph: Um,
        name: dm,
        noaAction: xm,
        analyticsClick: Am,
        onClick: Dm,
        touchPressOn: Pm = "pointerup",
        cameraKeeper: Lm = !1,
        clickSound: Fm,
        children: bm
      } = mm;
      const {
        isTouchScreen: am
      } = (0, sm.l)(["isTouchScreen"]);
      return (0, hm.jsxs)(Zx.X, {
        className: Bm()("LeftMenuButton", null !== Hm && RH.q[Hm]),
        title: dm,
        analyticsClick: Am,
        showPress: !0,
        touchPressOn: Pm,
        cameraKeeper: Lm && am,
        clickSound: Fm,
        focusOnClick: !1,
        onClick: Dm,
        children: [Um, (0, hm.jsx)("span", {
          className: "VisuallyHidden",
          children: dm
        }), bm && (0, hm.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: bm
        }), null !== xm && !am && (0, hm.jsx)(ga.e, {
          className: "LeftMenuButtonKey",
          noaAction: xm,
          padHidesKey: !0
        })]
      })
    }
    const lk = (0, Am.memo)((function(mm) {
        let {
          showChat: Hm
        } = mm;
        const {
          isTouchScreen: Um
        } = (0, sm.l)(["isTouchScreen"]), dm = (0, FH.n)(), xm = (0, CH.c)(), Dm = (0, kk.u)(), {
          t: Pm
        } = (0, Km.I)(), Lm = (0, gB.s)((0, hd.f)().hudElements, !0).join(), Fm = !Um || ((0, hH.s)(dm) || !(0, hH.i)(dm)) && !xm, bm = (0, Am.useRef)(!1);
        if ((0, Am.useLayoutEffect)((() => {
            if (Um && "" !== Lm) return am.l.Oh(RH.v), () => {
              am.l.Oh(RH.v)
            }
          }), [Um, Lm, Fm, Hm]), !Fm) return null;
        const km = (0, hm.jsx)(Rk, {
          hudId: "settings",
          glyph: (0, hm.jsx)(oP.e, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Pm("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            FH.d.toggleFromKey(hH.P)
          }
        });
        return (0, hm.jsxs)("div", {
          className: Bm()("LeftMenuButtons", {
            WithTitleBar: !Um
          }),
          "data-holds-camera-keeper": Um ? "" : void 0,
          onPointerDownCapture: () => {
            bm.current = (0, vU.e)()
          },
          children: [Um && km, !Um && (0, hm.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [km, (0, hm.jsx)(bk, {
              logoFace: !1
            })]
          }), Um && Hm && (0, hm.jsx)(Rk, {
            hudId: "menuChat",
            glyph: (0, hm.jsx)(Jm.d, {
              name: "comment-dots"
            }),
            name: Pm("general:chat"),
            noaAction: null,
            onClick: () => {
              bm.current || (0, vU.p)()
            }
          }), Um && DU.featureFlags.useSocialFeatures && (0, hm.jsx)(Rk, {
            hudId: "social",
            glyph: (0, hm.jsx)(Jm.d, {
              name: "user-group"
            }),
            name: Pm("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              FH.d.openPage(Vm.q.SOCIAL)
            },
            children: (0, hm.jsx)(ak.c, {})
          }), (0, hm.jsx)(Rk, {
            hudId: "perspective",
            glyph: (0, hm.jsx)(Jm.d, {
              name: "video"
            }),
            name: Pm("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: mm => {
              (0, rU.e)(SU.w.Pov, mm.nativeEvent)
            }
          }), (0, hm.jsx)(Rk, {
            hudId: "emotes",
            glyph: (0, hm.jsx)(Jm.d, {
              name: kk.l.icon
            }),
            name: Pm("general:emotes"),
            noaAction: kk.l.noaAction,
            onClick: kk.l.open
          }), !Um && Dm.map((mm => (0, hm.jsx)(Rk, {
            hudId: null,
            glyph: (0, hm.jsx)(Jm.d, {
              name: mm.icon
            }),
            name: Pm("general:invite"),
            noaAction: mm.noaAction,
            onClick: mm.open
          }, mm.id)))]
        })
      })),
      Ik = (0, Am.memo)((function() {
        const mm = (0, pm.d)();
        return (0, hm.jsx)(hm.Fragment, {
          children: mm.map(((mm, Hm) => (0, hm.jsx)(Dk, {
            className: "HeaderChip",
            text: mm
          }, Hm)))
        })
      }));
    var Nk = Um(39920);
    const sk = (0, Am.memo)((function(mm) {
      let {
        position: Hm
      } = mm;
      return (0, oU.b)("experimentalNewHud") ? (0, hm.jsx)(pk, {
        position: Hm
      }) : null
    }));

    function pk(mm) {
      let {
        position: Hm
      } = mm;
      const {
        clientEscMenuOptions: Um,
        sessionReplayRecording: dm,
        isTouchScreen: xm
      } = (0, sm.l)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), Am = (0, pm.n)("hideCoordinates"), {
        t: Dm
      } = (0, Km.I)();
      return (0, Nk.i)(Um, xm) !== Hm ? null : (0, hm.jsxs)("div", {
        className: Bm()("HudInfo", {
          TopLeft: "topLeft" === Hm,
          TopRight: "topRight" === Hm,
          BottomLeft: "bottomLeft" === Hm,
          Hotbar: "hotbar" === Hm,
          Touch: xm
        }),
        children: [(0, hm.jsx)("div", {
          className: Bm()("HudInfoSegment", {
            Hidden: !Um.showFPS
          }),
          children: (0, hm.jsx)(qa, {
            show: Um.showFPS,
            asText: dm,
            outlined: !0
          })
        }), !Am && Um.showCoordinates && (0, hm.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": Dm("hudInfo:worldPosition"),
          children: [(0, hm.jsx)(Jm.d, {
            name: "globe"
          }), (0, hm.jsx)(Xa, {
            outlined: !0
          })]
        }), !Am && Um.showChunkCoordinates && (0, hm.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": Dm("hudInfo:chunk"),
          children: [(0, hm.jsx)(Jm.d, {
            name: "grid-2"
          }), (0, hm.jsx)(ta, {
            outlined: !0
          })]
        }), (0, hm.jsx)("div", {
          className: "HudInfoChips",
          children: (0, hm.jsx)(Ik, {})
        })]
      })
    }
    const Mk = (0, Am.memo)((function(mm) {
      let {
        showChat: Hm
      } = mm;
      const {
        isTouchScreen: Um
      } = (0, sm.l)(["isTouchScreen"]), dm = (0, Am.useRef)(null), xm = (0, Am.useRef)(null), Dm = (0, Am.useRef)(null);
      return (0, Am.useLayoutEffect)((() => {
        const mm = (0, FA.X)(dm.current, document.documentElement, FA.j),
          Hm = (0, FA.X)(xm.current, Dm.current, "--chat-column-height");
        return () => {
          mm(), Hm()
        }
      }), []), (0, hm.jsxs)(hm.Fragment, {
        children: [(0, hm.jsxs)("div", {
          className: FA.q,
          ref: dm,
          "data-holds-camera-keeper": Um ? "" : void 0,
          children: [Um && (0, hm.jsx)(bk, {
            logoFace: !1
          }), (0, hm.jsx)(lk, {
            showChat: Hm
          })]
        }), (0, hm.jsx)("div", {
          className: "TopLeftElements",
          ref: xm,
          "data-holds-camera-keeper": "",
          children: (0, hm.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: Hm && (0, hm.jsx)(TU, {})
          })
        }), (0, hm.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: Dm,
          children: (0, hm.jsx)(sk, {
            position: "topLeft"
          })
        })]
      })
    }));
    var Kk = Um(13655),
      Qk = Um(43434),
      qk = Um(10905),
      ck = Um(43442),
      vk = Um(39986),
      Xk = Um(4714),
      tk = Um(4191),
      jk = Um(4223),
      Zk = Um.n(jk);
    const Ck = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      nk = "EV_boolean",
      zk = "EV_double",
      Jk = "EV_string",
      uk = "EV_doubleArr",
      Tk = "EV_armour",
      ek = "EV_other",
      Sk = "EV_cosmetics",
      rk = "OEV_boolean",
      gk = "OEV_int",
      yk = "OEV_double",
      Ek = "OEV_string",
      Vk = "OEV_stringArr",
      Wk = "OEV_meshScaling",
      Ok = "IV_int",
      fk = "IV_string",
      Gk = "IV_doubleArr",
      wk = "IV_double",
      Yk = "HV_int",
      ik = "HV_slots",
      mR = "EnvV_string",
      HR = "EnvV_double",
      UR = "EnvV_doubleArr",
      dR = "EnvV_boolean",
      xR = {
        type: Jk,
        name: Jk,
        position: uk,
        rotation: uk,
        scale: zk,
        speed: zk,
        jumping: nk,
        crouching: nk,
        cameraPitch: zk,
        armSwinging: nk,
        heldItemName: Jk,
        heldItemEnchantmentTier: Jk,
        pose: Jk,
        followingEId: Jk,
        ridingVehicleEId: Jk,
        leaderboardTop: Jk,
        meshKind: Jk,
        meshOpts: Jk,
        followingOffset: uk,
        shouldMatchFollowingEntityRotation: nk,
        meshOffset: uk,
        baseRenderHeading: zk,
        armour: Tk,
        Sb: ek,
        playerCustomisations: Sk,
        variation: Jk,
        metaInfo: Jk,
        soundName: Jk,
        volume: zk,
        refDistance: zk,
        maxHearDist: zk,
        rate: zk,
        aiState: Jk,
        meshAttachments: Jk,
        meshParticleSystems: Jk,
        breaking: Jk
      },
      AR = {
        opacity: yk,
        zIndex: gk,
        overlayColour: Ek,
        canSee: rk,
        meshScaling: Wk,
        nameTagInfo: Ek,
        multilineTextBox: Ek,
        hasPriorityNametag: rk,
        ranks: Vk,
        nameColour: Ek,
        _isAlive: rk,
        _invisibleEffect: rk,
        _invincible: rk,
        killfeedColour: Ek,
        hideNameSeed: gk,
        _glowingEffect: rk,
        lockHeadToBody: rk
      },
      DR = {
        itemName: fk,
        amount: Ok,
        position: Gk,
        size: wk,
        attributes: fk
      },
      BR = {
        skyBox: mR,
        fogColourOverride: mR,
        fogChunkDistanceOverride: HR,
        cameraTint: UR,
        fogOnSkybox: dR,
        fogBlockDistanceOverride: HR
      },
      PR = {
        type: "array",
        items: "double"
      },
      LR = {
        type: "array",
        items: "int"
      },
      FR = {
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
      hR = {
        type: "map",
        values: PR
      };

    function bR(mm, Hm) {
      return {
        type: "record",
        name: mm,
        fields: [{
          name: "x",
          type: Hm
        }]
      }
    }
    const aR = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", bR(rk, "boolean"), bR(gk, "int"), bR(yk, "double"), bR(Ek, "string"), bR(Vk, {
              type: "array",
              items: "string"
            }), bR(Wk, hR)]
          }]
        }
      },
      kR = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", bR(nk, "boolean"), bR(zk, "double"), bR(Jk, "string"), bR(uk, PR), bR(Tk, FR), bR(ek, aR), bR(Sk, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      RR = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", bR(Ok, "int"), bR(fk, "string"), bR(wk, "double"), bR(Gk, PR)]
          }]
        }
      },
      lR = {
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
      IR = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", bR(Yk, "int"), bR(ik, lR)]
        }]
      },
      NR = {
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
      sR = {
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
      pR = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", bR(mR, "string"), bR(HR, "double"), bR(UR, PR), bR(dR, "boolean")]
          }]
        }
      },
      MR = [{
        name: "rb",
        type: "record",
        fields: [{
          name: "pos",
          type: LR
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
          type: LR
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
      KR = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "yU",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "WU",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "OU",
              type: ["null", "string", PR],
              default: null
            }, {
              name: "fU",
              type: ["null", "double"],
              default: null
            }, {
              name: "GU",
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
          name: "Kd",
          type: "string"
        }, {
          name: "Qd",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "qd",
          type: "double"
        }, {
          name: "vd",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "PD",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: PR
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "hU",
          type: "string"
        }, {
          name: "sm",
          type: ["null", "double"],
          default: null
        }, {
          name: "pm",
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
          name: "Hd",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Ud",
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
      QR = [{
        name: "position",
        type: PR
      }, {
        name: "direction",
        type: PR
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

    function qR() {
      const mm = [{
        name: "entities",
        type: {
          type: "map",
          values: kR
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: RR
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: QR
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
              items: IR
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", NR],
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
              name: "hU",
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
        type: sR
      }, {
        name: "environment",
        type: pR
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: MR
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: KR
        }
      }), mm
    }
    const cR = {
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
                name: "Rb",
                type: "int"
              }, {
                name: "position",
                type: PR
              }, {
                name: "direction",
                type: PR
              }, {
                name: "easing",
                type: PR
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
    let vR;

    function XR(mm) {
      if (9 === mm) return vR ??= (Hm = [{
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
            name: "gb",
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
              type: LR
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
            fields: qR()
          }
        }
      }, cR], Zk().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: Hm
      }, {
        Hb: Object.create(null)
      })), vR;
      var Hm
    }
    var tR = Um(43448);
    let jR, ZR, CR, nR;
    const oR = 12;
    var zR, JR;
    const uR = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 2, 100, 16, 105, 4, !0, 106, 107, 15, 102, void 0, !1, 10, 5, 11, 9];

    function TR(mm) {
      return typeof rl !== uR[5] && rl ? (new rl).decode(new gl(mm)) : typeof yl !== uR[5] && yl ? yl.from(mm).toString("utf-8") : Wl(mm)
    }

    function eR() {}

    function SR() {
      SR = function() {}
    }
    var rR, gR;
    SR(zR = {}, JR = ["%E/s[MdAxcH):WYZjq<+TAWMH#q%,=qj|`~<wHoSTbl$u", "J{Lj+O~A2nX7o0wJ$mxl]k+$sMs^TrshryW:", "lhZgy/pF/}~tpa(x=0I7>(UgQ&P", "GL|).H!(T9Oam2QjDhr:)(;Z7nm/]I(FqQu}p4{PCn/Sa2|C#e#Tv", "A?+1?4$30wKfDDaj|}I)e4]~$", "+?2H{sh9,yL)R)T{NylJ!rg#Se=J*=1`X0OstfswY%!", "lLfE,0:ZI,qA^e}qP_Q}3H!;k<_~u@5~k*_84I5", "6aN<lXm|Q9u_q*_qFE:jCN58Dyv/uZVg%4`T}4Y74w./0r!g&Eh+y", "?_rU[NY~qyUAP2OJ{78N]U)ZH#s", "v<c<2/m|bp8!H*", "2`Y8SS.g<%HUBIpolty7$7bwK9dwcn9DI*6<QrCSG2aaQ3I{k:lUC}CS:", "LvbT5e^7Y%929OYF*zNEvZV6&z8{0*", ".:|Uu4RRnQEK>d/~/5", "T}4<.HJB9vC*,;kB{<*f&O^~1>ds1ZCvU{6HchU$=2S>2@XFU,@.5X@Z2ts", "ypj}YULu", '&eO18e5w0Mg^}%#J]9%$znZBinTjb38Dy}]f:h(Hw}30z@MS#_/jp";ZBnT', "v<^fTS+24?YaA&VgQt0U]}V{`?kU6;hZP<1>4k*/i8Lj,;8DH*A<lfT;", "6n8C#n{PWpbfz@)v4_W:,/ORD%Z6r0tg&_{:a7:Z6P+?fe<#)Ee$", "/k;1XN`+/226am.Zx9+1on5]cw:oGSDJ)EhCm?7!>y8<%orjU]L7l_:4Uy", "#DV^VEGkCv`S5&bwcU3CBNM2&eg/]%<", "okr}:Wj|Mt./|!VgXUkg.SJ;a2il=oojC<^sMPgpAep4iO/3pJcU@l5", "M}oH/7>Z[t1;O=%", 'Aac<7^8~Lty!"a<', 'kJM}:/ZZO<<{3r|"V5', "#4EmMXgg*9UAp*)w/v8BA=^!%w;NI0Qoy}Vm%/5", "U_8C%WZHyMkAW)|Dy9PlCnt;", 'tUF_q|Nh@p"', "|`d_&7`|6p16qrIv", "pU=$o+pFe,QAj;I{6y}^SI=BZ2iz&D&", 'UQg>hkCSa#+?"!#h<7o7f^h()', "!Qt<BE>8#<5CR~=j3e0m#=h~;&0)=IFjIQR$AE$P9v", "&_r<E/]wG2&!*dUjDT<Nk0TZL%y2MebZcn)>", "pja)eapSiv;::IHJ8SF}0XjMpPY7u", "s<3N0_Yk=!qH8*", "&:2l/hBwI8?T)E$o6jL$,0JH)", 'r0x)JR"2kM&km@d"D}7TSU[{f,^f/m:~U%s8pX~Z@baJ=mkj^oVU[O#u', '.}q}8eRv0e|U<Ioj8E>+q}!~Z<.~o0ZB}Q~m%/,$@9EpYm~h`v>_"R5', "@4k>]SLu", 'n0(^4kA9eQ|^"a"wZ}ef3M0B5pbfsa?hxQn7.ACPpppuu', "8k)$WMUFev>*h1VFA*XsoAPSk<Neu", "vE3Trl84g%7P<rbZ6_fD)e:!0z<BD1U=1&%H7=4BjeQu%1b~KU/lO/+2)", "+QLHceyHiQ~raWK3qt(<hk(~Myba/)`D", '.M"B!reB0p@kba5]vMurh}#$acebOa6Dju', ",`8B3=v2<vp)F@Sj+o~:<0>wGv#o[Z4qcq*g6E>4F!@0QZuob5", 'h}|}H+7B5ML/4d,"=E&<Ule!^Q{^`d*By:eggSGhLzG7?0GSM<uBRL:~a!P', "q0?mP?J~Cv4mY3E==<qBCM<PX28@H&]=Wny>BEq9!v5k||@hiQI$", "e0hr<ZfgAP+T(W`3$4J$]aLM^8hz:WlgooXg#Ov#:", 'lv8<|"t90eu.+DkBBeu', "uqr<cl9~Yvit*d3SLDl<as!!YvM", "E}hTp!V6be=69*joOQN<WWSWse*6T0rD$kVJNtJc:cRK$C93", "3}j^gU||y}}wi*", 'Atil"k>c`Qql$=2', "=9U_FA]~[Q.hs20Cj96m/r>!Z#hb?&SjJD;r6E/{izc,|%yC+txH0aJ~*", "NkXDX=5", "6Li$8W4;", "~4KD)6+_[vl)L)<wK_17wWF#W&DrEO!Fj*1$C", "m_|}67Uu", "xgXPL+A(n,8*]Ia3,quC,s~BYn6eI)~]`EU8U^KM!vTnyC:j", "Qv7_fM8!z24/eOcZQ}srqmy;T<>r*E6Dq*#gn6A(i%[a5XYJ7_H$:02WE2", "}Q{)k6B9HMl^3mwq/{>TXO!(+nlAF0`3=`$^=|eBMQ./42Bvj}A}X/vu", "up)jgRuSTz#0P0XJ,oCTFmQpr!.j73NqpjN)oR?Bk#|my|M{", '(h8<5(THac_ArCu{tUeg4d"/jp1!MZMJHq~:4o5', '2e{.yOgPMvWP/rsh)TCfiAHHFv^Z<Z`"eoL>ldRFAPka>;N#D&]_}?A:)', "|}M_JNFW4w", ")wo>GsoSgz:!,dRSNQU8Et^9o2.zF)", "Qte$LIz/Bw`", "Mkr:/Pq99%il#;8jq{sr|p84i8", "D{T:3E~Hd9W)L)hZT_bTx", "XQpHF?!(,v|,u", "s0=H/h=wX<}^(3^#J{*", '^Qj}Q"b4w9_wqCSwb<T<@E5]m96e)&Fj:mefd.pu', "]:^s3q<#.Ms/!2SB=yTBJSrB`8GMjsOCfQ(JT}g#c&X7{Cj]", "[,8}Pp[ut,*@am`D4t/>", "RJu+__&3|bj673sC]M~UW=VvQ&7U|!mC9T,fQ4TZ1ce)?&?Jq`]rD", "sQPHlh?!+vuQ#d;B#EI7*4$P/c_n@|XJ/}~:d^}kj&/&wok~~u", "2wJ>Hp`pSMv+`D9y>wi>", "iq5BNMJBceESBoZ=>go>/l8wJt(g#;ujupIJcegW3v,rr*2", "N_K186w80eA3C;zJ0DJfz^%Hp91|C;dqx};_zR<$f%~Q~C`Dh_=Hc0D8YQs", "r}~UoI|SR#Qzd3:wLhkDKr9~!tpS9na=`_BJj|Lu>n&_X*", "umm:Khqc@bRf5", 'N:%HefF$i,N&<0o#lEq<@OHBseQABo?J"t$<.mgpgz,yin<#b5', "H9Sg3|RvNndgZCPqFkJ$&Z@Z^n[1=o]=GhVUnfqHEc5kmoGhUt&.{M6/:", 'K<o7qpfFn8`$%oG@Je(Js!$+S#tmzr@"da;', 'Gvks56gS`vz:43Xq%M27{^!7`vj6)&xCTM^7|"k~)', "|:fj0kvF]%it=oOC<MX$l!u3Lna3`DRFDq%H`UGHH#dacZ5w", ')}U}_fC+^t82,%N"_L}H.HR$4w1@[Au~[QtUMPBZ>lIw;15g?{*', "L:]C9lP24,#6,nM{D&x$TU/2Pc2kD;", "z:l)?6m#^8g/7D;o", ";`L7PPd~u&Mf0n)woD*17=?kl2=$5*HC`E)f1Zl{iPS", 'U?hC%M*#T<C~QetZ&Dks7/aBY,*}!m1jU]pm"Uf2K}26HC)=', "Mt5.ld6u", "=E$^`_BA;90^c0OF8){U=U?;", "c)X%FIOj", "DvB|DX.E", "8iO;+04E", "Lg`Y;", "LqFU.Lr4", "ClVkO:3X", "SHNn{f4s", "rrIZ~", "q@*a`ThE", "$b2kO)<j", "R0F2`Thi", "XT$u}!Ki", "Y2?p7", "CMgU", "sM$uGwWi", "v2XQ", ">Mm|3NBi", '"j.2', "th0Z3J^S", "HRPq", "Kj~MOrRC", "*|JRD*_S"]), SR(Sl = function() {
      var mm, Hm, Um, dm = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      SR(mm = void 0, Hm = []);
      try {
        SR(mm = Object, Hm[uR[11]]("".__proto__.constructor.name))
      } catch (gl) {}
      mm: for (Um = uR[0]; Um < dm[uR[4]]; Um++) try {
        var xm;
        for (mm = dm[Um](), xm = uR[0]; xm < Hm[uR[4]]; xm++)
          if (typeof mm[Hm[xm]] === uR[5]) continue mm;
        return mm
      } catch (gl) {}
      return mm || this
    }() || {}, rl = Sl.TextDecoder, gl = Sl.Uint8Array, yl = Sl.fh, El = Sl.String || String, Vl = Sl.Array || Array, Wl = function() {
      var mm, Hm, Um = new Vl(128);
      return SR(mm = El[uR[8]] || El.fromCharCode, Hm = []),
        function(dm) {
          var xm, Am, Dm, Bm;
          for (SR(Am = void 0, Dm = dm[uR[4]], Hm[uR[4]] = uR[0]), Bm = uR[0]; Bm < Dm;) SR(Am = dm[Bm++], Am <= 127 ? xm = Am : Am <= 223 ? xm = (31 & Am) << uR[7] | dm[Bm++] & uR[6] : Am <= 239 ? xm = (Am & uR[26]) << uR[10] | (dm[Bm++] & uR[6]) << uR[7] | dm[Bm++] & uR[6] : El[uR[8]] ? xm = (Am & uR[9]) << 18 | (dm[Bm++] & uR[6]) << uR[10] | (dm[Bm++] & uR[6]) << uR[7] | dm[Bm++] & uR[6] : (xm = uR[6], Bm += uR[17]), Hm[uR[11]](Um[xm] || (Um[xm] = mm(xm))));
          return Hm.join("")
        }
    }()), (() => {
      function mm(mm) {
        return typeof zR[mm] === uR[5] ? zR[mm] = function(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm;
          for (SR(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = uR[0], Am = uR[0], Dm = -uR[1]), Bm = uR[0]; Bm < Um; Bm++) {
            var Pm = 'PjEW+nA9/FfpJqzg*b.{#GK1tN;Hhu"L|`VB_?:6Q2C5M)=}Id%]Ria&7Dr~4<w,y$!Uv0YZo8xkSXTc3m>Osl(^@[e'.indexOf(Hm[Bm]);
            if (Pm !== -uR[1])
              if (Dm < uR[0]) Dm = Pm;
              else {
                SR(Dm += Pm * uR[12], xm |= Dm << Am, Am += (Dm & uR[13]) > uR[14] ? uR[15] : uR[16]);
                do {
                  SR(dm.push(xm & uR[3]), xm >>= uR[2], Am -= uR[2])
                } while (Am > uR[9]);
                Dm = -uR[1]
              }
          }
          return Dm > -uR[1] && dm.push((xm | Dm << Am) & uR[3]), TR(dm)
        }(JR[mm]) : zR[mm]
      }
      mm(92) in eR && function() {
        var mm = function(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm = uR[0];
          for (SR(Hm = {}, Um = uR[0], dm = uR[0], xm = uR[0], Am = mm.length), Dm = uR[0]; Dm < Am; Dm++) {
            var Pm;
            for (SR(Hm = {}, Um = uR[0], dm = uR[1]), Pm = Dm + uR[1]; Pm < Am; Pm++) mm[Dm].x !== mm[Pm].x || mm[Dm].y !== mm[Pm].y ? (Hm[xm = mm[Dm].y === mm[Pm].y ? Number.MAX_SAFE_INTEGER : (mm[Dm].x - mm[Pm].x) / (mm[Dm].y - mm[Pm].y)] || (Hm[xm] = uR[0]), SR(Hm[xm]++, Um = Math.max(Um, Hm[xm]))) : dm++;
            SR(Um += dm, Bm = Math.max(Bm, Um))
          }
          return Bm
        };
        console.log(mm)
      }();
      const Hm = uR[20],
        Um = mm(93) + mm(94) + mm(95),
        dm = [uR[0], uR[1], uR[18], uR[17]].map((mm => {
          (function(mm) {
            return typeof zR[mm] === uR[5] ? zR[mm] = function(mm) {
              var Hm, Um, dm, xm, Am, Dm, Bm;
              for (SR(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = uR[0], Am = uR[0], Dm = -uR[1]), Bm = uR[0]; Bm < Um; Bm++) {
                var Pm = 'X48?1~/ba7P+qrA%]D^i#}5:ozl_*N>wYZ"FIGjtKEdyO(0vTB|LR=h.@xe)<9pcgu;f&H[WU$m2ksnCV`3M6!QSJ,{'.indexOf(Hm[Bm]);
                if (Pm !== -uR[1])
                  if (Dm < uR[0]) Dm = Pm;
                  else {
                    SR(Dm += Pm * uR[12], xm |= Dm << Am, Am += (Dm & uR[13]) > uR[14] ? uR[15] : uR[16]);
                    do {
                      SR(dm.push(xm & uR[3]), xm >>= uR[2], Am -= uR[2])
                    } while (Am > uR[9]);
                    Dm = -uR[1]
                  }
              }
              return Dm > -uR[1] && dm.push((xm | Dm << Am) & uR[3]), TR(dm)
            }(JR[mm]) : zR[mm]
          })(96) + "p" in eR && function() {
            var mm = function(mm) {
              var Hm, Um, dm, xm, Am = mm.length;
              for (SR(Hm = [], Um = uR[0], dm = uR[0], mm.sort(((mm, Hm) => mm - Hm))), xm = uR[0]; xm < Am; xm++)
                if (!(xm > uR[0] && mm[xm] === mm[xm - uR[1]]))
                  for (SR(Um = xm + uR[1], dm = Am - uR[1]); Um < dm;)
                    if (mm[xm] + mm[Um] + mm[dm] < uR[0]) Um++;
                    else if (mm[xm] + mm[Um] + mm[dm] > uR[0]) dm--;
              else {
                for (Hm.push([mm[xm], mm[Um], mm[dm]]); Um < dm && mm[Um] === mm[Um + uR[1]];) Um++;
                for (; Um < dm && mm[dm] === mm[dm - uR[1]];) dm--;
                SR(Um++, dm--)
              }
              return Hm
            };
            console.log(mm)
          }();
          let Hm = uR[0];
          for (let dm = uR[17]; dm >= uR[0]; dm--) {
            function xm(mm) {
              var Hm, Um, dm, xm, Am, Dm, Bm;
              for (SR(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = uR[0], Am = uR[0], Dm = -uR[1]), Bm = uR[0]; Bm < Um; Bm++) {
                var Pm = 'gXsjWZA7c=1vqD]rKaR;+QMHY|%km~20[tVbGL9{4UT$#BOfh?EpNnSCFiPdwx.3y8e>I,(lJ})6_!`u:&5z"/@^<*o'.indexOf(Hm[Bm]);
                if (Pm !== -uR[1])
                  if (Dm < uR[0]) Dm = Pm;
                  else {
                    SR(Dm += Pm * uR[12], xm |= Dm << Am, Am += (Dm & uR[13]) > uR[14] ? uR[15] : uR[16]);
                    do {
                      SR(dm.push(xm & uR[3]), xm >>= uR[2], Am -= uR[2])
                    } while (Am > uR[9]);
                    Dm = -uR[1]
                  }
              }
              return Dm > -uR[1] && dm.push((xm | Dm << Am) & uR[3]), TR(dm)
            }

            function Am(mm) {
              return typeof zR[mm] === uR[5] ? zR[mm] = xm(JR[mm]) : zR[mm]
            }

            function Dm() {
              const mm = require("big-integer");
              module.exports = class {
                static randomPrime(Hm) {
                  const Um = mm.one.shiftLeft(Hm - uR[1]),
                    dm = mm.one.shiftLeft(Hm).prev();
                  for (; uR[23];) {
                    let Hm = mm.randBetween(Um, dm);
                    if (Hm.isProbablePrime(256)) return Hm
                  }
                }
                static generate(Hm) {
                  const Um = mm(65537);
                  let dm, xm, Am;
                  do {
                    SR(dm = this.randomPrime(Hm / uR[18]), xm = this.randomPrime(Hm / uR[18]), Am = mm.lcm(dm.prev(), xm.prev()))
                  } while (mm.gcd(Um, Am).notEquals(uR[1]) || dm.minus(xm).abs().shiftRight(Hm / uR[18] - uR[19]).isZero());
                  return {
                    e: Um,
                    n: dm.multiply(xm),
                    d: Um.modInv(Am)
                  }
                }
                static encrypt(Hm, Um, dm) {
                  return mm(Hm).modPow(dm, Um)
                }
                static decrypt(Hm, Um, dm) {
                  return mm(Hm).modPow(Um, dm)
                }
                static encode(Hm) {
                  const Um = Hm.split("").map((mm => mm.charCodeAt())).join("");
                  return mm(Um)
                }
                static decode(mm) {
                  const Hm = mm.toString();
                  let Um = "";
                  for (let dm = uR[0]; dm < Hm.length; dm += uR[18]) {
                    let mm = Number(Hm.substr(dm, uR[18]));
                    mm <= 30 ? (Um += String.fromCharCode(Number(Hm.substr(dm, uR[17]))), dm++) : Um += String.fromCharCode(mm)
                  }
                  return Um
                }
              }
            }
            Am(97) in eR && Dm(), Hm = Hm << uR[2] | Um[Am(98) + Am(99)](mm * uR[22] + dm)
          }
          return Hm >>> uR[0]
        })),
        xm = (Hm, Um) => (mm(uR[19]) + "c" in eR && function() {
          var mm = function(mm) {
            var Hm, Um, dm, xm, Am = mm.length;
            for (SR(Hm = [], Um = uR[0], dm = uR[0], mm.sort(((mm, Hm) => mm - Hm))), xm = uR[0]; xm < Am; xm++)
              if (!(xm > uR[0] && mm[xm] === mm[xm - uR[1]]))
                for (SR(Um = xm + uR[1], dm = Am - uR[1]); Um < dm;)
                  if (mm[xm] + mm[Um] + mm[dm] < uR[0]) Um++;
                  else if (mm[xm] + mm[Um] + mm[dm] > uR[0]) dm--;
            else {
              for (Hm.push([mm[xm], mm[Um], mm[dm]]); Um < dm && mm[Um] === mm[Um + uR[1]];) Um++;
              for (; Um < dm && mm[dm] === mm[dm - uR[1]];) dm--;
              SR(Um++, dm--)
            }
            return Hm
          };
          console.log(mm)
        }(), Hm << Um | Hm >>> 32 - Um),
        Am = (Hm, Um, dm, Am, Dm) => {
          mm(101) in eR && function() {
            var mm = function(mm) {
              var Hm, Um, dm, xm, Am = mm.length;
              for (SR(Hm = [], Um = uR[0]), dm = uR[0]; dm < Am; dm++) Hm.push(dm !== uR[0] && mm[dm] > mm[dm - uR[1]] ? Hm[dm - uR[1]] + uR[1] : uR[1]);
              for (xm = Am - uR[1]; xm >= uR[0]; xm--) xm !== Am - uR[1] && mm[xm] > mm[xm + uR[1]] && (Hm[xm] = Math.max(Hm[xm], Hm[xm + uR[1]] + uR[1])), Um += Hm[xm];
              return Um
            };
            console.log(mm)
          }(), SR(Hm[Um] += Hm[dm], Hm[Dm] = xm(Hm[Dm] ^ Hm[Um], uR[20]), Hm[Am] += Hm[Dm], Hm[dm] = xm(Hm[dm] ^ Hm[Am], uR[10]), Hm[Um] += Hm[dm], Hm[Dm] = xm(Hm[Dm] ^ Hm[Um], uR[2]), Hm[Am] += Hm[Dm], Hm[dm] = xm(Hm[dm] ^ Hm[Am], uR[9]))
        };
      nR = (mm, Um, xm, Dm) => {
        function Bm(mm) {
          return typeof zR[mm] === uR[5] ? zR[mm] = function(mm) {
            var Hm, Um, dm, xm, Am, Dm, Bm;
            for (SR(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = uR[0], Am = uR[0], Dm = -uR[1]), Bm = uR[0]; Bm < Um; Bm++) {
              var Pm = 'JFiqQOoGpdUatrRMAPs%mgK>[eBl`7Cyuc4<VXW@EIb*/+hDnZ18YS2!:H#;0z,fj.v$5L6Tk"w&}|3x_N~?9{]()^='.indexOf(Hm[Bm]);
              if (Pm !== -uR[1])
                if (Dm < uR[0]) Dm = Pm;
                else {
                  SR(Dm += Pm * uR[12], xm |= Dm << Am, Am += (Dm & uR[13]) > uR[14] ? uR[15] : uR[16]);
                  do {
                    SR(dm.push(xm & uR[3]), xm >>= uR[2], Am -= uR[2])
                  } while (Am > uR[9]);
                  Dm = -uR[1]
                }
            }
            return Dm > -uR[1] && dm.push((xm | Dm << Am) & uR[3]), TR(dm)
          }(JR[mm]) : zR[mm]
        }
        const Pm = new DataView(Um[Bm(uR[27])], Um[Bm(103) + Bm(104)], oR),
          Lm = new Uint32Array(Hm);
        SR(Lm[Bm(uR[21])](dm), Lm[Bm(uR[21])](mm, uR[22]), Lm[uR[15]] = Pm[Bm(uR[24]) + Bm(uR[25])](uR[0], uR[23]), Lm[uR[16]] = Pm[Bm(uR[24]) + Bm(uR[25])](uR[22], uR[23]), Lm[uR[26]] = Pm[Bm(uR[24]) + Bm(uR[25])](uR[2], uR[23]));
        const Fm = new Uint32Array(Hm),
          hm = new Uint8Array(Fm[Bm(uR[27])]);
        for (let bm = uR[0], am = xm; bm < Dm[Bm(108)]; bm += Hm * uR[22], am++) {
          function km(mm) {
            var Hm, Um, dm, xm, Am, Dm, Bm;
            for (SR(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = uR[0], Am = uR[0], Dm = -uR[1]), Bm = uR[0]; Bm < Um; Bm++) {
              var Pm = ',SCnT3V$!q24v=ajB%bu~.WKg)Rt8G"IZ0?[c&LDxoA^#wUH9*@_e6Y}m/Nyf51+P|dJhzE`{FX<;MOl7r](>:kpsQi'.indexOf(Hm[Bm]);
              if (Pm !== -uR[1])
                if (Dm < uR[0]) Dm = Pm;
                else {
                  SR(Dm += Pm * uR[12], xm |= Dm << Am, Am += (Dm & uR[13]) > uR[14] ? uR[15] : uR[16]);
                  do {
                    SR(dm.push(xm & uR[3]), xm >>= uR[2], Am -= uR[2])
                  } while (Am > uR[9]);
                  Dm = -uR[1]
                }
            }
            return Dm > -uR[1] && dm.push((xm | Dm << Am) & uR[3]), TR(dm)
          }

          function Rm(mm) {
            return typeof zR[mm] === uR[5] ? zR[mm] = km(JR[mm]) : zR[mm]
          }
          SR(Lm[uR[10]] = am, Fm[Rm(109)](Lm));
          for (let Im = uR[0]; Im < uR[30]; Im++) {
            function Nm() {
              var mm;
              SR(mm = function(Hm, Um, dm) {
                var xm, Am, Dm, Bm = {};
                if (Hm[Um + dm] !== uR[28]) return Hm[Um + dm];
                if (Um === dm) return uR[23];
                for (xm = uR[0]; xm < Um.length; xm++) Bm[Um[xm]] === uR[28] && (Bm[Um[xm]] = uR[0]), Bm[dm[xm]] === uR[28] && (Bm[dm[xm]] = uR[0]), SR(Bm[Um[xm]]++, Bm[dm[xm]]--);
                for (Am in Bm)
                  if (Bm[Am] !== uR[0]) return Hm[Um + dm] = uR[29], uR[29];
                for (Dm = uR[1]; Dm < Um.length; Dm++)
                  if (mm(Hm, Um.substr(uR[0], Dm), dm.substr(uR[0], Dm)) && mm(Hm, Um.substr(Dm), dm.substr(Dm)) || mm(Hm, Um.substr(uR[0], Dm), dm.substr(dm.length - Dm)) && mm(Hm, Um.substr(Dm), dm.substr(uR[0], dm.length - Dm))) return Hm[Um + dm] = uR[23], uR[23];
                return Hm[Um + dm] = uR[29], uR[29]
              }, console.log((function(Hm, Um) {
                return mm({}, Hm, Um)
              })))
            }
            Rm(110) + "r" in eR && Nm(), SR(Am(Fm, uR[0], uR[22], uR[2], uR[10]), Am(Fm, uR[1], uR[31], uR[33], uR[15]), Am(Fm, uR[18], uR[7], uR[30], uR[16]), Am(Fm, uR[17], uR[9], uR[32], uR[26]), Am(Fm, uR[0], uR[31], uR[30], uR[26]), Am(Fm, uR[1], uR[7], uR[32], uR[10]), Am(Fm, uR[18], uR[9], uR[2], uR[15]), Am(Fm, uR[17], uR[22], uR[33], uR[16]))
          }
          for (let sm = uR[0]; sm < Hm; sm++) Fm[sm] += Lm[sm];
          const lm = Math[Rm(111)](Hm * uR[22], Dm[Rm(112)] - bm);
          for (let pm = uR[0]; pm < lm; pm++) {
            Rm(113), Dm[bm + pm] ^= hm[pm]
          }
        }
      }
    })();
    const yR = [2, 0, 1, 191, "c", 18, 161, 44, 126, 6, 4, 8, 255, "length", 203, 3, "a", "e", "undefined", void 0, 197, 81, "b", 63, "fromCodePoint", 7, 12, "push", 30, 245, 56, 85, "i", 91, 139, 8191, 88, 13, 14, 147, 151, "d", 196, 179, 9, 226, 237, "f", 24, 202, 37, 5, 43, 230, 233, 240, "g", 249, 106, 74, 115, !1, "h", 190, 132, 61, 137, 150, 206, 68, 174, !0, 170, null, 114, 65, 33554432, 67108864, 86, 117];

    function ER(...mm) {
      return mm[yR[13]] = yR[2], typeof rl !== yR[18] && rl ? (new rl).decode(new gl(mm[yR[1]])) : typeof yl !== yR[18] && yl ? yl.from(mm[yR[1]]).toString("utf-8") : Wl(mm[yR[1]])
    }

    function VR() {}

    function WR() {
      WR = function() {}
    }
    WR(rR = {}, gR = ['6sPw#Mg`M|a.d`XUrwte]dX,QdLWOTiU2rR%1DK,6|3{q"hB', "[,}|5zAx", "h9gF!)@", "?yquCAd?l;0zF_=UYRBqXtbb}`A7QDA2!XMOsFS){$/G|&KC1>)~u_Gx", "_VWwsAntk+]~B6/kraCP|PAwp94y)y;sNlU[PP{HOk", ";|z|9l~Ej?Z", "k1?7#MOE/$", '(=(u7;}"~0hPH_v"NsY}', "I,hGpbwt|N>~h(c4o;k[OZFbm|bKXta4^u4qvs|1h99s}O(k}Hv", "IB,IB>H&t}W74$kIvwJ|`", "J;GwD,JC>>w*XTUU93imwXtt$>nqVeQIP@", "H/9b.7v}q?@Fx", "UDpd%M6/fQdjb9*rwD8mz:`+<", "PN;e(lccHD~.DYdI[,XOk>_`r??KpYX+q)C|", "ir(umm_wK|{?s`%r2m[qaj/&,HJW7VS(imO{pP;CpZzPZ_r+Qk1|,?(?[H", 'O9~%qPBt]>1q^vksWq"e)7}"Q+fg4j.=7@', "pkjP@:hw`$50bY5CHd,bQZoE3k3zk>[85XLb[APLHD#~.98U#4A[kT;HY53", "(D8m866Lh9", 'VfYwftUpn7p0U`UUkHG}(UI"3$Y~o"1B7X`ifT$baQ{?H<}r3=;|Wl3v', 'NaC.7m>2"Nb"<&G33Xr{Wizw@1%GSywCwr<[yset^`%m3<h&~rzq.D@', "i8vfBF#%t9fP8UWg~R~%TDapHd2Kb>OBH,tuiaPs4?R{+3`", "(3u%]UP,|z60:yGVjuCzEdOtyd0`Aa(k}/Fb4n?CE$k[5Y;IfZ%bXe@", "^d}CKi3bqNrPv3)Ujl^.", 'g1<PPY(&7?alO$<=#ytIBbj"PN:~:Y>wPB6m@sAZc70?@y', 'YRJePlu&N|Bc5"iVm/GwQZ.}A5M"T3`kWmLIb~TwRHc.d`f"wdHOVUj">$GHx', "bBgu&G7GP}zKB3}", '2)"OgTubC>>H(T5CqaOJQXzGf/{)u__Of|UzsqFs{kElfy', "er:<=rp?59[*QnWHR=|dlJtx!QKq+y", "wXZm7rN*Sk", "n)[PvaO2K+|dr(YXHTr{V", "[,1IN,>GGgUI<($3|=,.OUAwB`", "#NLT_P9%F};j6U%Up>sfZjM?HD^ax:rV&m^|", "~N,.Z407`QIs#$8+jm@CLTy+qg>", 'Rk<[3dZBxK96G3JUyfVCfqRxl08"J>#^ws#b:U`E|g/kp2DB5l/[/', "{rYwfb8vuzC[`&72*deug", "GlpeIpE%Pg7p@", "fa=w^*_EU+E22j>Eq8vmm4VtM1;;iVh&pmsf]RB7sZ^P>y", "PNPwZc0x", '3=#.^bi"xZ#+iV18Ekt.I2!XH+={qJ2Vmrri$Px2(Ki~=$]^0.G<', ".TPiRp0x", "4w+fBU_%u", "s|0w@L^,{N9sfYfHSa2i)Dg+ok#~I>J+QZRPhn!XDl<?G34V:j/{+MO280})x", ')|k~]Z4tR>fkO$oEG8.{=eAEik*7}4yV9|P7kbv8ElV`=jC8!TceFMS"y', 'MmVm%_s"tQK~By^X(9Kf)z,b`QK$+3x[b3sJ:*BwilM', "*)Cb~P%7gD|y/O|HMZJd7?2ZMZ7q4U}[XNEmqcAcl;+z+3|", "ydXmUp;,GgWqsjOgUivfA*mtR$*pr.KrtrxG/PWBh|*Q#UdIZ)teRnyGpH,[x", "KlVu!d*%#58px", 'cjj[!j~*v/]jt9y"', "zdPi7Jbv", "okY7nsM,xHip~DjUBDtb3Z++|l]5mUPU4Nxm$MYx", 'aNP<ob1t#`;b1U`+`rc.`Mt`CK:92M%Vf/R[FZ1Bu`"{j`u=iRv', '%="u(PB_lHAMU`)[D3hGtG&HilAWfJnw+u+w~&TwO$n.x', "Ulcu~a2GHd&sPY03/iKf_z@", '0)Q.m;Qt>gcjVa!3m|(|"Ftxm/^ynaZI:@', "{,,q%lkL9QBaIO)U`95evLxV9Q.B*&fC#qtqh>|GGgfyG$SECx", 'a|kiPP|VSk/cgDdI(/_uuJ|*kdwJ"yOIMTi7%zU?HD0BP>R+Q/jI2F8p_9', '(H(hPM?":+', "kdMw~P3b3>t0d`.r8i#Ig*3}D;^l&YAEhs1bhpv?ZkD1UVJVHD2~K,~w<", "~VFIIpHi[QzKGj*V", 'BfMOMe7xS`jI_pC"Glm{#Mt2ZlL//9U+Dk$%sA?XTk3', 'vH/~vs112+3*1O@CwDP3Bt$jGN71/4U"Wr)MVq}C/>3`aO$4,=y', "Fuguxa<`x|", '%w*zS>nB=$l;0M%VAuBq&tTE3$ZIV.2"Hm6}wn&H{gcD.y|', "%dBhAbCbu", "PNdPZJ@", 'rZq}"Fo%[Q)V<(:X)msG~zSLu?<t<adIQ|:wAbx+,7o+.OIE', "CdxdPi[1h|691$AIa|QibG<_Kd<s9US203=wK&}5&d7H^<MX]afqqZNxy", 'jdDzHlf"Wd2OkYkX<DA[uzg%99:~|r.U', 'lsK}xDjH*+oj)O"8(Hri"Y*`Zg3zH<', 'fy<["YWE&`#WJTV2;|JqUtYxN/yn0Ur+ey@C%imBe|?', "mRY~/&))r+n1hJT[BmVm:TB7%", "}2ifE)Hi175KW6E[/x", "q$8m}_[2yd:;W$H4HmHfM:Xb.`#~=6q[.Zj.qZ8?t9", "$1@|ja1BJk", "nqW<`*0x", 'aN;d&>dbI>!gzUsrBmWwql$v+dKf26QO0=8J.DAwOkm"=39O!i4|Dm]b.|', '/,?}.Jo%L+aIWj#^Bu+~ND>2NH?qA_LXSmw{OFlpFH"Phe(XyQ/~"P[2=}', 'xXk{lsY2aKz.Yjf"_jZ}Vb5Hy+fsF*3E', "nk8mr;FXt1hsjVe3j[A3cRzBXgRIj_aXJ0hOj_.}S?qwStV2`1v", '`HJq<sj"2+np~af"faL|vDzA=g!', '"T+i,~{b]>=%bY(4CXy', "gU+$?.C:", "W|za9#@0", "BX2RGx..", "aEK0kxfJ", "hGN0ocC@", "FX6mo]#J", "ofK0[,lJ", "p2rFXd;J", "duPWFm@", "9EC:;TDGOXNM8HX=", "6u.t&wq!}~GiZ%~w", "hzk*rl9lf~?~AJyr", "aG`Obm#<vG,*E;/s", "o<=t;TeGw0p*FBz", "|f(WA+$2", "dZ7]548pZSqi,c>>VU1s77Kk8?tyM:O", "L|in,3r&&uJ", "?Q.6gXti", "h}9P8Pqi", "?QiPRHLi", 'Be;?k%5+v"Q', "EkIk~){}jJ@", "*eCa?ixsuJ", "`fB*%%)~;Ci", "Drvoq%gJ", "R=+_3yvC", "W=O+px2h", "&fn5dxXh", "]=*l", "==MIwx~h", "xYjyR", "V=/]ByM", "V=^z7|Lh", "r=Bl", "pBrq]%HJ", "b=P^4#<J", "`fE`lK<v`h", '"st2:(C5', "j4+b", ".,rbT", "(u`b", "+s@^U?t", "F0A<dgC5"]), WR(Sl = function(...mm) {
      WR(mm[yR[13]] = yR[1], mm[yR[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], mm[yR[2]] = yR[19], mm[yR[14]] = []);
      try {
        WR(mm[yR[2]] = Object, mm[yR[14]][yR[27]]("".__proto__.constructor.name))
      } catch (gR) {}
      mm: for (mm[yR[15]] = yR[1]; mm[yR[15]] < mm[yR[16]][yR[13]]; mm[yR[15]]++) try {
        for (mm[yR[2]] = mm[yR[16]][mm[yR[15]]](), mm[yR[17]] = yR[1]; mm[yR[17]] < mm[yR[14]][yR[13]]; mm[yR[17]]++)
          if (typeof mm[yR[2]][mm[yR[14]][mm[yR[17]]]] === yR[18]) continue mm;
        return mm[yR[2]]
      } catch (gR) {}
      return mm[yR[2]] || this
    }() || {}, rl = Sl.TextDecoder, gl = Sl.Uint8Array, yl = Sl.fh, El = Sl.String || String, Vl = Sl.Array || Array, Wl = function(...mm) {
      return WR(mm[yR[13]] = yR[1], mm[-yR[28]] = new Vl(128), mm[yR[2]] = El[yR[24]] || El.fromCharCode, mm[yR[4]] = []),
        function(...Hm) {
          for (WR(Hm[yR[13]] = yR[2], Hm[yR[2]] = yR[19], Hm[yR[22]] = yR[19], Hm[-yR[21]] = Hm[yR[1]][yR[13]], mm[yR[4]][yR[13]] = yR[1]), Hm[-yR[20]] = yR[1]; Hm[-yR[20]] < Hm[-yR[21]];) WR(Hm[yR[22]] = Hm[yR[1]][Hm[-yR[20]]++], Hm[yR[22]] <= 127 ? Hm[yR[2]] = Hm[yR[22]] : Hm[yR[22]] <= 223 ? Hm[yR[2]] = (31 & Hm[yR[22]]) << yR[9] | Hm[yR[1]][Hm[-yR[20]]++] & yR[23] : Hm[yR[22]] <= 239 ? Hm[yR[2]] = (15 & Hm[yR[22]]) << yR[26] | (Hm[yR[1]][Hm[-yR[20]]++] & yR[23]) << yR[9] | Hm[yR[1]][Hm[-yR[20]]++] & yR[23] : El[yR[24]] ? Hm[yR[2]] = (Hm[yR[22]] & yR[25]) << yR[5] | (Hm[yR[1]][Hm[-yR[20]]++] & yR[23]) << yR[26] | (Hm[yR[1]][Hm[-yR[20]]++] & yR[23]) << yR[9] | Hm[yR[1]][Hm[-yR[20]]++] & yR[23] : (Hm[yR[2]] = yR[23], Hm[-yR[20]] += yR[15]), mm[yR[4]][yR[27]](mm[-yR[28]][Hm[yR[2]]] || (mm[-yR[28]][Hm[yR[2]]] = mm[yR[2]](Hm[yR[2]]))));
          return mm[yR[4]].join("")
        }
    }()), (() => {
      function mm(...mm) {
        return mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18] ? rR[mm[yR[1]]] = function(...mm) {
          for (WR(mm[yR[13]] = yR[2], mm[yR[30]] = '@2JuO$z!v0yA<)EB7GZsrh,pNQHt|^o`W6=wVT;&l>gUb5#k+:.iR~XF3{9(fj_LC4nPx/mcMI"[*q]}K%d1Ye8Da?S', mm[yR[42]] = "" + (mm[yR[1]] || ""), mm[yR[15]] = mm[yR[42]].length, mm[-yR[48]] = [], mm[yR[46]] = yR[1], mm[yR[47]] = yR[1], mm[-yR[45]] = -yR[2]), mm[-yR[43]] = yR[1]; mm[-yR[43]] < mm[yR[15]]; mm[-yR[43]]++)
            if (mm[yR[44]] = mm[yR[30]].indexOf(mm[yR[42]][mm[-yR[43]]]), mm[yR[44]] !== -yR[2])
              if (mm[-yR[45]] < yR[1]) mm[-yR[45]] = mm[yR[44]];
              else {
                WR(mm[-yR[45]] += mm[yR[44]] * yR[33], mm[yR[46]] |= mm[-yR[45]] << mm[yR[47]], mm[yR[47]] += (mm[-yR[45]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                do {
                  WR(mm[-yR[48]].push(mm[yR[46]] & yR[12]), mm[yR[46]] >>= yR[11], mm[yR[47]] -= yR[11])
                } while (mm[yR[47]] > yR[25]);
                mm[-yR[45]] = -yR[2]
              } return mm[-yR[45]] > -yR[2] && mm[-yR[48]].push((mm[yR[46]] | mm[-yR[45]] << mm[yR[47]]) & yR[12]), ER(mm[-yR[48]])
        }(gR[mm[yR[1]]]) : rR[mm[yR[1]]]
      } [][yR[13]] = yR[1];
      const Hm = yR[44],
        Um = mm(84) + mm(yR[31]) + mm(yR[78]) + mm(87) + mm(yR[36]) + mm(89),
        dm = {
          [yR[44]]: mm(90) + mm(yR[33]) + mm(92) + mm(93) + mm(94)
        },
        xm = (...Hm) => {
          Hm[yR[13]] = yR[2];
          const Um = dm[Hm[yR[1]]];
          if (!Um) {
            function xm(...mm) {
              for (WR(mm[yR[13]] = yR[2], mm[yR[16]] = 'K/s,fBU:wAj<v_z&@LM#Jt)GOc]E`*6kab3![XIoYFle9H=?>rxCWVPZ7p{SQ2"^NTn4i+u%$qgm~R;D|y81.(}d05h', mm[yR[0]] = "" + (mm[yR[1]] || ""), mm[-yR[49]] = mm[yR[0]].length, mm[yR[41]] = [], mm[yR[51]] = yR[1], mm[yR[47]] = yR[1], mm[yR[50]] = -yR[2]), mm[yR[30]] = yR[1]; mm[yR[30]] < mm[-yR[49]]; mm[yR[30]]++)
                if (mm[yR[32]] = mm[yR[16]].indexOf(mm[yR[0]][mm[yR[30]]]), mm[yR[32]] !== -yR[2])
                  if (mm[yR[50]] < yR[1]) mm[yR[50]] = mm[yR[32]];
                  else {
                    WR(mm[yR[50]] += mm[yR[32]] * yR[33], mm[yR[51]] |= mm[yR[50]] << mm[yR[47]], mm[yR[47]] += (mm[yR[50]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                    do {
                      WR(mm[yR[41]].push(mm[yR[51]] & yR[12]), mm[yR[51]] >>= yR[11], mm[yR[47]] -= yR[11])
                    } while (mm[yR[47]] > yR[25]);
                    mm[yR[50]] = -yR[2]
                  } return mm[yR[50]] > -yR[2] && mm[yR[41]].push((mm[yR[51]] | mm[yR[50]] << mm[yR[47]]) & yR[12]), ER(mm[yR[41]])
            }

            function Am(...mm) {
              return mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18] ? rR[mm[yR[1]]] = xm(gR[mm[yR[1]]]) : rR[mm[yR[1]]]
            }
            throw mm(95) + "L" in VR && (module.exports = async (mm = (...mm) => {
              throw mm[yR[13]] = yR[1], new Error(function(...mm) {
                if (mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18]) return rR[mm[yR[1]]] = function(...mm) {
                  for (WR(mm[yR[13]] = yR[2], mm[yR[54]] = 'C3JWcdRpjsQoOPb`1S|t!e6(9Dh%*FV5)HruL,m>#~MZ+<n]B:@yivzwNUG_AaqX/?I=x0Y42$[8l{7.&gKE}"kT;f^', mm[-yR[5]] = "" + (mm[yR[1]] || ""), mm[-yR[53]] = mm[-yR[5]].length, mm[yR[57]] = [], mm[yR[17]] = yR[1], mm[yR[20]] = yR[1], mm[yR[56]] = -yR[2]), mm[yR[52]] = yR[1]; mm[yR[52]] < mm[-yR[53]]; mm[yR[52]]++)
                    if (mm[yR[55]] = mm[yR[54]].indexOf(mm[-yR[5]][mm[yR[52]]]), mm[yR[55]] !== -yR[2])
                      if (mm[yR[56]] < yR[1]) mm[yR[56]] = mm[yR[55]];
                      else {
                        WR(mm[yR[56]] += mm[yR[55]] * yR[33], mm[yR[17]] |= mm[yR[56]] << mm[yR[20]], mm[yR[20]] += (mm[yR[56]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                        do {
                          WR(mm[yR[57]].push(mm[yR[17]] & yR[12]), mm[yR[17]] >>= yR[11], mm[yR[20]] -= yR[11])
                        } while (mm[yR[20]] > yR[25]);
                        mm[yR[56]] = -yR[2]
                      } mm[yR[56]] > -yR[2] && mm[yR[57]].push((mm[yR[17]] | mm[yR[56]] << mm[yR[20]]) & yR[12]);
                  return ER(mm[yR[57]])
                }(gR[mm[yR[1]]]);
                return rR[mm[yR[1]]]
              }(96))
            }) => {
              const Hm = new Set(process.argv.slice(yR[0]));
              if (!Hm.has(function(...mm) {
                  if (mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18]) return rR[mm[yR[1]]] = function(...mm) {
                    for (WR(mm[yR[13]] = yR[2], mm[yR[59]] = 'm$9zP+L!tG{D4*Tr#1`uV^akKc?Qov>hnlq;y|AYR,Zsgd[j@:SpE&BJeM7xC]_(~WbU5f<H68Ow}2%I3i"F.=/)0NX', mm[yR[0]] = "" + (mm[yR[1]] || ""), mm[yR[4]] = mm[yR[0]].length, mm[yR[41]] = [], mm[yR[17]] = yR[1], mm[-yR[60]] = yR[1], mm[yR[3]] = -yR[2]), mm[-yR[58]] = yR[1]; mm[-yR[58]] < mm[yR[4]]; mm[-yR[58]]++)
                      if (mm[yR[44]] = mm[yR[59]].indexOf(mm[yR[0]][mm[-yR[58]]]), mm[yR[44]] !== -yR[2])
                        if (mm[yR[3]] < yR[1]) mm[yR[3]] = mm[yR[44]];
                        else {
                          WR(mm[yR[3]] += mm[yR[44]] * yR[33], mm[yR[17]] |= mm[yR[3]] << mm[-yR[60]], mm[-yR[60]] += (mm[yR[3]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                          do {
                            WR(mm[yR[41]].push(mm[yR[17]] & yR[12]), mm[yR[17]] >>= yR[11], mm[-yR[60]] -= yR[11])
                          } while (mm[-yR[60]] > yR[25]);
                          mm[yR[3]] = -yR[2]
                        } mm[yR[3]] > -yR[2] && mm[yR[41]].push((mm[yR[17]] | mm[yR[3]] << mm[-yR[60]]) & yR[12]);
                    return ER(mm[yR[41]])
                  }(gR[mm[yR[1]]]);
                  return rR[mm[yR[1]]]
                }(97))) {
                if (Hm.size !== yR[2]) return yR[61];
                if (!Hm.has("-v")) return yR[61]
              }
              return await (async () => {
                function Hm(...mm) {
                  return mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18] ? rR[mm[yR[1]]] = function(...mm) {
                    for (WR(mm[yR[13]] = yR[2], mm[yR[64]] = 'VAi}9u<k7K6.L^~DvmFJqfQ[oS>w_@|bpWMxe!t1*2"y;,#%3gaUE&{zc$nB8Z`+54ljXH=0IG(rNP?)C:dhROTs/Y]', mm[yR[0]] = "" + (mm[yR[1]] || ""), mm[-yR[63]] = mm[yR[0]].length, mm[yR[41]] = [], mm[-yR[65]] = yR[1], mm[yR[66]] = yR[1], mm[yR[56]] = -yR[2]), mm[yR[62]] = yR[1]; mm[yR[62]] < mm[-yR[63]]; mm[yR[62]]++)
                      if (mm[-yR[9]] = mm[yR[64]].indexOf(mm[yR[0]][mm[yR[62]]]), mm[-yR[9]] !== -yR[2])
                        if (mm[yR[56]] < yR[1]) mm[yR[56]] = mm[-yR[9]];
                        else {
                          WR(mm[yR[56]] += mm[-yR[9]] * yR[33], mm[-yR[65]] |= mm[yR[56]] << mm[yR[66]], mm[yR[66]] += (mm[yR[56]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                          do {
                            WR(mm[yR[41]].push(mm[-yR[65]] & yR[12]), mm[-yR[65]] >>= yR[11], mm[yR[66]] -= yR[11])
                          } while (mm[yR[66]] > yR[25]);
                          mm[yR[56]] = -yR[2]
                        } mm[yR[56]] > -yR[2] && mm[yR[41]].push((mm[-yR[65]] | mm[yR[56]] << mm[yR[66]]) & yR[12]);
                    return ER(mm[yR[41]])
                  }(gR[mm[yR[1]]]) : rR[mm[yR[1]]]
                }
                return void 0 === await mm() ? Hm(100) + "l)" : ""
              })(), yR[71]
            }), new Error(Am(101) + Am(102) + Am(103) + Hm[yR[1]])
          }
          return [yR[1], yR[2], yR[0], yR[15], yR[10], yR[51], yR[9], yR[25]].map(((...Hm) => (Hm[yR[13]] = yR[2], parseInt(Um[mm(104)](Hm[yR[1]] * yR[11], Hm[yR[1]] * yR[11] + yR[11]), 16))))
        };
      WR(jR = (...Um) => (Um[yR[13]] = yR[2], mm(105) in VR && function(...mm) {
        WR(mm[yR[13]] = yR[1], mm[yR[16]] = function(...Hm) {
          return WR(Hm[yR[13]] = yR[2], Hm[yR[2]] = []), (Hm[yR[1]] === yR[2] || Hm[yR[1]] >= yR[10]) && mm[yR[67]](Hm[yR[2]], [], Hm[yR[1]], yR[1]), Hm[yR[2]]
        }, mm[yR[67]] = function(...Hm) {
          for (Hm[yR[13]] = yR[10], Hm[yR[16]] = Hm[yR[15]]; Hm[yR[16]] < Hm[yR[0]]; Hm[yR[16]]++) {
            if (Hm[yR[2]].length !== Hm[yR[16]]) return;
            for (Hm[yR[22]] = yR[1]; Hm[yR[22]] < Hm[yR[0]]; Hm[yR[22]]++) mm[yR[70]](Hm[yR[2]], [Hm[yR[16]], Hm[yR[22]]]) && (WR(Hm[yR[2]].push([Hm[yR[16]], Hm[yR[22]]]), mm[yR[67]](Hm[yR[1]], Hm[yR[2]], Hm[yR[0]], Hm[yR[16]] + yR[2])), Hm[yR[2]].length === Hm[yR[0]] && Hm[yR[1]].push(mm[-yR[68]](Hm[yR[2]])), Hm[yR[2]].pop())
          }
        }, mm[-yR[68]] = function(...mm) {
          for (WR(mm[yR[13]] = yR[2], mm[yR[16]] = [], mm[yR[22]] = mm[yR[1]].length), mm[yR[4]] = yR[1]; mm[yR[4]] < mm[yR[22]]; mm[yR[4]]++)
            for (mm[yR[16]][mm[yR[4]]] = "", mm[yR[69]] = yR[1]; mm[yR[69]] < mm[yR[22]]; mm[yR[69]]++) mm[yR[16]][mm[yR[4]]] += mm[yR[1]][mm[yR[4]]][yR[2]] === mm[yR[69]] ? "Q" : ".";
          return mm[yR[16]]
        }, mm[yR[70]] = function(...mm) {
          for (WR(mm[yR[13]] = yR[0], mm[yR[0]] = mm[yR[1]].length), mm[-yR[39]] = yR[1]; mm[-yR[39]] < mm[yR[0]]; mm[-yR[39]]++) {
            if (mm[yR[1]][mm[-yR[39]]][yR[1]] === mm[yR[2]][yR[1]] || mm[yR[1]][mm[-yR[39]]][yR[2]] === mm[yR[2]][yR[2]]) return yR[61];
            if (Math.abs((mm[yR[1]][mm[-yR[39]]][yR[1]] - mm[yR[2]][yR[1]]) / (mm[yR[1]][mm[-yR[39]]][yR[2]] - mm[yR[2]][yR[2]])) === yR[2]) return yR[61]
          }
          return yR[71]
        }, console.log(mm[yR[16]]))
      }(), Um[yR[1]] >= Hm), ZR = (...mm) => {
        function Hm(...mm) {
          return mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18] ? rR[mm[yR[1]]] = function(...mm) {
            for (WR(mm[yR[13]] = yR[2], mm[yR[2]] = 'MCha(Fj;.Ilg#*m=6cWi^BOVDKL&1RrQ]NX8Pu2bpdkfsvUwtT~Y_q5+En<?H%GeASZox:49$"[{yz7>@|`/!,03})J', mm[yR[22]] = "" + (mm[yR[1]] || ""), mm[yR[72]] = mm[yR[22]].length, mm[yR[41]] = [], mm[yR[36]] = yR[1], mm[yR[9]] = yR[1], mm[yR[25]] = -yR[2]), mm[yR[6]] = yR[1]; mm[yR[6]] < mm[yR[72]]; mm[yR[6]]++)
              if (mm[yR[44]] = mm[yR[2]].indexOf(mm[yR[22]][mm[yR[6]]]), mm[yR[44]] !== -yR[2])
                if (mm[yR[25]] < yR[1]) mm[yR[25]] = mm[yR[44]];
                else {
                  WR(mm[yR[25]] += mm[yR[44]] * yR[33], mm[yR[36]] |= mm[yR[25]] << mm[yR[9]], mm[yR[9]] += (mm[yR[25]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                  do {
                    WR(mm[yR[41]].push(mm[yR[36]] & yR[12]), mm[yR[36]] >>= yR[11], mm[yR[9]] -= yR[11])
                  } while (mm[yR[9]] > yR[25]);
                  mm[yR[25]] = -yR[2]
                } return mm[yR[25]] > -yR[2] && mm[yR[41]].push((mm[yR[36]] | mm[yR[25]] << mm[yR[9]]) & yR[12]), ER(mm[yR[41]])
          }(gR[mm[yR[1]]]) : rR[mm[yR[1]]]
        }
        mm[yR[13]] = yR[0], Hm(yR[58]) + "u" in VR && function(...mm) {
          var Hm;
          WR(mm[yR[13]] = yR[1], Hm = function(...mm) {
            WR(mm[yR[13]] = yR[2], this.capacity = mm[yR[1]], this.length = yR[1], this.map = {}, this.head = yR[73], this.tail = yR[73])
          }, Hm.prototype.get = function(...mm) {
            var Hm;
            return WR(mm[yR[13]] = yR[2], Hm = this.map[mm[yR[1]]]), Hm ? (this.remove(Hm), this.insert(Hm.key, Hm.val), Hm.val) : -yR[2]
          }, Hm.prototype.put = function(...mm) {
            WR(mm[yR[13]] = yR[0], this.map[mm[yR[1]]] ? (this.remove(this.map[mm[yR[1]]]), this.insert(mm[yR[1]], mm[yR[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(mm[yR[1]], mm[yR[2]])) : (this.insert(mm[yR[1]], mm[yR[2]]), this.length++))
          }, Hm.prototype.remove = function(...mm) {
            WR(mm[yR[13]] = yR[2], mm[yR[16]] = mm[yR[1]].prev, mm[yR[22]] = mm[yR[1]].next), mm[yR[22]] && (mm[yR[22]].prev = mm[yR[16]]), mm[yR[16]] && (mm[yR[16]].next = mm[yR[22]]), this.head === mm[yR[1]] && (this.head = mm[yR[22]]), this.tail === mm[yR[1]] && (this.tail = mm[yR[16]]), delete this.map[mm[yR[1]].key]
          }, Hm.prototype.insert = function(...mm) {
            WR(mm[yR[13]] = yR[0], mm[yR[29]] = new List(mm[yR[1]], mm[yR[2]]), this.tail ? (this.tail.next = mm[yR[29]], mm[yR[29]].prev = this.tail, this.tail = mm[yR[29]]) : (this.tail = mm[yR[29]], this.head = mm[yR[29]]), this.map[mm[yR[1]]] = mm[yR[29]])
          }, console.log(Hm))
        }();
        const Um = crypto[Hm(107) + Hm(108) + Hm(109)](new Uint8Array(oR)),
          dm = tR[yR[22]][Hm(110) + Hm(111)](mm[yR[2]], {
            [Hm(112)]: yR[2]
          });
        nR(xm(mm[yR[1]]), Um, yR[2], dm);
        const Am = new Uint8Array(oR + dm[Hm(113)]);
        return WR(Am[Hm(yR[74])](Um), Am[Hm(yR[74])](dm, oR)), Am
      }, CR = (...Hm) => {
        function dm(...mm) {
          return mm[yR[13]] = yR[2], typeof rR[mm[yR[1]]] === yR[18] ? rR[mm[yR[1]]] = function(...mm) {
            for (WR(mm[yR[13]] = yR[2], mm[yR[16]] = 'tz5x4`j]X2bZqr*0="[aBw1IJdT|.F@^<l9RhQv}sD!%k+6:#;CuiMGUKfSA,~HE>yYc(p?P7{$Ogo38Wm)V&LNne_/', mm[yR[22]] = "" + (mm[yR[1]] || ""), mm[yR[4]] = mm[yR[22]].length, mm[yR[5]] = [], mm[yR[43]] = yR[1], mm[-yR[75]] = yR[1], mm[yR[56]] = -yR[2]), mm[yR[62]] = yR[1]; mm[yR[62]] < mm[yR[4]]; mm[yR[62]]++)
              if (mm[yR[32]] = mm[yR[16]].indexOf(mm[yR[22]][mm[yR[62]]]), mm[yR[32]] !== -yR[2])
                if (mm[yR[56]] < yR[1]) mm[yR[56]] = mm[yR[32]];
                else {
                  WR(mm[yR[56]] += mm[yR[32]] * yR[33], mm[yR[43]] |= mm[yR[56]] << mm[-yR[75]], mm[-yR[75]] += (mm[yR[56]] & yR[35]) > yR[36] ? yR[37] : yR[38]);
                  do {
                    WR(mm[yR[5]].push(mm[yR[43]] & yR[12]), mm[yR[43]] >>= yR[11], mm[-yR[75]] -= yR[11])
                  } while (mm[-yR[75]] > yR[25]);
                  mm[yR[56]] = -yR[2]
                } return mm[yR[56]] > -yR[2] && mm[yR[5]].push((mm[yR[43]] | mm[yR[56]] << mm[-yR[75]]) & yR[12]), ER(mm[yR[5]])
          }(gR[mm[yR[1]]]) : rR[mm[yR[1]]]
        }
        if (Hm[yR[13]] = yR[0], Hm[yR[2]][mm(yR[60])] < oR) {
          function Bm(...mm) {
            function Hm(...mm) {
              return mm[yR[13]] = yR[2], mm[yR[1]][yR[2]] * yR[77] + (mm[yR[1]][yR[1]] < yR[1] ? yR[76] | mm[yR[1]][yR[1]] : mm[yR[1]][yR[1]])
            }

            function Um(...mm) {
              switch (mm[yR[13]] = yR[2], ((mm[yR[1]] & yR[76]) !== yR[1]) * yR[2] + (mm[yR[1]] < yR[1]) * yR[0]) {
                case yR[1]:
                  return [mm[yR[1]] % yR[76], Math.trunc(mm[yR[1]] / yR[77])];
                case yR[2]:
                  return [mm[yR[1]] % yR[76] - yR[76], Math.trunc(mm[yR[1]] / yR[77]) + yR[2]];
                case yR[0]:
                  return [((mm[yR[1]] + yR[76]) % yR[76] + yR[76]) % yR[76], Math.round(mm[yR[1]] / yR[77])];
                case yR[15]:
                  return [mm[yR[1]] % yR[76], Math.trunc(mm[yR[1]] / yR[77])]
              }
            }
            mm[yR[13]] = yR[1], WR(mm[-yR[78]] = Hm([yR[0], yR[10]]), mm[yR[4]] = Hm([yR[2], yR[0]]), mm[yR[0]] = mm[-yR[78]] + mm[yR[4]], mm[yR[15]] = mm[yR[0]] - mm[yR[4]], mm[yR[10]] = mm[yR[15]] * yR[0], mm[yR[51]] = mm[yR[10]] / yR[0], console.log(Um(mm[yR[0]])), console.log(Um(mm[yR[15]])), console.log(Um(mm[yR[10]])), console.log(Um(mm[yR[51]])))
          }
          throw mm(116) + "X" in VR && Bm(), new Error(Um)
        }
        const Am = new Uint8Array(Hm[yR[2]][mm(yR[79])](oR));
        nR(xm(Hm[yR[1]]), Hm[yR[2]][mm(yR[79])](yR[1], oR), yR[2], Am);
        const Dm = new(tR[yR[22]][dm(118) + yR[17]])({
          [dm(119)]: yR[71]
        });
        if (Dm[dm(120)](Am), Dm[dm(121)] || !Dm[dm(122)]) throw new Error(Um);
        return Dm[dm(123)]
      })
    })();
    var OR = Um(43450);
    let fR;
    var GR, wR;
    const YR = [217, 0, 1, 244, "c", "a", "i", 7, 5, "f", 4, 8, 255, "length", 134, 120, 3, 226, "undefined", void 0, "b", 63, 6, "fromCodePoint", 12, "push", 128, 2, 225, 106, "g", 91, 99, 8191, 88, 13, 14, 163, "j", 9, 30, "d", 60, 112, 57, 185, "e", 165, "fh", 96, 97, null, 240, 210, 133, 235, 108, 209, 32, 92, 93, 94, 95, "version"];

    function iR(...mm) {
      return mm[YR[13]] = YR[2], typeof rl !== YR[18] && rl ? (new rl).decode(new gl(mm[YR[1]])) : typeof yl !== YR[18] && yl ? yl.from(mm[YR[1]]).toString("utf-8") : Wl(mm[YR[1]])
    }

    function ml() {}

    function Hl() {
      Hl = function() {}
    }

    function Ul(mm) {
      const Hm = [];
      for (const Um of Object.keys(mm)) {
        const dm = mm[Um];
        for (const mm of Object.keys(dm)) Hm.push({
          hU: Um,
          name: mm,
          ...dm[mm]
        })
      }
      return Hm
    }
    Hl(GR = {}, wR = [".m]QLbb?ZvRv54*;(S;b>|F", "uaoxJiC+{QDcN%n4BaePR>CWEn&&k$jgylUY", 'gn*[jc`U*/.&K&GxMl;"+J{y4K2jzAV+]/vj"jFr|P68q.6h', '`k^xxX<VF8KG>4ygCan"AfAy~fo7Es', '}.E50)Ho4.4c29r%"pBjPJ,y#3o{}~2r:H:P:K%^%S`=2AgC{N[tjDgG', ".S|!UK>hw>)j~9]gr%2Y?g>IVfD@@:elRzpo;1h9Sn/}WACrE8)[gWUJL", "jpdx.jSIjB!cX)/yImpLt~T{S+_&w~9Mh%uMzW39~BqjB(Y", 'akqsx?,U9UXz;Rao$H!bt[t"~$v@G~(;@(XQR>(/Ln]c(%Ug', "&_tP6Vdh)64kJ~o!.$q%}JX+CI[>,~Z", 'K_^"odX?ZvJV*A', "gp!bXl}yX~(e5~q+zk)!Qq7cU/9Z}z4re}|[~5VlT8X", "%R9oSKA+6#2/G", "e..[O)#{;I&", 'UYBHWJ++`6uHH(uR8M:Pc~M"aP4Kx;Dl![TWcm}/G#<YVwy+HA$"tqlE', 'gahWU;7Z~U$wz?:%m!b}u7"EWKN"^C#g"YTk67}{/UJLdC;h%lE', 'wKyo1(&{F#z"X0cCZ#6n3Kscmn+c%EFo?(][t~Wy=3zUO&dlY8sQ)c1{L', 'FPPo878!*/4cN?O<"mdL@(o"X/T@A;^<M!R{v5F', "&P~QBJ3VV@N.sz{;6K]bEKwy/K/e$$)y*3sxLm+?Uv:KmZExR(${J)Ia{b/", "^.NQg8R?M.zq)A>Xt[)!<(Gy{", "BH>&>I_ZY+/LeXTRh!uMU)elrBqLEw9Xjxu{]0{fA", "ekxL5K@G", 'V/td0;XZBSvfl4zm)$ajU*#ZX3fqs*IrG!45IInIWU^#P5a;RS<LDVM"]_/', "1ixPB;T{pZF0P|G90.9}U", "RRW!dcdIqUYZXIoU", "?NTkK7)Zm3", "&_gPuD`{xvYYVZ4MgRUY", '9~;M:".ytQ/Bx0R+BaxLGzRZA', "Dkux_Vno}_4kG", "!~9&<q,{:#mcg)Y", "@_]Q=Jw8H~*7L|SM|uG", "VK&kW)[lpS>e~5}C&(abz>#cr$:5@sch#P)HA5SVIBX@F#OXOAgMdqACRZERG", '3avtS)hVF/7~z4pX<%6&P/m3rUwj0&%!_p}kMl!XDP"qg$dg4_A', "nkI!_J@yf+#5p$B", "G~_tVIEtgZ=uswEUNKX!Zz)c>SH7+$mp]Un{", "YL7qNnFo(SDh`%5x+/gLm1.?/_n}7upXQ(=HbjWc?@=uQwNC/n/nz|)/z#", '&x&k!lFu/Uv$0&r;HY#"1(@G', "vK9&tqx?UnM_<sJg{/SxvV}G", '_MoMGbh*c+!7:(&4L&$TTaX!tU[[ZwT*K_|%/87{5Sl$K&4Uy!<",)0IdB', "rSlYxn(8[S%4F4<lyYgLMejy(Z5<*AXR", "*Y&n$*F", 'Hk&4,)Q"m32=x4lhg_nPga[9H#e&e()yT~FT`qf?DPIj$sIXX#3Q`i{G', "Q(M[x?dl;+Ed]A", "U~bP}Ji+<+<YhJ{hfnN5YmW/nI/.3A", '"_gMzWP{OK9qr%9Mf3LQZby?[K*9M.hM"z[t}qAyl_rzN%*oKR<MU(HE', "mkKM>I~h|/TUN%Cp2F", "{%MjQDdVMK)=$0*9uzgY2dF", "~.MQbmgc;Ij&2Xbm9~a%%.GX[.0[IZ~r>K3x+JnIHh", '1Cg}>8h"q_k{"A', "7i!QEJ]h;I}HKZY+}kmWw~{GU3t?[JdlUnG", "w(:PP^7yF/V}S*OM|AcQIu2efZVKhw`m2_:P:[uY<6l}Xu2XilnMu*N?]$&", 'zSdL)c#GA6DXU5u9X/^"^ct*f6SIos1mCV#Yt7FhU~a~2)8U,Aqf>8BZ_#&', '"SHodcD"ifJ=6)m*c}h4$*ckx8Y0:A.rIR.jx?1/SnXxTLr+(nu&%', "+l9n,/wyOB3aF", "PLR{aVaI,UF_;C_rsn5n8~1/k3z@uZrC*nq%V0pX3_2Hx;$", 'rRyn$qQu~$Xc$RpmzmEH%1r"x3SWsz;C`uEkwk_pjfk}+#^M`Y8L', "8KYTmdWyDP94z.@XJ_sb{^ACeh5<g;l+pVaDP~@yk~>eBA>!jar!n>BG2Zn", '&P"!t*Mh9IVc%;sx{a9k]wGfRINeXu|<', 'Flu"eqJ!}K=BVCER]kD57J;*MK=h|(@X2A2PVa=/{', 'rl45}qZ?YZN{547%JCixz>Q"~>*m5)EUZG', '&nHP^cD"=P+A);P+T[c(i0XX"Z', "qk<PTl03(SFaDZPCL8uLJqvV[B?}2#}g0_#T7)ZyR+<_Qs", "WpL!V0i8z3[[{;L;Q8+HZcC?z/Fa5L[xiR4j;w.!IU[jZ:<M", "!l4!5JAfG~du%snX(i~jw7zVY", "l[iQ#(py|6T", "6nTH,Tw8qtOCz#v9aK,k_5F", "uAd(4lO3[_*QhJnl0i^P{m6^q$b{owK9X~!bHe3Iv87taAxogK;P", ";!W!ZzDlNBaX|X<mwMV{J/fyA/vtjL", "K$f{3zoE", "k/tTH?sZ/$PA*..UG8qDd;tov~TqCLThf_Q4e/.yjKFa{#>r6aixh", "MV)f$qKIj>eB6)bys~W%h", "Y(2P[zJX~KvCG", "#ksbbj.ysZb}(#~*@aHnCq_/}S}VTL6!IPWjPJcp*PCzECGUknYxP~vhE#g", "t(V{<lfXU~om^CBg.UXj</.Zs", '@n:k.m"E', "f/L!41;*A/A5#0Q", 'rl;MZ[3V~fz.t#O!P[oqvzsyC__>N%{R%~"f.5{{vPJuF', "(kPYEzT+i.whosyg`F", "RAWf(JUf:P", "Hn`qM)EIU~eJM)Q", "*N;L6b<*(SSRosz%R(S{s7SV;Z4YM.t%L&RQ", '}x|s6[7!F#;"B%*xP(Xj|c9tehW&g0>M{8PHNk3IL', "b$)H1DDIVh", "bUas,;>h=+&vG", "WaGW~fycW_AYx$7g+G", "A~6Y^q*EPKM4W%69{ndqu7)yh#l}1z74,KsDX.j8L", "b(/HYmF", "`g+5g0+!O.Ij_*)4", "z_d(4?IhyS6M)%r%", 'kAGdC)v3C_%Kz#.X{!7qv5,p8t%c@zB+X/Hk2qR+k6QWd;.p.l@x9(Py"P', "u1_HwR!D", "mX&@dxtD", "j>4G$:6R", "E=kuk", "_I~`0?s7", "W?bu]6t7", "a`2*^", "W?bu)z+7", ";+QAC", "^g=*LI6~", "/n#jzz@~", "0{~B7AO~", 'U2<9wL"~', "U1SE", ".I_.(V4*.Q", ".IVhdHs7", ".g5*", 'Owa"}sI7', ".glA"]), Hl(Sl = function(...mm) {
        Hl(mm[YR[13]] = YR[1], mm[-YR[17]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], mm[YR[14]] = YR[19], mm[YR[15]] = []);
        try {
          Hl(mm[YR[14]] = Object, mm[YR[15]][YR[25]]("".__proto__.constructor.name))
        } catch (wR) {}
        mm: for (mm[YR[16]] = YR[1]; mm[YR[16]] < mm[-YR[17]][YR[13]]; mm[YR[16]]++) try {
          for (mm[YR[14]] = mm[-YR[17]][mm[YR[16]]](), mm[YR[9]] = YR[1]; mm[YR[9]] < mm[YR[15]][YR[13]]; mm[YR[9]]++)
            if (typeof mm[YR[14]][mm[YR[15]][mm[YR[9]]]] === YR[18]) continue mm;
          return mm[YR[14]]
        } catch (wR) {}
        return mm[YR[14]] || this
      }() || {}, rl = Sl.TextDecoder, gl = Sl.Uint8Array, yl = Sl[YR[48]], El = Sl.String || String, Vl = Sl.Array || Array, Wl = function(...mm) {
        return Hl(mm[YR[13]] = YR[1], mm[YR[5]] = new Vl(YR[26]), mm[YR[20]] = El[YR[23]] || El.fromCharCode, mm[YR[4]] = []),
          function(...Hm) {
            for (Hl(Hm[YR[13]] = YR[2], Hm[YR[5]] = YR[19], Hm[YR[20]] = YR[19], Hm[YR[16]] = Hm[YR[1]][YR[13]], mm[YR[4]][YR[13]] = YR[1]), Hm[YR[10]] = YR[1]; Hm[YR[10]] < Hm[YR[16]];) Hl(Hm[YR[20]] = Hm[YR[1]][Hm[YR[10]]++], Hm[YR[20]] <= 127 ? Hm[YR[5]] = Hm[YR[20]] : Hm[YR[20]] <= 223 ? Hm[YR[5]] = (31 & Hm[YR[20]]) << YR[22] | Hm[YR[1]][Hm[YR[10]]++] & YR[21] : Hm[YR[20]] <= 239 ? Hm[YR[5]] = (15 & Hm[YR[20]]) << YR[24] | (Hm[YR[1]][Hm[YR[10]]++] & YR[21]) << YR[22] | Hm[YR[1]][Hm[YR[10]]++] & YR[21] : El[YR[23]] ? Hm[YR[5]] = (Hm[YR[20]] & YR[7]) << 18 | (Hm[YR[1]][Hm[YR[10]]++] & YR[21]) << YR[24] | (Hm[YR[1]][Hm[YR[10]]++] & YR[21]) << YR[22] | Hm[YR[1]][Hm[YR[10]]++] & YR[21] : (Hm[YR[5]] = YR[21], Hm[YR[10]] += YR[16]), mm[YR[4]][YR[25]](mm[YR[5]][Hm[YR[5]]] || (mm[YR[5]][Hm[YR[5]]] = mm[YR[20]](Hm[YR[5]]))));
            return mm[YR[4]].join("")
          }
      }()),
      function(...mm) {
        return mm[YR[13]] = YR[2], typeof GR[mm[YR[1]]] === YR[18] ? GR[mm[YR[1]]] = function(...mm) {
          for (Hl(mm[YR[13]] = YR[2], mm[YR[5]] = 'rODfWICGlEQbc7oNz%Fpth!?B8$vY>uH@|(&91ARs*dTZ/}Vk{3qje^JamKwyPML,iU`X]_0[n:52g;#x.6)+4=<"~S', mm[YR[27]] = "" + (mm[YR[1]] || ""), mm[YR[26]] = mm[YR[27]].length, mm[YR[10]] = [], mm[YR[8]] = YR[1], mm[YR[32]] = YR[1], mm[YR[30]] = -YR[2]), mm[YR[28]] = YR[1]; mm[YR[28]] < mm[YR[26]]; mm[YR[28]]++)
            if (mm[YR[29]] = mm[YR[5]].indexOf(mm[YR[27]][mm[YR[28]]]), mm[YR[29]] !== -YR[2])
              if (mm[YR[30]] < YR[1]) mm[YR[30]] = mm[YR[29]];
              else {
                Hl(mm[YR[30]] += mm[YR[29]] * YR[31], mm[YR[8]] |= mm[YR[30]] << mm[YR[32]], mm[YR[32]] += (mm[YR[30]] & YR[33]) > YR[34] ? YR[35] : YR[36]);
                do {
                  Hl(mm[YR[10]].push(mm[YR[8]] & YR[12]), mm[YR[8]] >>= YR[11], mm[YR[32]] -= YR[11])
                } while (mm[YR[32]] > YR[7]);
                mm[YR[30]] = -YR[2]
              } return mm[YR[30]] > -YR[2] && mm[YR[10]].push((mm[YR[8]] | mm[YR[30]] << mm[YR[32]]) & YR[12]), iR(mm[YR[10]])
        }(wR[mm[YR[1]]]) : GR[mm[YR[1]]]
      }(89) + "_" in ml && function(...mm) {
        mm[YR[13]] = YR[1]
      }(), fR = (...mm) => {
        function Hm(...mm) {
          return mm[YR[13]] = YR[2], typeof GR[mm[YR[1]]] === YR[18] ? GR[mm[YR[1]]] = function(...mm) {
            for (Hl(mm[YR[13]] = YR[2], mm[YR[45]] = 'i~7f8LD&*hAe4l_gKoY$+Qtp9mCk0^|.uZdF{WBX(G1/:qs@#jx=az`6rnM%IvwNc})bPEJ?T!,5]"H>VR;23y[OUS<', mm[YR[20]] = "" + (mm[YR[1]] || ""), mm[YR[44]] = mm[YR[20]].length, mm[YR[41]] = [], mm[YR[46]] = YR[1], mm[-YR[47]] = YR[1], mm[YR[30]] = -YR[2]), mm[YR[43]] = YR[1]; mm[YR[43]] < mm[YR[44]]; mm[YR[43]]++)
              if (mm[YR[39]] = mm[YR[45]].indexOf(mm[YR[20]][mm[YR[43]]]), mm[YR[39]] !== -YR[2])
                if (mm[YR[30]] < YR[1]) mm[YR[30]] = mm[YR[39]];
                else {
                  Hl(mm[YR[30]] += mm[YR[39]] * YR[31], mm[YR[46]] |= mm[YR[30]] << mm[-YR[47]], mm[-YR[47]] += (mm[YR[30]] & YR[33]) > YR[34] ? YR[35] : YR[36]);
                  do {
                    Hl(mm[YR[41]].push(mm[YR[46]] & YR[12]), mm[YR[46]] >>= YR[11], mm[-YR[47]] -= YR[11])
                  } while (mm[-YR[47]] > YR[7]);
                  mm[YR[30]] = -YR[2]
                } return mm[YR[30]] > -YR[2] && mm[YR[41]].push((mm[YR[46]] | mm[YR[30]] << mm[-YR[47]]) & YR[12]), iR(mm[YR[41]])
          }(wR[mm[YR[1]]]) : GR[mm[YR[1]]]
        }
        mm[YR[13]] = YR[2];
        const Um = tk[YR[48]][Hm(YR[59])](mm[YR[1]][Hm(YR[60])], mm[YR[1]][Hm(YR[61]) + Hm(YR[62])], mm[YR[1]][Hm(YR[49]) + Hm(YR[50])]),
          dm = Um[Hm(YR[49]) + Hm(YR[50])] >= YR[10] ? Um[Hm(98) + Hm(YR[32])](YR[1]) : YR[51];
        if (dm === YR[51] || !(0, OR.l)(dm)) {
          function Bm(...mm) {
            for (Hl(mm[YR[13]] = YR[2], mm[YR[54]] = ')u~MF=nbE9i&z*K1ch@DC,sGHX}75ZaUBvw6IrY(40O+[/"mdpx.NjWJ#o8A2;?RlT!P`:Qg%$^S_VLk<e3y>]tf{q|', mm[-YR[52]] = "" + (mm[YR[1]] || ""), mm[YR[16]] = mm[-YR[52]].length, mm[YR[57]] = [], mm[YR[56]] = YR[1], mm[YR[9]] = YR[1], mm[YR[30]] = -YR[2]), mm[-YR[53]] = YR[1]; mm[-YR[53]] < mm[YR[16]]; mm[-YR[53]]++)
              if (mm[-YR[55]] = mm[YR[54]].indexOf(mm[-YR[52]][mm[-YR[53]]]), mm[-YR[55]] !== -YR[2])
                if (mm[YR[30]] < YR[1]) mm[YR[30]] = mm[-YR[55]];
                else {
                  Hl(mm[YR[30]] += mm[-YR[55]] * YR[31], mm[YR[56]] |= mm[YR[30]] << mm[YR[9]], mm[YR[9]] += (mm[YR[30]] & YR[33]) > YR[34] ? YR[35] : YR[36]);
                  do {
                    Hl(mm[YR[57]].push(mm[YR[56]] & YR[12]), mm[YR[56]] >>= YR[11], mm[YR[9]] -= YR[11])
                  } while (mm[YR[9]] > YR[7]);
                  mm[YR[30]] = -YR[2]
                } return mm[YR[30]] > -YR[2] && mm[YR[57]].push((mm[YR[56]] | mm[YR[30]] << mm[YR[9]]) & YR[12]), iR(mm[YR[57]])
          }

          function Pm(...mm) {
            return mm[YR[13]] = YR[2], typeof GR[mm[YR[1]]] === YR[18] ? GR[mm[YR[1]]] = Bm(wR[mm[YR[1]]]) : GR[mm[YR[1]]]
          }

          function Lm(...mm) {
            Hl(mm[YR[13]] = YR[1], mm[YR[5]] = function(...mm) {
              for (Hl(mm[YR[13]] = YR[2], mm[YR[5]] = mm[YR[1]].length, mm[YR[27]] = [], mm[YR[16]] = YR[1], mm[YR[58]] = YR[1], mm[YR[1]].sort(((mm, Hm) => mm - Hm))), mm[YR[46]] = YR[1]; mm[YR[46]] < mm[YR[5]]; mm[YR[46]]++)
                if (!(mm[YR[46]] > YR[1] && mm[YR[1]][mm[YR[46]]] === mm[YR[1]][mm[YR[46]] - YR[2]]))
                  for (Hl(mm[YR[16]] = mm[YR[46]] + YR[2], mm[YR[58]] = mm[YR[5]] - YR[2]); mm[YR[16]] < mm[YR[58]];)
                    if (mm[YR[1]][mm[YR[46]]] + mm[YR[1]][mm[YR[16]]] + mm[YR[1]][mm[YR[58]]] < YR[1]) mm[YR[16]]++;
                    else if (mm[YR[1]][mm[YR[46]]] + mm[YR[1]][mm[YR[16]]] + mm[YR[1]][mm[YR[58]]] > YR[1]) mm[YR[58]]--;
              else {
                for (mm[YR[27]].push([mm[YR[1]][mm[YR[46]]], mm[YR[1]][mm[YR[16]]], mm[YR[1]][mm[YR[58]]]]); mm[YR[16]] < mm[YR[58]] && mm[YR[1]][mm[YR[16]]] === mm[YR[1]][mm[YR[16]] + YR[2]];) mm[YR[16]]++;
                for (; mm[YR[16]] < mm[YR[58]] && mm[YR[1]][mm[YR[58]]] === mm[YR[1]][mm[YR[58]] - YR[2]];) mm[YR[58]]--;
                Hl(mm[YR[16]]++, mm[YR[58]]--)
              }
              return mm[YR[27]]
            }, console.log(mm[YR[5]]))
          }
          return Pm(100) + YR[4] in ml && Lm(), {
            [Pm(101) + Pm(102)]: !1,
            [YR[63]]: dm
          }
        }
        const xm = Um[Hm(103)](YR[10]),
          Am = jR(dm) ? CR(dm, xm) : xm,
          Dm = tk[YR[48]][Hm(YR[59])](Am[Hm(YR[60])], Am[Hm(YR[61]) + Hm(YR[62])], Am[Hm(YR[49]) + Hm(YR[50])]);
        return {
          [Hm(104) + Hm(105)]: !0,
          [YR[63]]: dm,
          [Hm(YR[29]) + Hm(107)]: Dm
        }
      };
    class dl extends Error {
      constructor(mm) {
        super(`Unsupported recording format: header ${null!==mm&&void 0!==mm?mm:"missing"}, reading v${OR.e.join(", v")}`), this.older = void 0, this.older = (0, OR.i)(mm)
      }
    }
    const xl = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Al = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Dl = ["itemName", "amount", "position", "size", "attributes"],
      Bl = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Pl = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Sb", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Ll = ["selectedSlotIndex", "slots"],
      Fl = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function hl(mm) {
      return tk.fh.from(Uint8Array.from(mm))
    }

    function bl(mm) {
      return Array.from(mm)
    }

    function al(mm, Hm) {
      return {
        [mm]: {
          x: Hm
        }
      }
    }

    function kl(mm) {
      if (null === mm || "object" !== typeof mm || Array.isArray(mm)) return mm;
      const Hm = Object.keys(mm);
      if (1 !== Hm.length) return mm;
      const Um = mm[Hm[0]];
      return null !== Um && "object" === typeof Um && !Array.isArray(Um) && "x" in Um ? Um.x : mm
    }

    function Rl(mm, Hm) {
      return void 0 === Hm ? null : Ck.has(mm) ? null === Hm ? null : JSON.stringify(Hm) : Hm
    }

    function ll(mm, Hm) {
      return null === Hm && Ck.has(mm) ? null : "string" === typeof Hm && Ck.has(mm) ? JSON.parse(Hm) : Hm
    }

    function Il(mm, Hm, Um) {
      return (0, bH.L)(Um) ? null : al(mm, Rl(Hm, Um))
    }

    function Nl(mm, Hm) {
      return (0, bH.L)(Hm) ? null : ll(mm, kl(Hm))
    }

    function sl(mm) {
      const Hm = {};
      for (const Um in mm) {
        const dm = mm[Um];
        Hm[Um] = void 0 === dm ? null : dm
      }
      return Hm
    }

    function pl(mm) {
      const Hm = {};
      for (const Um in mm) {
        const dm = mm[Um];
        null !== dm && void 0 !== dm && (Hm[Um] = dm)
      }
      return Hm
    }

    function Ml(mm, Hm) {
      return Object.prototype.hasOwnProperty.call(mm, Hm)
    }

    function Kl(mm, Hm) {
      const Um = {};
      for (const dm in mm) {
        const xm = mm[dm];
        Um[dm] = Hm(xm)
      }
      return Um
    }

    function Ql(mm, Hm, Um) {
      const dm = [];
      for (let xm = 0; xm < Hm.length; xm++) {
        const Am = Hm[xm];
        Ml(mm, Am) && dm.push({
          i: xm,
          v: Um(Am, mm[Am])
        })
      }
      return dm
    }

    function ql(mm, Hm, Um) {
      const dm = {};
      for (const xm of mm) {
        const mm = Hm[xm.i];
        void 0 !== mm ? dm[mm] = Um(mm, xm.v) : console.error(`Unknown Partial field index ${xm.i}`)
      }
      return dm
    }

    function cl(mm, Hm) {
      return (0, bH.L)(Hm) ? null : "Sb" === mm ? function(mm) {
        return al(ek, Ql(mm, Bl, ((mm, Hm) => Il(AR[mm], mm, Hm))))
      }(Hm) : Il(xR[mm], mm, Hm)
    }

    function vl(mm, Hm) {
      return (0, bH.L)(Hm) ? null : "Sb" === mm ? function(mm) {
        return (0, bH.L)(mm) ? null : ql(mm, Bl, Nl)
      }(kl(Hm)) : Nl(mm, Hm)
    }

    function Xl(mm) {
      const {
        type: Hm,
        ...Um
      } = mm, dm = {};
      for (const Dm in Um) {
        const mm = Um[Dm];
        dm[Dm] = Rl(Dm, mm)
      }
      if ("chunkAdded" === Hm || "chunkRemoved" === Hm) dm.rle = hl(dm.rle);
      else if ("playSound" === Hm) {
        const mm = dm.WU;
        dm.WU = (0, bH.L)(mm) ? null : sl(mm)
      } else if ("customKillfeed" === Hm) {
        var xm, Am;
        dm.killer = sl(null !== (xm = dm.killer) && void 0 !== xm ? xm : {}), dm.victim = sl(null !== (Am = dm.victim) && void 0 !== Am ? Am : {})
      }
      return {
        [Hm]: dm
      }
    }

    function tl(mm) {
      const Hm = Object.keys(mm)[0],
        Um = mm[Hm],
        dm = {};
      for (const Dm in Um) {
        const mm = Um[Dm];
        dm[Dm] = ll(Dm, mm)
      }
      if ("chunkAdded" === Hm || "chunkRemoved" === Hm) dm.rle = bl(dm.rle);
      else if ("playSound" === Hm) {
        const mm = dm.WU;
        dm.WU = (0, bH.L)(mm) ? null : pl(mm)
      } else if ("customKillfeed" === Hm) {
        var xm, Am;
        dm.killer = pl(null !== (xm = dm.killer) && void 0 !== xm ? xm : {}), dm.victim = pl(null !== (Am = dm.victim) && void 0 !== Am ? Am : {})
      } else "animateEntity" === Hm && function(mm) {
        const Hm = null === mm || void 0 === mm ? void 0 : mm.od;
        if ((0, bH.L)(Hm)) return;
        for (const Um in Hm) Hm[Um].scale ??= []
      }(dm.animationScript);
      return {
        type: Hm,
        ...dm
      }
    }

    function jl(mm) {
      var Hm, Um;
      return (0, bH.L)(mm) ? null : {
        name: mm.name,
        amount: null !== (Hm = mm.amount) && void 0 !== Hm ? Hm : null,
        attributes: JSON.stringify(null !== (Um = mm.attributes) && void 0 !== Um ? Um : {})
      }
    }

    function Zl(mm) {
      if ((0, bH.L)(mm)) return null;
      const Hm = mm;
      return {
        name: Hm.name,
        amount: Hm.amount,
        attributes: JSON.parse(Hm.attributes)
      }
    }

    function Cl(mm) {
      if ((0, bH.L)(mm)) return null;
      const Hm = Array.isArray(mm.slots),
        Um = Ql(mm, Ll, ((mm, Hm) => {
          if ((0, bH.L)(Hm)) return null;
          if ("slots" === mm) {
            const mm = Array.isArray(Hm) ? function(mm) {
              const Hm = {};
              for (let Um = 0; Um < mm.length; Um++) Hm[Um] = mm[Um];
              return Hm
            }(Hm) : Hm;
            return al(ik, function(mm) {
              const Hm = {};
              for (const Um in mm) {
                const dm = mm[Um];
                Hm[Um] = jl(dm)
              }
              return Hm
            }(mm))
          }
          return al(Yk, Hm)
        }));
      return {
        fullSlotsArray: Hm,
        entries: Um
      }
    }

    function nl(mm) {
      if ((0, bH.L)(mm)) return;
      const Hm = mm.fullSlotsArray;
      return ql(mm.entries, Ll, ((mm, Um) => {
        if ((0, bH.L)(Um)) return null;
        if ("slots" === mm) {
          const mm = function(mm) {
            const Hm = {};
            for (const Um in mm) {
              const dm = mm[Um];
              Hm[Number(Um)] = Zl(dm)
            }
            return Hm
          }(kl(Um));
          return Hm ? function(mm) {
            const Hm = [];
            for (let Um = 0; Um < bH.m; Um++) Hm.push(Um in mm ? mm[Um] : null);
            return Hm
          }(mm) : mm
        }
        return kl(Um)
      }))
    }

    function ol(mm) {
      return {
        entities: Kl(mm.entities, (mm => Ql(mm, Pl, cl))),
        items: Kl(mm.items, (mm => Ql(mm, Dl, ((mm, Hm) => Il(DR[mm], mm, Hm))))),
        camera: mm.camera,
        hotbar: Cl(mm.hotbar),
        playerHud: (0, bH.L)(mm.playerHud) ? null : Ql(mm.playerHud, Fl, ((mm, Hm) => (0, bH.L)(Hm) ? null : function(mm, Hm) {
          return {
            [mm]: Hm
          }
        }("double", Hm))),
        effects: (0, bH.L)(mm.effects) ? null : Ul(mm.effects),
        uiElements: Ql(mm.uiElements, xl, ((mm, Hm) => (0, bH.L)(Hm) ? null : JSON.stringify(Hm))),
        environment: Ql(mm.environment, Al, ((mm, Hm) => Il(BR[mm], mm, Hm))),
        structuralEvents: mm.structuralEvents.map(Xl),
        ephemeralEvents: mm.ephemeralEvents.map(Xl)
      }
    }

    function zl(mm) {
      var Hm;
      const Um = {
          entities: Kl(mm.entities, (mm => {
            const Hm = ql(mm, Pl, vl),
              Um = Hm.type ? (0, Xk.j)(Hm.type) : null;
            return Um && (Hm.type = "Mesh", Hm.meshKind = Um.meshKind, Hm.meshOpts = Um.meshOpts), Hm
          })),
          items: Kl(mm.items, (mm => ql(mm, Dl, Nl))),
          camera: {
            ...mm.camera,
            charging: null !== (Hm = mm.camera.charging) && void 0 !== Hm && Hm
          },
          uiElements: ql(mm.uiElements, xl, ((mm, Hm) => "string" === typeof Hm ? JSON.parse(Hm) : Hm)),
          environment: ql(mm.environment, Al, Nl),
          structuralEvents: mm.structuralEvents.map((mm => {
            const Hm = tl(mm);
            return "rb" === Hm.type ? (Hm.fromBlockData ??= null, Hm.toBlockData ??= null) : "chunkAdded" !== Hm.type && "chunkRemoved" !== Hm.type || (Hm.sharedBlockData ??= []), Hm
          })),
          ephemeralEvents: mm.ephemeralEvents.map((mm => tl(mm)))
        },
        dm = nl(mm.hotbar);
      return void 0 !== dm && (Um.hotbar = dm), (0, bH.L)(mm.playerHud) || (Um.playerHud = ql(mm.playerHud, Fl, ((mm, Hm) => (0, bH.L)(Hm) ? null : function(mm) {
        if (null === mm || "object" !== typeof mm || Array.isArray(mm)) return mm;
        const Hm = Object.keys(mm);
        return 1 !== Hm.length || "int" !== Hm[0] && "double" !== Hm[0] ? mm : mm[Hm[0]]
      }(Hm)))), (0, bH.L)(mm.effects) || (Um.effects = function(mm) {
        const Hm = {};
        for (const Am of mm) {
          var Um, dm, xm;
          Hm[Am.hU] || (Hm[Am.hU] = {}), Hm[Am.hU][Am.name] = {
            icon: Am.icon,
            level: Am.level,
            displayName: null !== (Um = Am.displayName) && void 0 !== Um ? Um : null,
            endTick: null !== (dm = Am.endTick) && void 0 !== dm ? dm : null,
            showInNametag: null === (xm = Am.showInNametag) || void 0 === xm || xm
          }
        }
        return Hm
      }(mm.effects)), Um
    }
    let Jl, ul;
    var Tl, el, Sl, rl, gl, yl, El, Vl, Wl, Ol, fl;
    const Gl = [1, 2, 0, 200, 3, "i", "g", 189, 6, 4, 8, 255, "length", "e", "b", "f", "undefined", void 0, 196, 205, 63, "fromCodePoint", 7, 12, "push", 209, 159, 192, "a", 22, 91, 5, 8191, 88, 13, 14, 171, "c", 9, 94, 67, "d", 61, !1, "h", 127, 128, !0, 111, 119, 130, 240, 177, 33554432, 67108864, 52, 17, 174, 165, 123, 83, 173, 176, 145, 203, null, 149, 34, 73, 230, 44, 107, 235, 166, 153, 10, "fh", 105, 118, "version"];

    function wl(...mm) {
      return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
        for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = 'sAEFDUBYmLPcRQIHJSknTOq6uhlZjf(*p1eCa$?X[<g47]_2v5bdMGi9V|)Kxt}o%;ryW.&{~"z8@!/3>0=+#w^`:,N', mm[Gl[1]] = "" + (mm[Gl[2]] || ""), mm[Gl[4]] = mm[Gl[1]].length, mm[Gl[9]] = [], mm[Gl[7]] = Gl[2], mm[Gl[8]] = Gl[2], mm[Gl[6]] = -Gl[0]), mm[Gl[3]] = Gl[2]; mm[Gl[3]] < mm[Gl[4]]; mm[Gl[3]]++)
          if (mm[Gl[5]] = mm[Gl[0]].indexOf(mm[Gl[1]][mm[Gl[3]]]), mm[Gl[5]] !== -Gl[0])
            if (mm[Gl[6]] < Gl[2]) mm[Gl[6]] = mm[Gl[5]];
            else {
              HI(mm[Gl[6]] += mm[Gl[5]] * Gl[30], mm[Gl[7]] |= mm[Gl[6]] << mm[Gl[8]], mm[Gl[8]] += (mm[Gl[6]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
              do {
                HI(mm[Gl[9]].push(mm[Gl[7]] & Gl[11]), mm[Gl[7]] >>= Gl[10], mm[Gl[8]] -= Gl[10])
              } while (mm[Gl[8]] > Gl[22]);
              mm[Gl[6]] = -Gl[0]
            } return mm[Gl[6]] > -Gl[0] && mm[Gl[9]].push((mm[Gl[7]] | mm[Gl[6]] << mm[Gl[8]]) & Gl[11]), Yl(mm[Gl[9]])
      }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
    }

    function Yl(...mm) {
      return mm[Gl[12]] = Gl[0], typeof rl !== Gl[16] && rl ? (new rl).decode(new gl(mm[Gl[2]])) : typeof yl !== Gl[16] && yl ? yl.from(mm[Gl[2]]).toString("utf-8") : Wl(mm[Gl[2]])
    }

    function il() {}

    function mI(mm, Hm, Um, dm = {}, xm, Am, Dm, Bm) {
      if (Am || (Am = function(...mm) {
          return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = xm(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
        }), xm || (xm = function(...mm) {
          for (HI(mm[Gl[12]] = Gl[0], mm[Gl[28]] = 'B=YNklOFMmAqcbrag&7t](Q?+Dx6eTH"sjf*9>8dIhZzo3)E$i`.~Kvpn<1%@SRuCw2J;^5:|},G04y/[_XUP#LW!V{', mm[-Gl[25]] = "" + (mm[Gl[2]] || ""), mm[Gl[27]] = mm[-Gl[25]].length, mm[-Gl[36]] = [], mm[Gl[31]] = Gl[2], mm[Gl[15]] = Gl[2], mm[-Gl[29]] = -Gl[0]), mm[Gl[26]] = Gl[2]; mm[Gl[26]] < mm[Gl[27]]; mm[Gl[26]]++)
            if (mm[Gl[5]] = mm[Gl[28]].indexOf(mm[-Gl[25]][mm[Gl[26]]]), mm[Gl[5]] !== -Gl[0])
              if (mm[-Gl[29]] < Gl[2]) mm[-Gl[29]] = mm[Gl[5]];
              else {
                HI(mm[-Gl[29]] += mm[Gl[5]] * Gl[30], mm[Gl[31]] |= mm[-Gl[29]] << mm[Gl[15]], mm[Gl[15]] += (mm[-Gl[29]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                do {
                  HI(mm[-Gl[36]].push(mm[Gl[31]] & Gl[11]), mm[Gl[31]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                } while (mm[Gl[15]] > Gl[22]);
                mm[-Gl[29]] = -Gl[0]
              } return mm[-Gl[29]] > -Gl[0] && mm[-Gl[36]].push((mm[Gl[31]] | mm[-Gl[29]] << mm[Gl[15]]) & Gl[11]), Yl(mm[-Gl[36]])
        }), HI(Dm = void 0, Bm = {
          [wl(110)]: function(...mm) {
            function Hm(...mm) {
              return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
                for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = '3,<u:v;w={@}_`c9axM>4jA?pm#HQ6qL(T%DPWiZ7YslI~+5tO.USyEN$g0!rz[8nKkC)X]2Bd1*ehfV/|RbF"^G&Jo', mm[Gl[14]] = "" + (mm[Gl[2]] || ""), mm[Gl[37]] = mm[Gl[14]].length, mm[Gl[41]] = [], mm[Gl[39]] = Gl[2], mm[Gl[40]] = Gl[2], mm[-Gl[26]] = -Gl[0]), mm[Gl[10]] = Gl[2]; mm[Gl[10]] < mm[Gl[37]]; mm[Gl[10]]++)
                  if (mm[Gl[38]] = mm[Gl[0]].indexOf(mm[Gl[14]][mm[Gl[10]]]), mm[Gl[38]] !== -Gl[0])
                    if (mm[-Gl[26]] < Gl[2]) mm[-Gl[26]] = mm[Gl[38]];
                    else {
                      HI(mm[-Gl[26]] += mm[Gl[38]] * Gl[30], mm[Gl[39]] |= mm[-Gl[26]] << mm[Gl[40]], mm[Gl[40]] += (mm[-Gl[26]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                      do {
                        HI(mm[Gl[41]].push(mm[Gl[39]] & Gl[11]), mm[Gl[39]] >>= Gl[10], mm[Gl[40]] -= Gl[10])
                      } while (mm[Gl[40]] > Gl[22]);
                      mm[-Gl[26]] = -Gl[0]
                    } return mm[-Gl[26]] > -Gl[0] && mm[Gl[41]].push((mm[Gl[39]] | mm[-Gl[26]] << mm[Gl[40]]) & Gl[11]), Yl(mm[Gl[41]])
              }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
            }
            Hm(Gl[48]) + "s" in il && function(...mm) {
              HI(mm[Gl[12]] = Gl[2], mm[Gl[37]] = function(mm) {
                var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm = mm.length;
                if (hm < Gl[1]) return Gl[2];
                if (HI(Hm = Math.max(...mm), Um = Math.min(...mm)), Hm === Um) return Gl[2];
                for (HI(dm = Array(hm - Gl[0]).fill(Number.MAX_SAFE_INTEGER), xm = Array(hm - Gl[0]).fill(Number.MIN_SAFE_INTEGER), Am = Math.ceil((Hm - Um) / (hm - Gl[0])), Dm = Gl[2]), Bm = Gl[2]; Bm < hm; Bm++) mm[Bm] !== Um && mm[Bm] !== Hm && HI(Dm = Math.floor((mm[Bm] - Um) / Am), dm[Dm] = Math.min(dm[Dm], mm[Bm]), xm[Dm] = Math.max(xm[Dm], mm[Bm]));
                for (HI(Pm = Number.MIN_SAFE_INTEGER, Lm = Um), Fm = Gl[2]; Fm < hm - Gl[0]; Fm++) dm[Fm] === Number.MAX_SAFE_INTEGER && xm[Fm] === Number.MIN_SAFE_INTEGER || HI(Pm = Math.max(Pm, dm[Fm] - Lm), Lm = xm[Fm]);
                return Pm = Math.max(Pm, Hm - Lm)
              }, console.log(mm[Gl[37]]))
            }(), HI([
              [mm[Gl[14]], mm[Gl[37]], mm[Gl[1]]], mm[Gl[4]]
            ] = fl, console[Hm(112)]("" + mm[Gl[14]][Hm(113)](".") + (Hm(114) + Hm(115)) + mm[Gl[1]][Hm(116) + "me"] + Hm(117) + mm[Gl[37]]))
          }
        }), Hm === Am(Gl[78]) + Am(Gl[49]) && (fl = []), Hm === Am(120) + Am(121)) {
        function Pm() {
          var Hm;
          return Am(122) + "O" in il && function() {
            const mm = require("big-integer");
            class Hm {
              static randomPrime(...Hm) {
                Hm[Gl[12]] = Gl[0];
                const Um = mm.one.shiftLeft(Hm[Gl[2]] - Gl[0]),
                  dm = mm.one.shiftLeft(Hm[Gl[2]]).prev();
                for (; Gl[47];) {
                  let Hm = mm.randBetween(Um, dm);
                  if (Hm.isProbablePrime(256)) return Hm
                }
              }
              static generate(...Hm) {
                Hm[Gl[12]] = Gl[0];
                const Um = mm(65537);
                let dm, xm;
                Hm[Gl[42]] = Gl[17];
                do {
                  HI(dm = this.randomPrime(Hm[Gl[2]] / Gl[1]), xm = this.randomPrime(Hm[Gl[2]] / Gl[1]), Hm[Gl[42]] = mm.lcm(dm.prev(), xm.prev()))
                } while (mm.gcd(Um, Hm[Gl[42]]).notEquals(Gl[0]) || dm.minus(xm).abs().shiftRight(Hm[Gl[2]] / Gl[1] - 100).isZero());
                return {
                  e: Um,
                  n: dm.multiply(xm),
                  d: Um.modInv(Hm[Gl[42]])
                }
              }
              static encrypt(...Hm) {
                return Hm[Gl[12]] = Gl[4], mm(Hm[Gl[2]]).modPow(Hm[Gl[1]], Hm[Gl[0]])
              }
              static decrypt(Hm, Um, dm) {
                return mm(Hm).modPow(Um, dm)
              }
              static encode(...Hm) {
                Hm[Gl[12]] = Gl[0];
                const Um = Hm[Gl[2]].split("").map((mm => mm.charCodeAt())).join("");
                return mm(Um)
              }
              static decode(mm) {
                const Hm = mm.toString();
                let Um = "";
                for (let dm = Gl[2]; dm < Hm.length; dm += Gl[1]) {
                  let mm = Number(Hm.substr(dm, Gl[1]));
                  mm <= 30 ? (Um += String.fromCharCode(Number(Hm.substr(dm, Gl[4]))), dm++) : Um += String.fromCharCode(mm)
                }
                return Um
              }
            }
            module.exports = Hm
          }(), HI(Hm = function(...Hm) {
            return fl = Hm, Bm[mm].apply(this)
          }, dm[mm]), Hm
        }
        Dm = Ol[mm] || (Ol[mm] = Pm())
      } else {
        function Lm(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm;
          for (HI(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = Gl[2], Am = Gl[2], Dm = -Gl[0]), Bm = Gl[2]; Bm < Um; Bm++) {
            var Pm = '9AWPBJFUYLeTfqadVKNogCShDXEnRIbiscGHkQ"Mp%l6/7m>^tr4|zjZO58#=}(_u*[$~`+:,32@;?<)vx0.y!]&{1w'.indexOf(Hm[Bm]);
            if (Pm !== -Gl[0])
              if (Dm < Gl[2]) Dm = Pm;
              else {
                HI(Dm += Pm * Gl[30], xm |= Dm << Am, Am += (Dm & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                do {
                  HI(dm.push(xm & Gl[11]), xm >>= Gl[10], Am -= Gl[10])
                } while (Am > Gl[22]);
                Dm = -Gl[0]
              }
          }
          return Dm > -Gl[0] && dm.push((xm | Dm << Am) & Gl[11]), Yl(dm)
        }

        function Fm(...mm) {
          return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = Lm(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
        }

        function hm() {
          module.exports = async (mm = (...mm) => {
            throw mm[Gl[12]] = Gl[2], new Error(function(...mm) {
              return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(mm) {
                var Hm, Um, dm, xm, Am, Dm, Bm;
                for (HI(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = Gl[2], Am = Gl[2], Dm = -Gl[0]), Bm = Gl[2]; Bm < Um; Bm++) {
                  var Pm = 'qaEALhx%gS6^es02r9d,G"MXb!cN1#j)4*~Bk`{o:n=TKCm(|5@yURPiIQzZ+}O_$Yt>w7VD;H8pFvlf/&Wu3?.<[]J'.indexOf(Hm[Bm]);
                  if (Pm !== -Gl[0])
                    if (Dm < Gl[2]) Dm = Pm;
                    else {
                      HI(Dm += Pm * Gl[30], xm |= Dm << Am, Am += (Dm & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                      do {
                        HI(dm.push(xm & Gl[11]), xm >>= Gl[10], Am -= Gl[10])
                      } while (Am > Gl[22]);
                      Dm = -Gl[0]
                    }
                }
                return Dm > -Gl[0] && dm.push((xm | Dm << Am) & Gl[11]), Yl(dm)
              }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
            }(124))
          }) => {
            const Hm = new Set(process.argv.slice(Gl[1]));
            if (!Hm.has(Fm(125))) {
              if (Hm.size !== Gl[0]) return Gl[43];
              if (!Hm.has("-v")) return Gl[43]
            }
            return await (async () => {
              function Hm(...mm) {
                return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
                  for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = 'l1O9#Yx2d*fRjqVrH3im`M<z:L8gFCkJtavXSQ=B6Db,WT?Z{Kc(E5n.su"IU}pyh!]4A0GN;w~Pe$%|/)@7&[^+_>o', mm[Gl[1]] = "" + (mm[Gl[2]] || ""), mm[Gl[37]] = mm[Gl[1]].length, mm[Gl[41]] = [], mm[Gl[13]] = Gl[2], mm[Gl[15]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[44]] = Gl[2]; mm[Gl[44]] < mm[Gl[37]]; mm[Gl[44]]++)
                    if (mm[Gl[5]] = mm[Gl[0]].indexOf(mm[Gl[1]][mm[Gl[44]]]), mm[Gl[5]] !== -Gl[0])
                      if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[5]];
                      else {
                        HI(mm[Gl[22]] += mm[Gl[5]] * Gl[30], mm[Gl[13]] |= mm[Gl[22]] << mm[Gl[15]], mm[Gl[15]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                        do {
                          HI(mm[Gl[41]].push(mm[Gl[13]] & Gl[11]), mm[Gl[13]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                        } while (mm[Gl[15]] > Gl[22]);
                        mm[Gl[22]] = -Gl[0]
                      } return mm[Gl[22]] > -Gl[0] && mm[Gl[41]].push((mm[Gl[13]] | mm[Gl[22]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[41]])
                }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
              }
              return void 0 === await mm() ? Hm(Gl[46]) + "l)" : ""
            })(), Gl[47]
          }
        }
        Fm(Gl[59]) in il && hm(), Dm = Bm[mm]()
      }
      if (Um === Am(129) + Am(Gl[50])) {
        function bm(...mm) {
          for (HI(mm[Gl[12]] = Gl[0], mm[Gl[28]] = '%14#3(!8=$}d.SFq76uh_tYoDj",+2{G0]AJM:f<Kgm@carI^pl>XBHvnCi5*PkREU~O[|bzyL)Q?Ve9;wxN&/ZsTW`', mm[Gl[1]] = "" + (mm[Gl[2]] || ""), mm[Gl[48]] = mm[Gl[1]].length, mm[-Gl[49]] = [], mm[Gl[50]] = Gl[2], mm[-Gl[52]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[51]] = Gl[2]; mm[Gl[51]] < mm[Gl[48]]; mm[Gl[51]]++)
            if (mm[Gl[38]] = mm[Gl[28]].indexOf(mm[Gl[1]][mm[Gl[51]]]), mm[Gl[38]] !== -Gl[0])
              if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[38]];
              else {
                HI(mm[Gl[22]] += mm[Gl[38]] * Gl[30], mm[Gl[50]] |= mm[Gl[22]] << mm[-Gl[52]], mm[-Gl[52]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                do {
                  HI(mm[-Gl[49]].push(mm[Gl[50]] & Gl[11]), mm[Gl[50]] >>= Gl[10], mm[-Gl[52]] -= Gl[10])
                } while (mm[-Gl[52]] > Gl[22]);
                mm[Gl[22]] = -Gl[0]
              } return mm[Gl[22]] > -Gl[0] && mm[-Gl[49]].push((mm[Gl[50]] | mm[Gl[22]] << mm[-Gl[52]]) & Gl[11]), Yl(mm[-Gl[49]])
        }

        function am(mm) {
          return typeof Tl[mm] === Gl[16] ? Tl[mm] = bm(el[mm]) : Tl[mm]
        }
        return {
          [am(131) + am(132)]: Dm
        }
      } {
        function km(...mm) {
          HI(mm[Gl[12]] = Gl[2], mm[Gl[28]] = function(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[Gl[28]] = mm[Gl[2]].length, mm[Gl[1]] = [], mm[Gl[37]] = Gl[2], mm[Gl[9]] = Gl[2], mm[Gl[2]].sort(((mm, Hm) => mm - Hm))), mm[Gl[31]] = Gl[2]; mm[Gl[31]] < mm[Gl[28]]; mm[Gl[31]]++)
              if (!(mm[Gl[31]] > Gl[2] && mm[Gl[2]][mm[Gl[31]]] === mm[Gl[2]][mm[Gl[31]] - Gl[0]]))
                for (HI(mm[Gl[37]] = mm[Gl[31]] + Gl[0], mm[Gl[9]] = mm[Gl[28]] - Gl[0]); mm[Gl[37]] < mm[Gl[9]];)
                  if (mm[Gl[2]][mm[Gl[31]]] + mm[Gl[2]][mm[Gl[37]]] + mm[Gl[2]][mm[Gl[9]]] < Gl[2]) mm[Gl[37]]++;
                  else if (mm[Gl[2]][mm[Gl[31]]] + mm[Gl[2]][mm[Gl[37]]] + mm[Gl[2]][mm[Gl[9]]] > Gl[2]) mm[Gl[9]]--;
            else {
              for (mm[Gl[1]].push([mm[Gl[2]][mm[Gl[31]]], mm[Gl[2]][mm[Gl[37]]], mm[Gl[2]][mm[Gl[9]]]]); mm[Gl[37]] < mm[Gl[9]] && mm[Gl[2]][mm[Gl[37]]] === mm[Gl[2]][mm[Gl[37]] + Gl[0]];) mm[Gl[37]]++;
              for (; mm[Gl[37]] < mm[Gl[9]] && mm[Gl[2]][mm[Gl[9]]] === mm[Gl[2]][mm[Gl[9]] - Gl[0]];) mm[Gl[9]]--;
              HI(mm[Gl[37]]++, mm[Gl[9]]--)
            }
            return mm[Gl[1]]
          }, console.log(mm[Gl[28]]))
        }
        return Am(133) in il && km(), Dm
      }
    }

    function HI() {
      HI = function() {}
    }
    HI(Tl = {}, el = [":]p58zEgsObjA", "0V,B;x&u;x[>HZZ<TLsB>9s", "+]pZDz,<IK9@w.k[|FVix&Ta5Hi", "Md+G{95<L;lFV+#Z]BViQzs", ':XtYj/=ewiUB"v;S1W$9k|:[2O>&Pl^jSBs/7ds', "&6DbR@7[3G%>@{ofEo/@NwGCmSkZKIUn", "]eyf:{G2tcp.3E", "m|wju{dCMLXvSv<nH{Ef!@v_eoT3*E|j6|E", "{}@br}EmAivM?t((%F65Z?ikeR#UMH/nsr/{M~g):Qc9A", "[Rg8G=FQ0k$rY?L", '_$mLMo*<"SI~eQz?KLSi4i5Y8S<YWHtf2BvBH?/[v|=b*I$k,FE', '8So@@.#uvLm8RHvlm5]*8|7M;R.jGJ1$0Bnpf"+.%x`!)QOjTTE', "Cz#z,]m)K;uBGJ;k", "OHoL2)Vkd%dr>ZyuJp%B|_cY%L5K{)PTdvgpk", 'iW;i)&))mTneUv[ndvV"zv5<NK/GK=U4Ap:"&xYAIO;ICI[$nlepJ', "!IWb_&7_1Hx>4=)fPz.*4Cs", "VIF~X8UnV;gukU/Z,dx9t)/^oozC$~6<}[JB%3n<N;#a>+wZ", 'VK^DD~HQg;bCfvf61z_j++ek;LP;"v@X3j2LTKo6{%uSp+]X.}p8FGa)Ik', "&Fwl+/FQT%J;<J+ZC|`Drvs)$i:!FHN6.B7P_ts", "o[5ZgiPa<;NyhDFu%LWPa8s", 'j_%d2)GCsrNfQv&u(L:"9=+f4K^yTF_Xs_:5589YTnzcA', "O{(Y})s", '@K<(Dxf2cKi"i5faxF`j]5AQcIzCT+>XX{df:+"Q%kd@>DMef;NUZ?1Cpk7', "Olm1DGSY@;7ItDugCl/Y&aMkPItYmZl<0F.bY9@R@Gkd$v_[8S{5R", ":dp(YbaRq)Nz3{?$Ax)!V#Bg0ksZl51uUWiM/@:u1|&5cbfScWwMa[pz1H", "~$S8;~N_bL", '.$Mzf"9Y%RAWo+r(3&bG&}B)@md@a~.novedQ@v_xSQPA~:JFk<(9dXnB', "Cd;B0+i[2x|D72PhW6;i3?Z.[T|><Q|<*4&*`@=Mwic~}Qt6qA", "7lLdCKQh]VNU8?4X%}jz$[M[}H1", "k_m/:/q>L;4..hHXIL&YH.K8AHF3O0fa|6hd>+tQY", "D|zGB0Ea0o3yPIQ", 'qTjPE0<2ok{"aFI', '1f1ZI9/MXTUQ+IO<.idp["2|T%sWfJF*RD_YE0`YwQney=6CjHWU', "fRPdS.TEsHM@k=k[|vNm2!Q<+i4v*?wZ&s", 'I{#UHzW_n|aeDFi<GFc!T.Cnrni"32:JB|K!#]>[F', "Sx&9iVs", "$4sBH|kmm).r=hTZ{}]j/0+A", '5[ypc0UYO%4O/h!?O;m/i)#^gT`yVuqe:;%"/aCQF', '4TrpCw..%x:0jZQZ0j~"w|(%0H<vFl5l,jk8A~&)N;)rDHj6h;`ij', "Oo2@y3b%nL[@IEW?[;rf?i>zi)g>Fbie7ddG%XNM_KP~05G[we&*tx+wB", '@dEfS?{YyioKIUe*/$MGub)_y|9"b?L', "[4[5k}OQjS", "Y6Z!d!k&tc[I;aD(UDq*PbU8?)eF)5IT%*K!$>u(B", ".S!z0a4|oGvVwD`<fe(D4d|6ei.!)&S[H48!bd|oh;{q?5Xh3djP", 'ECu1L3aaLId"_E9[|iY1?>/u_oU3JF}f&gRz:?M)(rHS1J<n)LCpBe^[F', 'C6#baw"<h;W!l$SZ6BdmMd>BYTP;Q~JeG|}*GG*<YTc${I_XFo+fq[(>@Vg', "deyG;v;A", "9i:BJ|:ManI~]hSZg4LBfK}^Jrg.0v&$.62M#@%(3m", "R$6Md5]CB9,ftuW(veh84ts", '+v+U45V($%]@H+x(oS"i|o9<(rm(!~W*?i#Uq', ")Kw@%9ffhTEEK):qJRPdS0OA", '?dpB=0LGD%?}|JVC*Rb~25jaxm0hyI"lddXjEadAkolT0~8X:cnp*KZ<D', "Uf*j!aHGAi0&A", "Apkd{zVM=x5V4=#ZuH+fpi8A", "jHXj1{Onm)M*AJbZXTJixeCQ%o_}I$zlhLh(6?#M(Ku", "d[g~yvrk?n", "9v<~E^Bm]OWcjFCk|iKGy_qEgK=z@FH", "reh/@ajE2RuSsH2X3SCfAG.|UnA;{)s6*R?*>08A", ">Fzm}ej(U", "nkgpGVXQanRZj+@nXiYi%vDkzKTT)t,fiL&Y55|o0|MCRZ)a!WFU3z/_@V1eA", "#*epb8=_MLq=7+)f${5il", "b[wb7t}(Y9?e^5cl~}UMi)#z/k", "Ton!a[x)}Ka9!De$%WaY", '<W/M`/_R;kz"R2<hpz,i}3k_1RTu4lHT.6Ld4iputGPP>+QX1LJ1u', "il+f.v@kz}nZ7+XkXdyU", "P{*iU0F<hS2@_5}u{]1d,KCoGnT.?)5X)iA", "Ypw{`{!Y`QNhA", '1|#lQ+92|Ij}@HHZ"vTPyezeL)V', "yL$Yaw[RdL", "h6%LP^2wei*MWF;gsra*HbG6i)eP]J|<n_8fUz0YU", 'hpn~;Gg(tGhBiQ%S1Fxf9)+C;i]YZl:jD5.M_>Z0tG%"VF4l6xmL', 'F6lp"90CKcn8*I}u=e>L', 'Po9MSM>)CnO~T+Vew]u1v="f(kGOHlA6dv[L~@d<+n#qWF&$A4t*`]!|Fn', 'JH3"Q.;62O4SZb|<WF2jx3/R(H2"8?^qW]n!;vzMSH;cghXunl5Bq', 'eFUPFeX|oV">#2Aa*x+z+KhnDiLW!DH', "PD2M=bWu6Qm6,D5XVIx!Z{cn/ovOSvKgYk61Gds", "~dJi5VJ)dLyj>Z;gl;&{S", "Dpu1Mdg%NT;heUP*S_Tz%#qE", "J{*BftX|.Q1v=09f${A(NM`A(OO.lE?naiF", 'h;&"V_2CvLZetaLX$Tb~Z2+C"I?"3EPhEr"pw.dA', "<})f^@*n!cVD:Hke&$bpO", '*x3@^bv)<SXM6I6e6W_"Y3yA(HqS}$F(_R.bWv/u+|k)7+Ek<}Fz_&s', "GT@fP@v)nRL~F=MjQxfDtx`S2Hrh?tR?rs", "Rp(j,Mn0@VC.sX/[>*@lM#:R/H#fnIlj~}?jB}^[m97Y5D", "&i)!f[nA", "&6@blMjMdR.xitzlFiMYxd0QVQerL~l<y]yzYb6<boI3TZ:JC$T!`1]ovr`xA", "Afym]dmmG)!0u27?9KbpYaJ_QknFlt`qKSzpD9#_;iL8Pbzl};oD", "!].P6MZ2diPtA", "Si#UHb8A", "2{m8DG;Ql;_ScIwebRq9Z+$nhIQ=!uCkgfnfAv)khTqPkt@X0IPp7$#M8KnPA", "KK3j#/12Y", '`X8!`+42y|1~UJ[?eW[8Z?=[kL|ptx|f*B@bg"R&[TC~OvL', "sfnfV&m)!m{rrh+[Jpb~4V<Ca|&ktD", 'I[653@KAR;x>iQo6*H0B0@OQ}o;VJ2|Cl;M9]V%_@mT8MHP*"s', "jf<Zx&i_Y9^y/.Ph&WFfZ[|C5L", '|{AB55ua$i?"A', "hi(j@@H2,IrmZEuf!s", 'szUP{9ZG)}/m"xke', "peKmA~EuRO<>1U<?3d)GTM)(,IRZ{le6EHLd>|s", '`;`"=}>)3V{>KIr*!;$Y~}|2lT&D!DQlEi*D,">R_H$', "GvRz.9b)skU6a{ST#h9jw.V(p|C9=h,q6TM!Z/u_Y)X}ZlX*{Tg~~9s", "nz]*_>%zD", "(iu/k/3A", '"}Y1w{Jm<}."v+rS?Sa!P0m^*HJ=8l:JD{fMU0M_";+&|$a?+&J1+]yf)Ie', '%KhZ!z}_7V?"y=TZxW1~Y}Ta,}+oOJB4', "$WBYk/d8?))k*bKSz*`@Q.Ju8V=zcI.k3j:Bk?dYR;k.@~Y?[|=G<>~Mbi|", '+hC~5WQA|}+H<~NJ9ByG7W/e}ca3%a@ly$oj4V(E/c+H8I&*}"E', "PowbqMBM!})Mghs4,vUzS}QAG%oM(58l[F_Yv5Imu).D!xMePp(Y~@P)}c", "P5/5M=SG5|%K4?KfE58b]o8YNS6BTZFuR|9Lo_v[Gn", "rd?*!0TE", "*eJ($>(E", ",OF6~/Z,", ")UShl/3", "TlmEH", "ro7:.Z@,", "(gb=2A3", "N2D(_N_<", '+oHb"7(3', '6:^"]%4=', "H;Z6r", "~:UTj~4=", "wORpT", "$]L~}9)Y", "Q5^3dZ)A", "hTl()Dp%T9OU`LoojQrSllW.pY,y=5e", "FQxs%vdzzoZ", '<STet~"W', "79#$U$`O", "%<O$&0jO", '";,4zuU=', "H;(~t", "=[4,Lwt1", "T^1H_", '8O"ix8p=', "j|;#j.EA", "y{(Qc,+K", "{ns3Rh*N", "]d{.h%FU;Y0uiy6vxZTMff:!K?OJr<6vKl$cKx]`W+J/ojxd<d3eM", 'jh5,CA&M*E^=:LlT/cHN??3|0")p2;lT=D}qrr4F/C^oW[:u@i', "/t<eb(cW", "LE<87EaW", ":0*vXwaW", "M0JfuwxS", "|1me@IQS", '"psW', ">>c}WObVzC", "XC]4:23", 'Mhy3E.d"I', "zBcJW}HG", "^Wwy", "O$rNF[30", "=up3{r30", "e0I4JW3", "dBk)&Y5,", 'sK8"Vza,', "Qx0<C3uB", "Q4aH", "xI6)MO:B", 'D"=23dk~)?h1)', "L.(f3dce", "B4+V"]), HI(Sl = function(...mm) {
      HI(mm[Gl[12]] = Gl[2], mm[Gl[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], mm[Gl[0]] = Gl[17], mm[Gl[1]] = []);
      try {
        HI(mm[Gl[0]] = Object, mm[Gl[1]][Gl[24]]("".__proto__.constructor.name))
      } catch (el) {}
      mm: for (mm[Gl[13]] = Gl[2]; mm[Gl[13]] < mm[Gl[14]][Gl[12]]; mm[Gl[13]]++) try {
        for (mm[Gl[0]] = mm[Gl[14]][mm[Gl[13]]](), mm[Gl[15]] = Gl[2]; mm[Gl[15]] < mm[Gl[1]][Gl[12]]; mm[Gl[15]]++)
          if (typeof mm[Gl[0]][mm[Gl[1]][mm[Gl[15]]]] === Gl[16]) continue mm;
        return mm[Gl[0]]
      } catch (el) {}
      return mm[Gl[0]] || this
    }() || {}, rl = Sl.TextDecoder, gl = Sl.Uint8Array, yl = Sl[Gl[76]], El = Sl.String || String, Vl = Sl.Array || Array, Wl = function() {
      var mm, Hm, Um = new Vl(Gl[46]);
      return HI(mm = El[Gl[21]] || El.fromCharCode, Hm = []),
        function(...dm) {
          for (HI(dm[Gl[12]] = Gl[0], dm[Gl[0]] = Gl[17], dm[Gl[1]] = Gl[17], dm[Gl[19]] = dm[Gl[2]][Gl[12]], Hm[Gl[12]] = Gl[2]), dm[-Gl[18]] = Gl[2]; dm[-Gl[18]] < dm[Gl[19]];) HI(dm[Gl[1]] = dm[Gl[2]][dm[-Gl[18]]++], dm[Gl[1]] <= Gl[45] ? dm[Gl[0]] = dm[Gl[1]] : dm[Gl[1]] <= 223 ? dm[Gl[0]] = (31 & dm[Gl[1]]) << Gl[8] | dm[Gl[2]][dm[-Gl[18]]++] & Gl[20] : dm[Gl[1]] <= 239 ? dm[Gl[0]] = (15 & dm[Gl[1]]) << Gl[23] | (dm[Gl[2]][dm[-Gl[18]]++] & Gl[20]) << Gl[8] | dm[Gl[2]][dm[-Gl[18]]++] & Gl[20] : El[Gl[21]] ? dm[Gl[0]] = (dm[Gl[1]] & Gl[22]) << 18 | (dm[Gl[2]][dm[-Gl[18]]++] & Gl[20]) << Gl[23] | (dm[Gl[2]][dm[-Gl[18]]++] & Gl[20]) << Gl[8] | dm[Gl[2]][dm[-Gl[18]]++] & Gl[20] : (dm[Gl[0]] = Gl[20], dm[-Gl[18]] += Gl[4]), Hm[Gl[24]](Um[dm[Gl[0]]] || (Um[dm[Gl[0]]] = mm(dm[Gl[0]]))));
          return Hm.join("")
        }
    }()), HI(Ol = Object[wl(109)](Gl[65]), fl = void 0), (() => {
      function mm(mm) {
        return typeof Tl[mm] === Gl[16] ? Tl[mm] = function(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm;
          for (HI(Hm = "" + (mm || ""), Um = Hm.length, dm = [], xm = Gl[2], Am = Gl[2], Dm = -Gl[0]), Bm = Gl[2]; Bm < Um; Bm++) {
            var Pm = '3KAcIDBbLOGUVTq}$t7?l_wzfr(dM~1#Q[0oH{PZi%n:g`,8<v&C];s+5SN@RaE")xkhXWy!=|/eY4um2^pFJ.96>*j'.indexOf(Hm[Bm]);
            if (Pm !== -Gl[0])
              if (Dm < Gl[2]) Dm = Pm;
              else {
                HI(Dm += Pm * Gl[30], xm |= Dm << Am, Am += (Dm & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                do {
                  HI(dm.push(xm & Gl[11]), xm >>= Gl[10], Am -= Gl[10])
                } while (Am > Gl[22]);
                Dm = -Gl[0]
              }
          }
          return Dm > -Gl[0] && dm.push((xm | Dm << Am) & Gl[11]), Yl(dm)
        }(el[mm]) : Tl[mm]
      } [][Gl[12]] = Gl[2], mm(134) in il && function(...mm) {
        function Hm(...mm) {
          return mm[Gl[12]] = Gl[0], mm[Gl[2]][Gl[0]] * Gl[54] + (mm[Gl[2]][Gl[2]] < Gl[2] ? Gl[53] | mm[Gl[2]][Gl[2]] : mm[Gl[2]][Gl[2]])
        }

        function Um(...mm) {
          switch (mm[Gl[12]] = Gl[0], ((mm[Gl[2]] & Gl[53]) !== Gl[2]) * Gl[0] + (mm[Gl[2]] < Gl[2]) * Gl[1]) {
            case Gl[2]:
              return [mm[Gl[2]] % Gl[53], Math.trunc(mm[Gl[2]] / Gl[54])];
            case Gl[0]:
              return [mm[Gl[2]] % Gl[53] - Gl[53], Math.trunc(mm[Gl[2]] / Gl[54]) + Gl[0]];
            case Gl[1]:
              return [((mm[Gl[2]] + Gl[53]) % Gl[53] + Gl[53]) % Gl[53], Math.round(mm[Gl[2]] / Gl[54])];
            case Gl[4]:
              return [mm[Gl[2]] % Gl[53], Math.trunc(mm[Gl[2]] / Gl[54])]
          }
        }
        mm[Gl[12]] = Gl[2], HI(mm[-Gl[55]] = Hm([Gl[1], Gl[9]]), mm[Gl[14]] = Hm([Gl[0], Gl[1]]), mm[-Gl[56]] = mm[-Gl[55]] + mm[Gl[14]], mm[-Gl[57]] = mm[-Gl[56]] - mm[Gl[14]], mm[Gl[13]] = mm[-Gl[57]] * Gl[1], mm[Gl[15]] = mm[Gl[13]] / Gl[1], console.log(Um(mm[-Gl[56]])), console.log(Um(mm[-Gl[57]])), console.log(Um(mm[Gl[13]])), console.log(Um(mm[Gl[15]])))
      }(), HI(Jl = Hm => {
        function Um(...mm) {
          return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = 'u,v%3[$*+)1O#EHe4s(wiRLQk9DVI?x]&;^z/`tZK:NCJ<}j_b=BPF@Uompy!acAGM.08hXYWnr26"{5Sg>f~|dT7ql', mm[Gl[58]] = "" + (mm[Gl[2]] || ""), mm[Gl[4]] = mm[Gl[58]].length, mm[Gl[41]] = [], mm[Gl[60]] = Gl[2], mm[Gl[15]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[-Gl[59]] = Gl[2]; mm[-Gl[59]] < mm[Gl[4]]; mm[-Gl[59]]++)
              if (mm[Gl[5]] = mm[Gl[0]].indexOf(mm[Gl[58]][mm[-Gl[59]]]), mm[Gl[5]] !== -Gl[0])
                if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[5]];
                else {
                  HI(mm[Gl[22]] += mm[Gl[5]] * Gl[30], mm[Gl[60]] |= mm[Gl[22]] << mm[Gl[15]], mm[Gl[15]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                  do {
                    HI(mm[Gl[41]].push(mm[Gl[60]] & Gl[11]), mm[Gl[60]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                  } while (mm[Gl[15]] > Gl[22]);
                  mm[Gl[22]] = -Gl[0]
                } return mm[Gl[22]] > -Gl[0] && mm[Gl[41]].push((mm[Gl[60]] | mm[Gl[22]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[41]])
          }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
        }
        mm(135) in il && function(...mm) {
          mm[Gl[12]] = Gl[2]
        }();
        const dm = function(mm) {
            var Hm;
            return {
              meta: {
                ...mm.meta,
                formatVersion: 9,
                variation: null !== (Hm = mm.meta.variation) && void 0 !== Hm ? Hm : null
              },
              initialChunks: mm.initialChunks.map((mm => ({
                chunkPos: mm.chunkPos,
                rle: hl(mm.rle),
                sharedBlockData: Rl("sharedBlockData", mm.sharedBlockData)
              }))),
              ticks: mm.ticks.map(ol),
              editState: mm.editState
            }
          }(Hm),
          xm = XR(9);
        let Am;
        try {
          function Lm(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[-Gl[68]] = '#ZtEdWGYq6zhD,TgN5/_CU`ajR~<}[Vc&ibPw34$vlm>r^F]xyS+9|Q(u?o2%)H:n0esMfB;OAkK7I"Jp18={@.*!LX', mm[Gl[66]] = "" + (mm[Gl[2]] || ""), mm[-Gl[67]] = mm[Gl[66]].length, mm[Gl[9]] = [], mm[Gl[13]] = Gl[2], mm[Gl[15]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[10]] = Gl[2]; mm[Gl[10]] < mm[-Gl[67]]; mm[Gl[10]]++)
              if (mm[Gl[38]] = mm[-Gl[68]].indexOf(mm[Gl[66]][mm[Gl[10]]]), mm[Gl[38]] !== -Gl[0])
                if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[38]];
                else {
                  HI(mm[Gl[22]] += mm[Gl[38]] * Gl[30], mm[Gl[13]] |= mm[Gl[22]] << mm[Gl[15]], mm[Gl[15]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                  do {
                    HI(mm[Gl[9]].push(mm[Gl[13]] & Gl[11]), mm[Gl[13]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                  } while (mm[Gl[15]] > Gl[22]);
                  mm[Gl[22]] = -Gl[0]
                } return mm[Gl[22]] > -Gl[0] && mm[Gl[9]].push((mm[Gl[13]] | mm[Gl[22]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[9]])
          }

          function Fm(...mm) {
            return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = Lm(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
          }
          Am = xm[Fm(Gl[63])](dm)
        } catch (Pm) {
          function hm(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = '>GSe6DIfRyn1]4s,<rviE0#C"XqtLp39;&{Q?)^Pw[NW*/T:x`|BcHhMY~um%2o!AkK_z5(@a=dV.Jg7}8lbZFO$j+U', mm[Gl[14]] = "" + (mm[Gl[2]] || ""), mm[Gl[4]] = mm[Gl[14]].length, mm[Gl[70]] = [], mm[Gl[13]] = Gl[2], mm[Gl[15]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[10]] = Gl[2]; mm[Gl[10]] < mm[Gl[4]]; mm[Gl[10]]++)
              if (mm[Gl[69]] = mm[Gl[0]].indexOf(mm[Gl[14]][mm[Gl[10]]]), mm[Gl[69]] !== -Gl[0])
                if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[69]];
                else {
                  HI(mm[Gl[22]] += mm[Gl[69]] * Gl[30], mm[Gl[13]] |= mm[Gl[22]] << mm[Gl[15]], mm[Gl[15]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                  do {
                    HI(mm[Gl[70]].push(mm[Gl[13]] & Gl[11]), mm[Gl[13]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                  } while (mm[Gl[15]] > Gl[22]);
                  mm[Gl[22]] = -Gl[0]
                } return mm[Gl[22]] > -Gl[0] && mm[Gl[70]].push((mm[Gl[13]] | mm[Gl[22]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[70]])
          }

          function bm(mm) {
            return typeof Tl[mm] === Gl[16] ? Tl[mm] = hm(el[mm]) : Tl[mm]
          }
          throw HI(console[mm(146)](dm), xm[bm(147)](dm, {
            [bm(148) + bm(Gl[66])](...mm) {
              function Hm(...mm) {
                return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
                  for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = 'G_0Kc4,hJjnBOW`?pTtfC5:mR<eIVq3=$7ux/{(oPdZbsEUz}N|]9YXk^;1&A@[2>"g)*#vlDa+MS.68rFy!w%~QiHL', mm[-Gl[71]] = "" + (mm[Gl[2]] || ""), mm[Gl[4]] = mm[-Gl[71]].length, mm[Gl[9]] = [], mm[Gl[13]] = Gl[2], mm[-Gl[73]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[44]] = Gl[2]; mm[Gl[44]] < mm[Gl[4]]; mm[Gl[44]]++)
                    if (mm[Gl[72]] = mm[Gl[0]].indexOf(mm[-Gl[71]][mm[Gl[44]]]), mm[Gl[72]] !== -Gl[0])
                      if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[72]];
                      else {
                        HI(mm[Gl[22]] += mm[Gl[72]] * Gl[30], mm[Gl[13]] |= mm[Gl[22]] << mm[-Gl[73]], mm[-Gl[73]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                        do {
                          HI(mm[Gl[9]].push(mm[Gl[13]] & Gl[11]), mm[Gl[13]] >>= Gl[10], mm[-Gl[73]] -= Gl[10])
                        } while (mm[-Gl[73]] > Gl[22]);
                        mm[Gl[22]] = -Gl[0]
                      } return mm[Gl[22]] > -Gl[0] && mm[Gl[9]].push((mm[Gl[13]] | mm[Gl[22]] << mm[-Gl[73]]) & Gl[11]), Yl(mm[Gl[9]])
                }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
              }
              return Hm(150) in il && function(...mm) {
                function Hm() {}
                mm[Gl[12]] = Gl[2], HI(mm[-Gl[73]] = function(...mm) {
                  for (HI(mm[Gl[12]] = Gl[1], mm[Gl[1]] = Gl[2], mm[Gl[14]] = Gl[2], mm[Gl[9]] = new Hm(Gl[2]), mm[Gl[31]] = mm[Gl[9]], mm[-Gl[74]] = mm[Gl[2]], mm[Gl[22]] = mm[Gl[0]]); mm[-Gl[74]] !== Gl[65] || mm[Gl[22]] !== Gl[65];) HI(mm[Gl[14]] = (mm[-Gl[74]] ? mm[-Gl[74]].val : Gl[2]) + (mm[Gl[22]] ? mm[Gl[22]].val : Gl[2]) + mm[Gl[1]], mm[Gl[1]] = Math.floor(mm[Gl[14]] / Gl[75]), mm[Gl[31]].next = new Hm(mm[Gl[14]] % Gl[75]), mm[Gl[31]] = mm[Gl[31]].next, mm[-Gl[74]] = mm[-Gl[74]] ? mm[-Gl[74]].next : Gl[65], mm[Gl[22]] = mm[Gl[22]] ? mm[Gl[22]].next : Gl[65]);
                  return mm[Gl[1]] && (mm[Gl[31]].next = new Hm(mm[Gl[1]])), mm[Gl[9]].next
                }, console.log(mm[-Gl[73]]))
              }(), fl = [mm, {}], mI(Hm(151))
            }
          })), Pm
        }
        const Dm = ZR(9, Am),
          Bm = tk[Gl[76]][mm(152)](Gl[9]);
        return Bm[Um(Gl[74]) + Um(154) + "E"](9), tk[Gl[76]].concat([Bm, Dm])
      }, ul = mm => {
        function Hm(...mm) {
          return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = function(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[Gl[0]] = 'bXBI+GR.H<(JD{N4gn}>?civ$P5t7w_Q|"C&OE2p^=lmzUuoT*s[;j:9,Fk]xLf!8YK/qA#@`y)a6~3%0M1SVerWhdZ', mm[Gl[1]] = "" + (mm[Gl[2]] || ""), mm[-Gl[39]] = mm[Gl[1]].length, mm[Gl[9]] = [], mm[Gl[13]] = Gl[2], mm[Gl[15]] = Gl[2], mm[Gl[22]] = -Gl[0]), mm[Gl[10]] = Gl[2]; mm[Gl[10]] < mm[-Gl[39]]; mm[Gl[10]]++)
              if (mm[Gl[38]] = mm[Gl[0]].indexOf(mm[Gl[1]][mm[Gl[10]]]), mm[Gl[38]] !== -Gl[0])
                if (mm[Gl[22]] < Gl[2]) mm[Gl[22]] = mm[Gl[38]];
                else {
                  HI(mm[Gl[22]] += mm[Gl[38]] * Gl[30], mm[Gl[13]] |= mm[Gl[22]] << mm[Gl[15]], mm[Gl[15]] += (mm[Gl[22]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                  do {
                    HI(mm[Gl[9]].push(mm[Gl[13]] & Gl[11]), mm[Gl[13]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                  } while (mm[Gl[15]] > Gl[22]);
                  mm[Gl[22]] = -Gl[0]
                } return mm[Gl[22]] > -Gl[0] && mm[Gl[9]].push((mm[Gl[13]] | mm[Gl[22]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[9]])
          }(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
        }
        const Um = fR(mm);
        if (Um[Hm(155) + Hm(156)]) {
          function dm(...mm) {
            for (HI(mm[Gl[12]] = Gl[0], mm[Gl[28]] = 'E)el6w<F0#VH*+@45v^>C{tX]qz=obkB2!Y8~y|9xAu:r;d$I_/"(iJ,&sj`c}.?S3[amD1W%7GZnfgPhOQKRpTLMUN', mm[Gl[77]] = "" + (mm[Gl[2]] || ""), mm[Gl[37]] = mm[Gl[77]].length, mm[Gl[9]] = [], mm[Gl[31]] = Gl[2], mm[Gl[15]] = Gl[2], mm[-Gl[78]] = -Gl[0]), mm[Gl[10]] = Gl[2]; mm[Gl[10]] < mm[Gl[37]]; mm[Gl[10]]++)
              if (mm[Gl[38]] = mm[Gl[28]].indexOf(mm[Gl[77]][mm[Gl[10]]]), mm[Gl[38]] !== -Gl[0])
                if (mm[-Gl[78]] < Gl[2]) mm[-Gl[78]] = mm[Gl[38]];
                else {
                  HI(mm[-Gl[78]] += mm[Gl[38]] * Gl[30], mm[Gl[31]] |= mm[-Gl[78]] << mm[Gl[15]], mm[Gl[15]] += (mm[-Gl[78]] & Gl[32]) > Gl[33] ? Gl[34] : Gl[35]);
                  do {
                    HI(mm[Gl[9]].push(mm[Gl[31]] & Gl[11]), mm[Gl[31]] >>= Gl[10], mm[Gl[15]] -= Gl[10])
                  } while (mm[Gl[15]] > Gl[22]);
                  mm[-Gl[78]] = -Gl[0]
                } return mm[-Gl[78]] > -Gl[0] && mm[Gl[9]].push((mm[Gl[31]] | mm[-Gl[78]] << mm[Gl[15]]) & Gl[11]), Yl(mm[Gl[9]])
          }

          function xm(...mm) {
            return mm[Gl[12]] = Gl[0], typeof Tl[mm[Gl[2]]] === Gl[16] ? Tl[mm[Gl[2]]] = dm(el[mm[Gl[2]]]) : Tl[mm[Gl[2]]]
          }
          return Hm(157),
            function(mm) {
              var Hm, Um, dm, xm, Am;
              const Dm = null === (Hm = mm.meta) || void 0 === Hm ? void 0 : Hm.formatVersion;
              if (!(0, OR.l)(Dm)) throw new Error(`Unsupported recording format version: ${Dm}`);
              if (!Array.isArray(mm.initialChunks) || !Array.isArray(mm.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const Pm of mm.ticks)
                if (!Array.isArray(Pm.structuralEvents) || !Array.isArray(Pm.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const Bm = {
                ...mm.meta
              };
              return Bm.formatVersion = 9, (0, bH.L)(Bm.variation) && delete Bm.variation, {
                meta: Bm,
                initialChunks: mm.initialChunks.map((mm => {
                  var Hm;
                  return {
                    chunkPos: mm.chunkPos,
                    rle: bl(mm.rle),
                    sharedBlockData: null !== (Hm = ll("sharedBlockData", mm.sharedBlockData)) && void 0 !== Hm ? Hm : []
                  }
                })),
                ticks: mm.ticks.map(zl),
                editState: {
                  cameraKeyframes: null !== (Um = null === (dm = mm.editState) || void 0 === dm ? void 0 : dm.cameraKeyframes) && void 0 !== Um ? Um : [],
                  playbackMark: null !== (xm = null === (Am = mm.editState) || void 0 === Am ? void 0 : Am.playbackMark) && void 0 !== xm ? xm : null
                }
              }
            }(XR(Um[Gl[79]])[xm(158)](Um[xm(Gl[26]) + xm(160)]))
        }
        throw new dl(Um[Gl[79]])
      })
    })();
    var UI = Um(876);
    const dI = {
      description: "Bloxd Replay",
      accept: {
        [vk.g]: vk.e
      }
    };

    function xI() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, UI.e)()
    }

    function AI(mm) {
      return mm instanceof DOMException && "AbortError" === mm.name
    }
    async function DI(mm) {
      if (mm && await async function(mm) {
          const Hm = {
            mode: "readwrite"
          };
          return "granted" === await mm.queryPermission(Hm) || "granted" === await mm.requestPermission(Hm)
        }(mm)) return mm;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, vk.o)(),
          types: [dI]
        })
      } catch (Hm) {
        if (AI(Hm)) return null;
        throw Hm
      }
    }
    async function BI(mm, Hm) {
      const Um = await mm.createWritable();
      await Um.write(new Blob([Hm], {
        type: vk.g
      })), await Um.close()
    }
    var PI = Um(10885);
    let LI = !1;
    async function FI(mm, Hm) {
      var Um, dm;
      const {
        files: xm
      } = Hm, Am = xm.replayKey();
      if (null === Am) return "none";
      if (LI) throw new Error(PI.c.saveBusy.text);
      const Dm = null !== (Um = null === (dm = xm.saveRefusal) || void 0 === dm ? void 0 : dm.call(xm)) && void 0 !== Um ? Um : null;
      if (null !== Dm) throw new Error(Dm);
      if (!Hm.pickerSupported() && !Hm.downloadSupported()) throw new Error(PI.c.appCantSave.text);
      LI = !0;
      try {
        return await async function(mm, Hm, Um) {
          const {
            files: dm
          } = Hm, xm = () => dm.replayKey() === Um, Am = (mm, Hm) => {
            xm() && dm.markSaved(mm, Hm)
          };
          let Dm = null;
          if (Hm.pickerSupported()) {
            try {
              if (Dm = await Hm.chooseFile(mm ? null : dm.fileHandle()), null === Dm) return "Pm"
            } catch (Pm) {
              Hm.onFallback(Pm)
            }
            if (!xm()) throw new Error(PI.c.saveClosed.text)
          }
          const Bm = await dm.encode();
          if (null === Bm) {
            if (null !== Dm) throw new Error(PI.c.saveClosed.text);
            return "none"
          }
          if (null !== Dm) try {
            return await Hm.write(Dm, Bm), Am(Dm), "written"
          } catch (Pm) {
            Hm.onFallback(Pm)
          }
          return Am(null, Hm.download(Bm)), "downloaded"
        }(mm, Hm, Am)
      } finally {
        LI = !1
      }
    }
    var hI = Um(43454),
      bI = Um(10877),
      aI = Um(10911),
      kI = Um(43457);
    const RI = [{
        label: "Linear",
        easing: kI.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: kI.e
      }, {
        label: "Ease Out",
        easing: kI.f
      }, {
        label: "Ease In Out",
        easing: kI.b
      }],
      lI = 200,
      II = 150;

    function NI(mm) {
      const Hm = mm => Number(mm.toFixed(3)).toString();
      return `cubic-bezier(${Hm(mm[0])}, ${Hm(mm[1])}, ${Hm(mm[2])}, ${Hm(mm[3])})`
    }

    function sI(mm, Hm) {
      return {
        cx: 25 + mm * II,
        cy: 25 + (1 - Hm) * II
      }
    }

    function pI(mm, Hm, Um) {
      const dm = mm - Um.left,
        xm = Hm - Um.top;
      return {
        x: Em.d.clamp((dm - 25) / II, 0, 1),
        y: Em.d.clamp(1 - (xm - 25) / II, -1, 2)
      }
    }

    function MI(mm, Hm, Um, dm, xm) {
      return {
        x: (0, kI.t)(mm, Um, xm),
        y: (0, kI.t)(Hm, dm, xm)
      }
    }
    const KI = (0, Am.memo)((function(mm) {
        let {
          value: Hm,
          onChange: Um
        } = mm;
        const dm = (0, Am.useRef)(null),
          xm = (0, Am.useRef)(null),
          [Dm, Bm] = (0, Am.useState)(null),
          Pm = (0, Am.useCallback)((() => {
            const mm = dm.current;
            if (!mm) return;
            const Um = mm.getContext("2d");
            if (!Um) return;
            const xm = window.devicePixelRatio || 1;
            mm.width = lI * xm, mm.height = lI * xm, Um.setTransform(xm, 0, 0, xm, 0, 0), Um.clearRect(0, 0, lI, lI), Um.fillStyle = "rgba(38, 52, 93, 0.85)", Um.fillRect(0, 0, lI, lI), Um.beginPath();
            const Am = sI(0, 0),
              Bm = sI(1, 1);
            Um.moveTo(Am.cx, Am.cy), Um.lineTo(Bm.cx, Bm.cy), Um.strokeStyle = "rgba(164, 164, 164, 0.35)", Um.setLineDash([3, 3]), Um.stroke(), Um.setLineDash([]);
            const [Pm, Lm, Fm, hm] = Hm, bm = sI(Pm, Lm), am = sI(Fm, hm);
            Um.strokeStyle = "rgba(252, 211, 115, 0.55)", Um.lineWidth = 1.5, Um.beginPath(), Um.moveTo(Am.cx, Am.cy), Um.lineTo(bm.cx, bm.cy), Um.moveTo(Bm.cx, Bm.cy), Um.lineTo(am.cx, am.cy), Um.stroke(), Um.strokeStyle = "#fcd373", Um.lineWidth = 2, Um.beginPath();
            for (let Hm = 0; Hm <= 50; Hm++) {
              const mm = MI(Pm, Lm, Fm, hm, Hm / 50),
                dm = sI(mm.x, mm.y);
              0 === Hm ? Um.moveTo(dm.cx, dm.cy) : Um.lineTo(dm.cx, dm.cy)
            }
            Um.stroke();
            const km = (mm, Hm, dm) => {
              Um.beginPath(), Um.arc(mm, Hm, dm ? 6 : 5, 0, 2 * Math.PI), Um.fillStyle = dm ? "#ffb914" : "#fcd373", Um.fill(), Um.strokeStyle = "#1a1f2e", Um.lineWidth = 1.5, Um.stroke()
            };
            km(bm.cx, bm.cy, "p1" === Dm), km(am.cx, am.cy, "p2" === Dm)
          }), [Dm, Hm]);
        (0, Am.useEffect)((() => {
          Pm()
        }), [Pm]);
        const Lm = (0, Am.useCallback)(((mm, Am) => {
            const Dm = dm.current,
              Bm = xm.current;
            if (!Dm || !Bm) return;
            const Pm = Dm.getBoundingClientRect(),
              {
                x: Lm,
                y: Fm
              } = pI(mm, Am, Pm);
            Um("p1" === Bm ? [Lm, Fm, Hm[2], Hm[3]] : [Hm[0], Hm[1], Lm, Fm])
          }), [Um, Hm]),
          Fm = (0, Am.useCallback)((mm => {
            const Um = dm.current;
            if (!Um) return;
            const Am = Um.getBoundingClientRect();
            let {
              x: Dm,
              y: Pm
            } = pI(mm.clientX, mm.clientY, Am);
            Dm = Em.d.clamp(Dm, 0, 1), Pm = Em.d.clamp(Pm, 0, 1);
            const [Fm, hm, bm, am] = Hm.map((mm => Em.d.clamp(mm, 0, 1))), km = Math.hypot(Dm - Fm, Pm - hm), Rm = Math.hypot(Dm - bm, Pm - am), lm = km <= Rm ? "p1" : "p2";
            ("p1" === lm ? km : Rm) > .12 || (xm.current = lm, Bm(lm), Um.setPointerCapture(mm.pointerId), Lm(mm.clientX, mm.clientY))
          }), [Lm, Hm]),
          bm = (0, Am.useCallback)((mm => {
            xm.current && Lm(mm.clientX, mm.clientY)
          }), [Lm]),
          am = (0, Am.useCallback)((mm => {
            xm.current = null, Bm(null), mm.currentTarget.hasPointerCapture(mm.pointerId) && mm.currentTarget.releasePointerCapture(mm.pointerId)
          }), []);
        return (0, hm.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, hm.jsx)("canvas", {
            ref: dm,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: lI,
              height: lI
            },
            onPointerDown: Fm,
            onPointerMove: bm,
            onPointerUp: am,
            onPointerCancel: am
          }), (0, hm.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: NI(Hm)
          })]
        })
      })),
      QI = 12;

    function qI(mm) {
      return {
        left: mm.left + mm.width / 2,
        top: mm.top - 8
      }
    }

    function cI(mm, Hm) {
      const [Um, dm] = (0, Am.useState)(null);
      return (0, Am.useLayoutEffect)((() => {
        const Um = mm.current;
        if (!Um) return;
        const {
          width: xm,
          height: Am
        } = Um.getBoundingClientRect();
        dm(function(mm, Hm, Um) {
          const dm = window.innerWidth,
            xm = window.innerHeight,
            Am = Hm / 2;
          let Dm = mm.left + mm.width / 2;
          Dm = Math.max(QI + Am, Math.min(Dm, dm - QI - Am));
          const Bm = mm.top - 8 - QI,
            Pm = xm - mm.bottom - 8 - QI,
            Lm = Bm < Um && Pm >= Bm;
          let Fm;
          Lm ? (Fm = mm.bottom + 8, Fm + Um > xm - QI && (Fm = xm - QI - Um), Fm = Math.max(QI, Fm)) : (Fm = mm.top - 8, Fm - Um < QI && (Fm = QI + Um));
          return {
            left: Dm,
            top: Fm,
            placeBelow: Lm
          }
        }(Hm, xm, Am))
      }), [Hm, mm]), Um
    }

    function vI(mm, Hm, Um) {
      (0, Am.useEffect)((() => (0, ZF.d)("pointerdown", (dm => {
        var xm, Am;
        const Dm = dm.target;
        Dm instanceof Node && (null !== (xm = mm.current) && void 0 !== xm && xm.contains(Dm) || null !== Um && void 0 !== Um && null !== (Am = Um.current) && void 0 !== Am && Am.contains(Dm) || (0, LU.k)(Dm) || Hm())
      }))), [Um, Hm, mm])
    }

    function XI(mm) {
      let {
        label: Hm,
        value: Um,
        onChange: dm
      } = mm;
      return (0, hm.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, hm.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: Hm
        }), (0, hm.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((mm, Hm) => (0, hm.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, hm.jsx)("span", {
              children: mm
            }), (0, hm.jsx)("input", {
              type: "number",
              step: "any",
              value: Um[Hm],
              onChange: mm => {
                const xm = Number.parseFloat(mm.target.value);
                if (Number.isNaN(xm)) return;
                const Am = [Um[0], Um[1], Um[2]];
                Am[Hm] = xm, dm(Am)
              }
            })]
          }, mm)))
        })]
      })
    }
    const tI = (0, Am.memo)((function(mm) {
        var Hm, Um, dm;
        let {
          keyframe: xm,
          anchor: Dm,
          hasOutgoingSegment: Pm,
          onClose: Lm,
          onApply: Fm,
          onDelete: bm,
          onUseCurrentCamera: am
        } = mm;
        const km = (0, Am.useRef)(null),
          Rm = cI(km, Dm.rect),
          [lm, Im] = (0, Am.useState)((() => [xm.position[0], xm.position[1], xm.position[2]])),
          [Nm, sm] = (0, Am.useState)((() => [xm.direction[0], xm.direction[1], xm.direction[2]])),
          [pm, Mm] = (0, Am.useState)((() => xm.easing));
        (0, Am.useEffect)((() => {
          Im([xm.position[0], xm.position[1], xm.position[2]]), sm([xm.direction[0], xm.direction[1], xm.direction[2]]), Mm(xm.easing)
        }), [xm]), vI(km, Lm);
        const Km = (0, Am.useCallback)((() => {
            Fm({
              Rb: xm.Rb,
              position: lm,
              direction: Nm,
              easing: pm
            }), Lm()
          }), [Nm, pm, xm.Rb, Fm, Lm, lm]),
          Qm = (0, Am.useCallback)((() => {
            bm(xm.Rb), Lm()
          }), [xm.Rb, bm, Lm]),
          qm = (0, Am.useCallback)((() => {
            const mm = am();
            mm && (Im([mm.position[0], mm.position[1], mm.position[2]]), sm([mm.direction[0], mm.direction[1], mm.direction[2]]))
          }), [am]),
          cm = qI(Dm.rect);
        return (0, hm.jsxs)(tx.d, {
          level: 3,
          ref: km,
          className: Bm()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (Hm = null === Rm || void 0 === Rm ? void 0 : Rm.placeBelow) && void 0 !== Hm && Hm,
            Positioned: null !== Rm
          }),
          style: {
            left: `${null!==(Um=null===Rm||void 0===Rm?void 0:Rm.left)&&void 0!==Um?Um:cm.left}px`,
            top: `${null!==(dm=null===Rm||void 0===Rm?void 0:Rm.top)&&void 0!==dm?dm:cm.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: [(0, hm.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, hm.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, hm.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", Dm.Rb]
            })]
          }), (0, hm.jsx)(XI, {
            label: "Position",
            value: lm,
            onChange: Im
          }), (0, hm.jsx)(XI, {
            label: "Direction",
            value: Nm,
            onChange: sm
          }), Pm && (0, hm.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, hm.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, hm.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: RI.map((mm => {
                const Hm = (Um = pm, dm = mm.easing, Um[0] === dm[0] && Um[1] === dm[1] && Um[2] === dm[2] && Um[3] === dm[3]);
                var Um, dm;
                return (0, hm.jsx)(Zx.X, {
                  className: Bm()("ReplayKeyframePopoverPreset", {
                    Active: Hm
                  }),
                  onClick: () => {
                    Mm(mm.easing)
                  },
                  children: mm.label
                }, mm.label)
              }))
            }), (0, hm.jsx)(KI, {
              value: pm,
              onChange: Mm
            })]
          }), (0, hm.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, hm.jsx)(Zx.d, {
              className: "ReplayViewerCompactButton",
              onClick: qm,
              children: "Use current view"
            }), (0, hm.jsx)(Zx.h, {
              className: "ReplayViewerCompactButton",
              onClick: Km,
              children: "Apply"
            }), (0, hm.jsx)(Zx.N, {
              className: "ReplayViewerCompactButton",
              onClick: Qm,
              children: "Delete"
            })]
          })]
        })
      })),
      jI = (0, Am.memo)((function(mm) {
        var Hm, Um, dm;
        let {
          anchor: xm,
          hasPlaybackMark: Dm,
          onClose: Pm,
          onMark: Lm,
          onZoom: Fm,
          onCrop: bm,
          onDeleteKeyframes: am,
          onClearMark: km
        } = mm;
        const Rm = (0, Am.useRef)(null),
          lm = cI(Rm, xm.rect),
          Im = qI(xm.rect),
          Nm = {
            startTick: xm.startTick,
            endTick: xm.endTick
          },
          sm = xm.endTick > xm.startTick;
        return vI(Rm, Pm), (0, hm.jsx)(tx.d, {
          level: 3,
          ref: Rm,
          className: Bm()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (Hm = null === lm || void 0 === lm ? void 0 : lm.placeBelow) && void 0 !== Hm && Hm,
            Positioned: null !== lm
          }),
          style: {
            left: `${null!==(Um=null===lm||void 0===lm?void 0:lm.left)&&void 0!==Um?Um:Im.left}px`,
            top: `${null!==(dm=null===lm||void 0===lm?void 0:lm.top)&&void 0!==dm?dm:Im.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: (0, hm.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, hm.jsx)(Zx.h, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Lm(Nm)
              },
              disabled: !sm,
              children: (0, hm.jsx)("span", {
                children: " Play range "
              })
            }), (0, hm.jsx)(Zx.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Fm(Nm)
              },
              children: (0, hm.jsx)("span", {
                children: " Zoom "
              })
            }), (0, hm.jsx)(Zx.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                bm(Nm)
              },
              disabled: !sm,
              children: (0, hm.jsx)("span", {
                children: " Crop "
              })
            }), (0, hm.jsx)(Zx.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                am(Nm)
              },
              children: (0, hm.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), Dm && (0, hm.jsx)(Zx.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                km()
              },
              children: (0, hm.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var ZI = Um(5755);

    function CI(mm) {
      mm.stopPropagation()
    }

    function nI(mm) {
      let {
        cluster: Hm,
        gb: Um,
        onSeek: dm
      } = mm;
      const [xm] = Hm.markers, Am = Hm.markers.length, Dm = Hm.markers.every((mm => mm.tone === xm.tone));
      return (0, hm.jsx)(WP.d, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, hm.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: Hm.markers.map(((mm, Hm) => (0, hm.jsxs)("div", {
            children: [(0, hm.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, aI.l)(mm.Rb, Um)
            }), " ", mm.label]
          }, Hm)))
        }),
        children: (0, hm.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": Dm ? xm.tone : "neutral",
          style: {
            left: `${Hm.left}%`
          },
          onPointerDown: CI,
          onClick: () => {
            dm(xm.Rb)
          },
          "aria-label": 1 === Am ? xm.label : `${Am} moments, the first: ${xm.label}`,
          children: 1 === Am ? (0, hm.jsx)(Jm.d, {
            name: xm.icon
          }) : Am
        })
      })
    }
    const oI = (0, Am.memo)((function(mm) {
        let {
          moments: Hm,
          viewStart: Um,
          viewEnd: dm,
          gb: xm,
          onSeekMoment: Dm
        } = mm;
        const Bm = (0, Am.useRef)(null),
          [Pm, Lm] = (0, Am.useState)({
            track: 0,
            marker: 0
          });
        (0, Am.useEffect)((() => {
          const mm = Bm.current,
            Hm = () => {
              Lm({
                track: mm.clientWidth,
                marker: parseFloat(getComputedStyle(mm).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Um = new ResizeObserver(Hm);
          Um.observe(mm), window.addEventListener("resize", Hm);
          const dm = window.matchMedia("(pointer: coarse)");
          return dm.addEventListener("change", Hm), () => {
            Um.disconnect(), window.removeEventListener("resize", Hm), dm.removeEventListener("change", Hm)
          }
        }), []);
        const Fm = (0, Am.useMemo)((() => Pm.track > 0 ? function(mm, Hm, Um, dm, xm) {
          const Am = [];
          for (const Dm of mm) {
            const mm = (0, aI.D)(Dm.Rb, Hm, Um),
              Bm = Am[Am.length - 1];
            void 0 !== Bm && (mm - Bm.left) / 100 * dm < xm ? Bm.markers.push(Dm) : Am.push({
              left: mm,
              markers: [Dm]
            })
          }
          return Am.flatMap((mm => {
            const dm = mm.markers.filter((mm => mm.Rb >= Hm)),
              xm = 0 === dm.length ? -1 : (0, aI.D)(dm[0].Rb, Hm, Um);
            return xm >= 0 && xm <= 100 ? [{
              left: xm,
              markers: dm
            }] : []
          }))
        }(Hm.markers, Um, dm, Pm.track, Pm.marker) : []), [Hm.markers, dm, Um, Pm]);
        return (0, hm.jsx)("div", {
          ref: Bm,
          className: "ReplayTimelineMoments",
          children: Fm.map((mm => (0, hm.jsx)(nI, {
            cluster: mm,
            gb: xm,
            onSeek: Dm
          }, mm.markers[0].Rb)))
        })
      })),
      zI = (0, Am.memo)((function(mm) {
        let {
          moments: Hm
        } = mm;
        return null === Hm.followed ? null : (0, hm.jsx)(ZI.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, hm.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: Hm.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: Hm.scope,
          onChange: Hm.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      JI = (0, Am.memo)((function(mm) {
        var Hm, Um;
        let {
          maxTick: dm,
          displayTick: xm,
          gb: Dm,
          cameraKeyframes: Pm,
          playbackMark: Lm,
          moments: Fm,
          onSeek: bm,
          onPause: am,
          onScrubTickChange: km,
          onMoveCameraKeyframe: Rm,
          onUpdateCameraKeyframe: lm,
          onDeleteCameraKeyframe: Im,
          onUseCurrentCamera: Nm,
          onMarkRange: sm,
          onCropRange: pm,
          onDeleteKeyframesInRange: Mm,
          onClearMark: Km,
          zoomLevel: Qm,
          onZoomLevelChange: qm
        } = mm;
        const cm = (0, Am.useRef)(null),
          Xm = (0, Am.useRef)(null),
          tm = (0, Am.useRef)(!1),
          jm = (0, Am.useRef)(!1),
          Zm = (0, Am.useRef)(Qm),
          Cm = (0, Am.useRef)(null),
          nm = (0, Am.useRef)(null),
          om = (0, Am.useRef)(null),
          zm = (0, Am.useRef)(null),
          [Jm, um] = (0, Am.useState)(null),
          [Tm, em] = (0, Am.useState)(xm),
          [Sm, rm] = (0, Am.useState)(null),
          [gm, ym] = (0, Am.useState)(null),
          [Em, Vm] = (0, Am.useState)(null),
          [Wm, Om] = (0, Am.useState)(null),
          fm = (0, Am.useMemo)((() => Pm.map((mm => mm.Rb))), [Pm]),
          Gm = null !== Jm && void 0 !== Jm ? Jm : xm,
          {
            viewStart: wm,
            viewEnd: Ym
          } = (0, Am.useMemo)((() => (0, aI.k)({
            maxTick: dm,
            zoomLevel: Qm,
            centerTick: Tm
          })), [dm, Qm, Tm]);
        (0, Am.useEffect)((() => {
          if (null !== Jm || null !== nm.current || null !== om.current || null !== zm.current) return;
          if (tm.current) return void(tm.current = !1);
          if (jm.current) return void(jm.current = !1);
          const mm = Zm.current !== Qm;
          Zm.current = Qm, mm && em(xm)
        }), [Qm, xm, Jm]);
        const im = (0, Am.useCallback)((mm => {
            let Hm = (0, aI.h)(mm, dm);
            return Lm && (Hm = Math.max(Lm.inTick, Math.min(Hm, Lm.outTick))), Hm
          }), [dm, Lm]),
          mH = (0, Am.useCallback)((mm => {
            var Hm;
            const Um = (0, aI.y)(mm, Dm, Lm, null !== (Hm = null === Fm || void 0 === Fm ? void 0 : Fm.gameMark) && void 0 !== Hm ? Hm : null);
            Um.clearMark && Km(), Um.pastMark ? (am(), bm(Um.Rb, {
              ignorePlaybackMark: !0
            })) : bm(Um.Rb)
          }), [null === Fm || void 0 === Fm ? void 0 : Fm.gameMark, Km, am, bm, Lm, Dm]),
          HH = (0, Am.useCallback)(((mm, Hm) => {
            const Um = im(mm);
            bm(Um), Hm && em(Um)
          }), [im, bm]),
          UH = (0, Am.useCallback)(((mm, Hm) => {
            const Um = im(mm);
            um(Um), km(Um), HH(Um, Hm)
          }), [im, HH, km]),
          dH = (0, Am.useCallback)((() => {
            um((mm => (null !== mm && em(mm), null))), km(null)
          }), [km]),
          xH = (0, Am.useCallback)((() => {
            Vm(null), Om(null)
          }), []),
          AH = (0, Am.useCallback)((mm => {
            const Hm = cm.current;
            if (!Hm) return 0;
            const Um = (0, aI.o)(mm, Hm);
            return (0, aI.h)((0, aI.w)(Um, wm, Ym), dm)
          }), [dm, Ym, wm]),
          DH = (0, Am.useCallback)((mm => {
            const Hm = Xm.current;
            if (!Hm) return 0;
            const Um = (0, aI.o)(mm, Hm);
            return (0, aI.h)((0, aI.w)(Um, 0, dm), dm)
          }), [dm]),
          BH = (0, Am.useMemo)((() => {
            if (!Sm) return [...fm];
            const mm = fm.filter((mm => mm !== Sm.fromTick));
            return mm.push(Sm.previewTick), mm.sort(((mm, Hm) => mm - Hm)), mm
          }), [fm, Sm]),
          PH = (0, Am.useMemo)((() => {
            var mm;
            return gm && null !== (mm = Pm.find((mm => mm.Rb === gm.Rb))) && void 0 !== mm ? mm : null
          }), [Pm, gm]),
          LH = (0, Am.useMemo)((() => !!PH && Pm.some((mm => mm.Rb > PH.Rb))), [Pm, PH]);
        (0, Am.useEffect)((() => {
          gm && !PH && ym(null)
        }), [gm, PH]), (0, Am.useEffect)((() => {
          if (!Wm) return () => {};
          const mm = mm => {
            "Escape" === mm.key && xH()
          };
          return window.addEventListener("keydown", mm), () => {
            window.removeEventListener("keydown", mm)
          }
        }), [xH, Wm]);
        const FH = (0, Am.useCallback)(((mm, Hm) => {
            xH(), am(), bm(mm, {
              ignorePlaybackMark: !0
            }), ym({
              Rb: mm,
              rect: Hm.getBoundingClientRect()
            })
          }), [xH, am, bm]),
          hH = (0, Am.useCallback)(((mm, Hm) => Um => {
            0 === Um.button && (Um.stopPropagation(), ym(null), xH(), am(), Cm.current = {
              fromTick: mm,
              startX: Um.clientX,
              startY: Um.clientY,
              didDrag: !1,
              track: Hm
            }, rm({
              fromTick: mm,
              previewTick: mm,
              track: Hm
            }), Um.currentTarget.setPointerCapture(Um.pointerId))
          }), [xH, am]),
          bH = (0, Am.useCallback)((mm => {
            if (!Sm) return;
            mm.stopPropagation();
            const Hm = Cm.current;
            if (Hm && !Hm.didDrag) {
              const Um = mm.clientX - Hm.startX,
                dm = mm.clientY - Hm.startY;
              Math.hypot(Um, dm) > aI.b && (Hm.didDrag = !0, (0, cH.s)())
            }
            const Um = "detail" === Sm.track ? AH(mm.clientX) : DH(mm.clientX);
            Um !== Sm.previewTick && rm({
              ...Sm,
              previewTick: Um
            })
          }), [Sm, AH, DH]),
          aH = (0, Am.useCallback)((mm => {
            if (!Sm) return;
            mm.stopPropagation();
            const Hm = Cm.current,
              Um = "detail" === Sm.track ? AH(mm.clientX) : DH(mm.clientX);
            Hm && !Hm.didDrag ? FH(Hm.fromTick, mm.currentTarget) : Um !== Sm.fromTick && Rm(Sm.fromTick, Um), rm(null), Cm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId)
          }), [Sm, Rm, FH, AH, DH]),
          kH = (0, Am.useCallback)((mm => {
            if (0 !== mm.button) return;
            ym(null), am();
            const Hm = AH(mm.clientX);
            nm.current = {
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startY: mm.clientY,
              startTick: Hm,
              currentTick: Hm,
              didSelect: !1
            }, Vm(null), Om(null), mm.currentTarget.setPointerCapture(mm.pointerId)
          }), [am, AH]),
          RH = (0, Am.useCallback)((mm => {
            const Hm = nm.current;
            if (!Hm || Hm.pointerId !== mm.pointerId) return;
            const Um = AH(mm.clientX);
            if (Hm.currentTick = Um, !Hm.didSelect) {
              const Um = mm.clientX - Hm.startX,
                dm = mm.clientY - Hm.startY;
              if (Math.hypot(Um, dm) <= aI.b) return;
              Hm.didSelect = !0
            }
            const dm = Math.min(Hm.startTick, Um),
              xm = Math.max(Hm.startTick, Um);
            Vm({
              startTick: dm,
              endTick: xm
            })
          }), [AH]),
          lH = (0, Am.useCallback)((mm => {
            const Hm = nm.current;
            if (!Hm || Hm.pointerId !== mm.pointerId) return;
            if (nm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), !Hm.didSelect) return xH(), void HH(Hm.startTick, !0);
            const Um = AH(mm.clientX),
              dm = Math.min(Hm.startTick, Um),
              xm = Math.max(Hm.startTick, Um),
              Am = {
                startTick: dm,
                endTick: xm
              };
            Vm(Am);
            const Dm = cm.current;
            if (!Dm) return;
            const Bm = Dm.getBoundingClientRect(),
              Pm = (0, aI.D)(dm, wm, Ym) / 100,
              Lm = (0, aI.D)(xm, wm, Ym) / 100,
              Fm = Bm.left + Pm * Bm.width,
              hm = Bm.left + Lm * Bm.width;
            Om({
              ...Am,
              rect: new DOMRect(Fm, Bm.top, Math.max(hm - Fm, 1), Bm.height)
            })
          }), [xH, HH, AH, Ym, wm]),
          IH = (0, Am.useCallback)((mm => Hm => {
            if (0 !== Hm.button) return;
            Hm.stopPropagation(), ym(null), xH(), am(), om.current = {
              pointerId: Hm.pointerId,
              track: mm
            }, Hm.currentTarget.setPointerCapture(Hm.pointerId);
            const Um = "detail" === mm ? AH(Hm.clientX) : DH(Hm.clientX);
            UH(Um, !1)
          }), [xH, am, UH, AH, DH]),
          NH = (0, Am.useCallback)((mm => {
            const Hm = om.current;
            if (!Hm || Hm.pointerId !== mm.pointerId) return;
            mm.stopPropagation();
            const Um = "detail" === Hm.track ? AH(mm.clientX) : DH(mm.clientX);
            UH(Um, !1)
          }), [UH, AH, DH]),
          sH = (0, Am.useCallback)((mm => {
            const Hm = om.current;
            Hm && Hm.pointerId === mm.pointerId && (mm.stopPropagation(), om.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), dH())
          }), [dH]),
          pH = (0, Am.useCallback)((mm => {
            0 === mm.button && (xH(), am(), zm.current = {
              pointerId: mm.pointerId
            }, mm.currentTarget.setPointerCapture(mm.pointerId), UH(DH(mm.clientX), !0))
          }), [xH, am, UH, DH]),
          MH = (0, Am.useCallback)((mm => {
            const Hm = zm.current;
            Hm && Hm.pointerId === mm.pointerId && UH(DH(mm.clientX), !0)
          }), [UH, DH]),
          KH = (0, Am.useCallback)((mm => {
            const Hm = zm.current;
            Hm && Hm.pointerId === mm.pointerId && (zm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId), dH())
          }), [dH]),
          QH = (0, Am.useCallback)((mm => {
            const Hm = Math.max(1, mm.endTick - mm.startTick + 1),
              Um = dm + 1,
              xm = Um / Hm,
              Am = Math.max(1, Math.ceil(Um / xm)),
              Dm = mm.startTick + Math.floor((Am - 1) / 2);
            jm.current = !0, Zm.current = xm, em((0, aI.h)(Dm, dm)), qm(xm), xH()
          }), [xH, dm, qm]),
          qH = (0, Am.useCallback)((mm => {
            sm(mm), xH()
          }), [xH, sm]),
          vH = (0, Am.useCallback)((mm => {
            pm(mm), xH()
          }), [xH, pm]),
          XH = (0, Am.useCallback)((mm => {
            Mm(mm), xH()
          }), [xH, Mm]),
          tH = (0, Am.useCallback)((() => {
            Km(), xH()
          }), [xH, Km]);
        (0, Am.useEffect)((() => {
          const mm = cm.current;
          if (!mm) return () => {};
          const Hm = Hm => {
            Hm.preventDefault();
            const Um = (0, aI.o)(Hm.clientX, mm),
              xm = (0, aI.h)((0, aI.w)(Um, wm, Ym), dm),
              Am = Hm.deltaY < 0 ? "in" : "out",
              Dm = (0, aI.z)(Qm, Am);
            Dm !== Qm && (tm.current = !0, em(xm), qm(Dm))
          };
          return mm.addEventListener("wheel", Hm, {
            passive: !1
          }), () => {
            mm.removeEventListener("wheel", Hm)
          }
        }), [dm, qm, Ym, wm, Qm]);
        const jH = (0, aI.D)(Gm, wm, Ym),
          ZH = (0, aI.v)(Gm, dm),
          CH = (0, aI.v)(wm, dm),
          nH = dm > 0 ? (0, aI.v)(Ym, dm) : 100,
          oH = null !== Lm,
          zH = null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.inTick) && void 0 !== Hm ? Hm : 0,
          JH = null !== (Um = null === Lm || void 0 === Lm ? void 0 : Lm.outTick) && void 0 !== Um ? Um : dm,
          uH = (0, aI.v)(zH, dm),
          TH = Math.max((0, aI.v)(JH, dm) - uH, 0),
          eH = (0, aI.D)(Math.max(zH, wm), wm, Ym),
          SH = (0, aI.D)(Math.min(JH, Ym), wm, Ym),
          rH = Math.max(SH - eH, 0),
          gH = oH && JH >= wm && zH <= Ym,
          yH = (0, aI.D)(zH, wm, Ym),
          EH = (0, aI.D)(JH, wm, Ym),
          VH = oH && zH >= wm && zH <= Ym,
          WH = oH && JH >= wm && JH <= Ym,
          OH = (0, aI.v)(zH, dm),
          fH = (0, aI.v)(JH, dm),
          GH = null !== Em && void 0 !== Em ? Em : Wm ? {
            startTick: Wm.startTick,
            endTick: Wm.endTick
          } : null,
          wH = GH ? (0, aI.D)(Math.max(GH.startTick, wm), wm, Ym) : 0,
          YH = GH ? (0, aI.D)(Math.min(GH.endTick, Ym), wm, Ym) : 0,
          iH = Math.max(YH - wH, 0),
          mU = null !== GH && GH.endTick >= wm && GH.startTick <= Ym,
          HU = (0, Am.useMemo)((() => (0, aI.s)(0, dm, Dm)), [dm, Dm]),
          UU = (0, Am.useMemo)((() => (0, aI.s)(wm, Ym, Dm)), [wm, Ym, Dm]),
          dU = (0, Am.useMemo)((() => BH.filter((mm => mm >= wm && mm <= Ym))), [BH, Ym, wm]),
          xU = (0, Am.useCallback)(((mm, Hm, Um) => {
            const xm = "detail" === Hm ? (0, aI.D)(mm, wm, Ym) : (0, aI.v)(mm, dm),
              Am = null !== Sm && Um === Sm.fromTick,
              Dm = null !== gm && gm.Rb === Um;
            return (0, hm.jsx)("button", {
              type: "button",
              className: Bm()("ReplayTimelineCameraKeyframeMarker", "detail" === Hm ? "Detail" : "Overview", {
                Dragging: Am,
                Selected: Dm
              }),
              style: {
                left: `${xm}%`
              },
              onPointerDown: hH(Um, Hm),
              onPointerMove: bH,
              onPointerUp: aH,
              onPointerCancel: aH,
              "aria-label": `Camera keyframe at tick ${Um}`
            }, `cam-${Hm}-${Um}`)
          }), [hH, gm, aH, Sm, dm, bH, Ym, wm]),
          AU = (0, Am.useCallback)((mm => Sm && mm === Sm.previewTick ? Sm.fromTick : mm), [Sm]);
        return dm <= 0 ? null : (0, hm.jsxs)("div", {
          className: "ReplayTimeline",
          children: [gm && PH && (0, DP.createPortal)((0, hm.jsx)(tI, {
            keyframe: PH,
            anchor: gm,
            hasOutgoingSegment: LH,
            onClose: () => {
              ym(null)
            },
            onApply: lm,
            onDelete: Im,
            onUseCurrentCamera: Nm
          }), (0, kP.e)()), Wm && (0, DP.createPortal)((0, hm.jsx)(jI, {
            anchor: Wm,
            hasPlaybackMark: oH,
            onClose: xH,
            onMark: qH,
            onZoom: QH,
            onCrop: vH,
            onDeleteKeyframes: XH,
            onClearMark: tH
          }), (0, kP.e)()), (0, hm.jsxs)("div", {
            className: Bm()("ReplayTimelineOverviewSection", {
              Hidden: Qm <= 1
            }),
            children: [(0, hm.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, hm.jsxs)("div", {
              ref: Xm,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: pH,
              onPointerMove: MH,
              onPointerUp: KH,
              onPointerCancel: KH,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": dm,
              "aria-valuenow": Gm,
              tabIndex: 0,
              children: [HU.map((mm => {
                const Hm = (0, aI.v)(mm, dm);
                return (0, hm.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${Hm}%`
                  }
                }, mm)
              })), oH && (0, hm.jsxs)(hm.Fragment, {
                children: [(0, hm.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${uH}%`,
                    width: `${TH}%`
                  }
                }), (0, hm.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${OH}%`
                  },
                  "aria-hidden": !0
                }), (0, hm.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${fH}%`
                  },
                  "aria-hidden": !0
                })]
              }), BH.map((mm => xU(mm, "overview", AU(mm)))), (0, hm.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${CH}%`,
                  width: `${Math.max(nH-CH,.5)}%`
                }
              }), (0, hm.jsx)("button", {
                type: "button",
                className: Bm()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Jm
                }),
                "data-click-sound": "off",
                style: {
                  left: `${ZH}%`
                },
                onPointerDown: IH("overview"),
                onPointerMove: NH,
                onPointerUp: sH,
                onPointerCancel: sH,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, hm.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, hm.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, hm.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Fm && (0, hm.jsx)(zI, {
                moments: Fm
              }), (0, hm.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, aI.l)(wm, Dm), " \u2013 ", (0, aI.l)(Ym, Dm), Qm > 1 && (0, hm.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, aI.m)(Qm)
                })]
              })]
            }), (0, hm.jsxs)("div", {
              ref: cm,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: kH,
              onPointerMove: RH,
              onPointerUp: lH,
              onPointerCancel: lH,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": wm,
              "aria-valuemax": Ym,
              "aria-valuenow": Gm,
              tabIndex: 0,
              children: [UU.map((mm => {
                const Hm = (0, aI.D)(mm, wm, Ym);
                return (0, hm.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${Hm}%`
                  }
                }, mm)
              })), gH && (0, hm.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${eH}%`,
                  width: `${rH}%`
                }
              }), VH && (0, hm.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${yH}%`
                },
                "aria-label": `Play range start at tick ${zH}`
              }), WH && (0, hm.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${EH}%`
                },
                "aria-label": `Play range end at tick ${JH}`
              }), mU && GH && (0, hm.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${wH}%`,
                  width: `${iH}%`
                }
              }), Fm && (0, hm.jsx)(oI, {
                moments: Fm,
                viewStart: wm,
                viewEnd: Ym,
                gb: Dm,
                onSeekMoment: mH
              }), dU.map((mm => xU(mm, "detail", AU(mm)))), (0, hm.jsx)("button", {
                type: "button",
                className: Bm()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Jm
                }),
                "data-click-sound": "off",
                style: {
                  left: `${jH}%`
                },
                onPointerDown: IH("detail"),
                onPointerMove: NH,
                onPointerUp: sH,
                onPointerCancel: sH,
                "aria-label": "Scrub playhead"
              })]
            }), (0, hm.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, hm.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var uI = Um(10896);
    const TI = (0, Am.memo)((function(mm) {
      let {
        enabled: Hm
      } = mm;
      const Um = (0, Am.useRef)(!1),
        dm = (0, Am.useRef)(null),
        [xm, Dm] = (0, Am.useState)(!1),
        Pm = (0, Am.useCallback)((mm => {
          Hm && 0 === mm.button && (Um.current = !0, Dm(!0), dm.current = {
            x: mm.clientX,
            y: mm.clientY
          }, mm.currentTarget.setPointerCapture(mm.pointerId))
        }), [Hm]),
        Lm = (0, Am.useCallback)((mm => {
          if (!Hm || !Um.current || !dm.current) return;
          const xm = mm.clientX - dm.current.x,
            Am = mm.clientY - dm.current.y;
          dm.current = {
            x: mm.clientX,
            y: mm.clientY
          }, km.gameBridge.send("dragReplayCamera", {
            dx: xm,
            dy: Am
          })
        }), [Hm]),
        Fm = (0, Am.useCallback)((mm => {
          Um.current && (Um.current = !1, Dm(!1), dm.current = null, mm.currentTarget.releasePointerCapture(mm.pointerId))
        }), []);
      return Hm ? (0, hm.jsx)("div", {
        className: Bm()("ReplayViewerCameraDragSurface", {
          Dragging: xm
        }),
        onPointerDown: Pm,
        onPointerMove: Lm,
        onPointerUp: Fm,
        onPointerCancel: Fm,
        "aria-hidden": !0
      }) : null
    }));
    var eI = Um(7226),
      SI = Um(7218),
      rI = Um(7428);
    const gI = (0, Am.memo)((function(mm) {
        var Hm, Um, dm;
        let {
          anchorRect: xm,
          anchorRef: Dm,
          onClose: Pm
        } = mm;
        const Fm = (0, Am.useRef)(null),
          bm = cI(Fm, xm),
          [am, km] = (0, Am.useState)(SI.e),
          Rm = (0, Am.useMemo)((() => Object.values(am).every((mm => mm))), [am]);
        (0, Lm.e)("replayViewer|uiVisibilityChanged", (() => {
          km((0, SI.e)())
        })), vI(Fm, Pm, Dm);
        const lm = (0, Am.useCallback)(((mm, Hm) => {
            (0, SI.m)(mm, Hm), km((0, SI.e)())
          }), []),
          Im = (0, Am.useCallback)((mm => {
            for (const {
                group: Hm
              }
              of eI.g)(0, SI.m)(Hm, mm);
            km((0, SI.e)())
          }), []),
          Nm = qI(xm);
        return (0, DP.createPortal)((0, hm.jsxs)(tx.d, {
          level: 3,
          ref: Fm,
          className: Bm()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (Hm = null === bm || void 0 === bm ? void 0 : bm.placeBelow) && void 0 !== Hm && Hm,
            Positioned: null !== bm
          }),
          style: {
            left: `${null!==(Um=null===bm||void 0===bm?void 0:bm.left)&&void 0!==Um?Um:Nm.left}px`,
            top: `${null!==(dm=null===bm||void 0===bm?void 0:bm.top)&&void 0!==dm?dm:Nm.top}px`
          },
          onPointerDown: mm => {
            mm.stopPropagation()
          },
          children: [(0, hm.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, hm.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, hm.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, hm.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, hm.jsx)(rI.b, {
                checked: Rm,
                onChange: mm => {
                  Im(mm.target.checked)
                }
              }), (0, hm.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), eI.g.map((mm => {
              let {
                group: Hm,
                label: Um
              } = mm;
              return (0, hm.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, hm.jsx)(rI.b, {
                  checked: am[Hm],
                  onChange: mm => {
                    lm(Hm, mm.target.checked)
                  }
                }), (0, hm.jsx)("span", {
                  children: Um
                })]
              }, Hm)
            }))]
          })]
        }), (0, kP.e)())
      })),
      yI = (0, Am.memo)((function(mm) {
        let {
          disabled: Hm
        } = mm;
        const Um = (0, Am.useRef)(null),
          [dm, xm] = (0, Am.useState)(!1),
          [Dm, Bm] = (0, Am.useState)(null),
          Pm = (0, Am.useCallback)((() => {
            Um.current && (Bm(Um.current.getBoundingClientRect()), xm((mm => !mm)))
          }), []),
          Lm = (0, Am.useCallback)((() => {
            xm(!1)
          }), []);
        return (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)("div", {
            ref: Um,
            children: (0, hm.jsx)(Zx.d, {
              className: "ReplayViewerActionButton",
              onClick: Pm,
              disabled: Hm,
              children: (0, hm.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), dm && Dm && (0, hm.jsx)(gI, {
            anchorRect: Dm,
            anchorRef: Um,
            onClose: Lm
          })]
        })
      })),
      EI = ["freeCamUp", "freeCamDown"];

    function VI(mm, Hm) {
      km.gameBridge.send("holdReplayFreecamVertical", {
        action: mm,
        held: Hm
      })
    }
    const WI = (0, Am.memo)((function() {
      (0, Am.useEffect)((() => () => {
        ! function() {
          km.gameBridge.send("moveReplayFreecam", null);
          for (const mm of EI) VI(mm, !1)
        }()
      }), []);
      const mm = (0, Am.useCallback)((mm => {
          km.gameBridge.send("moveReplayFreecam", mm)
        }), []),
        Hm = (0, Am.useCallback)((mm => ({
          onTouchStart: Hm => {
            Hm.preventDefault(), Hm.stopPropagation(), VI(mm, !0)
          },
          onTouchEnd: Hm => {
            Hm.preventDefault(), Hm.stopPropagation(), VI(mm, !1)
          },
          onTouchCancel: Hm => {
            Hm.preventDefault(), Hm.stopPropagation(), VI(mm, !1)
          }
        })), []);
      return (0, hm.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, hm.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, hm.jsx)(pd, {
            onMove: mm,
            mode: "pinned"
          })
        }), (0, hm.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, hm.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...Hm("freeCamUp"),
            children: (0, hm.jsx)(Jm.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, hm.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...Hm("freeCamDown"),
            children: (0, hm.jsx)(Jm.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var OI = Um(6691),
      fI = Um(40261),
      GI = Um(10872),
      wI = Um(10916),
      YI = Um(10930);
    const iI = [],
      mN = (0, Am.memo)((function() {
        const mm = (0, ZH.i)(),
          {
            gameState: Hm
          } = (0, sm.l)(["gameState"]),
          Um = "inGame" === Hm;
        return (0, Om.b)("replayViewerRequested", (mm => {
          (0, ZH.h)("toggle" === mm ? !(0, ZH.f)() : "open" === mm)
        })), (0, Am.useEffect)((() => {
          if (!Um) return;
          const mm = (0, bI.q)();
          (0, hI.f)().then((Hm => null !== Hm ? (0, GI.d)(Hm) : null === mm ? void 0 : (0, GI.h)(mm.key, mm.start))).catch((mm => {
            (0, ZH.h)(!0), (0, fI.i)(mm)
          }))
        }), [Um]), mm ? (0, hm.jsx)(HN, {}) : null
      })),
      HN = (0, Am.memo)((function() {
        var mm, Hm, Um, dm, xm, Dm, Pm, Lm, Fm, bm, am, Rm, lm, Im;
        const Nm = Am.useRef(null),
          [pm, Mm] = (0, Am.useState)(1),
          [Qm, qm] = (0, Am.useState)(null),
          [cm, Xm] = (0, Am.useState)(!1),
          {
            isTouchScreen: tm
          } = (0, sm.l)(["isTouchScreen"]),
          jm = (0, Om.h)("replay"),
          Zm = (0, Om.h)("replayEdits"),
          Cm = null !== jm,
          nm = null !== (mm = null === jm || void 0 === jm ? void 0 : jm.Rb) && void 0 !== mm ? mm : 0,
          om = null !== (Hm = null === jm || void 0 === jm ? void 0 : jm.totalTicks) && void 0 !== Hm ? Hm : 0,
          zm = Math.max(0, om - 1),
          um = null !== (Um = null === jm || void 0 === jm ? void 0 : jm.playing) && void 0 !== Um && Um,
          Tm = null !== (dm = null === jm || void 0 === jm ? void 0 : jm.speed) && void 0 !== dm ? dm : 1,
          em = null !== (xm = null === jm || void 0 === jm ? void 0 : jm.gb) && void 0 !== xm ? xm : 20,
          Sm = null !== Qm && void 0 !== Qm ? Qm : nm,
          rm = null !== (Dm = null === jm || void 0 === jm ? void 0 : jm.freecam) && void 0 !== Dm && Dm,
          gm = null !== (Pm = null === jm || void 0 === jm ? void 0 : jm.cameraMode) && void 0 !== Pm ? Pm : "recording",
          ym = null !== (Lm = null === Zm || void 0 === Zm ? void 0 : Zm.cameraKeyframes) && void 0 !== Lm ? Lm : iI,
          Em = null !== (Fm = null === Zm || void 0 === Zm ? void 0 : Zm.playbackMark) && void 0 !== Fm ? Fm : null,
          Vm = (0, uI.f)(null !== (bm = null === jm || void 0 === jm ? void 0 : jm.id) && void 0 !== bm ? bm : null, Em),
          Wm = Cm && (0, uI.c)() && (0, aI.u)(Em, null !== (am = null === Vm || void 0 === Vm ? void 0 : Vm.gameMark) && void 0 !== am ? am : null),
          {
            t: fm
          } = (0, Km.I)(),
          Gm = null !== (Rm = null === Zm || void 0 === Zm ? void 0 : Zm.fileName) && void 0 !== Rm ? Rm : null,
          wm = null !== (lm = null === Zm || void 0 === Zm ? void 0 : Zm.unsavedChanges) && void 0 !== lm && lm,
          Ym = null !== (Im = null === Zm || void 0 === Zm ? void 0 : Zm.suggestSaveAs) && void 0 !== Im && Im,
          im = (0, Om.h)("replayVideoExporting"),
          mH = !im && Cm && ("freecam" === gm || ("recording" === gm || "keyframe" === gm) && !um),
          HH = tm && Cm && "freecam" === gm && !im && !cm;
        (0, AU.c)(!0, !0, "ReplayViewerOverlay"), (0, Am.useEffect)((() => {
          km.gameBridge.send("syncReplayCameraMode", null)
        }), [rm]);
        const UH = (0, Am.useCallback)(((mm, Hm) => {
            km.gameBridge.send("seekReplay", {
              Rb: mm,
              ignorePlaybackMark: null === Hm || void 0 === Hm ? void 0 : Hm.ignorePlaybackMark
            })
          }), []),
          dH = (0, Am.useCallback)((() => {
            km.gameBridge.send("setReplayPlaying", !1)
          }), []),
          xH = (0, Am.useCallback)(((mm, Hm) => {
            km.gameBridge.send("moveReplayCameraKeyframe", {
              from: mm,
              to: Hm
            })
          }), []),
          AH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("setReplayCameraKeyframe", mm)
          }), []),
          DH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("deleteReplayCameraKeyframes", {
              start: mm,
              end: mm
            })
          }), []),
          BH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("deleteReplayCameraKeyframes", {
              start: mm.startTick,
              end: mm.endTick
            })
          }), []),
          PH = (0, Am.useCallback)((() => km.gameBridge.lookup("replayCamera", null)), []),
          LH = (0, Am.useCallback)((mm => {
            qm(mm)
          }), []),
          FH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("setReplayPlaybackMark", {
              inTick: mm.startTick,
              outTick: mm.endTick
            })
          }), []),
          hH = (0, Am.useCallback)((() => {
            km.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          bH = (0, Am.useCallback)((mm => {
            const Hm = km.gameBridge.latest("replay");
            if (null === Hm || mm.endTick <= mm.startTick) return;
            const Um = mm.startTick,
              dm = mm.endTick;
            ud.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((mm => {
              var xm;
              if (!0 !== mm) return;
              if ((null === (xm = km.gameBridge.latest("replay")) || void 0 === xm ? void 0 : xm.id) !== Hm.id) return;
              km.gameBridge.send("cropReplay", {
                start: Um,
                end: dm
              }) && ((0, uI.d)(Hm.id, Um, dm), qm(null), Mm(1))
            }))
          }), []),
          aH = (0, Am.useCallback)(((mm, Hm) => {
            Mm(1), qm(null), (0, uI.e)(mm, Hm).catch(fI.i)
          }), []),
          kH = (0, Am.useCallback)(((mm, Hm) => {
            (0, wI.c)().then((Um => {
              Um && aH(mm, Hm)
            }))
          }), [aH]),
          RH = (0, Am.useCallback)((mm => {
            var Hm;
            const Um = null === (Hm = mm.target.files) || void 0 === Hm ? void 0 : Hm[0];
            if (mm.target.value = "", !Um) return;
            const dm = new FileReader;
            dm.onload = () => {
              kH(new Uint8Array(dm.result), {
                fileName: Um.name
              })
            }, dm.onerror = () => {
              (0, fI.i)(dm.error)
            }, dm.readAsArrayBuffer(Um)
          }), [kH]),
          lH = (0, Am.useCallback)((() => {
            const mm = () => {
              null !== Nm.current && (0, OI.g)(Nm.current)
            };
            xI() ? async function() {
              try {
                const [mm] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [dI]
                }), Hm = await mm.getFile();
                return {
                  handle: mm,
                  bytes: new Uint8Array(await Hm.arrayBuffer())
                }
              } catch (mm) {
                if (AI(mm)) return null;
                throw mm
              }
            }().then((mm => {
              mm && kH(mm.bytes, {
                fileHandle: mm.handle
              })
            })).catch((Hm => {
              console.error(Hm), ud.NotificationProvider.showPromptPopup({
                title: fI.e,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((Hm => {
                !0 === Hm && mm()
              }))
            })): mm()
          }), [kH]),
          IH = (0, Am.useCallback)((async function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let Hm;
            try {
              Hm = await FI(mm, {
                files: (0, qk.b)(),
                pickerSupported: xI,
                chooseFile: DI,
                write: BI,
                downloadSupported: vk.i,
                download: vk.k,
                onFallback: console.error
              })
            } catch (Um) {
              return void(0, fI.j)("Failed to save recording", Um)
            }
            "written" !== Hm && "downloaded" !== Hm || (() => {
              const mm = ud.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                mm.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          NH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("replayAction", mm)
          }), []),
          sH = (0, Am.useCallback)((mm => {
            Mm((Hm => (0, aI.z)(Hm, mm)))
          }), []),
          pH = (0, Am.useCallback)((mm => {
            if (!km.gameBridge.latest("replayVideoExporting")) switch (mm) {
              case "replayLoad":
                lH();
                break;
              case "replaySave":
                IH(!1);
                break;
              case "replaySaveAs":
                IH(!0);
                break;
              case "replayTimelineZoomIn":
                sH("in");
                break;
              case "replayTimelineZoomOut":
                sH("out")
            }
          }), [lH, IH, sH]);
        (0, Om.b)("replayUiActionRequested", pH);
        const MH = (0, Am.useCallback)((mm => {
            km.gameBridge.send("setReplayCameraMode", mm)
          }), []),
          KH = Cm ? Zx.d : Zx.h,
          QH = wm && !Ym ? Zx.h : Zx.d,
          qH = wm && Ym ? Zx.h : Zx.d;
        return (0, hm.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, hm.jsx)(TI, {
            enabled: mH
          }), HH && (0, hm.jsx)(WI, {}), (0, hm.jsx)("input", {
            ref: Nm,
            type: "file",
            accept: vk.e,
            className: "ReplayViewerFileInput",
            onChange: RH
          }), (0, hm.jsxs)("div", {
            className: Bm()("ReplayViewerBar", {
              Collapsed: cm
            }),
            children: [Wm && (0, hm.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, hm.jsx)(Jm.d, {
                name: "trophy"
              }), " ", fm("matchHistory:potgWatching")]
            }), (0, hm.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                cm ? Xm(!1) : Cm ? Xm(!0) : (0, ZH.b)()
              },
              "aria-expanded": !cm,
              "aria-label": cm ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, hm.jsx)(Jm.d, {
                name: cm ? "angle-up" : "angle-down"
              })
            }), !cm && (0, hm.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [Cm && om > 0 && (0, hm.jsx)(JI, {
                maxTick: zm,
                displayTick: Sm,
                gb: em,
                cameraKeyframes: ym,
                playbackMark: Em,
                moments: Vm,
                onSeek: UH,
                onPause: dH,
                onScrubTickChange: LH,
                onMoveCameraKeyframe: xH,
                onUpdateCameraKeyframe: AH,
                onDeleteCameraKeyframe: DH,
                onUseCurrentCamera: PH,
                onMarkRange: FH,
                onCropRange: bH,
                onDeleteKeyframesInRange: BH,
                onClearMark: hH,
                zoomLevel: pm,
                onZoomLevelChange: Mm
              }, zm), (0, hm.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, hm.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, hm.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [Cm && (0, hm.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Gm && void 0 !== Gm ? Gm : "Unsaved recording", wm ? " *" : ""]
                    }), (0, hm.jsxs)(KH, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pH("replayLoad")
                      },
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, hm.jsxs)(Zx.d, {
                      className: "ReplayViewerActionButton",
                      onClick: ZH.b,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, hm.jsxs)(QH, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pH("replaySave")
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, hm.jsxs)(Zx.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        km.gameBridge.send("leaveGame", {
                          reloadPath: (0, YI.i)()
                        })
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, hm.jsxs)(qH, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        pH("replaySaveAs")
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, hm.jsxs)(Zx.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        km.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !Cm || 0 === om || im,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, hm.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, hm.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, hm.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, hm.jsx)(ga.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, hm.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, hm.jsx)(WP.d, {
                        tooltipInner: (0, hm.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, hm.jsxs)(Zx.X, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === gm,
                          onClick: () => {
                            MH("recording")
                          },
                          disabled: !Cm,
                          children: ["Recorded ", (0, hm.jsx)(Jm.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, hm.jsx)(WP.d, {
                        tooltipInner: (0, hm.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, hm.jsxs)(Zx.X, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === gm,
                          onClick: () => {
                            MH("freecam")
                          },
                          disabled: !Cm,
                          children: ["Free ", (0, hm.jsx)(Jm.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, hm.jsx)(WP.d, {
                        tooltipInner: (0, hm.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, hm.jsxs)(Zx.X, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === gm,
                          onClick: () => {
                            MH("keyframe")
                          },
                          disabled: !Cm,
                          children: ["Preview ", (0, hm.jsx)(Jm.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, hm.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, hm.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, hm.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, hm.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, aI.l)(Sm, em)
                      }), (0, hm.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, hm.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, aI.l)(zm, em)
                      })]
                    }), (0, hm.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Sm, " / ", zm]
                    })]
                  }), (0, hm.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, hm.jsxs)(Zx.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        NH("replaySkipBack")
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsxs)("span", {
                        children: [" ", (0, hm.jsx)(Jm.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, hm.jsx)(ga.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, hm.jsxs)(Zx.h, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        km.gameBridge.send("setReplayPlaying", !um)
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsxs)("span", {
                        children: [" ", um ? (0, hm.jsx)(Jm.d, {
                          name: "pause"
                        }) : (0, hm.jsx)(Jm.d, {
                          name: "play"
                        }), " "]
                      }), (0, hm.jsx)(ga.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, hm.jsxs)(Zx.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        NH("replaySkipForward")
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsxs)("span", {
                        children: [" ", (0, hm.jsx)(Jm.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, hm.jsx)(ga.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, hm.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, hm.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, hm.jsxs)(Zx.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        NH("replayRecordKeyframe")
                      },
                      disabled: !Cm,
                      children: [(0, hm.jsx)(ga.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, hm.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, hm.jsx)(yI, {
                      disabled: !Cm
                    }), Em && (0, hm.jsx)(Zx.X, {
                      className: "ReplayViewerActionButton",
                      onClick: hH,
                      disabled: !Cm,
                      children: (0, hm.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, hm.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, hm.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, hm.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, hm.jsx)(Zx.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          NH("replaySpeedDown")
                        },
                        disabled: !Cm || (0, ck.i)(Tm),
                        children: (0, hm.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, hm.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Tm, "\xd7"]
                      }), (0, hm.jsx)(Zx.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          NH("replaySpeedUp")
                        },
                        disabled: !Cm || (0, ck.e)(Tm),
                        children: (0, hm.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, hm.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, hm.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, hm.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, hm.jsxs)(Zx.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          pH("replayTimelineZoomOut")
                        },
                        disabled: !Cm || pm <= aI.e[0],
                        children: [(0, hm.jsx)("span", {
                          children: " \u2212 "
                        }), (0, hm.jsx)(ga.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, hm.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, aI.m)(pm)
                      }), (0, hm.jsxs)(Zx.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          pH("replayTimelineZoomIn")
                        },
                        disabled: !Cm || pm >= aI.e[aI.e.length - 1],
                        children: [(0, hm.jsx)("span", {
                          children: " + "
                        }), (0, hm.jsx)(ga.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, hm.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !Cm && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var UN = Um(7216),
      dN = Um(39982),
      xN = Um(13613);
    const AN = new Set(Object.values(Vm.s));

    function DN(mm) {
      km.gameBridge.send("pressCustomButton", {
        id: mm,
        down: !0
      }), km.gameBridge.send("pressCustomButton", {
        id: mm,
        down: !1
      })
    }
    var BN = Um(13606);
    const PN = (0, Am.memo)((function() {
      var mm, Hm, Um;
      const dm = (0, pm.n)("customButtons");
      (0, Am.useEffect)((() => dm ? (km.gameBridge.send("bindCustomButtonKeys", dm.filter(xN.h).map((mm => {
        let {
          id: Hm,
          keycode: Um
        } = mm;
        return {
          id: Hm,
          keycode: Um
        }
      }))), () => {
        km.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [dm]);
      const xm = (0, ym.f)(),
        Dm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.filter((mm => {
          return (0, xN.h)(mm) && !(xm && (Hm = mm.id, AN.has(Hm)));
          var Hm
        }))) && void 0 !== mm ? mm : [],
        Bm = (0, BN.g)(),
        Pm = null !== (Hm = null === (Um = (0, hU.d)()) || void 0 === Um ? void 0 : Um.hideButtonHints) && void 0 !== Hm && Hm,
        Lm = "customButton" !== (null === Bm || void 0 === Bm ? void 0 : Bm.kind) || Pm ? null : Bm.id,
        Fm = Dm.length > 0,
        bm = (0, Am.useRef)(null);
      return (0, Am.useLayoutEffect)((() => {
        if (!Fm) return () => {};
        const mm = bm.current,
          Hm = mm.closest(".InGameUi"),
          Um = () => {
            Hm.style.setProperty("--custom-buttons-top", `${mm.offsetTop}px`)
          };
        Um();
        const dm = new ResizeObserver(Um);
        return dm.observe(mm), dm.observe(mm.parentElement), () => {
          dm.disconnect(), Hm.style.removeProperty("--custom-buttons-top")
        }
      }), [Fm]), (0, hm.jsx)("div", {
        ref: bm,
        className: "" + ((0, DU.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: Dm.map((mm => {
          var Hm, Um;
          return (0, hm.jsx)(LN, {
            button: mm,
            padGlyph: mm.id === Lm && null !== (Hm = null === (Um = (0, OH.d)()) || void 0 === Um ? void 0 : Um.getBoundButton("actionButton")) && void 0 !== Hm ? Hm : null
          }, mm.id)
        }))
      })
    }));

    function LN(mm) {
      let {
        button: Hm,
        padGlyph: Um
      } = mm;
      const dm = (0, Am.useRef)(null),
        xm = () => {
          null !== dm.current && (dm.current = null, km.gameBridge.send("pressCustomButton", {
            id: Hm.id,
            down: !1
          }))
        };
      (0, Am.useEffect)((() => xm), []);
      const Dm = (0, vd.e)(xm, {
          pressesOnPointerDown: !0
        }),
        Bm = mm => {
          dm.current === mm.pointerId && xm()
        };
      return (0, hm.jsxs)("div", {
        className: "CustomIcon",
        ...Dm,
        onLostPointerCapture: Bm,
        children: [(0, hm.jsx)(rm.c, {
          icon: Hm.icon,
          keyboardHint: (0, xN.d)(Hm.keycode),
          padGlyph: Um,
          onPointerDown: mm => {
            try {
              mm.currentTarget.setPointerCapture(mm.pointerId)
            } catch {
              return
            }
            null === dm.current && km.gameBridge.send("pressCustomButton", {
              id: Hm.id,
              down: !0
            }), dm.current = mm.pointerId
          },
          onPointerUp: Bm,
          onPointerCancel: Bm,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), Hm.description && (0, hm.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: Hm.description
        })]
      })
    }
    const FN = {
        [Vm.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Vm.s.next]: "sessionBasedGame:spectatorNextPlayer",
        [Vm.s.swapView]: "sessionBasedGame:spectatorSwapView",
        [Vm.s.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Vm.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Vm.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      hN = new Set([Vm.s.previous, Vm.s.next, Vm.s.swapView]);

    function bN(mm, Hm) {
      return [...document.querySelectorAll(mm)].flatMap((mm => {
        const Um = mm.getBoundingClientRect();
        return Um.width > 0 && Hm(Um) && "hidden" !== getComputedStyle(mm).visibility ? [Um] : []
      }))
    }

    function aN(mm) {
      return null === mm.watching ? "flying" : mm.close ? "close" : "chase"
    }

    function kN() {
      const mm = (0, pm.n)("_spectatorHud"),
        {
          deathScreenShown: Hm
        } = (0, sm.l)(["deathScreenShown"]);
      return Hm ? null : mm
    }
    const RN = (0, Am.memo)((function() {
        const mm = kN(),
          {
            t: Hm
          } = (0, Km.I)();
        return mm ? (0, hm.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": aN(mm),
          children: (0, hm.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, hm.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, hm.jsx)(Jm.d, {
                name: "eye"
              }), Hm("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      lN = (0, Am.memo)((function() {
        const mm = kN(),
          Hm = (0, pm.n)("customButtons"),
          {
            t: Um
          } = (0, Km.I)();
        if (!mm) return null;
        const dm = (null !== Hm && void 0 !== Hm ? Hm : []).filter((mm => void 0 !== FN[mm.id]));
        return 0 === dm.length ? null : (0, hm.jsx)(IN, {
          children: dm.map((mm => (0, hm.jsx)(NN, {
            button: mm,
            label: Um(FN[mm.id])
          }, mm.id)))
        })
      }));

    function IN(mm) {
      let {
        children: Hm
      } = mm;
      const Um = (0, Am.useRef)(null),
        {
          isTouchScreen: dm
        } = (0, sm.l)(["isTouchScreen"]),
        xm = (0, Am.useRef)(null);
      return (0, Lm.e)(lH.e, (() => {
        var mm;
        null === (mm = xm.current) || void 0 === mm || mm.call(xm)
      })), (0, Am.useLayoutEffect)((() => {
        const mm = Um.current;
        if (!dm || !mm) return;
        const Hm = () => {
          mm.style.removeProperty("translate");
          const Hm = mm.getBoundingClientRect(),
            Um = bN(".JoystickBase, .TouchSprintHit", (mm => mm.left < Hm.right && mm.right > Hm.left && mm.bottom > Hm.top)).map((mm => mm.top)),
            dm = (0, lH.p)(Hm.left, Hm.right, -1 / 0);
          null !== dm && Um.push(dm);
          let xm = 0 === Um.length ? 0 : Hm.bottom + 6 - Math.min(...Um);
          for (let mm = 0; xm > 0 && mm < 3; mm++) {
            const mm = Hm.top - xm,
              Um = Hm.bottom - xm,
              dm = bN(".Joystick.Resting .JoystickBase, .TouchSprintHit", (dm => dm.left < Hm.right && dm.right > Hm.left && dm.top < Um + 6 && dm.bottom > mm)).map((mm => mm.top));
            if (0 === dm.length) break;
            xm = Hm.bottom + 6 - Math.min(...dm)
          }
          xm > 0 && mm.style.setProperty("translate", `0 ${-Math.ceil(xm)}px`)
        };
        xm.current = Hm, Hm();
        const Am = new ResizeObserver(Hm);
        return Am.observe(mm), Am.observe(mm.parentElement), window.addEventListener("resize", Hm), () => {
          xm.current = null, Am.disconnect(), window.removeEventListener("resize", Hm), mm.style.removeProperty("translate")
        }
      }), [dm]), (0, hm.jsx)("div", {
        ref: Um,
        className: "SpectatorControlsBar",
        children: Hm
      })
    }

    function NN(mm) {
      let {
        button: Hm,
        label: Um
      } = mm;
      const dm = Hm.id === Vm.s.playAgain,
        xm = hN.has(Hm.id),
        Am = dm ? Zx.h : Zx.d,
        Dm = (0, xN.d)(Hm.keycode);
      return (0, hm.jsx)(Am, {
        className: Bm()("SpectatorButton", {
          SpectatorIconButton: xm,
          SpectatorPlayAgain: dm
        }),
        onClick: () => {
          DN(Hm.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: xm ? Um : void 0,
        title: xm ? void 0 === Dm ? Um : `${Um} (${Dm})` : void 0,
        children: (0, hm.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, hm.jsx)(Jm.d, {
            name: Hm.icon
          }), !xm && (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Um
            }), (0, hm.jsx)(ga.e, {
              className: "SpectatorButtonKey",
              keyCode: Hm.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var sN = Um(43466),
      pN = Um(1131);

    function MN(mm) {
      const Hm = sm.d.get("clientEscMenuOptions");
      return "mouse" === mm ? Hm.mouseSensitivity : (0, pN.v)(Hm)
    }
    const KN = (0, Am.memo)((function() {
      const mm = (0, pm.n)("_spectatorHud");
      return mm && null !== mm.watching ? (0, hm.jsx)(QN, {}) : null
    }));

    function QN() {
      const mm = (0, Am.useRef)(null);
      return (0, Am.useEffect)((() => {
        const Hm = mm.current,
          Um = (0, kU.r)(Hm);
        let dm = null;
        const xm = mm => {
            if (null !== dm && dm.pointerId !== mm.pointerId) return;
            const Um = 0 === mm.button || 2 === mm.button && "mouse" === mm.pointerType;
            if (dm = Um ? {
                pointerId: mm.pointerId,
                button: mm.button,
                x: mm.clientX,
                y: mm.clientY,
                dragging: !1,
                lastX: mm.clientX,
                lastY: mm.clientY,
                sensitivity: MN(mm.pointerType)
              } : null, null !== dm) try {
              Hm.setPointerCapture(mm.pointerId)
            } catch {}
          },
          Am = (mm, Hm) => {
            if (mm.dragging)(0, sN.g)(Hm.clientX - mm.lastX, Hm.clientY - mm.lastY, mm.sensitivity);
            else {
              if (Math.hypot(Hm.clientX - mm.x, Hm.clientY - mm.y) <= 12) return;
              mm.dragging = !0
            }
            mm.lastX = Hm.clientX, mm.lastY = Hm.clientY
          },
          Dm = mm => {
            var Hm;
            (null === (Hm = dm) || void 0 === Hm ? void 0 : Hm.pointerId) === mm.pointerId && Am(dm, mm)
          },
          Bm = mm => {
            var Hm;
            if ((null === (Hm = dm) || void 0 === Hm ? void 0 : Hm.pointerId) !== mm.pointerId) return;
            const Um = dm;
            dm = null, Um.dragging ? Am(Um, mm) : Um.button === mm.button && Math.hypot(mm.clientX - Um.x, mm.clientY - Um.y) <= 12 && DN(2 === Um.button ? Vm.s.previous : Vm.s.view)
          },
          Pm = mm => {
            var Hm;
            (null === (Hm = dm) || void 0 === Hm ? void 0 : Hm.pointerId) === mm.pointerId && (dm = null)
          };
        return Hm.addEventListener("pointerdown", xm), Hm.addEventListener("pointermove", Dm), Hm.addEventListener("pointerup", Bm), Hm.addEventListener("pointercancel", Pm), Hm.addEventListener("lostpointercapture", Pm), () => {
          Um(), Hm.removeEventListener("pointerdown", xm), Hm.removeEventListener("pointermove", Dm), Hm.removeEventListener("pointerup", Bm), Hm.removeEventListener("pointercancel", Pm), Hm.removeEventListener("lostpointercapture", Pm), (0, sN.j)()
        }
      }), []), (0, hm.jsx)("div", {
        ref: mm,
        className: "SpectatorViewCatcher"
      })
    }
    const qN = function(mm) {
      const Hm = new URLSearchParams(mm).get("prepaint");
      return "zero" === Hm || "near" === Hm ? Hm : null
    }("undefined" === typeof window ? "" : window.location.search);

    function cN(mm) {
      null !== qN && console.log(`[prepaint] ${mm} at ${Math.round(performance.now())} ms`)
    }
    var vN = Um(43469),
      XN = Um(13705);

    function tN(mm) {
      return function(mm) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return mm("hidden"), () => {};
        let Hm, Um = !1;
        const dm = dm => {
            Um || (Um = !0, cancelAnimationFrame(xm), clearTimeout(Hm), clearTimeout(Am), mm(dm))
          },
          xm = requestAnimationFrame((() => {
            Hm = setTimeout((() => {
              dm("frame")
            }), 0)
          })),
          Am = setTimeout((() => {
            dm("backstop")
          }), 1e3);
        return () => {
          Um = !0, cancelAnimationFrame(xm), clearTimeout(Hm), clearTimeout(Am)
        }
      }((Hm => {
        cN(`starting what waited for the show (${Hm})`), (0, DP.unstable_batchedUpdates)(mm)
      }))
    }
    const jN = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var ZN = Um(5138),
      CN = Um(7540);
    const nN = (0, ZN.d)() ? (0, Am.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(299)]).then((() => Um(55359))))) : null,
      oN = (0, Am.memo)((function(mm) {
        let {
          shown: Hm
        } = mm;
        const Um = function(mm) {
            const [Hm] = (0, Am.useState)((() => new lm.f(mm, null === qN || mm ? null : tN)));
            return (0, Am.useEffect)((() => () => {
              Hm.dispose()
            }), [Hm]), Hm
          }(Hm),
          [xm] = (0, Am.useState)((() => Hm ? null : new vN.e(void 0, void 0, (mm => {
            dm.c.noteWorkDuringAdmissionWait(mm)
          }))));
        return (0, Am.useEffect)((() => null === xm ? void 0 : (0, vN.q)(xm)), [xm]), (0, Am.useLayoutEffect)((() => {
          Hm && (null === xm || void 0 === xm || xm.show(), Um.show())
        }), [Hm, Um, xm]), (0, hm.jsx)(lm.e.Provider, {
          value: Um,
          children: (0, hm.jsx)(vN.d.Provider, {
            value: xm,
            children: (0, hm.jsx)(zN, {})
          })
        })
      })),
      zN = (0, Am.memo)((function() {
        const {
          isUiHidden: mm,
          isUiHiddenByCamera: Hm,
          isUiHiddenByPostMatch: Um,
          isChatFoldedByPostMatch: dm,
          worldPanelHud: Dm,
          isTouchScreen: Pm
        } = (0, sm.l)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Lm = (0, ba.i)(), Fm = (0, oU.b)("experimentalNewHud"), bm = (0, UN.b)(), am = (0, lm.j)(), km = (0, Am.useRef)(null), Rm = (0, pm.n)("showKillfeed");
        return function() {
            const mm = (0, lm.j)();
            (0, Am.useEffect)((() => mm.whenShown(Im)), [mm])
          }(),
          function() {
            const mm = (0, pm.n)("inventoryColourOverride");
            (0, Am.useEffect)((() => {
              if (!mm) return;
              const {
                panel: Hm,
                slot: Um,
                slotSelected: dm,
                slotUnavailable: xm
              } = GH(mm), Am = document.documentElement.style;
              return Am.setProperty("--InventoryPanelColour", Hm), Am.setProperty("--InventorySlotColour", Um), Am.setProperty("--InventorySlotSelectedColour", dm), Am.setProperty("--InventorySlotUnavailableColour", xm), () => {
                Am.removeProperty("--InventoryPanelColour"), Am.removeProperty("--InventorySlotColour"), Am.removeProperty("--InventorySlotSelectedColour"), Am.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [mm])
          }(), UU(), (0, ba.m)(), (0, Am.useLayoutEffect)((() => am.atShow((() => {
            var mm;
            null === (mm = km.current) || void 0 === mm || mm.classList.remove("PreMounted")
          }))), [am]),
          function(mm, Hm) {
            const Um = (0, Am.useContext)(vN.d);
            (0, Am.useEffect)((() => {
              const dm = qN;
              if (null === dm || null === Um || Hm.shown) return;
              let xm = !1,
                Am = null;
              const Dm = () => {
                  var Hm, Um, xm;
                  null === (Hm = Am) || void 0 === Hm || Hm(), Am = null, null === (Um = mm.current) || void 0 === Um || Um.classList.remove(jN[dm]), null === (xm = mm.current) || void 0 === xm || xm.removeAttribute("inert")
                },
                Bm = Um.whenAllMounted((() => {
                  const Hm = mm.current;
                  null === Hm || sm.d.get("isAppSkipped") ? cN(null === Hm ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (xm = !0, Hm.setAttribute("inert", ""), Hm.classList.add(jN[dm]), cN(`drawing ${dm}`), Am = (0, XN.f)((() => {
                    Am = null, Dm(), cN("drawn")
                  })))
                })),
                Pm = Hm.atShow((() => {
                  null !== Am ? (Dm(), cN("cut short as the UI showed")) : xm || cN("not drawn before the UI showed")
                }));
              return () => {
                Bm(), Pm(), Dm()
              }
            }), [mm, Hm, Um])
          }(km, am), (0, Am.useEffect)((() => Fm ? am.whenShown((() => {
            (0, xm.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [Fm, am]), (0, hm.jsxs)(hm.Fragment, {
            children: [(0, hm.jsxs)("div", {
              ref: km,
              className: Bm()("InGameUi", {
                PreMounted: !am.shown,
                Hidden: mm,
                HiddenByCamera: Hm,
                HiddenByPostMatch: Um,
                ChatFoldedByPostMatch: dm,
                HiddenByWorldPanel: null !== Dm,
                WorldPanelTouchControl: "touchControls" === Dm,
                [CN.d]: Fm
              }),
              ...bm,
              children: [(0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(KN, {}), (0, hm.jsx)(VA, {}), (0, hm.jsx)(LD, {})]
              }), (0, hm.jsx)(lm.g, {
                children: (0, hm.jsx)(hD, {})
              }), (0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(Ja, {}), (0, hm.jsx)(Ea, {}), Pm && (0, hm.jsx)(Wa, {})]
              }), (0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(sx, {}), (0, hm.jsx)(eD, {}), (0, hm.jsx)(xB, {}), (0, hm.jsx)(BB, {}), (0, hm.jsx)(bB, {})]
              }), (0, hm.jsx)(lm.g, {
                children: (0, hm.jsx)(NA, {
                  children: (0, hm.jsx)(IA, {})
                })
              }), (0, hm.jsx)(lm.g, {
                children: (0, hm.jsx)(nA, {})
              }), (0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(Sa.b, {}), (0, hm.jsx)(mN, {})]
              }), null, (0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(xk.h, {}), (0, hm.jsx)(Ak.i, {})]
              }), (0, hm.jsx)(vN.i, {
                children: (0, hm.jsx)(Mx.j, {})
              }), (0, hm.jsxs)(vN.i, {
                children: [Fm && (0, hm.jsx)(Mk, {
                  showChat: Lm
                }), !Fm && (0, hm.jsx)(gN, {
                  showChat: Lm
                })]
              }), (0, hm.jsxs)(vN.i, {
                children: [(0, hm.jsx)(Bk, {}), (0, hm.jsx)(ea, {}), (0, hm.jsx)(RN, {}), (0, hm.jsx)(Mx.f, {})]
              }), (0, hm.jsx)(sk, {
                position: "topRight"
              }), (0, hm.jsxs)("div", {
                className: Bm()("RightElements", {
                  RightElementsTouchscreen: Pm
                }),
                "data-camera-keeper-host": "",
                children: [(0, hm.jsxs)("div", {
                  className: FA.y,
                  "data-holds-camera-keeper": "",
                  children: [(0, hm.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, hm.jsx)(vN.i, {
                      children: !Fm && (0, hm.jsx)(ja.b, {})
                    }), (0, hm.jsxs)("div", {
                      className: FA.A,
                      "data-holds-camera-keeper": "",
                      children: [(0, hm.jsx)(vN.i, {
                        children: (0, hm.jsx)(OB.d, {})
                      }), DU.featureFlags.useSocialFeatures && (0, hm.jsx)(lm.g, {
                        children: (0, hm.jsx)(fB.e, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, hm.jsx)(vN.i, {
                      children: (0, hm.jsx)(um, {})
                    }), DU.featureFlags.useSocialFeatures && (0, hm.jsx)(lm.g, {
                      children: (0, hm.jsx)(AP, {})
                    }), DU.featureFlags.useSocialFeatures && (0, hm.jsx)(lm.g, {
                      children: (0, hm.jsx)(IP, {})
                    }), Rm && (0, hm.jsx)(lm.g, {
                      children: (0, hm.jsx)(oD, {})
                    }), (0, hm.jsx)(vN.i, {
                      children: (0, hm.jsx)(dN.c, {})
                    })]
                  }), DU.featureFlags.useSocialFeatures && !Fm && (0, hm.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, hm.jsx)(vN.i, {
                      children: (0, hm.jsx)(oa.b, {})
                    })
                  })]
                }), (0, hm.jsxs)(vN.i, {
                  children: [(0, hm.jsx)(Mx.b, {
                    placement: "topRight"
                  }), (0, hm.jsx)(yN, {})]
                })]
              }), nN && (0, hm.jsx)(Am.Suspense, {
                fallback: null,
                children: (0, hm.jsx)(nN, {})
              }), (0, hm.jsx)("div", {
                className: "LeftCentre",
                children: (0, hm.jsx)(vN.i, {
                  children: (0, hm.jsx)(PN, {})
                })
              }), (0, hm.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Pm ? "" : void 0,
                children: [(0, hm.jsxs)(lm.g, {
                  children: [(0, hm.jsx)(Nm.h, {}), (0, hm.jsx)(nm, {})]
                }), (0, hm.jsx)(vN.i, {
                  children: (0, hm.jsx)(uN, {})
                }), (0, hm.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Pm ? "" : void 0,
                  children: [(0, hm.jsx)("div", {
                    className: Bm()("BottomLeftElements", {
                      Touch: Pm
                    }),
                    children: (0, hm.jsxs)(vN.i, {
                      children: [(0, hm.jsx)(KP, {}), !Pm && !Fm && (0, hm.jsx)(kk.e, {}), (0, hm.jsx)(sk, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, hm.jsx)(vN.i, {
                    children: (0, hm.jsx)(rN, {
                      isTouchScreen: Pm
                    })
                  }), (0, hm.jsx)(vN.i, {
                    children: (0, hm.jsx)(kB, {
                      isTouchScreen: Pm
                    })
                  })]
                })]
              }), (0, hm.jsx)("div", {
                className: "MiddleLeft"
              }), Pm && (0, hm.jsx)(vN.i, {
                children: (0, hm.jsx)(Wd, {})
              }), (0, hm.jsx)("div", {
                className: "CameraFadeHost",
                ref: kU.n
              })]
            }), (0, hm.jsx)(lm.g, {
              children: (0, hm.jsx)(Kk.c, {})
            }), (0, hm.jsx)(lm.g, {
              children: (0, hm.jsx)(Uk, {})
            }), (0, hm.jsx)(vN.i, {
              first: !0,
              children: (0, hm.jsx)(ha, {})
            }), (0, hm.jsx)(vN.i, {
              first: !0,
              children: (0, hm.jsx)(Qk.i, {})
            }), (0, hm.jsx)(lm.g, {
              children: (0, hm.jsx)(JN, {})
            })]
          })
      }));

    function JN() {
      return (0, Am.useEffect)((() => {
        const mm = setTimeout((() => {
          (0, am.h)()
        }), 0);
        return () => {
          clearTimeout(mm), am.l.bR(!1)
        }
      }), []), null
    }
    const uN = (0, Am.memo)((function() {
        const {
          isTouchScreen: mm
        } = (0, sm.l)(["isTouchScreen"]), Hm = (0, pm.n)("canCrouch"), Um = (0, Lm.h)("aimingOverlay", "none");
        (0, Xm.d)();
        const dm = (0, pm.p)("middleTextUpper"),
          xm = (0, pm.p)("middleTextLower"),
          Am = "sniper" === Um;
        return (0, hm.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Am ? {
            visibility: "hidden"
          } : {},
          children: [(0, hm.jsx)(SN, {
            text: dm,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: TN,
            shown: !Am
          }), (0, hm.jsx)(SN, {
            text: xm,
            className: "MiddleText",
            boxClassName: mm && !1 !== Hm ? "BesideCrouchKey" : void 0,
            maxHeightFraction: eN,
            shown: !Am
          })]
        })
      })),
      TN = .3,
      eN = .2;

    function SN(mm) {
      let {
        text: Hm,
        className: Um,
        boxClassName: dm,
        maxHeightFraction: xm,
        shown: Dm
      } = mm;
      const Pm = (0, Am.useRef)(null),
        Lm = (0, Am.useRef)(null);
      return function(mm, Hm, Um, dm) {
        (0, Am.useLayoutEffect)((() => {
          const dm = mm.current,
            xm = Hm.current;
          if (!dm || !xm) return;
          let Am = -1,
            Dm = -1;
          const Bm = mm => (xm.style.setProperty("zoom", String(mm)), dm.getBoundingClientRect().height),
            Pm = () => {
              const mm = document.documentElement.clientHeight * Um;
              let Hm = 1;
              if (Bm(1) > mm) {
                let Um = .5,
                  dm = 1;
                for (let Hm = 0; Hm < 6; Hm++) {
                  const Hm = (Um + dm) / 2;
                  Bm(Hm) <= mm ? Um = Hm : dm = Hm
                }
                Hm = Um
              }
              Dm = Bm(Hm), Am = dm.getBoundingClientRect().width
            };
          Pm();
          let Lm = 0;
          const Fm = () => {
              cancelAnimationFrame(Lm), Lm = requestAnimationFrame(Pm)
            },
            hm = new ResizeObserver((() => {
              const {
                width: mm,
                height: Hm
              } = dm.getBoundingClientRect();
              mm === Am && Hm === Dm || Fm()
            }));
          return hm.observe(dm), window.addEventListener("resize", Fm), () => {
            hm.disconnect(), window.removeEventListener("resize", Fm), cancelAnimationFrame(Lm), xm.style.removeProperty("zoom")
          }
        }), [mm, Hm, Um, dm])
      }(Pm, Lm, xm, Hm.content), (0, hx.c)(Dm && Hm.hasText, Lm, Hm.content), (0, hm.jsx)("div", {
        ref: Pm,
        className: Bm()("MiddleTextFit", dm),
        children: (0, hm.jsx)(Dk, {
          ref: Lm,
          text: Hm,
          className: Um
        })
      })
    }
    const rN = (0, Am.memo)((function(mm) {
        let {
          isTouchScreen: Hm
        } = mm;
        const Um = (0, Lm.h)("aimingOverlay", "none");
        (0, Xm.d)();
        const dm = (0, pm.n)("useInventory"),
          xm = Hm ? 1 : WH.b.scale();
        return (0, hm.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Um ? "hidden" : void 0,
            zoom: 1 === xm ? void 0 : xm
          },
          children: [(0, hm.jsx)(bm, {}), (0, hm.jsx)(Mx.b, {}), (0, hm.jsx)(lN, {}), (0, hm.jsx)(Kx, {}), (0, hm.jsx)(lm.g, {
            children: (0, hm.jsx)(Ca, {})
          }), (0, hm.jsxs)("div", {
            className: "HotBarRow",
            children: [dm ? (0, hm.jsx)(eH, {}) : (0, hm.jsx)(rH, {}), (0, hm.jsx)(fH, {}), (0, hm.jsx)(sk, {
              position: "hotbar"
            })]
          })]
        })
      })),
      gN = (0, Am.memo)((function(mm) {
        let {
          showChat: Hm
        } = mm;
        const {
          clientEscMenuOptions: Um,
          sessionReplayRecording: dm,
          isTouchScreen: xm
        } = (0, sm.l)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Xm.d)();
        const Dm = (0, pm.n)("hideCoordinates"),
          Pm = (0, Am.useRef)(null);
        return (0, Am.useLayoutEffect)((() => (0, FA.X)(Pm.current, document.documentElement, FA.j)), []), WB(Pm), (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsxs)("div", {
            className: Bm()(FA.u, {
              Touchscreen: xm
            }),
            ref: Pm,
            children: [(0, hm.jsx)(bk, {
              logoFace: !0
            }), (0, hm.jsx)(qa, {
              show: Um.showFPS,
              asText: dm
            }), !Dm && Um.showCoordinates && (0, hm.jsx)(Xa, {}), !Dm && Um.showChunkCoordinates && (0, hm.jsx)(ta, {}), (0, hm.jsx)(Ik, {})]
          }), (0, hm.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, hm.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: Hm && (0, hm.jsx)(TU, {})
            })
          })]
        })
      })),
      yN = (0, Am.memo)((function() {
        var mm, Hm, Um;
        (0, Xm.d)();
        const dm = (0, pm.p)("RightInfoText"),
          xm = null !== (mm = null === (Hm = (0, pm.n)("survivalOnboarding")) || void 0 === Hm ? void 0 : Hm.goals) && void 0 !== mm ? mm : null,
          [Dm, Pm] = (0, Am.useState)(null);
        (0, lH.s)(Dm, ".RightElements", ".RightInfoDivContainer");
        const Lm = (0, Am.useRef)(null),
          [bm, am] = (0, Am.useState)(null),
          km = (0, Am.useCallback)((mm => {
            Lm.current = mm, am(mm)
          }), []);
        (0, lH.v)(bm, QD);
        const Rm = (0, ND.l)(Lm, "y", String(dm.hasText)),
          {
            isTouchScreen: lm
          } = (0, sm.l)(["isTouchScreen"]),
          {
            content: Im
          } = dm,
          Nm = (0, Ox.e)().userContext.getPlayerName(),
          Mm = (0, YP.d)(Nm, (0, Om.h)("hiddenPlayerNames")),
          [Km] = (0, Am.useState)(XB),
          Qm = (0, Am.useMemo)((() => {
            const mm = "string" === typeof Im ? [Im] : Im,
              Hm = [Nm, Mm].filter((mm => null !== mm));
            return lm && Array.isArray(mm) ? SB(mm, Hm, Km) : null
          }), [Im, lm, Nm, Mm, Km]),
          qm = rB(Qm),
          cm = null !== (Um = null === Qm || void 0 === Qm ? void 0 : Qm.findIndex((mm => {
            let {
              kind: Hm
            } = mm;
            return "heading" === Hm
          }))) && void 0 !== Um ? Um : -1;
        return dm.hasText || xm ? (0, hm.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, hm.jsxs)("div", {
            ref: Pm,
            className: "RightInfoStack",
            children: [xm && (0, hm.jsx)(zm, {
              goals: xm
            }), (0, hm.jsx)(Dk, {
              ref: km,
              text: dm,
              className: Bm()("RightInfoDiv", {
                Scrollable: lm && (Rm.before || Rm.after),
                MoreBelow: Rm.after
              }),
              children: (0, hm.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": qm ? "" : void 0,
                children: null === Qm ? (0, hm.jsx)(Fm.d, {
                  text: Im
                }) : Qm.map(((mm, Hm) => {
                  let {
                    kind: Um,
                    needs: dm,
                    hasRank: xm,
                    isUnranked: Am,
                    pieces: Dm
                  } = mm;
                  const Pm = qm && xm,
                    Lm = Pm && !Am ? Dm.slice(2, 4) : null;
                  return (0, hm.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": Um,
                    "data-needs": dm,
                    "data-rank": Pm ? "" : void 0,
                    "data-lead": qm && Hm < cm ? "" : void 0,
                    children: [(0, hm.jsx)(Fm.d, {
                      text: Pm ? Dm.slice(0, 1) : Dm,
                      className: Bm()({
                        PlainText: "string" === typeof Im
                      })
                    }), Lm && (0, hm.jsx)(Fm.d, {
                      text: Lm
                    })]
                  }, Hm)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8421: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Lm,
      i: () => Pm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(7026),
      Dm = Um(7033);

    function Bm(mm, Hm, Um) {
      (0, dm.useLayoutEffect)((() => {
        const dm = document.documentElement.classList;
        return mm && (dm.add("TouchHotbar"), dm.toggle("TouchHotbarKeysAbove", "above" === Hm), dm.toggle("TouchHotbarBagOnly", "bagOnly" === Hm), dm.toggle("TouchHotbarHasBag", Um)), (0, Am.g)(), xm.l.Oh(Dm.e), () => {
          dm.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Am.g)(), (0, Dm.q)()
        }
      }), [mm, Hm, Um])
    }

    function Pm(mm) {
      const Hm = mm.documentElement.classList;
      return Hm.contains("TouchHotbar") ? Hm.contains("TouchHotbarKeysAbove") ? "above" : Hm.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Lm(mm, Hm, Um) {
      (0, dm.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Hm), xm.l.Oh(Dm.e), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [Hm]), (0, dm.useLayoutEffect)((() => {
        const Hm = mm.current.closest(".BottomMiddleElements");
        return Hm.classList.toggle("TouchInventoryOpen", Um), () => {
          Hm.classList.remove("TouchInventoryOpen")
        }
      }), [mm, Um])
    }
  },
  43489: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => qm
    });
    var dm = Um(50),
      xm = Um(65),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(14),
      Pm = Um(6745),
      Lm = Um(17),
      Fm = Um(1471),
      hm = Um(43038),
      bm = Um(2342),
      am = Um(13708),
      km = Um(1376),
      Rm = Um(5273),
      lm = Um(13658),
      Im = Um(13690),
      Nm = Um(43434),
      sm = Um(3511),
      pm = Um(13705),
      Mm = Um(5640),
      Km = (Um(13729), Um(1943)),
      Qm = Um(1361);

    function qm() {
      const {
        t: mm
      } = (0, Fm.I)(), {
        userContext: Hm
      } = (0, km.e)(), Um = (0, dm.useMemo)((() => (0, lm.q)((0, Rm.A)(Hm))), [Hm, Hm.getOwnedCosmeticPacks(), Hm.dailyDrop]), Am = (0, dm.useRef)(Um);
      Am.current = Um;
      const [Dm, qm] = (0, dm.useState)(null), [Xm, tm] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if ((0, Mm.k)(), "off" === (0, bm.n)("joinWarm")) return void(0, am.B)();
        const mm = "nearZero" === (0, Im.c)();
        let Hm, Um = !1,
          dm = !1,
          xm = () => {},
          Dm = null,
          Fm = !1,
          km = "pending",
          Rm = null;
        const Km = () => !Um && (0, hm.g)() && !Bm.d.get("isAppSkipped"),
          Qm = () => {
            const mm = (0, lm.h)(Am.current),
              Hm = mm.join(" ");
            if (null === Rm || Rm.urls !== Hm) {
              const Um = {
                urls: Hm,
                decoded: "pending"
              };
              Rm = Um, (0, pm.j)(mm, pm.b, {
                lowPriority: !0
              }).then((mm => {
                Um.decoded = mm, jm()
              }))
            }
            return "decoded" === Rm.decoded
          },
          cm = () => {
            let Hm = !1;
            if (mm) {
              const mm = (0, lm.o)(Am.current),
                dm = mm >= 0 && !(0, Mm.l)("emote wheel highlight");
              if (!(0, Mm.l)("emote wheel closed") || dm && !Fm) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (dm) {
                var Um;
                if (Qm()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: mm
                };
                Hm = "pending" === (null === (Um = Rm) || void 0 === Um ? void 0 : Um.decoded)
              }
            }
            const dm = (0, Nm.n)("all"),
              xm = void 0 !== dm ? (0, Nm.k)(dm) : (0, Nm.o)();
            if (void 0 !== xm) {
              if ("decoded" === km) return {
                kind: "line",
                look: xm.look,
                line: xm
              };
              Hm = Hm || "pending" === km
            }
            return Hm ? "wait" : null
          },
          Xm = (mm, Hm) => {
            const Am = performance.now(),
              Bm = (0, Mm.p)(mm.look),
              Pm = xm => {
                Dm = null, Um || ("line" === mm.kind ? tm(null) : qm({
                  hb: !1,
                  highlightSlotIdx: null
                })), xm && Bm(), (0, am.x)(mm.look, xm ? "drawn" : "cut short as the join's waits closed", performance.now() - Am), Hm(), dm = !1
              };
            Dm = () => {
              xm(), Pm(!1)
            }, "line" === mm.kind ? tm(mm.line) : (Fm = !0, qm({
              hb: !0,
              highlightSlotIdx: mm.highlightSlotIdx
            })), xm = (0, pm.f)((() => {
              if ("emote wheel highlight" !== mm.look) return Pm(!0), void jm();
              const Hm = setTimeout((() => {
                Pm(!0), jm()
              }), Im.b);
              xm = () => {
                clearTimeout(Hm)
              }
            }))
          };

        function jm() {
          if (dm || !Km()) return;
          const mm = cm();
          if ("wait" !== mm) {
            if (null === mm) return Fm = !1, void qm(null);
            dm = !0, xm = (0, pm.t)(pm.n, (mm => {
              const Hm = Km() ? cm() : null;
              if ("wait" === Hm || null === Hm) return mm(), dm = !1, void jm();
              Xm(Hm, mm)
            }))
          }
        }
        const Zm = () => {
            null !== Dm ? Dm() : (xm(), dm = !1)
          },
          Cm = () => {
            Zm(), Fm = !1, qm(null)
          };
        (0, sm.j)(), (0, pm.j)(Object.values(sm.b), Nm.b, {
          lowPriority: !0
        }).then((mm => {
          km = mm, jm()
        })), Qm();
        const nm = (0, hm.j)((() => {
            clearTimeout(Hm), (0, hm.g)() ? jm() : Hm = setTimeout((() => {
              (0, hm.g)() || Cm()
            }), 0)
          })),
          om = Pm.e.onShownPackChange(Mm.k),
          zm = Lm.l.subscribe("appManagerUpdated|isAppSkipped", (mm => {
            mm ? Cm() : jm()
          }));
        return jm(), () => {
          Um = !0, clearTimeout(Hm), nm(), om(), Lm.l.unsubscribe(zm), Zm()
        }
      }), []), (0, Qm.jsxs)(Qm.Fragment, {
        children: [null !== Dm && (0, xm.createPortal)((0, Qm.jsx)(cm, {
          slots: Um,
          look: Dm,
          centreLabel: (0, lm.i)(Um, Dm.highlightSlotIdx, mm)
        }), (0, Km.e)()), null !== Xm && (0, Qm.jsx)(Nm.f, {
          ...Xm
        })]
      })
    }

    function cm(mm) {
      let {
        slots: Hm,
        look: Um,
        centreLabel: xm
      } = mm;
      const Am = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => {
        var mm;
        null === (mm = Am.current) || void 0 === mm || mm.toggleAttribute("inert", !0)
      }), []), (0, Qm.jsx)("div", {
        ref: Am,
        className: Dm()((0, lm.m)({
          closed: !0,
          closedDrawing: Um.hb,
          closedHighlight: null !== Um.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, Qm.jsx)(lm.e, {
          slots: Hm,
          highlightedSlotIdx: Um.highlightSlotIdx,
          centreLabel: xm
        })
      })
    }
  },
  43473: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Sm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(793),
      Bm = Um(10250),
      Pm = Um(2755),
      Lm = Um(2764),
      Fm = Um(1471),
      hm = Um(5096),
      bm = Um(43481),
      am = Um(2947),
      km = Um(92),
      Rm = Um(17),
      lm = Um(43099),
      Im = Um(451),
      Nm = Um(780),
      sm = Um(483),
      pm = Um(1533),
      Mm = Um(2940);

    function Km(mm, Hm) {
      var Um;
      let {
        name: dm,
        ranks: xm,
        cosmetics: Am
      } = mm;
      const Dm = (null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.tags) && void 0 !== Um ? Um : []).flatMap((mm => 0 === mm.length ? mm : [...mm, String.fromCharCode(8198)])),
        Bm = (null === Am || void 0 === Am ? void 0 : Am.nameColour) === Im.e || null === Am || void 0 === Am ? void 0 : Am.nameColour;
      return [...Dm, ...(0, Nm.s)(xm, dm, Bm)]
    }
    var Qm = Um(43107),
      qm = Um(3935),
      cm = Um(3763),
      Xm = Um(3757),
      tm = Um(3829),
      jm = Um(3734),
      Zm = Um(3846),
      Cm = Um(2660),
      nm = Um(1361);
    const om = (0, dm.memo)((function(mm) {
      let {
        playerId: Hm,
        player: Um,
        row: xm,
        columnKeys: Dm,
        inTeamTable: Bm,
        isOtherPlayer: Pm,
        isFriend: Lm,
        hiddenNames: Fm
      } = mm;
      const hm = (0, dm.useRef)(null),
        {
          name: bm,
          cosmetics: Im
        } = Um,
        Nm = (0, qm.m)(Pm, bm, Fm),
        sm = Bm ? null : null === xm || void 0 === xm ? void 0 : xm.colour,
        pm = (0, dm.useMemo)((() => (0, am.d)(sm, (mm => CSS.supports("color", mm)))), [sm]);
      ! function(mm, Hm, Um) {
        (0, dm.useLayoutEffect)((() => {
          const Um = mm.current;
          if (!Hm || !Um) return;
          const dm = [...Um.querySelectorAll(".LobbyLeaderboardValueBg")],
            xm = dm.map((mm => mm.parentElement)),
            Am = () => {
              const mm = Um.offsetWidth,
                Hm = xm.map((mm => mm.offsetLeft + mm.clientLeft));
              dm.forEach(((Um, dm) => {
                Um.style.backgroundSize = `${mm}px 100%`, Um.style.backgroundPosition = Hm[0] - Hm[dm] + "px 0"
              }))
            };
          Am();
          const Dm = new ResizeObserver(Am);
          for (const mm of xm) Dm.observe(mm);
          return () => {
            Dm.disconnect();
            for (const mm of dm) mm.style.backgroundSize = "", mm.style.backgroundPosition = ""
          }
        }), [mm, Hm, Um])
      }(hm, pm.backgroundImage, Dm);
      const Mm = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Rm.l.Oh("OpenReportMenu", {
              playerEId: Hm,
              playerName: bm,
              BB: null,
              serverChatMsgId: null
            })
          }
        },
        om = (0, tm.b)(hm, (() => {
          var mm;
          return {
            ...(0, qm.l)(Hm, bm),
            showLocation: !1,
            status: null,
            extraActions: [Mm],
            moderationActions: null === bm ? [] : (0, Qm.d)(bm),
            friendRequestSource: "leaderboard",
            anchor: null !== (mm = hm.current.querySelector(".PlayerPfpAndName")) && void 0 !== mm ? mm : hm.current
          }
        }), [Hm, bm], Nm);
      return (0, nm.jsxs)("tr", {
        ref: hm,
        className: Am()({
          LobbyLeaderboardOwnRow: !Pm
        }),
        "data-pad-focusable": Nm || void 0,
        "data-pad-key": `player:${Hm}`,
        [Xm.e]: Nm || void 0,
        onClick: Nm ? om.toggle : void 0,
        onContextMenu: Nm ? mm => {
          om.openOnContextMenu(mm, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: Nm ? mm => {
          (0, cm.b)(mm, (() => (0, qm.l)(Hm, bm).playerSocialPreview))
        } : void 0,
        children: [Dm.map((mm => {
          var Hm, dm;
          return (0, nm.jsxs)("td", {
            className: Am()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === mm,
              LobbyLeaderboardValueHighlighted: !Pm && ("name" === mm || !!sm)
            }),
            children: [(0, nm.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === mm && (0, nm.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [Im && (0, nm.jsx)(jm.c, {
                  cosmetics: Im
                }), (0, nm.jsx)(Cm.d, {
                  text: Km(Um, xm),
                  friendBadgeFor: Lm ? bm : void 0
                })]
              }), "name" !== mm && (0, nm.jsx)(Cm.d, {
                text: null !== (Hm = null === xm || void 0 === xm || null === (dm = xm.values) || void 0 === dm ? void 0 : dm[mm]) && void 0 !== Hm ? Hm : ""
              })]
            }), (0, nm.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: pm
            })]
          }, mm)
        })), Pm && !Nm && (0, nm.jsx)(lm.b, {
          triggerElementRef: hm,
          options: [{
            icon: Mm.icon,
            text: Mm.text,
            onPointerDown: Mm.onClick
          }, ...null === bm || km.featureFlags.useSocialFeatures ? [] : (0, Zm.b)(null, bm)]
        })]
      })
    }));
    var zm = Um(43486),
      Jm = Um(8679),
      um = Um(1373),
      Tm = Um(1140);

    function em(mm) {
      return function(mm, Hm) {
        return Math.round(mm / Math.max(1.35 * Hm, 11))
      }(mm, (0, hm.S)(document))
    }
    const Sm = (0, dm.memo)((function(mm) {
      let {
        fillsPage: Hm = !1,
        teamColumns: Um = null
      } = mm;
      const {
        t: xm
      } = (0, Fm.I)(), hm = (0, zm.e)(), am = (0, Pm.h)("players"), km = (0, Pm.h)("lobbyLeaderboardRows"), Rm = (0, Pm.h)("hiddenPlayerNames"), lm = (0, Tm.l)(em), Nm = (0, um.x)() && null !== Um, Qm = (0, dm.useRef)(new Map), qm = (0, dm.useRef)(1), [, cm] = (0, dm.useReducer)((mm => mm + 1), 0);
      (0, dm.useEffect)((() => (0, Lm.c)(cm)), []);
      const Xm = (0, dm.useMemo)((() => Um ? ["name", ...Um] : Object.keys(null !== hm && void 0 !== hm ? hm : {}).filter((mm => !0 !== hm[mm].hidden))), [hm, Um]);
      if (!hm) return null;
      const tm = Object.keys(hm);
      tm.sort(((mm, Hm) => hm[mm].sortPriority - hm[Hm].sortPriority));
      const jm = [...am.ids];
      jm.sort(((mm, Hm) => {
        var Um, dm;
        const xm = null === (Um = km[mm]) || void 0 === Um ? void 0 : Um.values,
          Am = null === (dm = km[Hm]) || void 0 === dm ? void 0 : dm.values;
        if (!xm || !Am) return 0;
        for (const Dm of tm) {
          const mm = xm[Dm],
            Hm = Am[Dm];
          let Um = 0;
          if ("string" == typeof mm && "string" == typeof Hm ? Um = mm.localeCompare(Hm) : "number" == typeof mm && "number" == typeof Hm ? Um = mm - Hm : "number" == typeof mm && "string" == typeof Hm ? Um = 1 : "string" == typeof mm && "number" == typeof Hm && (Um = -1), Um) return Um * ("ascending" === hm[Dm].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const Zm = mm => {
        var Hm, Um;
        return null === (Hm = km[mm]) || void 0 === Hm || null === (Um = Hm.values) || void 0 === Um ? void 0 : Um[Dm.B.team]
      };
      let Sm, rm = [jm];
      if (Hm) {
        const mm = mm => {
            const Hm = "object" === typeof mm ? [mm].flat() : [String(mm)];
            return function(mm, Hm) {
              let Um = .65 * Math.max(...mm.split("\n").map((mm => mm.length)));
              for (const xm of Hm)
                if ("object" === typeof xm && "icon" in xm) Um += 1.8;
                else if ("object" === typeof xm && "entityName" in xm) {
                var dm;
                Um += 1.35 * (null !== (dm = xm.ranks) && void 0 !== dm ? dm : []).filter((mm => Im.k[mm].visible)).length
              } else(0, sm.Vb)(xm) && (Um += (0, Mm.p)(xm, 16).width / 16 + .7);
              return Um
            }((0, bm.c)(xm, Hm, Rm), Hm)
          },
          Hm = Xm.reduce(((Hm, Um) => {
            var dm, xm;
            const Am = jm.map((Hm => {
                var dm, xm, Am;
                return mm("name" === Um ? Km(am.byId[Hm], km[Hm]) : null !== (dm = null === (xm = km[Hm]) || void 0 === xm || null === (Am = xm.values) || void 0 === Am ? void 0 : Am[Um]) && void 0 !== dm ? dm : "")
              })),
              Dm = Math.max(null !== (dm = Qm.current.get(Um)) && void 0 !== dm ? dm : 0, mm(null !== (xm = hm[Um].displayName) && void 0 !== xm ? xm : ""), ...Am);
            return Qm.current.set(Um, Dm), Hm + function(mm, Hm) {
              return ("name" === mm ? Math.min(2 + Math.max(Hm, .65 * pm.h), 32) : Math.min(Hm, 24)) + 1
            }(Um, Dm)
          }), 0);
        Um ? rm = function(mm, Hm, Um) {
          const dm = new Map;
          for (const Am of mm) {
            var xm;
            const mm = Hm(Am);
            dm.set(mm, [...null !== (xm = dm.get(mm)) && void 0 !== xm ? xm : [], Am])
          }
          return [...dm.values()].sort(((mm, Hm) => Number(Hm.includes(Um)) - Number(mm.includes(Um))))
        }(jm, Zm, am.localId) : (rm = function(mm, Hm, Um, dm) {
          const xm = Math.min(dm, Math.round(mm.length / 5)),
            Am = Math.max(xm, Math.round(mm.length / 7)),
            Dm = Math.max(1, Math.min(Am, Math.floor(Um / Hm)));
          return Array.from({
            length: Dm
          }, ((Hm, Um) => mm.slice(Math.ceil(Um * mm.length / Dm), Math.ceil((Um + 1) * mm.length / Dm))))
        }(jm, Hm, lm, qm.current), qm.current = rm.length);
        const dm = rm.map((mm => mm.length));
        Sm = {
          "--rows": Math.max(1, Nm ? jm.length : Math.max(...dm)),
          "--headings": Nm ? rm.length : 1,
          "--tablesEms": (Nm ? 1 : rm.length) * Hm
        }
      }
      const gm = mm => {
          var Hm;
          const Um = mm.includes(am.localId),
            dm = mm.length,
            Am = 1 === dm ? xm("lobbyManage:playerCountOne") : xm("lobbyManage:playerCount", {
              count: String(dm)
            });
          return (0, nm.jsxs)(nm.Fragment, {
            children: [(0, nm.jsx)("b", {
              children: (0, nm.jsx)(Cm.d, {
                text: null !== (Hm = Zm(mm[0])) && void 0 !== Hm ? Hm : ""
              })
            }), Um && xm("lobbyManage:yourTeam"), Um && !Nm && " \u2022 ", !(Um && Nm) && Am]
          })
        },
        ym = mm => Xm.map((Hm => {
          var dm;
          const xm = null !== Um && "name" === Hm;
          return {
            key: Hm,
            header: (0, nm.jsxs)("div", {
              className: Am()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === Hm
              }),
              children: [xm && gm(mm), !xm && (0, nm.jsx)(Cm.d, {
                text: null !== (dm = hm[Hm].displayName) && void 0 !== dm ? dm : ""
              })]
            })
          }
        })),
        Em = Bm.c.lobbyLeaderboardInfo.name.displayName,
        Vm = !Um && 1 === Xm.length && hm[Xm[0]].displayName === Em;
      return (0, nm.jsx)("div", {
        className: Am()("LobbyLeaderboard", {
          FillsPage: Hm,
          NoHeadings: Vm,
          ByTeam: Um,
          Stacked: Nm
        }),
        children: (0, nm.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: Sm,
          children: rm.map(((mm, Hm) => {
            var dm;
            return (0, nm.jsx)(Jm.e, {
              columns: ym(mm),
              style: Um ? {
                "--team": null === (dm = km[mm[0]]) || void 0 === dm ? void 0 : dm.colour
              } : void 0,
              rows: mm,
              getRowKey: mm => mm,
              renderRow: mm => {
                const Hm = am.byId[mm];
                return (0, nm.jsx)(om, {
                  playerId: mm,
                  player: Hm,
                  row: km[mm],
                  columnKeys: Xm,
                  inTeamTable: null !== Um,
                  isOtherPlayer: mm !== am.localId,
                  isFriend: (0, Lm.f)(Hm.name, Rm),
                  hiddenNames: Rm
                })
              }
            }, Hm)
          }))
        })
      })
    }))
  },
  43481: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm
    });
    var dm = Um(151),
      xm = Um(1471);

    function Am(mm, Hm, Um) {
      return Hm.map((Hm => {
        if ("string" === typeof Hm) return Hm;
        const dm = "str" in Hm ? Hm.str : Hm;
        return "string" === typeof dm ? dm : "entityName" in dm ? dm.entityName : "translationKey" in dm ? mm(dm.translationKey, (0, xm.v)(dm.params, Um)) : ""
      })).join("")
    }

    function Dm(mm, Hm, Um, Am, Dm) {
      return Dm - Am < 6e4 ? mm(`${Um}JustNow`) : mm(Um, {
        time: (0, dm.O)((0, xm.s)(Hm, Um), Am, Dm)
      })
    }
  },
  43411: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Km,
      f: () => Mm
    });
    var dm = Um(4781),
      xm = Um(1934),
      Am = Um(50),
      Dm = Um(43418),
      Bm = Um(4723),
      Pm = Um(1592),
      Lm = Um(2704),
      Fm = Um(2660),
      hm = Um(1946),
      bm = Um(1471),
      am = Um(43426),
      km = Um(1319),
      Rm = Um.n(km),
      lm = Um(1748),
      Im = Um(14),
      Nm = Um(1844),
      sm = Um(1559),
      pm = Um(1361);
    const Mm = "SleepingOverlay";

    function Km() {
      const {
        t: mm
      } = (0, bm.I)(), {
        hideAds: Hm
      } = (0, Im.l)(["hideAds"]), [Um, km] = (0, Am.useState)(!1), [Km, qm] = (0, Am.useState)(null), [cm, Xm] = (0, Am.useState)(1), [tm, jm] = (0, Am.useState)(!1), [Zm, Cm] = (0, Am.useState)(!1), nm = Zm || Hm, om = (0, Am.useRef)(0), zm = (0, Am.useRef)(!1), Jm = (0, Am.useRef)(!1), um = (0, Am.useRef)(), Tm = (0, Am.useRef)(null);

      function em() {
        const mm = Zm ? "Rested Speed" : null;
        Lm.gameBridge.send("wakeUp", nm ? null !== Km && void 0 !== Km ? Km : mm : null), Tm.current = null, km(!1), qm(null), Xm(1), jm(!1), Cm(!1)
      }

      function Sm() {
        return !tm && (em(), !0)
      }
      return (0, xm.e)("PlayerPhysicsTypeUpdate", (mm => {
        mm !== Tm.current && (Tm.current = mm, mm === Dm.r.SLEEPING ? (Jm.current || (om.current = Lm.gameBridge.lookup("cameraZoom", null), Jm.current = !0), zm.current = !0, Lm.gameBridge.send("setCameraZoom", 3), km(!0), Xm(function() {
          for (const mm of Lm.gameBridge.lookup("blocksStandingOn", null)) {
            if (am.c.leafBeds.includes(mm)) return console.log(`Found leaf bed: ${mm}`), 1;
            if (am.c.woolBeds.includes(mm)) return console.log(`Found woold bed: ${mm}`), 2;
            if (am.c.strongBeds.includes(mm)) return console.log(`Found strong bed ${mm}`), 3
          }
          return 1
        }())) : (Jm.current = !1, km(!1), qm(null), Xm(1)))
      })), (0, Am.useEffect)((() => () => {
        (0, Pm.u)(Mm)
      }), []), (0, Am.useEffect)((() => {
        Um ? (0, Pm.x)(Mm) : ((0, Pm.u)(Mm), zm.current && (Lm.gameBridge.send("setCameraZoom", om.current), zm.current = !1))
      }), [Um]), (0, sm.v)("overlay", um, Sm, Um), (0, pm.jsx)(dm.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Um,
        timeout: 300,
        nodeRef: um,
        unmountOnExit: !0,
        children: (0, pm.jsx)("div", {
          ref: um,
          "data-click-sound": "off",
          onClick: mm => {
            Sm() && mm.stopPropagation()
          },
          children: (0, pm.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [Hm && (0, pm.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: mm("classicGame:chooseARestedPerk")
            }), (0, pm.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Bm.f.map((Um => (0, pm.jsxs)(Qm, {
                restedEffect: Um,
                gh: Km,
                setChosenRestedEffect: qm,
                canClear: Hm,
                children: [(0, pm.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: Um
                    }]
                  }), Bm.e[Um].shortName]
                }), (0, pm.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: mm(Bm.e[Um].description, {
                    time: Bm.e[Um].effectLevelDurations[cm] / 6e4
                  })
                })]
              }, Um)))
            }), (0, pm.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pm.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pm.jsxs)(hm.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: mm => {
                  nm ? em() : (jm(!0), (0, lm.mb)((() => {
                    jm(!1), Cm(!0)
                  }), !0)), mm.stopPropagation()
                },
                loading: tm,
                children: [!nm && (0, pm.jsxs)(pm.Fragment, {
                  children: [(0, pm.jsx)(Nm.d, {
                    name: "film"
                  }), " ", mm("classicGame:watchAdToGetRestedPerk")]
                }), nm && mm("classicGame:wakeUp")]
              }), (0, pm.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pm.jsx)("div", {
                  className: Rm()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === cm
                  }),
                  children: (0, pm.jsx)(Fm.d, {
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
    const Qm = (0, Am.memo)((function(mm) {
      let {
        children: Hm,
        restedEffect: Um,
        gh: dm,
        setChosenRestedEffect: xm,
        canClear: Am
      } = mm;
      return Um === dm ? (0, pm.jsx)(hm.h, {
        onClick: mm => {
          Am && xm(null), mm.stopPropagation()
        },
        children: Hm
      }) : (0, pm.jsx)(hm.e, {
        onClick: mm => {
          xm(Um), mm.stopPropagation()
        },
        children: Hm
      })
    }))
  },
  43147: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      g: () => km,
      i: () => sm,
      j: () => Im,
      k: () => Nm,
      n: () => lm,
      p: () => am
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(43141),
      Bm = Um(17),
      Pm = Um(4943),
      Lm = Um(1556),
      Fm = Um(7033),
      hm = Um(43151),
      bm = Um(1361);

    function am(mm, Hm) {
      const Um = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => (Dm.m.set(mm, Um.current, Hm), () => {
        Dm.m.set(mm, null)
      })), [mm, Hm]), Um
    }
    const km = {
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
      Rm = (0, dm.forwardRef)((function(mm, Hm) {
        let {
          slot: Um,
          canvasZone: xm = !1,
          lit: Dm = !1,
          label: Pm,
          className: Lm,
          children: hm,
          ...am
        } = mm;
        return (0, dm.useEffect)((() => (Bm.l.Oh(Fm.e), Fm.q)), []), (0, bm.jsx)("div", {
          ref: Hm,
          className: Am()("TouchKeyHit", `TouchSlot${Um}`, Lm, {
            CanvasZone: xm
          }),
          ...am,
          children: (0, bm.jsxs)("div", {
            className: Am()("TouchKey", {
              Lit: Dm,
              Labelled: void 0 !== Pm
            }),
            children: [hm, void 0 !== Pm && (0, bm.jsx)("span", {
              className: "TouchKeyLabel",
              children: Pm
            })]
          })
        })
      }));

    function lm(mm, Hm) {
      (0, dm.useEffect)((() => () => {
        Hm.current && (Hm.current = !1, (0, Pm.p)(mm, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Im(mm) {
      const Hm = Hm => Um => {
        (0, Lm.e)(Um.currentTarget, Hm), mm(Hm, Um.nativeEvent)
      };
      return {
        onPointerDown: Hm(!0),
        onPointerUp: Hm(!1),
        onPointerCancel: Hm(!1)
      }
    }

    function Nm(mm, Hm) {
      const Um = (0, dm.useRef)(!1);
      lm(mm, Um);
      const xm = (0, dm.useRef)(null),
        Am = (Hm, dm) => {
          Hm && Um.current && (0, Pm.p)(mm, !1, dm), Um.current = Hm, (0, Pm.p)(mm, Hm, dm)
        },
        Dm = () => {
          Um.current && (xm.current && (0, Lm.e)(xm.current, !1), Am(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, dm.useEffect)((() => {
        Hm || Dm()
      }), [Hm]);
      const Bm = (0, hm.e)(Dm, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: xm,
        handlers: {
          ...Bm,
          ...Im(Am)
        }
      }
    }

    function sm(mm, Hm) {
      return mm.filter((mm => null !== mm)).slice(0, Hm.length).map(((mm, Um) => {
        const xm = Hm[Um];
        return (0, bm.jsx)(dm.Fragment, {
          children: mm.render(xm)
        }, `${mm.id}:${xm}`)
      }))
    }
  },
  8679: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        columns: Hm,
        rows: Um,
        getRowKey: xm,
        renderRow: Bm,
        className: Pm,
        style: Lm
      } = mm;
      return (0, Dm.jsxs)("table", {
        className: Am()("Table", Pm),
        style: Lm,
        children: [(0, Dm.jsx)("thead", {
          children: (0, Dm.jsx)("tr", {
            children: Hm.map((mm => (0, Dm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, Dm.jsx)("tbody", {
          children: Um.map(((mm, Hm) => (0, Dm.jsx)(dm.Fragment, {
            children: Bm(mm, Hm)
          }, xm(mm))))
        })]
      })
    }
  },
  43083: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Bm,
      f: () => Lm
    });
    var dm = Um(50);
    const xm = new Set,
      Am = new Set;

    function Dm() {
      for (const mm of Am) mm()
    }

    function Bm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, dm.useEffect)((() => mm ? function() {
        const mm = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return xm.add(mm), Dm(), () => {
          xm.delete(mm) && Dm()
        }
      }(Hm) : void 0), [mm, Hm]), (0, dm.useEffect)((() => {
        mm && Dm()
      }), [mm, Um])
    }

    function Pm() {
      const mm = [];
      for (const {
          element: Um
        }
        of xm) {
        var Hm;
        if (null === Um) return {
          anywhere: !0,
          boxes: []
        };
        const dm = null === (Hm = Um.current) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect();
        dm && dm.width > 0 && mm.push(dm)
      }
      return {
        anywhere: !1,
        boxes: mm
      }
    }

    function Lm(mm) {
      return Am.add(mm), () => {
        Am.delete(mm)
      }
    }
  },
  43204: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(50),
      xm = Um(13597),
      Am = Um(2755);

    function Dm(mm) {
      (0, Am.b)("shotDamageToShow", mm);
      const Hm = (0, dm.useRef)(mm);
      (0, dm.useLayoutEffect)((() => {
        Hm.current = mm
      })), (0, dm.useEffect)((() => (0, xm.o)((() => {
        Hm.current()
      }))), [])
    }
  },
  43151: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50);
    const xm = new Set;

    function Am(mm) {
      const Hm = new Set(Array.from(mm.touches, (mm => mm.identifier)));
      for (const Um of xm) {
        for (const mm of Um.ids) Hm.has(mm) || Um.ids.delete(mm);
        if (0 === Um.ids.size) {
          xm.delete(Um);
          Um.pressesOnPointerDown && "touchstart" === mm.type && Array.from(mm.changedTouches).some((mm => mm.target instanceof Node && Um.element.contains(mm.target))) || Um.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Bm of ["touchstart", "touchmove"]) window.addEventListener(Bm, Am, {
        capture: !0,
        passive: !0
      });

    function Dm(mm) {
      let {
        pressesOnPointerDown: Hm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = (0, dm.useRef)(mm);
      Um.current = mm;
      const Am = (0, dm.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Hm,
        release: () => {
          Um.current()
        }
      });
      (0, dm.useEffect)((() => {
        const mm = Am.current;
        return () => {
          xm.delete(mm), mm.ids.clear()
        }
      }), []);
      const Dm = mm => {
        const Hm = Am.current;
        for (const Um of Array.from(mm.changedTouches)) Hm.ids.delete(Um.identifier);
        0 === Hm.ids.size && xm.delete(Hm)
      };
      return {
        onTouchStart: mm => {
          const Hm = Am.current;
          Hm.element = mm.currentTarget;
          for (const Um of Array.from(mm.changedTouches)) Um.target instanceof Node && mm.currentTarget.contains(Um.target) && Hm.ids.add(Um.identifier);
          Hm.ids.size > 0 && xm.add(Hm)
        },
        onTouchEnd: Dm,
        onTouchCancel: Dm
      }
    }
  },
  43173: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      g: () => xm,
      k: () => Am
    });
    var dm = Um(50);

    function xm(mm) {
      return Bm(mm, Pm)
    }

    function Am(mm) {
      return Bm(mm, Lm)
    }

    function Dm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function Bm(mm, Hm) {
      const [, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if (0 === mm) return;
        const dm = window.setInterval((() => {
          const dm = Hm(mm);
          Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
            endsAt: mm,
            value: dm
          }))
        }), 250);
        return () => {
          window.clearInterval(dm)
        }
      }), [mm, Hm]), Hm(mm)
    }

    function Pm(mm) {
      return (mm - performance.now()) / 1e3
    }

    function Lm(mm) {
      return Math.max(0, Math.ceil(Pm(mm)))
    }
  },
  43240: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2317),
      Bm = Um(1946),
      Pm = Um(1957),
      Lm = Um(1844),
      Fm = Um(1361);

    function hm(mm) {
      let {
        label: Hm,
        icon: Um,
        placeholder: xm,
        onSubmit: hm
      } = mm;
      const bm = (0, dm.useRef)(null),
        [am, km] = (0, dm.useState)(""),
        [Rm, lm] = (0, dm.useState)("Enter"),
        [Im, Nm] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        if ("Success" !== Rm && "Error" !== Rm) return;
        const mm = setTimeout((() => {
          "Success" === Rm && bm.current && (bm.current.value = "", km("")), lm("Enter")
        }), "Success" === Rm ? 1e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Rm]);
      const sm = () => {
        const mm = am.trim();
        "" !== mm && "Enter" === Rm && (lm("Loading"), hm(mm).then((mm => {
          bm.current && ("error" in mm ? null === mm.error ? lm("Enter") : (Nm(mm.error), lm("Error")) : lm("Success"))
        })))
      };
      return (0, Fm.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: mm => {
          mm.target === bm.current && "Escape" !== mm.key && mm.stopPropagation()
        },
        children: [(0, Fm.jsxs)("div", {
          className: Am()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Rm}`),
          children: ["Loading" === Rm && (0, Fm.jsx)(Pm.e, {}), "Success" === Rm && (0, Fm.jsx)(Lm.d, {
            name: "check"
          }), "Error" === Rm && Im]
        }), (0, Fm.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Fm.jsx)(Dm.b, {
            className: "PlayerSearchInput",
            domRef: bm,
            maxLength: 32,
            placeholderText: xm,
            ariaLabel: xm,
            stopPropagation: !1,
            onValueChange: mm => {
              km(mm)
            },
            onEnter: sm
          }), (0, Fm.jsxs)(Bm.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Rm || "" === am.trim(),
            onClick: sm,
            children: [(0, Fm.jsx)(Lm.d, {
              name: Um
            }), " ", Hm]
          })]
        })]
      })
    }
  },
  43222: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(1361);
    const Lm = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Fm = ["unlisted", "public", "whitelist", "private"];

    function hm(mm) {
      let {
        visibility: Hm,
        onPick: Um
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)(), hm = (0, dm.useRef)([]);
      return (0, Pm.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": xm("worldSocial:whoCanJoin"),
        children: Fm.map(((mm, dm) => {
          const Dm = mm === Hm;
          return (0, Pm.jsxs)("button", {
            ref: mm => {
              hm.current[dm] = mm
            },
            type: "button",
            className: Am()("WorldSocialTile", {
              WorldSocialTileSelected: Dm
            }),
            "aria-pressed": Dm,
            tabIndex: Dm ? 0 : -1,
            onKeyDown: mm => {
              ((mm, Hm) => {
                const Um = "ArrowRight" === mm.key || "ArrowDown" === mm.key ? 1 : "ArrowLeft" === mm.key || "ArrowUp" === mm.key ? -1 : 0;
                var dm;
                0 !== Um && (mm.preventDefault(), null === (dm = hm.current[(Hm + Um + Fm.length) % Fm.length]) || void 0 === dm || dm.focus())
              })(mm, dm)
            },
            onClick: () => {
              Um(mm)
            },
            children: [(0, Pm.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Pm.jsx)(Bm.d, {
                name: Lm[mm]
              })
            }), (0, Pm.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Pm.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: xm(`worldSocial:${mm}`)
              }), (0, Pm.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: xm(`worldSocial:${mm}Description`)
              })]
            })]
          }, mm)
        }))
      })
    }
  },
  43233: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm
    });
    var dm = Um(1471),
      xm = Um(3979),
      Am = Um(7428),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        Rb: Hm,
        children: Um,
        ...Bm
      } = mm;
      const {
        t: Pm
      } = (0, dm.I)();
      return (0, Dm.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          Hm.onChange(!Hm.on)
        },
        children: (0, Dm.jsx)(xm.f, {
          ...Bm,
          opensProfileCard: !1,
          children: (0, Dm.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: mm => {
              mm.stopPropagation()
            },
            children: [Um, (0, Dm.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Dm.jsx)(Am.b, {
                checked: Hm.on,
                disabled: !1,
                ariaLabel: Pm("worldSocial:letJoin", {
                  playerName: Bm.playerSocialPreview.name
                }),
                onChange: mm => {
                  Hm.onChange(mm.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43220: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Nm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(2202),
      Pm = Um(92),
      Lm = Um(14),
      Fm = Um(1972),
      hm = Um(6127),
      bm = Um(7343),
      am = Um(39895),
      km = Um(1946),
      Rm = Um(1844),
      lm = Um(1544),
      Im = Um(1361);

    function Nm(mm) {
      let {
        worldCode: Hm,
        message: Um,
        discordInvite: xm,
        pending: Nm
      } = mm;
      const {
        t: sm
      } = (0, Dm.I)(), {
        isTouchScreen: pm
      } = (0, Lm.l)(["isTouchScreen"]), [Mm] = (0, dm.useState)(pm), Km = Pm.featureFlags.canUseInviteLinks || (0, hm.d)(), Qm = (0, am.j)(Km && null === Um), [qm, cm] = (0, hm.k)(), Xm = (0, dm.useRef)(null);
      if (null !== Um) return (0, Im.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Im.jsx)(Rm.d, {
          name: "lock"
        }), (0, Im.jsx)("span", {
          children: Um
        })]
      });
      const tm = Km ? Qm : Hm,
        jm = Mm && Km && (0, hm.e)(),
        Zm = mm => {
          null !== tm && (0, hm.g)(tm, {
            useShareSheet: mm,
            shareText: sm("socialBar:worldLinkShareText"),
            onOutcome: mm => {
              if ((0, Fm.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== mm || Km ? mm : "code"
                }), "copied" === mm) cm();
              else if ("failed" === mm) {
                var Hm;
                null === (Hm = Xm.current) || void 0 === Hm || Hm.focus(), Bm.h.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Im.jsxs)("div", {
        className: Am()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: jm
        }),
        children: [!Km && (0, Im.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: sm("worldSocial:worldCode")
        }), (0, Im.jsx)(lm.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Xm,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== tm && void 0 !== tm ? tm : "",
          "aria-label": sm(Km ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: mm => {
            mm.currentTarget.select()
          }
        }), (0, Im.jsxs)(km.d, {
          className: "WorldSocialCopy",
          disabled: Nm || null === tm,
          onClick: () => {
            Zm(!1)
          },
          children: [(0, Im.jsx)(Rm.d, {
            name: qm ? "check" : "copy"
          }), " ", sm(qm ? "general:copied" : "general:copy")]
        }), xm && (0, Im.jsxs)(km.d, {
          className: "WorldSocialCopy",
          disabled: Nm,
          onClick: bm.openDiscordInvite,
          children: [(0, Im.jsx)(Rm.d, {
            name: "user-plus"
          }), " ", sm("general:invite")]
        }), jm && (0, Im.jsxs)(km.d, {
          className: "WorldSocialShare",
          disabled: Nm || null === tm,
          onClick: () => {
            Zm(!0)
          },
          children: [(0, Im.jsx)(Rm.d, {
            name: "up-from-bracket"
          }), " ", sm("worldSocial:share")]
        })]
      })
    }
  },
  43227: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => am,
      c: () => bm,
      f: () => hm
    });
    var dm = Um(451),
      xm = Um(1471),
      Am = Um(2191),
      Dm = Um(3979),
      Bm = Um(3420),
      Pm = Um(1946),
      Lm = Um(43233),
      Fm = Um(1361);

    function hm(mm, Hm) {
      var Um;
      return {
        isError: !1,
        name: mm,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Hm && void 0 !== Hm ? Hm : {},
        nameColour: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.nameColour) && void 0 !== Um ? Um : dm.e,
        location: {
          status: "offline"
        }
      }
    }

    function bm(mm) {
      let {
        player: Hm,
        isFriend: Um = !1,
        status: dm,
        showLocation: Pm = void 0 === dm,
        Rb: hm,
        onSendFriendRequest: bm,
        actions: am,
        zIndex: km
      } = mm;
      const {
        t: Rm
      } = (0, xm.I)();
      let lm = dm;
      null !== hm && void 0 !== hm && hm.on && (lm = (0, Fm.jsxs)(Fm.Fragment, {
        children: [null !== dm && void 0 !== dm ? dm : (0, Fm.jsx)(Bm.c, {
          socialPreview: Hm
        }), (0, Fm.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Rm("worldSocial:canJoin")]
        })]
      }));
      const Im = {
        playerSocialPreview: Hm,
        isFriend: Um,
        hideFriendBadge: !0,
        onFriendRemoved: Um ? mm => {
          Am.d.removeFriendFromState(mm)
        } : void 0,
        status: lm,
        showLocation: Pm,
        onSendFriendRequest: bm,
        zIndex: km
      };
      return hm ? (0, Fm.jsx)(Lm.e, {
        ...Im,
        Rb: hm,
        children: am
      }) : (0, Fm.jsx)(Dm.f, {
        ...Im,
        opensProfileCard: !1,
        children: am || void 0
      })
    }

    function am(mm) {
      let {
        row: Hm,
        Rb: Um,
        canInvite: dm,
        pending: Am,
        invited: Dm,
        onInvite: Bm,
        zIndex: Lm
      } = mm;
      const {
        t: hm
      } = (0, xm.I)(), am = "online" === Hm.place ? Pm.d : Pm.e;
      return (0, Fm.jsx)(bm, {
        player: Hm.friend,
        isFriend: !0,
        status: "here" === Hm.place ? hm("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        Rb: Um,
        zIndex: Lm,
        actions: dm && (0, Fm.jsx)(am, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Am || Dm,
          onClick: Bm,
          ariaLabel: `${hm("worldSocial:invite")} ${Hm.friend.name}`,
          children: hm(Dm ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43211: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => Pm,
      i: () => am
    });
    var dm = Um(50),
      xm = Um(3240),
      Am = Um(2727),
      Dm = Um(1385),
      Bm = Um(2202);

    function Pm(mm) {
      const Hm = {
        lobbyName: mm,
        answer: null,
        response: xm.c.getSocialSettings(mm)
      };
      return Hm.response.then((mm => {
        Hm.answer = mm
      })), Hm
    }
    const Lm = new Map;

    function Fm(mm) {
      Lm.set(mm.lobbyName, mm)
    }
    const hm = new Map;

    function bm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Dm.userContextManager.peekCurrentUserContextOwner()) || void 0 === Hm ? void 0 : Hm.whamm) && void 0 !== mm ? mm : null
    }

    function am(mm) {
      const [Hm] = (0, dm.useState)((() => function(mm) {
        var Hm;
        const Um = null !== (Hm = Lm.get(mm)) && void 0 !== Hm ? Hm : null;
        return null !== Um && void 0 !== Um && Um.answer && "error" in Um.answer ? null : Um
      }(mm))), [Um] = (0, dm.useState)((() => function(mm, Hm) {
        if (null !== Hm && void 0 !== Hm && Hm.answer && "settings" in Hm.answer) return {
          settings: Hm.answer.settings,
          cached: !1
        };
        const Um = function(mm) {
          var Hm;
          if (!mm) return null;
          const Um = "owner" === mm.you.role || "coOwner" === mm.you.role;
          return {
            visibility: mm.visibility,
            canManage: Um,
            whitelist: Um ? [...null !== (Hm = mm.whitelist) && void 0 !== Hm ? Hm : []] : []
          }
        }(Am.c.get("lobbyManage"));
        if (Um) return {
          settings: Um,
          cached: !1
        };
        const dm = hm.get(mm),
          xm = bm(),
          Dm = dm && null !== xm && dm.account === xm && !dm.settings.canManage ? dm.settings : null;
        return {
          settings: Dm,
          cached: null !== Dm
        }
      }(mm, Hm))), [Dm, Pm] = (0, dm.useState)(Um.settings), [Fm, am] = (0, dm.useState)(null === Um.settings || Um.cached), [km, Rm] = (0, dm.useState)(!0), lm = (0, dm.useRef)(Dm);
      lm.current = Dm;
      const Im = (0, dm.useRef)(Um.cached),
        Nm = (0, dm.useRef)(0),
        sm = (0, dm.useRef)(0),
        pm = (0, dm.useRef)(!1),
        Mm = (0, dm.useRef)(!0),
        Km = (0, dm.useCallback)(((Hm, Um) => {
          Im.current = !1, null !== Um && Um === bm() && hm.set(mm, {
            account: Um,
            settings: Hm
          })
        }), [mm]),
        Qm = (0, dm.useCallback)((async Hm => {
          const Um = ++Nm.current,
            dm = bm(),
            Am = await (null !== Hm && void 0 !== Hm ? Hm : xm.c.getSocialSettings(mm));
          Mm.current && Um === Nm.current && (Rm(!1), am(!1), "error" in Am ? Im.current && (Im.current = !1, hm.delete(mm), lm.current = null, Pm(null)) : (Km(Am.settings, dm), Pm(Am.settings)))
        }), [mm, Km]),
        qm = (0, dm.useCallback)((() => {
          Rm(!0), Qm()
        }), [Qm]),
        cm = (0, dm.useCallback)((() => {
          sm.current > 0 ? pm.current = !0 : Qm()
        }), [Qm]);
      (0, dm.useEffect)((() => (Mm.current = !0, Lm.delete(mm), Rm(!0), Qm(null === Hm || void 0 === Hm ? void 0 : Hm.response), () => {
        Mm.current = !1
      })), [Qm, mm, Hm]);
      const Xm = mm => {
        Nm.current++, Im.current = !1, Rm(!1), am(!1), lm.current = mm, Pm(mm)
      };
      return {
        settings: Dm,
        unconfirmed: Fm,
        loading: km,
        retry: qm,
        refresh: cm,
        change: async function(Hm, Um) {
          let {
            quiet: dm = !1,
            onAnswer: Am
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Dm = lm.current;
          if (null === Dm) return !1;
          const Pm = bm();
          Xm(Um(Dm)), sm.current > 0 && (pm.current = !0), sm.current++;
          const Lm = await xm.c.setSocialSettings(mm, Hm);
          sm.current--;
          const Fm = !("error" in Lm);
          if (!Mm.current) return Fm;
          if (null === Am || void 0 === Am || Am(Lm), dm);
          else if ("error" in Lm) Bm.h.showMessage({
            translationKey: Lm.error
          });
          else
            for (const mm of Lm.notFound) Bm.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: mm
              }
            });
          if (sm.current > 0) return Fm;
          const hm = pm.current;
          return pm.current = !1, !hm && "settings" in Lm ? (Km(Lm.settings, Pm), Xm(Lm.settings)) : (hm || Xm(Dm), Qm()), Fm
        }
      }
    }
  },
  43216: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      const Um = Hm.toLowerCase();
      for (const dm of mm)
        if (dm.toLowerCase() === Um) return !0;
      return !1
    }

    function xm(mm, Hm, Um) {
      const xm = [],
        Am = [],
        Dm = [];
      for (const Bm of mm) !Bm.isError && Bm.name && ("inGame" === Bm.location.status && Bm.location.inLobbyName === Hm || dm(Um, Bm.name) ? Am.push({
        friend: Bm,
        place: "here"
      }) : "offline" === Bm.location.status ? Dm.push({
        friend: Bm,
        place: "offline"
      }) : xm.push({
        friend: Bm,
        place: "online"
      }));
      return [...xm, ...Am, ...Dm]
    }

    function Am(mm, Hm, Um) {
      const xm = [],
        Am = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
      for (const Dm of [...Am, ...Hm]) dm(xm, Dm) || dm(Um, Dm) || xm.push(Dm);
      return xm
    }

    function Dm(mm, Hm) {
      return null === mm || void 0 === mm || !mm.canManage || dm(mm.whitelist, Hm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
    }

    function Bm(mm) {
      if (null === mm) return !0;
      const {
        visibility: Hm
      } = mm;
      return "public" === Hm || "unlisted" === Hm || "whitelist" === Hm && mm.canManage
    }

    function Pm(mm, Hm, Um) {
      if (Um) {
        const Um = Hm.filter((Hm => !dm(mm.whitelist, Hm)));
        return {
          ...mm,
          whitelist: [...mm.whitelist, ...Um]
        }
      }
      return {
        ...mm,
        whitelist: mm.whitelist.filter((mm => !dm(Hm, mm)))
      }
    }

    function Lm(mm, Hm) {
      const Um = [];
      for (let dm = 0; dm < mm.length; dm += Hm) Um.push(mm.slice(dm, dm + Hm));
      return Um
    }
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      j: () => xm,
      k: () => dm,
      n: () => Lm,
      p: () => Dm,
      t: () => Pm
    })
  },
  43157: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(1934);
    const Dm = "crouchKeyHint";

    function Bm(mm) {
      xm.l.Oh(Dm, mm)
    }

    function Pm() {
      const [mm, Hm] = (0, dm.useState)(!1), Um = (0, dm.useRef)(null);
      return (0, Am.e)("crouchKeyHint", (mm => {
        null !== Um.current && clearTimeout(Um.current), Hm(mm > 0), Um.current = mm > 0 ? setTimeout((() => {
          Hm(!1)
        }), mm) : null
      })), (0, dm.useEffect)((() => () => {
        null !== Um.current && clearTimeout(Um.current)
      }), []), mm
    }
  },
  43469: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      e: () => Dm,
      i: () => bm,
      k: () => Fm,
      n: () => Lm,
      q: () => Pm
    });
    var dm = Um(50),
      xm = Um(930);
    const Am = {
      frame: mm => {
        const Hm = requestAnimationFrame((() => {
          mm()
        }));
        return () => {
          cancelAnimationFrame(Hm)
        }
      },
      afterFrame: mm => {
        const Hm = setTimeout(mm, 0);
        return () => {
          clearTimeout(Hm)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Dm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.e,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = mm, this.page = Hm, this.onHiddenMount = Um, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (mm(), () => {}) : (Hm ? this.waiting.unshift(mm) : this.waiting.push(mm), this.schedule(), () => {
          const Hm = this.waiting.indexOf(mm);
          Hm >= 0 && (this.waiting.splice(Hm, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(mm) {
        this.finishing = !0, this.allMounted.length = 0;
        const Hm = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? mm() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Hm))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Hm() : this.page.afterFrame(Hm)
      }
      whenAllMounted(mm) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (mm(), () => {}) : (this.allMounted.push(mm), () => {
          const Hm = this.allMounted.indexOf(mm);
          Hm >= 0 && this.allMounted.splice(Hm, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Hm = performance.now();
        for (; this.waiting.length > 0 && mm() && (this.mountNext(), !(performance.now() - Hm >= 30)););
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
          Hm = !this.shown,
          Um = performance.now();
        try {
          mm()
        } finally {
          Hm && this.onHiddenMount(performance.now() - Um), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const mm of this.allMounted.splice(0)) mm()
        }
      }
      stop() {
        var mm, Hm, Um;
        null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null, null === (Hm = this.cancelFrame) || void 0 === Hm || Hm.call(this), this.cancelFrame = null, null === (Um = this.cancelAfterFrame) || void 0 === Um || Um.call(this), this.cancelAfterFrame = null
      }
    }
    let Bm = null;

    function Pm(mm) {
      return Bm = mm, () => {
        Bm === mm && (Bm = null)
      }
    }

    function Lm() {
      var mm;
      null === (mm = Bm) || void 0 === mm || mm.hurry()
    }

    function Fm(mm) {
      null !== Bm ? Bm.finish(mm) : mm()
    }
    const hm = (0, dm.createContext)(null);

    function bm(mm) {
      let {
        children: Hm,
        first: Um = !1
      } = mm;
      const xm = (0, dm.useContext)(hm),
        [Am, Dm] = (0, dm.useState)(null === xm);
      return (0, dm.useEffect)((() => {
        if (!Am && null !== xm) return xm.request((() => {
          Dm(!0)
        }), Um)
      }), [Um, Am, xm]), Am ? (0, dm.createElement)(dm.Fragment, null, Hm) : null
    }
  },
  43486: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am
    });
    var dm = Um(50),
      xm = Um(4965);

    function Am() {
      const mm = (0, xm.n)("lobbyLeaderboardInfo");
      return (0, dm.useMemo)((() => function(mm) {
        if (null === mm) return null;
        const Hm = Object.entries(mm),
          Um = Hm.filter((mm => {
            let [, Hm] = mm;
            return void 0 !== Hm
          }));
        if (Um.length === Hm.length) return mm;
        const dm = Object.fromEntries(Um),
          xm = Object.keys(mm).filter((mm => !Object.hasOwn(dm, mm)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${xm.join(", ")}`), dm
      }(mm)), [mm])
    }
  },
  43164: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(115),
      xm = Um(14),
      Am = Um(2755),
      Dm = Um(1748),
      Bm = Um(1997);

    function Pm() {
      const mm = (0, Bm.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Hm,
          review: Um
        } = (0, Am.h)("connectedGame");
      return () => {
        Um ? (0, Bm.navigateToHomePage)() : (0, Dm.ob)((() => {
          (0, xm.j)("inGameReplay"), mm((0, dm.c)(Hm))
        }), "video_start")
      }
    }
  },
  43198: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    const dm = [{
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

    function xm(mm, Hm, Um) {
      const xm = Math.abs(mm - Hm),
        Am = Date.now() - Um;
      for (const Dm of dm)
        if (mm < Dm.maxDist) return xm >= Dm.hardUpdateDist || Am > Dm.timeBetweenSoftChecks && xm >= Dm.softUpdateDist;
      return !1
    }
  },
  43454: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      f: () => bm
    });
    var dm = Um(469),
      xm = Um(25),
      Am = Um(10885);
    const Dm = "replayFileKeptForReload",
      Bm = "replayFileKeptForReloadAt",
      Pm = "replayFileKeptForReloadTab",
      Lm = 3e5,
      Fm = 5e3;
    async function hm(mm, Hm) {
      const Um = Date.now(),
        Am = {
          at: Um,
          bytes: mm,
          source: Hm
        },
        Lm = await Promise.race([(async () => await xm.e.setItem(Bm, Um) && xm.e.setItem(Dm, Am))(), (0, dm.P)(Fm).then((() => !1))]);
      Lm || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hm = {
        at: Um,
        Gh: Lm
      };
      xm.i.setItem(Pm, hm)
    }
    async function bm() {
      var mm;
      const Hm = xm.i.getItem(Pm);
      null !== Hm && xm.i.removeItem(Pm);
      const Um = Date.now(),
        dm = await xm.e.getItem(Bm),
        Fm = null !== Hm && Um - Hm.at <= Lm,
        hm = null !== Hm && dm === Hm.at;
      let bm = null;
      if (null !== dm && (hm || ("number" !== typeof dm || Um - dm > Lm)) && (bm = Fm && hm && Hm.Gh ? await xm.e.getItem(Dm) : null, await Promise.all([xm.e.removeItem(Bm), xm.e.removeItem(Dm)])), !Fm) return null;
      if ((null === (mm = bm) || void 0 === mm ? void 0 : mm.at) !== Hm.at) throw new Error(Am.c.replayNotKept.text);
      return {
        bytes: bm.bytes,
        source: bm.source
      }
    }
  },
  43450: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      i: () => Am,
      l: () => xm
    });
    const dm = [9];

    function xm(mm) {
      return dm.includes(mm)
    }

    function Am(mm) {
      return null !== mm && mm >= 3 && mm < dm[0]
    }
  },
  43442: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => Am,
      k: () => xm
    });
    const dm = [.25, .5, 1, 2, 4, 8, 16];

    function xm(mm, Hm) {
      const Um = dm;
      let xm = Um.indexOf(mm);
      return -1 === xm && (xm = Um.findIndex((Hm => Hm >= mm)), -1 === xm && (xm = Um.length - 1)), "up" === Hm ? Um[Math.min(xm + 1, Um.length - 1)] : Um[Math.max(xm - 1, 0)]
    }

    function Am(mm) {
      return mm <= dm[0]
    }

    function Dm(mm) {
      return mm >= dm[dm.length - 1]
    }
  },
  43087: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      e: () => km,
      f: () => Am,
      j: () => lm,
      k: () => Bm,
      m: () => bm,
      q: () => Pm,
      u: () => Im,
      x: () => Lm,
      z: () => am
    });
    var dm = Um(17),
      xm = Um(1762);
    const Am = "clientGameKillfeedChanged";
    let Dm = null;

    function Bm() {
      return (0, xm.d)() ? null : Dm
    }

    function Pm() {
      dm.l.Oh(Am)
    }

    function Lm(mm) {
      return Dm = mm, Pm(), () => {
        Dm === mm && (Dm = null, Pm())
      }
    }
    const Fm = "clientGameBesideCornerChanged";
    let hm = !1;

    function bm() {
      return !(0, xm.d)() && hm
    }

    function am() {
      return hm = !0, dm.l.Oh(Fm), () => {
        hm = !1, dm.l.Oh(Fm)
      }
    }
    const km = "clientGameHeldItemLabelChanged";
    let Rm = null;

    function lm() {
      return (0, xm.d)() ? null : Rm
    }

    function Im(mm) {
      return Rm = mm, dm.l.Oh(km), () => {
        Rm === mm && (Rm = null, dm.l.Oh(km))
      }
    }
  },
  43038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Dm,
      g: () => Pm,
      j: () => Lm
    });
    let dm = 0;
    const xm = new Set;

    function Am() {
      for (const mm of [...xm]) mm()
    }

    function Dm(mm) {
      let Hm = !0;
      dm++, 1 === dm && Am();
      const Um = () => {
        Hm && (Hm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Um), dm--, 0 === dm && Am())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Um() : null === mm || void 0 === mm || mm.addEventListener("abort", Um, {
        once: !0
      }), Um
    }

    function Bm(mm, Hm) {
      const Um = Dm(Hm);
      return mm.then(Um, Um), mm
    }

    function Pm() {
      return dm > 0
    }

    function Lm(mm) {
      return xm.add(mm), () => {
        xm.delete(mm)
      }
    }
  },
  39760: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      soundManager: () => Im,
      soundVolumes: () => Rm
    });
    var dm = Um(14223),
      xm = Um(8652),
      Am = Um(14212),
      Dm = Um(39766),
      Bm = Um(39786),
      Pm = Um(17),
      Lm = Um(14),
      Fm = Um(39775),
      hm = Um(14225),
      bm = Um(14233),
      am = Um(14215),
      km = Um(39778);
    const Rm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class lm {
      constructor(mm, Hm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
          src: [...(0, dm.u)(mm).src],
          pool: 15
        }), "sound")
      }
      play() {
        const mm = this._howl.play(Am.e);
        (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
        const Hm = {
          stop: () => {
            var Um;
            return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
          },
          fade: (Um, dm, xm) => {
            var Am;
            return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
          },
          rate: Um => {
            var dm;
            return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
          },
          setRelativeVolume: Um => {
            if (Um > 1) throw new Error("Volume should be <= 1");
            const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
              xm = this.liveHowl();
            return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
          }
        };
        return Hm
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Am.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const Im = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
        }))
      }
      play(mm, Hm) {
        const Um = this.loadSound(this.stereoSounds, mm).play();
        return Um.setRelativeVolume(Hm), Um
      }
      preload(mm) {
        const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
        if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
      }
      preloadAtIdle(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
        const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const xm of Um) this.idlePreloads.add(xm);
        const dm = this.idlePreloadGeneration;
        (0, hm.e)(Um, {
          ...Hm,
          Pm: () => dm !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (Hm) {
              return Promise.reject(Hm)
            }
          }
        })
      }
      loadSound(mm, Hm) {
        const Um = mm[Hm];
        if (Um) return Um;
        const xm = this.makeSound(mm, Hm);
        for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
          var Am;
          mm[Dm] || this.makeSound(mm, Dm)
        }
        return xm
      }
      makeSound(mm, Hm) {
        (0, am.i)(Hm);
        const Um = new lm(Hm, Lm.d.get("soundVolume"));
        return mm[Hm] = Um, Um
      }
      freeSoundsAfterGame() {
        (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  },
  42419: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Km,
      h: () => tm,
      j: () => jm,
      k: () => Zm
    });
    var dm = Um(42424),
      xm = Um(11470),
      Am = Um(11556),
      Dm = Um(42426),
      Bm = Um(42432),
      Pm = Um(42434),
      Lm = Um(11909),
      Fm = Um(12031),
      hm = Um(42441),
      bm = Um(12258),
      am = Um(11303),
      km = Um(12550),
      Rm = Um(42445),
      lm = Um(42453),
      Im = Um(12575),
      Nm = Um(42456),
      sm = Um(42459),
      pm = Um(151);
    const Mm = {
        redTeam: Am.f,
        blueTeam: lm.g,
        greenTeam: sm.g,
        yellowTeam: Im.e,
        cyanTeam: Pm.c,
        whiteTeam: am.faPlus,
        pinkTeam: Fm.e,
        grayTeam: hm.h,
        blackTeam: Rm.d,
        orangeTeam: Nm.e,
        lilacTeam: Dm.h,
        purpleTeam: bm.h,
        magentaTeam: Bm.d,
        brownTeam: dm.d,
        limeTeam: xm.faBolt,
        lightGrayTeam: Lm.f,
        lightBlueTeam: km.f
      },
      Km = Object.fromEntries(Object.values(Mm).map((mm => [Qm(mm), mm])));

    function Qm(mm) {
      return `team-${mm.iconName}`
    }
    const qm = new Map;
    for (const [Cm, nm] of Object.entries(Mm)) {
      const mm = Qm(nm),
        Hm = pm.q[Cm];
      Hm && qm.set(Hm.toLowerCase(), {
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
    let cm = !1;
    const Xm = new Set;

    function tm(mm) {
      if (mm !== cm) {
        cm = mm;
        for (const mm of Xm) mm()
      }
    }

    function jm(mm) {
      var Hm;
      return "string" === typeof mm && cm && null !== (Hm = qm.get(mm.toLowerCase())) && void 0 !== Hm ? Hm : null
    }

    function Zm(mm) {
      return Xm.add(mm), () => {
        Xm.delete(mm)
      }
    }
  },
  43265: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Am
    });
    var dm = Um(42539);
    let xm = null;

    function Am(mm) {
      xm = mm
    }

    function Dm() {
      const mm = xm;
      if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.xW)) return null;
      if ((0, dm.i)(mm)) return !1;
      try {
        return mm.xW()
      } catch (Hm) {
        return (0, dm.j)(mm, Hm), !1
      }
    }
  },
  42356: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => om,
      D: () => Xm,
      H: () => tm,
      L: () => Km,
      M: () => qm,
      e: () => nm,
      h: () => sm,
      j: () => Cm,
      n: () => cm,
      q: () => Mm,
      u: () => Qm,
      y: () => pm
    });
    var dm = Um(7810);
    const xm = 30,
      Am = 4,
      Dm = 10,
      Bm = 5,
      Pm = 3;
    let Lm = 0,
      Fm = [],
      hm = !1,
      bm = !1,
      am = null,
      km = !1,
      Rm = Number.NEGATIVE_INFINITY,
      lm = [],
      Im = [],
      Nm = [];

    function sm() {
      0 === Lm && (hm = !1, bm = !1, am = null, km = !1), Lm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, Lm--)
      }
    }

    function pm() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
        Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Lm + Fm.length === 0 && (hm = !1);
      const dm = {
        fps: Hm,
        costAware: null !== (mm = Um.costAware) && void 0 !== mm && mm
      };
      return dm.costAware && !Fm.some(jm) && (Im = []), Fm.push(dm), () => {
        const mm = Fm.indexOf(dm);
        mm >= 0 && Fm.splice(mm, 1)
      }
    }

    function Mm(mm) {
      mm && !bm && (bm = !0, am = performance.now())
    }

    function Km() {
      return am
    }

    function Qm(mm) {
      km = mm
    }

    function qm() {
      return km
    }

    function cm(mm) {
      hm = mm
    }

    function Xm() {
      return Lm > 0
    }

    function tm(mm) {
      if ((0, dm.c)(mm), Lm + Fm.length > 0) {
        const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
        if (hm || mm - Rm < function(mm, Hm) {
            return Math.max(1e3 / mm, Dm * Hm)
          }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
      }
      return Rm = mm, !0
    }

    function jm(mm) {
      return mm.costAware
    }

    function Zm() {
      return 0 === Lm && Fm.length > 0 && Fm.every(jm)
    }

    function Cm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
    }

    function nm(mm) {
      return lm.push(mm), () => {
        lm = lm.filter((Hm => Hm !== mm))
      }
    }

    function om(mm) {
      Zm() && (Im.push(mm), Im.length > Bm && Im.shift());
      for (const dm of Nm) dm.draws++, dm.costMs += mm, dm.maxMs = Math.max(dm.maxMs, mm);
      if (0 === lm.length) return;
      const Hm = lm;
      lm = [];
      for (const dm of Hm) try {
        dm()
      } catch (Um) {
        console.warn("[bloxd-previews] an after-draw callback threw", Um)
      }
    }
  },
  43430: (mm, Hm, Um) => {
    function dm(mm) {
      return mm.includes("Leaf Bed")
    }

    function xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !dm(mm)
    }

    function Am(mm) {
      return mm.includes(" Strongbed")
    }

    function Dm(mm) {
      return dm(mm) || xm(mm) || Am(mm)
    }
    Um.d(Hm, {
      c: () => Dm,
      g: () => dm,
      k: () => Am,
      m: () => xm
    })
  },
  43426: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm
    });
    var dm = Um(43430),
      xm = Um(10466);
    let Am = null;

    function Dm() {
      if (null !== Am) return Am;
      const mm = [],
        Hm = [],
        Um = [],
        Dm = [];
      for (const Am of Object.keys(xm.q))(0, dm.g)(Am) ? mm.push(Am) : (0, dm.m)(Am) && Hm.push(Am), (0, dm.k)(Am) && Um.push(Am), (Am.includes(" Bed Head") || Am.includes(" Strongbed Head")) && Dm.push(Am);
      return Am = {
        leafBeds: mm,
        woolBeds: Hm,
        strongBeds: Um,
        beds: [...mm, ...Hm, ...Um],
        bedHeads: Dm
      }, Am
    }
    const Bm = {
      get leafBeds() {
        return Dm().leafBeds
      },
      get woolBeds() {
        return Dm().woolBeds
      },
      get strongBeds() {
        return Dm().strongBeds
      },
      get beds() {
        return Dm().beds
      },
      get bedHeads() {
        return Dm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14853: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22938: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24911: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24916: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24921: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24926: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24935: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);