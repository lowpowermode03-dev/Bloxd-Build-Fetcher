export const id = 111;
export const ids = [111, 279];
export const modules = {
  42720: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Kt,
      g: () => Pt,
      j: () => jt,
      k: () => Xt,
      l: () => ht,
      p: () => Ot
    });
    var kt = Bt(69),
      St = Bt(91),
      Nt = Bt(3932),
      gt = Bt(4011),
      Lt = Bt(13215),
      Yt = Bt(2571),
      Dt = Bt(5108),
      dt = Bt(1652),
      xt = Bt(13),
      nt = Bt(471),
      Ut = Bt(1326),
      Mt = Bt(1895),
      it = Bt(13220),
      Wt = (Bt(42391), Bt(1338));
    const ft = Object.entries(Nt.c),
      Kt = 3e4;

    function Zt(tt) {
      return (0, Dt.e)("profileEffect_candyCanes2026" === tt && (0, gt.i)() ? `${tt} from pictures` : tt)
    }

    function Xt(tt) {
      return {
        index: tt,
        look: Zt(ft[tt][0]),
        asTile: !1
      }
    }

    function Qt() {
      return null === Yt.gameBridge.untilState("players") ? Yt.gameBridge.latest("players") : null
    }

    function wt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qt();
      if ("all" === tt || Yt.gameBridge.latest("connectedGame").replay) return ft.map((tt => {
        let [rt] = tt;
        return rt
      }));
      if (null === rt) return [];
      const Bt = new Set;
      for (const Nt of rt.ids) {
        var kt, St;
        Bt.add(null === (kt = rt.byId[Nt]) || void 0 === kt || null === (St = kt.cosmetics) || void 0 === St ? void 0 : St.profileEffect)
      }
      return ft.flatMap((tt => {
        let [rt] = tt;
        return Bt.has(rt) ? [rt] : []
      }))
    }

    function ht(tt) {
      var rt;
      const Bt = Qt(),
        kt = wt(tt, Bt).filter((tt => !(0, Dt.k)(Zt(tt)))),
        St = null === Bt ? void 0 : function(tt) {
          var rt, Bt, kt;
          return null === tt.localId ? void 0 : null !== (rt = null === (Bt = tt.byId[tt.localId]) || void 0 === Bt || null === (kt = Bt.cosmetics) || void 0 === kt ? void 0 : kt.profileEffect) && void 0 !== rt ? rt : void 0
        }(Bt),
        Nt = null !== (rt = kt.find((tt => tt === St))) && void 0 !== rt ? rt : kt[0];
      return void 0 === Nt ? void 0 : ft.findIndex((tt => {
        let [rt] = tt;
        return rt === Nt
      }))
    }

    function Ot() {
      for (const [tt, [rt]] of ft.entries()) {
        const Bt = (0, Dt.e)(rt),
          kt = (0, Dt.k)(Bt) || (0, Dt.k)((0, Dt.i)(rt)),
          St = Xt(tt);
        if (St.look === Bt ? !kt : !(0, Dt.k)(St.look)) return St;
        if (!kt) return {
          index: tt,
          look: Bt,
          asTile: !0
        }
      }
    }

    function jt() {
      const [tt, rt] = (0, kt.useState)(null), Bt = (0, kt.useRef)((() => {})), St = (0, Lt.o)("chat effect", (tt => {
        const kt = "all" === (0, dt.m)("chatWarm") ? "all" : "present",
          St = (0, Lt.k)(Object.values(gt.b), Kt, {
            lowPriority: !0
          });
        let Nt = "drew",
          Yt = null,
          Mt = !1,
          Wt = !1,
          Zt = !1,
          Qt = !1,
          jt = !1;
        const Pt = () => {
            var tt;
            if (Qt) return;
            Qt = !0;
            const rt = jt ? Nt : 0 === wt(kt).length ? "found no effect worn" : "drew in the join's waits";
            (0, it.C)("chat effect", rt, performance.now() - (null !== (tt = Yt) && void 0 !== tt ? tt : performance.now()))
          },
          ct = () => {
            Zt = !1, Pt()
          },
          bt = () => {
            const tt = ht(kt);
            if (void 0 !== tt) return {
              line: Xt(tt),
              why: "worn"
            };
            const rt = function() {
              const tt = (0, Ut.D)(xt.e.get("menuStack"));
              return tt === nt.j.CUSTOMISATION || tt === nt.j.COSMETIC_SHOP || tt === nt.j.SEASON_PASS
            }() ? Ot() : void 0;
            return void 0 === rt ? void 0 : {
              line: rt,
              why: "menu"
            }
          },
          mt = () => {
            void 0 !== bt() ? (Zt = !0, tt.whenIdle((Bt => {
              const kt = bt();
              if (void 0 === kt) return Bt(), void ct();
              const {
                line: St,
                why: Nt
              } = kt;
              "menu" === Nt && Pt();
              const gt = ft[St.index][0],
                Lt = performance.now();
              rt(St);
              const Yt = (0, Dt.m)(St.look);
              tt.afterFrames((() => {
                rt(null), Yt(), Bt(), jt = !0, Qt && (0, it.e)(gt, performance.now() - Lt, Nt), mt()
              }))
            }))) : ct()
          };
        Bt.current = () => {
          !Wt || Zt || tt.over() || tt.paused() || mt()
        }, tt.whenShown((() => {
          Zt = !1, Wt = !1, rt(null), Yt ??= performance.now(), St.then((rt => {
            tt.over() || tt.paused() || Wt || (Mt || (Mt = !0, Nt = "decoded" === rt ? "drew" : "drew, its pictures timed out", (0, it.g)(kt, wt("present"))), Wt = !0, Bt.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, kt.useEffect)((() => Yt.gameBridge.subscribe("players", (() => {
        Bt.current()
      }))), []), (0, Mt.e)("appManagerUpdated|menuStack", (() => {
        Bt.current()
      })), St && null !== tt ? (0, Wt.jsx)(Pt, {
        ...tt
      }) : null
    }

    function Pt(tt) {
      let {
        index: rt,
        asTile: Bt
      } = tt;
      const kt = ft[rt];
      if (void 0 === kt) return null;
      const [, Nt] = kt;
      return (0, St.createPortal)((0, Wt.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Wt.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Wt.jsx)(Nt, {
            className: Bt ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, Wt.jsx)("div", {
            className: "TextFromServer",
            children: (0, Wt.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  42344: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => bt,
      e: () => jt,
      i: () => Pt,
      m: () => ht,
      o: () => Ot
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(5153),
      Lt = Bt(471),
      Yt = Bt(4414),
      Dt = Bt(6585),
      dt = Bt(19),
      xt = Bt(2600),
      nt = Bt(31),
      Ut = Bt(2625),
      Mt = Bt(13),
      it = Bt(2534),
      Wt = Bt(1825),
      ft = Bt(13251),
      Kt = Bt(2556),
      Zt = Bt(1452),
      Xt = Bt(42348),
      Qt = Bt(1338);
    const wt = 7e3;

    function ht() {
      const {
        loadingOverlayVisible: tt,
        menuStack: rt
      } = (0, Mt.j)(["loadingOverlayVisible", "menuStack"]), Bt = (0, Dt.f)();
      return tt || rt.length > 0 || Bt
    }

    function Ot(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt;
      const Nt = (0, kt.useRef)({
        card: tt,
        ms: 0
      });
      (0, kt.useEffect)((() => {
        if (rt || null === tt) return;
        Nt.current.card !== tt && (Nt.current = {
          card: tt,
          ms: 0
        });
        const Bt = Nt.current,
          kt = performance.now(),
          gt = setTimeout((() => {
            St.current()
          }), wt - Bt.ms);
        return () => {
          clearTimeout(gt), Bt.ms += performance.now() - kt
        }
      }), [rt, tt])
    }
    const jt = (0, kt.memo)((function() {
      const {
        isTouchScreen: tt
      } = (0, Mt.j)(["isTouchScreen"]), rt = (0, Wt.x)();
      (0, gt.b)();
      const Bt = (0, Yt.n)("showBasicMovementControls"),
        [St, Dt] = (0, kt.useState)("movement"),
        xt = "movement" === St,
        Ut = rt && !1 !== Bt;
      (0, kt.useEffect)((() => {
        "padActions" !== St || Ut || Dt("done")
      }), [St, Ut]);
      const it = ht();
      Ot("done" === St ? null : St, it, (() => {
        Dt("movement" === St && (0, Wt.j)() ? "padActions" : "done")
      }));
      const ft = nt.i.getItem(Lt.mc) > 2,
        Kt = (!tt || rt) && xt && !1 !== Bt,
        Zt = "padActions" === St && Ut,
        wt = (0, kt.useRef)(null);
      (0, Xt.h)(!ft && !it && Kt, wt), (0, Xt.h)(!ft && !it && Zt);
      const jt = !ft && Kt;
      return (0, kt.useEffect)((() => {
        jt && !it && dt.g.Fx("controlsTutorialShown", "movement")
      }), [jt, it]), ft ? (0, Qt.jsx)(mt, {
        showingMovementControls: !1
      }) : (0, Qt.jsxs)(Qt.Fragment, {
        children: [Kt ? (0, Qt.jsxs)("div", {
          ref: wt,
          className: Nt()("ControlsTutorialDiv", {
            Covered: it
          }),
          children: [(0, Qt.jsx)(Pt, {}), (0, Qt.jsx)(bt, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Qt.jsx)(bt, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Zt && (0, Qt.jsx)(ct, {
          covered: it
        }), (0, Qt.jsx)(mt, {
          showingMovementControls: "done" !== St
        })]
      })
    }));

    function Pt() {
      const tt = (0, Wt.x)();
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), tt && (0, Qt.jsx)(it.c, {
          noaAction: "forward"
        }), !tt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Qt.jsx)(it.c, {
              noaAction: "forward"
            })
          }), (0, Qt.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Qt.jsx)(it.c, {
              noaAction: "left"
            }), (0, Qt.jsx)(it.c, {
              noaAction: "backward"
            }), (0, Qt.jsx)(it.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ct(tt) {
      let {
        covered: rt
      } = tt;
      const {
        t: Bt
      } = (0, Zt.B)(), kt = (0, Yt.n)("useInventory");
      return (0, Qt.jsxs)("div", {
        className: Nt()("ControlsTutorialDiv", {
          Covered: rt
        }),
        children: [(0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kt && (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function bt(tt) {
      let {
        header: rt,
        noaAction: Bt
      } = tt;
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: rt
        }), (0, Qt.jsx)(it.c, {
          noaAction: Bt
        })]
      })
    }

    function mt(tt) {
      let {
        showingMovementControls: rt
      } = tt;
      const {
        isTouchScreen: Bt
      } = (0, Mt.j)(["isTouchScreen"]), St = (0, Wt.x)(), Nt = (0, Kt.c)("OpenShop"), [gt, Lt] = (0, kt.useState)(!1), Dt = `SeenShopControls|${(0,Ut.e)("connectedGame",(tt=>tt.gameNameWithVariation))}`, it = () => (!(0, Wt.j)() || null !== (0, ft.d)("OpenShop")) && !nt.i.getItem(Dt) && xt.c.get("shopInfo") && !rt, Zt = () => (Lt(!0), nt.i.setItem(Dt, !0), (0, Wt.j)() || dt.g.Fx("showShopTouchTutorial"), setTimeout((() => {
        Lt(!1)
      }), 7e3));
      (0, kt.useEffect)((() => {
        let tt;
        const rt = dt.g.subscribe("showShopTutorial", (() => {
          it() && (tt = Zt())
        }));
        return () => {
          clearTimeout(tt), dt.g.unsubscribe(rt)
        }
      }), [rt]);
      const Xt = (0, kt.useRef)();
      return (0, Yt.l)("currencyAmounts", (tt => {
        if (it()) {
          let Bt = !1;
          const kt = xt.c.get("shopInfo");
          for (const St in kt) {
            for (const Nt in kt[St].items) {
              var rt;
              const gt = kt[St].items[Nt];
              if (void 0 !== gt.currency && tt[gt.currency] && gt.cost <= tt[gt.currency].amount && (null === (rt = gt.hidden) || void 0 === rt || !rt)) {
                Bt = !0;
                break
              }
            }
            if (Bt) break
          }
          Bt && (Xt.current = Zt())
        }
      })), (0, kt.useEffect)((() => () => {
        clearTimeout(Xt.current)
      }), [rt]), !gt || St && !Nt ? null : (0, Qt.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Bt && !St ? null : (0, Qt.jsx)(bt, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42332: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Hf
    });
    Bt(42329);
    var kt = Bt(2436),
      St = Bt(1938),
      Nt = Bt(69),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(42338),
      Dt = Bt(1895),
      dt = Bt(2532),
      xt = Bt(1338);

    function nt() {
      const tt = 2e3,
        [rt, Bt] = (0, Nt.useState)(null),
        [kt, St] = (0, Nt.useState)(null),
        gt = (0, Nt.useRef)(null);
      (0, Dt.e)("showBottomMessage", (rt => {
        let {
          message: Bt,
          timeoutLength: kt = tt,
          type: Nt,
          raised: Lt
        } = rt;
        St({
          message: Bt,
          type: Nt,
          raised: Lt
        }), clearTimeout(gt.current), gt.current = setTimeout((() => {
          St(null)
        }), kt)
      })), (0, Dt.e)("hideBottomMessage", (tt => {
        St((rt => (null === rt || void 0 === rt ? void 0 : rt.message) === tt ? null : rt))
      })), (0, Dt.e)("showPermanentBottomMessage", (tt => {
        Bt(tt)
      })), (0, Nt.useEffect)((() => ((0, Yt.b)((() => {
        Bt(null)
      })), () => {
        clearTimeout(gt.current)
      })), []);
      const nt = kt || rt;
      return nt ? (0, xt.jsx)("div", {
        className: Lt()("BottomScreenMessage", nt.type, {
          Raised: nt.raised
        }),
        children: (0, xt.jsx)(dt.c, {
          text: nt.message
        })
      }) : null
    }
    var Ut = Bt(19),
      Mt = Bt(2571),
      it = Bt(1977),
      Wt = Bt(4420);

    function ft() {
      let tt;
      const rt = () => {
          clearTimeout(tt), tt = setTimeout((() => {
            Mt.gameBridge.latest("connectedGame").replay || (Ut.g.Fx("kickedForAfk"), Mt.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, it.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Bt = () => {
          clearTimeout(tt)
        };
      return window.addEventListener("focus", Bt), window.addEventListener("blur", rt), () => {
        window.removeEventListener("blur", rt), window.removeEventListener("focus", Bt), clearTimeout(tt)
      }
    }
    var Kt = Bt(42344),
      Zt = Bt(13),
      Xt = Bt(4414),
      Qt = Bt(31),
      wt = Bt(1452);
    const ht = "SeenSurvivalTouchArm";

    function Ot() {
      return (0, xt.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, xt.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const jt = (0, Nt.memo)((function() {
      const {
        t: tt
      } = (0, wt.B)(), rt = (0, Kt.m)(), [Bt, kt] = (0, Nt.useState)((() => !Qt.i.getItem(ht))), St = (0, Nt.useRef)(0);
      if ((0, Nt.useEffect)((() => {
          if (!Bt || rt) return;
          Qt.i.setItem(ht, !0);
          const tt = performance.now(),
            Nt = setTimeout((() => {
              kt(!1)
            }), 9e3 - St.current);
          return () => {
            clearTimeout(Nt), St.current += performance.now() - tt
          }
        }), [Bt, rt]), !Bt) return null;
      const gt = [
        ["Stick", tt("controls:touchCardMove")],
        ["Swipe", tt("controls:touchCardLook")],
        ["Hold", tt("controls:touchCardBreak")],
        ["Jump", tt("controls:touchCardJump")]
      ];
      return (0, xt.jsx)("div", {
        className: Lt()("TouchControlsCard", {
          Covered: rt
        }),
        children: gt.map((tt => {
          let [rt, Bt] = tt;
          return (0, xt.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, xt.jsxs)("div", {
              className: Lt()("TouchCardPicture", rt),
              children: [(0, xt.jsx)("div", {
                className: "TouchCardMark"
              }), (0, xt.jsx)(Ot, {})]
            }), (0, xt.jsx)("div", {
              children: Bt
            })]
          }, rt)
        }))
      })
    }));
    var Pt = Bt(5153),
      ct = Bt(2320),
      bt = Bt(3912);

    function mt() {
      var tt;
      const rt = null === (tt = document.querySelector(".JoystickZone")) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return rt && rt.width > 0 ? rt : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const yt = (0, Nt.memo)((function() {
        const {
          t: tt
        } = (0, wt.B)(), rt = (0, Kt.m)();
        (0, Pt.b)();
        const [Bt, kt] = (0, Nt.useState)((() => Qt.i.getItem(ht) ? null : "move")), St = (0, Nt.useRef)({
          step: Bt,
          covered: rt
        });
        St.current = {
          step: Bt,
          covered: rt
        };
        const gt = null !== Bt;
        (0, Nt.useEffect)((() => {
          if (gt) return (0, bt.h)()
        }), [gt]), (0, Nt.useEffect)((() => {
          if (!gt) return;
          const tt = new Map,
            rt = new Map,
            Bt = Bt => {
              if (St.current.covered) return;
              const Nt = mt();
              for (const Dt of Array.from(Bt.changedTouches)) {
                const Bt = (gt = Nt, Lt = Dt.clientX, Yt = Dt.clientY, Lt >= gt.left && Lt <= gt.right && Yt >= gt.top && Yt <= gt.bottom);
                rt.set(Dt.identifier, {
                  x: Dt.clientX,
                  onStick: Bt
                }), "break" !== St.current.step || Bt || tt.set(Dt.identifier, setTimeout((() => {
                  kt("done")
                }), 700))
              }
              var gt, Lt, Yt
            },
            Nt = tt => {
              for (const Bt of Array.from(tt.changedTouches)) {
                const tt = rt.get(Bt.identifier);
                void 0 === tt || St.current.covered || ("move" === St.current.step && tt.onStick ? kt("look") : "look" === St.current.step && !tt.onStick && Math.abs(Bt.clientX - tt.x) > 30 && kt("break"))
              }
            },
            Lt = Bt => {
              for (const kt of Array.from(Bt.changedTouches)) clearTimeout(tt.get(kt.identifier)), tt.delete(kt.identifier), rt.delete(kt.identifier)
            };
          return document.addEventListener("touchstart", Bt, {
            passive: !0
          }), document.addEventListener("touchmove", Nt, {
            passive: !0
          }), document.addEventListener("touchend", Lt, {
            passive: !0
          }), document.addEventListener("touchcancel", Lt, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Bt), document.removeEventListener("touchmove", Nt), document.removeEventListener("touchend", Lt), document.removeEventListener("touchcancel", Lt);
            for (const rt of tt.values()) clearTimeout(rt)
          }
        }), [gt]), (0, Nt.useEffect)((() => {
          gt && !rt && Qt.i.setItem(ht, !0)
        }), [gt, rt]);
        const [, Yt] = (0, Nt.useState)(0);
        if ((0, Nt.useEffect)((() => {
            if ("move" !== Bt) return;
            const tt = setInterval((() => {
              Yt((tt => tt + 1))
            }), 500);
            return () => {
              clearInterval(tt)
            }
          }), [Bt]), (0, Nt.useEffect)((() => {
            if ("done" !== Bt) return;
            const tt = setTimeout((() => {
              kt(null)
            }), 2500);
            return () => {
              clearTimeout(tt)
            }
          }), [Bt]), null === Bt) return null;
        const Dt = {
            move: tt("controls:touchCoachMove"),
            look: tt("controls:touchCoachLook"),
            break: tt("controls:touchCoachBreak"),
            done: tt("controls:touchCoachDone")
          } [Bt],
          dt = "move" === Bt ? function() {
            var tt;
            const rt = null === (tt = document.querySelector(".JoystickBase")) || void 0 === tt ? void 0 : tt.getBoundingClientRect(),
              Bt = rt && rt.width > 0 ? rt : mt();
            return {
              left: Bt.right + 4 * (0, ct.getRemInPx)(),
              top: Bt.top + Bt.height / 2
            }
          }() : null;
        return (0, xt.jsxs)("div", {
          className: Lt()("TouchControlsCoach", `Step-${Bt}`, {
            Covered: rt
          }),
          children: ["done" !== Bt && (0, xt.jsxs)("div", {
            className: "TouchCoachTarget",
            style: dt ? {
              left: dt.left,
              top: dt.top
            } : void 0,
            children: ["move" !== Bt && (0, xt.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, xt.jsx)(Ot, {})]
          }), (0, xt.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Bt && (0, xt.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Bt) + 1, "/3"
              ]
            }), Dt]
          })]
        })
      })),
      Ft = (0, Nt.memo)((function() {
        const tt = (0, Xt.n)("survivalOnboarding"),
          {
            isTouchScreen: rt
          } = (0, Zt.j)(["isTouchScreen"]);
        return tt ? (0, xt.jsxs)(xt.Fragment, {
          children: [rt && "coach" === tt.touch && (0, xt.jsx)(yt, {}), rt && "card" === tt.touch && (0, xt.jsx)(jt, {})]
        }) : null
      }));
    var pt = Bt(2755);

    function st(tt) {
      let {
        goals: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        steps: kt,
        current: St
      } = rt, Nt = kt.filter((tt => tt.done)).length, gt = kt[St];
      return (0, xt.jsxs)("div", {
        className: Lt()("StarterGoalsCard", {
          AllDone: void 0 === gt
        }),
        children: [(0, xt.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, xt.jsx)("span", {
            children: Bt("classicGame:starterGoalsTitle")
          }), (0, xt.jsxs)("span", {
            children: [Nt, "/", kt.length]
          })]
        }), gt && (0, xt.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, xt.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, xt.jsx)(pt.e, {
              itemName: gt.icon,
              amount: 0
            })
          }), (0, xt.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, xt.jsx)("div", {
              children: Bt(gt.textKey)
            }), (0, xt.jsx)("div", {
              className: "StarterGoalsHint",
              children: Bt(gt.hintKey)
            })]
          })]
        }, gt.textKey)]
      })
    }
    var Ct = Bt(1815);
    const Vt = (0, Nt.memo)((function() {
      return (0, Pt.b)(), (0, xt.jsx)(Tt, {})
    }));
    class Tt extends Nt.Component {
      constructor(tt) {
        super(tt), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Ut.g.subscribe("TopRightHelper", (tt => {
          this.showQueue.push(tt), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Ut.g.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(tt, rt) {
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
        let tt, rt, Bt, kt, St, Nt = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, tt = "slideIn") : "slideOut" === this.state.currState ? tt = "slideOut" : null === this.currMessage && (Nt = !1), this.currMessage) {
          const Nt = this.currMessage.color || "rgb(102, 102, 102)";
          rt = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === tt ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Bt = {
            backgroundColor: Nt
          }, kt = {
            animation: "2s " + ("slideOut" === tt ? "CloseNotification" : "ExpandNotification")
          }, St = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === tt ? "textDisappear" : "textAppear")
          }
        }
        return Nt ? (0, xt.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...rt
          },
          children: [(0, xt.jsx)("div", {
            className: "LeftSide",
            style: Bt,
            children: (0, xt.jsx)(Ct.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, xt.jsx)("div", {
            className: "RightSide",
            style: kt,
            children: (0, xt.jsx)("div", {
              className: "HelperText",
              style: St,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var ut = Bt(3871),
      Jt = Bt(10572),
      At = Bt(2834),
      qt = Bt(13263),
      zt = Bt(6585),
      lt = Bt(155),
      ot = Bt(471),
      et = Bt(2759),
      Ht = Bt(2625);
    const vt = -2;
    var It = Bt(39354),
      Gt = Bt(1825);
    const Rt = (tt, rt) => (null === tt || void 0 === tt ? void 0 : tt.idx) === rt ? tt.amount : null,
      Et = (tt, rt) => {
        let Bt = tt,
          kt = !1;
        for (const St of rt) null !== St && (kt = !0, Bt > 0 && (Bt -= St));
        return {
          displayedAmt: Bt,
          shown: !kt || Bt > 0
        }
      };
    const tr = tt => {
      let {
        idx: rt
      } = tt;
      return (0, Gt.x)() ? null : (0, xt.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: rt < 9 ? rt + 1 : 0
      })
    };

    function rr(tt) {
      let {
        idx: rt,
        draggedInfo: Bt,
        specialItemInfo: kt,
        craftFlyHoldbackInfo: St,
        ...Nt
      } = tt;
      const gt = rt === vt ? kt : null;
      return (0, xt.jsx)(Br, {
        idx: rt,
        draggedHeld: Rt(Bt, rt),
        specialHeld: Rt(kt, rt),
        craftHeld: Rt(St, rt),
        specialName: null === gt || void 0 === gt ? void 0 : gt.name,
        specialAmount: null === gt || void 0 === gt ? void 0 : gt.amount,
        specialAttributes: null === gt || void 0 === gt ? void 0 : gt.attributes,
        ...Nt
      })
    }
    const Br = (0, Nt.memo)((function(tt) {
      var rt, Bt, kt;
      let {
        idx: St,
        setHovered: Nt,
        pointerDown: gt,
        pointerUp: Yt,
        draggedHeld: Dt,
        specialHeld: dt,
        craftHeld: nt,
        specialName: Ut,
        specialAmount: it,
        specialAttributes: Wt,
        defaultIconB64: ft = null,
        variation: Kt,
        isSelected: Zt = !1,
        hotbarHighlighted: Xt = !1,
        hoverDisabled: Qt = !1,
        showNumber: wt = !1,
        showNewDot: ht = !1
      } = tt;
      const Ot = (0, Ht.e)("inventory", (tt => St === vt ? null : (0, It.n)(tt, St)));
      let jt, Pt, ct, bt;
      if (St === vt) void 0 !== Ut && (jt = Ut, ct = it, bt = Wt);
      else if (Ot) {
        var mt;
        jt = Ot.name, Pt = Ot.icon, ct = null !== (mt = Ot.amount) && void 0 !== mt ? mt : 0, bt = Ot.attributes
      }
      const yt = null === (rt = bt) || void 0 === rt || null === (Bt = rt.customAttributes) || void 0 === Bt ? void 0 : Bt.enchantmentTier,
        Ft = (0, et.h)(bt),
        {
          displayedAmt: st,
          shown: Ct
        } = Et(ct, [Dt, dt, nt]),
        Vt = jt && Ct,
        Tt = void 0 !== Kt && function(tt, rt) {
          const {
            enchantable: Bt,
            salvageable: kt
          } = Mt.gameBridge.latest("stationItems");
          return "Enchanting Table" === tt ? !0 === Bt[rt] : "Salvaging Table" === tt && !0 === kt[rt]
        }(Kt, jt);
      return (0, xt.jsxs)("div", {
        className: Lt()("InvenItem", {
          Highlighted: Vt && Tt,
          Selected: Zt,
          HotbarHighlighted: Xt,
          HoverDisabled: Qt
        }),
        onPointerEnter: () => {
          null === Nt || void 0 === Nt || Nt(!0)
        },
        onPointerLeave: () => {
          null === Nt || void 0 === Nt || Nt(!1)
        },
        onPointerDown: gt,
        onPointerUp: Yt,
        "data-inven-idx": St,
        children: [Vt && (0, xt.jsx)(pt.e, {
          itemName: null !== (kt = Pt) && void 0 !== kt ? kt : jt,
          amount: st,
          enchantmentTier: yt,
          bar: Ft
        }), Vt && ht && (0, xt.jsx)("div", {
          className: "InvenItemNewDot"
        }), wt && (0, xt.jsx)(tr, {
          idx: St
        }), ft && !Vt && (0, xt.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${ft})`
          }
        })]
      })
    }));
    var kr = Bt(13033),
      Sr = Bt(42356);

    function Nr(tt) {
      var rt, Bt, kt, St;
      let {
        slotIdx: gt
      } = tt;
      const Yt = (0, Ht.e)("hotbar", (tt => {
          var rt;
          return null !== (rt = tt.items[gt]) && void 0 !== rt ? rt : null
        })),
        nt = (0, Ht.e)("hotbar", (tt => tt.ammo)),
        Ut = (0, Xt.h)("maxAuraLevel"),
        Mt = (0, zt.f)(),
        it = (0, ut.e)(),
        Wt = (0, Nt.useMemo)((() => {
          if (Yt) {
            var tt, rt, Bt, kt;
            const Lt = Yt.displayName,
              Dt = [],
              dt = Array.isArray(Lt) ? Lt : [Lt],
              xt = {
                fontStyle: null !== (tt = Yt.attributes.customAttributes) && void 0 !== tt && tt.author ? "italic" : "normal"
              };
            for (const tt of dt) tt.str ? Dt.push(tt) : Dt.push({
              str: tt,
              style: xt
            });
            if (null !== (rt = Yt.attributes.customAttributes) && void 0 !== rt && rt.enchantments) {
              Dt.push(" ");
              const tt = Object.entries(Yt.attributes.customAttributes.enchantments).sort(((tt, rt) => rt[1] - tt[1])),
                rt = Yt.attributes.customAttributes.enchantmentData;
              for (const [Bt, kt] of tt) {
                var St, Nt;
                const tt = null !== (St = null === rt || void 0 === rt || null === (Nt = rt[Bt]) || void 0 === Nt ? void 0 : Nt.icon) && void 0 !== St ? St : `${Bt} Enchantment`;
                var gt;
                if (kt < 4)
                  for (let rt = 0; rt < kt; rt++) Dt.push({
                    icon: tt,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Dt.push({
                  icon: tt,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Dt.push(null !== (gt = (0, lt.B)(kt)) && void 0 !== gt ? gt : kt.toString())
              }
            }
            return {
              displayName: Dt,
              enchantmentTier: null !== (Bt = null === (kt = Yt.attributes.customAttributes) || void 0 === kt ? void 0 : kt.enchantmentTier) && void 0 !== Bt ? Bt : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Yt || void 0 === Yt ? void 0 : Yt.name, gt, null === Yt || void 0 === Yt ? void 0 : Yt.instance, null === Yt || void 0 === Yt ? void 0 : Yt.displayName]),
        {
          displayName: ft,
          enchantmentTier: Kt
        } = Wt,
        [Zt, Qt] = (0, Nt.useState)(null);
      (0, Nt.useEffect)((() => {
        var tt;
        if (void 0 !== (null === Yt || void 0 === Yt || null === (tt = Yt.attributes.customAttributes) || void 0 === tt ? void 0 : tt.shotsLeft)) return;
        const rt = setTimeout((() => {
          Qt(Wt)
        }), 2e3);
        return () => {
          clearTimeout(rt)
        }
      }), [Wt]);
      const wt = null === Yt || void 0 === Yt || null === (rt = Yt.attributes.customAttributes) || void 0 === rt ? void 0 : rt.shotsLeft,
        ht = void 0 === wt ? null : (0, xt.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${wt}|${Yt.requiresAmmo?`${nt}x${Yt.clipSize}`:Yt.clipSize}`
        }),
        Ot = (0, kr.o)();
      (0, Dt.e)(Sr.b, it);
      const jt = Yt && null !== (Bt = null === (kt = (0, Sr.i)()) || void 0 === kt ? void 0 : kt(Yt)) && void 0 !== Bt ? Bt : null;
      return (0, xt.jsx)(xt.Fragment, {
        children: Wt === Zt || !Yt || Ot.showing || Mt ? null : (0, xt.jsxs)("div", {
          className: Lt()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Ut,
            Enchanted: null !== Kt
          }),
          style: {
            "--enchantmentColour": null !== (St = lt.Z[Kt]) && void 0 !== St ? St : lt.Z.None,
            "--duration": Kt ? (0, lt.W)(Kt) + "s" : void 0
          },
          children: [jt, null === jt && Kt && (0, xt.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, xt.jsx)(dt.c, {
              text: ft
            }), ht]
          }), null === jt && (0, xt.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, xt.jsx)(dt.c, {
              text: ft
            }), ht]
          })]
        })
      })
    }
    let gr = 0;

    function Lr() {
      return gr += 1, gr
    }

    function Yr(tt, rt) {
      let Bt = 0;
      for (const kt of tt) "ingredient" !== kt.kind && kt.mY === rt && (Bt += kt.amount);
      return Bt > 0 ? {
        idx: rt,
        amount: Bt
      } : null
    }

    function Dr(tt) {
      var rt, Bt;
      let {
        anim: kt,
        onComplete: St
      } = tt;
      const gt = null !== (rt = kt.delayMs) && void 0 !== rt ? rt : 0,
        Yt = null !== (Bt = kt.durationMs) && void 0 !== Bt ? Bt : 350,
        [Dt, dt] = (0, Nt.useState)(kt.from),
        [nt, Ut] = (0, Nt.useState)(0 === gt),
        [Mt, it] = (0, Nt.useState)(!1),
        Wt = (0, Nt.useRef)(!1);
      return (0, Nt.useEffect)((() => {
        let tt, rt;
        const Bt = () => {
            Wt.current = !0, Ut(!0), tt = requestAnimationFrame((() => {
              rt = requestAnimationFrame((() => {
                dt({
                  x: kt.to.x,
                  y: kt.to.y
                }), it(!0)
              }))
            }))
          },
          Nt = Wt.current ? 0 : gt;
        let Lt;
        Nt > 0 ? Lt = setTimeout(Bt, Nt) : Bt();
        const Dt = setTimeout((() => {
          St(kt.id)
        }), Nt + Yt + 50);
        return () => {
          clearTimeout(Lt), cancelAnimationFrame(tt), cancelAnimationFrame(rt), clearTimeout(Dt)
        }
      }), [kt.id, kt.to.x, kt.to.y, St, gt, Yt]), (0, xt.jsx)("div", {
        className: Lt()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === kt.kind,
          Waiting: !nt,
          Arrived: Mt
        }),
        style: {
          left: Dt.x,
          top: Dt.y,
          "--fly-duration": `${Yt}ms`
        },
        children: (0, xt.jsx)(pt.e, {
          itemName: kt.itemName,
          amount: kt.amount
        })
      })
    }
    var dr = Bt(1316),
      xr = Bt(1326),
      nr = Bt(467),
      Ur = Bt(7955),
      Mr = Bt(7950),
      ir = Bt(4574),
      Wr = Bt(6548),
      fr = Bt(7922),
      Kr = Bt(7880),
      Zr = Bt(7941);
    var Xr = Bt(7893),
      Qr = Bt(1357);
    const wr = "--touch-hotbar-moved-keys-reach";

    function hr(tt) {
      var rt, Bt, kt;
      const St = tt.documentElement,
        Nt = St.classList,
        gt = null === (rt = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === rt ? void 0 : rt.closest(".BottomMiddleElements"),
        Lt = tt.querySelector(".EntireInventoryWrapper"),
        Yt = null === Lt || void 0 === Lt ? void 0 : Lt.querySelector(".Inventory");
      if (!Nt.contains("TouchHotbar") || !Nt.contains("TouchHotbarKeysAbove") || !fr.k.some((tt => Nt.contains(tt))) || null === gt || void 0 === gt || !gt.classList.contains("TouchInventoryOpen") || !Lt || !Yt || !1 !== (null === (Bt = tt.defaultView) || void 0 === Bt || null === (kt = Bt.matchMedia) || void 0 === kt ? void 0 : kt.call(Bt, Qr.f).matches)) return void St.style.removeProperty(wr);
      const Dt = St.style.getPropertyValue(wr);
      St.style.setProperty(wr, "0px");
      const dt = Yt.getBoundingClientRect();
      if (0 === dt.width) return void("" === Dt ? St.style.removeProperty(wr) : St.style.setProperty(wr, Dt));
      const xt = Array.from(gt.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        nt = xt.filter((tt => tt.hasAttribute("data-pressing"))).map((tt => {
          const rt = tt.style.transform;
          return tt.style.transform = "none", {
            key: tt,
            own: rt
          }
        })),
        Ut = xt.map(Xr.g).filter((tt => null !== tt));
      for (const {
          key: Mt,
          own: it
        }
        of nt) Mt.style.transform = it;
      St.style.setProperty(wr, `${function(tt,rt,Bt){const kt=tt.filter((tt=>tt.left<rt.right+fr.c&&tt.right>rt.left-fr.c));if(0===kt.length)return 0;const St=Math.min(...kt.map((tt=>tt.top)));return Math.max(0,Math.ceil(Bt-St))}(Ut,dt,Lt.getBoundingClientRect().bottom)}px`)
    }
    var Or = Bt(1550),
      jr = Bt(39388),
      Pr = Bt(39367),
      cr = Bt(4453);
    const br = new Set(["inventory", "ironChestPasskeyInput"]);
    var mr = Bt(6732),
      yr = Bt(2863);
    const Fr = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      pr = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let ar = null;

    function sr() {
      var tt, rt;
      return null !== (tt = null === (rt = ar) || void 0 === rt ? void 0 : rt.state) && void 0 !== tt ? tt : null
    }

    function Cr(tt) {
      const rt = function(tt) {
          return pr.flatMap((rt => {
            if ("draggedInfo" !== rt && "specialItemInfo" !== rt) return [tt[rt]];
            const Bt = tt[rt];
            return [Bt, ...Fr.map((tt => null === Bt || void 0 === Bt ? void 0 : Bt[tt]))]
          }))
        }(tt),
        Bt = null === ar || (kt = ar.key, St = rt, !kt.every(((tt, rt) => Object.is(tt, St[rt]))));
      var kt, St;
      ar = {
        state: tt,
        key: rt
      }, Bt && Ut.g.Fx("inventoryDraggedItemUpdated", tt)
    }

    function Vr() {
      ar = null
    }
    const Tr = (0, Nt.memo)((function() {
        const [tt, rt] = (0, Nt.useState)(0), Bt = (0, Xt.n)("useFullInventory"), kt = (0, Xt.h)("highlightedHotbarSlots"), {
          isTouchScreen: St,
          deathScreenShown: gt
        } = (0, Zt.j)(["isTouchScreen", "deathScreenShown"]), Yt = (0, dr.q)(), dt = null !== Yt && "inventory" !== Yt, nt = (0, yr.e)(), Ut = function(tt, rt, Bt) {
          return tt && !rt && !Bt
        }(gt, nt, (0, mr.j)()), it = (0, Mr.i)(), Wt = St && "above" === it;
        (0, Ur.e)(St, it, Bt);
        const [ft, Kt] = (0, Jt.e)("changedHotbarUsingNumkeys", !0), Qt = (0, Ht.e)("hotbar", (tt => tt.selectedSlot)), wt = null !== Qt && void 0 !== Qt ? Qt : tt, ht = (0, zt.h)(), Ot = (0, ut.e)(), jt = (0, Nt.useRef)(sr()), Pt = (0, Dt.g)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Dt.e)("inventoryDraggedItemUpdated", (tt => {
          jt.current = tt, Ot()
        })), (0, Nt.useEffect)((() => {
          const tt = sr();
          tt !== jt.current && (jt.current = tt, Ot())
        }), [Ot]), (0, Ht.c)("hotbarScrolled", (tt => {
          null === Qt && bt(tt)
        })), (0, Ht.c)("hotbarSlotRequested", (tt => {
          ct(tt), Kt(!1)
        })), (0, Ht.c)("numberKeyPressed", (() => {
          Kt(!1)
        })), (0, Ht.c)("hotbarDropRequested", (tt => {
          if (ht) return;
          const rt = Mt.gameBridge.latest("hotbar").items[wt];
          if (rt) {
            var Bt;
            const kt = tt && null !== (Bt = rt.amount) && void 0 !== Bt ? Bt : 1;
            Mt.gameBridge.send("removeInventoryItem", {
              slot: wt,
              amount: kt,
              drop: !0
            })
          }
        }));
        const ct = tt => {
            Mt.gameBridge.send("selectHotbarSlot", tt), rt(tt)
          },
          bt = tt => {
            ht || ct((wt + tt + nr.k) % nr.k)
          };
        let mt, yt = null,
          Ft = null,
          pt = tt => tt => {},
          st = tt => rt => {
            ht || ct(tt)
          },
          Ct = tt => tt => {},
          Vt = [];
        if (nt) {
          var Tt;
          const tt = jt.current;
          if (null === tt || void 0 === tt || !tt.setHovered) return (0, xt.jsx)("div", {
            className: Lt()("HotBarContainer", {
              Touch: St,
              KeysAbove: Wt
            }),
            children: (0, xt.jsx)("div", {
              className: "HotBar"
            })
          });
          yt = tt.draggedInfo, Ft = tt.specialItemInfo, pt = tt.setHovered, st = tt.pointerDown, Ct = tt.pointerUp, mt = tt.variation, Vt = null !== (Tt = tt.craftFlyAnims) && void 0 !== Tt ? Tt : []
        }
        return (0, xt.jsxs)("div", {
          className: Lt()("HotBarContainer", {
            Touch: St,
            PopupOpen: St && dt,
            KeysAbove: Wt
          }),
          children: [(0, xt.jsxs)("div", {
            className: Lt()("HotBar", {
              HoverDisabled: Pt
            }),
            children: [St && (0, xt.jsx)(ur, {
              useFullInventory: Bt,
              inventoryOpen: nt,
              bagHidden: Ut
            }), !St && (0, xt.jsxs)(xt.Fragment, {
              children: [(0, xt.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, xt.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, xt.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((tt, rt) => (0, xt.jsx)(rr, {
                idx: rt,
                draggedInfo: yt,
                specialItemInfo: Ft,
                craftFlyHoldbackInfo: Yr(Vt, rt),
                setHovered: pt(rt),
                pointerDown: st(rt),
                pointerUp: Ct(rt),
                variation: mt,
                isSelected: rt === wt,
                hotbarHighlighted: !0 === (null === kt || void 0 === kt ? void 0 : kt.includes(rt)),
                hoverDisabled: Pt,
                showNumber: ft && !St
              }, rt)))
            }), !St && (0, xt.jsxs)(xt.Fragment, {
              children: [(0, xt.jsx)("div", {
                className: "HotBarFiller"
              }), (0, xt.jsxs)("div", {
                className: Lt()("HotBarBagStack", {
                  NoBag: !Bt
                }),
                children: [(0, xt.jsx)(Jr, {
                  holdingItem: null !== yt
                }), (0, xt.jsx)("div", {
                  className: Lt()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Bt || Ut
                  }),
                  onPointerDown: () => {
                    dr.g.toggleDialog("inventory")
                  },
                  children: (0, xt.jsx)(zr, {})
                })]
              })]
            })]
          }), (0, xt.jsx)(Nr, {
            slotIdx: wt
          })]
        })
      })),
      ur = (0, Nt.memo)((function(tt) {
        let {
          useFullInventory: rt,
          inventoryOpen: Bt,
          bagHidden: kt
        } = tt;
        const St = (0, Xt.h)("maxAuraLevel"),
          gt = (0, Nt.useRef)(null),
          Yt = (0, zt.g)(),
          Dt = (0, qt.b)() && !Yt;
        return (0, Ur.h)(gt, Dt, Bt),
          function(tt, rt, Bt) {
            (0, Nt.useLayoutEffect)((() => {
              var rt;
              const kt = null === (rt = tt.current) || void 0 === rt ? void 0 : rt.closest(".BottomMiddleElements");
              if (!kt || Bt) return;
              const St = document.querySelector(Zr.g),
                Nt = document.querySelector(Zr.c),
                gt = new ResizeObserver((() => {
                  Mt(!1)
                }));
              let Lt = "";
              const Yt = new MutationObserver((tt => {
                  const rt = (0, Zr.m)(tt[0].target);
                  rt !== Lt && (Lt = rt, Mt(!1))
                })),
                Dt = new MutationObserver((() => {
                  Mt(!1)
                })),
                dt = () => {
                  gt.disconnect(), Yt.disconnect(), Dt.disconnect();
                  const tt = document.querySelector(Zr.d);
                  tt && Dt.observe(tt, {
                    childList: !0
                  });
                  const rt = document.querySelector(".JoystickZone"),
                    Bt = null === rt || void 0 === rt ? void 0 : rt.querySelector(".Joystick");
                  Bt && (Lt = (0, Zr.m)(Bt), Yt.observe(Bt, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const St of [rt, document.querySelector(".BottomRightElements"), kt, kt.querySelector(".HotBarGameItemsContainer"), ...(0, fr.B)(kt), ...kt.querySelectorAll(fr.i), ...document.querySelectorAll(Zr.j), tt]) St && gt.observe(St)
                };
              let xt = null,
                nt = !1;
              const Mt = tt => {
                  nt ||= tt, xt ??= requestAnimationFrame((() => {
                    xt = null, nt && (nt = !1, dt()), (0, Kr.d)(document)
                  }))
                },
                it = new MutationObserver((() => {
                  Mt(!0)
                }));
              it.observe(kt, {
                childList: !0
              });
              for (const tt of (0, fr.C)(kt)) it.observe(tt, {
                childList: !0,
                subtree: !0
              });
              it.observe(St, {
                childList: !0,
                subtree: !0
              }), it.observe(Nt, {
                childList: !0
              }), (0, Kr.d)(document), dt();
              const Wt = () => {
                  Mt(!0)
                },
                ft = [(0, Ut.j)(ir.g, Wt), (0, Ut.j)(Wr.c, Wt)],
                Kt = new MutationObserver((() => {
                  Mt(!1)
                }));
              return tt.current && Kt.observe(tt.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Kt.disconnect(), null !== xt && cancelAnimationFrame(xt), gt.disconnect(), Yt.disconnect(), Dt.disconnect(), it.disconnect();
                for (const tt of ft) tt()
              }
            }), [tt, rt, Bt])
          }(gt, Dt, Bt),
          function(tt, rt) {
            (0, Nt.useLayoutEffect)((() => {
              if (!rt || !tt.current) return;
              const Bt = new ResizeObserver((() => {
                Lt()
              }));
              let kt = null;
              const St = () => {
                const tt = document.querySelector(".EntireInventoryWrapper .Inventory");
                return tt && tt !== kt && (kt = tt, Bt.observe(tt)), null !== tt
              };
              let Nt = null,
                gt = 0;
              const Lt = () => {
                Nt ??= requestAnimationFrame((() => {
                  Nt = null;
                  const tt = St();
                  hr(document), !tt && ++gt < 60 && Lt()
                }))
              };
              St(), hr(document), Lt(), Bt.observe(tt.current), window.addEventListener("resize", Lt);
              const Yt = [(0, Ut.j)(ir.g, Lt), (0, Ut.j)(Wr.c, Lt)];
              return () => {
                Bt.disconnect(), window.removeEventListener("resize", Lt);
                for (const tt of Yt) tt();
                null !== Nt && cancelAnimationFrame(Nt), document.documentElement.style.removeProperty(wr)
              }
            }), [tt, rt])
          }(gt, Bt), (0, xt.jsxs)("div", {
            ref: gt,
            className: Lt()("TouchInventoryKeys", {
              NoAuraBar: 0 === St,
              InventoryOpen: Bt
            }),
            children: [(0, xt.jsx)(Jr, {
              touchKey: !0
            }), (0, xt.jsx)("div", {
              className: Lt()("TouchInventoryKey BagKey", {
                Hidden: !rt,
                HiddenByDeathScreen: kt
              }),
              ...Or.f,
              children: (0, xt.jsx)(zr, {
                touchKey: !0
              })
            })]
          })
      })),
      Jr = (0, Nt.memo)((function(tt) {
        var rt, Bt;
        let {
          touchKey: kt = !1,
          holdingItem: St = !1
        } = tt;
        const Nt = (0, qt.b)(),
          gt = (0, zt.g)(),
          Yt = (0, jr.d)(),
          Dt = kt && null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.opens) && void 0 !== rt ? rt : null;
        return (0, xt.jsx)("div", {
          className: kt ? Lt()("TouchInventoryKey ShopKey", {
            Hidden: !Nt || gt,
            ShopKeyGlow: null !== Dt
          }) : Lt()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Nt
          }),
          ...kt ? Or.f : {},
          children: (0, xt.jsx)(At.c, {
            icon: (0, lt.Sb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              St || (null !== Dt ? Ut.g.Fx(Pr.f, Dt) : Nt && dr.g.openPage(ot.j.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.goldDot) && void 0 !== Bt ? Bt : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Ar(tt) {
      let {
        player: rt
      } = tt;
      return rt.some((tt => null !== tt && lt.Cc.includes(tt.name)))
    }

    function qr(tt) {
      tt.creative || Qt.i.getItem("LogInInventoryRedDotTutorialComplete") || (Ar(tt) ? (Ut.g.Fx("RedDotOpenInventoryIcon", !0), Ut.g.Fx("TouchTutorialOpenInventoryIcon", !0)) : (Ut.g.Fx("RedDotOpenInventoryIcon", !1), Ut.g.Fx("TouchTutorialOpenInventoryIcon", !1)))
    }
    const zr = (0, Nt.memo)((function(tt) {
      let {
        touchKey: rt = !1
      } = tt;
      return (0, Nt.useEffect)((() => {
        (0, zt.e)() || qr(Mt.gameBridge.latest("inventory"))
      }), []), (0, Ht.c)("inventory", (tt => {
        (0, zt.e)() || qr(tt)
      })), (0, Dt.e)("appManagerUpdated|menuStack", (tt => {
        "inventory" === (0, xr.A)(tt) && !(0, zt.e)() && Ar(Mt.gameBridge.latest("inventory")) && (Qt.i.setItem("LogInInventoryRedDotTutorialComplete", !0), Ut.g.Fx("RedDotOpenInventoryIcon", !1), Ut.g.Fx("TouchTutorialOpenInventoryIcon", !1))
      })), rt ? (0, xt.jsx)(At.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          dr.g.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, xt.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          dr.g.toggleDialog("inventory")
        },
        children: (0, xt.jsx)(At.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: tt => {
            dr.g.toggleDialog("inventory"), tt.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var lr = Bt(6061),
      or = Bt(1841);
    const er = (0, or.h)((tt => tt.PadSneakChip));

    function Hr(tt) {
      const [rt, Bt, kt] = function(tt) {
        const rt = parseInt(tt.substring(1), 16),
          Bt = (rt >> 16) / 255,
          kt = (rt >> 8 & 255) / 255,
          St = (255 & rt) / 255,
          Nt = Math.max(Bt, kt, St),
          gt = Math.min(Bt, kt, St),
          Lt = (Nt + gt) / 2,
          Yt = Nt - gt;
        if (0 === Yt) return [0, 0, Lt];
        const Dt = Yt / (1 - Math.abs(2 * Lt - 1));
        let dt;
        dt = Nt === Bt ? (kt - St) / Yt % 6 : Nt === kt ? (St - Bt) / Yt + 2 : (Bt - kt) / Yt + 4;
        return [(60 * dt + 360) % 360, Dt, Lt]
      }(tt), St = 0 === Bt ? 0 : Math.min(.6, Bt + .03), Nt = kt > .5 ? -1 : 1, gt = vr(kt + .09 * Nt);
      return {
        panel: tt,
        slot: Ir(rt, St, gt),
        slotSelected: Ir(rt, St, vr(gt + .2 * Nt)),
        slotUnavailable: Ir(rt, St, vr(kt + -.1 * Nt))
      }
    }

    function vr(tt) {
      return Math.min(1, Math.max(0, tt))
    }

    function Ir(tt, rt, Bt) {
      const kt = (1 - Math.abs(2 * Bt - 1)) * rt,
        St = kt * (1 - Math.abs(tt / 60 % 2 - 1)),
        Nt = Bt - kt / 2;
      let gt;
      return gt = tt < 60 ? [kt, St, 0] : tt < 120 ? [St, kt, 0] : tt < 180 ? [0, kt, St] : tt < 240 ? [0, St, kt] : tt < 300 ? [St, 0, kt] : [kt, 0, St], "#" + gt.map((tt => function(tt) {
        return Math.round(255 * tt).toString(16).padStart(2, "0")
      }(tt + Nt))).join("")
    }
    var Gr = Bt(4429),
      Rr = Bt(39311),
      Er = Bt(39313);

    function tB() {
      (0, Nt.useEffect)((() => function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bt = null,
          kt = -1 / 0,
          St = null;
        const Nt = () => {
          St = null;
          const Nt = (0, Rr.f)((0, Er.e)());
          Nt !== Bt && (Bt = Nt, kt = rt(), tt(Nt))
        };
        Nt();
        const gt = (0, Er.g)((() => {
          null === St && (St = setTimeout(Nt, Math.max(0, kt + 500 - rt())))
        }));
        return () => {
          gt(), null !== St && (clearTimeout(St), St = null)
        }
      }((tt => {
        Mt.gameBridge.send("setServerCookie", {
          key: Gr.b,
          value: tt
        })
      }))), [])
    }
    var rB = Bt(42363),
      BB = Bt.n(rB),
      kB = Bt(7127),
      SB = Bt(112),
      NB = Bt(811),
      gB = Bt(2127),
      LB = Bt(2245),
      YB = Bt(2550),
      DB = Bt(2847),
      dB = Bt(5798),
      xB = Bt(42369),
      nB = Bt(42400),
      UB = Bt(1929);

    function MB(tt, rt) {
      for (let Bt = 0; Bt < tt.length; Bt++)
        if (tt[Bt].identifier === rt) return tt[Bt];
      return null
    }

    function iB(tt, rt) {
      return null !== MB(tt, rt)
    }
    var WB = Bt(7037),
      fB = Bt(1564);
    const KB = ["touchstart", "touchend", "touchcancel"];
    const ZB = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = tt => {
          this.touchesDown = tt.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const tt of KB) window.addEventListener(tt, this.countTouches, {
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
          x: tt,
          y: rt,
          viewportTop: Bt,
          viewportLeft: kt
        } = this.saved, St = window.visualViewport;
        if (window.scrollX === tt && window.scrollY === rt && St.offsetTop === Bt && St.offsetLeft === kt || window.scrollTo(tt, rt), this.settled) {
          this.saved = null, this.settled = !1;
          for (const tt of KB) window.removeEventListener(tt, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    WB.e.onRelease((() => {
      ZB.keyboardSettled()
    }));
    var XB = Bt(13164),
      QB = Bt(13155),
      wB = Bt(1117);

    function hB() {
      const {
        t: tt
      } = (0, wt.B)(), [rt, Bt] = (0, Nt.useState)(!1), [kt, St] = (0, Nt.useState)(0), [gt, Yt] = (0, Nt.useState)(null), Dt = (0, Nt.useRef)(null), dt = (0, Nt.useRef)(null), nt = (0, XB.l)(), Ut = (0, XB.j)();
      (0, Nt.useEffect)((() => {
        if (!rt) return;
        const tt = tt => {
          var rt;
          tt.target instanceof Node && null !== (rt = Dt.current) && void 0 !== rt && rt.contains(tt.target) || Bt(!1)
        };
        return document.addEventListener("pointerdown", tt, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", tt, {
            capture: !0
          })
        }
      }), [rt]), (0, Nt.useEffect)((() => {
        const tt = kt - performance.now();
        if (!rt || tt <= 0) return;
        const Bt = setTimeout((() => {
          St(0)
        }), tt);
        return () => {
          clearTimeout(Bt)
        }
      }), [rt, kt]), (0, Nt.useLayoutEffect)((() => {
        var tt;
        const Bt = dt.current,
          kt = Dt.current;
        if (!rt || !Bt || !kt) return void Yt(null);
        const St = () => {
          const tt = kt.getBoundingClientRect(),
            rt = window.innerWidth - 8 - tt.left;
          Bt.style.maxWidth = `${rt>=256?rt:window.innerWidth-16}px`;
          const St = Math.max(8, Math.min(tt.left, window.innerWidth - 8 - Bt.offsetWidth));
          Yt({
            above: tt.bottom + Bt.offsetHeight + 8 > window.innerHeight && tt.top > window.innerHeight - tt.bottom,
            shiftPx: St - tt.left
          })
        };
        St();
        const Nt = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(St);
        null === Nt || void 0 === Nt || Nt.observe(null !== (tt = kt.closest(".Chat")) && void 0 !== tt ? tt : kt);
        const gt = (0, wB.q)(St);
        return () => {
          null === Nt || void 0 === Nt || Nt.disconnect(), gt()
        }
      }), [rt]);
      const Mt = kt > performance.now();
      return (0, xt.jsxs)("div", {
        ref: Dt,
        className: "QuickChat",
        children: [(0, xt.jsx)("button", {
          type: "button",
          className: Lt()("QuickChatIconWrapper SmallTextLight", {
            Open: rt
          }),
          "aria-label": tt("touchKeys:quickChat"),
          "aria-expanded": rt,
          ...(0, UB.e)((() => {
            Bt(!rt), St(QB.h.nextClaimMs())
          }), "pointerup"),
          children: (0, xt.jsx)(Ct.b, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), rt && (0, xt.jsx)("div", {
          ref: dt,
          className: Lt()("QuickChatMenu", {
            Above: null === gt || void 0 === gt ? void 0 : gt.above
          }),
          style: {
            left: (null === gt || void 0 === gt ? void 0 : gt.shiftPx) || void 0
          },
          role: "menu",
          children: nt.map(((tt, rt) => (0, xt.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Lt()("QuickChatPhrase SmallTextLight", {
              Waiting: Mt
            }),
            "data-replay-mask-text": void 0 !== Ut[QB.f[rt]] || void 0,
            "aria-disabled": Mt,
            ...(0, UB.e)((() => {
              var rt;
              QB.h.claim(performance.now()) ? (Bt(!1), null === (rt = (0, LB.b)()) || void 0 === rt || rt.sendLine(tt)) : St(QB.h.nextClaimMs())
            }), "pointerup"),
            children: (0, xt.jsx)("span", {
              className: "QuickChatPhraseText",
              children: tt
            })
          }, QB.f[rt])))
        })]
      })
    }
    var OB = Bt(42386),
      jB = Bt(4011),
      PB = Bt(4403),
      cB = Bt(39546),
      bB = Bt(91);
    class mB {
      constructor(tt, rt) {
        this.list = tt, this.held = rt, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(tt, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(tt, rt) {
        this.held() || (tt && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !rt : this.atNewest || (this.sliding = !0, this.slidingOn = rt, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(tt) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(tt, !0)
      }
    }
    var yB = Bt(39536);
    const FB = Bt(42414),
      pB = ["enter", "t", "/"];

    function aB() {
      var tt, rt;
      (0, DB.d)();
      const Bt = null !== (tt = null === (rt = (0, or.e)()) || void 0 === rt ? void 0 : rt.getBoundButton("keyboardChannel")) && void 0 !== tt ? tt : null;
      return Bt ? (0, xt.jsx)(YB.c, {
        className: "ChatInputChannelGlyph",
        glyph: Bt
      }) : null
    }

    function sB() {
      const {
        t: tt
      } = (0, wt.B)(), {
        isTouchScreen: rt,
        isChatFoldedByPostMatch: Bt,
        isUiHiddenByPostMatch: kt,
        isUiHiddenByCamera: St
      } = (0, Zt.j)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), gt = (0, yB.d)("experimentalNewHud"), Yt = gt && rt && !kt && !Bt, nt = (0, yr.e)(), Ut = rt && nt, it = (0, Gt.x)(), [ft, Kt] = (0, Nt.useState)(!1), Xt = (0, Nt.useRef)(ft), Qt = (0, Nt.useRef)(ft), ht = tt => {
        Qt.current = tt, Kt(tt)
      }, Ot = (0, Nt.useRef)(null), jt = function(tt) {
        const [rt, Bt] = (0, Nt.useState)(!1);
        return (0, Nt.useLayoutEffect)((() => {
          var rt;
          const kt = null === (rt = tt.current) || void 0 === rt ? void 0 : rt.closest(".InGameUi");
          if (!kt) return;
          Bt(kt.hasAttribute(nB.k));
          const St = new MutationObserver((() => {
            (0, bB.flushSync)((() => {
              Bt(kt.hasAttribute(nB.k))
            }))
          }));
          return St.observe(kt, {
            attributes: !0,
            attributeFilter: [nB.k]
          }), () => {
            St.disconnect()
          }
        }), [tt]), rt
      }(Ot), {
        messages: Pt,
        reportedPlayers: bt,
        channel: mt
      } = (0, dB.m)(), yt = (0, Nt.useRef)(0), Ft = (0, Nt.useRef)(""), pt = (0, Nt.useRef)(null);
      var st;
      st = pt, (0, Nt.useEffect)((() => {
        if (!(0, SB.isIOS)()) return;
        const tt = st.current;
        let rt = null;
        const Bt = Bt => {
            const kt = Bt.changedTouches[0];
            rt = "none" === getComputedStyle(tt).pointerEvents ? {
              id: kt.identifier,
              y: kt.clientY
            } : null
          },
          kt = Bt => {
            const kt = rt,
              St = kt && MB(Bt.changedTouches, kt.id);
            St && (Bt.preventDefault(), tt.scrollBy({
              top: kt.y - St.clientY,
              behavior: "instant"
            }), kt.y = St.clientY)
          };
        return tt.addEventListener("touchstart", Bt, {
          passive: !0
        }), tt.addEventListener("touchmove", kt, {
          passive: !1
        }), () => {
          tt.removeEventListener("touchstart", Bt), tt.removeEventListener("touchmove", kt)
        }
      }), [st]);
      const [Vt, Tt] = (0, Nt.useState)(!1), [ut, Jt] = (0, Nt.useState)(!1), At = (0, Nt.useRef)(Vt), qt = (0, Nt.useRef)(null), zt = (0, Nt.useRef)(!1), ot = (0, Nt.useRef)(null), et = (0, Nt.useRef)(null), Ht = (0, Nt.useRef)(null), vt = (0, Nt.useRef)(null), It = (0, Nt.useRef)(Br);
      It.current = Br;
      const Rt = (0, Wt.k)();

      function Et() {
        ht(!0), vt.current.style.display = "flex", (0, SB.isIOS)() && Ht.current.focus()
      }

      function tr() {
        Xt.current = !1, ht(!1), Ht.current.blur()
      }

      function rr(tt) {
        At.current = tt, Tt(tt)
      }

      function Br() {
        const tt = Ht.current.value;
        Ht.current.value = "", kr(tt)
      }

      function kr(tt) {
        (0, dB.l)(tt), (0, OB.e)(), yt.current = 0, rr(!1)
      }

      function Sr(tt, rt) {
        0 === yt.current && (Ft.current = Ht.current.value);
        const Bt = (0, dB.j)(yt.current + tt, rt);
        yt.current = Bt.stepsBack, Ht.current.value = 0 === Bt.stepsBack ? Ft.current : Bt.text, setTimeout((() => {
          Ht.current && Ht.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Nr() {
        var tt;
        let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (tt = ot.current) || void 0 === tt || tt.scroll(rt)
      }
      return (0, kB.d)(!0, ft, "ChatComponent", !0), (0, cB.b)("ChatOpen", ft), (0, Nt.useEffect)((() => ((0, OB.n)(ft), () => {
          (0, OB.n)(!1)
        })), [ft]), (0, jB.o)(), (0, Dt.e)("appManagerUpdated|menuStack", (() => {
          (0, gB.u)() && ht(!1)
        })), (0, Nt.useEffect)((() => {
          Ht.current.addEventListener("blur", (tt => {
            if (null === Ht.current) return;
            Array.from(document.querySelectorAll(":hover")).some((tt => tt.classList.contains("ChatInputChannel") || tt.classList.contains("ChatMsgSelectWrapper"))) || ((0, SB.isMobile)() && Xt.current && "" !== Ht.current.value && It.current(), ht(!1))
          }));
          const tt = tt => {
            Ot.current.contains(tt.target) || (0, LB.j)(tt.target) || ht(!1)
          };
          document.addEventListener("touchstart", tt, {
            capture: !0
          });
          const rt = tt => {
            (0, nB.l)(tt.target) && (Xt.current = !1, ht(!1))
          };
          document.addEventListener("mousedown", rt, {
            capture: !0
          });
          const Bt = () => {
              clearTimeout(qt.current), rr(!0)
            },
            kt = () => {
              clearTimeout(qt.current), qt.current = setTimeout((() => {
                rr(!1), Nr()
              }), 4e3)
            },
            St = tt => {
              tt.preventDefault()
            },
            Nt = () => {
              (0, SB.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", St, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", St, {
                capture: !0
              })), document.pointerLockElement ? (Qt.current && ht(!1), Jt(!0), zt.current = !1, At.current && rr(!1), Nr()) : Jt(!1)
            },
            gt = new mB(pt.current, (() => At.current));
          ot.current = gt, pt.current.addEventListener("scroll", gt.onScroll, {
            passive: !0
          }), pt.current.addEventListener("scrollend", gt.onScrollEnd, {
            passive: !0
          }), pt.current.addEventListener("pointermove", (tt => {
            "touch" === tt.pointerType || zt.current || document.pointerLockElement || (zt.current = !0, clearTimeout(qt.current))
          })), pt.current.addEventListener("pointerleave", (tt => {
            "touch" !== tt.pointerType && (zt.current = !1, At.current && kt())
          })), pt.current.addEventListener("pointerdown", (tt => {
            "touch" === tt.pointerType || document.pointerLockElement || (zt.current = !0, Bt())
          })), pt.current.addEventListener("wheel", (tt => {
            document.pointerLockElement || tt.deltaY >= 0 && Math.abs(pt.current.scrollTop) < 1 || (Bt(), zt.current || (qt.current = setTimeout((() => {
              rr(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), pt.current.addEventListener("touchstart", Bt), pt.current.addEventListener("touchend", kt), pt.current.addEventListener("touchcancel", kt), document.addEventListener("pointerlockchange", Nt);
          const Lt = tt => {
            if (Rt.shown && (Xt.current || ! function(tt) {
                if ((0, ct.isTypingInInput)()) return !0;
                const rt = document.activeElement;
                return (rt instanceof HTMLButtonElement || "button" === (null === rt || void 0 === rt ? void 0 : rt.getAttribute("role"))) && ["Enter", " "].includes(tt.key)
              }(tt)) && !(0, PB.j)(dr.g.stack()) && !Mt.gameBridge.latest("connectedGame").replay)
              if (Xt.current || !(0, gB.u)()) {
                if (Xt.current) {
                  if ("ArrowUp" === tt.code || "ArrowDown" === tt.code) return Sr("ArrowUp" === tt.code ? 1 : -1, !1), void tt.stopPropagation();
                  if ("Tab" === tt.code) return dB.e.selectNextChannel(), tt.stopPropagation(), void tt.preventDefault();
                  if (tt.ctrlKey && CB.includes(FB[tt.keyCode])) return tt.preventDefault(), void tt.stopPropagation()
                }
                if ([...pB, "esc"].includes(BB()(tt)))
                  if ("esc" !== BB()(tt)) {
                    if (!Xt.current || "/" !== BB()(tt)) {
                      if ("t" === BB()(tt)) {
                        if (Xt.current) return void tt.stopPropagation();
                        tt.preventDefault()
                      }
                      Xt.current && "" !== Ht.current.value && It.current(), tt.repeat || (Xt.current || "/" === BB()(tt) && (Ht.current.value = "/", tt.preventDefault()), ht(!Xt.current))
                    }
                  } else Xt.current && (ht(!1), tt.stopPropagation());
                else Xt.current && tt.stopPropagation()
              } else pB.includes(BB()(tt)) && !(0, gB.E)() && (tt.preventDefault(), tt.stopPropagation(), (0, gB.e)(tt))
          };
          document.addEventListener("keydown", Lt, {
            capture: !0
          });
          const Yt = pt.current;
          let Dt = !1;
          const dt = new ResizeObserver((() => {
              Dt && (Dt = !1, Nr(!0))
            })),
            xt = () => {
              Dt = !0, dt.unobserve(Yt), dt.observe(Yt)
            };
          et.current = xt;
          const nt = new MutationObserver(xt);
          return nt.observe(Yt, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", Lt, {
              capture: !0
            }), document.removeEventListener("touchstart", tt, {
              capture: !0
            }), document.removeEventListener("mousedown", rt, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Nt), document.removeEventListener("wheel", St, {
              capture: !0
            }), et.current = null, gt.dispose(), ot.current = null, nt.disconnect(), dt.disconnect(), clearTimeout(qt.current)
          }
        }), []), (0, LB.n)(Ht, {
          open: () => {
            ht(!0)
          },
          close: () => {
            tr()
          },
          submit: () => {
            "" !== Ht.current.value && Br(), tr()
          },
          stepHistory: () => {
            Sr(1, !0)
          },
          sendLine: tt => {
            kr(tt), tr()
          },
          selectNextChannel: () => {
            dB.e.selectNextChannel()
          }
        }), (0, Nt.useEffect)((() => ((0, OB.p)(Et), () => {
          (0, OB.p)(null)
        })), []), (0, Nt.useEffect)((() => {
          var tt;
          (Xt.current = ft, Ht.current) && (ft ? (yt.current = 0, Ht.current.focus()) : (Ht.current.blur(), null === (tt = et.current) || void 0 === tt || tt.call(et)))
        }), [ft]),
        function(tt, rt) {
          (0, Nt.useLayoutEffect)((() => {
            if (!rt) return;
            WB.e.hold(), ZB.keyboardUp();
            const Bt = tt.current.closest(".InGameHeaderAndChat"),
              kt = (0, fB.c)((tt => {
                let {
                  top: rt,
                  height: kt
                } = tt;
                Bt.style.setProperty("--keyboard-top", `${rt+kt}px`)
              }));
            return () => {
              kt(), Bt.style.removeProperty("--keyboard-top"), WB.e.release(), ZB.keyboardDown()
            }
          }), [tt, rt])
        }(Ot, ft && rt), (0, xt.jsx)(xt.Fragment, {
          children: (0, xt.jsxs)("div", {
            ref: Ot,
            className: Lt()("Chat", {
              Chatting: ft,
              UnderTouchInventory: Ut,
              LinesWait: Ut && !ft,
              ClosedOverPostMatch: kt && !ft,
              MinTouchText: gt && rt
            }),
            "data-camera-keeper": ft && (St || jt) ? "" : void 0,
            children: [(0, xt.jsx)("div", {
              ref: pt,
              className: Lt()("ChatMessages", {
                HideScrollbar: !Vt && !ft,
                NoScrolling: !(0, SB.isMobile)() && ut,
                LinesLimited: gt && rt && !ft
              }),
              children: (0, xt.jsx)(xB.e, {
                messages: Pt,
                reportedPlayers: bt,
                linesLimited: gt && rt
              })
            }), (rt || Bt) && !Yt && !ft && !Ut && (0, xt.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, xt.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": tt("general:chat"),
                ...(0, UB.e)(Et, "pointerup"),
                children: (0, xt.jsx)(Ct.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), rt && !gt && (0, xt.jsx)(hB, {})]
            }), (0, xt.jsxs)("div", {
              ref: vt,
              className: "ChatInputWrapper",
              style: {
                display: "" + (ft ? "flex" : "none")
              },
              children: [mt && (0, xt.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: mt.elementBgColor
                },
                onClick: tt => {
                  dB.e.selectNextChannel(), Ht.current.focus()
                },
                children: (0, xt.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, xt.jsx)(dt.c, {
                    text: mt.elementContent
                  })
                })
              }), mt && it && (0, xt.jsx)(aB, {}), (0, xt.jsx)("input", {
                className: "ChatInput",
                maxLength: lt.Dc,
                ref: Ht,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": tt("general:chat"),
                placeholder: mt ? `${mt.channelName} Chat${"touchOnly"===(0,NB.b)()||it?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const CB = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var VB = Bt(4381),
      TB = Bt(4383),
      uB = Bt(42423),
      JB = Bt(7870);
    const AB = "AtFloatingSpot",
      qB = "--floating-stick-size";

    function zB(tt, rt, Bt, kt) {
      tt.style.display = "";
      const St = tt.offsetWidth,
        Nt = tt.offsetHeight,
        gt = Math.min(Math.max((rt.left + rt.right) / 2 - St / 2, 8), window.innerWidth - 8 - St);
      let Lt = rt.top - Bt - Nt;
      const Yt = [...kt].sort(((tt, rt) => rt.top - tt.top));
      for (const Dt of Yt) gt < Dt.right && gt + St > Dt.left && Lt < Dt.bottom && Lt + Nt > Dt.top && (Lt = Dt.top - 8 - Nt);
      return Lt < 8 ? (tt.style.display = "none", null) : (tt.style.transform = `translate(${gt-rt.left}px, ${Lt-rt.top}px)`, {
        left: gt,
        top: Lt,
        right: gt + St,
        bottom: Lt + Nt
      })
    }

    function lB(tt) {
      const rt = [];
      for (const Bt of document.querySelectorAll(tt)) {
        const tt = Bt.getBoundingClientRect();
        tt.width > 0 && "visible" === getComputedStyle(Bt).visibility && rt.push(tt)
      }
      return rt
    }

    function oB(tt, rt) {
      return tt.clientX >= rt.left - 8 && tt.clientX <= rt.right + 8 && tt.clientY >= rt.top - 8 && tt.clientY <= rt.bottom + 8
    }
    var eB = Bt(13329);
    const HB = 1e3;
    class vB {
      constructor(tt) {
        this.deps = tt, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(tt) {
        tt && "armed" === this.phase ? this.setPhase("ready") : tt || "ready" !== this.phase || this.setPhase("armed")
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
      hold(tt, rt) {
        this.suspended || (this.offered ? rt || this.setPhase("idle") : tt && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), HB)) : tt || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(tt) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const rt = this.phase;
        this.phase = tt, this.deps.onPhase(tt, rt)
      }
    }
    const IB = 25 * Math.PI / 180,
      GB = 45 * Math.PI / 180;
    class RB extends vB {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(tt, rt, Bt) {
        this.speed = Bt;
        const kt = Math.hypot(tt, rt),
          St = kt > 0 ? Math.acos(Math.min(1, -rt / kt)) : Math.PI;
        this.hold(kt >= .8 && St <= IB, kt >= .5 && St <= GB)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var EB = Bt(4487);

    function tk(tt) {
      return tt.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const rk = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        className: Bt
      } = tt;
      const kt = "round" === (0, EB.Cb)().hudShape;
      return (0, xt.jsx)("svg", {
        className: Bt,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, xt.jsx)("rect", {
          ref: rt,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: kt ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Bk = Bt(1582);

    function kk(tt, rt) {
      const Bt = (0, Nt.useRef)(rt);
      Bt.current = rt;
      const kt = (0, Nt.useRef)(tt);
      kt.current = tt, (0, Nt.useEffect)((() => {
        if (!tt) return;
        const rt = tt => {
            Bt.current(tt)
          },
          kt = () => {
            "hidden" === document.visibilityState && rt({
              cause: "hidden"
            })
          },
          St = () => {
            rt({
              cause: "blur"
            })
          };
        let Nt = window.innerWidth;
        const gt = () => {
            const tt = window.innerWidth !== Nt;
            Nt = window.innerWidth, rt({
              cause: "resize",
              widthChanged: tt
            })
          },
          Lt = (0, Bk.t)((tt => {
            let {
              keepsMovement: Bt
            } = tt;
            rt({
              cause: "unlock",
              keepsMovement: Bt
            })
          }));
        return document.addEventListener("visibilitychange", kt), window.addEventListener("blur", St), window.addEventListener("resize", gt), () => {
          Lt(), document.removeEventListener("visibilitychange", kt), window.removeEventListener("blur", St), window.removeEventListener("resize", gt)
        }
      }), [tt]), (0, Ht.c)("localPlayerAliveSet", (() => {
        kt.current && Bt.current({
          cause: "aliveSet"
        })
      }))
    }

    function Sk(tt, rt) {
      const Bt = (0, Nt.useRef)(null),
        kt = (0, Nt.useRef)(rt);
      return kt.current = rt, (0, Nt.useEffect)((() => {
        if (!tt) return;
        const {
          create: rt,
          elementRef: St,
          ringRef: Nt,
          classPrefix: gt
        } = kt.current, Lt = {
          charging: `${gt}Charging`,
          armed: `${gt}Armed`,
          ready: `${gt}Ready`,
          locked: `${gt}Locked`
        };
        let Yt = null;
        const Dt = rt({
          onPhase: (tt, rt) => {
            const Bt = St.current;
            if (null !== Bt) {
              for (const [rt, kt] of Object.entries(Lt)) Bt.classList.toggle(kt, rt === tt);
              if ("charging" === tt) Yt = tk(Nt.current);
              else if ("idle" === tt) {
                var gt;
                null === (gt = Yt) || void 0 === gt || gt.cancel(), Yt = null
              }
              var Dt, dt;
              if ("armed" === tt && "charging" === rt && kt.current.onArmed(), "ready" === tt && eB.f.play("lockReady"), "locked" === tt) eB.f.play("lockLocked"), null === (Dt = (dt = kt.current).onLocked) || void 0 === Dt || Dt.call(dt);
              "locked" === rt && kt.current.onUnlocked()
            }
          }
        });
        return Bt.current = Dt, () => {
          Dt.cancel(), Bt.current = null
        }
      }), [tt]), kk(tt, (tt => {
        const rt = Bt.current;
        if (null === rt) return;
        const {
          keptBehindMovementPanels: St,
          resizeEnds: Nt
        } = kt.current;
        "unlock" === tt.cause && tt.keepsMovement && St || "resize" === tt.cause && !(Nt && tt.widthChanged) ? rt.suspendArming() : rt.suspend()
      })), Bt
    }
    const Nk = "data-joystick-tap";

    function gk(tt) {
      var rt, Bt;
      const kt = null === (rt = (Bt = tt).closest) || void 0 === rt ? void 0 : rt.call(Bt, `[${Nk}]`);
      return kt instanceof HTMLElement ? kt : null
    }
    class Lk {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var tt, rt;
        return null !== (tt = null === (rt = this.tap) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : null
      }
      land(tt, rt) {
        null === this.tap && (this.tap = {
          key: tt,
          id: rt.identifier,
          x: rt.clientX,
          y: rt.clientY
        }, (0, Or.h)(tt, !0))
      }
      slidFrom(tt) {
        const rt = this.tap,
          Bt = rt ? tt.find((tt => tt.identifier === rt.id)) : void 0;
        return !Bt || Math.hypot(Bt.clientX - rt.x, Bt.clientY - rt.y) <= 12 ? null : (this.end(!1), {
          identifier: rt.id,
          clientX: rt.x,
          clientY: rt.y
        })
      }
      end(tt) {
        const rt = this.tap;
        rt && (this.tap = null, (0, Or.h)(rt.key, !1), tt && rt.key.click())
      }
    }
    var Yk = Bt(4565);

    function Dk(tt, rt, Bt) {
      const kt = function(tt, rt, Bt) {
        const kt = Bt.map((Bt => ({
            left: Math.max(0, Bt.left),
            top: Math.max(0, Bt.top),
            right: Math.min(tt, Bt.right),
            bottom: Math.min(rt, Bt.bottom)
          }))).filter((tt => tt.right > tt.left && tt.bottom > tt.top)),
          St = [...new Set([0, rt, ...kt.flatMap((tt => [tt.top, tt.bottom]))])].sort(((tt, rt) => tt - rt)),
          Nt = [];
        for (let gt = 0; gt < St.length - 1; gt++) {
          const rt = St[gt],
            Bt = St[gt + 1],
            Lt = kt.filter((tt => tt.top <= rt && tt.bottom >= Bt)).map((tt => [tt.left, tt.right])).sort(((tt, rt) => tt[0] - rt[0]));
          let Yt = 0;
          for (const [tt, kt] of Lt) tt > Yt && Nt.push({
            left: Yt,
            top: rt,
            right: tt,
            bottom: Bt
          }), Yt = Math.max(Yt, kt);
          Yt < tt && Nt.push({
            left: Yt,
            top: rt,
            right: tt,
            bottom: Bt
          })
        }
        return Nt
      }(tt, rt, Bt);
      if (0 === kt.length) return 'path("M0 0Z")';
      if (1 === kt.length && 0 === kt[0].left && 0 === kt[0].top && kt[0].right === tt && kt[0].bottom === rt) return "";
      const St = tt => Math.round(10 * tt) / 10;
      return `path("${kt.map((tt=>`M${St(tt.left)} ${St(tt.top)}H${St(tt.right)}V${St(tt.bottom)}H${St(tt.left)}Z`)).join("")}")`
    }

    function dk(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const St = [],
        Nt = 2 * Bt / kt;
      for (let gt = 0; gt < kt; gt++) {
        const kt = rt - Bt + gt * Nt,
          Lt = kt + Nt,
          Yt = Math.min(Math.max(rt, kt), Lt) - rt,
          Dt = Math.sqrt(Math.max(0, Bt * Bt - Yt * Yt));
        St.push({
          left: tt - Dt,
          top: kt,
          right: tt + Dt,
          bottom: Lt
        })
      }
      return St
    }
    var xk = Bt(7888);

    function nk(tt) {
      const rt = tt.getBoundingClientRect(),
        Bt = {
          left: rt.left,
          top: rt.top,
          right: rt.right,
          bottom: rt.bottom
        },
        kt = (0, uB.j)(tt);
      if (kt.whole) return [Bt];
      const St = function(tt) {
          const rt = tt.right - tt.left,
            Bt = tt.bottom - tt.top,
            kt = Math.min(rt, Bt) / 2,
            St = (tt.left + tt.right) / 2,
            Nt = (tt.top + tt.bottom) / 2;
          return rt >= Bt ? [{
            left: tt.left + kt,
            top: tt.top,
            right: tt.right - kt,
            bottom: tt.bottom
          }, ...dk(tt.left + kt, Nt, kt), ...dk(tt.right - kt, Nt, kt)] : [{
            left: tt.left,
            top: tt.top + kt,
            right: tt.right,
            bottom: tt.bottom - kt
          }, ...dk(St, tt.top + kt, kt), ...dk(St, tt.bottom - kt, kt)]
        }(Bt),
        Nt = kt.keyBox;
      if (Nt) {
        const tt = (Bt.left + Bt.right) / 2,
          rt = (Bt.top + Bt.bottom) / 2;
        St.push({
          left: tt - Nt.width / 2,
          top: rt - Nt.height / 2,
          right: tt + Nt.width / 2,
          bottom: rt + Nt.height / 2
        })
      }
      return St
    }

    function Uk(tt) {
      const rt = tt.getBoundingClientRect();
      return 0 === rt.width && 0 === rt.height || "visible" !== getComputedStyle(tt).visibility ? [] : [(0, xk.n)(rt, 44)]
    }

    function Mk(tt, rt) {
      (0, Nt.useEffect)((() => {
        const Bt = tt.current;
        if (!rt || !Bt) return;
        const kt = () => {
          const tt = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            rt = tt.find((tt => tt.classList.contains("TouchInteractHit")));
          rt !== St && (St && Nt.unobserve(St), St = rt, rt && Nt.observe(rt));
          const kt = Array.from(document.querySelectorAll(ir.c)),
            gt = [...tt.flatMap((tt => nk(tt))), ...kt.flatMap(Uk)],
            Lt = function(tt, rt) {
              const Bt = rt.map((rt => ({
                left: rt.left - tt.left,
                top: rt.top - tt.top,
                right: rt.right - tt.left,
                bottom: rt.bottom - tt.top
              })));
              return Dk(Math.ceil(tt.width), Math.ceil(tt.height), Bt)
            }(Bt.getBoundingClientRect(), gt);
          Bt.style.clipPath !== Lt && (Bt.style.clipPath = Lt)
        };
        let St;
        const Nt = new ResizeObserver((() => {
          kt()
        }));
        kt(), Nt.observe(Bt);
        const gt = Bt.closest(".InGameUi"),
          Lt = new MutationObserver(kt);
        gt && Lt.observe(gt, {
          attributes: !0,
          attributeFilter: ["class", nB.k]
        });
        const Yt = [(0, Ut.j)(Wr.c, kt), (0, Ut.j)(ir.w, kt), (0, Ut.j)(ir.g, kt)];
        return () => {
          Nt.disconnect(), Lt.disconnect();
          for (const tt of Yt) tt();
          Bt.style.clipPath = ""
        }
      }), [tt, rt])
    }
    var ik = Bt(7006);

    function Wk(tt) {
      let {
        onMove: rt,
        mode: Bt,
        speedCurve: kt,
        autorun: St = !1,
        keys: gt
      } = tt;
      const Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null),
        Dt = (0, Nt.useRef)(null),
        dt = (0, Nt.useRef)(null),
        nt = (0, Nt.useRef)(null),
        it = (0, Nt.useRef)(null),
        Wt = (0, Nt.useRef)(new Lk).current,
        ft = (0, Nt.useRef)(null),
        Kt = (0, Nt.useRef)(null),
        Xt = (0, Nt.useRef)(null),
        Qt = (0, Nt.useRef)(!1),
        ht = (0, Nt.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: Ot
        } = (0, wt.B)(),
        jt = (0, ik.n)(Bt),
        Pt = (0, Zt.j)(["notchSize"]).notchSize,
        ct = Pt.left,
        bt = (0, Nt.useRef)(16),
        mt = (0, Yk.e)(),
        [yt, Ft, pt] = "pinned" === Bt ? (0, EB.p)("joystick") : (0, EB.K)(mt.hudElements, "joystick"),
        st = "pinned" === Bt ? null : mt.hudSafe,
        Vt = Math.max(ik.h, ik.j * pt);
      Mk(Yt, "pinned" !== Bt);
      const Tt = function(tt, rt, Bt, kt, St) {
        const gt = (0, Nt.useRef)(null),
          Lt = () => {
            clearInterval(gt.current), gt.current = null
          },
          Yt = Sk(tt, {
            create: tt => new RB(tt),
            elementRef: rt,
            ringRef: Bt,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: St,
            onLocked: () => {
              gt.current = setInterval((() => {
                Mt.gameBridge.lookup("dropAhead", null) && (eB.f.play("autorunLedgeStop"), Yt.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Lt(), kt()
            }
          });
        return (0, Nt.useEffect)((() => Lt), []), Yt
      }(St, Dt, ft, (() => {
        Ht(), et()
      }), (() => {
        ut(), null === Xt.current && Tt.current.suspend()
      }));

      function ut() {
        const tt = Dt.current.getBoundingClientRect();
        Xt.current = zB(Kt.current, tt, 80, lB(`.TouchInventoryKey, .TouchSprintKey, ${ir.c}`)), Qt.current = null !== Xt.current && oB(ht.current, Xt.current)
      }

      function Jt() {
        const {
          innerWidth: tt,
          innerHeight: rt
        } = window, Bt = (0, ir.L)(st, tt, rt, (0, ir.O)(Pt, tt, rt), bt.current);
        return {
          left: Bt[3],
          bottom: Bt[2]
        }
      }

      function At() {
        const {
          innerWidth: tt,
          innerHeight: rt
        } = window, Bt = Jt(), kt = ct * tt / 100 + Bt.left, St = Lt.current.offsetHeight || rt, Nt = ((0, Qr.i)(tt, rt) ? ik.f : ik.c) + Bt.bottom;
        return {
          x: Math.min(tt - Vt, Math.max(Vt, kt + ik.g + yt * tt)),
          y: Math.min(St - Vt, Math.max(Vt, St - Nt + Ft * St))
        }
      }

      function qt(tt) {
        Dt.current.style.transform = `translate(${tt.x-Vt}px, ${tt.y-Vt}px)`
      }

      function zt(tt) {
        const rt = Dt.current;
        rt.classList.add("Resting"), rt.classList.remove("AutorunHome"), rt.classList.toggle("Returning", tt), rt.style.display = "fixed_hidden" === Bt ? "none" : "block", qt(At())
      }

      function lt() {
        var tt;
        if (null !== (tt = Tt.current) && void 0 !== tt && tt.locked) {
          const tt = Dt.current;
          tt.classList.remove("Resting", "Returning"), tt.classList.add("AutorunHome"), tt.style.display = "block", qt(At())
        } else zt(!1)
      }
      const ot = (0, Nt.useRef)({
        rehomeFixed: lt,
        release: vt
      });

      function et() {
        jt ? zt("fixed_shown" === Bt) : "floating" === Bt && (Dt.current.style.display = "none"), rt({
          x: 0,
          y: 0
        })
      }

      function Ht() {
        it.current = null, nt.current = null, Dt.current.classList.remove("Held"), dt.current.style.transform = "translate(-50%, -50%)"
      }

      function vt(tt) {
        Ht();
        const Bt = Tt.current;
        tt && null !== Bt && void 0 !== Bt && Bt.lift() ? rt({
          x: 0,
          y: -Bt.lockedSpeed
        }) : (null === Bt || void 0 === Bt || Bt.cancel(), et())
      }

      function It(tt) {
        var rt;
        if (null === (rt = Tt.current) || void 0 === rt || rt.startTouch(), Dt.current.classList.add("Held"), Dt.current.classList.remove(AB), "pinned" === Bt) {
          const tt = Dt.current.getBoundingClientRect();
          nt.current = {
            x: tt.left + tt.width / 2,
            y: tt.top + tt.height / 2
          }
        } else {
          nt.current = {
            x: tt.clientX,
            y: tt.clientY
          }, Dt.current.classList.remove("Resting", "Returning", "AutorunHome"), Dt.current.style.display = "block";
          const rt = Lt.current.getBoundingClientRect();
          qt({
            x: tt.clientX - rt.left,
            y: tt.clientY - rt.top
          }), St && (ht.current = {
            clientX: tt.clientX,
            clientY: tt.clientY
          }, ut())
        }
      }

      function Gt(tt) {
        const Bt = Wt.slidFrom(Array.from(tt.touches));
        Bt && null === it.current && (it.current = Bt.identifier, It(Bt));
        const St = Array.from(tt.touches).find((tt => tt.identifier === it.current));
        if (null === nt.current || null === it.current || (0, nr.D)(St)) return;
        const Nt = Tt.current,
          gt = St.clientX - nt.current.x,
          Lt = St.clientY - nt.current.y,
          Yt = Math.hypot(gt, Lt),
          Dt = Yt > 0 ? Math.min(1, Vt / Yt) : 0,
          xt = gt * Dt,
          Ut = Lt * Dt,
          Mt = Math.hypot(xt, Ut) / Vt,
          ft = kt && Mt > 0 ? kt(Mt) / Mt : 1;
        dt.current.style.transform = `translate(calc(-50% + ${xt}px), calc(-50% + ${Ut}px))`;
        const Kt = xt / Vt,
          Zt = Ut / Vt;
        if (rt({
            x: Kt * ft,
            y: Zt * ft
          }), null !== Nt && null !== Xt.current) {
          Nt.move(Kt, Zt, Mt * ft), ht.current = {
            clientX: St.clientX,
            clientY: St.clientY
          };
          const tt = Qt.current;
          Qt.current = oB(St, Xt.current), Qt.current !== tt && Nt.target(Qt.current)
        }
      }
      return ot.current = {
          rehomeFixed: lt,
          release: vt
        }, (0, Nt.useLayoutEffect)((() => {
          if (!jt) return;
          const tt = () => {
            bt.current = (0, ir.R)(document)
          };
          tt(), null === it.current && ot.current.rehomeFixed();
          const rt = () => {
              tt(), null === it.current && ot.current.rehomeFixed()
            },
            Bt = new ResizeObserver(rt);
          Bt.observe(Lt.current);
          const kt = (0, Ut.j)(ir.g, rt),
            St = Dt.current;
          return () => {
            Bt.disconnect(), kt(), St.classList.remove("Resting", "Returning", "AutorunHome"), null === it.current && (St.style.display = "", St.style.transform = "")
          }
        }), [jt, Bt, Pt, yt, Ft, Vt, st]),
        function(tt, rt, Bt) {
          (0, Nt.useLayoutEffect)((() => {
            const kt = tt.current;
            if (kt.classList.toggle(AB, "floating" === rt && "" === kt.style.display), "floating" !== rt) return;
            const St = document.documentElement.style;
            return St.setProperty(qB, 2 * Bt + "px"), () => {
              St.removeProperty(qB)
            }
          }), [tt, rt, Bt])
        }(Dt, Bt, Vt), (0, Nt.useEffect)((() => {
          const tt = (tt, rt) => void 0 === rt || null === rt || Array.from(tt.touches).some((tt => tt.identifier === rt)) ? null : {
              lifted: "touchend" === tt.type && Array.from(tt.changedTouches).some((tt => tt.identifier === rt))
            },
            rt = rt => {
              const Bt = tt(rt, it.current);
              Bt && ot.current.release(Bt.lifted);
              const kt = tt(rt, Wt.touchId);
              kt && Wt.end(kt.lifted)
            },
            Bt = () => {
              null !== it.current && ot.current.release(!1), Wt.end(!1)
            },
            kt = () => {
              "hidden" === document.visibilityState && Bt()
            };
          document.addEventListener("touchstart", rt, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", rt, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", rt, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", rt, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Bt), document.addEventListener("visibilitychange", kt);
          const St = (0, Bk.t)((tt => {
            let {
              keepsMovement: rt
            } = tt;
            rt || Bt()
          }));
          return () => {
            St(), document.removeEventListener("touchstart", rt, {
              capture: !0
            }), document.removeEventListener("touchmove", rt, {
              capture: !0
            }), document.removeEventListener("touchend", rt, {
              capture: !0
            }), document.removeEventListener("touchcancel", rt, {
              capture: !0
            }), window.removeEventListener("blur", Bt), document.removeEventListener("visibilitychange", kt)
          }
        }), []), (0, Nt.useEffect)((() => {
          const tt = Lt.current,
            rt = tt => {
              tt.preventDefault()
            };
          return tt.addEventListener("touchstart", rt, {
            passive: !1
          }), () => {
            tt.removeEventListener("touchstart", rt)
          }
        }), []), (0, xt.jsxs)("div", {
          ref: Lt,
          className: "JoystickZone",
          style: jt && (yt > 0 || pt > 1 || Jt().left > 0) ? {
            width: `max(35vw, calc(${ct+100*yt}vw + ${Jt().left+ik.g+Vt+24}px))`
          } : void 0,
          onTouchStart: function(tt) {
            const rt = Array.from(tt.changedTouches).filter((tt => {
              var rt;
              return null === (rt = Lt.current) || void 0 === rt ? void 0 : rt.contains(tt.target)
            }));
            for (const kt of rt) {
              const tt = gk(kt.target);
              tt && Wt.land(tt, kt)
            }
            const Bt = rt.find((tt => null === gk(tt.target)));
            Bt && null === it.current && (it.current = Bt.identifier, It(Bt), Gt(tt))
          },
          onTouchMove: Gt,
          children: [(0, xt.jsx)("div", {
            ref: Yt,
            className: "JoystickTouchLayer"
          }), (0, xt.jsxs)("div", {
            ref: Dt,
            className: "Joystick",
            style: {
              width: 2 * Vt + "px",
              height: 2 * Vt + "px",
              transform: "pinned" === Bt ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, xt.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * Vt + "px",
                height: 2 * Vt + "px"
              }
            }), St && (0, xt.jsxs)(xt.Fragment, {
              children: [(0, xt.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, xt.jsx)("circle", {
                  ref: ft,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, xt.jsxs)("div", {
                ref: Kt,
                className: "AutorunTarget",
                children: [(0, xt.jsx)(Ct.b, {
                  name: "lock"
                }), Ot("settingsMenu:autoRun")]
              })]
            }), (0, xt.jsx)("div", {
              ref: dt,
              className: "JoystickKnob",
              style: {
                width: `${Vt}px`,
                height: `${Vt}px`
              }
            })]
          }), gt]
        })
    }
    const fk = .35,
      Kk = .22;

    function Zk(tt) {
      if (tt < .1) return 0;
      if (tt < fk) {
        const rt = (tt - .1) / (fk - .1);
        return .06 + .16 * rt * rt
      }
      return tt < .85 ? Kk + .78 * (tt - fk) / .5 : 1
    }
    var Xk = Bt(42429);
    class Qk extends vB {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(tt, rt) {
        this.start = {
          x: tt,
          y: rt
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(tt, rt, Bt) {
        const kt = Math.hypot(tt - this.start.x, rt - this.start.y) <= 12;
        this.moved ||= !kt;
        const St = null !== Bt && rt < this.start.y - 12 && oB({
          clientX: tt,
          clientY: rt
        }, Bt);
        this.hold(!this.moved, kt || St)
      }
    }
    var wk = Bt(42435);

    function hk(tt, rt) {
      return null === rt ? null : MB(tt.nativeEvent.changedTouches, rt.id)
    }

    function Ok(tt) {
      let {
        lockable: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), kt = (0, Nt.useRef)(!1);
      (0, Xk.r)(VB.p.Jump, kt);
      const St = (0, Nt.useRef)(null),
        gt = (0, Nt.useRef)(null),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null),
        Dt = (0, Nt.useRef)(null),
        dt = (0, Nt.useRef)(null),
        nt = (0, Nt.useRef)(!1),
        Ut = (tt, rt) => {
          kt.current = tt, (0, TB.u)(VB.p.Jump, tt, rt)
        },
        Mt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          kt.current && (St.current && (0, Or.h)(St.current, !1), Ut(!1, tt))
        },
        it = Sk(rt, {
          create: tt => new Qk(tt),
          elementRef: St,
          ringRef: gt,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const tt = St.current.getBoundingClientRect(),
              rt = Lt.current.parentElement,
              Bt = rt.getBoundingClientRect(),
              kt = {
                left: Bt.left + rt.clientLeft,
                top: Bt.top + rt.clientTop,
                right: Bt.right - rt.clientLeft,
                bottom: Bt.bottom - rt.clientTop
              };
            if (Dt.current = zB(Lt.current, kt, 16, lB(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${ir.c}`)), null === Dt.current) return void it.current.suspend();
            const Nt = Dt.current;
            dt.current = {
              left: Math.min(tt.left, Nt.left),
              top: Nt.top,
              right: Math.max(tt.right, Nt.right),
              bottom: tt.bottom
            }, nt.current = null !== Yt.current && oB({
              clientX: Yt.current.x,
              clientY: Yt.current.y
            }, Nt)
          },
          onUnlocked: () => {
            null === Yt.current && Mt()
          }
        }),
        Wt = tt => {
          var rt;
          Yt.current = null, null === (rt = it.current) || void 0 === rt || rt.cancel(), Mt(tt)
        },
        ft = (0, wk.e)((() => {
          Wt()
        })),
        Kt = tt => {
          const rt = Yt.current;
          var Bt;
          return null === rt ? null !== (Bt = it.current) && void 0 !== Bt && Bt.locked ? null : "lifted" : hk(tt, rt) ? "lifted" : iB(tt.nativeEvent.touches, rt.id) ? null : "dropped"
        };
      return (0, xt.jsxs)(Xk.b, {
        ref: St,
        slot: Xk.d.Jump,
        className: "JumpKey",
        onTouchStart: tt => {
          ft.onTouchStart(tt), (0, Or.h)(tt.currentTarget, !0), null === Yt.current || iB(tt.nativeEvent.touches, Yt.current.id) || Wt();
          const rt = tt.changedTouches[0];
          var Bt;
          null === Yt.current && rt && (Yt.current = {
            id: rt.identifier,
            x: rt.clientX,
            y: rt.clientY
          }, null === (Bt = it.current) || void 0 === Bt || Bt.press(rt.clientX, rt.clientY));
          kt.current || Ut(!0, tt.nativeEvent)
        },
        onTouchMove: tt => {
          const rt = Yt.current,
            Bt = hk(tt, rt);
          if (!Bt) return;
          const kt = it.current;
          if (null === kt || void 0 === kt || kt.move(Bt.clientX, Bt.clientY, dt.current), null !== kt && void 0 !== kt && kt.offered) {
            const tt = oB(Bt, Dt.current);
            tt !== nt.current && (nt.current = tt, kt.target(tt))
          }
          rt.x = Bt.clientX, rt.y = Bt.clientY
        },
        onTouchEnd: tt => {
          var rt;
          ft.onTouchEnd(tt);
          const Bt = Kt(tt);
          null !== Bt && ("dropped" !== Bt ? (Yt.current = null, null !== (rt = it.current) && void 0 !== rt && rt.lift() ? (0, Or.h)(tt.currentTarget, !1) : Mt(tt.nativeEvent)) : Wt(tt.nativeEvent))
        },
        onTouchCancel: tt => {
          ft.onTouchCancel(tt), null !== Kt(tt) && Wt(tt.nativeEvent)
        },
        children: [(0, xt.jsx)(Ct.b, {
          name: "arrow-up-from-line"
        }), rt && (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, xt.jsx)(Ct.b, {
              name: "lock"
            })
          }), (0, xt.jsx)(rk, {
            ref: gt,
            className: "JumpLockRing"
          }), (0, xt.jsxs)("div", {
            ref: Lt,
            className: "JumpLockTarget",
            children: [(0, xt.jsx)(Ct.b, {
              name: "lock"
            }), Bt("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var jk = Bt(2233);

    function Pk(tt) {
      let {
        hidden: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), kt = (0, Xt.n)("useInventory"), St = (0, Nt.useRef)(null), gt = (0, Nt.useRef)(null), Lt = (0, Nt.useRef)(null), Yt = () => {
        var tt;
        const rt = Lt.current;
        null !== rt && (Lt.current = null, clearTimeout(rt.timer), rt.ring.cancel(), rt.stopWatching(), null === (tt = St.current) || void 0 === tt || tt.classList.remove("DropKeyCharging"))
      }, Dt = () => {
        Yt(), St.current && (0, Or.h)(St.current, !1)
      }, dt = tt => {
        null !== Lt.current && Lt.current.pointerId !== tt.pointerId || Dt()
      };
      (0, Ht.c)("hotbarSlotRequested", Yt), (0, Ht.c)("hotbarScrolled", Yt);
      const nt = !1 !== kt;
      kk(nt, Dt), (0, Nt.useEffect)((() => {
        !rt && nt || Dt()
      }), [rt, nt]), (0, Nt.useEffect)((() => Yt), []);
      const Ut = (0, wk.e)(Dt, {
        pressesOnPointerDown: !0
      });
      return nt ? (0, xt.jsxs)(Xk.b, {
        ref: St,
        slot: Xk.d.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Bt("touchKeys:drop"),
        ...Ut,
        onPointerDown: tt => {
          (0, Or.h)(tt.currentTarget, !0), "touch" !== tt.pointerType && (0, jk.c)(tt.currentTarget, tt.pointerId), Yt();
          const rt = tt.nativeEvent;
          if (!(0, TB.g)(VB.p.Drop, rt)) return;
          tt.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Bt
          } = rt, kt = tt => {
            tt.pointerId !== Bt && Dt()
          };
          window.addEventListener("pointerdown", kt, {
            capture: !0
          });
          let St = () => {};
          if (null === Mt.gameBridge.untilState("hotbar")) {
            const tt = Mt.gameBridge.latest("hotbar").selectedSlot;
            St = Mt.gameBridge.subscribe("hotbar", (rt => {
              rt.selectedSlot !== tt && Dt()
            }))
          }
          const {
            isTrusted: Nt
          } = rt;
          Lt.current = {
            pointerId: Bt,
            ring: tk(gt.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", kt, {
                capture: !0
              }), St()
            },
            timer: setTimeout((() => {
              Yt(), (0, TB.g)(VB.p.DropStack, {
                isTrusted: Nt,
                timeStamp: performance.now()
              }) && eB.f.play("lockLocked")
            }), HB)
          }
        },
        onPointerUp: dt,
        onPointerCancel: dt,
        onPointerMove: tt => {
          null !== Lt.current && (Lt.current.pointerId !== tt.pointerId || oB(tt, tt.currentTarget.getBoundingClientRect()) || Dt())
        },
        children: [(0, xt.jsx)(Ct.b, {
          name: "hand-holding-box"
        }), (0, xt.jsx)(rk, {
          ref: gt,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var ck = Bt(13322);

    function bk(tt) {
      let {
        atHome: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), kt = (0, ck.i)((0, Xt.n)("runningSpeed"), (0, Xt.n)("walkingSpeed")), St = (0, EB.z)((0, Yk.e)().hudElements, "sprint"), gt = (0, Dt.g)(ck.b, (0, ck.d)()), Yt = (0, yr.e)();
      return (0, Nt.useEffect)((() => {
        kt && !St || (0, ck.e)(!0)
      }), [kt, St]), (0, Nt.useEffect)((() => () => {
        (0, ck.e)(!0)
      }), []), !kt || Yt ? null : (0, xt.jsx)("div", {
        className: Lt()("TouchSprintHit", {
          AtHome: rt
        }),
        role: "switch",
        "aria-checked": gt,
        "aria-label": Bt("touchKeys:sprint"),
        [Nk]: "",
        onClick: () => {
          (0, ck.e)(!(0, ck.d)())
        },
        children: (0, xt.jsx)("div", {
          className: Lt()("TouchKey TouchSprintKey", {
            Lit: gt
          }),
          children: (0, xt.jsx)(Ct.b, {
            name: gt ? "person-running" : "person-walking"
          })
        })
      })
    }
    const mk = new WeakMap;
    class yk {
      constructor(tt) {
        this.zones = tt, this.followed = new Map, this.onStart = tt => {
          if (this.releaseMissing(tt.touches), tt.target instanceof HTMLCanvasElement)
            for (let Bt = 0; Bt < tt.changedTouches.length; Bt++) {
              var rt;
              const {
                identifier: kt,
                clientX: St,
                clientY: Nt
              } = tt.changedTouches[Bt];
              this.release(kt);
              const gt = this.zones.hitZone(St, Nt);
              if (!gt) continue;
              const {
                key: Lt
              } = gt;
              null === (rt = mk.get(Lt)) || void 0 === rt || rt.cancel();
              const Yt = {
                hit: gt.element,
                key: Lt,
                x: gt.x,
                y: gt.y,
                reach: .6 * gt.radius
              };
              this.followed.set(kt, Yt), (0, Or.h)(gt.element, !0), Fk(Yt, St, Nt)
            }
        }, this.onMove = tt => {
          this.releaseMissing(tt.touches);
          for (let rt = 0; rt < tt.changedTouches.length; rt++) {
            const {
              identifier: Bt,
              clientX: kt,
              clientY: St
            } = tt.changedTouches[rt], Nt = this.followed.get(Bt);
            Nt && Fk(Nt, kt, St)
          }
        }, this.onEnd = tt => {
          for (let rt = 0; rt < tt.changedTouches.length; rt++) this.release(tt.changedTouches[rt].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const tt = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, tt), document.addEventListener("touchmove", this.onMove, tt), document.addEventListener("touchend", this.onEnd, tt), document.addEventListener("touchcancel", this.onEnd, tt), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(tt) {
        for (const rt of [...this.followed.keys()]) iB(tt, rt) || this.release(rt)
      }
      releaseAll() {
        for (const tt of [...this.followed.keys()]) this.release(tt)
      }
      release(tt) {
        const rt = this.followed.get(tt);
        if (!rt) return;
        this.followed.delete(tt);
        for (const St of this.followed.values())
          if (St.key === rt.key) return;
        (0, Or.h)(rt.hit, !1);
        const {
          key: Bt
        } = rt, kt = Bt.style.translate;
        Bt.style.translate = "", kt && mk.set(Bt, Bt.animate({
          translate: [kt, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Fk(tt, rt, Bt) {
      let {
        key: kt,
        x: St,
        y: Nt,
        reach: gt
      } = tt;
      const Lt = rt - St,
        Yt = Bt - Nt,
        Dt = Math.min(1, gt / (Math.hypot(Lt, Yt) || 1));
      kt.style.translate = `${Lt*Dt}px ${Yt*Dt}px`
    }
    var pk = Bt(1781);
    const ak = "threeFingerHintShown",
      sk = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Ck = 0,
      Vk = !1;

    function Tk() {
      const tt = new Set;
      let rt = -1 / 0,
        Bt = -1 / 0,
        kt = null,
        Nt = 0;
      const gt = () => {
          tt.clear()
        },
        Lt = gt => {
          if (gt.touches.length > 0) return;
          for (let rt = 0; rt < gt.changedTouches.length; rt++) tt.add(gt.changedTouches[rt].identifier);
          const Lt = tt.size;
          if (Lt < 3 || !(0, Bk.D)()) return;
          if (Nt = Lt, null !== kt) return;
          const Yt = performance.now(),
            Dt = rt >= Yt - 200;
          kt = setTimeout((() => {
            if (kt = null, !(0, Bk.D)()) return;
            const tt = Bt >= Yt - 200 || document.hidden;
            ! function(tt, rt) {
              var Bt;
              const kt = (0, SB.getOperatingSystem)();
              Ck < 5 && (Ck++, (0, St.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === rt ? `${kt}:${tt}` : `${kt}:${tt}:${rt}`
              })), null === rt && (Vk || !0 === Qt.i.getItem(ak) || (Vk = !0, Qt.i.setItem(ak, !0), pk.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Bt = sk[kt]) && void 0 !== Bt ? Bt : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Nt, tt ? "hide" : Dt ? "blur" : null)
          }), 500)
        },
        Yt = () => {
          Bt = performance.now()
        },
        Dt = () => {
          rt = performance.now()
        },
        dt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", gt, dt), document.addEventListener("touchcancel", Lt, dt), document.addEventListener("visibilitychange", Yt), window.addEventListener("blur", Dt), window.addEventListener("resize", Yt), window.addEventListener("orientationchange", Yt), () => {
        document.removeEventListener("touchstart", gt, dt), document.removeEventListener("touchcancel", Lt, dt), document.removeEventListener("visibilitychange", Yt), window.removeEventListener("blur", Dt), window.removeEventListener("resize", Yt), window.removeEventListener("orientationchange", Yt), null !== kt && clearTimeout(kt)
      }
    }
    var uk = Bt(42442);
    const Jk = () => {
      const tt = (0, mr.j)(),
        rt = (0, Gt.B)(),
        Bt = (0, zt.g)();
      return tt || rt || Bt
    };

    function Ak(tt) {
      (0, uB.n)(tt.x, tt.y), 0 === tt.x && 0 === tt.y || Ut.g.Fx("stickMoved")
    }
    const qk = (0, Nt.memo)((function() {
        const tt = Jk(),
          rt = (0, yr.e)(),
          {
            joystickMode: Bt,
            touchSpeedCurve: kt,
            autorun: St
          } = (0, Zt.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Nt.useEffect)((() => ((0, JB.g)(VB.r.TouchControls, VB.r.TouchControls), () => {
          (0, JB.g)(VB.r.TouchControls, 0), (0, uB.n)(0, 0)
        })), []), (0, Nt.useEffect)(Tk, []), (0, xt.jsx)("div", {
          className: Lt()("TouchMovementWrapper", {
            Hidden: tt,
            UnderInventory: rt
          }),
          "data-camera-keeper": "",
          children: (0, xt.jsx)(Wk, {
            onMove: Ak,
            mode: Bt,
            speedCurve: kt ? Zk : void 0,
            autorun: St,
            keys: (0, xt.jsx)(bk, {
              atHome: !(0, ik.n)(Bt)
            })
          })
        })
      })),
      zk = (0, Nt.memo)((function() {
        const tt = Jk(),
          rt = (0, yr.e)(),
          Bt = tt || rt,
          {
            clientEscMenuOptions: kt
          } = (0, Zt.j)(["clientEscMenuOptions"]),
          St = kt.touchActionButtons;
        (0, Nt.useEffect)((() => new yk(uB.k).start()), []), (0, Nt.useEffect)((() => {
          Ut.g.Fx(Wr.c)
        }), [Bt]);
        const gt = (0, Nt.useRef)(null),
          Yt = (0, Xr.h)(St, gt);
        return (0, xt.jsxs)("div", {
          ref: gt,
          className: Lt()("TouchComponentsButtons", {
            Hidden: Bt
          }),
          "data-camera-keeper": "",
          children: [(0, xt.jsx)(Ok, {
            lockable: kt.jumpLock && !Bt
          }), (0, xt.jsx)(kS, {
            hidden: Bt,
            actionButtons: St,
            contextSlots: Yt
          }), (0, xt.jsx)(lk, {}), (0, xt.jsx)(ek, {}), (0, xt.jsx)(Pk, {
            hidden: Bt
          })]
        })
      }));

    function lk() {
      const tt = (0, Xt.n)("canCrouch"),
        rt = (0, Ht.h)("crouching"),
        {
          keyRef: Bt,
          handlers: kt
        } = (0, Xk.o)(VB.p.Crouch, !1 !== tt),
        St = (0, uk.i)();
      return !1 === tt ? null : (0, xt.jsx)(Xk.b, {
        ref: Bt,
        slot: Xk.d.Crouch,
        className: Lt()("CrouchKey", {
          CrouchKeyHinted: St
        }),
        lit: rt,
        ...kt,
        children: (0, xt.jsx)(Ct.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function ek() {
      const {
        t: tt
      } = (0, wt.B)(), rt = (0, Xt.n)("canUseZoomKey"), {
        keyRef: Bt,
        handlers: kt
      } = (0, Xk.o)(VB.p.Zoom, !1 !== rt);
      return !1 === rt ? null : (0, xt.jsx)(Xk.b, {
        ref: Bt,
        slot: Xk.d.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": tt("touchKeys:zoom"),
        ...kt,
        children: (0, xt.jsx)(Ct.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Hk = [{
        icon: "arrows-rotate"
      }],
      vk = [{
        icon: "Arrow"
      }],
      Ik = [{
        icon: "crosshairs"
      }],
      Gk = [{
        icon: "swords"
      }],
      Rk = [{
        icon: "hand-back-point-up"
      }],
      Ek = [{
        icon: "Firecracker"
      }];

    function tS(tt, rt, Bt, kt) {
      return {
        id: JSON.stringify(rt),
        render: St => (0, xt.jsx)(SS, {
          code: tt,
          slot: St,
          icon: rt,
          label: kt,
          hidden: Bt
        })
      }
    }

    function rS(tt, rt) {
      return {
        id: "fly",
        render: Bt => (0, xt.jsx)(BS, {
          slot: Bt,
          flying: tt,
          label: rt
        })
      }
    }

    function BS(tt) {
      let {
        slot: rt,
        flying: Bt,
        label: kt
      } = tt;
      return (0, xt.jsx)(Xk.b, {
        slot: rt,
        className: "FlyKey",
        lit: Bt,
        label: kt,
        ...(0, Xk.k)(((tt, rt) => {
          (0, TB.u)(VB.p.Fly, tt, rt)
        })),
        children: (0, xt.jsx)(Ct.b, {
          name: "feather-pointed"
        })
      })
    }

    function kS(tt) {
      var rt, Bt, kt, St, Nt, gt;
      let {
        hidden: Lt,
        actionButtons: Yt,
        contextSlots: Dt
      } = tt;
      const {
        t: dt
      } = (0, wt.B)(), {
        gun: nt,
        aimable: Ut,
        chargeName: Mt,
        dashName: it
      } = (0, Ht.h)("heldItemAim"), Wt = (0, Ht.h)("gliderBoostFuel"), {
        canFly: ft,
        flying: Kt
      } = (0, Ht.h)("flight"), Zt = (0, Xt.n)("touchscreenActionButton"), Qt = (0, EB.z)((0, Yk.e)().hudElements, "extra"), ht = nt ? Hk : Zt, Ot = Ut ? {
        icon: vk,
        label: dt("touchKeys:aim")
      } : null, jt = null !== Mt ? {
        icon: [{
          icon: Mt
        }]
      } : null, Pt = null !== it ? {
        icon: [{
          icon: it
        }],
        label: dt("touchKeys:dash"),
        zone: uB.d.Use
      } : null, ct = nt && Ot ? {
        icon: Gk,
        label: dt("touchKeys:fire")
      } : null, bt = null !== (rt = null !== (Bt = null !== ct && void 0 !== ct ? ct : Ot) && void 0 !== Bt ? Bt : jt) && void 0 !== rt ? rt : Pt, mt = null !== (kt = null === (St = null !== (Nt = null !== jt && void 0 !== jt ? jt : Ot) && void 0 !== Nt ? Nt : Pt) || void 0 === St ? void 0 : St.icon) && void 0 !== kt ? kt : Rk, yt = [!Yt && bt ? tS(null !== (gt = bt.zone) && void 0 !== gt ? gt : uB.d.Action2, bt.icon, Lt, bt.label) : null, nt ? tS(uB.d.Action3, Ik, Lt, dt("touchKeys:scope")) : null, ft ? rS(Kt, dt("touchKeys:fly")) : null];
      return (0, xt.jsxs)(xt.Fragment, {
        children: [ht && (0, xt.jsx)(SS, {
          code: uB.d.Action1,
          slot: Xk.d.Game,
          icon: ht,
          label: nt ? dt("touchKeys:reload") : void 0,
          hidden: Lt
        }, JSON.stringify(ht)), Yt && (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)(SS, {
            code: uB.d.Attack,
            slot: Xk.d.Attack,
            icon: Gk,
            name: dt("touchKeys:attack"),
            hidden: Lt
          }), (!nt || Qt) && (0, xt.jsx)(SS, {
            code: uB.d.Use,
            slot: Xk.d.Use,
            icon: mt,
            name: dt("touchKeys:use"),
            hidden: Lt
          })]
        }), (0, Xk.h)(yt, Dt), Wt > 0 && (0, xt.jsx)(SS, {
          code: uB.d.Boost,
          slot: Xk.d.Context,
          className: "BoostKey",
          icon: Ek,
          label: dt("touchKeys:boost", {
            fuel: Wt > 99 ? "99+" : Wt
          }),
          hidden: Lt
        })]
      })
    }

    function SS(tt) {
      let {
        code: rt,
        slot: Bt,
        icon: kt,
        label: St,
        name: Nt,
        hidden: gt,
        className: Yt
      } = tt;
      const Dt = (0, Xk.u)(rt, gt);
      return (0, xt.jsx)(Xk.b, {
        ref: Dt,
        slot: Bt,
        className: Lt()("TouchActionKey", Yt),
        canvasZone: !0,
        label: St,
        role: void 0 !== Nt ? "img" : void 0,
        "aria-label": Nt,
        children: (0, xt.jsx)(dt.c, {
          text: kt
        })
      })
    }
    var NS = Bt(3885),
      gS = Bt(1108),
      LS = Bt(42348),
      YS = Bt(1382),
      DS = Bt.n(YS);

    function dS(tt) {
      return "string" === typeof tt ? tt : "str" in tt && "string" === typeof tt.str ? tt.str : null
    }

    function xS(tt) {
      let rt = null,
        Bt = !1;
      for (let Nt = 0; Nt < tt.length; Nt++) {
        const gt = dS(tt[Nt]);
        if (null === gt) continue;
        const Lt = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(gt);
        if (null !== rt || null === Lt && /\d/.test(gt)) return null;
        if (null !== Lt && (Bt || Lt[1].includes("+"))) {
          var kt, St;
          const tt = null !== (kt = null === (St = Lt[3]) || void 0 === St ? void 0 : St.length) && void 0 !== kt ? kt : 0;
          rt = {
            part: Nt,
            before: Lt[1],
            amount: Number(0 === tt ? Lt[2] : `${Lt[2]}.${Lt[3]}`),
            decimals: tt
          }
        }
        Bt ||= gt.includes("+")
      }
      return rt
    }

    function nS(tt) {
      return "string" === typeof tt ? "" : {
        ...tt,
        str: ""
      }
    }

    function US(tt, rt) {
      const Bt = xS(tt),
        kt = xS(rt);
      if (null === Bt || null === kt || tt.length !== rt.length || Bt.part !== kt.part || Bt.before !== kt.before) return null;
      if (!tt.every(((tt, kt) => kt === Bt.part ? DS()(nS(tt), nS(rt[kt])) : DS()(tt, rt[kt])))) return null;
      const St = Math.max(Bt.decimals, kt.decimals);
      if (St > 20) return null;
      const Nt = (Bt.amount + kt.amount).toFixed(St);
      if (Number(Nt) > Number.MAX_SAFE_INTEGER) return null;
      const gt = `${Bt.before}${0===St?Nt:Nt.replace(/\.?0+$/,"")} XP`;
      return tt.map(((tt, rt) => rt !== Bt.part ? tt : "string" === typeof tt ? gt : {
        ...tt,
        str: gt
      }))
    }

    function MS(tt) {
      return null !== xS(tt)
    }
    const iS = (0, Nt.memo)((function() {
      (0, Pt.b)();
      const tt = (0, Nt.useRef)([]),
        rt = (0, ut.e)(),
        Bt = (0, Nt.useRef)(0),
        kt = (0, Nt.useRef)(0),
        St = (0, Nt.useRef)([]),
        gt = (0, Nt.useRef)(null);

      function Lt(rt) {
        tt.current = tt.current.filter((tt => tt.id !== rt))
      }

      function Yt(Bt, kt, St, Nt, gt) {
        if (gt && MS(Bt)) {
          const rt = tt.current.filter((tt => tt.isMessage && MS(tt.content)));
          rt.length >= 6 && (clearTimeout(rt[0].removeTimeout), Lt(rt[0].id))
        }
        const Yt = (0, gS.e)(),
          Dt = setTimeout((() => {
            Lt(Yt), rt()
          }), Nt);
        Mt.gameBridge.send("recordFlyingMiddleText", {
          content: Bt,
          sS: kt,
          angle: St,
          CS: Nt
        }), tt.current.push({
          id: Yt,
          content: Bt,
          sS: kt,
          CS: Nt,
          removeTimeout: Dt,
          angle: St,
          isMessage: gt
        }), rt()
      }
      return (0, Ht.c)("shotDamageToShow", (tt => {
        let {
          damage: rt,
          wasCrit: Bt,
          distance: kt
        } = tt;
        const St = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Yt(Bt ? [{
          str: rt.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [rt.toString()], kt, St, 1e3, !1)
      })), (0, Dt.e)("flyingMiddleMessage", (tt => {
        let {
          content: rt,
          sS: Nt,
          CS: Lt
        } = tt, Dt = !1;
        for (let Bt = St.current.length - 1; Bt >= 0 && !Dt; Bt--) {
          const tt = St.current[Bt],
            kt = tt.sS === Nt && tt.CS === Lt ? US(tt.content, rt) : null;
          null !== kt && (tt.content = kt, Dt = !0)
        }
        Dt || St.current.push({
          content: rt,
          sS: Nt,
          CS: Lt
        });
        const dt = () => {
          const {
            content: tt,
            sS: rt,
            CS: Nt
          } = St.current.shift(), gt = function(tt) {
            const rt = -Math.PI / 4,
              Bt = Math.PI / 4,
              kt = Bt - rt,
              St = (1 + Math.sqrt(5)) / 2,
              Nt = 2 * Math.PI / (St * St);
            let gt = tt + Nt;
            for (; gt > Bt;) gt -= kt;
            for (; gt < rt;) gt += kt;
            const Lt = Math.PI / 6;
            if (Math.abs(gt - tt) < Lt) {
              gt = tt + (Math.sign(gt - tt) || 1) * Lt, gt > Bt && (gt = tt - Lt), gt < rt && (gt = tt + Lt)
            }
            return gt
          }(kt.current);
          kt.current = gt, Bt.current = Date.now(), Yt(tt, rt, gt, Nt, !0)
        };
        if (!gt.current) {
          const tt = () => {
            St.current.length > 0 && dt(), 0 === St.current.length && (clearInterval(gt.current), gt.current = null)
          };
          gt.current = setInterval(tt, 200), Bt.current + 200 < Date.now() && tt()
        }
        for (; St.current.length > 4;) dt()
      })), (0, Dt.e)("forceFlyingMiddleMessage", (tt => {
        let {
          content: rt,
          sS: Bt,
          angle: kt,
          CS: St
        } = tt;
        Yt(rt, Bt, kt, St, !0)
      })), (0, Nt.useEffect)((() => () => {
        clearInterval(gt.current), gt.current = null;
        for (const rt of tt.current) clearTimeout(rt.removeTimeout)
      }), []), (0, LS.h)(tt.current.some((tt => tt.isMessage))), (0, xt.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: tt.current.map((tt => {
          const {
            id: rt,
            content: Bt,
            sS: kt,
            CS: St,
            angle: Nt
          } = tt;
          return tt.pos || (tt.pos = function(tt, rt) {
            const Bt = 50 / (tt ** .7 * .35);
            return {
              x: Bt * Math.sin(rt),
              y: -Bt * Math.cos(rt)
            }
          }(kt, Nt)), (0, xt.jsx)(WS, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: St,
            enterActiveStyle: {
              transform: `translate(${tt.pos.x}vw, ${tt.pos.y}vh)`,
              transition: `transform ${St}ms ease-out`
            },
            children: (0, xt.jsx)("div", {
              children: (0, xt.jsx)(dt.c, {
                text: Bt
              })
            })
          }, rt)
        }))
      })
    }));

    function WS(tt) {
      let {
        children: rt,
        className: Bt,
        classNames: kt,
        timeout: St,
        enterActiveStyle: gt
      } = tt;
      const [Lt, Yt] = (0, Nt.useState)(!1), [Dt, dt] = (0, Nt.useState)(!1), nt = (0, Nt.useRef)(null);
      return (0, Nt.useEffect)((() => {
        Yt(!0)
      }), []), (0, xt.jsx)(NS.c, {
        className: Bt,
        classNames: kt || Bt,
        in: Lt,
        timeout: St,
        nodeRef: nt,
        onEntering: () => {
          dt(!0)
        },
        children: (0, Nt.cloneElement)(rt, {
          ref: nt,
          style: Dt && gt || void 0
        })
      })
    }
    var fS = Bt(42447);

    function KS() {
      var tt, rt;
      const Bt = (0, Ht.h)("health"),
        kt = null !== (tt = null === (rt = (0, Xt.n)("_spectatorHud")) || void 0 === rt ? void 0 : rt.watchingId) && void 0 !== tt ? tt : null;
      return (0, xt.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, xt.jsx)(fS.e, {
          placement: "statBars"
        }), (0, xt.jsx)(ZS, {
          actualValue: Bt.shield,
          maxValue: Bt.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, xt.jsx)(ZS, {
          actualValue: Bt.health,
          maxValue: Bt.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (St = Bt.health, Nt = Bt.maxHealth, null !== St && null !== Nt && Nt > 0 && St > 0 && Math.ceil(St) < .2 * Nt && (0, xt.jsx)(XS, {
            health: Bt.health
          }, null !== kt && void 0 !== kt ? kt : ""))
        })]
      });
      var St, Nt
    }

    function ZS(tt) {
      let {
        actualValue: rt,
        maxValue: Bt,
        hideAtValue: kt,
        icon: St,
        className: Nt,
        outline: gt
      } = tt;
      return (0, Pt.f)(), null === rt || null === Bt || rt === kt || Bt === kt ? null : (0, xt.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, xt.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, xt.jsx)("div", {
            className: `BottomScreenStatBar ${Nt}`,
            style: {
              transform: `scaleX(${Math.max(rt/Bt,0)})`,
              transformOrigin: "left center"
            }
          }), (0, xt.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, xt.jsx)(Ct.b, {
              name: St
            }), ` ${Math.ceil(rt)}/${Bt}`]
          })]
        }), gt]
      })
    }

    function XS(tt) {
      let {
        health: rt
      } = tt;
      const [Bt, kt] = (0, Nt.useState)({
        health: rt,
        hits: 0
      });
      return rt !== Bt.health && kt({
        health: rt,
        hits: rt < Bt.health ? Bt.hits + 1 : Bt.hits
      }), (0, xt.jsx)("div", {
        className: "LowHealthOutline"
      }, Bt.hits)
    }
    var QS = Bt(39339),
      wS = Bt(7135),
      hS = Bt(131),
      OS = Bt(1540),
      jS = Bt(5889),
      PS = Bt(1902),
      cS = Bt(1745),
      bS = Bt(6551),
      mS = Bt(3351),
      yS = Bt(2600),
      FS = Bt(2991),
      pS = Bt(136),
      aS = Bt(6609),
      sS = Bt(855);

    function CS(tt, rt) {
      let {
        shownName: Bt,
        lifeformType: kt
      } = tt;
      return null !== Bt ? Bt : null !== kt ? rt(`lifeform:${(0,lt.md)(kt)}`) : null
    }
    var VS = Bt(5366),
      TS = Bt(5359),
      uS = Bt(6704),
      JS = Bt(5347),
      AS = Bt(5393),
      qS = Bt(39517),
      zS = Bt(1366),
      lS = Bt(5304);

    function oS(tt) {
      let {
        config: rt,
        track: Bt,
        xp: kt,
        tileState: St
      } = tt;
      const {
        t: Nt
      } = (0, wt.B)(), gt = (0, zS.e)().userContext.getOwnedCosmeticPacks(), Yt = (0, JS.n)(rt, kt), Dt = (0, JS.r)(rt, kt), dt = Yt < rt.tierCount ? Yt + 1 : null, nt = Math.min(4, rt.tierCount), Ut = Math.max(1, Math.min(Yt - 1, rt.tierCount - nt + 1)), Mt = null !== dt ? dt - Ut : Yt - Ut, it = null !== dt && dt > Ut ? dt - Ut : Mt + 1, Wt = Dt.xpForNextTier - Dt.xpIntoTier, ft = Dt.xpForNextTier > 0 ? Dt.xpIntoTier / Dt.xpForNextTier : 1, Kt = {
        "--road-cols": nt,
        "--road-fill": Mt,
        "--road-chip": it
      }, Zt = [];
      for (let Lt = 0; Lt < nt; Lt++) Zt.push(Ut + Lt);
      return (0, xt.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Kt,
        children: [(0, xt.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, xt.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, xt.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), Zt.map((tt => (0, xt.jsxs)("div", {
            className: Lt()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: tt === dt,
              SeasonPassRoadColumnAhead: null !== dt && tt > dt
            }),
            children: [(0, xt.jsx)(AS.d, {
              reward: (0, JS.f)(rt, {
                tier: tt,
                track: Bt
              }),
              tileState: St(tt),
              track: Bt,
              size: "small",
              ownedSuperGems: (0, lS.j)(rt, {
                tier: tt,
                track: Bt
              }, gt)
            }), (0, xt.jsx)(qS.b, {
              tier: tt,
              state: tt === dt ? "earning" : tt <= Yt ? "reached" : "locked",
              progress: ft,
              size: "small"
            })]
          }, tt))), null !== dt && (0, xt.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Nt("seasonPass:xpToGo", {
              xp: Wt
            })
          })]
        }), Ut + nt - 1 < rt.tierCount && (0, xt.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", rt.tierCount]
        })]
      })
    }
    var eS = Bt(5331);
    const HS = (0, Nt.memo)((function() {
      const {
        t: tt
      } = (0, wt.B)(), rt = (0, uS.b)(), Bt = (0, TS.j)("listen");
      if (null === rt || rt.seasonPassRoomXp <= 0) return null;
      const kt = "loaded" === Bt.status ? Bt.view : null,
        St = kt ? kt.config : (0, eS.c)(),
        Nt = TS.d.getProvisionalXp(rt),
        gt = rt.seasonPassLifeXp > 0 ? tt("seasonPass:xpThisLife", {
          xp: rt.seasonPassLifeXp
        }) : tt("seasonPass:xpSinceJoined", {
          xp: rt.seasonPassRoomXp
        }),
        Lt = kt ? (0, VS.j)(kt) : null;
      return (0, xt.jsxs)(OS.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, xt.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [gt, Lt && (0, xt.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, xt.jsx)(Ct.b, {
              name: "angles-up"
            }), " ", tt("seasonPass:xpBoostMultiplier", {
              multiplier: Lt.multiplier
            })]
          })]
        }), St && null !== Nt && (0, xt.jsx)(vS, {
          config: St,
          view: kt,
          xp: Nt
        })]
      })
    }));

    function vS(tt) {
      var rt;
      let {
        config: Bt,
        view: kt,
        xp: St
      } = tt;
      const Nt = null !== kt && void 0 !== kt && kt.state.hasHyperRank ? "hyper" : "free",
        gt = kt ? {
          ...kt.state,
          xp: Math.max(St, kt.state.xp)
        } : null;
      return (0, xt.jsx)(oS, {
        config: Bt,
        track: Nt,
        xp: null !== (rt = null === gt || void 0 === gt ? void 0 : gt.xp) && void 0 !== rt ? rt : St,
        tileState: tt => gt ? (0, VS.q)(Bt, gt, {
          tier: tt,
          track: Nt
        }) : "locked"
      })
    }
    var IS = Bt(6557),
      GS = Bt(6563),
      RS = Bt(6103),
      ES = Bt(6764);

    function tN() {
      const {
        isUiHiddenByPostMatch: tt
      } = (0, Zt.j)(["isUiHiddenByPostMatch"]), rt = !0 === (0, ES.l)();
      return tt && rt && (0, RS.o)()
    }

    function rN() {
      const [tt] = (0, Pt.b)();
      return tt > 925
    }
    const BN = "postMatchPlayInLobby";

    function kN() {
      Ut.g.Fx(BN, null)
    }
    var SN = Bt(42455);
    const NN = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      gN = (0, Nt.memo)((function() {
        var tt, rt;
        const Bt = (0, Pt.b)(),
          kt = (0, it.useNavigatePreserveSearch)(),
          {
            t: St
          } = (0, wt.B)(),
          {
            loadingOverlayVisible: gt
          } = (0, Zt.j)(["loadingOverlayVisible"]),
          Yt = (0, Gt.x)(),
          [dt, nt] = (0, Nt.useState)(!1),
          [Ut, Wt] = (0, Nt.useState)(!0),
          [ft, Kt] = (0, Nt.useState)(null),
          Qt = (0, ut.e)();
        (0, Dt.e)(cr.e, Qt);
        const ht = (0, cr.C)(),
          Ot = (0, cr.u)(),
          jt = (0, SN.d)(),
          ct = (0, Xt.n)("respawnButtonText"),
          bt = (0, Xt.n)("usePlayAgainButton"),
          mt = (0, Xt.n)("useRespawnButton"),
          {
            gameNameWithVariation: yt
          } = (0, Ht.h)("connectedGame"),
          Ft = (0, Nt.useRef)(yS.c.get("secsToRespawn")),
          pt = (0, Nt.useRef)(Mt.gameBridge.latest("localPlayerAlive")),
          st = (0, Nt.useRef)(yS.c.get("secsToRespawn")),
          Vt = (0, Nt.useRef)(yS.c.get("autoRespawn")),
          Tt = (0, Nt.useRef)(null);
        (0, Nt.useEffect)((() => () => {
          clearInterval(Tt.current)
        }), []);
        const Jt = (0, Nt.useRef)(0),
          At = (0, Nt.useRef)(0),
          [qt, zt] = (0, Nt.useState)(!1),
          [lt, ot] = (0, Nt.useState)(!1),
          et = (0, Nt.useRef)(!1),
          vt = (0, Nt.useRef)(null),
          It = tt => {
            et.current = tt, ot(tt), tt || (clearTimeout(vt.current), vt.current = null)
          };
        (0, Nt.useEffect)((() => () => {
          clearTimeout(vt.current)
        }), []);
        const Rt = (0, Nt.useRef)(null),
          Et = (0, Nt.useRef)(null),
          tr = (0, Nt.useRef)(null);
        (0, Xt.l)("secsToRespawn", (tt => {
          console.log("Received new secsToRespawn with", tt, "and current canRespawn value of ", Vt.current), st.current = tt, Sr()
        })), (0, Xt.l)("autoRespawn", (tt => {
          console.log("Received autorespawn", tt, "current canRespawn value of ", Ft.current), Vt.current = tt, Sr()
        }));
        const rr = tt => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", tt), tt || Jt.current++, pt.current = tt, Sr()
        };
        (0, Ht.c)("localPlayerAliveSet", rr), (0, Dt.e)(mS.C, (tt => {
          "connected" === tt && !pt.current && Vt.current && Ft.current <= 0 && (At.current = 0, gr())
        })), (0, Dt.e)(BN, (() => {
          pt.current || Vt.current || !yS.c.get("useRespawnButton") || (It(!0), Nr(1e3 * Math.max(Ft.current, 0)), Ft.current <= 0 && gr())
        })), (0, Nt.useEffect)((() => {
          const tt = Mt.gameBridge.latest("localPlayerAlive");
          tt === pt.current ? (console.log("Updating respawn component from initial mount"), Sr()) : rr(tt)
        }), []), (0, Nt.useEffect)((() => {
          if (dt) return Zt.e.set({
            deathScreenShown: !0
          }), () => {
            Zt.e.set({
              deathScreenShown: !1
            })
          }
        }), [dt]), (0, Nt.useEffect)((() => {
          if (dt) {
            zt(!1);
            const tt = setTimeout((() => {
              zt(!0)
            }), 600);
            return () => {
              clearTimeout(tt)
            }
          }
          return () => {}
        }), [dt]);
        (0, Ht.c)("kill", (tt => {
          let {
            killer: rt,
            victim: Bt,
            withItem: kt
          } = tt;
          if (!Bt.local) return;
          const Nt = ((tt, rt) => {
            if (tt.local) {
              const tt = NN[rt];
              return tt ? St(tt) : null
            }
            const Bt = CS(tt, St);
            return Bt ? St("respawnPage:killedBy", {
              name: Bt
            }) : null
          })(rt, kt);
          Nt && Kt({
            text: Nt,
            deathCount: pt.current ? Jt.current + 1 : Jt.current
          })
        }));
        const Br = () => {
            dt && Vt.current && pt.current && qt && nt(!1)
          },
          kr = dt && Vt.current && pt.current && qt && !gt;
        (0, Dt.e)("usedKeyboard", (() => {
          Br()
        })), (0, GS.d)("respawn", kr, Br);
        const Sr = () => {
            Wt(st.current >= 3 || !Vt.current), pt.current ? (clearInterval(Tt.current), Tt.current = null, et.current && It(!1), Vt.current && !(0, cr.j)() ? Qt() : nt(!1)) : (nt(!0), Ft.current = st.current, Qt(), console.log("Running respawn stats updated", Vt.current, Ft.current), Vt.current && Ft.current <= 0 && gr(), clearInterval(Tt.current), Ft.current > 0 && (Tt.current = setInterval((() => {
              Ft.current = Math.max(Ft.current - 1, 0), Qt(), Ft.current <= 0 && (clearInterval(Tt.current), Tt.current = null, (yS.c.get("autoRespawn") || et.current) && gr())
            }), 1e3)))
          },
          Nr = function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            et.current && (clearTimeout(vt.current), vt.current = setTimeout((() => {
              et.current && !pt.current && It(!1)
            }), 5e3 + tt))
          },
          gr = () => {
            if (Date.now() - At.current > 1e3) {
              const tt = () => {
                Mt.gameBridge.send("respawn", null), At.current = Date.now(), Nr()
              };
              yS.c.get("autoRespawn") ? tt() : (clearTimeout(vt.current), vt.current = null, (0, cS.nb)((() => {
                tt()
              }), "video_respawn"))
            } else Nr()
          },
          Lr = (0, Nt.useMemo)((() => {
            var tt;
            return null === (tt = (0, pS.q)(yt)) || void 0 === tt ? void 0 : tt.otherGameLinksOnRespawnPage
          }), [yt]),
          Yr = 0 === Ft.current,
          Dr = (null === ft || void 0 === ft ? void 0 : ft.deathCount) === Jt.current ? ft.text : null,
          dr = tN(),
          xr = !1 === (0, ES.l)(),
          nr = null === (0, Xt.n)("postMatchReport"),
          [Ur, Mr] = (0, Nt.useState)(!1),
          [ir, Wr] = (0, Nt.useState)(dr);
        ir !== dr ? (Wr(dr), Mr(!dr && nr)) : Ur && dt && Mr(!1), (0, Nt.useEffect)((() => {
          if (!Ur) return;
          const tt = setTimeout((() => {
            Mr(!1)
          }), 3e3);
          return () => {
            clearTimeout(tt)
          }
        }), [Ur]);
        const fr = dr || Ur && !dt && !pt.current || lt,
          Kr = (dt && Ut || fr) && !gt,
          Zr = function(tt, rt) {
            const {
              isUiHiddenByPostMatch: Bt
            } = (0, Zt.j)(["isUiHiddenByPostMatch"]), kt = tN(), [St, gt] = (0, Nt.useState)(!1), [Lt, Yt] = (0, Nt.useState)(!1);
            !St && tt && kt && gt(!0), !Lt || St && !Bt ? St && Lt && !tt && gt(!1) : Yt(!1);
            const Dt = St && !Bt && !Lt && !rt;
            return (0, Nt.useEffect)((() => {
              if (!Dt) return;
              const tt = setTimeout((() => {
                Yt(!0)
              }), 1e4);
              return () => {
                clearTimeout(tt)
              }
            }), [Dt]), St
          }(Kr, gt),
          Xr = Yt && kr && null !== (tt = null === (rt = (0, or.e)()) || void 0 === rt ? void 0 : rt.getBoundButton("menuConfirm")) && void 0 !== tt ? tt : null,
          Qr = (tt, rt) => St("respawnPage:actionInSeconds", {
            action: tt,
            seconds: rt
          }),
          wr = tt => Yr ? tt : Qr(tt, Ft.current),
          hr = tt => {
            const rt = st.current;
            return (0, xt.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": rt > 0 ? Qr(tt, rt) : tt,
              children: (0, xt.jsx)("span", {
                children: wr(tt)
              })
            })
          },
          Or = (0, xt.jsxs)(xt.Fragment, {
            children: [null === Xr && (pt.current ? St("respawnPage:pressAnywhereToContinue") : Yr ? St("respawnPage:respawning") : wr(St("general:respawn"))), null !== Xr && (0, xt.jsx)(IS.e, {
              text: St("controller:screensPressToContinue", {
                button: IS.h
              }),
              glyph: Xr,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, xt.jsx)(QS.d, {
          showing: dt && !lt,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, xt.jsx)(bS.d, {
            show: dt || fr,
            className: Lt()({
              RespawnFramingPostMatch: fr,
              RespawnBannerTail: fr && !dr,
              RespawnOverGameResults: xr
            }),
            "data-holds-camera-keeper": "",
            children: (0, xt.jsxs)(wS.d, {
              close: () => {
                nt(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: Vt.current || gt || lt ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, sS.is99NightsCrazyGamesBundle)() && (0, xt.jsx)(PS.e, {
                onClick: FS.h,
                children: St("homePage:backToGames")
              }), (0, xt.jsxs)("div", {
                className: "RespawnContainer",
                onClick: Br,
                children: [(0, xt.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, xt.jsx)("div", {
                    ref: Et,
                    className: "RespawnSideSquareBannerDiv",
                    children: Bt[0] > 925 && (0, RS.o)() && (0, xt.jsx)(jS.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: Et
                      },
                      showing: Kr,
                      keepsAd: Zr,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, xt.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, xt.jsxs)(OS.d, {
                      level: 3,
                      surface: "page",
                      className: Lt()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: Yt
                      }),
                      children: [Vt.current && (null === ht || void 0 === ht ? void 0 : ht({
                        secondsLeft: Ft.current,
                        totalSeconds: st.current,
                        alive: pt.current,
                        showing: dt,
                        status: Or
                      })), Vt.current && !ht && (0, xt.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, xt.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, xt.jsx)(Ct.b, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), St("respawnPage:youDied")]
                        }), (0, xt.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Or
                        }), Dr && (0, xt.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Dr
                        })]
                      }), !Vt.current && (jr = (0, xt.jsxs)(xt.Fragment, {
                        children: [(0, xt.jsxs)("div", {
                          className: Lt()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !Lr
                          }),
                          children: [bt && (0, xt.jsx)(PS.l, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: jt,
                            disabled: !Yr || !qt,
                            touchPressOn: "pointerup",
                            children: hr(St("respawnPage:playAgain"))
                          }), mt && (0, xt.jsx)(PS.g, {
                            className: "RespawnPageButton",
                            onClick: gr,
                            padDefaultFocus: !bt,
                            padBack: "sessionBasedGame:stayInLobby" === ct,
                            disabled: !Yr || !qt,
                            touchPressOn: "pointerup",
                            children: hr(St(ct))
                          }), !(0, sS.is99NightsCrazyGamesBundle)() && (0, xt.jsx)(PS.R, {
                            className: "RespawnPageButton",
                            onClick: FS.h,
                            disabled: !Yr || !qt,
                            touchPressOn: "pointerup",
                            children: hr(St("respawnPage:exitGame"))
                          })]
                        }), Lr && (0, xt.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, xt.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: St("respawnPage:orTry")
                          }), (0, xt.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: Lr.map((tt => (0, xt.jsx)(aS.i, {
                              source: {
                                type: "game",
                                gameNameWithVariation: tt
                              },
                              disabled: !Yr || !qt,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, Zt.i)("inGameReplay"), kt((0, hS.c)(tt))
                              }
                            }, tt)))
                          })]
                        })]
                      }), Ot ? Ot(jr, dt) : jr), dt && (0, xt.jsx)(HS, {})]
                    })
                  }), (0, xt.jsx)("div", {
                    ref: tr,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, xt.jsx)("div", {
                  ref: Rt,
                  className: "RespawnBottom",
                  children: (0, RS.o)() && (0, xt.jsx)(jS.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: Rt
                    },
                    showing: Kr,
                    keepsAd: Zr,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var jr
      }));

    function LN(tt) {
      let {
        children: rt
      } = tt;
      return (0, Ht.e)("connectedGame", (tt => tt.replay)) ? null : (0, Nt.createElement)(Nt.Fragment, null, rt)
    }
    var YN = Bt(39561),
      DN = Bt(4694),
      dN = Bt(10406),
      xN = Bt(10399),
      nN = Bt(10394);

    function UN(tt) {
      let {
        children: rt
      } = tt;
      return (0, xt.jsx)("div", {
        className: "PostMatchTitleBand",
        children: rt
      })
    }

    function MN(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        report: kt,
        winningGroup: St
      } = rt;
      if ("victory" === rt.result) return (0, xt.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Bt("postMatch:victory")
      });
      const Nt = (0, dN.y)(rt),
        gt = null !== Nt && void 0 !== Nt ? Nt : rt.winners[0];
      var Lt;
      if ("teamWin" === kt.outcome && void 0 !== St && void 0 === Nt) return (0, xt.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, xt.jsx)(xN.k, {
          report: kt,
          group: St
        }), " ", Bt(void 0 === (null === (Lt = kt.teamLabels) || void 0 === Lt ? void 0 : Lt[St.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === kt.outcome && void 0 !== gt) {
        const tt = Bt("postMatch:playerWins", {
          name: gt.name
        });
        return (0, xt.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: iN(tt),
          children: tt
        })
      }
      return (0, xt.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Bt("draw" === kt.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function iN(tt) {
      return {
        "--nameChars": Math.max([...tt].length, 1)
      }
    }

    function WN(tt) {
      let {
        report: rt,
        skip: Bt
      } = tt;
      const kt = (0, Ht.h)("players"),
        St = (0, Nt.useMemo)((() => {
          var tt;
          return (0, dN.m)(rt, null !== (tt = kt.localId) && void 0 !== tt ? tt : null)
        }), [rt, kt.localId]),
        gt = tN(),
        Yt = rN();
      return (0, xt.jsx)(wS.d, {
        close: Bt,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Lt()("PostMatchScreen", "PostMatchTitleScreen", `Result-${St.result}`, {
          WithBanners: gt,
          WithSideBanner: gt && Yt
        }),
        cameraKeeper: !0,
        children: (0, xt.jsx)(UN, {
          children: (0, xt.jsx)(MN, {
            view: St
          })
        })
      })
    }
    var fN = Bt(42459),
      KN = Bt(39569),
      ZN = Bt(6772);
    const XN = (0, Nt.lazy)((() => (0, DN.c)(Promise.all([Bt.e(322), Bt.e(321)]).then((() => Bt(54576))), (tt => tt.PostMatchWinners)))),
      QN = (0, Nt.memo)((function() {
        var tt;
        const rt = (0, Xt.n)("postMatchReport"),
          Bt = (0, ES.l)(),
          kt = (0, YN.c)(),
          St = !0 === Bt && !kt,
          [gt, Lt] = (0, Nt.useState)(null),
          {
            isUiHidden: Yt
          } = (0, Zt.j)(["isUiHidden"]),
          Dt = null !== rt && St && gt !== rt.matchKey && !Yt,
          dt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.matchKey) && void 0 !== tt ? tt : null,
          nt = (0, Nt.useRef)({
            key: null,
            at: 0
          });
        null !== dt && nt.current.key !== dt && (nt.current = {
          key: dt,
          at: performance.now()
        });
        const Ut = (0, Xt.n)("postMatchLobby"),
          Mt = (0, Nt.useRef)({
            lobby: null,
            at: 0
          });
        Mt.current.lobby !== Ut && (Mt.current = {
          lobby: Ut,
          at: performance.now()
        }), (0, Nt.useEffect)((() => {
          null === dt ? (0, ES.g)() : (0, ES.c)(dt)
        }), [dt]), (0, Nt.useEffect)((() => {
          null !== dt && void 0 !== Bt && (0, ES.h)(dt, Bt)
        }), [dt, Bt]), (0, KN.s)(Dt), (0, KN.d)(Dt);
        const {
          titleShowing: it,
          skip: Wt
        } = function(tt, rt) {
          var Bt;
          const kt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.matchKey) && void 0 !== Bt ? Bt : null,
            St = (0, Nt.useRef)({
              key: null,
              at: 0
            });
          rt && null !== kt && St.current.key !== kt && (St.current = {
            key: kt,
            at: performance.now()
          });
          const gt = null !== tt && (0, dN.x)(tt) && St.current.key === kt ? St.current.at + dN.g : null,
            [Lt, Yt] = (0, Nt.useState)(null),
            Dt = null !== gt && Lt !== gt && performance.now() < gt;
          return (0, Nt.useEffect)((() => {
            if (null === gt || !Dt) return;
            const tt = setTimeout((() => {
              Yt(gt)
            }), Math.max(gt - performance.now(), 0));
            return () => {
              clearTimeout(tt)
            }
          }), [gt, Dt]), {
            titleShowing: Dt,
            skip: () => {
              Yt(gt)
            }
          }
        }(rt, Dt);
        return (0, xt.jsxs)(QS.d, {
          showing: Dt,
          globallyUniqueKey: "PostMatchScreen",
          children: [Dt && null !== rt && it && (0, xt.jsx)(WN, {
            report: rt,
            skip: Wt
          }), Dt && null !== rt && !it && (0, xt.jsx)(hN, {
            report: rt,
            arrivedAt: nt.current.at,
            lobbyStartsAt: wN(Ut, Mt.current.at),
            close: () => {
              Lt(rt.matchKey)
            }
          }, rt.matchKey)]
        })
      }));

    function wN(tt, rt) {
      if (null !== tt) return tt.neverStarts ? "never" : null === tt.startsInMs ? null : rt + tt.startsInMs
    }

    function hN(tt) {
      let {
        report: rt,
        arrivedAt: Bt,
        lobbyStartsAt: kt,
        close: St
      } = tt;
      const gt = (0, Ht.h)("players"),
        Yt = (0, Nt.useMemo)((() => {
          var tt;
          return (0, dN.m)(rt, null !== (tt = gt.localId) && void 0 !== tt ? tt : null)
        }), [rt, gt.localId]),
        Dt = (0, fN.j)("number" === typeof kt ? kt : Bt + 1e3 * rt.secsUntilLobby),
        dt = "number" === typeof kt,
        [nt] = (0, Nt.useState)((() => performance.now())),
        Ut = (0, Nt.useRef)({
          soon: dt,
          at: 0
        });
      Ut.current.soon !== dt && (Ut.current = {
        soon: dt,
        at: performance.now()
      });
      const Mt = (0, KN.m)(nt),
        it = (0, KN.o)(Ut.current.at),
        [Wt, ft] = (0, Nt.useState)(!1),
        Kt = Yt.advanced.length > 0,
        Xt = tN(),
        Qt = rN(),
        {
          isTouchScreen: wt
        } = (0, Zt.j)(["isTouchScreen"]),
        ht = Yt.winners.length > 0 && !Wt,
        Ot = (0, Nt.useRef)(null),
        jt = (0, Nt.useRef)(null);
      return function(tt, rt) {
        (0, Nt.useEffect)((() => {
          const Bt = tt.current,
            kt = rt.current;
          if (!Bt || !kt || "undefined" === typeof ResizeObserver) return;
          const St = new ResizeObserver((() => {
            Bt.style.setProperty("--postMatchHeaderSide", `${Math.floor(kt.getBoundingClientRect().height)}px`)
          }));
          return St.observe(kt, {
            box: "border-box"
          }), () => {
            St.disconnect()
          }
        }), [tt, rt])
      }(Ot, jt), (0, xt.jsx)(wS.d, {
        close: St,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Lt()("PostMatchScreen", `Result-${Yt.result}`, {
          WithBanners: Xt,
          WithSideBanner: Xt && Qt,
          TouchScreen: wt
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, xt.jsxs)("div", {
          className: "PostMatchLayout",
          ref: Ot,
          children: [(0, xt.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, xt.jsx)(PN, {
              view: Yt
            }), ht && (0, xt.jsx)(Nt.Suspense, {
              fallback: null,
              children: (0, xt.jsx)(XN, {
                view: Yt
              })
            }), (0, xt.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: jt,
              children: ["never" !== kt && (0, xt.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === kt ? (0, xt.jsx)(jN, {}) : (0, xt.jsx)(ON, {
                  seconds: Dt
                })
              }), (0, xt.jsx)(bN, {
                enabled: Mt,
                settled: it,
                close: St,
                inLobby: void 0 !== kt,
                startingSoon: dt,
                advancedToggle: Kt ? {
                  open: Wt,
                  toggle: () => {
                    ft(!Wt)
                  }
                } : null
              }), (0, xt.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: ZN.e
              })]
            })]
          }), (0, xt.jsx)(nN.f, {
            report: rt,
            view: Yt,
            advancedOpen: Wt
          })]
        })
      })
    }

    function ON(tt) {
      let {
        seconds: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)();
      return (0, xt.jsx)(xt.Fragment, {
        children: Bt("postMatch:nextGameIn", {
          seconds: String(rt)
        })
      })
    }

    function jN() {
      const {
        t: tt
      } = (0, wt.B)();
      return (0, xt.jsx)(xt.Fragment, {
        children: tt("clientGameLobby:waiting")
      })
    }

    function PN(tt) {
      var rt;
      let {
        view: Bt
      } = tt;
      const {
        t: kt
      } = (0, wt.B)(), {
        report: St,
        result: Nt
      } = Bt, gt = Bt.winningGroup;
      return (0, xt.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, xt.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: kt(nN.e[Nt])
        }), (0, xt.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== St.headline && (0, xt.jsx)(dt.c, {
            text: St.headline
          }), null === St.headline && void 0 !== gt && (0, xt.jsxs)("span", {
            children: [(0, xt.jsx)(xN.k, {
              report: St,
              group: gt
            }), " ", kt(void 0 === (null === (rt = St.teamLabels) || void 0 === rt ? void 0 : rt[gt.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === St.headline && void 0 === gt && !St.teams && (0, xt.jsx)(cN, {
            view: Bt
          })]
        })]
      })
    }

    function cN(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        local: kt
      } = rt, St = rt.rows.filter((tt => !0 !== tt.left)), Nt = St.find((tt => tt.won)), gt = St.filter((tt => !tt.isLocal));
      if (null !== kt && kt.won) {
        var Lt, Yt;
        if (2 === St.length) return (0, xt.jsx)("span", {
          children: Bt("postMatch:youBeat", {
            name: null !== (Lt = null === (Yt = gt[0]) || void 0 === Yt ? void 0 : Yt.name) && void 0 !== Lt ? Lt : ""
          })
        });
        if (St.length < 2) return null
      }
      return null !== kt && St.length > 2 && (0, dN.p)(rt.report) ? (0, xt.jsxs)("span", {
        children: [Bt("postMatch:yourPlace", {
          place: String((0, dN.r)(kt)),
          count: String(rt.rows.length)
        }), !kt.won && void 0 !== Nt && ` \xb7 ${Bt("postMatch:playerWins",{name:Nt.name})}`]
      }) : void 0 !== Nt ? (0, xt.jsx)("span", {
        children: Bt("postMatch:playerWins", {
          name: Nt.name
        })
      }) : null
    }

    function bN(tt) {
      let {
        enabled: rt,
        settled: Bt,
        close: kt,
        inLobby: St,
        startingSoon: Nt,
        advancedToggle: gt
      } = tt;
      const {
        t: Lt
      } = (0, wt.B)(), Yt = (0, SN.d)(), Dt = (0, Xt.n)("usePlayAgainButton");
      return (0, xt.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== gt && (0, xt.jsxs)(PS.j, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: gt.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: gt.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, xt.jsx)(Ct.b, {
            name: gt.open ? "arrow-left" : "list"
          }), " ", Lt(gt.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Nt && (0, xt.jsx)(PS.l, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Bt && (kN(), kt())
          },
          analyticsClick: Bt ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !rt,
          touchPressOn: "pointerup",
          children: Lt("postMatch:playInLobby")
        }), !Nt && (0, xt.jsx)(PS.g, {
          className: "PostMatchAction",
          onClick: () => {
            Bt && (St && kN(), kt())
          },
          analyticsClick: Bt ? {
            id: "post_match.stay",
            value: St ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Dt,
          padBack: !St,
          disabled: !rt,
          touchPressOn: "pointerup",
          children: Lt("sessionBasedGame:stayInLobby")
        }), !Nt && Dt && (0, xt.jsx)(PS.l, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Bt ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Bt && Yt()
          },
          disabled: !rt,
          touchPressOn: "pointerup",
          children: Lt("respawnPage:playAgain")
        }), (0, sS.is99NightsCrazyGamesBundle)() ? (0, xt.jsx)(PS.e, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            rt && Bt && (0, FS.h)()
          },
          padDestructive: !0,
          children: Lt("homePage:backToGames")
        }) : (0, xt.jsx)(PS.R, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Bt ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Bt && (0, FS.h)()
          },
          disabled: !rt,
          touchPressOn: "pointerup",
          children: Lt("respawnPage:exitGame")
        })]
      })
    }
    Bt(39308);
    var mN = Bt(42466),
      yN = Bt(42473),
      FN = Bt(39300),
      pN = Bt(39306);
    const aN = (0, Nt.memo)((function() {
      var tt;
      const {
        isTouchScreen: rt,
        clientEscMenuOptions: Bt,
        scriptedCameraFacing: kt,
        crosshairShownOverride: St,
        crosshairGameView: gt
      } = (0, Zt.j)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Lt = (0, Xt.n)("gunshotOrigin"), Yt = (0, Nt.useRef)(null), dt = (0, Nt.useRef)(!1), [nt, Ut] = (0, Nt.useState)(sN);
      (0, Dt.e)("cameraZoomSet", Ut), (0, Nt.useEffect)((() => {
        Ut(sN())
      }), []);
      const Mt = (0, Ht.h)("heldItemAim"),
        it = (0, Er.i)(),
        Wt = (0, Xt.n)("_spectatorHud"),
        ft = null !== (tt = null === Wt || void 0 === Wt ? void 0 : Wt.watchingId) && void 0 !== tt ? tt : null,
        Kt = !0 === (null === Wt || void 0 === Wt ? void 0 : Wt.close),
        Qt = null === Wt || void 0 === Wt ? void 0 : Wt.viewedCrosshair,
        wt = null === Wt || void 0 === Wt ? void 0 : Wt.holdsGun,
        ht = (0, Nt.useMemo)((() => function(tt, rt) {
          if (null === tt || void 0 === tt || null === tt.watchingId || !tt.close) return null;
          const Bt = void 0 === tt.viewedCrosshair ? null : (0, Rr.d)(tt.viewedCrosshair);
          return {
            settings: null !== Bt && void 0 !== Bt ? Bt : rt,
            gun: !0 === tt.holdsGun
          }
        }({
          watchingId: ft,
          close: Kt,
          viewedCrosshair: Qt,
          holdsGun: wt
        }, it)), [ft, Kt, Qt, wt, it]),
        Ot = null === ht ? Mt.gun : ht.gun,
        jt = null === ht ? it : ht.settings,
        Pt = (0, Nt.useRef)(jt);
      Pt.current = jt;
      const ct = (0, Nt.useRef)(!0);
      ct.current = null === ht;
      const [bt, mt] = (0, Nt.useState)(!1);
      (0, Nt.useEffect)((() => (0, yN.c)("crosshairAccuracy", qN)), []), (0, Dt.e)("mouseState", (tt => {
        var rt;
        let {
          isDown: Bt
        } = tt;
        const kt = Bt && ct.current;
        dt.current = kt, null === (rt = Yt.current) || void 0 === rt || rt.call(Yt, kt), "shapes" === Pt.current.style && mt(kt)
      }));
      const yt = (0, FN.f)(rt, Bt.touchActionButtons),
        Ft = (0, mN.b)(gt, St);
      if (null !== ht) {
        if (!1 === Ft) return null
      } else {
        if (!(null !== Ft && void 0 !== Ft ? Ft : (0, mN.f)(Mt, nt > 1, yt, Lt))) return null;
        if ("movement" === kt || "cursor" === kt) return null
      }
      return (0, xt.jsxs)(xt.Fragment, {
        children: [Ot && (0, xt.jsx)(eN, {
          custom: jt.forGuns && "shapes" === jt.style ? jt : null,
          touch: rt,
          watched: null !== ht
        }), !Ot && (0, xt.jsx)(pN.c, {
          settings: jt,
          touch: rt,
          pressRef: Yt,
          pressed: "shapes" === jt.style ? bt : dt.current
        })]
      })
    }));

    function sN() {
      return Mt.gameBridge.lookup("cameraZoom", null)
    }
    const CN = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      VN = {
        current: null
      },
      TN = {
        current: null
      };
    let uN = 0,
      JN = 0,
      AN = !1;

    function qN(tt) {
      JN = tt, CN[0].current || VN.current || TN.current ? oN(zN()) : uN = tt
    }

    function zN() {
      return AN ? 0 : JN
    }

    function lN(tt) {
      return ((0, mN.e)(tt) - (0, mN.e)(0)) * window.innerHeight / 100
    }

    function oN(tt) {
      var rt;
      if (null === (rt = TN.current) || void 0 === rt || rt.call(TN, lN(tt)), CN[0].current) {
        const rt = `${(0,mN.e)(tt)}vh`;
        CN[0].current.style.transform = `translateX(calc(0px - ${rt}))`, CN[1].current.style.transform = `translateX(calc(0px + ${rt}))`, CN[2].current.style.transform = `translateY(calc(0px - ${rt}))`, CN[3].current.style.transform = `translateY(calc(0px + ${rt}))`
      }
      VN.current && (VN.current.style.filter = `blur(${Math.round(tt/10)}px)`)
    }

    function eN(tt) {
      let {
        custom: rt,
        touch: Bt,
        watched: kt
      } = tt;
      const St = (0, Dt.g)("aimingOverlay", "none"),
        gt = "1.2vh",
        Lt = "0.3vh";
      (0, Nt.useEffect)((() => {
        uN && !AN && oN(uN)
      }), []);
      const Yt = (0, Nt.useRef)(null !== rt),
        dt = (0, Nt.useRef)(!1);
      return (0, Nt.useLayoutEffect)((() => {
        var tt;
        (AN = kt, rt) ? null === (tt = TN.current) || void 0 === tt || tt.call(TN, lN(zN())): (Yt.current || kt || dt.current) && oN(zN());
        Yt.current = null !== rt, dt.current = kt
      }), [rt, kt]), (0, Nt.useLayoutEffect)((() => () => {
        AN = !1
      }), []), (0, xt.jsxs)(xt.Fragment, {
        children: ["sniper" === St && (0, xt.jsxs)("div", {
          ref: VN,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, xt.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, xt.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, xt.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, xt.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, xt.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === St ? 0 : 1
          },
          children: [rt && (0, xt.jsx)(pN.c, {
            settings: rt,
            touch: Bt,
            spreadRef: TN
          }), !rt && (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gt,
                height: Lt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: CN[0]
            }), (0, xt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gt,
                height: Lt,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: CN[1]
            }), (0, xt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Lt,
                height: gt,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: CN[2]
            }), (0, xt.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Lt,
                height: gt,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: CN[3]
            })]
          })]
        })]
      })
    }
    const HN = [{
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
      vN = [{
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
      IN = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      GN = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      RN = (0, Nt.memo)((function() {
        const tt = (0, Nt.useRef)(null),
          rt = (0, Nt.useRef)(null);

        function Bt(Bt) {
          var kt;
          let {
            mS: St,
            screenPos: Nt
          } = Bt;
          const gt = tt.current;
          null === (kt = rt.current) || void 0 === kt || kt.cancel(), gt.classList.remove("HitmarkerCrit"), Nt ? (gt.style.left = `${Nt.x}%`, gt.style.top = `${Nt.y}%`) : (gt.style.left = "50%", gt.style.top = "50%"), gt.style.rotate = 16 * (Math.random() - .5) + "deg", St && gt.classList.add("HitmarkerCrit");
          const Lt = gt.animate(St ? vN : HN, St ? GN : IN);
          rt.current = Lt, Lt.onfinish = () => {
            gt.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Dt.e)("localGunHitmarker", (tt => {
          let {
            mS: rt
          } = tt;
          Bt({
            mS: rt
          })
        })), (0, Dt.e)("yourAttackHit", (tt => {
          let {
            mS: rt,
            screenPos: kt
          } = tt;
          Bt({
            mS: rt,
            screenPos: Zt.e.get("isTouchScreen") ? kt : void 0
          })
        })), (0, Dt.e)("sendHitmarker", (tt => {
          let {
            mS: rt,
            screenPos: kt
          } = tt;
          Bt({
            mS: rt,
            screenPos: kt
          })
        })), (0, xt.jsxs)("div", {
          ref: tt,
          className: "Hitmarker",
          children: [(0, xt.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, xt.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, xt.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, xt.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var EN = Bt(13083);

    function tg() {
      const tt = (0, Nt.useRef)(!0);
      return (0, Dt.e)("localBlockMined", (() => {
        eB.f.play("blockMined")
      })), (0, Dt.e)("yourAttackHit", (0, EN.h)((() => {
        eB.f.play("hitLanded")
      }))), (0, Dt.e)("localGunHitmarker", (() => {
        eB.f.play("hitLanded")
      })), (0, Dt.e)("damagedByOtherPlayer", (0, EN.h)((() => {
        eB.f.play("damageTaken")
      }))), (0, Ht.c)("localPlayerAliveSet", (rt => {
        !rt && tt.current && eB.f.play("death"), tt.current = rt
      })), null
    }
    var rg = Bt(4497),
      Bg = Bt.n(rg),
      kg = Bt(2632),
      Sg = Bt(2617),
      Ng = Bt(6439),
      gg = Bt(39372),
      Lg = Bt(6755);
    const Yg = lt.ed ? 7e7 : 7e3,
      Dg = Bg()("#ffffff").alpha(.5).string();

    function dg(tt) {
      const rt = (0, Ng.b)(tt);
      return void 0 !== rt && "Gun" === (0, gg.itemTypeOf)(rt)
    }

    function xg(tt) {
      if (!tt) return console.error(`Killfeed colour was ${tt}`), null;
      try {
        return Bg()(tt)
      } catch {
        return console.warn(`Killfeed colour ${tt} is not a colour`), null
      }
    }

    function ng(tt) {
      return (0, EN.d)(tt.id, (() => tt.local))
    }
    const Ug = "MeasuringRows",
      Mg = "OverTouchKeys";
    const ig = (0, Nt.memo)((function() {
        const {
          t: tt
        } = (0, wt.B)(), rt = (0, Nt.useRef)([]), Bt = (0, ut.e)(), [kt, St] = (0, Nt.useState)(null), gt = function(tt) {
          const [rt, Bt] = (0, Nt.useState)(0), kt = (0, Nt.useCallback)((tt => {
            const rt = () => {
                var rt, kt, St, Nt;
                tt.classList.add(Ug);
                const gt = [...tt.querySelectorAll(":scope > .IndividualKillWrapper")].map((tt => tt.getBoundingClientRect()));
                tt.classList.remove(Ug);
                const Lt = null !== (rt = null === (kt = gt[0]) || void 0 === kt ? void 0 : kt.top) && void 0 !== rt ? rt : 0,
                  Yt = null !== (St = null === (Nt = gt.at(-1)) || void 0 === Nt ? void 0 : Nt.bottom) && void 0 !== St ? St : 0,
                  Dt = [];
                let dt = 1 / 0,
                  xt = -1 / 0;
                for (let tt = gt.length - 1; tt >= 0; tt--) dt = Math.min(dt, gt[tt].left), xt = Math.max(xt, gt[tt].right), Dt[tt] = {
                  left: dt,
                  right: xt
                };
                let nt = 0;
                for (; nt < gt.length;) {
                  const tt = (0, Wr.k)(Dt[nt].left, Dt[nt].right, Lt);
                  if (null === tt || Yt - (gt[nt].top - Lt) <= tt - Wr.g) break;
                  nt++
                }
                Bt(nt)
              },
              kt = document.querySelector(Lg.h),
              St = new ResizeObserver(rt);
            return kt && St.observe(kt), rt(), {
              layout: rt,
              clear: () => {
                St.disconnect(), Bt(0)
              }
            }
          }), []), St = (0, Wr.u)(tt, kt);
          return (0, Nt.useLayoutEffect)((() => {
            St()
          })), (0, Dt.e)(Lg.e, St), rt
        }(kt), {
          isTouchScreen: Yt
        } = (0, Zt.j)(["isTouchScreen"]), dt = (0, yB.d)("experimentalNewHud") && Yt;
        (0, Dt.e)(Sr.f, Bt), (0, Ht.c)("kill", (function(kt) {
          var St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut;
          const {
            killer: it,
            victim: Wt,
            withItem: ft,
            killstreak: Kt
          } = kt, Zt = rt.current;
          if (Zt.length >= 3) {
            const tt = Zt.shift();
            clearTimeout(tt.timeout)
          }
          const Xt = Mt.gameBridge.latest("hiddenPlayerNames"),
            Qt = (0, Sr.l)(),
            wt = xg(it.colour),
            ht = xg(Wt.colour),
            Ot = {
              deadName: CS(Wt, tt),
              killerName: CS(it, tt),
              isFriend: {
                killer: (0, kg.c)(it.realName, Xt),
                dead: (0, kg.c)(Wt.realName, Xt)
              },
              withItem: ft,
              wasHeadshot: null !== it.id && null !== Wt.id && null !== (St = null === Qt || void 0 === Qt || null === (Nt = Qt.headshot) || void 0 === Nt ? void 0 : Nt.call(Qt, it.id, Wt.id)) && void 0 !== St && St,
              killstreakLabel: Kt >= 2 && null !== (gt = null === Qt || void 0 === Qt || null === (Lt = Qt.streakLabel) || void 0 === Lt ? void 0 : Lt.call(Qt, Kt)) && void 0 !== gt ? gt : null,
              killstreak: Kt,
              isLocal: ng(it) || ng(Wt),
              timeout: setTimeout((() => {
                Zt.shift(), Bt()
              }), Yg),
              reactId: `${null!==(Yt=it.id)&&void 0!==Yt?Yt:it.shownName}|${null!==(Dt=Wt.id)&&void 0!==Dt?Dt:Wt.shownName}|${Date.now()}`,
              kill: kt,
              arrivedAt: performance.now(),
              killerBackground: null !== (dt = null === wt || void 0 === wt ? void 0 : wt.alpha(.5).string()) && void 0 !== dt ? dt : Dg,
              deadBackground: null !== (xt = null === ht || void 0 === ht ? void 0 : ht.alpha(.5).string()) && void 0 !== xt ? xt : Dg,
              killerColour: null !== (nt = null === wt || void 0 === wt ? void 0 : wt.string()) && void 0 !== nt ? nt : null,
              deadColour: null !== (Ut = null === ht || void 0 === ht ? void 0 : ht.string()) && void 0 !== Ut ? Ut : null
            };
          Zt.push(Ot), Bt()
        })), (0, Nt.useEffect)((() => {
          const tt = rt.current;
          return () => {
            for (; tt.length > 0;) {
              const {
                timeout: rt
              } = tt.pop();
              clearTimeout(rt)
            }
          }
        }), []);
        const nt = (0, Sr.l)(),
          Ut = new Set(rt.current.slice(0, gt).map((tt => {
            let {
              reactId: rt
            } = tt;
            return rt
          })));
        return (0, xt.jsx)("div", {
          ref: St,
          className: Lt()("Killfeed", {
            TouchLarge: dt
          }),
          children: rt.current.map((tt => {
            var rt, Bt, kt;
            let {
              kill: St,
              arrivedAt: Nt,
              deadName: gt,
              killerName: Yt,
              withItem: Dt,
              wasHeadshot: dt,
              killstreak: Mt,
              killstreakLabel: it,
              isLocal: Wt,
              killerBackground: ft,
              deadBackground: Kt,
              killerColour: Zt,
              deadColour: Xt,
              reactId: Qt,
              isFriend: wt
            } = tt;
            const ht = null !== (rt = null === nt || void 0 === nt || null === (Bt = nt.mark) || void 0 === Bt ? void 0 : Bt.call(nt, St, Nt)) && void 0 !== rt ? rt : null;
            return (0, xt.jsxs)(OS.d, {
              level: 3,
              className: Lt()("IndividualKillWrapper SmallTextLight", null === ht || void 0 === ht ? void 0 : ht.className, {
                Local: Wt,
                [Mg]: Ut.has(Qt)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${ft} calc(100% - 10rem), ${Kt} 100%)`,
                "--killfeedKillerColour": null !== Zt && void 0 !== Zt ? Zt : void 0,
                "--killfeedDeadColour": null !== Xt && void 0 !== Xt ? Xt : void 0
              },
              children: [Mt >= 2 && null === it && (0, xt.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, lt.B)(Mt)
              }), (0, xt.jsx)("div", {
                className: "KillfeedKillerName",
                children: Yt
              }), wt.killer && (0, xt.jsx)(Sg.b, {}), null !== it && (0, xt.jsx)("div", {
                className: "KillfeedKillstreak",
                children: it
              }), (0, xt.jsx)("div", {
                className: Lt()("KillfeedItem", {
                  Gun: dg(Dt)
                }),
                children: (0, xt.jsx)(pt.e, {
                  itemName: Dt,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), dt ? (0, xt.jsx)(Ct.b, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === ht || void 0 === ht ? void 0 : ht.tag) && (0, xt.jsx)("div", {
                className: "KillfeedTag",
                children: ht.tag
              }), (0, xt.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (kt = null === ht || void 0 === ht ? void 0 : ht.victimName) && void 0 !== kt ? kt : gt
              }), wt.dead && (0, xt.jsx)(Sg.b, {})]
            }, Qt)
          }))
        })
      })),
      Wg = [fg()];

    function fg() {
      return {
        source: null,
        direction: null,
        KBt: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Kg(tt) {
      return Wg.find((rt => null !== rt.source && rt.source === tt))
    }

    function Zg(tt) {
      clearTimeout(tt.timeout), tt.source = null, tt.direction = null, tt.writtenAngle = null, tt.KBt && (tt.KBt.style.rotate = "")
    }
    const Xg = (0, Nt.memo)((function() {
      const [, tt] = (0, Nt.useReducer)((tt => tt + 1), 0);
      return (0, Dt.e)("damagedByOtherPlayer", (rt => {
        let {
          dB: Bt,
          direction: kt
        } = rt;
        const St = Bt || "nonDirectional",
          Nt = function(tt) {
            var rt;
            const Bt = null !== (rt = Kg(tt)) && void 0 !== rt ? rt : Wg.find((tt => null === tt.source));
            if (Bt) return Bt;
            const kt = {
              source: null,
              direction: null,
              KBt: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Wg.push(kt), kt
          }(St);
        clearTimeout(Nt.timeout), Nt.source = St, Nt.direction = kt, Nt.timeout = setTimeout((() => {
          Zg(Nt), tt()
        }), 800), tt()
      })), (0, Ht.c)("kill", (rt => {
        let {
          killer: Bt,
          victim: kt
        } = rt;
        const St = (0, EN.d)(Bt.id, (() => Bt.local)) && Kg(kt.id);
        St && (Zg(St), tt())
      })), (0, Nt.useEffect)((() => {
        const tt = (0, yN.c)("turnDamageIndicators", Qg);
        return () => {
          tt(), Wg.forEach(Zg)
        }
      }), []), (0, xt.jsx)("div", {
        className: "DirectionalDamage",
        children: Wg.map(((tt, rt) => (0, xt.jsx)("div", {
          ref: rt => {
            tt.KBt = rt
          },
          className: Lt()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, nr.D)(tt.direction),
            DamageIndicatorIdle: null === tt.source
          })
        }, rt)))
      })
    }));

    function Qg(tt) {
      for (const rt of Wg) {
        if (null === rt.source || (0, nr.D)(rt.direction)) continue;
        const Bt = rt.direction - tt;
        Bt !== rt.writtenAngle && (rt.writtenAngle = Bt, rt.KBt.style.rotate = `${Bt}rad`)
      }
    }
    var wg = Bt(42481),
      hg = Bt(42490);
    const Og = 20 * Math.PI / 180,
      jg = new Map,
      Pg = 25 * Math.PI / 180,
      cg = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        KBt: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let bg = null,
      mg = null,
      yg = [];

    function Fg(tt) {
      const rt = "combat" === tt.kind || "explosion" === tt.kind,
        Bt = null !== mg && null !== tt.writtenAngle && function(tt, rt, Bt, kt) {
          const St = rt.width / 3.8,
            Nt = (kt ? .7 : .35) * St + 1,
            gt = (kt ? .175 : .1) * St + 1,
            Lt = rt.width / 2 - gt,
            Yt = Math.sin(tt),
            Dt = Math.cos(tt),
            dt = rt.left + rt.width / 2 + Yt * Lt,
            xt = rt.top + rt.height / 2 - Dt * Lt,
            nt = Math.abs(Dt) * Nt + Math.abs(Yt) * gt,
            Ut = Math.abs(Yt) * Nt + Math.abs(Dt) * gt;
          return Bt.some((tt => dt + nt > tt.left - 2 && dt - nt < tt.right + 2 && xt + Ut > tt.top - 2 && xt - Ut < tt.bottom + 2))
        }(tt.writtenAngle, mg, yg, rt);
      Bt !== tt.away && tt.KBt && (tt.away = Bt, tt.KBt.classList.toggle("SoundCueAway", Bt))
    }
    let pg = 0;

    function ag(tt) {
      var rt;
      clearTimeout(tt.timeout), null === (rt = tt.fade) || void 0 === rt || rt.cancel(), tt.fade = null, tt.kind = null, tt.writtenAngle = null, tt.away = !1, tt.KBt && (tt.KBt.className = "SoundCue SoundCueIdle", tt.KBt.style.rotate = "")
    }

    function sg(tt, rt) {
      var Bt, kt, St;
      const Nt = performance.now();
      if (Math.abs((0, wg.F)(pg, rt)) < Og || Nt - (null !== (Bt = jg.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < 250) return;
      jg.set(tt, Nt), null === (kt = bg) || void 0 === kt || kt();
      const gt = function(tt, rt) {
          const Bt = cg.find((Bt => Bt.kind === tt && Math.abs((0, wg.F)(Bt.direction, rt)) < Pg));
          if (Bt) return Bt;
          return cg.find((tt => null === tt.kind)) || cg.reduce(((tt, rt) => rt.shownAt < tt.shownAt ? rt : tt))
        }(tt, rt),
        Lt = gt.KBt;
      Lt && (clearTimeout(gt.timeout), null === (St = gt.fade) || void 0 === St || St.cancel(), gt.kind = tt, gt.direction = rt, gt.shownAt = Nt, Lt.className = `SoundCue SoundCue-${tt}`, gt.away = !1, Cg(gt, pg), Fg(gt), gt.fade = Lt.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), gt.timeout = setTimeout((() => {
        ag(gt)
      }), 1200))
    }

    function Cg(tt, rt) {
      const Bt = tt.direction - rt;
      Bt !== tt.writtenAngle && tt.KBt && (tt.writtenAngle = Bt, tt.KBt.style.rotate = `${Bt}rad`, Fg(tt))
    }

    function Vg(tt) {
      pg = tt;
      for (const rt of cg) null !== rt.kind && Cg(rt, tt)
    }
    const Tg = (0, Nt.memo)((function() {
        const tt = (0, Nt.useRef)(null);
        return (0, Nt.useEffect)((() => {
          const rt = tt.current,
            Bt = () => {
              const {
                anywhere: tt,
                boxes: Bt
              } = (0, LS.d)();
              rt.classList.toggle("SoundDirectionsHidden", tt), mg = rt.getBoundingClientRect(), yg = Bt;
              for (const rt of cg) Fg(rt)
            };
          let kt = 0;
          const St = () => {
            cancelAnimationFrame(kt), kt = requestAnimationFrame((() => {
              kt = requestAnimationFrame(Bt)
            }))
          };
          Bt(), bg = Bt, window.addEventListener("resize", St);
          const Nt = (0, LS.i)(Bt),
            gt = new ResizeObserver(Bt);
          return gt.observe(rt), () => {
            gt.disconnect(), Nt(), window.removeEventListener("resize", St), cancelAnimationFrame(kt), bg = null, mg = null, yg = []
          }
        }), []), (0, Nt.useEffect)((() => {
          const tt = (0, yN.c)("turnSoundCues", Vg),
            rt = (0, hg.d)(sg);
          return () => {
            rt(), tt(), cg.forEach(ag), jg.clear()
          }
        }), []), (0, xt.jsx)("div", {
          ref: tt,
          className: "SoundDirections",
          children: cg.map(((tt, rt) => (0, xt.jsx)("div", {
            ref: rt => {
              tt.KBt = rt
            },
            className: "SoundCue SoundCueIdle"
          }, rt)))
        })
      })),
      ug = (0, Nt.memo)((function() {
        const {
          clientEscMenuOptions: tt
        } = (0, Zt.j)(["clientEscMenuOptions"]);
        return tt.showSoundDirections ? (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)(Tg, {}), (0, xt.jsx)(Jg, {})]
        }) : null
      })),
      Jg = (0, Nt.memo)((function() {
        const [tt, rt] = (0, Nt.useState)((() => {
          var tt;
          return null === (tt = Mt.gameBridge.latest("localPlayerAlive")) || void 0 === tt || tt
        }));
        return (0, Ht.c)("localPlayerAliveSet", rt), (0, LS.h)(!tt), null
      }));
    var Ag = Bt(41706);
    const qg = (0, Nt.memo)((function() {
      const {
        clientEscMenuOptions: tt
      } = (0, Zt.j)(["clientEscMenuOptions"]), rt = tt.showTeamSymbols;
      return (0, Nt.useEffect)((() => {
        (0, Ag.e)(rt)
      }), [rt]), null
    }));
    var zg = Bt(6545),
      lg = Bt(42495),
      og = Bt(1590);
    const eg = {},
      Hg = (0, Nt.memo)((function() {
        const tt = (0, Nt.useRef)({}),
          [, rt] = (0, Nt.useReducer)((tt => tt + 1), 0);
        (0, Dt.e)("setDirectionArrow", (Bt => {
          let {
            id: kt,
            position: St,
            style: Nt,
            text: gt,
            yk: Lt
          } = Bt;
          const Yt = tt.current,
            Dt = Nt || eg,
            dt = gt,
            xt = Yt[kt];
          if (!xt) return Yt[kt] = {
            position: St,
            style: Dt,
            text: dt,
            shouldShowDistance: Lt,
            KBt: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void rt();
          const nt = !DS()(xt.style, Dt) || !DS()(xt.text, dt) || xt.shouldShowDistance !== Lt;
          xt.position = St, xt.style = Dt, xt.text = dt, xt.shouldShowDistance = Lt, nt && rt()
        })), (0, Dt.e)("clearDirectionArrow", (Bt => {
          let {
            id: kt
          } = Bt;
          const St = tt.current;
          if (null === kt)
            for (const tt in St) delete St[tt];
          else delete St[kt];
          rt()
        })), (0, Nt.useEffect)((() => {
          const rt = tt.current,
            Bt = (0, og.fb)((() => {
              ! function(tt) {
                const rt = Mt.gameBridge.lookup("localPos", null),
                  Bt = zg.c - vg,
                  kt = (0, zg.i)() - vg;
                for (const St in tt) {
                  const Nt = tt[St];
                  if (!Nt.KBt) continue;
                  const gt = Mt.gameBridge.lookup("screenPos", Nt.position),
                    Lt = gt.x - 50,
                    Yt = gt.y - 50;
                  gt.x === Nt.lastScreenX && gt.y === Nt.lastScreenY || (Nt.lastScreenX = gt.x, Nt.lastScreenY = gt.y, Nt.KBt.style.translate = `${gt.x}vw ${gt.y}vh`, Nt.chevronElement && (Nt.chevronElement.style.rotate = `${lt.c.fastATan2(Yt,Lt)}rad`));
                  const Dt = Math.abs(Lt) < Bt && Math.abs(Yt) < kt;
                  if (Dt !== Nt.onScreen && (Nt.onScreen = Dt, Nt.KBt.classList.toggle("DirectionArrowOnScreen", Dt)), Nt.shouldShowDistance && Nt.distanceElement) {
                    const tt = Nt.position[0] - rt[0],
                      Bt = Nt.position[1] - rt[1],
                      kt = Nt.position[2] - rt[2],
                      St = Math.round(Math.sqrt(tt * tt + Bt * Bt + kt * kt));
                    (-1 === Nt.lastRenderedDist || (0, lg.b)(St, Nt.lastRenderedDist, Nt.lastDistUpdateTime)) && (Nt.distanceElement.textContent = `${St}m`, Nt.lastRenderedDist = St, Nt.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(rt)
            }));
          return () => {
            Bt();
            for (const tt in rt) delete rt[tt]
          }
        }), []);
        const Bt = tt.current;
        return (0, xt.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Bt).map((tt => {
            var rt;
            let [kt, St] = tt;
            const Nt = null !== (rt = (0, ot.Dc)(St.style)) && void 0 !== rt ? rt : "#ffffff";
            return (0, xt.jsxs)("div", {
              ref: tt => {
                Bt[kt] && (Bt[kt].KBt = tt)
              },
              className: "DirectionArrow",
              style: {
                fontSize: St.style.fontSize,
                opacity: St.style.opacity
              },
              children: [(0, xt.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: tt => {
                  Bt[kt] && (Bt[kt].chevronElement = tt)
                },
                children: [(0, xt.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, xt.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, xt.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, xt.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, xt.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Nt
                    }
                  }), (0, xt.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Nt
                    }
                  })]
                })]
              }), (0, xt.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Nt,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Nt}`
                }
              }), St.text && (0, xt.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Nt,
                  fontWeight: St.style.fontWeight,
                  fontStyle: St.style.fontStyle
                },
                children: (0, xt.jsx)(dt.c, {
                  text: St.text
                })
              }), St.shouldShowDistance && (0, xt.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: tt => {
                  Bt[kt] && (Bt[kt].distanceElement = tt)
                },
                style: {
                  color: Nt,
                  fontWeight: St.style.fontWeight,
                  fontStyle: St.style.fontStyle
                }
              })]
            }, kt)
          }))
        })
      })),
      vg = .5;
    const Ig = (0, Nt.memo)((function(tt) {
        let {
          isTouchScreen: rt
        } = tt;
        return (0, xt.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, xt.jsx)(tL, {}), rt && (0, xt.jsx)(zk, {})]
        })
      })),
      Gg = {
        readyForNext: 0,
        running: 1
      },
      Rg = 50;

    function Eg(tt) {
      console.assert(tt.state.current === Gg.readyForNext);
      const rt = tt.queue.current,
        Bt = tt.foreground.current;
      if (rt.length > 0 && Bt) {
        const {
          toFraction: kt,
          toDuration: St
        } = rt.shift();
        tt.state.current = Gg.running, Bt.style.transition = `transform ${Math.max(St-Rg,0)}ms linear`, Bt.classList.remove("Complete"), tt.timeout.current = setTimeout((() => {
          Bt.style.transform = `scaleX(${kt})`, tt.timeout.current = setTimeout((() => {
            1 === kt && Bt.classList.add("Complete"), tt.state.current = Gg.readyForNext, Eg(tt)
          }), Math.max(St - Rg, 0))
        }), Rg)
      }
    }

    function tL() {
      const tt = (0, Nt.useRef)([]),
        rt = (0, Nt.useRef)(Gg.readyForNext),
        Bt = (0, Nt.useRef)(void 0),
        kt = (0, Nt.useRef)(null),
        St = (0, Nt.useRef)({
          queue: tt,
          state: rt,
          timeout: Bt,
          foreground: kt
        }),
        gt = (0, Xt.h)("showProgressBar");
      if ((0, Nt.useLayoutEffect)((() => (gt && rt.current === Gg.readyForNext && Eg(St.current), () => {
          rt.current = Gg.readyForNext, clearTimeout(Bt.current), gt && (tt.current.length = 0)
        })), [gt]), (0, Nt.useEffect)((() => (0, EN.i)((() => {
          clearTimeout(Bt.current), rt.current = Gg.readyForNext, tt.current.length = 0;
          const St = kt.current;
          St && (St.style.transition = "none", St.style.transform = "scaleX(0)", St.classList.remove("Complete"))
        }))), []), (0, Dt.e)("progressBarUpdate", (Bt => {
          let {
            toFraction: kt,
            toDuration: Nt
          } = Bt;
          tt.current.push({
            toFraction: kt,
            toDuration: Nt
          }), rt.current === Gg.readyForNext && Eg(St.current)
        })), !gt) return null;
      return (0, xt.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, xt.jsx)("div", {
          className: "ProgressBarForeground",
          ref: kt,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var rL = Bt(7197),
      BL = Bt(4562);
    const kL = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function SL() {
      const tt = document.documentElement;
      return EB.O.map(ir.E).filter((rt => tt.classList.contains(rt)))
    }

    function NL(tt) {
      const rt = document.documentElement;
      return rt.classList.remove(...tt), () => {
        rt.classList.add(...tt)
      }
    }

    function gL(tt) {
      const {
        isTouchScreen: rt
      } = (0, Zt.j)(["isTouchScreen"]);
      (0, Nt.useLayoutEffect)((() => {
        if (!rt) return;
        const Bt = tt.current,
          kt = document.querySelector(`.${Lg.x}`),
          St = tt => {
            const rt = () => {
              const rt = tt.querySelector(BL.m),
                kt = SL();
              rt && (0, BL.H)(rt, kt.length > 0, (() => NL(kt)));
              const St = `${Math.floor(function(tt,rt,Bt){const kt=document.documentElement,St=kt.classList.contains((0,ir.H)("menu")),Nt=kt.style.getPropertyValue((0,ir.N)("menu"));if(!St&&""===Nt)return tt.getBoundingClientRect().left;const gt=rt?(0,BL.o)(rt):()=>{},Lt=NL(Bt);kt.classList.remove((0,ir.H)("menu")),kt.style.removeProperty((0,ir.N)("menu"));const Yt=tt.getBoundingClientRect().left;return Lt(),gt(),St&&kt.classList.add((0,ir.H)("menu")),""!==Nt&&kt.style.setProperty((0,ir.N)("menu"),Nt),Yt}(tt,rt,kt)-Bt.getBoundingClientRect().left-4)}px`;
              Bt.style.getPropertyValue("--InGameHeaderMaxWidth") !== St && Bt.style.setProperty("--InGameHeaderMaxWidth", St)
            };
            rt();
            const St = new ResizeObserver(rt);
            St.observe(tt), St.observe(kt), window.addEventListener("resize", rt);
            const Nt = () => kL.map((tt => document.documentElement.style.getPropertyValue(tt))).join();
            let gt = Nt();
            const Lt = new MutationObserver((() => {
              const tt = Nt();
              tt !== gt && (gt = tt, rt())
            }));
            Lt.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Yt = (0, Ut.j)(ir.g, rt),
              Dt = new MutationObserver((() => {
                (function(tt) {
                  if (SL().length > 0) return !0;
                  const rt = tt.querySelector(BL.m);
                  return null !== rt && (0, BL.t)(rt)
                })(tt) && rt()
              }));
            return Dt.observe(tt, {
              childList: !0,
              subtree: !0
            }), () => {
              St.disconnect(), Lt.disconnect(), Dt.disconnect(), Yt(), window.removeEventListener("resize", rt);
              const Bt = tt.querySelector(BL.m);
              Bt && (0, BL.o)(Bt)
            }
          },
          Nt = () => kt.querySelector(".TopRightIconsContainer"),
          gt = Nt();
        let Lt;
        if (gt) Lt = St(gt);
        else {
          const tt = new MutationObserver((() => {
            const rt = Nt();
            rt && (tt.disconnect(), Lt = St(rt))
          }));
          tt.observe(kt, {
            childList: !0,
            subtree: !0
          }), Lt = () => {
            tt.disconnect()
          }
        }
        return () => {
          Lt(), Bt.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [rt, tt])
    }
    var LL = Bt(3278),
      YL = Bt(6723),
      DL = Bt(1960),
      dL = Bt(2139),
      xL = Bt(2153),
      nL = Bt(1375),
      UL = Bt(3165),
      ML = Bt(1784);
    const iL = 2e4,
      WL = 6e5,
      fL = new Set;

    function KL() {
      const {
        gameEntrySource: tt,
        loadingOverlayVisible: rt
      } = (0, Zt.j)(["gameEntrySource", "loadingOverlayVisible"]), Bt = (0, Ht.e)("connectedGame", (tt => (0, UL.j)(tt) ? tt.lobbyName : null)), kt = (0, Ht.h)("localPlayerAlive"), gt = (0, Ht.e)("players", (tt => null !== tt.localId && void 0 !== tt.byId[tt.localId])), [Lt, Yt] = (0, Nt.useState)(null);
      return !rt && kt && gt && null !== Bt && Lt !== Bt && Yt(Bt), (0, Nt.useEffect)((() => {
        if (!(0, UL.k)(tt) || null === Lt || Lt !== Bt || fL.has(Lt)) return;
        const rt = setTimeout((() => {
          fL.add(Lt), async function(tt) {
            const rt = await nL.userContextManager.getCurrentUserContext();
            let Bt;
            try {
              Bt = (await DL.e.getWorldOwnerFriendOffer(rt)).owner
            } catch (Nt) {
              return void console.warn("Couldn't ask who owns this world", Nt)
            }
            if (!Bt || (0, UL.p)(Bt.name, Date.now())) return;
            const kt = Bt;
            ! function(tt, rt) {
              const Bt = Date.now() + WL;
              let kt = Date.now(),
                St = 0;
              const Nt = () => {
                const gt = Date.now(),
                  Lt = Mt.gameBridge.latest("connectedGame");
                Lt.lobbyName !== tt || gt > Bt || (null === Lt.websocketUrl ? kt = 1 / 0 : kt === 1 / 0 && !Zt.e.get("loadingOverlayVisible") && Mt.gameBridge.latest("localPlayerAlive") && (kt = gt + iL), St = gt < kt || !Mt.gameBridge.latest("localPlayerAlive") || Zt.e.get("isUiHidden") || Zt.e.get("isUiHiddenByCamera") || (0, ct.isTypingInInput)() || Zt.e.get("loadingOverlayVisible") || (0, gB.s)() || (0, LL.f)() || (0, ML.l)() ? 0 : St + 1, St >= 2 ? rt() : setTimeout(Nt, 500))
              };
              Nt()
            }(tt, (() => {
              (0, UL.f)(dL.d.getSocialState().friends, kt.name) || ((0, UL.m)(kt.name, Date.now()), xL.m.showWorldOwnerOffer(kt), (0, St.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Lt).catch((tt => {
            console.error("Failed to offer the world's owner as a friend", tt)
          }))
        }), iL);
        return () => {
          clearTimeout(rt)
        }
      }), [tt, Lt, Bt]), null
    }
    Bt(3918);
    var ZL = Bt(831),
      XL = Bt(2900),
      QL = Bt(42503),
      wL = Bt(4739),
      hL = Bt(3260),
      OL = Bt(3915),
      jL = Bt(6797);
    const PL = "dailyDropInGameAnnounced";

    function cL(tt) {
      const rt = ZL.d.save_prompt_where_v1;
      return tt.signIn && ("hud_chip" === rt || "exit_sheet" === rt) && (0, XL.d)("signIn")
    }

    function bL() {
      const {
        userContext: tt
      } = (0, zS.e)(), rt = (0, Nt.useRef)(tt);
      rt.current = tt;
      const {
        health: Bt,
        shield: kt
      } = (0, Ht.h)("health");
      mL(Bt), mL(kt), (0, QL.c)((() => {
        (0, hL.I)(Date.now())
      })), (0, Nt.useEffect)((() => {
        let tt = 0;
        const Bt = setInterval((() => {
          const Bt = Date.now();
          "inGame" === Zt.e.get("gameState") && Mt.gameBridge.latest("localPlayerAlive") && !Zt.e.get("loadingOverlayVisible") && !document.hidden && (0, hL.c)(1e3);
          const kt = (0, hL.u)();
          kt >= 18e4 && (0, hL.h)() && async function(tt) {
              var rt;
              return {
                signIn: !tt.isLoggedIn() && (0, OL.g)().length > 0 && await (0, XL.g)(),
                appDownload: null !== (0, XL.o)(),
                dailyDrop: "ready" === (null === (rt = (0, wL.g)(tt.dailyDrop, Date.now())) || void 0 === rt ? void 0 : rt.kind)
              }
            }(rt.current).then((tt => {
              (0, hL.Q)(tt),
              function(tt) {
                cL(tt) || tt.dailyDrop && (0, hL.n)("daily_drop_ingame_v1")
              }(tt)
            }), (tt => {
              console.error("Couldn't read who the in-game prompts may ask", tt)
            })), tt = (0, hL.C)(Bt) ? 0 : tt + 1,
            function(tt, rt, Bt, kt) {
              var St;
              const Nt = (0, hL.q)();
              if (null === Nt || (0, hL.x)()) return;
              const gt = !tt.isLoggedIn(),
                Lt = ZL.d.save_prompt_where_v1;
              if (Nt.signIn && gt && "hud_chip" === Lt && rt >= 3e5 && !(0, hL.d)() && (0, hL.g)("signIn", "hud")) return void(0, hL.T)(!0);
              if (gt && cL(Nt)) return;
              if (!Bt) return;
              const Yt = tt.dailyDrop;
              if (null !== Yt && Nt.dailyDrop && "toast" === ZL.d.daily_drop_ingame_v1 && rt >= 18e4 && "ready" === (null === (St = (0, wL.g)(Yt, kt)) || void 0 === St ? void 0 : St.kind) && Qt.i.getItem(PL) !== Yt.collected.length && (0, hL.i)()) return Qt.i.setItem(PL, Yt.collected.length), (0, wL.q)("daily_drop.shown", "toast"), void xL.m.showInGamePrompt("dailyDrop");
              if (rt < 6e5) return;
              const Dt = Nt.signIn && gt && (0, XL.d)("signIn");
              Dt && (0, hL.n)("save_prompt_where_v1"), Dt && "in_game" === Lt && (0, hL.g)("signIn", "in_game") ? xL.m.showInGamePrompt("signIn") : Nt.appDownload && !Dt && ((0, hL.n)("app_prompt_ingame_v1"), "in_game" === ZL.d.app_prompt_ingame_v1 && (0, hL.g)("appDownload", "in_game") && xL.m.showInGamePrompt("appDownload"))
            }(rt.current, kt, tt >= 2, Bt)
        }), 1e3);
        return () => {
          clearInterval(Bt)
        }
      }), []), (0, Nt.useEffect)((() => (0, jL.h)()), []);
      const [St, gt] = (0, Nt.useState)(hL.G);
      return (0, Nt.useEffect)((() => (gt((0, hL.G)()), (0, hL.M)((() => {
        gt((0, hL.G)())
      })))), []), !St || tt.isLoggedIn() ? null : (0, xt.jsx)(yL, {})
    }

    function mL(tt) {
      const rt = (0, Nt.useRef)(null),
        Bt = !(0, EN.f)();
      (0, Nt.useEffect)((() => (0, EN.i)((() => {
        rt.current = null
      }))), []), (0, Nt.useEffect)((() => {
        var kt;
        Bt && null !== tt && !0 === (null === (kt = rt.current) || void 0 === kt ? void 0 : kt.own) && tt < rt.current.value && (0, hL.I)(Date.now()), rt.current = null === tt ? null : {
          value: tt,
          own: Bt
        }
      }), [tt, Bt])
    }

    function yL() {
      const {
        t: tt
      } = (0, wt.B)(), {
        menuStack: rt,
        isTouchScreen: Bt
      } = (0, Zt.j)(["menuStack", "isTouchScreen"]), kt = rt.length > 0;
      if (kt && Bt) return null;
      const St = (0, xt.jsxs)("div", {
        className: kt ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, xt.jsxs)(PS.l, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, hL.j)() && (0, hL.P)("prompt.accept", "hud", "signIn"), (0, OL.j)("hud")
          },
          children: [(0, xt.jsx)(Ct.b, {
            name: "shield"
          }), tt("savePrompt:chip")]
        }), (0, xt.jsx)(PS.X, {
          className: "SaveProgressChipClose",
          ariaLabel: tt("savePrompt:close"),
          onClick: () => {
            (0, hL.P)("prompt.dismiss", "hud", "signIn"), (0, hL.T)(!1)
          },
          children: (0, xt.jsx)(Ct.b, {
            name: "xmark"
          })
        })]
      });
      return kt ? (0, bB.createPortal)(St, document.body) : St
    }
    var FL = Bt(2738);
    const pL = (0, Nt.memo)((function(tt) {
        let {
          durationMs: rt,
          endsAtMs: Bt
        } = tt;
        const [, kt] = (0, Nt.useReducer)((tt => tt + 1), 0), St = null === Bt ? rt : Math.max(Bt - Date.now(), 0);
        return (0, Nt.useEffect)((() => {
          if (null === Bt || St <= 0) return;
          const tt = setTimeout(kt, St - 1e3 * (Math.ceil(St / 1e3) - 1));
          return () => {
            clearTimeout(tt)
          }
        })), (0, xt.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, lt.Q)(St)
        })
      })),
      aL = (0, Nt.memo)((function() {
        const tt = (0, Ht.h)("localEffects");
        return (0, xt.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(tt).map((tt => {
            let [rt, {
              icon: Bt,
              displayName: kt,
              durationMs: St,
              endsAtMs: Nt,
              level: gt
            }] = tt;
            return (0, xt.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, xt.jsx)(FL.c, {
                icon: Bt,
                className: "EffectInfoIcon"
              }), (0, xt.jsxs)("div", {
                className: Lt()("EffectInfoRightSide", {
                  Untimed: null === St
                }),
                children: [(0, xt.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, xt.jsx)(dt.c, {
                    text: null !== kt && void 0 !== kt ? kt : rt,
                    className: "EffectInfoName SmallTextBold"
                  }), gt > 1 && (0, xt.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, lt.B)(gt)
                  })]
                }), null !== St && (0, xt.jsx)(pL, {
                  durationMs: St,
                  endsAtMs: Nt
                })]
              })]
            }, rt)
          })), (0, xt.jsx)(fS.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var sL = Bt(2841),
      CL = Bt(7143);

    function VL(tt) {
      let {
        className: rt,
        style: Bt,
        vw: kt,
        maxPx: St,
        children: Nt
      } = tt;
      console.assert("number" === typeof kt && "number" === typeof St, "vw and maxPx passed to Text must be numbers");
      const gt = window.innerWidth * (kt / 100) > St ? `${St}px` : `${kt}vw`;
      return (0, xt.jsx)("div", {
        className: rt,
        style: {
          ...Bt,
          fontSize: gt
        },
        children: Nt
      })
    }
    var TL = Bt(42507);

    function uL(tt) {
      let {
        tasks: rt,
        lastDisplayedTasks: Bt
      } = tt;
      return (0, xt.jsx)(xt.Fragment, {
        children: Object.keys(rt).map((tt => (0, xt.jsx)(JL, {
          task: rt[tt],
          lastDisplayedAs: Bt[tt]
        }, rt[tt].text)))
      })
    }

    function JL(tt) {
      let {
        task: rt,
        lastDisplayedAs: Bt
      } = tt;
      const [kt, St] = (0, Nt.useState)(null !== Bt && void 0 !== Bt && Bt.progress ? Bt.progress / rt.goal : 0), [gt, Lt] = (0, Nt.useState)(!1), [Yt, Dt] = (0, Nt.useState)(rt.claimed || !1);
      return (0, Nt.useEffect)((() => {
        St(rt.progress / rt.goal)
      }), [rt.progress, rt.goal]), Yt ? null : (0, xt.jsxs)("div", {
        className: "Task",
        children: [(0, xt.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, xt.jsx)(VL, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: rt.text
          })
        }), rt.progress < rt.goal ? (0, xt.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== kt ? (0, xt.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * kt + "%"
            }
          }) : null, (0, xt.jsx)("div", {
            className: "TaskProgressText",
            children: `${rt.progress}/${rt.goal}`
          })]
        }) : (0, xt.jsx)(PS.l, {
          className: "ClaimRewardButton",
          onClick: () => {
            Lt(!0)
          },
          children: (0, xt.jsx)(VL, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), gt ? (0, xt.jsx)(AL, {
          task: rt,
          close: () => {
            rt.claimed = !0, Dt(!0), Lt(!1)
          }
        }) : null]
      })
    }

    function AL(tt) {
      let {
        task: rt,
        close: Bt
      } = tt;
      const [kt, St] = (0, Nt.useState)({}), [gt, Lt] = (0, Nt.useState)("closed");
      (0, Nt.useEffect)((() => {
        let tt;
        return "animStart" === gt && (tt = setTimeout((() => {
          Lt("animEnd")
        }), 700)), () => {
          clearTimeout(tt)
        }
      }), [gt]), (0, TL.e)((() => {
        Mt.gameBridge.send("completeTask", rt.text)
      }));
      const Yt = (0, Xt.n)("currencyAmounts");
      return (0, xt.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === gt)
            if (0 === rt.rewards.length) Bt(), Mt.gameBridge.send("completeTask", rt.text);
            else {
              const tt = {
                ...yS.c.get("currencyAmounts")
              };
              for (const rt in kt) tt[rt] = {
                ...tt[rt],
                amount: tt[rt].amount + kt[rt]
              };
              yS.c.apply({
                currencyAmounts: tt
              }), Lt("closed")
            }
          else "closed" === gt && (St(rt.rewards.pop()), Lt("animStart"))
        },
        children: [(0, xt.jsx)("img", {
          className: "Chest",
          alt: "closed" !== gt ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==gt?"open":"closed"}.png`
        }), (0, xt.jsx)("div", {
          className: "Rewards",
          children: "closed" !== gt ? Object.keys(kt).map((tt => {
            const rt = null === Yt || void 0 === Yt ? void 0 : Yt[tt];
            return !rt || rt.hidden ? null : (0, xt.jsxs)("div", {
              className: "Reward",
              children: [(0, xt.jsx)(Ct.b, {
                name: rt.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: rt.iconColour
                }
              }), (0, xt.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === gt ? 0 : kt[tt]
              })]
            }, tt)
          })) : null
        }), "animStart" === gt ? (0, xt.jsx)(qL, {}) : null, (0, xt.jsx)("div", {
          className: "ChestsLeft",
          children: rt.rewards.length
        })]
      })
    }

    function qL() {
      const [tt, rt] = (0, Nt.useState)(0);
      (0, Nt.useEffect)((() => {
        rt(1)
      }), []);
      return (0, xt.jsx)(xt.Fragment, {
        children: Array.from({
          length: 40
        }).map(((rt, Bt) => (0, xt.jsx)(Ct.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * tt * Math.cos(Bt / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * tt * Math.sin(Bt / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === tt ? 1 : 0
          }
        }, Bt)))
      })
    }

    function zL() {
      setTimeout((() => {
        const tt = new Image,
          rt = new Image;
        tt.src = "/textures/miscImages/Treasure Chest open.png", rt.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    Zt.e.get("requiredLibrariesLoaded") ? zL() : Ut.g.subscribe("requiredLibrariesLoaded", zL);
    var lL = Bt(5453),
      oL = Bt(1912);

    function eL(tt) {
      var rt, Bt;
      let {
        byId: kt,
        localId: St
      } = tt;
      return null === St ? null : null !== (rt = null === (Bt = kt[St]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : null
    }

    function HL(tt) {
      let {
        lbStats: rt,
        storedState: Bt = {}
      } = tt;
      const {
        userContext: kt
      } = (0, zS.e)(), St = (0, Ht.e)("players", eL), [gt, Lt] = (0, Nt.useState)(Bt.selectedCat || (null === rt || void 0 === rt ? void 0 : rt[0]) || null), [Yt, nt] = (0, Nt.useState)(Bt.selectedTimeframe || "Today"), [Ut, it] = (0, Nt.useState)(null);
      (0, Nt.useEffect)((() => {
        null === gt && null !== rt && rt.length > 0 && Lt(rt[0])
      }), [rt, gt]);
      const [Wt, ft] = (0, Nt.useState)(Bt.seeingTop || !1), [Kt, Zt] = (0, Nt.useState)(!1), Xt = (0, Nt.useRef)(null), Qt = (0, Nt.useCallback)((() => {
        null !== gt && null !== Yt && (Xt.current = {
          category: gt.value,
          timeframe: Yt,
          seeTop: Wt
        }, Mt.gameBridge.send("requestLeaderboard", {
          category: gt.value,
          timeframe: Yt,
          seeTop: Wt
        }), ht(!0), ct && bt(null))
      }), [gt, Yt, Bt, Wt]);
      (0, Nt.useEffect)((() => {
        Qt(), Bt.selectedCat = gt, Bt.selectedTimeframe = Yt, Bt.seeingTop = Wt
      }), [gt, Yt, Bt, Wt, Qt]), (0, Nt.useEffect)((() => {
        if ((null === Ut || void 0 === Ut ? void 0 : Ut.length) > 0)
          if (Wt) Wt && Zt(null === Ot(Ut));
          else {
            for (const tt of Ut)
              if (1 === tt.place) return void Zt(!1);
            Zt(!0)
          }
      }), [Ut, Wt]), (0, Dt.e)("leaderboardResponse", (tt => {
        let {
          category: rt,
          timeframe: Bt,
          seeTop: kt,
          data: St
        } = tt;
        const Nt = Xt.current;
        rt === (null === Nt || void 0 === Nt ? void 0 : Nt.category) && Bt === Nt.timeframe && kt === Nt.seeTop && (it(St), ht(!1))
      }));
      const [wt, ht] = (0, Nt.useState)(!0);

      function Ot(tt) {
        const rt = eL(Mt.gameBridge.latest("players"));
        for (let Bt = 0; Bt < tt.length; Bt++)
          if (tt[Bt].name === rt) return tt[Bt].place;
        return null
      }
      const [jt, Pt] = (0, Nt.useState)(!1), [ct, bt] = (0, Nt.useState)(null);
      return (0, Nt.useEffect)((() => {
        if (Ut && !jt) {
          const tt = Ot(Ut);
          null !== tt && tt < (Bt.lastSeenPlayerPlace || 0) && bt(Bt.lastSeenPlayerPlace - tt), Pt(!0)
        }
      }), [Ut, Bt, jt]), (0, Nt.useEffect)((() => () => {
        (null === Ut || void 0 === Ut ? void 0 : Ut.length) > 0 && (Bt.lastSeenPlayerPlace = Ot(Ut))
      }), [Ut, Bt]), kt.isLoggedIn() ? (0, xt.jsxs)(xt.Fragment, {
        children: [(0, xt.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, xt.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, xt.jsx)(lL.e, {
              options: rt,
              value: gt,
              onChange: tt => {
                Lt(tt)
              }
            })
          }), (0, xt.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, xt.jsx)(lL.e, {
              options: lt.wc,
              value: Yt,
              onChange: tt => {
                nt(tt.label)
              }
            })
          }), Kt ? (0, xt.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              ft(!Wt)
            },
            children: Wt ? "See Yourself" : "See Top"
          }) : null]
        }), (0, xt.jsx)("div", {
          className: "LBTableWrapper",
          children: wt ? (0, xt.jsx)("div", {
            className: "LoaderContainer",
            children: (0, xt.jsx)(oL.c, {})
          }) : null === ct ? (0, xt.jsxs)("table", {
            className: "LBTable",
            children: [(0, xt.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, xt.jsxs)("tr", {
                children: [(0, xt.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, xt.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, xt.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: gt.label.toUpperCase()
                })]
              })
            }), (0, xt.jsx)("tbody", {
              children: Ut.map((tt => (0, xt.jsxs)("tr", {
                className: "LBTableTR " + (tt.name === St ? "LBTableTRYou" : ""),
                children: [(0, xt.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${tt.place}`
                }), (0, xt.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, xt.jsx)(dt.c, {
                    text: [{
                      entityName: tt.name
                    }]
                  })
                }), (0, xt.jsx)("td", {
                  className: "LBTableTD",
                  children: tt.stat
                })]
              }, tt.place)))
            })]
          }) : (0, xt.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              bt(null)
            },
            children: (0, xt.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, xt.jsx)("div", {
                className: "TriangleUp"
              }), (0, xt.jsx)("div", {
                className: "LBIncreaseText",
                children: `${ct} Place${ct>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, xt.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, xt.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, xt.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var vL = Bt(4589);
    const IL = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        onClose: Bt
      } = tt;
      (0, Pt.b)();
      const kt = (0, Xt.n)("_tasks"),
        St = (0, Xt.n)("_availableLeaderboards"),
        [gt, Lt] = (0, Nt.useState)({});
      kt && Object.keys(kt).length > 0 && 0 === Object.keys(gt).length && Lt(kt);
      const [Yt] = (0, Nt.useState)({
        tasks: {},
        leaderboard: {}
      }), Dt = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!kt && Object.keys(kt).length > 0,
          content: (0, xt.jsx)(uL, {
            tasks: kt,
            lastDisplayedTasks: gt
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === St || void 0 === St ? void 0 : St.length) > 0,
          content: (0, xt.jsx)(HL, {
            lbStats: St,
            storedState: Yt.leaderboard
          })
        }
      };

      function dt() {
        for (const tt in Dt)
          if (Dt[tt].getIsDefined()) return tt;
        return null
      }
      const [nt, Ut] = (0, Nt.useState)(dt());

      function Mt() {
        Lt({
          ...kt
        }), Bt()
      }(0, Nt.useEffect)((() => {
        nt || Ut(dt())
      }), [dt()]), (0, CL.b)(!0, nt && rt), (0, Nt.useEffect)((() => {
        rt && !nt && (console.log("CLOSE"), Mt())
      }), [rt, nt]);
      const [it, Wt] = (0, Nt.useState)(!1);
      return (0, Nt.useEffect)((() => {
        rt && nt && !it && Wt(!0)
      }), [rt, it, nt]), (0, Nt.useEffect)((() => {
        !it && kt && "tasks" !== nt && Ut("tasks")
      }), [it, kt, nt]), (0, xt.jsx)(xt.Fragment, {
        children: nt ? (0, xt.jsx)(bS.d, {
          className: "RetentionFeaturesWrapper",
          show: rt,
          children: (0, xt.jsxs)(wS.d, {
            close: Mt,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, xt.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, xt.jsx)(RL, {}), (0, xt.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, xt.jsx)(GL, {
                  setCategory: Ut,
                  menuCategories: Dt,
                  selectedCat: nt
                }), (0, xt.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Dt[nt].content
                })]
              })]
            }), (0, xt.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: SB.featureFlags.useDiscord && (0, xt.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, xt.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, xt.jsx)(EL, {
                    tasks: kt
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function GL(tt) {
      let {
        selectedCat: rt,
        setCategory: Bt,
        menuCategories: kt
      } = tt;
      return (0, xt.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(kt).map((tt => kt[tt].getIsDefined() ? (0, xt.jsx)(OS.d, {
          level: 2,
          className: "MenuHeaderCategory " + (tt === rt ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            Bt(tt)
          },
          children: kt[tt].Title
        }, tt) : null))
      })
    }

    function RL() {
      const tt = (0, Xt.n)("currencyAmounts");
      return (0, xt.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== tt && void 0 !== tt ? tt : {}).map((rt => {
          const Bt = tt[rt];
          return Bt.hidden ? null : (0, xt.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, xt.jsx)(Ct.b, {
              name: Bt.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Bt.iconColour
              }
            }), (0, xt.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Bt.amount
            })]
          }, rt)
        }))
      })
    }

    function EL(tt) {
      let {
        tasks: rt
      } = tt;
      return (0, xt.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Qt.i.setItem("DiscordPressed", !0), Mt.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, vL.c)("discord_visit"), "joinDiscord" in rt && Ut.g.Fx("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, xt.jsx)(Ct.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, xt.jsx)(sL.d, {})]
      })
    }
    var tY = Bt(39230),
      rY = Bt(7251),
      BY = Bt(459),
      kY = Bt(1491),
      SY = Bt(1787),
      NY = Bt(5726),
      gY = Bt(3039),
      LY = Bt(3111),
      YY = Bt(2634),
      DY = Bt(1518),
      dY = Bt(42511),
      xY = Bt(42514),
      nY = Bt(42517);

    function UY() {
      return (0, xt.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((tt, rt) => (0, xt.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, xt.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, xt.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, xt.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, xt.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, xt.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, rt)))
      })
    }
    var MY = Bt(42523),
      iY = Bt(42527),
      WY = Bt(5591);

    function fY(tt) {
      let {
        playersHere: rt,
        exclude: Bt,
        Xp: kt
      } = tt;
      const {
        t: St
      } = (0, wt.B)(), gt = (0, WY.l)(WY.h), [Lt, Yt] = (0, Nt.useState)([]), Dt = [], dt = (tt, rt) => {
        const kt = [...Bt, ...Dt.map((tt => tt.player.name))];
        Dt.length < 3 && !(0, xY.m)(kt, tt.name) && Dt.push({
          player: tt,
          status: rt
        })
      };
      for (const Nt of rt) dt((0, iY.g)(Nt.name, Nt.cosmetics, Nt.ranks), St("worldSocial:inThisWorld"));
      if ("loaded" === gt.state.status)
        for (const Nt of gt.state.recentPlayers) Nt.preview.name && !Nt.preview.isError && dt({
          ...Nt.preview,
          location: {
            status: "offline"
          }
        }, St("worldSocial:playedWithYou"));
      const nt = tt => {
        Yt((rt => [...rt, tt])), kt(tt).finally((() => {
          Yt((rt => rt.filter((rt => rt !== tt))))
        }))
      };
      return (0, xt.jsx)(xt.Fragment, {
        children: Dt.map(((tt, rt) => {
          let {
            player: Bt,
            status: kt
          } = tt;
          return (0, xt.jsx)(iY.e, {
            zIndex: Dt.length - rt,
            player: Bt,
            status: kt,
            onSendFriendRequest: () => {
              nt(Bt.name)
            },
            actions: (0, xt.jsx)(SY.h, {
              tooltipInner: (0, xt.jsx)(xt.Fragment, {
                children: St("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, xt.jsx)(PS.g, {
                className: "FriendRequestButton",
                disabled: Lt.includes(Bt.name),
                ariaLabel: `${St("recentPlayers:addFriend")} ${Bt.name}`,
                onClick: () => {
                  nt(Bt.name)
                },
                children: (0, xt.jsx)(Ct.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Bt.name}`)
        }))
      })
    }
    var KY = Bt(42538),
      ZY = Bt(3052),
      XY = Bt(778),
      QY = Bt(7229);
    const wY = ["auto", "auto_existing"];

    function hY(tt) {
      return wY.includes(tt)
    }

    function OY(tt, rt) {
      const Bt = (0, XY.nb)(tt);
      return null !== rt && (0, XY.nb)(rt) === Bt || (0, QY.e)().some((tt => (0, XY.nb)(tt.name) === Bt))
    }
    const jY = new Set;

    function PY(tt) {
      return `worldSocialSeen:${tt}`
    }

    function cY(tt) {
      return !tt || jY.has(tt) || !0 === Qt.i.getItem(PY(tt))
    }

    function bY(tt) {
      tt && !jY.has(tt) && (jY.add(tt), Qt.i.setItem(PY(tt), !0))
    }
    var mY = Bt(4432),
      yY = Bt(4437);

    function FY(tt) {
      let {
        show: rt,
        onClose: Bt,
        opener: kt
      } = tt;
      const {
        lobbyName: gt,
        shownLobbyName: Lt
      } = (0, Ht.h)("connectedGame");
      return (0, Nt.useEffect)((() => {
        rt && (0, St.reportAnalyticsClick)({
          id: "world_social.open",
          value: kt
        })
      }), [rt]), (0, xt.jsx)(wS.d, {
        show: rt && null !== gt,
        close: Bt,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== kt,
        children: rt && null !== gt && (0, xt.jsx)(pY, {
          lobbyName: gt,
          worldCode: null !== Lt && void 0 !== Lt ? Lt : gt,
          onClose: Bt
        }, gt)
      })
    }

    function pY(tt) {
      var rt;
      let {
        lobbyName: Bt,
        worldCode: kt,
        onClose: gt
      } = tt;
      const {
        t: Lt
      } = (0, wt.B)(), Yt = (0, Nt.useRef)(null), {
        settings: Dt,
        unconfirmed: dt,
        loading: nt,
        change: Ut,
        retry: Mt
      } = (0, dY.l)(Bt), it = (0, dL.p)(), Wt = (0, Ht.h)("players"), ft = (0, Ht.h)("hiddenPlayerNames"), [Kt, Zt] = (0, Nt.useState)([]), [Xt, Qt] = (0, Nt.useState)([]), [ht, Ot] = (0, Nt.useState)(!1), jt = (0, mY.b)(), Pt = (0, Nt.useMemo)((() => {
        var tt, rt;
        const Bt = null === Wt.localId ? null : null !== (tt = null === (rt = Wt.byId[Wt.localId]) || void 0 === rt ? void 0 : rt.name) && void 0 !== tt ? tt : null;
        return Wt.ids.flatMap((tt => {
          const rt = Wt.byId[tt];
          return null !== rt && void 0 !== rt && rt.name && rt.name !== Bt ? [{
            name: rt.name,
            cosmetics: rt.cosmetics,
            ranks: rt.ranks
          }] : []
        }))
      }), [Wt]), ct = (0, Nt.useMemo)((() => (0, xY.j)(it.friends, Bt, Pt.map((tt => tt.name)))), [it.friends, Bt, Pt]), bt = SB.featureFlags.canSeeRealPlayerNames ? Pt.filter((tt => null === (0, DY.c)(tt.name, ft))) : [], mt = null !== Dt && void 0 !== Dt && Dt.canManage ? Dt : null, yt = null !== mt, Ft = null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.visibility) && void 0 !== rt ? rt : null, pt = "whitelist" === (null === mt || void 0 === mt ? void 0 : mt.visibility), st = "private" === Ft || "whitelist" === Ft && !yt, {
        userContext: Vt
      } = (0, zS.e)();
      (0, Nt.useEffect)((() => {
        yt && OY(Bt, Vt.getPersonalWorldLobbyName()) && bY(Vt.whamm)
      }), [yt, Bt, Vt]);
      const Tt = st ? Lt("whitelist" === Ft ? "socialBar:inviteWorldManagersOnly" : yt ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        ut = null === Tt;
      (0, Nt.useEffect)((() => st ? void 0 : xL.m.quietFriendAdded()), [st]), (0, Nt.useEffect)((() => xL.m.quietFriendRequests()), []);
      const Jt = (0, Nt.useRef)(!1);
      (0, Nt.useEffect)((() => {
        const tt = Yt.current,
          rt = !Jt.current;
        Jt.current = !0;
        const Bt = null === document.activeElement || document.activeElement === document.body;
        null !== tt && void 0 !== tt && tt.contains(document.activeElement) || !rt && !Bt || (0, OB.d)() || null === tt || void 0 === tt || tt.focus({
          preventScroll: !0
        })
      }), [ut]), (0, Nt.useEffect)((() => {
        const tt = tt => {
          "Escape" !== tt.key || null !== document.activeElement && document.activeElement !== document.body || gt()
        };
        return document.addEventListener("keydown", tt), () => {
          document.removeEventListener("keydown", tt)
        }
      }), [gt]);
      const At = it.loading && 0 === it.friends.length,
        qt = it.friends.flatMap((tt => tt.name ? [tt.name] : [])),
        zt = Kt.filter((tt => !(0, xY.m)(qt, tt))),
        lt = ct.length + 3,
        ot = zt.length + lt,
        et = ht ? it.requests : it.requests.slice(0, 1),
        vt = async function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Bt of (0, xY.n)(tt, rY.v)) {
            if (!await Ut({
                whitelistAdd: Bt
              }, (tt => (0, xY.t)(tt, Bt, !0)), {
                quiet: rt
              })) return !1
          }
          return !0
        }, It = tt => {
          if (pt && mt) return {
            on: (0, xY.m)(mt.whitelist, tt),
            onChange: rt => {
              (0, St.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: rt ? "on" : "off"
              }), Ut(rt ? {
                whitelistAdd: [tt]
              } : {
                whitelistRemove: tt
              }, (Bt => (0, xY.t)(Bt, [tt], rt)))
            }
          }
        }, Gt = async (tt, rt) => {
          (0, St.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: rt
          });
          const Bt = await (0, LY.i)(tt, "world_social");
          return (0, LY.b)(Bt, tt, {
            announceSent: !1
          }), "failed" !== Bt.kind && ("sent" === Bt.kind && Zt((rt => (0, xY.m)(rt, tt) ? rt : [...rt, tt])), pt && await vt([tt]), !0)
        };
      return (0, xt.jsxs)(OS.d, {
        level: 3,
        surface: "panel",
        ref: Yt,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: tt => {
          tt.target === tt.currentTarget && " " === tt.key && tt.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, xt.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, xt.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Lt("worldSocial:title")
          }), (0, xt.jsx)(PS.k, {
            className: "WorldSocialClose",
            onClick: gt
          })]
        }), (0, xt.jsx)(nY.d, {
          worldCode: kt,
          message: Tt,
          discordInvite: (0, sS.isDiscordClient)(),
          pending: dt
        }), null === Dt && !nt && (0, xt.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: Mt,
          children: Lt("worldSocial:loadFailed")
        }), yt && null !== Ft && (0, xt.jsx)(MY.d, {
          visibility: Ft,
          onPick: tt => {
            (async tt => {
              if (tt === Ft) return;
              (0, St.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: tt
              });
              const rt = [...ZY.c.getRecentlyInvited(Bt), ...Xt],
                kt = "whitelist" === tt && Dt ? (0, xY.f)(ct, rt, Dt.whitelist) : [];
              await Ut({
                setVisibility: tt
              }, (rt => ({
                ...rt,
                visibility: tt
              }))) && await vt(kt)
            })(tt)
          }
        }), it.requests.length > 0 && (0, xt.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, xt.jsx)(NY.f, {
            label: (0, xt.jsxs)(xt.Fragment, {
              children: [(0, xt.jsx)(Ct.b, {
                name: YY.f
              }), " ", Lt("socialBar:requests")]
            }),
            meta: (0, xt.jsxs)(xt.Fragment, {
              children: [it.requests.length, it.requests.length === kY.w && (0, xt.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: Lt("socialBar:limitReached")
              }), !ht && it.requests.length > 1 && (0, xt.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  Ot(!0)
                },
                children: Lt("worldSocial:moreRequests", {
                  count: it.requests.length - 1
                })
              })]
            })
          }), (0, xt.jsx)("div", {
            className: "PlayerRows",
            children: et.map(((tt, rt) => (0, xt.jsx)(iY.e, {
              zIndex: et.length - rt,
              player: tt,
              actions: (0, xt.jsxs)(xt.Fragment, {
                children: [(0, xt.jsx)(SY.h, {
                  tooltipInner: (0, xt.jsx)(xt.Fragment, {
                    children: Lt("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, xt.jsx)(PS.g, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Lt("general:accept")} ${tt.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, LY.f)(tt.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, xt.jsx)(Ct.b, {
                      name: "check"
                    })
                  })
                }), (0, xt.jsx)(SY.h, {
                  tooltipInner: (0, xt.jsx)(xt.Fragment, {
                    children: Lt("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, xt.jsx)(PS.j, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Lt("general:decline")} ${tt.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, LY.f)(tt.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, xt.jsx)(Ct.b, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${tt.name}`)))
          })]
        }), (0, xt.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, xt.jsx)(NY.f, {
            label: (0, xt.jsxs)(xt.Fragment, {
              children: [(0, xt.jsx)(Ct.b, {
                name: YY.e
              }), " ", Lt("socialBar:friends")]
            }),
            meta: it.loaded && !st ? it.friends.length : void 0
          }), (0, xt.jsx)(KY.e, {
            label: Lt("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: Lt("worldSocial:addFriendPlaceholder"),
            onSubmit: async tt => await Gt(tt, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), At && (0, xt.jsx)(UY, {}), !At && (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsxs)("div", {
              className: "PlayerRows",
              children: [zt.map(((tt, rt) => (0, xt.jsx)(iY.e, {
                zIndex: ot - rt,
                player: (0, iY.g)(tt, null),
                status: Lt("worldSocial:requestSent"),
                kn: It(tt)
              }, `request:${tt}`))), !st && ct.map(((tt, rt) => (0, xt.jsx)(iY.d, {
                zIndex: lt - rt,
                row: tt,
                kn: It(tt.friend.name),
                canInvite: (0, xY.b)(Dt) && "here" !== tt.place,
                pending: dt,
                invited: Xt.includes(tt.friend.name),
                onInvite: () => {
                  (async tt => {
                    (0, St.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const rt = () => {
                      Qt((rt => rt.filter((rt => rt !== tt))))
                    };
                    Qt((rt => [...rt, tt]));
                    const kt = (0, xY.q)(Dt, tt);
                    if ("none" !== kt) {
                      const Bt = vt([tt], "quiet" === kt);
                      if ("required" === kt && !await Bt) return void rt()
                    }
                    await (0, gY.j)(tt, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (ZY.c.record(Bt, tt), setTimeout(rt, BY.y)) : rt()
                  })(tt.friend.name)
                }
              }, tt.friend.name))), it.loaded && 0 === it.friends.length && (0, xt.jsx)(fY, {
                playersHere: bt,
                exclude: Kt,
                Xp: tt => Gt(tt, "suggestion")
              })]
            }), pt && it.loaded && 0 === it.friends.length && 0 === zt.length && (0, xt.jsx)("div", {
              className: "WorldSocialEmpty",
              children: Lt("worldSocial:whitelistNoFriends")
            })]
          })]
        }), jt && (0, xt.jsxs)(PS.X, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, yY.f)({
              page: "players",
              source: "invite_popup"
            }), gt()
          },
          children: [(0, xt.jsx)(Ct.b, {
            name: "users-gear"
          }), " ", Lt("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var aY = Bt(4470);

    function sY(tt) {
      let {
        show: rt,
        onClose: Bt,
        option: kt
      } = tt;
      const St = (0, Ht.e)("connectedGame", (tt => (0, aY.e)(tt) ? tt.lobbyName : null));
      return function(tt) {
        const {
          gameEntrySource: rt,
          loadingOverlayVisible: Bt
        } = (0, Zt.j)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: kt
        } = (0, zS.e)(), St = (0, Ht.h)("localPlayerAlive"), gt = (0, Ht.e)("players", (tt => null !== tt.localId && void 0 !== tt.byId[tt.localId])), Lt = (0, Wt.k)(), Yt = (0, Nt.useRef)(null), Dt = (0, Nt.useRef)(null), dt = "worldCreation" === rt, xt = kt.whamm, nt = kt.getPersonalWorldLobbyName();
        (0, Nt.useEffect)((() => {
          var rt;
          null !== tt && (null === (rt = Dt.current) || void 0 === rt ? void 0 : rt.lobbyName) !== tt && null !== uY(tt, dt, xt, nt) && (Dt.current = (0, dY.i)(tt))
        }), [dt, tt, xt, nt]), (0, Nt.useEffect)((() => {
          if (null !== tt && (!Bt && St && gt)) return Lt.whenShown((() => {
            var rt;
            const Bt = Yt.current === tt ? null : uY(tt, dt, xt, nt);
            if (null === Bt) return;
            const kt = (null === (rt = Dt.current) || void 0 === rt ? void 0 : rt.lobbyName) === tt ? Dt.current : (0, dY.i)(tt);
            Dt.current = null, Yt.current = tt,
              function(tt, rt, Bt, kt) {
                const {
                  lobbyName: St
                } = tt, Nt = () => {
                  ! function(tt, rt) {
                    if (!lY()) return void rt(!0);
                    const Bt = performance.now() + qY;
                    let kt = 0;
                    const St = () => {
                      kt = lY() ? 0 : kt + 1, kt >= 2 ? rt(!0) : !zY(tt) || performance.now() > Bt ? rt(!1) : setTimeout(St, AY)
                    };
                    setTimeout(St, AY)
                  }(St, (Nt => {
                    var gt;
                    kt();
                    const Lt = "auto_existing" === rt && cY(Bt);
                    Nt && zY(St) && !VY(St) && !Lt && (JY(tt) ? TY(St) : (TY(St), bY(Bt), (0, dY.e)(tt), dr.g.toggleDialog("inviteLink", rt), "inviteLink" !== (null === (gt = dr.g.topDialog()) || void 0 === gt ? void 0 : gt.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === rt && !JY(tt)) return void Nt();
                tt.response.then((tt => {
                  if (!("error" in tt)) return tt.settings.canManage ? void Nt() : (TY(St), void kt());
                  kt()
                }))
              }(kt, Bt, xt, (() => {
                Yt.current === tt && (Yt.current = null)
              }))
          }))
        }), [Lt, dt, Bt, tt, St, gt, xt, nt])
      }(St), (0, Nt.useEffect)((() => {
        rt && null !== St && TY(St)
      }), [rt, St]), null !== St ? (0, xt.jsx)(FY, {
        show: rt,
        onClose: Bt,
        opener: hY(kt) ? kt : "icon"
      }) : (0, xt.jsx)(tY.e, {
        show: rt,
        onClose: Bt
      })
    }
    const CY = new Set;

    function VY(tt) {
      return CY.has(tt) || !!Qt.m.getItem(`worldSocialShown:${tt}`)
    }

    function TY(tt) {
      CY.add(tt), Qt.m.setItem(`worldSocialShown:${tt}`, !0)
    }

    function uY(tt, rt, Bt, kt) {
      return VY(tt) ? null : function(tt) {
        let {
          justMade: rt,
          playerId: Bt,
          lobbyName: kt,
          personalWorld: St
        } = tt;
        return rt ? "auto" : !cY(Bt) && OY(kt, St) ? "auto_existing" : null
      }({
        justMade: rt,
        playerId: Bt,
        lobbyName: tt,
        personalWorld: kt
      })
    }

    function JY(tt) {
      let {
        answer: rt
      } = tt;
      return null !== rt && "settings" in rt && !rt.settings.canManage
    }
    const AY = 500,
      qY = 3e4;

    function zY(tt) {
      return "inGame" === Zt.e.get("gameState") && Mt.gameBridge.latest("connectedGame").lobbyName === tt
    }

    function lY() {
      return (0, OB.d)() || Zt.e.get("loadingOverlayVisible") || (0, gB.s)()
    }
    var oY = Bt(41763),
      eY = Bt(6307),
      HY = Bt(2542),
      vY = Bt(6299);

    function IY(tt, rt, Bt) {
      return vY.b.overridesTexture(tt) ? vY.b.getTexture(tt, rt).url : Bt
    }
    var GY = Bt(14309);
    const RY = (tt, rt) => {
        (0, Nt.useEffect)((() => {
          setTimeout((() => {
            tt && tt.current && tt.current.focus()
          }), 1)
        }), [rt])
      },
      EY = (0, Nt.memo)((function(tt) {
        let {
          isInputActive: rt,
          onClose: Bt,
          onChange: kt,
          textAreaRef: St,
          fontSize: Nt,
          lineHeight: gt,
          currText: Lt
        } = tt;
        return (0, xt.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, xt.jsx)("img", {
            src: IY("board_full", eY.e.BLOCK, GY),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, xt.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Lt,
            ref: St,
            style: {
              fontSize: `${Nt}rem`,
              lineHeight: `${gt}rem`
            },
            onKeyDown: tt => {
              "Escape" !== tt.key && (tt.stopPropagation(), "Tab" === tt.key && function(tt) {
                tt.preventDefault();
                const rt = tt.target,
                  {
                    value: Bt
                  } = rt;
                let kt = rt.selectionStart,
                  St = rt.selectionEnd,
                  Nt = Bt.slice(kt, St);
                if (!Nt.includes("\n") && !tt.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; kt > 0 && "\n" !== Bt[kt - 1];) kt--;
                const gt = "\n" === Bt[St - 1];
                gt && St--;
                Nt = Bt.slice(kt, St);
                const Lt = Nt.split("\n").map((rt => tt.shiftKey ? rt.replace(/^\t/, "") : "\t" + rt)).join("\n");
                if (tt.shiftKey && Bt.slice(kt, St) === Lt) return;
                let {
                  selectionStart: Yt
                } = rt;
                rt.setSelectionRange(kt, St), Yt > kt && (!tt.shiftKey || "\t" === Nt[0]) && (Yt += tt.shiftKey ? -1 : 1);
                St = kt + Lt.length + (gt ? 1 : 0), document.execCommand("insertText", !1, Lt), rt.setSelectionRange(Yt, St)
              }(tt), (0, HY.s)(tt.code) && Bt())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kt
          })]
        })
      }));

    function tD(tt) {
      return 1.3 * tt
    }
    const rD = (0, Nt.memo)((function(tt) {
        let {
          show: rt,
          onOpen: Bt,
          onClose: kt
        } = tt;
        const [St, gt] = (0, Nt.useState)(null), [Lt, Yt] = (0, Nt.useState)(""), [Dt, dt] = (0, Nt.useState)(0), [nt, Ut] = (0, Nt.useState)(null), [it, Wt] = (0, Nt.useState)({
          text: "",
          textSize: 0
        }), ft = (tt, rt) => nt ? (0, oY.k)(tt, rt, nt.width, nt.height) : (0, oY.g)(tt, rt), Kt = tt => {
          Yt(ft(Lt, tt)), dt(tt), Qt.i.setItem("lastBoardTextSize", tt)
        }, Zt = () => {
          kt(), nt && Lt === it.text && Dt === it.textSize || Mt.gameBridge.send("writeOnBoard", {
            pos: St,
            text: Lt,
            Dd: (0, oY.o)(it.text),
            textSize: Dt
          })
        };
        (0, Ht.c)("boardEditRequested", (tt => {
          var St, Nt;
          if (!SB.featureFlags.canSeePlayerWrittenText) return;
          if (null === tt) return gt(null), void(rt && kt());
          const {
            pos: Lt,
            noticeboardSpan: Dt,
            text: xt
          } = tt;
          gt(Lt), Ut(Dt), Yt(xt);
          const nt = null !== (St = null !== (Nt = tt.textSize) && void 0 !== Nt ? Nt : Qt.i.getItem("lastBoardTextSize")) && void 0 !== St ? St : 0;
          dt(nt), Wt({
            text: xt,
            textSize: nt
          }), Qt.i.setItem("lastBoardTextSize", nt), Bt()
        }));
        const Xt = (0, Nt.useRef)(null);
        RY(Xt, rt), (0, LB.p)(Xt, {
          kind: "sign",
          submit: Zt
        });
        const wt = function(tt, rt) {
            const Bt = oY.e[tt];
            if (!rt) return Bt.uiFontSize;
            const {
              numLines: kt,
              charsPerLine: St
            } = (0, oY.r)(rt.width, rt.height, tt);
            return Bt.uiFontSize * Math.min(Bt.charsPerLine / St, Bt.numLines / kt)
          }(Dt, nt),
          ht = tD(wt);
        return (0, xt.jsxs)(wS.d, {
          className: "WriteOnBoardBg",
          close: Zt,
          escDoesExit: !0,
          show: rt,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, xt.jsx)(EY, {
            isInputActive: () => rt,
            onClose: Zt,
            onChange: tt => {
              Yt(ft(tt.target.value, Dt))
            },
            textAreaRef: Xt,
            fontSize: wt,
            lineHeight: ht,
            currText: Lt
          }), (0, xt.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, xt.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, xt.jsx)(PS.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Kt(0)
              },
              disabled: 0 === Dt,
              children: "Small"
            }), (0, xt.jsx)(PS.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Kt(1)
              },
              disabled: 1 === Dt,
              children: "Medium"
            }), (0, xt.jsx)(PS.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Kt(2)
              },
              disabled: 2 === Dt,
              children: "Large"
            })]
          })]
        })
      })),
      BD = (0, Nt.memo)((function(tt) {
        let {
          show: rt,
          onOpen: Bt,
          onClose: kt
        } = tt;
        const [St, gt] = (0, Nt.useState)(""), Lt = () => {
          kt(), Mt.gameBridge.send("writeNameTag", St)
        };
        (0, Dt.e)("EditNameTag", (tt => {
          SB.featureFlags.canSeePlayerWrittenText && null !== tt && (gt(tt), Bt())
        }));
        const Yt = (0, Nt.useRef)(null);
        RY(Yt, rt), (0, LB.p)(Yt, {
          kind: "nameTag",
          submit: Lt
        });
        const dt = oY.G.nameTag.uiFontSize,
          nt = tD(dt);
        return (0, xt.jsxs)(wS.d, {
          className: "WriteOnBoardBg",
          close: Lt,
          escDoesExit: !0,
          show: rt,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, xt.jsx)("div", {
            className: "NameTagTrim",
            children: (0, xt.jsx)(EY, {
              isInputActive: () => rt,
              onClose: Lt,
              onChange: tt => {
                const rt = tt.target.value.replaceAll("\n", "");
                gt((0, oY.m)(rt, "nameTag"))
              },
              textAreaRef: Yt,
              fontSize: dt,
              lineHeight: nt,
              currText: St
            })
          }), (0, xt.jsx)(PS.g, {
            onClick: Lt,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var kD = Bt(799),
      SD = Bt(22426);

    function ND(tt, rt, Bt, kt, St) {
      const Nt = (0, kD.Y)(tt);
      return Nt[rt] = Bt, {
        pages: Nt,
        title: kt,
        published: St
      }
    }
    class gD {
      constructor(tt) {
        this.read = tt, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(tt) {
        this.clearTimer(), this.sentKey = JSON.stringify(tt), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(tt) {
        const rt = this.sentAt + 600 - Date.now();
        rt <= 0 ? this.sendIfChanged(tt) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), rt))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(tt) {
        this.clearTimer();
        const rt = JSON.stringify(tt);
        this.opening || rt === this.sentKey || (this.sentKey = rt, this.sentSinceOpen = !0, this.sentAt = Date.now(), Mt.gameBridge.send("writeBook", tt))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const LD = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        onOpen: Bt,
        onClose: kt
      } = tt;
      const [St, gt] = (0, Nt.useState)(""), [Lt, Yt] = (0, Nt.useState)(0), [dt, nt] = (0, Nt.useState)(!1), [Ut, Mt] = (0, Nt.useState)((0, kD.Y)([])), [it, Wt] = (0, Nt.useState)("Title"), [ft, Kt] = (0, Nt.useState)(!0), Zt = () => ND(Ut, Lt, St, it, !ft), Xt = (0, Nt.useRef)(Zt), [Qt] = (0, Nt.useState)((() => new gD((() => Xt.current()))));
      (0, Nt.useLayoutEffect)((() => {
        Xt.current = Zt, Qt.rendered()
      })), (0, Nt.useEffect)((() => {
        if (!rt) return;
        const tt = () => {
            "hidden" === document.visibilityState && Qt.saveNow()
          },
          Bt = () => {
            Qt.saveNow()
          };
        return document.addEventListener("visibilitychange", tt), window.addEventListener("pagehide", Bt), () => {
          document.removeEventListener("visibilitychange", tt), window.removeEventListener("pagehide", Bt), Qt.saveNow()
        }
      }), [rt, Qt]);
      (0, Dt.e)("gameConnectionResumed", (() => {
        Qt.resumed()
      })), (0, Dt.e)("EditBook", (tt => {
        let {
          pages: rt,
          title: kt,
          isPublished: St
        } = tt;
        var Nt, Lt;
        SB.featureFlags.canSeePlayerWrittenText && (null !== rt ? (Qt.opened(ND(rt, 0, null !== (Nt = rt[0]) && void 0 !== Nt ? Nt : "", kt, St)), Mt(rt), gt(null !== (Lt = rt[0]) && void 0 !== Lt ? Lt : ""), Wt(kt), Yt(0), nt(!1), Kt(!St), Bt()) : Mt((0, kD.Y)([])))
      }));
      const wt = (0, Nt.useRef)(null),
        ht = (0, Nt.useRef)(null);
      RY(wt, rt), (0, LB.p)(wt, {
        kind: "book"
      }), (0, LB.p)(ht, {
        kind: "ND"
      });
      const Ot = oY.G.book.uiFontSize,
        jt = tD(Ot),
        Pt = tt => {
          dt && (Ut[Lt] = St, nt(!1)), gt(Ut[tt]), Yt(tt)
        };
      return (0, xt.jsxs)(wS.d, {
        className: "WriteOnBoardBg",
        close: () => {
          Qt.saveNow(), kt()
        },
        escDoesExit: !0,
        show: rt,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, xt.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, xt.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: it,
            ref: ht,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${jt}rem`
            },
            onKeyDown: tt => {
              ft && tt.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: tt => {
              let rt = tt.target.value;
              rt = (0, oY.m)(rt, "ND"), Wt(rt)
            },
            readOnly: !ft
          }), (0, xt.jsx)("img", {
            src: IY("book_page", eY.e.ITEM, SD),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, xt.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, xt.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: St,
              ref: wt,
              style: {
                fontSize: `${Ot}rem`,
                lineHeight: `${jt}rem`
              },
              onKeyDown: tt => {
                ft && tt.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: tt => {
                const rt = tt.target.value;
                gt((0, oY.m)(rt, "book")), nt(!0)
              },
              readOnly: !ft
            })
          })]
        }), (0, xt.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, xt.jsx)(PS.g, {
            disabled: 0 === Lt,
            onClick: () => {
              Pt(Lt - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, xt.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, xt.jsx)(PS.g, {
            disabled: 9 === Lt,
            onClick: () => {
              Pt(Lt + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, xt.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, xt.jsx)(PS.g, {
            onClick: () => {
              Kt(!ft), Qt.save({
                ...Zt(),
                published: ft
              })
            },
            className: "BookNavButton",
            children: ft ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var YD = Bt(4461),
      DD = Bt(13024);

    function dD(tt) {
      let {
        show: rt,
        buttons: Bt
      } = tt;
      const {
        t: kt
      } = (0, wt.B)(), St = (0, Nt.useRef)(null);
      return (0, Nt.useEffect)((() => {
        var tt, Bt;
        const kt = rt ? (0, YD.B)() : null;
        if (!kt || !(0, Gt.j)()) return;
        const Nt = (0, YD.l)().findIndex((tt => tt.id === kt));
        (0, DD.t)(null !== (tt = null === (Bt = St.current) || void 0 === Bt ? void 0 : Bt.children[Nt]) && void 0 !== tt ? tt : null)
      }), [rt]), 0 === Bt.length ? null : (0, xt.jsx)("div", {
        ref: St,
        className: "ClientGameInventoryButtons",
        onPointerDown: tt => {
          tt.stopPropagation()
        },
        onPointerUp: tt => {
          tt.stopPropagation()
        },
        children: Bt.map((tt => {
          const rt = kt(tt.labelKey);
          return (0, xt.jsxs)(PS.l, {
            className: tt.className,
            disabled: tt.disabled,
            onClick: () => {
              (0, YD.t)(tt)
            },
            ariaLabel: tt.iconOnly ? rt : void 0,
            title: tt.iconOnly ? rt : void 0,
            children: [tt.icon && (0, xt.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === tt.icon.kind && (0, xt.jsx)(pt.e, {
                itemName: tt.icon.name,
                amount: 0
              }), "image" === tt.icon.kind && (0, xt.jsx)("img", {
                src: tt.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === tt.icon.kind && (0, xt.jsx)(Ct.b, {
                name: tt.icon.name
              })]
            }), !tt.iconOnly && rt]
          }, tt.id)
        }))
      })
    }
    var xD = Bt(39539),
      nD = Bt(39058),
      UD = Bt(1764);
    let MD = null;
    window.setShowInventoryAdsOverride = tt => {
      MD = tt
    };
    const iD = 24e4;

    function WD(tt) {
      var rt;
      let {
        draggedInfo: {
          name: Bt,
          attributes: kt,
          amount: St
        },
        toAddRef: Nt
      } = tt;
      return (0, xt.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Nt,
        children: (0, xt.jsx)(pt.e, {
          itemName: Bt,
          amount: St,
          enchantmentTier: null === kt || void 0 === kt || null === (rt = kt.customAttributes) || void 0 === rt ? void 0 : rt.enchantmentTier,
          bar: (0, et.h)(kt)
        })
      })
    }

    function fD(tt) {
      let {
        className: rt = "",
        displayInfo: Bt,
        domRef: kt
      } = tt;
      return (0, xt.jsxs)(OS.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${rt}`,
        ref: kt,
        children: [(0, xt.jsx)(dt.c, {
          text: (0, lt.hb)(Bt.name, {
            fontStyle: Bt.fontStyle
          })
        }), (0, xt.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, xt.jsx)(dt.c, {
            text: Bt.desc
          })
        })]
      })
    }

    function KD(tt) {
      let {
        info: rt,
        draggedInfo: Bt
      } = tt;
      const kt = (0, Nt.useRef)(null);
      return (0, Nt.useLayoutEffect)((() => {
        const tt = kt.current,
          {
            left: Bt,
            top: St
          } = function(tt, rt, Bt, kt) {
            const St = kt.left * Bt.width / 100 + 4,
              Nt = Bt.width - kt.right * Bt.width / 100 - 4 - rt.width,
              gt = kt.top * Bt.height / 100 + 4,
              Lt = Bt.height - 4 - rt.height;
            return {
              left: Math.max(St, Math.min(tt.x - rt.width / 2, Nt)),
              top: Math.max(gt, Math.min(tt.y - 48 - rt.height, Lt))
            }
          }({
            x: rt.initTouchX,
            y: rt.initTouchY
          }, {
            width: tt.offsetWidth,
            height: tt.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, Zt.e.get("notchSize"));
        tt.style.left = `${Bt}px`, tt.style.top = `${St}px`
      }), [rt]), (0, xt.jsxs)(OS.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: kt,
        children: [(0, xt.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Bt.amount / rt.maxAmount * 100 + "%"
          }
        }), (0, xt.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Bt.amount, "/", rt.maxAmount]
        })]
      })
    }
    var ZD = Bt(931);
    const XD = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        onOpen: Bt,
        onClose: kt
      } = tt;
      const St = (0, Nt.useRef)({
          pos: null
        }),
        [gt, Lt] = (0, Nt.useState)([0, 0, 0, 0]),
        {
          userContext: Yt
        } = (0, zS.e)();
      (0, Ht.c)("ironChestOpenRequested", (tt => {
        let {
          pos: rt,
          ownerDbId: kt,
          cachedPasskey: Nt
        } = tt;
        if (St.current.pos = rt, kt !== Yt.whamm) return null !== Nt ? (Lt(Nt), void Dt(Nt)) : void Bt();
        Dt(gt)
      })), (0, Ht.c)("localEffectUpdated", (tt => {
        "Thief" === tt && kt()
      }));
      const Dt = tt => {
        const {
          pos: rt
        } = St.current;
        Mt.gameBridge.send("openIronChest", {
          pos: rt,
          BD: tt
        })
      };
      return (0, xt.jsx)(wS.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: kt,
        escDoesExit: !0,
        show: rt,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, xt.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, xt.jsx)(QD, {
            BD: gt,
            onPasskeyUpdated: Lt,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Dt(gt)
            }
          })
        })
      })
    }));

    function QD(tt) {
      let {
        className: rt = "",
        BD: Bt,
        onPasskeyUpdated: kt,
        confirmText: St,
        onConfirm: Nt
      } = tt;
      const {
        t: gt
      } = (0, wt.B)();
      return (0, xt.jsxs)("div", {
        className: `${rt} IronChestPasskeyInput`,
        children: [(0, xt.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: gt("ironChest:passkeyInputTitle")
        }), (0, xt.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(ZD.h.ironChestPasskeyLength).fill(0).map(((tt, rt) => (0, xt.jsx)(wD, {
            digit: Bt[rt],
            onPasskeyDigitUpdated: tt => {
              const St = [...Bt];
              St[rt] = tt, kt(St)
            }
          }, rt)))
        }), (0, xt.jsx)(PS.l, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Nt,
          children: gt(St)
        })]
      })
    }

    function wD(tt) {
      let {
        digit: rt,
        onPasskeyDigitUpdated: Bt
      } = tt;
      return (0, xt.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, xt.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, xt.jsx)(PS.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Bt(lt.c.mod(rt + 1, 10))
            },
            children: (0, xt.jsx)(Ct.b, {
              name: "angle-up"
            })
          }), (0, xt.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: rt
          }), (0, xt.jsx)(PS.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Bt(lt.c.mod(rt - 1, 10))
            },
            children: (0, xt.jsx)(Ct.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function hD(tt, rt) {
      return function(tt) {
        return "number" === typeof tt && Number.isFinite(tt) && tt > 0
      }(rt) ? Math.floor((null !== tt && void 0 !== tt ? tt : 0) / rt) : null
    }

    function OD(tt, rt, Bt) {
      const kt = hD(tt, rt);
      return null === kt ? 0 : kt === Bt ? 100 : (null !== tt && void 0 !== tt ? tt : 0) % rt / rt * 100
    }
    var jD = Bt(39348),
      PD = Bt(42542);

    function cD(tt) {
      let {
        specialItemInfo: rt,
        setHovered: Bt,
        pointerDown: kt,
        pointerUp: St,
        enchantingTablePosition: gt,
        enchantingTableBlockName: Lt
      } = tt;
      const {
        t: Yt
      } = (0, wt.B)(), [Dt, dt] = (0, Nt.useState)(null), [nt, Ut] = (0, Nt.useState)(null), it = (0, Xt.n)("auraPerLevel"), Wt = hD((0, Ht.h)("aura"), it);
      (0, Nt.useEffect)((() => {
        if (!rt) return void dt(null);
        let tt = !0;
        return Mt.gameBridge.query("enchantingOffer", {
          slot: rt.idx,
          name: rt.name,
          blockName: Lt
        }).then((Bt => {
          var kt, St;
          let {
            perks: Nt,
            options: gt
          } = Bt;
          if (!tt) return;
          const Lt = {
            isEnchantable: Nt.length > 0,
            possibleEnchantments: Nt,
            options: gt.map((tt => {
              let {
                level: rt,
                odds: Bt
              } = tt;
              return {
                level: rt,
                possibilities: Object.fromEntries(Bt.map(((tt, rt) => [`Tier ${rt+1}`, tt])))
              }
            })),
            isAlreadyEnchanted: Nt.length > 0 && void 0 !== (null === (kt = rt.attributes) || void 0 === kt || null === (St = kt.customAttributes) || void 0 === St ? void 0 : St.enchantmentTier)
          };
          dt(Lt), (tt => {
            const rt = tt.options.map((tt => Object.entries(tt.possibilities).map((tt => {
              let [rt, Bt] = tt;
              return {
                str: `${rt}: ${Bt>0?Bt<.01?Bt.toPrecision(1):Bt.toFixed(2):0}%\n`,
                style: {
                  color: lt.Z[rt]
                }
              }
            }))));
            Ut(rt)
          })(Lt)
        })), () => {
          tt = !1
        }
      }), [rt, gt, Lt]);
      const ft = [];
      for (let Nt = 0; Nt < PD.h; Nt++) {
        const tt = null === Dt || void 0 === Dt ? void 0 : Dt.options[Nt],
          kt = !tt || null === Wt || tt.level > Wt;
        ft.push((0, xt.jsx)(PS.g, {
          className: "EnchantmentButton",
          onPointerEnter: tt ? tt => null === Bt || void 0 === Bt ? void 0 : Bt()(!0, {
            name: "",
            desc: nt[Nt]
          }, tt) : void 0,
          onPointerLeave: tt ? () => null === Bt || void 0 === Bt ? void 0 : Bt()(!1) : void 0,
          onClick: kt ? void 0 : () => {
            Mt.gameBridge.send("enchantItem", {
              slot: rt.idx,
              level: tt.level,
              tablePos: gt
            }), dt(null)
          },
          disabled: kt,
          children: tt ? (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Yt("enchantments:cost"), ": ", Yt("enchantments:levels", {
                level: tt.level
              })]
            }), (0, xt.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, xt.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, xt.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Yt("enchantments:tier")
                }), Object.entries(tt.possibilities).map((tt => {
                  let [rt, Bt] = tt;
                  return 0 === Bt ? null : (0, xt.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: lt.Z[rt]
                    },
                    children: rt
                  }, rt)
                }))]
              }), (0, xt.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, xt.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Yt("enchantments:odds")
                }), Object.entries(tt.possibilities).map((tt => {
                  let [rt, Bt] = tt;
                  return 0 === Bt ? null : (0, xt.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: lt.Z[rt]
                    },
                    children: [Bt > 0 && Bt < .1 ? "<0.1" : Bt.toFixed(0 < Bt && Bt < .95 ? 1 : 0), "%"]
                  }, rt)
                }))]
              })]
            })]
          }) : !1 === (null === Dt || void 0 === Dt ? void 0 : Dt.isEnchantable) ? (0, xt.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Yt("enchantments:notEnchantable")
          }) : (0, xt.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Yt("enchantments:enterItem")
          })
        }, Nt))
      }
      return (0, xt.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, xt.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Lt
        }), (0, xt.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, xt.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, xt.jsx)(rr, {
              idx: vt,
              setHovered: tt => {
                null === Bt || void 0 === Bt || Bt(vt)(tt)
              },
              pointerDown: kt,
              pointerUp: St,
              draggedInfo: null,
              specialItemInfo: rt,
              variation: "Enchanting Table"
            }), Dt && Dt.possibleEnchantments.length > 0 && (0, xt.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, xt.jsx)("h2", {
                children: "Possible Perks:"
              }), Dt.possibleEnchantments.map((tt => (0, xt.jsxs)(Nt.Fragment, {
                children: [(0, xt.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, xt.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, xt.jsx)(pt.e, {
                      itemName: `${tt} Enchantment`,
                      amount: 1
                    })
                  }), (0, xt.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: tt
                  })]
                }), (0, xt.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Yt((0, jD.f)(tt).translationKey)
                })]
              }, tt)))]
            })]
          }), (0, xt.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Dt && Dt.isAlreadyEnchanted && (0, xt.jsx)(OS.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Yt("enchantments:alreadyEnchanted")
            }), ft]
          })]
        })]
      })
    }
    var bD = Bt(42548);

    function mD(tt) {
      var rt;
      let {
        specialItemInfo: Bt,
        setSpecialItemInfo: kt,
        setHovered: St,
        pointerDown: gt,
        pointerUp: Lt
      } = tt;
      const {
        t: Yt
      } = (0, wt.B)(), Dt = (0, Ht.e)("inventory", (tt => tt.freeSlots)), [dt, nt] = (0, Nt.useState)(null);
      (0, Nt.useEffect)((() => {
        if (Bt) {
          const tt = (0, bD.b)(Bt.name, Bt.amount);
          nt({
            salvageable: !!tt,
            produces: tt
          })
        } else nt(null)
      }), [Bt, null === Bt || void 0 === Bt ? void 0 : Bt.name, null === Bt || void 0 === Bt ? void 0 : Bt.amount]);
      const Ut = !!Bt && !(null === dt || void 0 === dt || !dt.salvageable) && !(null !== (rt = dt.produces) && void 0 !== rt && rt.some((tt => {
        let {
          amt: rt
        } = tt;
        return rt < 1
      })));
      return (0, xt.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, xt.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Yt("item:salvagingTable")
        }), (0, xt.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, xt.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, xt.jsx)(rr, {
              idx: vt,
              setHovered: tt => {
                null === St || void 0 === St || St(vt)(tt)
              },
              pointerDown: gt,
              pointerUp: Lt,
              draggedInfo: null,
              specialItemInfo: Bt,
              variation: "Salvaging Table"
            })
          }), (0, xt.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, xt.jsx)(PS.g, {
              className: "SalvageButton",
              onClick: Ut ? () => {
                const {
                  idx: tt,
                  name: rt,
                  amount: St
                } = Bt;
                Mt.gameBridge.send("salvageItem", {
                  slot: tt,
                  name: rt,
                  amount: St
                }) && (nt(null), kt(null))
              } : void 0,
              disabled: !Ut,
              children: dt ? dt.salvageable ? dt.produces.some((tt => {
                let {
                  amt: rt
                } = tt;
                return rt < 1
              })) ? (0, xt.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, xt.jsx)("div", {
                  className: "SalvageText Error",
                  children: Yt("salvagingTable:notEnoughResources")
                })
              }) : Dt < dt.produces.length ? (0, xt.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, xt.jsx)("div", {
                  className: "SalvageText Error",
                  children: Yt("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, xt.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, xt.jsx)("div", {
                  className: "SalvageText",
                  children: Yt("salvagingTable:salvage")
                }), (0, xt.jsx)("div", {
                  className: "SalvageIcons",
                  children: dt.produces.map(((tt, rt) => {
                    let {
                      item: Bt,
                      amt: kt
                    } = tt;
                    return (0, xt.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: Bt,
                        amount: Math.floor(kt)
                      })
                    }, rt)
                  }))
                })]
              }) : (0, xt.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, xt.jsx)("div", {
                  className: "SalvageText Error",
                  children: Yt("salvagingTable:unsalvageable")
                })
              }) : (0, xt.jsx)(xt.Fragment, {})
            })
          })]
        })]
      })
    }
    var yD = Bt(147),
      FD = Bt(9997),
      pD = Bt(5718),
      aD = Bt(2241),
      sD = Bt(13039),
      CD = Bt(2231);

    function VD(tt, rt) {
      const Bt = tt.map((tt => {
          let {
            items: rt
          } = tt;
          return function(tt) {
            return JSON.stringify([...new Set(tt)].sort())
          }(rt)
        })),
        kt = new Map;
      for (const gt of Bt) {
        var St;
        kt.set(gt, (null !== (St = kt.get(gt)) && void 0 !== St ? St : 0) + 1)
      }
      const Nt = new Map;
      return tt.map(((tt, St) => {
        let {
          items: gt,
          amt: Lt
        } = tt, Yt = 0;
        const Dt = [];
        for (const Bt of new Set(gt)) {
          const tt = rt(Bt);
          Yt += tt, tt > 0 && Dt.push(Bt)
        }
        0 === Dt.length && Dt.push(gt[0]);
        const dt = Bt[St];
        let xt = Yt;
        if (kt.get(dt) > 1) {
          var nt;
          const tt = null !== (nt = Nt.get(dt)) && void 0 !== nt ? nt : Yt;
          xt = Math.max(Math.min(Lt, tt), 0), Nt.set(dt, tt - xt)
        }
        return {
          shownItems: Dt,
          need: Lt,
          have: xt,
          missing: Math.max(Lt - xt, 0)
        }
      }))
    }

    function TD(tt, rt, Bt) {
      const kt = tt.trim().toLowerCase();
      if ("" === kt) return 0;
      let St = null;
      for (const Nt of rt) {
        const tt = Nt.toLowerCase().indexOf(kt);
        if (0 === tt) return 0;
        tt > 0 && (St = 1)
      }
      if (null !== St) return St;
      for (const Nt of Bt)
        if (Nt.toLowerCase().includes(kt)) return 2;
      return null
    }

    function uD(tt) {
      return tt.map((tt => {
        var rt;
        return tt ? {
          name: tt.name,
          amount: null !== (rt = tt.amount) && void 0 !== rt ? rt : 1
        } : null
      }))
    }

    function JD(tt) {
      return tt < 1e3 ? `${tt}` : tt < 1e4 ? Math.floor(tt / 100) / 10 + "k" : `${Math.floor(tt/1e3)}k`
    }
    var AD = Bt(42551),
      qD = Bt(4688);
    const zD = PS.g,
      lD = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      oD = () => {
        const tt = (0, or.e)();
        return tt ? tt.getPadRepeatTiming(lD) : lD
      };

    function eD(tt, rt, Bt) {
      var kt, St;
      const Nt = (0, It.x)(rt, tt);
      let gt = null === (kt = rt[tt]) || void 0 === kt ? void 0 : kt.description;
      if (Bt && (null === (St = (0, AD.d)().get(tt)) || void 0 === St || !St.hideIngredients)) {
        gt ? (gt = (0, lt.hb)(gt), gt.push({
          str: "\n"
        })) : gt = [], gt.push({
          str: "\n"
        }), gt.push({
          str: "Can be crafted from:\n"
        });
        for (const tt of Bt) "string" === typeof tt && (gt.push({
          icon: tt,
          style: {
            fontSize: "1.5em"
          }
        }), gt.push({
          str: " "
        }), gt.push(...(0, lt.hb)((0, It.x)(rt, tt))), gt.push({
          str: "\n"
        }))
      }
      return {
        name: Nt,
        desc: gt
      }
    }

    function HD(tt) {
      let {
        name: rt,
        mx: Bt
      } = tt;
      return `${rt}_${Bt}`
    }

    function vD(tt) {
      var rt;
      let {
        onClick: Bt,
        itemName: kt,
        recipeId: St,
        isSelected: gt,
        haveIngredients: Yt,
        craftable: Dt,
        setHovered: nt,
        padActions: Ut,
        marked: Mt,
        lock: it,
        itemInfo: Wt
      } = tt;
      const ft = (0, Nt.useRef)(null);
      return (0, sD.f)(ft, {
        press: tt => !Yt || "secondary" === tt && !Dt ? (Ut.refuse(), !1) : "primary" === tt ? (Ut.choose(), !0) : Ut.craft(),
        release: Ut.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, xt.jsxs)("div", {
        ref: ft,
        className: Lt()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Yt && !it,
          CraftableItemMarked: Mt,
          CraftableItemLocked: void 0 !== it,
          CraftableItemLockedFar: (null !== (rt = null === it || void 0 === it ? void 0 : it.stepsAway) && void 0 !== rt ? rt : 1) > 1
        }),
        "data-recipe-key": St,
        "data-pad-inventory-default": gt ? "" : void 0,
        onClick: Bt,
        style: {
          cursor: gt ? null : "pointer"
        },
        onPointerEnter: tt => {
          null === nt || void 0 === nt || nt(!0, eD(kt, Wt)), !gt && (0, CD.k)(tt.nativeEvent) && (0, kr.k)() && Bt()
        },
        onPointerLeave: () => {
          null === nt || void 0 === nt || nt(!1)
        },
        children: [(0, xt.jsx)(pt.e, {
          itemName: kt,
          amount: 1
        }), Mt && (0, xt.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), it && (0, xt.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, xt.jsx)(Ct.b, {
            name: "lock"
          }), (0, xt.jsx)(dt.c, {
            text: it.tag
          })]
        })]
      })
    }

    function ID(tt) {
      let {
        idx: rt,
        status: Bt,
        shownItem: kt,
        dim: St,
        onHoverStart: gt,
        onHoverEnd: Yt,
        onPadBack: Dt
      } = tt;
      const dt = (0, Nt.useRef)(null);
      (0, sD.f)(dt, {
        press: () => !1,
        back: Dt,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const nt = Bt.need > 0 ? Math.min(Bt.have / Bt.need, 1) : 1;
      return (0, xt.jsxs)("div", {
        ref: dt,
        className: Lt()("CupTile", {
          Short: Bt.missing > 0
        }),
        style: {
          width: St,
          height: St
        },
        "data-craft-ingredient": rt,
        onPointerEnter: gt,
        onPointerLeave: Yt,
        children: [(0, xt.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${nt})`
          }
        }), (0, xt.jsx)(pt.e, {
          itemName: kt,
          amount: 0
        }), (0, xt.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [JD(Bt.have), "/", JD(Bt.need)]
        })]
      })
    }

    function GD(tt) {
      var rt, Bt, kt, St, gt;
      let {
        show: Yt,
        recipeItem: {
          name: Dt,
          mx: nt,
          requires: Ut,
          produces: it,
          haveIngredients: Wt
        },
        detail: ft,
        onCraft: Kt,
        setHovered: Zt,
        craftButtonRef: Xt,
        onPadBack: Qt,
        showPadShortcut: ht,
        refusedCount: Ot,
        lock: jt,
        itemInfo: Pt
      } = tt;
      const {
        t: ct
      } = (0, wt.B)(), bt = null !== ft && !ft.roomForOne, mt = null !== (rt = null === ft || void 0 === ft ? void 0 : ft.craftAllTimes) && void 0 !== rt ? rt : 0, yt = VD(Ut, (tt => {
        var rt;
        return null !== (rt = null === ft || void 0 === ft ? void 0 : ft.amounts[tt]) && void 0 !== rt ? rt : 0
      }));
      let Ft = "4rem",
        st = 4;
      3 === Ut.length || 4 === Ut.length ? Ft = "3.75rem" : Ut.length >= 5 && (Ft = "3rem"), 4 === Ut.length ? st = 2 : Ut.length <= 6 && (st = 3);
      const Ct = `calc(${st} * ${Ft} + ${st-1} * 0.4rem + 1px)`,
        Vt = (0, Nt.useRef)(null),
        Tt = (0, Nt.useRef)(null);
      (0, Nt.useLayoutEffect)((() => {
        Vt.current.scrollTop = 0
      }), [Dt, nt]);
      const ut = (0, Nt.useRef)(Ot);
      (0, Nt.useEffect)((() => {
        if (Ot === ut.current) return;
        ut.current = Ot;
        const tt = (0, qD.d)() ? [{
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
        for (const kt of null !== (rt = null === (Bt = Vt.current) || void 0 === Bt ? void 0 : Bt.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== rt ? rt : []) {
          var rt, Bt;
          kt.animate(tt, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [Ot]);
      const Jt = (tt, rt, Bt) => {
          var kt;
          if ((0, AD.d)().has(Dt)) return void(Bt && clearInterval(At.current));
          const St = null !== (kt = null === ft || void 0 === ft ? void 0 : ft.resultStackable) && void 0 !== kt && kt,
            Nt = uD(Mt.gameBridge.latest("inventory").player),
            {
              yx: gt,
              mY: Lt,
              amountAddedToSlot: Yt
            } = Mt.gameBridge.send("craftRecipe", {
              name: Dt,
              mx: nt,
              times: rt || tt && St ? null : 1
            });
          if (gt > 0) {
            const rt = [],
              kt = new Set(Ut.flatMap((tt => {
                let {
                  items: rt
                } = tt;
                return rt
              }))),
              gt = function(tt, rt, Bt) {
                const kt = [];
                for (let St = 0; St < tt.length; St++) {
                  const Nt = tt[St];
                  if (!Nt || !Bt.has(Nt.name)) continue;
                  const gt = rt[St],
                    Lt = (null === gt || void 0 === gt ? void 0 : gt.name) === Nt.name ? gt.amount : 0;
                  Lt < Nt.amount && kt.push({
                    idx: St,
                    itemName: Nt.name,
                    amount: Nt.amount - Lt
                  })
                }
                return kt
              }(Nt, uD(Mt.gameBridge.latest("inventory").player), kt).slice(0, 12),
              xt = Bt ? 0 : Math.min(50, 400 / gt.length),
              nt = Bt ? 220 : 320;
            for (const tt of gt) {
              var dt;
              const Bt = Ut.findIndex((rt => {
                  let {
                    items: Bt
                  } = rt;
                  return Bt.includes(tt.itemName)
                })),
                kt = null === (dt = Vt.current) || void 0 === dt ? void 0 : dt.querySelector(`[data-craft-ingredient="${Bt}"]`),
                St = (0, It.f)(tt.idx);
              kt && St && rt.push({
                kind: "ingredient",
                itemName: tt.itemName,
                amount: tt.amount,
                mY: tt.idx,
                from: St,
                to: (0, It.f)(kt),
                delayMs: Math.round(rt.length * xt),
                durationMs: nt
              })
            }
            let it;
            if (null !== Lt && Yt > 0 && Tt.current) {
              const tt = rt.length > 0 ? rt[rt.length - 1].delayMs + .6 * nt : 0;
              it = {
                itemName: Dt,
                amount: Yt,
                mY: Lt,
                from: (0, It.f)(Tt.current),
                delayMs: Math.round(tt)
              }
            }
            Kt(it, tt && !St ? Lt : null, rt), nD.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        At = (0, Nt.useRef)(null);
      (0, Nt.useEffect)((() => () => {
        clearInterval(At.current)
      }), []);
      const qt = (tt, rt) => {
          Jt(tt, !1, !1), clearInterval(At.current), rt && (At.current = setTimeout((() => {
            At.current = setInterval((() => {
              Jt(tt, !1, !0)
            }), rt.intervalMs)
          }), rt.initialDelayMs))
        },
        zt = () => {
          clearInterval(At.current)
        },
        lt = !Wt || bt || Boolean(jt),
        ot = (0, Nt.useRef)(null),
        et = null !== (Bt = null === (kt = (0, DB.d)()) || void 0 === kt ? void 0 : kt.hideButtonHints) && void 0 !== Bt && Bt,
        Ht = null !== (St = null === (gt = (0, or.e)()) || void 0 === gt ? void 0 : gt.getBoundButton("inventorySecondary")) && void 0 !== St ? St : null,
        vt = () => !lt && (Jt(!1, !0, !1), !0);
      (0, sD.f)(Xt, {
        press: tt => "secondary" === tt ? vt() : !lt && (qt(!1, oD()), !0),
        release: zt,
        back: Qt,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, sD.f)(ot, {
        press: vt,
        back: Qt,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Gt, Rt] = (0, Nt.useState)(0), [Et, tr] = (0, Nt.useState)(null);
      (0, Nt.useEffect)((() => {
        if (!0 === Yt) {
          Rt(0);
          const tt = setInterval((() => {
            Rt((tt => tt + 1))
          }), 1e3);
          return () => {
            clearInterval(tt)
          }
        }
        return () => {}
      }), [Yt]);
      const rr = null === ft || void 0 === ft ? void 0 : ft.ingredientsCraftedFrom,
        Br = (0, Nt.useRef)(Zt);
      (0, Nt.useEffect)((() => {
        Br.current = Zt
      }), [Zt]);
      const kr = !(null === jt || void 0 === jt || !jt.hideIngredients);
      (0, Nt.useEffect)((() => {
        var tt, rt;
        if (!Et) return;
        if (kr) return tr(null), void(null === (rt = Br.current) || void 0 === rt || rt.call(Br, !1));
        const Bt = Et[Gt % Et.length];
        null === (tt = Br.current) || void 0 === tt || tt.call(Br, !0, eD(Bt, Pt, null === rr || void 0 === rr ? void 0 : rr[Bt]))
      }), [Et, Gt, Pt, rr, kr]);
      const Sr = !!jt,
        Nr = (0, Nt.useRef)(!1);
      (0, Nt.useEffect)((() => {
        var tt;
        Sr && (clearInterval(At.current), kr && Nr.current && (Nr.current = !1, null === (tt = Br.current) || void 0 === tt || tt.call(Br, !1)))
      }), [Sr, kr]);
      const gr = (0, It.x)(Pt, Dt);
      return (0, xt.jsxs)("div", {
        ref: Vt,
        className: "CraftableInfo SmallTextBold",
        children: [(0, xt.jsx)("div", {
          className: "CraftableHeader",
          children: (0, xt.jsx)(dt.c, {
            text: gr
          })
        }), !kr && (0, xt.jsx)("div", {
          className: Lt()("CraftableIngredients", {
            Compact: Ut.length >= 5
          }),
          style: {
            maxWidth: Ct
          },
          children: yt.map(((tt, rt) => {
            const Bt = tt.shownItems[Gt % tt.shownItems.length];
            return (0, xt.jsx)(ID, {
              idx: rt,
              status: tt,
              shownItem: Bt,
              dim: Ft,
              onHoverStart: () => {
                tr(tt.shownItems)
              },
              onHoverEnd: () => {
                tr(null), null === Zt || void 0 === Zt || Zt(!1)
              },
              onPadBack: Qt
            }, rt)
          }))
        }), jt && (0, xt.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, xt.jsx)(dt.c, {
            text: jt.reason
          })
        }), !jt && (!Wt || bt) && (0, xt.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Wt && "Missing ingredients", (0, xt.jsx)("br", {}), bt && "Inventory is full"]
        }), !kr && (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsxs)(zD, {
            ref: Xt,
            className: "DoCraftButton",
            onPointerDown: tt => {
              qt((0, It.C)(tt), (0, CD.k)(tt.nativeEvent) ? oD() : lD)
            },
            onPointerUp: zt,
            onPointerLeave: zt,
            disabled: lt,
            children: [ht && Ht && !lt && !et && (0, xt.jsx)(YB.c, {
              className: "CraftShortcutGlyph",
              glyph: Ht
            }), (0, xt.jsx)("div", {
              ref: Tt,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Nr.current = !0, null === Zt || void 0 === Zt || Zt(!0, eD(Dt, Pt))
              },
              onPointerLeave: () => {
                Nr.current = !1, null === Zt || void 0 === Zt || Zt(!1)
              },
              children: (0, xt.jsx)(pt.e, {
                itemName: Dt,
                amount: it
              })
            })]
          }), (0, xt.jsxs)(zD, {
            ref: ot,
            className: "DoCraftAllButton",
            onPointerDown: tt => {
              Jt((0, It.C)(tt), !0, !1)
            },
            disabled: lt,
            children: [(0, xt.jsx)("span", {
              className: "CraftAllLabel",
              children: ct("general:craftAll")
            }), mt > 0 && (0, xt.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", JD(mt)]
            })]
          })]
        })]
      })
    }

    function RD(tt) {
      let {
        selectedIdx: rt,
        hidden: Bt
      } = tt;
      const kt = (0, Gt.x)(),
        St = (0, Nt.useRef)(null);
      return (0, Nt.useLayoutEffect)((() => {
        const tt = St.current,
          kt = null === tt || void 0 === tt ? void 0 : tt.parentElement;
        if (!kt || !tt) return;
        const Nt = kt.querySelector(".CraftableItems");
        Bt && (tt.style.opacity = "0");
        const gt = new ResizeObserver((() => {
            var St, gt;
            if (Bt) return void(tt.style.opacity = "0");
            const Lt = null === Nt || void 0 === Nt ? void 0 : Nt.children[rt],
              Yt = null === (St = null !== (gt = null === Lt || void 0 === Lt ? void 0 : Lt.querySelector(".InvenItem")) && void 0 !== gt ? gt : Lt) || void 0 === St ? void 0 : St.getBoundingClientRect();
            if (!Yt || 0 === Yt.width) return void(tt.style.opacity = "0");
            const Dt = kt.getBoundingClientRect();
            tt.style.opacity = "1", tt.style.width = `${Yt.width}px`, tt.style.height = `${Yt.height}px`, tt.style.transform = `translate(${Yt.left-Dt.left+kt.scrollLeft}px, ${Yt.top-Dt.top+kt.scrollTop}px)`
          })),
          Lt = new MutationObserver((() => {
            gt.unobserve(kt), gt.observe(kt)
          }));
        return gt.observe(kt), Nt && (Lt.observe(Nt, {
          childList: !0,
          subtree: !0
        }), gt.observe(Nt)), () => {
          Lt.disconnect(), gt.disconnect()
        }
      }), [rt, Bt]), (0, xt.jsx)("div", {
        ref: St,
        className: Lt()("SelectionReticle", {
          Secondary: kt
        })
      })
    }

    function ED(tt, rt, Bt) {
      return tt ? (0, yD.c)(FD.k, tt) ? td(tt, rt, Bt) : tt : Bt("classicGame:handCrafting")
    }

    function td(tt, rt, Bt) {
      var kt;
      const St = null === (kt = rt[tt]) || void 0 === kt ? void 0 : kt.displayName;
      if ("string" === typeof St) return Bt(St);
      const Nt = Mt.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(St) ? St.map((tt => {
        if ("string" === typeof tt) return tt;
        if ("translationKey" in tt) return Bt(tt.translationKey, (0, wt.n)(tt.params, Nt));
        if ("str" in tt) {
          if ("string" === typeof tt.str) return tt.str;
          if ("translationKey" in tt.str) return Bt(tt.str.translationKey, (0, wt.n)(tt.str.params, Nt))
        }
        return ""
      })).join("") : St && "translationKey" in St ? Bt(St.translationKey, (0, wt.n)(St.params, Nt)) : tt
    }

    function rd(tt, rt) {
      return tt === rt || null !== tt && null !== rt && tt.name === rt.name && tt.mx === rt.mx
    }

    function Bd(tt) {
      var rt, Bt, kt;
      let {
        show: St,
        onCraft: gt,
        dispatchSelectedCraftable: Lt,
        selectedCraftable: Yt,
        craftingStation: Dt,
        setHovered: dt
      } = tt;
      const {
        t: nt
      } = (0, wt.B)(), [Ut, it] = (0, Nt.useState)(""), [Wt, ft] = (0, Nt.useState)(0);
      (0, Nt.useEffect)((() => {
        St || (it(""), ft((tt => tt + 1)))
      }), [St]);
      const [Kt, Zt] = (0, Nt.useState)(Dt);
      Kt !== Dt && (Zt(Dt), "" !== Ut && (it(""), ft((tt => tt + 1))));
      const Xt = (0, Nt.useRef)(null),
        Qt = (0, Nt.useRef)(null),
        ht = (0, kr.o)(),
        Ot = ht.showing && "recipe" === ht.kind,
        [jt, Pt] = (0, Nt.useState)(0),
        ct = null !== Dt && void 0 !== Dt ? Dt : null,
        bt = (0, Nt.useRef)(null),
        mt = tt => {
          return !((rt = bt.current) === (Bt = tt) || null !== rt && null !== Bt && rt.station === Bt.station && rd(rt.recipe, Bt.recipe)) && (bt.current = tt, Mt.gameBridge.send("focusCrafting", tt), !0);
          var rt, Bt
        };
      mt(St ? {
        station: ct,
        recipe: (null === (rt = bt.current) || void 0 === rt ? void 0 : rt.station) === ct ? bt.current.recipe : null
      } : null);
      let yt = Mt.gameBridge.latest("crafting");
      const Ft = (0, Ht.h)("itemInfo"),
        pt = "" !== Ut.trim(),
        st = (0, AD.y)(),
        Ct = (0, AD.u)(),
        Vt = (0, AD.A)(),
        Tt = function(tt, rt) {
          const [Bt, kt] = (0, Nt.useState)(!1);
          (0, Nt.useEffect)((() => {
            if (!tt) return void kt(!1);
            const rt = setTimeout((() => {
              kt(!0)
            }), 0);
            return () => {
              clearTimeout(rt)
            }
          }), [tt]);
          const St = tt && Bt,
            gt = (0, Nt.useRef)({
              station: rt,
              at: new Map
            });
          return (gt.current.station !== rt || !St && gt.current.at.size > 0) && (gt.current = {
            station: rt,
            at: new Map
          }), St ? gt.current.at : null
        }(St, Dt);
      let ut = yt.recipes.filter((tt => {
        let {
          listed: rt
        } = tt;
        return rt
      }));
      if (pt) {
        const tt = [];
        for (const rt of yt.recipes) {
          var Jt;
          const Bt = null !== (Jt = Ct.get(rt.name)) && void 0 !== Jt && Jt.hideIngredients ? [] : rt.requires.flatMap((tt => {
              let {
                items: rt
              } = tt;
              return rt.flatMap((tt => [tt, td(tt, Ft, nt)]))
            })),
            kt = TD(Ut, [rt.name, td(rt.name, Ft, nt)], Bt);
          null !== kt && tt.push({
            item: rt,
            rank: kt
          })
        }
        tt.sort(((tt, rt) => tt.rank - rt.rank)), ut = tt.map((tt => {
          let {
            item: rt
          } = tt;
          return rt
        }))
      } else {
        if (Tt && Tt.size > 0) {
          const tt = yt.recipes.filter((tt => !tt.listed && Tt.has(HD(tt))));
          ut = ut.concat(tt)
        }
        ut = (0, AD.f)(ut, st, Ct, Vt), Tt && (ut = (0, AD.e)(ut, Tt, HD))
      }
      const At = tt => ut.find((rt => HD(rt) === tt)),
        qt = `${Dt}|${Ut}`,
        [zt, lt] = (0, Nt.useState)(null),
        ot = (null === zt || void 0 === zt ? void 0 : zt.context) === qt ? zt.key : null,
        et = Yt ? HD(Yt) : null,
        vt = null !== (Bt = null !== (kt = At(et)) && void 0 !== kt ? kt : At(ot)) && void 0 !== Bt ? Bt : ut[0],
        It = vt ? HD(vt) : null,
        Gt = vt ? {
          name: vt.name,
          mx: vt.mx
        } : null;
      St && mt({
        station: ct,
        recipe: Gt
      }) && (yt = Mt.gameBridge.latest("crafting")), It !== et && It !== ot && lt(It ? {
        context: qt,
        key: It
      } : null), (0, Nt.useEffect)((() => () => {
        bt.current = null, Mt.gameBridge.send("focusCrafting", null)
      }), []);
      const Rt = rd(yt.detail, Gt) ? yt.detail : null,
        Et = null !== Rt && !Rt.roomForOne,
        tr = ut.findIndex((tt => HD(tt) === HD(vt))),
        rr = () => Qt.current ? (0, sD.d)(Qt.current) : null,
        Br = (0, Nt.useRef)(null),
        Sr = (0, Nt.useRef)(0);
      Sr.current++;
      const Nr = Sr.current;
      (0, Nt.useEffect)((() => {
        const tt = Br.current;
        if (!tt || Nr <= tt.afterRender) return;
        if (Br.current = null, tt.key !== It) return;
        const rt = rr();
        var Bt;
        null !== rt && void 0 !== rt && rt.press("primary") && !tt.held && (null === (Bt = rt.release) || void 0 === Bt || Bt.call(rt))
      }));
      const gr = tt => {
          const rt = {
            name: tt.name,
            mx: tt.mx
          };
          return {
            choose: () => {
              Lt(rt), (0, DD.t)(Qt.current)
            },
            craft: () => {
              var tt, Bt;
              return Lt(rt), HD(rt) !== HD(vt) ? (Br.current = {
                key: HD(rt),
                held: !0,
                afterRender: Sr.current
              }, !0) : null !== (tt = null === (Bt = rr()) || void 0 === Bt ? void 0 : Bt.press("primary")) && void 0 !== tt && tt
            },
            stopCraft: () => {
              var tt, rt;
              Br.current ? Br.current.held = !1 : null === (tt = rr()) || void 0 === tt || null === (rt = tt.release) || void 0 === rt || rt.call(tt)
            },
            refuse: () => {
              HD(rt) !== HD(vt) && Lt(rt), Pt((tt => tt + 1))
            }
          }
        },
        Lr = () => {
          var tt, rt, Bt;
          (0, DD.t)(null !== (tt = null === (rt = Xt.current) || void 0 === rt || null === (Bt = rt.querySelector(".CraftableItems")) || void 0 === Bt ? void 0 : Bt.children[tr]) && void 0 !== tt ? tt : null)
        },
        Yr = ut.map(HD).join("|"),
        Dr = (0, Nt.useRef)(Yr);
      return (0, Nt.useEffect)((() => {
        Dr.current !== Yr && (Dr.current = Yr, Ot && tr >= 0 && (0, kr.k)() && Lr())
      })), (0, xt.jsxs)("div", {
        className: "Craftables",
        children: [(0, xt.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ED(Dt, Ft, nt)
        }), (0, xt.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, xt.jsx)(aD.e, {
            className: "CraftingSearch",
            placeholderText: nt("general:searchRecipes"),
            defaultValue: Ut,
            maxLength: 100,
            onValueChange: tt => {
              it(tt)
            },
            blurOnEnter: !0
          }, Wt), 0 === ut.length && pt && (0, xt.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: nt("general:noRecipesMatchSearch")
          }), ut.length > 0 && (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsxs)("div", {
              ref: Xt,
              className: "CraftablesLeftSide",
              children: [(0, xt.jsx)(pD.d, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(ut.map((tt => {
                  let {
                    name: rt,
                    mx: Bt,
                    haveIngredients: kt
                  } = tt;
                  return {
                    name: rt,
                    mx: Bt,
                    haveIngredients: kt
                  }
                })))],
                observing: St,
                children: ut.map((tt => {
                  const {
                    name: rt,
                    mx: Bt,
                    haveIngredients: kt
                  } = tt, St = HD(tt);
                  return (0, xt.jsx)(vD, {
                    recipeId: St,
                    itemName: rt,
                    onClick: () => {
                      Lt({
                        name: rt,
                        mx: Bt
                      })
                    },
                    isSelected: HD(vt) === St,
                    haveIngredients: kt,
                    craftable: kt && !Ct.has(rt) && !(HD(vt) === St && Et),
                    setHovered: dt,
                    padActions: gr(tt),
                    marked: st.has(rt),
                    lock: Ct.get(rt),
                    itemInfo: Ft
                  }, St)
                }))
              }), (0, xt.jsx)(RD, {
                selectedIdx: tr,
                hidden: Ot && ht.steppingSlots
              })]
            }), (0, xt.jsx)(GD, {
              show: St,
              recipeItem: vt,
              detail: Rt,
              onCraft: gt,
              setHovered: dt,
              craftButtonRef: Qt,
              onPadBack: Lr,
              showPadShortcut: Ot,
              refusedCount: jt,
              lock: Ct.get(vt.name),
              itemInfo: Ft
            })]
          })]
        })]
      })
    }
    const kd = "ScrollbarTouchStrip";

    function Sd(tt) {
      let {
        scrollerRef: rt,
        panel: Bt,
        stopAt: kt
      } = tt;
      const St = (0, Nt.useRef)(null);
      (0, Nt.useEffect)((() => {
        const tt = rt.current,
          Nt = St.current;
        if (!tt || !Nt) return;
        const gt = () => {
          var rt, St;
          const gt = tt.scrollHeight - tt.clientHeight > 1;
          Nt.style.display = gt ? "" : "none";
          const Lt = gt && Nt.offsetParent ? function(tt, rt) {
            let Bt = 0,
              kt = 0,
              St = tt;
            for (; St !== rt;) {
              Bt += St.offsetLeft, kt += St.offsetTop;
              const tt = St.offsetParent;
              if (!tt) return null;
              tt !== rt && (Bt += tt.clientLeft, kt += tt.clientTop), St = tt
            }
            return {
              x: Bt,
              y: kt
            }
          }(tt, Nt.offsetParent) : null;
          if (!Lt) return void(Nt.style.display = "none");
          const Yt = Lt.x + tt.clientLeft + tt.clientWidth,
            Dt = Lt.y + tt.clientTop;
          let dt = 44;
          const xt = tt.getBoundingClientRect(),
            nt = tt.offsetWidth / Math.max(1, xt.width),
            Ut = xt.left + (tt.clientLeft + tt.clientWidth) / nt,
            Mt = null === kt || void 0 === kt || null === (rt = kt()) || void 0 === rt ? void 0 : rt.getBoundingClientRect(),
            it = !!Mt && Mt.top < xt.bottom && Mt.bottom > xt.top && Mt.left >= Ut && Mt ? Mt.left : null === Bt || void 0 === Bt || null === (St = Bt()) || void 0 === St ? void 0 : St.getBoundingClientRect().right;
          void 0 !== it && (dt = Math.max(0, Math.min(dt, (it - Ut) * nt))), Nt.style.left = `${Yt}px`, Nt.style.top = `${Dt}px`, Nt.style.width = `${dt}px`, Nt.style.height = `${tt.clientHeight}px`
        };
        gt(), window.addEventListener("resize", gt);
        const Lt = new ResizeObserver(gt);
        Lt.observe(tt);
        const Yt = () => {
          for (const rt of tt.children) Lt.observe(rt)
        };
        Yt();
        const Dt = new MutationObserver((() => {
          Yt(), gt()
        }));
        Dt.observe(tt, {
          childList: !0
        });
        for (const rt of [Nt.parentElement, Nt.offsetParent, null === Bt || void 0 === Bt ? void 0 : Bt(), null === kt || void 0 === kt ? void 0 : kt()]) rt && Lt.observe(rt);
        return () => {
          window.removeEventListener("resize", gt), Lt.disconnect(), Dt.disconnect()
        }
      }), [rt, Bt, kt]);
      return (0, xt.jsx)("div", {
        ref: St,
        className: kd,
        onPointerDown: tt => {
          const Bt = rt.current,
            kt = St.current;
          if (!Bt || !kt) return;
          tt.preventDefault(), tt.stopPropagation();
          const Nt = kt.getBoundingClientRect(),
            gt = kt.offsetHeight / Math.max(1, Nt.height),
            Lt = function(tt) {
              let {
                y: rt,
                clientHeight: Bt,
                scrollHeight: kt,
                scrollTop: St
              } = tt;
              const Nt = Bt,
                gt = Math.max(1, kt - Bt),
                Lt = Math.min(Nt, Nt * Bt / Math.max(1, kt)),
                Yt = (Nt - Lt) * Math.min(gt, Math.max(0, St)) / gt,
                Dt = Math.max(0, (44 - Lt) / 2);
              return rt >= Yt - Dt && rt <= Yt + Lt + Dt ? {
                kind: "drag",
                scrollPerPixel: gt / Math.max(1, Nt - Lt)
              } : {
                kind: "page",
                by: (rt < Yt ? -1 : 1) * Bt * .875
              }
            }({
              y: (tt.clientY - Nt.top) * gt,
              clientHeight: Bt.clientHeight,
              scrollHeight: Bt.scrollHeight,
              scrollTop: Bt.scrollTop
            });
          if ("page" === Lt.kind) return void Bt.scrollBy({
            top: Lt.by,
            behavior: "smooth"
          });
          kt.setPointerCapture(tt.pointerId);
          const Yt = tt.pointerId,
            Dt = tt.clientY,
            dt = Bt.scrollTop,
            xt = tt => {
              tt.pointerId === Yt && (Bt.scrollTop = dt + (tt.clientY - Dt) * gt * Lt.scrollPerPixel)
            },
            nt = tt => {
              tt.pointerId === Yt && (kt.removeEventListener("pointermove", xt), kt.removeEventListener("pointerup", nt), kt.removeEventListener("pointercancel", nt))
            };
          kt.addEventListener("pointermove", xt), kt.addEventListener("pointerup", nt), kt.addEventListener("pointercancel", nt)
        },
        onWheel: tt => {
          const Bt = rt.current;
          if (Bt) {
            const rt = tt.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : tt.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Bt.clientHeight : 1;
            Bt.scrollTop += tt.deltaY * rt
          }
        },
        onPointerUp: tt => tt.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var Nd = Bt(2889),
      gd = Bt(13010);
    class Ld {
      constructor(tt, rt, Bt) {
        this.commit = tt, this.delayMs = rt, this.defers = Bt, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const tt = this.pending;
          null !== tt && (this.pending = null, this.commit(tt))
        }
      }
      type(tt) {
        this.pending = tt, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(tt) {
        var rt;
        return null !== (rt = this.pending) && void 0 !== rt ? rt : tt
      }
      isHeld() {
        return this.held
      }
      setHeld(tt) {
        this.held = tt, tt || this.flush()
      }
    }

    function Yd(tt, rt) {
      for (let Bt = tt.indexOf(rt); - 1 !== Bt; Bt = tt.indexOf(rt, Bt + 1))
        if (0 === Bt || !/[\p{L}\p{N}]/u.test(tt[Bt - 1])) return !0;
      return !1
    }
    const Dd = () => document.querySelector(".Inventory .InvenBodyRight"),
      dd = () => document.querySelector(".Inventory .InvenLeftSide");

    function xd(tt) {
      return null === tt ? "creativeInventory:all" : `creativeInventory:${tt}`
    }

    function nd(tt) {
      let {
        category: rt
      } = tt;
      return null === rt ? (0, xt.jsx)(Ct.b, {
        name: "layer-group"
      }) : (0, xt.jsx)(pt.e, {
        itemName: gg.creativeItemCategoryIcons[rt],
        amount: 0
      })
    }

    function Ud(tt) {
      let {
        labelKey: rt,
        isSelected: Bt,
        onSelect: kt,
        setHovered: St,
        children: Nt
      } = tt;
      return (0, xt.jsx)("div", {
        className: Lt()("CreativeCategoryTab", {
          Selected: Bt
        }),
        onClick: kt,
        onPointerEnter: tt => {
          (0, It.w)(tt) || St(!0, {
            name: {
              translationKey: rt
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          St(!1)
        },
        children: Nt
      })
    }

    function Md(tt) {
      let {
        categories: rt,
        selectedCategory: Bt,
        onSelect: kt
      } = tt;
      const {
        t: St
      } = (0, wt.B)(), [gt, Yt] = (0, Nt.useState)(!1), Dt = (0, Nt.useRef)(null), dt = (0, Nt.useCallback)((() => {
        Yt(!1)
      }), []);
      return (0, Nd.b)(Dt, dt), (0, xt.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Dt,
        children: [(0, xt.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            Yt(!gt)
          },
          children: [(0, xt.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, xt.jsx)(nd, {
              category: Bt
            })
          }), (0, xt.jsx)("span", {
            children: St(xd(Bt))
          }), (0, xt.jsx)(Ct.b, {
            name: gt ? "caret-up" : "caret-down"
          })]
        }), gt && (0, xt.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: rt.map((tt => (0, xt.jsxs)("div", {
            className: Lt()("CreativeCategoryDropdownOption", {
              Selected: Bt === tt
            }),
            onClick: () => {
              kt(tt), Yt(!1)
            },
            children: [(0, xt.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, xt.jsx)(nd, {
                category: tt
              })
            }), (0, xt.jsx)("span", {
              children: St(xd(tt))
            })]
          }, null !== tt && void 0 !== tt ? tt : "all")))
        })]
      })
    }
    const Wd = (0, Nt.memo)((function(tt) {
      let {
        creativeScrollDiv: rt,
        playerInvenNumSlots: Bt,
        getSetHoveringForIdx: kt,
        getPointerDownForIdx: St,
        getPointerUpForIdx: gt,
        creativeSearchVal: Yt,
        setCreativeSearchVal: dt,
        creativeCategory: nt,
        setCreativeCategory: Ut,
        show: it
      } = tt;
      const {
        t: Wt
      } = (0, wt.B)(), ft = (0, Ht.h)("creativeVisibility"), {
        userContext: Kt
      } = (0, zS.e)(), Qt = (0, Xt.n)("canUseDevCreativeItems"), ht = Kt.playerHasRank("developer") || !!Qt, Ot = (0, Nt.useMemo)((() => Kd("", ft, ht)), [ft, ht]);
      (0, Nt.useEffect)((() => {
        const tt = (0, gg.creativeItemIds)();
        Mt.gameBridge.send("prewarmCreativeIcons", Ot.filter((rt => !(0, gg.showOnlyInCreativeCategory)(tt[rt]))).slice(0, 63).map((rt => String(tt[rt]))))
      }), [Ot]);
      const jt = (0, Nt.useMemo)((() => {
          const tt = (0, gg.creativeItemIds)(),
            rt = new Set(Ot.map((rt => (0, gg.creativeCategoryOf)(tt[rt]))));
          return gg.creativeItemCategories.filter((tt => rt.has(tt)))
        }), [Ot]),
        Pt = null !== nt && jt.includes(nt) ? nt : null,
        ct = (0, Nt.useMemo)((() => "" === Yt ? Ot : Kd(Yt, ft, ht)), [Ot, Yt, ft, ht]),
        bt = (0, Nt.useMemo)((() => {
          const tt = (0, gg.creativeItemIds)();
          if (null !== Pt) {
            const rt = ct.filter((rt => (0, gg.creativeCategoryOf)(tt[rt]) === Pt));
            return "" !== Yt ? rt : (0, gg.orderCreativeTabIdxs)(rt)
          }
          return "" === Yt ? ct.filter((rt => !(0, gg.showOnlyInCreativeCategory)(tt[rt]))) : ct
        }), [ct, Pt, Yt]),
        mt = kt();

      function yt(tt) {
        Ut(tt), rt.current.scrollTop = 0
      }
      const Ft = [null, ...jt],
        {
          isTouchScreen: pt
        } = (0, Zt.j)(["isTouchScreen"]),
        st = !pt,
        Vt = (0, Nt.useRef)(null),
        [Tt, ut] = (0, Nt.useState)(0);
      (0, Nt.useEffect)((() => {
        const tt = Vt.current;
        if (!tt) return;
        const rt = new ResizeObserver((tt => {
          ut(tt[0].contentRect.height)
        }));
        return rt.observe(tt), () => {
          rt.disconnect()
        }
      }), [st]);
      const Jt = (0, Nt.useRef)(null),
        At = (0, Nt.useCallback)((function tt() {
          "up" === Jt.current ? rt.current.scrollTop -= 10 : "down" === Jt.current && (rt.current.scrollTop += 10), Jt.current && requestAnimationFrame(tt)
        }), [rt]),
        qt = (0, Nt.useCallback)((function(tt) {
          Jt.current || (Jt.current = tt, At())
        }), [At]);

      function zt() {
        Jt.current = null
      }
      const lt = (0, Nt.useRef)({
        creativeSearchVal: Yt,
        setCreativeSearchVal: dt
      });
      lt.current = {
        creativeSearchVal: Yt,
        setCreativeSearchVal: dt
      };
      const [ot] = (0, Nt.useState)((() => new Ld((tt => {
        lt.current.setCreativeSearchVal(tt)
      }), 250, Gt.j))), et = tt => {
        var Bt;
        null === (Bt = rt.current) || void 0 === Bt || Bt.classList.toggle("CreativeItemSlotsStale", tt)
      };
      (0, Dt.e)(gd.d, (tt => {
        ot.setHeld(tt), tt || et(!1)
      })), (0, Nt.useEffect)((() => ot.flush), [ot]);
      const vt = (0, xt.jsx)(aD.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Yt,
          maxLength: 1e4,
          onValueChange: (tt, rt) => {
            "" === ot.getTyped(lt.current.creativeSearchVal) && "" !== tt && Ut(null), ot.type(tt), et(ot.isHeld())
          },
          onEnter: ot.flush,
          blurOnEnter: !0
        }),
        It = (0, xt.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [pt && (0, xt.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, xt.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                qt("up")
              },
              onPointerLeave: zt,
              onPointerUp: zt,
              children: (0, xt.jsx)(Ct.b, {
                name: "arrow-up"
              })
            }), (0, xt.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                qt("down")
              },
              onPointerLeave: zt,
              onPointerUp: zt,
              children: (0, xt.jsx)(Ct.b, {
                name: "arrow-up"
              })
            })]
          }), (0, xt.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: rt,
            children: [0 === bt.length && "" !== Yt && (0, xt.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Wt("general:noResults")
            }), (0, xt.jsx)(pD.d, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Yt, Pt],
              observerRoot: "CreativeItemSlots",
              observing: it,
              children: bt.map((tt => {
                const rt = Bt + tt;
                return (0, xt.jsx)(rr, {
                  idx: rt,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: kt(rt),
                  pointerDown: St(rt),
                  pointerUp: gt(rt)
                }, rt)
              }))
            })]
          }), pt && (0, xt.jsx)(Sd, {
            scrollerRef: rt,
            panel: dd,
            stopAt: Dd
          })]
        });
      return (0, xt.jsxs)("div", {
        className: Lt()("CreativeItemSlotsWrapper", st ? "WithRail" : "WithDropdown"),
        children: [st && (0, xt.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Vt,
          style: {
            "--rail-height": Tt > 0 ? `${Tt}px` : void 0,
            "--tab-rows": Math.ceil(Ft.length / 2)
          },
          children: Ft.map((tt => (0, xt.jsx)(Ud, {
            labelKey: xd(tt),
            isSelected: Pt === tt,
            onSelect: () => {
              yt(tt)
            },
            setHovered: mt,
            children: (0, xt.jsx)(nd, {
              category: tt
            })
          }, null !== tt && void 0 !== tt ? tt : "all")))
        }), (0, xt.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, xt.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [vt, !st && (0, xt.jsx)(Md, {
              categories: Ft,
              selectedCategory: Pt,
              onSelect: yt
            })]
          }), It]
        })]
      })
    }));

    function fd(tt) {
      var rt;
      return null !== (rt = (0, Ng.d)(tt)) && void 0 !== rt ? rt : ""
    }

    function Kd(tt, rt, Bt) {
      let {
        publicLobby: kt,
        shownInGame: St
      } = rt;
      const Nt = tt.toLowerCase(),
        gt = (0, gg.creativeItemIds)(),
        Lt = tt => {
          var rt;
          const Nt = gt[tt];
          return !(0, gg.itemIsDisabled)(Nt, kt, null === (rt = St[fd(Nt)]) || void 0 === rt || rt, Bt)
        };
      if ("" === Nt) return gt.map(((tt, rt) => rt)).filter((tt => !(0, gg.showOnlyInCreativeSearch)(gt[tt]))).filter(Lt);
      const Yt = function(tt, rt) {
        const Bt = [],
          kt = [],
          St = [];
        for (const [Nt, gt] of tt.entries()) gt === rt ? Bt.push(Nt) : Yd(gt, rt) ? kt.push(Nt) : gt.includes(rt) && St.push(Nt);
        return [...Bt, ...kt, ...St]
      }(gt.map((tt => fd(tt).toLowerCase())), Nt);
      for (const [Dt, dt] of(0, gg.creativeAltNames)())
        for (const tt of dt)
          if (tt.toLowerCase().includes(Nt)) {
            const tt = gt.indexOf(Dt);
            Yt.includes(tt) || Yt.push(tt)
          } return Yt.filter(Lt)
    }
    var Zd = Bt(39358);

    function Xd(tt) {
      return tt > nr.i
    }

    function Qd(tt) {
      const rt = tt / 2,
        Bt = [];
      for (let kt = 0; kt < rt / 6; kt++)
        for (let tt = 0; tt < 12; tt++) {
          const St = tt < 6 ? 0 : rt;
          Bt.push(St + 6 * kt + tt % 6)
        }
      return Bt
    }

    function wd(tt) {
      let {
        numSlots: rt,
        renderSlot: Bt
      } = tt;
      const {
        t: kt
      } = (0, wt.B)(), St = (0, Nt.useRef)(null);
      var gt;
      return gt = St, (0, Nt.useLayoutEffect)((() => {
        var tt;
        const rt = null === (tt = gt.current) || void 0 === tt ? void 0 : tt.closest(".InvenBody");
        if (!rt) return;
        const Bt = () => {
          rt.style.zoom = "";
          const tt = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Bt = window.innerWidth - 2 * tt,
            kt = rt.getBoundingClientRect().width;
          kt > Bt && (rt.style.zoom = "" + Bt / kt)
        };
        return Bt(), window.addEventListener("resize", Bt), () => {
          window.removeEventListener("resize", Bt), rt.style.zoom = ""
        }
      }), [gt]), (0, xt.jsxs)("div", {
        ref: St,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, xt.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kt("doubleChest:title")
        }), (0, xt.jsx)("div", {
          className: "GridItemSlots",
          children: Qd(rt).map((tt => Bt(tt)))
        })]
      })
    }

    function hd(tt) {
      let {
        dk: rt,
        initialPasskey: Bt
      } = tt;
      const {
        t: kt
      } = (0, wt.B)(), [St, gt] = (0, Nt.useState)(Bt), [Lt, Yt] = (0, Nt.useState)(Bt);
      (0, Nt.useEffect)((() => {
        gt(Bt), Yt(Bt)
      }), [...rt]);
      return (0, xt.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, xt.jsx)("div", {
          className: "SmallTextBold",
          children: kt("ironChest:currentPasskey", {
            currentPasskey: St.join("")
          })
        }), (0, xt.jsx)(QD, {
          className: "IronChestPasskeyEditor",
          BD: Lt,
          onPasskeyUpdated: Yt,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Mt.gameBridge.send("changeIronChestPasskey", {
              pos: [...rt],
              BD: [...Lt]
            }), gt([...Lt])
          }
        })]
      })
    }

    function Od(tt, rt) {
      return "Iron" === tt.type && tt.ironChest.ownerDbId === rt
    }

    function jd(tt) {
      let {
        variation: rt,
        canCraft: Bt,
        show: kt,
        creativeMounted: St,
        specialItemRef: Nt,
        draggedInfo: gt,
        getSetHovering: Yt,
        getPointerDownForIdx: Dt,
        getPointerUpForIdx: dt,
        enchantingTablePosition: nt,
        enchantingTableBlockName: Ut,
        selectedCraftable: Mt,
        dispatchSelectedCraftable: it,
        creativeScrollDiv: Wt,
        creativeSearchVal: ft,
        setCreativeSearchVal: Kt,
        creativeCategory: Zt,
        setCreativeCategory: Xt,
        onCraft: Qt
      } = tt;
      const {
        userContext: ht
      } = (0, zS.e)(), {
        t: Ot
      } = (0, wt.B)(), jt = (0, Ht.e)("inventory", (tt => tt.chest)), Pt = (0, Ht.e)("inventory", (tt => tt.player.length)), ct = (0, Ht.e)("inventory", (tt => tt.creative));
      if (0 === Pt) return null;
      let bt, mt;
      const yt = tt => {
          const rt = Pt + tt;
          return (0, xt.jsx)(rr, {
            idx: rt,
            draggedInfo: gt,
            specialItemInfo: Nt.current,
            setHovered: Yt(rt),
            pointerDown: Dt(rt),
            pointerUp: dt(rt)
          }, rt)
        },
        Ft = jt ? (0, Zd.b)(jt.type) : null;
      if (Ft) bt = Lt()("InvenLeftSideChestCustom", Ft.className), mt = (0, xt.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: Ft.render({
          dk: jt.pos,
          renderSlot: yt
        })
      });
      else if (jt) {
        const tt = jt.pos,
          rt = "Iron" === jt.type || "Moonstone" === jt.type ? jt.type : "Standard";
        bt = `InvenLeftSideChest${rt}`;
        const Bt = Xd(jt.numSlots);
        mt = (0, xt.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Od(jt, ht.whamm) && (0, xt.jsx)(hd, {
            dk: tt,
            initialPasskey: jt.ironChest.BD
          }), Bt && (0, xt.jsx)(wd, {
            numSlots: jt.numSlots,
            renderSlot: yt
          }), !Bt && (0, xt.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, xt.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Ot("Moonstone" === rt ? "item:moonstoneChest" : "Iron" === rt ? "item:ironChest" : "item:chest")
            }), (0, xt.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(jt.numSlots).fill(0).map(((tt, rt) => yt(rt)))
            })]
          })]
        })
      } else if (!ct || rt && Bt)
        if (Bt && "Enchanting Table" === rt) bt = `InvenLeftSide${(null!==Ut&&void 0!==Ut?Ut:"").replace(/ /gi,"")}`, mt = (0, xt.jsx)(cD, {
          specialItemInfo: Nt.current,
          setHovered: Yt,
          pointerDown: Dt(vt),
          pointerUp: dt(vt),
          enchantingTablePosition: nt,
          enchantingTableBlockName: Ut
        });
        else if (Bt && "Salvaging Table" === rt) bt = "InvenLeftSideSalvagingTable", mt = (0, xt.jsx)(mD, {
        specialItemInfo: Nt.current,
        setSpecialItemInfo: tt => {
          Nt.current = tt
        },
        setHovered: Yt,
        pointerDown: Dt(vt),
        pointerUp: dt(vt)
      });
      else {
        if (!Bt) return null;
        bt = `InvenLeftSide${(null!==rt&&void 0!==rt?rt:"HandCrafting").replace(/ /gi,"")}`, mt = (0, xt.jsx)(Bd, {
          show: kt,
          onCraft: Qt,
          craftingStation: rt,
          selectedCraftable: Mt,
          dispatchSelectedCraftable: it,
          setHovered: Yt()
        })
      } else bt = "InvenLeftSideCreative", mt = St ? (0, xt.jsx)(Wd, {
        creativeScrollDiv: Wt,
        playerInvenNumSlots: Pt,
        getSetHoveringForIdx: Yt,
        getPointerDownForIdx: Dt,
        getPointerUpForIdx: dt,
        creativeSearchVal: ft,
        setCreativeSearchVal: Kt,
        creativeCategory: Zt,
        setCreativeCategory: Xt,
        show: kt
      }) : null;
      const pt = !!jt || Bt && !!rt;
      return (0, xt.jsx)(OS.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${bt}`,
        "data-pad-inventory-start": pt ? "" : void 0,
        children: mt
      })
    }
    var Pd = Bt(461),
      cd = Bt(24372),
      bd = Bt(24378),
      md = Bt(24385);
    const yd = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Bt(24393)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: bd
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: md
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Bt(24399)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: cd
      }
    };

    function Fd(tt) {
      const {
        sprite: rt,
        image: Bt
      } = yd[tt];
      return IY(rt, eY.e.ITEM, Bt)
    }

    function pd(tt) {
      let {
        draggedInfo: rt,
        specialItemInfo: Bt,
        craftFlyAnims: kt,
        getSetHovering: St,
        getPointerDownForIdx: Nt,
        getPointerUpForIdx: gt,
        variation: Lt,
        canCraft: Yt,
        isNewSlot: Dt
      } = tt;
      const dt = (0, Ht.e)("inventory", (tt => tt.player.length));
      return 0 === dt ? null : (0, xt.jsxs)(OS.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, xt.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(Pd.c.length).fill(0).map(((tt, nt) => {
            const Ut = dt - Pd.c.length + nt;
            return (0, xt.jsx)(rr, {
              idx: Ut,
              draggedInfo: rt,
              specialItemInfo: Bt,
              craftFlyHoldbackInfo: Yr(kt, Ut),
              setHovered: St(Ut),
              pointerDown: Nt(Ut),
              pointerUp: gt(Ut),
              defaultIconB64: Fd(Pd.c[nt]),
              variation: Yt ? Lt : void 0,
              showNewDot: Dt(Ut)
            }, Ut)
          }))
        }), (0, xt.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(dt - 10 - Pd.c.length).fill(0).map(((tt, nt) => {
            const Ut = dt - Pd.c.length - nt - 1;
            return (0, xt.jsx)(rr, {
              idx: Ut,
              draggedInfo: rt,
              specialItemInfo: Bt,
              craftFlyHoldbackInfo: Yr(kt, Ut),
              setHovered: St(Ut),
              pointerDown: Nt(Ut),
              pointerUp: gt(Ut),
              variation: Yt ? Lt : void 0,
              showNewDot: Dt(Ut)
            }, Ut)
          }))
        })]
      })
    }
    var sd = Bt(5939);
    const Cd = {};

    function Vd(tt, rt) {
      var Bt, kt, St, Nt, gt, Lt, Yt, Dt;
      return tt.name === rt.name && ((null === (Bt = tt.attributes) || void 0 === Bt || null === (kt = Bt.customAttributes) || void 0 === kt ? void 0 : kt.stackKey) === (null === (St = rt.attributes) || void 0 === St || null === (Nt = St.customAttributes) || void 0 === Nt ? void 0 : Nt.stackKey) && (!0 !== (null === (gt = tt.attributes) || void 0 === gt || null === (Lt = gt.customAttributes) || void 0 === Lt ? void 0 : Lt.unstackable) && !0 !== (null === (Yt = rt.attributes) || void 0 === Yt || null === (Dt = Yt.customAttributes) || void 0 === Dt ? void 0 : Dt.unstackable)))
    }

    function Td(tt) {
      const {
        e: rt,
        idx: Bt
      } = tt, kt = (0, It.n)(tt.readInventory(), Bt), St = (0, It.u)(rt); - 1 === Bt ? function(tt, rt) {
        const {
          draggedInfoRef: Bt,
          removeItem: kt,
          removeDraggedInfoRef: St,
          close: Nt
        } = tt;
        if (Bt.current) {
          const tt = rt && Bt.current.amount || 1;
          kt(Bt.current.idx, tt, !0) && (Bt.current.amount -= tt, Bt.current.amount <= 0 && St())
        } else rt && Nt()
      }(tt, St) : Bt === vt ? function(tt, rt) {
        const {
          e: Bt,
          draggedInfoRef: kt,
          specialItemRef: St,
          moveAmtIntoSlot: Nt,
          removeDraggedInfoRef: gt
        } = tt;
        if ((0, It.C)(Bt) && St.current) St.current = null;
        else if (kt.current && St.current && (kt.current.idx === St.current.idx || Vd(kt.current, St.current)) && kt.current.amount > 0 && St.current.amount > 0 && St.current.amount < ZD.h.maxItemStackSize)
          if (kt.current.idx === St.current.idx) {
            if (rt) {
              const tt = Math.min(kt.current.amount, ZD.h.maxItemStackSize - St.current.amount);
              St.current.amount += tt, kt.current.amount -= tt
            } else kt.current.amount--, St.current.amount++;
            kt.current.amount <= 0 && gt()
          } else if (rt) {
          const tt = Math.min(kt.current.amount, ZD.h.maxItemStackSize - St.current.amount);
          Nt(St.current.idx, tt) && (St.current.amount += tt)
        } else {
          Nt(St.current.idx, 1) && St.current.amount++
        } else if (kt.current && !St.current && !rt && kt.current.amount > 0) kt.current.amount--, St.current = {
          idx: kt.current.idx,
          name: kt.current.name,
          attributes: kt.current.attributes,
          amount: 1
        }, kt.current.amount <= 0 && gt();
        else {
          const tt = kt.current;
          kt.current = St.current, St.current = tt
        }
      }(tt, St) : (0, It.C)(rt) ? function(tt, rt) {
        var Bt, kt;
        const {
          idx: St,
          draggedInfoRef: Nt,
          specialItemRef: gt,
          canCraft: Lt,
          variation: Yt,
          swapSlots: Dt,
          moveIntoSlots: dt
        } = tt;
        if (!rt) return;
        let xt = rt.amount;
        St === (null === (Bt = Nt.current) || void 0 === Bt ? void 0 : Bt.idx) && (xt = Nt.current.amount <= 0 ? 0 : rt.amount - Nt.current.amount);
        St === (null === (kt = gt.current) || void 0 === kt ? void 0 : kt.idx) && (xt = gt.current.amount <= 0 ? 0 : rt.amount - gt.current.amount);
        if (0 === xt) return;
        const nt = tt.readInventory(),
          Ut = nt.player.length,
          Mt = nt.chest,
          it = Ut - Pd.c.length,
          Wt = () => {
            if (!(0, Gt.j)()) return void dt(10, it, St, xt);
            const tt = tt => {
              const Bt = (0, It.n)(nt, tt);
              return Bt ? {
                amount: Bt.amount,
                stacksWithMoved: Vd(Bt, rt)
              } : null
            };
            for (const rt of ((tt, rt, Bt, kt, St) => {
                const Nt = [];
                let gt = kt;
                if (null !== kt) {
                  let Lt = 0;
                  for (let kt = rt; kt < Bt; kt++) {
                    const rt = tt(kt);
                    null !== rt && void 0 !== rt && rt.stacksWithMoved && null !== rt.amount && rt.amount > 0 && (Lt += Math.max(0, St - rt.amount))
                  }
                  const Yt = Math.min(kt, Lt);
                  if (Yt > 0 && (Nt.push({
                      start: rt,
                      end: Bt,
                      amount: Yt
                    }), gt = kt - Yt), gt <= 0) return Nt
                }
                for (let Lt = Bt - 1; Lt >= rt; Lt--)
                  if (null === tt(Lt)) {
                    Nt.push({
                      start: Lt,
                      end: Lt + 1,
                      amount: gt
                    });
                    break
                  } return Nt
              })(tt, 10, it, xt, ZD.h.maxItemStackSize)) dt(rt.start, rt.end, St, rt.amount)
          };
        if (!Lt || "Enchanting Table" !== Yt && "Salvaging Table" !== Yt) {
          const Bt = (0, lt.nb)(rt.name),
            kt = Bt ? (0, lt.kb)(Bt) : null;
          if (!Pd.c.includes(Bt) || St !== kt && (0, It.t)(nt, tt.itemInfo, kt, St))
            if (Mt) {
              const [tt, rt] = (0, It.A)(nt, St);
              dt(tt, rt, St, xt)
            } else nt.creative ? St < 10 ? Wt() : St < Ut ? dt(0, 10, St, xt) : dt(0, Ut - Pd.c.length, St, null !== rt.amount ? ZD.h.maxItemStackSize : null) : St < 10 ? Wt() : dt(0, 10, St, xt);
          else St < Ut - Pd.c.length || St >= Ut ? !Dt(kt, St) && (0, It.q)(nt, St) && dt(0, it, St, xt) : (dt(0, Ut - Pd.c.length, kt, xt), nD.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else gt.current = {
          idx: St,
          name: rt.name,
          attributes: rt.attributes,
          amount: null !== rt.amount ? xt : 0
        }
      }(tt, kt) : tt.draggedInfoRef.current ? function(tt, rt, Bt, kt) {
        const {
          draggedInfoRef: St,
          specialItemRef: Nt,
          moveAmtIntoSlot: gt,
          swapSlots: Lt,
          removeItem: Yt,
          removeDraggedInfoRef: Dt
        } = tt, dt = tt.readInventory(), xt = St.current.idx;
        if (Bt && (rt === xt || Vd(St.current, Bt)) && St.current.amount > 0 && (0, It.c)(Bt) > 0 && (Bt.amount < ZD.h.maxItemStackSize || rt === xt)) kt ? Bt.amount + St.current.amount <= ZD.h.maxItemStackSize || rt === xt ? gt(rt, St.current.amount) : gt(rt, ZD.h.maxItemStackSize - Bt.amount) : gt(rt, 1);
        else if (St.current.amount > 0 && !Bt) gt(rt, kt ? St.current.amount : 1);
        else if (kt || Bt || 0 === St.current.amount)
          if ((0, It.q)(dt, rt)) {
            const tt = 0 === St.current.amount ? 1 : St.current.amount;
            Yt(St.current.idx, tt, !1) && Dt()
          } else {
            var nt;
            const Bt = (null === (nt = Nt.current) || void 0 === nt ? void 0 : nt.idx) === rt;
            if (Lt(rt, St.current.idx)) {
              const kt = tt.readInventory(),
                gt = (0, It.n)(kt, xt),
                Lt = (0, It.q)(kt, St.current.idx);
              if (gt && St.current.idx !== rt && !Lt) {
                let tt = (0, It.c)(gt);
                Bt && (tt -= Nt.current.amount), St.current = Bt && 0 === tt ? null : {
                  idx: St.current.idx,
                  name: gt.name,
                  attributes: gt.attributes,
                  amount: tt
                }
              } else Dt()
            }
          }
        else gt(rt, 1)
      }(tt, Bt, kt, St) : function(tt, rt, Bt, kt) {
        var St;
        const {
          draggedInfoRef: Nt,
          specialItemRef: gt
        } = tt;
        if (!Bt) return;
        let Lt = (0, It.c)(Bt);
        const Yt = (null === (St = gt.current) || void 0 === St ? void 0 : St.idx) === rt;
        Yt && (Lt -= gt.current.amount);
        kt || (Lt = Math.ceil(Lt / 2));
        Nt.current = Yt && 0 === Lt ? null : {
          idx: rt,
          name: Bt.name,
          attributes: Bt.attributes,
          amount: Lt
        }
      }(tt, Bt, kt, St)
    }

    function ud(tt, rt, Bt) {
      return Math.round((rt + tt) * Bt) / Bt - rt
    }
    const Jd = new WeakMap;

    function Ad(tt) {
      const rt = window.devicePixelRatio || 1,
        Bt = Jd.get(tt);
      if (Bt && Bt.pixelRatio === rt && Bt.width === window.innerWidth && Bt.height === window.innerHeight) return Bt;
      let kt = 0,
        St = 0;
      const Nt = tt.offsetParent;
      if (Nt) {
        const tt = Nt.getBoundingClientRect();
        kt = tt.left + Nt.clientLeft, St = tt.top + Nt.clientTop
      }
      const gt = {
        left: kt,
        top: St,
        pixelRatio: rt,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, ir.R)(document)
      };
      return Jd.set(tt, gt), gt
    }

    function qd(tt, rt, Bt) {
      const {
        left: kt,
        top: St,
        pixelRatio: Nt
      } = Ad(tt);
      return `translate(${ud(rt,kt,Nt)}px, ${ud(Bt,St,Nt)}px)`
    }

    function zd(tt) {
      const {
        halfRem: rt
      } = Ad(tt);
      return qd(tt, rt, rt)
    }

    function ld(tt, rt) {
      return !!rt && rt.name === tt.name
    }

    function od(tt) {
      return (0, Nt.useMemo)((() => {
        const rt = new Map;
        return function() {
          let Bt = rt.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Bt && (Bt = tt(...arguments), rt.set(arguments.length <= 0 ? void 0 : arguments[0], Bt)), Bt
        }
      }), [tt])
    }
    var ed = Bt(8079);

    function Hd(tt, rt, Bt) {
      let kt = 0,
        St = null;
      const Nt = () => {
        const Bt = tt.slice(kt, kt + 12);
        return kt += Bt.length, rt(Bt) && kt < tt.length
      };
      if (!Nt()) return null;
      const gt = () => {
        St = function(tt) {
          let rt = !1;
          const Bt = (0, ed.y)((() => {
            Bt(), queueMicrotask((() => {
              rt || tt()
            }))
          }));
          return () => {
            rt = !0, Bt()
          }
        }((() => {
          St = null;
          let tt = !1;
          try {
            tt = Nt()
          } finally {
            tt ? gt() : Bt()
          }
        }))
      };
      return gt(), {
        cancel: () => {
          var tt;
          null === (tt = St) || void 0 === tt || tt(), St = null
        }
      }
    }

    function vd(tt, rt) {
      return Math.hypot(tt.x - rt.x, tt.y - rt.y) <= 24
    }

    function Id(tt, rt) {
      const Bt = tt.player.length;
      return !(rt < 0) && (rt < Bt ? rt < Bt - Pd.c.length : !!tt.chest && rt < Bt + tt.chest.numSlots)
    }

    function Gd(tt, rt, Bt) {
      var kt, St;
      const Nt = (0, It.n)(tt, rt.idx);
      if (!Nt || null === Nt.amount || rt.amount <= 0 || !Id(tt, rt.idx)) return null;
      const gt = tt.player.length,
        Lt = !!(0, Zd.b)(null !== (kt = null === (St = tt.chest) || void 0 === St ? void 0 : St.type) && void 0 !== kt ? kt : null);
      if (rt.idx >= gt && Lt) return null;
      let Yt = ZD.h.maxItemStackSize - Nt.amount;
      const Dt = function(tt) {
          var rt, Bt;
          const kt = [],
            St = tt.player.length + (null !== (rt = null === (Bt = tt.chest) || void 0 === Bt ? void 0 : Bt.numSlots) && void 0 !== rt ? rt : 0);
          for (let Nt = 0; Nt < St; Nt++) Id(tt, Nt) && kt.push(Nt);
          return kt
        }(tt).flatMap((kt => {
          const St = (0, It.n)(tt, kt),
            Yt = kt >= gt;
          return kt !== rt.idx && kt !== (null === Bt || void 0 === Bt ? void 0 : Bt.idx) && !(Lt && Yt) && !!St && null !== St.amount && St.amount > 0 && Vd(St, Nt) ? [{
            idx: kt,
            amount: St.amount
          }] : []
        })),
        dt = tt => tt >= ZD.h.maxItemStackSize ? 1 : 0;
      Dt.sort(((tt, rt) => dt(tt.amount) - dt(rt.amount)));
      const xt = [];
      for (const Ut of Dt) {
        if (Yt <= 0) break;
        const tt = Math.min(Ut.amount, Yt);
        xt.push({
          from: Ut.idx,
          amount: tt
        }), Yt -= tt
      }
      if (0 === xt.length) return null;
      const nt = (null === Bt || void 0 === Bt ? void 0 : Bt.idx) === rt.idx ? Bt.amount : 0;
      return {
        moves: xt,
        heldBase: Nt.amount - nt
      }
    }

    function Rd(tt, rt, Bt, kt) {
      if (rt.amount <= 0 || Bt === (null === kt || void 0 === kt ? void 0 : kt.idx) || !Id(tt, Bt) || (0, It.q)(tt, rt.idx)) return null;
      const St = (0, It.n)(tt, Bt);
      var Nt;
      if (Bt === rt.idx) return ZD.h.maxItemStackSize - (St ? (null !== (Nt = St.amount) && void 0 !== Nt ? Nt : 0) - rt.amount : 0);
      if (!St) return ZD.h.maxItemStackSize;
      if (null === St.amount || !Vd(St, rt)) return null;
      const gt = ZD.h.maxItemStackSize - St.amount;
      return gt > 0 ? gt : null
    }
    const Ed = "data-spread-amount";

    function tx() {
      return Mt.gameBridge.latest("inventory")
    }
    const rx = new WeakSet;

    function Bx(tt, rt, Bt) {
      if (!ld(tt, rt)) return null;
      const kt = rt.amount - ((null === Bt || void 0 === Bt ? void 0 : Bt.idx) === tt.idx ? Bt.amount : 0);
      return function(tt) {
        return rx.has(tt)
      }(tt) && kt < tt.amount ? kt > 0 ? kt : null : rt.amount < tt.amount ? null : tt.amount
    }

    function kx(tt) {
      return "mouse" === tt.pointerType && void 0 !== tt.pointerId && !(0, It.C)(tt)
    }

    function Sx(tt) {
      return document.querySelectorAll(`[data-inven-idx="${tt}"]`)
    }

    function Nx(tt) {
      for (const rt of tt) Sx(rt).forEach((tt => {
        tt.removeAttribute(Ed)
      }))
    }

    function gx(tt) {
      const {
        show: rt
      } = tt, Bt = (0, Nt.useRef)(tt);
      Bt.current = tt;
      const kt = (0, Nt.useRef)(null),
        St = (0, Nt.useRef)(null),
        gt = (0, Nt.useRef)(null),
        Lt = (0, Nt.useRef)(function() {
          let tt = null;
          return {
            Gx: rt => {
              tt = {
                ...rt,
                lifted: !1
              }
            },
            lift: (rt, Bt, kt, St) => {
              var Nt;
              (null === (Nt = tt) || void 0 === Nt ? void 0 : Nt.pointerId) === rt && (St === tt.idx && vd(tt, {
                x: Bt,
                y: kt
              }) ? tt.lifted = !0 : tt = null)
            },
            take: rt => {
              const Bt = tt;
              if (tt = null, null === Bt || void 0 === Bt || !Bt.lifted || Bt.idx !== rt.idx) return !1;
              const kt = rt.timeStamp - Bt.timeStamp;
              return kt >= 0 && kt <= 400 && vd(Bt, rt)
            },
            forget: () => {
              tt = null
            }
          }
        }()),
        Yt = (0, Nt.useRef)([]),
        Dt = (0, Nt.useRef)(null),
        dt = (0, Nt.useRef)(null),
        xt = (tt, rt) => function(tt, rt, Bt, kt, St) {
          if (0 === Bt.length) return [];
          const Nt = "even" === kt ? Math.floor(rt.amount / Bt.length) : 1;
          return Bt.map((Bt => {
            var kt;
            return {
              idx: Bt,
              amount: Math.min(Nt, null !== (kt = Rd(tt, rt, Bt, St)) && void 0 !== kt ? kt : 0)
            }
          })).filter((tt => tt.amount > 0))
        }(tx(), rt, tt.slots, tt.mode, Bt.current.specialItemRef.current),
        nt = (0, Nt.useCallback)((() => {
          var tt;
          const rt = St.current;
          return St.current = null, null === (tt = gt.current) || void 0 === tt || tt.remove(), gt.current = null, Nx(Yt.current), Yt.current = [], rt
        }), []),
        Ut = () => {
          dt.current = null
        },
        it = (0, Nt.useCallback)((() => {
          var tt;
          null === (tt = dt.current) || void 0 === tt || tt.cancel(), dt.current = null
        }), []),
        Wt = tt => {
          const rt = nt();
          null !== rt && void 0 !== rt && rt.touch && (Dt.current = rt.pointerId);
          const {
            draggedInfoRef: kt,
            click: St,
            itemsMoveable: Nt,
            moveAmtIntoSlot: gt,
            rerender: Lt
          } = Bt.current, Yt = kt.current;
          if (!rt || !Yt || !Nt) return;
          const Mt = tt ? Math.hypot(tt.clientX - rt.press.clientX, tt.clientY - rt.press.clientY) : 1 / 0,
            it = tt && tt.timeStamp - rt.press.timeStamp <= 300 && Mt <= 8;
          if (rt.Ud && it && Kt(rt.slots[0])) return;
          if (1 === rt.slots.length) return void St(rt.press, rt.slots[0]);
          const Wt = xt(rt, Yt).sort(((tt, rt) => Number(tt.idx === Yt.idx) - Number(rt.idx === Yt.idx)));
          dt.current = Hd(Wt, (tt => {
            if (kt.current !== Yt || !Bt.current.itemsMoveable) return !1;
            for (const rt of tt) kt.current && gt(rt.idx, rt.amount);
            return Lt(), kt.current === Yt
          }), Ut)
        },
        ft = tt => {
          St.current = tt;
          const rt = tt => {
              var rt;
              const kt = St.current;
              if (!kt || tt.pointerId !== kt.pointerId || (0, CD.k)(tt)) return;
              if (0 === (tt.buttons & (0 === kt.button ? 1 : 2))) return void Wt(tt);
              const {
                draggedInfoRef: Nt,
                specialItemRef: gt
              } = Bt.current, Lt = Nt.current, Dt = null === (rt = document.elementFromPoint(tt.clientX, tt.clientY)) || void 0 === rt ? void 0 : rt.closest("[data-inven-idx]"), dt = Dt ? parseInt(Dt.getAttribute("data-inven-idx")) : NaN;
              Lt && !Number.isNaN(dt) && function(tt, rt, Bt, kt, St) {
                return !Bt.includes(kt) && Bt.length < rt.amount && null !== Rd(tt, rt, kt, St)
              }(tx(), Lt, kt.slots, dt, gt.current) && (kt.slots.push(dt), (tt => {
                Nx(Yt.current);
                const rt = Bt.current.draggedInfoRef.current,
                  kt = rt && tt.slots.length >= 2 ? xt(tt, rt) : [];
                for (const Bt of kt) Sx(Bt.idx).forEach((tt => {
                  tt.setAttribute(Ed, String(Bt.amount))
                }));
                Yt.current = kt.map((tt => tt.idx))
              })(kt))
            },
            kt = tt => {
              const rt = St.current;
              tt.pointerId === (null === rt || void 0 === rt ? void 0 : rt.pointerId) && (rt.touch && "pointercancel" === tt.type ? nt() : Wt(tt))
            },
            Nt = () => {
              var tt;
              if (null !== (tt = St.current) && void 0 !== tt && tt.touch) return Dt.current = St.current.pointerId, void nt();
              Wt()
            },
            Lt = tt => {
              tt.preventDefault()
            };
          document.addEventListener("pointermove", rt, !0), document.addEventListener("pointerup", kt, !0), document.addEventListener("pointercancel", kt, !0), document.addEventListener("dragstart", Lt, !0), window.addEventListener("blur", Nt), gt.current = {
            remove: () => {
              document.removeEventListener("pointermove", rt, !0), document.removeEventListener("pointerup", kt, !0), document.removeEventListener("pointercancel", kt, !0), document.removeEventListener("dragstart", Lt, !0), window.removeEventListener("blur", Nt)
            }
          }
        },
        Kt = tt => {
          var rt, kt;
          const {
            draggedInfoRef: St,
            specialItemRef: Nt,
            rerender: gt
          } = Bt.current, Lt = St.current;
          if (!Lt || Lt.idx !== tt) return !1;
          const Yt = Gd(tx(), Lt, Nt.current);
          if (!Yt) return !1;
          let Dt = 0;
          const xt = (null !== (rt = null === (kt = (0, It.n)(tx(), tt)) || void 0 === kt ? void 0 : kt.amount) && void 0 !== rt ? rt : 0) - Yt.heldBase;
          return dt.current = Hd(Yt.moves, (rt => {
            if (St.current !== Lt || !Bt.current.itemsMoveable) return !1;
            const kt = Dt;
            for (const Bt of rt) Nt = tt, dt = Bt.from, nt = Bt.amount, Mt.gameBridge.send("moveInventoryItem", {
              from: dt,
              to: Nt,
              amount: nt
            }) && (Dt += Bt.amount);
            var Nt, dt, nt, Ut, it;
            Dt > kt && (Lt.amount = (null !== (Ut = null === (it = (0, It.n)(tx(), tt)) || void 0 === it ? void 0 : it.amount) && void 0 !== Ut ? Ut : Yt.heldBase + Dt) - xt, rx.add(Lt), gt());
            return Dt > kt
          }), Ut), Dt > 0
        },
        Zt = (tt, rt) => !!Kt(rt) && (Dt.current = tt.pointerId, !0),
        Xt = (tt, rt) => {
          var Nt;
          const {
            draggedInfoRef: gt,
            specialItemRef: Yt,
            click: xt
          } = Bt.current, nt = function(tt) {
            return (0, It.w)(tt) && void 0 !== tt.pointerId && !(0, It.C)(tt)
          }(tt);
          if (Dt.current = null, dt.current && (kx(tt) || nt)) return void(nt && (Dt.current = tt.pointerId));
          if (!kx(tt) && !nt || rt < 0 || St.current) return kt.current = null, Lt.current.forget(), void xt(tt, rt);
          const Ut = kt.current;
          kt.current = null;
          const Mt = nt && 0 === tt.button ? {
              pointerId: tt.pointerId,
              idx: rt,
              x: tt.clientX,
              y: tt.clientY,
              timeStamp: tt.timeStamp
            } : null,
            it = null !== Mt && Lt.current.take(Mt);
          Mt || Lt.current.forget();
          const Wt = !nt && 0 === tt.button && (null === Ut || void 0 === Ut ? void 0 : Ut.idx) === rt && tt.timeStamp - Ut.timeStamp <= 300,
            Xt = gt.current;
          if (it && (null === Xt || void 0 === Xt ? void 0 : Xt.idx) === rt && Zt(tt, rt)) return;
          if (Xt && (nt ? 0 === tt.button : 0 === tt.button || 2 === tt.button) && null !== Rd(tx(), Xt, rt, Yt.current)) return void ft({
            pointerId: tt.pointerId,
            button: tt.button,
            mode: 0 === tt.button ? "even" : "one",
            slots: [rt],
            press: tt,
            touch: nt,
            Ud: Wt
          });
          if (Wt && Kt(rt)) return;
          xt(tt, rt);
          const Qt = !Xt && (null === (Nt = gt.current) || void 0 === Nt ? void 0 : Nt.idx) === rt;
          if (!nt && Qt && 0 === tt.button && (kt.current = {
              idx: rt,
              timeStamp: tt.timeStamp
            }), Mt && Qt) {
            if (it && Zt(tt, rt)) return;
            Lt.current.Gx(Mt)
          }
        },
        Qt = (0, Nt.useRef)(Xt);
      Qt.current = Xt;
      const wt = (0, Nt.useCallback)(((tt, rt) => {
        Qt.current(tt, rt)
      }), []);
      (0, Nt.useEffect)((() => {
        if (!rt) return;
        const tt = Lt.current,
          Bt = rt => {
            var Bt;
            const kt = null === (Bt = document.elementFromPoint(rt.clientX, rt.clientY)) || void 0 === Bt ? void 0 : Bt.closest("[data-inven-idx]");
            tt.lift(rt.pointerId, rt.clientX, rt.clientY, kt ? parseInt(kt.getAttribute("data-inven-idx")) : NaN)
          },
          kt = () => {
            tt.forget()
          };
        return document.addEventListener("pointerup", Bt, !0), document.addEventListener("pointercancel", kt, !0), () => {
          document.removeEventListener("pointerup", Bt, !0), document.removeEventListener("pointercancel", kt, !0)
        }
      }), [rt]), (0, Nt.useEffect)((() => (rt || (nt(), it(), kt.current = null, Lt.current.forget()), () => {
        nt(), it()
      })), [rt, nt, it]);
      const ht = (0, Nt.useCallback)((() => null !== St.current || null !== dt.current), []),
        Ot = (0, Nt.useCallback)((tt => Dt.current === tt), []);
      return {
        slotPress: wt,
        spreadPending: ht,
        consumeSpreadRelease: (0, Nt.useCallback)((tt => {
          const rt = Dt.current === tt;
          return rt && (Dt.current = null), rt
        }), []),
        touchPressConsumed: Ot
      }
    }

    function Lx() {
      return Mt.gameBridge.latest("inventory")
    }

    function Yx(tt, rt, Bt) {
      return Mt.gameBridge.send("removeInventoryItem", {
        slot: tt,
        amount: rt,
        drop: Bt
      })
    }

    function Dx(tt) {
      return (0, It.j)(tt, Mt.gameBridge.latest("itemInfo"), Mt.gameBridge.latest("stationItems").enchantable)
    }

    function dx(tt) {
      let {
        show: rt,
        close: Bt,
        canCraft: kt,
        variation: St,
        inventoryItemsMoveable: gt,
        setCraftFlyAnims: Lt
      } = tt;
      (0, Ht.h)("itemInfo");
      const [Yt, Dt] = (0, Nt.useState)(null), [dt, xt] = (0, Nt.useState)(null), [nt, Ut] = (0, Nt.useState)(!1), it = (0, Nt.useRef)(null), Wt = (0, Nt.useRef)(null), ft = (0, Nt.useRef)(null), Kt = (0, Nt.useRef)(null), [Zt, Xt] = (0, Nt.useReducer)((tt => tt + 1), 0), Qt = (0, Nt.useCallback)((() => {
        rt && Xt()
      }), [rt, Xt]), wt = (0, Nt.useCallback)((() => {
        Wt.current = null, Jt.current = null, Qt()
      }), [Qt]), ht = (0, Nt.useCallback)(((tt, rt) => {
        Lt((Bt => Bt.map((Bt => "ingredient" === Bt.kind ? Bt : Bt.mY === tt ? {
          ...Bt,
          mY: rt,
          to: (0, It.f)(rt)
        } : Bt.mY === rt ? {
          ...Bt,
          mY: tt,
          to: (0, It.f)(tt)
        } : Bt))))
      }), [Lt]), Ot = (0, Nt.useCallback)(((tt, rt) => {
        const Bt = zt.current;
        if (Bt.x = tt, Bt.y = rt, it.current) !ot.current.isTouch || ot.current.itemBeingDragged && !Jt.current ? (it.current.style.transform = qd(it.current, Bt.x, Bt.y), Ut(ot.current.isTouch && !Jt.current)) : (it.current.style.transform = zd(it.current), Ut(!0));
        else if (Kt.current) {
          const Bt = Kt.current;
          let kt = tt + 10,
            St = rt + 10;
          const Nt = Bt.offsetWidth,
            gt = Bt.offsetHeight;
          kt + Nt > window.innerWidth && (kt = tt - Nt - 10), St + gt > window.innerHeight && (St = rt - gt - 10), kt < 0 && (kt = 0), St < 0 && (St = 0), Kt.current.style.transform = `translate(${kt}px, ${St}px)`
        }
      }), []), jt = (0, Nt.useCallback)((tt => (rt, Bt, kt) => {
        if (Dt(rt && void 0 !== tt ? tt : null), rt) {
          if (void 0 === tt && !Bt) return void
          function(tt, rt) {
            const Bt = new Date;
            console.error(`${Bt.getUTCHours()}:${Bt.getUTCMinutes()}:${Bt.getUTCSeconds()}`, tt, rt, null === rt || void 0 === rt ? void 0 : rt.stack), (0, sd.logError)("warning", `${tt}\n ${rt} "\n" ${null===rt||void 0===rt?void 0:rt.stack}`);
            const kt = tt + rt + (null === rt || void 0 === rt ? void 0 : rt.stack);
            kt in Cd || ((0, sd.logError)("error", `${tt}\n ${rt} "\n" ${null===rt||void 0===rt?void 0:rt.stack}`), Cd[kt] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== tt) {
            var St;
            const rt = Lx();
            let Bt;
            if (Bt = tt === vt ? ft.current ? (0, It.n)(rt, ft.current.idx) : null : (0, It.n)(rt, tt), !Bt) return void xt(null);
            if ((null === (St = ft.current) || void 0 === St ? void 0 : St.idx) === tt) {
              if (0 === (0, It.c)(Bt) - ft.current.amount) return void xt(null)
            }
            xt(Dx(Bt))
          } else xt({
            name: Bt.name,
            desc: Bt.desc,
            fontStyle: "normal"
          })
        } else xt(null);
        kt && setTimeout((() => {
          Ot(kt.pageX, kt.pageY)
        }), 0)
      }), [Ot]), Pt = od(jt), ct = (0, Nt.useCallback)(((tt, rt) => {
        const Bt = Mt.gameBridge.send("moveInventoryItem", {
          from: Wt.current.idx,
          to: tt,
          amount: rt
        });
        return Bt ? (Wt.current.amount -= rt, Wt.current.amount <= 0 && wt()) : console.error("moveInventoryItem failed"), Bt
      }), [wt]), bt = (0, Nt.useCallback)(((tt, rt) => {
        const Bt = ft.current,
          kt = null === Bt || void 0 === Bt ? void 0 : Bt.idx;
        Bt && (Bt.idx = function(tt, rt, Bt) {
          return tt === rt ? Bt : tt === Bt ? rt : tt
        }(kt, tt, rt));
        const St = Mt.gameBridge.send("swapInventorySlots", {
          a: tt,
          b: rt
        });
        return St ? ht(tt, rt) : Bt && (Bt.idx = kt), St
      }), [ht]), mt = (0, Nt.useCallback)(((tt, rt, Bt, kt) => {
        const St = Mt.gameBridge.send("quickMoveInventoryItem", {
          slot: Bt,
          start: tt,
          end: rt,
          amount: kt
        });
        null !== St && ht(Bt, St)
      }), [ht]), yt = (0, Nt.useCallback)(((tt, rt) => {
        var Nt;
        ((tt, rt, Bt) => {
          const kt = tt - (Bt - Pd.c.length);
          return !(!rt || kt < 0 || kt >= Pd.c.length) && (0, lt.nb)(rt) !== Pd.c[kt]
        })(rt, null === (Nt = Wt.current) || void 0 === Nt ? void 0 : Nt.name, Lx().player.length) || (Td({
          e: tt,
          idx: rt,
          readInventory: Lx,
          itemInfo: Mt.gameBridge.latest("itemInfo"),
          draggedInfoRef: Wt,
          specialItemRef: ft,
          moveAmtIntoSlot: ct,
          swapSlots: bt,
          moveIntoSlots: mt,
          removeItem: Yx,
          removeDraggedInfoRef: wt,
          close: Bt,
          canCraft: kt,
          variation: St
        }), Qt())
      }), [kt, Bt, ct, mt, wt, bt, St, Qt]), Ft = {
        show: rt,
        draggedInfoRef: Wt,
        specialItemRef: ft,
        click: yt,
        itemsMoveable: gt,
        moveAmtIntoSlot: ct
      }, {
        slotPress: pt,
        spreadPending: st,
        consumeSpreadRelease: Ct,
        touchPressConsumed: Vt
      } = gx({
        ...Ft,
        rerender: Qt
      }), Tt = (0, Nt.useRef)(0), ut = (0, Nt.useRef)(null), Jt = (0, Nt.useRef)(null), At = (0, Nt.useRef)(null), qt = (0, Nt.useRef)(new Set), zt = (0, Nt.useRef)({
        x: 0,
        y: 0
      }), ot = (0, Nt.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), et = (0, Nt.useCallback)((() => (At.current = null, ot.current.itemBeingDragged = !1, clearTimeout(ut.current), !!Jt.current && (Jt.current = null, Qt(), !0))), [Qt]);
      (0, Nt.useEffect)((() => {
        et(), qt.current.clear()
      }), [rt]);
      const Gt = tt => void 0 !== tt && (qt.current.has(tt) || null !== At.current && tt !== At.current),
        Rt = tt => {
          ot.current.isTouch = (0, It.w)(tt)
        },
        Et = od((0, Nt.useCallback)((tt => rt => {
          const kt = (0, It.w)(rt);
          if (kt || Ot(rt.pageX, rt.pageY), gt)
            if (Gt(rt.pointerId)) void 0 !== rt.pointerId && qt.current.add(rt.pointerId);
            else {
              if (Rt(rt), kt) {
                Tt.current = rt.timeStamp, ot.current.itemBeingDragged = !0, At.current = rt.pointerId;
                const Bt = (0, It.n)(Lx(), tt);
                if (Bt && Bt.amount && Bt.amount > 0) {
                  const Bt = rt.pageX,
                    kt = rt.pageY,
                    St = zt.current.x,
                    Nt = zt.current.y;
                  clearTimeout(ut.current), ut.current = setTimeout((() => {
                    if (Wt.current && Wt.current.idx === tt && (Math.abs(Bt - zt.current.x) < 20 && Math.abs(kt - zt.current.y) < 20 || St === zt.current.x && Nt === zt.current.y) && ot.current.itemBeingDragged && !st() && !Vt(rt.pointerId)) {
                      const tt = Lx(),
                        Bt = tt.creative && !tt.chest && Wt.current.idx >= ZD.h.numInvenSlots && null !== (0, It.n)(tt, Wt.current.idx).amount ? ZD.h.maxItemStackSize : Wt.current.amount;
                      Jt.current = {
                        initTouchX: rt.pageX,
                        initTouchY: rt.pageY,
                        maxAmount: Bt
                      }, Wt.current.amount = Math.ceil(Wt.current.amount / 2), it.current.style.transform = zd(it.current), Ut(!0), Qt()
                    }
                  }), 500)
                }
              }
              pt(rt, tt)
            }
          else - 1 === tt && (0, It.u)(rt) && Bt()
        }), [Ot, yt, pt, st, Vt, gt, Bt, Qt])),
        tr = od((0, Nt.useCallback)((tt => tt => {
          if (Gt(tt.pointerId)) return;
          const rt = (0, It.w)(tt);
          if (Rt(tt), et()) return;
          const Bt = rt && Ct(tt.pointerId);
          if (rt && !Bt && gt && Wt.current && tt.timeStamp - Tt.current > 150) {
            const rt = function(tt, rt, Bt) {
              var kt;
              const St = tt.elementFromPoint(rt, Bt);
              return null !== St && St.classList.contains(kd) ? null !== (kt = tt.elementsFromPoint(rt, Bt).find((tt => !tt.classList.contains(kd)))) && void 0 !== kt ? kt : null : St
            }(document, tt.clientX, tt.clientY);
            if (null !== rt) {
              const Bt = rt.getAttribute("data-inven-idx");
              null !== Bt ? yt(tt, parseInt(Bt)) : rt.classList.contains("InventoryBackgroundScreen") && yt(tt, -1)
            }
          }
          Ot(tt.pageX, tt.pageY)
        }), [Ot, yt, et, Ct, gt]));
      (0, Nt.useEffect)((() => {
        let tt;
        const Bt = ["pointerup", "pointercancel"],
          kt = tt => {
            qt.current.has(tt.pointerId) ? setTimeout((() => {
              qt.current.delete(tt.pointerId)
            }), 0) : tt.pointerId === At.current && setTimeout((() => {
              At.current === tt.pointerId && et()
            }), 0)
          };
        if (rt) {
          for (const tt of Bt) document.addEventListener(tt, kt, !0);
          if (!ot.current.isTouch) {
            const tt = zt.current;
            Ot(tt.x, tt.y)
          }
          tt = tt => {
            tt.preventDefault(), Gt(tt.pointerId) || (Rt(tt), Ot(tt.pageX, tt.pageY), Jt.current && tt.pointerId === At.current && (tt => {
              if (!Wt.current) return Jt.current = null, void Qt();
              const {
                initTouchX: rt,
                maxAmount: Bt
              } = Jt.current, kt = (tt.pageX - rt) * Jt.current.maxAmount / 160, St = Math.ceil(Bt / 2) + Math.ceil(kt);
              Wt.current.amount = Math.min(Bt, Math.max(1, St)), Qt()
            })(tt))
          }, document.addEventListener("pointermove", tt, !0)
        }
        return () => {
          document.removeEventListener("pointermove", tt, !0);
          for (const tt of Bt) document.removeEventListener(tt, kt, !0)
        }
      }));
      const rr = (0, Nt.useCallback)((() => {
          const tt = Wt.current;
          if (tt) {
            const rt = Bx(tt, (0, It.n)(Lx(), tt.idx), ft.current);
            null === rt ? wt() : tt.amount = rt
          }
        }), [wt]),
        Br = (0, Nt.useCallback)((() => {
          const tt = Wt.current;
          if (tt) {
            const rt = (0, It.n)(Lx(), tt.idx);
            ld(tt, rt) && (tt.attributes = rt.attributes)
          }
        }), []);
      return {
        draggedDomRef: it,
        draggedInfoRef: Wt,
        specialItemRef: ft,
        hoverInfoDomRef: Kt,
        longHoldSplitInfoRef: Jt,
        currHoveredIdx: Yt,
        currHoveredDisplayInfo: dt,
        displayDraggedItemName: nt,
        forceRerenderIfVisible: Qt,
        removeDraggedInfoRef: wt,
        checkDraggedItemConsistencyWithInven: rr,
        refreshDraggedAttributes: Br,
        swapSlots: bt,
        getPointerDownForIdx: Et,
        getPointerUpForIdx: tr,
        getSetHovering: Pt,
        setCurrHoveredDisplayInfo: xt,
        moveFollowerTo: Ot
      }
    }
    class xx {
      constructor(tt) {
        this.snapshot = [], this.newSlots = new Set, this.update(tt, !1)
      }
      update(tt, rt) {
        const Bt = tt.map((tt => {
          var rt;
          return tt ? {
            name: tt.name,
            amount: null !== (rt = tt.amount) && void 0 !== rt ? rt : 1
          } : null
        }));
        Bt.forEach(((tt, Bt) => {
          const kt = this.snapshot[Bt],
            St = (null === tt || void 0 === tt ? void 0 : tt.name) !== (null === kt || void 0 === kt ? void 0 : kt.name);
          (!tt || St || tt.amount < kt.amount) && this.newSlots.delete(Bt), rt && tt && (St || tt.amount > kt.amount) && this.newSlots.add(Bt)
        })), this.snapshot = Bt
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(tt) {
        return this.newSlots.has(tt)
      }
    }
    const nx = (tt, rt, Bt) => ({
        button: rt,
        shiftKey: Bt,
        pageX: tt.clientX,
        pageY: tt.clientY,
        clientX: tt.clientX,
        clientY: tt.clientY,
        pointerType: "mouse"
      }),
      Ux = tt => {
        const rt = (0, Nt.useRef)(tt);
        rt.current = tt, (0, Nt.useEffect)((() => {
          if (!tt.show) return;
          const Bt = (tt, Bt, kt, St) => {
              const {
                getPointerDownForIdx: Nt,
                getPointerUpForIdx: gt
              } = rt.current;
              Nt(tt)(nx(Bt, kt, St)), gt(tt)(nx(Bt, kt, St))
            },
            kt = {
              primary: (tt, rt) => {
                Bt(tt, rt, 0, !1)
              },
              secondary: (tt, rt) => {
                Bt(tt, rt, 2, !1)
              },
              quickMove: (tt, rt) => {
                Bt(tt, rt, 0, !0)
              },
              dropHeld: (tt, Bt) => {
                rt.current.getPointerDownForIdx(-1)(nx(Bt, tt ? 0 : 2, !1))
              },
              dropSlot: (tt, Bt) => {
                rt.current.dropFromIdx(tt, Bt)
              },
              swapWithHotbar: (tt, Bt) => {
                rt.current.swapWithHotbar(tt, Bt)
              },
              cancel: () => {
                rt.current.removeDraggedInfoRef()
              },
              isHolding: () => !!rt.current.draggedInfoRef.current,
              hasItemAt: tt => {
                const {
                  draggedInfoRef: Bt,
                  specialItemRef: kt
                } = rt.current;
                if (tt === vt) return !!kt.current;
                const St = (0, It.n)(Mt.gameBridge.latest("inventory"), tt);
                return !!St && ((tt, rt, Bt) => Et(rt, Bt.map((rt => Rt(rt, tt)))))(tt, (0, It.c)(St), [Bt.current, kt.current]).shown
              },
              hover: (tt, Bt) => {
                const {
                  moveFollowerTo: kt,
                  getSetHovering: St
                } = rt.current;
                kt(Bt.clientX, Bt.clientY), St(null !== tt && void 0 !== tt ? tt : void 0)(null !== tt, void 0, {
                  pageX: Bt.clientX,
                  pageY: Bt.clientY
                })
              },
              moveTo: tt => {
                rt.current.moveFollowerTo(tt.clientX, tt.clientY)
              },
              close: () => {
                rt.current.close()
              }
            };
          return (0, DD.q)(kt)
        }), [tt.show])
      };

    function Mx(tt, rt) {
      return !!tt.chest && !!(0, It.n)(tt, rt) && Id(tt, rt)
    }

    function ix(tt, rt, Bt) {
      const kt = tt.chest,
        St = (0, It.n)(tt, rt);
      if (!kt || !St || !Mx(tt, rt)) return null;
      if (Bt) {
        const [Bt, kt] = (0, It.A)(tt, rt);
        return {
          kind: "push",
          slot: rt,
          start: Bt,
          end: kt,
          amount: null === St.amount ? null : 1
        }
      }
      if (null === St.amount || St.amount >= ZD.h.maxItemStackSize || (0, Zd.b)(kt.type)) return null;
      const Nt = tt.player.length,
        gt = rt < Nt ? (Lt = Nt, (Xd(Yt = kt.numSlots) ? Qd(Yt) : Array.from({
          length: Yt
        }, ((tt, rt) => rt))).reverse().map((tt => Lt + tt))) : function(tt) {
          const rt = tt - Pd.c.length,
            Bt = [];
          for (let kt = 9; kt >= 0; kt--) Bt.push(kt);
          for (let kt = 10; kt < rt; kt++) Bt.push(kt);
          return Bt
        }(Nt);
      var Lt, Yt;
      const Dt = gt.find((rt => {
        const Bt = (0, It.n)(tt, rt);
        return null !== Bt && null !== Bt.amount && Bt.amount > 0 && Vd(Bt, St)
      }));
      return void 0 === Dt ? null : {
        kind: "pull",
        from: Dt,
        to: rt
      }
    }
    class Wx {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(tt, rt, Bt, kt) {
        if (0 === tt) return 0;
        const St = tt > 0 ? 1 : -1;
        let Nt = null;
        const gt = Math.abs(tt) >= 1;
        return 1 === rt && gt ? (this.notchLines = Math.min(this.notchLines, Math.abs(tt)), Nt = Math.abs(tt) / this.notchLines) : 0 !== rt && 1 !== rt && gt ? Nt = Math.abs(tt) : 0 === rt && Bt && Bt % 120 === 0 && Bt !== -3 * tt && (Nt = Math.abs(Bt) / 120), null !== Nt ? St * Math.min(10, Math.max(1, Math.round(Nt))) : kt - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = kt, St)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function fx(tt) {
      return "push" === tt.kind ? null !== Mt.gameBridge.send("quickMoveInventoryItem", {
        slot: tt.slot,
        start: tt.start,
        end: tt.end,
        amount: tt.amount
      }) : Mt.gameBridge.send("moveInventoryItem", {
        from: tt.from,
        to: tt.to,
        amount: 1
      })
    }

    function Kx(tt) {
      let {
        show: rt,
        itemsMoveable: Bt,
        draggedInfoRef: kt,
        specialItemRef: St
      } = tt;
      const gt = (0, Nt.useRef)(null);
      (0, Nt.useEffect)((() => {
        if (!rt || !Bt) return;
        gt.current ??= new Wx;
        const tt = gt.current,
          Nt = rt => {
            if (rt.shiftKey || rt.ctrlKey || rt.altKey || rt.metaKey || (0, CD.k)(rt)) return;
            const Bt = function(tt) {
              const rt = tt instanceof Element ? tt.closest("[data-inven-idx]") : null;
              return rt ? Number(rt.getAttribute("data-inven-idx")) : null
            }(rt.target);
            if (null === Bt || !Mx(Mt.gameBridge.latest("inventory"), Bt) || kt.current || St.current) return void tt.reset();
            const Nt = rt.deltaMode;
            if (0 === rt.deltaY) return;
            rt.preventDefault();
            const gt = rt.wheelDeltaY,
              Lt = tt.take(rt.deltaY, Nt, gt, rt.timeStamp);
            for (let tt = 0; tt < Math.abs(Lt); tt++) {
              const tt = ix(Mt.gameBridge.latest("inventory"), Bt, Lt > 0);
              if (!tt || !fx(tt)) break
            }
          };
        return window.addEventListener("wheel", Nt, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Nt, {
            capture: !0
          })
        }
      }), [rt, Bt, kt, St])
    }
    var Zx = Bt(39419),
      Xx = Bt(4772),
      Qx = Bt(39432),
      wx = Bt(41648),
      hx = Bt(6592),
      Ox = Bt(39402);
    new URLSearchParams(window.location.search);
    const jx = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Px = Bt(42566);
    var cx = Bt(1595),
      bx = Bt(41806);
    let mx = 0;

    function yx(tt, rt) {
      (0, Nt.useEffect)((() => tt ? function(tt) {
        const rt = performance.now(),
          Bt = (0, wx.f)();
        let kt = !1;
        const St = () => {
            var St;
            if (kt) return;
            kt = !0, document.removeEventListener("visibilitychange", Nt);
            const gt = Bt(),
              Lt = performance.now() - rt;
            if (Lt < 1e3 || mx >= 10) return;
            mx++;
            const Yt = Lt / 1e3;
            (0, cx.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Yt) / 10,
              draws: gt.draws,
              draws_per_s: Math.round(gt.draws / Yt * 10) / 10,
              draw_ms: 0 === gt.draws ? 0 : Math.round(gt.costMs / gt.draws * 100) / 100,
              draw_max_ms: Math.round(100 * gt.maxMs) / 100,
              main_ms_per_s: Math.round(gt.costMs / Yt * 10) / 10
            }, {
              mode: tt,
              backend: null !== (St = (0, bx.M)()) && void 0 !== St ? St : "none",
              cost: "pass"
            })
          },
          Nt = () => {
            "hidden" === document.visibilityState && St()
          };
        return document.addEventListener("visibilitychange", Nt), St
      }(rt) : void 0), [tt, rt])
    }
    var Fx = Bt(4673);
    const px = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${ir.c}`,
      ax = ".EffectInfosWrapper, .ChatIcons",
      sx = {
        height: 0,
        top: 0
      };

    function Cx(tt) {
      let {
        show: rt
      } = tt;
      const Bt = (0, Nt.useRef)(null),
        {
          isTouchScreen: kt
        } = (0, Zt.j)(["isTouchScreen"]),
        {
          height: St,
          top: gt
        } = function(tt, rt, Bt) {
          const [kt, St] = (0, Nt.useState)(sx), gt = (0, Nt.useCallback)((tt => {
            (0, bB.flushSync)((() => {
              St((rt => rt.height === tt.height && rt.top === tt.top ? rt : tt))
            }))
          }), []);
          return (0, Nt.useLayoutEffect)((() => {
            var kt;
            const St = null === (kt = tt.current) || void 0 === kt ? void 0 : kt.parentElement,
              Nt = null === St || void 0 === St ? void 0 : St.querySelector(".InvenBody"),
              Lt = null === St || void 0 === St ? void 0 : St.closest(".EntireInventoryWrapper");
            if (!St || !(Nt instanceof HTMLElement) || !(Lt instanceof HTMLElement)) return;
            const Yt = () => {
                if ("column" === getComputedStyle(Nt).flexDirection) return void gt(sx);
                const tt = St.getBoundingClientRect().left,
                  rt = Nt.getBoundingClientRect(),
                  kt = Lt.getBoundingClientRect().left + (parseFloat(getComputedStyle(Lt).paddingLeft) || 0),
                  Yt = Bt ? function() {
                    const tt = document.querySelector(".InGameHeaderAndChat");
                    if (!(tt instanceof HTMLElement) || null === tt.querySelector(".Chat")) return null;
                    const rt = tt.getBoundingClientRect();
                    if (0 === rt.width) return null;
                    const Bt = parseFloat(getComputedStyle(tt).maxHeight),
                      kt = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      St = Number.isFinite(Bt) ? Bt : Math.min(22 * kt, .4 * window.innerHeight);
                    return {
                      floor: rt.top + St,
                      right: rt.right
                    }
                  }() : null,
                  Dt = St.getBoundingClientRect().top,
                  dt = Bt => {
                    const kt = tt - Ox.f - Bt * hx.e,
                      St = null !== Yt && Yt.right > kt ? Yt.floor : -1 / 0,
                      Nt = Math.ceil(Math.max(rt.top + (rt.height - Bt * (1 - Ox.e)) / 2, St) - Dt);
                    return {
                      top: Nt,
                      height: Math.min(Bt, Math.floor((rt.bottom - Dt - Nt) / (1 - Ox.e)))
                    }
                  },
                  xt = (0, Ox.s)(tt - kt, rt.height);
                if (0 === xt) return void gt(sx);
                const nt = rt.top + (rt.height - xt * (1 - Ox.e)) / 2,
                  Ut = null !== Yt && Yt.floor > nt ? rt.bottom : nt + xt * (1 - Ox.e);
                let Mt = kt;
                for (const Bt of document.querySelectorAll(px)) {
                  const rt = Bt.getBoundingClientRect();
                  rt.width > 0 && rt.height > 0 && rt.left < tt && rt.top < Ut && rt.bottom > nt && "visible" === getComputedStyle(Bt).visibility && (Mt = Math.max(Mt, rt.right))
                }
                const it = (0, Ox.s)(tt - Mt, rt.height);
                let Wt = dt(it);
                if (null !== Yt) {
                  const rt = dt(Math.min(it, Math.floor((tt - Ox.f - Yt.right) / hx.e)));
                  Wt = rt.height >= Wt.height ? rt : Wt
                }
                gt(Wt.height < Ox.i ? sx : Wt)
              },
              Dt = new ResizeObserver(Yt);
            Dt.observe(St), Dt.observe(Nt), Dt.observe(Lt);
            for (const tt of document.querySelectorAll(ax)) Dt.observe(tt);
            const dt = document.querySelector(".TopLeftElements");
            rt && Bt && null !== dt && Dt.observe(dt);
            const xt = new MutationObserver(Yt),
              nt = document.querySelector(".InGameUi");
            return null !== nt && xt.observe(nt, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              Dt.disconnect(), xt.disconnect()
            }
          }), [tt, rt, Bt, gt]), kt
        }(Bt, rt, !kt),
        Yt = St > 0,
        Dt = rt && Yt,
        [dt, nt] = (0, Nt.useState)((() => (0, Ox.m)(Vx(Mt.gameBridge.latest("inventory").player)))),
        {
          rig: Ut,
          warmed: it,
          wornNow: ft
        } = function(tt, rt, Bt, kt) {
          var St;
          const gt = (0, Nt.useRef)(null),
            [Lt, Yt] = (0, Nt.useState)(!1),
            [Dt, dt] = (0, Nt.useState)(!1),
            xt = (0, Wt.k)(),
            {
              userContext: nt
            } = (0, zS.e)(),
            Ut = (0, Ht.e)("players", (tt => {
              var rt, Bt;
              const kt = null === tt.localId ? null : null !== (rt = null === (Bt = tt.byId[tt.localId]) || void 0 === Bt ? void 0 : Bt.cosmetics) && void 0 !== rt ? rt : null;
              return null === kt ? null : JSON.stringify(kt)
            })),
            it = (0, Nt.useMemo)((() => ({
              ...null === Ut ? nt.getPlayerCosmetics() : JSON.parse(Ut),
              ...jx.wear
            })), [Ut, nt]),
            ft = (0, Nt.useRef)(it),
            Kt = (0, Nt.useRef)(new Map),
            Zt = (0, Nt.useCallback)((() => {
              const tt = gt.current;
              if (null !== tt)
                for (const Bt of kD.s) {
                  var rt;
                  const kt = null !== (rt = ft.current[Bt]) && void 0 !== rt ? rt : (0, Xx.d)(Bt);
                  Kt.current.get(Bt) !== kt && (Kt.current.set(Bt, kt), tt.setCosmetic(Bt, kt))
                }
            }), []);
          (0, Nt.useEffect)((() => {
            if (!Dt && Bt) {
              if (!rt) return xt.whenShown((() => function(tt) {
                let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.b,
                  kt = 0,
                  St = 0;
                const Nt = () => {
                  const gt = Bt();
                  null !== gt ? (St ||= performance.now() + 9e4, kt = gt ? kt + 1 : 0, kt >= 4 || performance.now() >= St ? tt() : rt = setTimeout(Nt, 500)) : 0 === St && tt()
                };
                return rt = setTimeout(Nt, 6e3), () => {
                  clearTimeout(rt)
                }
              }((() => {
                dt(!0)
              }))));
              dt(!0)
            }
          }), [Dt, Bt, rt, xt]), (0, Nt.useEffect)((() => {
            const rt = tt.current;
            if (!Dt || null === rt) return;
            const Bt = Qx.h.openCharacter(rt, "player");
            gt.current = Bt, Bt.setStill(!0), Kt.current.clear(), Zt(), Bt.setArmour(Vx(Mt.gameBridge.latest("inventory").player));
            const kt = (0, wx.s)();
            let St = !1;
            const Nt = Bt.ready.then((() => {
              if (!St) return Promise.all(kD.s.map((tt => Bt.untilDrawn(tt))))
            }));
            let Lt;
            const dt = new Promise((tt => {
              Lt = setTimeout(tt, 1e4)
            }));
            return Promise.race([Nt, dt]).catch((tt => {
              console.warn("[inventory-character] the character couldn't draw", tt)
            })).finally((() => {
              kt(), St || Yt(!0)
            })), () => {
              St = !0, clearTimeout(Lt), kt(), gt.current = null, Bt.close()
            }
          }), [Dt, tt, Zt]), (0, Nt.useEffect)((() => {
            ft.current = it;
            const tt = gt.current;
            if (null === tt) return;
            if (Zt(), !rt) return void tt.setParked(Lt);
            let Bt = requestAnimationFrame((() => {
              Bt = requestAnimationFrame((() => {
                tt.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Bt)
            }
          }), [rt, Lt, it, Zt]);
          const Xt = null !== (St = jx.fps) && void 0 !== St ? St : Ox.c,
            Qt = "still" === Xt ? null : Xt,
            wt = (0, Ox.v)(kt, (0, Ox.y)(it), null === Qt),
            ht = "still" !== wt;
          return (0, Nt.useEffect)((() => {
            const tt = gt.current;
            if (!Dt || null === tt || !ht || null === Qt) return;
            tt.setStill(!1);
            const Bt = rt && Qt > 0 ? (0, wx.s)(Qt, {
              costAware: jx.costAware
            }) : void 0;
            return () => {
              null === Bt || void 0 === Bt || Bt(), tt.setStill(!0)
            }
          }), [Dt, rt, ht, Qt]), yx(Dt && rt, wt), (0, Nt.useEffect)((() => {
            const rt = tt.current;
            if (!Dt || null === rt) return;
            const Bt = new ResizeObserver((tt => {
              let [rt] = tt;
              const {
                width: Bt,
                height: kt
              } = rt.contentRect;
              var St;
              Bt > 0 && kt > 0 && (null === (St = gt.current) || void 0 === St || St.resize(Bt, kt))
            }));
            return Bt.observe(rt), () => {
              Bt.disconnect()
            }
          }), [Dt, tt]), {
            rig: gt,
            warmed: Lt,
            wornNow: it
          }
        }(Bt, Dt, Yt, dt),
        Kt = Dt && !it;
      (0, Ht.c)("inventory", (tt => {
        var rt;
        let {
          player: Bt
        } = tt;
        const kt = Vx(Bt);
        null === (rt = Ut.current) || void 0 === rt || rt.setArmour(kt), nt((0, Ox.m)(kt))
      }));
      const Xt = Math.round(St * hx.e);
      return (0, xt.jsx)("div", {
        ref: Bt,
        className: Lt()("InventoryCharacter", {
          InventoryCharacterHidden: !Dt,
          InventoryCharacterLoading: Kt
        }),
        style: {
          height: St,
          width: Xt,
          right: `calc(100% + ${Ox.f}px)`,
          top: gt
        },
        "aria-hidden": !0,
        children: Kt && (0, xt.jsx)(Fx.e, {
          outfit: ft
        })
      })
    }

    function Vx(tt) {
      var rt;
      return null !== (rt = function(tt) {
        const rt = jx.armour;
        return null === rt ? null : Uint32Array.from(Pd.c, (Bt => {
          const kt = tt(`${rt.material} ${Bt}`);
          return void 0 === kt ? 0 : kt | rt.tier << 16
        }))
      }(Ng.b)) && void 0 !== rt ? rt : (0, Ox.q)(tt, Ng.b)
    }
    const Tx = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      ux = Tx || "beside" === ZL.d.inventory_character_v1;
    const Jx = (0, Nt.memo)((function(tt) {
      var rt;
      let {
        show: Bt,
        onOpen: kt,
        onClose: St,
        variation: gt
      } = tt;
      const Yt = (0, Nt.useRef)(null),
        dt = (0, Nt.useRef)(null),
        nt = function(tt) {
          const [rt, Bt] = (0, Nt.useState)(!0), [kt, St] = (0, Nt.useState)(!1), gt = (0, Nt.useRef)(null), Lt = (0, Nt.useRef)(null), Yt = (0, Xt.n)("_shield"), Dt = (0, Nt.useRef)(null), dt = (0, Xt.n)("_health"), xt = (0, Nt.useRef)(null);

          function nt(tt) {
            const rt = Date.now() + tt;
            rt < Lt.current || (Bt(!1), clearTimeout(gt.current), Lt.current = rt, gt.current = setTimeout((() => {
              Bt(!0)
            }), tt))
          }
          return (0, Nt.useEffect)((() => {
            nt(iD);
            const tt = UD.c.subscribe("requestingPlayVideoAd", (() => {
              nt(iD)
            }));
            return () => {
              clearTimeout(gt.current), UD.c.unsubscribe(tt)
            }
          }), []), (0, Nt.useEffect)((() => {
            (Dt.current > Yt || xt.current > dt) && nt(6e4), Dt.current = Yt, xt.current = dt
          }), [Yt, dt]), (0, Nt.useEffect)((() => {
            let rt = null;
            return tt ? rt = setTimeout((() => {
              St(!0)
            }), 250) : St(!1), () => {
              clearTimeout(rt)
            }
          }), [tt]), rt && kt
        }(Bt);
      (0, Dt.g)(YD.e, null);
      const Ut = (0, YD.l)(),
        it = Ut.some((tt => tt.panel)),
        {
          userContext: ft
        } = (0, zS.e)(),
        Kt = (0, Ht.e)("inventory", (tt => {
          const rt = tt.chest;
          return null !== rt && (Xd(rt.numSlots) || Od(rt, ft.whamm))
        })),
        Qt = (0, Zx.c)(Bt),
        wt = (0, xD.b)(Bt && Qt),
        ht = (0, Zx.c)(Bt);
      (0, Nt.useEffect)((() => {
        Bt && (Tx || (0, ZL.l)("inventory_character_v1"))
      }), [Bt]);
      const [Ot, jt] = (0, Nt.useState)([]), Pt = (0, Nt.useCallback)((tt => {
        jt((rt => rt.filter((rt => rt.id !== tt))))
      }), []), ct = (0, Nt.useRef)(null), bt = (0, Nt.useRef)(0), mt = (0, Nt.useCallback)((() => {
        ct.current && (bt.current = ct.current.scrollTop), St()
      }), [St]), yt = (0, zt.h)(), Ft = (0, Xt.n)("inventoryItemsMoveable") && !yt, pt = (0, Xt.n)("canCraft"), {
        clientEscMenuOptions: st
      } = (0, Zt.j)(["clientEscMenuOptions"]), Ct = (0, Nt.useRef)(null);
      Ct.current || (Ct.current = new xx(Mt.gameBridge.latest("inventory").player));
      const Vt = Ct.current,
        {
          draggedDomRef: Tt,
          draggedInfoRef: ut,
          specialItemRef: Jt,
          hoverInfoDomRef: At,
          longHoldSplitInfoRef: qt,
          currHoveredIdx: ot,
          currHoveredDisplayInfo: et,
          displayDraggedItemName: Gt,
          forceRerenderIfVisible: Rt,
          removeDraggedInfoRef: Et,
          checkDraggedItemConsistencyWithInven: tr,
          refreshDraggedAttributes: rr,
          swapSlots: Br,
          getPointerDownForIdx: kr,
          getPointerUpForIdx: Sr,
          getSetHovering: Nr,
          setCurrHoveredDisplayInfo: gr,
          moveFollowerTo: Yr
        } = dx({
          show: Bt,
          close: mt,
          canCraft: pt,
          variation: gt,
          inventoryItemsMoveable: Ft,
          setCraftFlyAnims: jt
        });
      (0, Nt.useEffect)((() => {
        const tt = !Bt && null !== Mt.gameBridge.latest("inventory").chest;
        if (tt && Mt.gameBridge.send("closeChest", null), Bt || (Vt.clearMarks(), Nr(null)(!1)), tt) {
          nD.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Bt]), (0, Ht.c)("chestToggled", (tt => {
        if (tt ? kt() : Bt && mt(), tt) {
          nD.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const dr = (0, Wt.k)(),
        xr = (0, Nt.useRef)(!1);
      (0, Ht.c)("inventory", (tt => {
        let {
          player: rt
        } = tt;
        const kt = (0, zt.e)();
        var St, Nt, gt;
        (kt && !xr.current && Vt.clearMarks(), Vt.update(rt, !Bt && dr.shown && !kt && !xr.current), xr.current = kt, Jt.current) && (Jt.current = (Nt = Jt.current, gt = null !== (St = rt[Jt.current.idx]) && void 0 !== St ? St : null, ld(Nt, gt) ? (Nt.attributes = gt.attributes, null !== gt.amount && Nt.amount > gt.amount && (Nt.amount = gt.amount), Nt) : null));
        rr(), null !== ot && Nr(ot)(!0), Rt()
      })), (0, Nt.useEffect)((() => (Mt.gameBridge.send("setInventoryOpen", Bt), () => {
        Mt.gameBridge.send("setInventoryOpen", !1)
      })), [Bt]);
      const nr = (tt, rt) => {
        if (yt) return;
        if (tt === vt) return void(tt => {
          const rt = Jt.current;
          if (!rt || null === (0, It.n)(Mt.gameBridge.latest("inventory"), rt.idx)) return;
          const Bt = tt ? Math.max(rt.amount, 1) : 1,
            kt = rt.amount - Bt;
          if (!Mt.gameBridge.send("removeInventoryItem", {
              slot: rt.idx,
              amount: Bt,
              drop: !0
            })) return;
          const St = Jt.current;
          St && (St.amount = Math.min(St.amount, kt), St.amount <= 0 && (Jt.current = null)), Rt()
        })(rt);
        const Bt = Mt.gameBridge.latest("inventory");
        if (null !== tt && !Ft && (0, It.q)(Bt, tt)) return;
        const kt = null === tt ? null : (0, It.n)(Bt, tt);
        if (null !== kt) {
          var St, Nt, gt;
          const Bt = rt && null !== (St = kt.amount) && void 0 !== St ? St : 1;
          Mt.gameBridge.send("removeInventoryItem", {
            slot: tt,
            amount: Bt,
            drop: !0
          }), tt === (null === (Nt = ut.current) || void 0 === Nt ? void 0 : Nt.idx) && (ut.current.amount -= Bt, ut.current.amount <= 0 && Et(), Rt()), tt === (null === (gt = Jt.current) || void 0 === gt ? void 0 : gt.idx) && (Jt.current = null, Rt())
        }
      };
      (0, Ht.c)("inventoryDropRequested", (tt => {
        Bt && ot !== vt && nr(ot, tt)
      }));
      const Ur = (tt, rt) => {
        if (!Ft) return;
        let Bt = rt;
        if (rt === vt) {
          if (!Jt.current) return;
          Bt = Jt.current.idx
        }
        const kt = Br(tt, Bt);
        if (kt && ut.current && (ut.current.idx === Bt ? ut.current.idx = tt : ut.current.idx === tt && (ut.current.idx = Bt)), kt && rt === vt) {
          const tt = (0, It.n)(Mt.gameBridge.latest("inventory"), Bt);
          Jt.current = tt ? {
            idx: Bt,
            name: tt.name,
            attributes: tt.attributes,
            amount: (0, It.c)(tt)
          } : null
        }
        Rt()
      };
      (0, Ht.c)("numberKeyPressed", (tt => {
        null !== ot && Bt && Ur(tt - 1, ot)
      })), (0, Nt.useEffect)((() => {
        Bt || (Jt.current = null, Et(), gr(null))
      }), [Bt, Et, gr, Jt]), (0, Nt.useEffect)((() => {
        yt && (Jt.current = null, Et())
      }), [yt, Et, Jt]);
      const Mr = Jt.current;
      (0, Nt.useEffect)((() => {
        ot === vt && Nr(vt)(!0)
      }), [Mr, ot, Nr]);
      const ir = () => {
        tr(), rr(), Rt()
      };
      (0, Ht.c)("chestRefreshed", ir), (0, Ht.c)("inventorySynced", ir);
      const [Wr, fr] = (0, Nt.useState)(new Map), Kr = null !== (rt = Wr.get(gt)) && void 0 !== rt ? rt : null, Zr = (tt, rt) => {
        fr((Bt => {
          const kt = Bt.get(tt);
          return kt && kt.name === rt.name && kt.mx === rt.mx ? Bt : new Map(Bt).set(tt, rt)
        }))
      };
      (0, Dt.e)("craftingRecipesEdited", (() => {
        Rt()
      })), (0, Dt.e)(AD.c, (tt => {
        let {
          variation: rt,
          itemName: Bt
        } = tt;
        Zr(rt, {
          name: Bt,
          mx: 0
        })
      }));
      const [Xr, Qr] = (0, Nt.useState)(null), [wr, hr] = (0, Nt.useState)(null);
      (0, Ht.c)("enchantingTableOpened", (tt => {
        let {
          position: rt,
          blockName: Bt
        } = tt;
        Qr(rt), hr(Bt)
      }));
      const [Or, jr] = (0, Nt.useState)(""), [Pr, cr] = (0, Nt.useState)(null);
      (0, Nt.useEffect)((() => {
        Bt && ct.current && (ct.current.scrollTop = bt.current)
      }), [Bt]);
      return Kx({
        show: Bt,
        itemsMoveable: Ft,
        draggedInfoRef: ut,
        specialItemRef: Jt
      }), Ux({
        show: Bt,
        close: mt,
        draggedInfoRef: ut,
        specialItemRef: Jt,
        getPointerDownForIdx: kr,
        getPointerUpForIdx: Sr,
        getSetHovering: Nr,
        moveFollowerTo: Yr,
        removeDraggedInfoRef: Et,
        dropFromIdx: nr,
        swapWithHotbar: Ur
      }), (0, Nt.useEffect)((() => {
        Cr({
          draggedInfo: ut.current,
          specialItemInfo: Jt.current,
          setHovered: Nr,
          pointerDown: kr,
          pointerUp: Sr,
          variation: pt ? gt : void 0,
          craftFlyAnims: Ot
        })
      })), (0, Nt.useEffect)((() => Vr), []), (0, xt.jsxs)(bS.d, {
        show: Bt,
        style: {
          touchAction: Bt ? "none" : void 0
        },
        children: [ut.current && (0, xt.jsx)(WD, {
          draggedInfo: ut.current,
          toAddRef: Tt
        }), ut.current && Gt && (0, xt.jsx)(fD, {
          className: "DraggedInvenItemName",
          displayInfo: Dx(ut.current),
          domRef: null
        }), !ut.current && et && (0, xt.jsx)(fD, {
          displayInfo: et,
          domRef: At
        }), qt.current && ut.current && (0, xt.jsx)(KD, {
          info: qt.current,
          draggedInfo: ut.current
        }), Ot.map((tt => (0, xt.jsx)(Dr, {
          anim: tt,
          onComplete: Pt
        }, tt.id))), (0, xt.jsx)(wS.d, {
          show: Bt,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: mt,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: kr(-1),
          pointerUp: Sr(-1),
          doGameplayStartStopOnShow: !0
        }), Qt && (0, xt.jsxs)("div", {
          ref: wt,
          className: "EntireInventoryWrapper",
          children: [(0, xt.jsx)("div", {
            ref: Yt,
            className: "InventoryAdOuter",
            children: (0, RS.o)() && (0, xt.jsx)(jS.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Yt
              },
              verticalAlign: "start",
              showing: Bt && nt,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, xt.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, xt.jsxs)("div", {
              className: Lt()("Inventory", {
                WithGameButtons: Ut.length > 0,
                WithPanelButtons: it,
                WideChestOpen: Kt
              }),
              children: [(0, xt.jsx)("div", {
                className: "InventoryFiller"
              }), (0, xt.jsx)(dD, {
                show: Bt,
                buttons: Ut
              }), (0, xt.jsxs)("div", {
                className: "InvenBody",
                children: [(0, xt.jsx)(jd, {
                  variation: gt,
                  canCraft: pt,
                  show: Bt,
                  creativeMounted: ht,
                  specialItemRef: Jt,
                  draggedInfo: ut.current,
                  getSetHovering: Nr,
                  getPointerDownForIdx: kr,
                  getPointerUpForIdx: Sr,
                  enchantingTablePosition: Xr,
                  enchantingTableBlockName: wr,
                  selectedCraftable: Kr,
                  dispatchSelectedCraftable: tt => {
                    Zr(gt, tt)
                  },
                  creativeScrollDiv: ct,
                  creativeSearchVal: Or,
                  setCreativeSearchVal: jr,
                  creativeCategory: Pr,
                  setCreativeCategory: cr,
                  onCraft: function(tt, rt) {
                    let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (tr(), (tt || Bt.length > 0) && jt((rt => {
                        const kt = [...rt],
                          St = rt.filter((tt => "ingredient" === tt.kind)).length;
                        for (const tt of Bt.slice(0, Math.max(0, 24 - St))) kt.push({
                          id: Lr(),
                          ...tt,
                          to: tt.to
                        });
                        return tt && kt.push({
                          id: Lr(),
                          ...tt,
                          to: (0, It.f)(tt.mY)
                        }), kt
                      })), null !== rt && Ft) {
                      var kt;
                      const tt = Mt.gameBridge.latest("inventory");
                      (0, lt.nb)(null === (kt = (0, It.n)(tt, rt)) || void 0 === kt ? void 0 : kt.name) ? kr(rt)({
                        button: 0,
                        shiftKey: !0
                      }): Br(rt, tt.selectedSlot)
                    }
                  }
                }), (0, xt.jsx)(pd, {
                  draggedInfo: ut.current,
                  specialItemInfo: Jt.current,
                  craftFlyAnims: Ot,
                  getSetHovering: Nr,
                  getPointerDownForIdx: kr,
                  getPointerUpForIdx: Sr,
                  variation: gt,
                  canCraft: pt,
                  isNewSlot: tt => st.showNewItemIndicator && Vt.isNew(tt)
                })]
              }), ux && (0, xt.jsx)(Cx, {
                show: Bt && !yt
              })]
            }), (0, xt.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, xt.jsx)("div", {
                ref: dt,
                className: "InventoryAd",
                children: (0, xt.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var Ax = Bt(1879);
    const qx = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        onOpen: Bt,
        onClose: kt
      } = tt;
      const St = (0, Nt.useRef)(0),
        gt = () => (0, Ax.j)() && !(0, Ax.q)() && St.current <= 2;
      rt = gt() && rt;
      const Lt = () => {
        St.current++, kt()
      };
      (0, Dt.e)("ctrlCrouchWithoutFullscreen", (() => {
        gt() && Bt()
      })), (0, Dt.e)("displaymodeFullscreenChange", (tt => {
        rt && tt && Lt()
      }));
      const Yt = "crazygames" === sS.siteUsed;
      return (0, xt.jsx)(wS.d, {
        close: Lt,
        escDoesExit: !0,
        show: rt,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, xt.jsxs)(OS.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, xt.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Yt && (0, xt.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, xt.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, xt.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Yt && (0, xt.jsx)(PS.l, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, Ax.z)(), Lt()
              },
              children: (0, xt.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, xt.jsx)(PS.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Lt()
              },
              children: (0, xt.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var zx = Bt(5768),
      lx = Bt(5791),
      ox = Bt(5588),
      ex = Bt(5731),
      Hx = Bt(6693),
      vx = Bt(6695);

    function Ix(tt, rt) {
      return (0, ex.k)(!0, tt, rt) ? () => {
        !async function(tt) {
          await ox.e.refresh();
          const {
            data: rt,
            failed: Bt
          } = ox.e.getState();
          if (null === rt || Bt) return;
          const kt = ox.e.getExclusion(tt);
          if ("blocked" === kt) return;
          const St = null === kt;
          pk.NotificationProvider.showCustomPopup({
            body: rt => {
              const Bt = Bt => ({
                text: Hx.h[Bt].text,
                onClick: () => {
                  rt(), (0, vx.f)(Bt, tt, null)
                }
              });
              return (0, xt.jsx)(ML.k, {
                title: St ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: tt
                  }
                },
                secondary: St ? Bt("ignore") : void 0,
                confirm: Bt("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: rt
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(tt)
      } : null
    }
    Bt(5778);
    const Gx = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        onOpen: Bt,
        onClose: kt
      } = tt;
      const [St, gt] = (0, Nt.useState)(""), [Lt, Yt] = (0, Nt.useState)(""), [dt, nt] = (0, Nt.useState)(null), [Ut, it] = (0, Nt.useState)(null), Wt = (0, Ht.h)("hiddenPlayerNames"), ft = {
        kind: "worldCodeLine",
        onSubmit: (tt, rt) => {
          kt(), Mt.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Ut,
            policy: tt,
            details: rt
          })
        }
      }, Kt = {
        kind: "player",
        shownPlayerName: (0, DY.e)(St, Wt),
        onSubmit: (tt, rt) => {
          kt(), (0, lx.b)({
            playerId: Lt,
            playerName: St,
            chatMsgId: Ut,
            policyId: tt,
            details: rt,
            onAccepted: Ix(St, Wt)
          })
        }
      };
      return (0, Dt.e)("OpenReportMenu", (tt => {
        let {
          playerEId: rt,
          playerName: kt,
          Lx: St,
          serverChatMsgId: Nt
        } = tt;
        Yt(rt), gt(kt), nt(St), it(Nt), Bt()
      })), (0, xt.jsx)(wS.d, {
        show: rt,
        close: kt,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, xt.jsx)(OS.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: rt && (0, xt.jsx)(zx.e, {
            reported: null === Lt ? ft : Kt,
            chatMessage: dt,
            inGame: !0,
            onCancel: kt
          })
        })
      })
    }));
    var Rx = Bt(5808),
      Ex = Bt(42067),
      tn = Bt(5773);
    const rn = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Bn = (0, Nt.memo)((function(tt) {
        var rt, Bt;
        let {
          show: kt,
          onOpen: St,
          onClose: gt
        } = tt;
        const {
          t: Lt
        } = (0, wt.B)(), [Yt, dt] = (0, Nt.useState)(null), [nt, Ut] = (0, Nt.useState)(0), [it, Wt] = (0, Nt.useState)(null);
        (0, Dt.e)("OpenDiscordReportBox", (tt => {
          let {
            playerId: rt,
            policyId: Bt
          } = tt;
          Mt.gameBridge.send("requestDiscordReportKey", rt), Wt((0, Rx.b)(Bt)), dt(null), Ut(0), St()
        })), (0, Dt.e)("setDiscordReportKey", dt);
        const ft = kt && null === Yt;
        (0, Nt.useEffect)((() => {
          if (!ft) return;
          const tt = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), dt({
              FN: null,
              pN: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(tt)
          }
        }), [ft]);
        const Kt = null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.FN) && void 0 !== rt ? rt : null,
          Zt = null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.pN) && void 0 !== Bt ? Bt : null;
        return (0, xt.jsx)(wS.d, {
          show: kt,
          close: gt,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, xt.jsx)(OS.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, xt.jsxs)(ML.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === Zt ? "report:discordReportDescription" : void 0,
              confirm: null === Zt ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Ex.c, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === Zt ? "general:cancel" : "general:ok",
                onClick: gt
              },
              padStartsOn: "cancel",
              children: [null !== Zt && (0, xt.jsx)(tn.d, {
                children: Lt(rn[Zt])
              }), null === Zt && (0, xt.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, xt.jsx)(OS.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Kt && void 0 !== Kt ? Kt : Lt("report:loadingReportKey")
                }), (0, xt.jsx)(PS.g, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Kt).catch((tt => {
                      console.error("Failed to copy report key:", tt)
                    })), Ut(Date.now())
                  },
                  disabled: Date.now() - nt < 1e3 || !Kt,
                  children: Date.now() - nt < 1e3 ? Lt("general:copied") : Lt("general:copy")
                })]
              }), null === Zt && null !== it && (0, xt.jsx)(tn.d, {
                children: Lt(it.translationKey, it.params)
              })]
            })
          })
        })
      })),
      kn = {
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
      Sn = (0, Nt.memo)((function(tt) {
        let {
          show: rt,
          onOpen: Bt,
          onClose: kt
        } = tt;
        const [St, gt] = (0, Nt.useState)(null), Lt = (0, Nt.useRef)(0), Yt = (0, Nt.useRef)(null), {
          t: dt
        } = (0, wt.B)();
        (0, Dt.e)("EditCustomLobbyBlock", (tt => {
          let {
            pos: rt
          } = tt;
          gt(rt), null !== rt && Bt(), Yt.current.scrollTo(0, Lt.current)
        }));
        const nt = tt => {
          Mt.gameBridge.send("setCustomLobbyBlock", {
            pos: St,
            blockName: tt
          }), kt()
        };
        return (0, xt.jsx)(wS.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: kt,
          escDoesExit: !0,
          show: rt,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, xt.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Yt,
            onScroll: () => {
              Lt.current = Yt.current.scrollTop
            },
            children: (0, xt.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(kn).map((tt => {
                let [rt, Bt] = tt;
                return (0, xt.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, xt.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: dt(rt)
                  }), (0, xt.jsx)(OS.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Bt).map((tt => {
                      let [rt, {
                        tooltip: Bt,
                        blocks: kt
                      }] = tt;
                      return (0, xt.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, xt.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [dt(rt), (0, xt.jsx)(SY.e, {
                            hoverInfo: dt(Bt),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, xt.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: kt.map((tt => (0, xt.jsx)(Nn, {
                            blockName: tt,
                            selectBlock: nt
                          }, tt)))
                        })]
                      }, rt)
                    }))
                  })]
                }, rt)
              }))
            })
          })
        })
      })),
      Nn = (0, Nt.memo)((function(tt) {
        var rt;
        let {
          blockName: Bt,
          selectBlock: kt
        } = tt;
        const St = (0, Ng.b)(Bt),
          Nt = null !== (rt = void 0 === St ? void 0 : (0, gg.displayNameOf)(St)) && void 0 !== rt ? rt : Bt,
          gt = void 0 === St ? void 0 : (0, gg.descriptionOf)(St);
        return (0, xt.jsx)(SY.h, {
          tooltipInner: (0, xt.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, xt.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, xt.jsx)(dt.c, {
                text: Nt
              })
            }), gt && (0, xt.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, xt.jsx)(dt.c, {
                text: gt
              })
            })]
          }),
          children: (0, xt.jsx)(OS.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => kt(Bt),
            children: (0, xt.jsx)(pt.e, {
              itemName: Bt,
              amount: 1
            })
          })
        }, Bt)
      }));
    var gn = Bt(3840);

    function Ln() {
      const tt = (0, Ht.h)("itemInfo");
      return (0, Nt.useMemo)((() => function(tt) {
        return {
          getDefaultItemStat(rt, Bt) {
            var kt;
            const St = tt[rt];
            return "description" === Bt ? null === St || void 0 === St ? void 0 : St.description : null !== (kt = null === St || void 0 === St ? void 0 : St.displayName) && void 0 !== kt ? kt : rt
          }
        }
      }(tt)), [tt])
    }
    const Yn = (0, Nt.memo)((function(tt) {
        var rt, Bt, kt, St, gt, Yt, dt, nt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt, ht, Ot, jt, Pt, ct, bt;
        let {
          togglePointerLock: mt,
          show: yt,
          onOpen: Ft,
          onClose: st
        } = tt;
        const {
          t: Vt
        } = (0, wt.B)(), Tt = Ln(), Jt = (0, Nt.useRef)(null), At = (0, Nt.useRef)(gn.b.MobHungerLevel.Hungry), qt = (0, Nt.useRef)(null), zt = (0, ut.e)(), lt = (0, Nt.useRef)(null), ot = (0, Nt.useRef)(null), et = Jt.current;
        (0, Nt.useEffect)((() => {
          if (!yt) return;
          const tt = Qx.h.openPet(lt.current);
          return ot.current = tt, () => {
            tt.close(), ot.current = null
          }
        }), [yt]), (0, Nt.useEffect)((() => {
          yt && et && ot.current.show(function(tt) {
            var rt;
            let {
              mobType: Bt,
              mobSettings: kt
            } = tt;
            return {
              mobType: Bt,
              variation: null !== (rt = kt.variation) && void 0 !== rt ? rt : "default",
              metaInfo: kt.metaInfo,
              tamed: !(0, nr.D)(kt.ownerDbId)
            }
          }(et))
        }), [yt, et]), (0, TS.h)(yt), (0, Nt.useEffect)((() => {
          const tt = () => {
            var tt;
            const rt = (0, eS.w)(),
              Bt = null === (tt = Jt.current) || void 0 === tt ? void 0 : tt.mobSettings.petInfo.lastFedAt,
              kt = gn.b.getMobHungerLevel(Bt, rt);
            if (kt !== At.current && (At.current = kt, zt()), qt.current) {
              const tt = gn.b.getNextStateAt(Bt, rt);
              let kt = Math.floor((tt - rt) / 1e3),
                St = "";
              if (kt > 3600) {
                St += Math.floor(kt / 60 / 60).toString().padStart(2, "0"), St += ":", kt %= 3600
              }
              const Nt = kt % 60;
              St += Math.floor(kt / 60).toString().padStart(2, "0"), St += ":", St += Nt.toString().padStart(2, "0"), qt.current.textContent = St
            }
          };
          tt();
          const rt = setInterval(tt, 250);
          return () => {
            clearInterval(rt)
          }
        }), [et, zt]), (0, Dt.e)("showPetUi", (tt => {
          let {
            mobType: rt,
            mobSettings: Bt
          } = tt;
          Jt.current = {
            mobType: rt,
            mobSettings: Bt
          }, yt || Ft()
        }));
        const Ht = null === (rt = Jt.current) || void 0 === rt ? void 0 : rt.mobSettings.health,
          vt = null === (Bt = Jt.current) || void 0 === Bt ? void 0 : Bt.mobSettings.maxHealth,
          It = gn.b.getFriendshipLevelInfo(null !== (kt = null === (St = Jt.current) || void 0 === St ? void 0 : St.mobSettings.petInfo.friendshipPoints) && void 0 !== kt ? kt : 0);
        return (0, xt.jsx)(wS.d, {
          className: "PetUIOuter",
          close: st,
          escDoesExit: !0,
          show: yt,
          togglePointerLock: mt,
          forcePointerUnlock: yt,
          globallyUniqueKey: "PetUI",
          children: (0, xt.jsx)("div", {
            className: "PetUI",
            children: (0, xt.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, xt.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, xt.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (gt = null === (Yt = Jt.current) || void 0 === Yt ? void 0 : Yt.mobSettings.name) && void 0 !== gt ? gt : "Your Pet"
                }), (0, xt.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: lt
                })]
              }), (0, xt.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, nr.D)(null === (dt = Jt.current) || void 0 === dt ? void 0 : dt.mobSettings.petInfo.friendshipPoints) && (0, xt.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, xt.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: Vt("mobAiPlugin:friendshipTitle")
                  }), (0, xt.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: gn.b.getIconsFromFriendshipPoints(null !== (nt = Jt.current.mobSettings.petInfo.friendshipPoints) && void 0 !== nt ? nt : 0).map(((tt, rt) => (0, xt.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: tt,
                        amount: 1
                      })
                    }, rt)))
                  }), (0, xt.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, xt.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, xt.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${It.totalPointsForNextLevel>0?Math.max(It.pointsIntoCurrentLevel/It.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, xt.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: gn.b.getFriendshipBarText(It)
                      })]
                    })
                  })]
                }), (0, xt.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, xt.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: Vt("mobAiPlugin:hungerTitle")
                  }), (0, xt.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: gn.b.hungerLevelIcons[At.current].map(((tt, rt) => (0, xt.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: tt,
                        amount: 1
                      })
                    }, rt)))
                  }), (0, xt.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [Vt(gn.b.hungerLevelTranslations[At.current].translationKey), At.current !== gn.b.MobHungerLevel.Starving && !(0, nr.D)(null === (Ut = Jt.current) || void 0 === Ut ? void 0 : Ut.mobSettings.petInfo.lastFedAt) && (0, xt.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [Vt("mobAiPlugin:nextFeedIn", {
                        state: Vt(gn.b.hungerLevelTranslations[At.current + 1].translationKey)
                      }), ":", " ", (0, xt.jsx)("span", {
                        ref: qt
                      })]
                    })]
                  })]
                }), (0, xt.jsx)(SY.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, xt.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Vt("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, xt.jsxs)("div", {
                    className: Lt()("PetUIQuickStatsItem", {
                      Disabled: (0, nr.D)(Ht) || (0, nr.D)(vt)
                    }),
                    children: [(0, xt.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, xt.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, nr.D)(Ht) || (0, nr.D)(vt) ? "" : (0, xt.jsxs)(xt.Fragment, {
                        children: [Math.ceil(Ht), (0, xt.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(vt)]
                        })]
                      })
                    })]
                  })
                }), (0, xt.jsx)(SY.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, xt.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Vt("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, xt.jsxs)("div", {
                    className: Lt()("PetUIQuickStatsItem", {
                      Disabled: (0, nr.D)(null === (Mt = Jt.current) || void 0 === Mt ? void 0 : Mt.mobSettings.attackDamage) || Jt.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, xt.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, xt.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (it = Jt.current) || void 0 === it ? void 0 : it.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, xt.jsx)(SY.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, xt.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Vt("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, xt.jsxs)("div", {
                    className: Lt()("PetUIQuickStatsItem", {
                      Disabled: (0, nr.D)(null === (Wt = Jt.current) || void 0 === Wt ? void 0 : Wt.mobSettings.secondaryAttackDamage) || Jt.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, xt.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, xt.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (ft = Jt.current) || void 0 === ft ? void 0 : ft.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, xt.jsx)(SY.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, xt.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Vt("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, xt.jsxs)("div", {
                    className: Lt()("PetUIQuickStatsItem", {
                      Disabled: (0, nr.D)(null === (Kt = Jt.current) || void 0 === Kt ? void 0 : Kt.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, xt.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, xt.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (Zt = null === (Xt = Jt.current) || void 0 === Xt || null === (Qt = Xt.mobSettings.baseRunningSpeed) || void 0 === Qt ? void 0 : Qt.toFixed(2)) && void 0 !== Zt ? Zt : ""
                    })]
                  })
                }), (0, xt.jsx)(SY.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, xt.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Vt("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, xt.jsxs)("div", {
                    className: Lt()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (ht = Jt.current) || void 0 === ht ? void 0 : ht.mobSettings.metaInfo)
                    }),
                    children: [(0, xt.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, xt.jsx)(pt.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, xt.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (Ot = Jt.current) || void 0 === Ot ? void 0 : Ot.mobSettings.metaInfo) ? (0, xt.jsx)(Ct.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, nr.D)(null === (jt = Jt.current) || void 0 === jt ? void 0 : jt.mobSettings.tameInfo) && (0, xt.jsxs)(xt.Fragment, {
                  children: [(0, xt.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, xt.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, xt.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, xt.jsx)(dn, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: gn.b.feedTextColours[gn.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, xt.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, xt.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: Jt.current.mobSettings.petInfo.superlikedFoodKnown ? (0, xt.jsx)(Dn, {
                            food: Jt.current.mobSettings.petInfo.superlikedFood
                          }) : (0, xt.jsx)(dn, {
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
                    }), (0, xt.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, xt.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, xt.jsx)(dn, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: gn.b.feedTextColours[gn.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, xt.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Pt = Jt.current.mobSettings.tameInfo.likedFoods) || void 0 === Pt ? void 0 : Pt.filter((tt => !Jt.current.mobSettings.petInfo.superlikedFoodKnown || tt !== Jt.current.mobSettings.petInfo.superlikedFood)).map((tt => (0, xt.jsx)(Dn, {
                          food: tt
                        }, tt)))
                      })]
                    }), (0, xt.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, xt.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, xt.jsx)(dn, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: gn.b.feedTextColours[gn.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, xt.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ct = Jt.current.mobSettings.tameInfo.neutralFoods) || void 0 === ct ? void 0 : ct.map((tt => (0, xt.jsx)(Dn, {
                          food: tt
                        }, tt)))
                      })]
                    }), (0, xt.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, xt.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, xt.jsx)(dn, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: gn.b.feedTextColours[gn.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, xt.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (bt = Jt.current.mobSettings.tameInfo.dislikedFoods) || void 0 === bt ? void 0 : bt.map((tt => (0, xt.jsx)(Dn, {
                          food: tt
                        }, tt)))
                      })]
                    })]
                  }), Jt.current.mobSettings.tameInfo.levelUpBonuses && (0, xt.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: gn.b.MAX_LEVEL + 1
                    }).map(((tt, rt) => {
                      const Bt = rt;
                      if (0 === Bt) return null;
                      const kt = Jt.current.mobSettings.tameInfo.levelUpBonuses[Bt],
                        St = gn.b.getBonusDisplayInfo(Tt, Jt.current.mobSettings, Jt.current.mobType, kt);
                      return (0, xt.jsxs)("div", {
                        className: Lt()("PetUIFeedDropContainer", {
                          Selected: Bt === gn.b.getFriendshipLevelInfo(Jt.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, xt.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Bt
                          }).map(((tt, rt) => (0, xt.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, xt.jsx)(pt.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Bt}-${rt}`)))
                        }), (0, xt.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: St && (0, xt.jsx)(dn, {
                            icon: St.icon,
                            displayName: St.displayName,
                            description: St.description
                          })
                        })]
                      }, Bt)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Dn = (0, Nt.memo)((function(tt) {
        let {
          food: rt,
          includeDescription: Bt = !1
        } = tt;
        const kt = Ln(),
          St = kt.getDefaultItemStat(rt, "displayName"),
          Nt = kt.getDefaultItemStat(rt, "description");
        return (0, xt.jsx)(dn, {
          icon: rt,
          displayName: St,
          description: Bt ? Nt : null
        })
      })),
      dn = (0, Nt.memo)((function(tt) {
        let {
          icon: rt,
          displayName: Bt,
          description: kt,
          tintColor: St,
          className: Nt = "PetUIFoodItem"
        } = tt;
        return (0, xt.jsx)(SY.h, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, xt.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, xt.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, xt.jsx)(dt.c, {
                text: Bt
              })
            }), kt && (0, xt.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, xt.jsx)(dt.c, {
                text: kt
              })
            })]
          }),
          children: (0, xt.jsx)("div", {
            className: Nt,
            children: (0, xt.jsx)(pt.e, {
              itemName: rt,
              amount: 1,
              tintColor: St
            })
          })
        })
      }));
    var xn = Bt(42574);

    function nn(tt) {
      return "inventory" === tt
    }

    function Un(tt) {
      return () => {
        dr.g.toggleDialog(tt)
      }
    }

    function Mn() {
      dr.g.closeDialog()
    }
    const Wn = {
        cantCrouchIfNotFullscreen: Un("cantCrouchIfNotFullscreen"),
        makeReport: Un("makeReport"),
        makeDiscordReport: Un("makeDiscordReport"),
        editBook: Un("editBook"),
        editNameTag: Un("editNameTag"),
        inventory: () => {
          if (!Mt.gameBridge.latest("localPlayerAlive")) return void Mt.gameBridge.send("closeChest", null);
          const tt = dr.g.topDialog();
          "inventory" === (null === tt || void 0 === tt ? void 0 : tt.menu) && null === tt.opt || dr.g.toggleDialog("inventory")
        },
        writeOnBoard: Un("writeOnBoard"),
        codeEditor: Un("codeEditor"),
        customLobbyBlockEditor: Un("customLobbyBlockEditor"),
        ironChestPasskeyInput: Un("ironChestPasskeyInput"),
        petUi: Un("petUi")
      },
      fn = (0, Nt.memo)((function() {
        var tt, rt;
        const Bt = (0, dr.r)(),
          kt = null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.menu) && void 0 !== tt ? tt : null,
          St = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.opt) && void 0 !== rt ? rt : null,
          gt = (0, Ht.h)("fullInventory"),
          Lt = (0, Wt.k)();
        return (0, Nt.useEffect)((() => Lt.whenShown((() => dr.g.registerDialogGate((tt => ! function(tt, rt) {
          return tt && "ironChestPasskeyInput" === rt
        }(!Mt.gameBridge.latest("localPlayerAlive"), tt)))))), [Lt]), (0, Dt.e)("appManagerUpdated|menuStack", (tt => {
          const rt = (0, xr.O)(tt);
          null !== rt && (0, Bk.A)(Bk.h, {
            keepsMovement: nn(rt.menu)
          })
        })), (0, Nt.useEffect)((() => {
          null === kt && (0, Bk.z)(Bk.h)
        }), [kt]), (0, Ht.c)("localPlayerAliveSet", (tt => {
          tt || function() {
            (0, cr.n)();
            const tt = dr.g.topDialog();
            null !== tt && br.has(tt.menu) && dr.g.closeDialog()
          }()
        })), (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)(fS.m, {
            show: "clientGame" === kt
          }), (0, xt.jsx)(qx, {
            show: "cantCrouchIfNotFullscreen" === kt,
            onOpen: Wn.cantCrouchIfNotFullscreen,
            onClose: Mn
          }), (0, xt.jsx)(Gx, {
            show: "makeReport" === kt,
            onOpen: Wn.makeReport,
            onClose: Mn
          }), (0, xt.jsx)(Bn, {
            show: "makeDiscordReport" === kt,
            onOpen: Wn.makeDiscordReport,
            onClose: Mn
          }), (0, xt.jsx)(LD, {
            show: "editBook" === kt,
            onOpen: Wn.editBook,
            onClose: Mn
          }), (0, xt.jsx)(BD, {
            show: "editNameTag" === kt,
            onOpen: Wn.editNameTag,
            onClose: Mn
          }), gt && (0, xt.jsx)(Jx, {
            show: "inventory" === kt,
            onOpen: Wn.inventory,
            onClose: Mn,
            variation: "inventory" === kt ? St : null
          }), (0, xt.jsx)(sY, {
            show: "inviteLink" === kt,
            onClose: Mn,
            option: "inviteLink" === kt ? St : null
          }), (0, xt.jsx)(IL, {
            show: "retentionFeatures" === kt,
            onClose: Mn
          }), (0, xt.jsx)(rD, {
            show: "writeOnBoard" === kt,
            onOpen: Wn.writeOnBoard,
            onClose: Mn
          }), (0, xt.jsx)(xn.CodeEditor, {
            show: "codeEditor" === kt,
            onOpen: Wn.codeEditor,
            onClose: Mn,
            isLobbyCode: !1
          }), (0, xt.jsx)(Sn, {
            show: "customLobbyBlockEditor" === kt,
            onOpen: Wn.customLobbyBlockEditor,
            onClose: Mn
          }), (0, xt.jsx)(XD, {
            show: "ironChestPasskeyInput" === kt,
            onOpen: Wn.ironChestPasskeyInput,
            onClose: Mn
          }), (0, xt.jsx)(Yn, {
            togglePointerLock: !0,
            show: "petUi" === kt,
            onOpen: Wn.petUi,
            onClose: Mn
          })]
        })
      }));
    var Kn = Bt(39244),
      Zn = Bt(5936);
    var Xn = Bt(5973);

    function Qn(tt, rt) {
      (0, Nt.useLayoutEffect)((() => {
        let rt, Bt;
        const kt = requestAnimationFrame((() => {
          Bt = setTimeout((() => {
            Bt = void 0;
            const kt = tt();
            rt = "function" === typeof kt ? kt : void 0
          }), 0)
        }));
        return () => {
          var tt;
          cancelAnimationFrame(kt), clearTimeout(Bt), null === (tt = rt) || void 0 === tt || tt()
        }
      }), rt)
    }

    function wn(tt, rt) {
      const Bt = Math.max(1, Math.round(tt));
      return {
        width: Math.max(1, Math.round(Bt * rt)),
        height: Bt,
        fontSizePx: Bt
      }
    }
    const hn = [5, 5, 5],
      On = [5, 4, 5],
      jn = [7, 4, 4, 4],
      Pn = [6, 3.5, 3.5, 3.5];

    function cn(tt) {
      return tt.reduce(((tt, rt) => tt + rt), 0)
    }

    function bn(tt, rt, Bt, kt, St) {
      const Nt = tt.getContext("2d");
      if (!Nt) return null;
      const gt = rt.color,
        Lt = rt.fontWeight,
        Yt = rt.fontFamily;
      let Dt = wn(parseFloat(rt.fontSize) * (window.devicePixelRatio || 1), Bt);
      const dt = () => {
        tt.width = Dt.width, tt.height = Dt.height, Nt.fillStyle = gt, Nt.textAlign = "center", Nt.textBaseline = "middle", Nt.font = `${Lt} ${Dt.fontSizePx}px ${Yt}`, kt && (Nt.strokeStyle = "black", Nt.lineWidth = Dt.fontSizePx / 6, Nt.lineJoin = "round")
      };
      dt();
      const xt = function(tt, rt) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Bt = new ResizeObserver((tt => {
            var Bt, kt;
            const St = tt[tt.length - 1],
              Nt = null === (Bt = St.devicePixelContentBoxSize) || void 0 === Bt || null === (kt = Bt[0]) || void 0 === kt ? void 0 : kt.blockSize,
              gt = null !== Nt && void 0 !== Nt ? Nt : St.contentRect.height * (window.devicePixelRatio || 1);
            gt > 0 && rt(gt)
          })),
          kt = () => {
            try {
              Bt.observe(tt, {
                box: "device-pixel-content-box"
              })
            } catch {
              Bt.observe(tt)
            }
          };
        kt();
        let St = null;
        const Nt = () => {
            gt(), Bt.unobserve(tt), kt()
          },
          gt = () => {
            var tt, rt;
            null === (tt = St) || void 0 === tt || tt.removeEventListener("change", Nt), St = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (rt = St) || void 0 === rt || rt.addEventListener("change", Nt)
          };
        return gt(), () => {
          var tt;
          Bt.disconnect(), null === (tt = St) || void 0 === tt || tt.removeEventListener("change", Nt)
        }
      }(tt, (tt => {
        const rt = wn(tt, Bt);
        rt.width === Dt.width && rt.height === Dt.height && rt.fontSizePx === Dt.fontSizePx || (Dt = rt, dt(), St())
      }));
      return {
        ctx: Nt,
        reset: dt,
        fontSizePx: () => Dt.fontSizePx,
        stop: xt
      }
    }

    function mn(tt) {
      var rt;
      null === (rt = tt.current) || void 0 === rt || rt.call(tt), tt.current = null
    }
    const yn = (0, Nt.memo)((function(tt) {
      let {
        show: rt,
        asText: Bt,
        outlined: kt = !1
      } = tt;
      const St = (0, Nt.useRef)(null),
        gt = (0, Nt.useRef)(null),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null),
        Dt = (0, Nt.useRef)(null);
      (0, Nt.useEffect)((() => () => {
        mn(Dt)
      }), []);
      const dt = (0, Wt.k)();
      return (0, Nt.useEffect)((() => dt.whenShown((() => {
        let tt = 0,
          rt = 0,
          Bt = performance.now(),
          kt = 0;
        const St = (0, og.fb)((() => {
          var St, Nt, gt;
          tt++, rt++;
          const Dt = performance.now();
          if (Dt - Bt < 1e3) return;
          const dt = Math.round(tt / (Dt - Bt) * 1e3);
          if (Lt.current = dt, null === (St = Yt.current) || void 0 === St || St.call(Yt, dt), tt = 0, Bt = Dt, dt >= 55) return void(kt = 0);
          if (kt += 1, kt < 15) return;
          const xt = null !== (Nt = Qt.i.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Nt ? Nt : 0,
            [nt, it] = yS.c.get("minChunkAddDist");
          if (function(tt, rt) {
              const Bt = Mt.gameBridge.lookup("eZ", null);
              return null !== Bt && (Bt.horizontal > tt || Bt.vertical > rt)
            }(nt, it) && (null !== (gt = Qt.i.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== gt ? gt : 0) + 432e5 < Date.now() && xt < 3) {
            Qt.i.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            pk.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((tt => {
              "notificationTornDown" !== tt && (tt ? (Mt.gameBridge.send("setChunkAddDistance", {
                horizontal: nt,
                vertical: it
              }), Qt.i.setItem("chunkHorizAddDist", nt), Qt.i.setItem("chunkVertAddDist", it), Ut.g.Fx("updatedChunkLoadDist"), Qt.i.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Qt.i.setItem("decreaseLoadDistPromptDeniedCount", xt + 1))
            }))
          }
        }));
        let Nt = performance.now();
        rt = 0;
        let gt = !document.hidden,
          Dt = !1;

        function dt() {
          const tt = performance.now() - Nt,
            Bt = 1e3 * rt / tt;
          gt && !Dt && Zn.e.setFps(Bt, Nt), rt = 0, Nt = performance.now()
        }
        let xt = setInterval(dt, Xn.e);

        function nt() {
          rt = 0, Nt = performance.now(), clearInterval(xt), xt = setInterval(dt, Xn.e)
        }

        function it() {
          const tt = gt;
          gt = !document.hidden, !tt && gt && nt()
        }
        document.addEventListener("visibilitychange", it);
        const Wt = (0, Ut.j)(mS.C, (tt => {
          const rt = Dt;
          Dt = (0, mS.E)(tt), rt && !Dt && nt()
        }));
        return () => {
          St(), document.removeEventListener("visibilitychange", it), Wt(), clearInterval(xt)
        }
      }))), [dt]), Qn((() => {
        if (Bt) {
          mn(Dt);
          const tt = document.createTextNode("");
          gt.current.appendChild(tt);
          const rt = function(tt) {
            return rt => {
              const Bt = rt.toString();
              tt.data !== Bt && (tt.data = Bt)
            }
          }(tt);
          return Yt.current = rt, null !== Lt.current && rt(Lt.current), () => {
            tt.remove(), Yt.current = null
          }
        }
        if (!rt || Yt.current) return;
        const tt = St.current,
          Nt = window.getComputedStyle(tt.parentElement),
          dt = bn(tt, Nt, 3, kt, (() => {
            var tt;
            null !== Lt.current && (null === (tt = Yt.current) || void 0 === tt || tt.call(Yt, Lt.current))
          }));
        if (!dt) return;
        mn(Dt), Dt.current = dt.stop;
        const {
          ctx: xt,
          reset: nt
        } = dt, Ut = (0, SB.isWebKit)(), Mt = rt => {
          Ut ? nt() : xt.clearRect(0, 0, tt.width, tt.height), kt && xt.strokeText(rt.toString(), tt.width / 2, tt.height / 2), xt.fillText(rt.toString(), tt.width / 2, tt.height / 2)
        };
        Ut || tt.addEventListener("contextrestored", (() => {
          nt(), null !== Lt.current && Mt(Lt.current)
        })), Yt.current = Mt, null !== Lt.current && Mt(Lt.current)
      }), [rt, Bt, kt]), (0, xt.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: rt ? "flex" : "none"
        },
        children: [(0, xt.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Bt && (0, xt.jsx)("span", {
          className: "FpsText",
          ref: gt
        }), !Bt && (0, xt.jsx)("canvas", {
          className: "FpsCanvas",
          ref: St,
          width: 48,
          height: 16
        })]
      })
    }));

    function Fn(tt) {
      return Math.sign(tt) * Math.round(100 * Math.abs(tt))
    }

    function pn(tt) {
      let {
        getCoordinates: rt,
        showChunkCoords: Bt,
        columns: kt,
        outlined: St
      } = tt;
      const gt = (0, Nt.useRef)(null);
      return Qn((() => {
        const tt = gt.current,
          Nt = window.getComputedStyle(tt.parentElement);
        let Lt = !0,
          Yt = null;
        const Dt = bn(tt, Nt, cn(kt), St, (() => {
          var tt;
          Lt = !0, null === (tt = Yt) || void 0 === tt || tt()
        }));
        if (!Dt) return;
        const {
          ctx: dt,
          reset: xt
        } = Dt;
        let nt = 0,
          Ut = 0,
          it = 0,
          Wt = 0,
          ft = 0,
          Kt = 0;
        const Zt = () => {
          Lt = !0
        };
        document.fonts.load(dt.font).then(Zt, Zt);
        const Xt = () => {
          xt(), Zt()
        };
        tt.addEventListener("contextrestored", Xt);
        const Qt = (0, SB.isWebKit)();
        let wt = performance.now();
        const ht = () => {
          var Nt, gt, Yt, Xt, ht, Ot;
          const jt = performance.now();
          Qt && jt - wt >= 1e3 && (wt = jt, xt(), Zt());
          const [Pt, ct, bt] = rt(), mt = Fn(Pt), yt = Fn(ct), Ft = Fn(bt);
          let pt = null;
          if (Bt) {
            const tt = Mt.gameBridge.lookup("localPos", null);
            pt = (0, nr.Q)(tt[0], tt[1], tt[2])
          }
          const st = null !== (Nt = null === (gt = pt) || void 0 === gt ? void 0 : gt[0]) && void 0 !== Nt ? Nt : 0,
            Ct = null !== (Yt = null === (Xt = pt) || void 0 === Xt ? void 0 : Xt[1]) && void 0 !== Yt ? Yt : 0,
            Vt = null !== (ht = null === (Ot = pt) || void 0 === Ot ? void 0 : Ot[2]) && void 0 !== ht ? ht : 0;
          if (!Lt && mt === nt && yt === Ut && Ft === it && st === Wt && Ct === ft && Vt === Kt) return;
          Lt = !1, nt = mt, Ut = yt, it = Ft, Wt = st, ft = Ct, Kt = Vt;
          const Tt = [(mt / 100).toFixed(2), (yt / 100).toFixed(2), (Ft / 100).toFixed(2)];
          pt && Tt.unshift(`${st} ${Ct} ${Vt}`), dt.clearRect(0, 0, tt.width, tt.height);
          const ut = tt.height / 2;
          let Jt = 0;
          const At = Dt.fontSizePx();
          for (let tt = 0; tt < Tt.length; tt++) {
            const rt = At * kt[tt];
            St && dt.strokeText(Tt[tt], Jt + rt / 2, ut, rt), dt.fillText(Tt[tt], Jt + rt / 2, ut, rt), Jt += rt
          }
        };
        Yt = ht;
        const Ot = (0, og.kb)(ht);
        return () => {
          Ot(), Dt.stop(), tt.removeEventListener("contextrestored", Xt)
        }
      }), [rt, Bt, kt, St]), (0, xt.jsx)("div", {
        className: "CoordinateUI",
        children: (0, xt.jsx)("canvas", {
          ref: gt,
          className: "CoordinateCanvas",
          width: 16 * cn(kt),
          height: 16
        })
      })
    }
    const an = (0, Nt.memo)((function(tt) {
        let {
          outlined: rt = !1
        } = tt;
        const Bt = (0, Nt.useCallback)((() => {
          const tt = Mt.gameBridge.lookup("localPos", null);
          return [tt[0], tt[1], tt[2]]
        }), []);
        return (0, xt.jsx)(pn, {
          getCoordinates: Bt,
          showChunkCoords: !1,
          columns: rt ? On : hn,
          outlined: rt
        })
      })),
      sn = (0, Nt.memo)((function(tt) {
        let {
          outlined: rt = !1
        } = tt;
        const Bt = (0, Nt.useCallback)((() => {
          const tt = Mt.gameBridge.lookup("localPos", null),
            rt = ZD.h.vx;
          let Bt = tt[0] % rt,
            kt = tt[1] % rt,
            St = tt[2] % rt;
          return Bt < 0 && (Bt += rt), kt < 0 && (kt += rt), St < 0 && (St += rt), [Bt, kt, St]
        }), []);
        return (0, xt.jsx)(pn, {
          getCoordinates: Bt,
          showChunkCoords: !0,
          columns: rt ? Pn : jn,
          outlined: rt
        })
      }));
    var Cn = Bt(2830),
      Vn = Bt(1908);
    const Tn = (0, Nt.memo)((function() {
      const tt = (0, Xt.h)("maxAuraLevel");
      return 0 === tt ? null : (0, xt.jsx)(un, {
        maxLevel: tt
      })
    }));

    function un(tt) {
      let {
        maxLevel: rt
      } = tt;
      const Bt = (0, Xt.h)("auraPerLevel"),
        kt = (0, Nt.useRef)(Bt);
      kt.current = Bt;
      const [St, gt] = (0, Nt.useState)((() => {
        var tt;
        return null !== (tt = Mt.gameBridge.latest("aura")) && void 0 !== tt ? tt : void 0
      })), [Lt, Yt] = (0, Nt.useState)((() => OD(St, Bt, rt))), [Dt, dt] = (0, Nt.useReducer)((tt => tt + 1), 0), nt = (0, Nt.useRef)(null), Ut = (0, Nt.useRef)([]), it = (0, Nt.useRef)({
        width: 0,
        level: 0
      }), Wt = (0, Nt.useRef)(null), ft = (0, Nt.useRef)(null), Kt = (0, Nt.useRef)(!1);

      function Zt() {
        clearTimeout(ft.current), clearTimeout(Wt.current), ft.current = null, Wt.current = null, Ut.current = [], it.current = {
          width: 0,
          level: 0
        }, Kt.current = !0, gt(void 0), Yt(0)
      }

      function Qt(tt) {
        ft.current && clearTimeout(ft.current), ft.current = setTimeout((() => {
          const Bt = Kt.current ? void 0 : St;
          Kt.current = !1;
          const Nt = kt.current,
            Lt = hD(tt, Nt);
          if (null === Lt) return ft.current = null, void gt(tt);
          const Yt = Math.floor(Bt / Nt),
            Dt = OD(tt, Nt, rt);
          tt > Bt && nD.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Lt > Yt ? (Lt % 5 === 0 && nD.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), dt(), Ut.current.push({
            width: 100,
            level: Yt
          })) : Lt < Yt && Ut.current.push({
            width: 0,
            level: Yt
          }), tt === Bt && Lt === Yt || Ut.current.push({
            width: Dt,
            level: Lt
          }), gt(tt), ht()
        }), 50)
      }(0, Nt.useEffect)((() => () => {
        Ot(), clearTimeout(ft.current), ft.current = null
      }), []), (0, Ht.c)("aura", (tt => {
        null !== tt ? Qt(tt) : Zt()
      }));
      const wt = (0, Nt.useRef)(Qt);

      function ht() {
        if (null !== Wt.current) return;
        if (0 === Ut.current.length) return;
        const {
          width: tt,
          level: rt
        } = Ut.current.shift();
        let Bt;
        if (rt !== it.current.level && rt > it.current.level !== tt > it.current.width) {
          const kt = rt > it.current.level;
          Bt = kt ? tt : 100 - tt, nt.current.style.transition = "none", nt.current.style.width = kt ? "0%" : "100%", nt.current.offsetWidth
        } else Bt = Math.abs(tt - it.current.width);
        const kt = 100 * Bt / 20;
        nt.current.style.transition = `width ${kt}ms linear`, Yt(tt), it.current = {
          width: tt,
          level: rt
        }, Ut.current.length > 0 && (Wt.current = setTimeout((() => {
          Wt.current = null, ht()
        }), kt))
      }

      function Ot() {
        clearTimeout(Wt.current), Wt.current = null, Ut.current = []
      }
      wt.current = Qt, (0, Nt.useEffect)((() => (0, EN.i)((() => {
        Zt();
        const tt = Mt.gameBridge.latest("aura");
        null !== tt && wt.current(tt)
      }))), []);
      const jt = hD(St, Bt),
        ct = null !== jt;
      return (0, Nt.useLayoutEffect)((() => {
        if (Ot(), !ct) return;
        const tt = OD(St, Bt, rt);
        it.current = {
          width: tt,
          level: jt
        }, Yt(tt)
      }), [ct]), (0, Pt.f)(), ct ? (0, xt.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, xt.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, xt.jsx)(Vn.e, {
            showSignal: Dt,
            particleElement: (0, xt.jsx)("img", {
              src: (0, vY.e)("glint"),
              alt: ""
            })
          }), (0, xt.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, vY.e)("glint"),
            alt: "aura"
          }), (0, xt.jsx)("div", {
            className: "AuraBarLabelText",
            children: jt
          })]
        }), (0, xt.jsx)(OS.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, xt.jsx)("div", {
            ref: nt,
            className: "AuraBarBackground",
            style: {
              width: `${Lt}%`
            }
          })
        })]
      }) : null
    }
    var Jn = Bt(5543);

    function An(tt) {
      tt.timed && (tt.endedAnimation = tt.timed.animation, tt.timed = null)
    }
    const qn = (0, Nt.memo)((function() {
      const tt = (0, Nt.useRef)(null),
        rt = (0, Nt.useRef)(null),
        Bt = (0, Nt.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Dt.e)("middleScreenBarInitiate", (tt => {
        var kt;
        let {
          duration: St,
          wS: Nt,
          horizBarRemOffset: gt
        } = tt;
        const Lt = Bt.current;
        An(Lt);
        const Yt = rt.current;
        if (!(St >= 0) || !Yt) return;
        null === (kt = Lt.endedAnimation) || void 0 === kt || kt.cancel(), Lt.endedAnimation = null;
        const Dt = Yt.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: St,
          fill: "forwards"
        });
        Lt.timed = {
          wS: Nt,
          horizBarRemOffset: gt,
          animation: Dt
        }
      })), (0, Dt.e)("middleScreenBarRemove", (() => {
        An(Bt.current)
      })), (0, Nt.useEffect)((() => {
        const kt = Bt.current;
        let St = Number.NaN,
          Nt = Number.NaN,
          gt = Number.NaN;
        return (0, og.db)((() => {
          var Bt, Lt, Yt, Dt;
          const dt = tt.current,
            xt = rt.current;
          if (!dt || !xt) return;
          null !== (Bt = kt.timed) && void 0 !== Bt && Bt.wS && "finished" === kt.timed.animation.playState && An(kt), null === (Lt = kt.endedAnimation) || void 0 === Lt || Lt.cancel(), kt.endedAnimation = null;
          let nt = kt.timed ? 1 : 0;
          if (!kt.timed) {
            const tt = Mt.gameBridge.lookup("momentumFrac", null);
            nt = tt > 0 ? 1 : 0, tt !== gt && (gt = tt, xt.style.transform = `scaleX(${tt})`)
          }
          const Ut = null !== (Yt = null === (Dt = kt.timed) || void 0 === Dt ? void 0 : Dt.horizBarRemOffset) && void 0 !== Yt ? Yt : 0;
          Ut === St && nt === Nt || (St = Ut, Nt = nt, dt.style.transform = `translateX(calc(-50% + ${Ut}rem)) scaleX(${nt})`)
        }))
      }), []), (0, xt.jsx)("div", {
        className: "MiddleScreenBar",
        ref: tt,
        children: (0, xt.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: rt
        })
      })
    }));
    var zn = Bt(7484),
      en = Bt(5882);

    function Hn() {
      const {
        t: tt
      } = (0, wt.B)(), rt = (0, Dt.g)("serverUpdating", null), Bt = (0, en.b)(250, null !== rt);
      return null === rt || Bt - rt > 3e4 ? null : (0, xt.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, xt.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: tt("updateWaiting:updatingIn", {
            countdown: (0, zn.k)(rt - Bt)
          })
        }), (0, xt.jsx)("div", {
          children: tt("updateWaiting:bringYouBack")
        })]
      })
    }
    var vn = Bt(42693),
      In = Bt(2556),
      Gn = Bt(2534);
    const Rn = [{
        translationKey: "general:interact"
      }],
      En = (0, Nt.memo)((function() {
        var tt;
        const rt = (0, Xt.h)("crosshairText"),
          {
            interactPrompt: Bt,
            blockText: kt,
            neededTool: St
          } = (0, Ht.h)("crosshairTarget"),
          {
            isTouchScreen: gt
          } = (0, Zt.j)(["isTouchScreen"]),
          Lt = (0, Gt.x)(),
          Yt = (0, In.c)("alt-fire");
        (0, Nt.useEffect)((() => {
          Mt.gameBridge.send("setCrosshairInteractPrompt", !gt || Lt ? "key" : "touch")
        }), [gt, Lt]);
        const [nt, Ut] = (0, Nt.useReducer)((tt => tt + 1), 0);
        (0, Dt.e)("customBindingsChanged", Ut);
        const it = null !== Bt && (Lt && null !== Yt || !gt && null !== (0, HY.n)("alt-fire"));
        let Wt = null;
        null !== kt ? Wt = kt : null !== rt && "" !== rt ? Wt = rt : null !== St && (Wt = [{
          icon: St,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const ft = (0, Nt.useRef)(null),
          Kt = JSON.stringify(it ? null !== (tt = Bt.label) && void 0 !== tt ? tt : Rn : Wt);
        var Qt;
        return (0, LS.h)(it || !!Wt, ft, Kt), it ? (0, xt.jsxs)("div", {
          ref: ft,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, xt.jsx)(Gn.c, {
            noaAction: "alt-fire"
          }), (0, xt.jsx)(dt.c, {
            text: null !== (Qt = Bt.label) && void 0 !== Qt ? Qt : Rn
          })]
        }) : Wt ? (0, xt.jsx)("div", {
          ref: ft,
          className: "CrosshairText SmallTextBold",
          children: (0, xt.jsx)(dt.c, {
            text: Wt
          })
        }) : null
      }));
    var tU = Bt(5548);
    const rU = (0, Nt.memo)((function() {
      var tt;
      const {
        interactPrompt: rt
      } = (0, Ht.h)("crosshairTarget"), {
        menuStack: Bt
      } = (0, Zt.j)(["menuStack"]), kt = (0, Dt.g)("aimingOverlay", "none"), St = (0, mr.j)(), Nt = (0, tU.e)();
      return null === rt || Bt.length > 0 || "sniper" === kt || St || Nt ? null : (0, xt.jsx)(BU, {
        label: null !== (tt = rt.label) && void 0 !== tt ? tt : Rn
      })
    }));

    function BU(tt) {
      let {
        label: rt
      } = tt;
      const Bt = (0, Xk.u)(uB.d.Interact, !1);
      return (0, Nt.useEffect)((() => (Ut.g.Fx(ir.w), () => {
        Ut.g.Fx(ir.w)
      })), []), (0, xt.jsx)("div", {
        ref: Bt,
        className: "TouchInteractHit",
        children: (0, xt.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, xt.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, xt.jsx)(Ct.b, {
              name: "hand-back-point-up"
            })
          }), (0, xt.jsx)(dt.c, {
            text: rt
          })]
        })
      })
    }
    var kU = Bt(39250),
      SU = Bt(2329),
      NU = Bt(39263);
    const gU = "ScreenshotMode";
    let LU = [];
    const YU = new Set;

    function DU(tt) {
      LU = tt;
      for (const rt of YU) rt(tt)
    }
    const dU = (0, Nt.memo)((function() {
      const {
        screenshotMode: tt,
        isTouchScreen: rt,
        menuStack: Bt
      } = (0, Zt.j)(["screenshotMode", "isTouchScreen", "menuStack"]), kt = Bt.length > 0, St = (0, Ht.h)("localPlayerAlive");
      return (0, Nt.useEffect)((() => {
        !tt || !kt && rt && St || (0, kU.i)()
      }), [tt, kt, rt, St]), (0, Nt.useEffect)((() => kU.i), []), (0, Nt.useEffect)((() => {
        if (tt) return document.documentElement.classList.add(gU), (0, JB.g)(VB.r.ScreenshotMode, VB.r.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(gU), (0, JB.g)(VB.r.ScreenshotMode, 0, "screenshotMode")
        }
      }), [tt]), tt ? (0, bB.createPortal)((0, xt.jsx)(xU, {}), document.body) : null
    }));

    function xU() {
      const {
        t: tt
      } = (0, wt.B)(), [rt, Bt] = (0, Nt.useState)(!1), [kt, St] = (0, Nt.useState)(0), [gt, Lt] = (0, Nt.useState)(null), Yt = function() {
        const [tt, rt] = (0, Nt.useState)(LU);
        return (0, Nt.useEffect)((() => (YU.add(rt), rt(LU), () => {
          YU.delete(rt)
        })), []), tt
      }(), Dt = (0, Nt.useRef)(), dt = (0, Nt.useRef)(!1);
      (0, Nt.useEffect)((() => () => {
        clearTimeout(Dt.current)
      }), []);
      const nt = tt => {
          clearTimeout(Dt.current), Lt(tt), tt && (Dt.current = setTimeout((() => {
            Lt(null)
          }), 2e3))
        },
        Ut = (rt, Bt) => {
          switch (rt) {
            case "saved":
              nt(tt("screenshotMode:saved"));
              break;
            case "denied":
              nt(tt("screenshotMode:denied"));
              break;
            case "needsTap":
              LU.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), nt(tt("screenshotMode:saveWaitingFirst"))) : DU([...LU, Bt])
          }
        },
        Mt = rt => {
          console.error("Screenshot mode: the photo wasn't saved", rt), nt(tt(rt instanceof kU.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, xt.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, xt.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, xt.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), kt > 0 && (0, xt.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, kt), (0, xt.jsx)(OS.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": tt("screenshotMode:back"),
          onClick: kU.i,
          children: (0, xt.jsx)(Ct.b, {
            name: "arrow-left"
          })
        }), (0, xt.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": tt("screenshotMode:takePhoto"),
          "aria-busy": rt,
          onClick: () => {
            (async () => {
              if (!rt) {
                Bt(!0), nt(null);
                try {
                  const tt = await (0, kU.m)();
                  St((tt => tt + 1)), Ut(await (0, NU.e)(tt), tt)
                } catch (tt) {
                  Mt(tt)
                } finally {
                  Bt(!1)
                }
              }
            })()
          },
          children: (0, xt.jsx)(Ct.b, {
            name: "camera-alt"
          })
        }), null !== gt ? (0, xt.jsx)(OS.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: gt
        }) : Yt.length > 0 && (0, xt.jsxs)(OS.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (dt.current) return;
            dt.current = !0;
            const [tt] = LU;
            DU(LU.slice(1));
            const rt = rt => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", rt), (0, SU.d)(tt, tt.name), Ut("saved", tt)
            };
            (0, NU.i)(tt).then((Bt => {
              "needsTap" === Bt ? rt(Bt) : Ut(Bt, tt)
            }), rt).catch(Mt).finally((() => {
              dt.current = !1
            }))
          },
          children: [(0, xt.jsx)(Ct.b, {
            name: "image"
          }), tt("screenshotMode:savePhoto"), Yt.length > 1 && ` (${Yt.length})`]
        })]
      })
    }
    var nU = Bt(8059),
      UU = Bt(8131);
    const MU = (0, Nt.forwardRef)((function(tt, rt) {
        let {
          text: Bt,
          className: kt,
          children: St
        } = tt;
        return Bt.hasText ? (0, xt.jsx)("div", {
          ref: rt,
          className: Lt()("HudTextPanel", kt, {
            NoBackground: !Bt.showBackground
          }),
          children: null !== St && void 0 !== St ? St : (0, xt.jsx)(dt.c, {
            text: Bt.content
          })
        }) : null
      })),
      iU = (0, Nt.memo)((function() {
        const tt = (0, Xt.r)("middleTextTop"),
          [rt, Bt] = (0, Nt.useState)(null),
          kt = (0, Lg.K)(rt);
        return tt.hasText ? (0, xt.jsx)("div", {
          className: Lt()("MiddleTextTopContainer", {
            MiddleTextTopBelow: kt
          }),
          children: (0, xt.jsx)(MU, {
            ref: Bt,
            className: "MiddleTextTop",
            text: tt
          })
        }) : null
      }));
    var WU = Bt(153),
      fU = Bt(7221);
    const KU = (0, Nt.memo)((function() {
      const {
        t: tt
      } = (0, wt.B)(), [rt, Bt] = (0, Nt.useState)(!1), kt = (0, Nt.useRef)(!1), St = function(tt) {
        let {
          gameNameWithVariation: rt,
          lobbyName: Bt
        } = tt;
        if ((0, WU.j)(rt)) return "customGame";
        if ((0, XY.x)(Bt)) return "lobby";
        return null
      }((0, Ht.h)("connectedGame"));
      if (!St || rt) return null;
      const gt = fU.e[St];
      return (0, xt.jsx)(SY.h, {
        tooltipInner: (0, xt.jsx)("div", {
          children: tt(gt.reportButtonTooltip)
        }),
        children: (0, xt.jsx)("div", {
          children: (0, xt.jsx)(PS.W, {
            onClick: () => {
              kt.current || (kt.current = !0, (0, fU.g)(gt).then((tt => {
                null !== tt && void 0 !== tt && tt.selectedPolicyId && (Mt.gameBridge.send("reportLobbyOrGame", {
                  target: St,
                  policy: tt.selectedPolicyId,
                  details: tt.dD
                }), Bt(!0))
              })).finally((() => {
                kt.current = !1
              })))
            }
          })
        })
      })
    }));
    var ZU = Bt(39414);
    const XU = (0, Nt.memo)((function(tt) {
      let {
        logoFace: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        userContext: kt,
        isUserContextUpdating: St
      } = (0, zS.e)(), {
        lobbyName: gt,
        shownLobbyName: Lt
      } = (0, Ht.h)("connectedGame"), Yt = (0, ZU.d)(), [Dt, dt] = (0, Nt.useState)(null);
      return (0, Nt.useEffect)((() => {
        St || DL.e.getFavouriteLobbies(kt).then((tt => {
          console.log("Got favourite lobbies", tt), dt(tt)
        }))
      }), [St, kt]), (0, xt.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, xt.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: tt => {
            tt.stopPropagation(), tt.preventDefault()
          },
          onClick: () => {
            dr.g.toggleFromKey(xr.L)
          },
          children: [rt && (0, xt.jsx)(oL.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, xt.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, xt.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Yt && (0, xt.jsx)(oL.c, {}), Yt]
        }), (0, xt.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, xt.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: Lt
        }), (0, XY.x)(gt) && (0, xt.jsx)(SY.h, {
          tooltipInner: (0, xt.jsx)("div", {
            children: Bt(null !== Dt && Dt.includes(gt) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, xt.jsx)("div", {
            children: (0, xt.jsx)(PS.x, {
              isLiked: null !== Dt && Dt.includes(gt),
              onClick: () => {
                try {
                  if (!Dt) return;
                  Dt.includes(gt) ? (DL.e.unfavouriteLobby(kt, gt).catch((tt => {
                    console.error("Failed to favourite lobby", tt)
                  })), dt(Dt.filter((tt => tt !== gt)))) : (DL.e.favouriteLobby(kt, gt).catch((tt => {
                    console.error("Failed to favourite lobby", tt)
                  })), dt([...Dt, gt]))
                } catch (tt) {
                  console.error("Failed to like lobby", tt)
                }
              },
              isLoading: null === Dt
            })
          })
        }), (0, xt.jsx)(KU, {})]
      })
    }));
    var QU = Bt(4729),
      wU = Bt(4395);

    function hU(tt) {
      let {
        hudId: rt,
        glyph: Bt,
        name: kt,
        noaAction: St,
        analyticsClick: Nt,
        onClick: gt,
        touchPressOn: Yt = "pointerup",
        cameraKeeper: Dt = !1,
        children: dt
      } = tt;
      const {
        isTouchScreen: nt
      } = (0, Zt.j)(["isTouchScreen"]);
      return (0, xt.jsxs)(PS.X, {
        className: Lt()("LeftMenuButton", null !== rt && ir.t[rt]),
        title: kt,
        analyticsClick: Nt,
        showPress: !0,
        touchPressOn: Yt,
        cameraKeeper: Dt && nt,
        focusOnClick: !1,
        onClick: gt,
        children: [Bt, (0, xt.jsx)("span", {
          className: "VisuallyHidden",
          children: kt
        }), dt && (0, xt.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: dt
        }), null !== St && !nt && (0, xt.jsx)(Gn.c, {
          className: "LeftMenuButtonKey",
          noaAction: St,
          padHidesKey: !0
        })]
      })
    }
    const OU = (0, Nt.memo)((function(tt) {
        let {
          showChat: rt
        } = tt;
        const {
          isTouchScreen: Bt
        } = (0, Zt.j)(["isTouchScreen"]), kt = (0, dr.m)(), St = (0, yr.e)(), gt = (0, wU.s)(), {
          t: Yt
        } = (0, wt.B)(), Dt = (0, BL.x)((0, Yk.e)().hudElements, !0).join(), dt = !Bt || ((0, xr.p)(kt) || !(0, xr.f)(kt)) && !St, nt = (0, Nt.useRef)(!1);
        if ((0, Nt.useLayoutEffect)((() => {
            if (Bt && "" !== Dt) return Ut.g.Fx(ir.w), () => {
              Ut.g.Fx(ir.w)
            }
          }), [Bt, Dt, dt, rt]), !dt) return null;
        const Mt = (0, xt.jsx)(hU, {
          hudId: "settings",
          glyph: (0, xt.jsx)(oL.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Yt("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            dr.g.toggleFromKey(xr.L)
          }
        });
        return (0, xt.jsxs)("div", {
          className: Lt()("LeftMenuButtons", {
            WithTitleBar: !Bt
          }),
          "data-holds-camera-keeper": Bt ? "" : void 0,
          onPointerDownCapture: () => {
            nt.current = (0, OB.b)()
          },
          children: [Bt && Mt, !Bt && (0, xt.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [Mt, (0, xt.jsx)(XU, {
              logoFace: !1
            })]
          }), Bt && rt && (0, xt.jsx)(hU, {
            hudId: "menuChat",
            glyph: (0, xt.jsx)(Ct.b, {
              name: "comment-dots"
            }),
            name: Yt("general:chat"),
            noaAction: null,
            onClick: () => {
              nt.current || (0, OB.m)()
            }
          }), Bt && SB.featureFlags.useSocialFeatures && (0, xt.jsx)(hU, {
            hudId: "social",
            glyph: (0, xt.jsx)(Ct.b, {
              name: "user-group"
            }),
            name: Yt("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              dr.g.openPage(ot.j.SOCIAL)
            },
            children: (0, xt.jsx)(QU.c, {})
          }), (0, xt.jsx)(hU, {
            hudId: "perspective",
            glyph: (0, xt.jsx)(Ct.b, {
              name: "video"
            }),
            name: Yt("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: tt => {
              (0, TB.g)(VB.p.Pov, tt.nativeEvent)
            }
          }), (0, xt.jsx)(hU, {
            hudId: "emotes",
            glyph: (0, xt.jsx)(Ct.b, {
              name: wU.i.icon
            }),
            name: Yt("general:emotes"),
            noaAction: wU.i.noaAction,
            onClick: wU.i.open
          }), !Bt && gt.map((tt => (0, xt.jsx)(hU, {
            hudId: null,
            glyph: (0, xt.jsx)(Ct.b, {
              name: tt.icon
            }),
            name: Yt("general:invite"),
            noaAction: tt.noaAction,
            onClick: tt.open
          }, tt.id)))]
        })
      })),
      jU = (0, Nt.memo)((function() {
        const tt = (0, Xt.d)();
        return (0, xt.jsx)(xt.Fragment, {
          children: tt.map(((tt, rt) => (0, xt.jsx)(MU, {
            className: "HeaderChip",
            text: tt
          }, rt)))
        })
      }));
    var PU = Bt(39265);
    const cU = (0, Nt.memo)((function(tt) {
      let {
        position: rt
      } = tt;
      return (0, yB.d)("experimentalNewHud") ? (0, xt.jsx)(bU, {
        position: rt
      }) : null
    }));

    function bU(tt) {
      let {
        position: rt
      } = tt;
      const {
        clientEscMenuOptions: Bt,
        sessionReplayRecording: kt,
        isTouchScreen: St
      } = (0, Zt.j)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), Nt = (0, Xt.n)("hideCoordinates"), {
        t: gt
      } = (0, wt.B)();
      return (0, PU.e)(Bt, St) !== rt ? null : (0, xt.jsxs)("div", {
        className: Lt()("HudInfo", {
          TopLeft: "topLeft" === rt,
          TopRight: "topRight" === rt,
          BottomLeft: "bottomLeft" === rt,
          Hotbar: "hotbar" === rt,
          Touch: St
        }),
        children: [(0, xt.jsx)("div", {
          className: Lt()("HudInfoSegment", {
            Hidden: !Bt.showFPS
          }),
          children: (0, xt.jsx)(yn, {
            show: Bt.showFPS,
            asText: kt,
            outlined: !0
          })
        }), !Nt && Bt.showCoordinates && (0, xt.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": gt("hudInfo:worldPosition"),
          children: [(0, xt.jsx)(Ct.b, {
            name: "globe"
          }), (0, xt.jsx)(an, {
            outlined: !0
          })]
        }), !Nt && Bt.showChunkCoordinates && (0, xt.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": gt("hudInfo:chunk"),
          children: [(0, xt.jsx)(Ct.b, {
            name: "grid-2"
          }), (0, xt.jsx)(sn, {
            outlined: !0
          })]
        }), (0, xt.jsx)("div", {
          className: "HudInfoChips",
          children: (0, xt.jsx)(jU, {})
        })]
      })
    }
    const mU = (0, Nt.memo)((function(tt) {
      let {
        showChat: rt
      } = tt;
      const {
        isTouchScreen: Bt
      } = (0, Zt.j)(["isTouchScreen"]), kt = (0, Nt.useRef)(null), St = (0, Nt.useRef)(null), gt = (0, Nt.useRef)(null);
      return (0, Nt.useLayoutEffect)((() => {
        const tt = (0, Lg.M)(kt.current, document.documentElement, Lg.g),
          rt = (0, Lg.M)(St.current, gt.current, "--chat-column-height");
        return () => {
          tt(), rt()
        }
      }), []), (0, xt.jsxs)(xt.Fragment, {
        children: [(0, xt.jsxs)("div", {
          className: Lg.k,
          ref: kt,
          "data-holds-camera-keeper": Bt ? "" : void 0,
          children: [Bt && (0, xt.jsx)(XU, {
            logoFace: !1
          }), (0, xt.jsx)(OU, {
            showChat: rt
          })]
        }), (0, xt.jsx)("div", {
          className: "TopLeftElements",
          ref: St,
          "data-holds-camera-keeper": "",
          children: (0, xt.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: rt && (0, xt.jsx)(sB, {})
          })
        }), (0, xt.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: gt,
          children: (0, xt.jsx)(cU, {
            position: "topLeft"
          })
        })]
      })
    }));
    var yU = Bt(13172),
      FU = Bt(42720),
      pU = Bt(10447),
      aU = Bt(42726),
      sU = Bt(39328),
      CU = Bt(3846),
      VU = Bt(3330),
      TU = Bt(3373),
      uU = Bt.n(TU);
    const JU = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      AU = "EV_boolean",
      qU = "EV_double",
      zU = "EV_string",
      lU = "EV_doubleArr",
      oU = "EV_armour",
      eU = "EV_other",
      HU = "EV_cosmetics",
      vU = "OEV_boolean",
      IU = "OEV_int",
      GU = "OEV_double",
      RU = "OEV_string",
      EU = "OEV_stringArr",
      tM = "OEV_meshScaling",
      rM = "IV_int",
      BM = "IV_string",
      kM = "IV_doubleArr",
      SM = "IV_double",
      NM = "HV_int",
      gM = "HV_slots",
      LM = "EnvV_string",
      YM = "EnvV_double",
      DM = "EnvV_doubleArr",
      dM = "EnvV_boolean",
      xM = {
        type: zU,
        name: zU,
        position: lU,
        rotation: lU,
        scale: qU,
        speed: qU,
        jumping: AU,
        crouching: AU,
        cameraPitch: qU,
        armSwinging: AU,
        heldItemName: zU,
        heldItemEnchantmentTier: zU,
        pose: zU,
        followingEId: zU,
        ridingVehicleEId: zU,
        leaderboardTop: zU,
        meshKind: zU,
        meshOpts: zU,
        followingOffset: lU,
        shouldMatchFollowingEntityRotation: AU,
        meshOffset: lU,
        baseRenderHeading: qU,
        armour: oU,
        Qn: eU,
        playerCustomisations: HU,
        variation: zU,
        metaInfo: zU,
        soundName: zU,
        volume: qU,
        refDistance: qU,
        maxHearDist: qU,
        rate: qU,
        aiState: zU,
        meshAttachments: zU,
        meshParticleSystems: zU,
        breaking: zU
      },
      nM = {
        opacity: GU,
        zIndex: IU,
        overlayColour: RU,
        canSee: vU,
        meshScaling: tM,
        nameTagInfo: RU,
        multilineTextBox: RU,
        hasPriorityNametag: vU,
        ranks: EU,
        nameColour: RU,
        _isAlive: vU,
        _invisibleEffect: vU,
        _invincible: vU,
        killfeedColour: RU,
        hideNameSeed: IU,
        _glowingEffect: vU,
        lockHeadToBody: vU
      },
      UM = {
        itemName: BM,
        amount: rM,
        position: kM,
        size: SM,
        attributes: BM
      },
      MM = {
        skyBox: LM,
        fogColourOverride: LM,
        fogChunkDistanceOverride: YM,
        cameraTint: DM,
        fogOnSkybox: dM,
        fogBlockDistanceOverride: YM
      },
      iM = {
        type: "array",
        items: "double"
      },
      WM = {
        type: "array",
        items: "int"
      },
      fM = {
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
      KM = {
        type: "map",
        values: iM
      };

    function ZM(tt, rt) {
      return {
        type: "record",
        name: tt,
        fields: [{
          name: "x",
          type: rt
        }]
      }
    }
    const XM = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ZM(vU, "boolean"), ZM(IU, "int"), ZM(GU, "double"), ZM(RU, "string"), ZM(EU, {
              type: "array",
              items: "string"
            }), ZM(tM, KM)]
          }]
        }
      },
      QM = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ZM(AU, "boolean"), ZM(qU, "double"), ZM(zU, "string"), ZM(lU, iM), ZM(oU, fM), ZM(eU, XM), ZM(HU, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      wM = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ZM(rM, "int"), ZM(BM, "string"), ZM(SM, "double"), ZM(kM, iM)]
          }]
        }
      },
      hM = {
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
      OM = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", ZM(NM, "int"), ZM(gM, hM)]
        }]
      },
      jM = {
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
      PM = {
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
      cM = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ZM(LM, "string"), ZM(YM, "double"), ZM(DM, iM), ZM(dM, "boolean")]
          }]
        }
      },
      bM = [{
        name: "wn",
        type: "record",
        fields: [{
          name: "pos",
          type: WM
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
          type: WM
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
      mM = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "st",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Tt",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "ut",
              type: ["null", "string", iM],
              default: null
            }, {
              name: "Jt",
              type: ["null", "double"],
              default: null
            }, {
              name: "zt",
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
          name: "Fk",
          type: "string"
        }, {
          name: "pk",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "ak",
          type: "double"
        }, {
          name: "sk",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "dB",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: iM
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "yB",
          type: "string"
        }, {
          name: "BS",
          type: ["null", "double"],
          default: null
        }, {
          name: "kS",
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
          name: "sS",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "CS",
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
      yM = [{
        name: "position",
        type: iM
      }, {
        name: "direction",
        type: iM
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

    function FM() {
      const tt = [{
        name: "entities",
        type: {
          type: "map",
          values: QM
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: wM
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: yM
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
              items: OM
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", jM],
        default: null
      }];
      return tt.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "yB",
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
      }), tt.push({
        name: "uiElements",
        type: PM
      }, {
        name: "environment",
        type: cM
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: bM
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: mM
        }
      }), tt
    }
    const pM = {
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
                name: "kn",
                type: "int"
              }, {
                name: "position",
                type: iM
              }, {
                name: "direction",
                type: iM
              }, {
                name: "easing",
                type: iM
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
    let aM;

    function sM(tt) {
      if (9 === tt) return aM ??= (rt = [{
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
            name: "hn",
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
              type: WM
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
            fields: FM()
          }
        }
      }, pM], uU().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: rt
      }, {
        qx: Object.create(null)
      })), aM;
      var rt
    }
    var CM = Bt(42734);
    let VM, TM, uM, JM;
    const AM = 12;
    var qM, zM;
    const lM = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 4, "Q", !1, 16, "js", 96, !0, 97, 98, 15, 93, 2, 10, 5, 11, 9, 100];

    function oM(tt) {
      return typeof Gi !== lM[5] && Gi ? (new Gi).decode(new Ri(tt)) : typeof Ei !== lM[5] && Ei ? Ei.from(tt).toString("utf-8") : BW(tt)
    }

    function eM() {}

    function HM() {
      HM = function() {}
    }
    var vM, IM;
    HM(qM = {}, zM = ["@h^r3;<;`9~N+CmH!uQMY}C,Nu_r_A/IaH.TbuX", "sBfL!Sw2yEsD7()q", "mk{gfuB2)f:zr9`!{C<IOuuJwH)UC^bq!&[`E", "girM}!(sOck}EvkA2UC", "!$$aOn>#/H", "(q<0*oh|yr^A^;6KL?(rvk6sAHkhBE]bhM~zW_AQ2F4;InLL6X", "<>/ViVppYEugHCHZwf?z#GkQ_*M[J)5vNle", "9VvNA}SNPV1UudXL4>eZB5%sA>>.`$w2r&`M", "jaX_$)Vb@92t,9=h7SR0~sI8bljVoaw2(q:Vw.XLYFqN:QiqVMSMuomJo,#", '7wVTdn;m^lCQ"AA2RKdP=Gd|jFZ;kmf', '#uK_"$kcLBj<</AUBkoqBn^3<jxa]Eoc87=VP5X', '#isU8nRmbl]j"af', ",frL1!yp#l^za$qL!#jD>9F20H5}:pkI[>0rC/TJRV*}cwfArofLHw;KMD[zJ", "9w;n,/qbRV#+ieIUH9RDmnX38w5`!QESN5^`Q&;T?FAD@i>pM&fZx)#ctm", "hu)To7n+1u+![kdS~ikDH;_h&Vo;:Qdi.>mD", '<k#zO;^p(cxA4$Rp).pV.@wsJ9Ap#^HS~h$V@=jcE"Jmu/FG/#|MH', "MaqD65loLwcpPdVSg03gvSPT@9Cm=.*U|fP8R=/[YH>}T(uq", "87Byyyx+v|,", "9E;TSQK2Ax!y:+Yit5gI6QYoUx3z{e&v)X", "<I)UozvbQ9#;(e", "o&)TEu%FLwNbzpaG?56Vu9?8scvT$Q%SqK_ye,33M", "($g0EnTc1lr$M1YA:$vyg,yN%c#yY[.pdf^r", "=E@ayx[e~w?$KEZK64HDv<~|9x^Ovk6dJtC", "EMk0KNS[k|%Aug/ic0C", "KB%iCxp!7F%,Vkjc^hPZGkPs+l", "*w^#x,BAkV6UD<WY2KBfdyX.M", "}#:f+n28BB^*+sGb:w3}Vo+NG|vT6g", "3A2LM!`+0E$yief", "3h!0Zs}m@BD/LR7h~F=qGsJA9jYEERyvmo%5h<!!8j", ">h{aP_;J", 'mlGfQ^lNhBdhw^6U84Ef"1<;I*efBE]I/4jUx00lQ,Z/H5jvcVwD', ";MrfT@lN)V(OIi5kBu,Nva3pa95*KEj", "CgC`#^{ubl#jXCCp_xTVqNvp1f[}yZWsu>Sff1X", ":4QqT0^SHf7.5Cph]M<I`wVo1*SC}pTcbbe#Y+y[suiFsn%ZV440w,mJ", "Y#iZ1;}U[w:c[A5k*}<=BxITsfg@J", 'Fk.=zynSabT>"A$S:}ZUXh/oO[0O,dxF_H&zQG4ug', "<xQVFy?%YEBHYA|YlB=}+5b[elkN*EfAditD|[HozjT[c^M", 'Ra4y}$2sSmV}";hL5MA8B1Ac)c^9*Eg?[4(rKude', ":x#0_x?QJuE@2klcnVaVN/yp3cSqsvxUjK1Mu/D!C|&zX", "DbY#,z21zw!ClZ<scbb8Ond!T[tySd0G>M:fU", "=V7}j0N[0Ec8wZJk=x=VA%c2Cl>NU$9L0KeZ35&L1unx#EcHt>xgFumm8E{zJ", "`MRTMh@@`9YtOkvv^hb8k<)+T=}+1g)Of?RIpN4sT", "DUvNcxvp0Fpy|pFSUKn`Y.>sBtB@X/mZ?izT!w>#qEz7y(Hh9wFM", "q0PLIQS!sfwzORRb+qf#6PZQ@*RM?e_c#kW#by8J", "p>`aVzq!8rk;TGXb", 'l*<yg,I8`"#qpChIhUByHwUTdl', "0Fxy3P2mEbKH&wsFzELIWP6u@bs/cv3dQSAVjv=K8jsC!(xU.KnrGQX", 'gV8Uu@$LS[#jlG%qXb@yh<"M0F4', ",>{VDnEo~,6.DvIL[V%IryrbHmX#19KU;}7a1(T,mx>J.m2b=5cUQzrN!fIZJ", '+CrM[,=QQ"ih/w62;qtIssnoFlU$pw7s^Iz0[hiLk|utVkf', "Q>ENZ_;JC|vIhaeFG5&n>@hpEt", "5EKaHnIUQ92N8iiY:E,TF(eL!f%OrC>Lc`Gf+1,JAxo}$$fG#>+}47)lR", "M5:#q_Y+7[L;l$7s6wP/<z%2wFY$lQ!L~>(nO;Xb&uR<W1GcU&A_2<X", "&xLIKyO!abVt(..b(#3TE", "#CQ}@1VLW>6.>k|L_hHz+=Ye", 'xEnZ!VWlCc5A`CAhZ>kNHwvp"u?IvaQi', 'Ege#u,As(|Syh."!r5Yz]/d!$,E8N$fc<qfMJ/X', '?M~Uiw$L"V&}CC4ZhUG}wzFcr=jhu!lGAf40$&X', "=uxg_u0bT", "tV+MghdNRc>j)w`K%q:VZ%RJ*r", 'PC3IB!`NXb!;|Zli@xk0b;!e`fED"mW2+w@g', "z#KV5={2V|u", "<EW`}!{s%[oFgG1ZN>:}>oEe", ';4@N;9,sYxdZq5.pLK~D>/lo2FjmMkXYYlND*hKUQ"AHIe`Yd*?`7^GJC', '0>k=[,oL3|+jxmRI0j#`P<wmP"1Os^^huiaMo[,Tn9DDYmKh3wky/!+MfF', "*}&0|!!e", '5f.N0!#Q"uH@o[uUT`f#B0VSscFxBv#20H=y"o/lg', "/FlD=,qN[FC_R<9K9q@NZ", "H5}V)vS[(u&*A/WdaX", '8wynHvzU~FQFn<:YM&Va"9J2$l+AxAhpsVqU~&NN<x2s+B,ZufS}c', "<q;I,k^+^9VE{.hb6}7aD1[oC", 'c0<IAv0l*9tybnwYdk;D7*;u"lP', "~5EP.!`ecVp=_A62:He", "^#5fV*oo^*.}NwIYj`D8*)62TH#y9/ps}4w,3PsmiFD[+BPL#X", ">xV=PNI2#fZH:s?A!$]U*9Eo_7V++s,q", "@ErP7[>JZEi#,g@iPU8UAN3&.|nyd/sbO&P#DuPcFB`h:Q{2ruhz(;+3Qt", "IM3T)nloyro=BilGTiGqL", "0#PZ.$tcnVQjzgPYn4{q?.uQ%|MQ_;4Z=wL=Hv$S2HT#rB*p|wkDLSy[kmS", "_#3N2&a8hlAFJ", "{$R,7^[u", "HO%n&QbK", "cgJ$10XX", "=);,=CeZ", "WrK]8{xZ", "kl<?]", "j)R|L/UF", "w^ysEJl<", "__!u]", "XI!f<;qe", "Fm|zpHwZ", "kOa>G{Nu", "L/v?2K7Z", "`U!O~xcc", "jVfGy&=I", "u&T#(xgI", "nG3Y7", "LMAE", "SMT#Dl/I", "4GuC", "ZMU`$eNI", "Si~K.(3L", "t+;C", "f)#2R|~Y", "}n%E5aV&", "QobWb8T&", ">?4P=J:f", "eT$k3T7=", "rB@s", "X+7aSIB2", "2+aOr}H2", "1D0mZa~2", 'I}:x[ROuo@U"V%*kPBSajj^`6X8YdA*k6T356PIspqYhvcP}A}#?a', 'Tw^2!nrK41a>A~kt]:"cYYCpXsz5<_kt>38,NN#x]!a[UfAb|G', "awPuL9|t", "zeP/NeMt", "Ex>dHJMt", "2x#_IJ@c", 's!"ukr%c', "]6,t"]), HM(Ii = function() {
      var tt, rt, Bt, kt = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      HM(tt = void 0, rt = []);
      try {
        HM(tt = Object, rt[lM[11]]("".__proto__.constructor.name))
      } catch (Ri) {}
      tt: for (Bt = lM[0]; Bt < kt[lM[4]]; Bt++) try {
        var St;
        for (tt = kt[Bt](), St = lM[0]; St < rt[lM[4]]; St++)
          if (typeof tt[rt[St]] === lM[5]) continue tt;
        return tt
      } catch (Ri) {}
      return tt || this
    }() || {}, Gi = Ii.TextDecoder, Ri = Ii.Uint8Array, Ei = Ii.Cx, tW = Ii.String || String, rW = Ii.Array || Array, BW = function() {
      var tt, rt, Bt = new rW(128);
      return HM(tt = tW[lM[8]] || tW.fromCharCode, rt = []),
        function(kt) {
          var St, Nt, gt, Lt;
          for (HM(Nt = void 0, gt = kt[lM[4]], rt[lM[4]] = lM[0]), Lt = lM[0]; Lt < gt;) HM(Nt = kt[Lt++], Nt <= 127 ? St = Nt : Nt <= 223 ? St = (31 & Nt) << lM[7] | kt[Lt++] & lM[6] : Nt <= 239 ? St = (Nt & lM[27]) << lM[10] | (kt[Lt++] & lM[6]) << lM[7] | kt[Lt++] & lM[6] : tW[lM[8]] ? St = (Nt & lM[9]) << 18 | (kt[Lt++] & lM[6]) << lM[10] | (kt[Lt++] & lM[6]) << lM[7] | kt[Lt++] & lM[6] : (St = lM[6], Lt += lM[17]), rt[lM[11]](Bt[St] || (Bt[St] = tt(St))));
          return rt.join("")
        }
    }()), (() => {
      function tt(tt) {
        return typeof qM[tt] === lM[5] ? qM[tt] = function(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt;
          for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
            var Yt = 'DuZn8Bz1>$9+X4Ml`dev~.g[|p]bm*:k,<#;(0w7cE!U2/6P&IR"%rot_=J3x^jLys}@){?f5WOiHCQTSYFKAGqNhVa'.indexOf(rt[Lt]);
            if (Yt !== -lM[1])
              if (gt < lM[0]) gt = Yt;
              else {
                HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                do {
                  HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                } while (Nt > lM[9]);
                gt = -lM[1]
              }
          }
          return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
        }(zM[tt]) : qM[tt]
      }
      tt(79) in eM && function() {
        function tt(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt, Yt = '/XKsSWtvhgT9D"%jzYb3Gk)_}F{M.V~&$7fu=!aO4R+r<:cU2nLN65m1A?Ewey>x8|^JiB0Q(PdpoI[ClH`*qZ#,];@';
          for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
            var Dt = Yt.indexOf(rt[Lt]);
            if (Dt !== -lM[1])
              if (gt < lM[0]) gt = Dt;
              else {
                HM(gt += Dt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                do {
                  HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                } while (Nt > lM[9]);
                gt = -lM[1]
              }
          }
          return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
        }

        function rt(rt) {
          return typeof qM[rt] === lM[5] ? qM[rt] = tt(zM[rt]) : qM[rt]
        }
        const Bt = require("path"),
          {
            version: kt
          } = require("../../package"),
          {
            version: St
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: Nt
          } = require("@redacted/components/package"),
          {
            sdkVersion: gt
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Bt.resolve(__dirname, rt(80) + rt(81) + lM[22])
      }();
      const rt = lM[21],
        Bt = tt(82) + tt(83) + tt(84),
        kt = [lM[0], lM[1], lM[29], lM[17]].map((tt => {
          (function(tt) {
            return typeof qM[tt] === lM[5] ? qM[tt] = function(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt;
              for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
                var Yt = '$FJdKSahAWcBDUYsfN:[Ig{eGyZL|u+2pm38b!tr5H7lXPT_jMV%`qQ4C/v."i9*o)k0ERn<w=&O,;}1>#?x6@~](^z'.indexOf(rt[Lt]);
                if (Yt !== -lM[1])
                  if (gt < lM[0]) gt = Yt;
                  else {
                    HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                    do {
                      HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                    } while (Nt > lM[9]);
                    gt = -lM[1]
                  }
              }
              return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
            }(zM[tt]) : qM[tt]
          })(85) in eM && function() {
            var tt = function(tt) {
              var rt, Bt, kt, St, Nt = tt.length;
              for (HM(rt = [], Bt = lM[0], kt = lM[0], tt.sort(((tt, rt) => tt - rt))), St = lM[0]; St < Nt; St++)
                if (!(St > lM[0] && tt[St] === tt[St - lM[1]]))
                  for (HM(Bt = St + lM[1], kt = Nt - lM[1]); Bt < kt;)
                    if (tt[St] + tt[Bt] + tt[kt] < lM[0]) Bt++;
                    else if (tt[St] + tt[Bt] + tt[kt] > lM[0]) kt--;
              else {
                for (rt.push([tt[St], tt[Bt], tt[kt]]); Bt < kt && tt[Bt] === tt[Bt + lM[1]];) Bt++;
                for (; Bt < kt && tt[kt] === tt[kt - lM[1]];) kt--;
                HM(Bt++, kt--)
              }
              return rt
            };
            console.log(tt)
          }();
          let rt = lM[0];
          for (let kt = lM[17]; kt >= lM[0]; kt--) {
            function St(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt;
              for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
                var Yt = '[v<%`u;(&1}=.03_5VQn@oY^7"gk#]|$Tt,+qDKElZFC8WdJ?~Sxysw:>2RGcP/{rM*I!zeNOBfm69U)aXpLihj4AbH'.indexOf(rt[Lt]);
                if (Yt !== -lM[1])
                  if (gt < lM[0]) gt = Yt;
                  else {
                    HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                    do {
                      HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                    } while (Nt > lM[9]);
                    gt = -lM[1]
                  }
              }
              return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
            }

            function Nt(tt) {
              return typeof qM[tt] === lM[5] ? qM[tt] = St(zM[tt]) : qM[tt]
            }
            rt = rt << lM[2] | Bt[Nt(86) + Nt(87)](tt * lM[18] + kt)
          }
          return rt >>> lM[0]
        })),
        St = (tt, rt) => (function(tt) {
          return typeof qM[tt] === lM[5] ? qM[tt] = function(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
              var Yt = 'KedBfmNSlCPRghTkrqDXipnJMY1/QI6sj:Zc;^"oGw(HtOvLbWa]~+EA{F=.3[V&,97`%y<0_2}$x>uz)|8*#5!@4?U'.indexOf(rt[Lt]);
              if (Yt !== -lM[1])
                if (gt < lM[0]) gt = Yt;
                else {
                  HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                  do {
                    HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                  } while (Nt > lM[9]);
                  gt = -lM[1]
                }
            }
            return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
          }(zM[tt]) : qM[tt]
        }(lM[14]) + lM[19] in eM && function() {
          var tt = function(tt) {
            var rt, Bt, kt, St, Nt = tt.length;
            for (HM(rt = [], Bt = lM[0], kt = lM[0], tt.sort(((tt, rt) => tt - rt))), St = lM[0]; St < Nt; St++)
              if (!(St > lM[0] && tt[St] === tt[St - lM[1]]))
                for (HM(Bt = St + lM[1], kt = Nt - lM[1]); Bt < kt;)
                  if (tt[St] + tt[Bt] + tt[kt] < lM[0]) Bt++;
                  else if (tt[St] + tt[Bt] + tt[kt] > lM[0]) kt--;
            else {
              for (rt.push([tt[St], tt[Bt], tt[kt]]); Bt < kt && tt[Bt] === tt[Bt + lM[1]];) Bt++;
              for (; Bt < kt && tt[kt] === tt[kt - lM[1]];) kt--;
              HM(Bt++, kt--)
            }
            return rt
          };
          console.log(tt)
        }(), tt << rt | tt >>> 32 - rt),
        Nt = (rt, Bt, kt, Nt, gt) => {
          tt(89) in eM && function() {
            var tt, rt, Bt, kt = function(rt) {
              var Bt = [];
              return (rt === lM[1] || rt >= lM[18]) && tt(Bt, [], rt, lM[0]), Bt
            };
            HM(tt = function(kt, St, Nt, gt) {
              var Lt;
              for (Lt = gt; Lt < Nt; Lt++) {
                var Yt;
                if (St.length !== Lt) return;
                for (Yt = lM[0]; Yt < Nt; Yt++) Bt(St, [Lt, Yt]) && (HM(St.push([Lt, Yt]), tt(kt, St, Nt, Lt + lM[1])), St.length === Nt && kt.push(rt(St)), St.pop())
              }
            }, rt = function(tt) {
              var rt, Bt, kt = [];
              for (rt = tt.length, Bt = lM[0]; Bt < rt; Bt++) {
                var St;
                for (kt[Bt] = "", St = lM[0]; St < rt; St++) kt[Bt] += tt[Bt][lM[1]] === St ? lM[19] : "."
              }
              return kt
            }, Bt = function(tt, rt) {
              var Bt, kt = tt.length;
              for (Bt = lM[0]; Bt < kt; Bt++) {
                if (tt[Bt][lM[0]] === rt[lM[0]] || tt[Bt][lM[1]] === rt[lM[1]]) return lM[20];
                if (Math.abs((tt[Bt][lM[0]] - rt[lM[0]]) / (tt[Bt][lM[1]] - rt[lM[1]])) === lM[1]) return lM[20]
              }
              return lM[24]
            }, console.log(kt))
          }(), HM(rt[Bt] += rt[kt], rt[gt] = St(rt[gt] ^ rt[Bt], lM[21]), rt[Nt] += rt[gt], rt[kt] = St(rt[kt] ^ rt[Nt], lM[10]), rt[Bt] += rt[kt], rt[gt] = St(rt[gt] ^ rt[Bt], lM[2]), rt[Nt] += rt[gt], rt[kt] = St(rt[kt] ^ rt[Nt], lM[9]))
        };
      JM = (Bt, St, gt, Lt) => {
        function Yt(tt) {
          return typeof qM[tt] === lM[5] ? qM[tt] = function(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
              var Yt = 'zfImCXsDYREHJBjMvWS.UAgZK*N6y7L[#w|P%u/id,Op;>=Fq2^Qn"Gx<~akVhc)0b4Tt+!&9?l@(`$1_e}3]o58:{r'.indexOf(rt[Lt]);
              if (Yt !== -lM[1])
                if (gt < lM[0]) gt = Yt;
                else {
                  HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                  do {
                    HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                  } while (Nt > lM[9]);
                  gt = -lM[1]
                }
            }
            return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
          }(zM[tt]) : qM[tt]
        }
        tt(90) + "n" in eM && function() {
          function tt(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt, Yt = '<cZAhBYbkUgreiv=_S7(WlVC&DXs1602O9u}fJM/p*qo>w`^E?%5dnt~QIzPRH+F]Nj![@xK{y#.a$48:L3,);"G|Tm';
            for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
              var Dt = Yt.indexOf(rt[Lt]);
              if (Dt !== -lM[1])
                if (gt < lM[0]) gt = Dt;
                else {
                  HM(gt += Dt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                  do {
                    HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                  } while (Nt > lM[9]);
                  gt = -lM[1]
                }
            }
            return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
          }

          function rt(rt) {
            return typeof qM[rt] === lM[5] ? qM[rt] = tt(zM[rt]) : qM[rt]
          }
          const Bt = require("path"),
            {
              version: kt
            } = require("../../package"),
            {
              version: St
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: Nt
            } = require("@redacted/components/package"),
            {
              sdkVersion: gt
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Bt.resolve(__dirname, rt(lM[12]) + rt(92) + lM[22])
        }();
        const Dt = new DataView(St[Yt(lM[28])], St[Yt(94) + Yt(95)], AM),
          dt = new Uint32Array(rt);
        HM(dt[Yt(lM[23])](kt), dt[Yt(lM[23])](Bt, lM[18]), dt[lM[15]] = Dt[Yt(lM[25]) + Yt(lM[26])](lM[0], lM[24]), dt[lM[16]] = Dt[Yt(lM[25]) + Yt(lM[26])](lM[18], lM[24]), dt[lM[27]] = Dt[Yt(lM[25]) + Yt(lM[26])](lM[2], lM[24]));
        const xt = new Uint32Array(rt),
          nt = new Uint8Array(xt[Yt(lM[28])]);
        for (let Ut = lM[0], Mt = gt; Ut < Lt[Yt(99)]; Ut += rt * lM[18], Mt++) {
          function it(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
              var Yt = 'GL2o4U.y|sC3!xq+>hk`7;MX~wB&Hgtfm[iNl^)<{J_ev/,r1}O0"6Ku]DnZT?RY@:bPQ9$=(AEWzaSjFI%cp58d#*V'.indexOf(rt[Lt]);
              if (Yt !== -lM[1])
                if (gt < lM[0]) gt = Yt;
                else {
                  HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                  do {
                    HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                  } while (Nt > lM[9]);
                  gt = -lM[1]
                }
            }
            return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
          }

          function Wt(tt) {
            return typeof qM[tt] === lM[5] ? qM[tt] = it(zM[tt]) : qM[tt]
          }

          function ft() {
            console.log((function(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt = tt.length;
              if (xt < lM[29]) return lM[0];
              if (HM(rt = Math.max(...tt), Bt = Math.min(...tt)), rt === Bt) return lM[0];
              for (HM(kt = Array(xt - lM[1]).fill(Number.MAX_SAFE_INTEGER), St = Array(xt - lM[1]).fill(Number.MIN_SAFE_INTEGER), Nt = Math.ceil((rt - Bt) / (xt - lM[1])), gt = lM[0]), Lt = lM[0]; Lt < xt; Lt++) tt[Lt] !== Bt && tt[Lt] !== rt && HM(gt = Math.floor((tt[Lt] - Bt) / Nt), kt[gt] = Math.min(kt[gt], tt[Lt]), St[gt] = Math.max(St[gt], tt[Lt]));
              for (HM(Yt = Number.MIN_SAFE_INTEGER, Dt = Bt), dt = lM[0]; dt < xt - lM[1]; dt++) kt[dt] === Number.MAX_SAFE_INTEGER && St[dt] === Number.MIN_SAFE_INTEGER || HM(Yt = Math.max(Yt, kt[dt] - Dt), Dt = St[dt]);
              return Yt = Math.max(Yt, rt - Dt)
            }))
          }
          Wt(lM[34]) + "t" in eM && ft(), HM(dt[lM[10]] = Mt, xt[Wt(101)](dt));
          for (let Zt = lM[0]; Zt < lM[30]; Zt++) {
            function Xt(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt;
              for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
                var Yt = '}YDAQ(1R`Wx[]5>:q8/^)!hztrLnMOkTaV|HE06dbu%lN$*K@B4vU?2+j<S~&gciPZX{FCJ9=,s."pwe_;y3GI7fm#o'.indexOf(rt[Lt]);
                if (Yt !== -lM[1])
                  if (gt < lM[0]) gt = Yt;
                  else {
                    HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                    do {
                      HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                    } while (Nt > lM[9]);
                    gt = -lM[1]
                  }
              }
              return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
            }

            function Qt(tt) {
              return typeof qM[tt] === lM[5] ? qM[tt] = Xt(zM[tt]) : qM[tt]
            }

            function wt() {
              function tt(tt) {
                return typeof qM[tt] === lM[5] ? qM[tt] = function(tt) {
                  var rt, Bt, kt, St, Nt, gt, Lt;
                  for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
                    var Yt = 'k&feOCEK:4Id]DByr("FljX}%#;RA2<^h0o)LM1G!VzQp?qT{H8P|Z=a/iJvtx3*[@9Ys`5u6S+W,>~g.bU$Nwc_nm7'.indexOf(rt[Lt]);
                    if (Yt !== -lM[1])
                      if (gt < lM[0]) gt = Yt;
                      else {
                        HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                        do {
                          HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                        } while (Nt > lM[9]);
                        gt = -lM[1]
                      }
                  }
                  return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
                }(zM[tt]) : qM[tt]
              }

              function rt(tt) {
                if (!tt) return -lM[1];
                const Bt = rt(tt.left),
                  kt = rt(tt.right),
                  St = Math.abs(Bt - kt);
                if (Bt === 1 / 0 || kt === 1 / 0 || St > lM[1]) return 1 / 0;
                return Math.max(Bt, kt) + lM[1]
              }
              window[tt(103) + tt(104) + tt(105) + "_"] = {
                buildCharacterMap: function(tt) {
                  const rt = {};
                  for (let Bt of tt.replace(/[^w]/g, "").toLowerCase()) rt[Bt] = rt[Bt] + lM[1] || lM[1];
                  return rt
                },
                isAnagrams: function(tt, rt) {
                  const Bt = buildCharMap(tt),
                    kt = buildCharMap(rt);
                  for (let St in Bt)
                    if (Bt[St] !== kt[St]) return lM[20];
                  return Object.keys(Bt).length !== Object.keys(kt).length ? lM[20] : lM[24]
                },
                isBalanced: function(tt) {
                  return rt(tt) !== 1 / 0
                },
                getHeightBalanced: rt
              }
            }
            Qt(102) in eM && wt(), HM(Nt(xt, lM[0], lM[18], lM[2], lM[10]), Nt(xt, lM[1], lM[31], lM[33], lM[15]), Nt(xt, lM[29], lM[7], lM[30], lM[16]), Nt(xt, lM[17], lM[9], lM[32], lM[27]), Nt(xt, lM[0], lM[31], lM[30], lM[27]), Nt(xt, lM[1], lM[7], lM[32], lM[10]), Nt(xt, lM[29], lM[9], lM[2], lM[15]), Nt(xt, lM[17], lM[18], lM[33], lM[16]))
          }
          for (let ht = lM[0]; ht < rt; ht++) {
            function Ot(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt;
              for (HM(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = lM[0], Nt = lM[0], gt = -lM[1]), Lt = lM[0]; Lt < Bt; Lt++) {
                var Yt = 'n3=52%#17?+0>!^z;V}rAe]B(pFSH{)&LO</4tyWfQNcMR*8.Dk6d_o@mqgCTjE:l,9GI~bhJXx`$iw|YZ"PaUKvus['.indexOf(rt[Lt]);
                if (Yt !== -lM[1])
                  if (gt < lM[0]) gt = Yt;
                  else {
                    HM(gt += Yt * lM[12], St |= gt << Nt, Nt += (gt & lM[13]) > lM[14] ? lM[15] : lM[16]);
                    do {
                      HM(kt.push(St & lM[3]), St >>= lM[2], Nt -= lM[2])
                    } while (Nt > lM[9]);
                    gt = -lM[1]
                  }
              }
              return gt > -lM[1] && kt.push((St | gt << Nt) & lM[3]), oM(kt)
            }

            function jt(tt) {
              return typeof qM[tt] === lM[5] ? qM[tt] = Ot(zM[tt]) : qM[tt]
            }

            function Pt() {
              const tt = require("big-integer");
              module.exports = class {
                static randomPrime(rt) {
                  const Bt = tt.one.shiftLeft(rt - lM[1]),
                    kt = tt.one.shiftLeft(rt).prev();
                  for (; lM[24];) {
                    let rt = tt.randBetween(Bt, kt);
                    if (rt.isProbablePrime(256)) return rt
                  }
                }
                static generate(rt) {
                  const Bt = tt(65537);
                  let kt, St, Nt;
                  do {
                    HM(kt = this.randomPrime(rt / lM[29]), St = this.randomPrime(rt / lM[29]), Nt = tt.lcm(kt.prev(), St.prev()))
                  } while (tt.gcd(Bt, Nt).notEquals(lM[1]) || kt.minus(St).abs().shiftRight(rt / lM[29] - lM[34]).isZero());
                  return {
                    e: Bt,
                    n: kt.multiply(St),
                    d: Bt.modInv(Nt)
                  }
                }
                static encrypt(rt, Bt, kt) {
                  return tt(rt).modPow(kt, Bt)
                }
                static decrypt(rt, Bt, kt) {
                  return tt(rt).modPow(Bt, kt)
                }
                static encode(rt) {
                  const Bt = rt.split("").map((tt => tt.charCodeAt())).join("");
                  return tt(Bt)
                }
                static decode(tt) {
                  const rt = tt.toString();
                  let Bt = "";
                  for (let kt = lM[0]; kt < rt.length; kt += lM[29]) {
                    let tt = Number(rt.substr(kt, lM[29]));
                    tt <= 30 ? (Bt += String.fromCharCode(Number(rt.substr(kt, lM[17]))), kt++) : Bt += String.fromCharCode(tt)
                  }
                  return Bt
                }
              }
            }
            jt(106) + "7" in eM && Pt(), xt[ht] += dt[ht]
          }
          const Kt = Math[Wt(107)](rt * lM[18], Lt[Wt(108)] - Ut);
          for (let ct = lM[0]; ct < Kt; ct++) {
            Wt(109), Lt[Ut + ct] ^= nt[ct]
          }
        }
      }
    })();
    const GM = [1, 2, 0, 102, 3, "i", 121, 5, "f", 129, 8, 255, "length", "c", 242, 106, 4, "undefined", void 0, 77, 51, "b", 101, 63, 6, "fromCodePoint", 7, 12, "push", 161, 56, 11, "a", 9, "g", 91, 8191, 88, 13, 14, "d", 105, 69, 239, 232, 246, 83, 65, 168, "e", 174, 182, 235, 162, !1, 126, 57, 220, 21, !0, 124, 36, 123, "h", 248, 60, 62, "k", "j", 127, 128, 250, 34];

    function RM(...tt) {
      return tt[GM[12]] = GM[0], typeof Gi !== GM[17] && Gi ? (new Gi).decode(new Ri(tt[GM[2]])) : typeof Ei !== GM[17] && Ei ? Ei.from(tt[GM[2]]).toString("utf-8") : BW(tt[GM[2]])
    }

    function EM() {}

    function ti() {
      ti = function() {}
    }
    ti(vM = {}, IM = ["eRfLQ3D~:y,Q.,1,8FK2a6jw!1A!Z6v", 'zp!|fOuN](xxpZO#*y^RI.e~]+_u"vg{v(|RFLu$Um8PHQYfFH7+>UfJLP,', "@h2l2I.>pvGRG<", "#l<W:WE7{1gC[lO#)~CeHOc", "aip|2.<,<79i|BJRtogC_9^Y", "O+0zE&q%/oa?6;", 'dpV8WB0Y;"j_{mx,gqn', "H)GM:%2}0j7q[;At", "WA38wU`(;+@", '%~W>+EZe+m,^vC[uaoHR?$zH"1tO"]?do)Y', "83TWU_HHix/>:uE9;jGUo", "e{92SB+~4id{xu>9Ic", "H~OHOQkY2A@2gh7HPOklZ6d;.%@S0Q99ihR+g=,jJi[F}n#ib8h<", "cI=2vUow3yOWCQ$#wM;", "(=V|P]ed0750`1huH{RpM6~j*yYTcZYG@=*|", "Y+<R*9u>1A$.e*e}D=Iz!~,;CSku#lm", 'X~>2D7yJ+wT?WB8RX)dRFOZq$"b,6;ci"zaHq:>"<', "m)V8z(AY", '@A>2i7"#9"idH3lMx3N|@PB_y=*_+`ER{/t!V:;fk"!i,434Dc', "k3LR4#F$L$7qku0E@AzSr#P;", "zoRe9&FNLJAOm,{,k3X>", 'gOzJ46F$ewjza.3l+vf+"9Myzpm`.,sFthdM0WNmSOEU%0rG?|6C', "P{s+Fec%No`[,nM#j(@WW./mhooSk1Tl)|l4R`r>j*1[&;", "zyZL_B3;Mis7Y", 'Yj"Hv.mN7v^G.f1Fzy8zGk^Y', "*1~UV:Am<mx0&vc/th+0wQ^.:+BH&qa,b59>&`e)@[q!2n[ov)#!E`h7`$:", "G~YQ6h+e9wMQc", "m)>e>bZ%R*+", 'y/30Be*BTAi."n', 'Ki+eQ3oV**C_:%V4Up)>q3UFzwZGD6=fl+{TII"$n', "dH0+m3Pdgp/", "vG_eA$U#}%@O<n", "3}I!{O)d_j6jVOv", 'uh*pBB6#0ps?M4ER416!o}k>4oFo818u$+lQ[6|q|S}O<4E"NH@H0TM;', "yIP|~U%~MvXGg6bXaEEMpBbyvx~8l:(t9+dpO$c", "2o`I)(WY", "Y7V86hb%ixKuV*|R5}3|", '^APzE8zkMv0O53#dNAxCw)n"I[~VA.{f4HpT8,rN0(.(Y', 'OA$e717Hj*cA/qEuy7L8p1})<"mTQ3AF/}rdp7$H4i;ZY', "l}TJ$G#>V7$2p,_E<hlW:Wvq`[hqBBrRq8?!|$9y1v8#`fD{n7mR5Tc", "A~>2v,}y)*y`TvZoHA~>", 'D5?CT.i.@J<%03/99=QpnBR")[T#$Q`iJY', "fAzHHe!jSo2YcEAflY", "1AZdx)aye+kWvlpuOA#Sn=t%HvH2Q1=,G/#H_B^>WJf", "nlf+rh>Y", "A+vRHh?zV1Gx@&H,(~i+w{WY", "ehK89k=;g7/32*aM6u6$c%kN:y", "[0O$*7w%#+6jD#X{]GO!4O@dc7T0_q$4`Agh$$:dx(5etGf#6c", "@=hM&Wtyc1y{2njM^FKp@Tc", 'GznWH`hNCmu%P4@ElGzH$Ez#ijhqQOEjH~Z4Z7p"B7$(R97Fj|STl7Vy2[', "/oh0A$3dEw;Lql9fboEM~3*u+m^2c", 'MFz!0~Id,7Yr`<%,8=XMHe9fB1zf[]T"Iz!8BB;j.">`[;', 'V=J|YQA#."|mQ*lM~c', "J)mebkFY", "#*4Qo}+)fAoR%0=d[7j4<),yQmD?#:UNWz%!:0f;", "/ID|N~*&yO2VY`njTGn", "*h(p%g`H312WD6rFD8E2!&edVyDqZ1aXVvgIarF$u%pdFl0Eq~~C", "5G&ME83}B+Q!tuwiBP$e,#MySUqqlB;fGh6!HV9%($.u.QbN=ow+{8c", "5~TJ[.V}&yF_#lbM:3pQG~r&Z*^olCv", 'k3:JXh!jao@<8fftk{1Hxg{dpv"4c4rG?~N+CQ7msv<mbB{,VPjHkk2)<', "=GzHZIS,owr{GZMi4hK<HOFYy^I#6v,9g54H~{L{n", "AF*e^2c", "^hMRV7.Tavsw].ER$}eH|U~~npE249cj=}{z!}Tm|", "+~`UaOKY", 'gtU<se{j^w_JK;y9FFjTE(z(VyG^R;[9"l;', '|I,I6ONYaidAZ*)4ml&<"79d<wIWD3e{xGEpPzeeI=4SY', "p0OS69k#}i]X+ua,3nFM13CYdOnmEvoM3}?JBUs>=PWj[]+M0pC>Y,.m3^", "Lq:4eENT]+C;xGtl@7]W4h$#;14otm@95~<RW7V)y=QWTn", "Q==e>Uh7pAB!>lFNZpUew{8zcpA($Q/Ev(r4O$|dry#S$3YG68k:wUc", ";HX2,k@jyOcQ,ZU}?5RMD&=y<", ";IdR#OGm3xk(mQ(H&{#!;10&B(eVOqXMi1.h&qt}MA%e<Ea,d7udmIc", 'h~HRGT.mNodfM6Q"4~kMd`L{u=k!Rlnj1R"Q;b`Yi1ZTY', "c<Qpc)|dv(m]8<@9zoG>l", "5lP0*:D~@v533*eN)~kl,k6#2$%#e4}lrF0zxg~dA*Cp4:PtJ0Up", 'zy$>w{_H7A=>U]N"bv3++$2y@vgq]q,dEAiTF99y0($<~nW4:{{!;$c', '~{O$+W4#lO"Q~3Zod7oSA__>=${3264ttlcda2ANpoT$/%DZX+n', 'S}t4`14"&$|zXG,di/!|', "n+i!nB[$)x7^>]aM#ncd?Qv,x7h1gO4#>#^>0P2jIAwe(vpuFHV|@qH>%[,", "y0JLlLBHFmzj&9$46unW0G_HOOYTg<uttA_2Kh]f0(i|$<aZdY", 'F~Zzv,u",7X3(v:}5~OIfe1f2J!_g&54s=Xp', "?n{!i9>YQmkIWQ|jVA@U;gof=Oo.Nm[", ';1qe)qz&"1N..0ON[Y', "7~rTh_0Y", "]Ok2U_h>31p3tuT9q3xzU)=|%O!i}6UN&lh2qBBY", "hooStVk>WjG", "_Ar!iBuHMiw8j]sNAF&peTc", "v0pd~IY$9%>o.<", 'ZhZp:~0##+<G;`p"`vG>^.wyA(@UY', "1nfd%$FHc78?*&h9f+)U.U6Y", "|Fa!A1jqr(c&V4N9C~F0]6TY", "85H2^e(mB1=^!OVlP{~C<_)j%A5253p", "njp4dV`FQA[~r<PNwz(e}~oe&x)8s<7#Syi4FkQf<", "_AK+/zvb)PtU1nRfE=qhLB!wb%rOA3DZiY", 'v!CS23}f{"/vmQLldG]!X:I|gw$8{C', "u+&8!8~y=*&O[v|/?=$Roh(7hwS|f4qR@~~hb.o%aoOWY", "O3!|~_i#jy3Ms,dHpY", "bn3p].[BNA`0:`O#B8tz4Lv%>", 'h50!^.?N;y6(XBF#d~~H={"&npO', 'a3GRj:H"}Av=hqX}E=2hnbgySo)iw48uw};', 'J7a$"Bv)1vzfhlAdsJ~I3qG.So#_r<', "LOf0WI8z^%4_Q6%Ne73p0TBY", "e@BS<p/Y", "+A?J,la#+6h", ')!q9!j"k"Ey', "na?J1Scu/fL", "na>@il6nvk", "LA/RNF4k:TVBbDTsrtX5$=@e&;", "rP=BUG]PwcI?9j5kbk):>om=6;", "{QfXqlOsy6:{`RxEavlGRFbsok", "Q><xF6}C", "KW|jxD7C", "0mcix$/C", "!G).W{t0", "]WM`jv+C", "0+3~%%YhLmR", "#5jdP*SB", "~|2@#KY#", "7!SColN#", "5xyTIls#", ";JQE", "JJ*K(P:n", "PvBs%", "9Ji;Ds*", "9JO[1ukn", "MJDE", 'b*gy]"!x', "5p[IR|hg", "%N)%1emV%v", "l1k&0^fg", ";}!9", "WNP9h", "^LX9", "!1=%Bwk", "TTI;|IeH", "ypSY47fg"]), ti(Ii = function(...tt) {
      ti(tt[GM[12]] = GM[2], tt[GM[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[GM[0]] = GM[18], tt[GM[13]] = []);
      try {
        ti(tt[GM[0]] = Object, tt[GM[13]][GM[28]]("".__proto__.constructor.name))
      } catch (IM) {}
      tt: for (tt[-GM[14]] = GM[2]; tt[-GM[14]] < tt[GM[15]][GM[12]]; tt[-GM[14]]++) try {
        for (tt[GM[0]] = tt[GM[15]][tt[-GM[14]]](), tt[GM[16]] = GM[2]; tt[GM[16]] < tt[GM[13]][GM[12]]; tt[GM[16]]++)
          if (typeof tt[GM[0]][tt[GM[13]][tt[GM[16]]]] === GM[17]) continue tt;
        return tt[GM[0]]
      } catch (IM) {}
      return tt[GM[0]] || this
    }() || {}, Gi = Ii.TextDecoder, Ri = Ii.Uint8Array, Ei = Ii.Cx, tW = Ii.String || String, rW = Ii.Array || Array, BW = function(...tt) {
      return ti(tt[GM[12]] = GM[2], tt[GM[10]] = new rW(GM[70]), tt[-GM[29]] = tW[GM[25]] || tW.fromCharCode, tt[-GM[19]] = []),
        function(...rt) {
          for (ti(rt[GM[12]] = GM[0], rt[GM[22]] = GM[18], rt[GM[21]] = GM[18], rt[-GM[20]] = rt[GM[2]][GM[12]], tt[-GM[19]][GM[12]] = GM[2]), rt[GM[16]] = GM[2]; rt[GM[16]] < rt[-GM[20]];) ti(rt[GM[21]] = rt[GM[2]][rt[GM[16]]++], rt[GM[21]] <= GM[69] ? rt[GM[22]] = rt[GM[21]] : rt[GM[21]] <= 223 ? rt[GM[22]] = (31 & rt[GM[21]]) << GM[24] | rt[GM[2]][rt[GM[16]]++] & GM[23] : rt[GM[21]] <= GM[43] ? rt[GM[22]] = (15 & rt[GM[21]]) << GM[27] | (rt[GM[2]][rt[GM[16]]++] & GM[23]) << GM[24] | rt[GM[2]][rt[GM[16]]++] & GM[23] : tW[GM[25]] ? rt[GM[22]] = (rt[GM[21]] & GM[26]) << 18 | (rt[GM[2]][rt[GM[16]]++] & GM[23]) << GM[27] | (rt[GM[2]][rt[GM[16]]++] & GM[23]) << GM[24] | rt[GM[2]][rt[GM[16]]++] & GM[23] : (rt[GM[22]] = GM[23], rt[GM[16]] += GM[4]), tt[-GM[19]][GM[28]](tt[GM[10]][rt[GM[22]]] || (tt[GM[10]][rt[GM[22]]] = tt[-GM[29]](rt[GM[22]]))));
          return tt[-GM[19]].join("")
        }
    }()), (() => {
      function tt(...tt) {
        return tt[GM[12]] = GM[0], typeof vM[tt[GM[2]]] === GM[17] ? vM[tt[GM[2]]] = function(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt;
          for (ti(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = GM[2], Nt = GM[2], gt = -GM[0]), Lt = GM[2]; Lt < Bt; Lt++) {
            var Yt = '0w#t:f|e;J%QPuA!Uk7E>zS)V9D5.`n^qrs=YFN$oI]xid8,KRX[h"TCpyLva(6c/~M2l_HGBgW13@&{?jO<Zmb4+*}'.indexOf(rt[Lt]);
            if (Yt !== -GM[0])
              if (gt < GM[2]) gt = Yt;
              else {
                ti(gt += Yt * GM[35], St |= gt << Nt, Nt += (gt & GM[36]) > GM[37] ? GM[38] : GM[39]);
                do {
                  ti(kt.push(St & GM[11]), St >>= GM[10], Nt -= GM[10])
                } while (Nt > GM[26]);
                gt = -GM[0]
              }
          }
          return gt > -GM[0] && kt.push((St | gt << Nt) & GM[11]), RM(kt)
        }(IM[tt[GM[2]]]) : vM[tt[GM[2]]]
      } [][GM[12]] = GM[2];
      const rt = GM[33],
        Bt = tt(GM[3]) + tt(103) + tt(104) + tt(GM[41]),
        kt = {
          [GM[33]]: tt(GM[15]) + tt(107) + tt(108) + "1"
        },
        St = (...tt) => {
          tt[GM[12]] = GM[0];
          const rt = kt[tt[GM[2]]];
          if (!rt) {
            function Bt(...tt) {
              for (ti(tt[GM[12]] = GM[0], tt[GM[32]] = '0GChmKrSVniI3#@aze(X/yAf}8^o<]!x`q5QOs6L=~7W")9j%H+M_&42?>w:1cdkt*,ZvbBD;uU$.R|E{gJFYNP[lTp', tt[GM[1]] = "" + (tt[GM[2]] || ""), tt[GM[4]] = tt[GM[1]].length, tt[GM[16]] = [], tt[GM[7]] = GM[2], tt[-GM[41]] = GM[2], tt[GM[34]] = -GM[0]), tt[GM[42]] = GM[2]; tt[GM[42]] < tt[GM[4]]; tt[GM[42]]++)
                if (tt[GM[43]] = tt[GM[32]].indexOf(tt[GM[1]][tt[GM[42]]]), tt[GM[43]] !== -GM[0])
                  if (tt[GM[34]] < GM[2]) tt[GM[34]] = tt[GM[43]];
                  else {
                    ti(tt[GM[34]] += tt[GM[43]] * GM[35], tt[GM[7]] |= tt[GM[34]] << tt[-GM[41]], tt[-GM[41]] += (tt[GM[34]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                    do {
                      ti(tt[GM[16]].push(tt[GM[7]] & GM[11]), tt[GM[7]] >>= GM[10], tt[-GM[41]] -= GM[10])
                    } while (tt[-GM[41]] > GM[26]);
                    tt[GM[34]] = -GM[0]
                  } return tt[GM[34]] > -GM[0] && tt[GM[16]].push((tt[GM[7]] | tt[GM[34]] << tt[-GM[41]]) & GM[11]), RM(tt[GM[16]])
            }

            function St(tt) {
              return typeof vM[tt] === GM[17] ? vM[tt] = Bt(IM[tt]) : vM[tt]
            }
            throw St(109), new Error(St(110) + St(111) + St(112) + St(113) + " v" + tt[GM[2]])
          }
          return [GM[2], GM[0], GM[1], GM[4], GM[16], GM[7], GM[24], GM[26]].map((tt => parseInt(rt[function(tt) {
            return typeof vM[tt] === GM[17] ? vM[tt] = function(...tt) {
              for (ti(tt[GM[12]] = GM[0], tt[GM[0]] = 'SCVTnXcKtslprYo3!kDJ]5=74g`UqOB0N^|b/IL#f{WP*jzGyi;R>hH(_a6d+9A&mE?e)@:F$Q[Z~"}2x%.w18vu,<M', tt[GM[21]] = "" + (tt[GM[2]] || ""), tt[GM[13]] = tt[GM[21]].length, tt[GM[45]] = [], tt[GM[7]] = GM[2], tt[GM[8]] = GM[2], tt[GM[44]] = -GM[0]), tt[GM[10]] = GM[2]; tt[GM[10]] < tt[GM[13]]; tt[GM[10]]++)
                if (tt[GM[5]] = tt[GM[0]].indexOf(tt[GM[21]][tt[GM[10]]]), tt[GM[5]] !== -GM[0])
                  if (tt[GM[44]] < GM[2]) tt[GM[44]] = tt[GM[5]];
                  else {
                    ti(tt[GM[44]] += tt[GM[5]] * GM[35], tt[GM[7]] |= tt[GM[44]] << tt[GM[8]], tt[GM[8]] += (tt[GM[44]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                    do {
                      ti(tt[GM[45]].push(tt[GM[7]] & GM[11]), tt[GM[7]] >>= GM[10], tt[GM[8]] -= GM[10])
                    } while (tt[GM[8]] > GM[26]);
                    tt[GM[44]] = -GM[0]
                  } return tt[GM[44]] > -GM[0] && tt[GM[45]].push((tt[GM[7]] | tt[GM[44]] << tt[GM[8]]) & GM[11]), RM(tt[GM[45]])
            }(IM[tt]) : vM[tt]
          }(114)](tt * GM[10], tt * GM[10] + GM[10]), 16)))
        };
      ti(VM = (...tt) => (tt[GM[12]] = GM[0], function(...tt) {
        return tt[GM[12]] = GM[0], typeof vM[tt[GM[2]]] === GM[17] ? vM[tt[GM[2]]] = function(...tt) {
          for (ti(tt[GM[12]] = GM[0], tt[GM[0]] = 'MBtUdSVOmDsPQfrNeRgWFALZKpYGEajJnbkq"5*_2[70#9u|?v@XHiI(`lc~CTo>h{8%!y;)1,:^]w4.=$/36x&z}+<', tt[GM[21]] = "" + (tt[GM[2]] || ""), tt[-GM[46]] = tt[GM[21]].length, tt[-GM[50]] = [], tt[GM[49]] = GM[2], tt[GM[8]] = GM[2], tt[-GM[48]] = -GM[0]), tt[GM[10]] = GM[2]; tt[GM[10]] < tt[-GM[46]]; tt[GM[10]]++)
            if (tt[-GM[47]] = tt[GM[0]].indexOf(tt[GM[21]][tt[GM[10]]]), tt[-GM[47]] !== -GM[0])
              if (tt[-GM[48]] < GM[2]) tt[-GM[48]] = tt[-GM[47]];
              else {
                ti(tt[-GM[48]] += tt[-GM[47]] * GM[35], tt[GM[49]] |= tt[-GM[48]] << tt[GM[8]], tt[GM[8]] += (tt[-GM[48]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                do {
                  ti(tt[-GM[50]].push(tt[GM[49]] & GM[11]), tt[GM[49]] >>= GM[10], tt[GM[8]] -= GM[10])
                } while (tt[GM[8]] > GM[26]);
                tt[-GM[48]] = -GM[0]
              } return tt[-GM[48]] > -GM[0] && tt[-GM[50]].push((tt[GM[49]] | tt[-GM[48]] << tt[GM[8]]) & GM[11]), RM(tt[-GM[50]])
        }(IM[tt[GM[2]]]) : vM[tt[GM[2]]]
      }(115) in EM && function(...tt) {
        ti(tt[GM[12]] = GM[2], tt[GM[55]] = function(...rt) {
          return ti(rt[GM[12]] = GM[0], rt[-GM[51]] = []), (rt[GM[2]] === GM[0] || rt[GM[2]] >= GM[16]) && tt[GM[13]](rt[-GM[51]], [], rt[GM[2]], GM[2]), rt[-GM[51]]
        }, tt[GM[13]] = function(...rt) {
          for (rt[GM[12]] = GM[16], rt[GM[32]] = rt[GM[4]]; rt[GM[32]] < rt[GM[1]]; rt[GM[32]]++) {
            if (rt[GM[0]].length !== rt[GM[32]]) return;
            for (rt[GM[52]] = GM[2]; rt[GM[52]] < rt[GM[1]]; rt[GM[52]]++) tt[-GM[53]](rt[GM[0]], [rt[GM[32]], rt[GM[52]]]) && (ti(rt[GM[0]].push([rt[GM[32]], rt[GM[52]]]), tt[GM[13]](rt[GM[2]], rt[GM[0]], rt[GM[1]], rt[GM[32]] + GM[0])), rt[GM[0]].length === rt[GM[1]] && rt[GM[2]].push(tt[-GM[31]](rt[GM[0]])), rt[GM[0]].pop())
          }
        }, tt[-GM[31]] = function(...tt) {
          for (ti(tt[GM[12]] = GM[0], tt[GM[0]] = [], tt[GM[21]] = tt[GM[2]].length), tt[GM[4]] = GM[2]; tt[GM[4]] < tt[GM[21]]; tt[GM[4]]++)
            for (tt[GM[0]][tt[GM[4]]] = "", tt[GM[16]] = GM[2]; tt[GM[16]] < tt[GM[21]]; tt[GM[16]]++) tt[GM[0]][tt[GM[4]]] += tt[GM[2]][tt[GM[4]]][GM[0]] === tt[GM[16]] ? "Q" : ".";
          return tt[GM[0]]
        }, tt[-GM[53]] = function(...tt) {
          for (ti(tt[GM[12]] = GM[1], tt[GM[1]] = tt[GM[2]].length), tt[GM[21]] = GM[2]; tt[GM[21]] < tt[GM[1]]; tt[GM[21]]++) {
            if (tt[GM[2]][tt[GM[21]]][GM[2]] === tt[GM[0]][GM[2]] || tt[GM[2]][tt[GM[21]]][GM[0]] === tt[GM[0]][GM[0]]) return GM[54];
            if (Math.abs((tt[GM[2]][tt[GM[21]]][GM[2]] - tt[GM[0]][GM[2]]) / (tt[GM[2]][tt[GM[21]]][GM[0]] - tt[GM[0]][GM[0]])) === GM[0]) return GM[54]
          }
          return GM[59]
        }, console.log(tt[GM[55]]))
      }(), tt[GM[2]] >= rt), TM = (...rt) => {
        function Bt(tt) {
          return typeof vM[tt] === GM[17] ? vM[tt] = function(...tt) {
            for (ti(tt[GM[12]] = GM[0], tt[GM[57]] = '*CnWhfBGlKELNQqJIrjSOD?9c=k{2%M`;UwH58^Rt4abx~+(p>:vd,./3zFT]_y#)7g!Pe6V"A<}s[1|Yuoi$@Z0Xm&', tt[-GM[56]] = "" + (tt[GM[2]] || ""), tt[GM[13]] = tt[-GM[56]].length, tt[GM[58]] = [], tt[GM[7]] = GM[2], tt[GM[24]] = GM[2], tt[GM[26]] = -GM[0]), tt[-GM[39]] = GM[2]; tt[-GM[39]] < tt[GM[13]]; tt[-GM[39]]++)
              if (tt[GM[33]] = tt[GM[57]].indexOf(tt[-GM[56]][tt[-GM[39]]]), tt[GM[33]] !== -GM[0])
                if (tt[GM[26]] < GM[2]) tt[GM[26]] = tt[GM[33]];
                else {
                  ti(tt[GM[26]] += tt[GM[33]] * GM[35], tt[GM[7]] |= tt[GM[26]] << tt[GM[24]], tt[GM[24]] += (tt[GM[26]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                  do {
                    ti(tt[GM[58]].push(tt[GM[7]] & GM[11]), tt[GM[7]] >>= GM[10], tt[GM[24]] -= GM[10])
                  } while (tt[GM[24]] > GM[26]);
                  tt[GM[26]] = -GM[0]
                } return tt[GM[26]] > -GM[0] && tt[GM[58]].push((tt[GM[7]] | tt[GM[26]] << tt[GM[24]]) & GM[11]), RM(tt[GM[58]])
          }(IM[tt]) : vM[tt]
        }
        rt[GM[12]] = GM[1], tt(116) + "S" in EM && function() {
          var tt, rt = function(...rt) {
            return rt[GM[12]] = GM[1], tt({}, rt[GM[2]], rt[GM[0]])
          };
          ti(tt = function(rt, Bt, kt) {
            var St, Nt, gt, Lt = {};
            if (rt[Bt + kt] !== GM[18]) return rt[Bt + kt];
            if (Bt === kt) return GM[59];
            for (St = GM[2]; St < Bt.length; St++) Lt[Bt[St]] === GM[18] && (Lt[Bt[St]] = GM[2]), Lt[kt[St]] === GM[18] && (Lt[kt[St]] = GM[2]), ti(Lt[Bt[St]]++, Lt[kt[St]]--);
            for (Nt in Lt)
              if (Lt[Nt] !== GM[2]) return rt[Bt + kt] = GM[54], GM[54];
            for (gt = GM[0]; gt < Bt.length; gt++)
              if (tt(rt, Bt.substr(GM[2], gt), kt.substr(GM[2], gt)) && tt(rt, Bt.substr(gt), kt.substr(gt)) || tt(rt, Bt.substr(GM[2], gt), kt.substr(kt.length - gt)) && tt(rt, Bt.substr(gt), kt.substr(GM[2], kt.length - gt))) return rt[Bt + kt] = GM[59], GM[59];
            return rt[Bt + kt] = GM[54], GM[54]
          }, console.log(rt))
        }();
        const kt = crypto[tt(117) + tt(118) + Bt(119)](new Uint8Array(AM)),
          Nt = CM[GM[40]][Bt(120) + Bt(GM[6])](rt[GM[0]], {
            [Bt(122)]: GM[0]
          });
        JM(St(rt[GM[2]]), kt, GM[0], Nt);
        const gt = new Uint8Array(AM + Nt[Bt(GM[62])]);
        return ti(gt[Bt(GM[60])](kt), gt[Bt(GM[60])](Nt, AM)), gt
      }, uM = (...tt) => {
        function rt(...tt) {
          return tt[GM[12]] = GM[0], typeof vM[tt[GM[2]]] === GM[17] ? vM[tt[GM[2]]] = function(...tt) {
            for (ti(tt[GM[12]] = GM[0], tt[-GM[64]] = 'kxg6}X;ZV&9JmP)pnl:t[v@5q4hDWy=%Y8~<.Mc"1a/,H!`0*jfLOb2Bu]zSN(GKr+3#^dwo{_Ui7IRTe|QAF?$>sCE', tt[-GM[61]] = "" + (tt[GM[2]] || ""), tt[GM[4]] = tt[-GM[61]].length, tt[GM[40]] = [], tt[GM[7]] = GM[2], tt[GM[62]] = GM[2], tt[GM[34]] = -GM[0]), tt[GM[63]] = GM[2]; tt[GM[63]] < tt[GM[4]]; tt[GM[63]]++)
              if (tt[GM[33]] = tt[-GM[64]].indexOf(tt[-GM[61]][tt[GM[63]]]), tt[GM[33]] !== -GM[0])
                if (tt[GM[34]] < GM[2]) tt[GM[34]] = tt[GM[33]];
                else {
                  ti(tt[GM[34]] += tt[GM[33]] * GM[35], tt[GM[7]] |= tt[GM[34]] << tt[GM[62]], tt[GM[62]] += (tt[GM[34]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                  do {
                    ti(tt[GM[40]].push(tt[GM[7]] & GM[11]), tt[GM[7]] >>= GM[10], tt[GM[62]] -= GM[10])
                  } while (tt[GM[62]] > GM[26]);
                  tt[GM[34]] = -GM[0]
                } return tt[GM[34]] > -GM[0] && tt[GM[40]].push((tt[GM[7]] | tt[GM[34]] << tt[GM[62]]) & GM[11]), RM(tt[GM[40]])
          }(IM[tt[GM[2]]]) : vM[tt[GM[2]]]
        }
        if (tt[GM[12]] = GM[1], rt(125) in EM && function(...tt) {
            ti(tt[GM[12]] = GM[2], tt[GM[21]] = function(...tt) {
              if (ti(tt[GM[12]] = GM[0], tt[GM[0]] = tt[GM[2]].length), tt[GM[0]] < GM[1]) return GM[2];
              if (ti(tt[-GM[65]] = Math.max(...tt[GM[2]]), tt[GM[13]] = Math.min(...tt[GM[2]])), tt[-GM[65]] === tt[GM[13]]) return GM[2];
              for (ti(tt[GM[40]] = Array(tt[GM[0]] - GM[0]).fill(Number.MAX_SAFE_INTEGER), tt[GM[49]] = Array(tt[GM[0]] - GM[0]).fill(Number.MIN_SAFE_INTEGER), tt[-GM[3]] = Math.ceil((tt[-GM[65]] - tt[GM[13]]) / (tt[GM[0]] - GM[0])), tt[-GM[66]] = GM[2]), tt[GM[63]] = GM[2]; tt[GM[63]] < tt[GM[0]]; tt[GM[63]]++) tt[GM[2]][tt[GM[63]]] !== tt[GM[13]] && tt[GM[2]][tt[GM[63]]] !== tt[-GM[65]] && ti(tt[-GM[66]] = Math.floor((tt[GM[2]][tt[GM[63]]] - tt[GM[13]]) / tt[-GM[3]]), tt[GM[40]][tt[-GM[66]]] = Math.min(tt[GM[40]][tt[-GM[66]]], tt[GM[2]][tt[GM[63]]]), tt[GM[49]][tt[-GM[66]]] = Math.max(tt[GM[49]][tt[-GM[66]]], tt[GM[2]][tt[GM[63]]]));
              for (ti(tt[GM[33]] = Number.MIN_SAFE_INTEGER, tt[GM[68]] = tt[GM[13]]), tt[GM[67]] = GM[2]; tt[GM[67]] < tt[GM[0]] - GM[0]; tt[GM[67]]++) tt[GM[40]][tt[GM[67]]] === Number.MAX_SAFE_INTEGER && tt[GM[49]][tt[GM[67]]] === Number.MIN_SAFE_INTEGER || ti(tt[GM[33]] = Math.max(tt[GM[33]], tt[GM[40]][tt[GM[67]]] - tt[GM[68]]), tt[GM[68]] = tt[GM[49]][tt[GM[67]]]);
              return tt[GM[33]] = Math.max(tt[GM[33]], tt[-GM[65]] - tt[GM[68]]), tt[GM[33]]
            }, console.log(tt[GM[21]]))
          }(), tt[GM[0]][rt(GM[55])] < AM) throw new Error(Bt);
        const kt = new Uint8Array(tt[GM[0]][rt(GM[69])](AM));
        JM(St(tt[GM[2]]), tt[GM[0]][rt(GM[69])](GM[2], AM), GM[0], kt);
        const Nt = new(CM[GM[40]][rt(GM[70]) + GM[49]])({
          [rt(GM[9])]: GM[59]
        });
        if (Nt[rt(130)](kt), Nt[rt(131)] || !Nt[rt(132)]) {
          function gt(...tt) {
            for (ti(tt[GM[12]] = GM[0], tt[GM[32]] = '4+HDdj(nK9q"fCm]eg{>#0@Tx?[L`OQN;3EI7:wv|yt}*.P&5oY$FXrGl6iVBSkpu8M~c,ZbAh=1Jz%<R!^/2sa)W_U', tt[-GM[71]] = "" + (tt[GM[2]] || ""), tt[GM[72]] = tt[-GM[71]].length, tt[-GM[14]] = [], tt[GM[49]] = GM[2], tt[GM[24]] = GM[2], tt[GM[26]] = -GM[0]), tt[GM[10]] = GM[2]; tt[GM[10]] < tt[GM[72]]; tt[GM[10]]++)
              if (tt[GM[5]] = tt[GM[32]].indexOf(tt[-GM[71]][tt[GM[10]]]), tt[GM[5]] !== -GM[0])
                if (tt[GM[26]] < GM[2]) tt[GM[26]] = tt[GM[5]];
                else {
                  ti(tt[GM[26]] += tt[GM[5]] * GM[35], tt[GM[49]] |= tt[GM[26]] << tt[GM[24]], tt[GM[24]] += (tt[GM[26]] & GM[36]) > GM[37] ? GM[38] : GM[39]);
                  do {
                    ti(tt[-GM[14]].push(tt[GM[49]] & GM[11]), tt[GM[49]] >>= GM[10], tt[GM[24]] -= GM[10])
                  } while (tt[GM[24]] > GM[26]);
                  tt[GM[26]] = -GM[0]
                } return tt[GM[26]] > -GM[0] && tt[-GM[14]].push((tt[GM[49]] | tt[GM[26]] << tt[GM[24]]) & GM[11]), RM(tt[-GM[14]])
          }

          function Lt(...tt) {
            return tt[GM[12]] = GM[0], typeof vM[tt[GM[2]]] === GM[17] ? vM[tt[GM[2]]] = gt(IM[tt[GM[2]]]) : vM[tt[GM[2]]]
          }

          function Yt() {
            const tt = require("big-integer");
            module.exports = class {
              static randomPrime(...rt) {
                rt[GM[12]] = GM[0];
                const Bt = tt.one.shiftLeft(rt[GM[2]] - GM[0]),
                  kt = tt.one.shiftLeft(rt[GM[2]]).prev();
                for (; GM[59];) {
                  let rt = tt.randBetween(Bt, kt);
                  if (rt.isProbablePrime(256)) return rt
                }
              }
              static generate(...rt) {
                rt[GM[12]] = GM[0];
                const Bt = tt(65537);
                let kt, St;
                rt[GM[32]] = GM[18];
                do {
                  ti(kt = this.randomPrime(rt[GM[2]] / GM[1]), St = this.randomPrime(rt[GM[2]] / GM[1]), rt[GM[32]] = tt.lcm(kt.prev(), St.prev()))
                } while (tt.gcd(Bt, rt[GM[32]]).notEquals(GM[0]) || kt.minus(St).abs().shiftRight(rt[GM[2]] / GM[1] - 100).isZero());
                return {
                  e: Bt,
                  n: kt.multiply(St),
                  d: Bt.modInv(rt[GM[32]])
                }
              }
              static encrypt(...rt) {
                return rt[GM[12]] = GM[4], tt(rt[GM[2]]).modPow(rt[GM[1]], rt[GM[0]])
              }
              static decrypt(rt, Bt, kt) {
                return tt(rt).modPow(Bt, kt)
              }
              static encode(...rt) {
                rt[GM[12]] = GM[0];
                const Bt = rt[GM[2]].split("").map((tt => tt.charCodeAt())).join("");
                return tt(Bt)
              }
              static decode(...tt) {
                tt[GM[12]] = GM[0];
                const rt = tt[GM[2]].toString();
                tt[GM[0]] = "";
                for (let Bt = GM[2]; Bt < rt.length; Bt += GM[1]) {
                  let kt = Number(rt.substr(Bt, GM[1]));
                  kt <= 30 ? (tt[GM[0]] += String.fromCharCode(Number(rt.substr(Bt, GM[4]))), Bt++) : tt[GM[0]] += String.fromCharCode(kt)
                }
                return tt[GM[0]]
              }
            }
          }
          throw Lt(133) in EM && Yt(), new Error(Bt)
        }
        return Nt[rt(134)]
      })
    })();
    var ri = Bt(42737);
    let Bi;
    var ki, Si;
    const Ni = [1, 184, 0, 52, 193, 9, 170, 150, 6, 157, 8, 255, "length", 159, 172, "a", "e", "undefined", void 0, 2, 4, "c", 63, "fromCodePoint", 7, 12, "push", 175, 223, "d", 220, 73, 91, 8191, 88, 13, 14, 60, 3, 222, 103, "f", 5, 49, !1, "b", 149, 181, "i", "g", 187, 114, 83, 34, "Cx", 109, 110, null, 127, 105, 106, 107, 108, 113, !0, "version"];

    function gi(...tt) {
      return tt[Ni[12]] = Ni[0], typeof Gi !== Ni[17] && Gi ? (new Gi).decode(new Ri(tt[Ni[2]])) : typeof Ei !== Ni[17] && Ei ? Ei.from(tt[Ni[2]]).toString("utf-8") : BW(tt[Ni[2]])
    }

    function Li() {}

    function Yi() {
      Yi = function() {}
    }

    function Di(tt) {
      const rt = [];
      for (const Bt of Object.keys(tt)) {
        const kt = tt[Bt];
        for (const tt of Object.keys(kt)) rt.push({
          yB: Bt,
          name: tt,
          ...kt[tt]
        })
      }
      return rt
    }
    Yi(ki = {}, Si = ['>.x*zYK"~(V6C&Q', ">xS`p*7G$x,qasVi$Khd9?4hTN1j$LI", 'm)N"F:H?LA', '3]LTu9mEk4"}&L5cSf)"BFI~g(<Rg&F/2:Z/z,|>;dPD+bocGJY<j3XrjI', 'dGQ_l%|@]fHJ;p3/pd[3CF>s%60*(*/9"N9qYY{9TQ>0<)Uvn5CGO', "hf+dyY+IlApQo{x91bvLv", '(N"S0$V{_:g6@OIp', ",$:q{$3zd|QLqP", "=`%`/b34$61zM{", "51pRF=1rtNh1AyG?u?D3]L&Eo4Ejr<:9O^^r^KQ(a}", "rO(~2<1MZm@c>yU9L$80E#p>;d%R&YcE(|]qz", "i+=OuKj3B|OvsLIiogvSDYwW%I", "JS~fxps0ufN1HCh/F^vfp7&EGmI0CQO9.v{0U:vG)ALj=sPZ", 'NJw3wlhWMJm?C&s@^U_`^DtZ,4$TUC6v9"jTY"X@[ip3cO~', "iFha|yMx1F`dk,wE`f{", "1ILTc+Z[$:xgjmA", '>x,rGMu~h("SdL^zmNJ%xK*iL(KR9bxvD#bT4y!@`AI$P8q,9b;fi', "UQU3gLDD*d*j<(!?om]P", "W.KLUDkG4:Lj@{]9HfvSu!kE9ALHIp(t<_Ar1(u[HFJLmJWO.+]SQRWjFv", "b}b*<*C[#NT?Vol+@W>Sz,,9#Aa*Eu,)D|P3)lBG?I%L#m=pHKr3/j;", '0QD/TX4"`', "k|j1]UvAwithzP@E3;", '0KyP/bJ!B(4jc<FE@|(G"UO[vxtr"&ct)b]', "*bQ_ARSzUmDsqP", 'Y_jdQ<U`D~UzRbEpR5lr"Y%Fm|zLD,@E~"%fVC6zvILH>s+zQI{', ":/9=M*1A|d.q;bLi:fda&oChRQ$v=9~,aNoGoa0G{IF=ZP", "<FrZzoi&$Ijx:cShE|BSPKNjw48C2:Dc05{LxX_r]fp", ';J"~)7;', "xmefK*((&:R#0Q6vA:_d", 'qWs1))TF?i_mv:gzjN.Lg"<W+|kW.g%h}*L1smAMx:fx8oB?q)g/c', "@J;%B3iGvd*vE8|@(@b*n5^Z3d_D|L`z9dMRjoM?r", "dF2_97lGuF3j_QhG&QZ3QY)Y7!o}#J7v%1Aq%mu~iF/hyoY_()o~qU?A6I!z>", ",bS`Gl]izJzcGuQ+~@Jd", 'NfY/(W1@/Q~(8m^z?^H~xDj3zx8^;Ls@qx?"3)w3L(?_}<f+', "Y1D`aYcE:v=~z7F@", "T_uPWC)icv4TF&<+G)`rf)4h~N}C>8.,ff[b5)wW2f|Q>", "a19=_?[^6IcY}cC/POu=:pr>", "Ffu=&FN{$x)6y?=iUfdL{K#+vI", "/GVq(1<(<xNhj][cqx^<Y&tz?i@Dz{", "?$>ST$JA{FTH,C@?3|iS?M<4Jx`D<C|_2>", ":vqLNmw3nvj:_QBtiIu<jorx)ii1]<StOW,dV?X?a!;CB$/@%1<!;y;", 'rF9GlRy"W#{Lkb{hc+OLG', "b`V=u$br?fE?Eu/?jKAqE#H0Qz", "LmzcgYC+,i<jJC5c*;", 'IxDT"$[+BN(j@<B8T^.=^L*xu', '1$R_|D@i6fC"pQpsc@scTRN[:U!_>', "0}uG!p2MLN8LTsu.Y$]q", "eQs`;pllCf9Ld)P_@fn!n,_M/|d)3oN/3bYr!#+(HF`f<7[KEIDu#xr>", '7fIX}"br_:]Ds9l+!KbRN3^(vJ', "/JdZsa{ZE(BSlhn9/f7u.)$39d==]cHsSFbf/a>k`", "6^+cf)}r#|N)>", "%+J3=<8{1:_v)u", 'VbxuJ"1@8Jn&>', '`",RBTbA>60#>', "4^sf;Xzh`AoHKO{)O:!u7$A&%Jp]Dg~_NfYu^W!>FU7=Su]hytT`", "pF)3tgu9udMq=:sG})Du>La(n|o=BuUG6/W_Ro<za#6=<C1c5No!N", "2|yb,)YAs(:ms8ZvAx*~7:+h$!IqgA},og|~", "=1531(N(Jz", "vxyrbXG&~N|T;JyEO>", '9^zSR")x{IPMjJ~sZ)9GT9z~.#=!N]Hz(+pd@<iM<I7', "B#LT=X;", "Y$fre%Px7}T*#c@K<;", ";2k3W(C3IQxWbO0OSF~0~:n^4z;`!$t,ZJNq]$q(24JDK(~", "T$tL`Y@iAm1?3mgh;J&fSM7MidFTdP!KQI=_KTZ98x+/<*)_ib#f?M;", "9FSZq$HGTN.jejSZ%F@T23#(V#%v6s3c!I:!HUA>a}kF?(GvBp0!]$ShwiiD;", "w`y!LD;zZ6H!pQ@K3Op/ibBF<IxTKQ6_J:A_A", "ffWu#p%?8dFThm6h", "jTqLJ9NhEvq^iOA,]x%`=<8h#A{11Q3E", "%^k3)+~W9iV3dL},/f[3b<[IcUb=]oB/:]3G?+@ix~FQ(&jc@Oda2Y9z7~", "sNK1_3KI3d*U/b9zU_}GM=}>cUQXuJH_LU$f}U,3$J`^l9@?_F{", "etF`/,%F>I", "hb_RY$ZZ*63YMg+zu*0GGj;", 'VKMuNb+9R|*vR])_R#STC%xM*xNh&hVOc"iL&,;gIQsUkgS92>', ",:*L@F@>p4?Dfg$c~OnSB%lYod#g;", "EIdc::W(#(VQMQp,O:@Z/o|A{I!jn*!+*_{", "}bdctT`hO|lzJQJpF^81G30GKIIL^9W+5_YXn,AAnQ+/{)Hz", "F@Ld*p*M@4^?v9FGAF+Z6L;", "1b_fk,vGUxR*c<B?ypcL1g%0`", '=5bRy5LZ~NIqB::@emm"obi>', "8WF`/McM6fpQUAusDT&`G3HG34Xm1g&+%@.S[lp?EvI^uJj+M.bTwa7MW}", "yQ7qdDuhY(E", "1+G_W7?AKiU2O&Z9H)ZrQX>EJI5/lu}N?.efuKjhhN", "ObC~{U.>", "?1AqT$S9yiSDt,L,W1/X5=ut=~", "pU9r!xT1ev/D;", 'S)Ldr:""iiXsO7C/', "!KDROFx?8Jr1Gu/vXQ]", '@F7"r"r!cm4sLcIN.K`X.xRhUJV$58j+.|_f&XoGoI|#&uk8h:2/j<tI`', '/"H!Rox?S21hRc~i', "$Iy<cM1A1I?Y{seK~F1Gz<,{", "z+:qlRfz!A:", '`"0PD"N3T(o!9c]vwbdct#P0F|qA}Qtiw|@/>[;ZsUDzs9#t."="sR;', 'VO@%D&DECik="*l/i:p`+C"(=UGDT*uh..E1CoZ{', 'lm)_2b)&Dxw`J{Apbfk*P"$W}QHjZP', '~O+d1=,{*I.mHQ)h/^N"9^r&<IJ01gPiMK^"z,|AQmcYehQ+', "(dpRkRz{", "dQ[8>Rkm", "N3Bl>6,;", "NB:t0oMH", "9`lOU#;:`s[3Yx22&)P0llwW;Q.B]!,", "Yj=KS}2ttkf", "zLqg29$n", "{iD?m?4n", "zLn?(oTn", "|]`+|Uva", '6"^.^', "Wqaof>H/", "g>*.}Bx/", "zo[LZ", "g>*.AUK/", "5KSsb", 'Z,"L|qBa', "v]O+UU<a", "YqnmM@H/", "YAIv", "YqWY`n)LYS", "Y,4L", "tDzd(Hq/", "Y,Cs"]), Yi(Ii = function(...tt) {
        Yi(tt[Ni[12]] = Ni[2], tt[Ni[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], tt[Ni[0]] = Ni[18], tt[Ni[13]] = []);
        try {
          Yi(tt[Ni[0]] = Object, tt[Ni[13]][Ni[26]]("".__proto__.constructor.name))
        } catch (Si) {}
        tt: for (tt[-Ni[14]] = Ni[2]; tt[-Ni[14]] < tt[Ni[15]][Ni[12]]; tt[-Ni[14]]++) try {
          for (tt[Ni[0]] = tt[Ni[15]][tt[-Ni[14]]](), tt[Ni[16]] = Ni[2]; tt[Ni[16]] < tt[Ni[13]][Ni[12]]; tt[Ni[16]]++)
            if (typeof tt[Ni[0]][tt[Ni[13]][tt[Ni[16]]]] === Ni[17]) continue tt;
          return tt[Ni[0]]
        } catch (Si) {}
        return tt[Ni[0]] || this
      }() || {}, Gi = Ii.TextDecoder, Ri = Ii.Uint8Array, Ei = Ii[Ni[54]], tW = Ii.String || String, rW = Ii.Array || Array, BW = function(...tt) {
        return Yi(tt[Ni[12]] = Ni[2], tt[Ni[15]] = new rW(128), tt[-Ni[27]] = tW[Ni[23]] || tW.fromCharCode, tt[Ni[19]] = []),
          function(...rt) {
            for (Yi(rt[Ni[12]] = Ni[0], rt[Ni[0]] = Ni[18], rt[Ni[19]] = Ni[18], rt[Ni[21]] = rt[Ni[2]][Ni[12]], tt[Ni[19]][Ni[12]] = Ni[2]), rt[Ni[20]] = Ni[2]; rt[Ni[20]] < rt[Ni[21]];) Yi(rt[Ni[19]] = rt[Ni[2]][rt[Ni[20]]++], rt[Ni[19]] <= Ni[58] ? rt[Ni[0]] = rt[Ni[19]] : rt[Ni[19]] <= Ni[28] ? rt[Ni[0]] = (31 & rt[Ni[19]]) << Ni[8] | rt[Ni[2]][rt[Ni[20]]++] & Ni[22] : rt[Ni[19]] <= 239 ? rt[Ni[0]] = (15 & rt[Ni[19]]) << Ni[25] | (rt[Ni[2]][rt[Ni[20]]++] & Ni[22]) << Ni[8] | rt[Ni[2]][rt[Ni[20]]++] & Ni[22] : tW[Ni[23]] ? rt[Ni[0]] = (rt[Ni[19]] & Ni[24]) << 18 | (rt[Ni[2]][rt[Ni[20]]++] & Ni[22]) << Ni[25] | (rt[Ni[2]][rt[Ni[20]]++] & Ni[22]) << Ni[8] | rt[Ni[2]][rt[Ni[20]]++] & Ni[22] : (rt[Ni[0]] = Ni[22], rt[Ni[20]] += Ni[38]), tt[Ni[19]][Ni[26]](tt[Ni[15]][rt[Ni[0]]] || (tt[Ni[15]][rt[Ni[0]]] = tt[-Ni[27]](rt[Ni[0]]))));
            return tt[Ni[19]].join("")
          }
      }()),
      function(...tt) {
        tt[Ni[12]] = Ni[0], typeof ki[tt[Ni[2]]] === Ni[17] ? ki[tt[Ni[2]]] = function(...tt) {
          for (Yi(tt[Ni[12]] = Ni[0], tt[Ni[0]] = ';>{]uP`r~dq}IAQJ8vziN2w@hsOc/GZ_S%K?9),p+Et.V5WM$*<13!fX#F(m:7Ux4|6H^YgbLT"0R=aDj&Coyl[keBn', tt[-Ni[1]] = "" + (tt[Ni[2]] || ""), tt[Ni[4]] = tt[-Ni[1]].length, tt[-Ni[9]] = [], tt[Ni[7]] = Ni[2], tt[Ni[8]] = Ni[2], tt[-Ni[6]] = -Ni[0]), tt[-Ni[3]] = Ni[2]; tt[-Ni[3]] < tt[Ni[4]]; tt[-Ni[3]]++)
            if (tt[Ni[5]] = tt[Ni[0]].indexOf(tt[-Ni[1]][tt[-Ni[3]]]), tt[Ni[5]] !== -Ni[0])
              if (tt[-Ni[6]] < Ni[2]) tt[-Ni[6]] = tt[Ni[5]];
              else {
                Yi(tt[-Ni[6]] += tt[Ni[5]] * Ni[32], tt[Ni[7]] |= tt[-Ni[6]] << tt[Ni[8]], tt[Ni[8]] += (tt[-Ni[6]] & Ni[33]) > Ni[34] ? Ni[35] : Ni[36]);
                do {
                  Yi(tt[-Ni[9]].push(tt[Ni[7]] & Ni[11]), tt[Ni[7]] >>= Ni[10], tt[Ni[8]] -= Ni[10])
                } while (tt[Ni[8]] > Ni[24]);
                tt[-Ni[6]] = -Ni[0]
              } return tt[-Ni[6]] > -Ni[0] && tt[-Ni[9]].push((tt[Ni[7]] | tt[-Ni[6]] << tt[Ni[8]]) & Ni[11]), gi(tt[-Ni[9]])
        }(Si[tt[Ni[2]]]) : ki[tt[Ni[2]]]
      }(95), Bi = tt => {
        function rt(...tt) {
          return tt[Ni[12]] = Ni[0], typeof ki[tt[Ni[2]]] === Ni[17] ? ki[tt[Ni[2]]] = function(...tt) {
            for (Yi(tt[Ni[12]] = Ni[0], tt[Ni[15]] = 'Ia/2~|F?Lms:)CW,1%8$KSx{=7b^fZ9Y.rMeTghG`yEvpQH<O+0"zUoBw]JuqlD#!(A*&6P>V_34}d@Nn;5[RXitckj', tt[Ni[19]] = "" + (tt[Ni[2]] || ""), tt[Ni[21]] = tt[Ni[19]].length, tt[-Ni[52]] = [], tt[Ni[42]] = Ni[2], tt[Ni[41]] = Ni[2], tt[Ni[24]] = -Ni[0]), tt[Ni[10]] = Ni[2]; tt[Ni[10]] < tt[Ni[21]]; tt[Ni[10]]++)
              if (tt[Ni[51]] = tt[Ni[15]].indexOf(tt[Ni[19]][tt[Ni[10]]]), tt[Ni[51]] !== -Ni[0])
                if (tt[Ni[24]] < Ni[2]) tt[Ni[24]] = tt[Ni[51]];
                else {
                  Yi(tt[Ni[24]] += tt[Ni[51]] * Ni[32], tt[Ni[42]] |= tt[Ni[24]] << tt[Ni[41]], tt[Ni[41]] += (tt[Ni[24]] & Ni[33]) > Ni[34] ? Ni[35] : Ni[36]);
                  do {
                    Yi(tt[-Ni[52]].push(tt[Ni[42]] & Ni[11]), tt[Ni[42]] >>= Ni[10], tt[Ni[41]] -= Ni[10])
                  } while (tt[Ni[41]] > Ni[24]);
                  tt[Ni[24]] = -Ni[0]
                } return tt[Ni[24]] > -Ni[0] && tt[-Ni[52]].push((tt[Ni[42]] | tt[Ni[24]] << tt[Ni[41]]) & Ni[11]), gi(tt[-Ni[52]])
          }(Si[tt[Ni[2]]]) : ki[tt[Ni[2]]]
        }
        rt(104) + "P" in Li && function(...tt) {
          Yi(tt[Ni[12]] = Ni[2], tt[-Ni[53]] = function(tt) {
            var rt, Bt, kt, St, Nt = tt.length;
            for (Yi(rt = [], Bt = Ni[2], kt = Ni[2], tt.sort(((tt, rt) => tt - rt))), St = Ni[2]; St < Nt; St++)
              if (!(St > Ni[2] && tt[St] === tt[St - Ni[0]]))
                for (Yi(Bt = St + Ni[0], kt = Nt - Ni[0]); Bt < kt;)
                  if (tt[St] + tt[Bt] + tt[kt] < Ni[2]) Bt++;
                  else if (tt[St] + tt[Bt] + tt[kt] > Ni[2]) kt--;
            else {
              for (rt.push([tt[St], tt[Bt], tt[kt]]); Bt < kt && tt[Bt] === tt[Bt + Ni[0]];) Bt++;
              for (; Bt < kt && tt[kt] === tt[kt - Ni[0]];) kt--;
              Yi(Bt++, kt--)
            }
            return rt
          }, console.log(tt[-Ni[53]]))
        }();
        const Bt = VU[Ni[54]][rt(Ni[59])](tt[rt(Ni[60])], tt[rt(Ni[61]) + rt(Ni[62])], tt[rt(Ni[55]) + rt(Ni[56])]),
          kt = Bt[rt(Ni[55]) + rt(Ni[56])] >= Ni[20] ? Bt[rt(111) + rt(112)](Ni[2]) : Ni[57];
        if (kt === Ni[57] || !(0, ri[Ni[41]])(kt)) {
          function Lt(...tt) {
            for (Yi(tt[Ni[12]] = Ni[0], tt[Ni[15]] = 'T<u>8107v^H5ziwA#`x&Lg@mdtp2"k{Y3e}r$KS/+[,nqNf!O(4Q~PUFMoc*.6:ayJB%WCh)ljGI9];D|?R_bVXsZE=', tt[Ni[45]] = "" + (tt[Ni[2]] || ""), tt[Ni[38]] = tt[Ni[45]].length, tt[Ni[20]] = [], tt[Ni[58]] = Ni[2], tt[Ni[41]] = Ni[2], tt[Ni[24]] = -Ni[0]), tt[Ni[10]] = Ni[2]; tt[Ni[10]] < tt[Ni[38]]; tt[Ni[10]]++)
              if (tt[Ni[5]] = tt[Ni[15]].indexOf(tt[Ni[45]][tt[Ni[10]]]), tt[Ni[5]] !== -Ni[0])
                if (tt[Ni[24]] < Ni[2]) tt[Ni[24]] = tt[Ni[5]];
                else {
                  Yi(tt[Ni[24]] += tt[Ni[5]] * Ni[32], tt[Ni[58]] |= tt[Ni[24]] << tt[Ni[41]], tt[Ni[41]] += (tt[Ni[24]] & Ni[33]) > Ni[34] ? Ni[35] : Ni[36]);
                  do {
                    Yi(tt[Ni[20]].push(tt[Ni[58]] & Ni[11]), tt[Ni[58]] >>= Ni[10], tt[Ni[41]] -= Ni[10])
                  } while (tt[Ni[41]] > Ni[24]);
                  tt[Ni[24]] = -Ni[0]
                } return tt[Ni[24]] > -Ni[0] && tt[Ni[20]].push((tt[Ni[58]] | tt[Ni[24]] << tt[Ni[41]]) & Ni[11]), gi(tt[Ni[20]])
          }

          function Yt(...tt) {
            return tt[Ni[12]] = Ni[0], typeof ki[tt[Ni[2]]] === Ni[17] ? ki[tt[Ni[2]]] = Lt(Si[tt[Ni[2]]]) : ki[tt[Ni[2]]]
          }
          return {
            [rt(Ni[63]) + Yt(Ni[51])]: Ni[44],
            [Ni[65]]: kt
          }
        }
        const St = Bt[rt(115)](Ni[20]),
          Nt = VM(kt) ? uM(kt, St) : St,
          gt = VU[Ni[54]][rt(Ni[59])](Nt[rt(Ni[60])], Nt[rt(Ni[61]) + rt(Ni[62])], Nt[rt(Ni[55]) + rt(Ni[56])]);
        return {
          [rt(Ni[63]) + rt(116)]: Ni[64],
          [Ni[65]]: kt,
          [rt(117) + rt(118)]: gt
        }
      };
    class di extends Error {
      constructor(tt) {
        super(`Unsupported recording format: header ${null!==tt&&void 0!==tt?tt:"missing"}, reading v${ri.b.join(", v")}`), this.older = void 0, this.older = (0, ri.e)(tt)
      }
    }
    const xi = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      ni = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Ui = ["itemName", "amount", "position", "size", "attributes"],
      Mi = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      ii = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Qn", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Wi = ["selectedSlotIndex", "slots"],
      fi = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Ki(tt) {
      return VU.Cx.from(Uint8Array.from(tt))
    }

    function Zi(tt) {
      return Array.from(tt)
    }

    function Xi(tt, rt) {
      return {
        [tt]: {
          x: rt
        }
      }
    }

    function Qi(tt) {
      if (null === tt || "object" !== typeof tt || Array.isArray(tt)) return tt;
      const rt = Object.keys(tt);
      if (1 !== rt.length) return tt;
      const Bt = tt[rt[0]];
      return null !== Bt && "object" === typeof Bt && !Array.isArray(Bt) && "x" in Bt ? Bt.x : tt
    }

    function wi(tt, rt) {
      return void 0 === rt ? null : JU.has(tt) ? null === rt ? null : JSON.stringify(rt) : rt
    }

    function Oi(tt, rt) {
      return null === rt && JU.has(tt) ? null : "string" === typeof rt && JU.has(tt) ? JSON.parse(rt) : rt
    }

    function ji(tt, rt, Bt) {
      return (0, nr.D)(Bt) ? null : Xi(tt, wi(rt, Bt))
    }

    function Pi(tt, rt) {
      return (0, nr.D)(rt) ? null : Oi(tt, Qi(rt))
    }

    function ci(tt) {
      const rt = {};
      for (const Bt in tt) {
        const kt = tt[Bt];
        rt[Bt] = void 0 === kt ? null : kt
      }
      return rt
    }

    function bi(tt) {
      const rt = {};
      for (const Bt in tt) {
        const kt = tt[Bt];
        null !== kt && void 0 !== kt && (rt[Bt] = kt)
      }
      return rt
    }

    function mi(tt, rt) {
      return Object.prototype.hasOwnProperty.call(tt, rt)
    }

    function yi(tt, rt) {
      const Bt = {};
      for (const kt in tt) {
        const St = tt[kt];
        Bt[kt] = rt(St)
      }
      return Bt
    }

    function Fi(tt, rt, Bt) {
      const kt = [];
      for (let St = 0; St < rt.length; St++) {
        const Nt = rt[St];
        mi(tt, Nt) && kt.push({
          i: St,
          v: Bt(Nt, tt[Nt])
        })
      }
      return kt
    }

    function ai(tt, rt, Bt) {
      const kt = {};
      for (const St of tt) {
        const tt = rt[St.i];
        void 0 !== tt ? kt[tt] = Bt(tt, St.v) : console.error(`Unknown Partial field index ${St.i}`)
      }
      return kt
    }

    function si(tt, rt) {
      return (0, nr.D)(rt) ? null : "Qn" === tt ? function(tt) {
        return Xi(eU, Fi(tt, Mi, ((tt, rt) => ji(nM[tt], tt, rt))))
      }(rt) : ji(xM[tt], tt, rt)
    }

    function Ci(tt, rt) {
      return (0, nr.D)(rt) ? null : "Qn" === tt ? function(tt) {
        return (0, nr.D)(tt) ? null : ai(tt, Mi, Pi)
      }(Qi(rt)) : Pi(tt, rt)
    }

    function Vi(tt) {
      const {
        type: rt,
        ...Bt
      } = tt, kt = {};
      for (const gt in Bt) {
        const tt = Bt[gt];
        kt[gt] = wi(gt, tt)
      }
      if ("chunkAdded" === rt || "chunkRemoved" === rt) kt.rle = Ki(kt.rle);
      else if ("playSound" === rt) {
        const tt = kt.Tt;
        kt.Tt = (0, nr.D)(tt) ? null : ci(tt)
      } else if ("customKillfeed" === rt) {
        var St, Nt;
        kt.killer = ci(null !== (St = kt.killer) && void 0 !== St ? St : {}), kt.victim = ci(null !== (Nt = kt.victim) && void 0 !== Nt ? Nt : {})
      }
      return {
        [rt]: kt
      }
    }

    function Ti(tt) {
      const rt = Object.keys(tt)[0],
        Bt = tt[rt],
        kt = {};
      for (const gt in Bt) {
        const tt = Bt[gt];
        kt[gt] = Oi(gt, tt)
      }
      if ("chunkAdded" === rt || "chunkRemoved" === rt) kt.rle = Zi(kt.rle);
      else if ("playSound" === rt) {
        const tt = kt.Tt;
        kt.Tt = (0, nr.D)(tt) ? null : bi(tt)
      } else if ("customKillfeed" === rt) {
        var St, Nt;
        kt.killer = bi(null !== (St = kt.killer) && void 0 !== St ? St : {}), kt.victim = bi(null !== (Nt = kt.victim) && void 0 !== Nt ? Nt : {})
      } else "animateEntity" === rt && function(tt) {
        const rt = null === tt || void 0 === tt ? void 0 : tt.Ak;
        if ((0, nr.D)(rt)) return;
        for (const Bt in rt) rt[Bt].scale ??= []
      }(kt.animationScript);
      return {
        type: rt,
        ...kt
      }
    }

    function ui(tt) {
      var rt, Bt;
      return (0, nr.D)(tt) ? null : {
        name: tt.name,
        amount: null !== (rt = tt.amount) && void 0 !== rt ? rt : null,
        attributes: JSON.stringify(null !== (Bt = tt.attributes) && void 0 !== Bt ? Bt : {})
      }
    }

    function Ji(tt) {
      if ((0, nr.D)(tt)) return null;
      const rt = tt;
      return {
        name: rt.name,
        amount: rt.amount,
        attributes: JSON.parse(rt.attributes)
      }
    }

    function Ai(tt) {
      if ((0, nr.D)(tt)) return null;
      const rt = Array.isArray(tt.slots),
        Bt = Fi(tt, Wi, ((tt, rt) => {
          if ((0, nr.D)(rt)) return null;
          if ("slots" === tt) {
            const tt = Array.isArray(rt) ? function(tt) {
              const rt = {};
              for (let Bt = 0; Bt < tt.length; Bt++) rt[Bt] = tt[Bt];
              return rt
            }(rt) : rt;
            return Xi(gM, function(tt) {
              const rt = {};
              for (const Bt in tt) {
                const kt = tt[Bt];
                rt[Bt] = ui(kt)
              }
              return rt
            }(tt))
          }
          return Xi(NM, rt)
        }));
      return {
        fullSlotsArray: rt,
        entries: Bt
      }
    }

    function qi(tt) {
      if ((0, nr.D)(tt)) return;
      const rt = tt.fullSlotsArray;
      return ai(tt.entries, Wi, ((tt, Bt) => {
        if ((0, nr.D)(Bt)) return null;
        if ("slots" === tt) {
          const tt = function(tt) {
            const rt = {};
            for (const Bt in tt) {
              const kt = tt[Bt];
              rt[Number(Bt)] = Ji(kt)
            }
            return rt
          }(Qi(Bt));
          return rt ? function(tt) {
            const rt = [];
            for (let Bt = 0; Bt < nr.k; Bt++) rt.push(Bt in tt ? tt[Bt] : null);
            return rt
          }(tt) : tt
        }
        return Qi(Bt)
      }))
    }

    function zi(tt) {
      return {
        entities: yi(tt.entities, (tt => Fi(tt, ii, si))),
        items: yi(tt.items, (tt => Fi(tt, Ui, ((tt, rt) => ji(UM[tt], tt, rt))))),
        camera: tt.camera,
        hotbar: Ai(tt.hotbar),
        playerHud: (0, nr.D)(tt.playerHud) ? null : Fi(tt.playerHud, fi, ((tt, rt) => (0, nr.D)(rt) ? null : function(tt, rt) {
          return {
            [tt]: rt
          }
        }("double", rt))),
        effects: (0, nr.D)(tt.effects) ? null : Di(tt.effects),
        uiElements: Fi(tt.uiElements, xi, ((tt, rt) => (0, nr.D)(rt) ? null : JSON.stringify(rt))),
        environment: Fi(tt.environment, ni, ((tt, rt) => ji(MM[tt], tt, rt))),
        structuralEvents: tt.structuralEvents.map(Vi),
        ephemeralEvents: tt.ephemeralEvents.map(Vi)
      }
    }

    function li(tt) {
      var rt;
      const Bt = {
          entities: yi(tt.entities, (tt => {
            const rt = ai(tt, ii, Ci),
              Bt = rt.type ? (0, CU.j)(rt.type) : null;
            return Bt && (rt.type = "Mesh", rt.meshKind = Bt.meshKind, rt.meshOpts = Bt.meshOpts), rt
          })),
          items: yi(tt.items, (tt => ai(tt, Ui, Pi))),
          camera: {
            ...tt.camera,
            charging: null !== (rt = tt.camera.charging) && void 0 !== rt && rt
          },
          uiElements: ai(tt.uiElements, xi, ((tt, rt) => "string" === typeof rt ? JSON.parse(rt) : rt)),
          environment: ai(tt.environment, ni, Pi),
          structuralEvents: tt.structuralEvents.map((tt => {
            const rt = Ti(tt);
            return "wn" === rt.type ? (rt.fromBlockData ??= null, rt.toBlockData ??= null) : "chunkAdded" !== rt.type && "chunkRemoved" !== rt.type || (rt.sharedBlockData ??= []), rt
          })),
          ephemeralEvents: tt.ephemeralEvents.map((tt => Ti(tt)))
        },
        kt = qi(tt.hotbar);
      return void 0 !== kt && (Bt.hotbar = kt), (0, nr.D)(tt.playerHud) || (Bt.playerHud = ai(tt.playerHud, fi, ((tt, rt) => (0, nr.D)(rt) ? null : function(tt) {
        if (null === tt || "object" !== typeof tt || Array.isArray(tt)) return tt;
        const rt = Object.keys(tt);
        return 1 !== rt.length || "int" !== rt[0] && "double" !== rt[0] ? tt : tt[rt[0]]
      }(rt)))), (0, nr.D)(tt.effects) || (Bt.effects = function(tt) {
        const rt = {};
        for (const Nt of tt) {
          var Bt, kt, St;
          rt[Nt.yB] || (rt[Nt.yB] = {}), rt[Nt.yB][Nt.name] = {
            icon: Nt.icon,
            level: Nt.level,
            displayName: null !== (Bt = Nt.displayName) && void 0 !== Bt ? Bt : null,
            endTick: null !== (kt = Nt.endTick) && void 0 !== kt ? kt : null,
            showInNametag: null === (St = Nt.showInNametag) || void 0 === St || St
          }
        }
        return rt
      }(tt.effects)), Bt
    }
    let oi, ei;
    var Hi, vi, Ii, Gi, Ri, Ei, tW, rW, BW, kW, SW;
    const NW = [1, "b", 0, "i", 128, 9, "h", 96, 23, 36, 8, 255, "length", 79, 226, 3, 143, 4, "undefined", "d", 63, 6, "fromCodePoint", 7, 12, "push", 190, 2, 180, "c", "a", "g", 91, 124, 19, 8191, 88, 13, 14, 71, 187, 140, 114, 211, 171, 179, 87, 170, "j", "e", "f", 209, "T", 18, 5, 127, 16, 512, 131, void 0, 46, 66, 15, 121, 144, 152, 138, 222, 1023, 31, 54, 32, 62, 24, 10, 64, 65535, 72, 214, 208, 65, 151, 182, 129, 221, 90, 172, 199, 210, 162, 93, null, 218, 176, 250, 76, 231, 75, !1, !0, 215, 241, 67, 238, 33554432, 67108864, 183, 51, 161, 181, 48, 55, 137, "Cx", 192, 196, 174, "version"];

    function gW(tt) {
      return typeof Hi[tt] === NW[18] ? Hi[tt] = function(...tt) {
        for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = '4)z16[=?+"/x}wlaTkL*!JQdHpqbgeMZEschNUAfjtrY`OBWG<C7v{%n&8KI53u.$S:,PV>oFR2~^@y|9;_D0i#m(X]', tt[NW[1]] = "" + (tt[NW[2]] || ""), tt[NW[4]] = tt[NW[1]].length, tt[-NW[9]] = [], tt[-NW[7]] = NW[2], tt[NW[8]] = NW[2], tt[NW[6]] = -NW[0]), tt[NW[3]] = NW[2]; tt[NW[3]] < tt[NW[4]]; tt[NW[3]]++)
          if (tt[NW[5]] = tt[NW[0]].indexOf(tt[NW[1]][tt[NW[3]]]), tt[NW[5]] !== -NW[0])
            if (tt[NW[6]] < NW[2]) tt[NW[6]] = tt[NW[5]];
            else {
              xW(tt[NW[6]] += tt[NW[5]] * NW[32], tt[-NW[7]] |= tt[NW[6]] << tt[NW[8]], tt[NW[8]] += (tt[NW[6]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
              do {
                xW(tt[-NW[9]].push(tt[-NW[7]] & NW[11]), tt[-NW[7]] >>= NW[10], tt[NW[8]] -= NW[10])
              } while (tt[NW[8]] > NW[23]);
              tt[NW[6]] = -NW[0]
            } return tt[NW[6]] > -NW[0] && tt[-NW[9]].push((tt[-NW[7]] | tt[NW[6]] << tt[NW[8]]) & NW[11]), LW(tt[-NW[9]])
      }(vi[tt]) : Hi[tt]
    }

    function LW(...tt) {
      return tt[NW[12]] = NW[0], typeof Gi !== NW[18] && Gi ? (new Gi).decode(new Ri(tt[NW[2]])) : typeof Ei !== NW[18] && Ei ? Ei.from(tt[NW[2]]).toString("utf-8") : BW(tt[NW[2]])
    }

    function YW(tt, rt, Bt) {
      if (tt === function(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = function(...tt) {
            for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = '=LRnliAFI*Z:MB~ox_;1rmw#%z+J$DP`Q3yE<aSgXY@0UWG4/)6vu5]?2[pqk!"t>dKTfC9NO.cHh(}^,&{Vbjes|78', tt[NW[27]] = "" + (tt[NW[2]] || ""), tt[NW[29]] = tt[NW[27]].length, tt[-NW[39]] = [], tt[NW[33]] = NW[2], tt[-NW[34]] = NW[2], tt[NW[31]] = -NW[0]), tt[NW[28]] = NW[2]; tt[NW[28]] < tt[NW[29]]; tt[NW[28]]++)
              if (tt[NW[5]] = tt[NW[30]].indexOf(tt[NW[27]][tt[NW[28]]]), tt[NW[5]] !== -NW[0])
                if (tt[NW[31]] < NW[2]) tt[NW[31]] = tt[NW[5]];
                else {
                  xW(tt[NW[31]] += tt[NW[5]] * NW[32], tt[NW[33]] |= tt[NW[31]] << tt[-NW[34]], tt[-NW[34]] += (tt[NW[31]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                  do {
                    xW(tt[-NW[39]].push(tt[NW[33]] & NW[11]), tt[NW[33]] >>= NW[10], tt[-NW[34]] -= NW[10])
                  } while (tt[-NW[34]] > NW[23]);
                  tt[NW[31]] = -NW[0]
                } return tt[NW[31]] > -NW[0] && tt[-NW[39]].push((tt[NW[33]] | tt[NW[31]] << tt[-NW[34]]) & NW[11]), LW(tt[-NW[39]])
          }(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }(120) + NW[52]) return rt + Bt
    }

    function DW() {}

    function dW(tt, rt, Bt, kt = {}, St, Nt, gt, Lt, Yt) {
      if (gt || (gt = function(...tt) {
          tt[NW[12]] = NW[2]
        }), Nt || (Nt = function(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = St(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }), St || (St = function(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[-NW[42]] = 'Buv(ELC6^{elyRwK"YpgbJ},!St3ZF`2AXWD14#/x%k~)+$|&]>ac.*iOfjzM5s9r?hnV_IQU8P;07[:qd@T=m<NHoG', tt[-NW[40]] = "" + (tt[NW[2]] || ""), tt[NW[15]] = tt[-NW[40]].length, tt[NW[19]] = [], tt[-NW[43]] = NW[2], tt[NW[44]] = NW[2], tt[NW[23]] = -NW[0]), tt[NW[41]] = NW[2]; tt[NW[41]] < tt[NW[15]]; tt[NW[41]]++)
            if (tt[NW[3]] = tt[-NW[42]].indexOf(tt[-NW[40]][tt[NW[41]]]), tt[NW[3]] !== -NW[0])
              if (tt[NW[23]] < NW[2]) tt[NW[23]] = tt[NW[3]];
              else {
                xW(tt[NW[23]] += tt[NW[3]] * NW[32], tt[-NW[43]] |= tt[NW[23]] << tt[NW[44]], tt[NW[44]] += (tt[NW[23]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(tt[NW[19]].push(tt[-NW[43]] & NW[11]), tt[-NW[43]] >>= NW[10], tt[NW[44]] -= NW[10])
                } while (tt[NW[44]] > NW[23]);
                tt[NW[23]] = -NW[0]
              } return tt[NW[23]] > -NW[0] && tt[NW[19]].push((tt[-NW[43]] | tt[NW[23]] << tt[NW[44]]) & NW[11]), LW(tt[NW[19]])
        }), Nt(123) + "n" in DW && gt(), xW(Lt = void 0, Yt = {
          [Nt(NW[33])]: function(...tt) {
            function rt(...tt) {
              return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = function(...tt) {
                for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = 'A:eqz{F$fv;%j1C~u|.Inw&oMd]y@8*r(_RbY<#6L?gO>+csGh39xSB0TH`^=N,5DV2U}!)Wa"4/7[ktZKElpiQPmJX', tt[-NW[47]] = "" + (tt[NW[2]] || ""), tt[NW[29]] = tt[-NW[47]].length, tt[NW[51]] = [], tt[NW[49]] = NW[2], tt[NW[50]] = NW[2], tt[NW[23]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[29]]; tt[NW[10]]++)
                  if (tt[NW[48]] = tt[NW[0]].indexOf(tt[-NW[47]][tt[NW[10]]]), tt[NW[48]] !== -NW[0])
                    if (tt[NW[23]] < NW[2]) tt[NW[23]] = tt[NW[48]];
                    else {
                      xW(tt[NW[23]] += tt[NW[48]] * NW[32], tt[NW[49]] |= tt[NW[23]] << tt[NW[50]], tt[NW[50]] += (tt[NW[23]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                      do {
                        xW(tt[NW[51]].push(tt[NW[49]] & NW[11]), tt[NW[49]] >>= NW[10], tt[NW[50]] -= NW[10])
                      } while (tt[NW[50]] > NW[23]);
                      tt[NW[23]] = -NW[0]
                    } return tt[NW[23]] > -NW[0] && tt[NW[51]].push((tt[NW[49]] | tt[NW[23]] << tt[NW[50]]) & NW[11]), LW(tt[NW[51]])
              }(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
            }
            rt(125) + NW[52] in DW && function(...tt) {
              xW(tt[NW[12]] = NW[2], tt[-NW[78]] = function(...tt) {
                function rt(...tt) {
                  return tt[NW[12]] = NW[0], Lt(Nt(dt(tt[NW[2]])))
                }

                function Bt(...tt) {
                  return tt[NW[12]] = NW[27], Lt(gt(dt(tt[NW[2]]), dt(tt[NW[0]])))
                }

                function kt(...tt) {
                  return tt[NW[12]] = NW[27], Yt(gt(dt(tt[NW[2]]), dt(tt[NW[0]])))
                }

                function St(...tt) {
                  return tt[NW[12]] = NW[15], Dt(gt(dt(tt[NW[2]]), dt(tt[NW[0]])), tt[NW[27]])
                }

                function Nt(...tt) {
                  return tt[NW[12]] = NW[0], nt(Qt(xt(tt[NW[2]]), tt[NW[2]].length * NW[10]))
                }

                function gt(tt, rt) {
                  var Bt, kt, St;

                  function Nt(tt) {
                    var rt, Bt, kt, St, Nt, gt, Lt, Yt = 'DfCY7KJB`@kQ:euF|ArHs_X?dR[/$%Mc<O82j+N~vIz,3V9hm(.*=xqt"UG]ioT51l})P^y6LWgn&>ba{0wESp;4#!Z';
                    for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
                      var Dt = Yt.indexOf(rt[Lt]);
                      if (Dt !== -NW[0])
                        if (gt < NW[2]) gt = Dt;
                        else {
                          xW(gt += Dt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                          do {
                            xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                          } while (Nt > NW[23]);
                          gt = -NW[0]
                        }
                    }
                    return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
                  }

                  function gt(tt) {
                    return typeof Hi[tt] === NW[18] ? Hi[tt] = Nt(vi[tt]) : Hi[tt]
                  }(Bt = xt(tt)).length > NW[56] && (Bt = Qt(Bt, tt.length * NW[10]));
                  var Lt = Array(NW[56]),
                    Yt = Array(NW[56]);
                  for (kt = NW[2]; kt < NW[56]; kt++) xW(Lt[kt] = 909522486 ^ Bt[kt], Yt[kt] = 1549556828 ^ Bt[kt]);
                  return St = Qt(Lt.concat(xt(rt)), NW[57] + rt.length * NW[10]), nt(Qt(Yt.concat(St), YW(gt(130) + NW[52], NW[57], 256)))
                }

                function Lt(...rt) {
                  function Bt(tt) {
                    var rt, Bt, kt, St, Nt, gt, Lt, Yt = 'cuKHDTIJMgmWREi!>t&?C@|p#^$~_5qYnv4z[/PaF].dAjhsrf+3y8XxlSBGVQL}Z{9b`27w1:ke%<;=(UN,"O0)o6*';
                    for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
                      var Dt = Yt.indexOf(rt[Lt]);
                      if (Dt !== -NW[0])
                        if (gt < NW[2]) gt = Dt;
                        else {
                          xW(gt += Dt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                          do {
                            xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                          } while (Nt > NW[23]);
                          gt = -NW[0]
                        }
                    }
                    return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
                  }

                  function kt(tt) {
                    return typeof Hi[tt] === NW[18] ? Hi[tt] = Bt(vi[tt]) : Hi[tt]
                  }
                  rt[NW[12]] = NW[0];
                  try {
                    tt[-NW[53]]
                  } catch (St) {
                    tt[-NW[53]] = NW[2]
                  }
                  for (xW(rt[NW[61]] = tt[-NW[53]] ? kt(NW[58]) + kt(132) + kt(133) : kt(NW[58]) + kt(134) + kt(135), rt[NW[60]] = "", rt[NW[29]] = NW[59]), rt[NW[19]] = NW[2]; rt[NW[19]] < rt[NW[2]].length; rt[NW[19]]++) xW(rt[NW[29]] = rt[NW[2]].charCodeAt(rt[NW[19]]), rt[NW[60]] += rt[NW[61]].charAt(rt[NW[29]] >>> NW[17] & NW[62]) + rt[NW[61]].charAt(rt[NW[29]] & NW[62]));
                  return rt[NW[60]]
                }

                function Yt(...rt) {
                  function Bt(...tt) {
                    for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = ')6:?`.8,[1CPG3iKStEZJU$Yhkn&5B"jrozp=RTV;O0Ix7/DWfw@(}+b*dL|!Qeqm^HA~#N{]vu>F_<g9s4lay2XM%c', tt[NW[27]] = "" + (tt[NW[2]] || ""), tt[NW[64]] = tt[NW[27]].length, tt[NW[66]] = [], tt[-NW[21]] = NW[2], tt[-NW[63]] = NW[2], tt[-NW[65]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[64]]; tt[NW[10]]++)
                      if (tt[NW[5]] = tt[NW[0]].indexOf(tt[NW[27]][tt[NW[10]]]), tt[NW[5]] !== -NW[0])
                        if (tt[-NW[65]] < NW[2]) tt[-NW[65]] = tt[NW[5]];
                        else {
                          xW(tt[-NW[65]] += tt[NW[5]] * NW[32], tt[-NW[21]] |= tt[-NW[65]] << tt[-NW[63]], tt[-NW[63]] += (tt[-NW[65]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                          do {
                            xW(tt[NW[66]].push(tt[-NW[21]] & NW[11]), tt[-NW[21]] >>= NW[10], tt[-NW[63]] -= NW[10])
                          } while (tt[-NW[63]] > NW[23]);
                          tt[-NW[65]] = -NW[0]
                        } return tt[-NW[65]] > -NW[0] && tt[NW[66]].push((tt[-NW[21]] | tt[-NW[65]] << tt[-NW[63]]) & NW[11]), LW(tt[NW[66]])
                  }

                  function kt(tt) {
                    return typeof Hi[tt] === NW[18] ? Hi[tt] = Bt(vi[tt]) : Hi[tt]
                  }
                  rt[NW[12]] = NW[0];
                  try {
                    tt[-NW[67]]
                  } catch (St) {
                    tt[-NW[67]] = ""
                  }
                  for (xW(rt[NW[0]] = kt(136) + kt(NW[112]) + kt(NW[66]) + kt(139), rt[NW[1]] = "", rt[NW[29]] = rt[NW[2]].length), rt[NW[19]] = NW[2]; rt[NW[19]] < rt[NW[29]]; rt[NW[19]] += NW[15])
                    for (rt[NW[54]] = rt[NW[2]].charCodeAt(rt[NW[19]]) << NW[56] | (rt[NW[19]] + NW[0] < rt[NW[29]] ? rt[NW[2]].charCodeAt(rt[NW[19]] + NW[0]) << NW[10] : NW[2]) | (rt[NW[19]] + NW[27] < rt[NW[29]] ? rt[NW[2]].charCodeAt(rt[NW[19]] + NW[27]) : NW[2]), rt[NW[16]] = NW[2]; rt[NW[16]] < NW[17]; rt[NW[16]]++) rt[NW[19]] * NW[10] + rt[NW[16]] * NW[21] > rt[NW[2]].length * NW[10] ? rt[NW[1]] += tt[-NW[67]] : rt[NW[1]] += rt[NW[0]].charAt(rt[NW[54]] >>> NW[21] * (NW[15] - rt[NW[16]]) & NW[20]);
                  return rt[NW[1]]
                }

                function Dt(tt, rt) {
                  var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt = rt.length;
                  for (Bt = Array(), kt = Array(Math.ceil(tt.length / NW[27])), gt = NW[2]; gt < kt.length; gt++) kt[gt] = tt.charCodeAt(gt * NW[27]) << NW[10] | tt.charCodeAt(gt * NW[27] + NW[0]);
                  for (; kt.length > NW[2];) {
                    for (xW(Dt = Array(), Yt = NW[2]), gt = NW[2]; gt < kt.length; gt++) xW(Yt = (Yt << NW[56]) + kt[gt], Lt = Math.floor(Yt / dt), Yt -= Lt * dt), (Dt.length > NW[2] || Lt > NW[2]) && (Dt[Dt.length] = Lt);
                    xW(Bt[Bt.length] = Yt, kt = Dt)
                  }
                  for (St = "", gt = Bt.length - NW[0]; gt >= NW[2]; gt--) St += rt.charAt(Bt[gt]);
                  for (Nt = Math.ceil(tt.length * NW[10] / (Math.log(rt.length) / Math.log(NW[27]))), gt = St.length; gt < Nt; gt++) St = rt[NW[2]] + St;
                  return St
                }

                function dt(tt) {
                  var rt, Bt, kt, St = "";
                  for (rt = -NW[0]; ++rt < tt.length;) xW(Bt = tt.charCodeAt(rt), kt = rt + NW[0] < tt.length ? tt.charCodeAt(rt + NW[0]) : NW[2]), 55296 <= Bt && Bt <= 56319 && 56320 <= kt && kt <= 57343 && xW(Bt = 65536 + ((Bt & NW[68]) << NW[74]) + (kt & NW[68]), rt++), Bt <= NW[55] ? St += String.fromCharCode(Bt) : Bt <= 2047 ? St += String.fromCharCode(NW[114] | Bt >>> NW[21] & NW[69], NW[4] | Bt & NW[20]) : Bt <= NW[76] ? St += String.fromCharCode(224 | Bt >>> NW[24] & NW[62], NW[4] | Bt >>> NW[21] & NW[20], NW[4] | Bt & NW[20]) : Bt <= 2097151 && (St += String.fromCharCode(240 | Bt >>> NW[53] & NW[23], NW[4] | Bt >>> NW[24] & NW[20], NW[4] | Bt >>> NW[21] & NW[20], NW[4] | Bt & NW[20]));
                  return St
                }

                function xt(...tt) {
                  for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = Array(tt[NW[2]].length >> NW[27])), tt[NW[1]] = NW[2]; tt[NW[1]] < tt[NW[30]].length; tt[NW[1]]++) tt[NW[30]][tt[NW[1]]] = NW[2];
                  for (tt[NW[1]] = NW[2]; tt[NW[1]] < tt[NW[2]].length * NW[10]; tt[NW[1]] += NW[10]) tt[NW[30]][tt[NW[1]] >> NW[54]] |= (tt[NW[2]].charCodeAt(tt[NW[1]] / NW[10]) & NW[11]) << NW[73] - tt[NW[1]] % NW[71];
                  return tt[NW[30]]
                }

                function nt(...tt) {
                  for (xW(tt[NW[12]] = NW[0], tt[NW[72]] = ""), tt[NW[27]] = NW[2]; tt[NW[27]] < tt[NW[2]].length * NW[71]; tt[NW[27]] += NW[10]) tt[NW[72]] += String.fromCharCode(tt[NW[2]][tt[NW[27]] >> NW[54]] >>> NW[73] - tt[NW[27]] % NW[71] & NW[11]);
                  return tt[NW[72]]
                }

                function Ut(tt, rt) {
                  return tt >>> rt | tt << NW[71] - rt
                }

                function Mt(...tt) {
                  return tt[NW[12]] = NW[27], tt[NW[2]] >>> tt[NW[0]]
                }

                function it(...tt) {
                  return tt[NW[12]] = NW[15], tt[NW[2]] & tt[NW[0]] ^ ~tt[NW[2]] & tt[NW[27]]
                }

                function Wt(...tt) {
                  return tt[NW[12]] = NW[15], tt[NW[2]] & tt[NW[0]] ^ tt[NW[2]] & tt[NW[27]] ^ tt[NW[0]] & tt[NW[27]]
                }

                function ft(...tt) {
                  return tt[NW[12]] = NW[0], Ut(tt[NW[2]], NW[27]) ^ Ut(tt[NW[2]], NW[37]) ^ Ut(tt[NW[2]], 22)
                }

                function Kt(...tt) {
                  return tt[NW[12]] = NW[0], Ut(tt[NW[2]], NW[21]) ^ Ut(tt[NW[2]], 11) ^ Ut(tt[NW[2]], 25)
                }

                function Zt(...tt) {
                  return tt[NW[12]] = NW[0], Ut(tt[NW[2]], NW[23]) ^ Ut(tt[NW[2]], NW[53]) ^ Mt(tt[NW[2]], NW[15])
                }

                function Xt(...tt) {
                  return tt[NW[12]] = NW[0], Ut(tt[NW[2]], 17) ^ Ut(tt[NW[2]], NW[34]) ^ Mt(tt[NW[2]], NW[74])
                }

                function Qt(...rt) {
                  var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut;
                  for (xW(rt[NW[12]] = NW[27], rt[NW[30]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), rt[NW[15]] = new Array(NW[75])), xW(rt[NW[2]][rt[NW[0]] >> NW[54]] |= NW[4] << NW[73] - rt[NW[0]] % NW[71], rt[NW[2]][(rt[NW[0]] + NW[75] >> NW[5] << NW[17]) + NW[62]] = rt[NW[0]]), dt = NW[2]; dt < rt[NW[2]].length; dt += NW[56]) {
                    for (xW(Bt = rt[NW[30]][NW[2]], kt = rt[NW[30]][NW[0]], St = rt[NW[30]][NW[27]], Nt = rt[NW[30]][NW[15]], gt = rt[NW[30]][NW[17]], Lt = rt[NW[30]][NW[54]], Yt = rt[NW[30]][NW[21]], Dt = rt[NW[30]][NW[23]]), xt = NW[2]; xt < NW[75]; xt++) xW(xt < NW[56] ? rt[NW[15]][xt] = rt[NW[2]][xt + dt] : rt[NW[15]][xt] = wt(wt(wt(Xt(rt[NW[15]][xt - NW[27]]), rt[NW[15]][xt - NW[23]]), Zt(rt[NW[15]][xt - NW[62]])), rt[NW[15]][xt - NW[56]]), nt = wt(wt(wt(wt(Dt, Kt(gt)), it(gt, Lt, Yt)), tt[NW[29]][xt]), rt[NW[15]][xt]), Ut = wt(ft(Bt), Wt(Bt, kt, St)), Dt = Yt, Yt = Lt, Lt = gt, gt = wt(Nt, nt), Nt = St, St = kt, kt = Bt, Bt = wt(nt, Ut));
                    xW(rt[NW[30]][NW[2]] = wt(Bt, rt[NW[30]][NW[2]]), rt[NW[30]][NW[0]] = wt(kt, rt[NW[30]][NW[0]]), rt[NW[30]][NW[27]] = wt(St, rt[NW[30]][NW[27]]), rt[NW[30]][NW[15]] = wt(Nt, rt[NW[30]][NW[15]]), rt[NW[30]][NW[17]] = wt(gt, rt[NW[30]][NW[17]]), rt[NW[30]][NW[54]] = wt(Lt, rt[NW[30]][NW[54]]), rt[NW[30]][NW[21]] = wt(Yt, rt[NW[30]][NW[21]]), rt[NW[30]][NW[23]] = wt(Dt, rt[NW[30]][NW[23]]))
                  }
                  return rt[NW[30]]
                }

                function wt(...tt) {
                  return xW(tt[NW[12]] = NW[27], tt[NW[30]] = (tt[NW[2]] & NW[76]) + (tt[NW[0]] & NW[76]), tt[-NW[77]] = (tt[NW[2]] >> NW[56]) + (tt[NW[0]] >> NW[56]) + (tt[NW[30]] >> NW[56])), tt[-NW[77]] << NW[56] | tt[NW[30]] & NW[76]
                }
                return xW(tt[NW[12]] = NW[2], tt[-NW[53]] = NW[2], tt[-NW[67]] = ""), tt[NW[29]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: rt,
                  b64: kt,
                  any: St,
                  hex_hmac: Bt,
                  b64_hmac: kt,
                  any_hmac: St
                }
              }(), console.log(tt[-NW[78]]))
            }(), xW([
              [tt[NW[79]], tt[NW[0]], tt[NW[19]]], tt[NW[15]]
            ] = SW, console[rt(NW[41])]("" + tt[NW[79]][rt(141)](".") + (rt(142) + rt(NW[16])) + tt[NW[19]][rt(NW[64]) + "me"] + rt(145) + tt[NW[0]]))
          }
        }), rt === Nt(146) + Nt(147)) {
        function Dt(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = '#klsiOrmtdjAB"Whz~`$[p/:bT15IvuVSwC9y@);<(x8Z>ND7acL{e=og2?fMH6K!]RXGQ^+|Y34_.0EnPFq&U*%}J,', tt[-NW[80]] = "" + (tt[NW[2]] || ""), tt[NW[29]] = tt[-NW[80]].length, tt[NW[82]] = [], tt[NW[49]] = NW[2], tt[NW[21]] = NW[2], tt[NW[81]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[29]]; tt[NW[10]]++)
            if (tt[NW[3]] = tt[NW[30]].indexOf(tt[-NW[80]][tt[NW[10]]]), tt[NW[3]] !== -NW[0])
              if (tt[NW[81]] < NW[2]) tt[NW[81]] = tt[NW[3]];
              else {
                xW(tt[NW[81]] += tt[NW[3]] * NW[32], tt[NW[49]] |= tt[NW[81]] << tt[NW[21]], tt[NW[21]] += (tt[NW[81]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(tt[NW[82]].push(tt[NW[49]] & NW[11]), tt[NW[49]] >>= NW[10], tt[NW[21]] -= NW[10])
                } while (tt[NW[21]] > NW[23]);
                tt[NW[81]] = -NW[0]
              } return tt[NW[81]] > -NW[0] && tt[NW[82]].push((tt[NW[49]] | tt[NW[81]] << tt[NW[21]]) & NW[11]), LW(tt[NW[82]])
        }

        function dt(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = Dt(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }

        function xt() {
          var tt, rt, Bt;

          function kt(...tt) {
            return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = function(...tt) {
              for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = '1GWhTEYqD(;xpoe$,s?M5ZQRuXV3~Ha=vKn]d7/Cli4F[9Om}6"2.U8fyt0{&S):_g>#!BNJzAIPL<|%w*bkrc+^@`j', tt[NW[83]] = "" + (tt[NW[2]] || ""), tt[NW[15]] = tt[NW[83]].length, tt[NW[17]] = [], tt[NW[49]] = NW[2], tt[NW[50]] = NW[2], tt[NW[31]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[15]]; tt[NW[10]]++)
                if (tt[NW[5]] = tt[NW[30]].indexOf(tt[NW[83]][tt[NW[10]]]), tt[NW[5]] !== -NW[0])
                  if (tt[NW[31]] < NW[2]) tt[NW[31]] = tt[NW[5]];
                  else {
                    xW(tt[NW[31]] += tt[NW[5]] * NW[32], tt[NW[49]] |= tt[NW[31]] << tt[NW[50]], tt[NW[50]] += (tt[NW[31]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                    do {
                      xW(tt[NW[17]].push(tt[NW[49]] & NW[11]), tt[NW[49]] >>= NW[10], tt[NW[50]] -= NW[10])
                    } while (tt[NW[50]] > NW[23]);
                    tt[NW[31]] = -NW[0]
                  } return tt[NW[31]] > -NW[0] && tt[NW[17]].push((tt[NW[49]] | tt[NW[31]] << tt[NW[50]]) & NW[11]), LW(tt[NW[17]])
            }(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
          }
          xW(tt = kt(149) + kt(150) + kt(NW[81]) + kt(NW[65]) + kt(153) + kt(154) + "om", rt = kt(155) + kt(156) + kt(157) + kt(158) + "?", Bt = kt(159) + kt(160) + kt(NW[108]) + kt(NW[89]), tt.match(rt + Bt))
        }
        dt(148) in DW && xt(), SW = []
      }
      if (rt === Nt(163) + Nt(164)) {
        function nt(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = '5fPeHtVBJiSlNAEUTLjprmKYkXZdohnDcqQIWsCg;a0(R3M?yxFOw+~_G9b8v.>%#/u$)2{6@*^`1z<}]":|=&[4,!7', tt[-NW[84]] = "" + (tt[NW[2]] || ""), tt[NW[15]] = tt[-NW[84]].length, tt[NW[17]] = [], tt[-NW[87]] = NW[2], tt[NW[88]] = NW[2], tt[NW[86]] = -NW[0]), tt[-NW[85]] = NW[2]; tt[-NW[85]] < tt[NW[15]]; tt[-NW[85]]++)
            if (tt[NW[5]] = tt[NW[0]].indexOf(tt[-NW[84]][tt[-NW[85]]]), tt[NW[5]] !== -NW[0])
              if (tt[NW[86]] < NW[2]) tt[NW[86]] = tt[NW[5]];
              else {
                xW(tt[NW[86]] += tt[NW[5]] * NW[32], tt[-NW[87]] |= tt[NW[86]] << tt[NW[88]], tt[NW[88]] += (tt[NW[86]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(tt[NW[17]].push(tt[-NW[87]] & NW[11]), tt[-NW[87]] >>= NW[10], tt[NW[88]] -= NW[10])
                } while (tt[NW[88]] > NW[23]);
                tt[NW[86]] = -NW[0]
              } return tt[NW[86]] > -NW[0] && tt[NW[17]].push((tt[-NW[87]] | tt[NW[86]] << tt[NW[88]]) & NW[11]), LW(tt[NW[17]])
        }

        function Ut(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = nt(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }

        function Mt() {
          console.log((function(...tt) {
            for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = NW[2], tt[NW[27]] = {}, tt[NW[89]] = NW[2], tt[-NW[63]] = NW[2], tt[NW[90]] = NW[2], tt[NW[50]] = tt[NW[2]].length), tt[NW[31]] = NW[2]; tt[NW[31]] < tt[NW[50]]; tt[NW[31]]++) {
              for (xW(tt[NW[27]] = {}, tt[NW[89]] = NW[2], tt[-NW[63]] = NW[0]), tt[NW[10]] = tt[NW[31]] + NW[0]; tt[NW[10]] < tt[NW[50]]; tt[NW[10]]++) tt[NW[2]][tt[NW[31]]].x !== tt[NW[2]][tt[NW[10]]].x || tt[NW[2]][tt[NW[31]]].y !== tt[NW[2]][tt[NW[10]]].y ? (tt[NW[2]][tt[NW[31]]].y === tt[NW[2]][tt[NW[10]]].y ? tt[NW[90]] = Number.MAX_SAFE_INTEGER : tt[NW[90]] = (tt[NW[2]][tt[NW[31]]].x - tt[NW[2]][tt[NW[10]]].x) / (tt[NW[2]][tt[NW[31]]].y - tt[NW[2]][tt[NW[10]]].y), tt[NW[27]][tt[NW[90]]] || (tt[NW[27]][tt[NW[90]]] = NW[2]), xW(tt[NW[27]][tt[NW[90]]]++, tt[NW[89]] = Math.max(tt[NW[89]], tt[NW[27]][tt[NW[90]]]))) : tt[-NW[63]]++;
              xW(tt[NW[89]] += tt[-NW[63]], tt[NW[30]] = Math.max(tt[NW[30]], tt[NW[89]]))
            }
            return tt[NW[30]]
          }))
        }

        function it() {
          var rt = function(...rt) {
            return Ut(166) + NW[6] in DW && function(...tt) {
              function rt() {}
              tt[NW[12]] = NW[2], xW(tt[NW[1]] = function(...tt) {
                for (xW(tt[NW[12]] = NW[27], tt[NW[27]] = NW[2], tt[NW[92]] = NW[2], tt[NW[29]] = new rt(NW[2]), tt[NW[54]] = tt[NW[29]], tt[NW[21]] = tt[NW[2]], tt[NW[50]] = tt[NW[0]]); tt[NW[21]] !== NW[91] || tt[NW[50]] !== NW[91];) xW(tt[NW[92]] = (tt[NW[21]] ? tt[NW[21]].val : NW[2]) + (tt[NW[50]] ? tt[NW[50]].val : NW[2]) + tt[NW[27]], tt[NW[27]] = Math.floor(tt[NW[92]] / NW[74]), tt[NW[54]].next = new rt(tt[NW[92]] % NW[74]), tt[NW[54]] = tt[NW[54]].next, tt[NW[21]] = tt[NW[21]] ? tt[NW[21]].next : NW[91], tt[NW[50]] = tt[NW[50]] ? tt[NW[50]].next : NW[91]);
                return tt[NW[27]] && (tt[NW[54]].next = new rt(tt[NW[27]])), tt[NW[29]].next
              }, console.log(tt[NW[1]]))
            }(), SW = rt, Yt[tt].apply(this)
          };
          if (kt[tt]) {
            function Bt(...tt) {
              function rt() {}
              tt[NW[12]] = NW[2], xW(tt[-NW[94]] = function(...tt) {
                for (xW(tt[NW[12]] = NW[27], tt[NW[30]] = NW[2], tt[-NW[0]] = NW[2], tt[NW[17]] = new rt(NW[2]), tt[NW[93]] = tt[NW[17]], tt[NW[27]] = tt[NW[2]], tt[NW[23]] = tt[NW[0]]); tt[NW[27]] !== NW[91] || tt[NW[23]] !== NW[91];) xW(tt[-NW[0]] = (tt[NW[27]] ? tt[NW[27]].val : NW[2]) + (tt[NW[23]] ? tt[NW[23]].val : NW[2]) + tt[NW[30]], tt[NW[30]] = Math.floor(tt[-NW[0]] / NW[74]), tt[NW[93]].next = new rt(tt[-NW[0]] % NW[74]), tt[NW[93]] = tt[NW[93]].next, tt[NW[27]] = tt[NW[27]] ? tt[NW[27]].next : NW[91], tt[NW[23]] = tt[NW[23]] ? tt[NW[23]].next : NW[91]);
                return tt[NW[30]] && (tt[NW[93]].next = new rt(tt[NW[30]])), tt[NW[17]].next
              }, console.log(tt[-NW[94]]))
            }
            Ut(167) + "4" in DW && Bt(),
              function() {
                function tt(tt) {
                  var rt, Bt, kt, St, Nt, gt, Lt, Yt = '/ckrAKuj_R),3wa%6*Vos=.[~q${GiH^?JU2xtXM#BhTlOC]:I1(zP<>Nfv8|dbZ04eny+5LYW"!mQD@S7&`Eg9F};p';
                  for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
                    var Dt = Yt.indexOf(rt[Lt]);
                    if (Dt !== -NW[0])
                      if (gt < NW[2]) gt = Dt;
                      else {
                        xW(gt += Dt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                        do {
                          xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                        } while (Nt > NW[23]);
                        gt = -NW[0]
                      }
                  }
                  return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
                }

                function rt(...rt) {
                  return rt[NW[12]] = NW[0], typeof Hi[rt[NW[2]]] === NW[18] ? Hi[rt[NW[2]]] = tt(vi[rt[NW[2]]]) : Hi[rt[NW[2]]]
                }
                rt(NW[116]) + "r" in DW && Bt();

                function Bt() {
                  var tt, rt = function(...rt) {
                    return rt[NW[12]] = NW[27], tt({}, rt[NW[2]], rt[NW[0]])
                  };
                  xW(tt = function(...rt) {
                    if (xW(rt[NW[12]] = NW[15], rt[NW[30]] = {}), rt[NW[2]][rt[NW[0]] + rt[NW[27]]] !== NW[59]) return rt[NW[2]][rt[NW[0]] + rt[NW[27]]];
                    if (rt[NW[0]] === rt[NW[27]]) return NW[99];
                    for (rt[NW[1]] = NW[2]; rt[NW[1]] < rt[NW[0]].length; rt[NW[1]]++) rt[NW[30]][rt[NW[0]][rt[NW[1]]]] === NW[59] && (rt[NW[30]][rt[NW[0]][rt[NW[1]]]] = NW[2]), rt[NW[30]][rt[NW[27]][rt[NW[1]]]] === NW[59] && (rt[NW[30]][rt[NW[27]][rt[NW[1]]]] = NW[2]), xW(rt[NW[30]][rt[NW[0]][rt[NW[1]]]]++, rt[NW[30]][rt[NW[27]][rt[NW[1]]]]--);
                    for (rt[NW[54]] in rt[NW[30]])
                      if (rt[NW[30]][rt[NW[54]]] !== NW[2]) return rt[NW[2]][rt[NW[0]] + rt[NW[27]]] = NW[98], NW[98];
                    for (rt[NW[19]] = NW[0]; rt[NW[19]] < rt[NW[0]].length; rt[NW[19]]++)
                      if (tt(rt[NW[2]], rt[NW[0]].substr(NW[2], rt[NW[19]]), rt[NW[27]].substr(NW[2], rt[NW[19]])) && tt(rt[NW[2]], rt[NW[0]].substr(rt[NW[19]]), rt[NW[27]].substr(rt[NW[19]])) || tt(rt[NW[2]], rt[NW[0]].substr(NW[2], rt[NW[19]]), rt[NW[27]].substr(rt[NW[27]].length - rt[NW[19]])) && tt(rt[NW[2]], rt[NW[0]].substr(rt[NW[19]]), rt[NW[27]].substr(NW[2], rt[NW[27]].length - rt[NW[19]]))) return rt[NW[2]][rt[NW[0]] + rt[NW[27]]] = NW[99], NW[99];
                    return rt[NW[2]][rt[NW[0]] + rt[NW[27]]] = NW[98], NW[98]
                  }, console.log(rt))
                }
              }()
          }
          return rt
        }
        Ut(165) in DW && Mt(), Lt = kW[tt] || (kW[tt] = it())
      } else {
        function Wt(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = '>DGmasigXAcFhVeQLWIJOHEKxPv8[$jn%`?)l~Z:STRCz=4B!M<^]&5N27p/|Yu10qbf9@wr{yt;Uk3o*,d"+(#_6.}', tt[NW[27]] = "" + (tt[NW[2]] || ""), tt[NW[15]] = tt[NW[27]].length, tt[NW[17]] = [], tt[-NW[96]] = NW[2], tt[NW[50]] = NW[2], tt[NW[95]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[15]]; tt[NW[10]]++)
            if (tt[NW[5]] = tt[NW[0]].indexOf(tt[NW[27]][tt[NW[10]]]), tt[NW[5]] !== -NW[0])
              if (tt[NW[95]] < NW[2]) tt[NW[95]] = tt[NW[5]];
              else {
                xW(tt[NW[95]] += tt[NW[5]] * NW[32], tt[-NW[96]] |= tt[NW[95]] << tt[NW[50]], tt[NW[50]] += (tt[NW[95]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(tt[NW[17]].push(tt[-NW[96]] & NW[11]), tt[-NW[96]] >>= NW[10], tt[NW[50]] -= NW[10])
                } while (tt[NW[50]] > NW[23]);
                tt[NW[95]] = -NW[0]
              } return tt[NW[95]] > -NW[0] && tt[NW[17]].push((tt[-NW[96]] | tt[NW[95]] << tt[NW[50]]) & NW[11]), LW(tt[NW[17]])
        }

        function ft(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = Wt(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }

        function Kt() {
          var tt;
          xW(tt = function(rt, Bt, kt, St, Nt, gt, Lt) {
            var Yt = NW[98];
            return gt >= kt.length ? NW[99] : Lt["" + St + Nt + gt] !== NW[59] ? Lt["" + St + Nt + gt] : (kt[gt] === rt[St] && kt[gt] === Bt[Nt] ? Yt = tt(rt, Bt, kt, St + NW[0], Nt, gt + NW[0], Lt) || tt(rt, Bt, kt, St, Nt + NW[0], gt + NW[0], Lt) : kt[gt] === rt[St] ? Yt = tt(rt, Bt, kt, St + NW[0], Nt, gt + NW[0], Lt) : kt[gt] === Bt[Nt] && (Yt = tt(rt, Bt, kt, St, Nt + NW[0], gt + NW[0], Lt)), Lt["" + St + Nt + gt] = Yt, Yt)
          }, console.log((function(...rt) {
            return xW(rt[NW[12]] = NW[15], rt[-NW[97]] = {}), rt[NW[27]].length !== rt[NW[2]].length + rt[NW[0]].length ? NW[98] : tt(rt[NW[2]], rt[NW[0]], rt[NW[27]], NW[2], NW[2], NW[2], rt[-NW[97]])
          })))
        }
        ft(168) + "m" in DW && Kt(), Lt = Yt[tt]()
      }
      if (Bt === Nt(169) + Nt(NW[47])) {
        function Zt(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt;
          for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
            var Yt = 'OrpT<{KDx?1LqudbF>zQs9+5nvoXMP#fymGV*lCwhE,.;2@8B/ec^S:j=_JR$Y6UWkHINa")&}4!]%7[|`ZgAit(03~'.indexOf(rt[Lt]);
            if (Yt !== -NW[0])
              if (gt < NW[2]) gt = Yt;
              else {
                xW(gt += Yt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                } while (Nt > NW[23]);
                gt = -NW[0]
              }
          }
          return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
        }

        function Xt(...tt) {
          return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = Zt(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
        }

        function Qt(...tt) {
          xW(tt[NW[12]] = NW[2], tt[NW[88]] = function(...rt) {
            return rt[NW[12]] = NW[27], tt[NW[1]]({}, rt[NW[2]], rt[NW[0]])
          }, tt[NW[1]] = function(rt, Bt, kt) {
            var St, Nt, gt, Lt = {};
            if (rt[Bt + kt] !== NW[59]) return rt[Bt + kt];
            if (Bt === kt) return NW[99];
            for (St = NW[2]; St < Bt.length; St++) Lt[Bt[St]] === NW[59] && (Lt[Bt[St]] = NW[2]), Lt[kt[St]] === NW[59] && (Lt[kt[St]] = NW[2]), xW(Lt[Bt[St]]++, Lt[kt[St]]--);
            for (Nt in Lt)
              if (Lt[Nt] !== NW[2]) return rt[Bt + kt] = NW[98], NW[98];
            for (gt = NW[0]; gt < Bt.length; gt++)
              if (tt[NW[1]](rt, Bt.substr(NW[2], gt), kt.substr(NW[2], gt)) && tt[NW[1]](rt, Bt.substr(gt), kt.substr(gt)) || tt[NW[1]](rt, Bt.substr(NW[2], gt), kt.substr(kt.length - gt)) && tt[NW[1]](rt, Bt.substr(gt), kt.substr(NW[2], kt.length - gt))) return rt[Bt + kt] = NW[99], NW[99];
            return rt[Bt + kt] = NW[98], NW[98]
          }, console.log(tt[NW[88]]))
        }
        return Xt(NW[44]) + "W" in DW && Qt(), {
          [Xt(NW[86]) + Xt(173)]: Lt
        }
      }
      return Lt
    }

    function xW() {
      xW = function() {}
    }
    xW(Hi = {}, vi = ['vGdRoCo7?KR,WlcU$uk7^D]2aa9Q:VItp"e/r&6HZa', "ukrFl;Rtc})bMUKrKqk7=;6HW5*KsGskp%1", "?de?gDwpc.mEW_+", "*=ugdC7.@{c|Lz`f6LBZlGnt**Ph9aa", 'ics=[VS7k8V@HW#j(Syvjh8d9{VpwTtfh"@Z`&vLv%R@p[kq:OTy;vFL6', "~k1F$07djk0Egbxq$c1EZo#vSLeH`Idt=P)", "F=qFU99=dwvHmz", "6}N/q^Kz", '(+|RW7"pgJHwjDZe,OsM/GW?*8hn6o[Y9Iu^c<^K6', "vGKe3@e{m!c|bAeN7ZS%Mond^{1~Pbtfd%g@]%&PMLm)9bHtzL1", '[P,eXW}HnKV9#VzN3g%giv"*?/LM)', '4<97EP,)N80@@HQbjPi6pA}Nz%2>clgNKl~[#vfh"/YkwN$H', "A7heU<Kzel>R+f%j<o`ZaCp{6", "7%1@.28h).8?:;Krkjw?oV)w:}(Q$Dgd{1xFM3_vRlF,0W/", "/PTsLCf8Ea}Pd1", "Ye*e;Ao82kuRI10cEebexu/Ktk", "QqS%WUZ8E.G6E1NZMP>RAUx{8SZV83x*?%h2wC4", 'Q2LE~DI)&SAGSN{jUUmvejEvjk^9NF4N%%"7z{5z', "[dy?0D.d3xFBBwSdmO=v77/NxSSRGa[YAoM?UU$=):h?;5*c^=U?k", 'doD{F2Z~1"uL9aekMUa"C~b~P%`V=3`*84', '`kQnAR%vHkoRVG1k{OO/=;Hvr!*~1_xA)"R7);o.$}2Q"N]t', 'qdj"u2CK1*/P91', "X72e?;.)", 'dEK7s3V.U*`n/;Tj!"$<WKAL;8DEwNek_l|^r9@|C%D>7_&h>u^eaow?V$H', "CO,2mv}K451TrU.rVk+=oC[)", "r=ln;n$H%*wPl[4YO7T%yA<)(SQ/e61p<8f=", '.k2Egi3W!%)s3N]Qz"|^]RvBwJlb4a"q[o)', 'FPfgaN3.WaQ1"0Jg6qI+,uGB`x#EOGbh0pa^7B/B@x[7?qo**Bj7WPU?Z}', ';lzb7>,dwLu:nK~fX{e?qiZ?pK>Eh_kfvo7E]i@|1"_e)', 'uUzFhi"{L}mpxzSdl<xE8Br9bk*V&aYA', '&=,+ZyPM$5/78G]t5GO2Y%59q!{gL[4dG7v{Ejo?RKgcED@*b"YFDOHz', '%cQZ}2jj98Hb(ooA%%9"]O;?J$ZIi9lqto=?T;EvJ*$IO6', "wBevRN.)<56|fI}", "d==?4|*hUKnx.KMrRdfR)5yK${B61q?Z<Sv@}", '>"1e(yS)KSwUZzDcwL5{;Oc$Rk~@>V&rfeI+', "DSnvCUGB1", "9O^o(8_9]uvR8HEd9ccFj&Owz%I@45^fR&B?RG:BS58@^5zL.u`e#O4", 'ru{?r>L+K!<RQqMe2u;=B.UhG:_@{GbrUoy"ao.)}k4PU<kbpS{6tP7dP"`1)', "WoBn>5o?z.v:blyj514sXvK#Kl,xIAYAd5+bn0@)", "J8~{dWfw_aJZ5INLj!52|n#9_}i@W_w!", "cP!@0IXi:}B?^ape}YW6U3eW.{qkJN:MolP{n7aW6", "/YBnK{x)", 'n!y?7_:M}JHKFDVp+<BZ]A[~"kX+v1Cg(RS7JDP#)"7R9Wbd&dT"', ",7e/+5Zh?$22)", "I![?D8W~=", '*a:7~C/M~!"b[N4NdSevwC[{#*h1_VJggPdM#C;)%wr', "@SG74K}v?/b=g1", 'q"~+C<<WkL`ZUG0clUQg<~uHP8wFmAUpYu!n5KW.ZaT=kG6M', "jSWv(Aj};5i;bC`qG!%^T^<)", "%SYeyV>Hh}@)f_2p]S{gW~dW%*@2ll8ci76[v>Je?$|&U6", "<qPC]R)wkLbk@G(T!.ky;Ag96", ':c^ea^)*lLEcmzpdNa|gsRMHo$TM=3ihJ5T"M3!v:%1FmIl', "#k^e>FQ+%$IEa_.e", '5%+7}n(v~lJ|Y_[UDO{/NI6H]lz~zqMH(c`2hik{]k[dQ[gt%%9".5vz', "<7p7dv*{&S29>qKh5Sz", 'a%,[Zv"tl.J1ZqXeeYovpoH+C*%h`DSHMUcE#sTv6', "=e1[py:}Ea,hrpuMx}iox#oe}lu)L3vjgUyvUIww8u(N)", "9!x@s9fW=KaPol3koP0q,;gL:%zwWz=Z^7,EF^:HTL[z>w^AA%2@}", ',cm")#=KQ$Tc[TwA1d#vH', "n%HR*o~w/ui.s6Gqtk3/`U5Mjw4~`WDb]!MvTnN9/l", "4h>n>5V7;}o@rzMH", "mSQ<>F4", "CoVZ9o$K|+1|mh9cNGpE)|jM|aL|zAuN*od6", 'dE&<@V&L5lMw{T,M|U%^)0.7/!&^Ml{jMB;7N%2Lmw5&,K^A)"1', "0G.<O<Y?^IP@z_}AKGfg/un.pkb", "or?^sh_H;Le/iG%g@lf6KF$2v%@NUTTb6Yd<8@x;bIk_1_1pi4", '^d}eS;R8Saf|gW^*&"3Z2;C#KlW<:;TfN5z', 'd"mg12O8LajR^H&gIqygiO,7;}ReJ5sUZd0[g', '6:QRfPR~(K6whKMkt7i6xCX?${PJ,_uHZ"|^J8`}%$/b/UhM>PPn!o4', 'HE#Ze3wW9"W:SF>U2G|^mom8wJx/1Cl', "q!B^cIKzX!UGA<1L`jQ6L", "12^[h<9B18FgPIsd#O=vgI|w:aD2ZWXg~S=Z12^BqkD@}b~qn=1", "=5JZuK]u#KF@K<jLLB*2H8W?T83L&D<fyureP5f*C8~@O<^*", 'Rl"~N&:=.+R6w0ZU+83^j%_B>*>aL[ehdeW<804', "&d1F@O@?4:#>Uw$kmG4bkNjjzaE!JT9cHPO/", '7Zxedv%vd!0L;N9j1"0qzBD|!$zM.A$r6o[^9uS8^xvg]<1M', 'j}=^_CjNmwmLKw8c`2On[cjHT:~LjD0b"U1', "J=,eJ^:}C}hc:Ul", 'j8y<L^>K;};,2p<q#74"!V$L@{@@^DIe&SreA_k{?', 'Y8og"uo798>h(1%g]IDq7_S7Nw;x!1', 'GoH=aAFB=n]Nc<Hrbom%.cs./u"~!Npeil$":;xpu.F,(IZk(Sq~0v*w?', "w5U/|C&Bw:0EFDRpJaYEyGR)?K@NH1HtJ)", 'd=t~&0`KYlau,K6Yh"1', 'L%1@@;n.J*;a"FKga<GbzF#v|&!!jI.MVOJ6', "s1iq.|*;xIWxx_?Af7F%!AZ~~kE|hK9jYuA?", 'rSy?)0>#"n,91q~fqo+bO.g96', ":O]+Mv+#xIlULUwf+B/FB>ShNwmLEDIrvOovPG!BGa9{RNRZ$Pz", 'EUW"O@nh{K`', "wBM<O&*?KxZ|C_Ob#IH%tR:99L1K:;#gs5Og:2idyI=w41", "v%2e%.O~%K|pWK+", "%l9<7K$KXktI~A6HZP<+zNI)", "R&SE=#bW=$2@?A.r*Bp7pD?m#$i)6asda8i2!", "ZB3g$Nfw.}Hug1Lfs8QsNWd?+/q/*q)Y`7L7B3AL0*Y9^bng4e)%w", "PRMg|D(#[wY:$IHhbBi?O.U?Z.j^fA9bl<e6ejfWlaHK>wFAV=1", '%Sl"|n0}>$N^}F<fWZ:+K@PBt!2<)', "`8QRB.ML:aSR_p8d]SE71{$LP%6W)", ',dp7W.~)C*Y:"G"f*"N@@C_jKl_Q61', "foW6_;O*5k9.jo;jMe&%85gz", '}LQvmA2cX!2,q[[YW"M6bAAvOL3xQ;kfe5dgwC/Kv8EVdCj*&!/b8{9=bkt', "XG(%k^GB+kcJ]pcMHP?%?{deW+#>XN)kM8A?ou&v$LE1zpZk2r1", 'v"%ZyN7.6', '+8W"4cg+E.$J@H$r3uI/5@lB..,94', "&uJZ)fqM75%RJT6Z.Gf^jh/B@uK?V56Y|>j=", 'vO97C&1.,"hZTo_j`}cE1;O8ca*Z`IZU@7Wv%B4', "$1dsE%`zOlCJjo(g^I>6Y~D)", 'hGa"Qo##T}ZF*bdjuu{Z@V?w$"S&><{t%O5ekAR?X!"bIK8t', 'Lohe{~THux$.6D{g:%ygr9Ezh%9<ZA*boUJ2KBE$&!H13G"Z,cH":G7i6', ')"en4|_H9{m@g1Ikn!E=Zv"wTa', "YZE=4Bp?A*!ni94MygZ<q", "Pu97[|x;kaJ^nb6YEU:EJ", "ejmRi^z>9LPa(a0c}<6@}", "zhV28FlvP*H/QUId)<Le2V/BC}wFr_1p/85/", "ip#v}23dpu1=@6", "*EL7XAQKL52e2VKNXG|R87phTa*VQlPZ)6C+9C9c.+k70W7bH7%<q^4", "0OU2PF>Mh8r9&6_g<O[/u|Vd4.G&0D,L9S2@]Aeh1", ')LJ/#8H+?KvR&b/*w6J2O_CKXK]@);Tq3"f^EoK21"8RDz(e)hM?KBO8^xfc)', "}oavyNEM`S+wu;aqs86@|8E#$}xGVG7b;4", 'H7m^dCs8;"', "Y!k74no?Xl<IqU.r8G@oDOAMQKf/:wGcy>qeNWML9}", '".87wGS8v%K', "caLH@,GR", "~c%g$NGz", ":7AZ@;!z", "pM1F2zsv", "[CQE6siu", "Er1;Rh{:", "Xb|O", "`d&pq9wjlQA79s%9<ofO$9IbU>", "?[J~tIF{.O$IeFG<r7F24eAfC>", "HM424w]s@;?|l5[)J<]p`E)zO<", "g+fnz{9C", 'nr"wZ[!u', "~{F~=j]u", "*Wg3t", "~{F~4`iK", 'YR"8^', "j8l.^Wa;^d0iBWS&.I.,", "W@B,6!kOf!.R{n2zKK)1", "LYk+f>D>TmP~x&+;r!RC", '>~eb[z"G)1Fu3s#Z(j3`', "}9x[OZA", "_OdBy", "=XLz36;:", "(HlfW&A", "0Wb(j0je", "cXyliL(A", ":Yva[_pv", "DyN8!", "h1:_xnxl", "wDb3mPw1", "EcsYU&%G", "BN[=>@KG", "6sl3FNiG", "0n[VK|?W", "T]CL|JOW", ']I[=)<)u":~gWo~F;Th', "RG6D,F0uz;$}Wo3]p2G", "+X_3WzOYzeUNGT<l=Oh", "~F1(~!3PNf$2Wo{swXG", "H$#v9w/W`{>6N7pvfRFV5l*2]SY}Xu+,bX:a4^[dYS..NG", 'URa6x/62]S"6h/S]yyUJ3_Y_F)>6W6?eH}}3j~c:fsm:eW', "%yxVb=BsY,Ay7o;5hb`h#BOu;.$BBo9e87a6Gd62]S{OiT", "YYEV_dP2Q.NyKoOZ3YEV;/<2(xIyZo1?<Xy3iNWI0DCAAG", "h4|801Tu", "RVx*Y", "U(Do4Cxf", "!O>H1ymf", 'tht^:"~P', "WA4aa!AD", "0?b2C<Tu", "~x$0!", "H>V&~)np", "e:e&R[/r", "QyT{9", "dL&!N|Wc", "{)/s5OyH", "$u/WH<5B", "ii4ISW5(m^", "5^M:S/Dl", "^x2NY+G", "@O!g>}8Xi", "^x2NY+wl", "|Ya!", '7G=~O3"S', "PYrdM%fS", "^>ldCU%N", "mrTxD", 'x"V~Yu3S', "5^Kxw", "B>B6U#9S", "phsX8", "M5f&RgN", "<wDT3QCH", "hE;&seOH", "t1Ww7UyH", "7A$Yz^#T", "7J@b", "EtaYb4#T", "+(pB2o9?yNQey", "Y8I42ovH", "LcPm"]), xW(Ii = function(...tt) {
      xW(tt[NW[12]] = NW[2], tt[-NW[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[-NW[13]] = NW[59], tt[NW[14]] = []);
      try {
        xW(tt[-NW[13]] = Object, tt[NW[14]][NW[25]]("".__proto__.constructor.name))
      } catch (vi) {}
      tt: for (tt[NW[15]] = NW[2]; tt[NW[15]] < tt[-NW[16]][NW[12]]; tt[NW[15]]++) try {
        for (tt[-NW[13]] = tt[-NW[16]][tt[NW[15]]](), tt[NW[17]] = NW[2]; tt[NW[17]] < tt[NW[14]][NW[12]]; tt[NW[17]]++)
          if (typeof tt[-NW[13]][tt[NW[14]][tt[NW[17]]]] === NW[18]) continue tt;
        return tt[-NW[13]]
      } catch (vi) {}
      return tt[-NW[13]] || this
    }() || {}, Gi = Ii.TextDecoder, Ri = Ii.Uint8Array, Ei = Ii[NW[113]], tW = Ii.String || String, rW = Ii.Array || Array, BW = function(...tt) {
      return xW(tt[NW[12]] = NW[2], tt[-NW[26]] = new rW(NW[4]), tt[NW[0]] = tW[NW[22]] || tW.fromCharCode, tt[NW[19]] = []),
        function(rt) {
          var Bt, kt, St, Nt;
          for (xW(kt = void 0, St = rt[NW[12]], tt[NW[19]][NW[12]] = NW[2]), Nt = NW[2]; Nt < St;) xW(kt = rt[Nt++], kt <= NW[55] ? Bt = kt : kt <= 223 ? Bt = (kt & NW[69]) << NW[21] | rt[Nt++] & NW[20] : kt <= 239 ? Bt = (kt & NW[62]) << NW[24] | (rt[Nt++] & NW[20]) << NW[21] | rt[Nt++] & NW[20] : tW[NW[22]] ? Bt = (kt & NW[23]) << NW[53] | (rt[Nt++] & NW[20]) << NW[24] | (rt[Nt++] & NW[20]) << NW[21] | rt[Nt++] & NW[20] : (Bt = NW[20], Nt += NW[15]), tt[NW[19]][NW[25]](tt[-NW[26]][Bt] || (tt[-NW[26]][Bt] = tt[NW[0]](Bt))));
          return tt[NW[19]].join("")
        }
    }()), gW(NW[63]) in DW && function(...tt) {
      xW(tt[NW[12]] = NW[2], tt[NW[1]] = function(tt) {
        var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt = tt.length;
        if (xt < NW[27]) return NW[2];
        if (xW(rt = Math.max(...tt), Bt = Math.min(...tt)), rt === Bt) return NW[2];
        for (xW(kt = Array(xt - NW[0]).fill(Number.MAX_SAFE_INTEGER), St = Array(xt - NW[0]).fill(Number.MIN_SAFE_INTEGER), Nt = Math.ceil((rt - Bt) / (xt - NW[0])), gt = NW[2]), Lt = NW[2]; Lt < xt; Lt++) tt[Lt] !== Bt && tt[Lt] !== rt && xW(gt = Math.floor((tt[Lt] - Bt) / Nt), kt[gt] = Math.min(kt[gt], tt[Lt]), St[gt] = Math.max(St[gt], tt[Lt]));
        for (xW(Yt = Number.MIN_SAFE_INTEGER, Dt = Bt), dt = NW[2]; dt < xt - NW[0]; dt++) kt[dt] === Number.MAX_SAFE_INTEGER && St[dt] === Number.MIN_SAFE_INTEGER || xW(Yt = Math.max(Yt, kt[dt] - Dt), Dt = St[dt]);
        return Yt = Math.max(Yt, rt - Dt)
      }, console.log(tt[NW[1]]))
    }(), xW(kW = Object[gW(122)](NW[91]), SW = void 0), (() => {
      function tt(tt) {
        return typeof Hi[tt] === NW[18] ? Hi[tt] = function(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[NW[101]] = 'NHBafS[zdTm7b.XZ0hx%^K}tDG)sI_(4395eno$>E/=i+P1pF!:w?{lV#u,6kO2yq*vr;gLQWA"Mj&~C]|YURJ<8`@c', tt[NW[27]] = "" + (tt[NW[2]] || ""), tt[NW[29]] = tt[NW[27]].length, tt[NW[102]] = [], tt[NW[49]] = NW[2], tt[NW[50]] = NW[2], tt[-NW[55]] = -NW[0]), tt[-NW[100]] = NW[2]; tt[-NW[100]] < tt[NW[29]]; tt[-NW[100]]++)
            if (tt[NW[3]] = tt[NW[101]].indexOf(tt[NW[27]][tt[-NW[100]]]), tt[NW[3]] !== -NW[0])
              if (tt[-NW[55]] < NW[2]) tt[-NW[55]] = tt[NW[3]];
              else {
                xW(tt[-NW[55]] += tt[NW[3]] * NW[32], tt[NW[49]] |= tt[-NW[55]] << tt[NW[50]], tt[NW[50]] += (tt[-NW[55]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                do {
                  xW(tt[NW[102]].push(tt[NW[49]] & NW[11]), tt[NW[49]] >>= NW[10], tt[NW[50]] -= NW[10])
                } while (tt[NW[50]] > NW[23]);
                tt[-NW[55]] = -NW[0]
              } return tt[-NW[55]] > -NW[0] && tt[NW[102]].push((tt[NW[49]] | tt[-NW[55]] << tt[NW[50]]) & NW[11]), LW(tt[NW[102]])
        }(vi[tt]) : Hi[tt]
      }
      tt(175) in DW && function(...tt) {
        xW(tt[NW[12]] = NW[2], tt[NW[30]] = function(...tt) {
          for (xW(tt[NW[12]] = NW[0], tt[NW[0]] = NW[2], tt[NW[1]] = {}, tt[NW[15]] = NW[2], tt[NW[17]] = NW[2], tt[NW[54]] = NW[2], tt[NW[50]] = tt[NW[2]].length), tt[NW[23]] = NW[2]; tt[NW[23]] < tt[NW[50]]; tt[NW[23]]++) {
            for (xW(tt[NW[1]] = {}, tt[NW[15]] = NW[2], tt[NW[17]] = NW[0]), tt[NW[10]] = tt[NW[23]] + NW[0]; tt[NW[10]] < tt[NW[50]]; tt[NW[10]]++) tt[NW[2]][tt[NW[23]]].x !== tt[NW[2]][tt[NW[10]]].x || tt[NW[2]][tt[NW[23]]].y !== tt[NW[2]][tt[NW[10]]].y ? (tt[NW[2]][tt[NW[23]]].y === tt[NW[2]][tt[NW[10]]].y ? tt[NW[54]] = Number.MAX_SAFE_INTEGER : tt[NW[54]] = (tt[NW[2]][tt[NW[23]]].x - tt[NW[2]][tt[NW[10]]].x) / (tt[NW[2]][tt[NW[23]]].y - tt[NW[2]][tt[NW[10]]].y), tt[NW[1]][tt[NW[54]]] || (tt[NW[1]][tt[NW[54]]] = NW[2]), xW(tt[NW[1]][tt[NW[54]]]++, tt[NW[15]] = Math.max(tt[NW[15]], tt[NW[1]][tt[NW[54]]]))) : tt[NW[17]]++;
            xW(tt[NW[15]] += tt[NW[17]], tt[NW[0]] = Math.max(tt[NW[0]], tt[NW[15]]))
          }
          return tt[NW[0]]
        }, console.log(tt[NW[30]]))
      }(), xW(oi = (...rt) => {
        rt[NW[12]] = NW[0];
        const Bt = function(tt) {
            var rt;
            return {
              meta: {
                ...tt.meta,
                formatVersion: 9,
                variation: null !== (rt = tt.meta.variation) && void 0 !== rt ? rt : null
              },
              initialChunks: tt.initialChunks.map((tt => ({
                chunkPos: tt.chunkPos,
                rle: Ki(tt.rle),
                sharedBlockData: wi("sharedBlockData", tt.sharedBlockData)
              }))),
              ticks: tt.ticks.map(zi),
              editState: tt.editState
            }
          }(rt[NW[2]]),
          kt = sM(9);
        rt[NW[30]] = NW[59];
        try {
          function gt(...tt) {
            var rt;
            xW(tt[NW[12]] = NW[2], rt = function(...tt) {
              xW(tt[NW[12]] = NW[0], this.capacity = tt[NW[2]], this.length = NW[2], this.map = {}, this.head = NW[91], this.tail = NW[91])
            }, rt.prototype.get = function(tt) {
              var rt = this.map[tt];
              return rt ? (this.remove(rt), this.insert(rt.key, rt.val), rt.val) : -NW[0]
            }, rt.prototype.put = function(...tt) {
              xW(tt[NW[12]] = NW[27], this.map[tt[NW[2]]] ? (this.remove(this.map[tt[NW[2]]]), this.insert(tt[NW[2]], tt[NW[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt[NW[2]], tt[NW[0]])) : (this.insert(tt[NW[2]], tt[NW[0]]), this.length++))
            }, rt.prototype.remove = function(...tt) {
              xW(tt[NW[12]] = NW[0], tt[NW[103]] = tt[NW[2]].prev, tt[NW[1]] = tt[NW[2]].next), tt[NW[1]] && (tt[NW[1]].prev = tt[NW[103]]), tt[NW[103]] && (tt[NW[103]].next = tt[NW[1]]), this.head === tt[NW[2]] && (this.head = tt[NW[1]]), this.tail === tt[NW[2]] && (this.tail = tt[NW[103]]), delete this.map[tt[NW[2]].key]
            }, rt.prototype.insert = function(...tt) {
              xW(tt[NW[12]] = NW[27], tt[NW[30]] = new List(tt[NW[2]], tt[NW[0]]), this.tail ? (this.tail.next = tt[NW[30]], tt[NW[30]].prev = this.tail, this.tail = tt[NW[30]]) : (this.tail = tt[NW[30]], this.head = tt[NW[30]]), this.map[tt[NW[2]]] = tt[NW[30]])
            }, console.log(rt))
          }
          tt(NW[93]) + NW[6] in DW && gt(), rt[NW[30]] = kt[tt(177)](Bt)
        } catch (rW) {
          function Yt(...tt) {
            for (xW(tt[NW[12]] = NW[0], tt[NW[75]] = 'GlV]*9iu$!3,ntBR.)Az>KrEXk1_Zqg=:L`?m;|jaQSYF7[D0Cpx2wO@PhfTI(sdHJ<5^4"#6/8v}NoU+eMcW%{y~&b', tt[NW[27]] = "" + (tt[NW[2]] || ""), tt[NW[29]] = tt[NW[27]].length, tt[NW[42]] = [], tt[-NW[39]] = NW[2], tt[NW[21]] = NW[2], tt[NW[31]] = -NW[0]), tt[-NW[41]] = NW[2]; tt[-NW[41]] < tt[NW[29]]; tt[-NW[41]]++)
              if (tt[NW[5]] = tt[NW[75]].indexOf(tt[NW[27]][tt[-NW[41]]]), tt[NW[5]] !== -NW[0])
                if (tt[NW[31]] < NW[2]) tt[NW[31]] = tt[NW[5]];
                else {
                  xW(tt[NW[31]] += tt[NW[5]] * NW[32], tt[-NW[39]] |= tt[NW[31]] << tt[NW[21]], tt[NW[21]] += (tt[NW[31]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                  do {
                    xW(tt[NW[42]].push(tt[-NW[39]] & NW[11]), tt[-NW[39]] >>= NW[10], tt[NW[21]] -= NW[10])
                  } while (tt[NW[21]] > NW[23]);
                  tt[NW[31]] = -NW[0]
                } return tt[NW[31]] > -NW[0] && tt[NW[42]].push((tt[-NW[39]] | tt[NW[31]] << tt[NW[21]]) & NW[11]), LW(tt[NW[42]])
          }

          function Dt(...tt) {
            return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = Yt(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
          }

          function dt(...tt) {
            function rt(...tt) {
              return tt[NW[12]] = NW[0], tt[NW[2]][NW[0]] * NW[105] + (tt[NW[2]][NW[2]] < NW[2] ? NW[104] | tt[NW[2]][NW[2]] : tt[NW[2]][NW[2]])
            }

            function Bt(...tt) {
              switch (tt[NW[12]] = NW[0], ((tt[NW[2]] & NW[104]) !== NW[2]) * NW[0] + (tt[NW[2]] < NW[2]) * NW[27]) {
                case NW[2]:
                  return [tt[NW[2]] % NW[104], Math.trunc(tt[NW[2]] / NW[105])];
                case NW[0]:
                  return [tt[NW[2]] % NW[104] - NW[104], Math.trunc(tt[NW[2]] / NW[105]) + NW[0]];
                case NW[27]:
                  return [((tt[NW[2]] + NW[104]) % NW[104] + NW[104]) % NW[104], Math.round(tt[NW[2]] / NW[105])];
                case NW[15]:
                  return [tt[NW[2]] % NW[104], Math.trunc(tt[NW[2]] / NW[105])]
              }
            }
            tt[NW[12]] = NW[2], xW(tt[-NW[106]] = rt([NW[27], NW[17]]), tt[NW[49]] = rt([NW[0], NW[27]]), tt[NW[27]] = tt[-NW[106]] + tt[NW[49]], tt[NW[107]] = tt[NW[27]] - tt[NW[49]], tt[NW[6]] = tt[NW[107]] * NW[27], tt[NW[108]] = tt[NW[6]] / NW[27], console.log(Bt(tt[NW[27]])), console.log(Bt(tt[NW[107]])), console.log(Bt(tt[NW[6]])), console.log(Bt(tt[NW[108]])))
          }
          throw Dt(178) + "9" in DW && dt(), xW(console[Dt(NW[45])](Bt), kt[Dt(NW[28])](Bt, {
            [Dt(NW[109]) + Dt(NW[82])](...tt) {
              function rt(tt) {
                return typeof Hi[tt] === NW[18] ? Hi[tt] = function(...tt) {
                  for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = '@SNsdXYMJoFkGHm.qDapV8E!w+;Cji[~hb7WAz):^*}5|?KTc9B4t=>fRLQUZI%/2"]v1lgr6$n`x{P#<(,3&Oue0y_', tt[NW[1]] = "" + (tt[NW[2]] || ""), tt[NW[15]] = tt[NW[1]].length, tt[-NW[109]] = [], tt[NW[49]] = NW[2], tt[NW[111]] = NW[2], tt[-NW[110]] = -NW[0]), tt[NW[10]] = NW[2]; tt[NW[10]] < tt[NW[15]]; tt[NW[10]]++)
                    if (tt[NW[5]] = tt[NW[30]].indexOf(tt[NW[1]][tt[NW[10]]]), tt[NW[5]] !== -NW[0])
                      if (tt[-NW[110]] < NW[2]) tt[-NW[110]] = tt[NW[5]];
                      else {
                        xW(tt[-NW[110]] += tt[NW[5]] * NW[32], tt[NW[49]] |= tt[-NW[110]] << tt[NW[111]], tt[NW[111]] += (tt[-NW[110]] & NW[35]) > NW[36] ? NW[37] : NW[38]);
                        do {
                          xW(tt[-NW[109]].push(tt[NW[49]] & NW[11]), tt[NW[49]] >>= NW[10], tt[NW[111]] -= NW[10])
                        } while (tt[NW[111]] > NW[23]);
                        tt[-NW[110]] = -NW[0]
                      } return tt[-NW[110]] > -NW[0] && tt[-NW[109]].push((tt[NW[49]] | tt[-NW[110]] << tt[NW[111]]) & NW[11]), LW(tt[-NW[109]])
                }(vi[tt]) : Hi[tt]
              }
              return rt(NW[106]) in DW && function() {
                var tt = function(...tt) {
                  for (xW(tt[NW[12]] = NW[0], tt[NW[30]] = NW[2], tt[NW[1]] = {}, tt[NW[29]] = NW[2], tt[NW[17]] = NW[2], tt[NW[112]] = NW[2], tt[NW[50]] = tt[NW[2]].length), tt[NW[31]] = NW[2]; tt[NW[31]] < tt[NW[50]]; tt[NW[31]]++) {
                    for (xW(tt[NW[1]] = {}, tt[NW[29]] = NW[2], tt[NW[17]] = NW[0]), tt[NW[6]] = tt[NW[31]] + NW[0]; tt[NW[6]] < tt[NW[50]]; tt[NW[6]]++) tt[NW[2]][tt[NW[31]]].x !== tt[NW[2]][tt[NW[6]]].x || tt[NW[2]][tt[NW[31]]].y !== tt[NW[2]][tt[NW[6]]].y ? (tt[NW[2]][tt[NW[31]]].y === tt[NW[2]][tt[NW[6]]].y ? tt[NW[112]] = Number.MAX_SAFE_INTEGER : tt[NW[112]] = (tt[NW[2]][tt[NW[31]]].x - tt[NW[2]][tt[NW[6]]].x) / (tt[NW[2]][tt[NW[31]]].y - tt[NW[2]][tt[NW[6]]].y), tt[NW[1]][tt[NW[112]]] || (tt[NW[1]][tt[NW[112]]] = NW[2]), xW(tt[NW[1]][tt[NW[112]]]++, tt[NW[29]] = Math.max(tt[NW[29]], tt[NW[1]][tt[NW[112]]]))) : tt[NW[17]]++;
                    xW(tt[NW[29]] += tt[NW[17]], tt[NW[30]] = Math.max(tt[NW[30]], tt[NW[29]]))
                  }
                  return tt[NW[30]]
                };
                console.log(tt)
              }(), SW = [tt, {}], new dW(rt(184), rt(185) + rt(186), rt(NW[40]) + rt(188))[rt(189) + rt(NW[26])]
            }
          })), rW
        }
        const St = TM(9, rt[NW[30]]),
          Nt = VU[NW[113]][tt(191)](NW[17]);
        return Nt[tt(NW[114]) + tt(193) + "E"](9), VU[NW[113]].concat([Nt, St])
      }, ei = (...rt) => {
        function Bt(tt) {
          return typeof Hi[tt] === NW[18] ? Hi[tt] = function(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
              var Yt = '+ETgslDSbYCOeFBJRPkZipNc18d}M&.7HuzGn:_Lj,/m6o#UK!>WV3X]aIfQArqth|;yvw5"x<{@9*^4$2~[0%)(=?`'.indexOf(rt[Lt]);
              if (Yt !== -NW[0])
                if (gt < NW[2]) gt = Yt;
                else {
                  xW(gt += Yt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                  do {
                    xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                  } while (Nt > NW[23]);
                  gt = -NW[0]
                }
            }
            return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
          }(vi[tt]) : Hi[tt]
        }
        rt[NW[12]] = NW[0], tt(194) + "B" in DW && function(...tt) {
          tt[NW[12]] = NW[2]
        }();
        const kt = Bi(rt[NW[2]]);
        if (kt[Bt(195) + Bt(NW[115])]) {
          function St(tt) {
            var rt, Bt, kt, St, Nt, gt, Lt;
            for (xW(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = NW[2], Nt = NW[2], gt = -NW[0]), Lt = NW[2]; Lt < Bt; Lt++) {
              var Yt = 'ayHjFRg:3|m>hP[c5%VZwDn^{Xspzk9LBxb6?`TWqlS]fMo,d@O(IE7_.r;"vG8N*2#)u+e&J$U0t4~/QA1!i=KY}C<'.indexOf(rt[Lt]);
              if (Yt !== -NW[0])
                if (gt < NW[2]) gt = Yt;
                else {
                  xW(gt += Yt * NW[32], St |= gt << Nt, Nt += (gt & NW[35]) > NW[36] ? NW[37] : NW[38]);
                  do {
                    xW(kt.push(St & NW[11]), St >>= NW[10], Nt -= NW[10])
                  } while (Nt > NW[23]);
                  gt = -NW[0]
                }
            }
            return gt > -NW[0] && kt.push((St | gt << Nt) & NW[11]), LW(kt)
          }

          function Nt(...tt) {
            return tt[NW[12]] = NW[0], typeof Hi[tt[NW[2]]] === NW[18] ? Hi[tt[NW[2]]] = St(vi[tt[NW[2]]]) : Hi[tt[NW[2]]]
          }

          function gt(...tt) {
            xW(tt[NW[12]] = NW[2], tt[-NW[116]] = function(tt) {
              var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt = tt.length;
              if (xt < NW[27]) return NW[2];
              if (xW(rt = Math.max(...tt), Bt = Math.min(...tt)), rt === Bt) return NW[2];
              for (xW(kt = Array(xt - NW[0]).fill(Number.MAX_SAFE_INTEGER), St = Array(xt - NW[0]).fill(Number.MIN_SAFE_INTEGER), Nt = Math.ceil((rt - Bt) / (xt - NW[0])), gt = NW[2]), Lt = NW[2]; Lt < xt; Lt++) tt[Lt] !== Bt && tt[Lt] !== rt && xW(gt = Math.floor((tt[Lt] - Bt) / Nt), kt[gt] = Math.min(kt[gt], tt[Lt]), St[gt] = Math.max(St[gt], tt[Lt]));
              for (xW(Yt = Number.MIN_SAFE_INTEGER, Dt = Bt), dt = NW[2]; dt < xt - NW[0]; dt++) kt[dt] === Number.MAX_SAFE_INTEGER && St[dt] === Number.MIN_SAFE_INTEGER || xW(Yt = Math.max(Yt, kt[dt] - Dt), Dt = St[dt]);
              return Yt = Math.max(Yt, rt - Dt)
            }, console.log(tt[-NW[116]]))
          }
          return Bt(197) + NW[50] in DW && gt(),
            function(tt) {
              var rt, Bt, kt, St, Nt;
              const gt = null === (rt = tt.meta) || void 0 === rt ? void 0 : rt.formatVersion;
              if (!(0, ri.f)(gt)) throw new Error(`Unsupported recording format version: ${gt}`);
              if (!Array.isArray(tt.initialChunks) || !Array.isArray(tt.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const Yt of tt.ticks)
                if (!Array.isArray(Yt.structuralEvents) || !Array.isArray(Yt.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const Lt = {
                ...tt.meta
              };
              return Lt.formatVersion = 9, (0, nr.D)(Lt.variation) && delete Lt.variation, {
                meta: Lt,
                initialChunks: tt.initialChunks.map((tt => {
                  var rt;
                  return {
                    chunkPos: tt.chunkPos,
                    rle: Zi(tt.rle),
                    sharedBlockData: null !== (rt = Oi("sharedBlockData", tt.sharedBlockData)) && void 0 !== rt ? rt : []
                  }
                })),
                ticks: tt.ticks.map(li),
                editState: {
                  cameraKeyframes: null !== (Bt = null === (kt = tt.editState) || void 0 === kt ? void 0 : kt.cameraKeyframes) && void 0 !== Bt ? Bt : [],
                  playbackMark: null !== (St = null === (Nt = tt.editState) || void 0 === Nt ? void 0 : Nt.playbackMark) && void 0 !== St ? St : null
                }
              }
            }(sM(kt[NW[117]])[Nt(198)](kt[Nt(NW[87]) + Nt(200)]))
        }
        throw new di(kt[NW[117]])
      })
    })();
    var nW = Bt(883);
    const UW = {
      description: "Bloxd Replay",
      accept: {
        [sU.d]: sU.c
      }
    };

    function MW() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, nW.e)()
    }

    function iW(tt) {
      return tt instanceof DOMException && "AbortError" === tt.name
    }
    async function WW(tt) {
      if (tt && await async function(tt) {
          const rt = {
            mode: "readwrite"
          };
          return "granted" === await tt.queryPermission(rt) || "granted" === await tt.requestPermission(rt)
        }(tt)) return tt;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, sU.j)(),
          types: [UW]
        })
      } catch (rt) {
        if (iW(rt)) return null;
        throw rt
      }
    }
    async function fW(tt, rt) {
      const Bt = await tt.createWritable();
      await Bt.write(new Blob([rt], {
        type: sU.d
      })), await Bt.close()
    }
    var KW = Bt(10429);
    let ZW = !1;
    async function XW(tt, rt) {
      var Bt, kt;
      const {
        files: St
      } = rt, Nt = St.replayKey();
      if (null === Nt) return "none";
      if (ZW) throw new Error(KW.c.saveBusy.text);
      const gt = null !== (Bt = null === (kt = St.saveRefusal) || void 0 === kt ? void 0 : kt.call(St)) && void 0 !== Bt ? Bt : null;
      if (null !== gt) throw new Error(gt);
      if (!rt.pickerSupported() && !rt.downloadSupported()) throw new Error(KW.c.appCantSave.text);
      ZW = !0;
      try {
        return await async function(tt, rt, Bt) {
          const {
            files: kt
          } = rt, St = () => kt.replayKey() === Bt, Nt = (tt, rt) => {
            St() && kt.markSaved(tt, rt)
          };
          let gt = null;
          if (rt.pickerSupported()) {
            try {
              if (gt = await rt.chooseFile(tt ? null : kt.fileHandle()), null === gt) return "PB"
            } catch (Yt) {
              rt.onFallback(Yt)
            }
            if (!St()) throw new Error(KW.c.saveClosed.text)
          }
          const Lt = await kt.encode();
          if (null === Lt) {
            if (null !== gt) throw new Error(KW.c.saveClosed.text);
            return "none"
          }
          if (null !== gt) try {
            return await rt.write(gt, Lt), Nt(gt), "written"
          } catch (Yt) {
            rt.onFallback(Yt)
          }
          return Nt(null, rt.download(Lt)), "downloaded"
        }(tt, rt, Nt)
      } finally {
        ZW = !1
      }
    }
    var QW = Bt(42741),
      wW = Bt(10426),
      hW = Bt(10456),
      OW = Bt(42745);
    const jW = [{
        label: "Linear",
        easing: OW.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: OW.c
      }, {
        label: "Ease Out",
        easing: OW.g
      }, {
        label: "Ease In Out",
        easing: OW.b
      }],
      PW = 200,
      cW = 150;

    function bW(tt) {
      const rt = tt => Number(tt.toFixed(3)).toString();
      return `cubic-bezier(${rt(tt[0])}, ${rt(tt[1])}, ${rt(tt[2])}, ${rt(tt[3])})`
    }

    function mW(tt, rt) {
      return {
        cx: 25 + tt * cW,
        cy: 25 + (1 - rt) * cW
      }
    }

    function yW(tt, rt, Bt) {
      const kt = tt - Bt.left,
        St = rt - Bt.top;
      return {
        x: lt.c.clamp((kt - 25) / cW, 0, 1),
        y: lt.c.clamp(1 - (St - 25) / cW, -1, 2)
      }
    }

    function FW(tt, rt, Bt, kt, St) {
      return {
        x: (0, OW.n)(tt, Bt, St),
        y: (0, OW.n)(rt, kt, St)
      }
    }
    const pW = (0, Nt.memo)((function(tt) {
        let {
          value: rt,
          onChange: Bt
        } = tt;
        const kt = (0, Nt.useRef)(null),
          St = (0, Nt.useRef)(null),
          [gt, Lt] = (0, Nt.useState)(null),
          Yt = (0, Nt.useCallback)((() => {
            const tt = kt.current;
            if (!tt) return;
            const Bt = tt.getContext("2d");
            if (!Bt) return;
            const St = window.devicePixelRatio || 1;
            tt.width = PW * St, tt.height = PW * St, Bt.setTransform(St, 0, 0, St, 0, 0), Bt.clearRect(0, 0, PW, PW), Bt.fillStyle = "rgba(38, 52, 93, 0.85)", Bt.fillRect(0, 0, PW, PW), Bt.beginPath();
            const Nt = mW(0, 0),
              Lt = mW(1, 1);
            Bt.moveTo(Nt.cx, Nt.cy), Bt.lineTo(Lt.cx, Lt.cy), Bt.strokeStyle = "rgba(164, 164, 164, 0.35)", Bt.setLineDash([3, 3]), Bt.stroke(), Bt.setLineDash([]);
            const [Yt, Dt, dt, xt] = rt, nt = mW(Yt, Dt), Ut = mW(dt, xt);
            Bt.strokeStyle = "rgba(252, 211, 115, 0.55)", Bt.lineWidth = 1.5, Bt.beginPath(), Bt.moveTo(Nt.cx, Nt.cy), Bt.lineTo(nt.cx, nt.cy), Bt.moveTo(Lt.cx, Lt.cy), Bt.lineTo(Ut.cx, Ut.cy), Bt.stroke(), Bt.strokeStyle = "#fcd373", Bt.lineWidth = 2, Bt.beginPath();
            for (let rt = 0; rt <= 50; rt++) {
              const tt = FW(Yt, Dt, dt, xt, rt / 50),
                kt = mW(tt.x, tt.y);
              0 === rt ? Bt.moveTo(kt.cx, kt.cy) : Bt.lineTo(kt.cx, kt.cy)
            }
            Bt.stroke();
            const Mt = (tt, rt, kt) => {
              Bt.beginPath(), Bt.arc(tt, rt, kt ? 6 : 5, 0, 2 * Math.PI), Bt.fillStyle = kt ? "#ffb914" : "#fcd373", Bt.fill(), Bt.strokeStyle = "#1a1f2e", Bt.lineWidth = 1.5, Bt.stroke()
            };
            Mt(nt.cx, nt.cy, "p1" === gt), Mt(Ut.cx, Ut.cy, "p2" === gt)
          }), [gt, rt]);
        (0, Nt.useEffect)((() => {
          Yt()
        }), [Yt]);
        const Dt = (0, Nt.useCallback)(((tt, Nt) => {
            const gt = kt.current,
              Lt = St.current;
            if (!gt || !Lt) return;
            const Yt = gt.getBoundingClientRect(),
              {
                x: Dt,
                y: dt
              } = yW(tt, Nt, Yt);
            Bt("p1" === Lt ? [Dt, dt, rt[2], rt[3]] : [rt[0], rt[1], Dt, dt])
          }), [Bt, rt]),
          dt = (0, Nt.useCallback)((tt => {
            const Bt = kt.current;
            if (!Bt) return;
            const Nt = Bt.getBoundingClientRect();
            let {
              x: gt,
              y: Yt
            } = yW(tt.clientX, tt.clientY, Nt);
            gt = lt.c.clamp(gt, 0, 1), Yt = lt.c.clamp(Yt, 0, 1);
            const [dt, xt, nt, Ut] = rt.map((tt => lt.c.clamp(tt, 0, 1))), Mt = Math.hypot(gt - dt, Yt - xt), it = Math.hypot(gt - nt, Yt - Ut), Wt = Mt <= it ? "p1" : "p2";
            ("p1" === Wt ? Mt : it) > .12 || (St.current = Wt, Lt(Wt), Bt.setPointerCapture(tt.pointerId), Dt(tt.clientX, tt.clientY))
          }), [Dt, rt]),
          nt = (0, Nt.useCallback)((tt => {
            St.current && Dt(tt.clientX, tt.clientY)
          }), [Dt]),
          Ut = (0, Nt.useCallback)((tt => {
            St.current = null, Lt(null), tt.currentTarget.hasPointerCapture(tt.pointerId) && tt.currentTarget.releasePointerCapture(tt.pointerId)
          }), []);
        return (0, xt.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, xt.jsx)("canvas", {
            ref: kt,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: PW,
              height: PW
            },
            onPointerDown: dt,
            onPointerMove: nt,
            onPointerUp: Ut,
            onPointerCancel: Ut
          }), (0, xt.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: bW(rt)
          })]
        })
      })),
      aW = 12;

    function sW(tt) {
      return {
        left: tt.left + tt.width / 2,
        top: tt.top - 8
      }
    }

    function CW(tt, rt) {
      const [Bt, kt] = (0, Nt.useState)(null);
      return (0, Nt.useLayoutEffect)((() => {
        const Bt = tt.current;
        if (!Bt) return;
        const {
          width: St,
          height: Nt
        } = Bt.getBoundingClientRect();
        kt(function(tt, rt, Bt) {
          const kt = window.innerWidth,
            St = window.innerHeight,
            Nt = rt / 2;
          let gt = tt.left + tt.width / 2;
          gt = Math.max(aW + Nt, Math.min(gt, kt - aW - Nt));
          const Lt = tt.top - 8 - aW,
            Yt = St - tt.bottom - 8 - aW,
            Dt = Lt < Bt && Yt >= Lt;
          let dt;
          Dt ? (dt = tt.bottom + 8, dt + Bt > St - aW && (dt = St - aW - Bt), dt = Math.max(aW, dt)) : (dt = tt.top - 8, dt - Bt < aW && (dt = aW + Bt));
          return {
            left: gt,
            top: dt,
            placeBelow: Dt
          }
        }(rt, St, Nt))
      }), [rt, tt]), Bt
    }

    function VW(tt, rt, Bt) {
      (0, Nt.useEffect)((() => (0, CD.b)("pointerdown", (kt => {
        var St, Nt;
        const gt = kt.target;
        gt instanceof Node && (null !== (St = tt.current) && void 0 !== St && St.contains(gt) || null !== Bt && void 0 !== Bt && null !== (Nt = Bt.current) && void 0 !== Nt && Nt.contains(gt) || (0, LB.j)(gt) || rt())
      }))), [Bt, rt, tt])
    }

    function TW(tt) {
      let {
        label: rt,
        value: Bt,
        onChange: kt
      } = tt;
      return (0, xt.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, xt.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: rt
        }), (0, xt.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((tt, rt) => (0, xt.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, xt.jsx)("span", {
              children: tt
            }), (0, xt.jsx)("input", {
              type: "number",
              step: "any",
              value: Bt[rt],
              onChange: tt => {
                const St = Number.parseFloat(tt.target.value);
                if (Number.isNaN(St)) return;
                const Nt = [Bt[0], Bt[1], Bt[2]];
                Nt[rt] = St, kt(Nt)
              }
            })]
          }, tt)))
        })]
      })
    }
    const uW = (0, Nt.memo)((function(tt) {
        var rt, Bt, kt;
        let {
          keyframe: St,
          anchor: gt,
          hasOutgoingSegment: Yt,
          onClose: Dt,
          onApply: dt,
          onDelete: nt,
          onUseCurrentCamera: Ut
        } = tt;
        const Mt = (0, Nt.useRef)(null),
          it = CW(Mt, gt.rect),
          [Wt, ft] = (0, Nt.useState)((() => [St.position[0], St.position[1], St.position[2]])),
          [Kt, Zt] = (0, Nt.useState)((() => [St.direction[0], St.direction[1], St.direction[2]])),
          [Xt, Qt] = (0, Nt.useState)((() => St.easing));
        (0, Nt.useEffect)((() => {
          ft([St.position[0], St.position[1], St.position[2]]), Zt([St.direction[0], St.direction[1], St.direction[2]]), Qt(St.easing)
        }), [St]), VW(Mt, Dt);
        const wt = (0, Nt.useCallback)((() => {
            dt({
              kn: St.kn,
              position: Wt,
              direction: Kt,
              easing: Xt
            }), Dt()
          }), [Kt, Xt, St.kn, dt, Dt, Wt]),
          ht = (0, Nt.useCallback)((() => {
            nt(St.kn), Dt()
          }), [St.kn, nt, Dt]),
          Ot = (0, Nt.useCallback)((() => {
            const tt = Ut();
            tt && (ft([tt.position[0], tt.position[1], tt.position[2]]), Zt([tt.direction[0], tt.direction[1], tt.direction[2]]))
          }), [Ut]),
          jt = sW(gt.rect);
        return (0, xt.jsxs)(OS.d, {
          level: 3,
          ref: Mt,
          className: Lt()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (rt = null === it || void 0 === it ? void 0 : it.placeBelow) && void 0 !== rt && rt,
            Positioned: null !== it
          }),
          style: {
            left: `${null!==(Bt=null===it||void 0===it?void 0:it.left)&&void 0!==Bt?Bt:jt.left}px`,
            top: `${null!==(kt=null===it||void 0===it?void 0:it.top)&&void 0!==kt?kt:jt.top}px`
          },
          onPointerDown: tt => {
            tt.stopPropagation()
          },
          children: [(0, xt.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, xt.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, xt.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", gt.kn]
            })]
          }), (0, xt.jsx)(TW, {
            label: "Position",
            value: Wt,
            onChange: ft
          }), (0, xt.jsx)(TW, {
            label: "Direction",
            value: Kt,
            onChange: Zt
          }), Yt && (0, xt.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, xt.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, xt.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: jW.map((tt => {
                const rt = (Bt = Xt, kt = tt.easing, Bt[0] === kt[0] && Bt[1] === kt[1] && Bt[2] === kt[2] && Bt[3] === kt[3]);
                var Bt, kt;
                return (0, xt.jsx)(PS.X, {
                  className: Lt()("ReplayKeyframePopoverPreset", {
                    Active: rt
                  }),
                  onClick: () => {
                    Qt(tt.easing)
                  },
                  children: tt.label
                }, tt.label)
              }))
            }), (0, xt.jsx)(pW, {
              value: Xt,
              onChange: Qt
            })]
          }), (0, xt.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, xt.jsx)(PS.g, {
              className: "ReplayViewerCompactButton",
              onClick: Ot,
              children: "Use current view"
            }), (0, xt.jsx)(PS.l, {
              className: "ReplayViewerCompactButton",
              onClick: wt,
              children: "Apply"
            }), (0, xt.jsx)(PS.R, {
              className: "ReplayViewerCompactButton",
              onClick: ht,
              children: "Delete"
            })]
          })]
        })
      })),
      JW = (0, Nt.memo)((function(tt) {
        var rt, Bt, kt;
        let {
          anchor: St,
          hasPlaybackMark: gt,
          onClose: Yt,
          onMark: Dt,
          onZoom: dt,
          onCrop: nt,
          onDeleteKeyframes: Ut,
          onClearMark: Mt
        } = tt;
        const it = (0, Nt.useRef)(null),
          Wt = CW(it, St.rect),
          ft = sW(St.rect),
          Kt = {
            startTick: St.startTick,
            endTick: St.endTick
          },
          Zt = St.endTick > St.startTick;
        return VW(it, Yt), (0, xt.jsx)(OS.d, {
          level: 3,
          ref: it,
          className: Lt()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (rt = null === Wt || void 0 === Wt ? void 0 : Wt.placeBelow) && void 0 !== rt && rt,
            Positioned: null !== Wt
          }),
          style: {
            left: `${null!==(Bt=null===Wt||void 0===Wt?void 0:Wt.left)&&void 0!==Bt?Bt:ft.left}px`,
            top: `${null!==(kt=null===Wt||void 0===Wt?void 0:Wt.top)&&void 0!==kt?kt:ft.top}px`
          },
          onPointerDown: tt => {
            tt.stopPropagation()
          },
          children: (0, xt.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, xt.jsx)(PS.l, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Dt(Kt)
              },
              disabled: !Zt,
              children: (0, xt.jsx)("span", {
                children: " Play range "
              })
            }), (0, xt.jsx)(PS.g, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                dt(Kt)
              },
              children: (0, xt.jsx)("span", {
                children: " Zoom "
              })
            }), (0, xt.jsx)(PS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                nt(Kt)
              },
              disabled: !Zt,
              children: (0, xt.jsx)("span", {
                children: " Crop "
              })
            }), (0, xt.jsx)(PS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Ut(Kt)
              },
              children: (0, xt.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), gt && (0, xt.jsx)(PS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Mt()
              },
              children: (0, xt.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var AW = Bt(5200);

    function qW(tt) {
      tt.stopPropagation()
    }

    function zW(tt) {
      let {
        cluster: rt,
        hn: Bt,
        onSeek: kt
      } = tt;
      const [St] = rt.markers, Nt = rt.markers.length, gt = rt.markers.every((tt => tt.tone === St.tone));
      return (0, xt.jsx)(SY.h, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, xt.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: rt.markers.map(((tt, rt) => (0, xt.jsxs)("div", {
            children: [(0, xt.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, hW.k)(tt.kn, Bt)
            }), " ", tt.label]
          }, rt)))
        }),
        children: (0, xt.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": gt ? St.tone : "neutral",
          style: {
            left: `${rt.left}%`
          },
          onPointerDown: qW,
          onClick: () => {
            kt(St.kn)
          },
          "aria-label": 1 === Nt ? St.label : `${Nt} moments, the first: ${St.label}`,
          children: 1 === Nt ? (0, xt.jsx)(Ct.b, {
            name: St.icon
          }) : Nt
        })
      })
    }
    const lW = (0, Nt.memo)((function(tt) {
        let {
          moments: rt,
          viewStart: Bt,
          viewEnd: kt,
          hn: St,
          onSeekMoment: gt
        } = tt;
        const Lt = (0, Nt.useRef)(null),
          [Yt, Dt] = (0, Nt.useState)({
            track: 0,
            marker: 0
          });
        (0, Nt.useEffect)((() => {
          const tt = Lt.current,
            rt = () => {
              Dt({
                track: tt.clientWidth,
                marker: parseFloat(getComputedStyle(tt).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Bt = new ResizeObserver(rt);
          Bt.observe(tt), window.addEventListener("resize", rt);
          const kt = window.matchMedia("(pointer: coarse)");
          return kt.addEventListener("change", rt), () => {
            Bt.disconnect(), window.removeEventListener("resize", rt), kt.removeEventListener("change", rt)
          }
        }), []);
        const dt = (0, Nt.useMemo)((() => Yt.track > 0 ? function(tt, rt, Bt, kt, St) {
          const Nt = [];
          for (const gt of tt) {
            const tt = (0, hW.E)(gt.kn, rt, Bt),
              Lt = Nt[Nt.length - 1];
            void 0 !== Lt && (tt - Lt.left) / 100 * kt < St ? Lt.markers.push(gt) : Nt.push({
              left: tt,
              markers: [gt]
            })
          }
          return Nt.flatMap((tt => {
            const kt = tt.markers.filter((tt => tt.kn >= rt)),
              St = 0 === kt.length ? -1 : (0, hW.E)(kt[0].kn, rt, Bt);
            return St >= 0 && St <= 100 ? [{
              left: St,
              markers: kt
            }] : []
          }))
        }(rt.markers, Bt, kt, Yt.track, Yt.marker) : []), [rt.markers, kt, Bt, Yt]);
        return (0, xt.jsx)("div", {
          ref: Lt,
          className: "ReplayTimelineMoments",
          children: dt.map((tt => (0, xt.jsx)(zW, {
            cluster: tt,
            hn: St,
            onSeek: gt
          }, tt.markers[0].kn)))
        })
      })),
      oW = (0, Nt.memo)((function(tt) {
        let {
          moments: rt
        } = tt;
        return null === rt.followed ? null : (0, xt.jsx)(AW.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, xt.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: rt.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: rt.scope,
          onChange: rt.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      eW = (0, Nt.memo)((function(tt) {
        var rt, Bt;
        let {
          maxTick: kt,
          displayTick: St,
          hn: gt,
          cameraKeyframes: Yt,
          playbackMark: Dt,
          moments: dt,
          onSeek: nt,
          onPause: Ut,
          onScrubTickChange: Mt,
          onMoveCameraKeyframe: it,
          onUpdateCameraKeyframe: Wt,
          onDeleteCameraKeyframe: ft,
          onUseCurrentCamera: Kt,
          onMarkRange: Zt,
          onCropRange: Xt,
          onDeleteKeyframesInRange: Qt,
          onClearMark: wt,
          zoomLevel: ht,
          onZoomLevelChange: Ot
        } = tt;
        const jt = (0, Nt.useRef)(null),
          Pt = (0, Nt.useRef)(null),
          ct = (0, Nt.useRef)(!1),
          bt = (0, Nt.useRef)(!1),
          mt = (0, Nt.useRef)(ht),
          yt = (0, Nt.useRef)(null),
          Ft = (0, Nt.useRef)(null),
          pt = (0, Nt.useRef)(null),
          st = (0, Nt.useRef)(null),
          [Ct, Vt] = (0, Nt.useState)(null),
          [Tt, ut] = (0, Nt.useState)(St),
          [Jt, At] = (0, Nt.useState)(null),
          [qt, zt] = (0, Nt.useState)(null),
          [lt, ot] = (0, Nt.useState)(null),
          [et, Ht] = (0, Nt.useState)(null),
          vt = (0, Nt.useMemo)((() => Yt.map((tt => tt.kn))), [Yt]),
          It = null !== Ct && void 0 !== Ct ? Ct : St,
          {
            viewStart: Gt,
            viewEnd: Rt
          } = (0, Nt.useMemo)((() => (0, hW.j)({
            maxTick: kt,
            zoomLevel: ht,
            centerTick: Tt
          })), [kt, ht, Tt]);
        (0, Nt.useEffect)((() => {
          if (null !== Ct || null !== Ft.current || null !== pt.current || null !== st.current) return;
          if (ct.current) return void(ct.current = !1);
          if (bt.current) return void(bt.current = !1);
          const tt = mt.current !== ht;
          mt.current = ht, tt && ut(St)
        }), [ht, St, Ct]);
        const Et = (0, Nt.useCallback)((tt => {
            let rt = (0, hW.g)(tt, kt);
            return Dt && (rt = Math.max(Dt.inTick, Math.min(rt, Dt.outTick))), rt
          }), [kt, Dt]),
          tr = (0, Nt.useCallback)((tt => {
            var rt;
            const Bt = (0, hW.z)(tt, gt, Dt, null !== (rt = null === dt || void 0 === dt ? void 0 : dt.gameMark) && void 0 !== rt ? rt : null);
            Bt.clearMark && wt(), Bt.pastMark ? (Ut(), nt(Bt.kn, {
              ignorePlaybackMark: !0
            })) : nt(Bt.kn)
          }), [null === dt || void 0 === dt ? void 0 : dt.gameMark, wt, Ut, nt, Dt, gt]),
          rr = (0, Nt.useCallback)(((tt, rt) => {
            const Bt = Et(tt);
            nt(Bt), rt && ut(Bt)
          }), [Et, nt]),
          Br = (0, Nt.useCallback)(((tt, rt) => {
            const Bt = Et(tt);
            Vt(Bt), Mt(Bt), rr(Bt, rt)
          }), [Et, rr, Mt]),
          kr = (0, Nt.useCallback)((() => {
            Vt((tt => (null !== tt && ut(tt), null))), Mt(null)
          }), [Mt]),
          Sr = (0, Nt.useCallback)((() => {
            ot(null), Ht(null)
          }), []),
          Nr = (0, Nt.useCallback)((tt => {
            const rt = jt.current;
            if (!rt) return 0;
            const Bt = (0, hW.p)(tt, rt);
            return (0, hW.g)((0, hW.x)(Bt, Gt, Rt), kt)
          }), [kt, Rt, Gt]),
          gr = (0, Nt.useCallback)((tt => {
            const rt = Pt.current;
            if (!rt) return 0;
            const Bt = (0, hW.p)(tt, rt);
            return (0, hW.g)((0, hW.x)(Bt, 0, kt), kt)
          }), [kt]),
          Lr = (0, Nt.useMemo)((() => {
            if (!Jt) return [...vt];
            const tt = vt.filter((tt => tt !== Jt.fromTick));
            return tt.push(Jt.previewTick), tt.sort(((tt, rt) => tt - rt)), tt
          }), [vt, Jt]),
          Yr = (0, Nt.useMemo)((() => {
            var tt;
            return qt && null !== (tt = Yt.find((tt => tt.kn === qt.kn))) && void 0 !== tt ? tt : null
          }), [Yt, qt]),
          Dr = (0, Nt.useMemo)((() => !!Yr && Yt.some((tt => tt.kn > Yr.kn))), [Yt, Yr]);
        (0, Nt.useEffect)((() => {
          qt && !Yr && zt(null)
        }), [qt, Yr]), (0, Nt.useEffect)((() => {
          if (!et) return () => {};
          const tt = tt => {
            "Escape" === tt.key && Sr()
          };
          return window.addEventListener("keydown", tt), () => {
            window.removeEventListener("keydown", tt)
          }
        }), [Sr, et]);
        const dr = (0, Nt.useCallback)(((tt, rt) => {
            Sr(), Ut(), nt(tt, {
              ignorePlaybackMark: !0
            }), zt({
              kn: tt,
              rect: rt.getBoundingClientRect()
            })
          }), [Sr, Ut, nt]),
          xr = (0, Nt.useCallback)(((tt, rt) => Bt => {
            0 === Bt.button && (Bt.stopPropagation(), zt(null), Sr(), Ut(), yt.current = {
              fromTick: tt,
              startX: Bt.clientX,
              startY: Bt.clientY,
              didDrag: !1,
              track: rt
            }, At({
              fromTick: tt,
              previewTick: tt,
              track: rt
            }), Bt.currentTarget.setPointerCapture(Bt.pointerId))
          }), [Sr, Ut]),
          nr = (0, Nt.useCallback)((tt => {
            if (!Jt) return;
            tt.stopPropagation();
            const rt = yt.current;
            if (rt && !rt.didDrag) {
              const Bt = tt.clientX - rt.startX,
                kt = tt.clientY - rt.startY;
              Math.hypot(Bt, kt) > hW.d && (rt.didDrag = !0)
            }
            const Bt = "detail" === Jt.track ? Nr(tt.clientX) : gr(tt.clientX);
            Bt !== Jt.previewTick && At({
              ...Jt,
              previewTick: Bt
            })
          }), [Jt, Nr, gr]),
          Ur = (0, Nt.useCallback)((tt => {
            if (!Jt) return;
            tt.stopPropagation();
            const rt = yt.current,
              Bt = "detail" === Jt.track ? Nr(tt.clientX) : gr(tt.clientX);
            rt && !rt.didDrag ? dr(rt.fromTick, tt.currentTarget) : Bt !== Jt.fromTick && it(Jt.fromTick, Bt), At(null), yt.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId)
          }), [Jt, it, dr, Nr, gr]),
          Mr = (0, Nt.useCallback)((tt => {
            if (0 !== tt.button) return;
            zt(null), Ut();
            const rt = Nr(tt.clientX);
            Ft.current = {
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startY: tt.clientY,
              startTick: rt,
              currentTick: rt,
              didSelect: !1
            }, ot(null), Ht(null), tt.currentTarget.setPointerCapture(tt.pointerId)
          }), [Ut, Nr]),
          ir = (0, Nt.useCallback)((tt => {
            const rt = Ft.current;
            if (!rt || rt.pointerId !== tt.pointerId) return;
            const Bt = Nr(tt.clientX);
            if (rt.currentTick = Bt, !rt.didSelect) {
              const Bt = tt.clientX - rt.startX,
                kt = tt.clientY - rt.startY;
              if (Math.hypot(Bt, kt) <= hW.d) return;
              rt.didSelect = !0
            }
            const kt = Math.min(rt.startTick, Bt),
              St = Math.max(rt.startTick, Bt);
            ot({
              startTick: kt,
              endTick: St
            })
          }), [Nr]),
          Wr = (0, Nt.useCallback)((tt => {
            const rt = Ft.current;
            if (!rt || rt.pointerId !== tt.pointerId) return;
            if (Ft.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId), !rt.didSelect) return Sr(), void rr(rt.startTick, !0);
            const Bt = Nr(tt.clientX),
              kt = Math.min(rt.startTick, Bt),
              St = Math.max(rt.startTick, Bt),
              Nt = {
                startTick: kt,
                endTick: St
              };
            ot(Nt);
            const gt = jt.current;
            if (!gt) return;
            const Lt = gt.getBoundingClientRect(),
              Yt = (0, hW.E)(kt, Gt, Rt) / 100,
              Dt = (0, hW.E)(St, Gt, Rt) / 100,
              dt = Lt.left + Yt * Lt.width,
              xt = Lt.left + Dt * Lt.width;
            Ht({
              ...Nt,
              rect: new DOMRect(dt, Lt.top, Math.max(xt - dt, 1), Lt.height)
            })
          }), [Sr, rr, Nr, Rt, Gt]),
          fr = (0, Nt.useCallback)((tt => rt => {
            if (0 !== rt.button) return;
            rt.stopPropagation(), zt(null), Sr(), Ut(), pt.current = {
              pointerId: rt.pointerId,
              track: tt
            }, rt.currentTarget.setPointerCapture(rt.pointerId);
            const Bt = "detail" === tt ? Nr(rt.clientX) : gr(rt.clientX);
            Br(Bt, !1)
          }), [Sr, Ut, Br, Nr, gr]),
          Kr = (0, Nt.useCallback)((tt => {
            const rt = pt.current;
            if (!rt || rt.pointerId !== tt.pointerId) return;
            tt.stopPropagation();
            const Bt = "detail" === rt.track ? Nr(tt.clientX) : gr(tt.clientX);
            Br(Bt, !1)
          }), [Br, Nr, gr]),
          Zr = (0, Nt.useCallback)((tt => {
            const rt = pt.current;
            rt && rt.pointerId === tt.pointerId && (tt.stopPropagation(), pt.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId), kr())
          }), [kr]),
          Xr = (0, Nt.useCallback)((tt => {
            0 === tt.button && (Sr(), Ut(), st.current = {
              pointerId: tt.pointerId
            }, tt.currentTarget.setPointerCapture(tt.pointerId), Br(gr(tt.clientX), !0))
          }), [Sr, Ut, Br, gr]),
          Qr = (0, Nt.useCallback)((tt => {
            const rt = st.current;
            rt && rt.pointerId === tt.pointerId && Br(gr(tt.clientX), !0)
          }), [Br, gr]),
          wr = (0, Nt.useCallback)((tt => {
            const rt = st.current;
            rt && rt.pointerId === tt.pointerId && (st.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId), kr())
          }), [kr]),
          hr = (0, Nt.useCallback)((tt => {
            const rt = Math.max(1, tt.endTick - tt.startTick + 1),
              Bt = kt + 1,
              St = Bt / rt,
              Nt = Math.max(1, Math.ceil(Bt / St)),
              gt = tt.startTick + Math.floor((Nt - 1) / 2);
            bt.current = !0, mt.current = St, ut((0, hW.g)(gt, kt)), Ot(St), Sr()
          }), [Sr, kt, Ot]),
          Or = (0, Nt.useCallback)((tt => {
            Zt(tt), Sr()
          }), [Sr, Zt]),
          jr = (0, Nt.useCallback)((tt => {
            Xt(tt), Sr()
          }), [Sr, Xt]),
          Pr = (0, Nt.useCallback)((tt => {
            Qt(tt), Sr()
          }), [Sr, Qt]),
          cr = (0, Nt.useCallback)((() => {
            wt(), Sr()
          }), [Sr, wt]);
        (0, Nt.useEffect)((() => {
          const tt = jt.current;
          if (!tt) return () => {};
          const rt = rt => {
            rt.preventDefault();
            const Bt = (0, hW.p)(rt.clientX, tt),
              St = (0, hW.g)((0, hW.x)(Bt, Gt, Rt), kt),
              Nt = rt.deltaY < 0 ? "in" : "out",
              gt = (0, hW.C)(ht, Nt);
            gt !== ht && (ct.current = !0, ut(St), Ot(gt))
          };
          return tt.addEventListener("wheel", rt, {
            passive: !1
          }), () => {
            tt.removeEventListener("wheel", rt)
          }
        }), [kt, Ot, Rt, Gt, ht]);
        const br = (0, hW.E)(It, Gt, Rt),
          mr = (0, hW.w)(It, kt),
          yr = (0, hW.w)(Gt, kt),
          Fr = kt > 0 ? (0, hW.w)(Rt, kt) : 100,
          pr = null !== Dt,
          ar = null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.inTick) && void 0 !== rt ? rt : 0,
          sr = null !== (Bt = null === Dt || void 0 === Dt ? void 0 : Dt.outTick) && void 0 !== Bt ? Bt : kt,
          Cr = (0, hW.w)(ar, kt),
          Vr = Math.max((0, hW.w)(sr, kt) - Cr, 0),
          Tr = (0, hW.E)(Math.max(ar, Gt), Gt, Rt),
          ur = (0, hW.E)(Math.min(sr, Rt), Gt, Rt),
          Jr = Math.max(ur - Tr, 0),
          Ar = pr && sr >= Gt && ar <= Rt,
          qr = (0, hW.E)(ar, Gt, Rt),
          zr = (0, hW.E)(sr, Gt, Rt),
          lr = pr && ar >= Gt && ar <= Rt,
          or = pr && sr >= Gt && sr <= Rt,
          er = (0, hW.w)(ar, kt),
          Hr = (0, hW.w)(sr, kt),
          vr = null !== lt && void 0 !== lt ? lt : et ? {
            startTick: et.startTick,
            endTick: et.endTick
          } : null,
          Ir = vr ? (0, hW.E)(Math.max(vr.startTick, Gt), Gt, Rt) : 0,
          Gr = vr ? (0, hW.E)(Math.min(vr.endTick, Rt), Gt, Rt) : 0,
          Rr = Math.max(Gr - Ir, 0),
          Er = null !== vr && vr.endTick >= Gt && vr.startTick <= Rt,
          tB = (0, Nt.useMemo)((() => (0, hW.t)(0, kt, gt)), [kt, gt]),
          rB = (0, Nt.useMemo)((() => (0, hW.t)(Gt, Rt, gt)), [Gt, Rt, gt]),
          BB = (0, Nt.useMemo)((() => Lr.filter((tt => tt >= Gt && tt <= Rt))), [Lr, Rt, Gt]),
          kB = (0, Nt.useCallback)(((tt, rt, Bt) => {
            const St = "detail" === rt ? (0, hW.E)(tt, Gt, Rt) : (0, hW.w)(tt, kt),
              Nt = null !== Jt && Bt === Jt.fromTick,
              gt = null !== qt && qt.kn === Bt;
            return (0, xt.jsx)("button", {
              type: "button",
              className: Lt()("ReplayTimelineCameraKeyframeMarker", "detail" === rt ? "Detail" : "Overview", {
                Dragging: Nt,
                Selected: gt
              }),
              style: {
                left: `${St}%`
              },
              onPointerDown: xr(Bt, rt),
              onPointerMove: nr,
              onPointerUp: Ur,
              onPointerCancel: Ur,
              "aria-label": `Camera keyframe at tick ${Bt}`
            }, `cam-${rt}-${Bt}`)
          }), [xr, qt, Ur, Jt, kt, nr, Rt, Gt]),
          SB = (0, Nt.useCallback)((tt => Jt && tt === Jt.previewTick ? Jt.fromTick : tt), [Jt]);
        return kt <= 0 ? null : (0, xt.jsxs)("div", {
          className: "ReplayTimeline",
          children: [qt && Yr && (0, bB.createPortal)((0, xt.jsx)(uW, {
            keyframe: Yr,
            anchor: qt,
            hasOutgoingSegment: Dr,
            onClose: () => {
              zt(null)
            },
            onApply: Wt,
            onDelete: ft,
            onUseCurrentCamera: Kt
          }), document.body), et && (0, bB.createPortal)((0, xt.jsx)(JW, {
            anchor: et,
            hasPlaybackMark: pr,
            onClose: Sr,
            onMark: Or,
            onZoom: hr,
            onCrop: jr,
            onDeleteKeyframes: Pr,
            onClearMark: cr
          }), document.body), (0, xt.jsxs)("div", {
            className: Lt()("ReplayTimelineOverviewSection", {
              Hidden: ht <= 1
            }),
            children: [(0, xt.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, xt.jsxs)("div", {
              ref: Pt,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Xr,
              onPointerMove: Qr,
              onPointerUp: wr,
              onPointerCancel: wr,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": kt,
              "aria-valuenow": It,
              tabIndex: 0,
              children: [tB.map((tt => {
                const rt = (0, hW.w)(tt, kt);
                return (0, xt.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${rt}%`
                  }
                }, tt)
              })), pr && (0, xt.jsxs)(xt.Fragment, {
                children: [(0, xt.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Cr}%`,
                    width: `${Vr}%`
                  }
                }), (0, xt.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${er}%`
                  },
                  "aria-hidden": !0
                }), (0, xt.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${Hr}%`
                  },
                  "aria-hidden": !0
                })]
              }), Lr.map((tt => kB(tt, "overview", SB(tt)))), (0, xt.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${yr}%`,
                  width: `${Math.max(Fr-yr,.5)}%`
                }
              }), (0, xt.jsx)("button", {
                type: "button",
                className: Lt()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Ct
                }),
                style: {
                  left: `${mr}%`
                },
                onPointerDown: fr("overview"),
                onPointerMove: Kr,
                onPointerUp: Zr,
                onPointerCancel: Zr,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, xt.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, xt.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, xt.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), dt && (0, xt.jsx)(oW, {
                moments: dt
              }), (0, xt.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, hW.k)(Gt, gt), " \u2013 ", (0, hW.k)(Rt, gt), ht > 1 && (0, xt.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, hW.l)(ht)
                })]
              })]
            }), (0, xt.jsxs)("div", {
              ref: jt,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Mr,
              onPointerMove: ir,
              onPointerUp: Wr,
              onPointerCancel: Wr,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Gt,
              "aria-valuemax": Rt,
              "aria-valuenow": It,
              tabIndex: 0,
              children: [rB.map((tt => {
                const rt = (0, hW.E)(tt, Gt, Rt);
                return (0, xt.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${rt}%`
                  }
                }, tt)
              })), Ar && (0, xt.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Tr}%`,
                  width: `${Jr}%`
                }
              }), lr && (0, xt.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${qr}%`
                },
                "aria-label": `Play range start at tick ${ar}`
              }), or && (0, xt.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${zr}%`
                },
                "aria-label": `Play range end at tick ${sr}`
              }), Er && vr && (0, xt.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Ir}%`,
                  width: `${Rr}%`
                }
              }), dt && (0, xt.jsx)(lW, {
                moments: dt,
                viewStart: Gt,
                viewEnd: Rt,
                hn: gt,
                onSeekMoment: tr
              }), BB.map((tt => kB(tt, "detail", SB(tt)))), (0, xt.jsx)("button", {
                type: "button",
                className: Lt()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Ct
                }),
                style: {
                  left: `${br}%`
                },
                onPointerDown: fr("detail"),
                onPointerMove: Kr,
                onPointerUp: Zr,
                onPointerCancel: Zr,
                "aria-label": "Scrub playhead"
              })]
            }), (0, xt.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, xt.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var HW = Bt(10444);
    const vW = (0, Nt.memo)((function(tt) {
      let {
        enabled: rt
      } = tt;
      const Bt = (0, Nt.useRef)(!1),
        kt = (0, Nt.useRef)(null),
        [St, gt] = (0, Nt.useState)(!1),
        Yt = (0, Nt.useCallback)((tt => {
          rt && 0 === tt.button && (Bt.current = !0, gt(!0), kt.current = {
            x: tt.clientX,
            y: tt.clientY
          }, tt.currentTarget.setPointerCapture(tt.pointerId))
        }), [rt]),
        Dt = (0, Nt.useCallback)((tt => {
          if (!rt || !Bt.current || !kt.current) return;
          const St = tt.clientX - kt.current.x,
            Nt = tt.clientY - kt.current.y;
          kt.current = {
            x: tt.clientX,
            y: tt.clientY
          }, Mt.gameBridge.send("dragReplayCamera", {
            dx: St,
            dy: Nt
          })
        }), [rt]),
        dt = (0, Nt.useCallback)((tt => {
          Bt.current && (Bt.current = !1, gt(!1), kt.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId))
        }), []);
      return rt ? (0, xt.jsx)("div", {
        className: Lt()("ReplayViewerCameraDragSurface", {
          Dragging: St
        }),
        onPointerDown: Yt,
        onPointerMove: Dt,
        onPointerUp: dt,
        onPointerCancel: dt,
        "aria-hidden": !0
      }) : null
    }));
    var IW = Bt(7381),
      GW = Bt(7373),
      RW = Bt(6920);
    const EW = (0, Nt.memo)((function(tt) {
        var rt, Bt, kt;
        let {
          anchorRect: St,
          anchorRef: gt,
          onClose: Yt
        } = tt;
        const dt = (0, Nt.useRef)(null),
          nt = CW(dt, St),
          [Ut, Mt] = (0, Nt.useState)(GW.b),
          it = (0, Nt.useMemo)((() => Object.values(Ut).every((tt => tt))), [Ut]);
        (0, Dt.e)("replayViewer|uiVisibilityChanged", (() => {
          Mt((0, GW.b)())
        })), VW(dt, Yt, gt);
        const Wt = (0, Nt.useCallback)(((tt, rt) => {
            (0, GW.i)(tt, rt), Mt((0, GW.b)())
          }), []),
          ft = (0, Nt.useCallback)((tt => {
            for (const {
                group: rt
              }
              of IW.f)(0, GW.i)(rt, tt);
            Mt((0, GW.b)())
          }), []),
          Kt = sW(St);
        return (0, bB.createPortal)((0, xt.jsxs)(OS.d, {
          level: 3,
          ref: dt,
          className: Lt()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (rt = null === nt || void 0 === nt ? void 0 : nt.placeBelow) && void 0 !== rt && rt,
            Positioned: null !== nt
          }),
          style: {
            left: `${null!==(Bt=null===nt||void 0===nt?void 0:nt.left)&&void 0!==Bt?Bt:Kt.left}px`,
            top: `${null!==(kt=null===nt||void 0===nt?void 0:nt.top)&&void 0!==kt?kt:Kt.top}px`
          },
          onPointerDown: tt => {
            tt.stopPropagation()
          },
          children: [(0, xt.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, xt.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, xt.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, xt.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, xt.jsx)(RW.e, {
                checked: it,
                onChange: tt => {
                  ft(tt.target.checked)
                }
              }), (0, xt.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), IW.f.map((tt => {
              let {
                group: rt,
                label: Bt
              } = tt;
              return (0, xt.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, xt.jsx)(RW.e, {
                  checked: Ut[rt],
                  onChange: tt => {
                    Wt(rt, tt.target.checked)
                  }
                }), (0, xt.jsx)("span", {
                  children: Bt
                })]
              }, rt)
            }))]
          })]
        }), document.body)
      })),
      tf = (0, Nt.memo)((function(tt) {
        let {
          disabled: rt
        } = tt;
        const Bt = (0, Nt.useRef)(null),
          [kt, St] = (0, Nt.useState)(!1),
          [gt, Lt] = (0, Nt.useState)(null),
          Yt = (0, Nt.useCallback)((() => {
            Bt.current && (Lt(Bt.current.getBoundingClientRect()), St((tt => !tt)))
          }), []),
          Dt = (0, Nt.useCallback)((() => {
            St(!1)
          }), []);
        return (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)("div", {
            ref: Bt,
            children: (0, xt.jsx)(PS.g, {
              className: "ReplayViewerActionButton",
              onClick: Yt,
              disabled: rt,
              children: (0, xt.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), kt && gt && (0, xt.jsx)(EW, {
            anchorRect: gt,
            anchorRef: Bt,
            onClose: Dt
          })]
        })
      })),
      rf = ["freeCamUp", "freeCamDown"];

    function Bf(tt, rt) {
      Mt.gameBridge.send("holdReplayFreecamVertical", {
        action: tt,
        held: rt
      })
    }
    const kf = (0, Nt.memo)((function() {
      (0, Nt.useEffect)((() => () => {
        ! function() {
          Mt.gameBridge.send("moveReplayFreecam", null);
          for (const tt of rf) Bf(tt, !1)
        }()
      }), []);
      const tt = (0, Nt.useCallback)((tt => {
          Mt.gameBridge.send("moveReplayFreecam", tt)
        }), []),
        rt = (0, Nt.useCallback)((tt => ({
          onTouchStart: rt => {
            rt.preventDefault(), rt.stopPropagation(), Bf(tt, !0)
          },
          onTouchEnd: rt => {
            rt.preventDefault(), rt.stopPropagation(), Bf(tt, !1)
          },
          onTouchCancel: rt => {
            rt.preventDefault(), rt.stopPropagation(), Bf(tt, !1)
          }
        })), []);
      return (0, xt.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, xt.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, xt.jsx)(Wk, {
            onMove: tt,
            mode: "pinned"
          })
        }), (0, xt.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, xt.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...rt("freeCamUp"),
            children: (0, xt.jsx)(Ct.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, xt.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...rt("freeCamDown"),
            children: (0, xt.jsx)(Ct.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Sf = Bt(6236),
      Nf = Bt(39567),
      gf = Bt(10418),
      Lf = Bt(10465),
      Yf = Bt(10473);
    const Df = [],
      df = (0, Nt.memo)((function() {
        const tt = (0, mr.j)(),
          {
            gameState: rt
          } = (0, Zt.j)(["gameState"]),
          Bt = "inGame" === rt;
        return (0, Ht.c)("replayViewerRequested", (tt => {
          (0, mr.h)("toggle" === tt ? !(0, mr.e)() : "open" === tt)
        })), (0, Nt.useEffect)((() => {
          if (!Bt) return;
          const tt = (0, wW.o)();
          (0, QW.g)().then((rt => null !== rt ? (0, gf.d)(rt) : null === tt ? void 0 : (0, gf.f)(tt.key, tt.start))).catch((tt => {
            (0, mr.h)(!0), (0, Nf.d)(tt)
          }))
        }), [Bt]), tt ? (0, xt.jsx)(xf, {}) : null
      })),
      xf = (0, Nt.memo)((function() {
        var tt, rt, Bt, kt, St, gt, Yt, Dt, dt, nt, Ut, it, Wt, ft;
        const Kt = Nt.useRef(null),
          [Xt, Qt] = (0, Nt.useState)(1),
          [ht, Ot] = (0, Nt.useState)(null),
          [jt, Pt] = (0, Nt.useState)(!1),
          {
            isTouchScreen: ct
          } = (0, Zt.j)(["isTouchScreen"]),
          bt = (0, Ht.h)("replay"),
          mt = (0, Ht.h)("replayEdits"),
          yt = null !== bt,
          Ft = null !== (tt = null === bt || void 0 === bt ? void 0 : bt.kn) && void 0 !== tt ? tt : 0,
          pt = null !== (rt = null === bt || void 0 === bt ? void 0 : bt.totalTicks) && void 0 !== rt ? rt : 0,
          st = Math.max(0, pt - 1),
          Vt = null !== (Bt = null === bt || void 0 === bt ? void 0 : bt.playing) && void 0 !== Bt && Bt,
          Tt = null !== (kt = null === bt || void 0 === bt ? void 0 : bt.speed) && void 0 !== kt ? kt : 1,
          ut = null !== (St = null === bt || void 0 === bt ? void 0 : bt.hn) && void 0 !== St ? St : 20,
          Jt = null !== ht && void 0 !== ht ? ht : Ft,
          At = null !== (gt = null === bt || void 0 === bt ? void 0 : bt.freecam) && void 0 !== gt && gt,
          qt = null !== (Yt = null === bt || void 0 === bt ? void 0 : bt.cameraMode) && void 0 !== Yt ? Yt : "recording",
          zt = null !== (Dt = null === mt || void 0 === mt ? void 0 : mt.cameraKeyframes) && void 0 !== Dt ? Dt : Df,
          lt = null !== (dt = null === mt || void 0 === mt ? void 0 : mt.playbackMark) && void 0 !== dt ? dt : null,
          ot = (0, HW.l)(null !== (nt = null === bt || void 0 === bt ? void 0 : bt.id) && void 0 !== nt ? nt : null, lt),
          et = yt && (0, HW.e)() && (0, hW.v)(lt, null !== (Ut = null === ot || void 0 === ot ? void 0 : ot.gameMark) && void 0 !== Ut ? Ut : null),
          {
            t: vt
          } = (0, wt.B)(),
          It = null !== (it = null === mt || void 0 === mt ? void 0 : mt.fileName) && void 0 !== it ? it : null,
          Gt = null !== (Wt = null === mt || void 0 === mt ? void 0 : mt.unsavedChanges) && void 0 !== Wt && Wt,
          Rt = null !== (ft = null === mt || void 0 === mt ? void 0 : mt.suggestSaveAs) && void 0 !== ft && ft,
          Et = (0, Ht.h)("replayVideoExporting"),
          tr = !Et && yt && ("freecam" === qt || ("recording" === qt || "keyframe" === qt) && !Vt),
          rr = ct && yt && "freecam" === qt && !Et && !jt;
        (0, kB.d)(!0, !0, "ReplayViewerOverlay"), (0, Nt.useEffect)((() => {
          Mt.gameBridge.send("syncReplayCameraMode", null)
        }), [At]);
        const Br = (0, Nt.useCallback)(((tt, rt) => {
            Mt.gameBridge.send("seekReplay", {
              kn: tt,
              ignorePlaybackMark: null === rt || void 0 === rt ? void 0 : rt.ignorePlaybackMark
            })
          }), []),
          kr = (0, Nt.useCallback)((() => {
            Mt.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Sr = (0, Nt.useCallback)(((tt, rt) => {
            Mt.gameBridge.send("moveReplayCameraKeyframe", {
              from: tt,
              to: rt
            })
          }), []),
          Nr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("setReplayCameraKeyframe", tt)
          }), []),
          gr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("deleteReplayCameraKeyframes", {
              start: tt,
              end: tt
            })
          }), []),
          Lr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("deleteReplayCameraKeyframes", {
              start: tt.startTick,
              end: tt.endTick
            })
          }), []),
          Yr = (0, Nt.useCallback)((() => Mt.gameBridge.lookup("replayCamera", null)), []),
          Dr = (0, Nt.useCallback)((tt => {
            Ot(tt)
          }), []),
          dr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("setReplayPlaybackMark", {
              inTick: tt.startTick,
              outTick: tt.endTick
            })
          }), []),
          xr = (0, Nt.useCallback)((() => {
            Mt.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          nr = (0, Nt.useCallback)((tt => {
            const rt = Mt.gameBridge.latest("replay");
            if (null === rt || tt.endTick <= tt.startTick) return;
            const Bt = tt.startTick,
              kt = tt.endTick;
            pk.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((tt => {
              var St;
              if (!0 !== tt) return;
              if ((null === (St = Mt.gameBridge.latest("replay")) || void 0 === St ? void 0 : St.id) !== rt.id) return;
              Mt.gameBridge.send("cropReplay", {
                start: Bt,
                end: kt
              }) && ((0, HW.f)(rt.id, Bt, kt), Ot(null), Qt(1))
            }))
          }), []),
          Ur = (0, Nt.useCallback)(((tt, rt) => {
            Qt(1), Ot(null), (0, HW.j)(tt, rt).catch(Nf.d)
          }), []),
          Mr = (0, Nt.useCallback)(((tt, rt) => {
            (0, Lf.b)().then((Bt => {
              Bt && Ur(tt, rt)
            }))
          }), [Ur]),
          ir = (0, Nt.useCallback)((tt => {
            var rt;
            const Bt = null === (rt = tt.target.files) || void 0 === rt ? void 0 : rt[0];
            if (tt.target.value = "", !Bt) return;
            const kt = new FileReader;
            kt.onload = () => {
              Mr(new Uint8Array(kt.result), {
                fileName: Bt.name
              })
            }, kt.onerror = () => {
              (0, Nf.d)(kt.error)
            }, kt.readAsArrayBuffer(Bt)
          }), [Mr]),
          Wr = (0, Nt.useCallback)((() => {
            const tt = () => {
              null !== Kt.current && (0, Sf.e)(Kt.current)
            };
            MW() ? async function() {
              try {
                const [tt] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [UW]
                }), rt = await tt.getFile();
                return {
                  handle: tt,
                  bytes: new Uint8Array(await rt.arrayBuffer())
                }
              } catch (tt) {
                if (iW(tt)) return null;
                throw tt
              }
            }().then((tt => {
              tt && Mr(tt.bytes, {
                fileHandle: tt.handle
              })
            })).catch((rt => {
              console.error(rt), pk.NotificationProvider.showPromptPopup({
                title: Nf.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((rt => {
                !0 === rt && tt()
              }))
            })): tt()
          }), [Mr]),
          fr = (0, Nt.useCallback)((async function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let rt;
            try {
              rt = await XW(tt, {
                files: (0, pU.d)(),
                pickerSupported: MW,
                chooseFile: WW,
                write: fW,
                downloadSupported: sU.g,
                download: sU.i,
                onFallback: console.error
              })
            } catch (Bt) {
              return void(0, Nf.f)("Failed to save recording", Bt)
            }
            "written" !== rt && "downloaded" !== rt || (() => {
              const tt = pk.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                tt.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Kr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("replayAction", tt)
          }), []),
          Zr = (0, Nt.useCallback)((tt => {
            Qt((rt => (0, hW.C)(rt, tt)))
          }), []),
          Xr = (0, Nt.useCallback)((tt => {
            if (!Mt.gameBridge.latest("replayVideoExporting")) switch (tt) {
              case "replayLoad":
                Wr();
                break;
              case "replaySave":
                fr(!1);
                break;
              case "replaySaveAs":
                fr(!0);
                break;
              case "replayTimelineZoomIn":
                Zr("in");
                break;
              case "replayTimelineZoomOut":
                Zr("out")
            }
          }), [Wr, fr, Zr]);
        (0, Ht.c)("replayUiActionRequested", Xr);
        const Qr = (0, Nt.useCallback)((tt => {
            Mt.gameBridge.send("setReplayCameraMode", tt)
          }), []),
          wr = yt ? PS.g : PS.l,
          hr = Gt && !Rt ? PS.l : PS.g,
          Or = Gt && Rt ? PS.l : PS.g;
        return (0, xt.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, xt.jsx)(vW, {
            enabled: tr
          }), rr && (0, xt.jsx)(kf, {}), (0, xt.jsx)("input", {
            ref: Kt,
            type: "file",
            accept: sU.c,
            className: "ReplayViewerFileInput",
            onChange: ir
          }), (0, xt.jsxs)("div", {
            className: Lt()("ReplayViewerBar", {
              Collapsed: jt
            }),
            children: [et && (0, xt.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, xt.jsx)(Ct.b, {
                name: "trophy"
              }), " ", vt("matchHistory:potgWatching")]
            }), (0, xt.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                jt ? Pt(!1) : yt ? Pt(!0) : (0, mr.c)()
              },
              "aria-expanded": !jt,
              "aria-label": jt ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, xt.jsx)(Ct.b, {
                name: jt ? "angle-up" : "angle-down"
              })
            }), !jt && (0, xt.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [yt && pt > 0 && (0, xt.jsx)(eW, {
                maxTick: st,
                displayTick: Jt,
                hn: ut,
                cameraKeyframes: zt,
                playbackMark: lt,
                moments: ot,
                onSeek: Br,
                onPause: kr,
                onScrubTickChange: Dr,
                onMoveCameraKeyframe: Sr,
                onUpdateCameraKeyframe: Nr,
                onDeleteCameraKeyframe: gr,
                onUseCurrentCamera: Yr,
                onMarkRange: dr,
                onCropRange: nr,
                onDeleteKeyframesInRange: Lr,
                onClearMark: xr,
                zoomLevel: Xt,
                onZoomLevelChange: Qt
              }, st), (0, xt.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, xt.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, xt.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [yt && (0, xt.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== It && void 0 !== It ? It : "Unsaved recording", Gt ? " *" : ""]
                    }), (0, xt.jsxs)(wr, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Xr("replayLoad")
                      },
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, xt.jsxs)(PS.g, {
                      className: "ReplayViewerActionButton",
                      onClick: mr.c,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, xt.jsxs)(hr, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Xr("replaySave")
                      },
                      disabled: !yt,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, xt.jsxs)(PS.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Mt.gameBridge.send("leaveGame", {
                          reloadPath: (0, Yf.e)()
                        })
                      },
                      disabled: !yt,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, xt.jsxs)(Or, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Xr("replaySaveAs")
                      },
                      disabled: !yt,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, xt.jsxs)(PS.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Mt.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !yt || 0 === pt || Et,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, xt.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, xt.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, xt.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, xt.jsx)(Gn.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, xt.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, xt.jsx)(SY.h, {
                        tooltipInner: (0, xt.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, xt.jsxs)(PS.X, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === qt,
                          onClick: () => {
                            Qr("recording")
                          },
                          disabled: !yt,
                          children: ["Recorded ", (0, xt.jsx)(Ct.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, xt.jsx)(SY.h, {
                        tooltipInner: (0, xt.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, xt.jsxs)(PS.X, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === qt,
                          onClick: () => {
                            Qr("freecam")
                          },
                          disabled: !yt,
                          children: ["Free ", (0, xt.jsx)(Ct.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, xt.jsx)(SY.h, {
                        tooltipInner: (0, xt.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, xt.jsxs)(PS.X, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === qt,
                          onClick: () => {
                            Qr("keyframe")
                          },
                          disabled: !yt,
                          children: ["Preview ", (0, xt.jsx)(Ct.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, xt.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, xt.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, xt.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, xt.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, hW.k)(Jt, ut)
                      }), (0, xt.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, xt.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, hW.k)(st, ut)
                      })]
                    }), (0, xt.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Jt, " / ", st]
                    })]
                  }), (0, xt.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, xt.jsxs)(PS.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Kr("replaySkipBack")
                      },
                      disabled: !yt,
                      children: [(0, xt.jsxs)("span", {
                        children: [" ", (0, xt.jsx)(Ct.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, xt.jsx)(Gn.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, xt.jsxs)(PS.l, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Mt.gameBridge.send("setReplayPlaying", !Vt)
                      },
                      disabled: !yt,
                      children: [(0, xt.jsxs)("span", {
                        children: [" ", Vt ? (0, xt.jsx)(Ct.b, {
                          name: "pause"
                        }) : (0, xt.jsx)(Ct.b, {
                          name: "play"
                        }), " "]
                      }), (0, xt.jsx)(Gn.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, xt.jsxs)(PS.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Kr("replaySkipForward")
                      },
                      disabled: !yt,
                      children: [(0, xt.jsxs)("span", {
                        children: [" ", (0, xt.jsx)(Ct.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, xt.jsx)(Gn.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, xt.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, xt.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, xt.jsxs)(PS.l, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Kr("replayRecordKeyframe")
                      },
                      disabled: !yt,
                      children: [(0, xt.jsx)(Gn.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, xt.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, xt.jsx)(tf, {
                      disabled: !yt
                    }), lt && (0, xt.jsx)(PS.X, {
                      className: "ReplayViewerActionButton",
                      onClick: xr,
                      disabled: !yt,
                      children: (0, xt.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, xt.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, xt.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, xt.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, xt.jsx)(PS.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Kr("replaySpeedDown")
                        },
                        disabled: !yt || (0, aU.d)(Tt),
                        children: (0, xt.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, xt.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Tt, "\xd7"]
                      }), (0, xt.jsx)(PS.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Kr("replaySpeedUp")
                        },
                        disabled: !yt || (0, aU.b)(Tt),
                        children: (0, xt.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, xt.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, xt.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, xt.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, xt.jsxs)(PS.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Xr("replayTimelineZoomOut")
                        },
                        disabled: !yt || Xt <= hW.f[0],
                        children: [(0, xt.jsx)("span", {
                          children: " \u2212 "
                        }), (0, xt.jsx)(Gn.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, xt.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, hW.l)(Xt)
                      }), (0, xt.jsxs)(PS.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Xr("replayTimelineZoomIn")
                        },
                        disabled: !yt || Xt >= hW.f[hW.f.length - 1],
                        children: [(0, xt.jsx)("span", {
                          children: " + "
                        }), (0, xt.jsx)(Gn.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, xt.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !yt && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var nf = Bt(1759);

    function Uf() {
      const [, tt] = (0, Nt.useState)(0);
      return (0, Dt.e)("replayViewer|uiVisibilityChanged", (() => {
          tt((tt => tt + 1))
        })), (0, Dt.e)("replayViewer|replayLoaded", (() => {
          tt((tt => tt + 1))
        })),
        function() {
          if (!(0, nf.e)()) return {};
          const tt = {
              [IW.b]: "true"
            },
            rt = (0, GW.b)();
          for (const {
              group: Bt,
              dataAttr: kt
            }
            of IW.f) kt && !rt[Bt] && (tt[kt] = "true");
          return tt
        }()
    }
    var Mf = Bt(39320),
      Wf = Bt(13112);
    const ff = new Set(Object.values(ot.n));

    function Kf(tt) {
      Mt.gameBridge.send("pressCustomButton", {
        id: tt,
        down: !0
      }), Mt.gameBridge.send("pressCustomButton", {
        id: tt,
        down: !1
      })
    }
    var Zf = Bt(13096);
    const Xf = (0, Nt.memo)((function() {
      var tt, rt, Bt;
      const kt = (0, Xt.n)("customButtons");
      (0, Nt.useEffect)((() => kt ? (Mt.gameBridge.send("bindCustomButtonKeys", kt.filter(Wf.g).map((tt => {
        let {
          id: rt,
          keycode: Bt
        } = tt;
        return {
          id: rt,
          keycode: Bt
        }
      }))), () => {
        Mt.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [kt]);
      const St = (0, zt.f)(),
        gt = null !== (tt = null === kt || void 0 === kt ? void 0 : kt.filter((tt => {
          return (0, Wf.g)(tt) && !(St && (rt = tt.id, ff.has(rt)));
          var rt
        }))) && void 0 !== tt ? tt : [],
        Lt = (0, Zf.i)(),
        Yt = null !== (rt = null === (Bt = (0, DB.d)()) || void 0 === Bt ? void 0 : Bt.hideButtonHints) && void 0 !== rt && rt,
        Dt = "customButton" !== (null === Lt || void 0 === Lt ? void 0 : Lt.kind) || Yt ? null : Lt.id,
        dt = gt.length > 0,
        nt = (0, Nt.useRef)(null);
      return (0, Nt.useLayoutEffect)((() => {
        if (!dt) return () => {};
        const tt = nt.current,
          rt = tt.closest(".InGameUi"),
          Bt = () => {
            rt.style.setProperty("--custom-buttons-top", `${tt.offsetTop}px`)
          };
        Bt();
        const kt = new ResizeObserver(Bt);
        return kt.observe(tt), kt.observe(tt.parentElement), () => {
          kt.disconnect(), rt.style.removeProperty("--custom-buttons-top")
        }
      }), [dt]), (0, xt.jsx)("div", {
        ref: nt,
        className: "" + ((0, SB.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: gt.map((tt => {
          var rt, Bt;
          return (0, xt.jsx)(Qf, {
            button: tt,
            padGlyph: tt.id === Dt && null !== (rt = null === (Bt = (0, or.e)()) || void 0 === Bt ? void 0 : Bt.getBoundButton("actionButton")) && void 0 !== rt ? rt : null
          }, tt.id)
        }))
      })
    }));

    function Qf(tt) {
      let {
        button: rt,
        padGlyph: Bt
      } = tt;
      const kt = (0, Nt.useRef)(null),
        St = () => {
          null !== kt.current && (kt.current = null, Mt.gameBridge.send("pressCustomButton", {
            id: rt.id,
            down: !1
          }))
        };
      (0, Nt.useEffect)((() => St), []);
      const gt = (0, wk.e)(St, {
          pressesOnPointerDown: !0
        }),
        Lt = tt => {
          kt.current === tt.pointerId && St()
        };
      return (0, xt.jsxs)("div", {
        className: "CustomIcon",
        ...gt,
        onLostPointerCapture: Lt,
        children: [(0, xt.jsx)(At.c, {
          icon: rt.icon,
          keyboardHint: (0, Wf.e)(rt.keycode),
          padGlyph: Bt,
          onPointerDown: tt => {
            try {
              tt.currentTarget.setPointerCapture(tt.pointerId)
            } catch {
              return
            }
            null === kt.current && Mt.gameBridge.send("pressCustomButton", {
              id: rt.id,
              down: !0
            }), kt.current = tt.pointerId
          },
          onPointerUp: Lt,
          onPointerCancel: Lt,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), rt.description && (0, xt.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: rt.description
        })]
      })
    }
    const wf = {
        [ot.n.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [ot.n.next]: "sessionBasedGame:spectatorNextPlayer",
        [ot.n.swapView]: "sessionBasedGame:spectatorSwapView",
        [ot.n.flyFree]: "sessionBasedGame:spectatorFreecam",
        [ot.n.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [ot.n.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      hf = new Set([ot.n.previous, ot.n.next, ot.n.swapView]);

    function Of(tt, rt) {
      return [...document.querySelectorAll(tt)].flatMap((tt => {
        const Bt = tt.getBoundingClientRect();
        return Bt.width > 0 && rt(Bt) && "hidden" !== getComputedStyle(tt).visibility ? [Bt] : []
      }))
    }

    function jf(tt) {
      return null === tt.watching ? "flying" : tt.close ? "close" : "chase"
    }

    function Pf() {
      const tt = (0, Xt.n)("_spectatorHud"),
        {
          deathScreenShown: rt
        } = (0, Zt.j)(["deathScreenShown"]);
      return rt ? null : tt
    }
    const bf = (0, Nt.memo)((function() {
        const tt = Pf(),
          {
            t: rt
          } = (0, wt.B)();
        return tt ? (0, xt.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": jf(tt),
          children: (0, xt.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, xt.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, xt.jsx)(Ct.b, {
                name: "eye"
              }), rt("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      mf = (0, Nt.memo)((function() {
        const tt = Pf(),
          rt = (0, Xt.n)("customButtons"),
          {
            t: Bt
          } = (0, wt.B)();
        if (!tt) return null;
        const kt = (null !== rt && void 0 !== rt ? rt : []).filter((tt => void 0 !== wf[tt.id]));
        return 0 === kt.length ? null : (0, xt.jsx)(yf, {
          children: kt.map((tt => (0, xt.jsx)(Ff, {
            button: tt,
            label: Bt(wf[tt.id])
          }, tt.id)))
        })
      }));

    function yf(tt) {
      let {
        children: rt
      } = tt;
      const Bt = (0, Nt.useRef)(null),
        {
          isTouchScreen: kt
        } = (0, Zt.j)(["isTouchScreen"]),
        St = (0, Nt.useRef)(null);
      return (0, Dt.e)(Wr.c, (() => {
        var tt;
        null === (tt = St.current) || void 0 === tt || tt.call(St)
      })), (0, Nt.useLayoutEffect)((() => {
        const tt = Bt.current;
        if (!kt || !tt) return;
        const rt = () => {
          tt.style.removeProperty("translate");
          const rt = tt.getBoundingClientRect(),
            Bt = Of(".JoystickBase, .TouchSprintHit", (tt => tt.left < rt.right && tt.right > rt.left && tt.bottom > rt.top)).map((tt => tt.top)),
            kt = (0, Wr.m)(rt.left, rt.right, -1 / 0);
          null !== kt && Bt.push(kt);
          let St = 0 === Bt.length ? 0 : rt.bottom + 6 - Math.min(...Bt);
          for (let tt = 0; St > 0 && tt < 3; tt++) {
            const tt = rt.top - St,
              Bt = rt.bottom - St,
              kt = Of(".Joystick.Resting .JoystickBase, .TouchSprintHit", (kt => kt.left < rt.right && kt.right > rt.left && kt.top < Bt + 6 && kt.bottom > tt)).map((tt => tt.top));
            if (0 === kt.length) break;
            St = rt.bottom + 6 - Math.min(...kt)
          }
          St > 0 && tt.style.setProperty("translate", `0 ${-Math.ceil(St)}px`)
        };
        St.current = rt, rt();
        const Nt = new ResizeObserver(rt);
        return Nt.observe(tt), Nt.observe(tt.parentElement), window.addEventListener("resize", rt), () => {
          St.current = null, Nt.disconnect(), window.removeEventListener("resize", rt), tt.style.removeProperty("translate")
        }
      }), [kt]), (0, xt.jsx)("div", {
        ref: Bt,
        className: "SpectatorControlsBar",
        children: rt
      })
    }

    function Ff(tt) {
      let {
        button: rt,
        label: Bt
      } = tt;
      const kt = rt.id === ot.n.playAgain,
        St = hf.has(rt.id),
        Nt = kt ? PS.l : PS.g,
        gt = (0, Wf.e)(rt.keycode);
      return (0, xt.jsx)(Nt, {
        className: Lt()("SpectatorButton", {
          SpectatorIconButton: St,
          SpectatorPlayAgain: kt
        }),
        onClick: () => {
          Kf(rt.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: St ? Bt : void 0,
        title: St ? void 0 === gt ? Bt : `${Bt} (${gt})` : void 0,
        children: (0, xt.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, xt.jsx)(Ct.b, {
            name: rt.icon
          }), !St && (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Bt
            }), (0, xt.jsx)(Gn.c, {
              className: "SpectatorButtonKey",
              keyCode: rt.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var pf = Bt(42751),
      af = Bt(1115);

    function sf(tt) {
      const rt = Zt.e.get("clientEscMenuOptions");
      return "mouse" === tt ? rt.mouseSensitivity : (0, af.t)(rt)
    }
    const Cf = (0, Nt.memo)((function() {
      const tt = (0, Xt.n)("_spectatorHud");
      return tt && null !== tt.watching ? (0, xt.jsx)(Vf, {}) : null
    }));

    function Vf() {
      const tt = (0, Nt.useRef)(null);
      return (0, Nt.useEffect)((() => {
        const rt = tt.current,
          Bt = (0, nB.r)(rt);
        let kt = null;
        const St = tt => {
            if (null !== kt && kt.pointerId !== tt.pointerId) return;
            const Bt = 0 === tt.button || 2 === tt.button && "mouse" === tt.pointerType;
            if (kt = Bt ? {
                pointerId: tt.pointerId,
                button: tt.button,
                x: tt.clientX,
                y: tt.clientY,
                dragging: !1,
                lastX: tt.clientX,
                lastY: tt.clientY,
                sensitivity: sf(tt.pointerType)
              } : null, null !== kt) try {
              rt.setPointerCapture(tt.pointerId)
            } catch {}
          },
          Nt = (tt, rt) => {
            if (tt.dragging)(0, pf.f)(rt.clientX - tt.lastX, rt.clientY - tt.lastY, tt.sensitivity);
            else {
              if (Math.hypot(rt.clientX - tt.x, rt.clientY - tt.y) <= 12) return;
              tt.dragging = !0
            }
            tt.lastX = rt.clientX, tt.lastY = rt.clientY
          },
          gt = tt => {
            var rt;
            (null === (rt = kt) || void 0 === rt ? void 0 : rt.pointerId) === tt.pointerId && Nt(kt, tt)
          },
          Lt = tt => {
            var rt;
            if ((null === (rt = kt) || void 0 === rt ? void 0 : rt.pointerId) !== tt.pointerId) return;
            const Bt = kt;
            kt = null, Bt.dragging ? Nt(Bt, tt) : Bt.button === tt.button && Math.hypot(tt.clientX - Bt.x, tt.clientY - Bt.y) <= 12 && Kf(2 === Bt.button ? ot.n.previous : ot.n.view)
          },
          Yt = tt => {
            var rt;
            (null === (rt = kt) || void 0 === rt ? void 0 : rt.pointerId) === tt.pointerId && (kt = null)
          };
        return rt.addEventListener("pointerdown", St), rt.addEventListener("pointermove", gt), rt.addEventListener("pointerup", Lt), rt.addEventListener("pointercancel", Yt), rt.addEventListener("lostpointercapture", Yt), () => {
          Bt(), rt.removeEventListener("pointerdown", St), rt.removeEventListener("pointermove", gt), rt.removeEventListener("pointerup", Lt), rt.removeEventListener("pointercancel", Yt), rt.removeEventListener("lostpointercapture", Yt), (0, pf.h)()
        }
      }), []), (0, xt.jsx)("div", {
        ref: tt,
        className: "SpectatorViewCatcher"
      })
    }
    const Tf = function(tt) {
      const rt = new URLSearchParams(tt).get("prepaint");
      return "zero" === rt || "near" === rt ? rt : null
    }("undefined" === typeof window ? "" : window.location.search);

    function uf(tt) {
      null !== Tf && console.log(`[prepaint] ${tt} at ${Math.round(performance.now())} ms`)
    }
    var Jf = Bt(42758),
      Af = Bt(13215);

    function qf(tt) {
      return function(tt) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return tt("hidden"), () => {};
        let rt, Bt = !1;
        const kt = kt => {
            Bt || (Bt = !0, cancelAnimationFrame(St), clearTimeout(rt), clearTimeout(Nt), tt(kt))
          },
          St = requestAnimationFrame((() => {
            rt = setTimeout((() => {
              kt("frame")
            }), 0)
          })),
          Nt = setTimeout((() => {
            kt("backstop")
          }), 1e3);
        return () => {
          Bt = !0, cancelAnimationFrame(St), clearTimeout(rt), clearTimeout(Nt)
        }
      }((rt => {
        uf(`starting what waited for the show (${rt})`), (0, bB.unstable_batchedUpdates)(tt)
      }))
    }
    const zf = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var lf = Bt(4617),
      of = Bt(7017);
    const ef = (0, lf.b)() ? (0, Nt.lazy)((() => Promise.all([Bt.e(315), Bt.e(309), Bt.e(313), Bt.e(296)]).then((() => Bt(54569))))) : null,
      Hf = (0, Nt.memo)((function(tt) {
        let {
          shown: rt
        } = tt;
        const Bt = function(tt) {
            const [rt] = (0, Nt.useState)((() => new Wt.f(tt, null === Tf || tt ? null : qf)));
            return (0, Nt.useEffect)((() => () => {
              rt.dispose()
            }), [rt]), rt
          }(rt),
          [St] = (0, Nt.useState)((() => rt ? null : new Jf.d(void 0, void 0, (tt => {
            kt.c.noteWorkDuringAdmissionWait(tt)
          }))));
        return (0, Nt.useEffect)((() => null === St ? void 0 : (0, Jf.k)(St)), [St]), (0, Nt.useLayoutEffect)((() => {
          rt && (null === St || void 0 === St || St.show(), Bt.show())
        }), [rt, Bt, St]), (0, xt.jsx)(Wt.c.Provider, {
          value: Bt,
          children: (0, xt.jsx)(Jf.b.Provider, {
            value: St,
            children: (0, xt.jsx)(vf, {})
          })
        })
      })),
      vf = (0, Nt.memo)((function() {
        const {
          isUiHidden: tt,
          isUiHiddenByCamera: rt,
          isUiHiddenByPostMatch: Bt,
          isChatFoldedByPostMatch: kt,
          worldPanelHud: gt,
          isTouchScreen: Yt
        } = (0, Zt.j)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Dt = (0, Kn.g)(), dt = (0, yB.d)("experimentalNewHud"), nt = Uf(), Ut = (0, Wt.k)(), Mt = (0, Nt.useRef)(null), it = (0, Xt.n)("showKillfeed");
        return function() {
            const tt = (0, Wt.k)();
            (0, Nt.useEffect)((() => tt.whenShown(ft)), [tt])
          }(),
          function() {
            const tt = (0, Xt.n)("inventoryColourOverride");
            (0, Nt.useEffect)((() => {
              if (!tt) return;
              const {
                panel: rt,
                slot: Bt,
                slotSelected: kt,
                slotUnavailable: St
              } = Hr(tt), Nt = document.documentElement.style;
              return Nt.setProperty("--InventoryPanelColour", rt), Nt.setProperty("--InventorySlotColour", Bt), Nt.setProperty("--InventorySlotSelectedColour", kt), Nt.setProperty("--InventorySlotUnavailableColour", St), () => {
                Nt.removeProperty("--InventoryPanelColour"), Nt.removeProperty("--InventorySlotColour"), Nt.removeProperty("--InventorySlotSelectedColour"), Nt.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [tt])
          }(), tB(), (0, Kn.o)(), (0, Nt.useLayoutEffect)((() => Ut.atShow((() => {
            var tt;
            null === (tt = Mt.current) || void 0 === tt || tt.classList.remove("PreMounted")
          }))), [Ut]),
          function(tt, rt) {
            const Bt = (0, Nt.useContext)(Jf.b);
            (0, Nt.useEffect)((() => {
              const kt = Tf;
              if (null === kt || null === Bt || rt.shown) return;
              let St = !1,
                Nt = null;
              const gt = () => {
                  var rt, Bt, St;
                  null === (rt = Nt) || void 0 === rt || rt(), Nt = null, null === (Bt = tt.current) || void 0 === Bt || Bt.classList.remove(zf[kt]), null === (St = tt.current) || void 0 === St || St.removeAttribute("inert")
                },
                Lt = Bt.whenAllMounted((() => {
                  const rt = tt.current;
                  null === rt || Zt.e.get("isAppSkipped") ? uf(null === rt ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (St = !0, rt.setAttribute("inert", ""), rt.classList.add(zf[kt]), uf(`drawing ${kt}`), Nt = (0, Af.g)((() => {
                    Nt = null, gt(), uf("drawn")
                  })))
                })),
                Yt = rt.atShow((() => {
                  null !== Nt ? (gt(), uf("cut short as the UI showed")) : St || uf("not drawn before the UI showed")
                }));
              return () => {
                Lt(), Yt(), gt()
              }
            }), [tt, rt, Bt])
          }(Mt, Ut), (0, Nt.useEffect)((() => dt ? Ut.whenShown((() => {
            (0, St.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [dt, Ut]), (0, xt.jsxs)(xt.Fragment, {
            children: [(0, xt.jsxs)("div", {
              ref: Mt,
              className: Lt()("InGameUi", {
                PreMounted: !Ut.shown,
                Hidden: tt,
                HiddenByCamera: rt,
                HiddenByPostMatch: Bt,
                ChatFoldedByPostMatch: kt,
                HiddenByWorldPanel: null !== gt,
                WorldPanelTouchControl: "touchControls" === gt,
                [of.b]: dt
              }),
              ...nt,
              children: [(0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(Cf, {}), (0, xt.jsx)(aN, {}), (0, xt.jsx)(RN, {})]
              }), (0, xt.jsx)(Wt.g, {
                children: (0, xt.jsx)(tg, {})
              }), (0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(qn, {}), (0, xt.jsx)(En, {}), Yt && (0, xt.jsx)(rU, {})]
              }), (0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(iS, {}), (0, xt.jsx)(Xg, {}), (0, xt.jsx)(ug, {}), (0, xt.jsx)(qg, {}), (0, xt.jsx)(Hg, {})]
              }), (0, xt.jsx)(Wt.g, {
                children: (0, xt.jsx)(LN, {
                  children: (0, xt.jsx)(gN, {})
                })
              }), (0, xt.jsx)(Wt.g, {
                children: (0, xt.jsx)(QN, {})
              }), (0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(vn.e, {}), (0, xt.jsx)(df, {})]
              }), null, (0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(nU.g, {}), (0, xt.jsx)(UU.d, {})]
              }), (0, xt.jsx)(Jf.g, {
                children: (0, xt.jsx)(fS.r, {})
              }), (0, xt.jsxs)(Jf.g, {
                children: [dt && (0, xt.jsx)(mU, {
                  showChat: Dt
                }), !dt && (0, xt.jsx)(BK, {
                  showChat: Dt
                })]
              }), (0, xt.jsxs)(Jf.g, {
                children: [(0, xt.jsx)(iU, {}), (0, xt.jsx)(Hn, {}), (0, xt.jsx)(bf, {}), (0, xt.jsx)(fS.n, {})]
              }), (0, xt.jsx)(cU, {
                position: "topRight"
              }), (0, xt.jsxs)("div", {
                className: Lt()("RightElements", {
                  RightElementsTouchscreen: Yt
                }),
                "data-camera-keeper-host": "",
                children: [(0, xt.jsxs)("div", {
                  className: Lg.x,
                  "data-holds-camera-keeper": "",
                  children: [(0, xt.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, xt.jsx)(Jf.g, {
                      children: !dt && (0, xt.jsx)(Cn.c, {})
                    }), (0, xt.jsx)(Jf.g, {
                      children: (0, xt.jsx)(Vt, {})
                    }), (0, xt.jsxs)("div", {
                      className: Lg.y,
                      "data-holds-camera-keeper": "",
                      children: [(0, xt.jsx)(Jf.g, {
                        children: (0, xt.jsx)(LL.b, {})
                      }), SB.featureFlags.useSocialFeatures && (0, xt.jsx)(Wt.g, {
                        children: (0, xt.jsx)(YL.e, {
                          placement: "inGame"
                        })
                      })]
                    }), SB.featureFlags.useSocialFeatures && (0, xt.jsx)(Wt.g, {
                      children: (0, xt.jsx)(KL, {})
                    }), SB.featureFlags.useSocialFeatures && (0, xt.jsx)(Wt.g, {
                      children: (0, xt.jsx)(bL, {})
                    }), it && (0, xt.jsx)(Wt.g, {
                      children: (0, xt.jsx)(ig, {})
                    }), (0, xt.jsx)(Jf.g, {
                      children: (0, xt.jsx)(Mf.d, {})
                    })]
                  }), SB.featureFlags.useSocialFeatures && !dt && (0, xt.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, xt.jsx)(Jf.g, {
                      children: (0, xt.jsx)(Jn.b, {})
                    })
                  })]
                }), (0, xt.jsxs)(Jf.g, {
                  children: [(0, xt.jsx)(fS.e, {
                    placement: "topRight"
                  }), (0, xt.jsx)(kK, {})]
                })]
              }), ef && (0, xt.jsx)(Nt.Suspense, {
                fallback: null,
                children: (0, xt.jsx)(ef, {})
              }), (0, xt.jsx)("div", {
                className: "LeftCentre",
                children: (0, xt.jsx)(Jf.g, {
                  children: (0, xt.jsx)(Xf, {})
                })
              }), (0, xt.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Yt ? "" : void 0,
                children: [(0, xt.jsxs)(Wt.g, {
                  children: [(0, xt.jsx)(Kt.e, {}), (0, xt.jsx)(Ft, {})]
                }), (0, xt.jsx)(Jf.g, {
                  children: (0, xt.jsx)(Gf, {})
                }), (0, xt.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Yt ? "" : void 0,
                  children: [(0, xt.jsx)("div", {
                    className: Lt()("BottomLeftElements", {
                      Touch: Yt
                    }),
                    children: (0, xt.jsxs)(Jf.g, {
                      children: [(0, xt.jsx)(aL, {}), !Yt && !dt && (0, xt.jsx)(wU.e, {}), (0, xt.jsx)(cU, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, xt.jsx)(Jf.g, {
                    children: (0, xt.jsx)(rK, {
                      isTouchScreen: Yt
                    })
                  }), (0, xt.jsx)(Jf.g, {
                    children: (0, xt.jsx)(Ig, {
                      isTouchScreen: Yt
                    })
                  })]
                })]
              }), (0, xt.jsx)("div", {
                className: "MiddleLeft"
              }), Yt && (0, xt.jsx)(Jf.g, {
                children: (0, xt.jsx)(qk, {})
              }), (0, xt.jsx)("div", {
                className: "CameraFadeHost",
                ref: nB.o
              })]
            }), (0, xt.jsx)(Wt.g, {
              children: (0, xt.jsx)(yU.e, {})
            }), (0, xt.jsx)(Wt.g, {
              children: (0, xt.jsx)(dU, {})
            }), (0, xt.jsx)(Jf.g, {
              first: !0,
              children: (0, xt.jsx)(fn, {})
            }), (0, xt.jsx)(Jf.g, {
              first: !0,
              children: (0, xt.jsx)(FU.j, {})
            }), (0, xt.jsx)(Wt.g, {
              children: (0, xt.jsx)(If, {})
            })]
          })
      }));

    function If() {
      return (0, Nt.useEffect)((() => {
        const tt = setTimeout((() => {
          (0, Ut.e)()
        }), 0);
        return () => {
          clearTimeout(tt), Ut.g.wW(!1)
        }
      }), []), null
    }
    const Gf = (0, Nt.memo)((function() {
        const {
          isTouchScreen: tt
        } = (0, Zt.j)(["isTouchScreen"]), rt = (0, Xt.n)("canCrouch"), Bt = (0, Dt.g)("aimingOverlay", "none");
        (0, Pt.b)();
        const kt = (0, Xt.r)("middleTextUpper"),
          St = (0, Xt.r)("middleTextLower"),
          Nt = "sniper" === Bt;
        return (0, xt.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Nt ? {
            visibility: "hidden"
          } : {},
          children: [(0, xt.jsx)(tK, {
            text: kt,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Rf,
            shown: !Nt
          }), (0, xt.jsx)(tK, {
            text: St,
            className: "MiddleText",
            boxClassName: tt && !1 !== rt ? "BesideCrouchKey" : void 0,
            maxHeightFraction: Ef,
            shown: !Nt
          })]
        })
      })),
      Rf = .3,
      Ef = .2;

    function tK(tt) {
      let {
        text: rt,
        className: Bt,
        boxClassName: kt,
        maxHeightFraction: St,
        shown: gt
      } = tt;
      const Yt = (0, Nt.useRef)(null),
        Dt = (0, Nt.useRef)(null);
      return function(tt, rt, Bt, kt) {
        (0, Nt.useLayoutEffect)((() => {
          const kt = tt.current,
            St = rt.current;
          if (!kt || !St) return;
          let Nt = -1,
            gt = -1;
          const Lt = tt => (St.style.setProperty("zoom", String(tt)), kt.getBoundingClientRect().height),
            Yt = () => {
              const tt = document.documentElement.clientHeight * Bt;
              let rt = 1;
              if (Lt(1) > tt) {
                let Bt = .5,
                  kt = 1;
                for (let rt = 0; rt < 6; rt++) {
                  const rt = (Bt + kt) / 2;
                  Lt(rt) <= tt ? Bt = rt : kt = rt
                }
                rt = Bt
              }
              gt = Lt(rt), Nt = kt.getBoundingClientRect().width
            };
          Yt();
          let Dt = 0;
          const dt = () => {
              cancelAnimationFrame(Dt), Dt = requestAnimationFrame(Yt)
            },
            xt = new ResizeObserver((() => {
              const {
                width: tt,
                height: rt
              } = kt.getBoundingClientRect();
              tt === Nt && rt === gt || dt()
            }));
          return xt.observe(kt), window.addEventListener("resize", dt), () => {
            xt.disconnect(), window.removeEventListener("resize", dt), cancelAnimationFrame(Dt), St.style.removeProperty("zoom")
          }
        }), [tt, rt, Bt, kt])
      }(Yt, Dt, St, rt.content), (0, LS.h)(gt && rt.hasText, Dt, rt.content), (0, xt.jsx)("div", {
        ref: Yt,
        className: Lt()("MiddleTextFit", kt),
        children: (0, xt.jsx)(MU, {
          ref: Dt,
          text: rt,
          className: Bt
        })
      })
    }
    const rK = (0, Nt.memo)((function(tt) {
        let {
          isTouchScreen: rt
        } = tt;
        const Bt = (0, Dt.g)("aimingOverlay", "none");
        (0, Pt.b)();
        const kt = (0, Xt.n)("useInventory"),
          St = rt ? 1 : lr.c.scale();
        return (0, xt.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Bt ? "hidden" : void 0,
            zoom: 1 === St ? void 0 : St
          },
          children: [(0, xt.jsx)(nt, {}), (0, xt.jsx)(fS.e, {}), (0, xt.jsx)(mf, {}), (0, xt.jsx)(KS, {}), (0, xt.jsx)(Wt.g, {
            children: (0, xt.jsx)(Tn, {})
          }), (0, xt.jsxs)("div", {
            className: "HotBarRow",
            children: [kt ? (0, xt.jsx)(Tr, {}) : (0, xt.jsx)(Jr, {}), (0, xt.jsx)(er, {}), (0, xt.jsx)(cU, {
              position: "hotbar"
            })]
          })]
        })
      })),
      BK = (0, Nt.memo)((function(tt) {
        let {
          showChat: rt
        } = tt;
        const {
          clientEscMenuOptions: Bt,
          sessionReplayRecording: kt,
          isTouchScreen: St
        } = (0, Zt.j)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Pt.b)();
        const gt = (0, Xt.n)("hideCoordinates"),
          Yt = (0, Nt.useRef)(null);
        return (0, Nt.useLayoutEffect)((() => (0, Lg.M)(Yt.current, document.documentElement, Lg.g)), []), gL(Yt), (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsxs)("div", {
            className: Lt()(Lg.q, {
              Touchscreen: St
            }),
            ref: Yt,
            children: [(0, xt.jsx)(XU, {
              logoFace: !0
            }), (0, xt.jsx)(yn, {
              show: Bt.showFPS,
              asText: kt
            }), !gt && Bt.showCoordinates && (0, xt.jsx)(an, {}), !gt && Bt.showChunkCoordinates && (0, xt.jsx)(sn, {}), (0, xt.jsx)(jU, {})]
          }), (0, xt.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, xt.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: rt && (0, xt.jsx)(sB, {})
            })
          })]
        })
      })),
      kK = (0, Nt.memo)((function() {
        var tt, rt;
        (0, Pt.b)();
        const Bt = (0, Xt.r)("RightInfoText"),
          kt = null !== (tt = null === (rt = (0, Xt.n)("survivalOnboarding")) || void 0 === rt ? void 0 : rt.goals) && void 0 !== tt ? tt : null,
          [St, gt] = (0, Nt.useState)(null);
        (0, Wr.r)(St, ".RightElements", ".RightInfoDivContainer");
        const Yt = (0, Nt.useRef)(null),
          Dt = (0, rL.g)(Yt, "y", String(Bt.hasText)),
          {
            isTouchScreen: nt
          } = (0, Zt.j)(["isTouchScreen"]);
        return Bt.hasText || kt ? (0, xt.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, xt.jsxs)("div", {
            ref: gt,
            className: "RightInfoStack",
            children: [kt && (0, xt.jsx)(st, {
              goals: kt
            }), (0, xt.jsx)(MU, {
              ref: Yt,
              text: Bt,
              className: Lt()("RightInfoDiv", {
                Scrollable: nt && (Dt.before || Dt.after)
              }),
              children: (0, xt.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, xt.jsx)(dt.c, {
                  text: Bt.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  7955: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => Dt,
      j: () => Yt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(6545),
      gt = Bt(6548);

    function Lt(tt, rt, Bt) {
      (0, kt.useLayoutEffect)((() => {
        const kt = document.documentElement.classList;
        return tt && (kt.add("TouchHotbar"), kt.toggle("TouchHotbarKeysAbove", "above" === rt), kt.toggle("TouchHotbarBagOnly", "bagOnly" === rt), kt.toggle("TouchHotbarHasBag", Bt)), (0, Nt.g)(), St.g.Fx(gt.c), () => {
          kt.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Nt.g)(), (0, gt.n)()
        }
      }), [tt, rt, Bt])
    }

    function Yt(tt) {
      const rt = tt.documentElement.classList;
      return rt.contains("TouchHotbar") ? rt.contains("TouchHotbarKeysAbove") ? "above" : rt.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Dt(tt, rt, Bt) {
      (0, kt.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", rt), St.g.Fx(gt.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [rt]), (0, kt.useLayoutEffect)((() => {
        const rt = tt.current.closest(".BottomMiddleElements");
        return rt.classList.toggle("TouchInventoryOpen", Bt), () => {
          rt.classList.remove("TouchInventoryOpen")
        }
      }), [tt, Bt])
    }
  },
  42778: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ot
    });
    var kt = Bt(69),
      St = Bt(91),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(13),
      Yt = Bt(6299),
      Dt = Bt(19),
      dt = Bt(1452),
      xt = Bt(42299),
      nt = Bt(13220),
      Ut = Bt(1366),
      Mt = Bt(4747),
      it = Bt(13180),
      Wt = Bt(13207),
      ft = Bt(42720),
      Kt = Bt(4011),
      Zt = Bt(13215),
      Xt = Bt(5108),
      Qt = Bt(1652),
      wt = Bt(831);
    Bt(13242);
    var ht = Bt(1338);

    function Ot() {
      const {
        t: tt
      } = (0, dt.B)(), {
        userContext: rt
      } = (0, Ut.e)(), Bt = (0, kt.useMemo)((() => (0, it.o)((0, Mt.t)(rt))), [rt, rt.getOwnedCosmeticPacks(), rt.dailyDrop]), Nt = (0, kt.useRef)(Bt);
      Nt.current = Bt;
      const [gt, Ot] = (0, kt.useState)(null), [Pt, ct] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        (0, Xt.j)();
        const tt = function() {
          return tt = (0, Qt.m)("joinWarm"), rt = wt.d.join_wait_prewarm_v1, "on" === tt ? null : "off" === tt ? "joinWarm=off" : "join_waits" === rt ? null : "control arm";
          var tt, rt
        }();
        if (null !== tt) return void(0, nt.z)(tt);
        const rt = "nearZero" === (0, Wt.f)();
        let Bt, kt = !1,
          St = !1,
          gt = () => {},
          dt = null,
          Ut = !1,
          Mt = "pending",
          ht = null;
        const jt = () => !kt && (0, xt.i)() && !Lt.e.get("isAppSkipped"),
          Pt = () => {
            const tt = (0, it.f)(Nt.current),
              rt = tt.join(" ");
            if (null === ht || ht.urls !== rt) {
              const Bt = {
                urls: rt,
                decoded: "pending"
              };
              ht = Bt, (0, Zt.k)(tt, Zt.e, {
                lowPriority: !0
              }).then((tt => {
                Bt.decoded = tt, yt()
              }))
            }
            return "decoded" === ht.decoded
          },
          bt = () => {
            let tt = !1;
            if (rt) {
              const rt = (0, it.m)(Nt.current),
                kt = rt >= 0 && !(0, Xt.k)("emote wheel highlight");
              if (!(0, Xt.k)("emote wheel closed") || kt && !Ut) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (kt) {
                var Bt;
                if (Pt()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: rt
                };
                tt = "pending" === (null === (Bt = ht) || void 0 === Bt ? void 0 : Bt.decoded)
              }
            }
            const kt = (0, ft.l)("all"),
              St = void 0 !== kt ? (0, ft.k)(kt) : (0, ft.p)();
            if (void 0 !== St) {
              if ("decoded" === Mt) return {
                kind: "line",
                look: St.look,
                line: St
              };
              tt = tt || "pending" === Mt
            }
            return tt ? "wait" : null
          },
          mt = (tt, rt) => {
            const Bt = performance.now(),
              Nt = (0, Xt.m)(tt.look),
              Lt = gt => {
                dt = null, kt || ("line" === tt.kind ? ct(null) : Ot({
                  Ex: !1,
                  highlightSlotIdx: null
                })), gt && Nt(), (0, nt.y)(tt.look, gt ? "drawn" : "cut short as the join's waits closed", performance.now() - Bt), rt(), St = !1
              };
            dt = () => {
              gt(), Lt(!1)
            }, "line" === tt.kind ? ct(tt.line) : (Ut = !0, Ot({
              Ex: !0,
              highlightSlotIdx: tt.highlightSlotIdx
            })), gt = (0, Zt.g)((() => {
              if ("emote wheel highlight" !== tt.look) return Lt(!0), void yt();
              const rt = setTimeout((() => {
                Lt(!0), yt()
              }), Wt.e);
              gt = () => {
                clearTimeout(rt)
              }
            }))
          };

        function yt() {
          if (St || !jt()) return;
          const tt = bt();
          if ("wait" !== tt) {
            if (null === tt) return Ut = !1, void Ot(null);
            St = !0, gt = (0, Zt.y)(Zt.s, (tt => {
              const rt = jt() ? bt() : null;
              if ("wait" === rt || null === rt) return tt(), St = !1, void yt();
              mt(rt, tt)
            }))
          }
        }
        const Ft = () => {
            null !== dt ? dt() : (gt(), St = !1)
          },
          pt = () => {
            Ft(), Ut = !1, Ot(null)
          };
        (0, Kt.m)(), (0, Zt.k)(Object.values(Kt.b), ft.e, {
          lowPriority: !0
        }).then((tt => {
          Mt = tt, yt()
        })), Pt();
        const st = (0, xt.l)((() => {
            clearTimeout(Bt), (0, xt.i)() ? yt() : Bt = setTimeout((() => {
              (0, xt.i)() || pt()
            }), 0)
          })),
          Ct = Yt.b.onShownPackChange(Xt.j),
          Vt = Dt.g.subscribe("appManagerUpdated|isAppSkipped", (tt => {
            tt ? pt() : yt()
          }));
        return yt(), () => {
          kt = !0, clearTimeout(Bt), st(), Ct(), Dt.g.unsubscribe(Vt), Ft()
        }
      }), []), (0, ht.jsxs)(ht.Fragment, {
        children: [null !== gt && (0, St.createPortal)((0, ht.jsx)(jt, {
          slots: Bt,
          look: gt,
          centreLabel: (0, it.h)(Bt, gt.highlightSlotIdx, tt)
        }), document.body), null !== Pt && (0, ht.jsx)(ft.g, {
          ...Pt
        })]
      })
    }

    function jt(tt) {
      let {
        slots: rt,
        look: Bt,
        centreLabel: St
      } = tt;
      const Nt = (0, kt.useRef)(null);
      return (0, kt.useLayoutEffect)((() => {
        var tt;
        null === (tt = Nt.current) || void 0 === tt || tt.toggleAttribute("inert", !0)
      }), []), (0, ht.jsx)("div", {
        ref: Nt,
        className: gt()((0, it.k)({
          closed: !0,
          closedDrawing: Bt.Ex,
          closedHighlight: null !== Bt.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, ht.jsx)(it.d, {
          slots: rt,
          highlightedSlotIdx: Bt.highlightSlotIdx,
          centreLabel: St
        })
      })
    }
  },
  42765: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Jt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(799),
      Lt = Bt(9799),
      Yt = Bt(2625),
      Dt = Bt(2632),
      dt = Bt(1452),
      xt = Bt(4574),
      nt = Bt(42771),
      Ut = Bt(2796),
      Mt = Bt(112),
      it = Bt(19),
      Wt = Bt(42373),
      ft = Bt(455),
      Kt = Bt(778),
      Zt = Bt(471),
      Xt = Bt(1525),
      Qt = Bt(2792);

    function wt(tt, rt) {
      var Bt;
      let {
        name: kt,
        ranks: St,
        cosmetics: Nt
      } = tt;
      const gt = (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.tags) && void 0 !== Bt ? Bt : []).flatMap((tt => 0 === tt.length ? tt : [...tt, String.fromCharCode(8198)])),
        Lt = (null === Nt || void 0 === Nt ? void 0 : Nt.nameColour) === ft.c || null === Nt || void 0 === Nt ? void 0 : Nt.nameColour;
      return [...gt, ...(0, Kt.p)(St, kt, Lt)]
    }
    var ht = Bt(42376),
      Ot = Bt(5731),
      jt = Bt(5080),
      Pt = Bt(5077),
      ct = Bt(5097),
      bt = Bt(4343),
      mt = Bt(6695),
      yt = Bt(2532),
      Ft = Bt(1338);
    const pt = (0, kt.memo)((function(tt) {
      let {
        playerId: rt,
        player: Bt,
        row: St,
        columnKeys: gt,
        inTeamTable: Lt,
        isOtherPlayer: Yt,
        isFriend: Dt,
        hiddenNames: dt
      } = tt;
      const xt = (0, kt.useRef)(null),
        {
          name: nt,
          cosmetics: ft
        } = Bt,
        Kt = (0, Ot.k)(Yt, nt, dt),
        Zt = Lt ? null : null === St || void 0 === St ? void 0 : St.colour,
        Xt = (0, kt.useMemo)((() => (0, Ut.e)(Zt, (tt => CSS.supports("color", tt)))), [Zt]);
      ! function(tt, rt, Bt) {
        (0, kt.useLayoutEffect)((() => {
          const Bt = tt.current;
          if (!rt || !Bt) return;
          const kt = [...Bt.querySelectorAll(".LobbyLeaderboardValueBg")],
            St = kt.map((tt => tt.parentElement)),
            Nt = () => {
              const tt = Bt.offsetWidth,
                rt = St.map((tt => tt.offsetLeft + tt.clientLeft));
              kt.forEach(((Bt, kt) => {
                Bt.style.backgroundSize = `${tt}px 100%`, Bt.style.backgroundPosition = rt[0] - rt[kt] + "px 0"
              }))
            };
          Nt();
          const gt = new ResizeObserver(Nt);
          for (const tt of St) gt.observe(tt);
          return () => {
            gt.disconnect();
            for (const tt of kt) tt.style.backgroundSize = "", tt.style.backgroundPosition = ""
          }
        }), [tt, rt, Bt])
      }(xt, Xt.backgroundImage, gt);
      const Qt = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            it.g.Fx("OpenReportMenu", {
              playerEId: rt,
              playerName: nt,
              Lx: null,
              serverChatMsgId: null
            })
          }
        },
        pt = (0, ct.e)(xt, (() => {
          var tt;
          return {
            ...(0, Ot.g)(rt, nt),
            showLocation: !1,
            status: null,
            extraActions: [Qt],
            moderationActions: null === nt ? [] : (0, ht.b)(nt),
            friendRequestSource: "leaderboard",
            anchor: null !== (tt = xt.current.querySelector(".PlayerPfpAndName")) && void 0 !== tt ? tt : xt.current
          }
        }), [rt, nt], Kt);
      return (0, Ft.jsxs)("tr", {
        ref: xt,
        className: Nt()({
          LobbyLeaderboardOwnRow: !Yt
        }),
        "data-pad-focusable": Kt || void 0,
        "data-pad-key": `player:${rt}`,
        [Pt.e]: Kt || void 0,
        onClick: Kt ? pt.toggle : void 0,
        onContextMenu: Kt ? tt => {
          pt.openOnContextMenu(tt, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: Kt ? tt => {
          (0, jt.e)(tt, (() => (0, Ot.g)(rt, nt).playerSocialPreview))
        } : void 0,
        children: [gt.map((tt => {
          var rt, kt;
          return (0, Ft.jsxs)("td", {
            className: Nt()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === tt,
              LobbyLeaderboardValueHighlighted: !Yt && ("name" === tt || !!Zt)
            }),
            children: [(0, Ft.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === tt && (0, Ft.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [ft && (0, Ft.jsx)(bt.c, {
                  cosmetics: ft
                }), (0, Ft.jsx)(yt.c, {
                  text: wt(Bt, St),
                  friendBadgeFor: Dt ? nt : void 0
                })]
              }), "name" !== tt && (0, Ft.jsx)(yt.c, {
                text: null !== (rt = null === St || void 0 === St || null === (kt = St.values) || void 0 === kt ? void 0 : kt[tt]) && void 0 !== rt ? rt : ""
              })]
            }), (0, Ft.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: Xt
            })]
          }, tt)
        })), Yt && !Kt && (0, Ft.jsx)(Wt.b, {
          triggerElementRef: xt,
          options: [{
            icon: Qt.icon,
            text: Qt.text,
            onPointerDown: Qt.onClick
          }, ...null === nt || Mt.featureFlags.useSocialFeatures ? [] : (0, mt.c)(null, nt)]
        })]
      })
    }));
    var st = Bt(42775),
      Ct = Bt(8204),
      Vt = Bt(1357),
      Tt = Bt(1117);

    function ut(tt) {
      return function(tt, rt) {
        return Math.round(tt / Math.max(1.35 * rt, 11))
      }(tt, (0, xt.R)(document))
    }
    const Jt = (0, kt.memo)((function(tt) {
      let {
        fillsPage: rt = !1,
        teamColumns: Bt = null
      } = tt;
      const {
        t: St
      } = (0, dt.B)(), xt = (0, st.e)(), Ut = (0, Yt.h)("players"), Mt = (0, Yt.h)("lobbyLeaderboardRows"), it = (0, Yt.h)("hiddenPlayerNames"), Wt = (0, Tt.n)(ut), Kt = (0, Vt.y)() && null !== Bt, ht = (0, kt.useRef)(new Map), Ot = (0, kt.useRef)(1), [, jt] = (0, kt.useReducer)((tt => tt + 1), 0);
      (0, kt.useEffect)((() => (0, Dt.b)(jt)), []);
      const Pt = (0, kt.useMemo)((() => Bt ? ["name", ...Bt] : Object.keys(null !== xt && void 0 !== xt ? xt : {}).filter((tt => !0 !== xt[tt].hidden))), [xt, Bt]);
      if (!xt) return null;
      const ct = Object.keys(xt);
      ct.sort(((tt, rt) => xt[tt].sortPriority - xt[rt].sortPriority));
      const bt = [...Ut.ids];
      bt.sort(((tt, rt) => {
        var Bt, kt;
        const St = null === (Bt = Mt[tt]) || void 0 === Bt ? void 0 : Bt.values,
          Nt = null === (kt = Mt[rt]) || void 0 === kt ? void 0 : kt.values;
        if (!St || !Nt) return 0;
        for (const gt of ct) {
          const tt = St[gt],
            rt = Nt[gt];
          let Bt = 0;
          if ("string" == typeof tt && "string" == typeof rt ? Bt = tt.localeCompare(rt) : "number" == typeof tt && "number" == typeof rt ? Bt = tt - rt : "number" == typeof tt && "string" == typeof rt ? Bt = 1 : "string" == typeof tt && "number" == typeof rt && (Bt = -1), Bt) return Bt * ("ascending" === xt[gt].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const mt = tt => {
        var rt, Bt;
        return null === (rt = Mt[tt]) || void 0 === rt || null === (Bt = rt.values) || void 0 === Bt ? void 0 : Bt[gt.E.team]
      };
      let Jt, At = [bt];
      if (rt) {
        const tt = tt => {
            const rt = "object" === typeof tt ? [tt].flat() : [String(tt)];
            return function(tt, rt) {
              let Bt = .65 * Math.max(...tt.split("\n").map((tt => tt.length)));
              for (const St of rt)
                if ("object" === typeof St && "icon" in St) Bt += 1.8;
                else if ("object" === typeof St && "entityName" in St) {
                var kt;
                Bt += 1.35 * (null !== (kt = St.ranks) && void 0 !== kt ? kt : []).filter((tt => ft.i[tt].visible)).length
              } else(0, Zt.Xb)(St) && (Bt += (0, Qt.w)(St, 16).width / 16 + .7);
              return Bt
            }((0, nt.d)(St, rt, it), rt)
          },
          rt = Pt.reduce(((rt, Bt) => {
            var kt, St;
            const Nt = bt.map((rt => {
                var kt, St, Nt;
                return tt("name" === Bt ? wt(Ut.byId[rt], Mt[rt]) : null !== (kt = null === (St = Mt[rt]) || void 0 === St || null === (Nt = St.values) || void 0 === Nt ? void 0 : Nt[Bt]) && void 0 !== kt ? kt : "")
              })),
              gt = Math.max(null !== (kt = ht.current.get(Bt)) && void 0 !== kt ? kt : 0, tt(null !== (St = xt[Bt].displayName) && void 0 !== St ? St : ""), ...Nt);
            return ht.current.set(Bt, gt), rt + function(tt, rt) {
              return ("name" === tt ? Math.min(2 + Math.max(rt, .65 * Xt.h), 32) : Math.min(rt, 24)) + 1
            }(Bt, gt)
          }), 0);
        Bt ? At = function(tt, rt, Bt) {
          const kt = new Map;
          for (const Nt of tt) {
            var St;
            const tt = rt(Nt);
            kt.set(tt, [...null !== (St = kt.get(tt)) && void 0 !== St ? St : [], Nt])
          }
          return [...kt.values()].sort(((tt, rt) => Number(rt.includes(Bt)) - Number(tt.includes(Bt))))
        }(bt, mt, Ut.localId) : (At = function(tt, rt, Bt, kt) {
          const St = Math.min(kt, Math.round(tt.length / 5)),
            Nt = Math.max(St, Math.round(tt.length / 7)),
            gt = Math.max(1, Math.min(Nt, Math.floor(Bt / rt)));
          return Array.from({
            length: gt
          }, ((rt, Bt) => tt.slice(Math.ceil(Bt * tt.length / gt), Math.ceil((Bt + 1) * tt.length / gt))))
        }(bt, rt, Wt, Ot.current), Ot.current = At.length);
        const kt = At.map((tt => tt.length));
        Jt = {
          "--rows": Math.max(1, Kt ? bt.length : Math.max(...kt)),
          "--headings": Kt ? At.length : 1,
          "--tablesEms": (Kt ? 1 : At.length) * rt
        }
      }
      const qt = tt => {
          var rt;
          const Bt = tt.includes(Ut.localId),
            kt = tt.length,
            Nt = 1 === kt ? St("lobbyManage:playerCountOne") : St("lobbyManage:playerCount", {
              count: String(kt)
            });
          return (0, Ft.jsxs)(Ft.Fragment, {
            children: [(0, Ft.jsx)("b", {
              children: (0, Ft.jsx)(yt.c, {
                text: null !== (rt = mt(tt[0])) && void 0 !== rt ? rt : ""
              })
            }), Bt && St("lobbyManage:yourTeam"), Bt && !Kt && " \u2022 ", !(Bt && Kt) && Nt]
          })
        },
        zt = tt => Pt.map((rt => {
          var kt;
          const St = null !== Bt && "name" === rt;
          return {
            key: rt,
            header: (0, Ft.jsxs)("div", {
              className: Nt()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === rt
              }),
              children: [St && qt(tt), !St && (0, Ft.jsx)(yt.c, {
                text: null !== (kt = xt[rt].displayName) && void 0 !== kt ? kt : ""
              })]
            })
          }
        })),
        lt = Lt.b.lobbyLeaderboardInfo.name.displayName,
        ot = !Bt && 1 === Pt.length && xt[Pt[0]].displayName === lt;
      return (0, Ft.jsx)("div", {
        className: Nt()("LobbyLeaderboard", {
          FillsPage: rt,
          NoHeadings: ot,
          ByTeam: Bt,
          Stacked: Kt
        }),
        children: (0, Ft.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: Jt,
          children: At.map(((tt, rt) => {
            var kt;
            return (0, Ft.jsx)(Ct.c, {
              columns: zt(tt),
              style: Bt ? {
                "--team": null === (kt = Mt[tt[0]]) || void 0 === kt ? void 0 : kt.colour
              } : void 0,
              rows: tt,
              getRowKey: tt => tt,
              renderRow: tt => {
                const rt = Ut.byId[tt];
                return (0, Ft.jsx)(pt, {
                  playerId: tt,
                  player: rt,
                  row: Mt[tt],
                  columnKeys: Pt,
                  inTeamTable: null !== Bt,
                  isOtherPlayer: tt !== Ut.localId,
                  isFriend: (0, Dt.c)(rt.name, it),
                  hiddenNames: it
                })
              }
            }, rt)
          }))
        })
      })
    }))
  },
  42771: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      e: () => gt
    });
    var kt = Bt(155),
      St = Bt(1452);

    function Nt(tt, rt, Bt) {
      return rt.map((rt => {
        if ("string" === typeof rt) return rt;
        const kt = "str" in rt ? rt.str : rt;
        return "string" === typeof kt ? kt : "entityName" in kt ? kt.entityName : "translationKey" in kt ? tt(kt.translationKey, (0, St.n)(kt.params, Bt)) : ""
      })).join("")
    }

    function gt(tt, rt, Bt, Nt, gt) {
      return gt - Nt < 6e4 ? tt(`${Bt}JustNow`) : tt(Bt, {
        time: (0, kt.O)((0, St.m)(rt, Bt), Nt, gt)
      })
    }
  },
  42693: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Qt,
      i: () => Xt
    });
    var kt = Bt(3885),
      St = Bt(1895),
      Nt = Bt(69),
      gt = Bt(42701),
      Lt = Bt(3850),
      Yt = Bt(1582),
      Dt = Bt(2571),
      dt = Bt(2532),
      xt = Bt(1902),
      nt = Bt(1452),
      Ut = Bt(42705),
      Mt = Bt(1313),
      it = Bt.n(Mt),
      Wt = Bt(1745),
      ft = Bt(1815),
      Kt = Bt(1559),
      Zt = Bt(1338);
    const Xt = "SleepingOverlay";

    function Qt() {
      const {
        t: tt
      } = (0, nt.B)(), [rt, Bt] = (0, Nt.useState)(!1), [Mt, Qt] = (0, Nt.useState)(null), [ht, Ot] = (0, Nt.useState)(1), [jt, Pt] = (0, Nt.useState)(!1), [ct, bt] = (0, Nt.useState)(!1), mt = (0, Nt.useRef)(0), yt = (0, Nt.useRef)(!1), Ft = (0, Nt.useRef)(!1), pt = (0, Nt.useRef)(), st = (0, Nt.useRef)(null);

      function Ct() {
        const tt = null !== Mt && void 0 !== Mt ? Mt : "Rested Speed";
        Dt.gameBridge.send("wakeUp", ct ? tt : null), st.current = null, Bt(!1), Qt(null), Ot(1), Pt(!1), bt(!1)
      }

      function Vt() {
        return !jt && (Ct(), !0)
      }
      return (0, St.e)("PlayerPhysicsTypeUpdate", (tt => {
        tt !== st.current && (st.current = tt, tt === gt.n.SLEEPING ? (Ft.current || (mt.current = Dt.gameBridge.lookup("cameraZoom", null), Ft.current = !0), yt.current = !0, Dt.gameBridge.send("setCameraZoom", 3), Bt(!0), Ot(function() {
          for (const tt of Dt.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ut.c.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
            if (Ut.c.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
            if (Ut.c.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
          }
          return 1
        }())) : (Ft.current = !1, Bt(!1), Qt(null), Ot(1)))
      })), (0, Nt.useEffect)((() => () => {
        (0, Yt.z)(Xt)
      }), []), (0, Nt.useEffect)((() => {
        rt ? (0, Yt.A)(Xt) : ((0, Yt.z)(Xt), yt.current && (Dt.gameBridge.send("setCameraZoom", mt.current), yt.current = !1))
      }), [rt]), (0, Kt.z)("overlay", pt, Vt, rt), (0, Zt.jsx)(kt.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: rt,
        timeout: 300,
        nodeRef: pt,
        unmountOnExit: !0,
        children: (0, Zt.jsx)("div", {
          ref: pt,
          onClick: tt => {
            Vt() && tt.stopPropagation()
          },
          children: (0, Zt.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Zt.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Lt.k.map((rt => (0, Zt.jsxs)(wt, {
                restedEffect: rt,
                kx: Mt,
                setChosenRestedEffect: Qt,
                children: [(0, Zt.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: rt
                    }]
                  }), Lt.h[rt].shortName]
                }), (0, Zt.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: tt(Lt.h[rt].description, {
                    time: Lt.h[rt].effectLevelDurations[ht] / 6e4
                  })
                })]
              }, rt)))
            }), (0, Zt.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Zt.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Zt.jsxs)(xt.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: tt => {
                  ct ? Ct() : (Pt(!0), (0, Wt.kb)((() => {
                    Pt(!1), bt(!0)
                  }), !0)), tt.stopPropagation()
                },
                loading: jt,
                children: [!ct && (0, Zt.jsxs)(Zt.Fragment, {
                  children: [(0, Zt.jsx)(ft.b, {
                    name: "film"
                  }), " ", tt("classicGame:watchAdToGetRestedPerk")]
                }), ct && tt("classicGame:wakeUp")]
              }), (0, Zt.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Zt.jsx)("div", {
                  className: it()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === ht
                  }),
                  children: (0, Zt.jsx)(dt.c, {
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
    const wt = (0, Nt.memo)((function(tt) {
      let {
        children: rt,
        restedEffect: Bt,
        kx: kt,
        setChosenRestedEffect: St
      } = tt;
      return Bt === kt ? (0, Zt.jsx)(xt.l, {
        onClick: tt => {
          tt.stopPropagation()
        },
        children: rt
      }) : (0, Zt.jsx)(xt.j, {
        onClick: tt => {
          St(Bt), tt.stopPropagation()
        },
        children: rt
      })
    }))
  },
  42429: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      d: () => Mt,
      h: () => Zt,
      k: () => ft,
      o: () => Kt,
      r: () => Wt,
      u: () => Ut
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(42423),
      Lt = Bt(19),
      Yt = Bt(4383),
      Dt = Bt(1550),
      dt = Bt(6548),
      xt = Bt(42435),
      nt = Bt(1338);

    function Ut(tt, rt) {
      const Bt = (0, kt.useRef)(null);
      return (0, kt.useLayoutEffect)((() => (gt.k.set(tt, Bt.current, rt), () => {
        gt.k.set(tt, null)
      })), [tt, rt]), Bt
    }
    const Mt = {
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
      it = (0, kt.forwardRef)((function(tt, rt) {
        let {
          slot: Bt,
          canvasZone: St = !1,
          lit: gt = !1,
          label: Yt,
          className: Dt,
          children: xt,
          ...Ut
        } = tt;
        return (0, kt.useEffect)((() => (Lt.g.Fx(dt.c), dt.n)), []), (0, nt.jsx)("div", {
          ref: rt,
          className: Nt()("TouchKeyHit", `TouchSlot${Bt}`, Dt, {
            CanvasZone: St
          }),
          ...Ut,
          children: (0, nt.jsxs)("div", {
            className: Nt()("TouchKey", {
              Lit: gt,
              Labelled: void 0 !== Yt
            }),
            children: [xt, void 0 !== Yt && (0, nt.jsx)("span", {
              className: "TouchKeyLabel",
              children: Yt
            })]
          })
        })
      }));

    function Wt(tt, rt) {
      (0, kt.useEffect)((() => () => {
        rt.current && (rt.current = !1, (0, Yt.u)(tt, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function ft(tt) {
      const rt = rt => Bt => {
        (0, Dt.h)(Bt.currentTarget, rt), tt(rt, Bt.nativeEvent)
      };
      return {
        onPointerDown: rt(!0),
        onPointerUp: rt(!1),
        onPointerCancel: rt(!1)
      }
    }

    function Kt(tt, rt) {
      const Bt = (0, kt.useRef)(!1);
      Wt(tt, Bt);
      const St = (0, kt.useRef)(null),
        Nt = (rt, kt) => {
          rt && Bt.current && (0, Yt.u)(tt, !1, kt), Bt.current = rt, (0, Yt.u)(tt, rt, kt)
        },
        gt = () => {
          Bt.current && (St.current && (0, Dt.h)(St.current, !1), Nt(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kt.useEffect)((() => {
        rt || gt()
      }), [rt]);
      const Lt = (0, xt.e)(gt, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: St,
        handlers: {
          ...Lt,
          ...ft(Nt)
        }
      }
    }

    function Zt(tt, rt) {
      return tt.filter((tt => null !== tt)).slice(0, rt.length).map(((tt, Bt) => {
        const St = rt[Bt];
        return (0, nt.jsx)(kt.Fragment, {
          children: tt.render(St)
        }, `${tt.id}:${St}`)
      }))
    }
  },
  8204: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        columns: rt,
        rows: Bt,
        getRowKey: St,
        renderRow: Lt,
        className: Yt,
        style: Dt
      } = tt;
      return (0, gt.jsxs)("table", {
        className: Nt()("Table", Yt),
        style: Dt,
        children: [(0, gt.jsx)("thead", {
          children: (0, gt.jsx)("tr", {
            children: rt.map((tt => (0, gt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, gt.jsx)("tbody", {
          children: Bt.map(((tt, rt) => (0, gt.jsx)(kt.Fragment, {
            children: Lt(tt, rt)
          }, St(tt))))
        })]
      })
    }
  },
  42348: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => Lt,
      i: () => Dt
    });
    var kt = Bt(69);
    const St = new Set,
      Nt = new Set;

    function gt() {
      for (const tt of Nt) tt()
    }

    function Lt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return St.add(tt), gt(), () => {
          St.delete(tt) && gt()
        }
      }(rt) : void 0), [tt, rt]), (0, kt.useEffect)((() => {
        tt && gt()
      }), [tt, Bt])
    }

    function Yt() {
      const tt = [];
      for (const {
          element: Bt
        }
        of St) {
        var rt;
        if (null === Bt) return {
          anywhere: !0,
          boxes: []
        };
        const kt = null === (rt = Bt.current) || void 0 === rt ? void 0 : rt.getBoundingClientRect();
        kt && kt.width > 0 && tt.push(kt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function Dt(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }
  },
  42503: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(13083),
      St = Bt(2625),
      Nt = Bt(1895);

    function gt(tt) {
      (0, St.c)("shotDamageToShow", tt);
      const rt = (0, kt.h)(tt);
      (0, Nt.e)("yourAttackHit", rt), (0, Nt.e)("localGunHitmarker", tt), (0, Nt.e)("damagedByOtherPlayer", rt)
    }
  },
  42435: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(69);
    const St = new Set;

    function Nt(tt) {
      const rt = new Set(Array.from(tt.touches, (tt => tt.identifier)));
      for (const Bt of St) {
        for (const tt of Bt.ids) rt.has(tt) || Bt.ids.delete(tt);
        if (0 === Bt.ids.size) {
          St.delete(Bt);
          Bt.pressesOnPointerDown && "touchstart" === tt.type && Array.from(tt.changedTouches).some((tt => tt.target instanceof Node && Bt.element.contains(tt.target))) || Bt.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Lt of ["touchstart", "touchmove"]) window.addEventListener(Lt, Nt, {
        capture: !0,
        passive: !0
      });

    function gt(tt) {
      let {
        pressesOnPointerDown: rt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = (0, kt.useRef)(tt);
      Bt.current = tt;
      const Nt = (0, kt.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: rt,
        release: () => {
          Bt.current()
        }
      });
      (0, kt.useEffect)((() => {
        const tt = Nt.current;
        return () => {
          St.delete(tt), tt.ids.clear()
        }
      }), []);
      const gt = tt => {
        const rt = Nt.current;
        for (const Bt of Array.from(tt.changedTouches)) rt.ids.delete(Bt.identifier);
        0 === rt.ids.size && St.delete(rt)
      };
      return {
        onTouchStart: tt => {
          const rt = Nt.current;
          rt.element = tt.currentTarget;
          for (const Bt of Array.from(tt.changedTouches)) Bt.target instanceof Node && tt.currentTarget.contains(Bt.target) && rt.ids.add(Bt.identifier);
          rt.ids.size > 0 && St.add(rt)
        },
        onTouchEnd: gt,
        onTouchCancel: gt
      }
    }
  },
  42459: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Nt
    });
    var kt = Bt(69);

    function St(tt) {
      return Lt(tt, Yt)
    }

    function Nt(tt) {
      return Lt(tt, Dt)
    }

    function gt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Lt(tt, rt) {
      const [, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (0 === tt) return;
        const kt = window.setInterval((() => {
          const kt = rt(tt);
          Bt((rt => (null === rt || void 0 === rt ? void 0 : rt.endsAt) === tt && rt.value === kt ? rt : {
            endsAt: tt,
            value: kt
          }))
        }), 250);
        return () => {
          window.clearInterval(kt)
        }
      }), [tt, rt]), rt(tt)
    }

    function Yt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Dt(tt) {
      return Math.max(0, Math.ceil(Yt(tt)))
    }
  },
  42538: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(2241),
      Lt = Bt(1902),
      Yt = Bt(1912),
      Dt = Bt(1815),
      dt = Bt(1338);

    function xt(tt) {
      let {
        label: rt,
        icon: Bt,
        placeholder: St,
        onSubmit: xt
      } = tt;
      const nt = (0, kt.useRef)(null),
        [Ut, Mt] = (0, kt.useState)(""),
        [it, Wt] = (0, kt.useState)("Enter"),
        [ft, Kt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        if ("Success" !== it && "Error" !== it) return;
        const tt = setTimeout((() => {
          "Success" === it && nt.current && (nt.current.value = "", Mt("")), Wt("Enter")
        }), "Success" === it ? 1e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [it]);
      const Zt = () => {
        const tt = Ut.trim();
        "" !== tt && "Enter" === it && (Wt("Loading"), xt(tt).then((tt => {
          nt.current && ("error" in tt ? null === tt.error ? Wt("Enter") : (Kt(tt.error), Wt("Error")) : Wt("Success"))
        })))
      };
      return (0, dt.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: tt => {
          tt.target === nt.current && "Escape" !== tt.key && tt.stopPropagation()
        },
        children: [(0, dt.jsxs)("div", {
          className: Nt()("AddFriendBodyOverlay", `AddFriendBodyOverlay${it}`),
          children: ["Loading" === it && (0, dt.jsx)(Yt.c, {}), "Success" === it && (0, dt.jsx)(Dt.b, {
            name: "check"
          }), "Error" === it && ft]
        }), (0, dt.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, dt.jsx)(gt.e, {
            className: "PlayerSearchInput",
            domRef: nt,
            maxLength: 32,
            placeholderText: St,
            ariaLabel: St,
            stopPropagation: !1,
            onValueChange: tt => {
              Mt(tt)
            },
            onEnter: Zt
          }), (0, dt.jsxs)(Lt.g, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== it || "" === Ut.trim(),
            onClick: Zt,
            children: [(0, dt.jsx)(Dt.b, {
              name: Bt
            }), " ", rt]
          })]
        })]
      })
    }
  },
  42523: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(1338);
    const Dt = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      dt = ["unlisted", "public", "whitelist", "private"];

    function xt(tt) {
      let {
        visibility: rt,
        onPick: Bt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), xt = (0, kt.useRef)([]);
      return (0, Yt.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": St("worldSocial:whoCanJoin"),
        children: dt.map(((tt, kt) => {
          const gt = tt === rt;
          return (0, Yt.jsxs)("button", {
            ref: tt => {
              xt.current[kt] = tt
            },
            type: "button",
            className: Nt()("WorldSocialTile", {
              WorldSocialTileSelected: gt
            }),
            "aria-pressed": gt,
            tabIndex: gt ? 0 : -1,
            onKeyDown: tt => {
              ((tt, rt) => {
                const Bt = "ArrowRight" === tt.key || "ArrowDown" === tt.key ? 1 : "ArrowLeft" === tt.key || "ArrowUp" === tt.key ? -1 : 0;
                var kt;
                0 !== Bt && (tt.preventDefault(), null === (kt = xt.current[(rt + Bt + dt.length) % dt.length]) || void 0 === kt || kt.focus())
              })(tt, kt)
            },
            onClick: () => {
              Bt(tt)
            },
            children: [(0, Yt.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Yt.jsx)(Lt.b, {
                name: Dt[tt]
              })
            }), (0, Yt.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Yt.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: St(`worldSocial:${tt}`)
              }), (0, Yt.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: St(`worldSocial:${tt}Description`)
              })]
            })]
          }, tt)
        }))
      })
    }
  },
  42529: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt
    });
    var kt = Bt(1452),
      St = Bt(5572),
      Nt = Bt(6920),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        kn: rt,
        children: Bt,
        ...Lt
      } = tt;
      const {
        t: Yt
      } = (0, kt.B)();
      return (0, gt.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          rt.onChange(!rt.on)
        },
        children: (0, gt.jsx)(St.d, {
          ...Lt,
          opensProfileCard: !1,
          children: (0, gt.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: tt => {
              tt.stopPropagation()
            },
            children: [Bt, (0, gt.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, gt.jsx)(Nt.e, {
                checked: rt.on,
                disabled: !1,
                ariaLabel: Yt("worldSocial:letJoin", {
                  playerName: Lt.playerSocialPreview.name
                }),
                onChange: tt => {
                  rt.onChange(tt.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42517: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Kt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(2153),
      Yt = Bt(112),
      Dt = Bt(13),
      dt = Bt(1938),
      xt = Bt(5620),
      nt = Bt(6828),
      Ut = Bt(39230),
      Mt = Bt(1902),
      it = Bt(1815),
      Wt = Bt(1540),
      ft = Bt(1338);

    function Kt(tt) {
      let {
        worldCode: rt,
        message: Bt,
        discordInvite: St,
        pending: Kt
      } = tt;
      const {
        t: Zt
      } = (0, gt.B)(), {
        isTouchScreen: Xt
      } = (0, Dt.j)(["isTouchScreen"]), [Qt] = (0, kt.useState)(Xt), wt = Yt.featureFlags.canUseInviteLinks || (0, xt.e)(), ht = (0, Ut.k)(wt && null === Bt), [Ot, jt] = (0, xt.l)(), Pt = (0, kt.useRef)(null);
      if (null !== Bt) return (0, ft.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, ft.jsx)(it.b, {
          name: "lock"
        }), (0, ft.jsx)("span", {
          children: Bt
        })]
      });
      const ct = wt ? ht : rt,
        bt = Qt && wt && (0, xt.f)(),
        mt = tt => {
          null !== ct && (0, xt.h)(ct, {
            useShareSheet: tt,
            shareText: Zt("socialBar:worldLinkShareText"),
            onOutcome: tt => {
              if ((0, dt.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== tt || wt ? tt : "code"
                }), "copied" === tt) jt();
              else if ("failed" === tt) {
                var rt;
                null === (rt = Pt.current) || void 0 === rt || rt.focus(), Lt.m.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, ft.jsxs)("div", {
        className: Nt()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: bt
        }),
        children: [!wt && (0, ft.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Zt("worldSocial:worldCode")
        }), (0, ft.jsx)(Wt.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Pt,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ct && void 0 !== ct ? ct : "",
          "aria-label": Zt(wt ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialCopy",
          disabled: Kt || null === ct,
          onClick: () => {
            mt(!1)
          },
          children: [(0, ft.jsx)(it.b, {
            name: Ot ? "check" : "copy"
          }), " ", Zt(Ot ? "general:copied" : "general:copy")]
        }), St && (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialCopy",
          disabled: Kt,
          onClick: nt.openDiscordInvite,
          children: [(0, ft.jsx)(it.b, {
            name: "user-plus"
          }), " ", Zt("general:invite")]
        }), bt && (0, ft.jsxs)(Mt.g, {
          className: "WorldSocialShare",
          disabled: Kt || null === ct,
          onClick: () => {
            mt(!0)
          },
          children: [(0, ft.jsx)(it.b, {
            name: "up-from-bracket"
          }), " ", Zt("worldSocial:share")]
        })]
      })
    }
  },
  42527: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      e: () => nt,
      g: () => xt
    });
    var kt = Bt(455),
      St = Bt(1452),
      Nt = Bt(2139),
      gt = Bt(5572),
      Lt = Bt(5068),
      Yt = Bt(1902),
      Dt = Bt(42529),
      dt = Bt(1338);

    function xt(tt, rt) {
      var Bt;
      return {
        isError: !1,
        name: tt,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== rt && void 0 !== rt ? rt : {},
        nameColour: null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.nameColour) && void 0 !== Bt ? Bt : kt.c,
        location: {
          status: "offline"
        }
      }
    }

    function nt(tt) {
      let {
        player: rt,
        isFriend: Bt = !1,
        status: kt,
        showLocation: Yt = void 0 === kt,
        kn: xt,
        onSendFriendRequest: nt,
        actions: Ut,
        zIndex: Mt
      } = tt;
      const {
        t: it
      } = (0, St.B)();
      let Wt = kt;
      null !== xt && void 0 !== xt && xt.on && (Wt = (0, dt.jsxs)(dt.Fragment, {
        children: [null !== kt && void 0 !== kt ? kt : (0, dt.jsx)(Lt.e, {
          socialPreview: rt
        }), (0, dt.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", it("worldSocial:canJoin")]
        })]
      }));
      const ft = {
        playerSocialPreview: rt,
        isFriend: Bt,
        hideFriendBadge: !0,
        onFriendRemoved: Bt ? tt => {
          Nt.d.removeFriendFromState(tt)
        } : void 0,
        status: Wt,
        showLocation: Yt,
        onSendFriendRequest: nt,
        zIndex: Mt
      };
      return xt ? (0, dt.jsx)(Dt.e, {
        ...ft,
        kn: xt,
        children: Ut
      }) : (0, dt.jsx)(gt.d, {
        ...ft,
        opensProfileCard: !1,
        children: Ut || void 0
      })
    }

    function Ut(tt) {
      let {
        row: rt,
        kn: Bt,
        canInvite: kt,
        pending: Nt,
        invited: gt,
        onInvite: Lt,
        zIndex: Dt
      } = tt;
      const {
        t: xt
      } = (0, St.B)(), Ut = "online" === rt.place ? Yt.g : Yt.j;
      return (0, dt.jsx)(nt, {
        player: rt.friend,
        isFriend: !0,
        status: "here" === rt.place ? xt("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kn: Bt,
        zIndex: Dt,
        actions: kt && (0, dt.jsx)(Ut, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Nt || gt,
          onClick: Lt,
          ariaLabel: `${xt("worldSocial:invite")} ${rt.friend.name}`,
          children: xt(gt ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42511: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      i: () => Yt,
      l: () => Ut
    });
    var kt = Bt(69),
      St = Bt(3063),
      Nt = Bt(2600),
      gt = Bt(1375),
      Lt = Bt(2153);

    function Yt(tt) {
      const rt = {
        lobbyName: tt,
        answer: null,
        response: St.d.getSocialSettings(tt)
      };
      return rt.response.then((tt => {
        rt.answer = tt
      })), rt
    }
    const Dt = new Map;

    function dt(tt) {
      Dt.set(tt.lobbyName, tt)
    }
    const xt = new Map;

    function nt() {
      var tt, rt;
      return null !== (tt = null === (rt = gt.userContextManager.peekCurrentUserContextOwner()) || void 0 === rt ? void 0 : rt.whamm) && void 0 !== tt ? tt : null
    }

    function Ut(tt) {
      const [rt] = (0, kt.useState)((() => function(tt) {
        var rt;
        const Bt = null !== (rt = Dt.get(tt)) && void 0 !== rt ? rt : null;
        return null !== Bt && void 0 !== Bt && Bt.answer && "error" in Bt.answer ? null : Bt
      }(tt))), [Bt] = (0, kt.useState)((() => function(tt, rt) {
        if (null !== rt && void 0 !== rt && rt.answer && "settings" in rt.answer) return {
          settings: rt.answer.settings,
          cached: !1
        };
        const Bt = function(tt) {
          var rt;
          if (!tt) return null;
          const Bt = "owner" === tt.you.role || "coOwner" === tt.you.role;
          return {
            visibility: tt.visibility,
            canManage: Bt,
            whitelist: Bt ? [...null !== (rt = tt.whitelist) && void 0 !== rt ? rt : []] : []
          }
        }(Nt.c.get("lobbyManage"));
        if (Bt) return {
          settings: Bt,
          cached: !1
        };
        const kt = xt.get(tt),
          St = nt(),
          gt = kt && null !== St && kt.account === St && !kt.settings.canManage ? kt.settings : null;
        return {
          settings: gt,
          cached: null !== gt
        }
      }(tt, rt))), [gt, Yt] = (0, kt.useState)(Bt.settings), [dt, Ut] = (0, kt.useState)(null === Bt.settings || Bt.cached), [Mt, it] = (0, kt.useState)(!0), Wt = (0, kt.useRef)(gt);
      Wt.current = gt;
      const ft = (0, kt.useRef)(Bt.cached),
        Kt = (0, kt.useRef)(0),
        Zt = (0, kt.useRef)(0),
        Xt = (0, kt.useRef)(!1),
        Qt = (0, kt.useRef)(!0),
        wt = (0, kt.useCallback)(((rt, Bt) => {
          ft.current = !1, null !== Bt && Bt === nt() && xt.set(tt, {
            account: Bt,
            settings: rt
          })
        }), [tt]),
        ht = (0, kt.useCallback)((async rt => {
          const Bt = ++Kt.current,
            kt = nt(),
            Nt = await (null !== rt && void 0 !== rt ? rt : St.d.getSocialSettings(tt));
          Qt.current && Bt === Kt.current && (it(!1), Ut(!1), "error" in Nt ? ft.current && (ft.current = !1, xt.delete(tt), Wt.current = null, Yt(null)) : (wt(Nt.settings, kt), Yt(Nt.settings)))
        }), [tt, wt]),
        Ot = (0, kt.useCallback)((() => {
          it(!0), ht()
        }), [ht]),
        jt = (0, kt.useCallback)((() => {
          Zt.current > 0 ? Xt.current = !0 : ht()
        }), [ht]);
      (0, kt.useEffect)((() => (Qt.current = !0, Dt.delete(tt), it(!0), ht(null === rt || void 0 === rt ? void 0 : rt.response), () => {
        Qt.current = !1
      })), [ht, tt, rt]);
      const Pt = tt => {
        Kt.current++, ft.current = !1, it(!1), Ut(!1), Wt.current = tt, Yt(tt)
      };
      return {
        settings: gt,
        unconfirmed: dt,
        loading: Mt,
        retry: Ot,
        refresh: jt,
        change: async function(rt, Bt) {
          let {
            quiet: kt = !1,
            onAnswer: Nt
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gt = Wt.current;
          if (null === gt) return !1;
          const Yt = nt();
          Pt(Bt(gt)), Zt.current > 0 && (Xt.current = !0), Zt.current++;
          const Dt = await St.d.setSocialSettings(tt, rt);
          Zt.current--;
          const dt = !("error" in Dt);
          if (!Qt.current) return dt;
          if (null === Nt || void 0 === Nt || Nt(Dt), kt);
          else if ("error" in Dt) Lt.m.showMessage({
            translationKey: Dt.error
          });
          else
            for (const tt of Dt.notFound) Lt.m.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: tt
              }
            });
          if (Zt.current > 0) return dt;
          const xt = Xt.current;
          return Xt.current = !1, !xt && "settings" in Dt ? (wt(Dt.settings, Yt), Pt(Dt.settings)) : (xt || Pt(gt), ht()), dt
        }
      }
    }
  },
  42514: (tt, rt, Bt) => {
    function kt(tt, rt) {
      const Bt = rt.toLowerCase();
      for (const kt of tt)
        if (kt.toLowerCase() === Bt) return !0;
      return !1
    }

    function St(tt, rt, Bt) {
      const St = [],
        Nt = [],
        gt = [];
      for (const Lt of tt) !Lt.isError && Lt.name && ("inGame" === Lt.location.status && Lt.location.inLobbyName === rt || kt(Bt, Lt.name) ? Nt.push({
        friend: Lt,
        place: "here"
      }) : "offline" === Lt.location.status ? gt.push({
        friend: Lt,
        place: "offline"
      }) : St.push({
        friend: Lt,
        place: "online"
      }));
      return [...St, ...Nt, ...gt]
    }

    function Nt(tt, rt, Bt) {
      const St = [],
        Nt = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
      for (const gt of [...Nt, ...rt]) kt(St, gt) || kt(Bt, gt) || St.push(gt);
      return St
    }

    function gt(tt, rt) {
      return null === tt || void 0 === tt || !tt.canManage || kt(tt.whitelist, rt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
    }

    function Lt(tt) {
      if (null === tt) return !0;
      const {
        visibility: rt
      } = tt;
      return "public" === rt || "unlisted" === rt || "whitelist" === rt && tt.canManage
    }

    function Yt(tt, rt, Bt) {
      if (Bt) {
        const Bt = rt.filter((rt => !kt(tt.whitelist, rt)));
        return {
          ...tt,
          whitelist: [...tt.whitelist, ...Bt]
        }
      }
      return {
        ...tt,
        whitelist: tt.whitelist.filter((tt => !kt(rt, tt)))
      }
    }

    function Dt(tt, rt) {
      const Bt = [];
      for (let kt = 0; kt < tt.length; kt += rt) Bt.push(tt.slice(kt, kt + rt));
      return Bt
    }
    Bt.d(rt, {
      b: () => Lt,
      f: () => Nt,
      j: () => St,
      m: () => kt,
      n: () => Dt,
      q: () => gt,
      t: () => Yt
    })
  },
  42442: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => Yt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(1895);
    const gt = "crouchKeyHint";

    function Lt(tt) {
      St.g.Fx(gt, tt)
    }

    function Yt() {
      const [tt, rt] = (0, kt.useState)(!1), Bt = (0, kt.useRef)(null);
      return (0, Nt.e)("crouchKeyHint", (tt => {
        null !== Bt.current && clearTimeout(Bt.current), rt(tt > 0), Bt.current = tt > 0 ? setTimeout((() => {
          rt(!1)
        }), tt) : null
      })), (0, kt.useEffect)((() => () => {
        null !== Bt.current && clearTimeout(Bt.current)
      }), []), tt
    }
  },
  42758: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      d: () => gt,
      g: () => nt,
      h: () => dt,
      i: () => Dt,
      k: () => Yt
    });
    var kt = Bt(69),
      St = Bt(956);
    const Nt = {
      frame: tt => {
        const rt = requestAnimationFrame((() => {
          tt()
        }));
        return () => {
          cancelAnimationFrame(rt)
        }
      },
      afterFrame: tt => {
        const rt = setTimeout(tt, 0);
        return () => {
          clearTimeout(rt)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class gt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St.c,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = tt, this.page = rt, this.onHiddenMount = Bt, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (tt(), () => {}) : (rt ? this.waiting.unshift(tt) : this.waiting.push(tt), this.schedule(), () => {
          const rt = this.waiting.indexOf(tt);
          rt >= 0 && (this.waiting.splice(rt, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(tt) {
        this.finishing = !0, this.allMounted.length = 0;
        const rt = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? tt() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(rt))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? rt() : this.page.afterFrame(rt)
      }
      whenAllMounted(tt) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (tt(), () => {}) : (this.allMounted.push(tt), () => {
          const rt = this.allMounted.indexOf(tt);
          rt >= 0 && this.allMounted.splice(rt, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const rt = performance.now();
        for (; this.waiting.length > 0 && tt() && (this.mountNext(), !(performance.now() - rt >= 30)););
      }
      mountWhile(tt) {
        for (; this.waiting.length > 0 && tt();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((tt => {
          this.cancelIdle = null, this.mountForTask((() => tt.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const tt = this.waiting.shift(),
          rt = !this.shown,
          Bt = performance.now();
        try {
          tt()
        } finally {
          rt && this.onHiddenMount(performance.now() - Bt), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const tt of this.allMounted.splice(0)) tt()
        }
      }
      stop() {
        var tt, rt, Bt;
        null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null, null === (rt = this.cancelFrame) || void 0 === rt || rt.call(this), this.cancelFrame = null, null === (Bt = this.cancelAfterFrame) || void 0 === Bt || Bt.call(this), this.cancelAfterFrame = null
      }
    }
    let Lt = null;

    function Yt(tt) {
      return Lt = tt, () => {
        Lt === tt && (Lt = null)
      }
    }

    function Dt() {
      var tt;
      null === (tt = Lt) || void 0 === tt || tt.hurry()
    }

    function dt(tt) {
      null !== Lt ? Lt.finish(tt) : tt()
    }
    const xt = (0, kt.createContext)(null);

    function nt(tt) {
      let {
        children: rt,
        first: Bt = !1
      } = tt;
      const St = (0, kt.useContext)(xt),
        [Nt, gt] = (0, kt.useState)(null === St);
      return (0, kt.useEffect)((() => {
        if (!Nt && null !== St) return St.request((() => {
          gt(!0)
        }), Bt)
      }), [Bt, Nt, St]), Nt ? (0, kt.createElement)(kt.Fragment, null, rt) : null
    }
  },
  42775: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(4414);

    function Nt() {
      const tt = (0, St.n)("lobbyLeaderboardInfo");
      return (0, kt.useMemo)((() => function(tt) {
        if (null === tt) return null;
        const rt = Object.entries(tt),
          Bt = rt.filter((tt => {
            let [, rt] = tt;
            return void 0 !== rt
          }));
        if (Bt.length === rt.length) return tt;
        const kt = Object.fromEntries(Bt),
          St = Object.keys(tt).filter((tt => !Object.hasOwn(kt, tt)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${St.join(", ")}`), kt
      }(tt)), [tt])
    }
  },
  42455: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(131),
      St = Bt(13),
      Nt = Bt(2625),
      gt = Bt(1745),
      Lt = Bt(1977);

    function Yt() {
      const tt = (0, Lt.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: rt,
          review: Bt
        } = (0, Nt.h)("connectedGame");
      return () => {
        Bt ? (0, Lt.navigateToHomePage)() : (0, gt.nb)((() => {
          (0, St.i)("inGameReplay"), tt((0, kt.c)(rt))
        }), "video_start")
      }
    }
  },
  42495: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    const kt = [{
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

    function St(tt, rt, Bt) {
      const St = Math.abs(tt - rt),
        Nt = Date.now() - Bt;
      for (const gt of kt)
        if (tt < gt.maxDist) return St >= gt.hardUpdateDist || Nt > gt.timeBetweenSoftChecks && St >= gt.softUpdateDist;
      return !1
    }
  },
  42741: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      g: () => nt
    });
    var kt = Bt(467),
      St = Bt(31),
      Nt = Bt(10429);
    const gt = "replayFileKeptForReload",
      Lt = "replayFileKeptForReloadAt",
      Yt = "replayFileKeptForReloadTab",
      Dt = 3e5,
      dt = 5e3;
    async function xt(tt, rt) {
      const Bt = Date.now(),
        Nt = {
          at: Bt,
          bytes: tt,
          source: rt
        },
        Dt = await Promise.race([(async () => await St.e.setItem(Lt, Bt) && St.e.setItem(gt, Nt))(), (0, kt.I)(dt).then((() => !1))]);
      Dt || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xt = {
        at: Bt,
        Vx: Dt
      };
      St.m.setItem(Yt, xt)
    }
    async function nt() {
      var tt;
      const rt = St.m.getItem(Yt);
      null !== rt && St.m.removeItem(Yt);
      const Bt = Date.now(),
        kt = await St.e.getItem(Lt),
        dt = null !== rt && Bt - rt.at <= Dt,
        xt = null !== rt && kt === rt.at;
      let nt = null;
      if (null !== kt && (xt || ("number" !== typeof kt || Bt - kt > Dt)) && (nt = dt && xt && rt.Vx ? await St.e.getItem(gt) : null, await Promise.all([St.e.removeItem(Lt), St.e.removeItem(gt)])), !dt) return null;
      if ((null === (tt = nt) || void 0 === tt ? void 0 : tt.at) !== rt.at) throw new Error(Nt.c.replayNotKept.text);
      return {
        bytes: nt.bytes,
        source: nt.source
      }
    }
  },
  42737: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => Nt,
      f: () => St
    });
    const kt = [9];

    function St(tt) {
      return kt.includes(tt)
    }

    function Nt(tt) {
      return null !== tt && tt >= 3 && tt < kt[0]
    }
  },
  42726: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      d: () => Nt,
      e: () => St
    });
    const kt = [.25, .5, 1, 2, 4, 8, 16];

    function St(tt, rt) {
      const Bt = kt;
      let St = Bt.indexOf(tt);
      return -1 === St && (St = Bt.findIndex((rt => rt >= tt)), -1 === St && (St = Bt.length - 1)), "up" === rt ? Bt[Math.min(St + 1, Bt.length - 1)] : Bt[Math.max(St - 1, 0)]
    }

    function Nt(tt) {
      return tt <= kt[0]
    }

    function gt(tt) {
      return tt >= kt[kt.length - 1]
    }
  },
  42356: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Nt,
      i: () => nt,
      l: () => Lt,
      p: () => Yt,
      r: () => Ut,
      v: () => Dt
    });
    var kt = Bt(19),
      St = Bt(1759);
    const Nt = "clientGameKillfeedChanged";
    let gt = null;

    function Lt() {
      return (0, St.e)() ? null : gt
    }

    function Yt() {
      kt.g.Fx(Nt)
    }

    function Dt(tt) {
      return gt = tt, Yt(), () => {
        gt === tt && (gt = null, Yt())
      }
    }
    const dt = "clientGameHeldItemLabelChanged";
    let xt = null;

    function nt() {
      return (0, St.e)() ? null : xt
    }

    function Ut(tt) {
      return xt = tt, kt.g.Fx(dt), () => {
        xt === tt && (xt = null, kt.g.Fx(dt))
      }
    }
  },
  42299: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => gt,
      i: () => Yt,
      l: () => Dt
    });
    let kt = 0;
    const St = new Set;

    function Nt() {
      for (const tt of [...St]) tt()
    }

    function gt(tt) {
      let rt = !0;
      kt++, 1 === kt && Nt();
      const Bt = () => {
        rt && (rt = !1, null === tt || void 0 === tt || tt.removeEventListener("abort", Bt), kt--, 0 === kt && Nt())
      };
      return null !== tt && void 0 !== tt && tt.aborted ? Bt() : null === tt || void 0 === tt || tt.addEventListener("abort", Bt, {
        once: !0
      }), Bt
    }

    function Lt(tt, rt) {
      const Bt = gt(rt);
      return tt.then(Bt, Bt), tt
    }

    function Yt() {
      return kt > 0
    }

    function Dt(tt) {
      return St.add(tt), () => {
        St.delete(tt)
      }
    }
  },
  39058: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      soundManager: () => ft,
      soundVolumes: () => it
    });
    var kt = Bt(13672),
      St = Bt(8159),
      Nt = Bt(13665),
      gt = Bt(39064),
      Lt = Bt(39109),
      Yt = Bt(19),
      Dt = Bt(13),
      dt = Bt(39069),
      xt = Bt(39073),
      nt = Bt(39075),
      Ut = Bt(39091),
      Mt = Bt(39103);
    const it = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Wt {
      constructor(tt, rt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Lt.e, this._volumeMultiplier.setMultiplierType("globalVolume", rt), this._howl = (0, gt.countDecodesAs)(new St.Howl({
          src: [...(0, kt.v)(tt).src],
          pool: 15
        }), "sound")
      }
      play() {
        const tt = this._howl.play(Nt.e);
        (0, Nt.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), tt);
        const rt = {
          stop: () => {
            var Bt;
            return null === (Bt = this.liveHowl()) || void 0 === Bt || Bt.stop(tt), rt
          },
          fade: (Bt, kt, St) => {
            var Nt;
            return null === (Nt = this.liveHowl()) || void 0 === Nt || Nt.fade(Bt, kt, St, tt), rt
          },
          rate: Bt => {
            var kt;
            return null === (kt = this.liveHowl()) || void 0 === kt || kt.rate(Bt, tt), rt
          },
          setRelativeVolume: Bt => {
            if (Bt > 1) throw new Error("Volume should be <= 1");
            const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
              St = this.liveHowl();
            return St && (0, Nt.f)(St, Math.min(1, kt * this._volumeMultiplier.getTotalMultipliedVal()), tt), rt
          }
        };
        return rt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Nt.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
    }
    const ft = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
          for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
        }))
      }
      play(tt, rt) {
        const Bt = this.loadSound(this.stereoSounds, tt).play();
        return Bt.setRelativeVolume(rt), Bt
      }
      preload(tt) {
        const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
        if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
      }
      preloadAtIdle(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
        const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const St of Bt) this.idlePreloads.add(St);
        const kt = this.idlePreloadGeneration;
        (0, xt.c)(Bt, {
          ...rt,
          PB: () => kt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (rt) {
              return Promise.reject(rt)
            }
          }
        })
      }
      loadSound(tt, rt) {
        const Bt = tt[rt];
        if (Bt) return Bt;
        const St = this.makeSound(tt, rt);
        for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
          var Nt;
          tt[gt] || this.makeSound(tt, gt)
        }
        return St
      }
      makeSound(tt, rt) {
        (0, Ut.c)(rt);
        const Bt = new Wt(rt, Dt.e.get("soundVolume"));
        return tt[rt] = Bt, Bt
      }
      freeSoundsAfterGame() {
        (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
      }
    }
  },
  41706: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => wt,
      e: () => ct,
      i: () => bt,
      k: () => mt
    });
    var kt = Bt(41712),
      St = Bt(10975),
      Nt = Bt(11071),
      gt = Bt(41719),
      Lt = Bt(41721),
      Yt = Bt(41730),
      Dt = Bt(11426),
      dt = Bt(11566),
      xt = Bt(41739),
      nt = Bt(11787),
      Ut = Bt(10843),
      Mt = Bt(12048),
      it = Bt(41741),
      Wt = Bt(41745),
      ft = Bt(12081),
      Kt = Bt(41749),
      Zt = Bt(41754),
      Xt = Bt(155);
    const Qt = {
        redTeam: Nt.h,
        blueTeam: Wt.i,
        greenTeam: Zt.e,
        yellowTeam: ft.h,
        cyanTeam: Yt.g,
        whiteTeam: Ut.faPlus,
        pinkTeam: dt.e,
        grayTeam: xt.f,
        blackTeam: it.g,
        orangeTeam: Kt.e,
        lilacTeam: gt.d,
        purpleTeam: nt.d,
        magentaTeam: Lt.g,
        brownTeam: kt.g,
        limeTeam: St.faBolt,
        lightGrayTeam: Dt.g,
        lightBlueTeam: Mt.h
      },
      wt = Object.fromEntries(Object.values(Qt).map((tt => [ht(tt), tt])));

    function ht(tt) {
      return `team-${tt.iconName}`
    }
    const Ot = new Map;
    for (const [yt, Ft] of Object.entries(Qt)) {
      const tt = ht(Ft),
        rt = Xt.w[yt];
      rt && Ot.set(rt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jt = !1;
    const Pt = new Set;

    function ct(tt) {
      if (tt !== jt) {
        jt = tt;
        for (const tt of Pt) tt()
      }
    }

    function bt(tt) {
      var rt;
      return "string" === typeof tt && jt && null !== (rt = Ot.get(tt.toLowerCase())) && void 0 !== rt ? rt : null
    }

    function mt(tt) {
      return Pt.add(tt), () => {
        Pt.delete(tt)
      }
    }
  },
  42566: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      e: () => Nt
    });
    var kt = Bt(41822);
    let St = null;

    function Nt(tt) {
      St = tt
    }

    function gt() {
      const tt = St;
      if (void 0 === (null === tt || void 0 === tt ? void 0 : tt.wq)) return null;
      if ((0, kt.k)(tt)) return !1;
      try {
        return tt.wq()
      } catch (rt) {
        return (0, kt.o)(tt, rt), !1
      }
    }
  },
  41648: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Pt,
      D: () => ct,
      E: () => wt,
      I: () => Ot,
      c: () => Ft,
      e: () => Zt,
      f: () => yt,
      j: () => jt,
      m: () => Qt,
      o: () => ht,
      s: () => Xt,
      w: () => pt
    });
    var kt = Bt(7323);
    const St = 30,
      Nt = 4,
      gt = 10,
      Lt = 5,
      Yt = 3;
    let Dt = 0,
      dt = [],
      xt = !1,
      nt = !1,
      Ut = null,
      Mt = !1,
      it = Number.NEGATIVE_INFINITY,
      Wt = [],
      ft = [],
      Kt = [];

    function Zt() {
      0 === Dt && (xt = !1, nt = !1, Ut = null, Mt = !1), Dt++;
      let tt = !1;
      return () => {
        tt || (tt = !0, Dt--)
      }
    }

    function Xt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St,
        Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Dt + dt.length === 0 && (xt = !1);
      const kt = {
        fps: rt,
        costAware: null !== (tt = Bt.costAware) && void 0 !== tt && tt
      };
      return kt.costAware && !dt.some(bt) && (ft = []), dt.push(kt), () => {
        const tt = dt.indexOf(kt);
        tt >= 0 && dt.splice(tt, 1)
      }
    }

    function Qt(tt) {
      tt && !nt && (nt = !0, Ut = performance.now())
    }

    function wt() {
      return Ut
    }

    function ht(tt) {
      Mt = tt
    }

    function Ot() {
      return Mt
    }

    function jt(tt) {
      xt = tt
    }

    function Pt() {
      return Dt > 0
    }

    function ct(tt) {
      if ((0, kt.d)(tt), Dt + dt.length > 0) {
        const rt = mt() ? ft.length < Yt ? 0 : Math.min(...ft) : 0;
        if (xt || tt - it < function(tt, rt) {
            return Math.max(1e3 / tt, gt * rt)
          }(Math.min(Dt > 0 ? St : 1 / 0, ...dt.map((tt => tt.fps))), rt) - Nt) return !1
      }
      return it = tt, !0
    }

    function bt(tt) {
      return tt.costAware
    }

    function mt() {
      return 0 === Dt && dt.length > 0 && dt.every(bt)
    }

    function yt() {
      const tt = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kt.push(tt), () => (Kt = Kt.filter((rt => rt !== tt)), tt)
    }

    function Ft(tt) {
      return Wt.push(tt), () => {
        Wt = Wt.filter((rt => rt !== tt))
      }
    }

    function pt(tt) {
      mt() && (ft.push(tt), ft.length > Lt && ft.shift());
      for (const kt of Kt) kt.draws++, kt.costMs += tt, kt.maxMs = Math.max(kt.maxMs, tt);
      if (0 === Wt.length) return;
      const rt = Wt;
      Wt = [];
      for (const kt of rt) try {
        kt()
      } catch (Bt) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bt)
      }
    }
  },
  42714: (tt, rt, Bt) => {
    function kt(tt) {
      return tt.includes("Leaf Bed")
    }

    function St(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !kt(tt)
    }

    function Nt(tt) {
      return tt.includes(" Strongbed")
    }

    function gt(tt) {
      return kt(tt) || St(tt) || Nt(tt)
    }
    Bt.d(rt, {
      c: () => gt,
      e: () => kt,
      i: () => Nt,
      m: () => St
    })
  },
  42705: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(42714),
      St = Bt(9997);
    let Nt = null;

    function gt() {
      if (null !== Nt) return Nt;
      const tt = [],
        rt = [],
        Bt = [],
        gt = [];
      for (const Nt of Object.keys(St.q))(0, kt.e)(Nt) ? tt.push(Nt) : (0, kt.m)(Nt) && rt.push(Nt), (0, kt.i)(Nt) && Bt.push(Nt), (Nt.includes(" Bed Head") || Nt.includes(" Strongbed Head")) && gt.push(Nt);
      return Nt = {
        leafBeds: tt,
        woolBeds: rt,
        strongBeds: Bt,
        beds: [...tt, ...rt, ...Bt],
        bedHeads: gt
      }, Nt
    }
    const Lt = {
      get leafBeds() {
        return gt().leafBeds
      },
      get woolBeds() {
        return gt().woolBeds
      },
      get strongBeds() {
        return gt().strongBeds
      },
      get beds() {
        return gt().beds
      },
      get bedHeads() {
        return gt().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14309: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22426: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24372: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24378: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24385: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24393: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24399: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);