export const id = 111;
export const ids = [111, 279];
export const modules = {
  42625: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Yi,
      c: () => ri,
      g: () => gi,
      h: () => si,
      i: () => Ti,
      l: () => qi
    });
    var ei = Ui(80),
      Ri = Ui(96),
      Wi = Ui(4056),
      mi = Ui(4136),
      li = Ui(13315),
      Gi = Ui(2616),
      Ii = Ui(5220),
      vi = Ui(1653),
      Si = Ui(22),
      Pi = Ui(476),
      Di = Ui(1347),
      Zi = Ui(1928),
      Xi = Ui(13321),
      Qi = (Ui(42309), Ui(1366));
    const zi = Object.entries(Wi.f),
      Yi = 3e4;

    function di(ii) {
      return (0, Ii.d)("profileEffect_candyCanes2026" === ii && (0, mi.k)() ? `${ii} from pictures` : ii)
    }

    function si(ii) {
      return {
        index: ii,
        look: di(zi[ii][0]),
        asTile: !1
      }
    }

    function Oi() {
      return null === Gi.gameBridge.untilState("players") ? Gi.gameBridge.latest("players") : null
    }

    function ti(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oi();
      if ("all" === ii || Gi.gameBridge.latest("connectedGame").replay) return zi.map((ii => {
        let [ui] = ii;
        return ui
      }));
      if (null === ui) return [];
      const Ui = new Set;
      for (const Wi of ui.ids) {
        var ei, Ri;
        Ui.add(null === (ei = ui.byId[Wi]) || void 0 === ei || null === (Ri = ei.cosmetics) || void 0 === Ri ? void 0 : Ri.profileEffect)
      }
      return zi.flatMap((ii => {
        let [ui] = ii;
        return Ui.has(ui) ? [ui] : []
      }))
    }

    function Ti(ii) {
      var ui;
      const Ui = Oi(),
        ei = ti(ii, Ui).filter((ii => !(0, Ii.r)(di(ii)))),
        Ri = null === Ui ? void 0 : function(ii) {
          var ui, Ui, ei;
          return null === ii.localId ? void 0 : null !== (ui = null === (Ui = ii.byId[ii.localId]) || void 0 === Ui || null === (ei = Ui.cosmetics) || void 0 === ei ? void 0 : ei.profileEffect) && void 0 !== ui ? ui : void 0
        }(Ui),
        Wi = null !== (ui = ei.find((ii => ii === Ri))) && void 0 !== ui ? ui : ei[0];
      return void 0 === Wi ? void 0 : zi.findIndex((ii => {
        let [ui] = ii;
        return ui === Wi
      }))
    }

    function qi() {
      for (const [ii, [ui]] of zi.entries()) {
        const Ui = (0, Ii.d)(ui),
          ei = (0, Ii.r)(Ui) || (0, Ii.r)((0, Ii.k)(ui)),
          Ri = si(ii);
        if (Ri.look === Ui ? !ei : !(0, Ii.r)(Ri.look)) return Ri;
        if (!ei) return {
          index: ii,
          look: Ui,
          asTile: !0
        }
      }
    }

    function gi() {
      const [ii, ui] = (0, ei.useState)(null), Ui = (0, ei.useRef)((() => {})), Ri = (0, li.l)("chat effect", (ii => {
        const ei = "all" === (0, vi.p)("chatWarm") ? "all" : "present",
          Ri = (0, li.i)(Object.values(mi.e), Yi, {
            lowPriority: !0
          });
        let Wi = "drew",
          Gi = null,
          Zi = !1,
          Qi = !1,
          di = !1,
          Oi = !1,
          gi = !1;
        const ri = () => {
            var ii;
            if (Oi) return;
            Oi = !0;
            const ui = gi ? Wi : 0 === ti(ei).length ? "found no effect worn" : "drew in the join's waits";
            (0, Xi.B)("chat effect", ui, performance.now() - (null !== (ii = Gi) && void 0 !== ii ? ii : performance.now()))
          },
          ki = () => {
            di = !1, ri()
          },
          ji = () => {
            const ii = Ti(ei);
            if (void 0 !== ii) return {
              line: si(ii),
              why: "worn"
            };
            const ui = function() {
              const ii = (0, Di.x)(Si.c.get("menuStack"));
              return ii === Pi.r.CUSTOMISATION || ii === Pi.r.COSMETIC_SHOP || ii === Pi.r.SEASON_PASS
            }() ? qi() : void 0;
            return void 0 === ui ? void 0 : {
              line: ui,
              why: "menu"
            }
          },
          ni = () => {
            void 0 !== ji() ? (di = !0, ii.whenIdle((Ui => {
              const ei = ji();
              if (void 0 === ei) return Ui(), void ki();
              const {
                line: Ri,
                why: Wi
              } = ei;
              "menu" === Wi && ri();
              const mi = zi[Ri.index][0],
                li = performance.now();
              ui(Ri);
              const Gi = (0, Ii.v)(Ri.look);
              ii.afterFrames((() => {
                ui(null), Gi(), Ui(), gi = !0, Oi && (0, Xi.d)(mi, performance.now() - li, Wi), ni()
              }))
            }))) : ki()
          };
        Ui.current = () => {
          !Qi || di || ii.over() || ii.paused() || ni()
        }, ii.whenShown((() => {
          di = !1, Qi = !1, ui(null), Gi ??= performance.now(), Ri.then((ui => {
            ii.over() || ii.paused() || Qi || (Zi || (Zi = !0, Wi = "decoded" === ui ? "drew" : "drew, its pictures timed out", (0, Xi.g)(ei, ti("present"))), Qi = !0, Ui.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, ei.useEffect)((() => Gi.gameBridge.subscribe("players", (() => {
        Ui.current()
      }))), []), (0, Zi.h)("appManagerUpdated|menuStack", (() => {
        Ui.current()
      })), Ri && null !== ii ? (0, Qi.jsx)(ri, {
        ...ii
      }) : null
    }

    function ri(ii) {
      let {
        index: ui,
        asTile: Ui
      } = ii;
      const ei = zi[ui];
      if (void 0 === ei) return null;
      const [, Wi] = ei;
      return (0, Ri.createPortal)((0, Qi.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Qi.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Qi.jsx)(Wi, {
            className: Ui ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, Qi.jsx)("div", {
            className: "TextFromServer",
            children: (0, Qi.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42352: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => Yi,
      i: () => Di,
      l: () => si,
      p: () => Pi,
      t: () => di,
      w: () => zi
    });
    var ei = Ui(39285),
      Ri = Ui(4573),
      Wi = Ui(4575),
      mi = Ui(13175),
      li = Ui(1928),
      Gi = Ui(6951),
      Ii = Ui(80),
      vi = Ui(96),
      Si = Ui(1366);

    function Pi() {
      var ii;
      return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
        children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
      })
    }

    function Di(ii) {
      var ui;
      let {
        show: Ui
      } = ii;
      (0, li.i)(Ri.e, (0, Ri.u)());
      const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
      return (0, Ii.useEffect)((() => {
        var ii;
        Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
      }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
        showing: Ui,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gi || void 0 === Gi ? void 0 : Gi.content
      })
    }
    const Zi = new Map;

    function Xi(ii) {
      let ui = Zi.get(ii);
      return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
    }

    function Qi(ii) {
      let {
        placement: ui = "bottom"
      } = ii;
      const Ui = (0, Ii.useRef)(null);
      return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
        ref: Ui,
        id: `clientGameHud-${ui}`,
        style: {
          display: "contents"
        }
      })
    }

    function zi(ii) {
      return (0, Gi.g)(Xi(ii))
    }

    function Yi(ii) {
      let {
        children: ui,
        placement: Ui = "bottom"
      } = ii;
      const ei = zi(Ui);
      return ei ? (0, vi.createPortal)(ui, ei) : null
    }
    const di = new Gi.c;

    function si() {
      const ii = (0, Gi.g)(di);
      return (0, Si.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ii ? void 0 : {
          "--top-hud-floor": `${ii}px`
        },
        children: (0, Si.jsx)(Qi, {
          placement: "topCentre"
        })
      })
    }
  },
  42267: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ji,
      e: () => gi,
      g: () => ri,
      i: () => Ti,
      k: () => qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(5275),
      li = Ui(476),
      Gi = Ui(4538),
      Ii = Ui(6760),
      vi = Ui(31),
      Si = Ui(2633),
      Pi = Ui(45),
      Di = Ui(2659),
      Zi = Ui(22),
      Xi = Ui(2586),
      Qi = Ui(1859),
      zi = Ui(13343),
      Yi = Ui(2603),
      di = Ui(1470),
      si = Ui(42273),
      Oi = Ui(1366);
    const ti = 7e3;

    function Ti() {
      const {
        loadingOverlayVisible: ii,
        menuStack: ui
      } = (0, Zi.j)(["loadingOverlayVisible", "menuStack"]), Ui = (0, Ii.h)();
      return ii || ui.length > 0 || Ui
    }

    function qi(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui;
      const Wi = (0, ei.useRef)({
        card: ii,
        ms: 0
      });
      (0, ei.useEffect)((() => {
        if (ui || null === ii) return;
        Wi.current.card !== ii && (Wi.current = {
          card: ii,
          ms: 0
        });
        const Ui = Wi.current,
          ei = performance.now(),
          mi = setTimeout((() => {
            Ri.current()
          }), ti - Ui.ms);
        return () => {
          clearTimeout(mi), Ui.ms += performance.now() - ei
        }
      }), [ui, ii])
    }
    const gi = (0, ei.memo)((function() {
      const {
        isTouchScreen: ii
      } = (0, Zi.j)(["isTouchScreen"]), ui = (0, Qi.v)();
      (0, mi.c)();
      const Ui = (0, Gi.o)("showBasicMovementControls"),
        [Ri, Ii] = (0, ei.useState)("movement"),
        Si = "movement" === Ri,
        Di = ui && !1 !== Ui;
      (0, ei.useEffect)((() => {
        "padActions" !== Ri || Di || Ii("done")
      }), [Ri, Di]);
      const Xi = Ti();
      qi("done" === Ri ? null : Ri, Xi, (() => {
        Ii("movement" === Ri && (0, Qi.l)() ? "padActions" : "done")
      }));
      const zi = Pi.i.getItem(li.sc) > 2,
        Yi = (!ii || ui) && Si && !1 !== Ui,
        di = "padActions" === Ri && Di,
        ti = (0, ei.useRef)(null);
      (0, si.d)(!zi && !Xi && Yi, ti), (0, si.d)(!zi && !Xi && di);
      const gi = !zi && Yi;
      return (0, ei.useEffect)((() => {
        gi && !Xi && vi.h.dS("controlsTutorialShown", "movement")
      }), [gi, Xi]), zi ? (0, Oi.jsx)(ni, {
        showingMovementControls: !1
      }) : (0, Oi.jsxs)(Oi.Fragment, {
        children: [Yi ? (0, Oi.jsxs)("div", {
          ref: ti,
          className: Wi()("ControlsTutorialDiv", {
            Covered: Xi
          }),
          children: [(0, Oi.jsx)(ri, {}), (0, Oi.jsx)(ji, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Oi.jsx)(ji, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, di && (0, Oi.jsx)(ki, {
          covered: Xi
        }), (0, Oi.jsx)(ni, {
          showingMovementControls: "done" !== Ri
        })]
      })
    }));

    function ri() {
      const ii = (0, Qi.v)();
      return (0, Oi.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Oi.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ii && (0, Oi.jsx)(Xi.c, {
          noaAction: "forward"
        }), !ii && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Oi.jsx)(Xi.c, {
              noaAction: "forward"
            })
          }), (0, Oi.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Oi.jsx)(Xi.c, {
              noaAction: "left"
            }), (0, Oi.jsx)(Xi.c, {
              noaAction: "backward"
            }), (0, Oi.jsx)(Xi.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ki(ii) {
      let {
        covered: ui
      } = ii;
      const {
        t: Ui
      } = (0, di.H)(), ei = (0, Gi.o)("useInventory");
      return (0, Oi.jsxs)("div", {
        className: Wi()("ControlsTutorialDiv", {
          Covered: ui
        }),
        children: [(0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== ei && (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Oi.jsx)(ji, {
          header: Ui("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ji(ii) {
      let {
        header: ui,
        noaAction: Ui
      } = ii;
      return (0, Oi.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Oi.jsx)("div", {
          className: "KeyHeader",
          children: ui
        }), (0, Oi.jsx)(Xi.c, {
          noaAction: Ui
        })]
      })
    }

    function ni(ii) {
      let {
        showingMovementControls: ui
      } = ii;
      const {
        isTouchScreen: Ui
      } = (0, Zi.j)(["isTouchScreen"]), Ri = (0, Qi.v)(), Wi = (0, Yi.d)("OpenShop"), [mi, li] = (0, ei.useState)(!1), Ii = `SeenShopControls|${(0,Di.i)("connectedGame",(ii=>ii.gameNameWithVariation))}`, Xi = () => (!(0, Qi.l)() || null !== (0, zi.d)("OpenShop")) && !Pi.i.getItem(Ii) && Si.e.get("shopInfo") && !ui, di = () => (li(!0), Pi.i.setItem(Ii, !0), (0, Qi.l)() || vi.h.dS("showShopTouchTutorial"), setTimeout((() => {
        li(!1)
      }), 7e3));
      (0, ei.useEffect)((() => {
        let ii;
        const ui = vi.h.subscribe("showShopTutorial", (() => {
          Xi() && (ii = di())
        }));
        return () => {
          clearTimeout(ii), vi.h.unsubscribe(ui)
        }
      }), [ui]);
      const si = (0, ei.useRef)();
      return (0, Gi.k)("currencyAmounts", (ii => {
        if (Xi()) {
          let Ui = !1;
          const ei = Si.e.get("shopInfo");
          for (const Ri in ei) {
            for (const Wi in ei[Ri].items) {
              var ui;
              const mi = ei[Ri].items[Wi];
              if (void 0 !== mi.currency && ii[mi.currency] && mi.cost <= ii[mi.currency].amount && (null === (ui = mi.hidden) || void 0 === ui || !ui)) {
                Ui = !0;
                break
              }
            }
            if (Ui) break
          }
          Ui && (si.current = di())
        }
      })), (0, ei.useEffect)((() => () => {
        clearTimeout(si.current)
      }), [ui]), !mi || Ri && !Wi ? null : (0, Oi.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ui && !Ri ? null : (0, Oi.jsx)(ji, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42255: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => oz
    });
    Ui(42249);
    var ei = Ui(2477),
      Ri = Ui(1970),
      Wi = Ui(80),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(42258),
      Ii = Ui(1928),
      vi = Ui(2579),
      Si = Ui(1366);

    function Pi() {
      const ii = 2e3,
        [ui, Ui] = (0, Wi.useState)(null),
        [ei, Ri] = (0, Wi.useState)(null),
        mi = (0, Wi.useRef)(null);
      (0, Ii.h)("showBottomMessage", (ui => {
        let {
          message: Ui,
          timeoutLength: ei = ii,
          type: Wi,
          raised: li
        } = ui;
        Ri({
          message: Ui,
          type: Wi,
          raised: li
        }), clearTimeout(mi.current), mi.current = setTimeout((() => {
          Ri(null)
        }), ei)
      })), (0, Ii.h)("hideBottomMessage", (ii => {
        Ri((ui => (null === ui || void 0 === ui ? void 0 : ui.message) === ii ? null : ui))
      })), (0, Ii.h)("showPermanentBottomMessage", (ii => {
        Ui(ii)
      })), (0, Wi.useEffect)((() => ((0, Gi.c)((() => {
        Ui(null)
      })), () => {
        clearTimeout(mi.current)
      })), []);
      const Pi = ei || ui;
      return Pi ? (0, Si.jsx)("div", {
        className: li()("BottomScreenMessage", Pi.type, {
          Raised: Pi.raised
        }),
        children: (0, Si.jsx)(vi.b, {
          text: Pi.message
        })
      }) : null
    }
    var Di = Ui(31),
      Zi = Ui(2616),
      Xi = Ui(2013),
      Qi = Ui(4541);

    function zi() {
      let ii;
      const ui = () => {
          clearTimeout(ii), ii = setTimeout((() => {
            Zi.gameBridge.latest("connectedGame").replay || (Di.h.dS("kickedForAfk"), Zi.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Xi.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Ui = () => {
          clearTimeout(ii)
        };
      return window.addEventListener("focus", Ui), window.addEventListener("blur", ui), () => {
        window.removeEventListener("blur", ui), window.removeEventListener("focus", Ui), clearTimeout(ii)
      }
    }
    var Yi = Ui(42267),
      di = Ui(22),
      si = Ui(4538),
      Oi = Ui(45),
      ti = Ui(1470);
    const Ti = "SeenSurvivalTouchArm";

    function qi() {
      return (0, Si.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Si.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const gi = (0, Wi.memo)((function() {
      const {
        t: ii
      } = (0, ti.H)(), ui = (0, Yi.i)(), [Ui, ei] = (0, Wi.useState)((() => !Oi.i.getItem(Ti))), Ri = (0, Wi.useRef)(0);
      if ((0, Wi.useEffect)((() => {
          if (!Ui || ui) return;
          Oi.i.setItem(Ti, !0);
          const ii = performance.now(),
            Wi = setTimeout((() => {
              ei(!1)
            }), 9e3 - Ri.current);
          return () => {
            clearTimeout(Wi), Ri.current += performance.now() - ii
          }
        }), [Ui, ui]), !Ui) return null;
      const mi = [
        ["Stick", ii("controls:touchCardMove")],
        ["Swipe", ii("controls:touchCardLook")],
        ["Hold", ii("controls:touchCardBreak")],
        ["Jump", ii("controls:touchCardJump")]
      ];
      return (0, Si.jsx)("div", {
        className: li()("TouchControlsCard", {
          Covered: ui
        }),
        children: mi.map((ii => {
          let [ui, Ui] = ii;
          return (0, Si.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Si.jsxs)("div", {
              className: li()("TouchCardPicture", ui),
              children: [(0, Si.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Si.jsx)(qi, {})]
            }), (0, Si.jsx)("div", {
              children: Ui
            })]
          }, ui)
        }))
      })
    }));
    var ri = Ui(5275),
      ki = Ui(2365),
      ji = Ui(4036);

    function ni() {
      var ii;
      const ui = null === (ii = document.querySelector(".JoystickZone")) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
      return ui && ui.width > 0 ? ui : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Vi = (0, Wi.memo)((function() {
        const {
          t: ii
        } = (0, ti.H)(), ui = (0, Yi.i)();
        (0, ri.c)();
        const [Ui, ei] = (0, Wi.useState)((() => Oi.i.getItem(Ti) ? null : "move")), Ri = (0, Wi.useRef)({
          step: Ui,
          covered: ui
        });
        Ri.current = {
          step: Ui,
          covered: ui
        };
        const mi = null !== Ui;
        (0, Wi.useEffect)((() => {
          if (mi) return (0, ji.e)()
        }), [mi]), (0, Wi.useEffect)((() => {
          if (!mi) return;
          const ii = new Map,
            ui = new Map,
            Ui = Ui => {
              if (Ri.current.covered) return;
              const Wi = ni();
              for (const Ii of Array.from(Ui.changedTouches)) {
                const Ui = (mi = Wi, li = Ii.clientX, Gi = Ii.clientY, li >= mi.left && li <= mi.right && Gi >= mi.top && Gi <= mi.bottom);
                ui.set(Ii.identifier, {
                  x: Ii.clientX,
                  onStick: Ui
                }), "break" !== Ri.current.step || Ui || ii.set(Ii.identifier, setTimeout((() => {
                  ei("done")
                }), 700))
              }
              var mi, li, Gi
            },
            Wi = ii => {
              for (const Ui of Array.from(ii.changedTouches)) {
                const ii = ui.get(Ui.identifier);
                void 0 === ii || Ri.current.covered || ("move" === Ri.current.step && ii.onStick ? ei("look") : "look" === Ri.current.step && !ii.onStick && Math.abs(Ui.clientX - ii.x) > 30 && ei("break"))
              }
            },
            li = Ui => {
              for (const ei of Array.from(Ui.changedTouches)) clearTimeout(ii.get(ei.identifier)), ii.delete(ei.identifier), ui.delete(ei.identifier)
            };
          return document.addEventListener("touchstart", Ui, {
            passive: !0
          }), document.addEventListener("touchmove", Wi, {
            passive: !0
          }), document.addEventListener("touchend", li, {
            passive: !0
          }), document.addEventListener("touchcancel", li, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Ui), document.removeEventListener("touchmove", Wi), document.removeEventListener("touchend", li), document.removeEventListener("touchcancel", li);
            for (const ui of ii.values()) clearTimeout(ui)
          }
        }), [mi]), (0, Wi.useEffect)((() => {
          mi && !ui && Oi.i.setItem(Ti, !0)
        }), [mi, ui]);
        const [, Gi] = (0, Wi.useState)(0);
        if ((0, Wi.useEffect)((() => {
            if ("move" !== Ui) return;
            const ii = setInterval((() => {
              Gi((ii => ii + 1))
            }), 500);
            return () => {
              clearInterval(ii)
            }
          }), [Ui]), (0, Wi.useEffect)((() => {
            if ("done" !== Ui) return;
            const ii = setTimeout((() => {
              ei(null)
            }), 2500);
            return () => {
              clearTimeout(ii)
            }
          }), [Ui]), null === Ui) return null;
        const Ii = {
            move: ii("controls:touchCoachMove"),
            look: ii("controls:touchCoachLook"),
            break: ii("controls:touchCoachBreak"),
            done: ii("controls:touchCoachDone")
          } [Ui],
          vi = "move" === Ui ? function() {
            var ii;
            const ui = null === (ii = document.querySelector(".JoystickBase")) || void 0 === ii ? void 0 : ii.getBoundingClientRect(),
              Ui = ui && ui.width > 0 ? ui : ni();
            return {
              left: Ui.right + 4 * (0, ki.getRemInPx)(),
              top: Ui.top + Ui.height / 2
            }
          }() : null;
        return (0, Si.jsxs)("div", {
          className: li()("TouchControlsCoach", `Step-${Ui}`, {
            Covered: ui
          }),
          children: ["done" !== Ui && (0, Si.jsxs)("div", {
            className: "TouchCoachTarget",
            style: vi ? {
              left: vi.left,
              top: vi.top
            } : void 0,
            children: ["move" !== Ui && (0, Si.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Si.jsx)(qi, {})]
          }), (0, Si.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Ui && (0, Si.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Ui) + 1, "/3"
              ]
            }), Ii]
          })]
        })
      })),
      Hi = (0, Wi.memo)((function() {
        const ii = (0, si.o)("survivalOnboarding"),
          {
            isTouchScreen: ui
          } = (0, di.j)(["isTouchScreen"]);
        return ii ? (0, Si.jsxs)(Si.Fragment, {
          children: [ui && "coach" === ii.touch && (0, Si.jsx)(Vi, {}), ui && "card" === ii.touch && (0, Si.jsx)(gi, {})]
        }) : null
      }));
    var Ei = Ui(2778);

    function fi(ii) {
      let {
        goals: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        steps: ei,
        current: Ri
      } = ui, Wi = ei.filter((ii => ii.done)).length, mi = ei[Ri];
      return (0, Si.jsxs)("div", {
        className: li()("StarterGoalsCard", {
          AllDone: void 0 === mi
        }),
        children: [(0, Si.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Si.jsx)("span", {
            children: Ui("classicGame:starterGoalsTitle")
          }), (0, Si.jsxs)("span", {
            children: [Wi, "/", ei.length]
          })]
        }), mi && (0, Si.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Si.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Si.jsx)(Ei.c, {
              itemName: mi.icon,
              amount: 0
            })
          }), (0, Si.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Si.jsx)("div", {
              children: Ui(mi.textKey)
            }), (0, Si.jsx)("div", {
              className: "StarterGoalsHint",
              children: Ui(mi.hintKey)
            })]
          })]
        }, mi.textKey)]
      })
    }
    var Ni = Ui(1845);
    const yi = (0, Wi.memo)((function() {
      return (0, ri.c)(), (0, Si.jsx)(Ki, {})
    }));
    class Ki extends Wi.Component {
      constructor(ii) {
        super(ii), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Di.h.subscribe("TopRightHelper", (ii => {
          this.showQueue.push(ii), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Di.h.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(ii, ui) {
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
        let ii, ui, Ui, ei, Ri, Wi = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, ii = "slideIn") : "slideOut" === this.state.currState ? ii = "slideOut" : null === this.currMessage && (Wi = !1), this.currMessage) {
          const Wi = this.currMessage.color || "rgb(102, 102, 102)";
          ui = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === ii ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Ui = {
            backgroundColor: Wi
          }, ei = {
            animation: "2s " + ("slideOut" === ii ? "CloseNotification" : "ExpandNotification")
          }, Ri = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === ii ? "textDisappear" : "textAppear")
          }
        }
        return Wi ? (0, Si.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...ui
          },
          children: [(0, Si.jsx)("div", {
            className: "LeftSide",
            style: Ui,
            children: (0, Si.jsx)(Ni.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Si.jsx)("div", {
            className: "RightSide",
            style: ei,
            children: (0, Si.jsx)("div", {
              className: "HelperText",
              style: Ri,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var ci = Ui(4006),
      oi = Ui(10562),
      Fi = Ui(2866),
      xi = Ui(13355),
      ai = Ui(6760),
      Ai = Ui(171),
      Mi = Ui(476),
      bi = Ui(2780),
      Ji = Ui(2659);
    const wi = -2;
    var Bi = Ui(39311),
      Li = Ui(1859);
    const Ci = (ii, ui) => (null === ii || void 0 === ii ? void 0 : ii.idx) === ui ? ii.amount : null,
      iu = (ii, ui) => {
        let Ui = ii,
          ei = !1;
        for (const Ri of ui) null !== Ri && (ei = !0, Ui > 0 && (Ui -= Ri));
        return {
          displayedAmt: Ui,
          shown: !ei || Ui > 0
        }
      };
    const uu = ii => {
      let {
        idx: ui
      } = ii;
      return (0, Li.v)() ? null : (0, Si.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: ui < 9 ? ui + 1 : 0
      })
    };

    function Uu(ii) {
      let {
        idx: ui,
        draggedInfo: Ui,
        specialItemInfo: ei,
        craftFlyHoldbackInfo: Ri,
        ...Wi
      } = ii;
      const mi = ui === wi ? ei : null;
      return (0, Si.jsx)(eu, {
        idx: ui,
        draggedHeld: Ci(Ui, ui),
        specialHeld: Ci(ei, ui),
        craftHeld: Ci(Ri, ui),
        specialName: null === mi || void 0 === mi ? void 0 : mi.name,
        specialAmount: null === mi || void 0 === mi ? void 0 : mi.amount,
        specialAttributes: null === mi || void 0 === mi ? void 0 : mi.attributes,
        ...Wi
      })
    }
    const eu = (0, Wi.memo)((function(ii) {
      var ui, Ui, ei;
      let {
        idx: Ri,
        setHovered: Wi,
        pointerDown: mi,
        pointerUp: Gi,
        draggedHeld: Ii,
        specialHeld: vi,
        craftHeld: Pi,
        specialName: Di,
        specialAmount: Xi,
        specialAttributes: Qi,
        defaultIconB64: zi = null,
        variation: Yi,
        isSelected: di = !1,
        hotbarHighlighted: si = !1,
        hoverDisabled: Oi = !1,
        showNumber: ti = !1,
        showNewDot: Ti = !1
      } = ii;
      const qi = (0, Ji.i)("inventory", (ii => Ri === wi ? null : (0, Bi.h)(ii, Ri)));
      let gi, ri, ki, ji;
      if (Ri === wi) void 0 !== Di && (gi = Di, ki = Xi, ji = Qi);
      else if (qi) {
        var ni;
        gi = qi.name, ri = qi.icon, ki = null !== (ni = qi.amount) && void 0 !== ni ? ni : 0, ji = qi.attributes
      }
      const Vi = null === (ui = ji) || void 0 === ui || null === (Ui = ui.customAttributes) || void 0 === Ui ? void 0 : Ui.enchantmentTier,
        Hi = (0, bi.h)(ji),
        {
          displayedAmt: fi,
          shown: Ni
        } = iu(ki, [Ii, vi, Pi]),
        yi = gi && Ni,
        Ki = void 0 !== Yi && function(ii, ui) {
          const {
            enchantable: Ui,
            salvageable: ei
          } = Zi.gameBridge.latest("stationItems");
          return "Enchanting Table" === ii ? !0 === Ui[ui] : "Salvaging Table" === ii && !0 === ei[ui]
        }(Yi, gi);
      return (0, Si.jsxs)("div", {
        className: li()("InvenItem", {
          Highlighted: yi && Ki,
          Selected: di,
          HotbarHighlighted: si,
          HoverDisabled: Oi
        }),
        onPointerEnter: () => {
          null === Wi || void 0 === Wi || Wi(!0)
        },
        onPointerLeave: () => {
          null === Wi || void 0 === Wi || Wi(!1)
        },
        onPointerDown: mi,
        onPointerUp: Gi,
        "data-inven-idx": Ri,
        children: [yi && (0, Si.jsx)(Ei.c, {
          itemName: null !== (ei = ri) && void 0 !== ei ? ei : gi,
          amount: fi,
          enchantmentTier: Vi,
          bar: Hi
        }), yi && Ti && (0, Si.jsx)("div", {
          className: "InvenItemNewDot"
        }), ti && (0, Si.jsx)(uu, {
          idx: Ri
        }), zi && !yi && (0, Si.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${zi})`
          }
        })]
      })
    }));
    var Ru = Ui(13150),
      Wu = Ui(42275);

    function mu(ii) {
      var ui, Ui, ei, Ri;
      let {
        slotIdx: mi
      } = ii;
      const Gi = (0, Ji.i)("hotbar", (ii => {
          var ui;
          return null !== (ui = ii.items[mi]) && void 0 !== ui ? ui : null
        })),
        Pi = (0, Ji.i)("hotbar", (ii => ii.ammo)),
        Di = (0, si.i)("maxAuraLevel"),
        Zi = (0, ai.h)(),
        Xi = (0, ci.b)(),
        Qi = (0, Wi.useMemo)((() => {
          if (Gi) {
            var ii, ui, Ui, ei;
            const li = Gi.displayName,
              Ii = [],
              vi = Array.isArray(li) ? li : [li],
              Si = {
                fontStyle: null !== (ii = Gi.attributes.customAttributes) && void 0 !== ii && ii.author ? "italic" : "normal"
              };
            for (const ii of vi) ii.str ? Ii.push(ii) : Ii.push({
              str: ii,
              style: Si
            });
            if (null !== (ui = Gi.attributes.customAttributes) && void 0 !== ui && ui.enchantments) {
              Ii.push(" ");
              const ii = Object.entries(Gi.attributes.customAttributes.enchantments).sort(((ii, ui) => ui[1] - ii[1])),
                ui = Gi.attributes.customAttributes.enchantmentData;
              for (const [Ui, ei] of ii) {
                var Ri, Wi;
                const ii = null !== (Ri = null === ui || void 0 === ui || null === (Wi = ui[Ui]) || void 0 === Wi ? void 0 : Wi.icon) && void 0 !== Ri ? Ri : `${Ui} Enchantment`;
                var mi;
                if (ei < 4)
                  for (let ui = 0; ui < ei; ui++) Ii.push({
                    icon: ii,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Ii.push({
                  icon: ii,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Ii.push(null !== (mi = (0, Ai.F)(ei)) && void 0 !== mi ? mi : ei.toString())
              }
            }
            return {
              displayName: Ii,
              enchantmentTier: null !== (Ui = null === (ei = Gi.attributes.customAttributes) || void 0 === ei ? void 0 : ei.enchantmentTier) && void 0 !== Ui ? Ui : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Gi || void 0 === Gi ? void 0 : Gi.name, mi, null === Gi || void 0 === Gi ? void 0 : Gi.instance, null === Gi || void 0 === Gi ? void 0 : Gi.displayName]),
        {
          displayName: zi,
          enchantmentTier: Yi
        } = Qi,
        [di, Oi] = (0, Wi.useState)(null);
      (0, Wi.useEffect)((() => {
        var ii;
        if (void 0 !== (null === Gi || void 0 === Gi || null === (ii = Gi.attributes.customAttributes) || void 0 === ii ? void 0 : ii.shotsLeft)) return;
        const ui = setTimeout((() => {
          Oi(Qi)
        }), 2e3);
        return () => {
          clearTimeout(ui)
        }
      }), [Qi]);
      const ti = null === Gi || void 0 === Gi || null === (ui = Gi.attributes.customAttributes) || void 0 === ui ? void 0 : ui.shotsLeft,
        Ti = void 0 === ti ? null : (0, Si.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${ti}|${Gi.requiresAmmo?`${Pi}x${Gi.clipSize}`:Gi.clipSize}`
        }),
        qi = (0, Ru.i)();
      (0, Ii.h)(Wu.b, Xi);
      const gi = Gi && null !== (Ui = null === (ei = (0, Wu.e)()) || void 0 === ei ? void 0 : ei(Gi)) && void 0 !== Ui ? Ui : null;
      return (0, Si.jsx)(Si.Fragment, {
        children: Qi === di || !Gi || qi.showing || Zi ? null : (0, Si.jsxs)("div", {
          className: li()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Di,
            Enchanted: null !== Yi
          }),
          style: {
            "--enchantmentColour": null !== (Ri = Ai.hb[Yi]) && void 0 !== Ri ? Ri : Ai.hb.None,
            "--duration": Yi ? (0, Ai.fb)(Yi) + "s" : void 0
          },
          children: [gi, null === gi && Yi && (0, Si.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Si.jsx)(vi.b, {
              text: zi
            }), Ti]
          }), null === gi && (0, Si.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Si.jsx)(vi.b, {
              text: zi
            }), Ti]
          })]
        })
      })
    }
    let lu = 0;

    function Gu() {
      return lu += 1, lu
    }

    function Iu(ii, ui) {
      let Ui = 0;
      for (const ei of ii) "ingredient" !== ei.kind && ei.hG === ui && (Ui += ei.amount);
      return Ui > 0 ? {
        idx: ui,
        amount: Ui
      } : null
    }

    function vu(ii) {
      var ui, Ui;
      let {
        anim: ei,
        onComplete: Ri
      } = ii;
      const mi = null !== (ui = ei.delayMs) && void 0 !== ui ? ui : 0,
        Gi = null !== (Ui = ei.durationMs) && void 0 !== Ui ? Ui : 350,
        [Ii, vi] = (0, Wi.useState)(ei.from),
        [Pi, Di] = (0, Wi.useState)(0 === mi),
        [Zi, Xi] = (0, Wi.useState)(!1),
        Qi = (0, Wi.useRef)(!1);
      return (0, Wi.useEffect)((() => {
        let ii, ui;
        const Ui = () => {
            Qi.current = !0, Di(!0), ii = requestAnimationFrame((() => {
              ui = requestAnimationFrame((() => {
                vi({
                  x: ei.to.x,
                  y: ei.to.y
                }), Xi(!0)
              }))
            }))
          },
          Wi = Qi.current ? 0 : mi;
        let li;
        Wi > 0 ? li = setTimeout(Ui, Wi) : Ui();
        const Ii = setTimeout((() => {
          Ri(ei.id)
        }), Wi + Gi + 50);
        return () => {
          clearTimeout(li), cancelAnimationFrame(ii), cancelAnimationFrame(ui), clearTimeout(Ii)
        }
      }), [ei.id, ei.to.x, ei.to.y, Ri, mi, Gi]), (0, Si.jsx)("div", {
        className: li()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === ei.kind,
          Waiting: !Pi,
          Arrived: Zi
        }),
        style: {
          left: Ii.x,
          top: Ii.y,
          "--fly-duration": `${Gi}ms`
        },
        children: (0, Si.jsx)(Ei.c, {
          itemName: ei.itemName,
          amount: ei.amount
        })
      })
    }
    var Su = Ui(1329),
      Pu = Ui(1347),
      Du = Ui(458),
      Zu = Ui(7977),
      Xu = Ui(7969),
      Qu = Ui(4681),
      zu = Ui(6713),
      Yu = Ui(7950),
      du = Ui(7922),
      su = Ui(7967);
    var Ou = Ui(7932),
      tu = Ui(1390);
    const Tu = "--touch-hotbar-moved-keys-reach";

    function qu(ii) {
      var ui, Ui, ei;
      const Ri = ii.documentElement,
        Wi = Ri.classList,
        mi = null === (ui = ii.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === ui ? void 0 : ui.closest(".BottomMiddleElements"),
        li = ii.querySelector(".EntireInventoryWrapper"),
        Gi = null === li || void 0 === li ? void 0 : li.querySelector(".Inventory");
      if (!Wi.contains("TouchHotbar") || !Wi.contains("TouchHotbarKeysAbove") || !Yu.j.some((ii => Wi.contains(ii))) || null === mi || void 0 === mi || !mi.classList.contains("TouchInventoryOpen") || !li || !Gi || !1 !== (null === (Ui = ii.defaultView) || void 0 === Ui || null === (ei = Ui.matchMedia) || void 0 === ei ? void 0 : ei.call(Ui, tu.g).matches)) return void Ri.style.removeProperty(Tu);
      const Ii = Ri.style.getPropertyValue(Tu);
      Ri.style.setProperty(Tu, "0px");
      const vi = Gi.getBoundingClientRect();
      if (0 === vi.width) return void("" === Ii ? Ri.style.removeProperty(Tu) : Ri.style.setProperty(Tu, Ii));
      const Si = Array.from(mi.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        Pi = Si.filter((ii => ii.hasAttribute("data-pressing"))).map((ii => {
          const ui = ii.style.transform;
          return ii.style.transform = "none", {
            key: ii,
            own: ui
          }
        })),
        Di = Si.map(Ou.g).filter((ii => null !== ii));
      for (const {
          key: Zi,
          own: Xi
        }
        of Pi) Zi.style.transform = Xi;
      Ri.style.setProperty(Tu, `${function(ii,ui,Ui){const ei=ii.filter((ii=>ii.left<ui.right+Yu.c&&ii.right>ui.left-Yu.c));if(0===ei.length)return 0;const Ri=Math.min(...ei.map((ii=>ii.top)));return Math.max(0,Math.ceil(Ui-Ri))}(Di,vi,li.getBoundingClientRect().bottom)}px`)
    }
    var hu = Ui(1562),
      gu = Ui(39346),
      ru = Ui(39322),
      ku = Ui(4573);
    const ju = new Set(["inventory", "ironChestPasskeyInput"]);
    var nu = Ui(6901),
      Vu = Ui(2891);
    const Hu = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Eu = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let fu = null;

    function Nu() {
      var ii, ui;
      return null !== (ii = null === (ui = fu) || void 0 === ui ? void 0 : ui.state) && void 0 !== ii ? ii : null
    }

    function yu(ii) {
      const ui = function(ii) {
          return Eu.flatMap((ui => {
            if ("draggedInfo" !== ui && "specialItemInfo" !== ui) return [ii[ui]];
            const Ui = ii[ui];
            return [Ui, ...Hu.map((ii => null === Ui || void 0 === Ui ? void 0 : Ui[ii]))]
          }))
        }(ii),
        Ui = null === fu || (ei = fu.key, Ri = ui, !ei.every(((ii, ui) => Object.is(ii, Ri[ui]))));
      var ei, Ri;
      fu = {
        state: ii,
        key: ui
      }, Ui && Di.h.dS("inventoryDraggedItemUpdated", ii)
    }

    function Ku() {
      fu = null
    }
    const cu = (0, Wi.memo)((function() {
        const [ii, ui] = (0, Wi.useState)(0), Ui = (0, si.o)("useFullInventory"), ei = (0, si.i)("highlightedHotbarSlots"), {
          isTouchScreen: Ri,
          deathScreenShown: mi
        } = (0, di.j)(["isTouchScreen", "deathScreenShown"]), Gi = (0, Su.o)(), vi = null !== Gi && "inventory" !== Gi, Pi = (0, Vu.d)(), Di = function(ii, ui, Ui) {
          return ii && !ui && !Ui
        }(mi, Pi, (0, nu.k)()), Xi = (0, Xu.j)(), Qi = Ri && "above" === Xi;
        (0, Zu.d)(Ri, Xi, Ui);
        const [zi, Yi] = (0, oi.e)("changedHotbarUsingNumkeys", !0), Oi = (0, Ji.i)("hotbar", (ii => ii.selectedSlot)), ti = null !== Oi && void 0 !== Oi ? Oi : ii, Ti = (0, ai.m)(), qi = (0, ci.b)(), gi = (0, Wi.useRef)(Nu()), ri = (0, Ii.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Ii.h)("inventoryDraggedItemUpdated", (ii => {
          gi.current = ii, qi()
        })), (0, Wi.useEffect)((() => {
          const ii = Nu();
          ii !== gi.current && (gi.current = ii, qi())
        }), [qi]), (0, Ji.c)("hotbarScrolled", (ii => {
          null === Oi && ji(ii)
        })), (0, Ji.c)("hotbarSlotRequested", (ii => {
          ki(ii), Yi(!1)
        })), (0, Ji.c)("numberKeyPressed", (() => {
          Yi(!1)
        })), (0, Ji.c)("hotbarDropRequested", (ii => {
          if (Ti) return;
          const ui = Zi.gameBridge.latest("hotbar").items[ti];
          if (ui) {
            var Ui;
            const ei = ii && null !== (Ui = ui.amount) && void 0 !== Ui ? Ui : 1;
            Zi.gameBridge.send("removeInventoryItem", {
              slot: ti,
              amount: ei,
              drop: !0
            })
          }
        }));
        const ki = ii => {
            Zi.gameBridge.send("selectHotbarSlot", ii), ui(ii)
          },
          ji = ii => {
            Ti || ki((ti + ii + Du.k) % Du.k)
          };
        let ni, Vi = null,
          Hi = null,
          Ei = ii => ii => {},
          fi = ii => ui => {
            Ti || ki(ii)
          },
          Ni = ii => ii => {},
          yi = [];
        if (Pi) {
          var Ki;
          const ii = gi.current;
          if (null === ii || void 0 === ii || !ii.setHovered) return (0, Si.jsx)("div", {
            className: li()("HotBarContainer", {
              Touch: Ri,
              KeysAbove: Qi
            }),
            children: (0, Si.jsx)("div", {
              className: "HotBar"
            })
          });
          Vi = ii.draggedInfo, Hi = ii.specialItemInfo, Ei = ii.setHovered, fi = ii.pointerDown, Ni = ii.pointerUp, ni = ii.variation, yi = null !== (Ki = ii.craftFlyAnims) && void 0 !== Ki ? Ki : []
        }
        return (0, Si.jsxs)("div", {
          className: li()("HotBarContainer", {
            Touch: Ri,
            PopupOpen: Ri && vi,
            KeysAbove: Qi
          }),
          children: [(0, Si.jsxs)("div", {
            className: li()("HotBar", {
              HoverDisabled: ri
            }),
            children: [Ri && (0, Si.jsx)(ou, {
              useFullInventory: Ui,
              inventoryOpen: Pi,
              bagHidden: Di
            }), !Ri && (0, Si.jsxs)(Si.Fragment, {
              children: [(0, Si.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Si.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Si.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((ii, ui) => (0, Si.jsx)(Uu, {
                idx: ui,
                draggedInfo: Vi,
                specialItemInfo: Hi,
                craftFlyHoldbackInfo: Iu(yi, ui),
                setHovered: Ei(ui),
                pointerDown: fi(ui),
                pointerUp: Ni(ui),
                variation: ni,
                isSelected: ui === ti,
                hotbarHighlighted: !0 === (null === ei || void 0 === ei ? void 0 : ei.includes(ui)),
                hoverDisabled: ri,
                showNumber: zi && !Ri
              }, ui)))
            }), !Ri && (0, Si.jsxs)(Si.Fragment, {
              children: [(0, Si.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Si.jsxs)("div", {
                className: li()("HotBarBagStack", {
                  NoBag: !Ui
                }),
                children: [(0, Si.jsx)(Fu, {
                  holdingItem: null !== Vi
                }), (0, Si.jsx)("div", {
                  className: li()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Ui || Di
                  }),
                  onPointerDown: () => {
                    Su.h.toggleDialog("inventory")
                  },
                  children: (0, Si.jsx)(Au, {})
                })]
              })]
            })]
          }), (0, Si.jsx)(mu, {
            slotIdx: ti
          })]
        })
      })),
      ou = (0, Wi.memo)((function(ii) {
        let {
          useFullInventory: ui,
          inventoryOpen: Ui,
          bagHidden: ei
        } = ii;
        const Ri = (0, si.i)("maxAuraLevel"),
          mi = (0, Wi.useRef)(null),
          Gi = (0, ai.l)(),
          Ii = (0, xi.b)() && !Gi;
        return (0, Zu.h)(mi, Ii, Ui),
          function(ii, ui, Ui) {
            (0, Wi.useLayoutEffect)((() => {
              var ui;
              const ei = null === (ui = ii.current) || void 0 === ui ? void 0 : ui.closest(".BottomMiddleElements");
              if (!ei || Ui) return;
              const Ri = document.querySelector(su.i),
                Wi = document.querySelector(su.c),
                mi = new ResizeObserver((() => {
                  Zi(!1)
                }));
              let li = "";
              const Gi = new MutationObserver((ii => {
                  const ui = (0, su.n)(ii[0].target);
                  ui !== li && (li = ui, Zi(!1))
                })),
                Ii = new MutationObserver((() => {
                  Zi(!1)
                })),
                vi = () => {
                  mi.disconnect(), Gi.disconnect(), Ii.disconnect();
                  const ii = document.querySelector(su.f);
                  ii && Ii.observe(ii, {
                    childList: !0
                  });
                  const ui = document.querySelector(".JoystickZone"),
                    Ui = null === ui || void 0 === ui ? void 0 : ui.querySelector(".Joystick");
                  Ui && (li = (0, su.n)(Ui), Gi.observe(Ui, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Ri of [ui, document.querySelector(".BottomRightElements"), ei, ei.querySelector(".HotBarGameItemsContainer"), ...(0, Yu.x)(ei), ...ei.querySelectorAll(Yu.g), ...document.querySelectorAll(su.j), ii]) Ri && mi.observe(Ri)
                };
              let Si = null,
                Pi = !1;
              const Zi = ii => {
                  Pi ||= ii, Si ??= requestAnimationFrame((() => {
                    Si = null, Pi && (Pi = !1, vi()), (0, du.g)(document)
                  }))
                },
                Xi = new MutationObserver((() => {
                  Zi(!0)
                }));
              Xi.observe(ei, {
                childList: !0
              });
              for (const ii of (0, Yu.A)(ei)) Xi.observe(ii, {
                childList: !0,
                subtree: !0
              });
              Xi.observe(Ri, {
                childList: !0,
                subtree: !0
              }), Xi.observe(Wi, {
                childList: !0
              }), (0, du.g)(document), vi();
              const Qi = () => {
                  Zi(!0)
                },
                zi = [(0, Di.k)(Qu.f, Qi), (0, Di.k)(zu.d, Qi)],
                Yi = new MutationObserver((() => {
                  Zi(!1)
                }));
              return ii.current && Yi.observe(ii.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Yi.disconnect(), null !== Si && cancelAnimationFrame(Si), mi.disconnect(), Gi.disconnect(), Ii.disconnect(), Xi.disconnect();
                for (const ii of zi) ii()
              }
            }), [ii, ui, Ui])
          }(mi, Ii, Ui),
          function(ii, ui) {
            (0, Wi.useLayoutEffect)((() => {
              if (!ui || !ii.current) return;
              const Ui = new ResizeObserver((() => {
                li()
              }));
              let ei = null;
              const Ri = () => {
                const ii = document.querySelector(".EntireInventoryWrapper .Inventory");
                return ii && ii !== ei && (ei = ii, Ui.observe(ii)), null !== ii
              };
              let Wi = null,
                mi = 0;
              const li = () => {
                Wi ??= requestAnimationFrame((() => {
                  Wi = null;
                  const ii = Ri();
                  qu(document), !ii && ++mi < 60 && li()
                }))
              };
              Ri(), qu(document), li(), Ui.observe(ii.current), window.addEventListener("resize", li);
              const Gi = [(0, Di.k)(Qu.f, li), (0, Di.k)(zu.d, li)];
              return () => {
                Ui.disconnect(), window.removeEventListener("resize", li);
                for (const ii of Gi) ii();
                null !== Wi && cancelAnimationFrame(Wi), document.documentElement.style.removeProperty(Tu)
              }
            }), [ii, ui])
          }(mi, Ui), (0, Si.jsxs)("div", {
            ref: mi,
            className: li()("TouchInventoryKeys", {
              NoAuraBar: 0 === Ri,
              InventoryOpen: Ui
            }),
            children: [(0, Si.jsx)(Fu, {
              touchKey: !0
            }), (0, Si.jsx)("div", {
              className: li()("TouchInventoryKey BagKey", {
                Hidden: !ui,
                HiddenByDeathScreen: ei
              }),
              ...hu.e,
              children: (0, Si.jsx)(Au, {
                touchKey: !0
              })
            })]
          })
      })),
      Fu = (0, Wi.memo)((function(ii) {
        var ui, Ui;
        let {
          touchKey: ei = !1,
          holdingItem: Ri = !1
        } = ii;
        const Wi = (0, xi.b)(),
          mi = (0, ai.l)(),
          Gi = (0, gu.g)(),
          Ii = ei && null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.opens) && void 0 !== ui ? ui : null;
        return (0, Si.jsx)("div", {
          className: ei ? li()("TouchInventoryKey ShopKey", {
            Hidden: !Wi || mi,
            ShopKeyGlow: null !== Ii
          }) : li()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Wi
          }),
          ...ei ? hu.e : {},
          children: (0, Si.jsx)(Fi.e, {
            icon: (0, Ai.Zb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              Ri || (null !== Ii ? Di.h.dS(ru.n, Ii) : Wi && Su.h.openPage(Mi.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.goldDot) && void 0 !== Ui ? Ui : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function xu(ii) {
      let {
        player: ui
      } = ii;
      return ui.some((ii => null !== ii && Ai.Lc.includes(ii.name)))
    }

    function au(ii) {
      ii.creative || Oi.i.getItem("LogInInventoryRedDotTutorialComplete") || (xu(ii) ? (Di.h.dS("RedDotOpenInventoryIcon", !0), Di.h.dS("TouchTutorialOpenInventoryIcon", !0)) : (Di.h.dS("RedDotOpenInventoryIcon", !1), Di.h.dS("TouchTutorialOpenInventoryIcon", !1)))
    }
    const Au = (0, Wi.memo)((function(ii) {
      let {
        touchKey: ui = !1
      } = ii;
      return (0, Wi.useEffect)((() => {
        (0, ai.d)() || au(Zi.gameBridge.latest("inventory"))
      }), []), (0, Ji.c)("inventory", (ii => {
        (0, ai.d)() || au(ii)
      })), (0, Ii.h)("appManagerUpdated|menuStack", (ii => {
        "inventory" === (0, Pu.w)(ii) && !(0, ai.d)() && xu(Zi.gameBridge.latest("inventory")) && (Oi.i.setItem("LogInInventoryRedDotTutorialComplete", !0), Di.h.dS("RedDotOpenInventoryIcon", !1), Di.h.dS("TouchTutorialOpenInventoryIcon", !1))
      })), ui ? (0, Si.jsx)(Fi.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Su.h.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Si.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          Su.h.toggleDialog("inventory")
        },
        children: (0, Si.jsx)(Fi.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: ii => {
            Su.h.toggleDialog("inventory"), ii.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Mu = Ui(6192),
      bu = Ui(1881);
    const Ju = (0, bu.e)((ii => ii.PadSneakChip));

    function wu(ii) {
      const [ui, Ui, ei] = function(ii) {
        const ui = parseInt(ii.substring(1), 16),
          Ui = (ui >> 16) / 255,
          ei = (ui >> 8 & 255) / 255,
          Ri = (255 & ui) / 255,
          Wi = Math.max(Ui, ei, Ri),
          mi = Math.min(Ui, ei, Ri),
          li = (Wi + mi) / 2,
          Gi = Wi - mi;
        if (0 === Gi) return [0, 0, li];
        const Ii = Gi / (1 - Math.abs(2 * li - 1));
        let vi;
        vi = Wi === Ui ? (ei - Ri) / Gi % 6 : Wi === ei ? (Ri - Ui) / Gi + 2 : (Ui - ei) / Gi + 4;
        return [(60 * vi + 360) % 360, Ii, li]
      }(ii), Ri = 0 === Ui ? 0 : Math.min(.6, Ui + .03), Wi = ei > .5 ? -1 : 1, mi = Bu(ei + .09 * Wi);
      return {
        panel: ii,
        slot: pu(ui, Ri, mi),
        slotSelected: pu(ui, Ri, Bu(mi + .2 * Wi)),
        slotUnavailable: pu(ui, Ri, Bu(ei + -.1 * Wi))
      }
    }

    function Bu(ii) {
      return Math.min(1, Math.max(0, ii))
    }

    function pu(ii, ui, Ui) {
      const ei = (1 - Math.abs(2 * Ui - 1)) * ui,
        Ri = ei * (1 - Math.abs(ii / 60 % 2 - 1)),
        Wi = Ui - ei / 2;
      let mi;
      return mi = ii < 60 ? [ei, Ri, 0] : ii < 120 ? [Ri, ei, 0] : ii < 180 ? [0, ei, Ri] : ii < 240 ? [0, Ri, ei] : ii < 300 ? [Ri, 0, ei] : [ei, 0, Ri], "#" + mi.map((ii => function(ii) {
        return Math.round(255 * ii).toString(16).padStart(2, "0")
      }(ii + Wi))).join("")
    }
    var Lu = Ui(4547),
      Cu = Ui(39258),
      iU = Ui(39267);

    function uU() {
      (0, Wi.useEffect)((() => function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ui = null,
          ei = -1 / 0,
          Ri = null;
        const Wi = () => {
          Ri = null;
          const Wi = (0, Cu.g)((0, iU.c)());
          Wi !== Ui && (Ui = Wi, ei = ui(), ii(Wi))
        };
        Wi();
        const mi = (0, iU.h)((() => {
          null === Ri && (Ri = setTimeout(Wi, Math.max(0, ei + 500 - ui())))
        }));
        return () => {
          mi(), null !== Ri && (clearTimeout(Ri), Ri = null)
        }
      }((ii => {
        Zi.gameBridge.send("setServerCookie", {
          key: Lu.e,
          value: ii
        })
      }))), [])
    }
    var UU = Ui(42280),
      eU = Ui.n(UU),
      RU = Ui(7288),
      WU = Ui(121),
      mU = Ui(785),
      lU = Ui(2190),
      GU = Ui(2307),
      IU = Ui(2595),
      vU = Ui(2881),
      SU = Ui(5928),
      PU = Ui(42288),
      DU = Ui(42315),
      ZU = Ui(1965);

    function XU(ii, ui) {
      for (let Ui = 0; Ui < ii.length; Ui++)
        if (ii[Ui].identifier === ui) return ii[Ui];
      return null
    }

    function QU(ii, ui) {
      return null !== XU(ii, ui)
    }
    var zU = Ui(7214),
      YU = Ui(1578);
    const dU = ["touchstart", "touchend", "touchcancel"];
    const sU = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ii => {
          this.touchesDown = ii.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const ii of dU) window.addEventListener(ii, this.countTouches, {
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
          x: ii,
          y: ui,
          viewportTop: Ui,
          viewportLeft: ei
        } = this.saved, Ri = window.visualViewport;
        if (window.scrollX === ii && window.scrollY === ui && Ri.offsetTop === Ui && Ri.offsetLeft === ei || window.scrollTo(ii, ui), this.settled) {
          this.saved = null, this.settled = !1;
          for (const ii of dU) window.removeEventListener(ii, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    zU.d.onRelease((() => {
      sU.keyboardSettled()
    }));
    var OU = Ui(13265),
      tU = Ui(13258),
      TU = Ui(1148);

    function qU() {
      const {
        t: ii
      } = (0, ti.H)(), [ui, Ui] = (0, Wi.useState)(!1), [ei, Ri] = (0, Wi.useState)(0), [mi, Gi] = (0, Wi.useState)(null), Ii = (0, Wi.useRef)(null), vi = (0, Wi.useRef)(null), Pi = (0, OU.n)(), Di = (0, OU.m)();
      (0, Wi.useEffect)((() => {
        if (!ui) return;
        const ii = ii => {
          var ui;
          ii.target instanceof Node && null !== (ui = Ii.current) && void 0 !== ui && ui.contains(ii.target) || Ui(!1)
        };
        return document.addEventListener("pointerdown", ii, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", ii, {
            capture: !0
          })
        }
      }), [ui]), (0, Wi.useEffect)((() => {
        const ii = ei - performance.now();
        if (!ui || ii <= 0) return;
        const Ui = setTimeout((() => {
          Ri(0)
        }), ii);
        return () => {
          clearTimeout(Ui)
        }
      }), [ui, ei]), (0, Wi.useLayoutEffect)((() => {
        var ii;
        const Ui = vi.current,
          ei = Ii.current;
        if (!ui || !Ui || !ei) return void Gi(null);
        const Ri = () => {
          const ii = ei.getBoundingClientRect(),
            ui = window.innerWidth - 8 - ii.left;
          Ui.style.maxWidth = `${ui>=256?ui:window.innerWidth-16}px`;
          const Ri = Math.max(8, Math.min(ii.left, window.innerWidth - 8 - Ui.offsetWidth));
          Gi({
            above: ii.bottom + Ui.offsetHeight + 8 > window.innerHeight && ii.top > window.innerHeight - ii.bottom,
            shiftPx: Ri - ii.left
          })
        };
        Ri();
        const Wi = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Ri);
        null === Wi || void 0 === Wi || Wi.observe(null !== (ii = ei.closest(".Chat")) && void 0 !== ii ? ii : ei);
        const mi = (0, TU.r)(Ri);
        return () => {
          null === Wi || void 0 === Wi || Wi.disconnect(), mi()
        }
      }), [ui]);
      const Zi = ei > performance.now();
      return (0, Si.jsxs)("div", {
        ref: Ii,
        className: "QuickChat",
        children: [(0, Si.jsx)("button", {
          type: "button",
          className: li()("QuickChatIconWrapper SmallTextLight", {
            Open: ui
          }),
          "aria-label": ii("touchKeys:quickChat"),
          "aria-expanded": ui,
          ...(0, ZU.h)((() => {
            Ui(!ui), Ri(tU.j.nextClaimMs())
          }), "pointerup"),
          children: (0, Si.jsx)(Ni.e, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), ui && (0, Si.jsx)("div", {
          ref: vi,
          className: li()("QuickChatMenu", {
            Above: null === mi || void 0 === mi ? void 0 : mi.above
          }),
          style: {
            left: (null === mi || void 0 === mi ? void 0 : mi.shiftPx) || void 0
          },
          role: "menu",
          children: Pi.map(((ii, ui) => (0, Si.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: li()("QuickChatPhrase SmallTextLight", {
              Waiting: Zi
            }),
            "data-replay-mask-text": void 0 !== Di[tU.g[ui]] || void 0,
            "aria-disabled": Zi,
            ...(0, ZU.h)((() => {
              var ui;
              tU.j.claim(performance.now()) ? (Ui(!1), null === (ui = (0, GU.c)()) || void 0 === ui || ui.sendLine(ii)) : Ri(tU.j.nextClaimMs())
            }), "pointerup"),
            children: (0, Si.jsx)("span", {
              className: "QuickChatPhraseText",
              children: ii
            })
          }, tU.g[ui])))
        })]
      })
    }
    var hU = Ui(42307),
      gU = Ui(4136),
      rU = Ui(4528),
      kU = Ui(39508),
      jU = Ui(96);
    class nU {
      constructor(ii, ui) {
        this.list = ii, this.held = ui, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(ii, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(ii, ui) {
        this.held() || (ii && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !ui : this.atNewest || (this.sliding = !0, this.slidingOn = ui, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(ii) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(ii, !0)
      }
    }
    var VU = Ui(39501);
    const HU = Ui(42328),
      EU = ["enter", "t", "/"];

    function fU() {
      var ii, ui;
      (0, vU.d)();
      const Ui = null !== (ii = null === (ui = (0, bu.c)()) || void 0 === ui ? void 0 : ui.getBoundButton("keyboardChannel")) && void 0 !== ii ? ii : null;
      return Ui ? (0, Si.jsx)(IU.c, {
        className: "ChatInputChannelGlyph",
        glyph: Ui
      }) : null
    }

    function NU() {
      const {
        t: ii
      } = (0, ti.H)(), {
        isTouchScreen: ui,
        isChatFoldedByPostMatch: Ui,
        isUiHiddenByPostMatch: ei,
        isUiHiddenByCamera: Ri
      } = (0, di.j)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), mi = (0, VU.e)("experimentalNewHud"), Gi = mi && ui && !ei && !Ui, Pi = (0, Vu.d)(), Di = ui && Pi, Xi = (0, Li.v)(), [zi, Yi] = (0, Wi.useState)(!1), si = (0, Wi.useRef)(zi), Oi = (0, Wi.useRef)(zi), Ti = ii => {
        Oi.current = ii, Yi(ii)
      }, qi = (0, Wi.useRef)(null), gi = function(ii) {
        const [ui, Ui] = (0, Wi.useState)(!1);
        return (0, Wi.useLayoutEffect)((() => {
          var ui;
          const ei = null === (ui = ii.current) || void 0 === ui ? void 0 : ui.closest(".InGameUi");
          if (!ei) return;
          Ui(ei.hasAttribute(DU.h));
          const Ri = new MutationObserver((() => {
            (0, jU.flushSync)((() => {
              Ui(ei.hasAttribute(DU.h))
            }))
          }));
          return Ri.observe(ei, {
            attributes: !0,
            attributeFilter: [DU.h]
          }), () => {
            Ri.disconnect()
          }
        }), [ii]), ui
      }(qi), {
        messages: ri,
        reportedPlayers: ji,
        channel: ni
      } = (0, SU.k)(), Vi = (0, Wi.useRef)(0), Hi = (0, Wi.useRef)(""), Ei = (0, Wi.useRef)(null);
      var fi;
      fi = Ei, (0, Wi.useEffect)((() => {
        if (!(0, WU.isIOS)()) return;
        const ii = fi.current;
        let ui = null;
        const Ui = Ui => {
            const ei = Ui.changedTouches[0];
            ui = "none" === getComputedStyle(ii).pointerEvents ? {
              id: ei.identifier,
              y: ei.clientY
            } : null
          },
          ei = Ui => {
            const ei = ui,
              Ri = ei && XU(Ui.changedTouches, ei.id);
            Ri && (Ui.preventDefault(), ii.scrollBy({
              top: ei.y - Ri.clientY,
              behavior: "instant"
            }), ei.y = Ri.clientY)
          };
        return ii.addEventListener("touchstart", Ui, {
          passive: !0
        }), ii.addEventListener("touchmove", ei, {
          passive: !1
        }), () => {
          ii.removeEventListener("touchstart", Ui), ii.removeEventListener("touchmove", ei)
        }
      }), [fi]);
      const [yi, Ki] = (0, Wi.useState)(!1), [ci, oi] = (0, Wi.useState)(!1), Fi = (0, Wi.useRef)(yi), xi = (0, Wi.useRef)(null), ai = (0, Wi.useRef)(!1), Mi = (0, Wi.useRef)(null), bi = (0, Wi.useRef)(null), Ji = (0, Wi.useRef)(null), wi = (0, Wi.useRef)(null), Bi = (0, Wi.useRef)(eu);
      Bi.current = eu;
      const Ci = (0, Qi.j)();

      function iu() {
        Ti(!0), wi.current.style.display = "flex", (0, WU.isIOS)() && Ji.current.focus()
      }

      function uu() {
        si.current = !1, Ti(!1), Ji.current.blur()
      }

      function Uu(ii) {
        Fi.current = ii, Ki(ii)
      }

      function eu() {
        const ii = Ji.current.value;
        Ji.current.value = "", Ru(ii)
      }

      function Ru(ii) {
        (0, SU.j)(ii), (0, hU.e)(), Vi.current = 0, Uu(!1)
      }

      function Wu(ii, ui) {
        0 === Vi.current && (Hi.current = Ji.current.value);
        const Ui = (0, SU.i)(Vi.current + ii, ui);
        Vi.current = Ui.stepsBack, Ji.current.value = 0 === Ui.stepsBack ? Hi.current : Ui.text, setTimeout((() => {
          Ji.current && Ji.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function mu() {
        var ii;
        let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (ii = Mi.current) || void 0 === ii || ii.scroll(ui)
      }
      return (0, RU.b)(!0, zi, "ChatComponent", !0), (0, kU.d)("ChatOpen", zi), (0, Wi.useEffect)((() => ((0, hU.m)(zi), () => {
          (0, hU.m)(!1)
        })), [zi]), (0, gU.o)(), (0, Ii.h)("appManagerUpdated|menuStack", (() => {
          (0, lU.t)() && Ti(!1)
        })), (0, Wi.useEffect)((() => {
          Ji.current.addEventListener("blur", (ii => {
            if (null === Ji.current) return;
            Array.from(document.querySelectorAll(":hover")).some((ii => ii.classList.contains("ChatInputChannel") || ii.classList.contains("ChatMsgSelectWrapper"))) || ((0, WU.isMobile)() && si.current && "" !== Ji.current.value && Bi.current(), Ti(!1))
          }));
          const ii = ii => {
            qi.current.contains(ii.target) || (0, GU.h)(ii.target) || Ti(!1)
          };
          document.addEventListener("touchstart", ii, {
            capture: !0
          });
          const ui = ii => {
            (0, DU.j)(ii.target) && (si.current = !1, Ti(!1))
          };
          document.addEventListener("mousedown", ui, {
            capture: !0
          });
          const Ui = () => {
              clearTimeout(xi.current), Uu(!0)
            },
            ei = () => {
              clearTimeout(xi.current), xi.current = setTimeout((() => {
                Uu(!1), mu()
              }), 4e3)
            },
            Ri = ii => {
              ii.preventDefault()
            },
            Wi = () => {
              (0, WU.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", Ri, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", Ri, {
                capture: !0
              })), document.pointerLockElement ? (Oi.current && Ti(!1), oi(!0), ai.current = !1, Fi.current && Uu(!1), mu()) : oi(!1)
            },
            mi = new nU(Ei.current, (() => Fi.current));
          Mi.current = mi, Ei.current.addEventListener("scroll", mi.onScroll, {
            passive: !0
          }), Ei.current.addEventListener("scrollend", mi.onScrollEnd, {
            passive: !0
          }), Ei.current.addEventListener("pointermove", (ii => {
            "touch" === ii.pointerType || ai.current || document.pointerLockElement || (ai.current = !0, clearTimeout(xi.current))
          })), Ei.current.addEventListener("pointerleave", (ii => {
            "touch" !== ii.pointerType && (ai.current = !1, Fi.current && ei())
          })), Ei.current.addEventListener("pointerdown", (ii => {
            "touch" === ii.pointerType || document.pointerLockElement || (ai.current = !0, Ui())
          })), Ei.current.addEventListener("wheel", (ii => {
            document.pointerLockElement || ii.deltaY >= 0 && Math.abs(Ei.current.scrollTop) < 1 || (Ui(), ai.current || (xi.current = setTimeout((() => {
              Uu(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), Ei.current.addEventListener("touchstart", Ui), Ei.current.addEventListener("touchend", ei), Ei.current.addEventListener("touchcancel", ei), document.addEventListener("pointerlockchange", Wi);
          const li = ii => {
            if (Ci.shown && (si.current || ! function(ii) {
                if ((0, ki.isTypingInInput)()) return !0;
                const ui = document.activeElement;
                return (ui instanceof HTMLButtonElement || "button" === (null === ui || void 0 === ui ? void 0 : ui.getAttribute("role"))) && ["Enter", " "].includes(ii.key)
              }(ii)) && !(0, rU.m)(Su.h.stack()) && !Zi.gameBridge.latest("connectedGame").replay)
              if (si.current || !(0, lU.t)()) {
                if (si.current) {
                  if ("ArrowUp" === ii.code || "ArrowDown" === ii.code) return Wu("ArrowUp" === ii.code ? 1 : -1, !1), void ii.stopPropagation();
                  if ("Tab" === ii.code) return SU.c.selectNextChannel(), ii.stopPropagation(), void ii.preventDefault();
                  if (ii.ctrlKey && yU.includes(HU[ii.keyCode])) return ii.preventDefault(), void ii.stopPropagation()
                }
                if ([...EU, "esc"].includes(eU()(ii)))
                  if ("esc" !== eU()(ii)) {
                    if (!si.current || "/" !== eU()(ii)) {
                      if ("t" === eU()(ii)) {
                        if (si.current) return void ii.stopPropagation();
                        ii.preventDefault()
                      }
                      si.current && "" !== Ji.current.value && Bi.current(), ii.repeat || (si.current || "/" === eU()(ii) && (Ji.current.value = "/", ii.preventDefault()), Ti(!si.current))
                    }
                  } else si.current && (Ti(!1), ii.stopPropagation());
                else si.current && ii.stopPropagation()
              } else EU.includes(eU()(ii)) && !(0, lU.G)() && (ii.preventDefault(), ii.stopPropagation(), (0, lU.d)(ii))
          };
          document.addEventListener("keydown", li, {
            capture: !0
          });
          const Gi = Ei.current;
          let Ii = !1;
          const vi = new ResizeObserver((() => {
              Ii && (Ii = !1, mu(!0))
            })),
            Si = () => {
              Ii = !0, vi.unobserve(Gi), vi.observe(Gi)
            };
          bi.current = Si;
          const Pi = new MutationObserver(Si);
          return Pi.observe(Gi, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", li, {
              capture: !0
            }), document.removeEventListener("touchstart", ii, {
              capture: !0
            }), document.removeEventListener("mousedown", ui, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Wi), document.removeEventListener("wheel", Ri, {
              capture: !0
            }), bi.current = null, mi.dispose(), Mi.current = null, Pi.disconnect(), vi.disconnect(), clearTimeout(xi.current)
          }
        }), []), (0, GU.p)(Ji, {
          open: () => {
            Ti(!0)
          },
          close: () => {
            uu()
          },
          submit: () => {
            "" !== Ji.current.value && eu(), uu()
          },
          stepHistory: () => {
            Wu(1, !0)
          },
          sendLine: ii => {
            Ru(ii), uu()
          },
          selectNextChannel: () => {
            SU.c.selectNextChannel()
          }
        }), (0, Wi.useEffect)((() => ((0, hU.q)(iu), () => {
          (0, hU.q)(null)
        })), []), (0, Wi.useEffect)((() => {
          var ii;
          (si.current = zi, Ji.current) && (zi ? (Vi.current = 0, Ji.current.focus()) : (Ji.current.blur(), null === (ii = bi.current) || void 0 === ii || ii.call(bi)))
        }), [zi]),
        function(ii, ui) {
          (0, Wi.useLayoutEffect)((() => {
            if (!ui) return;
            zU.d.hold(), sU.keyboardUp();
            const Ui = ii.current.closest(".InGameHeaderAndChat"),
              ei = (0, YU.d)((ii => {
                let {
                  top: ui,
                  height: ei
                } = ii;
                Ui.style.setProperty("--keyboard-top", `${ui+ei}px`)
              }));
            return () => {
              ei(), Ui.style.removeProperty("--keyboard-top"), zU.d.release(), sU.keyboardDown()
            }
          }), [ii, ui])
        }(qi, zi && ui), (0, Si.jsx)(Si.Fragment, {
          children: (0, Si.jsxs)("div", {
            ref: qi,
            className: li()("Chat", {
              Chatting: zi,
              UnderTouchInventory: Di,
              LinesWait: Di && !zi,
              ClosedOverPostMatch: ei && !zi,
              MinTouchText: mi && ui
            }),
            "data-camera-keeper": zi && (Ri || gi) ? "" : void 0,
            children: [(0, Si.jsx)("div", {
              ref: Ei,
              className: li()("ChatMessages", {
                HideScrollbar: !yi && !zi,
                NoScrolling: !(0, WU.isMobile)() && ci,
                LinesLimited: mi && ui && !zi
              }),
              children: (0, Si.jsx)(PU.b, {
                messages: ri,
                reportedPlayers: ji,
                linesLimited: mi && ui
              })
            }), (ui || Ui) && !Gi && !zi && !Di && (0, Si.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Si.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": ii("general:chat"),
                ...(0, ZU.h)(iu, "pointerup"),
                children: (0, Si.jsx)(Ni.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), ui && !mi && (0, Si.jsx)(qU, {})]
            }), (0, Si.jsxs)("div", {
              ref: wi,
              className: "ChatInputWrapper",
              style: {
                display: "" + (zi ? "flex" : "none")
              },
              children: [ni && (0, Si.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: ni.elementBgColor
                },
                onClick: ii => {
                  SU.c.selectNextChannel(), Ji.current.focus()
                },
                children: (0, Si.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Si.jsx)(vi.b, {
                    text: ni.elementContent
                  })
                })
              }), ni && Xi && (0, Si.jsx)(fU, {}), (0, Si.jsx)("input", {
                className: "ChatInput",
                maxLength: Ai.Pc,
                ref: Ji,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": ii("general:chat"),
                placeholder: ni ? `${ni.channelName} Chat${"touchOnly"===(0,mU.d)()||Xi?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const yU = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var KU = Ui(4500),
      cU = Ui(4506),
      oU = Ui(42334),
      FU = Ui(7912);
    const xU = "AtFloatingSpot",
      aU = "--floating-stick-size";

    function AU(ii, ui, Ui, ei) {
      ii.style.display = "";
      const Ri = ii.offsetWidth,
        Wi = ii.offsetHeight,
        mi = Math.min(Math.max((ui.left + ui.right) / 2 - Ri / 2, 8), window.innerWidth - 8 - Ri);
      let li = ui.top - Ui - Wi;
      const Gi = [...ei].sort(((ii, ui) => ui.top - ii.top));
      for (const Ii of Gi) mi < Ii.right && mi + Ri > Ii.left && li < Ii.bottom && li + Wi > Ii.top && (li = Ii.top - 8 - Wi);
      return li < 8 ? (ii.style.display = "none", null) : (ii.style.transform = `translate(${mi-ui.left}px, ${li-ui.top}px)`, {
        left: mi,
        top: li,
        right: mi + Ri,
        bottom: li + Wi
      })
    }

    function MU(ii) {
      const ui = [];
      for (const Ui of document.querySelectorAll(ii)) {
        const ii = Ui.getBoundingClientRect();
        ii.width > 0 && "visible" === getComputedStyle(Ui).visibility && ui.push(ii)
      }
      return ui
    }

    function bU(ii, ui) {
      return ii.clientX >= ui.left - 8 && ii.clientX <= ui.right + 8 && ii.clientY >= ui.top - 8 && ii.clientY <= ui.bottom + 8
    }
    var JU = Ui(13405);
    const wU = 1e3;
    class BU {
      constructor(ii) {
        this.deps = ii, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(ii) {
        ii && "armed" === this.phase ? this.setPhase("ready") : ii || "ready" !== this.phase || this.setPhase("armed")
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
      hold(ii, ui) {
        this.suspended || (this.offered ? ui || this.setPhase("idle") : ii && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), wU)) : ii || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(ii) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const ui = this.phase;
        this.phase = ii, this.deps.onPhase(ii, ui)
      }
    }
    const pU = 25 * Math.PI / 180,
      LU = 45 * Math.PI / 180;
    class CU extends BU {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(ii, ui, Ui) {
        this.speed = Ui;
        const ei = Math.hypot(ii, ui),
          Ri = ei > 0 ? Math.acos(Math.min(1, -ui / ei)) : Math.PI;
        this.hold(ei >= .8 && Ri <= pU, ei >= .5 && Ri <= LU)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ie = Ui(4604);

    function ue(ii) {
      return ii.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Ue = (0, Wi.forwardRef)((function(ii, ui) {
      let {
        className: Ui
      } = ii;
      const ei = "round" === (0, ie.ub)().hudShape;
      return (0, Si.jsx)("svg", {
        className: Ui,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Si.jsx)("rect", {
          ref: ui,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: ei ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var ee = Ui(1598);

    function Re(ii, ui) {
      const Ui = (0, Wi.useRef)(ui);
      Ui.current = ui;
      const ei = (0, Wi.useRef)(ii);
      ei.current = ii, (0, Wi.useEffect)((() => {
        if (!ii) return;
        const ui = ii => {
            Ui.current(ii)
          },
          ei = () => {
            "hidden" === document.visibilityState && ui({
              cause: "hidden"
            })
          },
          Ri = () => {
            ui({
              cause: "blur"
            })
          };
        let Wi = window.innerWidth;
        const mi = () => {
            const ii = window.innerWidth !== Wi;
            Wi = window.innerWidth, ui({
              cause: "resize",
              widthChanged: ii
            })
          },
          li = (0, ee.r)((ii => {
            let {
              keepsMovement: Ui
            } = ii;
            ui({
              cause: "unlock",
              keepsMovement: Ui
            })
          }));
        return document.addEventListener("visibilitychange", ei), window.addEventListener("blur", Ri), window.addEventListener("resize", mi), () => {
          li(), document.removeEventListener("visibilitychange", ei), window.removeEventListener("blur", Ri), window.removeEventListener("resize", mi)
        }
      }), [ii]), (0, Ji.c)("localPlayerAliveSet", (() => {
        ei.current && Ui.current({
          cause: "aliveSet"
        })
      }))
    }

    function We(ii, ui) {
      const Ui = (0, Wi.useRef)(null),
        ei = (0, Wi.useRef)(ui);
      return ei.current = ui, (0, Wi.useEffect)((() => {
        if (!ii) return;
        const {
          create: ui,
          elementRef: Ri,
          ringRef: Wi,
          classPrefix: mi
        } = ei.current, li = {
          charging: `${mi}Charging`,
          armed: `${mi}Armed`,
          ready: `${mi}Ready`,
          locked: `${mi}Locked`
        };
        let Gi = null;
        const Ii = ui({
          onPhase: (ii, ui) => {
            const Ui = Ri.current;
            if (null !== Ui) {
              for (const [ui, ei] of Object.entries(li)) Ui.classList.toggle(ei, ui === ii);
              if ("charging" === ii) Gi = ue(Wi.current);
              else if ("idle" === ii) {
                var mi;
                null === (mi = Gi) || void 0 === mi || mi.cancel(), Gi = null
              }
              var Ii, vi;
              if ("armed" === ii && "charging" === ui && ei.current.onArmed(), "ready" === ii && JU.h.play("lockReady"), "locked" === ii) JU.h.play("lockLocked"), null === (Ii = (vi = ei.current).onLocked) || void 0 === Ii || Ii.call(vi);
              "locked" === ui && ei.current.onUnlocked()
            }
          }
        });
        return Ui.current = Ii, () => {
          Ii.cancel(), Ui.current = null
        }
      }), [ii]), Re(ii, (ii => {
        const ui = Ui.current;
        if (null === ui) return;
        const {
          keptBehindMovementPanels: Ri,
          resizeEnds: Wi
        } = ei.current;
        "unlock" === ii.cause && ii.keepsMovement && Ri || "resize" === ii.cause && !(Wi && ii.widthChanged) ? ui.suspendArming() : ui.suspend()
      })), Ui
    }
    const me = "data-joystick-tap";

    function le(ii) {
      var ui, Ui;
      const ei = null === (ui = (Ui = ii).closest) || void 0 === ui ? void 0 : ui.call(Ui, `[${me}]`);
      return ei instanceof HTMLElement ? ei : null
    }
    class Ge {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var ii, ui;
        return null !== (ii = null === (ui = this.tap) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : null
      }
      land(ii, ui) {
        null === this.tap && (this.tap = {
          key: ii,
          id: ui.identifier,
          x: ui.clientX,
          y: ui.clientY
        }, (0, hu.g)(ii, !0))
      }
      slidFrom(ii) {
        const ui = this.tap,
          Ui = ui ? ii.find((ii => ii.identifier === ui.id)) : void 0;
        return !Ui || Math.hypot(Ui.clientX - ui.x, Ui.clientY - ui.y) <= 12 ? null : (this.end(!1), {
          identifier: ui.id,
          clientX: ui.x,
          clientY: ui.y
        })
      }
      end(ii) {
        const ui = this.tap;
        ui && (this.tap = null, (0, hu.g)(ui.key, !1), ii && ui.key.click())
      }
    }
    var Ie = Ui(4677);

    function ve(ii, ui, Ui) {
      const ei = function(ii, ui, Ui) {
        const ei = Ui.map((Ui => ({
            left: Math.max(0, Ui.left),
            top: Math.max(0, Ui.top),
            right: Math.min(ii, Ui.right),
            bottom: Math.min(ui, Ui.bottom)
          }))).filter((ii => ii.right > ii.left && ii.bottom > ii.top)),
          Ri = [...new Set([0, ui, ...ei.flatMap((ii => [ii.top, ii.bottom]))])].sort(((ii, ui) => ii - ui)),
          Wi = [];
        for (let mi = 0; mi < Ri.length - 1; mi++) {
          const ui = Ri[mi],
            Ui = Ri[mi + 1],
            li = ei.filter((ii => ii.top <= ui && ii.bottom >= Ui)).map((ii => [ii.left, ii.right])).sort(((ii, ui) => ii[0] - ui[0]));
          let Gi = 0;
          for (const [ii, ei] of li) ii > Gi && Wi.push({
            left: Gi,
            top: ui,
            right: ii,
            bottom: Ui
          }), Gi = Math.max(Gi, ei);
          Gi < ii && Wi.push({
            left: Gi,
            top: ui,
            right: ii,
            bottom: Ui
          })
        }
        return Wi
      }(ii, ui, Ui);
      if (0 === ei.length) return 'path("M0 0Z")';
      if (1 === ei.length && 0 === ei[0].left && 0 === ei[0].top && ei[0].right === ii && ei[0].bottom === ui) return "";
      const Ri = ii => Math.round(10 * ii) / 10;
      return `path("${ei.map((ii=>`M${Ri(ii.left)} ${Ri(ii.top)}H${Ri(ii.right)}V${Ri(ii.bottom)}H${Ri(ii.left)}Z`)).join("")}")`
    }

    function Se(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Ri = [],
        Wi = 2 * Ui / ei;
      for (let mi = 0; mi < ei; mi++) {
        const ei = ui - Ui + mi * Wi,
          li = ei + Wi,
          Gi = Math.min(Math.max(ui, ei), li) - ui,
          Ii = Math.sqrt(Math.max(0, Ui * Ui - Gi * Gi));
        Ri.push({
          left: ii - Ii,
          top: ei,
          right: ii + Ii,
          bottom: li
        })
      }
      return Ri
    }
    var Pe = Ui(7925);

    function De(ii) {
      const ui = ii.getBoundingClientRect(),
        Ui = {
          left: ui.left,
          top: ui.top,
          right: ui.right,
          bottom: ui.bottom
        },
        ei = (0, oU.i)(ii);
      if (ei.whole) return [Ui];
      const Ri = function(ii) {
          const ui = ii.right - ii.left,
            Ui = ii.bottom - ii.top,
            ei = Math.min(ui, Ui) / 2,
            Ri = (ii.left + ii.right) / 2,
            Wi = (ii.top + ii.bottom) / 2;
          return ui >= Ui ? [{
            left: ii.left + ei,
            top: ii.top,
            right: ii.right - ei,
            bottom: ii.bottom
          }, ...Se(ii.left + ei, Wi, ei), ...Se(ii.right - ei, Wi, ei)] : [{
            left: ii.left,
            top: ii.top + ei,
            right: ii.right,
            bottom: ii.bottom - ei
          }, ...Se(Ri, ii.top + ei, ei), ...Se(Ri, ii.bottom - ei, ei)]
        }(Ui),
        Wi = ei.keyBox;
      if (Wi) {
        const ii = (Ui.left + Ui.right) / 2,
          ui = (Ui.top + Ui.bottom) / 2;
        Ri.push({
          left: ii - Wi.width / 2,
          top: ui - Wi.height / 2,
          right: ii + Wi.width / 2,
          bottom: ui + Wi.height / 2
        })
      }
      return Ri
    }

    function Ze(ii) {
      const ui = ii.getBoundingClientRect();
      return 0 === ui.width && 0 === ui.height || "visible" !== getComputedStyle(ii).visibility ? [] : [(0, Pe.r)(ui, 44)]
    }

    function Xe(ii, ui) {
      (0, Wi.useEffect)((() => {
        const Ui = ii.current;
        if (!ui || !Ui) return;
        const ei = () => {
          const ii = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            ui = ii.find((ii => ii.classList.contains("TouchInteractHit")));
          ui !== Ri && (Ri && Wi.unobserve(Ri), Ri = ui, ui && Wi.observe(ui));
          const ei = Array.from(document.querySelectorAll(Qu.d)),
            mi = [...ii.flatMap((ii => De(ii))), ...ei.flatMap(Ze)],
            li = function(ii, ui) {
              const Ui = ui.map((ui => ({
                left: ui.left - ii.left,
                top: ui.top - ii.top,
                right: ui.right - ii.left,
                bottom: ui.bottom - ii.top
              })));
              return ve(Math.ceil(ii.width), Math.ceil(ii.height), Ui)
            }(Ui.getBoundingClientRect(), mi);
          Ui.style.clipPath !== li && (Ui.style.clipPath = li)
        };
        let Ri;
        const Wi = new ResizeObserver((() => {
          ei()
        }));
        ei(), Wi.observe(Ui);
        const mi = Ui.closest(".InGameUi"),
          li = new MutationObserver(ei);
        mi && li.observe(mi, {
          attributes: !0,
          attributeFilter: ["class", DU.h]
        });
        const Gi = [(0, Di.k)(zu.d, ei), (0, Di.k)(Qu.s, ei), (0, Di.k)(Qu.f, ei)];
        return () => {
          Wi.disconnect(), li.disconnect();
          for (const ii of Gi) ii();
          Ui.style.clipPath = ""
        }
      }), [ii, ui])
    }
    var Qe = Ui(7187);

    function ze(ii) {
      let {
        onMove: ui,
        mode: Ui,
        speedCurve: ei,
        autorun: Ri = !1,
        keys: mi
      } = ii;
      const li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null),
        Ii = (0, Wi.useRef)(null),
        vi = (0, Wi.useRef)(null),
        Pi = (0, Wi.useRef)(null),
        Xi = (0, Wi.useRef)(null),
        Qi = (0, Wi.useRef)(new Ge).current,
        zi = (0, Wi.useRef)(null),
        Yi = (0, Wi.useRef)(null),
        si = (0, Wi.useRef)(null),
        Oi = (0, Wi.useRef)(!1),
        Ti = (0, Wi.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: qi
        } = (0, ti.H)(),
        gi = (0, Qe.r)(Ui),
        ri = (0, di.j)(["notchSize"]).notchSize,
        ki = ri.left,
        ji = (0, Wi.useRef)(16),
        ni = (0, Ie.h)(),
        [Vi, Hi, Ei] = "pinned" === Ui ? (0, ie.s)("joystick") : (0, ie.L)(ni.hudElements, "joystick"),
        fi = "pinned" === Ui ? null : ni.hudSafe,
        yi = Math.max(Qe.l, Qe.o * Ei);
      Xe(Gi, "pinned" !== Ui);
      const Ki = function(ii, ui, Ui, ei, Ri) {
        const mi = (0, Wi.useRef)(null),
          li = () => {
            clearInterval(mi.current), mi.current = null
          },
          Gi = We(ii, {
            create: ii => new CU(ii),
            elementRef: ui,
            ringRef: Ui,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Ri,
            onLocked: () => {
              mi.current = setInterval((() => {
                Zi.gameBridge.lookup("dropAhead", null) && (JU.h.play("autorunLedgeStop"), Gi.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              li(), ei()
            }
          });
        return (0, Wi.useEffect)((() => li), []), Gi
      }(Ri, Ii, zi, (() => {
        Ji(), bi()
      }), (() => {
        ci(), null === si.current && Ki.current.suspend()
      }));

      function ci() {
        const ii = Ii.current.getBoundingClientRect();
        si.current = AU(Yi.current, ii, 80, MU(`.TouchInventoryKey, .TouchSprintKey, ${Qu.d}`)), Oi.current = null !== si.current && bU(Ti.current, si.current)
      }

      function oi() {
        const {
          innerWidth: ii,
          innerHeight: ui
        } = window, Ui = (0, Qu.G)(fi, ii, ui, (0, Qu.P)(ri, ii, ui), ji.current);
        return {
          left: Ui[3],
          bottom: Ui[2]
        }
      }

      function Fi() {
        const {
          innerWidth: ii,
          innerHeight: ui
        } = window, Ui = oi(), ei = ki * ii / 100 + Ui.left, Ri = li.current.offsetHeight || ui, Wi = ((0, tu.i)(ii, ui) ? Qe.h : Qe.e) + Ui.bottom;
        return {
          x: Math.min(ii - yi, Math.max(yi, ei + Qe.j + Vi * ii)),
          y: Math.min(Ri - yi, Math.max(yi, Ri - Wi + Hi * Ri))
        }
      }

      function xi(ii) {
        Ii.current.style.transform = `translate(${ii.x-yi}px, ${ii.y-yi}px)`
      }

      function ai(ii) {
        const ui = Ii.current;
        ui.classList.add("Resting"), ui.classList.remove("AutorunHome"), ui.classList.toggle("Returning", ii), ui.style.display = "fixed_hidden" === Ui ? "none" : "block", xi(Fi())
      }

      function Ai() {
        var ii;
        if (null !== (ii = Ki.current) && void 0 !== ii && ii.locked) {
          const ii = Ii.current;
          ii.classList.remove("Resting", "Returning"), ii.classList.add("AutorunHome"), ii.style.display = "block", xi(Fi())
        } else ai(!1)
      }
      const Mi = (0, Wi.useRef)({
        rehomeFixed: Ai,
        release: wi
      });

      function bi() {
        gi ? ai("fixed_shown" === Ui) : "floating" === Ui && (Ii.current.style.display = "none"), ui({
          x: 0,
          y: 0
        })
      }

      function Ji() {
        Xi.current = null, Pi.current = null, Ii.current.classList.remove("Held"), vi.current.style.transform = "translate(-50%, -50%)"
      }

      function wi(ii) {
        Ji();
        const Ui = Ki.current;
        ii && null !== Ui && void 0 !== Ui && Ui.lift() ? ui({
          x: 0,
          y: -Ui.lockedSpeed
        }) : (null === Ui || void 0 === Ui || Ui.cancel(), bi())
      }

      function Bi(ii) {
        var ui;
        if (null === (ui = Ki.current) || void 0 === ui || ui.startTouch(), Ii.current.classList.add("Held"), Ii.current.classList.remove(xU), "pinned" === Ui) {
          const ii = Ii.current.getBoundingClientRect();
          Pi.current = {
            x: ii.left + ii.width / 2,
            y: ii.top + ii.height / 2
          }
        } else {
          Pi.current = {
            x: ii.clientX,
            y: ii.clientY
          }, Ii.current.classList.remove("Resting", "Returning", "AutorunHome"), Ii.current.style.display = "block";
          const ui = li.current.getBoundingClientRect();
          xi({
            x: ii.clientX - ui.left,
            y: ii.clientY - ui.top
          }), Ri && (Ti.current = {
            clientX: ii.clientX,
            clientY: ii.clientY
          }, ci())
        }
      }

      function Li(ii) {
        const Ui = Qi.slidFrom(Array.from(ii.touches));
        Ui && null === Xi.current && (Xi.current = Ui.identifier, Bi(Ui));
        const Ri = Array.from(ii.touches).find((ii => ii.identifier === Xi.current));
        if (null === Pi.current || null === Xi.current || (0, Du.C)(Ri)) return;
        const Wi = Ki.current,
          mi = Ri.clientX - Pi.current.x,
          li = Ri.clientY - Pi.current.y,
          Gi = Math.hypot(mi, li),
          Ii = Gi > 0 ? Math.min(1, yi / Gi) : 0,
          Si = mi * Ii,
          Di = li * Ii,
          Zi = Math.hypot(Si, Di) / yi,
          zi = ei && Zi > 0 ? ei(Zi) / Zi : 1;
        vi.current.style.transform = `translate(calc(-50% + ${Si}px), calc(-50% + ${Di}px))`;
        const Yi = Si / yi,
          di = Di / yi;
        if (ui({
            x: Yi * zi,
            y: di * zi
          }), null !== Wi && null !== si.current) {
          Wi.move(Yi, di, Zi * zi), Ti.current = {
            clientX: Ri.clientX,
            clientY: Ri.clientY
          };
          const ii = Oi.current;
          Oi.current = bU(Ri, si.current), Oi.current !== ii && Wi.target(Oi.current)
        }
      }
      return Mi.current = {
          rehomeFixed: Ai,
          release: wi
        }, (0, Wi.useLayoutEffect)((() => {
          if (!gi) return;
          const ii = () => {
            ji.current = (0, Qu.U)(document)
          };
          ii(), null === Xi.current && Mi.current.rehomeFixed();
          const ui = () => {
              ii(), null === Xi.current && Mi.current.rehomeFixed()
            },
            Ui = new ResizeObserver(ui);
          Ui.observe(li.current);
          const ei = (0, Di.k)(Qu.f, ui),
            Ri = Ii.current;
          return () => {
            Ui.disconnect(), ei(), Ri.classList.remove("Resting", "Returning", "AutorunHome"), null === Xi.current && (Ri.style.display = "", Ri.style.transform = "")
          }
        }), [gi, Ui, ri, Vi, Hi, yi, fi]),
        function(ii, ui, Ui) {
          (0, Wi.useLayoutEffect)((() => {
            const ei = ii.current;
            if (ei.classList.toggle(xU, "floating" === ui && "" === ei.style.display), "floating" !== ui) return;
            const Ri = document.documentElement.style;
            return Ri.setProperty(aU, 2 * Ui + "px"), () => {
              Ri.removeProperty(aU)
            }
          }), [ii, ui, Ui])
        }(Ii, Ui, yi), (0, Wi.useEffect)((() => {
          const ii = (ii, ui) => void 0 === ui || null === ui || Array.from(ii.touches).some((ii => ii.identifier === ui)) ? null : {
              lifted: "touchend" === ii.type && Array.from(ii.changedTouches).some((ii => ii.identifier === ui))
            },
            ui = ui => {
              const Ui = ii(ui, Xi.current);
              Ui && Mi.current.release(Ui.lifted);
              const ei = ii(ui, Qi.touchId);
              ei && Qi.end(ei.lifted)
            },
            Ui = () => {
              null !== Xi.current && Mi.current.release(!1), Qi.end(!1)
            },
            ei = () => {
              "hidden" === document.visibilityState && Ui()
            };
          document.addEventListener("touchstart", ui, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", ui, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", ui, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", ui, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Ui), document.addEventListener("visibilitychange", ei);
          const Ri = (0, ee.r)((ii => {
            let {
              keepsMovement: ui
            } = ii;
            ui || Ui()
          }));
          return () => {
            Ri(), document.removeEventListener("touchstart", ui, {
              capture: !0
            }), document.removeEventListener("touchmove", ui, {
              capture: !0
            }), document.removeEventListener("touchend", ui, {
              capture: !0
            }), document.removeEventListener("touchcancel", ui, {
              capture: !0
            }), window.removeEventListener("blur", Ui), document.removeEventListener("visibilitychange", ei)
          }
        }), []), (0, Wi.useEffect)((() => {
          const ii = li.current,
            ui = ii => {
              ii.preventDefault()
            };
          return ii.addEventListener("touchstart", ui, {
            passive: !1
          }), () => {
            ii.removeEventListener("touchstart", ui)
          }
        }), []), (0, Si.jsxs)("div", {
          ref: li,
          className: "JoystickZone",
          style: gi && (Vi > 0 || Ei > 1 || oi().left > 0) ? {
            width: `max(35vw, calc(${ki+100*Vi}vw + ${oi().left+Qe.j+yi+24}px))`
          } : void 0,
          onTouchStart: function(ii) {
            const ui = Array.from(ii.changedTouches).filter((ii => {
              var ui;
              return null === (ui = li.current) || void 0 === ui ? void 0 : ui.contains(ii.target)
            }));
            for (const ei of ui) {
              const ii = le(ei.target);
              ii && Qi.land(ii, ei)
            }
            const Ui = ui.find((ii => null === le(ii.target)));
            Ui && null === Xi.current && (Xi.current = Ui.identifier, Bi(Ui), Li(ii))
          },
          onTouchMove: Li,
          children: [(0, Si.jsx)("div", {
            ref: Gi,
            className: "JoystickTouchLayer"
          }), (0, Si.jsxs)("div", {
            ref: Ii,
            className: "Joystick",
            style: {
              width: 2 * yi + "px",
              height: 2 * yi + "px",
              transform: "pinned" === Ui ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Si.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * yi + "px",
                height: 2 * yi + "px"
              }
            }), Ri && (0, Si.jsxs)(Si.Fragment, {
              children: [(0, Si.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Si.jsx)("circle", {
                  ref: zi,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Si.jsxs)("div", {
                ref: Yi,
                className: "AutorunTarget",
                children: [(0, Si.jsx)(Ni.e, {
                  name: "lock"
                }), qi("settingsMenu:autoRun")]
              })]
            }), (0, Si.jsx)("div", {
              ref: vi,
              className: "JoystickKnob",
              style: {
                width: `${yi}px`,
                height: `${yi}px`
              }
            })]
          }), mi]
        })
    }
    const Ye = .35,
      de = .22;

    function se(ii) {
      if (ii < .1) return 0;
      if (ii < Ye) {
        const ui = (ii - .1) / (Ye - .1);
        return .06 + .16 * ui * ui
      }
      return ii < .85 ? de + .78 * (ii - Ye) / .5 : 1
    }
    var Oe = Ui(42336);
    class te extends BU {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(ii, ui) {
        this.start = {
          x: ii,
          y: ui
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(ii, ui, Ui) {
        const ei = Math.hypot(ii - this.start.x, ui - this.start.y) <= 12;
        this.moved ||= !ei;
        const Ri = null !== Ui && ui < this.start.y - 12 && bU({
          clientX: ii,
          clientY: ui
        }, Ui);
        this.hold(!this.moved, ei || Ri)
      }
    }
    var Te = Ui(42341);

    function qe(ii, ui) {
      return null === ui ? null : XU(ii.nativeEvent.changedTouches, ui.id)
    }

    function he(ii) {
      let {
        lockable: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), ei = (0, Wi.useRef)(!1);
      (0, Oe.s)(KU.u.Jump, ei);
      const Ri = (0, Wi.useRef)(null),
        mi = (0, Wi.useRef)(null),
        li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null),
        Ii = (0, Wi.useRef)(null),
        vi = (0, Wi.useRef)(null),
        Pi = (0, Wi.useRef)(!1),
        Di = (ii, ui) => {
          ei.current = ii, (0, cU.t)(KU.u.Jump, ii, ui)
        },
        Zi = function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          ei.current && (Ri.current && (0, hu.g)(Ri.current, !1), Di(!1, ii))
        },
        Xi = We(ui, {
          create: ii => new te(ii),
          elementRef: Ri,
          ringRef: mi,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const ii = Ri.current.getBoundingClientRect(),
              ui = li.current.parentElement,
              Ui = ui.getBoundingClientRect(),
              ei = {
                left: Ui.left + ui.clientLeft,
                top: Ui.top + ui.clientTop,
                right: Ui.right - ui.clientLeft,
                bottom: Ui.bottom - ui.clientTop
              };
            if (Ii.current = AU(li.current, ei, 16, MU(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Qu.d}`)), null === Ii.current) return void Xi.current.suspend();
            const Wi = Ii.current;
            vi.current = {
              left: Math.min(ii.left, Wi.left),
              top: Wi.top,
              right: Math.max(ii.right, Wi.right),
              bottom: ii.bottom
            }, Pi.current = null !== Gi.current && bU({
              clientX: Gi.current.x,
              clientY: Gi.current.y
            }, Wi)
          },
          onUnlocked: () => {
            null === Gi.current && Zi()
          }
        }),
        Qi = ii => {
          var ui;
          Gi.current = null, null === (ui = Xi.current) || void 0 === ui || ui.cancel(), Zi(ii)
        },
        zi = (0, Te.c)((() => {
          Qi()
        })),
        Yi = ii => {
          const ui = Gi.current;
          var Ui;
          return null === ui ? null !== (Ui = Xi.current) && void 0 !== Ui && Ui.locked ? null : "lifted" : qe(ii, ui) ? "lifted" : QU(ii.nativeEvent.touches, ui.id) ? null : "dropped"
        };
      return (0, Si.jsxs)(Oe.e, {
        ref: Ri,
        slot: Oe.i.Jump,
        className: "JumpKey",
        onTouchStart: ii => {
          zi.onTouchStart(ii), (0, hu.g)(ii.currentTarget, !0), null === Gi.current || QU(ii.nativeEvent.touches, Gi.current.id) || Qi();
          const ui = ii.changedTouches[0];
          var Ui;
          null === Gi.current && ui && (Gi.current = {
            id: ui.identifier,
            x: ui.clientX,
            y: ui.clientY
          }, null === (Ui = Xi.current) || void 0 === Ui || Ui.press(ui.clientX, ui.clientY));
          ei.current || Di(!0, ii.nativeEvent)
        },
        onTouchMove: ii => {
          const ui = Gi.current,
            Ui = qe(ii, ui);
          if (!Ui) return;
          const ei = Xi.current;
          if (null === ei || void 0 === ei || ei.move(Ui.clientX, Ui.clientY, vi.current), null !== ei && void 0 !== ei && ei.offered) {
            const ii = bU(Ui, Ii.current);
            ii !== Pi.current && (Pi.current = ii, ei.target(ii))
          }
          ui.x = Ui.clientX, ui.y = Ui.clientY
        },
        onTouchEnd: ii => {
          var ui;
          zi.onTouchEnd(ii);
          const Ui = Yi(ii);
          null !== Ui && ("dropped" !== Ui ? (Gi.current = null, null !== (ui = Xi.current) && void 0 !== ui && ui.lift() ? (0, hu.g)(ii.currentTarget, !1) : Zi(ii.nativeEvent)) : Qi(ii.nativeEvent))
        },
        onTouchCancel: ii => {
          zi.onTouchCancel(ii), null !== Yi(ii) && Qi(ii.nativeEvent)
        },
        children: [(0, Si.jsx)(Ni.e, {
          name: "arrow-up-from-line"
        }), ui && (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Si.jsx)(Ni.e, {
              name: "lock"
            })
          }), (0, Si.jsx)(Ue, {
            ref: mi,
            className: "JumpLockRing"
          }), (0, Si.jsxs)("div", {
            ref: li,
            className: "JumpLockTarget",
            children: [(0, Si.jsx)(Ni.e, {
              name: "lock"
            }), Ui("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var ge = Ui(2289);

    function re(ii) {
      let {
        hidden: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), ei = (0, si.o)("useInventory"), Ri = (0, Wi.useRef)(null), mi = (0, Wi.useRef)(null), li = (0, Wi.useRef)(null), Gi = () => {
        var ii;
        const ui = li.current;
        null !== ui && (li.current = null, clearTimeout(ui.timer), ui.ring.cancel(), ui.stopWatching(), null === (ii = Ri.current) || void 0 === ii || ii.classList.remove("DropKeyCharging"))
      }, Ii = () => {
        Gi(), Ri.current && (0, hu.g)(Ri.current, !1)
      }, vi = ii => {
        null !== li.current && li.current.pointerId !== ii.pointerId || Ii()
      };
      (0, Ji.c)("hotbarSlotRequested", Gi), (0, Ji.c)("hotbarScrolled", Gi);
      const Pi = !1 !== ei;
      Re(Pi, Ii), (0, Wi.useEffect)((() => {
        !ui && Pi || Ii()
      }), [ui, Pi]), (0, Wi.useEffect)((() => Gi), []);
      const Di = (0, Te.c)(Ii, {
        pressesOnPointerDown: !0
      });
      return Pi ? (0, Si.jsxs)(Oe.e, {
        ref: Ri,
        slot: Oe.i.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Ui("touchKeys:drop"),
        ...Di,
        onPointerDown: ii => {
          (0, hu.g)(ii.currentTarget, !0), "touch" !== ii.pointerType && (0, ge.d)(ii.currentTarget, ii.pointerId), Gi();
          const ui = ii.nativeEvent;
          if (!(0, cU.e)(KU.u.Drop, ui)) return;
          ii.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Ui
          } = ui, ei = ii => {
            ii.pointerId !== Ui && Ii()
          };
          window.addEventListener("pointerdown", ei, {
            capture: !0
          });
          let Ri = () => {};
          if (null === Zi.gameBridge.untilState("hotbar")) {
            const ii = Zi.gameBridge.latest("hotbar").selectedSlot;
            Ri = Zi.gameBridge.subscribe("hotbar", (ui => {
              ui.selectedSlot !== ii && Ii()
            }))
          }
          const {
            isTrusted: Wi
          } = ui;
          li.current = {
            pointerId: Ui,
            ring: ue(mi.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", ei, {
                capture: !0
              }), Ri()
            },
            timer: setTimeout((() => {
              Gi(), (0, cU.e)(KU.u.DropStack, {
                isTrusted: Wi,
                timeStamp: performance.now()
              }) && JU.h.play("lockLocked")
            }), wU)
          }
        },
        onPointerUp: vi,
        onPointerCancel: vi,
        onPointerMove: ii => {
          null !== li.current && (li.current.pointerId !== ii.pointerId || bU(ii, ii.currentTarget.getBoundingClientRect()) || Ii())
        },
        children: [(0, Si.jsx)(Ni.e, {
          name: "hand-holding-box"
        }), (0, Si.jsx)(Ue, {
          ref: mi,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var ke = Ui(13400);

    function je(ii) {
      let {
        atHome: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), ei = (0, ke.m)((0, si.o)("runningSpeed"), (0, si.o)("walkingSpeed")), Ri = (0, ie.E)((0, Ie.h)().hudElements, "sprint"), mi = (0, Ii.i)(ke.d, (0, ke.g)()), Gi = (0, Vu.d)();
      return (0, Wi.useEffect)((() => {
        ei && !Ri || (0, ke.j)(!0)
      }), [ei, Ri]), (0, Wi.useEffect)((() => () => {
        (0, ke.j)(!0)
      }), []), !ei || Gi ? null : (0, Si.jsx)("div", {
        className: li()("TouchSprintHit", {
          AtHome: ui
        }),
        role: "switch",
        "aria-checked": mi,
        "aria-label": Ui("touchKeys:sprint"),
        [me]: "",
        onClick: () => {
          (0, ke.j)(!(0, ke.g)())
        },
        children: (0, Si.jsx)("div", {
          className: li()("TouchKey TouchSprintKey", {
            Lit: mi
          }),
          children: (0, Si.jsx)(Ni.e, {
            name: mi ? "person-running" : "person-walking"
          })
        })
      })
    }
    const ne = new WeakMap;
    class Ve {
      constructor(ii) {
        this.zones = ii, this.followed = new Map, this.onStart = ii => {
          if (this.releaseMissing(ii.touches), ii.target instanceof HTMLCanvasElement)
            for (let Ui = 0; Ui < ii.changedTouches.length; Ui++) {
              var ui;
              const {
                identifier: ei,
                clientX: Ri,
                clientY: Wi
              } = ii.changedTouches[Ui];
              this.release(ei);
              const mi = this.zones.hitZone(Ri, Wi);
              if (!mi) continue;
              const {
                key: li
              } = mi;
              null === (ui = ne.get(li)) || void 0 === ui || ui.cancel();
              const Gi = {
                hit: mi.element,
                key: li,
                x: mi.x,
                y: mi.y,
                reach: .6 * mi.radius
              };
              this.followed.set(ei, Gi), (0, hu.g)(mi.element, !0), He(Gi, Ri, Wi)
            }
        }, this.onMove = ii => {
          this.releaseMissing(ii.touches);
          for (let ui = 0; ui < ii.changedTouches.length; ui++) {
            const {
              identifier: Ui,
              clientX: ei,
              clientY: Ri
            } = ii.changedTouches[ui], Wi = this.followed.get(Ui);
            Wi && He(Wi, ei, Ri)
          }
        }, this.onEnd = ii => {
          for (let ui = 0; ui < ii.changedTouches.length; ui++) this.release(ii.changedTouches[ui].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const ii = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, ii), document.addEventListener("touchmove", this.onMove, ii), document.addEventListener("touchend", this.onEnd, ii), document.addEventListener("touchcancel", this.onEnd, ii), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(ii) {
        for (const ui of [...this.followed.keys()]) QU(ii, ui) || this.release(ui)
      }
      releaseAll() {
        for (const ii of [...this.followed.keys()]) this.release(ii)
      }
      release(ii) {
        const ui = this.followed.get(ii);
        if (!ui) return;
        this.followed.delete(ii);
        for (const Ri of this.followed.values())
          if (Ri.key === ui.key) return;
        (0, hu.g)(ui.hit, !1);
        const {
          key: Ui
        } = ui, ei = Ui.style.translate;
        Ui.style.translate = "", ei && ne.set(Ui, Ui.animate({
          translate: [ei, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function He(ii, ui, Ui) {
      let {
        key: ei,
        x: Ri,
        y: Wi,
        reach: mi
      } = ii;
      const li = ui - Ri,
        Gi = Ui - Wi,
        Ii = Math.min(1, mi / (Math.hypot(li, Gi) || 1));
      ei.style.translate = `${li*Ii}px ${Gi*Ii}px`
    }
    var Ee = Ui(1803);
    const fe = "threeFingerHintShown",
      Ne = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let ye = 0,
      Ke = !1;

    function ce() {
      const ii = new Set;
      let ui = -1 / 0,
        Ui = -1 / 0,
        ei = null,
        Wi = 0;
      const mi = () => {
          ii.clear()
        },
        li = mi => {
          if (mi.touches.length > 0) return;
          for (let ui = 0; ui < mi.changedTouches.length; ui++) ii.add(mi.changedTouches[ui].identifier);
          const li = ii.size;
          if (li < 3 || !(0, ee.E)()) return;
          if (Wi = li, null !== ei) return;
          const Gi = performance.now(),
            Ii = ui >= Gi - 200;
          ei = setTimeout((() => {
            if (ei = null, !(0, ee.E)()) return;
            const ii = Ui >= Gi - 200 || document.hidden;
            ! function(ii, ui) {
              var Ui;
              const ei = (0, WU.getOperatingSystem)();
              ye < 5 && (ye++, (0, Ri.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === ui ? `${ei}:${ii}` : `${ei}:${ii}:${ui}`
              })), null === ui && (Ke || !0 === Oi.i.getItem(fe) || (Ke = !0, Oi.i.setItem(fe, !0), Ee.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Ui = Ne[ei]) && void 0 !== Ui ? Ui : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Wi, ii ? "hide" : Ii ? "blur" : null)
          }), 500)
        },
        Gi = () => {
          Ui = performance.now()
        },
        Ii = () => {
          ui = performance.now()
        },
        vi = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", mi, vi), document.addEventListener("touchcancel", li, vi), document.addEventListener("visibilitychange", Gi), window.addEventListener("blur", Ii), window.addEventListener("resize", Gi), window.addEventListener("orientationchange", Gi), () => {
        document.removeEventListener("touchstart", mi, vi), document.removeEventListener("touchcancel", li, vi), document.removeEventListener("visibilitychange", Gi), window.removeEventListener("blur", Ii), window.removeEventListener("resize", Gi), window.removeEventListener("orientationchange", Gi), null !== ei && clearTimeout(ei)
      }
    }
    var oe = Ui(42344);
    const Fe = () => {
      const ii = (0, nu.k)(),
        ui = (0, Li.z)(),
        Ui = (0, ai.l)();
      return ii || ui || Ui
    };

    function xe(ii) {
      (0, oU.l)(ii.x, ii.y), 0 === ii.x && 0 === ii.y || Di.h.dS("stickMoved")
    }
    const ae = (0, Wi.memo)((function() {
        const ii = Fe(),
          ui = (0, Vu.d)(),
          {
            joystickMode: Ui,
            touchSpeedCurve: ei,
            autorun: Ri
          } = (0, di.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Wi.useEffect)((() => ((0, FU.g)(KU.x.TouchControls, KU.x.TouchControls), () => {
          (0, FU.g)(KU.x.TouchControls, 0), (0, oU.l)(0, 0)
        })), []), (0, Wi.useEffect)(ce, []), (0, Si.jsx)("div", {
          className: li()("TouchMovementWrapper", {
            Hidden: ii,
            UnderInventory: ui
          }),
          "data-camera-keeper": "",
          children: (0, Si.jsx)(ze, {
            onMove: xe,
            mode: Ui,
            speedCurve: ei ? se : void 0,
            autorun: Ri,
            keys: (0, Si.jsx)(je, {
              atHome: !(0, Qe.r)(Ui)
            })
          })
        })
      })),
      Ae = (0, Wi.memo)((function() {
        const ii = Fe(),
          ui = (0, Vu.d)(),
          Ui = ii || ui,
          {
            clientEscMenuOptions: ei
          } = (0, di.j)(["clientEscMenuOptions"]),
          Ri = ei.touchActionButtons;
        (0, Wi.useEffect)((() => new Ve(oU.j).start()), []), (0, Wi.useEffect)((() => {
          Di.h.dS(zu.d)
        }), [Ui]);
        const mi = (0, Wi.useRef)(null),
          Gi = (0, Ou.i)(Ri, mi);
        return (0, Si.jsxs)("div", {
          ref: mi,
          className: li()("TouchComponentsButtons", {
            Hidden: Ui
          }),
          "data-camera-keeper": "",
          children: [(0, Si.jsx)(he, {
            lockable: ei.jumpLock && !Ui
          }), (0, Si.jsx)(eR, {
            hidden: Ui,
            actionButtons: Ri,
            contextSlots: Gi
          }), (0, Si.jsx)(Me, {}), (0, Si.jsx)(be, {}), (0, Si.jsx)(re, {
            hidden: Ui
          })]
        })
      }));

    function Me() {
      const ii = (0, si.o)("canCrouch"),
        ui = (0, Ji.j)("crouching"),
        {
          keyRef: Ui,
          handlers: ei
        } = (0, Oe.o)(KU.u.Crouch, !1 !== ii),
        Ri = (0, oe.e)();
      return !1 === ii ? null : (0, Si.jsx)(Oe.e, {
        ref: Ui,
        slot: Oe.i.Crouch,
        className: li()("CrouchKey", {
          CrouchKeyHinted: Ri
        }),
        lit: ui,
        ...ei,
        children: (0, Si.jsx)(Ni.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function be() {
      const {
        t: ii
      } = (0, ti.H)(), ui = (0, si.o)("canUseZoomKey"), {
        keyRef: Ui,
        handlers: ei
      } = (0, Oe.o)(KU.u.Zoom, !1 !== ui);
      return !1 === ui ? null : (0, Si.jsx)(Oe.e, {
        ref: Ui,
        slot: Oe.i.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": ii("touchKeys:zoom"),
        ...ei,
        children: (0, Si.jsx)(Ni.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Je = [{
        icon: "arrows-rotate"
      }],
      we = [{
        icon: "Arrow"
      }],
      Be = [{
        icon: "crosshairs"
      }],
      pe = [{
        icon: "swords"
      }],
      Le = [{
        icon: "hand-back-point-up"
      }],
      Ce = [{
        icon: "Firecracker"
      }];

    function iR(ii, ui, Ui, ei) {
      return {
        id: JSON.stringify(ui),
        render: Ri => (0, Si.jsx)(RR, {
          code: ii,
          slot: Ri,
          icon: ui,
          label: ei,
          hidden: Ui
        })
      }
    }

    function uR(ii, ui) {
      return {
        id: "fly",
        render: Ui => (0, Si.jsx)(UR, {
          slot: Ui,
          flying: ii,
          label: ui
        })
      }
    }

    function UR(ii) {
      let {
        slot: ui,
        flying: Ui,
        label: ei
      } = ii;
      return (0, Si.jsx)(Oe.e, {
        slot: ui,
        className: "FlyKey",
        lit: Ui,
        label: ei,
        ...(0, Oe.l)(((ii, ui) => {
          (0, cU.t)(KU.u.Fly, ii, ui)
        })),
        children: (0, Si.jsx)(Ni.e, {
          name: "feather-pointed"
        })
      })
    }

    function eR(ii) {
      var ui, Ui, ei, Ri, Wi, mi;
      let {
        hidden: li,
        actionButtons: Gi,
        contextSlots: Ii
      } = ii;
      const {
        t: vi
      } = (0, ti.H)(), {
        gun: Pi,
        aimable: Di,
        chargeName: Zi,
        dashName: Xi
      } = (0, Ji.j)("heldItemAim"), Qi = (0, Ji.j)("gliderBoostFuel"), {
        canFly: zi,
        flying: Yi
      } = (0, Ji.j)("flight"), di = (0, si.o)("touchscreenActionButton"), Oi = (0, ie.E)((0, Ie.h)().hudElements, "extra"), Ti = Pi ? Je : di, qi = Di ? {
        icon: we,
        label: vi("touchKeys:aim")
      } : null, gi = null !== Zi ? {
        icon: [{
          icon: Zi
        }]
      } : null, ri = null !== Xi ? {
        icon: [{
          icon: Xi
        }],
        label: vi("touchKeys:dash"),
        zone: oU.b.Use
      } : null, ki = Pi && qi ? {
        icon: pe,
        label: vi("touchKeys:fire")
      } : null, ji = null !== (ui = null !== (Ui = null !== ki && void 0 !== ki ? ki : qi) && void 0 !== Ui ? Ui : gi) && void 0 !== ui ? ui : ri, ni = null !== (ei = null === (Ri = null !== (Wi = null !== gi && void 0 !== gi ? gi : qi) && void 0 !== Wi ? Wi : ri) || void 0 === Ri ? void 0 : Ri.icon) && void 0 !== ei ? ei : Le, Vi = [!Gi && ji ? iR(null !== (mi = ji.zone) && void 0 !== mi ? mi : oU.b.Action2, ji.icon, li, ji.label) : null, Pi ? iR(oU.b.Action3, Be, li, vi("touchKeys:scope")) : null, zi ? uR(Yi, vi("touchKeys:fly")) : null];
      return (0, Si.jsxs)(Si.Fragment, {
        children: [Ti && (0, Si.jsx)(RR, {
          code: oU.b.Action1,
          slot: Oe.i.Game,
          icon: Ti,
          label: Pi ? vi("touchKeys:reload") : void 0,
          hidden: li
        }, JSON.stringify(Ti)), Gi && (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)(RR, {
            code: oU.b.Attack,
            slot: Oe.i.Attack,
            icon: pe,
            name: vi("touchKeys:attack"),
            hidden: li
          }), (!Pi || Oi) && (0, Si.jsx)(RR, {
            code: oU.b.Use,
            slot: Oe.i.Use,
            icon: ni,
            name: vi("touchKeys:use"),
            hidden: li
          })]
        }), (0, Oe.j)(Vi, Ii), Qi > 0 && (0, Si.jsx)(RR, {
          code: oU.b.Boost,
          slot: Oe.i.Context,
          className: "BoostKey",
          icon: Ce,
          label: vi("touchKeys:boost", {
            fuel: Qi > 99 ? "99+" : Qi
          }),
          hidden: li
        })]
      })
    }

    function RR(ii) {
      let {
        code: ui,
        slot: Ui,
        icon: ei,
        label: Ri,
        name: Wi,
        hidden: mi,
        className: Gi
      } = ii;
      const Ii = (0, Oe.w)(ui, mi);
      return (0, Si.jsx)(Oe.e, {
        ref: Ii,
        slot: Ui,
        className: li()("TouchActionKey", Gi),
        canvasZone: !0,
        label: Ri,
        role: void 0 !== Wi ? "img" : void 0,
        "aria-label": Wi,
        children: (0, Si.jsx)(vi.b, {
          text: ei
        })
      })
    }
    var WR = Ui(4024),
      mR = Ui(1125),
      lR = Ui(42273),
      GR = Ui(1402),
      IR = Ui.n(GR);

    function vR(ii) {
      return "string" === typeof ii ? ii : "str" in ii && "string" === typeof ii.str ? ii.str : null
    }

    function SR(ii) {
      let ui = null,
        Ui = !1;
      for (let Wi = 0; Wi < ii.length; Wi++) {
        const mi = vR(ii[Wi]);
        if (null === mi) continue;
        const li = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(mi);
        if (null !== ui || null === li && /\d/.test(mi)) return null;
        if (null !== li && (Ui || li[1].includes("+"))) {
          var ei, Ri;
          const ii = null !== (ei = null === (Ri = li[3]) || void 0 === Ri ? void 0 : Ri.length) && void 0 !== ei ? ei : 0;
          ui = {
            part: Wi,
            before: li[1],
            amount: Number(0 === ii ? li[2] : `${li[2]}.${li[3]}`),
            decimals: ii
          }
        }
        Ui ||= mi.includes("+")
      }
      return ui
    }

    function PR(ii) {
      return "string" === typeof ii ? "" : {
        ...ii,
        str: ""
      }
    }

    function DR(ii, ui) {
      const Ui = SR(ii),
        ei = SR(ui);
      if (null === Ui || null === ei || ii.length !== ui.length || Ui.part !== ei.part || Ui.before !== ei.before) return null;
      if (!ii.every(((ii, ei) => ei === Ui.part ? IR()(PR(ii), PR(ui[ei])) : IR()(ii, ui[ei])))) return null;
      const Ri = Math.max(Ui.decimals, ei.decimals);
      if (Ri > 20) return null;
      const Wi = (Ui.amount + ei.amount).toFixed(Ri);
      if (Number(Wi) > Number.MAX_SAFE_INTEGER) return null;
      const mi = `${Ui.before}${0===Ri?Wi:Wi.replace(/\.?0+$/,"")} XP`;
      return ii.map(((ii, ui) => ui !== Ui.part ? ii : "string" === typeof ii ? mi : {
        ...ii,
        str: mi
      }))
    }

    function ZR(ii) {
      return null !== SR(ii)
    }
    const XR = (0, Wi.memo)((function() {
      (0, ri.c)();
      const ii = (0, Wi.useRef)([]),
        ui = (0, ci.b)(),
        Ui = (0, Wi.useRef)(0),
        ei = (0, Wi.useRef)(0),
        Ri = (0, Wi.useRef)([]),
        mi = (0, Wi.useRef)(null);

      function li(ui) {
        ii.current = ii.current.filter((ii => ii.id !== ui))
      }

      function Gi(Ui, ei, Ri, Wi, mi) {
        if (mi && ZR(Ui)) {
          const ui = ii.current.filter((ii => ii.isMessage && ZR(ii.content)));
          ui.length >= 6 && (clearTimeout(ui[0].removeTimeout), li(ui[0].id))
        }
        const Gi = (0, mR.d)(),
          Ii = setTimeout((() => {
            li(Gi), ui()
          }), Wi);
        Zi.gameBridge.send("recordFlyingMiddleText", {
          content: Ui,
          ER: ei,
          angle: Ri,
          fR: Wi
        }), ii.current.push({
          id: Gi,
          content: Ui,
          ER: ei,
          fR: Wi,
          removeTimeout: Ii,
          angle: Ri,
          isMessage: mi
        }), ui()
      }
      return (0, Ji.c)("shotDamageToShow", (ii => {
        let {
          damage: ui,
          wasCrit: Ui,
          distance: ei
        } = ii;
        const Ri = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Gi(Ui ? [{
          str: ui.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [ui.toString()], ei, Ri, 1e3, !1)
      })), (0, Ii.h)("flyingMiddleMessage", (ii => {
        let {
          content: ui,
          ER: Wi,
          fR: li
        } = ii, Ii = !1;
        for (let Ui = Ri.current.length - 1; Ui >= 0 && !Ii; Ui--) {
          const ii = Ri.current[Ui],
            ei = ii.ER === Wi && ii.fR === li ? DR(ii.content, ui) : null;
          null !== ei && (ii.content = ei, Ii = !0)
        }
        Ii || Ri.current.push({
          content: ui,
          ER: Wi,
          fR: li
        });
        const vi = () => {
          const {
            content: ii,
            ER: ui,
            fR: Wi
          } = Ri.current.shift(), mi = function(ii) {
            const ui = -Math.PI / 4,
              Ui = Math.PI / 4,
              ei = Ui - ui,
              Ri = (1 + Math.sqrt(5)) / 2,
              Wi = 2 * Math.PI / (Ri * Ri);
            let mi = ii + Wi;
            for (; mi > Ui;) mi -= ei;
            for (; mi < ui;) mi += ei;
            const li = Math.PI / 6;
            if (Math.abs(mi - ii) < li) {
              mi = ii + (Math.sign(mi - ii) || 1) * li, mi > Ui && (mi = ii - li), mi < ui && (mi = ii + li)
            }
            return mi
          }(ei.current);
          ei.current = mi, Ui.current = Date.now(), Gi(ii, ui, mi, Wi, !0)
        };
        if (!mi.current) {
          const ii = () => {
            Ri.current.length > 0 && vi(), 0 === Ri.current.length && (clearInterval(mi.current), mi.current = null)
          };
          mi.current = setInterval(ii, 200), Ui.current + 200 < Date.now() && ii()
        }
        for (; Ri.current.length > 4;) vi()
      })), (0, Ii.h)("forceFlyingMiddleMessage", (ii => {
        let {
          content: ui,
          ER: Ui,
          angle: ei,
          fR: Ri
        } = ii;
        Gi(ui, Ui, ei, Ri, !0)
      })), (0, Wi.useEffect)((() => () => {
        clearInterval(mi.current), mi.current = null;
        for (const ui of ii.current) clearTimeout(ui.removeTimeout)
      }), []), (0, lR.d)(ii.current.some((ii => ii.isMessage))), (0, Si.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: ii.current.map((ii => {
          const {
            id: ui,
            content: Ui,
            ER: ei,
            fR: Ri,
            angle: Wi
          } = ii;
          return ii.pos || (ii.pos = function(ii, ui) {
            const Ui = 50 / (ii ** .7 * .35);
            return {
              x: Ui * Math.sin(ui),
              y: -Ui * Math.cos(ui)
            }
          }(ei, Wi)), (0, Si.jsx)(QR, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Ri,
            enterActiveStyle: {
              transform: `translate(${ii.pos.x}vw, ${ii.pos.y}vh)`,
              transition: `transform ${Ri}ms ease-out`
            },
            children: (0, Si.jsx)("div", {
              children: (0, Si.jsx)(vi.b, {
                text: Ui
              })
            })
          }, ui)
        }))
      })
    }));

    function QR(ii) {
      let {
        children: ui,
        className: Ui,
        classNames: ei,
        timeout: Ri,
        enterActiveStyle: mi
      } = ii;
      const [li, Gi] = (0, Wi.useState)(!1), [Ii, vi] = (0, Wi.useState)(!1), Pi = (0, Wi.useRef)(null);
      return (0, Wi.useEffect)((() => {
        Gi(!0)
      }), []), (0, Si.jsx)(WR.d, {
        className: Ui,
        classNames: ei || Ui,
        in: li,
        timeout: Ri,
        nodeRef: Pi,
        onEntering: () => {
          vi(!0)
        },
        children: (0, Wi.cloneElement)(ui, {
          ref: Pi,
          style: Ii && mi || void 0
        })
      })
    }
    var zR = Ui(42352);

    function YR() {
      var ii, ui;
      const Ui = (0, Ji.j)("health"),
        ei = null !== (ii = null === (ui = (0, si.o)("_spectatorHud")) || void 0 === ui ? void 0 : ui.watchingId) && void 0 !== ii ? ii : null;
      return (0, Si.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Si.jsx)(zR.c, {
          placement: "statBars"
        }), (0, Si.jsx)(dR, {
          actualValue: Ui.shield,
          maxValue: Ui.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Si.jsx)(dR, {
          actualValue: Ui.health,
          maxValue: Ui.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Ri = Ui.health, Wi = Ui.maxHealth, null !== Ri && null !== Wi && Wi > 0 && Ri > 0 && Math.ceil(Ri) < .2 * Wi && (0, Si.jsx)(sR, {
            health: Ui.health
          }, null !== ei && void 0 !== ei ? ei : ""))
        })]
      });
      var Ri, Wi
    }

    function dR(ii) {
      let {
        actualValue: ui,
        maxValue: Ui,
        hideAtValue: ei,
        icon: Ri,
        className: Wi,
        outline: mi
      } = ii;
      return (0, ri.f)(), null === ui || null === Ui || ui === ei || Ui === ei ? null : (0, Si.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, Si.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Si.jsx)("div", {
            className: `BottomScreenStatBar ${Wi}`,
            style: {
              transform: `scaleX(${Math.max(ui/Ui,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Si.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Si.jsx)(Ni.e, {
              name: Ri
            }), ` ${Math.ceil(ui)}/${Ui}`]
          })]
        }), mi]
      })
    }

    function sR(ii) {
      let {
        health: ui
      } = ii;
      const [Ui, ei] = (0, Wi.useState)({
        health: ui,
        hits: 0
      });
      return ui !== Ui.health && ei({
        health: ui,
        hits: ui < Ui.health ? Ui.hits + 1 : Ui.hits
      }), (0, Si.jsx)("div", {
        className: "LowHealthOutline"
      }, Ui.hits)
    }
    var OR = Ui(39285),
      tR = Ui(7291),
      TR = Ui(138),
      qR = Ui(1557),
      hR = Ui(6033),
      gR = Ui(1939),
      rR = Ui(1755),
      kR = Ui(6717),
      jR = Ui(3450),
      nR = Ui(2633),
      VR = Ui(3043),
      HR = Ui(143),
      ER = Ui(6801),
      fR = Ui(829);

    function NR(ii, ui) {
      let {
        shownName: Ui,
        lifeformType: ei
      } = ii;
      return null !== Ui ? Ui : null !== ei ? ui(`lifeform:${(0,Ai.Bd)(ei)}`) : null
    }
    var yR = Ui(5484),
      KR = Ui(5476),
      cR = Ui(6888),
      oR = Ui(5470),
      FR = Ui(5516),
      xR = Ui(39488),
      aR = Ui(1397),
      AR = Ui(5434);

    function MR(ii) {
      let {
        config: ui,
        track: Ui,
        xp: ei,
        tileState: Ri
      } = ii;
      const {
        t: Wi
      } = (0, ti.H)(), mi = (0, aR.d)().userContext.getOwnedCosmeticPacks(), Gi = (0, oR.l)(ui, ei), Ii = (0, oR.p)(ui, ei), vi = Gi < ui.tierCount ? Gi + 1 : null, Pi = Math.min(4, ui.tierCount), Di = Math.max(1, Math.min(Gi - 1, ui.tierCount - Pi + 1)), Zi = null !== vi ? vi - Di : Gi - Di, Xi = null !== vi && vi > Di ? vi - Di : Zi + 1, Qi = Ii.xpForNextTier - Ii.xpIntoTier, zi = Ii.xpForNextTier > 0 ? Ii.xpIntoTier / Ii.xpForNextTier : 1, Yi = {
        "--road-cols": Pi,
        "--road-fill": Zi,
        "--road-chip": Xi
      }, di = [];
      for (let li = 0; li < Pi; li++) di.push(Di + li);
      return (0, Si.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Yi,
        children: [(0, Si.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Si.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Si.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), di.map((ii => (0, Si.jsxs)("div", {
            className: li()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: ii === vi,
              SeasonPassRoadColumnAhead: null !== vi && ii > vi
            }),
            children: [(0, Si.jsx)(FR.f, {
              reward: (0, oR.h)(ui, {
                tier: ii,
                track: Ui
              }),
              tileState: Ri(ii),
              track: Ui,
              size: "small",
              ownedSuperGems: (0, AR.k)(ui, {
                tier: ii,
                track: Ui
              }, mi)
            }), (0, Si.jsx)(xR.d, {
              tier: ii,
              state: ii === vi ? "earning" : ii <= Gi ? "reached" : "locked",
              progress: zi,
              size: "small"
            })]
          }, ii))), null !== vi && (0, Si.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Wi("seasonPass:xpToGo", {
              xp: Qi
            })
          })]
        }), Di + Pi - 1 < ui.tierCount && (0, Si.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", ui.tierCount]
        })]
      })
    }
    var bR = Ui(5450);
    const JR = (0, Wi.memo)((function() {
      const {
        t: ii
      } = (0, ti.H)(), ui = (0, cR.d)(), Ui = (0, KR.k)("listen");
      if (null === ui || ui.seasonPassRoomXp <= 0) return null;
      const ei = "loaded" === Ui.status ? Ui.view : null,
        Ri = ei ? ei.config : (0, bR.c)(),
        Wi = KR.b.getProvisionalXp(ui),
        mi = ui.seasonPassLifeXp > 0 ? ii("seasonPass:xpThisLife", {
          xp: ui.seasonPassLifeXp
        }) : ii("seasonPass:xpSinceJoined", {
          xp: ui.seasonPassRoomXp
        }),
        li = ei ? (0, yR.k)(ei) : null;
      return (0, Si.jsxs)(qR.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Si.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [mi, li && (0, Si.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Si.jsx)(Ni.e, {
              name: "angles-up"
            }), " ", ii("seasonPass:xpBoostMultiplier", {
              multiplier: li.multiplier
            })]
          })]
        }), Ri && null !== Wi && (0, Si.jsx)(wR, {
          config: Ri,
          view: ei,
          xp: Wi
        })]
      })
    }));

    function wR(ii) {
      var ui;
      let {
        config: Ui,
        view: ei,
        xp: Ri
      } = ii;
      const Wi = null !== ei && void 0 !== ei && ei.state.hasHyperRank ? "hyper" : "free",
        mi = ei ? {
          ...ei.state,
          xp: Math.max(Ri, ei.state.xp)
        } : null;
      return (0, Si.jsx)(MR, {
        config: Ui,
        track: Wi,
        xp: null !== (ui = null === mi || void 0 === mi ? void 0 : mi.xp) && void 0 !== ui ? ui : Ri,
        tileState: ii => mi ? (0, yR.o)(Ui, mi, {
          tier: ii,
          track: Wi
        }) : "locked"
      })
    }
    var BR = Ui(6728),
      pR = Ui(6730),
      LR = Ui(6250),
      CR = Ui(6938);

    function iW() {
      const {
        isUiHiddenByPostMatch: ii
      } = (0, di.j)(["isUiHiddenByPostMatch"]), ui = !0 === (0, CR.h)();
      return ii && ui && (0, LR.j)()
    }

    function uW() {
      const [ii] = (0, ri.c)();
      return ii > 925
    }
    const UW = "postMatchPlayInLobby";

    function eW() {
      Di.h.dS(UW, null)
    }
    var RW = Ui(42357);
    const WW = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      mW = (0, Wi.memo)((function() {
        var ii, ui;
        const Ui = (0, ri.c)(),
          ei = (0, Xi.useNavigatePreserveSearch)(),
          {
            t: Ri
          } = (0, ti.H)(),
          {
            loadingOverlayVisible: mi
          } = (0, di.j)(["loadingOverlayVisible"]),
          Gi = (0, Li.v)(),
          [vi, Pi] = (0, Wi.useState)(!1),
          [Di, Qi] = (0, Wi.useState)(!0),
          [zi, Yi] = (0, Wi.useState)(null),
          Oi = (0, ci.b)();
        (0, Ii.h)(ku.b, Oi);
        const Ti = (0, ku.t)(),
          qi = (0, ku.o)(),
          gi = (0, RW.b)(),
          ki = (0, si.o)("respawnButtonText"),
          ji = (0, si.o)("usePlayAgainButton"),
          ni = (0, si.o)("useRespawnButton"),
          {
            gameNameWithVariation: Vi
          } = (0, Ji.j)("connectedGame"),
          Hi = (0, Wi.useRef)(nR.e.get("secsToRespawn")),
          Ei = (0, Wi.useRef)(Zi.gameBridge.latest("localPlayerAlive")),
          fi = (0, Wi.useRef)(nR.e.get("secsToRespawn")),
          yi = (0, Wi.useRef)(nR.e.get("autoRespawn")),
          Ki = (0, Wi.useRef)(null);
        (0, Wi.useEffect)((() => () => {
          clearInterval(Ki.current)
        }), []);
        const oi = (0, Wi.useRef)(0),
          Fi = (0, Wi.useRef)(0),
          [xi, ai] = (0, Wi.useState)(!1),
          [Ai, Mi] = (0, Wi.useState)(!1),
          bi = (0, Wi.useRef)(!1),
          wi = (0, Wi.useRef)(null),
          Bi = ii => {
            bi.current = ii, Mi(ii), ii || (clearTimeout(wi.current), wi.current = null)
          };
        (0, Wi.useEffect)((() => () => {
          clearTimeout(wi.current)
        }), []);
        const Ci = (0, Wi.useRef)(null),
          iu = (0, Wi.useRef)(null),
          uu = (0, Wi.useRef)(null);
        (0, si.k)("secsToRespawn", (ii => {
          console.log("Received new secsToRespawn with", ii, "and current canRespawn value of ", yi.current), fi.current = ii, Wu()
        })), (0, si.k)("autoRespawn", (ii => {
          console.log("Received autorespawn", ii, "current canRespawn value of ", Hi.current), yi.current = ii, Wu()
        }));
        const Uu = ii => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", ii), ii || oi.current++, Ei.current = ii, Wu()
        };
        (0, Ji.c)("localPlayerAliveSet", Uu), (0, Ii.h)(jR.B, (ii => {
          "connected" === ii && !Ei.current && yi.current && Hi.current <= 0 && (Fi.current = 0, lu())
        })), (0, Ii.h)(UW, (() => {
          Ei.current || yi.current || !nR.e.get("useRespawnButton") || (Bi(!0), mu(1e3 * Math.max(Hi.current, 0)), Hi.current <= 0 && lu())
        })), (0, Wi.useEffect)((() => {
          const ii = Zi.gameBridge.latest("localPlayerAlive");
          ii === Ei.current ? (console.log("Updating respawn component from initial mount"), Wu()) : Uu(ii)
        }), []), (0, Wi.useEffect)((() => {
          if (vi) return di.c.set({
            deathScreenShown: !0
          }), () => {
            di.c.set({
              deathScreenShown: !1
            })
          }
        }), [vi]), (0, Wi.useEffect)((() => {
          if (vi) {
            ai(!1);
            const ii = setTimeout((() => {
              ai(!0)
            }), 600);
            return () => {
              clearTimeout(ii)
            }
          }
          return () => {}
        }), [vi]);
        (0, Ji.c)("kill", (ii => {
          let {
            killer: ui,
            victim: Ui,
            withItem: ei
          } = ii;
          if (!Ui.local) return;
          const Wi = ((ii, ui) => {
            if (ii.local) {
              const ii = WW[ui];
              return ii ? Ri(ii) : null
            }
            const Ui = NR(ii, Ri);
            return Ui ? Ri("respawnPage:killedBy", {
              name: Ui
            }) : null
          })(ui, ei);
          Wi && Yi({
            text: Wi,
            deathCount: Ei.current ? oi.current + 1 : oi.current
          })
        }));
        const eu = () => {
            vi && yi.current && Ei.current && xi && Pi(!1)
          },
          Ru = vi && yi.current && Ei.current && xi && !mi;
        (0, Ii.h)("usedKeyboard", (() => {
          eu()
        })), (0, pR.c)("respawn", Ru, eu);
        const Wu = () => {
            Qi(fi.current >= 3 || !yi.current), Ei.current ? (clearInterval(Ki.current), Ki.current = null, bi.current && Bi(!1), yi.current && !(0, ku.g)() ? Oi() : Pi(!1)) : (Pi(!0), Hi.current = fi.current, Oi(), console.log("Running respawn stats updated", yi.current, Hi.current), yi.current && Hi.current <= 0 && lu(), clearInterval(Ki.current), Hi.current > 0 && (Ki.current = setInterval((() => {
              Hi.current = Math.max(Hi.current - 1, 0), Oi(), Hi.current <= 0 && (clearInterval(Ki.current), Ki.current = null, (nR.e.get("autoRespawn") || bi.current) && lu())
            }), 1e3)))
          },
          mu = function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            bi.current && (clearTimeout(wi.current), wi.current = setTimeout((() => {
              bi.current && !Ei.current && Bi(!1)
            }), 5e3 + ii))
          },
          lu = () => {
            if (Date.now() - Fi.current > 1e3) {
              const ii = () => {
                Zi.gameBridge.send("respawn", null), Fi.current = Date.now(), mu()
              };
              nR.e.get("autoRespawn") ? ii() : (clearTimeout(wi.current), wi.current = null, (0, rR.jb)((() => {
                ii()
              }), "video_respawn"))
            } else mu()
          },
          Gu = (0, Wi.useMemo)((() => {
            var ii;
            return null === (ii = (0, HR.t)(Vi)) || void 0 === ii ? void 0 : ii.otherGameLinksOnRespawnPage
          }), [Vi]),
          Iu = 0 === Hi.current,
          vu = (null === zi || void 0 === zi ? void 0 : zi.deathCount) === oi.current ? zi.text : null,
          Su = iW(),
          Pu = !1 === (0, CR.h)(),
          Du = null === (0, si.o)("postMatchReport"),
          [Zu, Xu] = (0, Wi.useState)(!1),
          [Qu, zu] = (0, Wi.useState)(Su);
        Qu !== Su ? (zu(Su), Xu(!Su && Du)) : Zu && vi && Xu(!1), (0, Wi.useEffect)((() => {
          if (!Zu) return;
          const ii = setTimeout((() => {
            Xu(!1)
          }), 3e3);
          return () => {
            clearTimeout(ii)
          }
        }), [Zu]);
        const Yu = Su || Zu && !vi && !Ei.current || Ai,
          du = (vi && Di || Yu) && !mi,
          su = function(ii, ui) {
            const {
              isUiHiddenByPostMatch: Ui
            } = (0, di.j)(["isUiHiddenByPostMatch"]), ei = iW(), [Ri, mi] = (0, Wi.useState)(!1), [li, Gi] = (0, Wi.useState)(!1);
            !Ri && ii && ei && mi(!0), !li || Ri && !Ui ? Ri && li && !ii && mi(!1) : Gi(!1);
            const Ii = Ri && !Ui && !li && !ui;
            return (0, Wi.useEffect)((() => {
              if (!Ii) return;
              const ii = setTimeout((() => {
                Gi(!0)
              }), 1e4);
              return () => {
                clearTimeout(ii)
              }
            }), [Ii]), Ri
          }(du, mi),
          Ou = Gi && Ru && null !== (ii = null === (ui = (0, bu.c)()) || void 0 === ui ? void 0 : ui.getBoundButton("menuConfirm")) && void 0 !== ii ? ii : null,
          tu = (ii, ui) => Ri("respawnPage:actionInSeconds", {
            action: ii,
            seconds: ui
          }),
          Tu = ii => Iu ? ii : tu(ii, Hi.current),
          qu = ii => {
            const ui = fi.current;
            return (0, Si.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": ui > 0 ? tu(ii, ui) : ii,
              children: (0, Si.jsx)("span", {
                children: Tu(ii)
              })
            })
          },
          hu = (0, Si.jsxs)(Si.Fragment, {
            children: [null === Ou && (Ei.current ? Ri("respawnPage:pressAnywhereToContinue") : Iu ? Ri("respawnPage:respawning") : Tu(Ri("general:respawn"))), null !== Ou && (0, Si.jsx)(BR.d, {
              text: Ri("controller:screensPressToContinue", {
                button: BR.f
              }),
              glyph: Ou,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, Si.jsx)(OR.d, {
          showing: vi && !Ai,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, Si.jsx)(kR.b, {
            show: vi || Yu,
            className: li()({
              RespawnFramingPostMatch: Yu,
              RespawnBannerTail: Yu && !Su,
              RespawnOverGameResults: Pu
            }),
            "data-holds-camera-keeper": "",
            children: (0, Si.jsxs)(tR.d, {
              close: () => {
                Pi(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: yi.current || mi || Ai ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, fR.is99NightsCrazyGamesBundle)() && (0, Si.jsx)(gR.b, {
                onClick: VR.e,
                children: Ri("homePage:backToGames")
              }), (0, Si.jsxs)("div", {
                className: "RespawnContainer",
                onClick: eu,
                children: [(0, Si.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, Si.jsx)("div", {
                    ref: iu,
                    className: "RespawnSideSquareBannerDiv",
                    children: Ui[0] > 925 && (0, LR.j)() && (0, Si.jsx)(hR.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: iu
                      },
                      showing: du,
                      keepsAd: su,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, Si.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, Si.jsxs)(qR.e, {
                      level: 3,
                      surface: "page",
                      className: li()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: Gi
                      }),
                      children: [yi.current && (null === Ti || void 0 === Ti ? void 0 : Ti({
                        secondsLeft: Hi.current,
                        totalSeconds: fi.current,
                        alive: Ei.current,
                        showing: vi,
                        status: hu
                      })), yi.current && !Ti && (0, Si.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, Si.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, Si.jsx)(Ni.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), Ri("respawnPage:youDied")]
                        }), (0, Si.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: hu
                        }), vu && (0, Si.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: vu
                        })]
                      }), !yi.current && (gu = (0, Si.jsxs)(Si.Fragment, {
                        children: [(0, Si.jsxs)("div", {
                          className: li()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !Gu
                          }),
                          children: [ji && (0, Si.jsx)(gR.j, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: gi,
                            disabled: !Iu || !xi,
                            touchPressOn: "pointerup",
                            children: qu(Ri("respawnPage:playAgain"))
                          }), ni && (0, Si.jsx)(gR.e, {
                            className: "RespawnPageButton",
                            onClick: lu,
                            padDefaultFocus: !ji,
                            padBack: "sessionBasedGame:stayInLobby" === ki,
                            disabled: !Iu || !xi,
                            touchPressOn: "pointerup",
                            children: qu(Ri(ki))
                          }), !(0, fR.is99NightsCrazyGamesBundle)() && (0, Si.jsx)(gR.N, {
                            className: "RespawnPageButton",
                            onClick: VR.e,
                            disabled: !Iu || !xi,
                            touchPressOn: "pointerup",
                            children: qu(Ri("respawnPage:exitGame"))
                          })]
                        }), Gu && (0, Si.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, Si.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: Ri("respawnPage:orTry")
                          }), (0, Si.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: Gu.map((ii => (0, Si.jsx)(ER.g, {
                              source: {
                                type: "game",
                                gameNameWithVariation: ii
                              },
                              disabled: !Iu || !xi,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, di.h)("inGameReplay"), ei((0, TR.b)(ii))
                              }
                            }, ii)))
                          })]
                        })]
                      }), qi ? qi(gu, vi) : gu), vi && (0, Si.jsx)(JR, {})]
                    })
                  }), (0, Si.jsx)("div", {
                    ref: uu,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, Si.jsx)("div", {
                  ref: Ci,
                  className: "RespawnBottom",
                  children: (0, LR.j)() && (0, Si.jsx)(hR.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: Ci
                    },
                    showing: du,
                    keepsAd: su,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var gu
      }));

    function lW(ii) {
      let {
        children: ui
      } = ii;
      return (0, Ji.i)("connectedGame", (ii => ii.replay)) ? null : (0, Wi.createElement)(Wi.Fragment, null, ui)
    }
    var GW = Ui(39517),
      IW = Ui(4815),
      vW = Ui(10405),
      SW = Ui(10403),
      PW = Ui(10397);

    function DW(ii) {
      let {
        children: ui
      } = ii;
      return (0, Si.jsx)("div", {
        className: "PostMatchTitleBand",
        children: ui
      })
    }

    function ZW(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        report: ei,
        winningGroup: Ri
      } = ui;
      if ("victory" === ui.result) return (0, Si.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Ui("postMatch:victory")
      });
      const Wi = (0, vW.r)(ui),
        mi = null !== Wi && void 0 !== Wi ? Wi : ui.winners[0];
      var li;
      if ("teamWin" === ei.outcome && void 0 !== Ri && void 0 === Wi) return (0, Si.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, Si.jsx)(SW.g, {
          report: ei,
          group: Ri
        }), " ", Ui(void 0 === (null === (li = ei.teamLabels) || void 0 === li ? void 0 : li[Ri.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === ei.outcome && void 0 !== mi) {
        const ii = Ui("postMatch:playerWins", {
          name: mi.name
        });
        return (0, Si.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: XW(ii),
          children: ii
        })
      }
      return (0, Si.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Ui("draw" === ei.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function XW(ii) {
      return {
        "--nameChars": Math.max([...ii].length, 1)
      }
    }

    function QW(ii) {
      let {
        report: ui,
        skip: Ui
      } = ii;
      const ei = (0, Ji.j)("players"),
        Ri = (0, Wi.useMemo)((() => {
          var ii;
          return (0, vW.h)(ui, null !== (ii = ei.localId) && void 0 !== ii ? ii : null)
        }), [ui, ei.localId]),
        mi = iW(),
        Gi = uW();
      return (0, Si.jsx)(tR.d, {
        close: Ui,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: li()("PostMatchScreen", "PostMatchTitleScreen", `Result-${Ri.result}`, {
          WithBanners: mi,
          WithSideBanner: mi && Gi
        }),
        cameraKeeper: !0,
        children: (0, Si.jsx)(DW, {
          children: (0, Si.jsx)(ZW, {
            view: Ri
          })
        })
      })
    }
    var zW = Ui(42359),
      YW = Ui(39523),
      dW = Ui(6943);
    const sW = (0, Wi.lazy)((() => (0, IW.d)(Promise.all([Ui.e(322), Ui.e(321)]).then((() => Ui(54736))), (ii => ii.PostMatchWinners)))),
      OW = (0, Wi.memo)((function() {
        var ii;
        const ui = (0, si.o)("postMatchReport"),
          Ui = (0, CR.h)(),
          ei = (0, GW.e)(),
          Ri = !0 === Ui && !ei,
          [mi, li] = (0, Wi.useState)(null),
          {
            isUiHidden: Gi
          } = (0, di.j)(["isUiHidden"]),
          Ii = null !== ui && Ri && mi !== ui.matchKey && !Gi,
          vi = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.matchKey) && void 0 !== ii ? ii : null,
          Pi = (0, Wi.useRef)({
            key: null,
            at: 0
          });
        null !== vi && Pi.current.key !== vi && (Pi.current = {
          key: vi,
          at: performance.now()
        });
        const Di = (0, si.o)("postMatchLobby"),
          Zi = (0, Wi.useRef)({
            lobby: null,
            at: 0
          });
        Zi.current.lobby !== Di && (Zi.current = {
          lobby: Di,
          at: performance.now()
        }), (0, Wi.useEffect)((() => {
          null === vi ? (0, CR.c)() : (0, CR.b)(vi)
        }), [vi]), (0, Wi.useEffect)((() => {
          null !== vi && void 0 !== Ui && (0, CR.g)(vi, Ui)
        }), [vi, Ui]), (0, YW.q)(Ii), (0, YW.e)(Ii);
        const {
          titleShowing: Xi,
          skip: Qi
        } = function(ii, ui) {
          var Ui;
          const ei = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.matchKey) && void 0 !== Ui ? Ui : null,
            Ri = (0, Wi.useRef)({
              key: null,
              at: 0
            });
          ui && null !== ei && Ri.current.key !== ei && (Ri.current = {
            key: ei,
            at: performance.now()
          });
          const mi = null !== ii && (0, vW.o)(ii) && Ri.current.key === ei ? Ri.current.at + vW.c : null,
            [li, Gi] = (0, Wi.useState)(null),
            Ii = null !== mi && li !== mi && performance.now() < mi;
          return (0, Wi.useEffect)((() => {
            if (null === mi || !Ii) return;
            const ii = setTimeout((() => {
              Gi(mi)
            }), Math.max(mi - performance.now(), 0));
            return () => {
              clearTimeout(ii)
            }
          }), [mi, Ii]), {
            titleShowing: Ii,
            skip: () => {
              Gi(mi)
            }
          }
        }(ui, Ii);
        return (0, Si.jsxs)(OR.d, {
          showing: Ii,
          globallyUniqueKey: "PostMatchScreen",
          children: [Ii && null !== ui && Xi && (0, Si.jsx)(QW, {
            report: ui,
            skip: Qi
          }), Ii && null !== ui && !Xi && (0, Si.jsx)(TW, {
            report: ui,
            arrivedAt: Pi.current.at,
            lobbyStartsAt: tW(Di, Zi.current.at),
            close: () => {
              li(ui.matchKey)
            }
          }, ui.matchKey)]
        })
      }));

    function tW(ii, ui) {
      if (null !== ii) return ii.neverStarts ? "never" : null === ii.startsInMs ? null : ui + ii.startsInMs
    }

    function TW(ii) {
      let {
        report: ui,
        arrivedAt: Ui,
        lobbyStartsAt: ei,
        close: Ri
      } = ii;
      const mi = (0, Ji.j)("players"),
        Gi = (0, Wi.useMemo)((() => {
          var ii;
          return (0, vW.h)(ui, null !== (ii = mi.localId) && void 0 !== ii ? ii : null)
        }), [ui, mi.localId]),
        Ii = (0, zW.h)("number" === typeof ei ? ei : Ui + 1e3 * ui.secsUntilLobby),
        vi = "number" === typeof ei,
        [Pi] = (0, Wi.useState)((() => performance.now())),
        Di = (0, Wi.useRef)({
          soon: vi,
          at: 0
        });
      Di.current.soon !== vi && (Di.current = {
        soon: vi,
        at: performance.now()
      });
      const Zi = (0, YW.n)(Pi),
        Xi = (0, YW.o)(Di.current.at),
        [Qi, zi] = (0, Wi.useState)(!1),
        Yi = Gi.advanced.length > 0,
        si = iW(),
        Oi = uW(),
        {
          isTouchScreen: ti
        } = (0, di.j)(["isTouchScreen"]),
        Ti = Gi.winners.length > 0 && !Qi,
        qi = (0, Wi.useRef)(null),
        gi = (0, Wi.useRef)(null);
      return function(ii, ui) {
        (0, Wi.useEffect)((() => {
          const Ui = ii.current,
            ei = ui.current;
          if (!Ui || !ei || "undefined" === typeof ResizeObserver) return;
          const Ri = new ResizeObserver((() => {
            Ui.style.setProperty("--postMatchHeaderSide", `${Math.floor(ei.getBoundingClientRect().height)}px`)
          }));
          return Ri.observe(ei, {
            box: "border-box"
          }), () => {
            Ri.disconnect()
          }
        }), [ii, ui])
      }(qi, gi), (0, Si.jsx)(tR.d, {
        close: Ri,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: li()("PostMatchScreen", `Result-${Gi.result}`, {
          WithBanners: si,
          WithSideBanner: si && Oi,
          TouchScreen: ti
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Si.jsxs)("div", {
          className: "PostMatchLayout",
          ref: qi,
          children: [(0, Si.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Si.jsx)(gW, {
              view: Gi
            }), Ti && (0, Si.jsx)(Wi.Suspense, {
              fallback: null,
              children: (0, Si.jsx)(sW, {
                view: Gi
              })
            }), (0, Si.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: gi,
              children: ["never" !== ei && (0, Si.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === ei ? (0, Si.jsx)(hW, {}) : (0, Si.jsx)(qW, {
                  seconds: Ii
                })
              }), (0, Si.jsx)(kW, {
                enabled: Zi,
                settled: Xi,
                close: Ri,
                inLobby: void 0 !== ei,
                startingSoon: vi,
                advancedToggle: Yi ? {
                  open: Qi,
                  toggle: () => {
                    zi(!Qi)
                  }
                } : null
              }), (0, Si.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: dW.e
              })]
            })]
          }), (0, Si.jsx)(PW.g, {
            report: ui,
            view: Gi,
            advancedOpen: Qi
          })]
        })
      })
    }

    function qW(ii) {
      let {
        seconds: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)();
      return (0, Si.jsx)(Si.Fragment, {
        children: Ui("postMatch:nextGameIn", {
          seconds: String(ui)
        })
      })
    }

    function hW() {
      const {
        t: ii
      } = (0, ti.H)();
      return (0, Si.jsx)(Si.Fragment, {
        children: ii("clientGameLobby:waiting")
      })
    }

    function gW(ii) {
      var ui;
      let {
        view: Ui
      } = ii;
      const {
        t: ei
      } = (0, ti.H)(), {
        report: Ri,
        result: Wi
      } = Ui, mi = Ui.winningGroup;
      return (0, Si.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Si.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: ei(PW.c[Wi])
        }), (0, Si.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Ri.headline && (0, Si.jsx)(vi.b, {
            text: Ri.headline
          }), null === Ri.headline && void 0 !== mi && (0, Si.jsxs)("span", {
            children: [(0, Si.jsx)(SW.g, {
              report: Ri,
              group: mi
            }), " ", ei(void 0 === (null === (ui = Ri.teamLabels) || void 0 === ui ? void 0 : ui[mi.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Ri.headline && void 0 === mi && !Ri.teams && (0, Si.jsx)(rW, {
            view: Ui
          })]
        })]
      })
    }

    function rW(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        local: ei
      } = ui, Ri = ui.rows.filter((ii => !0 !== ii.left)), Wi = Ri.find((ii => ii.won)), mi = Ri.filter((ii => !ii.isLocal));
      if (null !== ei && ei.won) {
        var li, Gi;
        if (2 === Ri.length) return (0, Si.jsx)("span", {
          children: Ui("postMatch:youBeat", {
            name: null !== (li = null === (Gi = mi[0]) || void 0 === Gi ? void 0 : Gi.name) && void 0 !== li ? li : ""
          })
        });
        if (Ri.length < 2) return null
      }
      return null !== ei && Ri.length > 2 && (0, vW.i)(ui.report) ? (0, Si.jsxs)("span", {
        children: [Ui("postMatch:yourPlace", {
          place: String((0, vW.j)(ei)),
          count: String(ui.rows.length)
        }), !ei.won && void 0 !== Wi && ` \xb7 ${Ui("postMatch:playerWins",{name:Wi.name})}`]
      }) : void 0 !== Wi ? (0, Si.jsx)("span", {
        children: Ui("postMatch:playerWins", {
          name: Wi.name
        })
      }) : null
    }

    function kW(ii) {
      let {
        enabled: ui,
        settled: Ui,
        close: ei,
        inLobby: Ri,
        startingSoon: Wi,
        advancedToggle: mi
      } = ii;
      const {
        t: li
      } = (0, ti.H)(), Gi = (0, RW.b)(), Ii = (0, si.o)("usePlayAgainButton");
      return (0, Si.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== mi && (0, Si.jsxs)(gR.f, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: mi.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: mi.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Si.jsx)(Ni.e, {
            name: mi.open ? "arrow-left" : "list"
          }), " ", li(mi.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Wi && (0, Si.jsx)(gR.j, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Ui && (eW(), ei())
          },
          analyticsClick: Ui ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !ui,
          touchPressOn: "pointerup",
          children: li("postMatch:playInLobby")
        }), !Wi && (0, Si.jsx)(gR.e, {
          className: "PostMatchAction",
          onClick: () => {
            Ui && (Ri && eW(), ei())
          },
          analyticsClick: Ui ? {
            id: "post_match.stay",
            value: Ri ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Ii,
          padBack: !Ri,
          disabled: !ui,
          touchPressOn: "pointerup",
          children: li("sessionBasedGame:stayInLobby")
        }), !Wi && Ii && (0, Si.jsx)(gR.j, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Ui ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Ui && Gi()
          },
          disabled: !ui,
          touchPressOn: "pointerup",
          children: li("respawnPage:playAgain")
        }), (0, fR.is99NightsCrazyGamesBundle)() ? (0, Si.jsx)(gR.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            ui && Ui && (0, VR.e)()
          },
          padDestructive: !0,
          children: li("homePage:backToGames")
        }) : (0, Si.jsx)(gR.N, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Ui ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Ui && (0, VR.e)()
          },
          disabled: !ui,
          touchPressOn: "pointerup",
          children: li("respawnPage:exitGame")
        })]
      })
    }
    Ui(39252);
    var jW = Ui(42363),
      nW = Ui(42369),
      VW = Ui(39235),
      HW = Ui(39246);
    const EW = (0, Wi.memo)((function() {
      var ii;
      const {
        isTouchScreen: ui,
        clientEscMenuOptions: Ui,
        scriptedCameraFacing: ei,
        crosshairShownOverride: Ri,
        crosshairGameView: mi
      } = (0, di.j)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), li = (0, si.o)("gunshotOrigin"), Gi = (0, Wi.useRef)(null), vi = (0, Wi.useRef)(!1), [Pi, Di] = (0, Wi.useState)(fW);
      (0, Ii.h)("cameraZoomSet", Di), (0, Wi.useEffect)((() => {
        Di(fW())
      }), []);
      const Zi = (0, Ji.j)("heldItemAim"),
        Xi = (0, iU.k)(),
        Qi = (0, si.o)("_spectatorHud"),
        zi = null !== (ii = null === Qi || void 0 === Qi ? void 0 : Qi.watchingId) && void 0 !== ii ? ii : null,
        Yi = !0 === (null === Qi || void 0 === Qi ? void 0 : Qi.close),
        Oi = null === Qi || void 0 === Qi ? void 0 : Qi.viewedCrosshair,
        ti = null === Qi || void 0 === Qi ? void 0 : Qi.holdsGun,
        Ti = (0, Wi.useMemo)((() => function(ii, ui) {
          if (null === ii || void 0 === ii || null === ii.watchingId || !ii.close) return null;
          const Ui = void 0 === ii.viewedCrosshair ? null : (0, Cu.e)(ii.viewedCrosshair);
          return {
            settings: null !== Ui && void 0 !== Ui ? Ui : ui,
            gun: !0 === ii.holdsGun
          }
        }({
          watchingId: zi,
          close: Yi,
          viewedCrosshair: Oi,
          holdsGun: ti
        }, Xi)), [zi, Yi, Oi, ti, Xi]),
        qi = null === Ti ? Zi.gun : Ti.gun,
        gi = null === Ti ? Xi : Ti.settings,
        ri = (0, Wi.useRef)(gi);
      ri.current = gi;
      const ki = (0, Wi.useRef)(!0);
      ki.current = null === Ti;
      const [ji, ni] = (0, Wi.useState)(!1);
      (0, Wi.useEffect)((() => (0, nW.d)("crosshairAccuracy", xW)), []), (0, Ii.h)("mouseState", (ii => {
        var ui;
        let {
          isDown: Ui
        } = ii;
        const ei = Ui && ki.current;
        vi.current = ei, null === (ui = Gi.current) || void 0 === ui || ui.call(Gi, ei), "shapes" === ri.current.style && ni(ei)
      }));
      const Vi = (0, VW.h)(ui, Ui.touchActionButtons),
        Hi = (0, jW.e)(mi, Ri);
      if (null !== Ti) {
        if (!1 === Hi) return null
      } else {
        if (!(null !== Hi && void 0 !== Hi ? Hi : (0, jW.j)(Zi, Pi > 1, Vi, li))) return null;
        if ("movement" === ei || "cursor" === ei) return null
      }
      return (0, Si.jsxs)(Si.Fragment, {
        children: [qi && (0, Si.jsx)(bW, {
          custom: gi.forGuns && "shapes" === gi.style ? gi : null,
          touch: ui,
          watched: null !== Ti
        }), !qi && (0, Si.jsx)(HW.d, {
          settings: gi,
          touch: ui,
          pressRef: Gi,
          pressed: "shapes" === gi.style ? ji : vi.current
        })]
      })
    }));

    function fW() {
      return Zi.gameBridge.lookup("cameraZoom", null)
    }
    const NW = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      yW = {
        current: null
      },
      KW = {
        current: null
      };
    let cW = 0,
      oW = 0,
      FW = !1;

    function xW(ii) {
      oW = ii, NW[0].current || yW.current || KW.current ? MW(aW()) : cW = ii
    }

    function aW() {
      return FW ? 0 : oW
    }

    function AW(ii) {
      return ((0, jW.i)(ii) - (0, jW.i)(0)) * window.innerHeight / 100
    }

    function MW(ii) {
      var ui;
      if (null === (ui = KW.current) || void 0 === ui || ui.call(KW, AW(ii)), NW[0].current) {
        const ui = `${(0,jW.i)(ii)}vh`;
        NW[0].current.style.transform = `translateX(calc(0px - ${ui}))`, NW[1].current.style.transform = `translateX(calc(0px + ${ui}))`, NW[2].current.style.transform = `translateY(calc(0px - ${ui}))`, NW[3].current.style.transform = `translateY(calc(0px + ${ui}))`
      }
      yW.current && (yW.current.style.filter = `blur(${Math.round(ii/10)}px)`)
    }

    function bW(ii) {
      let {
        custom: ui,
        touch: Ui,
        watched: ei
      } = ii;
      const Ri = (0, Ii.i)("aimingOverlay", "none"),
        mi = "1.2vh",
        li = "0.3vh";
      (0, Wi.useEffect)((() => {
        cW && !FW && MW(cW)
      }), []);
      const Gi = (0, Wi.useRef)(null !== ui),
        vi = (0, Wi.useRef)(!1);
      return (0, Wi.useLayoutEffect)((() => {
        var ii;
        (FW = ei, ui) ? null === (ii = KW.current) || void 0 === ii || ii.call(KW, AW(aW())): (Gi.current || ei || vi.current) && MW(aW());
        Gi.current = null !== ui, vi.current = ei
      }), [ui, ei]), (0, Wi.useLayoutEffect)((() => () => {
        FW = !1
      }), []), (0, Si.jsxs)(Si.Fragment, {
        children: ["sniper" === Ri && (0, Si.jsxs)("div", {
          ref: yW,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Si.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Si.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Si.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Si.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Si.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Ri ? 0 : 1
          },
          children: [ui && (0, Si.jsx)(HW.d, {
            settings: ui,
            touch: Ui,
            spreadRef: KW
          }), !ui && (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: mi,
                height: li,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: NW[0]
            }), (0, Si.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: mi,
                height: li,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: NW[1]
            }), (0, Si.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: li,
                height: mi,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: NW[2]
            }), (0, Si.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: li,
                height: mi,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: NW[3]
            })]
          })]
        })]
      })
    }
    const JW = [{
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
      wW = [{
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
      BW = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      pW = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      LW = (0, Wi.memo)((function() {
        const ii = (0, Wi.useRef)(null),
          ui = (0, Wi.useRef)(null);

        function Ui(Ui) {
          var ei;
          let {
            kR: Ri,
            screenPos: Wi
          } = Ui;
          const mi = ii.current;
          null === (ei = ui.current) || void 0 === ei || ei.cancel(), mi.classList.remove("HitmarkerCrit"), Wi ? (mi.style.left = `${Wi.x}%`, mi.style.top = `${Wi.y}%`) : (mi.style.left = "50%", mi.style.top = "50%"), mi.style.rotate = 16 * (Math.random() - .5) + "deg", Ri && mi.classList.add("HitmarkerCrit");
          const li = mi.animate(Ri ? wW : JW, Ri ? pW : BW);
          ui.current = li, li.onfinish = () => {
            mi.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Ii.h)("localGunHitmarker", (ii => {
          let {
            kR: ui
          } = ii;
          Ui({
            kR: ui
          })
        })), (0, Ii.h)("yourAttackHit", (ii => {
          let {
            kR: ui,
            screenPos: ei
          } = ii;
          Ui({
            kR: ui,
            screenPos: di.c.get("isTouchScreen") ? ei : void 0
          })
        })), (0, Ii.h)("sendHitmarker", (ii => {
          let {
            kR: ui,
            screenPos: ei
          } = ii;
          Ui({
            kR: ui,
            screenPos: ei
          })
        })), (0, Si.jsxs)("div", {
          ref: ii,
          className: "Hitmarker",
          children: [(0, Si.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Si.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Si.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Si.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var CW = Ui(13197);

    function im() {
      const ii = (0, Wi.useRef)(!0);
      return (0, Ii.h)("localBlockMined", (() => {
        JU.h.play("blockMined")
      })), (0, Ii.h)("yourAttackHit", (0, CW.f)((() => {
        JU.h.play("hitLanded")
      }))), (0, Ii.h)("localGunHitmarker", (() => {
        JU.h.play("hitLanded")
      })), (0, Ii.h)("damagedByOtherPlayer", (0, CW.f)((() => {
        JU.h.play("damageTaken")
      }))), (0, Ji.c)("localPlayerAliveSet", (ui => {
        !ui && ii.current && JU.h.play("death"), ii.current = ui
      })), null
    }
    var um = Ui(4616),
      Um = Ui.n(um),
      em = Ui(2666),
      Rm = Ui(2642),
      Wm = Ui(6599),
      mm = Ui(39328),
      lm = Ui(6929);
    const Gm = Ai.qd ? 7e7 : 7e3,
      Im = Um()("#ffffff").alpha(.5).string();

    function Sm(ii) {
      const ui = (0, Wm.c)(ii);
      return void 0 !== ui && "Gun" === (0, mm.itemTypeOf)(ui)
    }

    function Pm(ii) {
      if (!ii) return console.error(`Killfeed colour was ${ii}`), null;
      try {
        return Um()(ii)
      } catch {
        return console.warn(`Killfeed colour ${ii} is not a colour`), null
      }
    }

    function Dm(ii) {
      return (0, CW.d)(ii.id, (() => ii.local))
    }
    const Zm = "MeasuringRows",
      Xm = "OverTouchKeys";
    const Qm = (0, Wi.memo)((function() {
        const {
          t: ii
        } = (0, ti.H)(), ui = (0, Wi.useRef)([]), Ui = (0, ci.b)(), [ei, Ri] = (0, Wi.useState)(null), mi = function(ii) {
          const [ui, Ui] = (0, Wi.useState)(0), ei = (0, Wi.useCallback)((ii => {
            const ui = () => {
                var ui, ei, Ri, Wi;
                ii.classList.add(Zm);
                const mi = [...ii.querySelectorAll(":scope > .IndividualKillWrapper")].map((ii => ii.getBoundingClientRect()));
                ii.classList.remove(Zm);
                const li = null !== (ui = null === (ei = mi[0]) || void 0 === ei ? void 0 : ei.top) && void 0 !== ui ? ui : 0,
                  Gi = null !== (Ri = null === (Wi = mi.at(-1)) || void 0 === Wi ? void 0 : Wi.bottom) && void 0 !== Ri ? Ri : 0,
                  Ii = [];
                let vi = 1 / 0,
                  Si = -1 / 0;
                for (let ii = mi.length - 1; ii >= 0; ii--) vi = Math.min(vi, mi[ii].left), Si = Math.max(Si, mi[ii].right), Ii[ii] = {
                  left: vi,
                  right: Si
                };
                let Pi = 0;
                for (; Pi < mi.length;) {
                  const ii = (0, zu.k)(Ii[Pi].left, Ii[Pi].right, li);
                  if (null === ii || Gi - (mi[Pi].top - li) <= ii - zu.f) break;
                  Pi++
                }
                Ui(Pi)
              },
              ei = document.querySelector(lm.g),
              Ri = new ResizeObserver(ui);
            return ei && Ri.observe(ei), ui(), {
              layout: ui,
              clear: () => {
                Ri.disconnect(), Ui(0)
              }
            }
          }), []), Ri = (0, zu.w)(ii, ei);
          return (0, Wi.useLayoutEffect)((() => {
            Ri()
          })), (0, Ii.h)(lm.d, Ri), ui
        }(ei), {
          isTouchScreen: Gi
        } = (0, di.j)(["isTouchScreen"]), vi = (0, VU.e)("experimentalNewHud") && Gi;
        (0, Ii.h)(Wu.c, Ui), (0, Ji.c)("kill", (function(ei) {
          var Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di;
          const {
            killer: Xi,
            victim: Qi,
            withItem: zi,
            killstreak: Yi
          } = ei, di = ui.current;
          if (di.length >= 3) {
            const ii = di.shift();
            clearTimeout(ii.timeout)
          }
          const si = Zi.gameBridge.latest("hiddenPlayerNames"),
            Oi = (0, Wu.i)(),
            ti = Pm(Xi.colour),
            Ti = Pm(Qi.colour),
            qi = {
              deadName: NR(Qi, ii),
              killerName: NR(Xi, ii),
              isFriend: {
                killer: (0, em.f)(Xi.realName, si),
                dead: (0, em.f)(Qi.realName, si)
              },
              withItem: zi,
              wasHeadshot: null !== Xi.id && null !== Qi.id && null !== (Ri = null === Oi || void 0 === Oi || null === (Wi = Oi.headshot) || void 0 === Wi ? void 0 : Wi.call(Oi, Xi.id, Qi.id)) && void 0 !== Ri && Ri,
              killstreakLabel: Yi >= 2 && null !== (mi = null === Oi || void 0 === Oi || null === (li = Oi.streakLabel) || void 0 === li ? void 0 : li.call(Oi, Yi)) && void 0 !== mi ? mi : null,
              killstreak: Yi,
              isLocal: Dm(Xi) || Dm(Qi),
              timeout: setTimeout((() => {
                di.shift(), Ui()
              }), Gm),
              reactId: `${null!==(Gi=Xi.id)&&void 0!==Gi?Gi:Xi.shownName}|${null!==(Ii=Qi.id)&&void 0!==Ii?Ii:Qi.shownName}|${Date.now()}`,
              kill: ei,
              arrivedAt: performance.now(),
              killerBackground: null !== (vi = null === ti || void 0 === ti ? void 0 : ti.alpha(.5).string()) && void 0 !== vi ? vi : Im,
              deadBackground: null !== (Si = null === Ti || void 0 === Ti ? void 0 : Ti.alpha(.5).string()) && void 0 !== Si ? Si : Im,
              killerColour: null !== (Pi = null === ti || void 0 === ti ? void 0 : ti.string()) && void 0 !== Pi ? Pi : null,
              deadColour: null !== (Di = null === Ti || void 0 === Ti ? void 0 : Ti.string()) && void 0 !== Di ? Di : null
            };
          di.push(qi), Ui()
        })), (0, Wi.useEffect)((() => {
          const ii = ui.current;
          return () => {
            for (; ii.length > 0;) {
              const {
                timeout: ui
              } = ii.pop();
              clearTimeout(ui)
            }
          }
        }), []);
        const Pi = (0, Wu.i)(),
          Di = new Set(ui.current.slice(0, mi).map((ii => {
            let {
              reactId: ui
            } = ii;
            return ui
          })));
        return (0, Si.jsx)("div", {
          ref: Ri,
          className: li()("Killfeed", {
            TouchLarge: vi
          }),
          children: ui.current.map((ii => {
            var ui, Ui, ei;
            let {
              kill: Ri,
              arrivedAt: Wi,
              deadName: mi,
              killerName: Gi,
              withItem: Ii,
              wasHeadshot: vi,
              killstreak: Zi,
              killstreakLabel: Xi,
              isLocal: Qi,
              killerBackground: zi,
              deadBackground: Yi,
              killerColour: di,
              deadColour: si,
              reactId: Oi,
              isFriend: ti
            } = ii;
            const Ti = null !== (ui = null === Pi || void 0 === Pi || null === (Ui = Pi.mark) || void 0 === Ui ? void 0 : Ui.call(Pi, Ri, Wi)) && void 0 !== ui ? ui : null;
            return (0, Si.jsxs)(qR.e, {
              level: 3,
              className: li()("IndividualKillWrapper SmallTextLight", null === Ti || void 0 === Ti ? void 0 : Ti.className, {
                Local: Qi,
                [Xm]: Di.has(Oi)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${zi} calc(100% - 10rem), ${Yi} 100%)`,
                "--killfeedKillerColour": null !== di && void 0 !== di ? di : void 0,
                "--killfeedDeadColour": null !== si && void 0 !== si ? si : void 0
              },
              children: [Zi >= 2 && null === Xi && (0, Si.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, Ai.F)(Zi)
              }), (0, Si.jsx)("div", {
                className: "KillfeedKillerName",
                children: Gi
              }), ti.killer && (0, Si.jsx)(Rm.b, {}), null !== Xi && (0, Si.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Xi
              }), (0, Si.jsx)("div", {
                className: li()("KillfeedItem", {
                  Gun: Sm(Ii)
                }),
                children: (0, Si.jsx)(Ei.c, {
                  itemName: Ii,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), vi ? (0, Si.jsx)(Ni.e, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === Ti || void 0 === Ti ? void 0 : Ti.tag) && (0, Si.jsx)("div", {
                className: "KillfeedTag",
                children: Ti.tag
              }), (0, Si.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (ei = null === Ti || void 0 === Ti ? void 0 : Ti.victimName) && void 0 !== ei ? ei : mi
              }), ti.dead && (0, Si.jsx)(Rm.b, {})]
            }, Oi)
          }))
        })
      })),
      zm = [Ym()];

    function Ym() {
      return {
        source: null,
        direction: null,
        XUi: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function dm(ii) {
      return zm.find((ui => null !== ui.source && ui.source === ii))
    }

    function sm(ii) {
      clearTimeout(ii.timeout), ii.source = null, ii.direction = null, ii.writtenAngle = null, ii.XUi && (ii.XUi.style.rotate = "")
    }
    const Om = (0, Wi.memo)((function() {
      const [, ii] = (0, Wi.useReducer)((ii => ii + 1), 0);
      return (0, Ii.h)("damagedByOtherPlayer", (ui => {
        let {
          RU: Ui,
          direction: ei
        } = ui;
        const Ri = Ui || "nonDirectional",
          Wi = function(ii) {
            var ui;
            const Ui = null !== (ui = dm(ii)) && void 0 !== ui ? ui : zm.find((ii => null === ii.source));
            if (Ui) return Ui;
            const ei = {
              source: null,
              direction: null,
              XUi: null,
              timeout: void 0,
              writtenAngle: null
            };
            return zm.push(ei), ei
          }(Ri);
        clearTimeout(Wi.timeout), Wi.source = Ri, Wi.direction = ei, Wi.timeout = setTimeout((() => {
          sm(Wi), ii()
        }), 800), ii()
      })), (0, Ji.c)("kill", (ui => {
        let {
          killer: Ui,
          victim: ei
        } = ui;
        const Ri = (0, CW.d)(Ui.id, (() => Ui.local)) && dm(ei.id);
        Ri && (sm(Ri), ii())
      })), (0, Wi.useEffect)((() => {
        const ii = (0, nW.d)("turnDamageIndicators", tm);
        return () => {
          ii(), zm.forEach(sm)
        }
      }), []), (0, Si.jsx)("div", {
        className: "DirectionalDamage",
        children: zm.map(((ii, ui) => (0, Si.jsx)("div", {
          ref: ui => {
            ii.XUi = ui
          },
          className: li()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Du.C)(ii.direction),
            DamageIndicatorIdle: null === ii.source
          })
        }, ui)))
      })
    }));

    function tm(ii) {
      for (const ui of zm) {
        if (null === ui.source || (0, Du.C)(ui.direction)) continue;
        const Ui = ui.direction - ii;
        Ui !== ui.writtenAngle && (ui.writtenAngle = Ui, ui.XUi.style.rotate = `${Ui}rad`)
      }
    }
    var Tm = Ui(42378),
      qm = Ui(42381);
    const hm = 20 * Math.PI / 180,
      gm = new Map,
      rm = 25 * Math.PI / 180,
      km = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        XUi: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let jm = null,
      nm = null,
      Vm = [];

    function Hm(ii) {
      const ui = "combat" === ii.kind || "explosion" === ii.kind,
        Ui = null !== nm && null !== ii.writtenAngle && function(ii, ui, Ui, ei) {
          const Ri = ui.width / 3.8,
            Wi = (ei ? .7 : .35) * Ri + 1,
            mi = (ei ? .175 : .1) * Ri + 1,
            li = ui.width / 2 - mi,
            Gi = Math.sin(ii),
            Ii = Math.cos(ii),
            vi = ui.left + ui.width / 2 + Gi * li,
            Si = ui.top + ui.height / 2 - Ii * li,
            Pi = Math.abs(Ii) * Wi + Math.abs(Gi) * mi,
            Di = Math.abs(Gi) * Wi + Math.abs(Ii) * mi;
          return Ui.some((ii => vi + Pi > ii.left - 2 && vi - Pi < ii.right + 2 && Si + Di > ii.top - 2 && Si - Di < ii.bottom + 2))
        }(ii.writtenAngle, nm, Vm, ui);
      Ui !== ii.away && ii.XUi && (ii.away = Ui, ii.XUi.classList.toggle("SoundCueAway", Ui))
    }
    let Em = 0;

    function fm(ii) {
      var ui;
      clearTimeout(ii.timeout), null === (ui = ii.fade) || void 0 === ui || ui.cancel(), ii.fade = null, ii.kind = null, ii.writtenAngle = null, ii.away = !1, ii.XUi && (ii.XUi.className = "SoundCue SoundCueIdle", ii.XUi.style.rotate = "")
    }

    function Nm(ii, ui) {
      var Ui, ei, Ri;
      const Wi = performance.now();
      if (Math.abs((0, Tm.y)(Em, ui)) < hm || Wi - (null !== (Ui = gm.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < 250) return;
      gm.set(ii, Wi), null === (ei = jm) || void 0 === ei || ei();
      const mi = function(ii, ui) {
          const Ui = km.find((Ui => Ui.kind === ii && Math.abs((0, Tm.y)(Ui.direction, ui)) < rm));
          if (Ui) return Ui;
          return km.find((ii => null === ii.kind)) || km.reduce(((ii, ui) => ui.shownAt < ii.shownAt ? ui : ii))
        }(ii, ui),
        li = mi.XUi;
      li && (clearTimeout(mi.timeout), null === (Ri = mi.fade) || void 0 === Ri || Ri.cancel(), mi.kind = ii, mi.direction = ui, mi.shownAt = Wi, li.className = `SoundCue SoundCue-${ii}`, mi.away = !1, ym(mi, Em), Hm(mi), mi.fade = li.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), mi.timeout = setTimeout((() => {
        fm(mi)
      }), 1200))
    }

    function ym(ii, ui) {
      const Ui = ii.direction - ui;
      Ui !== ii.writtenAngle && ii.XUi && (ii.writtenAngle = Ui, ii.XUi.style.rotate = `${Ui}rad`, Hm(ii))
    }

    function Km(ii) {
      Em = ii;
      for (const ui of km) null !== ui.kind && ym(ui, ii)
    }
    const cm = (0, Wi.memo)((function() {
        const ii = (0, Wi.useRef)(null);
        return (0, Wi.useEffect)((() => {
          const ui = ii.current,
            Ui = () => {
              const {
                anywhere: ii,
                boxes: Ui
              } = (0, lR.c)();
              ui.classList.toggle("SoundDirectionsHidden", ii), nm = ui.getBoundingClientRect(), Vm = Ui;
              for (const ui of km) Hm(ui)
            };
          let ei = 0;
          const Ri = () => {
            cancelAnimationFrame(ei), ei = requestAnimationFrame((() => {
              ei = requestAnimationFrame(Ui)
            }))
          };
          Ui(), jm = Ui, window.addEventListener("resize", Ri);
          const Wi = (0, lR.h)(Ui),
            mi = new ResizeObserver(Ui);
          return mi.observe(ui), () => {
            mi.disconnect(), Wi(), window.removeEventListener("resize", Ri), cancelAnimationFrame(ei), jm = null, nm = null, Vm = []
          }
        }), []), (0, Wi.useEffect)((() => {
          const ii = (0, nW.d)("turnSoundCues", Km),
            ui = (0, qm.b)(Nm);
          return () => {
            ui(), ii(), km.forEach(fm), gm.clear()
          }
        }), []), (0, Si.jsx)("div", {
          ref: ii,
          className: "SoundDirections",
          children: km.map(((ii, ui) => (0, Si.jsx)("div", {
            ref: ui => {
              ii.XUi = ui
            },
            className: "SoundCue SoundCueIdle"
          }, ui)))
        })
      })),
      om = (0, Wi.memo)((function() {
        const {
          clientEscMenuOptions: ii
        } = (0, di.j)(["clientEscMenuOptions"]);
        return ii.showSoundDirections ? (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)(cm, {}), (0, Si.jsx)(Fm, {})]
        }) : null
      })),
      Fm = (0, Wi.memo)((function() {
        const [ii, ui] = (0, Wi.useState)((() => {
          var ii;
          return null === (ii = Zi.gameBridge.latest("localPlayerAlive")) || void 0 === ii || ii
        }));
        return (0, Ji.c)("localPlayerAliveSet", ui), (0, lR.d)(!ii), null
      }));
    var xm = Ui(41656);
    const am = (0, Wi.memo)((function() {
      const {
        clientEscMenuOptions: ii
      } = (0, di.j)(["clientEscMenuOptions"]), ui = ii.showTeamSymbols;
      return (0, Wi.useEffect)((() => {
        (0, xm.h)(ui)
      }), [ui]), null
    }));
    var Am = Ui(6706),
      Mm = Ui(42389),
      bm = Ui(1609);
    const Jm = {},
      wm = (0, Wi.memo)((function() {
        const ii = (0, Wi.useRef)({}),
          [, ui] = (0, Wi.useReducer)((ii => ii + 1), 0);
        (0, Ii.h)("setDirectionArrow", (Ui => {
          let {
            id: ei,
            position: Ri,
            style: Wi,
            text: mi,
            ge: li
          } = Ui;
          const Gi = ii.current,
            Ii = Wi || Jm,
            vi = mi,
            Si = Gi[ei];
          if (!Si) return Gi[ei] = {
            position: Ri,
            style: Ii,
            text: vi,
            shouldShowDistance: li,
            XUi: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void ui();
          const Pi = !IR()(Si.style, Ii) || !IR()(Si.text, vi) || Si.shouldShowDistance !== li;
          Si.position = Ri, Si.style = Ii, Si.text = vi, Si.shouldShowDistance = li, Pi && ui()
        })), (0, Ii.h)("clearDirectionArrow", (Ui => {
          let {
            id: ei
          } = Ui;
          const Ri = ii.current;
          if (null === ei)
            for (const ii in Ri) delete Ri[ii];
          else delete Ri[ei];
          ui()
        })), (0, Wi.useEffect)((() => {
          const ui = ii.current,
            Ui = (0, bm.cb)((() => {
              ! function(ii) {
                const ui = Zi.gameBridge.lookup("localPos", null),
                  Ui = Am.e - Bm,
                  ei = (0, Am.l)() - Bm;
                for (const Ri in ii) {
                  const Wi = ii[Ri];
                  if (!Wi.XUi) continue;
                  const mi = Zi.gameBridge.lookup("screenPos", Wi.position),
                    li = mi.x - 50,
                    Gi = mi.y - 50;
                  mi.x === Wi.lastScreenX && mi.y === Wi.lastScreenY || (Wi.lastScreenX = mi.x, Wi.lastScreenY = mi.y, Wi.XUi.style.translate = `${mi.x}vw ${mi.y}vh`, Wi.chevronElement && (Wi.chevronElement.style.rotate = `${Ai.c.fastATan2(Gi,li)}rad`));
                  const Ii = Math.abs(li) < Ui && Math.abs(Gi) < ei;
                  if (Ii !== Wi.onScreen && (Wi.onScreen = Ii, Wi.XUi.classList.toggle("DirectionArrowOnScreen", Ii)), Wi.shouldShowDistance && Wi.distanceElement) {
                    const ii = Wi.position[0] - ui[0],
                      Ui = Wi.position[1] - ui[1],
                      ei = Wi.position[2] - ui[2],
                      Ri = Math.round(Math.sqrt(ii * ii + Ui * Ui + ei * ei));
                    (-1 === Wi.lastRenderedDist || (0, Mm.c)(Ri, Wi.lastRenderedDist, Wi.lastDistUpdateTime)) && (Wi.distanceElement.textContent = `${Ri}m`, Wi.lastRenderedDist = Ri, Wi.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(ui)
            }));
          return () => {
            Ui();
            for (const ii in ui) delete ui[ii]
          }
        }), []);
        const Ui = ii.current;
        return (0, Si.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Ui).map((ii => {
            var ui;
            let [ei, Ri] = ii;
            const Wi = null !== (ui = (0, Mi.Jc)(Ri.style)) && void 0 !== ui ? ui : "#ffffff";
            return (0, Si.jsxs)("div", {
              ref: ii => {
                Ui[ei] && (Ui[ei].XUi = ii)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Ri.style.fontSize,
                opacity: Ri.style.opacity
              },
              children: [(0, Si.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: ii => {
                  Ui[ei] && (Ui[ei].chevronElement = ii)
                },
                children: [(0, Si.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Si.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Si.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Si.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Si.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Wi
                    }
                  }), (0, Si.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Wi
                    }
                  })]
                })]
              }), (0, Si.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Wi,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Wi}`
                }
              }), Ri.text && (0, Si.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Wi,
                  fontWeight: Ri.style.fontWeight,
                  fontStyle: Ri.style.fontStyle
                },
                children: (0, Si.jsx)(vi.b, {
                  text: Ri.text
                })
              }), Ri.shouldShowDistance && (0, Si.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: ii => {
                  Ui[ei] && (Ui[ei].distanceElement = ii)
                },
                style: {
                  color: Wi,
                  fontWeight: Ri.style.fontWeight,
                  fontStyle: Ri.style.fontStyle
                }
              })]
            }, ei)
          }))
        })
      })),
      Bm = .5;
    const pm = (0, Wi.memo)((function(ii) {
        let {
          isTouchScreen: ui
        } = ii;
        return (0, Si.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Si.jsx)(ul, {}), ui && (0, Si.jsx)(Ae, {})]
        })
      })),
      Lm = {
        readyForNext: 0,
        running: 1
      },
      Cm = 50;

    function il(ii) {
      console.assert(ii.state.current === Lm.readyForNext);
      const ui = ii.queue.current,
        Ui = ii.foreground.current;
      if (ui.length > 0 && Ui) {
        const {
          toFraction: ei,
          toDuration: Ri
        } = ui.shift();
        ii.state.current = Lm.running, Ui.style.transition = `transform ${Math.max(Ri-Cm,0)}ms linear`, Ui.classList.remove("Complete"), ii.timeout.current = setTimeout((() => {
          Ui.style.transform = `scaleX(${ei})`, ii.timeout.current = setTimeout((() => {
            1 === ei && Ui.classList.add("Complete"), ii.state.current = Lm.readyForNext, il(ii)
          }), Math.max(Ri - Cm, 0))
        }), Cm)
      }
    }

    function ul() {
      const ii = (0, Wi.useRef)([]),
        ui = (0, Wi.useRef)(Lm.readyForNext),
        Ui = (0, Wi.useRef)(void 0),
        ei = (0, Wi.useRef)(null),
        Ri = (0, Wi.useRef)({
          queue: ii,
          state: ui,
          timeout: Ui,
          foreground: ei
        }),
        mi = (0, si.i)("showProgressBar");
      if ((0, Wi.useLayoutEffect)((() => (mi && ui.current === Lm.readyForNext && il(Ri.current), () => {
          ui.current = Lm.readyForNext, clearTimeout(Ui.current), mi && (ii.current.length = 0)
        })), [mi]), (0, Wi.useEffect)((() => (0, CW.j)((() => {
          clearTimeout(Ui.current), ui.current = Lm.readyForNext, ii.current.length = 0;
          const Ri = ei.current;
          Ri && (Ri.style.transition = "none", Ri.style.transform = "scaleX(0)", Ri.classList.remove("Complete"))
        }))), []), (0, Ii.h)("progressBarUpdate", (Ui => {
          let {
            toFraction: ei,
            toDuration: Wi
          } = Ui;
          ii.current.push({
            toFraction: ei,
            toDuration: Wi
          }), ui.current === Lm.readyForNext && il(Ri.current)
        })), !mi) return null;
      return (0, Si.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Si.jsx)("div", {
          className: "ProgressBarForeground",
          ref: ei,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var Ul = Ui(7335),
      el = Ui(4670);
    const Rl = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Wl() {
      const ii = document.documentElement;
      return ie.P.map(Qu.z).filter((ui => ii.classList.contains(ui)))
    }

    function ml(ii) {
      const ui = document.documentElement;
      return ui.classList.remove(...ii), () => {
        ui.classList.add(...ii)
      }
    }

    function ll(ii) {
      const {
        isTouchScreen: ui
      } = (0, di.j)(["isTouchScreen"]);
      (0, Wi.useLayoutEffect)((() => {
        if (!ui) return;
        const Ui = ii.current,
          ei = document.querySelector(`.${lm.w}`),
          Ri = ii => {
            const ui = () => {
              const ui = ii.querySelector(el.j),
                ei = Wl();
              ui && (0, el.w)(ui, ei.length > 0, (() => ml(ei)));
              const Ri = `${Math.floor(function(ii,ui,Ui){const ei=document.documentElement,Ri=ei.classList.contains((0,Qu.F)("menu")),Wi=ei.style.getPropertyValue((0,Qu.M)("menu"));if(!Ri&&""===Wi)return ii.getBoundingClientRect().left;const mi=ui?(0,el.k)(ui):()=>{},li=ml(Ui);ei.classList.remove((0,Qu.F)("menu")),ei.style.removeProperty((0,Qu.M)("menu"));const Gi=ii.getBoundingClientRect().left;return li(),mi(),Ri&&ei.classList.add((0,Qu.F)("menu")),""!==Wi&&ei.style.setProperty((0,Qu.M)("menu"),Wi),Gi}(ii,ui,ei)-Ui.getBoundingClientRect().left-4)}px`;
              Ui.style.getPropertyValue("--InGameHeaderMaxWidth") !== Ri && Ui.style.setProperty("--InGameHeaderMaxWidth", Ri)
            };
            ui();
            const Ri = new ResizeObserver(ui);
            Ri.observe(ii), Ri.observe(ei), window.addEventListener("resize", ui);
            const Wi = () => Rl.map((ii => document.documentElement.style.getPropertyValue(ii))).join();
            let mi = Wi();
            const li = new MutationObserver((() => {
              const ii = Wi();
              ii !== mi && (mi = ii, ui())
            }));
            li.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Gi = (0, Di.k)(Qu.f, ui),
              Ii = new MutationObserver((() => {
                (function(ii) {
                  if (Wl().length > 0) return !0;
                  const ui = ii.querySelector(el.j);
                  return null !== ui && (0, el.o)(ui)
                })(ii) && ui()
              }));
            return Ii.observe(ii, {
              childList: !0,
              subtree: !0
            }), () => {
              Ri.disconnect(), li.disconnect(), Ii.disconnect(), Gi(), window.removeEventListener("resize", ui);
              const Ui = ii.querySelector(el.j);
              Ui && (0, el.k)(Ui)
            }
          },
          Wi = () => ei.querySelector(".TopRightIconsContainer"),
          mi = Wi();
        let li;
        if (mi) li = Ri(mi);
        else {
          const ii = new MutationObserver((() => {
            const ui = Wi();
            ui && (ii.disconnect(), li = Ri(ui))
          }));
          ii.observe(ei, {
            childList: !0,
            subtree: !0
          }), li = () => {
            ii.disconnect()
          }
        }
        return () => {
          li(), Ui.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [ui, ii])
    }
    var Gl = Ui(3363),
      Il = Ui(6897),
      vl = Ui(1996),
      Sl = Ui(2199),
      Pl = Ui(2209),
      Dl = Ui(1399),
      Zl = Ui(3224),
      Xl = Ui(1807);
    const Ql = 2e4,
      zl = 6e5,
      Yl = new Set;

    function dl() {
      const {
        gameEntrySource: ii,
        loadingOverlayVisible: ui
      } = (0, di.j)(["gameEntrySource", "loadingOverlayVisible"]), Ui = (0, Ji.i)("connectedGame", (ii => (0, Zl.k)(ii) ? ii.lobbyName : null)), ei = (0, Ji.j)("localPlayerAlive"), mi = (0, Ji.i)("players", (ii => null !== ii.localId && void 0 !== ii.byId[ii.localId])), [li, Gi] = (0, Wi.useState)(null);
      return !ui && ei && mi && null !== Ui && li !== Ui && Gi(Ui), (0, Wi.useEffect)((() => {
        if (!(0, Zl.l)(ii) || null === li || li !== Ui || Yl.has(li)) return;
        const ui = setTimeout((() => {
          Yl.add(li), async function(ii) {
            const ui = await Dl.userContextManager.getCurrentUserContext();
            let Ui;
            try {
              Ui = (await vl.d.getWorldOwnerFriendOffer(ui)).owner
            } catch (Wi) {
              return void console.warn("Couldn't ask who owns this world", Wi)
            }
            if (!Ui || (0, Zl.s)(Ui.name, Date.now())) return;
            const ei = Ui;
            ! function(ii, ui) {
              const Ui = Date.now() + zl;
              let ei = Date.now(),
                Ri = 0;
              const Wi = () => {
                const mi = Date.now(),
                  li = Zi.gameBridge.latest("connectedGame");
                li.lobbyName !== ii || mi > Ui || (null === li.websocketUrl ? ei = 1 / 0 : ei === 1 / 0 && !di.c.get("loadingOverlayVisible") && Zi.gameBridge.latest("localPlayerAlive") && (ei = mi + Ql), Ri = mi < ei || !Zi.gameBridge.latest("localPlayerAlive") || di.c.get("isUiHidden") || di.c.get("isUiHiddenByCamera") || (0, ki.isTypingInInput)() || di.c.get("loadingOverlayVisible") || (0, lU.q)() || (0, Gl.c)() || (0, Xl.n)() ? 0 : Ri + 1, Ri >= 2 ? ui() : setTimeout(Wi, 500))
              };
              Wi()
            }(ii, (() => {
              (0, Zl.i)(Sl.b.getSocialState().friends, ei.name) || ((0, Zl.p)(ei.name, Date.now()), Pl.h.showWorldOwnerOffer(ei), (0, Ri.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(li).catch((ii => {
            console.error("Failed to offer the world's owner as a friend", ii)
          }))
        }), Ql);
        return () => {
          clearTimeout(ui)
        }
      }), [ii, li, Ui]), null
    }
    Ui(4048);
    var sl = Ui(812),
      Ol = Ui(2931),
      tl = Ui(42398),
      Tl = Ui(4856),
      ql = Ui(3330),
      hl = Ui(4040),
      gl = Ui(6966);
    const rl = "dailyDropInGameAnnounced";

    function kl(ii) {
      const ui = sl.c.save_prompt_where_v1;
      return ii.signIn && ("hud_chip" === ui || "exit_sheet" === ui) && (0, Ol.b)("signIn")
    }

    function jl() {
      const {
        userContext: ii
      } = (0, aR.d)(), ui = (0, Wi.useRef)(ii);
      ui.current = ii;
      const {
        health: Ui,
        shield: ei
      } = (0, Ji.j)("health");
      nl(Ui), nl(ei), (0, tl.c)((() => {
        (0, ql.L)(Date.now())
      })), (0, Wi.useEffect)((() => {
        let ii = 0;
        const Ui = setInterval((() => {
          const Ui = Date.now();
          "inGame" === di.c.get("gameState") && Zi.gameBridge.latest("localPlayerAlive") && !di.c.get("loadingOverlayVisible") && !document.hidden && (0, ql.e)(1e3);
          const ei = (0, ql.y)();
          ei >= 18e4 && (0, ql.m)() && async function(ii) {
              var ui;
              return {
                signIn: !ii.isLoggedIn() && (0, hl.f)().length > 0 && await (0, Ol.f)(),
                appDownload: null !== (0, Ol.j)(),
                dailyDrop: "ready" === (null === (ui = (0, Tl.m)(ii.dailyDrop, Date.now())) || void 0 === ui ? void 0 : ui.kind)
              }
            }(ui.current).then((ii => {
              (0, ql.U)(ii),
              function(ii) {
                kl(ii) || ii.dailyDrop && (0, ql.v)("daily_drop_ingame_v1")
              }(ii)
            }), (ii => {
              console.error("Couldn't read who the in-game prompts may ask", ii)
            })), ii = (0, ql.G)(Ui) ? 0 : ii + 1,
            function(ii, ui, Ui, ei) {
              var Ri;
              const Wi = (0, ql.x)();
              if (null === Wi || (0, ql.A)()) return;
              const mi = !ii.isLoggedIn(),
                li = sl.c.save_prompt_where_v1;
              if (Wi.signIn && mi && "hud_chip" === li && ui >= 3e5 && !(0, ql.g)() && (0, ql.k)("signIn", "hud")) return void(0, ql.V)(!0);
              if (mi && kl(Wi)) return;
              if (!Ui) return;
              const Gi = ii.dailyDrop;
              if (null !== Gi && Wi.dailyDrop && "toast" === sl.c.daily_drop_ingame_v1 && ui >= 18e4 && "ready" === (null === (Ri = (0, Tl.m)(Gi, ei)) || void 0 === Ri ? void 0 : Ri.kind) && Oi.i.getItem(rl) !== Gi.collected.length && (0, ql.q)()) return Oi.i.setItem(rl, Gi.collected.length), (0, Tl.v)("daily_drop.shown", "toast"), void Pl.h.showInGamePrompt("dailyDrop");
              if (ui < 6e5) return;
              const Ii = Wi.signIn && mi && (0, Ol.b)("signIn");
              Ii && (0, ql.v)("save_prompt_where_v1"), Ii && "in_game" === li && (0, ql.k)("signIn", "in_game") ? Pl.h.showInGamePrompt("signIn") : Wi.appDownload && !Ii && ((0, ql.v)("app_prompt_ingame_v1"), "in_game" === sl.c.app_prompt_ingame_v1 && (0, ql.k)("appDownload", "in_game") && Pl.h.showInGamePrompt("appDownload"))
            }(ui.current, ei, ii >= 2, Ui)
        }), 1e3);
        return () => {
          clearInterval(Ui)
        }
      }), []), (0, Wi.useEffect)((() => (0, gl.e)()), []);
      const [Ri, mi] = (0, Wi.useState)(ql.J);
      return (0, Wi.useEffect)((() => (mi((0, ql.J)()), (0, ql.P)((() => {
        mi((0, ql.J)())
      })))), []), !Ri || ii.isLoggedIn() ? null : (0, Si.jsx)(Vl, {})
    }

    function nl(ii) {
      const ui = (0, Wi.useRef)(null),
        Ui = !(0, CW.e)();
      (0, Wi.useEffect)((() => (0, CW.j)((() => {
        ui.current = null
      }))), []), (0, Wi.useEffect)((() => {
        var ei;
        Ui && null !== ii && !0 === (null === (ei = ui.current) || void 0 === ei ? void 0 : ei.own) && ii < ui.current.value && (0, ql.L)(Date.now()), ui.current = null === ii ? null : {
          value: ii,
          own: Ui
        }
      }), [ii, Ui])
    }

    function Vl() {
      const {
        t: ii
      } = (0, ti.H)(), {
        menuStack: ui,
        isTouchScreen: Ui
      } = (0, di.j)(["menuStack", "isTouchScreen"]), ei = ui.length > 0;
      if (ei && Ui) return null;
      const Ri = (0, Si.jsxs)("div", {
        className: ei ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Si.jsxs)(gR.j, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, ql.r)() && (0, ql.S)("prompt.accept", "hud", "signIn"), (0, hl.j)("hud")
          },
          children: [(0, Si.jsx)(Ni.e, {
            name: "shield"
          }), ii("savePrompt:chip")]
        }), (0, Si.jsx)(gR.U, {
          className: "SaveProgressChipClose",
          ariaLabel: ii("savePrompt:close"),
          onClick: () => {
            (0, ql.S)("prompt.dismiss", "hud", "signIn"), (0, ql.V)(!1)
          },
          children: (0, Si.jsx)(Ni.e, {
            name: "xmark"
          })
        })]
      });
      return ei ? (0, jU.createPortal)(Ri, document.body) : Ri
    }
    var Hl = Ui(2763);
    const El = (0, Wi.memo)((function(ii) {
        let {
          durationMs: ui,
          endsAtMs: Ui
        } = ii;
        const [, ei] = (0, Wi.useReducer)((ii => ii + 1), 0), Ri = null === Ui ? ui : Math.max(Ui - Date.now(), 0);
        return (0, Wi.useEffect)((() => {
          if (null === Ui || Ri <= 0) return;
          const ii = setTimeout(ei, Ri - 1e3 * (Math.ceil(Ri / 1e3) - 1));
          return () => {
            clearTimeout(ii)
          }
        })), (0, Si.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Ai.X)(Ri)
        })
      })),
      fl = (0, Wi.memo)((function() {
        const ii = (0, Ji.j)("localEffects");
        return (0, Si.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(ii).map((ii => {
            let [ui, {
              icon: Ui,
              displayName: ei,
              durationMs: Ri,
              endsAtMs: Wi,
              level: mi
            }] = ii;
            return (0, Si.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Si.jsx)(Hl.c, {
                icon: Ui,
                className: "EffectInfoIcon"
              }), (0, Si.jsxs)("div", {
                className: li()("EffectInfoRightSide", {
                  Untimed: null === Ri
                }),
                children: [(0, Si.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Si.jsx)(vi.b, {
                    text: null !== ei && void 0 !== ei ? ei : ui,
                    className: "EffectInfoName SmallTextBold"
                  }), mi > 1 && (0, Si.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Ai.F)(mi)
                  })]
                }), null !== Ri && (0, Si.jsx)(El, {
                  durationMs: Ri,
                  endsAtMs: Wi
                })]
              })]
            }, ui)
          })), (0, Si.jsx)(zR.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var Nl = Ui(2873),
      yl = Ui(7296);

    function Kl(ii) {
      let {
        className: ui,
        style: Ui,
        vw: ei,
        maxPx: Ri,
        children: Wi
      } = ii;
      console.assert("number" === typeof ei && "number" === typeof Ri, "vw and maxPx passed to Text must be numbers");
      const mi = window.innerWidth * (ei / 100) > Ri ? `${Ri}px` : `${ei}vw`;
      return (0, Si.jsx)("div", {
        className: ui,
        style: {
          ...Ui,
          fontSize: mi
        },
        children: Wi
      })
    }
    var cl = Ui(42404);

    function ol(ii) {
      let {
        tasks: ui,
        lastDisplayedTasks: Ui
      } = ii;
      return (0, Si.jsx)(Si.Fragment, {
        children: Object.keys(ui).map((ii => (0, Si.jsx)(Fl, {
          task: ui[ii],
          lastDisplayedAs: Ui[ii]
        }, ui[ii].text)))
      })
    }

    function Fl(ii) {
      let {
        task: ui,
        lastDisplayedAs: Ui
      } = ii;
      const [ei, Ri] = (0, Wi.useState)(null !== Ui && void 0 !== Ui && Ui.progress ? Ui.progress / ui.goal : 0), [mi, li] = (0, Wi.useState)(!1), [Gi, Ii] = (0, Wi.useState)(ui.claimed || !1);
      return (0, Wi.useEffect)((() => {
        Ri(ui.progress / ui.goal)
      }), [ui.progress, ui.goal]), Gi ? null : (0, Si.jsxs)("div", {
        className: "Task",
        children: [(0, Si.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Si.jsx)(Kl, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: ui.text
          })
        }), ui.progress < ui.goal ? (0, Si.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== ei ? (0, Si.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * ei + "%"
            }
          }) : null, (0, Si.jsx)("div", {
            className: "TaskProgressText",
            children: `${ui.progress}/${ui.goal}`
          })]
        }) : (0, Si.jsx)(gR.j, {
          className: "ClaimRewardButton",
          onClick: () => {
            li(!0)
          },
          children: (0, Si.jsx)(Kl, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), mi ? (0, Si.jsx)(xl, {
          task: ui,
          close: () => {
            ui.claimed = !0, Ii(!0), li(!1)
          }
        }) : null]
      })
    }

    function xl(ii) {
      let {
        task: ui,
        close: Ui
      } = ii;
      const [ei, Ri] = (0, Wi.useState)({}), [mi, li] = (0, Wi.useState)("closed");
      (0, Wi.useEffect)((() => {
        let ii;
        return "animStart" === mi && (ii = setTimeout((() => {
          li("animEnd")
        }), 700)), () => {
          clearTimeout(ii)
        }
      }), [mi]), (0, cl.d)((() => {
        Zi.gameBridge.send("completeTask", ui.text)
      }));
      const Gi = (0, si.o)("currencyAmounts");
      return (0, Si.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === mi)
            if (0 === ui.rewards.length) Ui(), Zi.gameBridge.send("completeTask", ui.text);
            else {
              const ii = {
                ...nR.e.get("currencyAmounts")
              };
              for (const ui in ei) ii[ui] = {
                ...ii[ui],
                amount: ii[ui].amount + ei[ui]
              };
              nR.e.apply({
                currencyAmounts: ii
              }), li("closed")
            }
          else "closed" === mi && (Ri(ui.rewards.pop()), li("animStart"))
        },
        children: [(0, Si.jsx)("img", {
          className: "Chest",
          alt: "closed" !== mi ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==mi?"open":"closed"}.png`
        }), (0, Si.jsx)("div", {
          className: "Rewards",
          children: "closed" !== mi ? Object.keys(ei).map((ii => {
            const ui = null === Gi || void 0 === Gi ? void 0 : Gi[ii];
            return !ui || ui.hidden ? null : (0, Si.jsxs)("div", {
              className: "Reward",
              children: [(0, Si.jsx)(Ni.e, {
                name: ui.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: ui.iconColour
                }
              }), (0, Si.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === mi ? 0 : ei[ii]
              })]
            }, ii)
          })) : null
        }), "animStart" === mi ? (0, Si.jsx)(al, {}) : null, (0, Si.jsx)("div", {
          className: "ChestsLeft",
          children: ui.rewards.length
        })]
      })
    }

    function al() {
      const [ii, ui] = (0, Wi.useState)(0);
      (0, Wi.useEffect)((() => {
        ui(1)
      }), []);
      return (0, Si.jsx)(Si.Fragment, {
        children: Array.from({
          length: 40
        }).map(((ui, Ui) => (0, Si.jsx)(Ni.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * ii * Math.cos(Ui / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * ii * Math.sin(Ui / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === ii ? 1 : 0
          }
        }, Ui)))
      })
    }

    function Al() {
      setTimeout((() => {
        const ii = new Image,
          ui = new Image;
        ii.src = "/textures/miscImages/Treasure Chest open.png", ui.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    di.c.get("requiredLibrariesLoaded") ? Al() : Di.h.subscribe("requiredLibrariesLoaded", Al);
    var Ml = Ui(5583),
      bl = Ui(1956);

    function Jl(ii) {
      var ui, Ui;
      let {
        byId: ei,
        localId: Ri
      } = ii;
      return null === Ri ? null : null !== (ui = null === (Ui = ei[Ri]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : null
    }

    function wl(ii) {
      let {
        lbStats: ui,
        storedState: Ui = {}
      } = ii;
      const {
        userContext: ei
      } = (0, aR.d)(), Ri = (0, Ji.i)("players", Jl), [mi, li] = (0, Wi.useState)(Ui.selectedCat || (null === ui || void 0 === ui ? void 0 : ui[0]) || null), [Gi, Pi] = (0, Wi.useState)(Ui.selectedTimeframe || "Today"), [Di, Xi] = (0, Wi.useState)(null);
      (0, Wi.useEffect)((() => {
        null === mi && null !== ui && ui.length > 0 && li(ui[0])
      }), [ui, mi]);
      const [Qi, zi] = (0, Wi.useState)(Ui.seeingTop || !1), [Yi, di] = (0, Wi.useState)(!1), si = (0, Wi.useRef)(null), Oi = (0, Wi.useCallback)((() => {
        null !== mi && null !== Gi && (si.current = {
          category: mi.value,
          timeframe: Gi,
          seeTop: Qi
        }, Zi.gameBridge.send("requestLeaderboard", {
          category: mi.value,
          timeframe: Gi,
          seeTop: Qi
        }), Ti(!0), ki && ji(null))
      }), [mi, Gi, Ui, Qi]);
      (0, Wi.useEffect)((() => {
        Oi(), Ui.selectedCat = mi, Ui.selectedTimeframe = Gi, Ui.seeingTop = Qi
      }), [mi, Gi, Ui, Qi, Oi]), (0, Wi.useEffect)((() => {
        if ((null === Di || void 0 === Di ? void 0 : Di.length) > 0)
          if (Qi) Qi && di(null === qi(Di));
          else {
            for (const ii of Di)
              if (1 === ii.place) return void di(!1);
            di(!0)
          }
      }), [Di, Qi]), (0, Ii.h)("leaderboardResponse", (ii => {
        let {
          category: ui,
          timeframe: Ui,
          seeTop: ei,
          data: Ri
        } = ii;
        const Wi = si.current;
        ui === (null === Wi || void 0 === Wi ? void 0 : Wi.category) && Ui === Wi.timeframe && ei === Wi.seeTop && (Xi(Ri), Ti(!1))
      }));
      const [ti, Ti] = (0, Wi.useState)(!0);

      function qi(ii) {
        const ui = Jl(Zi.gameBridge.latest("players"));
        for (let Ui = 0; Ui < ii.length; Ui++)
          if (ii[Ui].name === ui) return ii[Ui].place;
        return null
      }
      const [gi, ri] = (0, Wi.useState)(!1), [ki, ji] = (0, Wi.useState)(null);
      return (0, Wi.useEffect)((() => {
        if (Di && !gi) {
          const ii = qi(Di);
          null !== ii && ii < (Ui.lastSeenPlayerPlace || 0) && ji(Ui.lastSeenPlayerPlace - ii), ri(!0)
        }
      }), [Di, Ui, gi]), (0, Wi.useEffect)((() => () => {
        (null === Di || void 0 === Di ? void 0 : Di.length) > 0 && (Ui.lastSeenPlayerPlace = qi(Di))
      }), [Di, Ui]), ei.isLoggedIn() ? (0, Si.jsxs)(Si.Fragment, {
        children: [(0, Si.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Si.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Si.jsx)(Ml.e, {
              options: ui,
              value: mi,
              onChange: ii => {
                li(ii)
              }
            })
          }), (0, Si.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Si.jsx)(Ml.e, {
              options: Ai.Dc,
              value: Gi,
              onChange: ii => {
                Pi(ii.label)
              }
            })
          }), Yi ? (0, Si.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              zi(!Qi)
            },
            children: Qi ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Si.jsx)("div", {
          className: "LBTableWrapper",
          children: ti ? (0, Si.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Si.jsx)(bl.e, {})
          }) : null === ki ? (0, Si.jsxs)("table", {
            className: "LBTable",
            children: [(0, Si.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, Si.jsxs)("tr", {
                children: [(0, Si.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, Si.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, Si.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: mi.label.toUpperCase()
                })]
              })
            }), (0, Si.jsx)("tbody", {
              children: Di.map((ii => (0, Si.jsxs)("tr", {
                className: "LBTableTR " + (ii.name === Ri ? "LBTableTRYou" : ""),
                children: [(0, Si.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${ii.place}`
                }), (0, Si.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, Si.jsx)(vi.b, {
                    text: [{
                      entityName: ii.name
                    }]
                  })
                }), (0, Si.jsx)("td", {
                  className: "LBTableTD",
                  children: ii.stat
                })]
              }, ii.place)))
            })]
          }) : (0, Si.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              ji(null)
            },
            children: (0, Si.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Si.jsx)("div", {
                className: "TriangleUp"
              }), (0, Si.jsx)("div", {
                className: "LBIncreaseText",
                children: `${ki} Place${ki>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Si.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Si.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Si.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Bl = Ui(4714);
    const pl = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        onClose: Ui
      } = ii;
      (0, ri.c)();
      const ei = (0, si.o)("_tasks"),
        Ri = (0, si.o)("_availableLeaderboards"),
        [mi, li] = (0, Wi.useState)({});
      ei && Object.keys(ei).length > 0 && 0 === Object.keys(mi).length && li(ei);
      const [Gi] = (0, Wi.useState)({
        tasks: {},
        leaderboard: {}
      }), Ii = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!ei && Object.keys(ei).length > 0,
          content: (0, Si.jsx)(ol, {
            tasks: ei,
            lastDisplayedTasks: mi
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Ri || void 0 === Ri ? void 0 : Ri.length) > 0,
          content: (0, Si.jsx)(wl, {
            lbStats: Ri,
            storedState: Gi.leaderboard
          })
        }
      };

      function vi() {
        for (const ii in Ii)
          if (Ii[ii].getIsDefined()) return ii;
        return null
      }
      const [Pi, Di] = (0, Wi.useState)(vi());

      function Zi() {
        li({
          ...ei
        }), Ui()
      }(0, Wi.useEffect)((() => {
        Pi || Di(vi())
      }), [vi()]), (0, yl.e)(!0, Pi && ui), (0, Wi.useEffect)((() => {
        ui && !Pi && (console.log("CLOSE"), Zi())
      }), [ui, Pi]);
      const [Xi, Qi] = (0, Wi.useState)(!1);
      return (0, Wi.useEffect)((() => {
        ui && Pi && !Xi && Qi(!0)
      }), [ui, Xi, Pi]), (0, Wi.useEffect)((() => {
        !Xi && ei && "tasks" !== Pi && Di("tasks")
      }), [Xi, ei, Pi]), (0, Si.jsx)(Si.Fragment, {
        children: Pi ? (0, Si.jsx)(kR.b, {
          className: "RetentionFeaturesWrapper",
          show: ui,
          children: (0, Si.jsxs)(tR.d, {
            close: Zi,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Si.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Si.jsx)(Cl, {}), (0, Si.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Si.jsx)(Ll, {
                  setCategory: Di,
                  menuCategories: Ii,
                  selectedCat: Pi
                }), (0, Si.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Ii[Pi].content
                })]
              })]
            }), (0, Si.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: WU.featureFlags.useDiscord && (0, Si.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Si.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Si.jsx)(iG, {
                    tasks: ei
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Ll(ii) {
      let {
        selectedCat: ui,
        setCategory: Ui,
        menuCategories: ei
      } = ii;
      return (0, Si.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(ei).map((ii => ei[ii].getIsDefined() ? (0, Si.jsx)(qR.e, {
          level: 2,
          className: "MenuHeaderCategory " + (ii === ui ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            Ui(ii)
          },
          children: ei[ii].Title
        }, ii) : null))
      })
    }

    function Cl() {
      const ii = (0, si.o)("currencyAmounts");
      return (0, Si.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== ii && void 0 !== ii ? ii : {}).map((ui => {
          const Ui = ii[ui];
          return Ui.hidden ? null : (0, Si.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Si.jsx)(Ni.e, {
              name: Ui.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Ui.iconColour
              }
            }), (0, Si.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Ui.amount
            })]
          }, ui)
        }))
      })
    }

    function iG(ii) {
      let {
        tasks: ui
      } = ii;
      return (0, Si.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Oi.i.setItem("DiscordPressed", !0), Zi.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Bl.e)("discord_visit"), "joinDiscord" in ui && Di.h.dS("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Si.jsx)(Ni.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Si.jsx)(Nl.b, {})]
      })
    }
    var uG = Ui(39172),
      UG = Ui(7387),
      eG = Ui(433),
      RG = Ui(1500),
      WG = Ui(1815),
      mG = Ui(5846),
      lG = Ui(3078),
      GG = Ui(3165),
      IG = Ui(2675),
      vG = Ui(1537),
      SG = Ui(42413),
      PG = Ui(42419),
      DG = Ui(42425);

    function ZG() {
      return (0, Si.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((ii, ui) => (0, Si.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, Si.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, Si.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, Si.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, Si.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, Si.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, ui)))
      })
    }
    var XG = Ui(42428),
      QG = Ui(42430),
      zG = Ui(5722);

    function YG(ii) {
      let {
        playersHere: ui,
        exclude: Ui,
        TE: ei
      } = ii;
      const {
        t: Ri
      } = (0, ti.H)(), mi = (0, zG.l)(zG.i), [li, Gi] = (0, Wi.useState)([]), Ii = [], vi = (ii, ui) => {
        const ei = [...Ui, ...Ii.map((ii => ii.player.name))];
        Ii.length < 3 && !(0, PG.g)(ei, ii.name) && Ii.push({
          player: ii,
          status: ui
        })
      };
      for (const Wi of ui) vi((0, QG.i)(Wi.name, Wi.cosmetics, Wi.ranks), Ri("worldSocial:inThisWorld"));
      if ("loaded" === mi.state.status)
        for (const Wi of mi.state.recentPlayers) Wi.preview.name && !Wi.preview.isError && vi({
          ...Wi.preview,
          location: {
            status: "offline"
          }
        }, Ri("worldSocial:playedWithYou"));
      const Pi = ii => {
        Gi((ui => [...ui, ii])), ei(ii).finally((() => {
          Gi((ui => ui.filter((ui => ui !== ii))))
        }))
      };
      return (0, Si.jsx)(Si.Fragment, {
        children: Ii.map(((ii, ui) => {
          let {
            player: Ui,
            status: ei
          } = ii;
          return (0, Si.jsx)(QG.g, {
            zIndex: Ii.length - ui,
            player: Ui,
            status: ei,
            onSendFriendRequest: () => {
              Pi(Ui.name)
            },
            actions: (0, Si.jsx)(WG.i, {
              tooltipInner: (0, Si.jsx)(Si.Fragment, {
                children: Ri("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Si.jsx)(gR.e, {
                className: "FriendRequestButton",
                disabled: li.includes(Ui.name),
                ariaLabel: `${Ri("recentPlayers:addFriend")} ${Ui.name}`,
                onClick: () => {
                  Pi(Ui.name)
                },
                children: (0, Si.jsx)(Ni.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Ui.name}`)
        }))
      })
    }
    var dG = Ui(42437),
      sG = Ui(3085),
      OG = Ui(764),
      tG = Ui(7366);
    const TG = ["auto", "auto_existing"];

    function qG(ii) {
      return TG.includes(ii)
    }

    function hG(ii, ui) {
      const Ui = (0, OG.kb)(ii);
      return null !== ui && (0, OG.kb)(ui) === Ui || (0, tG.c)().some((ii => (0, OG.kb)(ii.name) === Ui))
    }
    const gG = new Set;

    function rG(ii) {
      return `worldSocialSeen:${ii}`
    }

    function kG(ii) {
      return !ii || gG.has(ii) || !0 === Oi.i.getItem(rG(ii))
    }

    function jG(ii) {
      ii && !gG.has(ii) && (gG.add(ii), Oi.i.setItem(rG(ii), !0))
    }
    var nG = Ui(4555),
      VG = Ui(4558);

    function HG(ii) {
      let {
        show: ui,
        onClose: Ui,
        opener: ei
      } = ii;
      const {
        lobbyName: mi,
        shownLobbyName: li
      } = (0, Ji.j)("connectedGame");
      return (0, Wi.useEffect)((() => {
        ui && (0, Ri.reportAnalyticsClick)({
          id: "world_social.open",
          value: ei
        })
      }), [ui]), (0, Si.jsx)(tR.d, {
        show: ui && null !== mi,
        close: Ui,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== ei,
        children: ui && null !== mi && (0, Si.jsx)(EG, {
          lobbyName: mi,
          worldCode: null !== li && void 0 !== li ? li : mi,
          onClose: Ui
        }, mi)
      })
    }

    function EG(ii) {
      var ui;
      let {
        lobbyName: Ui,
        worldCode: ei,
        onClose: mi
      } = ii;
      const {
        t: li
      } = (0, ti.H)(), Gi = (0, Wi.useRef)(null), {
        settings: Ii,
        unconfirmed: vi,
        loading: Pi,
        change: Di,
        retry: Zi
      } = (0, SG.h)(Ui), Xi = (0, Sl.j)(), Qi = (0, Ji.j)("players"), zi = (0, Ji.j)("hiddenPlayerNames"), [Yi, di] = (0, Wi.useState)([]), [si, Oi] = (0, Wi.useState)([]), [Ti, qi] = (0, Wi.useState)(!1), gi = (0, nG.b)(), ri = (0, Wi.useMemo)((() => {
        var ii, ui;
        const Ui = null === Qi.localId ? null : null !== (ii = null === (ui = Qi.byId[Qi.localId]) || void 0 === ui ? void 0 : ui.name) && void 0 !== ii ? ii : null;
        return Qi.ids.flatMap((ii => {
          const ui = Qi.byId[ii];
          return null !== ui && void 0 !== ui && ui.name && ui.name !== Ui ? [{
            name: ui.name,
            cosmetics: ui.cosmetics,
            ranks: ui.ranks
          }] : []
        }))
      }), [Qi]), ki = (0, Wi.useMemo)((() => (0, PG.e)(Xi.friends, Ui, ri.map((ii => ii.name)))), [Xi.friends, Ui, ri]), ji = WU.featureFlags.canSeeRealPlayerNames ? ri.filter((ii => null === (0, vG.e)(ii.name, zi))) : [], ni = null !== Ii && void 0 !== Ii && Ii.canManage ? Ii : null, Vi = null !== ni, Hi = null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.visibility) && void 0 !== ui ? ui : null, Ei = "whitelist" === (null === ni || void 0 === ni ? void 0 : ni.visibility), fi = "private" === Hi || "whitelist" === Hi && !Vi, {
        userContext: yi
      } = (0, aR.d)();
      (0, Wi.useEffect)((() => {
        Vi && hG(Ui, yi.getPersonalWorldLobbyName()) && jG(yi.whamm)
      }), [Vi, Ui, yi]);
      const Ki = fi ? li("whitelist" === Hi ? "socialBar:inviteWorldManagersOnly" : Vi ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        ci = null === Ki;
      (0, Wi.useEffect)((() => fi ? void 0 : Pl.h.quietFriendAdded()), [fi]), (0, Wi.useEffect)((() => Pl.h.quietFriendRequests()), []);
      const oi = (0, Wi.useRef)(!1);
      (0, Wi.useEffect)((() => {
        const ii = Gi.current,
          ui = !oi.current;
        oi.current = !0;
        const Ui = null === document.activeElement || document.activeElement === document.body;
        null !== ii && void 0 !== ii && ii.contains(document.activeElement) || !ui && !Ui || (0, hU.c)() || null === ii || void 0 === ii || ii.focus({
          preventScroll: !0
        })
      }), [ci]), (0, Wi.useEffect)((() => {
        const ii = ii => {
          "Escape" !== ii.key || null !== document.activeElement && document.activeElement !== document.body || mi()
        };
        return document.addEventListener("keydown", ii), () => {
          document.removeEventListener("keydown", ii)
        }
      }), [mi]);
      const Fi = Xi.loading && 0 === Xi.friends.length,
        xi = Xi.friends.flatMap((ii => ii.name ? [ii.name] : [])),
        ai = Yi.filter((ii => !(0, PG.g)(xi, ii))),
        Ai = ki.length + 3,
        Mi = ai.length + Ai,
        bi = Ti ? Xi.requests : Xi.requests.slice(0, 1),
        wi = async function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Ui of (0, PG.k)(ii, UG.C)) {
            if (!await Di({
                whitelistAdd: Ui
              }, (ii => (0, PG.q)(ii, Ui, !0)), {
                quiet: ui
              })) return !1
          }
          return !0
        }, Bi = ii => {
          if (Ei && ni) return {
            on: (0, PG.g)(ni.whitelist, ii),
            onChange: ui => {
              (0, Ri.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: ui ? "on" : "off"
              }), Di(ui ? {
                whitelistAdd: [ii]
              } : {
                whitelistRemove: ii
              }, (Ui => (0, PG.q)(Ui, [ii], ui)))
            }
          }
        }, Li = async (ii, ui) => {
          (0, Ri.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: ui
          });
          const Ui = await (0, GG.g)(ii, "world_social");
          return (0, GG.d)(Ui, ii, {
            announceSent: !1
          }), "failed" !== Ui.kind && ("sent" === Ui.kind && di((ui => (0, PG.g)(ui, ii) ? ui : [...ui, ii])), Ei && await wi([ii]), !0)
        };
      return (0, Si.jsxs)(qR.e, {
        level: 3,
        surface: "panel",
        ref: Gi,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: ii => {
          ii.target === ii.currentTarget && " " === ii.key && ii.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Si.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Si.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: li("worldSocial:title")
          }), (0, Si.jsx)(gR.h, {
            className: "WorldSocialClose",
            onClick: mi
          })]
        }), (0, Si.jsx)(DG.c, {
          worldCode: ei,
          message: Ki,
          discordInvite: (0, fR.isDiscordClient)(),
          pending: vi
        }), null === Ii && !Pi && (0, Si.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: Zi,
          children: li("worldSocial:loadFailed")
        }), Vi && null !== Hi && (0, Si.jsx)(XG.d, {
          visibility: Hi,
          onPick: ii => {
            (async ii => {
              if (ii === Hi) return;
              (0, Ri.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: ii
              });
              const ui = [...sG.f.getRecentlyInvited(Ui), ...si],
                ei = "whitelist" === ii && Ii ? (0, PG.d)(ki, ui, Ii.whitelist) : [];
              await Di({
                setVisibility: ii
              }, (ui => ({
                ...ui,
                visibility: ii
              }))) && await wi(ei)
            })(ii)
          }
        }), Xi.requests.length > 0 && (0, Si.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, Si.jsx)(mG.e, {
            label: (0, Si.jsxs)(Si.Fragment, {
              children: [(0, Si.jsx)(Ni.e, {
                name: IG.e
              }), " ", li("socialBar:requests")]
            }),
            meta: (0, Si.jsxs)(Si.Fragment, {
              children: [Xi.requests.length, Xi.requests.length === RG.p && (0, Si.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: li("socialBar:limitReached")
              }), !Ti && Xi.requests.length > 1 && (0, Si.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  qi(!0)
                },
                children: li("worldSocial:moreRequests", {
                  count: Xi.requests.length - 1
                })
              })]
            })
          }), (0, Si.jsx)("div", {
            className: "PlayerRows",
            children: bi.map(((ii, ui) => (0, Si.jsx)(QG.g, {
              zIndex: bi.length - ui,
              player: ii,
              actions: (0, Si.jsxs)(Si.Fragment, {
                children: [(0, Si.jsx)(WG.i, {
                  tooltipInner: (0, Si.jsx)(Si.Fragment, {
                    children: li("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, Si.jsx)(gR.e, {
                    className: "FriendRequestButton",
                    ariaLabel: `${li("general:accept")} ${ii.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, GG.e)(ii.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, Si.jsx)(Ni.e, {
                      name: "check"
                    })
                  })
                }), (0, Si.jsx)(WG.i, {
                  tooltipInner: (0, Si.jsx)(Si.Fragment, {
                    children: li("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, Si.jsx)(gR.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${li("general:decline")} ${ii.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, GG.e)(ii.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, Si.jsx)(Ni.e, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${ii.name}`)))
          })]
        }), (0, Si.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, Si.jsx)(mG.e, {
            label: (0, Si.jsxs)(Si.Fragment, {
              children: [(0, Si.jsx)(Ni.e, {
                name: IG.d
              }), " ", li("socialBar:friends")]
            }),
            meta: Xi.loaded && !fi ? Xi.friends.length : void 0
          }), (0, Si.jsx)(dG.b, {
            label: li("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: li("worldSocial:addFriendPlaceholder"),
            onSubmit: async ii => await Li(ii, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), Fi && (0, Si.jsx)(ZG, {}), !Fi && (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsxs)("div", {
              className: "PlayerRows",
              children: [ai.map(((ii, ui) => (0, Si.jsx)(QG.g, {
                zIndex: Mi - ui,
                player: (0, QG.i)(ii, null),
                status: li("worldSocial:requestSent"),
                xS: Bi(ii)
              }, `request:${ii}`))), !fi && ki.map(((ii, ui) => (0, Si.jsx)(QG.c, {
                zIndex: Ai - ui,
                row: ii,
                xS: Bi(ii.friend.name),
                canInvite: (0, PG.c)(Ii) && "here" !== ii.place,
                pending: vi,
                invited: si.includes(ii.friend.name),
                onInvite: () => {
                  (async ii => {
                    (0, Ri.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const ui = () => {
                      Oi((ui => ui.filter((ui => ui !== ii))))
                    };
                    Oi((ui => [...ui, ii]));
                    const ei = (0, PG.n)(Ii, ii);
                    if ("none" !== ei) {
                      const Ui = wi([ii], "quiet" === ei);
                      if ("required" === ei && !await Ui) return void ui()
                    }
                    await (0, lG.o)(ii, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (sG.f.record(Ui, ii), setTimeout(ui, eG.r)) : ui()
                  })(ii.friend.name)
                }
              }, ii.friend.name))), Xi.loaded && 0 === Xi.friends.length && (0, Si.jsx)(YG, {
                playersHere: ji,
                exclude: Yi,
                TE: ii => Li(ii, "suggestion")
              })]
            }), Ei && Xi.loaded && 0 === Xi.friends.length && 0 === ai.length && (0, Si.jsx)("div", {
              className: "WorldSocialEmpty",
              children: li("worldSocial:whitelistNoFriends")
            })]
          })]
        }), gi && (0, Si.jsxs)(gR.U, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, VG.f)({
              page: "players",
              source: "invite_popup"
            }), mi()
          },
          children: [(0, Si.jsx)(Ni.e, {
            name: "users-gear"
          }), " ", li("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var fG = Ui(4583);

    function NG(ii) {
      let {
        show: ui,
        onClose: Ui,
        option: ei
      } = ii;
      const Ri = (0, Ji.i)("connectedGame", (ii => (0, fG.c)(ii) ? ii.lobbyName : null));
      return function(ii) {
        const {
          gameEntrySource: ui,
          loadingOverlayVisible: Ui
        } = (0, di.j)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: ei
        } = (0, aR.d)(), Ri = (0, Ji.j)("localPlayerAlive"), mi = (0, Ji.i)("players", (ii => null !== ii.localId && void 0 !== ii.byId[ii.localId])), li = (0, Qi.j)(), Gi = (0, Wi.useRef)(null), Ii = (0, Wi.useRef)(null), vi = "worldCreation" === ui, Si = ei.whamm, Pi = ei.getPersonalWorldLobbyName();
        (0, Wi.useEffect)((() => {
          var ui;
          null !== ii && (null === (ui = Ii.current) || void 0 === ui ? void 0 : ui.lobbyName) !== ii && null !== oG(ii, vi, Si, Pi) && (Ii.current = (0, SG.f)(ii))
        }), [vi, ii, Si, Pi]), (0, Wi.useEffect)((() => {
          if (null !== ii && (!Ui && Ri && mi)) return li.whenShown((() => {
            var ui;
            const Ui = Gi.current === ii ? null : oG(ii, vi, Si, Pi);
            if (null === Ui) return;
            const ei = (null === (ui = Ii.current) || void 0 === ui ? void 0 : ui.lobbyName) === ii ? Ii.current : (0, SG.f)(ii);
            Ii.current = null, Gi.current = ii,
              function(ii, ui, Ui, ei) {
                const {
                  lobbyName: Ri
                } = ii, Wi = () => {
                  ! function(ii, ui) {
                    if (!MG()) return void ui(!0);
                    const Ui = performance.now() + aG;
                    let ei = 0;
                    const Ri = () => {
                      ei = MG() ? 0 : ei + 1, ei >= 2 ? ui(!0) : !AG(ii) || performance.now() > Ui ? ui(!1) : setTimeout(Ri, xG)
                    };
                    setTimeout(Ri, xG)
                  }(Ri, (Wi => {
                    var mi;
                    ei();
                    const li = "auto_existing" === ui && kG(Ui);
                    Wi && AG(Ri) && !KG(Ri) && !li && (FG(ii) ? cG(Ri) : (cG(Ri), jG(Ui), (0, SG.d)(ii), Su.h.toggleDialog("inviteLink", ui), "inviteLink" !== (null === (mi = Su.h.topDialog()) || void 0 === mi ? void 0 : mi.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === ui && !FG(ii)) return void Wi();
                ii.response.then((ii => {
                  if (!("error" in ii)) return ii.settings.canManage ? void Wi() : (cG(Ri), void ei());
                  ei()
                }))
              }(ei, Ui, Si, (() => {
                Gi.current === ii && (Gi.current = null)
              }))
          }))
        }), [li, vi, Ui, ii, Ri, mi, Si, Pi])
      }(Ri), (0, Wi.useEffect)((() => {
        ui && null !== Ri && cG(Ri)
      }), [ui, Ri]), null !== Ri ? (0, Si.jsx)(HG, {
        show: ui,
        onClose: Ui,
        opener: qG(ei) ? ei : "icon"
      }) : (0, Si.jsx)(uG.c, {
        show: ui,
        onClose: Ui
      })
    }
    const yG = new Set;

    function KG(ii) {
      return yG.has(ii) || !!Oi.l.getItem(`worldSocialShown:${ii}`)
    }

    function cG(ii) {
      yG.add(ii), Oi.l.setItem(`worldSocialShown:${ii}`, !0)
    }

    function oG(ii, ui, Ui, ei) {
      return KG(ii) ? null : function(ii) {
        let {
          justMade: ui,
          playerId: Ui,
          lobbyName: ei,
          personalWorld: Ri
        } = ii;
        return ui ? "auto" : !kG(Ui) && hG(ei, Ri) ? "auto_existing" : null
      }({
        justMade: ui,
        playerId: Ui,
        lobbyName: ii,
        personalWorld: ei
      })
    }

    function FG(ii) {
      let {
        answer: ui
      } = ii;
      return null !== ui && "settings" in ui && !ui.settings.canManage
    }
    const xG = 500,
      aG = 3e4;

    function AG(ii) {
      return "inGame" === di.c.get("gameState") && Zi.gameBridge.latest("connectedGame").lobbyName === ii
    }

    function MG() {
      return (0, hU.c)() || di.c.get("loadingOverlayVisible") || (0, lU.q)()
    }
    var bG = Ui(41708),
      JG = Ui(6466),
      wG = Ui(2591),
      BG = Ui(6464);

    function pG(ii, ui, Ui) {
      return BG.b.overridesTexture(ii) ? BG.b.getTexture(ii, ui).url : Ui
    }
    var LG = Ui(14443);
    const CG = (ii, ui) => {
        (0, Wi.useEffect)((() => {
          setTimeout((() => {
            ii && ii.current && ii.current.focus()
          }), 1)
        }), [ui])
      },
      iI = (0, Wi.memo)((function(ii) {
        let {
          isInputActive: ui,
          onClose: Ui,
          onChange: ei,
          textAreaRef: Ri,
          fontSize: Wi,
          lineHeight: mi,
          currText: li
        } = ii;
        return (0, Si.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Si.jsx)("img", {
            src: pG("board_full", JG.f.BLOCK, LG),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Si.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: li,
            ref: Ri,
            style: {
              fontSize: `${Wi}rem`,
              lineHeight: `${mi}rem`
            },
            onKeyDown: ii => {
              "Escape" !== ii.key && (ii.stopPropagation(), "Tab" === ii.key && function(ii) {
                ii.preventDefault();
                const ui = ii.target,
                  {
                    value: Ui
                  } = ui;
                let ei = ui.selectionStart,
                  Ri = ui.selectionEnd,
                  Wi = Ui.slice(ei, Ri);
                if (!Wi.includes("\n") && !ii.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; ei > 0 && "\n" !== Ui[ei - 1];) ei--;
                const mi = "\n" === Ui[Ri - 1];
                mi && Ri--;
                Wi = Ui.slice(ei, Ri);
                const li = Wi.split("\n").map((ui => ii.shiftKey ? ui.replace(/^\t/, "") : "\t" + ui)).join("\n");
                if (ii.shiftKey && Ui.slice(ei, Ri) === li) return;
                let {
                  selectionStart: Gi
                } = ui;
                ui.setSelectionRange(ei, Ri), Gi > ei && (!ii.shiftKey || "\t" === Wi[0]) && (Gi += ii.shiftKey ? -1 : 1);
                Ri = ei + li.length + (mi ? 1 : 0), document.execCommand("insertText", !1, li), ui.setSelectionRange(Gi, Ri)
              }(ii), (0, wG.u)(ii.code) && Ui())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ei
          })]
        })
      }));

    function uI(ii) {
      return 1.3 * ii
    }
    const UI = (0, Wi.memo)((function(ii) {
        let {
          show: ui,
          onOpen: Ui,
          onClose: ei
        } = ii;
        const [Ri, mi] = (0, Wi.useState)(null), [li, Gi] = (0, Wi.useState)(""), [Ii, vi] = (0, Wi.useState)(0), [Pi, Di] = (0, Wi.useState)(null), [Xi, Qi] = (0, Wi.useState)({
          text: "",
          textSize: 0
        }), zi = (ii, ui) => Pi ? (0, bG.r)(ii, ui, Pi.width, Pi.height) : (0, bG.i)(ii, ui), Yi = ii => {
          Gi(zi(li, ii)), vi(ii), Oi.i.setItem("lastBoardTextSize", ii)
        }, di = () => {
          ei(), Pi && li === Xi.text && Ii === Xi.textSize || Zi.gameBridge.send("writeOnBoard", {
            pos: Ri,
            text: li,
            Rv: (0, bG.u)(Xi.text),
            textSize: Ii
          })
        };
        (0, Ji.c)("boardEditRequested", (ii => {
          var Ri, Wi;
          if (!WU.featureFlags.canSeePlayerWrittenText) return;
          if (null === ii) return mi(null), void(ui && ei());
          const {
            pos: li,
            noticeboardSpan: Ii,
            text: Si
          } = ii;
          mi(li), Di(Ii), Gi(Si);
          const Pi = null !== (Ri = null !== (Wi = ii.textSize) && void 0 !== Wi ? Wi : Oi.i.getItem("lastBoardTextSize")) && void 0 !== Ri ? Ri : 0;
          vi(Pi), Qi({
            text: Si,
            textSize: Pi
          }), Oi.i.setItem("lastBoardTextSize", Pi), Ui()
        }));
        const si = (0, Wi.useRef)(null);
        CG(si, ui), (0, GU.q)(si, {
          kind: "sign",
          submit: di
        });
        const ti = function(ii, ui) {
            const Ui = bG.c[ii];
            if (!ui) return Ui.uiFontSize;
            const {
              numLines: ei,
              charsPerLine: Ri
            } = (0, bG.w)(ui.width, ui.height, ii);
            return Ui.uiFontSize * Math.min(Ui.charsPerLine / Ri, Ui.numLines / ei)
          }(Ii, Pi),
          Ti = uI(ti);
        return (0, Si.jsxs)(tR.d, {
          className: "WriteOnBoardBg",
          close: di,
          escDoesExit: !0,
          show: ui,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Si.jsx)(iI, {
            isInputActive: () => ui,
            onClose: di,
            onChange: ii => {
              Gi(zi(ii.target.value, Ii))
            },
            textAreaRef: si,
            fontSize: ti,
            lineHeight: Ti,
            currText: li
          }), (0, Si.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, Si.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, Si.jsx)(gR.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Yi(0)
              },
              disabled: 0 === Ii,
              children: "Small"
            }), (0, Si.jsx)(gR.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Yi(1)
              },
              disabled: 1 === Ii,
              children: "Medium"
            }), (0, Si.jsx)(gR.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Yi(2)
              },
              disabled: 2 === Ii,
              children: "Large"
            })]
          })]
        })
      })),
      eI = (0, Wi.memo)((function(ii) {
        let {
          show: ui,
          onOpen: Ui,
          onClose: ei
        } = ii;
        const [Ri, mi] = (0, Wi.useState)(""), li = () => {
          ei(), Zi.gameBridge.send("writeNameTag", Ri)
        };
        (0, Ii.h)("EditNameTag", (ii => {
          WU.featureFlags.canSeePlayerWrittenText && null !== ii && (mi(ii), Ui())
        }));
        const Gi = (0, Wi.useRef)(null);
        CG(Gi, ui), (0, GU.q)(Gi, {
          kind: "nameTag",
          submit: li
        });
        const vi = bG.J.nameTag.uiFontSize,
          Pi = uI(vi);
        return (0, Si.jsxs)(tR.d, {
          className: "WriteOnBoardBg",
          close: li,
          escDoesExit: !0,
          show: ui,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Si.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Si.jsx)(iI, {
              isInputActive: () => ui,
              onClose: li,
              onChange: ii => {
                const ui = ii.target.value.replaceAll("\n", "");
                mi((0, bG.s)(ui, "nameTag"))
              },
              textAreaRef: Gi,
              fontSize: vi,
              lineHeight: Pi,
              currText: Ri
            })
          }), (0, Si.jsx)(gR.e, {
            onClick: li,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var RI = Ui(780),
      WI = Ui(22685);

    function mI(ii, ui, Ui, ei, Ri) {
      const Wi = (0, RI.W)(ii);
      return Wi[ui] = Ui, {
        pages: Wi,
        title: ei,
        published: Ri
      }
    }
    class lI {
      constructor(ii) {
        this.read = ii, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(ii) {
        this.clearTimer(), this.sentKey = JSON.stringify(ii), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(ii) {
        const ui = this.sentAt + 600 - Date.now();
        ui <= 0 ? this.sendIfChanged(ii) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), ui))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(ii) {
        this.clearTimer();
        const ui = JSON.stringify(ii);
        this.opening || ui === this.sentKey || (this.sentKey = ui, this.sentSinceOpen = !0, this.sentAt = Date.now(), Zi.gameBridge.send("writeBook", ii))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const GI = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        onOpen: Ui,
        onClose: ei
      } = ii;
      const [Ri, mi] = (0, Wi.useState)(""), [li, Gi] = (0, Wi.useState)(0), [vi, Pi] = (0, Wi.useState)(!1), [Di, Zi] = (0, Wi.useState)((0, RI.W)([])), [Xi, Qi] = (0, Wi.useState)("Title"), [zi, Yi] = (0, Wi.useState)(!0), di = () => mI(Di, li, Ri, Xi, !zi), si = (0, Wi.useRef)(di), [Oi] = (0, Wi.useState)((() => new lI((() => si.current()))));
      (0, Wi.useLayoutEffect)((() => {
        si.current = di, Oi.rendered()
      })), (0, Wi.useEffect)((() => {
        if (!ui) return;
        const ii = () => {
            "hidden" === document.visibilityState && Oi.saveNow()
          },
          Ui = () => {
            Oi.saveNow()
          };
        return document.addEventListener("visibilitychange", ii), window.addEventListener("pagehide", Ui), () => {
          document.removeEventListener("visibilitychange", ii), window.removeEventListener("pagehide", Ui), Oi.saveNow()
        }
      }), [ui, Oi]);
      (0, Ii.h)("gameConnectionResumed", (() => {
        Oi.resumed()
      })), (0, Ii.h)("EditBook", (ii => {
        let {
          pages: ui,
          title: ei,
          isPublished: Ri
        } = ii;
        var Wi, li;
        WU.featureFlags.canSeePlayerWrittenText && (null !== ui ? (Oi.opened(mI(ui, 0, null !== (Wi = ui[0]) && void 0 !== Wi ? Wi : "", ei, Ri)), Zi(ui), mi(null !== (li = ui[0]) && void 0 !== li ? li : ""), Qi(ei), Gi(0), Pi(!1), Yi(!Ri), Ui()) : Zi((0, RI.W)([])))
      }));
      const ti = (0, Wi.useRef)(null),
        Ti = (0, Wi.useRef)(null);
      CG(ti, ui), (0, GU.q)(ti, {
        kind: "book"
      }), (0, GU.q)(Ti, {
        kind: "eI"
      });
      const qi = bG.J.book.uiFontSize,
        gi = uI(qi),
        ri = ii => {
          vi && (Di[li] = Ri, Pi(!1)), mi(Di[ii]), Gi(ii)
        };
      return (0, Si.jsxs)(tR.d, {
        className: "WriteOnBoardBg",
        close: () => {
          Oi.saveNow(), ei()
        },
        escDoesExit: !0,
        show: ui,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Si.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Si.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Xi,
            ref: Ti,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${gi}rem`
            },
            onKeyDown: ii => {
              zi && ii.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ii => {
              let ui = ii.target.value;
              ui = (0, bG.s)(ui, "eI"), Qi(ui)
            },
            readOnly: !zi
          }), (0, Si.jsx)("img", {
            src: pG("book_page", JG.f.ITEM, WI),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Si.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Si.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: Ri,
              ref: ti,
              style: {
                fontSize: `${qi}rem`,
                lineHeight: `${gi}rem`
              },
              onKeyDown: ii => {
                zi && ii.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: ii => {
                const ui = ii.target.value;
                mi((0, bG.s)(ui, "book")), Pi(!0)
              },
              readOnly: !zi
            })
          })]
        }), (0, Si.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Si.jsx)(gR.e, {
            disabled: 0 === li,
            onClick: () => {
              ri(li - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Si.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Si.jsx)(gR.e, {
            disabled: 9 === li,
            onClick: () => {
              ri(li + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Si.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Si.jsx)(gR.e, {
            onClick: () => {
              Yi(!zi), Oi.save({
                ...di(),
                published: zi
              })
            },
            className: "BookNavButton",
            children: zi ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var II = Ui(4575),
      vI = Ui(13141);

    function SI(ii) {
      let {
        show: ui,
        buttons: Ui
      } = ii;
      const {
        t: ei
      } = (0, ti.H)(), Ri = (0, Wi.useRef)(null);
      return (0, Wi.useEffect)((() => {
        var ii, Ui;
        const ei = ui ? (0, II.w)() : null;
        if (!ei || !(0, Li.l)()) return;
        const Wi = (0, II.i)().findIndex((ii => ii.id === ei));
        (0, vI.m)(null !== (ii = null === (Ui = Ri.current) || void 0 === Ui ? void 0 : Ui.children[Wi]) && void 0 !== ii ? ii : null)
      }), [ui]), 0 === Ui.length ? null : (0, Si.jsx)("div", {
        ref: Ri,
        className: "ClientGameInventoryButtons",
        onPointerDown: ii => {
          ii.stopPropagation()
        },
        onPointerUp: ii => {
          ii.stopPropagation()
        },
        children: Ui.map((ii => {
          const ui = ei(ii.labelKey);
          return (0, Si.jsxs)(gR.j, {
            className: ii.className,
            disabled: ii.disabled,
            onClick: () => {
              (0, II.s)(ii)
            },
            ariaLabel: ii.iconOnly ? ui : void 0,
            title: ii.iconOnly ? ui : void 0,
            children: [ii.icon && (0, Si.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === ii.icon.kind && (0, Si.jsx)(Ei.c, {
                itemName: ii.icon.name,
                amount: 0
              }), "image" === ii.icon.kind && (0, Si.jsx)("img", {
                src: ii.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === ii.icon.kind && (0, Si.jsx)(Ni.e, {
                name: ii.icon.name
              })]
            }), !ii.iconOnly && ui]
          }, ii.id)
        }))
      })
    }
    var PI = Ui(39503),
      DI = Ui(39004),
      ZI = Ui(1781);
    let XI = null;
    window.setShowInventoryAdsOverride = ii => {
      XI = ii
    };
    const QI = 24e4;

    function zI(ii) {
      var ui;
      let {
        draggedInfo: {
          name: Ui,
          attributes: ei,
          amount: Ri
        },
        toAddRef: Wi
      } = ii;
      return (0, Si.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Wi,
        children: (0, Si.jsx)(Ei.c, {
          itemName: Ui,
          amount: Ri,
          enchantmentTier: null === ei || void 0 === ei || null === (ui = ei.customAttributes) || void 0 === ui ? void 0 : ui.enchantmentTier,
          bar: (0, bi.h)(ei)
        })
      })
    }

    function YI(ii) {
      let {
        className: ui = "",
        displayInfo: Ui,
        domRef: ei
      } = ii;
      return (0, Si.jsxs)(qR.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${ui}`,
        ref: ei,
        children: [(0, Si.jsx)(vi.b, {
          text: (0, Ai.tb)(Ui.name, {
            fontStyle: Ui.fontStyle
          })
        }), (0, Si.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Si.jsx)(vi.b, {
            text: Ui.desc
          })
        })]
      })
    }

    function dI(ii) {
      let {
        info: ui,
        draggedInfo: Ui
      } = ii;
      const ei = (0, Wi.useRef)(null);
      return (0, Wi.useLayoutEffect)((() => {
        const ii = ei.current,
          {
            left: Ui,
            top: Ri
          } = function(ii, ui, Ui, ei) {
            const Ri = ei.left * Ui.width / 100 + 4,
              Wi = Ui.width - ei.right * Ui.width / 100 - 4 - ui.width,
              mi = ei.top * Ui.height / 100 + 4,
              li = Ui.height - 4 - ui.height;
            return {
              left: Math.max(Ri, Math.min(ii.x - ui.width / 2, Wi)),
              top: Math.max(mi, Math.min(ii.y - 48 - ui.height, li))
            }
          }({
            x: ui.initTouchX,
            y: ui.initTouchY
          }, {
            width: ii.offsetWidth,
            height: ii.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, di.c.get("notchSize"));
        ii.style.left = `${Ui}px`, ii.style.top = `${Ri}px`
      }), [ui]), (0, Si.jsxs)(qR.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: ei,
        children: [(0, Si.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Ui.amount / ui.maxAmount * 100 + "%"
          }
        }), (0, Si.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Ui.amount, "/", ui.maxAmount]
        })]
      })
    }
    var sI = Ui(914);
    const OI = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        onOpen: Ui,
        onClose: ei
      } = ii;
      const Ri = (0, Wi.useRef)({
          pos: null
        }),
        [mi, li] = (0, Wi.useState)([0, 0, 0, 0]),
        {
          userContext: Gi
        } = (0, aR.d)();
      (0, Ji.c)("ironChestOpenRequested", (ii => {
        let {
          pos: ui,
          ownerDbId: ei,
          cachedPasskey: Wi
        } = ii;
        if (Ri.current.pos = ui, ei !== Gi.whamm) return null !== Wi ? (li(Wi), void Ii(Wi)) : void Ui();
        Ii(mi)
      })), (0, Ji.c)("localEffectUpdated", (ii => {
        "Thief" === ii && ei()
      }));
      const Ii = ii => {
        const {
          pos: ui
        } = Ri.current;
        Zi.gameBridge.send("openIronChest", {
          pos: ui,
          iI: ii
        })
      };
      return (0, Si.jsx)(tR.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: ei,
        escDoesExit: !0,
        show: ui,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Si.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Si.jsx)(tI, {
            iI: mi,
            onPasskeyUpdated: li,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Ii(mi)
            }
          })
        })
      })
    }));

    function tI(ii) {
      let {
        className: ui = "",
        iI: Ui,
        onPasskeyUpdated: ei,
        confirmText: Ri,
        onConfirm: Wi
      } = ii;
      const {
        t: mi
      } = (0, ti.H)();
      return (0, Si.jsxs)("div", {
        className: `${ui} IronChestPasskeyInput`,
        children: [(0, Si.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: mi("ironChest:passkeyInputTitle")
        }), (0, Si.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(sI.e.ironChestPasskeyLength).fill(0).map(((ii, ui) => (0, Si.jsx)(TI, {
            digit: Ui[ui],
            onPasskeyDigitUpdated: ii => {
              const Ri = [...Ui];
              Ri[ui] = ii, ei(Ri)
            }
          }, ui)))
        }), (0, Si.jsx)(gR.j, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Wi,
          children: mi(Ri)
        })]
      })
    }

    function TI(ii) {
      let {
        digit: ui,
        onPasskeyDigitUpdated: Ui
      } = ii;
      return (0, Si.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Si.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Si.jsx)(gR.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ui(Ai.c.mod(ui + 1, 10))
            },
            children: (0, Si.jsx)(Ni.e, {
              name: "angle-up"
            })
          }), (0, Si.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: ui
          }), (0, Si.jsx)(gR.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ui(Ai.c.mod(ui - 1, 10))
            },
            children: (0, Si.jsx)(Ni.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function qI(ii, ui) {
      return function(ii) {
        return "number" === typeof ii && Number.isFinite(ii) && ii > 0
      }(ui) ? Math.floor((null !== ii && void 0 !== ii ? ii : 0) / ui) : null
    }

    function hI(ii, ui, Ui) {
      const ei = qI(ii, ui);
      return null === ei ? 0 : ei === Ui ? 100 : (null !== ii && void 0 !== ii ? ii : 0) % ui / ui * 100
    }
    var gI = Ui(39303),
      rI = Ui(42439);

    function kI(ii) {
      let {
        specialItemInfo: ui,
        setHovered: Ui,
        pointerDown: ei,
        pointerUp: Ri,
        enchantingTablePosition: mi,
        enchantingTableBlockName: li
      } = ii;
      const {
        t: Gi
      } = (0, ti.H)(), [Ii, vi] = (0, Wi.useState)(null), [Pi, Di] = (0, Wi.useState)(null), Xi = (0, si.o)("auraPerLevel"), Qi = qI((0, Ji.j)("aura"), Xi);
      (0, Wi.useEffect)((() => {
        if (!ui) return void vi(null);
        let ii = !0;
        return Zi.gameBridge.query("enchantingOffer", {
          slot: ui.idx,
          name: ui.name,
          blockName: li
        }).then((Ui => {
          var ei, Ri;
          let {
            perks: Wi,
            options: mi
          } = Ui;
          if (!ii) return;
          const li = {
            isEnchantable: Wi.length > 0,
            possibleEnchantments: Wi,
            options: mi.map((ii => {
              let {
                level: ui,
                odds: Ui
              } = ii;
              return {
                level: ui,
                possibilities: Object.fromEntries(Ui.map(((ii, ui) => [`Tier ${ui+1}`, ii])))
              }
            })),
            isAlreadyEnchanted: Wi.length > 0 && void 0 !== (null === (ei = ui.attributes) || void 0 === ei || null === (Ri = ei.customAttributes) || void 0 === Ri ? void 0 : Ri.enchantmentTier)
          };
          vi(li), (ii => {
            const ui = ii.options.map((ii => Object.entries(ii.possibilities).map((ii => {
              let [ui, Ui] = ii;
              return {
                str: `${ui}: ${Ui>0?Ui<.01?Ui.toPrecision(1):Ui.toFixed(2):0}%\n`,
                style: {
                  color: Ai.hb[ui]
                }
              }
            }))));
            Di(ui)
          })(li)
        })), () => {
          ii = !1
        }
      }), [ui, mi, li]);
      const zi = [];
      for (let Wi = 0; Wi < rI.d; Wi++) {
        const ii = null === Ii || void 0 === Ii ? void 0 : Ii.options[Wi],
          ei = !ii || null === Qi || ii.level > Qi;
        zi.push((0, Si.jsx)(gR.e, {
          className: "EnchantmentButton",
          onPointerEnter: ii ? ii => null === Ui || void 0 === Ui ? void 0 : Ui()(!0, {
            name: "",
            desc: Pi[Wi]
          }, ii) : void 0,
          onPointerLeave: ii ? () => null === Ui || void 0 === Ui ? void 0 : Ui()(!1) : void 0,
          onClick: ei ? void 0 : () => {
            Zi.gameBridge.send("enchantItem", {
              slot: ui.idx,
              level: ii.level,
              tablePos: mi
            }), vi(null)
          },
          disabled: ei,
          children: ii ? (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Gi("enchantments:cost"), ": ", Gi("enchantments:levels", {
                level: ii.level
              })]
            }), (0, Si.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Si.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Si.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Gi("enchantments:tier")
                }), Object.entries(ii.possibilities).map((ii => {
                  let [ui, Ui] = ii;
                  return 0 === Ui ? null : (0, Si.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ai.hb[ui]
                    },
                    children: ui
                  }, ui)
                }))]
              }), (0, Si.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Si.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Gi("enchantments:odds")
                }), Object.entries(ii.possibilities).map((ii => {
                  let [ui, Ui] = ii;
                  return 0 === Ui ? null : (0, Si.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ai.hb[ui]
                    },
                    children: [Ui > 0 && Ui < .1 ? "<0.1" : Ui.toFixed(0 < Ui && Ui < .95 ? 1 : 0), "%"]
                  }, ui)
                }))]
              })]
            })]
          }) : !1 === (null === Ii || void 0 === Ii ? void 0 : Ii.isEnchantable) ? (0, Si.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Gi("enchantments:notEnchantable")
          }) : (0, Si.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Gi("enchantments:enterItem")
          })
        }, Wi))
      }
      return (0, Si.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Si.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: li
        }), (0, Si.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Si.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Si.jsx)(Uu, {
              idx: wi,
              setHovered: ii => {
                null === Ui || void 0 === Ui || Ui(wi)(ii)
              },
              pointerDown: ei,
              pointerUp: Ri,
              draggedInfo: null,
              specialItemInfo: ui,
              variation: "Enchanting Table"
            }), Ii && Ii.possibleEnchantments.length > 0 && (0, Si.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Si.jsx)("h2", {
                children: "Possible Perks:"
              }), Ii.possibleEnchantments.map((ii => (0, Si.jsxs)(Wi.Fragment, {
                children: [(0, Si.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Si.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Si.jsx)(Ei.c, {
                      itemName: `${ii} Enchantment`,
                      amount: 1
                    })
                  }), (0, Si.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: ii
                  })]
                }), (0, Si.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Gi((0, gI.f)(ii).translationKey)
                })]
              }, ii)))]
            })]
          }), (0, Si.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Ii && Ii.isAlreadyEnchanted && (0, Si.jsx)(qR.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Gi("enchantments:alreadyEnchanted")
            }), zi]
          })]
        })]
      })
    }
    var jI = Ui(42444);

    function nI(ii) {
      var ui;
      let {
        specialItemInfo: Ui,
        setSpecialItemInfo: ei,
        setHovered: Ri,
        pointerDown: mi,
        pointerUp: li
      } = ii;
      const {
        t: Gi
      } = (0, ti.H)(), Ii = (0, Ji.i)("inventory", (ii => ii.freeSlots)), [vi, Pi] = (0, Wi.useState)(null);
      (0, Wi.useEffect)((() => {
        if (Ui) {
          const ii = (0, jI.e)(Ui.name, Ui.amount);
          Pi({
            salvageable: !!ii,
            produces: ii
          })
        } else Pi(null)
      }), [Ui, null === Ui || void 0 === Ui ? void 0 : Ui.name, null === Ui || void 0 === Ui ? void 0 : Ui.amount]);
      const Di = !!Ui && !(null === vi || void 0 === vi || !vi.salvageable) && !(null !== (ui = vi.produces) && void 0 !== ui && ui.some((ii => {
        let {
          amt: ui
        } = ii;
        return ui < 1
      })));
      return (0, Si.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Si.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Gi("item:salvagingTable")
        }), (0, Si.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Si.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Si.jsx)(Uu, {
              idx: wi,
              setHovered: ii => {
                null === Ri || void 0 === Ri || Ri(wi)(ii)
              },
              pointerDown: mi,
              pointerUp: li,
              draggedInfo: null,
              specialItemInfo: Ui,
              variation: "Salvaging Table"
            })
          }), (0, Si.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Si.jsx)(gR.e, {
              className: "SalvageButton",
              onClick: Di ? () => {
                const {
                  idx: ii,
                  name: ui,
                  amount: Ri
                } = Ui;
                Zi.gameBridge.send("salvageItem", {
                  slot: ii,
                  name: ui,
                  amount: Ri
                }) && (Pi(null), ei(null))
              } : void 0,
              disabled: !Di,
              children: vi ? vi.salvageable ? vi.produces.some((ii => {
                let {
                  amt: ui
                } = ii;
                return ui < 1
              })) ? (0, Si.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Si.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gi("salvagingTable:notEnoughResources")
                })
              }) : Ii < vi.produces.length ? (0, Si.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Si.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gi("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Si.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Si.jsx)("div", {
                  className: "SalvageText",
                  children: Gi("salvagingTable:salvage")
                }), (0, Si.jsx)("div", {
                  className: "SalvageIcons",
                  children: vi.produces.map(((ii, ui) => {
                    let {
                      item: Ui,
                      amt: ei
                    } = ii;
                    return (0, Si.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: Ui,
                        amount: Math.floor(ei)
                      })
                    }, ui)
                  }))
                })]
              }) : (0, Si.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Si.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gi("salvagingTable:unsalvageable")
                })
              }) : (0, Si.jsx)(Si.Fragment, {})
            })
          })]
        })]
      })
    }
    var VI = Ui(159),
      HI = Ui(10003),
      EI = Ui(5844),
      fI = Ui(2304),
      NI = Ui(13152),
      yI = Ui(2280);

    function KI(ii, ui) {
      const Ui = ii.map((ii => {
          let {
            items: ui
          } = ii;
          return function(ii) {
            return JSON.stringify([...new Set(ii)].sort())
          }(ui)
        })),
        ei = new Map;
      for (const mi of Ui) {
        var Ri;
        ei.set(mi, (null !== (Ri = ei.get(mi)) && void 0 !== Ri ? Ri : 0) + 1)
      }
      const Wi = new Map;
      return ii.map(((ii, Ri) => {
        let {
          items: mi,
          amt: li
        } = ii, Gi = 0;
        const Ii = [];
        for (const Ui of new Set(mi)) {
          const ii = ui(Ui);
          Gi += ii, ii > 0 && Ii.push(Ui)
        }
        0 === Ii.length && Ii.push(mi[0]);
        const vi = Ui[Ri];
        let Si = Gi;
        if (ei.get(vi) > 1) {
          var Pi;
          const ii = null !== (Pi = Wi.get(vi)) && void 0 !== Pi ? Pi : Gi;
          Si = Math.max(Math.min(li, ii), 0), Wi.set(vi, ii - Si)
        }
        return {
          shownItems: Ii,
          need: li,
          have: Si,
          missing: Math.max(li - Si, 0)
        }
      }))
    }

    function cI(ii, ui, Ui) {
      const ei = ii.trim().toLowerCase();
      if ("" === ei) return 0;
      let Ri = null;
      for (const Wi of ui) {
        const ii = Wi.toLowerCase().indexOf(ei);
        if (0 === ii) return 0;
        ii > 0 && (Ri = 1)
      }
      if (null !== Ri) return Ri;
      for (const Wi of Ui)
        if (Wi.toLowerCase().includes(ei)) return 2;
      return null
    }

    function oI(ii) {
      return ii.map((ii => {
        var ui;
        return ii ? {
          name: ii.name,
          amount: null !== (ui = ii.amount) && void 0 !== ui ? ui : 1
        } : null
      }))
    }

    function FI(ii) {
      return ii < 1e3 ? `${ii}` : ii < 1e4 ? Math.floor(ii / 100) / 10 + "k" : `${Math.floor(ii/1e3)}k`
    }
    var xI = Ui(42449),
      aI = Ui(4800);
    const AI = gR.e,
      MI = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      bI = () => {
        const ii = (0, bu.c)();
        return ii ? ii.getPadRepeatTiming(MI) : MI
      };

    function JI(ii, ui, Ui) {
      var ei, Ri;
      const Wi = (0, Bi.r)(ui, ii);
      let mi = null === (ei = ui[ii]) || void 0 === ei ? void 0 : ei.description;
      if (Ui && (null === (Ri = (0, xI.f)().get(ii)) || void 0 === Ri || !Ri.hideIngredients)) {
        mi ? (mi = (0, Ai.tb)(mi), mi.push({
          str: "\n"
        })) : mi = [], mi.push({
          str: "\n"
        }), mi.push({
          str: "Can be crafted from:\n"
        });
        for (const ii of Ui) "string" === typeof ii && (mi.push({
          icon: ii,
          style: {
            fontSize: "1.5em"
          }
        }), mi.push({
          str: " "
        }), mi.push(...(0, Ai.tb)((0, Bi.r)(ui, ii))), mi.push({
          str: "\n"
        }))
      }
      return {
        name: Wi,
        desc: mi
      }
    }

    function wI(ii) {
      let {
        name: ui,
        zS: Ui
      } = ii;
      return `${ui}_${Ui}`
    }

    function BI(ii) {
      var ui;
      let {
        onClick: Ui,
        itemName: ei,
        recipeId: Ri,
        isSelected: mi,
        haveIngredients: Gi,
        craftable: Ii,
        setHovered: Pi,
        padActions: Di,
        marked: Zi,
        lock: Xi,
        itemInfo: Qi
      } = ii;
      const zi = (0, Wi.useRef)(null);
      return (0, NI.f)(zi, {
        press: ii => !Gi || "secondary" === ii && !Ii ? (Di.refuse(), !1) : "primary" === ii ? (Di.choose(), !0) : Di.craft(),
        release: Di.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Si.jsxs)("div", {
        ref: zi,
        className: li()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Gi && !Xi,
          CraftableItemMarked: Zi,
          CraftableItemLocked: void 0 !== Xi,
          CraftableItemLockedFar: (null !== (ui = null === Xi || void 0 === Xi ? void 0 : Xi.stepsAway) && void 0 !== ui ? ui : 1) > 1
        }),
        "data-recipe-key": Ri,
        "data-pad-inventory-default": mi ? "" : void 0,
        onClick: Ui,
        style: {
          cursor: mi ? null : "pointer"
        },
        onPointerEnter: ii => {
          null === Pi || void 0 === Pi || Pi(!0, JI(ei, Qi)), !mi && (0, yI.n)(ii.nativeEvent) && (0, Ru.g)() && Ui()
        },
        onPointerLeave: () => {
          null === Pi || void 0 === Pi || Pi(!1)
        },
        children: [(0, Si.jsx)(Ei.c, {
          itemName: ei,
          amount: 1
        }), Zi && (0, Si.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Xi && (0, Si.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Si.jsx)(Ni.e, {
            name: "lock"
          }), (0, Si.jsx)(vi.b, {
            text: Xi.tag
          })]
        })]
      })
    }

    function pI(ii) {
      let {
        idx: ui,
        status: Ui,
        shownItem: ei,
        dim: Ri,
        onHoverStart: mi,
        onHoverEnd: Gi,
        onPadBack: Ii
      } = ii;
      const vi = (0, Wi.useRef)(null);
      (0, NI.f)(vi, {
        press: () => !1,
        back: Ii,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const Pi = Ui.need > 0 ? Math.min(Ui.have / Ui.need, 1) : 1;
      return (0, Si.jsxs)("div", {
        ref: vi,
        className: li()("CupTile", {
          Short: Ui.missing > 0
        }),
        style: {
          width: Ri,
          height: Ri
        },
        "data-craft-ingredient": ui,
        onPointerEnter: mi,
        onPointerLeave: Gi,
        children: [(0, Si.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${Pi})`
          }
        }), (0, Si.jsx)(Ei.c, {
          itemName: ei,
          amount: 0
        }), (0, Si.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [FI(Ui.have), "/", FI(Ui.need)]
        })]
      })
    }

    function LI(ii) {
      var ui, Ui, ei, Ri, mi;
      let {
        show: Gi,
        recipeItem: {
          name: Ii,
          zS: Pi,
          requires: Di,
          produces: Xi,
          haveIngredients: Qi
        },
        detail: zi,
        onCraft: Yi,
        setHovered: di,
        craftButtonRef: si,
        onPadBack: Oi,
        showPadShortcut: Ti,
        refusedCount: qi,
        lock: gi,
        itemInfo: ri
      } = ii;
      const {
        t: ki
      } = (0, ti.H)(), ji = null !== zi && !zi.roomForOne, ni = null !== (ui = null === zi || void 0 === zi ? void 0 : zi.craftAllTimes) && void 0 !== ui ? ui : 0, Vi = KI(Di, (ii => {
        var ui;
        return null !== (ui = null === zi || void 0 === zi ? void 0 : zi.amounts[ii]) && void 0 !== ui ? ui : 0
      }));
      let Hi = "4rem",
        fi = 4;
      3 === Di.length || 4 === Di.length ? Hi = "3.75rem" : Di.length >= 5 && (Hi = "3rem"), 4 === Di.length ? fi = 2 : Di.length <= 6 && (fi = 3);
      const Ni = `calc(${fi} * ${Hi} + ${fi-1} * 0.4rem + 1px)`,
        yi = (0, Wi.useRef)(null),
        Ki = (0, Wi.useRef)(null);
      (0, Wi.useLayoutEffect)((() => {
        yi.current.scrollTop = 0
      }), [Ii, Pi]);
      const ci = (0, Wi.useRef)(qi);
      (0, Wi.useEffect)((() => {
        if (qi === ci.current) return;
        ci.current = qi;
        const ii = (0, aI.e)() ? [{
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
        for (const ei of null !== (ui = null === (Ui = yi.current) || void 0 === Ui ? void 0 : Ui.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== ui ? ui : []) {
          var ui, Ui;
          ei.animate(ii, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [qi]);
      const oi = (ii, ui, Ui) => {
          var ei;
          if ((0, xI.f)().has(Ii)) return void(Ui && clearInterval(Fi.current));
          const Ri = null !== (ei = null === zi || void 0 === zi ? void 0 : zi.resultStackable) && void 0 !== ei && ei,
            Wi = oI(Zi.gameBridge.latest("inventory").player),
            {
              YS: mi,
              hG: li,
              amountAddedToSlot: Gi
            } = Zi.gameBridge.send("craftRecipe", {
              name: Ii,
              zS: Pi,
              times: ui || ii && Ri ? null : 1
            });
          if (mi > 0) {
            const ui = [],
              ei = new Set(Di.flatMap((ii => {
                let {
                  items: ui
                } = ii;
                return ui
              }))),
              mi = function(ii, ui, Ui) {
                const ei = [];
                for (let Ri = 0; Ri < ii.length; Ri++) {
                  const Wi = ii[Ri];
                  if (!Wi || !Ui.has(Wi.name)) continue;
                  const mi = ui[Ri],
                    li = (null === mi || void 0 === mi ? void 0 : mi.name) === Wi.name ? mi.amount : 0;
                  li < Wi.amount && ei.push({
                    idx: Ri,
                    itemName: Wi.name,
                    amount: Wi.amount - li
                  })
                }
                return ei
              }(Wi, oI(Zi.gameBridge.latest("inventory").player), ei).slice(0, 12),
              Si = Ui ? 0 : Math.min(50, 400 / mi.length),
              Pi = Ui ? 220 : 320;
            for (const ii of mi) {
              var vi;
              const Ui = Di.findIndex((ui => {
                  let {
                    items: Ui
                  } = ui;
                  return Ui.includes(ii.itemName)
                })),
                ei = null === (vi = yi.current) || void 0 === vi ? void 0 : vi.querySelector(`[data-craft-ingredient="${Ui}"]`),
                Ri = (0, Bi.d)(ii.idx);
              ei && Ri && ui.push({
                kind: "ingredient",
                itemName: ii.itemName,
                amount: ii.amount,
                hG: ii.idx,
                from: Ri,
                to: (0, Bi.d)(ei),
                delayMs: Math.round(ui.length * Si),
                durationMs: Pi
              })
            }
            let Xi;
            if (null !== li && Gi > 0 && Ki.current) {
              const ii = ui.length > 0 ? ui[ui.length - 1].delayMs + .6 * Pi : 0;
              Xi = {
                itemName: Ii,
                amount: Gi,
                hG: li,
                from: (0, Bi.d)(Ki.current),
                delayMs: Math.round(ii)
              }
            }
            Yi(Xi, ii && !Ri ? li : null, ui), DI.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        Fi = (0, Wi.useRef)(null);
      (0, Wi.useEffect)((() => () => {
        clearInterval(Fi.current)
      }), []);
      const xi = (ii, ui) => {
          oi(ii, !1, !1), clearInterval(Fi.current), ui && (Fi.current = setTimeout((() => {
            Fi.current = setInterval((() => {
              oi(ii, !1, !0)
            }), ui.intervalMs)
          }), ui.initialDelayMs))
        },
        ai = () => {
          clearInterval(Fi.current)
        },
        Ai = !Qi || ji || Boolean(gi),
        Mi = (0, Wi.useRef)(null),
        bi = null !== (Ui = null === (ei = (0, vU.d)()) || void 0 === ei ? void 0 : ei.hideButtonHints) && void 0 !== Ui && Ui,
        Ji = null !== (Ri = null === (mi = (0, bu.c)()) || void 0 === mi ? void 0 : mi.getBoundButton("inventorySecondary")) && void 0 !== Ri ? Ri : null,
        wi = () => !Ai && (oi(!1, !0, !1), !0);
      (0, NI.f)(si, {
        press: ii => "secondary" === ii ? wi() : !Ai && (xi(!1, bI()), !0),
        release: ai,
        back: Oi,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, NI.f)(Mi, {
        press: wi,
        back: Oi,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Li, Ci] = (0, Wi.useState)(0), [iu, uu] = (0, Wi.useState)(null);
      (0, Wi.useEffect)((() => {
        if (!0 === Gi) {
          Ci(0);
          const ii = setInterval((() => {
            Ci((ii => ii + 1))
          }), 1e3);
          return () => {
            clearInterval(ii)
          }
        }
        return () => {}
      }), [Gi]);
      const Uu = null === zi || void 0 === zi ? void 0 : zi.ingredientsCraftedFrom,
        eu = (0, Wi.useRef)(di);
      (0, Wi.useEffect)((() => {
        eu.current = di
      }), [di]);
      const Ru = !(null === gi || void 0 === gi || !gi.hideIngredients);
      (0, Wi.useEffect)((() => {
        var ii, ui;
        if (!iu) return;
        if (Ru) return uu(null), void(null === (ui = eu.current) || void 0 === ui || ui.call(eu, !1));
        const Ui = iu[Li % iu.length];
        null === (ii = eu.current) || void 0 === ii || ii.call(eu, !0, JI(Ui, ri, null === Uu || void 0 === Uu ? void 0 : Uu[Ui]))
      }), [iu, Li, ri, Uu, Ru]);
      const Wu = !!gi,
        mu = (0, Wi.useRef)(!1);
      (0, Wi.useEffect)((() => {
        var ii;
        Wu && (clearInterval(Fi.current), Ru && mu.current && (mu.current = !1, null === (ii = eu.current) || void 0 === ii || ii.call(eu, !1)))
      }), [Wu, Ru]);
      const lu = (0, Bi.r)(ri, Ii);
      return (0, Si.jsxs)("div", {
        ref: yi,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Si.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Si.jsx)(vi.b, {
            text: lu
          })
        }), !Ru && (0, Si.jsx)("div", {
          className: li()("CraftableIngredients", {
            Compact: Di.length >= 5
          }),
          style: {
            maxWidth: Ni
          },
          children: Vi.map(((ii, ui) => {
            const Ui = ii.shownItems[Li % ii.shownItems.length];
            return (0, Si.jsx)(pI, {
              idx: ui,
              status: ii,
              shownItem: Ui,
              dim: Hi,
              onHoverStart: () => {
                uu(ii.shownItems)
              },
              onHoverEnd: () => {
                uu(null), null === di || void 0 === di || di(!1)
              },
              onPadBack: Oi
            }, ui)
          }))
        }), gi && (0, Si.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Si.jsx)(vi.b, {
            text: gi.reason
          })
        }), !gi && (!Qi || ji) && (0, Si.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Qi && "Missing ingredients", (0, Si.jsx)("br", {}), ji && "Inventory is full"]
        }), !Ru && (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsxs)(AI, {
            ref: si,
            className: "DoCraftButton",
            onPointerDown: ii => {
              xi((0, Bi.z)(ii), (0, yI.n)(ii.nativeEvent) ? bI() : MI)
            },
            onPointerUp: ai,
            onPointerLeave: ai,
            disabled: Ai,
            children: [Ti && Ji && !Ai && !bi && (0, Si.jsx)(IU.c, {
              className: "CraftShortcutGlyph",
              glyph: Ji
            }), (0, Si.jsx)("div", {
              ref: Ki,
              className: "DoCraftItem",
              onPointerEnter: () => {
                mu.current = !0, null === di || void 0 === di || di(!0, JI(Ii, ri))
              },
              onPointerLeave: () => {
                mu.current = !1, null === di || void 0 === di || di(!1)
              },
              children: (0, Si.jsx)(Ei.c, {
                itemName: Ii,
                amount: Xi
              })
            })]
          }), (0, Si.jsxs)(AI, {
            ref: Mi,
            className: "DoCraftAllButton",
            onPointerDown: ii => {
              oi((0, Bi.z)(ii), !0, !1)
            },
            disabled: Ai,
            children: [(0, Si.jsx)("span", {
              className: "CraftAllLabel",
              children: ki("general:craftAll")
            }), ni > 0 && (0, Si.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", FI(ni)]
            })]
          })]
        })]
      })
    }

    function CI(ii) {
      let {
        selectedIdx: ui,
        hidden: Ui
      } = ii;
      const ei = (0, Li.v)(),
        Ri = (0, Wi.useRef)(null);
      return (0, Wi.useLayoutEffect)((() => {
        const ii = Ri.current,
          ei = null === ii || void 0 === ii ? void 0 : ii.parentElement;
        if (!ei || !ii) return;
        const Wi = ei.querySelector(".CraftableItems");
        Ui && (ii.style.opacity = "0");
        const mi = new ResizeObserver((() => {
            var Ri, mi;
            if (Ui) return void(ii.style.opacity = "0");
            const li = null === Wi || void 0 === Wi ? void 0 : Wi.children[ui],
              Gi = null === (Ri = null !== (mi = null === li || void 0 === li ? void 0 : li.querySelector(".InvenItem")) && void 0 !== mi ? mi : li) || void 0 === Ri ? void 0 : Ri.getBoundingClientRect();
            if (!Gi || 0 === Gi.width) return void(ii.style.opacity = "0");
            const Ii = ei.getBoundingClientRect();
            ii.style.opacity = "1", ii.style.width = `${Gi.width}px`, ii.style.height = `${Gi.height}px`, ii.style.transform = `translate(${Gi.left-Ii.left+ei.scrollLeft}px, ${Gi.top-Ii.top+ei.scrollTop}px)`
          })),
          li = new MutationObserver((() => {
            mi.unobserve(ei), mi.observe(ei)
          }));
        return mi.observe(ei), Wi && (li.observe(Wi, {
          childList: !0,
          subtree: !0
        }), mi.observe(Wi)), () => {
          li.disconnect(), mi.disconnect()
        }
      }), [ui, Ui]), (0, Si.jsx)("div", {
        ref: Ri,
        className: li()("SelectionReticle", {
          Secondary: ei
        })
      })
    }

    function iv(ii, ui, Ui) {
      return ii ? (0, VI.e)(HI.n, ii) ? uv(ii, ui, Ui) : ii : Ui("classicGame:handCrafting")
    }

    function uv(ii, ui, Ui) {
      var ei;
      const Ri = null === (ei = ui[ii]) || void 0 === ei ? void 0 : ei.displayName;
      if ("string" === typeof Ri) return Ui(Ri);
      const Wi = Zi.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Ri) ? Ri.map((ii => {
        if ("string" === typeof ii) return ii;
        if ("translationKey" in ii) return Ui(ii.translationKey, (0, ti.t)(ii.params, Wi));
        if ("str" in ii) {
          if ("string" === typeof ii.str) return ii.str;
          if ("translationKey" in ii.str) return Ui(ii.str.translationKey, (0, ti.t)(ii.str.params, Wi))
        }
        return ""
      })).join("") : Ri && "translationKey" in Ri ? Ui(Ri.translationKey, (0, ti.t)(Ri.params, Wi)) : ii
    }

    function Uv(ii, ui) {
      return ii === ui || null !== ii && null !== ui && ii.name === ui.name && ii.zS === ui.zS
    }

    function ev(ii) {
      var ui, Ui, ei;
      let {
        show: Ri,
        onCraft: mi,
        dispatchSelectedCraftable: li,
        selectedCraftable: Gi,
        craftingStation: Ii,
        setHovered: vi
      } = ii;
      const {
        t: Pi
      } = (0, ti.H)(), [Di, Xi] = (0, Wi.useState)(""), [Qi, zi] = (0, Wi.useState)(0);
      (0, Wi.useEffect)((() => {
        Ri || (Xi(""), zi((ii => ii + 1)))
      }), [Ri]);
      const [Yi, di] = (0, Wi.useState)(Ii);
      Yi !== Ii && (di(Ii), "" !== Di && (Xi(""), zi((ii => ii + 1))));
      const si = (0, Wi.useRef)(null),
        Oi = (0, Wi.useRef)(null),
        Ti = (0, Ru.i)(),
        qi = Ti.showing && "recipe" === Ti.kind,
        [gi, ri] = (0, Wi.useState)(0),
        ki = null !== Ii && void 0 !== Ii ? Ii : null,
        ji = (0, Wi.useRef)(null),
        ni = ii => {
          return !((ui = ji.current) === (Ui = ii) || null !== ui && null !== Ui && ui.station === Ui.station && Uv(ui.recipe, Ui.recipe)) && (ji.current = ii, Zi.gameBridge.send("focusCrafting", ii), !0);
          var ui, Ui
        };
      ni(Ri ? {
        station: ki,
        recipe: (null === (ui = ji.current) || void 0 === ui ? void 0 : ui.station) === ki ? ji.current.recipe : null
      } : null);
      let Vi = Zi.gameBridge.latest("crafting");
      const Hi = (0, Ji.j)("itemInfo"),
        Ei = "" !== Di.trim(),
        fi = (0, xI.E)(),
        Ni = (0, xI.A)(),
        yi = (0, xI.I)(),
        Ki = function(ii, ui) {
          const [Ui, ei] = (0, Wi.useState)(!1);
          (0, Wi.useEffect)((() => {
            if (!ii) return void ei(!1);
            const ui = setTimeout((() => {
              ei(!0)
            }), 0);
            return () => {
              clearTimeout(ui)
            }
          }), [ii]);
          const Ri = ii && Ui,
            mi = (0, Wi.useRef)({
              station: ui,
              at: new Map
            });
          return (mi.current.station !== ui || !Ri && mi.current.at.size > 0) && (mi.current = {
            station: ui,
            at: new Map
          }), Ri ? mi.current.at : null
        }(Ri, Ii);
      let ci = Vi.recipes.filter((ii => {
        let {
          listed: ui
        } = ii;
        return ui
      }));
      if (Ei) {
        const ii = [];
        for (const ui of Vi.recipes) {
          var oi;
          const Ui = null !== (oi = Ni.get(ui.name)) && void 0 !== oi && oi.hideIngredients ? [] : ui.requires.flatMap((ii => {
              let {
                items: ui
              } = ii;
              return ui.flatMap((ii => [ii, uv(ii, Hi, Pi)]))
            })),
            ei = cI(Di, [ui.name, uv(ui.name, Hi, Pi)], Ui);
          null !== ei && ii.push({
            item: ui,
            rank: ei
          })
        }
        ii.sort(((ii, ui) => ii.rank - ui.rank)), ci = ii.map((ii => {
          let {
            item: ui
          } = ii;
          return ui
        }))
      } else {
        if (Ki && Ki.size > 0) {
          const ii = Vi.recipes.filter((ii => !ii.listed && Ki.has(wI(ii))));
          ci = ci.concat(ii)
        }
        ci = (0, xI.l)(ci, fi, Ni, yi), Ki && (ci = (0, xI.j)(ci, Ki, wI))
      }
      const Fi = ii => ci.find((ui => wI(ui) === ii)),
        xi = `${Ii}|${Di}`,
        [ai, Ai] = (0, Wi.useState)(null),
        Mi = (null === ai || void 0 === ai ? void 0 : ai.context) === xi ? ai.key : null,
        bi = Gi ? wI(Gi) : null,
        wi = null !== (Ui = null !== (ei = Fi(bi)) && void 0 !== ei ? ei : Fi(Mi)) && void 0 !== Ui ? Ui : ci[0],
        Bi = wi ? wI(wi) : null,
        Li = wi ? {
          name: wi.name,
          zS: wi.zS
        } : null;
      Ri && ni({
        station: ki,
        recipe: Li
      }) && (Vi = Zi.gameBridge.latest("crafting")), Bi !== bi && Bi !== Mi && Ai(Bi ? {
        context: xi,
        key: Bi
      } : null), (0, Wi.useEffect)((() => () => {
        ji.current = null, Zi.gameBridge.send("focusCrafting", null)
      }), []);
      const Ci = Uv(Vi.detail, Li) ? Vi.detail : null,
        iu = null !== Ci && !Ci.roomForOne,
        uu = ci.findIndex((ii => wI(ii) === wI(wi))),
        Uu = () => Oi.current ? (0, NI.b)(Oi.current) : null,
        eu = (0, Wi.useRef)(null),
        Wu = (0, Wi.useRef)(0);
      Wu.current++;
      const mu = Wu.current;
      (0, Wi.useEffect)((() => {
        const ii = eu.current;
        if (!ii || mu <= ii.afterRender) return;
        if (eu.current = null, ii.key !== Bi) return;
        const ui = Uu();
        var Ui;
        null !== ui && void 0 !== ui && ui.press("primary") && !ii.held && (null === (Ui = ui.release) || void 0 === Ui || Ui.call(ui))
      }));
      const lu = ii => {
          const ui = {
            name: ii.name,
            zS: ii.zS
          };
          return {
            choose: () => {
              li(ui), (0, vI.m)(Oi.current)
            },
            craft: () => {
              var ii, Ui;
              return li(ui), wI(ui) !== wI(wi) ? (eu.current = {
                key: wI(ui),
                held: !0,
                afterRender: Wu.current
              }, !0) : null !== (ii = null === (Ui = Uu()) || void 0 === Ui ? void 0 : Ui.press("primary")) && void 0 !== ii && ii
            },
            stopCraft: () => {
              var ii, ui;
              eu.current ? eu.current.held = !1 : null === (ii = Uu()) || void 0 === ii || null === (ui = ii.release) || void 0 === ui || ui.call(ii)
            },
            refuse: () => {
              wI(ui) !== wI(wi) && li(ui), ri((ii => ii + 1))
            }
          }
        },
        Gu = () => {
          var ii, ui, Ui;
          (0, vI.m)(null !== (ii = null === (ui = si.current) || void 0 === ui || null === (Ui = ui.querySelector(".CraftableItems")) || void 0 === Ui ? void 0 : Ui.children[uu]) && void 0 !== ii ? ii : null)
        },
        Iu = ci.map(wI).join("|"),
        vu = (0, Wi.useRef)(Iu);
      return (0, Wi.useEffect)((() => {
        vu.current !== Iu && (vu.current = Iu, qi && uu >= 0 && (0, Ru.g)() && Gu())
      })), (0, Si.jsxs)("div", {
        className: "Craftables",
        children: [(0, Si.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: iv(Ii, Hi, Pi)
        }), (0, Si.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Si.jsx)(fI.c, {
            className: "CraftingSearch",
            placeholderText: Pi("general:searchRecipes"),
            defaultValue: Di,
            maxLength: 100,
            onValueChange: ii => {
              Xi(ii)
            },
            blurOnEnter: !0
          }, Qi), 0 === ci.length && Ei && (0, Si.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: Pi("general:noRecipesMatchSearch")
          }), ci.length > 0 && (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsxs)("div", {
              ref: si,
              className: "CraftablesLeftSide",
              children: [(0, Si.jsx)(EI.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(ci.map((ii => {
                  let {
                    name: ui,
                    zS: Ui,
                    haveIngredients: ei
                  } = ii;
                  return {
                    name: ui,
                    zS: Ui,
                    haveIngredients: ei
                  }
                })))],
                observing: Ri,
                children: ci.map((ii => {
                  const {
                    name: ui,
                    zS: Ui,
                    haveIngredients: ei
                  } = ii, Ri = wI(ii);
                  return (0, Si.jsx)(BI, {
                    recipeId: Ri,
                    itemName: ui,
                    onClick: () => {
                      li({
                        name: ui,
                        zS: Ui
                      })
                    },
                    isSelected: wI(wi) === Ri,
                    haveIngredients: ei,
                    craftable: ei && !Ni.has(ui) && !(wI(wi) === Ri && iu),
                    setHovered: vi,
                    padActions: lu(ii),
                    marked: fi.has(ui),
                    lock: Ni.get(ui),
                    itemInfo: Hi
                  }, Ri)
                }))
              }), (0, Si.jsx)(CI, {
                selectedIdx: uu,
                hidden: qi && Ti.steppingSlots
              })]
            }), (0, Si.jsx)(LI, {
              show: Ri,
              recipeItem: wi,
              detail: Ci,
              onCraft: mi,
              setHovered: vi,
              craftButtonRef: Oi,
              onPadBack: Gu,
              showPadShortcut: qi,
              refusedCount: gi,
              lock: Ni.get(wi.name),
              itemInfo: Hi
            })]
          })]
        })]
      })
    }
    const Rv = "ScrollbarTouchStrip";

    function Wv(ii) {
      let {
        scrollerRef: ui,
        panel: Ui,
        stopAt: ei
      } = ii;
      const Ri = (0, Wi.useRef)(null);
      (0, Wi.useEffect)((() => {
        const ii = ui.current,
          Wi = Ri.current;
        if (!ii || !Wi) return;
        const mi = () => {
          var ui, Ri;
          const mi = ii.scrollHeight - ii.clientHeight > 1;
          Wi.style.display = mi ? "" : "none";
          const li = mi && Wi.offsetParent ? function(ii, ui) {
            let Ui = 0,
              ei = 0,
              Ri = ii;
            for (; Ri !== ui;) {
              Ui += Ri.offsetLeft, ei += Ri.offsetTop;
              const ii = Ri.offsetParent;
              if (!ii) return null;
              ii !== ui && (Ui += ii.clientLeft, ei += ii.clientTop), Ri = ii
            }
            return {
              x: Ui,
              y: ei
            }
          }(ii, Wi.offsetParent) : null;
          if (!li) return void(Wi.style.display = "none");
          const Gi = li.x + ii.clientLeft + ii.clientWidth,
            Ii = li.y + ii.clientTop;
          let vi = 44;
          const Si = ii.getBoundingClientRect(),
            Pi = ii.offsetWidth / Math.max(1, Si.width),
            Di = Si.left + (ii.clientLeft + ii.clientWidth) / Pi,
            Zi = null === ei || void 0 === ei || null === (ui = ei()) || void 0 === ui ? void 0 : ui.getBoundingClientRect(),
            Xi = !!Zi && Zi.top < Si.bottom && Zi.bottom > Si.top && Zi.left >= Di && Zi ? Zi.left : null === Ui || void 0 === Ui || null === (Ri = Ui()) || void 0 === Ri ? void 0 : Ri.getBoundingClientRect().right;
          void 0 !== Xi && (vi = Math.max(0, Math.min(vi, (Xi - Di) * Pi))), Wi.style.left = `${Gi}px`, Wi.style.top = `${Ii}px`, Wi.style.width = `${vi}px`, Wi.style.height = `${ii.clientHeight}px`
        };
        mi(), window.addEventListener("resize", mi);
        const li = new ResizeObserver(mi);
        li.observe(ii);
        const Gi = () => {
          for (const ui of ii.children) li.observe(ui)
        };
        Gi();
        const Ii = new MutationObserver((() => {
          Gi(), mi()
        }));
        Ii.observe(ii, {
          childList: !0
        });
        for (const ui of [Wi.parentElement, Wi.offsetParent, null === Ui || void 0 === Ui ? void 0 : Ui(), null === ei || void 0 === ei ? void 0 : ei()]) ui && li.observe(ui);
        return () => {
          window.removeEventListener("resize", mi), li.disconnect(), Ii.disconnect()
        }
      }), [ui, Ui, ei]);
      return (0, Si.jsx)("div", {
        ref: Ri,
        className: Rv,
        onPointerDown: ii => {
          const Ui = ui.current,
            ei = Ri.current;
          if (!Ui || !ei) return;
          ii.preventDefault(), ii.stopPropagation();
          const Wi = ei.getBoundingClientRect(),
            mi = ei.offsetHeight / Math.max(1, Wi.height),
            li = function(ii) {
              let {
                y: ui,
                clientHeight: Ui,
                scrollHeight: ei,
                scrollTop: Ri
              } = ii;
              const Wi = Ui,
                mi = Math.max(1, ei - Ui),
                li = Math.min(Wi, Wi * Ui / Math.max(1, ei)),
                Gi = (Wi - li) * Math.min(mi, Math.max(0, Ri)) / mi,
                Ii = Math.max(0, (44 - li) / 2);
              return ui >= Gi - Ii && ui <= Gi + li + Ii ? {
                kind: "drag",
                scrollPerPixel: mi / Math.max(1, Wi - li)
              } : {
                kind: "page",
                by: (ui < Gi ? -1 : 1) * Ui * .875
              }
            }({
              y: (ii.clientY - Wi.top) * mi,
              clientHeight: Ui.clientHeight,
              scrollHeight: Ui.scrollHeight,
              scrollTop: Ui.scrollTop
            });
          if ("page" === li.kind) return void Ui.scrollBy({
            top: li.by,
            behavior: "smooth"
          });
          ei.setPointerCapture(ii.pointerId);
          const Gi = ii.pointerId,
            Ii = ii.clientY,
            vi = Ui.scrollTop,
            Si = ii => {
              ii.pointerId === Gi && (Ui.scrollTop = vi + (ii.clientY - Ii) * mi * li.scrollPerPixel)
            },
            Pi = ii => {
              ii.pointerId === Gi && (ei.removeEventListener("pointermove", Si), ei.removeEventListener("pointerup", Pi), ei.removeEventListener("pointercancel", Pi))
            };
          ei.addEventListener("pointermove", Si), ei.addEventListener("pointerup", Pi), ei.addEventListener("pointercancel", Pi)
        },
        onWheel: ii => {
          const Ui = ui.current;
          if (Ui) {
            const ui = ii.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : ii.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Ui.clientHeight : 1;
            Ui.scrollTop += ii.deltaY * ui
          }
        },
        onPointerUp: ii => ii.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var mv = Ui(2921),
      lv = Ui(13130);
    class Gv {
      constructor(ii, ui, Ui) {
        this.commit = ii, this.delayMs = ui, this.defers = Ui, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const ii = this.pending;
          null !== ii && (this.pending = null, this.commit(ii))
        }
      }
      type(ii) {
        this.pending = ii, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(ii) {
        var ui;
        return null !== (ui = this.pending) && void 0 !== ui ? ui : ii
      }
      isHeld() {
        return this.held
      }
      setHeld(ii) {
        this.held = ii, ii || this.flush()
      }
    }

    function Iv(ii, ui) {
      for (let Ui = ii.indexOf(ui); - 1 !== Ui; Ui = ii.indexOf(ui, Ui + 1))
        if (0 === Ui || !/[\p{L}\p{N}]/u.test(ii[Ui - 1])) return !0;
      return !1
    }
    const vv = () => document.querySelector(".Inventory .InvenBodyRight"),
      Sv = () => document.querySelector(".Inventory .InvenLeftSide");

    function Pv(ii) {
      return null === ii ? "creativeInventory:all" : `creativeInventory:${ii}`
    }

    function Dv(ii) {
      let {
        category: ui
      } = ii;
      return null === ui ? (0, Si.jsx)(Ni.e, {
        name: "layer-group"
      }) : (0, Si.jsx)(Ei.c, {
        itemName: mm.creativeItemCategoryIcons[ui],
        amount: 0
      })
    }

    function Zv(ii) {
      let {
        labelKey: ui,
        isSelected: Ui,
        onSelect: ei,
        setHovered: Ri,
        children: Wi
      } = ii;
      return (0, Si.jsx)("div", {
        className: li()("CreativeCategoryTab", {
          Selected: Ui
        }),
        onClick: ei,
        onPointerEnter: ii => {
          (0, Bi.n)(ii) || Ri(!0, {
            name: {
              translationKey: ui
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Ri(!1)
        },
        children: Wi
      })
    }

    function Xv(ii) {
      let {
        categories: ui,
        selectedCategory: Ui,
        onSelect: ei
      } = ii;
      const {
        t: Ri
      } = (0, ti.H)(), [mi, Gi] = (0, Wi.useState)(!1), Ii = (0, Wi.useRef)(null), vi = (0, Wi.useCallback)((() => {
        Gi(!1)
      }), []);
      return (0, mv.b)(Ii, vi), (0, Si.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Ii,
        children: [(0, Si.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            Gi(!mi)
          },
          children: [(0, Si.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Si.jsx)(Dv, {
              category: Ui
            })
          }), (0, Si.jsx)("span", {
            children: Ri(Pv(Ui))
          }), (0, Si.jsx)(Ni.e, {
            name: mi ? "caret-up" : "caret-down"
          })]
        }), mi && (0, Si.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: ui.map((ii => (0, Si.jsxs)("div", {
            className: li()("CreativeCategoryDropdownOption", {
              Selected: Ui === ii
            }),
            onClick: () => {
              ei(ii), Gi(!1)
            },
            children: [(0, Si.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Si.jsx)(Dv, {
                category: ii
              })
            }), (0, Si.jsx)("span", {
              children: Ri(Pv(ii))
            })]
          }, null !== ii && void 0 !== ii ? ii : "all")))
        })]
      })
    }
    const Qv = (0, Wi.memo)((function(ii) {
      let {
        creativeScrollDiv: ui,
        playerInvenNumSlots: Ui,
        getSetHoveringForIdx: ei,
        getPointerDownForIdx: Ri,
        getPointerUpForIdx: mi,
        creativeSearchVal: Gi,
        setCreativeSearchVal: vi,
        creativeCategory: Pi,
        setCreativeCategory: Di,
        show: Xi
      } = ii;
      const {
        t: Qi
      } = (0, ti.H)(), zi = (0, Ji.j)("creativeVisibility"), {
        userContext: Yi
      } = (0, aR.d)(), Oi = (0, si.o)("canUseDevCreativeItems"), Ti = Yi.playerHasRank("developer") || !!Oi, qi = (0, Wi.useMemo)((() => Yv("", zi, Ti)), [zi, Ti]);
      (0, Wi.useEffect)((() => {
        const ii = (0, mm.creativeItemIds)();
        Zi.gameBridge.send("prewarmCreativeIcons", qi.filter((ui => !(0, mm.showOnlyInCreativeCategory)(ii[ui]))).slice(0, 63).map((ui => String(ii[ui]))))
      }), [qi]);
      const gi = (0, Wi.useMemo)((() => {
          const ii = (0, mm.creativeItemIds)(),
            ui = new Set(qi.map((ui => (0, mm.creativeCategoryOf)(ii[ui]))));
          return mm.creativeItemCategories.filter((ii => ui.has(ii)))
        }), [qi]),
        ri = null !== Pi && gi.includes(Pi) ? Pi : null,
        ki = (0, Wi.useMemo)((() => "" === Gi ? qi : Yv(Gi, zi, Ti)), [qi, Gi, zi, Ti]),
        ji = (0, Wi.useMemo)((() => {
          const ii = (0, mm.creativeItemIds)();
          if (null !== ri) {
            const ui = ki.filter((ui => (0, mm.creativeCategoryOf)(ii[ui]) === ri));
            return "" !== Gi ? ui : (0, mm.orderCreativeTabIdxs)(ui)
          }
          return "" === Gi ? ki.filter((ui => !(0, mm.showOnlyInCreativeCategory)(ii[ui]))) : ki
        }), [ki, ri, Gi]),
        ni = ei();

      function Vi(ii) {
        Di(ii), ui.current.scrollTop = 0
      }
      const Hi = [null, ...gi],
        {
          isTouchScreen: Ei
        } = (0, di.j)(["isTouchScreen"]),
        fi = !Ei,
        yi = (0, Wi.useRef)(null),
        [Ki, ci] = (0, Wi.useState)(0);
      (0, Wi.useEffect)((() => {
        const ii = yi.current;
        if (!ii) return;
        const ui = new ResizeObserver((ii => {
          ci(ii[0].contentRect.height)
        }));
        return ui.observe(ii), () => {
          ui.disconnect()
        }
      }), [fi]);
      const oi = (0, Wi.useRef)(null),
        Fi = (0, Wi.useCallback)((function ii() {
          "up" === oi.current ? ui.current.scrollTop -= 10 : "down" === oi.current && (ui.current.scrollTop += 10), oi.current && requestAnimationFrame(ii)
        }), [ui]),
        xi = (0, Wi.useCallback)((function(ii) {
          oi.current || (oi.current = ii, Fi())
        }), [Fi]);

      function ai() {
        oi.current = null
      }
      const Ai = (0, Wi.useRef)({
        creativeSearchVal: Gi,
        setCreativeSearchVal: vi
      });
      Ai.current = {
        creativeSearchVal: Gi,
        setCreativeSearchVal: vi
      };
      const [Mi] = (0, Wi.useState)((() => new Gv((ii => {
        Ai.current.setCreativeSearchVal(ii)
      }), 250, Li.l))), bi = ii => {
        var Ui;
        null === (Ui = ui.current) || void 0 === Ui || Ui.classList.toggle("CreativeItemSlotsStale", ii)
      };
      (0, Ii.h)(lv.d, (ii => {
        Mi.setHeld(ii), ii || bi(!1)
      })), (0, Wi.useEffect)((() => Mi.flush), [Mi]);
      const wi = (0, Si.jsx)(fI.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Gi,
          maxLength: 1e4,
          onValueChange: (ii, ui) => {
            "" === Mi.getTyped(Ai.current.creativeSearchVal) && "" !== ii && Di(null), Mi.type(ii), bi(Mi.isHeld())
          },
          onEnter: Mi.flush,
          blurOnEnter: !0
        }),
        Bi = (0, Si.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Ei && (0, Si.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Si.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                xi("up")
              },
              onPointerLeave: ai,
              onPointerUp: ai,
              children: (0, Si.jsx)(Ni.e, {
                name: "arrow-up"
              })
            }), (0, Si.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                xi("down")
              },
              onPointerLeave: ai,
              onPointerUp: ai,
              children: (0, Si.jsx)(Ni.e, {
                name: "arrow-up"
              })
            })]
          }), (0, Si.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: ui,
            children: [0 === ji.length && "" !== Gi && (0, Si.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Qi("general:noResults")
            }), (0, Si.jsx)(EI.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Gi, ri],
              observerRoot: "CreativeItemSlots",
              observing: Xi,
              children: ji.map((ii => {
                const ui = Ui + ii;
                return (0, Si.jsx)(Uu, {
                  idx: ui,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: ei(ui),
                  pointerDown: Ri(ui),
                  pointerUp: mi(ui)
                }, ui)
              }))
            })]
          }), Ei && (0, Si.jsx)(Wv, {
            scrollerRef: ui,
            panel: Sv,
            stopAt: vv
          })]
        });
      return (0, Si.jsxs)("div", {
        className: li()("CreativeItemSlotsWrapper", fi ? "WithRail" : "WithDropdown"),
        children: [fi && (0, Si.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: yi,
          style: {
            "--rail-height": Ki > 0 ? `${Ki}px` : void 0,
            "--tab-rows": Math.ceil(Hi.length / 2)
          },
          children: Hi.map((ii => (0, Si.jsx)(Zv, {
            labelKey: Pv(ii),
            isSelected: ri === ii,
            onSelect: () => {
              Vi(ii)
            },
            setHovered: ni,
            children: (0, Si.jsx)(Dv, {
              category: ii
            })
          }, null !== ii && void 0 !== ii ? ii : "all")))
        }), (0, Si.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Si.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [wi, !fi && (0, Si.jsx)(Xv, {
              categories: Hi,
              selectedCategory: ri,
              onSelect: Vi
            })]
          }), Bi]
        })]
      })
    }));

    function zv(ii) {
      var ui;
      return null !== (ui = (0, Wm.d)(ii)) && void 0 !== ui ? ui : ""
    }

    function Yv(ii, ui, Ui) {
      let {
        publicLobby: ei,
        shownInGame: Ri
      } = ui;
      const Wi = ii.toLowerCase(),
        mi = (0, mm.creativeItemIds)(),
        li = ii => {
          var ui;
          const Wi = mi[ii];
          return !(0, mm.itemIsDisabled)(Wi, ei, null === (ui = Ri[zv(Wi)]) || void 0 === ui || ui, Ui)
        };
      if ("" === Wi) return mi.map(((ii, ui) => ui)).filter((ii => !(0, mm.showOnlyInCreativeSearch)(mi[ii]))).filter(li);
      const Gi = function(ii, ui) {
        const Ui = [],
          ei = [],
          Ri = [];
        for (const [Wi, mi] of ii.entries()) mi === ui ? Ui.push(Wi) : Iv(mi, ui) ? ei.push(Wi) : mi.includes(ui) && Ri.push(Wi);
        return [...Ui, ...ei, ...Ri]
      }(mi.map((ii => zv(ii).toLowerCase())), Wi);
      for (const [Ii, vi] of(0, mm.creativeAltNames)())
        for (const ii of vi)
          if (ii.toLowerCase().includes(Wi)) {
            const ii = mi.indexOf(Ii);
            Gi.includes(ii) || Gi.push(ii)
          } return Gi.filter(li)
    }
    var dv = Ui(39313);

    function sv(ii) {
      return ii > Du.g
    }

    function Ov(ii) {
      const ui = ii / 2,
        Ui = [];
      for (let ei = 0; ei < ui / 6; ei++)
        for (let ii = 0; ii < 12; ii++) {
          const Ri = ii < 6 ? 0 : ui;
          Ui.push(Ri + 6 * ei + ii % 6)
        }
      return Ui
    }

    function tv(ii) {
      let {
        numSlots: ui,
        renderSlot: Ui
      } = ii;
      const {
        t: ei
      } = (0, ti.H)(), Ri = (0, Wi.useRef)(null);
      var mi;
      return mi = Ri, (0, Wi.useLayoutEffect)((() => {
        var ii;
        const ui = null === (ii = mi.current) || void 0 === ii ? void 0 : ii.closest(".InvenBody");
        if (!ui) return;
        const Ui = () => {
          ui.style.zoom = "";
          const ii = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Ui = window.innerWidth - 2 * ii,
            ei = ui.getBoundingClientRect().width;
          ei > Ui && (ui.style.zoom = "" + Ui / ei)
        };
        return Ui(), window.addEventListener("resize", Ui), () => {
          window.removeEventListener("resize", Ui), ui.style.zoom = ""
        }
      }), [mi]), (0, Si.jsxs)("div", {
        ref: Ri,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Si.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ei("doubleChest:title")
        }), (0, Si.jsx)("div", {
          className: "GridItemSlots",
          children: Ov(ui).map((ii => Ui(ii)))
        })]
      })
    }

    function Tv(ii) {
      let {
        Ue: ui,
        initialPasskey: Ui
      } = ii;
      const {
        t: ei
      } = (0, ti.H)(), [Ri, mi] = (0, Wi.useState)(Ui), [li, Gi] = (0, Wi.useState)(Ui);
      (0, Wi.useEffect)((() => {
        mi(Ui), Gi(Ui)
      }), [...ui]);
      return (0, Si.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Si.jsx)("div", {
          className: "SmallTextBold",
          children: ei("ironChest:currentPasskey", {
            currentPasskey: Ri.join("")
          })
        }), (0, Si.jsx)(tI, {
          className: "IronChestPasskeyEditor",
          iI: li,
          onPasskeyUpdated: Gi,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Zi.gameBridge.send("changeIronChestPasskey", {
              pos: [...ui],
              iI: [...li]
            }), mi([...li])
          }
        })]
      })
    }

    function qv(ii, ui) {
      return "Iron" === ii.type && ii.ironChest.ownerDbId === ui
    }

    function hv(ii) {
      let {
        variation: ui,
        canCraft: Ui,
        show: ei,
        creativeMounted: Ri,
        specialItemRef: Wi,
        draggedInfo: mi,
        getSetHovering: Gi,
        getPointerDownForIdx: Ii,
        getPointerUpForIdx: vi,
        enchantingTablePosition: Pi,
        enchantingTableBlockName: Di,
        selectedCraftable: Zi,
        dispatchSelectedCraftable: Xi,
        creativeScrollDiv: Qi,
        creativeSearchVal: zi,
        setCreativeSearchVal: Yi,
        creativeCategory: di,
        setCreativeCategory: si,
        onCraft: Oi
      } = ii;
      const {
        userContext: Ti
      } = (0, aR.d)(), {
        t: qi
      } = (0, ti.H)(), gi = (0, Ji.i)("inventory", (ii => ii.chest)), ri = (0, Ji.i)("inventory", (ii => ii.player.length)), ki = (0, Ji.i)("inventory", (ii => ii.creative));
      if (0 === ri) return null;
      let ji, ni;
      const Vi = ii => {
          const ui = ri + ii;
          return (0, Si.jsx)(Uu, {
            idx: ui,
            draggedInfo: mi,
            specialItemInfo: Wi.current,
            setHovered: Gi(ui),
            pointerDown: Ii(ui),
            pointerUp: vi(ui)
          }, ui)
        },
        Hi = gi ? (0, dv.e)(gi.type) : null;
      if (Hi) ji = li()("InvenLeftSideChestCustom", Hi.className), ni = (0, Si.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: Hi.render({
          Ue: gi.pos,
          renderSlot: Vi
        })
      });
      else if (gi) {
        const ii = gi.pos,
          ui = "Iron" === gi.type || "Moonstone" === gi.type ? gi.type : "Standard";
        ji = `InvenLeftSideChest${ui}`;
        const Ui = sv(gi.numSlots);
        ni = (0, Si.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [qv(gi, Ti.whamm) && (0, Si.jsx)(Tv, {
            Ue: ii,
            initialPasskey: gi.ironChest.iI
          }), Ui && (0, Si.jsx)(tv, {
            numSlots: gi.numSlots,
            renderSlot: Vi
          }), !Ui && (0, Si.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Si.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: qi("Moonstone" === ui ? "item:moonstoneChest" : "Iron" === ui ? "item:ironChest" : "item:chest")
            }), (0, Si.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(gi.numSlots).fill(0).map(((ii, ui) => Vi(ui)))
            })]
          })]
        })
      } else if (!ki || ui && Ui)
        if (Ui && "Enchanting Table" === ui) ji = `InvenLeftSide${(null!==Di&&void 0!==Di?Di:"").replace(/ /gi,"")}`, ni = (0, Si.jsx)(kI, {
          specialItemInfo: Wi.current,
          setHovered: Gi,
          pointerDown: Ii(wi),
          pointerUp: vi(wi),
          enchantingTablePosition: Pi,
          enchantingTableBlockName: Di
        });
        else if (Ui && "Salvaging Table" === ui) ji = "InvenLeftSideSalvagingTable", ni = (0, Si.jsx)(nI, {
        specialItemInfo: Wi.current,
        setSpecialItemInfo: ii => {
          Wi.current = ii
        },
        setHovered: Gi,
        pointerDown: Ii(wi),
        pointerUp: vi(wi)
      });
      else {
        if (!Ui) return null;
        ji = `InvenLeftSide${(null!==ui&&void 0!==ui?ui:"HandCrafting").replace(/ /gi,"")}`, ni = (0, Si.jsx)(ev, {
          show: ei,
          onCraft: Oi,
          craftingStation: ui,
          selectedCraftable: Zi,
          dispatchSelectedCraftable: Xi,
          setHovered: Gi()
        })
      } else ji = "InvenLeftSideCreative", ni = Ri ? (0, Si.jsx)(Qv, {
        creativeScrollDiv: Qi,
        playerInvenNumSlots: ri,
        getSetHoveringForIdx: Gi,
        getPointerDownForIdx: Ii,
        getPointerUpForIdx: vi,
        creativeSearchVal: zi,
        setCreativeSearchVal: Yi,
        creativeCategory: di,
        setCreativeCategory: si,
        show: ei
      }) : null;
      const Ei = !!gi || Ui && !!ui;
      return (0, Si.jsx)(qR.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${ji}`,
        "data-pad-inventory-start": Ei ? "" : void 0,
        children: ni
      })
    }
    var gv = Ui(442),
      rv = Ui(24593),
      kv = Ui(24599),
      jv = Ui(24601);
    const nv = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Ui(24604)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: kv
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: jv
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Ui(24612)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: rv
      }
    };

    function Vv(ii) {
      const {
        sprite: ui,
        image: Ui
      } = nv[ii];
      return pG(ui, JG.f.ITEM, Ui)
    }

    function Hv(ii) {
      let {
        draggedInfo: ui,
        specialItemInfo: Ui,
        craftFlyAnims: ei,
        getSetHovering: Ri,
        getPointerDownForIdx: Wi,
        getPointerUpForIdx: mi,
        variation: li,
        canCraft: Gi,
        isNewSlot: Ii
      } = ii;
      const vi = (0, Ji.i)("inventory", (ii => ii.player.length));
      return 0 === vi ? null : (0, Si.jsxs)(qR.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Si.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(gv.b.length).fill(0).map(((ii, Pi) => {
            const Di = vi - gv.b.length + Pi;
            return (0, Si.jsx)(Uu, {
              idx: Di,
              draggedInfo: ui,
              specialItemInfo: Ui,
              craftFlyHoldbackInfo: Iu(ei, Di),
              setHovered: Ri(Di),
              pointerDown: Wi(Di),
              pointerUp: mi(Di),
              defaultIconB64: Vv(gv.b[Pi]),
              variation: Gi ? li : void 0,
              showNewDot: Ii(Di)
            }, Di)
          }))
        }), (0, Si.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(vi - 10 - gv.b.length).fill(0).map(((ii, Pi) => {
            const Di = vi - gv.b.length - Pi - 1;
            return (0, Si.jsx)(Uu, {
              idx: Di,
              draggedInfo: ui,
              specialItemInfo: Ui,
              craftFlyHoldbackInfo: Iu(ei, Di),
              setHovered: Ri(Di),
              pointerDown: Wi(Di),
              pointerUp: mi(Di),
              variation: Gi ? li : void 0,
              showNewDot: Ii(Di)
            }, Di)
          }))
        })]
      })
    }
    var Ev = Ui(6083);
    const fv = {};

    function Nv(ii, ui) {
      var Ui, ei, Ri, Wi, mi, li, Gi, Ii;
      return ii.name === ui.name && ((null === (Ui = ii.attributes) || void 0 === Ui || null === (ei = Ui.customAttributes) || void 0 === ei ? void 0 : ei.stackKey) === (null === (Ri = ui.attributes) || void 0 === Ri || null === (Wi = Ri.customAttributes) || void 0 === Wi ? void 0 : Wi.stackKey) && (!0 !== (null === (mi = ii.attributes) || void 0 === mi || null === (li = mi.customAttributes) || void 0 === li ? void 0 : li.unstackable) && !0 !== (null === (Gi = ui.attributes) || void 0 === Gi || null === (Ii = Gi.customAttributes) || void 0 === Ii ? void 0 : Ii.unstackable)))
    }

    function yv(ii) {
      const {
        e: ui,
        idx: Ui
      } = ii, ei = (0, Bi.h)(ii.readInventory(), Ui), Ri = (0, Bi.m)(ui); - 1 === Ui ? function(ii, ui) {
        const {
          draggedInfoRef: Ui,
          removeItem: ei,
          removeDraggedInfoRef: Ri,
          close: Wi
        } = ii;
        if (Ui.current) {
          const ii = ui && Ui.current.amount || 1;
          ei(Ui.current.idx, ii, !0) && (Ui.current.amount -= ii, Ui.current.amount <= 0 && Ri())
        } else ui && Wi()
      }(ii, Ri) : Ui === wi ? function(ii, ui) {
        const {
          e: Ui,
          draggedInfoRef: ei,
          specialItemRef: Ri,
          moveAmtIntoSlot: Wi,
          removeDraggedInfoRef: mi
        } = ii;
        if ((0, Bi.z)(Ui) && Ri.current) Ri.current = null;
        else if (ei.current && Ri.current && (ei.current.idx === Ri.current.idx || Nv(ei.current, Ri.current)) && ei.current.amount > 0 && Ri.current.amount > 0 && Ri.current.amount < sI.e.maxItemStackSize)
          if (ei.current.idx === Ri.current.idx) {
            if (ui) {
              const ii = Math.min(ei.current.amount, sI.e.maxItemStackSize - Ri.current.amount);
              Ri.current.amount += ii, ei.current.amount -= ii
            } else ei.current.amount--, Ri.current.amount++;
            ei.current.amount <= 0 && mi()
          } else if (ui) {
          const ii = Math.min(ei.current.amount, sI.e.maxItemStackSize - Ri.current.amount);
          Wi(Ri.current.idx, ii) && (Ri.current.amount += ii)
        } else {
          Wi(Ri.current.idx, 1) && Ri.current.amount++
        } else if (ei.current && !Ri.current && !ui && ei.current.amount > 0) ei.current.amount--, Ri.current = {
          idx: ei.current.idx,
          name: ei.current.name,
          attributes: ei.current.attributes,
          amount: 1
        }, ei.current.amount <= 0 && mi();
        else {
          const ii = ei.current;
          ei.current = Ri.current, Ri.current = ii
        }
      }(ii, Ri) : (0, Bi.z)(ui) ? function(ii, ui) {
        var Ui, ei;
        const {
          idx: Ri,
          draggedInfoRef: Wi,
          specialItemRef: mi,
          canCraft: li,
          variation: Gi,
          swapSlots: Ii,
          moveIntoSlots: vi
        } = ii;
        if (!ui) return;
        let Si = ui.amount;
        Ri === (null === (Ui = Wi.current) || void 0 === Ui ? void 0 : Ui.idx) && (Si = Wi.current.amount <= 0 ? 0 : ui.amount - Wi.current.amount);
        Ri === (null === (ei = mi.current) || void 0 === ei ? void 0 : ei.idx) && (Si = mi.current.amount <= 0 ? 0 : ui.amount - mi.current.amount);
        if (0 === Si) return;
        const Pi = ii.readInventory(),
          Di = Pi.player.length,
          Zi = Pi.chest,
          Xi = Di - gv.b.length,
          Qi = () => {
            if (!(0, Li.l)()) return void vi(10, Xi, Ri, Si);
            const ii = ii => {
              const Ui = (0, Bi.h)(Pi, ii);
              return Ui ? {
                amount: Ui.amount,
                stacksWithMoved: Nv(Ui, ui)
              } : null
            };
            for (const ui of ((ii, ui, Ui, ei, Ri) => {
                const Wi = [];
                let mi = ei;
                if (null !== ei) {
                  let li = 0;
                  for (let ei = ui; ei < Ui; ei++) {
                    const ui = ii(ei);
                    null !== ui && void 0 !== ui && ui.stacksWithMoved && null !== ui.amount && ui.amount > 0 && (li += Math.max(0, Ri - ui.amount))
                  }
                  const Gi = Math.min(ei, li);
                  if (Gi > 0 && (Wi.push({
                      start: ui,
                      end: Ui,
                      amount: Gi
                    }), mi = ei - Gi), mi <= 0) return Wi
                }
                for (let li = Ui - 1; li >= ui; li--)
                  if (null === ii(li)) {
                    Wi.push({
                      start: li,
                      end: li + 1,
                      amount: mi
                    });
                    break
                  } return Wi
              })(ii, 10, Xi, Si, sI.e.maxItemStackSize)) vi(ui.start, ui.end, Ri, ui.amount)
          };
        if (!li || "Enchanting Table" !== Gi && "Salvaging Table" !== Gi) {
          const Ui = (0, Ai.xb)(ui.name),
            ei = Ui ? (0, Ai.vb)(Ui) : null;
          if (!gv.b.includes(Ui) || Ri !== ei && (0, Bi.l)(Pi, ii.itemInfo, ei, Ri))
            if (Zi) {
              const [ii, ui] = (0, Bi.v)(Pi, Ri);
              vi(ii, ui, Ri, Si)
            } else Pi.creative ? Ri < 10 ? Qi() : Ri < Di ? vi(0, 10, Ri, Si) : vi(0, Di - gv.b.length, Ri, null !== ui.amount ? sI.e.maxItemStackSize : null) : Ri < 10 ? Qi() : vi(0, 10, Ri, Si);
          else Ri < Di - gv.b.length || Ri >= Di ? !Ii(ei, Ri) && (0, Bi.j)(Pi, Ri) && vi(0, Xi, Ri, Si) : (vi(0, Di - gv.b.length, ei, Si), DI.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else mi.current = {
          idx: Ri,
          name: ui.name,
          attributes: ui.attributes,
          amount: null !== ui.amount ? Si : 0
        }
      }(ii, ei) : ii.draggedInfoRef.current ? function(ii, ui, Ui, ei) {
        const {
          draggedInfoRef: Ri,
          specialItemRef: Wi,
          moveAmtIntoSlot: mi,
          swapSlots: li,
          removeItem: Gi,
          removeDraggedInfoRef: Ii
        } = ii, vi = ii.readInventory(), Si = Ri.current.idx;
        if (Ui && (ui === Si || Nv(Ri.current, Ui)) && Ri.current.amount > 0 && (0, Bi.b)(Ui) > 0 && (Ui.amount < sI.e.maxItemStackSize || ui === Si)) ei ? Ui.amount + Ri.current.amount <= sI.e.maxItemStackSize || ui === Si ? mi(ui, Ri.current.amount) : mi(ui, sI.e.maxItemStackSize - Ui.amount) : mi(ui, 1);
        else if (Ri.current.amount > 0 && !Ui) mi(ui, ei ? Ri.current.amount : 1);
        else if (ei || Ui || 0 === Ri.current.amount)
          if ((0, Bi.j)(vi, ui)) {
            const ii = 0 === Ri.current.amount ? 1 : Ri.current.amount;
            Gi(Ri.current.idx, ii, !1) && Ii()
          } else {
            var Pi;
            const Ui = (null === (Pi = Wi.current) || void 0 === Pi ? void 0 : Pi.idx) === ui;
            if (li(ui, Ri.current.idx)) {
              const ei = ii.readInventory(),
                mi = (0, Bi.h)(ei, Si),
                li = (0, Bi.j)(ei, Ri.current.idx);
              if (mi && Ri.current.idx !== ui && !li) {
                let ii = (0, Bi.b)(mi);
                Ui && (ii -= Wi.current.amount), Ri.current = Ui && 0 === ii ? null : {
                  idx: Ri.current.idx,
                  name: mi.name,
                  attributes: mi.attributes,
                  amount: ii
                }
              } else Ii()
            }
          }
        else mi(ui, 1)
      }(ii, Ui, ei, Ri) : function(ii, ui, Ui, ei) {
        var Ri;
        const {
          draggedInfoRef: Wi,
          specialItemRef: mi
        } = ii;
        if (!Ui) return;
        let li = (0, Bi.b)(Ui);
        const Gi = (null === (Ri = mi.current) || void 0 === Ri ? void 0 : Ri.idx) === ui;
        Gi && (li -= mi.current.amount);
        ei || (li = Math.ceil(li / 2));
        Wi.current = Gi && 0 === li ? null : {
          idx: ui,
          name: Ui.name,
          attributes: Ui.attributes,
          amount: li
        }
      }(ii, Ui, ei, Ri)
    }

    function Kv(ii, ui, Ui) {
      return Math.round((ui + ii) * Ui) / Ui - ui
    }
    const cv = new WeakMap;

    function ov(ii) {
      const ui = window.devicePixelRatio || 1,
        Ui = cv.get(ii);
      if (Ui && Ui.pixelRatio === ui && Ui.width === window.innerWidth && Ui.height === window.innerHeight) return Ui;
      let ei = 0,
        Ri = 0;
      const Wi = ii.offsetParent;
      if (Wi) {
        const ii = Wi.getBoundingClientRect();
        ei = ii.left + Wi.clientLeft, Ri = ii.top + Wi.clientTop
      }
      const mi = {
        left: ei,
        top: Ri,
        pixelRatio: ui,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Qu.U)(document)
      };
      return cv.set(ii, mi), mi
    }

    function Fv(ii, ui, Ui) {
      const {
        left: ei,
        top: Ri,
        pixelRatio: Wi
      } = ov(ii);
      return `translate(${Kv(ui,ei,Wi)}px, ${Kv(Ui,Ri,Wi)}px)`
    }

    function xv(ii) {
      const {
        halfRem: ui
      } = ov(ii);
      return Fv(ii, ui, ui)
    }

    function av(ii, ui) {
      return !!ui && ui.name === ii.name
    }

    function Av(ii) {
      return (0, Wi.useMemo)((() => {
        const ui = new Map;
        return function() {
          let Ui = ui.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Ui && (Ui = ii(...arguments), ui.set(arguments.length <= 0 ? void 0 : arguments[0], Ui)), Ui
        }
      }), [ii])
    }
    var Mv = Ui(8104);

    function bv(ii, ui, Ui) {
      let ei = 0,
        Ri = null;
      const Wi = () => {
        const Ui = ii.slice(ei, ei + 12);
        return ei += Ui.length, ui(Ui) && ei < ii.length
      };
      if (!Wi()) return null;
      const mi = () => {
        Ri = function(ii) {
          let ui = !1;
          const Ui = (0, Mv.C)((() => {
            Ui(), queueMicrotask((() => {
              ui || ii()
            }))
          }));
          return () => {
            ui = !0, Ui()
          }
        }((() => {
          Ri = null;
          let ii = !1;
          try {
            ii = Wi()
          } finally {
            ii ? mi() : Ui()
          }
        }))
      };
      return mi(), {
        cancel: () => {
          var ii;
          null === (ii = Ri) || void 0 === ii || ii(), Ri = null
        }
      }
    }

    function Jv(ii, ui) {
      return Math.hypot(ii.x - ui.x, ii.y - ui.y) <= 24
    }

    function wv(ii, ui) {
      const Ui = ii.player.length;
      return !(ui < 0) && (ui < Ui ? ui < Ui - gv.b.length : !!ii.chest && ui < Ui + ii.chest.numSlots)
    }

    function Bv(ii, ui, Ui) {
      var ei, Ri;
      const Wi = (0, Bi.h)(ii, ui.idx);
      if (!Wi || null === Wi.amount || ui.amount <= 0 || !wv(ii, ui.idx)) return null;
      const mi = ii.player.length,
        li = !!(0, dv.e)(null !== (ei = null === (Ri = ii.chest) || void 0 === Ri ? void 0 : Ri.type) && void 0 !== ei ? ei : null);
      if (ui.idx >= mi && li) return null;
      let Gi = sI.e.maxItemStackSize - Wi.amount;
      const Ii = function(ii) {
          var ui, Ui;
          const ei = [],
            Ri = ii.player.length + (null !== (ui = null === (Ui = ii.chest) || void 0 === Ui ? void 0 : Ui.numSlots) && void 0 !== ui ? ui : 0);
          for (let Wi = 0; Wi < Ri; Wi++) wv(ii, Wi) && ei.push(Wi);
          return ei
        }(ii).flatMap((ei => {
          const Ri = (0, Bi.h)(ii, ei),
            Gi = ei >= mi;
          return ei !== ui.idx && ei !== (null === Ui || void 0 === Ui ? void 0 : Ui.idx) && !(li && Gi) && !!Ri && null !== Ri.amount && Ri.amount > 0 && Nv(Ri, Wi) ? [{
            idx: ei,
            amount: Ri.amount
          }] : []
        })),
        vi = ii => ii >= sI.e.maxItemStackSize ? 1 : 0;
      Ii.sort(((ii, ui) => vi(ii.amount) - vi(ui.amount)));
      const Si = [];
      for (const Di of Ii) {
        if (Gi <= 0) break;
        const ii = Math.min(Di.amount, Gi);
        Si.push({
          from: Di.idx,
          amount: ii
        }), Gi -= ii
      }
      if (0 === Si.length) return null;
      const Pi = (null === Ui || void 0 === Ui ? void 0 : Ui.idx) === ui.idx ? Ui.amount : 0;
      return {
        moves: Si,
        heldBase: Wi.amount - Pi
      }
    }

    function pv(ii, ui, Ui, ei) {
      if (ui.amount <= 0 || Ui === (null === ei || void 0 === ei ? void 0 : ei.idx) || !wv(ii, Ui) || (0, Bi.j)(ii, ui.idx)) return null;
      const Ri = (0, Bi.h)(ii, Ui);
      var Wi;
      if (Ui === ui.idx) return sI.e.maxItemStackSize - (Ri ? (null !== (Wi = Ri.amount) && void 0 !== Wi ? Wi : 0) - ui.amount : 0);
      if (!Ri) return sI.e.maxItemStackSize;
      if (null === Ri.amount || !Nv(Ri, ui)) return null;
      const mi = sI.e.maxItemStackSize - Ri.amount;
      return mi > 0 ? mi : null
    }
    const Lv = "data-spread-amount";

    function Cv() {
      return Zi.gameBridge.latest("inventory")
    }
    const iS = new WeakSet;

    function uS(ii, ui, Ui) {
      if (!av(ii, ui)) return null;
      const ei = ui.amount - ((null === Ui || void 0 === Ui ? void 0 : Ui.idx) === ii.idx ? Ui.amount : 0);
      return function(ii) {
        return iS.has(ii)
      }(ii) && ei < ii.amount ? ei > 0 ? ei : null : ui.amount < ii.amount ? null : ii.amount
    }

    function US(ii) {
      return "mouse" === ii.pointerType && void 0 !== ii.pointerId && !(0, Bi.z)(ii)
    }

    function eS(ii) {
      return document.querySelectorAll(`[data-inven-idx="${ii}"]`)
    }

    function RS(ii) {
      for (const ui of ii) eS(ui).forEach((ii => {
        ii.removeAttribute(Lv)
      }))
    }

    function WS(ii) {
      const {
        show: ui
      } = ii, Ui = (0, Wi.useRef)(ii);
      Ui.current = ii;
      const ei = (0, Wi.useRef)(null),
        Ri = (0, Wi.useRef)(null),
        mi = (0, Wi.useRef)(null),
        li = (0, Wi.useRef)(function() {
          let ii = null;
          return {
            NS: ui => {
              ii = {
                ...ui,
                lifted: !1
              }
            },
            lift: (ui, Ui, ei, Ri) => {
              var Wi;
              (null === (Wi = ii) || void 0 === Wi ? void 0 : Wi.pointerId) === ui && (Ri === ii.idx && Jv(ii, {
                x: Ui,
                y: ei
              }) ? ii.lifted = !0 : ii = null)
            },
            take: ui => {
              const Ui = ii;
              if (ii = null, null === Ui || void 0 === Ui || !Ui.lifted || Ui.idx !== ui.idx) return !1;
              const ei = ui.timeStamp - Ui.timeStamp;
              return ei >= 0 && ei <= 400 && Jv(Ui, ui)
            },
            forget: () => {
              ii = null
            }
          }
        }()),
        Gi = (0, Wi.useRef)([]),
        Ii = (0, Wi.useRef)(null),
        vi = (0, Wi.useRef)(null),
        Si = (ii, ui) => function(ii, ui, Ui, ei, Ri) {
          if (0 === Ui.length) return [];
          const Wi = "even" === ei ? Math.floor(ui.amount / Ui.length) : 1;
          return Ui.map((Ui => {
            var ei;
            return {
              idx: Ui,
              amount: Math.min(Wi, null !== (ei = pv(ii, ui, Ui, Ri)) && void 0 !== ei ? ei : 0)
            }
          })).filter((ii => ii.amount > 0))
        }(Cv(), ui, ii.slots, ii.mode, Ui.current.specialItemRef.current),
        Pi = (0, Wi.useCallback)((() => {
          var ii;
          const ui = Ri.current;
          return Ri.current = null, null === (ii = mi.current) || void 0 === ii || ii.remove(), mi.current = null, RS(Gi.current), Gi.current = [], ui
        }), []),
        Di = () => {
          vi.current = null
        },
        Xi = (0, Wi.useCallback)((() => {
          var ii;
          null === (ii = vi.current) || void 0 === ii || ii.cancel(), vi.current = null
        }), []),
        Qi = ii => {
          const ui = Pi();
          null !== ui && void 0 !== ui && ui.touch && (Ii.current = ui.pointerId);
          const {
            draggedInfoRef: ei,
            click: Ri,
            itemsMoveable: Wi,
            moveAmtIntoSlot: mi,
            rerender: li
          } = Ui.current, Gi = ei.current;
          if (!ui || !Gi || !Wi) return;
          const Zi = ii ? Math.hypot(ii.clientX - ui.press.clientX, ii.clientY - ui.press.clientY) : 1 / 0,
            Xi = ii && ii.timeStamp - ui.press.timeStamp <= 300 && Zi <= 8;
          if (ui.Gv && Xi && Yi(ui.slots[0])) return;
          if (1 === ui.slots.length) return void Ri(ui.press, ui.slots[0]);
          const Qi = Si(ui, Gi).sort(((ii, ui) => Number(ii.idx === Gi.idx) - Number(ui.idx === Gi.idx)));
          vi.current = bv(Qi, (ii => {
            if (ei.current !== Gi || !Ui.current.itemsMoveable) return !1;
            for (const ui of ii) ei.current && mi(ui.idx, ui.amount);
            return li(), ei.current === Gi
          }), Di)
        },
        zi = ii => {
          Ri.current = ii;
          const ui = ii => {
              var ui;
              const ei = Ri.current;
              if (!ei || ii.pointerId !== ei.pointerId || (0, yI.n)(ii)) return;
              if (0 === (ii.buttons & (0 === ei.button ? 1 : 2))) return void Qi(ii);
              const {
                draggedInfoRef: Wi,
                specialItemRef: mi
              } = Ui.current, li = Wi.current, Ii = null === (ui = document.elementFromPoint(ii.clientX, ii.clientY)) || void 0 === ui ? void 0 : ui.closest("[data-inven-idx]"), vi = Ii ? parseInt(Ii.getAttribute("data-inven-idx")) : NaN;
              li && !Number.isNaN(vi) && function(ii, ui, Ui, ei, Ri) {
                return !Ui.includes(ei) && Ui.length < ui.amount && null !== pv(ii, ui, ei, Ri)
              }(Cv(), li, ei.slots, vi, mi.current) && (ei.slots.push(vi), (ii => {
                RS(Gi.current);
                const ui = Ui.current.draggedInfoRef.current,
                  ei = ui && ii.slots.length >= 2 ? Si(ii, ui) : [];
                for (const Ui of ei) eS(Ui.idx).forEach((ii => {
                  ii.setAttribute(Lv, String(Ui.amount))
                }));
                Gi.current = ei.map((ii => ii.idx))
              })(ei))
            },
            ei = ii => {
              const ui = Ri.current;
              ii.pointerId === (null === ui || void 0 === ui ? void 0 : ui.pointerId) && (ui.touch && "pointercancel" === ii.type ? Pi() : Qi(ii))
            },
            Wi = () => {
              var ii;
              if (null !== (ii = Ri.current) && void 0 !== ii && ii.touch) return Ii.current = Ri.current.pointerId, void Pi();
              Qi()
            },
            li = ii => {
              ii.preventDefault()
            };
          document.addEventListener("pointermove", ui, !0), document.addEventListener("pointerup", ei, !0), document.addEventListener("pointercancel", ei, !0), document.addEventListener("dragstart", li, !0), window.addEventListener("blur", Wi), mi.current = {
            remove: () => {
              document.removeEventListener("pointermove", ui, !0), document.removeEventListener("pointerup", ei, !0), document.removeEventListener("pointercancel", ei, !0), document.removeEventListener("dragstart", li, !0), window.removeEventListener("blur", Wi)
            }
          }
        },
        Yi = ii => {
          var ui, ei;
          const {
            draggedInfoRef: Ri,
            specialItemRef: Wi,
            rerender: mi
          } = Ui.current, li = Ri.current;
          if (!li || li.idx !== ii) return !1;
          const Gi = Bv(Cv(), li, Wi.current);
          if (!Gi) return !1;
          let Ii = 0;
          const Si = (null !== (ui = null === (ei = (0, Bi.h)(Cv(), ii)) || void 0 === ei ? void 0 : ei.amount) && void 0 !== ui ? ui : 0) - Gi.heldBase;
          return vi.current = bv(Gi.moves, (ui => {
            if (Ri.current !== li || !Ui.current.itemsMoveable) return !1;
            const ei = Ii;
            for (const Ui of ui) Wi = ii, vi = Ui.from, Pi = Ui.amount, Zi.gameBridge.send("moveInventoryItem", {
              from: vi,
              to: Wi,
              amount: Pi
            }) && (Ii += Ui.amount);
            var Wi, vi, Pi, Di, Xi;
            Ii > ei && (li.amount = (null !== (Di = null === (Xi = (0, Bi.h)(Cv(), ii)) || void 0 === Xi ? void 0 : Xi.amount) && void 0 !== Di ? Di : Gi.heldBase + Ii) - Si, iS.add(li), mi());
            return Ii > ei
          }), Di), Ii > 0
        },
        di = (ii, ui) => !!Yi(ui) && (Ii.current = ii.pointerId, !0),
        si = (ii, ui) => {
          var Wi;
          const {
            draggedInfoRef: mi,
            specialItemRef: Gi,
            click: Si
          } = Ui.current, Pi = function(ii) {
            return (0, Bi.n)(ii) && void 0 !== ii.pointerId && !(0, Bi.z)(ii)
          }(ii);
          if (Ii.current = null, vi.current && (US(ii) || Pi)) return void(Pi && (Ii.current = ii.pointerId));
          if (!US(ii) && !Pi || ui < 0 || Ri.current) return ei.current = null, li.current.forget(), void Si(ii, ui);
          const Di = ei.current;
          ei.current = null;
          const Zi = Pi && 0 === ii.button ? {
              pointerId: ii.pointerId,
              idx: ui,
              x: ii.clientX,
              y: ii.clientY,
              timeStamp: ii.timeStamp
            } : null,
            Xi = null !== Zi && li.current.take(Zi);
          Zi || li.current.forget();
          const Qi = !Pi && 0 === ii.button && (null === Di || void 0 === Di ? void 0 : Di.idx) === ui && ii.timeStamp - Di.timeStamp <= 300,
            si = mi.current;
          if (Xi && (null === si || void 0 === si ? void 0 : si.idx) === ui && di(ii, ui)) return;
          if (si && (Pi ? 0 === ii.button : 0 === ii.button || 2 === ii.button) && null !== pv(Cv(), si, ui, Gi.current)) return void zi({
            pointerId: ii.pointerId,
            button: ii.button,
            mode: 0 === ii.button ? "even" : "one",
            slots: [ui],
            press: ii,
            touch: Pi,
            Gv: Qi
          });
          if (Qi && Yi(ui)) return;
          Si(ii, ui);
          const Oi = !si && (null === (Wi = mi.current) || void 0 === Wi ? void 0 : Wi.idx) === ui;
          if (!Pi && Oi && 0 === ii.button && (ei.current = {
              idx: ui,
              timeStamp: ii.timeStamp
            }), Zi && Oi) {
            if (Xi && di(ii, ui)) return;
            li.current.NS(Zi)
          }
        },
        Oi = (0, Wi.useRef)(si);
      Oi.current = si;
      const ti = (0, Wi.useCallback)(((ii, ui) => {
        Oi.current(ii, ui)
      }), []);
      (0, Wi.useEffect)((() => {
        if (!ui) return;
        const ii = li.current,
          Ui = ui => {
            var Ui;
            const ei = null === (Ui = document.elementFromPoint(ui.clientX, ui.clientY)) || void 0 === Ui ? void 0 : Ui.closest("[data-inven-idx]");
            ii.lift(ui.pointerId, ui.clientX, ui.clientY, ei ? parseInt(ei.getAttribute("data-inven-idx")) : NaN)
          },
          ei = () => {
            ii.forget()
          };
        return document.addEventListener("pointerup", Ui, !0), document.addEventListener("pointercancel", ei, !0), () => {
          document.removeEventListener("pointerup", Ui, !0), document.removeEventListener("pointercancel", ei, !0)
        }
      }), [ui]), (0, Wi.useEffect)((() => (ui || (Pi(), Xi(), ei.current = null, li.current.forget()), () => {
        Pi(), Xi()
      })), [ui, Pi, Xi]);
      const Ti = (0, Wi.useCallback)((() => null !== Ri.current || null !== vi.current), []),
        qi = (0, Wi.useCallback)((ii => Ii.current === ii), []);
      return {
        slotPress: ti,
        spreadPending: Ti,
        consumeSpreadRelease: (0, Wi.useCallback)((ii => {
          const ui = Ii.current === ii;
          return ui && (Ii.current = null), ui
        }), []),
        touchPressConsumed: qi
      }
    }

    function mS() {
      return Zi.gameBridge.latest("inventory")
    }

    function lS(ii, ui, Ui) {
      return Zi.gameBridge.send("removeInventoryItem", {
        slot: ii,
        amount: ui,
        drop: Ui
      })
    }

    function GS(ii) {
      return (0, Bi.e)(ii, Zi.gameBridge.latest("itemInfo"), Zi.gameBridge.latest("stationItems").enchantable)
    }

    function IS(ii) {
      let {
        show: ui,
        close: Ui,
        canCraft: ei,
        variation: Ri,
        inventoryItemsMoveable: mi,
        setCraftFlyAnims: li
      } = ii;
      (0, Ji.j)("itemInfo");
      const [Gi, Ii] = (0, Wi.useState)(null), [vi, Si] = (0, Wi.useState)(null), [Pi, Di] = (0, Wi.useState)(!1), Xi = (0, Wi.useRef)(null), Qi = (0, Wi.useRef)(null), zi = (0, Wi.useRef)(null), Yi = (0, Wi.useRef)(null), [di, si] = (0, Wi.useReducer)((ii => ii + 1), 0), Oi = (0, Wi.useCallback)((() => {
        ui && si()
      }), [ui, si]), ti = (0, Wi.useCallback)((() => {
        Qi.current = null, oi.current = null, Oi()
      }), [Oi]), Ti = (0, Wi.useCallback)(((ii, ui) => {
        li((Ui => Ui.map((Ui => "ingredient" === Ui.kind ? Ui : Ui.hG === ii ? {
          ...Ui,
          hG: ui,
          to: (0, Bi.d)(ui)
        } : Ui.hG === ui ? {
          ...Ui,
          hG: ii,
          to: (0, Bi.d)(ii)
        } : Ui))))
      }), [li]), qi = (0, Wi.useCallback)(((ii, ui) => {
        const Ui = ai.current;
        if (Ui.x = ii, Ui.y = ui, Xi.current) !Mi.current.isTouch || Mi.current.itemBeingDragged && !oi.current ? (Xi.current.style.transform = Fv(Xi.current, Ui.x, Ui.y), Di(Mi.current.isTouch && !oi.current)) : (Xi.current.style.transform = xv(Xi.current), Di(!0));
        else if (Yi.current) {
          const Ui = Yi.current;
          let ei = ii + 10,
            Ri = ui + 10;
          const Wi = Ui.offsetWidth,
            mi = Ui.offsetHeight;
          ei + Wi > window.innerWidth && (ei = ii - Wi - 10), Ri + mi > window.innerHeight && (Ri = ui - mi - 10), ei < 0 && (ei = 0), Ri < 0 && (Ri = 0), Yi.current.style.transform = `translate(${ei}px, ${Ri}px)`
        }
      }), []), gi = (0, Wi.useCallback)((ii => (ui, Ui, ei) => {
        if (Ii(ui && void 0 !== ii ? ii : null), ui) {
          if (void 0 === ii && !Ui) return void
          function(ii, ui) {
            const Ui = new Date;
            console.error(`${Ui.getUTCHours()}:${Ui.getUTCMinutes()}:${Ui.getUTCSeconds()}`, ii, ui, null === ui || void 0 === ui ? void 0 : ui.stack), (0, Ev.logError)("warning", `${ii}\n ${ui} "\n" ${null===ui||void 0===ui?void 0:ui.stack}`);
            const ei = ii + ui + (null === ui || void 0 === ui ? void 0 : ui.stack);
            ei in fv || ((0, Ev.logError)("error", `${ii}\n ${ui} "\n" ${null===ui||void 0===ui?void 0:ui.stack}`), fv[ei] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== ii) {
            var Ri;
            const ui = mS();
            let Ui;
            if (Ui = ii === wi ? zi.current ? (0, Bi.h)(ui, zi.current.idx) : null : (0, Bi.h)(ui, ii), !Ui) return void Si(null);
            if ((null === (Ri = zi.current) || void 0 === Ri ? void 0 : Ri.idx) === ii) {
              if (0 === (0, Bi.b)(Ui) - zi.current.amount) return void Si(null)
            }
            Si(GS(Ui))
          } else Si({
            name: Ui.name,
            desc: Ui.desc,
            fontStyle: "normal"
          })
        } else Si(null);
        ei && setTimeout((() => {
          qi(ei.pageX, ei.pageY)
        }), 0)
      }), [qi]), ri = Av(gi), ki = (0, Wi.useCallback)(((ii, ui) => {
        const Ui = Zi.gameBridge.send("moveInventoryItem", {
          from: Qi.current.idx,
          to: ii,
          amount: ui
        });
        return Ui ? (Qi.current.amount -= ui, Qi.current.amount <= 0 && ti()) : console.error("moveInventoryItem failed"), Ui
      }), [ti]), ji = (0, Wi.useCallback)(((ii, ui) => {
        const Ui = zi.current,
          ei = null === Ui || void 0 === Ui ? void 0 : Ui.idx;
        Ui && (Ui.idx = function(ii, ui, Ui) {
          return ii === ui ? Ui : ii === Ui ? ui : ii
        }(ei, ii, ui));
        const Ri = Zi.gameBridge.send("swapInventorySlots", {
          a: ii,
          b: ui
        });
        return Ri ? Ti(ii, ui) : Ui && (Ui.idx = ei), Ri
      }), [Ti]), ni = (0, Wi.useCallback)(((ii, ui, Ui, ei) => {
        const Ri = Zi.gameBridge.send("quickMoveInventoryItem", {
          slot: Ui,
          start: ii,
          end: ui,
          amount: ei
        });
        null !== Ri && Ti(Ui, Ri)
      }), [Ti]), Vi = (0, Wi.useCallback)(((ii, ui) => {
        var Wi;
        ((ii, ui, Ui) => {
          const ei = ii - (Ui - gv.b.length);
          return !(!ui || ei < 0 || ei >= gv.b.length) && (0, Ai.xb)(ui) !== gv.b[ei]
        })(ui, null === (Wi = Qi.current) || void 0 === Wi ? void 0 : Wi.name, mS().player.length) || (yv({
          e: ii,
          idx: ui,
          readInventory: mS,
          itemInfo: Zi.gameBridge.latest("itemInfo"),
          draggedInfoRef: Qi,
          specialItemRef: zi,
          moveAmtIntoSlot: ki,
          swapSlots: ji,
          moveIntoSlots: ni,
          removeItem: lS,
          removeDraggedInfoRef: ti,
          close: Ui,
          canCraft: ei,
          variation: Ri
        }), Oi())
      }), [ei, Ui, ki, ni, ti, ji, Ri, Oi]), Hi = {
        show: ui,
        draggedInfoRef: Qi,
        specialItemRef: zi,
        click: Vi,
        itemsMoveable: mi,
        moveAmtIntoSlot: ki
      }, {
        slotPress: Ei,
        spreadPending: fi,
        consumeSpreadRelease: Ni,
        touchPressConsumed: yi
      } = WS({
        ...Hi,
        rerender: Oi
      }), Ki = (0, Wi.useRef)(0), ci = (0, Wi.useRef)(null), oi = (0, Wi.useRef)(null), Fi = (0, Wi.useRef)(null), xi = (0, Wi.useRef)(new Set), ai = (0, Wi.useRef)({
        x: 0,
        y: 0
      }), Mi = (0, Wi.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), bi = (0, Wi.useCallback)((() => (Fi.current = null, Mi.current.itemBeingDragged = !1, clearTimeout(ci.current), !!oi.current && (oi.current = null, Oi(), !0))), [Oi]);
      (0, Wi.useEffect)((() => {
        bi(), xi.current.clear()
      }), [ui]);
      const Li = ii => void 0 !== ii && (xi.current.has(ii) || null !== Fi.current && ii !== Fi.current),
        Ci = ii => {
          Mi.current.isTouch = (0, Bi.n)(ii)
        },
        iu = Av((0, Wi.useCallback)((ii => ui => {
          const ei = (0, Bi.n)(ui);
          if (ei || qi(ui.pageX, ui.pageY), mi)
            if (Li(ui.pointerId)) void 0 !== ui.pointerId && xi.current.add(ui.pointerId);
            else {
              if (Ci(ui), ei) {
                Ki.current = ui.timeStamp, Mi.current.itemBeingDragged = !0, Fi.current = ui.pointerId;
                const Ui = (0, Bi.h)(mS(), ii);
                if (Ui && Ui.amount && Ui.amount > 0) {
                  const Ui = ui.pageX,
                    ei = ui.pageY,
                    Ri = ai.current.x,
                    Wi = ai.current.y;
                  clearTimeout(ci.current), ci.current = setTimeout((() => {
                    if (Qi.current && Qi.current.idx === ii && (Math.abs(Ui - ai.current.x) < 20 && Math.abs(ei - ai.current.y) < 20 || Ri === ai.current.x && Wi === ai.current.y) && Mi.current.itemBeingDragged && !fi() && !yi(ui.pointerId)) {
                      const ii = mS(),
                        Ui = ii.creative && !ii.chest && Qi.current.idx >= sI.e.numInvenSlots && null !== (0, Bi.h)(ii, Qi.current.idx).amount ? sI.e.maxItemStackSize : Qi.current.amount;
                      oi.current = {
                        initTouchX: ui.pageX,
                        initTouchY: ui.pageY,
                        maxAmount: Ui
                      }, Qi.current.amount = Math.ceil(Qi.current.amount / 2), Xi.current.style.transform = xv(Xi.current), Di(!0), Oi()
                    }
                  }), 500)
                }
              }
              Ei(ui, ii)
            }
          else - 1 === ii && (0, Bi.m)(ui) && Ui()
        }), [qi, Vi, Ei, fi, yi, mi, Ui, Oi])),
        uu = Av((0, Wi.useCallback)((ii => ii => {
          if (Li(ii.pointerId)) return;
          const ui = (0, Bi.n)(ii);
          if (Ci(ii), bi()) return;
          const Ui = ui && Ni(ii.pointerId);
          if (ui && !Ui && mi && Qi.current && ii.timeStamp - Ki.current > 150) {
            const ui = function(ii, ui, Ui) {
              var ei;
              const Ri = ii.elementFromPoint(ui, Ui);
              return null !== Ri && Ri.classList.contains(Rv) ? null !== (ei = ii.elementsFromPoint(ui, Ui).find((ii => !ii.classList.contains(Rv)))) && void 0 !== ei ? ei : null : Ri
            }(document, ii.clientX, ii.clientY);
            if (null !== ui) {
              const Ui = ui.getAttribute("data-inven-idx");
              null !== Ui ? Vi(ii, parseInt(Ui)) : ui.classList.contains("InventoryBackgroundScreen") && Vi(ii, -1)
            }
          }
          qi(ii.pageX, ii.pageY)
        }), [qi, Vi, bi, Ni, mi]));
      (0, Wi.useEffect)((() => {
        let ii;
        const Ui = ["pointerup", "pointercancel"],
          ei = ii => {
            xi.current.has(ii.pointerId) ? setTimeout((() => {
              xi.current.delete(ii.pointerId)
            }), 0) : ii.pointerId === Fi.current && setTimeout((() => {
              Fi.current === ii.pointerId && bi()
            }), 0)
          };
        if (ui) {
          for (const ii of Ui) document.addEventListener(ii, ei, !0);
          if (!Mi.current.isTouch) {
            const ii = ai.current;
            qi(ii.x, ii.y)
          }
          ii = ii => {
            ii.preventDefault(), Li(ii.pointerId) || (Ci(ii), qi(ii.pageX, ii.pageY), oi.current && ii.pointerId === Fi.current && (ii => {
              if (!Qi.current) return oi.current = null, void Oi();
              const {
                initTouchX: ui,
                maxAmount: Ui
              } = oi.current, ei = (ii.pageX - ui) * oi.current.maxAmount / 160, Ri = Math.ceil(Ui / 2) + Math.ceil(ei);
              Qi.current.amount = Math.min(Ui, Math.max(1, Ri)), Oi()
            })(ii))
          }, document.addEventListener("pointermove", ii, !0)
        }
        return () => {
          document.removeEventListener("pointermove", ii, !0);
          for (const ii of Ui) document.removeEventListener(ii, ei, !0)
        }
      }));
      const Uu = (0, Wi.useCallback)((() => {
          const ii = Qi.current;
          if (ii) {
            const ui = uS(ii, (0, Bi.h)(mS(), ii.idx), zi.current);
            null === ui ? ti() : ii.amount = ui
          }
        }), [ti]),
        eu = (0, Wi.useCallback)((() => {
          const ii = Qi.current;
          if (ii) {
            const ui = (0, Bi.h)(mS(), ii.idx);
            av(ii, ui) && (ii.attributes = ui.attributes)
          }
        }), []);
      return {
        draggedDomRef: Xi,
        draggedInfoRef: Qi,
        specialItemRef: zi,
        hoverInfoDomRef: Yi,
        longHoldSplitInfoRef: oi,
        currHoveredIdx: Gi,
        currHoveredDisplayInfo: vi,
        displayDraggedItemName: Pi,
        forceRerenderIfVisible: Oi,
        removeDraggedInfoRef: ti,
        checkDraggedItemConsistencyWithInven: Uu,
        refreshDraggedAttributes: eu,
        swapSlots: ji,
        getPointerDownForIdx: iu,
        getPointerUpForIdx: uu,
        getSetHovering: ri,
        setCurrHoveredDisplayInfo: Si,
        moveFollowerTo: qi
      }
    }
    class vS {
      constructor(ii) {
        this.snapshot = [], this.newSlots = new Set, this.update(ii, !1)
      }
      update(ii, ui) {
        const Ui = ii.map((ii => {
          var ui;
          return ii ? {
            name: ii.name,
            amount: null !== (ui = ii.amount) && void 0 !== ui ? ui : 1
          } : null
        }));
        Ui.forEach(((ii, Ui) => {
          const ei = this.snapshot[Ui],
            Ri = (null === ii || void 0 === ii ? void 0 : ii.name) !== (null === ei || void 0 === ei ? void 0 : ei.name);
          (!ii || Ri || ii.amount < ei.amount) && this.newSlots.delete(Ui), ui && ii && (Ri || ii.amount > ei.amount) && this.newSlots.add(Ui)
        })), this.snapshot = Ui
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(ii) {
        return this.newSlots.has(ii)
      }
    }
    const SS = (ii, ui, Ui) => ({
        button: ui,
        shiftKey: Ui,
        pageX: ii.clientX,
        pageY: ii.clientY,
        clientX: ii.clientX,
        clientY: ii.clientY,
        pointerType: "mouse"
      }),
      PS = ii => {
        const ui = (0, Wi.useRef)(ii);
        ui.current = ii, (0, Wi.useEffect)((() => {
          if (!ii.show) return;
          const Ui = (ii, Ui, ei, Ri) => {
              const {
                getPointerDownForIdx: Wi,
                getPointerUpForIdx: mi
              } = ui.current;
              Wi(ii)(SS(Ui, ei, Ri)), mi(ii)(SS(Ui, ei, Ri))
            },
            ei = {
              primary: (ii, ui) => {
                Ui(ii, ui, 0, !1)
              },
              secondary: (ii, ui) => {
                Ui(ii, ui, 2, !1)
              },
              quickMove: (ii, ui) => {
                Ui(ii, ui, 0, !0)
              },
              dropHeld: (ii, Ui) => {
                ui.current.getPointerDownForIdx(-1)(SS(Ui, ii ? 0 : 2, !1))
              },
              dropSlot: (ii, Ui) => {
                ui.current.dropFromIdx(ii, Ui)
              },
              swapWithHotbar: (ii, Ui) => {
                ui.current.swapWithHotbar(ii, Ui)
              },
              cancel: () => {
                ui.current.removeDraggedInfoRef()
              },
              isHolding: () => !!ui.current.draggedInfoRef.current,
              hasItemAt: ii => {
                const {
                  draggedInfoRef: Ui,
                  specialItemRef: ei
                } = ui.current;
                if (ii === wi) return !!ei.current;
                const Ri = (0, Bi.h)(Zi.gameBridge.latest("inventory"), ii);
                return !!Ri && ((ii, ui, Ui) => iu(ui, Ui.map((ui => Ci(ui, ii)))))(ii, (0, Bi.b)(Ri), [Ui.current, ei.current]).shown
              },
              hover: (ii, Ui) => {
                const {
                  moveFollowerTo: ei,
                  getSetHovering: Ri
                } = ui.current;
                ei(Ui.clientX, Ui.clientY), Ri(null !== ii && void 0 !== ii ? ii : void 0)(null !== ii, void 0, {
                  pageX: Ui.clientX,
                  pageY: Ui.clientY
                })
              },
              moveTo: ii => {
                ui.current.moveFollowerTo(ii.clientX, ii.clientY)
              },
              close: () => {
                ui.current.close()
              }
            };
          return (0, vI.i)(ei)
        }), [ii.show])
      };

    function DS(ii, ui) {
      return !!ii.chest && !!(0, Bi.h)(ii, ui) && wv(ii, ui)
    }

    function ZS(ii, ui, Ui) {
      const ei = ii.chest,
        Ri = (0, Bi.h)(ii, ui);
      if (!ei || !Ri || !DS(ii, ui)) return null;
      if (Ui) {
        const [Ui, ei] = (0, Bi.v)(ii, ui);
        return {
          kind: "push",
          slot: ui,
          start: Ui,
          end: ei,
          amount: null === Ri.amount ? null : 1
        }
      }
      if (null === Ri.amount || Ri.amount >= sI.e.maxItemStackSize || (0, dv.e)(ei.type)) return null;
      const Wi = ii.player.length,
        mi = ui < Wi ? (li = Wi, (sv(Gi = ei.numSlots) ? Ov(Gi) : Array.from({
          length: Gi
        }, ((ii, ui) => ui))).reverse().map((ii => li + ii))) : function(ii) {
          const ui = ii - gv.b.length,
            Ui = [];
          for (let ei = 9; ei >= 0; ei--) Ui.push(ei);
          for (let ei = 10; ei < ui; ei++) Ui.push(ei);
          return Ui
        }(Wi);
      var li, Gi;
      const Ii = mi.find((ui => {
        const Ui = (0, Bi.h)(ii, ui);
        return null !== Ui && null !== Ui.amount && Ui.amount > 0 && Nv(Ui, Ri)
      }));
      return void 0 === Ii ? null : {
        kind: "pull",
        from: Ii,
        to: ui
      }
    }
    class XS {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(ii, ui, Ui, ei) {
        if (0 === ii) return 0;
        const Ri = ii > 0 ? 1 : -1;
        let Wi = null;
        const mi = Math.abs(ii) >= 1;
        return 1 === ui && mi ? (this.notchLines = Math.min(this.notchLines, Math.abs(ii)), Wi = Math.abs(ii) / this.notchLines) : 0 !== ui && 1 !== ui && mi ? Wi = Math.abs(ii) : 0 === ui && Ui && Ui % 120 === 0 && Ui !== -3 * ii && (Wi = Math.abs(Ui) / 120), null !== Wi ? Ri * Math.min(10, Math.max(1, Math.round(Wi))) : ei - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = ei, Ri)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function QS(ii) {
      return "push" === ii.kind ? null !== Zi.gameBridge.send("quickMoveInventoryItem", {
        slot: ii.slot,
        start: ii.start,
        end: ii.end,
        amount: ii.amount
      }) : Zi.gameBridge.send("moveInventoryItem", {
        from: ii.from,
        to: ii.to,
        amount: 1
      })
    }

    function zS(ii) {
      let {
        show: ui,
        itemsMoveable: Ui,
        draggedInfoRef: ei,
        specialItemRef: Ri
      } = ii;
      const mi = (0, Wi.useRef)(null);
      (0, Wi.useEffect)((() => {
        if (!ui || !Ui) return;
        mi.current ??= new XS;
        const ii = mi.current,
          Wi = ui => {
            if (ui.shiftKey || ui.ctrlKey || ui.altKey || ui.metaKey || (0, yI.n)(ui)) return;
            const Ui = function(ii) {
              const ui = ii instanceof Element ? ii.closest("[data-inven-idx]") : null;
              return ui ? Number(ui.getAttribute("data-inven-idx")) : null
            }(ui.target);
            if (null === Ui || !DS(Zi.gameBridge.latest("inventory"), Ui) || ei.current || Ri.current) return void ii.reset();
            const Wi = ui.deltaMode;
            if (0 === ui.deltaY) return;
            ui.preventDefault();
            const mi = ui.wheelDeltaY,
              li = ii.take(ui.deltaY, Wi, mi, ui.timeStamp);
            for (let ii = 0; ii < Math.abs(li); ii++) {
              const ii = ZS(Zi.gameBridge.latest("inventory"), Ui, li > 0);
              if (!ii || !QS(ii)) break
            }
          };
        return window.addEventListener("wheel", Wi, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Wi, {
            capture: !0
          })
        }
      }), [ui, Ui, ei, Ri])
    }
    var YS = Ui(39376),
      dS = Ui(4893),
      sS = Ui(39387),
      OS = Ui(41589),
      tS = Ui(6763),
      TS = Ui(39369);
    new URLSearchParams(window.location.search);
    const qS = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var hS = Ui(42458);
    var gS = Ui(1612),
      rS = Ui(41756);
    let kS = 0;

    function jS(ii, ui) {
      (0, Wi.useEffect)((() => ii ? function(ii) {
        const ui = performance.now(),
          Ui = (0, OS.i)();
        let ei = !1;
        const Ri = () => {
            var Ri;
            if (ei) return;
            ei = !0, document.removeEventListener("visibilitychange", Wi);
            const mi = Ui(),
              li = performance.now() - ui;
            if (li < 1e3 || kS >= 10) return;
            kS++;
            const Gi = li / 1e3;
            (0, gS.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Gi) / 10,
              draws: mi.draws,
              draws_per_s: Math.round(mi.draws / Gi * 10) / 10,
              draw_ms: 0 === mi.draws ? 0 : Math.round(mi.costMs / mi.draws * 100) / 100,
              draw_max_ms: Math.round(100 * mi.maxMs) / 100,
              main_ms_per_s: Math.round(mi.costMs / Gi * 10) / 10
            }, {
              mode: ii,
              backend: null !== (Ri = (0, rS.E)()) && void 0 !== Ri ? Ri : "none",
              cost: "pass"
            })
          },
          Wi = () => {
            "hidden" === document.visibilityState && Ri()
          };
        return document.addEventListener("visibilitychange", Wi), Ri
      }(ui) : void 0), [ii, ui])
    }
    var nS = Ui(4778);
    const VS = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Qu.d}`,
      HS = ".EffectInfosWrapper, .ChatIcons",
      ES = {
        height: 0,
        top: 0
      };

    function fS(ii) {
      let {
        show: ui
      } = ii;
      const Ui = (0, Wi.useRef)(null),
        {
          isTouchScreen: ei
        } = (0, di.j)(["isTouchScreen"]),
        {
          height: Ri,
          top: mi
        } = function(ii, ui, Ui) {
          const [ei, Ri] = (0, Wi.useState)(ES), mi = (0, Wi.useCallback)((ii => {
            (0, jU.flushSync)((() => {
              Ri((ui => ui.height === ii.height && ui.top === ii.top ? ui : ii))
            }))
          }), []);
          return (0, Wi.useLayoutEffect)((() => {
            var ei;
            const Ri = null === (ei = ii.current) || void 0 === ei ? void 0 : ei.parentElement,
              Wi = null === Ri || void 0 === Ri ? void 0 : Ri.querySelector(".InvenBody"),
              li = null === Ri || void 0 === Ri ? void 0 : Ri.closest(".EntireInventoryWrapper");
            if (!Ri || !(Wi instanceof HTMLElement) || !(li instanceof HTMLElement)) return;
            const Gi = () => {
                if ("column" === getComputedStyle(Wi).flexDirection) return void mi(ES);
                const ii = Ri.getBoundingClientRect().left,
                  ui = Wi.getBoundingClientRect(),
                  ei = li.getBoundingClientRect().left + (parseFloat(getComputedStyle(li).paddingLeft) || 0),
                  Gi = Ui ? function() {
                    const ii = document.querySelector(".InGameHeaderAndChat");
                    if (!(ii instanceof HTMLElement) || null === ii.querySelector(".Chat")) return null;
                    const ui = ii.getBoundingClientRect();
                    if (0 === ui.width) return null;
                    const Ui = parseFloat(getComputedStyle(ii).maxHeight),
                      ei = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      Ri = Number.isFinite(Ui) ? Ui : Math.min(22 * ei, .4 * window.innerHeight);
                    return {
                      floor: ui.top + Ri,
                      right: ui.right
                    }
                  }() : null,
                  Ii = Ri.getBoundingClientRect().top,
                  vi = Ui => {
                    const ei = ii - TS.l - Ui * tS.d,
                      Ri = null !== Gi && Gi.right > ei ? Gi.floor : -1 / 0,
                      Wi = Math.ceil(Math.max(ui.top + (ui.height - Ui * (1 - TS.h)) / 2, Ri) - Ii);
                    return {
                      top: Wi,
                      height: Math.min(Ui, Math.floor((ui.bottom - Ii - Wi) / (1 - TS.h)))
                    }
                  },
                  Si = (0, TS.x)(ii - ei, ui.height);
                if (0 === Si) return void mi(ES);
                const Pi = ui.top + (ui.height - Si * (1 - TS.h)) / 2,
                  Di = null !== Gi && Gi.floor > Pi ? ui.bottom : Pi + Si * (1 - TS.h);
                let Zi = ei;
                for (const Ui of document.querySelectorAll(VS)) {
                  const ui = Ui.getBoundingClientRect();
                  ui.width > 0 && ui.height > 0 && ui.left < ii && ui.top < Di && ui.bottom > Pi && "visible" === getComputedStyle(Ui).visibility && (Zi = Math.max(Zi, ui.right))
                }
                const Xi = (0, TS.x)(ii - Zi, ui.height);
                let Qi = vi(Xi);
                if (null !== Gi) {
                  const ui = vi(Math.min(Xi, Math.floor((ii - TS.l - Gi.right) / tS.d)));
                  Qi = ui.height >= Qi.height ? ui : Qi
                }
                mi(Qi.height < TS.o ? ES : Qi)
              },
              Ii = new ResizeObserver(Gi);
            Ii.observe(Ri), Ii.observe(Wi), Ii.observe(li);
            for (const ii of document.querySelectorAll(HS)) Ii.observe(ii);
            const vi = document.querySelector(".TopLeftElements");
            ui && Ui && null !== vi && Ii.observe(vi);
            const Si = new MutationObserver(Gi),
              Pi = document.querySelector(".InGameUi");
            return null !== Pi && Si.observe(Pi, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              Ii.disconnect(), Si.disconnect()
            }
          }), [ii, ui, Ui, mi]), ei
        }(Ui, ui, !ei),
        Gi = Ri > 0,
        Ii = ui && Gi,
        [vi, Pi] = (0, Wi.useState)((() => (0, TS.s)(NS(Zi.gameBridge.latest("inventory").player)))),
        {
          rig: Di,
          warmed: Xi,
          wornNow: zi
        } = function(ii, ui, Ui, ei) {
          var Ri;
          const mi = (0, Wi.useRef)(null),
            [li, Gi] = (0, Wi.useState)(!1),
            [Ii, vi] = (0, Wi.useState)(!1),
            Si = (0, Qi.j)(),
            {
              userContext: Pi
            } = (0, aR.d)(),
            Di = (0, Ji.i)("players", (ii => {
              var ui, Ui;
              const ei = null === ii.localId ? null : null !== (ui = null === (Ui = ii.byId[ii.localId]) || void 0 === Ui ? void 0 : Ui.cosmetics) && void 0 !== ui ? ui : null;
              return null === ei ? null : JSON.stringify(ei)
            })),
            Xi = (0, Wi.useMemo)((() => ({
              ...null === Di ? Pi.getPlayerCosmetics() : JSON.parse(Di),
              ...qS.wear
            })), [Di, Pi]),
            zi = (0, Wi.useRef)(Xi),
            Yi = (0, Wi.useRef)(new Map),
            di = (0, Wi.useCallback)((() => {
              const ii = mi.current;
              if (null !== ii)
                for (const Ui of RI.x) {
                  var ui;
                  const ei = null !== (ui = zi.current[Ui]) && void 0 !== ui ? ui : (0, dS.e)(Ui);
                  Yi.current.get(Ui) !== ei && (Yi.current.set(Ui, ei), ii.setCosmetic(Ui, ei))
                }
            }), []);
          (0, Wi.useEffect)((() => {
            if (!Ii && Ui) {
              if (!ui) return Si.whenShown((() => function(ii) {
                let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hS.d,
                  ei = 0,
                  Ri = 0;
                const Wi = () => {
                  const mi = Ui();
                  null !== mi ? (Ri ||= performance.now() + 9e4, ei = mi ? ei + 1 : 0, ei >= 4 || performance.now() >= Ri ? ii() : ui = setTimeout(Wi, 500)) : 0 === Ri && ii()
                };
                return ui = setTimeout(Wi, 6e3), () => {
                  clearTimeout(ui)
                }
              }((() => {
                vi(!0)
              }))));
              vi(!0)
            }
          }), [Ii, Ui, ui, Si]), (0, Wi.useEffect)((() => {
            const ui = ii.current;
            if (!Ii || null === ui) return;
            const Ui = sS.i.openCharacter(ui, "player");
            mi.current = Ui, Ui.setStill(!0), Yi.current.clear(), di(), Ui.setArmour(NS(Zi.gameBridge.latest("inventory").player));
            const ei = (0, OS.r)();
            let Ri = !1;
            const Wi = Ui.ready.then((() => {
              if (!Ri) return Promise.all(RI.x.map((ii => Ui.untilDrawn(ii))))
            }));
            let li;
            const vi = new Promise((ii => {
              li = setTimeout(ii, 1e4)
            }));
            return Promise.race([Wi, vi]).catch((ii => {
              console.warn("[inventory-character] the character couldn't draw", ii)
            })).finally((() => {
              ei(), Ri || Gi(!0)
            })), () => {
              Ri = !0, clearTimeout(li), ei(), mi.current = null, Ui.close()
            }
          }), [Ii, ii, di]), (0, Wi.useEffect)((() => {
            zi.current = Xi;
            const ii = mi.current;
            if (null === ii) return;
            if (di(), !ui) return void ii.setParked(li);
            let Ui = requestAnimationFrame((() => {
              Ui = requestAnimationFrame((() => {
                ii.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Ui)
            }
          }), [ui, li, Xi, di]);
          const si = null !== (Ri = qS.fps) && void 0 !== Ri ? Ri : TS.e,
            Oi = "still" === si ? null : si,
            ti = (0, TS.z)(ei, (0, TS.A)(Xi), null === Oi),
            Ti = "still" !== ti;
          return (0, Wi.useEffect)((() => {
            const ii = mi.current;
            if (!Ii || null === ii || !Ti || null === Oi) return;
            ii.setStill(!1);
            const Ui = ui && Oi > 0 ? (0, OS.r)(Oi, {
              costAware: qS.costAware
            }) : void 0;
            return () => {
              null === Ui || void 0 === Ui || Ui(), ii.setStill(!0)
            }
          }), [Ii, ui, Ti, Oi]), jS(Ii && ui, ti), (0, Wi.useEffect)((() => {
            const ui = ii.current;
            if (!Ii || null === ui) return;
            const Ui = new ResizeObserver((ii => {
              let [ui] = ii;
              const {
                width: Ui,
                height: ei
              } = ui.contentRect;
              var Ri;
              Ui > 0 && ei > 0 && (null === (Ri = mi.current) || void 0 === Ri || Ri.resize(Ui, ei))
            }));
            return Ui.observe(ui), () => {
              Ui.disconnect()
            }
          }), [Ii, ii]), {
            rig: mi,
            warmed: li,
            wornNow: Xi
          }
        }(Ui, Ii, Gi, vi),
        Yi = Ii && !Xi;
      (0, Ji.c)("inventory", (ii => {
        var ui;
        let {
          player: Ui
        } = ii;
        const ei = NS(Ui);
        null === (ui = Di.current) || void 0 === ui || ui.setArmour(ei), Pi((0, TS.s)(ei))
      }));
      const si = Math.round(Ri * tS.d);
      return (0, Si.jsx)("div", {
        ref: Ui,
        className: li()("InventoryCharacter", {
          InventoryCharacterHidden: !Ii,
          InventoryCharacterLoading: Yi
        }),
        style: {
          height: Ri,
          width: si,
          right: `calc(100% + ${TS.l}px)`,
          top: mi
        },
        "aria-hidden": !0,
        children: Yi && (0, Si.jsx)(nS.f, {
          outfit: zi
        })
      })
    }

    function NS(ii) {
      var ui;
      return null !== (ui = function(ii) {
        const ui = qS.armour;
        return null === ui ? null : Uint32Array.from(gv.b, (Ui => {
          const ei = ii(`${ui.material} ${Ui}`);
          return void 0 === ei ? 0 : ei | ui.tier << 16
        }))
      }(Wm.c)) && void 0 !== ui ? ui : (0, TS.u)(ii, Wm.c)
    }
    const yS = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      KS = yS || "beside" === sl.c.inventory_character_v1;
    const cS = (0, Wi.memo)((function(ii) {
      var ui;
      let {
        show: Ui,
        onOpen: ei,
        onClose: Ri,
        variation: mi
      } = ii;
      const Gi = (0, Wi.useRef)(null),
        vi = (0, Wi.useRef)(null),
        Pi = function(ii) {
          const [ui, Ui] = (0, Wi.useState)(!0), [ei, Ri] = (0, Wi.useState)(!1), mi = (0, Wi.useRef)(null), li = (0, Wi.useRef)(null), Gi = (0, si.o)("_shield"), Ii = (0, Wi.useRef)(null), vi = (0, si.o)("_health"), Si = (0, Wi.useRef)(null);

          function Pi(ii) {
            const ui = Date.now() + ii;
            ui < li.current || (Ui(!1), clearTimeout(mi.current), li.current = ui, mi.current = setTimeout((() => {
              Ui(!0)
            }), ii))
          }
          return (0, Wi.useEffect)((() => {
            Pi(QI);
            const ii = ZI.e.subscribe("requestingPlayVideoAd", (() => {
              Pi(QI)
            }));
            return () => {
              clearTimeout(mi.current), ZI.e.unsubscribe(ii)
            }
          }), []), (0, Wi.useEffect)((() => {
            (Ii.current > Gi || Si.current > vi) && Pi(6e4), Ii.current = Gi, Si.current = vi
          }), [Gi, vi]), (0, Wi.useEffect)((() => {
            let ui = null;
            return ii ? ui = setTimeout((() => {
              Ri(!0)
            }), 250) : Ri(!1), () => {
              clearTimeout(ui)
            }
          }), [ii]), ui && ei
        }(Ui);
      (0, Ii.i)(II.d, null);
      const Di = (0, II.i)(),
        Xi = Di.some((ii => ii.panel)),
        {
          userContext: zi
        } = (0, aR.d)(),
        Yi = (0, Ji.i)("inventory", (ii => {
          const ui = ii.chest;
          return null !== ui && (sv(ui.numSlots) || qv(ui, zi.whamm))
        })),
        Oi = (0, YS.c)(Ui),
        ti = (0, PI.c)(Ui && Oi),
        Ti = (0, YS.c)(Ui);
      (0, Wi.useEffect)((() => {
        Ui && (yS || (0, sl.g)("inventory_character_v1"))
      }), [Ui]);
      const [qi, gi] = (0, Wi.useState)([]), ri = (0, Wi.useCallback)((ii => {
        gi((ui => ui.filter((ui => ui.id !== ii))))
      }), []), ki = (0, Wi.useRef)(null), ji = (0, Wi.useRef)(0), ni = (0, Wi.useCallback)((() => {
        ki.current && (ji.current = ki.current.scrollTop), Ri()
      }), [Ri]), Vi = (0, ai.m)(), Hi = (0, si.o)("inventoryItemsMoveable") && !Vi, Ei = (0, si.o)("canCraft"), {
        clientEscMenuOptions: fi
      } = (0, di.j)(["clientEscMenuOptions"]), Ni = (0, Wi.useRef)(null);
      Ni.current || (Ni.current = new vS(Zi.gameBridge.latest("inventory").player));
      const yi = Ni.current,
        {
          draggedDomRef: Ki,
          draggedInfoRef: ci,
          specialItemRef: oi,
          hoverInfoDomRef: Fi,
          longHoldSplitInfoRef: xi,
          currHoveredIdx: Mi,
          currHoveredDisplayInfo: bi,
          displayDraggedItemName: Li,
          forceRerenderIfVisible: Ci,
          removeDraggedInfoRef: iu,
          checkDraggedItemConsistencyWithInven: uu,
          refreshDraggedAttributes: Uu,
          swapSlots: eu,
          getPointerDownForIdx: Ru,
          getPointerUpForIdx: Wu,
          getSetHovering: mu,
          setCurrHoveredDisplayInfo: lu,
          moveFollowerTo: Iu
        } = IS({
          show: Ui,
          close: ni,
          canCraft: Ei,
          variation: mi,
          inventoryItemsMoveable: Hi,
          setCraftFlyAnims: gi
        });
      (0, Wi.useEffect)((() => {
        const ii = !Ui && null !== Zi.gameBridge.latest("inventory").chest;
        if (ii && Zi.gameBridge.send("closeChest", null), Ui || (yi.clearMarks(), mu(null)(!1)), ii) {
          DI.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Ui]), (0, Ji.c)("chestToggled", (ii => {
        if (ii ? ei() : Ui && ni(), ii) {
          DI.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Su = (0, Qi.j)(),
        Pu = (0, Wi.useRef)(!1);
      (0, Ji.c)("inventory", (ii => {
        let {
          player: ui
        } = ii;
        const ei = (0, ai.d)();
        var Ri, Wi, mi;
        (ei && !Pu.current && yi.clearMarks(), yi.update(ui, !Ui && Su.shown && !ei && !Pu.current), Pu.current = ei, oi.current) && (oi.current = (Wi = oi.current, mi = null !== (Ri = ui[oi.current.idx]) && void 0 !== Ri ? Ri : null, av(Wi, mi) ? (Wi.attributes = mi.attributes, null !== mi.amount && Wi.amount > mi.amount && (Wi.amount = mi.amount), Wi) : null));
        Uu(), null !== Mi && mu(Mi)(!0), Ci()
      })), (0, Wi.useEffect)((() => (Zi.gameBridge.send("setInventoryOpen", Ui), () => {
        Zi.gameBridge.send("setInventoryOpen", !1)
      })), [Ui]);
      const Du = (ii, ui) => {
        if (Vi) return;
        if (ii === wi) return void(ii => {
          const ui = oi.current;
          if (!ui || null === (0, Bi.h)(Zi.gameBridge.latest("inventory"), ui.idx)) return;
          const Ui = ii ? Math.max(ui.amount, 1) : 1,
            ei = ui.amount - Ui;
          if (!Zi.gameBridge.send("removeInventoryItem", {
              slot: ui.idx,
              amount: Ui,
              drop: !0
            })) return;
          const Ri = oi.current;
          Ri && (Ri.amount = Math.min(Ri.amount, ei), Ri.amount <= 0 && (oi.current = null)), Ci()
        })(ui);
        const Ui = Zi.gameBridge.latest("inventory");
        if (null !== ii && !Hi && (0, Bi.j)(Ui, ii)) return;
        const ei = null === ii ? null : (0, Bi.h)(Ui, ii);
        if (null !== ei) {
          var Ri, Wi, mi;
          const Ui = ui && null !== (Ri = ei.amount) && void 0 !== Ri ? Ri : 1;
          Zi.gameBridge.send("removeInventoryItem", {
            slot: ii,
            amount: Ui,
            drop: !0
          }), ii === (null === (Wi = ci.current) || void 0 === Wi ? void 0 : Wi.idx) && (ci.current.amount -= Ui, ci.current.amount <= 0 && iu(), Ci()), ii === (null === (mi = oi.current) || void 0 === mi ? void 0 : mi.idx) && (oi.current = null, Ci())
        }
      };
      (0, Ji.c)("inventoryDropRequested", (ii => {
        Ui && Mi !== wi && Du(Mi, ii)
      }));
      const Zu = (ii, ui) => {
        if (!Hi) return;
        let Ui = ui;
        if (ui === wi) {
          if (!oi.current) return;
          Ui = oi.current.idx
        }
        const ei = eu(ii, Ui);
        if (ei && ci.current && (ci.current.idx === Ui ? ci.current.idx = ii : ci.current.idx === ii && (ci.current.idx = Ui)), ei && ui === wi) {
          const ii = (0, Bi.h)(Zi.gameBridge.latest("inventory"), Ui);
          oi.current = ii ? {
            idx: Ui,
            name: ii.name,
            attributes: ii.attributes,
            amount: (0, Bi.b)(ii)
          } : null
        }
        Ci()
      };
      (0, Ji.c)("numberKeyPressed", (ii => {
        null !== Mi && Ui && Zu(ii - 1, Mi)
      })), (0, Wi.useEffect)((() => {
        Ui || (oi.current = null, iu(), lu(null))
      }), [Ui, iu, lu, oi]), (0, Wi.useEffect)((() => {
        Vi && (oi.current = null, iu())
      }), [Vi, iu, oi]);
      const Xu = oi.current;
      (0, Wi.useEffect)((() => {
        Mi === wi && mu(wi)(!0)
      }), [Xu, Mi, mu]);
      const Qu = () => {
        uu(), Uu(), Ci()
      };
      (0, Ji.c)("chestRefreshed", Qu), (0, Ji.c)("inventorySynced", Qu);
      const [zu, Yu] = (0, Wi.useState)(new Map), du = null !== (ui = zu.get(mi)) && void 0 !== ui ? ui : null, su = (ii, ui) => {
        Yu((Ui => {
          const ei = Ui.get(ii);
          return ei && ei.name === ui.name && ei.zS === ui.zS ? Ui : new Map(Ui).set(ii, ui)
        }))
      };
      (0, Ii.h)("craftingRecipesEdited", (() => {
        Ci()
      })), (0, Ii.h)(xI.b, (ii => {
        let {
          variation: ui,
          itemName: Ui
        } = ii;
        su(ui, {
          name: Ui,
          zS: 0
        })
      }));
      const [Ou, tu] = (0, Wi.useState)(null), [Tu, qu] = (0, Wi.useState)(null);
      (0, Ji.c)("enchantingTableOpened", (ii => {
        let {
          position: ui,
          blockName: Ui
        } = ii;
        tu(ui), qu(Ui)
      }));
      const [hu, gu] = (0, Wi.useState)(""), [ru, ku] = (0, Wi.useState)(null);
      (0, Wi.useEffect)((() => {
        Ui && ki.current && (ki.current.scrollTop = ji.current)
      }), [Ui]);
      return zS({
        show: Ui,
        itemsMoveable: Hi,
        draggedInfoRef: ci,
        specialItemRef: oi
      }), PS({
        show: Ui,
        close: ni,
        draggedInfoRef: ci,
        specialItemRef: oi,
        getPointerDownForIdx: Ru,
        getPointerUpForIdx: Wu,
        getSetHovering: mu,
        moveFollowerTo: Iu,
        removeDraggedInfoRef: iu,
        dropFromIdx: Du,
        swapWithHotbar: Zu
      }), (0, Wi.useEffect)((() => {
        yu({
          draggedInfo: ci.current,
          specialItemInfo: oi.current,
          setHovered: mu,
          pointerDown: Ru,
          pointerUp: Wu,
          variation: Ei ? mi : void 0,
          craftFlyAnims: qi
        })
      })), (0, Wi.useEffect)((() => Ku), []), (0, Si.jsxs)(kR.b, {
        show: Ui,
        style: {
          touchAction: Ui ? "none" : void 0
        },
        children: [ci.current && (0, Si.jsx)(zI, {
          draggedInfo: ci.current,
          toAddRef: Ki
        }), ci.current && Li && (0, Si.jsx)(YI, {
          className: "DraggedInvenItemName",
          displayInfo: GS(ci.current),
          domRef: null
        }), !ci.current && bi && (0, Si.jsx)(YI, {
          displayInfo: bi,
          domRef: Fi
        }), xi.current && ci.current && (0, Si.jsx)(dI, {
          info: xi.current,
          draggedInfo: ci.current
        }), qi.map((ii => (0, Si.jsx)(vu, {
          anim: ii,
          onComplete: ri
        }, ii.id))), (0, Si.jsx)(tR.d, {
          show: Ui,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: ni,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Ru(-1),
          pointerUp: Wu(-1),
          doGameplayStartStopOnShow: !0
        }), Oi && (0, Si.jsxs)("div", {
          ref: ti,
          className: "EntireInventoryWrapper",
          children: [(0, Si.jsx)("div", {
            ref: Gi,
            className: "InventoryAdOuter",
            children: (0, LR.j)() && (0, Si.jsx)(hR.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Gi
              },
              verticalAlign: "start",
              showing: Ui && Pi,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, Si.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Si.jsxs)("div", {
              className: li()("Inventory", {
                WithGameButtons: Di.length > 0,
                WithPanelButtons: Xi,
                WideChestOpen: Yi
              }),
              children: [(0, Si.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Si.jsx)(SI, {
                show: Ui,
                buttons: Di
              }), (0, Si.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Si.jsx)(hv, {
                  variation: mi,
                  canCraft: Ei,
                  show: Ui,
                  creativeMounted: Ti,
                  specialItemRef: oi,
                  draggedInfo: ci.current,
                  getSetHovering: mu,
                  getPointerDownForIdx: Ru,
                  getPointerUpForIdx: Wu,
                  enchantingTablePosition: Ou,
                  enchantingTableBlockName: Tu,
                  selectedCraftable: du,
                  dispatchSelectedCraftable: ii => {
                    su(mi, ii)
                  },
                  creativeScrollDiv: ki,
                  creativeSearchVal: hu,
                  setCreativeSearchVal: gu,
                  creativeCategory: ru,
                  setCreativeCategory: ku,
                  onCraft: function(ii, ui) {
                    let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (uu(), (ii || Ui.length > 0) && gi((ui => {
                        const ei = [...ui],
                          Ri = ui.filter((ii => "ingredient" === ii.kind)).length;
                        for (const ii of Ui.slice(0, Math.max(0, 24 - Ri))) ei.push({
                          id: Gu(),
                          ...ii,
                          to: ii.to
                        });
                        return ii && ei.push({
                          id: Gu(),
                          ...ii,
                          to: (0, Bi.d)(ii.hG)
                        }), ei
                      })), null !== ui && Hi) {
                      var ei;
                      const ii = Zi.gameBridge.latest("inventory");
                      (0, Ai.xb)(null === (ei = (0, Bi.h)(ii, ui)) || void 0 === ei ? void 0 : ei.name) ? Ru(ui)({
                        button: 0,
                        shiftKey: !0
                      }): eu(ui, ii.selectedSlot)
                    }
                  }
                }), (0, Si.jsx)(Hv, {
                  draggedInfo: ci.current,
                  specialItemInfo: oi.current,
                  craftFlyAnims: qi,
                  getSetHovering: mu,
                  getPointerDownForIdx: Ru,
                  getPointerUpForIdx: Wu,
                  variation: mi,
                  canCraft: Ei,
                  isNewSlot: ii => fi.showNewItemIndicator && yi.isNew(ii)
                })]
              }), KS && (0, Si.jsx)(fS, {
                show: Ui && !Vi
              })]
            }), (0, Si.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Si.jsx)("div", {
                ref: vi,
                className: "InventoryAd",
                children: (0, Si.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var oS = Ui(1915);
    const FS = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        onOpen: Ui,
        onClose: ei
      } = ii;
      const Ri = (0, Wi.useRef)(0),
        mi = () => (0, oS.j)() && !(0, oS.p)() && Ri.current <= 2;
      ui = mi() && ui;
      const li = () => {
        Ri.current++, ei()
      };
      (0, Ii.h)("ctrlCrouchWithoutFullscreen", (() => {
        mi() && Ui()
      })), (0, Ii.h)("displaymodeFullscreenChange", (ii => {
        ui && ii && li()
      }));
      const Gi = "crazygames" === fR.siteUsed;
      return (0, Si.jsx)(tR.d, {
        close: li,
        escDoesExit: !0,
        show: ui,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Si.jsxs)(qR.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Si.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Gi && (0, Si.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Si.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Si.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Gi && (0, Si.jsx)(gR.j, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, oS.y)(), li()
              },
              children: (0, Si.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Si.jsx)(gR.N, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                li()
              },
              children: (0, Si.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var xS = Ui(5899),
      aS = Ui(5924),
      AS = Ui(5719),
      MS = Ui(5855),
      bS = Ui(6877),
      JS = Ui(6882);

    function wS(ii, ui) {
      return (0, MS.o)(!0, ii, ui) ? () => {
        !async function(ii) {
          await AS.b.refresh();
          const {
            data: ui,
            failed: Ui
          } = AS.b.getState();
          if (null === ui || Ui) return;
          const ei = AS.b.getExclusion(ii);
          if ("blocked" === ei) return;
          const Ri = null === ei;
          Ee.NotificationProvider.showCustomPopup({
            body: ui => {
              const Ui = Ui => ({
                text: bS.k[Ui].text,
                onClick: () => {
                  ui(), (0, JS.f)(Ui, ii, null)
                }
              });
              return (0, Si.jsx)(Xl.j, {
                title: Ri ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: ii
                  }
                },
                secondary: Ri ? Ui("ignore") : void 0,
                confirm: Ui("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: ui
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(ii)
      } : null
    }
    Ui(5911);
    const BS = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        onOpen: Ui,
        onClose: ei
      } = ii;
      const [Ri, mi] = (0, Wi.useState)(""), [li, Gi] = (0, Wi.useState)(""), [vi, Pi] = (0, Wi.useState)(null), [Di, Xi] = (0, Wi.useState)(null), Qi = (0, Ji.j)("hiddenPlayerNames"), zi = {
        kind: "worldCodeLine",
        onSubmit: (ii, ui) => {
          ei(), Zi.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Di,
            policy: ii,
            details: ui
          })
        }
      }, Yi = {
        kind: "player",
        shownPlayerName: (0, vG.i)(Ri, Qi),
        onSubmit: (ii, ui) => {
          ei(), (0, aS.e)({
            playerId: li,
            playerName: Ri,
            chatMsgId: Di,
            policyId: ii,
            details: ui,
            onAccepted: wS(Ri, Qi)
          })
        }
      };
      return (0, Ii.h)("OpenReportMenu", (ii => {
        let {
          playerEId: ui,
          playerName: ei,
          Bv: Ri,
          serverChatMsgId: Wi
        } = ii;
        Gi(ui), mi(ei), Pi(Ri), Xi(Wi), Ui()
      })), (0, Si.jsx)(tR.d, {
        show: ui,
        close: ei,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Si.jsx)(qR.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: ui && (0, Si.jsx)(xS.c, {
            reported: null === li ? zi : Yi,
            chatMessage: vi,
            inGame: !0,
            onCancel: ei
          })
        })
      })
    }));
    var pS = Ui(5940),
      LS = Ui(42e3),
      CS = Ui(5906);
    const iP = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      uP = (0, Wi.memo)((function(ii) {
        var ui, Ui;
        let {
          show: ei,
          onOpen: Ri,
          onClose: mi
        } = ii;
        const {
          t: li
        } = (0, ti.H)(), [Gi, vi] = (0, Wi.useState)(null), [Pi, Di] = (0, Wi.useState)(0), [Xi, Qi] = (0, Wi.useState)(null);
        (0, Ii.h)("OpenDiscordReportBox", (ii => {
          let {
            playerId: ui,
            policyId: Ui
          } = ii;
          Zi.gameBridge.send("requestDiscordReportKey", ui), Qi((0, pS.b)(Ui)), vi(null), Di(0), Ri()
        })), (0, Ii.h)("setDiscordReportKey", vi);
        const zi = ei && null === Gi;
        (0, Wi.useEffect)((() => {
          if (!zi) return;
          const ii = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), vi({
              hW: null,
              gW: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(ii)
          }
        }), [zi]);
        const Yi = null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.hW) && void 0 !== ui ? ui : null,
          di = null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.gW) && void 0 !== Ui ? Ui : null;
        return (0, Si.jsx)(tR.d, {
          show: ei,
          close: mi,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Si.jsx)(qR.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Si.jsxs)(Xl.j, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === di ? "report:discordReportDescription" : void 0,
              confirm: null === di ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(LS.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === di ? "general:cancel" : "general:ok",
                onClick: mi
              },
              padStartsOn: "cancel",
              children: [null !== di && (0, Si.jsx)(CS.d, {
                children: li(iP[di])
              }), null === di && (0, Si.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Si.jsx)(qR.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Yi && void 0 !== Yi ? Yi : li("report:loadingReportKey")
                }), (0, Si.jsx)(gR.e, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Yi).catch((ii => {
                      console.error("Failed to copy report key:", ii)
                    })), Di(Date.now())
                  },
                  disabled: Date.now() - Pi < 1e3 || !Yi,
                  children: Date.now() - Pi < 1e3 ? li("general:copied") : li("general:copy")
                })]
              }), null === di && null !== Xi && (0, Si.jsx)(CS.d, {
                children: li(Xi.translationKey, Xi.params)
              })]
            })
          })
        })
      })),
      UP = {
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
      eP = (0, Wi.memo)((function(ii) {
        let {
          show: ui,
          onOpen: Ui,
          onClose: ei
        } = ii;
        const [Ri, mi] = (0, Wi.useState)(null), li = (0, Wi.useRef)(0), Gi = (0, Wi.useRef)(null), {
          t: vi
        } = (0, ti.H)();
        (0, Ii.h)("EditCustomLobbyBlock", (ii => {
          let {
            pos: ui
          } = ii;
          mi(ui), null !== ui && Ui(), Gi.current.scrollTo(0, li.current)
        }));
        const Pi = ii => {
          Zi.gameBridge.send("setCustomLobbyBlock", {
            pos: Ri,
            blockName: ii
          }), ei()
        };
        return (0, Si.jsx)(tR.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: ei,
          escDoesExit: !0,
          show: ui,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Si.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Gi,
            onScroll: () => {
              li.current = Gi.current.scrollTop
            },
            children: (0, Si.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(UP).map((ii => {
                let [ui, Ui] = ii;
                return (0, Si.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Si.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: vi(ui)
                  }), (0, Si.jsx)(qR.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Ui).map((ii => {
                      let [ui, {
                        tooltip: Ui,
                        blocks: ei
                      }] = ii;
                      return (0, Si.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Si.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [vi(ui), (0, Si.jsx)(WG.e, {
                            hoverInfo: vi(Ui),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Si.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: ei.map((ii => (0, Si.jsx)(RP, {
                            blockName: ii,
                            selectBlock: Pi
                          }, ii)))
                        })]
                      }, ui)
                    }))
                  })]
                }, ui)
              }))
            })
          })
        })
      })),
      RP = (0, Wi.memo)((function(ii) {
        var ui;
        let {
          blockName: Ui,
          selectBlock: ei
        } = ii;
        const Ri = (0, Wm.c)(Ui),
          Wi = null !== (ui = void 0 === Ri ? void 0 : (0, mm.displayNameOf)(Ri)) && void 0 !== ui ? ui : Ui,
          mi = void 0 === Ri ? void 0 : (0, mm.descriptionOf)(Ri);
        return (0, Si.jsx)(WG.i, {
          tooltipInner: (0, Si.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Si.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Si.jsx)(vi.b, {
                text: Wi
              })
            }), mi && (0, Si.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Si.jsx)(vi.b, {
                text: mi
              })
            })]
          }),
          children: (0, Si.jsx)(qR.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => ei(Ui),
            children: (0, Si.jsx)(Ei.c, {
              itemName: Ui,
              amount: 1
            })
          })
        }, Ui)
      }));
    var WP = Ui(3968);

    function mP() {
      const ii = (0, Ji.j)("itemInfo");
      return (0, Wi.useMemo)((() => function(ii) {
        return {
          getDefaultItemStat(ui, Ui) {
            var ei;
            const Ri = ii[ui];
            return "description" === Ui ? null === Ri || void 0 === Ri ? void 0 : Ri.description : null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.displayName) && void 0 !== ei ? ei : ui
          }
        }
      }(ii)), [ii])
    }
    const lP = (0, Wi.memo)((function(ii) {
        var ui, Ui, ei, Ri, mi, Gi, vi, Pi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, Ti, qi, gi, ri, ki, ji;
        let {
          togglePointerLock: ni,
          show: Vi,
          onOpen: Hi,
          onClose: fi
        } = ii;
        const {
          t: yi
        } = (0, ti.H)(), Ki = mP(), oi = (0, Wi.useRef)(null), Fi = (0, Wi.useRef)(WP.e.MobHungerLevel.Hungry), xi = (0, Wi.useRef)(null), ai = (0, ci.b)(), Ai = (0, Wi.useRef)(null), Mi = (0, Wi.useRef)(null), bi = oi.current;
        (0, Wi.useEffect)((() => {
          if (!Vi) return;
          const ii = sS.i.openPet(Ai.current);
          return Mi.current = ii, () => {
            ii.close(), Mi.current = null
          }
        }), [Vi]), (0, Wi.useEffect)((() => {
          Vi && bi && Mi.current.show(function(ii) {
            var ui;
            let {
              mobType: Ui,
              mobSettings: ei
            } = ii;
            return {
              mobType: Ui,
              variation: null !== (ui = ei.variation) && void 0 !== ui ? ui : "default",
              metaInfo: ei.metaInfo,
              tamed: !(0, Du.C)(ei.ownerDbId)
            }
          }(bi))
        }), [Vi, bi]), (0, KR.h)(Vi), (0, Wi.useEffect)((() => {
          const ii = () => {
            var ii;
            const ui = (0, bR.z)(),
              Ui = null === (ii = oi.current) || void 0 === ii ? void 0 : ii.mobSettings.petInfo.lastFedAt,
              ei = WP.e.getMobHungerLevel(Ui, ui);
            if (ei !== Fi.current && (Fi.current = ei, ai()), xi.current) {
              const ii = WP.e.getNextStateAt(Ui, ui);
              let ei = Math.floor((ii - ui) / 1e3),
                Ri = "";
              if (ei > 3600) {
                Ri += Math.floor(ei / 60 / 60).toString().padStart(2, "0"), Ri += ":", ei %= 3600
              }
              const Wi = ei % 60;
              Ri += Math.floor(ei / 60).toString().padStart(2, "0"), Ri += ":", Ri += Wi.toString().padStart(2, "0"), xi.current.textContent = Ri
            }
          };
          ii();
          const ui = setInterval(ii, 250);
          return () => {
            clearInterval(ui)
          }
        }), [bi, ai]), (0, Ii.h)("showPetUi", (ii => {
          let {
            mobType: ui,
            mobSettings: Ui
          } = ii;
          oi.current = {
            mobType: ui,
            mobSettings: Ui
          }, Vi || Hi()
        }));
        const Ji = null === (ui = oi.current) || void 0 === ui ? void 0 : ui.mobSettings.health,
          wi = null === (Ui = oi.current) || void 0 === Ui ? void 0 : Ui.mobSettings.maxHealth,
          Bi = WP.e.getFriendshipLevelInfo(null !== (ei = null === (Ri = oi.current) || void 0 === Ri ? void 0 : Ri.mobSettings.petInfo.friendshipPoints) && void 0 !== ei ? ei : 0);
        return (0, Si.jsx)(tR.d, {
          className: "PetUIOuter",
          close: fi,
          escDoesExit: !0,
          show: Vi,
          togglePointerLock: ni,
          forcePointerUnlock: Vi,
          globallyUniqueKey: "PetUI",
          children: (0, Si.jsx)("div", {
            className: "PetUI",
            children: (0, Si.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Si.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Si.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (mi = null === (Gi = oi.current) || void 0 === Gi ? void 0 : Gi.mobSettings.name) && void 0 !== mi ? mi : "Your Pet"
                }), (0, Si.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Ai
                })]
              }), (0, Si.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, Du.C)(null === (vi = oi.current) || void 0 === vi ? void 0 : vi.mobSettings.petInfo.friendshipPoints) && (0, Si.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Si.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: yi("mobAiPlugin:friendshipTitle")
                  }), (0, Si.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: WP.e.getIconsFromFriendshipPoints(null !== (Pi = oi.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Pi ? Pi : 0).map(((ii, ui) => (0, Si.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: ii,
                        amount: 1
                      })
                    }, ui)))
                  }), (0, Si.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Si.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Si.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Bi.totalPointsForNextLevel>0?Math.max(Bi.pointsIntoCurrentLevel/Bi.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Si.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: WP.e.getFriendshipBarText(Bi)
                      })]
                    })
                  })]
                }), (0, Si.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Si.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: yi("mobAiPlugin:hungerTitle")
                  }), (0, Si.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: WP.e.hungerLevelIcons[Fi.current].map(((ii, ui) => (0, Si.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: ii,
                        amount: 1
                      })
                    }, ui)))
                  }), (0, Si.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [yi(WP.e.hungerLevelTranslations[Fi.current].translationKey), Fi.current !== WP.e.MobHungerLevel.Starving && !(0, Du.C)(null === (Di = oi.current) || void 0 === Di ? void 0 : Di.mobSettings.petInfo.lastFedAt) && (0, Si.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [yi("mobAiPlugin:nextFeedIn", {
                        state: yi(WP.e.hungerLevelTranslations[Fi.current + 1].translationKey)
                      }), ":", " ", (0, Si.jsx)("span", {
                        ref: xi
                      })]
                    })]
                  })]
                }), (0, Si.jsx)(WG.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Si.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: yi("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Si.jsxs)("div", {
                    className: li()("PetUIQuickStatsItem", {
                      Disabled: (0, Du.C)(Ji) || (0, Du.C)(wi)
                    }),
                    children: [(0, Si.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Si.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, Du.C)(Ji) || (0, Du.C)(wi) ? "" : (0, Si.jsxs)(Si.Fragment, {
                        children: [Math.ceil(Ji), (0, Si.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(wi)]
                        })]
                      })
                    })]
                  })
                }), (0, Si.jsx)(WG.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Si.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: yi("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Si.jsxs)("div", {
                    className: li()("PetUIQuickStatsItem", {
                      Disabled: (0, Du.C)(null === (Zi = oi.current) || void 0 === Zi ? void 0 : Zi.mobSettings.attackDamage) || oi.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Si.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Si.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Xi = oi.current) || void 0 === Xi ? void 0 : Xi.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Si.jsx)(WG.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Si.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: yi("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Si.jsxs)("div", {
                    className: li()("PetUIQuickStatsItem", {
                      Disabled: (0, Du.C)(null === (Qi = oi.current) || void 0 === Qi ? void 0 : Qi.mobSettings.secondaryAttackDamage) || oi.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Si.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Si.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (zi = oi.current) || void 0 === zi ? void 0 : zi.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Si.jsx)(WG.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Si.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: yi("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Si.jsxs)("div", {
                    className: li()("PetUIQuickStatsItem", {
                      Disabled: (0, Du.C)(null === (Yi = oi.current) || void 0 === Yi ? void 0 : Yi.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Si.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Si.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (di = null === (si = oi.current) || void 0 === si || null === (Oi = si.mobSettings.baseRunningSpeed) || void 0 === Oi ? void 0 : Oi.toFixed(2)) && void 0 !== di ? di : ""
                    })]
                  })
                }), (0, Si.jsx)(WG.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Si.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: yi("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Si.jsxs)("div", {
                    className: li()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Ti = oi.current) || void 0 === Ti ? void 0 : Ti.mobSettings.metaInfo)
                    }),
                    children: [(0, Si.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Si.jsx)(Ei.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Si.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (qi = oi.current) || void 0 === qi ? void 0 : qi.mobSettings.metaInfo) ? (0, Si.jsx)(Ni.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, Du.C)(null === (gi = oi.current) || void 0 === gi ? void 0 : gi.mobSettings.tameInfo) && (0, Si.jsxs)(Si.Fragment, {
                  children: [(0, Si.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Si.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Si.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Si.jsx)(IP, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: WP.e.feedTextColours[WP.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Si.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Si.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: oi.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Si.jsx)(GP, {
                            food: oi.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Si.jsx)(IP, {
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
                    }), (0, Si.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Si.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Si.jsx)(IP, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: WP.e.feedTextColours[WP.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Si.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ri = oi.current.mobSettings.tameInfo.likedFoods) || void 0 === ri ? void 0 : ri.filter((ii => !oi.current.mobSettings.petInfo.superlikedFoodKnown || ii !== oi.current.mobSettings.petInfo.superlikedFood)).map((ii => (0, Si.jsx)(GP, {
                          food: ii
                        }, ii)))
                      })]
                    }), (0, Si.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Si.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Si.jsx)(IP, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: WP.e.feedTextColours[WP.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Si.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ki = oi.current.mobSettings.tameInfo.neutralFoods) || void 0 === ki ? void 0 : ki.map((ii => (0, Si.jsx)(GP, {
                          food: ii
                        }, ii)))
                      })]
                    }), (0, Si.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Si.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Si.jsx)(IP, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: WP.e.feedTextColours[WP.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Si.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ji = oi.current.mobSettings.tameInfo.dislikedFoods) || void 0 === ji ? void 0 : ji.map((ii => (0, Si.jsx)(GP, {
                          food: ii
                        }, ii)))
                      })]
                    })]
                  }), oi.current.mobSettings.tameInfo.levelUpBonuses && (0, Si.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: WP.e.MAX_LEVEL + 1
                    }).map(((ii, ui) => {
                      const Ui = ui;
                      if (0 === Ui) return null;
                      const ei = oi.current.mobSettings.tameInfo.levelUpBonuses[Ui],
                        Ri = WP.e.getBonusDisplayInfo(Ki, oi.current.mobSettings, oi.current.mobType, ei);
                      return (0, Si.jsxs)("div", {
                        className: li()("PetUIFeedDropContainer", {
                          Selected: Ui === WP.e.getFriendshipLevelInfo(oi.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Si.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Ui
                          }).map(((ii, ui) => (0, Si.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Si.jsx)(Ei.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Ui}-${ui}`)))
                        }), (0, Si.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Ri && (0, Si.jsx)(IP, {
                            icon: Ri.icon,
                            displayName: Ri.displayName,
                            description: Ri.description
                          })
                        })]
                      }, Ui)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      GP = (0, Wi.memo)((function(ii) {
        let {
          food: ui,
          includeDescription: Ui = !1
        } = ii;
        const ei = mP(),
          Ri = ei.getDefaultItemStat(ui, "displayName"),
          Wi = ei.getDefaultItemStat(ui, "description");
        return (0, Si.jsx)(IP, {
          icon: ui,
          displayName: Ri,
          description: Ui ? Wi : null
        })
      })),
      IP = (0, Wi.memo)((function(ii) {
        let {
          icon: ui,
          displayName: Ui,
          description: ei,
          tintColor: Ri,
          className: Wi = "PetUIFoodItem"
        } = ii;
        return (0, Si.jsx)(WG.i, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Si.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Si.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Si.jsx)(vi.b, {
                text: Ui
              })
            }), ei && (0, Si.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Si.jsx)(vi.b, {
                text: ei
              })
            })]
          }),
          children: (0, Si.jsx)("div", {
            className: Wi,
            children: (0, Si.jsx)(Ei.c, {
              itemName: ui,
              amount: 1,
              tintColor: Ri
            })
          })
        })
      }));
    var vP = Ui(42465);

    function SP(ii) {
      return "inventory" === ii
    }

    function PP(ii) {
      return () => {
        Su.h.toggleDialog(ii)
      }
    }

    function DP() {
      Su.h.closeDialog()
    }
    const ZP = {
        cantCrouchIfNotFullscreen: PP("cantCrouchIfNotFullscreen"),
        makeReport: PP("makeReport"),
        makeDiscordReport: PP("makeDiscordReport"),
        editBook: PP("editBook"),
        editNameTag: PP("editNameTag"),
        inventory: () => {
          if (!Zi.gameBridge.latest("localPlayerAlive")) return void Zi.gameBridge.send("closeChest", null);
          const ii = Su.h.topDialog();
          "inventory" === (null === ii || void 0 === ii ? void 0 : ii.menu) && null === ii.opt || Su.h.toggleDialog("inventory")
        },
        writeOnBoard: PP("writeOnBoard"),
        codeEditor: PP("codeEditor"),
        customLobbyBlockEditor: PP("customLobbyBlockEditor"),
        ironChestPasskeyInput: PP("ironChestPasskeyInput"),
        petUi: PP("petUi")
      },
      XP = (0, Wi.memo)((function() {
        var ii, ui;
        const Ui = (0, Su.s)(),
          ei = null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.menu) && void 0 !== ii ? ii : null,
          Ri = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.opt) && void 0 !== ui ? ui : null,
          mi = (0, Ji.j)("fullInventory"),
          li = (0, Qi.j)();
        return (0, Wi.useEffect)((() => li.whenShown((() => Su.h.registerDialogGate((ii => ! function(ii, ui) {
          return ii && "ironChestPasskeyInput" === ui
        }(!Zi.gameBridge.latest("localPlayerAlive"), ii)))))), [li]), (0, Ii.h)("appManagerUpdated|menuStack", (ii => {
          const ui = (0, Pu.I)(ii);
          null !== ui && (0, ee.C)(ee.f, {
            keepsMovement: SP(ui.menu)
          })
        })), (0, Wi.useEffect)((() => {
          null === ei && (0, ee.y)(ee.f)
        }), [ei]), (0, Ji.c)("localPlayerAliveSet", (ii => {
          ii || function() {
            (0, ku.h)();
            const ii = Su.h.topDialog();
            null !== ii && ju.has(ii.menu) && Su.h.closeDialog()
          }()
        })), (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)(zR.i, {
            show: "clientGame" === ei
          }), (0, Si.jsx)(FS, {
            show: "cantCrouchIfNotFullscreen" === ei,
            onOpen: ZP.cantCrouchIfNotFullscreen,
            onClose: DP
          }), (0, Si.jsx)(BS, {
            show: "makeReport" === ei,
            onOpen: ZP.makeReport,
            onClose: DP
          }), (0, Si.jsx)(uP, {
            show: "makeDiscordReport" === ei,
            onOpen: ZP.makeDiscordReport,
            onClose: DP
          }), (0, Si.jsx)(GI, {
            show: "editBook" === ei,
            onOpen: ZP.editBook,
            onClose: DP
          }), (0, Si.jsx)(eI, {
            show: "editNameTag" === ei,
            onOpen: ZP.editNameTag,
            onClose: DP
          }), mi && (0, Si.jsx)(cS, {
            show: "inventory" === ei,
            onOpen: ZP.inventory,
            onClose: DP,
            variation: "inventory" === ei ? Ri : null
          }), (0, Si.jsx)(NG, {
            show: "inviteLink" === ei,
            onClose: DP,
            option: "inviteLink" === ei ? Ri : null
          }), (0, Si.jsx)(pl, {
            show: "retentionFeatures" === ei,
            onClose: DP
          }), (0, Si.jsx)(UI, {
            show: "writeOnBoard" === ei,
            onOpen: ZP.writeOnBoard,
            onClose: DP
          }), (0, Si.jsx)(vP.CodeEditor, {
            show: "codeEditor" === ei,
            onOpen: ZP.codeEditor,
            onClose: DP,
            isLobbyCode: !1
          }), (0, Si.jsx)(eP, {
            show: "customLobbyBlockEditor" === ei,
            onOpen: ZP.customLobbyBlockEditor,
            onClose: DP
          }), (0, Si.jsx)(OI, {
            show: "ironChestPasskeyInput" === ei,
            onOpen: ZP.ironChestPasskeyInput,
            onClose: DP
          }), (0, Si.jsx)(lP, {
            togglePointerLock: !0,
            show: "petUi" === ei,
            onOpen: ZP.petUi,
            onClose: DP
          })]
        })
      }));
    var QP = Ui(39181),
      zP = Ui(6080);
    var YP = Ui(6116);

    function dP(ii, ui) {
      (0, Wi.useLayoutEffect)((() => {
        let ui, Ui;
        const ei = requestAnimationFrame((() => {
          Ui = setTimeout((() => {
            Ui = void 0;
            const ei = ii();
            ui = "function" === typeof ei ? ei : void 0
          }), 0)
        }));
        return () => {
          var ii;
          cancelAnimationFrame(ei), clearTimeout(Ui), null === (ii = ui) || void 0 === ii || ii()
        }
      }), ui)
    }

    function sP(ii, ui) {
      const Ui = Math.max(1, Math.round(ii));
      return {
        width: Math.max(1, Math.round(Ui * ui)),
        height: Ui,
        fontSizePx: Ui
      }
    }
    const OP = [5, 5, 5],
      tP = [5, 4, 5],
      TP = [7, 4, 4, 4],
      qP = [6, 3.5, 3.5, 3.5];

    function hP(ii) {
      return ii.reduce(((ii, ui) => ii + ui), 0)
    }

    function gP(ii, ui, Ui, ei, Ri) {
      const Wi = ii.getContext("2d");
      if (!Wi) return null;
      const mi = ui.color,
        li = ui.fontWeight,
        Gi = ui.fontFamily;
      let Ii = sP(parseFloat(ui.fontSize) * (window.devicePixelRatio || 1), Ui);
      const vi = () => {
        ii.width = Ii.width, ii.height = Ii.height, Wi.fillStyle = mi, Wi.textAlign = "center", Wi.textBaseline = "middle", Wi.font = `${li} ${Ii.fontSizePx}px ${Gi}`, ei && (Wi.strokeStyle = "black", Wi.lineWidth = Ii.fontSizePx / 6, Wi.lineJoin = "round")
      };
      vi();
      const Si = function(ii, ui) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Ui = new ResizeObserver((ii => {
            var Ui, ei;
            const Ri = ii[ii.length - 1],
              Wi = null === (Ui = Ri.devicePixelContentBoxSize) || void 0 === Ui || null === (ei = Ui[0]) || void 0 === ei ? void 0 : ei.blockSize,
              mi = null !== Wi && void 0 !== Wi ? Wi : Ri.contentRect.height * (window.devicePixelRatio || 1);
            mi > 0 && ui(mi)
          })),
          ei = () => {
            try {
              Ui.observe(ii, {
                box: "device-pixel-content-box"
              })
            } catch {
              Ui.observe(ii)
            }
          };
        ei();
        let Ri = null;
        const Wi = () => {
            mi(), Ui.unobserve(ii), ei()
          },
          mi = () => {
            var ii, ui;
            null === (ii = Ri) || void 0 === ii || ii.removeEventListener("change", Wi), Ri = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (ui = Ri) || void 0 === ui || ui.addEventListener("change", Wi)
          };
        return mi(), () => {
          var ii;
          Ui.disconnect(), null === (ii = Ri) || void 0 === ii || ii.removeEventListener("change", Wi)
        }
      }(ii, (ii => {
        const ui = sP(ii, Ui);
        ui.width === Ii.width && ui.height === Ii.height && ui.fontSizePx === Ii.fontSizePx || (Ii = ui, vi(), Ri())
      }));
      return {
        ctx: Wi,
        reset: vi,
        fontSizePx: () => Ii.fontSizePx,
        stop: Si
      }
    }

    function rP(ii) {
      var ui;
      null === (ui = ii.current) || void 0 === ui || ui.call(ii), ii.current = null
    }
    const kP = (0, Wi.memo)((function(ii) {
      let {
        show: ui,
        asText: Ui,
        outlined: ei = !1
      } = ii;
      const Ri = (0, Wi.useRef)(null),
        mi = (0, Wi.useRef)(null),
        li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null),
        Ii = (0, Wi.useRef)(null);
      (0, Wi.useEffect)((() => () => {
        rP(Ii)
      }), []);
      const vi = (0, Qi.j)();
      return (0, Wi.useEffect)((() => vi.whenShown((() => {
        let ii = 0,
          ui = 0,
          Ui = performance.now(),
          ei = 0;
        const Ri = (0, bm.cb)((() => {
          var Ri, Wi, mi;
          ii++, ui++;
          const Ii = performance.now();
          if (Ii - Ui < 1e3) return;
          const vi = Math.round(ii / (Ii - Ui) * 1e3);
          if (li.current = vi, null === (Ri = Gi.current) || void 0 === Ri || Ri.call(Gi, vi), ii = 0, Ui = Ii, vi >= 55) return void(ei = 0);
          if (ei += 1, ei < 15) return;
          const Si = null !== (Wi = Oi.i.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Wi ? Wi : 0,
            [Pi, Xi] = nR.e.get("minChunkAddDist");
          if (function(ii, ui) {
              const Ui = Zi.gameBridge.lookup("lT", null);
              return null !== Ui && (Ui.horizontal > ii || Ui.vertical > ui)
            }(Pi, Xi) && (null !== (mi = Oi.i.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== mi ? mi : 0) + 432e5 < Date.now() && Si < 3) {
            Oi.i.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Ee.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((ii => {
              "notificationTornDown" !== ii && (ii ? (Zi.gameBridge.send("setChunkAddDistance", {
                horizontal: Pi,
                vertical: Xi
              }), Oi.i.setItem("chunkHorizAddDist", Pi), Oi.i.setItem("chunkVertAddDist", Xi), Di.h.dS("updatedChunkLoadDist"), Oi.i.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Oi.i.setItem("decreaseLoadDistPromptDeniedCount", Si + 1))
            }))
          }
        }));
        let Wi = performance.now();
        ui = 0;
        let mi = !document.hidden,
          Ii = !1;

        function vi() {
          const ii = performance.now() - Wi,
            Ui = 1e3 * ui / ii;
          mi && !Ii && zP.e.setFps(Ui, Wi), ui = 0, Wi = performance.now()
        }
        let Si = setInterval(vi, YP.b);

        function Pi() {
          ui = 0, Wi = performance.now(), clearInterval(Si), Si = setInterval(vi, YP.b)
        }

        function Xi() {
          const ii = mi;
          mi = !document.hidden, !ii && mi && Pi()
        }
        document.addEventListener("visibilitychange", Xi);
        const Qi = (0, Di.k)(jR.B, (ii => {
          const ui = Ii;
          Ii = (0, jR.F)(ii), ui && !Ii && Pi()
        }));
        return () => {
          Ri(), document.removeEventListener("visibilitychange", Xi), Qi(), clearInterval(Si)
        }
      }))), [vi]), dP((() => {
        if (Ui) {
          rP(Ii);
          const ii = document.createTextNode("");
          mi.current.appendChild(ii);
          const ui = function(ii) {
            return ui => {
              const Ui = ui.toString();
              ii.data !== Ui && (ii.data = Ui)
            }
          }(ii);
          return Gi.current = ui, null !== li.current && ui(li.current), () => {
            ii.remove(), Gi.current = null
          }
        }
        if (!ui || Gi.current) return;
        const ii = Ri.current,
          Wi = window.getComputedStyle(ii.parentElement),
          vi = gP(ii, Wi, 3, ei, (() => {
            var ii;
            null !== li.current && (null === (ii = Gi.current) || void 0 === ii || ii.call(Gi, li.current))
          }));
        if (!vi) return;
        rP(Ii), Ii.current = vi.stop;
        const {
          ctx: Si,
          reset: Pi
        } = vi, Di = (0, WU.isWebKit)(), Zi = ui => {
          Di ? Pi() : Si.clearRect(0, 0, ii.width, ii.height), ei && Si.strokeText(ui.toString(), ii.width / 2, ii.height / 2), Si.fillText(ui.toString(), ii.width / 2, ii.height / 2)
        };
        Di || ii.addEventListener("contextrestored", (() => {
          Pi(), null !== li.current && Zi(li.current)
        })), Gi.current = Zi, null !== li.current && Zi(li.current)
      }), [ui, Ui, ei]), (0, Si.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: ui ? "flex" : "none"
        },
        children: [(0, Si.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Ui && (0, Si.jsx)("span", {
          className: "FpsText",
          ref: mi
        }), !Ui && (0, Si.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Ri,
          width: 48,
          height: 16
        })]
      })
    }));

    function jP(ii) {
      return Math.sign(ii) * Math.round(100 * Math.abs(ii))
    }

    function nP(ii) {
      let {
        getCoordinates: ui,
        showChunkCoords: Ui,
        columns: ei,
        outlined: Ri
      } = ii;
      const mi = (0, Wi.useRef)(null);
      return dP((() => {
        const ii = mi.current,
          Wi = window.getComputedStyle(ii.parentElement);
        let li = !0,
          Gi = null;
        const Ii = gP(ii, Wi, hP(ei), Ri, (() => {
          var ii;
          li = !0, null === (ii = Gi) || void 0 === ii || ii()
        }));
        if (!Ii) return;
        const {
          ctx: vi,
          reset: Si
        } = Ii;
        let Pi = 0,
          Di = 0,
          Xi = 0,
          Qi = 0,
          zi = 0,
          Yi = 0;
        const di = () => {
          li = !0
        };
        document.fonts.load(vi.font).then(di, di);
        const si = () => {
          Si(), di()
        };
        ii.addEventListener("contextrestored", si);
        const Oi = (0, WU.isWebKit)();
        let ti = performance.now();
        const Ti = () => {
          var Wi, mi, Gi, si, Ti, qi;
          const gi = performance.now();
          Oi && gi - ti >= 1e3 && (ti = gi, Si(), di());
          const [ri, ki, ji] = ui(), ni = jP(ri), Vi = jP(ki), Hi = jP(ji);
          let Ei = null;
          if (Ui) {
            const ii = Zi.gameBridge.lookup("localPos", null);
            Ei = (0, Du.L)(ii[0], ii[1], ii[2])
          }
          const fi = null !== (Wi = null === (mi = Ei) || void 0 === mi ? void 0 : mi[0]) && void 0 !== Wi ? Wi : 0,
            Ni = null !== (Gi = null === (si = Ei) || void 0 === si ? void 0 : si[1]) && void 0 !== Gi ? Gi : 0,
            yi = null !== (Ti = null === (qi = Ei) || void 0 === qi ? void 0 : qi[2]) && void 0 !== Ti ? Ti : 0;
          if (!li && ni === Pi && Vi === Di && Hi === Xi && fi === Qi && Ni === zi && yi === Yi) return;
          li = !1, Pi = ni, Di = Vi, Xi = Hi, Qi = fi, zi = Ni, Yi = yi;
          const Ki = [(ni / 100).toFixed(2), (Vi / 100).toFixed(2), (Hi / 100).toFixed(2)];
          Ei && Ki.unshift(`${fi} ${Ni} ${yi}`), vi.clearRect(0, 0, ii.width, ii.height);
          const ci = ii.height / 2;
          let oi = 0;
          const Fi = Ii.fontSizePx();
          for (let ii = 0; ii < Ki.length; ii++) {
            const ui = Fi * ei[ii];
            Ri && vi.strokeText(Ki[ii], oi + ui / 2, ci, ui), vi.fillText(Ki[ii], oi + ui / 2, ci, ui), oi += ui
          }
        };
        Gi = Ti;
        const qi = (0, bm.gb)(Ti);
        return () => {
          qi(), Ii.stop(), ii.removeEventListener("contextrestored", si)
        }
      }), [ui, Ui, ei, Ri]), (0, Si.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Si.jsx)("canvas", {
          ref: mi,
          className: "CoordinateCanvas",
          width: 16 * hP(ei),
          height: 16
        })
      })
    }
    const VP = (0, Wi.memo)((function(ii) {
        let {
          outlined: ui = !1
        } = ii;
        const Ui = (0, Wi.useCallback)((() => {
          const ii = Zi.gameBridge.lookup("localPos", null);
          return [ii[0], ii[1], ii[2]]
        }), []);
        return (0, Si.jsx)(nP, {
          getCoordinates: Ui,
          showChunkCoords: !1,
          columns: ui ? tP : OP,
          outlined: ui
        })
      })),
      HP = (0, Wi.memo)((function(ii) {
        let {
          outlined: ui = !1
        } = ii;
        const Ui = (0, Wi.useCallback)((() => {
          const ii = Zi.gameBridge.lookup("localPos", null),
            ui = sI.e.HS;
          let Ui = ii[0] % ui,
            ei = ii[1] % ui,
            Ri = ii[2] % ui;
          return Ui < 0 && (Ui += ui), ei < 0 && (ei += ui), Ri < 0 && (Ri += ui), [Ui, ei, Ri]
        }), []);
        return (0, Si.jsx)(nP, {
          getCoordinates: Ui,
          showChunkCoords: !0,
          columns: ui ? qP : TP,
          outlined: ui
        })
      }));
    var EP = Ui(2859),
      fP = Ui(1948);
    const NP = (0, Wi.memo)((function() {
      const ii = (0, si.i)("maxAuraLevel");
      return 0 === ii ? null : (0, Si.jsx)(yP, {
        maxLevel: ii
      })
    }));

    function yP(ii) {
      let {
        maxLevel: ui
      } = ii;
      const Ui = (0, si.i)("auraPerLevel"),
        ei = (0, Wi.useRef)(Ui);
      ei.current = Ui;
      const [Ri, mi] = (0, Wi.useState)((() => {
        var ii;
        return null !== (ii = Zi.gameBridge.latest("aura")) && void 0 !== ii ? ii : void 0
      })), [li, Gi] = (0, Wi.useState)((() => hI(Ri, Ui, ui))), [Ii, vi] = (0, Wi.useReducer)((ii => ii + 1), 0), Pi = (0, Wi.useRef)(null), Di = (0, Wi.useRef)([]), Xi = (0, Wi.useRef)({
        width: 0,
        level: 0
      }), Qi = (0, Wi.useRef)(null), zi = (0, Wi.useRef)(null), Yi = (0, Wi.useRef)(!1);

      function di() {
        clearTimeout(zi.current), clearTimeout(Qi.current), zi.current = null, Qi.current = null, Di.current = [], Xi.current = {
          width: 0,
          level: 0
        }, Yi.current = !0, mi(void 0), Gi(0)
      }

      function Oi(ii) {
        zi.current && clearTimeout(zi.current), zi.current = setTimeout((() => {
          const Ui = Yi.current ? void 0 : Ri;
          Yi.current = !1;
          const Wi = ei.current,
            li = qI(ii, Wi);
          if (null === li) return zi.current = null, void mi(ii);
          const Gi = Math.floor(Ui / Wi),
            Ii = hI(ii, Wi, ui);
          ii > Ui && DI.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), li > Gi ? (li % 5 === 0 && DI.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), vi(), Di.current.push({
            width: 100,
            level: Gi
          })) : li < Gi && Di.current.push({
            width: 0,
            level: Gi
          }), ii === Ui && li === Gi || Di.current.push({
            width: Ii,
            level: li
          }), mi(ii), Ti()
        }), 50)
      }(0, Wi.useEffect)((() => () => {
        qi(), clearTimeout(zi.current), zi.current = null
      }), []), (0, Ji.c)("aura", (ii => {
        null !== ii ? Oi(ii) : di()
      }));
      const ti = (0, Wi.useRef)(Oi);

      function Ti() {
        if (null !== Qi.current) return;
        if (0 === Di.current.length) return;
        const {
          width: ii,
          level: ui
        } = Di.current.shift();
        let Ui;
        if (ui !== Xi.current.level && ui > Xi.current.level !== ii > Xi.current.width) {
          const ei = ui > Xi.current.level;
          Ui = ei ? ii : 100 - ii, Pi.current.style.transition = "none", Pi.current.style.width = ei ? "0%" : "100%", Pi.current.offsetWidth
        } else Ui = Math.abs(ii - Xi.current.width);
        const ei = 100 * Ui / 20;
        Pi.current.style.transition = `width ${ei}ms linear`, Gi(ii), Xi.current = {
          width: ii,
          level: ui
        }, Di.current.length > 0 && (Qi.current = setTimeout((() => {
          Qi.current = null, Ti()
        }), ei))
      }

      function qi() {
        clearTimeout(Qi.current), Qi.current = null, Di.current = []
      }
      ti.current = Oi, (0, Wi.useEffect)((() => (0, CW.j)((() => {
        di();
        const ii = Zi.gameBridge.latest("aura");
        null !== ii && ti.current(ii)
      }))), []);
      const gi = qI(Ri, Ui),
        ki = null !== gi;
      return (0, Wi.useLayoutEffect)((() => {
        if (qi(), !ki) return;
        const ii = hI(Ri, Ui, ui);
        Xi.current = {
          width: ii,
          level: gi
        }, Gi(ii)
      }), [ki]), (0, ri.f)(), ki ? (0, Si.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Si.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Si.jsx)(fP.c, {
            showSignal: Ii,
            particleElement: (0, Si.jsx)("img", {
              src: (0, BG.d)("glint"),
              alt: ""
            })
          }), (0, Si.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, BG.d)("glint"),
            alt: "aura"
          }), (0, Si.jsx)("div", {
            className: "AuraBarLabelText",
            children: gi
          })]
        }), (0, Si.jsx)(qR.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Si.jsx)("div", {
            ref: Pi,
            className: "AuraBarBackground",
            style: {
              width: `${li}%`
            }
          })
        })]
      }) : null
    }
    var KP = Ui(5668);

    function cP(ii) {
      ii.timed && (ii.endedAnimation = ii.timed.animation, ii.timed = null)
    }
    const oP = (0, Wi.memo)((function() {
      const ii = (0, Wi.useRef)(null),
        ui = (0, Wi.useRef)(null),
        Ui = (0, Wi.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Ii.h)("middleScreenBarInitiate", (ii => {
        var ei;
        let {
          duration: Ri,
          sR: Wi,
          horizBarRemOffset: mi
        } = ii;
        const li = Ui.current;
        cP(li);
        const Gi = ui.current;
        if (!(Ri >= 0) || !Gi) return;
        null === (ei = li.endedAnimation) || void 0 === ei || ei.cancel(), li.endedAnimation = null;
        const Ii = Gi.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Ri,
          fill: "forwards"
        });
        li.timed = {
          sR: Wi,
          horizBarRemOffset: mi,
          animation: Ii
        }
      })), (0, Ii.h)("middleScreenBarRemove", (() => {
        cP(Ui.current)
      })), (0, Wi.useEffect)((() => {
        const ei = Ui.current;
        let Ri = Number.NaN,
          Wi = Number.NaN,
          mi = Number.NaN;
        return (0, bm._)((() => {
          var Ui, li, Gi, Ii;
          const vi = ii.current,
            Si = ui.current;
          if (!vi || !Si) return;
          null !== (Ui = ei.timed) && void 0 !== Ui && Ui.sR && "finished" === ei.timed.animation.playState && cP(ei), null === (li = ei.endedAnimation) || void 0 === li || li.cancel(), ei.endedAnimation = null;
          let Pi = ei.timed ? 1 : 0;
          if (!ei.timed) {
            const ii = Zi.gameBridge.lookup("momentumFrac", null);
            Pi = ii > 0 ? 1 : 0, ii !== mi && (mi = ii, Si.style.transform = `scaleX(${ii})`)
          }
          const Di = null !== (Gi = null === (Ii = ei.timed) || void 0 === Ii ? void 0 : Ii.horizBarRemOffset) && void 0 !== Gi ? Gi : 0;
          Di === Ri && Pi === Wi || (Ri = Di, Wi = Pi, vi.style.transform = `translateX(calc(-50% + ${Di}rem)) scaleX(${Pi})`)
        }))
      }), []), (0, Si.jsx)("div", {
        className: "MiddleScreenBar",
        ref: ii,
        children: (0, Si.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: ui
        })
      })
    }));
    var FP = Ui(7578),
      xP = Ui(6028);

    function aP() {
      const {
        t: ii
      } = (0, ti.H)(), ui = (0, Ii.i)("serverUpdating", null), Ui = (0, xP.e)(250, null !== ui);
      return null === ui || Ui - ui > 3e4 ? null : (0, Si.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Si.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: ii("updateWaiting:updatingIn", {
            countdown: (0, FP.m)(ui - Ui)
          })
        }), (0, Si.jsx)("div", {
          children: ii("updateWaiting:bringYouBack")
        })]
      })
    }
    var AP = Ui(42599),
      MP = Ui(2603),
      bP = Ui(2586);
    const JP = [{
        translationKey: "general:interact"
      }],
      wP = (0, Wi.memo)((function() {
        var ii;
        const ui = (0, si.i)("crosshairText"),
          {
            interactPrompt: Ui,
            blockText: ei,
            neededTool: Ri
          } = (0, Ji.j)("crosshairTarget"),
          {
            isTouchScreen: mi
          } = (0, di.j)(["isTouchScreen"]),
          li = (0, Li.v)(),
          Gi = (0, MP.d)("alt-fire");
        (0, Wi.useEffect)((() => {
          Zi.gameBridge.send("setCrosshairInteractPrompt", !mi || li ? "key" : "touch")
        }), [mi, li]);
        const [Pi, Di] = (0, Wi.useReducer)((ii => ii + 1), 0);
        (0, Ii.h)("customBindingsChanged", Di);
        const Xi = null !== Ui && (li && null !== Gi || !mi && null !== (0, wG.q)("alt-fire"));
        let Qi = null;
        null !== ei ? Qi = ei : null !== ui && "" !== ui ? Qi = ui : null !== Ri && (Qi = [{
          icon: Ri,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const zi = (0, Wi.useRef)(null),
          Yi = JSON.stringify(Xi ? null !== (ii = Ui.label) && void 0 !== ii ? ii : JP : Qi);
        var Oi;
        return (0, lR.d)(Xi || !!Qi, zi, Yi), Xi ? (0, Si.jsxs)("div", {
          ref: zi,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Si.jsx)(bP.c, {
            noaAction: "alt-fire"
          }), (0, Si.jsx)(vi.b, {
            text: null !== (Oi = Ui.label) && void 0 !== Oi ? Oi : JP
          })]
        }) : Qi ? (0, Si.jsx)("div", {
          ref: zi,
          className: "CrosshairText SmallTextBold",
          children: (0, Si.jsx)(vi.b, {
            text: Qi
          })
        }) : null
      }));
    var BP = Ui(5671);
    const pP = (0, Wi.memo)((function() {
      var ii;
      const {
        interactPrompt: ui
      } = (0, Ji.j)("crosshairTarget"), {
        menuStack: Ui
      } = (0, di.j)(["menuStack"]), ei = (0, Ii.i)("aimingOverlay", "none"), Ri = (0, nu.k)(), Wi = (0, BP.c)();
      return null === ui || Ui.length > 0 || "sniper" === ei || Ri || Wi ? null : (0, Si.jsx)(LP, {
        label: null !== (ii = ui.label) && void 0 !== ii ? ii : JP
      })
    }));

    function LP(ii) {
      let {
        label: ui
      } = ii;
      const Ui = (0, Oe.w)(oU.b.Interact, !1);
      return (0, Wi.useEffect)((() => (Di.h.dS(Qu.s), () => {
        Di.h.dS(Qu.s)
      })), []), (0, Si.jsx)("div", {
        ref: Ui,
        className: "TouchInteractHit",
        children: (0, Si.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Si.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Si.jsx)(Ni.e, {
              name: "hand-back-point-up"
            })
          }), (0, Si.jsx)(vi.b, {
            text: ui
          })]
        })
      })
    }
    var CP = Ui(39186),
      iD = Ui(2373),
      uD = Ui(39196);
    const UD = "ScreenshotMode";
    let eD = [];
    const RD = new Set;

    function WD(ii) {
      eD = ii;
      for (const ui of RD) ui(ii)
    }
    const mD = (0, Wi.memo)((function() {
      const {
        screenshotMode: ii,
        isTouchScreen: ui,
        menuStack: Ui
      } = (0, di.j)(["screenshotMode", "isTouchScreen", "menuStack"]), ei = Ui.length > 0, Ri = (0, Ji.j)("localPlayerAlive");
      return (0, Wi.useEffect)((() => {
        !ii || !ei && ui && Ri || (0, CP.h)()
      }), [ii, ei, ui, Ri]), (0, Wi.useEffect)((() => CP.h), []), (0, Wi.useEffect)((() => {
        if (ii) return document.documentElement.classList.add(UD), (0, FU.g)(KU.x.ScreenshotMode, KU.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(UD), (0, FU.g)(KU.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [ii]), ii ? (0, jU.createPortal)((0, Si.jsx)(lD, {}), document.body) : null
    }));

    function lD() {
      const {
        t: ii
      } = (0, ti.H)(), [ui, Ui] = (0, Wi.useState)(!1), [ei, Ri] = (0, Wi.useState)(0), [mi, li] = (0, Wi.useState)(null), Gi = function() {
        const [ii, ui] = (0, Wi.useState)(eD);
        return (0, Wi.useEffect)((() => (RD.add(ui), ui(eD), () => {
          RD.delete(ui)
        })), []), ii
      }(), Ii = (0, Wi.useRef)(), vi = (0, Wi.useRef)(!1);
      (0, Wi.useEffect)((() => () => {
        clearTimeout(Ii.current)
      }), []);
      const Pi = ii => {
          clearTimeout(Ii.current), li(ii), ii && (Ii.current = setTimeout((() => {
            li(null)
          }), 2e3))
        },
        Di = (ui, Ui) => {
          switch (ui) {
            case "saved":
              Pi(ii("screenshotMode:saved"));
              break;
            case "denied":
              Pi(ii("screenshotMode:denied"));
              break;
            case "needsTap":
              eD.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), Pi(ii("screenshotMode:saveWaitingFirst"))) : WD([...eD, Ui])
          }
        },
        Zi = ui => {
          console.error("Screenshot mode: the photo wasn't saved", ui), Pi(ii(ui instanceof CP.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Si.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Si.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Si.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), ei > 0 && (0, Si.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, ei), (0, Si.jsx)(qR.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": ii("screenshotMode:back"),
          onClick: CP.h,
          children: (0, Si.jsx)(Ni.e, {
            name: "arrow-left"
          })
        }), (0, Si.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": ii("screenshotMode:takePhoto"),
          "aria-busy": ui,
          onClick: () => {
            (async () => {
              if (!ui) {
                Ui(!0), Pi(null);
                try {
                  const ii = await (0, CP.l)();
                  Ri((ii => ii + 1)), Di(await (0, uD.e)(ii), ii)
                } catch (ii) {
                  Zi(ii)
                } finally {
                  Ui(!1)
                }
              }
            })()
          },
          children: (0, Si.jsx)(Ni.e, {
            name: "camera-alt"
          })
        }), null !== mi ? (0, Si.jsx)(qR.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: mi
        }) : Gi.length > 0 && (0, Si.jsxs)(qR.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (vi.current) return;
            vi.current = !0;
            const [ii] = eD;
            WD(eD.slice(1));
            const ui = ui => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", ui), (0, iD.c)(ii, ii.name), Di("saved", ii)
            };
            (0, uD.h)(ii).then((Ui => {
              "needsTap" === Ui ? ui(Ui) : Di(Ui, ii)
            }), ui).catch(Zi).finally((() => {
              vi.current = !1
            }))
          },
          children: [(0, Si.jsx)(Ni.e, {
            name: "image"
          }), ii("screenshotMode:savePhoto"), Gi.length > 1 && ` (${Gi.length})`]
        })]
      })
    }
    var GD = Ui(8078),
      ID = Ui(8162);
    const vD = (0, Wi.forwardRef)((function(ii, ui) {
        let {
          text: Ui,
          className: ei,
          children: Ri
        } = ii;
        return Ui.hasText ? (0, Si.jsx)("div", {
          ref: ui,
          className: li()("HudTextPanel", ei, {
            NoBackground: !Ui.showBackground
          }),
          children: null !== Ri && void 0 !== Ri ? Ri : (0, Si.jsx)(vi.b, {
            text: Ui.content
          })
        }) : null
      })),
      SD = (0, Wi.memo)((function() {
        const ii = (0, si.r)("middleTextTop"),
          [ui, Ui] = (0, Wi.useState)(null),
          ei = (0, lm.J)(ui);
        return ii.hasText ? (0, Si.jsx)("div", {
          className: li()("MiddleTextTopContainer", {
            MiddleTextTopBelow: ei
          }),
          children: (0, Si.jsx)(vD, {
            ref: Ui,
            className: "MiddleTextTop",
            text: ii
          })
        }) : null
      }));
    var PD = Ui(162),
      DD = Ui(7359);
    const ZD = (0, Wi.memo)((function() {
      const {
        t: ii
      } = (0, ti.H)(), [ui, Ui] = (0, Wi.useState)(!1), ei = (0, Wi.useRef)(!1), Ri = function(ii) {
        let {
          gameNameWithVariation: ui,
          lobbyName: Ui
        } = ii;
        if ((0, PD.j)(ui)) return "customGame";
        if ((0, OG.z)(Ui)) return "lobby";
        return null
      }((0, Ji.j)("connectedGame"));
      if (!Ri || ui) return null;
      const mi = DD.b[Ri];
      return (0, Si.jsx)(WG.i, {
        tooltipInner: (0, Si.jsx)("div", {
          children: ii(mi.reportButtonTooltip)
        }),
        children: (0, Si.jsx)("div", {
          children: (0, Si.jsx)(gR.Q, {
            onClick: () => {
              ei.current || (ei.current = !0, (0, DD.f)(mi).then((ii => {
                null !== ii && void 0 !== ii && ii.selectedPolicyId && (Zi.gameBridge.send("reportLobbyOrGame", {
                  target: Ri,
                  policy: ii.selectedPolicyId,
                  details: ii.GI
                }), Ui(!0))
              })).finally((() => {
                ei.current = !1
              })))
            }
          })
        })
      })
    }));
    var XD = Ui(39373);
    const QD = (0, Wi.memo)((function(ii) {
      let {
        logoFace: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        userContext: ei,
        isUserContextUpdating: Ri
      } = (0, aR.d)(), {
        lobbyName: mi,
        shownLobbyName: li
      } = (0, Ji.j)("connectedGame"), Gi = (0, XD.d)(), [Ii, vi] = (0, Wi.useState)(null);
      return (0, Wi.useEffect)((() => {
        Ri || vl.d.getFavouriteLobbies(ei).then((ii => {
          console.log("Got favourite lobbies", ii), vi(ii)
        }))
      }), [Ri, ei]), (0, Si.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Si.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: ii => {
            ii.stopPropagation(), ii.preventDefault()
          },
          onClick: () => {
            Su.h.toggleFromKey(Pu.E)
          },
          children: [ui && (0, Si.jsx)(bl.e, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, Si.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Si.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Gi && (0, Si.jsx)(bl.e, {}), Gi]
        }), (0, Si.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Si.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: li
        }), (0, OG.z)(mi) && (0, Si.jsx)(WG.i, {
          tooltipInner: (0, Si.jsx)("div", {
            children: Ui(null !== Ii && Ii.includes(mi) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, Si.jsx)("div", {
            children: (0, Si.jsx)(gR.x, {
              isLiked: null !== Ii && Ii.includes(mi),
              onClick: () => {
                try {
                  if (!Ii) return;
                  Ii.includes(mi) ? (vl.d.unfavouriteLobby(ei, mi).catch((ii => {
                    console.error("Failed to favourite lobby", ii)
                  })), vi(Ii.filter((ii => ii !== mi)))) : (vl.d.favouriteLobby(ei, mi).catch((ii => {
                    console.error("Failed to favourite lobby", ii)
                  })), vi([...Ii, mi]))
                } catch (ii) {
                  console.error("Failed to like lobby", ii)
                }
              },
              isLoading: null === Ii
            })
          })
        }), (0, Si.jsx)(ZD, {})]
      })
    }));
    var zD = Ui(4839),
      YD = Ui(4524);

    function dD(ii) {
      let {
        hudId: ui,
        glyph: Ui,
        name: ei,
        noaAction: Ri,
        analyticsClick: Wi,
        onClick: mi,
        touchPressOn: Gi = "pointerup",
        cameraKeeper: Ii = !1,
        children: vi
      } = ii;
      const {
        isTouchScreen: Pi
      } = (0, di.j)(["isTouchScreen"]);
      return (0, Si.jsxs)(gR.U, {
        className: li()("LeftMenuButton", null !== ui && Qu.n[ui]),
        title: ei,
        analyticsClick: Wi,
        showPress: !0,
        touchPressOn: Gi,
        cameraKeeper: Ii && Pi,
        focusOnClick: !1,
        onClick: mi,
        children: [Ui, (0, Si.jsx)("span", {
          className: "VisuallyHidden",
          children: ei
        }), vi && (0, Si.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: vi
        }), null !== Ri && !Pi && (0, Si.jsx)(bP.c, {
          className: "LeftMenuButtonKey",
          noaAction: Ri,
          padHidesKey: !0
        })]
      })
    }
    const sD = (0, Wi.memo)((function(ii) {
        let {
          showChat: ui
        } = ii;
        const {
          isTouchScreen: Ui
        } = (0, di.j)(["isTouchScreen"]), ei = (0, Su.l)(), Ri = (0, Vu.d)(), mi = (0, YD.t)(), {
          t: Gi
        } = (0, ti.H)(), Ii = (0, el.p)((0, Ie.h)().hudElements, !0).join(), vi = !Ui || ((0, Pu.o)(ei) || !(0, Pu.h)(ei)) && !Ri, Pi = (0, Wi.useRef)(!1);
        if ((0, Wi.useLayoutEffect)((() => {
            if (Ui && "" !== Ii) return Di.h.dS(Qu.s), () => {
              Di.h.dS(Qu.s)
            }
          }), [Ui, Ii, vi, ui]), !vi) return null;
        const Zi = (0, Si.jsx)(dD, {
          hudId: "settings",
          glyph: (0, Si.jsx)(bl.e, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Gi("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Su.h.toggleFromKey(Pu.E)
          }
        });
        return (0, Si.jsxs)("div", {
          className: li()("LeftMenuButtons", {
            WithTitleBar: !Ui
          }),
          "data-holds-camera-keeper": Ui ? "" : void 0,
          onPointerDownCapture: () => {
            Pi.current = (0, hU.b)()
          },
          children: [Ui && Zi, !Ui && (0, Si.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [Zi, (0, Si.jsx)(QD, {
              logoFace: !1
            })]
          }), Ui && ui && (0, Si.jsx)(dD, {
            hudId: "menuChat",
            glyph: (0, Si.jsx)(Ni.e, {
              name: "comment-dots"
            }),
            name: Gi("general:chat"),
            noaAction: null,
            onClick: () => {
              Pi.current || (0, hU.i)()
            }
          }), Ui && WU.featureFlags.useSocialFeatures && (0, Si.jsx)(dD, {
            hudId: "social",
            glyph: (0, Si.jsx)(Ni.e, {
              name: "user-group"
            }),
            name: Gi("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Su.h.openPage(Mi.r.SOCIAL)
            },
            children: (0, Si.jsx)(zD.e, {})
          }), (0, Si.jsx)(dD, {
            hudId: "perspective",
            glyph: (0, Si.jsx)(Ni.e, {
              name: "video"
            }),
            name: Gi("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: ii => {
              (0, cU.e)(KU.u.Pov, ii.nativeEvent)
            }
          }), (0, Si.jsx)(dD, {
            hudId: "emotes",
            glyph: (0, Si.jsx)(Ni.e, {
              name: YD.j.icon
            }),
            name: Gi("general:emotes"),
            noaAction: YD.j.noaAction,
            onClick: YD.j.open
          }), !Ui && mi.map((ii => (0, Si.jsx)(dD, {
            hudId: null,
            glyph: (0, Si.jsx)(Ni.e, {
              name: ii.icon
            }),
            name: Gi("general:invite"),
            noaAction: ii.noaAction,
            onClick: ii.open
          }, ii.id)))]
        })
      })),
      OD = (0, Wi.memo)((function() {
        const ii = (0, si.e)();
        return (0, Si.jsx)(Si.Fragment, {
          children: ii.map(((ii, ui) => (0, Si.jsx)(vD, {
            className: "HeaderChip",
            text: ii
          }, ui)))
        })
      }));
    var tD = Ui(39201);
    const TD = (0, Wi.memo)((function(ii) {
      let {
        position: ui
      } = ii;
      return (0, VU.e)("experimentalNewHud") ? (0, Si.jsx)(qD, {
        position: ui
      }) : null
    }));

    function qD(ii) {
      let {
        position: ui
      } = ii;
      const {
        clientEscMenuOptions: Ui,
        sessionReplayRecording: ei,
        isTouchScreen: Ri
      } = (0, di.j)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), Wi = (0, si.o)("hideCoordinates"), {
        t: mi
      } = (0, ti.H)();
      return (0, tD.c)(Ui, Ri) !== ui ? null : (0, Si.jsxs)("div", {
        className: li()("HudInfo", {
          TopLeft: "topLeft" === ui,
          TopRight: "topRight" === ui,
          BottomLeft: "bottomLeft" === ui,
          Hotbar: "hotbar" === ui,
          Touch: Ri
        }),
        children: [(0, Si.jsx)("div", {
          className: li()("HudInfoSegment", {
            Hidden: !Ui.showFPS
          }),
          children: (0, Si.jsx)(kP, {
            show: Ui.showFPS,
            asText: ei,
            outlined: !0
          })
        }), !Wi && Ui.showCoordinates && (0, Si.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": mi("hudInfo:worldPosition"),
          children: [(0, Si.jsx)(Ni.e, {
            name: "globe"
          }), (0, Si.jsx)(VP, {
            outlined: !0
          })]
        }), !Wi && Ui.showChunkCoordinates && (0, Si.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": mi("hudInfo:chunk"),
          children: [(0, Si.jsx)(Ni.e, {
            name: "grid-2"
          }), (0, Si.jsx)(HP, {
            outlined: !0
          })]
        }), (0, Si.jsx)("div", {
          className: "HudInfoChips",
          children: (0, Si.jsx)(OD, {})
        })]
      })
    }
    const hD = (0, Wi.memo)((function(ii) {
      let {
        showChat: ui
      } = ii;
      const {
        isTouchScreen: Ui
      } = (0, di.j)(["isTouchScreen"]), ei = (0, Wi.useRef)(null), Ri = (0, Wi.useRef)(null), mi = (0, Wi.useRef)(null);
      return (0, Wi.useLayoutEffect)((() => {
        const ii = (0, lm.N)(ei.current, document.documentElement, lm.f),
          ui = (0, lm.N)(Ri.current, mi.current, "--chat-column-height");
        return () => {
          ii(), ui()
        }
      }), []), (0, Si.jsxs)(Si.Fragment, {
        children: [(0, Si.jsxs)("div", {
          className: lm.i,
          ref: ei,
          "data-holds-camera-keeper": Ui ? "" : void 0,
          children: [Ui && (0, Si.jsx)(QD, {
            logoFace: !1
          }), (0, Si.jsx)(sD, {
            showChat: ui
          })]
        }), (0, Si.jsx)("div", {
          className: "TopLeftElements",
          ref: Ri,
          "data-holds-camera-keeper": "",
          children: (0, Si.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: ui && (0, Si.jsx)(NU, {})
          })
        }), (0, Si.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: mi,
          children: (0, Si.jsx)(TD, {
            position: "topLeft"
          })
        })]
      })
    }));
    var gD = Ui(13269),
      rD = Ui(42625),
      kD = Ui(10450),
      jD = Ui(42631),
      nD = Ui(39276),
      VD = Ui(3983),
      HD = Ui(3430),
      ED = Ui(3469),
      fD = Ui.n(ED);
    const ND = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      yD = "EV_boolean",
      KD = "EV_double",
      cD = "EV_string",
      oD = "EV_doubleArr",
      FD = "EV_armour",
      xD = "EV_other",
      aD = "EV_cosmetics",
      AD = "OEV_boolean",
      MD = "OEV_int",
      bD = "OEV_double",
      JD = "OEV_string",
      wD = "OEV_stringArr",
      BD = "OEV_meshScaling",
      pD = "IV_int",
      LD = "IV_string",
      CD = "IV_doubleArr",
      iZ = "IV_double",
      uZ = "HV_int",
      UZ = "HV_slots",
      eZ = "EnvV_string",
      RZ = "EnvV_double",
      WZ = "EnvV_doubleArr",
      mZ = "EnvV_boolean",
      lZ = {
        type: cD,
        name: cD,
        position: oD,
        rotation: oD,
        scale: KD,
        speed: KD,
        jumping: yD,
        crouching: yD,
        cameraPitch: KD,
        armSwinging: yD,
        heldItemName: cD,
        heldItemEnchantmentTier: cD,
        pose: cD,
        followingEId: cD,
        ridingVehicleEId: cD,
        leaderboardTop: cD,
        meshKind: cD,
        meshOpts: cD,
        followingOffset: oD,
        shouldMatchFollowingEntityRotation: yD,
        meshOffset: oD,
        baseRenderHeading: KD,
        armour: FD,
        PP: xD,
        playerCustomisations: aD,
        variation: cD,
        metaInfo: cD,
        soundName: cD,
        volume: KD,
        refDistance: KD,
        maxHearDist: KD,
        rate: KD,
        aiState: cD,
        meshAttachments: cD,
        meshParticleSystems: cD,
        breaking: cD
      },
      GZ = {
        opacity: bD,
        zIndex: MD,
        overlayColour: JD,
        canSee: AD,
        meshScaling: BD,
        nameTagInfo: JD,
        multilineTextBox: JD,
        hasPriorityNametag: AD,
        ranks: wD,
        nameColour: JD,
        _isAlive: AD,
        _invisibleEffect: AD,
        _invincible: AD,
        killfeedColour: JD,
        hideNameSeed: MD,
        _glowingEffect: AD,
        lockHeadToBody: AD
      },
      IZ = {
        itemName: LD,
        amount: pD,
        position: CD,
        size: iZ,
        attributes: LD
      },
      vZ = {
        skyBox: eZ,
        fogColourOverride: eZ,
        fogChunkDistanceOverride: RZ,
        cameraTint: WZ,
        fogOnSkybox: mZ,
        fogBlockDistanceOverride: RZ
      },
      SZ = {
        type: "array",
        items: "double"
      },
      PZ = {
        type: "array",
        items: "int"
      },
      DZ = {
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
      ZZ = {
        type: "map",
        values: SZ
      };

    function XZ(ii, ui) {
      return {
        type: "record",
        name: ii,
        fields: [{
          name: "x",
          type: ui
        }]
      }
    }
    const QZ = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", XZ(AD, "boolean"), XZ(MD, "int"), XZ(bD, "double"), XZ(JD, "string"), XZ(wD, {
              type: "array",
              items: "string"
            }), XZ(BD, ZZ)]
          }]
        }
      },
      zZ = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", XZ(yD, "boolean"), XZ(KD, "double"), XZ(cD, "string"), XZ(oD, SZ), XZ(FD, DZ), XZ(xD, QZ), XZ(aD, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      YZ = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", XZ(pD, "int"), XZ(LD, "string"), XZ(iZ, "double"), XZ(CD, SZ)]
          }]
        }
      },
      dZ = {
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
      sZ = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", XZ(uZ, "int"), XZ(UZ, dZ)]
        }]
      },
      OZ = {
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
      tZ = {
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
      TZ = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", XZ(eZ, "string"), XZ(RZ, "double"), XZ(WZ, SZ), XZ(mZ, "boolean")]
          }]
        }
      },
      qZ = [{
        name: "DP",
        type: "record",
        fields: [{
          name: "pos",
          type: PZ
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
          type: PZ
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
      hZ = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Hi",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "yi",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Ki",
              type: ["null", "string", SZ],
              default: null
            }, {
              name: "ci",
              type: ["null", "double"],
              default: null
            }, {
              name: "oi",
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
          name: "ke",
          type: "string"
        }, {
          name: "je",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "ne",
          type: "double"
        }, {
          name: "Ve",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "RU",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: SZ
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "tU",
          type: "string"
        }, {
          name: "iR",
          type: ["null", "double"],
          default: null
        }, {
          name: "uR",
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
          name: "ER",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "fR",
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
      gZ = [{
        name: "position",
        type: SZ
      }, {
        name: "direction",
        type: SZ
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

    function rZ() {
      const ii = [{
        name: "entities",
        type: {
          type: "map",
          values: zZ
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: YZ
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: gZ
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
              items: sZ
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", OZ],
        default: null
      }];
      return ii.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "tU",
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
      }), ii.push({
        name: "uiElements",
        type: tZ
      }, {
        name: "environment",
        type: TZ
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: qZ
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: hZ
        }
      }), ii
    }
    const kZ = {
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
                name: "xS",
                type: "int"
              }, {
                name: "position",
                type: SZ
              }, {
                name: "direction",
                type: SZ
              }, {
                name: "easing",
                type: SZ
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
    let jZ;

    function nZ(ii) {
      if (9 === ii) return jZ ??= (ui = [{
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
            name: "ZP",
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
              type: PZ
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
            fields: rZ()
          }
        }
      }, kZ], fD().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: ui
      }, {
        rS: Object.create(null)
      })), jZ;
      var ui
    }
    var VZ = Ui(42634);
    let HZ, EZ, fZ, NZ;
    const yZ = 12;
    var KZ, cZ;
    const oZ = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", null, 91, 8191, 88, 13, 14, 2, 3, !1, 1023, 65536, 10, 55296, 56320, 16, 128, 31, 15, 18, 192, 224, 240, 127, 132, 4, !0, 133, 134, 129, 5, 11, 9];

    function FZ(ii) {
      return typeof MX !== oZ[5] && MX ? (new MX).decode(new bX(ii)) : typeof JX !== oZ[5] && JX ? JX.from(ii).toString("utf-8") : pX(ii)
    }

    function xZ() {}

    function aZ() {
      aZ = function() {}
    }
    var AZ, MZ;
    aZ(KZ = {}, cZ = ["dWc4MsI40<lr@rR=<%*I[KvPe;C4Gr%8DEZ24PX/#KaF+`N8PeV2%", "%VAKl+[B&i>Pk$[IN5>IW3OjvkK4vcS&O$k~`LPHi,", '3CG:6Qj"1', "4o9j4kuXl5!jzr4c&d(oVHfVn%", 'G7N3kE%}GB{6(P{A[$"2Xgb"idKovhi"C2GIenY#$', "#pH`K=JJPiq,}r<mGzEZpS}%hKB!`ww5Rj1},", "i0AyXO)E:B1KYBm>e]4JmUU_`iQ%%1^<{2ztYH|^)7N", 'y]"JFz8J]7VtYcb/}x', "FW{*rg8yr71@lPxau];3h@jHN5!Q9OSVd$.y/Yu4AB&B;@#=s${ZN", "qE)K{ki}zi:RmYEA%TJtN+D%FH.Ly|{[wTl**}iBU|mB4N!En2R*)QGf?", "<Z3o<dc%4~R%&1~IEF*8mv3f*;", '{`f4dHsf{w]$#k/u"2fI`F2#', "&kiKcn|zHbCHMUp7`%/K,gU>/ByLc=^", "X0^.w[BAuiiDSY)8MV5}n*R_Sifp2STreCwKy", ",N$Z&TE%G_+r_[tv6Vt`Uz*_n%9*#", "}5w.>+3J;|%yUBxat0+Nu:y[OH[3.`9&QENm]z!vG_v3kk!85VrmR}X/9|P*x", "tT?Q1O|fYDCrUz(VV$zQ7PQB~C%@#", "r>c4HtMA4to:6FQN.>oKr", "C7/m*PZ[&iQo[YCy0es::P>4u_1{sU$]", "_T%m6TgvnUy3x$pA<%YJzE4rJi,~QUxyXUgb0F4r:C;$,gya", "l:jZ]z3}*UDoDguIHC_4Jz%f#HF8:[v%9x", "#2ShYz0Be|*[TBVI`>0*~c1bPB.LF`M<s=bI5cV,_Clz5wkvd042geZ%u_j|#", "N2.mb3x", '"Z,~1P2#QU$KYz>[pETJKb<_vK}`HcAE!KP`U3cy`', "&5>~j@u4aURZ)$</nKWKbSifH,BDH|lvg?IQd3x", "#HVK5TOd[27XkA<mn$$**FUYyHq&Ic,", "<HV?.o{sg2A7WF,", ".wV2AgU>rC207[~5", "FWIKGQLd>UkHLN<5+eTo4[_rfDKsMT2", ">W<>nBG,q_L#vz3c;%v>;gpALDORn3ar#v[~+Q/4Riu$@P=r.k$", "TWJ4ggAfc_.", '0"<ZNUq>ww(%5U~rwZJ*k3p,kCf~*k@V+?pjkjO#', "Y2q`1kp?!_F4?=+/~}?te@zJ2|F46g`%hK+IK3SB}C[PWP+v", "x!{ZrJ{Bc_k", "f07ZB3sJs%15JgK//7#mB*6[;U>QY@E=,Z<>kbx", "07,>kF#bk;)[BO;ccCm>iBs}b<@Do6+8;0u2", "n0b8^kDBJ2>4sw/c6?J}iu,B#p!Ed`GV(jxXe0,f,|2nE_ky]5y8azkAH%K", 'sr[}PL{[{w38Jw!mn:qoHkt_kW<$qcx"r"v>df=H{KuFq|[AFV$', ")CC:Xht/H,(#imJEZ2Y2==j+F,3;&n?", "F$f4<(.O8C}#I|?%`dhZ#O:j8Wk%Y@$]Fd!~N", "5>j>&hwYMW}stw4=P0z8$GO49C%LImvyA2s?KSk%hK_X.1QNu,@ZAgJf`", ":;k>RL%JVW3`d3Rri=G4*hIvW,RbwNuc`pwKOJ@Vw!p:hr/cNWEZ1LNA1", "qeg^JzUPl567k$;", "MV^?{O3}fDg&e6Ca@8PIJ@<>{d^3oosE2T#", '3"{jwQx', '"Zh3GPrY1_3R)AyA~oztl:@ffw]7hrZ7dWSI6[CBOwS*0$`]O|6.ys<_U^', "3e,tc+uvj,RDo3U77fu:{}),JKk%~15Ez7IoJu/4C;cIm{", ":7,}$bAA7%&~Y|</WIK4:Fc,M|a~Sg!8[}I`PEFB:7GdxTeukTWjLQ7#", "$wQ*yK(%RdFv(PvrOeNj[+8^Y^q,anG63a$*}c<bu5h88$", "N}amxSg#B;", "h5r?m(aVqi,_U|P=B70>Ot2Pow9^;h+m", "qzOZWf*Hn;a!kU!vJW.mkSbXX;cJLc)v(8$", "UFY8BB[,7H4K9FJ8;,j>Esf,37ZQVUEA>KktnSe#7,", "^}J}1E9#x!d*R@yav,PN2L_rQb63(Nd84>zt5ht41", '["x.#FBy?<3zx', ":|f`SUSGaC`?<|&E=004{G@E{KH|K=ya7jS}e0gL:75Fw{ma", 'Z?^Kkz)E#%qZh_M<_wqouY:>ok2"#', 'B2):1Fe#F2$n^w;rv}"2qcBB95HU#', 'z5Sh5g+vX;#6uzr"9;!IejjXP<P*H@^II0YQ:P>/i%Q;bkl[Qx', "jW?.mT?%DBxy<{SEy,.mtfff(b1nvNZA|#", '?"(Tq.>/>|w5PF[cu=9?xE0Bp,cFtcYNpC_I.0*j=_u', "&fGQ_[!_iHPbtBsuxVH8_hm/W,l>n[u=IkoZ^hF%HDhUn[V%9W>`~C/_C;", "lCetB3kA7%#=76`]pE5*whNA4", "l7aj;hFGN|tQpPK8?#", "rk6yBBmOzi|LnFCy&fPhDB&G278m<cxaSF#", "fCY8V@hy7kBo#", "U=8~mUkAQDA5AYy7OW#", "F?hZ1b}A%kboB=v76TEXenP4MW,L^T]<%23:VHp}JiI5yn3<kEZ?", "c$2yBB|^>pTsx", 'M"145(+dHH#m`muA$%w2CSo<b<[E_kJVI#', "KFL:=V*4HD#3o=:<bjg>}F;<N5q*P3=Ia]{", "$osj~})E*CosJ`WAnT~>UbU/wH;5Hz:<", 'd$:?&P=4PK8QEr{"Z]N3xFc,K_%P}N"V+5Zy]K94U54n]{{A', "tEAy<gq4T_", "1]+IOQ%JZHa!26,5JIxy1[n/uBir/3yyTx", 'eIw2E()VC^v3QAFm4>0>>JH_n;KQ0w$yH"Z2q.[i27|Wvz3<tK4JLd>>:|K', 'P"32Xc[AIHX%sTi[GjJ>TOpB27$3M3=rr09Zgh0G?', "v>$Z4haJjkFPUwLV%TyQld?J4", "|dv*.(I>F!{y#", "SE&48v(f*|yA:`2N|,T2!U=4A7i`13q>RjYoMD1<7%l>^$nyI,Qb{kx", '(j1tmU%^?_J4jz)aw=_41t(Jb<Q`XN"8dUM}5hciHbAmtzW"zeO?Jux', "[?):VX^y8|mt>36N|HSI%O0,i%%PLv^", "&k_~GeL_M7+*%{Ua", "B7PTXgbvKByA/60ypFyI5", "+W(:u:6A=KB|{ru<%wkbcYx", '804KmUNGV5q*8mC>v?c8.U!<{d,"`gZa~]S>wQkAvkMCi$', 'w,j^vn#rTB),8UH>}=QN"h"#7,fparz%hVV?%O`a}7SR;U&8Y=|QCEx', "XjYJmvkAkD.3>3,54}P~4Cp?]|#?|n|5/VbtrJ7rEH;0!6p=oT/j1}6Ab<m", 'M,7(fBd+Sis#+A9""0{', "v$#j9+e<UC?n#", '0K.ZIn{G7d3:rn`c>W^($E~[A_Xsw|qEc"x(XgvdHH;X#', "ydm}5U%fWHELiURI", '$KY`"({^[<i:bk{%SzqK`FdHt_nsZTaNy#', "o$KJ]nA{9Cqz0F#[dTnJ>+B%^~EIBO7m`KP8kL9#", "6VQNe0&^BCs%7[?c9;0bh@m>/C,5AUXu7HzQH}x", "W2)21bIO0i;5coGVvN|t!PX#1~wB.FT=Yj1hm+ev.HA", "s=#m`kx^.wlNJw==px", 'AT>8<(2<<2Rs*Ak"L=#jqgysv2Vtn3?=dK1QkFyAbKPs2ON/o?jb6d9dN|', "P5t8tBDyjK|Xcn7u]]F2h00GF%;yW3[As;@ZyK}AywEIb3e<xHQN.Kx", "C:!I*d/_K_:&E=fNt73KLP7Y4_+*[$", 'b2b~bSNGmU|"AT4%Sx', '#Ve4~GJGx,oQv|[rr")?Pb!Pq_"@"NpyGe/Xg(,ffH6L4cXuY2+ITL[y`', "=TUb|O1#", ":7pwLL/l", "i$qNi|2T", '.1MdA"4T', "j]H5d", "`aL/A,8l", ".*_LMojO", "D!IZWFmn", "bb*@K", "?qLvYc2z", "4dw_CGUs", "<>SW$g7s", "cF_)dqH", "K)De{Wns", ')h[t"XNs', "T6S&;G}s", "T6T_)", 'UBj%p!)wS|m;nh{"sBWThXM', "T)P[.$B~}G_1lvXQn*7(2B@!KpysN9r", "l?NJ$GbXeZAujVKF/?EHV<:", "at6(OJp5TIKf@Q&=~o<`ZphyD*0}S_L", "ZTcdRAzr7x@~Cg9t<B=#szJ$&`(fIOy", "dvzs$:fSW7Jjsm(=BMz5sEUS:d7", "JD`vs/#", ",|Bsjt3G", "2d7g", "%2n61m9l", "e5r9Z%JM", "6%xs=8XM", "&9)Dn", "BpYm", "NpxsT0uM", "w96q", "Gpc1`2kM", "dv_i19}P", ",I)z", "/v;eYY|4", "^6o#3;i4", "zEJGJ&:3", "][IT5WxB", "eL#Q", "<Ixob:La", "Da#w12zj", "`/+^CPq;", "7dL^=S.q&R[EJT69y{]@ppK<3U5+sM693cFa3y7}G4+%~|ydMdzI@", "uM`+;=~smS/J[1{)peHN..Zj:&xU}z{)JcAklldap;/%3w[!9(", ".p4uAM(K", "r#4Fs#/K", "=db]f8/K", "xd|ZQ8>z", "iY,uE9?z", ")06K"]), aZ(AX = function() {
        var ii, ui, Ui, ei = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        aZ(ii = void 0, ui = []);
        try {
          aZ(ii = Object, ui[oZ[11]]("".__proto__.constructor.name))
        } catch (bX) {}
        ii: for (Ui = oZ[0]; Ui < ei[oZ[4]]; Ui++) try {
          var Ri;
          for (ii = ei[Ui](), Ri = oZ[0]; Ri < ui[oZ[4]]; Ri++)
            if (typeof ii[ui[Ri]] === oZ[5]) continue ii;
          return ii
        } catch (bX) {}
        return ii || this
      }() || {}, MX = AX.TextDecoder, bX = AX.Uint8Array, JX = AX.sS, wX = AX.String || String, BX = AX.Array || Array, pX = function() {
        var ii, ui, Ui = new BX(oZ[27]);
        return aZ(ii = wX[oZ[8]] || wX.fromCharCode, ui = []),
          function(ei) {
            var Ri, Wi, mi, li;
            for (aZ(Wi = void 0, mi = ei[oZ[4]], ui[oZ[4]] = oZ[0]), li = oZ[0]; li < mi;) aZ(Wi = ei[li++], Wi <= oZ[34] ? Ri = Wi : Wi <= 223 ? Ri = (Wi & oZ[28]) << oZ[7] | ei[li++] & oZ[6] : Wi <= 239 ? Ri = (Wi & oZ[29]) << oZ[10] | (ei[li++] & oZ[6]) << oZ[7] | ei[li++] & oZ[6] : wX[oZ[8]] ? Ri = (Wi & oZ[9]) << oZ[30] | (ei[li++] & oZ[6]) << oZ[10] | (ei[li++] & oZ[6]) << oZ[7] | ei[li++] & oZ[6] : (Ri = oZ[6], li += oZ[19]), ui[oZ[11]](Ui[Ri] || (Ui[Ri] = ii(Ri))));
            return ui.join("")
          }
      }()),
      function(ii) {
        typeof KZ[ii] === oZ[5] ? KZ[ii] = function(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li;
          for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
            var Gi = 'x#{$`1?4^2~;,_|w67%<5!&"ArNm8>yIZ.Ev[=cuV/a]MefYFohjJbKtDdBUknCHiWpR0PzT3:}XQ*(LsO@gS+Gq)9l'.indexOf(ui[li]);
            if (Gi !== -oZ[1])
              if (mi < oZ[0]) mi = Gi;
              else {
                aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                do {
                  aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                } while (Wi > oZ[9]);
                mi = -oZ[1]
              }
          }
          return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
        }(cZ[ii]) : KZ[ii]
      }(102), (() => {
        function ii(ii) {
          return typeof KZ[ii] === oZ[5] ? KZ[ii] = function(ii) {
            var ui, Ui, ei, Ri, Wi, mi, li;
            for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
              var Gi = 'OlTYAk%w?s=B7v!]gS2{&foXU>dJRG*jNHaq3LW_;}+hQ~@P)bu8:1D/CiV^4ZI(FEr,$"5t#.6z0|`ex<mMnpy9c[K'.indexOf(ui[li]);
              if (Gi !== -oZ[1])
                if (mi < oZ[0]) mi = Gi;
                else {
                  aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                  do {
                    aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                  } while (Wi > oZ[9]);
                  mi = -oZ[1]
                }
            }
            return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
          }(cZ[ii]) : KZ[ii]
        }
        ii(103) + "8" in xZ && function() {
          const ii = require("big-integer");
          class ui {
            static randomPrime(ui) {
              const Ui = ii.one.shiftLeft(ui - oZ[1]),
                ei = ii.one.shiftLeft(ui).prev();
              for (; oZ[37];) {
                let ui = ii.randBetween(Ui, ei);
                if (ui.isProbablePrime(256)) return ui
              }
            }
            static generate(ui) {
              const Ui = ii(65537);
              let ei, Ri, Wi;
              do {
                aZ(ei = this.randomPrime(ui / oZ[18]), Ri = this.randomPrime(ui / oZ[18]), Wi = ii.lcm(ei.prev(), Ri.prev()))
              } while (ii.gcd(Ui, Wi).notEquals(oZ[1]) || ei.minus(Ri).abs().shiftRight(ui / oZ[18] - 100).isZero());
              return {
                e: Ui,
                n: ei.multiply(Ri),
                d: Ui.modInv(Wi)
              }
            }
            static encrypt(ui, Ui, ei) {
              return ii(ui).modPow(ei, Ui)
            }
            static decrypt(ui, Ui, ei) {
              return ii(ui).modPow(Ui, ei)
            }
            static encode(ui) {
              const Ui = ui.split("").map((ii => ii.charCodeAt())).join("");
              return ii(Ui)
            }
            static decode(ii) {
              const ui = ii.toString();
              let Ui = "";
              for (let ei = oZ[0]; ei < ui.length; ei += oZ[18]) {
                let ii = Number(ui.substr(ei, oZ[18]));
                ii <= 30 ? (Ui += String.fromCharCode(Number(ui.substr(ei, oZ[19]))), ei++) : Ui += String.fromCharCode(ii)
              }
              return Ui
            }
          }
          module.exports = ui
        }();
        const ui = oZ[26],
          Ui = ii(104) + ii(105) + ii(106),
          ei = [oZ[0], oZ[1], oZ[18], oZ[19]].map((ui => {
            ii(107) + "7" in xZ && function() {
              var ii = function(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li = oZ[0];
                for (aZ(ui = {}, Ui = oZ[0], ei = oZ[0], Ri = oZ[0], Wi = ii.length), mi = oZ[0]; mi < Wi; mi++) {
                  var Gi;
                  for (aZ(ui = {}, Ui = oZ[0], ei = oZ[1]), Gi = mi + oZ[1]; Gi < Wi; Gi++) ii[mi].x !== ii[Gi].x || ii[mi].y !== ii[Gi].y ? (ui[Ri = ii[mi].y === ii[Gi].y ? Number.MAX_SAFE_INTEGER : (ii[mi].x - ii[Gi].x) / (ii[mi].y - ii[Gi].y)] || (ui[Ri] = oZ[0]), aZ(ui[Ri]++, Ui = Math.max(Ui, ui[Ri]))) : ei++;
                  aZ(Ui += ei, li = Math.max(li, Ui))
                }
                return li
              };
              console.log(ii)
            }();
            let ei = oZ[0];
            for (let Ri = oZ[19]; Ri >= oZ[0]; Ri--) {
              function Wi(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li;
                for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                  var Gi = 'uOn3E@Vy+=|g[;ibhB_<z]9!ra)5HKdteXqs2NfWm,G76ApF/(w1IZD.lRx>T}"8?%J:*S4YLPUjo$c`MvC&k0{Q~^#'.indexOf(ui[li]);
                  if (Gi !== -oZ[1])
                    if (mi < oZ[0]) mi = Gi;
                    else {
                      aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                      do {
                        aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                      } while (Wi > oZ[9]);
                      mi = -oZ[1]
                    }
                }
                return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
              }

              function mi(ii) {
                return typeof KZ[ii] === oZ[5] ? KZ[ii] = Wi(cZ[ii]) : KZ[ii]
              }
              mi(108), ei = ei << oZ[2] | Ui[mi(109) + mi(110)](ui * oZ[36] + Ri)
            }
            return ei >>> oZ[0]
          })),
          Ri = (ii, ui) => {
            function Ui(ii) {
              return typeof KZ[ii] === oZ[5] ? KZ[ii] = function(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li;
                for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                  var Gi = '#z3"^pdX(AO5ro]2uTW@.x`M~4n06YmH[/NgZQSD),%wh?E;|vG7=V&tRqI_*9fK}y1+U{b8jcB<$>lLs!kPCaJFi:e'.indexOf(ui[li]);
                  if (Gi !== -oZ[1])
                    if (mi < oZ[0]) mi = Gi;
                    else {
                      aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                      do {
                        aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                      } while (Wi > oZ[9]);
                      mi = -oZ[1]
                    }
                }
                return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
              }(cZ[ii]) : KZ[ii]
            }
            return Ui(111) + "h" in xZ && function() {
              function ii(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li, Gi = 'YjG"LWmhgMJDbARdVkEwxi*:K2=Z3nBsT{Q%Xo1P|S/#yfrpNc^qzIv$Cl0aF,4H6+eU@>]Ot8;7!~&}?9<(._[)`u5';
                for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                  var Ii = Gi.indexOf(ui[li]);
                  if (Ii !== -oZ[1])
                    if (mi < oZ[0]) mi = Ii;
                    else {
                      aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                      do {
                        aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                      } while (Wi > oZ[9]);
                      mi = -oZ[1]
                    }
                }
                return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
              }

              function ui(ui) {
                return typeof KZ[ui] === oZ[5] ? KZ[ui] = ii(cZ[ui]) : KZ[ui]
              }! function(ii) {
                var ui, ei, Ri, Wi = String.fromCharCode;

                function mi(ii) {
                  var ui, Ui, ei, Ri, Wi = [];
                  for (aZ(ui = oZ[0], Ui = ii.length, ei = void 0, Ri = void 0); ui < Ui;) aZ(ei = ii.charCodeAt(ui++), ei >= oZ[24] && ei <= 56319 && ui < Ui ? (64512 & (Ri = ii.charCodeAt(ui++))) == oZ[25] ? Wi.push(((ei & oZ[21]) << oZ[23]) + (Ri & oZ[21]) + oZ[22]) : (Wi.push(ei), ui--) : Wi.push(ei));
                  return Wi
                }

                function li(ii) {
                  var ui, Ui, ei, Ri = ii.length;
                  for (aZ(ui = -oZ[1], Ui = void 0, ei = ""); ++ui < Ri;)(Ui = ii[ui]) > 65535 && aZ(Ui -= oZ[22], ei += Wi(Ui >>> oZ[23] & oZ[21] | oZ[24]), Ui = oZ[25] | Ui & oZ[21]), ei += Wi(Ui);
                  return ei
                }

                function Gi(ii) {
                  if (ii >= oZ[24] && ii <= 57343) {
                    function ui(ii) {
                      var ui, Ui, ei, Ri, Wi, mi, li, Gi = 'Hhs4Zm*1tke%7DoFNAbwa@G`I)?(8fqc_M6lOp3Qn{Bd=+,xU[y>S&}Pv592.KrR|z^$jJECgL;TVWuYX~/!<]0:"#i';
                      for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                        var Ii = Gi.indexOf(ui[li]);
                        if (Ii !== -oZ[1])
                          if (mi < oZ[0]) mi = Ii;
                          else {
                            aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                            do {
                              aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                            } while (Wi > oZ[9]);
                            mi = -oZ[1]
                          }
                      }
                      return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                    }

                    function Ui(ii) {
                      return typeof KZ[ii] === oZ[5] ? KZ[ii] = ui(cZ[ii]) : KZ[ii]
                    }
                    throw Error(Ui(112) + Ui(113) + Ui(114) + ii.toString(oZ[26]).toUpperCase() + (Ui(115) + Ui(116) + Ui(117) + Ui(118)))
                  }
                }

                function Ii(ii, ui) {
                  return Wi(ii >> ui & oZ[6] | oZ[27])
                }

                function vi(ii) {
                  var ui;
                  return (4294967168 & ii) == oZ[0] ? Wi(ii) : (ui = "", (4294965248 & ii) == oZ[0] ? ui = Wi(ii >> oZ[7] & oZ[28] | oZ[31]) : (4294901760 & ii) == oZ[0] ? aZ(Gi(ii), ui = Wi(ii >> oZ[10] & oZ[29] | oZ[32]), ui += Ii(ii, oZ[7])) : (4292870144 & ii) == oZ[0] && aZ(ui = Wi(ii >> oZ[30] & oZ[9] | oZ[33]), ui += Ii(ii, oZ[10]), ui += Ii(ii, oZ[7])), ui += Wi(ii & oZ[6] | oZ[27]))
                }

                function Si(ii) {
                  var ui, Ui, ei, Ri, Wi = mi(ii);
                  for (aZ(ui = Wi.length, Ui = -oZ[1], ei = void 0, Ri = ""); ++Ui < ui;) aZ(ei = Wi[Ui], Ri += vi(ei));
                  return Ri
                }

                function Pi() {
                  var ii;
                  if (Ri >= ei) {
                    function Wi(ii) {
                      var ui, Ui, ei, Ri, Wi, mi, li, Gi = 'M07_z|}y/$."I8rb2U#xp*V?wDP]tfWT%&n{gJdiBl1Q9o+Nvs^GC~3FH[aLZh@S6mKk,AORec)5!(:>;u4jX<`EYq=';
                      for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                        var Ii = Gi.indexOf(ui[li]);
                        if (Ii !== -oZ[1])
                          if (mi < oZ[0]) mi = Ii;
                          else {
                            aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                            do {
                              aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                            } while (Wi > oZ[9]);
                            mi = -oZ[1]
                          }
                      }
                      return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                    }

                    function mi(ii) {
                      return typeof KZ[ii] === oZ[5] ? KZ[ii] = Wi(cZ[ii]) : KZ[ii]
                    }
                    throw Error(mi(119))
                  }
                  if (aZ(ii = ui[Ri] & oZ[3], Ri++), (ii & oZ[31]) == oZ[27]) return ii & oZ[6];
                  throw Error(Ui(120))
                }

                function Di() {
                  var ii, Ui, Wi, mi, li;

                  function Ii(ii) {
                    var ui, Ui, ei, Ri, Wi, mi, li, Gi = '6~4_}RO/5LlMe><|hdb=$NcXSo;Pj8TtsY1*]ik)v?,3ZA{.Qg7xqIJB[rFm2KUCWwp%(unEy`f+:V9^H!az@&DG0#"';
                    for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                      var Ii = Gi.indexOf(ui[li]);
                      if (Ii !== -oZ[1])
                        if (mi < oZ[0]) mi = Ii;
                        else {
                          aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                          do {
                            aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                          } while (Wi > oZ[9]);
                          mi = -oZ[1]
                        }
                    }
                    return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                  }

                  function vi(ii) {
                    return typeof KZ[ii] === oZ[5] ? KZ[ii] = Ii(cZ[ii]) : KZ[ii]
                  }
                  if (aZ(ii = void 0, Ui = void 0, Wi = void 0, mi = void 0, li = void 0), Ri > ei) {
                    function Si(ii) {
                      var ui, Ui, ei, Ri, Wi, mi, li, Gi = ':Ma1qZr>;R!Fh*iz,l@#$.6]X{TDd5EHJ[jKmC0)?|k(gOsB9/xp7~vfy4t_QVLe8A"=UnYW}obSGcw3u&IN<2^P%+`';
                      for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                        var Ii = Gi.indexOf(ui[li]);
                        if (Ii !== -oZ[1])
                          if (mi < oZ[0]) mi = Ii;
                          else {
                            aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                            do {
                              aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                            } while (Wi > oZ[9]);
                            mi = -oZ[1]
                          }
                      }
                      return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                    }

                    function Di(ii) {
                      return typeof KZ[ii] === oZ[5] ? KZ[ii] = Si(cZ[ii]) : KZ[ii]
                    }
                    throw Error(Di(121))
                  }
                  if (Ri == ei) return oZ[20];
                  if (aZ(ii = ui[Ri] & oZ[3], Ri++), (ii & oZ[27]) == oZ[0]) return ii;
                  if ((ii & oZ[32]) == oZ[31]) {
                    if (aZ(Ui = Pi(), li = (ii & oZ[28]) << oZ[7] | Ui), li >= oZ[27]) return li;
                    {
                      function Zi(ii) {
                        var ui, Ui, ei, Ri, Wi, mi, li, Gi = ',)?1>*|&`{xgLbcZladhO7Be5R~+:PUY(nSk9=VztHA;w8[juQI<mN4!C]%Ko_.DT0fXqv"#EMpGJF@i}yr6s32/^$W';
                        for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                          var Ii = Gi.indexOf(ui[li]);
                          if (Ii !== -oZ[1])
                            if (mi < oZ[0]) mi = Ii;
                            else {
                              aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                              do {
                                aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                              } while (Wi > oZ[9]);
                              mi = -oZ[1]
                            }
                        }
                        return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                      }

                      function Xi(ii) {
                        return typeof KZ[ii] === oZ[5] ? KZ[ii] = Zi(cZ[ii]) : KZ[ii]
                      }
                      throw Error(Xi(122))
                    }
                  }
                  if ((ii & oZ[33]) == oZ[32]) {
                    if (aZ(Ui = Pi(), Wi = Pi(), li = (ii & oZ[29]) << oZ[10] | Ui << oZ[7] | Wi), li >= 2048) return Gi(li), li;
                    {
                      function Qi(ii) {
                        var ui, Ui, ei, Ri, Wi, mi, li, Gi = '|uv_"`^9#1+NyEws:ZYJR8aPr!<XLKked5I2bt,jT)HF}?qW>gx=%V{U;[.@BOh&7(~Gm*n/M]zDASC6f$pc043Qiol';
                        for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                          var Ii = Gi.indexOf(ui[li]);
                          if (Ii !== -oZ[1])
                            if (mi < oZ[0]) mi = Ii;
                            else {
                              aZ(mi += Ii * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                              do {
                                aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                              } while (Wi > oZ[9]);
                              mi = -oZ[1]
                            }
                        }
                        return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                      }

                      function zi(ii) {
                        return typeof KZ[ii] === oZ[5] ? KZ[ii] = Qi(cZ[ii]) : KZ[ii]
                      }
                      throw Error(zi(123))
                    }
                  }
                  if ((248 & ii) == oZ[33] && (aZ(Ui = Pi(), Wi = Pi(), mi = Pi(), li = (ii & oZ[9]) << oZ[30] | Ui << oZ[10] | Wi << oZ[7] | mi), li >= oZ[22] && li <= 1114111)) return li;
                  throw Error(vi(124))
                }

                function Zi(ii) {
                  var Ui, Wi;
                  for (aZ(ui = mi(ii), ei = ui.length, Ri = oZ[0], Ui = [], Wi = void 0);
                    (Wi = Di()) !== oZ[20];) Ui.push(Wi);
                  return li(Ui)
                }
                aZ(ui = void 0, ei = void 0, Ri = void 0), aZ(ii.version = Ui(125), ii.encode = Si, ii.decode = Zi)
              }(typeof exports === ui(126) + ui(oZ[34]) ? this.utf8 = {} : exports)
            }(), ii << ui | ii >>> 32 - ui
          },
          Wi = (ii, ui, Ui, ei, Wi) => {
            aZ(ii[ui] += ii[Ui], ii[Wi] = Ri(ii[Wi] ^ ii[ui], oZ[26]), ii[ei] += ii[Wi], ii[Ui] = Ri(ii[Ui] ^ ii[ei], oZ[10]), ii[ui] += ii[Ui], ii[Wi] = Ri(ii[Wi] ^ ii[ui], oZ[2]), ii[ei] += ii[Wi], ii[Ui] = Ri(ii[Ui] ^ ii[ei], oZ[9]))
          };
        NZ = (Ui, Ri, mi, li) => {
          function Gi(ii) {
            return typeof KZ[ii] === oZ[5] ? KZ[ii] = function(ii) {
              var ui, Ui, ei, Ri, Wi, mi, li;
              for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                var Gi = 'HrMAqilTDFmaEQepIRNScYXGfOkhZnBdsLbtC6ujWKV*g_J{oP+^&?98!#3;5[~,(vwxyz$%|.04=1`</2")}>@]7:U'.indexOf(ui[li]);
                if (Gi !== -oZ[1])
                  if (mi < oZ[0]) mi = Gi;
                  else {
                    aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                    do {
                      aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                    } while (Wi > oZ[9]);
                    mi = -oZ[1]
                  }
              }
              return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
            }(cZ[ii]) : KZ[ii]
          }
          ii(oZ[27]) + "i" in xZ && function() {
            var ii;

            function ui() {}
            aZ(ii = function(ii, Ui) {
              var ei, Ri, Wi, mi, li, Gi = oZ[0];
              for (aZ(ei = oZ[0], Ri = new ui(oZ[0]), Wi = Ri, mi = ii, li = Ui); mi !== oZ[12] || li !== oZ[12];) aZ(ei = (mi ? mi.val : oZ[0]) + (li ? li.val : oZ[0]) + Gi, Gi = Math.floor(ei / oZ[23]), Wi.next = new ui(ei % oZ[23]), Wi = Wi.next, mi = mi ? mi.next : oZ[12], li = li ? li.next : oZ[12]);
              return Gi && (Wi.next = new ui(Gi)), Ri.next
            }, console.log(ii))
          }();
          const Ii = new DataView(Ri[Gi(oZ[40])], Ri[Gi(130) + Gi(131)], yZ),
            vi = new Uint32Array(ui);
          aZ(vi[Gi(oZ[35])](ei), vi[Gi(oZ[35])](Ui, oZ[36]), vi[oZ[16]] = Ii[Gi(oZ[38]) + Gi(oZ[39])](oZ[0], oZ[37]), vi[oZ[17]] = Ii[Gi(oZ[38]) + Gi(oZ[39])](oZ[36], oZ[37]), vi[oZ[29]] = Ii[Gi(oZ[38]) + Gi(oZ[39])](oZ[2], oZ[37]));
          const Si = new Uint32Array(ui),
            Pi = new Uint8Array(Si[Gi(oZ[40])]);
          for (let Di = oZ[0], Zi = mi; Di < li[Gi(135)]; Di += ui * oZ[36], Zi++) {
            function Xi(ii) {
              var ui, Ui, ei, Ri, Wi, mi, li;
              for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                var Gi = 'mPa.p17t0Qz2H~[Ij/Syx)Z<=XL^wK,J(q9_dAW|R>f};B!eGFlOU"M$hkCsDnE`#c*g3]NvTriuYob+4:6@?58%V&{'.indexOf(ui[li]);
                if (Gi !== -oZ[1])
                  if (mi < oZ[0]) mi = Gi;
                  else {
                    aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                    do {
                      aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                    } while (Wi > oZ[9]);
                    mi = -oZ[1]
                  }
              }
              return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
            }

            function Qi(ii) {
              return typeof KZ[ii] === oZ[5] ? KZ[ii] = Xi(cZ[ii]) : KZ[ii]
            }

            function zi() {
              var ii;
              aZ(ii = function(ui, Ui, ei, Ri, Wi, mi, li) {
                var Gi = oZ[20];
                return mi >= ei.length ? oZ[37] : void 0 !== li["" + Ri + Wi + mi] ? li["" + Ri + Wi + mi] : (ei[mi] === ui[Ri] && ei[mi] === Ui[Wi] ? Gi = ii(ui, Ui, ei, Ri + oZ[1], Wi, mi + oZ[1], li) || ii(ui, Ui, ei, Ri, Wi + oZ[1], mi + oZ[1], li) : ei[mi] === ui[Ri] ? Gi = ii(ui, Ui, ei, Ri + oZ[1], Wi, mi + oZ[1], li) : ei[mi] === Ui[Wi] && (Gi = ii(ui, Ui, ei, Ri, Wi + oZ[1], mi + oZ[1], li)), li["" + Ri + Wi + mi] = Gi, Gi)
              }, console.log((function(ui, Ui, ei) {
                return ei.length !== ui.length + Ui.length ? oZ[20] : ii(ui, Ui, ei, oZ[0], oZ[0], oZ[0], {})
              })))
            }
            Qi(136) in xZ && zi(), aZ(vi[oZ[10]] = Zi, Si[Qi(137)](vi));
            for (let di = oZ[0]; di < oZ[23]; di++) aZ(Wi(Si, oZ[0], oZ[36], oZ[2], oZ[10]), Wi(Si, oZ[1], oZ[41], oZ[43], oZ[16]), Wi(Si, oZ[18], oZ[7], oZ[23], oZ[17]), Wi(Si, oZ[19], oZ[9], oZ[42], oZ[29]), Wi(Si, oZ[0], oZ[41], oZ[23], oZ[29]), Wi(Si, oZ[1], oZ[7], oZ[42], oZ[10]), Wi(Si, oZ[18], oZ[9], oZ[2], oZ[16]), Wi(Si, oZ[19], oZ[36], oZ[43], oZ[17]));
            for (let si = oZ[0]; si < ui; si++) {
              function Oi(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li;
                for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                  var Gi = 'w4u/z%#xy">rN)Lv2.=H{?8^oP_S91GZ5C$}&MXg,ipB(WRO:JAYeb~;dtTU[|0cQVKsE*3f@+na7!jm<lI]`kqD6hF'.indexOf(ui[li]);
                  if (Gi !== -oZ[1])
                    if (mi < oZ[0]) mi = Gi;
                    else {
                      aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                      do {
                        aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                      } while (Wi > oZ[9]);
                      mi = -oZ[1]
                    }
                }
                return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
              }

              function ti(ii) {
                return typeof KZ[ii] === oZ[5] ? KZ[ii] = Oi(cZ[ii]) : KZ[ii]
              }

              function Ti() {
                function ii(ii) {
                  return typeof KZ[ii] === oZ[5] ? KZ[ii] = function(ii) {
                    var ui, Ui, ei, Ri, Wi, mi, li;
                    for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                      var Gi = 'A3BaCiD9xI/UX.ylocMb1,0+?;Q2$<kO|eEFfN~nm}`z@[7:dH&T#h5q!)Wv^uSRKr=YZ%gPt6{G_]s"pJ4V(w8j*L>'.indexOf(ui[li]);
                      if (Gi !== -oZ[1])
                        if (mi < oZ[0]) mi = Gi;
                        else {
                          aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                          do {
                            aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                          } while (Wi > oZ[9]);
                          mi = -oZ[1]
                        }
                    }
                    return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
                  }(cZ[ii]) : KZ[ii]
                }

                function ui(ii) {
                  if (!ii) return -oZ[1];
                  const Ui = ui(ii.left),
                    ei = ui(ii.right),
                    Ri = Math.abs(Ui - ei);
                  if (Ui === 1 / 0 || ei === 1 / 0 || Ri > oZ[1]) return 1 / 0;
                  return Math.max(Ui, ei) + oZ[1]
                }
                window[ti(139) + ii(140) + ii(141) + "_"] = {
                  buildCharacterMap: function(ii) {
                    const ui = {};
                    for (let Ui of ii.replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + oZ[1] || oZ[1];
                    return ui
                  },
                  isAnagrams: function(ii, ui) {
                    const Ui = buildCharMap(ii),
                      ei = buildCharMap(ui);
                    for (let Ri in Ui)
                      if (Ui[Ri] !== ei[Ri]) return oZ[20];
                    return Object.keys(Ui).length !== Object.keys(ei).length ? oZ[20] : oZ[37]
                  },
                  isBalanced: function(ii) {
                    return ui(ii) !== 1 / 0
                  },
                  getHeightBalanced: ui
                }
              }
              ti(138) in xZ && Ti(), Si[si] += vi[si]
            }
            const Yi = Math[Qi(142)](ui * oZ[36], li[Qi(143)] - Di);
            for (let qi = oZ[0]; qi < Yi; qi++) {
              function gi(ii) {
                var ui, Ui, ei, Ri, Wi, mi, li;
                for (aZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = oZ[0], Wi = oZ[0], mi = -oZ[1]), li = oZ[0]; li < Ui; li++) {
                  var Gi = 'tHjVcw1id":Xm@OFhsT%~|xUS[zf}<rM_bg(&6E=9nGNPJDo2e$aBqp);W`+CY{!A0Q3R^?.kK]lZI/>y5#,vu*748L'.indexOf(ui[li]);
                  if (Gi !== -oZ[1])
                    if (mi < oZ[0]) mi = Gi;
                    else {
                      aZ(mi += Gi * oZ[13], Ri |= mi << Wi, Wi += (mi & oZ[14]) > oZ[15] ? oZ[16] : oZ[17]);
                      do {
                        aZ(ei.push(Ri & oZ[3]), Ri >>= oZ[2], Wi -= oZ[2])
                      } while (Wi > oZ[9]);
                      mi = -oZ[1]
                    }
                }
                return mi > -oZ[1] && ei.push((Ri | mi << Wi) & oZ[3]), FZ(ei)
              }

              function ri(ii) {
                return typeof KZ[ii] === oZ[5] ? KZ[ii] = gi(cZ[ii]) : KZ[ii]
              }
              ri(144), li[Di + qi] ^= Pi[qi]
            }
          }
        }
      })();
    const bZ = ["b", 0, 1, 174, 3, "a", 58, 7, 5, 248, "d", 8, 255, "length", "c", 94, 187, 4, "undefined", void 0, 144, 246, 132, 63, 6, "fromCodePoint", 12, "push", 219, "h", 116, 9, 134, 91, "e", "f", 8191, 88, 13, 14, 2, 237, 19, 1023, 65536, 230, 10, 55296, 56320, 21, "i", 165, 170, 128, 31, 15, 18, 65, 232, 120, "g", 34, 106, 172, 23, 192, 190, 182, 215, 240, 90, 118, 224, 102, 46, !1, null, 66, 11, 122, 39, 231, 193, 41, 100, 22, 114, 35, "j", 96, 81, 105, 60, 16, 167, 127, 131, 101, 168, 29, 79, 139, 17, 175, 151, !0, 20, 197, 129, 171];

    function JZ(...ii) {
      return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = function(...ii) {
        for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = 'OUN&pG;Qz4DoJ~C?{VL,WHZE=a%0`.*}6w7(5/#xv>yqBgenIfASTl3P92Xh[$_!tk8^RY)s1b@F|mMr"]uj+c<:Kid', ii[bZ[0]] = "" + (ii[bZ[1]] || ""), ii[bZ[4]] = ii[bZ[0]].length, ii[bZ[10]] = [], ii[bZ[8]] = bZ[1], ii[bZ[9]] = bZ[1], ii[bZ[7]] = -bZ[2]), ii[-bZ[3]] = bZ[1]; ii[-bZ[3]] < ii[bZ[4]]; ii[-bZ[3]]++)
          if (ii[-bZ[6]] = ii[bZ[5]].indexOf(ii[bZ[0]][ii[-bZ[3]]]), ii[-bZ[6]] !== -bZ[2])
            if (ii[bZ[7]] < bZ[1]) ii[bZ[7]] = ii[-bZ[6]];
            else {
              pZ(ii[bZ[7]] += ii[-bZ[6]] * bZ[33], ii[bZ[8]] |= ii[bZ[7]] << ii[bZ[9]], ii[bZ[9]] += (ii[bZ[7]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
              do {
                pZ(ii[bZ[10]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[9]] -= bZ[11])
              } while (ii[bZ[9]] > bZ[7]);
              ii[bZ[7]] = -bZ[2]
            } return ii[bZ[7]] > -bZ[2] && ii[bZ[10]].push((ii[bZ[8]] | ii[bZ[7]] << ii[bZ[9]]) & bZ[12]), wZ(ii[bZ[10]])
      }(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
    }

    function wZ(...ii) {
      return ii[bZ[13]] = bZ[2], typeof MX !== bZ[18] && MX ? (new MX).decode(new bX(ii[bZ[1]])) : typeof JX !== bZ[18] && JX ? JX.from(ii[bZ[1]]).toString("utf-8") : pX(ii[bZ[1]])
    }

    function BZ() {}

    function pZ() {
      pZ = function() {}
    }
    pZ(AZ = {}, MZ = ['[Ci3X1z<[9K6;]xLtIOwl!xFKXq".{N5mgT.IFvJ.C(', '[sq@ZYFUA,+.J?,7Ek"f&7`z&2;;I&5/esMp', 'ESa3$rP>jJX"k[hyek5PojueyVLrMNpav2C4fxO', "Jv[.pI[@r!d^i=Pv#I)}ARM@^,=S)]MvW6&", "gJn4)PH(}!B|S&$(#Jdz]jUl@h=DdY+ZB%<p", "~2s|vf3L??<UfpC0&?^6>!xY<tCkMaz,jIt;", "kSRsB!XN", "kbEfU[yt7J1mCGC", "lga;0vjY9WD/c5B%c)<TJ", '>q=b<T&a@hCEda(5"gE`M5_<XWqC}Cq%', '9s70&<gn8,i^^hs,3kX.m5<"7[,;3a//+b8Sp1rriVpXU5;', "Js$@jM=TGt)841;/^EpD~|fU", "&8.PwMTT$C*~41:(4EBDo2TTM?,7+nD", "g_r`bI=5ok3)u]T`.JlDEM8=oW4RWI:7bV`.[e*TBVH&Ox;", 'CpN11[)*"!y"l[u`pE5.{j,~|lnh!C1a`e&.plQYU2u[Kh,0aq63<A{zZtv', "H![m^@v==V<^50a./S#Tb|#L~H&3EC?W19YD0#O", "sgbS_@t;A3|p!X&/(@$}(fBL#~u!Naz", "A3gp9XV].hr^k~&qG3w1_+O", '"`Y@Bu8"?!)p{0(}`RB.te5*t23', '`7Ppw"yLq9R"|[lvg}MT=|zeoWyh{sJW;%PfAudJ(,xrQ?k/H!}T8@!nctG3U', "/Rqm$X65K~a=j#%yqVy6)[*T&", "<7gP]TBXo_(hKsB#zJ3P+AvX^Jt([&", "dh.DX1LN]J9)9pX5B2E*wb{N", ":kU1WjPQ{H:mbfKZb_sp9u:QFhON)]mxdl>FJI~a4P4~;]o,m_I3BSO", "kRTQq(aQMlK2WjFaR_&", '^b4;p_JX,J9"+5~', "d`MQOxpLrlg_FCh`:S!4I){TgC41*fG/3R,.R12~j2WP<adZZ?^GCIn>c,LSU", 'jI14"P?~&2U0]pb%@oP`!ls!eLgV#~k=p!B._x{N', "2k7Fwh8;:t?1c]CW=k94&]O", "D2_Pn/h~5tP|cY9y);+lN1HQ4_thvhe%Jq3p=A**p", 'C!xb/"k~!?@lQ#DaXR^Gq"Q]5t/bH18=^E^.nu9LG', 'HS63ASrc8Jeb"&zaxJn`Ksu"p', 'y/`@qF5=gLBQ"(UETk!;+YpyHtu!U', "1EZP{_/ntLf(Aar0{%RG:M@eEXDF#f&V$&mQMYVneom@,sr%a3tbZM9eG", "Kk26*v?~]JH}7f*VbV)}B(BN", "E;4*ZYAe_!X", '=.}T*bl(c~B8|h6L*RAm8]3@J_?uaIr%y.";', "iC>FEA75k4fh{0Oq{/_`ug>U&", "3Rym^Is.okjlZG", "t`b3?_4Q.8$`}N", "#_S@YlW@>V:Zvn^/l4U0y(&a&2s`PXZ`FR@SN_NLzPRmU", '2s:|g"bUI2}Yhu7*CqJ.~', "@9:4Ql#NYt2T<ac0jSepuj`t>Vj6`097[R&D", "~2+sB!kFB99|u#_*?6pDwsjY@C>C!ul>VS^muwU(;", '_}Ef6"RLA45}%G', "ESWP^PnnLJ", '~q~Q31E("JKmyfdy~Rrf{ja>qkVFEj#/KV.}tr}Y0hEk6nI7"h$QwRv=Ml#', '{;b38e;*4k~r}h~W[s3fVPKv2_Y"$fwEvE23.hc.72l8+s7=R4GQfSO', ']g;wwh<v52qVi5"7j)eQ', '?[.QjYMJ525P^#_=])kS7T(.w8[p!XCW^_[l[r"XJ_3', 'WSC4bI)*qoRL?A)#8SAz"|pyc~{u~5,>~v(1klB*rzVkU', "pRT}teq,Qtj6$=:(m`O;<cK=zkp4$5y#!3dG0vN5VL", "A7s`{2;e53EDzjR*", 'lW14ib"="lK^QsiE1_yFy"(nkLI|>Ik=A4MQ=#2Fx~m9Bs$.xE=bV', "qR5Q.h*LnL2b$=(5b9SDC5O", 'Tvz3:sh(d_f"H5l>|_i3gFnU', "(Ig}:h*LzPR!PuM%z!pG{2<J!!N1(jG,0[f3Gl^U+~Z&~[9ybh^lC@olJkORU", "sR#`ws4aRt&/D$JxKSRA_r`J_o2)}0v%", "eRR.G]w]tL1[:)D", "{[RP8IPQ,Ji)Bhh>>S{4", "M;M}BRL=ML%k3/_.C?^mKn|=G", ';2z3EA"7VJC_EC4L<g?4j]H(iC<@G[/},JGPPXGQw3u.)a)/gJ];XeMJY,', "sW`@i2O", 'F/Qw=s"J|oHY<%VvdlE4}TfnN[n}G[)#^&q1{_*t73f=U', "/I:p}s@=kL", '?JA05MHQT3vhk57*WE`@)[iQf!c]I04L)IdGs_"Xqk^?Mf^Lr9kz5"a.2V', '!kTlf)"7q9,F*%Z`@WPb+Yl!G,0Q!XwVP7=4%b!E{L_TI09y~U', "[hnb_x*L~HP|V$w/M`e|%", "t7#`J#u7@o%X]p", ")WU;(h~lcXxbs%u`Fk;4IxCzaVp/0#Z7AsI4T!S(!?", "Vv_}lShUJkvP@aI%$b(.W_oQU[v", "[k*PugJeu?L1}#RLYRR%0v{eF9Yfwp", "E2.Tcs_XOLIoDGC", "!`I3?Y#L&[&FZ$t5&f&", ".R#p~@f,??@9:N", 'HsH`m|&]BzV;~IWv2_~|SXO5p3eT_/dyp3|lSS3@"LRm!C@a', '0qZPT);L2CN$rN@}pf*p_1}nF9.}`jR}8gpA"5{5U2i6U', '"}{3]_5Xu!oI%fp=o/r|cc[RmhuZ+&(/6?N', "uW[DqS#JbCF9$=K7P3U0KT_;c3<)+(Fa2E=b`c@vXWclENg#W6pD", "?S#P2[l~|knYwfC", "K_H`U[A*Jk@L.I1,JE;|Su_eyVNwCG", 'XIY}f/R"FhyDn#,77SN', "#sQ3$I,~([Mft?/,gvq6VT7=[o5`(#(LU!:f0", "~RY`jsEl;~.PT&", ".RU0JYLTW3(Qcph`!bPpWMO", "mg]37b,UBl%DV[x,A/L69!!S=kCEa{kygE:b%3Y~2XS|7uNLE.&", 'F;o.R@F!"L"znXF%eS%06M0.Y~>bA~T0!}N', "[/3|mA4>_9+@7uq,HvB.)@E(.L_h6h#LE6,1X7O", 'R7n4N1]Qe8@z()"0uC4M!X8X`_L1%%##64Pb]]Y~p~!)1j(}fvN', "X&_|Txpt.Hf}*$Xyn;rb8enQqW?Vm[Vv@}.}[1ccL[h(I?iy#In;dcR*bVe`U", "sR.@5hsU", "AXs.`E%V", "Ox)@rnSV", "#c.MX!y", "vMPb6@1V", 'MWKj"}oV', "$J)_RE{V", "$J$.M", "p>8<C!r5~Qk^]$ft#>A|$V/", '~`l9wi6fX{Z%C=:)b";+06ohR,nN>43', "NRp3Aq~/|G6y!:xm>Rdg:Zz", "J:uZY_Nodws`~FM9@.$BrNH#>eV]Sqk", 'Vvj6W|@=tAh8MfQ/%[Sz?@,]!Gk"7$J', "ql2tD/,$!C<*tg>?rW2oti=$/qC", "<rtZ;qD", "I8CZO`VA", "ec5a", "Z(Zh/{;C", ":B9xeR+D", ".k1fMt+D.UmUzXX", "aGrw)@jg92j!F1g", "`b2aGRE%TFUWyX", "Pk7/<ynFXG4JIsG?rAXH", "7^VZ~u54tGZW]4:V#wDH", "~e=xA?}^8FpjcM[2rAaX", "dTMX(jxzrG!QY+H%AfZX", "VpfI,D!B", "AGwhh+$B", "~.w,6Zlu", "<[m16CJ(", "gGxLlquday^", "(XtXOY3_S,P", 'p9">xr{Ta,', 'l^m"&&HX+K7', 'n@"+!IQ3', "L_mN;If3", "F@U~", "@@[wjIz3", "I7^ht", "x@gFZh[", "x@G`4(93", "|@Z~", "`6[j;M04", "ZXLW,CdbsS", "T@`UAy+/N`", "!by.0_rDr8", "2n0eoqUU~|", '#"VvnqhT', "/d0&MlM7.Z#)+", "]NEwCJ?T`fIXF", "[@:.k]?~AM{>F", "XN%yTB?~BHv>+", "?D)Izm3XF59?+", "AKYy9>?~EvX}F", '[O;I*Y1TcgtC>:@IwD"eaus^/r~SN7X<KNZUD', "@Y$j,JW=Df6]s]0HQKtB0JAUZ(O)21bnuz.j7", "D@(evns^D{VAh4YOx)ky=)F?uM[ST6yfXNZU8", "YkQk:#3~~wc}IAef498e=){~jf4ST6I5iN8eD", 'G*8e~"O=2kAl{Yx/+:E!soO}X`d3W6I5sN+', ")aHRDe#O", "x0~DYDh$", "~Yf~MZ<X~h", "sMK+,bPO", "AE|8", '1Y"8#', "b!U8", "|Mg~u5K", "5Nlr,uT:", ";ax9nFPO"]), pZ(AX = function(...ii) {
      pZ(ii[bZ[13]] = bZ[1], ii[bZ[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ii[bZ[14]] = bZ[19], ii[bZ[15]] = []);
      try {
        pZ(ii[bZ[14]] = Object, ii[bZ[15]][bZ[27]]("".__proto__.constructor.name))
      } catch (MZ) {}
      ii: for (ii[bZ[4]] = bZ[1]; ii[bZ[4]] < ii[bZ[16]][bZ[13]]; ii[bZ[4]]++) try {
        for (ii[bZ[14]] = ii[bZ[16]][ii[bZ[4]]](), ii[bZ[17]] = bZ[1]; ii[bZ[17]] < ii[bZ[15]][bZ[13]]; ii[bZ[17]]++)
          if (typeof ii[bZ[14]][ii[bZ[15]][ii[bZ[17]]]] === bZ[18]) continue ii;
        return ii[bZ[14]]
      } catch (MZ) {}
      return ii[bZ[14]] || this
    }() || {}, MX = AX.TextDecoder, bX = AX.Uint8Array, JX = AX.sS, wX = AX.String || String, BX = AX.Array || Array, pX = function(...ii) {
      return pZ(ii[bZ[13]] = bZ[1], ii[bZ[5]] = new BX(bZ[53]), ii[bZ[2]] = wX[bZ[25]] || wX.fromCharCode, ii[-bZ[20]] = []),
        function(...ui) {
          for (pZ(ui[bZ[13]] = bZ[2], ui[-bZ[22]] = bZ[19], ui[bZ[0]] = bZ[19], ui[bZ[21]] = ui[bZ[1]][bZ[13]], ii[-bZ[20]][bZ[13]] = bZ[1]), ui[bZ[17]] = bZ[1]; ui[bZ[17]] < ui[bZ[21]];) pZ(ui[bZ[0]] = ui[bZ[1]][ui[bZ[17]]++], ui[bZ[0]] <= bZ[95] ? ui[-bZ[22]] = ui[bZ[0]] : ui[bZ[0]] <= 223 ? ui[-bZ[22]] = (ui[bZ[0]] & bZ[54]) << bZ[24] | ui[bZ[1]][ui[bZ[17]]++] & bZ[23] : ui[bZ[0]] <= 239 ? ui[-bZ[22]] = (ui[bZ[0]] & bZ[55]) << bZ[26] | (ui[bZ[1]][ui[bZ[17]]++] & bZ[23]) << bZ[24] | ui[bZ[1]][ui[bZ[17]]++] & bZ[23] : wX[bZ[25]] ? ui[-bZ[22]] = (ui[bZ[0]] & bZ[7]) << bZ[56] | (ui[bZ[1]][ui[bZ[17]]++] & bZ[23]) << bZ[26] | (ui[bZ[1]][ui[bZ[17]]++] & bZ[23]) << bZ[24] | ui[bZ[1]][ui[bZ[17]]++] & bZ[23] : (ui[-bZ[22]] = bZ[23], ui[bZ[17]] += bZ[4]), ii[-bZ[20]][bZ[27]](ii[bZ[5]][ui[-bZ[22]]] || (ii[bZ[5]][ui[-bZ[22]]] = ii[bZ[2]](ui[-bZ[22]]))));
          return ii[-bZ[20]].join("")
        }
    }()), JZ(bZ[70]) in BZ && function(...ii) {
      function ui(...ii) {
        for (pZ(ii[bZ[13]] = bZ[2], ii[-bZ[30]] = 'TOAuB~WQao]vkq[cgd6#,+3w9ep<V7CZ^=)n;iU(8|h}"x:$Ymy.KXRf/z@0HI%!{_?tNJbl`LF5P24S*G>1EM&sDrj', ii[bZ[28]] = "" + (ii[bZ[1]] || ""), ii[bZ[4]] = ii[bZ[28]].length, ii[bZ[17]] = [], ii[bZ[34]] = bZ[1], ii[bZ[35]] = bZ[1], ii[bZ[32]] = -bZ[2]), ii[bZ[29]] = bZ[1]; ii[bZ[29]] < ii[bZ[4]]; ii[bZ[29]]++)
          if (ii[bZ[31]] = ii[-bZ[30]].indexOf(ii[bZ[28]][ii[bZ[29]]]), ii[bZ[31]] !== -bZ[2])
            if (ii[bZ[32]] < bZ[1]) ii[bZ[32]] = ii[bZ[31]];
            else {
              pZ(ii[bZ[32]] += ii[bZ[31]] * bZ[33], ii[bZ[34]] |= ii[bZ[32]] << ii[bZ[35]], ii[bZ[35]] += (ii[bZ[32]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
              do {
                pZ(ii[bZ[17]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[bZ[35]] -= bZ[11])
              } while (ii[bZ[35]] > bZ[7]);
              ii[bZ[32]] = -bZ[2]
            } return ii[bZ[32]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[34]] | ii[bZ[32]] << ii[bZ[35]]) & bZ[12]), wZ(ii[bZ[17]])
      }

      function Ui(...ii) {
        return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = ui(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
      }
      ii[bZ[13]] = bZ[1],
        function(...ii) {
          function ui(ii) {
            var ui, Ui, ei, Ri, Wi, mi, li, Gi = 'D)Ej?WlL%QNzFRPHg06:*^tCbI5.]BnA`qd1y3&rp+ehMc@YTZVax[U8=G_f,kmo9S#XJivK{2!s|>/u;"}7$4<w~(O';
            for (pZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = bZ[1], Wi = bZ[1], mi = -bZ[2]), li = bZ[1]; li < Ui; li++) {
              var Ii = Gi.indexOf(ui[li]);
              if (Ii !== -bZ[2])
                if (mi < bZ[1]) mi = Ii;
                else {
                  pZ(mi += Ii * bZ[33], Ri |= mi << Wi, Wi += (mi & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                  do {
                    pZ(ei.push(Ri & bZ[12]), Ri >>= bZ[11], Wi -= bZ[11])
                  } while (Wi > bZ[7]);
                  mi = -bZ[2]
                }
            }
            return mi > -bZ[2] && ei.push((Ri | mi << Wi) & bZ[12]), wZ(ei)
          }

          function Ui(...ii) {
            return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = ui(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
          }

          function ei(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = [], ii[bZ[40]] = bZ[1], ii[bZ[41]] = ii[bZ[1]].length, ii[bZ[10]] = bZ[19], ii[-bZ[42]] = bZ[19]); ii[bZ[40]] < ii[bZ[41]];) pZ(ii[bZ[10]] = ii[bZ[1]].charCodeAt(ii[bZ[40]]++), ii[bZ[10]] >= bZ[47] && ii[bZ[10]] <= 56319 && ii[bZ[40]] < ii[bZ[41]] ? (ii[-bZ[42]] = ii[bZ[1]].charCodeAt(ii[bZ[40]]++), (64512 & ii[-bZ[42]]) == bZ[48] ? ii[bZ[2]].push(((ii[bZ[10]] & bZ[43]) << bZ[46]) + (ii[-bZ[42]] & bZ[43]) + bZ[44]) : (ii[bZ[2]].push(ii[bZ[10]]), ii[bZ[40]]--)) : ii[bZ[2]].push(ii[bZ[10]]));
            return ii[bZ[2]]
          }

          function Ri(...ui) {
            for (pZ(ui[bZ[13]] = bZ[2], ui[bZ[2]] = ui[bZ[1]].length, ui[bZ[0]] = -bZ[2], ui[bZ[4]] = bZ[19], ui[-bZ[45]] = ""); ++ui[bZ[0]] < ui[bZ[2]];) ui[bZ[4]] = ui[bZ[1]][ui[bZ[0]]], ui[bZ[4]] > 65535 && pZ(ui[bZ[4]] -= bZ[44], ui[-bZ[45]] += ii[bZ[5]](ui[bZ[4]] >>> bZ[46] & bZ[43] | bZ[47]), ui[bZ[4]] = bZ[48] | ui[bZ[4]] & bZ[43]), ui[-bZ[45]] += ii[bZ[5]](ui[bZ[4]]);
            return ui[-bZ[45]]
          }

          function Wi(...ii) {
            if (ii[bZ[13]] = bZ[2], ii[bZ[1]] >= bZ[47] && ii[bZ[1]] <= 57343) {
              function ui(...ii) {
                for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = 'yWVAhFDCjpbdSPZcolGsiUEqYM2*?9!#.[JLQzBI16&X|8NT%K>x)_{7tfwmHve/k3]r,ag`n5R$:@+~};(^O4=0"u<', ii[-bZ[49]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[-bZ[49]].length, ii[-bZ[52]] = [], ii[bZ[8]] = bZ[1], ii[bZ[51]] = bZ[1], ii[-bZ[30]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
                  if (ii[bZ[50]] = ii[bZ[2]].indexOf(ii[-bZ[49]][ii[bZ[11]]]), ii[bZ[50]] !== -bZ[2])
                    if (ii[-bZ[30]] < bZ[1]) ii[-bZ[30]] = ii[bZ[50]];
                    else {
                      pZ(ii[-bZ[30]] += ii[bZ[50]] * bZ[33], ii[bZ[8]] |= ii[-bZ[30]] << ii[bZ[51]], ii[bZ[51]] += (ii[-bZ[30]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                      do {
                        pZ(ii[-bZ[52]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[51]] -= bZ[11])
                      } while (ii[bZ[51]] > bZ[7]);
                      ii[-bZ[30]] = -bZ[2]
                    } return ii[-bZ[30]] > -bZ[2] && ii[-bZ[52]].push((ii[bZ[8]] | ii[-bZ[30]] << ii[bZ[51]]) & bZ[12]), wZ(ii[-bZ[52]])
              }

              function Ui(...ii) {
                return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = ui(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
              }
              throw Error(Ui(bZ[33]) + Ui(92) + Ui(93) + ii[bZ[1]].toString(bZ[93]).toUpperCase() + (Ui(bZ[15]) + Ui(95) + Ui(bZ[89]) + Ui(97)))
            }
          }

          function mi(...ui) {
            return ui[bZ[13]] = bZ[40], ii[bZ[5]](ui[bZ[1]] >> ui[bZ[2]] & bZ[23] | bZ[53])
          }

          function li(...ui) {
            return ui[bZ[13]] = bZ[2], (4294967168 & ui[bZ[1]]) == bZ[1] ? ii[bZ[5]](ui[bZ[1]]) : (ui[bZ[2]] = "", (4294965248 & ui[bZ[1]]) == bZ[1] ? ui[bZ[2]] = ii[bZ[5]](ui[bZ[1]] >> bZ[24] & bZ[54] | bZ[65]) : (4294901760 & ui[bZ[1]]) == bZ[1] ? pZ(Wi(ui[bZ[1]]), ui[bZ[2]] = ii[bZ[5]](ui[bZ[1]] >> bZ[26] & bZ[55] | bZ[72]), ui[bZ[2]] += mi(ui[bZ[1]], bZ[24])) : (4292870144 & ui[bZ[1]]) == bZ[1] && pZ(ui[bZ[2]] = ii[bZ[5]](ui[bZ[1]] >> bZ[56] & bZ[7] | bZ[69]), ui[bZ[2]] += mi(ui[bZ[1]], bZ[26]), ui[bZ[2]] += mi(ui[bZ[1]], bZ[24])), ui[bZ[2]] += ii[bZ[5]](ui[bZ[1]] & bZ[23] | bZ[53]), ui[bZ[2]])
          }

          function Gi(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = ei(ii[bZ[1]]), ii[bZ[40]] = ii[bZ[2]].length, ii[bZ[14]] = -bZ[2], ii[bZ[17]] = bZ[19], ii[-bZ[57]] = ""); ++ii[bZ[14]] < ii[bZ[40]];) pZ(ii[bZ[17]] = ii[bZ[2]][ii[bZ[14]]], ii[-bZ[57]] += li(ii[bZ[17]]));
            return ii[-bZ[57]]
          }

          function Ii(...ui) {
            function Ui(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[-bZ[59]] = 'TAWxB,&:+[LH3G@0]~/owpjyfKbD}1F79|>_E)(M`vQ<$Sed5={;!I*2t^?Z"4uRXn%cm#z.8Y6PiJCUNhalVsOgrkq', ii[bZ[40]] = "" + (ii[bZ[1]] || ""), ii[bZ[58]] = ii[bZ[40]].length, ii[bZ[17]] = [], ii[-bZ[61]] = bZ[1], ii[bZ[62]] = bZ[1], ii[bZ[60]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[58]]; ii[bZ[11]]++)
                if (ii[bZ[50]] = ii[-bZ[59]].indexOf(ii[bZ[40]][ii[bZ[11]]]), ii[bZ[50]] !== -bZ[2])
                  if (ii[bZ[60]] < bZ[1]) ii[bZ[60]] = ii[bZ[50]];
                  else {
                    pZ(ii[bZ[60]] += ii[bZ[50]] * bZ[33], ii[-bZ[61]] |= ii[bZ[60]] << ii[bZ[62]], ii[bZ[62]] += (ii[bZ[60]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                    do {
                      pZ(ii[bZ[17]].push(ii[-bZ[61]] & bZ[12]), ii[-bZ[61]] >>= bZ[11], ii[bZ[62]] -= bZ[11])
                    } while (ii[bZ[62]] > bZ[7]);
                    ii[bZ[60]] = -bZ[2]
                  } return ii[bZ[60]] > -bZ[2] && ii[bZ[17]].push((ii[-bZ[61]] | ii[bZ[60]] << ii[bZ[62]]) & bZ[12]), wZ(ii[bZ[17]])
            }

            function ei(...ii) {
              return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = Ui(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
            }
            if (ui[bZ[13]] = bZ[1], ii[-bZ[17]] >= ii[bZ[14]]) {
              function Ri(...ii) {
                for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = '/gqBYQdbRPjtlGJmOp6uC`Z15Hv&N.A|<S]f9TMn>_4D(%IaW#cEX27shL)wx$}~[kyKi?*z3Fr@!e0,^o=8V+;U{":', ii[-bZ[63]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[-bZ[63]].length, ii[bZ[17]] = [], ii[bZ[34]] = bZ[1], ii[bZ[35]] = bZ[1], ii[bZ[7]] = -bZ[2]), ii[bZ[29]] = bZ[1]; ii[bZ[29]] < ii[bZ[14]]; ii[bZ[29]]++)
                  if (ii[-bZ[64]] = ii[bZ[2]].indexOf(ii[-bZ[63]][ii[bZ[29]]]), ii[-bZ[64]] !== -bZ[2])
                    if (ii[bZ[7]] < bZ[1]) ii[bZ[7]] = ii[-bZ[64]];
                    else {
                      pZ(ii[bZ[7]] += ii[-bZ[64]] * bZ[33], ii[bZ[34]] |= ii[bZ[7]] << ii[bZ[35]], ii[bZ[35]] += (ii[bZ[7]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                      do {
                        pZ(ii[bZ[17]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[bZ[35]] -= bZ[11])
                      } while (ii[bZ[35]] > bZ[7]);
                      ii[bZ[7]] = -bZ[2]
                    } return ii[bZ[7]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[34]] | ii[bZ[7]] << ii[bZ[35]]) & bZ[12]), wZ(ii[bZ[17]])
              }

              function Wi(ii) {
                return typeof AZ[ii] === bZ[18] ? AZ[ii] = Ri(MZ[ii]) : AZ[ii]
              }
              throw Error(Wi(98))
            }
            if (pZ(ui[bZ[5]] = ii[bZ[71]][ii[-bZ[17]]] & bZ[12], ii[-bZ[17]]++), (ui[bZ[5]] & bZ[65]) == bZ[53]) return ui[bZ[5]] & bZ[23];
            throw Error(ei(99))
          }

          function vi() {
            var ui, Ui, ei, Ri, mi;

            function li(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = '3GnFXRNYoz.Wa5JPHqE?D:j#$)9f*&;1tIme`[kSlTdZQ(|u{UC~%v<rb76gLV=M!_K">@8i}w,s/]yx^O02BAhpc+4', ii[bZ[66]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[66]].length, ii[-bZ[17]] = [], ii[bZ[8]] = bZ[1], ii[-bZ[68]] = bZ[1], ii[bZ[67]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
                if (ii[bZ[31]] = ii[bZ[2]].indexOf(ii[bZ[66]][ii[bZ[11]]]), ii[bZ[31]] !== -bZ[2])
                  if (ii[bZ[67]] < bZ[1]) ii[bZ[67]] = ii[bZ[31]];
                  else {
                    pZ(ii[bZ[67]] += ii[bZ[31]] * bZ[33], ii[bZ[8]] |= ii[bZ[67]] << ii[-bZ[68]], ii[-bZ[68]] += (ii[bZ[67]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                    do {
                      pZ(ii[-bZ[17]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[-bZ[68]] -= bZ[11])
                    } while (ii[-bZ[68]] > bZ[7]);
                    ii[bZ[67]] = -bZ[2]
                  } return ii[bZ[67]] > -bZ[2] && ii[-bZ[17]].push((ii[bZ[8]] | ii[bZ[67]] << ii[-bZ[68]]) & bZ[12]), wZ(ii[-bZ[17]])
            }

            function Gi(...ii) {
              return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = li(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
            }
            if (pZ(ui = void 0, Ui = void 0, ei = void 0, Ri = void 0, mi = void 0), ii[-bZ[17]] > ii[bZ[14]]) {
              function vi(...ii) {
                for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = 'zu"U`G^+cMnmBj*)@NaJADr(/$fL49dg3b!xS5esRI;?,H[tX>WPvE{C%w]=Y:h|26QiT}OKo0~.q&k7y1#pZVF_8l<', ii[bZ[40]] = "" + (ii[bZ[1]] || ""), ii[bZ[4]] = ii[bZ[40]].length, ii[bZ[10]] = [], ii[bZ[8]] = bZ[1], ii[bZ[69]] = bZ[1], ii[bZ[7]] = -bZ[2]), ii[bZ[70]] = bZ[1]; ii[bZ[70]] < ii[bZ[4]]; ii[bZ[70]]++)
                  if (ii[bZ[31]] = ii[bZ[5]].indexOf(ii[bZ[40]][ii[bZ[70]]]), ii[bZ[31]] !== -bZ[2])
                    if (ii[bZ[7]] < bZ[1]) ii[bZ[7]] = ii[bZ[31]];
                    else {
                      pZ(ii[bZ[7]] += ii[bZ[31]] * bZ[33], ii[bZ[8]] |= ii[bZ[7]] << ii[bZ[69]], ii[bZ[69]] += (ii[bZ[7]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                      do {
                        pZ(ii[bZ[10]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[69]] -= bZ[11])
                      } while (ii[bZ[69]] > bZ[7]);
                      ii[bZ[7]] = -bZ[2]
                    } return ii[bZ[7]] > -bZ[2] && ii[bZ[10]].push((ii[bZ[8]] | ii[bZ[7]] << ii[bZ[69]]) & bZ[12]), wZ(ii[bZ[10]])
              }

              function Si(...ii) {
                return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = vi(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
              }
              throw Error(Si(bZ[84]))
            }
            if (ii[-bZ[17]] == ii[bZ[14]]) return bZ[75];
            if (pZ(ui = ii[bZ[71]][ii[-bZ[17]]] & bZ[12], ii[-bZ[17]]++), (ui & bZ[53]) == bZ[1]) return ui;
            if ((ui & bZ[72]) == bZ[65]) {
              if (pZ(Ui = Ii(), mi = (ui & bZ[54]) << bZ[24] | Ui), mi >= bZ[53]) return mi;
              {
                function Pi(...ii) {
                  for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = 'ynaAgeIMBCUtkhWrcJlHYfQDo^@14[6xZzSR|9PX:)}*%E{p2Fw$/b,0?!Ts.qK>dV`G853Lm7N+_i~<]#vu=&j;"(O', ii[bZ[40]] = "" + (ii[bZ[1]] || ""), ii[-bZ[73]] = ii[bZ[40]].length, ii[bZ[17]] = [], ii[bZ[34]] = bZ[1], ii[bZ[35]] = bZ[1], ii[bZ[74]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[-bZ[73]]; ii[bZ[11]]++)
                    if (ii[bZ[31]] = ii[bZ[5]].indexOf(ii[bZ[40]][ii[bZ[11]]]), ii[bZ[31]] !== -bZ[2])
                      if (ii[bZ[74]] < bZ[1]) ii[bZ[74]] = ii[bZ[31]];
                      else {
                        pZ(ii[bZ[74]] += ii[bZ[31]] * bZ[33], ii[bZ[34]] |= ii[bZ[74]] << ii[bZ[35]], ii[bZ[35]] += (ii[bZ[74]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                        do {
                          pZ(ii[bZ[17]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[bZ[35]] -= bZ[11])
                        } while (ii[bZ[35]] > bZ[7]);
                        ii[bZ[74]] = -bZ[2]
                      } return ii[bZ[74]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[34]] | ii[bZ[74]] << ii[bZ[35]]) & bZ[12]), wZ(ii[bZ[17]])
                }

                function Di(ii) {
                  return typeof AZ[ii] === bZ[18] ? AZ[ii] = Pi(MZ[ii]) : AZ[ii]
                }
                throw Error(Di(bZ[97]))
              }
            }
            if ((ui & bZ[69]) == bZ[72]) {
              if (pZ(Ui = Ii(), ei = Ii(), mi = (ui & bZ[55]) << bZ[26] | Ui << bZ[24] | ei), mi >= 2048) return Wi(mi), mi;
              throw Error(JZ(bZ[73]))
            }
            if ((ui & bZ[9]) == bZ[69] && (pZ(Ui = Ii(), ei = Ii(), Ri = Ii(), mi = (ui & bZ[7]) << bZ[56] | Ui << bZ[26] | ei << bZ[24] | Ri), mi >= bZ[44] && mi <= 1114111)) return mi;
            throw Error(Gi(103))
          }

          function Si(ui) {
            var Ui, Wi;
            for (pZ(ii[bZ[71]] = ei(ui), ii[bZ[14]] = ii[bZ[71]].length, ii[-bZ[17]] = bZ[1], Ui = [], Wi = void 0);
              (Wi = vi()) !== bZ[75];) Ui.push(Wi);
            return Ri(Ui)
          }
          ii[bZ[13]] = bZ[2], ii[bZ[5]] = String.fromCharCode, pZ(ii[bZ[71]] = bZ[19], ii[bZ[14]] = bZ[19], ii[-bZ[17]] = bZ[19]), pZ(ii[bZ[1]].version = Ui(104), ii[bZ[1]].encode = Gi, ii[bZ[1]].decode = Si)
        }(typeof exports === Ui(bZ[91]) + Ui(bZ[62]) ? this.utf8 = {} : exports)
    }(), (() => {
      function ii(...ii) {
        return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = function(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li;
          for (pZ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = bZ[1], Wi = bZ[1], mi = -bZ[2]), li = bZ[1]; li < Ui; li++) {
            var Gi = ':bDAXH;(vf*T&gkB[F6%2S>`4KsEC{)Z$r?uVy<~8zmcpo0Me/=^WxGaYlP9+,U}7"5QtjwNJ!3Lid@q1#RhO]In._|'.indexOf(ui[li]);
            if (Gi !== -bZ[2])
              if (mi < bZ[1]) mi = Gi;
              else {
                pZ(mi += Gi * bZ[33], Ri |= mi << Wi, Wi += (mi & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                do {
                  pZ(ei.push(Ri & bZ[12]), Ri >>= bZ[11], Wi -= bZ[11])
                } while (Wi > bZ[7]);
                mi = -bZ[2]
              }
          }
          return mi > -bZ[2] && ei.push((Ri | mi << Wi) & bZ[12]), wZ(ei)
        }(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
      }
      ii(108) in BZ && function(...ii) {
        pZ(ii[bZ[13]] = bZ[1], ii[-bZ[81]] = function(...ii) {
          if (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = ii[bZ[1]].length), ii[bZ[2]] < bZ[40]) return bZ[1];
          if (pZ(ii[bZ[0]] = Math.max(...ii[bZ[1]]), ii[bZ[14]] = Math.min(...ii[bZ[1]])), ii[bZ[0]] === ii[bZ[14]]) return bZ[1];
          for (pZ(ii[bZ[10]] = Array(ii[bZ[2]] - bZ[2]).fill(Number.MAX_SAFE_INTEGER), ii[bZ[77]] = Array(ii[bZ[2]] - bZ[2]).fill(Number.MIN_SAFE_INTEGER), ii[bZ[35]] = Math.ceil((ii[bZ[0]] - ii[bZ[14]]) / (ii[bZ[2]] - bZ[2])), ii[bZ[60]] = bZ[1]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[2]]; ii[bZ[11]]++) ii[bZ[1]][ii[bZ[11]]] !== ii[bZ[14]] && ii[bZ[1]][ii[bZ[11]]] !== ii[bZ[0]] && pZ(ii[bZ[60]] = Math.floor((ii[bZ[1]][ii[bZ[11]]] - ii[bZ[14]]) / ii[bZ[35]]), ii[bZ[10]][ii[bZ[60]]] = Math.min(ii[bZ[10]][ii[bZ[60]]], ii[bZ[1]][ii[bZ[11]]]), ii[bZ[77]][ii[bZ[60]]] = Math.max(ii[bZ[77]][ii[bZ[60]]], ii[bZ[1]][ii[bZ[11]]]));
          for (pZ(ii[-bZ[79]] = Number.MIN_SAFE_INTEGER, ii[-bZ[80]] = ii[bZ[14]]), ii[bZ[78]] = bZ[1]; ii[bZ[78]] < ii[bZ[2]] - bZ[2]; ii[bZ[78]]++) ii[bZ[10]][ii[bZ[78]]] === Number.MAX_SAFE_INTEGER && ii[bZ[77]][ii[bZ[78]]] === Number.MIN_SAFE_INTEGER || pZ(ii[-bZ[79]] = Math.max(ii[-bZ[79]], ii[bZ[10]][ii[bZ[78]]] - ii[-bZ[80]]), ii[-bZ[80]] = ii[bZ[77]][ii[bZ[78]]]);
          return ii[-bZ[79]] = Math.max(ii[-bZ[79]], ii[bZ[0]] - ii[-bZ[80]]), ii[-bZ[79]]
        }, console.log(ii[-bZ[81]]))
      }();
      const ui = bZ[31],
        Ui = ii(109) + ii(110) + ii(111),
        ei = {
          [bZ[31]]: ii(112) + ii(113) + ii(bZ[86]) + ii(115)
        },
        Ri = (...ii) => {
          function ui(ii) {
            return typeof AZ[ii] === bZ[18] ? AZ[ii] = function(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = '0BiPSgZQMtEWaHjmk4~)5$*=@Fh6n8.lIOf|D9+oc`%GAz:L[{]7CXb#/Rs_^;y1Kp<J>drqU,N!"Vx2Y&}Tw3?evu(', ii[bZ[0]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[0]].length, ii[-bZ[20]] = [], ii[bZ[8]] = bZ[1], ii[-bZ[83]] = bZ[1], ii[-bZ[82]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
                if (ii[bZ[50]] = ii[bZ[5]].indexOf(ii[bZ[0]][ii[bZ[11]]]), ii[bZ[50]] !== -bZ[2])
                  if (ii[-bZ[82]] < bZ[1]) ii[-bZ[82]] = ii[bZ[50]];
                  else {
                    pZ(ii[-bZ[82]] += ii[bZ[50]] * bZ[33], ii[bZ[8]] |= ii[-bZ[82]] << ii[-bZ[83]], ii[-bZ[83]] += (ii[-bZ[82]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                    do {
                      pZ(ii[-bZ[20]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[-bZ[83]] -= bZ[11])
                    } while (ii[-bZ[83]] > bZ[7]);
                    ii[-bZ[82]] = -bZ[2]
                  } return ii[-bZ[82]] > -bZ[2] && ii[-bZ[20]].push((ii[bZ[8]] | ii[-bZ[82]] << ii[-bZ[83]]) & bZ[12]), wZ(ii[-bZ[20]])
            }(MZ[ii]) : AZ[ii]
          }
          ii[bZ[13]] = bZ[2], ui(bZ[30]) + "5" in BZ && function(...ii) {
            ii[bZ[13]] = bZ[1];
            const ui = require("big-integer");
            pZ(ii[bZ[0]] = class {
              static randomPrime(ii) {
                const Ui = ui.one.shiftLeft(ii - bZ[2]),
                  ei = ui.one.shiftLeft(ii).prev();
                for (; bZ[105];) {
                  let ii = ui.randBetween(Ui, ei);
                  if (ii.isProbablePrime(256)) return ii
                }
              }
              static generate(ii) {
                const Ui = ui(65537);
                let ei, Ri, Wi;
                do {
                  pZ(ei = this.randomPrime(ii / bZ[40]), Ri = this.randomPrime(ii / bZ[40]), Wi = ui.lcm(ei.prev(), Ri.prev()))
                } while (ui.gcd(Ui, Wi).notEquals(bZ[2]) || ei.minus(Ri).abs().shiftRight(ii / bZ[40] - bZ[84]).isZero());
                return {
                  e: Ui,
                  n: ei.multiply(Ri),
                  d: Ui.modInv(Wi)
                }
              }
              static encrypt(...ii) {
                return ii[bZ[13]] = bZ[4], ui(ii[bZ[1]]).modPow(ii[bZ[40]], ii[bZ[2]])
              }
              static decrypt(...ii) {
                return ii[bZ[13]] = bZ[4], ui(ii[bZ[1]]).modPow(ii[bZ[2]], ii[bZ[40]])
              }
              static encode(...ii) {
                ii[bZ[13]] = bZ[2];
                const Ui = ii[bZ[1]].split("").map((ii => ii.charCodeAt())).join("");
                return ui(Ui)
              }
              static decode(ii) {
                const ui = ii.toString();
                let Ui = "";
                for (let ei = bZ[1]; ei < ui.length; ei += bZ[40]) {
                  let ii = Number(ui.substr(ei, bZ[40]));
                  ii <= 30 ? (Ui += String.fromCharCode(Number(ui.substr(ei, bZ[4]))), ei++) : Ui += String.fromCharCode(ii)
                }
                return Ui
              }
            }, module.exports = ii[bZ[0]])
          }();
          const Ui = ei[ii[bZ[1]]];
          if (!Ui) {
            function Ri(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[24]] = 'EvToDcfBewS2N%^[Pj+W,4Y/51M(qpAX>C?K6]tI#k}9G8gxsu{"&lUL`~3@RQ=)7|y*r!aFJHb;OZh.$imn0d_Vz:<', ii[bZ[85]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[85]].length, ii[bZ[17]] = [], ii[bZ[34]] = bZ[1], ii[-bZ[86]] = bZ[1], ii[bZ[88]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
                if (ii[-bZ[87]] = ii[bZ[24]].indexOf(ii[bZ[85]][ii[bZ[11]]]), ii[-bZ[87]] !== -bZ[2])
                  if (ii[bZ[88]] < bZ[1]) ii[bZ[88]] = ii[-bZ[87]];
                  else {
                    pZ(ii[bZ[88]] += ii[-bZ[87]] * bZ[33], ii[bZ[34]] |= ii[bZ[88]] << ii[-bZ[86]], ii[-bZ[86]] += (ii[bZ[88]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                    do {
                      pZ(ii[bZ[17]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[-bZ[86]] -= bZ[11])
                    } while (ii[-bZ[86]] > bZ[7]);
                    ii[bZ[88]] = -bZ[2]
                  } return ii[bZ[88]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[34]] | ii[bZ[88]] << ii[-bZ[86]]) & bZ[12]), wZ(ii[bZ[17]])
            }

            function Wi(ii) {
              return typeof AZ[ii] === bZ[18] ? AZ[ii] = Ri(MZ[ii]) : AZ[ii]
            }

            function mi(...ii) {
              ii[bZ[13]] = bZ[1]
            }
            throw ui(117) in BZ && mi(), new Error(ui(bZ[59]) + Wi(121) + Wi(bZ[79]) + ii[bZ[1]])
          }
          return [bZ[1], bZ[2], bZ[40], bZ[4], bZ[17], bZ[8], bZ[24], bZ[7]].map(((...ii) => (ii[bZ[13]] = bZ[2], parseInt(Ui[ui(123)](ii[bZ[1]] * bZ[11], ii[bZ[1]] * bZ[11] + bZ[11]), bZ[93]))))
        };
      pZ(HZ = (...ii) => (ii[bZ[13]] = bZ[2], ii[bZ[1]] >= ui), EZ = (...ii) => {
        function ui(ii) {
          return typeof AZ[ii] === bZ[18] ? AZ[ii] = function(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = '[03u$8^v?w~}*U/@d%niGZ"xAl9L1t|RFCfPsyQ:!;,_5kYjo6z7>]N+TmX<Dr=&JcV2IWb{eqpHh`4#S(ag)KEM.OB', ii[bZ[40]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[40]].length, ii[bZ[10]] = [], ii[bZ[8]] = bZ[1], ii[bZ[24]] = bZ[1], ii[bZ[7]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
              if (ii[bZ[94]] = ii[bZ[5]].indexOf(ii[bZ[40]][ii[bZ[11]]]), ii[bZ[94]] !== -bZ[2])
                if (ii[bZ[7]] < bZ[1]) ii[bZ[7]] = ii[bZ[94]];
                else {
                  pZ(ii[bZ[7]] += ii[bZ[94]] * bZ[33], ii[bZ[8]] |= ii[bZ[7]] << ii[bZ[24]], ii[bZ[24]] += (ii[bZ[7]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                  do {
                    pZ(ii[bZ[10]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[24]] -= bZ[11])
                  } while (ii[bZ[24]] > bZ[7]);
                  ii[bZ[7]] = -bZ[2]
                } return ii[bZ[7]] > -bZ[2] && ii[bZ[10]].push((ii[bZ[8]] | ii[bZ[7]] << ii[bZ[24]]) & bZ[12]), wZ(ii[bZ[10]])
          }(MZ[ii]) : AZ[ii]
        }
        ii[bZ[13]] = bZ[40];
        const Ui = crypto[ui(124) + ui(125) + ui(126)](new Uint8Array(yZ)),
          ei = VZ[bZ[0]][ui(bZ[95]) + ui(bZ[53])](ii[bZ[2]], {
            [ui(bZ[108])]: bZ[2]
          });
        NZ(Ri(ii[bZ[1]]), Ui, bZ[2], ei);
        const Wi = new Uint8Array(yZ + ei[ui(130)]);
        return pZ(Wi[ui(bZ[96])](Ui), Wi[ui(bZ[96])](ei, yZ)), Wi
      }, fZ = (...ii) => {
        function ui(ii) {
          return typeof AZ[ii] === bZ[18] ? AZ[ii] = function(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = 'K4OiEUAtX+8p<"famsv0HhS)Nn#W1;g~93T7dV{*M/=G>|w,6jP!2%$u:J`xYB(}qIylb.5[&?kCFRD^ZeLro@c]Q_z', ii[bZ[0]] = "" + (ii[bZ[1]] || ""), ii[bZ[4]] = ii[bZ[0]].length, ii[bZ[17]] = [], ii[bZ[8]] = bZ[1], ii[bZ[35]] = bZ[1], ii[-bZ[97]] = -bZ[2]), ii[-bZ[98]] = bZ[1]; ii[-bZ[98]] < ii[bZ[4]]; ii[-bZ[98]]++)
              if (ii[bZ[31]] = ii[bZ[5]].indexOf(ii[bZ[0]][ii[-bZ[98]]]), ii[bZ[31]] !== -bZ[2])
                if (ii[-bZ[97]] < bZ[1]) ii[-bZ[97]] = ii[bZ[31]];
                else {
                  pZ(ii[-bZ[97]] += ii[bZ[31]] * bZ[33], ii[bZ[8]] |= ii[-bZ[97]] << ii[bZ[35]], ii[bZ[35]] += (ii[-bZ[97]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                  do {
                    pZ(ii[bZ[17]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[35]] -= bZ[11])
                  } while (ii[bZ[35]] > bZ[7]);
                  ii[-bZ[97]] = -bZ[2]
                } return ii[-bZ[97]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[8]] | ii[-bZ[97]] << ii[bZ[35]]) & bZ[12]), wZ(ii[bZ[17]])
          }(MZ[ii]) : AZ[ii]
        }
        if (ii[bZ[13]] = bZ[40], ui(bZ[22]) + "x" in BZ && function(...ii) {
            function Ui(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[2]] = 'F+TQ4(~`kz$8@6HO<f5|aWxD7Ney#[U&Ion/h:1_uG,"0*?=SC.^{v9w3}2gArMZ%)t;J]>!BPdjElqmYsKipbXLRcV', ii[bZ[0]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[0]].length, ii[bZ[17]] = [], ii[bZ[34]] = bZ[1], ii[bZ[24]] = bZ[1], ii[bZ[60]] = -bZ[2]), ii[-bZ[99]] = bZ[1]; ii[-bZ[99]] < ii[bZ[14]]; ii[-bZ[99]]++)
                if (ii[bZ[31]] = ii[bZ[2]].indexOf(ii[bZ[0]][ii[-bZ[99]]]), ii[bZ[31]] !== -bZ[2])
                  if (ii[bZ[60]] < bZ[1]) ii[bZ[60]] = ii[bZ[31]];
                  else {
                    pZ(ii[bZ[60]] += ii[bZ[31]] * bZ[33], ii[bZ[34]] |= ii[bZ[60]] << ii[bZ[24]], ii[bZ[24]] += (ii[bZ[60]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                    do {
                      pZ(ii[bZ[17]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[bZ[24]] -= bZ[11])
                    } while (ii[bZ[24]] > bZ[7]);
                    ii[bZ[60]] = -bZ[2]
                  } return ii[bZ[60]] > -bZ[2] && ii[bZ[17]].push((ii[bZ[34]] | ii[bZ[60]] << ii[bZ[24]]) & bZ[12]), wZ(ii[bZ[17]])
            }

            function ei(...ii) {
              return ii[bZ[13]] = bZ[2], typeof AZ[ii[bZ[1]]] === bZ[18] ? AZ[ii[bZ[1]]] = Ui(MZ[ii[bZ[1]]]) : AZ[ii[bZ[1]]]
            }
            ii[bZ[13]] = bZ[1], pZ(ii[-bZ[100]] = ui(133) + ei(bZ[32]) + ei(135) + ei(136) + ei(137), ii[-bZ[66]] = ei(138) + ei(bZ[101]) + ei(140) + ei(141) + ei(142) + ei(143) + "?", ii[bZ[40]] = ei(bZ[20]) + ei(145) + ei(146) + ei(147) + ei(148), ii[-bZ[100]].match(ii[-bZ[66]] + ii[bZ[40]]))
          }(), ii[bZ[2]][ui(149)] < yZ) {
          function mi(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[-bZ[102]] = 'E$u*79P8C#F1|v,R3[.b]rOwQkJ{dyXx5Kt<LG_fW2Th&64~}Be?Dj0!+I`sm(HZ;n>z:=%q)pN@c"^lSMgUoaiYAV/', ii[-bZ[23]] = "" + (ii[bZ[1]] || ""), ii[bZ[101]] = ii[-bZ[23]].length, ii[bZ[10]] = [], ii[bZ[34]] = bZ[1], ii[bZ[35]] = bZ[1], ii[-bZ[103]] = -bZ[2]), ii[bZ[29]] = bZ[1]; ii[bZ[29]] < ii[bZ[101]]; ii[bZ[29]]++)
              if (ii[bZ[50]] = ii[-bZ[102]].indexOf(ii[-bZ[23]][ii[bZ[29]]]), ii[bZ[50]] !== -bZ[2])
                if (ii[-bZ[103]] < bZ[1]) ii[-bZ[103]] = ii[bZ[50]];
                else {
                  pZ(ii[-bZ[103]] += ii[bZ[50]] * bZ[33], ii[bZ[34]] |= ii[-bZ[103]] << ii[bZ[35]], ii[bZ[35]] += (ii[-bZ[103]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                  do {
                    pZ(ii[bZ[10]].push(ii[bZ[34]] & bZ[12]), ii[bZ[34]] >>= bZ[11], ii[bZ[35]] -= bZ[11])
                  } while (ii[bZ[35]] > bZ[7]);
                  ii[-bZ[103]] = -bZ[2]
                } return ii[-bZ[103]] > -bZ[2] && ii[bZ[10]].push((ii[bZ[34]] | ii[-bZ[103]] << ii[bZ[35]]) & bZ[12]), wZ(ii[bZ[10]])
          }

          function li(ii) {
            return typeof AZ[ii] === bZ[18] ? AZ[ii] = mi(MZ[ii]) : AZ[ii]
          }

          function Gi(...ii) {
            ii[bZ[13]] = bZ[1]
          }
          throw li(150) in BZ && Gi(), new Error(Ui)
        }
        const ei = new Uint8Array(ii[bZ[2]][ui(bZ[104])](yZ));
        NZ(Ri(ii[bZ[1]]), ii[bZ[2]][ui(bZ[104])](bZ[1], yZ), bZ[2], ei);
        const Wi = new(VZ[bZ[0]][ui(152) + bZ[34]])({
          [ui(153)]: bZ[105]
        });
        if (Wi[ui(154)](ei), Wi[ui(155)] || !Wi[ui(156)]) {
          function Ii(...ii) {
            for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[106]] = 'y:(6k*ab[/0}3?GOAqJ.$v@R2nH_8c;YF7`K>1oTDj&<{p~B!hsNSgrdwL)WMX9xl5eE%m]CPQu"=^U,ztV#Z4iI+f|', ii[bZ[0]] = "" + (ii[bZ[1]] || ""), ii[bZ[14]] = ii[bZ[0]].length, ii[bZ[10]] = [], ii[bZ[8]] = bZ[1], ii[bZ[24]] = bZ[1], ii[bZ[60]] = -bZ[2]), ii[bZ[11]] = bZ[1]; ii[bZ[11]] < ii[bZ[14]]; ii[bZ[11]]++)
              if (ii[bZ[31]] = ii[bZ[106]].indexOf(ii[bZ[0]][ii[bZ[11]]]), ii[bZ[31]] !== -bZ[2])
                if (ii[bZ[60]] < bZ[1]) ii[bZ[60]] = ii[bZ[31]];
                else {
                  pZ(ii[bZ[60]] += ii[bZ[31]] * bZ[33], ii[bZ[8]] |= ii[bZ[60]] << ii[bZ[24]], ii[bZ[24]] += (ii[bZ[60]] & bZ[36]) > bZ[37] ? bZ[38] : bZ[39]);
                  do {
                    pZ(ii[bZ[10]].push(ii[bZ[8]] & bZ[12]), ii[bZ[8]] >>= bZ[11], ii[bZ[24]] -= bZ[11])
                  } while (ii[bZ[24]] > bZ[7]);
                  ii[bZ[60]] = -bZ[2]
                } return ii[bZ[60]] > -bZ[2] && ii[bZ[10]].push((ii[bZ[8]] | ii[bZ[60]] << ii[bZ[24]]) & bZ[12]), wZ(ii[bZ[10]])
          }

          function vi(ii) {
            return typeof AZ[ii] === bZ[18] ? AZ[ii] = Ii(MZ[ii]) : AZ[ii]
          }

          function Si() {
            var ii, ui, Ui;
            pZ(ii = function(...ei) {
              for (ei[bZ[13]] = bZ[17], ei[bZ[108]] = ei[bZ[4]]; ei[bZ[108]] < ei[bZ[40]]; ei[bZ[108]]++) {
                if (ei[bZ[2]].length !== ei[bZ[108]]) return;
                for (ei[bZ[0]] = bZ[1]; ei[bZ[0]] < ei[bZ[40]]; ei[bZ[0]]++) Ui(ei[bZ[2]], [ei[bZ[108]], ei[bZ[0]]]) && (pZ(ei[bZ[2]].push([ei[bZ[108]], ei[bZ[0]]]), ii(ei[bZ[1]], ei[bZ[2]], ei[bZ[40]], ei[bZ[108]] + bZ[2])), ei[bZ[2]].length === ei[bZ[40]] && ei[bZ[1]].push(ui(ei[bZ[2]])), ei[bZ[2]].pop())
              }
            }, ui = function(...ii) {
              for (pZ(ii[bZ[13]] = bZ[2], ii[bZ[5]] = [], ii[-bZ[109]] = ii[bZ[1]].length), ii[bZ[14]] = bZ[1]; ii[bZ[14]] < ii[-bZ[109]]; ii[bZ[14]]++)
                for (ii[bZ[5]][ii[bZ[14]]] = "", ii[bZ[10]] = bZ[1]; ii[bZ[10]] < ii[-bZ[109]]; ii[bZ[10]]++) ii[bZ[5]][ii[bZ[14]]] += ii[bZ[1]][ii[bZ[14]]][bZ[2]] === ii[bZ[10]] ? "Q" : ".";
              return ii[bZ[5]]
            }, Ui = function(...ii) {
              for (pZ(ii[bZ[13]] = bZ[40], ii[bZ[5]] = ii[bZ[1]].length), ii[bZ[4]] = bZ[1]; ii[bZ[4]] < ii[bZ[5]]; ii[bZ[4]]++) {
                if (ii[bZ[1]][ii[bZ[4]]][bZ[1]] === ii[bZ[2]][bZ[1]] || ii[bZ[1]][ii[bZ[4]]][bZ[2]] === ii[bZ[2]][bZ[2]]) return bZ[75];
                if (Math.abs((ii[bZ[1]][ii[bZ[4]]][bZ[1]] - ii[bZ[2]][bZ[1]]) / (ii[bZ[1]][ii[bZ[4]]][bZ[2]] - ii[bZ[2]][bZ[2]])) === bZ[2]) return bZ[75]
              }
              return bZ[105]
            }, console.log((function(...ui) {
              return pZ(ui[bZ[13]] = bZ[2], ui[-bZ[107]] = []), (ui[bZ[1]] === bZ[2] || ui[bZ[1]] >= bZ[17]) && ii(ui[-bZ[107]], [], ui[bZ[1]], bZ[1]), ui[-bZ[107]]
            })))
          }
          throw vi(157) + "C" in BZ && Si(), new Error(Ui)
        }
        return Wi[ui(158)]
      })
    })();
    var LZ = Ui(42643);
    let CZ;
    var iX, uX;
    const UX = [185, 0, 1, 227, "c", "a", "i", 7, "e", "f", 111, 8, 255, "length", "undefined", void 0, 2, 119, 3, 55, 233, 63, 6, "fromCodePoint", 12, "push", 80, 135, 91, 8191, 88, 13, 14, "d", "b", !1, !0, 56, 47, 10, 33554432, 67108864, 4, "h", 45, 85, 32, 5, "sS", 106, 107, null, 120, 190, "g", 102, 103, 104, 105, 110, "version"];

    function eX(...ii) {
      return ii[UX[13]] = UX[2], typeof MX !== UX[14] && MX ? (new MX).decode(new bX(ii[UX[1]])) : typeof JX !== UX[14] && JX ? JX.from(ii[UX[1]]).toString("utf-8") : pX(ii[UX[1]])
    }

    function RX() {}

    function WX() {
      WX = function() {}
    }

    function mX(ii) {
      const ui = [];
      for (const Ui of Object.keys(ii)) {
        const ei = ii[Ui];
        for (const ii of Object.keys(ei)) ui.push({
          tU: Ui,
          name: ii,
          ...ei[ii]
        })
      }
      return ui
    }
    WX(iX = {}, uX = ["xRPQ}Ly8;b5&hsZY/byYCHZ#ye2Y5W*W8|51F6ff+7,9G`Jy7<`|@", "]&,[E.1RUORf(", '"OlxTcwRnRwh9}wZ', "H&/Yn)<LPbHb3><Rz|S3iHHT[_5z7;zS__4:*L^(", "d.832f|?n:j#v+B40UXxn<D{m", "X^t[PZCEXGG~F;kU5m/YSiEoIx)Bs?:", "XvcY@g}=s5i[Y%X4l^E1xX%?4e4tx9=+|V1|m3P", ":$<w7ZV([", "BESwCHZR4onz:;vRzEjY?<@gn:kHG`T`N<]+&2P", "SER1v)l8v7JHeZsU4_NG=<@{&RUou+*/%T<wN.Jz~__LB<TW[#V:7Z*.C54", 'l.t0FG+@ibyITjEDG$Hw6ISL"5&2+XnZ+#P:8*P', "G%0#~E@{QxcHP", 'O"]91)1?lEu"Y/xR!5h.<Zdr3oCr#]tW6As#sN&o%l|z^9tW,TA', "p5rU$bGvo,+", ",VZ37}3VgVB.k/f/b&O3>*,g$Gw", "YEMw1)vK~%:|L94YTE+hz)7[8lVR&mnRtSK", "t.g1F]pUw&Ols9aM", "kdU[26.[u%1%lox`bv83|#BL<oKQo0kF^C0Y,EMK", '?D<:Nq6#ko5$SSWZf"swp~7oW7G`HLz7ZCZhT}*(', '^Y%3]j6M|egg6"SYj|kr%EFiiBn"Ks|`zN6~JttrN,(S)"vR&$)|', "5Uv~uS2FDo_.RSuW=.0h}}@FXb<*Civ/", "rEax)3IUKTZ3$}?dMUm05Oe?QV=X;<b{p4}UE2KxPR`9YWm/", "01[:9#0Fx>n9fB.+0]PGX*vZ(bx&(", "*6P.w=Foc@2", "=%Mwu)KZ=G0K#]PCD:S[M", ",T+UGj,LBB6~P+eDoSF|BgwMuxka2`549$Dw}n}(", "LG%rkXP", "=^~GW}Y[Qx=bCHn7YGK0|NXRPB^7/o#YD$:fgtII:7QVLm%vv&cttZ:F0", "v#I~@/Qz0", "J4o[Ac<Li,_|#]_z9^^w^.P", ")YFM+~{[F%0_SN}zUzm#u6*o{@", "M$~.{fz#a:wA]NYS`Cy3|b*o2>C)6+^4xEE||L}Fuxj`29QvFC3rl2;K", "G7PQ.6=D&Vo+hs!y/7/wkiP", "%][:M=#T.GYz;<Gwml:|J<)8fx[$TZ}FQ5pGT#@@|", "TCf1U=<f^2nO.Ht@DvC95L8KNBV[v<;WD#Zha2J?[", "g.QrD}P", "<:UhS=Kxs2;M>o%WF_MrHX02KVf#{+aR!&}WkQZT;VL*`0/@y<aXZ{sU^2C", 'kz,#yX7U}TPqYW"7:13~7', '*w"1{"Q|Qx#aa%q4ZS_*ZiaFXETqY%L/#"nMqQ$8zGB7pm', '"S51b9^[_o0$zq|`)YVtDEx>h_N[nmyv9^G[2j?cAE0>Y/F`<G!2}^ZM+7`', '~$kw1"dKgGV~wio@t_^hZf`2_GRSq`PC1Gz+sNOR574~E?U{xTK', "dUpGK9ZRh_ofi/*@jNlxljZ?b7=VIHa7!P", 'M8~.`=ooBT[:5%2F?$MY[O+@HeF79".zaNnM2SF[,GEm(', "kAjX>2zMsOn?jAmY/7N:q}vR)VI((", "F.8YX*fUPE)x+W9@MEO3b.Jz#%MLxb9RLNVmAOAFeR8tiBlY$$o3(9?)#O`9P", "{zJ:*t?)>_*)D%={.Ek|", 'TC%3ct!zU"(qU;!;vWE.s4,ihOTMWs$R', "#&%tCVdTdO=a{}YDA#R.^VVFNlF?TBlS1BDry", "v<t<A9EiD_1L=mh", 'xE5#P9OMv7i[tA`{RW$0Si9?E%}Ue"Jd}_ymX*Cfm', 'T]im?"OT7RY[lo!UV$sm?<u?l@Y+bB`DaNLhC.IV(V;qSm9@UBpG;E"U[', '4ES[6Vi[1B91_"|', "3DI]s.RKVR~yu<OUCT3~mz>M6_~(mA", "K{1:|N/ru%z99A", '>AB:!Qj)}@C)dqd`sYv]WExZ3_P|A/VU[W,h=tmd^"Gm@X[RJ.03"H3Dm', "UGK1D/ZTzb2`DWVZAEvfcr1K~%5MTi|?(]a#DtP", 'TE;:FfQvM,=bJ"+F6$Qme3;8e2Hysb`{HD@*gEP', "$OtYttqTE%mIZ}yFFS`Mus{V|hgBiK$/^DF+mZ9>aT", "$7V~CV{UolE,>`2{?Gcm", 'WC`f|XzKPEG)BqEwS.6:mzMrh396"qn7', 'L_4]v]B`X:X~r+|S3"r3`~l)1Tu%]NYMuDA', "sG`9Mi[@a@6Y?+84QHC#|#Xca@qa0;2+t5[:", 'nb:M"*&E?_yh(ZsZfO(f$IY{u,=au</?Mb6|^{,o`OX{u"Jz}"A', "78M~VbG8D_", 'w$yt|#PMqTlH#%5Wb$uYB}UUu"F', '9ADtF$^E]T5+mA`dsO"h9gbcL@G)%W"7BSZ*Z)4oBB=`x}ZYJOGw86hZ[', "a7R1gtP", "rzirlNoVp72Y(", "y8r#1vk{(bb%DW<SZ|Dtc^/rZo!8Sme7G^i]G6k{>_^hjA", "P#Z#.fdT$ou,xAvYE%Gw+iJz5%W>)i|`^Tm#..k[0hU9+}@z", "R|1:$I$)<oS,ds`U({l1xz&(", 'Gv,3&9C@.GeHCq%W]Y4~".`@BT{t"/VS', "{ANGI3n[^2eR[WNzR.h+gZv?J&%|b+4Rm]F.uV_>iB", "m<2[/6xr[3t*s9x/f.l*Z)vZbO1_PB!FSC4~>9SoqTN]?A9`{:3m", '_Eb2`=X>+&"*h/7+', 'uSX+9XnE:7B+|0h_:Dd1|ZJz"%BSsZu@BBM[jOFELoTSoNo+nz(+Ms?K', 'czMtgn^=[oKGXStWjz?GlNVF"5X"A//`)AgG_OE(il?oT4CWXTm0G2P', ":8]+/]0oceT3p?ndE^?fQ^j?:&&*Y/}+8|.*pEP", "*&LtGz~EC%@?Ms_zjHA*5/@{VBF~YqNW{.0r>.$#;l/%xAkFF_U[x3LFC6kT(", "J&B:mN0`;b=U(", "s&?n(cMT#O8[NAl7m#ax}/yx|", "^Wx:s9<Ec@&xm+:YqHc~ej/rO5q(9B8@C#%[q/5(", "%]jYdGZ)&Vill`7+M$xQ2>E{Ib`|{%%+{.N]3zEDj:)a$9T", "]SSYkXg{aEe`$}~4W1Mtog`@nT@f4}!dH.K", "S|I:XShe+&V5$}MUG7iw<g9MA", "hV1:9Z>MqGO[/`B4p&1f3.1M|", '4D@*,=+[]G7+e"}FvGIru6sok>~HjA>wo]l*.>P', "bNqUDX>MMVT$F9ZRuzuh^*P", ")|~|A8AL<oW", 'RWMYx#e#o"~({K', "t%=YkQP", "OO)|GjHR,evA;<Md", "+#8Y{f)?z@$H8oWF^S(.H3=U/oV%JiTWPU6|", "rD8YJ/VFQRV`CW$?dE:9|OvK:><{X`h_o(", "nE:.W/8)lGJapg+{_GJ][IpFO2d", 'bN^m!~}=#Oe89+W{RRlxusFLux2)FoED4D"UQZ;rRTja=]nZ(]e]4q0FA', "c^I]e99?wO~m:j;4|]q.[XXM^O1O3>,+R.uhVzP", "IH,tJ<3{d_{h(", '!dVrjLA@bO"V>oUdE$7Q;3d?U,v%pbLS', '#Ni:f#MrFO|.p?OU>7C9"2AVo,yt6NAY37?Gx3aDXG1Ov}6d/:Uh', "qQ;YtfKu", ")jjyqPj8", "/8BnB", "o_Z~J@(R", "h@!n+;DR", "`~&CU", "h@!n{%FR", "|FmrL", "Up8Cj_;Z", ")9We%%zZ", "k_xfs}(R", "wnz;", "k_okbxTCkm", "kp.C", "?u`5v(_R", "kpEr"]), WX(AX = function() {
        var ii, ui, Ui, ei = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        WX(ii = void 0, ui = []);
        try {
          WX(ii = Object, ui[UX[25]]("".__proto__.constructor.name))
        } catch (bX) {}
        ii: for (Ui = UX[1]; Ui < ei[UX[13]]; Ui++) try {
          var Ri;
          for (ii = ei[Ui](), Ri = UX[1]; Ri < ui[UX[13]]; Ri++)
            if (typeof ii[ui[Ri]] === UX[14]) continue ii;
          return ii
        } catch (bX) {}
        return ii || this
      }() || {}, MX = AX.TextDecoder, bX = AX.Uint8Array, JX = AX[UX[48]], wX = AX.String || String, BX = AX.Array || Array, pX = function(...ii) {
        return WX(ii[UX[13]] = UX[1], ii[UX[5]] = new BX(128), ii[-UX[26]] = wX[UX[23]] || wX.fromCharCode, ii[UX[16]] = []),
          function(...ui) {
            for (WX(ui[UX[13]] = UX[2], ui[UX[20]] = UX[15], ui[-UX[19]] = UX[15], ui[UX[18]] = ui[UX[1]][UX[13]], ii[UX[16]][UX[13]] = UX[1]), ui[-UX[17]] = UX[1]; ui[-UX[17]] < ui[UX[18]];) WX(ui[-UX[19]] = ui[UX[1]][ui[-UX[17]]++], ui[-UX[19]] <= 127 ? ui[UX[20]] = ui[-UX[19]] : ui[-UX[19]] <= 223 ? ui[UX[20]] = (31 & ui[-UX[19]]) << UX[22] | ui[UX[1]][ui[-UX[17]]++] & UX[21] : ui[-UX[19]] <= 239 ? ui[UX[20]] = (15 & ui[-UX[19]]) << UX[24] | (ui[UX[1]][ui[-UX[17]]++] & UX[21]) << UX[22] | ui[UX[1]][ui[-UX[17]]++] & UX[21] : wX[UX[23]] ? ui[UX[20]] = (ui[-UX[19]] & UX[7]) << 18 | (ui[UX[1]][ui[-UX[17]]++] & UX[21]) << UX[24] | (ui[UX[1]][ui[-UX[17]]++] & UX[21]) << UX[22] | ui[UX[1]][ui[-UX[17]]++] & UX[21] : (ui[UX[20]] = UX[21], ui[-UX[17]] += UX[18]), ii[UX[16]][UX[25]](ii[UX[5]][ui[UX[20]]] || (ii[UX[5]][ui[UX[20]]] = ii[-UX[26]](ui[UX[20]]))));
            return ii[UX[16]].join("")
          }
      }()),
      function(...ii) {
        return ii[UX[13]] = UX[2], typeof iX[ii[UX[1]]] === UX[14] ? iX[ii[UX[1]]] = function(...ii) {
          for (WX(ii[UX[13]] = UX[2], ii[UX[2]] = 'G8LVpmkQcZKxIYD97vtbe,]ET$2|yl{%}&03/6z~A_ig[jBSC=@w4o5PnFH!`hM<f>+^?X*#Wud1"OJRq)N:(a.Usr;', ii[UX[16]] = "" + (ii[UX[1]] || ""), ii[UX[18]] = ii[UX[16]].length, ii[UX[33]] = [], ii[UX[8]] = UX[1], ii[UX[9]] = UX[1], ii[UX[39]] = -UX[2]), ii[UX[11]] = UX[1]; ii[UX[11]] < ii[UX[18]]; ii[UX[11]]++)
            if (ii[UX[38]] = ii[UX[2]].indexOf(ii[UX[16]][ii[UX[11]]]), ii[UX[38]] !== -UX[2])
              if (ii[UX[39]] < UX[1]) ii[UX[39]] = ii[UX[38]];
              else {
                WX(ii[UX[39]] += ii[UX[38]] * UX[28], ii[UX[8]] |= ii[UX[39]] << ii[UX[9]], ii[UX[9]] += (ii[UX[39]] & UX[29]) > UX[30] ? UX[31] : UX[32]);
                do {
                  WX(ii[UX[33]].push(ii[UX[8]] & UX[12]), ii[UX[8]] >>= UX[11], ii[UX[9]] -= UX[11])
                } while (ii[UX[9]] > UX[7]);
                ii[UX[39]] = -UX[2]
              } return ii[UX[39]] > -UX[2] && ii[UX[33]].push((ii[UX[8]] | ii[UX[39]] << ii[UX[9]]) & UX[12]), eX(ii[UX[33]])
        }(uX[ii[UX[1]]]) : iX[ii[UX[1]]]
      }(101) in RX && function() {
        function ii(...ii) {
          return ii[UX[13]] = UX[2], ii[UX[1]][UX[2]] * UX[41] + (ii[UX[1]][UX[1]] < UX[1] ? UX[40] | ii[UX[1]][UX[1]] : ii[UX[1]][UX[1]])
        }

        function ui(...ii) {
          switch (ii[UX[13]] = UX[2], ((ii[UX[1]] & UX[40]) !== UX[1]) * UX[2] + (ii[UX[1]] < UX[1]) * UX[16]) {
            case UX[1]:
              return [ii[UX[1]] % UX[40], Math.trunc(ii[UX[1]] / UX[41])];
            case UX[2]:
              return [ii[UX[1]] % UX[40] - UX[40], Math.trunc(ii[UX[1]] / UX[41]) + UX[2]];
            case UX[16]:
              return [((ii[UX[1]] + UX[40]) % UX[40] + UX[40]) % UX[40], Math.round(ii[UX[1]] / UX[41])];
            case UX[18]:
              return [ii[UX[1]] % UX[40], Math.trunc(ii[UX[1]] / UX[41])]
          }
        }
        let Ui = ii([UX[16], UX[42]]),
          ei = ii([UX[2], UX[16]]),
          Ri = Ui + ei,
          Wi = Ri - ei,
          mi = Wi * UX[16],
          li = mi / UX[16];
        WX(console.log(ui(Ri)), console.log(ui(Wi)), console.log(ui(mi)), console.log(ui(li)))
      }(), CZ = (...ii) => {
        function ui(ii) {
          return typeof iX[ii] === UX[14] ? iX[ii] = function(...ii) {
            for (WX(ii[UX[13]] = UX[2], ii[-UX[44]] = 'SZRIHjGXCfrNTEopPiQYFmDqOMLBJUgknAstchVabK6)d>(zWe18`%~;293y_#u$^v{!*/"@<4=.+5}wx0|&7[,?l:]', ii[UX[34]] = "" + (ii[UX[1]] || ""), ii[UX[4]] = ii[UX[34]].length, ii[UX[42]] = [], ii[UX[47]] = UX[1], ii[UX[9]] = UX[1], ii[UX[46]] = -UX[2]), ii[UX[43]] = UX[1]; ii[UX[43]] < ii[UX[4]]; ii[UX[43]]++)
              if (ii[UX[45]] = ii[-UX[44]].indexOf(ii[UX[34]][ii[UX[43]]]), ii[UX[45]] !== -UX[2])
                if (ii[UX[46]] < UX[1]) ii[UX[46]] = ii[UX[45]];
                else {
                  WX(ii[UX[46]] += ii[UX[45]] * UX[28], ii[UX[47]] |= ii[UX[46]] << ii[UX[9]], ii[UX[9]] += (ii[UX[46]] & UX[29]) > UX[30] ? UX[31] : UX[32]);
                  do {
                    WX(ii[UX[42]].push(ii[UX[47]] & UX[12]), ii[UX[47]] >>= UX[11], ii[UX[9]] -= UX[11])
                  } while (ii[UX[9]] > UX[7]);
                  ii[UX[46]] = -UX[2]
                } return ii[UX[46]] > -UX[2] && ii[UX[42]].push((ii[UX[47]] | ii[UX[46]] << ii[UX[9]]) & UX[12]), eX(ii[UX[42]])
          }(uX[ii]) : iX[ii]
        }
        ii[UX[13]] = UX[2];
        const Ui = HD[UX[48]][ui(UX[55])](ii[UX[1]][ui(UX[56])], ii[UX[1]][ui(UX[57]) + ui(UX[58])], ii[UX[1]][ui(UX[49]) + ui(UX[50])]),
          ei = Ui[ui(UX[49]) + ui(UX[50])] >= UX[42] ? Ui[ui(108) + ui(109)](UX[1]) : UX[51];
        if (ei === UX[51] || !(UX[1], LZ.j)(ei)) {
          function li(...ii) {
            for (WX(ii[UX[13]] = UX[2], ii[UX[5]] = 'i`u#^_>y;<BC8=On]vI~4m|/FQE}kH?wjqD3.5lLXJ&hgpATN:!9sr+"xKeMWPVa(d0{Sc%fU[$zZYbR2@*7t,o1)G6', ii[UX[52]] = "" + (ii[UX[1]] || ""), ii[-UX[53]] = ii[UX[52]].length, ii[UX[33]] = [], ii[UX[47]] = UX[1], ii[UX[22]] = UX[1], ii[UX[54]] = -UX[2]), ii[UX[43]] = UX[1]; ii[UX[43]] < ii[-UX[53]]; ii[UX[43]]++)
              if (ii[UX[6]] = ii[UX[5]].indexOf(ii[UX[52]][ii[UX[43]]]), ii[UX[6]] !== -UX[2])
                if (ii[UX[54]] < UX[1]) ii[UX[54]] = ii[UX[6]];
                else {
                  WX(ii[UX[54]] += ii[UX[6]] * UX[28], ii[UX[47]] |= ii[UX[54]] << ii[UX[22]], ii[UX[22]] += (ii[UX[54]] & UX[29]) > UX[30] ? UX[31] : UX[32]);
                  do {
                    WX(ii[UX[33]].push(ii[UX[47]] & UX[12]), ii[UX[47]] >>= UX[11], ii[UX[22]] -= UX[11])
                  } while (ii[UX[22]] > UX[7]);
                  ii[UX[54]] = -UX[2]
                } return ii[UX[54]] > -UX[2] && ii[UX[33]].push((ii[UX[47]] | ii[UX[54]] << ii[UX[22]]) & UX[12]), eX(ii[UX[33]])
          }

          function Gi(...ii) {
            return ii[UX[13]] = UX[2], typeof iX[ii[UX[1]]] === UX[14] ? iX[ii[UX[1]]] = li(uX[ii[UX[1]]]) : iX[ii[UX[1]]]
          }
          return {
            [ui(UX[59]) + Gi(UX[10])]: UX[35],
            [UX[60]]: ei
          }
        }
        const Ri = Ui[ui(112)](UX[42]),
          Wi = HZ(ei) ? fZ(ei, Ri) : Ri,
          mi = HD[UX[48]][ui(UX[55])](Wi[ui(UX[56])], Wi[ui(UX[57]) + ui(UX[58])], Wi[ui(UX[49]) + ui(UX[50])]);
        return {
          [ui(UX[59]) + ui(113)]: UX[36],
          [UX[60]]: ei,
          [ui(114) + ui(115)]: mi
        }
      };
    class lX extends Error {
      constructor(ii) {
        super(`Unsupported recording format: header ${null!==ii&&void 0!==ii?ii:"missing"}, reading v${LZ.d.join(", v")}`), this.older = void 0, this.older = (0, LZ.h)(ii)
      }
    }
    const GX = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      IX = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      vX = ["itemName", "amount", "position", "size", "attributes"],
      SX = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      PX = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "PP", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      DX = ["selectedSlotIndex", "slots"],
      ZX = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function XX(ii) {
      return HD.sS.from(Uint8Array.from(ii))
    }

    function QX(ii) {
      return Array.from(ii)
    }

    function zX(ii, ui) {
      return {
        [ii]: {
          x: ui
        }
      }
    }

    function YX(ii) {
      if (null === ii || "object" !== typeof ii || Array.isArray(ii)) return ii;
      const ui = Object.keys(ii);
      if (1 !== ui.length) return ii;
      const Ui = ii[ui[0]];
      return null !== Ui && "object" === typeof Ui && !Array.isArray(Ui) && "x" in Ui ? Ui.x : ii
    }

    function dX(ii, ui) {
      return void 0 === ui ? null : ND.has(ii) ? null === ui ? null : JSON.stringify(ui) : ui
    }

    function sX(ii, ui) {
      return null === ui && ND.has(ii) ? null : "string" === typeof ui && ND.has(ii) ? JSON.parse(ui) : ui
    }

    function OX(ii, ui, Ui) {
      return (0, Du.C)(Ui) ? null : zX(ii, dX(ui, Ui))
    }

    function tX(ii, ui) {
      return (0, Du.C)(ui) ? null : sX(ii, YX(ui))
    }

    function TX(ii) {
      const ui = {};
      for (const Ui in ii) {
        const ei = ii[Ui];
        ui[Ui] = void 0 === ei ? null : ei
      }
      return ui
    }

    function qX(ii) {
      const ui = {};
      for (const Ui in ii) {
        const ei = ii[Ui];
        null !== ei && void 0 !== ei && (ui[Ui] = ei)
      }
      return ui
    }

    function hX(ii, ui) {
      return Object.prototype.hasOwnProperty.call(ii, ui)
    }

    function gX(ii, ui) {
      const Ui = {};
      for (const ei in ii) {
        const Ri = ii[ei];
        Ui[ei] = ui(Ri)
      }
      return Ui
    }

    function rX(ii, ui, Ui) {
      const ei = [];
      for (let Ri = 0; Ri < ui.length; Ri++) {
        const Wi = ui[Ri];
        hX(ii, Wi) && ei.push({
          i: Ri,
          v: Ui(Wi, ii[Wi])
        })
      }
      return ei
    }

    function kX(ii, ui, Ui) {
      const ei = {};
      for (const Ri of ii) {
        const ii = ui[Ri.i];
        void 0 !== ii ? ei[ii] = Ui(ii, Ri.v) : console.error(`Unknown Partial field index ${Ri.i}`)
      }
      return ei
    }

    function jX(ii, ui) {
      return (0, Du.C)(ui) ? null : "PP" === ii ? function(ii) {
        return zX(xD, rX(ii, SX, ((ii, ui) => OX(GZ[ii], ii, ui))))
      }(ui) : OX(lZ[ii], ii, ui)
    }

    function nX(ii, ui) {
      return (0, Du.C)(ui) ? null : "PP" === ii ? function(ii) {
        return (0, Du.C)(ii) ? null : kX(ii, SX, tX)
      }(YX(ui)) : tX(ii, ui)
    }

    function VX(ii) {
      const {
        type: ui,
        ...Ui
      } = ii, ei = {};
      for (const mi in Ui) {
        const ii = Ui[mi];
        ei[mi] = dX(mi, ii)
      }
      if ("chunkAdded" === ui || "chunkRemoved" === ui) ei.rle = XX(ei.rle);
      else if ("playSound" === ui) {
        const ii = ei.yi;
        ei.yi = (0, Du.C)(ii) ? null : TX(ii)
      } else if ("customKillfeed" === ui) {
        var Ri, Wi;
        ei.killer = TX(null !== (Ri = ei.killer) && void 0 !== Ri ? Ri : {}), ei.victim = TX(null !== (Wi = ei.victim) && void 0 !== Wi ? Wi : {})
      }
      return {
        [ui]: ei
      }
    }

    function HX(ii) {
      const ui = Object.keys(ii)[0],
        Ui = ii[ui],
        ei = {};
      for (const mi in Ui) {
        const ii = Ui[mi];
        ei[mi] = sX(mi, ii)
      }
      if ("chunkAdded" === ui || "chunkRemoved" === ui) ei.rle = QX(ei.rle);
      else if ("playSound" === ui) {
        const ii = ei.yi;
        ei.yi = (0, Du.C)(ii) ? null : qX(ii)
      } else if ("customKillfeed" === ui) {
        var Ri, Wi;
        ei.killer = qX(null !== (Ri = ei.killer) && void 0 !== Ri ? Ri : {}), ei.victim = qX(null !== (Wi = ei.victim) && void 0 !== Wi ? Wi : {})
      } else "animateEntity" === ui && function(ii) {
        const ui = null === ii || void 0 === ii ? void 0 : ii.Ke;
        if ((0, Du.C)(ui)) return;
        for (const Ui in ui) ui[Ui].scale ??= []
      }(ei.animationScript);
      return {
        type: ui,
        ...ei
      }
    }

    function EX(ii) {
      var ui, Ui;
      return (0, Du.C)(ii) ? null : {
        name: ii.name,
        amount: null !== (ui = ii.amount) && void 0 !== ui ? ui : null,
        attributes: JSON.stringify(null !== (Ui = ii.attributes) && void 0 !== Ui ? Ui : {})
      }
    }

    function fX(ii) {
      if ((0, Du.C)(ii)) return null;
      const ui = ii;
      return {
        name: ui.name,
        amount: ui.amount,
        attributes: JSON.parse(ui.attributes)
      }
    }

    function NX(ii) {
      if ((0, Du.C)(ii)) return null;
      const ui = Array.isArray(ii.slots),
        Ui = rX(ii, DX, ((ii, ui) => {
          if ((0, Du.C)(ui)) return null;
          if ("slots" === ii) {
            const ii = Array.isArray(ui) ? function(ii) {
              const ui = {};
              for (let Ui = 0; Ui < ii.length; Ui++) ui[Ui] = ii[Ui];
              return ui
            }(ui) : ui;
            return zX(UZ, function(ii) {
              const ui = {};
              for (const Ui in ii) {
                const ei = ii[Ui];
                ui[Ui] = EX(ei)
              }
              return ui
            }(ii))
          }
          return zX(uZ, ui)
        }));
      return {
        fullSlotsArray: ui,
        entries: Ui
      }
    }

    function yX(ii) {
      if ((0, Du.C)(ii)) return;
      const ui = ii.fullSlotsArray;
      return kX(ii.entries, DX, ((ii, Ui) => {
        if ((0, Du.C)(Ui)) return null;
        if ("slots" === ii) {
          const ii = function(ii) {
            const ui = {};
            for (const Ui in ii) {
              const ei = ii[Ui];
              ui[Number(Ui)] = fX(ei)
            }
            return ui
          }(YX(Ui));
          return ui ? function(ii) {
            const ui = [];
            for (let Ui = 0; Ui < Du.k; Ui++) ui.push(Ui in ii ? ii[Ui] : null);
            return ui
          }(ii) : ii
        }
        return YX(Ui)
      }))
    }

    function KX(ii) {
      return {
        entities: gX(ii.entities, (ii => rX(ii, PX, jX))),
        items: gX(ii.items, (ii => rX(ii, vX, ((ii, ui) => OX(IZ[ii], ii, ui))))),
        camera: ii.camera,
        hotbar: NX(ii.hotbar),
        playerHud: (0, Du.C)(ii.playerHud) ? null : rX(ii.playerHud, ZX, ((ii, ui) => (0, Du.C)(ui) ? null : function(ii, ui) {
          return {
            [ii]: ui
          }
        }("double", ui))),
        effects: (0, Du.C)(ii.effects) ? null : mX(ii.effects),
        uiElements: rX(ii.uiElements, GX, ((ii, ui) => (0, Du.C)(ui) ? null : JSON.stringify(ui))),
        environment: rX(ii.environment, IX, ((ii, ui) => OX(vZ[ii], ii, ui))),
        structuralEvents: ii.structuralEvents.map(VX),
        ephemeralEvents: ii.ephemeralEvents.map(VX)
      }
    }

    function cX(ii) {
      var ui;
      const Ui = {
          entities: gX(ii.entities, (ii => {
            const ui = kX(ii, PX, nX),
              Ui = ui.type ? (0, VD.p)(ui.type) : null;
            return Ui && (ui.type = "Mesh", ui.meshKind = Ui.meshKind, ui.meshOpts = Ui.meshOpts), ui
          })),
          items: gX(ii.items, (ii => kX(ii, vX, tX))),
          camera: {
            ...ii.camera,
            charging: null !== (ui = ii.camera.charging) && void 0 !== ui && ui
          },
          uiElements: kX(ii.uiElements, GX, ((ii, ui) => "string" === typeof ui ? JSON.parse(ui) : ui)),
          environment: kX(ii.environment, IX, tX),
          structuralEvents: ii.structuralEvents.map((ii => {
            const ui = HX(ii);
            return "DP" === ui.type ? (ui.fromBlockData ??= null, ui.toBlockData ??= null) : "chunkAdded" !== ui.type && "chunkRemoved" !== ui.type || (ui.sharedBlockData ??= []), ui
          })),
          ephemeralEvents: ii.ephemeralEvents.map((ii => HX(ii)))
        },
        ei = yX(ii.hotbar);
      return void 0 !== ei && (Ui.hotbar = ei), (0, Du.C)(ii.playerHud) || (Ui.playerHud = kX(ii.playerHud, ZX, ((ii, ui) => (0, Du.C)(ui) ? null : function(ii) {
        if (null === ii || "object" !== typeof ii || Array.isArray(ii)) return ii;
        const ui = Object.keys(ii);
        return 1 !== ui.length || "int" !== ui[0] && "double" !== ui[0] ? ii : ii[ui[0]]
      }(ui)))), (0, Du.C)(ii.effects) || (Ui.effects = function(ii) {
        const ui = {};
        for (const Wi of ii) {
          var Ui, ei, Ri;
          ui[Wi.tU] || (ui[Wi.tU] = {}), ui[Wi.tU][Wi.name] = {
            icon: Wi.icon,
            level: Wi.level,
            displayName: null !== (Ui = Wi.displayName) && void 0 !== Ui ? Ui : null,
            endTick: null !== (ei = Wi.endTick) && void 0 !== ei ? ei : null,
            showInNametag: null === (Ri = Wi.showInNametag) || void 0 === Ri || Ri
          }
        }
        return ui
      }(ii.effects)), Ui
    }
    let oX, FX;
    var xX, aX, AX, MX, bX, JX, wX, BX, pX, LX, CX;
    const iQ = [1, 210, 0, 8, "c", 244, 15, 198, 6, 4, 255, "length", 3, 202, "e", "undefined", void 0, 25, "d", 2, 130, 63, "fromCodePoint", 7, 12, "push", "a", 91, 8191, 88, 13, 14, "b", 147, "i", "g", 229, 66, 127, 128, 58, 218, 36, 216, null, 5, 120, 171, 50, 206, 67, 239, 114, 77, 248, "h", 9, 45, 38, 131, 194, 241, 226, 79, 62, 111, 56, 132, 21, 107, 231, 33554432, 67108864, 18, 178, "f", 22, 169, 46, "k", "j", 19, 157, 235, 72, 122, 187, 217, 41, "sS", 133, 76, !1, 246, 167, 106, 97, 153, 104, 16, 512, 256, 204, 240, 189, 20, 26, 1023, 192, 31, 117, 32, 24, 10, 17, 170, 64, 65535, 70, 54, "version"];

    function uQ(...ii) {
      return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
        for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = 'vXljYtsPgLCTaoF}W`=N,/%eO6cf@w)kqh7.&;DmIr0*(n?[9Z{"2JQu<]~5EMUdp$3>_x+iH:y!1b|#BR84zSVKAG^', ii[iQ[1]] = "" + (ii[iQ[2]] || ""), ii[iQ[4]] = ii[iQ[1]].length, ii[iQ[9]] = [], ii[iQ[7]] = iQ[2], ii[iQ[8]] = iQ[2], ii[iQ[6]] = -iQ[0]), ii[iQ[3]] = iQ[2]; ii[iQ[3]] < ii[iQ[4]]; ii[iQ[3]]++)
          if (ii[-iQ[5]] = ii[iQ[0]].indexOf(ii[iQ[1]][ii[iQ[3]]]), ii[-iQ[5]] !== -iQ[0])
            if (ii[iQ[6]] < iQ[2]) ii[iQ[6]] = ii[-iQ[5]];
            else {
              mQ(ii[iQ[6]] += ii[-iQ[5]] * iQ[27], ii[iQ[7]] |= ii[iQ[6]] << ii[iQ[8]], ii[iQ[8]] += (ii[iQ[6]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
              do {
                mQ(ii[iQ[9]].push(ii[iQ[7]] & iQ[10]), ii[iQ[7]] >>= iQ[3], ii[iQ[8]] -= iQ[3])
              } while (ii[iQ[8]] > iQ[23]);
              ii[iQ[6]] = -iQ[0]
            } return ii[iQ[6]] > -iQ[0] && ii[iQ[9]].push((ii[iQ[7]] | ii[iQ[6]] << ii[iQ[8]]) & iQ[10]), UQ(ii[iQ[9]])
      }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
    }

    function UQ(...ii) {
      return ii[iQ[11]] = iQ[0], typeof MX !== iQ[15] && MX ? (new MX).decode(new bX(ii[iQ[2]])) : typeof JX !== iQ[15] && JX ? JX.from(ii[iQ[2]]).toString("utf-8") : pX(ii[iQ[2]])
    }

    function eQ(ii, ui, Ui) {
      if (ii === function(ii) {
          return typeof xX[ii] === iQ[15] ? xX[ii] = function(ii) {
            var ui, Ui, ei, Ri, Wi, mi, li;
            for (mQ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = iQ[2], Wi = iQ[2], mi = -iQ[0]), li = iQ[2]; li < Ui; li++) {
              var Gi = '0^u4]%}(z+?"6:v|;8qGMj7HA@N9wdk2>s.XoF,fBy$SV[1YmZ&eCpLnlDxPW_QTIrht!b{*g~a5<3)`#/=iJcUORKE'.indexOf(ui[li]);
              if (Gi !== -iQ[0])
                if (mi < iQ[2]) mi = Gi;
                else {
                  mQ(mi += Gi * iQ[27], Ri |= mi << Wi, Wi += (mi & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                  do {
                    mQ(ei.push(Ri & iQ[10]), Ri >>= iQ[3], Wi -= iQ[3])
                  } while (Wi > iQ[23]);
                  mi = -iQ[0]
                }
            }
            return mi > -iQ[0] && ei.push((Ri | mi << Wi) & iQ[10]), UQ(ei)
          }(aX[ii]) : xX[ii]
        }(116)) return ui + Ui
    }

    function RQ() {}

    function WQ(ii, ui, Ui, ei = {}, Ri, Wi, mi, li) {
      if (Wi || (Wi = function(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = Ri(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }), Ri || (Ri = function(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li;
          for (mQ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = iQ[2], Wi = iQ[2], mi = -iQ[0]), li = iQ[2]; li < Ui; li++) {
            var Gi = '?;7$6{ukP>VODvGcw}C,_xy@(Bz"9i~0IQh3*L|T)#o%bNr<!ls=d+Ft8EZqK`eW.RU5p/HJ]f24Sg&m:1[An^jaXMY'.indexOf(ui[li]);
            if (Gi !== -iQ[0])
              if (mi < iQ[2]) mi = Gi;
              else {
                mQ(mi += Gi * iQ[27], Ri |= mi << Wi, Wi += (mi & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ei.push(Ri & iQ[10]), Ri >>= iQ[3], Wi -= iQ[3])
                } while (Wi > iQ[23]);
                mi = -iQ[0]
              }
          }
          return mi > -iQ[0] && ei.push((Ri | mi << Wi) & iQ[10]), UQ(ei)
        }), mQ(mi = void 0, li = {
          [Wi(iQ[67])]: function(...ii) {
            function ui(...ii) {
              return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
                for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = '0u4?},%D>IfvJ/Yz5P[Fw*+9nbMpcr{qseCLOtQ$U&KxB:<!_ZgH1W]A7~^=E"R6o8GN.;V`imaT|S@)h#dX32(yjkl', ii[iQ[19]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[iQ[19]].length, ii[iQ[18]] = [], ii[iQ[14]] = iQ[2], ii[-iQ[42]] = iQ[2], ii[iQ[35]] = -iQ[0]), ii[iQ[3]] = iQ[2]; ii[iQ[3]] < ii[iQ[12]]; ii[iQ[3]]++)
                  if (ii[iQ[41]] = ii[iQ[0]].indexOf(ii[iQ[19]][ii[iQ[3]]]), ii[iQ[41]] !== -iQ[0])
                    if (ii[iQ[35]] < iQ[2]) ii[iQ[35]] = ii[iQ[41]];
                    else {
                      mQ(ii[iQ[35]] += ii[iQ[41]] * iQ[27], ii[iQ[14]] |= ii[iQ[35]] << ii[-iQ[42]], ii[-iQ[42]] += (ii[iQ[35]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                      do {
                        mQ(ii[iQ[18]].push(ii[iQ[14]] & iQ[10]), ii[iQ[14]] >>= iQ[3], ii[-iQ[42]] -= iQ[3])
                      } while (ii[-iQ[42]] > iQ[23]);
                      ii[iQ[35]] = -iQ[0]
                    } return ii[iQ[35]] > -iQ[0] && ii[iQ[18]].push((ii[iQ[14]] | ii[iQ[35]] << ii[-iQ[42]]) & iQ[10]), UQ(ii[iQ[18]])
              }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
            }
            ui(iQ[90]) + "N" in RQ && function(...ii) {
              ii[iQ[11]] = iQ[2];
              const ui = require("big-integer");
              mQ(ii[iQ[26]] = class {
                static randomPrime(...ii) {
                  ii[iQ[11]] = iQ[0];
                  const Ui = ui.one.shiftLeft(ii[iQ[2]] - iQ[0]),
                    ei = ui.one.shiftLeft(ii[iQ[2]]).prev();
                  for (;;) {
                    let ii = ui.randBetween(Ui, ei);
                    if (ii.isProbablePrime(iQ[101])) return ii
                  }
                }
                static generate(...ii) {
                  ii[iQ[11]] = iQ[0];
                  const Ui = ui(65537);
                  let ei, Ri;
                  ii[iQ[0]] = iQ[16];
                  do {
                    mQ(ei = this.randomPrime(ii[iQ[2]] / iQ[19]), Ri = this.randomPrime(ii[iQ[2]] / iQ[19]), ii[iQ[0]] = ui.lcm(ei.prev(), Ri.prev()))
                  } while (ui.gcd(Ui, ii[iQ[0]]).notEquals(iQ[0]) || ei.minus(Ri).abs().shiftRight(ii[iQ[2]] / iQ[19] - 100).isZero());
                  return {
                    e: Ui,
                    n: ei.multiply(Ri),
                    d: Ui.modInv(ii[iQ[0]])
                  }
                }
                static encrypt(...ii) {
                  return ii[iQ[11]] = iQ[12], ui(ii[iQ[2]]).modPow(ii[iQ[19]], ii[iQ[0]])
                }
                static decrypt(...ii) {
                  return ii[iQ[11]] = iQ[12], ui(ii[iQ[2]]).modPow(ii[iQ[0]], ii[iQ[19]])
                }
                static encode(...ii) {
                  ii[iQ[11]] = iQ[0];
                  const Ui = ii[iQ[2]].split("").map((ii => ii.charCodeAt())).join("");
                  return ui(Ui)
                }
                static decode(...ii) {
                  ii[iQ[11]] = iQ[0];
                  const ui = ii[iQ[2]].toString();
                  ii[iQ[0]] = "";
                  for (let Ui = iQ[2]; Ui < ui.length; Ui += iQ[19]) {
                    let ei = Number(ui.substr(Ui, iQ[19]));
                    ei <= 30 ? (ii[iQ[0]] += String.fromCharCode(Number(ui.substr(Ui, iQ[12]))), Ui++) : ii[iQ[0]] += String.fromCharCode(ei)
                  }
                  return ii[iQ[0]]
                }
              }, module.exports = ii[iQ[26]])
            }(), mQ([
              [ii[iQ[43]], ii[iQ[32]], ii[iQ[4]]], ii[iQ[12]]
            ] = CX, console[ui(134)]("" + ii[iQ[43]][ui(135)](".") + (ui(136) + ui(137)) + ii[iQ[4]][ui(138) + "me"] + ui(139) + ii[iQ[32]]))
          }
        }), ui === Wi(140) + Wi(141)) {
        function Gi(...ii) {
          mQ(ii[iQ[11]] = iQ[2], ii[iQ[32]] = function(ui, Ui) {
            var ei, Ri = [];
            return mQ(ei = ui.length, ui.sort(((ii, ui) => ii - ui)), ii[iQ[4]](Ri, [], iQ[2], ei, ui, Ui)), Ri
          }, ii[iQ[4]] = function(...ui) {
            if (mQ(ui[iQ[11]] = iQ[8], ui[iQ[26]] = iQ[44]), !(ui[iQ[45]] < iQ[2])) {
              if (ui[iQ[45]] === iQ[2]) return ui[iQ[2]].push(ui[iQ[0]]);
              for (ui[-iQ[46]] = ui[iQ[19]]; ui[-iQ[46]] < ui[iQ[12]] && !(ui[iQ[9]][ui[-iQ[46]]] > ui[iQ[45]]); ui[-iQ[46]]++) ui[-iQ[46]] > ui[iQ[19]] && ui[iQ[9]][ui[-iQ[46]]] === ui[iQ[9]][ui[-iQ[46]] - iQ[0]] || mQ(ui[iQ[26]] = Array.from(ui[iQ[0]]), ui[iQ[26]].push(ui[iQ[9]][ui[-iQ[46]]]), ii[iQ[4]](ui[iQ[2]], ui[iQ[26]], ui[-iQ[46]] + iQ[0], ui[iQ[12]], ui[iQ[9]], ui[iQ[45]] - ui[iQ[9]][ui[-iQ[46]]]))
            }
          }, console.log(ii[iQ[32]]))
        }
        Wi(142) + "t" in RQ && Gi(), CX = []
      }
      if (ui === Wi(143) + Wi(144)) {
        function Ii(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = 'GAgXYts*!`PTkR(mjM[,4O]wo$ZU}|C7;D0.Q{+BdveI%yV"Wb8f2K:lNF6ESn>JL~ca1ipHr/q@<u)3x9=z_?#&5^h', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[4]] = ii[iQ[32]].length, ii[iQ[9]] = [], ii[iQ[45]] = iQ[2], ii[-iQ[48]] = iQ[2], ii[iQ[35]] = -iQ[0]), ii[iQ[47]] = iQ[2]; ii[iQ[47]] < ii[iQ[4]]; ii[iQ[47]]++)
            if (ii[-iQ[12]] = ii[iQ[0]].indexOf(ii[iQ[32]][ii[iQ[47]]]), ii[-iQ[12]] !== -iQ[0])
              if (ii[iQ[35]] < iQ[2]) ii[iQ[35]] = ii[-iQ[12]];
              else {
                mQ(ii[iQ[35]] += ii[-iQ[12]] * iQ[27], ii[iQ[45]] |= ii[iQ[35]] << ii[-iQ[48]], ii[-iQ[48]] += (ii[iQ[35]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[iQ[9]].push(ii[iQ[45]] & iQ[10]), ii[iQ[45]] >>= iQ[3], ii[-iQ[48]] -= iQ[3])
                } while (ii[-iQ[48]] > iQ[23]);
                ii[iQ[35]] = -iQ[0]
              } return ii[iQ[35]] > -iQ[0] && ii[iQ[9]].push((ii[iQ[45]] | ii[iQ[35]] << ii[-iQ[48]]) & iQ[10]), UQ(ii[iQ[9]])
        }

        function vi(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = Ii(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }

        function Si(...ii) {
          ii[iQ[11]] = iQ[2]
        }

        function Pi(...ui) {
          var Ui;
          if (mQ(ui[iQ[11]] = iQ[2], Ui = function(...ui) {
              return vi(146) in RQ && function(...ii) {
                ii[iQ[11]] = iQ[2]
              }(), CX = ui, li[ii].apply(this)
            }, ui[-iQ[50]] = ei[ii]), ui[-iQ[50]]) {
            function Ri(...ii) {
              for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = '9WFolYfXaEqmIgPJMsjDTC"i:*$[|zv?x@+ypwZUShVKGkLc5u)^{,}/!#8>0~RHB<32&_=6nt1Aeb]4Qd;(%r.O`N7', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[4]] = ii[iQ[32]].length, ii[iQ[9]] = [], ii[-iQ[51]] = iQ[2], ii[iQ[8]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[iQ[52]] = iQ[2]; ii[iQ[52]] < ii[iQ[4]]; ii[iQ[52]]++)
                if (ii[-iQ[47]] = ii[iQ[0]].indexOf(ii[iQ[32]][ii[iQ[52]]]), ii[-iQ[47]] !== -iQ[0])
                  if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[-iQ[47]];
                  else {
                    mQ(ii[iQ[23]] += ii[-iQ[47]] * iQ[27], ii[-iQ[51]] |= ii[iQ[23]] << ii[iQ[8]], ii[iQ[8]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                    do {
                      mQ(ii[iQ[9]].push(ii[-iQ[51]] & iQ[10]), ii[-iQ[51]] >>= iQ[3], ii[iQ[8]] -= iQ[3])
                    } while (ii[iQ[8]] > iQ[23]);
                    ii[iQ[23]] = -iQ[0]
                  } return ii[iQ[23]] > -iQ[0] && ii[iQ[9]].push((ii[-iQ[51]] | ii[iQ[23]] << ii[iQ[8]]) & iQ[10]), UQ(ii[iQ[9]])
            }

            function Wi(...ii) {
              return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = Ri(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
            }

            function mi(...ii) {
              var ui;
              mQ(ii[iQ[11]] = iQ[2], ui = function(...ii) {
                mQ(ii[iQ[11]] = iQ[0], this.capacity = ii[iQ[2]], this.length = iQ[2], this.map = {}, this.head = iQ[44], this.tail = iQ[44])
              }, ui.prototype.get = function(...ii) {
                var ui;
                return mQ(ii[iQ[11]] = iQ[0], ui = this.map[ii[iQ[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -iQ[0]
              }, ui.prototype.put = function(...ii) {
                mQ(ii[iQ[11]] = iQ[19], this.map[ii[iQ[2]]] ? (this.remove(this.map[ii[iQ[2]]]), this.insert(ii[iQ[2]], ii[iQ[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[iQ[2]], ii[iQ[0]])) : (this.insert(ii[iQ[2]], ii[iQ[0]]), this.length++))
              }, ui.prototype.remove = function(...ii) {
                mQ(ii[iQ[11]] = iQ[0], ii[iQ[26]] = ii[iQ[2]].prev, ii[-iQ[53]] = ii[iQ[2]].next), ii[-iQ[53]] && (ii[-iQ[53]].prev = ii[iQ[26]]), ii[iQ[26]] && (ii[iQ[26]].next = ii[-iQ[53]]), this.head === ii[iQ[2]] && (this.head = ii[-iQ[53]]), this.tail === ii[iQ[2]] && (this.tail = ii[iQ[26]]), delete this.map[ii[iQ[2]].key]
              }, ui.prototype.insert = function(...ii) {
                mQ(ii[iQ[11]] = iQ[19], ii[iQ[54]] = new List(ii[iQ[2]], ii[iQ[0]]), this.tail ? (this.tail.next = ii[iQ[54]], ii[iQ[54]].prev = this.tail, this.tail = ii[iQ[54]]) : (this.tail = ii[iQ[54]], this.head = ii[iQ[54]]), this.map[ii[iQ[2]]] = ii[iQ[54]])
              }, console.log(ui))
            }
            Wi(iQ[33]) in RQ && mi(), ui[-iQ[50]]
          }
          return Ui
        }
        vi(145) + "3" in RQ && Si(), mi = LX[ii] || (LX[ii] = Pi())
      } else mi = li[ii]();
      if (Ui === Wi(148) + Wi(149)) {
        function Di(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = '{CLfXoPFTaS<YvMp%"Q!ue1W)m[dt`OrK?3RcA8~i#|+:hz5,n._x2w9Dgb0B&=I*jZN$6@kq4;yGsl^}HUE>(V]7J/', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[iQ[32]].length, ii[iQ[9]] = [], ii[-iQ[57]] = iQ[2], ii[iQ[8]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[iQ[55]] = iQ[2]; ii[iQ[55]] < ii[iQ[12]]; ii[iQ[55]]++)
            if (ii[iQ[56]] = ii[iQ[0]].indexOf(ii[iQ[32]][ii[iQ[55]]]), ii[iQ[56]] !== -iQ[0])
              if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[iQ[56]];
              else {
                mQ(ii[iQ[23]] += ii[iQ[56]] * iQ[27], ii[-iQ[57]] |= ii[iQ[23]] << ii[iQ[8]], ii[iQ[8]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[iQ[9]].push(ii[-iQ[57]] & iQ[10]), ii[-iQ[57]] >>= iQ[3], ii[iQ[8]] -= iQ[3])
                } while (ii[iQ[8]] > iQ[23]);
                ii[iQ[23]] = -iQ[0]
              } return ii[iQ[23]] > -iQ[0] && ii[iQ[9]].push((ii[-iQ[57]] | ii[iQ[23]] << ii[iQ[8]]) & iQ[10]), UQ(ii[iQ[9]])
        }

        function Zi(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = Di(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }

        function Xi(...ii) {
          ii[iQ[11]] = iQ[2]
        }
        return Zi(150) + "K" in RQ && Xi(), {
          [Zi(159) + Zi(160)]: mi
        }
      }
      return mi
    }

    function mQ() {
      mQ = function() {}
    }
    mQ(xX = {}, aX = ['Dir"exmx}/1Bst', 'e$G"S4G]=E(5KFG%(;kZw[9=BEzEeFyk}iX', "bU)2o]<?;N_gBj+N:_Cqh_3~=a1Bs{CDj=*b*Q[[i~2@`H7&d:j", "UUCHK{=&]~_/|Rf`;]cbWR5.JoDuZWPN}*j", "Cw~qO4p?:`+b4Ff&;9Wf;SC2(Tx@$Oi6EQC!%1kR4LKa06Y`A5Zs", "m9nYd7y?>p*.<}/fl}gQ<Ev", "bUkY%{xx8E.#dj~w=}yg0Q??t", 'l]!yNiV2/o+.ell`g_{fgRTPups"/W},v}"b9!5e2pp2q[m=lEb1>#cl', "?i0w?dg)lE_/viacjc3q0MPNpdt;X", '*`[2DZx"VN<2/WIk', 'TI9L[ZAVLuKa=t!D~`U@lR:r$d5q]O%I;c{f?8Nr[a"U5D9I8".bf', "D_~Jfi@aio++_j", '|5bkh2s0m~v!(9@&"v', 'J9X""dpB=QRbXt>;^,LQ{ZY)5<6"GYGW0"/y=U+=NNjoX', "hwKYz52=9=2@ZH;6_0LQ]?OlZ3$Z^6T", "h7{fG]KSw5ibK}%.ncuLf.F~0,}~a48@NwJkLuXJ[aRqWj", 'U_W)81Wps~U@OjHN3"zw/', '&_SPn;z7"L&', 'y9!qwM=gnT~b`9"roEX', "P?@uw4_)?dQY&jmDlZ#s$R!o2oF`X", "jZ]sNx^B6$:bWE9fYQ]g", "?]+:zx8?NL,xQ;zIWa?2K1|OG$S6X", '_k@wx9R"7a::Ft/7Ij2y[8I))}byCM<7fwtP}]%l', 'h"Ws"ZIIPpEB&9}mN?=fzD;R*`5b@H#mI"@k37VOg~jHj8JIM@PL%20l', ":n1kC95!0UwHCR|I{;,bwiFl", "hQtPo9F&Rd1THjgD;e`!+u_?1U;#U8&)znx2,", "p5*qb&5w1g", "LcL);MGe1g*2_jt)6?D1m.[[0$gM?MSI%E+YW1D~XEXWB4X;TY`!=", "[iRsu#D=T`}$}FqOUe&wkMFOfU?`W5GWBnytJ~gpBE#E$Y", "&]tyVn>d}dmu24?cJL:Qg7jo_]]/Ct", "JisP}iv", 'e?I:IQ5oYQ0`BfBmy"hfu7##EUTu*lbfV$+k#yPPa`', "K`!g*Mf!JNMB}j", "|FxcAi_a1J$Z$Y/I=dWL7Qio&L{:}8NrS0pLJ8g2(5OHY&j;zjl", '27UuV{l="pjQ4cU)&ciL', "R5hqFyQl", "Qi3bVh0I$={", '|_ks+uVyp=KwWi_k<_&y<#PN7aQY*c}mx"vQg#}oa5m', "]Lk1fQD~/pPQ4+}fa]k)hB@=:FD3X", 'M9BsP7gpVpf"Do^rfiEbguB7Y', '#<AQw[x"b5*kX', "=?S{)[7a:F`_([nfQIA:E~hrQNjlFtOw]$Qu9mSPP", "W}qLrZ4.E5E<eFw`b6WhU~mX", 'mUq"81Ia|}8E3oTm;"HZrQ{BaUQ@|RM.%E+P?d1?W/Nkm~A7ay)kL]U)YpbRX', 'q7(y"<4XfFD@9[=,*]="c1/.2oxBSZC,*"WQEzZX', '~,xP"~*[p]!=!D27', "%EIQ<8v", "U:0q{_x]Jo", ',L|Pty!"jLo$kcI;b_OZ(dOB|=k#.j', '{jK:|n{2SN/#xxxk0yL|h_,~Xa1YkFoDB5hsb&toC$zyo;nm"QBs.Mv', 'Nd%k(B3~"anxQ+&)4v', ']_6"B2TP?=hFXWjkV7VPA1[owFEBGxt;Yw!JgV/.q3L,jDk)`Ql', 'C]c"{_R.e,XsA[:6nk<L', 'y9Jujyj655=f;HbfgiQkDB~lm,p+sMZf{;c"A5Ul:,g!0MLk3n@u@', "/ELf;:^I;~aew9P6v?xuWU!rQp<B%Fd&>eKLcII&O$A&}l50", "(iakn_noR=FC&j47.;+10:M.P", 'i`?@nZ(p[}Bgj{.`.9DLS4K.=L?U:Ylk+")Zz{5X', "{QJYf|>x#J};kF8IgwxuzDq)gu]", '`]cb.!"P%~R}ozTD+LGswBLNBa33.F0ccikZ@', "/ExCouKrb=/u=tB72,kL]#uP[gzy+Zuw_@IQ6iP6[<je[8BIqw/keD|?7}6", 'L*wC84boA$mUcZ5`b7K@5"K.7N}HDZu.nU0wRxKX', "0;!qe1G]tN#Y6Hh`]ju:+&SxZL$:sR+Oz@4q.55rr,;ueDD;QLVk$zC~[}Q", "Kng!,iK`?/M3j{&)PZCwPxv", "{Q?:NxoNoU::JY", "lL,yZ!ggJp7kzj|NxLwygU.o>N2@D;$;", 'w,y"y9I~3Q^>AiVrryPh9!^UMJz}i~LN}ZBQf.Nx1U"PxOD6xv', ')LR"2;aOK~)kUZ{@37~"WuEOn<f"fc$e3_WQ*<5rzQg!E5*m8@XQK{Y=dE@$X', 'u$)Y*M@BM5o#cc<7(_6fY#qa0F0Fz[1Dtc1ypzps@/Jd0o_=!T5qXHGxk}"', "cwQ23yTx5TvQN8WI@X", "7aWQEmv", 'mjl"p~oJ)d|Z&4D6O,lqL&#r@Fo;%RiNpkI:%Dyyp=r9"Fg;K:C!>?.x*5C_v', 'O"MP<85._]3qTlY6?;lHi#(O3NkO{opwb7@C75UV`L.', "sy;kn8LJ7d$bA}WfeLiY2~PX+ND", "lEs17B?BJNi+e[WIE;iL", "==Yw6I():,CQ~;Lk)X", '>"uQ+U2)(`QZx&@)|$PsXVdX', '+s"HS{lBqaMbU8j*dQuQTVB7LUOO6WhO>"EyfD{=P', "Z]9fV26N5Ue`Do>&Pau2h.1?&N^+08aN!v", "ijv)tHkrUTU<v}!m;9[L", "`]NC98L6sC!qP{|I", '!"{"11TNDNv;xHuwvZ}hCR+?],,!c{}fQF$"C{_?m~#duFg', "Ny8qpyv", '<Li:L&c)6~C,cR]eD$q"mS%~`dhHW9s;&E}Qz2z7Np5Ti~<0iv', "*aeY@DRS@U?F6W+6.;AZ2bv", "0UhqlR}[4L|&_jSfX=/k]#C=u,q,6W1m]QaPVSIIzN", ":;BQx7W~`]|E#lP", "^9*w!U72?}", "Ekx{TRVO1gL!ht%@,}W|DQ%~#=Sd#c@00e)Pa", '?`Jka&^atpiEN{9I]7,wCV}P@FyZk{^&a;h"X?g&a5>}H}mDz"QLvEQBH,M', 'D`%Y>Hs?VpxB]&X`$70fM9%?W/t"m8%7I"xu3zu[P~gLMYFf', 'LqPhsUSXu,:6x&p&}Z9"sH(2laC~5~i=V$@bq[()MTm:uFR7jYW)f', 'g=jq@|io<o1w:&oN5`|1%]0)xQ.7OjrDn;~"h5U=,ofU?oWIJjMk{<EOdg~', "V,:Q4x;]5$d=#Fw&[QU@X&p):~;j69BI+,|i5?2?TU!g+6/f~,/C", "Z7RQs7urRdPQt9*msi!csR2=OoZ2OfaDY]qZH94#NLYW6&c&<F6|O", "+nfC.:1V)3Pop})eq7u1B]zOyFfsqf#fseUk|UAOVNso$9;6NqnCXHv", '*"[@kM`w(J0j8R]@7w;kA]PP8LL!z.q=D9>c>7d]6$s_g}3&5;0"6]oNn37', 'C*|2;S+)tC/j!D=@I"|PTUr.Fd4>$&Y*}qSiRx~)8NnZl6k)', 'QQ?@xx3=h]>:z5v&eEb@N]@O"L6o=;Jft=l', "!<9:(;4SEUte4lj;rID@!Rp=i~Ws>8Bc_U+iXH??A~1<#c:N{v", '($KQ}Rww{LKw{ZxNje"q&Mio(JpdvjrD2"h)1Uv=,QnUvm1c', "L.;kf4S`k/3b>+tkYZm)e5eJf,qFuFm;,q>wl&Po{}|R([iN", "!5TyW1a&vEKRI[zfM91kUzy=q/?1l;bfSv", "(e?Yei(~9/M=Xz>=;]ZH8U,&,Q]Yp5W7TdwuLUC&P", 'y,nuTy#""E~3.8)`^F;kBU%~@5WshYv0y0QPK](BMTZBOj(cv*6!>9nNg~@', "tEe|p?E~Y", ",aJy4UoPp==HPid0]iOQE?3_!$PMTcM`0eC!FUza7d.", "YQ6|D87&CU8+++5w7I[:3H5X2]m9uFo", 'OQ=blUT!G$d5ROUe=EKQRu#"&]ZFm+kwFZsL#R}X', "*,[1K14]oFCf=tVr?7jH[mv", "JIFPlHal>p%u,}kesYz{wM.o.a@$!FjOKv", "^9|Lr:N[0FP[vio", "1n6Q)2a&`dSyWfleeQrqJ89pZL]@{;E0^7Xf8R+~SN", "Rn_C?;}X", "JISkhif!d}[1NcM0d__yax+~=aS<SE>`kjFuJJG`.]!=afnD", '1"O!R&:"UgTo}D{7k?R"(;)pNLGb}5ZIeI6s!y%Vuo', ";i8gz|mP8ah#:Y", ")QT~}WO^", "=}rQyyTX", 'Bg8f[!&_`%l"YE!o', "o7Xa!qGM)$+s,g#B", "TfLAeyoFF9x`^dI", 'MNQ@l(l:s6.CgI.q>"3', "H/K9~q0:L>%agI5Mte/", '!Y15gLoTL^=`/"({@o3', ".qJA.|5}`V%egIX7)Y/", "R%b&[)Sg<XUK`ft&VHqBk{xeMdTaY:T", 'VXjBPCi`uP,ow"Zc:a`K<."N{V]oFdt', "DD=r51T1qlUKgK_^Raa5m.z6V7Z6+)T", 'xY6FH.T1B7I2fI[^$f"r:1uZ!E{)2Ih', '$fFK/*KeMdXow"Zc:a$K<."N9Gzn!0G', "=HFK}S5zD7Z6,M!~$O43f.DT~A]nJ", '3"DkbR,l', "h)~9%W|7", ";.L>4#Wu", ".H1Sxh0", "exb]p", "ElU}g$fu", "s~X>`+0", "A`LsJAJ4", "<lpX2Us0", "f=luC1(7", "L=niG", "ki~t@//;", "6W}I%L^;", "clHt_", "8W?<v:HA", "u~C73FaA", "oJ3xG&!F", "5uEFzAv;", "xc6VG", "@$U`};YL", ",g_K0s)L", ':p%6H}=x0T"/Y83]jdKwggO217#*D&3]1q.)1j:VPk*,u!jp&pW|w', "i]?O#{U8_S`)I0F^/D;a}}6n3pYVo:F^)h!LWW%M/#`.C[IzH9", "Yu95]M=?7{", ")$GHSUH8s(", "y~NsqGXBON", "E!V5Z}IQ", ",kqm", "~gp?`0#C", "Yz(G[", "oZ.q9~TX", "CCVO><rX", "[[?&r<y{EV", "??ZCjxZV", "0GK.=bU", "dnwQLz;)h", "0GK.=bgV", "1=:w", "W:Q<=21r", "W#uyq870", "+:0VI", "wDTk7m[Z", "M@x1+", "tT@<q!4Z", "u~O;7", "{(S4*kr", "|PzN@A+;", "OTW4XQH;", "Pygw<`n}", "+ma8%6j}", "+q^s", "9wHI%R_}", "QLbO", ")ZfHyD8=>%w!D1TDhjWO", "gvOeUgW0J:|+@6`hhW<H", "Op/X94ULH~3J|T;7gX`O", "kFaHfX>g2O)V9AehgZ[O", "6_(R*m1:", "wiNX?4@,", "&hd&Rg},", "a*1V+", "&hd&:cS7", "K]N|/", '+*"PvErZv3<', "]8/fj6QYX<E", "!3w{*a{{JBO", "To`8YWvTOF%", ".R3#b@DD4)3", "~B|P)||UO%g", "p#DXr*0wj6&", "Hw!kvj7<:(aD:", "1_UGvjm}", "92IC"]), mQ(AX = function(...ii) {
      mQ(ii[iQ[11]] = iQ[2], ii[-iQ[13]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ii[iQ[0]] = iQ[16], ii[iQ[4]] = []);
      try {
        mQ(ii[iQ[0]] = Object, ii[iQ[4]][iQ[25]]("".__proto__.constructor.name))
      } catch (aX) {}
      ii: for (ii[iQ[12]] = iQ[2]; ii[iQ[12]] < ii[-iQ[13]][iQ[11]]; ii[iQ[12]]++) try {
        for (ii[iQ[0]] = ii[-iQ[13]][ii[iQ[12]]](), ii[iQ[14]] = iQ[2]; ii[iQ[14]] < ii[iQ[4]][iQ[11]]; ii[iQ[14]]++)
          if (typeof ii[iQ[0]][ii[iQ[4]][ii[iQ[14]]]] === iQ[15]) continue ii;
        return ii[iQ[0]]
      } catch (aX) {}
      return ii[iQ[0]] || this
    }() || {}, MX = AX.TextDecoder, bX = AX.Uint8Array, JX = AX[iQ[89]], wX = AX.String || String, BX = AX.Array || Array, pX = function(...ii) {
      return mQ(ii[iQ[11]] = iQ[2], ii[iQ[26]] = new BX(iQ[39]), ii[-iQ[6]] = wX[iQ[22]] || wX.fromCharCode, ii[-iQ[17]] = []),
        function(...ui) {
          for (mQ(ui[iQ[11]] = iQ[0], ui[-iQ[20]] = iQ[16], ui[iQ[19]] = iQ[16], ui[iQ[4]] = ui[iQ[2]][iQ[11]], ii[-iQ[17]][iQ[11]] = iQ[2]), ui[iQ[18]] = iQ[2]; ui[iQ[18]] < ui[iQ[4]];) mQ(ui[iQ[19]] = ui[iQ[2]][ui[iQ[18]]++], ui[iQ[19]] <= iQ[38] ? ui[-iQ[20]] = ui[iQ[19]] : ui[iQ[19]] <= 223 ? ui[-iQ[20]] = (ui[iQ[19]] & iQ[109]) << iQ[8] | ui[iQ[2]][ui[iQ[18]]++] & iQ[21] : ui[iQ[19]] <= iQ[51] ? ui[-iQ[20]] = (ui[iQ[19]] & iQ[6]) << iQ[24] | (ui[iQ[2]][ui[iQ[18]]++] & iQ[21]) << iQ[8] | ui[iQ[2]][ui[iQ[18]]++] & iQ[21] : wX[iQ[22]] ? ui[-iQ[20]] = (ui[iQ[19]] & iQ[23]) << iQ[73] | (ui[iQ[2]][ui[iQ[18]]++] & iQ[21]) << iQ[24] | (ui[iQ[2]][ui[iQ[18]]++] & iQ[21]) << iQ[8] | ui[iQ[2]][ui[iQ[18]]++] & iQ[21] : (ui[-iQ[20]] = iQ[21], ui[iQ[18]] += iQ[12]), ii[-iQ[17]][iQ[25]](ii[iQ[26]][ui[-iQ[20]]] || (ii[iQ[26]][ui[-iQ[20]]] = ii[-iQ[6]](ui[-iQ[20]]))));
          return ii[-iQ[17]].join("")
        }
    }()), uQ(iQ[110]) in RQ && function(...ii) {
      function ui(...ii) {
        for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[26]] = 'J/g3"hTG9A>jtI^%~7_uk;iH:YB5.RF@&vcM*fS8{wWqQ[oZaKseE=$VDn0XPdl61CUb|2`rLON}#(?p)xy,+z!]4<m', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[33]] = ii[iQ[32]].length, ii[iQ[18]] = [], ii[iQ[36]] = iQ[2], ii[-iQ[37]] = iQ[2], ii[iQ[35]] = -iQ[0]), ii[iQ[3]] = iQ[2]; ii[iQ[3]] < ii[iQ[33]]; ii[iQ[3]]++)
          if (ii[iQ[34]] = ii[iQ[26]].indexOf(ii[iQ[32]][ii[iQ[3]]]), ii[iQ[34]] !== -iQ[0])
            if (ii[iQ[35]] < iQ[2]) ii[iQ[35]] = ii[iQ[34]];
            else {
              mQ(ii[iQ[35]] += ii[iQ[34]] * iQ[27], ii[iQ[36]] |= ii[iQ[35]] << ii[-iQ[37]], ii[-iQ[37]] += (ii[iQ[35]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
              do {
                mQ(ii[iQ[18]].push(ii[iQ[36]] & iQ[10]), ii[iQ[36]] >>= iQ[3], ii[-iQ[37]] -= iQ[3])
              } while (ii[-iQ[37]] > iQ[23]);
              ii[iQ[35]] = -iQ[0]
            } return ii[iQ[35]] > -iQ[0] && ii[iQ[18]].push((ii[iQ[36]] | ii[iQ[35]] << ii[-iQ[37]]) & iQ[10]), UQ(ii[iQ[18]])
      }

      function Ui(...ii) {
        return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = ui(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
      }
      ii[iQ[11]] = iQ[2], mQ(ii[-iQ[40]] = uQ(118) + Ui(119) + Ui(iQ[46]), ii[iQ[0]] = Ui(121) + Ui(iQ[85]) + Ui(123) + Ui(124) + "?", ii[iQ[19]] = Ui(125) + Ui(126) + Ui(iQ[38]) + Ui(iQ[39]) + Ui(129) + Ui(iQ[20]), ii[-iQ[40]].match(ii[iQ[0]] + ii[iQ[19]]))
    }(), mQ(LX = Object[uQ(iQ[59])](iQ[44]), CX = void 0), mQ(oX = (...ii) => {
      function ui(...ii) {
        return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[-iQ[67]] = 'r;oKSZlDCNdRihtfGOMUjEeLz0mXV5x1@J(Qb%<sTa&?>ywp"6FP=Y9_v.BuIH/)#[3`WkcA~,n{]4g+!^q8*:|7$}2', ii[iQ[19]] = "" + (ii[iQ[2]] || ""), ii[iQ[68]] = ii[iQ[19]].length, ii[-iQ[64]] = [], ii[iQ[14]] = iQ[2], ii[iQ[70]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[iQ[3]] = iQ[2]; ii[iQ[3]] < ii[iQ[68]]; ii[iQ[3]]++)
            if (ii[-iQ[69]] = ii[-iQ[67]].indexOf(ii[iQ[19]][ii[iQ[3]]]), ii[-iQ[69]] !== -iQ[0])
              if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[-iQ[69]];
              else {
                mQ(ii[iQ[23]] += ii[-iQ[69]] * iQ[27], ii[iQ[14]] |= ii[iQ[23]] << ii[iQ[70]], ii[iQ[70]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[-iQ[64]].push(ii[iQ[14]] & iQ[10]), ii[iQ[14]] >>= iQ[3], ii[iQ[70]] -= iQ[3])
                } while (ii[iQ[70]] > iQ[23]);
                ii[iQ[23]] = -iQ[0]
              } return ii[iQ[23]] > -iQ[0] && ii[-iQ[64]].push((ii[iQ[14]] | ii[iQ[23]] << ii[iQ[70]]) & iQ[10]), UQ(ii[-iQ[64]])
        }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
      }
      ii[iQ[11]] = iQ[0], uQ(161) + "1" in RQ && function(...ii) {
        function ui(...ii) {
          return ii[iQ[11]] = iQ[0], ii[iQ[2]][iQ[0]] * iQ[72] + (ii[iQ[2]][iQ[2]] < iQ[2] ? iQ[71] | ii[iQ[2]][iQ[2]] : ii[iQ[2]][iQ[2]])
        }

        function Ui(...ii) {
          switch (ii[iQ[11]] = iQ[0], ((ii[iQ[2]] & iQ[71]) !== iQ[2]) * iQ[0] + (ii[iQ[2]] < iQ[2]) * iQ[19]) {
            case iQ[2]:
              return [ii[iQ[2]] % iQ[71], Math.trunc(ii[iQ[2]] / iQ[72])];
            case iQ[0]:
              return [ii[iQ[2]] % iQ[71] - iQ[71], Math.trunc(ii[iQ[2]] / iQ[72]) + iQ[0]];
            case iQ[19]:
              return [((ii[iQ[2]] + iQ[71]) % iQ[71] + iQ[71]) % iQ[71], Math.round(ii[iQ[2]] / iQ[72])];
            case iQ[12]:
              return [ii[iQ[2]] % iQ[71], Math.trunc(ii[iQ[2]] / iQ[72])]
          }
        }
        ii[iQ[11]] = iQ[2], mQ(ii[iQ[73]] = ui([iQ[19], iQ[9]]), ii[iQ[32]] = ui([iQ[0], iQ[19]]), ii[iQ[19]] = ii[iQ[73]] + ii[iQ[32]], ii[iQ[18]] = ii[iQ[19]] - ii[iQ[32]], ii[iQ[74]] = ii[iQ[18]] * iQ[19], ii[iQ[75]] = ii[iQ[74]] / iQ[19], console.log(Ui(ii[iQ[19]])), console.log(Ui(ii[iQ[18]])), console.log(Ui(ii[iQ[74]])), console.log(Ui(ii[iQ[75]])))
      }();
      const Ui = function(ii) {
          var ui;
          return {
            meta: {
              ...ii.meta,
              formatVersion: 9,
              variation: null !== (ui = ii.meta.variation) && void 0 !== ui ? ui : null
            },
            initialChunks: ii.initialChunks.map((ii => ({
              chunkPos: ii.chunkPos,
              rle: XX(ii.rle),
              sharedBlockData: dX("sharedBlockData", ii.sharedBlockData)
            }))),
            ticks: ii.ticks.map(KX),
            editState: ii.editState
          }
        }(ii[iQ[2]]),
        ei = nZ(9);
      ii[iQ[0]] = iQ[16];
      try {
        function li(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[-iQ[76]] = 'kXdSfrHQclERJjDCqWGbVpBa6(^9&"{?@/y583z+!*$[1.7;,Uw_tM40>s:#L|]u%xAKYN`P<oO2FTh~mIg)iZ}evn=', ii[iQ[19]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[iQ[19]].length, ii[iQ[9]] = [], ii[-iQ[77]] = iQ[2], ii[iQ[53]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[-iQ[45]] = iQ[2]; ii[-iQ[45]] < ii[iQ[12]]; ii[-iQ[45]]++)
            if (ii[iQ[34]] = ii[-iQ[76]].indexOf(ii[iQ[19]][ii[-iQ[45]]]), ii[iQ[34]] !== -iQ[0])
              if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[iQ[34]];
              else {
                mQ(ii[iQ[23]] += ii[iQ[34]] * iQ[27], ii[-iQ[77]] |= ii[iQ[23]] << ii[iQ[53]], ii[iQ[53]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[iQ[9]].push(ii[-iQ[77]] & iQ[10]), ii[-iQ[77]] >>= iQ[3], ii[iQ[53]] -= iQ[3])
                } while (ii[iQ[53]] > iQ[23]);
                ii[iQ[23]] = -iQ[0]
              } return ii[iQ[23]] > -iQ[0] && ii[iQ[9]].push((ii[-iQ[77]] | ii[iQ[23]] << ii[iQ[53]]) & iQ[10]), UQ(ii[iQ[9]])
        }

        function Gi(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = li(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }

        function Ii(...ii) {
          mQ(ii[iQ[11]] = iQ[2], ii[iQ[81]] = function(...ii) {
            if (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = ii[iQ[2]].length), ii[iQ[0]] < iQ[19]) return iQ[2];
            if (mQ(ii[iQ[32]] = Math.max(...ii[iQ[2]]), ii[-iQ[78]] = Math.min(...ii[iQ[2]])), ii[iQ[32]] === ii[-iQ[78]]) return iQ[2];
            for (mQ(ii[iQ[18]] = Array(ii[iQ[0]] - iQ[0]).fill(Number.MAX_SAFE_INTEGER), ii[iQ[14]] = Array(ii[iQ[0]] - iQ[0]).fill(Number.MIN_SAFE_INTEGER), ii[iQ[8]] = Math.ceil((ii[iQ[32]] - ii[-iQ[78]]) / (ii[iQ[0]] - iQ[0])), ii[iQ[40]] = iQ[2]), ii[iQ[55]] = iQ[2]; ii[iQ[55]] < ii[iQ[0]]; ii[iQ[55]]++) ii[iQ[2]][ii[iQ[55]]] !== ii[-iQ[78]] && ii[iQ[2]][ii[iQ[55]]] !== ii[iQ[32]] && mQ(ii[iQ[40]] = Math.floor((ii[iQ[2]][ii[iQ[55]]] - ii[-iQ[78]]) / ii[iQ[8]]), ii[iQ[18]][ii[iQ[40]]] = Math.min(ii[iQ[18]][ii[iQ[40]]], ii[iQ[2]][ii[iQ[55]]]), ii[iQ[14]][ii[iQ[40]]] = Math.max(ii[iQ[14]][ii[iQ[40]]], ii[iQ[2]][ii[iQ[55]]]));
            for (mQ(ii[iQ[56]] = Number.MIN_SAFE_INTEGER, ii[iQ[80]] = ii[-iQ[78]]), ii[iQ[79]] = iQ[2]; ii[iQ[79]] < ii[iQ[0]] - iQ[0]; ii[iQ[79]]++) ii[iQ[18]][ii[iQ[79]]] === Number.MAX_SAFE_INTEGER && ii[iQ[14]][ii[iQ[79]]] === Number.MIN_SAFE_INTEGER || mQ(ii[iQ[56]] = Math.max(ii[iQ[56]], ii[iQ[18]][ii[iQ[79]]] - ii[iQ[80]]), ii[iQ[80]] = ii[iQ[14]][ii[iQ[79]]]);
            return ii[iQ[56]] = Math.max(ii[iQ[56]], ii[iQ[32]] - ii[iQ[80]]), ii[iQ[56]]
          }, console.log(ii[iQ[81]]))
        }
        Gi(162) + "x" in RQ && Ii(), ii[iQ[0]] = ei[Gi(163)](Ui)
      } catch (mi) {
        function vi(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[-iQ[82]] = 'UVr/I4h&vw@*$+%]5kD|Ljsm)_c><pQuC"W~Y?1{:X6=Nq[y}JSGKgndalEFtPM2e!RO0xT`i8;Zz.93b#HoAf(7^,B', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[iQ[32]].length, ii[iQ[83]] = [], ii[iQ[45]] = iQ[2], ii[-iQ[13]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[iQ[3]] = iQ[2]; ii[iQ[3]] < ii[iQ[12]]; ii[iQ[3]]++)
            if (ii[iQ[34]] = ii[-iQ[82]].indexOf(ii[iQ[32]][ii[iQ[3]]]), ii[iQ[34]] !== -iQ[0])
              if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[iQ[34]];
              else {
                mQ(ii[iQ[23]] += ii[iQ[34]] * iQ[27], ii[iQ[45]] |= ii[iQ[23]] << ii[-iQ[13]], ii[-iQ[13]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[iQ[83]].push(ii[iQ[45]] & iQ[10]), ii[iQ[45]] >>= iQ[3], ii[-iQ[13]] -= iQ[3])
                } while (ii[-iQ[13]] > iQ[23]);
                ii[iQ[23]] = -iQ[0]
              } return ii[iQ[23]] > -iQ[0] && ii[iQ[83]].push((ii[iQ[45]] | ii[iQ[23]] << ii[-iQ[13]]) & iQ[10]), UQ(ii[iQ[83]])
        }

        function Si(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = vi(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }

        function Pi(...ii) {
          var ui;
          mQ(ii[iQ[11]] = iQ[2], ui = function(...ii) {
            mQ(ii[iQ[11]] = iQ[0], this.capacity = ii[iQ[2]], this.length = iQ[2], this.map = {}, this.head = iQ[44], this.tail = iQ[44])
          }, ui.prototype.get = function(...ii) {
            var ui;
            return mQ(ii[iQ[11]] = iQ[0], ui = this.map[ii[iQ[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -iQ[0]
          }, ui.prototype.put = function(...ii) {
            mQ(ii[iQ[11]] = iQ[19], this.map[ii[iQ[2]]] ? (this.remove(this.map[ii[iQ[2]]]), this.insert(ii[iQ[2]], ii[iQ[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[iQ[2]], ii[iQ[0]])) : (this.insert(ii[iQ[2]], ii[iQ[0]]), this.length++))
          }, ui.prototype.remove = function(...ii) {
            mQ(ii[iQ[11]] = iQ[0], ii[-iQ[84]] = ii[iQ[2]].prev, ii[iQ[19]] = ii[iQ[2]].next), ii[iQ[19]] && (ii[iQ[19]].prev = ii[-iQ[84]]), ii[-iQ[84]] && (ii[-iQ[84]].next = ii[iQ[19]]), this.head === ii[iQ[2]] && (this.head = ii[iQ[19]]), this.tail === ii[iQ[2]] && (this.tail = ii[-iQ[84]]), delete this.map[ii[iQ[2]].key]
          }, ui.prototype.insert = function(...ii) {
            mQ(ii[iQ[11]] = iQ[19], ii[iQ[19]] = new List(ii[iQ[2]], ii[iQ[0]]), this.tail ? (this.tail.next = ii[iQ[19]], ii[iQ[19]].prev = this.tail, this.tail = ii[iQ[19]]) : (this.tail = ii[iQ[19]], this.head = ii[iQ[19]]), this.map[ii[iQ[2]]] = ii[iQ[19]])
          }, console.log(ui))
        }
        throw Si(164) in RQ && Pi(), mQ(console[Si(165)](Ui), ei[Si(166)](Ui, {
          [Si(iQ[94]) + Si(168)](...ii) {
            function ui(...ii) {
              return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
                for (mQ(ii[iQ[11]] = iQ[0], ii[-iQ[88]] = 'FZ02x^DeW*1(u[+@fI&=JM]#XA7$iqrvV<hzl`pt:4%}KB~9|.H)CQk53TU!S"sn>Rjw{?PcL8_6;yNEo,GmaOdgYb/', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[-iQ[87]] = ii[iQ[32]].length, ii[iQ[18]] = [], ii[iQ[85]] = iQ[2], ii[iQ[76]] = iQ[2], ii[iQ[12]] = -iQ[0]), ii[-iQ[86]] = iQ[2]; ii[-iQ[86]] < ii[-iQ[87]]; ii[-iQ[86]]++)
                  if (ii[iQ[34]] = ii[-iQ[88]].indexOf(ii[iQ[32]][ii[-iQ[86]]]), ii[iQ[34]] !== -iQ[0])
                    if (ii[iQ[12]] < iQ[2]) ii[iQ[12]] = ii[iQ[34]];
                    else {
                      mQ(ii[iQ[12]] += ii[iQ[34]] * iQ[27], ii[iQ[85]] |= ii[iQ[12]] << ii[iQ[76]], ii[iQ[76]] += (ii[iQ[12]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                      do {
                        mQ(ii[iQ[18]].push(ii[iQ[85]] & iQ[10]), ii[iQ[85]] >>= iQ[3], ii[iQ[76]] -= iQ[3])
                      } while (ii[iQ[76]] > iQ[23]);
                      ii[iQ[12]] = -iQ[0]
                    } return ii[iQ[12]] > -iQ[0] && ii[iQ[18]].push((ii[iQ[85]] | ii[iQ[12]] << ii[iQ[76]]) & iQ[10]), UQ(ii[iQ[18]])
              }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
            }
            return CX = [ii, {}], WQ(Si(iQ[77]), ui(iQ[115]) + ui(iQ[47]), ui(172) + ui(173))[ui(174) + ui(175)]
          }
        })), mi
      }
      const Ri = EZ(9, ii[iQ[0]]),
        Wi = HD[iQ[89]][ui(176)](iQ[9]);
      return Wi[ui(177) + ui(iQ[74]) + "E"](9), HD[iQ[89]].concat([Wi, Ri])
    }, FX = (...ii) => {
      function ui(...ii) {
        return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[26]] = '{:}.yP*us8AX&Beqf4K;d$O/,lc!Jo7+k#%[<=~pZg5VFhjiENnwUQM0`32|mz_(?v]CYHD@SRI^TG6Wa9x"r>L1tb)', ii[iQ[32]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[iQ[32]].length, ii[iQ[91]] = [], ii[-iQ[23]] = iQ[2], ii[iQ[8]] = iQ[2], ii[iQ[35]] = -iQ[0]), ii[-iQ[90]] = iQ[2]; ii[-iQ[90]] < ii[iQ[12]]; ii[-iQ[90]]++)
            if (ii[iQ[40]] = ii[iQ[26]].indexOf(ii[iQ[32]][ii[-iQ[90]]]), ii[iQ[40]] !== -iQ[0])
              if (ii[iQ[35]] < iQ[2]) ii[iQ[35]] = ii[iQ[40]];
              else {
                mQ(ii[iQ[35]] += ii[iQ[40]] * iQ[27], ii[-iQ[23]] |= ii[iQ[35]] << ii[iQ[8]], ii[iQ[8]] += (ii[iQ[35]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[iQ[91]].push(ii[-iQ[23]] & iQ[10]), ii[-iQ[23]] >>= iQ[3], ii[iQ[8]] -= iQ[3])
                } while (ii[iQ[8]] > iQ[23]);
                ii[iQ[35]] = -iQ[0]
              } return ii[iQ[35]] > -iQ[0] && ii[iQ[91]].push((ii[-iQ[23]] | ii[iQ[35]] << ii[iQ[8]]) & iQ[10]), UQ(ii[iQ[91]])
        }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
      }
      ii[iQ[11]] = iQ[0], ui(179);
      const Ui = CZ(ii[iQ[2]]);
      if (Ui[ui(180) + ui(181)]) {
        function ei(...ii) {
          for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[95]] = '*KtkfPAVoBCiDIX2u0&~?Z(b",7^|1_9UqlL`SgY/n}EM[{p+F3W@Q5%T!mGH=cN$:J>ayr<RO])esdhjvw4xz6.#;8', ii[-iQ[93]] = "" + (ii[iQ[2]] || ""), ii[iQ[12]] = ii[-iQ[93]].length, ii[-iQ[36]] = [], ii[iQ[45]] = iQ[2], ii[-iQ[94]] = iQ[2], ii[iQ[23]] = -iQ[0]), ii[iQ[55]] = iQ[2]; ii[iQ[55]] < ii[iQ[12]]; ii[iQ[55]]++)
            if (ii[-iQ[96]] = ii[iQ[95]].indexOf(ii[-iQ[93]][ii[iQ[55]]]), ii[-iQ[96]] !== -iQ[0])
              if (ii[iQ[23]] < iQ[2]) ii[iQ[23]] = ii[-iQ[96]];
              else {
                mQ(ii[iQ[23]] += ii[-iQ[96]] * iQ[27], ii[iQ[45]] |= ii[iQ[23]] << ii[-iQ[94]], ii[-iQ[94]] += (ii[iQ[23]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                do {
                  mQ(ii[-iQ[36]].push(ii[iQ[45]] & iQ[10]), ii[iQ[45]] >>= iQ[3], ii[-iQ[94]] -= iQ[3])
                } while (ii[-iQ[94]] > iQ[23]);
                ii[iQ[23]] = -iQ[0]
              } return ii[iQ[23]] > -iQ[0] && ii[-iQ[36]].push((ii[iQ[45]] | ii[iQ[23]] << ii[-iQ[94]]) & iQ[10]), UQ(ii[-iQ[36]])
        }

        function Ri(...ii) {
          return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = ei(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
        }

        function Wi(...ii) {
          mQ(ii[iQ[11]] = iQ[2], ii[iQ[119]] = function(...ii) {
            function Ui(...ii) {
              return ii[iQ[11]] = iQ[19], mi(Ri(li(ii[iQ[2]]), li(ii[iQ[0]])))
            }

            function ei(...ii) {
              return ii[iQ[11]] = iQ[12],
                function(...ii) {
                  var ui, Ui, ei, Ri;
                  for (mQ(ii[iQ[11]] = iQ[19], ii[iQ[26]] = ii[iQ[0]].length, ii[iQ[12]] = Array()), ii[iQ[9]] = Array(Math.ceil(ii[iQ[2]].length / iQ[19])), ui = iQ[2]; ui < ii[iQ[9]].length; ui++) ii[iQ[9]][ui] = ii[iQ[2]].charCodeAt(ui * iQ[19]) << iQ[3] | ii[iQ[2]].charCodeAt(ui * iQ[19] + iQ[0]);
                  for (; ii[iQ[9]].length > iQ[2];) {
                    for (mQ(Ri = Array(), ei = iQ[2]), ui = iQ[2]; ui < ii[iQ[9]].length; ui++) mQ(ei = (ei << iQ[99]) + ii[iQ[9]][ui], Ui = Math.floor(ei / ii[iQ[26]]), ei -= Ui * ii[iQ[26]]), (Ri.length > iQ[2] || Ui > iQ[2]) && (Ri[Ri.length] = Ui);
                    mQ(ii[iQ[12]][ii[iQ[12]].length] = ei, ii[iQ[9]] = Ri)
                  }
                  for (ii[iQ[45]] = "", ui = ii[iQ[12]].length - iQ[0]; ui >= iQ[2]; ui--) ii[iQ[45]] += ii[iQ[0]].charAt(ii[iQ[12]][ui]);
                  for (ii[-iQ[54]] = Math.ceil(ii[iQ[2]].length * iQ[3] / (Math.log(ii[iQ[0]].length) / Math.log(iQ[19]))), ui = ii[iQ[45]].length; ui < ii[-iQ[54]]; ui++) ii[iQ[45]] = ii[iQ[0]][iQ[2]] + ii[iQ[45]];
                  return ii[iQ[45]]
                }(Ri(li(ii[iQ[2]]), li(ii[iQ[0]])), ii[iQ[19]])
            }

            function Ri(...ii) {
              mQ(ii[iQ[11]] = iQ[19], ii[iQ[26]] = Gi(ii[iQ[2]])), ii[iQ[26]].length > iQ[99] && (ii[iQ[26]] = Yi(ii[iQ[26]], ii[iQ[2]].length * iQ[3]));
              var Ui = Array(iQ[99]),
                ei = Array(iQ[99]);
              for (ii[iQ[32]] = iQ[2]; ii[iQ[32]] < iQ[99]; ii[iQ[32]]++) mQ(Ui[ii[iQ[32]]] = 909522486 ^ ii[iQ[26]][ii[iQ[32]]], ei[ii[iQ[32]]] = 1549556828 ^ ii[iQ[26]][ii[iQ[32]]]);
              return ii[iQ[9]] = Yi(Ui.concat(Gi(ii[iQ[0]])), iQ[100] + ii[iQ[0]].length * iQ[3]), Ii(Yi(ei.concat(ii[iQ[9]]), eQ(ui(188), iQ[100], iQ[101])))
            }

            function Wi(...ui) {
              function Ui(...ii) {
                return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(...ii) {
                  for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = 'L,7#8F$uP1e*]"S@b+s9=!{E;/v&U~_KwD:)4^y3d}5%tgQxiz2V0|C[`Jm>p(<6?h.BckHXZMoljYARqfGINOnrWTa', ii[iQ[19]] = "" + (ii[iQ[2]] || ""), ii[iQ[4]] = ii[iQ[19]].length, ii[iQ[18]] = [], ii[iQ[45]] = iQ[2], ii[iQ[8]] = iQ[2], ii[-iQ[40]] = -iQ[0]), ii[-iQ[102]] = iQ[2]; ii[-iQ[102]] < ii[iQ[4]]; ii[-iQ[102]]++)
                    if (ii[-iQ[103]] = ii[iQ[0]].indexOf(ii[iQ[19]][ii[-iQ[102]]]), ii[-iQ[103]] !== -iQ[0])
                      if (ii[-iQ[40]] < iQ[2]) ii[-iQ[40]] = ii[-iQ[103]];
                      else {
                        mQ(ii[-iQ[40]] += ii[-iQ[103]] * iQ[27], ii[iQ[45]] |= ii[-iQ[40]] << ii[iQ[8]], ii[iQ[8]] += (ii[-iQ[40]] & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                        do {
                          mQ(ii[iQ[18]].push(ii[iQ[45]] & iQ[10]), ii[iQ[45]] >>= iQ[3], ii[iQ[8]] -= iQ[3])
                        } while (ii[iQ[8]] > iQ[23]);
                        ii[-iQ[40]] = -iQ[0]
                      } return ii[-iQ[40]] > -iQ[0] && ii[iQ[18]].push((ii[iQ[45]] | ii[-iQ[40]] << ii[iQ[8]]) & iQ[10]), UQ(ii[iQ[18]])
                }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
              }
              ui[iQ[11]] = iQ[0];
              try {
                ii[iQ[54]]
              } catch (ei) {
                ii[iQ[54]] = iQ[2]
              }
              for (mQ(ui[iQ[26]] = ii[iQ[54]] ? Ui(iQ[104]) + Ui(190) + Ui(191) : Ui(iQ[104]) + Ui(iQ[108]) + Ui(193), ui[iQ[19]] = "", ui[-iQ[30]] = iQ[16]), ui[iQ[9]] = iQ[2]; ui[iQ[9]] < ui[iQ[2]].length; ui[iQ[9]]++) mQ(ui[-iQ[30]] = ui[iQ[2]].charCodeAt(ui[iQ[9]]), ui[iQ[19]] += ui[iQ[26]].charAt(ui[-iQ[30]] >>> iQ[9] & iQ[6]) + ui[iQ[26]].charAt(ui[-iQ[30]] & iQ[6]));
              return ui[iQ[19]]
            }

            function mi(...Ui) {
              function Ri(...ii) {
                return ii[iQ[11]] = iQ[0], typeof xX[ii[iQ[2]]] === iQ[15] ? xX[ii[iQ[2]]] = function(ii) {
                  var ui, Ui, ei, Ri, Wi, mi, li;
                  for (mQ(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = iQ[2], Wi = iQ[2], mi = -iQ[0]), li = iQ[2]; li < Ui; li++) {
                    var Gi = 'pYK;LhjVDoCr4Z<9!SF/0&}ugv5Xkf`8~bR_dt*HqE"yI:wTOs+x{%#6m3U[BaM7l)zQ?]eiWNncGP@2>J1A|.$,(=^'.indexOf(ui[li]);
                    if (Gi !== -iQ[0])
                      if (mi < iQ[2]) mi = Gi;
                      else {
                        mQ(mi += Gi * iQ[27], Ri |= mi << Wi, Wi += (mi & iQ[28]) > iQ[29] ? iQ[30] : iQ[31]);
                        do {
                          mQ(ei.push(Ri & iQ[10]), Ri >>= iQ[3], Wi -= iQ[3])
                        } while (Wi > iQ[23]);
                        mi = -iQ[0]
                      }
                  }
                  return mi > -iQ[0] && ei.push((Ri | mi << Wi) & iQ[10]), UQ(ei)
                }(aX[ii[iQ[2]]]) : xX[ii[iQ[2]]]
              }
              Ui[iQ[11]] = iQ[0];
              try {
                ii[iQ[105]]
              } catch (ei) {
                ii[iQ[105]] = ""
              }
              for (mQ(Ui[iQ[26]] = ui(iQ[60]) + Ri(195) + Ri(196) + Ri(197) + Ri(iQ[7]) + Ri(199) + Ri(200) + "/", Ui[iQ[32]] = "", Ui[iQ[4]] = Ui[iQ[2]].length), Ui[iQ[18]] = iQ[2]; Ui[iQ[18]] < Ui[iQ[4]]; Ui[iQ[18]] += iQ[12])
                for (Ui[iQ[45]] = Ui[iQ[2]].charCodeAt(Ui[iQ[18]]) << iQ[99] | (Ui[iQ[18]] + iQ[0] < Ui[iQ[4]] ? Ui[iQ[2]].charCodeAt(Ui[iQ[18]] + iQ[0]) << iQ[3] : iQ[2]) | (Ui[iQ[18]] + iQ[19] < Ui[iQ[4]] ? Ui[iQ[2]].charCodeAt(Ui[iQ[18]] + iQ[19]) : iQ[2]), Ui[iQ[105]] = iQ[2]; Ui[iQ[105]] < iQ[9]; Ui[iQ[105]]++) Ui[iQ[18]] * iQ[3] + Ui[iQ[105]] * iQ[8] > Ui[iQ[2]].length * iQ[3] ? Ui[iQ[32]] += ii[iQ[105]] : Ui[iQ[32]] += Ui[iQ[26]].charAt(Ui[iQ[45]] >>> iQ[8] * (iQ[12] - Ui[iQ[105]]) & iQ[21]);
              return Ui[iQ[32]]
            }

            function li(...ii) {
              var ui, Ui;
              for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = "", ii[-iQ[106]] = -iQ[0]); ++ii[-iQ[106]] < ii[iQ[2]].length;) mQ(ui = ii[iQ[2]].charCodeAt(ii[-iQ[106]]), Ui = ii[-iQ[106]] + iQ[0] < ii[iQ[2]].length ? ii[iQ[2]].charCodeAt(ii[-iQ[106]] + iQ[0]) : iQ[2]), 55296 <= ui && ui <= 56319 && 56320 <= Ui && Ui <= 57343 && mQ(ui = 65536 + ((ui & iQ[107]) << iQ[113]) + (Ui & iQ[107]), ii[-iQ[106]]++), ui <= iQ[38] ? ii[iQ[0]] += String.fromCharCode(ui) : ui <= 2047 ? ii[iQ[0]] += String.fromCharCode(iQ[108] | ui >>> iQ[8] & iQ[109], iQ[39] | ui & iQ[21]) : ui <= iQ[117] ? ii[iQ[0]] += String.fromCharCode(224 | ui >>> iQ[24] & iQ[6], iQ[39] | ui >>> iQ[8] & iQ[21], iQ[39] | ui & iQ[21]) : ui <= 2097151 && (ii[iQ[0]] += String.fromCharCode(iQ[103] | ui >>> iQ[73] & iQ[23], iQ[39] | ui >>> iQ[24] & iQ[21], iQ[39] | ui >>> iQ[8] & iQ[21], iQ[39] | ui & iQ[21]));
              return ii[iQ[0]]
            }

            function Gi(...ii) {
              for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[0]] = Array(ii[iQ[2]].length >> iQ[19])), ii[iQ[110]] = iQ[2]; ii[iQ[110]] < ii[iQ[0]].length; ii[iQ[110]]++) ii[iQ[0]][ii[iQ[110]]] = iQ[2];
              for (ii[iQ[110]] = iQ[2]; ii[iQ[110]] < ii[iQ[2]].length * iQ[3]; ii[iQ[110]] += iQ[3]) ii[iQ[0]][ii[iQ[110]] >> iQ[45]] |= (ii[iQ[2]].charCodeAt(ii[iQ[110]] / iQ[3]) & iQ[10]) << iQ[112] - ii[iQ[110]] % iQ[111];
              return ii[iQ[0]]
            }

            function Ii(...ii) {
              for (mQ(ii[iQ[11]] = iQ[0], ii[iQ[26]] = ""), ii[iQ[19]] = iQ[2]; ii[iQ[19]] < ii[iQ[2]].length * iQ[111]; ii[iQ[19]] += iQ[3]) ii[iQ[26]] += String.fromCharCode(ii[iQ[2]][ii[iQ[19]] >> iQ[45]] >>> iQ[112] - ii[iQ[19]] % iQ[111] & iQ[10]);
              return ii[iQ[26]]
            }

            function vi(...ii) {
              return ii[iQ[11]] = iQ[19], ii[iQ[2]] >>> ii[iQ[0]] | ii[iQ[2]] << iQ[111] - ii[iQ[0]]
            }

            function Si(...ii) {
              return ii[iQ[11]] = iQ[19], ii[iQ[2]] >>> ii[iQ[0]]
            }

            function Pi(...ii) {
              return ii[iQ[11]] = iQ[12], ii[iQ[2]] & ii[iQ[0]] ^ ~ii[iQ[2]] & ii[iQ[19]]
            }

            function Di(...ii) {
              return ii[iQ[11]] = iQ[12], ii[iQ[2]] & ii[iQ[0]] ^ ii[iQ[2]] & ii[iQ[19]] ^ ii[iQ[0]] & ii[iQ[19]]
            }

            function Zi(...ii) {
              return ii[iQ[11]] = iQ[0], vi(ii[iQ[2]], iQ[19]) ^ vi(ii[iQ[2]], iQ[30]) ^ vi(ii[iQ[2]], iQ[76])
            }

            function Xi(...ii) {
              return ii[iQ[11]] = iQ[0], vi(ii[iQ[2]], iQ[8]) ^ vi(ii[iQ[2]], 11) ^ vi(ii[iQ[2]], iQ[17])
            }

            function Qi(...ii) {
              return ii[iQ[11]] = iQ[0], vi(ii[iQ[2]], iQ[23]) ^ vi(ii[iQ[2]], iQ[73]) ^ Si(ii[iQ[2]], iQ[12])
            }

            function zi(ii) {
              return vi(ii, iQ[114]) ^ vi(ii, iQ[81]) ^ Si(ii, iQ[113])
            }

            function Yi(...ui) {
              var Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Yi, si;
              for (mQ(ui[iQ[11]] = iQ[19], ui[iQ[114]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ui[-iQ[115]] = new Array(iQ[116])), mQ(ui[iQ[2]][ui[iQ[0]] >> iQ[45]] |= iQ[39] << iQ[112] - ui[iQ[0]] % iQ[111], ui[iQ[2]][(ui[iQ[0]] + iQ[116] >> iQ[56] << iQ[9]) + iQ[6]] = ui[iQ[0]]), vi = iQ[2]; vi < ui[iQ[2]].length; vi += iQ[99]) {
                for (mQ(Ui = ui[iQ[114]][iQ[2]], ei = ui[iQ[114]][iQ[0]], Ri = ui[iQ[114]][iQ[19]], Wi = ui[iQ[114]][iQ[12]], mi = ui[iQ[114]][iQ[9]], li = ui[iQ[114]][iQ[45]], Gi = ui[iQ[114]][iQ[8]], Ii = ui[iQ[114]][iQ[23]]), Si = iQ[2]; Si < iQ[116]; Si++) mQ(Si < iQ[99] ? ui[-iQ[115]][Si] = ui[iQ[2]][Si + vi] : ui[-iQ[115]][Si] = di(di(di(zi(ui[-iQ[115]][Si - iQ[19]]), ui[-iQ[115]][Si - iQ[23]]), Qi(ui[-iQ[115]][Si - iQ[6]])), ui[-iQ[115]][Si - iQ[99]]), Yi = di(di(di(di(Ii, Xi(mi)), Pi(mi, li, Gi)), ii[-iQ[108]][Si]), ui[-iQ[115]][Si]), si = di(Zi(Ui), Di(Ui, ei, Ri)), Ii = Gi, Gi = li, li = mi, mi = di(Wi, Yi), Wi = Ri, Ri = ei, ei = Ui, Ui = di(Yi, si));
                mQ(ui[iQ[114]][iQ[2]] = di(Ui, ui[iQ[114]][iQ[2]]), ui[iQ[114]][iQ[0]] = di(ei, ui[iQ[114]][iQ[0]]), ui[iQ[114]][iQ[19]] = di(Ri, ui[iQ[114]][iQ[19]]), ui[iQ[114]][iQ[12]] = di(Wi, ui[iQ[114]][iQ[12]]), ui[iQ[114]][iQ[9]] = di(mi, ui[iQ[114]][iQ[9]]), ui[iQ[114]][iQ[45]] = di(li, ui[iQ[114]][iQ[45]]), ui[iQ[114]][iQ[8]] = di(Gi, ui[iQ[114]][iQ[8]]), ui[iQ[114]][iQ[23]] = di(Ii, ui[iQ[114]][iQ[23]]))
              }
              return ui[iQ[114]]
            }

            function di(...ii) {
              return mQ(ii[iQ[11]] = iQ[19], ii[-iQ[50]] = (ii[iQ[2]] & iQ[117]) + (ii[iQ[0]] & iQ[117]), ii[iQ[118]] = (ii[iQ[2]] >> iQ[99]) + (ii[iQ[0]] >> iQ[99]) + (ii[-iQ[50]] >> iQ[99])), ii[iQ[118]] << iQ[99] | ii[-iQ[50]] & iQ[117]
            }
            return mQ(ii[iQ[11]] = iQ[2], ii[iQ[54]] = iQ[2], ii[iQ[105]] = ""), ii[-iQ[108]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(...ii) {
                return ii[iQ[11]] = iQ[0], Wi(function(...ii) {
                  return ii[iQ[11]] = iQ[0], Ii(Yi(Gi(ii[iQ[2]]), ii[iQ[2]].length * iQ[3]))
                }(li(ii[iQ[2]])))
              },
              b64: Ui,
              any: ei,
              hex_hmac: function(...ii) {
                return ii[iQ[11]] = iQ[19], Wi(Ri(li(ii[iQ[2]]), li(ii[iQ[0]])))
              },
              b64_hmac: Ui,
              any_hmac: ei
            }
          }(), console.log(ii[iQ[119]]))
        }
        return ui(182) in RQ && Wi(),
          function(ii) {
            var ui, Ui, ei, Ri, Wi;
            const mi = null === (ui = ii.meta) || void 0 === ui ? void 0 : ui.formatVersion;
            if (!(0, LZ.j)(mi)) throw new Error(`Unsupported recording format version: ${mi}`);
            if (!Array.isArray(ii.initialChunks) || !Array.isArray(ii.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const Gi of ii.ticks)
              if (!Array.isArray(Gi.structuralEvents) || !Array.isArray(Gi.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const li = {
              ...ii.meta
            };
            return li.formatVersion = 9, (0, Du.C)(li.variation) && delete li.variation, {
              meta: li,
              initialChunks: ii.initialChunks.map((ii => {
                var ui;
                return {
                  chunkPos: ii.chunkPos,
                  rle: QX(ii.rle),
                  sharedBlockData: null !== (ui = sX("sharedBlockData", ii.sharedBlockData)) && void 0 !== ui ? ui : []
                }
              })),
              ticks: ii.ticks.map(cX),
              editState: {
                cameraKeyframes: null !== (Ui = null === (ei = ii.editState) || void 0 === ei ? void 0 : ei.cameraKeyframes) && void 0 !== Ui ? Ui : [],
                playbackMark: null !== (Ri = null === (Wi = ii.editState) || void 0 === Wi ? void 0 : Wi.playbackMark) && void 0 !== Ri ? Ri : null
              }
            }
          }(nZ(Ui[iQ[120]])[ui(201)](Ui[ui(iQ[13]) + Ri(203)]))
      }
      throw new lX(Ui[iQ[120]])
    });
    var lQ = Ui(864);
    const GQ = {
      description: "Bloxd Replay",
      accept: {
        [nD.c]: nD.b
      }
    };

    function IQ() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, lQ.b)()
    }

    function vQ(ii) {
      return ii instanceof DOMException && "AbortError" === ii.name
    }
    async function SQ(ii) {
      if (ii && await async function(ii) {
          const ui = {
            mode: "readwrite"
          };
          return "granted" === await ii.queryPermission(ui) || "granted" === await ii.requestPermission(ui)
        }(ii)) return ii;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, nD.n)(),
          types: [GQ]
        })
      } catch (ui) {
        if (vQ(ui)) return null;
        throw ui
      }
    }
    async function PQ(ii, ui) {
      const Ui = await ii.createWritable();
      await Ui.write(new Blob([ui], {
        type: nD.c
      })), await Ui.close()
    }
    var DQ = Ui(10435);
    let ZQ = !1;
    async function XQ(ii, ui) {
      var Ui, ei;
      const {
        files: Ri
      } = ui, Wi = Ri.replayKey();
      if (null === Wi) return "none";
      if (ZQ) throw new Error(DQ.c.saveBusy.text);
      const mi = null !== (Ui = null === (ei = Ri.saveRefusal) || void 0 === ei ? void 0 : ei.call(Ri)) && void 0 !== Ui ? Ui : null;
      if (null !== mi) throw new Error(mi);
      if (!ui.pickerSupported() && !ui.downloadSupported()) throw new Error(DQ.c.appCantSave.text);
      ZQ = !0;
      try {
        return await async function(ii, ui, Ui) {
          const {
            files: ei
          } = ui, Ri = () => ei.replayKey() === Ui, Wi = (ii, ui) => {
            Ri() && ei.markSaved(ii, ui)
          };
          let mi = null;
          if (ui.pickerSupported()) {
            try {
              if (mi = await ui.chooseFile(ii ? null : ei.fileHandle()), null === mi) return "YU"
            } catch (Gi) {
              ui.onFallback(Gi)
            }
            if (!Ri()) throw new Error(DQ.c.saveClosed.text)
          }
          const li = await ei.encode();
          if (null === li) {
            if (null !== mi) throw new Error(DQ.c.saveClosed.text);
            return "none"
          }
          if (null !== mi) try {
            return await ui.write(mi, li), Wi(mi), "written"
          } catch (Gi) {
            ui.onFallback(Gi)
          }
          return Wi(null, ui.download(li)), "downloaded"
        }(ii, ui, Wi)
      } finally {
        ZQ = !1
      }
    }
    var QQ = Ui(42650),
      zQ = Ui(10430),
      YQ = Ui(10458),
      dQ = Ui(42658);
    const sQ = [{
        label: "Linear",
        easing: dQ.k
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: dQ.f
      }, {
        label: "Ease Out",
        easing: dQ.j
      }, {
        label: "Ease In Out",
        easing: dQ.e
      }],
      OQ = 200,
      tQ = 150;

    function TQ(ii) {
      const ui = ii => Number(ii.toFixed(3)).toString();
      return `cubic-bezier(${ui(ii[0])}, ${ui(ii[1])}, ${ui(ii[2])}, ${ui(ii[3])})`
    }

    function qQ(ii, ui) {
      return {
        cx: 25 + ii * tQ,
        cy: 25 + (1 - ui) * tQ
      }
    }

    function hQ(ii, ui, Ui) {
      const ei = ii - Ui.left,
        Ri = ui - Ui.top;
      return {
        x: Ai.c.clamp((ei - 25) / tQ, 0, 1),
        y: Ai.c.clamp(1 - (Ri - 25) / tQ, -1, 2)
      }
    }

    function gQ(ii, ui, Ui, ei, Ri) {
      return {
        x: (0, dQ.v)(ii, Ui, Ri),
        y: (0, dQ.v)(ui, ei, Ri)
      }
    }
    const rQ = (0, Wi.memo)((function(ii) {
        let {
          value: ui,
          onChange: Ui
        } = ii;
        const ei = (0, Wi.useRef)(null),
          Ri = (0, Wi.useRef)(null),
          [mi, li] = (0, Wi.useState)(null),
          Gi = (0, Wi.useCallback)((() => {
            const ii = ei.current;
            if (!ii) return;
            const Ui = ii.getContext("2d");
            if (!Ui) return;
            const Ri = window.devicePixelRatio || 1;
            ii.width = OQ * Ri, ii.height = OQ * Ri, Ui.setTransform(Ri, 0, 0, Ri, 0, 0), Ui.clearRect(0, 0, OQ, OQ), Ui.fillStyle = "rgba(38, 52, 93, 0.85)", Ui.fillRect(0, 0, OQ, OQ), Ui.beginPath();
            const Wi = qQ(0, 0),
              li = qQ(1, 1);
            Ui.moveTo(Wi.cx, Wi.cy), Ui.lineTo(li.cx, li.cy), Ui.strokeStyle = "rgba(164, 164, 164, 0.35)", Ui.setLineDash([3, 3]), Ui.stroke(), Ui.setLineDash([]);
            const [Gi, Ii, vi, Si] = ui, Pi = qQ(Gi, Ii), Di = qQ(vi, Si);
            Ui.strokeStyle = "rgba(252, 211, 115, 0.55)", Ui.lineWidth = 1.5, Ui.beginPath(), Ui.moveTo(Wi.cx, Wi.cy), Ui.lineTo(Pi.cx, Pi.cy), Ui.moveTo(li.cx, li.cy), Ui.lineTo(Di.cx, Di.cy), Ui.stroke(), Ui.strokeStyle = "#fcd373", Ui.lineWidth = 2, Ui.beginPath();
            for (let ui = 0; ui <= 50; ui++) {
              const ii = gQ(Gi, Ii, vi, Si, ui / 50),
                ei = qQ(ii.x, ii.y);
              0 === ui ? Ui.moveTo(ei.cx, ei.cy) : Ui.lineTo(ei.cx, ei.cy)
            }
            Ui.stroke();
            const Zi = (ii, ui, ei) => {
              Ui.beginPath(), Ui.arc(ii, ui, ei ? 6 : 5, 0, 2 * Math.PI), Ui.fillStyle = ei ? "#ffb914" : "#fcd373", Ui.fill(), Ui.strokeStyle = "#1a1f2e", Ui.lineWidth = 1.5, Ui.stroke()
            };
            Zi(Pi.cx, Pi.cy, "p1" === mi), Zi(Di.cx, Di.cy, "p2" === mi)
          }), [mi, ui]);
        (0, Wi.useEffect)((() => {
          Gi()
        }), [Gi]);
        const Ii = (0, Wi.useCallback)(((ii, Wi) => {
            const mi = ei.current,
              li = Ri.current;
            if (!mi || !li) return;
            const Gi = mi.getBoundingClientRect(),
              {
                x: Ii,
                y: vi
              } = hQ(ii, Wi, Gi);
            Ui("p1" === li ? [Ii, vi, ui[2], ui[3]] : [ui[0], ui[1], Ii, vi])
          }), [Ui, ui]),
          vi = (0, Wi.useCallback)((ii => {
            const Ui = ei.current;
            if (!Ui) return;
            const Wi = Ui.getBoundingClientRect();
            let {
              x: mi,
              y: Gi
            } = hQ(ii.clientX, ii.clientY, Wi);
            mi = Ai.c.clamp(mi, 0, 1), Gi = Ai.c.clamp(Gi, 0, 1);
            const [vi, Si, Pi, Di] = ui.map((ii => Ai.c.clamp(ii, 0, 1))), Zi = Math.hypot(mi - vi, Gi - Si), Xi = Math.hypot(mi - Pi, Gi - Di), Qi = Zi <= Xi ? "p1" : "p2";
            ("p1" === Qi ? Zi : Xi) > .12 || (Ri.current = Qi, li(Qi), Ui.setPointerCapture(ii.pointerId), Ii(ii.clientX, ii.clientY))
          }), [Ii, ui]),
          Pi = (0, Wi.useCallback)((ii => {
            Ri.current && Ii(ii.clientX, ii.clientY)
          }), [Ii]),
          Di = (0, Wi.useCallback)((ii => {
            Ri.current = null, li(null), ii.currentTarget.hasPointerCapture(ii.pointerId) && ii.currentTarget.releasePointerCapture(ii.pointerId)
          }), []);
        return (0, Si.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Si.jsx)("canvas", {
            ref: ei,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: OQ,
              height: OQ
            },
            onPointerDown: vi,
            onPointerMove: Pi,
            onPointerUp: Di,
            onPointerCancel: Di
          }), (0, Si.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: TQ(ui)
          })]
        })
      })),
      kQ = 12;

    function jQ(ii) {
      return {
        left: ii.left + ii.width / 2,
        top: ii.top - 8
      }
    }

    function nQ(ii, ui) {
      const [Ui, ei] = (0, Wi.useState)(null);
      return (0, Wi.useLayoutEffect)((() => {
        const Ui = ii.current;
        if (!Ui) return;
        const {
          width: Ri,
          height: Wi
        } = Ui.getBoundingClientRect();
        ei(function(ii, ui, Ui) {
          const ei = window.innerWidth,
            Ri = window.innerHeight,
            Wi = ui / 2;
          let mi = ii.left + ii.width / 2;
          mi = Math.max(kQ + Wi, Math.min(mi, ei - kQ - Wi));
          const li = ii.top - 8 - kQ,
            Gi = Ri - ii.bottom - 8 - kQ,
            Ii = li < Ui && Gi >= li;
          let vi;
          Ii ? (vi = ii.bottom + 8, vi + Ui > Ri - kQ && (vi = Ri - kQ - Ui), vi = Math.max(kQ, vi)) : (vi = ii.top - 8, vi - Ui < kQ && (vi = kQ + Ui));
          return {
            left: mi,
            top: vi,
            placeBelow: Ii
          }
        }(ui, Ri, Wi))
      }), [ui, ii]), Ui
    }

    function VQ(ii, ui, Ui) {
      (0, Wi.useEffect)((() => (0, yI.d)("pointerdown", (ei => {
        var Ri, Wi;
        const mi = ei.target;
        mi instanceof Node && (null !== (Ri = ii.current) && void 0 !== Ri && Ri.contains(mi) || null !== Ui && void 0 !== Ui && null !== (Wi = Ui.current) && void 0 !== Wi && Wi.contains(mi) || (0, GU.h)(mi) || ui())
      }))), [Ui, ui, ii])
    }

    function HQ(ii) {
      let {
        label: ui,
        value: Ui,
        onChange: ei
      } = ii;
      return (0, Si.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Si.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: ui
        }), (0, Si.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((ii, ui) => (0, Si.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Si.jsx)("span", {
              children: ii
            }), (0, Si.jsx)("input", {
              type: "number",
              step: "any",
              value: Ui[ui],
              onChange: ii => {
                const Ri = Number.parseFloat(ii.target.value);
                if (Number.isNaN(Ri)) return;
                const Wi = [Ui[0], Ui[1], Ui[2]];
                Wi[ui] = Ri, ei(Wi)
              }
            })]
          }, ii)))
        })]
      })
    }
    const EQ = (0, Wi.memo)((function(ii) {
        var ui, Ui, ei;
        let {
          keyframe: Ri,
          anchor: mi,
          hasOutgoingSegment: Gi,
          onClose: Ii,
          onApply: vi,
          onDelete: Pi,
          onUseCurrentCamera: Di
        } = ii;
        const Zi = (0, Wi.useRef)(null),
          Xi = nQ(Zi, mi.rect),
          [Qi, zi] = (0, Wi.useState)((() => [Ri.position[0], Ri.position[1], Ri.position[2]])),
          [Yi, di] = (0, Wi.useState)((() => [Ri.direction[0], Ri.direction[1], Ri.direction[2]])),
          [si, Oi] = (0, Wi.useState)((() => Ri.easing));
        (0, Wi.useEffect)((() => {
          zi([Ri.position[0], Ri.position[1], Ri.position[2]]), di([Ri.direction[0], Ri.direction[1], Ri.direction[2]]), Oi(Ri.easing)
        }), [Ri]), VQ(Zi, Ii);
        const ti = (0, Wi.useCallback)((() => {
            vi({
              xS: Ri.xS,
              position: Qi,
              direction: Yi,
              easing: si
            }), Ii()
          }), [Yi, si, Ri.xS, vi, Ii, Qi]),
          Ti = (0, Wi.useCallback)((() => {
            Pi(Ri.xS), Ii()
          }), [Ri.xS, Pi, Ii]),
          qi = (0, Wi.useCallback)((() => {
            const ii = Di();
            ii && (zi([ii.position[0], ii.position[1], ii.position[2]]), di([ii.direction[0], ii.direction[1], ii.direction[2]]))
          }), [Di]),
          gi = jQ(mi.rect);
        return (0, Si.jsxs)(qR.e, {
          level: 3,
          ref: Zi,
          className: li()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (ui = null === Xi || void 0 === Xi ? void 0 : Xi.placeBelow) && void 0 !== ui && ui,
            Positioned: null !== Xi
          }),
          style: {
            left: `${null!==(Ui=null===Xi||void 0===Xi?void 0:Xi.left)&&void 0!==Ui?Ui:gi.left}px`,
            top: `${null!==(ei=null===Xi||void 0===Xi?void 0:Xi.top)&&void 0!==ei?ei:gi.top}px`
          },
          onPointerDown: ii => {
            ii.stopPropagation()
          },
          children: [(0, Si.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Si.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Si.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", mi.xS]
            })]
          }), (0, Si.jsx)(HQ, {
            label: "Position",
            value: Qi,
            onChange: zi
          }), (0, Si.jsx)(HQ, {
            label: "Direction",
            value: Yi,
            onChange: di
          }), Gi && (0, Si.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Si.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Si.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: sQ.map((ii => {
                const ui = (Ui = si, ei = ii.easing, Ui[0] === ei[0] && Ui[1] === ei[1] && Ui[2] === ei[2] && Ui[3] === ei[3]);
                var Ui, ei;
                return (0, Si.jsx)(gR.U, {
                  className: li()("ReplayKeyframePopoverPreset", {
                    Active: ui
                  }),
                  onClick: () => {
                    Oi(ii.easing)
                  },
                  children: ii.label
                }, ii.label)
              }))
            }), (0, Si.jsx)(rQ, {
              value: si,
              onChange: Oi
            })]
          }), (0, Si.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Si.jsx)(gR.e, {
              className: "ReplayViewerCompactButton",
              onClick: qi,
              children: "Use current view"
            }), (0, Si.jsx)(gR.j, {
              className: "ReplayViewerCompactButton",
              onClick: ti,
              children: "Apply"
            }), (0, Si.jsx)(gR.N, {
              className: "ReplayViewerCompactButton",
              onClick: Ti,
              children: "Delete"
            })]
          })]
        })
      })),
      fQ = (0, Wi.memo)((function(ii) {
        var ui, Ui, ei;
        let {
          anchor: Ri,
          hasPlaybackMark: mi,
          onClose: Gi,
          onMark: Ii,
          onZoom: vi,
          onCrop: Pi,
          onDeleteKeyframes: Di,
          onClearMark: Zi
        } = ii;
        const Xi = (0, Wi.useRef)(null),
          Qi = nQ(Xi, Ri.rect),
          zi = jQ(Ri.rect),
          Yi = {
            startTick: Ri.startTick,
            endTick: Ri.endTick
          },
          di = Ri.endTick > Ri.startTick;
        return VQ(Xi, Gi), (0, Si.jsx)(qR.e, {
          level: 3,
          ref: Xi,
          className: li()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (ui = null === Qi || void 0 === Qi ? void 0 : Qi.placeBelow) && void 0 !== ui && ui,
            Positioned: null !== Qi
          }),
          style: {
            left: `${null!==(Ui=null===Qi||void 0===Qi?void 0:Qi.left)&&void 0!==Ui?Ui:zi.left}px`,
            top: `${null!==(ei=null===Qi||void 0===Qi?void 0:Qi.top)&&void 0!==ei?ei:zi.top}px`
          },
          onPointerDown: ii => {
            ii.stopPropagation()
          },
          children: (0, Si.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Si.jsx)(gR.j, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Ii(Yi)
              },
              disabled: !di,
              children: (0, Si.jsx)("span", {
                children: " Play range "
              })
            }), (0, Si.jsx)(gR.e, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                vi(Yi)
              },
              children: (0, Si.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Si.jsx)(gR.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Pi(Yi)
              },
              disabled: !di,
              children: (0, Si.jsx)("span", {
                children: " Crop "
              })
            }), (0, Si.jsx)(gR.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Di(Yi)
              },
              children: (0, Si.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), mi && (0, Si.jsx)(gR.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Zi()
              },
              children: (0, Si.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var NQ = Ui(5328);

    function yQ(ii) {
      ii.stopPropagation()
    }

    function KQ(ii) {
      let {
        cluster: ui,
        ZP: Ui,
        onSeek: ei
      } = ii;
      const [Ri] = ui.markers, Wi = ui.markers.length, mi = ui.markers.every((ii => ii.tone === Ri.tone));
      return (0, Si.jsx)(WG.i, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Si.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: ui.markers.map(((ii, ui) => (0, Si.jsxs)("div", {
            children: [(0, Si.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, YQ.j)(ii.xS, Ui)
            }), " ", ii.label]
          }, ui)))
        }),
        children: (0, Si.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": mi ? Ri.tone : "neutral",
          style: {
            left: `${ui.left}%`
          },
          onPointerDown: yQ,
          onClick: () => {
            ei(Ri.xS)
          },
          "aria-label": 1 === Wi ? Ri.label : `${Wi} moments, the first: ${Ri.label}`,
          children: 1 === Wi ? (0, Si.jsx)(Ni.e, {
            name: Ri.icon
          }) : Wi
        })
      })
    }
    const cQ = (0, Wi.memo)((function(ii) {
        let {
          moments: ui,
          viewStart: Ui,
          viewEnd: ei,
          ZP: Ri,
          onSeekMoment: mi
        } = ii;
        const li = (0, Wi.useRef)(null),
          [Gi, Ii] = (0, Wi.useState)({
            track: 0,
            marker: 0
          });
        (0, Wi.useEffect)((() => {
          const ii = li.current,
            ui = () => {
              Ii({
                track: ii.clientWidth,
                marker: parseFloat(getComputedStyle(ii).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Ui = new ResizeObserver(ui);
          Ui.observe(ii), window.addEventListener("resize", ui);
          const ei = window.matchMedia("(pointer: coarse)");
          return ei.addEventListener("change", ui), () => {
            Ui.disconnect(), window.removeEventListener("resize", ui), ei.removeEventListener("change", ui)
          }
        }), []);
        const vi = (0, Wi.useMemo)((() => Gi.track > 0 ? function(ii, ui, Ui, ei, Ri) {
          const Wi = [];
          for (const mi of ii) {
            const ii = (0, YQ.K)(mi.xS, ui, Ui),
              li = Wi[Wi.length - 1];
            void 0 !== li && (ii - li.left) / 100 * ei < Ri ? li.markers.push(mi) : Wi.push({
              left: ii,
              markers: [mi]
            })
          }
          return Wi.flatMap((ii => {
            const ei = ii.markers.filter((ii => ii.xS >= ui)),
              Ri = 0 === ei.length ? -1 : (0, YQ.K)(ei[0].xS, ui, Ui);
            return Ri >= 0 && Ri <= 100 ? [{
              left: Ri,
              markers: ei
            }] : []
          }))
        }(ui.markers, Ui, ei, Gi.track, Gi.marker) : []), [ui.markers, ei, Ui, Gi]);
        return (0, Si.jsx)("div", {
          ref: li,
          className: "ReplayTimelineMoments",
          children: vi.map((ii => (0, Si.jsx)(KQ, {
            cluster: ii,
            ZP: Ri,
            onSeek: mi
          }, ii.markers[0].xS)))
        })
      })),
      oQ = (0, Wi.memo)((function(ii) {
        let {
          moments: ui
        } = ii;
        return null === ui.followed ? null : (0, Si.jsx)(NQ.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Si.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: ui.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: ui.scope,
          onChange: ui.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      FQ = (0, Wi.memo)((function(ii) {
        var ui, Ui;
        let {
          maxTick: ei,
          displayTick: Ri,
          ZP: mi,
          cameraKeyframes: Gi,
          playbackMark: Ii,
          moments: vi,
          onSeek: Pi,
          onPause: Di,
          onScrubTickChange: Zi,
          onMoveCameraKeyframe: Xi,
          onUpdateCameraKeyframe: Qi,
          onDeleteCameraKeyframe: zi,
          onUseCurrentCamera: Yi,
          onMarkRange: di,
          onCropRange: si,
          onDeleteKeyframesInRange: Oi,
          onClearMark: ti,
          zoomLevel: Ti,
          onZoomLevelChange: qi
        } = ii;
        const gi = (0, Wi.useRef)(null),
          ri = (0, Wi.useRef)(null),
          ki = (0, Wi.useRef)(!1),
          ji = (0, Wi.useRef)(!1),
          ni = (0, Wi.useRef)(Ti),
          Vi = (0, Wi.useRef)(null),
          Hi = (0, Wi.useRef)(null),
          Ei = (0, Wi.useRef)(null),
          fi = (0, Wi.useRef)(null),
          [Ni, yi] = (0, Wi.useState)(null),
          [Ki, ci] = (0, Wi.useState)(Ri),
          [oi, Fi] = (0, Wi.useState)(null),
          [xi, ai] = (0, Wi.useState)(null),
          [Ai, Mi] = (0, Wi.useState)(null),
          [bi, Ji] = (0, Wi.useState)(null),
          wi = (0, Wi.useMemo)((() => Gi.map((ii => ii.xS))), [Gi]),
          Bi = null !== Ni && void 0 !== Ni ? Ni : Ri,
          {
            viewStart: Li,
            viewEnd: Ci
          } = (0, Wi.useMemo)((() => (0, YQ.i)({
            maxTick: ei,
            zoomLevel: Ti,
            centerTick: Ki
          })), [ei, Ti, Ki]);
        (0, Wi.useEffect)((() => {
          if (null !== Ni || null !== Hi.current || null !== Ei.current || null !== fi.current) return;
          if (ki.current) return void(ki.current = !1);
          if (ji.current) return void(ji.current = !1);
          const ii = ni.current !== Ti;
          ni.current = Ti, ii && ci(Ri)
        }), [Ti, Ri, Ni]);
        const iu = (0, Wi.useCallback)((ii => {
            let ui = (0, YQ.f)(ii, ei);
            return Ii && (ui = Math.max(Ii.inTick, Math.min(ui, Ii.outTick))), ui
          }), [ei, Ii]),
          uu = (0, Wi.useCallback)((ii => {
            var ui;
            const Ui = (0, YQ.C)(ii, mi, Ii, null !== (ui = null === vi || void 0 === vi ? void 0 : vi.gameMark) && void 0 !== ui ? ui : null);
            Ui.clearMark && ti(), Ui.pastMark ? (Di(), Pi(Ui.xS, {
              ignorePlaybackMark: !0
            })) : Pi(Ui.xS)
          }), [null === vi || void 0 === vi ? void 0 : vi.gameMark, ti, Di, Pi, Ii, mi]),
          Uu = (0, Wi.useCallback)(((ii, ui) => {
            const Ui = iu(ii);
            Pi(Ui), ui && ci(Ui)
          }), [iu, Pi]),
          eu = (0, Wi.useCallback)(((ii, ui) => {
            const Ui = iu(ii);
            yi(Ui), Zi(Ui), Uu(Ui, ui)
          }), [iu, Uu, Zi]),
          Ru = (0, Wi.useCallback)((() => {
            yi((ii => (null !== ii && ci(ii), null))), Zi(null)
          }), [Zi]),
          Wu = (0, Wi.useCallback)((() => {
            Mi(null), Ji(null)
          }), []),
          mu = (0, Wi.useCallback)((ii => {
            const ui = gi.current;
            if (!ui) return 0;
            const Ui = (0, YQ.o)(ii, ui);
            return (0, YQ.f)((0, YQ.z)(Ui, Li, Ci), ei)
          }), [ei, Ci, Li]),
          lu = (0, Wi.useCallback)((ii => {
            const ui = ri.current;
            if (!ui) return 0;
            const Ui = (0, YQ.o)(ii, ui);
            return (0, YQ.f)((0, YQ.z)(Ui, 0, ei), ei)
          }), [ei]),
          Gu = (0, Wi.useMemo)((() => {
            if (!oi) return [...wi];
            const ii = wi.filter((ii => ii !== oi.fromTick));
            return ii.push(oi.previewTick), ii.sort(((ii, ui) => ii - ui)), ii
          }), [wi, oi]),
          Iu = (0, Wi.useMemo)((() => {
            var ii;
            return xi && null !== (ii = Gi.find((ii => ii.xS === xi.xS))) && void 0 !== ii ? ii : null
          }), [Gi, xi]),
          vu = (0, Wi.useMemo)((() => !!Iu && Gi.some((ii => ii.xS > Iu.xS))), [Gi, Iu]);
        (0, Wi.useEffect)((() => {
          xi && !Iu && ai(null)
        }), [xi, Iu]), (0, Wi.useEffect)((() => {
          if (!bi) return () => {};
          const ii = ii => {
            "Escape" === ii.key && Wu()
          };
          return window.addEventListener("keydown", ii), () => {
            window.removeEventListener("keydown", ii)
          }
        }), [Wu, bi]);
        const Su = (0, Wi.useCallback)(((ii, ui) => {
            Wu(), Di(), Pi(ii, {
              ignorePlaybackMark: !0
            }), ai({
              xS: ii,
              rect: ui.getBoundingClientRect()
            })
          }), [Wu, Di, Pi]),
          Pu = (0, Wi.useCallback)(((ii, ui) => Ui => {
            0 === Ui.button && (Ui.stopPropagation(), ai(null), Wu(), Di(), Vi.current = {
              fromTick: ii,
              startX: Ui.clientX,
              startY: Ui.clientY,
              didDrag: !1,
              track: ui
            }, Fi({
              fromTick: ii,
              previewTick: ii,
              track: ui
            }), Ui.currentTarget.setPointerCapture(Ui.pointerId))
          }), [Wu, Di]),
          Du = (0, Wi.useCallback)((ii => {
            if (!oi) return;
            ii.stopPropagation();
            const ui = Vi.current;
            if (ui && !ui.didDrag) {
              const Ui = ii.clientX - ui.startX,
                ei = ii.clientY - ui.startY;
              Math.hypot(Ui, ei) > YQ.b && (ui.didDrag = !0)
            }
            const Ui = "detail" === oi.track ? mu(ii.clientX) : lu(ii.clientX);
            Ui !== oi.previewTick && Fi({
              ...oi,
              previewTick: Ui
            })
          }), [oi, mu, lu]),
          Zu = (0, Wi.useCallback)((ii => {
            if (!oi) return;
            ii.stopPropagation();
            const ui = Vi.current,
              Ui = "detail" === oi.track ? mu(ii.clientX) : lu(ii.clientX);
            ui && !ui.didDrag ? Su(ui.fromTick, ii.currentTarget) : Ui !== oi.fromTick && Xi(oi.fromTick, Ui), Fi(null), Vi.current = null, ii.currentTarget.releasePointerCapture(ii.pointerId)
          }), [oi, Xi, Su, mu, lu]),
          Xu = (0, Wi.useCallback)((ii => {
            if (0 !== ii.button) return;
            ai(null), Di();
            const ui = mu(ii.clientX);
            Hi.current = {
              pointerId: ii.pointerId,
              startX: ii.clientX,
              startY: ii.clientY,
              startTick: ui,
              currentTick: ui,
              didSelect: !1
            }, Mi(null), Ji(null), ii.currentTarget.setPointerCapture(ii.pointerId)
          }), [Di, mu]),
          Qu = (0, Wi.useCallback)((ii => {
            const ui = Hi.current;
            if (!ui || ui.pointerId !== ii.pointerId) return;
            const Ui = mu(ii.clientX);
            if (ui.currentTick = Ui, !ui.didSelect) {
              const Ui = ii.clientX - ui.startX,
                ei = ii.clientY - ui.startY;
              if (Math.hypot(Ui, ei) <= YQ.b) return;
              ui.didSelect = !0
            }
            const ei = Math.min(ui.startTick, Ui),
              Ri = Math.max(ui.startTick, Ui);
            Mi({
              startTick: ei,
              endTick: Ri
            })
          }), [mu]),
          zu = (0, Wi.useCallback)((ii => {
            const ui = Hi.current;
            if (!ui || ui.pointerId !== ii.pointerId) return;
            if (Hi.current = null, ii.currentTarget.releasePointerCapture(ii.pointerId), !ui.didSelect) return Wu(), void Uu(ui.startTick, !0);
            const Ui = mu(ii.clientX),
              ei = Math.min(ui.startTick, Ui),
              Ri = Math.max(ui.startTick, Ui),
              Wi = {
                startTick: ei,
                endTick: Ri
              };
            Mi(Wi);
            const mi = gi.current;
            if (!mi) return;
            const li = mi.getBoundingClientRect(),
              Gi = (0, YQ.K)(ei, Li, Ci) / 100,
              Ii = (0, YQ.K)(Ri, Li, Ci) / 100,
              vi = li.left + Gi * li.width,
              Si = li.left + Ii * li.width;
            Ji({
              ...Wi,
              rect: new DOMRect(vi, li.top, Math.max(Si - vi, 1), li.height)
            })
          }), [Wu, Uu, mu, Ci, Li]),
          Yu = (0, Wi.useCallback)((ii => ui => {
            if (0 !== ui.button) return;
            ui.stopPropagation(), ai(null), Wu(), Di(), Ei.current = {
              pointerId: ui.pointerId,
              track: ii
            }, ui.currentTarget.setPointerCapture(ui.pointerId);
            const Ui = "detail" === ii ? mu(ui.clientX) : lu(ui.clientX);
            eu(Ui, !1)
          }), [Wu, Di, eu, mu, lu]),
          du = (0, Wi.useCallback)((ii => {
            const ui = Ei.current;
            if (!ui || ui.pointerId !== ii.pointerId) return;
            ii.stopPropagation();
            const Ui = "detail" === ui.track ? mu(ii.clientX) : lu(ii.clientX);
            eu(Ui, !1)
          }), [eu, mu, lu]),
          su = (0, Wi.useCallback)((ii => {
            const ui = Ei.current;
            ui && ui.pointerId === ii.pointerId && (ii.stopPropagation(), Ei.current = null, ii.currentTarget.releasePointerCapture(ii.pointerId), Ru())
          }), [Ru]),
          Ou = (0, Wi.useCallback)((ii => {
            0 === ii.button && (Wu(), Di(), fi.current = {
              pointerId: ii.pointerId
            }, ii.currentTarget.setPointerCapture(ii.pointerId), eu(lu(ii.clientX), !0))
          }), [Wu, Di, eu, lu]),
          tu = (0, Wi.useCallback)((ii => {
            const ui = fi.current;
            ui && ui.pointerId === ii.pointerId && eu(lu(ii.clientX), !0)
          }), [eu, lu]),
          Tu = (0, Wi.useCallback)((ii => {
            const ui = fi.current;
            ui && ui.pointerId === ii.pointerId && (fi.current = null, ii.currentTarget.releasePointerCapture(ii.pointerId), Ru())
          }), [Ru]),
          qu = (0, Wi.useCallback)((ii => {
            const ui = Math.max(1, ii.endTick - ii.startTick + 1),
              Ui = ei + 1,
              Ri = Ui / ui,
              Wi = Math.max(1, Math.ceil(Ui / Ri)),
              mi = ii.startTick + Math.floor((Wi - 1) / 2);
            ji.current = !0, ni.current = Ri, ci((0, YQ.f)(mi, ei)), qi(Ri), Wu()
          }), [Wu, ei, qi]),
          hu = (0, Wi.useCallback)((ii => {
            di(ii), Wu()
          }), [Wu, di]),
          gu = (0, Wi.useCallback)((ii => {
            si(ii), Wu()
          }), [Wu, si]),
          ru = (0, Wi.useCallback)((ii => {
            Oi(ii), Wu()
          }), [Wu, Oi]),
          ku = (0, Wi.useCallback)((() => {
            ti(), Wu()
          }), [Wu, ti]);
        (0, Wi.useEffect)((() => {
          const ii = gi.current;
          if (!ii) return () => {};
          const ui = ui => {
            ui.preventDefault();
            const Ui = (0, YQ.o)(ui.clientX, ii),
              Ri = (0, YQ.f)((0, YQ.z)(Ui, Li, Ci), ei),
              Wi = ui.deltaY < 0 ? "in" : "out",
              mi = (0, YQ.G)(Ti, Wi);
            mi !== Ti && (ki.current = !0, ci(Ri), qi(mi))
          };
          return ii.addEventListener("wheel", ui, {
            passive: !1
          }), () => {
            ii.removeEventListener("wheel", ui)
          }
        }), [ei, qi, Ci, Li, Ti]);
        const ju = (0, YQ.K)(Bi, Li, Ci),
          nu = (0, YQ.w)(Bi, ei),
          Vu = (0, YQ.w)(Li, ei),
          Hu = ei > 0 ? (0, YQ.w)(Ci, ei) : 100,
          Eu = null !== Ii,
          fu = null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.inTick) && void 0 !== ui ? ui : 0,
          Nu = null !== (Ui = null === Ii || void 0 === Ii ? void 0 : Ii.outTick) && void 0 !== Ui ? Ui : ei,
          yu = (0, YQ.w)(fu, ei),
          Ku = Math.max((0, YQ.w)(Nu, ei) - yu, 0),
          cu = (0, YQ.K)(Math.max(fu, Li), Li, Ci),
          ou = (0, YQ.K)(Math.min(Nu, Ci), Li, Ci),
          Fu = Math.max(ou - cu, 0),
          xu = Eu && Nu >= Li && fu <= Ci,
          au = (0, YQ.K)(fu, Li, Ci),
          Au = (0, YQ.K)(Nu, Li, Ci),
          Mu = Eu && fu >= Li && fu <= Ci,
          bu = Eu && Nu >= Li && Nu <= Ci,
          Ju = (0, YQ.w)(fu, ei),
          wu = (0, YQ.w)(Nu, ei),
          Bu = null !== Ai && void 0 !== Ai ? Ai : bi ? {
            startTick: bi.startTick,
            endTick: bi.endTick
          } : null,
          pu = Bu ? (0, YQ.K)(Math.max(Bu.startTick, Li), Li, Ci) : 0,
          Lu = Bu ? (0, YQ.K)(Math.min(Bu.endTick, Ci), Li, Ci) : 0,
          Cu = Math.max(Lu - pu, 0),
          iU = null !== Bu && Bu.endTick >= Li && Bu.startTick <= Ci,
          uU = (0, Wi.useMemo)((() => (0, YQ.r)(0, ei, mi)), [ei, mi]),
          UU = (0, Wi.useMemo)((() => (0, YQ.r)(Li, Ci, mi)), [Li, Ci, mi]),
          eU = (0, Wi.useMemo)((() => Gu.filter((ii => ii >= Li && ii <= Ci))), [Gu, Ci, Li]),
          RU = (0, Wi.useCallback)(((ii, ui, Ui) => {
            const Ri = "detail" === ui ? (0, YQ.K)(ii, Li, Ci) : (0, YQ.w)(ii, ei),
              Wi = null !== oi && Ui === oi.fromTick,
              mi = null !== xi && xi.xS === Ui;
            return (0, Si.jsx)("button", {
              type: "button",
              className: li()("ReplayTimelineCameraKeyframeMarker", "detail" === ui ? "Detail" : "Overview", {
                Dragging: Wi,
                Selected: mi
              }),
              style: {
                left: `${Ri}%`
              },
              onPointerDown: Pu(Ui, ui),
              onPointerMove: Du,
              onPointerUp: Zu,
              onPointerCancel: Zu,
              "aria-label": `Camera keyframe at tick ${Ui}`
            }, `cam-${ui}-${Ui}`)
          }), [Pu, xi, Zu, oi, ei, Du, Ci, Li]),
          WU = (0, Wi.useCallback)((ii => oi && ii === oi.previewTick ? oi.fromTick : ii), [oi]);
        return ei <= 0 ? null : (0, Si.jsxs)("div", {
          className: "ReplayTimeline",
          children: [xi && Iu && (0, jU.createPortal)((0, Si.jsx)(EQ, {
            keyframe: Iu,
            anchor: xi,
            hasOutgoingSegment: vu,
            onClose: () => {
              ai(null)
            },
            onApply: Qi,
            onDelete: zi,
            onUseCurrentCamera: Yi
          }), document.body), bi && (0, jU.createPortal)((0, Si.jsx)(fQ, {
            anchor: bi,
            hasPlaybackMark: Eu,
            onClose: Wu,
            onMark: hu,
            onZoom: qu,
            onCrop: gu,
            onDeleteKeyframes: ru,
            onClearMark: ku
          }), document.body), (0, Si.jsxs)("div", {
            className: li()("ReplayTimelineOverviewSection", {
              Hidden: Ti <= 1
            }),
            children: [(0, Si.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Si.jsxs)("div", {
              ref: ri,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Ou,
              onPointerMove: tu,
              onPointerUp: Tu,
              onPointerCancel: Tu,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": ei,
              "aria-valuenow": Bi,
              tabIndex: 0,
              children: [uU.map((ii => {
                const ui = (0, YQ.w)(ii, ei);
                return (0, Si.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${ui}%`
                  }
                }, ii)
              })), Eu && (0, Si.jsxs)(Si.Fragment, {
                children: [(0, Si.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${yu}%`,
                    width: `${Ku}%`
                  }
                }), (0, Si.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Ju}%`
                  },
                  "aria-hidden": !0
                }), (0, Si.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${wu}%`
                  },
                  "aria-hidden": !0
                })]
              }), Gu.map((ii => RU(ii, "overview", WU(ii)))), (0, Si.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Vu}%`,
                  width: `${Math.max(Hu-Vu,.5)}%`
                }
              }), (0, Si.jsx)("button", {
                type: "button",
                className: li()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Ni
                }),
                style: {
                  left: `${nu}%`
                },
                onPointerDown: Yu("overview"),
                onPointerMove: du,
                onPointerUp: su,
                onPointerCancel: su,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Si.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Si.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Si.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), vi && (0, Si.jsx)(oQ, {
                moments: vi
              }), (0, Si.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, YQ.j)(Li, mi), " \u2013 ", (0, YQ.j)(Ci, mi), Ti > 1 && (0, Si.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, YQ.k)(Ti)
                })]
              })]
            }), (0, Si.jsxs)("div", {
              ref: gi,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Xu,
              onPointerMove: Qu,
              onPointerUp: zu,
              onPointerCancel: zu,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Li,
              "aria-valuemax": Ci,
              "aria-valuenow": Bi,
              tabIndex: 0,
              children: [UU.map((ii => {
                const ui = (0, YQ.K)(ii, Li, Ci);
                return (0, Si.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${ui}%`
                  }
                }, ii)
              })), xu && (0, Si.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${cu}%`,
                  width: `${Fu}%`
                }
              }), Mu && (0, Si.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${au}%`
                },
                "aria-label": `Play range start at tick ${fu}`
              }), bu && (0, Si.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Au}%`
                },
                "aria-label": `Play range end at tick ${Nu}`
              }), iU && Bu && (0, Si.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${pu}%`,
                  width: `${Cu}%`
                }
              }), vi && (0, Si.jsx)(cQ, {
                moments: vi,
                viewStart: Li,
                viewEnd: Ci,
                ZP: mi,
                onSeekMoment: uu
              }), eU.map((ii => RU(ii, "detail", WU(ii)))), (0, Si.jsx)("button", {
                type: "button",
                className: li()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Ni
                }),
                style: {
                  left: `${ju}%`
                },
                onPointerDown: Yu("detail"),
                onPointerMove: du,
                onPointerUp: su,
                onPointerCancel: su,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Si.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Si.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var xQ = Ui(10445);
    const aQ = (0, Wi.memo)((function(ii) {
      let {
        enabled: ui
      } = ii;
      const Ui = (0, Wi.useRef)(!1),
        ei = (0, Wi.useRef)(null),
        [Ri, mi] = (0, Wi.useState)(!1),
        Gi = (0, Wi.useCallback)((ii => {
          ui && 0 === ii.button && (Ui.current = !0, mi(!0), ei.current = {
            x: ii.clientX,
            y: ii.clientY
          }, ii.currentTarget.setPointerCapture(ii.pointerId))
        }), [ui]),
        Ii = (0, Wi.useCallback)((ii => {
          if (!ui || !Ui.current || !ei.current) return;
          const Ri = ii.clientX - ei.current.x,
            Wi = ii.clientY - ei.current.y;
          ei.current = {
            x: ii.clientX,
            y: ii.clientY
          }, Zi.gameBridge.send("dragReplayCamera", {
            dx: Ri,
            dy: Wi
          })
        }), [ui]),
        vi = (0, Wi.useCallback)((ii => {
          Ui.current && (Ui.current = !1, mi(!1), ei.current = null, ii.currentTarget.releasePointerCapture(ii.pointerId))
        }), []);
      return ui ? (0, Si.jsx)("div", {
        className: li()("ReplayViewerCameraDragSurface", {
          Dragging: Ri
        }),
        onPointerDown: Gi,
        onPointerMove: Ii,
        onPointerUp: vi,
        onPointerCancel: vi,
        "aria-hidden": !0
      }) : null
    }));
    var AQ = Ui(7498),
      MQ = Ui(7492),
      bQ = Ui(7103);
    const JQ = (0, Wi.memo)((function(ii) {
        var ui, Ui, ei;
        let {
          anchorRect: Ri,
          anchorRef: mi,
          onClose: Gi
        } = ii;
        const vi = (0, Wi.useRef)(null),
          Pi = nQ(vi, Ri),
          [Di, Zi] = (0, Wi.useState)(MQ.c),
          Xi = (0, Wi.useMemo)((() => Object.values(Di).every((ii => ii))), [Di]);
        (0, Ii.h)("replayViewer|uiVisibilityChanged", (() => {
          Zi((0, MQ.c)())
        })), VQ(vi, Gi, mi);
        const Qi = (0, Wi.useCallback)(((ii, ui) => {
            (0, MQ.j)(ii, ui), Zi((0, MQ.c)())
          }), []),
          zi = (0, Wi.useCallback)((ii => {
            for (const {
                group: ui
              }
              of AQ.h)(0, MQ.j)(ui, ii);
            Zi((0, MQ.c)())
          }), []),
          Yi = jQ(Ri);
        return (0, jU.createPortal)((0, Si.jsxs)(qR.e, {
          level: 3,
          ref: vi,
          className: li()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (ui = null === Pi || void 0 === Pi ? void 0 : Pi.placeBelow) && void 0 !== ui && ui,
            Positioned: null !== Pi
          }),
          style: {
            left: `${null!==(Ui=null===Pi||void 0===Pi?void 0:Pi.left)&&void 0!==Ui?Ui:Yi.left}px`,
            top: `${null!==(ei=null===Pi||void 0===Pi?void 0:Pi.top)&&void 0!==ei?ei:Yi.top}px`
          },
          onPointerDown: ii => {
            ii.stopPropagation()
          },
          children: [(0, Si.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Si.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Si.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Si.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Si.jsx)(bQ.d, {
                checked: Xi,
                onChange: ii => {
                  zi(ii.target.checked)
                }
              }), (0, Si.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), AQ.h.map((ii => {
              let {
                group: ui,
                label: Ui
              } = ii;
              return (0, Si.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Si.jsx)(bQ.d, {
                  checked: Di[ui],
                  onChange: ii => {
                    Qi(ui, ii.target.checked)
                  }
                }), (0, Si.jsx)("span", {
                  children: Ui
                })]
              }, ui)
            }))]
          })]
        }), document.body)
      })),
      wQ = (0, Wi.memo)((function(ii) {
        let {
          disabled: ui
        } = ii;
        const Ui = (0, Wi.useRef)(null),
          [ei, Ri] = (0, Wi.useState)(!1),
          [mi, li] = (0, Wi.useState)(null),
          Gi = (0, Wi.useCallback)((() => {
            Ui.current && (li(Ui.current.getBoundingClientRect()), Ri((ii => !ii)))
          }), []),
          Ii = (0, Wi.useCallback)((() => {
            Ri(!1)
          }), []);
        return (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)("div", {
            ref: Ui,
            children: (0, Si.jsx)(gR.e, {
              className: "ReplayViewerActionButton",
              onClick: Gi,
              disabled: ui,
              children: (0, Si.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), ei && mi && (0, Si.jsx)(JQ, {
            anchorRect: mi,
            anchorRef: Ui,
            onClose: Ii
          })]
        })
      })),
      BQ = ["freeCamUp", "freeCamDown"];

    function pQ(ii, ui) {
      Zi.gameBridge.send("holdReplayFreecamVertical", {
        action: ii,
        held: ui
      })
    }
    const LQ = (0, Wi.memo)((function() {
      (0, Wi.useEffect)((() => () => {
        ! function() {
          Zi.gameBridge.send("moveReplayFreecam", null);
          for (const ii of BQ) pQ(ii, !1)
        }()
      }), []);
      const ii = (0, Wi.useCallback)((ii => {
          Zi.gameBridge.send("moveReplayFreecam", ii)
        }), []),
        ui = (0, Wi.useCallback)((ii => ({
          onTouchStart: ui => {
            ui.preventDefault(), ui.stopPropagation(), pQ(ii, !0)
          },
          onTouchEnd: ui => {
            ui.preventDefault(), ui.stopPropagation(), pQ(ii, !1)
          },
          onTouchCancel: ui => {
            ui.preventDefault(), ui.stopPropagation(), pQ(ii, !1)
          }
        })), []);
      return (0, Si.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Si.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Si.jsx)(ze, {
            onMove: ii,
            mode: "pinned"
          })
        }), (0, Si.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Si.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...ui("freeCamUp"),
            children: (0, Si.jsx)(Ni.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Si.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...ui("freeCamDown"),
            children: (0, Si.jsx)(Ni.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var CQ = Ui(6413),
      iz = Ui(39519),
      uz = Ui(10422),
      Uz = Ui(10461),
      ez = Ui(10475);
    const Rz = [],
      Wz = (0, Wi.memo)((function() {
        const ii = (0, nu.k)(),
          {
            gameState: ui
          } = (0, di.j)(["gameState"]),
          Ui = "inGame" === ui;
        return (0, Ji.c)("replayViewerRequested", (ii => {
          (0, nu.i)("toggle" === ii ? !(0, nu.f)() : "open" === ii)
        })), (0, Wi.useEffect)((() => {
          if (!Ui) return;
          const ii = (0, zQ.q)();
          (0, QQ.c)().then((ui => null !== ui ? (0, uz.b)(ui) : null === ii ? void 0 : (0, uz.i)(ii.key, ii.start))).catch((ii => {
            (0, nu.i)(!0), (0, iz.f)(ii)
          }))
        }), [Ui]), ii ? (0, Si.jsx)(mz, {}) : null
      })),
      mz = (0, Wi.memo)((function() {
        var ii, ui, Ui, ei, Ri, mi, Gi, Ii, vi, Pi, Di, Xi, Qi, zi;
        const Yi = Wi.useRef(null),
          [si, Oi] = (0, Wi.useState)(1),
          [Ti, qi] = (0, Wi.useState)(null),
          [gi, ri] = (0, Wi.useState)(!1),
          {
            isTouchScreen: ki
          } = (0, di.j)(["isTouchScreen"]),
          ji = (0, Ji.j)("replay"),
          ni = (0, Ji.j)("replayEdits"),
          Vi = null !== ji,
          Hi = null !== (ii = null === ji || void 0 === ji ? void 0 : ji.xS) && void 0 !== ii ? ii : 0,
          Ei = null !== (ui = null === ji || void 0 === ji ? void 0 : ji.totalTicks) && void 0 !== ui ? ui : 0,
          fi = Math.max(0, Ei - 1),
          yi = null !== (Ui = null === ji || void 0 === ji ? void 0 : ji.playing) && void 0 !== Ui && Ui,
          Ki = null !== (ei = null === ji || void 0 === ji ? void 0 : ji.speed) && void 0 !== ei ? ei : 1,
          ci = null !== (Ri = null === ji || void 0 === ji ? void 0 : ji.ZP) && void 0 !== Ri ? Ri : 20,
          oi = null !== Ti && void 0 !== Ti ? Ti : Hi,
          Fi = null !== (mi = null === ji || void 0 === ji ? void 0 : ji.freecam) && void 0 !== mi && mi,
          xi = null !== (Gi = null === ji || void 0 === ji ? void 0 : ji.cameraMode) && void 0 !== Gi ? Gi : "recording",
          ai = null !== (Ii = null === ni || void 0 === ni ? void 0 : ni.cameraKeyframes) && void 0 !== Ii ? Ii : Rz,
          Ai = null !== (vi = null === ni || void 0 === ni ? void 0 : ni.playbackMark) && void 0 !== vi ? vi : null,
          Mi = (0, xQ.j)(null !== (Pi = null === ji || void 0 === ji ? void 0 : ji.id) && void 0 !== Pi ? Pi : null, Ai),
          bi = Vi && (0, xQ.c)() && (0, YQ.v)(Ai, null !== (Di = null === Mi || void 0 === Mi ? void 0 : Mi.gameMark) && void 0 !== Di ? Di : null),
          {
            t: wi
          } = (0, ti.H)(),
          Bi = null !== (Xi = null === ni || void 0 === ni ? void 0 : ni.fileName) && void 0 !== Xi ? Xi : null,
          Li = null !== (Qi = null === ni || void 0 === ni ? void 0 : ni.unsavedChanges) && void 0 !== Qi && Qi,
          Ci = null !== (zi = null === ni || void 0 === ni ? void 0 : ni.suggestSaveAs) && void 0 !== zi && zi,
          iu = (0, Ji.j)("replayVideoExporting"),
          uu = !iu && Vi && ("freecam" === xi || ("recording" === xi || "keyframe" === xi) && !yi),
          Uu = ki && Vi && "freecam" === xi && !iu && !gi;
        (0, RU.b)(!0, !0, "ReplayViewerOverlay"), (0, Wi.useEffect)((() => {
          Zi.gameBridge.send("syncReplayCameraMode", null)
        }), [Fi]);
        const eu = (0, Wi.useCallback)(((ii, ui) => {
            Zi.gameBridge.send("seekReplay", {
              xS: ii,
              ignorePlaybackMark: null === ui || void 0 === ui ? void 0 : ui.ignorePlaybackMark
            })
          }), []),
          Ru = (0, Wi.useCallback)((() => {
            Zi.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Wu = (0, Wi.useCallback)(((ii, ui) => {
            Zi.gameBridge.send("moveReplayCameraKeyframe", {
              from: ii,
              to: ui
            })
          }), []),
          mu = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("setReplayCameraKeyframe", ii)
          }), []),
          lu = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ii,
              end: ii
            })
          }), []),
          Gu = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ii.startTick,
              end: ii.endTick
            })
          }), []),
          Iu = (0, Wi.useCallback)((() => Zi.gameBridge.lookup("replayCamera", null)), []),
          vu = (0, Wi.useCallback)((ii => {
            qi(ii)
          }), []),
          Su = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("setReplayPlaybackMark", {
              inTick: ii.startTick,
              outTick: ii.endTick
            })
          }), []),
          Pu = (0, Wi.useCallback)((() => {
            Zi.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Du = (0, Wi.useCallback)((ii => {
            const ui = Zi.gameBridge.latest("replay");
            if (null === ui || ii.endTick <= ii.startTick) return;
            const Ui = ii.startTick,
              ei = ii.endTick;
            Ee.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((ii => {
              var Ri;
              if (!0 !== ii) return;
              if ((null === (Ri = Zi.gameBridge.latest("replay")) || void 0 === Ri ? void 0 : Ri.id) !== ui.id) return;
              Zi.gameBridge.send("cropReplay", {
                start: Ui,
                end: ei
              }) && ((0, xQ.g)(ui.id, Ui, ei), qi(null), Oi(1))
            }))
          }), []),
          Zu = (0, Wi.useCallback)(((ii, ui) => {
            Oi(1), qi(null), (0, xQ.i)(ii, ui).catch(iz.f)
          }), []),
          Xu = (0, Wi.useCallback)(((ii, ui) => {
            (0, Uz.e)().then((Ui => {
              Ui && Zu(ii, ui)
            }))
          }), [Zu]),
          Qu = (0, Wi.useCallback)((ii => {
            var ui;
            const Ui = null === (ui = ii.target.files) || void 0 === ui ? void 0 : ui[0];
            if (ii.target.value = "", !Ui) return;
            const ei = new FileReader;
            ei.onload = () => {
              Xu(new Uint8Array(ei.result), {
                fileName: Ui.name
              })
            }, ei.onerror = () => {
              (0, iz.f)(ei.error)
            }, ei.readAsArrayBuffer(Ui)
          }), [Xu]),
          zu = (0, Wi.useCallback)((() => {
            const ii = () => {
              null !== Yi.current && (0, CQ.e)(Yi.current)
            };
            IQ() ? async function() {
              try {
                const [ii] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [GQ]
                }), ui = await ii.getFile();
                return {
                  handle: ii,
                  bytes: new Uint8Array(await ui.arrayBuffer())
                }
              } catch (ii) {
                if (vQ(ii)) return null;
                throw ii
              }
            }().then((ii => {
              ii && Xu(ii.bytes, {
                fileHandle: ii.handle
              })
            })).catch((ui => {
              console.error(ui), Ee.NotificationProvider.showPromptPopup({
                title: iz.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((ui => {
                !0 === ui && ii()
              }))
            })): ii()
          }), [Xu]),
          Yu = (0, Wi.useCallback)((async function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let ui;
            try {
              ui = await XQ(ii, {
                files: (0, kD.d)(),
                pickerSupported: IQ,
                chooseFile: SQ,
                write: PQ,
                downloadSupported: nD.g,
                download: nD.k,
                onFallback: console.error
              })
            } catch (Ui) {
              return void(0, iz.g)("Failed to save recording", Ui)
            }
            "written" !== ui && "downloaded" !== ui || (() => {
              const ii = Ee.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                ii.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          du = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("replayAction", ii)
          }), []),
          su = (0, Wi.useCallback)((ii => {
            Oi((ui => (0, YQ.G)(ui, ii)))
          }), []),
          Ou = (0, Wi.useCallback)((ii => {
            if (!Zi.gameBridge.latest("replayVideoExporting")) switch (ii) {
              case "replayLoad":
                zu();
                break;
              case "replaySave":
                Yu(!1);
                break;
              case "replaySaveAs":
                Yu(!0);
                break;
              case "replayTimelineZoomIn":
                su("in");
                break;
              case "replayTimelineZoomOut":
                su("out")
            }
          }), [zu, Yu, su]);
        (0, Ji.c)("replayUiActionRequested", Ou);
        const tu = (0, Wi.useCallback)((ii => {
            Zi.gameBridge.send("setReplayCameraMode", ii)
          }), []),
          Tu = Vi ? gR.e : gR.j,
          qu = Li && !Ci ? gR.j : gR.e,
          hu = Li && Ci ? gR.j : gR.e;
        return (0, Si.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Si.jsx)(aQ, {
            enabled: uu
          }), Uu && (0, Si.jsx)(LQ, {}), (0, Si.jsx)("input", {
            ref: Yi,
            type: "file",
            accept: nD.b,
            className: "ReplayViewerFileInput",
            onChange: Qu
          }), (0, Si.jsxs)("div", {
            className: li()("ReplayViewerBar", {
              Collapsed: gi
            }),
            children: [bi && (0, Si.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, Si.jsx)(Ni.e, {
                name: "trophy"
              }), " ", wi("matchHistory:potgWatching")]
            }), (0, Si.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                gi ? ri(!1) : Vi ? ri(!0) : (0, nu.b)()
              },
              "aria-expanded": !gi,
              "aria-label": gi ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Si.jsx)(Ni.e, {
                name: gi ? "angle-up" : "angle-down"
              })
            }), !gi && (0, Si.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [Vi && Ei > 0 && (0, Si.jsx)(FQ, {
                maxTick: fi,
                displayTick: oi,
                ZP: ci,
                cameraKeyframes: ai,
                playbackMark: Ai,
                moments: Mi,
                onSeek: eu,
                onPause: Ru,
                onScrubTickChange: vu,
                onMoveCameraKeyframe: Wu,
                onUpdateCameraKeyframe: mu,
                onDeleteCameraKeyframe: lu,
                onUseCurrentCamera: Iu,
                onMarkRange: Su,
                onCropRange: Du,
                onDeleteKeyframesInRange: Gu,
                onClearMark: Pu,
                zoomLevel: si,
                onZoomLevelChange: Oi
              }, fi), (0, Si.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Si.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Si.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [Vi && (0, Si.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Bi && void 0 !== Bi ? Bi : "Unsaved recording", Li ? " *" : ""]
                    }), (0, Si.jsxs)(Tu, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ou("replayLoad")
                      },
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Si.jsxs)(gR.e, {
                      className: "ReplayViewerActionButton",
                      onClick: nu.b,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Si.jsxs)(qu, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ou("replaySave")
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Si.jsxs)(gR.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Zi.gameBridge.send("leaveGame", {
                          reloadPath: (0, ez.e)()
                        })
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Si.jsxs)(hu, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ou("replaySaveAs")
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Si.jsxs)(gR.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Zi.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !Vi || 0 === Ei || iu,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Si.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Si.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Si.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Si.jsx)(bP.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Si.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Si.jsx)(WG.i, {
                        tooltipInner: (0, Si.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Si.jsxs)(gR.U, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === xi,
                          onClick: () => {
                            tu("recording")
                          },
                          disabled: !Vi,
                          children: ["Recorded ", (0, Si.jsx)(Ni.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Si.jsx)(WG.i, {
                        tooltipInner: (0, Si.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Si.jsxs)(gR.U, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === xi,
                          onClick: () => {
                            tu("freecam")
                          },
                          disabled: !Vi,
                          children: ["Free ", (0, Si.jsx)(Ni.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Si.jsx)(WG.i, {
                        tooltipInner: (0, Si.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Si.jsxs)(gR.U, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === xi,
                          onClick: () => {
                            tu("keyframe")
                          },
                          disabled: !Vi,
                          children: ["Preview ", (0, Si.jsx)(Ni.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Si.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Si.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Si.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Si.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, YQ.j)(oi, ci)
                      }), (0, Si.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Si.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, YQ.j)(fi, ci)
                      })]
                    }), (0, Si.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", oi, " / ", fi]
                    })]
                  }), (0, Si.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Si.jsxs)(gR.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        du("replaySkipBack")
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsxs)("span", {
                        children: [" ", (0, Si.jsx)(Ni.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Si.jsx)(bP.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Si.jsxs)(gR.j, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Zi.gameBridge.send("setReplayPlaying", !yi)
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsxs)("span", {
                        children: [" ", yi ? (0, Si.jsx)(Ni.e, {
                          name: "pause"
                        }) : (0, Si.jsx)(Ni.e, {
                          name: "play"
                        }), " "]
                      }), (0, Si.jsx)(bP.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Si.jsxs)(gR.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        du("replaySkipForward")
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsxs)("span", {
                        children: [" ", (0, Si.jsx)(Ni.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Si.jsx)(bP.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Si.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Si.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Si.jsxs)(gR.j, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        du("replayRecordKeyframe")
                      },
                      disabled: !Vi,
                      children: [(0, Si.jsx)(bP.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Si.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Si.jsx)(wQ, {
                      disabled: !Vi
                    }), Ai && (0, Si.jsx)(gR.U, {
                      className: "ReplayViewerActionButton",
                      onClick: Pu,
                      disabled: !Vi,
                      children: (0, Si.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Si.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Si.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Si.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Si.jsx)(gR.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          du("replaySpeedDown")
                        },
                        disabled: !Vi || (0, jD.e)(Ki),
                        children: (0, Si.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Si.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Ki, "\xd7"]
                      }), (0, Si.jsx)(gR.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          du("replaySpeedUp")
                        },
                        disabled: !Vi || (0, jD.c)(Ki),
                        children: (0, Si.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Si.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Si.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Si.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Si.jsxs)(gR.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Ou("replayTimelineZoomOut")
                        },
                        disabled: !Vi || si <= YQ.e[0],
                        children: [(0, Si.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Si.jsx)(bP.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Si.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, YQ.k)(si)
                      }), (0, Si.jsxs)(gR.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Ou("replayTimelineZoomIn")
                        },
                        disabled: !Vi || si >= YQ.e[YQ.e.length - 1],
                        children: [(0, Si.jsx)("span", {
                          children: " + "
                        }), (0, Si.jsx)(bP.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Si.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !Vi && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var lz = Ui(1771);

    function Gz() {
      const [, ii] = (0, Wi.useState)(0);
      return (0, Ii.h)("replayViewer|uiVisibilityChanged", (() => {
          ii((ii => ii + 1))
        })), (0, Ii.h)("replayViewer|replayLoaded", (() => {
          ii((ii => ii + 1))
        })),
        function() {
          if (!(0, lz.d)()) return {};
          const ii = {
              [AQ.d]: "true"
            },
            ui = (0, MQ.c)();
          for (const {
              group: Ui,
              dataAttr: ei
            }
            of AQ.h) ei && !ui[Ui] && (ii[ei] = "true");
          return ii
        }()
    }
    var Iz = Ui(39273),
      vz = Ui(13212);
    const Sz = new Set(Object.values(Mi.v));

    function Pz(ii) {
      Zi.gameBridge.send("pressCustomButton", {
        id: ii,
        down: !0
      }), Zi.gameBridge.send("pressCustomButton", {
        id: ii,
        down: !1
      })
    }
    var Dz = Ui(13202);
    const Zz = (0, Wi.memo)((function() {
      var ii, ui, Ui;
      const ei = (0, si.o)("customButtons");
      (0, Wi.useEffect)((() => ei ? (Zi.gameBridge.send("bindCustomButtonKeys", ei.filter(vz.g).map((ii => {
        let {
          id: ui,
          keycode: Ui
        } = ii;
        return {
          id: ui,
          keycode: Ui
        }
      }))), () => {
        Zi.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [ei]);
      const Ri = (0, ai.h)(),
        mi = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.filter((ii => {
          return (0, vz.g)(ii) && !(Ri && (ui = ii.id, Sz.has(ui)));
          var ui
        }))) && void 0 !== ii ? ii : [],
        li = (0, Dz.k)(),
        Gi = null !== (ui = null === (Ui = (0, vU.d)()) || void 0 === Ui ? void 0 : Ui.hideButtonHints) && void 0 !== ui && ui,
        Ii = "customButton" !== (null === li || void 0 === li ? void 0 : li.kind) || Gi ? null : li.id,
        vi = mi.length > 0,
        Pi = (0, Wi.useRef)(null);
      return (0, Wi.useLayoutEffect)((() => {
        if (!vi) return () => {};
        const ii = Pi.current,
          ui = ii.closest(".InGameUi"),
          Ui = () => {
            ui.style.setProperty("--custom-buttons-top", `${ii.offsetTop}px`)
          };
        Ui();
        const ei = new ResizeObserver(Ui);
        return ei.observe(ii), ei.observe(ii.parentElement), () => {
          ei.disconnect(), ui.style.removeProperty("--custom-buttons-top")
        }
      }), [vi]), (0, Si.jsx)("div", {
        ref: Pi,
        className: "" + ((0, WU.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: mi.map((ii => {
          var ui, Ui;
          return (0, Si.jsx)(Xz, {
            button: ii,
            padGlyph: ii.id === Ii && null !== (ui = null === (Ui = (0, bu.c)()) || void 0 === Ui ? void 0 : Ui.getBoundButton("actionButton")) && void 0 !== ui ? ui : null
          }, ii.id)
        }))
      })
    }));

    function Xz(ii) {
      let {
        button: ui,
        padGlyph: Ui
      } = ii;
      const ei = (0, Wi.useRef)(null),
        Ri = () => {
          null !== ei.current && (ei.current = null, Zi.gameBridge.send("pressCustomButton", {
            id: ui.id,
            down: !1
          }))
        };
      (0, Wi.useEffect)((() => Ri), []);
      const mi = (0, Te.c)(Ri, {
          pressesOnPointerDown: !0
        }),
        li = ii => {
          ei.current === ii.pointerId && Ri()
        };
      return (0, Si.jsxs)("div", {
        className: "CustomIcon",
        ...mi,
        onLostPointerCapture: li,
        children: [(0, Si.jsx)(Fi.e, {
          icon: ui.icon,
          keyboardHint: (0, vz.e)(ui.keycode),
          padGlyph: Ui,
          onPointerDown: ii => {
            try {
              ii.currentTarget.setPointerCapture(ii.pointerId)
            } catch {
              return
            }
            null === ei.current && Zi.gameBridge.send("pressCustomButton", {
              id: ui.id,
              down: !0
            }), ei.current = ii.pointerId
          },
          onPointerUp: li,
          onPointerCancel: li,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), ui.description && (0, Si.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: ui.description
        })]
      })
    }
    const Qz = {
        [Mi.v.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Mi.v.next]: "sessionBasedGame:spectatorNextPlayer",
        [Mi.v.swapView]: "sessionBasedGame:spectatorSwapView",
        [Mi.v.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Mi.v.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Mi.v.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      zz = new Set([Mi.v.previous, Mi.v.next, Mi.v.swapView]);

    function Yz(ii, ui) {
      return [...document.querySelectorAll(ii)].flatMap((ii => {
        const Ui = ii.getBoundingClientRect();
        return Ui.width > 0 && ui(Ui) && "hidden" !== getComputedStyle(ii).visibility ? [Ui] : []
      }))
    }

    function dz(ii) {
      return null === ii.watching ? "flying" : ii.close ? "close" : "chase"
    }

    function sz() {
      const ii = (0, si.o)("_spectatorHud"),
        {
          deathScreenShown: ui
        } = (0, di.j)(["deathScreenShown"]);
      return ui ? null : ii
    }
    const Oz = (0, Wi.memo)((function() {
        const ii = sz(),
          {
            t: ui
          } = (0, ti.H)();
        return ii ? (0, Si.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": dz(ii),
          children: (0, Si.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Si.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Si.jsx)(Ni.e, {
                name: "eye"
              }), ui("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      tz = (0, Wi.memo)((function() {
        const ii = sz(),
          ui = (0, si.o)("customButtons"),
          {
            t: Ui
          } = (0, ti.H)();
        if (!ii) return null;
        const ei = (null !== ui && void 0 !== ui ? ui : []).filter((ii => void 0 !== Qz[ii.id]));
        return 0 === ei.length ? null : (0, Si.jsx)(Tz, {
          children: ei.map((ii => (0, Si.jsx)(qz, {
            button: ii,
            label: Ui(Qz[ii.id])
          }, ii.id)))
        })
      }));

    function Tz(ii) {
      let {
        children: ui
      } = ii;
      const Ui = (0, Wi.useRef)(null),
        {
          isTouchScreen: ei
        } = (0, di.j)(["isTouchScreen"]),
        Ri = (0, Wi.useRef)(null);
      return (0, Ii.h)(zu.d, (() => {
        var ii;
        null === (ii = Ri.current) || void 0 === ii || ii.call(Ri)
      })), (0, Wi.useLayoutEffect)((() => {
        const ii = Ui.current;
        if (!ei || !ii) return;
        const ui = () => {
          ii.style.removeProperty("translate");
          const ui = ii.getBoundingClientRect(),
            Ui = Yz(".JoystickBase, .TouchSprintHit", (ii => ii.left < ui.right && ii.right > ui.left && ii.bottom > ui.top)).map((ii => ii.top)),
            ei = (0, zu.m)(ui.left, ui.right, -1 / 0);
          null !== ei && Ui.push(ei);
          let Ri = 0 === Ui.length ? 0 : ui.bottom + 6 - Math.min(...Ui);
          for (let ii = 0; Ri > 0 && ii < 3; ii++) {
            const ii = ui.top - Ri,
              Ui = ui.bottom - Ri,
              ei = Yz(".Joystick.Resting .JoystickBase, .TouchSprintHit", (ei => ei.left < ui.right && ei.right > ui.left && ei.top < Ui + 6 && ei.bottom > ii)).map((ii => ii.top));
            if (0 === ei.length) break;
            Ri = ui.bottom + 6 - Math.min(...ei)
          }
          Ri > 0 && ii.style.setProperty("translate", `0 ${-Math.ceil(Ri)}px`)
        };
        Ri.current = ui, ui();
        const Wi = new ResizeObserver(ui);
        return Wi.observe(ii), Wi.observe(ii.parentElement), window.addEventListener("resize", ui), () => {
          Ri.current = null, Wi.disconnect(), window.removeEventListener("resize", ui), ii.style.removeProperty("translate")
        }
      }), [ei]), (0, Si.jsx)("div", {
        ref: Ui,
        className: "SpectatorControlsBar",
        children: ui
      })
    }

    function qz(ii) {
      let {
        button: ui,
        label: Ui
      } = ii;
      const ei = ui.id === Mi.v.playAgain,
        Ri = zz.has(ui.id),
        Wi = ei ? gR.j : gR.e,
        mi = (0, vz.e)(ui.keycode);
      return (0, Si.jsx)(Wi, {
        className: li()("SpectatorButton", {
          SpectatorIconButton: Ri,
          SpectatorPlayAgain: ei
        }),
        onClick: () => {
          Pz(ui.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Ri ? Ui : void 0,
        title: Ri ? void 0 === mi ? Ui : `${Ui} (${mi})` : void 0,
        children: (0, Si.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Si.jsx)(Ni.e, {
            name: ui.icon
          }), !Ri && (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Ui
            }), (0, Si.jsx)(bP.c, {
              className: "SpectatorButtonKey",
              keyCode: ui.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var hz = Ui(42666),
      gz = Ui(1139);

    function rz(ii) {
      const ui = di.c.get("clientEscMenuOptions");
      return "mouse" === ii ? ui.mouseSensitivity : (0, gz.s)(ui)
    }
    const kz = (0, Wi.memo)((function() {
      const ii = (0, si.o)("_spectatorHud");
      return ii && null !== ii.watching ? (0, Si.jsx)(jz, {}) : null
    }));

    function jz() {
      const ii = (0, Wi.useRef)(null);
      return (0, Wi.useEffect)((() => {
        const ui = ii.current,
          Ui = (0, DU.q)(ui);
        let ei = null;
        const Ri = ii => {
            if (null !== ei && ei.pointerId !== ii.pointerId) return;
            const Ui = 0 === ii.button || 2 === ii.button && "mouse" === ii.pointerType;
            if (ei = Ui ? {
                pointerId: ii.pointerId,
                button: ii.button,
                x: ii.clientX,
                y: ii.clientY,
                dragging: !1,
                lastX: ii.clientX,
                lastY: ii.clientY,
                sensitivity: rz(ii.pointerType)
              } : null, null !== ei) try {
              ui.setPointerCapture(ii.pointerId)
            } catch {}
          },
          Wi = (ii, ui) => {
            if (ii.dragging)(0, hz.f)(ui.clientX - ii.lastX, ui.clientY - ii.lastY, ii.sensitivity);
            else {
              if (Math.hypot(ui.clientX - ii.x, ui.clientY - ii.y) <= 12) return;
              ii.dragging = !0
            }
            ii.lastX = ui.clientX, ii.lastY = ui.clientY
          },
          mi = ii => {
            var ui;
            (null === (ui = ei) || void 0 === ui ? void 0 : ui.pointerId) === ii.pointerId && Wi(ei, ii)
          },
          li = ii => {
            var ui;
            if ((null === (ui = ei) || void 0 === ui ? void 0 : ui.pointerId) !== ii.pointerId) return;
            const Ui = ei;
            ei = null, Ui.dragging ? Wi(Ui, ii) : Ui.button === ii.button && Math.hypot(ii.clientX - Ui.x, ii.clientY - Ui.y) <= 12 && Pz(2 === Ui.button ? Mi.v.previous : Mi.v.view)
          },
          Gi = ii => {
            var ui;
            (null === (ui = ei) || void 0 === ui ? void 0 : ui.pointerId) === ii.pointerId && (ei = null)
          };
        return ui.addEventListener("pointerdown", Ri), ui.addEventListener("pointermove", mi), ui.addEventListener("pointerup", li), ui.addEventListener("pointercancel", Gi), ui.addEventListener("lostpointercapture", Gi), () => {
          Ui(), ui.removeEventListener("pointerdown", Ri), ui.removeEventListener("pointermove", mi), ui.removeEventListener("pointerup", li), ui.removeEventListener("pointercancel", Gi), ui.removeEventListener("lostpointercapture", Gi), (0, hz.g)()
        }
      }), []), (0, Si.jsx)("div", {
        ref: ii,
        className: "SpectatorViewCatcher"
      })
    }
    const nz = function(ii) {
      const ui = new URLSearchParams(ii).get("prepaint");
      return "zero" === ui || "near" === ui ? ui : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Vz(ii) {
      null !== nz && console.log(`[prepaint] ${ii} at ${Math.round(performance.now())} ms`)
    }
    var Hz = Ui(42670),
      Ez = Ui(13315);

    function fz(ii) {
      return function(ii) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return ii("hidden"), () => {};
        let ui, Ui = !1;
        const ei = ei => {
            Ui || (Ui = !0, cancelAnimationFrame(Ri), clearTimeout(ui), clearTimeout(Wi), ii(ei))
          },
          Ri = requestAnimationFrame((() => {
            ui = setTimeout((() => {
              ei("frame")
            }), 0)
          })),
          Wi = setTimeout((() => {
            ei("backstop")
          }), 1e3);
        return () => {
          Ui = !0, cancelAnimationFrame(Ri), clearTimeout(ui), clearTimeout(Wi)
        }
      }((ui => {
        Vz(`starting what waited for the show (${ui})`), (0, jU.unstable_batchedUpdates)(ii)
      }))
    }
    const Nz = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var yz = Ui(4733),
      Kz = Ui(7200);
    const cz = (0, yz.d)() ? (0, Wi.lazy)((() => Promise.all([Ui.e(315), Ui.e(309), Ui.e(313), Ui.e(296)]).then((() => Ui(54727))))) : null,
      oz = (0, Wi.memo)((function(ii) {
        let {
          shown: ui
        } = ii;
        const Ui = function(ii) {
            const [ui] = (0, Wi.useState)((() => new Qi.e(ii, null === nz || ii ? null : fz)));
            return (0, Wi.useEffect)((() => () => {
              ui.dispose()
            }), [ui]), ui
          }(ui),
          [Ri] = (0, Wi.useState)((() => ui ? null : new Hz.i(void 0, void 0, (ii => {
            ei.c.noteWorkDuringAdmissionWait(ii)
          }))));
        return (0, Wi.useEffect)((() => null === Ri ? void 0 : (0, Hz.v)(Ri)), [Ri]), (0, Wi.useLayoutEffect)((() => {
          ui && (null === Ri || void 0 === Ri || Ri.show(), Ui.show())
        }), [ui, Ui, Ri]), (0, Si.jsx)(Qi.d.Provider, {
          value: Ui,
          children: (0, Si.jsx)(Hz.e.Provider, {
            value: Ri,
            children: (0, Si.jsx)(Fz, {})
          })
        })
      })),
      Fz = (0, Wi.memo)((function() {
        const {
          isUiHidden: ii,
          isUiHiddenByCamera: ui,
          isUiHiddenByPostMatch: Ui,
          isChatFoldedByPostMatch: ei,
          worldPanelHud: mi,
          isTouchScreen: Gi
        } = (0, di.j)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Ii = (0, QP.g)(), vi = (0, VU.e)("experimentalNewHud"), Pi = Gz(), Di = (0, Qi.j)(), Zi = (0, Wi.useRef)(null), Xi = (0, si.o)("showKillfeed");
        return function() {
            const ii = (0, Qi.j)();
            (0, Wi.useEffect)((() => ii.whenShown(zi)), [ii])
          }(),
          function() {
            const ii = (0, si.o)("inventoryColourOverride");
            (0, Wi.useEffect)((() => {
              if (!ii) return;
              const {
                panel: ui,
                slot: Ui,
                slotSelected: ei,
                slotUnavailable: Ri
              } = wu(ii), Wi = document.documentElement.style;
              return Wi.setProperty("--InventoryPanelColour", ui), Wi.setProperty("--InventorySlotColour", Ui), Wi.setProperty("--InventorySlotSelectedColour", ei), Wi.setProperty("--InventorySlotUnavailableColour", Ri), () => {
                Wi.removeProperty("--InventoryPanelColour"), Wi.removeProperty("--InventorySlotColour"), Wi.removeProperty("--InventorySlotSelectedColour"), Wi.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [ii])
          }(), uU(), (0, QP.l)(), (0, Wi.useLayoutEffect)((() => Di.atShow((() => {
            var ii;
            null === (ii = Zi.current) || void 0 === ii || ii.classList.remove("PreMounted")
          }))), [Di]),
          function(ii, ui) {
            const Ui = (0, Wi.useContext)(Hz.e);
            (0, Wi.useEffect)((() => {
              const ei = nz;
              if (null === ei || null === Ui || ui.shown) return;
              let Ri = !1,
                Wi = null;
              const mi = () => {
                  var ui, Ui, Ri;
                  null === (ui = Wi) || void 0 === ui || ui(), Wi = null, null === (Ui = ii.current) || void 0 === Ui || Ui.classList.remove(Nz[ei]), null === (Ri = ii.current) || void 0 === Ri || Ri.removeAttribute("inert")
                },
                li = Ui.whenAllMounted((() => {
                  const ui = ii.current;
                  null === ui || di.c.get("isAppSkipped") ? Vz(null === ui ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Ri = !0, ui.setAttribute("inert", ""), ui.classList.add(Nz[ei]), Vz(`drawing ${ei}`), Wi = (0, Ez.e)((() => {
                    Wi = null, mi(), Vz("drawn")
                  })))
                })),
                Gi = ui.atShow((() => {
                  null !== Wi ? (mi(), Vz("cut short as the UI showed")) : Ri || Vz("not drawn before the UI showed")
                }));
              return () => {
                li(), Gi(), mi()
              }
            }), [ii, ui, Ui])
          }(Zi, Di), (0, Wi.useEffect)((() => vi ? Di.whenShown((() => {
            (0, Ri.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [vi, Di]), (0, Si.jsxs)(Si.Fragment, {
            children: [(0, Si.jsxs)("div", {
              ref: Zi,
              className: li()("InGameUi", {
                PreMounted: !Di.shown,
                Hidden: ii,
                HiddenByCamera: ui,
                HiddenByPostMatch: Ui,
                ChatFoldedByPostMatch: ei,
                HiddenByWorldPanel: null !== mi,
                WorldPanelTouchControl: "touchControls" === mi,
                [Kz.c]: vi
              }),
              ...Pi,
              children: [(0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(kz, {}), (0, Si.jsx)(EW, {}), (0, Si.jsx)(LW, {})]
              }), (0, Si.jsx)(Qi.g, {
                children: (0, Si.jsx)(im, {})
              }), (0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(oP, {}), (0, Si.jsx)(wP, {}), Gi && (0, Si.jsx)(pP, {})]
              }), (0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(XR, {}), (0, Si.jsx)(Om, {}), (0, Si.jsx)(om, {}), (0, Si.jsx)(am, {}), (0, Si.jsx)(wm, {})]
              }), (0, Si.jsx)(Qi.g, {
                children: (0, Si.jsx)(lW, {
                  children: (0, Si.jsx)(mW, {})
                })
              }), (0, Si.jsx)(Qi.g, {
                children: (0, Si.jsx)(OW, {})
              }), (0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(AP.d, {}), (0, Si.jsx)(Wz, {})]
              }), null, (0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(GD.g, {}), (0, Si.jsx)(ID.d, {})]
              }), (0, Si.jsx)(Hz.m, {
                children: (0, Si.jsx)(zR.p, {})
              }), (0, Si.jsxs)(Hz.m, {
                children: [vi && (0, Si.jsx)(hD, {
                  showChat: Ii
                }), !vi && (0, Si.jsx)(wz, {
                  showChat: Ii
                })]
              }), (0, Si.jsxs)(Hz.m, {
                children: [(0, Si.jsx)(SD, {}), (0, Si.jsx)(aP, {}), (0, Si.jsx)(Oz, {}), (0, Si.jsx)(zR.l, {})]
              }), (0, Si.jsx)(TD, {
                position: "topRight"
              }), (0, Si.jsxs)("div", {
                className: li()("RightElements", {
                  RightElementsTouchscreen: Gi
                }),
                "data-camera-keeper-host": "",
                children: [(0, Si.jsxs)("div", {
                  className: lm.w,
                  "data-holds-camera-keeper": "",
                  children: [(0, Si.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Si.jsx)(Hz.m, {
                      children: !vi && (0, Si.jsx)(EP.c, {})
                    }), (0, Si.jsx)(Hz.m, {
                      children: (0, Si.jsx)(yi, {})
                    }), (0, Si.jsxs)("div", {
                      className: lm.A,
                      "data-holds-camera-keeper": "",
                      children: [(0, Si.jsx)(Hz.m, {
                        children: (0, Si.jsx)(Gl.b, {})
                      }), WU.featureFlags.useSocialFeatures && (0, Si.jsx)(Qi.g, {
                        children: (0, Si.jsx)(Il.d, {
                          placement: "inGame"
                        })
                      })]
                    }), WU.featureFlags.useSocialFeatures && (0, Si.jsx)(Qi.g, {
                      children: (0, Si.jsx)(dl, {})
                    }), WU.featureFlags.useSocialFeatures && (0, Si.jsx)(Qi.g, {
                      children: (0, Si.jsx)(jl, {})
                    }), Xi && (0, Si.jsx)(Qi.g, {
                      children: (0, Si.jsx)(Qm, {})
                    }), (0, Si.jsx)(Hz.m, {
                      children: (0, Si.jsx)(Iz.b, {})
                    })]
                  }), WU.featureFlags.useSocialFeatures && !vi && (0, Si.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Si.jsx)(Hz.m, {
                      children: (0, Si.jsx)(KP.b, {})
                    })
                  })]
                }), (0, Si.jsxs)(Hz.m, {
                  children: [(0, Si.jsx)(zR.c, {
                    placement: "topRight"
                  }), (0, Si.jsx)(Bz, {})]
                })]
              }), cz && (0, Si.jsx)(Wi.Suspense, {
                fallback: null,
                children: (0, Si.jsx)(cz, {})
              }), (0, Si.jsx)("div", {
                className: "LeftCentre",
                children: (0, Si.jsx)(Hz.m, {
                  children: (0, Si.jsx)(Zz, {})
                })
              }), (0, Si.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Gi ? "" : void 0,
                children: [(0, Si.jsxs)(Qi.g, {
                  children: [(0, Si.jsx)(Yi.e, {}), (0, Si.jsx)(Hi, {})]
                }), (0, Si.jsx)(Hz.m, {
                  children: (0, Si.jsx)(az, {})
                }), (0, Si.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Gi ? "" : void 0,
                  children: [(0, Si.jsx)("div", {
                    className: li()("BottomLeftElements", {
                      Touch: Gi
                    }),
                    children: (0, Si.jsxs)(Hz.m, {
                      children: [(0, Si.jsx)(fl, {}), !Gi && !vi && (0, Si.jsx)(YD.e, {}), (0, Si.jsx)(TD, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, Si.jsx)(Hz.m, {
                    children: (0, Si.jsx)(Jz, {
                      isTouchScreen: Gi
                    })
                  }), (0, Si.jsx)(Hz.m, {
                    children: (0, Si.jsx)(pm, {
                      isTouchScreen: Gi
                    })
                  })]
                })]
              }), (0, Si.jsx)("div", {
                className: "MiddleLeft"
              }), Gi && (0, Si.jsx)(Hz.m, {
                children: (0, Si.jsx)(ae, {})
              }), (0, Si.jsx)("div", {
                className: "CameraFadeHost",
                ref: DU.n
              })]
            }), (0, Si.jsx)(Qi.g, {
              children: (0, Si.jsx)(gD.e, {})
            }), (0, Si.jsx)(Qi.g, {
              children: (0, Si.jsx)(mD, {})
            }), (0, Si.jsx)(Hz.m, {
              first: !0,
              children: (0, Si.jsx)(XP, {})
            }), (0, Si.jsx)(Hz.m, {
              first: !0,
              children: (0, Si.jsx)(rD.g, {})
            }), (0, Si.jsx)(Qi.g, {
              children: (0, Si.jsx)(xz, {})
            })]
          })
      }));

    function xz() {
      return (0, Wi.useEffect)((() => {
        const ii = setTimeout((() => {
          (0, Di.g)()
        }), 0);
        return () => {
          clearTimeout(ii), Di.h.bZ(!1)
        }
      }), []), null
    }
    const az = (0, Wi.memo)((function() {
        const {
          isTouchScreen: ii
        } = (0, di.j)(["isTouchScreen"]), ui = (0, si.o)("canCrouch"), Ui = (0, Ii.i)("aimingOverlay", "none");
        (0, ri.c)();
        const ei = (0, si.r)("middleTextUpper"),
          Ri = (0, si.r)("middleTextLower"),
          Wi = "sniper" === Ui;
        return (0, Si.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Wi ? {
            visibility: "hidden"
          } : {},
          children: [(0, Si.jsx)(bz, {
            text: ei,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Az,
            shown: !Wi
          }), (0, Si.jsx)(bz, {
            text: Ri,
            className: "MiddleText",
            boxClassName: ii && !1 !== ui ? "BesideCrouchKey" : void 0,
            maxHeightFraction: Mz,
            shown: !Wi
          })]
        })
      })),
      Az = .3,
      Mz = .2;

    function bz(ii) {
      let {
        text: ui,
        className: Ui,
        boxClassName: ei,
        maxHeightFraction: Ri,
        shown: mi
      } = ii;
      const Gi = (0, Wi.useRef)(null),
        Ii = (0, Wi.useRef)(null);
      return function(ii, ui, Ui, ei) {
        (0, Wi.useLayoutEffect)((() => {
          const ei = ii.current,
            Ri = ui.current;
          if (!ei || !Ri) return;
          let Wi = -1,
            mi = -1;
          const li = ii => (Ri.style.setProperty("zoom", String(ii)), ei.getBoundingClientRect().height),
            Gi = () => {
              const ii = document.documentElement.clientHeight * Ui;
              let ui = 1;
              if (li(1) > ii) {
                let Ui = .5,
                  ei = 1;
                for (let ui = 0; ui < 6; ui++) {
                  const ui = (Ui + ei) / 2;
                  li(ui) <= ii ? Ui = ui : ei = ui
                }
                ui = Ui
              }
              mi = li(ui), Wi = ei.getBoundingClientRect().width
            };
          Gi();
          let Ii = 0;
          const vi = () => {
              cancelAnimationFrame(Ii), Ii = requestAnimationFrame(Gi)
            },
            Si = new ResizeObserver((() => {
              const {
                width: ii,
                height: ui
              } = ei.getBoundingClientRect();
              ii === Wi && ui === mi || vi()
            }));
          return Si.observe(ei), window.addEventListener("resize", vi), () => {
            Si.disconnect(), window.removeEventListener("resize", vi), cancelAnimationFrame(Ii), Ri.style.removeProperty("zoom")
          }
        }), [ii, ui, Ui, ei])
      }(Gi, Ii, Ri, ui.content), (0, lR.d)(mi && ui.hasText, Ii, ui.content), (0, Si.jsx)("div", {
        ref: Gi,
        className: li()("MiddleTextFit", ei),
        children: (0, Si.jsx)(vD, {
          ref: Ii,
          text: ui,
          className: Ui
        })
      })
    }
    const Jz = (0, Wi.memo)((function(ii) {
        let {
          isTouchScreen: ui
        } = ii;
        const Ui = (0, Ii.i)("aimingOverlay", "none");
        (0, ri.c)();
        const ei = (0, si.o)("useInventory"),
          Ri = ui ? 1 : Mu.c.scale();
        return (0, Si.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Ui ? "hidden" : void 0,
            zoom: 1 === Ri ? void 0 : Ri
          },
          children: [(0, Si.jsx)(Pi, {}), (0, Si.jsx)(zR.c, {}), (0, Si.jsx)(tz, {}), (0, Si.jsx)(YR, {}), (0, Si.jsx)(Qi.g, {
            children: (0, Si.jsx)(NP, {})
          }), (0, Si.jsxs)("div", {
            className: "HotBarRow",
            children: [ei ? (0, Si.jsx)(cu, {}) : (0, Si.jsx)(Fu, {}), (0, Si.jsx)(Ju, {}), (0, Si.jsx)(TD, {
              position: "hotbar"
            })]
          })]
        })
      })),
      wz = (0, Wi.memo)((function(ii) {
        let {
          showChat: ui
        } = ii;
        const {
          clientEscMenuOptions: Ui,
          sessionReplayRecording: ei,
          isTouchScreen: Ri
        } = (0, di.j)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, ri.c)();
        const mi = (0, si.o)("hideCoordinates"),
          Gi = (0, Wi.useRef)(null);
        return (0, Wi.useLayoutEffect)((() => (0, lm.N)(Gi.current, document.documentElement, lm.f)), []), ll(Gi), (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsxs)("div", {
            className: li()(lm.p, {
              Touchscreen: Ri
            }),
            ref: Gi,
            children: [(0, Si.jsx)(QD, {
              logoFace: !0
            }), (0, Si.jsx)(kP, {
              show: Ui.showFPS,
              asText: ei
            }), !mi && Ui.showCoordinates && (0, Si.jsx)(VP, {}), !mi && Ui.showChunkCoordinates && (0, Si.jsx)(HP, {}), (0, Si.jsx)(OD, {})]
          }), (0, Si.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Si.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: ui && (0, Si.jsx)(NU, {})
            })
          })]
        })
      })),
      Bz = (0, Wi.memo)((function() {
        var ii, ui;
        (0, ri.c)();
        const Ui = (0, si.r)("RightInfoText"),
          ei = null !== (ii = null === (ui = (0, si.o)("survivalOnboarding")) || void 0 === ui ? void 0 : ui.goals) && void 0 !== ii ? ii : null,
          [Ri, mi] = (0, Wi.useState)(null);
        (0, zu.s)(Ri, ".RightElements");
        const Gi = (0, Wi.useRef)(null),
          Ii = (0, Ul.e)(Gi, "y", String(Ui.hasText)),
          {
            isTouchScreen: Pi
          } = (0, di.j)(["isTouchScreen"]);
        return Ui.hasText || ei ? (0, Si.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Si.jsxs)("div", {
            ref: mi,
            className: "RightInfoStack",
            children: [ei && (0, Si.jsx)(fi, {
              goals: ei
            }), (0, Si.jsx)(vD, {
              ref: Gi,
              text: Ui,
              className: li()("RightInfoDiv", {
                Scrollable: Pi && (Ii.before || Ii.after)
              }),
              children: (0, Si.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, Si.jsx)(vi.b, {
                  text: Ui.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  7977: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Ii,
      i: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(6706),
      mi = Ui(6713);

    function li(ii, ui, Ui) {
      (0, ei.useLayoutEffect)((() => {
        const ei = document.documentElement.classList;
        return ii && (ei.add("TouchHotbar"), ei.toggle("TouchHotbarKeysAbove", "above" === ui), ei.toggle("TouchHotbarBagOnly", "bagOnly" === ui), ei.toggle("TouchHotbarHasBag", Ui)), (0, Wi.j)(), Ri.h.dS(mi.d), () => {
          ei.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Wi.j)(), (0, mi.p)()
        }
      }), [ii, ui, Ui])
    }

    function Gi(ii) {
      const ui = ii.documentElement.classList;
      return ui.contains("TouchHotbar") ? ui.contains("TouchHotbarKeysAbove") ? "above" : ui.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Ii(ii, ui, Ui) {
      (0, ei.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ui), Ri.h.dS(mi.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ui]), (0, ei.useLayoutEffect)((() => {
        const ui = ii.current.closest(".BottomMiddleElements");
        return ui.classList.toggle("TouchInventoryOpen", Ui), () => {
          ui.classList.remove("TouchInventoryOpen")
        }
      }), [ii, Ui])
    }
  },
  42697: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => qi
    });
    var ei = Ui(80),
      Ri = Ui(96),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(22),
      Gi = Ui(6464),
      Ii = Ui(31),
      vi = Ui(1470),
      Si = Ui(42217),
      Pi = Ui(13321),
      Di = Ui(1397),
      Zi = Ui(4864),
      Xi = Ui(13277),
      Qi = Ui(13311),
      zi = Ui(42625),
      Yi = Ui(4136),
      di = Ui(13315),
      si = Ui(5220),
      Oi = Ui(1653),
      ti = Ui(812);
    Ui(13337);
    var Ti = Ui(1366);

    function qi() {
      const {
        t: ii
      } = (0, vi.H)(), {
        userContext: ui
      } = (0, Di.d)(), Ui = (0, ei.useMemo)((() => (0, Xi.t)((0, Zi.w)(ui))), [ui, ui.getOwnedCosmeticPacks(), ui.dailyDrop]), Wi = (0, ei.useRef)(Ui);
      Wi.current = Ui;
      const [mi, qi] = (0, ei.useState)(null), [ri, ki] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        (0, si.o)();
        const ii = function() {
          return ii = (0, Oi.p)("joinWarm"), ui = ti.c.join_wait_prewarm_v1, "on" === ii ? null : "off" === ii ? "joinWarm=off" : "join_waits" === ui ? null : "control arm";
          var ii, ui
        }();
        if (null !== ii) return void(0, Pi.A)(ii);
        const ui = "nearZero" === (0, Qi.g)();
        let Ui, ei = !1,
          Ri = !1,
          mi = () => {},
          vi = null,
          Di = !1,
          Zi = "pending",
          Ti = null;
        const gi = () => !ei && (0, Si.k)() && !li.c.get("isAppSkipped"),
          ri = () => {
            const ii = (0, Xi.h)(Wi.current),
              ui = ii.join(" ");
            if (null === Ti || Ti.urls !== ui) {
              const Ui = {
                urls: ui,
                decoded: "pending"
              };
              Ti = Ui, (0, di.i)(ii, di.c, {
                lowPriority: !0
              }).then((ii => {
                Ui.decoded = ii, Vi()
              }))
            }
            return "decoded" === Ti.decoded
          },
          ji = () => {
            let ii = !1;
            if (ui) {
              const ui = (0, Xi.p)(Wi.current),
                ei = ui >= 0 && !(0, si.r)("emote wheel highlight");
              if (!(0, si.r)("emote wheel closed") || ei && !Di) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (ei) {
                var Ui;
                if (ri()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: ui
                };
                ii = "pending" === (null === (Ui = Ti) || void 0 === Ui ? void 0 : Ui.decoded)
              }
            }
            const ei = (0, zi.i)("all"),
              Ri = void 0 !== ei ? (0, zi.h)(ei) : (0, zi.l)();
            if (void 0 !== Ri) {
              if ("decoded" === Zi) return {
                kind: "line",
                look: Ri.look,
                line: Ri
              };
              ii = ii || "pending" === Zi
            }
            return ii ? "wait" : null
          },
          ni = (ii, ui) => {
            const Ui = performance.now(),
              Wi = (0, si.v)(ii.look),
              li = mi => {
                vi = null, ei || ("line" === ii.kind ? ki(null) : qi({
                  KS: !1,
                  highlightSlotIdx: null
                })), mi && Wi(), (0, Pi.x)(ii.look, mi ? "drawn" : "cut short as the join's waits closed", performance.now() - Ui), ui(), Ri = !1
              };
            vi = () => {
              mi(), li(!1)
            }, "line" === ii.kind ? ki(ii.line) : (Di = !0, qi({
              KS: !0,
              highlightSlotIdx: ii.highlightSlotIdx
            })), mi = (0, di.e)((() => {
              if ("emote wheel highlight" !== ii.look) return li(!0), void Vi();
              const ui = setTimeout((() => {
                li(!0), Vi()
              }), Qi.d);
              mi = () => {
                clearTimeout(ui)
              }
            }))
          };

        function Vi() {
          if (Ri || !gi()) return;
          const ii = ji();
          if ("wait" !== ii) {
            if (null === ii) return Di = !1, void qi(null);
            Ri = !0, mi = (0, di.r)(di.n, (ii => {
              const ui = gi() ? ji() : null;
              if ("wait" === ui || null === ui) return ii(), Ri = !1, void Vi();
              ni(ui, ii)
            }))
          }
        }
        const Hi = () => {
            null !== vi ? vi() : (mi(), Ri = !1)
          },
          Ei = () => {
            Hi(), Di = !1, qi(null)
          };
        (0, Yi.n)(), (0, di.i)(Object.values(Yi.e), zi.b, {
          lowPriority: !0
        }).then((ii => {
          Zi = ii, Vi()
        })), ri();
        const fi = (0, Si.n)((() => {
            clearTimeout(Ui), (0, Si.k)() ? Vi() : Ui = setTimeout((() => {
              (0, Si.k)() || Ei()
            }), 0)
          })),
          Ni = Gi.b.onShownPackChange(si.o),
          yi = Ii.h.subscribe("appManagerUpdated|isAppSkipped", (ii => {
            ii ? Ei() : Vi()
          }));
        return Vi(), () => {
          ei = !0, clearTimeout(Ui), fi(), Ni(), Ii.h.unsubscribe(yi), Hi()
        }
      }), []), (0, Ti.jsxs)(Ti.Fragment, {
        children: [null !== mi && (0, Ri.createPortal)((0, Ti.jsx)(gi, {
          slots: Ui,
          look: mi,
          centreLabel: (0, Xi.l)(Ui, mi.highlightSlotIdx, ii)
        }), document.body), null !== ri && (0, Ti.jsx)(zi.c, {
          ...ri
        })]
      })
    }

    function gi(ii) {
      let {
        slots: ui,
        look: Ui,
        centreLabel: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null);
      return (0, ei.useLayoutEffect)((() => {
        var ii;
        null === (ii = Wi.current) || void 0 === ii || ii.toggleAttribute("inert", !0)
      }), []), (0, Ti.jsx)("div", {
        ref: Wi,
        className: mi()((0, Xi.n)({
          closed: !0,
          closedDrawing: Ui.KS,
          closedHighlight: null !== Ui.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, Ti.jsx)(Xi.e, {
          slots: ui,
          highlightedSlotIdx: Ui.highlightSlotIdx,
          centreLabel: Ri
        })
      })
    }
  },
  42676: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => oi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(780),
      li = Ui(9804),
      Gi = Ui(2659),
      Ii = Ui(2666),
      vi = Ui(1470),
      Si = Ui(4681),
      Pi = Ui(42685),
      Di = Ui(2820),
      Zi = Ui(121),
      Xi = Ui(31),
      Qi = Ui(42290),
      zi = Ui(424),
      Yi = Ui(764),
      di = Ui(476),
      si = Ui(1545),
      Oi = Ui(2816);

    function ti(ii, ui) {
      var Ui;
      let {
        name: ei,
        ranks: Ri,
        cosmetics: Wi
      } = ii;
      const mi = (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.tags) && void 0 !== Ui ? Ui : []).flatMap((ii => 0 === ii.length ? ii : [...ii, String.fromCharCode(8198)])),
        li = (null === Wi || void 0 === Wi ? void 0 : Wi.nameColour) === zi.d || null === Wi || void 0 === Wi ? void 0 : Wi.nameColour;
      return [...mi, ...(0, Yi.s)(Ri, ei, li)]
    }
    var Ti = Ui(42293),
      qi = Ui(5855),
      gi = Ui(5201),
      ri = Ui(5197),
      ki = Ui(5212),
      ji = Ui(4460),
      ni = Ui(6882),
      Vi = Ui(2579),
      Hi = Ui(1366);
    const Ei = (0, ei.memo)((function(ii) {
      let {
        playerId: ui,
        player: Ui,
        row: Ri,
        columnKeys: mi,
        inTeamTable: li,
        isOtherPlayer: Gi,
        isFriend: Ii,
        hiddenNames: vi
      } = ii;
      const Si = (0, ei.useRef)(null),
        {
          name: Pi,
          cosmetics: zi
        } = Ui,
        Yi = (0, qi.o)(Gi, Pi, vi),
        di = li ? null : null === Ri || void 0 === Ri ? void 0 : Ri.colour,
        si = (0, ei.useMemo)((() => (0, Di.d)(di, (ii => CSS.supports("color", ii)))), [di]);
      ! function(ii, ui, Ui) {
        (0, ei.useLayoutEffect)((() => {
          const Ui = ii.current;
          if (!ui || !Ui) return;
          const ei = [...Ui.querySelectorAll(".LobbyLeaderboardValueBg")],
            Ri = ei.map((ii => ii.parentElement)),
            Wi = () => {
              const ii = Ui.offsetWidth,
                ui = Ri.map((ii => ii.offsetLeft + ii.clientLeft));
              ei.forEach(((Ui, ei) => {
                Ui.style.backgroundSize = `${ii}px 100%`, Ui.style.backgroundPosition = ui[0] - ui[ei] + "px 0"
              }))
            };
          Wi();
          const mi = new ResizeObserver(Wi);
          for (const ii of Ri) mi.observe(ii);
          return () => {
            mi.disconnect();
            for (const ii of ei) ii.style.backgroundSize = "", ii.style.backgroundPosition = ""
          }
        }), [ii, ui, Ui])
      }(Si, si.backgroundImage, mi);
      const Oi = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Xi.h.dS("OpenReportMenu", {
              playerEId: ui,
              playerName: Pi,
              Bv: null,
              serverChatMsgId: null
            })
          }
        },
        Ei = (0, ki.d)(Si, (() => {
          var ii;
          return {
            ...(0, qi.m)(ui, Pi),
            showLocation: !1,
            status: null,
            extraActions: [Oi],
            moderationActions: null === Pi ? [] : (0, Ti.e)(Pi),
            friendRequestSource: "leaderboard",
            anchor: null !== (ii = Si.current.querySelector(".PlayerPfpAndName")) && void 0 !== ii ? ii : Si.current
          }
        }), [ui, Pi], Yi);
      return (0, Hi.jsxs)("tr", {
        ref: Si,
        className: Wi()({
          LobbyLeaderboardOwnRow: !Gi
        }),
        "data-pad-focusable": Yi || void 0,
        "data-pad-key": `player:${ui}`,
        [ri.g]: Yi || void 0,
        onClick: Yi ? Ei.toggle : void 0,
        onContextMenu: Yi ? ii => {
          Ei.openOnContextMenu(ii, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: Yi ? ii => {
          (0, gi.d)(ii, (() => (0, qi.m)(ui, Pi).playerSocialPreview))
        } : void 0,
        children: [mi.map((ii => {
          var ui, ei;
          return (0, Hi.jsxs)("td", {
            className: Wi()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === ii,
              LobbyLeaderboardValueHighlighted: !Gi && ("name" === ii || !!di)
            }),
            children: [(0, Hi.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === ii && (0, Hi.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [zi && (0, Hi.jsx)(ji.b, {
                  cosmetics: zi
                }), (0, Hi.jsx)(Vi.b, {
                  text: ti(Ui, Ri),
                  friendBadgeFor: Ii ? Pi : void 0
                })]
              }), "name" !== ii && (0, Hi.jsx)(Vi.b, {
                text: null !== (ui = null === Ri || void 0 === Ri || null === (ei = Ri.values) || void 0 === ei ? void 0 : ei[ii]) && void 0 !== ui ? ui : ""
              })]
            }), (0, Hi.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: si
            })]
          }, ii)
        })), Gi && !Yi && (0, Hi.jsx)(Qi.d, {
          triggerElementRef: Si,
          options: [{
            icon: Oi.icon,
            text: Oi.text,
            onPointerDown: Oi.onClick
          }, ...null === Pi || Zi.featureFlags.useSocialFeatures ? [] : (0, ni.e)(null, Pi)]
        })]
      })
    }));
    var fi = Ui(42694),
      Ni = Ui(8257),
      yi = Ui(1390),
      Ki = Ui(1148);

    function ci(ii) {
      return function(ii, ui) {
        return Math.round(ii / Math.max(1.35 * ui, 11))
      }(ii, (0, Si.U)(document))
    }
    const oi = (0, ei.memo)((function(ii) {
      let {
        fillsPage: ui = !1,
        teamColumns: Ui = null
      } = ii;
      const {
        t: Ri
      } = (0, vi.H)(), Si = (0, fi.e)(), Di = (0, Gi.j)("players"), Zi = (0, Gi.j)("lobbyLeaderboardRows"), Xi = (0, Gi.j)("hiddenPlayerNames"), Qi = (0, Ki.n)(ci), Yi = (0, yi.y)() && null !== Ui, Ti = (0, ei.useRef)(new Map), qi = (0, ei.useRef)(1), [, gi] = (0, ei.useReducer)((ii => ii + 1), 0);
      (0, ei.useEffect)((() => (0, Ii.c)(gi)), []);
      const ri = (0, ei.useMemo)((() => Ui ? ["name", ...Ui] : Object.keys(null !== Si && void 0 !== Si ? Si : {}).filter((ii => !0 !== Si[ii].hidden))), [Si, Ui]);
      if (!Si) return null;
      const ki = Object.keys(Si);
      ki.sort(((ii, ui) => Si[ii].sortPriority - Si[ui].sortPriority));
      const ji = [...Di.ids];
      ji.sort(((ii, ui) => {
        var Ui, ei;
        const Ri = null === (Ui = Zi[ii]) || void 0 === Ui ? void 0 : Ui.values,
          Wi = null === (ei = Zi[ui]) || void 0 === ei ? void 0 : ei.values;
        if (!Ri || !Wi) return 0;
        for (const mi of ki) {
          const ii = Ri[mi],
            ui = Wi[mi];
          let Ui = 0;
          if ("string" == typeof ii && "string" == typeof ui ? Ui = ii.localeCompare(ui) : "number" == typeof ii && "number" == typeof ui ? Ui = ii - ui : "number" == typeof ii && "string" == typeof ui ? Ui = 1 : "string" == typeof ii && "number" == typeof ui && (Ui = -1), Ui) return Ui * ("ascending" === Si[mi].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const ni = ii => {
        var ui, Ui;
        return null === (ui = Zi[ii]) || void 0 === ui || null === (Ui = ui.values) || void 0 === Ui ? void 0 : Ui[mi.I.team]
      };
      let oi, Fi = [ji];
      if (ui) {
        const ii = ii => {
            const ui = "object" === typeof ii ? [ii].flat() : [String(ii)];
            return function(ii, ui) {
              let Ui = .65 * Math.max(...ii.split("\n").map((ii => ii.length)));
              for (const Ri of ui)
                if ("object" === typeof Ri && "icon" in Ri) Ui += 1.8;
                else if ("object" === typeof Ri && "entityName" in Ri) {
                var ei;
                Ui += 1.35 * (null !== (ei = Ri.ranks) && void 0 !== ei ? ei : []).filter((ii => zi.m[ii].visible)).length
              } else(0, di.ac)(Ri) && (Ui += (0, Oi.x)(Ri, 16).width / 16 + .7);
              return Ui
            }((0, Pi.e)(Ri, ui, Xi), ui)
          },
          ui = ri.reduce(((ui, Ui) => {
            var ei, Ri;
            const Wi = ji.map((ui => {
                var ei, Ri, Wi;
                return ii("name" === Ui ? ti(Di.byId[ui], Zi[ui]) : null !== (ei = null === (Ri = Zi[ui]) || void 0 === Ri || null === (Wi = Ri.values) || void 0 === Wi ? void 0 : Wi[Ui]) && void 0 !== ei ? ei : "")
              })),
              mi = Math.max(null !== (ei = Ti.current.get(Ui)) && void 0 !== ei ? ei : 0, ii(null !== (Ri = Si[Ui].displayName) && void 0 !== Ri ? Ri : ""), ...Wi);
            return Ti.current.set(Ui, mi), ui + function(ii, ui) {
              return ("name" === ii ? Math.min(2 + Math.max(ui, .65 * si.k), 32) : Math.min(ui, 24)) + 1
            }(Ui, mi)
          }), 0);
        Ui ? Fi = function(ii, ui, Ui) {
          const ei = new Map;
          for (const Wi of ii) {
            var Ri;
            const ii = ui(Wi);
            ei.set(ii, [...null !== (Ri = ei.get(ii)) && void 0 !== Ri ? Ri : [], Wi])
          }
          return [...ei.values()].sort(((ii, ui) => Number(ui.includes(Ui)) - Number(ii.includes(Ui))))
        }(ji, ni, Di.localId) : (Fi = function(ii, ui, Ui, ei) {
          const Ri = Math.min(ei, Math.round(ii.length / 5)),
            Wi = Math.max(Ri, Math.round(ii.length / 7)),
            mi = Math.max(1, Math.min(Wi, Math.floor(Ui / ui)));
          return Array.from({
            length: mi
          }, ((ui, Ui) => ii.slice(Math.ceil(Ui * ii.length / mi), Math.ceil((Ui + 1) * ii.length / mi))))
        }(ji, ui, Qi, qi.current), qi.current = Fi.length);
        const ei = Fi.map((ii => ii.length));
        oi = {
          "--rows": Math.max(1, Yi ? ji.length : Math.max(...ei)),
          "--headings": Yi ? Fi.length : 1,
          "--tablesEms": (Yi ? 1 : Fi.length) * ui
        }
      }
      const xi = ii => {
          var ui;
          const Ui = ii.includes(Di.localId),
            ei = ii.length,
            Wi = 1 === ei ? Ri("lobbyManage:playerCountOne") : Ri("lobbyManage:playerCount", {
              count: String(ei)
            });
          return (0, Hi.jsxs)(Hi.Fragment, {
            children: [(0, Hi.jsx)("b", {
              children: (0, Hi.jsx)(Vi.b, {
                text: null !== (ui = ni(ii[0])) && void 0 !== ui ? ui : ""
              })
            }), Ui && Ri("lobbyManage:yourTeam"), Ui && !Yi && " \u2022 ", !(Ui && Yi) && Wi]
          })
        },
        ai = ii => ri.map((ui => {
          var ei;
          const Ri = null !== Ui && "name" === ui;
          return {
            key: ui,
            header: (0, Hi.jsxs)("div", {
              className: Wi()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === ui
              }),
              children: [Ri && xi(ii), !Ri && (0, Hi.jsx)(Vi.b, {
                text: null !== (ei = Si[ui].displayName) && void 0 !== ei ? ei : ""
              })]
            })
          }
        })),
        Ai = li.b.lobbyLeaderboardInfo.name.displayName,
        Mi = !Ui && 1 === ri.length && Si[ri[0]].displayName === Ai;
      return (0, Hi.jsx)("div", {
        className: Wi()("LobbyLeaderboard", {
          FillsPage: ui,
          NoHeadings: Mi,
          ByTeam: Ui,
          Stacked: Yi
        }),
        children: (0, Hi.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: oi,
          children: Fi.map(((ii, ui) => {
            var ei;
            return (0, Hi.jsx)(Ni.e, {
              columns: ai(ii),
              style: Ui ? {
                "--team": null === (ei = Zi[ii[0]]) || void 0 === ei ? void 0 : ei.colour
              } : void 0,
              rows: ii,
              getRowKey: ii => ii,
              renderRow: ii => {
                const ui = Di.byId[ii];
                return (0, Hi.jsx)(Ei, {
                  playerId: ii,
                  player: ui,
                  row: Zi[ii],
                  columnKeys: ri,
                  inTeamTable: null !== Ui,
                  isOtherPlayer: ii !== Di.localId,
                  isFriend: (0, Ii.f)(ui.name, Xi),
                  hiddenNames: Xi
                })
              }
            }, ui)
          }))
        })
      })
    }))
  },
  42685: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      g: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(1470);

    function Wi(ii, ui, Ui) {
      return ui.map((ui => {
        if ("string" === typeof ui) return ui;
        const ei = "str" in ui ? ui.str : ui;
        return "string" === typeof ei ? ei : "entityName" in ei ? ei.entityName : "translationKey" in ei ? ii(ei.translationKey, (0, Ri.t)(ei.params, Ui)) : ""
      })).join("")
    }

    function mi(ii, ui, Ui, Wi, mi) {
      return mi - Wi < 6e4 ? ii(`${Ui}JustNow`) : ii(Ui, {
        time: (0, ei.W)((0, Ri.s)(ui, Ui), Wi, mi)
      })
    }
  },
  42599: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Oi,
      h: () => si
    });
    var ei = Ui(4024),
      Ri = Ui(1928),
      Wi = Ui(80),
      mi = Ui(42605),
      li = Ui(3985),
      Gi = Ui(1598),
      Ii = Ui(2616),
      vi = Ui(2579),
      Si = Ui(1939),
      Pi = Ui(1470),
      Di = Ui(42613),
      Zi = Ui(1320),
      Xi = Ui.n(Zi),
      Qi = Ui(1755),
      zi = Ui(1845),
      Yi = Ui(1569),
      di = Ui(1366);
    const si = "SleepingOverlay";

    function Oi() {
      const {
        t: ii
      } = (0, Pi.H)(), [ui, Ui] = (0, Wi.useState)(!1), [Zi, Oi] = (0, Wi.useState)(null), [Ti, qi] = (0, Wi.useState)(1), [gi, ri] = (0, Wi.useState)(!1), [ki, ji] = (0, Wi.useState)(!1), ni = (0, Wi.useRef)(0), Vi = (0, Wi.useRef)(!1), Hi = (0, Wi.useRef)(!1), Ei = (0, Wi.useRef)(), fi = (0, Wi.useRef)(null);

      function Ni() {
        const ii = null !== Zi && void 0 !== Zi ? Zi : "Rested Speed";
        Ii.gameBridge.send("wakeUp", ki ? ii : null), fi.current = null, Ui(!1), Oi(null), qi(1), ri(!1), ji(!1)
      }

      function yi() {
        return !gi && (Ni(), !0)
      }
      return (0, Ri.h)("PlayerPhysicsTypeUpdate", (ii => {
        ii !== fi.current && (fi.current = ii, ii === mi.n.SLEEPING ? (Hi.current || (ni.current = Ii.gameBridge.lookup("cameraZoom", null), Hi.current = !0), Vi.current = !0, Ii.gameBridge.send("setCameraZoom", 3), Ui(!0), qi(function() {
          for (const ii of Ii.gameBridge.lookup("blocksStandingOn", null)) {
            if (Di.c.leafBeds.includes(ii)) return console.log(`Found leaf bed: ${ii}`), 1;
            if (Di.c.woolBeds.includes(ii)) return console.log(`Found woold bed: ${ii}`), 2;
            if (Di.c.strongBeds.includes(ii)) return console.log(`Found strong bed ${ii}`), 3
          }
          return 1
        }())) : (Hi.current = !1, Ui(!1), Oi(null), qi(1)))
      })), (0, Wi.useEffect)((() => () => {
        (0, Gi.y)(si)
      }), []), (0, Wi.useEffect)((() => {
        ui ? (0, Gi.C)(si) : ((0, Gi.y)(si), Vi.current && (Ii.gameBridge.send("setCameraZoom", ni.current), Vi.current = !1))
      }), [ui]), (0, Yi.q)("overlay", Ei, yi, ui), (0, di.jsx)(ei.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: ui,
        timeout: 300,
        nodeRef: Ei,
        unmountOnExit: !0,
        children: (0, di.jsx)("div", {
          ref: Ei,
          onClick: ii => {
            yi() && ii.stopPropagation()
          },
          children: (0, di.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, di.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: li.i.map((ui => (0, di.jsxs)(ti, {
                restedEffect: ui,
                Mv: Zi,
                setChosenRestedEffect: Oi,
                children: [(0, di.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, di.jsx)(vi.b, {
                    text: [{
                      icon: ui
                    }]
                  }), li.e[ui].shortName]
                }), (0, di.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ii(li.e[ui].description, {
                    time: li.e[ui].effectLevelDurations[Ti] / 6e4
                  })
                })]
              }, ui)))
            }), (0, di.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, di.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, di.jsxs)(Si.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ii => {
                  ki ? Ni() : (ri(!0), (0, Qi.fb)((() => {
                    ri(!1), ji(!0)
                  }), !0)), ii.stopPropagation()
                },
                loading: gi,
                children: [!ki && (0, di.jsxs)(di.Fragment, {
                  children: [(0, di.jsx)(zi.e, {
                    name: "film"
                  }), " ", ii("classicGame:watchAdToGetRestedPerk")]
                }), ki && ii("classicGame:wakeUp")]
              }), (0, di.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, di.jsx)("div", {
                  className: Xi()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ti
                  }),
                  children: (0, di.jsx)(vi.b, {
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
    const ti = (0, Wi.memo)((function(ii) {
      let {
        children: ui,
        restedEffect: Ui,
        Mv: ei,
        setChosenRestedEffect: Ri
      } = ii;
      return Ui === ei ? (0, di.jsx)(Si.j, {
        onClick: ii => {
          ii.stopPropagation()
        },
        children: ui
      }) : (0, di.jsx)(Si.f, {
        onClick: ii => {
          Ri(Ui), ii.stopPropagation()
        },
        children: ui
      })
    }))
  },
  42336: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Zi,
      j: () => di,
      l: () => zi,
      o: () => Yi,
      s: () => Qi,
      w: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(42334),
      li = Ui(31),
      Gi = Ui(4506),
      Ii = Ui(1562),
      vi = Ui(6713),
      Si = Ui(42341),
      Pi = Ui(1366);

    function Di(ii, ui) {
      const Ui = (0, ei.useRef)(null);
      return (0, ei.useLayoutEffect)((() => (mi.j.set(ii, Ui.current, ui), () => {
        mi.j.set(ii, null)
      })), [ii, ui]), Ui
    }
    const Zi = {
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
      Xi = (0, ei.forwardRef)((function(ii, ui) {
        let {
          slot: Ui,
          canvasZone: Ri = !1,
          lit: mi = !1,
          label: Gi,
          className: Ii,
          children: Si,
          ...Di
        } = ii;
        return (0, ei.useEffect)((() => (li.h.dS(vi.d), vi.p)), []), (0, Pi.jsx)("div", {
          ref: ui,
          className: Wi()("TouchKeyHit", `TouchSlot${Ui}`, Ii, {
            CanvasZone: Ri
          }),
          ...Di,
          children: (0, Pi.jsxs)("div", {
            className: Wi()("TouchKey", {
              Lit: mi,
              Labelled: void 0 !== Gi
            }),
            children: [Si, void 0 !== Gi && (0, Pi.jsx)("span", {
              className: "TouchKeyLabel",
              children: Gi
            })]
          })
        })
      }));

    function Qi(ii, ui) {
      (0, ei.useEffect)((() => () => {
        ui.current && (ui.current = !1, (0, Gi.t)(ii, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zi(ii) {
      const ui = ui => Ui => {
        (0, Ii.g)(Ui.currentTarget, ui), ii(ui, Ui.nativeEvent)
      };
      return {
        onPointerDown: ui(!0),
        onPointerUp: ui(!1),
        onPointerCancel: ui(!1)
      }
    }

    function Yi(ii, ui) {
      const Ui = (0, ei.useRef)(!1);
      Qi(ii, Ui);
      const Ri = (0, ei.useRef)(null),
        Wi = (ui, ei) => {
          ui && Ui.current && (0, Gi.t)(ii, !1, ei), Ui.current = ui, (0, Gi.t)(ii, ui, ei)
        },
        mi = () => {
          Ui.current && (Ri.current && (0, Ii.g)(Ri.current, !1), Wi(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, ei.useEffect)((() => {
        ui || mi()
      }), [ui]);
      const li = (0, Si.c)(mi, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Ri,
        handlers: {
          ...li,
          ...zi(Wi)
        }
      }
    }

    function di(ii, ui) {
      return ii.filter((ii => null !== ii)).slice(0, ui.length).map(((ii, Ui) => {
        const Ri = ui[Ui];
        return (0, Pi.jsx)(ei.Fragment, {
          children: ii.render(Ri)
        }, `${ii.id}:${Ri}`)
      }))
    }
  },
  8257: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1366);

    function li(ii) {
      let {
        columns: ui,
        rows: Ui,
        getRowKey: Ri,
        renderRow: li,
        className: Gi,
        style: Ii
      } = ii;
      return (0, mi.jsxs)("table", {
        className: Wi()("Table", Gi),
        style: Ii,
        children: [(0, mi.jsx)("thead", {
          children: (0, mi.jsx)("tr", {
            children: ui.map((ii => (0, mi.jsx)("th", {
              children: ii.header
            }, ii.key)))
          })
        }), (0, mi.jsx)("tbody", {
          children: Ui.map(((ii, ui) => (0, mi.jsx)(ei.Fragment, {
            children: li(ii, ui)
          }, Ri(ii))))
        })]
      })
    }
  },
  42273: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      d: () => li,
      h: () => Ii
    });
    var ei = Ui(80);
    const Ri = new Set,
      Wi = new Set;

    function mi() {
      for (const ii of Wi) ii()
    }

    function li(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, ei.useEffect)((() => ii ? function() {
        const ii = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Ri.add(ii), mi(), () => {
          Ri.delete(ii) && mi()
        }
      }(ui) : void 0), [ii, ui]), (0, ei.useEffect)((() => {
        ii && mi()
      }), [ii, Ui])
    }

    function Gi() {
      const ii = [];
      for (const {
          element: Ui
        }
        of Ri) {
        var ui;
        if (null === Ui) return {
          anywhere: !0,
          boxes: []
        };
        const ei = null === (ui = Ui.current) || void 0 === ui ? void 0 : ui.getBoundingClientRect();
        ei && ei.width > 0 && ii.push(ei)
      }
      return {
        anywhere: !1,
        boxes: ii
      }
    }

    function Ii(ii) {
      return Wi.add(ii), () => {
        Wi.delete(ii)
      }
    }
  },
  42398: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(13197),
      Ri = Ui(2659),
      Wi = Ui(1928);

    function mi(ii) {
      (0, Ri.c)("shotDamageToShow", ii);
      const ui = (0, ei.f)(ii);
      (0, Wi.h)("yourAttackHit", ui), (0, Wi.h)("localGunHitmarker", ii), (0, Wi.h)("damagedByOtherPlayer", ui)
    }
  },
  42341: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(80);
    const Ri = new Set;

    function Wi(ii) {
      const ui = new Set(Array.from(ii.touches, (ii => ii.identifier)));
      for (const Ui of Ri) {
        for (const ii of Ui.ids) ui.has(ii) || Ui.ids.delete(ii);
        if (0 === Ui.ids.size) {
          Ri.delete(Ui);
          Ui.pressesOnPointerDown && "touchstart" === ii.type && Array.from(ii.changedTouches).some((ii => ii.target instanceof Node && Ui.element.contains(ii.target))) || Ui.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const li of ["touchstart", "touchmove"]) window.addEventListener(li, Wi, {
        capture: !0,
        passive: !0
      });

    function mi(ii) {
      let {
        pressesOnPointerDown: ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = (0, ei.useRef)(ii);
      Ui.current = ii;
      const Wi = (0, ei.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ui,
        release: () => {
          Ui.current()
        }
      });
      (0, ei.useEffect)((() => {
        const ii = Wi.current;
        return () => {
          Ri.delete(ii), ii.ids.clear()
        }
      }), []);
      const mi = ii => {
        const ui = Wi.current;
        for (const Ui of Array.from(ii.changedTouches)) ui.ids.delete(Ui.identifier);
        0 === ui.ids.size && Ri.delete(ui)
      };
      return {
        onTouchStart: ii => {
          const ui = Wi.current;
          ui.element = ii.currentTarget;
          for (const Ui of Array.from(ii.changedTouches)) Ui.target instanceof Node && ii.currentTarget.contains(Ui.target) && ui.ids.add(Ui.identifier);
          ui.ids.size > 0 && Ri.add(ui)
        },
        onTouchEnd: mi,
        onTouchCancel: mi
      }
    }
  },
  42359: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Ri,
      h: () => Wi
    });
    var ei = Ui(80);

    function Ri(ii) {
      return li(ii, Gi)
    }

    function Wi(ii) {
      return li(ii, Ii)
    }

    function mi(ii) {
      return `${Math.floor(ii/60)}:${String(ii%60).padStart(2,"0")}`
    }

    function li(ii, ui) {
      const [, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        if (0 === ii) return;
        const ei = window.setInterval((() => {
          const ei = ui(ii);
          Ui((ui => (null === ui || void 0 === ui ? void 0 : ui.endsAt) === ii && ui.value === ei ? ui : {
            endsAt: ii,
            value: ei
          }))
        }), 250);
        return () => {
          window.clearInterval(ei)
        }
      }), [ii, ui]), ui(ii)
    }

    function Gi(ii) {
      return (ii - performance.now()) / 1e3
    }

    function Ii(ii) {
      return Math.max(0, Math.ceil(Gi(ii)))
    }
  },
  42437: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(2304),
      li = Ui(1939),
      Gi = Ui(1956),
      Ii = Ui(1845),
      vi = Ui(1366);

    function Si(ii) {
      let {
        label: ui,
        icon: Ui,
        placeholder: Ri,
        onSubmit: Si
      } = ii;
      const Pi = (0, ei.useRef)(null),
        [Di, Zi] = (0, ei.useState)(""),
        [Xi, Qi] = (0, ei.useState)("Enter"),
        [zi, Yi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        if ("Success" !== Xi && "Error" !== Xi) return;
        const ii = setTimeout((() => {
          "Success" === Xi && Pi.current && (Pi.current.value = "", Zi("")), Qi("Enter")
        }), "Success" === Xi ? 1e3 : 4e3);
        return () => {
          clearTimeout(ii)
        }
      }), [Xi]);
      const di = () => {
        const ii = Di.trim();
        "" !== ii && "Enter" === Xi && (Qi("Loading"), Si(ii).then((ii => {
          Pi.current && ("error" in ii ? null === ii.error ? Qi("Enter") : (Yi(ii.error), Qi("Error")) : Qi("Success"))
        })))
      };
      return (0, vi.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ii => {
          ii.target === Pi.current && "Escape" !== ii.key && ii.stopPropagation()
        },
        children: [(0, vi.jsxs)("div", {
          className: Wi()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Xi}`),
          children: ["Loading" === Xi && (0, vi.jsx)(Gi.e, {}), "Success" === Xi && (0, vi.jsx)(Ii.e, {
            name: "check"
          }), "Error" === Xi && zi]
        }), (0, vi.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, vi.jsx)(mi.c, {
            className: "PlayerSearchInput",
            domRef: Pi,
            maxLength: 32,
            placeholderText: Ri,
            ariaLabel: Ri,
            stopPropagation: !1,
            onValueChange: ii => {
              Zi(ii)
            },
            onEnter: di
          }), (0, vi.jsxs)(li.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Xi || "" === Di.trim(),
            onClick: di,
            children: [(0, vi.jsx)(Ii.e, {
              name: Ui
            }), " ", ui]
          })]
        })]
      })
    }
  },
  42428: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(1366);
    const Ii = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      vi = ["unlisted", "public", "whitelist", "private"];

    function Si(ii) {
      let {
        visibility: ui,
        onPick: Ui
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), Si = (0, ei.useRef)([]);
      return (0, Gi.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Ri("worldSocial:whoCanJoin"),
        children: vi.map(((ii, ei) => {
          const mi = ii === ui;
          return (0, Gi.jsxs)("button", {
            ref: ii => {
              Si.current[ei] = ii
            },
            type: "button",
            className: Wi()("WorldSocialTile", {
              WorldSocialTileSelected: mi
            }),
            "aria-pressed": mi,
            tabIndex: mi ? 0 : -1,
            onKeyDown: ii => {
              ((ii, ui) => {
                const Ui = "ArrowRight" === ii.key || "ArrowDown" === ii.key ? 1 : "ArrowLeft" === ii.key || "ArrowUp" === ii.key ? -1 : 0;
                var ei;
                0 !== Ui && (ii.preventDefault(), null === (ei = Si.current[(ui + Ui + vi.length) % vi.length]) || void 0 === ei || ei.focus())
              })(ii, ei)
            },
            onClick: () => {
              Ui(ii)
            },
            children: [(0, Gi.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Gi.jsx)(li.e, {
                name: Ii[ii]
              })
            }), (0, Gi.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Gi.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Ri(`worldSocial:${ii}`)
              }), (0, Gi.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Ri(`worldSocial:${ii}Description`)
              })]
            })]
          }, ii)
        }))
      })
    }
  },
  42435: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    var ei = Ui(1470),
      Ri = Ui(5701),
      Wi = Ui(7103),
      mi = Ui(1366);

    function li(ii) {
      let {
        xS: ui,
        children: Ui,
        ...li
      } = ii;
      const {
        t: Gi
      } = (0, ei.H)();
      return (0, mi.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          ui.onChange(!ui.on)
        },
        children: (0, mi.jsx)(Ri.d, {
          ...li,
          opensProfileCard: !1,
          children: (0, mi.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ii => {
              ii.stopPropagation()
            },
            children: [Ui, (0, mi.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, mi.jsx)(Wi.d, {
                checked: ui.on,
                disabled: !1,
                ariaLabel: Gi("worldSocial:letJoin", {
                  playerName: li.playerSocialPreview.name
                }),
                onChange: ii => {
                  ui.onChange(ii.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42425: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(2209),
      Gi = Ui(121),
      Ii = Ui(22),
      vi = Ui(1970),
      Si = Ui(5753),
      Pi = Ui(7007),
      Di = Ui(39172),
      Zi = Ui(1939),
      Xi = Ui(1845),
      Qi = Ui(1557),
      zi = Ui(1366);

    function Yi(ii) {
      let {
        worldCode: ui,
        message: Ui,
        discordInvite: Ri,
        pending: Yi
      } = ii;
      const {
        t: di
      } = (0, mi.H)(), {
        isTouchScreen: si
      } = (0, Ii.j)(["isTouchScreen"]), [Oi] = (0, ei.useState)(si), ti = Gi.featureFlags.canUseInviteLinks || (0, Si.d)(), Ti = (0, Di.f)(ti && null === Ui), [qi, gi] = (0, Si.k)(), ri = (0, ei.useRef)(null);
      if (null !== Ui) return (0, zi.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, zi.jsx)(Xi.e, {
          name: "lock"
        }), (0, zi.jsx)("span", {
          children: Ui
        })]
      });
      const ki = ti ? Ti : ui,
        ji = Oi && ti && (0, Si.f)(),
        ni = ii => {
          null !== ki && (0, Si.j)(ki, {
            useShareSheet: ii,
            shareText: di("socialBar:worldLinkShareText"),
            onOutcome: ii => {
              if ((0, vi.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ii || ti ? ii : "code"
                }), "copied" === ii) gi();
              else if ("failed" === ii) {
                var ui;
                null === (ui = ri.current) || void 0 === ui || ui.focus(), li.h.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, zi.jsxs)("div", {
        className: Wi()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: ji
        }),
        children: [!ti && (0, zi.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: di("worldSocial:worldCode")
        }), (0, zi.jsx)(Qi.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: ri,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ki && void 0 !== ki ? ki : "",
          "aria-label": di(ti ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ii => {
            ii.currentTarget.select()
          }
        }), (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialCopy",
          disabled: Yi || null === ki,
          onClick: () => {
            ni(!1)
          },
          children: [(0, zi.jsx)(Xi.e, {
            name: qi ? "check" : "copy"
          }), " ", di(qi ? "general:copied" : "general:copy")]
        }), Ri && (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialCopy",
          disabled: Yi,
          onClick: Pi.openDiscordInvite,
          children: [(0, zi.jsx)(Xi.e, {
            name: "user-plus"
          }), " ", di("general:invite")]
        }), ji && (0, zi.jsxs)(Zi.e, {
          className: "WorldSocialShare",
          disabled: Yi || null === ki,
          onClick: () => {
            ni(!0)
          },
          children: [(0, zi.jsx)(Xi.e, {
            name: "up-from-bracket"
          }), " ", di("worldSocial:share")]
        })]
      })
    }
  },
  42430: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Di,
      g: () => Pi,
      i: () => Si
    });
    var ei = Ui(424),
      Ri = Ui(1470),
      Wi = Ui(2199),
      mi = Ui(5701),
      li = Ui(5191),
      Gi = Ui(1939),
      Ii = Ui(42435),
      vi = Ui(1366);

    function Si(ii, ui) {
      var Ui;
      return {
        isError: !1,
        name: ii,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ui && void 0 !== ui ? ui : {},
        nameColour: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.nameColour) && void 0 !== Ui ? Ui : ei.d,
        location: {
          status: "offline"
        }
      }
    }

    function Pi(ii) {
      let {
        player: ui,
        isFriend: Ui = !1,
        status: ei,
        showLocation: Gi = void 0 === ei,
        xS: Si,
        onSendFriendRequest: Pi,
        actions: Di,
        zIndex: Zi
      } = ii;
      const {
        t: Xi
      } = (0, Ri.H)();
      let Qi = ei;
      null !== Si && void 0 !== Si && Si.on && (Qi = (0, vi.jsxs)(vi.Fragment, {
        children: [null !== ei && void 0 !== ei ? ei : (0, vi.jsx)(li.e, {
          socialPreview: ui
        }), (0, vi.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Xi("worldSocial:canJoin")]
        })]
      }));
      const zi = {
        playerSocialPreview: ui,
        isFriend: Ui,
        hideFriendBadge: !0,
        onFriendRemoved: Ui ? ii => {
          Wi.b.removeFriendFromState(ii)
        } : void 0,
        status: Qi,
        showLocation: Gi,
        onSendFriendRequest: Pi,
        zIndex: Zi
      };
      return Si ? (0, vi.jsx)(Ii.e, {
        ...zi,
        xS: Si,
        children: Di
      }) : (0, vi.jsx)(mi.d, {
        ...zi,
        opensProfileCard: !1,
        children: Di || void 0
      })
    }

    function Di(ii) {
      let {
        row: ui,
        xS: Ui,
        canInvite: ei,
        pending: Wi,
        invited: mi,
        onInvite: li,
        zIndex: Ii
      } = ii;
      const {
        t: Si
      } = (0, Ri.H)(), Di = "online" === ui.place ? Gi.e : Gi.f;
      return (0, vi.jsx)(Pi, {
        player: ui.friend,
        isFriend: !0,
        status: "here" === ui.place ? Si("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        xS: Ui,
        zIndex: Ii,
        actions: ei && (0, vi.jsx)(Di, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Wi || mi,
          onClick: li,
          ariaLabel: `${Si("worldSocial:invite")} ${ui.friend.name}`,
          children: Si(mi ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42413: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Gi,
      h: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(3097),
      Wi = Ui(2633),
      mi = Ui(1399),
      li = Ui(2209);

    function Gi(ii) {
      const ui = {
        lobbyName: ii,
        answer: null,
        response: Ri.e.getSocialSettings(ii)
      };
      return ui.response.then((ii => {
        ui.answer = ii
      })), ui
    }
    const Ii = new Map;

    function vi(ii) {
      Ii.set(ii.lobbyName, ii)
    }
    const Si = new Map;

    function Pi() {
      var ii, ui;
      return null !== (ii = null === (ui = mi.userContextManager.peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
    }

    function Di(ii) {
      const [ui] = (0, ei.useState)((() => function(ii) {
        var ui;
        const Ui = null !== (ui = Ii.get(ii)) && void 0 !== ui ? ui : null;
        return null !== Ui && void 0 !== Ui && Ui.answer && "error" in Ui.answer ? null : Ui
      }(ii))), [Ui] = (0, ei.useState)((() => function(ii, ui) {
        if (null !== ui && void 0 !== ui && ui.answer && "settings" in ui.answer) return {
          settings: ui.answer.settings,
          cached: !1
        };
        const Ui = function(ii) {
          var ui;
          if (!ii) return null;
          const Ui = "owner" === ii.you.role || "coOwner" === ii.you.role;
          return {
            visibility: ii.visibility,
            canManage: Ui,
            whitelist: Ui ? [...null !== (ui = ii.whitelist) && void 0 !== ui ? ui : []] : []
          }
        }(Wi.e.get("lobbyManage"));
        if (Ui) return {
          settings: Ui,
          cached: !1
        };
        const ei = Si.get(ii),
          Ri = Pi(),
          mi = ei && null !== Ri && ei.account === Ri && !ei.settings.canManage ? ei.settings : null;
        return {
          settings: mi,
          cached: null !== mi
        }
      }(ii, ui))), [mi, Gi] = (0, ei.useState)(Ui.settings), [vi, Di] = (0, ei.useState)(null === Ui.settings || Ui.cached), [Zi, Xi] = (0, ei.useState)(!0), Qi = (0, ei.useRef)(mi);
      Qi.current = mi;
      const zi = (0, ei.useRef)(Ui.cached),
        Yi = (0, ei.useRef)(0),
        di = (0, ei.useRef)(0),
        si = (0, ei.useRef)(!1),
        Oi = (0, ei.useRef)(!0),
        ti = (0, ei.useCallback)(((ui, Ui) => {
          zi.current = !1, null !== Ui && Ui === Pi() && Si.set(ii, {
            account: Ui,
            settings: ui
          })
        }), [ii]),
        Ti = (0, ei.useCallback)((async ui => {
          const Ui = ++Yi.current,
            ei = Pi(),
            Wi = await (null !== ui && void 0 !== ui ? ui : Ri.e.getSocialSettings(ii));
          Oi.current && Ui === Yi.current && (Xi(!1), Di(!1), "error" in Wi ? zi.current && (zi.current = !1, Si.delete(ii), Qi.current = null, Gi(null)) : (ti(Wi.settings, ei), Gi(Wi.settings)))
        }), [ii, ti]),
        qi = (0, ei.useCallback)((() => {
          Xi(!0), Ti()
        }), [Ti]),
        gi = (0, ei.useCallback)((() => {
          di.current > 0 ? si.current = !0 : Ti()
        }), [Ti]);
      (0, ei.useEffect)((() => (Oi.current = !0, Ii.delete(ii), Xi(!0), Ti(null === ui || void 0 === ui ? void 0 : ui.response), () => {
        Oi.current = !1
      })), [Ti, ii, ui]);
      const ri = ii => {
        Yi.current++, zi.current = !1, Xi(!1), Di(!1), Qi.current = ii, Gi(ii)
      };
      return {
        settings: mi,
        unconfirmed: vi,
        loading: Zi,
        retry: qi,
        refresh: gi,
        change: async function(ui, Ui) {
          let {
            quiet: ei = !1,
            onAnswer: Wi
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const mi = Qi.current;
          if (null === mi) return !1;
          const Gi = Pi();
          ri(Ui(mi)), di.current > 0 && (si.current = !0), di.current++;
          const Ii = await Ri.e.setSocialSettings(ii, ui);
          di.current--;
          const vi = !("error" in Ii);
          if (!Oi.current) return vi;
          if (null === Wi || void 0 === Wi || Wi(Ii), ei);
          else if ("error" in Ii) li.h.showMessage({
            translationKey: Ii.error
          });
          else
            for (const ii of Ii.notFound) li.h.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ii
              }
            });
          if (di.current > 0) return vi;
          const Si = si.current;
          return si.current = !1, !Si && "settings" in Ii ? (ti(Ii.settings, Gi), ri(Ii.settings)) : (Si || ri(mi), Ti()), vi
        }
      }
    }
  },
  42419: (ii, ui, Ui) => {
    function ei(ii, ui) {
      const Ui = ui.toLowerCase();
      for (const ei of ii)
        if (ei.toLowerCase() === Ui) return !0;
      return !1
    }

    function Ri(ii, ui, Ui) {
      const Ri = [],
        Wi = [],
        mi = [];
      for (const li of ii) !li.isError && li.name && ("inGame" === li.location.status && li.location.inLobbyName === ui || ei(Ui, li.name) ? Wi.push({
        friend: li,
        place: "here"
      }) : "offline" === li.location.status ? mi.push({
        friend: li,
        place: "offline"
      }) : Ri.push({
        friend: li,
        place: "online"
      }));
      return [...Ri, ...Wi, ...mi]
    }

    function Wi(ii, ui, Ui) {
      const Ri = [],
        Wi = ii.flatMap((ii => "here" === ii.place ? [ii.friend.name] : []));
      for (const mi of [...Wi, ...ui]) ei(Ri, mi) || ei(Ui, mi) || Ri.push(mi);
      return Ri
    }

    function mi(ii, ui) {
      return null === ii || void 0 === ii || !ii.canManage || ei(ii.whitelist, ui) ? "none" : "whitelist" === ii.visibility ? "required" : "quiet"
    }

    function li(ii) {
      if (null === ii) return !0;
      const {
        visibility: ui
      } = ii;
      return "public" === ui || "unlisted" === ui || "whitelist" === ui && ii.canManage
    }

    function Gi(ii, ui, Ui) {
      if (Ui) {
        const Ui = ui.filter((ui => !ei(ii.whitelist, ui)));
        return {
          ...ii,
          whitelist: [...ii.whitelist, ...Ui]
        }
      }
      return {
        ...ii,
        whitelist: ii.whitelist.filter((ii => !ei(ui, ii)))
      }
    }

    function Ii(ii, ui) {
      const Ui = [];
      for (let ei = 0; ei < ii.length; ei += ui) Ui.push(ii.slice(ei, ei + ui));
      return Ui
    }
    Ui.d(ui, {
      c: () => li,
      d: () => Wi,
      e: () => Ri,
      g: () => ei,
      k: () => Ii,
      n: () => mi,
      q: () => Gi
    })
  },
  42344: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      e: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(1928);
    const mi = "crouchKeyHint";

    function li(ii) {
      Ri.h.dS(mi, ii)
    }

    function Gi() {
      const [ii, ui] = (0, ei.useState)(!1), Ui = (0, ei.useRef)(null);
      return (0, Wi.h)("crouchKeyHint", (ii => {
        null !== Ui.current && clearTimeout(Ui.current), ui(ii > 0), Ui.current = ii > 0 ? setTimeout((() => {
          ui(!1)
        }), ii) : null
      })), (0, ei.useEffect)((() => () => {
        null !== Ui.current && clearTimeout(Ui.current)
      }), []), ii
    }
  },
  42670: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      i: () => mi,
      m: () => Pi,
      p: () => vi,
      s: () => Ii,
      v: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(952);
    const Wi = {
      frame: ii => {
        const ui = requestAnimationFrame((() => {
          ii()
        }));
        return () => {
          cancelAnimationFrame(ui)
        }
      },
      afterFrame: ii => {
        const ui = setTimeout(ii, 0);
        return () => {
          clearTimeout(ui)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class mi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri.f,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ii, this.page = ui, this.onHiddenMount = Ui, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ii(), () => {}) : (ui ? this.waiting.unshift(ii) : this.waiting.push(ii), this.schedule(), () => {
          const ui = this.waiting.indexOf(ii);
          ui >= 0 && (this.waiting.splice(ui, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ii) {
        this.finishing = !0, this.allMounted.length = 0;
        const ui = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ii() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ui))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ui() : this.page.afterFrame(ui)
      }
      whenAllMounted(ii) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ii(), () => {}) : (this.allMounted.push(ii), () => {
          const ui = this.allMounted.indexOf(ii);
          ui >= 0 && this.allMounted.splice(ui, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ui = performance.now();
        for (; this.waiting.length > 0 && ii() && (this.mountNext(), !(performance.now() - ui >= 30)););
      }
      mountWhile(ii) {
        for (; this.waiting.length > 0 && ii();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ii => {
          this.cancelIdle = null, this.mountForTask((() => ii.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ii = this.waiting.shift(),
          ui = !this.shown,
          Ui = performance.now();
        try {
          ii()
        } finally {
          ui && this.onHiddenMount(performance.now() - Ui), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ii of this.allMounted.splice(0)) ii()
        }
      }
      stop() {
        var ii, ui, Ui;
        null === (ii = this.cancelIdle) || void 0 === ii || ii.call(this), this.cancelIdle = null, null === (ui = this.cancelFrame) || void 0 === ui || ui.call(this), this.cancelFrame = null, null === (Ui = this.cancelAfterFrame) || void 0 === Ui || Ui.call(this), this.cancelAfterFrame = null
      }
    }
    let li = null;

    function Gi(ii) {
      return li = ii, () => {
        li === ii && (li = null)
      }
    }

    function Ii() {
      var ii;
      null === (ii = li) || void 0 === ii || ii.hurry()
    }

    function vi(ii) {
      null !== li ? li.finish(ii) : ii()
    }
    const Si = (0, ei.createContext)(null);

    function Pi(ii) {
      let {
        children: ui,
        first: Ui = !1
      } = ii;
      const Ri = (0, ei.useContext)(Si),
        [Wi, mi] = (0, ei.useState)(null === Ri);
      return (0, ei.useEffect)((() => {
        if (!Wi && null !== Ri) return Ri.request((() => {
          mi(!0)
        }), Ui)
      }), [Ui, Wi, Ri]), Wi ? (0, ei.createElement)(ei.Fragment, null, ui) : null
    }
  },
  42694: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(4538);

    function Wi() {
      const ii = (0, Ri.o)("lobbyLeaderboardInfo");
      return (0, ei.useMemo)((() => function(ii) {
        if (null === ii) return null;
        const ui = Object.entries(ii),
          Ui = ui.filter((ii => {
            let [, ui] = ii;
            return void 0 !== ui
          }));
        if (Ui.length === ui.length) return ii;
        const ei = Object.fromEntries(Ui),
          Ri = Object.keys(ii).filter((ii => !Object.hasOwn(ei, ii)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Ri.join(", ")}`), ei
      }(ii)), [ii])
    }
  },
  42357: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(138),
      Ri = Ui(22),
      Wi = Ui(2659),
      mi = Ui(1755),
      li = Ui(2013);

    function Gi() {
      const ii = (0, li.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ui,
          review: Ui
        } = (0, Wi.j)("connectedGame");
      return () => {
        Ui ? (0, li.navigateToHomePage)() : (0, mi.jb)((() => {
          (0, Ri.h)("inGameReplay"), ii((0, ei.b)(ui))
        }), "video_start")
      }
    }
  },
  42389: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri
    });
    const ei = [{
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

    function Ri(ii, ui, Ui) {
      const Ri = Math.abs(ii - ui),
        Wi = Date.now() - Ui;
      for (const mi of ei)
        if (ii < mi.maxDist) return Ri >= mi.hardUpdateDist || Wi > mi.timeBetweenSoftChecks && Ri >= mi.softUpdateDist;
      return !1
    }
  },
  42650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      c: () => Pi
    });
    var ei = Ui(458),
      Ri = Ui(45),
      Wi = Ui(10435);
    const mi = "replayFileKeptForReload",
      li = "replayFileKeptForReloadAt",
      Gi = "replayFileKeptForReloadTab",
      Ii = 3e5,
      vi = 5e3;
    async function Si(ii, ui) {
      const Ui = Date.now(),
        Wi = {
          at: Ui,
          bytes: ii,
          source: ui
        },
        Ii = await Promise.race([(async () => await Ri.g.setItem(li, Ui) && Ri.g.setItem(mi, Wi))(), (0, ei.I)(vi).then((() => !1))]);
      Ii || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Si = {
        at: Ui,
        OS: Ii
      };
      Ri.l.setItem(Gi, Si)
    }
    async function Pi() {
      var ii;
      const ui = Ri.l.getItem(Gi);
      null !== ui && Ri.l.removeItem(Gi);
      const Ui = Date.now(),
        ei = await Ri.g.getItem(li),
        vi = null !== ui && Ui - ui.at <= Ii,
        Si = null !== ui && ei === ui.at;
      let Pi = null;
      if (null !== ei && (Si || ("number" !== typeof ei || Ui - ei > Ii)) && (Pi = vi && Si && ui.OS ? await Ri.g.getItem(mi) : null, await Promise.all([Ri.g.removeItem(li), Ri.g.removeItem(mi)])), !vi) return null;
      if ((null === (ii = Pi) || void 0 === ii ? void 0 : ii.at) !== ui.at) throw new Error(Wi.c.replayNotKept.text);
      return {
        bytes: Pi.bytes,
        source: Pi.source
      }
    }
  },
  42643: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Wi,
      j: () => Ri
    });
    const ei = [9];

    function Ri(ii) {
      return ei.includes(ii)
    }

    function Wi(ii) {
      return null !== ii && ii >= 3 && ii < ei[0]
    }
  },
  42631: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      e: () => Wi,
      g: () => Ri
    });
    const ei = [.25, .5, 1, 2, 4, 8, 16];

    function Ri(ii, ui) {
      const Ui = ei;
      let Ri = Ui.indexOf(ii);
      return -1 === Ri && (Ri = Ui.findIndex((ui => ui >= ii)), -1 === Ri && (Ri = Ui.length - 1)), "up" === ui ? Ui[Math.min(Ri + 1, Ui.length - 1)] : Ui[Math.max(Ri - 1, 0)]
    }

    function Wi(ii) {
      return ii <= ei[0]
    }

    function mi(ii) {
      return ii >= ei[ei.length - 1]
    }
  },
  42275: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      c: () => Wi,
      e: () => Pi,
      i: () => li,
      m: () => Gi,
      p: () => Di,
      q: () => Ii
    });
    var ei = Ui(31),
      Ri = Ui(1771);
    const Wi = "clientGameKillfeedChanged";
    let mi = null;

    function li() {
      return (0, Ri.d)() ? null : mi
    }

    function Gi() {
      ei.h.dS(Wi)
    }

    function Ii(ii) {
      return mi = ii, Gi(), () => {
        mi === ii && (mi = null, Gi())
      }
    }
    const vi = "clientGameHeldItemLabelChanged";
    let Si = null;

    function Pi() {
      return (0, Ri.d)() ? null : Si
    }

    function Di(ii) {
      return Si = ii, ei.h.dS(vi), () => {
        Si === ii && (Si = null, ei.h.dS(vi))
      }
    }
  },
  42217: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi,
      k: () => Gi,
      n: () => Ii
    });
    let ei = 0;
    const Ri = new Set;

    function Wi() {
      for (const ii of [...Ri]) ii()
    }

    function mi(ii) {
      let ui = !0;
      ei++, 1 === ei && Wi();
      const Ui = () => {
        ui && (ui = !1, null === ii || void 0 === ii || ii.removeEventListener("abort", Ui), ei--, 0 === ei && Wi())
      };
      return null !== ii && void 0 !== ii && ii.aborted ? Ui() : null === ii || void 0 === ii || ii.addEventListener("abort", Ui, {
        once: !0
      }), Ui
    }

    function li(ii, ui) {
      const Ui = mi(ui);
      return ii.then(Ui, Ui), ii
    }

    function Gi() {
      return ei > 0
    }

    function Ii(ii) {
      return Ri.add(ii), () => {
        Ri.delete(ii)
      }
    }
  },
  39004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      soundManager: () => zi,
      soundVolumes: () => Xi
    });
    var ei = Ui(13801),
      Ri = Ui(8195),
      Wi = Ui(13794),
      mi = Ui(39007),
      li = Ui(39046),
      Gi = Ui(31),
      Ii = Ui(22),
      vi = Ui(39015),
      Si = Ui(39018),
      Pi = Ui(39022),
      Di = Ui(39034),
      Zi = Ui(39041);
    const Xi = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Qi {
      constructor(ii, ui) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
          src: [...(0, ei.n)(ii).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ii = this._howl.play(Wi.b);
        (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
        const ui = {
          stop: () => {
            var Ui;
            return null === (Ui = this.liveHowl()) || void 0 === Ui || Ui.stop(ii), ui
          },
          fade: (Ui, ei, Ri) => {
            var Wi;
            return null === (Wi = this.liveHowl()) || void 0 === Wi || Wi.fade(Ui, ei, Ri, ii), ui
          },
          rate: Ui => {
            var ei;
            return null === (ei = this.liveHowl()) || void 0 === ei || ei.rate(Ui, ii), ui
          },
          setRelativeVolume: Ui => {
            if (Ui > 1) throw new Error("Volume should be <= 1");
            const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
              Ri = this.liveHowl();
            return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
          }
        };
        return ui
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wi.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ii) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ii), this._howl.volume(ii)
      }
    }
    const zi = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
          for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
        }))
      }
      play(ii, ui) {
        const Ui = this.loadSound(this.stereoSounds, ii).play();
        return Ui.setRelativeVolume(ui), Ui
      }
      preload(ii) {
        const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
        if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
        for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
      }
      preloadAtIdle(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
        const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
        for (const Ri of Ui) this.idlePreloads.add(Ri);
        const ei = this.idlePreloadGeneration;
        (0, Si.b)(Ui, {
          ...ui,
          YU: () => ei !== this.idlePreloadGeneration,
          fetchFile: ii => {
            this.idlePreloads.delete(ii);
            try {
              return this.preload(ii), Promise.resolve()
            } catch (ui) {
              return Promise.reject(ui)
            }
          }
        })
      }
      loadSound(ii, ui) {
        const Ui = ii[ui];
        if (Ui) return Ui;
        const Ri = this.makeSound(ii, ui);
        for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
          var Wi;
          ii[mi] || this.makeSound(ii, mi)
        }
        return Ri
      }
      makeSound(ii, ui) {
        (0, Di.b)(ui);
        const Ui = new Qi(ui, Ii.c.get("soundVolume"));
        return ii[ui] = Ui, Ui
      }
      freeSoundsAfterGame() {
        (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
      }
    }
  },
  41656: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ti,
      h: () => ki,
      l: () => ji,
      m: () => ni
    });
    var ei = Ui(41658),
      Ri = Ui(11019),
      Wi = Ui(11119),
      mi = Ui(41663),
      li = Ui(41667),
      Gi = Ui(41671),
      Ii = Ui(11489),
      vi = Ui(11608),
      Si = Ui(41674),
      Pi = Ui(11836),
      Di = Ui(10854),
      Zi = Ui(12096),
      Xi = Ui(41681),
      Qi = Ui(41688),
      zi = Ui(12123),
      Yi = Ui(41691),
      di = Ui(41699),
      si = Ui(171);
    const Oi = {
        redTeam: Wi.f,
        blueTeam: Qi.c,
        greenTeam: di.f,
        yellowTeam: zi.i,
        cyanTeam: Gi.f,
        whiteTeam: Di.faPlus,
        pinkTeam: vi.d,
        grayTeam: Si.g,
        blackTeam: Xi.h,
        orangeTeam: Yi.h,
        lilacTeam: mi.d,
        purpleTeam: Pi.h,
        magentaTeam: li.c,
        brownTeam: ei.e,
        limeTeam: Ri.faBolt,
        lightGrayTeam: Ii.e,
        lightBlueTeam: Zi.f
      },
      ti = Object.fromEntries(Object.values(Oi).map((ii => [Ti(ii), ii])));

    function Ti(ii) {
      return `team-${ii.iconName}`
    }
    const qi = new Map;
    for (const [Vi, Hi] of Object.entries(Oi)) {
      const ii = Ti(Hi),
        ui = si.v[Vi];
      ui && qi.set(ui.toLowerCase(), {
        icon: ii,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let gi = !1;
    const ri = new Set;

    function ki(ii) {
      if (ii !== gi) {
        gi = ii;
        for (const ii of ri) ii()
      }
    }

    function ji(ii) {
      var ui;
      return "string" === typeof ii && gi && null !== (ui = qi.get(ii.toLowerCase())) && void 0 !== ui ? ui : null
    }

    function ni(ii) {
      return ri.add(ii), () => {
        ri.delete(ii)
      }
    }
  },
  42458: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Wi
    });
    var ei = Ui(41776);
    let Ri = null;

    function Wi(ii) {
      Ri = ii
    }

    function mi() {
      const ii = Ri;
      if (void 0 === (null === ii || void 0 === ii ? void 0 : ii.vx)) return null;
      if ((0, ei.g)(ii)) return !1;
      try {
        return ii.vx()
      } catch (ui) {
        return (0, ei.j)(ii, ui), !1
      }
    }
  },
  41589: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => ti,
      E: () => qi,
      e: () => Hi,
      g: () => di,
      i: () => Vi,
      m: () => gi,
      n: () => Oi,
      q: () => Ti,
      r: () => si,
      s: () => Ei,
      t: () => ri,
      x: () => ki
    });
    var ei = Ui(7442);
    const Ri = 30,
      Wi = 4,
      mi = 10,
      li = 5,
      Gi = 3;
    let Ii = 0,
      vi = [],
      Si = !1,
      Pi = !1,
      Di = null,
      Zi = !1,
      Xi = Number.NEGATIVE_INFINITY,
      Qi = [],
      zi = [],
      Yi = [];

    function di() {
      0 === Ii && (Si = !1, Pi = !1, Di = null, Zi = !1), Ii++;
      let ii = !1;
      return () => {
        ii || (ii = !0, Ii--)
      }
    }

    function si() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri,
        Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ii + vi.length === 0 && (Si = !1);
      const ei = {
        fps: ui,
        costAware: null !== (ii = Ui.costAware) && void 0 !== ii && ii
      };
      return ei.costAware && !vi.some(ji) && (zi = []), vi.push(ei), () => {
        const ii = vi.indexOf(ei);
        ii >= 0 && vi.splice(ii, 1)
      }
    }

    function Oi(ii) {
      ii && !Pi && (Pi = !0, Di = performance.now())
    }

    function ti() {
      return Di
    }

    function Ti(ii) {
      Zi = ii
    }

    function qi() {
      return Zi
    }

    function gi(ii) {
      Si = ii
    }

    function ri() {
      return Ii > 0
    }

    function ki(ii) {
      if ((0, ei.b)(ii), Ii + vi.length > 0) {
        const ui = ni() ? zi.length < Gi ? 0 : Math.min(...zi) : 0;
        if (Si || ii - Xi < function(ii, ui) {
            return Math.max(1e3 / ii, mi * ui)
          }(Math.min(Ii > 0 ? Ri : 1 / 0, ...vi.map((ii => ii.fps))), ui) - Wi) return !1
      }
      return Xi = ii, !0
    }

    function ji(ii) {
      return ii.costAware
    }

    function ni() {
      return 0 === Ii && vi.length > 0 && vi.every(ji)
    }

    function Vi() {
      const ii = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Yi.push(ii), () => (Yi = Yi.filter((ui => ui !== ii)), ii)
    }

    function Hi(ii) {
      return Qi.push(ii), () => {
        Qi = Qi.filter((ui => ui !== ii))
      }
    }

    function Ei(ii) {
      ni() && (zi.push(ii), zi.length > li && zi.shift());
      for (const ei of Yi) ei.draws++, ei.costMs += ii, ei.maxMs = Math.max(ei.maxMs, ii);
      if (0 === Qi.length) return;
      const ui = Qi;
      Qi = [];
      for (const ei of ui) try {
        ei()
      } catch (Ui) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ui)
      }
    }
  },
  42620: (ii, ui, Ui) => {
    function ei(ii) {
      return ii.includes("Leaf Bed")
    }

    function Ri(ii) {
      return / Bed(?: Head)?(?:\||$)/.test(ii) && !ei(ii)
    }

    function Wi(ii) {
      return ii.includes(" Strongbed")
    }

    function mi(ii) {
      return ei(ii) || Ri(ii) || Wi(ii)
    }
    Ui.d(ui, {
      e: () => mi,
      i: () => ei,
      l: () => Wi,
      p: () => Ri
    })
  },
  42613: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(42620),
      Ri = Ui(10003);
    let Wi = null;

    function mi() {
      if (null !== Wi) return Wi;
      const ii = [],
        ui = [],
        Ui = [],
        mi = [];
      for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
      return Wi = {
        leafBeds: ii,
        woolBeds: ui,
        strongBeds: Ui,
        beds: [...ii, ...ui, ...Ui],
        bedHeads: mi
      }, Wi
    }
    const li = {
      get leafBeds() {
        return mi().leafBeds
      },
      get woolBeds() {
        return mi().woolBeds
      },
      get strongBeds() {
        return mi().strongBeds
      },
      get beds() {
        return mi().beds
      },
      get bedHeads() {
        return mi().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14443: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22685: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24593: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24599: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24601: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24604: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24612: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);