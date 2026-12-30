export const id = 112;
export const ids = [90, 112, 282];
export const modules = {
  43144: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Vw,
      c: () => pw,
      f: () => Jw,
      j: () => Nw,
      l: () => Ew,
      p: () => fw
    });
    var sw = xw(66),
      Kw = xw(77),
      ow = xw(3450),
      vw = xw(3528),
      Ow = xw(13597),
      Ww = xw(2826),
      Sw = xw(5666),
      Cw = xw(2482),
      Hw = xw(14),
      bw = xw(486),
      mw = xw(1428),
      Dw = xw(2038),
      Yw = xw(13603),
      tw = (xw(42851), xw(2044)),
      Mw = xw(1446);
    const nw = Object.entries(ow.e),
      Vw = 3e4;

    function Iw(ww) {
      return (0, Sw.b)("profileEffect_candyCanes2026" === ww && (0, vw.h)() ? `${ww} from pictures` : ww)
    }

    function Nw(ww) {
      return {
        index: ww,
        look: Iw(nw[ww][0]),
        asTile: !1
      }
    }

    function Pw() {
      return null === Ww.gameBridge.untilState("players") ? Ww.gameBridge.latest("players") : null
    }

    function yw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pw();
      if ("all" === ww || Ww.gameBridge.latest("connectedGame").replay) return nw.map((ww => {
        let [dw] = ww;
        return dw
      }));
      if (null === dw) return [];
      const xw = new Set;
      for (const ow of dw.ids) {
        var sw, Kw;
        xw.add(null === (sw = dw.byId[ow]) || void 0 === sw || null === (Kw = sw.cosmetics) || void 0 === Kw ? void 0 : Kw.profileEffect)
      }
      return nw.flatMap((ww => {
        let [dw] = ww;
        return xw.has(dw) ? [dw] : []
      }))
    }

    function Ew(ww) {
      var dw;
      const xw = Pw(),
        sw = yw(ww, xw).filter((ww => !(0, Sw.n)(Iw(ww)))),
        Kw = null === xw ? void 0 : function(ww) {
          var dw, xw, sw;
          return null === ww.localId ? void 0 : null !== (dw = null === (xw = ww.byId[ww.localId]) || void 0 === xw || null === (sw = xw.cosmetics) || void 0 === sw ? void 0 : sw.profileEffect) && void 0 !== dw ? dw : void 0
        }(xw),
        ow = null !== (dw = sw.find((ww => ww === Kw))) && void 0 !== dw ? dw : sw[0];
      return void 0 === ow ? void 0 : nw.findIndex((ww => {
        let [dw] = ww;
        return dw === ow
      }))
    }

    function fw() {
      for (const [ww, [dw]] of nw.entries()) {
        const xw = (0, Sw.b)(dw),
          sw = (0, Sw.n)(xw) || (0, Sw.n)((0, Sw.h)(dw)),
          Kw = Nw(ww);
        if (Kw.look === xw ? !sw : !(0, Sw.n)(Kw.look)) return Kw;
        if (!sw) return {
          index: ww,
          look: xw,
          asTile: !0
        }
      }
    }

    function Jw() {
      const [ww, dw] = (0, sw.useState)(null), xw = (0, sw.useRef)((() => {})), Kw = (0, Ow.k)("chat effect", (ww => {
        const sw = "all" === (0, Cw.l)("chatWarm") ? "all" : "present",
          Kw = (0, Ow.i)(Object.values(vw.c), Vw, {
            lowPriority: !0
          });
        let ow = "drew",
          Ww = null,
          Dw = !1,
          tw = !1,
          Mw = !1,
          Iw = !1,
          Pw = !1;
        const Jw = () => {
            var ww;
            if (Iw) return;
            Iw = !0;
            const dw = Pw ? ow : 0 === yw(sw).length ? "found no effect worn" : "drew in the join's waits";
            (0, Yw.C)("chat effect", dw, performance.now() - (null !== (ww = Ww) && void 0 !== ww ? ww : performance.now()))
          },
          pw = () => {
            Mw = !1, Jw()
          },
          Tw = () => {
            const ww = Ew(sw);
            if (void 0 !== ww) return {
              line: Nw(ww),
              why: "worn"
            };
            const dw = function() {
              const ww = (0, mw.G)(Hw.c.get("menuStack"));
              return ww === bw.r.CUSTOMISATION || ww === bw.r.COSMETIC_SHOP || ww === bw.r.SEASON_PASS
            }() ? fw() : void 0;
            return void 0 === dw ? void 0 : {
              line: dw,
              why: "menu"
            }
          },
          Uw = () => {
            void 0 !== Tw() ? (Mw = !0, ww.whenIdle((xw => {
              const sw = Tw();
              if (void 0 === sw) return xw(), void pw();
              const {
                line: Kw,
                why: ow
              } = sw;
              "menu" === ow && Jw();
              const vw = nw[Kw.index][0],
                Ow = performance.now();
              dw(Kw);
              const Ww = (0, Sw.q)(Kw.look);
              ww.afterFrames((() => {
                dw(null), Ww(), xw(), Pw = !0, Iw && (0, Yw.d)(vw, performance.now() - Ow, ow), Uw()
              }))
            }))) : pw()
          };
        xw.current = () => {
          !tw || Mw || ww.over() || ww.paused() || Uw()
        }, ww.whenShown((() => {
          Mw = !1, tw = !1, dw(null), Ww ??= performance.now(), Kw.then((dw => {
            ww.over() || ww.paused() || tw || (Dw || (Dw = !0, ow = "decoded" === dw ? "drew" : "drew, its pictures timed out", (0, Yw.h)(sw, yw("present"))), tw = !0, xw.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, sw.useEffect)((() => Ww.gameBridge.subscribe("players", (() => {
        xw.current()
      }))), []), (0, Dw.h)("appManagerUpdated|menuStack", (() => {
        xw.current()
      })), Kw && null !== ww ? (0, Mw.jsx)(pw, {
        ...ww
      }) : null
    }

    function pw(ww) {
      let {
        index: dw,
        asTile: xw
      } = ww;
      const sw = nw[dw];
      if (void 0 === sw) return null;
      const [, ow] = sw;
      return (0, Kw.createPortal)((0, Mw.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Mw.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Mw.jsx)(ow, {
            className: xw ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, Mw.jsx)("div", {
            className: "TextFromServer",
            children: (0, Mw.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, tw.d)())
    }
  },
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  42802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      f: () => fw,
      i: () => Jw,
      j: () => yw,
      n: () => Ew
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(5716),
      Ow = xw(486),
      Ww = xw(4993),
      Sw = xw(7048),
      Cw = xw(17),
      Hw = xw(2849),
      bw = xw(30),
      mw = xw(2877),
      Dw = xw(14),
      Yw = xw(2802),
      tw = xw(1963),
      Mw = xw(13624),
      nw = xw(2821),
      Vw = xw(1567),
      Iw = xw(42807),
      Nw = xw(1446);
    const Pw = 7e3;

    function yw() {
      const {
        loadingOverlayVisible: ww,
        menuStack: dw
      } = (0, Dw.o)(["loadingOverlayVisible", "menuStack"]), xw = (0, Sw.f)();
      return ww || dw.length > 0 || xw
    }

    function Ew(ww, dw, xw) {
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw;
      const ow = (0, sw.useRef)({
        card: ww,
        ms: 0
      });
      (0, sw.useEffect)((() => {
        if (dw || null === ww) return;
        ow.current.card !== ww && (ow.current = {
          card: ww,
          ms: 0
        });
        const xw = ow.current,
          sw = performance.now(),
          vw = setTimeout((() => {
            Kw.current()
          }), Pw - xw.ms);
        return () => {
          clearTimeout(vw), xw.ms += performance.now() - sw
        }
      }), [dw, ww])
    }
    const fw = (0, sw.memo)((function() {
      const {
        isTouchScreen: ww
      } = (0, Dw.o)(["isTouchScreen"]), dw = (0, tw.w)();
      (0, vw.d)();
      const xw = (0, Ww.l)("showBasicMovementControls"),
        [Kw, Sw] = (0, sw.useState)("movement"),
        Hw = "movement" === Kw,
        mw = dw && !1 !== xw;
      (0, sw.useEffect)((() => {
        "padActions" !== Kw || mw || Sw("done")
      }), [Kw, mw]);
      const Yw = yw();
      Ew("done" === Kw ? null : Kw, Yw, (() => {
        Sw("movement" === Kw && (0, tw.i)() ? "padActions" : "done")
      }));
      const Mw = bw.k.getItem(Ow.rc) > 2,
        nw = (!ww || dw) && Hw && !1 !== xw,
        Vw = "padActions" === Kw && mw,
        Pw = (0, sw.useRef)(null);
      (0, Iw.g)(!Mw && !Yw && nw, Pw), (0, Iw.g)(!Mw && !Yw && Vw);
      const fw = !Mw && nw;
      return (0, sw.useEffect)((() => {
        fw && !Yw && Cw.m.Mb("controlsTutorialShown", "movement")
      }), [fw, Yw]), Mw ? (0, Nw.jsx)(Uw, {
        showingMovementControls: !1
      }) : (0, Nw.jsxs)(Nw.Fragment, {
        children: [nw ? (0, Nw.jsxs)("div", {
          ref: Pw,
          className: ow()("ControlsTutorialDiv", {
            Covered: Yw
          }),
          children: [(0, Nw.jsx)(Jw, {}), (0, Nw.jsx)(Tw, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Nw.jsx)(Tw, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Vw && (0, Nw.jsx)(pw, {
          covered: Yw
        }), (0, Nw.jsx)(Uw, {
          showingMovementControls: "done" !== Kw
        })]
      })
    }));

    function Jw() {
      const ww = (0, tw.w)();
      return (0, Nw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Nw.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ww && (0, Nw.jsx)(Yw.e, {
          noaAction: "forward"
        }), !ww && (0, Nw.jsxs)(Nw.Fragment, {
          children: [(0, Nw.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Nw.jsx)(Yw.e, {
              noaAction: "forward"
            })
          }), (0, Nw.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Nw.jsx)(Yw.e, {
              noaAction: "left"
            }), (0, Nw.jsx)(Yw.e, {
              noaAction: "backward"
            }), (0, Nw.jsx)(Yw.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function pw(ww) {
      let {
        covered: dw
      } = ww;
      const {
        t: xw
      } = (0, Vw.I)(), sw = (0, Ww.l)("useInventory");
      return (0, Nw.jsxs)("div", {
        className: ow()("ControlsTutorialDiv", {
          Covered: dw
        }),
        children: [(0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== sw && (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Tw(ww) {
      let {
        header: dw,
        noaAction: xw
      } = ww;
      return (0, Nw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Nw.jsx)("div", {
          className: "KeyHeader",
          children: dw
        }), (0, Nw.jsx)(Yw.e, {
          noaAction: xw
        })]
      })
    }

    function Uw(ww) {
      let {
        showingMovementControls: dw
      } = ww;
      const {
        isTouchScreen: xw
      } = (0, Dw.o)(["isTouchScreen"]), Kw = (0, tw.w)(), ow = (0, nw.e)("OpenShop"), [vw, Ow] = (0, sw.useState)(!1), Sw = `SeenShopControls|${(0,mw.j)("connectedGame",(ww=>ww.gameNameWithVariation))}`, Yw = () => (!(0, tw.i)() || null !== (0, Mw.d)("OpenShop")) && !bw.k.getItem(Sw) && Hw.c.get("shopInfo") && !dw, Vw = () => (Ow(!0), bw.k.setItem(Sw, !0), (0, tw.i)() || Cw.m.Mb("showShopTouchTutorial"), setTimeout((() => {
        Ow(!1)
      }), 7e3));
      (0, sw.useEffect)((() => {
        let ww;
        const dw = Cw.m.subscribe("showShopTutorial", (() => {
          Yw() && (ww = Vw())
        }));
        return () => {
          clearTimeout(ww), Cw.m.unsubscribe(dw)
        }
      }), [dw]);
      const Iw = (0, sw.useRef)();
      return (0, Ww.j)("currencyAmounts", (ww => {
        if (Yw()) {
          let xw = !1;
          const sw = Hw.c.get("shopInfo");
          for (const Kw in sw) {
            for (const ow in sw[Kw].items) {
              var dw;
              const vw = sw[Kw].items[ow];
              if (void 0 !== vw.currency && ww[vw.currency] && vw.cost <= ww[vw.currency].amount && (null === (dw = vw.hidden) || void 0 === dw || !dw)) {
                xw = !0;
                break
              }
            }
            if (xw) break
          }
          xw && (Iw.current = Vw())
        }
      })), (0, sw.useEffect)((() => () => {
        clearTimeout(Iw.current)
      }), [dw]), !vw || Kw && !ow ? null : (0, Nw.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: xw && !Kw ? null : (0, Nw.jsx)(Tw, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42789: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => RM
    });
    xw(42785);
    var sw = xw(2703),
      Kw = xw(2073),
      ow = xw(66),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(42795),
      Sw = xw(2038),
      Cw = xw(2797),
      Hw = xw(1446);

    function bw() {
      const ww = 2e3,
        [dw, xw] = (0, ow.useState)(null),
        [sw, Kw] = (0, ow.useState)(null),
        vw = (0, ow.useRef)(null);
      (0, Sw.h)("showBottomMessage", (dw => {
        let {
          message: xw,
          timeoutLength: sw = ww,
          type: ow,
          raised: Ow
        } = dw;
        Kw({
          message: xw,
          type: ow,
          raised: Ow
        }), clearTimeout(vw.current), vw.current = setTimeout((() => {
          Kw(null)
        }), sw)
      })), (0, Sw.h)("hideBottomMessage", (ww => {
        Kw((dw => (null === dw || void 0 === dw ? void 0 : dw.message) === ww ? null : dw))
      })), (0, Sw.h)("showPermanentBottomMessage", (ww => {
        xw(ww)
      })), (0, ow.useEffect)((() => ((0, Ww.b)((() => {
        xw(null)
      })), () => {
        clearTimeout(vw.current)
      })), []);
      const bw = sw || dw;
      return bw ? (0, Hw.jsx)("div", {
        className: Ow()("BottomScreenMessage", bw.type, {
          Raised: bw.raised
        }),
        children: (0, Hw.jsx)(Cw.c, {
          text: bw.message
        })
      }) : null
    }
    var mw = xw(17),
      Dw = xw(2826),
      Yw = xw(2125),
      tw = xw(4998);

    function Mw() {
      let ww;
      const dw = () => {
          clearTimeout(ww), ww = setTimeout((() => {
            Dw.gameBridge.latest("connectedGame").replay || (mw.m.Mb("kickedForAfk"), Dw.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Yw.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        xw = () => {
          clearTimeout(ww)
        };
      return window.addEventListener("focus", xw), window.addEventListener("blur", dw), () => {
        window.removeEventListener("blur", dw), window.removeEventListener("focus", xw), clearTimeout(ww)
      }
    }
    var nw = xw(42802),
      Vw = xw(14),
      Iw = xw(4993),
      Nw = xw(30),
      Pw = xw(1567);
    const yw = "SeenSurvivalTouchArm";

    function Ew() {
      return (0, Hw.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Hw.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const fw = (0, ow.memo)((function() {
      const {
        t: ww
      } = (0, Pw.I)(), dw = (0, nw.j)(), [xw, sw] = (0, ow.useState)((() => !Nw.k.getItem(yw))), Kw = (0, ow.useRef)(0);
      if ((0, ow.useEffect)((() => {
          if (!xw || dw) return;
          Nw.k.setItem(yw, !0);
          const ww = performance.now(),
            ow = setTimeout((() => {
              sw(!1)
            }), 9e3 - Kw.current);
          return () => {
            clearTimeout(ow), Kw.current += performance.now() - ww
          }
        }), [xw, dw]), !xw) return null;
      const vw = [
        ["Stick", ww("controls:touchCardMove")],
        ["Swipe", ww("controls:touchCardLook")],
        ["Hold", ww("controls:touchCardBreak")],
        ["Jump", ww("controls:touchCardJump")]
      ];
      return (0, Hw.jsx)("div", {
        className: Ow()("TouchControlsCard", {
          Covered: dw
        }),
        children: vw.map((ww => {
          let [dw, xw] = ww;
          return (0, Hw.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Hw.jsxs)("div", {
              className: Ow()("TouchCardPicture", dw),
              children: [(0, Hw.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Hw.jsx)(Ew, {})]
            }), (0, Hw.jsx)("div", {
              children: xw
            })]
          }, dw)
        }))
      })
    }));
    var Jw = xw(5716),
      pw = xw(2579),
      Tw = xw(4836);

    function Uw() {
      var ww;
      const dw = null === (ww = document.querySelector(".JoystickZone")) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return dw && dw.width > 0 ? dw : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const iw = (0, ow.memo)((function() {
        const {
          t: ww
        } = (0, Pw.I)(), dw = (0, nw.j)();
        (0, Jw.d)();
        const [xw, sw] = (0, ow.useState)((() => Nw.k.getItem(yw) ? null : "move")), Kw = (0, ow.useRef)({
          step: xw,
          covered: dw
        });
        Kw.current = {
          step: xw,
          covered: dw
        };
        const vw = null !== xw;
        (0, ow.useEffect)((() => {
          if (vw) return (0, Tw.f)()
        }), [vw]), (0, ow.useEffect)((() => {
          if (!vw) return;
          const ww = new Map,
            dw = new Map,
            xw = xw => {
              if (Kw.current.covered) return;
              const ow = Uw();
              for (const Sw of Array.from(xw.changedTouches)) {
                const xw = (vw = ow, Ow = Sw.clientX, Ww = Sw.clientY, Ow >= vw.left && Ow <= vw.right && Ww >= vw.top && Ww <= vw.bottom);
                dw.set(Sw.identifier, {
                  x: Sw.clientX,
                  onStick: xw
                }), "break" !== Kw.current.step || xw || ww.set(Sw.identifier, setTimeout((() => {
                  sw("done")
                }), 700))
              }
              var vw, Ow, Ww
            },
            ow = ww => {
              for (const xw of Array.from(ww.changedTouches)) {
                const ww = dw.get(xw.identifier);
                void 0 === ww || Kw.current.covered || ("move" === Kw.current.step && ww.onStick ? sw("look") : "look" === Kw.current.step && !ww.onStick && Math.abs(xw.clientX - ww.x) > 30 && sw("break"))
              }
            },
            Ow = xw => {
              for (const sw of Array.from(xw.changedTouches)) clearTimeout(ww.get(sw.identifier)), ww.delete(sw.identifier), dw.delete(sw.identifier)
            };
          return document.addEventListener("touchstart", xw, {
            passive: !0
          }), document.addEventListener("touchmove", ow, {
            passive: !0
          }), document.addEventListener("touchend", Ow, {
            passive: !0
          }), document.addEventListener("touchcancel", Ow, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", xw), document.removeEventListener("touchmove", ow), document.removeEventListener("touchend", Ow), document.removeEventListener("touchcancel", Ow);
            for (const dw of ww.values()) clearTimeout(dw)
          }
        }), [vw]), (0, ow.useEffect)((() => {
          vw && !dw && Nw.k.setItem(yw, !0)
        }), [vw, dw]);
        const [, Ww] = (0, ow.useState)(0);
        if ((0, ow.useEffect)((() => {
            if ("move" !== xw) return;
            const ww = setInterval((() => {
              Ww((ww => ww + 1))
            }), 500);
            return () => {
              clearInterval(ww)
            }
          }), [xw]), (0, ow.useEffect)((() => {
            if ("done" !== xw) return;
            const ww = setTimeout((() => {
              sw(null)
            }), 2500);
            return () => {
              clearTimeout(ww)
            }
          }), [xw]), null === xw) return null;
        const Sw = {
            move: ww("controls:touchCoachMove"),
            look: ww("controls:touchCoachLook"),
            break: ww("controls:touchCoachBreak"),
            done: ww("controls:touchCoachDone")
          } [xw],
          Cw = "move" === xw ? function() {
            var ww;
            const dw = null === (ww = document.querySelector(".JoystickBase")) || void 0 === ww ? void 0 : ww.getBoundingClientRect(),
              xw = dw && dw.width > 0 ? dw : Uw();
            return {
              left: xw.right + 4 * (0, pw.getRemInPx)(),
              top: xw.top + xw.height / 2
            }
          }() : null;
        return (0, Hw.jsxs)("div", {
          className: Ow()("TouchControlsCoach", `Step-${xw}`, {
            Covered: dw
          }),
          children: ["done" !== xw && (0, Hw.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Cw ? {
              left: Cw.left,
              top: Cw.top
            } : void 0,
            children: ["move" !== xw && (0, Hw.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Hw.jsx)(Ew, {})]
          }), (0, Hw.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== xw && (0, Hw.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(xw) + 1, "/3"
              ]
            }), Sw]
          })]
        })
      })),
      aw = (0, ow.memo)((function() {
        const ww = (0, Iw.l)("survivalOnboarding"),
          {
            isTouchScreen: dw
          } = (0, Vw.o)(["isTouchScreen"]);
        return ww ? (0, Hw.jsxs)(Hw.Fragment, {
          children: [dw && "coach" === ww.touch && (0, Hw.jsx)(iw, {}), dw && "card" === ww.touch && (0, Hw.jsx)(fw, {})]
        }) : null
      }));
    var Aw = xw(2991);

    function jw(ww) {
      let {
        goals: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        steps: sw,
        current: Kw
      } = dw, ow = sw.filter((ww => ww.done)).length, vw = sw[Kw];
      return (0, Hw.jsxs)("div", {
        className: Ow()("StarterGoalsCard", {
          AllDone: void 0 === vw
        }),
        children: [(0, Hw.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Hw.jsx)("span", {
            children: xw("classicGame:starterGoalsTitle")
          }), (0, Hw.jsxs)("span", {
            children: [ow, "/", sw.length]
          })]
        }), vw && (0, Hw.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Hw.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Hw.jsx)(Aw.e, {
              itemName: vw.icon,
              amount: 0
            })
          }), (0, Hw.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Hw.jsx)("div", {
              children: xw(vw.textKey)
            }), (0, Hw.jsx)("div", {
              className: "StarterGoalsHint",
              children: xw(vw.hintKey)
            })]
          })]
        }, vw.textKey)]
      })
    }
    var hw = xw(1943);
    const qw = (0, ow.memo)((function() {
      return (0, Jw.d)(), (0, Hw.jsx)(uw, {})
    }));
    class uw extends ow.Component {
      constructor(ww) {
        super(ww), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = mw.m.subscribe("TopRightHelper", (ww => {
          this.showQueue.push(ww), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        mw.m.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(ww, dw) {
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
        let ww, dw, xw, sw, Kw, ow = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, ww = "slideIn") : "slideOut" === this.state.currState ? ww = "slideOut" : null === this.currMessage && (ow = !1), this.currMessage) {
          const ow = this.currMessage.color || "rgb(102, 102, 102)";
          dw = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === ww ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, xw = {
            backgroundColor: ow
          }, sw = {
            animation: "2s " + ("slideOut" === ww ? "CloseNotification" : "ExpandNotification")
          }, Kw = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === ww ? "textDisappear" : "textAppear")
          }
        }
        return ow ? (0, Hw.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...dw
          },
          children: [(0, Hw.jsx)("div", {
            className: "LeftSide",
            style: xw,
            children: (0, Hw.jsx)(hw.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Hw.jsx)("div", {
            className: "RightSide",
            style: sw,
            children: (0, Hw.jsx)("div", {
              className: "HelperText",
              style: Kw,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var rw = xw(4781),
      lw = xw(10946),
      kw = xw(3077),
      Qw = xw(13638),
      Rw = xw(7048),
      zw = xw(161),
      ew = xw(486),
      Gw = xw(2999),
      Fw = xw(2877);
    const Zw = -2;
    var Xw = xw(39879),
      Bw = xw(1963);
    const Lw = (ww, dw) => (null === ww || void 0 === ww ? void 0 : ww.idx) === dw ? ww.amount : null,
      gw = (ww, dw) => {
        let xw = ww,
          sw = !1;
        for (const Kw of dw) null !== Kw && (sw = !0, xw > 0 && (xw -= Kw));
        return {
          displayedAmt: xw,
          shown: !sw || xw > 0
        }
      };
    const wd = ww => {
      let {
        idx: dw
      } = ww;
      return (0, Bw.w)() ? null : (0, Hw.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: dw < 9 ? dw + 1 : 0
      })
    };

    function dd(ww) {
      let {
        idx: dw,
        draggedInfo: xw,
        specialItemInfo: sw,
        craftFlyHoldbackInfo: Kw,
        ...ow
      } = ww;
      const vw = dw === Zw ? sw : null;
      return (0, Hw.jsx)(xd, {
        idx: dw,
        draggedHeld: Lw(xw, dw),
        specialHeld: Lw(sw, dw),
        craftHeld: Lw(Kw, dw),
        specialName: null === vw || void 0 === vw ? void 0 : vw.name,
        specialAmount: null === vw || void 0 === vw ? void 0 : vw.amount,
        specialAttributes: null === vw || void 0 === vw ? void 0 : vw.attributes,
        ...ow
      })
    }
    const xd = (0, ow.memo)((function(ww) {
      var dw, xw, sw;
      let {
        idx: Kw,
        setHovered: ow,
        pointerDown: vw,
        pointerUp: Ww,
        draggedHeld: Sw,
        specialHeld: Cw,
        craftHeld: bw,
        specialName: mw,
        specialAmount: Yw,
        specialAttributes: tw,
        defaultIconB64: Mw = null,
        variation: nw,
        isSelected: Vw = !1,
        hotbarHighlighted: Iw = !1,
        hoverDisabled: Nw = !1,
        showNumber: Pw = !1,
        showNewDot: yw = !1
      } = ww;
      const Ew = (0, Fw.j)("inventory", (ww => Kw === Zw ? null : (0, Xw.l)(ww, Kw)));
      let fw, Jw, pw, Tw;
      if (Kw === Zw) void 0 !== mw && (fw = mw, pw = Yw, Tw = tw);
      else if (Ew) {
        var Uw;
        fw = Ew.name, Jw = Ew.icon, pw = null !== (Uw = Ew.amount) && void 0 !== Uw ? Uw : 0, Tw = Ew.attributes
      }
      const iw = null === (dw = Tw) || void 0 === dw || null === (xw = dw.customAttributes) || void 0 === xw ? void 0 : xw.enchantmentTier,
        aw = (0, Gw.h)(Tw),
        {
          displayedAmt: jw,
          shown: hw
        } = gw(pw, [Sw, Cw, bw]),
        qw = fw && hw,
        uw = void 0 !== nw && function(ww, dw) {
          const {
            enchantable: xw,
            salvageable: sw
          } = Dw.gameBridge.latest("stationItems");
          return "Enchanting Table" === ww ? !0 === xw[dw] : "Salvaging Table" === ww && !0 === sw[dw]
        }(nw, fw);
      return (0, Hw.jsxs)("div", {
        className: Ow()("InvenItem", {
          Highlighted: qw && uw,
          Selected: Vw,
          HotbarHighlighted: Iw,
          HoverDisabled: Nw
        }),
        onPointerEnter: () => {
          null === ow || void 0 === ow || ow(!0)
        },
        onPointerLeave: () => {
          null === ow || void 0 === ow || ow(!1)
        },
        onPointerDown: vw,
        onPointerUp: Ww,
        "data-inven-idx": Kw,
        children: [qw && (0, Hw.jsx)(Aw.e, {
          itemName: null !== (sw = Jw) && void 0 !== sw ? sw : fw,
          amount: jw,
          enchantmentTier: iw,
          bar: aw
        }), qw && yw && (0, Hw.jsx)("div", {
          className: "InvenItemNewDot"
        }), Pw && (0, Hw.jsx)(wd, {
          idx: Kw
        }), Mw && !qw && (0, Hw.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${Mw})`
          }
        })]
      })
    }));
    var sd = xw(13439),
      Kd = xw(42810);

    function od(ww) {
      var dw, xw, sw, Kw;
      let {
        slotIdx: vw
      } = ww;
      const Ww = (0, Fw.j)("hotbar", (ww => {
          var dw;
          return null !== (dw = ww.items[vw]) && void 0 !== dw ? dw : null
        })),
        bw = (0, Fw.j)("hotbar", (ww => ww.ammo)),
        mw = (0, Iw.f)("maxAuraLevel"),
        Dw = (0, Rw.f)(),
        Yw = (0, rw.e)(),
        tw = (0, ow.useMemo)((() => {
          if (Ww) {
            var ww, dw, xw, sw;
            const Ow = Ww.displayName,
              Sw = [],
              Cw = Array.isArray(Ow) ? Ow : [Ow],
              Hw = {
                fontStyle: null !== (ww = Ww.attributes.customAttributes) && void 0 !== ww && ww.author ? "italic" : "normal"
              };
            for (const ww of Cw) ww.str ? Sw.push(ww) : Sw.push({
              str: ww,
              style: Hw
            });
            if (null !== (dw = Ww.attributes.customAttributes) && void 0 !== dw && dw.enchantments) {
              Sw.push(" ");
              const ww = Object.entries(Ww.attributes.customAttributes.enchantments).sort(((ww, dw) => dw[1] - ww[1])),
                dw = Ww.attributes.customAttributes.enchantmentData;
              for (const [xw, sw] of ww) {
                var Kw, ow;
                const ww = null !== (Kw = null === dw || void 0 === dw || null === (ow = dw[xw]) || void 0 === ow ? void 0 : ow.icon) && void 0 !== Kw ? Kw : `${xw} Enchantment`;
                var vw;
                if (sw < 4)
                  for (let dw = 0; dw < sw; dw++) Sw.push({
                    icon: ww,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Sw.push({
                  icon: ww,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Sw.push(null !== (vw = (0, zw.D)(sw)) && void 0 !== vw ? vw : sw.toString())
              }
            }
            return {
              displayName: Sw,
              enchantmentTier: null !== (xw = null === (sw = Ww.attributes.customAttributes) || void 0 === sw ? void 0 : sw.enchantmentTier) && void 0 !== xw ? xw : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Ww || void 0 === Ww ? void 0 : Ww.name, vw, null === Ww || void 0 === Ww ? void 0 : Ww.instance, null === Ww || void 0 === Ww ? void 0 : Ww.displayName]),
        {
          displayName: Mw,
          enchantmentTier: nw
        } = tw,
        [Vw, Nw] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        var ww;
        if (void 0 !== (null === Ww || void 0 === Ww || null === (ww = Ww.attributes.customAttributes) || void 0 === ww ? void 0 : ww.shotsLeft)) return;
        const dw = setTimeout((() => {
          Nw(tw)
        }), 2e3);
        return () => {
          clearTimeout(dw)
        }
      }), [tw]);
      const Pw = null === Ww || void 0 === Ww || null === (dw = Ww.attributes.customAttributes) || void 0 === dw ? void 0 : dw.shotsLeft,
        yw = void 0 === Pw ? null : (0, Hw.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Pw}|${Ww.requiresAmmo?`${bw}x${Ww.clipSize}`:Ww.clipSize}`
        }),
        Ew = (0, sd.j)();
      (0, Sw.h)(Kd.g, Yw);
      const fw = Ww && null !== (xw = null === (sw = (0, Kd.l)()) || void 0 === sw ? void 0 : sw(Ww)) && void 0 !== xw ? xw : null;
      return (0, Hw.jsx)(Hw.Fragment, {
        children: tw === Vw || !Ww || Ew.showing || Dw ? null : (0, Hw.jsxs)("div", {
          className: Ow()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === mw,
            Enchanted: null !== nw
          }),
          style: {
            "--enchantmentColour": null !== (Kw = zw.fb[nw]) && void 0 !== Kw ? Kw : zw.fb.None,
            "--duration": nw ? (0, zw.eb)(nw) + "s" : void 0
          },
          children: [fw, null === fw && nw && (0, Hw.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Hw.jsx)(Cw.c, {
              text: Mw
            }), yw]
          }), null === fw && (0, Hw.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Hw.jsx)(Cw.c, {
              text: Mw
            }), yw]
          })]
        })
      })
    }
    let vd = 0;

    function Od() {
      return vd += 1, vd
    }

    function Wd(ww, dw) {
      let xw = 0;
      for (const sw of ww) "ingredient" !== sw.kind && sw.ZW === dw && (xw += sw.amount);
      return xw > 0 ? {
        idx: dw,
        amount: xw
      } : null
    }

    function Sd(ww) {
      var dw, xw;
      let {
        anim: sw,
        onComplete: Kw
      } = ww;
      const vw = null !== (dw = sw.delayMs) && void 0 !== dw ? dw : 0,
        Ww = null !== (xw = sw.durationMs) && void 0 !== xw ? xw : 350,
        [Sw, Cw] = (0, ow.useState)(sw.from),
        [bw, mw] = (0, ow.useState)(0 === vw),
        [Dw, Yw] = (0, ow.useState)(!1),
        tw = (0, ow.useRef)(!1);
      return (0, ow.useEffect)((() => {
        let ww, dw;
        const xw = () => {
            tw.current = !0, mw(!0), ww = requestAnimationFrame((() => {
              dw = requestAnimationFrame((() => {
                Cw({
                  x: sw.to.x,
                  y: sw.to.y
                }), Yw(!0)
              }))
            }))
          },
          ow = tw.current ? 0 : vw;
        let Ow;
        ow > 0 ? Ow = setTimeout(xw, ow) : xw();
        const Sw = setTimeout((() => {
          Kw(sw.id)
        }), ow + Ww + 50);
        return () => {
          clearTimeout(Ow), cancelAnimationFrame(ww), cancelAnimationFrame(dw), clearTimeout(Sw)
        }
      }), [sw.id, sw.to.x, sw.to.y, Kw, vw, Ww]), (0, Hw.jsx)("div", {
        className: Ow()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === sw.kind,
          Waiting: !bw,
          Arrived: Dw
        }),
        style: {
          left: Sw.x,
          top: Sw.y,
          "--fly-duration": `${Ww}ms`
        },
        children: (0, Hw.jsx)(Aw.e, {
          itemName: sw.itemName,
          amount: sw.amount
        })
      })
    }
    var Cd = xw(1417),
      Hd = xw(1428),
      bd = xw(476),
      md = xw(8379),
      Dd = xw(8376),
      Yd = xw(5132),
      td = xw(6990),
      cd = xw(8344),
      Md = xw(8313),
      nd = xw(8369);
    var Vd = xw(8325),
      Id = xw(1470);
    const Nd = "--touch-hotbar-moved-keys-reach";

    function Pd(ww) {
      var dw, xw, sw;
      const Kw = ww.documentElement,
        ow = Kw.classList,
        vw = null === (dw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === dw ? void 0 : dw.closest(".BottomMiddleElements"),
        Ow = ww.querySelector(".EntireInventoryWrapper"),
        Ww = null === Ow || void 0 === Ow ? void 0 : Ow.querySelector(".Inventory");
      if (!ow.contains("TouchHotbar") || !ow.contains("TouchHotbarKeysAbove") || !cd.e.some((ww => ow.contains(ww))) || null === vw || void 0 === vw || !vw.classList.contains("TouchInventoryOpen") || !Ow || !Ww || !1 !== (null === (xw = ww.defaultView) || void 0 === xw || null === (sw = xw.matchMedia) || void 0 === sw ? void 0 : sw.call(xw, Id.c).matches)) return void Kw.style.removeProperty(Nd);
      const Sw = Kw.style.getPropertyValue(Nd);
      Kw.style.setProperty(Nd, "0px");
      const Cw = Ww.getBoundingClientRect();
      if (0 === Cw.width) return void("" === Sw ? Kw.style.removeProperty(Nd) : Kw.style.setProperty(Nd, Sw));
      const Hw = Array.from(vw.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        bw = Hw.filter((ww => ww.hasAttribute("data-pressing"))).map((ww => {
          const dw = ww.style.transform;
          return ww.style.transform = "none", {
            key: ww,
            own: dw
          }
        })),
        mw = Hw.map(Vd.f).filter((ww => null !== ww));
      for (const {
          key: Dw,
          own: Yw
        }
        of bw) Dw.style.transform = Yw;
      Kw.style.setProperty(Nd, `${function(ww,dw,xw){const sw=ww.filter((ww=>ww.left<dw.right+cd.b&&ww.right>dw.left-cd.b));if(0===sw.length)return 0;const Kw=Math.min(...sw.map((ww=>ww.top)));return Math.max(0,Math.ceil(xw-Kw))}(mw,Cw,Ow.getBoundingClientRect().bottom)}px`)
    }
    var yd = xw(1658),
      Ed = xw(2443),
      fd = xw(39927),
      Jd = xw(39898),
      pd = xw(5027);
    const Td = new Set(["inventory", "ironChestPasskeyInput"]);
    var Ud = xw(7196),
      Ad = xw(3104);
    const jd = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      hd = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let qd = null;

    function ud() {
      var ww, dw;
      return null !== (ww = null === (dw = qd) || void 0 === dw ? void 0 : dw.state) && void 0 !== ww ? ww : null
    }

    function rd(ww) {
      const dw = function(ww) {
          return hd.flatMap((dw => {
            if ("draggedInfo" !== dw && "specialItemInfo" !== dw) return [ww[dw]];
            const xw = ww[dw];
            return [xw, ...jd.map((ww => null === xw || void 0 === xw ? void 0 : xw[ww]))]
          }))
        }(ww),
        xw = null === qd || (sw = qd.key, Kw = dw, !sw.every(((ww, dw) => Object.is(ww, Kw[dw]))));
      var sw, Kw;
      qd = {
        state: ww,
        key: dw
      }, xw && mw.m.Mb("inventoryDraggedItemUpdated", ww)
    }

    function ld() {
      qd = null
    }
    const kd = (0, ow.memo)((function() {
        const [ww, dw] = (0, ow.useState)(0), xw = (0, Iw.l)("useFullInventory"), sw = (0, Iw.f)("highlightedHotbarSlots"), {
          isTouchScreen: Kw,
          deathScreenShown: vw
        } = (0, Vw.o)(["isTouchScreen", "deathScreenShown"]), Ww = (0, Cd.p)(), Cw = null !== Ww && "inventory" !== Ww, bw = (0, Ad.e)(), mw = function(ww, dw, xw) {
          return ww && !dw && !xw
        }(vw, bw, (0, Ud.k)()), Yw = (0, Dd.i)(), tw = Kw && "above" === Yw;
        (0, md.d)(Kw, Yw, xw);
        const [Mw, nw] = (0, lw.c)("changedHotbarUsingNumkeys", !0), Nw = (0, Fw.j)("hotbar", (ww => ww.selectedSlot)), Pw = null !== Nw && void 0 !== Nw ? Nw : ww, yw = (0, Rw.j)(), Ew = (0, rw.e)(), fw = (0, ow.useRef)(ud()), Jw = (0, Sw.j)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Sw.h)("inventoryDraggedItemUpdated", (ww => {
          fw.current = ww, Ew()
        })), (0, ow.useEffect)((() => {
          const ww = ud();
          ww !== fw.current && (fw.current = ww, Ew())
        }), [Ew]), (0, Fw.e)("hotbarScrolled", (ww => {
          null === Nw && Tw(ww)
        })), (0, Fw.e)("hotbarSlotRequested", (ww => {
          pw(ww), nw(!1)
        })), (0, Fw.e)("numberKeyPressed", (() => {
          nw(!1)
        })), (0, Fw.e)("hotbarDropRequested", (ww => {
          if (yw) return;
          const dw = Dw.gameBridge.latest("hotbar").items[Pw];
          if (dw) {
            var xw;
            const sw = ww && null !== (xw = dw.amount) && void 0 !== xw ? xw : 1;
            Dw.gameBridge.send("removeInventoryItem", {
              slot: Pw,
              amount: sw,
              drop: !0
            })
          }
        }));
        const pw = ww => {
            Dw.gameBridge.send("selectHotbarSlot", ww), dw(ww)
          },
          Tw = ww => {
            yw || pw((Pw + ww + bd.m) % bd.m)
          };
        let Uw, iw = null,
          aw = null,
          Aw = ww => ww => {},
          jw = ww => dw => {
            yw || pw(ww)
          },
          hw = ww => ww => {},
          qw = [];
        if (bw) {
          var uw;
          const ww = fw.current;
          if (null === ww || void 0 === ww || !ww.setHovered) return (0, Hw.jsx)("div", {
            className: Ow()("HotBarContainer", {
              Touch: Kw,
              KeysAbove: tw
            }),
            children: (0, Hw.jsx)("div", {
              className: "HotBar"
            })
          });
          iw = ww.draggedInfo, aw = ww.specialItemInfo, Aw = ww.setHovered, jw = ww.pointerDown, hw = ww.pointerUp, Uw = ww.variation, qw = null !== (uw = ww.craftFlyAnims) && void 0 !== uw ? uw : []
        }
        return (0, Hw.jsxs)("div", {
          className: Ow()("HotBarContainer", {
            Touch: Kw,
            PopupOpen: Kw && Cw,
            KeysAbove: tw
          }),
          children: [(0, Hw.jsxs)("div", {
            className: Ow()("HotBar", {
              HoverDisabled: Jw
            }),
            children: [Kw && (0, Hw.jsx)(Qd, {
              useFullInventory: xw,
              inventoryOpen: bw,
              bagHidden: mw
            }), !Kw && (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Hw.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Hw.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((ww, dw) => (0, Hw.jsx)(dd, {
                idx: dw,
                draggedInfo: iw,
                specialItemInfo: aw,
                craftFlyHoldbackInfo: Wd(qw, dw),
                setHovered: Aw(dw),
                pointerDown: jw(dw),
                pointerUp: hw(dw),
                variation: Uw,
                isSelected: dw === Pw,
                hotbarHighlighted: !0 === (null === sw || void 0 === sw ? void 0 : sw.includes(dw)),
                hoverDisabled: Jw,
                showNumber: Mw && !Kw
              }, dw)))
            }), !Kw && (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Hw.jsxs)("div", {
                className: Ow()("HotBarBagStack", {
                  NoBag: !xw
                }),
                children: [(0, Hw.jsx)(Rd, {
                  holdingItem: null !== iw
                }), (0, Hw.jsx)("div", {
                  className: Ow()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !xw || mw
                  }),
                  onPointerDown: Gd,
                  children: (0, Hw.jsx)(Fd, {})
                })]
              })]
            })]
          }), (0, Hw.jsx)(od, {
            slotIdx: Pw
          })]
        })
      })),
      Qd = (0, ow.memo)((function(ww) {
        let {
          useFullInventory: dw,
          inventoryOpen: xw,
          bagHidden: sw
        } = ww;
        const Kw = (0, Iw.f)("maxAuraLevel"),
          vw = (0, ow.useRef)(null),
          Ww = (0, Rw.g)(),
          Sw = (0, Qw.b)() && !Ww;
        return (0, md.g)(vw, Sw, xw),
          function(ww, dw, xw) {
            (0, ow.useLayoutEffect)((() => {
              var dw;
              const sw = null === (dw = ww.current) || void 0 === dw ? void 0 : dw.closest(".BottomMiddleElements");
              if (!sw || xw) return;
              const Kw = document.querySelector(nd.g),
                ow = document.querySelector(nd.d),
                vw = new ResizeObserver((() => {
                  Dw(!1)
                }));
              let Ow = "";
              const Ww = new MutationObserver((ww => {
                  const dw = (0, nd.k)(ww[0].target);
                  dw !== Ow && (Ow = dw, Dw(!1))
                })),
                Sw = new MutationObserver((() => {
                  Dw(!1)
                })),
                Cw = () => {
                  vw.disconnect(), Ww.disconnect(), Sw.disconnect();
                  const ww = document.querySelector(nd.f);
                  ww && Sw.observe(ww, {
                    childList: !0
                  });
                  const dw = document.querySelector(".JoystickZone"),
                    xw = null === dw || void 0 === dw ? void 0 : dw.querySelector(".Joystick");
                  xw && (Ow = (0, nd.k)(xw), Ww.observe(xw, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Kw of [dw, document.querySelector(".BottomRightElements"), sw, sw.querySelector(".HotBarGameItemsContainer"), ...(0, cd.w)(sw), ...sw.querySelectorAll(cd.d), ...document.querySelectorAll(nd.h), ww]) Kw && vw.observe(Kw)
                };
              let Hw = null,
                bw = !1;
              const Dw = ww => {
                  bw ||= ww, Hw ??= requestAnimationFrame((() => {
                    Hw = null, bw && (bw = !1, Cw()), (0, Md.f)(document)
                  }))
                },
                Yw = new MutationObserver((() => {
                  Dw(!0)
                }));
              Yw.observe(sw, {
                childList: !0
              });
              for (const ww of (0, cd.z)(sw)) Yw.observe(ww, {
                childList: !0,
                subtree: !0
              });
              Yw.observe(Kw, {
                childList: !0,
                subtree: !0
              }), Yw.observe(ow, {
                childList: !0
              }), (0, Md.f)(document), Cw();
              const tw = () => {
                  Dw(!0)
                },
                Mw = [(0, mw.q)(Yd.d, tw), (0, mw.q)(td.b, tw)],
                nw = new MutationObserver((() => {
                  Dw(!1)
                }));
              return ww.current && nw.observe(ww.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                nw.disconnect(), null !== Hw && cancelAnimationFrame(Hw), vw.disconnect(), Ww.disconnect(), Sw.disconnect(), Yw.disconnect();
                for (const ww of Mw) ww()
              }
            }), [ww, dw, xw])
          }(vw, Sw, xw),
          function(ww, dw) {
            (0, ow.useLayoutEffect)((() => {
              if (!dw || !ww.current) return;
              const xw = new ResizeObserver((() => {
                Ow()
              }));
              let sw = null;
              const Kw = () => {
                const ww = document.querySelector(".EntireInventoryWrapper .Inventory");
                return ww && ww !== sw && (sw = ww, xw.observe(ww)), null !== ww
              };
              let ow = null,
                vw = 0;
              const Ow = () => {
                ow ??= requestAnimationFrame((() => {
                  ow = null;
                  const ww = Kw();
                  Pd(document), !ww && ++vw < 60 && Ow()
                }))
              };
              Kw(), Pd(document), Ow(), xw.observe(ww.current), window.addEventListener("resize", Ow);
              const Ww = [(0, mw.q)(Yd.d, Ow), (0, mw.q)(td.b, Ow)];
              return () => {
                xw.disconnect(), window.removeEventListener("resize", Ow);
                for (const ww of Ww) ww();
                null !== ow && cancelAnimationFrame(ow), document.documentElement.style.removeProperty(Nd)
              }
            }), [ww, dw])
          }(vw, xw), (0, Hw.jsxs)("div", {
            ref: vw,
            className: Ow()("TouchInventoryKeys", {
              NoAuraBar: 0 === Kw,
              InventoryOpen: xw
            }),
            children: [(0, Hw.jsx)(Rd, {
              touchKey: !0
            }), (0, Hw.jsx)("div", {
              className: Ow()("TouchInventoryKey BagKey", {
                Hidden: !dw,
                HiddenByDeathScreen: sw
              }),
              ...yd.e,
              children: (0, Hw.jsx)(Fd, {
                touchKey: !0
              })
            })]
          })
      })),
      Rd = (0, ow.memo)((function(ww) {
        var dw, xw;
        let {
          touchKey: sw = !1,
          holdingItem: Kw = !1
        } = ww;
        const ow = (0, Qw.b)(),
          vw = (0, Rw.g)(),
          Ww = (0, fd.d)(),
          Sw = sw && null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.opens) && void 0 !== dw ? dw : null;
        return (0, Hw.jsx)("div", {
          className: sw ? Ow()("TouchInventoryKey ShopKey", {
            Hidden: !ow || vw,
            ShopKeyGlow: null !== Sw
          }) : Ow()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !ow
          }),
          ...sw ? yd.e : {},
          children: (0, Hw.jsx)(kw.e, {
            icon: (0, zw.Sb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: Kw ? "off" : "on",
            onClick: () => {
              Kw || (null !== Sw ? mw.m.Mb(Jd.l, Sw) : ow && Cd.f.openPage(ew.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.goldDot) && void 0 !== xw ? xw : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function zd(ww) {
      let {
        player: dw
      } = ww;
      return dw.some((ww => null !== ww && zw.wc.includes(ww.name)))
    }

    function ed(ww) {
      ww.creative || Nw.k.getItem("LogInInventoryRedDotTutorialComplete") || (zd(ww) ? (mw.m.Mb("RedDotOpenInventoryIcon", !0), mw.m.Mb("TouchTutorialOpenInventoryIcon", !0)) : (mw.m.Mb("RedDotOpenInventoryIcon", !1), mw.m.Mb("TouchTutorialOpenInventoryIcon", !1)))
    }

    function Gd() {
      (0, Ed.t)(), Cd.f.toggleDialog("inventory")
    }
    const Fd = (0, ow.memo)((function(ww) {
      let {
        touchKey: dw = !1
      } = ww;
      return (0, ow.useEffect)((() => {
        (0, Rw.b)() || ed(Dw.gameBridge.latest("inventory"))
      }), []), (0, Fw.e)("inventory", (ww => {
        (0, Rw.b)() || ed(ww)
      })), (0, Sw.h)("appManagerUpdated|menuStack", (ww => {
        "inventory" === (0, Hd.C)(ww) && !(0, Rw.b)() && zd(Dw.gameBridge.latest("inventory")) && (Nw.k.setItem("LogInInventoryRedDotTutorialComplete", !0), mw.m.Mb("RedDotOpenInventoryIcon", !1), mw.m.Mb("TouchTutorialOpenInventoryIcon", !1))
      })), dw ? (0, Hw.jsx)(kw.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Cd.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Hw.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: Gd,
        children: (0, Hw.jsx)(kw.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: ww => {
            Gd(), ww.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Zd = xw(6440),
      Xd = xw(1985);
    const Bd = (0, Xd.k)((ww => ww.PadSneakChip));

    function Ld(ww) {
      const [dw, xw, sw] = function(ww) {
        const dw = parseInt(ww.substring(1), 16),
          xw = (dw >> 16) / 255,
          sw = (dw >> 8 & 255) / 255,
          Kw = (255 & dw) / 255,
          ow = Math.max(xw, sw, Kw),
          vw = Math.min(xw, sw, Kw),
          Ow = (ow + vw) / 2,
          Ww = ow - vw;
        if (0 === Ww) return [0, 0, Ow];
        const Sw = Ww / (1 - Math.abs(2 * Ow - 1));
        let Cw;
        Cw = ow === xw ? (sw - Kw) / Ww % 6 : ow === sw ? (Kw - xw) / Ww + 2 : (xw - sw) / Ww + 4;
        return [(60 * Cw + 360) % 360, Sw, Ow]
      }(ww), Kw = 0 === xw ? 0 : Math.min(.6, xw + .03), ow = sw > .5 ? -1 : 1, vw = gd(sw + .09 * ow);
      return {
        panel: ww,
        slot: wx(dw, Kw, vw),
        slotSelected: wx(dw, Kw, gd(vw + .2 * ow)),
        slotUnavailable: wx(dw, Kw, gd(sw + -.1 * ow))
      }
    }

    function gd(ww) {
      return Math.min(1, Math.max(0, ww))
    }

    function wx(ww, dw, xw) {
      const sw = (1 - Math.abs(2 * xw - 1)) * dw,
        Kw = sw * (1 - Math.abs(ww / 60 % 2 - 1)),
        ow = xw - sw / 2;
      let vw;
      return vw = ww < 60 ? [sw, Kw, 0] : ww < 120 ? [Kw, sw, 0] : ww < 180 ? [0, sw, Kw] : ww < 240 ? [0, Kw, sw] : ww < 300 ? [Kw, 0, sw] : [sw, 0, Kw], "#" + vw.map((ww => function(ww) {
        return Math.round(255 * ww).toString(16).padStart(2, "0")
      }(ww + ow))).join("")
    }
    var dx = xw(5004),
      xx = xw(39828),
      sx = xw(39837);

    function Kx() {
      (0, ow.useEffect)((() => function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          xw = null,
          sw = -1 / 0,
          Kw = null;
        const ow = () => {
          Kw = null;
          const ow = (0, xx.g)((0, sx.b)());
          ow !== xw && (xw = ow, sw = dw(), ww(ow))
        };
        ow();
        const vw = (0, sx.i)((() => {
          null === Kw && (Kw = setTimeout(ow, Math.max(0, sw + 500 - dw())))
        }));
        return () => {
          vw(), null !== Kw && (clearTimeout(Kw), Kw = null)
        }
      }((ww => {
        Dw.gameBridge.send("setServerCookie", {
          key: dx.b,
          value: ww
        })
      }))), [])
    }
    var ox = xw(42815),
      vx = xw.n(ox),
      Ox = xw(7617),
      Wx = xw(106),
      Sx = xw(836),
      Cx = xw(2303),
      Hx = xw(2465),
      bx = xw(2813),
      mx = xw(3088),
      Dx = xw(3911),
      Yx = xw(42819),
      tx = xw(4786),
      cx = xw(2071);

    function Mx(ww, dw) {
      for (let xw = 0; xw < ww.length; xw++)
        if (ww[xw].identifier === dw) return ww[xw];
      return null
    }

    function nx(ww, dw) {
      return null !== Mx(ww, dw)
    }
    var Vx = xw(7543),
      Ix = xw(1666);
    const Nx = ["touchstart", "touchend", "touchcancel"];
    const Px = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ww => {
          this.touchesDown = ww.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const ww of Nx) window.addEventListener(ww, this.countTouches, {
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
          x: ww,
          y: dw,
          viewportTop: xw,
          viewportLeft: sw
        } = this.saved, Kw = window.visualViewport;
        if (window.scrollX === ww && window.scrollY === dw && Kw.offsetTop === xw && Kw.offsetLeft === sw || window.scrollTo(ww, dw), this.settled) {
          this.saved = null, this.settled = !1;
          for (const ww of Nx) window.removeEventListener(ww, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    Vx.d.onRelease((() => {
      Px.keyboardSettled()
    }));
    var yx = xw(13539),
      Ex = xw(13536),
      fx = xw(1189);

    function Jx() {
      const {
        t: ww
      } = (0, Pw.I)(), [dw, xw] = (0, ow.useState)(!1), [sw, Kw] = (0, ow.useState)(0), [vw, Ww] = (0, ow.useState)(null), Sw = (0, ow.useRef)(null), Cw = (0, ow.useRef)(null), bw = (0, yx.k)(), mw = (0, yx.g)();
      (0, ow.useEffect)((() => {
        if (!dw) return;
        const ww = ww => {
          var dw;
          ww.target instanceof Node && null !== (dw = Sw.current) && void 0 !== dw && dw.contains(ww.target) || xw(!1)
        };
        return document.addEventListener("pointerdown", ww, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", ww, {
            capture: !0
          })
        }
      }), [dw]), (0, ow.useEffect)((() => {
        const ww = sw - performance.now();
        if (!dw || ww <= 0) return;
        const xw = setTimeout((() => {
          Kw(0)
        }), ww);
        return () => {
          clearTimeout(xw)
        }
      }), [dw, sw]), (0, ow.useLayoutEffect)((() => {
        var ww;
        const xw = Cw.current,
          sw = Sw.current;
        if (!dw || !xw || !sw) return void Ww(null);
        const Kw = () => {
          const ww = sw.getBoundingClientRect(),
            dw = window.innerWidth - 8 - ww.left;
          xw.style.maxWidth = `${dw>=256?dw:window.innerWidth-16}px`;
          const Kw = Math.max(8, Math.min(ww.left, window.innerWidth - 8 - xw.offsetWidth));
          Ww({
            above: ww.bottom + xw.offsetHeight + 8 > window.innerHeight && ww.top > window.innerHeight - ww.bottom,
            shiftPx: Kw - ww.left
          })
        };
        Kw();
        const ow = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Kw);
        null === ow || void 0 === ow || ow.observe(null !== (ww = sw.closest(".Chat")) && void 0 !== ww ? ww : sw);
        const vw = (0, fx.m)(Kw);
        return () => {
          null === ow || void 0 === ow || ow.disconnect(), vw()
        }
      }), [dw]);
      const Dw = sw > performance.now();
      return (0, Hw.jsxs)("div", {
        ref: Sw,
        className: "QuickChat",
        children: [(0, Hw.jsx)("button", {
          type: "button",
          className: Ow()("QuickChatIconWrapper SmallTextLight", {
            Open: dw
          }),
          "aria-label": ww("touchKeys:quickChat"),
          "aria-expanded": dw,
          ...(0, cx.f)((() => {
            xw(!dw), Kw(Ex.j.nextClaimMs())
          }), "pointerup"),
          children: (0, Hw.jsx)(hw.b, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), dw && (0, Hw.jsx)("div", {
          ref: Cw,
          className: Ow()("QuickChatMenu", {
            Above: null === vw || void 0 === vw ? void 0 : vw.above
          }),
          style: {
            left: (null === vw || void 0 === vw ? void 0 : vw.shiftPx) || void 0
          },
          role: "menu",
          children: bw.map(((ww, dw) => (0, Hw.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Ow()("QuickChatPhrase SmallTextLight", {
              Waiting: Dw
            }),
            "data-replay-mask-text": void 0 !== mw[Ex.g[dw]] || void 0,
            "aria-disabled": Dw,
            ...(0, cx.f)((() => {
              var dw;
              Ex.j.claim(performance.now()) ? (xw(!1), null === (dw = (0, Hx.e)()) || void 0 === dw || dw.sendLine(ww)) : Kw(Ex.j.nextClaimMs())
            }), "pointerup"),
            children: (0, Hw.jsx)("span", {
              className: "QuickChatPhraseText",
              children: ww
            })
          }, Ex.g[dw])))
        })]
      })
    }
    var px = xw(42846),
      Tx = xw(3528),
      Ux = xw(4982),
      ix = xw(40096),
      ax = xw(4784);
    const Ax = "data-at-scroll-origin";
    class jx {
      constructor(ww, dw) {
        this.list = ww, this.held = dw, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.mV = ww => {
          let dw = !1;
          for (const {
              target: xw,
              contentRect: sw
            }
            of ww) xw === this.list ? (dw ||= 0 === this.width, this.width = sw.width) : (dw ||= sw.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = sw.width);
          dw && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, ww.toggleAttribute(Ax, !0)
      }
      scroll() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(ww, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: ww
        } = this.list;
        this.atNewest = ww > -1, this.list.toggleAttribute(Ax, 0 === ww)
      }
      slide(ww, dw) {
        this.held() || (ww && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !dw : this.atNewest || (this.sliding = !0, this.slidingOn = dw, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(ww) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(ww, !0)
      }
    }
    var hx = xw(40087);
    const qx = xw(42853),
      ux = ["enter", "t", "/"];

    function rx() {
      var ww, dw;
      (0, mx.c)();
      const xw = null !== (ww = null === (dw = (0, Xd.g)()) || void 0 === dw ? void 0 : dw.getBoundButton("keyboardChannel")) && void 0 !== ww ? ww : null;
      return xw ? (0, Hw.jsx)(bx.d, {
        className: "ChatInputChannelGlyph",
        glyph: xw
      }) : null
    }

    function lx() {
      const {
        t: ww
      } = (0, Pw.I)(), {
        isTouchScreen: dw,
        isChatFoldedByPostMatch: xw,
        isUiHiddenByPostMatch: sw,
        isUiHiddenByCamera: Kw
      } = (0, Vw.o)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), vw = (0, hx.b)("experimentalNewHud"), Ww = vw && dw && !sw && !xw, bw = (0, Ad.e)(), mw = dw && bw, Yw = (0, Bw.w)(), [Mw, nw] = (0, ow.useState)(!1), Iw = (0, ow.useRef)(Mw), Nw = (0, ow.useRef)(Mw), yw = ww => {
        Nw.current = ww, nw(ww)
      }, Ew = (0, ow.useRef)(null), fw = (0, ax.b)(Ew), {
        messages: Jw,
        reportedPlayers: Tw,
        channel: Uw
      } = (0, Dx.n)(), iw = (0, ow.useRef)(0), aw = (0, ow.useRef)(""), Aw = (0, ow.useRef)(null);
      var jw;
      jw = Aw, (0, ow.useEffect)((() => {
        if (!(0, Wx.isIOS)()) return;
        const ww = jw.current;
        let dw = null;
        const xw = xw => {
            const sw = xw.changedTouches[0];
            dw = "none" === getComputedStyle(ww).pointerEvents ? {
              id: sw.identifier,
              y: sw.clientY
            } : null
          },
          sw = xw => {
            const sw = dw,
              Kw = sw && Mx(xw.changedTouches, sw.id);
            Kw && (xw.preventDefault(), ww.scrollBy({
              top: sw.y - Kw.clientY,
              behavior: "instant"
            }), sw.y = Kw.clientY)
          };
        return ww.addEventListener("touchstart", xw, {
          passive: !0
        }), ww.addEventListener("touchmove", sw, {
          passive: !1
        }), () => {
          ww.removeEventListener("touchstart", xw), ww.removeEventListener("touchmove", sw)
        }
      }), [jw]);
      const [qw, uw] = (0, ow.useState)(!1), [rw, lw] = (0, ow.useState)(!1), kw = (0, ow.useRef)(qw), Qw = (0, ow.useRef)(null), Rw = (0, ow.useRef)(!1), ew = (0, ow.useRef)(null), Gw = (0, ow.useRef)(null), Fw = (0, ow.useRef)(null), Zw = (0, ow.useRef)(null), Xw = (0, ow.useRef)(xd);
      Xw.current = xd;
      const Lw = (0, tw.j)();

      function gw() {
        yw(!0), Zw.current.style.display = "flex", (0, Wx.isIOS)() && Fw.current.focus()
      }

      function wd() {
        Iw.current = !1, yw(!1), Fw.current.blur()
      }

      function dd(ww) {
        kw.current = ww, uw(ww)
      }

      function xd() {
        const ww = Fw.current.value;
        Fw.current.value = "", sd(ww)
      }

      function sd(ww) {
        (0, Dx.j)(ww), (0, px.l)(), iw.current = 0, dd(!1)
      }

      function Kd(ww, dw) {
        0 === iw.current && (aw.current = Fw.current.value);
        const xw = (0, Dx.f)(iw.current + ww, dw);
        iw.current = xw.stepsBack, Fw.current.value = 0 === xw.stepsBack ? aw.current : xw.text, setTimeout((() => {
          Fw.current && Fw.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function od() {
        var ww;
        let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (ww = ew.current) || void 0 === ww || ww.scroll(dw)
      }
      return (0, Ox.c)(!0, Mw, "ChatComponent", !0), (0, ix.c)("ChatOpen", Mw), (0, ow.useEffect)((() => ((0, px.u)(Mw), () => {
          (0, px.u)(!1)
        })), [Mw]), (0, Tx.n)(), (0, Sw.h)("appManagerUpdated|menuStack", (() => {
          (0, Cx.s)() && yw(!1)
        })), (0, ow.useEffect)((() => {
          Fw.current.addEventListener("blur", (ww => {
            if (null === Fw.current) return;
            Array.from(document.querySelectorAll(":hover")).some((ww => ww.classList.contains("ChatInputChannel") || ww.classList.contains("ChatMsgSelectWrapper"))) || ((0, Wx.isMobile)() && Iw.current && "" !== Fw.current.value && Xw.current(), yw(!1))
          }));
          const ww = ww => {
            Ew.current.contains(ww.target) || (0, Hx.m)(ww.target) || yw(!1)
          };
          document.addEventListener("touchstart", ww, {
            capture: !0
          });
          const dw = ww => {
            (0, tx.m)(ww.target) && (Iw.current = !1, yw(!1))
          };
          document.addEventListener("mousedown", dw, {
            capture: !0
          });
          const xw = () => {
              clearTimeout(Qw.current), dd(!0)
            },
            sw = () => {
              clearTimeout(Qw.current), Qw.current = setTimeout((() => {
                dd(!1), od()
              }), 4e3)
            },
            Kw = ww => {
              ww.preventDefault()
            },
            ow = () => {
              (0, Wx.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", Kw, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", Kw, {
                capture: !0
              })), document.pointerLockElement ? (Nw.current && yw(!1), lw(!0), Rw.current = !1, kw.current && dd(!1), od()) : lw(!1)
            },
            vw = new jx(Aw.current, (() => kw.current));
          ew.current = vw, Aw.current.addEventListener("scroll", vw.onScroll, {
            passive: !0
          }), Aw.current.addEventListener("scrollend", vw.onScrollEnd, {
            passive: !0
          }), Aw.current.addEventListener("pointermove", (ww => {
            "touch" === ww.pointerType || Rw.current || document.pointerLockElement || (Rw.current = !0, clearTimeout(Qw.current))
          })), Aw.current.addEventListener("pointerleave", (ww => {
            "touch" !== ww.pointerType && (Rw.current = !1, kw.current && sw())
          })), Aw.current.addEventListener("pointerdown", (ww => {
            "touch" === ww.pointerType || document.pointerLockElement || (Rw.current = !0, xw())
          })), Aw.current.addEventListener("wheel", (ww => {
            document.pointerLockElement || ww.deltaY >= 0 && Math.abs(Aw.current.scrollTop) < 1 || (xw(), Rw.current || (Qw.current = setTimeout((() => {
              dd(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), Aw.current.addEventListener("touchstart", xw), Aw.current.addEventListener("touchend", sw), Aw.current.addEventListener("touchcancel", sw), document.addEventListener("pointerlockchange", ow);
          const Ow = ww => {
            if (Lw.shown && (Iw.current || ! function(ww) {
                if ((0, pw.isTypingInInput)()) return !0;
                const dw = document.activeElement;
                return (dw instanceof HTMLButtonElement || "button" === (null === dw || void 0 === dw ? void 0 : dw.getAttribute("role"))) && ["Enter", " "].includes(ww.key)
              }(ww)) && !(0, Ux.k)(Cd.f.stack()) && !Dw.gameBridge.latest("connectedGame").replay)
              if (Iw.current || !(0, Cx.s)()) {
                if (Iw.current) {
                  if ("ArrowUp" === ww.code || "ArrowDown" === ww.code) return Kd("ArrowUp" === ww.code ? 1 : -1, !1), void ww.stopPropagation();
                  if ("Tab" === ww.code) return Dx.c.selectNextChannel(), ww.stopPropagation(), void ww.preventDefault();
                  if (ww.ctrlKey && kx.includes(qx[ww.keyCode])) return ww.preventDefault(), void ww.stopPropagation()
                }
                if ([...ux, "esc"].includes(vx()(ww)))
                  if ("esc" !== vx()(ww)) {
                    if (!Iw.current || "/" !== vx()(ww)) {
                      if ("t" === vx()(ww)) {
                        if (Iw.current) return void ww.stopPropagation();
                        ww.preventDefault()
                      }
                      Iw.current && "" !== Fw.current.value && Xw.current(), ww.repeat || (Iw.current || "/" === vx()(ww) && (Fw.current.value = "/", ww.preventDefault()), yw(!Iw.current))
                    }
                  } else Iw.current && (yw(!1), ww.stopPropagation());
                else Iw.current && ww.stopPropagation()
              } else ux.includes(vx()(ww)) && !(0, Cx.B)() && (ww.preventDefault(), ww.stopPropagation(), (0, Cx.f)(ww))
          };
          document.addEventListener("keydown", Ow, {
            capture: !0
          });
          const Ww = Aw.current;
          let Sw = !1;
          const Cw = new ResizeObserver((() => {
              Sw && (Sw = !1, od(!0))
            })),
            Hw = () => {
              Sw = !0, Cw.unobserve(Ww), Cw.observe(Ww)
            };
          Gw.current = Hw;
          const bw = new ResizeObserver(vw.mV);
          bw.observe(Ww), bw.observe(Ew.current.parentElement);
          const mw = new MutationObserver(Hw);
          return mw.observe(Ww, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", Ow, {
              capture: !0
            }), document.removeEventListener("touchstart", ww, {
              capture: !0
            }), document.removeEventListener("mousedown", dw, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", ow), document.removeEventListener("wheel", Kw, {
              capture: !0
            }), Gw.current = null, vw.dispose(), ew.current = null, mw.disconnect(), Cw.disconnect(), bw.disconnect(), clearTimeout(Qw.current)
          }
        }), []), (0, Hx.t)(Fw, {
          open: () => {
            yw(!0)
          },
          close: () => {
            wd()
          },
          submit: () => {
            "" !== Fw.current.value && xd(), wd()
          },
          stepHistory: () => {
            Kd(1, !0)
          },
          sendLine: ww => {
            sd(ww), wd()
          },
          selectNextChannel: () => {
            Dx.c.selectNextChannel()
          }
        }), (0, ow.useEffect)((() => ((0, px.x)(gw), () => {
          (0, px.x)(null)
        })), []), (0, ow.useEffect)((() => {
          var ww;
          (Iw.current = Mw, Fw.current) && (Mw ? (iw.current = 0, Fw.current.focus()) : (Fw.current.blur(), null === (ww = Gw.current) || void 0 === ww || ww.call(Gw)))
        }), [Mw]),
        function(ww, dw) {
          (0, ow.useLayoutEffect)((() => {
            if (!dw) return;
            Vx.d.hold(), Px.keyboardUp();
            const xw = ww.current.closest(".InGameHeaderAndChat"),
              sw = (0, Ix.b)((ww => {
                let {
                  top: dw,
                  height: sw
                } = ww;
                xw.style.setProperty("--keyboard-top", `${dw+sw}px`)
              }));
            return () => {
              sw(), xw.style.removeProperty("--keyboard-top"), Vx.d.release(), Px.keyboardDown()
            }
          }), [ww, dw])
        }(Ew, Mw && dw), (0, Hw.jsx)(Hw.Fragment, {
          children: (0, Hw.jsxs)("div", {
            ref: Ew,
            className: Ow()("Chat", {
              Chatting: Mw,
              OverTouchInventory: mw && !Mw,
              ClosedOverPostMatch: sw && !Mw,
              MinTouchText: vw && dw
            }),
            "data-camera-keeper": Mw && (Kw || fw) ? "" : void 0,
            children: [(0, Hw.jsx)("div", {
              ref: Aw,
              className: Ow()("ChatMessages", {
                HideScrollbar: !qw && !Mw,
                NoScrolling: !(0, Wx.isMobile)() && rw,
                LinesLimited: vw && dw && !Mw
              }),
              children: (0, Hw.jsx)(Yx.b, {
                messages: Jw,
                reportedPlayers: Tw,
                linesLimited: vw && dw
              })
            }), (dw || xw) && !Ww && !Mw && !mw && (0, Hw.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Hw.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": ww("general:chat"),
                ...(0, cx.f)(gw, "pointerup"),
                children: (0, Hw.jsx)(hw.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), dw && !vw && (0, Hw.jsx)(Jx, {})]
            }), (0, Hw.jsxs)("div", {
              ref: Zw,
              className: "ChatInputWrapper",
              style: {
                display: "" + (Mw ? "flex" : "none")
              },
              children: [Uw && (0, Hw.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: Uw.elementBgColor
                },
                onClick: ww => {
                  Dx.c.selectNextChannel(), Fw.current.focus()
                },
                children: (0, Hw.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Hw.jsx)(Cw.c, {
                    text: Uw.elementContent
                  })
                })
              }), Uw && Yw && (0, Hw.jsx)(rx, {}), (0, Hw.jsx)("input", {
                className: "ChatInput",
                maxLength: zw.zc,
                ref: Fw,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": ww("general:chat"),
                placeholder: Uw ? `${Uw.channelName} Chat${"touchOnly"===(0,Sx.d)()||Yw?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const kx = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Qx = xw(4964),
      Rx = xw(4968),
      zx = xw(42862),
      ex = xw(8301);
    const Gx = "AtFloatingSpot",
      Fx = "--floating-stick-size";

    function Zx(ww, dw, xw, sw) {
      ww.style.display = "";
      const Kw = ww.offsetWidth,
        ow = ww.offsetHeight,
        vw = Math.min(Math.max((dw.left + dw.right) / 2 - Kw / 2, 8), window.innerWidth - 8 - Kw);
      let Ow = dw.top - xw - ow;
      const Ww = [...sw].sort(((ww, dw) => dw.top - ww.top));
      for (const Sw of Ww) vw < Sw.right && vw + Kw > Sw.left && Ow < Sw.bottom && Ow + ow > Sw.top && (Ow = Sw.top - 8 - ow);
      return Ow < 8 ? (ww.style.display = "none", null) : (ww.style.transform = `translate(${vw-dw.left}px, ${Ow-dw.top}px)`, {
        left: vw,
        top: Ow,
        right: vw + Kw,
        bottom: Ow + ow
      })
    }

    function Xx(ww) {
      const dw = [];
      for (const xw of document.querySelectorAll(ww)) {
        const ww = xw.getBoundingClientRect();
        ww.width > 0 && "visible" === getComputedStyle(xw).visibility && dw.push(ww)
      }
      return dw
    }

    function Bx(ww, dw) {
      return ww.clientX >= dw.left - 8 && ww.clientX <= dw.right + 8 && ww.clientY >= dw.top - 8 && ww.clientY <= dw.bottom + 8
    }
    var Lx = xw(13685);
    const gx = 1e3;
    class ws {
      constructor(ww) {
        this.deps = ww, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(ww) {
        ww && "armed" === this.phase ? this.setPhase("ready") : ww || "ready" !== this.phase || this.setPhase("armed")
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
      hold(ww, dw) {
        this.suspended || (this.offered ? dw || this.setPhase("idle") : ww && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), gx)) : ww || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(ww) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const dw = this.phase;
        this.phase = ww, this.deps.onPhase(ww, dw)
      }
    }
    const ds = 25 * Math.PI / 180,
      xs = 45 * Math.PI / 180;
    class ss extends ws {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(ww, dw, xw) {
        this.speed = xw;
        const sw = Math.hypot(ww, dw),
          Kw = sw > 0 ? Math.acos(Math.min(1, -dw / sw)) : Math.PI;
        this.hold(sw >= .8 && Kw <= ds, sw >= .5 && Kw <= xs)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var Ks = xw(5060);

    function os(ww) {
      return ww.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const vs = (0, ow.forwardRef)((function(ww, dw) {
      let {
        className: xw
      } = ww;
      const sw = "round" === (0, Ks.wb)().hudShape;
      return (0, Hw.jsx)("svg", {
        className: xw,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Hw.jsx)("rect", {
          ref: dw,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: sw ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Os = xw(1688);

    function Ws(ww, dw) {
      const xw = (0, ow.useRef)(dw);
      xw.current = dw;
      const sw = (0, ow.useRef)(ww);
      sw.current = ww, (0, ow.useEffect)((() => {
        if (!ww) return;
        const dw = ww => {
            xw.current(ww)
          },
          sw = () => {
            "hidden" === document.visibilityState && dw({
              cause: "hidden"
            })
          },
          Kw = () => {
            dw({
              cause: "blur"
            })
          };
        let ow = window.innerWidth;
        const vw = () => {
            const ww = window.innerWidth !== ow;
            ow = window.innerWidth, dw({
              cause: "resize",
              widthChanged: ww
            })
          },
          Ow = (0, Os.u)((ww => {
            let {
              keepsMovement: xw
            } = ww;
            dw({
              cause: "unlock",
              keepsMovement: xw
            })
          }));
        return document.addEventListener("visibilitychange", sw), window.addEventListener("blur", Kw), window.addEventListener("resize", vw), () => {
          Ow(), document.removeEventListener("visibilitychange", sw), window.removeEventListener("blur", Kw), window.removeEventListener("resize", vw)
        }
      }), [ww]), (0, Fw.e)("localPlayerAliveSet", (() => {
        sw.current && xw.current({
          cause: "aliveSet"
        })
      }))
    }

    function Ss(ww, dw) {
      const xw = (0, ow.useRef)(null),
        sw = (0, ow.useRef)(dw);
      return sw.current = dw, (0, ow.useEffect)((() => {
        if (!ww) return;
        const {
          create: dw,
          elementRef: Kw,
          ringRef: ow,
          classPrefix: vw
        } = sw.current, Ow = {
          charging: `${vw}Charging`,
          armed: `${vw}Armed`,
          ready: `${vw}Ready`,
          locked: `${vw}Locked`
        };
        let Ww = null;
        const Sw = dw({
          onPhase: (ww, dw) => {
            const xw = Kw.current;
            if (null !== xw) {
              for (const [dw, sw] of Object.entries(Ow)) xw.classList.toggle(sw, dw === ww);
              if ("charging" === ww) Ww = os(ow.current);
              else if ("idle" === ww) {
                var vw;
                null === (vw = Ww) || void 0 === vw || vw.cancel(), Ww = null
              }
              var Sw, Cw;
              if ("armed" === ww && "charging" === dw && sw.current.onArmed(), "ready" === ww && Lx.h.play("lockReady"), "locked" === ww) Lx.h.play("lockLocked"), null === (Sw = (Cw = sw.current).onLocked) || void 0 === Sw || Sw.call(Cw);
              "locked" === dw && sw.current.onUnlocked()
            }
          }
        });
        return xw.current = Sw, () => {
          Sw.cancel(), xw.current = null
        }
      }), [ww]), Ws(ww, (ww => {
        const dw = xw.current;
        if (null === dw) return;
        const {
          keptBehindMovementPanels: Kw,
          resizeEnds: ow
        } = sw.current;
        "unlock" === ww.cause && ww.keepsMovement && Kw || "resize" === ww.cause && !(ow && ww.widthChanged) ? dw.suspendArming() : dw.suspend()
      })), xw
    }
    const Cs = "data-joystick-tap";

    function Hs(ww) {
      var dw, xw;
      const sw = null === (dw = (xw = ww).closest) || void 0 === dw ? void 0 : dw.call(xw, `[${Cs}]`);
      return sw instanceof HTMLElement ? sw : null
    }
    class bs {
      constructor() {
        this.tap = null
      }
      get landed() {
        const ww = this.tap;
        return ww && {
          identifier: ww.id,
          clientX: ww.x,
          clientY: ww.y
        }
      }
      land(ww, dw) {
        null === this.tap && (this.tap = {
          key: ww,
          id: dw.identifier,
          x: dw.clientX,
          y: dw.clientY
        }, (0, yd.f)(ww, !0))
      }
      slidFrom(ww) {
        const dw = this.tap,
          xw = dw ? ww.find((ww => ww.identifier === dw.id)) : void 0;
        if (!xw || Math.hypot(xw.clientX - dw.x, xw.clientY - dw.y) <= 12) return null;
        const sw = this.landed;
        return this.end(!1), sw
      }
      end(ww) {
        const dw = this.tap;
        dw && (this.tap = null, (0, yd.f)(dw.key, !1), ww && dw.key.click())
      }
    }
    var ms = xw(5123);

    function Ds(ww, dw, xw) {
      const sw = function(ww, dw, xw) {
        const sw = xw.map((xw => ({
            left: Math.max(0, xw.left),
            top: Math.max(0, xw.top),
            right: Math.min(ww, xw.right),
            bottom: Math.min(dw, xw.bottom)
          }))).filter((ww => ww.right > ww.left && ww.bottom > ww.top)),
          Kw = [...new Set([0, dw, ...sw.flatMap((ww => [ww.top, ww.bottom]))])].sort(((ww, dw) => ww - dw)),
          ow = [];
        for (let vw = 0; vw < Kw.length - 1; vw++) {
          const dw = Kw[vw],
            xw = Kw[vw + 1],
            Ow = sw.filter((ww => ww.top <= dw && ww.bottom >= xw)).map((ww => [ww.left, ww.right])).sort(((ww, dw) => ww[0] - dw[0]));
          let Ww = 0;
          for (const [ww, sw] of Ow) ww > Ww && ow.push({
            left: Ww,
            top: dw,
            right: ww,
            bottom: xw
          }), Ww = Math.max(Ww, sw);
          Ww < ww && ow.push({
            left: Ww,
            top: dw,
            right: ww,
            bottom: xw
          })
        }
        return ow
      }(ww, dw, xw);
      if (0 === sw.length) return 'path("M0 0Z")';
      if (1 === sw.length && 0 === sw[0].left && 0 === sw[0].top && sw[0].right === ww && sw[0].bottom === dw) return "";
      const Kw = ww => Math.round(10 * ww) / 10;
      return `path("${sw.map((ww=>`M${Kw(ww.left)} ${Kw(ww.top)}H${Kw(ww.right)}V${Kw(ww.bottom)}H${Kw(ww.left)}Z`)).join("")}")`
    }

    function Ys(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Kw = [],
        ow = 2 * xw / sw;
      for (let vw = 0; vw < sw; vw++) {
        const sw = dw - xw + vw * ow,
          Ow = sw + ow,
          Ww = Math.min(Math.max(dw, sw), Ow) - dw,
          Sw = Math.sqrt(Math.max(0, xw * xw - Ww * Ww));
        Kw.push({
          left: ww - Sw,
          top: sw,
          right: ww + Sw,
          bottom: Ow
        })
      }
      return Kw
    }
    var ts = xw(8321);

    function cs(ww) {
      const dw = ww.getBoundingClientRect(),
        xw = {
          left: dw.left,
          top: dw.top,
          right: dw.right,
          bottom: dw.bottom
        },
        sw = (0, zx.d)(ww);
      if (sw.whole) return [xw];
      const Kw = function(ww) {
          const dw = ww.right - ww.left,
            xw = ww.bottom - ww.top,
            sw = Math.min(dw, xw) / 2,
            Kw = (ww.left + ww.right) / 2,
            ow = (ww.top + ww.bottom) / 2;
          return dw >= xw ? [{
            left: ww.left + sw,
            top: ww.top,
            right: ww.right - sw,
            bottom: ww.bottom
          }, ...Ys(ww.left + sw, ow, sw), ...Ys(ww.right - sw, ow, sw)] : [{
            left: ww.left,
            top: ww.top + sw,
            right: ww.right,
            bottom: ww.bottom - sw
          }, ...Ys(Kw, ww.top + sw, sw), ...Ys(Kw, ww.bottom - sw, sw)]
        }(xw),
        ow = sw.keyBox;
      if (ow) {
        const ww = (xw.left + xw.right) / 2,
          dw = (xw.top + xw.bottom) / 2;
        Kw.push({
          left: ww - ow.width / 2,
          top: dw - ow.height / 2,
          right: ww + ow.width / 2,
          bottom: dw + ow.height / 2
        })
      }
      return Kw
    }

    function Ms(ww) {
      const dw = ww.getBoundingClientRect();
      return 0 === dw.width && 0 === dw.height || "visible" !== getComputedStyle(ww).visibility ? [] : [(0, ts.j)(dw, 44)]
    }

    function ns(ww, dw) {
      (0, ow.useEffect)((() => {
        const xw = ww.current;
        if (!dw || !xw) return;
        const sw = () => {
          const ww = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            dw = ww.find((ww => ww.classList.contains("TouchInteractHit")));
          dw !== Kw && (Kw && ow.unobserve(Kw), Kw = dw, dw && ow.observe(dw));
          const sw = Array.from(document.querySelectorAll(Yd.b)),
            vw = [...ww.flatMap((ww => cs(ww))), ...sw.flatMap(Ms)],
            Ow = function(ww, dw) {
              const xw = dw.map((dw => ({
                left: dw.left - ww.left,
                top: dw.top - ww.top,
                right: dw.right - ww.left,
                bottom: dw.bottom - ww.top
              })));
              return Ds(Math.ceil(ww.width), Math.ceil(ww.height), xw)
            }(xw.getBoundingClientRect(), vw);
          xw.style.clipPath !== Ow && (xw.style.clipPath = Ow)
        };
        let Kw;
        const ow = new ResizeObserver((() => {
          sw()
        }));
        sw(), ow.observe(xw);
        const vw = xw.closest(".InGameUi"),
          Ow = new MutationObserver(sw);
        vw && Ow.observe(vw, {
          attributes: !0,
          attributeFilter: ["class", tx.i]
        });
        const Ww = [(0, mw.q)(td.b, sw), (0, mw.q)(Yd.y, sw), (0, mw.q)(Yd.d, sw)];
        return () => {
          ow.disconnect(), Ow.disconnect();
          for (const ww of Ww) ww();
          xw.style.clipPath = ""
        }
      }), [ww, dw])
    }
    var Vs = xw(7522);

    function Is(ww) {
      let {
        onMove: dw,
        mode: xw,
        speedCurve: sw,
        autorun: Kw = !1,
        keys: vw
      } = ww;
      const Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null),
        Sw = (0, ow.useRef)(null),
        Cw = (0, ow.useRef)(null),
        bw = (0, ow.useRef)(null),
        Yw = (0, ow.useRef)(null),
        tw = (0, ow.useRef)(null),
        Mw = (0, ow.useRef)(new bs).current,
        nw = (0, ow.useRef)(null),
        Iw = (0, ow.useRef)(null),
        Nw = (0, ow.useRef)(null),
        yw = (0, ow.useRef)(!1),
        Ew = (0, ow.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: fw
        } = (0, Pw.I)(),
        Jw = (0, Vs.q)(xw),
        pw = (0, Vw.o)(["notchSize"]).notchSize,
        Tw = pw.left,
        Uw = (0, ow.useRef)(16),
        iw = (0, ms.h)(),
        [aw, Aw, jw] = "pinned" === xw ? (0, Ks.r)("joystick") : (0, Ks.H)(iw.hudElements, "joystick"),
        qw = "pinned" === xw ? null : iw.hudSafe,
        uw = Math.max(Vs.l, Vs.o * jw);
      ns(Ww, "pinned" !== xw);
      const rw = function(ww, dw, xw, sw, Kw) {
        const vw = (0, ow.useRef)(null),
          Ow = () => {
            clearInterval(vw.current), vw.current = null
          },
          Ww = Ss(ww, {
            create: ww => new ss(ww),
            elementRef: dw,
            ringRef: xw,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Kw,
            onLocked: () => {
              vw.current = setInterval((() => {
                Dw.gameBridge.lookup("dropAhead", null) && (Lx.h.play("autorunLedgeStop"), Ww.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Ow(), sw()
            }
          });
        return (0, ow.useEffect)((() => Ow), []), Ww
      }(Kw, Sw, nw, (() => {
        Zw(), Fw()
      }), (() => {
        lw(), null === Nw.current && rw.current.suspend()
      }));

      function lw() {
        const ww = Sw.current.getBoundingClientRect();
        Nw.current = Zx(Iw.current, ww, 80, Xx(`.TouchInventoryKey, .TouchSprintKey, ${Yd.b}`)), yw.current = null !== Nw.current && Bx(Ew.current, Nw.current)
      }

      function kw() {
        const {
          innerWidth: ww,
          innerHeight: dw
        } = window, xw = (0, Yd.K)(qw, ww, dw, (0, Yd.R)(pw, ww, dw), Uw.current);
        return {
          left: xw[3],
          bottom: xw[2]
        }
      }

      function Qw() {
        const {
          innerWidth: ww,
          innerHeight: dw
        } = window, xw = kw(), sw = Tw * ww / 100 + xw.left, Kw = Ow.current.offsetHeight || dw, ow = ((0, Id.e)(ww, dw) ? Vs.h : Vs.g) + xw.bottom;
        return {
          x: Math.min(ww - uw, Math.max(uw, sw + Vs.i + aw * ww)),
          y: Math.min(Kw - uw, Math.max(uw, Kw - ow + Aw * Kw))
        }
      }

      function Rw(ww) {
        Sw.current.style.transform = `translate(${ww.x-uw}px, ${ww.y-uw}px)`
      }

      function zw(ww) {
        const dw = Sw.current;
        dw.classList.add("Resting"), dw.classList.remove("AutorunHome"), dw.classList.toggle("Returning", ww), dw.style.display = "fixed_hidden" === xw ? "none" : "block", Rw(Qw())
      }

      function ew() {
        var ww;
        if (null !== (ww = rw.current) && void 0 !== ww && ww.locked) {
          const ww = Sw.current;
          ww.classList.remove("Resting", "Returning"), ww.classList.add("AutorunHome"), ww.style.display = "block", Rw(Qw())
        } else zw(!1)
      }
      const Gw = (0, ow.useRef)({
        rehomeFixed: ew,
        release: Xw
      });

      function Fw() {
        Jw ? zw("fixed_shown" === xw) : "floating" === xw && (Sw.current.style.display = "none"), dw({
          x: 0,
          y: 0
        })
      }

      function Zw() {
        Yw.current = null, tw.current = null, bw.current = null, Sw.current.classList.remove("Held"), Cw.current.style.transform = "translate(-50%, -50%)"
      }

      function Xw(ww) {
        Zw();
        const xw = rw.current;
        ww && null !== xw && void 0 !== xw && xw.lift() ? dw({
          x: 0,
          y: -xw.lockedSpeed
        }) : (null === xw || void 0 === xw || xw.cancel(), Fw())
      }

      function Bw(ww) {
        var dw;
        if (Yw.current = ww.identifier, tw.current = {
            identifier: ww.identifier,
            clientX: ww.clientX,
            clientY: ww.clientY
          }, null === (dw = rw.current) || void 0 === dw || dw.startTouch(), Sw.current.classList.add("Held"), Sw.current.classList.remove(Gx), "pinned" === xw) {
          const ww = Sw.current.getBoundingClientRect();
          bw.current = {
            x: ww.left + ww.width / 2,
            y: ww.top + ww.height / 2
          }
        } else {
          bw.current = {
            x: ww.clientX,
            y: ww.clientY
          }, Sw.current.classList.remove("Resting", "Returning", "AutorunHome"), Sw.current.style.display = "block";
          const dw = Ow.current.getBoundingClientRect();
          Rw({
            x: ww.clientX - dw.left,
            y: ww.clientY - dw.top
          }), Kw && (Ew.current = {
            clientX: ww.clientX,
            clientY: ww.clientY
          }, lw())
        }
      }

      function Lw(ww) {
        const xw = Mw.slidFrom(Array.from(ww.touches));
        xw && null === Yw.current && Bw(xw);
        const Kw = Array.from(ww.touches).find((ww => ww.identifier === Yw.current));
        if (null === bw.current || null === Yw.current || (0, bd.J)(Kw)) return;
        const ow = rw.current,
          vw = Kw.clientX - bw.current.x,
          Ow = Kw.clientY - bw.current.y,
          Ww = Math.hypot(vw, Ow),
          Sw = Ww > 0 ? Math.min(1, uw / Ww) : 0,
          Hw = vw * Sw,
          mw = Ow * Sw,
          Dw = Math.hypot(Hw, mw) / uw,
          tw = sw && Dw > 0 ? sw(Dw) / Dw : 1;
        Cw.current.style.transform = `translate(calc(-50% + ${Hw}px), calc(-50% + ${mw}px))`;
        const nw = Hw / uw,
          Vw = mw / uw;
        if (dw({
            x: nw * tw,
            y: Vw * tw
          }), null !== ow && null !== Nw.current) {
          ow.move(nw, Vw, Dw * tw), Ew.current = {
            clientX: Kw.clientX,
            clientY: Kw.clientY
          };
          const ww = yw.current;
          yw.current = Bx(Kw, Nw.current), yw.current !== ww && ow.target(yw.current)
        }
      }
      return Gw.current = {
          rehomeFixed: ew,
          release: Xw
        }, (0, ow.useLayoutEffect)((() => {
          if (!Jw) return;
          const ww = () => {
            Uw.current = (0, Yd.W)(document)
          };
          ww(), null === Yw.current && Gw.current.rehomeFixed();
          const dw = () => {
              ww(), null === Yw.current && Gw.current.rehomeFixed()
            },
            xw = new ResizeObserver(dw);
          xw.observe(Ow.current);
          const sw = (0, mw.q)(Yd.d, dw),
            Kw = Sw.current;
          return () => {
            xw.disconnect(), sw(), Kw.classList.remove("Resting", "Returning", "AutorunHome"), null === Yw.current && (Kw.style.display = "", Kw.style.transform = "")
          }
        }), [Jw, xw, pw, aw, Aw, uw, qw]),
        function(ww, dw, xw) {
          (0, ow.useLayoutEffect)((() => {
            const sw = ww.current;
            if (sw.classList.toggle(Gx, "floating" === dw && "" === sw.style.display), "floating" !== dw) return;
            const Kw = document.documentElement.style;
            return Kw.setProperty(Fx, 2 * xw + "px"), () => {
              Kw.removeProperty(Fx)
            }
          }), [ww, dw, xw])
        }(Sw, xw, uw), (0, ow.useEffect)((() => {
          const ww = (ww, dw) => {
              if (null === dw) return null;
              const xw = Mx(ww.changedTouches, dw.identifier),
                sw = "touchstart" === ww.type && null !== xw && (xw.clientX !== dw.clientX || xw.clientY !== dw.clientY);
              return nx(ww.touches, dw.identifier) && !sw ? null : {
                lifted: "touchend" === ww.type && null !== xw
              }
            },
            dw = dw => {
              const xw = ww(dw, tw.current);
              xw && Gw.current.release(xw.lifted);
              const sw = ww(dw, Mw.landed);
              sw && Mw.end(sw.lifted)
            },
            xw = () => {
              null !== Yw.current && Gw.current.release(!1), Mw.end(!1)
            },
            sw = () => {
              "hidden" === document.visibilityState && xw()
            };
          document.addEventListener("touchstart", dw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", dw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", dw, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", dw, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", xw), document.addEventListener("visibilitychange", sw);
          const Kw = (0, Os.u)((ww => {
            let {
              keepsMovement: dw
            } = ww;
            dw || xw()
          }));
          return () => {
            Kw(), document.removeEventListener("touchstart", dw, {
              capture: !0
            }), document.removeEventListener("touchmove", dw, {
              capture: !0
            }), document.removeEventListener("touchend", dw, {
              capture: !0
            }), document.removeEventListener("touchcancel", dw, {
              capture: !0
            }), window.removeEventListener("blur", xw), document.removeEventListener("visibilitychange", sw)
          }
        }), []), (0, ow.useEffect)((() => {
          const ww = Ow.current,
            dw = ww => {
              ww.preventDefault()
            };
          return ww.addEventListener("touchstart", dw, {
            passive: !1
          }), () => {
            ww.removeEventListener("touchstart", dw)
          }
        }), []), (0, Hw.jsxs)("div", {
          ref: Ow,
          className: "JoystickZone",
          style: Jw && (aw > 0 || jw > 1 || kw().left > 0) ? {
            width: `max(35vw, calc(${Tw+100*aw}vw + ${kw().left+Vs.i+uw+24}px))`
          } : void 0,
          onTouchStart: function(ww) {
            const dw = Array.from(ww.changedTouches).filter((ww => {
              var dw;
              return null === (dw = Ow.current) || void 0 === dw ? void 0 : dw.contains(ww.target)
            }));
            for (const sw of dw) {
              const ww = Hs(sw.target);
              ww && Mw.land(ww, sw)
            }
            const xw = dw.find((ww => null === Hs(ww.target)));
            xw && null === Yw.current && (Bw(xw), Lw(ww))
          },
          onTouchMove: Lw,
          children: [(0, Hw.jsx)("div", {
            ref: Ww,
            className: "JoystickTouchLayer"
          }), (0, Hw.jsxs)("div", {
            ref: Sw,
            className: "Joystick",
            style: {
              width: 2 * uw + "px",
              height: 2 * uw + "px",
              transform: "pinned" === xw ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Hw.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * uw + "px",
                height: 2 * uw + "px"
              }
            }), Kw && (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Hw.jsx)("circle", {
                  ref: nw,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Hw.jsxs)("div", {
                ref: Iw,
                className: "AutorunTarget",
                children: [(0, Hw.jsx)(hw.b, {
                  name: "lock"
                }), fw("settingsMenu:autoRun")]
              })]
            }), (0, Hw.jsx)("div", {
              ref: Cw,
              className: "JoystickKnob",
              style: {
                width: `${uw}px`,
                height: `${uw}px`
              }
            })]
          }), vw]
        })
    }
    const Ns = .35,
      Ps = .22;

    function ys(ww) {
      if (ww < .1) return 0;
      if (ww < Ns) {
        const dw = (ww - .1) / (Ns - .1);
        return .06 + .16 * dw * dw
      }
      return ww < .85 ? Ps + .78 * (ww - Ns) / .5 : 1
    }
    var Es = xw(42869);
    class fs extends ws {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(ww, dw) {
        this.start = {
          x: ww,
          y: dw
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(ww, dw, xw) {
        const sw = Math.hypot(ww - this.start.x, dw - this.start.y) <= 12;
        this.moved ||= !sw;
        const Kw = null !== xw && dw < this.start.y - 12 && Bx({
          clientX: ww,
          clientY: dw
        }, xw);
        this.hold(!this.moved, sw || Kw)
      }
    }
    var ps = xw(42876);

    function Ts(ww, dw) {
      return null === dw ? null : Mx(ww.nativeEvent.changedTouches, dw.id)
    }

    function Us(ww) {
      let {
        lockable: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), sw = (0, ow.useRef)(!1);
      (0, Es.q)(Qx.t.Jump, sw);
      const Kw = (0, ow.useRef)(null),
        vw = (0, ow.useRef)(null),
        Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null),
        Sw = (0, ow.useRef)(null),
        Cw = (0, ow.useRef)(null),
        bw = (0, ow.useRef)(!1),
        mw = (ww, dw) => {
          sw.current = ww, (0, Rx.v)(Qx.t.Jump, ww, dw)
        },
        Dw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          sw.current && (Kw.current && (0, yd.f)(Kw.current, !1), mw(!1, ww))
        },
        Yw = Ss(dw, {
          create: ww => new fs(ww),
          elementRef: Kw,
          ringRef: vw,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const ww = Kw.current.getBoundingClientRect(),
              dw = Ow.current.parentElement,
              xw = dw.getBoundingClientRect(),
              sw = {
                left: xw.left + dw.clientLeft,
                top: xw.top + dw.clientTop,
                right: xw.right - dw.clientLeft,
                bottom: xw.bottom - dw.clientTop
              };
            if (Sw.current = Zx(Ow.current, sw, 16, Xx(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Yd.b}`)), null === Sw.current) return void Yw.current.suspend();
            const ow = Sw.current;
            Cw.current = {
              left: Math.min(ww.left, ow.left),
              top: ow.top,
              right: Math.max(ww.right, ow.right),
              bottom: ww.bottom
            }, bw.current = null !== Ww.current && Bx({
              clientX: Ww.current.x,
              clientY: Ww.current.y
            }, ow)
          },
          onUnlocked: () => {
            null === Ww.current && Dw()
          }
        }),
        tw = ww => {
          var dw;
          Ww.current = null, null === (dw = Yw.current) || void 0 === dw || dw.cancel(), Dw(ww)
        },
        Mw = (0, ps.d)((() => {
          tw()
        })),
        nw = ww => {
          const dw = Ww.current;
          var xw;
          return null === dw ? null !== (xw = Yw.current) && void 0 !== xw && xw.locked ? null : "lifted" : Ts(ww, dw) ? "lifted" : nx(ww.nativeEvent.touches, dw.id) ? null : "dropped"
        };
      return (0, Hw.jsxs)(Es.e, {
        ref: Kw,
        slot: Es.g.Jump,
        className: "JumpKey",
        onTouchStart: ww => {
          Mw.onTouchStart(ww), (0, yd.f)(ww.currentTarget, !0), null === Ww.current || nx(ww.nativeEvent.touches, Ww.current.id) || tw();
          const dw = ww.changedTouches[0];
          var xw;
          null === Ww.current && dw && (Ww.current = {
            id: dw.identifier,
            x: dw.clientX,
            y: dw.clientY
          }, null === (xw = Yw.current) || void 0 === xw || xw.press(dw.clientX, dw.clientY));
          sw.current || mw(!0, ww.nativeEvent)
        },
        onTouchMove: ww => {
          const dw = Ww.current,
            xw = Ts(ww, dw);
          if (!xw) return;
          const sw = Yw.current;
          if (null === sw || void 0 === sw || sw.move(xw.clientX, xw.clientY, Cw.current), null !== sw && void 0 !== sw && sw.offered) {
            const ww = Bx(xw, Sw.current);
            ww !== bw.current && (bw.current = ww, sw.target(ww))
          }
          dw.x = xw.clientX, dw.y = xw.clientY
        },
        onTouchEnd: ww => {
          var dw;
          Mw.onTouchEnd(ww);
          const xw = nw(ww);
          null !== xw && ("dropped" !== xw ? (Ww.current = null, null !== (dw = Yw.current) && void 0 !== dw && dw.lift() ? (0, yd.f)(ww.currentTarget, !1) : Dw(ww.nativeEvent)) : tw(ww.nativeEvent))
        },
        onTouchCancel: ww => {
          Mw.onTouchCancel(ww), null !== nw(ww) && tw(ww.nativeEvent)
        },
        children: [(0, Hw.jsx)(hw.b, {
          name: "arrow-up-from-line"
        }), dw && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Hw.jsx)(hw.b, {
              name: "lock"
            })
          }), (0, Hw.jsx)(vs, {
            ref: vw,
            className: "JumpLockRing"
          }), (0, Hw.jsxs)("div", {
            ref: Ow,
            className: "JumpLockTarget",
            children: [(0, Hw.jsx)(hw.b, {
              name: "lock"
            }), xw("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var as = xw(2436);

    function As(ww) {
      let {
        hidden: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), sw = (0, Iw.l)("useInventory"), Kw = (0, ow.useRef)(null), vw = (0, ow.useRef)(null), Ow = (0, ow.useRef)(null), Ww = () => {
        var ww;
        const dw = Ow.current;
        null !== dw && (Ow.current = null, clearTimeout(dw.timer), dw.ring.cancel(), dw.stopWatching(), null === (ww = Kw.current) || void 0 === ww || ww.classList.remove("DropKeyCharging"))
      }, Sw = () => {
        Ww(), Kw.current && (0, yd.f)(Kw.current, !1)
      }, Cw = ww => {
        null !== Ow.current && Ow.current.pointerId !== ww.pointerId || Sw()
      };
      (0, Fw.e)("hotbarSlotRequested", Ww), (0, Fw.e)("hotbarScrolled", Ww);
      const bw = !1 !== sw;
      Ws(bw, Sw), (0, ow.useEffect)((() => {
        !dw && bw || Sw()
      }), [dw, bw]), (0, ow.useEffect)((() => Ww), []);
      const mw = (0, ps.d)(Sw, {
        pressesOnPointerDown: !0
      });
      return bw ? (0, Hw.jsxs)(Es.e, {
        ref: Kw,
        slot: Es.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": xw("touchKeys:drop"),
        ...mw,
        onPointerDown: ww => {
          (0, yd.f)(ww.currentTarget, !0), "touch" !== ww.pointerType && (0, as.e)(ww.currentTarget, ww.pointerId), Ww();
          const dw = ww.nativeEvent;
          if (!(0, Rx.h)(Qx.t.Drop, dw)) return;
          ww.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: xw
          } = dw, sw = ww => {
            ww.pointerId !== xw && Sw()
          };
          window.addEventListener("pointerdown", sw, {
            capture: !0
          });
          let Kw = () => {};
          if (null === Dw.gameBridge.untilState("hotbar")) {
            const ww = Dw.gameBridge.latest("hotbar").selectedSlot;
            Kw = Dw.gameBridge.subscribe("hotbar", (dw => {
              dw.selectedSlot !== ww && Sw()
            }))
          }
          const {
            isTrusted: ow
          } = dw;
          Ow.current = {
            pointerId: xw,
            ring: os(vw.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", sw, {
                capture: !0
              }), Kw()
            },
            timer: setTimeout((() => {
              Ww(), (0, Rx.h)(Qx.t.DropStack, {
                isTrusted: ow,
                timeStamp: performance.now()
              }) && Lx.h.play("lockLocked")
            }), gx)
          }
        },
        onPointerUp: Cw,
        onPointerCancel: Cw,
        onPointerMove: ww => {
          null !== Ow.current && (Ow.current.pointerId !== ww.pointerId || Bx(ww, ww.currentTarget.getBoundingClientRect()) || Sw())
        },
        children: [(0, Hw.jsx)(hw.b, {
          name: "hand-holding-box"
        }), (0, Hw.jsx)(vs, {
          ref: vw,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var hs = xw(13681);

    function qs(ww) {
      let {
        atHome: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), sw = (0, hs.k)((0, Iw.l)("runningSpeed"), (0, Iw.l)("walkingSpeed")), Kw = (0, Ks.A)((0, ms.h)().hudElements, "sprint"), vw = (0, Sw.j)(hs.c, (0, hs.e)()), Ww = (0, Ad.e)(), Cw = sw && !Ww, bw = (0, ow.useRef)(null), [mw, Dw] = function(ww) {
        const [dw, xw] = (0, ow.useState)(!1);
        return (0, ow.useEffect)((() => {
          if (!dw) return;
          const sw = dw => {
              Array.from(dw.touches).some((dw => {
                var xw;
                return null === (xw = ww.current) || void 0 === xw ? void 0 : xw.contains(dw.target)
              })) || xw(!1)
            },
            Kw = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const ww of Kw) document.addEventListener(ww, sw, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const ww of Kw) document.removeEventListener(ww, sw, {
              capture: !0
            })
          }
        }), [dw, ww]), [dw, () => {
          xw(!0)
        }]
      }(bw);
      return (0, ow.useEffect)((() => {
        sw && !Kw || (0, hs.h)(!0)
      }), [sw, Kw]), (0, ow.useEffect)((() => () => {
        (0, hs.h)(!0)
      }), []), Cw || mw ? (0, Hw.jsx)("div", {
        ref: bw,
        className: Cw ? Ow()("TouchSprintHit", {
          AtHome: dw
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": vw,
        "aria-label": xw("touchKeys:sprint"),
        [Cs]: "",
        style: Cw ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: Dw,
        onClick: () => {
          Cw && (0, hs.h)(!(0, hs.e)())
        },
        children: (0, Hw.jsx)("div", {
          className: Cw ? Ow()("TouchKey TouchSprintKey", {
            Lit: vw
          }) : void 0,
          children: (0, Hw.jsx)(hw.b, {
            name: vw ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const us = new WeakMap;
    class rs {
      constructor(ww) {
        this.zones = ww, this.followed = new Map, this.onStart = ww => {
          if (this.releaseMissing(ww.touches), ww.target instanceof HTMLCanvasElement)
            for (let xw = 0; xw < ww.changedTouches.length; xw++) {
              var dw;
              const {
                identifier: sw,
                clientX: Kw,
                clientY: ow
              } = ww.changedTouches[xw];
              this.release(sw);
              const vw = this.zones.hitZone(Kw, ow);
              if (!vw) continue;
              const {
                key: Ow
              } = vw;
              null === (dw = us.get(Ow)) || void 0 === dw || dw.cancel();
              const Ww = {
                hit: vw.element,
                key: Ow,
                x: vw.x,
                y: vw.y,
                reach: .6 * vw.radius
              };
              this.followed.set(sw, Ww), (0, yd.f)(vw.element, !0), ls(Ww, Kw, ow)
            }
        }, this.onMove = ww => {
          this.releaseMissing(ww.touches);
          for (let dw = 0; dw < ww.changedTouches.length; dw++) {
            const {
              identifier: xw,
              clientX: sw,
              clientY: Kw
            } = ww.changedTouches[dw], ow = this.followed.get(xw);
            ow && ls(ow, sw, Kw)
          }
        }, this.onEnd = ww => {
          for (let dw = 0; dw < ww.changedTouches.length; dw++) this.release(ww.changedTouches[dw].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const ww = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, ww), document.addEventListener("touchmove", this.onMove, ww), document.addEventListener("touchend", this.onEnd, ww), document.addEventListener("touchcancel", this.onEnd, ww), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(ww) {
        for (const dw of [...this.followed.keys()]) nx(ww, dw) || this.release(dw)
      }
      releaseAll() {
        for (const ww of [...this.followed.keys()]) this.release(ww)
      }
      release(ww) {
        const dw = this.followed.get(ww);
        if (!dw) return;
        this.followed.delete(ww);
        for (const Kw of this.followed.values())
          if (Kw.key === dw.key) return;
        (0, yd.f)(dw.hit, !1);
        const {
          key: xw
        } = dw, sw = xw.style.translate;
        xw.style.translate = "", sw && us.set(xw, xw.animate({
          translate: [sw, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function ls(ww, dw, xw) {
      let {
        key: sw,
        x: Kw,
        y: ow,
        reach: vw
      } = ww;
      const Ow = dw - Kw,
        Ww = xw - ow,
        Sw = Math.min(1, vw / (Math.hypot(Ow, Ww) || 1));
      sw.style.translate = `${Ow*Sw}px ${Ww*Sw}px`
    }
    var ks = xw(1897);
    const Qs = "threeFingerHintShown",
      Rs = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let zs = 0,
      es = !1;

    function Gs() {
      const ww = new Set;
      let dw = -1 / 0,
        xw = -1 / 0,
        sw = null,
        ow = 0;
      const vw = () => {
          ww.clear()
        },
        Ow = vw => {
          if (vw.touches.length > 0) return;
          for (let dw = 0; dw < vw.changedTouches.length; dw++) ww.add(vw.changedTouches[dw].identifier);
          const Ow = ww.size;
          if (Ow < 3 || !(0, Os.F)()) return;
          if (ow = Ow, null !== sw) return;
          const Ww = performance.now(),
            Sw = dw >= Ww - 200;
          sw = setTimeout((() => {
            if (sw = null, !(0, Os.F)()) return;
            const ww = xw >= Ww - 200 || document.hidden;
            ! function(ww, dw) {
              var xw;
              const sw = (0, Wx.getOperatingSystem)();
              zs < 5 && (zs++, (0, Kw.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === dw ? `${sw}:${ww}` : `${sw}:${ww}:${dw}`
              })), null === dw && (es || !0 === Nw.k.getItem(Qs) || (es = !0, Nw.k.setItem(Qs, !0), ks.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (xw = Rs[sw]) && void 0 !== xw ? xw : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(ow, ww ? "hide" : Sw ? "blur" : null)
          }), 500)
        },
        Ww = () => {
          xw = performance.now()
        },
        Sw = () => {
          dw = performance.now()
        },
        Cw = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", vw, Cw), document.addEventListener("touchcancel", Ow, Cw), document.addEventListener("visibilitychange", Ww), window.addEventListener("blur", Sw), window.addEventListener("resize", Ww), window.addEventListener("orientationchange", Ww), () => {
        document.removeEventListener("touchstart", vw, Cw), document.removeEventListener("touchcancel", Ow, Cw), document.removeEventListener("visibilitychange", Ww), window.removeEventListener("blur", Sw), window.removeEventListener("resize", Ww), window.removeEventListener("orientationchange", Ww), null !== sw && clearTimeout(sw)
      }
    }
    var Fs = xw(42883);
    const Zs = () => {
      const ww = (0, Ud.k)(),
        dw = (0, Bw.A)(),
        xw = (0, Rw.g)();
      return ww || dw || xw
    };

    function Xs(ww) {
      (0, zx.k)(ww.x, ww.y), 0 === ww.x && 0 === ww.y || mw.m.Mb("stickMoved")
    }
    const Bs = (0, ow.memo)((function() {
        const ww = Zs(),
          dw = (0, Ad.e)(),
          {
            joystickMode: xw,
            touchSpeedCurve: sw,
            autorun: Kw
          } = (0, Vw.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, ow.useEffect)((() => ((0, ex.j)(Qx.v.TouchControls, Qx.v.TouchControls), () => {
          (0, ex.j)(Qx.v.TouchControls, 0), (0, zx.k)(0, 0)
        })), []), (0, ow.useEffect)(Gs, []), (0, Hw.jsx)("div", {
          className: Ow()("TouchMovementWrapper", {
            Hidden: ww,
            UnderInventory: dw
          }),
          "data-camera-keeper": "",
          children: (0, Hw.jsx)(Is, {
            onMove: Xs,
            mode: xw,
            speedCurve: sw ? ys : void 0,
            autorun: Kw,
            keys: (0, Hw.jsx)(qs, {
              atHome: !(0, Vs.q)(xw)
            })
          })
        })
      })),
      Ls = (0, ow.memo)((function() {
        const ww = Zs(),
          dw = (0, Ad.e)(),
          xw = ww || dw,
          {
            clientEscMenuOptions: sw
          } = (0, Vw.o)(["clientEscMenuOptions"]),
          Kw = sw.touchActionButtons;
        (0, ow.useEffect)((() => new rs(zx.g).start()), []), (0, ow.useEffect)((() => {
          mw.m.Mb(td.b)
        }), [xw]);
        const vw = (0, ow.useRef)(null),
          Ww = (0, Vd.h)(Kw, vw);
        return (0, Hw.jsxs)("div", {
          ref: vw,
          className: Ow()("TouchComponentsButtons", {
            Hidden: xw
          }),
          "data-camera-keeper": "",
          children: [(0, Hw.jsx)(Us, {
            lockable: sw.jumpLock && !xw
          }), (0, Hw.jsx)(CK, {
            hidden: xw,
            actionButtons: Kw,
            contextSlots: Ww
          }), (0, Hw.jsx)(gs, {}), (0, Hw.jsx)(wK, {}), (0, Hw.jsx)(As, {
            hidden: xw
          })]
        })
      }));

    function gs() {
      const ww = (0, Iw.l)("canCrouch"),
        dw = (0, Fw.k)("crouching"),
        {
          keyRef: xw,
          handlers: sw
        } = (0, Es.m)(Qx.t.Crouch, !1 !== ww),
        Kw = (0, Fs.f)();
      return !1 === ww ? null : (0, Hw.jsx)(Es.e, {
        ref: xw,
        slot: Es.g.Crouch,
        className: Ow()("CrouchKey", {
          CrouchKeyHinted: Kw
        }),
        lit: dw,
        ...sw,
        children: (0, Hw.jsx)(hw.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function wK() {
      const {
        t: ww
      } = (0, Pw.I)(), dw = (0, Iw.l)("canUseZoomKey"), {
        keyRef: xw,
        handlers: sw
      } = (0, Es.m)(Qx.t.Zoom, !1 !== dw);
      return !1 === dw ? null : (0, Hw.jsx)(Es.e, {
        ref: xw,
        slot: Es.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": ww("touchKeys:zoom"),
        ...sw,
        children: (0, Hw.jsx)(hw.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const dK = [{
        icon: "arrows-rotate"
      }],
      xK = [{
        icon: "Arrow"
      }],
      sK = [{
        icon: "crosshairs"
      }],
      KK = [{
        icon: "swords"
      }],
      oK = [{
        icon: "hand-back-point-up"
      }],
      vK = [{
        icon: "Firecracker"
      }];

    function OK(ww, dw, xw, sw) {
      return {
        id: JSON.stringify(dw),
        render: Kw => (0, Hw.jsx)(HK, {
          code: ww,
          slot: Kw,
          icon: dw,
          label: sw,
          hidden: xw
        })
      }
    }

    function WK(ww, dw) {
      return {
        id: "fly",
        render: xw => (0, Hw.jsx)(SK, {
          slot: xw,
          flying: ww,
          label: dw
        })
      }
    }

    function SK(ww) {
      let {
        slot: dw,
        flying: xw,
        label: sw
      } = ww;
      return (0, Hw.jsx)(Es.e, {
        slot: dw,
        className: "FlyKey",
        lit: xw,
        label: sw,
        ...(0, Es.l)(((ww, dw) => {
          (0, Rx.v)(Qx.t.Fly, ww, dw)
        })),
        children: (0, Hw.jsx)(hw.b, {
          name: "feather-pointed"
        })
      })
    }

    function CK(ww) {
      var dw, xw, sw, Kw, ow, vw;
      let {
        hidden: Ow,
        actionButtons: Ww,
        contextSlots: Sw
      } = ww;
      const {
        t: Cw
      } = (0, Pw.I)(), {
        gun: bw,
        aimable: mw,
        chargeName: Dw,
        dashName: Yw
      } = (0, Fw.k)("heldItemAim"), tw = (0, Fw.k)("gliderBoostFuel"), {
        canFly: Mw,
        flying: nw
      } = (0, Fw.k)("flight"), Vw = (0, Iw.l)("touchscreenActionButton"), Nw = (0, Ks.A)((0, ms.h)().hudElements, "extra"), yw = bw ? dK : Vw, Ew = mw ? {
        icon: xK,
        label: Cw("touchKeys:aim")
      } : null, fw = null !== Dw ? {
        icon: [{
          icon: Dw
        }]
      } : null, Jw = null !== Yw ? {
        icon: [{
          icon: Yw
        }],
        label: Cw("touchKeys:dash"),
        zone: zx.b.Use
      } : null, pw = bw && Ew ? {
        icon: KK,
        label: Cw("touchKeys:fire")
      } : null, Tw = null !== (dw = null !== (xw = null !== pw && void 0 !== pw ? pw : Ew) && void 0 !== xw ? xw : fw) && void 0 !== dw ? dw : Jw, Uw = null !== (sw = null === (Kw = null !== (ow = null !== fw && void 0 !== fw ? fw : Ew) && void 0 !== ow ? ow : Jw) || void 0 === Kw ? void 0 : Kw.icon) && void 0 !== sw ? sw : oK, iw = [!Ww && Tw ? OK(null !== (vw = Tw.zone) && void 0 !== vw ? vw : zx.b.Action2, Tw.icon, Ow, Tw.label) : null, bw ? OK(zx.b.Action3, sK, Ow, Cw("touchKeys:scope")) : null, Mw ? WK(nw, Cw("touchKeys:fly")) : null];
      return (0, Hw.jsxs)(Hw.Fragment, {
        children: [yw && (0, Hw.jsx)(HK, {
          code: zx.b.Action1,
          slot: Es.g.Game,
          icon: yw,
          label: bw ? Cw("touchKeys:reload") : void 0,
          hidden: Ow
        }, JSON.stringify(yw)), Ww && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)(HK, {
            code: zx.b.Attack,
            slot: Es.g.Attack,
            icon: KK,
            name: Cw("touchKeys:attack"),
            hidden: Ow
          }), (!bw || Nw) && (0, Hw.jsx)(HK, {
            code: zx.b.Use,
            slot: Es.g.Use,
            icon: Uw,
            name: Cw("touchKeys:use"),
            hidden: Ow
          })]
        }), (0, Es.j)(iw, Sw), tw > 0 && (0, Hw.jsx)(HK, {
          code: zx.b.Boost,
          slot: Es.g.Context,
          className: "BoostKey",
          icon: vK,
          label: Cw("touchKeys:boost", {
            fuel: tw > 99 ? "99+" : tw
          }),
          hidden: Ow
        })]
      })
    }

    function HK(ww) {
      let {
        code: dw,
        slot: xw,
        icon: sw,
        label: Kw,
        name: ow,
        hidden: vw,
        className: Ww
      } = ww;
      const Sw = (0, Es.r)(dw, vw);
      return (0, Hw.jsx)(Es.e, {
        ref: Sw,
        slot: xw,
        className: Ow()("TouchActionKey", Ww),
        canvasZone: !0,
        label: Kw,
        role: void 0 !== ow ? "img" : void 0,
        "aria-label": ow,
        children: (0, Hw.jsx)(Cw.c, {
          text: sw
        })
      })
    }
    var bK = xw(4808),
      mK = xw(1164),
      DK = xw(42807),
      YK = xw(1485),
      tK = xw.n(YK);

    function cK(ww) {
      return "string" === typeof ww ? ww : "str" in ww && "string" === typeof ww.str ? ww.str : null
    }

    function MK(ww) {
      let dw = null,
        xw = !1;
      for (let ow = 0; ow < ww.length; ow++) {
        const vw = cK(ww[ow]);
        if (null === vw) continue;
        const Ow = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(vw);
        if (null !== dw || null === Ow && /\d/.test(vw)) return null;
        if (null !== Ow && (xw || Ow[1].includes("+"))) {
          var sw, Kw;
          const ww = null !== (sw = null === (Kw = Ow[3]) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0;
          dw = {
            part: ow,
            before: Ow[1],
            amount: Number(0 === ww ? Ow[2] : `${Ow[2]}.${Ow[3]}`),
            decimals: ww
          }
        }
        xw ||= vw.includes("+")
      }
      return dw
    }

    function nK(ww) {
      return "string" === typeof ww ? "" : {
        ...ww,
        str: ""
      }
    }

    function VK(ww, dw) {
      const xw = MK(ww),
        sw = MK(dw);
      if (null === xw || null === sw || ww.length !== dw.length || xw.part !== sw.part || xw.before !== sw.before) return null;
      if (!ww.every(((ww, sw) => sw === xw.part ? tK()(nK(ww), nK(dw[sw])) : tK()(ww, dw[sw])))) return null;
      const Kw = Math.max(xw.decimals, sw.decimals);
      if (Kw > 20) return null;
      const ow = (xw.amount + sw.amount).toFixed(Kw);
      if (Number(ow) > Number.MAX_SAFE_INTEGER) return null;
      const vw = `${xw.before}${0===Kw?ow:ow.replace(/\.?0+$/,"")} XP`;
      return ww.map(((ww, dw) => dw !== xw.part ? ww : "string" === typeof ww ? vw : {
        ...ww,
        str: vw
      }))
    }

    function IK(ww) {
      return null !== MK(ww)
    }
    const NK = (0, ow.memo)((function() {
      (0, Jw.d)();
      const ww = (0, ow.useRef)([]),
        dw = (0, rw.e)(),
        xw = (0, ow.useRef)(0),
        sw = (0, ow.useRef)(0),
        Kw = (0, ow.useRef)([]),
        vw = (0, ow.useRef)(null);

      function Ow(dw) {
        ww.current = ww.current.filter((ww => ww.id !== dw))
      }

      function Ww(xw, sw, Kw, ow, vw) {
        if (vw && IK(xw)) {
          const dw = ww.current.filter((ww => ww.isMessage && IK(ww.content)));
          dw.length >= 6 && (clearTimeout(dw[0].removeTimeout), Ow(dw[0].id))
        }
        const Ww = (0, mK.f)(),
          Sw = setTimeout((() => {
            Ow(Ww), dw()
          }), ow);
        Dw.gameBridge.send("recordFlyingMiddleText", {
          content: xw,
          bs: sw,
          angle: Kw,
          Ds: ow
        }), ww.current.push({
          id: Ww,
          content: xw,
          bs: sw,
          Ds: ow,
          removeTimeout: Sw,
          angle: Kw,
          isMessage: vw
        }), dw()
      }
      return (0, Fw.e)("shotDamageToShow", (ww => {
        let {
          damage: dw,
          wasCrit: xw,
          distance: sw
        } = ww;
        const Kw = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Ww(xw ? [{
          str: dw.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [dw.toString()], sw, Kw, 1e3, !1)
      })), (0, Sw.h)("flyingMiddleMessage", (ww => {
        let {
          content: dw,
          bs: ow,
          Ds: Ow
        } = ww, Sw = !1;
        for (let xw = Kw.current.length - 1; xw >= 0 && !Sw; xw--) {
          const ww = Kw.current[xw],
            sw = ww.bs === ow && ww.Ds === Ow ? VK(ww.content, dw) : null;
          null !== sw && (ww.content = sw, Sw = !0)
        }
        Sw || Kw.current.push({
          content: dw,
          bs: ow,
          Ds: Ow
        });
        const Cw = () => {
          const {
            content: ww,
            bs: dw,
            Ds: ow
          } = Kw.current.shift(), vw = function(ww) {
            const dw = -Math.PI / 4,
              xw = Math.PI / 4,
              sw = xw - dw,
              Kw = (1 + Math.sqrt(5)) / 2,
              ow = 2 * Math.PI / (Kw * Kw);
            let vw = ww + ow;
            for (; vw > xw;) vw -= sw;
            for (; vw < dw;) vw += sw;
            const Ow = Math.PI / 6;
            if (Math.abs(vw - ww) < Ow) {
              vw = ww + (Math.sign(vw - ww) || 1) * Ow, vw > xw && (vw = ww - Ow), vw < dw && (vw = ww + Ow)
            }
            return vw
          }(sw.current);
          sw.current = vw, xw.current = Date.now(), Ww(ww, dw, vw, ow, !0)
        };
        if (!vw.current) {
          const ww = () => {
            Kw.current.length > 0 && Cw(), 0 === Kw.current.length && (clearInterval(vw.current), vw.current = null)
          };
          vw.current = setInterval(ww, 200), xw.current + 200 < Date.now() && ww()
        }
        for (; Kw.current.length > 4;) Cw()
      })), (0, Sw.h)("forceFlyingMiddleMessage", (ww => {
        let {
          content: dw,
          bs: xw,
          angle: sw,
          Ds: Kw
        } = ww;
        Ww(dw, xw, sw, Kw, !0)
      })), (0, ow.useEffect)((() => () => {
        clearInterval(vw.current), vw.current = null;
        for (const dw of ww.current) clearTimeout(dw.removeTimeout)
      }), []), (0, DK.g)(ww.current.some((ww => ww.isMessage))), (0, Hw.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: ww.current.map((ww => {
          const {
            id: dw,
            content: xw,
            bs: sw,
            Ds: Kw,
            angle: ow
          } = ww;
          return ww.pos || (ww.pos = function(ww, dw) {
            const xw = 50 / (ww ** .7 * .35);
            return {
              x: xw * Math.sin(dw),
              y: -xw * Math.cos(dw)
            }
          }(sw, ow)), (0, Hw.jsx)(PK, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Kw,
            enterActiveStyle: {
              transform: `translate(${ww.pos.x}vw, ${ww.pos.y}vh)`,
              transition: `transform ${Kw}ms ease-out`
            },
            children: (0, Hw.jsx)("div", {
              children: (0, Hw.jsx)(Cw.c, {
                text: xw
              })
            })
          }, dw)
        }))
      })
    }));

    function PK(ww) {
      let {
        children: dw,
        className: xw,
        classNames: sw,
        timeout: Kw,
        enterActiveStyle: vw
      } = ww;
      const [Ow, Ww] = (0, ow.useState)(!1), [Sw, Cw] = (0, ow.useState)(!1), bw = (0, ow.useRef)(null);
      return (0, ow.useEffect)((() => {
        Ww(!0)
      }), []), (0, Hw.jsx)(bK.e, {
        className: xw,
        classNames: sw || xw,
        in: Ow,
        timeout: Kw,
        nodeRef: bw,
        onEntering: () => {
          Cw(!0)
        },
        children: (0, ow.cloneElement)(dw, {
          ref: bw,
          style: Sw && vw || void 0
        })
      })
    }
    var yK = xw(42888);

    function EK() {
      var ww, dw;
      const xw = (0, Fw.k)("health"),
        sw = null !== (ww = null === (dw = (0, Iw.l)("_spectatorHud")) || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null;
      return (0, Hw.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Hw.jsx)(yK.e, {
          placement: "statBars"
        }), (0, Hw.jsx)(fK, {
          actualValue: xw.shield,
          maxValue: xw.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Hw.jsx)(fK, {
          actualValue: xw.health,
          maxValue: xw.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Kw = xw.health, ow = xw.maxHealth, null !== Kw && null !== ow && ow > 0 && Kw > 0 && Math.ceil(Kw) < .2 * ow && (0, Hw.jsx)(JK, {
            health: xw.health
          }, null !== sw && void 0 !== sw ? sw : ""))
        })]
      });
      var Kw, ow
    }

    function fK(ww) {
      let {
        actualValue: dw,
        maxValue: xw,
        hideAtValue: sw,
        icon: Kw,
        className: ow,
        outline: vw
      } = ww;
      return (0, Jw.h)(), null === dw || null === xw || dw === sw || xw === sw ? null : (0, Hw.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, Hw.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Hw.jsx)("div", {
            className: `BottomScreenStatBar ${ow}`,
            style: {
              transform: `scaleX(${Math.max(dw/xw,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Hw.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Hw.jsx)(hw.b, {
              name: Kw
            }), ` ${Math.ceil(dw)}/${xw}`]
          })]
        }), vw]
      })
    }

    function JK(ww) {
      let {
        health: dw
      } = ww;
      const [xw, sw] = (0, ow.useState)({
        health: dw,
        hits: 0
      });
      return dw !== xw.health && sw({
        health: dw,
        hits: dw < xw.health ? xw.hits + 1 : xw.hits
      }), (0, Hw.jsx)("div", {
        className: "LowHealthOutline"
      }, xw.hits)
    }
    var pK = xw(39867),
      TK = xw(7621),
      UK = xw(122),
      iK = xw(1649),
      aK = xw(6302),
      AK = xw(2053),
      jK = xw(1838),
      hK = xw(7004),
      qK = xw(4219),
      uK = xw(2849),
      rK = xw(3229),
      lK = xw(125),
      kK = xw(7081),
      QK = xw(879);

    function RK(ww, dw) {
      let {
        shownName: xw,
        lifeformType: sw
      } = ww;
      return null !== xw ? xw : null !== sw ? dw(`lifeform:${(0,zw.od)(sw)}`) : null
    }
    var zK = xw(5282),
      eK = xw(5275),
      GK = xw(7184),
      FK = xw(5312),
      ZK = xw(5894),
      XK = xw(40069),
      BK = xw(1473),
      LK = xw(5863);

    function gK(ww) {
      let {
        config: dw,
        track: xw,
        xp: sw,
        tileState: Kw
      } = ww;
      const {
        t: ow
      } = (0, Pw.I)(), vw = (0, BK.b)().userContext.getOwnedCosmeticPacks(), Ww = (0, FK.m)(dw, sw), Sw = (0, FK.n)(dw, sw), Cw = Ww < dw.tierCount ? Ww + 1 : null, bw = Math.min(4, dw.tierCount), mw = Math.max(1, Math.min(Ww - 1, dw.tierCount - bw + 1)), Dw = null !== Cw ? Cw - mw : Ww - mw, Yw = null !== Cw && Cw > mw ? Cw - mw : Dw + 1, tw = Sw.xpForNextTier - Sw.xpIntoTier, Mw = Sw.xpForNextTier > 0 ? Sw.xpIntoTier / Sw.xpForNextTier : 1, nw = {
        "--road-cols": bw,
        "--road-fill": Dw,
        "--road-chip": Yw
      }, Vw = [];
      for (let Ow = 0; Ow < bw; Ow++) Vw.push(mw + Ow);
      return (0, Hw.jsxs)("div", {
        className: "SeasonPassRoad",
        style: nw,
        children: [(0, Hw.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Hw.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Hw.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), Vw.map((ww => (0, Hw.jsxs)("div", {
            className: Ow()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: ww === Cw,
              SeasonPassRoadColumnAhead: null !== Cw && ww > Cw
            }),
            children: [(0, Hw.jsx)(ZK.i, {
              reward: (0, FK.h)(dw, {
                tier: ww,
                track: xw
              }),
              tileState: Kw(ww),
              track: xw,
              size: "small",
              ownedSuperGems: (0, LK.i)(dw, {
                tier: ww,
                track: xw
              }, vw)
            }), (0, Hw.jsx)(XK.c, {
              tier: ww,
              state: ww === Cw ? "earning" : ww <= Ww ? "reached" : "locked",
              progress: Mw,
              size: "small"
            })]
          }, ww))), null !== Cw && (0, Hw.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: ow("seasonPass:xpToGo", {
              xp: tw
            })
          })]
        }), mw + bw - 1 < dw.tierCount && (0, Hw.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", dw.tierCount]
        })]
      })
    }
    var wo = xw(5266);
    const xo = (0, ow.memo)((function() {
      const {
        t: ww
      } = (0, Pw.I)(), dw = (0, GK.d)(), xw = (0, eK.m)("listen");
      if (null === dw || dw.seasonPassRoomXp <= 0) return null;
      const sw = "loaded" === xw.status ? xw.view : null,
        Kw = sw ? sw.config : (0, wo.b)(),
        ow = eK.d.getProvisionalXp(dw),
        vw = dw.seasonPassLifeXp > 0 ? ww("seasonPass:xpThisLife", {
          xp: dw.seasonPassLifeXp
        }) : ww("seasonPass:xpSinceJoined", {
          xp: dw.seasonPassRoomXp
        }),
        Ow = sw ? (0, zK.l)(sw) : null;
      return (0, Hw.jsxs)(iK.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Hw.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [vw, Ow && (0, Hw.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Hw.jsx)(hw.b, {
              name: "angles-up"
            }), " ", ww("seasonPass:xpBoostMultiplier", {
              multiplier: Ow.multiplier
            })]
          })]
        }), Kw && null !== ow && (0, Hw.jsx)(so, {
          config: Kw,
          view: sw,
          xp: ow
        })]
      })
    }));

    function so(ww) {
      var dw;
      let {
        config: xw,
        view: sw,
        xp: Kw
      } = ww;
      const ow = null !== sw && void 0 !== sw && sw.state.hasHyperRank ? "hyper" : "free",
        vw = sw ? {
          ...sw.state,
          xp: Math.max(Kw, sw.state.xp)
        } : null;
      return (0, Hw.jsx)(gK, {
        config: xw,
        track: ow,
        xp: null !== (dw = null === vw || void 0 === vw ? void 0 : vw.xp) && void 0 !== dw ? dw : Kw,
        tileState: ww => vw ? (0, zK.q)(xw, vw, {
          tier: ww,
          track: ow
        }) : "locked"
      })
    }
    var Ko = xw(7016),
      oo = xw(7020),
      vo = xw(6488),
      Oo = xw(7274);

    function Wo() {
      const {
        isUiHiddenByPostMatch: ww
      } = (0, Vw.o)(["isUiHiddenByPostMatch"]), dw = !0 === (0, Oo.i)();
      return ww && dw && (0, vo.l)()
    }

    function So() {
      const [ww] = (0, Jw.d)();
      return ww > 925
    }
    const Co = "postMatchPlayInLobby";

    function Ho() {
      mw.m.Mb(Co, null)
    }
    var bo = xw(42891),
      mo = xw(6996),
      Do = xw(7265);

    function Yo(ww, dw) {
      return ww.left < dw.right && ww.right > dw.left
    }
    const to = `${Do.B}, .MiddleTextTop`;

    function co(ww, dw) {
      (0, ow.useLayoutEffect)((() => {
        const xw = ww.current,
          sw = null === xw || void 0 === xw ? void 0 : xw.firstElementChild;
        if (!dw || !xw || !sw) return;
        let Kw = 0,
          ow = null;
        const vw = () => {
            const {
              top: ww,
              bottom: dw,
              left: vw,
              right: Ow,
              height: Ww
            } = sw.getBoundingClientRect();
            ow = Ww;
            let Sw = 0;
            if (Vw.c.get("isTouchScreen") && window.matchMedia(Id.c).matches) {
              const sw = Vw.c.get("notchSize").top * window.innerHeight / 100;
              Sw = function(ww, dw, xw, sw) {
                if (!dw || !Yo(ww, dw) || ww.bottom <= dw.top || ww.top >= dw.bottom) return 0;
                const Kw = xw.filter((dw => Yo(ww, dw))).reduce(((ww, dw) => Math.max(ww, dw.bottom)), sw),
                  ow = Math.floor(ww.top - Kw - 4);
                return Math.max(0, Math.min(Math.ceil(ww.bottom - dw.top), ow))
              }({
                top: ww + Kw,
                bottom: dw + Kw,
                left: vw,
                right: Ow
              }, function() {
                const ww = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  dw = null === ww || void 0 === ww ? void 0 : ww.closest(".RightElements");
                if (!ww || !dw || "hidden" === getComputedStyle(ww).visibility && "hidden" !== getComputedStyle(dw).visibility) return null;
                const xw = (0, mo.b)(ww);
                return xw.height > 0 ? xw : null
              }(), function(ww) {
                var dw, xw;
                const sw = null !== (dw = null === (xw = ww.closest(".RespawnBackgroundScreen")) || void 0 === xw ? void 0 : xw.querySelectorAll(".BackButton")) && void 0 !== dw ? dw : [];
                return [...document.querySelectorAll(to), ...sw].map((ww => ww.getBoundingClientRect())).filter((ww => ww.height > 0))
              }(xw), sw)
            }
            Sw !== Kw && (Kw = Sw, xw.style.top = Sw > 0 ? -Sw + "px" : "")
          },
          Ow = new ResizeObserver((() => {
            sw.getBoundingClientRect().height !== ow && vw()
          }));
        Ow.observe(sw);
        let Ww = 0;
        const Sw = () => {
            vw(), cancelAnimationFrame(Ww), Ww = requestAnimationFrame((() => {
              Ww = requestAnimationFrame(vw)
            }))
          },
          Cw = (0, fx.m)(Sw),
          Hw = (0, mw.q)("appManagerUpdated|notchSize", Sw);
        return () => {
          cancelAnimationFrame(Ww), Ow.disconnect(), Cw(), Hw(), xw.style.top = ""
        }
      }), [ww, dw])
    }
    const Mo = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      no = {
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

    function Vo(ww) {
      const dw = (0, Hd.C)(ww);
      return null === dw ? (0, Hd.j)(ww) : no[dw]
    }
    const Io = (0, ow.memo)((function() {
      var ww, dw;
      const xw = (0, Jw.d)(),
        sw = (0, Yw.useNavigatePreserveSearch)(),
        {
          t: Kw
        } = (0, Pw.I)(),
        {
          loadingOverlayVisible: vw
        } = (0, Vw.o)(["loadingOverlayVisible"]),
        Ww = (0, Bw.w)(),
        [Cw, bw] = (0, ow.useState)(!1),
        [mw, tw] = (0, ow.useState)(!0),
        [Mw, nw] = (0, ow.useState)(null),
        Nw = (0, rw.e)();
      (0, Sw.h)(pd.d, Nw);
      const yw = (0, pd.x)(),
        Ew = (0, pd.q)(),
        fw = (0, bo.d)(),
        pw = (0, Iw.l)("respawnButtonText"),
        Tw = (0, Iw.l)("usePlayAgainButton"),
        Uw = (0, Iw.l)("useRespawnButton"),
        {
          gameNameWithVariation: iw
        } = (0, Fw.k)("connectedGame"),
        aw = (0, ow.useRef)(uK.c.get("secsToRespawn")),
        Aw = (0, ow.useRef)(Dw.gameBridge.latest("localPlayerAlive")),
        jw = (0, ow.useRef)(uK.c.get("secsToRespawn")),
        qw = (0, ow.useRef)(uK.c.get("autoRespawn")),
        uw = (0, ow.useRef)(null);
      (0, ow.useEffect)((() => () => {
        clearInterval(uw.current)
      }), []);
      const lw = (0, ow.useRef)(0),
        kw = (0, ow.useRef)(0),
        [Qw, Rw] = (0, ow.useState)(!1),
        [zw, ew] = (0, ow.useState)(!1),
        Gw = (0, ow.useRef)(!1),
        Zw = (0, ow.useRef)(null),
        Xw = ww => {
          Gw.current = ww, ew(ww), ww || (clearTimeout(Zw.current), Zw.current = null)
        };
      (0, ow.useEffect)((() => () => {
        clearTimeout(Zw.current)
      }), []);
      const Lw = (0, ow.useRef)(null),
        gw = (0, ow.useRef)(null),
        wd = (0, ow.useRef)(null),
        dd = (0, ow.useRef)(null);
      co(dd, Cw), (0, Iw.j)("secsToRespawn", (ww => {
        console.log("Received new secsToRespawn with", ww, "and current canRespawn value of ", qw.current), jw.current = ww, od()
      })), (0, Iw.j)("autoRespawn", (ww => {
        console.log("Received autorespawn", ww, "current canRespawn value of ", aw.current), qw.current = ww, od()
      }));
      const xd = ww => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", ww), ww || lw.current++, Aw.current = ww, od()
      };
      (0, Fw.e)("localPlayerAliveSet", xd), (0, Sw.h)(qK.C, (ww => {
        "connected" === ww && !Aw.current && qw.current && aw.current <= 0 && (kw.current = 0, Od())
      })), (0, Sw.h)(Co, (() => {
        Aw.current || qw.current || !uK.c.get("useRespawnButton") || (Xw(!0), vd(1e3 * Math.max(aw.current, 0)), aw.current <= 0 && Od())
      })), (0, ow.useEffect)((() => {
        const ww = Dw.gameBridge.latest("localPlayerAlive");
        ww === Aw.current ? (console.log("Updating respawn component from initial mount"), od()) : xd(ww)
      }), []), (0, ow.useEffect)((() => {
        if (Cw) return Vw.c.set({
          deathScreenShown: !0
        }), () => {
          Vw.c.set({
            deathScreenShown: !1
          })
        }
      }), [Cw]), (0, ow.useEffect)((() => {
        if (Cw) {
          Rw(!1);
          const ww = setTimeout((() => {
            Rw(!0)
          }), 600);
          return () => {
            clearTimeout(ww)
          }
        }
        return () => {}
      }), [Cw]);
      (0, Fw.e)("kill", (ww => {
        let {
          killer: dw,
          victim: xw,
          withItem: sw
        } = ww;
        if (!xw.local) return;
        const ow = ((ww, dw) => {
          if (ww.local) {
            const ww = Mo[dw];
            return ww ? Kw(ww) : null
          }
          const xw = RK(ww, Kw);
          return xw ? Kw("respawnPage:killedBy", {
            name: xw
          }) : null
        })(dw, sw);
        ow && nw({
          text: ow,
          deathCount: Aw.current ? lw.current + 1 : lw.current
        })
      }));
      const sd = () => {
          Cw && qw.current && Aw.current && Qw && bw(!1)
        },
        Kd = Cw && qw.current && Aw.current && Qw && !vw;
      (0, Sw.h)("usedKeyboard", (() => {
        sd()
      })), (0, oo.b)("respawn", Kd, sd);
      const od = () => {
          tw(jw.current >= 3 || !qw.current), Aw.current ? (clearInterval(uw.current), uw.current = null, Gw.current && Xw(!1), qw.current && !(0, pd.h)() ? Nw() : bw(!1)) : (bw(!0), aw.current = jw.current, Nw(), console.log("Running respawn stats updated", qw.current, aw.current), qw.current && aw.current <= 0 && Od(), clearInterval(uw.current), aw.current > 0 && (uw.current = setInterval((() => {
            aw.current = Math.max(aw.current - 1, 0), Nw(), aw.current <= 0 && (clearInterval(uw.current), uw.current = null, (uK.c.get("autoRespawn") || Gw.current) && Od())
          }), 1e3)))
        },
        vd = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          Gw.current && (clearTimeout(Zw.current), Zw.current = setTimeout((() => {
            Gw.current && !Aw.current && Xw(!1)
          }), 5e3 + ww))
        },
        Od = () => {
          if (Date.now() - kw.current > 1e3) {
            const ww = () => {
              Dw.gameBridge.send("respawn", null), kw.current = Date.now(), vd()
            };
            uK.c.get("autoRespawn") ? ww() : (clearTimeout(Zw.current), Zw.current = null, (0, jK.nb)((() => {
              ww()
            }), "video_respawn"))
          } else vd()
        },
        Wd = (0, ow.useMemo)((() => {
          var ww;
          return null === (ww = (0, lK.k)(iw)) || void 0 === ww ? void 0 : ww.otherGameLinksOnRespawnPage
        }), [iw]),
        Sd = 0 === aw.current,
        Hd = (null === Mw || void 0 === Mw ? void 0 : Mw.deathCount) === lw.current ? Mw.text : null,
        bd = Wo(),
        md = !1 === (0, Oo.i)(),
        Dd = null === (0, Iw.l)("postMatchReport"),
        [Yd, td] = (0, ow.useState)(!1),
        [cd, Md] = (0, ow.useState)(bd);
      cd !== bd ? (Md(bd), td(!bd && Dd)) : Yd && Cw && td(!1), (0, ow.useEffect)((() => {
        if (!Yd) return;
        const ww = setTimeout((() => {
          td(!1)
        }), 3e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Yd]);
      const nd = bd || Yd && !Cw && !Aw.current || zw,
        Vd = (Cw && mw || nd) && !vw,
        Id = function(ww, dw) {
          const {
            isUiHiddenByPostMatch: xw
          } = (0, Vw.o)(["isUiHiddenByPostMatch"]), sw = Wo(), [Kw, vw] = (0, ow.useState)(!1), [Ow, Ww] = (0, ow.useState)(!1);
          !Kw && ww && sw && vw(!0), !Ow || Kw && !xw ? Kw && Ow && !ww && vw(!1) : Ww(!1);
          const Sw = Kw && !xw && !Ow && !dw;
          return (0, ow.useEffect)((() => {
            if (!Sw) return;
            const ww = setTimeout((() => {
              Ww(!0)
            }), 1e4);
            return () => {
              clearTimeout(ww)
            }
          }), [Sw]), Kw
        }(Vd, vw),
        Nd = (0, Cd.l)(Vo),
        Pd = Ww && Kd && null !== (ww = null === (dw = (0, Xd.g)()) || void 0 === dw ? void 0 : dw.getBoundButton("menuConfirm")) && void 0 !== ww ? ww : null,
        yd = (ww, dw) => Kw("respawnPage:actionInSeconds", {
          action: ww,
          seconds: dw
        }),
        Ed = ww => Sd ? ww : yd(ww, aw.current),
        fd = ww => {
          const dw = jw.current;
          return (0, Hw.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": dw > 0 ? yd(ww, dw) : ww,
            children: (0, Hw.jsx)("span", {
              children: Ed(ww)
            })
          })
        },
        Jd = (0, Hw.jsxs)(Hw.Fragment, {
          children: [null === Pd && (Aw.current ? Kw("respawnPage:pressAnywhereToContinue") : Sd ? Kw("respawnPage:respawning") : Ed(Kw("general:respawn"))), null !== Pd && (0, Hw.jsx)(Ko.b, {
            text: Kw("controller:screensPressToContinue", {
              button: Ko.f
            }),
            glyph: Pd,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, Hw.jsx)(pK.c, {
        showing: Cw && !zw,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, Hw.jsx)(hK.d, {
          show: Cw || nd,
          className: Ow()({
            RespawnFramingPostMatch: nd,
            RespawnBannerTail: nd && !bd,
            RespawnOverGameResults: md
          }),
          "data-holds-camera-keeper": "",
          children: (0, Hw.jsxs)(TK.d, {
            close: sd,
            escDoesExit: Aw.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: qw.current || vw || zw ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, QK.is99NightsCrazyGamesBundle)() && (0, Hw.jsx)(AK.c, {
              onClick: rK.f,
              children: Kw("homePage:backToGames")
            }), (0, Hw.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: sd,
              children: [(0, Hw.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, Hw.jsx)("div", {
                  ref: gw,
                  className: "RespawnSideSquareBannerDiv",
                  children: xw[0] > 925 && (0, vo.l)() && (0, Hw.jsx)(aK.b, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: gw
                    },
                    showing: Vd,
                    covered: Nd,
                    coverPausesRefresh: !0,
                    keepsAd: Id,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, Hw.jsx)("div", {
                  ref: dd,
                  className: "RespawnMainContent",
                  children: (0, Hw.jsxs)(iK.e, {
                    level: 3,
                    surface: "page",
                    className: Ow()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: Ww
                    }),
                    children: [qw.current && (null === yw || void 0 === yw ? void 0 : yw({
                      secondsLeft: aw.current,
                      totalSeconds: jw.current,
                      alive: Aw.current,
                      showing: Cw,
                      status: Jd
                    })), qw.current && !yw && (0, Hw.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, Hw.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, Hw.jsx)(hw.b, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), Kw("respawnPage:youDied")]
                      }), (0, Hw.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: Jd
                      }), Hd && (0, Hw.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: Hd
                      })]
                    }), !qw.current && (Td = (0, Hw.jsxs)(Hw.Fragment, {
                      children: [(0, Hw.jsxs)("div", {
                        className: Ow()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !Wd
                        }),
                        children: [Tw && (0, Hw.jsx)(AK.m, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: fw,
                          disabled: !Sd || !Qw,
                          touchPressOn: "pointerup",
                          children: fd(Kw("respawnPage:playAgain"))
                        }), Uw && (0, Hw.jsx)(AK.f, {
                          className: "RespawnPageButton",
                          onClick: Od,
                          padDefaultFocus: !Tw,
                          padBack: "sessionBasedGame:stayInLobby" === pw,
                          disabled: !Sd || !Qw,
                          touchPressOn: "pointerup",
                          children: fd(Kw(pw))
                        }), !(0, QK.is99NightsCrazyGamesBundle)() && (0, Hw.jsx)(AK.P, {
                          className: "RespawnPageButton",
                          onClick: rK.f,
                          disabled: !Sd || !Qw,
                          touchPressOn: "pointerup",
                          children: fd(Kw("respawnPage:exitGame"))
                        })]
                      }), Wd && (0, Hw.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, Hw.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: Kw("respawnPage:orTry")
                        }), (0, Hw.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: Wd.map((ww => (0, Hw.jsx)(kK.i, {
                            source: {
                              type: "game",
                              gameNameWithVariation: ww
                            },
                            disabled: !Sd || !Qw,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, Vw.k)("inGameReplay"), sw((0, UK.c)(ww))
                            }
                          }, ww)))
                        })]
                      })]
                    }), Ew ? Ew(Td, Cw) : Td), Cw && (0, Hw.jsx)(xo, {})]
                  })
                }), (0, Hw.jsx)("div", {
                  ref: wd,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, Hw.jsx)("div", {
                ref: Lw,
                className: "RespawnBottom",
                children: (0, vo.l)() && (0, Hw.jsx)(aK.b, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: Lw
                  },
                  showing: Vd,
                  covered: Nd,
                  coverPausesRefresh: !0,
                  keepsAd: Id,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var Td
    }));

    function No(ww) {
      let {
        children: dw
      } = ww;
      return (0, Fw.j)("connectedGame", (ww => ww.replay)) ? null : (0, ow.createElement)(ow.Fragment, null, dw)
    }
    var Po = xw(40106),
      yo = xw(1878),
      Eo = xw(10769),
      fo = xw(10761),
      Jo = xw(10756);

    function po(ww) {
      let {
        children: dw
      } = ww;
      return (0, Hw.jsx)("div", {
        className: "PostMatchTitleBand",
        children: dw
      })
    }

    function To(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        report: sw,
        winningGroup: Kw
      } = dw;
      if ("victory" === dw.result) return (0, Hw.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: xw("postMatch:victory")
      });
      const ow = (0, Eo.s)(dw),
        vw = null !== ow && void 0 !== ow ? ow : dw.winners[0];
      var Ow;
      if ("teamWin" === sw.outcome && void 0 !== Kw && void 0 === ow) return (0, Hw.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, Hw.jsx)(fo.o, {
          report: sw,
          group: Kw
        }), " ", xw(void 0 === (null === (Ow = sw.teamLabels) || void 0 === Ow ? void 0 : Ow[Kw.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === sw.outcome && void 0 !== vw) {
        const ww = xw("postMatch:playerWins", {
          name: vw.name
        });
        return (0, Hw.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Uo(ww),
          children: ww
        })
      }
      return (0, Hw.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: xw("draw" === sw.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Uo(ww) {
      return {
        "--nameChars": Math.max([...ww].length, 1)
      }
    }

    function io(ww) {
      let {
        report: dw,
        skip: xw
      } = ww;
      const sw = (0, Fw.k)("players"),
        Kw = (0, ow.useMemo)((() => {
          var ww;
          return (0, Eo.g)(dw, null !== (ww = sw.localId) && void 0 !== ww ? ww : null)
        }), [dw, sw.localId]),
        vw = Wo(),
        Ww = So();
      return (0, Hw.jsx)(TK.d, {
        close: xw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Ow()("PostMatchScreen", "PostMatchTitleScreen", `Result-${Kw.result}`, {
          WithBanners: vw,
          WithSideBanner: vw && Ww
        }),
        cameraKeeper: !0,
        children: (0, Hw.jsx)(po, {
          children: (0, Hw.jsx)(To, {
            view: Kw
          })
        })
      })
    }
    var ao = xw(42896),
      Ao = xw(40122),
      jo = xw(7277);
    const ho = (0, ow.lazy)((() => (0, yo.c)(Promise.all([xw.e(326), xw.e(325)]).then((() => xw(55116))), (ww => ww.PostMatchWinners)))),
      qo = (0, ow.memo)((function() {
        var ww;
        const dw = (0, Iw.l)("postMatchReport"),
          xw = (0, Oo.i)(),
          sw = (0, Po.e)(),
          Kw = !0 === xw && !sw,
          [vw, Ow] = (0, ow.useState)(null),
          {
            isUiHidden: Ww
          } = (0, Vw.o)(["isUiHidden"]),
          Sw = null !== dw && Kw && vw !== dw.matchKey && !Ww,
          Cw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.matchKey) && void 0 !== ww ? ww : null,
          bw = (0, ow.useRef)({
            key: null,
            at: 0
          });
        null !== Cw && bw.current.key !== Cw && (bw.current = {
          key: Cw,
          at: performance.now()
        });
        const mw = (0, Iw.l)("postMatchLobby"),
          Dw = (0, ow.useRef)({
            lobby: null,
            at: 0
          });
        Dw.current.lobby !== mw && (Dw.current = {
          lobby: mw,
          at: performance.now()
        }), (0, ow.useEffect)((() => {
          null === Cw ? (0, Oo.e)() : (0, Oo.b)(Cw)
        }), [Cw]), (0, ow.useEffect)((() => {
          null !== Cw && void 0 !== xw && (0, Oo.g)(Cw, xw)
        }), [Cw, xw]), (0, Ao.s)(Sw), (0, Ao.b)(Sw);
        const {
          titleShowing: Yw,
          skip: tw
        } = function(ww, dw) {
          var xw;
          const sw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.matchKey) && void 0 !== xw ? xw : null,
            Kw = (0, ow.useRef)({
              key: null,
              at: 0
            });
          dw && null !== sw && Kw.current.key !== sw && (Kw.current = {
            key: sw,
            at: performance.now()
          });
          const vw = null !== ww && (0, Eo.q)(ww) && Kw.current.key === sw ? Kw.current.at + Eo.e : null,
            [Ow, Ww] = (0, ow.useState)(null),
            Sw = null !== vw && Ow !== vw && performance.now() < vw;
          return (0, ow.useEffect)((() => {
            if (null === vw || !Sw) return;
            const ww = setTimeout((() => {
              Ww(vw)
            }), Math.max(vw - performance.now(), 0));
            return () => {
              clearTimeout(ww)
            }
          }), [vw, Sw]), {
            titleShowing: Sw,
            skip: () => {
              Ww(vw)
            }
          }
        }(dw, Sw);
        return (0, Hw.jsxs)(pK.c, {
          showing: Sw,
          globallyUniqueKey: "PostMatchScreen",
          children: [Sw && null !== dw && Yw && (0, Hw.jsx)(io, {
            report: dw,
            skip: tw
          }), Sw && null !== dw && !Yw && (0, Hw.jsx)(ro, {
            report: dw,
            arrivedAt: bw.current.at,
            lobbyStartsAt: uo(mw, Dw.current.at),
            close: () => {
              Ow(dw.matchKey)
            }
          }, dw.matchKey)]
        })
      }));

    function uo(ww, dw) {
      if (null !== ww) return ww.neverStarts ? "never" : null === ww.startsInMs ? null : dw + ww.startsInMs
    }

    function ro(ww) {
      let {
        report: dw,
        arrivedAt: xw,
        lobbyStartsAt: sw,
        close: Kw
      } = ww;
      const vw = (0, Fw.k)("players"),
        Ww = (0, ow.useMemo)((() => {
          var ww;
          return (0, Eo.g)(dw, null !== (ww = vw.localId) && void 0 !== ww ? ww : null)
        }), [dw, vw.localId]),
        Sw = (0, ao.l)("number" === typeof sw ? sw : xw + 1e3 * dw.secsUntilLobby),
        Cw = "number" === typeof sw,
        [bw] = (0, ow.useState)((() => performance.now())),
        mw = (0, ow.useRef)({
          soon: Cw,
          at: 0
        });
      mw.current.soon !== Cw && (mw.current = {
        soon: Cw,
        at: performance.now()
      });
      const Dw = (0, Ao.l)(bw),
        Yw = (0, Ao.p)(mw.current.at),
        [tw, Mw] = (0, ow.useState)(!1),
        nw = Ww.advanced.length > 0,
        Iw = Wo(),
        Nw = So(),
        {
          isTouchScreen: Pw
        } = (0, Vw.o)(["isTouchScreen"]),
        yw = Ww.winners.length > 0 && !tw,
        Ew = (0, ow.useRef)(null),
        fw = (0, ow.useRef)(null);
      return function(ww, dw) {
        (0, ow.useEffect)((() => {
          const xw = ww.current,
            sw = dw.current;
          if (!xw || !sw || "undefined" === typeof ResizeObserver) return;
          const Kw = new ResizeObserver((() => {
            xw.style.setProperty("--postMatchHeaderSide", `${Math.floor(sw.getBoundingClientRect().height)}px`)
          }));
          return Kw.observe(sw, {
            box: "border-box"
          }), () => {
            Kw.disconnect()
          }
        }), [ww, dw])
      }(Ew, fw), (0, Hw.jsx)(TK.d, {
        close: Kw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Ow()("PostMatchScreen", `Result-${Ww.result}`, {
          WithBanners: Iw,
          WithSideBanner: Iw && Nw,
          TouchScreen: Pw
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Hw.jsxs)("div", {
          className: "PostMatchLayout",
          ref: Ew,
          children: [(0, Hw.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Hw.jsx)(Ro, {
              view: Ww
            }), yw && (0, Hw.jsx)(ow.Suspense, {
              fallback: null,
              children: (0, Hw.jsx)(ho, {
                view: Ww
              })
            }), (0, Hw.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: fw,
              children: ["never" !== sw && (0, Hw.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === sw ? (0, Hw.jsx)(Qo, {}) : (0, Hw.jsx)(ko, {
                  seconds: Sw
                })
              }), (0, Hw.jsx)(eo, {
                enabled: Dw,
                settled: Yw,
                close: Kw,
                inLobby: void 0 !== sw,
                startingSoon: Cw,
                advancedToggle: nw ? {
                  open: tw,
                  toggle: () => {
                    Mw(!tw)
                  }
                } : null
              }), (0, Hw.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: jo.c
              })]
            })]
          }), (0, Hw.jsx)(Jo.e, {
            report: dw,
            view: Ww,
            advancedOpen: tw
          })]
        })
      })
    }

    function ko(ww) {
      let {
        seconds: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)();
      return (0, Hw.jsx)(Hw.Fragment, {
        children: xw("postMatch:nextGameIn", {
          seconds: String(dw)
        })
      })
    }

    function Qo() {
      const {
        t: ww
      } = (0, Pw.I)();
      return (0, Hw.jsx)(Hw.Fragment, {
        children: ww("clientGameLobby:waiting")
      })
    }

    function Ro(ww) {
      var dw;
      let {
        view: xw
      } = ww;
      const {
        t: sw
      } = (0, Pw.I)(), {
        report: Kw,
        result: ow
      } = xw, vw = xw.winningGroup;
      return (0, Hw.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Hw.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: sw(Jo.d[ow])
        }), (0, Hw.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Kw.headline && (0, Hw.jsx)(Cw.c, {
            text: Kw.headline
          }), null === Kw.headline && void 0 !== vw && (0, Hw.jsxs)("span", {
            children: [(0, Hw.jsx)(fo.o, {
              report: Kw,
              group: vw
            }), " ", sw(void 0 === (null === (dw = Kw.teamLabels) || void 0 === dw ? void 0 : dw[vw.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Kw.headline && void 0 === vw && !Kw.teams && (0, Hw.jsx)(zo, {
            view: xw
          })]
        })]
      })
    }

    function zo(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        local: sw
      } = dw, Kw = dw.rows.filter((ww => !0 !== ww.left)), ow = Kw.find((ww => ww.won)), vw = Kw.filter((ww => !ww.isLocal));
      if (null !== sw && sw.won) {
        var Ow, Ww;
        if (2 === Kw.length) return (0, Hw.jsx)("span", {
          children: xw("postMatch:youBeat", {
            name: null !== (Ow = null === (Ww = vw[0]) || void 0 === Ww ? void 0 : Ww.name) && void 0 !== Ow ? Ow : ""
          })
        });
        if (Kw.length < 2) return null
      }
      return null !== sw && Kw.length > 2 && (0, Eo.k)(dw.report) ? (0, Hw.jsxs)("span", {
        children: [xw("postMatch:yourPlace", {
          place: String((0, Eo.m)(sw)),
          count: String(dw.rows.length)
        }), !sw.won && void 0 !== ow && ` \xb7 ${xw("postMatch:playerWins",{name:ow.name})}`]
      }) : void 0 !== ow ? (0, Hw.jsx)("span", {
        children: xw("postMatch:playerWins", {
          name: ow.name
        })
      }) : null
    }

    function eo(ww) {
      let {
        enabled: dw,
        settled: xw,
        close: sw,
        inLobby: Kw,
        startingSoon: ow,
        advancedToggle: vw
      } = ww;
      const {
        t: Ow
      } = (0, Pw.I)(), Ww = (0, bo.d)(), Sw = (0, Iw.l)("usePlayAgainButton");
      return (0, Hw.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== vw && (0, Hw.jsxs)(AK.h, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: vw.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: vw.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Hw.jsx)(hw.b, {
            name: vw.open ? "arrow-left" : "list"
          }), " ", Ow(vw.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), ow && (0, Hw.jsx)(AK.m, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            xw && (Ho(), sw())
          },
          analyticsClick: xw ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !dw,
          touchPressOn: "pointerup",
          children: Ow("postMatch:playInLobby")
        }), !ow && (0, Hw.jsx)(AK.f, {
          className: "PostMatchAction",
          onClick: () => {
            xw && (Kw && Ho(), sw())
          },
          analyticsClick: xw ? {
            id: "post_match.stay",
            value: Kw ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Sw,
          padBack: !Kw,
          disabled: !dw,
          touchPressOn: "pointerup",
          children: Ow("sessionBasedGame:stayInLobby")
        }), !ow && Sw && (0, Hw.jsx)(AK.m, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: xw ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            xw && Ww()
          },
          disabled: !dw,
          touchPressOn: "pointerup",
          children: Ow("respawnPage:playAgain")
        }), (0, QK.is99NightsCrazyGamesBundle)() ? (0, Hw.jsx)(AK.c, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            dw && xw && (0, rK.f)()
          },
          padDestructive: !0,
          children: Ow("homePage:backToGames")
        }) : (0, Hw.jsx)(AK.P, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: xw ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            xw && (0, rK.f)()
          },
          disabled: !dw,
          touchPressOn: "pointerup",
          children: Ow("respawnPage:exitGame")
        })]
      })
    }
    xw(39819);
    var Go = xw(42899),
      Fo = xw(42903),
      Zo = xw(39806),
      Xo = xw(39810);
    const Bo = (0, ow.memo)((function() {
      var ww;
      const {
        isTouchScreen: dw,
        clientEscMenuOptions: xw,
        scriptedCameraFacing: sw,
        crosshairShownOverride: Kw,
        crosshairGameView: vw
      } = (0, Vw.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Ow = (0, Iw.l)("gunshotOrigin"), Ww = (0, ow.useRef)(null), Cw = (0, ow.useRef)(!1), [bw, mw] = (0, ow.useState)(Lo);
      (0, Sw.h)("cameraZoomSet", mw), (0, ow.useEffect)((() => {
        mw(Lo())
      }), []);
      const Dw = (0, Fw.k)("heldItemAim"),
        Yw = (0, sx.j)(),
        tw = (0, Iw.l)("_spectatorHud"),
        Mw = null !== (ww = null === tw || void 0 === tw ? void 0 : tw.watchingId) && void 0 !== ww ? ww : null,
        nw = !0 === (null === tw || void 0 === tw ? void 0 : tw.close),
        Nw = null === tw || void 0 === tw ? void 0 : tw.viewedCrosshair,
        Pw = null === tw || void 0 === tw ? void 0 : tw.holdsGun,
        yw = (0, ow.useMemo)((() => function(ww, dw) {
          if (null === ww || void 0 === ww || null === ww.watchingId || !ww.close) return null;
          const xw = void 0 === ww.viewedCrosshair ? null : (0, xx.d)(ww.viewedCrosshair);
          return {
            settings: null !== xw && void 0 !== xw ? xw : dw,
            gun: !0 === ww.holdsGun
          }
        }({
          watchingId: Mw,
          close: nw,
          viewedCrosshair: Nw,
          holdsGun: Pw
        }, Yw)), [Mw, nw, Nw, Pw, Yw]),
        Ew = null === yw ? Dw.gun : yw.gun,
        fw = null === yw ? Yw : yw.settings,
        Jw = (0, ow.useRef)(fw);
      Jw.current = fw;
      const pw = (0, ow.useRef)(!0);
      pw.current = null === yw;
      const [Tw, Uw] = (0, ow.useState)(!1);
      (0, ow.useEffect)((() => (0, Fo.h)("crosshairAccuracy", ov)), []), (0, Sw.h)("mouseState", (ww => {
        var dw;
        let {
          isDown: xw
        } = ww;
        const sw = xw && pw.current;
        Cw.current = sw, null === (dw = Ww.current) || void 0 === dw || dw.call(Ww, sw), "shapes" === Jw.current.style && Uw(sw)
      }));
      const iw = (0, Zo.g)(dw, xw.touchActionButtons),
        aw = (0, Go.b)(vw, Kw);
      if (null !== yw) {
        if (!1 === aw) return null
      } else {
        if (!(null !== aw && void 0 !== aw ? aw : (0, Go.f)(Dw, bw > 1, iw, Ow))) return null;
        if ("movement" === sw || "cursor" === sw) return null
      }
      return (0, Hw.jsxs)(Hw.Fragment, {
        children: [Ew && (0, Hw.jsx)(Sv, {
          custom: fw.forGuns && "shapes" === fw.style ? fw : null,
          touch: dw,
          watched: null !== yw
        }), !Ew && (0, Hw.jsx)(Xo.d, {
          settings: fw,
          touch: dw,
          pressRef: Ww,
          pressed: "shapes" === fw.style ? Tw : Cw.current
        })]
      })
    }));

    function Lo() {
      return Dw.gameBridge.lookup("cameraZoom", null)
    }
    const go = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      wv = {
        current: null
      },
      dv = {
        current: null
      };
    let xv = 0,
      sv = 0,
      Kv = !1;

    function ov(ww) {
      sv = ww, go[0].current || wv.current || dv.current ? Wv(vv()) : xv = ww
    }

    function vv() {
      return Kv ? 0 : sv
    }

    function Ov(ww) {
      return ((0, Go.c)(ww) - (0, Go.c)(0)) * window.innerHeight / 100
    }

    function Wv(ww) {
      var dw;
      if (null === (dw = dv.current) || void 0 === dw || dw.call(dv, Ov(ww)), go[0].current) {
        const dw = `${(0,Go.c)(ww)}vh`;
        go[0].current.style.transform = `translateX(calc(0px - ${dw}))`, go[1].current.style.transform = `translateX(calc(0px + ${dw}))`, go[2].current.style.transform = `translateY(calc(0px - ${dw}))`, go[3].current.style.transform = `translateY(calc(0px + ${dw}))`
      }
      wv.current && (wv.current.style.filter = `blur(${Math.round(ww/10)}px)`)
    }

    function Sv(ww) {
      let {
        custom: dw,
        touch: xw,
        watched: sw
      } = ww;
      const Kw = (0, Sw.j)("aimingOverlay", "none"),
        vw = "1.2vh",
        Ow = "0.3vh";
      (0, ow.useEffect)((() => {
        xv && !Kv && Wv(xv)
      }), []);
      const Ww = (0, ow.useRef)(null !== dw),
        Cw = (0, ow.useRef)(!1);
      return (0, ow.useLayoutEffect)((() => {
        var ww;
        (Kv = sw, dw) ? null === (ww = dv.current) || void 0 === ww || ww.call(dv, Ov(vv())): (Ww.current || sw || Cw.current) && Wv(vv());
        Ww.current = null !== dw, Cw.current = sw
      }), [dw, sw]), (0, ow.useLayoutEffect)((() => () => {
        Kv = !1
      }), []), (0, Hw.jsxs)(Hw.Fragment, {
        children: ["sniper" === Kw && (0, Hw.jsxs)("div", {
          ref: wv,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Hw.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Hw.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Hw.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Hw.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Hw.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Kw ? 0 : 1
          },
          children: [dw && (0, Hw.jsx)(Xo.d, {
            settings: dw,
            touch: xw,
            spreadRef: dv
          }), !dw && (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vw,
                height: Ow,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: go[0]
            }), (0, Hw.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vw,
                height: Ow,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: go[1]
            }), (0, Hw.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ow,
                height: vw,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: go[2]
            }), (0, Hw.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ow,
                height: vw,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: go[3]
            })]
          })]
        })]
      })
    }
    const Cv = [{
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
      Hv = [{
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
      bv = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      mv = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Dv = (0, ow.memo)((function() {
        const ww = (0, ow.useRef)(null),
          dw = (0, ow.useRef)(null);

        function xw(xw) {
          var sw;
          let {
            Ov: Kw,
            screenPos: ow
          } = xw;
          const vw = ww.current;
          null === (sw = dw.current) || void 0 === sw || sw.cancel(), vw.classList.remove("HitmarkerCrit"), ow ? (vw.style.left = `${ow.x}%`, vw.style.top = `${ow.y}%`) : (vw.style.left = "50%", vw.style.top = "50%"), vw.style.rotate = 16 * (Math.random() - .5) + "deg", Kw && vw.classList.add("HitmarkerCrit");
          const Ow = vw.animate(Kw ? Hv : Cv, Kw ? mv : bv);
          dw.current = Ow, Ow.onfinish = () => {
            vw.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Sw.h)("localGunHitmarker", (ww => {
          let {
            Ov: dw
          } = ww;
          xw({
            Ov: dw
          })
        })), (0, Sw.h)("yourAttackHit", (ww => {
          let {
            Ov: dw,
            screenPos: sw
          } = ww;
          xw({
            Ov: dw,
            screenPos: Vw.c.get("isTouchScreen") ? sw : void 0
          })
        })), (0, Sw.h)("sendHitmarker", (ww => {
          let {
            Ov: dw,
            screenPos: sw
          } = ww;
          xw({
            Ov: dw,
            screenPos: sw
          })
        })), (0, Hw.jsxs)("div", {
          ref: ww,
          className: "Hitmarker",
          children: [(0, Hw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Hw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Hw.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Hw.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var Yv = xw(13484);

    function tv() {
      const ww = (0, ow.useRef)(!0);
      return (0, Sw.h)("localBlockMined", (() => {
        Lx.h.play("blockMined")
      })), (0, Sw.h)("yourAttackHit", (0, Yv.h)((() => {
        Lx.h.play("hitLanded")
      }))), (0, Sw.h)("localGunHitmarker", (() => {
        Lx.h.play("hitLanded")
      })), (0, Sw.h)("damagedByOtherPlayer", (0, Yv.h)((() => {
        Lx.h.play("damageTaken")
      }))), (0, Fw.e)("localPlayerAliveSet", (dw => {
        !dw && ww.current && Lx.h.play("death"), ww.current = dw
      })), null
    }
    var cv = xw(5066),
      Mv = xw.n(cv),
      nv = xw(2880),
      Vv = xw(2872),
      Iv = xw(6864),
      Nv = xw(39904),
      Pv = xw(2470);
    const yv = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      Ev = yv[4];

    function fv(ww, dw) {
      const {
        top: xw
      } = ww.getBoundingClientRect(), sw = [], Kw = ww => {
        const dw = sw.filter((dw => dw <= ww));
        return dw.length > 0 ? Math.max(...dw) : null
      };
      for (const Ow of null !== (ow = null === (vw = ww.querySelector(".TextFromServer")) || void 0 === vw ? void 0 : vw.children) && void 0 !== ow ? ow : []) {
        var ow, vw;
        for (const ww of Ow.getClientRects()) {
          if (0 === ww.width) continue;
          const ow = ww.bottom - xw;
          if (ow > dw) return Kw(ow - ww.height / 2);
          sw.push(ow)
        }
      }
      return Kw(dw)
    }

    function Jv(ww, dw, xw) {
      ww.style[dw] !== xw && (ww.style[dw] = xw)
    }

    function pv(ww) {
      const dw = ww.querySelector(".RightInfoDivInner"),
        xw = ww.parentElement,
        sw = xw.parentElement;
      let Kw = 0,
        ow = 0,
        vw = !1,
        Ow = 0,
        Ww = 0,
        Sw = null,
        Cw = 0,
        Hw = 0,
        bw = 0,
        mw = "",
        Dw = 0,
        Yw = [],
        tw = null,
        Mw = null,
        nw = null;
      const Vw = () => dw.getBoundingClientRect().height,
        Iw = dw => {
          Kw = dw, ww.toggleAttribute("data-gaps", Kw > 0), ww.toggleAttribute("data-tight", Kw >= 2), ww.toggleAttribute("data-no-lead", Kw >= 5), ww.toggleAttribute("data-no-gaps", Kw >= 6), Kw >= 2 ? ww.style.setProperty("--tight-line-height", String(yv[Kw])) : ww.style.removeProperty("--tight-line-height")
        },
        Nw = () => dw.hasAttribute("data-ranks"),
        Pw = () => {
          Kw < 2 ? xw.style.removeProperty(td.d) : xw.style.setProperty(td.d, `${Math.max(0,ow-xw.offsetWidth)}px`)
        },
        yw = dw => {
          vw = dw, ww.toggleAttribute("data-scrolls", dw)
        },
        Ew = () => {
          null !== Sw && (clearTimeout(Sw), Sw = null), Cw = 0
        },
        fw = () => {
          Ew(), Iw(0), yw(!1), kw(), xw.style.removeProperty(td.d)
        },
        Jw = () => {
          const ww = Cw;
          0 !== ww ? (Ew(), Iw(ww), Pw()) : fw()
        },
        pw = (dw, xw) => Kw > 0 ? dw <= xw + .5 : dw <= xw + Pv.c || ww.scrollHeight <= ww.clientHeight + Pv.c,
        Tw = (dw, sw) => {
          vw || (Hw = ww.offsetHeight - ww.clientHeight);
          const Ow = sw - Hw;
          if (pw(dw, Ow)) return Kw > 0 && (ww => {
            const dw = Kw;
            let xw = Cw;
            for (; xw < dw && (Iw(xw), !pw(Vw(), ww)); xw++);
            Iw(dw), xw !== dw ? (Cw = xw, Sw ??= setTimeout(Jw, 1e4)) : Ew()
          })(Ow), dw;
          Ew();
          let Ww = dw;
          for (; !pw(Ww, Ow) && Kw < (Nw() ? 6 : 4);) Kw + 1 === 2 && (ow = xw.offsetWidth), Iw(Kw + 1), Pw(), Ww = Vw();
          return Ww
        },
        Uw = dw => dw - (ww.getBoundingClientRect().top - xw.getBoundingClientRect().top),
        iw = ww => ww.isPinned && "heading" === ww.kind,
        aw = ww => ww.isPinned && !ww.isTopOnly,
        Aw = xw => {
          const sw = parseFloat(getComputedStyle(dw).paddingTop) || 0;
          let Kw = sw;
          const ow = [...dw.querySelectorAll(".RightInfoRow")].map((ww => {
              const {
                height: dw
              } = ww.getBoundingClientRect(), xw = {
                element: ww,
                kind: ww.dataset.row,
                top: Kw,
                height: dw,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return Kw += dw, xw
            })),
            vw = ww => ow.filter((dw => dw.kind === ww)),
            Ow = vw("heading"),
            Ww = vw("own"),
            Sw = 1 === Ow.length,
            Cw = ww.classList.contains("NoBackground") ? [] : [...Sw || Nw() ? [...Ww, ...Ow] : [...Ow, ...Ww], ...vw("clock")];
          let Hw = xw - (Nw() ? sw : 2 * jw(ow));
          for (const ww of Cw) {
            const {
              needs: dw
            } = ww.element.dataset, xw = ow.filter((xw => void 0 !== dw && xw.kind === dw && xw.top < ww.top)), sw = [ww, ...xw.slice(-1)].filter((ww => {
              let {
                isPinned: dw
              } = ww;
              return !dw
            })), Kw = sw.reduce(((ww, dw) => ww + dw.height), 0);
            if (Kw <= Hw) {
              for (const ww of sw) ww.isPinned = !0;
              Hw -= Kw
            }
          }
          Sw && (Ow[0].isTopOnly = !Ww.some((ww => ww.isPinned && ww.top > Ow[0].top)));
          let bw = 0;
          for (const ww of ow) ww.above = bw, bw += iw(ww) ? ww.height : 0;
          let mw = 0;
          for (const ww of [...ow].reverse()) ww.below = mw, mw += aw(ww) ? ww.height : 0;
          return ow
        },
        jw = ww => {
          var dw;
          const xw = ww.filter((ww => {
            let {
              kind: dw
            } = ww;
            return "text" === dw
          })).map((ww => {
            let {
              height: dw
            } = ww;
            return dw
          })).sort(((ww, dw) => ww - dw));
          return null !== (dw = xw[Math.floor(xw.length / 2)]) && void 0 !== dw ? dw : 0
        },
        hw = (dw, xw) => dw.find((dw => !aw(dw) && dw.top + dw.height > xw + ww.clientHeight - dw.below + 1)),
        qw = dw => {
          var xw;
          if (Mw = null, null === tw) return;
          const sw = hw(dw, tw),
            Kw = sw ? tw + ww.clientHeight - sw.below - sw.top : 0;
          if (!sw || Kw <= 1) return;
          const ow = null !== (xw = fv(sw.element, Kw + .5)) && void 0 !== xw ? xw : 0;
          Kw - ow < 2 * jw(dw) && (Mw = {
            element: sw.element,
            clip: sw.height - ow
          })
        },
        uw = () => null !== tw && Math.abs(ww.scrollTop - tw) <= 1 ? tw : ww.scrollTop,
        rw = () => {
          lw(), (() => {
            var ww;
            const dw = vw && uw() === tw ? Mw : null;
            nw && nw !== (null === dw || void 0 === dw ? void 0 : dw.element) && Jv(nw, "clipPath", ""), dw && Jv(dw.element, "clipPath", `inset(0px 0px ${dw.clip.toFixed(1)}px)`), nw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.element) && void 0 !== ww ? ww : null
          })()
        },
        lw = () => {
          if (0 === Yw.length) return;
          const {
            scrollTop: dw,
            clientHeight: xw
          } = ww;
          for (const ww of Yw) {
            const sw = iw(ww) && ww.top < dw + ww.above - 1,
              Kw = aw(ww) && ww.top + ww.height > dw + xw - ww.below + 1;
            ww.element.toggleAttribute("data-displaced", sw || Kw)
          }
        },
        kw = () => {
          var xw, ow;
          const Ow = .9 * bw,
            Ww = vw ? Uw(sw.getBoundingClientRect().height) - Ow : 0;
          Dw = Ww;
          const Sw = vw ? Aw(Ww) : [],
            Cw = null !== (xw = null === (ow = Sw[0]) || void 0 === ow ? void 0 : ow.top) && void 0 !== xw ? xw : 0,
            Hw = Sw.reduce(((ww, dw) => ww + (dw.isPinned ? dw.height : 0)), 0);
          let mw = Nw() && Hw > 0 ? Cw + Hw : 0,
            Mw = mw;
          for (const ww of Sw) {
            const dw = ww.top + ww.height + ww.below;
            if (dw > Ww) {
              const dw = fv(ww.element, Ww - ww.below - ww.top);
              null !== dw && (mw = ww.top + dw + ww.below, Mw = mw);
              break
            }
            mw = dw, Mw = "gap" === ww.kind || "none" === ww.kind ? Mw : dw
          }
          const nw = (6 === Kw ? yv[Kw] : Ev) * parseFloat(getComputedStyle(dw).fontSize),
            Vw = vw && Mw - Cw < 2 * nw - .5 && Ww - Cw < 4 * nw;
          ww.toggleAttribute("data-no-room", Vw);
          const Iw = vw && mw >= Ww / 2,
            Pw = Math.floor(mw + Ow);
          Jv(ww, "maxHeight", Iw ? `${Pw}px` : "");
          const yw = Iw ? dw.getBoundingClientRect().height - (Pw - Ow) : 0,
            Ew = Sw.find((ww => !iw(ww) && ww.height > 0 && ww.top - ww.above >= yw)),
            fw = Iw && Ew ? Ew.top - Ew.above - yw : 0;
          Jv(dw, "marginBottom", fw > 0 && fw < 2 * jw(Sw) ? `${fw.toFixed(1)}px` : ""), Yw = Sw.filter((ww => ww.isPinned));
          for (const ww of dw.querySelectorAll("[data-pinned]")) Yw.some((dw => dw.element === ww)) || (ww.removeAttribute("data-pinned"), ww.removeAttribute("data-displaced"), Jv(ww, "top", ""), Jv(ww, "bottom", ""));
          for (const ww of Yw) ww.element.toggleAttribute("data-pinned", !0), Jv(ww.element, "top", iw(ww) ? `${ww.above}px` : ""), Jv(ww.element, "bottom", aw(ww) ? `${ww.below}px` : "");
          vw || (tw = null), qw(Sw), rw()
        },
        Qw = dw => {
          const {
            left: xw,
            right: sw,
            bottom: Kw
          } = ww.getBoundingClientRect(), ow = dw.clientY >= Kw - 36 && Math.abs(dw.clientX - (xw + sw) / 2) <= 36, Ow = dw.target instanceof Element && dw.target.closest(".ClickableIndividualText"), {
            clientHeight: Ww,
            scrollHeight: Sw
          } = ww, Cw = uw();
          if (!vw || !ow || Ow || Cw + Ww >= Sw - Pv.c) return;
          (0, Ed.t)();
          const Hw = Aw(Dw),
            bw = hw(Hw, Cw),
            mw = bw ? bw.top - bw.above : 0;
          tw = Math.min(mw > Cw + 2 ? mw : Cw + Ww / 2, Sw - Ww), qw(Hw), ww.scrollTo({
            top: tw,
            behavior: "smooth"
          })
        },
        Rw = () => {
          bw = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const ww = `${window.innerWidth} ${bw} ${Nw()}`;
          ww !== mw && (mw = ww, Ow = 0, fw());
          let dw = Vw();
          const xw = Uw((0, mo.b)(sw).height);
          0 === dw || xw <= 0 || (dw === Ow && xw === Ww || (Ow = dw, Ww = xw, dw = Tw(dw, xw)), yw(!pw(dw, Uw(sw.getBoundingClientRect().height) - Hw)), kw())
        },
        zw = new ResizeObserver(Rw);
      zw.observe(dw), zw.observe(xw), zw.observe(sw);
      let ew = 0;
      const Gw = new MutationObserver((() => {
        vw && (cancelAnimationFrame(ew), ew = requestAnimationFrame(kw))
      }));
      return Gw.observe(dw, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), Gw.observe(ww, {
        attributeFilter: ["class"]
      }), ww.addEventListener("click", Qw), ww.addEventListener("scroll", rw, {
        passive: !0
      }), {
        layout: Rw,
        clear: () => {
          ww.removeEventListener("click", Qw), ww.removeEventListener("scroll", rw), zw.disconnect(), Gw.disconnect(), cancelAnimationFrame(ew), fw()
        }
      }
    }
    const Tv = zw.bd ? 7e7 : 7e3,
      Uv = Mv()("#ffffff").alpha(.5).string();

    function iv(ww) {
      const dw = (0, Iv.d)(ww);
      return void 0 !== dw && "Gun" === (0, Nv.itemTypeOf)(dw)
    }

    function av(ww) {
      if (!ww) return console.error(`Killfeed colour was ${ww}`), null;
      try {
        return Mv()(ww)
      } catch {
        return console.warn(`Killfeed colour ${ww} is not a colour`), null
      }
    }

    function Av(ww) {
      return (0, Yv.e)(ww.id, (() => ww.local))
    }
    const jv = "MeasuringRows",
      hv = "NoRoom";

    function qv(ww) {
      const dw = ww.closest(".RightElements"),
        xw = null === dw || void 0 === dw ? void 0 : dw.querySelector(".RightInfoDivContainer"),
        sw = null === xw || void 0 === xw ? void 0 : xw.querySelector(".RightInfoDivInner[data-ranks]");
      if (!dw || !xw || !sw) return 0;
      const Kw = dw.getBoundingClientRect().bottom - parseFloat(getComputedStyle(dw).paddingBottom);
      return Math.max(0, xw.getBoundingClientRect().top + function(ww) {
        const dw = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...ww.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((ww, dw) => ww + dw.getBoundingClientRect().height), (parseFloat(getComputedStyle(ww).paddingTop) || 0) + .9 * dw)
      }(sw) - Kw)
    }

    function uv(ww) {
      const [dw, xw] = (0, ow.useState)(0), sw = (0, ow.useCallback)((ww => {
        const dw = () => {
            var dw, sw, Kw, ow;
            ww.classList.add(jv);
            const vw = [...ww.querySelectorAll(":scope > .IndividualKillWrapper")],
              Ow = vw.map((ww => ww.getBoundingClientRect()));
            let Ww = Ow.length > 0 ? qv(ww) : 0;
            const Sw = Ww > 0 ? function(ww) {
              return (parseFloat(getComputedStyle(ww[0]).marginTop) || 0) + (parseFloat(getComputedStyle(ww.at(-1)).marginBottom) || 0)
            }(vw) : 0;
            ww.classList.remove(jv);
            const Cw = Math.max(0, Ow.findIndex((ww => {
                let {
                  top: dw,
                  bottom: xw
                } = ww;
                return xw > dw
              }))),
              Hw = null !== (dw = null === (sw = Ow[Cw]) || void 0 === sw ? void 0 : sw.top) && void 0 !== dw ? dw : 0,
              bw = null !== (Kw = null === (ow = Ow.at(-1)) || void 0 === ow ? void 0 : ow.bottom) && void 0 !== Kw ? Kw : 0;
            Ww > bw - Hw + Sw && (Ww = 0);
            const mw = [];
            let Dw = 1 / 0,
              Yw = -1 / 0;
            for (let ww = Ow.length - 1; ww >= 0; ww--) Dw = Math.min(Dw, Ow[ww].left), Yw = Math.max(Yw, Ow[ww].right), mw[ww] = {
              left: Dw,
              right: Yw
            };
            let tw = Cw;
            for (; tw < Ow.length;) {
              const ww = Ow[tw].top - Hw;
              if (ww < Ww) {
                tw++;
                continue
              }
              const dw = (0, td.i)(mw[tw].left, mw[tw].right, Hw);
              if (null === dw || bw - ww <= dw - td.c) break;
              tw++
            }
            xw(tw)
          },
          sw = document.querySelector(Do.l),
          Kw = new ResizeObserver(dw);
        return sw && Kw.observe(sw), dw(), {
          layout: dw,
          clear: () => {
            Kw.disconnect(), xw(0)
          }
        }
      }), []), Kw = (0, td.n)(ww, sw);
      return (0, ow.useLayoutEffect)((() => {
        Kw()
      })), (0, Sw.h)(Do.e, Kw), dw
    }
    const rv = (0, ow.memo)((function() {
        const {
          t: ww
        } = (0, Pw.I)(), dw = (0, ow.useRef)([]), xw = (0, rw.e)(), [sw, Kw] = (0, ow.useState)(null), vw = uv(sw), {
          isTouchScreen: Ww
        } = (0, Vw.o)(["isTouchScreen"]), Cw = (0, hx.b)("experimentalNewHud") && Ww;
        (0, Sw.h)(Kd.i, xw), (0, Fw.e)("kill", (function(sw) {
          var Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw;
          const {
            killer: Yw,
            victim: tw,
            withItem: Mw,
            killstreak: nw
          } = sw, Vw = dw.current;
          if (Vw.length >= 3) {
            const ww = Vw.shift();
            clearTimeout(ww.timeout)
          }
          const Iw = Dw.gameBridge.latest("hiddenPlayerNames"),
            Nw = (0, Kd.n)(),
            Pw = av(Yw.colour),
            yw = av(tw.colour),
            Ew = {
              deadName: RK(tw, ww),
              killerName: RK(Yw, ww),
              isFriend: {
                killer: (0, nv.e)(Yw.realName, Iw),
                dead: (0, nv.e)(tw.realName, Iw)
              },
              withItem: Mw,
              wasHeadshot: null !== Yw.id && null !== tw.id && null !== (Kw = null === Nw || void 0 === Nw || null === (ow = Nw.headshot) || void 0 === ow ? void 0 : ow.call(Nw, Yw.id, tw.id)) && void 0 !== Kw && Kw,
              killstreakLabel: nw >= 2 && null !== (vw = null === Nw || void 0 === Nw || null === (Ow = Nw.streakLabel) || void 0 === Ow ? void 0 : Ow.call(Nw, nw)) && void 0 !== vw ? vw : null,
              killstreak: nw,
              isLocal: Av(Yw) || Av(tw),
              timeout: setTimeout((() => {
                Vw.shift(), xw()
              }), Tv),
              reactId: `${null!==(Ww=Yw.id)&&void 0!==Ww?Ww:Yw.shownName}|${null!==(Sw=tw.id)&&void 0!==Sw?Sw:tw.shownName}|${Date.now()}`,
              kill: sw,
              arrivedAt: performance.now(),
              killerBackground: null !== (Cw = null === Pw || void 0 === Pw ? void 0 : Pw.alpha(.5).string()) && void 0 !== Cw ? Cw : Uv,
              deadBackground: null !== (Hw = null === yw || void 0 === yw ? void 0 : yw.alpha(.5).string()) && void 0 !== Hw ? Hw : Uv,
              killerColour: null !== (bw = null === Pw || void 0 === Pw ? void 0 : Pw.string()) && void 0 !== bw ? bw : null,
              deadColour: null !== (mw = null === yw || void 0 === yw ? void 0 : yw.string()) && void 0 !== mw ? mw : null
            };
          Vw.push(Ew), xw()
        })), (0, ow.useEffect)((() => {
          const ww = dw.current;
          return () => {
            for (; ww.length > 0;) {
              const {
                timeout: dw
              } = ww.pop();
              clearTimeout(dw)
            }
          }
        }), []);
        const bw = (0, Kd.n)(),
          mw = new Set(dw.current.slice(0, vw).map((ww => {
            let {
              reactId: dw
            } = ww;
            return dw
          })));
        return (0, Hw.jsx)("div", {
          ref: Kw,
          className: Ow()("Killfeed", {
            TouchLarge: Cw
          }),
          children: dw.current.map((ww => {
            var dw, xw, sw;
            let {
              kill: Kw,
              arrivedAt: ow,
              deadName: vw,
              killerName: Ww,
              withItem: Sw,
              wasHeadshot: Cw,
              killstreak: Dw,
              killstreakLabel: Yw,
              isLocal: tw,
              killerBackground: Mw,
              deadBackground: nw,
              killerColour: Vw,
              deadColour: Iw,
              reactId: Nw,
              isFriend: Pw
            } = ww;
            const yw = null !== (dw = null === bw || void 0 === bw || null === (xw = bw.mark) || void 0 === xw ? void 0 : xw.call(bw, Kw, ow)) && void 0 !== dw ? dw : null;
            return (0, Hw.jsxs)(iK.e, {
              level: 3,
              className: Ow()("IndividualKillWrapper SmallTextLight", null === yw || void 0 === yw ? void 0 : yw.className, {
                Local: tw,
                [hv]: mw.has(Nw)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${Mw} calc(100% - 10rem), ${nw} 100%)`,
                "--killfeedKillerColour": null !== Vw && void 0 !== Vw ? Vw : void 0,
                "--killfeedDeadColour": null !== Iw && void 0 !== Iw ? Iw : void 0
              },
              children: [Dw >= 2 && null === Yw && (0, Hw.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, zw.D)(Dw)
              }), (0, Hw.jsx)("div", {
                className: "KillfeedKillerName",
                children: Ww
              }), Pw.killer && (0, Hw.jsx)(Vv.b, {}), null !== Yw && (0, Hw.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Yw
              }), (0, Hw.jsx)("div", {
                className: Ow()("KillfeedItem", {
                  Gun: iv(Sw)
                }),
                children: (0, Hw.jsx)(Aw.e, {
                  itemName: Sw,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), Cw ? (0, Hw.jsx)(hw.b, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === yw || void 0 === yw ? void 0 : yw.tag) && (0, Hw.jsx)("div", {
                className: "KillfeedTag",
                children: yw.tag
              }), (0, Hw.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (sw = null === yw || void 0 === yw ? void 0 : yw.victimName) && void 0 !== sw ? sw : vw
              }), Pw.dead && (0, Hw.jsx)(Vv.b, {})]
            }, Nw)
          }))
        })
      })),
      lv = [kv()];

    function kv() {
      return {
        source: null,
        direction: null,
        uxw: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Qv(ww) {
      return lv.find((dw => null !== dw.source && dw.source === ww))
    }

    function Rv(ww) {
      clearTimeout(ww.timeout), ww.source = null, ww.direction = null, ww.writtenAngle = null, ww.uxw && (ww.uxw.style.rotate = "")
    }
    const zv = (0, ow.memo)((function() {
      const [, ww] = (0, ow.useReducer)((ww => ww + 1), 0);
      return (0, Sw.h)("damagedByOtherPlayer", (dw => {
        let {
          fv: xw,
          direction: sw
        } = dw;
        const Kw = xw || "nonDirectional",
          ow = function(ww) {
            var dw;
            const xw = null !== (dw = Qv(ww)) && void 0 !== dw ? dw : lv.find((ww => null === ww.source));
            if (xw) return xw;
            const sw = {
              source: null,
              direction: null,
              uxw: null,
              timeout: void 0,
              writtenAngle: null
            };
            return lv.push(sw), sw
          }(Kw);
        clearTimeout(ow.timeout), ow.source = Kw, ow.direction = sw, ow.timeout = setTimeout((() => {
          Rv(ow), ww()
        }), 800), ww()
      })), (0, Fw.e)("kill", (dw => {
        let {
          killer: xw,
          victim: sw
        } = dw;
        const Kw = (0, Yv.e)(xw.id, (() => xw.local)) && Qv(sw.id);
        Kw && (Rv(Kw), ww())
      })), (0, ow.useEffect)((() => {
        const ww = (0, Fo.h)("turnDamageIndicators", ev);
        return () => {
          ww(), lv.forEach(Rv)
        }
      }), []), (0, Hw.jsx)("div", {
        className: "DirectionalDamage",
        children: lv.map(((ww, dw) => (0, Hw.jsx)("div", {
          ref: dw => {
            ww.uxw = dw
          },
          className: Ow()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, bd.J)(ww.direction),
            DamageIndicatorIdle: null === ww.source
          })
        }, dw)))
      })
    }));

    function ev(ww) {
      for (const dw of lv) {
        if (null === dw.source || (0, bd.J)(dw.direction)) continue;
        const xw = dw.direction - ww;
        xw !== dw.writtenAngle && (dw.writtenAngle = xw, dw.uxw.style.rotate = `${xw}rad`)
      }
    }
    var Gv = xw(42912),
      Fv = xw(42914);
    const Zv = 20 * Math.PI / 180,
      Xv = new Map,
      Bv = 25 * Math.PI / 180,
      Lv = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        uxw: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let gv = null,
      wO = null,
      dO = [];

    function xO(ww) {
      const dw = "combat" === ww.kind || "explosion" === ww.kind,
        xw = null !== wO && null !== ww.writtenAngle && function(ww, dw, xw, sw) {
          const Kw = dw.width / 3.8,
            ow = (sw ? .7 : .35) * Kw + 1,
            vw = (sw ? .175 : .1) * Kw + 1,
            Ow = dw.width / 2 - vw,
            Ww = Math.sin(ww),
            Sw = Math.cos(ww),
            Cw = dw.left + dw.width / 2 + Ww * Ow,
            Hw = dw.top + dw.height / 2 - Sw * Ow,
            bw = Math.abs(Sw) * ow + Math.abs(Ww) * vw,
            mw = Math.abs(Ww) * ow + Math.abs(Sw) * vw;
          return xw.some((ww => Cw + bw > ww.left - 2 && Cw - bw < ww.right + 2 && Hw + mw > ww.top - 2 && Hw - mw < ww.bottom + 2))
        }(ww.writtenAngle, wO, dO, dw);
      xw !== ww.away && ww.uxw && (ww.away = xw, ww.uxw.classList.toggle("SoundCueAway", xw))
    }
    let sO = 0;

    function KO(ww) {
      var dw;
      clearTimeout(ww.timeout), null === (dw = ww.fade) || void 0 === dw || dw.cancel(), ww.fade = null, ww.kind = null, ww.writtenAngle = null, ww.away = !1, ww.uxw && (ww.uxw.className = "SoundCue SoundCueIdle", ww.uxw.style.rotate = "")
    }

    function oO(ww, dw) {
      var xw, sw, Kw;
      const ow = performance.now();
      if (Math.abs((0, Gv.t)(sO, dw)) < Zv || ow - (null !== (xw = Xv.get(ww)) && void 0 !== xw ? xw : -1 / 0) < 250) return;
      Xv.set(ww, ow), null === (sw = gv) || void 0 === sw || sw();
      const vw = function(ww, dw) {
          const xw = Lv.find((xw => xw.kind === ww && Math.abs((0, Gv.t)(xw.direction, dw)) < Bv));
          if (xw) return xw;
          return Lv.find((ww => null === ww.kind)) || Lv.reduce(((ww, dw) => dw.shownAt < ww.shownAt ? dw : ww))
        }(ww, dw),
        Ow = vw.uxw;
      Ow && (clearTimeout(vw.timeout), null === (Kw = vw.fade) || void 0 === Kw || Kw.cancel(), vw.kind = ww, vw.direction = dw, vw.shownAt = ow, Ow.className = `SoundCue SoundCue-${ww}`, vw.away = !1, vO(vw, sO), xO(vw), vw.fade = Ow.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), vw.timeout = setTimeout((() => {
        KO(vw)
      }), 1200))
    }

    function vO(ww, dw) {
      const xw = ww.direction - dw;
      xw !== ww.writtenAngle && ww.uxw && (ww.writtenAngle = xw, ww.uxw.style.rotate = `${xw}rad`, xO(ww))
    }

    function OO(ww) {
      sO = ww;
      for (const dw of Lv) null !== dw.kind && vO(dw, ww)
    }
    const WO = (0, ow.memo)((function() {
        const ww = (0, ow.useRef)(null);
        return (0, ow.useEffect)((() => {
          const dw = ww.current,
            xw = () => {
              const {
                anywhere: ww,
                boxes: xw
              } = (0, DK.e)();
              dw.classList.toggle("SoundDirectionsHidden", ww), wO = dw.getBoundingClientRect(), dO = xw;
              for (const dw of Lv) xO(dw)
            };
          let sw = 0;
          const Kw = () => {
            cancelAnimationFrame(sw), sw = requestAnimationFrame((() => {
              sw = requestAnimationFrame(xw)
            }))
          };
          xw(), gv = xw, window.addEventListener("resize", Kw);
          const ow = (0, DK.j)(xw),
            vw = new ResizeObserver(xw);
          return vw.observe(dw), () => {
            vw.disconnect(), ow(), window.removeEventListener("resize", Kw), cancelAnimationFrame(sw), gv = null, wO = null, dO = []
          }
        }), []), (0, ow.useEffect)((() => {
          const ww = (0, Fo.h)("turnSoundCues", OO),
            dw = (0, Fv.c)(oO);
          return () => {
            dw(), ww(), Lv.forEach(KO), Xv.clear()
          }
        }), []), (0, Hw.jsx)("div", {
          ref: ww,
          className: "SoundDirections",
          children: Lv.map(((ww, dw) => (0, Hw.jsx)("div", {
            ref: dw => {
              ww.uxw = dw
            },
            className: "SoundCue SoundCueIdle"
          }, dw)))
        })
      })),
      SO = (0, ow.memo)((function() {
        const {
          clientEscMenuOptions: ww
        } = (0, Vw.o)(["clientEscMenuOptions"]);
        return ww.showSoundDirections ? (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)(WO, {}), (0, Hw.jsx)(CO, {})]
        }) : null
      })),
      CO = (0, ow.memo)((function() {
        const [ww, dw] = (0, ow.useState)((() => {
          var ww;
          return null === (ww = Dw.gameBridge.latest("localPlayerAlive")) || void 0 === ww || ww
        }));
        return (0, Fw.e)("localPlayerAliveSet", dw), (0, DK.g)(!ww), null
      }));
    var HO = xw(42181);
    const bO = (0, ow.memo)((function() {
      const {
        clientEscMenuOptions: ww
      } = (0, Vw.o)(["clientEscMenuOptions"]), dw = ww.showTeamSymbols;
      return (0, ow.useEffect)((() => {
        (0, HO.d)(dw)
      }), [dw]), null
    }));
    var mO = xw(6988),
      DO = xw(42921),
      YO = xw(1693);
    const tO = {},
      cO = (0, ow.memo)((function() {
        const ww = (0, ow.useRef)({}),
          [, dw] = (0, ow.useReducer)((ww => ww + 1), 0);
        (0, Sw.h)("setDirectionArrow", (xw => {
          let {
            id: sw,
            position: Kw,
            style: ow,
            text: vw,
            jK: Ow
          } = xw;
          const Ww = ww.current,
            Sw = ow || tO,
            Cw = vw,
            Hw = Ww[sw];
          if (!Hw) return Ww[sw] = {
            position: Kw,
            style: Sw,
            text: Cw,
            shouldShowDistance: Ow,
            uxw: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void dw();
          const bw = !tK()(Hw.style, Sw) || !tK()(Hw.text, Cw) || Hw.shouldShowDistance !== Ow;
          Hw.position = Kw, Hw.style = Sw, Hw.text = Cw, Hw.shouldShowDistance = Ow, bw && dw()
        })), (0, Sw.h)("clearDirectionArrow", (xw => {
          let {
            id: sw
          } = xw;
          const Kw = ww.current;
          if (null === sw)
            for (const ww in Kw) delete Kw[ww];
          else delete Kw[sw];
          dw()
        })), (0, ow.useEffect)((() => {
          const dw = ww.current,
            xw = (0, YO.nb)((() => {
              ! function(ww) {
                const dw = Dw.gameBridge.lookup("localPos", null),
                  xw = mO.b - MO,
                  sw = (0, mO.j)() - MO;
                for (const Kw in ww) {
                  const ow = ww[Kw];
                  if (!ow.uxw) continue;
                  const vw = Dw.gameBridge.lookup("screenPos", ow.position),
                    Ow = vw.x - 50,
                    Ww = vw.y - 50;
                  vw.x === ow.lastScreenX && vw.y === ow.lastScreenY || (ow.lastScreenX = vw.x, ow.lastScreenY = vw.y, ow.uxw.style.translate = `${vw.x}vw ${vw.y}vh`, ow.chevronElement && (ow.chevronElement.style.rotate = `${zw.d.fastATan2(Ww,Ow)}rad`));
                  const Sw = Math.abs(Ow) < xw && Math.abs(Ww) < sw;
                  if (Sw !== ow.onScreen && (ow.onScreen = Sw, ow.uxw.classList.toggle("DirectionArrowOnScreen", Sw)), ow.shouldShowDistance && ow.distanceElement) {
                    const ww = ow.position[0] - dw[0],
                      xw = ow.position[1] - dw[1],
                      sw = ow.position[2] - dw[2],
                      Kw = Math.round(Math.sqrt(ww * ww + xw * xw + sw * sw));
                    (-1 === ow.lastRenderedDist || (0, DO.d)(Kw, ow.lastRenderedDist, ow.lastDistUpdateTime)) && (ow.distanceElement.textContent = `${Kw}m`, ow.lastRenderedDist = Kw, ow.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(dw)
            }));
          return () => {
            xw();
            for (const ww in dw) delete dw[ww]
          }
        }), []);
        const xw = ww.current;
        return (0, Hw.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(xw).map((ww => {
            var dw;
            let [sw, Kw] = ww;
            const ow = null !== (dw = (0, ew.Oc)(Kw.style)) && void 0 !== dw ? dw : "#ffffff";
            return (0, Hw.jsxs)("div", {
              ref: ww => {
                xw[sw] && (xw[sw].uxw = ww)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Kw.style.fontSize,
                opacity: Kw.style.opacity
              },
              children: [(0, Hw.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: ww => {
                  xw[sw] && (xw[sw].chevronElement = ww)
                },
                children: [(0, Hw.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Hw.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Hw.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Hw.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Hw.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ow
                    }
                  }), (0, Hw.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ow
                    }
                  })]
                })]
              }), (0, Hw.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: ow,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${ow}`
                }
              }), Kw.text && (0, Hw.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: ow,
                  fontWeight: Kw.style.fontWeight,
                  fontStyle: Kw.style.fontStyle
                },
                children: (0, Hw.jsx)(Cw.c, {
                  text: Kw.text
                })
              }), Kw.shouldShowDistance && (0, Hw.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: ww => {
                  xw[sw] && (xw[sw].distanceElement = ww)
                },
                style: {
                  color: ow,
                  fontWeight: Kw.style.fontWeight,
                  fontStyle: Kw.style.fontStyle
                }
              })]
            }, sw)
          }))
        })
      })),
      MO = .5;
    const nO = (0, ow.memo)((function(ww) {
        let {
          isTouchScreen: dw
        } = ww;
        return (0, Hw.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Hw.jsx)(PO, {}), dw && (0, Hw.jsx)(Ls, {})]
        })
      })),
      VO = {
        readyForNext: 0,
        running: 1
      },
      IO = 50;

    function NO(ww) {
      console.assert(ww.state.current === VO.readyForNext);
      const dw = ww.queue.current,
        xw = ww.foreground.current;
      if (dw.length > 0 && xw) {
        const {
          toFraction: sw,
          toDuration: Kw
        } = dw.shift();
        ww.state.current = VO.running, xw.style.transition = `transform ${Math.max(Kw-IO,0)}ms linear`, xw.classList.remove("Complete"), ww.timeout.current = setTimeout((() => {
          xw.style.transform = `scaleX(${sw})`, ww.timeout.current = setTimeout((() => {
            1 === sw && xw.classList.add("Complete"), ww.state.current = VO.readyForNext, NO(ww)
          }), Math.max(Kw - IO, 0))
        }), IO)
      }
    }

    function PO() {
      const ww = (0, ow.useRef)([]),
        dw = (0, ow.useRef)(VO.readyForNext),
        xw = (0, ow.useRef)(void 0),
        sw = (0, ow.useRef)(null),
        Kw = (0, ow.useRef)({
          queue: ww,
          state: dw,
          timeout: xw,
          foreground: sw
        }),
        vw = (0, Iw.f)("showProgressBar");
      if ((0, ow.useLayoutEffect)((() => (vw && dw.current === VO.readyForNext && NO(Kw.current), () => {
          dw.current = VO.readyForNext, clearTimeout(xw.current), vw && (ww.current.length = 0)
        })), [vw]), (0, ow.useEffect)((() => (0, Yv.p)((() => {
          clearTimeout(xw.current), dw.current = VO.readyForNext, ww.current.length = 0;
          const Kw = sw.current;
          Kw && (Kw.style.transition = "none", Kw.style.transform = "scaleX(0)", Kw.classList.remove("Complete"))
        }))), []), (0, Sw.h)("progressBarUpdate", (xw => {
          let {
            toFraction: sw,
            toDuration: ow
          } = xw;
          ww.current.push({
            toFraction: sw,
            toDuration: ow
          }), dw.current === VO.readyForNext && NO(Kw.current)
        })), !vw) return null;
      return (0, Hw.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Hw.jsx)("div", {
          className: "ProgressBarForeground",
          ref: sw,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const yO = /[([]you[)\]]/i,
      EO = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      fO = /^[\s>\xb7\u2022]/,
      JO = /^\s*(\.{3}|\u2026)\s*$/,
      pO = /[\p{L}\p{N}_]/u,
      TO = /[+-]?\d+(?:[.,:/]\d+)*/g,
      UO = /^\d+$/,
      iO = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function aO() {
      return {
        said: [],
        counts: new Map
      }
    }

    function AO(ww) {
      return "object" === typeof ww && null !== ww && ("entityName" in ww || "translationKey" in ww)
    }

    function jO(ww) {
      if ("string" === typeof ww || AO(ww)) return ww;
      if ("object" !== typeof ww || null === ww) return "";
      if ((0, ew.bc)(ww) || (0, ew.ac)(ww) || "icon" in ww || "item" in ww) return null;
      const dw = ww.str;
      return "string" === typeof dw || AO(dw) ? dw : ""
    }

    function hO(ww) {
      const dw = jO(ww);
      return "string" === typeof dw ? dw : null
    }

    function qO(ww) {
      var dw;
      const xw = jO(ww);
      if (null === xw || "string" === typeof xw) return [];
      if ("entityName" in xw) return [xw.entityName];
      return ("translationKey" in xw ? Object.values(null !== (dw = xw.params) && void 0 !== dw ? dw : {}) : []).flatMap((ww => "object" === typeof ww && null !== ww && "entityName" in ww ? [ww.entityName] : []))
    }

    function uO(ww) {
      return ww.map((ww => {
        var dw;
        const xw = jO(ww);
        if ("string" === typeof xw) return xw;
        return ` ${(AO(xw)&&"translationKey"in xw?Object.values(null!==(dw=xw.params)&&void 0!==dw?dw:{}):[]).filter((ww=>"object"!==typeof ww)).join(" ")} `
      })).join("")
    }

    function rO(ww) {
      return [...ww.matchAll(TO)].map((dw => {
        var xw;
        const [sw] = dw, Kw = null !== (xw = dw.index) && void 0 !== xw ? xw : 0;
        return {
          number: sw,
          rest: ww.slice(0, Kw) + "\ue000" + ww.slice(Kw + sw.length)
        }
      }))
    }

    function lO(ww) {
      return iO.test(ww) ? ww.split(":").reduce(((ww, dw) => 60 * ww + Number(dw)), 0) : UO.test(ww) ? Number(ww) : NaN
    }

    function kO(ww, dw) {
      const xw = new Map;
      dw.forEach(((dw, sw) => {
        const Kw = void 0 === ww.said[sw] || ww.said[sw] === dw ? [] : rO(ww.said[sw]);
        rO(dw).forEach(((dw, sw) => {
          var ow;
          let {
            number: vw,
            rest: Ow
          } = dw;
          const Ww = (null === (ow = Kw[sw]) || void 0 === ow ? void 0 : ow.rest) === Ow ? lO(vw) - lO(Kw[sw].number) : 0,
            Sw = -1 === Ww ? "down" : 1 === Ww ? "up" : ww.counts.get(Ow);
          Sw && xw.set(Ow, Sw)
        }))
      })), ww.said = dw, ww.counts = xw
    }
    const QO = /\bunranked\b/i;

    function RO(ww) {
      return "object" === typeof ww && null !== ww && "icon" in ww && "string" === typeof ww.icon ? ww.icon : null
    }

    function zO(ww) {
      var dw;
      const [xw, sw, Kw] = ww, ow = RO(Kw);
      if (null === ow || 0 === qO(xw).length || "-" !== (null === (dw = hO(sw)) || void 0 === dw ? void 0 : dw.trim())) return {};
      const vw = "Damage Reduction" === ow && QO.test(uO(ww.slice(3)));
      return {
        hasRank: !0,
        ...vw && {
          isUnranked: vw
        }
      }
    }

    function eO(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aO();
      const sw = function(ww) {
        const dw = [
          []
        ];
        for (const xw of ww) {
          const ww = hO(xw);
          if (null === ww || !ww.includes("\n")) {
            dw[dw.length - 1].push(xw);
            continue
          }
          const sw = ww.split("\n");
          if (dw.length + sw.length > 200) return null;
          const Kw = "string" === typeof xw ? null : xw;
          sw.forEach(((ww, xw) => {
            var ow;
            const vw = xw === sw.length - 1,
              Ow = vw ? ww : `${ww}\n`;
            ("" !== Ow || null !== Kw && void 0 !== Kw && null !== (ow = Kw.style) && void 0 !== ow && ow.fontSize) && dw[dw.length - 1].push(Kw ? {
              ...Kw,
              str: Ow
            } : Ow), vw || dw.push([])
          }))
        }
        return dw[dw.length - 1].every((ww => "" === hO(ww))) && dw.pop(), dw
      }(ww);
      if (!sw) return kO(xw, []), [{
        kind: "text",
        pieces: ww
      }];
      const Kw = sw.map((ww => ww.flatMap(qO))),
        ow = sw.map((ww => ww.every((ww => {
          var dw;
          return "" === (null === (dw = hO(ww)) || void 0 === dw ? void 0 : dw.trim())
        })))),
        vw = sw.map(uO),
        Ow = vw.map((ww => dw.some((dw => function(ww, dw) {
          for (let Kw = ww.indexOf(dw); - 1 !== Kw && "" !== dw; Kw = ww.indexOf(dw, Kw + 1)) {
            var xw, sw;
            if (!pO.test(null !== (xw = ww[Kw - 1]) && void 0 !== xw ? xw : "") && !pO.test(null !== (sw = ww[Kw + dw.length]) && void 0 !== sw ? sw : "")) return !0
          }
          return !1
        }(ww, dw))))),
        Ww = Kw.findIndex((ww => ww.length > 0)),
        Sw = sw.map(((ww, dw) => {
          var xw, sw;
          return !ow[dw] && 0 === Kw[dw].length && (null !== (xw = null === (sw = Kw[dw + 1]) || void 0 === sw ? void 0 : sw.length) && void 0 !== xw ? xw : 0) > 0 && (dw < Ww || ow[dw - 1])
        })),
        Cw = Sw.indexOf(!0) === Sw.lastIndexOf(!0),
        Hw = Sw.map(((ww, dw) => ww && !(Cw && Ow[dw]))),
        bw = vw.map(((ww, xw) => !Hw[xw] && (yO.test(ww) || dw.some((ww => Kw[xw].includes(ww)))))),
        mw = bw.includes(!0) ? bw : Ow.map(((ww, dw) => ww && !Hw[dw])),
        Dw = sw.map(((ww, dw) => `${vw[dw]}\n${function(ww){return ww.flatMap((ww=>{const dw=jO(ww);return AO(dw)&&"translationKey"in dw?[dw.translationKey]:[]})).join(" ")}(ww)}`));
      kO(xw, Dw);
      const Yw = Dw.map(((ww, dw) => mw[dw] || Kw[dw].length > 0 || EO.test(ww) ? 0 : function(ww, dw) {
          let {
            counts: xw
          } = dw;
          const sw = rO(ww).map((ww => {
            let {
              number: dw,
              rest: sw
            } = ww;
            return iO.test(dw) ? "up" === xw.get(sw) ? 0 : /\([^)]*\uE000[^(]*\)/.test(sw) ? 2 : 3 : "down" === xw.get(sw) ? 1 : 0
          }));
          return Math.max(0, ...sw)
        }(ww, xw))),
        tw = Math.max(...Yw),
        Mw = tw > 0 ? Yw.indexOf(tw) : -1,
        {
          own: nw,
          title: Vw,
          needs: Iw
        } = function(ww, dw, xw, sw, Kw, ow) {
          const vw = ww.map((ww => ww.find((ww => "" !== hO(ww))))),
            Ow = vw.map(((ww, sw) => {
              var Kw;
              return !xw[sw] && void 0 !== ww && (EO.test(dw[sw]) || fO.test(null !== (Kw = hO(ww)) && void 0 !== Kw ? Kw : ""))
            })),
            Ww = vw.map(((ww, dw) => {
              const xw = void 0 === ww ? "" : jO(ww);
              return Ow[dw] || AO(xw) && "entityName" in xw
            }));
          let Sw = sw.lastIndexOf(!0),
            Cw = Sw;
          if (Ow[Sw])
            for (; Ow[Cw] || JO.test(null !== (Hw = dw[Cw]) && void 0 !== Hw ? Hw : ""); Cw--) {
              var Hw;
              Sw = sw[Cw] ? Cw : Sw
            } else
              for (; Cw >= 0 && !xw[Cw] && !Kw[Cw];) Cw--;
          const bw = xw[Cw] ? -1 : Cw,
            mw = Ww.lastIndexOf(!0, Cw);
          return !Ww[Sw] || Cw < 0 || -1 === mw ? {
            own: Sw,
            title: bw
          } : -1 !== bw ? {
            own: Sw,
            title: bw,
            needs: bw === ow ? "clock" : "heading"
          } : ow > mw && ow < Sw && dw[Sw].trim() !== dw[sw.indexOf(!0)].trim() ? {
            own: Sw,
            title: bw,
            needs: "clock"
          } : {
            own: -1,
            title: bw
          }
        }(sw, vw, ow, mw, Hw, Mw),
        Nw = ow.lastIndexOf(!1);
      return sw.map(((ww, dw) => ow[dw] ? {
        kind: dw > 0 && dw < Nw && !ow[dw - 1] ? "gap" : "none",
        pieces: ww
      } : dw === nw ? {
        kind: "own",
        ...Iw && {
          needs: Iw
        },
        ...zO(ww),
        pieces: ww
      } : {
        kind: Hw[dw] ? "heading" : dw === Mw ? "clock" : dw === Vw ? "heading" : "text",
        ...zO(ww),
        pieces: ww
      }))
    }

    function GO(ww) {
      const [, dw] = (0, ow.useReducer)((ww => ww + 1), 0);
      return (0, Sw.h)(Kd.e, dw), (0, ow.useEffect)(dw, [dw]), (0, Kd.r)() && null !== ww && function(ww) {
        return 2 === ww.filter((ww => {
          var dw;
          let {
            kind: xw,
            pieces: [sw]
          } = ww;
          return "heading" === xw && (null === (dw = RO(sw)) || void 0 === dw ? void 0 : dw.endsWith(" Bed"))
        })).length && ww.some((ww => {
          let {
            hasRank: dw
          } = ww;
          return dw
        }))
      }(ww)
    }
    var FO = xw(5114);
    const ZO = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function XO() {
      const ww = document.documentElement;
      return Ks.K.map(Yd.E).filter((dw => ww.classList.contains(dw)))
    }

    function BO(ww) {
      const dw = document.documentElement;
      return dw.classList.remove(...ww), () => {
        dw.classList.add(...ww)
      }
    }

    function LO(ww) {
      const {
        isTouchScreen: dw
      } = (0, Vw.o)(["isTouchScreen"]);
      (0, ow.useLayoutEffect)((() => {
        if (!dw) return;
        const xw = ww.current,
          sw = document.querySelector(`.${Do.F}`),
          Kw = ww => {
            const dw = () => {
              const dw = ww.querySelector(FO.i),
                sw = XO();
              dw && (0, FO.F)(dw, sw.length > 0, (() => BO(sw)));
              const Kw = `${Math.floor(function(ww,dw,xw){const sw=document.documentElement,Kw=sw.classList.contains((0,Yd.J)("menu")),ow=sw.style.getPropertyValue((0,Yd.P)("menu"));if(!Kw&&""===ow)return ww.getBoundingClientRect().left;const vw=dw?(0,FO.m)(dw):()=>{},Ow=BO(xw);sw.classList.remove((0,Yd.J)("menu")),sw.style.removeProperty((0,Yd.P)("menu"));const Ww=ww.getBoundingClientRect().left;return Ow(),vw(),Kw&&sw.classList.add((0,Yd.J)("menu")),""!==ow&&sw.style.setProperty((0,Yd.P)("menu"),ow),Ww}(ww,dw,sw)-xw.getBoundingClientRect().left-4)}px`;
              xw.style.getPropertyValue("--InGameHeaderMaxWidth") !== Kw && xw.style.setProperty("--InGameHeaderMaxWidth", Kw)
            };
            dw();
            const Kw = new ResizeObserver(dw);
            Kw.observe(ww), Kw.observe(sw), window.addEventListener("resize", dw);
            const ow = () => ZO.map((ww => document.documentElement.style.getPropertyValue(ww))).join();
            let vw = ow();
            const Ow = new MutationObserver((() => {
              const ww = ow();
              ww !== vw && (vw = ww, dw())
            }));
            Ow.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Ww = (0, mw.q)(Yd.d, dw),
              Sw = new MutationObserver((() => {
                (function(ww) {
                  if (XO().length > 0) return !0;
                  const dw = ww.querySelector(FO.i);
                  return null !== dw && (0, FO.s)(dw)
                })(ww) && dw()
              }));
            return Sw.observe(ww, {
              childList: !0,
              subtree: !0
            }), () => {
              Kw.disconnect(), Ow.disconnect(), Sw.disconnect(), Ww(), window.removeEventListener("resize", dw);
              const xw = ww.querySelector(FO.i);
              xw && (0, FO.m)(xw)
            }
          },
          ow = () => sw.querySelector(".TopRightIconsContainer"),
          vw = ow();
        let Ow;
        if (vw) Ow = Kw(vw);
        else {
          const ww = new MutationObserver((() => {
            const dw = ow();
            dw && (ww.disconnect(), Ow = Kw(dw))
          }));
          ww.observe(sw, {
            childList: !0,
            subtree: !0
          }), Ow = () => {
            ww.disconnect()
          }
        }
        return () => {
          Ow(), xw.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [dw, ww])
    }
    var gO = xw(4152),
      wW = xw(7188),
      dW = xw(2100),
      xW = xw(2314),
      sW = xw(2337),
      KW = xw(1481),
      oW = xw(4051),
      vW = xw(1904);
    const OW = 2e4,
      WW = 6e5,
      SW = new Set;

    function CW() {
      const {
        gameEntrySource: ww,
        loadingOverlayVisible: dw
      } = (0, Vw.o)(["gameEntrySource", "loadingOverlayVisible"]), xw = (0, Fw.j)("connectedGame", (ww => (0, oW.k)(ww) ? ww.lobbyName : null)), sw = (0, Fw.k)("localPlayerAlive"), vw = (0, Fw.j)("players", (ww => null !== ww.localId && void 0 !== ww.byId[ww.localId])), [Ow, Ww] = (0, ow.useState)(null);
      return !dw && sw && vw && null !== xw && Ow !== xw && Ww(xw), (0, ow.useEffect)((() => {
        if (!(0, oW.m)(ww) || null === Ow || Ow !== xw || SW.has(Ow)) return;
        const dw = setTimeout((() => {
          SW.add(Ow), async function(ww) {
            const dw = await KW.userContextManager.getCurrentUserContext();
            let xw;
            try {
              xw = (await dW.d.getWorldOwnerFriendOffer(dw)).owner
            } catch (ow) {
              return void console.warn("Couldn't ask who owns this world", ow)
            }
            if (!xw || (0, oW.s)(xw.name, Date.now())) return;
            const sw = xw;
            ! function(ww, dw) {
              const xw = Date.now() + WW;
              let sw = Date.now(),
                Kw = 0;
              const ow = () => {
                const vw = Date.now(),
                  Ow = Dw.gameBridge.latest("connectedGame");
                Ow.lobbyName !== ww || vw > xw || (null === Ow.websocketUrl ? sw = 1 / 0 : sw === 1 / 0 && !Vw.c.get("loadingOverlayVisible") && Dw.gameBridge.latest("localPlayerAlive") && (sw = vw + OW), Kw = vw < sw || !Dw.gameBridge.latest("localPlayerAlive") || Vw.c.get("isUiHidden") || Vw.c.get("isUiHiddenByCamera") || (0, pw.isTypingInInput)() || Vw.c.get("loadingOverlayVisible") || (0, Cx.q)() || (0, gO.e)() || (0, vW.n)() ? 0 : Kw + 1, Kw >= 2 ? dw() : setTimeout(ow, 500))
              };
              ow()
            }(ww, (() => {
              (0, oW.g)(xW.c.getSocialState().friends, sw.name) || ((0, oW.p)(sw.name, Date.now()), sW.f.showWorldOwnerOffer(sw), (0, Kw.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Ow).catch((ww => {
            console.error("Failed to offer the world's owner as a friend", ww)
          }))
        }), OW);
        return () => {
          clearTimeout(dw)
        }
      }), [ww, Ow, xw]), null
    }
    xw(4844);
    var HW = xw(77),
      bW = xw(858),
      mW = xw(3138),
      DW = xw(42924),
      YW = xw(5264),
      tW = xw(4135),
      cW = xw(4840),
      MW = xw(7302),
      nW = xw(2044);
    const VW = "dailyDropInGameAnnounced";

    function IW(ww) {
      const dw = bW.c.save_prompt_where_v1;
      return ww.signIn && ("hud_chip" === dw || "exit_sheet" === dw) && (0, mW.c)("signIn")
    }

    function NW() {
      const {
        userContext: ww
      } = (0, BK.b)(), dw = (0, ow.useRef)(ww);
      dw.current = ww;
      const {
        health: xw,
        shield: sw
      } = (0, Fw.k)("health");
      PW(xw), PW(sw), (0, DW.e)((() => {
        (0, tW.F)(Date.now())
      })), (0, ow.useEffect)((() => {
        let ww = 0;
        const xw = setInterval((() => {
          const xw = Date.now();
          "inGame" === Vw.c.get("gameState") && Dw.gameBridge.latest("localPlayerAlive") && !Vw.c.get("loadingOverlayVisible") && !document.hidden && (0, tW.c)(1e3);
          const sw = (0, tW.u)();
          sw >= 18e4 && (0, tW.j)() && async function(ww) {
              var dw;
              return {
                signIn: !ww.isLoggedIn() && (0, cW.c)().length > 0 && await (0, mW.f)(),
                appDownload: null !== (0, mW.n)(),
                dailyDrop: "ready" === (null === (dw = (0, YW.m)(ww.dailyDrop, (0, wo.D)())) || void 0 === dw ? void 0 : dw.kind)
              }
            }(dw.current).then((ww => {
              (0, tW.J)(ww),
              function(ww) {
                IW(ww) || ww.dailyDrop && (0, tW.n)("daily_drop_ingame_v1")
              }(ww)
            }), (ww => {
              console.error("Couldn't read who the in-game prompts may ask", ww)
            })), ww = (0, tW.A)(xw) ? 0 : ww + 1,
            function(ww, dw, xw) {
              var sw;
              const Kw = (0, tW.q)();
              if (null === Kw || (0, tW.w)()) return;
              const ow = !ww.isLoggedIn(),
                vw = bW.c.save_prompt_where_v1;
              if (Kw.signIn && ow && "hud_chip" === vw && dw >= 3e5 && !(0, tW.f)() && (0, tW.g)("signIn", "hud")) return void(0, tW.M)(!0);
              if (ow && IW(Kw)) return;
              if (!xw) return;
              const Ow = ww.dailyDrop;
              if (null !== Ow && Kw.dailyDrop && "toast" === bW.c.daily_drop_ingame_v1 && dw >= 18e4 && "ready" === (null === (sw = (0, YW.m)(Ow, (0, wo.D)())) || void 0 === sw ? void 0 : sw.kind) && Nw.k.getItem(VW) !== Ow.collected.length && (0, tW.k)()) return Nw.k.setItem(VW, Ow.collected.length), (0, YW.s)("daily_drop.shown", "toast"), void sW.f.showInGamePrompt("dailyDrop");
              if (dw < 6e5) return;
              const Ww = Kw.signIn && ow && (0, mW.c)("signIn");
              Ww && (0, tW.n)("save_prompt_where_v1"), Ww && "in_game" === vw && (0, tW.g)("signIn", "in_game") ? sW.f.showInGamePrompt("signIn") : Kw.appDownload && !Ww && ((0, tW.n)("app_prompt_ingame_v1"), "in_game" === bW.c.app_prompt_ingame_v1 && (0, tW.g)("appDownload", "in_game") && sW.f.showInGamePrompt("appDownload"))
            }(dw.current, sw, ww >= 2)
        }), 1e3);
        return () => {
          clearInterval(xw)
        }
      }), []), (0, ow.useEffect)((() => (0, MW.f)()), []);
      const [Kw, vw] = (0, ow.useState)(tW.C);
      return (0, ow.useEffect)((() => (vw((0, tW.C)()), (0, tW.H)((() => {
        vw((0, tW.C)())
      })))), []), !Kw || ww.isLoggedIn() ? null : (0, Hw.jsx)(yW, {})
    }

    function PW(ww) {
      const dw = (0, ow.useRef)(null),
        xw = !(0, Yv.f)();
      (0, ow.useEffect)((() => (0, Yv.p)((() => {
        dw.current = null
      }))), []), (0, ow.useEffect)((() => {
        var sw;
        xw && null !== ww && !0 === (null === (sw = dw.current) || void 0 === sw ? void 0 : sw.own) && ww < dw.current.value && (0, tW.F)(Date.now()), dw.current = null === ww ? null : {
          value: ww,
          own: xw
        }
      }), [ww, xw])
    }

    function yW() {
      const {
        t: ww
      } = (0, Pw.I)(), {
        menuStack: dw,
        isTouchScreen: xw
      } = (0, Vw.o)(["menuStack", "isTouchScreen"]), sw = dw.length > 0;
      if (sw && xw) return null;
      const Kw = (0, Hw.jsxs)("div", {
        className: sw ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Hw.jsxs)(AK.m, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, tW.l)() && (0, tW.I)("prompt.accept", "hud", "signIn"), (0, cW.g)("hud")
          },
          children: [(0, Hw.jsx)(hw.b, {
            name: "shield"
          }), ww("savePrompt:chip")]
        }), (0, Hw.jsx)(AK.Y, {
          className: "SaveProgressChipClose",
          ariaLabel: ww("savePrompt:close"),
          onClick: () => {
            (0, tW.I)("prompt.dismiss", "hud", "signIn"), (0, tW.M)(!1)
          },
          children: (0, Hw.jsx)(hw.b, {
            name: "xmark"
          })
        })]
      });
      return sw ? (0, HW.createPortal)(Kw, (0, nW.d)()) : Kw
    }
    var EW = xw(2979);
    const fW = (0, ow.memo)((function(ww) {
        let {
          durationMs: dw,
          endsAtMs: xw
        } = ww;
        const [, sw] = (0, ow.useReducer)((ww => ww + 1), 0), Kw = null === xw ? dw : Math.max(xw - Date.now(), 0);
        return (0, ow.useEffect)((() => {
          if (null === xw || Kw <= 0) return;
          const ww = setTimeout(sw, Kw - 1e3 * (Math.ceil(Kw / 1e3) - 1));
          return () => {
            clearTimeout(ww)
          }
        })), (0, Hw.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, zw.Y)(Kw)
        })
      })),
      JW = (0, ow.memo)((function() {
        const ww = (0, Fw.k)("localEffects");
        return (0, Hw.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(ww).map((ww => {
            let [dw, {
              icon: xw,
              displayName: sw,
              durationMs: Kw,
              endsAtMs: ow,
              level: vw
            }] = ww;
            return (0, Hw.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Hw.jsx)(EW.b, {
                icon: xw,
                className: "EffectInfoIcon"
              }), (0, Hw.jsxs)("div", {
                className: Ow()("EffectInfoRightSide", {
                  Untimed: null === Kw
                }),
                children: [(0, Hw.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Hw.jsx)(Cw.c, {
                    text: null !== sw && void 0 !== sw ? sw : dw,
                    className: "EffectInfoName SmallTextBold"
                  }), vw > 1 && (0, Hw.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, zw.D)(vw)
                  })]
                }), null !== Kw && (0, Hw.jsx)(fW, {
                  durationMs: Kw,
                  endsAtMs: ow
                })]
              })]
            }, dw)
          })), (0, Hw.jsx)(yK.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var pW = xw(3081),
      TW = xw(7630);

    function UW(ww) {
      let {
        className: dw,
        style: xw,
        vw: sw,
        maxPx: Kw,
        children: ow
      } = ww;
      console.assert("number" === typeof sw && "number" === typeof Kw, "vw and maxPx passed to Text must be numbers");
      const vw = window.innerWidth * (sw / 100) > Kw ? `${Kw}px` : `${sw}vw`;
      return (0, Hw.jsx)("div", {
        className: dw,
        style: {
          ...xw,
          fontSize: vw
        },
        children: ow
      })
    }
    var iW = xw(42933);

    function aW(ww) {
      let {
        tasks: dw,
        lastDisplayedTasks: xw
      } = ww;
      return (0, Hw.jsx)(Hw.Fragment, {
        children: Object.keys(dw).map((ww => (0, Hw.jsx)(AW, {
          task: dw[ww],
          lastDisplayedAs: xw[ww]
        }, dw[ww].text)))
      })
    }

    function AW(ww) {
      let {
        task: dw,
        lastDisplayedAs: xw
      } = ww;
      const [sw, Kw] = (0, ow.useState)(null !== xw && void 0 !== xw && xw.progress ? xw.progress / dw.goal : 0), [vw, Ow] = (0, ow.useState)(!1), [Ww, Sw] = (0, ow.useState)(dw.claimed || !1);
      return (0, ow.useEffect)((() => {
        Kw(dw.progress / dw.goal)
      }), [dw.progress, dw.goal]), Ww ? null : (0, Hw.jsxs)("div", {
        className: "Task",
        children: [(0, Hw.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Hw.jsx)(UW, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: dw.text
          })
        }), dw.progress < dw.goal ? (0, Hw.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== sw ? (0, Hw.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * sw + "%"
            }
          }) : null, (0, Hw.jsx)("div", {
            className: "TaskProgressText",
            children: `${dw.progress}/${dw.goal}`
          })]
        }) : (0, Hw.jsx)(AK.m, {
          className: "ClaimRewardButton",
          onClick: () => {
            Ow(!0)
          },
          children: (0, Hw.jsx)(UW, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), vw ? (0, Hw.jsx)(jW, {
          task: dw,
          close: () => {
            dw.claimed = !0, Sw(!0), Ow(!1)
          }
        }) : null]
      })
    }

    function jW(ww) {
      let {
        task: dw,
        close: xw
      } = ww;
      const [sw, Kw] = (0, ow.useState)({}), [vw, Ow] = (0, ow.useState)("closed");
      (0, ow.useEffect)((() => {
        let ww;
        return "animStart" === vw && (ww = setTimeout((() => {
          Ow("animEnd")
        }), 700)), () => {
          clearTimeout(ww)
        }
      }), [vw]), (0, iW.e)((() => {
        Dw.gameBridge.send("completeTask", dw.text)
      }));
      const Ww = (0, Iw.l)("currencyAmounts");
      return (0, Hw.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === vw ? "off" : "on",
        onClick: () => {
          if ("animEnd" === vw)
            if (0 === dw.rewards.length) xw(), Dw.gameBridge.send("completeTask", dw.text);
            else {
              const ww = {
                ...uK.c.get("currencyAmounts")
              };
              for (const dw in sw) ww[dw] = {
                ...ww[dw],
                amount: ww[dw].amount + sw[dw]
              };
              uK.c.apply({
                currencyAmounts: ww
              }), Ow("closed")
            }
          else "closed" === vw && (Kw(dw.rewards.pop()), Ow("animStart"))
        },
        children: [(0, Hw.jsx)("img", {
          className: "Chest",
          alt: "closed" !== vw ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==vw?"open":"closed"}.png`
        }), (0, Hw.jsx)("div", {
          className: "Rewards",
          children: "closed" !== vw ? Object.keys(sw).map((ww => {
            const dw = null === Ww || void 0 === Ww ? void 0 : Ww[ww];
            return !dw || dw.hidden ? null : (0, Hw.jsxs)("div", {
              className: "Reward",
              children: [(0, Hw.jsx)(hw.b, {
                name: dw.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: dw.iconColour
                }
              }), (0, Hw.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === vw ? 0 : sw[ww]
              })]
            }, ww)
          })) : null
        }), "animStart" === vw ? (0, Hw.jsx)(hW, {}) : null, (0, Hw.jsx)("div", {
          className: "ChestsLeft",
          children: dw.rewards.length
        })]
      })
    }

    function hW() {
      const [ww, dw] = (0, ow.useState)(0);
      (0, ow.useEffect)((() => {
        dw(1)
      }), []);
      return (0, Hw.jsx)(Hw.Fragment, {
        children: Array.from({
          length: 40
        }).map(((dw, xw) => (0, Hw.jsx)(hw.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * ww * Math.cos(xw / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * ww * Math.sin(xw / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === ww ? 1 : 0
          }
        }, xw)))
      })
    }

    function qW() {
      setTimeout((() => {
        const ww = new Image,
          dw = new Image;
        ww.src = "/textures/miscImages/Treasure Chest open.png", dw.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    Vw.c.get("requiredLibrariesLoaded") ? qW() : mw.m.subscribe("requiredLibrariesLoaded", qW);
    var uW = xw(5981),
      rW = xw(2059);

    function lW(ww) {
      var dw, xw;
      let {
        byId: sw,
        localId: Kw
      } = ww;
      return null === Kw ? null : null !== (dw = null === (xw = sw[Kw]) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : null
    }

    function kW(ww) {
      let {
        lbStats: dw,
        storedState: xw = {}
      } = ww;
      const {
        userContext: sw
      } = (0, BK.b)(), Kw = (0, Fw.j)("players", lW), [vw, Ow] = (0, ow.useState)(xw.selectedCat || (null === dw || void 0 === dw ? void 0 : dw[0]) || null), [Ww, bw] = (0, ow.useState)(xw.selectedTimeframe || "Today"), [mw, Yw] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        null === vw && null !== dw && dw.length > 0 && Ow(dw[0])
      }), [dw, vw]);
      const [tw, Mw] = (0, ow.useState)(xw.seeingTop || !1), [nw, Vw] = (0, ow.useState)(!1), Iw = (0, ow.useRef)(null), Nw = (0, ow.useCallback)((() => {
        null !== vw && null !== Ww && (Iw.current = {
          category: vw.value,
          timeframe: Ww,
          seeTop: tw
        }, Dw.gameBridge.send("requestLeaderboard", {
          category: vw.value,
          timeframe: Ww,
          seeTop: tw
        }), yw(!0), pw && Tw(null))
      }), [vw, Ww, xw, tw]);
      (0, ow.useEffect)((() => {
        Nw(), xw.selectedCat = vw, xw.selectedTimeframe = Ww, xw.seeingTop = tw
      }), [vw, Ww, xw, tw, Nw]), (0, ow.useEffect)((() => {
        if ((null === mw || void 0 === mw ? void 0 : mw.length) > 0)
          if (tw) tw && Vw(null === Ew(mw));
          else {
            for (const ww of mw)
              if (1 === ww.place) return void Vw(!1);
            Vw(!0)
          }
      }), [mw, tw]), (0, Sw.h)("leaderboardResponse", (ww => {
        let {
          category: dw,
          timeframe: xw,
          seeTop: sw,
          data: Kw
        } = ww;
        const ow = Iw.current;
        dw === (null === ow || void 0 === ow ? void 0 : ow.category) && xw === ow.timeframe && sw === ow.seeTop && (Yw(Kw), yw(!1))
      }));
      const [Pw, yw] = (0, ow.useState)(!0);

      function Ew(ww) {
        const dw = lW(Dw.gameBridge.latest("players"));
        for (let xw = 0; xw < ww.length; xw++)
          if (ww[xw].name === dw) return ww[xw].place;
        return null
      }
      const [fw, Jw] = (0, ow.useState)(!1), [pw, Tw] = (0, ow.useState)(null);
      return (0, ow.useEffect)((() => {
        if (mw && !fw) {
          const ww = Ew(mw);
          null !== ww && ww < (xw.lastSeenPlayerPlace || 0) && Tw(xw.lastSeenPlayerPlace - ww), Jw(!0)
        }
      }), [mw, xw, fw]), (0, ow.useEffect)((() => () => {
        (null === mw || void 0 === mw ? void 0 : mw.length) > 0 && (xw.lastSeenPlayerPlace = Ew(mw))
      }), [mw, xw]), sw.isLoggedIn() ? (0, Hw.jsxs)(Hw.Fragment, {
        children: [(0, Hw.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Hw.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Hw.jsx)(uW.c, {
              options: dw,
              value: vw,
              onChange: ww => {
                Ow(ww)
              }
            })
          }), (0, Hw.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Hw.jsx)(uW.c, {
              options: zw.qc,
              value: Ww,
              onChange: ww => {
                bw(ww.label)
              }
            })
          }), nw ? (0, Hw.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              Mw(!tw)
            },
            children: tw ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Hw.jsx)("div", {
          className: "LBTableWrapper",
          children: Pw ? (0, Hw.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Hw.jsx)(rW.b, {})
          }) : null === pw ? (0, Hw.jsxs)("table", {
            className: "LBTable",
            children: [(0, Hw.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, Hw.jsxs)("tr", {
                children: [(0, Hw.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, Hw.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, Hw.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: vw.label.toUpperCase()
                })]
              })
            }), (0, Hw.jsx)("tbody", {
              children: mw.map((ww => (0, Hw.jsxs)("tr", {
                className: "LBTableTR " + (ww.name === Kw ? "LBTableTRYou" : ""),
                children: [(0, Hw.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${ww.place}`
                }), (0, Hw.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, Hw.jsx)(Cw.c, {
                    text: [{
                      entityName: ww.name
                    }]
                  })
                }), (0, Hw.jsx)("td", {
                  className: "LBTableTD",
                  children: ww.stat
                })]
              }, ww.place)))
            })]
          }) : (0, Hw.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              Tw(null)
            },
            children: (0, Hw.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Hw.jsx)("div", {
                className: "TriangleUp"
              }), (0, Hw.jsx)("div", {
                className: "LBIncreaseText",
                children: `${pw} Place${pw>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Hw.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Hw.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Hw.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var QW = xw(5165);
    const RW = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        onClose: xw
      } = ww;
      (0, Jw.d)();
      const sw = (0, Iw.l)("_tasks"),
        Kw = (0, Iw.l)("_availableLeaderboards"),
        [vw, Ow] = (0, ow.useState)({});
      sw && Object.keys(sw).length > 0 && 0 === Object.keys(vw).length && Ow(sw);
      const [Ww] = (0, ow.useState)({
        tasks: {},
        leaderboard: {}
      }), Sw = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!sw && Object.keys(sw).length > 0,
          content: (0, Hw.jsx)(aW, {
            tasks: sw,
            lastDisplayedTasks: vw
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Kw || void 0 === Kw ? void 0 : Kw.length) > 0,
          content: (0, Hw.jsx)(kW, {
            lbStats: Kw,
            storedState: Ww.leaderboard
          })
        }
      };

      function Cw() {
        for (const ww in Sw)
          if (Sw[ww].getIsDefined()) return ww;
        return null
      }
      const [bw, mw] = (0, ow.useState)(Cw());

      function Dw() {
        Ow({
          ...sw
        }), xw()
      }(0, ow.useEffect)((() => {
        bw || mw(Cw())
      }), [Cw()]), (0, TW.b)(!0, bw && dw), (0, ow.useEffect)((() => {
        dw && !bw && (console.log("CLOSE"), Dw())
      }), [dw, bw]);
      const [Yw, tw] = (0, ow.useState)(!1);
      return (0, ow.useEffect)((() => {
        dw && bw && !Yw && tw(!0)
      }), [dw, Yw, bw]), (0, ow.useEffect)((() => {
        !Yw && sw && "tasks" !== bw && mw("tasks")
      }), [Yw, sw, bw]), (0, Hw.jsx)(Hw.Fragment, {
        children: bw ? (0, Hw.jsx)(hK.d, {
          className: "RetentionFeaturesWrapper",
          show: dw,
          children: (0, Hw.jsxs)(TK.d, {
            close: Dw,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Hw.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Hw.jsx)(eW, {}), (0, Hw.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Hw.jsx)(zW, {
                  setCategory: mw,
                  menuCategories: Sw,
                  selectedCat: bw
                }), (0, Hw.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Sw[bw].content
                })]
              })]
            }), (0, Hw.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Wx.featureFlags.useDiscord && (0, Hw.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Hw.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Hw.jsx)(GW, {
                    tasks: sw
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function zW(ww) {
      let {
        selectedCat: dw,
        setCategory: xw,
        menuCategories: sw
      } = ww;
      return (0, Hw.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(sw).map((ww => sw[ww].getIsDefined() ? (0, Hw.jsx)(iK.e, {
          level: 2,
          className: "MenuHeaderCategory " + (ww === dw ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            xw(ww)
          },
          children: sw[ww].Title
        }, ww) : null))
      })
    }

    function eW() {
      const ww = (0, Iw.l)("currencyAmounts");
      return (0, Hw.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== ww && void 0 !== ww ? ww : {}).map((dw => {
          const xw = ww[dw];
          return xw.hidden ? null : (0, Hw.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Hw.jsx)(hw.b, {
              name: xw.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: xw.iconColour
              }
            }), (0, Hw.jsx)("div", {
              className: "UiCurrencyAmount",
              children: xw.amount
            })]
          }, dw)
        }))
      })
    }

    function GW(ww) {
      let {
        tasks: dw
      } = ww;
      return (0, Hw.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Nw.k.setItem("DiscordPressed", !0), Dw.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, QW.b)("discord_visit"), "joinDiscord" in dw && mw.m.Mb("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Hw.jsx)(hw.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Hw.jsx)(pW.d, {})]
      })
    }
    var FW = xw(39744),
      ZW = xw(8669),
      XW = xw(456),
      BW = xw(1603),
      LW = xw(1912),
      gW = xw(4019),
      wS = xw(3269),
      dS = xw(3344),
      xS = xw(2882),
      sS = xw(1631),
      KS = xw(42940),
      oS = xw(42942),
      vS = xw(42946);

    function OS() {
      return (0, Hw.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((ww, dw) => (0, Hw.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, Hw.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, Hw.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, Hw.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, Hw.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, Hw.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, dw)))
      })
    }
    var WS = xw(42948),
      SS = xw(42952),
      CS = xw(3430);

    function HS(ww) {
      let {
        playersHere: dw,
        exclude: xw,
        gJ: sw
      } = ww;
      const {
        t: Kw
      } = (0, Pw.I)(), vw = (0, CS.j)(CS.h), [Ow, Ww] = (0, ow.useState)([]), Sw = [], Cw = (ww, dw) => {
        const sw = [...xw, ...Sw.map((ww => ww.player.name))];
        Sw.length < 3 && !(0, oS.l)(sw, ww.name) && Sw.push({
          player: ww,
          status: dw
        })
      };
      for (const ow of dw) Cw((0, SS.e)(ow.name, ow.cosmetics, ow.ranks), Kw("worldSocial:inThisWorld"));
      if ("loaded" === vw.state.status)
        for (const ow of vw.state.recentPlayers) ow.preview.name && !ow.preview.isError && Cw({
          ...ow.preview,
          location: {
            status: "offline"
          }
        }, Kw("worldSocial:playedWithYou"));
      const bw = ww => {
        Ww((dw => [...dw, ww])), sw(ww).finally((() => {
          Ww((dw => dw.filter((dw => dw !== ww))))
        }))
      };
      return (0, Hw.jsx)(Hw.Fragment, {
        children: Sw.map(((ww, dw) => {
          let {
            player: xw,
            status: sw
          } = ww;
          return (0, Hw.jsx)(SS.d, {
            zIndex: Sw.length - dw,
            player: xw,
            status: sw,
            onSendFriendRequest: () => {
              bw(xw.name)
            },
            actions: (0, Hw.jsx)(LW.g, {
              tooltipInner: (0, Hw.jsx)(Hw.Fragment, {
                children: Kw("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Hw.jsx)(AK.f, {
                className: "FriendRequestButton",
                disabled: Ow.includes(xw.name),
                ariaLabel: `${Kw("recentPlayers:addFriend")} ${xw.name}`,
                onClick: () => {
                  bw(xw.name)
                },
                children: (0, Hw.jsx)(hw.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${xw.name}`)
        }))
      })
    }
    var bS = xw(42964),
      mS = xw(3281),
      DS = xw(801),
      YS = xw(7702);
    const tS = ["auto", "auto_existing"];

    function cS(ww) {
      return tS.includes(ww)
    }

    function MS(ww, dw) {
      const xw = (0, DS.gb)(ww);
      return null !== dw && (0, DS.gb)(dw) === xw || (0, YS.e)().some((ww => (0, DS.gb)(ww.name) === xw))
    }
    const nS = new Set;

    function VS(ww) {
      return `worldSocialSeen:${ww}`
    }

    function IS(ww) {
      return !ww || nS.has(ww) || !0 === Nw.k.getItem(VS(ww))
    }

    function NS(ww) {
      ww && !nS.has(ww) && (nS.add(ww), Nw.k.setItem(VS(ww), !0))
    }
    var PS = xw(5007),
      yS = xw(5014);

    function ES(ww) {
      let {
        show: dw,
        onClose: xw,
        opener: sw
      } = ww;
      const {
        lobbyName: vw,
        shownLobbyName: Ow
      } = (0, Fw.k)("connectedGame");
      return (0, ow.useEffect)((() => {
        dw && (0, Kw.reportAnalyticsClick)({
          id: "world_social.open",
          value: sw
        })
      }), [dw]), (0, Hw.jsx)(TK.d, {
        show: dw && null !== vw,
        close: xw,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== sw,
        children: dw && null !== vw && (0, Hw.jsx)(fS, {
          lobbyName: vw,
          worldCode: null !== Ow && void 0 !== Ow ? Ow : vw,
          onClose: xw
        }, vw)
      })
    }

    function fS(ww) {
      var dw;
      let {
        lobbyName: xw,
        worldCode: sw,
        onClose: vw
      } = ww;
      const {
        t: Ow
      } = (0, Pw.I)(), Ww = (0, ow.useRef)(null), {
        settings: Sw,
        unconfirmed: Cw,
        loading: bw,
        change: mw,
        retry: Dw
      } = (0, KS.j)(xw), Yw = (0, xW.i)(), tw = (0, Fw.k)("players"), Mw = (0, Fw.k)("hiddenPlayerNames"), [nw, Vw] = (0, ow.useState)([]), [Iw, Nw] = (0, ow.useState)([]), [yw, Ew] = (0, ow.useState)(!1), fw = (0, PS.b)(), Jw = (0, ow.useMemo)((() => {
        var ww, dw;
        const xw = null === tw.localId ? null : null !== (ww = null === (dw = tw.byId[tw.localId]) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null;
        return tw.ids.flatMap((ww => {
          const dw = tw.byId[ww];
          return null !== dw && void 0 !== dw && dw.name && dw.name !== xw ? [{
            name: dw.name,
            cosmetics: dw.cosmetics,
            ranks: dw.ranks
          }] : []
        }))
      }), [tw]), pw = (0, ow.useMemo)((() => (0, oS.i)(Yw.friends, xw, Jw.map((ww => ww.name)))), [Yw.friends, xw, Jw]), Tw = Wx.featureFlags.canSeeRealPlayerNames ? Jw.filter((ww => null === (0, sS.c)(ww.name, Mw))) : [], Uw = null !== Sw && void 0 !== Sw && Sw.canManage ? Sw : null, iw = null !== Uw, aw = null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.visibility) && void 0 !== dw ? dw : null, Aw = "whitelist" === (null === Uw || void 0 === Uw ? void 0 : Uw.visibility), jw = "private" === aw || "whitelist" === aw && !iw, {
        userContext: qw
      } = (0, BK.b)();
      (0, ow.useEffect)((() => {
        iw && MS(xw, qw.getPersonalWorldLobbyName()) && NS(qw.whamm)
      }), [iw, xw, qw]);
      const uw = jw ? Ow("whitelist" === aw ? "socialBar:inviteWorldManagersOnly" : iw ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        rw = null === uw;
      (0, ow.useEffect)((() => jw ? void 0 : sW.f.quietFriendAdded()), [jw]), (0, ow.useEffect)((() => sW.f.quietFriendRequests()), []);
      const lw = (0, ow.useRef)(!1);
      (0, ow.useEffect)((() => {
        const ww = Ww.current,
          dw = !lw.current;
        lw.current = !0;
        const xw = null === document.activeElement || document.activeElement === document.body;
        null !== ww && void 0 !== ww && ww.contains(document.activeElement) || !dw && !xw || (0, px.h)() || null === ww || void 0 === ww || ww.focus({
          preventScroll: !0
        })
      }), [rw]), (0, ow.useEffect)((() => {
        const ww = ww => {
          "Escape" !== ww.key || null !== document.activeElement && document.activeElement !== document.body || vw()
        };
        return document.addEventListener("keydown", ww), () => {
          document.removeEventListener("keydown", ww)
        }
      }), [vw]);
      const kw = Yw.loading && 0 === Yw.friends.length,
        Qw = Yw.friends.flatMap((ww => ww.name ? [ww.name] : [])),
        Rw = nw.filter((ww => !(0, oS.l)(Qw, ww))),
        zw = pw.length + 3,
        ew = Rw.length + zw,
        Gw = yw ? Yw.requests : Yw.requests.slice(0, 1),
        Zw = async function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const xw of (0, oS.n)(ww, ZW.B)) {
            if (!await mw({
                whitelistAdd: xw
              }, (ww => (0, oS.r)(ww, xw, !0)), {
                quiet: dw
              })) return !1
          }
          return !0
        }, Xw = ww => {
          if (Aw && Uw) return {
            on: (0, oS.l)(Uw.whitelist, ww),
            onChange: dw => {
              (0, Kw.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: dw ? "on" : "off"
              }), mw(dw ? {
                whitelistAdd: [ww]
              } : {
                whitelistRemove: ww
              }, (xw => (0, oS.r)(xw, [ww], dw)))
            }
          }
        }, Bw = async (ww, dw) => {
          (0, Kw.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: dw
          });
          const xw = await (0, dS.l)(ww, "world_social");
          return (0, dS.d)(xw, ww, {
            announceSent: !1
          }), "failed" !== xw.kind && ("sent" === xw.kind && Vw((dw => (0, oS.l)(dw, ww) ? dw : [...dw, ww])), Aw && await Zw([ww]), !0)
        };
      return (0, Hw.jsxs)(iK.e, {
        level: 3,
        surface: "panel",
        ref: Ww,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: ww => {
          ww.target === ww.currentTarget && " " === ww.key && ww.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Hw.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Hw.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Ow("worldSocial:title")
          }), (0, Hw.jsx)(AK.i, {
            className: "WorldSocialClose",
            onClick: vw
          })]
        }), (0, Hw.jsx)(vS.c, {
          worldCode: sw,
          message: uw,
          discordInvite: (0, QK.isDiscordClient)(),
          pending: Cw
        }), null === Sw && !bw && (0, Hw.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: Dw,
          children: Ow("worldSocial:loadFailed")
        }), iw && null !== aw && (0, Hw.jsx)(WS.e, {
          visibility: aw,
          onPick: ww => {
            (async ww => {
              if (ww === aw) return;
              (0, Kw.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: ww
              });
              const dw = [...mS.f.getRecentlyInvited(xw), ...Iw],
                sw = "whitelist" === ww && Sw ? (0, oS.f)(pw, dw, Sw.whitelist) : [];
              await mw({
                setVisibility: ww
              }, (dw => ({
                ...dw,
                visibility: ww
              }))) && await Zw(sw)
            })(ww)
          }
        }), Yw.requests.length > 0 && (0, Hw.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, Hw.jsx)(gW.d, {
            label: (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)(hw.b, {
                name: xS.h
              }), " ", Ow("socialBar:requests")]
            }),
            meta: (0, Hw.jsxs)(Hw.Fragment, {
              children: [Yw.requests.length, Yw.requests.length === BW.u && (0, Hw.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: Ow("socialBar:limitReached")
              }), !yw && Yw.requests.length > 1 && (0, Hw.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  Ew(!0)
                },
                children: Ow("worldSocial:moreRequests", {
                  count: Yw.requests.length - 1
                })
              })]
            })
          }), (0, Hw.jsx)("div", {
            className: "PlayerRows",
            children: Gw.map(((ww, dw) => (0, Hw.jsx)(SS.d, {
              zIndex: Gw.length - dw,
              player: ww,
              actions: (0, Hw.jsxs)(Hw.Fragment, {
                children: [(0, Hw.jsx)(LW.g, {
                  tooltipInner: (0, Hw.jsx)(Hw.Fragment, {
                    children: Ow("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, Hw.jsx)(AK.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Ow("general:accept")} ${ww.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, dS.h)(ww.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, Hw.jsx)(hw.b, {
                      name: "check"
                    })
                  })
                }), (0, Hw.jsx)(LW.g, {
                  tooltipInner: (0, Hw.jsx)(Hw.Fragment, {
                    children: Ow("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, Hw.jsx)(AK.h, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Ow("general:decline")} ${ww.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, dS.h)(ww.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, Hw.jsx)(hw.b, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${ww.name}`)))
          })]
        }), (0, Hw.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, Hw.jsx)(gW.d, {
            label: (0, Hw.jsxs)(Hw.Fragment, {
              children: [(0, Hw.jsx)(hw.b, {
                name: xS.e
              }), " ", Ow("socialBar:friends")]
            }),
            meta: Yw.loaded && !jw ? Yw.friends.length : void 0
          }), (0, Hw.jsx)(bS.b, {
            label: Ow("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: Ow("worldSocial:addFriendPlaceholder"),
            onSubmit: async ww => await Bw(ww, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), kw && (0, Hw.jsx)(OS, {}), !kw && (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsxs)("div", {
              className: "PlayerRows",
              children: [Rw.map(((ww, dw) => (0, Hw.jsx)(SS.d, {
                zIndex: ew - dw,
                player: (0, SS.e)(ww, null),
                status: Ow("worldSocial:requestSent"),
                rb: Xw(ww)
              }, `request:${ww}`))), !jw && pw.map(((ww, dw) => (0, Hw.jsx)(SS.b, {
                zIndex: zw - dw,
                row: ww,
                rb: Xw(ww.friend.name),
                canInvite: (0, oS.b)(Sw) && "here" !== ww.place,
                pending: Cw,
                invited: Iw.includes(ww.friend.name),
                onInvite: () => {
                  (async ww => {
                    (0, Kw.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const dw = () => {
                      Nw((dw => dw.filter((dw => dw !== ww))))
                    };
                    Nw((dw => [...dw, ww]));
                    const sw = (0, oS.p)(Sw, ww);
                    if ("none" !== sw) {
                      const xw = Zw([ww], "quiet" === sw);
                      if ("required" === sw && !await xw) return void dw()
                    }
                    await (0, wS.r)(ww, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (mS.f.record(xw, ww), setTimeout(dw, XW.E)) : dw()
                  })(ww.friend.name)
                }
              }, ww.friend.name))), Yw.loaded && 0 === Yw.friends.length && (0, Hw.jsx)(HS, {
                playersHere: Tw,
                exclude: nw,
                gJ: ww => Bw(ww, "suggestion")
              })]
            }), Aw && Yw.loaded && 0 === Yw.friends.length && 0 === Rw.length && (0, Hw.jsx)("div", {
              className: "WorldSocialEmpty",
              children: Ow("worldSocial:whitelistNoFriends")
            })]
          })]
        }), fw && (0, Hw.jsxs)(AK.Y, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, yS.g)({
              page: "players",
              source: "invite_popup"
            }), vw()
          },
          children: [(0, Hw.jsx)(hw.b, {
            name: "users-gear"
          }), " ", Ow("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var JS = xw(5048);

    function pS(ww) {
      let {
        show: dw,
        onClose: xw,
        option: sw
      } = ww;
      const Kw = (0, Fw.j)("connectedGame", (ww => (0, JS.e)(ww) ? ww.lobbyName : null));
      return function(ww) {
        const {
          gameEntrySource: dw,
          loadingOverlayVisible: xw
        } = (0, Vw.o)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: sw
        } = (0, BK.b)(), Kw = (0, Fw.k)("localPlayerAlive"), vw = (0, Fw.j)("players", (ww => null !== ww.localId && void 0 !== ww.byId[ww.localId])), Ow = (0, tw.j)(), Ww = (0, ow.useRef)(null), Sw = (0, ow.useRef)(null), Cw = "worldCreation" === dw, Hw = sw.whamm, bw = sw.getPersonalWorldLobbyName();
        (0, ow.useEffect)((() => {
          var dw;
          null !== ww && (null === (dw = Sw.current) || void 0 === dw ? void 0 : dw.lobbyName) !== ww && null !== aS(ww, Cw, Hw, bw) && (Sw.current = (0, KS.g)(ww))
        }), [Cw, ww, Hw, bw]), (0, ow.useEffect)((() => {
          if (null !== ww && (!xw && Kw && vw)) return Ow.whenShown((() => {
            var dw;
            const xw = Ww.current === ww ? null : aS(ww, Cw, Hw, bw);
            if (null === xw) return;
            const sw = (null === (dw = Sw.current) || void 0 === dw ? void 0 : dw.lobbyName) === ww ? Sw.current : (0, KS.g)(ww);
            Sw.current = null, Ww.current = ww,
              function(ww, dw, xw, sw) {
                const {
                  lobbyName: Kw
                } = ww, ow = () => {
                  ! function(ww, dw) {
                    if (!uS()) return void dw(!0);
                    const xw = performance.now() + hS;
                    let sw = 0;
                    const Kw = () => {
                      sw = uS() ? 0 : sw + 1, sw >= 2 ? dw(!0) : !qS(ww) || performance.now() > xw ? dw(!1) : setTimeout(Kw, jS)
                    };
                    setTimeout(Kw, jS)
                  }(Kw, (ow => {
                    var vw;
                    sw();
                    const Ow = "auto_existing" === dw && IS(xw);
                    ow && qS(Kw) && !US(Kw) && !Ow && (AS(ww) ? iS(Kw) : (iS(Kw), NS(xw), (0, KS.d)(ww), Cd.f.toggleDialog("inviteLink", dw), "inviteLink" !== (null === (vw = Cd.f.topDialog()) || void 0 === vw ? void 0 : vw.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === dw && !AS(ww)) return void ow();
                ww.response.then((ww => {
                  if (!("error" in ww)) return ww.settings.canManage ? void ow() : (iS(Kw), void sw());
                  sw()
                }))
              }(sw, xw, Hw, (() => {
                Ww.current === ww && (Ww.current = null)
              }))
          }))
        }), [Ow, Cw, xw, ww, Kw, vw, Hw, bw])
      }(Kw), (0, ow.useEffect)((() => {
        dw && null !== Kw && iS(Kw)
      }), [dw, Kw]), null !== Kw ? (0, Hw.jsx)(ES, {
        show: dw,
        onClose: xw,
        opener: cS(sw) ? sw : "icon"
      }) : (0, Hw.jsx)(FW.e, {
        show: dw,
        onClose: xw
      })
    }
    const TS = new Set;

    function US(ww) {
      return TS.has(ww) || !!Nw.n.getItem(`worldSocialShown:${ww}`)
    }

    function iS(ww) {
      TS.add(ww), Nw.n.setItem(`worldSocialShown:${ww}`, !0)
    }

    function aS(ww, dw, xw, sw) {
      return US(ww) ? null : function(ww) {
        let {
          justMade: dw,
          playerId: xw,
          lobbyName: sw,
          personalWorld: Kw
        } = ww;
        return dw ? "auto" : !IS(xw) && MS(sw, Kw) ? "auto_existing" : null
      }({
        justMade: dw,
        playerId: xw,
        lobbyName: ww,
        personalWorld: sw
      })
    }

    function AS(ww) {
      let {
        answer: dw
      } = ww;
      return null !== dw && "settings" in dw && !dw.settings.canManage
    }
    const jS = 500,
      hS = 3e4;

    function qS(ww) {
      return "inGame" === Vw.c.get("gameState") && Dw.gameBridge.latest("connectedGame").lobbyName === ww
    }

    function uS() {
      return (0, px.h)() || Vw.c.get("loadingOverlayVisible") || (0, Cx.q)()
    }
    var rS = xw(42243),
      lS = xw(6709),
      kS = xw(2805),
      QS = xw(6703);

    function RS(ww, dw, xw) {
      return QS.b.overridesTexture(ww) ? QS.b.getTexture(ww, dw).url : xw
    }
    var zS = xw(14802);
    const eS = (ww, dw) => {
        (0, ow.useEffect)((() => {
          setTimeout((() => {
            ww && ww.current && ww.current.focus()
          }), 1)
        }), [dw])
      },
      GS = (0, ow.memo)((function(ww) {
        let {
          isInputActive: dw,
          onClose: xw,
          onChange: sw,
          textAreaRef: Kw,
          fontSize: ow,
          lineHeight: vw,
          currText: Ow
        } = ww;
        return (0, Hw.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Hw.jsx)("img", {
            src: RS("board_full", lS.g.BLOCK, zS),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Hw.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Ow,
            ref: Kw,
            style: {
              fontSize: `${ow}rem`,
              lineHeight: `${vw}rem`
            },
            onKeyDown: ww => {
              "Escape" !== ww.key && (ww.stopPropagation(), "Tab" === ww.key && function(ww) {
                ww.preventDefault();
                const dw = ww.target,
                  {
                    value: xw
                  } = dw;
                let sw = dw.selectionStart,
                  Kw = dw.selectionEnd,
                  ow = xw.slice(sw, Kw);
                if (!ow.includes("\n") && !ww.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; sw > 0 && "\n" !== xw[sw - 1];) sw--;
                const vw = "\n" === xw[Kw - 1];
                vw && Kw--;
                ow = xw.slice(sw, Kw);
                const Ow = ow.split("\n").map((dw => ww.shiftKey ? dw.replace(/^\t/, "") : "\t" + dw)).join("\n");
                if (ww.shiftKey && xw.slice(sw, Kw) === Ow) return;
                let {
                  selectionStart: Ww
                } = dw;
                dw.setSelectionRange(sw, Kw), Ww > sw && (!ww.shiftKey || "\t" === ow[0]) && (Ww += ww.shiftKey ? -1 : 1);
                Kw = sw + Ow.length + (vw ? 1 : 0), document.execCommand("insertText", !1, Ow), dw.setSelectionRange(Ww, Kw)
              }(ww), (0, kS.t)(ww.code) && xw())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: sw
          })]
        })
      }));

    function FS(ww) {
      return 1.3 * ww
    }

    function ZS(ww, dw, xw) {
      return xw ? (0, rS.l)(ww, dw, xw.width, xw.height) : (0, rS.f)(ww, dw)
    }
    const XS = (0, ow.memo)((function(ww) {
        var dw, xw, sw;
        let {
          show: Kw,
          onOpen: vw,
          onClose: Ow
        } = ww;
        const [Ww, Sw] = (0, ow.useState)(null), Cw = (0, ow.useRef)(null), bw = ww => {
          Cw.current = ww, Sw(ww)
        }, mw = (0, ow.useCallback)((() => {
          const ww = Cw.current;
          Cw.current = null, ww && function(ww) {
            let {
              pos: dw,
              noticeboardSpan: xw,
              text: sw,
              textSize: Kw,
              openedWith: ow
            } = ww;
            xw && sw === ow.text && Kw === ow.textSize || Dw.gameBridge.send("writeOnBoard", {
              pos: dw,
              text: sw,
              bS: (0, rS.s)(ow.text),
              textSize: Kw
            })
          }(ww)
        }), []);
        (0, ow.useLayoutEffect)((() => Kw ? mw : void 0), [Kw, mw]), (0, Fw.e)("boardEditRequested", (ww => {
          var dw, xw;
          if (!Wx.featureFlags.canSeePlayerWrittenText) return;
          if (Kw) return void Ow();
          if (null === ww) return;
          const {
            pos: sw,
            noticeboardSpan: ow,
            text: Ww
          } = ww, Sw = null !== (dw = null !== (xw = ww.textSize) && void 0 !== xw ? xw : Nw.k.getItem("lastBoardTextSize")) && void 0 !== dw ? dw : 0;
          bw({
            pos: sw,
            noticeboardSpan: ow,
            text: Ww,
            typed: Ww,
            textSize: Sw,
            openedWith: {
              text: Ww,
              textSize: Sw
            }
          }), Nw.k.setItem("lastBoardTextSize", Sw), vw()
        }));
        const Yw = (0, ow.useRef)(null);
        eS(Yw, Kw), (0, Hx.x)(Yw, {
          kind: "sign",
          submit: Ow
        });
        const tw = (0, ow.useRef)(null);
        (0, ow.useLayoutEffect)((() => {
          if (Kw) return (0, Ix.b)((ww => {
            var dw;
            let {
              top: xw
            } = ww;
            null === (dw = tw.current) || void 0 === dw || dw.style.setProperty("--visible-top", `${xw}px`)
          }))
        }), [Kw]), (0, ix.c)("WriteOnBoardOpen", Kw);
        const Mw = null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.textSize) && void 0 !== dw ? dw : 0,
          nw = function(ww, dw) {
            const xw = rS.d[ww];
            if (!dw) return xw.uiFontSize;
            const {
              numLines: sw,
              charsPerLine: Kw
            } = (0, rS.x)(dw.width, dw.height, ww);
            return xw.uiFontSize * Math.min(xw.charsPerLine / Kw, xw.numLines / sw)
          }(Mw, null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.noticeboardSpan) && void 0 !== xw ? xw : null),
          Vw = FS(nw);
        return (0, Hw.jsxs)(TK.d, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: Ow,
          escDoesExit: !0,
          show: Kw,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Hw.jsx)(GS, {
            isInputActive: () => Kw,
            onClose: Ow,
            onChange: ww => {
              const dw = ZS(ww.target.value, Mw, Ww.noticeboardSpan);
              dw !== Ww.text && bw({
                ...Ww,
                text: dw,
                typed: dw
              })
            },
            textAreaRef: Yw,
            fontSize: nw,
            lineHeight: Vw,
            currText: null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.text) && void 0 !== sw ? sw : ""
          }), (0, Hw.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: tw,
            onMouseDown: ww => {
              ww.preventDefault()
            },
            children: [(0, Hw.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, Hw.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((ww, dw) => (0, Hw.jsx)(AK.f, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var ww;
                  ww = dw, bw({
                    ...Ww,
                    textSize: ww,
                    text: ZS(Ww.typed, ww, Ww.noticeboardSpan)
                  }), Nw.k.setItem("lastBoardTextSize", ww)
                },
                disabled: Mw === dw,
                children: ww
              }, ww)))
            })]
          })]
        })
      })),
      BS = (0, ow.memo)((function(ww) {
        let {
          show: dw,
          onOpen: xw,
          onClose: sw
        } = ww;
        const [Kw, vw] = (0, ow.useState)(""), Ow = () => {
          sw(), Dw.gameBridge.send("writeNameTag", Kw)
        };
        (0, Sw.h)("EditNameTag", (ww => {
          Wx.featureFlags.canSeePlayerWrittenText && null !== ww && (vw(ww), xw())
        }));
        const Ww = (0, ow.useRef)(null);
        eS(Ww, dw), (0, Hx.x)(Ww, {
          kind: "nameTag",
          submit: Ow
        });
        const Cw = rS.E.nameTag.uiFontSize,
          bw = FS(Cw);
        return (0, Hw.jsxs)(TK.d, {
          className: "WriteOnBoardBg",
          close: Ow,
          escDoesExit: !0,
          show: dw,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Hw.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Hw.jsx)(GS, {
              isInputActive: () => dw,
              onClose: Ow,
              onChange: ww => {
                const dw = ww.target.value.replaceAll("\n", "");
                vw((0, rS.o)(dw, "nameTag"))
              },
              textAreaRef: Ww,
              fontSize: Cw,
              lineHeight: bw,
              currText: Kw
            })
          }), (0, Hw.jsx)(AK.f, {
            onClick: Ow,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var LS = xw(821),
      gS = xw(22908);

    function wC(ww, dw, xw, sw, Kw) {
      const ow = (0, LS.cb)(ww);
      return ow[dw] = xw, {
        pages: ow,
        title: sw,
        published: Kw
      }
    }
    class dC {
      constructor(ww) {
        this.read = ww, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(ww) {
        this.clearTimer(), this.sentKey = JSON.stringify(ww), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(ww) {
        const dw = this.sentAt + 600 - Date.now();
        dw <= 0 ? this.sendIfChanged(ww) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), dw))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(ww) {
        this.clearTimer();
        const dw = JSON.stringify(ww);
        this.opening || dw === this.sentKey || (this.sentKey = dw, this.sentSinceOpen = !0, this.sentAt = Date.now(), Dw.gameBridge.send("writeBook", ww))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const xC = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        onOpen: xw,
        onClose: sw
      } = ww;
      const [Kw, vw] = (0, ow.useState)(""), [Ow, Ww] = (0, ow.useState)(0), [Cw, bw] = (0, ow.useState)(!1), [mw, Dw] = (0, ow.useState)((0, LS.cb)([])), [Yw, tw] = (0, ow.useState)("Title"), [Mw, nw] = (0, ow.useState)(!0), Vw = () => wC(mw, Ow, Kw, Yw, !Mw), Iw = (0, ow.useRef)(Vw), [Nw] = (0, ow.useState)((() => new dC((() => Iw.current()))));
      (0, ow.useLayoutEffect)((() => {
        Iw.current = Vw, Nw.rendered()
      })), (0, ow.useEffect)((() => {
        if (!dw) return;
        const ww = () => {
            "hidden" === document.visibilityState && Nw.saveNow()
          },
          xw = () => {
            Nw.saveNow()
          };
        return document.addEventListener("visibilitychange", ww), window.addEventListener("pagehide", xw), () => {
          document.removeEventListener("visibilitychange", ww), window.removeEventListener("pagehide", xw), Nw.saveNow()
        }
      }), [dw, Nw]);
      (0, Sw.h)("gameConnectionResumed", (() => {
        Nw.resumed()
      })), (0, Sw.h)("EditBook", (ww => {
        let {
          pages: dw,
          title: sw,
          isPublished: Kw
        } = ww;
        var ow, Ow;
        Wx.featureFlags.canSeePlayerWrittenText && (null !== dw ? (Nw.opened(wC(dw, 0, null !== (ow = dw[0]) && void 0 !== ow ? ow : "", sw, Kw)), Dw(dw), vw(null !== (Ow = dw[0]) && void 0 !== Ow ? Ow : ""), tw(sw), Ww(0), bw(!1), nw(!Kw), xw()) : Dw((0, LS.cb)([])))
      }));
      const Pw = (0, ow.useRef)(null),
        yw = (0, ow.useRef)(null);
      eS(Pw, dw), (0, Hx.x)(Pw, {
        kind: "book"
      }), (0, Hx.x)(yw, {
        kind: "pO"
      });
      const Ew = rS.E.book.uiFontSize,
        fw = FS(Ew),
        Jw = ww => {
          Cw && (mw[Ow] = Kw, bw(!1)), vw(mw[ww]), Ww(ww)
        };
      return (0, Hw.jsxs)(TK.d, {
        className: "WriteOnBoardBg",
        close: () => {
          Nw.saveNow(), sw()
        },
        escDoesExit: !0,
        show: dw,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Hw.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Hw.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Yw,
            ref: yw,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${fw}rem`
            },
            onKeyDown: ww => {
              Mw && ww.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ww => {
              let dw = ww.target.value;
              dw = (0, rS.o)(dw, "pO"), tw(dw)
            },
            readOnly: !Mw
          }), (0, Hw.jsx)("img", {
            src: RS("book_page", lS.g.ITEM, gS),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Hw.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Hw.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: Kw,
              ref: Pw,
              style: {
                fontSize: `${Ew}rem`,
                lineHeight: `${fw}rem`
              },
              onKeyDown: ww => {
                Mw && ww.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: ww => {
                const dw = ww.target.value;
                vw((0, rS.o)(dw, "book")), bw(!0)
              },
              readOnly: !Mw
            })
          })]
        }), (0, Hw.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Hw.jsx)(AK.f, {
            disabled: 0 === Ow,
            onClick: () => {
              Jw(Ow - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Hw.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Hw.jsx)(AK.f, {
            disabled: 9 === Ow,
            onClick: () => {
              Jw(Ow + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Hw.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Hw.jsx)(AK.f, {
            onClick: () => {
              nw(!Mw), Nw.save({
                ...Vw(),
                published: Mw
              })
            },
            className: "BookNavButton",
            children: Mw ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var sC = xw(5035),
      KC = xw(13433);

    function oC(ww) {
      let {
        show: dw,
        buttons: xw
      } = ww;
      const {
        t: sw
      } = (0, Pw.I)(), Kw = (0, ow.useRef)(null);
      return (0, ow.useEffect)((() => {
        var ww, xw;
        const sw = dw ? (0, sC.v)() : null;
        if (!sw || !(0, Bw.i)()) return;
        const ow = (0, sC.k)().findIndex((ww => ww.id === sw));
        (0, KC.o)(null !== (ww = null === (xw = Kw.current) || void 0 === xw ? void 0 : xw.children[ow]) && void 0 !== ww ? ww : null)
      }), [dw]), 0 === xw.length ? null : (0, Hw.jsx)("div", {
        ref: Kw,
        className: "ClientGameInventoryButtons",
        onPointerDown: ww => {
          ww.stopPropagation()
        },
        onPointerUp: ww => {
          ww.stopPropagation()
        },
        children: xw.map((ww => {
          const dw = sw(ww.labelKey);
          return (0, Hw.jsxs)(AK.m, {
            className: ww.className,
            disabled: ww.disabled,
            onClick: () => {
              (0, sC.q)(ww)
            },
            ariaLabel: ww.iconOnly ? dw : void 0,
            title: ww.iconOnly ? dw : void 0,
            children: [ww.icon && (0, Hw.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === ww.icon.kind && (0, Hw.jsx)(Aw.e, {
                itemName: ww.icon.name,
                amount: 0
              }), "image" === ww.icon.kind && (0, Hw.jsx)("img", {
                src: ww.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === ww.icon.kind && (0, Hw.jsx)(hw.b, {
                name: ww.icon.name
              })]
            }), !ww.iconOnly && dw]
          }, ww.id)
        }))
      })
    }
    var vC = xw(40093),
      OC = xw(39608),
      WC = xw(1859);
    let SC = null;
    window.setShowInventoryAdsOverride = ww => {
      SC = ww
    };
    const CC = 24e4;
    var HC = xw(2565),
      bC = xw(2911),
      mC = xw(6608),
      DC = xw(4800);
    let YC = !1;

    function tC(ww) {
      var dw;
      let {
        draggedInfo: {
          name: xw,
          attributes: sw,
          amount: Kw
        },
        toAddRef: ow
      } = ww;
      return (0, Hw.jsx)("div", {
        className: "DraggedInvenItem",
        ref: ow,
        children: (0, Hw.jsx)(Aw.e, {
          itemName: xw,
          amount: Kw,
          enchantmentTier: null === sw || void 0 === sw || null === (dw = sw.customAttributes) || void 0 === dw ? void 0 : dw.enchantmentTier,
          bar: (0, Gw.h)(sw)
        })
      })
    }

    function cC(ww) {
      let {
        className: dw = "",
        displayInfo: xw,
        domRef: sw
      } = ww;
      return (0, Hw.jsxs)(iK.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${dw}`,
        ref: sw,
        children: [(0, Hw.jsx)(Cw.c, {
          text: (0, zw.ob)(xw.name, {
            fontStyle: xw.fontStyle
          })
        }), (0, Hw.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Hw.jsx)(Cw.c, {
            text: xw.desc
          })
        })]
      })
    }

    function MC(ww) {
      let {
        info: dw,
        draggedInfo: xw
      } = ww;
      const sw = (0, ow.useRef)(null);
      return (0, ow.useLayoutEffect)((() => {
        const ww = sw.current,
          {
            left: xw,
            top: Kw
          } = function(ww, dw, xw, sw) {
            const Kw = sw.left * xw.width / 100 + 4,
              ow = xw.width - sw.right * xw.width / 100 - 4 - dw.width,
              vw = sw.top * xw.height / 100 + 4,
              Ow = xw.height - 4 - dw.height;
            return {
              left: Math.max(Kw, Math.min(ww.x - dw.width / 2, ow)),
              top: Math.max(vw, Math.min(ww.y - 48 - dw.height, Ow))
            }
          }({
            x: dw.initTouchX,
            y: dw.initTouchY
          }, {
            width: ww.offsetWidth,
            height: ww.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, Vw.c.get("notchSize"));
        ww.style.left = `${xw}px`, ww.style.top = `${Kw}px`
      }), [dw]), (0, Hw.jsxs)(iK.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: sw,
        children: [(0, Hw.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: xw.amount / dw.maxAmount * 100 + "%"
          }
        }), (0, Hw.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [xw.amount, "/", dw.maxAmount]
        })]
      })
    }
    var nC = xw(952);
    const VC = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        onOpen: xw,
        onClose: sw
      } = ww;
      const Kw = (0, ow.useRef)({
          pos: null
        }),
        [vw, Ow] = (0, ow.useState)([0, 0, 0, 0]),
        {
          userContext: Ww
        } = (0, BK.b)();
      (0, Fw.e)("ironChestOpenRequested", (ww => {
        let {
          pos: dw,
          ownerDbId: sw,
          cachedPasskey: ow
        } = ww;
        if (Kw.current.pos = dw, sw !== Ww.whamm) return null !== ow ? (Ow(ow), void Sw(ow)) : void xw();
        Sw(vw)
      })), (0, Fw.e)("localEffectUpdated", (ww => {
        "Thief" === ww && sw()
      }));
      const Sw = ww => {
        const {
          pos: dw
        } = Kw.current;
        Dw.gameBridge.send("openIronChest", {
          pos: dw,
          uW: ww
        })
      };
      return (0, Hw.jsx)(TK.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: sw,
        escDoesExit: !0,
        show: dw,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Hw.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Hw.jsx)(IC, {
            uW: vw,
            onPasskeyUpdated: Ow,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Sw(vw)
            }
          })
        })
      })
    }));

    function IC(ww) {
      let {
        className: dw = "",
        uW: xw,
        onPasskeyUpdated: sw,
        confirmText: Kw,
        onConfirm: ow
      } = ww;
      const {
        t: vw
      } = (0, Pw.I)();
      return (0, Hw.jsxs)("div", {
        className: `${dw} IronChestPasskeyInput`,
        children: [(0, Hw.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: vw("ironChest:passkeyInputTitle")
        }), (0, Hw.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(nC.f.ironChestPasskeyLength).fill(0).map(((ww, dw) => (0, Hw.jsx)(NC, {
            digit: xw[dw],
            onPasskeyDigitUpdated: ww => {
              const Kw = [...xw];
              Kw[dw] = ww, sw(Kw)
            }
          }, dw)))
        }), (0, Hw.jsx)(AK.m, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: ow,
          children: vw(Kw)
        })]
      })
    }

    function NC(ww) {
      let {
        digit: dw,
        onPasskeyDigitUpdated: xw
      } = ww;
      return (0, Hw.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Hw.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Hw.jsx)(AK.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              xw(zw.d.mod(dw + 1, 10))
            },
            children: (0, Hw.jsx)(hw.b, {
              name: "angle-up"
            })
          }), (0, Hw.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: dw
          }), (0, Hw.jsx)(AK.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              xw(zw.d.mod(dw - 1, 10))
            },
            children: (0, Hw.jsx)(hw.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function PC(ww, dw) {
      return function(ww) {
        return "number" === typeof ww && Number.isFinite(ww) && ww > 0
      }(dw) ? Math.floor((null !== ww && void 0 !== ww ? ww : 0) / dw) : null
    }

    function yC(ww, dw, xw) {
      const sw = PC(ww, dw);
      return null === sw ? 0 : sw === xw ? 100 : (null !== ww && void 0 !== ww ? ww : 0) % dw / dw * 100
    }
    var EC = xw(39874),
      fC = xw(42973);

    function JC(ww) {
      let {
        specialItemInfo: dw,
        setHovered: xw,
        pointerDown: sw,
        pointerUp: Kw,
        enchantingTablePosition: vw,
        enchantingTableBlockName: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Pw.I)(), [Sw, Cw] = (0, ow.useState)(null), [bw, mw] = (0, ow.useState)(null), Yw = (0, Iw.l)("auraPerLevel"), tw = PC((0, Fw.k)("aura"), Yw);
      (0, ow.useEffect)((() => {
        if (!dw) return void Cw(null);
        let ww = !0;
        return Dw.gameBridge.query("enchantingOffer", {
          slot: dw.idx,
          name: dw.name,
          blockName: Ow
        }).then((xw => {
          var sw, Kw;
          let {
            perks: ow,
            options: vw
          } = xw;
          if (!ww) return;
          const Ow = {
            isEnchantable: ow.length > 0,
            possibleEnchantments: ow,
            options: vw.map((ww => {
              let {
                level: dw,
                odds: xw
              } = ww;
              return {
                level: dw,
                possibilities: Object.fromEntries(xw.map(((ww, dw) => [`Tier ${dw+1}`, ww])))
              }
            })),
            isAlreadyEnchanted: ow.length > 0 && void 0 !== (null === (sw = dw.attributes) || void 0 === sw || null === (Kw = sw.customAttributes) || void 0 === Kw ? void 0 : Kw.enchantmentTier)
          };
          Cw(Ow), (ww => {
            const dw = ww.options.map((ww => Object.entries(ww.possibilities).map((ww => {
              let [dw, xw] = ww;
              return {
                str: `${dw}: ${xw>0?xw<.01?xw.toPrecision(1):xw.toFixed(2):0}%\n`,
                style: {
                  color: zw.fb[dw]
                }
              }
            }))));
            mw(dw)
          })(Ow)
        })), () => {
          ww = !1
        }
      }), [dw, vw, Ow]);
      const Mw = [];
      for (let ow = 0; ow < fC.f; ow++) {
        const ww = null === Sw || void 0 === Sw ? void 0 : Sw.options[ow],
          sw = !ww || null === tw || ww.level > tw;
        Mw.push((0, Hw.jsx)(AK.f, {
          className: "EnchantmentButton",
          onPointerEnter: ww ? ww => null === xw || void 0 === xw ? void 0 : xw()(!0, {
            name: "",
            desc: bw[ow]
          }, ww) : void 0,
          onPointerLeave: ww ? () => null === xw || void 0 === xw ? void 0 : xw()(!1) : void 0,
          onClick: sw ? void 0 : () => {
            Dw.gameBridge.send("enchantItem", {
              slot: dw.idx,
              level: ww.level,
              tablePos: vw
            }), Cw(null)
          },
          disabled: sw,
          children: ww ? (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Ww("enchantments:cost"), ": ", Ww("enchantments:levels", {
                level: ww.level
              })]
            }), (0, Hw.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Hw.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Hw.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Ww("enchantments:tier")
                }), Object.entries(ww.possibilities).map((ww => {
                  let [dw, xw] = ww;
                  return 0 === xw ? null : (0, Hw.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: zw.fb[dw]
                    },
                    children: dw
                  }, dw)
                }))]
              }), (0, Hw.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Hw.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Ww("enchantments:odds")
                }), Object.entries(ww.possibilities).map((ww => {
                  let [dw, xw] = ww;
                  return 0 === xw ? null : (0, Hw.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: zw.fb[dw]
                    },
                    children: [xw > 0 && xw < .1 ? "<0.1" : xw.toFixed(0 < xw && xw < .95 ? 1 : 0), "%"]
                  }, dw)
                }))]
              })]
            })]
          }) : !1 === (null === Sw || void 0 === Sw ? void 0 : Sw.isEnchantable) ? (0, Hw.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Ww("enchantments:notEnchantable")
          }) : (0, Hw.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Ww("enchantments:enterItem")
          })
        }, ow))
      }
      return (0, Hw.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Hw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Ow
        }), (0, Hw.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Hw.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Hw.jsx)(dd, {
              idx: Zw,
              setHovered: ww => {
                null === xw || void 0 === xw || xw(Zw)(ww)
              },
              pointerDown: sw,
              pointerUp: Kw,
              draggedInfo: null,
              specialItemInfo: dw,
              variation: "Enchanting Table"
            }), Sw && Sw.possibleEnchantments.length > 0 && (0, Hw.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Hw.jsx)("h2", {
                children: "Possible Perks:"
              }), Sw.possibleEnchantments.map((ww => (0, Hw.jsxs)(ow.Fragment, {
                children: [(0, Hw.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Hw.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Hw.jsx)(Aw.e, {
                      itemName: `${ww} Enchantment`,
                      amount: 1
                    })
                  }), (0, Hw.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: ww
                  })]
                }), (0, Hw.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Ww((0, EC.d)(ww).translationKey)
                })]
              }, ww)))]
            })]
          }), (0, Hw.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Sw && Sw.isAlreadyEnchanted && (0, Hw.jsx)(iK.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Ww("enchantments:alreadyEnchanted")
            }), Mw]
          })]
        })]
      })
    }
    var pC = xw(42978);

    function TC(ww) {
      var dw;
      let {
        specialItemInfo: xw,
        setSpecialItemInfo: sw,
        setHovered: Kw,
        pointerDown: vw,
        pointerUp: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Pw.I)(), Sw = (0, Fw.j)("inventory", (ww => ww.freeSlots)), [Cw, bw] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        if (xw) {
          const ww = (0, pC.c)(xw.name, xw.amount);
          bw({
            salvageable: !!ww,
            produces: ww
          })
        } else bw(null)
      }), [xw, null === xw || void 0 === xw ? void 0 : xw.name, null === xw || void 0 === xw ? void 0 : xw.amount]);
      const mw = !!xw && !(null === Cw || void 0 === Cw || !Cw.salvageable) && !(null !== (dw = Cw.produces) && void 0 !== dw && dw.some((ww => {
        let {
          amt: dw
        } = ww;
        return dw < 1
      })));
      return (0, Hw.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Hw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Ww("item:salvagingTable")
        }), (0, Hw.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Hw.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Hw.jsx)(dd, {
              idx: Zw,
              setHovered: ww => {
                null === Kw || void 0 === Kw || Kw(Zw)(ww)
              },
              pointerDown: vw,
              pointerUp: Ow,
              draggedInfo: null,
              specialItemInfo: xw,
              variation: "Salvaging Table"
            })
          }), (0, Hw.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Hw.jsx)(AK.f, {
              className: "SalvageButton",
              onClick: mw ? () => {
                const {
                  idx: ww,
                  name: dw,
                  amount: Kw
                } = xw;
                Dw.gameBridge.send("salvageItem", {
                  slot: ww,
                  name: dw,
                  amount: Kw
                }) && (bw(null), sw(null))
              } : void 0,
              disabled: !mw,
              children: Cw ? Cw.salvageable ? Cw.produces.some((ww => {
                let {
                  amt: dw
                } = ww;
                return dw < 1
              })) ? (0, Hw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Hw.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ww("salvagingTable:notEnoughResources")
                })
              }) : Sw < Cw.produces.length ? (0, Hw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Hw.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ww("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Hw.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Hw.jsx)("div", {
                  className: "SalvageText",
                  children: Ww("salvagingTable:salvage")
                }), (0, Hw.jsx)("div", {
                  className: "SalvageIcons",
                  children: Cw.produces.map(((ww, dw) => {
                    let {
                      item: xw,
                      amt: sw
                    } = ww;
                    return (0, Hw.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: xw,
                        amount: Math.floor(sw)
                      })
                    }, dw)
                  }))
                })]
              }) : (0, Hw.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Hw.jsx)("div", {
                  className: "SalvageText Error",
                  children: Ww("salvagingTable:unsalvageable")
                })
              }) : (0, Hw.jsx)(Hw.Fragment, {})
            })
          })]
        })]
      })
    }
    var UC = xw(149),
      iC = xw(10389),
      aC = xw(4006),
      AC = xw(2456),
      jC = xw(13445),
      hC = xw(2428);

    function qC(ww, dw) {
      const xw = ww.map((ww => {
          let {
            items: dw
          } = ww;
          return function(ww) {
            return JSON.stringify([...new Set(ww)].sort())
          }(dw)
        })),
        sw = new Map;
      for (const vw of xw) {
        var Kw;
        sw.set(vw, (null !== (Kw = sw.get(vw)) && void 0 !== Kw ? Kw : 0) + 1)
      }
      const ow = new Map;
      return ww.map(((ww, Kw) => {
        let {
          items: vw,
          amt: Ow
        } = ww, Ww = 0;
        const Sw = [];
        for (const xw of new Set(vw)) {
          const ww = dw(xw);
          Ww += ww, ww > 0 && Sw.push(xw)
        }
        0 === Sw.length && Sw.push(vw[0]);
        const Cw = xw[Kw];
        let Hw = Ww;
        if (sw.get(Cw) > 1) {
          var bw;
          const ww = null !== (bw = ow.get(Cw)) && void 0 !== bw ? bw : Ww;
          Hw = Math.max(Math.min(Ow, ww), 0), ow.set(Cw, ww - Hw)
        }
        return {
          shownItems: Sw,
          need: Ow,
          have: Hw,
          missing: Math.max(Ow - Hw, 0)
        }
      }))
    }

    function uC(ww, dw, xw) {
      const sw = ww.trim().toLowerCase();
      if ("" === sw) return 0;
      let Kw = null;
      for (const ow of dw) {
        const ww = ow.toLowerCase().indexOf(sw);
        if (0 === ww) return 0;
        ww > 0 && (Kw = 1)
      }
      if (null !== Kw) return Kw;
      for (const ow of xw)
        if (ow.toLowerCase().includes(sw)) return 2;
      return null
    }

    function rC(ww) {
      return ww.map((ww => {
        var dw;
        return ww ? {
          name: ww.name,
          amount: null !== (dw = ww.amount) && void 0 !== dw ? dw : 1
        } : null
      }))
    }

    function lC(ww) {
      return ww < 1e3 ? `${ww}` : ww < 1e4 ? Math.floor(ww / 100) / 10 + "k" : `${Math.floor(ww/1e3)}k`
    }
    var kC = xw(42980),
      QC = xw(3823);
    const RC = AK.f,
      zC = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      eC = () => {
        const ww = (0, Xd.g)();
        return ww ? ww.getPadRepeatTiming(zC) : zC
      };

    function GC(ww, dw, xw) {
      var sw, Kw;
      const ow = (0, Xw.y)(dw, ww);
      let vw = null === (sw = dw[ww]) || void 0 === sw ? void 0 : sw.description;
      if (xw && (null === (Kw = (0, kC.h)().get(ww)) || void 0 === Kw || !Kw.hideIngredients)) {
        vw ? (vw = (0, zw.ob)(vw), vw.push({
          str: "\n"
        })) : vw = [], vw.push({
          str: "\n"
        }), vw.push({
          str: "Can be crafted from:\n"
        });
        for (const ww of xw) "string" === typeof ww && (vw.push({
          icon: ww,
          style: {
            fontSize: "1.5em"
          }
        }), vw.push({
          str: " "
        }), vw.push(...(0, zw.ob)((0, Xw.y)(dw, ww))), vw.push({
          str: "\n"
        }))
      }
      return {
        name: ow,
        desc: vw
      }
    }

    function FC(ww) {
      let {
        name: dw,
        oS: xw
      } = ww;
      return `${dw}_${xw}`
    }

    function ZC(ww) {
      var dw;
      let {
        onClick: xw,
        itemName: sw,
        recipeId: Kw,
        isSelected: vw,
        haveIngredients: Ww,
        craftable: Sw,
        setHovered: bw,
        padActions: mw,
        marked: Dw,
        lock: Yw,
        itemInfo: tw
      } = ww;
      const Mw = (0, ow.useRef)(null);
      return (0, jC.e)(Mw, {
        press: ww => !Ww || "secondary" === ww && !Sw ? (mw.refuse(), !1) : "primary" === ww ? (mw.choose(), !0) : mw.craft(),
        release: mw.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Hw.jsxs)("div", {
        ref: Mw,
        className: Ow()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Ww && !Yw,
          CraftableItemMarked: Dw,
          CraftableItemLocked: void 0 !== Yw,
          CraftableItemLockedFar: (null !== (dw = null === Yw || void 0 === Yw ? void 0 : Yw.stepsAway) && void 0 !== dw ? dw : 1) > 1
        }),
        "data-recipe-key": Kw,
        "data-click-sound": "on",
        "data-pad-inventory-default": vw ? "" : void 0,
        onClick: xw,
        style: {
          cursor: vw ? null : "pointer"
        },
        onPointerEnter: ww => {
          null === bw || void 0 === bw || bw(!0, GC(sw, tw)), !vw && (0, hC.s)(ww.nativeEvent) && (0, sd.g)() && xw()
        },
        onPointerLeave: () => {
          null === bw || void 0 === bw || bw(!1)
        },
        children: [(0, Hw.jsx)(Aw.e, {
          itemName: sw,
          amount: 1
        }), Dw && (0, Hw.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Yw && (0, Hw.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Hw.jsx)(hw.b, {
            name: "lock"
          }), (0, Hw.jsx)(Cw.c, {
            text: Yw.tag
          })]
        })]
      })
    }

    function XC(ww) {
      let {
        idx: dw,
        status: xw,
        shownItem: sw,
        dim: Kw,
        onHoverStart: vw,
        onHoverEnd: Ww,
        onPadBack: Sw
      } = ww;
      const Cw = (0, ow.useRef)(null);
      (0, jC.e)(Cw, {
        press: () => !1,
        back: Sw,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const bw = xw.need > 0 ? Math.min(xw.have / xw.need, 1) : 1;
      return (0, Hw.jsxs)("div", {
        ref: Cw,
        className: Ow()("CupTile", {
          Short: xw.missing > 0
        }),
        style: {
          width: Kw,
          height: Kw
        },
        "data-craft-ingredient": dw,
        onPointerEnter: vw,
        onPointerLeave: Ww,
        children: [(0, Hw.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${bw})`
          }
        }), (0, Hw.jsx)(Aw.e, {
          itemName: sw,
          amount: 0
        }), (0, Hw.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [lC(xw.have), "/", lC(xw.need)]
        })]
      })
    }

    function BC(ww) {
      var dw, xw, sw, Kw, vw;
      let {
        show: Ww,
        recipeItem: {
          name: Sw,
          oS: bw,
          requires: mw,
          produces: Yw,
          haveIngredients: tw
        },
        detail: Mw,
        onCraft: nw,
        setHovered: Vw,
        craftButtonRef: Iw,
        onPadBack: Nw,
        showPadShortcut: yw,
        refusedCount: Ew,
        lock: fw,
        itemInfo: Jw
      } = ww;
      const {
        t: pw
      } = (0, Pw.I)(), Tw = null !== Mw && !Mw.roomForOne, Uw = null !== (dw = null === Mw || void 0 === Mw ? void 0 : Mw.craftAllTimes) && void 0 !== dw ? dw : 0, iw = qC(mw, (ww => {
        var dw;
        return null !== (dw = null === Mw || void 0 === Mw ? void 0 : Mw.amounts[ww]) && void 0 !== dw ? dw : 0
      }));
      let aw = "4rem",
        jw = 4;
      3 === mw.length || 4 === mw.length ? aw = "3.75rem" : mw.length >= 5 && (aw = "3rem"), 4 === mw.length ? jw = 2 : mw.length <= 6 && (jw = 3);
      const hw = `calc(${jw} * ${aw} + ${jw-1} * 0.4rem + 1px)`,
        qw = (0, ow.useRef)(null),
        uw = (0, ow.useRef)(null);
      (0, ow.useLayoutEffect)((() => {
        qw.current.scrollTop = 0
      }), [Sw, bw]);
      const rw = (0, ow.useRef)(Ew);
      (0, ow.useEffect)((() => {
        if (Ew === rw.current) return;
        rw.current = Ew;
        const ww = (0, QC.b)() ? [{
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
        for (const sw of null !== (dw = null === (xw = qw.current) || void 0 === xw ? void 0 : xw.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== dw ? dw : []) {
          var dw, xw;
          sw.animate(ww, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [Ew]);
      const lw = (ww, dw, xw) => {
          var sw;
          if ((0, kC.h)().has(Sw)) return void(xw && clearInterval(kw.current));
          const Kw = null !== (sw = null === Mw || void 0 === Mw ? void 0 : Mw.resultStackable) && void 0 !== sw && sw,
            ow = rC(Dw.gameBridge.latest("inventory").player),
            {
              vS: vw,
              ZW: Ow,
              amountAddedToSlot: Ww
            } = Dw.gameBridge.send("craftRecipe", {
              name: Sw,
              oS: bw,
              times: dw || ww && Kw ? null : 1
            });
          if (vw > 0) {
            const dw = [],
              sw = new Set(mw.flatMap((ww => {
                let {
                  items: dw
                } = ww;
                return dw
              }))),
              vw = function(ww, dw, xw) {
                const sw = [];
                for (let Kw = 0; Kw < ww.length; Kw++) {
                  const ow = ww[Kw];
                  if (!ow || !xw.has(ow.name)) continue;
                  const vw = dw[Kw],
                    Ow = (null === vw || void 0 === vw ? void 0 : vw.name) === ow.name ? vw.amount : 0;
                  Ow < ow.amount && sw.push({
                    idx: Kw,
                    itemName: ow.name,
                    amount: ow.amount - Ow
                  })
                }
                return sw
              }(ow, rC(Dw.gameBridge.latest("inventory").player), sw).slice(0, 12),
              Hw = xw ? 0 : Math.min(50, 400 / vw.length),
              bw = xw ? 220 : 320;
            for (const ww of vw) {
              var Cw;
              const xw = mw.findIndex((dw => {
                  let {
                    items: xw
                  } = dw;
                  return xw.includes(ww.itemName)
                })),
                sw = null === (Cw = qw.current) || void 0 === Cw ? void 0 : Cw.querySelector(`[data-craft-ingredient="${xw}"]`),
                Kw = (0, Xw.d)(ww.idx);
              sw && Kw && dw.push({
                kind: "ingredient",
                itemName: ww.itemName,
                amount: ww.amount,
                ZW: ww.idx,
                from: Kw,
                to: (0, Xw.d)(sw),
                delayMs: Math.round(dw.length * Hw),
                durationMs: bw
              })
            }
            let Yw;
            if (null !== Ow && Ww > 0 && uw.current) {
              const ww = dw.length > 0 ? dw[dw.length - 1].delayMs + .6 * bw : 0;
              Yw = {
                itemName: Sw,
                amount: Ww,
                ZW: Ow,
                from: (0, Xw.d)(uw.current),
                delayMs: Math.round(ww)
              }
            }
            nw(Yw, ww && !Kw ? Ow : null, dw), OC.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        kw = (0, ow.useRef)(null);
      (0, ow.useEffect)((() => () => {
        clearInterval(kw.current)
      }), []);
      const Qw = (ww, dw) => {
          lw(ww, !1, !1), clearInterval(kw.current), dw && (kw.current = setTimeout((() => {
            kw.current = setInterval((() => {
              lw(ww, !1, !0)
            }), dw.intervalMs)
          }), dw.initialDelayMs))
        },
        Rw = () => {
          clearInterval(kw.current)
        },
        zw = !tw || Tw || Boolean(fw),
        ew = (0, ow.useRef)(null),
        Gw = null !== (xw = null === (sw = (0, mx.c)()) || void 0 === sw ? void 0 : sw.hideButtonHints) && void 0 !== xw && xw,
        Fw = null !== (Kw = null === (vw = (0, Xd.g)()) || void 0 === vw ? void 0 : vw.getBoundButton("inventorySecondary")) && void 0 !== Kw ? Kw : null,
        Zw = () => !zw && (lw(!1, !0, !1), !0);
      (0, jC.e)(Iw, {
        press: ww => "secondary" === ww ? Zw() : !zw && (Qw(!1, eC()), !0),
        release: Rw,
        back: Nw,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, jC.e)(ew, {
        press: Zw,
        back: Nw,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Bw, Lw] = (0, ow.useState)(0), [gw, wd] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        if (!0 === Ww) {
          Lw(0);
          const ww = setInterval((() => {
            Lw((ww => ww + 1))
          }), 1e3);
          return () => {
            clearInterval(ww)
          }
        }
        return () => {}
      }), [Ww]);
      const dd = null === Mw || void 0 === Mw ? void 0 : Mw.ingredientsCraftedFrom,
        xd = (0, ow.useRef)(Vw);
      (0, ow.useEffect)((() => {
        xd.current = Vw
      }), [Vw]);
      const sd = !(null === fw || void 0 === fw || !fw.hideIngredients);
      (0, ow.useEffect)((() => {
        var ww, dw;
        if (!gw) return;
        if (sd) return wd(null), void(null === (dw = xd.current) || void 0 === dw || dw.call(xd, !1));
        const xw = gw[Bw % gw.length];
        null === (ww = xd.current) || void 0 === ww || ww.call(xd, !0, GC(xw, Jw, null === dd || void 0 === dd ? void 0 : dd[xw]))
      }), [gw, Bw, Jw, dd, sd]);
      const Kd = !!fw,
        od = (0, ow.useRef)(!1);
      (0, ow.useEffect)((() => {
        var ww;
        Kd && (clearInterval(kw.current), sd && od.current && (od.current = !1, null === (ww = xd.current) || void 0 === ww || ww.call(xd, !1)))
      }), [Kd, sd]);
      const vd = (0, Xw.y)(Jw, Sw);
      return (0, Hw.jsxs)("div", {
        ref: qw,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Hw.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Hw.jsx)(Cw.c, {
            text: vd
          })
        }), !sd && (0, Hw.jsx)("div", {
          className: Ow()("CraftableIngredients", {
            Compact: mw.length >= 5
          }),
          style: {
            maxWidth: hw
          },
          children: iw.map(((ww, dw) => {
            const xw = ww.shownItems[Bw % ww.shownItems.length];
            return (0, Hw.jsx)(XC, {
              idx: dw,
              status: ww,
              shownItem: xw,
              dim: aw,
              onHoverStart: () => {
                wd(ww.shownItems)
              },
              onHoverEnd: () => {
                wd(null), null === Vw || void 0 === Vw || Vw(!1)
              },
              onPadBack: Nw
            }, dw)
          }))
        }), fw && (0, Hw.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Hw.jsx)(Cw.c, {
            text: fw.reason
          })
        }), !fw && (!tw || Tw) && (0, Hw.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!tw && "Missing ingredients", (0, Hw.jsx)("br", {}), Tw && "Inventory is full"]
        }), !sd && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsxs)(RC, {
            ref: Iw,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: ww => {
              Qw((0, Xw.B)(ww), (0, hC.s)(ww.nativeEvent) ? eC() : zC)
            },
            onPointerUp: Rw,
            onPointerLeave: Rw,
            disabled: zw,
            children: [yw && Fw && !zw && !Gw && (0, Hw.jsx)(bx.d, {
              className: "CraftShortcutGlyph",
              glyph: Fw
            }), (0, Hw.jsx)("div", {
              ref: uw,
              className: "DoCraftItem",
              onPointerEnter: () => {
                od.current = !0, null === Vw || void 0 === Vw || Vw(!0, GC(Sw, Jw))
              },
              onPointerLeave: () => {
                od.current = !1, null === Vw || void 0 === Vw || Vw(!1)
              },
              children: (0, Hw.jsx)(Aw.e, {
                itemName: Sw,
                amount: Yw
              })
            })]
          }), (0, Hw.jsxs)(RC, {
            ref: ew,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: ww => {
              lw((0, Xw.B)(ww), !0, !1)
            },
            disabled: zw,
            children: [(0, Hw.jsx)("span", {
              className: "CraftAllLabel",
              children: pw("general:craftAll")
            }), Uw > 0 && (0, Hw.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", lC(Uw)]
            })]
          })]
        })]
      })
    }

    function LC(ww) {
      let {
        selectedIdx: dw,
        hidden: xw
      } = ww;
      const sw = (0, Bw.w)(),
        Kw = (0, ow.useRef)(null);
      return (0, ow.useLayoutEffect)((() => {
        const ww = Kw.current,
          sw = null === ww || void 0 === ww ? void 0 : ww.parentElement;
        if (!sw || !ww) return;
        const ow = sw.querySelector(".CraftableItems");
        xw && (ww.style.opacity = "0");
        const vw = new ResizeObserver((() => {
            var Kw, vw;
            if (xw) return void(ww.style.opacity = "0");
            const Ow = null === ow || void 0 === ow ? void 0 : ow.children[dw],
              Ww = null === (Kw = null !== (vw = null === Ow || void 0 === Ow ? void 0 : Ow.querySelector(".InvenItem")) && void 0 !== vw ? vw : Ow) || void 0 === Kw ? void 0 : Kw.getBoundingClientRect();
            if (!Ww || 0 === Ww.width) return void(ww.style.opacity = "0");
            const Sw = sw.getBoundingClientRect();
            ww.style.opacity = "1", ww.style.width = `${Ww.width}px`, ww.style.height = `${Ww.height}px`, ww.style.transform = `translate(${Ww.left-Sw.left+sw.scrollLeft}px, ${Ww.top-Sw.top+sw.scrollTop}px)`
          })),
          Ow = new MutationObserver((() => {
            vw.unobserve(sw), vw.observe(sw)
          }));
        return vw.observe(sw), ow && (Ow.observe(ow, {
          childList: !0,
          subtree: !0
        }), vw.observe(ow)), () => {
          Ow.disconnect(), vw.disconnect()
        }
      }), [dw, xw]), (0, Hw.jsx)("div", {
        ref: Kw,
        className: Ow()("SelectionReticle", {
          Secondary: sw
        })
      })
    }

    function gC(ww, dw, xw) {
      return ww ? (0, UC.e)(iC.m, ww) ? wH(ww, dw, xw) : ww : xw("classicGame:handCrafting")
    }

    function wH(ww, dw, xw) {
      var sw;
      const Kw = null === (sw = dw[ww]) || void 0 === sw ? void 0 : sw.displayName;
      if ("string" === typeof Kw) return xw(Kw);
      const ow = Dw.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Kw) ? Kw.map((ww => {
        if ("string" === typeof ww) return ww;
        if ("translationKey" in ww) return xw(ww.translationKey, (0, Pw.x)(ww.params, ow));
        if ("str" in ww) {
          if ("string" === typeof ww.str) return ww.str;
          if ("translationKey" in ww.str) return xw(ww.str.translationKey, (0, Pw.x)(ww.str.params, ow))
        }
        return ""
      })).join("") : Kw && "translationKey" in Kw ? xw(Kw.translationKey, (0, Pw.x)(Kw.params, ow)) : ww
    }

    function dH(ww, dw) {
      return ww === dw || null !== ww && null !== dw && ww.name === dw.name && ww.oS === dw.oS
    }

    function xH(ww) {
      var dw, xw, sw;
      let {
        show: Kw,
        onCraft: vw,
        dispatchSelectedCraftable: Ow,
        selectedCraftable: Ww,
        craftingStation: Sw,
        setHovered: Cw
      } = ww;
      const {
        t: bw
      } = (0, Pw.I)(), [mw, Yw] = (0, ow.useState)(""), [tw, Mw] = (0, ow.useState)(0);
      (0, ow.useEffect)((() => {
        Kw || (Yw(""), Mw((ww => ww + 1)))
      }), [Kw]);
      const [nw, Vw] = (0, ow.useState)(Sw);
      nw !== Sw && (Vw(Sw), "" !== mw && (Yw(""), Mw((ww => ww + 1))));
      const Iw = (0, ow.useRef)(null),
        Nw = (0, ow.useRef)(null),
        yw = (0, sd.j)(),
        Ew = yw.showing && "recipe" === yw.kind,
        [fw, Jw] = (0, ow.useState)(0),
        pw = null !== Sw && void 0 !== Sw ? Sw : null,
        Tw = (0, ow.useRef)(null),
        Uw = ww => {
          return !((dw = Tw.current) === (xw = ww) || null !== dw && null !== xw && dw.station === xw.station && dH(dw.recipe, xw.recipe)) && (Tw.current = ww, Dw.gameBridge.send("focusCrafting", ww), !0);
          var dw, xw
        };
      Uw(Kw ? {
        station: pw,
        recipe: (null === (dw = Tw.current) || void 0 === dw ? void 0 : dw.station) === pw ? Tw.current.recipe : null
      } : null);
      let iw = Dw.gameBridge.latest("crafting");
      const aw = (0, Fw.k)("itemInfo"),
        Aw = "" !== mw.trim(),
        jw = (0, kC.w)(),
        hw = (0, kC.v)(),
        qw = (0, kC.A)(),
        uw = function(ww, dw) {
          const [xw, sw] = (0, ow.useState)(!1);
          (0, ow.useEffect)((() => {
            if (!ww) return void sw(!1);
            const dw = setTimeout((() => {
              sw(!0)
            }), 0);
            return () => {
              clearTimeout(dw)
            }
          }), [ww]);
          const Kw = ww && xw,
            vw = (0, ow.useRef)({
              station: dw,
              at: new Map
            });
          return (vw.current.station !== dw || !Kw && vw.current.at.size > 0) && (vw.current = {
            station: dw,
            at: new Map
          }), Kw ? vw.current.at : null
        }(Kw, Sw);
      let rw = iw.recipes.filter((ww => {
        let {
          listed: dw
        } = ww;
        return dw
      }));
      if (Aw) {
        const ww = [];
        for (const dw of iw.recipes) {
          var lw;
          const xw = null !== (lw = hw.get(dw.name)) && void 0 !== lw && lw.hideIngredients ? [] : dw.requires.flatMap((ww => {
              let {
                items: dw
              } = ww;
              return dw.flatMap((ww => [ww, wH(ww, aw, bw)]))
            })),
            sw = uC(mw, [dw.name, wH(dw.name, aw, bw)], xw);
          null !== sw && ww.push({
            item: dw,
            rank: sw
          })
        }
        ww.sort(((ww, dw) => ww.rank - dw.rank)), rw = ww.map((ww => {
          let {
            item: dw
          } = ww;
          return dw
        }))
      } else {
        if (uw && uw.size > 0) {
          const ww = iw.recipes.filter((ww => !ww.listed && uw.has(FC(ww))));
          rw = rw.concat(ww)
        }
        rw = (0, kC.m)(rw, jw, hw, qw), uw && (rw = (0, kC.j)(rw, uw, FC))
      }
      const kw = ww => rw.find((dw => FC(dw) === ww)),
        Qw = `${Sw}|${mw}`,
        [Rw, zw] = (0, ow.useState)(null),
        ew = (null === Rw || void 0 === Rw ? void 0 : Rw.context) === Qw ? Rw.key : null,
        Gw = Ww ? FC(Ww) : null,
        Zw = null !== (xw = null !== (sw = kw(Gw)) && void 0 !== sw ? sw : kw(ew)) && void 0 !== xw ? xw : rw[0],
        Xw = Zw ? FC(Zw) : null,
        Bw = Zw ? {
          name: Zw.name,
          oS: Zw.oS
        } : null;
      Kw && Uw({
        station: pw,
        recipe: Bw
      }) && (iw = Dw.gameBridge.latest("crafting")), Xw !== Gw && Xw !== ew && zw(Xw ? {
        context: Qw,
        key: Xw
      } : null), (0, ow.useEffect)((() => () => {
        Tw.current = null, Dw.gameBridge.send("focusCrafting", null)
      }), []);
      const Lw = dH(iw.detail, Bw) ? iw.detail : null,
        gw = null !== Lw && !Lw.roomForOne,
        wd = rw.findIndex((ww => FC(ww) === FC(Zw))),
        dd = () => Nw.current ? (0, jC.b)(Nw.current) : null,
        xd = (0, ow.useRef)(null),
        Kd = (0, ow.useRef)(0);
      Kd.current++;
      const od = Kd.current;
      (0, ow.useEffect)((() => {
        const ww = xd.current;
        if (!ww || od <= ww.afterRender) return;
        if (xd.current = null, ww.key !== Xw) return;
        const dw = dd();
        var xw;
        null !== dw && void 0 !== dw && dw.press("primary") && !ww.held && (null === (xw = dw.release) || void 0 === xw || xw.call(dw))
      }));
      const vd = ww => {
          const dw = {
            name: ww.name,
            oS: ww.oS
          };
          return {
            choose: () => {
              (0, Ed.t)(), Ow(dw), (0, KC.o)(Nw.current)
            },
            craft: () => {
              var ww, xw;
              return Ow(dw), FC(dw) !== FC(Zw) ? (xd.current = {
                key: FC(dw),
                held: !0,
                afterRender: Kd.current
              }, !0) : null !== (ww = null === (xw = dd()) || void 0 === xw ? void 0 : xw.press("primary")) && void 0 !== ww && ww
            },
            stopCraft: () => {
              var ww, dw;
              xd.current ? xd.current.held = !1 : null === (ww = dd()) || void 0 === ww || null === (dw = ww.release) || void 0 === dw || dw.call(ww)
            },
            refuse: () => {
              FC(dw) !== FC(Zw) && Ow(dw), Jw((ww => ww + 1))
            }
          }
        },
        Od = () => {
          var ww, dw, xw;
          (0, KC.o)(null !== (ww = null === (dw = Iw.current) || void 0 === dw || null === (xw = dw.querySelector(".CraftableItems")) || void 0 === xw ? void 0 : xw.children[wd]) && void 0 !== ww ? ww : null)
        },
        Wd = rw.map(FC).join("|"),
        Sd = (0, ow.useRef)(Wd);
      return (0, ow.useEffect)((() => {
        Sd.current !== Wd && (Sd.current = Wd, Ew && wd >= 0 && (0, sd.g)() && Od())
      })), (0, Hw.jsxs)("div", {
        className: "Craftables",
        children: [(0, Hw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: gC(Sw, aw, bw)
        }), (0, Hw.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Hw.jsx)(AC.b, {
            className: "CraftingSearch",
            placeholderText: bw("general:searchRecipes"),
            defaultValue: mw,
            maxLength: 100,
            onValueChange: ww => {
              Yw(ww)
            },
            blurOnEnter: !0
          }, tw), 0 === rw.length && Aw && (0, Hw.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: bw("general:noRecipesMatchSearch")
          }), rw.length > 0 && (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsxs)("div", {
              ref: Iw,
              className: "CraftablesLeftSide",
              children: [(0, Hw.jsx)(aC.d, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(rw.map((ww => {
                  let {
                    name: dw,
                    oS: xw,
                    haveIngredients: sw
                  } = ww;
                  return {
                    name: dw,
                    oS: xw,
                    haveIngredients: sw
                  }
                })))],
                observing: Kw,
                children: rw.map((ww => {
                  const {
                    name: dw,
                    oS: xw,
                    haveIngredients: sw
                  } = ww, Kw = FC(ww);
                  return (0, Hw.jsx)(ZC, {
                    recipeId: Kw,
                    itemName: dw,
                    onClick: () => {
                      Ow({
                        name: dw,
                        oS: xw
                      })
                    },
                    isSelected: FC(Zw) === Kw,
                    haveIngredients: sw,
                    craftable: sw && !hw.has(dw) && !(FC(Zw) === Kw && gw),
                    setHovered: Cw,
                    padActions: vd(ww),
                    marked: jw.has(dw),
                    lock: hw.get(dw),
                    itemInfo: aw
                  }, Kw)
                }))
              }), (0, Hw.jsx)(LC, {
                selectedIdx: wd,
                hidden: Ew && yw.steppingSlots
              })]
            }), (0, Hw.jsx)(BC, {
              show: Kw,
              recipeItem: Zw,
              detail: Lw,
              onCraft: vw,
              setHovered: Cw,
              craftButtonRef: Nw,
              onPadBack: Od,
              showPadShortcut: Ew,
              refusedCount: fw,
              lock: hw.get(Zw.name),
              itemInfo: aw
            })]
          })]
        })]
      })
    }
    const sH = "ScrollbarTouchStrip";

    function KH(ww) {
      let {
        scrollerRef: dw,
        panel: xw,
        stopAt: sw
      } = ww;
      const Kw = (0, ow.useRef)(null);
      (0, ow.useEffect)((() => {
        const ww = dw.current,
          ow = Kw.current;
        if (!ww || !ow) return;
        const vw = () => {
          var dw, Kw;
          const vw = ww.scrollHeight - ww.clientHeight > 1;
          ow.style.display = vw ? "" : "none";
          const Ow = vw && ow.offsetParent ? function(ww, dw) {
            let xw = 0,
              sw = 0,
              Kw = ww;
            for (; Kw !== dw;) {
              xw += Kw.offsetLeft, sw += Kw.offsetTop;
              const ww = Kw.offsetParent;
              if (!ww) return null;
              ww !== dw && (xw += ww.clientLeft, sw += ww.clientTop), Kw = ww
            }
            return {
              x: xw,
              y: sw
            }
          }(ww, ow.offsetParent) : null;
          if (!Ow) return void(ow.style.display = "none");
          const Ww = Ow.x + ww.clientLeft + ww.clientWidth,
            Sw = Ow.y + ww.clientTop;
          let Cw = 44;
          const Hw = ww.getBoundingClientRect(),
            bw = ww.offsetWidth / Math.max(1, Hw.width),
            mw = Hw.left + (ww.clientLeft + ww.clientWidth) / bw,
            Dw = null === sw || void 0 === sw || null === (dw = sw()) || void 0 === dw ? void 0 : dw.getBoundingClientRect(),
            Yw = !!Dw && Dw.top < Hw.bottom && Dw.bottom > Hw.top && Dw.left >= mw && Dw ? Dw.left : null === xw || void 0 === xw || null === (Kw = xw()) || void 0 === Kw ? void 0 : Kw.getBoundingClientRect().right;
          void 0 !== Yw && (Cw = Math.max(0, Math.min(Cw, (Yw - mw) * bw))), ow.style.left = `${Ww}px`, ow.style.top = `${Sw}px`, ow.style.width = `${Cw}px`, ow.style.height = `${ww.clientHeight}px`
        };
        vw(), window.addEventListener("resize", vw);
        const Ow = new ResizeObserver(vw);
        Ow.observe(ww);
        const Ww = () => {
          for (const dw of ww.children) Ow.observe(dw)
        };
        Ww();
        const Sw = new MutationObserver((() => {
          Ww(), vw()
        }));
        Sw.observe(ww, {
          childList: !0
        });
        for (const dw of [ow.parentElement, ow.offsetParent, null === xw || void 0 === xw ? void 0 : xw(), null === sw || void 0 === sw ? void 0 : sw()]) dw && Ow.observe(dw);
        return () => {
          window.removeEventListener("resize", vw), Ow.disconnect(), Sw.disconnect()
        }
      }), [dw, xw, sw]);
      return (0, Hw.jsx)("div", {
        ref: Kw,
        className: sH,
        onPointerDown: ww => {
          const xw = dw.current,
            sw = Kw.current;
          if (!xw || !sw) return;
          ww.preventDefault(), ww.stopPropagation();
          const ow = sw.getBoundingClientRect(),
            vw = sw.offsetHeight / Math.max(1, ow.height),
            Ow = function(ww) {
              let {
                y: dw,
                clientHeight: xw,
                scrollHeight: sw,
                scrollTop: Kw
              } = ww;
              const ow = xw,
                vw = Math.max(1, sw - xw),
                Ow = Math.min(ow, ow * xw / Math.max(1, sw)),
                Ww = (ow - Ow) * Math.min(vw, Math.max(0, Kw)) / vw,
                Sw = Math.max(0, (44 - Ow) / 2);
              return dw >= Ww - Sw && dw <= Ww + Ow + Sw ? {
                kind: "drag",
                scrollPerPixel: vw / Math.max(1, ow - Ow)
              } : {
                kind: "page",
                by: (dw < Ww ? -1 : 1) * xw * .875
              }
            }({
              y: (ww.clientY - ow.top) * vw,
              clientHeight: xw.clientHeight,
              scrollHeight: xw.scrollHeight,
              scrollTop: xw.scrollTop
            });
          if ("page" === Ow.kind) return void xw.scrollBy({
            top: Ow.by,
            behavior: "smooth"
          });
          sw.setPointerCapture(ww.pointerId);
          const Ww = ww.pointerId,
            Sw = ww.clientY,
            Cw = xw.scrollTop,
            Hw = ww => {
              ww.pointerId === Ww && (xw.scrollTop = Cw + (ww.clientY - Sw) * vw * Ow.scrollPerPixel)
            },
            bw = ww => {
              ww.pointerId === Ww && (sw.removeEventListener("pointermove", Hw), sw.removeEventListener("pointerup", bw), sw.removeEventListener("pointercancel", bw))
            };
          sw.addEventListener("pointermove", Hw), sw.addEventListener("pointerup", bw), sw.addEventListener("pointercancel", bw)
        },
        onWheel: ww => {
          const xw = dw.current;
          if (xw) {
            const dw = ww.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : ww.deltaMode === WheelEvent.DOM_DELTA_PAGE ? xw.clientHeight : 1;
            xw.scrollTop += ww.deltaY * dw
          }
        },
        onPointerUp: ww => ww.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var oH = xw(3129),
      vH = xw(13425);
    class OH {
      constructor(ww, dw, xw) {
        this.commit = ww, this.delayMs = dw, this.defers = xw, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const ww = this.pending;
          null !== ww && (this.pending = null, this.commit(ww))
        }
      }
      type(ww) {
        this.pending = ww, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(ww) {
        var dw;
        return null !== (dw = this.pending) && void 0 !== dw ? dw : ww
      }
      isHeld() {
        return this.held
      }
      setHeld(ww) {
        this.held = ww, ww || this.flush()
      }
    }

    function WH(ww, dw) {
      for (let xw = ww.indexOf(dw); - 1 !== xw; xw = ww.indexOf(dw, xw + 1))
        if (0 === xw || !/[\p{L}\p{N}]/u.test(ww[xw - 1])) return !0;
      return !1
    }
    const SH = () => document.querySelector(".Inventory .InvenBodyRight"),
      CH = () => document.querySelector(".Inventory .InvenLeftSide");

    function HH(ww) {
      return null === ww ? "creativeInventory:all" : `creativeInventory:${ww}`
    }

    function bH(ww) {
      let {
        category: dw
      } = ww;
      return null === dw ? (0, Hw.jsx)(hw.b, {
        name: "layer-group"
      }) : (0, Hw.jsx)(Aw.e, {
        itemName: Nv.creativeItemCategoryIcons[dw],
        amount: 0
      })
    }

    function mH(ww) {
      let {
        labelKey: dw,
        isSelected: xw,
        onSelect: sw,
        setHovered: Kw,
        children: ow
      } = ww;
      return (0, Hw.jsx)("div", {
        className: Ow()("CreativeCategoryTab", {
          Selected: xw
        }),
        "data-click-sound": "on",
        onClick: sw,
        onPointerEnter: ww => {
          (0, Xw.u)(ww) || Kw(!0, {
            name: {
              translationKey: dw
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Kw(!1)
        },
        children: ow
      })
    }

    function DH(ww) {
      let {
        categories: dw,
        selectedCategory: xw,
        onSelect: sw
      } = ww;
      const {
        t: Kw
      } = (0, Pw.I)(), [vw, Ww] = (0, ow.useState)(!1), Sw = (0, ow.useRef)(null), Cw = (0, ow.useCallback)((() => {
        Ww(!1)
      }), []);
      return (0, oH.b)(Sw, Cw), (0, Hw.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Sw,
        children: [(0, Hw.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            Ww(!vw)
          },
          children: [(0, Hw.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Hw.jsx)(bH, {
              category: xw
            })
          }), (0, Hw.jsx)("span", {
            children: Kw(HH(xw))
          }), (0, Hw.jsx)(hw.b, {
            name: vw ? "caret-up" : "caret-down"
          })]
        }), vw && (0, Hw.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: dw.map((ww => (0, Hw.jsxs)("div", {
            className: Ow()("CreativeCategoryDropdownOption", {
              Selected: xw === ww
            }),
            "data-click-sound": "on",
            onClick: () => {
              sw(ww), Ww(!1)
            },
            children: [(0, Hw.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Hw.jsx)(bH, {
                category: ww
              })
            }), (0, Hw.jsx)("span", {
              children: Kw(HH(ww))
            })]
          }, null !== ww && void 0 !== ww ? ww : "all")))
        })]
      })
    }
    const YH = (0, ow.memo)((function(ww) {
      let {
        creativeScrollDiv: dw,
        playerInvenNumSlots: xw,
        getSetHoveringForIdx: sw,
        getPointerDownForIdx: Kw,
        getPointerUpForIdx: vw,
        creativeSearchVal: Ww,
        setCreativeSearchVal: Cw,
        creativeCategory: bw,
        setCreativeCategory: mw,
        show: Yw
      } = ww;
      const {
        t: tw
      } = (0, Pw.I)(), Mw = (0, Fw.k)("creativeVisibility"), {
        userContext: nw
      } = (0, BK.b)(), Nw = (0, Iw.l)("canUseDevCreativeItems"), yw = nw.playerHasRank("developer") || !!Nw, Ew = (0, ow.useMemo)((() => cH("", Mw, yw)), [Mw, yw]);
      (0, ow.useEffect)((() => {
        const ww = (0, Nv.creativeItemIds)();
        Dw.gameBridge.send("prewarmCreativeIcons", Ew.filter((dw => !(0, Nv.showOnlyInCreativeCategory)(ww[dw]))).slice(0, 63).map((dw => String(ww[dw]))))
      }), [Ew]);
      const fw = (0, ow.useMemo)((() => {
          const ww = (0, Nv.creativeItemIds)(),
            dw = new Set(Ew.map((dw => (0, Nv.creativeCategoryOf)(ww[dw]))));
          return Nv.creativeItemCategories.filter((ww => dw.has(ww)))
        }), [Ew]),
        Jw = null !== bw && fw.includes(bw) ? bw : null,
        pw = (0, ow.useMemo)((() => "" === Ww ? Ew : cH(Ww, Mw, yw)), [Ew, Ww, Mw, yw]),
        Tw = (0, ow.useMemo)((() => {
          const ww = (0, Nv.creativeItemIds)();
          if (null !== Jw) {
            const dw = pw.filter((dw => (0, Nv.creativeCategoryOf)(ww[dw]) === Jw));
            return "" !== Ww ? dw : (0, Nv.orderCreativeTabIdxs)(dw)
          }
          return "" === Ww ? pw.filter((dw => !(0, Nv.showOnlyInCreativeCategory)(ww[dw]))) : pw
        }), [pw, Jw, Ww]),
        Uw = sw();

      function iw(ww) {
        mw(ww), dw.current.scrollTop = 0
      }
      const aw = [null, ...fw],
        {
          isTouchScreen: Aw
        } = (0, Vw.o)(["isTouchScreen"]),
        jw = !Aw,
        qw = (0, ow.useRef)(null),
        [uw, rw] = (0, ow.useState)(0);
      (0, ow.useEffect)((() => {
        const ww = qw.current;
        if (!ww) return;
        const dw = new ResizeObserver((ww => {
          rw(ww[0].contentRect.height)
        }));
        return dw.observe(ww), () => {
          dw.disconnect()
        }
      }), [jw]);
      const lw = (0, ow.useRef)(null),
        kw = (0, ow.useCallback)((function ww() {
          "up" === lw.current ? dw.current.scrollTop -= 10 : "down" === lw.current && (dw.current.scrollTop += 10), lw.current && requestAnimationFrame(ww)
        }), [dw]),
        Qw = (0, ow.useCallback)((function(ww) {
          lw.current || (lw.current = ww, kw())
        }), [kw]);

      function Rw() {
        lw.current = null
      }
      const zw = (0, ow.useRef)({
        creativeSearchVal: Ww,
        setCreativeSearchVal: Cw
      });
      zw.current = {
        creativeSearchVal: Ww,
        setCreativeSearchVal: Cw
      };
      const [ew] = (0, ow.useState)((() => new OH((ww => {
        zw.current.setCreativeSearchVal(ww)
      }), 250, Bw.i))), Gw = ww => {
        var xw;
        null === (xw = dw.current) || void 0 === xw || xw.classList.toggle("CreativeItemSlotsStale", ww)
      };
      (0, Sw.h)(vH.d, (ww => {
        ew.setHeld(ww), ww || Gw(!1)
      })), (0, ow.useEffect)((() => ew.flush), [ew]);
      const Zw = (0, Hw.jsx)(AC.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Ww,
          maxLength: 1e4,
          onValueChange: (ww, dw) => {
            "" === ew.getTyped(zw.current.creativeSearchVal) && "" !== ww && mw(null), ew.type(ww), Gw(ew.isHeld())
          },
          onEnter: ew.flush,
          blurOnEnter: !0
        }),
        Xw = (0, Hw.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Aw && (0, Hw.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Hw.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, Ed.t)(), Qw("up")
              },
              onPointerLeave: Rw,
              onPointerUp: Rw,
              children: (0, Hw.jsx)(hw.b, {
                name: "arrow-up"
              })
            }), (0, Hw.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, Ed.t)(), Qw("down")
              },
              onPointerLeave: Rw,
              onPointerUp: Rw,
              children: (0, Hw.jsx)(hw.b, {
                name: "arrow-up"
              })
            })]
          }), (0, Hw.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: dw,
            children: [0 === Tw.length && "" !== Ww && (0, Hw.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: tw("general:noResults")
            }), (0, Hw.jsx)(aC.d, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Ww, Jw],
              observerRoot: "CreativeItemSlots",
              observing: Yw,
              children: Tw.map((ww => {
                const dw = xw + ww;
                return (0, Hw.jsx)(dd, {
                  idx: dw,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: sw(dw),
                  pointerDown: Kw(dw),
                  pointerUp: vw(dw)
                }, dw)
              }))
            })]
          }), Aw && (0, Hw.jsx)(KH, {
            scrollerRef: dw,
            panel: CH,
            stopAt: SH
          })]
        });
      return (0, Hw.jsxs)("div", {
        className: Ow()("CreativeItemSlotsWrapper", jw ? "WithRail" : "WithDropdown"),
        children: [jw && (0, Hw.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: qw,
          style: {
            "--rail-height": uw > 0 ? `${uw}px` : void 0,
            "--tab-rows": Math.ceil(aw.length / 2)
          },
          children: aw.map((ww => (0, Hw.jsx)(mH, {
            labelKey: HH(ww),
            isSelected: Jw === ww,
            onSelect: () => {
              iw(ww)
            },
            setHovered: Uw,
            children: (0, Hw.jsx)(bH, {
              category: ww
            })
          }, null !== ww && void 0 !== ww ? ww : "all")))
        }), (0, Hw.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Hw.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [Zw, !jw && (0, Hw.jsx)(DH, {
              categories: aw,
              selectedCategory: Jw,
              onSelect: iw
            })]
          }), Xw]
        })]
      })
    }));

    function tH(ww) {
      var dw;
      return null !== (dw = (0, Iv.e)(ww)) && void 0 !== dw ? dw : ""
    }

    function cH(ww, dw, xw) {
      let {
        publicLobby: sw,
        shownInGame: Kw
      } = dw;
      const ow = ww.toLowerCase(),
        vw = (0, Nv.creativeItemIds)(),
        Ow = ww => {
          var dw;
          const ow = vw[ww];
          return !(0, Nv.itemIsDisabled)(ow, sw, null === (dw = Kw[tH(ow)]) || void 0 === dw || dw, xw)
        };
      if ("" === ow) return vw.map(((ww, dw) => dw)).filter((ww => !(0, Nv.showOnlyInCreativeSearch)(vw[ww]))).filter(Ow);
      const Ww = function(ww, dw) {
        const xw = [],
          sw = [],
          Kw = [];
        for (const [ow, vw] of ww.entries()) vw === dw ? xw.push(ow) : WH(vw, dw) ? sw.push(ow) : vw.includes(dw) && Kw.push(ow);
        return [...xw, ...sw, ...Kw]
      }(vw.map((ww => tH(ww).toLowerCase())), ow);
      for (const [Sw, Cw] of(0, Nv.creativeAltNames)())
        for (const ww of Cw)
          if (ww.toLowerCase().includes(ow)) {
            const ww = vw.indexOf(Sw);
            Ww.includes(ww) || Ww.push(ww)
          } return Ww.filter(Ow)
    }
    var MH = xw(39885);

    function nH(ww) {
      return ww > bd.j
    }

    function VH(ww) {
      const dw = ww / 2,
        xw = [];
      for (let sw = 0; sw < dw / 6; sw++)
        for (let ww = 0; ww < 12; ww++) {
          const Kw = ww < 6 ? 0 : dw;
          xw.push(Kw + 6 * sw + ww % 6)
        }
      return xw
    }

    function IH(ww) {
      let {
        numSlots: dw,
        renderSlot: xw
      } = ww;
      const {
        t: sw
      } = (0, Pw.I)(), Kw = (0, ow.useRef)(null);
      var vw;
      return vw = Kw, (0, ow.useLayoutEffect)((() => {
        var ww;
        const dw = null === (ww = vw.current) || void 0 === ww ? void 0 : ww.closest(".InvenBody");
        if (!dw) return;
        const xw = () => {
          dw.style.zoom = "";
          const ww = parseFloat(getComputedStyle(document.documentElement).fontSize),
            xw = window.innerWidth - 2 * ww,
            sw = dw.getBoundingClientRect().width;
          sw > xw && (dw.style.zoom = "" + xw / sw)
        };
        return xw(), window.addEventListener("resize", xw), () => {
          window.removeEventListener("resize", xw), dw.style.zoom = ""
        }
      }), [vw]), (0, Hw.jsxs)("div", {
        ref: Kw,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Hw.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: sw("doubleChest:title")
        }), (0, Hw.jsx)("div", {
          className: "GridItemSlots",
          children: VH(dw).map((ww => xw(ww)))
        })]
      })
    }

    function NH(ww) {
      let {
        bv: dw,
        initialPasskey: xw
      } = ww;
      const {
        t: sw
      } = (0, Pw.I)(), [Kw, vw] = (0, ow.useState)(xw), [Ow, Ww] = (0, ow.useState)(xw);
      (0, ow.useEffect)((() => {
        vw(xw), Ww(xw)
      }), [...dw]);
      return (0, Hw.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Hw.jsx)("div", {
          className: "SmallTextBold",
          children: sw("ironChest:currentPasskey", {
            currentPasskey: Kw.join("")
          })
        }), (0, Hw.jsx)(IC, {
          className: "IronChestPasskeyEditor",
          uW: Ow,
          onPasskeyUpdated: Ww,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Dw.gameBridge.send("changeIronChestPasskey", {
              pos: [...dw],
              uW: [...Ow]
            }), vw([...Ow])
          }
        })]
      })
    }

    function PH(ww, dw) {
      return "Iron" === ww.type && ww.ironChest.ownerDbId === dw
    }

    function yH(ww) {
      let {
        variation: dw,
        canCraft: xw,
        show: sw,
        creativeMounted: Kw,
        specialItemRef: ow,
        draggedInfo: vw,
        getSetHovering: Ww,
        getPointerDownForIdx: Sw,
        getPointerUpForIdx: Cw,
        enchantingTablePosition: bw,
        enchantingTableBlockName: mw,
        selectedCraftable: Dw,
        dispatchSelectedCraftable: Yw,
        creativeScrollDiv: tw,
        creativeSearchVal: Mw,
        setCreativeSearchVal: nw,
        creativeCategory: Vw,
        setCreativeCategory: Iw,
        onCraft: Nw
      } = ww;
      const {
        userContext: yw
      } = (0, BK.b)(), {
        t: Ew
      } = (0, Pw.I)(), fw = (0, Fw.j)("inventory", (ww => ww.chest)), Jw = (0, Fw.j)("inventory", (ww => ww.player.length)), pw = (0, Fw.j)("inventory", (ww => ww.creative));
      if (0 === Jw) return null;
      let Tw, Uw;
      const iw = ww => {
          const dw = Jw + ww;
          return (0, Hw.jsx)(dd, {
            idx: dw,
            draggedInfo: vw,
            specialItemInfo: ow.current,
            setHovered: Ww(dw),
            pointerDown: Sw(dw),
            pointerUp: Cw(dw)
          }, dw)
        },
        aw = fw ? (0, MH.e)(fw.type) : null;
      if (aw) Tw = Ow()("InvenLeftSideChestCustom", aw.className), Uw = (0, Hw.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: aw.render({
          bv: fw.pos,
          renderSlot: iw
        })
      });
      else if (fw) {
        const ww = fw.pos,
          dw = "Iron" === fw.type || "Moonstone" === fw.type ? fw.type : "Standard";
        Tw = `InvenLeftSideChest${dw}`;
        const xw = nH(fw.numSlots);
        Uw = (0, Hw.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [PH(fw, yw.whamm) && (0, Hw.jsx)(NH, {
            bv: ww,
            initialPasskey: fw.ironChest.uW
          }), xw && (0, Hw.jsx)(IH, {
            numSlots: fw.numSlots,
            renderSlot: iw
          }), !xw && (0, Hw.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Hw.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Ew("Moonstone" === dw ? "item:moonstoneChest" : "Iron" === dw ? "item:ironChest" : "item:chest")
            }), (0, Hw.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(fw.numSlots).fill(0).map(((ww, dw) => iw(dw)))
            })]
          })]
        })
      } else if (!pw || dw && xw)
        if (xw && "Enchanting Table" === dw) Tw = `InvenLeftSide${(null!==mw&&void 0!==mw?mw:"").replace(/ /gi,"")}`, Uw = (0, Hw.jsx)(JC, {
          specialItemInfo: ow.current,
          setHovered: Ww,
          pointerDown: Sw(Zw),
          pointerUp: Cw(Zw),
          enchantingTablePosition: bw,
          enchantingTableBlockName: mw
        });
        else if (xw && "Salvaging Table" === dw) Tw = "InvenLeftSideSalvagingTable", Uw = (0, Hw.jsx)(TC, {
        specialItemInfo: ow.current,
        setSpecialItemInfo: ww => {
          ow.current = ww
        },
        setHovered: Ww,
        pointerDown: Sw(Zw),
        pointerUp: Cw(Zw)
      });
      else {
        if (!xw) return null;
        Tw = `InvenLeftSide${(null!==dw&&void 0!==dw?dw:"HandCrafting").replace(/ /gi,"")}`, Uw = (0, Hw.jsx)(xH, {
          show: sw,
          onCraft: Nw,
          craftingStation: dw,
          selectedCraftable: Dw,
          dispatchSelectedCraftable: Yw,
          setHovered: Ww()
        })
      } else Tw = "InvenLeftSideCreative", Uw = Kw ? (0, Hw.jsx)(YH, {
        creativeScrollDiv: tw,
        playerInvenNumSlots: Jw,
        getSetHoveringForIdx: Ww,
        getPointerDownForIdx: Sw,
        getPointerUpForIdx: Cw,
        creativeSearchVal: Mw,
        setCreativeSearchVal: nw,
        creativeCategory: Vw,
        setCreativeCategory: Iw,
        show: sw
      }) : null;
      const Aw = !!fw || xw && !!dw;
      return (0, Hw.jsx)(iK.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${Tw}`,
        "data-pad-inventory-start": Aw ? "" : void 0,
        children: Uw
      })
    }
    var EH = xw(460),
      fH = xw(24813),
      JH = xw(24817),
      pH = xw(24826);
    const TH = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: xw(24828)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: JH
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: pH
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: xw(24831)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: fH
      }
    };

    function UH(ww) {
      const {
        sprite: dw,
        image: xw
      } = TH[ww];
      return RS(dw, lS.g.ITEM, xw)
    }

    function iH(ww) {
      let {
        draggedInfo: dw,
        specialItemInfo: xw,
        craftFlyAnims: sw,
        getSetHovering: Kw,
        getPointerDownForIdx: ow,
        getPointerUpForIdx: vw,
        variation: Ow,
        canCraft: Ww,
        isNewSlot: Sw
      } = ww;
      const Cw = (0, Fw.j)("inventory", (ww => ww.player.length));
      return 0 === Cw ? null : (0, Hw.jsxs)(iK.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Hw.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(EH.d.length).fill(0).map(((ww, bw) => {
            const mw = Cw - EH.d.length + bw;
            return (0, Hw.jsx)(dd, {
              idx: mw,
              draggedInfo: dw,
              specialItemInfo: xw,
              craftFlyHoldbackInfo: Wd(sw, mw),
              setHovered: Kw(mw),
              pointerDown: ow(mw),
              pointerUp: vw(mw),
              defaultIconB64: UH(EH.d[bw]),
              variation: Ww ? Ow : void 0,
              showNewDot: Sw(mw)
            }, mw)
          }))
        }), (0, Hw.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Cw - 10 - EH.d.length).fill(0).map(((ww, bw) => {
            const mw = Cw - EH.d.length - bw - 1;
            return (0, Hw.jsx)(dd, {
              idx: mw,
              draggedInfo: dw,
              specialItemInfo: xw,
              craftFlyHoldbackInfo: Wd(sw, mw),
              setHovered: Kw(mw),
              pointerDown: ow(mw),
              pointerUp: vw(mw),
              variation: Ww ? Ow : void 0,
              showNewDot: Sw(mw)
            }, mw)
          }))
        })]
      })
    }
    var aH = xw(6337);
    const AH = {};

    function jH(ww, dw) {
      var xw, sw, Kw, ow, vw, Ow, Ww, Sw;
      return ww.name === dw.name && ((null === (xw = ww.attributes) || void 0 === xw || null === (sw = xw.customAttributes) || void 0 === sw ? void 0 : sw.stackKey) === (null === (Kw = dw.attributes) || void 0 === Kw || null === (ow = Kw.customAttributes) || void 0 === ow ? void 0 : ow.stackKey) && (!0 !== (null === (vw = ww.attributes) || void 0 === vw || null === (Ow = vw.customAttributes) || void 0 === Ow ? void 0 : Ow.unstackable) && !0 !== (null === (Ww = dw.attributes) || void 0 === Ww || null === (Sw = Ww.customAttributes) || void 0 === Sw ? void 0 : Sw.unstackable)))
    }

    function hH(ww) {
      const {
        e: dw,
        idx: xw
      } = ww, sw = (0, Xw.l)(ww.readInventory(), xw), Kw = (0, Xw.s)(dw); - 1 === xw ? function(ww, dw) {
        const {
          draggedInfoRef: xw,
          removeItem: sw,
          removeDraggedInfoRef: Kw,
          close: ow
        } = ww;
        if (xw.current) {
          const ww = dw && xw.current.amount || 1;
          sw(xw.current.idx, ww, !0) && (xw.current.amount -= ww, xw.current.amount <= 0 && Kw())
        } else dw && ow()
      }(ww, Kw) : xw === Zw ? function(ww, dw) {
        const {
          e: xw,
          draggedInfoRef: sw,
          specialItemRef: Kw,
          moveAmtIntoSlot: ow,
          removeDraggedInfoRef: vw
        } = ww;
        if ((0, Xw.B)(xw) && Kw.current) Kw.current = null;
        else if (sw.current && Kw.current && (sw.current.idx === Kw.current.idx || jH(sw.current, Kw.current)) && sw.current.amount > 0 && Kw.current.amount > 0 && Kw.current.amount < nC.f.maxItemStackSize)
          if (sw.current.idx === Kw.current.idx) {
            if (dw) {
              const ww = Math.min(sw.current.amount, nC.f.maxItemStackSize - Kw.current.amount);
              Kw.current.amount += ww, sw.current.amount -= ww
            } else sw.current.amount--, Kw.current.amount++;
            sw.current.amount <= 0 && vw()
          } else if (dw) {
          const ww = Math.min(sw.current.amount, nC.f.maxItemStackSize - Kw.current.amount);
          ow(Kw.current.idx, ww) && (Kw.current.amount += ww)
        } else {
          ow(Kw.current.idx, 1) && Kw.current.amount++
        } else if (sw.current && !Kw.current && !dw && sw.current.amount > 0) sw.current.amount--, Kw.current = {
          idx: sw.current.idx,
          name: sw.current.name,
          attributes: sw.current.attributes,
          amount: 1
        }, sw.current.amount <= 0 && vw();
        else {
          const ww = sw.current;
          sw.current = Kw.current, Kw.current = ww
        }
      }(ww, Kw) : (0, Xw.B)(dw) ? function(ww, dw) {
        var xw, sw;
        const {
          idx: Kw,
          draggedInfoRef: ow,
          specialItemRef: vw,
          canCraft: Ow,
          variation: Ww,
          swapSlots: Sw,
          moveIntoSlots: Cw
        } = ww;
        if (!dw) return;
        let Hw = dw.amount;
        Kw === (null === (xw = ow.current) || void 0 === xw ? void 0 : xw.idx) && (Hw = ow.current.amount <= 0 ? 0 : dw.amount - ow.current.amount);
        Kw === (null === (sw = vw.current) || void 0 === sw ? void 0 : sw.idx) && (Hw = vw.current.amount <= 0 ? 0 : dw.amount - vw.current.amount);
        if (0 === Hw) return;
        const bw = ww.readInventory(),
          mw = bw.player.length,
          Dw = bw.chest,
          Yw = mw - EH.d.length,
          tw = () => {
            if (!(0, Bw.i)()) return void Cw(10, Yw, Kw, Hw);
            const ww = ww => {
              const xw = (0, Xw.l)(bw, ww);
              return xw ? {
                amount: xw.amount,
                stacksWithMoved: jH(xw, dw)
              } : null
            };
            for (const dw of ((ww, dw, xw, sw, Kw) => {
                const ow = [];
                let vw = sw;
                if (null !== sw) {
                  let Ow = 0;
                  for (let sw = dw; sw < xw; sw++) {
                    const dw = ww(sw);
                    null !== dw && void 0 !== dw && dw.stacksWithMoved && null !== dw.amount && dw.amount > 0 && (Ow += Math.max(0, Kw - dw.amount))
                  }
                  const Ww = Math.min(sw, Ow);
                  if (Ww > 0 && (ow.push({
                      start: dw,
                      end: xw,
                      amount: Ww
                    }), vw = sw - Ww), vw <= 0) return ow
                }
                for (let Ow = xw - 1; Ow >= dw; Ow--)
                  if (null === ww(Ow)) {
                    ow.push({
                      start: Ow,
                      end: Ow + 1,
                      amount: vw
                    });
                    break
                  } return ow
              })(ww, 10, Yw, Hw, nC.f.maxItemStackSize)) Cw(dw.start, dw.end, Kw, dw.amount)
          };
        if (!Ow || "Enchanting Table" !== Ww && "Salvaging Table" !== Ww) {
          const xw = (0, zw.tb)(dw.name),
            sw = xw ? (0, zw.qb)(xw) : null;
          if (!EH.d.includes(xw) || Kw !== sw && (0, Xw.r)(bw, ww.itemInfo, sw, Kw))
            if (Dw) {
              const [ww, dw] = (0, Xw.z)(bw, Kw);
              Cw(ww, dw, Kw, Hw)
            } else bw.creative ? Kw < 10 ? tw() : Kw < mw ? Cw(0, 10, Kw, Hw) : Cw(0, mw - EH.d.length, Kw, null !== dw.amount ? nC.f.maxItemStackSize : null) : Kw < 10 ? tw() : Cw(0, 10, Kw, Hw);
          else Kw < mw - EH.d.length || Kw >= mw ? !Sw(sw, Kw) && (0, Xw.n)(bw, Kw) && Cw(0, Yw, Kw, Hw) : (Cw(0, mw - EH.d.length, sw, Hw), OC.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else vw.current = {
          idx: Kw,
          name: dw.name,
          attributes: dw.attributes,
          amount: null !== dw.amount ? Hw : 0
        }
      }(ww, sw) : ww.draggedInfoRef.current ? function(ww, dw, xw, sw) {
        const {
          draggedInfoRef: Kw,
          specialItemRef: ow,
          moveAmtIntoSlot: vw,
          swapSlots: Ow,
          removeItem: Ww,
          removeDraggedInfoRef: Sw
        } = ww, Cw = ww.readInventory(), Hw = Kw.current.idx;
        if (xw && (dw === Hw || jH(Kw.current, xw)) && Kw.current.amount > 0 && (0, Xw.c)(xw) > 0 && (xw.amount < nC.f.maxItemStackSize || dw === Hw)) sw ? xw.amount + Kw.current.amount <= nC.f.maxItemStackSize || dw === Hw ? vw(dw, Kw.current.amount) : vw(dw, nC.f.maxItemStackSize - xw.amount) : vw(dw, 1);
        else if (Kw.current.amount > 0 && !xw) vw(dw, sw ? Kw.current.amount : 1);
        else if (sw || xw || 0 === Kw.current.amount)
          if ((0, Xw.n)(Cw, dw)) {
            const ww = 0 === Kw.current.amount ? 1 : Kw.current.amount;
            Ww(Kw.current.idx, ww, !1) && Sw()
          } else {
            var bw;
            const xw = (null === (bw = ow.current) || void 0 === bw ? void 0 : bw.idx) === dw;
            if (Ow(dw, Kw.current.idx)) {
              const sw = ww.readInventory(),
                vw = (0, Xw.l)(sw, Hw),
                Ow = (0, Xw.n)(sw, Kw.current.idx);
              if (vw && Kw.current.idx !== dw && !Ow) {
                let ww = (0, Xw.c)(vw);
                xw && (ww -= ow.current.amount), Kw.current = xw && 0 === ww ? null : {
                  idx: Kw.current.idx,
                  name: vw.name,
                  attributes: vw.attributes,
                  amount: ww
                }
              } else Sw()
            }
          }
        else vw(dw, 1)
      }(ww, xw, sw, Kw) : function(ww, dw, xw, sw) {
        var Kw;
        const {
          draggedInfoRef: ow,
          specialItemRef: vw
        } = ww;
        if (!xw) return;
        let Ow = (0, Xw.c)(xw);
        const Ww = (null === (Kw = vw.current) || void 0 === Kw ? void 0 : Kw.idx) === dw;
        Ww && (Ow -= vw.current.amount);
        sw || (Ow = Math.ceil(Ow / 2));
        ow.current = Ww && 0 === Ow ? null : {
          idx: dw,
          name: xw.name,
          attributes: xw.attributes,
          amount: Ow
        }
      }(ww, xw, sw, Kw)
    }

    function qH(ww, dw, xw) {
      return Math.round((dw + ww) * xw) / xw - dw
    }
    const uH = new WeakMap;

    function rH(ww) {
      const dw = window.devicePixelRatio || 1,
        xw = uH.get(ww);
      if (xw && xw.pixelRatio === dw && xw.width === window.innerWidth && xw.height === window.innerHeight) return xw;
      let sw = 0,
        Kw = 0;
      const ow = ww.offsetParent;
      if (ow) {
        const ww = ow.getBoundingClientRect();
        sw = ww.left + ow.clientLeft, Kw = ww.top + ow.clientTop
      }
      const vw = {
        left: sw,
        top: Kw,
        pixelRatio: dw,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Yd.W)(document)
      };
      return uH.set(ww, vw), vw
    }

    function lH(ww, dw, xw) {
      const {
        left: sw,
        top: Kw,
        pixelRatio: ow
      } = rH(ww);
      return `translate(${qH(dw,sw,ow)}px, ${qH(xw,Kw,ow)}px)`
    }

    function kH(ww) {
      const {
        halfRem: dw
      } = rH(ww);
      return lH(ww, dw, dw)
    }

    function QH(ww, dw) {
      return !!dw && dw.name === ww.name
    }

    function RH(ww) {
      return (0, ow.useMemo)((() => {
        const dw = new Map;
        return function() {
          let xw = dw.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === xw && (xw = ww(...arguments), dw.set(arguments.length <= 0 ? void 0 : arguments[0], xw)), xw
        }
      }), [ww])
    }
    var zH = xw(8507);

    function eH(ww, dw, xw) {
      let sw = 0,
        Kw = null;
      const ow = () => {
        const xw = ww.slice(sw, sw + 12);
        return sw += xw.length, dw(xw) && sw < ww.length
      };
      if (!ow()) return null;
      const vw = () => {
        Kw = function(ww) {
          let dw = !1;
          const xw = (0, zH.C)((() => {
            xw(), queueMicrotask((() => {
              dw || ww()
            }))
          }));
          return () => {
            dw = !0, xw()
          }
        }((() => {
          Kw = null;
          let ww = !1;
          try {
            ww = ow()
          } finally {
            ww ? vw() : xw()
          }
        }))
      };
      return vw(), {
        cancel: () => {
          var ww;
          null === (ww = Kw) || void 0 === ww || ww(), Kw = null
        }
      }
    }

    function GH(ww, dw) {
      return Math.hypot(ww.x - dw.x, ww.y - dw.y) <= 24
    }

    function FH(ww, dw) {
      const xw = ww.player.length;
      return !(dw < 0) && (dw < xw ? dw < xw - EH.d.length : !!ww.chest && dw < xw + ww.chest.numSlots)
    }

    function ZH(ww, dw, xw) {
      var sw, Kw;
      const ow = (0, Xw.l)(ww, dw.idx);
      if (!ow || null === ow.amount || dw.amount <= 0 || !FH(ww, dw.idx)) return null;
      const vw = ww.player.length,
        Ow = !!(0, MH.e)(null !== (sw = null === (Kw = ww.chest) || void 0 === Kw ? void 0 : Kw.type) && void 0 !== sw ? sw : null);
      if (dw.idx >= vw && Ow) return null;
      let Ww = nC.f.maxItemStackSize - ow.amount;
      const Sw = function(ww) {
          var dw, xw;
          const sw = [],
            Kw = ww.player.length + (null !== (dw = null === (xw = ww.chest) || void 0 === xw ? void 0 : xw.numSlots) && void 0 !== dw ? dw : 0);
          for (let ow = 0; ow < Kw; ow++) FH(ww, ow) && sw.push(ow);
          return sw
        }(ww).flatMap((sw => {
          const Kw = (0, Xw.l)(ww, sw),
            Ww = sw >= vw;
          return sw !== dw.idx && sw !== (null === xw || void 0 === xw ? void 0 : xw.idx) && !(Ow && Ww) && !!Kw && null !== Kw.amount && Kw.amount > 0 && jH(Kw, ow) ? [{
            idx: sw,
            amount: Kw.amount
          }] : []
        })),
        Cw = ww => ww >= nC.f.maxItemStackSize ? 1 : 0;
      Sw.sort(((ww, dw) => Cw(ww.amount) - Cw(dw.amount)));
      const Hw = [];
      for (const mw of Sw) {
        if (Ww <= 0) break;
        const ww = Math.min(mw.amount, Ww);
        Hw.push({
          from: mw.idx,
          amount: ww
        }), Ww -= ww
      }
      if (0 === Hw.length) return null;
      const bw = (null === xw || void 0 === xw ? void 0 : xw.idx) === dw.idx ? xw.amount : 0;
      return {
        moves: Hw,
        heldBase: ow.amount - bw
      }
    }

    function XH(ww, dw, xw, sw) {
      if (dw.amount <= 0 || xw === (null === sw || void 0 === sw ? void 0 : sw.idx) || !FH(ww, xw) || (0, Xw.n)(ww, dw.idx)) return null;
      const Kw = (0, Xw.l)(ww, xw);
      var ow;
      if (xw === dw.idx) return nC.f.maxItemStackSize - (Kw ? (null !== (ow = Kw.amount) && void 0 !== ow ? ow : 0) - dw.amount : 0);
      if (!Kw) return nC.f.maxItemStackSize;
      if (null === Kw.amount || !jH(Kw, dw)) return null;
      const vw = nC.f.maxItemStackSize - Kw.amount;
      return vw > 0 ? vw : null
    }
    const BH = "data-spread-amount";

    function LH() {
      return Dw.gameBridge.latest("inventory")
    }
    const gH = new WeakSet;

    function wb(ww, dw, xw) {
      if (!QH(ww, dw)) return null;
      const sw = dw.amount - ((null === xw || void 0 === xw ? void 0 : xw.idx) === ww.idx ? xw.amount : 0);
      return function(ww) {
        return gH.has(ww)
      }(ww) && sw < ww.amount ? sw > 0 ? sw : null : dw.amount < ww.amount ? null : ww.amount
    }

    function db(ww) {
      return "mouse" === ww.pointerType && void 0 !== ww.pointerId && !(0, Xw.B)(ww)
    }

    function xb(ww) {
      return document.querySelectorAll(`[data-inven-idx="${ww}"]`)
    }

    function sb(ww) {
      for (const dw of ww) xb(dw).forEach((ww => {
        ww.removeAttribute(BH)
      }))
    }

    function Kb(ww) {
      const {
        show: dw
      } = ww, xw = (0, ow.useRef)(ww);
      xw.current = ww;
      const sw = (0, ow.useRef)(null),
        Kw = (0, ow.useRef)(null),
        vw = (0, ow.useRef)(null),
        Ow = (0, ow.useRef)(function() {
          let ww = null;
          return {
            ab: dw => {
              ww = {
                ...dw,
                lifted: !1
              }
            },
            lift: (dw, xw, sw, Kw) => {
              var ow;
              (null === (ow = ww) || void 0 === ow ? void 0 : ow.pointerId) === dw && (Kw === ww.idx && GH(ww, {
                x: xw,
                y: sw
              }) ? ww.lifted = !0 : ww = null)
            },
            take: dw => {
              const xw = ww;
              if (ww = null, null === xw || void 0 === xw || !xw.lifted || xw.idx !== dw.idx) return !1;
              const sw = dw.timeStamp - xw.timeStamp;
              return sw >= 0 && sw <= 400 && GH(xw, dw)
            },
            forget: () => {
              ww = null
            }
          }
        }()),
        Ww = (0, ow.useRef)([]),
        Sw = (0, ow.useRef)(null),
        Cw = (0, ow.useRef)(null),
        Hw = (ww, dw) => function(ww, dw, xw, sw, Kw) {
          if (0 === xw.length) return [];
          const ow = "even" === sw ? Math.floor(dw.amount / xw.length) : 1;
          return xw.map((xw => {
            var sw;
            return {
              idx: xw,
              amount: Math.min(ow, null !== (sw = XH(ww, dw, xw, Kw)) && void 0 !== sw ? sw : 0)
            }
          })).filter((ww => ww.amount > 0))
        }(LH(), dw, ww.slots, ww.mode, xw.current.specialItemRef.current),
        bw = (0, ow.useCallback)((() => {
          var ww;
          const dw = Kw.current;
          return Kw.current = null, null === (ww = vw.current) || void 0 === ww || ww.remove(), vw.current = null, sb(Ww.current), Ww.current = [], dw
        }), []),
        mw = () => {
          Cw.current = null
        },
        Yw = (0, ow.useCallback)((() => {
          var ww;
          null === (ww = Cw.current) || void 0 === ww || ww.cancel(), Cw.current = null
        }), []),
        tw = ww => {
          const dw = bw();
          null !== dw && void 0 !== dw && dw.touch && (Sw.current = dw.pointerId);
          const {
            draggedInfoRef: sw,
            click: Kw,
            itemsMoveable: ow,
            moveAmtIntoSlot: vw,
            rerender: Ow
          } = xw.current, Ww = sw.current;
          if (!dw || !Ww || !ow) return;
          const Dw = ww ? Math.hypot(ww.clientX - dw.press.clientX, ww.clientY - dw.press.clientY) : 1 / 0,
            Yw = ww && ww.timeStamp - dw.press.timeStamp <= 300 && Dw <= 8;
          if (dw.YS && Yw && nw(dw.slots[0])) return;
          if (1 === dw.slots.length) return void Kw(dw.press, dw.slots[0]);
          const tw = Hw(dw, Ww).sort(((ww, dw) => Number(ww.idx === Ww.idx) - Number(dw.idx === Ww.idx)));
          Cw.current = eH(tw, (ww => {
            if (sw.current !== Ww || !xw.current.itemsMoveable) return !1;
            for (const dw of ww) sw.current && vw(dw.idx, dw.amount);
            return Ow(), sw.current === Ww
          }), mw)
        },
        Mw = ww => {
          Kw.current = ww;
          const dw = ww => {
              var dw;
              const sw = Kw.current;
              if (!sw || ww.pointerId !== sw.pointerId || (0, hC.s)(ww)) return;
              if (0 === (ww.buttons & (0 === sw.button ? 1 : 2))) return void tw(ww);
              const {
                draggedInfoRef: ow,
                specialItemRef: vw
              } = xw.current, Ow = ow.current, Sw = null === (dw = document.elementFromPoint(ww.clientX, ww.clientY)) || void 0 === dw ? void 0 : dw.closest("[data-inven-idx]"), Cw = Sw ? parseInt(Sw.getAttribute("data-inven-idx")) : NaN;
              Ow && !Number.isNaN(Cw) && function(ww, dw, xw, sw, Kw) {
                return !xw.includes(sw) && xw.length < dw.amount && null !== XH(ww, dw, sw, Kw)
              }(LH(), Ow, sw.slots, Cw, vw.current) && (sw.slots.push(Cw), (ww => {
                sb(Ww.current);
                const dw = xw.current.draggedInfoRef.current,
                  sw = dw && ww.slots.length >= 2 ? Hw(ww, dw) : [];
                for (const xw of sw) xb(xw.idx).forEach((ww => {
                  ww.setAttribute(BH, String(xw.amount))
                }));
                Ww.current = sw.map((ww => ww.idx))
              })(sw))
            },
            sw = ww => {
              const dw = Kw.current;
              ww.pointerId === (null === dw || void 0 === dw ? void 0 : dw.pointerId) && (dw.touch && "pointercancel" === ww.type ? bw() : tw(ww))
            },
            ow = () => {
              var ww;
              if (null !== (ww = Kw.current) && void 0 !== ww && ww.touch) return Sw.current = Kw.current.pointerId, void bw();
              tw()
            },
            Ow = ww => {
              ww.preventDefault()
            };
          document.addEventListener("pointermove", dw, !0), document.addEventListener("pointerup", sw, !0), document.addEventListener("pointercancel", sw, !0), document.addEventListener("dragstart", Ow, !0), window.addEventListener("blur", ow), vw.current = {
            remove: () => {
              document.removeEventListener("pointermove", dw, !0), document.removeEventListener("pointerup", sw, !0), document.removeEventListener("pointercancel", sw, !0), document.removeEventListener("dragstart", Ow, !0), window.removeEventListener("blur", ow)
            }
          }
        },
        nw = ww => {
          var dw, sw;
          const {
            draggedInfoRef: Kw,
            specialItemRef: ow,
            rerender: vw
          } = xw.current, Ow = Kw.current;
          if (!Ow || Ow.idx !== ww) return !1;
          const Ww = ZH(LH(), Ow, ow.current);
          if (!Ww) return !1;
          let Sw = 0;
          const Hw = (null !== (dw = null === (sw = (0, Xw.l)(LH(), ww)) || void 0 === sw ? void 0 : sw.amount) && void 0 !== dw ? dw : 0) - Ww.heldBase;
          return Cw.current = eH(Ww.moves, (dw => {
            if (Kw.current !== Ow || !xw.current.itemsMoveable) return !1;
            const sw = Sw;
            for (const xw of dw) ow = ww, Cw = xw.from, bw = xw.amount, Dw.gameBridge.send("moveInventoryItem", {
              from: Cw,
              to: ow,
              amount: bw
            }) && (Sw += xw.amount);
            var ow, Cw, bw, mw, Yw;
            Sw > sw && (Ow.amount = (null !== (mw = null === (Yw = (0, Xw.l)(LH(), ww)) || void 0 === Yw ? void 0 : Yw.amount) && void 0 !== mw ? mw : Ww.heldBase + Sw) - Hw, gH.add(Ow), vw());
            return Sw > sw
          }), mw), Sw > 0
        },
        Vw = (ww, dw) => !!nw(dw) && (Sw.current = ww.pointerId, !0),
        Iw = (ww, dw) => {
          var ow;
          const {
            draggedInfoRef: vw,
            specialItemRef: Ww,
            click: Hw
          } = xw.current, bw = function(ww) {
            return (0, Xw.u)(ww) && void 0 !== ww.pointerId && !(0, Xw.B)(ww)
          }(ww);
          if (Sw.current = null, Cw.current && (db(ww) || bw)) return void(bw && (Sw.current = ww.pointerId));
          if (!db(ww) && !bw || dw < 0 || Kw.current) return sw.current = null, Ow.current.forget(), void Hw(ww, dw);
          const mw = sw.current;
          sw.current = null;
          const Dw = bw && 0 === ww.button ? {
              pointerId: ww.pointerId,
              idx: dw,
              x: ww.clientX,
              y: ww.clientY,
              timeStamp: ww.timeStamp
            } : null,
            Yw = null !== Dw && Ow.current.take(Dw);
          Dw || Ow.current.forget();
          const tw = !bw && 0 === ww.button && (null === mw || void 0 === mw ? void 0 : mw.idx) === dw && ww.timeStamp - mw.timeStamp <= 300,
            Iw = vw.current;
          if (Yw && (null === Iw || void 0 === Iw ? void 0 : Iw.idx) === dw && Vw(ww, dw)) return;
          if (Iw && (bw ? 0 === ww.button : 0 === ww.button || 2 === ww.button) && null !== XH(LH(), Iw, dw, Ww.current)) return void Mw({
            pointerId: ww.pointerId,
            button: ww.button,
            mode: 0 === ww.button ? "even" : "one",
            slots: [dw],
            press: ww,
            touch: bw,
            YS: tw
          });
          if (tw && nw(dw)) return;
          Hw(ww, dw);
          const Nw = !Iw && (null === (ow = vw.current) || void 0 === ow ? void 0 : ow.idx) === dw;
          if (!bw && Nw && 0 === ww.button && (sw.current = {
              idx: dw,
              timeStamp: ww.timeStamp
            }), Dw && Nw) {
            if (Yw && Vw(ww, dw)) return;
            Ow.current.ab(Dw)
          }
        },
        Nw = (0, ow.useRef)(Iw);
      Nw.current = Iw;
      const Pw = (0, ow.useCallback)(((ww, dw) => {
        Nw.current(ww, dw)
      }), []);
      (0, ow.useEffect)((() => {
        if (!dw) return;
        const ww = Ow.current,
          xw = dw => {
            var xw;
            const sw = null === (xw = document.elementFromPoint(dw.clientX, dw.clientY)) || void 0 === xw ? void 0 : xw.closest("[data-inven-idx]");
            ww.lift(dw.pointerId, dw.clientX, dw.clientY, sw ? parseInt(sw.getAttribute("data-inven-idx")) : NaN)
          },
          sw = () => {
            ww.forget()
          };
        return document.addEventListener("pointerup", xw, !0), document.addEventListener("pointercancel", sw, !0), () => {
          document.removeEventListener("pointerup", xw, !0), document.removeEventListener("pointercancel", sw, !0)
        }
      }), [dw]), (0, ow.useEffect)((() => (dw || (bw(), Yw(), sw.current = null, Ow.current.forget()), () => {
        bw(), Yw()
      })), [dw, bw, Yw]);
      const yw = (0, ow.useCallback)((() => null !== Kw.current || null !== Cw.current), []),
        Ew = (0, ow.useCallback)((ww => Sw.current === ww), []);
      return {
        slotPress: Pw,
        spreadPending: yw,
        consumeSpreadRelease: (0, ow.useCallback)((ww => {
          const dw = Sw.current === ww;
          return dw && (Sw.current = null), dw
        }), []),
        touchPressConsumed: Ew,
        cancelTouchSpread: (0, ow.useCallback)((() => {
          var ww;
          null !== (ww = Kw.current) && void 0 !== ww && ww.touch && bw()
        }), [bw])
      }
    }

    function ob() {
      return Dw.gameBridge.latest("inventory")
    }

    function vb(ww, dw, xw) {
      return Dw.gameBridge.send("removeInventoryItem", {
        slot: ww,
        amount: dw,
        drop: xw
      })
    }

    function Ob(ww) {
      return (0, Xw.h)(ww, Dw.gameBridge.latest("itemInfo"), Dw.gameBridge.latest("stationItems").enchantable)
    }

    function Wb(ww) {
      let {
        show: dw,
        close: xw,
        canCraft: sw,
        variation: Kw,
        inventoryItemsMoveable: vw,
        setCraftFlyAnims: Ow
      } = ww;
      (0, Fw.k)("itemInfo");
      const [Ww, Sw] = (0, ow.useState)(null), [Cw, Hw] = (0, ow.useState)(null), [bw, mw] = (0, ow.useState)(!1), Yw = (0, ow.useRef)(null), tw = (0, ow.useRef)(null), Mw = (0, ow.useRef)(null), nw = (0, ow.useRef)(null), [Vw, Iw] = (0, ow.useReducer)((ww => ww + 1), 0), Nw = (0, ow.useCallback)((() => {
        dw && Iw()
      }), [dw, Iw]), Pw = (0, ow.useCallback)((() => {
        tw.current = null, kw.current = null, Nw()
      }), [Nw]), yw = (0, ow.useCallback)(((ww, dw) => {
        Ow((xw => xw.map((xw => "ingredient" === xw.kind ? xw : xw.ZW === ww ? {
          ...xw,
          ZW: dw,
          to: (0, Xw.d)(dw)
        } : xw.ZW === dw ? {
          ...xw,
          ZW: ww,
          to: (0, Xw.d)(ww)
        } : xw))))
      }), [Ow]), Ew = (0, ow.useCallback)(((ww, dw) => {
        const xw = ew.current;
        if (xw.x = ww, xw.y = dw, Yw.current) !Gw.current.isTouch || Gw.current.itemBeingDragged && !kw.current ? (Yw.current.style.transform = lH(Yw.current, xw.x, xw.y), mw(Gw.current.isTouch && !kw.current)) : (Yw.current.style.transform = kH(Yw.current), mw(!0));
        else if (nw.current) {
          const xw = nw.current;
          let sw = ww + 10,
            Kw = dw + 10;
          const ow = xw.offsetWidth,
            vw = xw.offsetHeight;
          sw + ow > window.innerWidth && (sw = ww - ow - 10), Kw + vw > window.innerHeight && (Kw = dw - vw - 10), sw < 0 && (sw = 0), Kw < 0 && (Kw = 0), nw.current.style.transform = `translate(${sw}px, ${Kw}px)`
        }
      }), []), fw = (0, ow.useCallback)((ww => (dw, xw, sw) => {
        if (Sw(dw && void 0 !== ww ? ww : null), dw) {
          if (void 0 === ww && !xw) return void
          function(ww, dw) {
            const xw = new Date;
            console.error(`${xw.getUTCHours()}:${xw.getUTCMinutes()}:${xw.getUTCSeconds()}`, ww, dw, null === dw || void 0 === dw ? void 0 : dw.stack), (0, aH.logError)("warning", `${ww}\n ${dw} "\n" ${null===dw||void 0===dw?void 0:dw.stack}`);
            const sw = ww + dw + (null === dw || void 0 === dw ? void 0 : dw.stack);
            sw in AH || ((0, aH.logError)("error", `${ww}\n ${dw} "\n" ${null===dw||void 0===dw?void 0:dw.stack}`), AH[sw] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== ww) {
            var Kw;
            const dw = ob();
            let xw;
            if (xw = ww === Zw ? Mw.current ? (0, Xw.l)(dw, Mw.current.idx) : null : (0, Xw.l)(dw, ww), !xw) return void Hw(null);
            if ((null === (Kw = Mw.current) || void 0 === Kw ? void 0 : Kw.idx) === ww) {
              if (0 === (0, Xw.c)(xw) - Mw.current.amount) return void Hw(null)
            }
            Hw(Ob(xw))
          } else Hw({
            name: xw.name,
            desc: xw.desc,
            fontStyle: "normal"
          })
        } else Hw(null);
        sw && setTimeout((() => {
          Ew(sw.pageX, sw.pageY)
        }), 0)
      }), [Ew]), Jw = RH(fw), pw = (0, ow.useCallback)(((ww, dw) => {
        const xw = Dw.gameBridge.send("moveInventoryItem", {
          from: tw.current.idx,
          to: ww,
          amount: dw
        });
        return xw ? (tw.current.amount -= dw, tw.current.amount <= 0 && Pw()) : console.error("moveInventoryItem failed"), xw
      }), [Pw]), Tw = (0, ow.useCallback)(((ww, dw) => {
        const xw = Mw.current,
          sw = null === xw || void 0 === xw ? void 0 : xw.idx;
        xw && (xw.idx = function(ww, dw, xw) {
          return ww === dw ? xw : ww === xw ? dw : ww
        }(sw, ww, dw));
        const Kw = Dw.gameBridge.send("swapInventorySlots", {
          a: ww,
          b: dw
        });
        return Kw ? yw(ww, dw) : xw && (xw.idx = sw), Kw
      }), [yw]), Uw = (0, ow.useCallback)(((ww, dw, xw, sw) => {
        const Kw = Dw.gameBridge.send("quickMoveInventoryItem", {
          slot: xw,
          start: ww,
          end: dw,
          amount: sw
        });
        null !== Kw && yw(xw, Kw)
      }), [yw]), iw = (0, ow.useCallback)(((ww, dw) => {
        var ow;
        ((ww, dw, xw) => {
          const sw = ww - (xw - EH.d.length);
          return !(!dw || sw < 0 || sw >= EH.d.length) && (0, zw.tb)(dw) !== EH.d[sw]
        })(dw, null === (ow = tw.current) || void 0 === ow ? void 0 : ow.name, ob().player.length) || (hH({
          e: ww,
          idx: dw,
          readInventory: ob,
          itemInfo: Dw.gameBridge.latest("itemInfo"),
          draggedInfoRef: tw,
          specialItemRef: Mw,
          moveAmtIntoSlot: pw,
          swapSlots: Tw,
          moveIntoSlots: Uw,
          removeItem: vb,
          removeDraggedInfoRef: Pw,
          close: xw,
          canCraft: sw,
          variation: Kw
        }), Nw())
      }), [sw, xw, pw, Uw, Pw, Tw, Kw, Nw]), aw = {
        show: dw,
        draggedInfoRef: tw,
        specialItemRef: Mw,
        click: iw,
        itemsMoveable: vw,
        moveAmtIntoSlot: pw
      }, {
        slotPress: Aw,
        spreadPending: jw,
        consumeSpreadRelease: hw,
        touchPressConsumed: qw,
        cancelTouchSpread: uw
      } = Kb({
        ...aw,
        rerender: Nw
      }), rw = (0, ow.useRef)(0), lw = (0, ow.useRef)(null), kw = (0, ow.useRef)(null), Qw = (0, ow.useRef)(null), Rw = (0, ow.useRef)(new Set), ew = (0, ow.useRef)({
        x: 0,
        y: 0
      }), Gw = (0, ow.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Bw = (0, ow.useCallback)((() => (Qw.current = null, Gw.current.itemBeingDragged = !1, clearTimeout(lw.current), !!kw.current && (kw.current = null, Nw(), !0))), [Nw]), Lw = (0, ow.useCallback)((() => {
        Bw(), Rw.current.clear(), uw()
      }), [Bw, uw]);
      (0, ow.useEffect)((() => {
        Lw()
      }), [dw]), (0, ow.useEffect)((() => {
        if (!dw) return;
        const ww = ww => {
          var dw;
          ww.isPrimary && ww.pointerType === (null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.type) && Lw()
        };
        return document.addEventListener("pointerdown", ww, !0), () => {
          document.removeEventListener("pointerdown", ww, !0)
        }
      }), [dw, Lw]);
      const gw = ww => void 0 !== ww && (Rw.current.has(ww) || null !== Qw.current && ww !== Qw.current.id),
        wd = ww => {
          Gw.current.isTouch = (0, Xw.u)(ww)
        },
        dd = RH((0, ow.useCallback)((ww => dw => {
          const sw = (0, Xw.u)(dw);
          if (sw || Ew(dw.pageX, dw.pageY), vw)
            if (gw(dw.pointerId)) void 0 !== dw.pointerId && Rw.current.add(dw.pointerId);
            else {
              if (wd(dw), sw) {
                rw.current = dw.timeStamp, Gw.current.itemBeingDragged = !0, Qw.current = {
                  id: dw.pointerId,
                  type: dw.pointerType
                };
                const xw = (0, Xw.l)(ob(), ww);
                if (xw && xw.amount && xw.amount > 0) {
                  const xw = dw.pageX,
                    sw = dw.pageY,
                    Kw = ew.current.x,
                    ow = ew.current.y;
                  clearTimeout(lw.current), lw.current = setTimeout((() => {
                    if (tw.current && tw.current.idx === ww && (Math.abs(xw - ew.current.x) < 20 && Math.abs(sw - ew.current.y) < 20 || Kw === ew.current.x && ow === ew.current.y) && Gw.current.itemBeingDragged && !jw() && !qw(dw.pointerId)) {
                      const ww = ob(),
                        xw = ww.creative && !ww.chest && tw.current.idx >= nC.f.numInvenSlots && null !== (0, Xw.l)(ww, tw.current.idx).amount ? nC.f.maxItemStackSize : tw.current.amount;
                      kw.current = {
                        initTouchX: dw.pageX,
                        initTouchY: dw.pageY,
                        maxAmount: xw
                      }, tw.current.amount = Math.ceil(tw.current.amount / 2), Yw.current.style.transform = kH(Yw.current), mw(!0), Nw()
                    }
                  }), 500)
                }
              }
              Aw(dw, ww)
            }
          else - 1 === ww && (0, Xw.s)(dw) && xw()
        }), [Ew, iw, Aw, jw, qw, vw, xw, Nw])),
        xd = RH((0, ow.useCallback)((ww => ww => {
          if (gw(ww.pointerId)) return;
          const dw = (0, Xw.u)(ww);
          if (wd(ww), Bw()) return;
          const xw = dw && hw(ww.pointerId);
          if (dw && !xw && vw && tw.current && ww.timeStamp - rw.current > 150) {
            const dw = function(ww, dw, xw) {
              var sw;
              const Kw = ww.elementFromPoint(dw, xw);
              return null !== Kw && Kw.classList.contains(sH) ? null !== (sw = ww.elementsFromPoint(dw, xw).find((ww => !ww.classList.contains(sH)))) && void 0 !== sw ? sw : null : Kw
            }(document, ww.clientX, ww.clientY);
            if (null !== dw) {
              const xw = dw.getAttribute("data-inven-idx");
              null !== xw ? iw(ww, parseInt(xw)) : dw.classList.contains("InventoryBackgroundScreen") && iw(ww, -1)
            }
          }
          Ew(ww.pageX, ww.pageY)
        }), [Ew, iw, Bw, hw, vw]));
      (0, ow.useEffect)((() => {
        let ww;
        const xw = ["pointerup", "pointercancel"],
          sw = ww => {
            var dw;
            Rw.current.has(ww.pointerId) ? setTimeout((() => {
              Rw.current.delete(ww.pointerId)
            }), 0) : ww.pointerId === (null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.id) && setTimeout((() => {
              var dw;
              (null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.id) === ww.pointerId && Bw()
            }), 0)
          };
        if (dw) {
          for (const ww of xw) document.addEventListener(ww, sw, !0);
          if (!Gw.current.isTouch) {
            const ww = ew.current;
            Ew(ww.x, ww.y)
          }
          ww = ww => {
            var dw;
            ww.preventDefault(), gw(ww.pointerId) || (wd(ww), Ew(ww.pageX, ww.pageY), kw.current && ww.pointerId === (null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.id) && (ww => {
              if (!tw.current) return kw.current = null, void Nw();
              const {
                initTouchX: dw,
                maxAmount: xw
              } = kw.current, sw = (ww.pageX - dw) * kw.current.maxAmount / 160, Kw = Math.ceil(xw / 2) + Math.ceil(sw);
              tw.current.amount = Math.min(xw, Math.max(1, Kw)), Nw()
            })(ww))
          }, document.addEventListener("pointermove", ww, !0)
        }
        return () => {
          document.removeEventListener("pointermove", ww, !0);
          for (const ww of xw) document.removeEventListener(ww, sw, !0)
        }
      }));
      const sd = (0, ow.useCallback)((() => {
          const ww = tw.current;
          if (ww) {
            const dw = wb(ww, (0, Xw.l)(ob(), ww.idx), Mw.current);
            null === dw ? Pw() : ww.amount = dw
          }
        }), [Pw]),
        Kd = (0, ow.useCallback)((() => {
          const ww = tw.current;
          if (ww) {
            const dw = (0, Xw.l)(ob(), ww.idx);
            QH(ww, dw) && (ww.attributes = dw.attributes)
          }
        }), []);
      return {
        draggedDomRef: Yw,
        draggedInfoRef: tw,
        specialItemRef: Mw,
        hoverInfoDomRef: nw,
        longHoldSplitInfoRef: kw,
        currHoveredIdx: Ww,
        currHoveredDisplayInfo: Cw,
        displayDraggedItemName: bw,
        forceRerenderIfVisible: Nw,
        removeDraggedInfoRef: Pw,
        checkDraggedItemConsistencyWithInven: sd,
        refreshDraggedAttributes: Kd,
        swapSlots: Tw,
        getPointerDownForIdx: dd,
        getPointerUpForIdx: xd,
        getSetHovering: Jw,
        setCurrHoveredDisplayInfo: Hw,
        moveFollowerTo: Ew
      }
    }
    class Sb {
      constructor(ww) {
        this.snapshot = [], this.newSlots = new Set, this.update(ww, !1)
      }
      update(ww, dw) {
        const xw = ww.map((ww => {
          var dw;
          return ww ? {
            name: ww.name,
            amount: null !== (dw = ww.amount) && void 0 !== dw ? dw : 1
          } : null
        }));
        xw.forEach(((ww, xw) => {
          const sw = this.snapshot[xw],
            Kw = (null === ww || void 0 === ww ? void 0 : ww.name) !== (null === sw || void 0 === sw ? void 0 : sw.name);
          (!ww || Kw || ww.amount < sw.amount) && this.newSlots.delete(xw), dw && ww && (Kw || ww.amount > sw.amount) && this.newSlots.add(xw)
        })), this.snapshot = xw
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(ww) {
        return this.newSlots.has(ww)
      }
    }
    const Cb = (ww, dw, xw) => ({
        button: dw,
        shiftKey: xw,
        pageX: ww.clientX,
        pageY: ww.clientY,
        clientX: ww.clientX,
        clientY: ww.clientY,
        pointerType: "mouse"
      }),
      Hb = ww => {
        const dw = (0, ow.useRef)(ww);
        dw.current = ww, (0, ow.useEffect)((() => {
          if (!ww.show) return;
          const xw = (ww, xw, sw, Kw) => {
              const {
                getPointerDownForIdx: ow,
                getPointerUpForIdx: vw
              } = dw.current;
              ow(ww)(Cb(xw, sw, Kw)), vw(ww)(Cb(xw, sw, Kw))
            },
            sw = {
              primary: (ww, dw) => {
                xw(ww, dw, 0, !1)
              },
              secondary: (ww, dw) => {
                xw(ww, dw, 2, !1)
              },
              quickMove: (ww, dw) => {
                xw(ww, dw, 0, !0)
              },
              dropHeld: (ww, xw) => {
                dw.current.getPointerDownForIdx(-1)(Cb(xw, ww ? 0 : 2, !1))
              },
              dropSlot: (ww, xw) => {
                dw.current.dropFromIdx(ww, xw)
              },
              swapWithHotbar: (ww, xw) => {
                dw.current.swapWithHotbar(ww, xw)
              },
              cancel: () => {
                dw.current.removeDraggedInfoRef()
              },
              isHolding: () => !!dw.current.draggedInfoRef.current,
              hasItemAt: ww => {
                const {
                  draggedInfoRef: xw,
                  specialItemRef: sw
                } = dw.current;
                if (ww === Zw) return !!sw.current;
                const Kw = (0, Xw.l)(Dw.gameBridge.latest("inventory"), ww);
                return !!Kw && ((ww, dw, xw) => gw(dw, xw.map((dw => Lw(dw, ww)))))(ww, (0, Xw.c)(Kw), [xw.current, sw.current]).shown
              },
              hover: (ww, xw) => {
                const {
                  moveFollowerTo: sw,
                  getSetHovering: Kw
                } = dw.current;
                sw(xw.clientX, xw.clientY), Kw(null !== ww && void 0 !== ww ? ww : void 0)(null !== ww, void 0, {
                  pageX: xw.clientX,
                  pageY: xw.clientY
                })
              },
              moveTo: ww => {
                dw.current.moveFollowerTo(ww.clientX, ww.clientY)
              },
              close: () => {
                dw.current.close()
              }
            };
          return (0, KC.k)(sw)
        }), [ww.show])
      };

    function bb(ww, dw) {
      return !!ww.chest && !!(0, Xw.l)(ww, dw) && FH(ww, dw)
    }

    function mb(ww, dw, xw) {
      const sw = ww.chest,
        Kw = (0, Xw.l)(ww, dw);
      if (!sw || !Kw || !bb(ww, dw)) return null;
      if (xw) {
        const [xw, sw] = (0, Xw.z)(ww, dw);
        return {
          kind: "push",
          slot: dw,
          start: xw,
          end: sw,
          amount: null === Kw.amount ? null : 1
        }
      }
      if (null === Kw.amount || Kw.amount >= nC.f.maxItemStackSize || (0, MH.e)(sw.type)) return null;
      const ow = ww.player.length,
        vw = dw < ow ? (Ow = ow, (nH(Ww = sw.numSlots) ? VH(Ww) : Array.from({
          length: Ww
        }, ((ww, dw) => dw))).reverse().map((ww => Ow + ww))) : function(ww) {
          const dw = ww - EH.d.length,
            xw = [];
          for (let sw = 9; sw >= 0; sw--) xw.push(sw);
          for (let sw = 10; sw < dw; sw++) xw.push(sw);
          return xw
        }(ow);
      var Ow, Ww;
      const Sw = vw.find((dw => {
        const xw = (0, Xw.l)(ww, dw);
        return null !== xw && null !== xw.amount && xw.amount > 0 && jH(xw, Kw)
      }));
      return void 0 === Sw ? null : {
        kind: "pull",
        from: Sw,
        to: dw
      }
    }
    class Db {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(ww, dw, xw, sw) {
        if (0 === ww) return 0;
        const Kw = ww > 0 ? 1 : -1;
        let ow = null;
        const vw = Math.abs(ww) >= 1;
        return 1 === dw && vw ? (this.notchLines = Math.min(this.notchLines, Math.abs(ww)), ow = Math.abs(ww) / this.notchLines) : 0 !== dw && 1 !== dw && vw ? ow = Math.abs(ww) : 0 === dw && xw && xw % 120 === 0 && xw !== -3 * ww && (ow = Math.abs(xw) / 120), null !== ow ? Kw * Math.min(10, Math.max(1, Math.round(ow))) : sw - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = sw, Kw)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Yb(ww) {
      return "push" === ww.kind ? null !== Dw.gameBridge.send("quickMoveInventoryItem", {
        slot: ww.slot,
        start: ww.start,
        end: ww.end,
        amount: ww.amount
      }) : Dw.gameBridge.send("moveInventoryItem", {
        from: ww.from,
        to: ww.to,
        amount: 1
      })
    }

    function tb(ww) {
      let {
        show: dw,
        itemsMoveable: xw,
        draggedInfoRef: sw,
        specialItemRef: Kw
      } = ww;
      const vw = (0, ow.useRef)(null);
      (0, ow.useEffect)((() => {
        if (!dw || !xw) return;
        vw.current ??= new Db;
        const ww = vw.current,
          ow = dw => {
            if (dw.shiftKey || dw.ctrlKey || dw.altKey || dw.metaKey || (0, hC.s)(dw)) return;
            const xw = function(ww) {
              const dw = ww instanceof Element ? ww.closest("[data-inven-idx]") : null;
              return dw ? Number(dw.getAttribute("data-inven-idx")) : null
            }(dw.target);
            if (null === xw || !bb(Dw.gameBridge.latest("inventory"), xw) || sw.current || Kw.current) return void ww.reset();
            const ow = dw.deltaMode;
            if (0 === dw.deltaY) return;
            dw.preventDefault();
            const vw = dw.wheelDeltaY,
              Ow = ww.take(dw.deltaY, ow, vw, dw.timeStamp);
            for (let ww = 0; ww < Math.abs(Ow); ww++) {
              const ww = mb(Dw.gameBridge.latest("inventory"), xw, Ow > 0);
              if (!ww || !Yb(ww)) break
            }
          };
        return window.addEventListener("wheel", ow, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", ow, {
            capture: !0
          })
        }
      }), [dw, xw, sw, Kw])
    }
    var cb = xw(39958),
      Mb = xw(5363),
      nb = xw(39971),
      Vb = xw(42121),
      Ib = xw(986),
      Nb = xw(7057),
      Pb = xw(39951);
    new URLSearchParams(window.location.search);
    const yb = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Eb = xw(42985);
    var fb = xw(1696),
      Jb = xw(42291);
    let pb = 0;

    function Tb(ww, dw) {
      (0, ow.useEffect)((() => ww ? function(ww) {
        const dw = performance.now(),
          xw = (0, Vb.h)();
        let sw = !1;
        const Kw = () => {
            var Kw;
            if (sw) return;
            sw = !0, document.removeEventListener("visibilitychange", ow);
            const vw = xw(),
              Ow = performance.now() - dw;
            if (Ow < 1e3 || pb >= 10) return;
            pb++;
            const Ww = Ow / 1e3;
            (0, fb.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Ww) / 10,
              draws: vw.draws,
              draws_per_s: Math.round(vw.draws / Ww * 10) / 10,
              draw_ms: 0 === vw.draws ? 0 : Math.round(vw.costMs / vw.draws * 100) / 100,
              draw_max_ms: Math.round(100 * vw.maxMs) / 100,
              main_ms_per_s: Math.round(vw.costMs / Ww * 10) / 10
            }, {
              mode: ww,
              backend: null !== (Kw = (0, Jb.P)()) && void 0 !== Kw ? Kw : "none",
              cost: "pass"
            })
          },
          ow = () => {
            "hidden" === document.visibilityState && Kw()
          };
        return document.addEventListener("visibilitychange", ow), Kw
      }(dw) : void 0), [ww, dw])
    }
    var Ub = xw(3796);
    const ib = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Yd.b}`,
      ab = ".EffectInfosWrapper, .ChatIcons",
      Ab = {
        height: 0,
        top: 0
      };

    function jb(ww) {
      let {
        show: dw
      } = ww;
      const xw = (0, ow.useRef)(null),
        {
          isTouchScreen: sw
        } = (0, Vw.o)(["isTouchScreen"]),
        {
          height: Kw,
          top: vw
        } = function(ww, dw, xw) {
          const [sw, Kw] = (0, ow.useState)(Ab), vw = (0, ow.useCallback)((ww => {
            (0, HW.flushSync)((() => {
              Kw((dw => dw.height === ww.height && dw.top === ww.top ? dw : ww))
            }))
          }), []);
          return (0, ow.useLayoutEffect)((() => {
            var sw;
            const Kw = null === (sw = ww.current) || void 0 === sw ? void 0 : sw.parentElement,
              ow = null === Kw || void 0 === Kw ? void 0 : Kw.querySelector(".InvenBody"),
              Ow = null === Kw || void 0 === Kw ? void 0 : Kw.closest(".EntireInventoryWrapper");
            if (!Kw || !(ow instanceof HTMLElement) || !(Ow instanceof HTMLElement)) return;
            const Ww = () => {
              if ("column" === getComputedStyle(ow).flexDirection) return void vw(Ab);
              const ww = Kw.getBoundingClientRect().left,
                dw = ow.getBoundingClientRect(),
                sw = Ow.getBoundingClientRect().left + (parseFloat(getComputedStyle(Ow).paddingLeft) || 0),
                Ww = xw ? function() {
                  const ww = document.querySelector(".InGameHeaderAndChat");
                  if (!(ww instanceof HTMLElement) || null === ww.querySelector(".Chat")) return null;
                  const dw = ww.getBoundingClientRect();
                  if (0 === dw.width) return null;
                  const xw = parseFloat(getComputedStyle(ww).maxHeight),
                    sw = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    Kw = Number.isFinite(xw) ? xw : Math.min(22 * sw, .4 * window.innerHeight);
                  return {
                    floor: dw.top + Kw,
                    right: dw.right
                  }
                }() : null,
                Sw = Kw.getBoundingClientRect().top,
                Cw = xw => {
                  const sw = ww - Pb.j - xw * Nb.b,
                    Kw = null !== Ww && Ww.right > sw ? Ww.floor : -1 / 0,
                    ow = Math.ceil(Math.max(dw.top + (dw.height - xw * (1 - Pb.f)) / 2, Kw) - Sw);
                  return {
                    top: ow,
                    height: Math.min(xw, Math.floor((dw.bottom - Sw - ow) / (1 - Pb.f)))
                  }
                },
                Hw = (0, Pb.t)(ww - sw, dw.height);
              if (0 === Hw) return void vw(Ab);
              const bw = dw.top + (dw.height - Hw * (1 - Pb.f)) / 2,
                mw = null !== Ww && Ww.floor > bw ? dw.bottom : bw + Hw * (1 - Pb.f);
              let Dw = sw;
              for (const xw of document.querySelectorAll(ib)) {
                const dw = xw.getBoundingClientRect();
                dw.width > 0 && dw.height > 0 && dw.left < ww && dw.top < mw && dw.bottom > bw && "visible" === getComputedStyle(xw).visibility && (Dw = Math.max(Dw, dw.right))
              }
              const Yw = (0, Pb.t)(ww - Dw, dw.height);
              let tw = Cw(Yw);
              if (null !== Ww) {
                const dw = Cw(Math.min(Yw, Math.floor((ww - Pb.j - Ww.right) / Nb.b)));
                tw = dw.height >= tw.height ? dw : tw
              }
              vw(tw.height < Pb.l ? Ab : tw)
            };
            let Sw = null;
            const Cw = () => {
                Sw ??= (0, Ib.e)((() => {
                  Sw = null, Ww()
                }), {
                  timeoutMs: 1e3
                })
              },
              Hw = dw ? Ww : Cw,
              bw = new ResizeObserver(Hw);
            bw.observe(Kw), bw.observe(ow), bw.observe(Ow);
            for (const ww of document.querySelectorAll(ab)) bw.observe(ww);
            const mw = document.querySelector(".TopLeftElements");
            dw && xw && null !== mw && bw.observe(mw);
            const Dw = new MutationObserver(Hw),
              Yw = document.querySelector(".InGameUi");
            return null !== Yw && Dw.observe(Yw, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var ww;
              bw.disconnect(), Dw.disconnect(), null === (ww = Sw) || void 0 === ww || ww()
            }
          }), [ww, dw, xw, vw]), sw
        }(xw, dw, !sw),
        Ww = Kw > 0,
        Sw = dw && Ww,
        [Cw, bw] = (0, ow.useState)((() => (0, Pb.p)(hb(Dw.gameBridge.latest("inventory").player)))),
        {
          rig: mw,
          warmed: Yw,
          wornNow: Mw
        } = function(ww, dw, xw, sw) {
          var Kw;
          const vw = (0, ow.useRef)(null),
            [Ow, Ww] = (0, ow.useState)(!1),
            [Sw, Cw] = (0, ow.useState)(!1),
            Hw = (0, tw.j)(),
            {
              userContext: bw
            } = (0, BK.b)(),
            mw = (0, Fw.j)("players", (ww => {
              var dw, xw;
              const sw = null === ww.localId ? null : null !== (dw = null === (xw = ww.byId[ww.localId]) || void 0 === xw ? void 0 : xw.cosmetics) && void 0 !== dw ? dw : null;
              return null === sw ? null : JSON.stringify(sw)
            })),
            Yw = (0, ow.useMemo)((() => ({
              ...null === mw ? bw.getPlayerCosmetics() : JSON.parse(mw),
              ...yb.wear
            })), [mw, bw]),
            Mw = (0, ow.useRef)(Yw),
            nw = (0, ow.useRef)(new Map),
            Vw = (0, ow.useCallback)((() => {
              const ww = vw.current;
              if (null !== ww)
                for (const xw of LS.y) {
                  var dw;
                  const sw = null !== (dw = Mw.current[xw]) && void 0 !== dw ? dw : (0, Mb.d)(xw);
                  nw.current.get(xw) !== sw && (nw.current.set(xw, sw), ww.setCosmetic(xw, sw))
                }
            }), []);
          (0, ow.useEffect)((() => {
            if (!Sw && xw) {
              if (!dw) return Hw.whenShown((() => function(ww) {
                let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eb.c,
                  sw = 0,
                  Kw = 0;
                const ow = () => {
                  const vw = xw();
                  null !== vw ? (Kw ||= performance.now() + 9e4, sw = vw ? sw + 1 : 0, sw >= 4 || performance.now() >= Kw ? ww() : dw = setTimeout(ow, 500)) : 0 === Kw && ww()
                };
                return dw = setTimeout(ow, 6e3), () => {
                  clearTimeout(dw)
                }
              }((() => {
                Cw(!0)
              }))));
              Cw(!0)
            }
          }), [Sw, xw, dw, Hw]), (0, ow.useEffect)((() => {
            const dw = ww.current;
            if (!Sw || null === dw) return;
            const xw = nb.l.openCharacter(dw, "player");
            vw.current = xw, xw.setStill(!0), nw.current.clear(), Vw(), xw.setArmour(hb(Dw.gameBridge.latest("inventory").player));
            const sw = (0, Vb.n)();
            let Kw = !1;
            const ow = xw.ready.then((() => {
              if (!Kw) return Promise.all(LS.y.map((ww => xw.untilDrawn(ww))))
            })).then((() => {
              var ww;
              return Kw || null === (ww = xw.untilShown) || void 0 === ww ? void 0 : ww.call(xw)
            }));
            let Ow;
            const Cw = new Promise((ww => {
              Ow = setTimeout(ww, 1e4)
            }));
            return Promise.race([ow, Cw]).catch((ww => {
              console.warn("[inventory-character] the character couldn't draw", ww)
            })).finally((() => {
              sw(), Kw || Ww(!0)
            })), () => {
              Kw = !0, clearTimeout(Ow), sw(), vw.current = null, xw.close()
            }
          }), [Sw, ww, Vw]), (0, ow.useEffect)((() => {
            Mw.current = Yw;
            const ww = vw.current;
            if (null === ww) return;
            if (Vw(), !dw) return void ww.setParked(Ow);
            let xw = requestAnimationFrame((() => {
              xw = requestAnimationFrame((() => {
                ww.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(xw)
            }
          }), [dw, Ow, Yw, Vw]);
          const Iw = null !== (Kw = yb.fps) && void 0 !== Kw ? Kw : Pb.d,
            Nw = "still" === Iw ? null : Iw,
            Pw = (0, Pb.v)(sw, (0, Pb.z)(Yw), null === Nw),
            yw = "still" !== Pw;
          return (0, ow.useEffect)((() => {
            const ww = vw.current;
            if (!Sw || null === ww || !yw || null === Nw) return;
            ww.setStill(!1);
            const xw = dw && Nw > 0 ? (0, Vb.n)(Nw, {
              costAware: yb.costAware
            }) : void 0;
            return () => {
              null === xw || void 0 === xw || xw(), ww.setStill(!0)
            }
          }), [Sw, dw, yw, Nw]), Tb(Sw && dw, Pw), (0, ow.useEffect)((() => {
            const dw = ww.current;
            if (!Sw || null === dw) return;
            const xw = new ResizeObserver((ww => {
              let [dw] = ww;
              const {
                width: xw,
                height: sw
              } = dw.contentRect;
              var Kw;
              xw > 0 && sw > 0 && (null === (Kw = vw.current) || void 0 === Kw || Kw.resize(xw, sw))
            }));
            return xw.observe(dw), () => {
              xw.disconnect()
            }
          }), [Sw, ww]), {
            rig: vw,
            warmed: Ow,
            wornNow: Yw
          }
        }(xw, Sw, Ww, Cw),
        nw = Sw && !Yw;
      (0, Fw.e)("inventory", (ww => {
        var dw;
        let {
          player: xw
        } = ww;
        const sw = hb(xw);
        null === (dw = mw.current) || void 0 === dw || dw.setArmour(sw), bw((0, Pb.p)(sw))
      }));
      const Iw = Math.round(Kw * Nb.b);
      return (0, Hw.jsx)("div", {
        ref: xw,
        className: Ow()("InventoryCharacter", {
          InventoryCharacterHidden: !Sw,
          InventoryCharacterLoading: nw
        }),
        style: {
          height: Kw,
          width: Iw,
          right: `calc(100% + ${Pb.j}px)`,
          top: vw
        },
        "aria-hidden": !0,
        children: nw && (0, Hw.jsx)(Ub.h, {
          outfit: Mw
        })
      })
    }

    function hb(ww) {
      var dw;
      return null !== (dw = function(ww) {
        const dw = yb.armour;
        return null === dw ? null : Uint32Array.from(EH.d, (xw => {
          const sw = ww(`${dw.material} ${xw}`);
          return void 0 === sw ? 0 : sw | dw.tier << 16
        }))
      }(Iv.d)) && void 0 !== dw ? dw : (0, Pb.r)(ww, Iv.d)
    }
    const qb = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      ub = qb || "beside" === bW.c.inventory_character_v1;
    const rb = (0, ow.memo)((function(ww) {
      var dw;
      let {
        show: xw,
        onOpen: sw,
        onClose: Kw,
        variation: vw
      } = ww;
      const Ww = (0, ow.useRef)(null),
        Cw = (0, ow.useRef)(null),
        {
          adsDue: bw,
          showAds: mw
        } = function(ww) {
          const [dw, xw] = (0, ow.useState)(!0), [sw, Kw] = (0, ow.useState)(!1), vw = (0, ow.useRef)(null), Ow = (0, ow.useRef)(null), Ww = (0, Iw.l)("_shield"), Sw = (0, ow.useRef)(null), Cw = (0, Iw.l)("_health"), Hw = (0, ow.useRef)(null);

          function bw(ww) {
            const dw = Date.now() + ww;
            dw < Ow.current || (xw(!1), clearTimeout(vw.current), Ow.current = dw, vw.current = setTimeout((() => {
              xw(!0)
            }), ww))
          }
          return (0, ow.useEffect)((() => {
            bw(CC);
            const ww = WC.c.subscribe("requestingPlayVideoAd", (() => {
              bw(CC)
            }));
            return () => {
              clearTimeout(vw.current), WC.c.unsubscribe(ww)
            }
          }), []), (0, ow.useEffect)((() => {
            (Sw.current > Ww || Hw.current > Cw) && bw(6e4), Sw.current = Ww, Hw.current = Cw
          }), [Ww, Cw]), (0, ow.useEffect)((() => {
            let dw = null;
            return ww ? dw = setTimeout((() => {
              Kw(!0)
            }), 250) : Kw(!1), () => {
              clearTimeout(dw)
            }
          }), [ww]), {
            adsDue: dw,
            showAds: dw && sw
          }
        }(xw),
        {
          hideAds: Yw
        } = (0, Vw.o)(["hideAds"]),
        {
          onFit: Mw,
          onFilled: nw,
          waitsForCards: Nw
        } = function(ww, dw) {
          const [xw, sw] = (0, ow.useState)(null), [Kw, vw] = (0, ow.useState)(!1), [Ow, Ww] = (0, ow.useState)(YC), [Sw, Cw] = (0, ow.useState)("none"), Hw = (0, DC.m)(), bw = (0, mC.b)("top"), mw = null === xw ? 1 / 0 : (window.innerWidth - xw.width) / 2 - bw.width / 2 * (0, pw.getRemInPx)(), Dw = Hw > mw, Yw = mw < 38 * (0, pw.getRemInPx)(), tw = Dw && "under" !== Sw, Mw = dw && !tw && null !== xw;
          (0, ow.useLayoutEffect)((() => {
            if (!Mw) return;
            const ww = () => {
              YC = Kw, Ww(Kw)
            };
            if (Kw) return void ww();
            const dw = setTimeout(ww, HC.c);
            return () => {
              clearTimeout(dw)
            }
          }), [Mw, Kw]);
          const nw = ww && Ow && null !== xw;
          (0, ow.useLayoutEffect)((() => {
            0 === Hw ? Cw(nw ? Yw ? "under" : "beside" : "none") : nw && !Dw && Cw((ww => "none" === ww ? "beside" : ww))
          }), [Hw, Dw, Yw, nw]);
          const Vw = "none" !== Sw;
          (0, ow.useLayoutEffect)((() => ((0, DC.c)(Vw), () => {
            (0, DC.c)(!1)
          })), [Vw]);
          const Iw = (0, bC.usePurchasesAllowed)(),
            Nw = null !== xw && Vw ? `calc(${xw.height}px + ${bw.height+(Iw?1.6:0)}rem)` : null;
          return (0, ix.c)("InventoryAdUnderToasts", null !== Nw && "under" === Sw), (0, ow.useLayoutEffect)((() => {
            if (null === Nw) return;
            const ww = document.documentElement.style;
            return ww.setProperty("--inventory-ad-height", Nw), () => {
              ww.removeProperty("--inventory-ad-height")
            }
          }), [Nw]), {
            onFit: sw,
            onFilled: vw,
            waitsForCards: tw
          }
        }(xw && bw && !Yw, xw && mw && !Yw);
      (0, Sw.j)(sC.b, null);
      const Pw = (0, sC.k)(),
        yw = Pw.some((ww => ww.panel)),
        {
          userContext: Ew
        } = (0, BK.b)(),
        fw = (0, Fw.j)("inventory", (ww => {
          const dw = ww.chest;
          return null !== dw && (nH(dw.numSlots) || PH(dw, Ew.whamm))
        })),
        Jw = (0, cb.c)(xw),
        Tw = (0, vC.e)(xw && Jw),
        Uw = (0, cb.c)(xw);
      (0, ow.useEffect)((() => {
        xw && (qb || (0, bW.k)("inventory_character_v1"))
      }), [xw]);
      const [iw, aw] = (0, ow.useState)([]), Aw = (0, ow.useCallback)((ww => {
        aw((dw => dw.filter((dw => dw.id !== ww))))
      }), []), jw = (0, ow.useRef)(null), hw = (0, ow.useRef)(0), qw = (0, ow.useCallback)((() => {
        jw.current && (hw.current = jw.current.scrollTop), Kw()
      }), [Kw]), uw = (0, Rw.j)(), rw = (0, Iw.l)("inventoryItemsMoveable") && !uw, lw = (0, Iw.l)("canCraft"), {
        clientEscMenuOptions: kw
      } = (0, Vw.o)(["clientEscMenuOptions"]), Qw = (0, ow.useRef)(null);
      Qw.current || (Qw.current = new Sb(Dw.gameBridge.latest("inventory").player));
      const ew = Qw.current,
        {
          draggedDomRef: Gw,
          draggedInfoRef: Bw,
          specialItemRef: Lw,
          hoverInfoDomRef: gw,
          longHoldSplitInfoRef: wd,
          currHoveredIdx: dd,
          currHoveredDisplayInfo: xd,
          displayDraggedItemName: sd,
          forceRerenderIfVisible: Kd,
          removeDraggedInfoRef: od,
          checkDraggedItemConsistencyWithInven: vd,
          refreshDraggedAttributes: Wd,
          swapSlots: Cd,
          getPointerDownForIdx: Hd,
          getPointerUpForIdx: bd,
          getSetHovering: md,
          setCurrHoveredDisplayInfo: Dd,
          moveFollowerTo: Yd
        } = Wb({
          show: xw,
          close: qw,
          canCraft: lw,
          variation: vw,
          inventoryItemsMoveable: rw,
          setCraftFlyAnims: aw
        });
      (0, ow.useEffect)((() => {
        const ww = !xw && null !== Dw.gameBridge.latest("inventory").chest;
        if (ww && Dw.gameBridge.send("closeChest", null), xw || (ew.clearMarks(), md(null)(!1)), ww) {
          OC.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [xw]), (0, Fw.e)("chestToggled", (ww => {
        if (ww ? sw() : xw && qw(), ww) {
          OC.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const td = (0, tw.j)(),
        cd = (0, ow.useRef)(!1);
      (0, Fw.e)("inventory", (ww => {
        let {
          player: dw
        } = ww;
        const sw = (0, Rw.b)();
        var Kw, ow, vw;
        (sw && !cd.current && ew.clearMarks(), ew.update(dw, !xw && td.shown && !sw && !cd.current), cd.current = sw, Lw.current) && (Lw.current = (ow = Lw.current, vw = null !== (Kw = dw[Lw.current.idx]) && void 0 !== Kw ? Kw : null, QH(ow, vw) ? (ow.attributes = vw.attributes, null !== vw.amount && ow.amount > vw.amount && (ow.amount = vw.amount), ow) : null));
        Wd(), null !== dd && md(dd)(!0), Kd()
      })), (0, ow.useEffect)((() => (Dw.gameBridge.send("setInventoryOpen", xw), () => {
        Dw.gameBridge.send("setInventoryOpen", !1)
      })), [xw]);
      const Md = (ww, dw) => {
        if (uw) return;
        if (ww === Zw) return void(ww => {
          const dw = Lw.current;
          if (!dw || null === (0, Xw.l)(Dw.gameBridge.latest("inventory"), dw.idx)) return;
          const xw = ww ? Math.max(dw.amount, 1) : 1,
            sw = dw.amount - xw;
          if (!Dw.gameBridge.send("removeInventoryItem", {
              slot: dw.idx,
              amount: xw,
              drop: !0
            })) return;
          const Kw = Lw.current;
          Kw && (Kw.amount = Math.min(Kw.amount, sw), Kw.amount <= 0 && (Lw.current = null)), Kd()
        })(dw);
        const xw = Dw.gameBridge.latest("inventory");
        if (null !== ww && !rw && (0, Xw.n)(xw, ww)) return;
        const sw = null === ww ? null : (0, Xw.l)(xw, ww);
        if (null !== sw) {
          var Kw, ow, vw;
          const xw = dw && null !== (Kw = sw.amount) && void 0 !== Kw ? Kw : 1;
          Dw.gameBridge.send("removeInventoryItem", {
            slot: ww,
            amount: xw,
            drop: !0
          }), ww === (null === (ow = Bw.current) || void 0 === ow ? void 0 : ow.idx) && (Bw.current.amount -= xw, Bw.current.amount <= 0 && od(), Kd()), ww === (null === (vw = Lw.current) || void 0 === vw ? void 0 : vw.idx) && (Lw.current = null, Kd())
        }
      };
      (0, Fw.e)("inventoryDropRequested", (ww => {
        xw && dd !== Zw && Md(dd, ww)
      }));
      const nd = (ww, dw) => {
        if (!rw) return;
        let xw = dw;
        if (dw === Zw) {
          if (!Lw.current) return;
          xw = Lw.current.idx
        }
        const sw = Cd(ww, xw);
        if (sw && Bw.current && (Bw.current.idx === xw ? Bw.current.idx = ww : Bw.current.idx === ww && (Bw.current.idx = xw)), sw && dw === Zw) {
          const ww = (0, Xw.l)(Dw.gameBridge.latest("inventory"), xw);
          Lw.current = ww ? {
            idx: xw,
            name: ww.name,
            attributes: ww.attributes,
            amount: (0, Xw.c)(ww)
          } : null
        }
        Kd()
      };
      (0, Fw.e)("numberKeyPressed", (ww => {
        null !== dd && xw && nd(ww - 1, dd)
      })), (0, ow.useEffect)((() => {
        xw || (Lw.current = null, od(), Dd(null))
      }), [xw, od, Dd, Lw]), (0, ow.useEffect)((() => {
        uw && (Lw.current = null, od())
      }), [uw, od, Lw]);
      const Vd = Lw.current;
      (0, ow.useEffect)((() => {
        dd === Zw && md(Zw)(!0)
      }), [Vd, dd, md]);
      const Id = () => {
        vd(), Wd(), Kd()
      };
      (0, Fw.e)("chestRefreshed", Id), (0, Fw.e)("inventorySynced", Id);
      const [Nd, Pd] = (0, ow.useState)(new Map), yd = null !== (dw = Nd.get(vw)) && void 0 !== dw ? dw : null, Ed = (ww, dw) => {
        Pd((xw => {
          const sw = xw.get(ww);
          return sw && sw.name === dw.name && sw.oS === dw.oS ? xw : new Map(xw).set(ww, dw)
        }))
      };
      (0, Sw.h)("craftingRecipesEdited", (() => {
        Kd()
      })), (0, Sw.h)(kC.e, (ww => {
        let {
          variation: dw,
          itemName: xw
        } = ww;
        Ed(dw, {
          name: xw,
          oS: 0
        })
      }));
      const [fd, Jd] = (0, ow.useState)(null), [pd, Td] = (0, ow.useState)(null);
      (0, Fw.e)("enchantingTableOpened", (ww => {
        let {
          position: dw,
          blockName: xw
        } = ww;
        Jd(dw), Td(xw)
      }));
      const [Ud, Ad] = (0, ow.useState)(""), [jd, hd] = (0, ow.useState)(null);
      (0, ow.useEffect)((() => {
        xw && jw.current && (jw.current.scrollTop = hw.current)
      }), [xw]);
      return tb({
        show: xw,
        itemsMoveable: rw,
        draggedInfoRef: Bw,
        specialItemRef: Lw
      }), Hb({
        show: xw,
        close: qw,
        draggedInfoRef: Bw,
        specialItemRef: Lw,
        getPointerDownForIdx: Hd,
        getPointerUpForIdx: bd,
        getSetHovering: md,
        moveFollowerTo: Yd,
        removeDraggedInfoRef: od,
        dropFromIdx: Md,
        swapWithHotbar: nd
      }), (0, ow.useEffect)((() => {
        rd({
          draggedInfo: Bw.current,
          specialItemInfo: Lw.current,
          setHovered: md,
          pointerDown: Hd,
          pointerUp: bd,
          variation: lw ? vw : void 0,
          craftFlyAnims: iw
        })
      })), (0, ow.useEffect)((() => ld), []), (0, Hw.jsxs)(hK.d, {
        show: xw,
        style: {
          touchAction: xw ? "none" : void 0
        },
        children: [Bw.current && (0, Hw.jsx)(tC, {
          draggedInfo: Bw.current,
          toAddRef: Gw
        }), Bw.current && sd && (0, Hw.jsx)(cC, {
          className: "DraggedInvenItemName",
          displayInfo: Ob(Bw.current),
          domRef: null
        }), !Bw.current && xd && (0, Hw.jsx)(cC, {
          displayInfo: xd,
          domRef: gw
        }), wd.current && Bw.current && (0, Hw.jsx)(MC, {
          info: wd.current,
          draggedInfo: Bw.current
        }), iw.map((ww => (0, Hw.jsx)(Sd, {
          anim: ww,
          onComplete: Aw
        }, ww.id))), (0, Hw.jsx)(TK.d, {
          show: xw,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: qw,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Hd(-1),
          pointerUp: bd(-1),
          doGameplayStartStopOnShow: !0
        }), Jw && (0, Hw.jsxs)("div", {
          ref: Tw,
          className: "EntireInventoryWrapper",
          children: [(0, Hw.jsx)("div", {
            ref: Ww,
            className: "InventoryAdOuter",
            children: (0, vo.l)() && (0, Hw.jsx)(aK.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Ww
              },
              verticalAlign: "start",
              showing: xw && mw && !Nw,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: Mw,
              onFilled: nw
            })
          }), (0, Hw.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Hw.jsxs)("div", {
              className: Ow()("Inventory", {
                WithGameButtons: Pw.length > 0,
                WithPanelButtons: yw,
                WideChestOpen: fw
              }),
              children: [(0, Hw.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Hw.jsx)(oC, {
                show: xw,
                buttons: Pw
              }), (0, Hw.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Hw.jsx)(yH, {
                  variation: vw,
                  canCraft: lw,
                  show: xw,
                  creativeMounted: Uw,
                  specialItemRef: Lw,
                  draggedInfo: Bw.current,
                  getSetHovering: md,
                  getPointerDownForIdx: Hd,
                  getPointerUpForIdx: bd,
                  enchantingTablePosition: fd,
                  enchantingTableBlockName: pd,
                  selectedCraftable: yd,
                  dispatchSelectedCraftable: ww => {
                    Ed(vw, ww)
                  },
                  creativeScrollDiv: jw,
                  creativeSearchVal: Ud,
                  setCreativeSearchVal: Ad,
                  creativeCategory: jd,
                  setCreativeCategory: hd,
                  onCraft: function(ww, dw) {
                    let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (vd(), (ww || xw.length > 0) && aw((dw => {
                        const sw = [...dw],
                          Kw = dw.filter((ww => "ingredient" === ww.kind)).length;
                        for (const ww of xw.slice(0, Math.max(0, 24 - Kw))) sw.push({
                          id: Od(),
                          ...ww,
                          to: ww.to
                        });
                        return ww && sw.push({
                          id: Od(),
                          ...ww,
                          to: (0, Xw.d)(ww.ZW)
                        }), sw
                      })), null !== dw && rw) {
                      var sw;
                      const ww = Dw.gameBridge.latest("inventory");
                      (0, zw.tb)(null === (sw = (0, Xw.l)(ww, dw)) || void 0 === sw ? void 0 : sw.name) ? Hd(dw)({
                        button: 0,
                        shiftKey: !0
                      }): Cd(dw, ww.selectedSlot)
                    }
                  }
                }), (0, Hw.jsx)(iH, {
                  draggedInfo: Bw.current,
                  specialItemInfo: Lw.current,
                  craftFlyAnims: iw,
                  getSetHovering: md,
                  getPointerDownForIdx: Hd,
                  getPointerUpForIdx: bd,
                  variation: vw,
                  canCraft: lw,
                  isNewSlot: ww => kw.showNewItemIndicator && ew.isNew(ww)
                })]
              }), ub && (0, Hw.jsx)(jb, {
                show: xw && !uw
              })]
            }), (0, Hw.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Hw.jsx)("div", {
                ref: Cw,
                className: "InventoryAd",
                children: (0, Hw.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var lb = xw(2024);
    const kb = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        onOpen: xw,
        onClose: sw
      } = ww;
      const Kw = (0, ow.useRef)(0),
        vw = () => (0, lb.j)() && !(0, lb.t)() && Kw.current <= 2;
      dw = vw() && dw;
      const Ow = () => {
        Kw.current++, sw()
      };
      (0, Sw.h)("ctrlCrouchWithoutFullscreen", (() => {
        vw() && xw()
      })), (0, Sw.h)("displaymodeFullscreenChange", (ww => {
        dw && ww && Ow()
      }));
      const Ww = "crazygames" === QK.siteUsed;
      return (0, Hw.jsx)(TK.d, {
        close: Ow,
        escDoesExit: !0,
        show: dw,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Hw.jsxs)(iK.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Hw.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Ww && (0, Hw.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Hw.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Hw.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Ww && (0, Hw.jsx)(AK.m, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, lb.C)(), Ow()
              },
              children: (0, Hw.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Hw.jsx)(AK.P, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Ow()
              },
              children: (0, Hw.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Qb = xw(3878),
      Rb = xw(3907),
      zb = xw(3417),
      eb = xw(3957),
      Gb = xw(3859),
      Fb = xw(3866);

    function Zb(ww, dw) {
      return (0, eb.l)(!0, ww, dw) ? () => {
        !async function(ww) {
          await zb.c.refresh();
          const {
            data: dw,
            failed: xw
          } = zb.c.getState();
          if (null === dw || xw) return;
          const sw = zb.c.getExclusion(ww);
          if ("blocked" === sw) return;
          const Kw = null === sw;
          ks.NotificationProvider.showCustomPopup({
            body: dw => {
              const xw = xw => ({
                text: Gb.h[xw].text,
                onClick: () => {
                  dw(), (0, Fb.e)(xw, ww, null)
                }
              });
              return (0, Hw.jsx)(vW.j, {
                title: Kw ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: ww
                  }
                },
                secondary: Kw ? xw("ignore") : void 0,
                confirm: xw("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: dw
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(ww)
      } : null
    }
    xw(3887);
    const Xb = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        onOpen: xw,
        onClose: sw
      } = ww;
      const [Kw, vw] = (0, ow.useState)(""), [Ow, Ww] = (0, ow.useState)(""), [Cw, bw] = (0, ow.useState)(null), [mw, Yw] = (0, ow.useState)(null), tw = (0, Fw.k)("hiddenPlayerNames"), Mw = {
        kind: "worldCodeLine",
        onSubmit: (ww, dw) => {
          sw(), Dw.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: mw,
            policy: ww,
            details: dw
          })
        }
      }, nw = {
        kind: "player",
        shownPlayerName: (0, sS.g)(Kw, tw),
        onSubmit: (ww, dw) => {
          sw(), (0, Rb.e)({
            playerId: Ow,
            playerName: Kw,
            chatMsgId: mw,
            policyId: ww,
            details: dw,
            onAccepted: Zb(Kw, tw)
          })
        }
      };
      return (0, Sw.h)("OpenReportMenu", (ww => {
        let {
          playerEId: dw,
          playerName: sw,
          yO: Kw,
          serverChatMsgId: ow
        } = ww;
        Ww(dw), vw(sw), bw(Kw), Yw(ow), xw()
      })), (0, Hw.jsx)(TK.d, {
        show: dw,
        close: sw,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Hw.jsx)(iK.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: dw && (0, Hw.jsx)(Qb.c, {
            reported: null === Ow ? Mw : nw,
            chatMessage: Cw,
            inGame: !0,
            onCancel: sw
          })
        })
      })
    }));
    var Bb = xw(3965),
      Lb = xw(42558),
      gb = xw(6096),
      wm = xw(3881);
    const dm = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      xm = (0, ow.memo)((function(ww) {
        var dw, xw;
        let {
          show: sw,
          onOpen: Kw,
          onClose: vw
        } = ww;
        const {
          t: Ow
        } = (0, Pw.I)(), [Ww, Cw] = (0, ow.useState)(null), [bw, mw] = (0, ow.useState)(0), [Yw, tw] = (0, ow.useState)(null);
        (0, Sw.h)("OpenDiscordReportBox", (ww => {
          let {
            playerId: dw,
            policyId: xw
          } = ww;
          Dw.gameBridge.send("requestDiscordReportKey", dw), tw((0, Bb.d)(xw)), Cw(null), mw(0), Kw()
        })), (0, Sw.h)("setDiscordReportKey", Cw);
        const Mw = sw && null === Ww;
        (0, ow.useEffect)((() => {
          if (!Mw) return;
          const ww = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Cw({
              YK: null,
              tK: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(ww)
          }
        }), [Mw]);
        const nw = null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.YK) && void 0 !== dw ? dw : null,
          Vw = null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.tK) && void 0 !== xw ? xw : null;
        return (0, Hw.jsx)(TK.d, {
          show: sw,
          close: vw,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Hw.jsx)(iK.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Hw.jsxs)(vW.j, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === Vw ? "report:discordReportDescription" : void 0,
              confirm: null === Vw ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Lb.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === Vw ? "general:cancel" : "general:ok",
                onClick: vw
              },
              padStartsOn: "cancel",
              children: [null !== Vw && (0, Hw.jsx)(wm.b, {
                children: Ow(dm[Vw])
              }), null === Vw && (0, Hw.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Hw.jsx)(iK.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== nw && void 0 !== nw ? nw : Ow("report:loadingReportKey")
                }), (0, Hw.jsx)(AK.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, gb.g)(nw).then((() => {
                      mw(Date.now())
                    }), (ww => {
                      console.error("Failed to copy report key:", ww)
                    }))
                  },
                  disabled: Date.now() - bw < 1e3 || !nw,
                  children: Date.now() - bw < 1e3 ? Ow("general:copied") : Ow("general:copy")
                })]
              }), null === Vw && null !== Yw && (0, Hw.jsx)(wm.b, {
                children: Ow(Yw.translationKey, Yw.params)
              })]
            })
          })
        })
      })),
      sm = {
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
      Km = (0, ow.memo)((function(ww) {
        let {
          show: dw,
          onOpen: xw,
          onClose: sw
        } = ww;
        const [Kw, vw] = (0, ow.useState)(null), Ow = (0, ow.useRef)(0), Ww = (0, ow.useRef)(null), {
          t: Cw
        } = (0, Pw.I)();
        (0, Sw.h)("EditCustomLobbyBlock", (ww => {
          let {
            pos: dw
          } = ww;
          vw(dw), null !== dw && xw(), Ww.current.scrollTo(0, Ow.current)
        }));
        const bw = ww => {
          Dw.gameBridge.send("setCustomLobbyBlock", {
            pos: Kw,
            blockName: ww
          }), sw()
        };
        return (0, Hw.jsx)(TK.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: sw,
          escDoesExit: !0,
          show: dw,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Hw.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Ww,
            onScroll: () => {
              Ow.current = Ww.current.scrollTop
            },
            children: (0, Hw.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(sm).map((ww => {
                let [dw, xw] = ww;
                return (0, Hw.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Hw.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Cw(dw)
                  }), (0, Hw.jsx)(iK.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(xw).map((ww => {
                      let [dw, {
                        tooltip: xw,
                        blocks: sw
                      }] = ww;
                      return (0, Hw.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Hw.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Cw(dw), (0, Hw.jsx)(LW.e, {
                            hoverInfo: Cw(xw),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Hw.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: sw.map((ww => (0, Hw.jsx)(om, {
                            blockName: ww,
                            selectBlock: bw
                          }, ww)))
                        })]
                      }, dw)
                    }))
                  })]
                }, dw)
              }))
            })
          })
        })
      })),
      om = (0, ow.memo)((function(ww) {
        var dw;
        let {
          blockName: xw,
          selectBlock: sw
        } = ww;
        const Kw = (0, Iv.d)(xw),
          ow = null !== (dw = void 0 === Kw ? void 0 : (0, Nv.displayNameOf)(Kw)) && void 0 !== dw ? dw : xw,
          vw = void 0 === Kw ? void 0 : (0, Nv.descriptionOf)(Kw);
        return (0, Hw.jsx)(LW.g, {
          tooltipInner: (0, Hw.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Hw.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Hw.jsx)(Cw.c, {
                text: ow
              })
            }), vw && (0, Hw.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Hw.jsx)(Cw.c, {
                text: vw
              })
            })]
          }),
          children: (0, Hw.jsx)(iK.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => sw(xw),
            children: (0, Hw.jsx)(Aw.e, {
              itemName: xw,
              amount: 1
            })
          })
        }, xw)
      }));
    var Om = xw(4758);

    function Wm() {
      const ww = (0, Fw.k)("itemInfo");
      return (0, ow.useMemo)((() => function(ww) {
        return {
          getDefaultItemStat(dw, xw) {
            var sw;
            const Kw = ww[dw];
            return "description" === xw ? null === Kw || void 0 === Kw ? void 0 : Kw.description : null !== (sw = null === Kw || void 0 === Kw ? void 0 : Kw.displayName) && void 0 !== sw ? sw : dw
          }
        }
      }(ww)), [ww])
    }
    const Sm = (0, ow.memo)((function(ww) {
        var dw, xw, sw, Kw, vw, Ww, Cw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw, Nw, yw, Ew, fw, Jw, pw, Tw;
        let {
          togglePointerLock: Uw,
          show: iw,
          onOpen: aw,
          onClose: jw
        } = ww;
        const {
          t: qw
        } = (0, Pw.I)(), uw = Wm(), lw = (0, ow.useRef)(null), kw = (0, ow.useRef)(Om.b.MobHungerLevel.Hungry), Qw = (0, ow.useRef)(null), Rw = (0, rw.e)(), zw = (0, ow.useRef)(null), ew = (0, ow.useRef)(null), Gw = lw.current;
        (0, ow.useEffect)((() => {
          if (!iw) return;
          const ww = nb.l.openPet(zw.current);
          return ew.current = ww, () => {
            ww.close(), ew.current = null
          }
        }), [iw]), (0, ow.useEffect)((() => {
          iw && Gw && ew.current.show(function(ww) {
            var dw;
            let {
              mobType: xw,
              mobSettings: sw
            } = ww;
            return {
              mobType: xw,
              variation: null !== (dw = sw.variation) && void 0 !== dw ? dw : "default",
              metaInfo: sw.metaInfo,
              tamed: !(0, bd.J)(sw.ownerDbId)
            }
          }(Gw))
        }), [iw, Gw]), (0, eK.j)(iw), (0, ow.useEffect)((() => {
          const ww = () => {
            var ww;
            const dw = (0, wo.D)(),
              xw = null === (ww = lw.current) || void 0 === ww ? void 0 : ww.mobSettings.petInfo.lastFedAt,
              sw = Om.b.getMobHungerLevel(xw, dw);
            if (sw !== kw.current && (kw.current = sw, Rw()), Qw.current) {
              const ww = Om.b.getNextStateAt(xw, dw);
              let sw = Math.floor((ww - dw) / 1e3),
                Kw = "";
              if (sw > 3600) {
                Kw += Math.floor(sw / 60 / 60).toString().padStart(2, "0"), Kw += ":", sw %= 3600
              }
              const ow = sw % 60;
              Kw += Math.floor(sw / 60).toString().padStart(2, "0"), Kw += ":", Kw += ow.toString().padStart(2, "0"), Qw.current.textContent = Kw
            }
          };
          ww();
          const dw = setInterval(ww, 250);
          return () => {
            clearInterval(dw)
          }
        }), [Gw, Rw]), (0, Sw.h)("showPetUi", (ww => {
          let {
            mobType: dw,
            mobSettings: xw
          } = ww;
          lw.current = {
            mobType: dw,
            mobSettings: xw
          }, iw || aw()
        }));
        const Fw = null === (dw = lw.current) || void 0 === dw ? void 0 : dw.mobSettings.health,
          Zw = null === (xw = lw.current) || void 0 === xw ? void 0 : xw.mobSettings.maxHealth,
          Xw = Om.b.getFriendshipLevelInfo(null !== (sw = null === (Kw = lw.current) || void 0 === Kw ? void 0 : Kw.mobSettings.petInfo.friendshipPoints) && void 0 !== sw ? sw : 0);
        return (0, Hw.jsx)(TK.d, {
          className: "PetUIOuter",
          close: jw,
          escDoesExit: !0,
          show: iw,
          togglePointerLock: Uw,
          forcePointerUnlock: iw,
          globallyUniqueKey: "PetUI",
          children: (0, Hw.jsx)("div", {
            className: "PetUI",
            children: (0, Hw.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Hw.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Hw.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (vw = null === (Ww = lw.current) || void 0 === Ww ? void 0 : Ww.mobSettings.name) && void 0 !== vw ? vw : "Your Pet"
                }), (0, Hw.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: zw
                })]
              }), (0, Hw.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, bd.J)(null === (Cw = lw.current) || void 0 === Cw ? void 0 : Cw.mobSettings.petInfo.friendshipPoints) && (0, Hw.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Hw.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: qw("mobAiPlugin:friendshipTitle")
                  }), (0, Hw.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Om.b.getIconsFromFriendshipPoints(null !== (bw = lw.current.mobSettings.petInfo.friendshipPoints) && void 0 !== bw ? bw : 0).map(((ww, dw) => (0, Hw.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: ww,
                        amount: 1
                      })
                    }, dw)))
                  }), (0, Hw.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Hw.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Hw.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Xw.totalPointsForNextLevel>0?Math.max(Xw.pointsIntoCurrentLevel/Xw.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Hw.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Om.b.getFriendshipBarText(Xw)
                      })]
                    })
                  })]
                }), (0, Hw.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Hw.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: qw("mobAiPlugin:hungerTitle")
                  }), (0, Hw.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Om.b.hungerLevelIcons[kw.current].map(((ww, dw) => (0, Hw.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: ww,
                        amount: 1
                      })
                    }, dw)))
                  }), (0, Hw.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [qw(Om.b.hungerLevelTranslations[kw.current].translationKey), kw.current !== Om.b.MobHungerLevel.Starving && !(0, bd.J)(null === (mw = lw.current) || void 0 === mw ? void 0 : mw.mobSettings.petInfo.lastFedAt) && (0, Hw.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [qw("mobAiPlugin:nextFeedIn", {
                        state: qw(Om.b.hungerLevelTranslations[kw.current + 1].translationKey)
                      }), ":", " ", (0, Hw.jsx)("span", {
                        ref: Qw
                      })]
                    })]
                  })]
                }), (0, Hw.jsx)(LW.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Hw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: qw("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Hw.jsxs)("div", {
                    className: Ow()("PetUIQuickStatsItem", {
                      Disabled: (0, bd.J)(Fw) || (0, bd.J)(Zw)
                    }),
                    children: [(0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, bd.J)(Fw) || (0, bd.J)(Zw) ? "" : (0, Hw.jsxs)(Hw.Fragment, {
                        children: [Math.ceil(Fw), (0, Hw.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(Zw)]
                        })]
                      })
                    })]
                  })
                }), (0, Hw.jsx)(LW.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Hw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: qw("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Hw.jsxs)("div", {
                    className: Ow()("PetUIQuickStatsItem", {
                      Disabled: (0, bd.J)(null === (Dw = lw.current) || void 0 === Dw ? void 0 : Dw.mobSettings.attackDamage) || lw.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Yw = lw.current) || void 0 === Yw ? void 0 : Yw.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Hw.jsx)(LW.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Hw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: qw("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Hw.jsxs)("div", {
                    className: Ow()("PetUIQuickStatsItem", {
                      Disabled: (0, bd.J)(null === (tw = lw.current) || void 0 === tw ? void 0 : tw.mobSettings.secondaryAttackDamage) || lw.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Mw = lw.current) || void 0 === Mw ? void 0 : Mw.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Hw.jsx)(LW.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Hw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: qw("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Hw.jsxs)("div", {
                    className: Ow()("PetUIQuickStatsItem", {
                      Disabled: (0, bd.J)(null === (nw = lw.current) || void 0 === nw ? void 0 : nw.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (Vw = null === (Iw = lw.current) || void 0 === Iw || null === (Nw = Iw.mobSettings.baseRunningSpeed) || void 0 === Nw ? void 0 : Nw.toFixed(2)) && void 0 !== Vw ? Vw : ""
                    })]
                  })
                }), (0, Hw.jsx)(LW.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Hw.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: qw("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Hw.jsxs)("div", {
                    className: Ow()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (yw = lw.current) || void 0 === yw ? void 0 : yw.mobSettings.metaInfo)
                    }),
                    children: [(0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Hw.jsx)(Aw.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Hw.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (Ew = lw.current) || void 0 === Ew ? void 0 : Ew.mobSettings.metaInfo) ? (0, Hw.jsx)(hw.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, bd.J)(null === (fw = lw.current) || void 0 === fw ? void 0 : fw.mobSettings.tameInfo) && (0, Hw.jsxs)(Hw.Fragment, {
                  children: [(0, Hw.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Hw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Hw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Hw.jsx)(Hm, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Om.b.feedTextColours[Om.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Hw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Hw.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: lw.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Hw.jsx)(Cm, {
                            food: lw.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Hw.jsx)(Hm, {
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
                    }), (0, Hw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Hw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Hw.jsx)(Hm, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Om.b.feedTextColours[Om.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Hw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Jw = lw.current.mobSettings.tameInfo.likedFoods) || void 0 === Jw ? void 0 : Jw.filter((ww => !lw.current.mobSettings.petInfo.superlikedFoodKnown || ww !== lw.current.mobSettings.petInfo.superlikedFood)).map((ww => (0, Hw.jsx)(Cm, {
                          food: ww
                        }, ww)))
                      })]
                    }), (0, Hw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Hw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Hw.jsx)(Hm, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Om.b.feedTextColours[Om.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Hw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (pw = lw.current.mobSettings.tameInfo.neutralFoods) || void 0 === pw ? void 0 : pw.map((ww => (0, Hw.jsx)(Cm, {
                          food: ww
                        }, ww)))
                      })]
                    }), (0, Hw.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Hw.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Hw.jsx)(Hm, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Om.b.feedTextColours[Om.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Hw.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Tw = lw.current.mobSettings.tameInfo.dislikedFoods) || void 0 === Tw ? void 0 : Tw.map((ww => (0, Hw.jsx)(Cm, {
                          food: ww
                        }, ww)))
                      })]
                    })]
                  }), lw.current.mobSettings.tameInfo.levelUpBonuses && (0, Hw.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Om.b.MAX_LEVEL + 1
                    }).map(((ww, dw) => {
                      const xw = dw;
                      if (0 === xw) return null;
                      const sw = lw.current.mobSettings.tameInfo.levelUpBonuses[xw],
                        Kw = Om.b.getBonusDisplayInfo(uw, lw.current.mobSettings, lw.current.mobType, sw);
                      return (0, Hw.jsxs)("div", {
                        className: Ow()("PetUIFeedDropContainer", {
                          Selected: xw === Om.b.getFriendshipLevelInfo(lw.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Hw.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: xw
                          }).map(((ww, dw) => (0, Hw.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Hw.jsx)(Aw.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${xw}-${dw}`)))
                        }), (0, Hw.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Kw && (0, Hw.jsx)(Hm, {
                            icon: Kw.icon,
                            displayName: Kw.displayName,
                            description: Kw.description
                          })
                        })]
                      }, xw)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Cm = (0, ow.memo)((function(ww) {
        let {
          food: dw,
          includeDescription: xw = !1
        } = ww;
        const sw = Wm(),
          Kw = sw.getDefaultItemStat(dw, "displayName"),
          ow = sw.getDefaultItemStat(dw, "description");
        return (0, Hw.jsx)(Hm, {
          icon: dw,
          displayName: Kw,
          description: xw ? ow : null
        })
      })),
      Hm = (0, ow.memo)((function(ww) {
        let {
          icon: dw,
          displayName: xw,
          description: sw,
          tintColor: Kw,
          className: ow = "PetUIFoodItem"
        } = ww;
        return (0, Hw.jsx)(LW.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Hw.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Hw.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Hw.jsx)(Cw.c, {
                text: xw
              })
            }), sw && (0, Hw.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Hw.jsx)(Cw.c, {
                text: sw
              })
            })]
          }),
          children: (0, Hw.jsx)("div", {
            className: ow,
            children: (0, Hw.jsx)(Aw.e, {
              itemName: dw,
              amount: 1,
              tintColor: Kw
            })
          })
        })
      }));
    var bm = xw(42988);

    function mm(ww) {
      return "inventory" === ww
    }

    function Dm(ww) {
      return () => {
        Cd.f.toggleDialog(ww)
      }
    }

    function Ym() {
      Cd.f.closeDialog()
    }
    const tm = {
        cantCrouchIfNotFullscreen: Dm("cantCrouchIfNotFullscreen"),
        makeReport: Dm("makeReport"),
        makeDiscordReport: Dm("makeDiscordReport"),
        editBook: Dm("editBook"),
        editNameTag: Dm("editNameTag"),
        inventory: () => {
          if (!Dw.gameBridge.latest("localPlayerAlive")) return void Dw.gameBridge.send("closeChest", null);
          const ww = Cd.f.topDialog();
          "inventory" === (null === ww || void 0 === ww ? void 0 : ww.menu) && null === ww.opt || Cd.f.toggleDialog("inventory")
        },
        writeOnBoard: Dm("writeOnBoard"),
        codeEditor: Dm("codeEditor"),
        customLobbyBlockEditor: Dm("customLobbyBlockEditor"),
        ironChestPasskeyInput: Dm("ironChestPasskeyInput"),
        petUi: Dm("petUi")
      },
      cm = (0, ow.memo)((function() {
        var ww, dw;
        const xw = (0, Cd.t)(),
          sw = null !== (ww = null === xw || void 0 === xw ? void 0 : xw.menu) && void 0 !== ww ? ww : null,
          Kw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.opt) && void 0 !== dw ? dw : null,
          vw = (0, Fw.k)("fullInventory"),
          Ow = (0, tw.j)();
        return (0, ow.useEffect)((() => Ow.whenShown((() => Cd.f.registerDialogGate((ww => ! function(ww, dw) {
          return ww && "ironChestPasskeyInput" === dw
        }(!Dw.gameBridge.latest("localPlayerAlive"), ww)))))), [Ow]), (0, Sw.h)("appManagerUpdated|menuStack", (ww => {
          const dw = (0, Hd.U)(ww);
          null !== dw && (0, Os.B)(Os.i, {
            keepsMovement: mm(dw.menu)
          })
        })), (0, ow.useEffect)((() => {
          null === sw && (0, Os.z)(Os.i)
        }), [sw]), (0, Fw.e)("localPlayerAliveSet", (ww => {
          ww || function() {
            (0, pd.k)();
            const ww = Cd.f.topDialog();
            null !== ww && Td.has(ww.menu) && Cd.f.closeDialog()
          }()
        })), (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)(yK.j, {
            show: "clientGame" === sw
          }), (0, Hw.jsx)(kb, {
            show: "cantCrouchIfNotFullscreen" === sw,
            onOpen: tm.cantCrouchIfNotFullscreen,
            onClose: Ym
          }), (0, Hw.jsx)(Xb, {
            show: "makeReport" === sw,
            onOpen: tm.makeReport,
            onClose: Ym
          }), (0, Hw.jsx)(xm, {
            show: "makeDiscordReport" === sw,
            onOpen: tm.makeDiscordReport,
            onClose: Ym
          }), (0, Hw.jsx)(xC, {
            show: "editBook" === sw,
            onOpen: tm.editBook,
            onClose: Ym
          }), (0, Hw.jsx)(BS, {
            show: "editNameTag" === sw,
            onOpen: tm.editNameTag,
            onClose: Ym
          }), vw && (0, Hw.jsx)(rb, {
            show: "inventory" === sw,
            onOpen: tm.inventory,
            onClose: Ym,
            variation: "inventory" === sw ? Kw : null
          }), (0, Hw.jsx)(pS, {
            show: "inviteLink" === sw,
            onClose: Ym,
            option: "inviteLink" === sw ? Kw : null
          }), (0, Hw.jsx)(RW, {
            show: "retentionFeatures" === sw,
            onClose: Ym
          }), (0, Hw.jsx)(XS, {
            show: "writeOnBoard" === sw,
            onOpen: tm.writeOnBoard,
            onClose: Ym
          }), (0, Hw.jsx)(bm.CodeEditor, {
            show: "codeEditor" === sw,
            onOpen: tm.codeEditor,
            onClose: Ym,
            isLobbyCode: !1
          }), (0, Hw.jsx)(Km, {
            show: "customLobbyBlockEditor" === sw,
            onOpen: tm.customLobbyBlockEditor,
            onClose: Ym
          }), (0, Hw.jsx)(VC, {
            show: "ironChestPasskeyInput" === sw,
            onOpen: tm.ironChestPasskeyInput,
            onClose: Ym
          }), (0, Hw.jsx)(Sm, {
            togglePointerLock: !0,
            show: "petUi" === sw,
            onOpen: tm.petUi,
            onClose: Ym
          })]
        })
      }));
    var Mm = xw(7172),
      nm = xw(6332);
    var Vm = xw(6369);

    function Im(ww, dw) {
      (0, ow.useLayoutEffect)((() => {
        let dw, xw;
        const sw = requestAnimationFrame((() => {
          xw = setTimeout((() => {
            xw = void 0;
            const sw = ww();
            dw = "function" === typeof sw ? sw : void 0
          }), 0)
        }));
        return () => {
          var ww;
          cancelAnimationFrame(sw), clearTimeout(xw), null === (ww = dw) || void 0 === ww || ww()
        }
      }), dw)
    }

    function Nm(ww, dw) {
      const xw = Math.max(1, Math.round(ww));
      return {
        width: Math.max(1, Math.round(xw * dw)),
        height: xw,
        fontSizePx: xw
      }
    }
    const Pm = [5, 5, 5],
      ym = [5, 4, 5],
      Em = [7, 4, 4, 4],
      fm = [6, 3.5, 3.5, 3.5];

    function Jm(ww) {
      return ww.reduce(((ww, dw) => ww + dw), 0)
    }

    function pm(ww, dw, xw, sw, Kw) {
      const ow = ww.getContext("2d");
      if (!ow) return null;
      const vw = dw.color,
        Ow = dw.fontWeight,
        Ww = dw.fontFamily;
      let Sw = Nm(parseFloat(dw.fontSize) * (window.devicePixelRatio || 1), xw);
      const Cw = () => {
        ww.width = Sw.width, ww.height = Sw.height, ow.fillStyle = vw, ow.textAlign = "center", ow.textBaseline = "middle", ow.font = `${Ow} ${Sw.fontSizePx}px ${Ww}`, sw && (ow.strokeStyle = "black", ow.lineWidth = Sw.fontSizePx / 6, ow.lineJoin = "round")
      };
      Cw();
      const Hw = function(ww, dw) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const xw = new ResizeObserver((ww => {
            var xw, sw;
            const Kw = ww[ww.length - 1],
              ow = null === (xw = Kw.devicePixelContentBoxSize) || void 0 === xw || null === (sw = xw[0]) || void 0 === sw ? void 0 : sw.blockSize,
              vw = null !== ow && void 0 !== ow ? ow : Kw.contentRect.height * (window.devicePixelRatio || 1);
            vw > 0 && dw(vw)
          })),
          sw = () => {
            try {
              xw.observe(ww, {
                box: "device-pixel-content-box"
              })
            } catch {
              xw.observe(ww)
            }
          };
        sw();
        let Kw = null;
        const ow = () => {
            vw(), xw.unobserve(ww), sw()
          },
          vw = () => {
            var ww, dw;
            null === (ww = Kw) || void 0 === ww || ww.removeEventListener("change", ow), Kw = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (dw = Kw) || void 0 === dw || dw.addEventListener("change", ow)
          };
        return vw(), () => {
          var ww;
          xw.disconnect(), null === (ww = Kw) || void 0 === ww || ww.removeEventListener("change", ow)
        }
      }(ww, (ww => {
        const dw = Nm(ww, xw);
        dw.width === Sw.width && dw.height === Sw.height && dw.fontSizePx === Sw.fontSizePx || (Sw = dw, Cw(), Kw())
      }));
      return {
        ctx: ow,
        reset: Cw,
        fontSizePx: () => Sw.fontSizePx,
        stop: Hw
      }
    }

    function Tm(ww) {
      var dw;
      null === (dw = ww.current) || void 0 === dw || dw.call(ww), ww.current = null
    }
    const Um = (0, ow.memo)((function(ww) {
      let {
        show: dw,
        asText: xw,
        outlined: sw = !1
      } = ww;
      const Kw = (0, ow.useRef)(null),
        vw = (0, ow.useRef)(null),
        Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null),
        Sw = (0, ow.useRef)(null);
      (0, ow.useEffect)((() => () => {
        Tm(Sw)
      }), []);
      const Cw = (0, tw.j)();
      return (0, ow.useEffect)((() => Cw.whenShown((() => {
        let ww = 0,
          dw = 0,
          xw = performance.now(),
          sw = 0;
        const Kw = (0, YO.nb)((() => {
          var Kw, ow, vw;
          ww++, dw++;
          const Sw = performance.now();
          if (Sw - xw < 1e3) return;
          const Cw = Math.round(ww / (Sw - xw) * 1e3);
          if (Ow.current = Cw, null === (Kw = Ww.current) || void 0 === Kw || Kw.call(Ww, Cw), ww = 0, xw = Sw, Cw >= 55) return void(sw = 0);
          if (sw += 1, sw < 15) return;
          const Hw = null !== (ow = Nw.k.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== ow ? ow : 0,
            [bw, Yw] = uK.c.get("minChunkAddDist");
          if (function(ww, dw) {
              const xw = Dw.gameBridge.lookup("oN", null);
              return null !== xw && (xw.horizontal > ww || xw.vertical > dw)
            }(bw, Yw) && (null !== (vw = Nw.k.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== vw ? vw : 0) + 432e5 < Date.now() && Hw < 3) {
            Nw.k.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            ks.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((ww => {
              "notificationTornDown" !== ww && (ww ? (Dw.gameBridge.send("setChunkAddDistance", {
                horizontal: bw,
                vertical: Yw
              }), Nw.k.setItem("chunkHorizAddDist", bw), Nw.k.setItem("chunkVertAddDist", Yw), mw.m.Mb("updatedChunkLoadDist"), Nw.k.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Nw.k.setItem("decreaseLoadDistPromptDeniedCount", Hw + 1))
            }))
          }
        }));
        let ow = performance.now();
        dw = 0;
        let vw = !document.hidden,
          Sw = !1;

        function Cw() {
          const ww = performance.now() - ow,
            xw = 1e3 * dw / ww;
          vw && !Sw && nm.d.setFps(xw, ow), dw = 0, ow = performance.now()
        }
        let Hw = setInterval(Cw, Vm.c);

        function bw() {
          dw = 0, ow = performance.now(), clearInterval(Hw), Hw = setInterval(Cw, Vm.c)
        }

        function Yw() {
          const ww = vw;
          vw = !document.hidden, !ww && vw && bw()
        }
        document.addEventListener("visibilitychange", Yw);
        const tw = (0, mw.q)(qK.C, (ww => {
          const dw = Sw;
          Sw = (0, qK.G)(ww), dw && !Sw && bw()
        }));
        return () => {
          Kw(), document.removeEventListener("visibilitychange", Yw), tw(), clearInterval(Hw)
        }
      }))), [Cw]), Im((() => {
        if (xw) {
          Tm(Sw);
          const ww = document.createTextNode("");
          vw.current.appendChild(ww);
          const dw = function(ww) {
            return dw => {
              const xw = dw.toString();
              ww.data !== xw && (ww.data = xw)
            }
          }(ww);
          return Ww.current = dw, null !== Ow.current && dw(Ow.current), () => {
            ww.remove(), Ww.current = null
          }
        }
        if (!dw || Ww.current) return;
        const ww = Kw.current,
          ow = window.getComputedStyle(ww.parentElement),
          Cw = pm(ww, ow, 3, sw, (() => {
            var ww;
            null !== Ow.current && (null === (ww = Ww.current) || void 0 === ww || ww.call(Ww, Ow.current))
          }));
        if (!Cw) return;
        Tm(Sw), Sw.current = Cw.stop;
        const {
          ctx: Hw,
          reset: bw
        } = Cw, mw = (0, Wx.isWebKit)(), Dw = dw => {
          mw ? bw() : Hw.clearRect(0, 0, ww.width, ww.height), sw && Hw.strokeText(dw.toString(), ww.width / 2, ww.height / 2), Hw.fillText(dw.toString(), ww.width / 2, ww.height / 2)
        };
        mw || ww.addEventListener("contextrestored", (() => {
          bw(), null !== Ow.current && Dw(Ow.current)
        })), Ww.current = Dw, null !== Ow.current && Dw(Ow.current)
      }), [dw, xw, sw]), (0, Hw.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: dw ? "flex" : "none"
        },
        children: [(0, Hw.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), xw && (0, Hw.jsx)("span", {
          className: "FpsText",
          ref: vw
        }), !xw && (0, Hw.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Kw,
          width: 48,
          height: 16
        })]
      })
    }));

    function im(ww) {
      return Math.sign(ww) * Math.round(100 * Math.abs(ww))
    }

    function am(ww) {
      let {
        getCoordinates: dw,
        showChunkCoords: xw,
        columns: sw,
        outlined: Kw
      } = ww;
      const vw = (0, ow.useRef)(null);
      return Im((() => {
        const ww = vw.current,
          ow = window.getComputedStyle(ww.parentElement);
        let Ow = !0,
          Ww = null;
        const Sw = pm(ww, ow, Jm(sw), Kw, (() => {
          var ww;
          Ow = !0, null === (ww = Ww) || void 0 === ww || ww()
        }));
        if (!Sw) return;
        const {
          ctx: Cw,
          reset: Hw
        } = Sw;
        let bw = 0,
          mw = 0,
          Yw = 0,
          tw = 0,
          Mw = 0,
          nw = 0;
        const Vw = () => {
          Ow = !0
        };
        document.fonts.load(Cw.font).then(Vw, Vw);
        const Iw = () => {
          Hw(), Vw()
        };
        ww.addEventListener("contextrestored", Iw);
        const Nw = (0, Wx.isWebKit)();
        let Pw = performance.now();
        const yw = () => {
          var ow, vw, Ww, Iw, yw, Ew;
          const fw = performance.now();
          Nw && fw - Pw >= 1e3 && (Pw = fw, Hw(), Vw());
          const [Jw, pw, Tw] = dw(), Uw = im(Jw), iw = im(pw), aw = im(Tw);
          let Aw = null;
          if (xw) {
            const ww = Dw.gameBridge.lookup("localPos", null);
            Aw = (0, bd.T)(ww[0], ww[1], ww[2])
          }
          const jw = null !== (ow = null === (vw = Aw) || void 0 === vw ? void 0 : vw[0]) && void 0 !== ow ? ow : 0,
            hw = null !== (Ww = null === (Iw = Aw) || void 0 === Iw ? void 0 : Iw[1]) && void 0 !== Ww ? Ww : 0,
            qw = null !== (yw = null === (Ew = Aw) || void 0 === Ew ? void 0 : Ew[2]) && void 0 !== yw ? yw : 0;
          if (!Ow && Uw === bw && iw === mw && aw === Yw && jw === tw && hw === Mw && qw === nw) return;
          Ow = !1, bw = Uw, mw = iw, Yw = aw, tw = jw, Mw = hw, nw = qw;
          const uw = [(Uw / 100).toFixed(2), (iw / 100).toFixed(2), (aw / 100).toFixed(2)];
          Aw && uw.unshift(`${jw} ${hw} ${qw}`), Cw.clearRect(0, 0, ww.width, ww.height);
          const rw = ww.height / 2;
          let lw = 0;
          const kw = Sw.fontSizePx();
          for (let ww = 0; ww < uw.length; ww++) {
            const dw = kw * sw[ww];
            Kw && Cw.strokeText(uw[ww], lw + dw / 2, rw, dw), Cw.fillText(uw[ww], lw + dw / 2, rw, dw), lw += dw
          }
        };
        Ww = yw;
        const Ew = (0, YO.tb)(yw);
        return () => {
          Ew(), Sw.stop(), ww.removeEventListener("contextrestored", Iw)
        }
      }), [dw, xw, sw, Kw]), (0, Hw.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Hw.jsx)("canvas", {
          ref: vw,
          className: "CoordinateCanvas",
          width: 16 * Jm(sw),
          height: 16
        })
      })
    }
    const Am = (0, ow.memo)((function(ww) {
        let {
          outlined: dw = !1
        } = ww;
        const xw = (0, ow.useCallback)((() => {
          const ww = Dw.gameBridge.lookup("localPos", null);
          return [ww[0], ww[1], ww[2]]
        }), []);
        return (0, Hw.jsx)(am, {
          getCoordinates: xw,
          showChunkCoords: !1,
          columns: dw ? ym : Pm,
          outlined: dw
        })
      })),
      jm = (0, ow.memo)((function(ww) {
        let {
          outlined: dw = !1
        } = ww;
        const xw = (0, ow.useCallback)((() => {
          const ww = Dw.gameBridge.lookup("localPos", null),
            dw = nC.f.Ub;
          let xw = ww[0] % dw,
            sw = ww[1] % dw,
            Kw = ww[2] % dw;
          return xw < 0 && (xw += dw), sw < 0 && (sw += dw), Kw < 0 && (Kw += dw), [xw, sw, Kw]
        }), []);
        return (0, Hw.jsx)(am, {
          getCoordinates: xw,
          showChunkCoords: !0,
          columns: dw ? fm : Em,
          outlined: dw
        })
      }));
    var hm = xw(3071),
      qm = xw(2055);
    const um = (0, ow.memo)((function() {
      const ww = (0, Iw.f)("maxAuraLevel");
      return 0 === ww ? null : (0, Hw.jsx)(rm, {
        maxLevel: ww
      })
    }));

    function rm(ww) {
      let {
        maxLevel: dw
      } = ww;
      const xw = (0, Iw.f)("auraPerLevel"),
        sw = (0, ow.useRef)(xw);
      sw.current = xw;
      const [Kw, vw] = (0, ow.useState)((() => {
        var ww;
        return null !== (ww = Dw.gameBridge.latest("aura")) && void 0 !== ww ? ww : void 0
      })), [Ow, Ww] = (0, ow.useState)((() => yC(Kw, xw, dw))), [Sw, Cw] = (0, ow.useReducer)((ww => ww + 1), 0), bw = (0, ow.useRef)(null), mw = (0, ow.useRef)([]), Yw = (0, ow.useRef)({
        width: 0,
        level: 0
      }), tw = (0, ow.useRef)(null), Mw = (0, ow.useRef)(null), nw = (0, ow.useRef)(!1);

      function Vw() {
        clearTimeout(Mw.current), clearTimeout(tw.current), Mw.current = null, tw.current = null, mw.current = [], Yw.current = {
          width: 0,
          level: 0
        }, nw.current = !0, vw(void 0), Ww(0)
      }

      function Nw(ww) {
        Mw.current && clearTimeout(Mw.current), Mw.current = setTimeout((() => {
          const xw = nw.current ? void 0 : Kw;
          nw.current = !1;
          const ow = sw.current,
            Ow = PC(ww, ow);
          if (null === Ow) return Mw.current = null, void vw(ww);
          const Ww = Math.floor(xw / ow),
            Sw = yC(ww, ow, dw);
          ww > xw && OC.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Ow > Ww ? (Ow % 5 === 0 && OC.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Cw(), mw.current.push({
            width: 100,
            level: Ww
          })) : Ow < Ww && mw.current.push({
            width: 0,
            level: Ww
          }), ww === xw && Ow === Ww || mw.current.push({
            width: Sw,
            level: Ow
          }), vw(ww), yw()
        }), 50)
      }(0, ow.useEffect)((() => () => {
        Ew(), clearTimeout(Mw.current), Mw.current = null
      }), []), (0, Fw.e)("aura", (ww => {
        null !== ww ? Nw(ww) : Vw()
      }));
      const Pw = (0, ow.useRef)(Nw);

      function yw() {
        if (null !== tw.current) return;
        if (0 === mw.current.length) return;
        const {
          width: ww,
          level: dw
        } = mw.current.shift();
        let xw;
        if (dw !== Yw.current.level && dw > Yw.current.level !== ww > Yw.current.width) {
          const sw = dw > Yw.current.level;
          xw = sw ? ww : 100 - ww, bw.current.style.transition = "none", bw.current.style.width = sw ? "0%" : "100%", bw.current.offsetWidth
        } else xw = Math.abs(ww - Yw.current.width);
        const sw = 100 * xw / 20;
        bw.current.style.transition = `width ${sw}ms linear`, Ww(ww), Yw.current = {
          width: ww,
          level: dw
        }, mw.current.length > 0 && (tw.current = setTimeout((() => {
          tw.current = null, yw()
        }), sw))
      }

      function Ew() {
        clearTimeout(tw.current), tw.current = null, mw.current = []
      }
      Pw.current = Nw, (0, ow.useEffect)((() => (0, Yv.p)((() => {
        Vw();
        const ww = Dw.gameBridge.latest("aura");
        null !== ww && Pw.current(ww)
      }))), []);
      const fw = PC(Kw, xw),
        pw = null !== fw;
      return (0, ow.useLayoutEffect)((() => {
        if (Ew(), !pw) return;
        const ww = yC(Kw, xw, dw);
        Yw.current = {
          width: ww,
          level: fw
        }, Ww(ww)
      }), [pw]), (0, Jw.h)(), pw ? (0, Hw.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Hw.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Hw.jsx)(qm.b, {
            showSignal: Sw,
            particleElement: (0, Hw.jsx)("img", {
              src: (0, QS.e)("glint"),
              alt: ""
            })
          }), (0, Hw.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, QS.e)("glint"),
            alt: "aura"
          }), (0, Hw.jsx)("div", {
            className: "AuraBarLabelText",
            children: fw
          })]
        }), (0, Hw.jsx)(iK.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Hw.jsx)("div", {
            ref: bw,
            className: "AuraBarBackground",
            style: {
              width: `${Ow}%`
            }
          })
        })]
      }) : null
    }
    var lm = xw(6072);

    function km(ww) {
      ww.timed && (ww.endedAnimation = ww.timed.animation, ww.timed = null)
    }
    const Qm = (0, ow.memo)((function() {
      const ww = (0, ow.useRef)(null),
        dw = (0, ow.useRef)(null),
        xw = (0, ow.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Sw.h)("middleScreenBarInitiate", (ww => {
        var sw;
        let {
          duration: Kw,
          Lv: ow,
          horizBarRemOffset: vw
        } = ww;
        const Ow = xw.current;
        km(Ow);
        const Ww = dw.current;
        if (!(Kw >= 0) || !Ww) return;
        null === (sw = Ow.endedAnimation) || void 0 === sw || sw.cancel(), Ow.endedAnimation = null;
        const Sw = Ww.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Kw,
          fill: "forwards"
        });
        Ow.timed = {
          Lv: ow,
          horizBarRemOffset: vw,
          animation: Sw
        }
      })), (0, Sw.h)("middleScreenBarRemove", (() => {
        km(xw.current)
      })), (0, ow.useEffect)((() => {
        const sw = xw.current;
        let Kw = Number.NaN,
          ow = Number.NaN,
          vw = Number.NaN;
        return (0, YO.jb)((() => {
          var xw, Ow, Ww, Sw;
          const Cw = ww.current,
            Hw = dw.current;
          if (!Cw || !Hw) return;
          null !== (xw = sw.timed) && void 0 !== xw && xw.Lv && "finished" === sw.timed.animation.playState && km(sw), null === (Ow = sw.endedAnimation) || void 0 === Ow || Ow.cancel(), sw.endedAnimation = null;
          let bw = sw.timed ? 1 : 0;
          if (!sw.timed) {
            const ww = Dw.gameBridge.lookup("momentumFrac", null);
            bw = ww > 0 ? 1 : 0, ww !== vw && (vw = ww, Hw.style.transform = `scaleX(${ww})`)
          }
          const mw = null !== (Ww = null === (Sw = sw.timed) || void 0 === Sw ? void 0 : Sw.horizBarRemOffset) && void 0 !== Ww ? Ww : 0;
          mw === Kw && bw === ow || (Kw = mw, ow = bw, Cw.style.transform = `translateX(calc(-50% + ${mw}rem)) scaleX(${bw})`)
        }))
      }), []), (0, Hw.jsx)("div", {
        className: "MiddleScreenBar",
        ref: ww,
        children: (0, Hw.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: dw
        })
      })
    }));
    var Rm = xw(7961),
      zm = xw(6297);

    function em() {
      const {
        t: ww
      } = (0, Pw.I)(), dw = (0, Sw.j)("serverUpdating", null), xw = (0, zm.c)(250, null !== dw);
      return null === dw || xw - dw > 3e4 ? null : (0, Hw.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Hw.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: ww("updateWaiting:updatingIn", {
            countdown: (0, Rm.o)(dw - xw)
          })
        }), (0, Hw.jsx)("div", {
          children: ww("updateWaiting:bringYouBack")
        })]
      })
    }
    var Gm = xw(43124),
      Fm = xw(2821),
      Zm = xw(2802);
    const Xm = [{
        translationKey: "general:interact"
      }],
      Bm = (0, ow.memo)((function() {
        var ww;
        const dw = (0, Iw.f)("crosshairText"),
          {
            interactPrompt: xw,
            blockText: sw,
            neededTool: Kw
          } = (0, Fw.k)("crosshairTarget"),
          {
            isTouchScreen: vw
          } = (0, Vw.o)(["isTouchScreen"]),
          Ow = (0, Bw.w)(),
          Ww = (0, Fm.e)("alt-fire");
        (0, ow.useEffect)((() => {
          Dw.gameBridge.send("setCrosshairInteractPrompt", !vw || Ow ? "key" : "touch")
        }), [vw, Ow]);
        const [bw, mw] = (0, ow.useReducer)((ww => ww + 1), 0);
        (0, Sw.h)("customBindingsChanged", mw);
        const Yw = null !== xw && (Ow && null !== Ww || !vw && null !== (0, kS.o)("alt-fire"));
        let tw = null;
        null !== sw ? tw = sw : null !== dw && "" !== dw ? tw = dw : null !== Kw && (tw = [{
          icon: Kw,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const Mw = (0, ow.useRef)(null),
          nw = JSON.stringify(Yw ? null !== (ww = xw.label) && void 0 !== ww ? ww : Xm : tw);
        var Nw;
        return (0, DK.g)(Yw || !!tw, Mw, nw), Yw ? (0, Hw.jsxs)("div", {
          ref: Mw,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Hw.jsx)(Zm.e, {
            noaAction: "alt-fire"
          }), (0, Hw.jsx)(Cw.c, {
            text: null !== (Nw = xw.label) && void 0 !== Nw ? Nw : Xm
          })]
        }) : tw ? (0, Hw.jsx)("div", {
          ref: Mw,
          className: "CrosshairText SmallTextBold",
          children: (0, Hw.jsx)(Cw.c, {
            text: tw
          })
        }) : null
      }));
    var Lm = xw(6077);
    const gm = (0, ow.memo)((function() {
      var ww;
      const {
        interactPrompt: dw
      } = (0, Fw.k)("crosshairTarget"), {
        menuStack: xw
      } = (0, Vw.o)(["menuStack"]), sw = (0, Sw.j)("aimingOverlay", "none"), Kw = (0, Ud.k)(), ow = (0, Lm.b)();
      return null === dw || xw.length > 0 || "sniper" === sw || Kw || ow ? null : (0, Hw.jsx)(wD, {
        label: null !== (ww = dw.label) && void 0 !== ww ? ww : Xm
      })
    }));

    function wD(ww) {
      let {
        label: dw
      } = ww;
      const xw = (0, Es.r)(zx.b.Interact, !1);
      return (0, ow.useEffect)((() => (mw.m.Mb(Yd.y), () => {
        mw.m.Mb(Yd.y)
      })), []), (0, Hw.jsx)("div", {
        ref: xw,
        className: "TouchInteractHit",
        children: (0, Hw.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Hw.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Hw.jsx)(hw.b, {
              name: "hand-back-point-up"
            })
          }), (0, Hw.jsx)(Cw.c, {
            text: dw
          })]
        })
      })
    }
    var dD = xw(39751),
      xD = xw(2582),
      sD = xw(39763);
    const KD = "ScreenshotMode";
    let oD = [];
    const vD = new Set;

    function OD(ww) {
      oD = ww;
      for (const dw of vD) dw(ww)
    }
    const WD = (0, ow.memo)((function() {
      const {
        screenshotMode: ww,
        isTouchScreen: dw,
        menuStack: xw
      } = (0, Vw.o)(["screenshotMode", "isTouchScreen", "menuStack"]), sw = xw.length > 0, Kw = (0, Fw.k)("localPlayerAlive");
      return (0, ow.useEffect)((() => {
        !ww || !sw && dw && Kw || (0, dD.j)()
      }), [ww, sw, dw, Kw]), (0, ow.useEffect)((() => dD.j), []), (0, ow.useEffect)((() => {
        if (ww) return document.documentElement.classList.add(KD), (0, ex.j)(Qx.v.ScreenshotMode, Qx.v.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(KD), (0, ex.j)(Qx.v.ScreenshotMode, 0, "screenshotMode")
        }
      }), [ww]), ww ? (0, HW.createPortal)((0, Hw.jsx)(SD, {}), (0, nW.d)()) : null
    }));

    function SD() {
      const {
        t: ww
      } = (0, Pw.I)(), [dw, xw] = (0, ow.useState)(!1), [sw, Kw] = (0, ow.useState)(0), [vw, Ow] = (0, ow.useState)(null), Ww = function() {
        const [ww, dw] = (0, ow.useState)(oD);
        return (0, ow.useEffect)((() => (vD.add(dw), dw(oD), () => {
          vD.delete(dw)
        })), []), ww
      }(), Sw = (0, ow.useRef)(), Cw = (0, ow.useRef)(!1);
      (0, ow.useEffect)((() => () => {
        clearTimeout(Sw.current)
      }), []);
      const bw = ww => {
          clearTimeout(Sw.current), Ow(ww), ww && (Sw.current = setTimeout((() => {
            Ow(null)
          }), 2e3))
        },
        mw = (dw, xw) => {
          switch (dw) {
            case "saved":
              bw(ww("screenshotMode:saved"));
              break;
            case "denied":
              bw(ww("screenshotMode:denied"));
              break;
            case "needsTap":
              oD.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), bw(ww("screenshotMode:saveWaitingFirst"))) : OD([...oD, xw])
          }
        },
        Dw = dw => {
          console.error("Screenshot mode: the photo wasn't saved", dw), bw(ww(dw instanceof dD.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Hw.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Hw.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Hw.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), sw > 0 && (0, Hw.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, sw), (0, Hw.jsx)(iK.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": ww("screenshotMode:back"),
          onClick: dD.j,
          children: (0, Hw.jsx)(hw.b, {
            name: "arrow-left"
          })
        }), (0, Hw.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": ww("screenshotMode:takePhoto"),
          "aria-busy": dw,
          onClick: () => {
            (async () => {
              if (!dw) {
                xw(!0), bw(null);
                try {
                  const ww = await (0, dD.l)();
                  Kw((ww => ww + 1)), mw(await (0, sD.d)(ww), ww)
                } catch (ww) {
                  Dw(ww)
                } finally {
                  xw(!1)
                }
              }
            })()
          },
          children: (0, Hw.jsx)(hw.b, {
            name: "camera-alt"
          })
        }), null !== vw ? (0, Hw.jsx)(iK.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: vw
        }) : Ww.length > 0 && (0, Hw.jsxs)(iK.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Cw.current) return;
            Cw.current = !0;
            const [ww] = oD;
            OD(oD.slice(1));
            const dw = dw => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", dw), (0, xD.e)(ww, ww.name), mw("saved", ww)
            };
            (0, sD.h)(ww).then((xw => {
              "needsTap" === xw ? dw(xw) : mw(xw, ww)
            }), dw).catch(Dw).finally((() => {
              Cw.current = !1
            }))
          },
          children: [(0, Hw.jsx)(hw.b, {
            name: "image"
          }), ww("screenshotMode:savePhoto"), Ww.length > 1 && ` (${Ww.length})`]
        })]
      })
    }
    var CD = xw(8490),
      HD = xw(8565);
    const bD = (0, ow.forwardRef)((function(ww, dw) {
        let {
          text: xw,
          className: sw,
          children: Kw
        } = ww;
        return xw.hasText ? (0, Hw.jsx)("div", {
          ref: dw,
          className: Ow()("HudTextPanel", sw, {
            NoBackground: !xw.showBackground
          }),
          children: null !== Kw && void 0 !== Kw ? Kw : (0, Hw.jsx)(Cw.c, {
            text: xw.content
          })
        }) : null
      })),
      mD = (0, ow.memo)((function() {
        const ww = (0, Iw.o)("middleTextTop"),
          [dw, xw] = (0, ow.useState)(null),
          sw = (0, Do.W)(dw);
        return ww.hasText ? (0, Hw.jsx)("div", {
          className: Ow()("MiddleTextTopContainer", {
            MiddleTextTopBelow: sw
          }),
          children: (0, Hw.jsx)(bD, {
            ref: xw,
            className: "MiddleTextTop",
            text: ww
          })
        }) : null
      }));
    var DD = xw(156),
      YD = xw(7695);
    const tD = (0, ow.memo)((function() {
      const {
        t: ww
      } = (0, Pw.I)(), [dw, xw] = (0, ow.useState)(!1), sw = (0, ow.useRef)(!1), Kw = function(ww) {
        let {
          gameNameWithVariation: dw,
          lobbyName: xw
        } = ww;
        if ((0, DD.m)(dw)) return "customGame";
        if ((0, DS.y)(xw)) return "lobby";
        return null
      }((0, Fw.k)("connectedGame"));
      if (!Kw || dw) return null;
      const vw = YD.b[Kw];
      return (0, Hw.jsx)(LW.g, {
        tooltipInner: (0, Hw.jsx)("div", {
          children: ww(vw.reportButtonTooltip)
        }),
        children: (0, Hw.jsx)("div", {
          children: (0, Hw.jsx)(AK.V, {
            onClick: () => {
              sw.current || (sw.current = !0, (0, YD.d)(vw).then((ww => {
                null !== ww && void 0 !== ww && ww.selectedPolicyId && (Dw.gameBridge.send("reportLobbyOrGame", {
                  target: Kw,
                  policy: ww.selectedPolicyId,
                  details: ww.RW
                }), xw(!0))
              })).finally((() => {
                sw.current = !1
              })))
            }
          })
        })
      })
    }));
    var cD = xw(39956);
    const MD = (0, ow.memo)((function(ww) {
      let {
        logoFace: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        userContext: sw,
        isUserContextUpdating: Kw
      } = (0, BK.b)(), {
        lobbyName: vw,
        shownLobbyName: Ow
      } = (0, Fw.k)("connectedGame"), Ww = (0, cD.d)(), [Sw, Cw] = (0, ow.useState)(null);
      return (0, ow.useEffect)((() => {
        Kw || dW.d.getFavouriteLobbies(sw).then((ww => {
          console.log("Got favourite lobbies", ww), Cw(ww)
        }))
      }), [Kw, sw]), (0, Hw.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Hw.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: ww => {
            ww.stopPropagation(), ww.preventDefault()
          },
          onClick: () => {
            Cd.f.toggleFromKey(Hd.Q)
          },
          children: [dw && (0, Hw.jsx)(rW.b, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, Hw.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Hw.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Ww && (0, Hw.jsx)(rW.b, {}), Ww]
        }), (0, Hw.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Hw.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: Ow
        }), (0, DS.y)(vw) && (0, Hw.jsx)(LW.g, {
          tooltipInner: (0, Hw.jsx)("div", {
            children: xw(null !== Sw && Sw.includes(vw) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, Hw.jsx)("div", {
            children: (0, Hw.jsx)(AK.v, {
              isLiked: null !== Sw && Sw.includes(vw),
              onClick: () => {
                try {
                  if (!Sw) return;
                  Sw.includes(vw) ? (dW.d.unfavouriteLobby(sw, vw).catch((ww => {
                    console.error("Failed to favourite lobby", ww)
                  })), Cw(Sw.filter((ww => ww !== vw)))) : (dW.d.favouriteLobby(sw, vw).catch((ww => {
                    console.error("Failed to favourite lobby", ww)
                  })), Cw([...Sw, vw]))
                } catch (ww) {
                  console.error("Failed to like lobby", ww)
                }
              },
              isLoading: null === Sw
            })
          })
        }), (0, Hw.jsx)(tD, {})]
      })
    }));
    var nD = xw(5243),
      VD = xw(4978);

    function ID(ww) {
      let {
        hudId: dw,
        glyph: xw,
        name: sw,
        noaAction: Kw,
        analyticsClick: ow,
        onClick: vw,
        touchPressOn: Ww = "pointerup",
        cameraKeeper: Sw = !1,
        clickSound: Cw,
        children: bw
      } = ww;
      const {
        isTouchScreen: mw
      } = (0, Vw.o)(["isTouchScreen"]);
      return (0, Hw.jsxs)(AK.Y, {
        className: Ow()("LeftMenuButton", null !== dw && Yd.r[dw]),
        title: sw,
        analyticsClick: ow,
        showPress: !0,
        touchPressOn: Ww,
        cameraKeeper: Sw && mw,
        clickSound: Cw,
        focusOnClick: !1,
        onClick: vw,
        children: [xw, (0, Hw.jsx)("span", {
          className: "VisuallyHidden",
          children: sw
        }), bw && (0, Hw.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: bw
        }), null !== Kw && !mw && (0, Hw.jsx)(Zm.e, {
          className: "LeftMenuButtonKey",
          noaAction: Kw,
          padHidesKey: !0
        })]
      })
    }
    const ND = (0, ow.memo)((function(ww) {
        let {
          showChat: dw
        } = ww;
        const {
          isTouchScreen: xw
        } = (0, Vw.o)(["isTouchScreen"]), sw = (0, Cd.o)(), Kw = (0, Ad.e)(), vw = (0, VD.p)(), {
          t: Ww
        } = (0, Pw.I)(), Sw = (0, FO.w)((0, ms.h)().hudElements, !0).join(), Cw = !xw || ((0, Hd.u)(sw) || !(0, Hd.j)(sw)) && !Kw, bw = (0, ow.useRef)(!1);
        if ((0, ow.useLayoutEffect)((() => {
            if (xw && "" !== Sw) return mw.m.Mb(Yd.y), () => {
              mw.m.Mb(Yd.y)
            }
          }), [xw, Sw, Cw, dw]), !Cw) return null;
        const Dw = (0, Hw.jsx)(ID, {
          hudId: "settings",
          glyph: (0, Hw.jsx)(rW.b, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Ww("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Cd.f.toggleFromKey(Hd.Q)
          }
        });
        return (0, Hw.jsxs)("div", {
          className: Ow()("LeftMenuButtons", {
            WithTitleBar: !xw
          }),
          "data-holds-camera-keeper": xw ? "" : void 0,
          onPointerDownCapture: () => {
            bw.current = (0, px.e)()
          },
          children: [xw && Dw, !xw && (0, Hw.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [Dw, (0, Hw.jsx)(MD, {
              logoFace: !1
            })]
          }), xw && dw && (0, Hw.jsx)(ID, {
            hudId: "menuChat",
            glyph: (0, Hw.jsx)(hw.b, {
              name: "comment-dots"
            }),
            name: Ww("general:chat"),
            noaAction: null,
            onClick: () => {
              bw.current || (0, px.r)()
            }
          }), xw && Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(ID, {
            hudId: "social",
            glyph: (0, Hw.jsx)(hw.b, {
              name: "user-group"
            }),
            name: Ww("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Cd.f.openPage(ew.r.SOCIAL)
            },
            children: (0, Hw.jsx)(nD.c, {})
          }), (0, Hw.jsx)(ID, {
            hudId: "perspective",
            glyph: (0, Hw.jsx)(hw.b, {
              name: "video"
            }),
            name: Ww("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: ww => {
              (0, Rx.h)(Qx.t.Pov, ww.nativeEvent)
            }
          }), (0, Hw.jsx)(ID, {
            hudId: "emotes",
            glyph: (0, Hw.jsx)(hw.b, {
              name: VD.e.icon
            }),
            name: Ww("general:emotes"),
            noaAction: VD.e.noaAction,
            onClick: VD.e.open
          }), !xw && vw.map((ww => (0, Hw.jsx)(ID, {
            hudId: null,
            glyph: (0, Hw.jsx)(hw.b, {
              name: ww.icon
            }),
            name: Ww("general:invite"),
            noaAction: ww.noaAction,
            onClick: ww.open
          }, ww.id)))]
        })
      })),
      PD = (0, ow.memo)((function() {
        const ww = (0, Iw.d)();
        return (0, Hw.jsx)(Hw.Fragment, {
          children: ww.map(((ww, dw) => (0, Hw.jsx)(bD, {
            className: "HeaderChip",
            text: ww
          }, dw)))
        })
      }));
    var yD = xw(39769);
    const ED = (0, ow.memo)((function(ww) {
      let {
        position: dw
      } = ww;
      return (0, hx.b)("experimentalNewHud") ? (0, Hw.jsx)(fD, {
        position: dw
      }) : null
    }));

    function fD(ww) {
      let {
        position: dw
      } = ww;
      const {
        clientEscMenuOptions: xw,
        sessionReplayRecording: sw,
        isTouchScreen: Kw
      } = (0, Vw.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), ow = (0, Iw.l)("hideCoordinates"), {
        t: vw
      } = (0, Pw.I)();
      return (0, yD.e)(xw, Kw) !== dw ? null : (0, Hw.jsxs)("div", {
        className: Ow()("HudInfo", {
          TopLeft: "topLeft" === dw,
          TopRight: "topRight" === dw,
          BottomLeft: "bottomLeft" === dw,
          Hotbar: "hotbar" === dw,
          Touch: Kw
        }),
        children: [(0, Hw.jsx)("div", {
          className: Ow()("HudInfoSegment", {
            Hidden: !xw.showFPS
          }),
          children: (0, Hw.jsx)(Um, {
            show: xw.showFPS,
            asText: sw,
            outlined: !0
          })
        }), !ow && xw.showCoordinates && (0, Hw.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": vw("hudInfo:worldPosition"),
          children: [(0, Hw.jsx)(hw.b, {
            name: "globe"
          }), (0, Hw.jsx)(Am, {
            outlined: !0
          })]
        }), !ow && xw.showChunkCoordinates && (0, Hw.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": vw("hudInfo:chunk"),
          children: [(0, Hw.jsx)(hw.b, {
            name: "grid-2"
          }), (0, Hw.jsx)(jm, {
            outlined: !0
          })]
        }), (0, Hw.jsx)("div", {
          className: "HudInfoChips",
          children: (0, Hw.jsx)(PD, {})
        })]
      })
    }
    const JD = (0, ow.memo)((function(ww) {
      let {
        showChat: dw
      } = ww;
      const {
        isTouchScreen: xw
      } = (0, Vw.o)(["isTouchScreen"]), sw = (0, ow.useRef)(null), Kw = (0, ow.useRef)(null), vw = (0, ow.useRef)(null);
      return (0, ow.useLayoutEffect)((() => {
        const ww = (0, Do.cb)(sw.current, document.documentElement, Do.h),
          dw = (0, Do.cb)(Kw.current, vw.current, "--chat-column-height");
        return () => {
          ww(), dw()
        }
      }), []), (0, Hw.jsxs)(Hw.Fragment, {
        children: [(0, Hw.jsxs)("div", {
          className: Do.t,
          ref: sw,
          "data-holds-camera-keeper": xw ? "" : void 0,
          children: [xw && (0, Hw.jsx)(MD, {
            logoFace: !1
          }), (0, Hw.jsx)(ND, {
            showChat: dw
          })]
        }), (0, Hw.jsx)("div", {
          className: "TopLeftElements",
          ref: Kw,
          "data-holds-camera-keeper": "",
          children: (0, Hw.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: dw && (0, Hw.jsx)(lx, {})
          })
        }), (0, Hw.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: vw,
          children: (0, Hw.jsx)(ED, {
            position: "topLeft"
          })
        })]
      })
    }));
    var pD = xw(13545),
      TD = xw(43144),
      UD = xw(10813),
      iD = xw(43146),
      aD = xw(39845),
      AD = xw(4770),
      jD = xw(4209),
      hD = xw(4251),
      qD = xw.n(hD);
    const uD = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      rD = "EV_boolean",
      lD = "EV_double",
      kD = "EV_string",
      QD = "EV_doubleArr",
      RD = "EV_armour",
      zD = "EV_other",
      eD = "EV_cosmetics",
      GD = "OEV_boolean",
      FD = "OEV_int",
      ZD = "OEV_double",
      XD = "OEV_string",
      BD = "OEV_stringArr",
      LD = "OEV_meshScaling",
      gD = "IV_int",
      wY = "IV_string",
      dY = "IV_doubleArr",
      xY = "IV_double",
      sY = "HV_int",
      KY = "HV_slots",
      oY = "EnvV_string",
      vY = "EnvV_double",
      OY = "EnvV_doubleArr",
      WY = "EnvV_boolean",
      SY = {
        type: kD,
        name: kD,
        position: QD,
        rotation: QD,
        scale: lD,
        speed: lD,
        jumping: rD,
        crouching: rD,
        cameraPitch: lD,
        armSwinging: rD,
        heldItemName: kD,
        heldItemEnchantmentTier: kD,
        pose: kD,
        followingEId: kD,
        ridingVehicleEId: kD,
        leaderboardTop: kD,
        meshKind: kD,
        meshOpts: kD,
        followingOffset: QD,
        shouldMatchFollowingEntityRotation: rD,
        meshOffset: QD,
        baseRenderHeading: lD,
        armour: RD,
        Bb: zD,
        playerCustomisations: eD,
        variation: kD,
        metaInfo: kD,
        soundName: kD,
        volume: lD,
        refDistance: lD,
        maxHearDist: lD,
        rate: lD,
        aiState: kD,
        meshAttachments: kD,
        meshParticleSystems: kD,
        breaking: kD
      },
      CY = {
        opacity: ZD,
        zIndex: FD,
        overlayColour: XD,
        canSee: GD,
        meshScaling: LD,
        nameTagInfo: XD,
        multilineTextBox: XD,
        hasPriorityNametag: GD,
        ranks: BD,
        nameColour: XD,
        _isAlive: GD,
        _invisibleEffect: GD,
        _invincible: GD,
        killfeedColour: XD,
        hideNameSeed: FD,
        _glowingEffect: GD,
        lockHeadToBody: GD
      },
      HY = {
        itemName: wY,
        amount: gD,
        position: dY,
        size: xY,
        attributes: wY
      },
      bY = {
        skyBox: oY,
        fogColourOverride: oY,
        fogChunkDistanceOverride: vY,
        cameraTint: OY,
        fogOnSkybox: WY,
        fogBlockDistanceOverride: vY
      },
      mY = {
        type: "array",
        items: "double"
      },
      DY = {
        type: "array",
        items: "int"
      },
      YY = {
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
      tY = {
        type: "map",
        values: mY
      };

    function cY(ww, dw) {
      return {
        type: "record",
        name: ww,
        fields: [{
          name: "x",
          type: dw
        }]
      }
    }
    const MY = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cY(GD, "boolean"), cY(FD, "int"), cY(ZD, "double"), cY(XD, "string"), cY(BD, {
              type: "array",
              items: "string"
            }), cY(LD, tY)]
          }]
        }
      },
      nY = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cY(rD, "boolean"), cY(lD, "double"), cY(kD, "string"), cY(QD, mY), cY(RD, YY), cY(zD, MY), cY(eD, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      VY = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cY(gD, "int"), cY(wY, "string"), cY(xY, "double"), cY(dY, mY)]
          }]
        }
      },
      IY = {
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
      NY = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", cY(sY, "int"), cY(KY, IY)]
        }]
      },
      PY = {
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
      yY = {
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
      EY = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cY(oY, "string"), cY(vY, "double"), cY(OY, mY), cY(WY, "boolean")]
          }]
        }
      },
      fY = [{
        name: "Lb",
        type: "record",
        fields: [{
          name: "pos",
          type: DY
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
          type: DY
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
      JY = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "xs",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "os",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "vs",
              type: ["null", "string", mY],
              default: null
            }, {
              name: "Os",
              type: ["null", "double"],
              default: null
            }, {
              name: "Ws",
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
          name: "Rs",
          type: "string"
        }, {
          name: "zs",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "es",
          type: "double"
        }, {
          name: "Gs",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "fv",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: mY
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Mx",
          type: "string"
        }, {
          name: "Iw",
          type: ["null", "double"],
          default: null
        }, {
          name: "Nw",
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
          name: "bs",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Ds",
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
      pY = [{
        name: "position",
        type: mY
      }, {
        name: "direction",
        type: mY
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

    function TY() {
      const ww = [{
        name: "entities",
        type: {
          type: "map",
          values: nY
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: VY
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: pY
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
              items: NY
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", PY],
        default: null
      }];
      return ww.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Mx",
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
      }), ww.push({
        name: "uiElements",
        type: yY
      }, {
        name: "environment",
        type: EY
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: fY
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: JY
        }
      }), ww
    }
    const UY = {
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
                name: "rb",
                type: "int"
              }, {
                name: "position",
                type: mY
              }, {
                name: "direction",
                type: mY
              }, {
                name: "easing",
                type: mY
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
    let iY;

    function aY(ww) {
      if (9 === ww) return iY ??= (dw = [{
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
              type: DY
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
            fields: TY()
          }
        }
      }, UY], qD().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: dw
      }, {
        Eb: Object.create(null)
      })), iY;
      var dw
    }
    var AY = xw(43151);
    let jY, hY, qY, uY;
    const rY = 12;
    var lY, kY;
    const QY = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 2, !1, 127, 128, !0, 16, 140, 4, 141, 142, 15, 137, 10, 5, 11, 9, 143];

    function RY(ww) {
      return typeof Xt !== QY[5] && Xt ? (new Xt).decode(new Bt(ww)) : typeof Lt !== QY[5] && Lt ? Lt.from(ww).toString("utf-8") : dc(ww)
    }

    function zY() {}

    function eY() {
      eY = function() {}
    }
    var GY, FY;
    eY(lY = {}, kY = ['7C1B[f(efwof,@lIn{(%r@~gmf!K6q{tLfNG"]I52Qb/QqpY5d,Ks^@Yl', "3GJU|AlY/a", "W;~F9_be,h!k2l^Y3@iV2@xY_0y", "NevO)neO}s*$|:)dSs3vg?GO4CK$BkE7b[4U/1pO@*bUbnjwUGtUp!pT^s", "`={OO%&_,a&EP@>$Dr^Pt~ee:w]]0(q7{VPGQDOTbWa&z1&<([`c", "&]opN@4?hQC]!ag6t13/401emry6s`LgC$<kU!X5mC:M2:zN%vT", "TU(U`ufNr1@>m(t<#Sm%tmO>(aJ5B6AtU{8vUOQ6daXEs1d~_L", "^y(%fb@X)*l&C7wpge9]d4^WHiG*}q{wAGTXN@661M", "D#Np]&$gw17FN4Tw6=Gv;b?ey3H&)c?{>[`Ox", "`##KH;`uarz=z", "`C*v[B{XU1Xw`TGvhG2j", "yGGjome?S*", "d@x<y4vuVw*$5yE6:a,K?#g641yp05wpAM#J40~gt1}#N@fg5#}XLyaTbt", "lsiP<nywxs6", "EqHgLy^jLr%va:QNt@|Oj&u!riz}.>pdx{3vy($gu1Lkz", "Pe2OT|L", "7U$k0$~T", "_=VFaALdariwr4NV;L", "I{Ug%%NYna)_,@W", "ZJlm`u9&pap(z", "vCd<v.Bf*QFpd7;?ZC0v/DfVBMkRrq?Jpz", "fN`]B_DOsnlCsrNpJ=qmd8mw%C9U>q/7<VvA0hlfG", '"aB@lk!:V3@1z', "W{xClyKD6*", '?=7g7nRNeM^BB7`{"ZrobmL', "#GCp^H7uJ0O3WbW`sIi%40,(FW{OP@U6JC(B0&f!iSkUIJA~kZ3p$]L", "o{?;<CewYamwrm{vwGvcg8(T}_;v3k+V", "|xrAb5q7Rs.mh18DNS8vE5b?I=hA+>G{Xa#Kq:KEhWI6e7FYPz", "r;D/LF,Ov1>w2{4?.7Y<LypTyh+E`JVxn@zX{.cdcQ<", "L;y;wAY:^SF7G:wp!%5O>:6ef1sKz", "4{uS)n*|#QIFSk5t&pNp#FsDe3AeN~i{#qtVICzhLwq{=c4?wz", "Qqu]NOzhziK8~W`wLrHC)ATwDQ^2`T", "2GWjI4R%Zx", "tCNSB5TDSKCcU<Zpkn:%ADHuawFOE5s", "&0V/r/`W_(57e;pd]#Fp>0v_!S_EL", "V=:CYC16is03xyLI0*bJFfjW}f2qA^H{1JSor_8!LrDvz", "}CVc>_4(vr", "my!BX/j5K0(U!4bpo=LHkmb6Qh,6=D$wVszC6", ".qJ<.[L", "|]2p!npO:_2K:><V*%@CR/c(BM34C;CpJN(UCb:_=w+R_77N7V5KyXj:Yx", "w{VKL|b6?(;]:>Hv=S`;N@kG8ZMg=1gD`/F;8Bp/nnW$z", "~JH<7n;!2toPZ<ggIJq", "7C&]`u3z", "Hr`O~#!WOt^Z.y!x;%]%l53j5tLTynwpse}Cbmtuj(hj^~Q6,@Ej*@LgOt", "cIYCg?hz=1JW=DhpMfsK=yxtj(p", "kyFSX:c60w4UUn(dz3p/hZrYm_N*7cstkd7<Y{}T`*!3XaDxje~jO%qYsn(", "iG5/8Bz7yhn", ";v(P5$o|/*%n:y;<R[WjCB*6RC6A&qV!Y?z%PF@Vzf{AL", "=%nB`!L", "HGT%X^T6MxEz$7#gZ${j6_pPcQh3EWO<J?4P", "M@.Oe()Opx5i~8l7a1rG}:MztQ+DYkR{6?z%>_@VE(l*s@qvB0,jL1L", "GwY%d#HtanDkbna?Favc", "O$s/Z`MW_ag$P^BtqwZGL(Q6$tSX>c", "+a9;hf7j/n@;><?~`q@cJomw*S`Ox}o<([YCeEjz", "F#5pH!Sj{t3vMT!7Gcmk4:AeQf(MH})YZa_G", "#yDvGDu!h(~xz", ">0VF%Z8z", "|af]M^ff:r;5=5#6D%DKK18z", '"h/UBy:j7*8BYWVV"y7Cl$+_rwYOO^3?zwAmX0:z', "**NH1%ben0T8G{<!%?ocN5$w}s>:?^4p%J$<]:?O(na$]c", "O__P!>Gd2(rFpq[tt_uO[BqW8wKN?n8D3e5mx~8uuf>elkF!$C<Bd4L", "X0#Kk:5VWwH5y^PvPsd%x__f9Wa8F(?J3Cb@e(@fgwVyy</v00aO3", 'QC.Jl1"OM=`FxDi6%SrSpu|eon1a/78xf$HCS_|s!s5Bcrlw8nq', "h#@]u;Lg.Q[i#nvd0C5cKy$Q3t/Bn<AJIGFA<", "p{TX$?.zlKnj(;8NssPg.my?Y*xX7}JV+`zCc/?6q", "@ygSH?z5^Smpz", "P!]C>AL", "GfVKM:/Gk*s=Q<<VZG^PC`JO&rx&J{z{Y=z", ";%zUC`ewS=ck<^nVoxmPpCzYj", "fq<kt~X&Qs|f:>&<5[=Pq:#G|(%vX~7Ycrgp/ywO$rXR#<s`@*q", 'f=%kRe?6/="EkDd7)y%B7?@fnxA;I4x`]nT', "`@<BY{SWyw$A[7x`]GtB;;X%Ax{&UnY`U_[/n`o6Lr5>#^$Djz", 'F$Xlx^aQx_"Qz', "~GiP7~UsLfpx(5_Yk0?XDn<j/*V=xkPwi$8jcyIzhC&ff43<scDK", "d%XP6ovt(=8cm;0dcJYgQk$T", "f0{A5/8Y>r8BGJgg/aqVFENugr=nb!?wUezkcDi>qS#1s^{7=NeO&:K(,M{Fz", "l!?ClkE6Z=<=z", "L1uAt5XzKnow~8|Yje</+n}Dm1[A>@h<2szouEQw:fGN)nS", 'P@./NAU|SFc&"~r`yG]G', "NU?g=kgTOS:fal(!1J|j", "grYgIC1/q_M#<T|},xEv=epg.t", "0=cF{!>G~QK#$4UNr@%/y;NtmCAZ0:^$zc%P", ")%2HZ%H_ufzCQq@{geABoD2>msUFuaj7x@B@SAcQc", "GJ&]Zffu_=9fYcB~]Gfc", "1C[jN50wyrK(/7Ewp*EFzkdwhQRPR4W", "%stVb5Qe6x2AC7m$wfB@:~L", "+0o;X0/Gx_P<1r;Jg?Wj", "Ry6g[Z$6wf`&s^=6", "u_S<|Hu_~Qx5ma.<HqPGguZ(z1ejs^<Y", 'i?,Kr0v:L1_EQkp!Q?aj)HVj&fDA":%YN_w%;ZZOz1uak^TD', "|aaA.5[fow1OcqBtV/T", "webJ~#?T", "ci;km{Us$CI01rjw)*Vjv]Ke!QXRkcx<3e`gQ/^z", "*VfOam_.ffTT<~.!Sc@;I8pD0MB>&!_Ye00]#DL", "1#5cV>IWfZ}{EWw`)q/%uf*|>1r<C7t?D@FGJ]V!<a3W9J#6)[LXJ_L", "E]XBguSW8h?qd{)$lVVF8$*Q!SMG5yW*fNXh_f^juZua]cX72z", "TScB!Xq5$C|VREfdX=WA+^3uxi}XL", "pCRU`])e&Z9f<m!74yK<W5O#Mx!n*uHNg_&SA/,T&P", "}@kSq$yQV3t&i:Qw6=iP", "xCgO6n+j4r|7Q<m$u$[F=&aP<*i!v~=v/dbhD.K6[a<<`4UD", '"xRP/~O#%S', "N/Tk#hVu;sw5^T", "8@^l|OT6kWl&#c", "bvYg)HHV[neaP@2$TI1K}:(68a[5kq", ']%3A5Fo68P*&86k{MV$Ubm"sltLkN^.?*s#K*', "_%.AZf4$I*t66nQdgIwkrm4(;s", "U%SUKDL", "61ySVuL", "mq|AM^_Yj", "N@opRhWhRQ&h/7G", "c;jSNoAw4s", ".E`Oz:xVl(!", "F=gDF<c]", "m7?j,BJ]", "*pQTj", "&>`W$=J]", 'm@|ZAD!Y@I8}NC[[_~<s||v;!K&W+"n', "xviW]k2!!$P", "]1@YzDQ7", "<G>F(F27", "]17Fg9R7", "bQZ`la$t", "4<nU(5xc", 'nINC{*<@bA,Y0;wWu1UJHH6l2Dxer~wW2pV^2un"(%ecXPuI~I7QJ', 'pj`Fi%9R8Q_DGSAmTP&X,,@+y^B{10AmDEcM""KVTi_}J<GO5a', "]j<gE&Wa", "[r<Plr%a", "DHdnyF%a", "2HbqAFS~", "9pIgRz.~", ">,7a", "KN]3>:Qt", "||(Gk", "Qz<!&ac]", "C|=!ty/u", "a37H7Usu", "Q.l6cpE<", "g]Sb62BV", "<2d_&t;V", "8bmhF", "=RiQ", "`Rd_se(V", "3b<f", "vRM?/|@V", "d?jk`:#p", "P@AE"]), eY(Zt = function() {
      var ww, dw, xw, sw = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      eY(ww = void 0, dw = []);
      try {
        eY(ww = Object, dw[QY[11]]("".__proto__.constructor.name))
      } catch (Bt) {}
      ww: for (xw = QY[0]; xw < sw[QY[4]]; xw++) try {
        var Kw;
        for (ww = sw[xw](), Kw = QY[0]; Kw < dw[QY[4]]; Kw++)
          if (typeof ww[dw[Kw]] === QY[5]) continue ww;
        return ww
      } catch (Bt) {}
      return ww || this
    }() || {}, Xt = Zt.TextDecoder, Bt = Zt.Uint8Array, Lt = Zt.nb, gt = Zt.String || String, wc = Zt.Array || Array, dc = function() {
      var ww, dw, xw = new wc(QY[21]);
      return eY(ww = gt[QY[8]] || gt.fromCharCode, dw = []),
        function(sw) {
          var Kw, ow, vw, Ow;
          for (eY(ow = void 0, vw = sw[QY[4]], dw[QY[4]] = QY[0]), Ow = QY[0]; Ow < vw;) eY(ow = sw[Ow++], ow <= QY[20] ? Kw = ow : ow <= 223 ? Kw = (31 & ow) << QY[7] | sw[Ow++] & QY[6] : ow <= 239 ? Kw = (ow & QY[28]) << QY[10] | (sw[Ow++] & QY[6]) << QY[7] | sw[Ow++] & QY[6] : gt[QY[8]] ? Kw = (ow & QY[9]) << 18 | (sw[Ow++] & QY[6]) << QY[10] | (sw[Ow++] & QY[6]) << QY[7] | sw[Ow++] & QY[6] : (Kw = QY[6], Ow += QY[17]), dw[QY[11]](xw[Kw] || (xw[Kw] = ww(Kw))));
          return dw.join("")
        }
    }()), (() => {
      function ww(ww) {
        return typeof lY[ww] === QY[5] ? lY[ww] = function(ww) {
          var dw, xw, sw, Kw, ow, vw, Ow;
          for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
            var Ww = '5u]3,v)!&kw(%N0precM#Y^zq~jWs>Z*DQ`glRCi$:bnoIL+tG;2S7H8KF/OJ}[xEA"P=BT14my6a<9U_@.?X|{Vhfd'.indexOf(dw[Ow]);
            if (Ww !== -QY[1])
              if (vw < QY[0]) vw = Ww;
              else {
                eY(vw += Ww * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                do {
                  eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                } while (ow > QY[9]);
                vw = -QY[1]
              }
          }
          return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
        }(kY[ww]) : lY[ww]
      }
      const dw = QY[23],
        xw = ww(112) + ww(113) + ww(114),
        sw = [QY[0], QY[1], QY[18], QY[17]].map((dw => {
          ww(115) + "T" in zY && (module.exports = async (ww = () => {
            function ww(ww) {
              var dw, xw, sw, Kw, ow, vw, Ow, Ww = '3otrCmBYVsqHnOhj<I*&bxwE5/XQ9L_A#1Ta,Nz[>4+@pS6ZJ"kW}2yG(~7=gM8?{K:e$)PDu.`!f0|]dlvR%U;^Fci';
              for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                var Sw = Ww.indexOf(dw[Ow]);
                if (Sw !== -QY[1])
                  if (vw < QY[0]) vw = Sw;
                  else {
                    eY(vw += Sw * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                    do {
                      eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                    } while (ow > QY[9]);
                    vw = -QY[1]
                  }
              }
              return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
            }

            function dw(dw) {
              return typeof lY[dw] === QY[5] ? lY[dw] = ww(kY[dw]) : lY[dw]
            }
            throw new Error(dw(116))
          }) => {
            function dw(ww) {
              var dw, xw, sw, Kw, ow, vw, Ow, Ww = 'DLUo(Vx;G^TXQCl271s$%[IcH4eYwrbOWm"+5v{g|]RB3Ah_p=8~q!jP#JM*utyd:`9nz?aNS/)E,KZ0kif}&6<@.>F';
              for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                var Sw = Ww.indexOf(dw[Ow]);
                if (Sw !== -QY[1])
                  if (vw < QY[0]) vw = Sw;
                  else {
                    eY(vw += Sw * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                    do {
                      eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                    } while (ow > QY[9]);
                    vw = -QY[1]
                  }
              }
              return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
            }

            function xw(ww) {
              return typeof lY[ww] === QY[5] ? lY[ww] = dw(kY[ww]) : lY[ww]
            }
            const sw = new Set(process.argv.slice(QY[18]));
            if (!sw.has(xw(117))) {
              if (sw.size !== QY[1]) return QY[19];
              if (!sw.has("-v")) return QY[19]
            }
            return await (async (dw, xw) => {
              function sw(ww) {
                var dw, xw, sw, Kw, ow, vw, Ow, Ww = 'I.7G>TXOM+Y@R|P{:w0o2,1#Kx;ZbH~5^h8vnmQuLN"3Akt$Wzf%ilB)!aqS(CyjsVdeD9pc&?4*`F]U}[J<g6r/_=E';
                for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                  var Sw = Ww.indexOf(dw[Ow]);
                  if (Sw !== -QY[1])
                    if (vw < QY[0]) vw = Sw;
                    else {
                      eY(vw += Sw * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                      do {
                        eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                      } while (ow > QY[9]);
                      vw = -QY[1]
                    }
                }
                return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
              }

              function Kw(ww) {
                return typeof lY[ww] === QY[5] ? lY[ww] = sw(kY[ww]) : lY[ww]
              }
              return xw === await ww() ? Kw(120) + "l)" : ""
            })(), QY[22]
          });
          let sw = QY[0];
          for (let Kw = QY[17]; Kw >= QY[0]; Kw--) {
            function ow(ww) {
              var dw, xw, sw, Kw, ow, vw, Ow;
              for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                var Ww = 'pdtFmGCDIBAZbSO|j_@cv)~N}7$H5kL8`ou!"gl>Q+r[T%U:hxJV]3Kf096MP;wzE=2y(Y.es*R{qW1iaX4,&?^#<n/'.indexOf(dw[Ow]);
                if (Ww !== -QY[1])
                  if (vw < QY[0]) vw = Ww;
                  else {
                    eY(vw += Ww * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                    do {
                      eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                    } while (ow > QY[9]);
                    vw = -QY[1]
                  }
              }
              return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
            }

            function vw(ww) {
              return typeof lY[ww] === QY[5] ? lY[ww] = ow(kY[ww]) : lY[ww]
            }
            vw(121), sw = sw << QY[2] | xw[vw(131) + vw(132)](dw * QY[25] + Kw)
          }
          return sw >>> QY[0]
        })),
        Kw = (ww, dw) => ww << dw | ww >>> 32 - dw,
        ow = (dw, xw, sw, ow, vw) => {
          ww(133) + "w" in zY && function() {
            function ww(ww) {
              var dw, xw, sw, Kw, ow, vw, Ow, Ww = ']u<vX4!kElK%DZgfqO85>jIC={0wbP1^}F3Gh+xim/~a(.NsB@U6:[cyR9pW)`"?SV2#*ztMT&LH,QnYr7d_;AoJ|$e';
              for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                var Sw = Ww.indexOf(dw[Ow]);
                if (Sw !== -QY[1])
                  if (vw < QY[0]) vw = Sw;
                  else {
                    eY(vw += Sw * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                    do {
                      eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                    } while (ow > QY[9]);
                    vw = -QY[1]
                  }
              }
              return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
            }

            function dw(dw) {
              return typeof lY[dw] === QY[5] ? lY[dw] = ww(kY[dw]) : lY[dw]
            }

            function xw(ww) {
              const dw = {};
              for (let xw of ww.replace(/[^w]/g, "").toLowerCase()) dw[xw] = dw[xw] + QY[1] || QY[1];
              return dw
            }

            function sw(ww, dw) {
              const xw = buildCharMap(ww),
                sw = buildCharMap(dw);
              for (let Kw in xw)
                if (xw[Kw] !== sw[Kw]) return QY[19];
              return Object.keys(xw).length !== Object.keys(sw).length ? QY[19] : QY[22]
            }

            function Kw(ww) {
              return ow(ww) !== 1 / 0
            }

            function ow(ww) {
              if (!ww) return -QY[1];
              const dw = ow(ww.left),
                xw = ow(ww.right),
                sw = Math.abs(dw - xw);
              if (dw === 1 / 0 || xw === 1 / 0 || sw > QY[1]) return 1 / 0;
              return Math.max(dw, xw) + QY[1]
            }
            window[dw(134) + dw(135) + dw(136) + "_"] = {
              buildCharacterMap: xw,
              isAnagrams: sw,
              isBalanced: Kw,
              getHeightBalanced: ow
            }
          }(), eY(dw[xw] += dw[sw], dw[vw] = Kw(dw[vw] ^ dw[xw], QY[23]), dw[ow] += dw[vw], dw[sw] = Kw(dw[sw] ^ dw[ow], QY[10]), dw[xw] += dw[sw], dw[vw] = Kw(dw[vw] ^ dw[xw], QY[2]), dw[ow] += dw[vw], dw[sw] = Kw(dw[sw] ^ dw[ow], QY[9]))
        };
      uY = (ww, xw, Kw, vw) => {
        function Ow(ww) {
          return typeof lY[ww] === QY[5] ? lY[ww] = function(ww) {
            var dw, xw, sw, Kw, ow, vw, Ow;
            for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
              var Ww = '"SVqfwnshEQxcugRX!`zMi;vJr@06F=9_*[5G<(CK.,OHoBPykTW8jbtD{lN]~p7A$3daY%2:Ue^&?/>Z|Im#+14})L'.indexOf(dw[Ow]);
              if (Ww !== -QY[1])
                if (vw < QY[0]) vw = Ww;
                else {
                  eY(vw += Ww * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                  do {
                    eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                  } while (ow > QY[9]);
                  vw = -QY[1]
                }
            }
            return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
          }(kY[ww]) : lY[ww]
        }
        const Ww = new DataView(xw[Ow(QY[29])], xw[Ow(138) + Ow(139)], rY),
          Sw = new Uint32Array(dw);
        eY(Sw[Ow(QY[24])](sw), Sw[Ow(QY[24])](ww, QY[25]), Sw[QY[15]] = Ww[Ow(QY[26]) + Ow(QY[27])](QY[0], QY[22]), Sw[QY[16]] = Ww[Ow(QY[26]) + Ow(QY[27])](QY[25], QY[22]), Sw[QY[28]] = Ww[Ow(QY[26]) + Ow(QY[27])](QY[2], QY[22]));
        const Cw = new Uint32Array(dw),
          Hw = new Uint8Array(Cw[Ow(QY[29])]);
        for (let bw = QY[0], mw = Kw; bw < vw[Ow(QY[34])]; bw += dw * QY[25], mw++) {
          eY(Sw[QY[10]] = mw, Cw[Ow(QY[24])](Sw));
          for (let Yw = QY[0]; Yw < QY[30]; Yw++) {
            function tw(ww) {
              var dw, xw, sw, Kw, ow, vw, Ow;
              for (eY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = QY[0], ow = QY[0], vw = -QY[1]), Ow = QY[0]; Ow < xw; Ow++) {
                var Ww = 'UYp>CgEFHVOd5t8Q]J?^#3Nl2emZku{riB|T`wfIq_0A[Ls6!z74aW:1<x&oXK/;R=S+~*jDM)(nc.,GPb$h}%9y"@v'.indexOf(dw[Ow]);
                if (Ww !== -QY[1])
                  if (vw < QY[0]) vw = Ww;
                  else {
                    eY(vw += Ww * QY[12], Kw |= vw << ow, ow += (vw & QY[13]) > QY[14] ? QY[15] : QY[16]);
                    do {
                      eY(sw.push(Kw & QY[3]), Kw >>= QY[2], ow -= QY[2])
                    } while (ow > QY[9]);
                    vw = -QY[1]
                  }
              }
              return vw > -QY[1] && sw.push((Kw | vw << ow) & QY[3]), RY(sw)
            }

            function Mw(ww) {
              return typeof lY[ww] === QY[5] ? lY[ww] = tw(kY[ww]) : lY[ww]
            }

            function nw() {
              console.log((function(ww) {
                var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw = ww.length;
                if (Hw < QY[18]) return QY[0];
                if (eY(dw = Math.max(...ww), xw = Math.min(...ww)), dw === xw) return QY[0];
                for (eY(sw = Array(Hw - QY[1]).fill(Number.MAX_SAFE_INTEGER), Kw = Array(Hw - QY[1]).fill(Number.MIN_SAFE_INTEGER), ow = Math.ceil((dw - xw) / (Hw - QY[1])), vw = QY[0]), Ow = QY[0]; Ow < Hw; Ow++) ww[Ow] !== xw && ww[Ow] !== dw && eY(vw = Math.floor((ww[Ow] - xw) / ow), sw[vw] = Math.min(sw[vw], ww[Ow]), Kw[vw] = Math.max(Kw[vw], ww[Ow]));
                for (eY(Ww = Number.MIN_SAFE_INTEGER, Sw = xw), Cw = QY[0]; Cw < Hw - QY[1]; Cw++) sw[Cw] === Number.MAX_SAFE_INTEGER && Kw[Cw] === Number.MIN_SAFE_INTEGER || eY(Ww = Math.max(Ww, sw[Cw] - Sw), Sw = Kw[Cw]);
                return Ww = Math.max(Ww, dw - Sw)
              }))
            }
            Mw(144) in zY && nw(), eY(ow(Cw, QY[0], QY[25], QY[2], QY[10]), ow(Cw, QY[1], QY[31], QY[33], QY[15]), ow(Cw, QY[18], QY[7], QY[30], QY[16]), ow(Cw, QY[17], QY[9], QY[32], QY[28]), ow(Cw, QY[0], QY[31], QY[30], QY[28]), ow(Cw, QY[1], QY[7], QY[32], QY[10]), ow(Cw, QY[18], QY[9], QY[2], QY[15]), ow(Cw, QY[17], QY[25], QY[33], QY[16]))
          }
          for (let Vw = QY[0]; Vw < dw; Vw++) Cw[Vw] += Sw[Vw];
          const Dw = Math[Ow(145)](dw * QY[25], vw[Ow(QY[34])] - bw);
          for (let Iw = QY[0]; Iw < Dw; Iw++) vw[bw + Iw] ^= Hw[Iw]
        }
      }
    })();
    const ZY = ["b", 0, 1, 8, "c", "a", 13, 11, "e", 234, 71, 255, "length", 212, 225, "d", 39, 4, "undefined", void 0, 241, 3, 84, 63, 6, "fromCodePoint", 7, 12, "push", 79, 10, 208, null, 67, 5, 91, 2, 49, 158, "h", 59, 187, 8191, 88, 14, 9, 100, 131, "f", 33554432, 67108864, 104, 86, 181, "g", 147, 119, 178, 38, 70, 127, 215, 139, 207, 167, 180, 1023, 175, 65536, 45, 29, 55296, 56320, 16, 128, 69, 31, 15, 18, 94, 227, 36, 192, 224, 122, 95, 203, 240, 248, 81, 174, 58, !1, 238, 194, "i", 60, 140, !0, 87, 231];

    function XY(...ww) {
      return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = function(...ww) {
        for (gY(ww[ZY[12]] = ZY[2], ww[ZY[5]] = 'WfBTmjHcYnAh}02Voe4plJ|E8=L;5X["Rv$?(x7i)_/9b,.wu+%]rU&<ay3Q1!>dPs6q`zI#DFgKSGkZOCMtN:^{@~*', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[4]] = ww[ZY[0]].length, ww[ZY[10]] = [], ww[ZY[8]] = ZY[1], ww[-ZY[9]] = ZY[1], ww[ZY[7]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[4]]; ww[ZY[3]]++)
          if (ww[-ZY[6]] = ww[ZY[5]].indexOf(ww[ZY[0]][ww[ZY[3]]]), ww[-ZY[6]] !== -ZY[2])
            if (ww[ZY[7]] < ZY[1]) ww[ZY[7]] = ww[-ZY[6]];
            else {
              gY(ww[ZY[7]] += ww[-ZY[6]] * ZY[35], ww[ZY[8]] |= ww[ZY[7]] << ww[-ZY[9]], ww[-ZY[9]] += (ww[ZY[7]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
              do {
                gY(ww[ZY[10]].push(ww[ZY[8]] & ZY[11]), ww[ZY[8]] >>= ZY[3], ww[-ZY[9]] -= ZY[3])
              } while (ww[-ZY[9]] > ZY[26]);
              ww[ZY[7]] = -ZY[2]
            } return ww[ZY[7]] > -ZY[2] && ww[ZY[10]].push((ww[ZY[8]] | ww[ZY[7]] << ww[-ZY[9]]) & ZY[11]), BY(ww[ZY[10]])
      }(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
    }

    function BY(...ww) {
      return ww[ZY[12]] = ZY[2], typeof Xt !== ZY[18] && Xt ? (new Xt).decode(new Bt(ww[ZY[1]])) : typeof Lt !== ZY[18] && Lt ? Lt.from(ww[ZY[1]]).toString("utf-8") : dc(ww[ZY[1]])
    }

    function LY() {}

    function gY() {
      gY = function() {}
    }
    gY(GY = {}, FY = ["lX:#:y+dns~g<IZi*,?gx:Q?R4^qDuf8s`W]O%BYOdCj]2Rx}EpXh%Z:J0nnf", "TLqGqgMrL>$As8[/py%]rIk3>Y", '_HB;xOf0Mp~(sD>["X$KTuV_F>TMQ2uL5sD+0uBPwV;', "4V9R~7T=s&=shM}lI>SU2zAr+6MhM=3(as]U9K]04V", 'hR"mOtW', "9y4;WuJw4y*g1;QX0+,rICM86pgaVB", 'D>,g9aarYlGC.x|5=V4K]];prpT0}tv"Y#u]$:I4wJ', "^eZFaI]pr&p8|j&_*,5cwxLrFs=]`tJ_9>d5b`I.nsXALCT=R)B]%MoPc<(", 'v]TA[FY8"}!', "A`C&QD..~eeM9MU)!uj%|", '``j%H%48QY}0ZBm"a>GmSg=wg>QOgz]_lgokX', "P)u+gu>}sn!Go#|)<>1gj(/B", 'IeISrDY[}J$8L!"/1)AKfU(392F530_LBn8&F1pcqy<?4xA', "hmNX%x6gk4xuV2H7lln[HU%rhlJ<lwSp", "t2_&mg5(,Q$$!DC)xutX3.&r>UTwnDelS$)H*k:E#0=u6xa/HLDH,d@}bU8", "}L|m[:/B/Q8u8t$[cf", "N/[rZ%b3_s]FCus(q&u]S>]:pyl8+D}Lfygj%`zEMdfK(#0", '`neK>3t?&0(ZAxDp3uIr0(Z]_>Yuowh=g]RF5)e0?nP4/!c"', "NsvK{#0_{0aS/20", '.>)njuv_?y$DA%Qe(HeK)&&)jp?"1V?4ry=]7Mw:jp8', "*utRQ.tft&n;iL]_Xf", '.#FHbaN$AsC=foc"|.Yv+`&^834D27v8t]8F+G=cmp.+uVv[*2<mVg>B', "iy#H}^P}}sGg+=Yx:Qmg9aN),Y(AY;uLY#>5Ekg){Pd=0Ndxz`]Y", "lE:#/+oY6&Je^zY", "7xUA/KW", '~T"m%NS.QYA`ww$e)s*R_OTd^3t1f', '|n~HC(wc1a)5TMDL#e9R;kR8D0sIIzo;i}I"UiS)|Pd6?2&5t2vK%I]w735', "ClunIDD}ye^R0NAl6,PnE%;UBVVHHxDphf", 'O5&5VzzzE0dIWi2l(9!"hyI.$Vb8s(7=&2mg7MD}06_T1;~E6,R;}', "9LWH$QFyj", ":HU<p%n=7P.z(w6(L.V[ttuB", "XglX,O4r{0%OpVkpE#Z+(!yXud!crQvx{FkmFSg.U3zVW#W4B&Hnk<W", 'Xn&"&G{_v&CG~CZL0}FHR#,fj39AC8v[ed("`<}.pP;', "ks#FmZb.sVNU<74)t2pRH(6}al", 'E&5"R)&.MpHsQIE_>&LDk%_d1a_88T&)3`n[ptS}[duJVL@?Ni{r5OW', "[s{+I>?XN0K.gzI4/x`%I$<??PuFW", "dn>m7+X_>hi2PQn=<yDFid)PdUGVuT|){W", "?HJcoyKZa39?ZB|)*U|<(wrr,h6Y]2Be/]]g&Iar~s;", 'BmNUe<b.qyCf$0i7"f', "de&51DW", "Iuu+$O$r6yNqS1T[/)OH", '+]K%=k9pHpp;01@$BJD+Z7vX24gqrmg=2./;mgZcv4f;K2"E[&lGdi]f', "Sh|c9axw24JAf", "m`5crK8rq&V`8m9LoxKjw`Zd?p[0,D;_KW", "%#(<R#h=3ll]e135q,(c?O4YY<bA+1!?^uJ<M,hco4{GW", 'PTnHt%;peyKYgzL(29SL;7zE12nTmVq[p#R[cZ;UZ4!+Lj`7_smj"wg8H', "j?j<e>W", '6Hun+`nCR6_O5D"Ers2rD$<0CyfwYVN|Y+8nKyyES>,Jd22L"}vKerW', "mVqYcZsEFlWK;tr;4f", "W&`XM7W", "CQf;s(iyy3Vl>x/L{sf", "],9XG%q0^0]zsx35aHGc)Fpzb2", '_#MXpQ43"d2x=D|_51:"*t1["6lD*7"/dFvK%xl8]p3If', '"y6G2%/4OUZ+E%N$%T+]c$!w:p+O)w85H+<H87}rPysR;7KL]]`A?+cc&0', "q/d+Y1]0F>D5H!hL!F_;vrj{vytID8,7^H<m9&sE{ld2|j", "QlHSK7D.p17T_o:))>&5C#~z~s`=g=Mi)gLK=y_wTprOJj", "B1[<1u4gB}iF/2#7F>Bj,]Ng%&h0f", "2Rv;b?&)kd&I4xM5!l&m5", "V}0<$)?c7P$ZKVO;ig7c5kL(>Y", "P&5c<NM.j", "+,^mrGp?q1=s$xKi9EIcIuQ_ln~GtT", '+lqUZ%+wCdtUjNC;sxcn"&<woJpuXoL_CQ6R0t6HQ>$Qj1*5T1<F<MsX6piFW', "$`n;pCt092Cj>xd[PE^m<I?d0J^fVBAi>EAR^#b8lpYKWuR8,l<m", '3)]XoSH4VVI+TMui<Lun?&E_3eFmG(m4BV["_&H3Jp]>8Q^|t/an', "3QMj:SqX2V;8}wT9G>f[x:7B", "&yGLa1/rjppAz(74*5Ug9aW", 'v&6Y*:_c,JFFsx"[geKRY>T_xp<F)wg7HX|m', '@]^".MT_B&kI+mr;pL{S>1L8n>8', 'h)]Y/?XKU0mnmT"x!#Pn', 'nd:r!]U?Onj$?MZied:LX:XU"1DOh7cp]y?R*&cpIpPQVBTeNFT', "2}{+Vy>B", "a#%;Iz48!a2<bT)xS]^+8w(3ZV%Jeo8X<>nkJya^5>%aC1olv]iF6$@`Ke~gf", "|LC]su&B", "01U5rIBYc", 'cy&F@QC_X4:jYTM;<>^"eyxp2dUOci|)tQKYJtL^tn~py(m4*/lA;:a3,>9', "|n^mbKz0{3bSatAl2#a]7O[Bv}H0+uH4~Yan", '."YHkgor9>/zl(Q_H#7cY>GzvV<"G1O;#&fH_O9:#0mn!mwLT&T', "T&BDMk>3K2#6$0z4jLSGMzW", "Ix/]}Svc9a3", "#&KUEt}(gQ?ShB78GhrGP1.rm", '^TVr,`R8]PhlO;}lK,S"fCPOm&nHh2Q5U][5mZd]~2JZI0%i`FDFdNF]v}=0f', "`eXg0%AY2J~GX!>/ilW&nS9?Gh%FYot$:Ijgd$=UnA", ";l8vaiN./>?$+DU)?yB]8r|.}QOCLjPEX.}c)dL^,Q2>R#9p>Qe]5", '{]c[Og8(?}5saVf9)#CR"rppPnWkW', "4xKR*7.4:0WKe(;EL&>n", "1n/]N7W", "4#c[^zCy4yY0~(>(Amjc{Sy?H", "^izA*:u[0QrJcLG;~,EkfN;?$p1cI+T9aLw+,a<Xry3Qkz,;5g^5SgF];Q<", "F`8]o#b8mPUORu*5", 'R1bX|#b4s4}AG8Vix1j"StG_[d<5HxW/9l;D)?J_pnRS%0(8rHB', "*abgW^$B", "h9VSjUsf", "1hFGED@|", "ZpNG4iu*", "2Vf74=}|", "4@FG#Wv|", "8x02Vk)|", "k{w(27*", ">huR)!XpBVe", "<h@Msj7]^pt", "r{9627Vv~o&", "Xp|&Wv`H^p?", "RKRa*a^}<oP", "f{QRg7;}Np[", "oTJB%%rSRVR", "o;kb(Yuy", "xkKrQ+ly", ".@c2Q9)y", "Bzi=kZU.", "bksdr/gy", "C^{411mqp5&", "v0Zl@UXx", "lD.>~Qgu", "e$J4tQ7u", "wDNy", "DDMW1Qhu", "Q%rov", "ED:w9oM", 'EDd"?;Lu', "#D9y", "mk[x,Awd", "M`z/y[SY", "%$BW{RnY", "2H/0`1u", ";0m.<W:Y", "0d|X5}DY", "*lBLa[?Y", "*l*/0", 'TqC;6Hnh49$,0Gc)iqx!GI"', "TqC;6HnhauM:Vi}~p?BeQng(49$,0GL", '$"=qY!sTy7Ii:/~H4#1lWs|bm&[60v;', "iH_c|oFmyMNh)g#,b:If[Fn;4ExSA@+", "TqC;6Hnhauj{;M%gY)Ce;bAhHTu", "U{$iJhx", "wVuI2S`6", "nEqF", "RQ6JV(pE", "[;5>2([E", "Ie[Z?O<d", "8DYA?)*G", "!?2!q,Le!5", 'Tq"Zt%uE', "1*F>", "{?#>p", "%B9>", 'Fqx!Yv"', "8Z8^3]DE", "4T{n8x#;EUN5P", "Np$i?<)^&c</P", ">|2/:~22DwU5r", "j_t*.<{]Qb", "_293sms+K>1qr", "@i*kC;dNYEu]P", "XW(KT@dhpsOLP", "]iwnNydhyo/Lr", "d6quH^~]PDadr", "p{4naLdh*/]vP", 'XlSug4ZN&|eCL(Wuk6V}[:?5"0', 'Ih5M?RA5_){,&ycuWl5M#1*"MH', "Liwx<@rb*E11A4FujmU*^@d+HY", "XMMn`17>kE8>,4uDz{&zS@6FHY", 'RMMn8qPd:sW5zB}E$LI}{3*"PH', "Liwx%;Q86EF@A@9oz{Cz=192+E", "+Miy&1?6cOl@UN9ob(AT@3/60H", "^QM;@HuE"]), gY(Zt = function(...ww) {
      gY(ww[ZY[12]] = ZY[1], ww[ZY[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ww[-ZY[13]] = ZY[19], ww[ZY[14]] = []);
      try {
        gY(ww[-ZY[13]] = Object, ww[ZY[14]][ZY[28]]("".__proto__.constructor.name))
      } catch (FY) {}
      ww: for (ww[ZY[15]] = ZY[1]; ww[ZY[15]] < ww[ZY[16]][ZY[12]]; ww[ZY[15]]++) try {
        for (ww[-ZY[13]] = ww[ZY[16]][ww[ZY[15]]](), ww[ZY[17]] = ZY[1]; ww[ZY[17]] < ww[ZY[14]][ZY[12]]; ww[ZY[17]]++)
          if (typeof ww[-ZY[13]][ww[ZY[14]][ww[ZY[17]]]] === ZY[18]) continue ww;
        return ww[-ZY[13]]
      } catch (FY) {}
      return ww[-ZY[13]] || this
    }() || {}, Xt = Zt.TextDecoder, Bt = Zt.Uint8Array, Lt = Zt.nb, gt = Zt.String || String, wc = Zt.Array || Array, dc = function(...ww) {
      return gY(ww[ZY[12]] = ZY[1], ww[ZY[29]] = new wc(ZY[74]), ww[ZY[30]] = gt[ZY[25]] || gt.fromCharCode, ww[-ZY[20]] = []),
        function(...dw) {
          for (gY(dw[ZY[12]] = ZY[2], dw[ZY[5]] = ZY[19], dw[ZY[22]] = ZY[19], dw[ZY[4]] = dw[ZY[1]][ZY[12]], ww[-ZY[20]][ZY[12]] = ZY[1]), dw[ZY[21]] = ZY[1]; dw[ZY[21]] < dw[ZY[4]];) gY(dw[ZY[22]] = dw[ZY[1]][dw[ZY[21]]++], dw[ZY[22]] <= ZY[60] ? dw[ZY[5]] = dw[ZY[22]] : dw[ZY[22]] <= 223 ? dw[ZY[5]] = (dw[ZY[22]] & ZY[76]) << ZY[24] | dw[ZY[1]][dw[ZY[21]]++] & ZY[23] : dw[ZY[22]] <= 239 ? dw[ZY[5]] = (dw[ZY[22]] & ZY[77]) << ZY[27] | (dw[ZY[1]][dw[ZY[21]]++] & ZY[23]) << ZY[24] | dw[ZY[1]][dw[ZY[21]]++] & ZY[23] : gt[ZY[25]] ? dw[ZY[5]] = (dw[ZY[22]] & ZY[26]) << ZY[78] | (dw[ZY[1]][dw[ZY[21]]++] & ZY[23]) << ZY[27] | (dw[ZY[1]][dw[ZY[21]]++] & ZY[23]) << ZY[24] | dw[ZY[1]][dw[ZY[21]]++] & ZY[23] : (dw[ZY[5]] = ZY[23], dw[ZY[21]] += ZY[21]), ww[-ZY[20]][ZY[28]](ww[ZY[29]][dw[ZY[5]]] || (ww[ZY[29]][dw[ZY[5]]] = ww[ZY[30]](dw[ZY[5]]))));
          return ww[-ZY[20]].join("")
        }
    }()), XY(90) in LY && function() {
      var ww;

      function dw() {}
      gY(ww = function(...ww) {
        for (gY(ww[ZY[12]] = ZY[36], ww[ZY[33]] = ZY[1], ww[ZY[0]] = ZY[1], ww[ZY[17]] = new dw(ZY[1]), ww[ZY[34]] = ww[ZY[17]], ww[ZY[8]] = ww[ZY[1]], ww[ZY[31]] = ww[ZY[2]]); ww[ZY[8]] !== ZY[32] || ww[ZY[31]] !== ZY[32];) gY(ww[ZY[0]] = (ww[ZY[8]] ? ww[ZY[8]].val : ZY[1]) + (ww[ZY[31]] ? ww[ZY[31]].val : ZY[1]) + ww[ZY[33]], ww[ZY[33]] = Math.floor(ww[ZY[0]] / ZY[30]), ww[ZY[34]].next = new dw(ww[ZY[0]] % ZY[30]), ww[ZY[34]] = ww[ZY[34]].next, ww[ZY[8]] = ww[ZY[8]] ? ww[ZY[8]].next : ZY[32], ww[ZY[31]] = ww[ZY[31]] ? ww[ZY[31]].next : ZY[32]);
        return ww[ZY[33]] && (ww[ZY[34]].next = new dw(ww[ZY[33]])), ww[ZY[17]].next
      }, console.log(ww))
    }(), (() => {
      function ww(...ww) {
        return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = function(...ww) {
          for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = '*x|{BcH3^G+z;$h,Cp.A0ZW8Nt6&PY4l(fSjI!)sv:OgmK}EeR[?]MV2Q<>T@JoLuy/wD%7ia~b#`n=UF_k"r9qX1d5', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[21]] = ww[ZY[0]].length, ww[ZY[17]] = [], ww[ZY[34]] = ZY[1], ww[ZY[24]] = ZY[1], ww[-ZY[41]] = -ZY[2]), ww[ZY[39]] = ZY[1]; ww[ZY[39]] < ww[ZY[21]]; ww[ZY[39]]++)
            if (ww[-ZY[40]] = ww[ZY[2]].indexOf(ww[ZY[0]][ww[ZY[39]]]), ww[-ZY[40]] !== -ZY[2])
              if (ww[-ZY[41]] < ZY[1]) ww[-ZY[41]] = ww[-ZY[40]];
              else {
                gY(ww[-ZY[41]] += ww[-ZY[40]] * ZY[35], ww[ZY[34]] |= ww[-ZY[41]] << ww[ZY[24]], ww[ZY[24]] += (ww[-ZY[41]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                do {
                  gY(ww[ZY[17]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[ZY[24]] -= ZY[3])
                } while (ww[ZY[24]] > ZY[26]);
                ww[-ZY[41]] = -ZY[2]
              } return ww[-ZY[41]] > -ZY[2] && ww[ZY[17]].push((ww[ZY[34]] | ww[-ZY[41]] << ww[ZY[24]]) & ZY[11]), BY(ww[ZY[17]])
        }(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
      } [][ZY[12]] = ZY[1];
      const dw = ZY[45],
        xw = ww(92) + ww(93) + ww(ZY[79]) + ww(ZY[85]) + ww(96) + ww(97),
        sw = {
          [ZY[45]]: ww(98) + ww(99) + ww(ZY[46]) + ww(101) + ww(102) + ww(103) + ww(ZY[51]) + "1"
        },
        Kw = (...ww) => {
          ww[ZY[12]] = ZY[2];
          const dw = sw[ww[ZY[1]]];
          if (!dw) {
            function xw(...ww) {
              for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = '.zy{@x53|~2`8w;$<}[>)^%?&!v"abBQdeRTuDApHtlkGijrFfgsVEPNOLJnWcYXUIm6/0(+,1C9=hK4ZqM]:#S*_o7', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[21]] = ww[ZY[0]].length, ww[ZY[17]] = [], ww[-ZY[47]] = ZY[1], ww[ZY[48]] = ZY[1], ww[ZY[26]] = -ZY[2]), ww[ZY[39]] = ZY[1]; ww[ZY[39]] < ww[ZY[21]]; ww[ZY[39]]++)
                if (ww[ZY[45]] = ww[ZY[2]].indexOf(ww[ZY[0]][ww[ZY[39]]]), ww[ZY[45]] !== -ZY[2])
                  if (ww[ZY[26]] < ZY[1]) ww[ZY[26]] = ww[ZY[45]];
                  else {
                    gY(ww[ZY[26]] += ww[ZY[45]] * ZY[35], ww[-ZY[47]] |= ww[ZY[26]] << ww[ZY[48]], ww[ZY[48]] += (ww[ZY[26]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                    do {
                      gY(ww[ZY[17]].push(ww[-ZY[47]] & ZY[11]), ww[-ZY[47]] >>= ZY[3], ww[ZY[48]] -= ZY[3])
                    } while (ww[ZY[48]] > ZY[26]);
                    ww[ZY[26]] = -ZY[2]
                  } return ww[ZY[26]] > -ZY[2] && ww[ZY[17]].push((ww[-ZY[47]] | ww[ZY[26]] << ww[ZY[48]]) & ZY[11]), BY(ww[ZY[17]])
            }

            function Kw(ww) {
              return typeof GY[ww] === ZY[18] ? GY[ww] = xw(FY[ww]) : GY[ww]
            }

            function ow(...ww) {
              function dw(...ww) {
                return ww[ZY[12]] = ZY[2], ww[ZY[1]][ZY[2]] * ZY[50] + (ww[ZY[1]][ZY[1]] < ZY[1] ? ZY[49] | ww[ZY[1]][ZY[1]] : ww[ZY[1]][ZY[1]])
              }

              function xw(...ww) {
                switch (ww[ZY[12]] = ZY[2], ((ww[ZY[1]] & ZY[49]) !== ZY[1]) * ZY[2] + (ww[ZY[1]] < ZY[1]) * ZY[36]) {
                  case ZY[1]:
                    return [ww[ZY[1]] % ZY[49], Math.trunc(ww[ZY[1]] / ZY[50])];
                  case ZY[2]:
                    return [ww[ZY[1]] % ZY[49] - ZY[49], Math.trunc(ww[ZY[1]] / ZY[50]) + ZY[2]];
                  case ZY[36]:
                    return [((ww[ZY[1]] + ZY[49]) % ZY[49] + ZY[49]) % ZY[49], Math.round(ww[ZY[1]] / ZY[50])];
                  case ZY[21]:
                    return [ww[ZY[1]] % ZY[49], Math.trunc(ww[ZY[1]] / ZY[50])]
                }
              }
              ww[ZY[12]] = ZY[1], gY(ww[ZY[51]] = dw([ZY[36], ZY[17]]), ww[ZY[2]] = dw([ZY[2], ZY[36]]), ww[ZY[36]] = ww[ZY[51]] + ww[ZY[2]], ww[ZY[21]] = ww[ZY[36]] - ww[ZY[2]], ww[ZY[8]] = ww[ZY[21]] * ZY[36], ww[-ZY[52]] = ww[ZY[8]] / ZY[36], console.log(xw(ww[ZY[36]])), console.log(xw(ww[ZY[21]])), console.log(xw(ww[ZY[8]])), console.log(xw(ww[-ZY[52]])))
            }
            throw Kw(105) in LY && ow(), new Error(Kw(106) + Kw(107) + Kw(108) + Kw(109) + " v" + ww[ZY[1]])
          }
          return [ZY[1], ZY[2], ZY[36], ZY[21], ZY[17], ZY[34], ZY[24], ZY[26]].map(((...ww) => (ww[ZY[12]] = ZY[2], parseInt(dw[function(...ww) {
            return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = function(...ww) {
              for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = 'seZoKQrVNtf|bm:{>T)Ry(x]#d=zc!8C3EO2wDpW["A*~ih;U7I&LqM0_vaP^/G<56juFX.YB?H%4S`@J1,$gnl}+9k', ww[ZY[36]] = "" + (ww[ZY[1]] || ""), ww[ZY[4]] = ww[ZY[36]].length, ww[ZY[17]] = [], ww[-ZY[53]] = ZY[1], ww[ZY[24]] = ZY[1], ww[ZY[26]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[4]]; ww[ZY[3]]++)
                if (ww[ZY[21]] = ww[ZY[2]].indexOf(ww[ZY[36]][ww[ZY[3]]]), ww[ZY[21]] !== -ZY[2])
                  if (ww[ZY[26]] < ZY[1]) ww[ZY[26]] = ww[ZY[21]];
                  else {
                    gY(ww[ZY[26]] += ww[ZY[21]] * ZY[35], ww[-ZY[53]] |= ww[ZY[26]] << ww[ZY[24]], ww[ZY[24]] += (ww[ZY[26]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                    do {
                      gY(ww[ZY[17]].push(ww[-ZY[53]] & ZY[11]), ww[-ZY[53]] >>= ZY[3], ww[ZY[24]] -= ZY[3])
                    } while (ww[ZY[24]] > ZY[26]);
                    ww[ZY[26]] = -ZY[2]
                  } return ww[ZY[26]] > -ZY[2] && ww[ZY[17]].push((ww[-ZY[53]] | ww[ZY[26]] << ww[ZY[24]]) & ZY[11]), BY(ww[ZY[17]])
            }(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
          }(110)](ww[ZY[1]] * ZY[3], ww[ZY[1]] * ZY[3] + ZY[3]), ZY[73]))))
        };
      gY(jY = ww => ww >= dw, hY = (dw, xw) => {
        function sw(...ww) {
          return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = function(...ww) {
            for (gY(ww[ZY[12]] = ZY[2], ww[ZY[5]] = 'M@u!xPrf|Wyk[N]D6ql}d9.E08Lepv#<wG7^C2g(~tT$UK/13zh%iV4>ZJ*cBmRb`sO+QAIXjF)&o"?5Y;a:=S,_nH{', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[21]] = ww[ZY[0]].length, ww[ZY[17]] = [], ww[ZY[34]] = ZY[1], ww[ZY[48]] = ZY[1], ww[ZY[54]] = -ZY[2]), ww[ZY[39]] = ZY[1]; ww[ZY[39]] < ww[ZY[21]]; ww[ZY[39]]++)
              if (ww[ZY[45]] = ww[ZY[5]].indexOf(ww[ZY[0]][ww[ZY[39]]]), ww[ZY[45]] !== -ZY[2])
                if (ww[ZY[54]] < ZY[1]) ww[ZY[54]] = ww[ZY[45]];
                else {
                  gY(ww[ZY[54]] += ww[ZY[45]] * ZY[35], ww[ZY[34]] |= ww[ZY[54]] << ww[ZY[48]], ww[ZY[48]] += (ww[ZY[54]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                  do {
                    gY(ww[ZY[17]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[ZY[48]] -= ZY[3])
                  } while (ww[ZY[48]] > ZY[26]);
                  ww[ZY[54]] = -ZY[2]
                } return ww[ZY[54]] > -ZY[2] && ww[ZY[17]].push((ww[ZY[34]] | ww[ZY[54]] << ww[ZY[48]]) & ZY[11]), BY(ww[ZY[17]])
          }(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
        }
        ww(111) + "p" in LY && function(...ww) {
          function dw() {}
          ww[ZY[12]] = ZY[1], gY(ww[ZY[55]] = function(...ww) {
            for (gY(ww[ZY[12]] = ZY[36], ww[ZY[5]] = ZY[1], ww[ZY[21]] = ZY[1], ww[ZY[4]] = new dw(ZY[1]), ww[ZY[34]] = ww[ZY[4]], ww[-ZY[33]] = ww[ZY[1]], ww[ZY[26]] = ww[ZY[2]]); ww[-ZY[33]] !== ZY[32] || ww[ZY[26]] !== ZY[32];) gY(ww[ZY[21]] = (ww[-ZY[33]] ? ww[-ZY[33]].val : ZY[1]) + (ww[ZY[26]] ? ww[ZY[26]].val : ZY[1]) + ww[ZY[5]], ww[ZY[5]] = Math.floor(ww[ZY[21]] / ZY[30]), ww[ZY[34]].next = new dw(ww[ZY[21]] % ZY[30]), ww[ZY[34]] = ww[ZY[34]].next, ww[-ZY[33]] = ww[-ZY[33]] ? ww[-ZY[33]].next : ZY[32], ww[ZY[26]] = ww[ZY[26]] ? ww[ZY[26]].next : ZY[32]);
            return ww[ZY[5]] && (ww[ZY[34]].next = new dw(ww[ZY[5]])), ww[ZY[4]].next
          }, console.log(ww[ZY[55]]))
        }();
        const ow = crypto[sw(112) + sw(113) + sw(114)](new Uint8Array(rY)),
          vw = AY[ZY[8]][sw(115) + sw(116)](xw, {
            [sw(117)]: ZY[2]
          });
        uY(Kw(dw), ow, ZY[2], vw);
        const Ow = new Uint8Array(rY + vw[sw(118)]);
        return gY(Ow[sw(ZY[56])](ow), Ow[sw(ZY[56])](vw, rY)), Ow
      }, qY = (...ww) => {
        function dw(ww) {
          return typeof GY[ww] === ZY[18] ? GY[ww] = function(...ww) {
            for (gY(ww[ZY[12]] = ZY[2], ww[ZY[5]] = '"dEk*91}eZ>)L#2Q[Tfg65DRh@p7{^x!;o0c8~].qs&=KFlt<iuBy+jYWz`M?GA4a$:N%XvbSwn3HJV|,(UCIrm_PO/', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[21]] = ww[ZY[0]].length, ww[ZY[17]] = [], ww[ZY[34]] = ZY[1], ww[-ZY[59]] = ZY[1], ww[ZY[58]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[21]]; ww[ZY[3]]++)
              if (ww[-ZY[57]] = ww[ZY[5]].indexOf(ww[ZY[0]][ww[ZY[3]]]), ww[-ZY[57]] !== -ZY[2])
                if (ww[ZY[58]] < ZY[1]) ww[ZY[58]] = ww[-ZY[57]];
                else {
                  gY(ww[ZY[58]] += ww[-ZY[57]] * ZY[35], ww[ZY[34]] |= ww[ZY[58]] << ww[-ZY[59]], ww[-ZY[59]] += (ww[ZY[58]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                  do {
                    gY(ww[ZY[17]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[-ZY[59]] -= ZY[3])
                  } while (ww[-ZY[59]] > ZY[26]);
                  ww[ZY[58]] = -ZY[2]
                } return ww[ZY[58]] > -ZY[2] && ww[ZY[17]].push((ww[ZY[34]] | ww[ZY[58]] << ww[-ZY[59]]) & ZY[11]), BY(ww[ZY[17]])
          }(FY[ww]) : GY[ww]
        }
        if (ww[ZY[12]] = ZY[36], dw(120) in LY && function(...ww) {
            function xw(...ww) {
              for (gY(ww[ZY[12]] = ZY[2], ww[ZY[61]] = ';265AP/XF9y<B|.Ek]Y*C3#4pnRm`^uI1[L{!c:rVMHsl@$jZ(WQ"eiTbO8xvw,g~K?f7=t+SzJqd0_)G>DNa}Uo%&h', ww[-ZY[44]] = "" + (ww[ZY[1]] || ""), ww[ZY[45]] = ww[-ZY[44]].length, ww[ZY[17]] = [], ww[-ZY[62]] = ZY[1], ww[ZY[24]] = ZY[1], ww[ZY[54]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[45]]; ww[ZY[3]]++)
                if (ww[-ZY[60]] = ww[ZY[61]].indexOf(ww[-ZY[44]][ww[ZY[3]]]), ww[-ZY[60]] !== -ZY[2])
                  if (ww[ZY[54]] < ZY[1]) ww[ZY[54]] = ww[-ZY[60]];
                  else {
                    gY(ww[ZY[54]] += ww[-ZY[60]] * ZY[35], ww[-ZY[62]] |= ww[ZY[54]] << ww[ZY[24]], ww[ZY[24]] += (ww[ZY[54]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                    do {
                      gY(ww[ZY[17]].push(ww[-ZY[62]] & ZY[11]), ww[-ZY[62]] >>= ZY[3], ww[ZY[24]] -= ZY[3])
                    } while (ww[ZY[24]] > ZY[26]);
                    ww[ZY[54]] = -ZY[2]
                  } return ww[ZY[54]] > -ZY[2] && ww[ZY[17]].push((ww[-ZY[62]] | ww[ZY[54]] << ww[ZY[24]]) & ZY[11]), BY(ww[ZY[17]])
            }

            function sw(...ww) {
              return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = xw(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
            }
            ww[ZY[12]] = ZY[1],
              function(...ww) {
                function xw(...ww) {
                  for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = 'x1?6)/_;w4NABLS>o.v[(G$eFnu%E*M87hY2!yT{zaQVXPO+dis3`9|KbjI#<D^p=W&:k}0CRmf]5g~@Jr,ctHUlq"Z', ww[ZY[0]] = "" + (ww[ZY[1]] || ""), ww[ZY[21]] = ww[ZY[0]].length, ww[ZY[17]] = [], ww[ZY[65]] = ZY[1], ww[ZY[48]] = ZY[1], ww[ZY[54]] = -ZY[2]), ww[-ZY[63]] = ZY[1]; ww[-ZY[63]] < ww[ZY[21]]; ww[-ZY[63]]++)
                    if (ww[ZY[64]] = ww[ZY[2]].indexOf(ww[ZY[0]][ww[-ZY[63]]]), ww[ZY[64]] !== -ZY[2])
                      if (ww[ZY[54]] < ZY[1]) ww[ZY[54]] = ww[ZY[64]];
                      else {
                        gY(ww[ZY[54]] += ww[ZY[64]] * ZY[35], ww[ZY[65]] |= ww[ZY[54]] << ww[ZY[48]], ww[ZY[48]] += (ww[ZY[54]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                        do {
                          gY(ww[ZY[17]].push(ww[ZY[65]] & ZY[11]), ww[ZY[65]] >>= ZY[3], ww[ZY[48]] -= ZY[3])
                        } while (ww[ZY[48]] > ZY[26]);
                        ww[ZY[54]] = -ZY[2]
                      } return ww[ZY[54]] > -ZY[2] && ww[ZY[17]].push((ww[ZY[65]] | ww[ZY[54]] << ww[ZY[48]]) & ZY[11]), BY(ww[ZY[17]])
                }

                function sw(...ww) {
                  return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = xw(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
                }

                function Kw(ww) {
                  var dw, xw, sw, Kw, ow = [];
                  for (gY(dw = ZY[1], xw = ww.length, sw = void 0, Kw = void 0); dw < xw;) gY(sw = ww.charCodeAt(dw++), sw >= ZY[71] && sw <= 56319 && dw < xw ? (64512 & (Kw = ww.charCodeAt(dw++))) == ZY[72] ? ow.push(((sw & ZY[66]) << ZY[30]) + (Kw & ZY[66]) + ZY[68]) : (ow.push(sw), dw--) : ow.push(sw));
                  return ow
                }

                function ow(...dw) {
                  for (gY(dw[ZY[12]] = ZY[2], dw[ZY[2]] = dw[ZY[1]].length, dw[ZY[36]] = -ZY[2], dw[ZY[67]] = ZY[19], dw[ZY[69]] = ""); ++dw[ZY[36]] < dw[ZY[2]];) dw[ZY[67]] = dw[ZY[1]][dw[ZY[36]]], dw[ZY[67]] > 65535 && gY(dw[ZY[67]] -= ZY[68], dw[ZY[69]] += ww[-ZY[70]](dw[ZY[67]] >>> ZY[30] & ZY[66] | ZY[71]), dw[ZY[67]] = ZY[72] | dw[ZY[67]] & ZY[66]), dw[ZY[69]] += ww[-ZY[70]](dw[ZY[67]]);
                  return dw[ZY[69]]
                }

                function vw(...ww) {
                  if (ww[ZY[12]] = ZY[2], ww[ZY[1]] >= ZY[71] && ww[ZY[1]] <= 57343) {
                    function dw(ww) {
                      var dw, xw, sw, Kw, ow, vw, Ow, Ww = 'udYM7jFqXI.pnm,HD+vziU[oE0A4(h12/_l~!ZbJ:<w`#cNgS|3$BL?)Gkt8@;OxCsQ{P9KyR&a*]W^"}>Vr%f=T5e6';
                      for (gY(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = ZY[1], ow = ZY[1], vw = -ZY[2]), Ow = ZY[1]; Ow < xw; Ow++) {
                        var Sw = Ww.indexOf(dw[Ow]);
                        if (Sw !== -ZY[2])
                          if (vw < ZY[1]) vw = Sw;
                          else {
                            gY(vw += Sw * ZY[35], Kw |= vw << ow, ow += (vw & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                            do {
                              gY(sw.push(Kw & ZY[11]), Kw >>= ZY[3], ow -= ZY[3])
                            } while (ow > ZY[26]);
                            vw = -ZY[2]
                          }
                      }
                      return vw > -ZY[2] && sw.push((Kw | vw << ow) & ZY[11]), BY(sw)
                    }

                    function xw(ww) {
                      return typeof GY[ww] === ZY[18] ? GY[ww] = dw(FY[ww]) : GY[ww]
                    }
                    throw Error(xw(121) + xw(ZY[84]) + xw(123) + ww[ZY[1]].toString(ZY[73]).toUpperCase() + (xw(124) + xw(125) + xw(126) + xw(ZY[60])))
                  }
                }

                function Ow(...dw) {
                  return dw[ZY[12]] = ZY[36], ww[-ZY[70]](dw[ZY[1]] >> dw[ZY[2]] & ZY[23] | ZY[74])
                }

                function Ww(...dw) {
                  return dw[ZY[12]] = ZY[2], (4294967168 & dw[ZY[1]]) == ZY[1] ? ww[-ZY[70]](dw[ZY[1]]) : (dw[-ZY[75]] = "", (4294965248 & dw[ZY[1]]) == ZY[1] ? dw[-ZY[75]] = ww[-ZY[70]](dw[ZY[1]] >> ZY[24] & ZY[76] | ZY[82]) : (4294901760 & dw[ZY[1]]) == ZY[1] ? gY(vw(dw[ZY[1]]), dw[-ZY[75]] = ww[-ZY[70]](dw[ZY[1]] >> ZY[27] & ZY[77] | ZY[83]), dw[-ZY[75]] += Ow(dw[ZY[1]], ZY[24])) : (4292870144 & dw[ZY[1]]) == ZY[1] && gY(dw[-ZY[75]] = ww[-ZY[70]](dw[ZY[1]] >> ZY[78] & ZY[26] | ZY[87]), dw[-ZY[75]] += Ow(dw[ZY[1]], ZY[27]), dw[-ZY[75]] += Ow(dw[ZY[1]], ZY[24])), dw[-ZY[75]] += ww[-ZY[70]](dw[ZY[1]] & ZY[23] | ZY[74]), dw[-ZY[75]])
                }

                function Sw(...ww) {
                  for (gY(ww[ZY[12]] = ZY[2], ww[ZY[80]] = Kw(ww[ZY[1]]), ww[ZY[79]] = ww[ZY[80]].length, ww[ZY[4]] = -ZY[2], ww[ZY[81]] = ZY[19], ww[ZY[34]] = ""); ++ww[ZY[4]] < ww[ZY[79]];) gY(ww[ZY[81]] = ww[ZY[80]][ww[ZY[4]]], ww[ZY[34]] += Ww(ww[ZY[81]]));
                  return ww[ZY[34]]
                }

                function Cw(...xw) {
                  if (xw[ZY[12]] = ZY[1], ww[ZY[0]] >= ww[ZY[4]]) throw Error(dw(ZY[74]));
                  if (gY(xw[ZY[0]] = ww[ZY[15]][ww[ZY[0]]] & ZY[11], ww[ZY[0]]++), (xw[ZY[0]] & ZY[82]) == ZY[74]) return xw[ZY[0]] & ZY[23];
                  throw Error(dw(129))
                }

                function Hw() {
                  var xw, sw, Kw, ow, Ow;
                  if (gY(sw = void 0, Kw = void 0, ow = void 0, Ow = void 0), ww[ZY[0]] > ww[ZY[4]]) throw Error(dw(ZY[74]));
                  if (ww[ZY[0]] == ww[ZY[4]]) return ZY[92];
                  if (gY(xw = ww[ZY[15]][ww[ZY[0]]] & ZY[11], ww[ZY[0]]++), (xw & ZY[74]) == ZY[1]) return xw;
                  if ((xw & ZY[83]) == ZY[82]) {
                    if (gY(sw = Cw(), Ow = (xw & ZY[76]) << ZY[24] | sw), Ow >= ZY[74]) return Ow;
                    {
                      function Ww(...ww) {
                        for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = '5+>C2&w~lRMt;j^W}$f|Y,%hTB48]<Ngq)0kZH?F"`Ka_xeUQ/71Xc{onD*I#vPmy[iEudzAp.sS!V:O6b3=r9L@G(J', ww[-ZY[84]] = "" + (ww[ZY[1]] || ""), ww[ZY[4]] = ww[-ZY[84]].length, ww[ZY[17]] = [], ww[ZY[34]] = ZY[1], ww[ZY[24]] = ZY[1], ww[ZY[86]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[4]]; ww[ZY[3]]++)
                          if (ww[-ZY[85]] = ww[ZY[2]].indexOf(ww[-ZY[84]][ww[ZY[3]]]), ww[-ZY[85]] !== -ZY[2])
                            if (ww[ZY[86]] < ZY[1]) ww[ZY[86]] = ww[-ZY[85]];
                            else {
                              gY(ww[ZY[86]] += ww[-ZY[85]] * ZY[35], ww[ZY[34]] |= ww[ZY[86]] << ww[ZY[24]], ww[ZY[24]] += (ww[ZY[86]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                              do {
                                gY(ww[ZY[17]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[ZY[24]] -= ZY[3])
                              } while (ww[ZY[24]] > ZY[26]);
                              ww[ZY[86]] = -ZY[2]
                            } return ww[ZY[86]] > -ZY[2] && ww[ZY[17]].push((ww[ZY[34]] | ww[ZY[86]] << ww[ZY[24]]) & ZY[11]), BY(ww[ZY[17]])
                      }

                      function Sw(...ww) {
                        return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = Ww(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
                      }
                      throw Error(Sw(130))
                    }
                  }
                  if ((xw & ZY[87]) == ZY[83]) {
                    if (gY(sw = Cw(), Kw = Cw(), Ow = (xw & ZY[77]) << ZY[27] | sw << ZY[24] | Kw), Ow >= 2048) return vw(Ow), Ow;
                    {
                      function Hw(...ww) {
                        for (gY(ww[ZY[12]] = ZY[2], ww[ZY[26]] = 'J%51ZE!#f$Tp+Q9[*i?n|z70mkbv3ldsc2ALW,a(HuOrRj]>UgMIw~`q/=GN:@P4yxhtYB^C<XF}o.)8S;K_{"e6&DV', ww[-ZY[88]] = "" + (ww[ZY[1]] || ""), ww[ZY[4]] = ww[-ZY[88]].length, ww[-ZY[90]] = [], ww[ZY[34]] = ZY[1], ww[ZY[48]] = ZY[1], ww[ZY[89]] = -ZY[2]), ww[ZY[39]] = ZY[1]; ww[ZY[39]] < ww[ZY[4]]; ww[ZY[39]]++)
                          if (ww[ZY[45]] = ww[ZY[26]].indexOf(ww[-ZY[88]][ww[ZY[39]]]), ww[ZY[45]] !== -ZY[2])
                            if (ww[ZY[89]] < ZY[1]) ww[ZY[89]] = ww[ZY[45]];
                            else {
                              gY(ww[ZY[89]] += ww[ZY[45]] * ZY[35], ww[ZY[34]] |= ww[ZY[89]] << ww[ZY[48]], ww[ZY[48]] += (ww[ZY[89]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                              do {
                                gY(ww[-ZY[90]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[ZY[48]] -= ZY[3])
                              } while (ww[ZY[48]] > ZY[26]);
                              ww[ZY[89]] = -ZY[2]
                            } return ww[ZY[89]] > -ZY[2] && ww[-ZY[90]].push((ww[ZY[34]] | ww[ZY[89]] << ww[ZY[48]]) & ZY[11]), BY(ww[-ZY[90]])
                      }

                      function bw(...ww) {
                        return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = Hw(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
                      }
                      throw Error(bw(ZY[47]))
                    }
                  }
                  if ((xw & ZY[88]) == ZY[87] && (gY(sw = Cw(), Kw = Cw(), ow = Cw(), Ow = (xw & ZY[26]) << ZY[78] | sw << ZY[27] | Kw << ZY[24] | ow), Ow >= ZY[68] && Ow <= 1114111)) return Ow;
                  throw Error(dw(132))
                }

                function bw(...dw) {
                  for (gY(dw[ZY[12]] = ZY[2], ww[ZY[15]] = Kw(dw[ZY[1]]), ww[ZY[4]] = ww[ZY[15]].length, ww[ZY[0]] = ZY[1], dw[ZY[5]] = [], dw[-ZY[91]] = ZY[19]);
                    (dw[-ZY[91]] = Hw()) !== ZY[92];) dw[ZY[5]].push(dw[-ZY[91]]);
                  return ow(dw[ZY[5]])
                }
                ww[ZY[12]] = ZY[2], ww[-ZY[70]] = String.fromCharCode, gY(ww[ZY[15]] = ZY[19], ww[ZY[4]] = ZY[19], ww[ZY[0]] = ZY[19]), gY(ww[ZY[1]].version = sw(133), ww[ZY[1]].encode = Sw, ww[ZY[1]].decode = bw)
              }(typeof exports === sw(134) + sw(135) ? this.utf8 = {} : exports)
          }(), ww[ZY[2]][dw(136)] < rY) {
          throw dw(137), new Error(xw)
        }
        const sw = new Uint8Array(ww[ZY[2]][dw(ZY[97])](rY));
        uY(Kw(ww[ZY[1]]), ww[ZY[2]][dw(ZY[97])](ZY[1], rY), ZY[2], sw);
        const ow = new(AY[ZY[8]][dw(141) + ZY[8]])({
          [dw(142)]: ZY[98]
        });
        if (ow[dw(143)](sw), ow[dw(144)] || !ow[dw(145)]) {
          function vw(...ww) {
            function dw(...ww) {
              return ww[ZY[12]] = ZY[2], typeof GY[ww[ZY[1]]] === ZY[18] ? GY[ww[ZY[1]]] = function(...ww) {
                for (gY(ww[ZY[12]] = ZY[2], ww[ZY[2]] = 'PrNzjfhYTHcIWFol0EDb[QU6+i}n1X%3uR"_#(Zt:GJV9gd8MCK5O/ak~vB|p)s>wqeS;@L<yA2x*m.^4?{!,7]$=&`', ww[-ZY[52]] = "" + (ww[ZY[1]] || ""), ww[ZY[99]] = ww[-ZY[52]].length, ww[-ZY[82]] = [], ww[ZY[34]] = ZY[1], ww[ZY[48]] = ZY[1], ww[-ZY[65]] = -ZY[2]), ww[ZY[3]] = ZY[1]; ww[ZY[3]] < ww[ZY[99]]; ww[ZY[3]]++)
                  if (ww[-ZY[100]] = ww[ZY[2]].indexOf(ww[-ZY[52]][ww[ZY[3]]]), ww[-ZY[100]] !== -ZY[2])
                    if (ww[-ZY[65]] < ZY[1]) ww[-ZY[65]] = ww[-ZY[100]];
                    else {
                      gY(ww[-ZY[65]] += ww[-ZY[100]] * ZY[35], ww[ZY[34]] |= ww[-ZY[65]] << ww[ZY[48]], ww[ZY[48]] += (ww[-ZY[65]] & ZY[42]) > ZY[43] ? ZY[6] : ZY[44]);
                      do {
                        gY(ww[-ZY[82]].push(ww[ZY[34]] & ZY[11]), ww[ZY[34]] >>= ZY[3], ww[ZY[48]] -= ZY[3])
                      } while (ww[ZY[48]] > ZY[26]);
                      ww[-ZY[65]] = -ZY[2]
                    } return ww[-ZY[65]] > -ZY[2] && ww[-ZY[82]].push((ww[ZY[34]] | ww[-ZY[65]] << ww[ZY[48]]) & ZY[11]), BY(ww[-ZY[82]])
              }(FY[ww[ZY[1]]]) : GY[ww[ZY[1]]]
            }
            ww[ZY[12]] = ZY[1], gY(ww[ZY[5]] = dw(ZY[55]) + dw(148) + dw(149) + dw(150), ww[ZY[0]] = dw(151) + dw(152) + dw(153) + dw(154) + dw(155) + dw(156) + "?", ww[ZY[4]] = dw(157) + dw(ZY[38]) + dw(159) + dw(160) + dw(161) + dw(162) + dw(163) + ")", ww[ZY[5]].match(ww[ZY[0]] + ww[ZY[4]]))
          }
          throw dw(146) in LY && vw(), new Error(xw)
        }
        return ow[dw(164)]
      })
    })();
    var wt = xw(43159);
    let dt;
    var xt, st;
    const Kt = [1, 2, 0, "h", 31, 9, "g", 41, "f", 4, 8, 255, "length", 185, 92, "a", 138, "undefined", void 0, "c", "d", 176, 63, 6, "fromCodePoint", 7, 12, "push", 217, 3, "b", !1, 5, 32, 222, 212, 158, 91, "e", 81, 8191, 88, 13, 14, 59, !0, 20, "i", "nb", null, 218, 53, 48, 10, 27, 54, "j", 127, "m", 56, 89, 90, "version"];

    function ot(...ww) {
      return ww[Kt[12]] = Kt[0], typeof xt[ww[Kt[2]]] === Kt[17] ? xt[ww[Kt[2]]] = function(...ww) {
        for (Wt(ww[Kt[12]] = Kt[0], ww[Kt[0]] = 'LfQ=#UMsdpeaXg{SoW_(RV|]jx%~h)1ik4mDPTO<zrvnNJ@`ub$HCFqEBI^Ylc+G*.Z?}82;6K7A3>"95,w/0[y!&:t', ww[Kt[1]] = "" + (ww[Kt[2]] || ""), ww[Kt[4]] = ww[Kt[1]].length, ww[Kt[9]] = [], ww[Kt[7]] = Kt[2], ww[Kt[8]] = Kt[2], ww[Kt[6]] = -Kt[0]), ww[Kt[3]] = Kt[2]; ww[Kt[3]] < ww[Kt[4]]; ww[Kt[3]]++)
          if (ww[Kt[5]] = ww[Kt[0]].indexOf(ww[Kt[1]][ww[Kt[3]]]), ww[Kt[5]] !== -Kt[0])
            if (ww[Kt[6]] < Kt[2]) ww[Kt[6]] = ww[Kt[5]];
            else {
              Wt(ww[Kt[6]] += ww[Kt[5]] * Kt[37], ww[Kt[7]] |= ww[Kt[6]] << ww[Kt[8]], ww[Kt[8]] += (ww[Kt[6]] & Kt[40]) > Kt[41] ? Kt[42] : Kt[43]);
              do {
                Wt(ww[Kt[9]].push(ww[Kt[7]] & Kt[11]), ww[Kt[7]] >>= Kt[10], ww[Kt[8]] -= Kt[10])
              } while (ww[Kt[8]] > Kt[25]);
              ww[Kt[6]] = -Kt[0]
            } return ww[Kt[6]] > -Kt[0] && ww[Kt[9]].push((ww[Kt[7]] | ww[Kt[6]] << ww[Kt[8]]) & Kt[11]), vt(ww[Kt[9]])
      }(st[ww[Kt[2]]]) : xt[ww[Kt[2]]]
    }

    function vt(...ww) {
      return ww[Kt[12]] = Kt[0], typeof Xt !== Kt[17] && Xt ? (new Xt).decode(new Bt(ww[Kt[2]])) : typeof Lt !== Kt[17] && Lt ? Lt.from(ww[Kt[2]]).toString("utf-8") : dc(ww[Kt[2]])
    }

    function Ot() {}

    function Wt() {
      Wt = function() {}
    }

    function St(ww) {
      const dw = [];
      for (const xw of Object.keys(ww)) {
        const sw = ww[xw];
        for (const ww of Object.keys(sw)) dw.push({
          Mx: xw,
          name: ww,
          ...sw[ww]
        })
      }
      return dw
    }
    Wt(xt = {}, st = ["!Ro19$0^3Y2xf", "b;jH4D>)4ZY", "4XJ74}P*YW", "F;d~?,|@mp", "eTNe7388tRRinQs", "yY`h~KvXy*qZ6S#jCJ<K>,L", "mzj1)C!WxW=1pPome#37UF{d@Z<34#N<ZW>sE9RQ?l&2q{b%*ijKSP@Q", ")7.HYHUs}(I5Qxwz;T>i67/I/X@{:PjDYT87YHnIBgsgh=}xbIi3^@L", "oX!brcy@JBX6h#bmsIv>tIjyzR&>jYm_(X,qG^r`xW", 'aGSMG@;8{ZhCn{%hmTECl>q_pEj6yQ*T+}AdIH+}F(E{jYL_=bx"_', "p)i3yJZ_J{T9aYnxdf", "d;v~Q0oj(l$iBS`<!u&pQPi`uZ`{N`G]0h0Fa/RC$qouGOO_]He6=6L", "UXEb^^DgYag~WP.PC.T7pIhy%+/GWu~vgG=)g7^^s*a6[#", "/<zqyI61RqU`qTxDZqiKu05X+aKab6^v}}X>Zm2^gYU}[#", "R)F788*XGFf4a{Q1JHjK_O3z1YFh(Q]h$u$d67nIOg", "upR>KPd@IW_+qTxDH=o4}73m2*I2Il><oMr17l.)$qWAB=", "{%g72FcAn.uCL<?ik=jq:4Xj_G<sWoW~B;Css7,fH*h9ZT8TcurM", 'WGqEJBu_uS464T<i,mi#4`^14Sy?s;%P"HN7/Y7Mg_N', "3BL1,I6_>d`{$TG)2+gCPc*1=q*bs%#1F.dMnqe^,I(igup<3JQ", "STD)fl)sJY?>H/,<", 'yY3s0+|CsRJir#xh.zihi;4r1S@8M,QTfpfMOz,[najM$x"<2ux~O}L', "8HTemb*^dRge+gN%y27)*9$Cs", "xp_~guNzs", "UI6H<w|dAak8l6g(GYch+mbDM", "J%Ce:4~skGawiOCz3W{ES3jj&R^KaQ}1XS:qsPaf/qOKo`IDM74~2m579S", "2]G#A8=g{_*KMwl]<pop", "?v)e,P.IMeaTX~lv%z|sj/Md+GWMPY%v4MwHP[5zs*x", "xSO#[/x8M", "Em?F+@0z#IE{Tog~h}CFS3I`7R`8;O9%.M7d.u<(0Ic_C~Ax0H;MtCnf", "^zo1MyZ^:^cbnQG1,2u~9$q7~Y~u*=Fz0h[%H2G)D*6@l~U_rI|4!3|@U", "H=r1x`kj,ljHWlsiB%#ef@kQfqv5.T^)^qgi>I#jYWW9wxLnSl~7o", "fbkA<`J(YB8DroW<bqAdu2)`IR", 't.Oi&;hd@VZ5olsi.ubd4K/rZl%uLS"~>YH6J5PCw(Q"%{4Pr7J7v5_CU', "HTpHTzP15G}#LS0rSTzb/+L", "/RzM.@3zZG`sGw8je;Eb|", "UI$6E2}j#I4i78A(AYXEnKrIuV", "?qWk.ugf", 'sq1pCAhduZM]"bn%n;+EuB^^~{je3/,zVR+Ej', "#bZUnT_Ch.HsC/5z%)(kGmuCJByxQc`<8Hk~&3Gg$S&7}SGWiIQ", "&abMwI/ftaa^{UO(0R$~Q@hd`Vv8KxnxZ}9#qwD)V(e=5DTx", ";.yCmKfxNWH", "@p~66Pcr*lw>=;[~en0Udl%dM(W}$x.j<nfHmc[ghVO8|Q", "z]pq$^R*BR52!=r_:.xM", "S@wF,O!s0qvVj`))}v>;~zL", "I+<Ct3rs&.m", "t<ceOK11Rpm", "Dqw>)z8)lY[k:PJ~", 'V)>iNG%PkZ18(YUxH;_HbG{*WGis^bGWX#&M0Ow^O(Q"9Qg', "SzAF2m<IeRXcZbQ1r;`#", "8J)C870jT(B", '/2<3hz+_"Bh6G2YW+=a6Tz9gygW1mc9%', "luwduG,g*FS1*=W<2.9K_$BQ0g#gaQ", "o@9hQuCzJ+!2k~BrekFejI7@=qD9UUbzmlSMbB:9ZX", "~]Q~SIL2WS18!=Y)tmopV$+y~W2Dmx;i", "R;}>L0JsGFRM)6*v%nqE*@W``S<", "d%vk}PL", "#DxHLyPX+FFKOgeOoMMs;7B_4GWgf", "?vmHqBfxA.w2du5~hlf1ay/[LZ{+s$Q_KW0FB0Ig)Z85;^p(;uOp!`l^pR", "Bug32FsAJYD8dlLv$XY)_PWxr.]E$cx)PSMi,,,H?pS}Tbsi^;BqNq9f}g", "4uJ3*uDA9SvD~$0~1zLpyCk1_(vVf", "<)s4l<`IK^!IxP:)N%=U8P8sJY9|b#wznnfHMu:s!^6df", "bHZkC2j@5Is}fc&oFI.M$Hw@=Iw_.uh]F%pq~", "!vqhq<+^M^H_?w?1r.fq6mM@.lW8cb^)<Wqi)", "I=f1[45XPq_A]Q", 'C%@hj/"_]RT6?^3%O=h>fuL', "j}m)!8?D1V3),5pxN+qbY6g(#I&IR/S~_p@h1", '"2MER;RjX.`DplU(mHL4s8A)O*Wm<2Lv}HS4gI|5_qvYA2}1ebUs`2L', "EYPel>PXLpcs(w^r8qf", "5B/>o/Mj9Sx^e,4Pf_0><qpxIWcsD$i)3a;K,+o@(l;S5`[DUkH)*m=x^+S1f", "%%m~kqO1((WudSwmGYN>97/s[qd^`wGW(pQ", 'p%<K*0Z@U^+#Zb{RIHUiIGX@J{EbJo"~gk<3T}^5,SJs=25~KL', "Q)U7E2*MpW.@5`eOliip,Egf", "*iuKtq[f", "]l@s5Caf", 'rX9bdy67mX6Dj;D_/=Xe2P+j/plCo~*)>aG#lu;s"FVRnQomMpDkYHq}]gC', "7};CP`0XnBe=n2N(JnmANH+Q8^YBwxm1$;.do,sGuX7>mQ", "8}ZHE>i)jW2l]wYWMl.H%Yz1?qTWd;#jWXFeo/]`p{8Fclr<;=Q", "?W1s:3.fvY,lf", 'q}tHa8xDaY*Gg0YW3Rn>nTo^4Il>z~_zuMFev2D`@a!)3Y"zJ]qC|$4spe', "DI^>(8TD(Xxj]Qe", ')n4M695^klP9=26Onn3$Y<}1Jdm8ASjmqH;hEH"jJ+h38#', 'FM!#u^5COg~6>8&|"H(7l6!]*FVwZgkP]7j1$A[)ME~', "fbybV8kQ", "@.9#9$<f", "]&jM2Erf", "Tg*t*}{q", "WeGz.B[n", "8H~k~", "OUuke?5)", "i?(X4/g)", "Ak:nT", "i?(X&7`)", "I`x1j", "Tw~n}U/u", "Ph]f77cu", "<u;J1I}D", "vO~]^@/D", "vCnT", "yUOy$.Enyx", "F~KXK", "yU._W85)", "ywbn", "%YAVa5U)", "ywR1"]), Wt(Zt = function(...ww) {
      Wt(ww[Kt[12]] = Kt[2], ww[Kt[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ww[Kt[0]] = Kt[18], ww[-Kt[13]] = []);
      try {
        Wt(ww[Kt[0]] = Object, ww[-Kt[13]][Kt[27]]("".__proto__.constructor.name))
      } catch (st) {}
      ww: for (ww[-Kt[14]] = Kt[2]; ww[-Kt[14]] < ww[Kt[15]][Kt[12]]; ww[-Kt[14]]++) try {
        for (ww[Kt[0]] = ww[Kt[15]][ww[-Kt[14]]](), ww[-Kt[16]] = Kt[2]; ww[-Kt[16]] < ww[-Kt[13]][Kt[12]]; ww[-Kt[16]]++)
          if (typeof ww[Kt[0]][ww[-Kt[13]][ww[-Kt[16]]]] === Kt[17]) continue ww;
        return ww[Kt[0]]
      } catch (st) {}
      return ww[Kt[0]] || this
    }() || {}, Xt = Zt.TextDecoder, Bt = Zt.Uint8Array, Lt = Zt[Kt[48]], gt = Zt.String || String, wc = Zt.Array || Array, dc = function(...ww) {
      return Wt(ww[Kt[12]] = Kt[2], ww[Kt[28]] = new wc(128), ww[Kt[19]] = gt[Kt[24]] || gt.fromCharCode, ww[Kt[1]] = []),
        function(...dw) {
          for (Wt(dw[Kt[12]] = Kt[0], dw[Kt[21]] = Kt[18], dw[Kt[1]] = Kt[18], dw[Kt[19]] = dw[Kt[2]][Kt[12]], ww[Kt[1]][Kt[12]] = Kt[2]), dw[Kt[20]] = Kt[2]; dw[Kt[20]] < dw[Kt[19]];) Wt(dw[Kt[1]] = dw[Kt[2]][dw[Kt[20]]++], dw[Kt[1]] <= Kt[57] ? dw[Kt[21]] = dw[Kt[1]] : dw[Kt[1]] <= 223 ? dw[Kt[21]] = (dw[Kt[1]] & Kt[4]) << Kt[23] | dw[Kt[2]][dw[Kt[20]]++] & Kt[22] : dw[Kt[1]] <= 239 ? dw[Kt[21]] = (15 & dw[Kt[1]]) << Kt[26] | (dw[Kt[2]][dw[Kt[20]]++] & Kt[22]) << Kt[23] | dw[Kt[2]][dw[Kt[20]]++] & Kt[22] : gt[Kt[24]] ? dw[Kt[21]] = (dw[Kt[1]] & Kt[25]) << 18 | (dw[Kt[2]][dw[Kt[20]]++] & Kt[22]) << Kt[26] | (dw[Kt[2]][dw[Kt[20]]++] & Kt[22]) << Kt[23] | dw[Kt[2]][dw[Kt[20]]++] & Kt[22] : (dw[Kt[21]] = Kt[22], dw[Kt[20]] += Kt[29]), ww[Kt[1]][Kt[27]](ww[Kt[28]][dw[Kt[21]]] || (ww[Kt[28]][dw[Kt[21]]] = ww[Kt[19]](dw[Kt[21]]))));
          return ww[Kt[1]].join("")
        }
    }()), ot(82) + "O" in Ot && function(...ww) {
      Wt(ww[Kt[12]] = Kt[2], ww[Kt[15]] = function(...dw) {
        return Wt(dw[Kt[12]] = Kt[29], dw[Kt[29]] = {}), dw[Kt[1]].length !== dw[Kt[2]].length + dw[Kt[0]].length ? Kt[31] : ww[Kt[30]](dw[Kt[2]], dw[Kt[0]], dw[Kt[1]], Kt[2], Kt[2], Kt[2], dw[Kt[29]])
      }, ww[Kt[30]] = function(...dw) {
        return Wt(dw[Kt[12]] = Kt[25], dw[-Kt[33]] = Kt[31]), dw[Kt[32]] >= dw[Kt[1]].length ? Kt[45] : dw[Kt[23]]["" + dw[Kt[29]] + dw[Kt[9]] + dw[Kt[32]]] !== Kt[18] ? dw[Kt[23]]["" + dw[Kt[29]] + dw[Kt[9]] + dw[Kt[32]]] : (dw[Kt[1]][dw[Kt[32]]] === dw[Kt[2]][dw[Kt[29]]] && dw[Kt[1]][dw[Kt[32]]] === dw[Kt[0]][dw[Kt[9]]] ? dw[-Kt[33]] = ww[Kt[30]](dw[Kt[2]], dw[Kt[0]], dw[Kt[1]], dw[Kt[29]] + Kt[0], dw[Kt[9]], dw[Kt[32]] + Kt[0], dw[Kt[23]]) || ww[Kt[30]](dw[Kt[2]], dw[Kt[0]], dw[Kt[1]], dw[Kt[29]], dw[Kt[9]] + Kt[0], dw[Kt[32]] + Kt[0], dw[Kt[23]]) : dw[Kt[1]][dw[Kt[32]]] === dw[Kt[2]][dw[Kt[29]]] ? dw[-Kt[33]] = ww[Kt[30]](dw[Kt[2]], dw[Kt[0]], dw[Kt[1]], dw[Kt[29]] + Kt[0], dw[Kt[9]], dw[Kt[32]] + Kt[0], dw[Kt[23]]) : dw[Kt[1]][dw[Kt[32]]] === dw[Kt[0]][dw[Kt[9]]] && (dw[-Kt[33]] = ww[Kt[30]](dw[Kt[2]], dw[Kt[0]], dw[Kt[1]], dw[Kt[29]], dw[Kt[9]] + Kt[0], dw[Kt[32]] + Kt[0], dw[Kt[23]])), dw[Kt[23]]["" + dw[Kt[29]] + dw[Kt[9]] + dw[Kt[32]]] = dw[-Kt[33]], dw[-Kt[33]])
      }, console.log(ww[Kt[15]]))
    }(), ot(83) + "4" in Ot && function(...ww) {
      function dw(...ww) {
        for (Wt(ww[Kt[12]] = Kt[0], ww[Kt[35]] = 'vqnJHSR3[GQ=Po01Dlf,2X]`>"O^LhK4wIgUda!<@C#TNe7{jM}zk5.;$pBZ|~E?+Ax/V)Fsi(8tyWc6m*:9%&u_Yrb', ww[-Kt[34]] = "" + (ww[Kt[2]] || ""), ww[Kt[19]] = ww[-Kt[34]].length, ww[-Kt[44]] = [], ww[Kt[38]] = Kt[2], ww[-Kt[39]] = Kt[2], ww[Kt[6]] = -Kt[0]), ww[Kt[3]] = Kt[2]; ww[Kt[3]] < ww[Kt[19]]; ww[Kt[3]]++)
          if (ww[Kt[36]] = ww[Kt[35]].indexOf(ww[-Kt[34]][ww[Kt[3]]]), ww[Kt[36]] !== -Kt[0])
            if (ww[Kt[6]] < Kt[2]) ww[Kt[6]] = ww[Kt[36]];
            else {
              Wt(ww[Kt[6]] += ww[Kt[36]] * Kt[37], ww[Kt[38]] |= ww[Kt[6]] << ww[-Kt[39]], ww[-Kt[39]] += (ww[Kt[6]] & Kt[40]) > Kt[41] ? Kt[42] : Kt[43]);
              do {
                Wt(ww[-Kt[44]].push(ww[Kt[38]] & Kt[11]), ww[Kt[38]] >>= Kt[10], ww[-Kt[39]] -= Kt[10])
              } while (ww[-Kt[39]] > Kt[25]);
              ww[Kt[6]] = -Kt[0]
            } return ww[Kt[6]] > -Kt[0] && ww[-Kt[44]].push((ww[Kt[38]] | ww[Kt[6]] << ww[-Kt[39]]) & Kt[11]), vt(ww[-Kt[44]])
      }

      function xw(...ww) {
        return ww[Kt[12]] = Kt[0], typeof xt[ww[Kt[2]]] === Kt[17] ? xt[ww[Kt[2]]] = dw(st[ww[Kt[2]]]) : xt[ww[Kt[2]]]
      }

      function sw(...ww) {
        ww[Kt[12]] = Kt[0];
        const dw = {};
        for (let xw of ww[Kt[2]].replace(/[^w]/g, "").toLowerCase()) dw[xw] = dw[xw] + Kt[0] || Kt[0];
        return dw
      }

      function Kw(...ww) {
        ww[Kt[12]] = Kt[1];
        const dw = buildCharMap(ww[Kt[2]]),
          xw = buildCharMap(ww[Kt[0]]);
        for (let sw in dw)
          if (dw[sw] !== xw[sw]) return Kt[31];
        return Object.keys(dw).length !== Object.keys(xw).length ? Kt[31] : Kt[45]
      }

      function ow(...ww) {
        return ww[Kt[12]] = Kt[0], vw(ww[Kt[2]]) !== 1 / 0
      }

      function vw(...ww) {
        if (ww[Kt[12]] = Kt[0], !ww[Kt[2]]) return -Kt[0];
        const dw = vw(ww[Kt[2]].left),
          xw = vw(ww[Kt[2]].right),
          sw = Math.abs(dw - xw);
        return dw === 1 / 0 || xw === 1 / 0 || sw > Kt[0] ? 1 / 0 : Math.max(dw, xw) + Kt[0]
      }
      ww[Kt[12]] = Kt[2], window[ot(84) + xw(85) + xw(86) + "_"] = {
        buildCharacterMap: sw,
        isAnagrams: Kw,
        isBalanced: ow,
        getHeightBalanced: vw
      }
    }(), dt = (...ww) => {
      function dw(...ww) {
        return ww[Kt[12]] = Kt[0], typeof xt[ww[Kt[2]]] === Kt[17] ? xt[ww[Kt[2]]] = function(...ww) {
          for (Wt(ww[Kt[12]] = Kt[0], ww[-Kt[46]] = 'Bu)"*}vZn_1JEROwH+D3`xgM=[jKeTCyXoWq9i^l$2SP<!5c]f#~A7k/|htQUdY@La&(,F{?NmGb4V8r.pI:;6z%>0s', ww[Kt[30]] = "" + (ww[Kt[2]] || ""), ww[Kt[19]] = ww[Kt[30]].length, ww[Kt[20]] = [], ww[Kt[32]] = Kt[2], ww[Kt[8]] = Kt[2], ww[Kt[25]] = -Kt[0]), ww[Kt[3]] = Kt[2]; ww[Kt[3]] < ww[Kt[19]]; ww[Kt[3]]++)
            if (ww[Kt[47]] = ww[-Kt[46]].indexOf(ww[Kt[30]][ww[Kt[3]]]), ww[Kt[47]] !== -Kt[0])
              if (ww[Kt[25]] < Kt[2]) ww[Kt[25]] = ww[Kt[47]];
              else {
                Wt(ww[Kt[25]] += ww[Kt[47]] * Kt[37], ww[Kt[32]] |= ww[Kt[25]] << ww[Kt[8]], ww[Kt[8]] += (ww[Kt[25]] & Kt[40]) > Kt[41] ? Kt[42] : Kt[43]);
                do {
                  Wt(ww[Kt[20]].push(ww[Kt[32]] & Kt[11]), ww[Kt[32]] >>= Kt[10], ww[Kt[8]] -= Kt[10])
                } while (ww[Kt[8]] > Kt[25]);
                ww[Kt[25]] = -Kt[0]
              } return ww[Kt[25]] > -Kt[0] && ww[Kt[20]].push((ww[Kt[32]] | ww[Kt[25]] << ww[Kt[8]]) & Kt[11]), vt(ww[Kt[20]])
        }(st[ww[Kt[2]]]) : xt[ww[Kt[2]]]
      }
      ww[Kt[12]] = Kt[0];
      const xw = jD[Kt[48]][ot(87)](ww[Kt[2]][dw(Kt[41])], ww[Kt[2]][dw(Kt[60]) + dw(Kt[61])], ww[Kt[2]][dw(Kt[37]) + dw(Kt[14])]),
        sw = xw[dw(Kt[37]) + dw(Kt[14])] >= Kt[9] ? xw[dw(93) + dw(94)](Kt[2]) : Kt[49];
      if (sw === Kt[49] || !(0, wt[Kt[56]])(sw)) {
        function Ow(...ww) {
          for (Wt(ww[Kt[12]] = Kt[0], ww[Kt[15]] = 'ZMD;!lSaT]Jg8[6CxibcVmtLw{jP3zev*R^EK>`Bqk,yQ5/_IosN9p&0uG}$OFYArfX)dU1=?Hhn2:@.~%|(#4"7+<W', ww[-Kt[50]] = "" + (ww[Kt[2]] || ""), ww[Kt[29]] = ww[-Kt[50]].length, ww[-Kt[52]] = [], ww[-Kt[51]] = Kt[2], ww[Kt[8]] = Kt[2], ww[Kt[25]] = -Kt[0]), ww[Kt[10]] = Kt[2]; ww[Kt[10]] < ww[Kt[29]]; ww[Kt[10]]++)
            if (ww[Kt[47]] = ww[Kt[15]].indexOf(ww[-Kt[50]][ww[Kt[10]]]), ww[Kt[47]] !== -Kt[0])
              if (ww[Kt[25]] < Kt[2]) ww[Kt[25]] = ww[Kt[47]];
              else {
                Wt(ww[Kt[25]] += ww[Kt[47]] * Kt[37], ww[-Kt[51]] |= ww[Kt[25]] << ww[Kt[8]], ww[Kt[8]] += (ww[Kt[25]] & Kt[40]) > Kt[41] ? Kt[42] : Kt[43]);
                do {
                  Wt(ww[-Kt[52]].push(ww[-Kt[51]] & Kt[11]), ww[-Kt[51]] >>= Kt[10], ww[Kt[8]] -= Kt[10])
                } while (ww[Kt[8]] > Kt[25]);
                ww[Kt[25]] = -Kt[0]
              } return ww[Kt[25]] > -Kt[0] && ww[-Kt[52]].push((ww[-Kt[51]] | ww[Kt[25]] << ww[Kt[8]]) & Kt[11]), vt(ww[-Kt[52]])
        }

        function Ww(...ww) {
          return ww[Kt[12]] = Kt[0], typeof xt[ww[Kt[2]]] === Kt[17] ? xt[ww[Kt[2]]] = Ow(st[ww[Kt[2]]]) : xt[ww[Kt[2]]]
        }

        function Sw(...ww) {
          Wt(ww[Kt[12]] = Kt[2], ww[-Kt[59]] = function(...ww) {
            if (Wt(ww[Kt[12]] = Kt[0], ww[Kt[0]] = ww[Kt[2]].length), ww[Kt[0]] < Kt[1]) return Kt[2];
            if (Wt(ww[Kt[5]] = Math.max(...ww[Kt[2]]), ww[Kt[19]] = Math.min(...ww[Kt[2]])), ww[Kt[5]] === ww[Kt[19]]) return Kt[2];
            for (Wt(ww[Kt[54]] = Array(ww[Kt[0]] - Kt[0]).fill(Number.MAX_SAFE_INTEGER), ww[Kt[55]] = Array(ww[Kt[0]] - Kt[0]).fill(Number.MIN_SAFE_INTEGER), ww[Kt[23]] = Math.ceil((ww[Kt[5]] - ww[Kt[19]]) / (ww[Kt[0]] - Kt[0])), ww[Kt[53]] = Kt[2]), ww[Kt[3]] = Kt[2]; ww[Kt[3]] < ww[Kt[0]]; ww[Kt[3]]++) ww[Kt[2]][ww[Kt[3]]] !== ww[Kt[19]] && ww[Kt[2]][ww[Kt[3]]] !== ww[Kt[5]] && Wt(ww[Kt[53]] = Math.floor((ww[Kt[2]][ww[Kt[3]]] - ww[Kt[19]]) / ww[Kt[23]]), ww[Kt[54]][ww[Kt[53]]] = Math.min(ww[Kt[54]][ww[Kt[53]]], ww[Kt[2]][ww[Kt[3]]]), ww[Kt[55]][ww[Kt[53]]] = Math.max(ww[Kt[55]][ww[Kt[53]]], ww[Kt[2]][ww[Kt[3]]]));
            for (Wt(ww[Kt[56]] = Number.MIN_SAFE_INTEGER, ww[-Kt[57]] = ww[Kt[19]]), ww[Kt[58]] = Kt[2]; ww[Kt[58]] < ww[Kt[0]] - Kt[0]; ww[Kt[58]]++) ww[Kt[54]][ww[Kt[58]]] === Number.MAX_SAFE_INTEGER && ww[Kt[55]][ww[Kt[58]]] === Number.MIN_SAFE_INTEGER || Wt(ww[Kt[56]] = Math.max(ww[Kt[56]], ww[Kt[54]][ww[Kt[58]]] - ww[-Kt[57]]), ww[-Kt[57]] = ww[Kt[55]][ww[Kt[58]]]);
            return ww[Kt[56]] = Math.max(ww[Kt[56]], ww[Kt[5]] - ww[-Kt[57]]), ww[Kt[56]]
          }, console.log(ww[-Kt[59]]))
        }
        return Ww(95) in Ot && Sw(), {
          [Ww(96) + Ww(97)]: Kt[31],
          [Kt[62]]: sw
        }
      }
      const Kw = xw[dw(98)](Kt[9]),
        ow = jY(sw) ? qY(sw, Kw) : Kw,
        vw = jD[Kt[48]][dw(99)](ow[dw(Kt[41])], ow[dw(Kt[60]) + dw(Kt[61])], ow[dw(Kt[37]) + dw(Kt[14])]);
      return {
        [dw(100) + dw(101)]: Kt[45],
        [Kt[62]]: sw,
        [dw(102) + dw(103)]: vw
      }
    };
    class Ct extends Error {
      constructor(ww) {
        super(`Unsupported recording format: header ${null!==ww&&void 0!==ww?ww:"missing"}, reading v${wt.d.join(", v")}`), this.older = void 0, this.older = (0, wt.g)(ww)
      }
    }
    const Ht = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      bt = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      mt = ["itemName", "amount", "position", "size", "attributes"],
      Dt = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Yt = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Bb", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      tt = ["selectedSlotIndex", "slots"],
      ct = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Mt(ww) {
      return jD.nb.from(Uint8Array.from(ww))
    }

    function nt(ww) {
      return Array.from(ww)
    }

    function Vt(ww, dw) {
      return {
        [ww]: {
          x: dw
        }
      }
    }

    function It(ww) {
      if (null === ww || "object" !== typeof ww || Array.isArray(ww)) return ww;
      const dw = Object.keys(ww);
      if (1 !== dw.length) return ww;
      const xw = ww[dw[0]];
      return null !== xw && "object" === typeof xw && !Array.isArray(xw) && "x" in xw ? xw.x : ww
    }

    function Nt(ww, dw) {
      return void 0 === dw ? null : uD.has(ww) ? null === dw ? null : JSON.stringify(dw) : dw
    }

    function Pt(ww, dw) {
      return null === dw && uD.has(ww) ? null : "string" === typeof dw && uD.has(ww) ? JSON.parse(dw) : dw
    }

    function yt(ww, dw, xw) {
      return (0, bd.J)(xw) ? null : Vt(ww, Nt(dw, xw))
    }

    function Et(ww, dw) {
      return (0, bd.J)(dw) ? null : Pt(ww, It(dw))
    }

    function ft(ww) {
      const dw = {};
      for (const xw in ww) {
        const sw = ww[xw];
        dw[xw] = void 0 === sw ? null : sw
      }
      return dw
    }

    function Jt(ww) {
      const dw = {};
      for (const xw in ww) {
        const sw = ww[xw];
        null !== sw && void 0 !== sw && (dw[xw] = sw)
      }
      return dw
    }

    function pt(ww, dw) {
      return Object.prototype.hasOwnProperty.call(ww, dw)
    }

    function Tt(ww, dw) {
      const xw = {};
      for (const sw in ww) {
        const Kw = ww[sw];
        xw[sw] = dw(Kw)
      }
      return xw
    }

    function Ut(ww, dw, xw) {
      const sw = [];
      for (let Kw = 0; Kw < dw.length; Kw++) {
        const ow = dw[Kw];
        pt(ww, ow) && sw.push({
          i: Kw,
          v: xw(ow, ww[ow])
        })
      }
      return sw
    }

    function it(ww, dw, xw) {
      const sw = {};
      for (const Kw of ww) {
        const ww = dw[Kw.i];
        void 0 !== ww ? sw[ww] = xw(ww, Kw.v) : console.error(`Unknown Partial field index ${Kw.i}`)
      }
      return sw
    }

    function At(ww, dw) {
      return (0, bd.J)(dw) ? null : "Bb" === ww ? function(ww) {
        return Vt(zD, Ut(ww, Dt, ((ww, dw) => yt(CY[ww], ww, dw))))
      }(dw) : yt(SY[ww], ww, dw)
    }

    function jt(ww, dw) {
      return (0, bd.J)(dw) ? null : "Bb" === ww ? function(ww) {
        return (0, bd.J)(ww) ? null : it(ww, Dt, Et)
      }(It(dw)) : Et(ww, dw)
    }

    function ht(ww) {
      const {
        type: dw,
        ...xw
      } = ww, sw = {};
      for (const vw in xw) {
        const ww = xw[vw];
        sw[vw] = Nt(vw, ww)
      }
      if ("chunkAdded" === dw || "chunkRemoved" === dw) sw.rle = Mt(sw.rle);
      else if ("playSound" === dw) {
        const ww = sw.os;
        sw.os = (0, bd.J)(ww) ? null : ft(ww)
      } else if ("customKillfeed" === dw) {
        var Kw, ow;
        sw.killer = ft(null !== (Kw = sw.killer) && void 0 !== Kw ? Kw : {}), sw.victim = ft(null !== (ow = sw.victim) && void 0 !== ow ? ow : {})
      }
      return {
        [dw]: sw
      }
    }

    function qt(ww) {
      const dw = Object.keys(ww)[0],
        xw = ww[dw],
        sw = {};
      for (const vw in xw) {
        const ww = xw[vw];
        sw[vw] = Pt(vw, ww)
      }
      if ("chunkAdded" === dw || "chunkRemoved" === dw) sw.rle = nt(sw.rle);
      else if ("playSound" === dw) {
        const ww = sw.os;
        sw.os = (0, bd.J)(ww) ? null : Jt(ww)
      } else if ("customKillfeed" === dw) {
        var Kw, ow;
        sw.killer = Jt(null !== (Kw = sw.killer) && void 0 !== Kw ? Kw : {}), sw.victim = Jt(null !== (ow = sw.victim) && void 0 !== ow ? ow : {})
      } else "animateEntity" === dw && function(ww) {
        const dw = null === ww || void 0 === ww ? void 0 : ww.gs;
        if ((0, bd.J)(dw)) return;
        for (const xw in dw) dw[xw].scale ??= []
      }(sw.animationScript);
      return {
        type: dw,
        ...sw
      }
    }

    function ut(ww) {
      var dw, xw;
      return (0, bd.J)(ww) ? null : {
        name: ww.name,
        amount: null !== (dw = ww.amount) && void 0 !== dw ? dw : null,
        attributes: JSON.stringify(null !== (xw = ww.attributes) && void 0 !== xw ? xw : {})
      }
    }

    function rt(ww) {
      if ((0, bd.J)(ww)) return null;
      const dw = ww;
      return {
        name: dw.name,
        amount: dw.amount,
        attributes: JSON.parse(dw.attributes)
      }
    }

    function lt(ww) {
      if ((0, bd.J)(ww)) return null;
      const dw = Array.isArray(ww.slots),
        xw = Ut(ww, tt, ((ww, dw) => {
          if ((0, bd.J)(dw)) return null;
          if ("slots" === ww) {
            const ww = Array.isArray(dw) ? function(ww) {
              const dw = {};
              for (let xw = 0; xw < ww.length; xw++) dw[xw] = ww[xw];
              return dw
            }(dw) : dw;
            return Vt(KY, function(ww) {
              const dw = {};
              for (const xw in ww) {
                const sw = ww[xw];
                dw[xw] = ut(sw)
              }
              return dw
            }(ww))
          }
          return Vt(sY, dw)
        }));
      return {
        fullSlotsArray: dw,
        entries: xw
      }
    }

    function kt(ww) {
      if ((0, bd.J)(ww)) return;
      const dw = ww.fullSlotsArray;
      return it(ww.entries, tt, ((ww, xw) => {
        if ((0, bd.J)(xw)) return null;
        if ("slots" === ww) {
          const ww = function(ww) {
            const dw = {};
            for (const xw in ww) {
              const sw = ww[xw];
              dw[Number(xw)] = rt(sw)
            }
            return dw
          }(It(xw));
          return dw ? function(ww) {
            const dw = [];
            for (let xw = 0; xw < bd.m; xw++) dw.push(xw in ww ? ww[xw] : null);
            return dw
          }(ww) : ww
        }
        return It(xw)
      }))
    }

    function Qt(ww) {
      return {
        entities: Tt(ww.entities, (ww => Ut(ww, Yt, At))),
        items: Tt(ww.items, (ww => Ut(ww, mt, ((ww, dw) => yt(HY[ww], ww, dw))))),
        camera: ww.camera,
        hotbar: lt(ww.hotbar),
        playerHud: (0, bd.J)(ww.playerHud) ? null : Ut(ww.playerHud, ct, ((ww, dw) => (0, bd.J)(dw) ? null : function(ww, dw) {
          return {
            [ww]: dw
          }
        }("double", dw))),
        effects: (0, bd.J)(ww.effects) ? null : St(ww.effects),
        uiElements: Ut(ww.uiElements, Ht, ((ww, dw) => (0, bd.J)(dw) ? null : JSON.stringify(dw))),
        environment: Ut(ww.environment, bt, ((ww, dw) => yt(bY[ww], ww, dw))),
        structuralEvents: ww.structuralEvents.map(ht),
        ephemeralEvents: ww.ephemeralEvents.map(ht)
      }
    }

    function Rt(ww) {
      var dw;
      const xw = {
          entities: Tt(ww.entities, (ww => {
            const dw = it(ww, Yt, jt),
              xw = dw.type ? (0, AD.i)(dw.type) : null;
            return xw && (dw.type = "Mesh", dw.meshKind = xw.meshKind, dw.meshOpts = xw.meshOpts), dw
          })),
          items: Tt(ww.items, (ww => it(ww, mt, Et))),
          camera: {
            ...ww.camera,
            charging: null !== (dw = ww.camera.charging) && void 0 !== dw && dw
          },
          uiElements: it(ww.uiElements, Ht, ((ww, dw) => "string" === typeof dw ? JSON.parse(dw) : dw)),
          environment: it(ww.environment, bt, Et),
          structuralEvents: ww.structuralEvents.map((ww => {
            const dw = qt(ww);
            return "Lb" === dw.type ? (dw.fromBlockData ??= null, dw.toBlockData ??= null) : "chunkAdded" !== dw.type && "chunkRemoved" !== dw.type || (dw.sharedBlockData ??= []), dw
          })),
          ephemeralEvents: ww.ephemeralEvents.map((ww => qt(ww)))
        },
        sw = kt(ww.hotbar);
      return void 0 !== sw && (xw.hotbar = sw), (0, bd.J)(ww.playerHud) || (xw.playerHud = it(ww.playerHud, ct, ((ww, dw) => (0, bd.J)(dw) ? null : function(ww) {
        if (null === ww || "object" !== typeof ww || Array.isArray(ww)) return ww;
        const dw = Object.keys(ww);
        return 1 !== dw.length || "int" !== dw[0] && "double" !== dw[0] ? ww : ww[dw[0]]
      }(dw)))), (0, bd.J)(ww.effects) || (xw.effects = function(ww) {
        const dw = {};
        for (const ow of ww) {
          var xw, sw, Kw;
          dw[ow.Mx] || (dw[ow.Mx] = {}), dw[ow.Mx][ow.name] = {
            icon: ow.icon,
            level: ow.level,
            displayName: null !== (xw = ow.displayName) && void 0 !== xw ? xw : null,
            endTick: null !== (sw = ow.endTick) && void 0 !== sw ? sw : null,
            showInNametag: null === (Kw = ow.showInNametag) || void 0 === Kw || Kw
          }
        }
        return dw
      }(ww.effects)), xw
    }
    let zt, et;
    var Gt, Ft, Zt, Xt, Bt, Lt, gt, wc, dc, xc, sc;
    const Kc = [0, 1, 8, 255, "length", "e", 197, 186, "d", "h", "undefined", "a", void 0, "c", 4, 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", "b", 9, 170, 91, 5, "f", 8191, 88, 13, 14, 146, 250, !1, 116, 130, 157, 127, 128, 179, 149, "i", 1023, 65536, 10, 55296, 56320, 70, 31, 15, 18, 178, "g", 206, 175, 192, 138, 240, 21, 249, 198, 224, 159, 24, 208, 213, 245, 160, 176, 114, 140, 238, 28, 122, 45, 16, "n", 512, 207, 161, 66, 223, 69, 49, 202, 205, 56319, 57343, 95, 65535, 124, 102, 150, 32, 19, 151, 64, 132, 187, 129, 166, 148, 106, 47, 185, 247, 246, 217, 909522486, 1549556828, 256, 165, 65, 200, 211, 229, "/", 11, 2047, 2097151, 71, 220, 241, 22, 25, 17, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 174, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 225, 177, 155, 29, 233, 89, 221, 227, !0, 201, 131, 96, 60, 43, 52, 226, 93, 58, 239, "-v", 134, 112, 76, ")", "l)", "nb", 199, 144, "version"];

    function oc(...ww) {
      return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(ww) {
        var dw, xw, sw, Kw, ow, vw, Ow;
        for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
          var Ww = 'UuJjmBeSLWDGcoi#0P^XThF3+R%9pQ~qv7d&.,*wk_lrnY)t1!:A]MZN>;`ay=I${52HKCV"bx8}|@4Eg/(6Oz<[fs?'.indexOf(dw[Ow]);
          if (Ww !== -Kc[1])
            if (vw < Kc[0]) vw = Ww;
            else {
              Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
              do {
                Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
              } while (ow > Kc[20]);
              vw = -Kc[1]
            }
        }
        return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
      }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
    }

    function vc(...ww) {
      return ww[Kc[4]] = Kc[1], typeof Xt !== Kc[10] && Xt ? (new Xt).decode(new Bt(ww[Kc[0]])) : typeof Lt !== Kc[10] && Lt ? Lt.from(ww[Kc[0]]).toString("utf-8") : dc(ww[Kc[0]])
    }

    function Oc(...ww) {
      if (ww[Kc[4]] = Kc[15], ww[Kc[0]] === oc(118) + Kc[78]) return ww[Kc[1]] + ww[Kc[16]]
    }

    function Wc() {}

    function Sc(ww, dw, xw, sw = {}, Kw, ow, vw, Ow, Ww) {
      if (vw || (vw = function(...ww) {
          function dw(ww) {
            return typeof Gt[ww] === Kc[10] ? Gt[ww] = function(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[34]] = '}<~zA=_NnDSoObGKXQFxi@7e`!,j#&]TEBZk)c|LHPvC[YdR"5hu(9+U;^/m6y*1rJ0IV>ta8MlswWp$2{q.3:?%f4g', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[16]].length, ww[Kc[27]] = [], ww[Kc[5]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc[20]] = -Kc[1]), ww[-Kc[33]] = Kc[0]; ww[-Kc[33]] < ww[Kc[15]]; ww[-Kc[33]]++)
                if (ww[Kc[24]] = ww[-Kc[34]].indexOf(ww[Kc[16]][ww[-Kc[33]]]), ww[Kc[24]] !== -Kc[1])
                  if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[Kc[24]];
                  else {
                    Cc(ww[Kc[20]] += ww[Kc[24]] * Kc[26], ww[Kc[5]] |= ww[Kc[20]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                    do {
                      Cc(ww[Kc[27]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                    } while (ww[Kc[28]] > Kc[20]);
                    ww[Kc[20]] = -Kc[1]
                  } return ww[Kc[20]] > -Kc[1] && ww[Kc[27]].push((ww[Kc[5]] | ww[Kc[20]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[27]])
            }(Ft[ww]) : Gt[ww]
          }

          function xw(...ww) {
            if (ww[Kc[4]] = Kc[1], !ww[Kc[0]]) return -Kc[1];
            const dw = xw(ww[Kc[0]].left),
              sw = xw(ww[Kc[0]].right),
              Kw = Math.abs(dw - sw);
            if (dw === 1 / 0 || sw === 1 / 0 || Kw > Kc[1]) return 1 / 0;
            return Math.max(dw, sw) + Kc[1]
          }
          ww[Kc[4]] = Kc[0], window[oc(121) + dw(Kc[75]) + dw(123) + "_"] = {
            buildCharacterMap: function(...ww) {
              ww[Kc[4]] = Kc[1];
              const dw = {};
              for (let xw of ww[Kc[0]].replace(/[^w]/g, "").toLowerCase()) dw[xw] = dw[xw] + Kc[1] || Kc[1];
              return dw
            },
            isAnagrams: function(...ww) {
              ww[Kc[4]] = Kc[16];
              const dw = buildCharMap(ww[Kc[0]]),
                xw = buildCharMap(ww[Kc[1]]);
              for (let sw in dw)
                if (dw[sw] !== xw[sw]) return Kc[35];
              return Object.keys(dw).length !== Object.keys(xw).length ? Kc[35] : Kc[213]
            },
            isBalanced: function(...ww) {
              return ww[Kc[4]] = Kc[1], xw(ww[Kc[0]]) !== 1 / 0
            },
            getHeightBalanced: xw
          }
        }), ow || (ow = function(...ww) {
          return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Kw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
        }), Kw || (Kw = function(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'z#~%=6@q5ENyPCjVIr^/7&{Q<n>b_MOkLU(oBHi)]hG!`$S*8ueasA:c;}?2Xv"f4D3,dxW+p0[9ZYFRg1TKJwt.|lm', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[25]] = -Kc[1]), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[Kc[13]]; ww[Kc[9]]++)
            if (ww[Kc[24]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[9]]]), ww[Kc[24]] !== -Kc[1])
              if (ww[-Kc[25]] < Kc[0]) ww[-Kc[25]] = ww[Kc[24]];
              else {
                Cc(ww[-Kc[25]] += ww[Kc[24]] * Kc[26], ww[Kc[27]] |= ww[-Kc[25]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[25]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                } while (ww[Kc[28]] > Kc[20]);
                ww[-Kc[25]] = -Kc[1]
              } return ww[-Kc[25]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[-Kc[25]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
        }), oc(120) + "3" in Wc && vw(), Cc(Ow = void 0, Ww = {
          [oc(Kc[92])]: function(...ww) {
            function dw(...ww) {
              return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'IabSw%q/z$?+.DE(U4Vh|2o>NsWv]Tx@LFe&dJZ,Q*tR{)K:"gH89YCP<OiB_=^!A}y#Gfljm;MnX0p5k6r~7`u13[c', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[14]] = [], ww[Kc[37]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc[36]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[13]]; ww[Kc[2]]++)
                  if (ww[Kc[24]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[24]] !== -Kc[1])
                    if (ww[Kc[36]] < Kc[0]) ww[Kc[36]] = ww[Kc[24]];
                    else {
                      Cc(ww[Kc[36]] += ww[Kc[24]] * Kc[26], ww[Kc[37]] |= ww[Kc[36]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[36]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                      do {
                        Cc(ww[Kc[14]].push(ww[Kc[37]] & Kc[3]), ww[Kc[37]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                      } while (ww[Kc[28]] > Kc[20]);
                      ww[Kc[36]] = -Kc[1]
                    } return ww[Kc[36]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[37]] | ww[Kc[36]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[14]])
              }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
            }
            Cc([
              [ww[Kc[38]], ww[Kc[1]], ww[Kc[13]]], ww[Kc[15]]
            ] = sc, console[dw(125)]("" + ww[Kc[38]][dw(126)](".") + (dw(Kc[39]) + dw(Kc[40])) + ww[Kc[13]][dw(Kc[101]) + "me"] + dw(Kc[37]) + ww[Kc[1]]))
          }
        }), dw === oc(Kc[215]) + ow(Kc[99])) {
        function Sw(...ww) {
          function dw(...ww) {
            return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = ':rfAqFKmHZocLGBaMWOi$V[y^*(X@5n~g&;Ip+)2Cl,QD!9]7vkJRU?S.8#t=j1>|u3x`N{6Ee4Ph"}_%wz0/<sTbYd', ww[Kc[41]] = "" + (ww[Kc[0]] || ""), ww[-Kc[42]] = ww[Kc[41]].length, ww[Kc[14]] = [], ww[Kc[27]] = Kc[0], ww[Kc[37]] = Kc[0], ww[-Kc[30]] = -Kc[1]), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[-Kc[42]]; ww[Kc[9]]++)
                if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[Kc[41]][ww[Kc[9]]]), ww[Kc[43]] !== -Kc[1])
                  if (ww[-Kc[30]] < Kc[0]) ww[-Kc[30]] = ww[Kc[43]];
                  else {
                    Cc(ww[-Kc[30]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[-Kc[30]] << ww[Kc[37]], ww[Kc[37]] += (ww[-Kc[30]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                    do {
                      Cc(ww[Kc[14]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[37]] -= Kc[2])
                    } while (ww[Kc[37]] > Kc[20]);
                    ww[-Kc[30]] = -Kc[1]
                  } return ww[-Kc[30]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[27]] | ww[-Kc[30]] << ww[Kc[37]]) & Kc[3]), vc(ww[Kc[14]])
            }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
          }
          ww[Kc[4]] = Kc[0],
            function(...ww) {
              function dw(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[31]] = [], ww[-Kc[38]] = Kc[0], ww[Kc[15]] = ww[Kc[0]].length, ww[Kc[14]] = Kc[12], ww[Kc[5]] = Kc[12]); ww[-Kc[38]] < ww[Kc[15]];) Cc(ww[Kc[14]] = ww[Kc[0]].charCodeAt(ww[-Kc[38]]++), ww[Kc[14]] >= Kc[47] && ww[Kc[14]] <= Kc[88] && ww[-Kc[38]] < ww[Kc[15]] ? (ww[Kc[5]] = ww[Kc[0]].charCodeAt(ww[-Kc[38]]++), (64512 & ww[Kc[5]]) == Kc[48] ? ww[Kc[31]].push(((ww[Kc[14]] & Kc[44]) << Kc[46]) + (ww[Kc[5]] & Kc[44]) + Kc[45]) : (ww[Kc[31]].push(ww[Kc[14]]), ww[-Kc[38]]--)) : ww[Kc[31]].push(ww[Kc[14]]));
                return ww[Kc[31]]
              }

              function xw(...ww) {
                if (ww[Kc[4]] = Kc[1], ww[Kc[0]] >= Kc[47] && ww[Kc[0]] <= Kc[89]) {
                  function dw(ww) {
                    var dw, xw, sw, Kw, ow, vw, Ow;
                    for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
                      var Ww = '/bZgiktPTD3dhBF5a6^&2,]EoQMOU:%y[}s4@?xcremwKvX#)$l`1=~f7"NA9L!<jHpuz{>CVn+S;G|.J_YW*Rq(08I'.indexOf(dw[Ow]);
                      if (Ww !== -Kc[1])
                        if (vw < Kc[0]) vw = Ww;
                        else {
                          Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                          do {
                            Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
                          } while (ow > Kc[20]);
                          vw = -Kc[1]
                        }
                    }
                    return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
                  }

                  function xw(...ww) {
                    return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = dw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                  }
                  throw Error(xw(Kc[225]) + xw(135) + xw(136) + ww[Kc[0]].toString(Kc[77]).toUpperCase() + (xw(137) + xw(Kc[58]) + xw(139) + Kc[5]))
                }
              }

              function sw(...dw) {
                return dw[Kc[4]] = Kc[16], ww[Kc[11]](dw[Kc[0]] >> dw[Kc[1]] & Kc[17] | Kc[40])
              }

              function Kw(...dw) {
                return dw[Kc[4]] = Kc[1], (4294967168 & dw[Kc[0]]) == Kc[0] ? ww[Kc[11]](dw[Kc[0]]) : (dw[Kc[49]] = "", (4294965248 & dw[Kc[0]]) == Kc[0] ? dw[Kc[49]] = ww[Kc[11]](dw[Kc[0]] >> Kc[18] & Kc[50] | Kc[57]) : (4294901760 & dw[Kc[0]]) == Kc[0] ? Cc(xw(dw[Kc[0]]), dw[Kc[49]] = ww[Kc[11]](dw[Kc[0]] >> Kc[21] & Kc[51] | Kc[63]), dw[Kc[49]] += sw(dw[Kc[0]], Kc[18])) : (4292870144 & dw[Kc[0]]) == Kc[0] && Cc(dw[Kc[49]] = ww[Kc[11]](dw[Kc[0]] >> Kc[52] & Kc[20] | Kc[59]), dw[Kc[49]] += sw(dw[Kc[0]], Kc[21]), dw[Kc[49]] += sw(dw[Kc[0]], Kc[18])), dw[Kc[49]] += ww[Kc[11]](dw[Kc[0]] & Kc[17] | Kc[40]), dw[Kc[49]])
              }

              function vw(...dw) {
                if (dw[Kc[4]] = Kc[0], ww[Kc[56]] >= ww[Kc[13]]) throw Error(ow(Kc[72]));
                if (Cc(dw[Kc[50]] = ww[Kc[8]][ww[Kc[56]]] & Kc[3], ww[Kc[56]]++), (dw[Kc[50]] & Kc[57]) == Kc[40]) return dw[Kc[50]] & Kc[17];
                throw Error(function(ww) {
                  return typeof Gt[ww] === Kc[10] ? Gt[ww] = function(...ww) {
                    for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'OIY5qj#tgCa&di$_pP]3r+)|BunkQ"J!mZ.}G;W{:%9L`>XF(y^cxVb/DvKS6h<?H~8*sAfEM[ole@NUR7,zw420=1T', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[55]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[53]] = Kc[0]; ww[Kc[53]] < ww[Kc[15]]; ww[Kc[53]]++)
                      if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[23]][ww[Kc[53]]]), ww[Kc[43]] !== -Kc[1])
                        if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
                        else {
                          Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[Kc[55]] |= ww[Kc[54]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                          do {
                            Cc(ww[Kc[8]].push(ww[Kc[55]] & Kc[3]), ww[Kc[55]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                          } while (ww[Kc[28]] > Kc[20]);
                          ww[Kc[54]] = -Kc[1]
                        } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[55]] | ww[Kc[54]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
                  }(Ft[ww]) : Gt[ww]
                }(141))
              }

              function Ow(...dw) {
                if (dw[Kc[4]] = Kc[0], Cc(dw[-Kc[58]] = Kc[12], dw[Kc[1]] = Kc[12], dw[Kc[13]] = Kc[12], dw[Kc[8]] = Kc[12], dw[-Kc[64]] = Kc[12]), ww[Kc[56]] > ww[Kc[13]]) {
                  function sw(...ww) {
                    for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'dFJ!;c[=Uy(kQq|3gurB05}$2N)DSnb9%O7ZmYzA1/*>Il"i#~aw{&P<W,4_Ge@HV?t]h8sEv`T.xMpj6C^R+f:oLXK', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[-Kc[60]] = ww[Kc[23]].length, ww[Kc[14]] = [], ww[Kc[46]] = Kc[0], ww[-Kc[62]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[59]] = Kc[0]; ww[Kc[59]] < ww[-Kc[60]]; ww[Kc[59]]++)
                      if (ww[-Kc[61]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[59]]]), ww[-Kc[61]] !== -Kc[1])
                        if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[-Kc[61]];
                        else {
                          Cc(ww[Kc[54]] += ww[-Kc[61]] * Kc[26], ww[Kc[46]] |= ww[Kc[54]] << ww[-Kc[62]], ww[-Kc[62]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                          do {
                            Cc(ww[Kc[14]].push(ww[Kc[46]] & Kc[3]), ww[Kc[46]] >>= Kc[2], ww[-Kc[62]] -= Kc[2])
                          } while (ww[-Kc[62]] > Kc[20]);
                          ww[Kc[54]] = -Kc[1]
                        } return ww[Kc[54]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[46]] | ww[Kc[54]] << ww[-Kc[62]]) & Kc[3]), vc(ww[Kc[14]])
                  }

                  function Kw(...ww) {
                    return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = sw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                  }
                  throw Error(Kw(142))
                }
                if (ww[Kc[56]] == ww[Kc[13]]) return Kc[35];
                if (Cc(dw[-Kc[58]] = ww[Kc[8]][ww[Kc[56]]] & Kc[3], ww[Kc[56]]++), (dw[-Kc[58]] & Kc[40]) == Kc[0]) return dw[-Kc[58]];
                if ((dw[-Kc[58]] & Kc[63]) == Kc[57]) {
                  if (Cc(dw[Kc[1]] = vw(), dw[-Kc[64]] = (dw[-Kc[58]] & Kc[50]) << Kc[18] | dw[Kc[1]]), dw[-Kc[64]] >= Kc[40]) return dw[-Kc[64]];
                  {
                    function ow(ww) {
                      var dw, xw, sw, Kw, ow, vw, Ow;
                      for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
                        var Ww = ']`SnZiqdCX/(7"D[z@u&58tfTl>OH~e!1po,s<Pv|b?=^AF}gQ.;+JahWwyIU{4YkjrxK9c$2NRL3)0%G:#EVmBM*6_'.indexOf(dw[Ow]);
                        if (Ww !== -Kc[1])
                          if (vw < Kc[0]) vw = Ww;
                          else {
                            Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                            do {
                              Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
                            } while (ow > Kc[20]);
                            vw = -Kc[1]
                          }
                      }
                      return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
                    }

                    function Ow(...ww) {
                      return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = ow(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                    }
                    throw Error(Ow(143))
                  }
                }
                if ((dw[-Kc[58]] & Kc[59]) == Kc[63]) {
                  if (Cc(dw[Kc[1]] = vw(), dw[Kc[13]] = vw(), dw[-Kc[64]] = (dw[-Kc[58]] & Kc[51]) << Kc[21] | dw[Kc[1]] << Kc[18] | dw[Kc[13]]), dw[-Kc[64]] >= 2048) return xw(dw[-Kc[64]]), dw[-Kc[64]];
                  {
                    function Ww(...ww) {
                      for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[68]] = 'zv5!6"03*#K])>2[SXHF:Y{?N/~uxgq|9jfy$IeCZB8k4Qc1O,+wPl}bE^r;oRmtVDs=TG.a<JLnA@UM_idW(7%p&`h', ww[-Kc[65]] = "" + (ww[Kc[0]] || ""), ww[-Kc[67]] = ww[-Kc[65]].length, ww[Kc[14]] = [], ww[Kc[27]] = Kc[0], ww[-Kc[70]] = Kc[0], ww[-Kc[39]] = -Kc[1]), ww[-Kc[66]] = Kc[0]; ww[-Kc[66]] < ww[-Kc[67]]; ww[-Kc[66]]++)
                        if (ww[Kc[69]] = ww[Kc[68]].indexOf(ww[-Kc[65]][ww[-Kc[66]]]), ww[Kc[69]] !== -Kc[1])
                          if (ww[-Kc[39]] < Kc[0]) ww[-Kc[39]] = ww[Kc[69]];
                          else {
                            Cc(ww[-Kc[39]] += ww[Kc[69]] * Kc[26], ww[Kc[27]] |= ww[-Kc[39]] << ww[-Kc[70]], ww[-Kc[70]] += (ww[-Kc[39]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                            do {
                              Cc(ww[Kc[14]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[-Kc[70]] -= Kc[2])
                            } while (ww[-Kc[70]] > Kc[20]);
                            ww[-Kc[39]] = -Kc[1]
                          } return ww[-Kc[39]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[27]] | ww[-Kc[39]] << ww[-Kc[70]]) & Kc[3]), vc(ww[Kc[14]])
                    }

                    function Sw(...ww) {
                      return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Ww(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                    }
                    throw Error(Sw(Kc[232]))
                  }
                }
                if ((248 & dw[-Kc[58]]) == Kc[59] && (Cc(dw[Kc[1]] = vw(), dw[Kc[13]] = vw(), dw[Kc[8]] = vw(), dw[-Kc[64]] = (dw[-Kc[58]] & Kc[20]) << Kc[52] | dw[Kc[1]] << Kc[21] | dw[Kc[13]] << Kc[18] | dw[Kc[8]]), dw[-Kc[64]] >= Kc[45] && dw[-Kc[64]] <= 1114111)) return dw[-Kc[64]];
                throw Error(function(...ww) {
                  return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(ww) {
                    var dw, xw, sw, Kw, ow, vw, Ow;
                    for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
                      var Ww = ':SgAre8u;tn|sja^xQ7N?f6B=JRC`Y[!$5iHX93T1("KOm},M42)#vLUIyPZ@zb.~<Fw%lc*ED/p&W+k0_do]h>G{qV'.indexOf(dw[Ow]);
                      if (Ww !== -Kc[1])
                        if (vw < Kc[0]) vw = Ww;
                        else {
                          Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                          do {
                            Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
                          } while (ow > Kc[20]);
                          vw = -Kc[1]
                        }
                    }
                    return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
                  }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                }(145))
              }
              Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = String.fromCharCode), Cc(ww[Kc[8]] = Kc[12], ww[Kc[13]] = Kc[12], ww[Kc[56]] = Kc[12]), Cc(ww[Kc[0]].version = ow(Kc[33]), ww[Kc[0]].encode = function(ww) {
                var xw, sw, ow, vw, Ow = dw(ww);
                for (Cc(xw = Ow.length, sw = -Kc[1], ow = void 0, vw = ""); ++sw < xw;) Cc(ow = Ow[sw], vw += Kw(ow));
                return vw
              }, ww[Kc[0]].decode = function(xw) {
                var sw, Kw;
                for (Cc(ww[Kc[8]] = dw(xw), ww[Kc[13]] = ww[Kc[8]].length, ww[Kc[56]] = Kc[0], sw = [], Kw = void 0);
                  (Kw = Ow()) !== Kc[35];) sw.push(Kw);
                return function(...dw) {
                  for (Cc(dw[Kc[4]] = Kc[1], dw[Kc[1]] = dw[Kc[0]].length, dw[Kc[30]] = -Kc[1], dw[Kc[13]] = Kc[12], dw[Kc[14]] = ""); ++dw[Kc[30]] < dw[Kc[1]];) dw[Kc[13]] = dw[Kc[0]][dw[Kc[30]]], dw[Kc[13]] > Kc[91] && Cc(dw[Kc[13]] -= Kc[45], dw[Kc[14]] += ww[Kc[11]](dw[Kc[13]] >>> Kc[46] & Kc[44] | Kc[47]), dw[Kc[13]] = Kc[48] | dw[Kc[13]] & Kc[44]), dw[Kc[14]] += ww[Kc[11]](dw[Kc[13]]);
                  return dw[Kc[14]]
                }(sw)
              })
            }(typeof exports === dw(147) + dw(Kc[103]) ? this.utf8 = {} : exports)
        }
        ow(133) in Wc && Sw(), sc = []
      }
      if (dw === ow(Kc[42]) + ow(Kc[94])) {
        function Cw(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = '"%62xGaAT1qg#{PftrMW)lUYLw>~:vj!sX0mz8I.dni^KB<[@&yb+C;S3FRDN(eZc=$_,VuE4O*p5k?/Q9J]|`H7}ho', ww[-Kc[71]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[-Kc[71]].length, ww[Kc[14]] = [], ww[-Kc[39]] = Kc[0], ww[Kc[38]] = Kc[0], ww[Kc[20]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[15]]; ww[Kc[2]]++)
            if (ww[-Kc[72]] = ww[Kc[11]].indexOf(ww[-Kc[71]][ww[Kc[2]]]), ww[-Kc[72]] !== -Kc[1])
              if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[-Kc[72]];
              else {
                Cc(ww[Kc[20]] += ww[-Kc[72]] * Kc[26], ww[-Kc[39]] |= ww[Kc[20]] << ww[Kc[38]], ww[Kc[38]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[14]].push(ww[-Kc[39]] & Kc[3]), ww[-Kc[39]] >>= Kc[2], ww[Kc[38]] -= Kc[2])
                } while (ww[Kc[38]] > Kc[20]);
                ww[Kc[20]] = -Kc[1]
              } return ww[Kc[20]] > -Kc[1] && ww[Kc[14]].push((ww[-Kc[39]] | ww[Kc[20]] << ww[Kc[38]]) & Kc[3]), vc(ww[Kc[14]])
        }

        function Hw(...ww) {
          return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Cw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
        }

        function bw(...ww) {
          Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = function(...ww) {
            function dw(...ww) {
              return ww[Kc[4]] = Kc[16], ow(sw(vw(ww[Kc[0]]), vw(ww[Kc[1]])))
            }

            function xw(...ww) {
              return ww[Kc[4]] = Kc[15],
                function(...ww) {
                  var dw, xw, sw, Kw;
                  for (Cc(ww[Kc[4]] = Kc[16], ww[Kc[87]] = ww[Kc[1]].length, ww[Kc[59]] = Array()), ww[Kc[13]] = Array(Math.ceil(ww[Kc[0]].length / Kc[16])), dw = Kc[0]; dw < ww[Kc[13]].length; dw++) ww[Kc[13]][dw] = ww[Kc[0]].charCodeAt(dw * Kc[16]) << Kc[2] | ww[Kc[0]].charCodeAt(dw * Kc[16] + Kc[1]);
                  for (; ww[Kc[13]].length > Kc[0];) {
                    for (Cc(Kw = Array(), sw = Kc[0]), dw = Kc[0]; dw < ww[Kc[13]].length; dw++) Cc(sw = (sw << Kc[77]) + ww[Kc[13]][dw], xw = Math.floor(sw / ww[Kc[87]]), sw -= xw * ww[Kc[87]]), (Kw.length > Kc[0] || xw > Kc[0]) && (Kw[Kw.length] = xw);
                    Cc(ww[Kc[59]][ww[Kc[59]].length] = sw, ww[Kc[13]] = Kw)
                  }
                  for (ww[Kc[8]] = "", dw = ww[Kc[59]].length - Kc[1]; dw >= Kc[0]; dw--) ww[Kc[8]] += ww[Kc[1]].charAt(ww[Kc[59]][dw]);
                  for (ww[Kc[18]] = Math.ceil(ww[Kc[0]].length * Kc[2] / (Math.log(ww[Kc[1]].length) / Math.log(Kc[16]))), dw = ww[Kc[8]].length; dw < ww[Kc[18]]; dw++) ww[Kc[8]] = ww[Kc[1]][Kc[0]] + ww[Kc[8]];
                  return ww[Kc[8]]
                }(sw(vw(ww[Kc[0]]), vw(ww[Kc[1]])), ww[Kc[16]])
            }

            function sw(...ww) {
              ww[Kc[4]] = Kc[16], ww[-Kc[17]] = Ow(ww[Kc[0]]), ww[-Kc[17]].length > Kc[77] && (ww[-Kc[17]] = Mw(ww[-Kc[17]], ww[Kc[0]].length * Kc[2]));
              var dw = Array(Kc[77]),
                xw = Array(Kc[77]);
              for (ww[Kc[23]] = Kc[0]; ww[Kc[23]] < Kc[77]; ww[Kc[23]]++) Cc(dw[ww[Kc[23]]] = ww[-Kc[17]][ww[Kc[23]]] ^ Kc[110], xw[ww[Kc[23]]] = ww[-Kc[17]][ww[Kc[23]]] ^ Kc[111]);
              return ww[Kc[14]] = Mw(dw.concat(Ow(ww[Kc[1]])), Kc[79] + ww[Kc[1]].length * Kc[2]), Ww(Mw(xw.concat(ww[Kc[14]]), Oc(function(...ww) {
                return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'Ua6syYg*0w[j@PHAB`izu5="Z^G#K,x$?}XNL(kCQV;o+_tIE&DfFS~v>3mhR2r7lJ]pb4/O:9%qe!T.MWnc|{<1)d8', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[16]].length, ww[Kc[75]] = [], ww[Kc[27]] = Kc[0], ww[-Kc[15]] = Kc[0], ww[-Kc[27]] = -Kc[1]), ww[Kc[76]] = Kc[0]; ww[Kc[76]] < ww[Kc[15]]; ww[Kc[76]]++)
                    if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[Kc[16]][ww[Kc[76]]]), ww[Kc[43]] !== -Kc[1])
                      if (ww[-Kc[27]] < Kc[0]) ww[-Kc[27]] = ww[Kc[43]];
                      else {
                        Cc(ww[-Kc[27]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[-Kc[27]] << ww[-Kc[15]], ww[-Kc[15]] += (ww[-Kc[27]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                        do {
                          Cc(ww[Kc[75]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[-Kc[15]] -= Kc[2])
                        } while (ww[-Kc[15]] > Kc[20]);
                        ww[-Kc[27]] = -Kc[1]
                      } return ww[-Kc[27]] > -Kc[1] && ww[Kc[75]].push((ww[Kc[27]] | ww[-Kc[27]] << ww[-Kc[15]]) & Kc[3]), vc(ww[Kc[75]])
                }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
              }(Kc[69]) + Kc[78], Kc[79], Kc[112])))
            }

            function Kw(...dw) {
              function sw(...ww) {
                return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'zMU0ZW%Ca3Jcnu}#k?rHdBA<hq`LR8S*_gY|s>vI4D!E7~F)f=[6GQwN{l@$PKj1O"x(]oX,e;+pT^:/y2iV.tm&95b', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[16]].length, ww[Kc[14]] = [], ww[Kc[5]] = Kc[0], ww[Kc[80]] = Kc[0], ww[Kc[20]] = -Kc[1]), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[Kc[13]]; ww[Kc[9]]++)
                    if (ww[Kc[24]] = ww[Kc[11]].indexOf(ww[Kc[16]][ww[Kc[9]]]), ww[Kc[24]] !== -Kc[1])
                      if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[Kc[24]];
                      else {
                        Cc(ww[Kc[20]] += ww[Kc[24]] * Kc[26], ww[Kc[5]] |= ww[Kc[20]] << ww[Kc[80]], ww[Kc[80]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                        do {
                          Cc(ww[Kc[14]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[80]] -= Kc[2])
                        } while (ww[Kc[80]] > Kc[20]);
                        ww[Kc[20]] = -Kc[1]
                      } return ww[Kc[20]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[5]] | ww[Kc[20]] << ww[Kc[80]]) & Kc[3]), vc(ww[Kc[14]])
                }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
              }
              dw[Kc[4]] = Kc[1];
              try {
                ww[Kc[13]]
              } catch (xw) {
                ww[Kc[13]] = Kc[0]
              }
              for (Cc(dw[Kc[11]] = ww[Kc[13]] ? sw(Kc[81]) + sw(162) + sw(163) : sw(Kc[81]) + sw(164) + sw(Kc[113]), dw[Kc[16]] = "", dw[Kc[82]] = Kc[12]), dw[Kc[14]] = Kc[0]; dw[Kc[14]] < dw[Kc[0]].length; dw[Kc[14]]++) Cc(dw[Kc[82]] = dw[Kc[0]].charCodeAt(dw[Kc[14]]), dw[Kc[16]] += dw[Kc[11]].charAt(dw[Kc[82]] >>> Kc[14] & Kc[51]) + dw[Kc[11]].charAt(dw[Kc[82]] & Kc[51]));
              return dw[Kc[16]]
            }

            function ow(dw) {
              var xw, sw, Kw, vw;

              function Ow(...ww) {
                return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'vTFdKGgNXAMQsZeRLBaiWpHUblhEIjtVCfSDckqYmuPr%J@_nOo3&*1x0.;`"]2,(^?w)y~|+:6!7984z>}$<{#5[/=', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[16]].length, ww[Kc[86]] = [], ww[Kc[84]] = Kc[0], ww[-Kc[85]] = Kc[0], ww[Kc[20]] = -Kc[1]), ww[Kc[83]] = Kc[0]; ww[Kc[83]] < ww[Kc[15]]; ww[Kc[83]]++)
                    if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[Kc[16]][ww[Kc[83]]]), ww[Kc[43]] !== -Kc[1])
                      if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[Kc[43]];
                      else {
                        Cc(ww[Kc[20]] += ww[Kc[43]] * Kc[26], ww[Kc[84]] |= ww[Kc[20]] << ww[-Kc[85]], ww[-Kc[85]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                        do {
                          Cc(ww[Kc[86]].push(ww[Kc[84]] & Kc[3]), ww[Kc[84]] >>= Kc[2], ww[-Kc[85]] -= Kc[2])
                        } while (ww[-Kc[85]] > Kc[20]);
                        ww[Kc[20]] = -Kc[1]
                      } return ww[Kc[20]] > -Kc[1] && ww[Kc[86]].push((ww[Kc[84]] | ww[Kc[20]] << ww[-Kc[85]]) & Kc[3]), vc(ww[Kc[86]])
                }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
              }
              try {
                ww[Kc[8]]
              } catch (ow) {
                ww[Kc[8]] = ""
              }
              for (Cc(xw = Ow(Kc[102]) + Ow(167) + Ow(168) + Kc[118], sw = "", Kw = dw.length), vw = Kc[0]; vw < Kw; vw += Kc[15]) {
                var Ww, Sw = dw.charCodeAt(vw) << Kc[77] | (vw + Kc[1] < Kw ? dw.charCodeAt(vw + Kc[1]) << Kc[2] : Kc[0]) | (vw + Kc[16] < Kw ? dw.charCodeAt(vw + Kc[16]) : Kc[0]);
                for (Ww = Kc[0]; Ww < Kc[14]; Ww++) vw * Kc[2] + Ww * Kc[18] > dw.length * Kc[2] ? sw += ww[Kc[8]] : sw += xw.charAt(Sw >>> Kc[18] * (Kc[15] - Ww) & Kc[17])
              }
              return sw
            }

            function vw(...ww) {
              var dw, xw;
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[90]] = "", ww[Kc[23]] = -Kc[1]); ++ww[Kc[23]] < ww[Kc[0]].length;) Cc(dw = ww[Kc[0]].charCodeAt(ww[Kc[23]]), xw = ww[Kc[23]] + Kc[1] < ww[Kc[0]].length ? ww[Kc[0]].charCodeAt(ww[Kc[23]] + Kc[1]) : Kc[0]), Kc[47] <= dw && dw <= Kc[88] && Kc[48] <= xw && xw <= Kc[89] && Cc(dw = Kc[45] + ((dw & Kc[44]) << Kc[46]) + (xw & Kc[44]), ww[Kc[23]]++), dw <= Kc[39] ? ww[Kc[90]] += String.fromCharCode(dw) : dw <= Kc[120] ? ww[Kc[90]] += String.fromCharCode(Kc[57] | dw >>> Kc[18] & Kc[50], Kc[40] | dw & Kc[17]) : dw <= Kc[91] ? ww[Kc[90]] += String.fromCharCode(Kc[63] | dw >>> Kc[21] & Kc[51], Kc[40] | dw >>> Kc[18] & Kc[17], Kc[40] | dw & Kc[17]) : dw <= Kc[121] && (ww[Kc[90]] += String.fromCharCode(Kc[59] | dw >>> Kc[52] & Kc[20], Kc[40] | dw >>> Kc[21] & Kc[17], Kc[40] | dw >>> Kc[18] & Kc[17], Kc[40] | dw & Kc[17]));
              return ww[Kc[90]]
            }

            function Ow(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = Array(ww[Kc[0]].length >> Kc[16])), ww[-Kc[94]] = Kc[0]; ww[-Kc[94]] < ww[Kc[1]].length; ww[-Kc[94]]++) ww[Kc[1]][ww[-Kc[94]]] = Kc[0];
              for (ww[-Kc[94]] = Kc[0]; ww[-Kc[94]] < ww[Kc[0]].length * Kc[2]; ww[-Kc[94]] += Kc[2]) ww[Kc[1]][ww[-Kc[94]] >> Kc[27]] |= (ww[Kc[0]].charCodeAt(ww[-Kc[94]] / Kc[2]) & Kc[3]) << Kc[65] - ww[-Kc[94]] % Kc[95];
              return ww[Kc[1]]
            }

            function Ww(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = ""), ww[Kc[23]] = Kc[0]; ww[Kc[23]] < ww[Kc[0]].length * Kc[95]; ww[Kc[23]] += Kc[2]) ww[Kc[1]] += String.fromCharCode(ww[Kc[0]][ww[Kc[23]] >> Kc[27]] >>> Kc[65] - ww[Kc[23]] % Kc[95] & Kc[3]);
              return ww[Kc[1]]
            }

            function Sw(...ww) {
              return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]] | ww[Kc[0]] << Kc[95] - ww[Kc[1]]
            }

            function Cw(...ww) {
              return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]]
            }

            function Hw(...ww) {
              return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ~ww[Kc[0]] & ww[Kc[16]]
            }

            function bw(...ww) {
              return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ww[Kc[0]] & ww[Kc[16]] ^ ww[Kc[1]] & ww[Kc[16]]
            }

            function mw(...ww) {
              return ww[Kc[4]] = Kc[1], Sw(ww[Kc[0]], Kc[16]) ^ Sw(ww[Kc[0]], Kc[31]) ^ Sw(ww[Kc[0]], Kc[125])
            }

            function Dw(...ww) {
              return ww[Kc[4]] = Kc[1], Sw(ww[Kc[0]], Kc[18]) ^ Sw(ww[Kc[0]], Kc[119]) ^ Sw(ww[Kc[0]], Kc[126])
            }

            function Yw(...ww) {
              return ww[Kc[4]] = Kc[1], Sw(ww[Kc[0]], Kc[20]) ^ Sw(ww[Kc[0]], Kc[52]) ^ Cw(ww[Kc[0]], Kc[15])
            }

            function tw(ww) {
              return Sw(ww, Kc[127]) ^ Sw(ww, Kc[96]) ^ Cw(ww, Kc[46])
            }

            function Mw(...dw) {
              var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Mw, Vw, Iw;
              for (Cc(dw[Kc[4]] = Kc[16], dw[-Kc[97]] = new Array(Kc[197], -Kc[198], Kc[199], -Kc[200], Kc[201], -Kc[202], Kc[203], Kc[204]), dw[Kc[15]] = new Array(Kc[98])), Cc(dw[Kc[0]][dw[Kc[1]] >> Kc[27]] |= Kc[40] << Kc[65] - dw[Kc[1]] % Kc[95], dw[Kc[0]][(dw[Kc[1]] + Kc[98] >> Kc[24] << Kc[14]) + Kc[51]] = dw[Kc[1]]), Cw = Kc[0]; Cw < dw[Kc[0]].length; Cw += Kc[77]) {
                for (Cc(xw = dw[-Kc[97]][Kc[0]], sw = dw[-Kc[97]][Kc[1]], Kw = dw[-Kc[97]][Kc[16]], ow = dw[-Kc[97]][Kc[15]], vw = dw[-Kc[97]][Kc[14]], Ow = dw[-Kc[97]][Kc[27]], Ww = dw[-Kc[97]][Kc[18]], Sw = dw[-Kc[97]][Kc[20]]), Mw = Kc[0]; Mw < Kc[98]; Mw++) Cc(Mw < Kc[77] ? dw[Kc[15]][Mw] = dw[Kc[0]][Mw + Cw] : dw[Kc[15]][Mw] = nw(nw(nw(tw(dw[Kc[15]][Mw - Kc[16]]), dw[Kc[15]][Mw - Kc[20]]), Yw(dw[Kc[15]][Mw - Kc[51]])), dw[Kc[15]][Mw - Kc[77]]), Vw = nw(nw(nw(nw(Sw, Dw(vw)), Hw(vw, Ow, Ww)), ww[Kc[16]][Mw]), dw[Kc[15]][Mw]), Iw = nw(mw(xw), bw(xw, sw, Kw)), Sw = Ww, Ww = Ow, Ow = vw, vw = nw(ow, Vw), ow = Kw, Kw = sw, sw = xw, xw = nw(Vw, Iw));
                Cc(dw[-Kc[97]][Kc[0]] = nw(xw, dw[-Kc[97]][Kc[0]]), dw[-Kc[97]][Kc[1]] = nw(sw, dw[-Kc[97]][Kc[1]]), dw[-Kc[97]][Kc[16]] = nw(Kw, dw[-Kc[97]][Kc[16]]), dw[-Kc[97]][Kc[15]] = nw(ow, dw[-Kc[97]][Kc[15]]), dw[-Kc[97]][Kc[14]] = nw(vw, dw[-Kc[97]][Kc[14]]), dw[-Kc[97]][Kc[27]] = nw(Ow, dw[-Kc[97]][Kc[27]]), dw[-Kc[97]][Kc[18]] = nw(Ww, dw[-Kc[97]][Kc[18]]), dw[-Kc[97]][Kc[20]] = nw(Sw, dw[-Kc[97]][Kc[20]]))
              }
              return dw[-Kc[97]]
            }

            function nw(...ww) {
              return Cc(ww[Kc[4]] = Kc[16], ww[Kc[99]] = (ww[Kc[0]] & Kc[91]) + (ww[Kc[1]] & Kc[91]), ww[-Kc[100]] = (ww[Kc[0]] >> Kc[77]) + (ww[Kc[1]] >> Kc[77]) + (ww[Kc[99]] >> Kc[77])), ww[-Kc[100]] << Kc[77] | ww[Kc[99]] & Kc[91]
            }
            return Cc(ww[Kc[4]] = Kc[0], ww[Kc[13]] = Kc[0], ww[Kc[8]] = ""), ww[Kc[16]] = new Array(Kc[132], Kc[133], -Kc[134], -Kc[135], Kc[136], Kc[137], -Kc[138], -Kc[139], -Kc[140], Kc[141], Kc[142], Kc[143], Kc[144], -Kc[145], -Kc[146], -Kc[147], -Kc[148], -Kc[149], Kc[150], Kc[151], Kc[152], Kc[153], Kc[154], Kc[155], -Kc[156], -Kc[157], -Kc[158], -Kc[159], -Kc[160], -Kc[161], Kc[162], Kc[163], Kc[164], Kc[165], Kc[166], Kc[167], Kc[168], Kc[169], -Kc[170], -Kc[171], -Kc[172], -Kc[173], -Kc[174], -Kc[175], -Kc[176], -Kc[177], -Kc[178], Kc[179], Kc[180], Kc[181], Kc[182], Kc[183], Kc[184], Kc[185], Kc[186], Kc[187], Kc[188], Kc[189], -Kc[190], -Kc[191], -Kc[192], -Kc[193], -Kc[194], -Kc[195]), {
              hex: function(...ww) {
                return ww[Kc[4]] = Kc[1], Kw(function(...ww) {
                  return ww[Kc[4]] = Kc[1], Ww(Mw(Ow(ww[Kc[0]]), ww[Kc[0]].length * Kc[2]))
                }(vw(ww[Kc[0]])))
              },
              b64: dw,
              any: xw,
              hex_hmac: function(...ww) {
                return ww[Kc[4]] = Kc[16], Kw(sw(vw(ww[Kc[0]]), vw(ww[Kc[1]])))
              },
              b64_hmac: dw,
              any_hmac: xw
            }
          }(), console.log(ww[Kc[11]]))
        }

        function mw(...dw) {
          var xw;
          if (Cc(dw[Kc[4]] = Kc[0], xw = function(...dw) {
              return sc = dw, Ww[ww].apply(this)
            }, dw[Kc[11]] = sw[ww]), dw[Kc[11]]) {
            function Kw(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'ywx3C1cLY!7fh895"PD6VrHz=eS^N%@Itgj(2MU+i]mXv#W[JlO>kK){Z4:/d}*FQ&`$<?u;0aq.|EbBRTos~G,_pnA', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[-Kc[101]] = ww[Kc[16]].length, ww[Kc[102]] = [], ww[Kc[5]] = Kc[0], ww[Kc[106]] = Kc[0], ww[Kc[103]] = -Kc[1]), ww[-Kc[104]] = Kc[0]; ww[-Kc[104]] < ww[-Kc[101]]; ww[-Kc[104]]++)
                if (ww[-Kc[105]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[-Kc[104]]]), ww[-Kc[105]] !== -Kc[1])
                  if (ww[Kc[103]] < Kc[0]) ww[Kc[103]] = ww[-Kc[105]];
                  else {
                    Cc(ww[Kc[103]] += ww[-Kc[105]] * Kc[26], ww[Kc[5]] |= ww[Kc[103]] << ww[Kc[106]], ww[Kc[106]] += (ww[Kc[103]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                    do {
                      Cc(ww[Kc[102]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[106]] -= Kc[2])
                    } while (ww[Kc[106]] > Kc[20]);
                    ww[Kc[103]] = -Kc[1]
                  } return ww[Kc[103]] > -Kc[1] && ww[Kc[102]].push((ww[Kc[5]] | ww[Kc[103]] << ww[Kc[106]]) & Kc[3]), vc(ww[Kc[102]])
            }

            function ow(...ww) {
              return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Kw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
            }

            function vw() {
              var ww = function(...ww) {
                function dw(...ww) {
                  return ww[Kc[4]] = Kc[16], vw(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])))
                }

                function xw(...ww) {
                  return ww[Kc[4]] = Kc[15],
                    function(ww, dw) {
                      var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw = dw.length;
                      for (xw = Array(), sw = Array(Math.ceil(ww.length / Kc[16])), vw = Kc[0]; vw < sw.length; vw++) sw[vw] = ww.charCodeAt(vw * Kc[16]) << Kc[2] | ww.charCodeAt(vw * Kc[16] + Kc[1]);
                      for (; sw.length > Kc[0];) {
                        for (Cc(Sw = Array(), Ww = Kc[0]), vw = Kc[0]; vw < sw.length; vw++) Cc(Ww = (Ww << Kc[77]) + sw[vw], Ow = Math.floor(Ww / Cw), Ww -= Ow * Cw), (Sw.length > Kc[0] || Ow > Kc[0]) && (Sw[Sw.length] = Ow);
                        Cc(xw[xw.length] = Ww, sw = Sw)
                      }
                      for (Kw = "", vw = xw.length - Kc[1]; vw >= Kc[0]; vw--) Kw += dw.charAt(xw[vw]);
                      for (ow = Math.ceil(ww.length * Kc[2] / (Math.log(dw.length) / Math.log(Kc[16]))), vw = Kw.length; vw < ow; vw++) Kw = dw[Kc[0]] + Kw;
                      return Kw
                    }(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])), ww[Kc[16]])
                }

                function sw(...ww) {
                  ww[Kc[4]] = Kc[16], ww[Kc[31]] = Ww(ww[Kc[0]]), ww[Kc[31]].length > Kc[77] && (ww[Kc[31]] = nw(ww[Kc[31]], ww[Kc[0]].length * Kc[2]));
                  var dw = Array(Kc[77]),
                    xw = Array(Kc[77]);
                  for (ww[Kc[23]] = Kc[0]; ww[Kc[23]] < Kc[77]; ww[Kc[23]]++) Cc(dw[ww[Kc[23]]] = ww[Kc[31]][ww[Kc[23]]] ^ Kc[110], xw[ww[Kc[23]]] = ww[Kc[31]][ww[Kc[23]]] ^ Kc[111]);
                  return ww[Kc[21]] = nw(dw.concat(Ww(ww[Kc[1]])), Kc[79] + ww[Kc[1]].length * Kc[2]), Sw(nw(xw.concat(ww[Kc[21]]), Oc(function(...ww) {
                    return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                      for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[109]] = 'Pqe^A)7;azj9?vf.TZ=hn&3,mBC~1]_IGDoUHJ:b[rVL#<+Oi}yl|%*uK(k"4`EsxdQtYRMFp!gWS$0c>@2{X/5w68N', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[14]] = [], ww[Kc[17]] = Kc[0], ww[Kc[18]] = Kc[0], ww[Kc[107]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[13]]; ww[Kc[2]]++)
                        if (ww[Kc[43]] = ww[-Kc[109]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
                          if (ww[Kc[107]] < Kc[0]) ww[Kc[107]] = ww[Kc[43]];
                          else {
                            Cc(ww[Kc[107]] += ww[Kc[43]] * Kc[26], ww[Kc[17]] |= ww[Kc[107]] << ww[Kc[18]], ww[Kc[18]] += (ww[Kc[107]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                            do {
                              Cc(ww[Kc[14]].push(ww[Kc[17]] & Kc[3]), ww[Kc[17]] >>= Kc[2], ww[Kc[18]] -= Kc[2])
                            } while (ww[Kc[18]] > Kc[20]);
                            ww[Kc[107]] = -Kc[1]
                          } return ww[Kc[107]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[17]] | ww[Kc[107]] << ww[Kc[18]]) & Kc[3]), vc(ww[Kc[14]])
                    }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                  }(Kc[53]) + Kc[78], Kc[79], Kc[112])))
                }

                function Kw(dw) {
                  var xw, sw, Kw, Ow;

                  function Ww(...ww) {
                    return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                      for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'i:FEmVfYAPkSqspIhDeu0vnr|*wURl2]b/a?}4O$9+d>1=`jc(Z"L7!gtN<Q&.J6BC3MK@,xH5^{yzW#X~%)[8Go_T;', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[16]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[113]] = -Kc[1]), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[Kc[13]]; ww[Kc[9]]++)
                        if (ww[Kc[114]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[Kc[9]]]), ww[Kc[114]] !== -Kc[1])
                          if (ww[-Kc[113]] < Kc[0]) ww[-Kc[113]] = ww[Kc[114]];
                          else {
                            Cc(ww[-Kc[113]] += ww[Kc[114]] * Kc[26], ww[Kc[27]] |= ww[-Kc[113]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[113]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                            do {
                              Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                            } while (ww[Kc[28]] > Kc[20]);
                            ww[-Kc[113]] = -Kc[1]
                          } return ww[-Kc[113]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[-Kc[113]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
                    }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                  }
                  try {
                    ww[Kc[11]]
                  } catch (vw) {
                    ww[Kc[11]] = Kc[0]
                  }
                  for (Cc(xw = ww[Kc[11]] ? ow(Kc[41]) + ow(180) + ow(181) : ow(Kc[41]) + Ww(182) + Ww(183), sw = "", Kw = void 0), Ow = Kc[0]; Ow < dw.length; Ow++) Cc(Kw = dw.charCodeAt(Ow), sw += xw.charAt(Kw >>> Kc[14] & Kc[51]) + xw.charAt(Kw & Kc[51]));
                  return sw
                }

                function vw(...dw) {
                  function sw(...ww) {
                    return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                      for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'x]/%1:z|$!>;JkC#V{S&aML*pjY6?X7Bw0Qb+5ETc,yhR)=^v<eoD~f3}9@P2`rmgNAi4Z_qlItOFHKu[8n(U".sGWd', ww[Kc[90]] = "" + (ww[Kc[0]] || ""), ww[-Kc[98]] = ww[Kc[90]].length, ww[Kc[8]] = [], ww[Kc[116]] = Kc[0], ww[Kc[117]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[115]] = Kc[0]; ww[Kc[115]] < ww[-Kc[98]]; ww[Kc[115]]++)
                        if (ww[Kc[24]] = ww[Kc[1]].indexOf(ww[Kc[90]][ww[Kc[115]]]), ww[Kc[24]] !== -Kc[1])
                          if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[24]];
                          else {
                            Cc(ww[Kc[54]] += ww[Kc[24]] * Kc[26], ww[Kc[116]] |= ww[Kc[54]] << ww[Kc[117]], ww[Kc[117]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                            do {
                              Cc(ww[Kc[8]].push(ww[Kc[116]] & Kc[3]), ww[Kc[116]] >>= Kc[2], ww[Kc[117]] -= Kc[2])
                            } while (ww[Kc[117]] > Kc[20]);
                            ww[Kc[54]] = -Kc[1]
                          } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[116]] | ww[Kc[54]] << ww[Kc[117]]) & Kc[3]), vc(ww[Kc[8]])
                    }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                  }
                  dw[Kc[4]] = Kc[1];
                  try {
                    ww[Kc[23]]
                  } catch (xw) {
                    ww[Kc[23]] = ""
                  }
                  for (Cc(dw[Kc[11]] = sw(184) + sw(Kc[106]) + sw(Kc[7]) + Kc[118], dw[Kc[106]] = "", dw[Kc[13]] = dw[Kc[0]].length), dw[Kc[119]] = Kc[0]; dw[Kc[119]] < dw[Kc[13]]; dw[Kc[119]] += Kc[15])
                    for (dw[Kc[27]] = dw[Kc[0]].charCodeAt(dw[Kc[119]]) << Kc[77] | (dw[Kc[119]] + Kc[1] < dw[Kc[13]] ? dw[Kc[0]].charCodeAt(dw[Kc[119]] + Kc[1]) << Kc[2] : Kc[0]) | (dw[Kc[119]] + Kc[16] < dw[Kc[13]] ? dw[Kc[0]].charCodeAt(dw[Kc[119]] + Kc[16]) : Kc[0]), dw[Kc[18]] = Kc[0]; dw[Kc[18]] < Kc[14]; dw[Kc[18]]++) dw[Kc[119]] * Kc[2] + dw[Kc[18]] * Kc[18] > dw[Kc[0]].length * Kc[2] ? dw[Kc[106]] += ww[Kc[23]] : dw[Kc[106]] += dw[Kc[11]].charAt(dw[Kc[27]] >>> Kc[18] * (Kc[15] - dw[Kc[18]]) & Kc[17]);
                  return dw[Kc[106]]
                }

                function Ow(...ww) {
                  var dw, xw;
                  for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = "", ww[Kc[23]] = -Kc[1]); ++ww[Kc[23]] < ww[Kc[0]].length;) Cc(dw = ww[Kc[0]].charCodeAt(ww[Kc[23]]), xw = ww[Kc[23]] + Kc[1] < ww[Kc[0]].length ? ww[Kc[0]].charCodeAt(ww[Kc[23]] + Kc[1]) : Kc[0]), Kc[47] <= dw && dw <= Kc[88] && Kc[48] <= xw && xw <= Kc[89] && Cc(dw = Kc[45] + ((dw & Kc[44]) << Kc[46]) + (xw & Kc[44]), ww[Kc[23]]++), dw <= Kc[39] ? ww[Kc[11]] += String.fromCharCode(dw) : dw <= Kc[120] ? ww[Kc[11]] += String.fromCharCode(Kc[57] | dw >>> Kc[18] & Kc[50], Kc[40] | dw & Kc[17]) : dw <= Kc[91] ? ww[Kc[11]] += String.fromCharCode(Kc[63] | dw >>> Kc[21] & Kc[51], Kc[40] | dw >>> Kc[18] & Kc[17], Kc[40] | dw & Kc[17]) : dw <= Kc[121] && (ww[Kc[11]] += String.fromCharCode(Kc[59] | dw >>> Kc[52] & Kc[20], Kc[40] | dw >>> Kc[21] & Kc[17], Kc[40] | dw >>> Kc[18] & Kc[17], Kc[40] | dw & Kc[17]));
                  return ww[Kc[11]]
                }

                function Ww(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = Array(ww[Kc[0]].length >> Kc[16])), ww[Kc[23]] = Kc[0]; ww[Kc[23]] < ww[Kc[1]].length; ww[Kc[23]]++) ww[Kc[1]][ww[Kc[23]]] = Kc[0];
                  for (ww[Kc[23]] = Kc[0]; ww[Kc[23]] < ww[Kc[0]].length * Kc[2]; ww[Kc[23]] += Kc[2]) ww[Kc[1]][ww[Kc[23]] >> Kc[27]] |= (ww[Kc[0]].charCodeAt(ww[Kc[23]] / Kc[2]) & Kc[3]) << Kc[65] - ww[Kc[23]] % Kc[95];
                  return ww[Kc[1]]
                }

                function Sw(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[124]] = ""), ww[-Kc[123]] = Kc[0]; ww[-Kc[123]] < ww[Kc[0]].length * Kc[95]; ww[-Kc[123]] += Kc[2]) ww[-Kc[124]] += String.fromCharCode(ww[Kc[0]][ww[-Kc[123]] >> Kc[27]] >>> Kc[65] - ww[-Kc[123]] % Kc[95] & Kc[3]);
                  return ww[-Kc[124]]
                }

                function Cw(...ww) {
                  return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]] | ww[Kc[0]] << Kc[95] - ww[Kc[1]]
                }

                function Hw(...ww) {
                  return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]]
                }

                function bw(...ww) {
                  return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ~ww[Kc[0]] & ww[Kc[16]]
                }

                function mw(...ww) {
                  return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ww[Kc[0]] & ww[Kc[16]] ^ ww[Kc[1]] & ww[Kc[16]]
                }

                function Dw(ww) {
                  return Cw(ww, Kc[16]) ^ Cw(ww, Kc[31]) ^ Cw(ww, Kc[125])
                }

                function Yw(...ww) {
                  return ww[Kc[4]] = Kc[1], Cw(ww[Kc[0]], Kc[18]) ^ Cw(ww[Kc[0]], Kc[119]) ^ Cw(ww[Kc[0]], Kc[126])
                }

                function tw(ww) {
                  return Cw(ww, Kc[20]) ^ Cw(ww, Kc[52]) ^ Hw(ww, Kc[15])
                }

                function Mw(...ww) {
                  return ww[Kc[4]] = Kc[1], Cw(ww[Kc[0]], Kc[127]) ^ Cw(ww[Kc[0]], Kc[96]) ^ Hw(ww[Kc[0]], Kc[46])
                }

                function nw(...dw) {
                  var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, nw, Iw;
                  for (Cc(dw[Kc[4]] = Kc[16], dw[Kc[196]] = new Array(Kc[197], -Kc[198], Kc[199], -Kc[200], Kc[201], -Kc[202], Kc[203], Kc[204]), dw[Kc[15]] = new Array(Kc[98])), Cc(dw[Kc[0]][dw[Kc[1]] >> Kc[27]] |= Kc[40] << Kc[65] - dw[Kc[1]] % Kc[95], dw[Kc[0]][(dw[Kc[1]] + Kc[98] >> Kc[24] << Kc[14]) + Kc[51]] = dw[Kc[1]]), Cw = Kc[0]; Cw < dw[Kc[0]].length; Cw += Kc[77]) {
                    for (Cc(xw = dw[Kc[196]][Kc[0]], sw = dw[Kc[196]][Kc[1]], Kw = dw[Kc[196]][Kc[16]], ow = dw[Kc[196]][Kc[15]], vw = dw[Kc[196]][Kc[14]], Ow = dw[Kc[196]][Kc[27]], Ww = dw[Kc[196]][Kc[18]], Sw = dw[Kc[196]][Kc[20]]), Hw = Kc[0]; Hw < Kc[98]; Hw++) Cc(Hw < Kc[77] ? dw[Kc[15]][Hw] = dw[Kc[0]][Hw + Cw] : dw[Kc[15]][Hw] = Vw(Vw(Vw(Mw(dw[Kc[15]][Hw - Kc[16]]), dw[Kc[15]][Hw - Kc[20]]), tw(dw[Kc[15]][Hw - Kc[51]])), dw[Kc[15]][Hw - Kc[77]]), nw = Vw(Vw(Vw(Vw(Sw, Yw(vw)), bw(vw, Ow, Ww)), ww[Kc[13]][Hw]), dw[Kc[15]][Hw]), Iw = Vw(Dw(xw), mw(xw, sw, Kw)), Sw = Ww, Ww = Ow, Ow = vw, vw = Vw(ow, nw), ow = Kw, Kw = sw, sw = xw, xw = Vw(nw, Iw));
                    Cc(dw[Kc[196]][Kc[0]] = Vw(xw, dw[Kc[196]][Kc[0]]), dw[Kc[196]][Kc[1]] = Vw(sw, dw[Kc[196]][Kc[1]]), dw[Kc[196]][Kc[16]] = Vw(Kw, dw[Kc[196]][Kc[16]]), dw[Kc[196]][Kc[15]] = Vw(ow, dw[Kc[196]][Kc[15]]), dw[Kc[196]][Kc[14]] = Vw(vw, dw[Kc[196]][Kc[14]]), dw[Kc[196]][Kc[27]] = Vw(Ow, dw[Kc[196]][Kc[27]]), dw[Kc[196]][Kc[18]] = Vw(Ww, dw[Kc[196]][Kc[18]]), dw[Kc[196]][Kc[20]] = Vw(Sw, dw[Kc[196]][Kc[20]]))
                  }
                  return dw[Kc[196]]
                }

                function Vw(...ww) {
                  return Cc(ww[Kc[4]] = Kc[16], ww[-Kc[205]] = (ww[Kc[0]] & Kc[91]) + (ww[Kc[1]] & Kc[91]), ww[Kc[23]] = (ww[Kc[0]] >> Kc[77]) + (ww[Kc[1]] >> Kc[77]) + (ww[-Kc[205]] >> Kc[77])), ww[Kc[23]] << Kc[77] | ww[-Kc[205]] & Kc[91]
                }
                return Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = Kc[0], ww[Kc[23]] = ""), ww[Kc[13]] = new Array(Kc[132], Kc[133], -Kc[134], -Kc[135], Kc[136], Kc[137], -Kc[138], -Kc[139], -Kc[140], Kc[141], Kc[142], Kc[143], Kc[144], -Kc[145], -Kc[146], -Kc[147], -Kc[148], -Kc[149], Kc[150], Kc[151], Kc[152], Kc[153], Kc[154], Kc[155], -Kc[156], -Kc[157], -Kc[158], -Kc[159], -Kc[160], -Kc[161], Kc[162], Kc[163], Kc[164], Kc[165], Kc[166], Kc[167], Kc[168], Kc[169], -Kc[170], -Kc[171], -Kc[172], -Kc[173], -Kc[174], -Kc[175], -Kc[176], -Kc[177], -Kc[178], Kc[179], Kc[180], Kc[181], Kc[182], Kc[183], Kc[184], Kc[185], Kc[186], Kc[187], Kc[188], Kc[189], -Kc[190], -Kc[191], -Kc[192], -Kc[193], -Kc[194], -Kc[195]), {
                  hex: function(...ww) {
                    return ww[Kc[4]] = Kc[1], Kw(function(...ww) {
                      return ww[Kc[4]] = Kc[1], Sw(nw(Ww(ww[Kc[0]]), ww[Kc[0]].length * Kc[2]))
                    }(Ow(ww[Kc[0]])))
                  },
                  b64: dw,
                  any: xw,
                  hex_hmac: function(...ww) {
                    return ww[Kc[4]] = Kc[16], Kw(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])))
                  },
                  b64_hmac: dw,
                  any_hmac: xw
                }
              }();
              console.log(ww)
            }
            ow(169) + "P" in Wc && vw(), dw[Kc[11]]
          }
          return xw
        }
        Hw(Kc[97]) + Kc[23] in Wc && bw(), Ow = xc[ww] || (xc[ww] = mw())
      } else Ow = Ww[ww]();
      if (xw === ow(Kc[100]) + ow(188)) {
        function Dw(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[27]] = 'w>/z2CKcL7Q.Pilg`|*){;qR}:Ad<&,h51F36xYvbjI0pGmHZXy4kE[tWNon!9r8O@Se+B#a$%f(s~JT="?D^_MV]uU', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[206]] = ww[Kc[16]].length, ww[Kc[210]] = [], ww[Kc[209]] = Kc[0], ww[Kc[107]] = Kc[0], ww[-Kc[207]] = -Kc[1]), ww[Kc[208]] = Kc[0]; ww[Kc[208]] < ww[Kc[206]]; ww[Kc[208]]++)
            if (ww[Kc[24]] = ww[Kc[27]].indexOf(ww[Kc[16]][ww[Kc[208]]]), ww[Kc[24]] !== -Kc[1])
              if (ww[-Kc[207]] < Kc[0]) ww[-Kc[207]] = ww[Kc[24]];
              else {
                Cc(ww[-Kc[207]] += ww[Kc[24]] * Kc[26], ww[Kc[209]] |= ww[-Kc[207]] << ww[Kc[107]], ww[Kc[107]] += (ww[-Kc[207]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[210]].push(ww[Kc[209]] & Kc[3]), ww[Kc[209]] >>= Kc[2], ww[Kc[107]] -= Kc[2])
                } while (ww[Kc[107]] > Kc[20]);
                ww[-Kc[207]] = -Kc[1]
              } return ww[-Kc[207]] > -Kc[1] && ww[Kc[210]].push((ww[Kc[209]] | ww[-Kc[207]] << ww[Kc[107]]) & Kc[3]), vc(ww[Kc[210]])
        }

        function Yw(...ww) {
          return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Dw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
        }
        return Yw(189) + "L" in Wc && (module.exports = async (ww = (...ww) => {
          throw ww[Kc[4]] = Kc[0], new Error(function(...ww) {
            if (ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10]) return Gt[ww[Kc[0]]] = function(...ww) {
              for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'Ou52tB$rh.c7"A>%&lI1+3XJ8mk(<USF?}b|[p_^fvTVRwYxy`!zsC~GgdEo)4,#j06ia9q=H:DenQKMNP{Z]@/;LW*', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[122]] = ww[Kc[16]].length, ww[Kc[14]] = [], ww[-Kc[106]] = Kc[0], ww[-Kc[65]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[122]]; ww[Kc[2]]++)
                if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
                  if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
                  else {
                    Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[-Kc[106]] |= ww[Kc[54]] << ww[-Kc[65]], ww[-Kc[65]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                    do {
                      Cc(ww[Kc[14]].push(ww[-Kc[106]] & Kc[3]), ww[-Kc[106]] >>= Kc[2], ww[-Kc[65]] -= Kc[2])
                    } while (ww[-Kc[65]] > Kc[20]);
                    ww[Kc[54]] = -Kc[1]
                  } ww[Kc[54]] > -Kc[1] && ww[Kc[14]].push((ww[-Kc[106]] | ww[Kc[54]] << ww[-Kc[65]]) & Kc[3]);
              return vc(ww[Kc[14]])
            }(Ft[ww[Kc[0]]]);
            return Gt[ww[Kc[0]]]
          }(190))
        }) => {
          const dw = new Set(process.argv.slice(Kc[16]));
          if (!dw.has(function(...ww) {
              if (ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10]) return Gt[ww[Kc[0]]] = function(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = '7fDGmMeIOlCaYZBbiVTcSAWFPXgErqhHnRkUKosjLNdtQJup]v{";1w<_2x,=!/8&[%$?*6y04|:3.(}@~)^+9`>5z#', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[113]] = ww[Kc[16]].length, ww[Kc[8]] = [], ww[Kc[5]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc[208]] = -Kc[1]), ww[-Kc[211]] = Kc[0]; ww[-Kc[211]] < ww[Kc[113]]; ww[-Kc[211]]++)
                  if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[-Kc[211]]]), ww[Kc[43]] !== -Kc[1])
                    if (ww[Kc[208]] < Kc[0]) ww[Kc[208]] = ww[Kc[43]];
                    else {
                      Cc(ww[Kc[208]] += ww[Kc[43]] * Kc[26], ww[Kc[5]] |= ww[Kc[208]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[208]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                      do {
                        Cc(ww[Kc[8]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                      } while (ww[Kc[28]] > Kc[20]);
                      ww[Kc[208]] = -Kc[1]
                    } ww[Kc[208]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[5]] | ww[Kc[208]] << ww[Kc[28]]) & Kc[3]);
                return vc(ww[Kc[8]])
              }(Ft[ww[Kc[0]]]);
              return Gt[ww[Kc[0]]]
            }(191))) {
            if (dw.size !== Kc[1]) return Kc[35];
            if (!dw.has(Kc[224])) return Kc[35]
          }
          return await (async () => {
            function dw(...ww) {
              return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = '7BcTXDHLlInJdMoUGjkChg_1[)],yx/+#v!|58*:?w{4902rZQWFVNa=f~A6`O}3s."E@iY(pz%qK^$bmu&S>P;R<te', ww[Kc[106]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[106]].length, ww[Kc[38]] = [], ww[Kc[5]] = Kc[0], ww[Kc[18]] = Kc[0], ww[Kc[212]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[15]]; ww[Kc[2]]++)
                  if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[Kc[106]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
                    if (ww[Kc[212]] < Kc[0]) ww[Kc[212]] = ww[Kc[43]];
                    else {
                      Cc(ww[Kc[212]] += ww[Kc[43]] * Kc[26], ww[Kc[5]] |= ww[Kc[212]] << ww[Kc[18]], ww[Kc[18]] += (ww[Kc[212]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                      do {
                        Cc(ww[Kc[38]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[18]] -= Kc[2])
                      } while (ww[Kc[18]] > Kc[20]);
                      ww[Kc[212]] = -Kc[1]
                    } ww[Kc[212]] > -Kc[1] && ww[Kc[38]].push((ww[Kc[5]] | ww[Kc[212]] << ww[Kc[18]]) & Kc[3]);
                return vc(ww[Kc[38]])
              }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
            }
            return void 0 === await ww() ? dw(194) + Kc[229] : ""
          })(), Kc[213]
        }), {
          [Yw(195) + Yw(196)]: Ow
        }
      } {
        function tw(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[214]] = 'iwV.uX_mINxRS}2;?^z:vk+lK4[jeDy6QJHtf(Z071W@#Uo5h>`n8TCY{dF<qc9B!s|3*,a]EM$A%gG"P)&r~b=O/Lp', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[101]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[15]]; ww[Kc[2]]++)
            if (ww[Kc[43]] = ww[Kc[214]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
              if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
              else {
                Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[Kc[54]] << ww[Kc[101]], ww[Kc[101]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[101]] -= Kc[2])
                } while (ww[Kc[101]] > Kc[20]);
                ww[Kc[54]] = -Kc[1]
              } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[Kc[54]] << ww[Kc[101]]) & Kc[3]), vc(ww[Kc[8]])
        }

        function Mw(...ww) {
          return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = tw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
        }

        function nw(...ww) {
          Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = function(...ww) {
            for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = ww[Kc[0]].length, ww[-Kc[215]] = [], ww[Kc[13]] = Kc[0]), ww[Kc[8]] = Kc[0]; ww[Kc[8]] < ww[Kc[1]]; ww[Kc[8]]++) ww[-Kc[215]].push(ww[Kc[8]] !== Kc[0] && ww[Kc[0]][ww[Kc[8]]] > ww[Kc[0]][ww[Kc[8]] - Kc[1]] ? ww[-Kc[215]][ww[Kc[8]] - Kc[1]] + Kc[1] : Kc[1]);
            for (ww[Kc[5]] = ww[Kc[1]] - Kc[1]; ww[Kc[5]] >= Kc[0]; ww[Kc[5]]--) ww[Kc[5]] !== ww[Kc[1]] - Kc[1] && ww[Kc[0]][ww[Kc[5]]] > ww[Kc[0]][ww[Kc[5]] + Kc[1]] && (ww[-Kc[215]][ww[Kc[5]]] = Math.max(ww[-Kc[215]][ww[Kc[5]]], ww[-Kc[215]][ww[Kc[5]] + Kc[1]] + Kc[1])), ww[Kc[13]] += ww[-Kc[215]][ww[Kc[5]]];
            return ww[Kc[13]]
          }, console.log(ww[Kc[11]]))
        }
        return Mw(Kc[6]) + "k" in Wc && nw(), Ow
      }
    }

    function Cc() {
      Cc = function() {}
    }
    Cc(Gt = {}, Ft = ["%))pJyB/Di]h|j", "nPt]8.O+$^UKe*h_yK^QJ1lJ", '0e79](3S&c9Cz!?p0%>!X"s_^$}gA((pL)0}Ta8+|Pj=u', "mZ~SPIp.=M+AKjspy%NW~=&;FoG}T0nX6ASeVdkcB", 'BKtx_>@_i$G~IogddAxA3".~g$u=&VcT!1Q]$)e.7ygmq*!w9"@:H)I+e', "sw@:Nw[P!#|8/C3d,c&@RzVcQ^;VQBv~[e04Zd+86WeEkt]k~5&D)>^J", "/AHB*,SXeo(F>6e", "{e=81AU~7^&", '5xKDT6gd(;BE&(<FzdHB+a7_6X"V|#=&Z;z]x/BM|LH$l=d+|a@]s7pJ', "i%eq=OwChX", "krIqZ)mVt#}!.j#kn,bewtLLMoLoZ!2~", 'uk8AW/Z`"oe=pj', "Q5$!Z,u/]Z:hCmP%", "f1CSK85&S`BET0GR1A@|$wi`|>=xv07P@Y,SF", "B^n@]@x_EMd1wisdpTdb.K7t|Mz88RK^b5Vm~t_zjWdPP0oT|Y0e", 'sG+!^.5Q&ylh|ad,"U', '!q#|z:H3$$3j:R4wY"MmeCtuu2NxiiRdERSWJ/B_m', '#vjQR]ro2yQPW.LqZ"2A*(n+I#', "8>3W*(f)0^>|[tUl+vZmx/7;8Py@Qm+&G%~pi|k]@GaSWbuq8I`LT*i.}Teeu", "N;Ue_!K+YL*N,bc", '%8NmL<c^Zopdf&I+"i;ABCK^DIF1ubJ.Fc<]S.vJ', "2d*]),D`7^7+o.}*ukz:^|&&AczViJ", "1djvV1&&0Wv5>6K~n;ADwZMochqSG**^swJ", ';dMNm.+LYLIp;1z&c"KSU`6Cvyz@v"e,', "8YC%k>zo:y#PVoUr0ZJ", "CWvWCC|)=GRAe==P.rYqg8_S]o;gs1s3h$w!<]/QH;W=/b{.}U", '[l;e"Nv+e`7|z+H.Nivxaw>^aTwiai)wKYJ90It;=LImu', "~;6:wxZg/$+|<iql~W*p6*x}T{LA5m*XYqc8Id*.B", "?Pb!}NQC#hf@iB", "y5IxL<zP&{t&y6L", "7;gWjb8dmW;", "bYo]`V`<)>91;0Xk/5}Bhz8dmZBd=yo96VHL]}4):cLK:Ve*2qLZ9;dJ|5hDu", "#cK:t${`zZ!hLwuP&e7eS<U~c55@A(L", 'mZu}G8k)U#/Va`.^."pq413&fPN$Tti%NA#e', "<jQqCN|^:W0I`CV,zU", "0W3pj<H3#$6Muy3ddjj", "N%r@Bd0]V{K@Kjw^xI*qWCs&t#", "+5PeH)H3u$T,g6:k%K=|XCD<=a%Cfy2.Vl+xm8:^&c7bK+mqORYD/IzoXX", "FAL}qa.^vhPAw`2~TeB:3:nkDi2V2our&A{x9", "Xe)NywJ^aL", 'L";ZF*(kjWo,2/d+ORZNBMAt5;J~5mmq>A%@kgN_m', "NTDvF:u_HZf@P,4%78S7q4EAzo", '"1gZ"dE;=L', 'r;FqVbESEMbuA(z_N"Fm=`/o?P<yx1{.8YZSw!C3mo]|rVi%c!)m', ",Z3]C1_&@GG`pjDqvZ4S)Kz_Qa$SrViTWvt!4|:<7$2gL1)%_1Im{8pJ", "jQ8vI8eL}>@m+j}*D,A@Y!d~,ohNbjAk*ZL4O:q_02Cm#J", "Y3iS]()~M`l1/+7Pg55Zn(!_i^a!;1QPnIK:Bb53dcn]m9&~!rOB", "s10WI1O<0yGET6s_M;R9(/rXKodiP1m+|5/v>b0LdcK@hBP%iu", 'c"kW;b]kDa>G~BB~pW37!A<cE^vP/b{^', "$,4]0.uMH{LTr%p.`Yd9j<U^`Ts8QbnXc$eqjE~J", ",PO83]8~2cLZ<![F7rFNT", 'fT#|X6M&aaOvc"0T$P*pX:$t(WPeB0F&RKYm_$;QuZOH`C}X', "4,KM],?)ihl+|jd.<1L7d4;u=>Y+uOt9>%~|0/ComZ@)u", "t,p@51{~i#!G~,QP:TFp?|u_w`zVu,Ndx5xLa@V8li!g_oNQnTy@9", "=aB]BbS_%i0K#to9*A=|r&U", "CZjB67l])Lc(9J", "2dWAA(k~=I8!x+f0dk&v4.S_8G", "re79};}u", "sw#Wbyi)I#z;I!3_eZpD1KYu/^SoiBH.;U", '"INmd4OkC`^}*`qP98KQi;NoDiB`h.e', "h;h8VC|)PyDbQ1U^e3$m!wnkmZ5ac#3kbK.8M>f]#cG0!m", 'HlYN.}2+@Ltx7b@wjr|8W;PoH{~Iv"fF*KAQSEj_s`:CE9v~Wu', ',87~N$j}"o$SH*~+N3@q{)(`s5f8^i0T]U', "yaU7]`H;W5iE#*o", "7A]Qy)*{cIKVu", 'r3bew$F]k5"#~BP9}5tWZ>Su0#?R(/?_xao8Fz<c.XBK@m', '5,l9>$r;ai7jc6.+"ZGv0*:g^ZV&&`cT{IUevx^V(ya^f"2^', "<VRvS89CDiqP_bu.[eC:y17&YM~N#%Np2e/A+", 'rT<p"/l~iatp/+A9.A~WQ6<]{#+Ido"+ukV"aMU', "O1E!SN~+}Lhd]jJ,NTj", '1;HQ.a0`%IM&6V8R/A^Q+"J+x5sH##w+"KC8;@>~qhuZbj', '>"S~edZ)aTqDwi+d', "neO::Ap.nI@^e=y.YTT834A}}al1<R]993J", "KdfZ6*pg)2Tez.kq0)Xv],(cj{&", "Xvn8JbPC^y2v>9>p%5mS", '"GjbOYOkih<H09Hq,83]Ra$_/#oo#ic', "Z3+e<;/o!Z</?!w*o^^vg6GXZ{9CG#~3yk|B", "Dm$p[6zP6;~E.bo9hZBNxNe]DPoD3i@wWmcQ^I4kA{5!kj", "o!cQ@:/E`i*Sfam~hAge<:xu", "kKD}>wc^#$rN)=PT~Z!v3tTL{W*|3tMpb5mD/*i+Da[Vu", "t,F|~z(+K{ue]aL", "tT*NmM|+>PxGz+@X/e(A|IhMsi;G|9wXKKi]|C$3u2[/c#i", "U$OQf7S$Z{}#IRVqOdN!nZq&riNqzg/9rr0~tV_$,outhyW", 'iyPZKNZ^"Tkx;R:p,,j', '}YC"*(<k1WC@ba`l', "d#:b[ap]?I^eZ,EwIPtp@NXC8IRj2/qlXv1x%kg`6y#TO#CR", 'hA?Q,x,St#!]rVa_ck]8%zIeWiQ]b"^pPu', "nrPAN,[C8i@mW023|3?LY$r}|I]x[#+&ivEmDIc^e", 'gY{eE:e.K;ai0"|XGu', "d3+e1OuXl5H$U#$,^AFNMM2e}PHRAVaP]51e", 'O1xvA!++To!I(R"q9#HQE6E$e', "2IW9xNBS)GZC5oQQGu", "{,]MT*cJ[T?v#%a_4YBq5MU", "kervd=f+eo(@`!F_aiWAI)UVaGy@#9j.JQxe$NN&:yo(u", 'qK~|eN>KE$/!0"c%#yq~lV.g^c7hft^TR3#|RzhorTxx|jC*B&FSL81J', "NW+e9Zuo6cS`e,Wq<aS|9z28aaq|^JMpEY@|HdRM.;.Crjq~=d8vT", "(x/ektru&ZZmJ/2+KYNmL..cXy_Du", "MY$!CMJ~j{/#o.@XL8Pe6:&ot$SjICCX;1(L(6A&4M1", '4e[!w}8k5#A&ya%_!j79h")cyG8xVR%pn"3~3:z;q#)DJ,o', "F;(v9&.^0^1p;0#%5IZS.46CAXd2Eil%te~mD<*+S{:CU", "IPd}B/O<1c{$w`.+e$JBP", "Qr#Wfa&Xgy:itipl|Y8L", "TWpQ[|&;thxG6*q,{anSc85uGT@QB1rwm!k}S8v]S", "YTBD0.kk7;o,ZoaQS!ISaA(]v2uA<C#9sU", "Cxq]w=eV{^QC9JW*_Atpq&))S", 'hW4|Awa_aIV)TtFdp,*pjNGo8Gq+51j^sa"!Q6p^"{rC6t*,sM+7{dotB', '&r9vl>|)I>yi/gJ^ur*|Y$[P>oQSt*Y9^"$![t[&;T', '5ZPv*zho?G[H<i$3C,6@q"1<aa$Rg&2,gR3]TICu', "/TA@ft2~s59C5yU~aahpN`++)^Cg``u,w%u~KNrXRT|g&`;Q", "6x)]}C`^JyB`2C+p)qF]36|dj", "mmuemN.c(W6HR/Wq/V37~ZMSf`S0Lj", "kcl9IM.`_5L`FBVX$Zj", "WK3|X6SMqyYD:oyPG,@:dk.~XX0+9%O9HU", 'uZ1An(M&gM8>4/p3CW5e~"d]U;?LRb.~', "|qkeg]a&/$kgw*C,xI9QGCg)eX_i3**+U^8L$`#MxT0Kp9K^`Y+!74!u", "b>HDp*_/yiVmX%v+e&Av*=F)I>P(u", 'D!aMwK^]0#H>Q1?lr%4"v4@E0ym`f#uq%y,8dgI`Jc^,_bwqG3GQc', "p5+}!!N$!#", "[e6B](lJ", "2A*q@/TJ", "fA19A)wu", "3f+eVN_u", "CZ{s{hR<", "WYDu+/n~", "pQS|8:Wu", "G890RkI", "FRsCv", "_cQwH,?a", "LO~zjoI", "Pj&L.P.b", "Kcv~`QLI", "AY=S{O6u", ">d@kC", "n:P[c?:~", "gw&[C])Z", "*`1GuVhZ", "y5[Qw%/", "LQB3eGqoP", "5g}>R{A{t", "j`|#$zX%P", "r]KL7Z[<f6Dg(voyu]OkvJz", "P:zmreoBH^S8Nyt;n6cg_o37?j~R.hd", "u1R%0xT2Hc?67eZk~1b9e+d", "@|E153RTk.Ir0Qd<>U;C[R&:YijGo{7", 'XZW9:ALNV+;sU,3I~ow*[LFit"D_fR)', "Q1o$?&/=~2L`$Z%NU|o;$*b=&Q2", "t){ugUz", "jCn~rE@f", "*aPH", "wDn:Xpe~", "h+0@&", "E,n4y<C%", "Za_T", "&]uQegF#i+2", "#l|oit=3P~E", "K8%QxXTI_98", "Cz:kiKmwf%.", ":8L|PF}Y>~`", "KoM%|K3WScz", ":8V%&@9Y@~8", "1gcYFn;6", "_f.,Os#M", 'L"4L/~DM', "bc36?", 'L"4LY]}U', "*n.Qq", "Vg$G^n<m^.PejnLEGr3j>.tbvR", "`^btO,DZrB1&b$(chjmA576#yi", "z3ZMx}/uB?H}SZ`B!02O!q431N", "+qiaQdOx", ")dIZ", "|yvS:BxFEr1", "F.{(E&67]MH", "cTmS*PDekCT", "lws;Ec/jYmJ", "sT^{]x#dLMp", "c(2m{c7O3Gw", "sTbm|[Cd[MT", "w7{)|2Ve", "tJ~;Q25w", "^&i^B#]w", "Af!>P", "UC9UaKpF", "]q[7*", "Bz(:NvUcN9yCXvV6:hoX897px#", "PNp7<mbkh{fDp(g+YXc!sFt.Z&", "[ok>3nW,{ALnQkP{O}r<OEuof|", ":+k=8f&#", "$!9An", "OrX[UJ}/", 'BVKxF=erVl,spt^^Sd&.KK{/e01zT`"', "eo~nN@b11c<", "$_JnQ@*c", "STX^`^hc", "$_c^>idc", "W[efKya>", ".Ngk|", "Hq7C5nXw", "@P[mlVGu", ";K&vlgTJ", "yYALlxqu", "rrqpBbd~DT", "KA]@rgU", "NZW~T|8+e", "KA]@rgMu", "*rkW", "3w$X/Q+T", "w[Xps0I<[gH;e^%%`q:uXX*TI/9v.RW", "gb0ea<F%%M|", "ymNp3@QA", "$Gru]uDA", "0Yl?Z;Hl", "KCW~`5ZT", "{?AnH9iT", "UbKuC", "61Lr7{ET", '(8"%j', "26}`g51T", "NwF)l", "}dm@OCU", "nBr%@}0w", "CK&f+ziw", "qygWd4)J", "Tc3Z", "&A8+_[wpuz2mu", '"Or)_[7L', "TDBK"]), Cc(Zt = function(...ww) {
      Cc(ww[Kc[4]] = Kc[0], ww[Kc[8]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ww[Kc[5]] = Kc[12], ww[-Kc[6]] = []);
      try {
        Cc(ww[Kc[5]] = Object, ww[-Kc[6]][Kc[22]]("".__proto__.constructor.name))
      } catch (Ft) {}
      ww: for (ww[Kc[7]] = Kc[0]; ww[Kc[7]] < ww[Kc[8]][Kc[4]]; ww[Kc[7]]++) try {
        for (ww[Kc[5]] = ww[Kc[8]][ww[Kc[7]]](), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[-Kc[6]][Kc[4]]; ww[Kc[9]]++)
          if (typeof ww[Kc[5]][ww[-Kc[6]][ww[Kc[9]]]] === Kc[10]) continue ww;
        return ww[Kc[5]]
      } catch (Ft) {}
      return ww[Kc[5]] || this
    }() || {}, Xt = Zt.TextDecoder, Bt = Zt.Uint8Array, Lt = Zt[Kc[230]], gt = Zt.String || String, wc = Zt.Array || Array, dc = function(...ww) {
      return Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = new wc(Kc[40]), ww[Kc[1]] = gt[Kc[19]] || gt.fromCharCode, ww[Kc[13]] = []),
        function(...dw) {
          for (Cc(dw[Kc[4]] = Kc[1], dw[Kc[11]] = Kc[12], dw[Kc[16]] = Kc[12], dw[Kc[15]] = dw[Kc[0]][Kc[4]], ww[Kc[13]][Kc[4]] = Kc[0]), dw[Kc[14]] = Kc[0]; dw[Kc[14]] < dw[Kc[15]];) Cc(dw[Kc[16]] = dw[Kc[0]][dw[Kc[14]]++], dw[Kc[16]] <= Kc[39] ? dw[Kc[11]] = dw[Kc[16]] : dw[Kc[16]] <= Kc[83] ? dw[Kc[11]] = (dw[Kc[16]] & Kc[50]) << Kc[18] | dw[Kc[0]][dw[Kc[14]]++] & Kc[17] : dw[Kc[16]] <= Kc[223] ? dw[Kc[11]] = (dw[Kc[16]] & Kc[51]) << Kc[21] | (dw[Kc[0]][dw[Kc[14]]++] & Kc[17]) << Kc[18] | dw[Kc[0]][dw[Kc[14]]++] & Kc[17] : gt[Kc[19]] ? dw[Kc[11]] = (dw[Kc[16]] & Kc[20]) << Kc[52] | (dw[Kc[0]][dw[Kc[14]]++] & Kc[17]) << Kc[21] | (dw[Kc[0]][dw[Kc[14]]++] & Kc[17]) << Kc[18] | dw[Kc[0]][dw[Kc[14]]++] & Kc[17] : (dw[Kc[11]] = Kc[17], dw[Kc[14]] += Kc[15]), ww[Kc[13]][Kc[22]](ww[Kc[11]][dw[Kc[11]]] || (ww[Kc[11]][dw[Kc[11]]] = ww[Kc[1]](dw[Kc[11]]))));
          return ww[Kc[13]].join("")
        }
    }()), Cc(xc = Object[oc(119)](null), sc = void 0), [][Kc[4]] = Kc[0], oc(Kc[62]) + "F" in Wc && function(...ww) {
      ww[Kc[4]] = Kc[0]
    }(), Cc(zt = (...ww) => {
      function dw(ww) {
        return typeof Gt[ww] === Kc[10] ? Gt[ww] = function(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = '!wuysYZ|"%1pP{cGtCXhl~o>rN`+kOdR@<mzV.b^K?_$Qe=7Uv*B2W/qJA#EHiFg94xL&[I}:a]63fj0M8,5TDn);(S', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[5]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[219]] = -Kc[1]), ww[Kc[42]] = Kc[0]; ww[Kc[42]] < ww[Kc[15]]; ww[Kc[42]]++)
            if (ww[Kc[218]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[42]]]), ww[Kc[218]] !== -Kc[1])
              if (ww[-Kc[219]] < Kc[0]) ww[-Kc[219]] = ww[Kc[218]];
              else {
                Cc(ww[-Kc[219]] += ww[Kc[218]] * Kc[26], ww[Kc[5]] |= ww[-Kc[219]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[219]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[8]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                } while (ww[Kc[28]] > Kc[20]);
                ww[-Kc[219]] = -Kc[1]
              } return ww[-Kc[219]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[5]] | ww[-Kc[219]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
        }(Ft[ww]) : Gt[ww]
      }
      ww[Kc[4]] = Kc[1];
      const xw = function(ww) {
          var dw;
          return {
            meta: {
              ...ww.meta,
              formatVersion: 9,
              variation: null !== (dw = ww.meta.variation) && void 0 !== dw ? dw : null
            },
            initialChunks: ww.initialChunks.map((ww => ({
              chunkPos: ww.chunkPos,
              rle: Mt(ww.rle),
              sharedBlockData: Nt("sharedBlockData", ww.sharedBlockData)
            }))),
            ticks: ww.ticks.map(Qt),
            editState: ww.editState
          }
        }(ww[Kc[0]]),
        sw = aY(9);
      ww[Kc[220]] = Kc[12];
      try {
        ww[Kc[220]] = sw[oc(Kc[214])](xw)
      } catch (wc) {
        throw Cc(console[oc(Kc[86])](xw), sw[oc(203)](xw, {
          [oc(204) + oc(Kc[87])](...ww) {
            function dw(...ww) {
              return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'PTAGrHgWXZpNOIdFBlsMDEmifjSnKCJLeUVckbQRtao8Y(h+735>)%6|2w*_],&{;?4}@9x1v.`"~uy:<0!$=^[#z/q', ww[Kc[94]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[94]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[-Kc[221]] = Kc[0], ww[Kc[115]] = -Kc[1]), ww[Kc[2]] = Kc[0]; ww[Kc[2]] < ww[Kc[13]]; ww[Kc[2]]++)
                  if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[94]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
                    if (ww[Kc[115]] < Kc[0]) ww[Kc[115]] = ww[Kc[43]];
                    else {
                      Cc(ww[Kc[115]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[Kc[115]] << ww[-Kc[221]], ww[-Kc[221]] += (ww[Kc[115]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                      do {
                        Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[-Kc[221]] -= Kc[2])
                      } while (ww[-Kc[221]] > Kc[20]);
                      ww[Kc[115]] = -Kc[1]
                    } return ww[Kc[115]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[Kc[115]] << ww[-Kc[221]]) & Kc[3]), vc(ww[Kc[8]])
              }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
            }
            return dw(Kc[55]) + Kc[23] in Wc && (module.exports = async (ww = (...ww) => {
              function dw(...ww) {
                for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'G,KV^wE<duN7W]Dj:g|9r2Y3lo8$"5`sQnJOLeC%M}.[~6!pyR=v;z@amqix_BH>(/tA&Sh0b#FI+kX)4f*{UZT?P1c', ww[-Kc[222]] = "" + (ww[Kc[0]] || ""), ww[-Kc[83]] = ww[-Kc[222]].length, ww[Kc[14]] = [], ww[Kc[100]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[65]] = -Kc[1]), ww[-Kc[223]] = Kc[0]; ww[-Kc[223]] < ww[-Kc[83]]; ww[-Kc[223]]++)
                  if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[-Kc[222]][ww[-Kc[223]]]), ww[Kc[43]] !== -Kc[1])
                    if (ww[-Kc[65]] < Kc[0]) ww[-Kc[65]] = ww[Kc[43]];
                    else {
                      Cc(ww[-Kc[65]] += ww[Kc[43]] * Kc[26], ww[Kc[100]] |= ww[-Kc[65]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[65]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                      do {
                        Cc(ww[Kc[14]].push(ww[Kc[100]] & Kc[3]), ww[Kc[100]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                      } while (ww[Kc[28]] > Kc[20]);
                      ww[-Kc[65]] = -Kc[1]
                    } return ww[-Kc[65]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[100]] | ww[-Kc[65]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[14]])
              }

              function xw(ww) {
                return typeof Gt[ww] === Kc[10] ? Gt[ww] = dw(Ft[ww]) : Gt[ww]
              }
              throw ww[Kc[4]] = Kc[0], new Error(xw(Kc[80]))
            }) => {
              const xw = new Set(process.argv.slice(Kc[16]));
              if (!xw.has(dw(Kc[66]))) {
                if (xw.size !== Kc[1]) return Kc[35];
                if (!xw.has(Kc[224])) return Kc[35]
              }
              return await (async (dw, xw) => {
                function sw(...ww) {
                  for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[227]] = 'DBlkhuUQzKoFHm$7iWPq,)Y}g+532~{=9jRAG(">e[vL!t41w:8pX_`@fCsc^T#N6*I.J;<xVSE|y?0O%&d/ZMnarb]', ww[-Kc[225]] = "" + (ww[Kc[0]] || ""), ww[Kc[216]] = ww[-Kc[225]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[-Kc[226]] = Kc[0]; ww[-Kc[226]] < ww[Kc[216]]; ww[-Kc[226]]++)
                    if (ww[Kc[43]] = ww[-Kc[227]].indexOf(ww[-Kc[225]][ww[-Kc[226]]]), ww[Kc[43]] !== -Kc[1])
                      if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
                      else {
                        Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[Kc[54]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                        do {
                          Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
                        } while (ww[Kc[28]] > Kc[20]);
                        ww[Kc[54]] = -Kc[1]
                      } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[Kc[54]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
                }

                function Kw(...ww) {
                  return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = sw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
                }
                return xw === await ww() ? Kw(Kc[116]) + Kc[229] : ""
              })(), Kc[213]
            }), sc = [ww, {}], Sc(dw(212), dw(Kc[67]) + dw(214), dw(215) + dw(216))[dw(Kc[109]) + dw(218)]
          }
        })), wc
      }
      const Kw = hY(9, ww[Kc[220]]),
        ow = jD[Kc[230]][oc(219)](Kc[14]);
      return ow[dw(Kc[123]) + dw(Kc[211]) + "E"](9), jD[Kc[230]].concat([ow, Kw])
    }, et = (...ww) => {
      function dw(...ww) {
        return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(ww) {
          var dw, xw, sw, Kw, ow, vw, Ow;
          for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
            var Ww = 'JuLfPFhVZqloSjGcdkNYXsR!vt|8@BwT+U/}p~I^=D(CH,[x6*yAr<E9:`$Q7#Oze_aW%&m0ni;34)1g25.]?KM">b{'.indexOf(dw[Ow]);
            if (Ww !== -Kc[1])
              if (vw < Kc[0]) vw = Ww;
              else {
                Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
                } while (ow > Kc[20]);
                vw = -Kc[1]
              }
          }
          return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
        }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
      }
      ww[Kc[4]] = Kc[1];
      const xw = dt(ww[Kc[0]]);
      if (xw[oc(222) + dw(Kc[83])]) {
        function sw(...ww) {
          for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'uFJrqAtECHKYVBODWfg0_^c`sL@(#R8TXexy[h;M/?=+6Z*]v.7491k"GNd~>Pow&Q}lj%5|S$I{,z!nma23i)Ub:p<', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[215]] = [], ww[Kc[231]] = Kc[0], ww[Kc[232]] = Kc[0], ww[Kc[54]] = -Kc[1]), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[Kc[13]]; ww[Kc[9]]++)
            if (ww[Kc[24]] = ww[Kc[1]].indexOf(ww[Kc[23]][ww[Kc[9]]]), ww[Kc[24]] !== -Kc[1])
              if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[24]];
              else {
                Cc(ww[Kc[54]] += ww[Kc[24]] * Kc[26], ww[Kc[231]] |= ww[Kc[54]] << ww[Kc[232]], ww[Kc[232]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
                do {
                  Cc(ww[Kc[215]].push(ww[Kc[231]] & Kc[3]), ww[Kc[231]] >>= Kc[2], ww[Kc[232]] -= Kc[2])
                } while (ww[Kc[232]] > Kc[20]);
                ww[Kc[54]] = -Kc[1]
              } return ww[Kc[54]] > -Kc[1] && ww[Kc[215]].push((ww[Kc[231]] | ww[Kc[54]] << ww[Kc[232]]) & Kc[3]), vc(ww[Kc[215]])
        }

        function Kw(...ww) {
          return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = sw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
        }
        return function(ww) {
          var dw, xw, sw, Kw, ow;
          const vw = null === (dw = ww.meta) || void 0 === dw ? void 0 : dw.formatVersion;
          if (!(0, wt.j)(vw)) throw new Error(`Unsupported recording format version: ${vw}`);
          if (!Array.isArray(ww.initialChunks) || !Array.isArray(ww.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const Ww of ww.ticks)
            if (!Array.isArray(Ww.structuralEvents) || !Array.isArray(Ww.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const Ow = {
            ...ww.meta
          };
          return Ow.formatVersion = 9, (0, bd.J)(Ow.variation) && delete Ow.variation, {
            meta: Ow,
            initialChunks: ww.initialChunks.map((ww => {
              var dw;
              return {
                chunkPos: ww.chunkPos,
                rle: nt(ww.rle),
                sharedBlockData: null !== (dw = Pt("sharedBlockData", ww.sharedBlockData)) && void 0 !== dw ? dw : []
              }
            })),
            ticks: ww.ticks.map(Rt),
            editState: {
              cameraKeyframes: null !== (xw = null === (sw = ww.editState) || void 0 === sw ? void 0 : sw.cameraKeyframes) && void 0 !== xw ? xw : [],
              playbackMark: null !== (Kw = null === (ow = ww.editState) || void 0 === ow ? void 0 : ow.playbackMark) && void 0 !== Kw ? Kw : null
            }
          }
        }(aY(xw[Kc[233]])[dw(Kc[63])](xw[dw(Kc[205]) + Kw(Kc[220])]))
      }
      throw new Ct(xw[Kc[233]])
    });
    var Hc = xw(903);
    const bc = {
      description: "Bloxd Replay",
      accept: {
        [aD.h]: aD.d
      }
    };

    function mc() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Hc.b)()
    }

    function Dc(ww) {
      return ww instanceof DOMException && "AbortError" === ww.name
    }
    async function Yc(ww) {
      if (ww && await async function(ww) {
          const dw = {
            mode: "readwrite"
          };
          return "granted" === await ww.queryPermission(dw) || "granted" === await ww.requestPermission(dw)
        }(ww)) return ww;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, aD.p)(),
          types: [bc]
        })
      } catch (dw) {
        if (Dc(dw)) return null;
        throw dw
      }
    }
    async function tc(ww, dw) {
      const xw = await ww.createWritable();
      await xw.write(new Blob([dw], {
        type: aD.h
      })), await xw.close()
    }
    var cc = xw(10795);
    let Mc = !1;
    async function nc(ww, dw) {
      var xw, sw;
      const {
        files: Kw
      } = dw, ow = Kw.replayKey();
      if (null === ow) return "none";
      if (Mc) throw new Error(cc.c.saveBusy.text);
      const vw = null !== (xw = null === (sw = Kw.saveRefusal) || void 0 === sw ? void 0 : sw.call(Kw)) && void 0 !== xw ? xw : null;
      if (null !== vw) throw new Error(vw);
      if (!dw.pickerSupported() && !dw.downloadSupported()) throw new Error(cc.c.appCantSave.text);
      Mc = !0;
      try {
        return await async function(ww, dw, xw) {
          const {
            files: sw
          } = dw, Kw = () => sw.replayKey() === xw, ow = (ww, dw) => {
            Kw() && sw.markSaved(ww, dw)
          };
          let vw = null;
          if (dw.pickerSupported()) {
            try {
              if (vw = await dw.chooseFile(ww ? null : sw.fileHandle()), null === vw) return "Sw"
            } catch (Ww) {
              dw.onFallback(Ww)
            }
            if (!Kw()) throw new Error(cc.c.saveClosed.text)
          }
          const Ow = await sw.encode();
          if (null === Ow) {
            if (null !== vw) throw new Error(cc.c.saveClosed.text);
            return "none"
          }
          if (null !== vw) try {
            return await dw.write(vw, Ow), ow(vw), "written"
          } catch (Ww) {
            dw.onFallback(Ww)
          }
          return ow(null, dw.download(Ow)), "downloaded"
        }(ww, dw, ow)
      } finally {
        Mc = !1
      }
    }
    var Vc = xw(43162),
      Ic = xw(10790),
      Nc = xw(10827),
      Pc = xw(43166);
    const yc = [{
        label: "Linear",
        easing: Pc.n
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: Pc.h
      }, {
        label: "Ease Out",
        easing: Pc.k
      }, {
        label: "Ease In Out",
        easing: Pc.e
      }],
      Ec = 200,
      fc = 150;

    function Jc(ww) {
      const dw = ww => Number(ww.toFixed(3)).toString();
      return `cubic-bezier(${dw(ww[0])}, ${dw(ww[1])}, ${dw(ww[2])}, ${dw(ww[3])})`
    }

    function pc(ww, dw) {
      return {
        cx: 25 + ww * fc,
        cy: 25 + (1 - dw) * fc
      }
    }

    function Tc(ww, dw, xw) {
      const sw = ww - xw.left,
        Kw = dw - xw.top;
      return {
        x: zw.d.clamp((sw - 25) / fc, 0, 1),
        y: zw.d.clamp(1 - (Kw - 25) / fc, -1, 2)
      }
    }

    function Uc(ww, dw, xw, sw, Kw) {
      return {
        x: (0, Pc.w)(ww, xw, Kw),
        y: (0, Pc.w)(dw, sw, Kw)
      }
    }
    const ic = (0, ow.memo)((function(ww) {
        let {
          value: dw,
          onChange: xw
        } = ww;
        const sw = (0, ow.useRef)(null),
          Kw = (0, ow.useRef)(null),
          [vw, Ow] = (0, ow.useState)(null),
          Ww = (0, ow.useCallback)((() => {
            const ww = sw.current;
            if (!ww) return;
            const xw = ww.getContext("2d");
            if (!xw) return;
            const Kw = window.devicePixelRatio || 1;
            ww.width = Ec * Kw, ww.height = Ec * Kw, xw.setTransform(Kw, 0, 0, Kw, 0, 0), xw.clearRect(0, 0, Ec, Ec), xw.fillStyle = "rgba(38, 52, 93, 0.85)", xw.fillRect(0, 0, Ec, Ec), xw.beginPath();
            const ow = pc(0, 0),
              Ow = pc(1, 1);
            xw.moveTo(ow.cx, ow.cy), xw.lineTo(Ow.cx, Ow.cy), xw.strokeStyle = "rgba(164, 164, 164, 0.35)", xw.setLineDash([3, 3]), xw.stroke(), xw.setLineDash([]);
            const [Ww, Sw, Cw, Hw] = dw, bw = pc(Ww, Sw), mw = pc(Cw, Hw);
            xw.strokeStyle = "rgba(252, 211, 115, 0.55)", xw.lineWidth = 1.5, xw.beginPath(), xw.moveTo(ow.cx, ow.cy), xw.lineTo(bw.cx, bw.cy), xw.moveTo(Ow.cx, Ow.cy), xw.lineTo(mw.cx, mw.cy), xw.stroke(), xw.strokeStyle = "#fcd373", xw.lineWidth = 2, xw.beginPath();
            for (let dw = 0; dw <= 50; dw++) {
              const ww = Uc(Ww, Sw, Cw, Hw, dw / 50),
                sw = pc(ww.x, ww.y);
              0 === dw ? xw.moveTo(sw.cx, sw.cy) : xw.lineTo(sw.cx, sw.cy)
            }
            xw.stroke();
            const Dw = (ww, dw, sw) => {
              xw.beginPath(), xw.arc(ww, dw, sw ? 6 : 5, 0, 2 * Math.PI), xw.fillStyle = sw ? "#ffb914" : "#fcd373", xw.fill(), xw.strokeStyle = "#1a1f2e", xw.lineWidth = 1.5, xw.stroke()
            };
            Dw(bw.cx, bw.cy, "p1" === vw), Dw(mw.cx, mw.cy, "p2" === vw)
          }), [vw, dw]);
        (0, ow.useEffect)((() => {
          Ww()
        }), [Ww]);
        const Sw = (0, ow.useCallback)(((ww, ow) => {
            const vw = sw.current,
              Ow = Kw.current;
            if (!vw || !Ow) return;
            const Ww = vw.getBoundingClientRect(),
              {
                x: Sw,
                y: Cw
              } = Tc(ww, ow, Ww);
            xw("p1" === Ow ? [Sw, Cw, dw[2], dw[3]] : [dw[0], dw[1], Sw, Cw])
          }), [xw, dw]),
          Cw = (0, ow.useCallback)((ww => {
            const xw = sw.current;
            if (!xw) return;
            const ow = xw.getBoundingClientRect();
            let {
              x: vw,
              y: Ww
            } = Tc(ww.clientX, ww.clientY, ow);
            vw = zw.d.clamp(vw, 0, 1), Ww = zw.d.clamp(Ww, 0, 1);
            const [Cw, Hw, bw, mw] = dw.map((ww => zw.d.clamp(ww, 0, 1))), Dw = Math.hypot(vw - Cw, Ww - Hw), Yw = Math.hypot(vw - bw, Ww - mw), tw = Dw <= Yw ? "p1" : "p2";
            ("p1" === tw ? Dw : Yw) > .12 || (Kw.current = tw, Ow(tw), xw.setPointerCapture(ww.pointerId), Sw(ww.clientX, ww.clientY))
          }), [Sw, dw]),
          bw = (0, ow.useCallback)((ww => {
            Kw.current && Sw(ww.clientX, ww.clientY)
          }), [Sw]),
          mw = (0, ow.useCallback)((ww => {
            Kw.current = null, Ow(null), ww.currentTarget.hasPointerCapture(ww.pointerId) && ww.currentTarget.releasePointerCapture(ww.pointerId)
          }), []);
        return (0, Hw.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Hw.jsx)("canvas", {
            ref: sw,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Ec,
              height: Ec
            },
            onPointerDown: Cw,
            onPointerMove: bw,
            onPointerUp: mw,
            onPointerCancel: mw
          }), (0, Hw.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: Jc(dw)
          })]
        })
      })),
      ac = 12;

    function Ac(ww) {
      return {
        left: ww.left + ww.width / 2,
        top: ww.top - 8
      }
    }

    function jc(ww, dw) {
      const [xw, sw] = (0, ow.useState)(null);
      return (0, ow.useLayoutEffect)((() => {
        const xw = ww.current;
        if (!xw) return;
        const {
          width: Kw,
          height: ow
        } = xw.getBoundingClientRect();
        sw(function(ww, dw, xw) {
          const sw = window.innerWidth,
            Kw = window.innerHeight,
            ow = dw / 2;
          let vw = ww.left + ww.width / 2;
          vw = Math.max(ac + ow, Math.min(vw, sw - ac - ow));
          const Ow = ww.top - 8 - ac,
            Ww = Kw - ww.bottom - 8 - ac,
            Sw = Ow < xw && Ww >= Ow;
          let Cw;
          Sw ? (Cw = ww.bottom + 8, Cw + xw > Kw - ac && (Cw = Kw - ac - xw), Cw = Math.max(ac, Cw)) : (Cw = ww.top - 8, Cw - xw < ac && (Cw = ac + xw));
          return {
            left: vw,
            top: Cw,
            placeBelow: Sw
          }
        }(dw, Kw, ow))
      }), [dw, ww]), xw
    }

    function hc(ww, dw, xw) {
      (0, ow.useEffect)((() => (0, hC.b)("pointerdown", (sw => {
        var Kw, ow;
        const vw = sw.target;
        vw instanceof Node && (null !== (Kw = ww.current) && void 0 !== Kw && Kw.contains(vw) || null !== xw && void 0 !== xw && null !== (ow = xw.current) && void 0 !== ow && ow.contains(vw) || (0, Hx.m)(vw) || dw())
      }))), [xw, dw, ww])
    }

    function qc(ww) {
      let {
        label: dw,
        value: xw,
        onChange: sw
      } = ww;
      return (0, Hw.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Hw.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: dw
        }), (0, Hw.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((ww, dw) => (0, Hw.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Hw.jsx)("span", {
              children: ww
            }), (0, Hw.jsx)("input", {
              type: "number",
              step: "any",
              value: xw[dw],
              onChange: ww => {
                const Kw = Number.parseFloat(ww.target.value);
                if (Number.isNaN(Kw)) return;
                const ow = [xw[0], xw[1], xw[2]];
                ow[dw] = Kw, sw(ow)
              }
            })]
          }, ww)))
        })]
      })
    }
    const uc = (0, ow.memo)((function(ww) {
        var dw, xw, sw;
        let {
          keyframe: Kw,
          anchor: vw,
          hasOutgoingSegment: Ww,
          onClose: Sw,
          onApply: Cw,
          onDelete: bw,
          onUseCurrentCamera: mw
        } = ww;
        const Dw = (0, ow.useRef)(null),
          Yw = jc(Dw, vw.rect),
          [tw, Mw] = (0, ow.useState)((() => [Kw.position[0], Kw.position[1], Kw.position[2]])),
          [nw, Vw] = (0, ow.useState)((() => [Kw.direction[0], Kw.direction[1], Kw.direction[2]])),
          [Iw, Nw] = (0, ow.useState)((() => Kw.easing));
        (0, ow.useEffect)((() => {
          Mw([Kw.position[0], Kw.position[1], Kw.position[2]]), Vw([Kw.direction[0], Kw.direction[1], Kw.direction[2]]), Nw(Kw.easing)
        }), [Kw]), hc(Dw, Sw);
        const Pw = (0, ow.useCallback)((() => {
            Cw({
              rb: Kw.rb,
              position: tw,
              direction: nw,
              easing: Iw
            }), Sw()
          }), [nw, Iw, Kw.rb, Cw, Sw, tw]),
          yw = (0, ow.useCallback)((() => {
            bw(Kw.rb), Sw()
          }), [Kw.rb, bw, Sw]),
          Ew = (0, ow.useCallback)((() => {
            const ww = mw();
            ww && (Mw([ww.position[0], ww.position[1], ww.position[2]]), Vw([ww.direction[0], ww.direction[1], ww.direction[2]]))
          }), [mw]),
          fw = Ac(vw.rect);
        return (0, Hw.jsxs)(iK.e, {
          level: 3,
          ref: Dw,
          className: Ow()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (dw = null === Yw || void 0 === Yw ? void 0 : Yw.placeBelow) && void 0 !== dw && dw,
            Positioned: null !== Yw
          }),
          style: {
            left: `${null!==(xw=null===Yw||void 0===Yw?void 0:Yw.left)&&void 0!==xw?xw:fw.left}px`,
            top: `${null!==(sw=null===Yw||void 0===Yw?void 0:Yw.top)&&void 0!==sw?sw:fw.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: [(0, Hw.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Hw.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Hw.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", vw.rb]
            })]
          }), (0, Hw.jsx)(qc, {
            label: "Position",
            value: tw,
            onChange: Mw
          }), (0, Hw.jsx)(qc, {
            label: "Direction",
            value: nw,
            onChange: Vw
          }), Ww && (0, Hw.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Hw.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Hw.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: yc.map((ww => {
                const dw = (xw = Iw, sw = ww.easing, xw[0] === sw[0] && xw[1] === sw[1] && xw[2] === sw[2] && xw[3] === sw[3]);
                var xw, sw;
                return (0, Hw.jsx)(AK.Y, {
                  className: Ow()("ReplayKeyframePopoverPreset", {
                    Active: dw
                  }),
                  onClick: () => {
                    Nw(ww.easing)
                  },
                  children: ww.label
                }, ww.label)
              }))
            }), (0, Hw.jsx)(ic, {
              value: Iw,
              onChange: Nw
            })]
          }), (0, Hw.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Hw.jsx)(AK.f, {
              className: "ReplayViewerCompactButton",
              onClick: Ew,
              children: "Use current view"
            }), (0, Hw.jsx)(AK.m, {
              className: "ReplayViewerCompactButton",
              onClick: Pw,
              children: "Apply"
            }), (0, Hw.jsx)(AK.P, {
              className: "ReplayViewerCompactButton",
              onClick: yw,
              children: "Delete"
            })]
          })]
        })
      })),
      rc = (0, ow.memo)((function(ww) {
        var dw, xw, sw;
        let {
          anchor: Kw,
          hasPlaybackMark: vw,
          onClose: Ww,
          onMark: Sw,
          onZoom: Cw,
          onCrop: bw,
          onDeleteKeyframes: mw,
          onClearMark: Dw
        } = ww;
        const Yw = (0, ow.useRef)(null),
          tw = jc(Yw, Kw.rect),
          Mw = Ac(Kw.rect),
          nw = {
            startTick: Kw.startTick,
            endTick: Kw.endTick
          },
          Vw = Kw.endTick > Kw.startTick;
        return hc(Yw, Ww), (0, Hw.jsx)(iK.e, {
          level: 3,
          ref: Yw,
          className: Ow()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (dw = null === tw || void 0 === tw ? void 0 : tw.placeBelow) && void 0 !== dw && dw,
            Positioned: null !== tw
          }),
          style: {
            left: `${null!==(xw=null===tw||void 0===tw?void 0:tw.left)&&void 0!==xw?xw:Mw.left}px`,
            top: `${null!==(sw=null===tw||void 0===tw?void 0:tw.top)&&void 0!==sw?sw:Mw.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: (0, Hw.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Hw.jsx)(AK.m, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Sw(nw)
              },
              disabled: !Vw,
              children: (0, Hw.jsx)("span", {
                children: " Play range "
              })
            }), (0, Hw.jsx)(AK.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Cw(nw)
              },
              children: (0, Hw.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Hw.jsx)(AK.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                bw(nw)
              },
              disabled: !Vw,
              children: (0, Hw.jsx)("span", {
                children: " Crop "
              })
            }), (0, Hw.jsx)(AK.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                mw(nw)
              },
              children: (0, Hw.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), vw && (0, Hw.jsx)(AK.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Dw()
              },
              children: (0, Hw.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var lc = xw(5756);

    function kc(ww) {
      ww.stopPropagation()
    }

    function Qc(ww) {
      let {
        cluster: dw,
        gb: xw,
        onSeek: sw
      } = ww;
      const [Kw] = dw.markers, ow = dw.markers.length, vw = dw.markers.every((ww => ww.tone === Kw.tone));
      return (0, Hw.jsx)(LW.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Hw.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: dw.markers.map(((ww, dw) => (0, Hw.jsxs)("div", {
            children: [(0, Hw.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, Nc.l)(ww.rb, xw)
            }), " ", ww.label]
          }, dw)))
        }),
        children: (0, Hw.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": vw ? Kw.tone : "neutral",
          style: {
            left: `${dw.left}%`
          },
          onPointerDown: kc,
          onClick: () => {
            sw(Kw.rb)
          },
          "aria-label": 1 === ow ? Kw.label : `${ow} moments, the first: ${Kw.label}`,
          children: 1 === ow ? (0, Hw.jsx)(hw.b, {
            name: Kw.icon
          }) : ow
        })
      })
    }
    const Rc = (0, ow.memo)((function(ww) {
        let {
          moments: dw,
          viewStart: xw,
          viewEnd: sw,
          gb: Kw,
          onSeekMoment: vw
        } = ww;
        const Ow = (0, ow.useRef)(null),
          [Ww, Sw] = (0, ow.useState)({
            track: 0,
            marker: 0
          });
        (0, ow.useEffect)((() => {
          const ww = Ow.current,
            dw = () => {
              Sw({
                track: ww.clientWidth,
                marker: parseFloat(getComputedStyle(ww).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            xw = new ResizeObserver(dw);
          xw.observe(ww), window.addEventListener("resize", dw);
          const sw = window.matchMedia("(pointer: coarse)");
          return sw.addEventListener("change", dw), () => {
            xw.disconnect(), window.removeEventListener("resize", dw), sw.removeEventListener("change", dw)
          }
        }), []);
        const Cw = (0, ow.useMemo)((() => Ww.track > 0 ? function(ww, dw, xw, sw, Kw) {
          const ow = [];
          for (const vw of ww) {
            const ww = (0, Nc.N)(vw.rb, dw, xw),
              Ow = ow[ow.length - 1];
            void 0 !== Ow && (ww - Ow.left) / 100 * sw < Kw ? Ow.markers.push(vw) : ow.push({
              left: ww,
              markers: [vw]
            })
          }
          return ow.flatMap((ww => {
            const sw = ww.markers.filter((ww => ww.rb >= dw)),
              Kw = 0 === sw.length ? -1 : (0, Nc.N)(sw[0].rb, dw, xw);
            return Kw >= 0 && Kw <= 100 ? [{
              left: Kw,
              markers: sw
            }] : []
          }))
        }(dw.markers, xw, sw, Ww.track, Ww.marker) : []), [dw.markers, sw, xw, Ww]);
        return (0, Hw.jsx)("div", {
          ref: Ow,
          className: "ReplayTimelineMoments",
          children: Cw.map((ww => (0, Hw.jsx)(Qc, {
            cluster: ww,
            gb: Kw,
            onSeek: vw
          }, ww.markers[0].rb)))
        })
      })),
      zc = (0, ow.memo)((function(ww) {
        let {
          moments: dw
        } = ww;
        return null === dw.followed ? null : (0, Hw.jsx)(lc.b, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Hw.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: dw.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: dw.scope,
          onChange: dw.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      ec = (0, ow.memo)((function(ww) {
        var dw, xw;
        let {
          maxTick: sw,
          displayTick: Kw,
          gb: vw,
          cameraKeyframes: Ww,
          playbackMark: Sw,
          moments: Cw,
          onSeek: bw,
          onPause: mw,
          onScrubTickChange: Dw,
          onMoveCameraKeyframe: Yw,
          onUpdateCameraKeyframe: tw,
          onDeleteCameraKeyframe: Mw,
          onUseCurrentCamera: nw,
          onMarkRange: Vw,
          onCropRange: Iw,
          onDeleteKeyframesInRange: Nw,
          onClearMark: Pw,
          zoomLevel: yw,
          onZoomLevelChange: Ew
        } = ww;
        const fw = (0, ow.useRef)(null),
          Jw = (0, ow.useRef)(null),
          pw = (0, ow.useRef)(!1),
          Tw = (0, ow.useRef)(!1),
          Uw = (0, ow.useRef)(yw),
          iw = (0, ow.useRef)(null),
          aw = (0, ow.useRef)(null),
          Aw = (0, ow.useRef)(null),
          jw = (0, ow.useRef)(null),
          [hw, qw] = (0, ow.useState)(null),
          [uw, rw] = (0, ow.useState)(Kw),
          [lw, kw] = (0, ow.useState)(null),
          [Qw, Rw] = (0, ow.useState)(null),
          [zw, ew] = (0, ow.useState)(null),
          [Gw, Fw] = (0, ow.useState)(null),
          Zw = (0, ow.useMemo)((() => Ww.map((ww => ww.rb))), [Ww]),
          Xw = null !== hw && void 0 !== hw ? hw : Kw,
          {
            viewStart: Bw,
            viewEnd: Lw
          } = (0, ow.useMemo)((() => (0, Nc.k)({
            maxTick: sw,
            zoomLevel: yw,
            centerTick: uw
          })), [sw, yw, uw]);
        (0, ow.useEffect)((() => {
          if (null !== hw || null !== aw.current || null !== Aw.current || null !== jw.current) return;
          if (pw.current) return void(pw.current = !1);
          if (Tw.current) return void(Tw.current = !1);
          const ww = Uw.current !== yw;
          Uw.current = yw, ww && rw(Kw)
        }), [yw, Kw, hw]);
        const gw = (0, ow.useCallback)((ww => {
            let dw = (0, Nc.i)(ww, sw);
            return Sw && (dw = Math.max(Sw.inTick, Math.min(dw, Sw.outTick))), dw
          }), [sw, Sw]),
          wd = (0, ow.useCallback)((ww => {
            var dw;
            const xw = (0, Nc.I)(ww, vw, Sw, null !== (dw = null === Cw || void 0 === Cw ? void 0 : Cw.gameMark) && void 0 !== dw ? dw : null);
            xw.clearMark && Pw(), xw.pastMark ? (mw(), bw(xw.rb, {
              ignorePlaybackMark: !0
            })) : bw(xw.rb)
          }), [null === Cw || void 0 === Cw ? void 0 : Cw.gameMark, Pw, mw, bw, Sw, vw]),
          dd = (0, ow.useCallback)(((ww, dw) => {
            const xw = gw(ww);
            bw(xw), dw && rw(xw)
          }), [gw, bw]),
          xd = (0, ow.useCallback)(((ww, dw) => {
            const xw = gw(ww);
            qw(xw), Dw(xw), dd(xw, dw)
          }), [gw, dd, Dw]),
          sd = (0, ow.useCallback)((() => {
            qw((ww => (null !== ww && rw(ww), null))), Dw(null)
          }), [Dw]),
          Kd = (0, ow.useCallback)((() => {
            ew(null), Fw(null)
          }), []),
          od = (0, ow.useCallback)((ww => {
            const dw = fw.current;
            if (!dw) return 0;
            const xw = (0, Nc.t)(ww, dw);
            return (0, Nc.i)((0, Nc.E)(xw, Bw, Lw), sw)
          }), [sw, Lw, Bw]),
          vd = (0, ow.useCallback)((ww => {
            const dw = Jw.current;
            if (!dw) return 0;
            const xw = (0, Nc.t)(ww, dw);
            return (0, Nc.i)((0, Nc.E)(xw, 0, sw), sw)
          }), [sw]),
          Od = (0, ow.useMemo)((() => {
            if (!lw) return [...Zw];
            const ww = Zw.filter((ww => ww !== lw.fromTick));
            return ww.push(lw.previewTick), ww.sort(((ww, dw) => ww - dw)), ww
          }), [Zw, lw]),
          Wd = (0, ow.useMemo)((() => {
            var ww;
            return Qw && null !== (ww = Ww.find((ww => ww.rb === Qw.rb))) && void 0 !== ww ? ww : null
          }), [Ww, Qw]),
          Sd = (0, ow.useMemo)((() => !!Wd && Ww.some((ww => ww.rb > Wd.rb))), [Ww, Wd]);
        (0, ow.useEffect)((() => {
          Qw && !Wd && Rw(null)
        }), [Qw, Wd]), (0, ow.useEffect)((() => {
          if (!Gw) return () => {};
          const ww = ww => {
            "Escape" === ww.key && Kd()
          };
          return window.addEventListener("keydown", ww), () => {
            window.removeEventListener("keydown", ww)
          }
        }), [Kd, Gw]);
        const Cd = (0, ow.useCallback)(((ww, dw) => {
            Kd(), mw(), bw(ww, {
              ignorePlaybackMark: !0
            }), Rw({
              rb: ww,
              rect: dw.getBoundingClientRect()
            })
          }), [Kd, mw, bw]),
          Hd = (0, ow.useCallback)(((ww, dw) => xw => {
            0 === xw.button && (xw.stopPropagation(), Rw(null), Kd(), mw(), iw.current = {
              fromTick: ww,
              startX: xw.clientX,
              startY: xw.clientY,
              didDrag: !1,
              track: dw
            }, kw({
              fromTick: ww,
              previewTick: ww,
              track: dw
            }), xw.currentTarget.setPointerCapture(xw.pointerId))
          }), [Kd, mw]),
          bd = (0, ow.useCallback)((ww => {
            if (!lw) return;
            ww.stopPropagation();
            const dw = iw.current;
            if (dw && !dw.didDrag) {
              const xw = ww.clientX - dw.startX,
                sw = ww.clientY - dw.startY;
              Math.hypot(xw, sw) > Nc.c && (dw.didDrag = !0, (0, Ed.x)())
            }
            const xw = "detail" === lw.track ? od(ww.clientX) : vd(ww.clientX);
            xw !== lw.previewTick && kw({
              ...lw,
              previewTick: xw
            })
          }), [lw, od, vd]),
          md = (0, ow.useCallback)((ww => {
            if (!lw) return;
            ww.stopPropagation();
            const dw = iw.current,
              xw = "detail" === lw.track ? od(ww.clientX) : vd(ww.clientX);
            dw && !dw.didDrag ? Cd(dw.fromTick, ww.currentTarget) : xw !== lw.fromTick && Yw(lw.fromTick, xw), kw(null), iw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId)
          }), [lw, Yw, Cd, od, vd]),
          Dd = (0, ow.useCallback)((ww => {
            if (0 !== ww.button) return;
            Rw(null), mw();
            const dw = od(ww.clientX);
            aw.current = {
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startY: ww.clientY,
              startTick: dw,
              currentTick: dw,
              didSelect: !1
            }, ew(null), Fw(null), ww.currentTarget.setPointerCapture(ww.pointerId)
          }), [mw, od]),
          Yd = (0, ow.useCallback)((ww => {
            const dw = aw.current;
            if (!dw || dw.pointerId !== ww.pointerId) return;
            const xw = od(ww.clientX);
            if (dw.currentTick = xw, !dw.didSelect) {
              const xw = ww.clientX - dw.startX,
                sw = ww.clientY - dw.startY;
              if (Math.hypot(xw, sw) <= Nc.c) return;
              dw.didSelect = !0
            }
            const sw = Math.min(dw.startTick, xw),
              Kw = Math.max(dw.startTick, xw);
            ew({
              startTick: sw,
              endTick: Kw
            })
          }), [od]),
          td = (0, ow.useCallback)((ww => {
            const dw = aw.current;
            if (!dw || dw.pointerId !== ww.pointerId) return;
            if (aw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), !dw.didSelect) return Kd(), void dd(dw.startTick, !0);
            const xw = od(ww.clientX),
              sw = Math.min(dw.startTick, xw),
              Kw = Math.max(dw.startTick, xw),
              ow = {
                startTick: sw,
                endTick: Kw
              };
            ew(ow);
            const vw = fw.current;
            if (!vw) return;
            const Ow = vw.getBoundingClientRect(),
              Ww = (0, Nc.N)(sw, Bw, Lw) / 100,
              Sw = (0, Nc.N)(Kw, Bw, Lw) / 100,
              Cw = Ow.left + Ww * Ow.width,
              Hw = Ow.left + Sw * Ow.width;
            Fw({
              ...ow,
              rect: new DOMRect(Cw, Ow.top, Math.max(Hw - Cw, 1), Ow.height)
            })
          }), [Kd, dd, od, Lw, Bw]),
          cd = (0, ow.useCallback)((ww => dw => {
            if (0 !== dw.button) return;
            dw.stopPropagation(), Rw(null), Kd(), mw(), Aw.current = {
              pointerId: dw.pointerId,
              track: ww
            }, dw.currentTarget.setPointerCapture(dw.pointerId);
            const xw = "detail" === ww ? od(dw.clientX) : vd(dw.clientX);
            xd(xw, !1)
          }), [Kd, mw, xd, od, vd]),
          Md = (0, ow.useCallback)((ww => {
            const dw = Aw.current;
            if (!dw || dw.pointerId !== ww.pointerId) return;
            ww.stopPropagation();
            const xw = "detail" === dw.track ? od(ww.clientX) : vd(ww.clientX);
            xd(xw, !1)
          }), [xd, od, vd]),
          nd = (0, ow.useCallback)((ww => {
            const dw = Aw.current;
            dw && dw.pointerId === ww.pointerId && (ww.stopPropagation(), Aw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), sd())
          }), [sd]),
          Vd = (0, ow.useCallback)((ww => {
            0 === ww.button && (Kd(), mw(), jw.current = {
              pointerId: ww.pointerId
            }, ww.currentTarget.setPointerCapture(ww.pointerId), xd(vd(ww.clientX), !0))
          }), [Kd, mw, xd, vd]),
          Id = (0, ow.useCallback)((ww => {
            const dw = jw.current;
            dw && dw.pointerId === ww.pointerId && xd(vd(ww.clientX), !0)
          }), [xd, vd]),
          Nd = (0, ow.useCallback)((ww => {
            const dw = jw.current;
            dw && dw.pointerId === ww.pointerId && (jw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId), sd())
          }), [sd]),
          Pd = (0, ow.useCallback)((ww => {
            const dw = Math.max(1, ww.endTick - ww.startTick + 1),
              xw = sw + 1,
              Kw = xw / dw,
              ow = Math.max(1, Math.ceil(xw / Kw)),
              vw = ww.startTick + Math.floor((ow - 1) / 2);
            Tw.current = !0, Uw.current = Kw, rw((0, Nc.i)(vw, sw)), Ew(Kw), Kd()
          }), [Kd, sw, Ew]),
          yd = (0, ow.useCallback)((ww => {
            Vw(ww), Kd()
          }), [Kd, Vw]),
          fd = (0, ow.useCallback)((ww => {
            Iw(ww), Kd()
          }), [Kd, Iw]),
          Jd = (0, ow.useCallback)((ww => {
            Nw(ww), Kd()
          }), [Kd, Nw]),
          pd = (0, ow.useCallback)((() => {
            Pw(), Kd()
          }), [Kd, Pw]);
        (0, ow.useEffect)((() => {
          const ww = fw.current;
          if (!ww) return () => {};
          const dw = dw => {
            dw.preventDefault();
            const xw = (0, Nc.t)(dw.clientX, ww),
              Kw = (0, Nc.i)((0, Nc.E)(xw, Bw, Lw), sw),
              ow = dw.deltaY < 0 ? "in" : "out",
              vw = (0, Nc.L)(yw, ow);
            vw !== yw && (pw.current = !0, rw(Kw), Ew(vw))
          };
          return ww.addEventListener("wheel", dw, {
            passive: !1
          }), () => {
            ww.removeEventListener("wheel", dw)
          }
        }), [sw, Ew, Lw, Bw, yw]);
        const Td = (0, Nc.N)(Xw, Bw, Lw),
          Ud = (0, Nc.C)(Xw, sw),
          Ad = (0, Nc.C)(Bw, sw),
          jd = sw > 0 ? (0, Nc.C)(Lw, sw) : 100,
          hd = null !== Sw,
          qd = null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.inTick) && void 0 !== dw ? dw : 0,
          ud = null !== (xw = null === Sw || void 0 === Sw ? void 0 : Sw.outTick) && void 0 !== xw ? xw : sw,
          rd = (0, Nc.C)(qd, sw),
          ld = Math.max((0, Nc.C)(ud, sw) - rd, 0),
          kd = (0, Nc.N)(Math.max(qd, Bw), Bw, Lw),
          Qd = (0, Nc.N)(Math.min(ud, Lw), Bw, Lw),
          Rd = Math.max(Qd - kd, 0),
          zd = hd && ud >= Bw && qd <= Lw,
          ed = (0, Nc.N)(qd, Bw, Lw),
          Gd = (0, Nc.N)(ud, Bw, Lw),
          Fd = hd && qd >= Bw && qd <= Lw,
          Zd = hd && ud >= Bw && ud <= Lw,
          Xd = (0, Nc.C)(qd, sw),
          Bd = (0, Nc.C)(ud, sw),
          Ld = null !== zw && void 0 !== zw ? zw : Gw ? {
            startTick: Gw.startTick,
            endTick: Gw.endTick
          } : null,
          gd = Ld ? (0, Nc.N)(Math.max(Ld.startTick, Bw), Bw, Lw) : 0,
          wx = Ld ? (0, Nc.N)(Math.min(Ld.endTick, Lw), Bw, Lw) : 0,
          dx = Math.max(wx - gd, 0),
          xx = null !== Ld && Ld.endTick >= Bw && Ld.startTick <= Lw,
          sx = (0, ow.useMemo)((() => (0, Nc.x)(0, sw, vw)), [sw, vw]),
          Kx = (0, ow.useMemo)((() => (0, Nc.x)(Bw, Lw, vw)), [Bw, Lw, vw]),
          ox = (0, ow.useMemo)((() => Od.filter((ww => ww >= Bw && ww <= Lw))), [Od, Lw, Bw]),
          vx = (0, ow.useCallback)(((ww, dw, xw) => {
            const Kw = "detail" === dw ? (0, Nc.N)(ww, Bw, Lw) : (0, Nc.C)(ww, sw),
              ow = null !== lw && xw === lw.fromTick,
              vw = null !== Qw && Qw.rb === xw;
            return (0, Hw.jsx)("button", {
              type: "button",
              className: Ow()("ReplayTimelineCameraKeyframeMarker", "detail" === dw ? "Detail" : "Overview", {
                Dragging: ow,
                Selected: vw
              }),
              style: {
                left: `${Kw}%`
              },
              onPointerDown: Hd(xw, dw),
              onPointerMove: bd,
              onPointerUp: md,
              onPointerCancel: md,
              "aria-label": `Camera keyframe at tick ${xw}`
            }, `cam-${dw}-${xw}`)
          }), [Hd, Qw, md, lw, sw, bd, Lw, Bw]),
          Ox = (0, ow.useCallback)((ww => lw && ww === lw.previewTick ? lw.fromTick : ww), [lw]);
        return sw <= 0 ? null : (0, Hw.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Qw && Wd && (0, HW.createPortal)((0, Hw.jsx)(uc, {
            keyframe: Wd,
            anchor: Qw,
            hasOutgoingSegment: Sd,
            onClose: () => {
              Rw(null)
            },
            onApply: tw,
            onDelete: Mw,
            onUseCurrentCamera: nw
          }), (0, nW.d)()), Gw && (0, HW.createPortal)((0, Hw.jsx)(rc, {
            anchor: Gw,
            hasPlaybackMark: hd,
            onClose: Kd,
            onMark: yd,
            onZoom: Pd,
            onCrop: fd,
            onDeleteKeyframes: Jd,
            onClearMark: pd
          }), (0, nW.d)()), (0, Hw.jsxs)("div", {
            className: Ow()("ReplayTimelineOverviewSection", {
              Hidden: yw <= 1
            }),
            children: [(0, Hw.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Hw.jsxs)("div", {
              ref: Jw,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Vd,
              onPointerMove: Id,
              onPointerUp: Nd,
              onPointerCancel: Nd,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": sw,
              "aria-valuenow": Xw,
              tabIndex: 0,
              children: [sx.map((ww => {
                const dw = (0, Nc.C)(ww, sw);
                return (0, Hw.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${dw}%`
                  }
                }, ww)
              })), hd && (0, Hw.jsxs)(Hw.Fragment, {
                children: [(0, Hw.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${rd}%`,
                    width: `${ld}%`
                  }
                }), (0, Hw.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Xd}%`
                  },
                  "aria-hidden": !0
                }), (0, Hw.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${Bd}%`
                  },
                  "aria-hidden": !0
                })]
              }), Od.map((ww => vx(ww, "overview", Ox(ww)))), (0, Hw.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Ad}%`,
                  width: `${Math.max(jd-Ad,.5)}%`
                }
              }), (0, Hw.jsx)("button", {
                type: "button",
                className: Ow()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== hw
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Ud}%`
                },
                onPointerDown: cd("overview"),
                onPointerMove: Md,
                onPointerUp: nd,
                onPointerCancel: nd,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Hw.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Hw.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Hw.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Cw && (0, Hw.jsx)(zc, {
                moments: Cw
              }), (0, Hw.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, Nc.l)(Bw, vw), " \u2013 ", (0, Nc.l)(Lw, vw), yw > 1 && (0, Hw.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, Nc.p)(yw)
                })]
              })]
            }), (0, Hw.jsxs)("div", {
              ref: fw,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Dd,
              onPointerMove: Yd,
              onPointerUp: td,
              onPointerCancel: td,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Bw,
              "aria-valuemax": Lw,
              "aria-valuenow": Xw,
              tabIndex: 0,
              children: [Kx.map((ww => {
                const dw = (0, Nc.N)(ww, Bw, Lw);
                return (0, Hw.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${dw}%`
                  }
                }, ww)
              })), zd && (0, Hw.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${kd}%`,
                  width: `${Rd}%`
                }
              }), Fd && (0, Hw.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${ed}%`
                },
                "aria-label": `Play range start at tick ${qd}`
              }), Zd && (0, Hw.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Gd}%`
                },
                "aria-label": `Play range end at tick ${ud}`
              }), xx && Ld && (0, Hw.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${gd}%`,
                  width: `${dx}%`
                }
              }), Cw && (0, Hw.jsx)(Rc, {
                moments: Cw,
                viewStart: Bw,
                viewEnd: Lw,
                gb: vw,
                onSeekMoment: wd
              }), ox.map((ww => vx(ww, "detail", Ox(ww)))), (0, Hw.jsx)("button", {
                type: "button",
                className: Ow()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== hw
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Td}%`
                },
                onPointerDown: cd("detail"),
                onPointerMove: Md,
                onPointerUp: nd,
                onPointerCancel: nd,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Hw.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Hw.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Gc = xw(10806);
    const Fc = (0, ow.memo)((function(ww) {
      let {
        enabled: dw
      } = ww;
      const xw = (0, ow.useRef)(!1),
        sw = (0, ow.useRef)(null),
        [Kw, vw] = (0, ow.useState)(!1),
        Ww = (0, ow.useCallback)((ww => {
          dw && 0 === ww.button && (xw.current = !0, vw(!0), sw.current = {
            x: ww.clientX,
            y: ww.clientY
          }, ww.currentTarget.setPointerCapture(ww.pointerId))
        }), [dw]),
        Sw = (0, ow.useCallback)((ww => {
          if (!dw || !xw.current || !sw.current) return;
          const Kw = ww.clientX - sw.current.x,
            ow = ww.clientY - sw.current.y;
          sw.current = {
            x: ww.clientX,
            y: ww.clientY
          }, Dw.gameBridge.send("dragReplayCamera", {
            dx: Kw,
            dy: ow
          })
        }), [dw]),
        Cw = (0, ow.useCallback)((ww => {
          xw.current && (xw.current = !1, vw(!1), sw.current = null, ww.currentTarget.releasePointerCapture(ww.pointerId))
        }), []);
      return dw ? (0, Hw.jsx)("div", {
        className: Ow()("ReplayViewerCameraDragSurface", {
          Dragging: Kw
        }),
        onPointerDown: Ww,
        onPointerMove: Sw,
        onPointerUp: Cw,
        onPointerCancel: Cw,
        "aria-hidden": !0
      }) : null
    }));
    var Zc = xw(7210),
      Xc = xw(7206),
      Bc = xw(7419);
    const Lc = (0, ow.memo)((function(ww) {
        var dw, xw, sw;
        let {
          anchorRect: Kw,
          anchorRef: vw,
          onClose: Ww
        } = ww;
        const Cw = (0, ow.useRef)(null),
          bw = jc(Cw, Kw),
          [mw, Dw] = (0, ow.useState)(Xc.c),
          Yw = (0, ow.useMemo)((() => Object.values(mw).every((ww => ww))), [mw]);
        (0, Sw.h)("replayViewer|uiVisibilityChanged", (() => {
          Dw((0, Xc.c)())
        })), hc(Cw, Ww, vw);
        const tw = (0, ow.useCallback)(((ww, dw) => {
            (0, Xc.f)(ww, dw), Dw((0, Xc.c)())
          }), []),
          Mw = (0, ow.useCallback)((ww => {
            for (const {
                group: dw
              }
              of Zc.g)(0, Xc.f)(dw, ww);
            Dw((0, Xc.c)())
          }), []),
          nw = Ac(Kw);
        return (0, HW.createPortal)((0, Hw.jsxs)(iK.e, {
          level: 3,
          ref: Cw,
          className: Ow()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (dw = null === bw || void 0 === bw ? void 0 : bw.placeBelow) && void 0 !== dw && dw,
            Positioned: null !== bw
          }),
          style: {
            left: `${null!==(xw=null===bw||void 0===bw?void 0:bw.left)&&void 0!==xw?xw:nw.left}px`,
            top: `${null!==(sw=null===bw||void 0===bw?void 0:bw.top)&&void 0!==sw?sw:nw.top}px`
          },
          onPointerDown: ww => {
            ww.stopPropagation()
          },
          children: [(0, Hw.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Hw.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Hw.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Hw.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Hw.jsx)(Bc.e, {
                checked: Yw,
                onChange: ww => {
                  Mw(ww.target.checked)
                }
              }), (0, Hw.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), Zc.g.map((ww => {
              let {
                group: dw,
                label: xw
              } = ww;
              return (0, Hw.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Hw.jsx)(Bc.e, {
                  checked: mw[dw],
                  onChange: ww => {
                    tw(dw, ww.target.checked)
                  }
                }), (0, Hw.jsx)("span", {
                  children: xw
                })]
              }, dw)
            }))]
          })]
        }), (0, nW.d)())
      })),
      gc = (0, ow.memo)((function(ww) {
        let {
          disabled: dw
        } = ww;
        const xw = (0, ow.useRef)(null),
          [sw, Kw] = (0, ow.useState)(!1),
          [vw, Ow] = (0, ow.useState)(null),
          Ww = (0, ow.useCallback)((() => {
            xw.current && (Ow(xw.current.getBoundingClientRect()), Kw((ww => !ww)))
          }), []),
          Sw = (0, ow.useCallback)((() => {
            Kw(!1)
          }), []);
        return (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)("div", {
            ref: xw,
            children: (0, Hw.jsx)(AK.f, {
              className: "ReplayViewerActionButton",
              onClick: Ww,
              disabled: dw,
              children: (0, Hw.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), sw && vw && (0, Hw.jsx)(Lc, {
            anchorRect: vw,
            anchorRef: xw,
            onClose: Sw
          })]
        })
      })),
      wM = ["freeCamUp", "freeCamDown"];

    function dM(ww, dw) {
      Dw.gameBridge.send("holdReplayFreecamVertical", {
        action: ww,
        held: dw
      })
    }
    const xM = (0, ow.memo)((function() {
      (0, ow.useEffect)((() => () => {
        ! function() {
          Dw.gameBridge.send("moveReplayFreecam", null);
          for (const ww of wM) dM(ww, !1)
        }()
      }), []);
      const ww = (0, ow.useCallback)((ww => {
          Dw.gameBridge.send("moveReplayFreecam", ww)
        }), []),
        dw = (0, ow.useCallback)((ww => ({
          onTouchStart: dw => {
            dw.preventDefault(), dw.stopPropagation(), dM(ww, !0)
          },
          onTouchEnd: dw => {
            dw.preventDefault(), dw.stopPropagation(), dM(ww, !1)
          },
          onTouchCancel: dw => {
            dw.preventDefault(), dw.stopPropagation(), dM(ww, !1)
          }
        })), []);
      return (0, Hw.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Hw.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Hw.jsx)(Is, {
            onMove: ww,
            mode: "pinned"
          })
        }), (0, Hw.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Hw.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...dw("freeCamUp"),
            children: (0, Hw.jsx)(hw.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Hw.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...dw("freeCamDown"),
            children: (0, Hw.jsx)(hw.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var sM = xw(6629),
      KM = xw(40114),
      oM = xw(10788),
      vM = xw(10829),
      OM = xw(10839);
    const WM = [],
      SM = (0, ow.memo)((function() {
        const ww = (0, Ud.k)(),
          {
            gameState: dw
          } = (0, Vw.o)(["gameState"]),
          xw = "inGame" === dw;
        return (0, Fw.e)("replayViewerRequested", (ww => {
          (0, Ud.i)("toggle" === ww ? !(0, Ud.g)() : "open" === ww)
        })), (0, ow.useEffect)((() => {
          if (!xw) return;
          const ww = (0, Ic.m)();
          (0, Vc.f)().then((dw => null !== dw ? (0, oM.e)(dw) : null === ww ? void 0 : (0, oM.i)(ww.key, ww.start))).catch((ww => {
            (0, Ud.i)(!0), (0, KM.h)(ww)
          }))
        }), [xw]), ww ? (0, Hw.jsx)(CM, {}) : null
      })),
      CM = (0, ow.memo)((function() {
        var ww, dw, xw, sw, Kw, vw, Ww, Sw, Cw, bw, mw, Yw, tw, Mw;
        const nw = ow.useRef(null),
          [Iw, Nw] = (0, ow.useState)(1),
          [yw, Ew] = (0, ow.useState)(null),
          [fw, Jw] = (0, ow.useState)(!1),
          {
            isTouchScreen: pw
          } = (0, Vw.o)(["isTouchScreen"]),
          Tw = (0, Fw.k)("replay"),
          Uw = (0, Fw.k)("replayEdits"),
          iw = null !== Tw,
          aw = null !== (ww = null === Tw || void 0 === Tw ? void 0 : Tw.rb) && void 0 !== ww ? ww : 0,
          Aw = null !== (dw = null === Tw || void 0 === Tw ? void 0 : Tw.totalTicks) && void 0 !== dw ? dw : 0,
          jw = Math.max(0, Aw - 1),
          qw = null !== (xw = null === Tw || void 0 === Tw ? void 0 : Tw.playing) && void 0 !== xw && xw,
          uw = null !== (sw = null === Tw || void 0 === Tw ? void 0 : Tw.speed) && void 0 !== sw ? sw : 1,
          rw = null !== (Kw = null === Tw || void 0 === Tw ? void 0 : Tw.gb) && void 0 !== Kw ? Kw : 20,
          lw = null !== yw && void 0 !== yw ? yw : aw,
          kw = null !== (vw = null === Tw || void 0 === Tw ? void 0 : Tw.freecam) && void 0 !== vw && vw,
          Qw = null !== (Ww = null === Tw || void 0 === Tw ? void 0 : Tw.cameraMode) && void 0 !== Ww ? Ww : "recording",
          Rw = null !== (Sw = null === Uw || void 0 === Uw ? void 0 : Uw.cameraKeyframes) && void 0 !== Sw ? Sw : WM,
          zw = null !== (Cw = null === Uw || void 0 === Uw ? void 0 : Uw.playbackMark) && void 0 !== Cw ? Cw : null,
          ew = (0, Gc.m)(null !== (bw = null === Tw || void 0 === Tw ? void 0 : Tw.id) && void 0 !== bw ? bw : null, zw),
          Gw = iw && (0, Gc.d)() && (0, Nc.z)(zw, null !== (mw = null === ew || void 0 === ew ? void 0 : ew.gameMark) && void 0 !== mw ? mw : null),
          {
            t: Zw
          } = (0, Pw.I)(),
          Xw = null !== (Yw = null === Uw || void 0 === Uw ? void 0 : Uw.fileName) && void 0 !== Yw ? Yw : null,
          Bw = null !== (tw = null === Uw || void 0 === Uw ? void 0 : Uw.unsavedChanges) && void 0 !== tw && tw,
          Lw = null !== (Mw = null === Uw || void 0 === Uw ? void 0 : Uw.suggestSaveAs) && void 0 !== Mw && Mw,
          gw = (0, Fw.k)("replayVideoExporting"),
          wd = !gw && iw && ("freecam" === Qw || ("recording" === Qw || "keyframe" === Qw) && !qw),
          dd = pw && iw && "freecam" === Qw && !gw && !fw;
        (0, Ox.c)(!0, !0, "ReplayViewerOverlay"), (0, ow.useEffect)((() => {
          Dw.gameBridge.send("syncReplayCameraMode", null)
        }), [kw]);
        const xd = (0, ow.useCallback)(((ww, dw) => {
            Dw.gameBridge.send("seekReplay", {
              rb: ww,
              ignorePlaybackMark: null === dw || void 0 === dw ? void 0 : dw.ignorePlaybackMark
            })
          }), []),
          sd = (0, ow.useCallback)((() => {
            Dw.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Kd = (0, ow.useCallback)(((ww, dw) => {
            Dw.gameBridge.send("moveReplayCameraKeyframe", {
              from: ww,
              to: dw
            })
          }), []),
          od = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("setReplayCameraKeyframe", ww)
          }), []),
          vd = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ww,
              end: ww
            })
          }), []),
          Od = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ww.startTick,
              end: ww.endTick
            })
          }), []),
          Wd = (0, ow.useCallback)((() => Dw.gameBridge.lookup("replayCamera", null)), []),
          Sd = (0, ow.useCallback)((ww => {
            Ew(ww)
          }), []),
          Cd = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("setReplayPlaybackMark", {
              inTick: ww.startTick,
              outTick: ww.endTick
            })
          }), []),
          Hd = (0, ow.useCallback)((() => {
            Dw.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          bd = (0, ow.useCallback)((ww => {
            const dw = Dw.gameBridge.latest("replay");
            if (null === dw || ww.endTick <= ww.startTick) return;
            const xw = ww.startTick,
              sw = ww.endTick;
            ks.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((ww => {
              var Kw;
              if (!0 !== ww) return;
              if ((null === (Kw = Dw.gameBridge.latest("replay")) || void 0 === Kw ? void 0 : Kw.id) !== dw.id) return;
              Dw.gameBridge.send("cropReplay", {
                start: xw,
                end: sw
              }) && ((0, Gc.h)(dw.id, xw, sw), Ew(null), Nw(1))
            }))
          }), []),
          md = (0, ow.useCallback)(((ww, dw) => {
            Nw(1), Ew(null), (0, Gc.i)(ww, dw).catch(KM.h)
          }), []),
          Dd = (0, ow.useCallback)(((ww, dw) => {
            (0, vM.e)().then((xw => {
              xw && md(ww, dw)
            }))
          }), [md]),
          Yd = (0, ow.useCallback)((ww => {
            var dw;
            const xw = null === (dw = ww.target.files) || void 0 === dw ? void 0 : dw[0];
            if (ww.target.value = "", !xw) return;
            const sw = new FileReader;
            sw.onload = () => {
              Dd(new Uint8Array(sw.result), {
                fileName: xw.name
              })
            }, sw.onerror = () => {
              (0, KM.h)(sw.error)
            }, sw.readAsArrayBuffer(xw)
          }), [Dd]),
          td = (0, ow.useCallback)((() => {
            const ww = () => {
              null !== nw.current && (0, sM.g)(nw.current)
            };
            mc() ? async function() {
              try {
                const [ww] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [bc]
                }), dw = await ww.getFile();
                return {
                  handle: ww,
                  bytes: new Uint8Array(await dw.arrayBuffer())
                }
              } catch (ww) {
                if (Dc(ww)) return null;
                throw ww
              }
            }().then((ww => {
              ww && Dd(ww.bytes, {
                fileHandle: ww.handle
              })
            })).catch((dw => {
              console.error(dw), ks.NotificationProvider.showPromptPopup({
                title: KM.d,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((dw => {
                !0 === dw && ww()
              }))
            })): ww()
          }), [Dd]),
          cd = (0, ow.useCallback)((async function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let dw;
            try {
              dw = await nc(ww, {
                files: (0, UD.d)(),
                pickerSupported: mc,
                chooseFile: Yc,
                write: tc,
                downloadSupported: aD.k,
                download: aD.m,
                onFallback: console.error
              })
            } catch (xw) {
              return void(0, KM.i)("Failed to save recording", xw)
            }
            "written" !== dw && "downloaded" !== dw || (() => {
              const ww = ks.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                ww.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Md = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("replayAction", ww)
          }), []),
          nd = (0, ow.useCallback)((ww => {
            Nw((dw => (0, Nc.L)(dw, ww)))
          }), []),
          Vd = (0, ow.useCallback)((ww => {
            if (!Dw.gameBridge.latest("replayVideoExporting")) switch (ww) {
              case "replayLoad":
                td();
                break;
              case "replaySave":
                cd(!1);
                break;
              case "replaySaveAs":
                cd(!0);
                break;
              case "replayTimelineZoomIn":
                nd("in");
                break;
              case "replayTimelineZoomOut":
                nd("out")
            }
          }), [td, cd, nd]);
        (0, Fw.e)("replayUiActionRequested", Vd);
        const Id = (0, ow.useCallback)((ww => {
            Dw.gameBridge.send("setReplayCameraMode", ww)
          }), []),
          Nd = iw ? AK.f : AK.m,
          Pd = Bw && !Lw ? AK.m : AK.f,
          yd = Bw && Lw ? AK.m : AK.f;
        return (0, Hw.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Hw.jsx)(Fc, {
            enabled: wd
          }), dd && (0, Hw.jsx)(xM, {}), (0, Hw.jsx)("input", {
            ref: nw,
            type: "file",
            accept: aD.d,
            className: "ReplayViewerFileInput",
            onChange: Yd
          }), (0, Hw.jsxs)("div", {
            className: Ow()("ReplayViewerBar", {
              Collapsed: fw
            }),
            children: [Gw && (0, Hw.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, Hw.jsx)(hw.b, {
                name: "trophy"
              }), " ", Zw("matchHistory:potgWatching")]
            }), (0, Hw.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                fw ? Jw(!1) : iw ? Jw(!0) : (0, Ud.e)()
              },
              "aria-expanded": !fw,
              "aria-label": fw ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Hw.jsx)(hw.b, {
                name: fw ? "angle-up" : "angle-down"
              })
            }), !fw && (0, Hw.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [iw && Aw > 0 && (0, Hw.jsx)(ec, {
                maxTick: jw,
                displayTick: lw,
                gb: rw,
                cameraKeyframes: Rw,
                playbackMark: zw,
                moments: ew,
                onSeek: xd,
                onPause: sd,
                onScrubTickChange: Sd,
                onMoveCameraKeyframe: Kd,
                onUpdateCameraKeyframe: od,
                onDeleteCameraKeyframe: vd,
                onUseCurrentCamera: Wd,
                onMarkRange: Cd,
                onCropRange: bd,
                onDeleteKeyframesInRange: Od,
                onClearMark: Hd,
                zoomLevel: Iw,
                onZoomLevelChange: Nw
              }, jw), (0, Hw.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Hw.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Hw.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [iw && (0, Hw.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Xw && void 0 !== Xw ? Xw : "Unsaved recording", Bw ? " *" : ""]
                    }), (0, Hw.jsxs)(Nd, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Vd("replayLoad")
                      },
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Hw.jsxs)(AK.f, {
                      className: "ReplayViewerActionButton",
                      onClick: Ud.e,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Hw.jsxs)(Pd, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Vd("replaySave")
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Hw.jsxs)(AK.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Dw.gameBridge.send("leaveGame", {
                          reloadPath: (0, OM.f)()
                        })
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Hw.jsxs)(yd, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Vd("replaySaveAs")
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Hw.jsxs)(AK.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Dw.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !iw || 0 === Aw || gw,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Hw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Hw.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Hw.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Hw.jsx)(Zm.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Hw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Hw.jsx)(LW.g, {
                        tooltipInner: (0, Hw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Hw.jsxs)(AK.Y, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Qw,
                          onClick: () => {
                            Id("recording")
                          },
                          disabled: !iw,
                          children: ["Recorded ", (0, Hw.jsx)(hw.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Hw.jsx)(LW.g, {
                        tooltipInner: (0, Hw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Hw.jsxs)(AK.Y, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Qw,
                          onClick: () => {
                            Id("freecam")
                          },
                          disabled: !iw,
                          children: ["Free ", (0, Hw.jsx)(hw.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Hw.jsx)(LW.g, {
                        tooltipInner: (0, Hw.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Hw.jsxs)(AK.Y, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Qw,
                          onClick: () => {
                            Id("keyframe")
                          },
                          disabled: !iw,
                          children: ["Preview ", (0, Hw.jsx)(hw.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Hw.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Hw.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Hw.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Hw.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, Nc.l)(lw, rw)
                      }), (0, Hw.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Hw.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, Nc.l)(jw, rw)
                      })]
                    }), (0, Hw.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", lw, " / ", jw]
                    })]
                  }), (0, Hw.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Hw.jsxs)(AK.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Md("replaySkipBack")
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsxs)("span", {
                        children: [" ", (0, Hw.jsx)(hw.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Hw.jsx)(Zm.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Hw.jsxs)(AK.m, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Dw.gameBridge.send("setReplayPlaying", !qw)
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsxs)("span", {
                        children: [" ", qw ? (0, Hw.jsx)(hw.b, {
                          name: "pause"
                        }) : (0, Hw.jsx)(hw.b, {
                          name: "play"
                        }), " "]
                      }), (0, Hw.jsx)(Zm.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Hw.jsxs)(AK.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Md("replaySkipForward")
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsxs)("span", {
                        children: [" ", (0, Hw.jsx)(hw.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Hw.jsx)(Zm.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Hw.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Hw.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Hw.jsxs)(AK.m, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Md("replayRecordKeyframe")
                      },
                      disabled: !iw,
                      children: [(0, Hw.jsx)(Zm.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Hw.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Hw.jsx)(gc, {
                      disabled: !iw
                    }), zw && (0, Hw.jsx)(AK.Y, {
                      className: "ReplayViewerActionButton",
                      onClick: Hd,
                      disabled: !iw,
                      children: (0, Hw.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Hw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Hw.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Hw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Hw.jsx)(AK.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Md("replaySpeedDown")
                        },
                        disabled: !iw || (0, iD.d)(uw),
                        children: (0, Hw.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Hw.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [uw, "\xd7"]
                      }), (0, Hw.jsx)(AK.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Md("replaySpeedUp")
                        },
                        disabled: !iw || (0, iD.b)(uw),
                        children: (0, Hw.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Hw.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Hw.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Hw.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Hw.jsxs)(AK.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Vd("replayTimelineZoomOut")
                        },
                        disabled: !iw || Iw <= Nc.f[0],
                        children: [(0, Hw.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Hw.jsx)(Zm.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Hw.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, Nc.p)(Iw)
                      }), (0, Hw.jsxs)(AK.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Vd("replayTimelineZoomIn")
                        },
                        disabled: !iw || Iw >= Nc.f[Nc.f.length - 1],
                        children: [(0, Hw.jsx)("span", {
                          children: " + "
                        }), (0, Hw.jsx)(Zm.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Hw.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !iw && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var HM = xw(7203),
      bM = xw(39843),
      mM = xw(13507);
    const DM = new Set(Object.values(ew.u));

    function YM(ww) {
      Dw.gameBridge.send("pressCustomButton", {
        id: ww,
        down: !0
      }), Dw.gameBridge.send("pressCustomButton", {
        id: ww,
        down: !1
      })
    }
    var tM = xw(13499);
    const cM = (0, ow.memo)((function() {
      var ww, dw, xw;
      const sw = (0, Iw.l)("customButtons");
      (0, ow.useEffect)((() => sw ? (Dw.gameBridge.send("bindCustomButtonKeys", sw.filter(mM.f).map((ww => {
        let {
          id: dw,
          keycode: xw
        } = ww;
        return {
          id: dw,
          keycode: xw
        }
      }))), () => {
        Dw.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [sw]);
      const Kw = (0, Rw.f)(),
        vw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.filter((ww => {
          return (0, mM.f)(ww) && !(Kw && (dw = ww.id, DM.has(dw)));
          var dw
        }))) && void 0 !== ww ? ww : [],
        Ow = (0, tM.i)(),
        Ww = null !== (dw = null === (xw = (0, mx.c)()) || void 0 === xw ? void 0 : xw.hideButtonHints) && void 0 !== dw && dw,
        Sw = "customButton" !== (null === Ow || void 0 === Ow ? void 0 : Ow.kind) || Ww ? null : Ow.id,
        Cw = vw.length > 0,
        bw = (0, ow.useRef)(null);
      return (0, ow.useLayoutEffect)((() => {
        if (!Cw) return () => {};
        const ww = bw.current,
          dw = ww.closest(".InGameUi"),
          xw = () => {
            dw.style.setProperty("--custom-buttons-top", `${ww.offsetTop}px`)
          };
        xw();
        const sw = new ResizeObserver(xw);
        return sw.observe(ww), sw.observe(ww.parentElement), () => {
          sw.disconnect(), dw.style.removeProperty("--custom-buttons-top")
        }
      }), [Cw]), (0, Hw.jsx)("div", {
        ref: bw,
        className: "" + ((0, Wx.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: vw.map((ww => {
          var dw, xw;
          return (0, Hw.jsx)(MM, {
            button: ww,
            padGlyph: ww.id === Sw && null !== (dw = null === (xw = (0, Xd.g)()) || void 0 === xw ? void 0 : xw.getBoundButton("actionButton")) && void 0 !== dw ? dw : null
          }, ww.id)
        }))
      })
    }));

    function MM(ww) {
      let {
        button: dw,
        padGlyph: xw
      } = ww;
      const sw = (0, ow.useRef)(null),
        Kw = () => {
          null !== sw.current && (sw.current = null, Dw.gameBridge.send("pressCustomButton", {
            id: dw.id,
            down: !1
          }))
        };
      (0, ow.useEffect)((() => Kw), []);
      const vw = (0, ps.d)(Kw, {
          pressesOnPointerDown: !0
        }),
        Ow = ww => {
          sw.current === ww.pointerId && Kw()
        };
      return (0, Hw.jsxs)("div", {
        className: "CustomIcon",
        ...vw,
        onLostPointerCapture: Ow,
        children: [(0, Hw.jsx)(kw.e, {
          icon: dw.icon,
          keyboardHint: (0, mM.b)(dw.keycode),
          padGlyph: xw,
          onPointerDown: ww => {
            try {
              ww.currentTarget.setPointerCapture(ww.pointerId)
            } catch {
              return
            }
            null === sw.current && Dw.gameBridge.send("pressCustomButton", {
              id: dw.id,
              down: !0
            }), sw.current = ww.pointerId
          },
          onPointerUp: Ow,
          onPointerCancel: Ow,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), dw.description && (0, Hw.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: dw.description
        })]
      })
    }
    const nM = {
        [ew.u.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [ew.u.next]: "sessionBasedGame:spectatorNextPlayer",
        [ew.u.swapView]: "sessionBasedGame:spectatorSwapView",
        [ew.u.flyFree]: "sessionBasedGame:spectatorFreecam",
        [ew.u.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [ew.u.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      VM = new Set([ew.u.previous, ew.u.next, ew.u.swapView]);

    function IM(ww, dw) {
      return [...document.querySelectorAll(ww)].flatMap((ww => {
        const xw = ww.getBoundingClientRect();
        return xw.width > 0 && dw(xw) && "hidden" !== getComputedStyle(ww).visibility ? [xw] : []
      }))
    }

    function NM(ww) {
      return null === ww.watching ? "flying" : ww.close ? "close" : "chase"
    }

    function PM() {
      const ww = (0, Iw.l)("_spectatorHud"),
        {
          deathScreenShown: dw
        } = (0, Vw.o)(["deathScreenShown"]);
      return dw ? null : ww
    }
    const yM = (0, ow.memo)((function() {
        const ww = PM(),
          {
            t: dw
          } = (0, Pw.I)();
        return ww ? (0, Hw.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": NM(ww),
          children: (0, Hw.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Hw.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Hw.jsx)(hw.b, {
                name: "eye"
              }), dw("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      EM = (0, ow.memo)((function() {
        const ww = PM(),
          dw = (0, Iw.l)("customButtons"),
          {
            t: xw
          } = (0, Pw.I)();
        if (!ww) return null;
        const sw = (null !== dw && void 0 !== dw ? dw : []).filter((ww => void 0 !== nM[ww.id]));
        return 0 === sw.length ? null : (0, Hw.jsx)(fM, {
          children: sw.map((ww => (0, Hw.jsx)(JM, {
            button: ww,
            label: xw(nM[ww.id])
          }, ww.id)))
        })
      }));

    function fM(ww) {
      let {
        children: dw
      } = ww;
      const xw = (0, ow.useRef)(null),
        {
          isTouchScreen: sw
        } = (0, Vw.o)(["isTouchScreen"]),
        Kw = (0, ow.useRef)(null);
      return (0, Sw.h)(td.b, (() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      })), (0, ow.useLayoutEffect)((() => {
        const ww = xw.current;
        if (!sw || !ww) return;
        const dw = () => {
          ww.style.removeProperty("translate");
          const dw = ww.getBoundingClientRect(),
            xw = IM(".JoystickBase, .TouchSprintHit", (ww => ww.left < dw.right && ww.right > dw.left && ww.bottom > dw.top)).map((ww => ww.top)),
            sw = (0, td.j)(dw.left, dw.right, -1 / 0);
          null !== sw && xw.push(sw);
          let Kw = 0 === xw.length ? 0 : dw.bottom + 6 - Math.min(...xw);
          for (let ww = 0; Kw > 0 && ww < 3; ww++) {
            const ww = dw.top - Kw,
              xw = dw.bottom - Kw,
              sw = IM(".Joystick.Resting .JoystickBase, .TouchSprintHit", (sw => sw.left < dw.right && sw.right > dw.left && sw.top < xw + 6 && sw.bottom > ww)).map((ww => ww.top));
            if (0 === sw.length) break;
            Kw = dw.bottom + 6 - Math.min(...sw)
          }
          Kw > 0 && ww.style.setProperty("translate", `0 ${-Math.ceil(Kw)}px`)
        };
        Kw.current = dw, dw();
        const ow = new ResizeObserver(dw);
        return ow.observe(ww), ow.observe(ww.parentElement), window.addEventListener("resize", dw), () => {
          Kw.current = null, ow.disconnect(), window.removeEventListener("resize", dw), ww.style.removeProperty("translate")
        }
      }), [sw]), (0, Hw.jsx)("div", {
        ref: xw,
        className: "SpectatorControlsBar",
        children: dw
      })
    }

    function JM(ww) {
      let {
        button: dw,
        label: xw
      } = ww;
      const sw = dw.id === ew.u.playAgain,
        Kw = VM.has(dw.id),
        ow = sw ? AK.m : AK.f,
        vw = (0, mM.b)(dw.keycode);
      return (0, Hw.jsx)(ow, {
        className: Ow()("SpectatorButton", {
          SpectatorIconButton: Kw,
          SpectatorPlayAgain: sw
        }),
        onClick: () => {
          YM(dw.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Kw ? xw : void 0,
        title: Kw ? void 0 === vw ? xw : `${xw} (${vw})` : void 0,
        children: (0, Hw.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Hw.jsx)(hw.b, {
            name: dw.icon
          }), !Kw && (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: xw
            }), (0, Hw.jsx)(Zm.e, {
              className: "SpectatorButtonKey",
              keyCode: dw.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var pM = xw(43171),
      TM = xw(1183);

    function UM(ww) {
      const dw = Vw.c.get("clientEscMenuOptions");
      return "mouse" === ww ? dw.mouseSensitivity : (0, TM.v)(dw)
    }
    const iM = (0, ow.memo)((function() {
      const ww = (0, Iw.l)("_spectatorHud");
      return ww && null !== ww.watching ? (0, Hw.jsx)(aM, {}) : null
    }));

    function aM() {
      const ww = (0, ow.useRef)(null);
      return (0, ow.useEffect)((() => {
        const dw = ww.current,
          xw = (0, tx.t)(dw);
        let sw = null;
        const Kw = ww => {
            if (null !== sw && sw.pointerId !== ww.pointerId) return;
            const xw = 0 === ww.button || 2 === ww.button && "mouse" === ww.pointerType;
            if (sw = xw ? {
                pointerId: ww.pointerId,
                button: ww.button,
                x: ww.clientX,
                y: ww.clientY,
                dragging: !1,
                lastX: ww.clientX,
                lastY: ww.clientY,
                sensitivity: UM(ww.pointerType)
              } : null, null !== sw) try {
              dw.setPointerCapture(ww.pointerId)
            } catch {}
          },
          ow = (ww, dw) => {
            if (ww.dragging)(0, pM.f)(dw.clientX - ww.lastX, dw.clientY - ww.lastY, ww.sensitivity);
            else {
              if (Math.hypot(dw.clientX - ww.x, dw.clientY - ww.y) <= 12) return;
              ww.dragging = !0
            }
            ww.lastX = dw.clientX, ww.lastY = dw.clientY
          },
          vw = ww => {
            var dw;
            (null === (dw = sw) || void 0 === dw ? void 0 : dw.pointerId) === ww.pointerId && ow(sw, ww)
          },
          Ow = ww => {
            var dw;
            if ((null === (dw = sw) || void 0 === dw ? void 0 : dw.pointerId) !== ww.pointerId) return;
            const xw = sw;
            sw = null, xw.dragging ? ow(xw, ww) : xw.button === ww.button && Math.hypot(ww.clientX - xw.x, ww.clientY - xw.y) <= 12 && YM(2 === xw.button ? ew.u.previous : ew.u.view)
          },
          Ww = ww => {
            var dw;
            (null === (dw = sw) || void 0 === dw ? void 0 : dw.pointerId) === ww.pointerId && (sw = null)
          };
        return dw.addEventListener("pointerdown", Kw), dw.addEventListener("pointermove", vw), dw.addEventListener("pointerup", Ow), dw.addEventListener("pointercancel", Ww), dw.addEventListener("lostpointercapture", Ww), () => {
          xw(), dw.removeEventListener("pointerdown", Kw), dw.removeEventListener("pointermove", vw), dw.removeEventListener("pointerup", Ow), dw.removeEventListener("pointercancel", Ww), dw.removeEventListener("lostpointercapture", Ww), (0, pM.j)()
        }
      }), []), (0, Hw.jsx)("div", {
        ref: ww,
        className: "SpectatorViewCatcher"
      })
    }
    const AM = function(ww) {
      const dw = new URLSearchParams(ww).get("prepaint");
      return "zero" === dw || "near" === dw ? dw : null
    }("undefined" === typeof window ? "" : window.location.search);

    function jM(ww) {
      null !== AM && console.log(`[prepaint] ${ww} at ${Math.round(performance.now())} ms`)
    }
    var hM = xw(43179),
      qM = xw(13597);

    function uM(ww) {
      return function(ww) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return ww("hidden"), () => {};
        let dw, xw = !1;
        const sw = sw => {
            xw || (xw = !0, cancelAnimationFrame(Kw), clearTimeout(dw), clearTimeout(ow), ww(sw))
          },
          Kw = requestAnimationFrame((() => {
            dw = setTimeout((() => {
              sw("frame")
            }), 0)
          })),
          ow = setTimeout((() => {
            sw("backstop")
          }), 1e3);
        return () => {
          xw = !0, cancelAnimationFrame(Kw), clearTimeout(dw), clearTimeout(ow)
        }
      }((dw => {
        jM(`starting what waited for the show (${dw})`), (0, HW.unstable_batchedUpdates)(ww)
      }))
    }
    const rM = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var lM = xw(5192),
      kM = xw(7529);
    const QM = (0, lM.d)() ? (0, ow.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(299)]).then((() => xw(55108))))) : null,
      RM = (0, ow.memo)((function(ww) {
        let {
          shown: dw
        } = ww;
        const xw = function(ww) {
            const [dw] = (0, ow.useState)((() => new tw.f(ww, null === AM || ww ? null : uM)));
            return (0, ow.useEffect)((() => () => {
              dw.dispose()
            }), [dw]), dw
          }(dw),
          [Kw] = (0, ow.useState)((() => dw ? null : new hM.h(void 0, void 0, (ww => {
            sw.e.noteWorkDuringAdmissionWait(ww)
          }))));
        return (0, ow.useEffect)((() => null === Kw ? void 0 : (0, hM.o)(Kw)), [Kw]), (0, ow.useLayoutEffect)((() => {
          dw && (null === Kw || void 0 === Kw || Kw.show(), xw.show())
        }), [dw, xw, Kw]), (0, Hw.jsx)(tw.c.Provider, {
          value: xw,
          children: (0, Hw.jsx)(hM.d.Provider, {
            value: Kw,
            children: (0, Hw.jsx)(zM, {})
          })
        })
      })),
      zM = (0, ow.memo)((function() {
        const {
          isUiHidden: ww,
          isUiHiddenByCamera: dw,
          isUiHiddenByPostMatch: xw,
          isChatFoldedByPostMatch: sw,
          worldPanelHud: vw,
          isTouchScreen: Ww
        } = (0, Vw.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Sw = (0, Mm.g)(), Cw = (0, hx.b)("experimentalNewHud"), bw = (0, HM.e)(), mw = (0, tw.j)(), Dw = (0, ow.useRef)(null), Yw = (0, Iw.l)("showKillfeed");
        return function() {
            const ww = (0, tw.j)();
            (0, ow.useEffect)((() => ww.whenShown(Mw)), [ww])
          }(),
          function() {
            const ww = (0, Iw.l)("inventoryColourOverride");
            (0, ow.useEffect)((() => {
              if (!ww) return;
              const {
                panel: dw,
                slot: xw,
                slotSelected: sw,
                slotUnavailable: Kw
              } = Ld(ww), ow = document.documentElement.style;
              return ow.setProperty("--InventoryPanelColour", dw), ow.setProperty("--InventorySlotColour", xw), ow.setProperty("--InventorySlotSelectedColour", sw), ow.setProperty("--InventorySlotUnavailableColour", Kw), () => {
                ow.removeProperty("--InventoryPanelColour"), ow.removeProperty("--InventorySlotColour"), ow.removeProperty("--InventorySlotSelectedColour"), ow.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [ww])
          }(), Kx(), (0, Mm.i)(), (0, ow.useLayoutEffect)((() => mw.atShow((() => {
            var ww;
            null === (ww = Dw.current) || void 0 === ww || ww.classList.remove("PreMounted")
          }))), [mw]),
          function(ww, dw) {
            const xw = (0, ow.useContext)(hM.d);
            (0, ow.useEffect)((() => {
              const sw = AM;
              if (null === sw || null === xw || dw.shown) return;
              let Kw = !1,
                ow = null;
              const vw = () => {
                  var dw, xw, Kw;
                  null === (dw = ow) || void 0 === dw || dw(), ow = null, null === (xw = ww.current) || void 0 === xw || xw.classList.remove(rM[sw]), null === (Kw = ww.current) || void 0 === Kw || Kw.removeAttribute("inert")
                },
                Ow = xw.whenAllMounted((() => {
                  const dw = ww.current;
                  null === dw || Vw.c.get("isAppSkipped") ? jM(null === dw ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Kw = !0, dw.setAttribute("inert", ""), dw.classList.add(rM[sw]), jM(`drawing ${sw}`), ow = (0, qM.e)((() => {
                    ow = null, vw(), jM("drawn")
                  })))
                })),
                Ww = dw.atShow((() => {
                  null !== ow ? (vw(), jM("cut short as the UI showed")) : Kw || jM("not drawn before the UI showed")
                }));
              return () => {
                Ow(), Ww(), vw()
              }
            }), [ww, dw, xw])
          }(Dw, mw), (0, ow.useEffect)((() => Cw ? mw.whenShown((() => {
            (0, Kw.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [Cw, mw]), (0, Hw.jsxs)(Hw.Fragment, {
            children: [(0, Hw.jsxs)("div", {
              ref: Dw,
              className: Ow()("InGameUi", {
                PreMounted: !mw.shown,
                Hidden: ww,
                HiddenByCamera: dw,
                HiddenByPostMatch: xw,
                ChatFoldedByPostMatch: sw,
                HiddenByWorldPanel: null !== vw,
                WorldPanelTouchControl: "touchControls" === vw,
                [kM.b]: Cw
              }),
              ...bw,
              children: [(0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(iM, {}), (0, Hw.jsx)(Bo, {}), (0, Hw.jsx)(Dv, {})]
              }), (0, Hw.jsx)(tw.g, {
                children: (0, Hw.jsx)(tv, {})
              }), (0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(Qm, {}), (0, Hw.jsx)(Bm, {}), Ww && (0, Hw.jsx)(gm, {})]
              }), (0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(NK, {}), (0, Hw.jsx)(zv, {}), (0, Hw.jsx)(SO, {}), (0, Hw.jsx)(bO, {}), (0, Hw.jsx)(cO, {})]
              }), (0, Hw.jsx)(tw.g, {
                children: (0, Hw.jsx)(No, {
                  children: (0, Hw.jsx)(Io, {})
                })
              }), (0, Hw.jsx)(tw.g, {
                children: (0, Hw.jsx)(qo, {})
              }), (0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(Gm.d, {}), (0, Hw.jsx)(SM, {})]
              }), null, (0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(CD.e, {}), (0, Hw.jsx)(HD.f, {})]
              }), (0, Hw.jsx)(hM.k, {
                children: (0, Hw.jsx)(yK.q, {})
              }), (0, Hw.jsxs)(hM.k, {
                children: [Cw && (0, Hw.jsx)(JD, {
                  showChat: Sw
                }), !Cw && (0, Hw.jsx)(LM, {
                  showChat: Sw
                })]
              }), (0, Hw.jsxs)(hM.k, {
                children: [(0, Hw.jsx)(mD, {}), (0, Hw.jsx)(em, {}), (0, Hw.jsx)(yM, {}), (0, Hw.jsx)(yK.m, {})]
              }), (0, Hw.jsx)(ED, {
                position: "topRight"
              }), (0, Hw.jsxs)("div", {
                className: Ow()("RightElements", {
                  RightElementsTouchscreen: Ww
                }),
                "data-camera-keeper-host": "",
                children: [(0, Hw.jsxs)("div", {
                  className: Do.F,
                  "data-holds-camera-keeper": "",
                  children: [(0, Hw.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Hw.jsx)(hM.k, {
                      children: !Cw && (0, Hw.jsx)(hm.e, {})
                    }), (0, Hw.jsxs)("div", {
                      className: Do.I,
                      "data-holds-camera-keeper": "",
                      children: [(0, Hw.jsx)(hM.k, {
                        children: (0, Hw.jsx)(gO.d, {})
                      }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
                        children: (0, Hw.jsx)(wW.e, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, Hw.jsx)(hM.k, {
                      children: (0, Hw.jsx)(qw, {})
                    }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
                      children: (0, Hw.jsx)(CW, {})
                    }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
                      children: (0, Hw.jsx)(NW, {})
                    }), Yw && (0, Hw.jsx)(tw.g, {
                      children: (0, Hw.jsx)(rv, {})
                    }), (0, Hw.jsx)(hM.k, {
                      children: (0, Hw.jsx)(bM.b, {})
                    })]
                  }), Wx.featureFlags.useSocialFeatures && !Cw && (0, Hw.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Hw.jsx)(hM.k, {
                      children: (0, Hw.jsx)(lm.b, {})
                    })
                  })]
                }), (0, Hw.jsxs)(hM.k, {
                  children: [(0, Hw.jsx)(yK.e, {
                    placement: "topRight"
                  }), (0, Hw.jsx)(gM, {})]
                })]
              }), QM && (0, Hw.jsx)(ow.Suspense, {
                fallback: null,
                children: (0, Hw.jsx)(QM, {})
              }), (0, Hw.jsx)("div", {
                className: "LeftCentre",
                children: (0, Hw.jsx)(hM.k, {
                  children: (0, Hw.jsx)(cM, {})
                })
              }), (0, Hw.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Ww ? "" : void 0,
                children: [(0, Hw.jsxs)(tw.g, {
                  children: [(0, Hw.jsx)(nw.f, {}), (0, Hw.jsx)(aw, {})]
                }), (0, Hw.jsx)(hM.k, {
                  children: (0, Hw.jsx)(GM, {})
                }), (0, Hw.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Ww ? "" : void 0,
                  children: [(0, Hw.jsx)("div", {
                    className: Ow()("BottomLeftElements", {
                      Touch: Ww
                    }),
                    children: (0, Hw.jsxs)(hM.k, {
                      children: [(0, Hw.jsx)(JW, {}), !Ww && !Cw && (0, Hw.jsx)(VD.b, {}), (0, Hw.jsx)(ED, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, Hw.jsx)(hM.k, {
                    children: (0, Hw.jsx)(BM, {
                      isTouchScreen: Ww
                    })
                  }), (0, Hw.jsx)(hM.k, {
                    children: (0, Hw.jsx)(nO, {
                      isTouchScreen: Ww
                    })
                  })]
                })]
              }), (0, Hw.jsx)("div", {
                className: "MiddleLeft"
              }), Ww && (0, Hw.jsx)(hM.k, {
                children: (0, Hw.jsx)(Bs, {})
              }), (0, Hw.jsx)("div", {
                className: "CameraFadeHost",
                ref: tx.q
              })]
            }), (0, Hw.jsx)(tw.g, {
              children: (0, Hw.jsx)(pD.c, {})
            }), (0, Hw.jsx)(tw.g, {
              children: (0, Hw.jsx)(WD, {})
            }), (0, Hw.jsx)(hM.k, {
              first: !0,
              children: (0, Hw.jsx)(cm, {})
            }), (0, Hw.jsx)(hM.k, {
              first: !0,
              children: (0, Hw.jsx)(TD.f, {})
            }), (0, Hw.jsx)(tw.g, {
              children: (0, Hw.jsx)(eM, {})
            })]
          })
      }));

    function eM() {
      return (0, ow.useEffect)((() => {
        const ww = setTimeout((() => {
          (0, mw.i)()
        }), 0);
        return () => {
          clearTimeout(ww), mw.m.pY(!1)
        }
      }), []), null
    }
    const GM = (0, ow.memo)((function() {
        const {
          isTouchScreen: ww
        } = (0, Vw.o)(["isTouchScreen"]), dw = (0, Iw.l)("canCrouch"), xw = (0, Sw.j)("aimingOverlay", "none");
        (0, Jw.d)();
        const sw = (0, Iw.o)("middleTextUpper"),
          Kw = (0, Iw.o)("middleTextLower"),
          ow = "sniper" === xw;
        return (0, Hw.jsxs)("div", {
          className: "MiddleTextBottom",
          style: ow ? {
            visibility: "hidden"
          } : {},
          children: [(0, Hw.jsx)(XM, {
            text: sw,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: FM,
            shown: !ow
          }), (0, Hw.jsx)(XM, {
            text: Kw,
            className: "MiddleText",
            boxClassName: ww && !1 !== dw ? "BesideCrouchKey" : void 0,
            maxHeightFraction: ZM,
            shown: !ow
          })]
        })
      })),
      FM = .3,
      ZM = .2;

    function XM(ww) {
      let {
        text: dw,
        className: xw,
        boxClassName: sw,
        maxHeightFraction: Kw,
        shown: vw
      } = ww;
      const Ww = (0, ow.useRef)(null),
        Sw = (0, ow.useRef)(null);
      return function(ww, dw, xw, sw) {
        (0, ow.useLayoutEffect)((() => {
          const sw = ww.current,
            Kw = dw.current;
          if (!sw || !Kw) return;
          let ow = -1,
            vw = -1;
          const Ow = ww => (Kw.style.setProperty("zoom", String(ww)), sw.getBoundingClientRect().height),
            Ww = () => {
              const ww = document.documentElement.clientHeight * xw;
              let dw = 1;
              if (Ow(1) > ww) {
                let xw = .5,
                  sw = 1;
                for (let dw = 0; dw < 6; dw++) {
                  const dw = (xw + sw) / 2;
                  Ow(dw) <= ww ? xw = dw : sw = dw
                }
                dw = xw
              }
              vw = Ow(dw), ow = sw.getBoundingClientRect().width
            };
          Ww();
          let Sw = 0;
          const Cw = () => {
              cancelAnimationFrame(Sw), Sw = requestAnimationFrame(Ww)
            },
            Hw = new ResizeObserver((() => {
              const {
                width: ww,
                height: dw
              } = sw.getBoundingClientRect();
              ww === ow && dw === vw || Cw()
            }));
          return Hw.observe(sw), window.addEventListener("resize", Cw), () => {
            Hw.disconnect(), window.removeEventListener("resize", Cw), cancelAnimationFrame(Sw), Kw.style.removeProperty("zoom")
          }
        }), [ww, dw, xw, sw])
      }(Ww, Sw, Kw, dw.content), (0, DK.g)(vw && dw.hasText, Sw, dw.content), (0, Hw.jsx)("div", {
        ref: Ww,
        className: Ow()("MiddleTextFit", sw),
        children: (0, Hw.jsx)(bD, {
          ref: Sw,
          text: dw,
          className: xw
        })
      })
    }
    const BM = (0, ow.memo)((function(ww) {
        let {
          isTouchScreen: dw
        } = ww;
        const xw = (0, Sw.j)("aimingOverlay", "none");
        (0, Jw.d)();
        const sw = (0, Iw.l)("useInventory"),
          Kw = dw ? 1 : Zd.d.scale();
        return (0, Hw.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === xw ? "hidden" : void 0,
            zoom: 1 === Kw ? void 0 : Kw
          },
          children: [(0, Hw.jsx)(bw, {}), (0, Hw.jsx)(yK.e, {}), (0, Hw.jsx)(EM, {}), (0, Hw.jsx)(EK, {}), (0, Hw.jsx)(tw.g, {
            children: (0, Hw.jsx)(um, {})
          }), (0, Hw.jsxs)("div", {
            className: "HotBarRow",
            children: [sw ? (0, Hw.jsx)(kd, {}) : (0, Hw.jsx)(Rd, {}), (0, Hw.jsx)(Bd, {}), (0, Hw.jsx)(ED, {
              position: "hotbar"
            })]
          })]
        })
      })),
      LM = (0, ow.memo)((function(ww) {
        let {
          showChat: dw
        } = ww;
        const {
          clientEscMenuOptions: xw,
          sessionReplayRecording: sw,
          isTouchScreen: Kw
        } = (0, Vw.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Jw.d)();
        const vw = (0, Iw.l)("hideCoordinates"),
          Ww = (0, ow.useRef)(null);
        return (0, ow.useLayoutEffect)((() => (0, Do.cb)(Ww.current, document.documentElement, Do.h)), []), LO(Ww), (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsxs)("div", {
            className: Ow()(Do.y, {
              Touchscreen: Kw
            }),
            ref: Ww,
            children: [(0, Hw.jsx)(MD, {
              logoFace: !0
            }), (0, Hw.jsx)(Um, {
              show: xw.showFPS,
              asText: sw
            }), !vw && xw.showCoordinates && (0, Hw.jsx)(Am, {}), !vw && xw.showChunkCoordinates && (0, Hw.jsx)(jm, {}), (0, Hw.jsx)(PD, {})]
          }), (0, Hw.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Hw.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: dw && (0, Hw.jsx)(lx, {})
            })
          })]
        })
      })),
      gM = (0, ow.memo)((function() {
        var ww, dw, xw;
        (0, Jw.d)();
        const sw = (0, Iw.o)("RightInfoText"),
          Kw = null !== (ww = null === (dw = (0, Iw.l)("survivalOnboarding")) || void 0 === dw ? void 0 : dw.goals) && void 0 !== ww ? ww : null,
          [vw, Ww] = (0, ow.useState)(null);
        (0, td.l)(vw, ".RightElements", ".RightInfoDivContainer");
        const Sw = (0, ow.useRef)(null),
          [bw, mw] = (0, ow.useState)(null),
          Dw = (0, ow.useCallback)((ww => {
            Sw.current = ww, mw(ww)
          }), []);
        (0, td.n)(bw, pv);
        const Yw = (0, Pv.e)(Sw, "y", String(sw.hasText)),
          {
            isTouchScreen: tw
          } = (0, Vw.o)(["isTouchScreen"]),
          {
            content: Mw
          } = sw,
          nw = (0, BK.b)().userContext.getPlayerName(),
          Nw = (0, sS.c)(nw, (0, Fw.k)("hiddenPlayerNames")),
          [Pw] = (0, ow.useState)(aO),
          yw = (0, ow.useMemo)((() => {
            const ww = "string" === typeof Mw ? [Mw] : Mw,
              dw = [nw, Nw].filter((ww => null !== ww));
            return tw && Array.isArray(ww) ? eO(ww, dw, Pw) : null
          }), [Mw, tw, nw, Nw, Pw]),
          Ew = GO(yw),
          fw = null !== (xw = null === yw || void 0 === yw ? void 0 : yw.findIndex((ww => {
            let {
              kind: dw
            } = ww;
            return "heading" === dw
          }))) && void 0 !== xw ? xw : -1;
        return sw.hasText || Kw ? (0, Hw.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Hw.jsxs)("div", {
            ref: Ww,
            className: "RightInfoStack",
            children: [Kw && (0, Hw.jsx)(jw, {
              goals: Kw
            }), (0, Hw.jsx)(bD, {
              ref: Dw,
              text: sw,
              className: Ow()("RightInfoDiv", {
                Scrollable: tw && (Yw.before || Yw.after),
                MoreBelow: Yw.after
              }),
              children: (0, Hw.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": Ew ? "" : void 0,
                children: null === yw ? (0, Hw.jsx)(Cw.c, {
                  text: Mw
                }) : yw.map(((ww, dw) => {
                  let {
                    kind: xw,
                    needs: sw,
                    hasRank: Kw,
                    isUnranked: ow,
                    pieces: vw
                  } = ww;
                  const Ww = Ew && Kw,
                    Sw = Ww && !ow ? vw.slice(2, 4) : null;
                  return (0, Hw.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": xw,
                    "data-needs": sw,
                    "data-rank": Ww ? "" : void 0,
                    "data-lead": Ew && dw < fw ? "" : void 0,
                    children: [(0, Hw.jsx)(Cw.c, {
                      text: Ww ? vw.slice(0, 1) : vw,
                      className: Ow()({
                        PlainText: "string" === typeof Mw
                      })
                    }), Sw && (0, Hw.jsx)(Cw.c, {
                      text: Sw
                    })]
                  }, dw)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8379: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      g: () => Sw,
      j: () => Ww
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(6988),
      vw = xw(6990);

    function Ow(ww, dw, xw) {
      (0, sw.useLayoutEffect)((() => {
        const sw = document.documentElement.classList;
        return ww && (sw.add("TouchHotbar"), sw.toggle("TouchHotbarKeysAbove", "above" === dw), sw.toggle("TouchHotbarBagOnly", "bagOnly" === dw), sw.toggle("TouchHotbarHasBag", xw)), (0, ow.i)(), Kw.m.Mb(vw.b), () => {
          sw.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, ow.i)(), (0, vw.k)()
        }
      }), [ww, dw, xw])
    }

    function Ww(ww) {
      const dw = ww.documentElement.classList;
      return dw.contains("TouchHotbar") ? dw.contains("TouchHotbarKeysAbove") ? "above" : dw.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Sw(ww, dw, xw) {
      (0, sw.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", dw), Kw.m.Mb(vw.b), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [dw]), (0, sw.useLayoutEffect)((() => {
        const dw = ww.current.closest(".BottomMiddleElements");
        return dw.classList.toggle("TouchInventoryOpen", xw), () => {
          dw.classList.remove("TouchInventoryOpen")
        }
      }), [ww, xw])
    }
  },
  43205: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ew
    });
    var sw = xw(66),
      Kw = xw(77),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(14),
      Ww = xw(6703),
      Sw = xw(17),
      Cw = xw(1567),
      Hw = xw(42757),
      bw = xw(2482),
      mw = xw(13603),
      Dw = xw(1473),
      Yw = xw(5330),
      tw = xw(13552),
      Mw = xw(13588),
      nw = xw(43144),
      Vw = xw(3528),
      Iw = xw(13597),
      Nw = xw(5666),
      Pw = (xw(13618), xw(2044)),
      yw = xw(1446);

    function Ew() {
      const {
        t: ww
      } = (0, Cw.I)(), {
        userContext: dw
      } = (0, Dw.b)(), xw = (0, sw.useMemo)((() => (0, tw.q)((0, Yw.v)(dw))), [dw, dw.getOwnedCosmeticPacks(), dw.dailyDrop]), ow = (0, sw.useRef)(xw);
      ow.current = xw;
      const [vw, Ew] = (0, sw.useState)(null), [Jw, pw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if ((0, Nw.k)(), "off" === (0, bw.l)("joinWarm")) return void(0, mw.z)();
        const ww = "nearZero" === (0, Mw.h)();
        let dw, xw = !1,
          sw = !1,
          Kw = () => {},
          vw = null,
          Cw = !1,
          Dw = "pending",
          Yw = null;
        const Pw = () => !xw && (0, Hw.j)() && !Ow.c.get("isAppSkipped"),
          yw = () => {
            const ww = (0, tw.g)(ow.current),
              dw = ww.join(" ");
            if (null === Yw || Yw.urls !== dw) {
              const xw = {
                urls: dw,
                decoded: "pending"
              };
              Yw = xw, (0, Iw.i)(ww, Iw.c, {
                lowPriority: !0
              }).then((ww => {
                xw.decoded = ww, Tw()
              }))
            }
            return "decoded" === Yw.decoded
          },
          fw = () => {
            let dw = !1;
            if (ww) {
              const ww = (0, tw.o)(ow.current),
                sw = ww >= 0 && !(0, Nw.n)("emote wheel highlight");
              if (!(0, Nw.n)("emote wheel closed") || sw && !Cw) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (sw) {
                var xw;
                if (yw()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: ww
                };
                dw = "pending" === (null === (xw = Yw) || void 0 === xw ? void 0 : xw.decoded)
              }
            }
            const sw = (0, nw.l)("all"),
              Kw = void 0 !== sw ? (0, nw.j)(sw) : (0, nw.p)();
            if (void 0 !== Kw) {
              if ("decoded" === Dw) return {
                kind: "line",
                look: Kw.look,
                line: Kw
              };
              dw = dw || "pending" === Dw
            }
            return dw ? "wait" : null
          },
          Jw = (ww, dw) => {
            const ow = performance.now(),
              Ow = (0, Nw.q)(ww.look),
              Ww = Kw => {
                vw = null, xw || ("line" === ww.kind ? pw(null) : Ew({
                  jb: !1,
                  highlightSlotIdx: null
                })), Kw && Ow(), (0, mw.w)(ww.look, Kw ? "drawn" : "cut short as the join's waits closed", performance.now() - ow), dw(), sw = !1
              };
            vw = () => {
              Kw(), Ww(!1)
            }, "line" === ww.kind ? pw(ww.line) : (Cw = !0, Ew({
              jb: !0,
              highlightSlotIdx: ww.highlightSlotIdx
            })), Kw = (0, Iw.e)((() => {
              if ("emote wheel highlight" !== ww.look) return Ww(!0), void Tw();
              const dw = setTimeout((() => {
                Ww(!0), Tw()
              }), Mw.e);
              Kw = () => {
                clearTimeout(dw)
              }
            }))
          };

        function Tw() {
          if (sw || !Pw()) return;
          const ww = fw();
          if ("wait" !== ww) {
            if (null === ww) return Cw = !1, void Ew(null);
            sw = !0, Kw = (0, Iw.r)(Iw.o, (ww => {
              const dw = Pw() ? fw() : null;
              if ("wait" === dw || null === dw) return ww(), sw = !1, void Tw();
              Jw(dw, ww)
            }))
          }
        }
        const Uw = () => {
            null !== vw ? vw() : (Kw(), sw = !1)
          },
          iw = () => {
            Uw(), Cw = !1, Ew(null)
          };
        (0, Vw.l)(), (0, Iw.i)(Object.values(Vw.c), nw.b, {
          lowPriority: !0
        }).then((ww => {
          Dw = ww, Tw()
        })), yw();
        const aw = (0, Hw.m)((() => {
            clearTimeout(dw), (0, Hw.j)() ? Tw() : dw = setTimeout((() => {
              (0, Hw.j)() || iw()
            }), 0)
          })),
          Aw = Ww.b.onShownPackChange(Nw.k),
          jw = Sw.m.subscribe("appManagerUpdated|isAppSkipped", (ww => {
            ww ? iw() : Tw()
          }));
        return Tw(), () => {
          xw = !0, clearTimeout(dw), aw(), Aw(), Sw.m.unsubscribe(jw), Uw()
        }
      }), []), (0, yw.jsxs)(yw.Fragment, {
        children: [null !== vw && (0, Kw.createPortal)((0, yw.jsx)(fw, {
          slots: xw,
          look: vw,
          centreLabel: (0, tw.k)(xw, vw.highlightSlotIdx, ww)
        }), (0, Pw.d)()), null !== Jw && (0, yw.jsx)(nw.c, {
          ...Jw
        })]
      })
    }

    function fw(ww) {
      let {
        slots: dw,
        look: xw,
        centreLabel: Kw
      } = ww;
      const ow = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => {
        var ww;
        null === (ww = ow.current) || void 0 === ww || ww.toggleAttribute("inert", !0)
      }), []), (0, yw.jsx)("div", {
        ref: ow,
        className: vw()((0, tw.l)({
          closed: !0,
          closedDrawing: xw.jb,
          closedHighlight: null !== xw.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, yw.jsx)(tw.e, {
          slots: dw,
          highlightedSlotIdx: xw.highlightSlotIdx,
          centreLabel: Kw
        })
      })
    }
  },
  43187: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => lw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(821),
      Ow = xw(10176),
      Ww = xw(2877),
      Sw = xw(2880),
      Cw = xw(1567),
      Hw = xw(5132),
      bw = xw(43189),
      mw = xw(3035),
      Dw = xw(106),
      Yw = xw(17),
      tw = xw(42826),
      Mw = xw(448),
      nw = xw(801),
      Vw = xw(486),
      Iw = xw(1635),
      Nw = xw(3029);

    function Pw(ww, dw) {
      var xw;
      let {
        name: sw,
        ranks: Kw,
        cosmetics: ow
      } = ww;
      const vw = (null !== (xw = null === dw || void 0 === dw ? void 0 : dw.tags) && void 0 !== xw ? xw : []).flatMap((ww => 0 === ww.length ? ww : [...ww, String.fromCharCode(8198)])),
        Ow = (null === ow || void 0 === ow ? void 0 : ow.nameColour) === Mw.b || null === ow || void 0 === ow ? void 0 : ow.nameColour;
      return [...vw, ...(0, nw.s)(Kw, sw, Ow)]
    }
    var yw = xw(42830),
      Ew = xw(3957),
      fw = xw(3788),
      Jw = xw(3783),
      pw = xw(3847),
      Tw = xw(3765),
      Uw = xw(3866),
      iw = xw(2797),
      aw = xw(1446);
    const Aw = (0, sw.memo)((function(ww) {
      let {
        playerId: dw,
        player: xw,
        row: Kw,
        columnKeys: vw,
        inTeamTable: Ow,
        isOtherPlayer: Ww,
        isFriend: Sw,
        hiddenNames: Cw
      } = ww;
      const Hw = (0, sw.useRef)(null),
        {
          name: bw,
          cosmetics: Mw
        } = xw,
        nw = (0, Ew.l)(Ww, bw, Cw),
        Vw = Ow ? null : null === Kw || void 0 === Kw ? void 0 : Kw.colour,
        Iw = (0, sw.useMemo)((() => (0, mw.d)(Vw, (ww => CSS.supports("color", ww)))), [Vw]);
      ! function(ww, dw, xw) {
        (0, sw.useLayoutEffect)((() => {
          const xw = ww.current;
          if (!dw || !xw) return;
          const sw = [...xw.querySelectorAll(".LobbyLeaderboardValueBg")],
            Kw = sw.map((ww => ww.parentElement)),
            ow = () => {
              const ww = xw.offsetWidth,
                dw = Kw.map((ww => ww.offsetLeft + ww.clientLeft));
              sw.forEach(((xw, sw) => {
                xw.style.backgroundSize = `${ww}px 100%`, xw.style.backgroundPosition = dw[0] - dw[sw] + "px 0"
              }))
            };
          ow();
          const vw = new ResizeObserver(ow);
          for (const ww of Kw) vw.observe(ww);
          return () => {
            vw.disconnect();
            for (const ww of sw) ww.style.backgroundSize = "", ww.style.backgroundPosition = ""
          }
        }), [ww, dw, xw])
      }(Hw, Iw.backgroundImage, vw);
      const Nw = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Yw.m.Mb("OpenReportMenu", {
              playerEId: dw,
              playerName: bw,
              yO: null,
              serverChatMsgId: null
            })
          }
        },
        Aw = (0, pw.c)(Hw, (() => {
          var ww;
          return {
            ...(0, Ew.k)(dw, bw),
            showLocation: !1,
            status: null,
            extraActions: [Nw],
            moderationActions: null === bw ? [] : (0, yw.e)(bw),
            friendRequestSource: "leaderboard",
            anchor: null !== (ww = Hw.current.querySelector(".PlayerPfpAndName")) && void 0 !== ww ? ww : Hw.current
          }
        }), [dw, bw], nw);
      return (0, aw.jsxs)("tr", {
        ref: Hw,
        className: ow()({
          LobbyLeaderboardOwnRow: !Ww
        }),
        "data-pad-focusable": nw || void 0,
        "data-pad-key": `player:${dw}`,
        [Jw.f]: nw || void 0,
        onClick: nw ? Aw.toggle : void 0,
        onContextMenu: nw ? ww => {
          Aw.openOnContextMenu(ww, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: nw ? ww => {
          (0, fw.e)(ww, (() => (0, Ew.k)(dw, bw).playerSocialPreview))
        } : void 0,
        children: [vw.map((ww => {
          var dw, sw;
          return (0, aw.jsxs)("td", {
            className: ow()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === ww,
              LobbyLeaderboardValueHighlighted: !Ww && ("name" === ww || !!Vw)
            }),
            children: [(0, aw.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === ww && (0, aw.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [Mw && (0, aw.jsx)(Tw.e, {
                  cosmetics: Mw
                }), (0, aw.jsx)(iw.c, {
                  text: Pw(xw, Kw),
                  friendBadgeFor: Sw ? bw : void 0
                })]
              }), "name" !== ww && (0, aw.jsx)(iw.c, {
                text: null !== (dw = null === Kw || void 0 === Kw || null === (sw = Kw.values) || void 0 === sw ? void 0 : sw[ww]) && void 0 !== dw ? dw : ""
              })]
            }), (0, aw.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: Iw
            })]
          }, ww)
        })), Ww && !nw && (0, aw.jsx)(tw.c, {
          triggerElementRef: Hw,
          options: [{
            icon: Nw.icon,
            text: Nw.text,
            onPointerDown: Nw.onClick
          }, ...null === bw || Dw.featureFlags.useSocialFeatures ? [] : (0, Uw.b)(null, bw)]
        })]
      })
    }));
    var jw = xw(43196),
      hw = xw(8630),
      qw = xw(1470),
      uw = xw(1189);

    function rw(ww) {
      return function(ww, dw) {
        return Math.round(ww / Math.max(1.35 * dw, 11))
      }(ww, (0, Hw.W)(document))
    }
    const lw = (0, sw.memo)((function(ww) {
      let {
        fillsPage: dw = !1,
        teamColumns: xw = null
      } = ww;
      const {
        t: Kw
      } = (0, Cw.I)(), Hw = (0, jw.c)(), mw = (0, Ww.k)("players"), Dw = (0, Ww.k)("lobbyLeaderboardRows"), Yw = (0, Ww.k)("hiddenPlayerNames"), tw = (0, uw.j)(rw), nw = (0, qw.r)() && null !== xw, yw = (0, sw.useRef)(new Map), Ew = (0, sw.useRef)(1), [, fw] = (0, sw.useReducer)((ww => ww + 1), 0);
      (0, sw.useEffect)((() => (0, Sw.c)(fw)), []);
      const Jw = (0, sw.useMemo)((() => xw ? ["name", ...xw] : Object.keys(null !== Hw && void 0 !== Hw ? Hw : {}).filter((ww => !0 !== Hw[ww].hidden))), [Hw, xw]);
      if (!Hw) return null;
      const pw = Object.keys(Hw);
      pw.sort(((ww, dw) => Hw[ww].sortPriority - Hw[dw].sortPriority));
      const Tw = [...mw.ids];
      Tw.sort(((ww, dw) => {
        var xw, sw;
        const Kw = null === (xw = Dw[ww]) || void 0 === xw ? void 0 : xw.values,
          ow = null === (sw = Dw[dw]) || void 0 === sw ? void 0 : sw.values;
        if (!Kw || !ow) return 0;
        for (const vw of pw) {
          const ww = Kw[vw],
            dw = ow[vw];
          let xw = 0;
          if ("string" == typeof ww && "string" == typeof dw ? xw = ww.localeCompare(dw) : "number" == typeof ww && "number" == typeof dw ? xw = ww - dw : "number" == typeof ww && "string" == typeof dw ? xw = 1 : "string" == typeof ww && "number" == typeof dw && (xw = -1), xw) return xw * ("ascending" === Hw[vw].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const Uw = ww => {
        var dw, xw;
        return null === (dw = Dw[ww]) || void 0 === dw || null === (xw = dw.values) || void 0 === xw ? void 0 : xw[vw.P.team]
      };
      let lw, kw = [Tw];
      if (dw) {
        const ww = ww => {
            const dw = "object" === typeof ww ? [ww].flat() : [String(ww)];
            return function(ww, dw) {
              let xw = .65 * Math.max(...ww.split("\n").map((ww => ww.length)));
              for (const Kw of dw)
                if ("object" === typeof Kw && "icon" in Kw) xw += 1.8;
                else if ("object" === typeof Kw && "entityName" in Kw) {
                var sw;
                xw += 1.35 * (null !== (sw = Kw.ranks) && void 0 !== sw ? sw : []).filter((ww => Mw.h[ww].visible)).length
              } else(0, Vw.bc)(Kw) && (xw += (0, Nw.s)(Kw, 16).width / 16 + .7);
              return xw
            }((0, bw.d)(Kw, dw, Yw), dw)
          },
          dw = Jw.reduce(((dw, xw) => {
            var sw, Kw;
            const ow = Tw.map((dw => {
                var sw, Kw, ow;
                return ww("name" === xw ? Pw(mw.byId[dw], Dw[dw]) : null !== (sw = null === (Kw = Dw[dw]) || void 0 === Kw || null === (ow = Kw.values) || void 0 === ow ? void 0 : ow[xw]) && void 0 !== sw ? sw : "")
              })),
              vw = Math.max(null !== (sw = yw.current.get(xw)) && void 0 !== sw ? sw : 0, ww(null !== (Kw = Hw[xw].displayName) && void 0 !== Kw ? Kw : ""), ...ow);
            return yw.current.set(xw, vw), dw + function(ww, dw) {
              return ("name" === ww ? Math.min(2 + Math.max(dw, .65 * Iw.j), 32) : Math.min(dw, 24)) + 1
            }(xw, vw)
          }), 0);
        xw ? kw = function(ww, dw, xw) {
          const sw = new Map;
          for (const ow of ww) {
            var Kw;
            const ww = dw(ow);
            sw.set(ww, [...null !== (Kw = sw.get(ww)) && void 0 !== Kw ? Kw : [], ow])
          }
          return [...sw.values()].sort(((ww, dw) => Number(dw.includes(xw)) - Number(ww.includes(xw))))
        }(Tw, Uw, mw.localId) : (kw = function(ww, dw, xw, sw) {
          const Kw = Math.min(sw, Math.round(ww.length / 5)),
            ow = Math.max(Kw, Math.round(ww.length / 7)),
            vw = Math.max(1, Math.min(ow, Math.floor(xw / dw)));
          return Array.from({
            length: vw
          }, ((dw, xw) => ww.slice(Math.ceil(xw * ww.length / vw), Math.ceil((xw + 1) * ww.length / vw))))
        }(Tw, dw, tw, Ew.current), Ew.current = kw.length);
        const sw = kw.map((ww => ww.length));
        lw = {
          "--rows": Math.max(1, nw ? Tw.length : Math.max(...sw)),
          "--headings": nw ? kw.length : 1,
          "--tablesEms": (nw ? 1 : kw.length) * dw
        }
      }
      const Qw = ww => {
          var dw;
          const xw = ww.includes(mw.localId),
            sw = ww.length,
            ow = 1 === sw ? Kw("lobbyManage:playerCountOne") : Kw("lobbyManage:playerCount", {
              count: String(sw)
            });
          return (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("b", {
              children: (0, aw.jsx)(iw.c, {
                text: null !== (dw = Uw(ww[0])) && void 0 !== dw ? dw : ""
              })
            }), xw && Kw("lobbyManage:yourTeam"), xw && !nw && " \u2022 ", !(xw && nw) && ow]
          })
        },
        Rw = ww => Jw.map((dw => {
          var sw;
          const Kw = null !== xw && "name" === dw;
          return {
            key: dw,
            header: (0, aw.jsxs)("div", {
              className: ow()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === dw
              }),
              children: [Kw && Qw(ww), !Kw && (0, aw.jsx)(iw.c, {
                text: null !== (sw = Hw[dw].displayName) && void 0 !== sw ? sw : ""
              })]
            })
          }
        })),
        zw = Ow.e.lobbyLeaderboardInfo.name.displayName,
        ew = !xw && 1 === Jw.length && Hw[Jw[0]].displayName === zw;
      return (0, aw.jsx)("div", {
        className: ow()("LobbyLeaderboard", {
          FillsPage: dw,
          NoHeadings: ew,
          ByTeam: xw,
          Stacked: nw
        }),
        children: (0, aw.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: lw,
          children: kw.map(((ww, dw) => {
            var sw;
            return (0, aw.jsx)(hw.e, {
              columns: Rw(ww),
              style: xw ? {
                "--team": null === (sw = Dw[ww[0]]) || void 0 === sw ? void 0 : sw.colour
              } : void 0,
              rows: ww,
              getRowKey: ww => ww,
              renderRow: ww => {
                const dw = mw.byId[ww];
                return (0, aw.jsx)(Aw, {
                  playerId: ww,
                  player: dw,
                  row: Dw[ww],
                  columnKeys: Jw,
                  inTeamTable: null !== xw,
                  isOtherPlayer: ww !== mw.localId,
                  isFriend: (0, Sw.e)(dw.name, Yw),
                  hiddenNames: Yw
                })
              }
            }, dw)
          }))
        })
      })
    }))
  },
  43189: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => vw
    });
    var sw = xw(161),
      Kw = xw(1567);

    function ow(ww, dw, xw) {
      return dw.map((dw => {
        if ("string" === typeof dw) return dw;
        const sw = "str" in dw ? dw.str : dw;
        return "string" === typeof sw ? sw : "entityName" in sw ? sw.entityName : "translationKey" in sw ? ww(sw.translationKey, (0, Kw.x)(sw.params, xw)) : ""
      })).join("")
    }

    function vw(ww, dw, xw, ow, vw) {
      return vw - ow < 6e4 ? ww(`${xw}JustNow`) : ww(xw, {
        time: (0, sw.X)((0, Kw.t)(dw, xw), ow, vw)
      })
    }
  },
  43124: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Pw,
      g: () => Nw
    });
    var sw = xw(4808),
      Kw = xw(2038),
      ow = xw(66),
      vw = xw(43126),
      Ow = xw(4775),
      Ww = xw(1688),
      Sw = xw(2826),
      Cw = xw(2797),
      Hw = xw(2053),
      bw = xw(1567),
      mw = xw(43135),
      Dw = xw(1412),
      Yw = xw.n(Dw),
      tw = xw(1838),
      Mw = xw(14),
      nw = xw(1943),
      Vw = xw(1664),
      Iw = xw(1446);
    const Nw = "SleepingOverlay";

    function Pw() {
      const {
        t: ww
      } = (0, bw.I)(), {
        hideAds: dw
      } = (0, Mw.o)(["hideAds"]), [xw, Dw] = (0, ow.useState)(!1), [Pw, Ew] = (0, ow.useState)(null), [fw, Jw] = (0, ow.useState)(1), [pw, Tw] = (0, ow.useState)(!1), [Uw, iw] = (0, ow.useState)(!1), aw = Uw || dw, Aw = (0, ow.useRef)(0), jw = (0, ow.useRef)(!1), hw = (0, ow.useRef)(!1), qw = (0, ow.useRef)(), uw = (0, ow.useRef)(null);

      function rw() {
        const ww = Uw ? "Rested Speed" : null;
        Sw.gameBridge.send("wakeUp", aw ? null !== Pw && void 0 !== Pw ? Pw : ww : null), uw.current = null, Dw(!1), Ew(null), Jw(1), Tw(!1), iw(!1)
      }

      function lw() {
        return !pw && (rw(), !0)
      }
      return (0, Kw.h)("PlayerPhysicsTypeUpdate", (ww => {
        ww !== uw.current && (uw.current = ww, ww === vw.p.SLEEPING ? (hw.current || (Aw.current = Sw.gameBridge.lookup("cameraZoom", null), hw.current = !0), jw.current = !0, Sw.gameBridge.send("setCameraZoom", 3), Dw(!0), Jw(function() {
          for (const ww of Sw.gameBridge.lookup("blocksStandingOn", null)) {
            if (mw.c.leafBeds.includes(ww)) return console.log(`Found leaf bed: ${ww}`), 1;
            if (mw.c.woolBeds.includes(ww)) return console.log(`Found woold bed: ${ww}`), 2;
            if (mw.c.strongBeds.includes(ww)) return console.log(`Found strong bed ${ww}`), 3
          }
          return 1
        }())) : (hw.current = !1, Dw(!1), Ew(null), Jw(1)))
      })), (0, ow.useEffect)((() => () => {
        (0, Ww.z)(Nw)
      }), []), (0, ow.useEffect)((() => {
        xw ? (0, Ww.B)(Nw) : ((0, Ww.z)(Nw), jw.current && (Sw.gameBridge.send("setCameraZoom", Aw.current), jw.current = !1))
      }), [xw]), (0, Vw.s)("overlay", qw, lw, xw), (0, Iw.jsx)(sw.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: xw,
        timeout: 300,
        nodeRef: qw,
        unmountOnExit: !0,
        children: (0, Iw.jsx)("div", {
          ref: qw,
          "data-click-sound": "off",
          onClick: ww => {
            lw() && ww.stopPropagation()
          },
          children: (0, Iw.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [dw && (0, Iw.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: ww("classicGame:chooseARestedPerk")
            }), (0, Iw.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Ow.f.map((xw => (0, Iw.jsxs)(yw, {
                restedEffect: xw,
                mb: Pw,
                setChosenRestedEffect: Ew,
                canClear: dw,
                children: [(0, Iw.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: xw
                    }]
                  }), Ow.d[xw].shortName]
                }), (0, Iw.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ww(Ow.d[xw].description, {
                    time: Ow.d[xw].effectLevelDurations[fw] / 6e4
                  })
                })]
              }, xw)))
            }), (0, Iw.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Iw.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Iw.jsxs)(Hw.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ww => {
                  aw ? rw() : (Tw(!0), (0, tw.lb)((() => {
                    Tw(!1), iw(!0)
                  }), !0)), ww.stopPropagation()
                },
                loading: pw,
                children: [!aw && (0, Iw.jsxs)(Iw.Fragment, {
                  children: [(0, Iw.jsx)(nw.b, {
                    name: "film"
                  }), " ", ww("classicGame:watchAdToGetRestedPerk")]
                }), aw && ww("classicGame:wakeUp")]
              }), (0, Iw.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Iw.jsx)("div", {
                  className: Yw()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === fw
                  }),
                  children: (0, Iw.jsx)(Cw.c, {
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
    const yw = (0, ow.memo)((function(ww) {
      let {
        children: dw,
        restedEffect: xw,
        mb: sw,
        setChosenRestedEffect: Kw,
        canClear: ow
      } = ww;
      return xw === sw ? (0, Iw.jsx)(Hw.m, {
        onClick: ww => {
          ow && Kw(null), ww.stopPropagation()
        },
        children: dw
      }) : (0, Iw.jsx)(Hw.h, {
        onClick: ww => {
          Kw(xw), ww.stopPropagation()
        },
        children: dw
      })
    }))
  },
  42869: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      g: () => Dw,
      j: () => Vw,
      l: () => Mw,
      m: () => nw,
      q: () => tw,
      r: () => mw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(42862),
      Ow = xw(17),
      Ww = xw(4968),
      Sw = xw(1658),
      Cw = xw(6990),
      Hw = xw(42876),
      bw = xw(1446);

    function mw(ww, dw) {
      const xw = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => (vw.g.set(ww, xw.current, dw), () => {
        vw.g.set(ww, null)
      })), [ww, dw]), xw
    }
    const Dw = {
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
      Yw = (0, sw.forwardRef)((function(ww, dw) {
        let {
          slot: xw,
          canvasZone: Kw = !1,
          lit: vw = !1,
          label: Ww,
          className: Sw,
          children: Hw,
          ...mw
        } = ww;
        return (0, sw.useEffect)((() => (Ow.m.Mb(Cw.b), Cw.k)), []), (0, bw.jsx)("div", {
          ref: dw,
          className: ow()("TouchKeyHit", `TouchSlot${xw}`, Sw, {
            CanvasZone: Kw
          }),
          ...mw,
          children: (0, bw.jsxs)("div", {
            className: ow()("TouchKey", {
              Lit: vw,
              Labelled: void 0 !== Ww
            }),
            children: [Hw, void 0 !== Ww && (0, bw.jsx)("span", {
              className: "TouchKeyLabel",
              children: Ww
            })]
          })
        })
      }));

    function tw(ww, dw) {
      (0, sw.useEffect)((() => () => {
        dw.current && (dw.current = !1, (0, Ww.v)(ww, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Mw(ww) {
      const dw = dw => xw => {
        (0, Sw.f)(xw.currentTarget, dw), ww(dw, xw.nativeEvent)
      };
      return {
        onPointerDown: dw(!0),
        onPointerUp: dw(!1),
        onPointerCancel: dw(!1)
      }
    }

    function nw(ww, dw) {
      const xw = (0, sw.useRef)(!1);
      tw(ww, xw);
      const Kw = (0, sw.useRef)(null),
        ow = (dw, sw) => {
          dw && xw.current && (0, Ww.v)(ww, !1, sw), xw.current = dw, (0, Ww.v)(ww, dw, sw)
        },
        vw = () => {
          xw.current && (Kw.current && (0, Sw.f)(Kw.current, !1), ow(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, sw.useEffect)((() => {
        dw || vw()
      }), [dw]);
      const Ow = (0, Hw.d)(vw, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Kw,
        handlers: {
          ...Ow,
          ...Mw(ow)
        }
      }
    }

    function Vw(ww, dw) {
      return ww.filter((ww => null !== ww)).slice(0, dw.length).map(((ww, xw) => {
        const Kw = dw[xw];
        return (0, bw.jsx)(sw.Fragment, {
          children: ww.render(Kw)
        }, `${ww.id}:${Kw}`)
      }))
    }
  },
  8630: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1446);

    function Ow(ww) {
      let {
        columns: dw,
        rows: xw,
        getRowKey: Kw,
        renderRow: Ow,
        className: Ww,
        style: Sw
      } = ww;
      return (0, vw.jsxs)("table", {
        className: ow()("Table", Ww),
        style: Sw,
        children: [(0, vw.jsx)("thead", {
          children: (0, vw.jsx)("tr", {
            children: dw.map((ww => (0, vw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, vw.jsx)("tbody", {
          children: xw.map(((ww, dw) => (0, vw.jsx)(sw.Fragment, {
            children: Ow(ww, dw)
          }, Kw(ww))))
        })]
      })
    }
  },
  42807: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      g: () => Ow,
      j: () => Sw
    });
    var sw = xw(66);
    const Kw = new Set,
      ow = new Set;

    function vw() {
      for (const ww of ow) ww()
    }

    function Ow(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, sw.useEffect)((() => ww ? function() {
        const ww = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Kw.add(ww), vw(), () => {
          Kw.delete(ww) && vw()
        }
      }(dw) : void 0), [ww, dw]), (0, sw.useEffect)((() => {
        ww && vw()
      }), [ww, xw])
    }

    function Ww() {
      const ww = [];
      for (const {
          element: xw
        }
        of Kw) {
        var dw;
        if (null === xw) return {
          anywhere: !0,
          boxes: []
        };
        const sw = null === (dw = xw.current) || void 0 === dw ? void 0 : dw.getBoundingClientRect();
        sw && sw.width > 0 && ww.push(sw)
      }
      return {
        anywhere: !1,
        boxes: ww
      }
    }

    function Sw(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }
  },
  42924: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(66),
      Kw = xw(13484),
      ow = xw(2877);

    function vw(ww) {
      (0, ow.e)("shotDamageToShow", ww);
      const dw = (0, sw.useRef)(ww);
      (0, sw.useLayoutEffect)((() => {
        dw.current = ww
      })), (0, sw.useEffect)((() => (0, Kw.l)((() => {
        dw.current()
      }))), [])
    }
  },
  42876: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(66);
    const Kw = new Set;

    function ow(ww) {
      const dw = new Set(Array.from(ww.touches, (ww => ww.identifier)));
      for (const xw of Kw) {
        for (const ww of xw.ids) dw.has(ww) || xw.ids.delete(ww);
        if (0 === xw.ids.size) {
          Kw.delete(xw);
          xw.pressesOnPointerDown && "touchstart" === ww.type && Array.from(ww.changedTouches).some((ww => ww.target instanceof Node && xw.element.contains(ww.target))) || xw.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Ow of ["touchstart", "touchmove"]) window.addEventListener(Ow, ow, {
        capture: !0,
        passive: !0
      });

    function vw(ww) {
      let {
        pressesOnPointerDown: dw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = (0, sw.useRef)(ww);
      xw.current = ww;
      const ow = (0, sw.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: dw,
        release: () => {
          xw.current()
        }
      });
      (0, sw.useEffect)((() => {
        const ww = ow.current;
        return () => {
          Kw.delete(ww), ww.ids.clear()
        }
      }), []);
      const vw = ww => {
        const dw = ow.current;
        for (const xw of Array.from(ww.changedTouches)) dw.ids.delete(xw.identifier);
        0 === dw.ids.size && Kw.delete(dw)
      };
      return {
        onTouchStart: ww => {
          const dw = ow.current;
          dw.element = ww.currentTarget;
          for (const xw of Array.from(ww.changedTouches)) xw.target instanceof Node && ww.currentTarget.contains(xw.target) && dw.ids.add(xw.identifier);
          dw.ids.size > 0 && Kw.add(dw)
        },
        onTouchEnd: vw,
        onTouchCancel: vw
      }
    }
  },
  42896: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => Kw,
      l: () => ow
    });
    var sw = xw(66);

    function Kw(ww) {
      return Ow(ww, Ww)
    }

    function ow(ww) {
      return Ow(ww, Sw)
    }

    function vw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function Ow(ww, dw) {
      const [, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if (0 === ww) return;
        const sw = window.setInterval((() => {
          const sw = dw(ww);
          xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
            endsAt: ww,
            value: sw
          }))
        }), 250);
        return () => {
          window.clearInterval(sw)
        }
      }), [ww, dw]), dw(ww)
    }

    function Ww(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Sw(ww) {
      return Math.max(0, Math.ceil(Ww(ww)))
    }
  },
  42964: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2456),
      Ow = xw(2053),
      Ww = xw(2059),
      Sw = xw(1943),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        label: dw,
        icon: xw,
        placeholder: Kw,
        onSubmit: Hw
      } = ww;
      const bw = (0, sw.useRef)(null),
        [mw, Dw] = (0, sw.useState)(""),
        [Yw, tw] = (0, sw.useState)("Enter"),
        [Mw, nw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        if ("Success" !== Yw && "Error" !== Yw) return;
        const ww = setTimeout((() => {
          "Success" === Yw && bw.current && (bw.current.value = "", Dw("")), tw("Enter")
        }), "Success" === Yw ? 1e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Yw]);
      const Vw = () => {
        const ww = mw.trim();
        "" !== ww && "Enter" === Yw && (tw("Loading"), Hw(ww).then((ww => {
          bw.current && ("error" in ww ? null === ww.error ? tw("Enter") : (nw(ww.error), tw("Error")) : tw("Success"))
        })))
      };
      return (0, Cw.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ww => {
          ww.target === bw.current && "Escape" !== ww.key && ww.stopPropagation()
        },
        children: [(0, Cw.jsxs)("div", {
          className: ow()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Yw}`),
          children: ["Loading" === Yw && (0, Cw.jsx)(Ww.b, {}), "Success" === Yw && (0, Cw.jsx)(Sw.b, {
            name: "check"
          }), "Error" === Yw && Mw]
        }), (0, Cw.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Cw.jsx)(vw.b, {
            className: "PlayerSearchInput",
            domRef: bw,
            maxLength: 32,
            placeholderText: Kw,
            ariaLabel: Kw,
            stopPropagation: !1,
            onValueChange: ww => {
              Dw(ww)
            },
            onEnter: Vw
          }), (0, Cw.jsxs)(Ow.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Yw || "" === mw.trim(),
            onClick: Vw,
            children: [(0, Cw.jsx)(Sw.b, {
              name: xw
            }), " ", dw]
          })]
        })]
      })
    }
  },
  42948: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(1446);
    const Sw = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Cw = ["unlisted", "public", "whitelist", "private"];

    function Hw(ww) {
      let {
        visibility: dw,
        onPick: xw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)(), Hw = (0, sw.useRef)([]);
      return (0, Ww.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Kw("worldSocial:whoCanJoin"),
        children: Cw.map(((ww, sw) => {
          const vw = ww === dw;
          return (0, Ww.jsxs)("button", {
            ref: ww => {
              Hw.current[sw] = ww
            },
            type: "button",
            className: ow()("WorldSocialTile", {
              WorldSocialTileSelected: vw
            }),
            "aria-pressed": vw,
            tabIndex: vw ? 0 : -1,
            onKeyDown: ww => {
              ((ww, dw) => {
                const xw = "ArrowRight" === ww.key || "ArrowDown" === ww.key ? 1 : "ArrowLeft" === ww.key || "ArrowUp" === ww.key ? -1 : 0;
                var sw;
                0 !== xw && (ww.preventDefault(), null === (sw = Hw.current[(dw + xw + Cw.length) % Cw.length]) || void 0 === sw || sw.focus())
              })(ww, sw)
            },
            onClick: () => {
              xw(ww)
            },
            children: [(0, Ww.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Ww.jsx)(Ow.b, {
                name: Sw[ww]
              })
            }), (0, Ww.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Ww.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Kw(`worldSocial:${ww}`)
              }), (0, Ww.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Kw(`worldSocial:${ww}Description`)
              })]
            })]
          }, ww)
        }))
      })
    }
  },
  42955: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow
    });
    var sw = xw(1567),
      Kw = xw(4008),
      ow = xw(7419),
      vw = xw(1446);

    function Ow(ww) {
      let {
        rb: dw,
        children: xw,
        ...Ow
      } = ww;
      const {
        t: Ww
      } = (0, sw.I)();
      return (0, vw.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          dw.onChange(!dw.on)
        },
        children: (0, vw.jsx)(Kw.h, {
          ...Ow,
          opensProfileCard: !1,
          children: (0, vw.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: ww => {
              ww.stopPropagation()
            },
            children: [xw, (0, vw.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, vw.jsx)(ow.e, {
                checked: dw.on,
                disabled: !1,
                ariaLabel: Ww("worldSocial:letJoin", {
                  playerName: Ow.playerSocialPreview.name
                }),
                onChange: ww => {
                  dw.onChange(ww.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42946: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => nw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(2337),
      Ww = xw(106),
      Sw = xw(14),
      Cw = xw(2073),
      Hw = xw(6129),
      bw = xw(7336),
      mw = xw(39744),
      Dw = xw(2053),
      Yw = xw(1943),
      tw = xw(1649),
      Mw = xw(1446);

    function nw(ww) {
      let {
        worldCode: dw,
        message: xw,
        discordInvite: Kw,
        pending: nw
      } = ww;
      const {
        t: Vw
      } = (0, vw.I)(), {
        isTouchScreen: Iw
      } = (0, Sw.o)(["isTouchScreen"]), [Nw] = (0, sw.useState)(Iw), Pw = Ww.featureFlags.canUseInviteLinks || (0, Hw.b)(), yw = (0, mw.l)(Pw && null === xw), [Ew, fw] = (0, Hw.k)(), Jw = (0, sw.useRef)(null);
      if (null !== xw) return (0, Mw.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Mw.jsx)(Yw.b, {
          name: "lock"
        }), (0, Mw.jsx)("span", {
          children: xw
        })]
      });
      const pw = Pw ? yw : dw,
        Tw = Nw && Pw && (0, Hw.f)(),
        Uw = ww => {
          null !== pw && (0, Hw.j)(pw, {
            useShareSheet: ww,
            shareText: Vw("socialBar:worldLinkShareText"),
            onOutcome: ww => {
              if ((0, Cw.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ww || Pw ? ww : "code"
                }), "copied" === ww) fw();
              else if ("failed" === ww) {
                var dw;
                null === (dw = Jw.current) || void 0 === dw || dw.focus(), Ow.f.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Mw.jsxs)("div", {
        className: ow()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: Tw
        }),
        children: [!Pw && (0, Mw.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Vw("worldSocial:worldCode")
        }), (0, Mw.jsx)(tw.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Jw,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== pw && void 0 !== pw ? pw : "",
          "aria-label": Vw(Pw ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ww => {
            ww.currentTarget.select()
          }
        }), (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialCopy",
          disabled: nw || null === pw,
          onClick: () => {
            Uw(!1)
          },
          children: [(0, Mw.jsx)(Yw.b, {
            name: Ew ? "check" : "copy"
          }), " ", Vw(Ew ? "general:copied" : "general:copy")]
        }), Kw && (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialCopy",
          disabled: nw,
          onClick: bw.openDiscordInvite,
          children: [(0, Mw.jsx)(Yw.b, {
            name: "user-plus"
          }), " ", Vw("general:invite")]
        }), Tw && (0, Mw.jsxs)(Dw.f, {
          className: "WorldSocialShare",
          disabled: nw || null === pw,
          onClick: () => {
            Uw(!0)
          },
          children: [(0, Mw.jsx)(Yw.b, {
            name: "up-from-bracket"
          }), " ", Vw("worldSocial:share")]
        })]
      })
    }
  },
  42952: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw,
      d: () => bw,
      e: () => Hw
    });
    var sw = xw(448),
      Kw = xw(1567),
      ow = xw(2314),
      vw = xw(4008),
      Ow = xw(3440),
      Ww = xw(2053),
      Sw = xw(42955),
      Cw = xw(1446);

    function Hw(ww, dw) {
      var xw;
      return {
        isError: !1,
        name: ww,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== dw && void 0 !== dw ? dw : {},
        nameColour: null !== (xw = null === dw || void 0 === dw ? void 0 : dw.nameColour) && void 0 !== xw ? xw : sw.b,
        location: {
          status: "offline"
        }
      }
    }

    function bw(ww) {
      let {
        player: dw,
        isFriend: xw = !1,
        status: sw,
        showLocation: Ww = void 0 === sw,
        rb: Hw,
        onSendFriendRequest: bw,
        actions: mw,
        zIndex: Dw
      } = ww;
      const {
        t: Yw
      } = (0, Kw.I)();
      let tw = sw;
      null !== Hw && void 0 !== Hw && Hw.on && (tw = (0, Cw.jsxs)(Cw.Fragment, {
        children: [null !== sw && void 0 !== sw ? sw : (0, Cw.jsx)(Ow.c, {
          socialPreview: dw
        }), (0, Cw.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Yw("worldSocial:canJoin")]
        })]
      }));
      const Mw = {
        playerSocialPreview: dw,
        isFriend: xw,
        hideFriendBadge: !0,
        onFriendRemoved: xw ? ww => {
          ow.c.removeFriendFromState(ww)
        } : void 0,
        status: tw,
        showLocation: Ww,
        onSendFriendRequest: bw,
        zIndex: Dw
      };
      return Hw ? (0, Cw.jsx)(Sw.d, {
        ...Mw,
        rb: Hw,
        children: mw
      }) : (0, Cw.jsx)(vw.h, {
        ...Mw,
        opensProfileCard: !1,
        children: mw || void 0
      })
    }

    function mw(ww) {
      let {
        row: dw,
        rb: xw,
        canInvite: sw,
        pending: ow,
        invited: vw,
        onInvite: Ow,
        zIndex: Sw
      } = ww;
      const {
        t: Hw
      } = (0, Kw.I)(), mw = "online" === dw.place ? Ww.f : Ww.h;
      return (0, Cw.jsx)(bw, {
        player: dw.friend,
        isFriend: !0,
        status: "here" === dw.place ? Hw("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        rb: xw,
        zIndex: Sw,
        actions: sw && (0, Cw.jsx)(mw, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ow || vw,
          onClick: Ow,
          ariaLabel: `${Hw("worldSocial:invite")} ${dw.friend.name}`,
          children: Hw(vw ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42940: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Ww,
      j: () => mw
    });
    var sw = xw(66),
      Kw = xw(3292),
      ow = xw(2849),
      vw = xw(1481),
      Ow = xw(2337);

    function Ww(ww) {
      const dw = {
        lobbyName: ww,
        answer: null,
        response: Kw.c.getSocialSettings(ww)
      };
      return dw.response.then((ww => {
        dw.answer = ww
      })), dw
    }
    const Sw = new Map;

    function Cw(ww) {
      Sw.set(ww.lobbyName, ww)
    }
    const Hw = new Map;

    function bw() {
      var ww, dw;
      return null !== (ww = null === (dw = vw.userContextManager.peekCurrentUserContextOwner()) || void 0 === dw ? void 0 : dw.whamm) && void 0 !== ww ? ww : null
    }

    function mw(ww) {
      const [dw] = (0, sw.useState)((() => function(ww) {
        var dw;
        const xw = null !== (dw = Sw.get(ww)) && void 0 !== dw ? dw : null;
        return null !== xw && void 0 !== xw && xw.answer && "error" in xw.answer ? null : xw
      }(ww))), [xw] = (0, sw.useState)((() => function(ww, dw) {
        if (null !== dw && void 0 !== dw && dw.answer && "settings" in dw.answer) return {
          settings: dw.answer.settings,
          cached: !1
        };
        const xw = function(ww) {
          var dw;
          if (!ww) return null;
          const xw = "owner" === ww.you.role || "coOwner" === ww.you.role;
          return {
            visibility: ww.visibility,
            canManage: xw,
            whitelist: xw ? [...null !== (dw = ww.whitelist) && void 0 !== dw ? dw : []] : []
          }
        }(ow.c.get("lobbyManage"));
        if (xw) return {
          settings: xw,
          cached: !1
        };
        const sw = Hw.get(ww),
          Kw = bw(),
          vw = sw && null !== Kw && sw.account === Kw && !sw.settings.canManage ? sw.settings : null;
        return {
          settings: vw,
          cached: null !== vw
        }
      }(ww, dw))), [vw, Ww] = (0, sw.useState)(xw.settings), [Cw, mw] = (0, sw.useState)(null === xw.settings || xw.cached), [Dw, Yw] = (0, sw.useState)(!0), tw = (0, sw.useRef)(vw);
      tw.current = vw;
      const Mw = (0, sw.useRef)(xw.cached),
        nw = (0, sw.useRef)(0),
        Vw = (0, sw.useRef)(0),
        Iw = (0, sw.useRef)(!1),
        Nw = (0, sw.useRef)(!0),
        Pw = (0, sw.useCallback)(((dw, xw) => {
          Mw.current = !1, null !== xw && xw === bw() && Hw.set(ww, {
            account: xw,
            settings: dw
          })
        }), [ww]),
        yw = (0, sw.useCallback)((async dw => {
          const xw = ++nw.current,
            sw = bw(),
            ow = await (null !== dw && void 0 !== dw ? dw : Kw.c.getSocialSettings(ww));
          Nw.current && xw === nw.current && (Yw(!1), mw(!1), "error" in ow ? Mw.current && (Mw.current = !1, Hw.delete(ww), tw.current = null, Ww(null)) : (Pw(ow.settings, sw), Ww(ow.settings)))
        }), [ww, Pw]),
        Ew = (0, sw.useCallback)((() => {
          Yw(!0), yw()
        }), [yw]),
        fw = (0, sw.useCallback)((() => {
          Vw.current > 0 ? Iw.current = !0 : yw()
        }), [yw]);
      (0, sw.useEffect)((() => (Nw.current = !0, Sw.delete(ww), Yw(!0), yw(null === dw || void 0 === dw ? void 0 : dw.response), () => {
        Nw.current = !1
      })), [yw, ww, dw]);
      const Jw = ww => {
        nw.current++, Mw.current = !1, Yw(!1), mw(!1), tw.current = ww, Ww(ww)
      };
      return {
        settings: vw,
        unconfirmed: Cw,
        loading: Dw,
        retry: Ew,
        refresh: fw,
        change: async function(dw, xw) {
          let {
            quiet: sw = !1,
            onAnswer: ow
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const vw = tw.current;
          if (null === vw) return !1;
          const Ww = bw();
          Jw(xw(vw)), Vw.current > 0 && (Iw.current = !0), Vw.current++;
          const Sw = await Kw.c.setSocialSettings(ww, dw);
          Vw.current--;
          const Cw = !("error" in Sw);
          if (!Nw.current) return Cw;
          if (null === ow || void 0 === ow || ow(Sw), sw);
          else if ("error" in Sw) Ow.f.showMessage({
            translationKey: Sw.error
          });
          else
            for (const ww of Sw.notFound) Ow.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ww
              }
            });
          if (Vw.current > 0) return Cw;
          const Hw = Iw.current;
          return Iw.current = !1, !Hw && "settings" in Sw ? (Pw(Sw.settings, Ww), Jw(Sw.settings)) : (Hw || Jw(vw), yw()), Cw
        }
      }
    }
  },
  42942: (ww, dw, xw) => {
    function sw(ww, dw) {
      const xw = dw.toLowerCase();
      for (const sw of ww)
        if (sw.toLowerCase() === xw) return !0;
      return !1
    }

    function Kw(ww, dw, xw) {
      const Kw = [],
        ow = [],
        vw = [];
      for (const Ow of ww) !Ow.isError && Ow.name && ("inGame" === Ow.location.status && Ow.location.inLobbyName === dw || sw(xw, Ow.name) ? ow.push({
        friend: Ow,
        place: "here"
      }) : "offline" === Ow.location.status ? vw.push({
        friend: Ow,
        place: "offline"
      }) : Kw.push({
        friend: Ow,
        place: "online"
      }));
      return [...Kw, ...ow, ...vw]
    }

    function ow(ww, dw, xw) {
      const Kw = [],
        ow = ww.flatMap((ww => "here" === ww.place ? [ww.friend.name] : []));
      for (const vw of [...ow, ...dw]) sw(Kw, vw) || sw(xw, vw) || Kw.push(vw);
      return Kw
    }

    function vw(ww, dw) {
      return null === ww || void 0 === ww || !ww.canManage || sw(ww.whitelist, dw) ? "none" : "whitelist" === ww.visibility ? "required" : "quiet"
    }

    function Ow(ww) {
      if (null === ww) return !0;
      const {
        visibility: dw
      } = ww;
      return "public" === dw || "unlisted" === dw || "whitelist" === dw && ww.canManage
    }

    function Ww(ww, dw, xw) {
      if (xw) {
        const xw = dw.filter((dw => !sw(ww.whitelist, dw)));
        return {
          ...ww,
          whitelist: [...ww.whitelist, ...xw]
        }
      }
      return {
        ...ww,
        whitelist: ww.whitelist.filter((ww => !sw(dw, ww)))
      }
    }

    function Sw(ww, dw) {
      const xw = [];
      for (let sw = 0; sw < ww.length; sw += dw) xw.push(ww.slice(sw, sw + dw));
      return xw
    }
    xw.d(dw, {
      b: () => Ow,
      f: () => ow,
      i: () => Kw,
      l: () => sw,
      n: () => Sw,
      p: () => vw,
      r: () => Ww
    })
  },
  42883: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => Ww
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(2038);
    const vw = "crouchKeyHint";

    function Ow(ww) {
      Kw.m.Mb(vw, ww)
    }

    function Ww() {
      const [ww, dw] = (0, sw.useState)(!1), xw = (0, sw.useRef)(null);
      return (0, ow.h)("crouchKeyHint", (ww => {
        null !== xw.current && clearTimeout(xw.current), dw(ww > 0), xw.current = ww > 0 ? setTimeout((() => {
          dw(!1)
        }), ww) : null
      })), (0, sw.useEffect)((() => () => {
        null !== xw.current && clearTimeout(xw.current)
      }), []), ww
    }
  },
  43179: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      h: () => vw,
      k: () => bw,
      m: () => Cw,
      n: () => Sw,
      o: () => Ww
    });
    var sw = xw(66),
      Kw = xw(986);
    const ow = {
      frame: ww => {
        const dw = requestAnimationFrame((() => {
          ww()
        }));
        return () => {
          cancelAnimationFrame(dw)
        }
      },
      afterFrame: ww => {
        const dw = setTimeout(ww, 0);
        return () => {
          clearTimeout(dw)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw.e,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ww, this.page = dw, this.onHiddenMount = xw, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ww(), () => {}) : (dw ? this.waiting.unshift(ww) : this.waiting.push(ww), this.schedule(), () => {
          const dw = this.waiting.indexOf(ww);
          dw >= 0 && (this.waiting.splice(dw, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ww) {
        this.finishing = !0, this.allMounted.length = 0;
        const dw = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ww() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(dw))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? dw() : this.page.afterFrame(dw)
      }
      whenAllMounted(ww) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ww(), () => {}) : (this.allMounted.push(ww), () => {
          const dw = this.allMounted.indexOf(ww);
          dw >= 0 && this.allMounted.splice(dw, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const dw = performance.now();
        for (; this.waiting.length > 0 && ww() && (this.mountNext(), !(performance.now() - dw >= 30)););
      }
      mountWhile(ww) {
        for (; this.waiting.length > 0 && ww();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ww => {
          this.cancelIdle = null, this.mountForTask((() => ww.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ww = this.waiting.shift(),
          dw = !this.shown,
          xw = performance.now();
        try {
          ww()
        } finally {
          dw && this.onHiddenMount(performance.now() - xw), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ww of this.allMounted.splice(0)) ww()
        }
      }
      stop() {
        var ww, dw, xw;
        null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null, null === (dw = this.cancelFrame) || void 0 === dw || dw.call(this), this.cancelFrame = null, null === (xw = this.cancelAfterFrame) || void 0 === xw || xw.call(this), this.cancelAfterFrame = null
      }
    }
    let Ow = null;

    function Ww(ww) {
      return Ow = ww, () => {
        Ow === ww && (Ow = null)
      }
    }

    function Sw() {
      var ww;
      null === (ww = Ow) || void 0 === ww || ww.hurry()
    }

    function Cw(ww) {
      null !== Ow ? Ow.finish(ww) : ww()
    }
    const Hw = (0, sw.createContext)(null);

    function bw(ww) {
      let {
        children: dw,
        first: xw = !1
      } = ww;
      const Kw = (0, sw.useContext)(Hw),
        [ow, vw] = (0, sw.useState)(null === Kw);
      return (0, sw.useEffect)((() => {
        if (!ow && null !== Kw) return Kw.request((() => {
          vw(!0)
        }), xw)
      }), [xw, ow, Kw]), ow ? (0, sw.createElement)(sw.Fragment, null, dw) : null
    }
  },
  43196: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(4993);

    function ow() {
      const ww = (0, Kw.l)("lobbyLeaderboardInfo");
      return (0, sw.useMemo)((() => function(ww) {
        if (null === ww) return null;
        const dw = Object.entries(ww),
          xw = dw.filter((ww => {
            let [, dw] = ww;
            return void 0 !== dw
          }));
        if (xw.length === dw.length) return ww;
        const sw = Object.fromEntries(xw),
          Kw = Object.keys(ww).filter((ww => !Object.hasOwn(sw, ww)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Kw.join(", ")}`), sw
      }(ww)), [ww])
    }
  },
  42891: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(122),
      Kw = xw(14),
      ow = xw(2877),
      vw = xw(1838),
      Ow = xw(2125);

    function Ww() {
      const ww = (0, Ow.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: dw,
          review: xw
        } = (0, ow.k)("connectedGame");
      return () => {
        xw ? (0, Ow.navigateToHomePage)() : (0, vw.nb)((() => {
          (0, Kw.k)("inGameReplay"), ww((0, sw.c)(dw))
        }), "video_start")
      }
    }
  },
  42921: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    const sw = [{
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

    function Kw(ww, dw, xw) {
      const Kw = Math.abs(ww - dw),
        ow = Date.now() - xw;
      for (const vw of sw)
        if (ww < vw.maxDist) return Kw >= vw.hardUpdateDist || ow > vw.timeBetweenSoftChecks && Kw >= vw.softUpdateDist;
      return !1
    }
  },
  43162: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => bw
    });
    var sw = xw(476),
      Kw = xw(30),
      ow = xw(10795);
    const vw = "replayFileKeptForReload",
      Ow = "replayFileKeptForReloadAt",
      Ww = "replayFileKeptForReloadTab",
      Sw = 3e5,
      Cw = 5e3;
    async function Hw(ww, dw) {
      const xw = Date.now(),
        ow = {
          at: xw,
          bytes: ww,
          source: dw
        },
        Sw = await Promise.race([(async () => await Kw.h.setItem(Ow, xw) && Kw.h.setItem(vw, ow))(), (0, sw.O)(Cw).then((() => !1))]);
      Sw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Hw = {
        at: xw,
        Vb: Sw
      };
      Kw.n.setItem(Ww, Hw)
    }
    async function bw() {
      var ww;
      const dw = Kw.n.getItem(Ww);
      null !== dw && Kw.n.removeItem(Ww);
      const xw = Date.now(),
        sw = await Kw.h.getItem(Ow),
        Cw = null !== dw && xw - dw.at <= Sw,
        Hw = null !== dw && sw === dw.at;
      let bw = null;
      if (null !== sw && (Hw || ("number" !== typeof sw || xw - sw > Sw)) && (bw = Cw && Hw && dw.Vb ? await Kw.h.getItem(vw) : null, await Promise.all([Kw.h.removeItem(Ow), Kw.h.removeItem(vw)])), !Cw) return null;
      if ((null === (ww = bw) || void 0 === ww ? void 0 : ww.at) !== dw.at) throw new Error(ow.c.replayNotKept.text);
      return {
        bytes: bw.bytes,
        source: bw.source
      }
    }
  },
  43159: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      g: () => ow,
      j: () => Kw
    });
    const sw = [9];

    function Kw(ww) {
      return sw.includes(ww)
    }

    function ow(ww) {
      return null !== ww && ww >= 3 && ww < sw[0]
    }
  },
  43146: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      d: () => ow,
      f: () => Kw
    });
    const sw = [.25, .5, 1, 2, 4, 8, 16];

    function Kw(ww, dw) {
      const xw = sw;
      let Kw = xw.indexOf(ww);
      return -1 === Kw && (Kw = xw.findIndex((dw => dw >= ww)), -1 === Kw && (Kw = xw.length - 1)), "up" === dw ? xw[Math.min(Kw + 1, xw.length - 1)] : xw[Math.max(Kw - 1, 0)]
    }

    function ow(ww) {
      return ww <= sw[0]
    }

    function vw(ww) {
      return ww >= sw[sw.length - 1]
    }
  },
  42810: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => mw,
      e: () => Cw,
      g: () => Dw,
      i: () => ow,
      l: () => tw,
      n: () => Ow,
      r: () => bw,
      s: () => Ww,
      w: () => Mw,
      z: () => Sw
    });
    var sw = xw(17),
      Kw = xw(1847);
    const ow = "clientGameKillfeedChanged";
    let vw = null;

    function Ow() {
      return (0, Kw.f)() ? null : vw
    }

    function Ww() {
      sw.m.Mb(ow)
    }

    function Sw(ww) {
      return vw = ww, Ww(), () => {
        vw === ww && (vw = null, Ww())
      }
    }
    const Cw = "clientGameBesideCornerChanged";
    let Hw = !1;

    function bw() {
      return !(0, Kw.f)() && Hw
    }

    function mw() {
      return Hw = !0, sw.m.Mb(Cw), () => {
        Hw = !1, sw.m.Mb(Cw)
      }
    }
    const Dw = "clientGameHeldItemLabelChanged";
    let Yw = null;

    function tw() {
      return (0, Kw.f)() ? null : Yw
    }

    function Mw(ww) {
      return Yw = ww, sw.m.Mb(Dw), () => {
        Yw === ww && (Yw = null, sw.m.Mb(Dw))
      }
    }
  },
  42757: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => vw,
      j: () => Ww,
      m: () => Sw
    });
    let sw = 0;
    const Kw = new Set;

    function ow() {
      for (const ww of [...Kw]) ww()
    }

    function vw(ww) {
      let dw = !0;
      sw++, 1 === sw && ow();
      const xw = () => {
        dw && (dw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", xw), sw--, 0 === sw && ow())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? xw() : null === ww || void 0 === ww || ww.addEventListener("abort", xw, {
        once: !0
      }), xw
    }

    function Ow(ww, dw) {
      const xw = vw(dw);
      return ww.then(xw, xw), ww
    }

    function Ww() {
      return sw > 0
    }

    function Sw(ww) {
      return Kw.add(ww), () => {
        Kw.delete(ww)
      }
    }
  },
  39608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      soundManager: () => Mw,
      soundVolumes: () => Yw
    });
    var sw = xw(14125),
      Kw = xw(8592),
      ow = xw(14115),
      vw = xw(39610),
      Ow = xw(39625),
      Ww = xw(17),
      Sw = xw(14),
      Cw = xw(39612),
      Hw = xw(14128),
      bw = xw(14136),
      mw = xw(14120),
      Dw = xw(39620);
    const Yw = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tw {
      constructor(ww, dw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Ow.f, this._volumeMultiplier.setMultiplierType("globalVolume", dw), this._howl = (0, vw.countDecodesAs)(new Kw.Howl({
          src: [...(0, sw.q)(ww).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ww = this._howl.play(ow.c);
        (0, ow.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ww);
        const dw = {
          stop: () => {
            var xw;
            return null === (xw = this.liveHowl()) || void 0 === xw || xw.stop(ww), dw
          },
          fade: (xw, sw, Kw) => {
            var ow;
            return null === (ow = this.liveHowl()) || void 0 === ow || ow.fade(xw, sw, Kw, ww), dw
          },
          rate: xw => {
            var sw;
            return null === (sw = this.liveHowl()) || void 0 === sw || sw.rate(xw, ww), dw
          },
          setRelativeVolume: xw => {
            if (xw > 1) throw new Error("Volume should be <= 1");
            const sw = Sw.c.get("soundOnFromAd") ? xw : 0,
              Kw = this.liveHowl();
            return Kw && (0, ow.d)(Kw, Math.min(1, sw * this._volumeMultiplier.getTotalMultipliedVal()), ww), dw
          }
        };
        return dw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ow.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ww.m.subscribe("appManagerUpdated|soundVolume", (ww => {
          for (const dw of Object.values(this.stereoSounds)) dw.setGlobalVolume(ww)
        }))
      }
      play(ww, dw) {
        const xw = this.loadSound(this.stereoSounds, ww).play();
        return xw.setRelativeVolume(dw), xw
      }
      preload(ww) {
        const dw = (0, sw.n)(ww) ? [ww] : (0, sw.r)(ww);
        if (0 === dw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const xw of dw) this.loadSound(this.stereoSounds, xw)
      }
      preloadAtIdle(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw.f;
        const xw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Kw of xw) this.idlePreloads.add(Kw);
        const sw = this.idlePreloadGeneration;
        (0, Hw.d)(xw, {
          ...dw,
          Sw: () => sw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (dw) {
              return Promise.reject(dw)
            }
          }
        })
      }
      loadSound(ww, dw) {
        const xw = ww[dw];
        if (xw) return xw;
        const Kw = this.makeSound(ww, dw);
        for (const vw of null !== (ow = (0, sw.o)(dw)) && void 0 !== ow ? ow : []) {
          var ow;
          ww[vw] || this.makeSound(ww, vw)
        }
        return Kw
      }
      makeSound(ww, dw) {
        (0, mw.g)(dw);
        const xw = new tw(dw, Sw.c.get("soundVolume"));
        return ww[dw] = xw, xw
      }
      freeSoundsAfterGame() {
        (0, Dw.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ww, dw] of Object.entries(this.stereoSounds)) !Cw.e.has((0, sw.k)(ww)) && dw.loaded() && (dw.unloadOnceIdle(), delete this.stereoSounds[ww])
      }
    }
  },
  42181: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Pw,
      d: () => pw,
      h: () => Tw,
      i: () => Uw
    });
    var sw = xw(42186),
      Kw = xw(11336),
      ow = xw(11437),
      vw = xw(42193),
      Ow = xw(42202),
      Ww = xw(42210),
      Sw = xw(11792),
      Cw = xw(11930),
      Hw = xw(42216),
      bw = xw(12160),
      mw = xw(11189),
      Dw = xw(12443),
      Yw = xw(42220),
      tw = xw(42225),
      Mw = xw(12469),
      nw = xw(42233),
      Vw = xw(42235),
      Iw = xw(161);
    const Nw = {
        redTeam: ow.f,
        blueTeam: tw.e,
        greenTeam: Vw.d,
        yellowTeam: Mw.e,
        cyanTeam: Ww.f,
        whiteTeam: mw.faPlus,
        pinkTeam: Cw.e,
        grayTeam: Hw.g,
        blackTeam: Yw.d,
        orangeTeam: nw.h,
        lilacTeam: vw.i,
        purpleTeam: bw.d,
        magentaTeam: Ow.f,
        brownTeam: sw.g,
        limeTeam: Kw.faBolt,
        lightGrayTeam: Sw.e,
        lightBlueTeam: Dw.f
      },
      Pw = Object.fromEntries(Object.values(Nw).map((ww => [yw(ww), ww])));

    function yw(ww) {
      return `team-${ww.iconName}`
    }
    const Ew = new Map;
    for (const [iw, aw] of Object.entries(Nw)) {
      const ww = yw(aw),
        dw = Iw.w[iw];
      dw && Ew.set(dw.toLowerCase(), {
        icon: ww,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let fw = !1;
    const Jw = new Set;

    function pw(ww) {
      if (ww !== fw) {
        fw = ww;
        for (const ww of Jw) ww()
      }
    }

    function Tw(ww) {
      var dw;
      return "string" === typeof ww && fw && null !== (dw = Ew.get(ww.toLowerCase())) && void 0 !== dw ? dw : null
    }

    function Uw(ww) {
      return Jw.add(ww), () => {
        Jw.delete(ww)
      }
    }
  },
  42985: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      f: () => ow
    });
    var sw = xw(42305);
    let Kw = null;

    function ow(ww) {
      Kw = ww
    }

    function vw() {
      const ww = Kw;
      if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.IG)) return null;
      if ((0, sw.k)(ww)) return !1;
      try {
        return ww.IG()
      } catch (dw) {
        return (0, sw.n)(ww, dw), !1
      }
    }
  },
  42121: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Pw,
      E: () => Ew,
      d: () => aw,
      f: () => Vw,
      h: () => iw,
      i: () => fw,
      j: () => Nw,
      l: () => yw,
      n: () => Iw,
      q: () => Aw,
      t: () => Jw,
      x: () => pw
    });
    var sw = xw(7783);
    const Kw = 30,
      ow = 4,
      vw = 10,
      Ow = 5,
      Ww = 3;
    let Sw = 0,
      Cw = [],
      Hw = !1,
      bw = !1,
      mw = null,
      Dw = !1,
      Yw = Number.NEGATIVE_INFINITY,
      tw = [],
      Mw = [],
      nw = [];

    function Vw() {
      0 === Sw && (Hw = !1, bw = !1, mw = null, Dw = !1), Sw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, Sw--)
      }
    }

    function Iw() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw,
        xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Sw + Cw.length === 0 && (Hw = !1);
      const sw = {
        fps: dw,
        costAware: null !== (ww = xw.costAware) && void 0 !== ww && ww
      };
      return sw.costAware && !Cw.some(Tw) && (Mw = []), Cw.push(sw), () => {
        const ww = Cw.indexOf(sw);
        ww >= 0 && Cw.splice(ww, 1)
      }
    }

    function Nw(ww) {
      ww && !bw && (bw = !0, mw = performance.now())
    }

    function Pw() {
      return mw
    }

    function yw(ww) {
      Dw = ww
    }

    function Ew() {
      return Dw
    }

    function fw(ww) {
      Hw = ww
    }

    function Jw() {
      return Sw > 0
    }

    function pw(ww) {
      if ((0, sw.d)(ww), Sw + Cw.length > 0) {
        const dw = Uw() ? Mw.length < Ww ? 0 : Math.min(...Mw) : 0;
        if (Hw || ww - Yw < function(ww, dw) {
            return Math.max(1e3 / ww, vw * dw)
          }(Math.min(Sw > 0 ? Kw : 1 / 0, ...Cw.map((ww => ww.fps))), dw) - ow) return !1
      }
      return Yw = ww, !0
    }

    function Tw(ww) {
      return ww.costAware
    }

    function Uw() {
      return 0 === Sw && Cw.length > 0 && Cw.every(Tw)
    }

    function iw() {
      const ww = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return nw.push(ww), () => (nw = nw.filter((dw => dw !== ww)), ww)
    }

    function aw(ww) {
      return tw.push(ww), () => {
        tw = tw.filter((dw => dw !== ww))
      }
    }

    function Aw(ww) {
      Uw() && (Mw.push(ww), Mw.length > Ow && Mw.shift());
      for (const sw of nw) sw.draws++, sw.costMs += ww, sw.maxMs = Math.max(sw.maxMs, ww);
      if (0 === tw.length) return;
      const dw = tw;
      tw = [];
      for (const sw of dw) try {
        sw()
      } catch (xw) {
        console.warn("[bloxd-previews] an after-draw callback threw", xw)
      }
    }
  },
  43141: (ww, dw, xw) => {
    function sw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Kw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !sw(ww)
    }

    function ow(ww) {
      return ww.includes(" Strongbed")
    }

    function vw(ww) {
      return sw(ww) || Kw(ww) || ow(ww)
    }
    xw.d(dw, {
      c: () => vw,
      d: () => sw,
      h: () => ow,
      i: () => Kw
    })
  },
  43135: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(43141),
      Kw = xw(10389);
    let ow = null;

    function vw() {
      if (null !== ow) return ow;
      const ww = [],
        dw = [],
        xw = [],
        vw = [];
      for (const ow of Object.keys(Kw.q))(0, sw.d)(ow) ? ww.push(ow) : (0, sw.i)(ow) && dw.push(ow), (0, sw.h)(ow) && xw.push(ow), (ow.includes(" Bed Head") || ow.includes(" Strongbed Head")) && vw.push(ow);
      return ow = {
        leafBeds: ww,
        woolBeds: dw,
        strongBeds: xw,
        beds: [...ww, ...dw, ...xw],
        bedHeads: vw
      }, ow
    }
    const Ow = {
      get leafBeds() {
        return vw().leafBeds
      },
      get woolBeds() {
        return vw().woolBeds
      },
      get strongBeds() {
        return vw().strongBeds
      },
      get beds() {
        return vw().beds
      },
      get bedHeads() {
        return vw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14802: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22908: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24813: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24817: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24826: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24828: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24831: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);