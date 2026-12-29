export const id = 112;
export const ids = [90, 112, 282];
export const modules = {
  43102: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => mh,
      i: () => ph,
      k: () => Lh,
      o: () => lh,
      r: () => Yh,
      t: () => Qh
    });
    var xh = Bh(52),
      Vh = Bh(66),
      kh = Bh(3319),
      Oh = Bh(3389),
      vh = Bh(13572),
      Zh = Bh(2639),
      Rh = Bh(5554),
      nh = Bh(2275),
      oh = Bh(19),
      Wh = Bh(429),
      Th = Bh(1342),
      Hh = Bh(1910),
      th = Bh(13577),
      fh = (Bh(42807), Bh(1916)),
      Xh = Bh(1364);
    const Kh = Object.entries(kh.d),
      mh = 3e4;

    function wh(hh) {
      return (0, Rh.c)("profileEffect_candyCanes2026" === hh && (0, Oh.i)() ? `${hh} from pictures` : hh)
    }

    function lh(hh) {
      return {
        index: hh,
        look: wh(Kh[hh][0]),
        asTile: !1
      }
    }

    function Ch() {
      return null === Zh.gameBridge.untilState("players") ? Zh.gameBridge.latest("players") : null
    }

    function ih(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ch();
      if ("all" === hh || Zh.gameBridge.latest("connectedGame").replay) return Kh.map((hh => {
        let [bh] = hh;
        return bh
      }));
      if (null === bh) return [];
      const Bh = new Set;
      for (const kh of bh.ids) {
        var xh, Vh;
        Bh.add(null === (xh = bh.byId[kh]) || void 0 === xh || null === (Vh = xh.cosmetics) || void 0 === Vh ? void 0 : Vh.profileEffect)
      }
      return Kh.flatMap((hh => {
        let [bh] = hh;
        return Bh.has(bh) ? [bh] : []
      }))
    }

    function Yh(hh) {
      var bh;
      const Bh = Ch(),
        xh = ih(hh, Bh).filter((hh => !(0, Rh.o)(wh(hh)))),
        Vh = null === Bh ? void 0 : function(hh) {
          var bh, Bh, xh;
          return null === hh.localId ? void 0 : null !== (bh = null === (Bh = hh.byId[hh.localId]) || void 0 === Bh || null === (xh = Bh.cosmetics) || void 0 === xh ? void 0 : xh.profileEffect) && void 0 !== bh ? bh : void 0
        }(Bh),
        kh = null !== (bh = xh.find((hh => hh === Vh))) && void 0 !== bh ? bh : xh[0];
      return void 0 === kh ? void 0 : Kh.findIndex((hh => {
        let [bh] = hh;
        return bh === kh
      }))
    }

    function Qh() {
      for (const [hh, [bh]] of Kh.entries()) {
        const Bh = (0, Rh.c)(bh),
          xh = (0, Rh.o)(Bh) || (0, Rh.o)((0, Rh.j)(bh)),
          Vh = lh(hh);
        if (Vh.look === Bh ? !xh : !(0, Rh.o)(Vh.look)) return Vh;
        if (!xh) return {
          index: hh,
          look: Bh,
          asTile: !0
        }
      }
    }

    function Lh() {
      const [hh, bh] = (0, xh.useState)(null), Bh = (0, xh.useRef)((() => {})), Vh = (0, vh.l)("chat effect", (hh => {
        const xh = "all" === (0, nh.i)("chatWarm") ? "all" : "present",
          Vh = (0, vh.i)(Object.values(Oh.d), mh, {
            lowPriority: !0
          });
        let kh = "drew",
          Zh = null,
          Hh = !1,
          fh = !1,
          Xh = !1,
          wh = !1,
          Ch = !1;
        const Lh = () => {
            var hh;
            if (wh) return;
            wh = !0;
            const bh = Ch ? kh : 0 === ih(xh).length ? "found no effect worn" : "drew in the join's waits";
            (0, th.y)("chat effect", bh, performance.now() - (null !== (hh = Zh) && void 0 !== hh ? hh : performance.now()))
          },
          ph = () => {
            Xh = !1, Lh()
          },
          dh = () => {
            const hh = Yh(xh);
            if (void 0 !== hh) return {
              line: lh(hh),
              why: "worn"
            };
            const bh = function() {
              const hh = (0, Th.y)(oh.d.get("menuStack"));
              return hh === Wh.o.CUSTOMISATION || hh === Wh.o.COSMETIC_SHOP || hh === Wh.o.SEASON_PASS
            }() ? Qh() : void 0;
            return void 0 === bh ? void 0 : {
              line: bh,
              why: "menu"
            }
          },
          Ih = () => {
            void 0 !== dh() ? (Xh = !0, hh.whenIdle((Bh => {
              const xh = dh();
              if (void 0 === xh) return Bh(), void ph();
              const {
                line: Vh,
                why: kh
              } = xh;
              "menu" === kh && Lh();
              const Oh = Kh[Vh.index][0],
                vh = performance.now();
              bh(Vh);
              const Zh = (0, Rh.r)(Vh.look);
              hh.afterFrames((() => {
                bh(null), Zh(), Bh(), Ch = !0, wh && (0, th.b)(Oh, performance.now() - vh, kh), Ih()
              }))
            }))) : ph()
          };
        Bh.current = () => {
          !fh || Xh || hh.over() || hh.paused() || Ih()
        }, hh.whenShown((() => {
          Xh = !1, fh = !1, bh(null), Zh ??= performance.now(), Vh.then((bh => {
            hh.over() || hh.paused() || fh || (Hh || (Hh = !0, kh = "decoded" === bh ? "drew" : "drew, its pictures timed out", (0, th.c)(xh, ih("present"))), fh = !0, Bh.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, xh.useEffect)((() => Zh.gameBridge.subscribe("players", (() => {
        Bh.current()
      }))), []), (0, Hh.h)("appManagerUpdated|menuStack", (() => {
        Bh.current()
      })), Vh && null !== hh ? (0, Xh.jsx)(ph, {
        ...hh
      }) : null
    }

    function ph(hh) {
      let {
        index: bh,
        asTile: Bh
      } = hh;
      const xh = Kh[bh];
      if (void 0 === xh) return null;
      const [, kh] = xh;
      return (0, Vh.createPortal)((0, Xh.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Xh.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Xh.jsx)(kh, {
            className: Bh ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, Xh.jsx)("div", {
            className: "TextFromServer",
            children: (0, Xh.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, fh.e)())
    }
  },
  42840: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Kh,
      i: () => Th,
      l: () => wh,
      m: () => Wh,
      o: () => mh,
      p: () => Xh
    });
    var xh = Bh(39752),
      Vh = Bh(4905),
      kh = Bh(4907),
      Oh = Bh(13446),
      vh = Bh(1910),
      Zh = Bh(7166),
      Rh = Bh(52),
      nh = Bh(66),
      oh = Bh(1364);

    function Wh() {
      var hh;
      return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
        children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
      })
    }

    function Th(hh) {
      var bh;
      let {
        show: Bh
      } = hh;
      (0, vh.i)(Vh.g, (0, Vh.F)());
      const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
      return (0, Rh.useEffect)((() => {
        var hh;
        Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
      }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
        showing: Bh,
        globallyUniqueKey: "clientGameMenu",
        children: null === Zh || void 0 === Zh ? void 0 : Zh.content
      })
    }
    const Hh = new Map;

    function th(hh) {
      let bh = Hh.get(hh);
      return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
    }

    function fh(hh) {
      let {
        placement: bh = "bottom"
      } = hh;
      const Bh = (0, Rh.useRef)(null);
      return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
        ref: Bh,
        id: `clientGameHud-${bh}`,
        style: {
          display: "contents"
        }
      })
    }

    function Xh(hh) {
      return (0, Zh.g)(th(hh))
    }

    function Kh(hh) {
      let {
        children: bh,
        placement: Bh = "bottom"
      } = hh;
      const xh = Xh(Bh);
      return xh ? (0, nh.createPortal)(bh, xh) : null
    }
    const mh = new Zh.c;

    function wh() {
      const hh = (0, Zh.g)(mh);
      return (0, oh.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === hh ? void 0 : {
          "--top-hud-floor": `${hh}px`
        },
        children: (0, oh.jsx)(fh, {
          placement: "topCentre"
        })
      })
    }
  },
  42753: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => dh,
      c: () => Qh,
      e: () => Lh,
      i: () => ih,
      k: () => Yh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(5606),
      vh = Bh(429),
      Zh = Bh(4869),
      Rh = Bh(6946),
      nh = Bh(23),
      oh = Bh(2678),
      Wh = Bh(34),
      Th = Bh(2706),
      Hh = Bh(19),
      th = Bh(2607),
      fh = Bh(1851),
      Xh = Bh(13600),
      Kh = Bh(2625),
      mh = Bh(1467),
      wh = Bh(42760),
      lh = Bh(1364);
    const Ch = 7e3;

    function ih() {
      const {
        loadingOverlayVisible: hh,
        menuStack: bh
      } = (0, Hh.m)(["loadingOverlayVisible", "menuStack"]), Bh = (0, Rh.d)();
      return hh || bh.length > 0 || Bh
    }

    function Yh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh;
      const kh = (0, xh.useRef)({
        card: hh,
        ms: 0
      });
      (0, xh.useEffect)((() => {
        if (bh || null === hh) return;
        kh.current.card !== hh && (kh.current = {
          card: hh,
          ms: 0
        });
        const Bh = kh.current,
          xh = performance.now(),
          Oh = setTimeout((() => {
            Vh.current()
          }), Ch - Bh.ms);
        return () => {
          clearTimeout(Oh), Bh.ms += performance.now() - xh
        }
      }), [bh, hh])
    }
    const Qh = (0, xh.memo)((function() {
      const {
        isTouchScreen: hh
      } = (0, Hh.m)(["isTouchScreen"]), bh = (0, fh.w)();
      (0, Oh.b)();
      const Bh = (0, Zh.h)("showBasicMovementControls"),
        [Vh, Rh] = (0, xh.useState)("movement"),
        oh = "movement" === Vh,
        Th = bh && !1 !== Bh;
      (0, xh.useEffect)((() => {
        "padActions" !== Vh || Th || Rh("done")
      }), [Vh, Th]);
      const th = ih();
      Yh("done" === Vh ? null : Vh, th, (() => {
        Rh("movement" === Vh && (0, fh.i)() ? "padActions" : "done")
      }));
      const Xh = Wh.e.getItem(vh.rc) > 2,
        Kh = (!hh || bh) && oh && !1 !== Bh,
        mh = "padActions" === Vh && Th,
        Ch = (0, xh.useRef)(null);
      (0, wh.f)(!Xh && !th && Kh, Ch), (0, wh.f)(!Xh && !th && mh);
      const Qh = !Xh && Kh;
      return (0, xh.useEffect)((() => {
        Qh && !th && nh.i.OW("controlsTutorialShown", "movement")
      }), [Qh, th]), Xh ? (0, lh.jsx)(Ih, {
        showingMovementControls: !1
      }) : (0, lh.jsxs)(lh.Fragment, {
        children: [Kh ? (0, lh.jsxs)("div", {
          ref: Ch,
          className: kh()("ControlsTutorialDiv", {
            Covered: th
          }),
          children: [(0, lh.jsx)(Lh, {}), (0, lh.jsx)(dh, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, lh.jsx)(dh, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, mh && (0, lh.jsx)(ph, {
          covered: th
        }), (0, lh.jsx)(Ih, {
          showingMovementControls: "done" !== Vh
        })]
      })
    }));

    function Lh() {
      const hh = (0, fh.w)();
      return (0, lh.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lh.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), hh && (0, lh.jsx)(th.e, {
          noaAction: "forward"
        }), !hh && (0, lh.jsxs)(lh.Fragment, {
          children: [(0, lh.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, lh.jsx)(th.e, {
              noaAction: "forward"
            })
          }), (0, lh.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, lh.jsx)(th.e, {
              noaAction: "left"
            }), (0, lh.jsx)(th.e, {
              noaAction: "backward"
            }), (0, lh.jsx)(th.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ph(hh) {
      let {
        covered: bh
      } = hh;
      const {
        t: Bh
      } = (0, mh.D)(), xh = (0, Zh.h)("useInventory");
      return (0, lh.jsxs)("div", {
        className: kh()("ControlsTutorialDiv", {
          Covered: bh
        }),
        children: [(0, lh.jsx)(dh, {
          header: Bh("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== xh && (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function dh(hh) {
      let {
        header: bh,
        noaAction: Bh
      } = hh;
      return (0, lh.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lh.jsx)("div", {
          className: "KeyHeader",
          children: bh
        }), (0, lh.jsx)(th.e, {
          noaAction: Bh
        })]
      })
    }

    function Ih(hh) {
      let {
        showingMovementControls: bh
      } = hh;
      const {
        isTouchScreen: Bh
      } = (0, Hh.m)(["isTouchScreen"]), Vh = (0, fh.w)(), kh = (0, Kh.e)("OpenShop"), [Oh, vh] = (0, xh.useState)(!1), Rh = `SeenShopControls|${(0,Th.j)("connectedGame",(hh=>hh.gameNameWithVariation))}`, th = () => (!(0, fh.i)() || null !== (0, Xh.e)("OpenShop")) && !Wh.e.getItem(Rh) && oh.c.get("shopInfo") && !bh, mh = () => (vh(!0), Wh.e.setItem(Rh, !0), (0, fh.i)() || nh.i.OW("showShopTouchTutorial"), setTimeout((() => {
        vh(!1)
      }), 7e3));
      (0, xh.useEffect)((() => {
        let hh;
        const bh = nh.i.subscribe("showShopTutorial", (() => {
          th() && (hh = mh())
        }));
        return () => {
          clearTimeout(hh), nh.i.unsubscribe(bh)
        }
      }), [bh]);
      const wh = (0, xh.useRef)();
      return (0, Zh.g)("currencyAmounts", (hh => {
        if (th()) {
          let Bh = !1;
          const xh = oh.c.get("shopInfo");
          for (const Vh in xh) {
            for (const kh in xh[Vh].items) {
              var bh;
              const Oh = xh[Vh].items[kh];
              if (void 0 !== Oh.currency && hh[Oh.currency] && Oh.cost <= hh[Oh.currency].amount && (null === (bh = Oh.hidden) || void 0 === bh || !bh)) {
                Bh = !0;
                break
              }
            }
            if (Bh) break
          }
          Bh && (wh.current = mh())
        }
      })), (0, xh.useEffect)((() => () => {
        clearTimeout(wh.current)
      }), [bh]), !Oh || Vh && !kh ? null : (0, lh.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Bh && !Vh ? null : (0, lh.jsx)(dh, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42744: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => DK
    });
    Bh(42740);
    var xh = Bh(2533),
      Vh = Bh(1950),
      kh = Bh(52),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(42746),
      Rh = Bh(1910),
      nh = Bh(2601),
      oh = Bh(1364);

    function Wh() {
      const hh = 2e3,
        [bh, Bh] = (0, kh.useState)(null),
        [xh, Vh] = (0, kh.useState)(null),
        Oh = (0, kh.useRef)(null);
      (0, Rh.h)("showBottomMessage", (bh => {
        let {
          message: Bh,
          timeoutLength: xh = hh,
          type: kh,
          raised: vh
        } = bh;
        Vh({
          message: Bh,
          type: kh,
          raised: vh
        }), clearTimeout(Oh.current), Oh.current = setTimeout((() => {
          Vh(null)
        }), xh)
      })), (0, Rh.h)("hideBottomMessage", (hh => {
        Vh((bh => (null === bh || void 0 === bh ? void 0 : bh.message) === hh ? null : bh))
      })), (0, Rh.h)("showPermanentBottomMessage", (hh => {
        Bh(hh)
      })), (0, kh.useEffect)((() => ((0, Zh.b)((() => {
        Bh(null)
      })), () => {
        clearTimeout(Oh.current)
      })), []);
      const Wh = xh || bh;
      return Wh ? (0, oh.jsx)("div", {
        className: vh()("BottomScreenMessage", Wh.type, {
          Raised: Wh.raised
        }),
        children: (0, oh.jsx)(nh.c, {
          text: Wh.message
        })
      }) : null
    }
    var Th = Bh(23),
      Hh = Bh(2639),
      th = Bh(1974),
      fh = Bh(4875);

    function Xh() {
      let hh;
      const bh = () => {
          clearTimeout(hh), hh = setTimeout((() => {
            Hh.gameBridge.latest("connectedGame").replay || (Th.i.OW("kickedForAfk"), Hh.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, th.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Bh = () => {
          clearTimeout(hh)
        };
      return window.addEventListener("focus", Bh), window.addEventListener("blur", bh), () => {
        window.removeEventListener("blur", bh), window.removeEventListener("focus", Bh), clearTimeout(hh)
      }
    }
    var Kh = Bh(42753),
      mh = Bh(19),
      wh = Bh(4869),
      lh = Bh(34),
      Ch = Bh(1467);
    const ih = "SeenSurvivalTouchArm";

    function Yh() {
      return (0, oh.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, oh.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const Qh = (0, kh.memo)((function() {
      const {
        t: hh
      } = (0, Ch.D)(), bh = (0, Kh.i)(), [Bh, xh] = (0, kh.useState)((() => !lh.e.getItem(ih))), Vh = (0, kh.useRef)(0);
      if ((0, kh.useEffect)((() => {
          if (!Bh || bh) return;
          lh.e.setItem(ih, !0);
          const hh = performance.now(),
            kh = setTimeout((() => {
              xh(!1)
            }), 9e3 - Vh.current);
          return () => {
            clearTimeout(kh), Vh.current += performance.now() - hh
          }
        }), [Bh, bh]), !Bh) return null;
      const Oh = [
        ["Stick", hh("controls:touchCardMove")],
        ["Swipe", hh("controls:touchCardLook")],
        ["Hold", hh("controls:touchCardBreak")],
        ["Jump", hh("controls:touchCardJump")]
      ];
      return (0, oh.jsx)("div", {
        className: vh()("TouchControlsCard", {
          Covered: bh
        }),
        children: Oh.map((hh => {
          let [bh, Bh] = hh;
          return (0, oh.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, oh.jsxs)("div", {
              className: vh()("TouchCardPicture", bh),
              children: [(0, oh.jsx)("div", {
                className: "TouchCardMark"
              }), (0, oh.jsx)(Yh, {})]
            }), (0, oh.jsx)("div", {
              children: Bh
            })]
          }, bh)
        }))
      })
    }));
    var Lh = Bh(5606),
      ph = Bh(2374),
      dh = Bh(4689);

    function Ih() {
      var hh;
      const bh = null === (hh = document.querySelector(".JoystickZone")) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
      return bh && bh.width > 0 ? bh : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Jh = (0, kh.memo)((function() {
        const {
          t: hh
        } = (0, Ch.D)(), bh = (0, Kh.i)();
        (0, Lh.b)();
        const [Bh, xh] = (0, kh.useState)((() => lh.e.getItem(ih) ? null : "move")), Vh = (0, kh.useRef)({
          step: Bh,
          covered: bh
        });
        Vh.current = {
          step: Bh,
          covered: bh
        };
        const Oh = null !== Bh;
        (0, kh.useEffect)((() => {
          if (Oh) return (0, dh.e)()
        }), [Oh]), (0, kh.useEffect)((() => {
          if (!Oh) return;
          const hh = new Map,
            bh = new Map,
            Bh = Bh => {
              if (Vh.current.covered) return;
              const kh = Ih();
              for (const Rh of Array.from(Bh.changedTouches)) {
                const Bh = (Oh = kh, vh = Rh.clientX, Zh = Rh.clientY, vh >= Oh.left && vh <= Oh.right && Zh >= Oh.top && Zh <= Oh.bottom);
                bh.set(Rh.identifier, {
                  x: Rh.clientX,
                  onStick: Bh
                }), "break" !== Vh.current.step || Bh || hh.set(Rh.identifier, setTimeout((() => {
                  xh("done")
                }), 700))
              }
              var Oh, vh, Zh
            },
            kh = hh => {
              for (const Bh of Array.from(hh.changedTouches)) {
                const hh = bh.get(Bh.identifier);
                void 0 === hh || Vh.current.covered || ("move" === Vh.current.step && hh.onStick ? xh("look") : "look" === Vh.current.step && !hh.onStick && Math.abs(Bh.clientX - hh.x) > 30 && xh("break"))
              }
            },
            vh = Bh => {
              for (const xh of Array.from(Bh.changedTouches)) clearTimeout(hh.get(xh.identifier)), hh.delete(xh.identifier), bh.delete(xh.identifier)
            };
          return document.addEventListener("touchstart", Bh, {
            passive: !0
          }), document.addEventListener("touchmove", kh, {
            passive: !0
          }), document.addEventListener("touchend", vh, {
            passive: !0
          }), document.addEventListener("touchcancel", vh, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Bh), document.removeEventListener("touchmove", kh), document.removeEventListener("touchend", vh), document.removeEventListener("touchcancel", vh);
            for (const bh of hh.values()) clearTimeout(bh)
          }
        }), [Oh]), (0, kh.useEffect)((() => {
          Oh && !bh && lh.e.setItem(ih, !0)
        }), [Oh, bh]);
        const [, Zh] = (0, kh.useState)(0);
        if ((0, kh.useEffect)((() => {
            if ("move" !== Bh) return;
            const hh = setInterval((() => {
              Zh((hh => hh + 1))
            }), 500);
            return () => {
              clearInterval(hh)
            }
          }), [Bh]), (0, kh.useEffect)((() => {
            if ("done" !== Bh) return;
            const hh = setTimeout((() => {
              xh(null)
            }), 2500);
            return () => {
              clearTimeout(hh)
            }
          }), [Bh]), null === Bh) return null;
        const Rh = {
            move: hh("controls:touchCoachMove"),
            look: hh("controls:touchCoachLook"),
            break: hh("controls:touchCoachBreak"),
            done: hh("controls:touchCoachDone")
          } [Bh],
          nh = "move" === Bh ? function() {
            var hh;
            const bh = null === (hh = document.querySelector(".JoystickBase")) || void 0 === hh ? void 0 : hh.getBoundingClientRect(),
              Bh = bh && bh.width > 0 ? bh : Ih();
            return {
              left: Bh.right + 4 * (0, ph.getRemInPx)(),
              top: Bh.top + Bh.height / 2
            }
          }() : null;
        return (0, oh.jsxs)("div", {
          className: vh()("TouchControlsCoach", `Step-${Bh}`, {
            Covered: bh
          }),
          children: ["done" !== Bh && (0, oh.jsxs)("div", {
            className: "TouchCoachTarget",
            style: nh ? {
              left: nh.left,
              top: nh.top
            } : void 0,
            children: ["move" !== Bh && (0, oh.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, oh.jsx)(Yh, {})]
          }), (0, oh.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Bh && (0, oh.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Bh) + 1, "/3"
              ]
            }), Rh]
          })]
        })
      })),
      Sh = (0, kh.memo)((function() {
        const hh = (0, wh.h)("survivalOnboarding"),
          {
            isTouchScreen: bh
          } = (0, mh.m)(["isTouchScreen"]);
        return hh ? (0, oh.jsxs)(oh.Fragment, {
          children: [bh && "coach" === hh.touch && (0, oh.jsx)(Jh, {}), bh && "card" === hh.touch && (0, oh.jsx)(Qh, {})]
        }) : null
      }));
    var ah = Bh(2802);

    function Nh(hh) {
      let {
        goals: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        steps: xh,
        current: Vh
      } = bh, kh = xh.filter((hh => hh.done)).length, Oh = xh[Vh];
      return (0, oh.jsxs)("div", {
        className: vh()("StarterGoalsCard", {
          AllDone: void 0 === Oh
        }),
        children: [(0, oh.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, oh.jsx)("span", {
            children: Bh("classicGame:starterGoalsTitle")
          }), (0, oh.jsxs)("span", {
            children: [kh, "/", xh.length]
          })]
        }), Oh && (0, oh.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, oh.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, oh.jsx)(ah.e, {
              itemName: Oh.icon,
              amount: 0
            })
          }), (0, oh.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, oh.jsx)("div", {
              children: Bh(Oh.textKey)
            }), (0, oh.jsx)("div", {
              className: "StarterGoalsHint",
              children: Bh(Oh.hintKey)
            })]
          })]
        }, Oh.textKey)]
      })
    }
    var gh = Bh(1835);
    const Fh = (0, kh.memo)((function() {
      return (0, Lh.b)(), (0, oh.jsx)(sh, {})
    }));
    class sh extends kh.Component {
      constructor(hh) {
        super(hh), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Th.i.subscribe("TopRightHelper", (hh => {
          this.showQueue.push(hh), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Th.i.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(hh, bh) {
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
        let hh, bh, Bh, xh, Vh, kh = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, hh = "slideIn") : "slideOut" === this.state.currState ? hh = "slideOut" : null === this.currMessage && (kh = !1), this.currMessage) {
          const kh = this.currMessage.color || "rgb(102, 102, 102)";
          bh = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === hh ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Bh = {
            backgroundColor: kh
          }, xh = {
            animation: "2s " + ("slideOut" === hh ? "CloseNotification" : "ExpandNotification")
          }, Vh = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === hh ? "textDisappear" : "textAppear")
          }
        }
        return kh ? (0, oh.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...bh
          },
          children: [(0, oh.jsx)("div", {
            className: "LeftSide",
            style: Bh,
            children: (0, oh.jsx)(gh.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, oh.jsx)("div", {
            className: "RightSide",
            style: xh,
            children: (0, oh.jsx)("div", {
              className: "HelperText",
              style: Vh,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var qh = Bh(4627),
      zh = Bh(10838),
      ch = Bh(2898),
      Dh = Bh(13611),
      jh = Bh(6946),
      eh = Bh(133),
      Gh = Bh(429),
      yh = Bh(2804),
      Ph = Bh(2706);
    const rh = -2;
    var Uh = Bh(39773),
      Ah = Bh(1851);
    const Mh = (hh, bh) => (null === hh || void 0 === hh ? void 0 : hh.idx) === bh ? hh.amount : null,
      Eh = (hh, bh) => {
        let Bh = hh,
          xh = !1;
        for (const Vh of bh) null !== Vh && (xh = !0, Bh > 0 && (Bh -= Vh));
        return {
          displayedAmt: Bh,
          shown: !xh || Bh > 0
        }
      };
    const uh = hh => {
      let {
        idx: bh
      } = hh;
      return (0, Ah.w)() ? null : (0, oh.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: bh < 9 ? bh + 1 : 0
      })
    };

    function hb(hh) {
      let {
        idx: bh,
        draggedInfo: Bh,
        specialItemInfo: xh,
        craftFlyHoldbackInfo: Vh,
        ...kh
      } = hh;
      const Oh = bh === rh ? xh : null;
      return (0, oh.jsx)(bb, {
        idx: bh,
        draggedHeld: Mh(Bh, bh),
        specialHeld: Mh(xh, bh),
        craftHeld: Mh(Vh, bh),
        specialName: null === Oh || void 0 === Oh ? void 0 : Oh.name,
        specialAmount: null === Oh || void 0 === Oh ? void 0 : Oh.amount,
        specialAttributes: null === Oh || void 0 === Oh ? void 0 : Oh.attributes,
        ...kh
      })
    }
    const bb = (0, kh.memo)((function(hh) {
      var bh, Bh, xh;
      let {
        idx: Vh,
        setHovered: kh,
        pointerDown: Oh,
        pointerUp: Zh,
        draggedHeld: Rh,
        specialHeld: nh,
        craftHeld: Wh,
        specialName: Th,
        specialAmount: th,
        specialAttributes: fh,
        defaultIconB64: Xh = null,
        variation: Kh,
        isSelected: mh = !1,
        hotbarHighlighted: wh = !1,
        hoverDisabled: lh = !1,
        showNumber: Ch = !1,
        showNewDot: ih = !1
      } = hh;
      const Yh = (0, Ph.j)("inventory", (hh => Vh === rh ? null : (0, Uh.h)(hh, Vh)));
      let Qh, Lh, ph, dh;
      if (Vh === rh) void 0 !== Th && (Qh = Th, ph = th, dh = fh);
      else if (Yh) {
        var Ih;
        Qh = Yh.name, Lh = Yh.icon, ph = null !== (Ih = Yh.amount) && void 0 !== Ih ? Ih : 0, dh = Yh.attributes
      }
      const Jh = null === (bh = dh) || void 0 === bh || null === (Bh = bh.customAttributes) || void 0 === Bh ? void 0 : Bh.enchantmentTier,
        Sh = (0, yh.h)(dh),
        {
          displayedAmt: Nh,
          shown: gh
        } = Eh(ph, [Rh, nh, Wh]),
        Fh = Qh && gh,
        sh = void 0 !== Kh && function(hh, bh) {
          const {
            enchantable: Bh,
            salvageable: xh
          } = Hh.gameBridge.latest("stationItems");
          return "Enchanting Table" === hh ? !0 === Bh[bh] : "Salvaging Table" === hh && !0 === xh[bh]
        }(Kh, Qh);
      return (0, oh.jsxs)("div", {
        className: vh()("InvenItem", {
          Highlighted: Fh && sh,
          Selected: mh,
          HotbarHighlighted: wh,
          HoverDisabled: lh
        }),
        onPointerEnter: () => {
          null === kh || void 0 === kh || kh(!0)
        },
        onPointerLeave: () => {
          null === kh || void 0 === kh || kh(!1)
        },
        onPointerDown: Oh,
        onPointerUp: Zh,
        "data-inven-idx": Vh,
        children: [Fh && (0, oh.jsx)(ah.e, {
          itemName: null !== (xh = Lh) && void 0 !== xh ? xh : Qh,
          amount: Nh,
          enchantmentTier: Jh,
          bar: Sh
        }), Fh && ih && (0, oh.jsx)("div", {
          className: "InvenItemNewDot"
        }), Ch && (0, oh.jsx)(uh, {
          idx: Vh
        }), Xh && !Fh && (0, oh.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${Xh})`
          }
        })]
      })
    }));
    var Bb = Bh(13417),
      xb = Bh(42768);

    function Vb(hh) {
      var bh, Bh, xh, Vh;
      let {
        slotIdx: Oh
      } = hh;
      const Zh = (0, Ph.j)("hotbar", (hh => {
          var bh;
          return null !== (bh = hh.items[Oh]) && void 0 !== bh ? bh : null
        })),
        Wh = (0, Ph.j)("hotbar", (hh => hh.ammo)),
        Th = (0, wh.e)("maxAuraLevel"),
        Hh = (0, jh.d)(),
        th = (0, qh.c)(),
        fh = (0, kh.useMemo)((() => {
          if (Zh) {
            var hh, bh, Bh, xh;
            const vh = Zh.displayName,
              Rh = [],
              nh = Array.isArray(vh) ? vh : [vh],
              oh = {
                fontStyle: null !== (hh = Zh.attributes.customAttributes) && void 0 !== hh && hh.author ? "italic" : "normal"
              };
            for (const hh of nh) hh.str ? Rh.push(hh) : Rh.push({
              str: hh,
              style: oh
            });
            if (null !== (bh = Zh.attributes.customAttributes) && void 0 !== bh && bh.enchantments) {
              Rh.push(" ");
              const hh = Object.entries(Zh.attributes.customAttributes.enchantments).sort(((hh, bh) => bh[1] - hh[1])),
                bh = Zh.attributes.customAttributes.enchantmentData;
              for (const [Bh, xh] of hh) {
                var Vh, kh;
                const hh = null !== (Vh = null === bh || void 0 === bh || null === (kh = bh[Bh]) || void 0 === kh ? void 0 : kh.icon) && void 0 !== Vh ? Vh : `${Bh} Enchantment`;
                var Oh;
                if (xh < 4)
                  for (let bh = 0; bh < xh; bh++) Rh.push({
                    icon: hh,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Rh.push({
                  icon: hh,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Rh.push(null !== (Oh = (0, eh.A)(xh)) && void 0 !== Oh ? Oh : xh.toString())
              }
            }
            return {
              displayName: Rh,
              enchantmentTier: null !== (Bh = null === (xh = Zh.attributes.customAttributes) || void 0 === xh ? void 0 : xh.enchantmentTier) && void 0 !== Bh ? Bh : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Zh || void 0 === Zh ? void 0 : Zh.name, Oh, null === Zh || void 0 === Zh ? void 0 : Zh.instance, null === Zh || void 0 === Zh ? void 0 : Zh.displayName]),
        {
          displayName: Xh,
          enchantmentTier: Kh
        } = fh,
        [mh, lh] = (0, kh.useState)(null);
      (0, kh.useEffect)((() => {
        var hh;
        if (void 0 !== (null === Zh || void 0 === Zh || null === (hh = Zh.attributes.customAttributes) || void 0 === hh ? void 0 : hh.shotsLeft)) return;
        const bh = setTimeout((() => {
          lh(fh)
        }), 2e3);
        return () => {
          clearTimeout(bh)
        }
      }), [fh]);
      const Ch = null === Zh || void 0 === Zh || null === (bh = Zh.attributes.customAttributes) || void 0 === bh ? void 0 : bh.shotsLeft,
        ih = void 0 === Ch ? null : (0, oh.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Ch}|${Zh.requiresAmmo?`${Wh}x${Zh.clipSize}`:Zh.clipSize}`
        }),
        Yh = (0, Bb.l)();
      (0, Rh.h)(xb.f, th);
      const Qh = Zh && null !== (Bh = null === (xh = (0, xb.k)()) || void 0 === xh ? void 0 : xh(Zh)) && void 0 !== Bh ? Bh : null;
      return (0, oh.jsx)(oh.Fragment, {
        children: fh === mh || !Zh || Yh.showing || Hh ? null : (0, oh.jsxs)("div", {
          className: vh()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Th,
            Enchanted: null !== Kh
          }),
          style: {
            "--enchantmentColour": null !== (Vh = eh.bb[Kh]) && void 0 !== Vh ? Vh : eh.bb.None,
            "--duration": Kh ? (0, eh._)(Kh) + "s" : void 0
          },
          children: [Qh, null === Qh && Kh && (0, oh.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, oh.jsx)(nh.c, {
              text: Xh
            }), ih]
          }), null === Qh && (0, oh.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, oh.jsx)(nh.c, {
              text: Xh
            }), ih]
          })]
        })
      })
    }
    let kb = 0;

    function Ob() {
      return kb += 1, kb
    }

    function vb(hh, bh) {
      let Bh = 0;
      for (const xh of hh) "ingredient" !== xh.kind && xh.LZ === bh && (Bh += xh.amount);
      return Bh > 0 ? {
        idx: bh,
        amount: Bh
      } : null
    }

    function Zb(hh) {
      var bh, Bh;
      let {
        anim: xh,
        onComplete: Vh
      } = hh;
      const Oh = null !== (bh = xh.delayMs) && void 0 !== bh ? bh : 0,
        Zh = null !== (Bh = xh.durationMs) && void 0 !== Bh ? Bh : 350,
        [Rh, nh] = (0, kh.useState)(xh.from),
        [Wh, Th] = (0, kh.useState)(0 === Oh),
        [Hh, th] = (0, kh.useState)(!1),
        fh = (0, kh.useRef)(!1);
      return (0, kh.useEffect)((() => {
        let hh, bh;
        const Bh = () => {
            fh.current = !0, Th(!0), hh = requestAnimationFrame((() => {
              bh = requestAnimationFrame((() => {
                nh({
                  x: xh.to.x,
                  y: xh.to.y
                }), th(!0)
              }))
            }))
          },
          kh = fh.current ? 0 : Oh;
        let vh;
        kh > 0 ? vh = setTimeout(Bh, kh) : Bh();
        const Rh = setTimeout((() => {
          Vh(xh.id)
        }), kh + Zh + 50);
        return () => {
          clearTimeout(vh), cancelAnimationFrame(hh), cancelAnimationFrame(bh), clearTimeout(Rh)
        }
      }), [xh.id, xh.to.x, xh.to.y, Vh, Oh, Zh]), (0, oh.jsx)("div", {
        className: vh()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === xh.kind,
          Waiting: !Wh,
          Arrived: Hh
        }),
        style: {
          left: Rh.x,
          top: Rh.y,
          "--fly-duration": `${Zh}ms`
        },
        children: (0, oh.jsx)(ah.e, {
          itemName: xh.itemName,
          amount: xh.amount
        })
      })
    }
    var Rb = Bh(1334),
      nb = Bh(1342),
      ob = Bh(419),
      Wb = Bh(8262),
      Tb = Bh(8254),
      Hb = Bh(5002),
      tb = Bh(6915),
      fb = Bh(8231),
      Xb = Bh(8199),
      Kb = Bh(8246);
    var mb = Bh(8208),
      wb = Bh(1384);
    const lb = "--touch-hotbar-moved-keys-reach";

    function Cb(hh) {
      var bh, Bh, xh;
      const Vh = hh.documentElement,
        kh = Vh.classList,
        Oh = null === (bh = hh.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === bh ? void 0 : bh.closest(".BottomMiddleElements"),
        vh = hh.querySelector(".EntireInventoryWrapper"),
        Zh = null === vh || void 0 === vh ? void 0 : vh.querySelector(".Inventory");
      if (!kh.contains("TouchHotbar") || !kh.contains("TouchHotbarKeysAbove") || !fb.j.some((hh => kh.contains(hh))) || null === Oh || void 0 === Oh || !Oh.classList.contains("TouchInventoryOpen") || !vh || !Zh || !1 !== (null === (Bh = hh.defaultView) || void 0 === Bh || null === (xh = Bh.matchMedia) || void 0 === xh ? void 0 : xh.call(Bh, wb.g).matches)) return void Vh.style.removeProperty(lb);
      const Rh = Vh.style.getPropertyValue(lb);
      Vh.style.setProperty(lb, "0px");
      const nh = Zh.getBoundingClientRect();
      if (0 === nh.width) return void("" === Rh ? Vh.style.removeProperty(lb) : Vh.style.setProperty(lb, Rh));
      const oh = Array.from(Oh.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        Wh = oh.filter((hh => hh.hasAttribute("data-pressing"))).map((hh => {
          const bh = hh.style.transform;
          return hh.style.transform = "none", {
            key: hh,
            own: bh
          }
        })),
        Th = oh.map(mb.d).filter((hh => null !== hh));
      for (const {
          key: Hh,
          own: th
        }
        of Wh) Hh.style.transform = th;
      Vh.style.setProperty(lb, `${function(hh,bh,Bh){const xh=hh.filter((hh=>hh.left<bh.right+fb.c&&hh.right>bh.left-fb.c));if(0===xh.length)return 0;const Vh=Math.min(...xh.map((hh=>hh.top)));return Math.max(0,Math.ceil(Bh-Vh))}(Th,nh,vh.getBoundingClientRect().bottom)}px`)
    }
    var ib = Bh(1552),
      Yb = Bh(2234),
      Qb = Bh(39811),
      Lb = Bh(39786),
      pb = Bh(4905);
    const db = new Set(["inventory", "ironChestPasskeyInput"]);
    var Ib = Bh(7089),
      Jb = Bh(2917);
    const Sb = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      ab = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let Nb = null;

    function gb() {
      var hh, bh;
      return null !== (hh = null === (bh = Nb) || void 0 === bh ? void 0 : bh.state) && void 0 !== hh ? hh : null
    }

    function Fb(hh) {
      const bh = function(hh) {
          return ab.flatMap((bh => {
            if ("draggedInfo" !== bh && "specialItemInfo" !== bh) return [hh[bh]];
            const Bh = hh[bh];
            return [Bh, ...Sb.map((hh => null === Bh || void 0 === Bh ? void 0 : Bh[hh]))]
          }))
        }(hh),
        Bh = null === Nb || (xh = Nb.key, Vh = bh, !xh.every(((hh, bh) => Object.is(hh, Vh[bh]))));
      var xh, Vh;
      Nb = {
        state: hh,
        key: bh
      }, Bh && Th.i.OW("inventoryDraggedItemUpdated", hh)
    }

    function sb() {
      Nb = null
    }
    const qb = (0, kh.memo)((function() {
        const [hh, bh] = (0, kh.useState)(0), Bh = (0, wh.h)("useFullInventory"), xh = (0, wh.e)("highlightedHotbarSlots"), {
          isTouchScreen: Vh,
          deathScreenShown: Oh
        } = (0, mh.m)(["isTouchScreen", "deathScreenShown"]), Zh = (0, Rb.o)(), nh = null !== Zh && "inventory" !== Zh, Wh = (0, Jb.b)(), Th = function(hh, bh, Bh) {
          return hh && !bh && !Bh
        }(Oh, Wh, (0, Ib.i)()), th = (0, Tb.m)(), fh = Vh && "above" === th;
        (0, Wb.d)(Vh, th, Bh);
        const [Xh, Kh] = (0, zh.e)("changedHotbarUsingNumkeys", !0), lh = (0, Ph.j)("hotbar", (hh => hh.selectedSlot)), Ch = null !== lh && void 0 !== lh ? lh : hh, ih = (0, jh.j)(), Yh = (0, qh.c)(), Qh = (0, kh.useRef)(gb()), Lh = (0, Rh.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Rh.h)("inventoryDraggedItemUpdated", (hh => {
          Qh.current = hh, Yh()
        })), (0, kh.useEffect)((() => {
          const hh = gb();
          hh !== Qh.current && (Qh.current = hh, Yh())
        }), [Yh]), (0, Ph.e)("hotbarScrolled", (hh => {
          null === lh && dh(hh)
        })), (0, Ph.e)("hotbarSlotRequested", (hh => {
          ph(hh), Kh(!1)
        })), (0, Ph.e)("numberKeyPressed", (() => {
          Kh(!1)
        })), (0, Ph.e)("hotbarDropRequested", (hh => {
          if (ih) return;
          const bh = Hh.gameBridge.latest("hotbar").items[Ch];
          if (bh) {
            var Bh;
            const xh = hh && null !== (Bh = bh.amount) && void 0 !== Bh ? Bh : 1;
            Hh.gameBridge.send("removeInventoryItem", {
              slot: Ch,
              amount: xh,
              drop: !0
            })
          }
        }));
        const ph = hh => {
            Hh.gameBridge.send("selectHotbarSlot", hh), bh(hh)
          },
          dh = hh => {
            ih || ph((Ch + hh + ob.p) % ob.p)
          };
        let Ih, Jh = null,
          Sh = null,
          ah = hh => hh => {},
          Nh = hh => bh => {
            ih || ph(hh)
          },
          gh = hh => hh => {},
          Fh = [];
        if (Wh) {
          var sh;
          const hh = Qh.current;
          if (null === hh || void 0 === hh || !hh.setHovered) return (0, oh.jsx)("div", {
            className: vh()("HotBarContainer", {
              Touch: Vh,
              KeysAbove: fh
            }),
            children: (0, oh.jsx)("div", {
              className: "HotBar"
            })
          });
          Jh = hh.draggedInfo, Sh = hh.specialItemInfo, ah = hh.setHovered, Nh = hh.pointerDown, gh = hh.pointerUp, Ih = hh.variation, Fh = null !== (sh = hh.craftFlyAnims) && void 0 !== sh ? sh : []
        }
        return (0, oh.jsxs)("div", {
          className: vh()("HotBarContainer", {
            Touch: Vh,
            PopupOpen: Vh && nh,
            KeysAbove: fh
          }),
          children: [(0, oh.jsxs)("div", {
            className: vh()("HotBar", {
              HoverDisabled: Lh
            }),
            children: [Vh && (0, oh.jsx)(zb, {
              useFullInventory: Bh,
              inventoryOpen: Wh,
              bagHidden: Th
            }), !Vh && (0, oh.jsxs)(oh.Fragment, {
              children: [(0, oh.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, oh.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, oh.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((hh, bh) => (0, oh.jsx)(hb, {
                idx: bh,
                draggedInfo: Jh,
                specialItemInfo: Sh,
                craftFlyHoldbackInfo: vb(Fh, bh),
                setHovered: ah(bh),
                pointerDown: Nh(bh),
                pointerUp: gh(bh),
                variation: Ih,
                isSelected: bh === Ch,
                hotbarHighlighted: !0 === (null === xh || void 0 === xh ? void 0 : xh.includes(bh)),
                hoverDisabled: Lh,
                showNumber: Xh && !Vh
              }, bh)))
            }), !Vh && (0, oh.jsxs)(oh.Fragment, {
              children: [(0, oh.jsx)("div", {
                className: "HotBarFiller"
              }), (0, oh.jsxs)("div", {
                className: vh()("HotBarBagStack", {
                  NoBag: !Bh
                }),
                children: [(0, oh.jsx)(cb, {
                  holdingItem: null !== Jh
                }), (0, oh.jsx)("div", {
                  className: vh()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Bh || Th
                  }),
                  onPointerDown: eb,
                  children: (0, oh.jsx)(Gb, {})
                })]
              })]
            })]
          }), (0, oh.jsx)(Vb, {
            slotIdx: Ch
          })]
        })
      })),
      zb = (0, kh.memo)((function(hh) {
        let {
          useFullInventory: bh,
          inventoryOpen: Bh,
          bagHidden: xh
        } = hh;
        const Vh = (0, wh.e)("maxAuraLevel"),
          Oh = (0, kh.useRef)(null),
          Zh = (0, jh.h)(),
          Rh = (0, Dh.c)() && !Zh;
        return (0, Wb.g)(Oh, Rh, Bh),
          function(hh, bh, Bh) {
            (0, kh.useLayoutEffect)((() => {
              var bh;
              const xh = null === (bh = hh.current) || void 0 === bh ? void 0 : bh.closest(".BottomMiddleElements");
              if (!xh || Bh) return;
              const Vh = document.querySelector(Kb.k),
                kh = document.querySelector(Kb.c),
                Oh = new ResizeObserver((() => {
                  Hh(!1)
                }));
              let vh = "";
              const Zh = new MutationObserver((hh => {
                  const bh = (0, Kb.r)(hh[0].target);
                  bh !== vh && (vh = bh, Hh(!1))
                })),
                Rh = new MutationObserver((() => {
                  Hh(!1)
                })),
                nh = () => {
                  Oh.disconnect(), Zh.disconnect(), Rh.disconnect();
                  const hh = document.querySelector(Kb.g);
                  hh && Rh.observe(hh, {
                    childList: !0
                  });
                  const bh = document.querySelector(".JoystickZone"),
                    Bh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".Joystick");
                  Bh && (vh = (0, Kb.r)(Bh), Zh.observe(Bh, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Vh of [bh, document.querySelector(".BottomRightElements"), xh, xh.querySelector(".HotBarGameItemsContainer"), ...(0, fb.y)(xh), ...xh.querySelectorAll(fb.h), ...document.querySelectorAll(Kb.n), hh]) Vh && Oh.observe(Vh)
                };
              let oh = null,
                Wh = !1;
              const Hh = hh => {
                  Wh ||= hh, oh ??= requestAnimationFrame((() => {
                    oh = null, Wh && (Wh = !1, nh()), (0, Xb.c)(document)
                  }))
                },
                th = new MutationObserver((() => {
                  Hh(!0)
                }));
              th.observe(xh, {
                childList: !0
              });
              for (const hh of (0, fb.A)(xh)) th.observe(hh, {
                childList: !0,
                subtree: !0
              });
              th.observe(Vh, {
                childList: !0,
                subtree: !0
              }), th.observe(kh, {
                childList: !0
              }), (0, Xb.c)(document), nh();
              const fh = () => {
                  Hh(!0)
                },
                Xh = [(0, Th.m)(Hb.i, fh), (0, Th.m)(tb.c, fh)],
                Kh = new MutationObserver((() => {
                  Hh(!1)
                }));
              return hh.current && Kh.observe(hh.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Kh.disconnect(), null !== oh && cancelAnimationFrame(oh), Oh.disconnect(), Zh.disconnect(), Rh.disconnect(), th.disconnect();
                for (const hh of Xh) hh()
              }
            }), [hh, bh, Bh])
          }(Oh, Rh, Bh),
          function(hh, bh) {
            (0, kh.useLayoutEffect)((() => {
              if (!bh || !hh.current) return;
              const Bh = new ResizeObserver((() => {
                vh()
              }));
              let xh = null;
              const Vh = () => {
                const hh = document.querySelector(".EntireInventoryWrapper .Inventory");
                return hh && hh !== xh && (xh = hh, Bh.observe(hh)), null !== hh
              };
              let kh = null,
                Oh = 0;
              const vh = () => {
                kh ??= requestAnimationFrame((() => {
                  kh = null;
                  const hh = Vh();
                  Cb(document), !hh && ++Oh < 60 && vh()
                }))
              };
              Vh(), Cb(document), vh(), Bh.observe(hh.current), window.addEventListener("resize", vh);
              const Zh = [(0, Th.m)(Hb.i, vh), (0, Th.m)(tb.c, vh)];
              return () => {
                Bh.disconnect(), window.removeEventListener("resize", vh);
                for (const hh of Zh) hh();
                null !== kh && cancelAnimationFrame(kh), document.documentElement.style.removeProperty(lb)
              }
            }), [hh, bh])
          }(Oh, Bh), (0, oh.jsxs)("div", {
            ref: Oh,
            className: vh()("TouchInventoryKeys", {
              NoAuraBar: 0 === Vh,
              InventoryOpen: Bh
            }),
            children: [(0, oh.jsx)(cb, {
              touchKey: !0
            }), (0, oh.jsx)("div", {
              className: vh()("TouchInventoryKey BagKey", {
                Hidden: !bh,
                HiddenByDeathScreen: xh
              }),
              ...ib.e,
              children: (0, oh.jsx)(Gb, {
                touchKey: !0
              })
            })]
          })
      })),
      cb = (0, kh.memo)((function(hh) {
        var bh, Bh;
        let {
          touchKey: xh = !1,
          holdingItem: Vh = !1
        } = hh;
        const kh = (0, Dh.c)(),
          Oh = (0, jh.h)(),
          Zh = (0, Qb.e)(),
          Rh = xh && null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.opens) && void 0 !== bh ? bh : null;
        return (0, oh.jsx)("div", {
          className: xh ? vh()("TouchInventoryKey ShopKey", {
            Hidden: !kh || Oh,
            ShopKeyGlow: null !== Rh
          }) : vh()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !kh
          }),
          ...xh ? ib.e : {},
          children: (0, oh.jsx)(ch.b, {
            icon: (0, eh.Jb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: Vh ? "off" : "on",
            onClick: () => {
              Vh || (null !== Rh ? Th.i.OW(Lb.j, Rh) : kh && Rb.f.openPage(Gh.o.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.goldDot) && void 0 !== Bh ? Bh : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Db(hh) {
      let {
        player: bh
      } = hh;
      return bh.some((hh => null !== hh && eh.mc.includes(hh.name)))
    }

    function jb(hh) {
      hh.creative || lh.e.getItem("LogInInventoryRedDotTutorialComplete") || (Db(hh) ? (Th.i.OW("RedDotOpenInventoryIcon", !0), Th.i.OW("TouchTutorialOpenInventoryIcon", !0)) : (Th.i.OW("RedDotOpenInventoryIcon", !1), Th.i.OW("TouchTutorialOpenInventoryIcon", !1)))
    }

    function eb() {
      (0, Yb.i)(), Rb.f.toggleDialog("inventory")
    }
    const Gb = (0, kh.memo)((function(hh) {
      let {
        touchKey: bh = !1
      } = hh;
      return (0, kh.useEffect)((() => {
        (0, jh.b)() || jb(Hh.gameBridge.latest("inventory"))
      }), []), (0, Ph.e)("inventory", (hh => {
        (0, jh.b)() || jb(hh)
      })), (0, Rh.h)("appManagerUpdated|menuStack", (hh => {
        "inventory" === (0, nb.w)(hh) && !(0, jh.b)() && Db(Hh.gameBridge.latest("inventory")) && (lh.e.setItem("LogInInventoryRedDotTutorialComplete", !0), Th.i.OW("RedDotOpenInventoryIcon", !1), Th.i.OW("TouchTutorialOpenInventoryIcon", !1))
      })), bh ? (0, oh.jsx)(ch.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Rb.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, oh.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: eb,
        children: (0, oh.jsx)(ch.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: hh => {
            eb(), hh.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var yb = Bh(6331),
      Pb = Bh(1867);
    const rb = (0, Pb.j)((hh => hh.PadSneakChip));

    function Ub(hh) {
      const [bh, Bh, xh] = function(hh) {
        const bh = parseInt(hh.substring(1), 16),
          Bh = (bh >> 16) / 255,
          xh = (bh >> 8 & 255) / 255,
          Vh = (255 & bh) / 255,
          kh = Math.max(Bh, xh, Vh),
          Oh = Math.min(Bh, xh, Vh),
          vh = (kh + Oh) / 2,
          Zh = kh - Oh;
        if (0 === Zh) return [0, 0, vh];
        const Rh = Zh / (1 - Math.abs(2 * vh - 1));
        let nh;
        nh = kh === Bh ? (xh - Vh) / Zh % 6 : kh === xh ? (Vh - Bh) / Zh + 2 : (Bh - xh) / Zh + 4;
        return [(60 * nh + 360) % 360, Rh, vh]
      }(hh), Vh = 0 === Bh ? 0 : Math.min(.6, Bh + .03), kh = xh > .5 ? -1 : 1, Oh = Ab(xh + .09 * kh);
      return {
        panel: hh,
        slot: Mb(bh, Vh, Oh),
        slotSelected: Mb(bh, Vh, Ab(Oh + .2 * kh)),
        slotUnavailable: Mb(bh, Vh, Ab(xh + -.1 * kh))
      }
    }

    function Ab(hh) {
      return Math.min(1, Math.max(0, hh))
    }

    function Mb(hh, bh, Bh) {
      const xh = (1 - Math.abs(2 * Bh - 1)) * bh,
        Vh = xh * (1 - Math.abs(hh / 60 % 2 - 1)),
        kh = Bh - xh / 2;
      let Oh;
      return Oh = hh < 60 ? [xh, Vh, 0] : hh < 120 ? [Vh, xh, 0] : hh < 180 ? [0, xh, Vh] : hh < 240 ? [0, Vh, xh] : hh < 300 ? [Vh, 0, xh] : [xh, 0, Vh], "#" + Oh.map((hh => function(hh) {
        return Math.round(255 * hh).toString(16).padStart(2, "0")
      }(hh + kh))).join("")
    }
    var Eb = Bh(4882),
      ub = Bh(39710),
      hB = Bh(39715);

    function bB() {
      (0, kh.useEffect)((() => function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bh = null,
          xh = -1 / 0,
          Vh = null;
        const kh = () => {
          Vh = null;
          const kh = (0, ub.g)((0, hB.d)());
          kh !== Bh && (Bh = kh, xh = bh(), hh(kh))
        };
        kh();
        const Oh = (0, hB.i)((() => {
          null === Vh && (Vh = setTimeout(kh, Math.max(0, xh + 500 - bh())))
        }));
        return () => {
          Oh(), null !== Vh && (clearTimeout(Vh), Vh = null)
        }
      }((hh => {
        Hh.gameBridge.send("setServerCookie", {
          key: Eb.e,
          value: hh
        })
      }))), [])
    }
    var BB = Bh(42770),
      xB = Bh.n(BB),
      VB = Bh(7492),
      kB = Bh(87),
      OB = Bh(757),
      vB = Bh(2129),
      ZB = Bh(2249),
      RB = Bh(2619),
      nB = Bh(2908),
      oB = Bh(3770),
      WB = Bh(42773),
      TB = Bh(4642),
      HB = Bh(1943);

    function tB(hh, bh) {
      for (let Bh = 0; Bh < hh.length; Bh++)
        if (hh[Bh].identifier === bh) return hh[Bh];
      return null
    }

    function fB(hh, bh) {
      return null !== tB(hh, bh)
    }
    var XB = Bh(7420),
      KB = Bh(1561);
    const mB = ["touchstart", "touchend", "touchcancel"];
    const wB = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = hh => {
          this.touchesDown = hh.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const hh of mB) window.addEventListener(hh, this.countTouches, {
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
          x: hh,
          y: bh,
          viewportTop: Bh,
          viewportLeft: xh
        } = this.saved, Vh = window.visualViewport;
        if (window.scrollX === hh && window.scrollY === bh && Vh.offsetTop === Bh && Vh.offsetLeft === xh || window.scrollTo(hh, bh), this.settled) {
          this.saved = null, this.settled = !1;
          for (const hh of mB) window.removeEventListener(hh, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    XB.d.onRelease((() => {
      wB.keyboardSettled()
    }));
    var lB = Bh(13517),
      CB = Bh(13511),
      iB = Bh(1114);

    function YB() {
      const {
        t: hh
      } = (0, Ch.D)(), [bh, Bh] = (0, kh.useState)(!1), [xh, Vh] = (0, kh.useState)(0), [Oh, Zh] = (0, kh.useState)(null), Rh = (0, kh.useRef)(null), nh = (0, kh.useRef)(null), Wh = (0, lB.q)(), Th = (0, lB.p)();
      (0, kh.useEffect)((() => {
        if (!bh) return;
        const hh = hh => {
          var bh;
          hh.target instanceof Node && null !== (bh = Rh.current) && void 0 !== bh && bh.contains(hh.target) || Bh(!1)
        };
        return document.addEventListener("pointerdown", hh, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", hh, {
            capture: !0
          })
        }
      }), [bh]), (0, kh.useEffect)((() => {
        const hh = xh - performance.now();
        if (!bh || hh <= 0) return;
        const Bh = setTimeout((() => {
          Vh(0)
        }), hh);
        return () => {
          clearTimeout(Bh)
        }
      }), [bh, xh]), (0, kh.useLayoutEffect)((() => {
        var hh;
        const Bh = nh.current,
          xh = Rh.current;
        if (!bh || !Bh || !xh) return void Zh(null);
        const Vh = () => {
          const hh = xh.getBoundingClientRect(),
            bh = window.innerWidth - 8 - hh.left;
          Bh.style.maxWidth = `${bh>=256?bh:window.innerWidth-16}px`;
          const Vh = Math.max(8, Math.min(hh.left, window.innerWidth - 8 - Bh.offsetWidth));
          Zh({
            above: hh.bottom + Bh.offsetHeight + 8 > window.innerHeight && hh.top > window.innerHeight - hh.bottom,
            shiftPx: Vh - hh.left
          })
        };
        Vh();
        const kh = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Vh);
        null === kh || void 0 === kh || kh.observe(null !== (hh = xh.closest(".Chat")) && void 0 !== hh ? hh : xh);
        const Oh = (0, iB.l)(Vh);
        return () => {
          null === kh || void 0 === kh || kh.disconnect(), Oh()
        }
      }), [bh]);
      const Hh = xh > performance.now();
      return (0, oh.jsxs)("div", {
        ref: Rh,
        className: "QuickChat",
        children: [(0, oh.jsx)("button", {
          type: "button",
          className: vh()("QuickChatIconWrapper SmallTextLight", {
            Open: bh
          }),
          "aria-label": hh("touchKeys:quickChat"),
          "aria-expanded": bh,
          ...(0, HB.f)((() => {
            Bh(!bh), Vh(CB.j.nextClaimMs())
          }), "pointerup"),
          children: (0, oh.jsx)(gh.b, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), bh && (0, oh.jsx)("div", {
          ref: nh,
          className: vh()("QuickChatMenu", {
            Above: null === Oh || void 0 === Oh ? void 0 : Oh.above
          }),
          style: {
            left: (null === Oh || void 0 === Oh ? void 0 : Oh.shiftPx) || void 0
          },
          role: "menu",
          children: Wh.map(((hh, bh) => (0, oh.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: vh()("QuickChatPhrase SmallTextLight", {
              Waiting: Hh
            }),
            "data-replay-mask-text": void 0 !== Th[CB.i[bh]] || void 0,
            "aria-disabled": Hh,
            ...(0, HB.f)((() => {
              var bh;
              CB.j.claim(performance.now()) ? (Bh(!1), null === (bh = (0, ZB.e)()) || void 0 === bh || bh.sendLine(hh)) : Vh(CB.j.nextClaimMs())
            }), "pointerup"),
            children: (0, oh.jsx)("span", {
              className: "QuickChatPhraseText",
              children: hh
            })
          }, CB.i[bh])))
        })]
      })
    }
    var QB = Bh(42804),
      LB = Bh(3389),
      pB = Bh(4858),
      dB = Bh(39978),
      IB = Bh(4633);
    const JB = "data-at-scroll-origin";
    class SB {
      constructor(hh, bh) {
        this.list = hh, this.held = bh, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.mw = hh => {
          let bh = !1;
          for (const {
              target: Bh,
              contentRect: xh
            }
            of hh) Bh === this.list ? (bh ||= 0 === this.width, this.width = xh.width) : (bh ||= xh.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = xh.width);
          bh && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, hh.toggleAttribute(JB, !0)
      }
      scroll() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(hh, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: hh
        } = this.list;
        this.atNewest = hh > -1, this.list.toggleAttribute(JB, 0 === hh)
      }
      slide(hh, bh) {
        this.held() || (hh && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !bh : this.atNewest || (this.sliding = !0, this.slidingOn = bh, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(hh) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(hh, !0)
      }
    }
    var aB = Bh(39974);
    const NB = Bh(42813),
      gB = ["enter", "t", "/"];

    function FB() {
      var hh, bh;
      (0, nB.e)();
      const Bh = null !== (hh = null === (bh = (0, Pb.g)()) || void 0 === bh ? void 0 : bh.getBoundButton("keyboardChannel")) && void 0 !== hh ? hh : null;
      return Bh ? (0, oh.jsx)(RB.b, {
        className: "ChatInputChannelGlyph",
        glyph: Bh
      }) : null
    }

    function sB() {
      const {
        t: hh
      } = (0, Ch.D)(), {
        isTouchScreen: bh,
        isChatFoldedByPostMatch: Bh,
        isUiHiddenByPostMatch: xh,
        isUiHiddenByCamera: Vh
      } = (0, mh.m)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), Oh = (0, aB.e)("experimentalNewHud"), Zh = Oh && bh && !xh && !Bh, Wh = (0, Jb.b)(), Th = bh && Wh, th = (0, Ah.w)(), [Xh, Kh] = (0, kh.useState)(!1), wh = (0, kh.useRef)(Xh), lh = (0, kh.useRef)(Xh), ih = hh => {
        lh.current = hh, Kh(hh)
      }, Yh = (0, kh.useRef)(null), Qh = (0, IB.d)(Yh), {
        messages: Lh,
        reportedPlayers: dh,
        channel: Ih
      } = (0, oB.n)(), Jh = (0, kh.useRef)(0), Sh = (0, kh.useRef)(""), ah = (0, kh.useRef)(null);
      var Nh;
      Nh = ah, (0, kh.useEffect)((() => {
        if (!(0, kB.isIOS)()) return;
        const hh = Nh.current;
        let bh = null;
        const Bh = Bh => {
            const xh = Bh.changedTouches[0];
            bh = "none" === getComputedStyle(hh).pointerEvents ? {
              id: xh.identifier,
              y: xh.clientY
            } : null
          },
          xh = Bh => {
            const xh = bh,
              Vh = xh && tB(Bh.changedTouches, xh.id);
            Vh && (Bh.preventDefault(), hh.scrollBy({
              top: xh.y - Vh.clientY,
              behavior: "instant"
            }), xh.y = Vh.clientY)
          };
        return hh.addEventListener("touchstart", Bh, {
          passive: !0
        }), hh.addEventListener("touchmove", xh, {
          passive: !1
        }), () => {
          hh.removeEventListener("touchstart", Bh), hh.removeEventListener("touchmove", xh)
        }
      }), [Nh]);
      const [Fh, sh] = (0, kh.useState)(!1), [qh, zh] = (0, kh.useState)(!1), ch = (0, kh.useRef)(Fh), Dh = (0, kh.useRef)(null), jh = (0, kh.useRef)(!1), Gh = (0, kh.useRef)(null), yh = (0, kh.useRef)(null), Ph = (0, kh.useRef)(null), rh = (0, kh.useRef)(null), Uh = (0, kh.useRef)(bb);
      Uh.current = bb;
      const Mh = (0, fh.m)();

      function Eh() {
        ih(!0), rh.current.style.display = "flex", (0, kB.isIOS)() && Ph.current.focus()
      }

      function uh() {
        wh.current = !1, ih(!1), Ph.current.blur()
      }

      function hb(hh) {
        ch.current = hh, sh(hh)
      }

      function bb() {
        const hh = Ph.current.value;
        Ph.current.value = "", Bb(hh)
      }

      function Bb(hh) {
        (0, oB.m)(hh), (0, QB.g)(), Jh.current = 0, hb(!1)
      }

      function xb(hh, bh) {
        0 === Jh.current && (Sh.current = Ph.current.value);
        const Bh = (0, oB.i)(Jh.current + hh, bh);
        Jh.current = Bh.stepsBack, Ph.current.value = 0 === Bh.stepsBack ? Sh.current : Bh.text, setTimeout((() => {
          Ph.current && Ph.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Vb() {
        var hh;
        let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (hh = Gh.current) || void 0 === hh || hh.scroll(bh)
      }
      return (0, VB.b)(!0, Xh, "ChatComponent", !0), (0, dB.b)("ChatOpen", Xh), (0, kh.useEffect)((() => ((0, QB.t)(Xh), () => {
          (0, QB.t)(!1)
        })), [Xh]), (0, LB.l)(), (0, Rh.h)("appManagerUpdated|menuStack", (() => {
          (0, vB.u)() && ih(!1)
        })), (0, kh.useEffect)((() => {
          Ph.current.addEventListener("blur", (hh => {
            if (null === Ph.current) return;
            Array.from(document.querySelectorAll(":hover")).some((hh => hh.classList.contains("ChatInputChannel") || hh.classList.contains("ChatMsgSelectWrapper"))) || ((0, kB.isMobile)() && wh.current && "" !== Ph.current.value && Uh.current(), ih(!1))
          }));
          const hh = hh => {
            Yh.current.contains(hh.target) || (0, ZB.k)(hh.target) || ih(!1)
          };
          document.addEventListener("touchstart", hh, {
            capture: !0
          });
          const bh = hh => {
            (0, TB.l)(hh.target) && (wh.current = !1, ih(!1))
          };
          document.addEventListener("mousedown", bh, {
            capture: !0
          });
          const Bh = () => {
              clearTimeout(Dh.current), hb(!0)
            },
            xh = () => {
              clearTimeout(Dh.current), Dh.current = setTimeout((() => {
                hb(!1), Vb()
              }), 4e3)
            },
            Vh = hh => {
              hh.preventDefault()
            },
            kh = () => {
              (0, kB.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", Vh, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", Vh, {
                capture: !0
              })), document.pointerLockElement ? (lh.current && ih(!1), zh(!0), jh.current = !1, ch.current && hb(!1), Vb()) : zh(!1)
            },
            Oh = new SB(ah.current, (() => ch.current));
          Gh.current = Oh, ah.current.addEventListener("scroll", Oh.onScroll, {
            passive: !0
          }), ah.current.addEventListener("scrollend", Oh.onScrollEnd, {
            passive: !0
          }), ah.current.addEventListener("pointermove", (hh => {
            "touch" === hh.pointerType || jh.current || document.pointerLockElement || (jh.current = !0, clearTimeout(Dh.current))
          })), ah.current.addEventListener("pointerleave", (hh => {
            "touch" !== hh.pointerType && (jh.current = !1, ch.current && xh())
          })), ah.current.addEventListener("pointerdown", (hh => {
            "touch" === hh.pointerType || document.pointerLockElement || (jh.current = !0, Bh())
          })), ah.current.addEventListener("wheel", (hh => {
            document.pointerLockElement || hh.deltaY >= 0 && Math.abs(ah.current.scrollTop) < 1 || (Bh(), jh.current || (Dh.current = setTimeout((() => {
              hb(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), ah.current.addEventListener("touchstart", Bh), ah.current.addEventListener("touchend", xh), ah.current.addEventListener("touchcancel", xh), document.addEventListener("pointerlockchange", kh);
          const vh = hh => {
            if (Mh.shown && (wh.current || ! function(hh) {
                if ((0, ph.isTypingInInput)()) return !0;
                const bh = document.activeElement;
                return (bh instanceof HTMLButtonElement || "button" === (null === bh || void 0 === bh ? void 0 : bh.getAttribute("role"))) && ["Enter", " "].includes(hh.key)
              }(hh)) && !(0, pB.p)(Rb.f.stack()) && !Hh.gameBridge.latest("connectedGame").replay)
              if (wh.current || !(0, vB.u)()) {
                if (wh.current) {
                  if ("ArrowUp" === hh.code || "ArrowDown" === hh.code) return xb("ArrowUp" === hh.code ? 1 : -1, !1), void hh.stopPropagation();
                  if ("Tab" === hh.code) return oB.b.selectNextChannel(), hh.stopPropagation(), void hh.preventDefault();
                  if (hh.ctrlKey && qB.includes(NB[hh.keyCode])) return hh.preventDefault(), void hh.stopPropagation()
                }
                if ([...gB, "esc"].includes(xB()(hh)))
                  if ("esc" !== xB()(hh)) {
                    if (!wh.current || "/" !== xB()(hh)) {
                      if ("t" === xB()(hh)) {
                        if (wh.current) return void hh.stopPropagation();
                        hh.preventDefault()
                      }
                      wh.current && "" !== Ph.current.value && Uh.current(), hh.repeat || (wh.current || "/" === xB()(hh) && (Ph.current.value = "/", hh.preventDefault()), ih(!wh.current))
                    }
                  } else wh.current && (ih(!1), hh.stopPropagation());
                else wh.current && hh.stopPropagation()
              } else gB.includes(xB()(hh)) && !(0, vB.H)() && (hh.preventDefault(), hh.stopPropagation(), (0, vB.h)(hh))
          };
          document.addEventListener("keydown", vh, {
            capture: !0
          });
          const Zh = ah.current;
          let Rh = !1;
          const nh = new ResizeObserver((() => {
              Rh && (Rh = !1, Vb(!0))
            })),
            oh = () => {
              Rh = !0, nh.unobserve(Zh), nh.observe(Zh)
            };
          yh.current = oh;
          const Wh = new ResizeObserver(Oh.mw);
          Wh.observe(Zh), Wh.observe(Yh.current.parentElement);
          const Th = new MutationObserver(oh);
          return Th.observe(Zh, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", vh, {
              capture: !0
            }), document.removeEventListener("touchstart", hh, {
              capture: !0
            }), document.removeEventListener("mousedown", bh, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", kh), document.removeEventListener("wheel", Vh, {
              capture: !0
            }), yh.current = null, Oh.dispose(), Gh.current = null, Th.disconnect(), nh.disconnect(), Wh.disconnect(), clearTimeout(Dh.current)
          }
        }), []), (0, ZB.n)(Ph, {
          open: () => {
            ih(!0)
          },
          close: () => {
            uh()
          },
          submit: () => {
            "" !== Ph.current.value && bb(), uh()
          },
          stepHistory: () => {
            xb(1, !0)
          },
          sendLine: hh => {
            Bb(hh), uh()
          },
          selectNextChannel: () => {
            oB.b.selectNextChannel()
          }
        }), (0, kh.useEffect)((() => ((0, QB.u)(Eh), () => {
          (0, QB.u)(null)
        })), []), (0, kh.useEffect)((() => {
          var hh;
          (wh.current = Xh, Ph.current) && (Xh ? (Jh.current = 0, Ph.current.focus()) : (Ph.current.blur(), null === (hh = yh.current) || void 0 === hh || hh.call(yh)))
        }), [Xh]),
        function(hh, bh) {
          (0, kh.useLayoutEffect)((() => {
            if (!bh) return;
            XB.d.hold(), wB.keyboardUp();
            const Bh = hh.current.closest(".InGameHeaderAndChat"),
              xh = (0, KB.e)((hh => {
                let {
                  top: bh,
                  height: xh
                } = hh;
                Bh.style.setProperty("--keyboard-top", `${bh+xh}px`)
              }));
            return () => {
              xh(), Bh.style.removeProperty("--keyboard-top"), XB.d.release(), wB.keyboardDown()
            }
          }), [hh, bh])
        }(Yh, Xh && bh), (0, oh.jsx)(oh.Fragment, {
          children: (0, oh.jsxs)("div", {
            ref: Yh,
            className: vh()("Chat", {
              Chatting: Xh,
              OverTouchInventory: Th && !Xh,
              ClosedOverPostMatch: xh && !Xh,
              MinTouchText: Oh && bh
            }),
            "data-camera-keeper": Xh && (Vh || Qh) ? "" : void 0,
            children: [(0, oh.jsx)("div", {
              ref: ah,
              className: vh()("ChatMessages", {
                HideScrollbar: !Fh && !Xh,
                NoScrolling: !(0, kB.isMobile)() && qh,
                LinesLimited: Oh && bh && !Xh
              }),
              children: (0, oh.jsx)(WB.b, {
                messages: Lh,
                reportedPlayers: dh,
                linesLimited: Oh && bh
              })
            }), (bh || Bh) && !Zh && !Xh && !Th && (0, oh.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, oh.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": hh("general:chat"),
                ...(0, HB.f)(Eh, "pointerup"),
                children: (0, oh.jsx)(gh.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), bh && !Oh && (0, oh.jsx)(YB, {})]
            }), (0, oh.jsxs)("div", {
              ref: rh,
              className: "ChatInputWrapper",
              style: {
                display: "" + (Xh ? "flex" : "none")
              },
              children: [Ih && (0, oh.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: Ih.elementBgColor
                },
                onClick: hh => {
                  oB.b.selectNextChannel(), Ph.current.focus()
                },
                children: (0, oh.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, oh.jsx)(nh.c, {
                    text: Ih.elementContent
                  })
                })
              }), Ih && th && (0, oh.jsx)(FB, {}), (0, oh.jsx)("input", {
                className: "ChatInput",
                maxLength: eh.pc,
                ref: Ph,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": hh("general:chat"),
                placeholder: Ih ? `${Ih.channelName} Chat${"touchOnly"===(0,OB.b)()||th?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const qB = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var zB = Bh(4835),
      cB = Bh(4843),
      DB = Bh(42815),
      jB = Bh(8185);
    const eB = "AtFloatingSpot",
      GB = "--floating-stick-size";

    function yB(hh, bh, Bh, xh) {
      hh.style.display = "";
      const Vh = hh.offsetWidth,
        kh = hh.offsetHeight,
        Oh = Math.min(Math.max((bh.left + bh.right) / 2 - Vh / 2, 8), window.innerWidth - 8 - Vh);
      let vh = bh.top - Bh - kh;
      const Zh = [...xh].sort(((hh, bh) => bh.top - hh.top));
      for (const Rh of Zh) Oh < Rh.right && Oh + Vh > Rh.left && vh < Rh.bottom && vh + kh > Rh.top && (vh = Rh.top - 8 - kh);
      return vh < 8 ? (hh.style.display = "none", null) : (hh.style.transform = `translate(${Oh-bh.left}px, ${vh-bh.top}px)`, {
        left: Oh,
        top: vh,
        right: Oh + Vh,
        bottom: vh + kh
      })
    }

    function PB(hh) {
      const bh = [];
      for (const Bh of document.querySelectorAll(hh)) {
        const hh = Bh.getBoundingClientRect();
        hh.width > 0 && "visible" === getComputedStyle(Bh).visibility && bh.push(hh)
      }
      return bh
    }

    function rB(hh, bh) {
      return hh.clientX >= bh.left - 8 && hh.clientX <= bh.right + 8 && hh.clientY >= bh.top - 8 && hh.clientY <= bh.bottom + 8
    }
    var UB = Bh(13667);
    const AB = 1e3;
    class MB {
      constructor(hh) {
        this.deps = hh, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(hh) {
        hh && "armed" === this.phase ? this.setPhase("ready") : hh || "ready" !== this.phase || this.setPhase("armed")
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
      hold(hh, bh) {
        this.suspended || (this.offered ? bh || this.setPhase("idle") : hh && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), AB)) : hh || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(hh) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const bh = this.phase;
        this.phase = hh, this.deps.onPhase(hh, bh)
      }
    }
    const EB = 25 * Math.PI / 180,
      uB = 45 * Math.PI / 180;
    class hx extends MB {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(hh, bh, Bh) {
        this.speed = Bh;
        const xh = Math.hypot(hh, bh),
          Vh = xh > 0 ? Math.acos(Math.min(1, -bh / xh)) : Math.PI;
        this.hold(xh >= .8 && Vh <= EB, xh >= .5 && Vh <= uB)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var bx = Bh(4924);

    function Bx(hh) {
      return hh.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const xx = (0, kh.forwardRef)((function(hh, bh) {
      let {
        className: Bh
      } = hh;
      const xh = "round" === (0, bx.gb)().hudShape;
      return (0, oh.jsx)("svg", {
        className: Bh,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, oh.jsx)("rect", {
          ref: bh,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: xh ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Vx = Bh(1578);

    function kx(hh, bh) {
      const Bh = (0, kh.useRef)(bh);
      Bh.current = bh;
      const xh = (0, kh.useRef)(hh);
      xh.current = hh, (0, kh.useEffect)((() => {
        if (!hh) return;
        const bh = hh => {
            Bh.current(hh)
          },
          xh = () => {
            "hidden" === document.visibilityState && bh({
              cause: "hidden"
            })
          },
          Vh = () => {
            bh({
              cause: "blur"
            })
          };
        let kh = window.innerWidth;
        const Oh = () => {
            const hh = window.innerWidth !== kh;
            kh = window.innerWidth, bh({
              cause: "resize",
              widthChanged: hh
            })
          },
          vh = (0, Vx.r)((hh => {
            let {
              keepsMovement: Bh
            } = hh;
            bh({
              cause: "unlock",
              keepsMovement: Bh
            })
          }));
        return document.addEventListener("visibilitychange", xh), window.addEventListener("blur", Vh), window.addEventListener("resize", Oh), () => {
          vh(), document.removeEventListener("visibilitychange", xh), window.removeEventListener("blur", Vh), window.removeEventListener("resize", Oh)
        }
      }), [hh]), (0, Ph.e)("localPlayerAliveSet", (() => {
        xh.current && Bh.current({
          cause: "aliveSet"
        })
      }))
    }

    function Ox(hh, bh) {
      const Bh = (0, kh.useRef)(null),
        xh = (0, kh.useRef)(bh);
      return xh.current = bh, (0, kh.useEffect)((() => {
        if (!hh) return;
        const {
          create: bh,
          elementRef: Vh,
          ringRef: kh,
          classPrefix: Oh
        } = xh.current, vh = {
          charging: `${Oh}Charging`,
          armed: `${Oh}Armed`,
          ready: `${Oh}Ready`,
          locked: `${Oh}Locked`
        };
        let Zh = null;
        const Rh = bh({
          onPhase: (hh, bh) => {
            const Bh = Vh.current;
            if (null !== Bh) {
              for (const [bh, xh] of Object.entries(vh)) Bh.classList.toggle(xh, bh === hh);
              if ("charging" === hh) Zh = Bx(kh.current);
              else if ("idle" === hh) {
                var Oh;
                null === (Oh = Zh) || void 0 === Oh || Oh.cancel(), Zh = null
              }
              var Rh, nh;
              if ("armed" === hh && "charging" === bh && xh.current.onArmed(), "ready" === hh && UB.d.play("lockReady"), "locked" === hh) UB.d.play("lockLocked"), null === (Rh = (nh = xh.current).onLocked) || void 0 === Rh || Rh.call(nh);
              "locked" === bh && xh.current.onUnlocked()
            }
          }
        });
        return Bh.current = Rh, () => {
          Rh.cancel(), Bh.current = null
        }
      }), [hh]), kx(hh, (hh => {
        const bh = Bh.current;
        if (null === bh) return;
        const {
          keptBehindMovementPanels: Vh,
          resizeEnds: kh
        } = xh.current;
        "unlock" === hh.cause && hh.keepsMovement && Vh || "resize" === hh.cause && !(kh && hh.widthChanged) ? bh.suspendArming() : bh.suspend()
      })), Bh
    }
    const vx = "data-joystick-tap";

    function Zx(hh) {
      var bh, Bh;
      const xh = null === (bh = (Bh = hh).closest) || void 0 === bh ? void 0 : bh.call(Bh, `[${vx}]`);
      return xh instanceof HTMLElement ? xh : null
    }
    class Rx {
      constructor() {
        this.tap = null
      }
      get landed() {
        const hh = this.tap;
        return hh && {
          identifier: hh.id,
          clientX: hh.x,
          clientY: hh.y
        }
      }
      land(hh, bh) {
        null === this.tap && (this.tap = {
          key: hh,
          id: bh.identifier,
          x: bh.clientX,
          y: bh.clientY
        }, (0, ib.h)(hh, !0))
      }
      slidFrom(hh) {
        const bh = this.tap,
          Bh = bh ? hh.find((hh => hh.identifier === bh.id)) : void 0;
        if (!Bh || Math.hypot(Bh.clientX - bh.x, Bh.clientY - bh.y) <= 12) return null;
        const xh = this.landed;
        return this.end(!1), xh
      }
      end(hh) {
        const bh = this.tap;
        bh && (this.tap = null, (0, ib.h)(bh.key, !1), hh && bh.key.click())
      }
    }
    var nx = Bh(4997);

    function ox(hh, bh, Bh) {
      const xh = function(hh, bh, Bh) {
        const xh = Bh.map((Bh => ({
            left: Math.max(0, Bh.left),
            top: Math.max(0, Bh.top),
            right: Math.min(hh, Bh.right),
            bottom: Math.min(bh, Bh.bottom)
          }))).filter((hh => hh.right > hh.left && hh.bottom > hh.top)),
          Vh = [...new Set([0, bh, ...xh.flatMap((hh => [hh.top, hh.bottom]))])].sort(((hh, bh) => hh - bh)),
          kh = [];
        for (let Oh = 0; Oh < Vh.length - 1; Oh++) {
          const bh = Vh[Oh],
            Bh = Vh[Oh + 1],
            vh = xh.filter((hh => hh.top <= bh && hh.bottom >= Bh)).map((hh => [hh.left, hh.right])).sort(((hh, bh) => hh[0] - bh[0]));
          let Zh = 0;
          for (const [hh, xh] of vh) hh > Zh && kh.push({
            left: Zh,
            top: bh,
            right: hh,
            bottom: Bh
          }), Zh = Math.max(Zh, xh);
          Zh < hh && kh.push({
            left: Zh,
            top: bh,
            right: hh,
            bottom: Bh
          })
        }
        return kh
      }(hh, bh, Bh);
      if (0 === xh.length) return 'path("M0 0Z")';
      if (1 === xh.length && 0 === xh[0].left && 0 === xh[0].top && xh[0].right === hh && xh[0].bottom === bh) return "";
      const Vh = hh => Math.round(10 * hh) / 10;
      return `path("${xh.map((hh=>`M${Vh(hh.left)} ${Vh(hh.top)}H${Vh(hh.right)}V${Vh(hh.bottom)}H${Vh(hh.left)}Z`)).join("")}")`
    }

    function Wx(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Vh = [],
        kh = 2 * Bh / xh;
      for (let Oh = 0; Oh < xh; Oh++) {
        const xh = bh - Bh + Oh * kh,
          vh = xh + kh,
          Zh = Math.min(Math.max(bh, xh), vh) - bh,
          Rh = Math.sqrt(Math.max(0, Bh * Bh - Zh * Zh));
        Vh.push({
          left: hh - Rh,
          top: xh,
          right: hh + Rh,
          bottom: vh
        })
      }
      return Vh
    }
    var Tx = Bh(8204);

    function Hx(hh) {
      const bh = hh.getBoundingClientRect(),
        Bh = {
          left: bh.left,
          top: bh.top,
          right: bh.right,
          bottom: bh.bottom
        },
        xh = (0, DB.i)(hh);
      if (xh.whole) return [Bh];
      const Vh = function(hh) {
          const bh = hh.right - hh.left,
            Bh = hh.bottom - hh.top,
            xh = Math.min(bh, Bh) / 2,
            Vh = (hh.left + hh.right) / 2,
            kh = (hh.top + hh.bottom) / 2;
          return bh >= Bh ? [{
            left: hh.left + xh,
            top: hh.top,
            right: hh.right - xh,
            bottom: hh.bottom
          }, ...Wx(hh.left + xh, kh, xh), ...Wx(hh.right - xh, kh, xh)] : [{
            left: hh.left,
            top: hh.top + xh,
            right: hh.right,
            bottom: hh.bottom - xh
          }, ...Wx(Vh, hh.top + xh, xh), ...Wx(Vh, hh.bottom - xh, xh)]
        }(Bh),
        kh = xh.keyBox;
      if (kh) {
        const hh = (Bh.left + Bh.right) / 2,
          bh = (Bh.top + Bh.bottom) / 2;
        Vh.push({
          left: hh - kh.width / 2,
          top: bh - kh.height / 2,
          right: hh + kh.width / 2,
          bottom: bh + kh.height / 2
        })
      }
      return Vh
    }

    function tx(hh) {
      const bh = hh.getBoundingClientRect();
      return 0 === bh.width && 0 === bh.height || "visible" !== getComputedStyle(hh).visibility ? [] : [(0, Tx.m)(bh, 44)]
    }

    function fx(hh, bh) {
      (0, kh.useEffect)((() => {
        const Bh = hh.current;
        if (!bh || !Bh) return;
        const xh = () => {
          const hh = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            bh = hh.find((hh => hh.classList.contains("TouchInteractHit")));
          bh !== Vh && (Vh && kh.unobserve(Vh), Vh = bh, bh && kh.observe(bh));
          const xh = Array.from(document.querySelectorAll(Hb.e)),
            Oh = [...hh.flatMap((hh => Hx(hh))), ...xh.flatMap(tx)],
            vh = function(hh, bh) {
              const Bh = bh.map((bh => ({
                left: bh.left - hh.left,
                top: bh.top - hh.top,
                right: bh.right - hh.left,
                bottom: bh.bottom - hh.top
              })));
              return ox(Math.ceil(hh.width), Math.ceil(hh.height), Bh)
            }(Bh.getBoundingClientRect(), Oh);
          Bh.style.clipPath !== vh && (Bh.style.clipPath = vh)
        };
        let Vh;
        const kh = new ResizeObserver((() => {
          xh()
        }));
        xh(), kh.observe(Bh);
        const Oh = Bh.closest(".InGameUi"),
          vh = new MutationObserver(xh);
        Oh && vh.observe(Oh, {
          attributes: !0,
          attributeFilter: ["class", TB.k]
        });
        const Zh = [(0, Th.m)(tb.c, xh), (0, Th.m)(Hb.v, xh), (0, Th.m)(Hb.i, xh)];
        return () => {
          kh.disconnect(), vh.disconnect();
          for (const hh of Zh) hh();
          Bh.style.clipPath = ""
        }
      }), [hh, bh])
    }
    var Xx = Bh(7390);

    function Kx(hh) {
      let {
        onMove: bh,
        mode: Bh,
        speedCurve: xh,
        autorun: Vh = !1,
        keys: Oh
      } = hh;
      const vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null),
        Rh = (0, kh.useRef)(null),
        nh = (0, kh.useRef)(null),
        Wh = (0, kh.useRef)(null),
        th = (0, kh.useRef)(null),
        fh = (0, kh.useRef)(null),
        Xh = (0, kh.useRef)(new Rx).current,
        Kh = (0, kh.useRef)(null),
        wh = (0, kh.useRef)(null),
        lh = (0, kh.useRef)(null),
        ih = (0, kh.useRef)(!1),
        Yh = (0, kh.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: Qh
        } = (0, Ch.D)(),
        Lh = (0, Xx.t)(Bh),
        ph = (0, mh.m)(["notchSize"]).notchSize,
        dh = ph.left,
        Ih = (0, kh.useRef)(16),
        Jh = (0, nx.f)(),
        [Sh, ah, Nh] = "pinned" === Bh ? (0, bx.o)("joystick") : (0, bx.D)(Jh.hudElements, "joystick"),
        Fh = "pinned" === Bh ? null : Jh.hudSafe,
        sh = Math.max(Xx.q, Xx.s * Nh);
      fx(Zh, "pinned" !== Bh);
      const qh = function(hh, bh, Bh, xh, Vh) {
        const Oh = (0, kh.useRef)(null),
          vh = () => {
            clearInterval(Oh.current), Oh.current = null
          },
          Zh = Ox(hh, {
            create: hh => new hx(hh),
            elementRef: bh,
            ringRef: Bh,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Vh,
            onLocked: () => {
              Oh.current = setInterval((() => {
                Hh.gameBridge.lookup("dropAhead", null) && (UB.d.play("autorunLedgeStop"), Zh.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              vh(), xh()
            }
          });
        return (0, kh.useEffect)((() => vh), []), Zh
      }(Vh, Rh, Kh, (() => {
        rh(), Ph()
      }), (() => {
        zh(), null === lh.current && qh.current.suspend()
      }));

      function zh() {
        const hh = Rh.current.getBoundingClientRect();
        lh.current = yB(wh.current, hh, 80, PB(`.TouchInventoryKey, .TouchSprintKey, ${Hb.e}`)), ih.current = null !== lh.current && rB(Yh.current, lh.current)
      }

      function ch() {
        const {
          innerWidth: hh,
          innerHeight: bh
        } = window, Bh = (0, Hb.O)(Fh, hh, bh, (0, Hb.X)(ph, hh, bh), Ih.current);
        return {
          left: Bh[3],
          bottom: Bh[2]
        }
      }

      function Dh() {
        const {
          innerWidth: hh,
          innerHeight: bh
        } = window, Bh = ch(), xh = dh * hh / 100 + Bh.left, Vh = vh.current.offsetHeight || bh, kh = ((0, wb.i)(hh, bh) ? Xx.j : Xx.i) + Bh.bottom;
        return {
          x: Math.min(hh - sh, Math.max(sh, xh + Xx.m + Sh * hh)),
          y: Math.min(Vh - sh, Math.max(sh, Vh - kh + ah * Vh))
        }
      }

      function jh(hh) {
        Rh.current.style.transform = `translate(${hh.x-sh}px, ${hh.y-sh}px)`
      }

      function eh(hh) {
        const bh = Rh.current;
        bh.classList.add("Resting"), bh.classList.remove("AutorunHome"), bh.classList.toggle("Returning", hh), bh.style.display = "fixed_hidden" === Bh ? "none" : "block", jh(Dh())
      }

      function Gh() {
        var hh;
        if (null !== (hh = qh.current) && void 0 !== hh && hh.locked) {
          const hh = Rh.current;
          hh.classList.remove("Resting", "Returning"), hh.classList.add("AutorunHome"), hh.style.display = "block", jh(Dh())
        } else eh(!1)
      }
      const yh = (0, kh.useRef)({
        rehomeFixed: Gh,
        release: Uh
      });

      function Ph() {
        Lh ? eh("fixed_shown" === Bh) : "floating" === Bh && (Rh.current.style.display = "none"), bh({
          x: 0,
          y: 0
        })
      }

      function rh() {
        th.current = null, fh.current = null, Wh.current = null, Rh.current.classList.remove("Held"), nh.current.style.transform = "translate(-50%, -50%)"
      }

      function Uh(hh) {
        rh();
        const Bh = qh.current;
        hh && null !== Bh && void 0 !== Bh && Bh.lift() ? bh({
          x: 0,
          y: -Bh.lockedSpeed
        }) : (null === Bh || void 0 === Bh || Bh.cancel(), Ph())
      }

      function Ah(hh) {
        var bh;
        if (th.current = hh.identifier, fh.current = {
            identifier: hh.identifier,
            clientX: hh.clientX,
            clientY: hh.clientY
          }, null === (bh = qh.current) || void 0 === bh || bh.startTouch(), Rh.current.classList.add("Held"), Rh.current.classList.remove(eB), "pinned" === Bh) {
          const hh = Rh.current.getBoundingClientRect();
          Wh.current = {
            x: hh.left + hh.width / 2,
            y: hh.top + hh.height / 2
          }
        } else {
          Wh.current = {
            x: hh.clientX,
            y: hh.clientY
          }, Rh.current.classList.remove("Resting", "Returning", "AutorunHome"), Rh.current.style.display = "block";
          const bh = vh.current.getBoundingClientRect();
          jh({
            x: hh.clientX - bh.left,
            y: hh.clientY - bh.top
          }), Vh && (Yh.current = {
            clientX: hh.clientX,
            clientY: hh.clientY
          }, zh())
        }
      }

      function Mh(hh) {
        const Bh = Xh.slidFrom(Array.from(hh.touches));
        Bh && null === th.current && Ah(Bh);
        const Vh = Array.from(hh.touches).find((hh => hh.identifier === th.current));
        if (null === Wh.current || null === th.current || (0, ob.K)(Vh)) return;
        const kh = qh.current,
          Oh = Vh.clientX - Wh.current.x,
          vh = Vh.clientY - Wh.current.y,
          Zh = Math.hypot(Oh, vh),
          Rh = Zh > 0 ? Math.min(1, sh / Zh) : 0,
          oh = Oh * Rh,
          Th = vh * Rh,
          Hh = Math.hypot(oh, Th) / sh,
          fh = xh && Hh > 0 ? xh(Hh) / Hh : 1;
        nh.current.style.transform = `translate(calc(-50% + ${oh}px), calc(-50% + ${Th}px))`;
        const Kh = oh / sh,
          mh = Th / sh;
        if (bh({
            x: Kh * fh,
            y: mh * fh
          }), null !== kh && null !== lh.current) {
          kh.move(Kh, mh, Hh * fh), Yh.current = {
            clientX: Vh.clientX,
            clientY: Vh.clientY
          };
          const hh = ih.current;
          ih.current = rB(Vh, lh.current), ih.current !== hh && kh.target(ih.current)
        }
      }
      return yh.current = {
          rehomeFixed: Gh,
          release: Uh
        }, (0, kh.useLayoutEffect)((() => {
          if (!Lh) return;
          const hh = () => {
            Ih.current = (0, Hb.$)(document)
          };
          hh(), null === th.current && yh.current.rehomeFixed();
          const bh = () => {
              hh(), null === th.current && yh.current.rehomeFixed()
            },
            Bh = new ResizeObserver(bh);
          Bh.observe(vh.current);
          const xh = (0, Th.m)(Hb.i, bh),
            Vh = Rh.current;
          return () => {
            Bh.disconnect(), xh(), Vh.classList.remove("Resting", "Returning", "AutorunHome"), null === th.current && (Vh.style.display = "", Vh.style.transform = "")
          }
        }), [Lh, Bh, ph, Sh, ah, sh, Fh]),
        function(hh, bh, Bh) {
          (0, kh.useLayoutEffect)((() => {
            const xh = hh.current;
            if (xh.classList.toggle(eB, "floating" === bh && "" === xh.style.display), "floating" !== bh) return;
            const Vh = document.documentElement.style;
            return Vh.setProperty(GB, 2 * Bh + "px"), () => {
              Vh.removeProperty(GB)
            }
          }), [hh, bh, Bh])
        }(Rh, Bh, sh), (0, kh.useEffect)((() => {
          const hh = (hh, bh) => {
              if (null === bh) return null;
              const Bh = tB(hh.changedTouches, bh.identifier),
                xh = "touchstart" === hh.type && null !== Bh && (Bh.clientX !== bh.clientX || Bh.clientY !== bh.clientY);
              return fB(hh.touches, bh.identifier) && !xh ? null : {
                lifted: "touchend" === hh.type && null !== Bh
              }
            },
            bh = bh => {
              const Bh = hh(bh, fh.current);
              Bh && yh.current.release(Bh.lifted);
              const xh = hh(bh, Xh.landed);
              xh && Xh.end(xh.lifted)
            },
            Bh = () => {
              null !== th.current && yh.current.release(!1), Xh.end(!1)
            },
            xh = () => {
              "hidden" === document.visibilityState && Bh()
            };
          document.addEventListener("touchstart", bh, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", bh, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", bh, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", bh, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Bh), document.addEventListener("visibilitychange", xh);
          const Vh = (0, Vx.r)((hh => {
            let {
              keepsMovement: bh
            } = hh;
            bh || Bh()
          }));
          return () => {
            Vh(), document.removeEventListener("touchstart", bh, {
              capture: !0
            }), document.removeEventListener("touchmove", bh, {
              capture: !0
            }), document.removeEventListener("touchend", bh, {
              capture: !0
            }), document.removeEventListener("touchcancel", bh, {
              capture: !0
            }), window.removeEventListener("blur", Bh), document.removeEventListener("visibilitychange", xh)
          }
        }), []), (0, kh.useEffect)((() => {
          const hh = vh.current,
            bh = hh => {
              hh.preventDefault()
            };
          return hh.addEventListener("touchstart", bh, {
            passive: !1
          }), () => {
            hh.removeEventListener("touchstart", bh)
          }
        }), []), (0, oh.jsxs)("div", {
          ref: vh,
          className: "JoystickZone",
          style: Lh && (Sh > 0 || Nh > 1 || ch().left > 0) ? {
            width: `max(35vw, calc(${dh+100*Sh}vw + ${ch().left+Xx.m+sh+24}px))`
          } : void 0,
          onTouchStart: function(hh) {
            const bh = Array.from(hh.changedTouches).filter((hh => {
              var bh;
              return null === (bh = vh.current) || void 0 === bh ? void 0 : bh.contains(hh.target)
            }));
            for (const xh of bh) {
              const hh = Zx(xh.target);
              hh && Xh.land(hh, xh)
            }
            const Bh = bh.find((hh => null === Zx(hh.target)));
            Bh && null === th.current && (Ah(Bh), Mh(hh))
          },
          onTouchMove: Mh,
          children: [(0, oh.jsx)("div", {
            ref: Zh,
            className: "JoystickTouchLayer"
          }), (0, oh.jsxs)("div", {
            ref: Rh,
            className: "Joystick",
            style: {
              width: 2 * sh + "px",
              height: 2 * sh + "px",
              transform: "pinned" === Bh ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, oh.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * sh + "px",
                height: 2 * sh + "px"
              }
            }), Vh && (0, oh.jsxs)(oh.Fragment, {
              children: [(0, oh.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, oh.jsx)("circle", {
                  ref: Kh,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, oh.jsxs)("div", {
                ref: wh,
                className: "AutorunTarget",
                children: [(0, oh.jsx)(gh.b, {
                  name: "lock"
                }), Qh("settingsMenu:autoRun")]
              })]
            }), (0, oh.jsx)("div", {
              ref: nh,
              className: "JoystickKnob",
              style: {
                width: `${sh}px`,
                height: `${sh}px`
              }
            })]
          }), Oh]
        })
    }
    const mx = .35,
      wx = .22;

    function lx(hh) {
      if (hh < .1) return 0;
      if (hh < mx) {
        const bh = (hh - .1) / (mx - .1);
        return .06 + .16 * bh * bh
      }
      return hh < .85 ? wx + .78 * (hh - mx) / .5 : 1
    }
    var Cx = Bh(42818);
    class ix extends MB {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(hh, bh) {
        this.start = {
          x: hh,
          y: bh
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(hh, bh, Bh) {
        const xh = Math.hypot(hh - this.start.x, bh - this.start.y) <= 12;
        this.moved ||= !xh;
        const Vh = null !== Bh && bh < this.start.y - 12 && rB({
          clientX: hh,
          clientY: bh
        }, Bh);
        this.hold(!this.moved, xh || Vh)
      }
    }
    var Yx = Bh(42824);

    function Qx(hh, bh) {
      return null === bh ? null : tB(hh.nativeEvent.changedTouches, bh.id)
    }

    function Lx(hh) {
      let {
        lockable: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), xh = (0, kh.useRef)(!1);
      (0, Cx.m)(zB.w.Jump, xh);
      const Vh = (0, kh.useRef)(null),
        Oh = (0, kh.useRef)(null),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null),
        Rh = (0, kh.useRef)(null),
        nh = (0, kh.useRef)(null),
        Wh = (0, kh.useRef)(!1),
        Th = (hh, bh) => {
          xh.current = hh, (0, cB.A)(zB.w.Jump, hh, bh)
        },
        Hh = function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          xh.current && (Vh.current && (0, ib.h)(Vh.current, !1), Th(!1, hh))
        },
        th = Ox(bh, {
          create: hh => new ix(hh),
          elementRef: Vh,
          ringRef: Oh,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const hh = Vh.current.getBoundingClientRect(),
              bh = vh.current.parentElement,
              Bh = bh.getBoundingClientRect(),
              xh = {
                left: Bh.left + bh.clientLeft,
                top: Bh.top + bh.clientTop,
                right: Bh.right - bh.clientLeft,
                bottom: Bh.bottom - bh.clientTop
              };
            if (Rh.current = yB(vh.current, xh, 16, PB(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Hb.e}`)), null === Rh.current) return void th.current.suspend();
            const kh = Rh.current;
            nh.current = {
              left: Math.min(hh.left, kh.left),
              top: kh.top,
              right: Math.max(hh.right, kh.right),
              bottom: hh.bottom
            }, Wh.current = null !== Zh.current && rB({
              clientX: Zh.current.x,
              clientY: Zh.current.y
            }, kh)
          },
          onUnlocked: () => {
            null === Zh.current && Hh()
          }
        }),
        fh = hh => {
          var bh;
          Zh.current = null, null === (bh = th.current) || void 0 === bh || bh.cancel(), Hh(hh)
        },
        Xh = (0, Yx.d)((() => {
          fh()
        })),
        Kh = hh => {
          const bh = Zh.current;
          var Bh;
          return null === bh ? null !== (Bh = th.current) && void 0 !== Bh && Bh.locked ? null : "lifted" : Qx(hh, bh) ? "lifted" : fB(hh.nativeEvent.touches, bh.id) ? null : "dropped"
        };
      return (0, oh.jsxs)(Cx.b, {
        ref: Vh,
        slot: Cx.e.Jump,
        className: "JumpKey",
        onTouchStart: hh => {
          Xh.onTouchStart(hh), (0, ib.h)(hh.currentTarget, !0), null === Zh.current || fB(hh.nativeEvent.touches, Zh.current.id) || fh();
          const bh = hh.changedTouches[0];
          var Bh;
          null === Zh.current && bh && (Zh.current = {
            id: bh.identifier,
            x: bh.clientX,
            y: bh.clientY
          }, null === (Bh = th.current) || void 0 === Bh || Bh.press(bh.clientX, bh.clientY));
          xh.current || Th(!0, hh.nativeEvent)
        },
        onTouchMove: hh => {
          const bh = Zh.current,
            Bh = Qx(hh, bh);
          if (!Bh) return;
          const xh = th.current;
          if (null === xh || void 0 === xh || xh.move(Bh.clientX, Bh.clientY, nh.current), null !== xh && void 0 !== xh && xh.offered) {
            const hh = rB(Bh, Rh.current);
            hh !== Wh.current && (Wh.current = hh, xh.target(hh))
          }
          bh.x = Bh.clientX, bh.y = Bh.clientY
        },
        onTouchEnd: hh => {
          var bh;
          Xh.onTouchEnd(hh);
          const Bh = Kh(hh);
          null !== Bh && ("dropped" !== Bh ? (Zh.current = null, null !== (bh = th.current) && void 0 !== bh && bh.lift() ? (0, ib.h)(hh.currentTarget, !1) : Hh(hh.nativeEvent)) : fh(hh.nativeEvent))
        },
        onTouchCancel: hh => {
          Xh.onTouchCancel(hh), null !== Kh(hh) && fh(hh.nativeEvent)
        },
        children: [(0, oh.jsx)(gh.b, {
          name: "arrow-up-from-line"
        }), bh && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, oh.jsx)(gh.b, {
              name: "lock"
            })
          }), (0, oh.jsx)(xx, {
            ref: Oh,
            className: "JumpLockRing"
          }), (0, oh.jsxs)("div", {
            ref: vh,
            className: "JumpLockTarget",
            children: [(0, oh.jsx)(gh.b, {
              name: "lock"
            }), Bh("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var px = Bh(2229);

    function dx(hh) {
      let {
        hidden: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), xh = (0, wh.h)("useInventory"), Vh = (0, kh.useRef)(null), Oh = (0, kh.useRef)(null), vh = (0, kh.useRef)(null), Zh = () => {
        var hh;
        const bh = vh.current;
        null !== bh && (vh.current = null, clearTimeout(bh.timer), bh.ring.cancel(), bh.stopWatching(), null === (hh = Vh.current) || void 0 === hh || hh.classList.remove("DropKeyCharging"))
      }, Rh = () => {
        Zh(), Vh.current && (0, ib.h)(Vh.current, !1)
      }, nh = hh => {
        null !== vh.current && vh.current.pointerId !== hh.pointerId || Rh()
      };
      (0, Ph.e)("hotbarSlotRequested", Zh), (0, Ph.e)("hotbarScrolled", Zh);
      const Wh = !1 !== xh;
      kx(Wh, Rh), (0, kh.useEffect)((() => {
        !bh && Wh || Rh()
      }), [bh, Wh]), (0, kh.useEffect)((() => Zh), []);
      const Th = (0, Yx.d)(Rh, {
        pressesOnPointerDown: !0
      });
      return Wh ? (0, oh.jsxs)(Cx.b, {
        ref: Vh,
        slot: Cx.e.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Bh("touchKeys:drop"),
        ...Th,
        onPointerDown: hh => {
          (0, ib.h)(hh.currentTarget, !0), "touch" !== hh.pointerType && (0, px.c)(hh.currentTarget, hh.pointerId), Zh();
          const bh = hh.nativeEvent;
          if (!(0, cB.i)(zB.w.Drop, bh)) return;
          hh.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Bh
          } = bh, xh = hh => {
            hh.pointerId !== Bh && Rh()
          };
          window.addEventListener("pointerdown", xh, {
            capture: !0
          });
          let Vh = () => {};
          if (null === Hh.gameBridge.untilState("hotbar")) {
            const hh = Hh.gameBridge.latest("hotbar").selectedSlot;
            Vh = Hh.gameBridge.subscribe("hotbar", (bh => {
              bh.selectedSlot !== hh && Rh()
            }))
          }
          const {
            isTrusted: kh
          } = bh;
          vh.current = {
            pointerId: Bh,
            ring: Bx(Oh.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", xh, {
                capture: !0
              }), Vh()
            },
            timer: setTimeout((() => {
              Zh(), (0, cB.i)(zB.w.DropStack, {
                isTrusted: kh,
                timeStamp: performance.now()
              }) && UB.d.play("lockLocked")
            }), AB)
          }
        },
        onPointerUp: nh,
        onPointerCancel: nh,
        onPointerMove: hh => {
          null !== vh.current && (vh.current.pointerId !== hh.pointerId || rB(hh, hh.currentTarget.getBoundingClientRect()) || Rh())
        },
        children: [(0, oh.jsx)(gh.b, {
          name: "hand-holding-box"
        }), (0, oh.jsx)(xx, {
          ref: Oh,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Ix = Bh(13664);

    function Jx(hh) {
      let {
        atHome: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), xh = (0, Ix.k)((0, wh.h)("runningSpeed"), (0, wh.h)("walkingSpeed")), Vh = (0, bx.w)((0, nx.f)().hudElements, "sprint"), Oh = (0, Rh.i)(Ix.b, (0, Ix.f)()), Zh = (0, Jb.b)(), nh = xh && !Zh, Wh = (0, kh.useRef)(null), [Th, Hh] = function(hh) {
        const [bh, Bh] = (0, kh.useState)(!1);
        return (0, kh.useEffect)((() => {
          if (!bh) return;
          const xh = bh => {
              Array.from(bh.touches).some((bh => {
                var Bh;
                return null === (Bh = hh.current) || void 0 === Bh ? void 0 : Bh.contains(bh.target)
              })) || Bh(!1)
            },
            Vh = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const hh of Vh) document.addEventListener(hh, xh, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const hh of Vh) document.removeEventListener(hh, xh, {
              capture: !0
            })
          }
        }), [bh, hh]), [bh, () => {
          Bh(!0)
        }]
      }(Wh);
      return (0, kh.useEffect)((() => {
        xh && !Vh || (0, Ix.j)(!0)
      }), [xh, Vh]), (0, kh.useEffect)((() => () => {
        (0, Ix.j)(!0)
      }), []), nh || Th ? (0, oh.jsx)("div", {
        ref: Wh,
        className: nh ? vh()("TouchSprintHit", {
          AtHome: bh
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": Oh,
        "aria-label": Bh("touchKeys:sprint"),
        [vx]: "",
        style: nh ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: Hh,
        onClick: () => {
          nh && (0, Ix.j)(!(0, Ix.f)())
        },
        children: (0, oh.jsx)("div", {
          className: nh ? vh()("TouchKey TouchSprintKey", {
            Lit: Oh
          }) : void 0,
          children: (0, oh.jsx)(gh.b, {
            name: Oh ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const Sx = new WeakMap;
    class ax {
      constructor(hh) {
        this.zones = hh, this.followed = new Map, this.onStart = hh => {
          if (this.releaseMissing(hh.touches), hh.target instanceof HTMLCanvasElement)
            for (let Bh = 0; Bh < hh.changedTouches.length; Bh++) {
              var bh;
              const {
                identifier: xh,
                clientX: Vh,
                clientY: kh
              } = hh.changedTouches[Bh];
              this.release(xh);
              const Oh = this.zones.hitZone(Vh, kh);
              if (!Oh) continue;
              const {
                key: vh
              } = Oh;
              null === (bh = Sx.get(vh)) || void 0 === bh || bh.cancel();
              const Zh = {
                hit: Oh.element,
                key: vh,
                x: Oh.x,
                y: Oh.y,
                reach: .6 * Oh.radius
              };
              this.followed.set(xh, Zh), (0, ib.h)(Oh.element, !0), Nx(Zh, Vh, kh)
            }
        }, this.onMove = hh => {
          this.releaseMissing(hh.touches);
          for (let bh = 0; bh < hh.changedTouches.length; bh++) {
            const {
              identifier: Bh,
              clientX: xh,
              clientY: Vh
            } = hh.changedTouches[bh], kh = this.followed.get(Bh);
            kh && Nx(kh, xh, Vh)
          }
        }, this.onEnd = hh => {
          for (let bh = 0; bh < hh.changedTouches.length; bh++) this.release(hh.changedTouches[bh].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const hh = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, hh), document.addEventListener("touchmove", this.onMove, hh), document.addEventListener("touchend", this.onEnd, hh), document.addEventListener("touchcancel", this.onEnd, hh), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(hh) {
        for (const bh of [...this.followed.keys()]) fB(hh, bh) || this.release(bh)
      }
      releaseAll() {
        for (const hh of [...this.followed.keys()]) this.release(hh)
      }
      release(hh) {
        const bh = this.followed.get(hh);
        if (!bh) return;
        this.followed.delete(hh);
        for (const Vh of this.followed.values())
          if (Vh.key === bh.key) return;
        (0, ib.h)(bh.hit, !1);
        const {
          key: Bh
        } = bh, xh = Bh.style.translate;
        Bh.style.translate = "", xh && Sx.set(Bh, Bh.animate({
          translate: [xh, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Nx(hh, bh, Bh) {
      let {
        key: xh,
        x: Vh,
        y: kh,
        reach: Oh
      } = hh;
      const vh = bh - Vh,
        Zh = Bh - kh,
        Rh = Math.min(1, Oh / (Math.hypot(vh, Zh) || 1));
      xh.style.translate = `${vh*Rh}px ${Zh*Rh}px`
    }
    var gx = Bh(1804);
    const Fx = "threeFingerHintShown",
      sx = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let qx = 0,
      zx = !1;

    function cx() {
      const hh = new Set;
      let bh = -1 / 0,
        Bh = -1 / 0,
        xh = null,
        kh = 0;
      const Oh = () => {
          hh.clear()
        },
        vh = Oh => {
          if (Oh.touches.length > 0) return;
          for (let bh = 0; bh < Oh.changedTouches.length; bh++) hh.add(Oh.changedTouches[bh].identifier);
          const vh = hh.size;
          if (vh < 3 || !(0, Vx.E)()) return;
          if (kh = vh, null !== xh) return;
          const Zh = performance.now(),
            Rh = bh >= Zh - 200;
          xh = setTimeout((() => {
            if (xh = null, !(0, Vx.E)()) return;
            const hh = Bh >= Zh - 200 || document.hidden;
            ! function(hh, bh) {
              var Bh;
              const xh = (0, kB.getOperatingSystem)();
              qx < 5 && (qx++, (0, Vh.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === bh ? `${xh}:${hh}` : `${xh}:${hh}:${bh}`
              })), null === bh && (zx || !0 === lh.e.getItem(Fx) || (zx = !0, lh.e.setItem(Fx, !0), gx.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Bh = sx[xh]) && void 0 !== Bh ? Bh : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(kh, hh ? "hide" : Rh ? "blur" : null)
          }), 500)
        },
        Zh = () => {
          Bh = performance.now()
        },
        Rh = () => {
          bh = performance.now()
        },
        nh = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", Oh, nh), document.addEventListener("touchcancel", vh, nh), document.addEventListener("visibilitychange", Zh), window.addEventListener("blur", Rh), window.addEventListener("resize", Zh), window.addEventListener("orientationchange", Zh), () => {
        document.removeEventListener("touchstart", Oh, nh), document.removeEventListener("touchcancel", vh, nh), document.removeEventListener("visibilitychange", Zh), window.removeEventListener("blur", Rh), window.removeEventListener("resize", Zh), window.removeEventListener("orientationchange", Zh), null !== xh && clearTimeout(xh)
      }
    }
    var Dx = Bh(42832);
    const jx = () => {
      const hh = (0, Ib.i)(),
        bh = (0, Ah.A)(),
        Bh = (0, jh.h)();
      return hh || bh || Bh
    };

    function ex(hh) {
      (0, DB.m)(hh.x, hh.y), 0 === hh.x && 0 === hh.y || Th.i.OW("stickMoved")
    }
    const Gx = (0, kh.memo)((function() {
        const hh = jx(),
          bh = (0, Jb.b)(),
          {
            joystickMode: Bh,
            touchSpeedCurve: xh,
            autorun: Vh
          } = (0, mh.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, kh.useEffect)((() => ((0, jB.e)(zB.z.TouchControls, zB.z.TouchControls), () => {
          (0, jB.e)(zB.z.TouchControls, 0), (0, DB.m)(0, 0)
        })), []), (0, kh.useEffect)(cx, []), (0, oh.jsx)("div", {
          className: vh()("TouchMovementWrapper", {
            Hidden: hh,
            UnderInventory: bh
          }),
          "data-camera-keeper": "",
          children: (0, oh.jsx)(Kx, {
            onMove: ex,
            mode: Bh,
            speedCurve: xh ? lx : void 0,
            autorun: Vh,
            keys: (0, oh.jsx)(Jx, {
              atHome: !(0, Xx.t)(Bh)
            })
          })
        })
      })),
      yx = (0, kh.memo)((function() {
        const hh = jx(),
          bh = (0, Jb.b)(),
          Bh = hh || bh,
          {
            clientEscMenuOptions: xh
          } = (0, mh.m)(["clientEscMenuOptions"]),
          Vh = xh.touchActionButtons;
        (0, kh.useEffect)((() => new ax(DB.j).start()), []), (0, kh.useEffect)((() => {
          Th.i.OW(tb.c)
        }), [Bh]);
        const Oh = (0, kh.useRef)(null),
          Zh = (0, mb.g)(Vh, Oh);
        return (0, oh.jsxs)("div", {
          ref: Oh,
          className: vh()("TouchComponentsButtons", {
            Hidden: Bh
          }),
          "data-camera-keeper": "",
          children: [(0, oh.jsx)(Lx, {
            lockable: xh.jumpLock && !Bh
          }), (0, oh.jsx)(VV, {
            hidden: Bh,
            actionButtons: Vh,
            contextSlots: Zh
          }), (0, oh.jsx)(Px, {}), (0, oh.jsx)(rx, {}), (0, oh.jsx)(dx, {
            hidden: Bh
          })]
        })
      }));

    function Px() {
      const hh = (0, wh.h)("canCrouch"),
        bh = (0, Ph.m)("crouching"),
        {
          keyRef: Bh,
          handlers: xh
        } = (0, Cx.i)(zB.w.Crouch, !1 !== hh),
        Vh = (0, Dx.i)();
      return !1 === hh ? null : (0, oh.jsx)(Cx.b, {
        ref: Bh,
        slot: Cx.e.Crouch,
        className: vh()("CrouchKey", {
          CrouchKeyHinted: Vh
        }),
        lit: bh,
        ...xh,
        children: (0, oh.jsx)(gh.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function rx() {
      const {
        t: hh
      } = (0, Ch.D)(), bh = (0, wh.h)("canUseZoomKey"), {
        keyRef: Bh,
        handlers: xh
      } = (0, Cx.i)(zB.w.Zoom, !1 !== bh);
      return !1 === bh ? null : (0, oh.jsx)(Cx.b, {
        ref: Bh,
        slot: Cx.e.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": hh("touchKeys:zoom"),
        ...xh,
        children: (0, oh.jsx)(gh.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Ux = [{
        icon: "arrows-rotate"
      }],
      Ax = [{
        icon: "Arrow"
      }],
      Mx = [{
        icon: "crosshairs"
      }],
      Ex = [{
        icon: "swords"
      }],
      ux = [{
        icon: "hand-back-point-up"
      }],
      hV = [{
        icon: "Firecracker"
      }];

    function bV(hh, bh, Bh, xh) {
      return {
        id: JSON.stringify(bh),
        render: Vh => (0, oh.jsx)(kV, {
          code: hh,
          slot: Vh,
          icon: bh,
          label: xh,
          hidden: Bh
        })
      }
    }

    function BV(hh, bh) {
      return {
        id: "fly",
        render: Bh => (0, oh.jsx)(xV, {
          slot: Bh,
          flying: hh,
          label: bh
        })
      }
    }

    function xV(hh) {
      let {
        slot: bh,
        flying: Bh,
        label: xh
      } = hh;
      return (0, oh.jsx)(Cx.b, {
        slot: bh,
        className: "FlyKey",
        lit: Bh,
        label: xh,
        ...(0, Cx.g)(((hh, bh) => {
          (0, cB.A)(zB.w.Fly, hh, bh)
        })),
        children: (0, oh.jsx)(gh.b, {
          name: "feather-pointed"
        })
      })
    }

    function VV(hh) {
      var bh, Bh, xh, Vh, kh, Oh;
      let {
        hidden: vh,
        actionButtons: Zh,
        contextSlots: Rh
      } = hh;
      const {
        t: nh
      } = (0, Ch.D)(), {
        gun: Wh,
        aimable: Th,
        chargeName: Hh,
        dashName: th
      } = (0, Ph.m)("heldItemAim"), fh = (0, Ph.m)("gliderBoostFuel"), {
        canFly: Xh,
        flying: Kh
      } = (0, Ph.m)("flight"), mh = (0, wh.h)("touchscreenActionButton"), lh = (0, bx.w)((0, nx.f)().hudElements, "extra"), ih = Wh ? Ux : mh, Yh = Th ? {
        icon: Ax,
        label: nh("touchKeys:aim")
      } : null, Qh = null !== Hh ? {
        icon: [{
          icon: Hh
        }]
      } : null, Lh = null !== th ? {
        icon: [{
          icon: th
        }],
        label: nh("touchKeys:dash"),
        zone: DB.d.Use
      } : null, ph = Wh && Yh ? {
        icon: Ex,
        label: nh("touchKeys:fire")
      } : null, dh = null !== (bh = null !== (Bh = null !== ph && void 0 !== ph ? ph : Yh) && void 0 !== Bh ? Bh : Qh) && void 0 !== bh ? bh : Lh, Ih = null !== (xh = null === (Vh = null !== (kh = null !== Qh && void 0 !== Qh ? Qh : Yh) && void 0 !== kh ? kh : Lh) || void 0 === Vh ? void 0 : Vh.icon) && void 0 !== xh ? xh : ux, Jh = [!Zh && dh ? bV(null !== (Oh = dh.zone) && void 0 !== Oh ? Oh : DB.d.Action2, dh.icon, vh, dh.label) : null, Wh ? bV(DB.d.Action3, Mx, vh, nh("touchKeys:scope")) : null, Xh ? BV(Kh, nh("touchKeys:fly")) : null];
      return (0, oh.jsxs)(oh.Fragment, {
        children: [ih && (0, oh.jsx)(kV, {
          code: DB.d.Action1,
          slot: Cx.e.Game,
          icon: ih,
          label: Wh ? nh("touchKeys:reload") : void 0,
          hidden: vh
        }, JSON.stringify(ih)), Zh && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(kV, {
            code: DB.d.Attack,
            slot: Cx.e.Attack,
            icon: Ex,
            name: nh("touchKeys:attack"),
            hidden: vh
          }), (!Wh || lh) && (0, oh.jsx)(kV, {
            code: DB.d.Use,
            slot: Cx.e.Use,
            icon: Ih,
            name: nh("touchKeys:use"),
            hidden: vh
          })]
        }), (0, Cx.f)(Jh, Rh), fh > 0 && (0, oh.jsx)(kV, {
          code: DB.d.Boost,
          slot: Cx.e.Context,
          className: "BoostKey",
          icon: hV,
          label: nh("touchKeys:boost", {
            fuel: fh > 99 ? "99+" : fh
          }),
          hidden: vh
        })]
      })
    }

    function kV(hh) {
      let {
        code: bh,
        slot: Bh,
        icon: xh,
        label: Vh,
        name: kh,
        hidden: Oh,
        className: Zh
      } = hh;
      const Rh = (0, Cx.n)(bh, Oh);
      return (0, oh.jsx)(Cx.b, {
        ref: Rh,
        slot: Bh,
        className: vh()("TouchActionKey", Zh),
        canvasZone: !0,
        label: Vh,
        role: void 0 !== kh ? "img" : void 0,
        "aria-label": kh,
        children: (0, oh.jsx)(nh.c, {
          text: xh
        })
      })
    }
    var OV = Bh(4668),
      vV = Bh(1088),
      ZV = Bh(42760),
      RV = Bh(1394),
      nV = Bh.n(RV);

    function oV(hh) {
      return "string" === typeof hh ? hh : "str" in hh && "string" === typeof hh.str ? hh.str : null
    }

    function WV(hh) {
      let bh = null,
        Bh = !1;
      for (let kh = 0; kh < hh.length; kh++) {
        const Oh = oV(hh[kh]);
        if (null === Oh) continue;
        const vh = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(Oh);
        if (null !== bh || null === vh && /\d/.test(Oh)) return null;
        if (null !== vh && (Bh || vh[1].includes("+"))) {
          var xh, Vh;
          const hh = null !== (xh = null === (Vh = vh[3]) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0;
          bh = {
            part: kh,
            before: vh[1],
            amount: Number(0 === hh ? vh[2] : `${vh[2]}.${vh[3]}`),
            decimals: hh
          }
        }
        Bh ||= Oh.includes("+")
      }
      return bh
    }

    function TV(hh) {
      return "string" === typeof hh ? "" : {
        ...hh,
        str: ""
      }
    }

    function HV(hh, bh) {
      const Bh = WV(hh),
        xh = WV(bh);
      if (null === Bh || null === xh || hh.length !== bh.length || Bh.part !== xh.part || Bh.before !== xh.before) return null;
      if (!hh.every(((hh, xh) => xh === Bh.part ? nV()(TV(hh), TV(bh[xh])) : nV()(hh, bh[xh])))) return null;
      const Vh = Math.max(Bh.decimals, xh.decimals);
      if (Vh > 20) return null;
      const kh = (Bh.amount + xh.amount).toFixed(Vh);
      if (Number(kh) > Number.MAX_SAFE_INTEGER) return null;
      const Oh = `${Bh.before}${0===Vh?kh:kh.replace(/\.?0+$/,"")} XP`;
      return hh.map(((hh, bh) => bh !== Bh.part ? hh : "string" === typeof hh ? Oh : {
        ...hh,
        str: Oh
      }))
    }

    function tV(hh) {
      return null !== WV(hh)
    }
    const fV = (0, kh.memo)((function() {
      (0, Lh.b)();
      const hh = (0, kh.useRef)([]),
        bh = (0, qh.c)(),
        Bh = (0, kh.useRef)(0),
        xh = (0, kh.useRef)(0),
        Vh = (0, kh.useRef)([]),
        Oh = (0, kh.useRef)(null);

      function vh(bh) {
        hh.current = hh.current.filter((hh => hh.id !== bh))
      }

      function Zh(Bh, xh, Vh, kh, Oh) {
        if (Oh && tV(Bh)) {
          const bh = hh.current.filter((hh => hh.isMessage && tV(hh.content)));
          bh.length >= 6 && (clearTimeout(bh[0].removeTimeout), vh(bh[0].id))
        }
        const Zh = (0, vV.g)(),
          Rh = setTimeout((() => {
            vh(Zh), bh()
          }), kh);
        Hh.gameBridge.send("recordFlyingMiddleText", {
          content: Bh,
          Vx: xh,
          angle: Vh,
          kx: kh
        }), hh.current.push({
          id: Zh,
          content: Bh,
          Vx: xh,
          kx: kh,
          removeTimeout: Rh,
          angle: Vh,
          isMessage: Oh
        }), bh()
      }
      return (0, Ph.e)("shotDamageToShow", (hh => {
        let {
          damage: bh,
          wasCrit: Bh,
          distance: xh
        } = hh;
        const Vh = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Zh(Bh ? [{
          str: bh.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [bh.toString()], xh, Vh, 1e3, !1)
      })), (0, Rh.h)("flyingMiddleMessage", (hh => {
        let {
          content: bh,
          Vx: kh,
          kx: vh
        } = hh, Rh = !1;
        for (let Bh = Vh.current.length - 1; Bh >= 0 && !Rh; Bh--) {
          const hh = Vh.current[Bh],
            xh = hh.Vx === kh && hh.kx === vh ? HV(hh.content, bh) : null;
          null !== xh && (hh.content = xh, Rh = !0)
        }
        Rh || Vh.current.push({
          content: bh,
          Vx: kh,
          kx: vh
        });
        const nh = () => {
          const {
            content: hh,
            Vx: bh,
            kx: kh
          } = Vh.current.shift(), Oh = function(hh) {
            const bh = -Math.PI / 4,
              Bh = Math.PI / 4,
              xh = Bh - bh,
              Vh = (1 + Math.sqrt(5)) / 2,
              kh = 2 * Math.PI / (Vh * Vh);
            let Oh = hh + kh;
            for (; Oh > Bh;) Oh -= xh;
            for (; Oh < bh;) Oh += xh;
            const vh = Math.PI / 6;
            if (Math.abs(Oh - hh) < vh) {
              Oh = hh + (Math.sign(Oh - hh) || 1) * vh, Oh > Bh && (Oh = hh - vh), Oh < bh && (Oh = hh + vh)
            }
            return Oh
          }(xh.current);
          xh.current = Oh, Bh.current = Date.now(), Zh(hh, bh, Oh, kh, !0)
        };
        if (!Oh.current) {
          const hh = () => {
            Vh.current.length > 0 && nh(), 0 === Vh.current.length && (clearInterval(Oh.current), Oh.current = null)
          };
          Oh.current = setInterval(hh, 200), Bh.current + 200 < Date.now() && hh()
        }
        for (; Vh.current.length > 4;) nh()
      })), (0, Rh.h)("forceFlyingMiddleMessage", (hh => {
        let {
          content: bh,
          Vx: Bh,
          angle: xh,
          kx: Vh
        } = hh;
        Zh(bh, Bh, xh, Vh, !0)
      })), (0, kh.useEffect)((() => () => {
        clearInterval(Oh.current), Oh.current = null;
        for (const bh of hh.current) clearTimeout(bh.removeTimeout)
      }), []), (0, ZV.f)(hh.current.some((hh => hh.isMessage))), (0, oh.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: hh.current.map((hh => {
          const {
            id: bh,
            content: Bh,
            Vx: xh,
            kx: Vh,
            angle: kh
          } = hh;
          return hh.pos || (hh.pos = function(hh, bh) {
            const Bh = 50 / (hh ** .7 * .35);
            return {
              x: Bh * Math.sin(bh),
              y: -Bh * Math.cos(bh)
            }
          }(xh, kh)), (0, oh.jsx)(XV, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Vh,
            enterActiveStyle: {
              transform: `translate(${hh.pos.x}vw, ${hh.pos.y}vh)`,
              transition: `transform ${Vh}ms ease-out`
            },
            children: (0, oh.jsx)("div", {
              children: (0, oh.jsx)(nh.c, {
                text: Bh
              })
            })
          }, bh)
        }))
      })
    }));

    function XV(hh) {
      let {
        children: bh,
        className: Bh,
        classNames: xh,
        timeout: Vh,
        enterActiveStyle: Oh
      } = hh;
      const [vh, Zh] = (0, kh.useState)(!1), [Rh, nh] = (0, kh.useState)(!1), Wh = (0, kh.useRef)(null);
      return (0, kh.useEffect)((() => {
        Zh(!0)
      }), []), (0, oh.jsx)(OV.c, {
        className: Bh,
        classNames: xh || Bh,
        in: vh,
        timeout: Vh,
        nodeRef: Wh,
        onEntering: () => {
          nh(!0)
        },
        children: (0, kh.cloneElement)(bh, {
          ref: Wh,
          style: Rh && Oh || void 0
        })
      })
    }
    var KV = Bh(42840);

    function mV() {
      var hh, bh;
      const Bh = (0, Ph.m)("health"),
        xh = null !== (hh = null === (bh = (0, wh.h)("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null;
      return (0, oh.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, oh.jsx)(KV.c, {
          placement: "statBars"
        }), (0, oh.jsx)(wV, {
          actualValue: Bh.shield,
          maxValue: Bh.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, oh.jsx)(wV, {
          actualValue: Bh.health,
          maxValue: Bh.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Vh = Bh.health, kh = Bh.maxHealth, null !== Vh && null !== kh && kh > 0 && Vh > 0 && Math.ceil(Vh) < .2 * kh && (0, oh.jsx)(lV, {
            health: Bh.health
          }, null !== xh && void 0 !== xh ? xh : ""))
        })]
      });
      var Vh, kh
    }

    function wV(hh) {
      let {
        actualValue: bh,
        maxValue: Bh,
        hideAtValue: xh,
        icon: Vh,
        className: kh,
        outline: Oh
      } = hh;
      return (0, Lh.f)(), null === bh || null === Bh || bh === xh || Bh === xh ? null : (0, oh.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, oh.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, oh.jsx)("div", {
            className: `BottomScreenStatBar ${kh}`,
            style: {
              transform: `scaleX(${Math.max(bh/Bh,0)})`,
              transformOrigin: "left center"
            }
          }), (0, oh.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, oh.jsx)(gh.b, {
              name: Vh
            }), ` ${Math.ceil(bh)}/${Bh}`]
          })]
        }), Oh]
      })
    }

    function lV(hh) {
      let {
        health: bh
      } = hh;
      const [Bh, xh] = (0, kh.useState)({
        health: bh,
        hits: 0
      });
      return bh !== Bh.health && xh({
        health: bh,
        hits: bh < Bh.health ? Bh.hits + 1 : Bh.hits
      }), (0, oh.jsx)("div", {
        className: "LowHealthOutline"
      }, Bh.hits)
    }
    var CV = Bh(39752),
      iV = Bh(7498),
      YV = Bh(101),
      QV = Bh(1546),
      LV = Bh(6190),
      pV = Bh(1924),
      dV = Bh(1738),
      IV = Bh(6926),
      JV = Bh(4088),
      SV = Bh(2678),
      aV = Bh(3046),
      NV = Bh(104),
      gV = Bh(6975),
      FV = Bh(810);

    function sV(hh, bh) {
      let {
        shownName: Bh,
        lifeformType: xh
      } = hh;
      return null !== Bh ? Bh : null !== xh ? bh(`lifeform:${(0,eh.hd)(xh)}`) : null
    }
    var qV = Bh(5167),
      zV = Bh(5160),
      cV = Bh(7067),
      DV = Bh(5205),
      jV = Bh(5781),
      eV = Bh(39960),
      GV = Bh(1388),
      yV = Bh(5760);

    function PV(hh) {
      let {
        config: bh,
        track: Bh,
        xp: xh,
        tileState: Vh
      } = hh;
      const {
        t: kh
      } = (0, Ch.D)(), Oh = (0, GV.e)().userContext.getOwnedCosmeticPacks(), Zh = (0, DV.j)(bh, xh), Rh = (0, DV.k)(bh, xh), nh = Zh < bh.tierCount ? Zh + 1 : null, Wh = Math.min(4, bh.tierCount), Th = Math.max(1, Math.min(Zh - 1, bh.tierCount - Wh + 1)), Hh = null !== nh ? nh - Th : Zh - Th, th = null !== nh && nh > Th ? nh - Th : Hh + 1, fh = Rh.xpForNextTier - Rh.xpIntoTier, Xh = Rh.xpForNextTier > 0 ? Rh.xpIntoTier / Rh.xpForNextTier : 1, Kh = {
        "--road-cols": Wh,
        "--road-fill": Hh,
        "--road-chip": th
      }, mh = [];
      for (let vh = 0; vh < Wh; vh++) mh.push(Th + vh);
      return (0, oh.jsxs)("div", {
        className: "SeasonPassRoad",
        style: Kh,
        children: [(0, oh.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, oh.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, oh.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), mh.map((hh => (0, oh.jsxs)("div", {
            className: vh()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: hh === nh,
              SeasonPassRoadColumnAhead: null !== nh && hh > nh
            }),
            children: [(0, oh.jsx)(jV.d, {
              reward: (0, DV.e)(bh, {
                tier: hh,
                track: Bh
              }),
              tileState: Vh(hh),
              track: Bh,
              size: "small",
              ownedSuperGems: (0, yV.h)(bh, {
                tier: hh,
                track: Bh
              }, Oh)
            }), (0, oh.jsx)(eV.b, {
              tier: hh,
              state: hh === nh ? "earning" : hh <= Zh ? "reached" : "locked",
              progress: Xh,
              size: "small"
            })]
          }, hh))), null !== nh && (0, oh.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: kh("seasonPass:xpToGo", {
              xp: fh
            })
          })]
        }), Th + Wh - 1 < bh.tierCount && (0, oh.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", bh.tierCount]
        })]
      })
    }
    var rV = Bh(5157);
    const UV = (0, kh.memo)((function() {
      const {
        t: hh
      } = (0, Ch.D)(), bh = (0, cV.e)(), Bh = (0, zV.m)("listen");
      if (null === bh || bh.seasonPassRoomXp <= 0) return null;
      const xh = "loaded" === Bh.status ? Bh.view : null,
        Vh = xh ? xh.config : (0, rV.b)(),
        kh = zV.c.getProvisionalXp(bh),
        Oh = bh.seasonPassLifeXp > 0 ? hh("seasonPass:xpThisLife", {
          xp: bh.seasonPassLifeXp
        }) : hh("seasonPass:xpSinceJoined", {
          xp: bh.seasonPassRoomXp
        }),
        vh = xh ? (0, qV.k)(xh) : null;
      return (0, oh.jsxs)(QV.c, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, oh.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [Oh, vh && (0, oh.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, oh.jsx)(gh.b, {
              name: "angles-up"
            }), " ", hh("seasonPass:xpBoostMultiplier", {
              multiplier: vh.multiplier
            })]
          })]
        }), Vh && null !== kh && (0, oh.jsx)(AV, {
          config: Vh,
          view: xh,
          xp: kh
        })]
      })
    }));

    function AV(hh) {
      var bh;
      let {
        config: Bh,
        view: xh,
        xp: Vh
      } = hh;
      const kh = null !== xh && void 0 !== xh && xh.state.hasHyperRank ? "hyper" : "free",
        Oh = xh ? {
          ...xh.state,
          xp: Math.max(Vh, xh.state.xp)
        } : null;
      return (0, oh.jsx)(PV, {
        config: Bh,
        track: kh,
        xp: null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.xp) && void 0 !== bh ? bh : Vh,
        tileState: hh => Oh ? (0, qV.q)(Bh, Oh, {
          tier: hh,
          track: kh
        }) : "locked"
      })
    }
    var MV = Bh(6930),
      EV = Bh(6932),
      uV = Bh(6388),
      hk = Bh(7153);

    function bk() {
      const {
        isUiHiddenByPostMatch: hh
      } = (0, mh.m)(["isUiHiddenByPostMatch"]), bh = !0 === (0, hk.k)();
      return hh && bh && (0, uV.k)()
    }

    function Bk() {
      const [hh] = (0, Lh.b)();
      return hh > 925
    }
    const xk = "postMatchPlayInLobby";

    function Vk() {
      Th.i.OW(xk, null)
    }
    var kk = Bh(42846),
      Ok = Bh(6921),
      vk = Bh(7145);

    function Zk(hh, bh) {
      return hh.left < bh.right && hh.right > bh.left
    }
    const Rk = `${vk.C}, .MiddleTextTop`;

    function nk(hh, bh) {
      (0, kh.useLayoutEffect)((() => {
        const Bh = hh.current,
          xh = null === Bh || void 0 === Bh ? void 0 : Bh.firstElementChild;
        if (!bh || !Bh || !xh) return;
        let Vh = 0,
          kh = null;
        const Oh = () => {
            const {
              top: hh,
              bottom: bh,
              left: Oh,
              right: vh,
              height: Zh
            } = xh.getBoundingClientRect();
            kh = Zh;
            let Rh = 0;
            if (mh.d.get("isTouchScreen") && window.matchMedia(wb.g).matches) {
              const xh = mh.d.get("notchSize").top * window.innerHeight / 100;
              Rh = function(hh, bh, Bh, xh) {
                if (!bh || !Zk(hh, bh) || hh.bottom <= bh.top || hh.top >= bh.bottom) return 0;
                const Vh = Bh.filter((bh => Zk(hh, bh))).reduce(((hh, bh) => Math.max(hh, bh.bottom)), xh),
                  kh = Math.floor(hh.top - Vh - 4);
                return Math.max(0, Math.min(Math.ceil(hh.bottom - bh.top), kh))
              }({
                top: hh + Vh,
                bottom: bh + Vh,
                left: Oh,
                right: vh
              }, function() {
                const hh = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  bh = null === hh || void 0 === hh ? void 0 : hh.closest(".RightElements");
                if (!hh || !bh || "hidden" === getComputedStyle(hh).visibility && "hidden" !== getComputedStyle(bh).visibility) return null;
                const Bh = (0, Ok.d)(hh);
                return Bh.height > 0 ? Bh : null
              }(), function(hh) {
                var bh, Bh;
                const xh = null !== (bh = null === (Bh = hh.closest(".RespawnBackgroundScreen")) || void 0 === Bh ? void 0 : Bh.querySelectorAll(".BackButton")) && void 0 !== bh ? bh : [];
                return [...document.querySelectorAll(Rk), ...xh].map((hh => hh.getBoundingClientRect())).filter((hh => hh.height > 0))
              }(Bh), xh)
            }
            Rh !== Vh && (Vh = Rh, Bh.style.top = Rh > 0 ? -Rh + "px" : "")
          },
          vh = new ResizeObserver((() => {
            xh.getBoundingClientRect().height !== kh && Oh()
          }));
        vh.observe(xh);
        let Zh = 0;
        const Rh = () => {
            Oh(), cancelAnimationFrame(Zh), Zh = requestAnimationFrame((() => {
              Zh = requestAnimationFrame(Oh)
            }))
          },
          nh = (0, iB.l)(Rh),
          oh = (0, Th.m)("appManagerUpdated|notchSize", Rh);
        return () => {
          cancelAnimationFrame(Zh), vh.disconnect(), nh(), oh(), Bh.style.top = ""
        }
      }), [hh, bh])
    }
    const Wk = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Tk = {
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

    function Hk(hh) {
      const bh = (0, nb.w)(hh);
      return null === bh ? (0, nb.i)(hh) : Tk[bh]
    }
    const tk = (0, kh.memo)((function() {
      var hh, bh;
      const Bh = (0, Lh.b)(),
        xh = (0, th.useNavigatePreserveSearch)(),
        {
          t: Vh
        } = (0, Ch.D)(),
        {
          loadingOverlayVisible: Oh
        } = (0, mh.m)(["loadingOverlayVisible"]),
        Zh = (0, Ah.w)(),
        [nh, Wh] = (0, kh.useState)(!1),
        [Th, fh] = (0, kh.useState)(!0),
        [Xh, Kh] = (0, kh.useState)(null),
        lh = (0, qh.c)();
      (0, Rh.h)(pb.c, lh);
      const ih = (0, pb.C)(),
        Yh = (0, pb.t)(),
        Qh = (0, kk.d)(),
        ph = (0, wh.h)("respawnButtonText"),
        dh = (0, wh.h)("usePlayAgainButton"),
        Ih = (0, wh.h)("useRespawnButton"),
        {
          gameNameWithVariation: Jh
        } = (0, Ph.m)("connectedGame"),
        Sh = (0, kh.useRef)(SV.c.get("secsToRespawn")),
        ah = (0, kh.useRef)(Hh.gameBridge.latest("localPlayerAlive")),
        Nh = (0, kh.useRef)(SV.c.get("secsToRespawn")),
        Fh = (0, kh.useRef)(SV.c.get("autoRespawn")),
        sh = (0, kh.useRef)(null);
      (0, kh.useEffect)((() => () => {
        clearInterval(sh.current)
      }), []);
      const zh = (0, kh.useRef)(0),
        ch = (0, kh.useRef)(0),
        [Dh, jh] = (0, kh.useState)(!1),
        [eh, Gh] = (0, kh.useState)(!1),
        yh = (0, kh.useRef)(!1),
        rh = (0, kh.useRef)(null),
        Uh = hh => {
          yh.current = hh, Gh(hh), hh || (clearTimeout(rh.current), rh.current = null)
        };
      (0, kh.useEffect)((() => () => {
        clearTimeout(rh.current)
      }), []);
      const Mh = (0, kh.useRef)(null),
        Eh = (0, kh.useRef)(null),
        uh = (0, kh.useRef)(null),
        hb = (0, kh.useRef)(null);
      nk(hb, nh), (0, wh.g)("secsToRespawn", (hh => {
        console.log("Received new secsToRespawn with", hh, "and current canRespawn value of ", Fh.current), Nh.current = hh, Vb()
      })), (0, wh.g)("autoRespawn", (hh => {
        console.log("Received autorespawn", hh, "current canRespawn value of ", Sh.current), Fh.current = hh, Vb()
      }));
      const bb = hh => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", hh), hh || zh.current++, ah.current = hh, Vb()
      };
      (0, Ph.e)("localPlayerAliveSet", bb), (0, Rh.h)(JV.C, (hh => {
        "connected" === hh && !ah.current && Fh.current && Sh.current <= 0 && (ch.current = 0, Ob())
      })), (0, Rh.h)(xk, (() => {
        ah.current || Fh.current || !SV.c.get("useRespawnButton") || (Uh(!0), kb(1e3 * Math.max(Sh.current, 0)), Sh.current <= 0 && Ob())
      })), (0, kh.useEffect)((() => {
        const hh = Hh.gameBridge.latest("localPlayerAlive");
        hh === ah.current ? (console.log("Updating respawn component from initial mount"), Vb()) : bb(hh)
      }), []), (0, kh.useEffect)((() => {
        if (nh) return mh.d.set({
          deathScreenShown: !0
        }), () => {
          mh.d.set({
            deathScreenShown: !1
          })
        }
      }), [nh]), (0, kh.useEffect)((() => {
        if (nh) {
          jh(!1);
          const hh = setTimeout((() => {
            jh(!0)
          }), 600);
          return () => {
            clearTimeout(hh)
          }
        }
        return () => {}
      }), [nh]);
      (0, Ph.e)("kill", (hh => {
        let {
          killer: bh,
          victim: Bh,
          withItem: xh
        } = hh;
        if (!Bh.local) return;
        const kh = ((hh, bh) => {
          if (hh.local) {
            const hh = Wk[bh];
            return hh ? Vh(hh) : null
          }
          const Bh = sV(hh, Vh);
          return Bh ? Vh("respawnPage:killedBy", {
            name: Bh
          }) : null
        })(bh, xh);
        kh && Kh({
          text: kh,
          deathCount: ah.current ? zh.current + 1 : zh.current
        })
      }));
      const Bb = () => {
          nh && Fh.current && ah.current && Dh && Wh(!1)
        },
        xb = nh && Fh.current && ah.current && Dh && !Oh;
      (0, Rh.h)("usedKeyboard", (() => {
        Bb()
      })), (0, EV.d)("respawn", xb, Bb);
      const Vb = () => {
          fh(Nh.current >= 3 || !Fh.current), ah.current ? (clearInterval(sh.current), sh.current = null, yh.current && Uh(!1), Fh.current && !(0, pb.h)() ? lh() : Wh(!1)) : (Wh(!0), Sh.current = Nh.current, lh(), console.log("Running respawn stats updated", Fh.current, Sh.current), Fh.current && Sh.current <= 0 && Ob(), clearInterval(sh.current), Sh.current > 0 && (sh.current = setInterval((() => {
            Sh.current = Math.max(Sh.current - 1, 0), lh(), Sh.current <= 0 && (clearInterval(sh.current), sh.current = null, (SV.c.get("autoRespawn") || yh.current) && Ob())
          }), 1e3)))
        },
        kb = function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          yh.current && (clearTimeout(rh.current), rh.current = setTimeout((() => {
            yh.current && !ah.current && Uh(!1)
          }), 5e3 + hh))
        },
        Ob = () => {
          if (Date.now() - ch.current > 1e3) {
            const hh = () => {
              Hh.gameBridge.send("respawn", null), ch.current = Date.now(), kb()
            };
            SV.c.get("autoRespawn") ? hh() : (clearTimeout(rh.current), rh.current = null, (0, dV.bb)((() => {
              hh()
            }), "video_respawn"))
          } else kb()
        },
        vb = (0, kh.useMemo)((() => {
          var hh;
          return null === (hh = (0, NV.q)(Jh)) || void 0 === hh ? void 0 : hh.otherGameLinksOnRespawnPage
        }), [Jh]),
        Zb = 0 === Sh.current,
        nb = (null === Xh || void 0 === Xh ? void 0 : Xh.deathCount) === zh.current ? Xh.text : null,
        ob = bk(),
        Wb = !1 === (0, hk.k)(),
        Tb = null === (0, wh.h)("postMatchReport"),
        [Hb, tb] = (0, kh.useState)(!1),
        [fb, Xb] = (0, kh.useState)(ob);
      fb !== ob ? (Xb(ob), tb(!ob && Tb)) : Hb && nh && tb(!1), (0, kh.useEffect)((() => {
        if (!Hb) return;
        const hh = setTimeout((() => {
          tb(!1)
        }), 3e3);
        return () => {
          clearTimeout(hh)
        }
      }), [Hb]);
      const Kb = ob || Hb && !nh && !ah.current || eh,
        mb = (nh && Th || Kb) && !Oh,
        wb = function(hh, bh) {
          const {
            isUiHiddenByPostMatch: Bh
          } = (0, mh.m)(["isUiHiddenByPostMatch"]), xh = bk(), [Vh, Oh] = (0, kh.useState)(!1), [vh, Zh] = (0, kh.useState)(!1);
          !Vh && hh && xh && Oh(!0), !vh || Vh && !Bh ? Vh && vh && !hh && Oh(!1) : Zh(!1);
          const Rh = Vh && !Bh && !vh && !bh;
          return (0, kh.useEffect)((() => {
            if (!Rh) return;
            const hh = setTimeout((() => {
              Zh(!0)
            }), 1e4);
            return () => {
              clearTimeout(hh)
            }
          }), [Rh]), Vh
        }(mb, Oh),
        lb = (0, Rb.k)(Hk),
        Cb = Zh && xb && null !== (hh = null === (bh = (0, Pb.g)()) || void 0 === bh ? void 0 : bh.getBoundButton("menuConfirm")) && void 0 !== hh ? hh : null,
        ib = (hh, bh) => Vh("respawnPage:actionInSeconds", {
          action: hh,
          seconds: bh
        }),
        Yb = hh => Zb ? hh : ib(hh, Sh.current),
        Qb = hh => {
          const bh = Nh.current;
          return (0, oh.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": bh > 0 ? ib(hh, bh) : hh,
            children: (0, oh.jsx)("span", {
              children: Yb(hh)
            })
          })
        },
        Lb = (0, oh.jsxs)(oh.Fragment, {
          children: [null === Cb && (ah.current ? Vh("respawnPage:pressAnywhereToContinue") : Zb ? Vh("respawnPage:respawning") : Yb(Vh("general:respawn"))), null !== Cb && (0, oh.jsx)(MV.b, {
            text: Vh("controller:screensPressToContinue", {
              button: MV.d
            }),
            glyph: Cb,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, oh.jsx)(CV.b, {
        showing: nh && !eh,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, oh.jsx)(IV.d, {
          show: nh || Kb,
          className: vh()({
            RespawnFramingPostMatch: Kb,
            RespawnBannerTail: Kb && !ob,
            RespawnOverGameResults: Wb
          }),
          "data-holds-camera-keeper": "",
          children: (0, oh.jsxs)(iV.c, {
            close: Bb,
            escDoesExit: ah.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: Fh.current || Oh || eh ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, FV.is99NightsCrazyGamesBundle)() && (0, oh.jsx)(pV.b, {
              onClick: aV.f,
              children: Vh("homePage:backToGames")
            }), (0, oh.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: Bb,
              children: [(0, oh.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, oh.jsx)("div", {
                  ref: Eh,
                  className: "RespawnSideSquareBannerDiv",
                  children: Bh[0] > 925 && (0, uV.k)() && (0, oh.jsx)(LV.b, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: Eh
                    },
                    showing: mb,
                    covered: lb,
                    coverPausesRefresh: !0,
                    keepsAd: wb,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, oh.jsx)("div", {
                  ref: hb,
                  className: "RespawnMainContent",
                  children: (0, oh.jsxs)(QV.c, {
                    level: 3,
                    surface: "page",
                    className: vh()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: Zh
                    }),
                    children: [Fh.current && (null === ih || void 0 === ih ? void 0 : ih({
                      secondsLeft: Sh.current,
                      totalSeconds: Nh.current,
                      alive: ah.current,
                      showing: nh,
                      status: Lb
                    })), Fh.current && !ih && (0, oh.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, oh.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, oh.jsx)(gh.b, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), Vh("respawnPage:youDied")]
                      }), (0, oh.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: Lb
                      }), nb && (0, oh.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: nb
                      })]
                    }), !Fh.current && (db = (0, oh.jsxs)(oh.Fragment, {
                      children: [(0, oh.jsxs)("div", {
                        className: vh()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !vb
                        }),
                        children: [dh && (0, oh.jsx)(pV.l, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: Qh,
                          disabled: !Zb || !Dh,
                          touchPressOn: "pointerup",
                          children: Qb(Vh("respawnPage:playAgain"))
                        }), Ih && (0, oh.jsx)(pV.c, {
                          className: "RespawnPageButton",
                          onClick: Ob,
                          padDefaultFocus: !dh,
                          padBack: "sessionBasedGame:stayInLobby" === ph,
                          disabled: !Zb || !Dh,
                          touchPressOn: "pointerup",
                          children: Qb(Vh(ph))
                        }), !(0, FV.is99NightsCrazyGamesBundle)() && (0, oh.jsx)(pV.R, {
                          className: "RespawnPageButton",
                          onClick: aV.f,
                          disabled: !Zb || !Dh,
                          touchPressOn: "pointerup",
                          children: Qb(Vh("respawnPage:exitGame"))
                        })]
                      }), vb && (0, oh.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, oh.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: Vh("respawnPage:orTry")
                        }), (0, oh.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: vb.map((hh => (0, oh.jsx)(gV.g, {
                            source: {
                              type: "game",
                              gameNameWithVariation: hh
                            },
                            disabled: !Zb || !Dh,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, mh.l)("inGameReplay"), xh((0, YV.d)(hh))
                            }
                          }, hh)))
                        })]
                      })]
                    }), Yh ? Yh(db, nh) : db), nh && (0, oh.jsx)(UV, {})]
                  })
                }), (0, oh.jsx)("div", {
                  ref: uh,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, oh.jsx)("div", {
                ref: Mh,
                className: "RespawnBottom",
                children: (0, uV.k)() && (0, oh.jsx)(LV.b, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: Mh
                  },
                  showing: mb,
                  covered: lb,
                  coverPausesRefresh: !0,
                  keepsAd: wb,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var db
    }));

    function fk(hh) {
      let {
        children: bh
      } = hh;
      return (0, Ph.j)("connectedGame", (hh => hh.replay)) ? null : (0, kh.createElement)(kh.Fragment, null, bh)
    }
    var Xk = Bh(39988),
      Kk = Bh(1787),
      mk = Bh(10657),
      wk = Bh(10654),
      lk = Bh(10651);

    function Ck(hh) {
      let {
        children: bh
      } = hh;
      return (0, oh.jsx)("div", {
        className: "PostMatchTitleBand",
        children: bh
      })
    }

    function ik(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        report: xh,
        winningGroup: Vh
      } = bh;
      if ("victory" === bh.result) return (0, oh.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Bh("postMatch:victory")
      });
      const kh = (0, mk.y)(bh),
        Oh = null !== kh && void 0 !== kh ? kh : bh.winners[0];
      var vh;
      if ("teamWin" === xh.outcome && void 0 !== Vh && void 0 === kh) return (0, oh.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, oh.jsx)(wk.h, {
          report: xh,
          group: Vh
        }), " ", Bh(void 0 === (null === (vh = xh.teamLabels) || void 0 === vh ? void 0 : vh[Vh.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === xh.outcome && void 0 !== Oh) {
        const hh = Bh("postMatch:playerWins", {
          name: Oh.name
        });
        return (0, oh.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Yk(hh),
          children: hh
        })
      }
      return (0, oh.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Bh("draw" === xh.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Yk(hh) {
      return {
        "--nameChars": Math.max([...hh].length, 1)
      }
    }

    function Qk(hh) {
      let {
        report: bh,
        skip: Bh
      } = hh;
      const xh = (0, Ph.m)("players"),
        Vh = (0, kh.useMemo)((() => {
          var hh;
          return (0, mk.i)(bh, null !== (hh = xh.localId) && void 0 !== hh ? hh : null)
        }), [bh, xh.localId]),
        Oh = bk(),
        Zh = Bk();
      return (0, oh.jsx)(iV.c, {
        close: Bh,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: vh()("PostMatchScreen", "PostMatchTitleScreen", `Result-${Vh.result}`, {
          WithBanners: Oh,
          WithSideBanner: Oh && Zh
        }),
        cameraKeeper: !0,
        children: (0, oh.jsx)(Ck, {
          children: (0, oh.jsx)(ik, {
            view: Vh
          })
        })
      })
    }
    var Lk = Bh(42848),
      pk = Bh(39995),
      dk = Bh(7158);
    const Ik = (0, kh.lazy)((() => (0, Kk.b)(Promise.all([Bh.e(326), Bh.e(325)]).then((() => Bh(55232))), (hh => hh.PostMatchWinners)))),
      Jk = (0, kh.memo)((function() {
        var hh;
        const bh = (0, wh.h)("postMatchReport"),
          Bh = (0, hk.k)(),
          xh = (0, Xk.c)(),
          Vh = !0 === Bh && !xh,
          [Oh, vh] = (0, kh.useState)(null),
          {
            isUiHidden: Zh
          } = (0, mh.m)(["isUiHidden"]),
          Rh = null !== bh && Vh && Oh !== bh.matchKey && !Zh,
          nh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.matchKey) && void 0 !== hh ? hh : null,
          Wh = (0, kh.useRef)({
            key: null,
            at: 0
          });
        null !== nh && Wh.current.key !== nh && (Wh.current = {
          key: nh,
          at: performance.now()
        });
        const Th = (0, wh.h)("postMatchLobby"),
          Hh = (0, kh.useRef)({
            lobby: null,
            at: 0
          });
        Hh.current.lobby !== Th && (Hh.current = {
          lobby: Th,
          at: performance.now()
        }), (0, kh.useEffect)((() => {
          null === nh ? (0, hk.c)() : (0, hk.b)(nh)
        }), [nh]), (0, kh.useEffect)((() => {
          null !== nh && void 0 !== Bh && (0, hk.g)(nh, Bh)
        }), [nh, Bh]), (0, pk.p)(Rh), (0, pk.c)(Rh);
        const {
          titleShowing: th,
          skip: fh
        } = function(hh, bh) {
          var Bh;
          const xh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.matchKey) && void 0 !== Bh ? Bh : null,
            Vh = (0, kh.useRef)({
              key: null,
              at: 0
            });
          bh && null !== xh && Vh.current.key !== xh && (Vh.current = {
            key: xh,
            at: performance.now()
          });
          const Oh = null !== hh && (0, mk.u)(hh) && Vh.current.key === xh ? Vh.current.at + mk.e : null,
            [vh, Zh] = (0, kh.useState)(null),
            Rh = null !== Oh && vh !== Oh && performance.now() < Oh;
          return (0, kh.useEffect)((() => {
            if (null === Oh || !Rh) return;
            const hh = setTimeout((() => {
              Zh(Oh)
            }), Math.max(Oh - performance.now(), 0));
            return () => {
              clearTimeout(hh)
            }
          }), [Oh, Rh]), {
            titleShowing: Rh,
            skip: () => {
              Zh(Oh)
            }
          }
        }(bh, Rh);
        return (0, oh.jsxs)(CV.b, {
          showing: Rh,
          globallyUniqueKey: "PostMatchScreen",
          children: [Rh && null !== bh && th && (0, oh.jsx)(Qk, {
            report: bh,
            skip: fh
          }), Rh && null !== bh && !th && (0, oh.jsx)(ak, {
            report: bh,
            arrivedAt: Wh.current.at,
            lobbyStartsAt: Sk(Th, Hh.current.at),
            close: () => {
              vh(bh.matchKey)
            }
          }, bh.matchKey)]
        })
      }));

    function Sk(hh, bh) {
      if (null !== hh) return hh.neverStarts ? "never" : null === hh.startsInMs ? null : bh + hh.startsInMs
    }

    function ak(hh) {
      let {
        report: bh,
        arrivedAt: Bh,
        lobbyStartsAt: xh,
        close: Vh
      } = hh;
      const Oh = (0, Ph.m)("players"),
        Zh = (0, kh.useMemo)((() => {
          var hh;
          return (0, mk.i)(bh, null !== (hh = Oh.localId) && void 0 !== hh ? hh : null)
        }), [bh, Oh.localId]),
        Rh = (0, Lk.i)("number" === typeof xh ? xh : Bh + 1e3 * bh.secsUntilLobby),
        nh = "number" === typeof xh,
        [Wh] = (0, kh.useState)((() => performance.now())),
        Th = (0, kh.useRef)({
          soon: nh,
          at: 0
        });
      Th.current.soon !== nh && (Th.current = {
        soon: nh,
        at: performance.now()
      });
      const Hh = (0, pk.k)(Wh),
        th = (0, pk.o)(Th.current.at),
        [fh, Xh] = (0, kh.useState)(!1),
        Kh = Zh.advanced.length > 0,
        wh = bk(),
        lh = Bk(),
        {
          isTouchScreen: Ch
        } = (0, mh.m)(["isTouchScreen"]),
        ih = Zh.winners.length > 0 && !fh,
        Yh = (0, kh.useRef)(null),
        Qh = (0, kh.useRef)(null);
      return function(hh, bh) {
        (0, kh.useEffect)((() => {
          const Bh = hh.current,
            xh = bh.current;
          if (!Bh || !xh || "undefined" === typeof ResizeObserver) return;
          const Vh = new ResizeObserver((() => {
            Bh.style.setProperty("--postMatchHeaderSide", `${Math.floor(xh.getBoundingClientRect().height)}px`)
          }));
          return Vh.observe(xh, {
            box: "border-box"
          }), () => {
            Vh.disconnect()
          }
        }), [hh, bh])
      }(Yh, Qh), (0, oh.jsx)(iV.c, {
        close: Vh,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: vh()("PostMatchScreen", `Result-${Zh.result}`, {
          WithBanners: wh,
          WithSideBanner: wh && lh,
          TouchScreen: Ch
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, oh.jsxs)("div", {
          className: "PostMatchLayout",
          ref: Yh,
          children: [(0, oh.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, oh.jsx)(Fk, {
              view: Zh
            }), ih && (0, oh.jsx)(kh.Suspense, {
              fallback: null,
              children: (0, oh.jsx)(Ik, {
                view: Zh
              })
            }), (0, oh.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: Qh,
              children: ["never" !== xh && (0, oh.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === xh ? (0, oh.jsx)(gk, {}) : (0, oh.jsx)(Nk, {
                  seconds: Rh
                })
              }), (0, oh.jsx)(qk, {
                enabled: Hh,
                settled: th,
                close: Vh,
                inLobby: void 0 !== xh,
                startingSoon: nh,
                advancedToggle: Kh ? {
                  open: fh,
                  toggle: () => {
                    Xh(!fh)
                  }
                } : null
              }), (0, oh.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: dk.c
              })]
            })]
          }), (0, oh.jsx)(lk.g, {
            report: bh,
            view: Zh,
            advancedOpen: fh
          })]
        })
      })
    }

    function Nk(hh) {
      let {
        seconds: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)();
      return (0, oh.jsx)(oh.Fragment, {
        children: Bh("postMatch:nextGameIn", {
          seconds: String(bh)
        })
      })
    }

    function gk() {
      const {
        t: hh
      } = (0, Ch.D)();
      return (0, oh.jsx)(oh.Fragment, {
        children: hh("clientGameLobby:waiting")
      })
    }

    function Fk(hh) {
      var bh;
      let {
        view: Bh
      } = hh;
      const {
        t: xh
      } = (0, Ch.D)(), {
        report: Vh,
        result: kh
      } = Bh, Oh = Bh.winningGroup;
      return (0, oh.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, oh.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: xh(lk.e[kh])
        }), (0, oh.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Vh.headline && (0, oh.jsx)(nh.c, {
            text: Vh.headline
          }), null === Vh.headline && void 0 !== Oh && (0, oh.jsxs)("span", {
            children: [(0, oh.jsx)(wk.h, {
              report: Vh,
              group: Oh
            }), " ", xh(void 0 === (null === (bh = Vh.teamLabels) || void 0 === bh ? void 0 : bh[Oh.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Vh.headline && void 0 === Oh && !Vh.teams && (0, oh.jsx)(sk, {
            view: Bh
          })]
        })]
      })
    }

    function sk(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        local: xh
      } = bh, Vh = bh.rows.filter((hh => !0 !== hh.left)), kh = Vh.find((hh => hh.won)), Oh = Vh.filter((hh => !hh.isLocal));
      if (null !== xh && xh.won) {
        var vh, Zh;
        if (2 === Vh.length) return (0, oh.jsx)("span", {
          children: Bh("postMatch:youBeat", {
            name: null !== (vh = null === (Zh = Oh[0]) || void 0 === Zh ? void 0 : Zh.name) && void 0 !== vh ? vh : ""
          })
        });
        if (Vh.length < 2) return null
      }
      return null !== xh && Vh.length > 2 && (0, mk.l)(bh.report) ? (0, oh.jsxs)("span", {
        children: [Bh("postMatch:yourPlace", {
          place: String((0, mk.n)(xh)),
          count: String(bh.rows.length)
        }), !xh.won && void 0 !== kh && ` \xb7 ${Bh("postMatch:playerWins",{name:kh.name})}`]
      }) : void 0 !== kh ? (0, oh.jsx)("span", {
        children: Bh("postMatch:playerWins", {
          name: kh.name
        })
      }) : null
    }

    function qk(hh) {
      let {
        enabled: bh,
        settled: Bh,
        close: xh,
        inLobby: Vh,
        startingSoon: kh,
        advancedToggle: Oh
      } = hh;
      const {
        t: vh
      } = (0, Ch.D)(), Zh = (0, kk.d)(), Rh = (0, wh.h)("usePlayAgainButton");
      return (0, oh.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== Oh && (0, oh.jsxs)(pV.f, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: Oh.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: Oh.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, oh.jsx)(gh.b, {
            name: Oh.open ? "arrow-left" : "list"
          }), " ", vh(Oh.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), kh && (0, oh.jsx)(pV.l, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Bh && (Vk(), xh())
          },
          analyticsClick: Bh ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !bh,
          touchPressOn: "pointerup",
          children: vh("postMatch:playInLobby")
        }), !kh && (0, oh.jsx)(pV.c, {
          className: "PostMatchAction",
          onClick: () => {
            Bh && (Vh && Vk(), xh())
          },
          analyticsClick: Bh ? {
            id: "post_match.stay",
            value: Vh ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Rh,
          padBack: !Vh,
          disabled: !bh,
          touchPressOn: "pointerup",
          children: vh("sessionBasedGame:stayInLobby")
        }), !kh && Rh && (0, oh.jsx)(pV.l, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Bh ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Bh && Zh()
          },
          disabled: !bh,
          touchPressOn: "pointerup",
          children: vh("respawnPage:playAgain")
        }), (0, FV.is99NightsCrazyGamesBundle)() ? (0, oh.jsx)(pV.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            bh && Bh && (0, aV.f)()
          },
          padDestructive: !0,
          children: vh("homePage:backToGames")
        }) : (0, oh.jsx)(pV.R, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Bh ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Bh && (0, aV.f)()
          },
          disabled: !bh,
          touchPressOn: "pointerup",
          children: vh("respawnPage:exitGame")
        })]
      })
    }
    Bh(39702);
    var zk = Bh(42851),
      ck = Bh(42860),
      Dk = Bh(39681),
      jk = Bh(39697);
    const ek = (0, kh.memo)((function() {
      var hh;
      const {
        isTouchScreen: bh,
        clientEscMenuOptions: Bh,
        scriptedCameraFacing: xh,
        crosshairShownOverride: Vh,
        crosshairGameView: Oh
      } = (0, mh.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), vh = (0, wh.h)("gunshotOrigin"), Zh = (0, kh.useRef)(null), nh = (0, kh.useRef)(!1), [Wh, Th] = (0, kh.useState)(Gk);
      (0, Rh.h)("cameraZoomSet", Th), (0, kh.useEffect)((() => {
        Th(Gk())
      }), []);
      const Hh = (0, Ph.m)("heldItemAim"),
        th = (0, hB.l)(),
        fh = (0, wh.h)("_spectatorHud"),
        Xh = null !== (hh = null === fh || void 0 === fh ? void 0 : fh.watchingId) && void 0 !== hh ? hh : null,
        Kh = !0 === (null === fh || void 0 === fh ? void 0 : fh.close),
        lh = null === fh || void 0 === fh ? void 0 : fh.viewedCrosshair,
        Ch = null === fh || void 0 === fh ? void 0 : fh.holdsGun,
        ih = (0, kh.useMemo)((() => function(hh, bh) {
          if (null === hh || void 0 === hh || null === hh.watchingId || !hh.close) return null;
          const Bh = void 0 === hh.viewedCrosshair ? null : (0, ub.d)(hh.viewedCrosshair);
          return {
            settings: null !== Bh && void 0 !== Bh ? Bh : bh,
            gun: !0 === hh.holdsGun
          }
        }({
          watchingId: Xh,
          close: Kh,
          viewedCrosshair: lh,
          holdsGun: Ch
        }, th)), [Xh, Kh, lh, Ch, th]),
        Yh = null === ih ? Hh.gun : ih.gun,
        Qh = null === ih ? th : ih.settings,
        Lh = (0, kh.useRef)(Qh);
      Lh.current = Qh;
      const ph = (0, kh.useRef)(!0);
      ph.current = null === ih;
      const [dh, Ih] = (0, kh.useState)(!1);
      (0, kh.useEffect)((() => (0, ck.d)("crosshairAccuracy", Ek)), []), (0, Rh.h)("mouseState", (hh => {
        var bh;
        let {
          isDown: Bh
        } = hh;
        const xh = Bh && ph.current;
        nh.current = xh, null === (bh = Zh.current) || void 0 === bh || bh.call(Zh, xh), "shapes" === Lh.current.style && Ih(xh)
      }));
      const Jh = (0, Dk.g)(bh, Bh.touchActionButtons),
        Sh = (0, zk.c)(Oh, Vh);
      if (null !== ih) {
        if (!1 === Sh) return null
      } else {
        if (!(null !== Sh && void 0 !== Sh ? Sh : (0, zk.g)(Hh, Wh > 1, Jh, vh))) return null;
        if ("movement" === xh || "cursor" === xh) return null
      }
      return (0, oh.jsxs)(oh.Fragment, {
        children: [Yh && (0, oh.jsx)(BO, {
          custom: Qh.forGuns && "shapes" === Qh.style ? Qh : null,
          touch: bh,
          watched: null !== ih
        }), !Yh && (0, oh.jsx)(jk.c, {
          settings: Qh,
          touch: bh,
          pressRef: Zh,
          pressed: "shapes" === Qh.style ? dh : nh.current
        })]
      })
    }));

    function Gk() {
      return Hh.gameBridge.lookup("cameraZoom", null)
    }
    const yk = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Pk = {
        current: null
      },
      rk = {
        current: null
      };
    let Uk = 0,
      Ak = 0,
      Mk = !1;

    function Ek(hh) {
      Ak = hh, yk[0].current || Pk.current || rk.current ? bO(uk()) : Uk = hh
    }

    function uk() {
      return Mk ? 0 : Ak
    }

    function hO(hh) {
      return ((0, zk.e)(hh) - (0, zk.e)(0)) * window.innerHeight / 100
    }

    function bO(hh) {
      var bh;
      if (null === (bh = rk.current) || void 0 === bh || bh.call(rk, hO(hh)), yk[0].current) {
        const bh = `${(0,zk.e)(hh)}vh`;
        yk[0].current.style.transform = `translateX(calc(0px - ${bh}))`, yk[1].current.style.transform = `translateX(calc(0px + ${bh}))`, yk[2].current.style.transform = `translateY(calc(0px - ${bh}))`, yk[3].current.style.transform = `translateY(calc(0px + ${bh}))`
      }
      Pk.current && (Pk.current.style.filter = `blur(${Math.round(hh/10)}px)`)
    }

    function BO(hh) {
      let {
        custom: bh,
        touch: Bh,
        watched: xh
      } = hh;
      const Vh = (0, Rh.i)("aimingOverlay", "none"),
        Oh = "1.2vh",
        vh = "0.3vh";
      (0, kh.useEffect)((() => {
        Uk && !Mk && bO(Uk)
      }), []);
      const Zh = (0, kh.useRef)(null !== bh),
        nh = (0, kh.useRef)(!1);
      return (0, kh.useLayoutEffect)((() => {
        var hh;
        (Mk = xh, bh) ? null === (hh = rk.current) || void 0 === hh || hh.call(rk, hO(uk())): (Zh.current || xh || nh.current) && bO(uk());
        Zh.current = null !== bh, nh.current = xh
      }), [bh, xh]), (0, kh.useLayoutEffect)((() => () => {
        Mk = !1
      }), []), (0, oh.jsxs)(oh.Fragment, {
        children: ["sniper" === Vh && (0, oh.jsxs)("div", {
          ref: Pk,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, oh.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, oh.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, oh.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, oh.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, oh.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Vh ? 0 : 1
          },
          children: [bh && (0, oh.jsx)(jk.c, {
            settings: bh,
            touch: Bh,
            spreadRef: rk
          }), !bh && (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Oh,
                height: vh,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: yk[0]
            }), (0, oh.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Oh,
                height: vh,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: yk[1]
            }), (0, oh.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vh,
                height: Oh,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: yk[2]
            }), (0, oh.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: vh,
                height: Oh,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: yk[3]
            })]
          })]
        })]
      })
    }
    const xO = [{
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
      VO = [{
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
      kO = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      OO = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      vO = (0, kh.memo)((function() {
        const hh = (0, kh.useRef)(null),
          bh = (0, kh.useRef)(null);

        function Bh(Bh) {
          var xh;
          let {
            ck: Vh,
            screenPos: kh
          } = Bh;
          const Oh = hh.current;
          null === (xh = bh.current) || void 0 === xh || xh.cancel(), Oh.classList.remove("HitmarkerCrit"), kh ? (Oh.style.left = `${kh.x}%`, Oh.style.top = `${kh.y}%`) : (Oh.style.left = "50%", Oh.style.top = "50%"), Oh.style.rotate = 16 * (Math.random() - .5) + "deg", Vh && Oh.classList.add("HitmarkerCrit");
          const vh = Oh.animate(Vh ? VO : xO, Vh ? OO : kO);
          bh.current = vh, vh.onfinish = () => {
            Oh.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Rh.h)("localGunHitmarker", (hh => {
          let {
            ck: bh
          } = hh;
          Bh({
            ck: bh
          })
        })), (0, Rh.h)("yourAttackHit", (hh => {
          let {
            ck: bh,
            screenPos: xh
          } = hh;
          Bh({
            ck: bh,
            screenPos: mh.d.get("isTouchScreen") ? xh : void 0
          })
        })), (0, Rh.h)("sendHitmarker", (hh => {
          let {
            ck: bh,
            screenPos: xh
          } = hh;
          Bh({
            ck: bh,
            screenPos: xh
          })
        })), (0, oh.jsxs)("div", {
          ref: hh,
          className: "Hitmarker",
          children: [(0, oh.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, oh.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, oh.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, oh.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var ZO = Bh(13467);

    function RO() {
      const hh = (0, kh.useRef)(!0);
      return (0, Rh.h)("localBlockMined", (() => {
        UB.d.play("blockMined")
      })), (0, Rh.h)("yourAttackHit", (0, ZO.m)((() => {
        UB.d.play("hitLanded")
      }))), (0, Rh.h)("localGunHitmarker", (() => {
        UB.d.play("hitLanded")
      })), (0, Rh.h)("damagedByOtherPlayer", (0, ZO.m)((() => {
        UB.d.play("damageTaken")
      }))), (0, Ph.e)("localPlayerAliveSet", (bh => {
        !bh && hh.current && UB.d.play("death"), hh.current = bh
      })), null
    }
    var nO = Bh(4932),
      oO = Bh.n(nO),
      WO = Bh(2712),
      TO = Bh(2697),
      HO = Bh(6797),
      tO = Bh(39790),
      fO = Bh(2260);
    const XO = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      KO = XO[4];

    function mO(hh, bh) {
      const {
        top: Bh
      } = hh.getBoundingClientRect(), xh = [], Vh = hh => {
        const bh = xh.filter((bh => bh <= hh));
        return bh.length > 0 ? Math.max(...bh) : null
      };
      for (const vh of null !== (kh = null === (Oh = hh.querySelector(".TextFromServer")) || void 0 === Oh ? void 0 : Oh.children) && void 0 !== kh ? kh : []) {
        var kh, Oh;
        for (const hh of vh.getClientRects()) {
          if (0 === hh.width) continue;
          const kh = hh.bottom - Bh;
          if (kh > bh) return Vh(kh - hh.height / 2);
          xh.push(kh)
        }
      }
      return Vh(bh)
    }

    function wO(hh, bh, Bh) {
      hh.style[bh] !== Bh && (hh.style[bh] = Bh)
    }

    function lO(hh) {
      const bh = hh.querySelector(".RightInfoDivInner"),
        Bh = hh.parentElement,
        xh = Bh.parentElement;
      let Vh = 0,
        kh = 0,
        Oh = !1,
        vh = 0,
        Zh = 0,
        Rh = null,
        nh = 0,
        oh = 0,
        Wh = 0,
        Th = "",
        Hh = 0,
        th = [],
        fh = null,
        Xh = null,
        Kh = null;
      const mh = () => bh.getBoundingClientRect().height,
        wh = bh => {
          Vh = bh, hh.toggleAttribute("data-gaps", Vh > 0), hh.toggleAttribute("data-tight", Vh >= 2), hh.toggleAttribute("data-no-lead", Vh >= 5), hh.toggleAttribute("data-no-gaps", Vh >= 6), Vh >= 2 ? hh.style.setProperty("--tight-line-height", String(XO[Vh])) : hh.style.removeProperty("--tight-line-height")
        },
        lh = () => bh.hasAttribute("data-ranks"),
        Ch = () => {
          Vh < 2 ? Bh.style.removeProperty(tb.e) : Bh.style.setProperty(tb.e, `${Math.max(0,kh-Bh.offsetWidth)}px`)
        },
        ih = bh => {
          Oh = bh, hh.toggleAttribute("data-scrolls", bh)
        },
        Yh = () => {
          null !== Rh && (clearTimeout(Rh), Rh = null), nh = 0
        },
        Qh = () => {
          Yh(), wh(0), ih(!1), ch(), Bh.style.removeProperty(tb.e)
        },
        Lh = () => {
          const hh = nh;
          0 !== hh ? (Yh(), wh(hh), Ch()) : Qh()
        },
        ph = (bh, Bh) => Vh > 0 ? bh <= Bh + .5 : bh <= Bh + fO.d || hh.scrollHeight <= hh.clientHeight + fO.d,
        dh = (bh, xh) => {
          Oh || (oh = hh.offsetHeight - hh.clientHeight);
          const vh = xh - oh;
          if (ph(bh, vh)) return Vh > 0 && (hh => {
            const bh = Vh;
            let Bh = nh;
            for (; Bh < bh && (wh(Bh), !ph(mh(), hh)); Bh++);
            wh(bh), Bh !== bh ? (nh = Bh, Rh ??= setTimeout(Lh, 1e4)) : Yh()
          })(vh), bh;
          Yh();
          let Zh = bh;
          for (; !ph(Zh, vh) && Vh < (lh() ? 6 : 4);) Vh + 1 === 2 && (kh = Bh.offsetWidth), wh(Vh + 1), Ch(), Zh = mh();
          return Zh
        },
        Ih = bh => bh - (hh.getBoundingClientRect().top - Bh.getBoundingClientRect().top),
        Jh = hh => hh.isPinned && "heading" === hh.kind,
        Sh = hh => hh.isPinned && !hh.isTopOnly,
        ah = Bh => {
          const xh = parseFloat(getComputedStyle(bh).paddingTop) || 0;
          let Vh = xh;
          const kh = [...bh.querySelectorAll(".RightInfoRow")].map((hh => {
              const {
                height: bh
              } = hh.getBoundingClientRect(), Bh = {
                element: hh,
                kind: hh.dataset.row,
                top: Vh,
                height: bh,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return Vh += bh, Bh
            })),
            Oh = hh => kh.filter((bh => bh.kind === hh)),
            vh = Oh("heading"),
            Zh = Oh("own"),
            Rh = 1 === vh.length,
            nh = hh.classList.contains("NoBackground") ? [] : [...Rh || lh() ? [...Zh, ...vh] : [...vh, ...Zh], ...Oh("clock")];
          let oh = Bh - (lh() ? xh : 2 * Nh(kh));
          for (const hh of nh) {
            const {
              needs: bh
            } = hh.element.dataset, Bh = kh.filter((Bh => void 0 !== bh && Bh.kind === bh && Bh.top < hh.top)), xh = [hh, ...Bh.slice(-1)].filter((hh => {
              let {
                isPinned: bh
              } = hh;
              return !bh
            })), Vh = xh.reduce(((hh, bh) => hh + bh.height), 0);
            if (Vh <= oh) {
              for (const hh of xh) hh.isPinned = !0;
              oh -= Vh
            }
          }
          Rh && (vh[0].isTopOnly = !Zh.some((hh => hh.isPinned && hh.top > vh[0].top)));
          let Wh = 0;
          for (const hh of kh) hh.above = Wh, Wh += Jh(hh) ? hh.height : 0;
          let Th = 0;
          for (const hh of [...kh].reverse()) hh.below = Th, Th += Sh(hh) ? hh.height : 0;
          return kh
        },
        Nh = hh => {
          var bh;
          const Bh = hh.filter((hh => {
            let {
              kind: bh
            } = hh;
            return "text" === bh
          })).map((hh => {
            let {
              height: bh
            } = hh;
            return bh
          })).sort(((hh, bh) => hh - bh));
          return null !== (bh = Bh[Math.floor(Bh.length / 2)]) && void 0 !== bh ? bh : 0
        },
        gh = (bh, Bh) => bh.find((bh => !Sh(bh) && bh.top + bh.height > Bh + hh.clientHeight - bh.below + 1)),
        Fh = bh => {
          var Bh;
          if (Xh = null, null === fh) return;
          const xh = gh(bh, fh),
            Vh = xh ? fh + hh.clientHeight - xh.below - xh.top : 0;
          if (!xh || Vh <= 1) return;
          const kh = null !== (Bh = mO(xh.element, Vh + .5)) && void 0 !== Bh ? Bh : 0;
          Vh - kh < 2 * Nh(bh) && (Xh = {
            element: xh.element,
            clip: xh.height - kh
          })
        },
        sh = () => null !== fh && Math.abs(hh.scrollTop - fh) <= 1 ? fh : hh.scrollTop,
        qh = () => {
          zh(), (() => {
            var hh;
            const bh = Oh && sh() === fh ? Xh : null;
            Kh && Kh !== (null === bh || void 0 === bh ? void 0 : bh.element) && wO(Kh, "clipPath", ""), bh && wO(bh.element, "clipPath", `inset(0px 0px ${bh.clip.toFixed(1)}px)`), Kh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.element) && void 0 !== hh ? hh : null
          })()
        },
        zh = () => {
          if (0 === th.length) return;
          const {
            scrollTop: bh,
            clientHeight: Bh
          } = hh;
          for (const hh of th) {
            const xh = Jh(hh) && hh.top < bh + hh.above - 1,
              Vh = Sh(hh) && hh.top + hh.height > bh + Bh - hh.below + 1;
            hh.element.toggleAttribute("data-displaced", xh || Vh)
          }
        },
        ch = () => {
          var Bh, kh;
          const vh = .9 * Wh,
            Zh = Oh ? Ih(xh.getBoundingClientRect().height) - vh : 0;
          Hh = Zh;
          const Rh = Oh ? ah(Zh) : [],
            nh = null !== (Bh = null === (kh = Rh[0]) || void 0 === kh ? void 0 : kh.top) && void 0 !== Bh ? Bh : 0,
            oh = Rh.reduce(((hh, bh) => hh + (bh.isPinned ? bh.height : 0)), 0);
          let Th = lh() && oh > 0 ? nh + oh : 0,
            Xh = Th;
          for (const hh of Rh) {
            const bh = hh.top + hh.height + hh.below;
            if (bh > Zh) {
              const bh = mO(hh.element, Zh - hh.below - hh.top);
              null !== bh && (Th = hh.top + bh + hh.below, Xh = Th);
              break
            }
            Th = bh, Xh = "gap" === hh.kind || "none" === hh.kind ? Xh : bh
          }
          const Kh = (6 === Vh ? XO[Vh] : KO) * parseFloat(getComputedStyle(bh).fontSize),
            mh = Oh && Xh - nh < 2 * Kh - .5 && Zh - nh < 4 * Kh;
          hh.toggleAttribute("data-no-room", mh);
          const wh = Oh && Th >= Zh / 2,
            Ch = Math.floor(Th + vh);
          wO(hh, "maxHeight", wh ? `${Ch}px` : "");
          const ih = wh ? bh.getBoundingClientRect().height - (Ch - vh) : 0,
            Yh = Rh.find((hh => !Jh(hh) && hh.height > 0 && hh.top - hh.above >= ih)),
            Qh = wh && Yh ? Yh.top - Yh.above - ih : 0;
          wO(bh, "marginBottom", Qh > 0 && Qh < 2 * Nh(Rh) ? `${Qh.toFixed(1)}px` : ""), th = Rh.filter((hh => hh.isPinned));
          for (const hh of bh.querySelectorAll("[data-pinned]")) th.some((bh => bh.element === hh)) || (hh.removeAttribute("data-pinned"), hh.removeAttribute("data-displaced"), wO(hh, "top", ""), wO(hh, "bottom", ""));
          for (const hh of th) hh.element.toggleAttribute("data-pinned", !0), wO(hh.element, "top", Jh(hh) ? `${hh.above}px` : ""), wO(hh.element, "bottom", Sh(hh) ? `${hh.below}px` : "");
          Oh || (fh = null), Fh(Rh), qh()
        },
        Dh = bh => {
          const {
            left: Bh,
            right: xh,
            bottom: Vh
          } = hh.getBoundingClientRect(), kh = bh.clientY >= Vh - 36 && Math.abs(bh.clientX - (Bh + xh) / 2) <= 36, vh = bh.target instanceof Element && bh.target.closest(".ClickableIndividualText"), {
            clientHeight: Zh,
            scrollHeight: Rh
          } = hh, nh = sh();
          if (!Oh || !kh || vh || nh + Zh >= Rh - fO.d) return;
          (0, Yb.i)();
          const oh = ah(Hh),
            Wh = gh(oh, nh),
            Th = Wh ? Wh.top - Wh.above : 0;
          fh = Math.min(Th > nh + 2 ? Th : nh + Zh / 2, Rh - Zh), Fh(oh), hh.scrollTo({
            top: fh,
            behavior: "smooth"
          })
        },
        jh = () => {
          Wh = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const hh = `${window.innerWidth} ${Wh} ${lh()}`;
          hh !== Th && (Th = hh, vh = 0, Qh());
          let bh = mh();
          const Bh = Ih((0, Ok.d)(xh).height);
          0 === bh || Bh <= 0 || (bh === vh && Bh === Zh || (vh = bh, Zh = Bh, bh = dh(bh, Bh)), ih(!ph(bh, Ih(xh.getBoundingClientRect().height) - oh)), ch())
        },
        eh = new ResizeObserver(jh);
      eh.observe(bh), eh.observe(Bh), eh.observe(xh);
      let Gh = 0;
      const yh = new MutationObserver((() => {
        Oh && (cancelAnimationFrame(Gh), Gh = requestAnimationFrame(ch))
      }));
      return yh.observe(bh, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), yh.observe(hh, {
        attributeFilter: ["class"]
      }), hh.addEventListener("click", Dh), hh.addEventListener("scroll", qh, {
        passive: !0
      }), {
        layout: jh,
        clear: () => {
          hh.removeEventListener("click", Dh), hh.removeEventListener("scroll", qh), eh.disconnect(), yh.disconnect(), cancelAnimationFrame(Gh), Qh()
        }
      }
    }
    const CO = eh._c ? 7e7 : 7e3,
      iO = oO()("#ffffff").alpha(.5).string();

    function YO(hh) {
      const bh = (0, HO.b)(hh);
      return void 0 !== bh && "Gun" === (0, tO.itemTypeOf)(bh)
    }

    function QO(hh) {
      if (!hh) return console.error(`Killfeed colour was ${hh}`), null;
      try {
        return oO()(hh)
      } catch {
        return console.warn(`Killfeed colour ${hh} is not a colour`), null
      }
    }

    function LO(hh) {
      return (0, ZO.h)(hh.id, (() => hh.local))
    }
    const pO = "MeasuringRows",
      dO = "NoRoom";

    function IO(hh) {
      const bh = hh.closest(".RightElements"),
        Bh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".RightInfoDivContainer"),
        xh = null === Bh || void 0 === Bh ? void 0 : Bh.querySelector(".RightInfoDivInner[data-ranks]");
      if (!bh || !Bh || !xh) return 0;
      const Vh = bh.getBoundingClientRect().bottom - parseFloat(getComputedStyle(bh).paddingBottom);
      return Math.max(0, Bh.getBoundingClientRect().top + function(hh) {
        const bh = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...hh.querySelectorAll('.RightInfoRow:is([data-row="heading"], [data-row="own"])')].reduce(((hh, bh) => hh + bh.getBoundingClientRect().height), (parseFloat(getComputedStyle(hh).paddingTop) || 0) + .9 * bh)
      }(xh) - Vh)
    }

    function JO(hh) {
      const [bh, Bh] = (0, kh.useState)(0), xh = (0, kh.useCallback)((hh => {
        const bh = () => {
            var bh, xh, Vh, kh;
            hh.classList.add(pO);
            const Oh = [...hh.querySelectorAll(":scope > .IndividualKillWrapper")],
              vh = Oh.map((hh => hh.getBoundingClientRect()));
            let Zh = vh.length > 0 ? IO(hh) : 0;
            const Rh = Zh > 0 ? function(hh) {
              return (parseFloat(getComputedStyle(hh[0]).marginTop) || 0) + (parseFloat(getComputedStyle(hh.at(-1)).marginBottom) || 0)
            }(Oh) : 0;
            hh.classList.remove(pO);
            const nh = Math.max(0, vh.findIndex((hh => {
                let {
                  top: bh,
                  bottom: Bh
                } = hh;
                return Bh > bh
              }))),
              oh = null !== (bh = null === (xh = vh[nh]) || void 0 === xh ? void 0 : xh.top) && void 0 !== bh ? bh : 0,
              Wh = null !== (Vh = null === (kh = vh.at(-1)) || void 0 === kh ? void 0 : kh.bottom) && void 0 !== Vh ? Vh : 0;
            Zh > Wh - oh + Rh && (Zh = 0);
            const Th = [];
            let Hh = 1 / 0,
              th = -1 / 0;
            for (let hh = vh.length - 1; hh >= 0; hh--) Hh = Math.min(Hh, vh[hh].left), th = Math.max(th, vh[hh].right), Th[hh] = {
              left: Hh,
              right: th
            };
            let fh = nh;
            for (; fh < vh.length;) {
              const hh = vh[fh].top - oh;
              if (hh < Zh) {
                fh++;
                continue
              }
              const bh = (0, tb.l)(Th[fh].left, Th[fh].right, oh);
              if (null === bh || Wh - hh <= bh - tb.d) break;
              fh++
            }
            Bh(fh)
          },
          xh = document.querySelector(vk.l),
          Vh = new ResizeObserver(bh);
        return xh && Vh.observe(xh), bh(), {
          layout: bh,
          clear: () => {
            Vh.disconnect(), Bh(0)
          }
        }
      }), []), Vh = (0, tb.y)(hh, xh);
      return (0, kh.useLayoutEffect)((() => {
        Vh()
      })), (0, Rh.h)(vk.d, Vh), bh
    }
    const SO = (0, kh.memo)((function() {
        const {
          t: hh
        } = (0, Ch.D)(), bh = (0, kh.useRef)([]), Bh = (0, qh.c)(), [xh, Vh] = (0, kh.useState)(null), Oh = JO(xh), {
          isTouchScreen: Zh
        } = (0, mh.m)(["isTouchScreen"]), nh = (0, aB.e)("experimentalNewHud") && Zh;
        (0, Rh.h)(xb.h, Bh), (0, Ph.e)("kill", (function(xh) {
          var Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th;
          const {
            killer: th,
            victim: fh,
            withItem: Xh,
            killstreak: Kh
          } = xh, mh = bh.current;
          if (mh.length >= 3) {
            const hh = mh.shift();
            clearTimeout(hh.timeout)
          }
          const wh = Hh.gameBridge.latest("hiddenPlayerNames"),
            lh = (0, xb.n)(),
            Ch = QO(th.colour),
            ih = QO(fh.colour),
            Yh = {
              deadName: sV(fh, hh),
              killerName: sV(th, hh),
              isFriend: {
                killer: (0, WO.h)(th.realName, wh),
                dead: (0, WO.h)(fh.realName, wh)
              },
              withItem: Xh,
              wasHeadshot: null !== th.id && null !== fh.id && null !== (Vh = null === lh || void 0 === lh || null === (kh = lh.headshot) || void 0 === kh ? void 0 : kh.call(lh, th.id, fh.id)) && void 0 !== Vh && Vh,
              killstreakLabel: Kh >= 2 && null !== (Oh = null === lh || void 0 === lh || null === (vh = lh.streakLabel) || void 0 === vh ? void 0 : vh.call(lh, Kh)) && void 0 !== Oh ? Oh : null,
              killstreak: Kh,
              isLocal: LO(th) || LO(fh),
              timeout: setTimeout((() => {
                mh.shift(), Bh()
              }), CO),
              reactId: `${null!==(Zh=th.id)&&void 0!==Zh?Zh:th.shownName}|${null!==(Rh=fh.id)&&void 0!==Rh?Rh:fh.shownName}|${Date.now()}`,
              kill: xh,
              arrivedAt: performance.now(),
              killerBackground: null !== (nh = null === Ch || void 0 === Ch ? void 0 : Ch.alpha(.5).string()) && void 0 !== nh ? nh : iO,
              deadBackground: null !== (oh = null === ih || void 0 === ih ? void 0 : ih.alpha(.5).string()) && void 0 !== oh ? oh : iO,
              killerColour: null !== (Wh = null === Ch || void 0 === Ch ? void 0 : Ch.string()) && void 0 !== Wh ? Wh : null,
              deadColour: null !== (Th = null === ih || void 0 === ih ? void 0 : ih.string()) && void 0 !== Th ? Th : null
            };
          mh.push(Yh), Bh()
        })), (0, kh.useEffect)((() => {
          const hh = bh.current;
          return () => {
            for (; hh.length > 0;) {
              const {
                timeout: bh
              } = hh.pop();
              clearTimeout(bh)
            }
          }
        }), []);
        const Wh = (0, xb.n)(),
          Th = new Set(bh.current.slice(0, Oh).map((hh => {
            let {
              reactId: bh
            } = hh;
            return bh
          })));
        return (0, oh.jsx)("div", {
          ref: Vh,
          className: vh()("Killfeed", {
            TouchLarge: nh
          }),
          children: bh.current.map((hh => {
            var bh, Bh, xh;
            let {
              kill: Vh,
              arrivedAt: kh,
              deadName: Oh,
              killerName: Zh,
              withItem: Rh,
              wasHeadshot: nh,
              killstreak: Hh,
              killstreakLabel: th,
              isLocal: fh,
              killerBackground: Xh,
              deadBackground: Kh,
              killerColour: mh,
              deadColour: wh,
              reactId: lh,
              isFriend: Ch
            } = hh;
            const ih = null !== (bh = null === Wh || void 0 === Wh || null === (Bh = Wh.mark) || void 0 === Bh ? void 0 : Bh.call(Wh, Vh, kh)) && void 0 !== bh ? bh : null;
            return (0, oh.jsxs)(QV.c, {
              level: 3,
              className: vh()("IndividualKillWrapper SmallTextLight", null === ih || void 0 === ih ? void 0 : ih.className, {
                Local: fh,
                [dO]: Th.has(lh)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${Xh} calc(100% - 10rem), ${Kh} 100%)`,
                "--killfeedKillerColour": null !== mh && void 0 !== mh ? mh : void 0,
                "--killfeedDeadColour": null !== wh && void 0 !== wh ? wh : void 0
              },
              children: [Hh >= 2 && null === th && (0, oh.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, eh.A)(Hh)
              }), (0, oh.jsx)("div", {
                className: "KillfeedKillerName",
                children: Zh
              }), Ch.killer && (0, oh.jsx)(TO.c, {}), null !== th && (0, oh.jsx)("div", {
                className: "KillfeedKillstreak",
                children: th
              }), (0, oh.jsx)("div", {
                className: vh()("KillfeedItem", {
                  Gun: YO(Rh)
                }),
                children: (0, oh.jsx)(ah.e, {
                  itemName: Rh,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), nh ? (0, oh.jsx)(gh.b, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === ih || void 0 === ih ? void 0 : ih.tag) && (0, oh.jsx)("div", {
                className: "KillfeedTag",
                children: ih.tag
              }), (0, oh.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (xh = null === ih || void 0 === ih ? void 0 : ih.victimName) && void 0 !== xh ? xh : Oh
              }), Ch.dead && (0, oh.jsx)(TO.c, {})]
            }, lh)
          }))
        })
      })),
      aO = [NO()];

    function NO() {
      return {
        source: null,
        direction: null,
        eBh: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function gO(hh) {
      return aO.find((bh => null !== bh.source && bh.source === hh))
    }

    function FO(hh) {
      clearTimeout(hh.timeout), hh.source = null, hh.direction = null, hh.writtenAngle = null, hh.eBh && (hh.eBh.style.rotate = "")
    }
    const sO = (0, kh.memo)((function() {
      const [, hh] = (0, kh.useReducer)((hh => hh + 1), 0);
      return (0, Rh.h)("damagedByOtherPlayer", (bh => {
        let {
          OO: Bh,
          direction: xh
        } = bh;
        const Vh = Bh || "nonDirectional",
          kh = function(hh) {
            var bh;
            const Bh = null !== (bh = gO(hh)) && void 0 !== bh ? bh : aO.find((hh => null === hh.source));
            if (Bh) return Bh;
            const xh = {
              source: null,
              direction: null,
              eBh: null,
              timeout: void 0,
              writtenAngle: null
            };
            return aO.push(xh), xh
          }(Vh);
        clearTimeout(kh.timeout), kh.source = Vh, kh.direction = xh, kh.timeout = setTimeout((() => {
          FO(kh), hh()
        }), 800), hh()
      })), (0, Ph.e)("kill", (bh => {
        let {
          killer: Bh,
          victim: xh
        } = bh;
        const Vh = (0, ZO.h)(Bh.id, (() => Bh.local)) && gO(xh.id);
        Vh && (FO(Vh), hh())
      })), (0, kh.useEffect)((() => {
        const hh = (0, ck.d)("turnDamageIndicators", qO);
        return () => {
          hh(), aO.forEach(FO)
        }
      }), []), (0, oh.jsx)("div", {
        className: "DirectionalDamage",
        children: aO.map(((hh, bh) => (0, oh.jsx)("div", {
          ref: bh => {
            hh.eBh = bh
          },
          className: vh()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, ob.K)(hh.direction),
            DamageIndicatorIdle: null === hh.source
          })
        }, bh)))
      })
    }));

    function qO(hh) {
      for (const bh of aO) {
        if (null === bh.source || (0, ob.K)(bh.direction)) continue;
        const Bh = bh.direction - hh;
        Bh !== bh.writtenAngle && (bh.writtenAngle = Bh, bh.eBh.style.rotate = `${Bh}rad`)
      }
    }
    var zO = Bh(42866),
      cO = Bh(42871);
    const DO = 20 * Math.PI / 180,
      jO = new Map,
      eO = 25 * Math.PI / 180,
      GO = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        eBh: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let yO = null,
      PO = null,
      rO = [];

    function UO(hh) {
      const bh = "combat" === hh.kind || "explosion" === hh.kind,
        Bh = null !== PO && null !== hh.writtenAngle && function(hh, bh, Bh, xh) {
          const Vh = bh.width / 3.8,
            kh = (xh ? .7 : .35) * Vh + 1,
            Oh = (xh ? .175 : .1) * Vh + 1,
            vh = bh.width / 2 - Oh,
            Zh = Math.sin(hh),
            Rh = Math.cos(hh),
            nh = bh.left + bh.width / 2 + Zh * vh,
            oh = bh.top + bh.height / 2 - Rh * vh,
            Wh = Math.abs(Rh) * kh + Math.abs(Zh) * Oh,
            Th = Math.abs(Zh) * kh + Math.abs(Rh) * Oh;
          return Bh.some((hh => nh + Wh > hh.left - 2 && nh - Wh < hh.right + 2 && oh + Th > hh.top - 2 && oh - Th < hh.bottom + 2))
        }(hh.writtenAngle, PO, rO, bh);
      Bh !== hh.away && hh.eBh && (hh.away = Bh, hh.eBh.classList.toggle("SoundCueAway", Bh))
    }
    let AO = 0;

    function MO(hh) {
      var bh;
      clearTimeout(hh.timeout), null === (bh = hh.fade) || void 0 === bh || bh.cancel(), hh.fade = null, hh.kind = null, hh.writtenAngle = null, hh.away = !1, hh.eBh && (hh.eBh.className = "SoundCue SoundCueIdle", hh.eBh.style.rotate = "")
    }

    function EO(hh, bh) {
      var Bh, xh, Vh;
      const kh = performance.now();
      if (Math.abs((0, zO.u)(AO, bh)) < DO || kh - (null !== (Bh = jO.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < 250) return;
      jO.set(hh, kh), null === (xh = yO) || void 0 === xh || xh();
      const Oh = function(hh, bh) {
          const Bh = GO.find((Bh => Bh.kind === hh && Math.abs((0, zO.u)(Bh.direction, bh)) < eO));
          if (Bh) return Bh;
          return GO.find((hh => null === hh.kind)) || GO.reduce(((hh, bh) => bh.shownAt < hh.shownAt ? bh : hh))
        }(hh, bh),
        vh = Oh.eBh;
      vh && (clearTimeout(Oh.timeout), null === (Vh = Oh.fade) || void 0 === Vh || Vh.cancel(), Oh.kind = hh, Oh.direction = bh, Oh.shownAt = kh, vh.className = `SoundCue SoundCue-${hh}`, Oh.away = !1, uO(Oh, AO), UO(Oh), Oh.fade = vh.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Oh.timeout = setTimeout((() => {
        MO(Oh)
      }), 1200))
    }

    function uO(hh, bh) {
      const Bh = hh.direction - bh;
      Bh !== hh.writtenAngle && hh.eBh && (hh.writtenAngle = Bh, hh.eBh.style.rotate = `${Bh}rad`, UO(hh))
    }

    function hv(hh) {
      AO = hh;
      for (const bh of GO) null !== bh.kind && uO(bh, hh)
    }
    const bv = (0, kh.memo)((function() {
        const hh = (0, kh.useRef)(null);
        return (0, kh.useEffect)((() => {
          const bh = hh.current,
            Bh = () => {
              const {
                anywhere: hh,
                boxes: Bh
              } = (0, ZV.d)();
              bh.classList.toggle("SoundDirectionsHidden", hh), PO = bh.getBoundingClientRect(), rO = Bh;
              for (const bh of GO) UO(bh)
            };
          let xh = 0;
          const Vh = () => {
            cancelAnimationFrame(xh), xh = requestAnimationFrame((() => {
              xh = requestAnimationFrame(Bh)
            }))
          };
          Bh(), yO = Bh, window.addEventListener("resize", Vh);
          const kh = (0, ZV.g)(Bh),
            Oh = new ResizeObserver(Bh);
          return Oh.observe(bh), () => {
            Oh.disconnect(), kh(), window.removeEventListener("resize", Vh), cancelAnimationFrame(xh), yO = null, PO = null, rO = []
          }
        }), []), (0, kh.useEffect)((() => {
          const hh = (0, ck.d)("turnSoundCues", hv),
            bh = (0, cO.e)(EO);
          return () => {
            bh(), hh(), GO.forEach(MO), jO.clear()
          }
        }), []), (0, oh.jsx)("div", {
          ref: hh,
          className: "SoundDirections",
          children: GO.map(((hh, bh) => (0, oh.jsx)("div", {
            ref: bh => {
              hh.eBh = bh
            },
            className: "SoundCue SoundCueIdle"
          }, bh)))
        })
      })),
      Bv = (0, kh.memo)((function() {
        const {
          clientEscMenuOptions: hh
        } = (0, mh.m)(["clientEscMenuOptions"]);
        return hh.showSoundDirections ? (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(bv, {}), (0, oh.jsx)(xv, {})]
        }) : null
      })),
      xv = (0, kh.memo)((function() {
        const [hh, bh] = (0, kh.useState)((() => {
          var hh;
          return null === (hh = Hh.gameBridge.latest("localPlayerAlive")) || void 0 === hh || hh
        }));
        return (0, Ph.e)("localPlayerAliveSet", bh), (0, ZV.f)(!hh), null
      }));
    var Vv = Bh(42092);
    const kv = (0, kh.memo)((function() {
      const {
        clientEscMenuOptions: hh
      } = (0, mh.m)(["clientEscMenuOptions"]), bh = hh.showTeamSymbols;
      return (0, kh.useEffect)((() => {
        (0, Vv.e)(bh)
      }), [bh]), null
    }));
    var Ov = Bh(6909),
      vv = Bh(42879),
      Zv = Bh(1594);
    const Rv = {},
      nv = (0, kh.memo)((function() {
        const hh = (0, kh.useRef)({}),
          [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);
        (0, Rh.h)("setDirectionArrow", (Bh => {
          let {
            id: xh,
            position: Vh,
            style: kh,
            text: Oh,
            YV: vh
          } = Bh;
          const Zh = hh.current,
            Rh = kh || Rv,
            nh = Oh,
            oh = Zh[xh];
          if (!oh) return Zh[xh] = {
            position: Vh,
            style: Rh,
            text: nh,
            shouldShowDistance: vh,
            eBh: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void bh();
          const Wh = !nV()(oh.style, Rh) || !nV()(oh.text, nh) || oh.shouldShowDistance !== vh;
          oh.position = Vh, oh.style = Rh, oh.text = nh, oh.shouldShowDistance = vh, Wh && bh()
        })), (0, Rh.h)("clearDirectionArrow", (Bh => {
          let {
            id: xh
          } = Bh;
          const Vh = hh.current;
          if (null === xh)
            for (const hh in Vh) delete Vh[hh];
          else delete Vh[xh];
          bh()
        })), (0, kh.useEffect)((() => {
          const bh = hh.current,
            Bh = (0, Zv.Cb)((() => {
              ! function(hh) {
                const bh = Hh.gameBridge.lookup("localPos", null),
                  Bh = Ov.e - ov,
                  xh = (0, Ov.m)() - ov;
                for (const Vh in hh) {
                  const kh = hh[Vh];
                  if (!kh.eBh) continue;
                  const Oh = Hh.gameBridge.lookup("screenPos", kh.position),
                    vh = Oh.x - 50,
                    Zh = Oh.y - 50;
                  Oh.x === kh.lastScreenX && Oh.y === kh.lastScreenY || (kh.lastScreenX = Oh.x, kh.lastScreenY = Oh.y, kh.eBh.style.translate = `${Oh.x}vw ${Oh.y}vh`, kh.chevronElement && (kh.chevronElement.style.rotate = `${eh.e.fastATan2(Zh,vh)}rad`));
                  const Rh = Math.abs(vh) < Bh && Math.abs(Zh) < xh;
                  if (Rh !== kh.onScreen && (kh.onScreen = Rh, kh.eBh.classList.toggle("DirectionArrowOnScreen", Rh)), kh.shouldShowDistance && kh.distanceElement) {
                    const hh = kh.position[0] - bh[0],
                      Bh = kh.position[1] - bh[1],
                      xh = kh.position[2] - bh[2],
                      Vh = Math.round(Math.sqrt(hh * hh + Bh * Bh + xh * xh));
                    (-1 === kh.lastRenderedDist || (0, vv.e)(Vh, kh.lastRenderedDist, kh.lastDistUpdateTime)) && (kh.distanceElement.textContent = `${Vh}m`, kh.lastRenderedDist = Vh, kh.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(bh)
            }));
          return () => {
            Bh();
            for (const hh in bh) delete bh[hh]
          }
        }), []);
        const Bh = hh.current;
        return (0, oh.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Bh).map((hh => {
            var bh;
            let [xh, Vh] = hh;
            const kh = null !== (bh = (0, Gh.Dc)(Vh.style)) && void 0 !== bh ? bh : "#ffffff";
            return (0, oh.jsxs)("div", {
              ref: hh => {
                Bh[xh] && (Bh[xh].eBh = hh)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Vh.style.fontSize,
                opacity: Vh.style.opacity
              },
              children: [(0, oh.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: hh => {
                  Bh[xh] && (Bh[xh].chevronElement = hh)
                },
                children: [(0, oh.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, oh.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, oh.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, oh.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, oh.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: kh
                    }
                  }), (0, oh.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: kh
                    }
                  })]
                })]
              }), (0, oh.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: kh,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${kh}`
                }
              }), Vh.text && (0, oh.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: kh,
                  fontWeight: Vh.style.fontWeight,
                  fontStyle: Vh.style.fontStyle
                },
                children: (0, oh.jsx)(nh.c, {
                  text: Vh.text
                })
              }), Vh.shouldShowDistance && (0, oh.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: hh => {
                  Bh[xh] && (Bh[xh].distanceElement = hh)
                },
                style: {
                  color: kh,
                  fontWeight: Vh.style.fontWeight,
                  fontStyle: Vh.style.fontStyle
                }
              })]
            }, xh)
          }))
        })
      })),
      ov = .5;
    const Wv = (0, kh.memo)((function(hh) {
        let {
          isTouchScreen: bh
        } = hh;
        return (0, oh.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, oh.jsx)(fv, {}), bh && (0, oh.jsx)(yx, {})]
        })
      })),
      Tv = {
        readyForNext: 0,
        running: 1
      },
      Hv = 50;

    function tv(hh) {
      console.assert(hh.state.current === Tv.readyForNext);
      const bh = hh.queue.current,
        Bh = hh.foreground.current;
      if (bh.length > 0 && Bh) {
        const {
          toFraction: xh,
          toDuration: Vh
        } = bh.shift();
        hh.state.current = Tv.running, Bh.style.transition = `transform ${Math.max(Vh-Hv,0)}ms linear`, Bh.classList.remove("Complete"), hh.timeout.current = setTimeout((() => {
          Bh.style.transform = `scaleX(${xh})`, hh.timeout.current = setTimeout((() => {
            1 === xh && Bh.classList.add("Complete"), hh.state.current = Tv.readyForNext, tv(hh)
          }), Math.max(Vh - Hv, 0))
        }), Hv)
      }
    }

    function fv() {
      const hh = (0, kh.useRef)([]),
        bh = (0, kh.useRef)(Tv.readyForNext),
        Bh = (0, kh.useRef)(void 0),
        xh = (0, kh.useRef)(null),
        Vh = (0, kh.useRef)({
          queue: hh,
          state: bh,
          timeout: Bh,
          foreground: xh
        }),
        Oh = (0, wh.e)("showProgressBar");
      if ((0, kh.useLayoutEffect)((() => (Oh && bh.current === Tv.readyForNext && tv(Vh.current), () => {
          bh.current = Tv.readyForNext, clearTimeout(Bh.current), Oh && (hh.current.length = 0)
        })), [Oh]), (0, kh.useEffect)((() => (0, ZO.s)((() => {
          clearTimeout(Bh.current), bh.current = Tv.readyForNext, hh.current.length = 0;
          const Vh = xh.current;
          Vh && (Vh.style.transition = "none", Vh.style.transform = "scaleX(0)", Vh.classList.remove("Complete"))
        }))), []), (0, Rh.h)("progressBarUpdate", (Bh => {
          let {
            toFraction: xh,
            toDuration: kh
          } = Bh;
          hh.current.push({
            toFraction: xh,
            toDuration: kh
          }), bh.current === Tv.readyForNext && tv(Vh.current)
        })), !Oh) return null;
      return (0, oh.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, oh.jsx)("div", {
          className: "ProgressBarForeground",
          ref: xh,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const Xv = /[([]you[)\]]/i,
      Kv = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      mv = /^[\s>\xb7\u2022]/,
      wv = /^\s*(\.{3}|\u2026)\s*$/,
      lv = /[\p{L}\p{N}_]/u,
      Cv = /[+-]?\d+(?:[.,:/]\d+)*/g,
      iv = /^\d+$/,
      Yv = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function Qv() {
      return {
        said: [],
        counts: new Map
      }
    }

    function Lv(hh) {
      return "object" === typeof hh && null !== hh && ("entityName" in hh || "translationKey" in hh)
    }

    function pv(hh) {
      if ("string" === typeof hh || Lv(hh)) return hh;
      if ("object" !== typeof hh || null === hh) return "";
      if ((0, Gh.cc)(hh) || (0, Gh._b)(hh) || "icon" in hh || "item" in hh) return null;
      const bh = hh.str;
      return "string" === typeof bh || Lv(bh) ? bh : ""
    }

    function dv(hh) {
      const bh = pv(hh);
      return "string" === typeof bh ? bh : null
    }

    function Iv(hh) {
      var bh;
      const Bh = pv(hh);
      if (null === Bh || "string" === typeof Bh) return [];
      if ("entityName" in Bh) return [Bh.entityName];
      return ("translationKey" in Bh ? Object.values(null !== (bh = Bh.params) && void 0 !== bh ? bh : {}) : []).flatMap((hh => "object" === typeof hh && null !== hh && "entityName" in hh ? [hh.entityName] : []))
    }

    function Jv(hh) {
      return hh.map((hh => {
        var bh;
        const Bh = pv(hh);
        if ("string" === typeof Bh) return Bh;
        return ` ${(Lv(Bh)&&"translationKey"in Bh?Object.values(null!==(bh=Bh.params)&&void 0!==bh?bh:{}):[]).filter((hh=>"object"!==typeof hh)).join(" ")} `
      })).join("")
    }

    function Sv(hh) {
      return [...hh.matchAll(Cv)].map((bh => {
        var Bh;
        const [xh] = bh, Vh = null !== (Bh = bh.index) && void 0 !== Bh ? Bh : 0;
        return {
          number: xh,
          rest: hh.slice(0, Vh) + "\ue000" + hh.slice(Vh + xh.length)
        }
      }))
    }

    function av(hh) {
      return Yv.test(hh) ? hh.split(":").reduce(((hh, bh) => 60 * hh + Number(bh)), 0) : iv.test(hh) ? Number(hh) : NaN
    }

    function Nv(hh, bh) {
      const Bh = new Map;
      bh.forEach(((bh, xh) => {
        const Vh = void 0 === hh.said[xh] || hh.said[xh] === bh ? [] : Sv(hh.said[xh]);
        Sv(bh).forEach(((bh, xh) => {
          var kh;
          let {
            number: Oh,
            rest: vh
          } = bh;
          const Zh = (null === (kh = Vh[xh]) || void 0 === kh ? void 0 : kh.rest) === vh ? av(Oh) - av(Vh[xh].number) : 0,
            Rh = -1 === Zh ? "down" : 1 === Zh ? "up" : hh.counts.get(vh);
          Rh && Bh.set(vh, Rh)
        }))
      })), hh.said = bh, hh.counts = Bh
    }
    const gv = /\bunranked\b/i;

    function Fv(hh) {
      return "object" === typeof hh && null !== hh && "icon" in hh && "string" === typeof hh.icon ? hh.icon : null
    }

    function sv(hh) {
      var bh;
      const [Bh, xh, Vh] = hh, kh = Fv(Vh);
      if (null === kh || 0 === Iv(Bh).length || "-" !== (null === (bh = dv(xh)) || void 0 === bh ? void 0 : bh.trim())) return {};
      const Oh = "Damage Reduction" === kh && gv.test(Jv(hh.slice(3)));
      return {
        hasRank: !0,
        ...Oh && {
          isUnranked: Oh
        }
      }
    }

    function qv(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qv();
      const xh = function(hh) {
        const bh = [
          []
        ];
        for (const Bh of hh) {
          const hh = dv(Bh);
          if (null === hh || !hh.includes("\n")) {
            bh[bh.length - 1].push(Bh);
            continue
          }
          const xh = hh.split("\n");
          if (bh.length + xh.length > 200) return null;
          const Vh = "string" === typeof Bh ? null : Bh;
          xh.forEach(((hh, Bh) => {
            var kh;
            const Oh = Bh === xh.length - 1,
              vh = Oh ? hh : `${hh}\n`;
            ("" !== vh || null !== Vh && void 0 !== Vh && null !== (kh = Vh.style) && void 0 !== kh && kh.fontSize) && bh[bh.length - 1].push(Vh ? {
              ...Vh,
              str: vh
            } : vh), Oh || bh.push([])
          }))
        }
        return bh[bh.length - 1].every((hh => "" === dv(hh))) && bh.pop(), bh
      }(hh);
      if (!xh) return Nv(Bh, []), [{
        kind: "text",
        pieces: hh
      }];
      const Vh = xh.map((hh => hh.flatMap(Iv))),
        kh = xh.map((hh => hh.every((hh => {
          var bh;
          return "" === (null === (bh = dv(hh)) || void 0 === bh ? void 0 : bh.trim())
        })))),
        Oh = xh.map(Jv),
        vh = Oh.map((hh => bh.some((bh => function(hh, bh) {
          for (let Vh = hh.indexOf(bh); - 1 !== Vh && "" !== bh; Vh = hh.indexOf(bh, Vh + 1)) {
            var Bh, xh;
            if (!lv.test(null !== (Bh = hh[Vh - 1]) && void 0 !== Bh ? Bh : "") && !lv.test(null !== (xh = hh[Vh + bh.length]) && void 0 !== xh ? xh : "")) return !0
          }
          return !1
        }(hh, bh))))),
        Zh = Vh.findIndex((hh => hh.length > 0)),
        Rh = xh.map(((hh, bh) => {
          var Bh, xh;
          return !kh[bh] && 0 === Vh[bh].length && (null !== (Bh = null === (xh = Vh[bh + 1]) || void 0 === xh ? void 0 : xh.length) && void 0 !== Bh ? Bh : 0) > 0 && (bh < Zh || kh[bh - 1])
        })),
        nh = Rh.indexOf(!0) === Rh.lastIndexOf(!0),
        oh = Rh.map(((hh, bh) => hh && !(nh && vh[bh]))),
        Wh = Oh.map(((hh, Bh) => !oh[Bh] && (Xv.test(hh) || bh.some((hh => Vh[Bh].includes(hh)))))),
        Th = Wh.includes(!0) ? Wh : vh.map(((hh, bh) => hh && !oh[bh])),
        Hh = xh.map(((hh, bh) => `${Oh[bh]}\n${function(hh){return hh.flatMap((hh=>{const bh=pv(hh);return Lv(bh)&&"translationKey"in bh?[bh.translationKey]:[]})).join(" ")}(hh)}`));
      Nv(Bh, Hh);
      const th = Hh.map(((hh, bh) => Th[bh] || Vh[bh].length > 0 || Kv.test(hh) ? 0 : function(hh, bh) {
          let {
            counts: Bh
          } = bh;
          const xh = Sv(hh).map((hh => {
            let {
              number: bh,
              rest: xh
            } = hh;
            return Yv.test(bh) ? "up" === Bh.get(xh) ? 0 : /\([^)]*\uE000[^(]*\)/.test(xh) ? 2 : 3 : "down" === Bh.get(xh) ? 1 : 0
          }));
          return Math.max(0, ...xh)
        }(hh, Bh))),
        fh = Math.max(...th),
        Xh = fh > 0 ? th.indexOf(fh) : -1,
        {
          own: Kh,
          title: mh,
          needs: wh
        } = function(hh, bh, Bh, xh, Vh, kh) {
          const Oh = hh.map((hh => hh.find((hh => "" !== dv(hh))))),
            vh = Oh.map(((hh, xh) => {
              var Vh;
              return !Bh[xh] && void 0 !== hh && (Kv.test(bh[xh]) || mv.test(null !== (Vh = dv(hh)) && void 0 !== Vh ? Vh : ""))
            })),
            Zh = Oh.map(((hh, bh) => {
              const Bh = void 0 === hh ? "" : pv(hh);
              return vh[bh] || Lv(Bh) && "entityName" in Bh
            }));
          let Rh = xh.lastIndexOf(!0),
            nh = Rh;
          if (vh[Rh])
            for (; vh[nh] || wv.test(null !== (oh = bh[nh]) && void 0 !== oh ? oh : ""); nh--) {
              var oh;
              Rh = xh[nh] ? nh : Rh
            } else
              for (; nh >= 0 && !Bh[nh] && !Vh[nh];) nh--;
          const Wh = Bh[nh] ? -1 : nh,
            Th = Zh.lastIndexOf(!0, nh);
          return !Zh[Rh] || nh < 0 || -1 === Th ? {
            own: Rh,
            title: Wh
          } : -1 !== Wh ? {
            own: Rh,
            title: Wh,
            needs: Wh === kh ? "clock" : "heading"
          } : kh > Th && kh < Rh && bh[Rh].trim() !== bh[xh.indexOf(!0)].trim() ? {
            own: Rh,
            title: Wh,
            needs: "clock"
          } : {
            own: -1,
            title: Wh
          }
        }(xh, Oh, kh, Th, oh, Xh),
        lh = kh.lastIndexOf(!1);
      return xh.map(((hh, bh) => kh[bh] ? {
        kind: bh > 0 && bh < lh && !kh[bh - 1] ? "gap" : "none",
        pieces: hh
      } : bh === Kh ? {
        kind: "own",
        ...wh && {
          needs: wh
        },
        ...sv(hh),
        pieces: hh
      } : {
        kind: oh[bh] ? "heading" : bh === Xh ? "clock" : bh === mh ? "heading" : "text",
        ...sv(hh),
        pieces: hh
      }))
    }

    function zv(hh) {
      const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);
      return (0, Rh.h)(xb.c, bh), (0, kh.useEffect)(bh, [bh]), (0, xb.q)() && null !== hh && function(hh) {
        return 2 === hh.filter((hh => {
          var bh;
          let {
            kind: Bh,
            pieces: [xh]
          } = hh;
          return "heading" === Bh && (null === (bh = Fv(xh)) || void 0 === bh ? void 0 : bh.endsWith(" Bed"))
        })).length && hh.some((hh => {
          let {
            hasRank: bh
          } = hh;
          return bh
        }))
      }(hh)
    }
    var cv = Bh(4992);
    const Dv = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function jv() {
      const hh = document.documentElement;
      return bx.G.map(Hb.H).filter((bh => hh.classList.contains(bh)))
    }

    function ev(hh) {
      const bh = document.documentElement;
      return bh.classList.remove(...hh), () => {
        bh.classList.add(...hh)
      }
    }

    function Gv(hh) {
      const {
        isTouchScreen: bh
      } = (0, mh.m)(["isTouchScreen"]);
      (0, kh.useLayoutEffect)((() => {
        if (!bh) return;
        const Bh = hh.current,
          xh = document.querySelector(`.${vk.D}`),
          Vh = hh => {
            const bh = () => {
              const bh = hh.querySelector(cv.j),
                xh = jv();
              bh && (0, cv.F)(bh, xh.length > 0, (() => ev(xh)));
              const Vh = `${Math.floor(function(hh,bh,Bh){const xh=document.documentElement,Vh=xh.classList.contains((0,Hb.N)("menu")),kh=xh.style.getPropertyValue((0,Hb.V)("menu"));if(!Vh&&""===kh)return hh.getBoundingClientRect().left;const Oh=bh?(0,cv.n)(bh):()=>{},vh=ev(Bh);xh.classList.remove((0,Hb.N)("menu")),xh.style.removeProperty((0,Hb.V)("menu"));const Zh=hh.getBoundingClientRect().left;return vh(),Oh(),Vh&&xh.classList.add((0,Hb.N)("menu")),""!==kh&&xh.style.setProperty((0,Hb.V)("menu"),kh),Zh}(hh,bh,xh)-Bh.getBoundingClientRect().left-4)}px`;
              Bh.style.getPropertyValue("--InGameHeaderMaxWidth") !== Vh && Bh.style.setProperty("--InGameHeaderMaxWidth", Vh)
            };
            bh();
            const Vh = new ResizeObserver(bh);
            Vh.observe(hh), Vh.observe(xh), window.addEventListener("resize", bh);
            const kh = () => Dv.map((hh => document.documentElement.style.getPropertyValue(hh))).join();
            let Oh = kh();
            const vh = new MutationObserver((() => {
              const hh = kh();
              hh !== Oh && (Oh = hh, bh())
            }));
            vh.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Zh = (0, Th.m)(Hb.i, bh),
              Rh = new MutationObserver((() => {
                (function(hh) {
                  if (jv().length > 0) return !0;
                  const bh = hh.querySelector(cv.j);
                  return null !== bh && (0, cv.v)(bh)
                })(hh) && bh()
              }));
            return Rh.observe(hh, {
              childList: !0,
              subtree: !0
            }), () => {
              Vh.disconnect(), vh.disconnect(), Rh.disconnect(), Zh(), window.removeEventListener("resize", bh);
              const Bh = hh.querySelector(cv.j);
              Bh && (0, cv.n)(Bh)
            }
          },
          kh = () => xh.querySelector(".TopRightIconsContainer"),
          Oh = kh();
        let vh;
        if (Oh) vh = Vh(Oh);
        else {
          const hh = new MutationObserver((() => {
            const bh = kh();
            bh && (hh.disconnect(), vh = Vh(bh))
          }));
          hh.observe(xh, {
            childList: !0,
            subtree: !0
          }), vh = () => {
            hh.disconnect()
          }
        }
        return () => {
          vh(), Bh.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [bh, hh])
    }
    var yv = Bh(4017),
      Pv = Bh(7081),
      rv = Bh(1965),
      Uv = Bh(2139),
      Av = Bh(2150),
      Mv = Bh(1391),
      Ev = Bh(3894),
      uv = Bh(1806);
    const hZ = 2e4,
      bZ = 6e5,
      BZ = new Set;

    function xZ() {
      const {
        gameEntrySource: hh,
        loadingOverlayVisible: bh
      } = (0, mh.m)(["gameEntrySource", "loadingOverlayVisible"]), Bh = (0, Ph.j)("connectedGame", (hh => (0, Ev.h)(hh) ? hh.lobbyName : null)), xh = (0, Ph.m)("localPlayerAlive"), Oh = (0, Ph.j)("players", (hh => null !== hh.localId && void 0 !== hh.byId[hh.localId])), [vh, Zh] = (0, kh.useState)(null);
      return !bh && xh && Oh && null !== Bh && vh !== Bh && Zh(Bh), (0, kh.useEffect)((() => {
        if (!(0, Ev.k)(hh) || null === vh || vh !== Bh || BZ.has(vh)) return;
        const bh = setTimeout((() => {
          BZ.add(vh), async function(hh) {
            const bh = await Mv.userContextManager.getCurrentUserContext();
            let Bh;
            try {
              Bh = (await rv.c.getWorldOwnerFriendOffer(bh)).owner
            } catch (kh) {
              return void console.warn("Couldn't ask who owns this world", kh)
            }
            if (!Bh || (0, Ev.m)(Bh.name, Date.now())) return;
            const xh = Bh;
            ! function(hh, bh) {
              const Bh = Date.now() + bZ;
              let xh = Date.now(),
                Vh = 0;
              const kh = () => {
                const Oh = Date.now(),
                  vh = Hh.gameBridge.latest("connectedGame");
                vh.lobbyName !== hh || Oh > Bh || (null === vh.websocketUrl ? xh = 1 / 0 : xh === 1 / 0 && !mh.d.get("loadingOverlayVisible") && Hh.gameBridge.latest("localPlayerAlive") && (xh = Oh + hZ), Vh = Oh < xh || !Hh.gameBridge.latest("localPlayerAlive") || mh.d.get("isUiHidden") || mh.d.get("isUiHiddenByCamera") || (0, ph.isTypingInInput)() || mh.d.get("loadingOverlayVisible") || (0, vB.t)() || (0, yv.g)() || (0, uv.n)() ? 0 : Vh + 1, Vh >= 2 ? bh() : setTimeout(kh, 500))
              };
              kh()
            }(hh, (() => {
              (0, Ev.d)(Uv.d.getSocialState().friends, xh.name) || ((0, Ev.l)(xh.name, Date.now()), Av.f.showWorldOwnerOffer(xh), (0, Vh.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(vh).catch((hh => {
            console.error("Failed to offer the world's owner as a friend", hh)
          }))
        }), hZ);
        return () => {
          clearTimeout(bh)
        }
      }), [hh, vh, Bh]), null
    }
    Bh(4701);
    var VZ = Bh(66),
      kZ = Bh(790),
      OZ = Bh(2956),
      vZ = Bh(42886),
      ZZ = Bh(5154),
      RZ = Bh(4e3),
      nZ = Bh(4694),
      oZ = Bh(7184),
      WZ = Bh(1916);
    const TZ = "dailyDropInGameAnnounced";

    function HZ(hh) {
      const bh = kZ.d.save_prompt_where_v1;
      return hh.signIn && ("hud_chip" === bh || "exit_sheet" === bh) && (0, OZ.c)("signIn")
    }

    function tZ() {
      const {
        userContext: hh
      } = (0, GV.e)(), bh = (0, kh.useRef)(hh);
      bh.current = hh;
      const {
        health: Bh,
        shield: xh
      } = (0, Ph.m)("health");
      fZ(Bh), fZ(xh), (0, vZ.c)((() => {
        (0, RZ.H)(Date.now())
      })), (0, kh.useEffect)((() => {
        let hh = 0;
        const Bh = setInterval((() => {
          const Bh = Date.now();
          "inGame" === mh.d.get("gameState") && Hh.gameBridge.latest("localPlayerAlive") && !mh.d.get("loadingOverlayVisible") && !document.hidden && (0, RZ.e)(1e3);
          const xh = (0, RZ.z)();
          xh >= 18e4 && (0, RZ.o)() && async function(hh) {
              var bh;
              return {
                signIn: !hh.isLoggedIn() && (0, nZ.d)().length > 0 && await (0, OZ.d)(),
                appDownload: null !== (0, OZ.i)(),
                dailyDrop: "ready" === (null === (bh = (0, ZZ.o)(hh.dailyDrop, (0, rV.C)())) || void 0 === bh ? void 0 : bh.kind)
              }
            }(bh.current).then((hh => {
              (0, RZ.N)(hh),
              function(hh) {
                HZ(hh) || hh.dailyDrop && (0, RZ.w)("daily_drop_ingame_v1")
              }(hh)
            }), (hh => {
              console.error("Couldn't read who the in-game prompts may ask", hh)
            })), hh = (0, RZ.D)(Bh) ? 0 : hh + 1,
            function(hh, bh, Bh) {
              var xh;
              const Vh = (0, RZ.x)();
              if (null === Vh || (0, RZ.B)()) return;
              const kh = !hh.isLoggedIn(),
                Oh = kZ.d.save_prompt_where_v1;
              if (Vh.signIn && kh && "hud_chip" === Oh && bh >= 3e5 && !(0, RZ.h)() && (0, RZ.l)("signIn", "hud")) return void(0, RZ.O)(!0);
              if (kh && HZ(Vh)) return;
              if (!Bh) return;
              const vh = hh.dailyDrop;
              if (null !== vh && Vh.dailyDrop && "toast" === kZ.d.daily_drop_ingame_v1 && bh >= 18e4 && "ready" === (null === (xh = (0, ZZ.o)(vh, (0, rV.C)())) || void 0 === xh ? void 0 : xh.kind) && lh.e.getItem(TZ) !== vh.collected.length && (0, RZ.s)()) return lh.e.setItem(TZ, vh.collected.length), (0, ZZ.v)("daily_drop.shown", "toast"), void Av.f.showInGamePrompt("dailyDrop");
              if (bh < 6e5) return;
              const Zh = Vh.signIn && kh && (0, OZ.c)("signIn");
              Zh && (0, RZ.w)("save_prompt_where_v1"), Zh && "in_game" === Oh && (0, RZ.l)("signIn", "in_game") ? Av.f.showInGamePrompt("signIn") : Vh.appDownload && !Zh && ((0, RZ.w)("app_prompt_ingame_v1"), "in_game" === kZ.d.app_prompt_ingame_v1 && (0, RZ.l)("appDownload", "in_game") && Av.f.showInGamePrompt("appDownload"))
            }(bh.current, xh, hh >= 2)
        }), 1e3);
        return () => {
          clearInterval(Bh)
        }
      }), []), (0, kh.useEffect)((() => (0, oZ.f)()), []);
      const [Vh, Oh] = (0, kh.useState)(RZ.G);
      return (0, kh.useEffect)((() => (Oh((0, RZ.G)()), (0, RZ.I)((() => {
        Oh((0, RZ.G)())
      })))), []), !Vh || hh.isLoggedIn() ? null : (0, oh.jsx)(XZ, {})
    }

    function fZ(hh) {
      const bh = (0, kh.useRef)(null),
        Bh = !(0, ZO.k)();
      (0, kh.useEffect)((() => (0, ZO.s)((() => {
        bh.current = null
      }))), []), (0, kh.useEffect)((() => {
        var xh;
        Bh && null !== hh && !0 === (null === (xh = bh.current) || void 0 === xh ? void 0 : xh.own) && hh < bh.current.value && (0, RZ.H)(Date.now()), bh.current = null === hh ? null : {
          value: hh,
          own: Bh
        }
      }), [hh, Bh])
    }

    function XZ() {
      const {
        t: hh
      } = (0, Ch.D)(), {
        menuStack: bh,
        isTouchScreen: Bh
      } = (0, mh.m)(["menuStack", "isTouchScreen"]), xh = bh.length > 0;
      if (xh && Bh) return null;
      const Vh = (0, oh.jsxs)("div", {
        className: xh ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, oh.jsxs)(pV.l, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, RZ.t)() && (0, RZ.L)("prompt.accept", "hud", "signIn"), (0, nZ.i)("hud")
          },
          children: [(0, oh.jsx)(gh.b, {
            name: "shield"
          }), hh("savePrompt:chip")]
        }), (0, oh.jsx)(pV._, {
          className: "SaveProgressChipClose",
          ariaLabel: hh("savePrompt:close"),
          onClick: () => {
            (0, RZ.L)("prompt.dismiss", "hud", "signIn"), (0, RZ.O)(!1)
          },
          children: (0, oh.jsx)(gh.b, {
            name: "xmark"
          })
        })]
      });
      return xh ? (0, VZ.createPortal)(Vh, (0, WZ.e)()) : Vh
    }
    var KZ = Bh(2793);
    const mZ = (0, kh.memo)((function(hh) {
        let {
          durationMs: bh,
          endsAtMs: Bh
        } = hh;
        const [, xh] = (0, kh.useReducer)((hh => hh + 1), 0), Vh = null === Bh ? bh : Math.max(Bh - Date.now(), 0);
        return (0, kh.useEffect)((() => {
          if (null === Bh || Vh <= 0) return;
          const hh = setTimeout(xh, Vh - 1e3 * (Math.ceil(Vh / 1e3) - 1));
          return () => {
            clearTimeout(hh)
          }
        })), (0, oh.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, eh.V)(Vh)
        })
      })),
      wZ = (0, kh.memo)((function() {
        const hh = (0, Ph.m)("localEffects");
        return (0, oh.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(hh).map((hh => {
            let [bh, {
              icon: Bh,
              displayName: xh,
              durationMs: Vh,
              endsAtMs: kh,
              level: Oh
            }] = hh;
            return (0, oh.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, oh.jsx)(KZ.e, {
                icon: Bh,
                className: "EffectInfoIcon"
              }), (0, oh.jsxs)("div", {
                className: vh()("EffectInfoRightSide", {
                  Untimed: null === Vh
                }),
                children: [(0, oh.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, oh.jsx)(nh.c, {
                    text: null !== xh && void 0 !== xh ? xh : bh,
                    className: "EffectInfoName SmallTextBold"
                  }), Oh > 1 && (0, oh.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, eh.A)(Oh)
                  })]
                }), null !== Vh && (0, oh.jsx)(mZ, {
                  durationMs: Vh,
                  endsAtMs: kh
                })]
              })]
            }, bh)
          })), (0, oh.jsx)(KV.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var lZ = Bh(2905),
      CZ = Bh(7502);

    function iZ(hh) {
      let {
        className: bh,
        style: Bh,
        vw: xh,
        maxPx: Vh,
        children: kh
      } = hh;
      console.assert("number" === typeof xh && "number" === typeof Vh, "vw and maxPx passed to Text must be numbers");
      const Oh = window.innerWidth * (xh / 100) > Vh ? `${Vh}px` : `${xh}vw`;
      return (0, oh.jsx)("div", {
        className: bh,
        style: {
          ...Bh,
          fontSize: Oh
        },
        children: kh
      })
    }
    var YZ = Bh(42892);

    function QZ(hh) {
      let {
        tasks: bh,
        lastDisplayedTasks: Bh
      } = hh;
      return (0, oh.jsx)(oh.Fragment, {
        children: Object.keys(bh).map((hh => (0, oh.jsx)(LZ, {
          task: bh[hh],
          lastDisplayedAs: Bh[hh]
        }, bh[hh].text)))
      })
    }

    function LZ(hh) {
      let {
        task: bh,
        lastDisplayedAs: Bh
      } = hh;
      const [xh, Vh] = (0, kh.useState)(null !== Bh && void 0 !== Bh && Bh.progress ? Bh.progress / bh.goal : 0), [Oh, vh] = (0, kh.useState)(!1), [Zh, Rh] = (0, kh.useState)(bh.claimed || !1);
      return (0, kh.useEffect)((() => {
        Vh(bh.progress / bh.goal)
      }), [bh.progress, bh.goal]), Zh ? null : (0, oh.jsxs)("div", {
        className: "Task",
        children: [(0, oh.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, oh.jsx)(iZ, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: bh.text
          })
        }), bh.progress < bh.goal ? (0, oh.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== xh ? (0, oh.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * xh + "%"
            }
          }) : null, (0, oh.jsx)("div", {
            className: "TaskProgressText",
            children: `${bh.progress}/${bh.goal}`
          })]
        }) : (0, oh.jsx)(pV.l, {
          className: "ClaimRewardButton",
          onClick: () => {
            vh(!0)
          },
          children: (0, oh.jsx)(iZ, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), Oh ? (0, oh.jsx)(pZ, {
          task: bh,
          close: () => {
            bh.claimed = !0, Rh(!0), vh(!1)
          }
        }) : null]
      })
    }

    function pZ(hh) {
      let {
        task: bh,
        close: Bh
      } = hh;
      const [xh, Vh] = (0, kh.useState)({}), [Oh, vh] = (0, kh.useState)("closed");
      (0, kh.useEffect)((() => {
        let hh;
        return "animStart" === Oh && (hh = setTimeout((() => {
          vh("animEnd")
        }), 700)), () => {
          clearTimeout(hh)
        }
      }), [Oh]), (0, YZ.c)((() => {
        Hh.gameBridge.send("completeTask", bh.text)
      }));
      const Zh = (0, wh.h)("currencyAmounts");
      return (0, oh.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === Oh ? "off" : "on",
        onClick: () => {
          if ("animEnd" === Oh)
            if (0 === bh.rewards.length) Bh(), Hh.gameBridge.send("completeTask", bh.text);
            else {
              const hh = {
                ...SV.c.get("currencyAmounts")
              };
              for (const bh in xh) hh[bh] = {
                ...hh[bh],
                amount: hh[bh].amount + xh[bh]
              };
              SV.c.apply({
                currencyAmounts: hh
              }), vh("closed")
            }
          else "closed" === Oh && (Vh(bh.rewards.pop()), vh("animStart"))
        },
        children: [(0, oh.jsx)("img", {
          className: "Chest",
          alt: "closed" !== Oh ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==Oh?"open":"closed"}.png`
        }), (0, oh.jsx)("div", {
          className: "Rewards",
          children: "closed" !== Oh ? Object.keys(xh).map((hh => {
            const bh = null === Zh || void 0 === Zh ? void 0 : Zh[hh];
            return !bh || bh.hidden ? null : (0, oh.jsxs)("div", {
              className: "Reward",
              children: [(0, oh.jsx)(gh.b, {
                name: bh.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: bh.iconColour
                }
              }), (0, oh.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === Oh ? 0 : xh[hh]
              })]
            }, hh)
          })) : null
        }), "animStart" === Oh ? (0, oh.jsx)(dZ, {}) : null, (0, oh.jsx)("div", {
          className: "ChestsLeft",
          children: bh.rewards.length
        })]
      })
    }

    function dZ() {
      const [hh, bh] = (0, kh.useState)(0);
      (0, kh.useEffect)((() => {
        bh(1)
      }), []);
      return (0, oh.jsx)(oh.Fragment, {
        children: Array.from({
          length: 40
        }).map(((bh, Bh) => (0, oh.jsx)(gh.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * hh * Math.cos(Bh / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * hh * Math.sin(Bh / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === hh ? 1 : 0
          }
        }, Bh)))
      })
    }

    function IZ() {
      setTimeout((() => {
        const hh = new Image,
          bh = new Image;
        hh.src = "/textures/miscImages/Treasure Chest open.png", bh.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    mh.d.get("requiredLibrariesLoaded") ? IZ() : Th.i.subscribe("requiredLibrariesLoaded", IZ);
    var JZ = Bh(5858),
      SZ = Bh(1937);

    function aZ(hh) {
      var bh, Bh;
      let {
        byId: xh,
        localId: Vh
      } = hh;
      return null === Vh ? null : null !== (bh = null === (Bh = xh[Vh]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : null
    }

    function NZ(hh) {
      let {
        lbStats: bh,
        storedState: Bh = {}
      } = hh;
      const {
        userContext: xh
      } = (0, GV.e)(), Vh = (0, Ph.j)("players", aZ), [Oh, vh] = (0, kh.useState)(Bh.selectedCat || (null === bh || void 0 === bh ? void 0 : bh[0]) || null), [Zh, Wh] = (0, kh.useState)(Bh.selectedTimeframe || "Today"), [Th, th] = (0, kh.useState)(null);
      (0, kh.useEffect)((() => {
        null === Oh && null !== bh && bh.length > 0 && vh(bh[0])
      }), [bh, Oh]);
      const [fh, Xh] = (0, kh.useState)(Bh.seeingTop || !1), [Kh, mh] = (0, kh.useState)(!1), wh = (0, kh.useRef)(null), lh = (0, kh.useCallback)((() => {
        null !== Oh && null !== Zh && (wh.current = {
          category: Oh.value,
          timeframe: Zh,
          seeTop: fh
        }, Hh.gameBridge.send("requestLeaderboard", {
          category: Oh.value,
          timeframe: Zh,
          seeTop: fh
        }), ih(!0), ph && dh(null))
      }), [Oh, Zh, Bh, fh]);
      (0, kh.useEffect)((() => {
        lh(), Bh.selectedCat = Oh, Bh.selectedTimeframe = Zh, Bh.seeingTop = fh
      }), [Oh, Zh, Bh, fh, lh]), (0, kh.useEffect)((() => {
        if ((null === Th || void 0 === Th ? void 0 : Th.length) > 0)
          if (fh) fh && mh(null === Yh(Th));
          else {
            for (const hh of Th)
              if (1 === hh.place) return void mh(!1);
            mh(!0)
          }
      }), [Th, fh]), (0, Rh.h)("leaderboardResponse", (hh => {
        let {
          category: bh,
          timeframe: Bh,
          seeTop: xh,
          data: Vh
        } = hh;
        const kh = wh.current;
        bh === (null === kh || void 0 === kh ? void 0 : kh.category) && Bh === kh.timeframe && xh === kh.seeTop && (th(Vh), ih(!1))
      }));
      const [Ch, ih] = (0, kh.useState)(!0);

      function Yh(hh) {
        const bh = aZ(Hh.gameBridge.latest("players"));
        for (let Bh = 0; Bh < hh.length; Bh++)
          if (hh[Bh].name === bh) return hh[Bh].place;
        return null
      }
      const [Qh, Lh] = (0, kh.useState)(!1), [ph, dh] = (0, kh.useState)(null);
      return (0, kh.useEffect)((() => {
        if (Th && !Qh) {
          const hh = Yh(Th);
          null !== hh && hh < (Bh.lastSeenPlayerPlace || 0) && dh(Bh.lastSeenPlayerPlace - hh), Lh(!0)
        }
      }), [Th, Bh, Qh]), (0, kh.useEffect)((() => () => {
        (null === Th || void 0 === Th ? void 0 : Th.length) > 0 && (Bh.lastSeenPlayerPlace = Yh(Th))
      }), [Th, Bh]), xh.isLoggedIn() ? (0, oh.jsxs)(oh.Fragment, {
        children: [(0, oh.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, oh.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, oh.jsx)(JZ.e, {
              options: bh,
              value: Oh,
              onChange: hh => {
                vh(hh)
              }
            })
          }), (0, oh.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, oh.jsx)(JZ.e, {
              options: eh.jc,
              value: Zh,
              onChange: hh => {
                Wh(hh.label)
              }
            })
          }), Kh ? (0, oh.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              Xh(!fh)
            },
            children: fh ? "See Yourself" : "See Top"
          }) : null]
        }), (0, oh.jsx)("div", {
          className: "LBTableWrapper",
          children: Ch ? (0, oh.jsx)("div", {
            className: "LoaderContainer",
            children: (0, oh.jsx)(SZ.c, {})
          }) : null === ph ? (0, oh.jsxs)("table", {
            className: "LBTable",
            children: [(0, oh.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, oh.jsxs)("tr", {
                children: [(0, oh.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, oh.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, oh.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: Oh.label.toUpperCase()
                })]
              })
            }), (0, oh.jsx)("tbody", {
              children: Th.map((hh => (0, oh.jsxs)("tr", {
                className: "LBTableTR " + (hh.name === Vh ? "LBTableTRYou" : ""),
                children: [(0, oh.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${hh.place}`
                }), (0, oh.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, oh.jsx)(nh.c, {
                    text: [{
                      entityName: hh.name
                    }]
                  })
                }), (0, oh.jsx)("td", {
                  className: "LBTableTD",
                  children: hh.stat
                })]
              }, hh.place)))
            })]
          }) : (0, oh.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              dh(null)
            },
            children: (0, oh.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, oh.jsx)("div", {
                className: "TriangleUp"
              }), (0, oh.jsx)("div", {
                className: "LBIncreaseText",
                children: `${ph} Place${ph>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, oh.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, oh.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, oh.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var gZ = Bh(5028);
    const FZ = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        onClose: Bh
      } = hh;
      (0, Lh.b)();
      const xh = (0, wh.h)("_tasks"),
        Vh = (0, wh.h)("_availableLeaderboards"),
        [Oh, vh] = (0, kh.useState)({});
      xh && Object.keys(xh).length > 0 && 0 === Object.keys(Oh).length && vh(xh);
      const [Zh] = (0, kh.useState)({
        tasks: {},
        leaderboard: {}
      }), Rh = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!xh && Object.keys(xh).length > 0,
          content: (0, oh.jsx)(QZ, {
            tasks: xh,
            lastDisplayedTasks: Oh
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Vh || void 0 === Vh ? void 0 : Vh.length) > 0,
          content: (0, oh.jsx)(NZ, {
            lbStats: Vh,
            storedState: Zh.leaderboard
          })
        }
      };

      function nh() {
        for (const hh in Rh)
          if (Rh[hh].getIsDefined()) return hh;
        return null
      }
      const [Wh, Th] = (0, kh.useState)(nh());

      function Hh() {
        vh({
          ...xh
        }), Bh()
      }(0, kh.useEffect)((() => {
        Wh || Th(nh())
      }), [nh()]), (0, CZ.c)(!0, Wh && bh), (0, kh.useEffect)((() => {
        bh && !Wh && (console.log("CLOSE"), Hh())
      }), [bh, Wh]);
      const [th, fh] = (0, kh.useState)(!1);
      return (0, kh.useEffect)((() => {
        bh && Wh && !th && fh(!0)
      }), [bh, th, Wh]), (0, kh.useEffect)((() => {
        !th && xh && "tasks" !== Wh && Th("tasks")
      }), [th, xh, Wh]), (0, oh.jsx)(oh.Fragment, {
        children: Wh ? (0, oh.jsx)(IV.d, {
          className: "RetentionFeaturesWrapper",
          show: bh,
          children: (0, oh.jsxs)(iV.c, {
            close: Hh,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, oh.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, oh.jsx)(qZ, {}), (0, oh.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, oh.jsx)(sZ, {
                  setCategory: Th,
                  menuCategories: Rh,
                  selectedCat: Wh
                }), (0, oh.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Rh[Wh].content
                })]
              })]
            }), (0, oh.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: kB.featureFlags.useDiscord && (0, oh.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, oh.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, oh.jsx)(zZ, {
                    tasks: xh
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function sZ(hh) {
      let {
        selectedCat: bh,
        setCategory: Bh,
        menuCategories: xh
      } = hh;
      return (0, oh.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(xh).map((hh => xh[hh].getIsDefined() ? (0, oh.jsx)(QV.c, {
          level: 2,
          className: "MenuHeaderCategory " + (hh === bh ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            Bh(hh)
          },
          children: xh[hh].Title
        }, hh) : null))
      })
    }

    function qZ() {
      const hh = (0, wh.h)("currencyAmounts");
      return (0, oh.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== hh && void 0 !== hh ? hh : {}).map((bh => {
          const Bh = hh[bh];
          return Bh.hidden ? null : (0, oh.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, oh.jsx)(gh.b, {
              name: Bh.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Bh.iconColour
              }
            }), (0, oh.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Bh.amount
            })]
          }, bh)
        }))
      })
    }

    function zZ(hh) {
      let {
        tasks: bh
      } = hh;
      return (0, oh.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          lh.e.setItem("DiscordPressed", !0), Hh.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, gZ.b)("discord_visit"), "joinDiscord" in bh && Th.i.OW("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, oh.jsx)(gh.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, oh.jsx)(lZ.c, {})]
      })
    }
    var cZ = Bh(39615),
      DZ = Bh(8533),
      jZ = Bh(395),
      eZ = Bh(1500),
      GZ = Bh(1815),
      yZ = Bh(3867),
      PZ = Bh(3096),
      rZ = Bh(3196),
      UZ = Bh(2721),
      AZ = Bh(1526),
      MZ = Bh(42899),
      EZ = Bh(42905),
      uZ = Bh(42908);

    function hR() {
      return (0, oh.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((hh, bh) => (0, oh.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, oh.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, oh.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, oh.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, oh.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, oh.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, bh)))
      })
    }
    var bR = Bh(42911),
      BR = Bh(42913),
      xR = Bh(3293);

    function VR(hh) {
      let {
        playersHere: bh,
        exclude: Bh,
        kS: xh
      } = hh;
      const {
        t: Vh
      } = (0, Ch.D)(), Oh = (0, xR.k)(xR.i), [vh, Zh] = (0, kh.useState)([]), Rh = [], nh = (hh, bh) => {
        const xh = [...Bh, ...Rh.map((hh => hh.player.name))];
        Rh.length < 3 && !(0, EZ.l)(xh, hh.name) && Rh.push({
          player: hh,
          status: bh
        })
      };
      for (const kh of bh) nh((0, BR.i)(kh.name, kh.cosmetics, kh.ranks), Vh("worldSocial:inThisWorld"));
      if ("loaded" === Oh.state.status)
        for (const kh of Oh.state.recentPlayers) kh.preview.name && !kh.preview.isError && nh({
          ...kh.preview,
          location: {
            status: "offline"
          }
        }, Vh("worldSocial:playedWithYou"));
      const Wh = hh => {
        Zh((bh => [...bh, hh])), xh(hh).finally((() => {
          Zh((bh => bh.filter((bh => bh !== hh))))
        }))
      };
      return (0, oh.jsx)(oh.Fragment, {
        children: Rh.map(((hh, bh) => {
          let {
            player: Bh,
            status: xh
          } = hh;
          return (0, oh.jsx)(BR.h, {
            zIndex: Rh.length - bh,
            player: Bh,
            status: xh,
            onSendFriendRequest: () => {
              Wh(Bh.name)
            },
            actions: (0, oh.jsx)(GZ.f, {
              tooltipInner: (0, oh.jsx)(oh.Fragment, {
                children: Vh("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, oh.jsx)(pV.c, {
                className: "FriendRequestButton",
                disabled: vh.includes(Bh.name),
                ariaLabel: `${Vh("recentPlayers:addFriend")} ${Bh.name}`,
                onClick: () => {
                  Wh(Bh.name)
                },
                children: (0, oh.jsx)(gh.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Bh.name}`)
        }))
      })
    }
    var kR = Bh(42921),
      OR = Bh(3118),
      vR = Bh(734),
      ZR = Bh(7579);
    const RR = ["auto", "auto_existing"];

    function nR(hh) {
      return RR.includes(hh)
    }

    function oR(hh, bh) {
      const Bh = (0, vR._)(hh);
      return null !== bh && (0, vR._)(bh) === Bh || (0, ZR.d)().some((hh => (0, vR._)(hh.name) === Bh))
    }
    const WR = new Set;

    function TR(hh) {
      return `worldSocialSeen:${hh}`
    }

    function HR(hh) {
      return !hh || WR.has(hh) || !0 === lh.e.getItem(TR(hh))
    }

    function tR(hh) {
      hh && !WR.has(hh) && (WR.add(hh), lh.e.setItem(TR(hh), !0))
    }
    var fR = Bh(4886),
      XR = Bh(4893);

    function KR(hh) {
      let {
        show: bh,
        onClose: Bh,
        opener: xh
      } = hh;
      const {
        lobbyName: Oh,
        shownLobbyName: vh
      } = (0, Ph.m)("connectedGame");
      return (0, kh.useEffect)((() => {
        bh && (0, Vh.reportAnalyticsClick)({
          id: "world_social.open",
          value: xh
        })
      }), [bh]), (0, oh.jsx)(iV.c, {
        show: bh && null !== Oh,
        close: Bh,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== xh,
        children: bh && null !== Oh && (0, oh.jsx)(mR, {
          lobbyName: Oh,
          worldCode: null !== vh && void 0 !== vh ? vh : Oh,
          onClose: Bh
        }, Oh)
      })
    }

    function mR(hh) {
      var bh;
      let {
        lobbyName: Bh,
        worldCode: xh,
        onClose: Oh
      } = hh;
      const {
        t: vh
      } = (0, Ch.D)(), Zh = (0, kh.useRef)(null), {
        settings: Rh,
        unconfirmed: nh,
        loading: Wh,
        change: Th,
        retry: Hh
      } = (0, MZ.k)(Bh), th = (0, Uv.n)(), fh = (0, Ph.m)("players"), Xh = (0, Ph.m)("hiddenPlayerNames"), [Kh, mh] = (0, kh.useState)([]), [wh, lh] = (0, kh.useState)([]), [ih, Yh] = (0, kh.useState)(!1), Qh = (0, fR.d)(), Lh = (0, kh.useMemo)((() => {
        var hh, bh;
        const Bh = null === fh.localId ? null : null !== (hh = null === (bh = fh.byId[fh.localId]) || void 0 === bh ? void 0 : bh.name) && void 0 !== hh ? hh : null;
        return fh.ids.flatMap((hh => {
          const bh = fh.byId[hh];
          return null !== bh && void 0 !== bh && bh.name && bh.name !== Bh ? [{
            name: bh.name,
            cosmetics: bh.cosmetics,
            ranks: bh.ranks
          }] : []
        }))
      }), [fh]), ph = (0, kh.useMemo)((() => (0, EZ.j)(th.friends, Bh, Lh.map((hh => hh.name)))), [th.friends, Bh, Lh]), dh = kB.featureFlags.canSeeRealPlayerNames ? Lh.filter((hh => null === (0, AZ.e)(hh.name, Xh))) : [], Ih = null !== Rh && void 0 !== Rh && Rh.canManage ? Rh : null, Jh = null !== Ih, Sh = null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.visibility) && void 0 !== bh ? bh : null, ah = "whitelist" === (null === Ih || void 0 === Ih ? void 0 : Ih.visibility), Nh = "private" === Sh || "whitelist" === Sh && !Jh, {
        userContext: Fh
      } = (0, GV.e)();
      (0, kh.useEffect)((() => {
        Jh && oR(Bh, Fh.getPersonalWorldLobbyName()) && tR(Fh.whamm)
      }), [Jh, Bh, Fh]);
      const sh = Nh ? vh("whitelist" === Sh ? "socialBar:inviteWorldManagersOnly" : Jh ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        qh = null === sh;
      (0, kh.useEffect)((() => Nh ? void 0 : Av.f.quietFriendAdded()), [Nh]), (0, kh.useEffect)((() => Av.f.quietFriendRequests()), []);
      const zh = (0, kh.useRef)(!1);
      (0, kh.useEffect)((() => {
        const hh = Zh.current,
          bh = !zh.current;
        zh.current = !0;
        const Bh = null === document.activeElement || document.activeElement === document.body;
        null !== hh && void 0 !== hh && hh.contains(document.activeElement) || !bh && !Bh || (0, QB.f)() || null === hh || void 0 === hh || hh.focus({
          preventScroll: !0
        })
      }), [qh]), (0, kh.useEffect)((() => {
        const hh = hh => {
          "Escape" !== hh.key || null !== document.activeElement && document.activeElement !== document.body || Oh()
        };
        return document.addEventListener("keydown", hh), () => {
          document.removeEventListener("keydown", hh)
        }
      }), [Oh]);
      const ch = th.loading && 0 === th.friends.length,
        Dh = th.friends.flatMap((hh => hh.name ? [hh.name] : [])),
        jh = Kh.filter((hh => !(0, EZ.l)(Dh, hh))),
        eh = ph.length + 3,
        Gh = jh.length + eh,
        yh = ih ? th.requests : th.requests.slice(0, 1),
        rh = async function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Bh of (0, EZ.n)(hh, DZ.D)) {
            if (!await Th({
                whitelistAdd: Bh
              }, (hh => (0, EZ.q)(hh, Bh, !0)), {
                quiet: bh
              })) return !1
          }
          return !0
        }, Uh = hh => {
          if (ah && Ih) return {
            on: (0, EZ.l)(Ih.whitelist, hh),
            onChange: bh => {
              (0, Vh.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: bh ? "on" : "off"
              }), Th(bh ? {
                whitelistAdd: [hh]
              } : {
                whitelistRemove: hh
              }, (Bh => (0, EZ.q)(Bh, [hh], bh)))
            }
          }
        }, Ah = async (hh, bh) => {
          (0, Vh.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: bh
          });
          const Bh = await (0, rZ.d)(hh, "world_social");
          return (0, rZ.b)(Bh, hh, {
            announceSent: !1
          }), "failed" !== Bh.kind && ("sent" === Bh.kind && mh((bh => (0, EZ.l)(bh, hh) ? bh : [...bh, hh])), ah && await rh([hh]), !0)
        };
      return (0, oh.jsxs)(QV.c, {
        level: 3,
        surface: "panel",
        ref: Zh,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: hh => {
          hh.target === hh.currentTarget && " " === hh.key && hh.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, oh.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, oh.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: vh("worldSocial:title")
          }), (0, oh.jsx)(pV.j, {
            className: "WorldSocialClose",
            onClick: Oh
          })]
        }), (0, oh.jsx)(uZ.e, {
          worldCode: xh,
          message: sh,
          discordInvite: (0, FV.isDiscordClient)(),
          pending: nh
        }), null === Rh && !Wh && (0, oh.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: Hh,
          children: vh("worldSocial:loadFailed")
        }), Jh && null !== Sh && (0, oh.jsx)(bR.b, {
          visibility: Sh,
          onPick: hh => {
            (async hh => {
              if (hh === Sh) return;
              (0, Vh.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: hh
              });
              const bh = [...OR.f.getRecentlyInvited(Bh), ...wh],
                xh = "whitelist" === hh && Rh ? (0, EZ.g)(ph, bh, Rh.whitelist) : [];
              await Th({
                setVisibility: hh
              }, (bh => ({
                ...bh,
                visibility: hh
              }))) && await rh(xh)
            })(hh)
          }
        }), th.requests.length > 0 && (0, oh.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, oh.jsx)(yZ.e, {
            label: (0, oh.jsxs)(oh.Fragment, {
              children: [(0, oh.jsx)(gh.b, {
                name: UZ.f
              }), " ", vh("socialBar:requests")]
            }),
            meta: (0, oh.jsxs)(oh.Fragment, {
              children: [th.requests.length, th.requests.length === eZ.p && (0, oh.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: vh("socialBar:limitReached")
              }), !ih && th.requests.length > 1 && (0, oh.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  Yh(!0)
                },
                children: vh("worldSocial:moreRequests", {
                  count: th.requests.length - 1
                })
              })]
            })
          }), (0, oh.jsx)("div", {
            className: "PlayerRows",
            children: yh.map(((hh, bh) => (0, oh.jsx)(BR.h, {
              zIndex: yh.length - bh,
              player: hh,
              actions: (0, oh.jsxs)(oh.Fragment, {
                children: [(0, oh.jsx)(GZ.f, {
                  tooltipInner: (0, oh.jsx)(oh.Fragment, {
                    children: vh("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, oh.jsx)(pV.c, {
                    className: "FriendRequestButton",
                    ariaLabel: `${vh("general:accept")} ${hh.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, rZ.c)(hh.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, oh.jsx)(gh.b, {
                      name: "check"
                    })
                  })
                }), (0, oh.jsx)(GZ.f, {
                  tooltipInner: (0, oh.jsx)(oh.Fragment, {
                    children: vh("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, oh.jsx)(pV.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${vh("general:decline")} ${hh.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, rZ.c)(hh.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, oh.jsx)(gh.b, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${hh.name}`)))
          })]
        }), (0, oh.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, oh.jsx)(yZ.e, {
            label: (0, oh.jsxs)(oh.Fragment, {
              children: [(0, oh.jsx)(gh.b, {
                name: UZ.e
              }), " ", vh("socialBar:friends")]
            }),
            meta: th.loaded && !Nh ? th.friends.length : void 0
          }), (0, oh.jsx)(kR.e, {
            label: vh("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: vh("worldSocial:addFriendPlaceholder"),
            onSubmit: async hh => await Ah(hh, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), ch && (0, oh.jsx)(hR, {}), !ch && (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsxs)("div", {
              className: "PlayerRows",
              children: [jh.map(((hh, bh) => (0, oh.jsx)(BR.h, {
                zIndex: Gh - bh,
                player: (0, BR.i)(hh, null),
                status: vh("worldSocial:requestSent"),
                pW: Uh(hh)
              }, `request:${hh}`))), !Nh && ph.map(((hh, bh) => (0, oh.jsx)(BR.e, {
                zIndex: eh - bh,
                row: hh,
                pW: Uh(hh.friend.name),
                canInvite: (0, EZ.c)(Rh) && "here" !== hh.place,
                pending: nh,
                invited: wh.includes(hh.friend.name),
                onInvite: () => {
                  (async hh => {
                    (0, Vh.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const bh = () => {
                      lh((bh => bh.filter((bh => bh !== hh))))
                    };
                    lh((bh => [...bh, hh]));
                    const xh = (0, EZ.o)(Rh, hh);
                    if ("none" !== xh) {
                      const Bh = rh([hh], "quiet" === xh);
                      if ("required" === xh && !await Bh) return void bh()
                    }
                    await (0, PZ.p)(hh, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (OR.f.record(Bh, hh), setTimeout(bh, jZ.A)) : bh()
                  })(hh.friend.name)
                }
              }, hh.friend.name))), th.loaded && 0 === th.friends.length && (0, oh.jsx)(VR, {
                playersHere: dh,
                exclude: Kh,
                kS: hh => Ah(hh, "suggestion")
              })]
            }), ah && th.loaded && 0 === th.friends.length && 0 === jh.length && (0, oh.jsx)("div", {
              className: "WorldSocialEmpty",
              children: vh("worldSocial:whitelistNoFriends")
            })]
          })]
        }), Qh && (0, oh.jsxs)(pV._, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, XR.g)({
              page: "players",
              source: "invite_popup"
            }), Oh()
          },
          children: [(0, oh.jsx)(gh.b, {
            name: "users-gear"
          }), " ", vh("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var wR = Bh(4912);

    function lR(hh) {
      let {
        show: bh,
        onClose: Bh,
        option: xh
      } = hh;
      const Vh = (0, Ph.j)("connectedGame", (hh => (0, wR.e)(hh) ? hh.lobbyName : null));
      return function(hh) {
        const {
          gameEntrySource: bh,
          loadingOverlayVisible: Bh
        } = (0, mh.m)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: xh
        } = (0, GV.e)(), Vh = (0, Ph.m)("localPlayerAlive"), Oh = (0, Ph.j)("players", (hh => null !== hh.localId && void 0 !== hh.byId[hh.localId])), vh = (0, fh.m)(), Zh = (0, kh.useRef)(null), Rh = (0, kh.useRef)(null), nh = "worldCreation" === bh, oh = xh.whamm, Wh = xh.getPersonalWorldLobbyName();
        (0, kh.useEffect)((() => {
          var bh;
          null !== hh && (null === (bh = Rh.current) || void 0 === bh ? void 0 : bh.lobbyName) !== hh && null !== QR(hh, nh, oh, Wh) && (Rh.current = (0, MZ.h)(hh))
        }), [nh, hh, oh, Wh]), (0, kh.useEffect)((() => {
          if (null !== hh && (!Bh && Vh && Oh)) return vh.whenShown((() => {
            var bh;
            const Bh = Zh.current === hh ? null : QR(hh, nh, oh, Wh);
            if (null === Bh) return;
            const xh = (null === (bh = Rh.current) || void 0 === bh ? void 0 : bh.lobbyName) === hh ? Rh.current : (0, MZ.h)(hh);
            Rh.current = null, Zh.current = hh,
              function(hh, bh, Bh, xh) {
                const {
                  lobbyName: Vh
                } = hh, kh = () => {
                  ! function(hh, bh) {
                    if (!JR()) return void bh(!0);
                    const Bh = performance.now() + dR;
                    let xh = 0;
                    const Vh = () => {
                      xh = JR() ? 0 : xh + 1, xh >= 2 ? bh(!0) : !IR(hh) || performance.now() > Bh ? bh(!1) : setTimeout(Vh, pR)
                    };
                    setTimeout(Vh, pR)
                  }(Vh, (kh => {
                    var Oh;
                    xh();
                    const vh = "auto_existing" === bh && HR(Bh);
                    kh && IR(Vh) && !iR(Vh) && !vh && (LR(hh) ? YR(Vh) : (YR(Vh), tR(Bh), (0, MZ.e)(hh), Rb.f.toggleDialog("inviteLink", bh), "inviteLink" !== (null === (Oh = Rb.f.topDialog()) || void 0 === Oh ? void 0 : Oh.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === bh && !LR(hh)) return void kh();
                hh.response.then((hh => {
                  if (!("error" in hh)) return hh.settings.canManage ? void kh() : (YR(Vh), void xh());
                  xh()
                }))
              }(xh, Bh, oh, (() => {
                Zh.current === hh && (Zh.current = null)
              }))
          }))
        }), [vh, nh, Bh, hh, Vh, Oh, oh, Wh])
      }(Vh), (0, kh.useEffect)((() => {
        bh && null !== Vh && YR(Vh)
      }), [bh, Vh]), null !== Vh ? (0, oh.jsx)(KR, {
        show: bh,
        onClose: Bh,
        opener: nR(xh) ? xh : "icon"
      }) : (0, oh.jsx)(cZ.c, {
        show: bh,
        onClose: Bh
      })
    }
    const CR = new Set;

    function iR(hh) {
      return CR.has(hh) || !!lh.g.getItem(`worldSocialShown:${hh}`)
    }

    function YR(hh) {
      CR.add(hh), lh.g.setItem(`worldSocialShown:${hh}`, !0)
    }

    function QR(hh, bh, Bh, xh) {
      return iR(hh) ? null : function(hh) {
        let {
          justMade: bh,
          playerId: Bh,
          lobbyName: xh,
          personalWorld: Vh
        } = hh;
        return bh ? "auto" : !HR(Bh) && oR(xh, Vh) ? "auto_existing" : null
      }({
        justMade: bh,
        playerId: Bh,
        lobbyName: hh,
        personalWorld: xh
      })
    }

    function LR(hh) {
      let {
        answer: bh
      } = hh;
      return null !== bh && "settings" in bh && !bh.settings.canManage
    }
    const pR = 500,
      dR = 3e4;

    function IR(hh) {
      return "inGame" === mh.d.get("gameState") && Hh.gameBridge.latest("connectedGame").lobbyName === hh
    }

    function JR() {
      return (0, QB.f)() || mh.d.get("loadingOverlayVisible") || (0, vB.t)()
    }
    var SR = Bh(42156),
      aR = Bh(6658),
      NR = Bh(2610),
      gR = Bh(6654);

    function FR(hh, bh, Bh) {
      return gR.c.overridesTexture(hh) ? gR.c.getTexture(hh, bh).url : Bh
    }
    var sR = Bh(14835);
    const qR = (hh, bh) => {
        (0, kh.useEffect)((() => {
          setTimeout((() => {
            hh && hh.current && hh.current.focus()
          }), 1)
        }), [bh])
      },
      zR = (0, kh.memo)((function(hh) {
        let {
          isInputActive: bh,
          onClose: Bh,
          onChange: xh,
          textAreaRef: Vh,
          fontSize: kh,
          lineHeight: Oh,
          currText: vh
        } = hh;
        return (0, oh.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, oh.jsx)("img", {
            src: FR("board_full", aR.i.BLOCK, sR),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, oh.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: vh,
            ref: Vh,
            style: {
              fontSize: `${kh}rem`,
              lineHeight: `${Oh}rem`
            },
            onKeyDown: hh => {
              "Escape" !== hh.key && (hh.stopPropagation(), "Tab" === hh.key && function(hh) {
                hh.preventDefault();
                const bh = hh.target,
                  {
                    value: Bh
                  } = bh;
                let xh = bh.selectionStart,
                  Vh = bh.selectionEnd,
                  kh = Bh.slice(xh, Vh);
                if (!kh.includes("\n") && !hh.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; xh > 0 && "\n" !== Bh[xh - 1];) xh--;
                const Oh = "\n" === Bh[Vh - 1];
                Oh && Vh--;
                kh = Bh.slice(xh, Vh);
                const vh = kh.split("\n").map((bh => hh.shiftKey ? bh.replace(/^\t/, "") : "\t" + bh)).join("\n");
                if (hh.shiftKey && Bh.slice(xh, Vh) === vh) return;
                let {
                  selectionStart: Zh
                } = bh;
                bh.setSelectionRange(xh, Vh), Zh > xh && (!hh.shiftKey || "\t" === kh[0]) && (Zh += hh.shiftKey ? -1 : 1);
                Vh = xh + vh.length + (Oh ? 1 : 0), document.execCommand("insertText", !1, vh), bh.setSelectionRange(Zh, Vh)
              }(hh), (0, NR.y)(hh.code) && Bh())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: xh
          })]
        })
      }));

    function cR(hh) {
      return 1.3 * hh
    }

    function DR(hh, bh, Bh) {
      return Bh ? (0, SR.o)(hh, bh, Bh.width, Bh.height) : (0, SR.k)(hh, bh)
    }
    const jR = (0, kh.memo)((function(hh) {
        var bh, Bh, xh;
        let {
          show: Vh,
          onOpen: Oh,
          onClose: vh
        } = hh;
        const [Zh, Rh] = (0, kh.useState)(null), nh = (0, kh.useRef)(null), Wh = hh => {
          nh.current = hh, Rh(hh)
        }, Th = (0, kh.useCallback)((() => {
          const hh = nh.current;
          nh.current = null, hh && function(hh) {
            let {
              pos: bh,
              noticeboardSpan: Bh,
              text: xh,
              textSize: Vh,
              openedWith: kh
            } = hh;
            Bh && xh === kh.text && Vh === kh.textSize || Hh.gameBridge.send("writeOnBoard", {
              pos: bh,
              text: xh,
              GZ: (0, SR.s)(kh.text),
              textSize: Vh
            })
          }(hh)
        }), []);
        (0, kh.useLayoutEffect)((() => Vh ? Th : void 0), [Vh, Th]), (0, Ph.e)("boardEditRequested", (hh => {
          var bh, Bh;
          if (!kB.featureFlags.canSeePlayerWrittenText) return;
          if (Vh) return void vh();
          if (null === hh) return;
          const {
            pos: xh,
            noticeboardSpan: kh,
            text: Zh
          } = hh, Rh = null !== (bh = null !== (Bh = hh.textSize) && void 0 !== Bh ? Bh : lh.e.getItem("lastBoardTextSize")) && void 0 !== bh ? bh : 0;
          Wh({
            pos: xh,
            noticeboardSpan: kh,
            text: Zh,
            typed: Zh,
            textSize: Rh,
            openedWith: {
              text: Zh,
              textSize: Rh
            }
          }), lh.e.setItem("lastBoardTextSize", Rh), Oh()
        }));
        const th = (0, kh.useRef)(null);
        qR(th, Vh), (0, ZB.r)(th, {
          kind: "sign",
          submit: vh
        });
        const fh = (0, kh.useRef)(null);
        (0, kh.useLayoutEffect)((() => {
          if (Vh) return (0, KB.e)((hh => {
            var bh;
            let {
              top: Bh
            } = hh;
            null === (bh = fh.current) || void 0 === bh || bh.style.setProperty("--visible-top", `${Bh}px`)
          }))
        }), [Vh]), (0, dB.b)("WriteOnBoardOpen", Vh);
        const Xh = null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.textSize) && void 0 !== bh ? bh : 0,
          Kh = function(hh, bh) {
            const Bh = SR.d[hh];
            if (!bh) return Bh.uiFontSize;
            const {
              numLines: xh,
              charsPerLine: Vh
            } = (0, SR.w)(bh.width, bh.height, hh);
            return Bh.uiFontSize * Math.min(Bh.charsPerLine / Vh, Bh.numLines / xh)
          }(Xh, null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.noticeboardSpan) && void 0 !== Bh ? Bh : null),
          mh = cR(Kh);
        return (0, oh.jsxs)(iV.c, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: vh,
          escDoesExit: !0,
          show: Vh,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, oh.jsx)(zR, {
            isInputActive: () => Vh,
            onClose: vh,
            onChange: hh => {
              const bh = DR(hh.target.value, Xh, Zh.noticeboardSpan);
              bh !== Zh.text && Wh({
                ...Zh,
                text: bh,
                typed: bh
              })
            },
            textAreaRef: th,
            fontSize: Kh,
            lineHeight: mh,
            currText: null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.text) && void 0 !== xh ? xh : ""
          }), (0, oh.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: fh,
            onMouseDown: hh => {
              hh.preventDefault()
            },
            children: [(0, oh.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, oh.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((hh, bh) => (0, oh.jsx)(pV.c, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var hh;
                  hh = bh, Wh({
                    ...Zh,
                    textSize: hh,
                    text: DR(Zh.typed, hh, Zh.noticeboardSpan)
                  }), lh.e.setItem("lastBoardTextSize", hh)
                },
                disabled: Xh === bh,
                children: hh
              }, hh)))
            })]
          })]
        })
      })),
      eR = (0, kh.memo)((function(hh) {
        let {
          show: bh,
          onOpen: Bh,
          onClose: xh
        } = hh;
        const [Vh, Oh] = (0, kh.useState)(""), vh = () => {
          xh(), Hh.gameBridge.send("writeNameTag", Vh)
        };
        (0, Rh.h)("EditNameTag", (hh => {
          kB.featureFlags.canSeePlayerWrittenText && null !== hh && (Oh(hh), Bh())
        }));
        const Zh = (0, kh.useRef)(null);
        qR(Zh, bh), (0, ZB.r)(Zh, {
          kind: "nameTag",
          submit: vh
        });
        const nh = SR.I.nameTag.uiFontSize,
          Wh = cR(nh);
        return (0, oh.jsxs)(iV.c, {
          className: "WriteOnBoardBg",
          close: vh,
          escDoesExit: !0,
          show: bh,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, oh.jsx)("div", {
            className: "NameTagTrim",
            children: (0, oh.jsx)(zR, {
              isInputActive: () => bh,
              onClose: vh,
              onChange: hh => {
                const bh = hh.target.value.replaceAll("\n", "");
                Oh((0, SR.q)(bh, "nameTag"))
              },
              textAreaRef: Zh,
              fontSize: nh,
              lineHeight: Wh,
              currText: Vh
            })
          }), (0, oh.jsx)(pV.c, {
            onClick: vh,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var GR = Bh(747),
      yR = Bh(22944);

    function PR(hh, bh, Bh, xh, Vh) {
      const kh = (0, GR.Y)(hh);
      return kh[bh] = Bh, {
        pages: kh,
        title: xh,
        published: Vh
      }
    }
    class rR {
      constructor(hh) {
        this.read = hh, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(hh) {
        this.clearTimer(), this.sentKey = JSON.stringify(hh), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(hh) {
        const bh = this.sentAt + 600 - Date.now();
        bh <= 0 ? this.sendIfChanged(hh) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), bh))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(hh) {
        this.clearTimer();
        const bh = JSON.stringify(hh);
        this.opening || bh === this.sentKey || (this.sentKey = bh, this.sentSinceOpen = !0, this.sentAt = Date.now(), Hh.gameBridge.send("writeBook", hh))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const UR = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        onOpen: Bh,
        onClose: xh
      } = hh;
      const [Vh, Oh] = (0, kh.useState)(""), [vh, Zh] = (0, kh.useState)(0), [nh, Wh] = (0, kh.useState)(!1), [Th, Hh] = (0, kh.useState)((0, GR.Y)([])), [th, fh] = (0, kh.useState)("Title"), [Xh, Kh] = (0, kh.useState)(!0), mh = () => PR(Th, vh, Vh, th, !Xh), wh = (0, kh.useRef)(mh), [lh] = (0, kh.useState)((() => new rR((() => wh.current()))));
      (0, kh.useLayoutEffect)((() => {
        wh.current = mh, lh.rendered()
      })), (0, kh.useEffect)((() => {
        if (!bh) return;
        const hh = () => {
            "hidden" === document.visibilityState && lh.saveNow()
          },
          Bh = () => {
            lh.saveNow()
          };
        return document.addEventListener("visibilitychange", hh), window.addEventListener("pagehide", Bh), () => {
          document.removeEventListener("visibilitychange", hh), window.removeEventListener("pagehide", Bh), lh.saveNow()
        }
      }), [bh, lh]);
      (0, Rh.h)("gameConnectionResumed", (() => {
        lh.resumed()
      })), (0, Rh.h)("EditBook", (hh => {
        let {
          pages: bh,
          title: xh,
          isPublished: Vh
        } = hh;
        var kh, vh;
        kB.featureFlags.canSeePlayerWrittenText && (null !== bh ? (lh.opened(PR(bh, 0, null !== (kh = bh[0]) && void 0 !== kh ? kh : "", xh, Vh)), Hh(bh), Oh(null !== (vh = bh[0]) && void 0 !== vh ? vh : ""), fh(xh), Zh(0), Wh(!1), Kh(!Vh), Bh()) : Hh((0, GR.Y)([])))
      }));
      const Ch = (0, kh.useRef)(null),
        ih = (0, kh.useRef)(null);
      qR(Ch, bh), (0, ZB.r)(Ch, {
        kind: "book"
      }), (0, ZB.r)(ih, {
        kind: "Rv"
      });
      const Yh = SR.I.book.uiFontSize,
        Qh = cR(Yh),
        Lh = hh => {
          nh && (Th[vh] = Vh, Wh(!1)), Oh(Th[hh]), Zh(hh)
        };
      return (0, oh.jsxs)(iV.c, {
        className: "WriteOnBoardBg",
        close: () => {
          lh.saveNow(), xh()
        },
        escDoesExit: !0,
        show: bh,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, oh.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, oh.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: th,
            ref: ih,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Qh}rem`
            },
            onKeyDown: hh => {
              Xh && hh.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: hh => {
              let bh = hh.target.value;
              bh = (0, SR.q)(bh, "Rv"), fh(bh)
            },
            readOnly: !Xh
          }), (0, oh.jsx)("img", {
            src: FR("book_page", aR.i.ITEM, yR),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, oh.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, oh.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: Vh,
              ref: Ch,
              style: {
                fontSize: `${Yh}rem`,
                lineHeight: `${Qh}rem`
              },
              onKeyDown: hh => {
                Xh && hh.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: hh => {
                const bh = hh.target.value;
                Oh((0, SR.q)(bh, "book")), Wh(!0)
              },
              readOnly: !Xh
            })
          })]
        }), (0, oh.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, oh.jsx)(pV.c, {
            disabled: 0 === vh,
            onClick: () => {
              Lh(vh - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, oh.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, oh.jsx)(pV.c, {
            disabled: 9 === vh,
            onClick: () => {
              Lh(vh + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, oh.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, oh.jsx)(pV.c, {
            onClick: () => {
              Kh(!Xh), lh.save({
                ...mh(),
                published: Xh
              })
            },
            className: "BookNavButton",
            children: Xh ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var AR = Bh(4907),
      MR = Bh(13412);

    function ER(hh) {
      let {
        show: bh,
        buttons: Bh
      } = hh;
      const {
        t: xh
      } = (0, Ch.D)(), Vh = (0, kh.useRef)(null);
      return (0, kh.useEffect)((() => {
        var hh, Bh;
        const xh = bh ? (0, AR.t)() : null;
        if (!xh || !(0, Ah.i)()) return;
        const kh = (0, AR.i)().findIndex((hh => hh.id === xh));
        (0, MR.o)(null !== (hh = null === (Bh = Vh.current) || void 0 === Bh ? void 0 : Bh.children[kh]) && void 0 !== hh ? hh : null)
      }), [bh]), 0 === Bh.length ? null : (0, oh.jsx)("div", {
        ref: Vh,
        className: "ClientGameInventoryButtons",
        onPointerDown: hh => {
          hh.stopPropagation()
        },
        onPointerUp: hh => {
          hh.stopPropagation()
        },
        children: Bh.map((hh => {
          const bh = xh(hh.labelKey);
          return (0, oh.jsxs)(pV.l, {
            className: hh.className,
            disabled: hh.disabled,
            onClick: () => {
              (0, AR.l)(hh)
            },
            ariaLabel: hh.iconOnly ? bh : void 0,
            title: hh.iconOnly ? bh : void 0,
            children: [hh.icon && (0, oh.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === hh.icon.kind && (0, oh.jsx)(ah.e, {
                itemName: hh.icon.name,
                amount: 0
              }), "image" === hh.icon.kind && (0, oh.jsx)("img", {
                src: hh.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === hh.icon.kind && (0, oh.jsx)(gh.b, {
                name: hh.icon.name
              })]
            }), !hh.iconOnly && bh]
          }, hh.id)
        }))
      })
    }
    var uR = Bh(39976),
      hn = Bh(39489),
      bn = Bh(1760);
    let Bn = null;
    window.setShowInventoryAdsOverride = hh => {
      Bn = hh
    };
    const xn = 24e4;
    var Vn = Bh(2367),
      kn = Bh(2748),
      On = Bh(6560),
      vn = Bh(4652);
    let Zn = !1;

    function Rn(hh) {
      var bh;
      let {
        draggedInfo: {
          name: Bh,
          attributes: xh,
          amount: Vh
        },
        toAddRef: kh
      } = hh;
      return (0, oh.jsx)("div", {
        className: "DraggedInvenItem",
        ref: kh,
        children: (0, oh.jsx)(ah.e, {
          itemName: Bh,
          amount: Vh,
          enchantmentTier: null === xh || void 0 === xh || null === (bh = xh.customAttributes) || void 0 === bh ? void 0 : bh.enchantmentTier,
          bar: (0, yh.h)(xh)
        })
      })
    }

    function nn(hh) {
      let {
        className: bh = "",
        displayInfo: Bh,
        domRef: xh
      } = hh;
      return (0, oh.jsxs)(QV.c, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${bh}`,
        ref: xh,
        children: [(0, oh.jsx)(nh.c, {
          text: (0, eh.gb)(Bh.name, {
            fontStyle: Bh.fontStyle
          })
        }), (0, oh.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, oh.jsx)(nh.c, {
            text: Bh.desc
          })
        })]
      })
    }

    function Wn(hh) {
      let {
        info: bh,
        draggedInfo: Bh
      } = hh;
      const xh = (0, kh.useRef)(null);
      return (0, kh.useLayoutEffect)((() => {
        const hh = xh.current,
          {
            left: Bh,
            top: Vh
          } = function(hh, bh, Bh, xh) {
            const Vh = xh.left * Bh.width / 100 + 4,
              kh = Bh.width - xh.right * Bh.width / 100 - 4 - bh.width,
              Oh = xh.top * Bh.height / 100 + 4,
              vh = Bh.height - 4 - bh.height;
            return {
              left: Math.max(Vh, Math.min(hh.x - bh.width / 2, kh)),
              top: Math.max(Oh, Math.min(hh.y - 48 - bh.height, vh))
            }
          }({
            x: bh.initTouchX,
            y: bh.initTouchY
          }, {
            width: hh.offsetWidth,
            height: hh.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, mh.d.get("notchSize"));
        hh.style.left = `${Bh}px`, hh.style.top = `${Vh}px`
      }), [bh]), (0, oh.jsxs)(QV.c, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: xh,
        children: [(0, oh.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Bh.amount / bh.maxAmount * 100 + "%"
          }
        }), (0, oh.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Bh.amount, "/", bh.maxAmount]
        })]
      })
    }
    var Tn = Bh(889);
    const Hn = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        onOpen: Bh,
        onClose: xh
      } = hh;
      const Vh = (0, kh.useRef)({
          pos: null
        }),
        [Oh, vh] = (0, kh.useState)([0, 0, 0, 0]),
        {
          userContext: Zh
        } = (0, GV.e)();
      (0, Ph.e)("ironChestOpenRequested", (hh => {
        let {
          pos: bh,
          ownerDbId: xh,
          cachedPasskey: kh
        } = hh;
        if (Vh.current.pos = bh, xh !== Zh.whamm) return null !== kh ? (vh(kh), void Rh(kh)) : void Bh();
        Rh(Oh)
      })), (0, Ph.e)("localEffectUpdated", (hh => {
        "Thief" === hh && xh()
      }));
      const Rh = hh => {
        const {
          pos: bh
        } = Vh.current;
        Hh.gameBridge.send("openIronChest", {
          pos: bh,
          fZ: hh
        })
      };
      return (0, oh.jsx)(iV.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: xh,
        escDoesExit: !0,
        show: bh,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, oh.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, oh.jsx)(tn, {
            fZ: Oh,
            onPasskeyUpdated: vh,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Rh(Oh)
            }
          })
        })
      })
    }));

    function tn(hh) {
      let {
        className: bh = "",
        fZ: Bh,
        onPasskeyUpdated: xh,
        confirmText: Vh,
        onConfirm: kh
      } = hh;
      const {
        t: Oh
      } = (0, Ch.D)();
      return (0, oh.jsxs)("div", {
        className: `${bh} IronChestPasskeyInput`,
        children: [(0, oh.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: Oh("ironChest:passkeyInputTitle")
        }), (0, oh.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Tn.l.ironChestPasskeyLength).fill(0).map(((hh, bh) => (0, oh.jsx)(fn, {
            digit: Bh[bh],
            onPasskeyDigitUpdated: hh => {
              const Vh = [...Bh];
              Vh[bh] = hh, xh(Vh)
            }
          }, bh)))
        }), (0, oh.jsx)(pV.l, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: kh,
          children: Oh(Vh)
        })]
      })
    }

    function fn(hh) {
      let {
        digit: bh,
        onPasskeyDigitUpdated: Bh
      } = hh;
      return (0, oh.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, oh.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, oh.jsx)(pV.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Bh(eh.e.mod(bh + 1, 10))
            },
            children: (0, oh.jsx)(gh.b, {
              name: "angle-up"
            })
          }), (0, oh.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: bh
          }), (0, oh.jsx)(pV.l, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Bh(eh.e.mod(bh - 1, 10))
            },
            children: (0, oh.jsx)(gh.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Xn(hh, bh) {
      return function(hh) {
        return "number" === typeof hh && Number.isFinite(hh) && hh > 0
      }(bh) ? Math.floor((null !== hh && void 0 !== hh ? hh : 0) / bh) : null
    }

    function Kn(hh, bh, Bh) {
      const xh = Xn(hh, bh);
      return null === xh ? 0 : xh === Bh ? 100 : (null !== hh && void 0 !== hh ? hh : 0) % bh / bh * 100
    }
    var mn = Bh(39766),
      wn = Bh(42923);

    function Cn(hh) {
      let {
        specialItemInfo: bh,
        setHovered: Bh,
        pointerDown: xh,
        pointerUp: Vh,
        enchantingTablePosition: Oh,
        enchantingTableBlockName: vh
      } = hh;
      const {
        t: Zh
      } = (0, Ch.D)(), [Rh, nh] = (0, kh.useState)(null), [Wh, Th] = (0, kh.useState)(null), th = (0, wh.h)("auraPerLevel"), fh = Xn((0, Ph.m)("aura"), th);
      (0, kh.useEffect)((() => {
        if (!bh) return void nh(null);
        let hh = !0;
        return Hh.gameBridge.query("enchantingOffer", {
          slot: bh.idx,
          name: bh.name,
          blockName: vh
        }).then((Bh => {
          var xh, Vh;
          let {
            perks: kh,
            options: Oh
          } = Bh;
          if (!hh) return;
          const vh = {
            isEnchantable: kh.length > 0,
            possibleEnchantments: kh,
            options: Oh.map((hh => {
              let {
                level: bh,
                odds: Bh
              } = hh;
              return {
                level: bh,
                possibilities: Object.fromEntries(Bh.map(((hh, bh) => [`Tier ${bh+1}`, hh])))
              }
            })),
            isAlreadyEnchanted: kh.length > 0 && void 0 !== (null === (xh = bh.attributes) || void 0 === xh || null === (Vh = xh.customAttributes) || void 0 === Vh ? void 0 : Vh.enchantmentTier)
          };
          nh(vh), (hh => {
            const bh = hh.options.map((hh => Object.entries(hh.possibilities).map((hh => {
              let [bh, Bh] = hh;
              return {
                str: `${bh}: ${Bh>0?Bh<.01?Bh.toPrecision(1):Bh.toFixed(2):0}%\n`,
                style: {
                  color: eh.bb[bh]
                }
              }
            }))));
            Th(bh)
          })(vh)
        })), () => {
          hh = !1
        }
      }), [bh, Oh, vh]);
      const Xh = [];
      for (let kh = 0; kh < wn.i; kh++) {
        const hh = null === Rh || void 0 === Rh ? void 0 : Rh.options[kh],
          xh = !hh || null === fh || hh.level > fh;
        Xh.push((0, oh.jsx)(pV.c, {
          className: "EnchantmentButton",
          onPointerEnter: hh ? hh => null === Bh || void 0 === Bh ? void 0 : Bh()(!0, {
            name: "",
            desc: Wh[kh]
          }, hh) : void 0,
          onPointerLeave: hh ? () => null === Bh || void 0 === Bh ? void 0 : Bh()(!1) : void 0,
          onClick: xh ? void 0 : () => {
            Hh.gameBridge.send("enchantItem", {
              slot: bh.idx,
              level: hh.level,
              tablePos: Oh
            }), nh(null)
          },
          disabled: xh,
          children: hh ? (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Zh("enchantments:cost"), ": ", Zh("enchantments:levels", {
                level: hh.level
              })]
            }), (0, oh.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, oh.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, oh.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Zh("enchantments:tier")
                }), Object.entries(hh.possibilities).map((hh => {
                  let [bh, Bh] = hh;
                  return 0 === Bh ? null : (0, oh.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: eh.bb[bh]
                    },
                    children: bh
                  }, bh)
                }))]
              }), (0, oh.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, oh.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Zh("enchantments:odds")
                }), Object.entries(hh.possibilities).map((hh => {
                  let [bh, Bh] = hh;
                  return 0 === Bh ? null : (0, oh.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: eh.bb[bh]
                    },
                    children: [Bh > 0 && Bh < .1 ? "<0.1" : Bh.toFixed(0 < Bh && Bh < .95 ? 1 : 0), "%"]
                  }, bh)
                }))]
              })]
            })]
          }) : !1 === (null === Rh || void 0 === Rh ? void 0 : Rh.isEnchantable) ? (0, oh.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Zh("enchantments:notEnchantable")
          }) : (0, oh.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Zh("enchantments:enterItem")
          })
        }, kh))
      }
      return (0, oh.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, oh.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: vh
        }), (0, oh.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, oh.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, oh.jsx)(hb, {
              idx: rh,
              setHovered: hh => {
                null === Bh || void 0 === Bh || Bh(rh)(hh)
              },
              pointerDown: xh,
              pointerUp: Vh,
              draggedInfo: null,
              specialItemInfo: bh,
              variation: "Enchanting Table"
            }), Rh && Rh.possibleEnchantments.length > 0 && (0, oh.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, oh.jsx)("h2", {
                children: "Possible Perks:"
              }), Rh.possibleEnchantments.map((hh => (0, oh.jsxs)(kh.Fragment, {
                children: [(0, oh.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, oh.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, oh.jsx)(ah.e, {
                      itemName: `${hh} Enchantment`,
                      amount: 1
                    })
                  }), (0, oh.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: hh
                  })]
                }), (0, oh.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Zh((0, mn.g)(hh).translationKey)
                })]
              }, hh)))]
            })]
          }), (0, oh.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Rh && Rh.isAlreadyEnchanted && (0, oh.jsx)(QV.c, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Zh("enchantments:alreadyEnchanted")
            }), Xh]
          })]
        })]
      })
    }
    var Yn = Bh(42925);

    function Qn(hh) {
      var bh;
      let {
        specialItemInfo: Bh,
        setSpecialItemInfo: xh,
        setHovered: Vh,
        pointerDown: Oh,
        pointerUp: vh
      } = hh;
      const {
        t: Zh
      } = (0, Ch.D)(), Rh = (0, Ph.j)("inventory", (hh => hh.freeSlots)), [nh, Wh] = (0, kh.useState)(null);
      (0, kh.useEffect)((() => {
        if (Bh) {
          const hh = (0, Yn.c)(Bh.name, Bh.amount);
          Wh({
            salvageable: !!hh,
            produces: hh
          })
        } else Wh(null)
      }), [Bh, null === Bh || void 0 === Bh ? void 0 : Bh.name, null === Bh || void 0 === Bh ? void 0 : Bh.amount]);
      const Th = !!Bh && !(null === nh || void 0 === nh || !nh.salvageable) && !(null !== (bh = nh.produces) && void 0 !== bh && bh.some((hh => {
        let {
          amt: bh
        } = hh;
        return bh < 1
      })));
      return (0, oh.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, oh.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Zh("item:salvagingTable")
        }), (0, oh.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, oh.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, oh.jsx)(hb, {
              idx: rh,
              setHovered: hh => {
                null === Vh || void 0 === Vh || Vh(rh)(hh)
              },
              pointerDown: Oh,
              pointerUp: vh,
              draggedInfo: null,
              specialItemInfo: Bh,
              variation: "Salvaging Table"
            })
          }), (0, oh.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, oh.jsx)(pV.c, {
              className: "SalvageButton",
              onClick: Th ? () => {
                const {
                  idx: hh,
                  name: bh,
                  amount: Vh
                } = Bh;
                Hh.gameBridge.send("salvageItem", {
                  slot: hh,
                  name: bh,
                  amount: Vh
                }) && (Wh(null), xh(null))
              } : void 0,
              disabled: !Th,
              children: nh ? nh.salvageable ? nh.produces.some((hh => {
                let {
                  amt: bh
                } = hh;
                return bh < 1
              })) ? (0, oh.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, oh.jsx)("div", {
                  className: "SalvageText Error",
                  children: Zh("salvagingTable:notEnoughResources")
                })
              }) : Rh < nh.produces.length ? (0, oh.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, oh.jsx)("div", {
                  className: "SalvageText Error",
                  children: Zh("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, oh.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, oh.jsx)("div", {
                  className: "SalvageText",
                  children: Zh("salvagingTable:salvage")
                }), (0, oh.jsx)("div", {
                  className: "SalvageIcons",
                  children: nh.produces.map(((hh, bh) => {
                    let {
                      item: Bh,
                      amt: xh
                    } = hh;
                    return (0, oh.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: Bh,
                        amount: Math.floor(xh)
                      })
                    }, bh)
                  }))
                })]
              }) : (0, oh.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, oh.jsx)("div", {
                  className: "SalvageText Error",
                  children: Zh("salvagingTable:unsalvageable")
                })
              }) : (0, oh.jsx)(oh.Fragment, {})
            })
          })]
        })]
      })
    }
    var Ln = Bh(119),
      pn = Bh(10287),
      dn = Bh(3853),
      In = Bh(2240),
      Jn = Bh(13426),
      Sn = Bh(2226);

    function an(hh, bh) {
      const Bh = hh.map((hh => {
          let {
            items: bh
          } = hh;
          return function(hh) {
            return JSON.stringify([...new Set(hh)].sort())
          }(bh)
        })),
        xh = new Map;
      for (const Oh of Bh) {
        var Vh;
        xh.set(Oh, (null !== (Vh = xh.get(Oh)) && void 0 !== Vh ? Vh : 0) + 1)
      }
      const kh = new Map;
      return hh.map(((hh, Vh) => {
        let {
          items: Oh,
          amt: vh
        } = hh, Zh = 0;
        const Rh = [];
        for (const Bh of new Set(Oh)) {
          const hh = bh(Bh);
          Zh += hh, hh > 0 && Rh.push(Bh)
        }
        0 === Rh.length && Rh.push(Oh[0]);
        const nh = Bh[Vh];
        let oh = Zh;
        if (xh.get(nh) > 1) {
          var Wh;
          const hh = null !== (Wh = kh.get(nh)) && void 0 !== Wh ? Wh : Zh;
          oh = Math.max(Math.min(vh, hh), 0), kh.set(nh, hh - oh)
        }
        return {
          shownItems: Rh,
          need: vh,
          have: oh,
          missing: Math.max(vh - oh, 0)
        }
      }))
    }

    function Nn(hh, bh, Bh) {
      const xh = hh.trim().toLowerCase();
      if ("" === xh) return 0;
      let Vh = null;
      for (const kh of bh) {
        const hh = kh.toLowerCase().indexOf(xh);
        if (0 === hh) return 0;
        hh > 0 && (Vh = 1)
      }
      if (null !== Vh) return Vh;
      for (const kh of Bh)
        if (kh.toLowerCase().includes(xh)) return 2;
      return null
    }

    function gn(hh) {
      return hh.map((hh => {
        var bh;
        return hh ? {
          name: hh.name,
          amount: null !== (bh = hh.amount) && void 0 !== bh ? bh : 1
        } : null
      }))
    }

    function Fn(hh) {
      return hh < 1e3 ? `${hh}` : hh < 1e4 ? Math.floor(hh / 100) / 10 + "k" : `${Math.floor(hh/1e3)}k`
    }
    var sn = Bh(42930),
      qn = Bh(3689);
    const zn = pV.c,
      cn = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Dn = () => {
        const hh = (0, Pb.g)();
        return hh ? hh.getPadRepeatTiming(cn) : cn
      };

    function jn(hh, bh, Bh) {
      var xh, Vh;
      const kh = (0, Uh.s)(bh, hh);
      let Oh = null === (xh = bh[hh]) || void 0 === xh ? void 0 : xh.description;
      if (Bh && (null === (Vh = (0, sn.f)().get(hh)) || void 0 === Vh || !Vh.hideIngredients)) {
        Oh ? (Oh = (0, eh.gb)(Oh), Oh.push({
          str: "\n"
        })) : Oh = [], Oh.push({
          str: "\n"
        }), Oh.push({
          str: "Can be crafted from:\n"
        });
        for (const hh of Bh) "string" === typeof hh && (Oh.push({
          icon: hh,
          style: {
            fontSize: "1.5em"
          }
        }), Oh.push({
          str: " "
        }), Oh.push(...(0, eh.gb)((0, Uh.s)(bh, hh))), Oh.push({
          str: "\n"
        }))
      }
      return {
        name: kh,
        desc: Oh
      }
    }

    function en(hh) {
      let {
        name: bh,
        sZ: Bh
      } = hh;
      return `${bh}_${Bh}`
    }

    function Gn(hh) {
      var bh;
      let {
        onClick: Bh,
        itemName: xh,
        recipeId: Vh,
        isSelected: Oh,
        haveIngredients: Zh,
        craftable: Rh,
        setHovered: Wh,
        padActions: Th,
        marked: Hh,
        lock: th,
        itemInfo: fh
      } = hh;
      const Xh = (0, kh.useRef)(null);
      return (0, Jn.h)(Xh, {
        press: hh => !Zh || "secondary" === hh && !Rh ? (Th.refuse(), !1) : "primary" === hh ? (Th.choose(), !0) : Th.craft(),
        release: Th.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, oh.jsxs)("div", {
        ref: Xh,
        className: vh()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Zh && !th,
          CraftableItemMarked: Hh,
          CraftableItemLocked: void 0 !== th,
          CraftableItemLockedFar: (null !== (bh = null === th || void 0 === th ? void 0 : th.stepsAway) && void 0 !== bh ? bh : 1) > 1
        }),
        "data-recipe-key": Vh,
        "data-click-sound": "on",
        "data-pad-inventory-default": Oh ? "" : void 0,
        onClick: Bh,
        style: {
          cursor: Oh ? null : "pointer"
        },
        onPointerEnter: hh => {
          null === Wh || void 0 === Wh || Wh(!0, jn(xh, fh)), !Oh && (0, Sn.o)(hh.nativeEvent) && (0, Bb.k)() && Bh()
        },
        onPointerLeave: () => {
          null === Wh || void 0 === Wh || Wh(!1)
        },
        children: [(0, oh.jsx)(ah.e, {
          itemName: xh,
          amount: 1
        }), Hh && (0, oh.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), th && (0, oh.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, oh.jsx)(gh.b, {
            name: "lock"
          }), (0, oh.jsx)(nh.c, {
            text: th.tag
          })]
        })]
      })
    }

    function yn(hh) {
      let {
        idx: bh,
        status: Bh,
        shownItem: xh,
        dim: Vh,
        onHoverStart: Oh,
        onHoverEnd: Zh,
        onPadBack: Rh
      } = hh;
      const nh = (0, kh.useRef)(null);
      (0, Jn.h)(nh, {
        press: () => !1,
        back: Rh,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const Wh = Bh.need > 0 ? Math.min(Bh.have / Bh.need, 1) : 1;
      return (0, oh.jsxs)("div", {
        ref: nh,
        className: vh()("CupTile", {
          Short: Bh.missing > 0
        }),
        style: {
          width: Vh,
          height: Vh
        },
        "data-craft-ingredient": bh,
        onPointerEnter: Oh,
        onPointerLeave: Zh,
        children: [(0, oh.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${Wh})`
          }
        }), (0, oh.jsx)(ah.e, {
          itemName: xh,
          amount: 0
        }), (0, oh.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [Fn(Bh.have), "/", Fn(Bh.need)]
        })]
      })
    }

    function Pn(hh) {
      var bh, Bh, xh, Vh, Oh;
      let {
        show: Zh,
        recipeItem: {
          name: Rh,
          sZ: Wh,
          requires: Th,
          produces: th,
          haveIngredients: fh
        },
        detail: Xh,
        onCraft: Kh,
        setHovered: mh,
        craftButtonRef: wh,
        onPadBack: lh,
        showPadShortcut: ih,
        refusedCount: Yh,
        lock: Qh,
        itemInfo: Lh
      } = hh;
      const {
        t: ph
      } = (0, Ch.D)(), dh = null !== Xh && !Xh.roomForOne, Ih = null !== (bh = null === Xh || void 0 === Xh ? void 0 : Xh.craftAllTimes) && void 0 !== bh ? bh : 0, Jh = an(Th, (hh => {
        var bh;
        return null !== (bh = null === Xh || void 0 === Xh ? void 0 : Xh.amounts[hh]) && void 0 !== bh ? bh : 0
      }));
      let Sh = "4rem",
        Nh = 4;
      3 === Th.length || 4 === Th.length ? Sh = "3.75rem" : Th.length >= 5 && (Sh = "3rem"), 4 === Th.length ? Nh = 2 : Th.length <= 6 && (Nh = 3);
      const gh = `calc(${Nh} * ${Sh} + ${Nh-1} * 0.4rem + 1px)`,
        Fh = (0, kh.useRef)(null),
        sh = (0, kh.useRef)(null);
      (0, kh.useLayoutEffect)((() => {
        Fh.current.scrollTop = 0
      }), [Rh, Wh]);
      const qh = (0, kh.useRef)(Yh);
      (0, kh.useEffect)((() => {
        if (Yh === qh.current) return;
        qh.current = Yh;
        const hh = (0, qn.d)() ? [{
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
        for (const xh of null !== (bh = null === (Bh = Fh.current) || void 0 === Bh ? void 0 : Bh.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== bh ? bh : []) {
          var bh, Bh;
          xh.animate(hh, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [Yh]);
      const zh = (hh, bh, Bh) => {
          var xh;
          if ((0, sn.f)().has(Rh)) return void(Bh && clearInterval(ch.current));
          const Vh = null !== (xh = null === Xh || void 0 === Xh ? void 0 : Xh.resultStackable) && void 0 !== xh && xh,
            kh = gn(Hh.gameBridge.latest("inventory").player),
            {
              qZ: Oh,
              LZ: vh,
              amountAddedToSlot: Zh
            } = Hh.gameBridge.send("craftRecipe", {
              name: Rh,
              sZ: Wh,
              times: bh || hh && Vh ? null : 1
            });
          if (Oh > 0) {
            const bh = [],
              xh = new Set(Th.flatMap((hh => {
                let {
                  items: bh
                } = hh;
                return bh
              }))),
              Oh = function(hh, bh, Bh) {
                const xh = [];
                for (let Vh = 0; Vh < hh.length; Vh++) {
                  const kh = hh[Vh];
                  if (!kh || !Bh.has(kh.name)) continue;
                  const Oh = bh[Vh],
                    vh = (null === Oh || void 0 === Oh ? void 0 : Oh.name) === kh.name ? Oh.amount : 0;
                  vh < kh.amount && xh.push({
                    idx: Vh,
                    itemName: kh.name,
                    amount: kh.amount - vh
                  })
                }
                return xh
              }(kh, gn(Hh.gameBridge.latest("inventory").player), xh).slice(0, 12),
              oh = Bh ? 0 : Math.min(50, 400 / Oh.length),
              Wh = Bh ? 220 : 320;
            for (const hh of Oh) {
              var nh;
              const Bh = Th.findIndex((bh => {
                  let {
                    items: Bh
                  } = bh;
                  return Bh.includes(hh.itemName)
                })),
                xh = null === (nh = Fh.current) || void 0 === nh ? void 0 : nh.querySelector(`[data-craft-ingredient="${Bh}"]`),
                Vh = (0, Uh.d)(hh.idx);
              xh && Vh && bh.push({
                kind: "ingredient",
                itemName: hh.itemName,
                amount: hh.amount,
                LZ: hh.idx,
                from: Vh,
                to: (0, Uh.d)(xh),
                delayMs: Math.round(bh.length * oh),
                durationMs: Wh
              })
            }
            let th;
            if (null !== vh && Zh > 0 && sh.current) {
              const hh = bh.length > 0 ? bh[bh.length - 1].delayMs + .6 * Wh : 0;
              th = {
                itemName: Rh,
                amount: Zh,
                LZ: vh,
                from: (0, Uh.d)(sh.current),
                delayMs: Math.round(hh)
              }
            }
            Kh(th, hh && !Vh ? vh : null, bh), hn.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        ch = (0, kh.useRef)(null);
      (0, kh.useEffect)((() => () => {
        clearInterval(ch.current)
      }), []);
      const Dh = (hh, bh) => {
          zh(hh, !1, !1), clearInterval(ch.current), bh && (ch.current = setTimeout((() => {
            ch.current = setInterval((() => {
              zh(hh, !1, !0)
            }), bh.intervalMs)
          }), bh.initialDelayMs))
        },
        jh = () => {
          clearInterval(ch.current)
        },
        eh = !fh || dh || Boolean(Qh),
        Gh = (0, kh.useRef)(null),
        yh = null !== (Bh = null === (xh = (0, nB.e)()) || void 0 === xh ? void 0 : xh.hideButtonHints) && void 0 !== Bh && Bh,
        Ph = null !== (Vh = null === (Oh = (0, Pb.g)()) || void 0 === Oh ? void 0 : Oh.getBoundButton("inventorySecondary")) && void 0 !== Vh ? Vh : null,
        rh = () => !eh && (zh(!1, !0, !1), !0);
      (0, Jn.h)(wh, {
        press: hh => "secondary" === hh ? rh() : !eh && (Dh(!1, Dn()), !0),
        release: jh,
        back: lh,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Jn.h)(Gh, {
        press: rh,
        back: lh,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Ah, Mh] = (0, kh.useState)(0), [Eh, uh] = (0, kh.useState)(null);
      (0, kh.useEffect)((() => {
        if (!0 === Zh) {
          Mh(0);
          const hh = setInterval((() => {
            Mh((hh => hh + 1))
          }), 1e3);
          return () => {
            clearInterval(hh)
          }
        }
        return () => {}
      }), [Zh]);
      const hb = null === Xh || void 0 === Xh ? void 0 : Xh.ingredientsCraftedFrom,
        bb = (0, kh.useRef)(mh);
      (0, kh.useEffect)((() => {
        bb.current = mh
      }), [mh]);
      const Bb = !(null === Qh || void 0 === Qh || !Qh.hideIngredients);
      (0, kh.useEffect)((() => {
        var hh, bh;
        if (!Eh) return;
        if (Bb) return uh(null), void(null === (bh = bb.current) || void 0 === bh || bh.call(bb, !1));
        const Bh = Eh[Ah % Eh.length];
        null === (hh = bb.current) || void 0 === hh || hh.call(bb, !0, jn(Bh, Lh, null === hb || void 0 === hb ? void 0 : hb[Bh]))
      }), [Eh, Ah, Lh, hb, Bb]);
      const xb = !!Qh,
        Vb = (0, kh.useRef)(!1);
      (0, kh.useEffect)((() => {
        var hh;
        xb && (clearInterval(ch.current), Bb && Vb.current && (Vb.current = !1, null === (hh = bb.current) || void 0 === hh || hh.call(bb, !1)))
      }), [xb, Bb]);
      const kb = (0, Uh.s)(Lh, Rh);
      return (0, oh.jsxs)("div", {
        ref: Fh,
        className: "CraftableInfo SmallTextBold",
        children: [(0, oh.jsx)("div", {
          className: "CraftableHeader",
          children: (0, oh.jsx)(nh.c, {
            text: kb
          })
        }), !Bb && (0, oh.jsx)("div", {
          className: vh()("CraftableIngredients", {
            Compact: Th.length >= 5
          }),
          style: {
            maxWidth: gh
          },
          children: Jh.map(((hh, bh) => {
            const Bh = hh.shownItems[Ah % hh.shownItems.length];
            return (0, oh.jsx)(yn, {
              idx: bh,
              status: hh,
              shownItem: Bh,
              dim: Sh,
              onHoverStart: () => {
                uh(hh.shownItems)
              },
              onHoverEnd: () => {
                uh(null), null === mh || void 0 === mh || mh(!1)
              },
              onPadBack: lh
            }, bh)
          }))
        }), Qh && (0, oh.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, oh.jsx)(nh.c, {
            text: Qh.reason
          })
        }), !Qh && (!fh || dh) && (0, oh.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!fh && "Missing ingredients", (0, oh.jsx)("br", {}), dh && "Inventory is full"]
        }), !Bb && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsxs)(zn, {
            ref: wh,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: hh => {
              Dh((0, Uh.u)(hh), (0, Sn.o)(hh.nativeEvent) ? Dn() : cn)
            },
            onPointerUp: jh,
            onPointerLeave: jh,
            disabled: eh,
            children: [ih && Ph && !eh && !yh && (0, oh.jsx)(RB.b, {
              className: "CraftShortcutGlyph",
              glyph: Ph
            }), (0, oh.jsx)("div", {
              ref: sh,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Vb.current = !0, null === mh || void 0 === mh || mh(!0, jn(Rh, Lh))
              },
              onPointerLeave: () => {
                Vb.current = !1, null === mh || void 0 === mh || mh(!1)
              },
              children: (0, oh.jsx)(ah.e, {
                itemName: Rh,
                amount: th
              })
            })]
          }), (0, oh.jsxs)(zn, {
            ref: Gh,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: hh => {
              zh((0, Uh.u)(hh), !0, !1)
            },
            disabled: eh,
            children: [(0, oh.jsx)("span", {
              className: "CraftAllLabel",
              children: ph("general:craftAll")
            }), Ih > 0 && (0, oh.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", Fn(Ih)]
            })]
          })]
        })]
      })
    }

    function rn(hh) {
      let {
        selectedIdx: bh,
        hidden: Bh
      } = hh;
      const xh = (0, Ah.w)(),
        Vh = (0, kh.useRef)(null);
      return (0, kh.useLayoutEffect)((() => {
        const hh = Vh.current,
          xh = null === hh || void 0 === hh ? void 0 : hh.parentElement;
        if (!xh || !hh) return;
        const kh = xh.querySelector(".CraftableItems");
        Bh && (hh.style.opacity = "0");
        const Oh = new ResizeObserver((() => {
            var Vh, Oh;
            if (Bh) return void(hh.style.opacity = "0");
            const vh = null === kh || void 0 === kh ? void 0 : kh.children[bh],
              Zh = null === (Vh = null !== (Oh = null === vh || void 0 === vh ? void 0 : vh.querySelector(".InvenItem")) && void 0 !== Oh ? Oh : vh) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect();
            if (!Zh || 0 === Zh.width) return void(hh.style.opacity = "0");
            const Rh = xh.getBoundingClientRect();
            hh.style.opacity = "1", hh.style.width = `${Zh.width}px`, hh.style.height = `${Zh.height}px`, hh.style.transform = `translate(${Zh.left-Rh.left+xh.scrollLeft}px, ${Zh.top-Rh.top+xh.scrollTop}px)`
          })),
          vh = new MutationObserver((() => {
            Oh.unobserve(xh), Oh.observe(xh)
          }));
        return Oh.observe(xh), kh && (vh.observe(kh, {
          childList: !0,
          subtree: !0
        }), Oh.observe(kh)), () => {
          vh.disconnect(), Oh.disconnect()
        }
      }), [bh, Bh]), (0, oh.jsx)("div", {
        ref: Vh,
        className: vh()("SelectionReticle", {
          Secondary: xh
        })
      })
    }

    function Un(hh, bh, Bh) {
      return hh ? (0, Ln.c)(pn.l, hh) ? An(hh, bh, Bh) : hh : Bh("classicGame:handCrafting")
    }

    function An(hh, bh, Bh) {
      var xh;
      const Vh = null === (xh = bh[hh]) || void 0 === xh ? void 0 : xh.displayName;
      if ("string" === typeof Vh) return Bh(Vh);
      const kh = Hh.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Vh) ? Vh.map((hh => {
        if ("string" === typeof hh) return hh;
        if ("translationKey" in hh) return Bh(hh.translationKey, (0, Ch.t)(hh.params, kh));
        if ("str" in hh) {
          if ("string" === typeof hh.str) return hh.str;
          if ("translationKey" in hh.str) return Bh(hh.str.translationKey, (0, Ch.t)(hh.str.params, kh))
        }
        return ""
      })).join("") : Vh && "translationKey" in Vh ? Bh(Vh.translationKey, (0, Ch.t)(Vh.params, kh)) : hh
    }

    function Mn(hh, bh) {
      return hh === bh || null !== hh && null !== bh && hh.name === bh.name && hh.sZ === bh.sZ
    }

    function En(hh) {
      var bh, Bh, xh;
      let {
        show: Vh,
        onCraft: Oh,
        dispatchSelectedCraftable: vh,
        selectedCraftable: Zh,
        craftingStation: Rh,
        setHovered: nh
      } = hh;
      const {
        t: Wh
      } = (0, Ch.D)(), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(0);
      (0, kh.useEffect)((() => {
        Vh || (th(""), Xh((hh => hh + 1)))
      }), [Vh]);
      const [Kh, mh] = (0, kh.useState)(Rh);
      Kh !== Rh && (mh(Rh), "" !== Th && (th(""), Xh((hh => hh + 1))));
      const wh = (0, kh.useRef)(null),
        lh = (0, kh.useRef)(null),
        ih = (0, Bb.l)(),
        Yh = ih.showing && "recipe" === ih.kind,
        [Qh, Lh] = (0, kh.useState)(0),
        ph = null !== Rh && void 0 !== Rh ? Rh : null,
        dh = (0, kh.useRef)(null),
        Ih = hh => {
          return !((bh = dh.current) === (Bh = hh) || null !== bh && null !== Bh && bh.station === Bh.station && Mn(bh.recipe, Bh.recipe)) && (dh.current = hh, Hh.gameBridge.send("focusCrafting", hh), !0);
          var bh, Bh
        };
      Ih(Vh ? {
        station: ph,
        recipe: (null === (bh = dh.current) || void 0 === bh ? void 0 : bh.station) === ph ? dh.current.recipe : null
      } : null);
      let Jh = Hh.gameBridge.latest("crafting");
      const Sh = (0, Ph.m)("itemInfo"),
        ah = "" !== Th.trim(),
        Nh = (0, sn.v)(),
        gh = (0, sn.u)(),
        Fh = (0, sn.w)(),
        sh = function(hh, bh) {
          const [Bh, xh] = (0, kh.useState)(!1);
          (0, kh.useEffect)((() => {
            if (!hh) return void xh(!1);
            const bh = setTimeout((() => {
              xh(!0)
            }), 0);
            return () => {
              clearTimeout(bh)
            }
          }), [hh]);
          const Vh = hh && Bh,
            Oh = (0, kh.useRef)({
              station: bh,
              at: new Map
            });
          return (Oh.current.station !== bh || !Vh && Oh.current.at.size > 0) && (Oh.current = {
            station: bh,
            at: new Map
          }), Vh ? Oh.current.at : null
        }(Vh, Rh);
      let qh = Jh.recipes.filter((hh => {
        let {
          listed: bh
        } = hh;
        return bh
      }));
      if (ah) {
        const hh = [];
        for (const bh of Jh.recipes) {
          var zh;
          const Bh = null !== (zh = gh.get(bh.name)) && void 0 !== zh && zh.hideIngredients ? [] : bh.requires.flatMap((hh => {
              let {
                items: bh
              } = hh;
              return bh.flatMap((hh => [hh, An(hh, Sh, Wh)]))
            })),
            xh = Nn(Th, [bh.name, An(bh.name, Sh, Wh)], Bh);
          null !== xh && hh.push({
            item: bh,
            rank: xh
          })
        }
        hh.sort(((hh, bh) => hh.rank - bh.rank)), qh = hh.map((hh => {
          let {
            item: bh
          } = hh;
          return bh
        }))
      } else {
        if (sh && sh.size > 0) {
          const hh = Jh.recipes.filter((hh => !hh.listed && sh.has(en(hh))));
          qh = qh.concat(hh)
        }
        qh = (0, sn.h)(qh, Nh, gh, Fh), sh && (qh = (0, sn.g)(qh, sh, en))
      }
      const ch = hh => qh.find((bh => en(bh) === hh)),
        Dh = `${Rh}|${Th}`,
        [jh, eh] = (0, kh.useState)(null),
        Gh = (null === jh || void 0 === jh ? void 0 : jh.context) === Dh ? jh.key : null,
        yh = Zh ? en(Zh) : null,
        rh = null !== (Bh = null !== (xh = ch(yh)) && void 0 !== xh ? xh : ch(Gh)) && void 0 !== Bh ? Bh : qh[0],
        Uh = rh ? en(rh) : null,
        Ah = rh ? {
          name: rh.name,
          sZ: rh.sZ
        } : null;
      Vh && Ih({
        station: ph,
        recipe: Ah
      }) && (Jh = Hh.gameBridge.latest("crafting")), Uh !== yh && Uh !== Gh && eh(Uh ? {
        context: Dh,
        key: Uh
      } : null), (0, kh.useEffect)((() => () => {
        dh.current = null, Hh.gameBridge.send("focusCrafting", null)
      }), []);
      const Mh = Mn(Jh.detail, Ah) ? Jh.detail : null,
        Eh = null !== Mh && !Mh.roomForOne,
        uh = qh.findIndex((hh => en(hh) === en(rh))),
        hb = () => lh.current ? (0, Jn.d)(lh.current) : null,
        bb = (0, kh.useRef)(null),
        xb = (0, kh.useRef)(0);
      xb.current++;
      const Vb = xb.current;
      (0, kh.useEffect)((() => {
        const hh = bb.current;
        if (!hh || Vb <= hh.afterRender) return;
        if (bb.current = null, hh.key !== Uh) return;
        const bh = hb();
        var Bh;
        null !== bh && void 0 !== bh && bh.press("primary") && !hh.held && (null === (Bh = bh.release) || void 0 === Bh || Bh.call(bh))
      }));
      const kb = hh => {
          const bh = {
            name: hh.name,
            sZ: hh.sZ
          };
          return {
            choose: () => {
              (0, Yb.i)(), vh(bh), (0, MR.o)(lh.current)
            },
            craft: () => {
              var hh, Bh;
              return vh(bh), en(bh) !== en(rh) ? (bb.current = {
                key: en(bh),
                held: !0,
                afterRender: xb.current
              }, !0) : null !== (hh = null === (Bh = hb()) || void 0 === Bh ? void 0 : Bh.press("primary")) && void 0 !== hh && hh
            },
            stopCraft: () => {
              var hh, bh;
              bb.current ? bb.current.held = !1 : null === (hh = hb()) || void 0 === hh || null === (bh = hh.release) || void 0 === bh || bh.call(hh)
            },
            refuse: () => {
              en(bh) !== en(rh) && vh(bh), Lh((hh => hh + 1))
            }
          }
        },
        Ob = () => {
          var hh, bh, Bh;
          (0, MR.o)(null !== (hh = null === (bh = wh.current) || void 0 === bh || null === (Bh = bh.querySelector(".CraftableItems")) || void 0 === Bh ? void 0 : Bh.children[uh]) && void 0 !== hh ? hh : null)
        },
        vb = qh.map(en).join("|"),
        Zb = (0, kh.useRef)(vb);
      return (0, kh.useEffect)((() => {
        Zb.current !== vb && (Zb.current = vb, Yh && uh >= 0 && (0, Bb.k)() && Ob())
      })), (0, oh.jsxs)("div", {
        className: "Craftables",
        children: [(0, oh.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Un(Rh, Sh, Wh)
        }), (0, oh.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, oh.jsx)(In.b, {
            className: "CraftingSearch",
            placeholderText: Wh("general:searchRecipes"),
            defaultValue: Th,
            maxLength: 100,
            onValueChange: hh => {
              th(hh)
            },
            blurOnEnter: !0
          }, fh), 0 === qh.length && ah && (0, oh.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: Wh("general:noRecipesMatchSearch")
          }), qh.length > 0 && (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsxs)("div", {
              ref: wh,
              className: "CraftablesLeftSide",
              children: [(0, oh.jsx)(dn.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(qh.map((hh => {
                  let {
                    name: bh,
                    sZ: Bh,
                    haveIngredients: xh
                  } = hh;
                  return {
                    name: bh,
                    sZ: Bh,
                    haveIngredients: xh
                  }
                })))],
                observing: Vh,
                children: qh.map((hh => {
                  const {
                    name: bh,
                    sZ: Bh,
                    haveIngredients: xh
                  } = hh, Vh = en(hh);
                  return (0, oh.jsx)(Gn, {
                    recipeId: Vh,
                    itemName: bh,
                    onClick: () => {
                      vh({
                        name: bh,
                        sZ: Bh
                      })
                    },
                    isSelected: en(rh) === Vh,
                    haveIngredients: xh,
                    craftable: xh && !gh.has(bh) && !(en(rh) === Vh && Eh),
                    setHovered: nh,
                    padActions: kb(hh),
                    marked: Nh.has(bh),
                    lock: gh.get(bh),
                    itemInfo: Sh
                  }, Vh)
                }))
              }), (0, oh.jsx)(rn, {
                selectedIdx: uh,
                hidden: Yh && ih.steppingSlots
              })]
            }), (0, oh.jsx)(Pn, {
              show: Vh,
              recipeItem: rh,
              detail: Mh,
              onCraft: Oh,
              setHovered: nh,
              craftButtonRef: lh,
              onPadBack: Ob,
              showPadShortcut: Yh,
              refusedCount: Qh,
              lock: gh.get(rh.name),
              itemInfo: Sh
            })]
          })]
        })]
      })
    }
    const un = "ScrollbarTouchStrip";

    function ho(hh) {
      let {
        scrollerRef: bh,
        panel: Bh,
        stopAt: xh
      } = hh;
      const Vh = (0, kh.useRef)(null);
      (0, kh.useEffect)((() => {
        const hh = bh.current,
          kh = Vh.current;
        if (!hh || !kh) return;
        const Oh = () => {
          var bh, Vh;
          const Oh = hh.scrollHeight - hh.clientHeight > 1;
          kh.style.display = Oh ? "" : "none";
          const vh = Oh && kh.offsetParent ? function(hh, bh) {
            let Bh = 0,
              xh = 0,
              Vh = hh;
            for (; Vh !== bh;) {
              Bh += Vh.offsetLeft, xh += Vh.offsetTop;
              const hh = Vh.offsetParent;
              if (!hh) return null;
              hh !== bh && (Bh += hh.clientLeft, xh += hh.clientTop), Vh = hh
            }
            return {
              x: Bh,
              y: xh
            }
          }(hh, kh.offsetParent) : null;
          if (!vh) return void(kh.style.display = "none");
          const Zh = vh.x + hh.clientLeft + hh.clientWidth,
            Rh = vh.y + hh.clientTop;
          let nh = 44;
          const oh = hh.getBoundingClientRect(),
            Wh = hh.offsetWidth / Math.max(1, oh.width),
            Th = oh.left + (hh.clientLeft + hh.clientWidth) / Wh,
            Hh = null === xh || void 0 === xh || null === (bh = xh()) || void 0 === bh ? void 0 : bh.getBoundingClientRect(),
            th = !!Hh && Hh.top < oh.bottom && Hh.bottom > oh.top && Hh.left >= Th && Hh ? Hh.left : null === Bh || void 0 === Bh || null === (Vh = Bh()) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().right;
          void 0 !== th && (nh = Math.max(0, Math.min(nh, (th - Th) * Wh))), kh.style.left = `${Zh}px`, kh.style.top = `${Rh}px`, kh.style.width = `${nh}px`, kh.style.height = `${hh.clientHeight}px`
        };
        Oh(), window.addEventListener("resize", Oh);
        const vh = new ResizeObserver(Oh);
        vh.observe(hh);
        const Zh = () => {
          for (const bh of hh.children) vh.observe(bh)
        };
        Zh();
        const Rh = new MutationObserver((() => {
          Zh(), Oh()
        }));
        Rh.observe(hh, {
          childList: !0
        });
        for (const bh of [kh.parentElement, kh.offsetParent, null === Bh || void 0 === Bh ? void 0 : Bh(), null === xh || void 0 === xh ? void 0 : xh()]) bh && vh.observe(bh);
        return () => {
          window.removeEventListener("resize", Oh), vh.disconnect(), Rh.disconnect()
        }
      }), [bh, Bh, xh]);
      return (0, oh.jsx)("div", {
        ref: Vh,
        className: un,
        onPointerDown: hh => {
          const Bh = bh.current,
            xh = Vh.current;
          if (!Bh || !xh) return;
          hh.preventDefault(), hh.stopPropagation();
          const kh = xh.getBoundingClientRect(),
            Oh = xh.offsetHeight / Math.max(1, kh.height),
            vh = function(hh) {
              let {
                y: bh,
                clientHeight: Bh,
                scrollHeight: xh,
                scrollTop: Vh
              } = hh;
              const kh = Bh,
                Oh = Math.max(1, xh - Bh),
                vh = Math.min(kh, kh * Bh / Math.max(1, xh)),
                Zh = (kh - vh) * Math.min(Oh, Math.max(0, Vh)) / Oh,
                Rh = Math.max(0, (44 - vh) / 2);
              return bh >= Zh - Rh && bh <= Zh + vh + Rh ? {
                kind: "drag",
                scrollPerPixel: Oh / Math.max(1, kh - vh)
              } : {
                kind: "page",
                by: (bh < Zh ? -1 : 1) * Bh * .875
              }
            }({
              y: (hh.clientY - kh.top) * Oh,
              clientHeight: Bh.clientHeight,
              scrollHeight: Bh.scrollHeight,
              scrollTop: Bh.scrollTop
            });
          if ("page" === vh.kind) return void Bh.scrollBy({
            top: vh.by,
            behavior: "smooth"
          });
          xh.setPointerCapture(hh.pointerId);
          const Zh = hh.pointerId,
            Rh = hh.clientY,
            nh = Bh.scrollTop,
            oh = hh => {
              hh.pointerId === Zh && (Bh.scrollTop = nh + (hh.clientY - Rh) * Oh * vh.scrollPerPixel)
            },
            Wh = hh => {
              hh.pointerId === Zh && (xh.removeEventListener("pointermove", oh), xh.removeEventListener("pointerup", Wh), xh.removeEventListener("pointercancel", Wh))
            };
          xh.addEventListener("pointermove", oh), xh.addEventListener("pointerup", Wh), xh.addEventListener("pointercancel", Wh)
        },
        onWheel: hh => {
          const Bh = bh.current;
          if (Bh) {
            const bh = hh.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : hh.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Bh.clientHeight : 1;
            Bh.scrollTop += hh.deltaY * bh
          }
        },
        onPointerUp: hh => hh.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var bo = Bh(2941),
      Bo = Bh(13402);
    class xo {
      constructor(hh, bh, Bh) {
        this.commit = hh, this.delayMs = bh, this.defers = Bh, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const hh = this.pending;
          null !== hh && (this.pending = null, this.commit(hh))
        }
      }
      type(hh) {
        this.pending = hh, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(hh) {
        var bh;
        return null !== (bh = this.pending) && void 0 !== bh ? bh : hh
      }
      isHeld() {
        return this.held
      }
      setHeld(hh) {
        this.held = hh, hh || this.flush()
      }
    }

    function Vo(hh, bh) {
      for (let Bh = hh.indexOf(bh); - 1 !== Bh; Bh = hh.indexOf(bh, Bh + 1))
        if (0 === Bh || !/[\p{L}\p{N}]/u.test(hh[Bh - 1])) return !0;
      return !1
    }
    const ko = () => document.querySelector(".Inventory .InvenBodyRight"),
      Oo = () => document.querySelector(".Inventory .InvenLeftSide");

    function vo(hh) {
      return null === hh ? "creativeInventory:all" : `creativeInventory:${hh}`
    }

    function Zo(hh) {
      let {
        category: bh
      } = hh;
      return null === bh ? (0, oh.jsx)(gh.b, {
        name: "layer-group"
      }) : (0, oh.jsx)(ah.e, {
        itemName: tO.creativeItemCategoryIcons[bh],
        amount: 0
      })
    }

    function Ro(hh) {
      let {
        labelKey: bh,
        isSelected: Bh,
        onSelect: xh,
        setHovered: Vh,
        children: kh
      } = hh;
      return (0, oh.jsx)("div", {
        className: vh()("CreativeCategoryTab", {
          Selected: Bh
        }),
        "data-click-sound": "on",
        onClick: xh,
        onPointerEnter: hh => {
          (0, Uh.p)(hh) || Vh(!0, {
            name: {
              translationKey: bh
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Vh(!1)
        },
        children: kh
      })
    }

    function no(hh) {
      let {
        categories: bh,
        selectedCategory: Bh,
        onSelect: xh
      } = hh;
      const {
        t: Vh
      } = (0, Ch.D)(), [Oh, Zh] = (0, kh.useState)(!1), Rh = (0, kh.useRef)(null), nh = (0, kh.useCallback)((() => {
        Zh(!1)
      }), []);
      return (0, bo.c)(Rh, nh), (0, oh.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Rh,
        children: [(0, oh.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            Zh(!Oh)
          },
          children: [(0, oh.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, oh.jsx)(Zo, {
              category: Bh
            })
          }), (0, oh.jsx)("span", {
            children: Vh(vo(Bh))
          }), (0, oh.jsx)(gh.b, {
            name: Oh ? "caret-up" : "caret-down"
          })]
        }), Oh && (0, oh.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: bh.map((hh => (0, oh.jsxs)("div", {
            className: vh()("CreativeCategoryDropdownOption", {
              Selected: Bh === hh
            }),
            "data-click-sound": "on",
            onClick: () => {
              xh(hh), Zh(!1)
            },
            children: [(0, oh.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, oh.jsx)(Zo, {
                category: hh
              })
            }), (0, oh.jsx)("span", {
              children: Vh(vo(hh))
            })]
          }, null !== hh && void 0 !== hh ? hh : "all")))
        })]
      })
    }
    const oo = (0, kh.memo)((function(hh) {
      let {
        creativeScrollDiv: bh,
        playerInvenNumSlots: Bh,
        getSetHoveringForIdx: xh,
        getPointerDownForIdx: Vh,
        getPointerUpForIdx: Oh,
        creativeSearchVal: Zh,
        setCreativeSearchVal: nh,
        creativeCategory: Wh,
        setCreativeCategory: Th,
        show: th
      } = hh;
      const {
        t: fh
      } = (0, Ch.D)(), Xh = (0, Ph.m)("creativeVisibility"), {
        userContext: Kh
      } = (0, GV.e)(), lh = (0, wh.h)("canUseDevCreativeItems"), ih = Kh.playerHasRank("developer") || !!lh, Yh = (0, kh.useMemo)((() => To("", Xh, ih)), [Xh, ih]);
      (0, kh.useEffect)((() => {
        const hh = (0, tO.creativeItemIds)();
        Hh.gameBridge.send("prewarmCreativeIcons", Yh.filter((bh => !(0, tO.showOnlyInCreativeCategory)(hh[bh]))).slice(0, 63).map((bh => String(hh[bh]))))
      }), [Yh]);
      const Qh = (0, kh.useMemo)((() => {
          const hh = (0, tO.creativeItemIds)(),
            bh = new Set(Yh.map((bh => (0, tO.creativeCategoryOf)(hh[bh]))));
          return tO.creativeItemCategories.filter((hh => bh.has(hh)))
        }), [Yh]),
        Lh = null !== Wh && Qh.includes(Wh) ? Wh : null,
        ph = (0, kh.useMemo)((() => "" === Zh ? Yh : To(Zh, Xh, ih)), [Yh, Zh, Xh, ih]),
        dh = (0, kh.useMemo)((() => {
          const hh = (0, tO.creativeItemIds)();
          if (null !== Lh) {
            const bh = ph.filter((bh => (0, tO.creativeCategoryOf)(hh[bh]) === Lh));
            return "" !== Zh ? bh : (0, tO.orderCreativeTabIdxs)(bh)
          }
          return "" === Zh ? ph.filter((bh => !(0, tO.showOnlyInCreativeCategory)(hh[bh]))) : ph
        }), [ph, Lh, Zh]),
        Ih = xh();

      function Jh(hh) {
        Th(hh), bh.current.scrollTop = 0
      }
      const Sh = [null, ...Qh],
        {
          isTouchScreen: ah
        } = (0, mh.m)(["isTouchScreen"]),
        Nh = !ah,
        Fh = (0, kh.useRef)(null),
        [sh, qh] = (0, kh.useState)(0);
      (0, kh.useEffect)((() => {
        const hh = Fh.current;
        if (!hh) return;
        const bh = new ResizeObserver((hh => {
          qh(hh[0].contentRect.height)
        }));
        return bh.observe(hh), () => {
          bh.disconnect()
        }
      }), [Nh]);
      const zh = (0, kh.useRef)(null),
        ch = (0, kh.useCallback)((function hh() {
          "up" === zh.current ? bh.current.scrollTop -= 10 : "down" === zh.current && (bh.current.scrollTop += 10), zh.current && requestAnimationFrame(hh)
        }), [bh]),
        Dh = (0, kh.useCallback)((function(hh) {
          zh.current || (zh.current = hh, ch())
        }), [ch]);

      function jh() {
        zh.current = null
      }
      const eh = (0, kh.useRef)({
        creativeSearchVal: Zh,
        setCreativeSearchVal: nh
      });
      eh.current = {
        creativeSearchVal: Zh,
        setCreativeSearchVal: nh
      };
      const [Gh] = (0, kh.useState)((() => new xo((hh => {
        eh.current.setCreativeSearchVal(hh)
      }), 250, Ah.i))), yh = hh => {
        var Bh;
        null === (Bh = bh.current) || void 0 === Bh || Bh.classList.toggle("CreativeItemSlotsStale", hh)
      };
      (0, Rh.h)(Bo.b, (hh => {
        Gh.setHeld(hh), hh || yh(!1)
      })), (0, kh.useEffect)((() => Gh.flush), [Gh]);
      const rh = (0, oh.jsx)(In.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Zh,
          maxLength: 1e4,
          onValueChange: (hh, bh) => {
            "" === Gh.getTyped(eh.current.creativeSearchVal) && "" !== hh && Th(null), Gh.type(hh), yh(Gh.isHeld())
          },
          onEnter: Gh.flush,
          blurOnEnter: !0
        }),
        Uh = (0, oh.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [ah && (0, oh.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, oh.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, Yb.i)(), Dh("up")
              },
              onPointerLeave: jh,
              onPointerUp: jh,
              children: (0, oh.jsx)(gh.b, {
                name: "arrow-up"
              })
            }), (0, oh.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, Yb.i)(), Dh("down")
              },
              onPointerLeave: jh,
              onPointerUp: jh,
              children: (0, oh.jsx)(gh.b, {
                name: "arrow-up"
              })
            })]
          }), (0, oh.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: bh,
            children: [0 === dh.length && "" !== Zh && (0, oh.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: fh("general:noResults")
            }), (0, oh.jsx)(dn.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Zh, Lh],
              observerRoot: "CreativeItemSlots",
              observing: th,
              children: dh.map((hh => {
                const bh = Bh + hh;
                return (0, oh.jsx)(hb, {
                  idx: bh,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: xh(bh),
                  pointerDown: Vh(bh),
                  pointerUp: Oh(bh)
                }, bh)
              }))
            })]
          }), ah && (0, oh.jsx)(ho, {
            scrollerRef: bh,
            panel: Oo,
            stopAt: ko
          })]
        });
      return (0, oh.jsxs)("div", {
        className: vh()("CreativeItemSlotsWrapper", Nh ? "WithRail" : "WithDropdown"),
        children: [Nh && (0, oh.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Fh,
          style: {
            "--rail-height": sh > 0 ? `${sh}px` : void 0,
            "--tab-rows": Math.ceil(Sh.length / 2)
          },
          children: Sh.map((hh => (0, oh.jsx)(Ro, {
            labelKey: vo(hh),
            isSelected: Lh === hh,
            onSelect: () => {
              Jh(hh)
            },
            setHovered: Ih,
            children: (0, oh.jsx)(Zo, {
              category: hh
            })
          }, null !== hh && void 0 !== hh ? hh : "all")))
        }), (0, oh.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, oh.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [rh, !Nh && (0, oh.jsx)(no, {
              categories: Sh,
              selectedCategory: Lh,
              onSelect: Jh
            })]
          }), Uh]
        })]
      })
    }));

    function Wo(hh) {
      var bh;
      return null !== (bh = (0, HO.d)(hh)) && void 0 !== bh ? bh : ""
    }

    function To(hh, bh, Bh) {
      let {
        publicLobby: xh,
        shownInGame: Vh
      } = bh;
      const kh = hh.toLowerCase(),
        Oh = (0, tO.creativeItemIds)(),
        vh = hh => {
          var bh;
          const kh = Oh[hh];
          return !(0, tO.itemIsDisabled)(kh, xh, null === (bh = Vh[Wo(kh)]) || void 0 === bh || bh, Bh)
        };
      if ("" === kh) return Oh.map(((hh, bh) => bh)).filter((hh => !(0, tO.showOnlyInCreativeSearch)(Oh[hh]))).filter(vh);
      const Zh = function(hh, bh) {
        const Bh = [],
          xh = [],
          Vh = [];
        for (const [kh, Oh] of hh.entries()) Oh === bh ? Bh.push(kh) : Vo(Oh, bh) ? xh.push(kh) : Oh.includes(bh) && Vh.push(kh);
        return [...Bh, ...xh, ...Vh]
      }(Oh.map((hh => Wo(hh).toLowerCase())), kh);
      for (const [Rh, nh] of(0, tO.creativeAltNames)())
        for (const hh of nh)
          if (hh.toLowerCase().includes(kh)) {
            const hh = Oh.indexOf(Rh);
            Zh.includes(hh) || Zh.push(hh)
          } return Zh.filter(vh)
    }
    var Ho = Bh(39775);

    function to(hh) {
      return hh > ob.m
    }

    function fo(hh) {
      const bh = hh / 2,
        Bh = [];
      for (let xh = 0; xh < bh / 6; xh++)
        for (let hh = 0; hh < 12; hh++) {
          const Vh = hh < 6 ? 0 : bh;
          Bh.push(Vh + 6 * xh + hh % 6)
        }
      return Bh
    }

    function Xo(hh) {
      let {
        numSlots: bh,
        renderSlot: Bh
      } = hh;
      const {
        t: xh
      } = (0, Ch.D)(), Vh = (0, kh.useRef)(null);
      var Oh;
      return Oh = Vh, (0, kh.useLayoutEffect)((() => {
        var hh;
        const bh = null === (hh = Oh.current) || void 0 === hh ? void 0 : hh.closest(".InvenBody");
        if (!bh) return;
        const Bh = () => {
          bh.style.zoom = "";
          const hh = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Bh = window.innerWidth - 2 * hh,
            xh = bh.getBoundingClientRect().width;
          xh > Bh && (bh.style.zoom = "" + Bh / xh)
        };
        return Bh(), window.addEventListener("resize", Bh), () => {
          window.removeEventListener("resize", Bh), bh.style.zoom = ""
        }
      }), [Oh]), (0, oh.jsxs)("div", {
        ref: Vh,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, oh.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: xh("doubleChest:title")
        }), (0, oh.jsx)("div", {
          className: "GridItemSlots",
          children: fo(bh).map((hh => Bh(hh)))
        })]
      })
    }

    function Ko(hh) {
      let {
        yk: bh,
        initialPasskey: Bh
      } = hh;
      const {
        t: xh
      } = (0, Ch.D)(), [Vh, Oh] = (0, kh.useState)(Bh), [vh, Zh] = (0, kh.useState)(Bh);
      (0, kh.useEffect)((() => {
        Oh(Bh), Zh(Bh)
      }), [...bh]);
      return (0, oh.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, oh.jsx)("div", {
          className: "SmallTextBold",
          children: xh("ironChest:currentPasskey", {
            currentPasskey: Vh.join("")
          })
        }), (0, oh.jsx)(tn, {
          className: "IronChestPasskeyEditor",
          fZ: vh,
          onPasskeyUpdated: Zh,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Hh.gameBridge.send("changeIronChestPasskey", {
              pos: [...bh],
              fZ: [...vh]
            }), Oh([...vh])
          }
        })]
      })
    }

    function mo(hh, bh) {
      return "Iron" === hh.type && hh.ironChest.ownerDbId === bh
    }

    function wo(hh) {
      let {
        variation: bh,
        canCraft: Bh,
        show: xh,
        creativeMounted: Vh,
        specialItemRef: kh,
        draggedInfo: Oh,
        getSetHovering: Zh,
        getPointerDownForIdx: Rh,
        getPointerUpForIdx: nh,
        enchantingTablePosition: Wh,
        enchantingTableBlockName: Th,
        selectedCraftable: Hh,
        dispatchSelectedCraftable: th,
        creativeScrollDiv: fh,
        creativeSearchVal: Xh,
        setCreativeSearchVal: Kh,
        creativeCategory: mh,
        setCreativeCategory: wh,
        onCraft: lh
      } = hh;
      const {
        userContext: ih
      } = (0, GV.e)(), {
        t: Yh
      } = (0, Ch.D)(), Qh = (0, Ph.j)("inventory", (hh => hh.chest)), Lh = (0, Ph.j)("inventory", (hh => hh.player.length)), ph = (0, Ph.j)("inventory", (hh => hh.creative));
      if (0 === Lh) return null;
      let dh, Ih;
      const Jh = hh => {
          const bh = Lh + hh;
          return (0, oh.jsx)(hb, {
            idx: bh,
            draggedInfo: Oh,
            specialItemInfo: kh.current,
            setHovered: Zh(bh),
            pointerDown: Rh(bh),
            pointerUp: nh(bh)
          }, bh)
        },
        Sh = Qh ? (0, Ho.b)(Qh.type) : null;
      if (Sh) dh = vh()("InvenLeftSideChestCustom", Sh.className), Ih = (0, oh.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: Sh.render({
          yk: Qh.pos,
          renderSlot: Jh
        })
      });
      else if (Qh) {
        const hh = Qh.pos,
          bh = "Iron" === Qh.type || "Moonstone" === Qh.type ? Qh.type : "Standard";
        dh = `InvenLeftSideChest${bh}`;
        const Bh = to(Qh.numSlots);
        Ih = (0, oh.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [mo(Qh, ih.whamm) && (0, oh.jsx)(Ko, {
            yk: hh,
            initialPasskey: Qh.ironChest.fZ
          }), Bh && (0, oh.jsx)(Xo, {
            numSlots: Qh.numSlots,
            renderSlot: Jh
          }), !Bh && (0, oh.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, oh.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Yh("Moonstone" === bh ? "item:moonstoneChest" : "Iron" === bh ? "item:ironChest" : "item:chest")
            }), (0, oh.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(Qh.numSlots).fill(0).map(((hh, bh) => Jh(bh)))
            })]
          })]
        })
      } else if (!ph || bh && Bh)
        if (Bh && "Enchanting Table" === bh) dh = `InvenLeftSide${(null!==Th&&void 0!==Th?Th:"").replace(/ /gi,"")}`, Ih = (0, oh.jsx)(Cn, {
          specialItemInfo: kh.current,
          setHovered: Zh,
          pointerDown: Rh(rh),
          pointerUp: nh(rh),
          enchantingTablePosition: Wh,
          enchantingTableBlockName: Th
        });
        else if (Bh && "Salvaging Table" === bh) dh = "InvenLeftSideSalvagingTable", Ih = (0, oh.jsx)(Qn, {
        specialItemInfo: kh.current,
        setSpecialItemInfo: hh => {
          kh.current = hh
        },
        setHovered: Zh,
        pointerDown: Rh(rh),
        pointerUp: nh(rh)
      });
      else {
        if (!Bh) return null;
        dh = `InvenLeftSide${(null!==bh&&void 0!==bh?bh:"HandCrafting").replace(/ /gi,"")}`, Ih = (0, oh.jsx)(En, {
          show: xh,
          onCraft: lh,
          craftingStation: bh,
          selectedCraftable: Hh,
          dispatchSelectedCraftable: th,
          setHovered: Zh()
        })
      } else dh = "InvenLeftSideCreative", Ih = Vh ? (0, oh.jsx)(oo, {
        creativeScrollDiv: fh,
        playerInvenNumSlots: Lh,
        getSetHoveringForIdx: Zh,
        getPointerDownForIdx: Rh,
        getPointerUpForIdx: nh,
        creativeSearchVal: Xh,
        setCreativeSearchVal: Kh,
        creativeCategory: mh,
        setCreativeCategory: wh,
        show: xh
      }) : null;
      const ah = !!Qh || Bh && !!bh;
      return (0, oh.jsx)(QV.c, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${dh}`,
        "data-pad-inventory-start": ah ? "" : void 0,
        children: Ih
      })
    }
    var Co = Bh(402),
      io = Bh(24936),
      Yo = Bh(24940),
      Qo = Bh(24948);
    const Lo = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Bh(24954)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Yo
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Qo
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Bh(24957)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: io
      }
    };

    function po(hh) {
      const {
        sprite: bh,
        image: Bh
      } = Lo[hh];
      return FR(bh, aR.i.ITEM, Bh)
    }

    function Io(hh) {
      let {
        draggedInfo: bh,
        specialItemInfo: Bh,
        craftFlyAnims: xh,
        getSetHovering: Vh,
        getPointerDownForIdx: kh,
        getPointerUpForIdx: Oh,
        variation: vh,
        canCraft: Zh,
        isNewSlot: Rh
      } = hh;
      const nh = (0, Ph.j)("inventory", (hh => hh.player.length));
      return 0 === nh ? null : (0, oh.jsxs)(QV.c, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, oh.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(Co.d.length).fill(0).map(((hh, Wh) => {
            const Th = nh - Co.d.length + Wh;
            return (0, oh.jsx)(hb, {
              idx: Th,
              draggedInfo: bh,
              specialItemInfo: Bh,
              craftFlyHoldbackInfo: vb(xh, Th),
              setHovered: Vh(Th),
              pointerDown: kh(Th),
              pointerUp: Oh(Th),
              defaultIconB64: po(Co.d[Wh]),
              variation: Zh ? vh : void 0,
              showNewDot: Rh(Th)
            }, Th)
          }))
        }), (0, oh.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(nh - 10 - Co.d.length).fill(0).map(((hh, Wh) => {
            const Th = nh - Co.d.length - Wh - 1;
            return (0, oh.jsx)(hb, {
              idx: Th,
              draggedInfo: bh,
              specialItemInfo: Bh,
              craftFlyHoldbackInfo: vb(xh, Th),
              setHovered: Vh(Th),
              pointerDown: kh(Th),
              pointerUp: Oh(Th),
              variation: Zh ? vh : void 0,
              showNewDot: Rh(Th)
            }, Th)
          }))
        })]
      })
    }
    var Jo = Bh(6229);
    const So = {};

    function ao(hh, bh) {
      var Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
      return hh.name === bh.name && ((null === (Bh = hh.attributes) || void 0 === Bh || null === (xh = Bh.customAttributes) || void 0 === xh ? void 0 : xh.stackKey) === (null === (Vh = bh.attributes) || void 0 === Vh || null === (kh = Vh.customAttributes) || void 0 === kh ? void 0 : kh.stackKey) && (!0 !== (null === (Oh = hh.attributes) || void 0 === Oh || null === (vh = Oh.customAttributes) || void 0 === vh ? void 0 : vh.unstackable) && !0 !== (null === (Zh = bh.attributes) || void 0 === Zh || null === (Rh = Zh.customAttributes) || void 0 === Rh ? void 0 : Rh.unstackable)))
    }

    function No(hh) {
      const {
        e: bh,
        idx: Bh
      } = hh, xh = (0, Uh.h)(hh.readInventory(), Bh), Vh = (0, Uh.n)(bh); - 1 === Bh ? function(hh, bh) {
        const {
          draggedInfoRef: Bh,
          removeItem: xh,
          removeDraggedInfoRef: Vh,
          close: kh
        } = hh;
        if (Bh.current) {
          const hh = bh && Bh.current.amount || 1;
          xh(Bh.current.idx, hh, !0) && (Bh.current.amount -= hh, Bh.current.amount <= 0 && Vh())
        } else bh && kh()
      }(hh, Vh) : Bh === rh ? function(hh, bh) {
        const {
          e: Bh,
          draggedInfoRef: xh,
          specialItemRef: Vh,
          moveAmtIntoSlot: kh,
          removeDraggedInfoRef: Oh
        } = hh;
        if ((0, Uh.u)(Bh) && Vh.current) Vh.current = null;
        else if (xh.current && Vh.current && (xh.current.idx === Vh.current.idx || ao(xh.current, Vh.current)) && xh.current.amount > 0 && Vh.current.amount > 0 && Vh.current.amount < Tn.l.maxItemStackSize)
          if (xh.current.idx === Vh.current.idx) {
            if (bh) {
              const hh = Math.min(xh.current.amount, Tn.l.maxItemStackSize - Vh.current.amount);
              Vh.current.amount += hh, xh.current.amount -= hh
            } else xh.current.amount--, Vh.current.amount++;
            xh.current.amount <= 0 && Oh()
          } else if (bh) {
          const hh = Math.min(xh.current.amount, Tn.l.maxItemStackSize - Vh.current.amount);
          kh(Vh.current.idx, hh) && (Vh.current.amount += hh)
        } else {
          kh(Vh.current.idx, 1) && Vh.current.amount++
        } else if (xh.current && !Vh.current && !bh && xh.current.amount > 0) xh.current.amount--, Vh.current = {
          idx: xh.current.idx,
          name: xh.current.name,
          attributes: xh.current.attributes,
          amount: 1
        }, xh.current.amount <= 0 && Oh();
        else {
          const hh = xh.current;
          xh.current = Vh.current, Vh.current = hh
        }
      }(hh, Vh) : (0, Uh.u)(bh) ? function(hh, bh) {
        var Bh, xh;
        const {
          idx: Vh,
          draggedInfoRef: kh,
          specialItemRef: Oh,
          canCraft: vh,
          variation: Zh,
          swapSlots: Rh,
          moveIntoSlots: nh
        } = hh;
        if (!bh) return;
        let oh = bh.amount;
        Vh === (null === (Bh = kh.current) || void 0 === Bh ? void 0 : Bh.idx) && (oh = kh.current.amount <= 0 ? 0 : bh.amount - kh.current.amount);
        Vh === (null === (xh = Oh.current) || void 0 === xh ? void 0 : xh.idx) && (oh = Oh.current.amount <= 0 ? 0 : bh.amount - Oh.current.amount);
        if (0 === oh) return;
        const Wh = hh.readInventory(),
          Th = Wh.player.length,
          Hh = Wh.chest,
          th = Th - Co.d.length,
          fh = () => {
            if (!(0, Ah.i)()) return void nh(10, th, Vh, oh);
            const hh = hh => {
              const Bh = (0, Uh.h)(Wh, hh);
              return Bh ? {
                amount: Bh.amount,
                stacksWithMoved: ao(Bh, bh)
              } : null
            };
            for (const bh of ((hh, bh, Bh, xh, Vh) => {
                const kh = [];
                let Oh = xh;
                if (null !== xh) {
                  let vh = 0;
                  for (let xh = bh; xh < Bh; xh++) {
                    const bh = hh(xh);
                    null !== bh && void 0 !== bh && bh.stacksWithMoved && null !== bh.amount && bh.amount > 0 && (vh += Math.max(0, Vh - bh.amount))
                  }
                  const Zh = Math.min(xh, vh);
                  if (Zh > 0 && (kh.push({
                      start: bh,
                      end: Bh,
                      amount: Zh
                    }), Oh = xh - Zh), Oh <= 0) return kh
                }
                for (let vh = Bh - 1; vh >= bh; vh--)
                  if (null === hh(vh)) {
                    kh.push({
                      start: vh,
                      end: vh + 1,
                      amount: Oh
                    });
                    break
                  } return kh
              })(hh, 10, th, oh, Tn.l.maxItemStackSize)) nh(bh.start, bh.end, Vh, bh.amount)
          };
        if (!vh || "Enchanting Table" !== Zh && "Salvaging Table" !== Zh) {
          const Bh = (0, eh.ib)(bh.name),
            xh = Bh ? (0, eh.hb)(Bh) : null;
          if (!Co.d.includes(Bh) || Vh !== xh && (0, Uh.m)(Wh, hh.itemInfo, xh, Vh))
            if (Hh) {
              const [hh, bh] = (0, Uh.t)(Wh, Vh);
              nh(hh, bh, Vh, oh)
            } else Wh.creative ? Vh < 10 ? fh() : Vh < Th ? nh(0, 10, Vh, oh) : nh(0, Th - Co.d.length, Vh, null !== bh.amount ? Tn.l.maxItemStackSize : null) : Vh < 10 ? fh() : nh(0, 10, Vh, oh);
          else Vh < Th - Co.d.length || Vh >= Th ? !Rh(xh, Vh) && (0, Uh.i)(Wh, Vh) && nh(0, th, Vh, oh) : (nh(0, Th - Co.d.length, xh, oh), hn.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else Oh.current = {
          idx: Vh,
          name: bh.name,
          attributes: bh.attributes,
          amount: null !== bh.amount ? oh : 0
        }
      }(hh, xh) : hh.draggedInfoRef.current ? function(hh, bh, Bh, xh) {
        const {
          draggedInfoRef: Vh,
          specialItemRef: kh,
          moveAmtIntoSlot: Oh,
          swapSlots: vh,
          removeItem: Zh,
          removeDraggedInfoRef: Rh
        } = hh, nh = hh.readInventory(), oh = Vh.current.idx;
        if (Bh && (bh === oh || ao(Vh.current, Bh)) && Vh.current.amount > 0 && (0, Uh.c)(Bh) > 0 && (Bh.amount < Tn.l.maxItemStackSize || bh === oh)) xh ? Bh.amount + Vh.current.amount <= Tn.l.maxItemStackSize || bh === oh ? Oh(bh, Vh.current.amount) : Oh(bh, Tn.l.maxItemStackSize - Bh.amount) : Oh(bh, 1);
        else if (Vh.current.amount > 0 && !Bh) Oh(bh, xh ? Vh.current.amount : 1);
        else if (xh || Bh || 0 === Vh.current.amount)
          if ((0, Uh.i)(nh, bh)) {
            const hh = 0 === Vh.current.amount ? 1 : Vh.current.amount;
            Zh(Vh.current.idx, hh, !1) && Rh()
          } else {
            var Wh;
            const Bh = (null === (Wh = kh.current) || void 0 === Wh ? void 0 : Wh.idx) === bh;
            if (vh(bh, Vh.current.idx)) {
              const xh = hh.readInventory(),
                Oh = (0, Uh.h)(xh, oh),
                vh = (0, Uh.i)(xh, Vh.current.idx);
              if (Oh && Vh.current.idx !== bh && !vh) {
                let hh = (0, Uh.c)(Oh);
                Bh && (hh -= kh.current.amount), Vh.current = Bh && 0 === hh ? null : {
                  idx: Vh.current.idx,
                  name: Oh.name,
                  attributes: Oh.attributes,
                  amount: hh
                }
              } else Rh()
            }
          }
        else Oh(bh, 1)
      }(hh, Bh, xh, Vh) : function(hh, bh, Bh, xh) {
        var Vh;
        const {
          draggedInfoRef: kh,
          specialItemRef: Oh
        } = hh;
        if (!Bh) return;
        let vh = (0, Uh.c)(Bh);
        const Zh = (null === (Vh = Oh.current) || void 0 === Vh ? void 0 : Vh.idx) === bh;
        Zh && (vh -= Oh.current.amount);
        xh || (vh = Math.ceil(vh / 2));
        kh.current = Zh && 0 === vh ? null : {
          idx: bh,
          name: Bh.name,
          attributes: Bh.attributes,
          amount: vh
        }
      }(hh, Bh, xh, Vh)
    }

    function go(hh, bh, Bh) {
      return Math.round((bh + hh) * Bh) / Bh - bh
    }
    const Fo = new WeakMap;

    function so(hh) {
      const bh = window.devicePixelRatio || 1,
        Bh = Fo.get(hh);
      if (Bh && Bh.pixelRatio === bh && Bh.width === window.innerWidth && Bh.height === window.innerHeight) return Bh;
      let xh = 0,
        Vh = 0;
      const kh = hh.offsetParent;
      if (kh) {
        const hh = kh.getBoundingClientRect();
        xh = hh.left + kh.clientLeft, Vh = hh.top + kh.clientTop
      }
      const Oh = {
        left: xh,
        top: Vh,
        pixelRatio: bh,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Hb.$)(document)
      };
      return Fo.set(hh, Oh), Oh
    }

    function qo(hh, bh, Bh) {
      const {
        left: xh,
        top: Vh,
        pixelRatio: kh
      } = so(hh);
      return `translate(${go(bh,xh,kh)}px, ${go(Bh,Vh,kh)}px)`
    }

    function zo(hh) {
      const {
        halfRem: bh
      } = so(hh);
      return qo(hh, bh, bh)
    }

    function co(hh, bh) {
      return !!bh && bh.name === hh.name
    }

    function Do(hh) {
      return (0, kh.useMemo)((() => {
        const bh = new Map;
        return function() {
          let Bh = bh.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Bh && (Bh = hh(...arguments), bh.set(arguments.length <= 0 ? void 0 : arguments[0], Bh)), Bh
        }
      }), [hh])
    }
    var jo = Bh(8378);

    function eo(hh, bh, Bh) {
      let xh = 0,
        Vh = null;
      const kh = () => {
        const Bh = hh.slice(xh, xh + 12);
        return xh += Bh.length, bh(Bh) && xh < hh.length
      };
      if (!kh()) return null;
      const Oh = () => {
        Vh = function(hh) {
          let bh = !1;
          const Bh = (0, jo.u)((() => {
            Bh(), queueMicrotask((() => {
              bh || hh()
            }))
          }));
          return () => {
            bh = !0, Bh()
          }
        }((() => {
          Vh = null;
          let hh = !1;
          try {
            hh = kh()
          } finally {
            hh ? Oh() : Bh()
          }
        }))
      };
      return Oh(), {
        cancel: () => {
          var hh;
          null === (hh = Vh) || void 0 === hh || hh(), Vh = null
        }
      }
    }

    function Go(hh, bh) {
      return Math.hypot(hh.x - bh.x, hh.y - bh.y) <= 24
    }

    function yo(hh, bh) {
      const Bh = hh.player.length;
      return !(bh < 0) && (bh < Bh ? bh < Bh - Co.d.length : !!hh.chest && bh < Bh + hh.chest.numSlots)
    }

    function Po(hh, bh, Bh) {
      var xh, Vh;
      const kh = (0, Uh.h)(hh, bh.idx);
      if (!kh || null === kh.amount || bh.amount <= 0 || !yo(hh, bh.idx)) return null;
      const Oh = hh.player.length,
        vh = !!(0, Ho.b)(null !== (xh = null === (Vh = hh.chest) || void 0 === Vh ? void 0 : Vh.type) && void 0 !== xh ? xh : null);
      if (bh.idx >= Oh && vh) return null;
      let Zh = Tn.l.maxItemStackSize - kh.amount;
      const Rh = function(hh) {
          var bh, Bh;
          const xh = [],
            Vh = hh.player.length + (null !== (bh = null === (Bh = hh.chest) || void 0 === Bh ? void 0 : Bh.numSlots) && void 0 !== bh ? bh : 0);
          for (let kh = 0; kh < Vh; kh++) yo(hh, kh) && xh.push(kh);
          return xh
        }(hh).flatMap((xh => {
          const Vh = (0, Uh.h)(hh, xh),
            Zh = xh >= Oh;
          return xh !== bh.idx && xh !== (null === Bh || void 0 === Bh ? void 0 : Bh.idx) && !(vh && Zh) && !!Vh && null !== Vh.amount && Vh.amount > 0 && ao(Vh, kh) ? [{
            idx: xh,
            amount: Vh.amount
          }] : []
        })),
        nh = hh => hh >= Tn.l.maxItemStackSize ? 1 : 0;
      Rh.sort(((hh, bh) => nh(hh.amount) - nh(bh.amount)));
      const oh = [];
      for (const Th of Rh) {
        if (Zh <= 0) break;
        const hh = Math.min(Th.amount, Zh);
        oh.push({
          from: Th.idx,
          amount: hh
        }), Zh -= hh
      }
      if (0 === oh.length) return null;
      const Wh = (null === Bh || void 0 === Bh ? void 0 : Bh.idx) === bh.idx ? Bh.amount : 0;
      return {
        moves: oh,
        heldBase: kh.amount - Wh
      }
    }

    function ro(hh, bh, Bh, xh) {
      if (bh.amount <= 0 || Bh === (null === xh || void 0 === xh ? void 0 : xh.idx) || !yo(hh, Bh) || (0, Uh.i)(hh, bh.idx)) return null;
      const Vh = (0, Uh.h)(hh, Bh);
      var kh;
      if (Bh === bh.idx) return Tn.l.maxItemStackSize - (Vh ? (null !== (kh = Vh.amount) && void 0 !== kh ? kh : 0) - bh.amount : 0);
      if (!Vh) return Tn.l.maxItemStackSize;
      if (null === Vh.amount || !ao(Vh, bh)) return null;
      const Oh = Tn.l.maxItemStackSize - Vh.amount;
      return Oh > 0 ? Oh : null
    }
    const Uo = "data-spread-amount";

    function Ao() {
      return Hh.gameBridge.latest("inventory")
    }
    const Mo = new WeakSet;

    function Eo(hh, bh, Bh) {
      if (!co(hh, bh)) return null;
      const xh = bh.amount - ((null === Bh || void 0 === Bh ? void 0 : Bh.idx) === hh.idx ? Bh.amount : 0);
      return function(hh) {
        return Mo.has(hh)
      }(hh) && xh < hh.amount ? xh > 0 ? xh : null : bh.amount < hh.amount ? null : hh.amount
    }

    function uo(hh) {
      return "mouse" === hh.pointerType && void 0 !== hh.pointerId && !(0, Uh.u)(hh)
    }

    function hW(hh) {
      return document.querySelectorAll(`[data-inven-idx="${hh}"]`)
    }

    function bW(hh) {
      for (const bh of hh) hW(bh).forEach((hh => {
        hh.removeAttribute(Uo)
      }))
    }

    function BW(hh) {
      const {
        show: bh
      } = hh, Bh = (0, kh.useRef)(hh);
      Bh.current = hh;
      const xh = (0, kh.useRef)(null),
        Vh = (0, kh.useRef)(null),
        Oh = (0, kh.useRef)(null),
        vh = (0, kh.useRef)(function() {
          let hh = null;
          return {
            wW: bh => {
              hh = {
                ...bh,
                lifted: !1
              }
            },
            lift: (bh, Bh, xh, Vh) => {
              var kh;
              (null === (kh = hh) || void 0 === kh ? void 0 : kh.pointerId) === bh && (Vh === hh.idx && Go(hh, {
                x: Bh,
                y: xh
              }) ? hh.lifted = !0 : hh = null)
            },
            take: bh => {
              const Bh = hh;
              if (hh = null, null === Bh || void 0 === Bh || !Bh.lifted || Bh.idx !== bh.idx) return !1;
              const xh = bh.timeStamp - Bh.timeStamp;
              return xh >= 0 && xh <= 400 && Go(Bh, bh)
            },
            forget: () => {
              hh = null
            }
          }
        }()),
        Zh = (0, kh.useRef)([]),
        Rh = (0, kh.useRef)(null),
        nh = (0, kh.useRef)(null),
        oh = (hh, bh) => function(hh, bh, Bh, xh, Vh) {
          if (0 === Bh.length) return [];
          const kh = "even" === xh ? Math.floor(bh.amount / Bh.length) : 1;
          return Bh.map((Bh => {
            var xh;
            return {
              idx: Bh,
              amount: Math.min(kh, null !== (xh = ro(hh, bh, Bh, Vh)) && void 0 !== xh ? xh : 0)
            }
          })).filter((hh => hh.amount > 0))
        }(Ao(), bh, hh.slots, hh.mode, Bh.current.specialItemRef.current),
        Wh = (0, kh.useCallback)((() => {
          var hh;
          const bh = Vh.current;
          return Vh.current = null, null === (hh = Oh.current) || void 0 === hh || hh.remove(), Oh.current = null, bW(Zh.current), Zh.current = [], bh
        }), []),
        Th = () => {
          nh.current = null
        },
        th = (0, kh.useCallback)((() => {
          var hh;
          null === (hh = nh.current) || void 0 === hh || hh.cancel(), nh.current = null
        }), []),
        fh = hh => {
          const bh = Wh();
          null !== bh && void 0 !== bh && bh.touch && (Rh.current = bh.pointerId);
          const {
            draggedInfoRef: xh,
            click: Vh,
            itemsMoveable: kh,
            moveAmtIntoSlot: Oh,
            rerender: vh
          } = Bh.current, Zh = xh.current;
          if (!bh || !Zh || !kh) return;
          const Hh = hh ? Math.hypot(hh.clientX - bh.press.clientX, hh.clientY - bh.press.clientY) : 1 / 0,
            th = hh && hh.timeStamp - bh.press.timeStamp <= 300 && Hh <= 8;
          if (bh.rZ && th && Kh(bh.slots[0])) return;
          if (1 === bh.slots.length) return void Vh(bh.press, bh.slots[0]);
          const fh = oh(bh, Zh).sort(((hh, bh) => Number(hh.idx === Zh.idx) - Number(bh.idx === Zh.idx)));
          nh.current = eo(fh, (hh => {
            if (xh.current !== Zh || !Bh.current.itemsMoveable) return !1;
            for (const bh of hh) xh.current && Oh(bh.idx, bh.amount);
            return vh(), xh.current === Zh
          }), Th)
        },
        Xh = hh => {
          Vh.current = hh;
          const bh = hh => {
              var bh;
              const xh = Vh.current;
              if (!xh || hh.pointerId !== xh.pointerId || (0, Sn.o)(hh)) return;
              if (0 === (hh.buttons & (0 === xh.button ? 1 : 2))) return void fh(hh);
              const {
                draggedInfoRef: kh,
                specialItemRef: Oh
              } = Bh.current, vh = kh.current, Rh = null === (bh = document.elementFromPoint(hh.clientX, hh.clientY)) || void 0 === bh ? void 0 : bh.closest("[data-inven-idx]"), nh = Rh ? parseInt(Rh.getAttribute("data-inven-idx")) : NaN;
              vh && !Number.isNaN(nh) && function(hh, bh, Bh, xh, Vh) {
                return !Bh.includes(xh) && Bh.length < bh.amount && null !== ro(hh, bh, xh, Vh)
              }(Ao(), vh, xh.slots, nh, Oh.current) && (xh.slots.push(nh), (hh => {
                bW(Zh.current);
                const bh = Bh.current.draggedInfoRef.current,
                  xh = bh && hh.slots.length >= 2 ? oh(hh, bh) : [];
                for (const Bh of xh) hW(Bh.idx).forEach((hh => {
                  hh.setAttribute(Uo, String(Bh.amount))
                }));
                Zh.current = xh.map((hh => hh.idx))
              })(xh))
            },
            xh = hh => {
              const bh = Vh.current;
              hh.pointerId === (null === bh || void 0 === bh ? void 0 : bh.pointerId) && (bh.touch && "pointercancel" === hh.type ? Wh() : fh(hh))
            },
            kh = () => {
              var hh;
              if (null !== (hh = Vh.current) && void 0 !== hh && hh.touch) return Rh.current = Vh.current.pointerId, void Wh();
              fh()
            },
            vh = hh => {
              hh.preventDefault()
            };
          document.addEventListener("pointermove", bh, !0), document.addEventListener("pointerup", xh, !0), document.addEventListener("pointercancel", xh, !0), document.addEventListener("dragstart", vh, !0), window.addEventListener("blur", kh), Oh.current = {
            remove: () => {
              document.removeEventListener("pointermove", bh, !0), document.removeEventListener("pointerup", xh, !0), document.removeEventListener("pointercancel", xh, !0), document.removeEventListener("dragstart", vh, !0), window.removeEventListener("blur", kh)
            }
          }
        },
        Kh = hh => {
          var bh, xh;
          const {
            draggedInfoRef: Vh,
            specialItemRef: kh,
            rerender: Oh
          } = Bh.current, vh = Vh.current;
          if (!vh || vh.idx !== hh) return !1;
          const Zh = Po(Ao(), vh, kh.current);
          if (!Zh) return !1;
          let Rh = 0;
          const oh = (null !== (bh = null === (xh = (0, Uh.h)(Ao(), hh)) || void 0 === xh ? void 0 : xh.amount) && void 0 !== bh ? bh : 0) - Zh.heldBase;
          return nh.current = eo(Zh.moves, (bh => {
            if (Vh.current !== vh || !Bh.current.itemsMoveable) return !1;
            const xh = Rh;
            for (const Bh of bh) kh = hh, nh = Bh.from, Wh = Bh.amount, Hh.gameBridge.send("moveInventoryItem", {
              from: nh,
              to: kh,
              amount: Wh
            }) && (Rh += Bh.amount);
            var kh, nh, Wh, Th, th;
            Rh > xh && (vh.amount = (null !== (Th = null === (th = (0, Uh.h)(Ao(), hh)) || void 0 === th ? void 0 : th.amount) && void 0 !== Th ? Th : Zh.heldBase + Rh) - oh, Mo.add(vh), Oh());
            return Rh > xh
          }), Th), Rh > 0
        },
        mh = (hh, bh) => !!Kh(bh) && (Rh.current = hh.pointerId, !0),
        wh = (hh, bh) => {
          var kh;
          const {
            draggedInfoRef: Oh,
            specialItemRef: Zh,
            click: oh
          } = Bh.current, Wh = function(hh) {
            return (0, Uh.p)(hh) && void 0 !== hh.pointerId && !(0, Uh.u)(hh)
          }(hh);
          if (Rh.current = null, nh.current && (uo(hh) || Wh)) return void(Wh && (Rh.current = hh.pointerId));
          if (!uo(hh) && !Wh || bh < 0 || Vh.current) return xh.current = null, vh.current.forget(), void oh(hh, bh);
          const Th = xh.current;
          xh.current = null;
          const Hh = Wh && 0 === hh.button ? {
              pointerId: hh.pointerId,
              idx: bh,
              x: hh.clientX,
              y: hh.clientY,
              timeStamp: hh.timeStamp
            } : null,
            th = null !== Hh && vh.current.take(Hh);
          Hh || vh.current.forget();
          const fh = !Wh && 0 === hh.button && (null === Th || void 0 === Th ? void 0 : Th.idx) === bh && hh.timeStamp - Th.timeStamp <= 300,
            wh = Oh.current;
          if (th && (null === wh || void 0 === wh ? void 0 : wh.idx) === bh && mh(hh, bh)) return;
          if (wh && (Wh ? 0 === hh.button : 0 === hh.button || 2 === hh.button) && null !== ro(Ao(), wh, bh, Zh.current)) return void Xh({
            pointerId: hh.pointerId,
            button: hh.button,
            mode: 0 === hh.button ? "even" : "one",
            slots: [bh],
            press: hh,
            touch: Wh,
            rZ: fh
          });
          if (fh && Kh(bh)) return;
          oh(hh, bh);
          const lh = !wh && (null === (kh = Oh.current) || void 0 === kh ? void 0 : kh.idx) === bh;
          if (!Wh && lh && 0 === hh.button && (xh.current = {
              idx: bh,
              timeStamp: hh.timeStamp
            }), Hh && lh) {
            if (th && mh(hh, bh)) return;
            vh.current.wW(Hh)
          }
        },
        lh = (0, kh.useRef)(wh);
      lh.current = wh;
      const Ch = (0, kh.useCallback)(((hh, bh) => {
        lh.current(hh, bh)
      }), []);
      (0, kh.useEffect)((() => {
        if (!bh) return;
        const hh = vh.current,
          Bh = bh => {
            var Bh;
            const xh = null === (Bh = document.elementFromPoint(bh.clientX, bh.clientY)) || void 0 === Bh ? void 0 : Bh.closest("[data-inven-idx]");
            hh.lift(bh.pointerId, bh.clientX, bh.clientY, xh ? parseInt(xh.getAttribute("data-inven-idx")) : NaN)
          },
          xh = () => {
            hh.forget()
          };
        return document.addEventListener("pointerup", Bh, !0), document.addEventListener("pointercancel", xh, !0), () => {
          document.removeEventListener("pointerup", Bh, !0), document.removeEventListener("pointercancel", xh, !0)
        }
      }), [bh]), (0, kh.useEffect)((() => (bh || (Wh(), th(), xh.current = null, vh.current.forget()), () => {
        Wh(), th()
      })), [bh, Wh, th]);
      const ih = (0, kh.useCallback)((() => null !== Vh.current || null !== nh.current), []),
        Yh = (0, kh.useCallback)((hh => Rh.current === hh), []);
      return {
        slotPress: Ch,
        spreadPending: ih,
        consumeSpreadRelease: (0, kh.useCallback)((hh => {
          const bh = Rh.current === hh;
          return bh && (Rh.current = null), bh
        }), []),
        touchPressConsumed: Yh,
        cancelTouchSpread: (0, kh.useCallback)((() => {
          var hh;
          null !== (hh = Vh.current) && void 0 !== hh && hh.touch && Wh()
        }), [Wh])
      }
    }

    function xW() {
      return Hh.gameBridge.latest("inventory")
    }

    function VW(hh, bh, Bh) {
      return Hh.gameBridge.send("removeInventoryItem", {
        slot: hh,
        amount: bh,
        drop: Bh
      })
    }

    function kW(hh) {
      return (0, Uh.g)(hh, Hh.gameBridge.latest("itemInfo"), Hh.gameBridge.latest("stationItems").enchantable)
    }

    function OW(hh) {
      let {
        show: bh,
        close: Bh,
        canCraft: xh,
        variation: Vh,
        inventoryItemsMoveable: Oh,
        setCraftFlyAnims: vh
      } = hh;
      (0, Ph.m)("itemInfo");
      const [Zh, Rh] = (0, kh.useState)(null), [nh, oh] = (0, kh.useState)(null), [Wh, Th] = (0, kh.useState)(!1), th = (0, kh.useRef)(null), fh = (0, kh.useRef)(null), Xh = (0, kh.useRef)(null), Kh = (0, kh.useRef)(null), [mh, wh] = (0, kh.useReducer)((hh => hh + 1), 0), lh = (0, kh.useCallback)((() => {
        bh && wh()
      }), [bh, wh]), Ch = (0, kh.useCallback)((() => {
        fh.current = null, ch.current = null, lh()
      }), [lh]), ih = (0, kh.useCallback)(((hh, bh) => {
        vh((Bh => Bh.map((Bh => "ingredient" === Bh.kind ? Bh : Bh.LZ === hh ? {
          ...Bh,
          LZ: bh,
          to: (0, Uh.d)(bh)
        } : Bh.LZ === bh ? {
          ...Bh,
          LZ: hh,
          to: (0, Uh.d)(hh)
        } : Bh))))
      }), [vh]), Yh = (0, kh.useCallback)(((hh, bh) => {
        const Bh = Gh.current;
        if (Bh.x = hh, Bh.y = bh, th.current) !yh.current.isTouch || yh.current.itemBeingDragged && !ch.current ? (th.current.style.transform = qo(th.current, Bh.x, Bh.y), Th(yh.current.isTouch && !ch.current)) : (th.current.style.transform = zo(th.current), Th(!0));
        else if (Kh.current) {
          const Bh = Kh.current;
          let xh = hh + 10,
            Vh = bh + 10;
          const kh = Bh.offsetWidth,
            Oh = Bh.offsetHeight;
          xh + kh > window.innerWidth && (xh = hh - kh - 10), Vh + Oh > window.innerHeight && (Vh = bh - Oh - 10), xh < 0 && (xh = 0), Vh < 0 && (Vh = 0), Kh.current.style.transform = `translate(${xh}px, ${Vh}px)`
        }
      }), []), Qh = (0, kh.useCallback)((hh => (bh, Bh, xh) => {
        if (Rh(bh && void 0 !== hh ? hh : null), bh) {
          if (void 0 === hh && !Bh) return void
          function(hh, bh) {
            const Bh = new Date;
            console.error(`${Bh.getUTCHours()}:${Bh.getUTCMinutes()}:${Bh.getUTCSeconds()}`, hh, bh, null === bh || void 0 === bh ? void 0 : bh.stack), (0, Jo.logError)("warning", `${hh}\n ${bh} "\n" ${null===bh||void 0===bh?void 0:bh.stack}`);
            const xh = hh + bh + (null === bh || void 0 === bh ? void 0 : bh.stack);
            xh in So || ((0, Jo.logError)("error", `${hh}\n ${bh} "\n" ${null===bh||void 0===bh?void 0:bh.stack}`), So[xh] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== hh) {
            var Vh;
            const bh = xW();
            let Bh;
            if (Bh = hh === rh ? Xh.current ? (0, Uh.h)(bh, Xh.current.idx) : null : (0, Uh.h)(bh, hh), !Bh) return void oh(null);
            if ((null === (Vh = Xh.current) || void 0 === Vh ? void 0 : Vh.idx) === hh) {
              if (0 === (0, Uh.c)(Bh) - Xh.current.amount) return void oh(null)
            }
            oh(kW(Bh))
          } else oh({
            name: Bh.name,
            desc: Bh.desc,
            fontStyle: "normal"
          })
        } else oh(null);
        xh && setTimeout((() => {
          Yh(xh.pageX, xh.pageY)
        }), 0)
      }), [Yh]), Lh = Do(Qh), ph = (0, kh.useCallback)(((hh, bh) => {
        const Bh = Hh.gameBridge.send("moveInventoryItem", {
          from: fh.current.idx,
          to: hh,
          amount: bh
        });
        return Bh ? (fh.current.amount -= bh, fh.current.amount <= 0 && Ch()) : console.error("moveInventoryItem failed"), Bh
      }), [Ch]), dh = (0, kh.useCallback)(((hh, bh) => {
        const Bh = Xh.current,
          xh = null === Bh || void 0 === Bh ? void 0 : Bh.idx;
        Bh && (Bh.idx = function(hh, bh, Bh) {
          return hh === bh ? Bh : hh === Bh ? bh : hh
        }(xh, hh, bh));
        const Vh = Hh.gameBridge.send("swapInventorySlots", {
          a: hh,
          b: bh
        });
        return Vh ? ih(hh, bh) : Bh && (Bh.idx = xh), Vh
      }), [ih]), Ih = (0, kh.useCallback)(((hh, bh, Bh, xh) => {
        const Vh = Hh.gameBridge.send("quickMoveInventoryItem", {
          slot: Bh,
          start: hh,
          end: bh,
          amount: xh
        });
        null !== Vh && ih(Bh, Vh)
      }), [ih]), Jh = (0, kh.useCallback)(((hh, bh) => {
        var kh;
        ((hh, bh, Bh) => {
          const xh = hh - (Bh - Co.d.length);
          return !(!bh || xh < 0 || xh >= Co.d.length) && (0, eh.ib)(bh) !== Co.d[xh]
        })(bh, null === (kh = fh.current) || void 0 === kh ? void 0 : kh.name, xW().player.length) || (No({
          e: hh,
          idx: bh,
          readInventory: xW,
          itemInfo: Hh.gameBridge.latest("itemInfo"),
          draggedInfoRef: fh,
          specialItemRef: Xh,
          moveAmtIntoSlot: ph,
          swapSlots: dh,
          moveIntoSlots: Ih,
          removeItem: VW,
          removeDraggedInfoRef: Ch,
          close: Bh,
          canCraft: xh,
          variation: Vh
        }), lh())
      }), [xh, Bh, ph, Ih, Ch, dh, Vh, lh]), Sh = {
        show: bh,
        draggedInfoRef: fh,
        specialItemRef: Xh,
        click: Jh,
        itemsMoveable: Oh,
        moveAmtIntoSlot: ph
      }, {
        slotPress: ah,
        spreadPending: Nh,
        consumeSpreadRelease: gh,
        touchPressConsumed: Fh,
        cancelTouchSpread: sh
      } = BW({
        ...Sh,
        rerender: lh
      }), qh = (0, kh.useRef)(0), zh = (0, kh.useRef)(null), ch = (0, kh.useRef)(null), Dh = (0, kh.useRef)(null), jh = (0, kh.useRef)(new Set), Gh = (0, kh.useRef)({
        x: 0,
        y: 0
      }), yh = (0, kh.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Ah = (0, kh.useCallback)((() => (Dh.current = null, yh.current.itemBeingDragged = !1, clearTimeout(zh.current), !!ch.current && (ch.current = null, lh(), !0))), [lh]), Mh = (0, kh.useCallback)((() => {
        Ah(), jh.current.clear(), sh()
      }), [Ah, sh]);
      (0, kh.useEffect)((() => {
        Mh()
      }), [bh]), (0, kh.useEffect)((() => {
        if (!bh) return;
        const hh = hh => {
          var bh;
          hh.isPrimary && hh.pointerType === (null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.type) && Mh()
        };
        return document.addEventListener("pointerdown", hh, !0), () => {
          document.removeEventListener("pointerdown", hh, !0)
        }
      }), [bh, Mh]);
      const Eh = hh => void 0 !== hh && (jh.current.has(hh) || null !== Dh.current && hh !== Dh.current.id),
        uh = hh => {
          yh.current.isTouch = (0, Uh.p)(hh)
        },
        hb = Do((0, kh.useCallback)((hh => bh => {
          const xh = (0, Uh.p)(bh);
          if (xh || Yh(bh.pageX, bh.pageY), Oh)
            if (Eh(bh.pointerId)) void 0 !== bh.pointerId && jh.current.add(bh.pointerId);
            else {
              if (uh(bh), xh) {
                qh.current = bh.timeStamp, yh.current.itemBeingDragged = !0, Dh.current = {
                  id: bh.pointerId,
                  type: bh.pointerType
                };
                const Bh = (0, Uh.h)(xW(), hh);
                if (Bh && Bh.amount && Bh.amount > 0) {
                  const Bh = bh.pageX,
                    xh = bh.pageY,
                    Vh = Gh.current.x,
                    kh = Gh.current.y;
                  clearTimeout(zh.current), zh.current = setTimeout((() => {
                    if (fh.current && fh.current.idx === hh && (Math.abs(Bh - Gh.current.x) < 20 && Math.abs(xh - Gh.current.y) < 20 || Vh === Gh.current.x && kh === Gh.current.y) && yh.current.itemBeingDragged && !Nh() && !Fh(bh.pointerId)) {
                      const hh = xW(),
                        Bh = hh.creative && !hh.chest && fh.current.idx >= Tn.l.numInvenSlots && null !== (0, Uh.h)(hh, fh.current.idx).amount ? Tn.l.maxItemStackSize : fh.current.amount;
                      ch.current = {
                        initTouchX: bh.pageX,
                        initTouchY: bh.pageY,
                        maxAmount: Bh
                      }, fh.current.amount = Math.ceil(fh.current.amount / 2), th.current.style.transform = zo(th.current), Th(!0), lh()
                    }
                  }), 500)
                }
              }
              ah(bh, hh)
            }
          else - 1 === hh && (0, Uh.n)(bh) && Bh()
        }), [Yh, Jh, ah, Nh, Fh, Oh, Bh, lh])),
        bb = Do((0, kh.useCallback)((hh => hh => {
          if (Eh(hh.pointerId)) return;
          const bh = (0, Uh.p)(hh);
          if (uh(hh), Ah()) return;
          const Bh = bh && gh(hh.pointerId);
          if (bh && !Bh && Oh && fh.current && hh.timeStamp - qh.current > 150) {
            const bh = function(hh, bh, Bh) {
              var xh;
              const Vh = hh.elementFromPoint(bh, Bh);
              return null !== Vh && Vh.classList.contains(un) ? null !== (xh = hh.elementsFromPoint(bh, Bh).find((hh => !hh.classList.contains(un)))) && void 0 !== xh ? xh : null : Vh
            }(document, hh.clientX, hh.clientY);
            if (null !== bh) {
              const Bh = bh.getAttribute("data-inven-idx");
              null !== Bh ? Jh(hh, parseInt(Bh)) : bh.classList.contains("InventoryBackgroundScreen") && Jh(hh, -1)
            }
          }
          Yh(hh.pageX, hh.pageY)
        }), [Yh, Jh, Ah, gh, Oh]));
      (0, kh.useEffect)((() => {
        let hh;
        const Bh = ["pointerup", "pointercancel"],
          xh = hh => {
            var bh;
            jh.current.has(hh.pointerId) ? setTimeout((() => {
              jh.current.delete(hh.pointerId)
            }), 0) : hh.pointerId === (null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.id) && setTimeout((() => {
              var bh;
              (null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.id) === hh.pointerId && Ah()
            }), 0)
          };
        if (bh) {
          for (const hh of Bh) document.addEventListener(hh, xh, !0);
          if (!yh.current.isTouch) {
            const hh = Gh.current;
            Yh(hh.x, hh.y)
          }
          hh = hh => {
            var bh;
            hh.preventDefault(), Eh(hh.pointerId) || (uh(hh), Yh(hh.pageX, hh.pageY), ch.current && hh.pointerId === (null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.id) && (hh => {
              if (!fh.current) return ch.current = null, void lh();
              const {
                initTouchX: bh,
                maxAmount: Bh
              } = ch.current, xh = (hh.pageX - bh) * ch.current.maxAmount / 160, Vh = Math.ceil(Bh / 2) + Math.ceil(xh);
              fh.current.amount = Math.min(Bh, Math.max(1, Vh)), lh()
            })(hh))
          }, document.addEventListener("pointermove", hh, !0)
        }
        return () => {
          document.removeEventListener("pointermove", hh, !0);
          for (const hh of Bh) document.removeEventListener(hh, xh, !0)
        }
      }));
      const Bb = (0, kh.useCallback)((() => {
          const hh = fh.current;
          if (hh) {
            const bh = Eo(hh, (0, Uh.h)(xW(), hh.idx), Xh.current);
            null === bh ? Ch() : hh.amount = bh
          }
        }), [Ch]),
        xb = (0, kh.useCallback)((() => {
          const hh = fh.current;
          if (hh) {
            const bh = (0, Uh.h)(xW(), hh.idx);
            co(hh, bh) && (hh.attributes = bh.attributes)
          }
        }), []);
      return {
        draggedDomRef: th,
        draggedInfoRef: fh,
        specialItemRef: Xh,
        hoverInfoDomRef: Kh,
        longHoldSplitInfoRef: ch,
        currHoveredIdx: Zh,
        currHoveredDisplayInfo: nh,
        displayDraggedItemName: Wh,
        forceRerenderIfVisible: lh,
        removeDraggedInfoRef: Ch,
        checkDraggedItemConsistencyWithInven: Bb,
        refreshDraggedAttributes: xb,
        swapSlots: dh,
        getPointerDownForIdx: hb,
        getPointerUpForIdx: bb,
        getSetHovering: Lh,
        setCurrHoveredDisplayInfo: oh,
        moveFollowerTo: Yh
      }
    }
    class vW {
      constructor(hh) {
        this.snapshot = [], this.newSlots = new Set, this.update(hh, !1)
      }
      update(hh, bh) {
        const Bh = hh.map((hh => {
          var bh;
          return hh ? {
            name: hh.name,
            amount: null !== (bh = hh.amount) && void 0 !== bh ? bh : 1
          } : null
        }));
        Bh.forEach(((hh, Bh) => {
          const xh = this.snapshot[Bh],
            Vh = (null === hh || void 0 === hh ? void 0 : hh.name) !== (null === xh || void 0 === xh ? void 0 : xh.name);
          (!hh || Vh || hh.amount < xh.amount) && this.newSlots.delete(Bh), bh && hh && (Vh || hh.amount > xh.amount) && this.newSlots.add(Bh)
        })), this.snapshot = Bh
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(hh) {
        return this.newSlots.has(hh)
      }
    }
    const ZW = (hh, bh, Bh) => ({
        button: bh,
        shiftKey: Bh,
        pageX: hh.clientX,
        pageY: hh.clientY,
        clientX: hh.clientX,
        clientY: hh.clientY,
        pointerType: "mouse"
      }),
      RW = hh => {
        const bh = (0, kh.useRef)(hh);
        bh.current = hh, (0, kh.useEffect)((() => {
          if (!hh.show) return;
          const Bh = (hh, Bh, xh, Vh) => {
              const {
                getPointerDownForIdx: kh,
                getPointerUpForIdx: Oh
              } = bh.current;
              kh(hh)(ZW(Bh, xh, Vh)), Oh(hh)(ZW(Bh, xh, Vh))
            },
            xh = {
              primary: (hh, bh) => {
                Bh(hh, bh, 0, !1)
              },
              secondary: (hh, bh) => {
                Bh(hh, bh, 2, !1)
              },
              quickMove: (hh, bh) => {
                Bh(hh, bh, 0, !0)
              },
              dropHeld: (hh, Bh) => {
                bh.current.getPointerDownForIdx(-1)(ZW(Bh, hh ? 0 : 2, !1))
              },
              dropSlot: (hh, Bh) => {
                bh.current.dropFromIdx(hh, Bh)
              },
              swapWithHotbar: (hh, Bh) => {
                bh.current.swapWithHotbar(hh, Bh)
              },
              cancel: () => {
                bh.current.removeDraggedInfoRef()
              },
              isHolding: () => !!bh.current.draggedInfoRef.current,
              hasItemAt: hh => {
                const {
                  draggedInfoRef: Bh,
                  specialItemRef: xh
                } = bh.current;
                if (hh === rh) return !!xh.current;
                const Vh = (0, Uh.h)(Hh.gameBridge.latest("inventory"), hh);
                return !!Vh && ((hh, bh, Bh) => Eh(bh, Bh.map((bh => Mh(bh, hh)))))(hh, (0, Uh.c)(Vh), [Bh.current, xh.current]).shown
              },
              hover: (hh, Bh) => {
                const {
                  moveFollowerTo: xh,
                  getSetHovering: Vh
                } = bh.current;
                xh(Bh.clientX, Bh.clientY), Vh(null !== hh && void 0 !== hh ? hh : void 0)(null !== hh, void 0, {
                  pageX: Bh.clientX,
                  pageY: Bh.clientY
                })
              },
              moveTo: hh => {
                bh.current.moveFollowerTo(hh.clientX, hh.clientY)
              },
              close: () => {
                bh.current.close()
              }
            };
          return (0, MR.n)(xh)
        }), [hh.show])
      };

    function nW(hh, bh) {
      return !!hh.chest && !!(0, Uh.h)(hh, bh) && yo(hh, bh)
    }

    function oW(hh, bh, Bh) {
      const xh = hh.chest,
        Vh = (0, Uh.h)(hh, bh);
      if (!xh || !Vh || !nW(hh, bh)) return null;
      if (Bh) {
        const [Bh, xh] = (0, Uh.t)(hh, bh);
        return {
          kind: "push",
          slot: bh,
          start: Bh,
          end: xh,
          amount: null === Vh.amount ? null : 1
        }
      }
      if (null === Vh.amount || Vh.amount >= Tn.l.maxItemStackSize || (0, Ho.b)(xh.type)) return null;
      const kh = hh.player.length,
        Oh = bh < kh ? (vh = kh, (to(Zh = xh.numSlots) ? fo(Zh) : Array.from({
          length: Zh
        }, ((hh, bh) => bh))).reverse().map((hh => vh + hh))) : function(hh) {
          const bh = hh - Co.d.length,
            Bh = [];
          for (let xh = 9; xh >= 0; xh--) Bh.push(xh);
          for (let xh = 10; xh < bh; xh++) Bh.push(xh);
          return Bh
        }(kh);
      var vh, Zh;
      const Rh = Oh.find((bh => {
        const Bh = (0, Uh.h)(hh, bh);
        return null !== Bh && null !== Bh.amount && Bh.amount > 0 && ao(Bh, Vh)
      }));
      return void 0 === Rh ? null : {
        kind: "pull",
        from: Rh,
        to: bh
      }
    }
    class WW {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(hh, bh, Bh, xh) {
        if (0 === hh) return 0;
        const Vh = hh > 0 ? 1 : -1;
        let kh = null;
        const Oh = Math.abs(hh) >= 1;
        return 1 === bh && Oh ? (this.notchLines = Math.min(this.notchLines, Math.abs(hh)), kh = Math.abs(hh) / this.notchLines) : 0 !== bh && 1 !== bh && Oh ? kh = Math.abs(hh) : 0 === bh && Bh && Bh % 120 === 0 && Bh !== -3 * hh && (kh = Math.abs(Bh) / 120), null !== kh ? Vh * Math.min(10, Math.max(1, Math.round(kh))) : xh - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = xh, Vh)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function TW(hh) {
      return "push" === hh.kind ? null !== Hh.gameBridge.send("quickMoveInventoryItem", {
        slot: hh.slot,
        start: hh.start,
        end: hh.end,
        amount: hh.amount
      }) : Hh.gameBridge.send("moveInventoryItem", {
        from: hh.from,
        to: hh.to,
        amount: 1
      })
    }

    function HW(hh) {
      let {
        show: bh,
        itemsMoveable: Bh,
        draggedInfoRef: xh,
        specialItemRef: Vh
      } = hh;
      const Oh = (0, kh.useRef)(null);
      (0, kh.useEffect)((() => {
        if (!bh || !Bh) return;
        Oh.current ??= new WW;
        const hh = Oh.current,
          kh = bh => {
            if (bh.shiftKey || bh.ctrlKey || bh.altKey || bh.metaKey || (0, Sn.o)(bh)) return;
            const Bh = function(hh) {
              const bh = hh instanceof Element ? hh.closest("[data-inven-idx]") : null;
              return bh ? Number(bh.getAttribute("data-inven-idx")) : null
            }(bh.target);
            if (null === Bh || !nW(Hh.gameBridge.latest("inventory"), Bh) || xh.current || Vh.current) return void hh.reset();
            const kh = bh.deltaMode;
            if (0 === bh.deltaY) return;
            bh.preventDefault();
            const Oh = bh.wheelDeltaY,
              vh = hh.take(bh.deltaY, kh, Oh, bh.timeStamp);
            for (let hh = 0; hh < Math.abs(vh); hh++) {
              const hh = oW(Hh.gameBridge.latest("inventory"), Bh, vh > 0);
              if (!hh || !TW(hh)) break
            }
          };
        return window.addEventListener("wheel", kh, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", kh, {
            capture: !0
          })
        }
      }), [bh, Bh, xh, Vh])
    }
    var tW = Bh(39851),
      fW = Bh(5248),
      XW = Bh(39863),
      KW = Bh(42027),
      mW = Bh(913),
      wW = Bh(6950),
      lW = Bh(39829);
    new URLSearchParams(window.location.search);
    const CW = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var iW = Bh(42939);
    var YW = Bh(1600),
      QW = Bh(42200);
    let LW = 0;

    function pW(hh, bh) {
      (0, kh.useEffect)((() => hh ? function(hh) {
        const bh = performance.now(),
          Bh = (0, KW.j)();
        let xh = !1;
        const Vh = () => {
            var Vh;
            if (xh) return;
            xh = !0, document.removeEventListener("visibilitychange", kh);
            const Oh = Bh(),
              vh = performance.now() - bh;
            if (vh < 1e3 || LW >= 10) return;
            LW++;
            const Zh = vh / 1e3;
            (0, YW.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Zh) / 10,
              draws: Oh.draws,
              draws_per_s: Math.round(Oh.draws / Zh * 10) / 10,
              draw_ms: 0 === Oh.draws ? 0 : Math.round(Oh.costMs / Oh.draws * 100) / 100,
              draw_max_ms: Math.round(100 * Oh.maxMs) / 100,
              main_ms_per_s: Math.round(Oh.costMs / Zh * 10) / 10
            }, {
              mode: hh,
              backend: null !== (Vh = (0, QW.K)()) && void 0 !== Vh ? Vh : "none",
              cost: "pass"
            })
          },
          kh = () => {
            "hidden" === document.visibilityState && Vh()
          };
        return document.addEventListener("visibilitychange", kh), Vh
      }(bh) : void 0), [hh, bh])
    }
    var dW = Bh(3669);
    const IW = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Hb.e}`,
      JW = ".EffectInfosWrapper, .ChatIcons",
      SW = {
        height: 0,
        top: 0
      };

    function aW(hh) {
      let {
        show: bh
      } = hh;
      const Bh = (0, kh.useRef)(null),
        {
          isTouchScreen: xh
        } = (0, mh.m)(["isTouchScreen"]),
        {
          height: Vh,
          top: Oh
        } = function(hh, bh, Bh) {
          const [xh, Vh] = (0, kh.useState)(SW), Oh = (0, kh.useCallback)((hh => {
            (0, VZ.flushSync)((() => {
              Vh((bh => bh.height === hh.height && bh.top === hh.top ? bh : hh))
            }))
          }), []);
          return (0, kh.useLayoutEffect)((() => {
            var xh;
            const Vh = null === (xh = hh.current) || void 0 === xh ? void 0 : xh.parentElement,
              kh = null === Vh || void 0 === Vh ? void 0 : Vh.querySelector(".InvenBody"),
              vh = null === Vh || void 0 === Vh ? void 0 : Vh.closest(".EntireInventoryWrapper");
            if (!Vh || !(kh instanceof HTMLElement) || !(vh instanceof HTMLElement)) return;
            const Zh = () => {
              if ("column" === getComputedStyle(kh).flexDirection) return void Oh(SW);
              const hh = Vh.getBoundingClientRect().left,
                bh = kh.getBoundingClientRect(),
                xh = vh.getBoundingClientRect().left + (parseFloat(getComputedStyle(vh).paddingLeft) || 0),
                Zh = Bh ? function() {
                  const hh = document.querySelector(".InGameHeaderAndChat");
                  if (!(hh instanceof HTMLElement) || null === hh.querySelector(".Chat")) return null;
                  const bh = hh.getBoundingClientRect();
                  if (0 === bh.width) return null;
                  const Bh = parseFloat(getComputedStyle(hh).maxHeight),
                    xh = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    Vh = Number.isFinite(Bh) ? Bh : Math.min(22 * xh, .4 * window.innerHeight);
                  return {
                    floor: bh.top + Vh,
                    right: bh.right
                  }
                }() : null,
                Rh = Vh.getBoundingClientRect().top,
                nh = Bh => {
                  const xh = hh - lW.i - Bh * wW.c,
                    Vh = null !== Zh && Zh.right > xh ? Zh.floor : -1 / 0,
                    kh = Math.ceil(Math.max(bh.top + (bh.height - Bh * (1 - lW.f)) / 2, Vh) - Rh);
                  return {
                    top: kh,
                    height: Math.min(Bh, Math.floor((bh.bottom - Rh - kh) / (1 - lW.f)))
                  }
                },
                oh = (0, lW.m)(hh - xh, bh.height);
              if (0 === oh) return void Oh(SW);
              const Wh = bh.top + (bh.height - oh * (1 - lW.f)) / 2,
                Th = null !== Zh && Zh.floor > Wh ? bh.bottom : Wh + oh * (1 - lW.f);
              let Hh = xh;
              for (const Bh of document.querySelectorAll(IW)) {
                const bh = Bh.getBoundingClientRect();
                bh.width > 0 && bh.height > 0 && bh.left < hh && bh.top < Th && bh.bottom > Wh && "visible" === getComputedStyle(Bh).visibility && (Hh = Math.max(Hh, bh.right))
              }
              const th = (0, lW.m)(hh - Hh, bh.height);
              let fh = nh(th);
              if (null !== Zh) {
                const bh = nh(Math.min(th, Math.floor((hh - lW.i - Zh.right) / wW.c)));
                fh = bh.height >= fh.height ? bh : fh
              }
              Oh(fh.height < lW.j ? SW : fh)
            };
            let Rh = null;
            const nh = () => {
                Rh ??= (0, mW.h)((() => {
                  Rh = null, Zh()
                }), {
                  timeoutMs: 1e3
                })
              },
              oh = bh ? Zh : nh,
              Wh = new ResizeObserver(oh);
            Wh.observe(Vh), Wh.observe(kh), Wh.observe(vh);
            for (const hh of document.querySelectorAll(JW)) Wh.observe(hh);
            const Th = document.querySelector(".TopLeftElements");
            bh && Bh && null !== Th && Wh.observe(Th);
            const Hh = new MutationObserver(oh),
              th = document.querySelector(".InGameUi");
            return null !== th && Hh.observe(th, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var hh;
              Wh.disconnect(), Hh.disconnect(), null === (hh = Rh) || void 0 === hh || hh()
            }
          }), [hh, bh, Bh, Oh]), xh
        }(Bh, bh, !xh),
        Zh = Vh > 0,
        Rh = bh && Zh,
        [nh, Wh] = (0, kh.useState)((() => (0, lW.k)(NW(Hh.gameBridge.latest("inventory").player)))),
        {
          rig: Th,
          warmed: th,
          wornNow: Xh
        } = function(hh, bh, Bh, xh) {
          var Vh;
          const Oh = (0, kh.useRef)(null),
            [vh, Zh] = (0, kh.useState)(!1),
            [Rh, nh] = (0, kh.useState)(!1),
            oh = (0, fh.m)(),
            {
              userContext: Wh
            } = (0, GV.e)(),
            Th = (0, Ph.j)("players", (hh => {
              var bh, Bh;
              const xh = null === hh.localId ? null : null !== (bh = null === (Bh = hh.byId[hh.localId]) || void 0 === Bh ? void 0 : Bh.cosmetics) && void 0 !== bh ? bh : null;
              return null === xh ? null : JSON.stringify(xh)
            })),
            th = (0, kh.useMemo)((() => ({
              ...null === Th ? Wh.getPlayerCosmetics() : JSON.parse(Th),
              ...CW.wear
            })), [Th, Wh]),
            Xh = (0, kh.useRef)(th),
            Kh = (0, kh.useRef)(new Map),
            mh = (0, kh.useCallback)((() => {
              const hh = Oh.current;
              if (null !== hh)
                for (const Bh of GR.y) {
                  var bh;
                  const xh = null !== (bh = Xh.current[Bh]) && void 0 !== bh ? bh : (0, fW.c)(Bh);
                  Kh.current.get(Bh) !== xh && (Kh.current.set(Bh, xh), hh.setCosmetic(Bh, xh))
                }
            }), []);
          (0, kh.useEffect)((() => {
            if (!Rh && Bh) {
              if (!bh) return oh.whenShown((() => function(hh) {
                let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iW.c,
                  xh = 0,
                  Vh = 0;
                const kh = () => {
                  const Oh = Bh();
                  null !== Oh ? (Vh ||= performance.now() + 9e4, xh = Oh ? xh + 1 : 0, xh >= 4 || performance.now() >= Vh ? hh() : bh = setTimeout(kh, 500)) : 0 === Vh && hh()
                };
                return bh = setTimeout(kh, 6e3), () => {
                  clearTimeout(bh)
                }
              }((() => {
                nh(!0)
              }))));
              nh(!0)
            }
          }), [Rh, Bh, bh, oh]), (0, kh.useEffect)((() => {
            const bh = hh.current;
            if (!Rh || null === bh) return;
            const Bh = XW.i.openCharacter(bh, "player");
            Oh.current = Bh, Bh.setStill(!0), Kh.current.clear(), mh(), Bh.setArmour(NW(Hh.gameBridge.latest("inventory").player));
            const xh = (0, KW.s)();
            let Vh = !1;
            const kh = Bh.ready.then((() => {
              if (!Vh) return Promise.all(GR.y.map((hh => Bh.untilDrawn(hh))))
            })).then((() => {
              var hh;
              return Vh || null === (hh = Bh.untilShown) || void 0 === hh ? void 0 : hh.call(Bh)
            }));
            let vh;
            const nh = new Promise((hh => {
              vh = setTimeout(hh, 1e4)
            }));
            return Promise.race([kh, nh]).catch((hh => {
              console.warn("[inventory-character] the character couldn't draw", hh)
            })).finally((() => {
              xh(), Vh || Zh(!0)
            })), () => {
              Vh = !0, clearTimeout(vh), xh(), Oh.current = null, Bh.close()
            }
          }), [Rh, hh, mh]), (0, kh.useEffect)((() => {
            Xh.current = th;
            const hh = Oh.current;
            if (null === hh) return;
            if (mh(), !bh) return void hh.setParked(vh);
            let Bh = requestAnimationFrame((() => {
              Bh = requestAnimationFrame((() => {
                hh.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Bh)
            }
          }), [bh, vh, th, mh]);
          const wh = null !== (Vh = CW.fps) && void 0 !== Vh ? Vh : lW.e,
            lh = "still" === wh ? null : wh,
            Ch = (0, lW.q)(xh, (0, lW.t)(th), null === lh),
            ih = "still" !== Ch;
          return (0, kh.useEffect)((() => {
            const hh = Oh.current;
            if (!Rh || null === hh || !ih || null === lh) return;
            hh.setStill(!1);
            const Bh = bh && lh > 0 ? (0, KW.s)(lh, {
              costAware: CW.costAware
            }) : void 0;
            return () => {
              null === Bh || void 0 === Bh || Bh(), hh.setStill(!0)
            }
          }), [Rh, bh, ih, lh]), pW(Rh && bh, Ch), (0, kh.useEffect)((() => {
            const bh = hh.current;
            if (!Rh || null === bh) return;
            const Bh = new ResizeObserver((hh => {
              let [bh] = hh;
              const {
                width: Bh,
                height: xh
              } = bh.contentRect;
              var Vh;
              Bh > 0 && xh > 0 && (null === (Vh = Oh.current) || void 0 === Vh || Vh.resize(Bh, xh))
            }));
            return Bh.observe(bh), () => {
              Bh.disconnect()
            }
          }), [Rh, hh]), {
            rig: Oh,
            warmed: vh,
            wornNow: th
          }
        }(Bh, Rh, Zh, nh),
        Kh = Rh && !th;
      (0, Ph.e)("inventory", (hh => {
        var bh;
        let {
          player: Bh
        } = hh;
        const xh = NW(Bh);
        null === (bh = Th.current) || void 0 === bh || bh.setArmour(xh), Wh((0, lW.k)(xh))
      }));
      const wh = Math.round(Vh * wW.c);
      return (0, oh.jsx)("div", {
        ref: Bh,
        className: vh()("InventoryCharacter", {
          InventoryCharacterHidden: !Rh,
          InventoryCharacterLoading: Kh
        }),
        style: {
          height: Vh,
          width: wh,
          right: `calc(100% + ${lW.i}px)`,
          top: Oh
        },
        "aria-hidden": !0,
        children: Kh && (0, oh.jsx)(dW.h, {
          outfit: Xh
        })
      })
    }

    function NW(hh) {
      var bh;
      return null !== (bh = function(hh) {
        const bh = CW.armour;
        return null === bh ? null : Uint32Array.from(Co.d, (Bh => {
          const xh = hh(`${bh.material} ${Bh}`);
          return void 0 === xh ? 0 : xh | bh.tier << 16
        }))
      }(HO.b)) && void 0 !== bh ? bh : (0, lW.l)(hh, HO.b)
    }
    const gW = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      FW = gW || "beside" === kZ.d.inventory_character_v1;
    const sW = (0, kh.memo)((function(hh) {
      var bh;
      let {
        show: Bh,
        onOpen: xh,
        onClose: Vh,
        variation: Oh
      } = hh;
      const Zh = (0, kh.useRef)(null),
        nh = (0, kh.useRef)(null),
        {
          adsDue: Wh,
          showAds: Th
        } = function(hh) {
          const [bh, Bh] = (0, kh.useState)(!0), [xh, Vh] = (0, kh.useState)(!1), Oh = (0, kh.useRef)(null), vh = (0, kh.useRef)(null), Zh = (0, wh.h)("_shield"), Rh = (0, kh.useRef)(null), nh = (0, wh.h)("_health"), oh = (0, kh.useRef)(null);

          function Wh(hh) {
            const bh = Date.now() + hh;
            bh < vh.current || (Bh(!1), clearTimeout(Oh.current), vh.current = bh, Oh.current = setTimeout((() => {
              Bh(!0)
            }), hh))
          }
          return (0, kh.useEffect)((() => {
            Wh(xn);
            const hh = bn.b.subscribe("requestingPlayVideoAd", (() => {
              Wh(xn)
            }));
            return () => {
              clearTimeout(Oh.current), bn.b.unsubscribe(hh)
            }
          }), []), (0, kh.useEffect)((() => {
            (Rh.current > Zh || oh.current > nh) && Wh(6e4), Rh.current = Zh, oh.current = nh
          }), [Zh, nh]), (0, kh.useEffect)((() => {
            let bh = null;
            return hh ? bh = setTimeout((() => {
              Vh(!0)
            }), 250) : Vh(!1), () => {
              clearTimeout(bh)
            }
          }), [hh]), {
            adsDue: bh,
            showAds: bh && xh
          }
        }(Bh),
        {
          hideAds: th
        } = (0, mh.m)(["hideAds"]),
        {
          onFit: Xh,
          onFilled: Kh,
          waitsForCards: lh
        } = function(hh, bh) {
          const [Bh, xh] = (0, kh.useState)(null), [Vh, Oh] = (0, kh.useState)(!1), [vh, Zh] = (0, kh.useState)(Zn), [Rh, nh] = (0, kh.useState)("none"), oh = (0, vn.m)(), Wh = (0, On.c)("top"), Th = null === Bh ? 1 / 0 : (window.innerWidth - Bh.width) / 2 - Wh.width / 2 * (0, ph.getRemInPx)(), Hh = oh > Th, th = Th < 38 * (0, ph.getRemInPx)(), fh = Hh && "under" !== Rh, Xh = bh && !fh && null !== Bh;
          (0, kh.useLayoutEffect)((() => {
            if (!Xh) return;
            const hh = () => {
              Zn = Vh, Zh(Vh)
            };
            if (Vh) return void hh();
            const bh = setTimeout(hh, Vn.d);
            return () => {
              clearTimeout(bh)
            }
          }), [Xh, Vh]);
          const Kh = hh && vh && null !== Bh;
          (0, kh.useLayoutEffect)((() => {
            0 === oh ? nh(Kh ? th ? "under" : "beside" : "none") : Kh && !Hh && nh((hh => "none" === hh ? "beside" : hh))
          }), [oh, Hh, th, Kh]);
          const mh = "none" !== Rh;
          (0, kh.useLayoutEffect)((() => ((0, vn.c)(mh), () => {
            (0, vn.c)(!1)
          })), [mh]);
          const wh = (0, kn.usePurchasesAllowed)(),
            lh = null !== Bh && mh ? `calc(${Bh.height}px + ${Wh.height+(wh?1.6:0)}rem)` : null;
          return (0, dB.b)("InventoryAdUnderToasts", null !== lh && "under" === Rh), (0, kh.useLayoutEffect)((() => {
            if (null === lh) return;
            const hh = document.documentElement.style;
            return hh.setProperty("--inventory-ad-height", lh), () => {
              hh.removeProperty("--inventory-ad-height")
            }
          }), [lh]), {
            onFit: xh,
            onFilled: Oh,
            waitsForCards: fh
          }
        }(Bh && Wh && !th, Bh && Th && !th);
      (0, Rh.i)(AR.b, null);
      const Ch = (0, AR.i)(),
        ih = Ch.some((hh => hh.panel)),
        {
          userContext: Yh
        } = (0, GV.e)(),
        Qh = (0, Ph.j)("inventory", (hh => {
          const bh = hh.chest;
          return null !== bh && (to(bh.numSlots) || mo(bh, Yh.whamm))
        })),
        Lh = (0, tW.e)(Bh),
        dh = (0, uR.e)(Bh && Lh),
        Ih = (0, tW.e)(Bh);
      (0, kh.useEffect)((() => {
        Bh && (gW || (0, kZ.h)("inventory_character_v1"))
      }), [Bh]);
      const [Jh, Sh] = (0, kh.useState)([]), ah = (0, kh.useCallback)((hh => {
        Sh((bh => bh.filter((bh => bh.id !== hh))))
      }), []), Nh = (0, kh.useRef)(null), gh = (0, kh.useRef)(0), Fh = (0, kh.useCallback)((() => {
        Nh.current && (gh.current = Nh.current.scrollTop), Vh()
      }), [Vh]), sh = (0, jh.j)(), qh = (0, wh.h)("inventoryItemsMoveable") && !sh, zh = (0, wh.h)("canCraft"), {
        clientEscMenuOptions: ch
      } = (0, mh.m)(["clientEscMenuOptions"]), Dh = (0, kh.useRef)(null);
      Dh.current || (Dh.current = new vW(Hh.gameBridge.latest("inventory").player));
      const Gh = Dh.current,
        {
          draggedDomRef: yh,
          draggedInfoRef: Ah,
          specialItemRef: Mh,
          hoverInfoDomRef: Eh,
          longHoldSplitInfoRef: uh,
          currHoveredIdx: hb,
          currHoveredDisplayInfo: bb,
          displayDraggedItemName: Bb,
          forceRerenderIfVisible: xb,
          removeDraggedInfoRef: Vb,
          checkDraggedItemConsistencyWithInven: kb,
          refreshDraggedAttributes: vb,
          swapSlots: Rb,
          getPointerDownForIdx: nb,
          getPointerUpForIdx: ob,
          getSetHovering: Wb,
          setCurrHoveredDisplayInfo: Tb,
          moveFollowerTo: Hb
        } = OW({
          show: Bh,
          close: Fh,
          canCraft: zh,
          variation: Oh,
          inventoryItemsMoveable: qh,
          setCraftFlyAnims: Sh
        });
      (0, kh.useEffect)((() => {
        const hh = !Bh && null !== Hh.gameBridge.latest("inventory").chest;
        if (hh && Hh.gameBridge.send("closeChest", null), Bh || (Gh.clearMarks(), Wb(null)(!1)), hh) {
          hn.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Bh]), (0, Ph.e)("chestToggled", (hh => {
        if (hh ? xh() : Bh && Fh(), hh) {
          hn.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const tb = (0, fh.m)(),
        fb = (0, kh.useRef)(!1);
      (0, Ph.e)("inventory", (hh => {
        let {
          player: bh
        } = hh;
        const xh = (0, jh.b)();
        var Vh, kh, Oh;
        (xh && !fb.current && Gh.clearMarks(), Gh.update(bh, !Bh && tb.shown && !xh && !fb.current), fb.current = xh, Mh.current) && (Mh.current = (kh = Mh.current, Oh = null !== (Vh = bh[Mh.current.idx]) && void 0 !== Vh ? Vh : null, co(kh, Oh) ? (kh.attributes = Oh.attributes, null !== Oh.amount && kh.amount > Oh.amount && (kh.amount = Oh.amount), kh) : null));
        vb(), null !== hb && Wb(hb)(!0), xb()
      })), (0, kh.useEffect)((() => (Hh.gameBridge.send("setInventoryOpen", Bh), () => {
        Hh.gameBridge.send("setInventoryOpen", !1)
      })), [Bh]);
      const Xb = (hh, bh) => {
        if (sh) return;
        if (hh === rh) return void(hh => {
          const bh = Mh.current;
          if (!bh || null === (0, Uh.h)(Hh.gameBridge.latest("inventory"), bh.idx)) return;
          const Bh = hh ? Math.max(bh.amount, 1) : 1,
            xh = bh.amount - Bh;
          if (!Hh.gameBridge.send("removeInventoryItem", {
              slot: bh.idx,
              amount: Bh,
              drop: !0
            })) return;
          const Vh = Mh.current;
          Vh && (Vh.amount = Math.min(Vh.amount, xh), Vh.amount <= 0 && (Mh.current = null)), xb()
        })(bh);
        const Bh = Hh.gameBridge.latest("inventory");
        if (null !== hh && !qh && (0, Uh.i)(Bh, hh)) return;
        const xh = null === hh ? null : (0, Uh.h)(Bh, hh);
        if (null !== xh) {
          var Vh, kh, Oh;
          const Bh = bh && null !== (Vh = xh.amount) && void 0 !== Vh ? Vh : 1;
          Hh.gameBridge.send("removeInventoryItem", {
            slot: hh,
            amount: Bh,
            drop: !0
          }), hh === (null === (kh = Ah.current) || void 0 === kh ? void 0 : kh.idx) && (Ah.current.amount -= Bh, Ah.current.amount <= 0 && Vb(), xb()), hh === (null === (Oh = Mh.current) || void 0 === Oh ? void 0 : Oh.idx) && (Mh.current = null, xb())
        }
      };
      (0, Ph.e)("inventoryDropRequested", (hh => {
        Bh && hb !== rh && Xb(hb, hh)
      }));
      const Kb = (hh, bh) => {
        if (!qh) return;
        let Bh = bh;
        if (bh === rh) {
          if (!Mh.current) return;
          Bh = Mh.current.idx
        }
        const xh = Rb(hh, Bh);
        if (xh && Ah.current && (Ah.current.idx === Bh ? Ah.current.idx = hh : Ah.current.idx === hh && (Ah.current.idx = Bh)), xh && bh === rh) {
          const hh = (0, Uh.h)(Hh.gameBridge.latest("inventory"), Bh);
          Mh.current = hh ? {
            idx: Bh,
            name: hh.name,
            attributes: hh.attributes,
            amount: (0, Uh.c)(hh)
          } : null
        }
        xb()
      };
      (0, Ph.e)("numberKeyPressed", (hh => {
        null !== hb && Bh && Kb(hh - 1, hb)
      })), (0, kh.useEffect)((() => {
        Bh || (Mh.current = null, Vb(), Tb(null))
      }), [Bh, Vb, Tb, Mh]), (0, kh.useEffect)((() => {
        sh && (Mh.current = null, Vb())
      }), [sh, Vb, Mh]);
      const mb = Mh.current;
      (0, kh.useEffect)((() => {
        hb === rh && Wb(rh)(!0)
      }), [mb, hb, Wb]);
      const wb = () => {
        kb(), vb(), xb()
      };
      (0, Ph.e)("chestRefreshed", wb), (0, Ph.e)("inventorySynced", wb);
      const [lb, Cb] = (0, kh.useState)(new Map), ib = null !== (bh = lb.get(Oh)) && void 0 !== bh ? bh : null, Yb = (hh, bh) => {
        Cb((Bh => {
          const xh = Bh.get(hh);
          return xh && xh.name === bh.name && xh.sZ === bh.sZ ? Bh : new Map(Bh).set(hh, bh)
        }))
      };
      (0, Rh.h)("craftingRecipesEdited", (() => {
        xb()
      })), (0, Rh.h)(sn.d, (hh => {
        let {
          variation: bh,
          itemName: Bh
        } = hh;
        Yb(bh, {
          name: Bh,
          sZ: 0
        })
      }));
      const [Qb, Lb] = (0, kh.useState)(null), [pb, db] = (0, kh.useState)(null);
      (0, Ph.e)("enchantingTableOpened", (hh => {
        let {
          position: bh,
          blockName: Bh
        } = hh;
        Lb(bh), db(Bh)
      }));
      const [Ib, Jb] = (0, kh.useState)(""), [Sb, ab] = (0, kh.useState)(null);
      (0, kh.useEffect)((() => {
        Bh && Nh.current && (Nh.current.scrollTop = gh.current)
      }), [Bh]);
      return HW({
        show: Bh,
        itemsMoveable: qh,
        draggedInfoRef: Ah,
        specialItemRef: Mh
      }), RW({
        show: Bh,
        close: Fh,
        draggedInfoRef: Ah,
        specialItemRef: Mh,
        getPointerDownForIdx: nb,
        getPointerUpForIdx: ob,
        getSetHovering: Wb,
        moveFollowerTo: Hb,
        removeDraggedInfoRef: Vb,
        dropFromIdx: Xb,
        swapWithHotbar: Kb
      }), (0, kh.useEffect)((() => {
        Fb({
          draggedInfo: Ah.current,
          specialItemInfo: Mh.current,
          setHovered: Wb,
          pointerDown: nb,
          pointerUp: ob,
          variation: zh ? Oh : void 0,
          craftFlyAnims: Jh
        })
      })), (0, kh.useEffect)((() => sb), []), (0, oh.jsxs)(IV.d, {
        show: Bh,
        style: {
          touchAction: Bh ? "none" : void 0
        },
        children: [Ah.current && (0, oh.jsx)(Rn, {
          draggedInfo: Ah.current,
          toAddRef: yh
        }), Ah.current && Bb && (0, oh.jsx)(nn, {
          className: "DraggedInvenItemName",
          displayInfo: kW(Ah.current),
          domRef: null
        }), !Ah.current && bb && (0, oh.jsx)(nn, {
          displayInfo: bb,
          domRef: Eh
        }), uh.current && Ah.current && (0, oh.jsx)(Wn, {
          info: uh.current,
          draggedInfo: Ah.current
        }), Jh.map((hh => (0, oh.jsx)(Zb, {
          anim: hh,
          onComplete: ah
        }, hh.id))), (0, oh.jsx)(iV.c, {
          show: Bh,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: Fh,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: nb(-1),
          pointerUp: ob(-1),
          doGameplayStartStopOnShow: !0
        }), Lh && (0, oh.jsxs)("div", {
          ref: dh,
          className: "EntireInventoryWrapper",
          children: [(0, oh.jsx)("div", {
            ref: Zh,
            className: "InventoryAdOuter",
            children: (0, uV.k)() && (0, oh.jsx)(LV.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Zh
              },
              verticalAlign: "start",
              showing: Bh && Th && !lh,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: Xh,
              onFilled: Kh
            })
          }), (0, oh.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, oh.jsxs)("div", {
              className: vh()("Inventory", {
                WithGameButtons: Ch.length > 0,
                WithPanelButtons: ih,
                WideChestOpen: Qh
              }),
              children: [(0, oh.jsx)("div", {
                className: "InventoryFiller"
              }), (0, oh.jsx)(ER, {
                show: Bh,
                buttons: Ch
              }), (0, oh.jsxs)("div", {
                className: "InvenBody",
                children: [(0, oh.jsx)(wo, {
                  variation: Oh,
                  canCraft: zh,
                  show: Bh,
                  creativeMounted: Ih,
                  specialItemRef: Mh,
                  draggedInfo: Ah.current,
                  getSetHovering: Wb,
                  getPointerDownForIdx: nb,
                  getPointerUpForIdx: ob,
                  enchantingTablePosition: Qb,
                  enchantingTableBlockName: pb,
                  selectedCraftable: ib,
                  dispatchSelectedCraftable: hh => {
                    Yb(Oh, hh)
                  },
                  creativeScrollDiv: Nh,
                  creativeSearchVal: Ib,
                  setCreativeSearchVal: Jb,
                  creativeCategory: Sb,
                  setCreativeCategory: ab,
                  onCraft: function(hh, bh) {
                    let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (kb(), (hh || Bh.length > 0) && Sh((bh => {
                        const xh = [...bh],
                          Vh = bh.filter((hh => "ingredient" === hh.kind)).length;
                        for (const hh of Bh.slice(0, Math.max(0, 24 - Vh))) xh.push({
                          id: Ob(),
                          ...hh,
                          to: hh.to
                        });
                        return hh && xh.push({
                          id: Ob(),
                          ...hh,
                          to: (0, Uh.d)(hh.LZ)
                        }), xh
                      })), null !== bh && qh) {
                      var xh;
                      const hh = Hh.gameBridge.latest("inventory");
                      (0, eh.ib)(null === (xh = (0, Uh.h)(hh, bh)) || void 0 === xh ? void 0 : xh.name) ? nb(bh)({
                        button: 0,
                        shiftKey: !0
                      }): Rb(bh, hh.selectedSlot)
                    }
                  }
                }), (0, oh.jsx)(Io, {
                  draggedInfo: Ah.current,
                  specialItemInfo: Mh.current,
                  craftFlyAnims: Jh,
                  getSetHovering: Wb,
                  getPointerDownForIdx: nb,
                  getPointerUpForIdx: ob,
                  variation: Oh,
                  canCraft: zh,
                  isNewSlot: hh => ch.showNewItemIndicator && Gh.isNew(hh)
                })]
              }), FW && (0, oh.jsx)(aW, {
                show: Bh && !sh
              })]
            }), (0, oh.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, oh.jsx)("div", {
                ref: nh,
                className: "InventoryAd",
                children: (0, oh.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var qW = Bh(1901);
    const zW = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        onOpen: Bh,
        onClose: xh
      } = hh;
      const Vh = (0, kh.useRef)(0),
        Oh = () => (0, qW.f)() && !(0, qW.m)() && Vh.current <= 2;
      bh = Oh() && bh;
      const vh = () => {
        Vh.current++, xh()
      };
      (0, Rh.h)("ctrlCrouchWithoutFullscreen", (() => {
        Oh() && Bh()
      })), (0, Rh.h)("displaymodeFullscreenChange", (hh => {
        bh && hh && vh()
      }));
      const Zh = "crazygames" === FV.siteUsed;
      return (0, oh.jsx)(iV.c, {
        close: vh,
        escDoesExit: !0,
        show: bh,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, oh.jsxs)(QV.c, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, oh.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Zh && (0, oh.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, oh.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, oh.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Zh && (0, oh.jsx)(pV.l, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, qW.s)(), vh()
              },
              children: (0, oh.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, oh.jsx)(pV.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                vh()
              },
              children: (0, oh.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var cW = Bh(3742),
      DW = Bh(3761),
      jW = Bh(3277),
      eW = Bh(3812),
      GW = Bh(3726),
      yW = Bh(3735);

    function PW(hh, bh) {
      return (0, eW.i)(!0, hh, bh) ? () => {
        !async function(hh) {
          await jW.d.refresh();
          const {
            data: bh,
            failed: Bh
          } = jW.d.getState();
          if (null === bh || Bh) return;
          const xh = jW.d.getExclusion(hh);
          if ("blocked" === xh) return;
          const Vh = null === xh;
          gx.NotificationProvider.showCustomPopup({
            body: bh => {
              const Bh = Bh => ({
                text: GW.k[Bh].text,
                onClick: () => {
                  bh(), (0, yW.f)(Bh, hh, null)
                }
              });
              return (0, oh.jsx)(uv.l, {
                title: Vh ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: hh
                  }
                },
                secondary: Vh ? Bh("ignore") : void 0,
                confirm: Bh("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: bh
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(hh)
      } : null
    }
    Bh(3751);
    const rW = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        onOpen: Bh,
        onClose: xh
      } = hh;
      const [Vh, Oh] = (0, kh.useState)(""), [vh, Zh] = (0, kh.useState)(""), [nh, Wh] = (0, kh.useState)(null), [Th, th] = (0, kh.useState)(null), fh = (0, Ph.m)("hiddenPlayerNames"), Xh = {
        kind: "worldCodeLine",
        onSubmit: (hh, bh) => {
          xh(), Hh.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Th,
            policy: hh,
            details: bh
          })
        }
      }, Kh = {
        kind: "player",
        shownPlayerName: (0, AZ.f)(Vh, fh),
        onSubmit: (hh, bh) => {
          xh(), (0, DW.e)({
            playerId: vh,
            playerName: Vh,
            chatMsgId: Th,
            policyId: hh,
            details: bh,
            onAccepted: PW(Vh, fh)
          })
        }
      };
      return (0, Rh.h)("OpenReportMenu", (hh => {
        let {
          playerEId: bh,
          playerName: xh,
          kv: Vh,
          serverChatMsgId: kh
        } = hh;
        Zh(bh), Oh(xh), Wh(Vh), th(kh), Bh()
      })), (0, oh.jsx)(iV.c, {
        show: bh,
        close: xh,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, oh.jsx)(QV.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: bh && (0, oh.jsx)(cW.c, {
            reported: null === vh ? Xh : Kh,
            chatMessage: nh,
            inGame: !0,
            onCancel: xh
          })
        })
      })
    }));
    var UW = Bh(3821),
      AW = Bh(42485),
      MW = Bh(5993),
      EW = Bh(3747);
    const uW = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      hT = (0, kh.memo)((function(hh) {
        var bh, Bh;
        let {
          show: xh,
          onOpen: Vh,
          onClose: Oh
        } = hh;
        const {
          t: vh
        } = (0, Ch.D)(), [Zh, nh] = (0, kh.useState)(null), [Wh, Th] = (0, kh.useState)(0), [th, fh] = (0, kh.useState)(null);
        (0, Rh.h)("OpenDiscordReportBox", (hh => {
          let {
            playerId: bh,
            policyId: Bh
          } = hh;
          Hh.gameBridge.send("requestDiscordReportKey", bh), fh((0, UW.e)(Bh)), nh(null), Th(0), Vh()
        })), (0, Rh.h)("setDiscordReportKey", nh);
        const Xh = xh && null === Zh;
        (0, kh.useEffect)((() => {
          if (!Xh) return;
          const hh = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), nh({
              kV: null,
              OV: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(hh)
          }
        }), [Xh]);
        const Kh = null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.kV) && void 0 !== bh ? bh : null,
          mh = null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.OV) && void 0 !== Bh ? Bh : null;
        return (0, oh.jsx)(iV.c, {
          show: xh,
          close: Oh,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, oh.jsx)(QV.c, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, oh.jsxs)(uv.l, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === mh ? "report:discordReportDescription" : void 0,
              confirm: null === mh ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(AW.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === mh ? "general:cancel" : "general:ok",
                onClick: Oh
              },
              padStartsOn: "cancel",
              children: [null !== mh && (0, oh.jsx)(EW.e, {
                children: vh(uW[mh])
              }), null === mh && (0, oh.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, oh.jsx)(QV.c, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== Kh && void 0 !== Kh ? Kh : vh("report:loadingReportKey")
                }), (0, oh.jsx)(pV.c, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, MW.j)(Kh).then((() => {
                      Th(Date.now())
                    }), (hh => {
                      console.error("Failed to copy report key:", hh)
                    }))
                  },
                  disabled: Date.now() - Wh < 1e3 || !Kh,
                  children: Date.now() - Wh < 1e3 ? vh("general:copied") : vh("general:copy")
                })]
              }), null === mh && null !== th && (0, oh.jsx)(EW.e, {
                children: vh(th.translationKey, th.params)
              })]
            })
          })
        })
      })),
      bT = {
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
      BT = (0, kh.memo)((function(hh) {
        let {
          show: bh,
          onOpen: Bh,
          onClose: xh
        } = hh;
        const [Vh, Oh] = (0, kh.useState)(null), vh = (0, kh.useRef)(0), Zh = (0, kh.useRef)(null), {
          t: nh
        } = (0, Ch.D)();
        (0, Rh.h)("EditCustomLobbyBlock", (hh => {
          let {
            pos: bh
          } = hh;
          Oh(bh), null !== bh && Bh(), Zh.current.scrollTo(0, vh.current)
        }));
        const Wh = hh => {
          Hh.gameBridge.send("setCustomLobbyBlock", {
            pos: Vh,
            blockName: hh
          }), xh()
        };
        return (0, oh.jsx)(iV.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: xh,
          escDoesExit: !0,
          show: bh,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, oh.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Zh,
            onScroll: () => {
              vh.current = Zh.current.scrollTop
            },
            children: (0, oh.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(bT).map((hh => {
                let [bh, Bh] = hh;
                return (0, oh.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, oh.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: nh(bh)
                  }), (0, oh.jsx)(QV.c, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Bh).map((hh => {
                      let [bh, {
                        tooltip: Bh,
                        blocks: xh
                      }] = hh;
                      return (0, oh.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, oh.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [nh(bh), (0, oh.jsx)(GZ.b, {
                            hoverInfo: nh(Bh),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, oh.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: xh.map((hh => (0, oh.jsx)(xT, {
                            blockName: hh,
                            selectBlock: Wh
                          }, hh)))
                        })]
                      }, bh)
                    }))
                  })]
                }, bh)
              }))
            })
          })
        })
      })),
      xT = (0, kh.memo)((function(hh) {
        var bh;
        let {
          blockName: Bh,
          selectBlock: xh
        } = hh;
        const Vh = (0, HO.b)(Bh),
          kh = null !== (bh = void 0 === Vh ? void 0 : (0, tO.displayNameOf)(Vh)) && void 0 !== bh ? bh : Bh,
          Oh = void 0 === Vh ? void 0 : (0, tO.descriptionOf)(Vh);
        return (0, oh.jsx)(GZ.f, {
          tooltipInner: (0, oh.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, oh.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, oh.jsx)(nh.c, {
                text: kh
              })
            }), Oh && (0, oh.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, oh.jsx)(nh.c, {
                text: Oh
              })
            })]
          }),
          children: (0, oh.jsx)(QV.c, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => xh(Bh),
            children: (0, oh.jsx)(ah.e, {
              itemName: Bh,
              amount: 1
            })
          })
        }, Bh)
      }));
    var VT = Bh(4603);

    function kT() {
      const hh = (0, Ph.m)("itemInfo");
      return (0, kh.useMemo)((() => function(hh) {
        return {
          getDefaultItemStat(bh, Bh) {
            var xh;
            const Vh = hh[bh];
            return "description" === Bh ? null === Vh || void 0 === Vh ? void 0 : Vh.description : null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.displayName) && void 0 !== xh ? xh : bh
          }
        }
      }(hh)), [hh])
    }
    const OT = (0, kh.memo)((function(hh) {
        var bh, Bh, xh, Vh, Oh, Zh, nh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh, ih, Yh, Qh, Lh, ph, dh;
        let {
          togglePointerLock: Ih,
          show: Jh,
          onOpen: Sh,
          onClose: Nh
        } = hh;
        const {
          t: Fh
        } = (0, Ch.D)(), sh = kT(), zh = (0, kh.useRef)(null), ch = (0, kh.useRef)(VT.c.MobHungerLevel.Hungry), Dh = (0, kh.useRef)(null), jh = (0, qh.c)(), eh = (0, kh.useRef)(null), Gh = (0, kh.useRef)(null), yh = zh.current;
        (0, kh.useEffect)((() => {
          if (!Jh) return;
          const hh = XW.i.openPet(eh.current);
          return Gh.current = hh, () => {
            hh.close(), Gh.current = null
          }
        }), [Jh]), (0, kh.useEffect)((() => {
          Jh && yh && Gh.current.show(function(hh) {
            var bh;
            let {
              mobType: Bh,
              mobSettings: xh
            } = hh;
            return {
              mobType: Bh,
              variation: null !== (bh = xh.variation) && void 0 !== bh ? bh : "default",
              metaInfo: xh.metaInfo,
              tamed: !(0, ob.K)(xh.ownerDbId)
            }
          }(yh))
        }), [Jh, yh]), (0, zV.i)(Jh), (0, kh.useEffect)((() => {
          const hh = () => {
            var hh;
            const bh = (0, rV.C)(),
              Bh = null === (hh = zh.current) || void 0 === hh ? void 0 : hh.mobSettings.petInfo.lastFedAt,
              xh = VT.c.getMobHungerLevel(Bh, bh);
            if (xh !== ch.current && (ch.current = xh, jh()), Dh.current) {
              const hh = VT.c.getNextStateAt(Bh, bh);
              let xh = Math.floor((hh - bh) / 1e3),
                Vh = "";
              if (xh > 3600) {
                Vh += Math.floor(xh / 60 / 60).toString().padStart(2, "0"), Vh += ":", xh %= 3600
              }
              const kh = xh % 60;
              Vh += Math.floor(xh / 60).toString().padStart(2, "0"), Vh += ":", Vh += kh.toString().padStart(2, "0"), Dh.current.textContent = Vh
            }
          };
          hh();
          const bh = setInterval(hh, 250);
          return () => {
            clearInterval(bh)
          }
        }), [yh, jh]), (0, Rh.h)("showPetUi", (hh => {
          let {
            mobType: bh,
            mobSettings: Bh
          } = hh;
          zh.current = {
            mobType: bh,
            mobSettings: Bh
          }, Jh || Sh()
        }));
        const Ph = null === (bh = zh.current) || void 0 === bh ? void 0 : bh.mobSettings.health,
          rh = null === (Bh = zh.current) || void 0 === Bh ? void 0 : Bh.mobSettings.maxHealth,
          Uh = VT.c.getFriendshipLevelInfo(null !== (xh = null === (Vh = zh.current) || void 0 === Vh ? void 0 : Vh.mobSettings.petInfo.friendshipPoints) && void 0 !== xh ? xh : 0);
        return (0, oh.jsx)(iV.c, {
          className: "PetUIOuter",
          close: Nh,
          escDoesExit: !0,
          show: Jh,
          togglePointerLock: Ih,
          forcePointerUnlock: Jh,
          globallyUniqueKey: "PetUI",
          children: (0, oh.jsx)("div", {
            className: "PetUI",
            children: (0, oh.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, oh.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, oh.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (Oh = null === (Zh = zh.current) || void 0 === Zh ? void 0 : Zh.mobSettings.name) && void 0 !== Oh ? Oh : "Your Pet"
                }), (0, oh.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: eh
                })]
              }), (0, oh.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, ob.K)(null === (nh = zh.current) || void 0 === nh ? void 0 : nh.mobSettings.petInfo.friendshipPoints) && (0, oh.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, oh.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: Fh("mobAiPlugin:friendshipTitle")
                  }), (0, oh.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: VT.c.getIconsFromFriendshipPoints(null !== (Wh = zh.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Wh ? Wh : 0).map(((hh, bh) => (0, oh.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: hh,
                        amount: 1
                      })
                    }, bh)))
                  }), (0, oh.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, oh.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, oh.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Uh.totalPointsForNextLevel>0?Math.max(Uh.pointsIntoCurrentLevel/Uh.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, oh.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: VT.c.getFriendshipBarText(Uh)
                      })]
                    })
                  })]
                }), (0, oh.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, oh.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: Fh("mobAiPlugin:hungerTitle")
                  }), (0, oh.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: VT.c.hungerLevelIcons[ch.current].map(((hh, bh) => (0, oh.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: hh,
                        amount: 1
                      })
                    }, bh)))
                  }), (0, oh.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [Fh(VT.c.hungerLevelTranslations[ch.current].translationKey), ch.current !== VT.c.MobHungerLevel.Starving && !(0, ob.K)(null === (Th = zh.current) || void 0 === Th ? void 0 : Th.mobSettings.petInfo.lastFedAt) && (0, oh.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [Fh("mobAiPlugin:nextFeedIn", {
                        state: Fh(VT.c.hungerLevelTranslations[ch.current + 1].translationKey)
                      }), ":", " ", (0, oh.jsx)("span", {
                        ref: Dh
                      })]
                    })]
                  })]
                }), (0, oh.jsx)(GZ.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, oh.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Fh("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, oh.jsxs)("div", {
                    className: vh()("PetUIQuickStatsItem", {
                      Disabled: (0, ob.K)(Ph) || (0, ob.K)(rh)
                    }),
                    children: [(0, oh.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, oh.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, ob.K)(Ph) || (0, ob.K)(rh) ? "" : (0, oh.jsxs)(oh.Fragment, {
                        children: [Math.ceil(Ph), (0, oh.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(rh)]
                        })]
                      })
                    })]
                  })
                }), (0, oh.jsx)(GZ.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, oh.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Fh("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, oh.jsxs)("div", {
                    className: vh()("PetUIQuickStatsItem", {
                      Disabled: (0, ob.K)(null === (Hh = zh.current) || void 0 === Hh ? void 0 : Hh.mobSettings.attackDamage) || zh.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, oh.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, oh.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (th = zh.current) || void 0 === th ? void 0 : th.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, oh.jsx)(GZ.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, oh.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Fh("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, oh.jsxs)("div", {
                    className: vh()("PetUIQuickStatsItem", {
                      Disabled: (0, ob.K)(null === (fh = zh.current) || void 0 === fh ? void 0 : fh.mobSettings.secondaryAttackDamage) || zh.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, oh.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, oh.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Xh = zh.current) || void 0 === Xh ? void 0 : Xh.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, oh.jsx)(GZ.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, oh.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Fh("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, oh.jsxs)("div", {
                    className: vh()("PetUIQuickStatsItem", {
                      Disabled: (0, ob.K)(null === (Kh = zh.current) || void 0 === Kh ? void 0 : Kh.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, oh.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, oh.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (mh = null === (wh = zh.current) || void 0 === wh || null === (lh = wh.mobSettings.baseRunningSpeed) || void 0 === lh ? void 0 : lh.toFixed(2)) && void 0 !== mh ? mh : ""
                    })]
                  })
                }), (0, oh.jsx)(GZ.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, oh.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Fh("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, oh.jsxs)("div", {
                    className: vh()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (ih = zh.current) || void 0 === ih ? void 0 : ih.mobSettings.metaInfo)
                    }),
                    children: [(0, oh.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, oh.jsx)(ah.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, oh.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (Yh = zh.current) || void 0 === Yh ? void 0 : Yh.mobSettings.metaInfo) ? (0, oh.jsx)(gh.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, ob.K)(null === (Qh = zh.current) || void 0 === Qh ? void 0 : Qh.mobSettings.tameInfo) && (0, oh.jsxs)(oh.Fragment, {
                  children: [(0, oh.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, oh.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, oh.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, oh.jsx)(ZT, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: VT.c.feedTextColours[VT.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, oh.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, oh.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: zh.current.mobSettings.petInfo.superlikedFoodKnown ? (0, oh.jsx)(vT, {
                            food: zh.current.mobSettings.petInfo.superlikedFood
                          }) : (0, oh.jsx)(ZT, {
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
                    }), (0, oh.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, oh.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, oh.jsx)(ZT, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: VT.c.feedTextColours[VT.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, oh.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Lh = zh.current.mobSettings.tameInfo.likedFoods) || void 0 === Lh ? void 0 : Lh.filter((hh => !zh.current.mobSettings.petInfo.superlikedFoodKnown || hh !== zh.current.mobSettings.petInfo.superlikedFood)).map((hh => (0, oh.jsx)(vT, {
                          food: hh
                        }, hh)))
                      })]
                    }), (0, oh.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, oh.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, oh.jsx)(ZT, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: VT.c.feedTextColours[VT.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, oh.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ph = zh.current.mobSettings.tameInfo.neutralFoods) || void 0 === ph ? void 0 : ph.map((hh => (0, oh.jsx)(vT, {
                          food: hh
                        }, hh)))
                      })]
                    }), (0, oh.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, oh.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, oh.jsx)(ZT, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: VT.c.feedTextColours[VT.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, oh.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (dh = zh.current.mobSettings.tameInfo.dislikedFoods) || void 0 === dh ? void 0 : dh.map((hh => (0, oh.jsx)(vT, {
                          food: hh
                        }, hh)))
                      })]
                    })]
                  }), zh.current.mobSettings.tameInfo.levelUpBonuses && (0, oh.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: VT.c.MAX_LEVEL + 1
                    }).map(((hh, bh) => {
                      const Bh = bh;
                      if (0 === Bh) return null;
                      const xh = zh.current.mobSettings.tameInfo.levelUpBonuses[Bh],
                        Vh = VT.c.getBonusDisplayInfo(sh, zh.current.mobSettings, zh.current.mobType, xh);
                      return (0, oh.jsxs)("div", {
                        className: vh()("PetUIFeedDropContainer", {
                          Selected: Bh === VT.c.getFriendshipLevelInfo(zh.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, oh.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Bh
                          }).map(((hh, bh) => (0, oh.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, oh.jsx)(ah.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Bh}-${bh}`)))
                        }), (0, oh.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Vh && (0, oh.jsx)(ZT, {
                            icon: Vh.icon,
                            displayName: Vh.displayName,
                            description: Vh.description
                          })
                        })]
                      }, Bh)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      vT = (0, kh.memo)((function(hh) {
        let {
          food: bh,
          includeDescription: Bh = !1
        } = hh;
        const xh = kT(),
          Vh = xh.getDefaultItemStat(bh, "displayName"),
          kh = xh.getDefaultItemStat(bh, "description");
        return (0, oh.jsx)(ZT, {
          icon: bh,
          displayName: Vh,
          description: Bh ? kh : null
        })
      })),
      ZT = (0, kh.memo)((function(hh) {
        let {
          icon: bh,
          displayName: Bh,
          description: xh,
          tintColor: Vh,
          className: kh = "PetUIFoodItem"
        } = hh;
        return (0, oh.jsx)(GZ.f, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, oh.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, oh.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, oh.jsx)(nh.c, {
                text: Bh
              })
            }), xh && (0, oh.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, oh.jsx)(nh.c, {
                text: xh
              })
            })]
          }),
          children: (0, oh.jsx)("div", {
            className: kh,
            children: (0, oh.jsx)(ah.e, {
              itemName: bh,
              amount: 1,
              tintColor: Vh
            })
          })
        })
      }));
    var RT = Bh(42942);

    function nT(hh) {
      return "inventory" === hh
    }

    function oT(hh) {
      return () => {
        Rb.f.toggleDialog(hh)
      }
    }

    function WT() {
      Rb.f.closeDialog()
    }
    const TT = {
        cantCrouchIfNotFullscreen: oT("cantCrouchIfNotFullscreen"),
        makeReport: oT("makeReport"),
        makeDiscordReport: oT("makeDiscordReport"),
        editBook: oT("editBook"),
        editNameTag: oT("editNameTag"),
        inventory: () => {
          if (!Hh.gameBridge.latest("localPlayerAlive")) return void Hh.gameBridge.send("closeChest", null);
          const hh = Rb.f.topDialog();
          "inventory" === (null === hh || void 0 === hh ? void 0 : hh.menu) && null === hh.opt || Rb.f.toggleDialog("inventory")
        },
        writeOnBoard: oT("writeOnBoard"),
        codeEditor: oT("codeEditor"),
        customLobbyBlockEditor: oT("customLobbyBlockEditor"),
        ironChestPasskeyInput: oT("ironChestPasskeyInput"),
        petUi: oT("petUi")
      },
      HT = (0, kh.memo)((function() {
        var hh, bh;
        const Bh = (0, Rb.s)(),
          xh = null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.menu) && void 0 !== hh ? hh : null,
          Vh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.opt) && void 0 !== bh ? bh : null,
          Oh = (0, Ph.m)("fullInventory"),
          vh = (0, fh.m)();
        return (0, kh.useEffect)((() => vh.whenShown((() => Rb.f.registerDialogGate((hh => ! function(hh, bh) {
          return hh && "ironChestPasskeyInput" === bh
        }(!Hh.gameBridge.latest("localPlayerAlive"), hh)))))), [vh]), (0, Rh.h)("appManagerUpdated|menuStack", (hh => {
          const bh = (0, nb.G)(hh);
          null !== bh && (0, Vx.C)(Vx.f, {
            keepsMovement: nT(bh.menu)
          })
        })), (0, kh.useEffect)((() => {
          null === xh && (0, Vx.y)(Vx.f)
        }), [xh]), (0, Ph.e)("localPlayerAliveSet", (hh => {
          hh || function() {
            (0, pb.i)();
            const hh = Rb.f.topDialog();
            null !== hh && db.has(hh.menu) && Rb.f.closeDialog()
          }()
        })), (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(KV.i, {
            show: "clientGame" === xh
          }), (0, oh.jsx)(zW, {
            show: "cantCrouchIfNotFullscreen" === xh,
            onOpen: TT.cantCrouchIfNotFullscreen,
            onClose: WT
          }), (0, oh.jsx)(rW, {
            show: "makeReport" === xh,
            onOpen: TT.makeReport,
            onClose: WT
          }), (0, oh.jsx)(hT, {
            show: "makeDiscordReport" === xh,
            onOpen: TT.makeDiscordReport,
            onClose: WT
          }), (0, oh.jsx)(UR, {
            show: "editBook" === xh,
            onOpen: TT.editBook,
            onClose: WT
          }), (0, oh.jsx)(eR, {
            show: "editNameTag" === xh,
            onOpen: TT.editNameTag,
            onClose: WT
          }), Oh && (0, oh.jsx)(sW, {
            show: "inventory" === xh,
            onOpen: TT.inventory,
            onClose: WT,
            variation: "inventory" === xh ? Vh : null
          }), (0, oh.jsx)(lR, {
            show: "inviteLink" === xh,
            onClose: WT,
            option: "inviteLink" === xh ? Vh : null
          }), (0, oh.jsx)(FZ, {
            show: "retentionFeatures" === xh,
            onClose: WT
          }), (0, oh.jsx)(jR, {
            show: "writeOnBoard" === xh,
            onOpen: TT.writeOnBoard,
            onClose: WT
          }), (0, oh.jsx)(RT.CodeEditor, {
            show: "codeEditor" === xh,
            onOpen: TT.codeEditor,
            onClose: WT,
            isLobbyCode: !1
          }), (0, oh.jsx)(BT, {
            show: "customLobbyBlockEditor" === xh,
            onOpen: TT.customLobbyBlockEditor,
            onClose: WT
          }), (0, oh.jsx)(Hn, {
            show: "ironChestPasskeyInput" === xh,
            onOpen: TT.ironChestPasskeyInput,
            onClose: WT
          }), (0, oh.jsx)(OT, {
            togglePointerLock: !0,
            show: "petUi" === xh,
            onOpen: TT.petUi,
            onClose: WT
          })]
        })
      }));
    var tT = Bh(7055),
      fT = Bh(6226);
    var XT = Bh(6260);

    function KT(hh, bh) {
      (0, kh.useLayoutEffect)((() => {
        let bh, Bh;
        const xh = requestAnimationFrame((() => {
          Bh = setTimeout((() => {
            Bh = void 0;
            const xh = hh();
            bh = "function" === typeof xh ? xh : void 0
          }), 0)
        }));
        return () => {
          var hh;
          cancelAnimationFrame(xh), clearTimeout(Bh), null === (hh = bh) || void 0 === hh || hh()
        }
      }), bh)
    }

    function mT(hh, bh) {
      const Bh = Math.max(1, Math.round(hh));
      return {
        width: Math.max(1, Math.round(Bh * bh)),
        height: Bh,
        fontSizePx: Bh
      }
    }
    const wT = [5, 5, 5],
      lT = [5, 4, 5],
      CT = [7, 4, 4, 4],
      iT = [6, 3.5, 3.5, 3.5];

    function YT(hh) {
      return hh.reduce(((hh, bh) => hh + bh), 0)
    }

    function QT(hh, bh, Bh, xh, Vh) {
      const kh = hh.getContext("2d");
      if (!kh) return null;
      const Oh = bh.color,
        vh = bh.fontWeight,
        Zh = bh.fontFamily;
      let Rh = mT(parseFloat(bh.fontSize) * (window.devicePixelRatio || 1), Bh);
      const nh = () => {
        hh.width = Rh.width, hh.height = Rh.height, kh.fillStyle = Oh, kh.textAlign = "center", kh.textBaseline = "middle", kh.font = `${vh} ${Rh.fontSizePx}px ${Zh}`, xh && (kh.strokeStyle = "black", kh.lineWidth = Rh.fontSizePx / 6, kh.lineJoin = "round")
      };
      nh();
      const oh = function(hh, bh) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Bh = new ResizeObserver((hh => {
            var Bh, xh;
            const Vh = hh[hh.length - 1],
              kh = null === (Bh = Vh.devicePixelContentBoxSize) || void 0 === Bh || null === (xh = Bh[0]) || void 0 === xh ? void 0 : xh.blockSize,
              Oh = null !== kh && void 0 !== kh ? kh : Vh.contentRect.height * (window.devicePixelRatio || 1);
            Oh > 0 && bh(Oh)
          })),
          xh = () => {
            try {
              Bh.observe(hh, {
                box: "device-pixel-content-box"
              })
            } catch {
              Bh.observe(hh)
            }
          };
        xh();
        let Vh = null;
        const kh = () => {
            Oh(), Bh.unobserve(hh), xh()
          },
          Oh = () => {
            var hh, bh;
            null === (hh = Vh) || void 0 === hh || hh.removeEventListener("change", kh), Vh = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (bh = Vh) || void 0 === bh || bh.addEventListener("change", kh)
          };
        return Oh(), () => {
          var hh;
          Bh.disconnect(), null === (hh = Vh) || void 0 === hh || hh.removeEventListener("change", kh)
        }
      }(hh, (hh => {
        const bh = mT(hh, Bh);
        bh.width === Rh.width && bh.height === Rh.height && bh.fontSizePx === Rh.fontSizePx || (Rh = bh, nh(), Vh())
      }));
      return {
        ctx: kh,
        reset: nh,
        fontSizePx: () => Rh.fontSizePx,
        stop: oh
      }
    }

    function LT(hh) {
      var bh;
      null === (bh = hh.current) || void 0 === bh || bh.call(hh), hh.current = null
    }
    const pT = (0, kh.memo)((function(hh) {
      let {
        show: bh,
        asText: Bh,
        outlined: xh = !1
      } = hh;
      const Vh = (0, kh.useRef)(null),
        Oh = (0, kh.useRef)(null),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null),
        Rh = (0, kh.useRef)(null);
      (0, kh.useEffect)((() => () => {
        LT(Rh)
      }), []);
      const nh = (0, fh.m)();
      return (0, kh.useEffect)((() => nh.whenShown((() => {
        let hh = 0,
          bh = 0,
          Bh = performance.now(),
          xh = 0;
        const Vh = (0, Zv.Cb)((() => {
          var Vh, kh, Oh;
          hh++, bh++;
          const Rh = performance.now();
          if (Rh - Bh < 1e3) return;
          const nh = Math.round(hh / (Rh - Bh) * 1e3);
          if (vh.current = nh, null === (Vh = Zh.current) || void 0 === Vh || Vh.call(Zh, nh), hh = 0, Bh = Rh, nh >= 55) return void(xh = 0);
          if (xh += 1, xh < 15) return;
          const oh = null !== (kh = lh.e.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== kh ? kh : 0,
            [Wh, th] = SV.c.get("minChunkAddDist");
          if (function(hh, bh) {
              const Bh = Hh.gameBridge.lookup("eC", null);
              return null !== Bh && (Bh.horizontal > hh || Bh.vertical > bh)
            }(Wh, th) && (null !== (Oh = lh.e.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== Oh ? Oh : 0) + 432e5 < Date.now() && oh < 3) {
            lh.e.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            gx.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((hh => {
              "notificationTornDown" !== hh && (hh ? (Hh.gameBridge.send("setChunkAddDistance", {
                horizontal: Wh,
                vertical: th
              }), lh.e.setItem("chunkHorizAddDist", Wh), lh.e.setItem("chunkVertAddDist", th), Th.i.OW("updatedChunkLoadDist"), lh.e.setItem("decreaseLoadDistPromptDeniedCount", 0)) : lh.e.setItem("decreaseLoadDistPromptDeniedCount", oh + 1))
            }))
          }
        }));
        let kh = performance.now();
        bh = 0;
        let Oh = !document.hidden,
          Rh = !1;

        function nh() {
          const hh = performance.now() - kh,
            Bh = 1e3 * bh / hh;
          Oh && !Rh && fT.c.setFps(Bh, kh), bh = 0, kh = performance.now()
        }
        let oh = setInterval(nh, XT.c);

        function Wh() {
          bh = 0, kh = performance.now(), clearInterval(oh), oh = setInterval(nh, XT.c)
        }

        function th() {
          const hh = Oh;
          Oh = !document.hidden, !hh && Oh && Wh()
        }
        document.addEventListener("visibilitychange", th);
        const fh = (0, Th.m)(JV.C, (hh => {
          const bh = Rh;
          Rh = (0, JV.G)(hh), bh && !Rh && Wh()
        }));
        return () => {
          Vh(), document.removeEventListener("visibilitychange", th), fh(), clearInterval(oh)
        }
      }))), [nh]), KT((() => {
        if (Bh) {
          LT(Rh);
          const hh = document.createTextNode("");
          Oh.current.appendChild(hh);
          const bh = function(hh) {
            return bh => {
              const Bh = bh.toString();
              hh.data !== Bh && (hh.data = Bh)
            }
          }(hh);
          return Zh.current = bh, null !== vh.current && bh(vh.current), () => {
            hh.remove(), Zh.current = null
          }
        }
        if (!bh || Zh.current) return;
        const hh = Vh.current,
          kh = window.getComputedStyle(hh.parentElement),
          nh = QT(hh, kh, 3, xh, (() => {
            var hh;
            null !== vh.current && (null === (hh = Zh.current) || void 0 === hh || hh.call(Zh, vh.current))
          }));
        if (!nh) return;
        LT(Rh), Rh.current = nh.stop;
        const {
          ctx: oh,
          reset: Wh
        } = nh, Th = (0, kB.isWebKit)(), Hh = bh => {
          Th ? Wh() : oh.clearRect(0, 0, hh.width, hh.height), xh && oh.strokeText(bh.toString(), hh.width / 2, hh.height / 2), oh.fillText(bh.toString(), hh.width / 2, hh.height / 2)
        };
        Th || hh.addEventListener("contextrestored", (() => {
          Wh(), null !== vh.current && Hh(vh.current)
        })), Zh.current = Hh, null !== vh.current && Hh(vh.current)
      }), [bh, Bh, xh]), (0, oh.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: bh ? "flex" : "none"
        },
        children: [(0, oh.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Bh && (0, oh.jsx)("span", {
          className: "FpsText",
          ref: Oh
        }), !Bh && (0, oh.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Vh,
          width: 48,
          height: 16
        })]
      })
    }));

    function dT(hh) {
      return Math.sign(hh) * Math.round(100 * Math.abs(hh))
    }

    function IT(hh) {
      let {
        getCoordinates: bh,
        showChunkCoords: Bh,
        columns: xh,
        outlined: Vh
      } = hh;
      const Oh = (0, kh.useRef)(null);
      return KT((() => {
        const hh = Oh.current,
          kh = window.getComputedStyle(hh.parentElement);
        let vh = !0,
          Zh = null;
        const Rh = QT(hh, kh, YT(xh), Vh, (() => {
          var hh;
          vh = !0, null === (hh = Zh) || void 0 === hh || hh()
        }));
        if (!Rh) return;
        const {
          ctx: nh,
          reset: oh
        } = Rh;
        let Wh = 0,
          Th = 0,
          th = 0,
          fh = 0,
          Xh = 0,
          Kh = 0;
        const mh = () => {
          vh = !0
        };
        document.fonts.load(nh.font).then(mh, mh);
        const wh = () => {
          oh(), mh()
        };
        hh.addEventListener("contextrestored", wh);
        const lh = (0, kB.isWebKit)();
        let Ch = performance.now();
        const ih = () => {
          var kh, Oh, Zh, wh, ih, Yh;
          const Qh = performance.now();
          lh && Qh - Ch >= 1e3 && (Ch = Qh, oh(), mh());
          const [Lh, ph, dh] = bh(), Ih = dT(Lh), Jh = dT(ph), Sh = dT(dh);
          let ah = null;
          if (Bh) {
            const hh = Hh.gameBridge.lookup("localPos", null);
            ah = (0, ob.T)(hh[0], hh[1], hh[2])
          }
          const Nh = null !== (kh = null === (Oh = ah) || void 0 === Oh ? void 0 : Oh[0]) && void 0 !== kh ? kh : 0,
            gh = null !== (Zh = null === (wh = ah) || void 0 === wh ? void 0 : wh[1]) && void 0 !== Zh ? Zh : 0,
            Fh = null !== (ih = null === (Yh = ah) || void 0 === Yh ? void 0 : Yh[2]) && void 0 !== ih ? ih : 0;
          if (!vh && Ih === Wh && Jh === Th && Sh === th && Nh === fh && gh === Xh && Fh === Kh) return;
          vh = !1, Wh = Ih, Th = Jh, th = Sh, fh = Nh, Xh = gh, Kh = Fh;
          const sh = [(Ih / 100).toFixed(2), (Jh / 100).toFixed(2), (Sh / 100).toFixed(2)];
          ah && sh.unshift(`${Nh} ${gh} ${Fh}`), nh.clearRect(0, 0, hh.width, hh.height);
          const qh = hh.height / 2;
          let zh = 0;
          const ch = Rh.fontSizePx();
          for (let hh = 0; hh < sh.length; hh++) {
            const bh = ch * xh[hh];
            Vh && nh.strokeText(sh[hh], zh + bh / 2, qh, bh), nh.fillText(sh[hh], zh + bh / 2, qh, bh), zh += bh
          }
        };
        Zh = ih;
        const Yh = (0, Zv.Gb)(ih);
        return () => {
          Yh(), Rh.stop(), hh.removeEventListener("contextrestored", wh)
        }
      }), [bh, Bh, xh, Vh]), (0, oh.jsx)("div", {
        className: "CoordinateUI",
        children: (0, oh.jsx)("canvas", {
          ref: Oh,
          className: "CoordinateCanvas",
          width: 16 * YT(xh),
          height: 16
        })
      })
    }
    const JT = (0, kh.memo)((function(hh) {
        let {
          outlined: bh = !1
        } = hh;
        const Bh = (0, kh.useCallback)((() => {
          const hh = Hh.gameBridge.lookup("localPos", null);
          return [hh[0], hh[1], hh[2]]
        }), []);
        return (0, oh.jsx)(IT, {
          getCoordinates: Bh,
          showChunkCoords: !1,
          columns: bh ? lT : wT,
          outlined: bh
        })
      })),
      ST = (0, kh.memo)((function(hh) {
        let {
          outlined: bh = !1
        } = hh;
        const Bh = (0, kh.useCallback)((() => {
          const hh = Hh.gameBridge.lookup("localPos", null),
            bh = Tn.l.KW;
          let Bh = hh[0] % bh,
            xh = hh[1] % bh,
            Vh = hh[2] % bh;
          return Bh < 0 && (Bh += bh), xh < 0 && (xh += bh), Vh < 0 && (Vh += bh), [Bh, xh, Vh]
        }), []);
        return (0, oh.jsx)(IT, {
          getCoordinates: Bh,
          showChunkCoords: !0,
          columns: bh ? iT : CT,
          outlined: bh
        })
      }));
    var aT = Bh(2896),
      NT = Bh(1931);
    const gT = (0, kh.memo)((function() {
      const hh = (0, wh.e)("maxAuraLevel");
      return 0 === hh ? null : (0, oh.jsx)(FT, {
        maxLevel: hh
      })
    }));

    function FT(hh) {
      let {
        maxLevel: bh
      } = hh;
      const Bh = (0, wh.e)("auraPerLevel"),
        xh = (0, kh.useRef)(Bh);
      xh.current = Bh;
      const [Vh, Oh] = (0, kh.useState)((() => {
        var hh;
        return null !== (hh = Hh.gameBridge.latest("aura")) && void 0 !== hh ? hh : void 0
      })), [vh, Zh] = (0, kh.useState)((() => Kn(Vh, Bh, bh))), [Rh, nh] = (0, kh.useReducer)((hh => hh + 1), 0), Wh = (0, kh.useRef)(null), Th = (0, kh.useRef)([]), th = (0, kh.useRef)({
        width: 0,
        level: 0
      }), fh = (0, kh.useRef)(null), Xh = (0, kh.useRef)(null), Kh = (0, kh.useRef)(!1);

      function mh() {
        clearTimeout(Xh.current), clearTimeout(fh.current), Xh.current = null, fh.current = null, Th.current = [], th.current = {
          width: 0,
          level: 0
        }, Kh.current = !0, Oh(void 0), Zh(0)
      }

      function lh(hh) {
        Xh.current && clearTimeout(Xh.current), Xh.current = setTimeout((() => {
          const Bh = Kh.current ? void 0 : Vh;
          Kh.current = !1;
          const kh = xh.current,
            vh = Xn(hh, kh);
          if (null === vh) return Xh.current = null, void Oh(hh);
          const Zh = Math.floor(Bh / kh),
            Rh = Kn(hh, kh, bh);
          hh > Bh && hn.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), vh > Zh ? (vh % 5 === 0 && hn.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), nh(), Th.current.push({
            width: 100,
            level: Zh
          })) : vh < Zh && Th.current.push({
            width: 0,
            level: Zh
          }), hh === Bh && vh === Zh || Th.current.push({
            width: Rh,
            level: vh
          }), Oh(hh), ih()
        }), 50)
      }(0, kh.useEffect)((() => () => {
        Yh(), clearTimeout(Xh.current), Xh.current = null
      }), []), (0, Ph.e)("aura", (hh => {
        null !== hh ? lh(hh) : mh()
      }));
      const Ch = (0, kh.useRef)(lh);

      function ih() {
        if (null !== fh.current) return;
        if (0 === Th.current.length) return;
        const {
          width: hh,
          level: bh
        } = Th.current.shift();
        let Bh;
        if (bh !== th.current.level && bh > th.current.level !== hh > th.current.width) {
          const xh = bh > th.current.level;
          Bh = xh ? hh : 100 - hh, Wh.current.style.transition = "none", Wh.current.style.width = xh ? "0%" : "100%", Wh.current.offsetWidth
        } else Bh = Math.abs(hh - th.current.width);
        const xh = 100 * Bh / 20;
        Wh.current.style.transition = `width ${xh}ms linear`, Zh(hh), th.current = {
          width: hh,
          level: bh
        }, Th.current.length > 0 && (fh.current = setTimeout((() => {
          fh.current = null, ih()
        }), xh))
      }

      function Yh() {
        clearTimeout(fh.current), fh.current = null, Th.current = []
      }
      Ch.current = lh, (0, kh.useEffect)((() => (0, ZO.s)((() => {
        mh();
        const hh = Hh.gameBridge.latest("aura");
        null !== hh && Ch.current(hh)
      }))), []);
      const Qh = Xn(Vh, Bh),
        ph = null !== Qh;
      return (0, kh.useLayoutEffect)((() => {
        if (Yh(), !ph) return;
        const hh = Kn(Vh, Bh, bh);
        th.current = {
          width: hh,
          level: Qh
        }, Zh(hh)
      }), [ph]), (0, Lh.f)(), ph ? (0, oh.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, oh.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, oh.jsx)(NT.d, {
            showSignal: Rh,
            particleElement: (0, oh.jsx)("img", {
              src: (0, gR.e)("glint"),
              alt: ""
            })
          }), (0, oh.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, gR.e)("glint"),
            alt: "aura"
          }), (0, oh.jsx)("div", {
            className: "AuraBarLabelText",
            children: Qh
          })]
        }), (0, oh.jsx)(QV.c, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, oh.jsx)("div", {
            ref: Wh,
            className: "AuraBarBackground",
            style: {
              width: `${vh}%`
            }
          })
        })]
      }) : null
    }
    var sT = Bh(5966);

    function qT(hh) {
      hh.timed && (hh.endedAnimation = hh.timed.animation, hh.timed = null)
    }
    const zT = (0, kh.memo)((function() {
      const hh = (0, kh.useRef)(null),
        bh = (0, kh.useRef)(null),
        Bh = (0, kh.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Rh.h)("middleScreenBarInitiate", (hh => {
        var xh;
        let {
          duration: Vh,
          SO: kh,
          horizBarRemOffset: Oh
        } = hh;
        const vh = Bh.current;
        qT(vh);
        const Zh = bh.current;
        if (!(Vh >= 0) || !Zh) return;
        null === (xh = vh.endedAnimation) || void 0 === xh || xh.cancel(), vh.endedAnimation = null;
        const Rh = Zh.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Vh,
          fill: "forwards"
        });
        vh.timed = {
          SO: kh,
          horizBarRemOffset: Oh,
          animation: Rh
        }
      })), (0, Rh.h)("middleScreenBarRemove", (() => {
        qT(Bh.current)
      })), (0, kh.useEffect)((() => {
        const xh = Bh.current;
        let Vh = Number.NaN,
          kh = Number.NaN,
          Oh = Number.NaN;
        return (0, Zv.yb)((() => {
          var Bh, vh, Zh, Rh;
          const nh = hh.current,
            oh = bh.current;
          if (!nh || !oh) return;
          null !== (Bh = xh.timed) && void 0 !== Bh && Bh.SO && "finished" === xh.timed.animation.playState && qT(xh), null === (vh = xh.endedAnimation) || void 0 === vh || vh.cancel(), xh.endedAnimation = null;
          let Wh = xh.timed ? 1 : 0;
          if (!xh.timed) {
            const hh = Hh.gameBridge.lookup("momentumFrac", null);
            Wh = hh > 0 ? 1 : 0, hh !== Oh && (Oh = hh, oh.style.transform = `scaleX(${hh})`)
          }
          const Th = null !== (Zh = null === (Rh = xh.timed) || void 0 === Rh ? void 0 : Rh.horizBarRemOffset) && void 0 !== Zh ? Zh : 0;
          Th === Vh && Wh === kh || (Vh = Th, kh = Wh, nh.style.transform = `translateX(calc(-50% + ${Th}rem)) scaleX(${Wh})`)
        }))
      }), []), (0, oh.jsx)("div", {
        className: "MiddleScreenBar",
        ref: hh,
        children: (0, oh.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: bh
        })
      })
    }));
    var cT = Bh(7811),
      DT = Bh(6187);

    function jT() {
      const {
        t: hh
      } = (0, Ch.D)(), bh = (0, Rh.i)("serverUpdating", null), Bh = (0, DT.c)(250, null !== bh);
      return null === bh || Bh - bh > 3e4 ? null : (0, oh.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, oh.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: hh("updateWaiting:updatingIn", {
            countdown: (0, cT.k)(bh - Bh)
          })
        }), (0, oh.jsx)("div", {
          children: hh("updateWaiting:bringYouBack")
        })]
      })
    }
    var eT = Bh(43084),
      GT = Bh(2625),
      yT = Bh(2607);
    const PT = [{
        translationKey: "general:interact"
      }],
      rT = (0, kh.memo)((function() {
        var hh;
        const bh = (0, wh.e)("crosshairText"),
          {
            interactPrompt: Bh,
            blockText: xh,
            neededTool: Vh
          } = (0, Ph.m)("crosshairTarget"),
          {
            isTouchScreen: Oh
          } = (0, mh.m)(["isTouchScreen"]),
          vh = (0, Ah.w)(),
          Zh = (0, GT.e)("alt-fire");
        (0, kh.useEffect)((() => {
          Hh.gameBridge.send("setCrosshairInteractPrompt", !Oh || vh ? "key" : "touch")
        }), [Oh, vh]);
        const [Wh, Th] = (0, kh.useReducer)((hh => hh + 1), 0);
        (0, Rh.h)("customBindingsChanged", Th);
        const th = null !== Bh && (vh && null !== Zh || !Oh && null !== (0, NR.r)("alt-fire"));
        let fh = null;
        null !== xh ? fh = xh : null !== bh && "" !== bh ? fh = bh : null !== Vh && (fh = [{
          icon: Vh,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const Xh = (0, kh.useRef)(null),
          Kh = JSON.stringify(th ? null !== (hh = Bh.label) && void 0 !== hh ? hh : PT : fh);
        var lh;
        return (0, ZV.f)(th || !!fh, Xh, Kh), th ? (0, oh.jsxs)("div", {
          ref: Xh,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, oh.jsx)(yT.e, {
            noaAction: "alt-fire"
          }), (0, oh.jsx)(nh.c, {
            text: null !== (lh = Bh.label) && void 0 !== lh ? lh : PT
          })]
        }) : fh ? (0, oh.jsx)("div", {
          ref: Xh,
          className: "CrosshairText SmallTextBold",
          children: (0, oh.jsx)(nh.c, {
            text: fh
          })
        }) : null
      }));
    var UT = Bh(5972);
    const AT = (0, kh.memo)((function() {
      var hh;
      const {
        interactPrompt: bh
      } = (0, Ph.m)("crosshairTarget"), {
        menuStack: Bh
      } = (0, mh.m)(["menuStack"]), xh = (0, Rh.i)("aimingOverlay", "none"), Vh = (0, Ib.i)(), kh = (0, UT.c)();
      return null === bh || Bh.length > 0 || "sniper" === xh || Vh || kh ? null : (0, oh.jsx)(MT, {
        label: null !== (hh = bh.label) && void 0 !== hh ? hh : PT
      })
    }));

    function MT(hh) {
      let {
        label: bh
      } = hh;
      const Bh = (0, Cx.n)(DB.d.Interact, !1);
      return (0, kh.useEffect)((() => (Th.i.OW(Hb.v), () => {
        Th.i.OW(Hb.v)
      })), []), (0, oh.jsx)("div", {
        ref: Bh,
        className: "TouchInteractHit",
        children: (0, oh.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, oh.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, oh.jsx)(gh.b, {
              name: "hand-back-point-up"
            })
          }), (0, oh.jsx)(nh.c, {
            text: bh
          })]
        })
      })
    }
    var ET = Bh(39626),
      uT = Bh(2382),
      hH = Bh(39632);
    const bH = "ScreenshotMode";
    let BH = [];
    const xH = new Set;

    function VH(hh) {
      BH = hh;
      for (const bh of xH) bh(hh)
    }
    const kH = (0, kh.memo)((function() {
      const {
        screenshotMode: hh,
        isTouchScreen: bh,
        menuStack: Bh
      } = (0, mh.m)(["screenshotMode", "isTouchScreen", "menuStack"]), xh = Bh.length > 0, Vh = (0, Ph.m)("localPlayerAlive");
      return (0, kh.useEffect)((() => {
        !hh || !xh && bh && Vh || (0, ET.d)()
      }), [hh, xh, bh, Vh]), (0, kh.useEffect)((() => ET.d), []), (0, kh.useEffect)((() => {
        if (hh) return document.documentElement.classList.add(bH), (0, jB.e)(zB.z.ScreenshotMode, zB.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(bH), (0, jB.e)(zB.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [hh]), hh ? (0, VZ.createPortal)((0, oh.jsx)(OH, {}), (0, WZ.e)()) : null
    }));

    function OH() {
      const {
        t: hh
      } = (0, Ch.D)(), [bh, Bh] = (0, kh.useState)(!1), [xh, Vh] = (0, kh.useState)(0), [Oh, vh] = (0, kh.useState)(null), Zh = function() {
        const [hh, bh] = (0, kh.useState)(BH);
        return (0, kh.useEffect)((() => (xH.add(bh), bh(BH), () => {
          xH.delete(bh)
        })), []), hh
      }(), Rh = (0, kh.useRef)(), nh = (0, kh.useRef)(!1);
      (0, kh.useEffect)((() => () => {
        clearTimeout(Rh.current)
      }), []);
      const Wh = hh => {
          clearTimeout(Rh.current), vh(hh), hh && (Rh.current = setTimeout((() => {
            vh(null)
          }), 2e3))
        },
        Th = (bh, Bh) => {
          switch (bh) {
            case "saved":
              Wh(hh("screenshotMode:saved"));
              break;
            case "denied":
              Wh(hh("screenshotMode:denied"));
              break;
            case "needsTap":
              BH.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), Wh(hh("screenshotMode:saveWaitingFirst"))) : VH([...BH, Bh])
          }
        },
        Hh = bh => {
          console.error("Screenshot mode: the photo wasn't saved", bh), Wh(hh(bh instanceof ET.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, oh.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, oh.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, oh.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), xh > 0 && (0, oh.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, xh), (0, oh.jsx)(QV.c, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": hh("screenshotMode:back"),
          onClick: ET.d,
          children: (0, oh.jsx)(gh.b, {
            name: "arrow-left"
          })
        }), (0, oh.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": hh("screenshotMode:takePhoto"),
          "aria-busy": bh,
          onClick: () => {
            (async () => {
              if (!bh) {
                Bh(!0), Wh(null);
                try {
                  const hh = await (0, ET.e)();
                  Vh((hh => hh + 1)), Th(await (0, hH.c)(hh), hh)
                } catch (hh) {
                  Hh(hh)
                } finally {
                  Bh(!1)
                }
              }
            })()
          },
          children: (0, oh.jsx)(gh.b, {
            name: "camera-alt"
          })
        }), null !== Oh ? (0, oh.jsx)(QV.c, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: Oh
        }) : Zh.length > 0 && (0, oh.jsxs)(QV.c, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (nh.current) return;
            nh.current = !0;
            const [hh] = BH;
            VH(BH.slice(1));
            const bh = bh => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", bh), (0, uT.e)(hh, hh.name), Th("saved", hh)
            };
            (0, hH.g)(hh).then((Bh => {
              "needsTap" === Bh ? bh(Bh) : Th(Bh, hh)
            }), bh).catch(Hh).finally((() => {
              nh.current = !1
            }))
          },
          children: [(0, oh.jsx)(gh.b, {
            name: "image"
          }), hh("screenshotMode:savePhoto"), Zh.length > 1 && ` (${Zh.length})`]
        })]
      })
    }
    var vH = Bh(8358),
      ZH = Bh(8437);
    const RH = (0, kh.forwardRef)((function(hh, bh) {
        let {
          text: Bh,
          className: xh,
          children: Vh
        } = hh;
        return Bh.hasText ? (0, oh.jsx)("div", {
          ref: bh,
          className: vh()("HudTextPanel", xh, {
            NoBackground: !Bh.showBackground
          }),
          children: null !== Vh && void 0 !== Vh ? Vh : (0, oh.jsx)(nh.c, {
            text: Bh.content
          })
        }) : null
      })),
      nH = (0, kh.memo)((function() {
        const hh = (0, wh.k)("middleTextTop"),
          [bh, Bh] = (0, kh.useState)(null),
          xh = (0, vk.V)(bh);
        return hh.hasText ? (0, oh.jsx)("div", {
          className: vh()("MiddleTextTopContainer", {
            MiddleTextTopBelow: xh
          }),
          children: (0, oh.jsx)(RH, {
            ref: Bh,
            className: "MiddleTextTop",
            text: hh
          })
        }) : null
      }));
    var oH = Bh(128),
      WH = Bh(7574);
    const TH = (0, kh.memo)((function() {
      const {
        t: hh
      } = (0, Ch.D)(), [bh, Bh] = (0, kh.useState)(!1), xh = (0, kh.useRef)(!1), Vh = function(hh) {
        let {
          gameNameWithVariation: bh,
          lobbyName: Bh
        } = hh;
        if ((0, oH.i)(bh)) return "customGame";
        if ((0, vR.o)(Bh)) return "lobby";
        return null
      }((0, Ph.m)("connectedGame"));
      if (!Vh || bh) return null;
      const Oh = WH.d[Vh];
      return (0, oh.jsx)(GZ.f, {
        tooltipInner: (0, oh.jsx)("div", {
          children: hh(Oh.reportButtonTooltip)
        }),
        children: (0, oh.jsx)("div", {
          children: (0, oh.jsx)(pV.Y, {
            onClick: () => {
              xh.current || (xh.current = !0, (0, WH.e)(Oh).then((hh => {
                null !== hh && void 0 !== hh && hh.selectedPolicyId && (Hh.gameBridge.send("reportLobbyOrGame", {
                  target: Vh,
                  policy: hh.selectedPolicyId,
                  details: hh.lZ
                }), Bh(!0))
              })).finally((() => {
                xh.current = !1
              })))
            }
          })
        })
      })
    }));
    var HH = Bh(39844);
    const tH = (0, kh.memo)((function(hh) {
      let {
        logoFace: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        userContext: xh,
        isUserContextUpdating: Vh
      } = (0, GV.e)(), {
        lobbyName: Oh,
        shownLobbyName: vh
      } = (0, Ph.m)("connectedGame"), Zh = (0, HH.c)(), [Rh, nh] = (0, kh.useState)(null);
      return (0, kh.useEffect)((() => {
        Vh || rv.c.getFavouriteLobbies(xh).then((hh => {
          console.log("Got favourite lobbies", hh), nh(hh)
        }))
      }), [Vh, xh]), (0, oh.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, oh.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: hh => {
            hh.stopPropagation(), hh.preventDefault()
          },
          onClick: () => {
            Rb.f.toggleFromKey(nb.F)
          },
          children: [bh && (0, oh.jsx)(SZ.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, oh.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, oh.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Zh && (0, oh.jsx)(SZ.c, {}), Zh]
        }), (0, oh.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, oh.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: vh
        }), (0, vR.o)(Oh) && (0, oh.jsx)(GZ.f, {
          tooltipInner: (0, oh.jsx)("div", {
            children: Bh(null !== Rh && Rh.includes(Oh) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, oh.jsx)("div", {
            children: (0, oh.jsx)(pV.y, {
              isLiked: null !== Rh && Rh.includes(Oh),
              onClick: () => {
                try {
                  if (!Rh) return;
                  Rh.includes(Oh) ? (rv.c.unfavouriteLobby(xh, Oh).catch((hh => {
                    console.error("Failed to favourite lobby", hh)
                  })), nh(Rh.filter((hh => hh !== Oh)))) : (rv.c.favouriteLobby(xh, Oh).catch((hh => {
                    console.error("Failed to favourite lobby", hh)
                  })), nh([...Rh, Oh]))
                } catch (hh) {
                  console.error("Failed to like lobby", hh)
                }
              },
              isLoading: null === Rh
            })
          })
        }), (0, oh.jsx)(TH, {})]
      })
    }));
    var fH = Bh(5134),
      XH = Bh(4853);

    function KH(hh) {
      let {
        hudId: bh,
        glyph: Bh,
        name: xh,
        noaAction: Vh,
        analyticsClick: kh,
        onClick: Oh,
        touchPressOn: Zh = "pointerup",
        cameraKeeper: Rh = !1,
        clickSound: nh,
        children: Wh
      } = hh;
      const {
        isTouchScreen: Th
      } = (0, mh.m)(["isTouchScreen"]);
      return (0, oh.jsxs)(pV._, {
        className: vh()("LeftMenuButton", null !== bh && Hb.r[bh]),
        title: xh,
        analyticsClick: kh,
        showPress: !0,
        touchPressOn: Zh,
        cameraKeeper: Rh && Th,
        clickSound: nh,
        focusOnClick: !1,
        onClick: Oh,
        children: [Bh, (0, oh.jsx)("span", {
          className: "VisuallyHidden",
          children: xh
        }), Wh && (0, oh.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: Wh
        }), null !== Vh && !Th && (0, oh.jsx)(yT.e, {
          className: "LeftMenuButtonKey",
          noaAction: Vh,
          padHidesKey: !0
        })]
      })
    }
    const mH = (0, kh.memo)((function(hh) {
        let {
          showChat: bh
        } = hh;
        const {
          isTouchScreen: Bh
        } = (0, mh.m)(["isTouchScreen"]), xh = (0, Rb.n)(), Vh = (0, Jb.b)(), Oh = (0, XH.q)(), {
          t: Zh
        } = (0, Ch.D)(), Rh = (0, cv.x)((0, nx.f)().hudElements, !0).join(), nh = !Bh || ((0, nb.o)(xh) || !(0, nb.i)(xh)) && !Vh, Wh = (0, kh.useRef)(!1);
        if ((0, kh.useLayoutEffect)((() => {
            if (Bh && "" !== Rh) return Th.i.OW(Hb.v), () => {
              Th.i.OW(Hb.v)
            }
          }), [Bh, Rh, nh, bh]), !nh) return null;
        const Hh = (0, oh.jsx)(KH, {
          hudId: "settings",
          glyph: (0, oh.jsx)(SZ.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Zh("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Rb.f.toggleFromKey(nb.F)
          }
        });
        return (0, oh.jsxs)("div", {
          className: vh()("LeftMenuButtons", {
            WithTitleBar: !Bh
          }),
          "data-holds-camera-keeper": Bh ? "" : void 0,
          onPointerDownCapture: () => {
            Wh.current = (0, QB.c)()
          },
          children: [Bh && Hh, !Bh && (0, oh.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [Hh, (0, oh.jsx)(tH, {
              logoFace: !1
            })]
          }), Bh && bh && (0, oh.jsx)(KH, {
            hudId: "menuChat",
            glyph: (0, oh.jsx)(gh.b, {
              name: "comment-dots"
            }),
            name: Zh("general:chat"),
            noaAction: null,
            onClick: () => {
              Wh.current || (0, QB.p)()
            }
          }), Bh && kB.featureFlags.useSocialFeatures && (0, oh.jsx)(KH, {
            hudId: "social",
            glyph: (0, oh.jsx)(gh.b, {
              name: "user-group"
            }),
            name: Zh("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Rb.f.openPage(Gh.o.SOCIAL)
            },
            children: (0, oh.jsx)(fH.e, {})
          }), (0, oh.jsx)(KH, {
            hudId: "perspective",
            glyph: (0, oh.jsx)(gh.b, {
              name: "video"
            }),
            name: Zh("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: hh => {
              (0, cB.i)(zB.w.Pov, hh.nativeEvent)
            }
          }), (0, oh.jsx)(KH, {
            hudId: "emotes",
            glyph: (0, oh.jsx)(gh.b, {
              name: XH.e.icon
            }),
            name: Zh("general:emotes"),
            noaAction: XH.e.noaAction,
            onClick: XH.e.open
          }), !Bh && Oh.map((hh => (0, oh.jsx)(KH, {
            hudId: null,
            glyph: (0, oh.jsx)(gh.b, {
              name: hh.icon
            }),
            name: Zh("general:invite"),
            noaAction: hh.noaAction,
            onClick: hh.open
          }, hh.id)))]
        })
      })),
      wH = (0, kh.memo)((function() {
        const hh = (0, wh.c)();
        return (0, oh.jsx)(oh.Fragment, {
          children: hh.map(((hh, bh) => (0, oh.jsx)(RH, {
            className: "HeaderChip",
            text: hh
          }, bh)))
        })
      }));
    var lH = Bh(39634);
    const CH = (0, kh.memo)((function(hh) {
      let {
        position: bh
      } = hh;
      return (0, aB.e)("experimentalNewHud") ? (0, oh.jsx)(iH, {
        position: bh
      }) : null
    }));

    function iH(hh) {
      let {
        position: bh
      } = hh;
      const {
        clientEscMenuOptions: Bh,
        sessionReplayRecording: xh,
        isTouchScreen: Vh
      } = (0, mh.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), kh = (0, wh.h)("hideCoordinates"), {
        t: Oh
      } = (0, Ch.D)();
      return (0, lH.i)(Bh, Vh) !== bh ? null : (0, oh.jsxs)("div", {
        className: vh()("HudInfo", {
          TopLeft: "topLeft" === bh,
          TopRight: "topRight" === bh,
          BottomLeft: "bottomLeft" === bh,
          Hotbar: "hotbar" === bh,
          Touch: Vh
        }),
        children: [(0, oh.jsx)("div", {
          className: vh()("HudInfoSegment", {
            Hidden: !Bh.showFPS
          }),
          children: (0, oh.jsx)(pT, {
            show: Bh.showFPS,
            asText: xh,
            outlined: !0
          })
        }), !kh && Bh.showCoordinates && (0, oh.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": Oh("hudInfo:worldPosition"),
          children: [(0, oh.jsx)(gh.b, {
            name: "globe"
          }), (0, oh.jsx)(JT, {
            outlined: !0
          })]
        }), !kh && Bh.showChunkCoordinates && (0, oh.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": Oh("hudInfo:chunk"),
          children: [(0, oh.jsx)(gh.b, {
            name: "grid-2"
          }), (0, oh.jsx)(ST, {
            outlined: !0
          })]
        }), (0, oh.jsx)("div", {
          className: "HudInfoChips",
          children: (0, oh.jsx)(wH, {})
        })]
      })
    }
    const YH = (0, kh.memo)((function(hh) {
      let {
        showChat: bh
      } = hh;
      const {
        isTouchScreen: Bh
      } = (0, mh.m)(["isTouchScreen"]), xh = (0, kh.useRef)(null), Vh = (0, kh.useRef)(null), Oh = (0, kh.useRef)(null);
      return (0, kh.useLayoutEffect)((() => {
        const hh = (0, vk.$)(xh.current, document.documentElement, vk.h),
          bh = (0, vk.$)(Vh.current, Oh.current, "--chat-column-height");
        return () => {
          hh(), bh()
        }
      }), []), (0, oh.jsxs)(oh.Fragment, {
        children: [(0, oh.jsxs)("div", {
          className: vk.s,
          ref: xh,
          "data-holds-camera-keeper": Bh ? "" : void 0,
          children: [Bh && (0, oh.jsx)(tH, {
            logoFace: !1
          }), (0, oh.jsx)(mH, {
            showChat: bh
          })]
        }), (0, oh.jsx)("div", {
          className: "TopLeftElements",
          ref: Vh,
          "data-holds-camera-keeper": "",
          children: (0, oh.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: bh && (0, oh.jsx)(sB, {})
          })
        }), (0, oh.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: Oh,
          children: (0, oh.jsx)(CH, {
            position: "topLeft"
          })
        })]
      })
    }));
    var QH = Bh(13525),
      LH = Bh(43102),
      pH = Bh(10701),
      dH = Bh(43110),
      IH = Bh(39730),
      JH = Bh(4609),
      SH = Bh(4069),
      aH = Bh(4111),
      NH = Bh.n(aH);
    const gH = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      FH = "EV_boolean",
      sH = "EV_double",
      qH = "EV_string",
      zH = "EV_doubleArr",
      cH = "EV_armour",
      DH = "EV_other",
      jH = "EV_cosmetics",
      eH = "OEV_boolean",
      GH = "OEV_int",
      yH = "OEV_double",
      PH = "OEV_string",
      rH = "OEV_stringArr",
      UH = "OEV_meshScaling",
      AH = "IV_int",
      MH = "IV_string",
      EH = "IV_doubleArr",
      uH = "IV_double",
      ht = "HV_int",
      bt = "HV_slots",
      Bt = "EnvV_string",
      xt = "EnvV_double",
      Vt = "EnvV_doubleArr",
      kt = "EnvV_boolean",
      Ot = {
        type: qH,
        name: qH,
        position: zH,
        rotation: zH,
        scale: sH,
        speed: sH,
        jumping: FH,
        crouching: FH,
        cameraPitch: sH,
        armSwinging: FH,
        heldItemName: qH,
        heldItemEnchantmentTier: qH,
        pose: qH,
        followingEId: qH,
        ridingVehicleEId: qH,
        leaderboardTop: qH,
        meshKind: qH,
        meshOpts: qH,
        followingOffset: zH,
        shouldMatchFollowingEntityRotation: FH,
        meshOffset: zH,
        baseRenderHeading: sH,
        armour: cH,
        PW: DH,
        playerCustomisations: jH,
        variation: qH,
        metaInfo: qH,
        soundName: qH,
        volume: sH,
        refDistance: sH,
        maxHearDist: sH,
        rate: sH,
        aiState: qH,
        meshAttachments: qH,
        meshParticleSystems: qH,
        breaking: qH
      },
      vt = {
        opacity: yH,
        zIndex: GH,
        overlayColour: PH,
        canSee: eH,
        meshScaling: UH,
        nameTagInfo: PH,
        multilineTextBox: PH,
        hasPriorityNametag: eH,
        ranks: rH,
        nameColour: PH,
        _isAlive: eH,
        _invisibleEffect: eH,
        _invincible: eH,
        killfeedColour: PH,
        hideNameSeed: GH,
        _glowingEffect: eH,
        lockHeadToBody: eH
      },
      Zt = {
        itemName: MH,
        amount: AH,
        position: EH,
        size: uH,
        attributes: MH
      },
      Rt = {
        skyBox: Bt,
        fogColourOverride: Bt,
        fogChunkDistanceOverride: xt,
        cameraTint: Vt,
        fogOnSkybox: kt,
        fogBlockDistanceOverride: xt
      },
      nt = {
        type: "array",
        items: "double"
      },
      ot = {
        type: "array",
        items: "int"
      },
      Wt = {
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
      Tt = {
        type: "map",
        values: nt
      };

    function Ht(hh, bh) {
      return {
        type: "record",
        name: hh,
        fields: [{
          name: "x",
          type: bh
        }]
      }
    }
    const tt = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(eH, "boolean"), Ht(GH, "int"), Ht(yH, "double"), Ht(PH, "string"), Ht(rH, {
              type: "array",
              items: "string"
            }), Ht(UH, Tt)]
          }]
        }
      },
      ft = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(FH, "boolean"), Ht(sH, "double"), Ht(qH, "string"), Ht(zH, nt), Ht(cH, Wt), Ht(DH, tt), Ht(jH, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Xt = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(AH, "int"), Ht(MH, "string"), Ht(uH, "double"), Ht(EH, nt)]
          }]
        }
      },
      Kt = {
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
      mt = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Ht(ht, "int"), Ht(bt, Kt)]
        }]
      },
      wt = {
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
      lt = {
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
      Ct = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(Bt, "string"), Ht(xt, "double"), Ht(Vt, nt), Ht(kt, "boolean")]
          }]
        }
      },
      it = [{
        name: "rW",
        type: "record",
        fields: [{
          name: "pos",
          type: ot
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
          type: ot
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
      Yt = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "yB",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "UB",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "AB",
              type: ["null", "string", nt],
              default: null
            }, {
              name: "EB",
              type: ["null", "double"],
              default: null
            }, {
              name: "uB",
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
          name: "Lx",
          type: "string"
        }, {
          name: "Ix",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "Jx",
          type: "double"
        }, {
          name: "Sx",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "OO",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: nt
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "WB",
          type: "string"
        }, {
          name: "Ch",
          type: ["null", "double"],
          default: null
        }, {
          name: "ih",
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
          name: "Vx",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "kx",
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
      Qt = [{
        name: "position",
        type: nt
      }, {
        name: "direction",
        type: nt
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

    function Lt() {
      const hh = [{
        name: "entities",
        type: {
          type: "map",
          values: ft
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Xt
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Qt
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
              items: mt
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", wt],
        default: null
      }];
      return hh.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "WB",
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
      }), hh.push({
        name: "uiElements",
        type: lt
      }, {
        name: "environment",
        type: Ct
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: it
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: Yt
        }
      }), hh
    }
    const pt = {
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
                name: "pW",
                type: "int"
              }, {
                name: "position",
                type: nt
              }, {
                name: "direction",
                type: nt
              }, {
                name: "easing",
                type: nt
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
    let dt;

    function It(hh) {
      if (9 === hh) return dt ??= (bh = [{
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
            name: "UW",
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
              type: ot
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
            fields: Lt()
          }
        }
      }, pt], NH().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: bh
      }, {
        TW: Object.create(null)
      })), dt;
      var bh
    }
    var Jt = Bh(43112);
    let St, Nt, gt, Ft;
    const st = 12;
    var qt, zt;
    const ct = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 16, 512, 96, 15, 2, 4, 1023, 127, 31, 128, 18, 32, 5, 24, 10, 19, 64, 65535, null, 113, 114, 115, !0, 110, 9, 11];

    function Dt(hh) {
      return typeof rf !== ct[5] && rf ? (new rf).decode(new Uf(hh)) : typeof Af !== ct[5] && Af ? Af.from(hh).toString("utf-8") : uf(hh)
    }

    function jt() {}

    function et() {
      et = function() {}
    }
    var Gt, yt;
    et(qt = {}, zt = ['{S_}p/cL@"vQ!aDZZj73Z5#(SR/D&F]s', 'Y9yNwGX5b4j(#H"{iM93nUUZM*~NGj?h~fcQB*Et_g[3^:Q7j$=', 'WA.9HGR_PE+ts=,AZh"tQjidb4.C2.p[S{=', "y*7e0aJ2`E;Jos~8Kt{%c_R8u", "79~9sd.U?cV)sH+pkj}Dm:~", ";MXtllCLMczPffZp@Sk.i5P2", 'QZC97Nd!+b_kYzY(b0/{KU|kj"}0j1j6', "=?qx=bT;Rbg{2", 'vYKe(ZaI$L#"b(AhV*Kt#dCLNh#;4#vpm|o}~Be2', "{%XQz!td~LV@2", "5jZqk7N[SRU+KB/8AMAvu7hE9", "0p=q)`4IYhs3e8jz<$^q}3~", "{)y9YC=I}@eKU]}(nbG4BL_);6", 'HvX.~_FlG6fw"ju6kjAIij:,&keCip@[|*z3FU#(*gF?2', "/z1D[Cv2", '1Kh`(G"8%hF1?CS7%1_K', ",$1+{G,qM*!", "hjK}<dgIIkO$4G}kKt/{3)t!fh7", "=J5{TqDUnfx9dK", "MCrug3&@1?s8RFQI}j/DeaN[:d~=27CsJ0>qB5y654S!C&bhudM", "KjNt0+Pq^bOK>$([?cI+fq_R9", "C90D`7;8rd=c[Kit5*cN(l7g?R68.#UZ!#=", '_"*{n%Ld>"|eeKMkdF|jYN<8u', 'RzE37`k_c3L!u7%(tz4c%+Y@T"+%2zr)*dHev+|@D*#NpHy8J2', "WcU3U@q0`F,Jr#ks%bh9zlFND*}&+jlZS9]3JD~", 'O"h*b%.8h?`Kz&9zMQ#+k,i2`#k)KsR//cstqe+DLk>n0/@t1p=', "/p4c;%|@fFNK85uXVSv9]", 'o"F4L)(NWE4*F|.A#kneE@4@NFMP@H,6o)0vu3(E8Sv(51epA99A(', "MdW+M%B]FTavQMitZ;`c/5`DD]RP9uW!^$/c!F~", 'Q;UA"D{8?cvTeKBzTj/c`%Ldx"', "0tZ9n%fk;dNUSKdY=?3Co*n2;cO14sG)+1}y%b@=", "5jF%<jx_shYJ9W$Z^h=qjf~", "YXsQoqJ[ALWJ`(iZx%AK", "kUJDg)v2ULldi1r[n*NQeG26K", "RC9}Lfs5?dQSF/x", "3OzKTL`%,]nv{M_s)f=", "*j=qoWvdc@:nxH~IdSLv{5p8i@1IrjI8I%,aV`~", "wZsQaTnNHR{bh&ykM!<vAv6]uxoh=uq)QfO}4bq2", "8t@QGGK8OFf", "Hq/An:IRYh::rGD)M?+pde_RE*b|vCrViMM", 'I%5cb.L5"dJHbCMkzf|c3Hx8UF,myz1', '}Cz%*|+Up"', "Qq=N#ju]&dx]Qjj/@$ADCCJt}", "!tfx=.dtjg2`]:uz@jMx{`78AJ", "PT;x|f6t=LfJl8w", "6f+a9bQ_4x#hXH^&", 'o0h93z<Ud"1sr#nAQcjvv+2(HLX?>K_Zy#O3Q;"8S#WkeK`sV2', "Tj;adL5]%bH4|CK/J0j+0`A[r]d", "vzDE?b@_j]fkRB.p@S,ju)][c3,E0=lV7X+pwG0E)#w05|KX|qL9]+`8u", "A)stlly}bkN%a1MkN0|KSr%D>@K9puv/0Qaq:OQRWktPhfCB=!LvZvb@qcx02", "yMt3DHK74x/P7sIhb*NQ}3Y=", 'HOEAF|I%ewZ{e$MIJf3+",87j"vU2', 'kZox}fGdc"K&0=', "k9)sg@j]i@X,T8X/<SFE|7f8!d[}/]=70;BDVa+DH6tbmM", "}R$*yD@_R1Ib%(k{:OfxSPN[DgR0d7~YiF,%9_>!)fuqf#0)0qlA1", "%1#c43DZj@EvV=", 'cUAv|frZcb,2"j1', "**q4OW]5&?xsOK~hVcZc9f0,9", "fbz3kaS0.hLDWfl[|b8q*EaDSRm#IC7kD$^eg7DI5kZm]r1", "7$8C^/?;E]", "Kp6.WE~", "Qt8v?b[!ow", ")%Jx*Lk_`TFemKBknM8C13|Dn*{Dd7_ZnA|+b@vqhLh,[zz6%SO+}3_R4h/", "gAhNVl}61Jl|6sHsHzBvBN9krd@m1uj/m1ot/z~", 'O;nt8jC}PE"M*(@{;A[N(FC]s"T|/1)hd~', "7$}y/H>[8@xxKs_)M*EA5|?m0]y$dfG)fZbDBW(t)#rtmj4kdb=", "5bI3^*u}+FQMw=4680HQw::t&?6@E&Ah5byI!CON?fB}5H1", ":($9%dG]2L+tSfcAGA6e43rDs1A.KfA08c3KwdX5r].C2", '8Q0D=%0!|6BhgG"slOGu~798^wX', 'rvcIu$f@.]ys?:;82*z+"', "uQbK!`K8c@$h]frV/;uDM)~", "wp|jTB2E0g%m;#Bz>St}", 'kUZION>dQRV@<!206#Dxj)YI}"!A^(w6+F89Er779]HVIuW06fw.:b4_9', "}Ur%2:F[u", "nOj*Zmqtt16q`:8!", '(*;tzFP2Wb8+m.;A9pn4j3;%Dg^Ul7>tV"Bv!5~|:L0$Mpp!.F3{|:;Rfh', ",hXQCC&7u", 'TbV}DqZ7x"*,tCu6$),pDTB!gchq"j/8T9T9', "Qc/}2$?kmc+2F@_)vSaEb)Ukebu&azBA?A[*R3e]phUh6=z/?ZX.cd1U1L7,~", '##j{5;aD+F_:r#jATpb3XzF]H*FJ[&LYHqNE%:Dk}"~5Uz^V', "bblj`,i2", 'Ic;eEETDDdhP,]G[Bj+pn:)8u]"+YpCB6dDxYC"=', '0**+"DQ=', ".T+ubf{kXFkM7M.6`~", "lOSQU;p4CR}P&G}z&2", '>"8yAv+DgE49].tt{j$c!mONqcMz,8&Zpj}`yvpDekieFH+/D0PcDqxk`E7', "D*%taH+@CLc;G1r[jcqQ[*fIkfpx2", "K#jDv,GdYhRzKM7hPS?Q&", "+7Cy+=r!", "~f}pWtV!", "j&:lp", "ZoNzHT6N", "jube", "md|DtOZ@AGY0OI7O3,Se6O>u&!", "KV%Ec>UC.e6>yUN3a0UP~yYS]!", "F8~P~Z)Ir{KbARVv%3)Dm(vMe3", "8/_n1}^g", "EmkERa.g", "F2Zrh", "EmkE7lG<", "i(_VO", "C|SpNec7NJ>)[+", "??H4u9+:{)A1_+", 'u3"/>3+@yPAZ]z', ">bgk*kBm;@]8Tp", "eJ15#cR;e`W8}T", "69P]6jg&5/i", ":UvF#)!V", "SSNB{", "p$&S[TAN", '?2A".6kS', "+63x[a^S", 'w"mis', "1e!B", "je3xzlOS", 'H"+T', "Ge&/$(7S", "gmx@iIEg", '.Mm"', ")08r,zB%", "S5X@", "`M;_6d5o"]), et(Pf = function() {
      var hh, bh, Bh, xh = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      et(hh = void 0, bh = []);
      try {
        et(hh = Object, bh[ct[11]]("".__proto__.constructor.name))
      } catch (Uf) {}
      hh: for (Bh = ct[0]; Bh < xh[ct[4]]; Bh++) try {
        var Vh;
        for (hh = xh[Bh](), Vh = ct[0]; Vh < bh[ct[4]]; Vh++)
          if (typeof hh[bh[Vh]] === ct[5]) continue hh;
        return hh
      } catch (Uf) {}
      return hh || this
    }() || {}, rf = Pf.TextDecoder, Uf = Pf.Uint8Array, Af = Pf.vW, Mf = Pf.String || String, Ef = Pf.Array || Array, uf = function() {
      var hh, bh, Bh = new Ef(ct[27]);
      return et(hh = Mf[ct[8]] || Mf.fromCharCode, bh = []),
        function(xh) {
          var Vh, kh, Oh, vh;
          for (et(kh = void 0, Oh = xh[ct[4]], bh[ct[4]] = ct[0]), vh = ct[0]; vh < Oh;) et(kh = xh[vh++], kh <= ct[25] ? Vh = kh : kh <= 223 ? Vh = (kh & ct[26]) << ct[7] | xh[vh++] & ct[6] : kh <= 239 ? Vh = (kh & ct[21]) << ct[10] | (xh[vh++] & ct[6]) << ct[7] | xh[vh++] & ct[6] : Mf[ct[8]] ? Vh = (kh & ct[9]) << ct[28] | (xh[vh++] & ct[6]) << ct[10] | (xh[vh++] & ct[6]) << ct[7] | xh[vh++] & ct[6] : (Vh = ct[6], vh += ct[17]), bh[ct[11]](Bh[Vh] || (Bh[Vh] = hh(Vh))));
          return bh.join("")
        }
    }()), (() => {
      function hh(hh) {
        return typeof qt[hh] === ct[5] ? qt[hh] = function(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh;
          for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
            var Zh = '1N!{W`MgKc"(Zn%&;Dr?E0JL3Rpz9BPjy:/CaIx*mH@o)X$[UT_ASfdOG+^6Vbwiv<8k7tlQ]~Feh=2u4q#}|,5>Y.s'.indexOf(bh[vh]);
            if (Zh !== -ct[1])
              if (Oh < ct[0]) Oh = Zh;
              else {
                et(Oh += Zh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                do {
                  et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                } while (kh > ct[9]);
                Oh = -ct[1]
              }
          }
          return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
        }(zt[hh]) : qt[hh]
      }
      const bh = ct[18],
        Bh = hh(ct[14]) + hh(89) + hh(90),
        xh = [ct[0], ct[1], ct[22], ct[17]].map((bh => {
          hh(ct[12]) + "n" in jt && function() {
            var hh = function() {
              var hh, bh, Bh = ct[0];

              function xh(hh) {
                return Rh(vh(Wh(hh)))
              }

              function Vh(hh, bh) {
                return Rh(Zh(Wh(hh), Wh(bh)))
              }

              function kh(hh, bh) {
                return nh(Zh(Wh(hh), Wh(bh)))
              }

              function Oh(hh, bh, Bh) {
                return oh(Zh(Wh(hh), Wh(bh)), Bh)
              }

              function vh(hh) {
                return Hh(ih(Th(hh), hh.length * ct[2]))
              }

              function Zh(hh, bh) {
                var Bh, xh, Vh = Th(hh);
                Vh.length > ct[18] && (Vh = ih(Vh, hh.length * ct[2]));
                var kh = Array(ct[18]),
                  Oh = Array(ct[18]);
                for (Bh = ct[0]; Bh < ct[18]; Bh++) et(kh[Bh] = 909522486 ^ Vh[Bh], Oh[Bh] = 1549556828 ^ Vh[Bh]);
                return xh = ih(kh.concat(Th(bh)), ct[19] + bh.length * ct[2]), Hh(ih(Oh.concat(xh), ct[19] + 256))
              }

              function Rh(hh) {
                var bh, xh, Vh, kh;

                function Oh(hh) {
                  var bh, Bh, xh, Vh, kh, Oh, vh, Zh = 'Mg<jbp{L`ZX2(DG^Ths0A~[#*OvE9BUi8x7"}fz?k.oC|aWI/4!rNVqH&d:uK]Y>1mJ@lwPn=+e6c3$RQySt_,%5);F';
                  for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
                    var Rh = Zh.indexOf(bh[vh]);
                    if (Rh !== -ct[1])
                      if (Oh < ct[0]) Oh = Rh;
                      else {
                        et(Oh += Rh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                        do {
                          et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                        } while (kh > ct[9]);
                        Oh = -ct[1]
                      }
                  }
                  return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
                }

                function vh(hh) {
                  return typeof qt[hh] === ct[5] ? qt[hh] = Oh(zt[hh]) : qt[hh]
                }
                for (et(bh = Bh ? vh(ct[20]) + vh(97) + vh(98) : vh(ct[20]) + vh(99) + vh(100), xh = "", Vh = void 0), kh = ct[0]; kh < hh.length; kh++) et(Vh = hh.charCodeAt(kh), xh += bh.charAt(Vh >>> ct[23] & ct[21]) + bh.charAt(Vh & ct[21]));
                return xh
              }

              function nh(bh) {
                var Bh, xh, Vh, kh;

                function Oh(hh) {
                  var bh, Bh, xh, Vh, kh, Oh, vh, Zh = 'A#T+zp|Oh%v,t:)BLW}@n`*iaRbf[x1CG~YsH?jI7D>u=qM!e].&/;Z59J<{ywP0UN2$38E^_(46kr"gQmKScFodlVX';
                  for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
                    var Rh = Zh.indexOf(bh[vh]);
                    if (Rh !== -ct[1])
                      if (Oh < ct[0]) Oh = Rh;
                      else {
                        et(Oh += Rh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                        do {
                          et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                        } while (kh > ct[9]);
                        Oh = -ct[1]
                      }
                  }
                  return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
                }

                function vh(hh) {
                  return typeof qt[hh] === ct[5] ? qt[hh] = Oh(zt[hh]) : qt[hh]
                }
                for (et(Bh = vh(101) + vh(102) + vh(103) + vh(104) + vh(105) + vh(106), xh = "", Vh = bh.length), kh = ct[0]; kh < Vh; kh += ct[17]) {
                  var Zh, Rh = bh.charCodeAt(kh) << ct[18] | (kh + ct[1] < Vh ? bh.charCodeAt(kh + ct[1]) << ct[2] : ct[0]) | (kh + ct[22] < Vh ? bh.charCodeAt(kh + ct[22]) : ct[0]);
                  for (Zh = ct[0]; Zh < ct[23]; Zh++) kh * ct[2] + Zh * ct[7] > bh.length * ct[2] ? xh += hh : xh += Bh.charAt(Rh >>> ct[7] * (ct[17] - Zh) & ct[6])
                }
                return xh
              }

              function oh(hh, bh) {
                var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh = bh.length;
                for (Bh = Array(), xh = Array(Math.ceil(hh.length / ct[22])), Oh = ct[0]; Oh < xh.length; Oh++) xh[Oh] = hh.charCodeAt(Oh * ct[22]) << ct[2] | hh.charCodeAt(Oh * ct[22] + ct[1]);
                for (; xh.length > ct[0];) {
                  for (et(Rh = Array(), Zh = ct[0]), Oh = ct[0]; Oh < xh.length; Oh++) et(Zh = (Zh << ct[18]) + xh[Oh], vh = Math.floor(Zh / nh), Zh -= vh * nh), (Rh.length > ct[0] || vh > ct[0]) && (Rh[Rh.length] = vh);
                  et(Bh[Bh.length] = Zh, xh = Rh)
                }
                for (Vh = "", Oh = Bh.length - ct[1]; Oh >= ct[0]; Oh--) Vh += bh.charAt(Bh[Oh]);
                for (kh = Math.ceil(hh.length * ct[2] / (Math.log(bh.length) / Math.log(ct[22]))), Oh = Vh.length; Oh < kh; Oh++) Vh = bh[ct[0]] + Vh;
                return Vh
              }

              function Wh(hh) {
                var bh, Bh, xh, Vh = "";
                for (bh = -ct[1]; ++bh < hh.length;) et(Bh = hh.charCodeAt(bh), xh = bh + ct[1] < hh.length ? hh.charCodeAt(bh + ct[1]) : ct[0]), 55296 <= Bh && Bh <= 56319 && 56320 <= xh && xh <= 57343 && et(Bh = 65536 + ((Bh & ct[24]) << ct[32]) + (xh & ct[24]), bh++), Bh <= ct[25] ? Vh += String.fromCharCode(Bh) : Bh <= 2047 ? Vh += String.fromCharCode(192 | Bh >>> ct[7] & ct[26], ct[27] | Bh & ct[6]) : Bh <= ct[35] ? Vh += String.fromCharCode(224 | Bh >>> ct[10] & ct[21], ct[27] | Bh >>> ct[7] & ct[6], ct[27] | Bh & ct[6]) : Bh <= 2097151 && (Vh += String.fromCharCode(240 | Bh >>> ct[28] & ct[9], ct[27] | Bh >>> ct[10] & ct[6], ct[27] | Bh >>> ct[7] & ct[6], ct[27] | Bh & ct[6]));
                return Vh
              }

              function Th(hh) {
                var bh, Bh = Array(hh.length >> ct[22]);
                for (bh = ct[0]; bh < Bh.length; bh++) Bh[bh] = ct[0];
                for (bh = ct[0]; bh < hh.length * ct[2]; bh += ct[2]) Bh[bh >> ct[30]] |= (hh.charCodeAt(bh / ct[2]) & ct[3]) << ct[31] - bh % ct[29];
                return Bh
              }

              function Hh(hh) {
                var bh, Bh = "";
                for (bh = ct[0]; bh < hh.length * ct[29]; bh += ct[2]) Bh += String.fromCharCode(hh[bh >> ct[30]] >>> ct[31] - bh % ct[29] & ct[3]);
                return Bh
              }

              function th(hh, bh) {
                return hh >>> bh | hh << ct[29] - bh
              }

              function fh(hh, bh) {
                return hh >>> bh
              }

              function Xh(hh, bh, Bh) {
                return hh & bh ^ ~hh & Bh
              }

              function Kh(hh, bh, Bh) {
                return hh & bh ^ hh & Bh ^ bh & Bh
              }

              function mh(hh) {
                return th(hh, ct[22]) ^ th(hh, ct[15]) ^ th(hh, 22)
              }

              function wh(hh) {
                return th(hh, ct[7]) ^ th(hh, ct[43]) ^ th(hh, 25)
              }

              function lh(hh) {
                return th(hh, ct[9]) ^ th(hh, ct[28]) ^ fh(hh, ct[17])
              }

              function Ch(hh) {
                return th(hh, 17) ^ th(hh, ct[33]) ^ fh(hh, ct[32])
              }

              function ih(hh, Bh) {
                var xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                for (xh = new Array(ct[34]), et(hh[Bh >> ct[30]] |= ct[27] << ct[31] - Bh % ct[29], hh[(Bh + ct[34] >> ct[42] << ct[23]) + ct[21]] = Bh), Wh = ct[0]; Wh < hh.length; Wh += ct[18]) {
                  for (et(Vh = fh[ct[0]], kh = fh[ct[1]], Oh = fh[ct[22]], vh = fh[ct[17]], Zh = fh[ct[23]], Rh = fh[ct[30]], nh = fh[ct[7]], oh = fh[ct[9]]), Th = ct[0]; Th < ct[34]; Th++) et(Th < ct[18] ? xh[Th] = hh[Th + Wh] : xh[Th] = Yh(Yh(Yh(Ch(xh[Th - ct[22]]), xh[Th - ct[9]]), lh(xh[Th - ct[21]])), xh[Th - ct[18]]), Hh = Yh(Yh(Yh(Yh(oh, wh(Zh)), Xh(Zh, Rh, nh)), bh[Th]), xh[Th]), th = Yh(mh(Vh), Kh(Vh, kh, Oh)), oh = nh, nh = Rh, Rh = Zh, Zh = Yh(vh, Hh), vh = Oh, Oh = kh, kh = Vh, Vh = Yh(Hh, th));
                  et(fh[ct[0]] = Yh(Vh, fh[ct[0]]), fh[ct[1]] = Yh(kh, fh[ct[1]]), fh[ct[22]] = Yh(Oh, fh[ct[22]]), fh[ct[17]] = Yh(vh, fh[ct[17]]), fh[ct[23]] = Yh(Zh, fh[ct[23]]), fh[ct[30]] = Yh(Rh, fh[ct[30]]), fh[ct[7]] = Yh(nh, fh[ct[7]]), fh[ct[9]] = Yh(oh, fh[ct[9]]))
                }
                return fh
              }

              function Yh(hh, bh) {
                var Bh = (hh & ct[35]) + (bh & ct[35]);
                return (hh >> ct[18]) + (bh >> ct[18]) + (Bh >> ct[18]) << ct[18] | Bh & ct[35]
              }
              return hh = "", bh = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: xh,
                b64: kh,
                any: Oh,
                hex_hmac: Vh,
                b64_hmac: kh,
                any_hmac: Oh
              }
            }();
            console.log(hh)
          }();
          let xh = ct[0];
          for (let Vh = ct[17]; Vh >= ct[0]; Vh--) {
            function kh(hh) {
              var bh, Bh, xh, Vh, kh, Oh, vh;
              for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
                var Zh = 'DAVhwBgCjOHTQqMSPKempiGUIrJa,{[Wu5=~so%#!`c$k]x)&n6/vF:EXtY7L_Zb>3+(NfRlzd^.|1}*;4@"y9<2?80'.indexOf(bh[vh]);
                if (Zh !== -ct[1])
                  if (Oh < ct[0]) Oh = Zh;
                  else {
                    et(Oh += Zh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                    do {
                      et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                    } while (kh > ct[9]);
                    Oh = -ct[1]
                  }
              }
              return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
            }

            function Oh(hh) {
              return typeof qt[hh] === ct[5] ? qt[hh] = kh(zt[hh]) : qt[hh]
            }
            xh = xh << ct[2] | Bh[Oh(107) + Oh(108)](bh * ct[23] + Vh)
          }
          return xh >>> ct[0]
        })),
        Vh = (hh, bh) => hh << bh | hh >>> ct[29] - bh,
        kh = (hh, bh, Bh, xh, kh) => {
          et(hh[bh] += hh[Bh], hh[kh] = Vh(hh[kh] ^ hh[bh], ct[18]), hh[xh] += hh[kh], hh[Bh] = Vh(hh[Bh] ^ hh[xh], ct[10]), hh[bh] += hh[Bh], hh[kh] = Vh(hh[kh] ^ hh[bh], ct[2]), hh[xh] += hh[kh], hh[Bh] = Vh(hh[Bh] ^ hh[xh], ct[9]))
        };
      Ft = (Bh, Vh, Oh, vh) => {
        function Zh(hh) {
          return typeof qt[hh] === ct[5] ? qt[hh] = function(hh) {
            var bh, Bh, xh, Vh, kh, Oh, vh;
            for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
              var Zh = '#ASqTMLziPBb,]?ehRj@&!^G_;7W.s1CxV`9K+O|J)*cUNkoDn0Qw~"a}<Zv2Ifr8gH3pyt6>:lX[/$E{(Ym4u%F=d5'.indexOf(bh[vh]);
              if (Zh !== -ct[1])
                if (Oh < ct[0]) Oh = Zh;
                else {
                  et(Oh += Zh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                  do {
                    et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                  } while (kh > ct[9]);
                  Oh = -ct[1]
                }
            }
            return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
          }(zt[hh]) : qt[hh]
        }
        hh(109);
        const Rh = new DataView(Vh[Zh(ct[41])], Vh[Zh(111) + Zh(112)], st),
          nh = new Uint32Array(bh);
        et(nh[Zh(ct[37])](xh), nh[Zh(ct[37])](Bh, ct[23]), nh[ct[15]] = Rh[Zh(ct[38]) + Zh(ct[39])](ct[0], ct[40]), nh[ct[16]] = Rh[Zh(ct[38]) + Zh(ct[39])](ct[23], ct[40]), nh[ct[21]] = Rh[Zh(ct[38]) + Zh(ct[39])](ct[2], ct[40]));
        const oh = new Uint32Array(bh),
          Wh = new Uint8Array(oh[Zh(ct[41])]);
        for (let Th = ct[0], Hh = Oh; Th < vh[Zh(116)]; Th += bh * ct[23], Hh++) {
          function th(hh) {
            var bh, Bh, xh, Vh, kh, Oh, vh;
            for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
              var Zh = 'sgoOLADvx@"t?4#M$[Fb;mu`yZ5lGH.V<:~I^81Eiq}eQYNS7/0J>w2!j]nB=C3)XKhzr|*,&%Wc+_6(9da{kTUfRPp'.indexOf(bh[vh]);
              if (Zh !== -ct[1])
                if (Oh < ct[0]) Oh = Zh;
                else {
                  et(Oh += Zh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                  do {
                    et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                  } while (kh > ct[9]);
                  Oh = -ct[1]
                }
            }
            return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
          }

          function fh(hh) {
            return typeof qt[hh] === ct[5] ? qt[hh] = th(zt[hh]) : qt[hh]
          }

          function Xh() {
            var hh;
            et(hh = function(bh, Bh, xh, Vh, kh, Oh) {
              var vh, Zh = ct[36];
              if (!(Oh < ct[0])) {
                if (Oh === ct[0]) return bh.push(Bh);
                for (vh = xh; vh < Vh && !(kh[vh] > Oh); vh++) vh > xh && kh[vh] === kh[vh - ct[1]] || et(Zh = Array.from(Bh), Zh.push(kh[vh]), hh(bh, Zh, vh + ct[1], Vh, kh, Oh - kh[vh]))
              }
            }, console.log((function(bh, Bh) {
              var xh, Vh = [];
              return et(xh = bh.length, bh.sort(((hh, bh) => hh - bh)), hh(Vh, [], ct[0], xh, bh, Bh)), Vh
            })))
          }
          fh(117) in jt && Xh(), et(nh[ct[10]] = Hh, oh[fh(118)](nh));
          for (let mh = ct[0]; mh < ct[32]; mh++) {
            function wh(hh) {
              var bh, Bh, xh, Vh, kh, Oh, vh;
              for (et(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = ct[0], kh = ct[0], Oh = -ct[1]), vh = ct[0]; vh < Bh; vh++) {
                var Zh = '}6%,25.("e=MP_nx>!C7]{iEDy<3TQfWS^@om`R*kUdG?Vw:$bvpXLu~+tsHBKZq&AIzlgaF#0r9J8[c|4j1)/h;NOY'.indexOf(bh[vh]);
                if (Zh !== -ct[1])
                  if (Oh < ct[0]) Oh = Zh;
                  else {
                    et(Oh += Zh * ct[12], Vh |= Oh << kh, kh += (Oh & ct[13]) > ct[14] ? ct[15] : ct[16]);
                    do {
                      et(xh.push(Vh & ct[3]), Vh >>= ct[2], kh -= ct[2])
                    } while (kh > ct[9]);
                    Oh = -ct[1]
                  }
              }
              return Oh > -ct[1] && xh.push((Vh | Oh << kh) & ct[3]), Dt(xh)
            }

            function lh(hh) {
              return typeof qt[hh] === ct[5] ? qt[hh] = wh(zt[hh]) : qt[hh]
            }

            function Ch() {
              console.log((function(hh) {
                var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh = hh.length;
                if (oh < ct[22]) return ct[0];
                if (et(bh = Math.max(...hh), Bh = Math.min(...hh)), bh === Bh) return ct[0];
                for (et(xh = Array(oh - ct[1]).fill(Number.MAX_SAFE_INTEGER), Vh = Array(oh - ct[1]).fill(Number.MIN_SAFE_INTEGER), kh = Math.ceil((bh - Bh) / (oh - ct[1])), Oh = ct[0]), vh = ct[0]; vh < oh; vh++) hh[vh] !== Bh && hh[vh] !== bh && et(Oh = Math.floor((hh[vh] - Bh) / kh), xh[Oh] = Math.min(xh[Oh], hh[vh]), Vh[Oh] = Math.max(Vh[Oh], hh[vh]));
                for (et(Zh = Number.MIN_SAFE_INTEGER, Rh = Bh), nh = ct[0]; nh < oh - ct[1]; nh++) xh[nh] === Number.MAX_SAFE_INTEGER && Vh[nh] === Number.MIN_SAFE_INTEGER || et(Zh = Math.max(Zh, xh[nh] - Rh), Rh = Vh[nh]);
                return Zh = Math.max(Zh, bh - Rh)
              }))
            }
            lh(119) in jt && Ch(), et(kh(oh, ct[0], ct[23], ct[2], ct[10]), kh(oh, ct[1], ct[30], ct[42], ct[15]), kh(oh, ct[22], ct[7], ct[32], ct[16]), kh(oh, ct[17], ct[9], ct[43], ct[21]), kh(oh, ct[0], ct[30], ct[32], ct[21]), kh(oh, ct[1], ct[7], ct[43], ct[10]), kh(oh, ct[22], ct[9], ct[2], ct[15]), kh(oh, ct[17], ct[23], ct[42], ct[16]))
          }
          for (let ih = ct[0]; ih < bh; ih++) oh[ih] += nh[ih];
          const Kh = Math[fh(120)](bh * ct[23], vh[fh(121)] - Th);
          for (let Yh = ct[0]; Yh < Kh; Yh++) vh[Th + Yh] ^= Wh[Yh]
        }
      }
    })();
    const Pt = [1, "b", 0, 50, 3, 9, 115, "e", 6, 27, 8, 255, "length", 236, 150, "d", "a", 4, "undefined", void 0, "c", 63, "fromCodePoint", 7, 12, "push", 5, 2, 228, 30, 91, "f", 8191, 88, 13, 14, 126, 33554432, 67108864, 203, 21, "h", "j", 35, "g", "i", 162, 103, 28, 190, 128, 1023, 65536, 209, 10, 55296, 56320, 149, 31, 15, 18, 204, 139, 178, 219, 23, 242, 89, 45, 38, 192, 17, 85, 224, 57, 55, 240, 44, 179, 24, 191, 127, 197, !1, 210, 186, 109, 16, 232, 25, null, 146, 148];

    function rt(...hh) {
      return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = function(...hh) {
        for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = '9MDPQqSZhEzbVW6>Ra,"<d#Y7nK]%.l2^!*I&?1FgNC=$L;G@U{kOo|+5Hv(jTi8xtBefXw~p3m/c`yu0r_)4As:}J[', hh[Pt[1]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[1]].length, hh[Pt[9]] = [], hh[Pt[7]] = Pt[2], hh[Pt[8]] = Pt[2], hh[Pt[6]] = -Pt[0]), hh[-Pt[3]] = Pt[2]; hh[-Pt[3]] < hh[Pt[4]]; hh[-Pt[3]]++)
          if (hh[Pt[5]] = hh[Pt[0]].indexOf(hh[Pt[1]][hh[-Pt[3]]]), hh[Pt[5]] !== -Pt[0])
            if (hh[Pt[6]] < Pt[2]) hh[Pt[6]] = hh[Pt[5]];
            else {
              Mt(hh[Pt[6]] += hh[Pt[5]] * Pt[30], hh[Pt[7]] |= hh[Pt[6]] << hh[Pt[8]], hh[Pt[8]] += (hh[Pt[6]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
              do {
                Mt(hh[Pt[9]].push(hh[Pt[7]] & Pt[11]), hh[Pt[7]] >>= Pt[10], hh[Pt[8]] -= Pt[10])
              } while (hh[Pt[8]] > Pt[23]);
              hh[Pt[6]] = -Pt[0]
            } return hh[Pt[6]] > -Pt[0] && hh[Pt[9]].push((hh[Pt[7]] | hh[Pt[6]] << hh[Pt[8]]) & Pt[11]), Ut(hh[Pt[9]])
      }(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
    }

    function Ut(...hh) {
      return hh[Pt[12]] = Pt[0], typeof rf !== Pt[18] && rf ? (new rf).decode(new Uf(hh[Pt[2]])) : typeof Af !== Pt[18] && Af ? Af.from(hh[Pt[2]]).toString("utf-8") : uf(hh[Pt[2]])
    }

    function At() {}

    function Mt() {
      Mt = function() {}
    }
    Mt(Gt = {}, yt = ["E8#+0OoZCazYu6GgOPk.ToD&GV&", "Tgnk`H+.qW{", "mtO`zm10DV", "z,GQK|yVJ64V|nd%eS;Q&GggK([`<>h?&.9Eb1}*7<AmY1p2i@I._{AN7<22M", '5|`OjpdZ$i.pr@f,fkyZ{;".{|E<#q', "**w%D@hO}abkKT$Ky5Ip[1@D", '_2O`Gvq"^>JeJj5%lVdZ5v:X4xgc1T$Kg@AZ:1#D', "B@bmO5{Ona2cM", '*@)mF/>"tEz]3&z', "3CwQ<g[*]a$0.REFb?xS13|,`,G6!Q}C0iLQg_)M", "x3F3m{LGM8xB7)??<E12QisVe|1idRyK=YiZiul,Zxlu8v}*TiK]ymEM", "rLiO(FD7[bHww1mKH@iQ`)GN$hlp+>[&SUZ!*3(MUVFi}P", "DQTmTF6;QE:,A0/K7M", "i6bp1G_0wv?3p>g?iYq2Nf/M", '[*FEb)7O0om;26g?ut4.rOj;0,52;?F"F|B`K|)NtVuM,q2lk?Y!Ac$,Z', 's(qzMsz7^BLU)6q,+kV+WH"MIxPWAj.I5*WZNf:ZuocQQP', 'SI(o^3nXq"ZG&GQ2jYbpR', "sk;33iRh>BCaUj$F)6/h", '!kxk2(VO_":;KT^Y', "r?#+7HyS)j4m}7f78(jzF?&&eVi5V~D&O2lQSXSCJasMAQb<tix|:H9", "PH&`tj4;ciTM)DX1g@/^$/2ZxVG30&/1W862D@].6B~0M", '%;O+.)aIqW(ZX732e2R|{_tIN<v3Nn7Nd.:OJ)N"a|en/Ke7#VLz', "k@FO*Ih7P", "JCQzTjrNU|bPI{*l`ij+%IHNUEzlb{HYC?N/KyBf=az],q", 'sL!lbHZN(<7i$)L"}hs2ummS3vbuivX2_24KC3cS5<.+:6EF$kRyx;<7I"', "p|&`G/vsTok,]62?p@Q+?(V,^>NaGv0g}(q{quJa|x^2=61ntgqzPp..S", "REI.dXuH:xV<Dr0FpLY3JHRO^B(`F]9,2|:UA)g,N<$P!Q", "ii#Zo_1V98^", 'UH?+`L|O2,K<5>}.jPnSU8/ML5?X0jq7.|/ouXz&D"', '|Pq+o5vfLb"p.?q"(fSE=?5O&He`/)3F=fy31|9', "V~:c;?^,Pj]7vX<*:Sak?0`MMjL7DnVF4%Lm+u$gZ", "WgozV1YZ!B<7v?c1`k&ZRc07i8X^Y6f,&k(^*Il,D>", "!HmhP;&Or8#@snS", '.=SZtu8HNa9y[K/":tnk1UnZ9jxUxPQ1V,nl6&il;d"?;Uh,', '.~8S_c_7z+g@1n0*6V*]=|"WJa&', 'Lta].G67j5X`]{D,#E1cwrrImts.}PvNNae.}yNWPVD*sXH.CK5E+;="`(]', ":*N]zm$x9V", 'd8ez&yg,(avw2~/"HtA~~uySK(B(YKtC,K8U.G*s7vc5=K6', "2fH|SuWoy,?", "^>!]YHPo+<}ek1!&u(O25kS;W,YkE@yKEfD", "MVQ{f*9", "Iks%A{<mtHM!J7ta2;yc!(<D", "%>T2C09", "p<)^=_y;#Wn", "q~N|ymQCviA.$G&2", "kS(okUBf!8qYNQN2qf]m`{10K6g6`j!Y^.A{)rbMZ", "<ke.Q&zlUj)hF1<*5~SOziil{|4#nQ", 'R8_hy@@;8jbkDTBlM>m^g0"WBHAw1?$KXiVz', "6,GUJ(TM", 'r(|O}OcVj61%c~L"+k^]@w"M', '@?O.{v]"pa1X@jMYeSU]Y{(Gsx@%PK.IQYf{(ummhvcmDw7*iaQq', "D=,^)y|mBVsw~P", "XSgUx&bov(pnUR^YE,D", "$=XKDjeI7t4h`&ANZfCpwoss;B,WxP", "?fuQ.I=/0jWuA0sg/(p3q&VvNt,l})UgIH+ENIfV4|P/|?&1p9", "<V7lzcyvldNi;T1,", ">>T2t@<;&EoILR1,|S]`yXdZH6m5G6~7lmD", "iE?Zpjp,/(YtM", ")PLmSiKD", "mbg|_1{;G5tB{?+I%~#3)(GZU|blH76", '#tsZ%0IWm<zl#?Ug"HB^CIWW6BjbC?dIMI<mui>o]a.2Pw)]{L1cJ3XM', 'hUUhg_h7o"=a!Ql&HKyc0iWNjik', "O|zk~iAIT,", '*k1c=wek#"', "a8WcnAwV$(b?CUP=(tvhl0^O}W$@/wzK3ba/3@C,m<3UC?J%", "YkC^1?g&Xv]t7)(Cunv^O5c*.,f3sXhKB|gkuH.XciRkzTV", '/(qcPoa"Th?pdrq2*je`|8&7_j4`8]nN', "~Ek^{;hO`o:wPK[NWKnyri0OtjJ&D?B&9>oZ?/NMq", "oVz]6+Wruo26M", "UHFO}G?ItE;da@g1pP(`P;R;0,bTnQdIbfP", "uLWm[L+M", "t2(os!Cx$6@Q&]=KS8O`N53MZ", "qE&zrH%&36)eqRdNy(:U5_LA,jluj]4*Cg$`6XI.ThniV(%I&.cqRO{0S", "w<[^ALVsu>/Qb_+NcSco2I7&(<YiGD}CmbiO>mZ8>dK+J@J%lHoQd{g&P", "H*{^>i:Ii8VRV(t&k|Xm<XH.=i}`4)V", 'bULZz&JIw"7<IwPaDd8Q(ofs$5>p>_2Yyw1+K3[OR,', "4@#!$T8GA|1ut7jlYH@Smj9", "@SD^2(Aa;8%c=_11ZH,pu~bZThjQc)H%GEf`4{dZP", '9BA~K3%Oy>6f`Xz1YKak/1UZ68Na:KZ"(gScr1V;^dH', "CS!]U55D", '5~FOgUTY8VE@XQL1}(`%vkG"=6k8x>GKNk{p@4^O+vHbM', "4<a].0&OOWv0bDh1mkUkGkwl+vh<aRq7=~jz!(10Q", "VVS2!TNI`(0w7R+IsCM|hjD7zaVv#q=KEgP", "9mLzSmUWLdrof>q2M=uE6@;v[6N3MpI?wkPpXrx0,j:mp~Sn?fmol", "0n,^$_>Mvb]W`7gKBf&mL`rN9BSt>DdIvE:%HF_Oz<s.%]D&uL5EuLeNCig", "c6lZ:c{l:<@Bf>>", '?jW+N0*lD82t"{dgeE8UP+Eoa8?Z+6^.$kb.L`JXR,Uc")yKE?wQ%G9', '@*Bhc1<;l>~3F)bn_k"`MjeWQ"E|t@8CJ9', "dj:|H`/kdWhl;W%&Na+EhuwlKi}euI`]zf2Q", 'faC]<{an.,[eDKF7o~d%Vs@g]6[mZP3"7fZE', '0wFc?U|lPV$06q)%gasZ.ING^juM>K3"DV*p~m9', '"K.zL?qX@jX>zT7ID|d+,', 'ya2cQuY.A"', '@POo}!@l"VL7jPD2|f?Qj@ls*|}e4PIln.Bh~rgV08eB2D', "lE].A{@,aj}w9R7*YH^EQ@_V!jhT%)11VM", "r5Pzu{xsSvWpTQ{g{<7yy1h;c6!u;Uh", "35lQ1?~HCty8qRv%+@lU23h&R8=2M", "bKj`O/6v#xz/PPAgcimq:cH/)E)#&~E", '`?Fc1UBVUB^c"6e28?R|8o2NOx@a"K3nzQlc!U9', '[tIz3c)Z}vx3^PSnr58Q1URD,"dc/6WK', "NH;Zmcq8$6j6T@..Cgcm.AMILbo", "}hP.FUW8S", "^g1%>iIGmiL3=6]&rSRy5jzsbte,4Gf1mC<.#~Qx6BX,f(Q1qYsQA{9", "EHJhmi67;>naew&,m2h!riAIBV}mHpKCn>^U6rbX;B*6M", "{SOz>r,D", "cbphmWiC", "5?FQI/lD", "<aS0YeZM<[X", 'P.f#.&8l8"W', "2ZS0cLbvrD^", "2Z/G]e[2il", "^arNEF%lH$q;x+$kUnHD", "ryoBOp6qe$BX>q?o&sMD", "O~:8nkby@l]=1Yj/Un_H", 'GQYHT=83U$4hCZD"n0BH', "_/=k=}9n", "qWz9OHCn", "7s+5p}in", ">{n7v3s", "p7Th!beW", "7?r8=%oW", "q:Jz)FBW", "q:qn7", "bv|G]mNzYw4?(&Vf+ve/&JA", "t)voFc29Z|C]wLPz5=*HD24}>Oqx~NE", 'dzaCY<"5OG?HX@EUWzu!@R;', "ns!5]?OXmiEwt{C_L|oP&OZx`%v[=Ab", "%uJWDk{LOM6>?]h2F#3vj{7I,AKq;V}", "xX<9`.dVP;I)9Rmzr*<j9O:V.x;", "1~HM^(G", "4xVUN7WJ", "wA^H", "`XhS?E,e", "o0%?1FQH", "YB3Z1SOH", "Dfn`0}PY", "p0EA?8UH", "N=F.??!k$Ps", "Q5zNd)Xq", "je4)&_cK", "NM2]a_IK", "0efY", "ee=DP_sK", "_?BE}", "8eX0>E=", "8eZ(mwWK", "He>Y", "SICzm>TR", "W57W4OB#W9", "`4oAf*kR", "^U<d", "X5gdT", "*10d", "<4DWhio", ":I/yJVkR"]), Mt(Pf = function(...hh) {
      Mt(hh[Pt[12]] = Pt[2], hh[Pt[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], hh[Pt[13]] = Pt[19], hh[-Pt[14]] = []);
      try {
        Mt(hh[Pt[13]] = Object, hh[-Pt[14]][Pt[25]]("".__proto__.constructor.name))
      } catch (yt) {}
      hh: for (hh[Pt[15]] = Pt[2]; hh[Pt[15]] < hh[Pt[16]][Pt[12]]; hh[Pt[15]]++) try {
        for (hh[Pt[13]] = hh[Pt[16]][hh[Pt[15]]](), hh[Pt[17]] = Pt[2]; hh[Pt[17]] < hh[-Pt[14]][Pt[12]]; hh[Pt[17]]++)
          if (typeof hh[Pt[13]][hh[-Pt[14]][hh[Pt[17]]]] === Pt[18]) continue hh;
        return hh[Pt[13]]
      } catch (yt) {}
      return hh[Pt[13]] || this
    }() || {}, rf = Pf.TextDecoder, Uf = Pf.Uint8Array, Af = Pf.vW, Mf = Pf.String || String, Ef = Pf.Array || Array, uf = function(...hh) {
      return Mt(hh[Pt[12]] = Pt[2], hh[Pt[1]] = new Ef(Pt[50]), hh[Pt[20]] = Mf[Pt[22]] || Mf.fromCharCode, hh[Pt[15]] = []),
        function(...bh) {
          for (Mt(bh[Pt[12]] = Pt[0], bh[Pt[16]] = Pt[19], bh[Pt[1]] = Pt[19], bh[Pt[20]] = bh[Pt[2]][Pt[12]], hh[Pt[15]][Pt[12]] = Pt[2]), bh[Pt[17]] = Pt[2]; bh[Pt[17]] < bh[Pt[20]];) Mt(bh[Pt[1]] = bh[Pt[2]][bh[Pt[17]]++], bh[Pt[1]] <= Pt[81] ? bh[Pt[16]] = bh[Pt[1]] : bh[Pt[1]] <= 223 ? bh[Pt[16]] = (bh[Pt[1]] & Pt[58]) << Pt[8] | bh[Pt[2]][bh[Pt[17]]++] & Pt[21] : bh[Pt[1]] <= 239 ? bh[Pt[16]] = (bh[Pt[1]] & Pt[59]) << Pt[24] | (bh[Pt[2]][bh[Pt[17]]++] & Pt[21]) << Pt[8] | bh[Pt[2]][bh[Pt[17]]++] & Pt[21] : Mf[Pt[22]] ? bh[Pt[16]] = (bh[Pt[1]] & Pt[23]) << Pt[60] | (bh[Pt[2]][bh[Pt[17]]++] & Pt[21]) << Pt[24] | (bh[Pt[2]][bh[Pt[17]]++] & Pt[21]) << Pt[8] | bh[Pt[2]][bh[Pt[17]]++] & Pt[21] : (bh[Pt[16]] = Pt[21], bh[Pt[17]] += Pt[4]), hh[Pt[15]][Pt[25]](hh[Pt[1]][bh[Pt[16]]] || (hh[Pt[1]][bh[Pt[16]]] = hh[Pt[20]](bh[Pt[16]]))));
          return hh[Pt[15]].join("")
        }
    }()), rt(104) + "1" in At && function(...hh) {
      Mt(hh[Pt[12]] = Pt[2], hh[Pt[28]] = function(...hh) {
        for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = hh[Pt[2]].length, hh[Pt[27]] = [], hh[Pt[4]] = Pt[2], hh[Pt[17]] = Pt[2], hh[Pt[2]].sort(((hh, bh) => hh - bh))), hh[Pt[26]] = Pt[2]; hh[Pt[26]] < hh[Pt[0]]; hh[Pt[26]]++)
          if (!(hh[Pt[26]] > Pt[2] && hh[Pt[2]][hh[Pt[26]]] === hh[Pt[2]][hh[Pt[26]] - Pt[0]]))
            for (Mt(hh[Pt[4]] = hh[Pt[26]] + Pt[0], hh[Pt[17]] = hh[Pt[0]] - Pt[0]); hh[Pt[4]] < hh[Pt[17]];)
              if (hh[Pt[2]][hh[Pt[26]]] + hh[Pt[2]][hh[Pt[4]]] + hh[Pt[2]][hh[Pt[17]]] < Pt[2]) hh[Pt[4]]++;
              else if (hh[Pt[2]][hh[Pt[26]]] + hh[Pt[2]][hh[Pt[4]]] + hh[Pt[2]][hh[Pt[17]]] > Pt[2]) hh[Pt[17]]--;
        else {
          for (hh[Pt[27]].push([hh[Pt[2]][hh[Pt[26]]], hh[Pt[2]][hh[Pt[4]]], hh[Pt[2]][hh[Pt[17]]]]); hh[Pt[4]] < hh[Pt[17]] && hh[Pt[2]][hh[Pt[4]]] === hh[Pt[2]][hh[Pt[4]] + Pt[0]];) hh[Pt[4]]++;
          for (; hh[Pt[4]] < hh[Pt[17]] && hh[Pt[2]][hh[Pt[17]]] === hh[Pt[2]][hh[Pt[17]] - Pt[0]];) hh[Pt[17]]--;
          Mt(hh[Pt[4]]++, hh[Pt[17]]--)
        }
        return hh[Pt[27]]
      }, console.log(hh[Pt[28]]))
    }(), (() => {
      function hh(...hh) {
        return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = function(...hh) {
          for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = '?VMnHD{Tu0(QJva.jl9"/tLPq#+IR,2BfUkpoFEO@3)1]|zY~N:yX8$_CW^iZ![brA6he=sK;4wc}Gg5S&*dm>x%<`7', hh[Pt[27]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[27]].length, hh[Pt[5]] = [], hh[-Pt[0]] = Pt[2], hh[Pt[8]] = Pt[2], hh[Pt[43]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[4]]; hh[Pt[41]]++)
            if (hh[Pt[42]] = hh[Pt[16]].indexOf(hh[Pt[27]][hh[Pt[41]]]), hh[Pt[42]] !== -Pt[0])
              if (hh[Pt[43]] < Pt[2]) hh[Pt[43]] = hh[Pt[42]];
              else {
                Mt(hh[Pt[43]] += hh[Pt[42]] * Pt[30], hh[-Pt[0]] |= hh[Pt[43]] << hh[Pt[8]], hh[Pt[8]] += (hh[Pt[43]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                do {
                  Mt(hh[Pt[5]].push(hh[-Pt[0]] & Pt[11]), hh[-Pt[0]] >>= Pt[10], hh[Pt[8]] -= Pt[10])
                } while (hh[Pt[8]] > Pt[23]);
                hh[Pt[43]] = -Pt[0]
              } return hh[Pt[43]] > -Pt[0] && hh[Pt[5]].push((hh[-Pt[0]] | hh[Pt[43]] << hh[Pt[8]]) & Pt[11]), Ut(hh[Pt[5]])
        }(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
      } [][Pt[12]] = Pt[2], rt(106) in At && function(...hh) {
        function bh(...hh) {
          return hh[Pt[12]] = Pt[0], hh[Pt[2]][Pt[0]] * Pt[38] + (hh[Pt[2]][Pt[2]] < Pt[2] ? Pt[37] | hh[Pt[2]][Pt[2]] : hh[Pt[2]][Pt[2]])
        }

        function Bh(...hh) {
          switch (hh[Pt[12]] = Pt[0], ((hh[Pt[2]] & Pt[37]) !== Pt[2]) * Pt[0] + (hh[Pt[2]] < Pt[2]) * Pt[27]) {
            case Pt[2]:
              return [hh[Pt[2]] % Pt[37], Math.trunc(hh[Pt[2]] / Pt[38])];
            case Pt[0]:
              return [hh[Pt[2]] % Pt[37] - Pt[37], Math.trunc(hh[Pt[2]] / Pt[38]) + Pt[0]];
            case Pt[27]:
              return [((hh[Pt[2]] + Pt[37]) % Pt[37] + Pt[37]) % Pt[37], Math.round(hh[Pt[2]] / Pt[38])];
            case Pt[4]:
              return [hh[Pt[2]] % Pt[37], Math.trunc(hh[Pt[2]] / Pt[38])]
          }
        }
        hh[Pt[12]] = Pt[2], Mt(hh[Pt[15]] = bh([Pt[27], Pt[17]]), hh[Pt[7]] = bh([Pt[0], Pt[27]]), hh[Pt[31]] = hh[Pt[15]] + hh[Pt[7]], hh[Pt[44]] = hh[Pt[31]] - hh[Pt[7]], hh[Pt[17]] = hh[Pt[44]] * Pt[27], hh[Pt[45]] = hh[Pt[17]] / Pt[27], console.log(Bh(hh[Pt[31]])), console.log(Bh(hh[Pt[44]])), console.log(Bh(hh[Pt[17]])), console.log(Bh(hh[Pt[45]])))
      }();
      const bh = Pt[5],
        Bh = hh(107) + hh(108) + hh(Pt[86]) + hh(110),
        xh = {
          [Pt[5]]: hh(111) + hh(112) + hh(113) + hh(114)
        },
        Vh = (...hh) => {
          function bh(...hh) {
            return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = function(...hh) {
              for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = 'GenqB#Swjf{*i!6Fgx8z`,HlVh4D)%LN9(/cT>$~XvKWAQt0CM;s+kIrUE&R=[:"PbZpmJaO}Yd_.5u@^?y<721|3]o', hh[Pt[46]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[46]].length, hh[-Pt[48]] = [], hh[Pt[26]] = Pt[2], hh[Pt[31]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[4]]; hh[Pt[41]]++)
                if (hh[-Pt[47]] = hh[Pt[0]].indexOf(hh[Pt[46]][hh[Pt[41]]]), hh[-Pt[47]] !== -Pt[0])
                  if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[-Pt[47]];
                  else {
                    Mt(hh[Pt[44]] += hh[-Pt[47]] * Pt[30], hh[Pt[26]] |= hh[Pt[44]] << hh[Pt[31]], hh[Pt[31]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                    do {
                      Mt(hh[-Pt[48]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[Pt[31]] -= Pt[10])
                    } while (hh[Pt[31]] > Pt[23]);
                    hh[Pt[44]] = -Pt[0]
                  } return hh[Pt[44]] > -Pt[0] && hh[-Pt[48]].push((hh[Pt[26]] | hh[Pt[44]] << hh[Pt[31]]) & Pt[11]), Ut(hh[-Pt[48]])
            }(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
          }
          hh[Pt[12]] = Pt[0], bh(Pt[6]) in At && function(...hh) {
            function Bh(...hh) {
              for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = 'MNJh})8`HX6S/%=A@to<j3I#;w,FWTVU:z.nRGb]xy&i*YuLvc|BKm9e2g!fO41s~$_qrd"k7>a^QEZ+PDp[l{?50C(', hh[Pt[49]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[49]].length, hh[-Pt[50]] = [], hh[Pt[26]] = Pt[2], hh[Pt[8]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[4]]; hh[Pt[41]]++)
                if (hh[Pt[5]] = hh[Pt[0]].indexOf(hh[Pt[49]][hh[Pt[41]]]), hh[Pt[5]] !== -Pt[0])
                  if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[Pt[5]];
                  else {
                    Mt(hh[Pt[44]] += hh[Pt[5]] * Pt[30], hh[Pt[26]] |= hh[Pt[44]] << hh[Pt[8]], hh[Pt[8]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                    do {
                      Mt(hh[-Pt[50]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[Pt[8]] -= Pt[10])
                    } while (hh[Pt[8]] > Pt[23]);
                    hh[Pt[44]] = -Pt[0]
                  } return hh[Pt[44]] > -Pt[0] && hh[-Pt[50]].push((hh[Pt[26]] | hh[Pt[44]] << hh[Pt[8]]) & Pt[11]), Ut(hh[-Pt[50]])
            }

            function xh(...hh) {
              return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Bh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
            }
            hh[Pt[12]] = Pt[2],
              function(...hh) {
                function Bh(...hh) {
                  for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = [], hh[Pt[27]] = Pt[2], hh[Pt[4]] = hh[Pt[2]].length, hh[Pt[17]] = Pt[19], hh[Pt[26]] = Pt[19]); hh[Pt[27]] < hh[Pt[4]];) Mt(hh[Pt[17]] = hh[Pt[2]].charCodeAt(hh[Pt[27]]++), hh[Pt[17]] >= Pt[55] && hh[Pt[17]] <= 56319 && hh[Pt[27]] < hh[Pt[4]] ? (hh[Pt[26]] = hh[Pt[2]].charCodeAt(hh[Pt[27]]++), (64512 & hh[Pt[26]]) == Pt[56] ? hh[Pt[16]].push(((hh[Pt[17]] & Pt[51]) << Pt[54]) + (hh[Pt[26]] & Pt[51]) + Pt[52]) : (hh[Pt[16]].push(hh[Pt[17]]), hh[Pt[27]]--)) : hh[Pt[16]].push(hh[Pt[17]]));
                  return hh[Pt[16]]
                }

                function xh(...bh) {
                  for (Mt(bh[Pt[12]] = Pt[0], bh[Pt[16]] = bh[Pt[2]].length, bh[Pt[1]] = -Pt[0], bh[Pt[20]] = Pt[19], bh[-Pt[53]] = ""); ++bh[Pt[1]] < bh[Pt[16]];) bh[Pt[20]] = bh[Pt[2]][bh[Pt[1]]], bh[Pt[20]] > 65535 && Mt(bh[Pt[20]] -= Pt[52], bh[-Pt[53]] += hh[Pt[0]](bh[Pt[20]] >>> Pt[54] & Pt[51] | Pt[55]), bh[Pt[20]] = Pt[56] | bh[Pt[20]] & Pt[51]), bh[-Pt[53]] += hh[Pt[0]](bh[Pt[20]]);
                  return bh[-Pt[53]]
                }

                function Vh(...hh) {
                  if (hh[Pt[12]] = Pt[0], hh[Pt[2]] >= Pt[55] && hh[Pt[2]] <= 57343) {
                    function Bh(...hh) {
                      for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = 's?WkEAc$8RhY+T0{oM^Vw5FHg7XQ}m3>n~:[Zal]e!2vItKdNr|*JzB/u;fU9pD1LC#O(&64x")qGbjy%PS@i,`.=_<', hh[Pt[1]] = "" + (hh[Pt[2]] || ""), hh[Pt[20]] = hh[Pt[1]].length, hh[Pt[15]] = [], hh[Pt[26]] = Pt[2], hh[Pt[8]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[20]]; hh[Pt[41]]++)
                        if (hh[Pt[57]] = hh[Pt[0]].indexOf(hh[Pt[1]][hh[Pt[41]]]), hh[Pt[57]] !== -Pt[0])
                          if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[Pt[57]];
                          else {
                            Mt(hh[Pt[44]] += hh[Pt[57]] * Pt[30], hh[Pt[26]] |= hh[Pt[44]] << hh[Pt[8]], hh[Pt[8]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                            do {
                              Mt(hh[Pt[15]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[Pt[8]] -= Pt[10])
                            } while (hh[Pt[8]] > Pt[23]);
                            hh[Pt[44]] = -Pt[0]
                          } return hh[Pt[44]] > -Pt[0] && hh[Pt[15]].push((hh[Pt[26]] | hh[Pt[44]] << hh[Pt[8]]) & Pt[11]), Ut(hh[Pt[15]])
                    }

                    function xh(...hh) {
                      return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Bh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                    }
                    throw Error(bh(116) + bh(117) + xh(118) + hh[Pt[2]].toString(Pt[87]).toUpperCase() + (xh(119) + xh(120) + xh(121) + xh(122)))
                  }
                }

                function kh(...bh) {
                  return bh[Pt[12]] = Pt[27], hh[Pt[0]](bh[Pt[2]] >> bh[Pt[0]] & Pt[21] | Pt[50])
                }

                function Oh(...bh) {
                  return bh[Pt[12]] = Pt[0], (4294967168 & bh[Pt[2]]) == Pt[2] ? hh[Pt[0]](bh[Pt[2]]) : (bh[Pt[16]] = "", (4294965248 & bh[Pt[2]]) == Pt[2] ? bh[Pt[16]] = hh[Pt[0]](bh[Pt[2]] >> Pt[8] & Pt[58] | Pt[70]) : (4294901760 & bh[Pt[2]]) == Pt[2] ? Mt(Vh(bh[Pt[2]]), bh[Pt[16]] = hh[Pt[0]](bh[Pt[2]] >> Pt[24] & Pt[59] | Pt[73]), bh[Pt[16]] += kh(bh[Pt[2]], Pt[8])) : (4292870144 & bh[Pt[2]]) == Pt[2] && Mt(bh[Pt[16]] = hh[Pt[0]](bh[Pt[2]] >> Pt[60] & Pt[23] | Pt[76]), bh[Pt[16]] += kh(bh[Pt[2]], Pt[24]), bh[Pt[16]] += kh(bh[Pt[2]], Pt[8])), bh[Pt[16]] += hh[Pt[0]](bh[Pt[2]] & Pt[21] | Pt[50]), bh[Pt[16]])
                }

                function vh(...hh) {
                  for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = Bh(hh[Pt[2]]), hh[-Pt[61]] = hh[Pt[16]].length, hh[Pt[4]] = -Pt[0], hh[Pt[62]] = Pt[19], hh[Pt[7]] = ""); ++hh[Pt[4]] < hh[-Pt[61]];) Mt(hh[Pt[62]] = hh[Pt[16]][hh[Pt[4]]], hh[Pt[7]] += Oh(hh[Pt[62]]));
                  return hh[Pt[7]]
                }

                function Zh(...bh) {
                  function Bh(...hh) {
                    for (Mt(hh[Pt[12]] = Pt[0], hh[-Pt[63]] = '{IMdgOSPHGpTEniDWtX4FU"39_51@&,AoY~e6zj[)fh+mB(;?L|*Ja.lsK7C=Nr>Zq]kR:Q0$b2Vc^w8x}%vu`#<!/y', hh[Pt[1]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[1]].length, hh[-Pt[65]] = [], hh[Pt[26]] = Pt[2], hh[-Pt[64]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[4]]; hh[Pt[41]]++)
                      if (hh[Pt[45]] = hh[-Pt[63]].indexOf(hh[Pt[1]][hh[Pt[41]]]), hh[Pt[45]] !== -Pt[0])
                        if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[Pt[45]];
                        else {
                          Mt(hh[Pt[44]] += hh[Pt[45]] * Pt[30], hh[Pt[26]] |= hh[Pt[44]] << hh[-Pt[64]], hh[-Pt[64]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                          do {
                            Mt(hh[-Pt[65]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[-Pt[64]] -= Pt[10])
                          } while (hh[-Pt[64]] > Pt[23]);
                          hh[Pt[44]] = -Pt[0]
                        } return hh[Pt[44]] > -Pt[0] && hh[-Pt[65]].push((hh[Pt[26]] | hh[Pt[44]] << hh[-Pt[64]]) & Pt[11]), Ut(hh[-Pt[65]])
                  }

                  function xh(...hh) {
                    return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Bh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                  }
                  if (bh[Pt[12]] = Pt[2], hh[Pt[27]] >= hh[Pt[50]]) {
                    function Vh(...hh) {
                      for (Mt(hh[Pt[12]] = Pt[0], hh[-Pt[66]] = 'ATB:1w6g7c;fK%iW.bto]$Zpz=_d*`e/Gk(V0PFhvO9R>xsyU+C}j[,L^q2uX&DY)4an38Q!~HN<mr5I?S#|J"@{lEM', hh[Pt[6]] = "" + (hh[Pt[2]] || ""), hh[Pt[20]] = hh[Pt[6]].length, hh[Pt[17]] = [], hh[-Pt[67]] = Pt[2], hh[-Pt[68]] = Pt[2], hh[Pt[23]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[20]]; hh[Pt[41]]++)
                        if (hh[Pt[45]] = hh[-Pt[66]].indexOf(hh[Pt[6]][hh[Pt[41]]]), hh[Pt[45]] !== -Pt[0])
                          if (hh[Pt[23]] < Pt[2]) hh[Pt[23]] = hh[Pt[45]];
                          else {
                            Mt(hh[Pt[23]] += hh[Pt[45]] * Pt[30], hh[-Pt[67]] |= hh[Pt[23]] << hh[-Pt[68]], hh[-Pt[68]] += (hh[Pt[23]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                            do {
                              Mt(hh[Pt[17]].push(hh[-Pt[67]] & Pt[11]), hh[-Pt[67]] >>= Pt[10], hh[-Pt[68]] -= Pt[10])
                            } while (hh[-Pt[68]] > Pt[23]);
                            hh[Pt[23]] = -Pt[0]
                          } return hh[Pt[23]] > -Pt[0] && hh[Pt[17]].push((hh[-Pt[67]] | hh[Pt[23]] << hh[-Pt[68]]) & Pt[11]), Ut(hh[Pt[17]])
                    }

                    function kh(...hh) {
                      return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Vh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                    }
                    throw Error(kh(123))
                  }
                  if (Mt(bh[Pt[69]] = hh[Pt[17]][hh[Pt[27]]] & Pt[11], hh[Pt[27]]++), (bh[Pt[69]] & Pt[70]) == Pt[50]) return bh[Pt[69]] & Pt[21];
                  throw Error(xh(124))
                }

                function Rh(...Bh) {
                  if (Mt(Bh[Pt[12]] = Pt[2], Bh[Pt[16]] = Pt[19], Bh[Pt[1]] = Pt[19], Bh[Pt[27]] = Pt[19], Bh[Pt[15]] = Pt[19], Bh[Pt[7]] = Pt[19]), hh[Pt[27]] > hh[Pt[50]]) {
                    function xh(...hh) {
                      for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = ';ZAbiGPefInUrch}8d^gYBD%5=.TlMu!C]XE7_k~z>twjS&2:W+Q|[q/vJyL(@,O9?6KVxmp*$"4<1s#HF0aR)`3{oN', hh[Pt[71]] = "" + (hh[Pt[2]] || ""), hh[Pt[20]] = hh[Pt[71]].length, hh[Pt[15]] = [], hh[Pt[26]] = Pt[2], hh[Pt[72]] = Pt[2], hh[Pt[23]] = -Pt[0]), hh[Pt[10]] = Pt[2]; hh[Pt[10]] < hh[Pt[20]]; hh[Pt[10]]++)
                        if (hh[Pt[45]] = hh[Pt[16]].indexOf(hh[Pt[71]][hh[Pt[10]]]), hh[Pt[45]] !== -Pt[0])
                          if (hh[Pt[23]] < Pt[2]) hh[Pt[23]] = hh[Pt[45]];
                          else {
                            Mt(hh[Pt[23]] += hh[Pt[45]] * Pt[30], hh[Pt[26]] |= hh[Pt[23]] << hh[Pt[72]], hh[Pt[72]] += (hh[Pt[23]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                            do {
                              Mt(hh[Pt[15]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[Pt[72]] -= Pt[10])
                            } while (hh[Pt[72]] > Pt[23]);
                            hh[Pt[23]] = -Pt[0]
                          } return hh[Pt[23]] > -Pt[0] && hh[Pt[15]].push((hh[Pt[26]] | hh[Pt[23]] << hh[Pt[72]]) & Pt[11]), Ut(hh[Pt[15]])
                    }

                    function kh(...hh) {
                      return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = xh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                    }
                    throw Error(kh(125))
                  }
                  if (hh[Pt[27]] == hh[Pt[50]]) return Pt[83];
                  if (Mt(Bh[Pt[16]] = hh[Pt[17]][hh[Pt[27]]] & Pt[11], hh[Pt[27]]++), (Bh[Pt[16]] & Pt[50]) == Pt[2]) return Bh[Pt[16]];
                  if ((Bh[Pt[16]] & Pt[73]) == Pt[70]) {
                    if (Mt(Bh[Pt[1]] = Zh(), Bh[Pt[7]] = (Bh[Pt[16]] & Pt[58]) << Pt[8] | Bh[Pt[1]]), Bh[Pt[7]] >= Pt[50]) return Bh[Pt[7]];
                    {
                      function Oh(...hh) {
                        for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = 'z9);:%>CPRU+b4f&ln<Z]d@BXTLq^HIk5(=/N_u~s3KpcGQY*{io#r1Fj,2E|Ae`mvwWD"h8a6O0?JtM[xV!.gy7}S$', hh[Pt[27]] = "" + (hh[Pt[2]] || ""), hh[-Pt[74]] = hh[Pt[27]].length, hh[Pt[15]] = [], hh[Pt[75]] = Pt[2], hh[Pt[31]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[10]] = Pt[2]; hh[Pt[10]] < hh[-Pt[74]]; hh[Pt[10]]++)
                          if (hh[Pt[45]] = hh[Pt[0]].indexOf(hh[Pt[27]][hh[Pt[10]]]), hh[Pt[45]] !== -Pt[0])
                            if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[Pt[45]];
                            else {
                              Mt(hh[Pt[44]] += hh[Pt[45]] * Pt[30], hh[Pt[75]] |= hh[Pt[44]] << hh[Pt[31]], hh[Pt[31]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                              do {
                                Mt(hh[Pt[15]].push(hh[Pt[75]] & Pt[11]), hh[Pt[75]] >>= Pt[10], hh[Pt[31]] -= Pt[10])
                              } while (hh[Pt[31]] > Pt[23]);
                              hh[Pt[44]] = -Pt[0]
                            } return hh[Pt[44]] > -Pt[0] && hh[Pt[15]].push((hh[Pt[75]] | hh[Pt[44]] << hh[Pt[31]]) & Pt[11]), Ut(hh[Pt[15]])
                      }

                      function vh(...hh) {
                        return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Oh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                      }
                      throw Error(vh(Pt[36]))
                    }
                  }
                  if ((Bh[Pt[16]] & Pt[76]) == Pt[73]) {
                    if (Mt(Bh[Pt[1]] = Zh(), Bh[Pt[27]] = Zh(), Bh[Pt[7]] = (Bh[Pt[16]] & Pt[59]) << Pt[24] | Bh[Pt[1]] << Pt[8] | Bh[Pt[27]]), Bh[Pt[7]] >= 2048) return Vh(Bh[Pt[7]]), Bh[Pt[7]];
                    {
                      function Rh(...hh) {
                        for (Mt(hh[Pt[12]] = Pt[0], hh[-Pt[77]] = '8UmsZAThv0d)}4ajY%f7DS1.L!FPH(NGWg;Be2lQuCz:|wx&<]M3"Eco@X[6#Vt,OK>_r^5p*+{ykb?=qI`Ji~n9$R/', hh[Pt[27]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[27]].length, hh[-Pt[80]] = [], hh[Pt[7]] = Pt[2], hh[-Pt[79]] = Pt[2], hh[-Pt[78]] = -Pt[0]), hh[Pt[10]] = Pt[2]; hh[Pt[10]] < hh[Pt[4]]; hh[Pt[10]]++)
                          if (hh[Pt[5]] = hh[-Pt[77]].indexOf(hh[Pt[27]][hh[Pt[10]]]), hh[Pt[5]] !== -Pt[0])
                            if (hh[-Pt[78]] < Pt[2]) hh[-Pt[78]] = hh[Pt[5]];
                            else {
                              Mt(hh[-Pt[78]] += hh[Pt[5]] * Pt[30], hh[Pt[7]] |= hh[-Pt[78]] << hh[-Pt[79]], hh[-Pt[79]] += (hh[-Pt[78]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                              do {
                                Mt(hh[-Pt[80]].push(hh[Pt[7]] & Pt[11]), hh[Pt[7]] >>= Pt[10], hh[-Pt[79]] -= Pt[10])
                              } while (hh[-Pt[79]] > Pt[23]);
                              hh[-Pt[78]] = -Pt[0]
                            } return hh[-Pt[78]] > -Pt[0] && hh[-Pt[80]].push((hh[Pt[7]] | hh[-Pt[78]] << hh[-Pt[79]]) & Pt[11]), Ut(hh[-Pt[80]])
                      }

                      function nh(...hh) {
                        return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Rh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
                      }
                      throw Error(nh(Pt[81]))
                    }
                  }
                  if ((248 & Bh[Pt[16]]) == Pt[76] && (Mt(Bh[Pt[1]] = Zh(), Bh[Pt[27]] = Zh(), Bh[Pt[15]] = Zh(), Bh[Pt[7]] = (Bh[Pt[16]] & Pt[23]) << Pt[60] | Bh[Pt[1]] << Pt[24] | Bh[Pt[27]] << Pt[8] | Bh[Pt[15]]), Bh[Pt[7]] >= Pt[52] && Bh[Pt[7]] <= 1114111)) return Bh[Pt[7]];
                  throw Error(bh(Pt[50]))
                }

                function nh(...bh) {
                  for (Mt(bh[Pt[12]] = Pt[0], hh[Pt[17]] = Bh(bh[Pt[2]]), hh[Pt[50]] = hh[Pt[17]].length, hh[Pt[27]] = Pt[2], bh[Pt[16]] = [], bh[Pt[82]] = Pt[19]);
                    (bh[Pt[82]] = Rh()) !== Pt[83];) bh[Pt[16]].push(bh[Pt[82]]);
                  return xh(bh[Pt[16]])
                }
                Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = String.fromCharCode), Mt(hh[Pt[17]] = Pt[19], hh[Pt[50]] = Pt[19], hh[Pt[27]] = Pt[19]), Mt(hh[Pt[2]].version = bh(129), hh[Pt[2]].encode = vh, hh[Pt[2]].decode = nh)
              }(typeof exports === xh(130) + xh(131) ? this.utf8 = {} : exports)
          }();
          const Bh = xh[hh[Pt[2]]];
          if (!Bh) {
            function Vh(...hh) {
              for (Mt(hh[Pt[12]] = Pt[0], hh[-Pt[77]] = 'YfHLBograhZqlMjuTC6]O[_vd:wJ(pD1AcxN#7~^<GQ0yn"?@*UE+i/bX!m{.3zKP)>=8;4FW9IS`|%2},&$kRVtes5', hh[Pt[84]] = "" + (hh[Pt[2]] || ""), hh[-Pt[85]] = hh[Pt[84]].length, hh[Pt[17]] = [], hh[Pt[5]] = Pt[2], hh[Pt[31]] = Pt[2], hh[Pt[44]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[-Pt[85]]; hh[Pt[41]]++)
                if (hh[-Pt[5]] = hh[-Pt[77]].indexOf(hh[Pt[84]][hh[Pt[41]]]), hh[-Pt[5]] !== -Pt[0])
                  if (hh[Pt[44]] < Pt[2]) hh[Pt[44]] = hh[-Pt[5]];
                  else {
                    Mt(hh[Pt[44]] += hh[-Pt[5]] * Pt[30], hh[Pt[5]] |= hh[Pt[44]] << hh[Pt[31]], hh[Pt[31]] += (hh[Pt[44]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                    do {
                      Mt(hh[Pt[17]].push(hh[Pt[5]] & Pt[11]), hh[Pt[5]] >>= Pt[10], hh[Pt[31]] -= Pt[10])
                    } while (hh[Pt[31]] > Pt[23]);
                    hh[Pt[44]] = -Pt[0]
                  } return hh[Pt[44]] > -Pt[0] && hh[Pt[17]].push((hh[Pt[5]] | hh[Pt[44]] << hh[Pt[31]]) & Pt[11]), Ut(hh[Pt[17]])
            }

            function kh(...hh) {
              return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = Vh(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
            }

            function Oh(...hh) {
              Mt(hh[Pt[12]] = Pt[2], hh[Pt[20]] = function(...hh) {
                for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = hh[Pt[2]].length, hh[Pt[1]] = [], hh[Pt[20]] = Pt[2]), hh[Pt[15]] = Pt[2]; hh[Pt[15]] < hh[Pt[0]]; hh[Pt[15]]++) hh[Pt[1]].push(hh[Pt[15]] !== Pt[2] && hh[Pt[2]][hh[Pt[15]]] > hh[Pt[2]][hh[Pt[15]] - Pt[0]] ? hh[Pt[1]][hh[Pt[15]] - Pt[0]] + Pt[0] : Pt[0]);
                for (hh[Pt[86]] = hh[Pt[0]] - Pt[0]; hh[Pt[86]] >= Pt[2]; hh[Pt[86]]--) hh[Pt[86]] !== hh[Pt[0]] - Pt[0] && hh[Pt[2]][hh[Pt[86]]] > hh[Pt[2]][hh[Pt[86]] + Pt[0]] && (hh[Pt[1]][hh[Pt[86]]] = Math.max(hh[Pt[1]][hh[Pt[86]]], hh[Pt[1]][hh[Pt[86]] + Pt[0]] + Pt[0])), hh[Pt[20]] += hh[Pt[1]][hh[Pt[86]]];
                return hh[Pt[20]]
              }, console.log(hh[Pt[20]]))
            }
            throw bh(132) + "A" in At && Oh(), new Error(kh(133) + kh(134) + kh(135) + kh(136) + " v" + hh[Pt[2]])
          }
          return [Pt[2], Pt[0], Pt[27], Pt[4], Pt[17], Pt[26], Pt[8], Pt[23]].map(((...hh) => (hh[Pt[12]] = Pt[0], parseInt(Bh[bh(137)](hh[Pt[2]] * Pt[10], hh[Pt[2]] * Pt[10] + Pt[10]), Pt[87]))))
        };
      Mt(St = (...hh) => (hh[Pt[12]] = Pt[0], hh[Pt[2]] >= bh), Nt = (...hh) => {
        function bh(...hh) {
          return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = function(...hh) {
            for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[0]] = '=qKAlGBgQDY^SfCeznj@Z>48,LWN%}H90+I!T*c<&a"Mu$5P:vs?7{])62JUyi1dkt|o_`~#FO;rE(mRVwxX/3b.hp[', hh[Pt[27]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[27]].length, hh[Pt[89]] = [], hh[Pt[26]] = Pt[2], hh[-Pt[88]] = Pt[2], hh[Pt[49]] = -Pt[0]), hh[Pt[10]] = Pt[2]; hh[Pt[10]] < hh[Pt[4]]; hh[Pt[10]]++)
              if (hh[Pt[5]] = hh[Pt[0]].indexOf(hh[Pt[27]][hh[Pt[10]]]), hh[Pt[5]] !== -Pt[0])
                if (hh[Pt[49]] < Pt[2]) hh[Pt[49]] = hh[Pt[5]];
                else {
                  Mt(hh[Pt[49]] += hh[Pt[5]] * Pt[30], hh[Pt[26]] |= hh[Pt[49]] << hh[-Pt[88]], hh[-Pt[88]] += (hh[Pt[49]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                  do {
                    Mt(hh[Pt[89]].push(hh[Pt[26]] & Pt[11]), hh[Pt[26]] >>= Pt[10], hh[-Pt[88]] -= Pt[10])
                  } while (hh[-Pt[88]] > Pt[23]);
                  hh[Pt[49]] = -Pt[0]
                } return hh[Pt[49]] > -Pt[0] && hh[Pt[89]].push((hh[Pt[26]] | hh[Pt[49]] << hh[-Pt[88]]) & Pt[11]), Ut(hh[Pt[89]])
          }(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
        }
        hh[Pt[12]] = Pt[27], bh(138) + "x" in At && function(...hh) {
          var bh;
          Mt(hh[Pt[12]] = Pt[2], bh = function(...hh) {
            Mt(hh[Pt[12]] = Pt[0], this.capacity = hh[Pt[2]], this.length = Pt[2], this.map = {}, this.head = Pt[90], this.tail = Pt[90])
          }, bh.prototype.get = function(...hh) {
            var bh;
            return Mt(hh[Pt[12]] = Pt[0], bh = this.map[hh[Pt[2]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -Pt[0]
          }, bh.prototype.put = function(...hh) {
            Mt(hh[Pt[12]] = Pt[27], this.map[hh[Pt[2]]] ? (this.remove(this.map[hh[Pt[2]]]), this.insert(hh[Pt[2]], hh[Pt[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh[Pt[2]], hh[Pt[0]])) : (this.insert(hh[Pt[2]], hh[Pt[0]]), this.length++))
          }, bh.prototype.remove = function(...hh) {
            Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = hh[Pt[2]].prev, hh[Pt[77]] = hh[Pt[2]].next), hh[Pt[77]] && (hh[Pt[77]].prev = hh[Pt[16]]), hh[Pt[16]] && (hh[Pt[16]].next = hh[Pt[77]]), this.head === hh[Pt[2]] && (this.head = hh[Pt[77]]), this.tail === hh[Pt[2]] && (this.tail = hh[Pt[16]]), delete this.map[hh[Pt[2]].key]
          }, bh.prototype.insert = function(...hh) {
            Mt(hh[Pt[12]] = Pt[27], hh[Pt[27]] = new List(hh[Pt[2]], hh[Pt[0]]), this.tail ? (this.tail.next = hh[Pt[27]], hh[Pt[27]].prev = this.tail, this.tail = hh[Pt[27]]) : (this.tail = hh[Pt[27]], this.head = hh[Pt[27]]), this.map[hh[Pt[2]]] = hh[Pt[27]])
          }, console.log(bh))
        }();
        const Bh = crypto[bh(Pt[62]) + bh(140) + bh(141)](new Uint8Array(st)),
          xh = Jt[Pt[20]][bh(142) + bh(143)](hh[Pt[0]], {
            [bh(144)]: Pt[0]
          });
        Ft(Vh(hh[Pt[2]]), Bh, Pt[0], xh);
        const kh = new Uint8Array(st + xh[bh(145)]);
        return Mt(kh[bh(Pt[91])](Bh), kh[bh(Pt[91])](xh, st)), kh
      }, gt = (...hh) => {
        function bh(...hh) {
          return hh[Pt[12]] = Pt[0], typeof Gt[hh[Pt[2]]] === Pt[18] ? Gt[hh[Pt[2]]] = function(...hh) {
            for (Mt(hh[Pt[12]] = Pt[0], hh[Pt[16]] = 'o|RxU0^]#Ad$Bg7Ir`ZwC9LSqJT.X:DWyl8!pv_@4eE;~<Pf3Mk1QF+hYan/5,G2?&b{*HiN)ju=VzmKO>t(%s[}"6c', hh[Pt[27]] = "" + (hh[Pt[2]] || ""), hh[Pt[4]] = hh[Pt[27]].length, hh[Pt[15]] = [], hh[Pt[7]] = Pt[2], hh[Pt[31]] = Pt[2], hh[Pt[23]] = -Pt[0]), hh[Pt[41]] = Pt[2]; hh[Pt[41]] < hh[Pt[4]]; hh[Pt[41]]++)
              if (hh[Pt[5]] = hh[Pt[16]].indexOf(hh[Pt[27]][hh[Pt[41]]]), hh[Pt[5]] !== -Pt[0])
                if (hh[Pt[23]] < Pt[2]) hh[Pt[23]] = hh[Pt[5]];
                else {
                  Mt(hh[Pt[23]] += hh[Pt[5]] * Pt[30], hh[Pt[7]] |= hh[Pt[23]] << hh[Pt[31]], hh[Pt[31]] += (hh[Pt[23]] & Pt[32]) > Pt[33] ? Pt[34] : Pt[35]);
                  do {
                    Mt(hh[Pt[15]].push(hh[Pt[7]] & Pt[11]), hh[Pt[7]] >>= Pt[10], hh[Pt[31]] -= Pt[10])
                  } while (hh[Pt[31]] > Pt[23]);
                  hh[Pt[23]] = -Pt[0]
                } return hh[Pt[23]] > -Pt[0] && hh[Pt[15]].push((hh[Pt[7]] | hh[Pt[23]] << hh[Pt[31]]) & Pt[11]), Ut(hh[Pt[15]])
          }(yt[hh[Pt[2]]]) : Gt[hh[Pt[2]]]
        }
        if (hh[Pt[12]] = Pt[27], hh[Pt[0]][bh(147)] < st) throw new Error(Bh);
        const xh = new Uint8Array(hh[Pt[0]][bh(Pt[92])](st));
        Ft(Vh(hh[Pt[2]]), hh[Pt[0]][bh(Pt[92])](Pt[2], st), Pt[0], xh);
        const kh = new(Jt[Pt[20]][bh(Pt[57]) + Pt[7]])({
          [bh(Pt[14])]: !0
        });
        if (kh[bh(151)](xh), kh[bh(152)] || !kh[bh(153)]) throw new Error(Bh);
        return kh[bh(154)]
      })
    })();
    var Et = Bh(43117);
    let ut;
    var hf, bf;
    const Bf = ["b", 0, 1, 248, "c", 178, "i", 7, "e", 6, 4, 8, 255, "length", 226, 3, "a", "undefined", void 0, 2, 63, "fromCodePoint", 12, "push", 62, 167, 213, 119, "k", 10, 9, "g", 91, 8191, 88, 13, 14, 238, 5, 155, "h", 171, null, 26, "vW", 82, 83, 108, 78, 79, 80, 81, "version"];

    function xf(...hh) {
      return hh[Bf[13]] = Bf[2], typeof rf !== Bf[17] && rf ? (new rf).decode(new Uf(hh[Bf[1]])) : typeof Af !== Bf[17] && Af ? Af.from(hh[Bf[1]]).toString("utf-8") : uf(hh[Bf[1]])
    }

    function Vf() {}

    function kf() {
      kf = function() {}
    }

    function Of(hh) {
      const bh = [];
      for (const Bh of Object.keys(hh)) {
        const xh = hh[Bh];
        for (const hh of Object.keys(xh)) bh.push({
          WB: Bh,
          name: hh,
          ...xh[hh]
        })
      }
      return bh
    }
    kf(hf = {}, bf = ['wtpOWO5}s{#l_*QwK8]xWJ/US$Y{4]3"kkYN^YHxE`oh{P8+O;T', "$<1A$l}=R!fs.ht3x%Fv2<o9^0S7.+q9s<e/[hi", '<|Ko`Ry!@5W~*8L"`8vJmXpa`1}vf78"G{Q^^UOl0F&0#:Qqe*e^8D$)', "J!nxYt)~S$(1qD}uW@$xXaR4i!hx9Z|q{r?Oq/04[K21NTm3;s=", "QTy<qex}h.X?~74+/`uJw}JzX;jNEXI4_L]LjA>~lfl5OA`v`sgL@ba4wF", 'Q",7)Ek9uFH{rF"qf<,72e>rnF,ai', "@oto3O/3I;L/]T", "(<c`iQgxi!xA@]X6K#Gz6hDx}Nooa)5^6w0L?EYl6*7T*P", '$!:N5:|x"$', 'C`Uv"ZA{R%S|YBY4_nkO9Y%5c$4Tp*Ovw(s<,J;"r09T4((wD`T', "GZ_O)LxgKtdr0CEwF/|].+dz%0^k3V}u81}Ou3PFxX;a>T&.}2EVC#F=", "Fw5GzD/F/{1z/(93/K`7=EGsPF&bi", 'ukw<U,4sfCB/UC=~T<{ARk/F@0rkCT/2itso"YLr0f3l"]G', "dkMv5HJ{(sFa:Dj1:T1<#uBLT`/lnC/wt#i`jr$9]", "42y/na`l{!|SMY#4a$M5mX$Jsshs4(RuH^PG", "4!Nea~R#N:QtLls6Nye]{t4.}dy$FEu+|Kv`?sWx[Ki>s+.q_`$xiLw!K`~", "[n0L<E:)", "rtDc`k]N|Fd{9To", "$C{#$J7.41^$MX*w8ZMPXA|lpF+c_P", "IX<c5A~Jw17T#*=1D*47g+N9P.;ql9{q", "%[9OX:i", "EOrMR~^~=%}MM7]9uK9gatP4cFvqT+&21#*GQ,]6v{Yx+8Yq:`T", "E(K#yX!{@?,lG7]8v<ygz};F?Kuk3)I3u(vJStg=", "m$w<JB8G#C(MmCN", 'xw#HQ+p|#fe?~YUwF/eGoa$)R<GFu223U6izKuo6btua^(Z"tw|]', "E@GJ<?W|V<1l+:Ovy(0^[#h9:1|Mi((2l(THq/UtjCxvAT", "it<vy3vsb!J", "><vJGV(Q../", "XX@Mokt}n`~lm]", "J$B^>kiNJ.fO<*x3e@BOe+RaoSZ/68>$;=", "d`CHyJ4l=`", "MoUV&bVfGFNnr8<4Qi", 'sKPJ+8v.~fTDE}Q4[nw/jA:wHXR;WbB8ck"7jR;.H?K{Ql;.', "N||MSka#H;^k9Xp4#t^xEZpl0.wXZ:pqo!y/^Z!NX18ci%xzbK9gDH[=", "AnRye@j#_F(/A%42dv#5,/n9j`*gLlI6Ln[A?a`=e;GKLls|@2S7X#Ero", "(wLy#:{rG", "Zo?<UUy~a{Y{L/L+v=", "|t)#%t1GS1Aj1DB+,(<ch@H40<,l6*S$w[wz7", "#!m/cEp=^1XH/8k6Nys`,<i", "R*hy@bizpF`K/>={#`ZMocyfMkL5BFjz0=", "><Pvt5Jn^*S>mXC3pBJG", 'pkLPD(ZlKs9M32!+L*[x~ecG%%l3)"M.T`DGvDD4S*IL)V?^hi', "J`/#|Mew9$0M(YP.A?c^BlIq}52AgTi8HqfO%Yyb0FR%hRx1tkAo(Ey)", 'TLFLTAMw~f6JU(g2mklv:H6b[1X3|)L"r89zJrG.o', "$rDL:qQL=t.v}+>2vw+^83/4PS&cV8*wK|`7o50xY`", 'XTjPB(u=%!xA:/z6is@GkL_JeXm.(X.7gk,#MM5F=C~aO"f{c(0J8wD=', 'O|Ne?A()`k]AU9w{u$HZ&hFs..B_!X|q(8r^mXvsY`{7)"e23tW<D#dno', "Cw_JFMvlasyv5(U7B((`qORG,d2St]", ')]gyHVO4M1Q%=C;u5KnLCuM:=%gN:"n9d6rv9MFG[K;:tCi~.=', "F2evnqpxI1V1gBd8RB#HOC83lF1A=", "~tj55u[3`KUs[BC|soc/BqZt>!", "H;f`%ceJ{!SFqFs|HK=", "IO!S@8:bhCHrO]X4wL)A[DcFb`_S{R9qDqy<:#w!=<)zwXxx`{1<UVrzo", "C^7xfE(QE<cJ[hN", "1wg5$+!N7150p2M2MnLHQUyf$fSgE9i6?XtNrn}3H5yMe/F", 'yq2g"+aGPSwaZ*Jww#8JybV)?KZr0~v1BozJFML9iCEy(%94h#|<n(i', "w#bOy<mrY.cO;hj1ix&LLR$)8:sX=", "<**J;l54UFyJqP;2QBFJgc6!~`", 'Fs+JW,rJ,`6b%ZE^"=', "d(0cZaAQe{(l8DPv6t0J@DfnUFC]fY~zot;H7Y[loShx=", "{Zs<k5v.`S", "*y<JjkT.cfYCNZ?63TnP`(M{I$", "QuHLzJLJ]", "*]JLjq$)", '.y=<^3q)YC"::Dj8PC]P=C=l<:dOh/o87|{yH("4i`mLP~"3:@yO<Bi', ",Cp/,UEw.<e5&7D|y((<.lIJPF0vM7<4Kv)", "]!8GWOo~:XKBC(s8", "5Z7xV814k?`A6F@2||!x[BOxSXX", "=%*MGRq~|$cv[2M2*]w<WtLqy%tXBREwbTs/J8I!y`69=", '2%Hv7w$:"$1ox(~z0xNz^wDlR`N:[+NvJ<cOLk#}&k(98AUw', ".x^H$VUl=s(/$Tp4=CzcaZyJIk#Of%=85i", "8Z&G>kT4O1", "!ZPv`R5=", "xwq#ZLxl1t&SK(*w", ".{TP]5eJ&N7oEZE7>ZjPOCG5`kL3z/pxf#)", "o2Yx`~F=", "JkUJA#Kt", "vdjaYR5:", "ciV{V", "51[_(Yf:", "SYm{.NG:", "X_HTE", "SYm{;7J:", "BJl*9", "E|iT21N[", "nkj!776[", "%4W.IYmE", "%,a;", "3153=0bT3l", "310x8sf:", "3|%T", "PWXFdf1:", "3|C*"]), kf(Pf = function(...hh) {
        kf(hh[Bf[13]] = Bf[1], hh[Bf[16]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], hh[-Bf[14]] = Bf[18], hh[Bf[4]] = []);
        try {
          kf(hh[-Bf[14]] = Object, hh[Bf[4]][Bf[23]]("".__proto__.constructor.name))
        } catch (bf) {}
        hh: for (hh[Bf[15]] = Bf[1]; hh[Bf[15]] < hh[Bf[16]][Bf[13]]; hh[Bf[15]]++) try {
          for (hh[-Bf[14]] = hh[Bf[16]][hh[Bf[15]]](), hh[Bf[8]] = Bf[1]; hh[Bf[8]] < hh[Bf[4]][Bf[13]]; hh[Bf[8]]++)
            if (typeof hh[-Bf[14]][hh[Bf[4]][hh[Bf[8]]]] === Bf[17]) continue hh;
          return hh[-Bf[14]]
        } catch (bf) {}
        return hh[-Bf[14]] || this
      }() || {}, rf = Pf.TextDecoder, Uf = Pf.Uint8Array, Af = Pf[Bf[44]], Mf = Pf.String || String, Ef = Pf.Array || Array, uf = function(...hh) {
        return kf(hh[Bf[13]] = Bf[1], hh[Bf[16]] = new Ef(128), hh[Bf[24]] = Mf[Bf[21]] || Mf.fromCharCode, hh[Bf[4]] = []),
          function(...bh) {
            for (kf(bh[Bf[13]] = Bf[2], bh[Bf[16]] = Bf[18], bh[Bf[19]] = Bf[18], bh[Bf[4]] = bh[Bf[1]][Bf[13]], hh[Bf[4]][Bf[13]] = Bf[1]), bh[Bf[10]] = Bf[1]; bh[Bf[10]] < bh[Bf[4]];) kf(bh[Bf[19]] = bh[Bf[1]][bh[Bf[10]]++], bh[Bf[19]] <= 127 ? bh[Bf[16]] = bh[Bf[19]] : bh[Bf[19]] <= 223 ? bh[Bf[16]] = (31 & bh[Bf[19]]) << Bf[9] | bh[Bf[1]][bh[Bf[10]]++] & Bf[20] : bh[Bf[19]] <= 239 ? bh[Bf[16]] = (15 & bh[Bf[19]]) << Bf[22] | (bh[Bf[1]][bh[Bf[10]]++] & Bf[20]) << Bf[9] | bh[Bf[1]][bh[Bf[10]]++] & Bf[20] : Mf[Bf[21]] ? bh[Bf[16]] = (bh[Bf[19]] & Bf[7]) << 18 | (bh[Bf[1]][bh[Bf[10]]++] & Bf[20]) << Bf[22] | (bh[Bf[1]][bh[Bf[10]]++] & Bf[20]) << Bf[9] | bh[Bf[1]][bh[Bf[10]]++] & Bf[20] : (bh[Bf[16]] = Bf[20], bh[Bf[10]] += Bf[15]), hh[Bf[4]][Bf[23]](hh[Bf[16]][bh[Bf[16]]] || (hh[Bf[16]][bh[Bf[16]]] = hh[Bf[24]](bh[Bf[16]]))));
            return hh[Bf[4]].join("")
          }
      }()),
      function(...hh) {
        return hh[Bf[13]] = Bf[2], typeof hf[hh[Bf[1]]] === Bf[17] ? hf[hh[Bf[1]]] = function(...hh) {
          for (kf(hh[Bf[13]] = Bf[2], hh[-Bf[5]] = 'i=)T]PoGN`S;!F*%>1{.$0_|9"27^xzvy,q3~8+uw46[&@r}(/V#J5<c?t:XCDksfKdjnlBZAOLgMHeabRhYEUQpmWI', hh[Bf[0]] = "" + (hh[Bf[1]] || ""), hh[Bf[4]] = hh[Bf[0]].length, hh[Bf[10]] = [], hh[Bf[8]] = Bf[1], hh[Bf[9]] = Bf[1], hh[Bf[7]] = -Bf[2]), hh[Bf[3]] = Bf[1]; hh[Bf[3]] < hh[Bf[4]]; hh[Bf[3]]++)
            if (hh[Bf[6]] = hh[-Bf[5]].indexOf(hh[Bf[0]][hh[Bf[3]]]), hh[Bf[6]] !== -Bf[2])
              if (hh[Bf[7]] < Bf[1]) hh[Bf[7]] = hh[Bf[6]];
              else {
                kf(hh[Bf[7]] += hh[Bf[6]] * Bf[32], hh[Bf[8]] |= hh[Bf[7]] << hh[Bf[9]], hh[Bf[9]] += (hh[Bf[7]] & Bf[33]) > Bf[34] ? Bf[35] : Bf[36]);
                do {
                  kf(hh[Bf[10]].push(hh[Bf[8]] & Bf[12]), hh[Bf[8]] >>= Bf[11], hh[Bf[9]] -= Bf[11])
                } while (hh[Bf[9]] > Bf[7]);
                hh[Bf[7]] = -Bf[2]
              } return hh[Bf[7]] > -Bf[2] && hh[Bf[10]].push((hh[Bf[8]] | hh[Bf[7]] << hh[Bf[9]]) & Bf[12]), xf(hh[Bf[10]])
        }(bf[hh[Bf[1]]]) : hf[hh[Bf[1]]]
      }(75) in Vf && function() {
        var hh = function(...hh) {
          if (kf(hh[Bf[13]] = Bf[2], hh[Bf[16]] = hh[Bf[1]].length), hh[Bf[16]] < Bf[19]) return Bf[1];
          if (kf(hh[Bf[0]] = Math.max(...hh[Bf[1]]), hh[-Bf[24]] = Math.min(...hh[Bf[1]])), hh[Bf[0]] === hh[-Bf[24]]) return Bf[1];
          for (kf(hh[-Bf[27]] = Array(hh[Bf[16]] - Bf[2]).fill(Number.MAX_SAFE_INTEGER), hh[Bf[8]] = Array(hh[Bf[16]] - Bf[2]).fill(Number.MIN_SAFE_INTEGER), hh[Bf[26]] = Math.ceil((hh[Bf[0]] - hh[-Bf[24]]) / (hh[Bf[16]] - Bf[2])), hh[-Bf[20]] = Bf[1]), hh[Bf[25]] = Bf[1]; hh[Bf[25]] < hh[Bf[16]]; hh[Bf[25]]++) hh[Bf[1]][hh[Bf[25]]] !== hh[-Bf[24]] && hh[Bf[1]][hh[Bf[25]]] !== hh[Bf[0]] && kf(hh[-Bf[20]] = Math.floor((hh[Bf[1]][hh[Bf[25]]] - hh[-Bf[24]]) / hh[Bf[26]]), hh[-Bf[27]][hh[-Bf[20]]] = Math.min(hh[-Bf[27]][hh[-Bf[20]]], hh[Bf[1]][hh[Bf[25]]]), hh[Bf[8]][hh[-Bf[20]]] = Math.max(hh[Bf[8]][hh[-Bf[20]]], hh[Bf[1]][hh[Bf[25]]]));
          for (kf(hh[Bf[6]] = Number.MIN_SAFE_INTEGER, hh[Bf[29]] = hh[-Bf[24]]), hh[Bf[28]] = Bf[1]; hh[Bf[28]] < hh[Bf[16]] - Bf[2]; hh[Bf[28]]++) hh[-Bf[27]][hh[Bf[28]]] === Number.MAX_SAFE_INTEGER && hh[Bf[8]][hh[Bf[28]]] === Number.MIN_SAFE_INTEGER || kf(hh[Bf[6]] = Math.max(hh[Bf[6]], hh[-Bf[27]][hh[Bf[28]]] - hh[Bf[29]]), hh[Bf[29]] = hh[Bf[8]][hh[Bf[28]]]);
          return hh[Bf[6]] = Math.max(hh[Bf[6]], hh[Bf[0]] - hh[Bf[29]]), hh[Bf[6]]
        };
        console.log(hh)
      }(),
      function(...hh) {
        return hh[Bf[13]] = Bf[2], typeof hf[hh[Bf[1]]] === Bf[17] ? hf[hh[Bf[1]]] = function(...hh) {
          for (kf(hh[Bf[13]] = Bf[2], hh[Bf[2]] = '<tNEXgIJQCOrHPiLMZmdz&?"u*S@VTfhY4ljve21FR3|)^k8W]/}bp_D~c(B[%a;w=`KUAn>Gqo96s5#x,7+!${:y.0', hh[Bf[19]] = "" + (hh[Bf[1]] || ""), hh[Bf[4]] = hh[Bf[19]].length, hh[-Bf[37]] = [], hh[Bf[8]] = Bf[1], hh[Bf[9]] = Bf[1], hh[Bf[31]] = -Bf[2]), hh[Bf[11]] = Bf[1]; hh[Bf[11]] < hh[Bf[4]]; hh[Bf[11]]++)
            if (hh[Bf[30]] = hh[Bf[2]].indexOf(hh[Bf[19]][hh[Bf[11]]]), hh[Bf[30]] !== -Bf[2])
              if (hh[Bf[31]] < Bf[1]) hh[Bf[31]] = hh[Bf[30]];
              else {
                kf(hh[Bf[31]] += hh[Bf[30]] * Bf[32], hh[Bf[8]] |= hh[Bf[31]] << hh[Bf[9]], hh[Bf[9]] += (hh[Bf[31]] & Bf[33]) > Bf[34] ? Bf[35] : Bf[36]);
                do {
                  kf(hh[-Bf[37]].push(hh[Bf[8]] & Bf[12]), hh[Bf[8]] >>= Bf[11], hh[Bf[9]] -= Bf[11])
                } while (hh[Bf[9]] > Bf[7]);
                hh[Bf[31]] = -Bf[2]
              } return hh[Bf[31]] > -Bf[2] && hh[-Bf[37]].push((hh[Bf[8]] | hh[Bf[31]] << hh[Bf[9]]) & Bf[12]), xf(hh[-Bf[37]])
        }(bf[hh[Bf[1]]]) : hf[hh[Bf[1]]]
      }(76) in Vf && function(...hh) {
        kf(hh[Bf[13]] = Bf[1], hh[-Bf[7]] = function(...hh) {
          for (kf(hh[Bf[13]] = Bf[2], hh[Bf[16]] = hh[Bf[1]].length, hh[Bf[0]] = [], hh[Bf[39]] = Bf[1]), hh[Bf[10]] = Bf[1]; hh[Bf[10]] < hh[Bf[16]]; hh[Bf[10]]++) hh[Bf[0]].push(hh[Bf[10]] !== Bf[1] && hh[Bf[1]][hh[Bf[10]]] > hh[Bf[1]][hh[Bf[10]] - Bf[2]] ? hh[Bf[0]][hh[Bf[10]] - Bf[2]] + Bf[2] : Bf[2]);
          for (hh[Bf[38]] = hh[Bf[16]] - Bf[2]; hh[Bf[38]] >= Bf[1]; hh[Bf[38]]--) hh[Bf[38]] !== hh[Bf[16]] - Bf[2] && hh[Bf[1]][hh[Bf[38]]] > hh[Bf[1]][hh[Bf[38]] + Bf[2]] && (hh[Bf[0]][hh[Bf[38]]] = Math.max(hh[Bf[0]][hh[Bf[38]]], hh[Bf[0]][hh[Bf[38]] + Bf[2]] + Bf[2])), hh[Bf[39]] += hh[Bf[0]][hh[Bf[38]]];
          return hh[Bf[39]]
        }, console.log(hh[-Bf[7]]))
      }(), ut = (...hh) => {
        function bh(...hh) {
          return hh[Bf[13]] = Bf[2], typeof hf[hh[Bf[1]]] === Bf[17] ? hf[hh[Bf[1]]] = function(...hh) {
            for (kf(hh[Bf[13]] = Bf[2], hh[Bf[2]] = '<[:AL2KeTx*+bC5|}Q]4JlGOUt9V(Ez3{w8ygSI>=Z)n"Df6j!oiX7_N,k~`1/Wr^d;m#cqYMa@%.FsR0pBH?&$Pvhu', hh[Bf[0]] = "" + (hh[Bf[1]] || ""), hh[Bf[15]] = hh[Bf[0]].length, hh[Bf[10]] = [], hh[Bf[8]] = Bf[1], hh[-Bf[41]] = Bf[1], hh[Bf[31]] = -Bf[2]), hh[Bf[40]] = Bf[1]; hh[Bf[40]] < hh[Bf[15]]; hh[Bf[40]]++)
              if (hh[Bf[6]] = hh[Bf[2]].indexOf(hh[Bf[0]][hh[Bf[40]]]), hh[Bf[6]] !== -Bf[2])
                if (hh[Bf[31]] < Bf[1]) hh[Bf[31]] = hh[Bf[6]];
                else {
                  kf(hh[Bf[31]] += hh[Bf[6]] * Bf[32], hh[Bf[8]] |= hh[Bf[31]] << hh[-Bf[41]], hh[-Bf[41]] += (hh[Bf[31]] & Bf[33]) > Bf[34] ? Bf[35] : Bf[36]);
                  do {
                    kf(hh[Bf[10]].push(hh[Bf[8]] & Bf[12]), hh[Bf[8]] >>= Bf[11], hh[-Bf[41]] -= Bf[11])
                  } while (hh[-Bf[41]] > Bf[7]);
                  hh[Bf[31]] = -Bf[2]
                } return hh[Bf[31]] > -Bf[2] && hh[Bf[10]].push((hh[Bf[8]] | hh[Bf[31]] << hh[-Bf[41]]) & Bf[12]), xf(hh[Bf[10]])
          }(bf[hh[Bf[1]]]) : hf[hh[Bf[1]]]
        }
        hh[Bf[13]] = Bf[2], bh(77) in Vf && function(...hh) {
          var bh;
          kf(hh[Bf[13]] = Bf[1], bh = function(...hh) {
            kf(hh[Bf[13]] = Bf[2], this.capacity = hh[Bf[1]], this.length = Bf[1], this.map = {}, this.head = Bf[42], this.tail = Bf[42])
          }, bh.prototype.get = function(...hh) {
            var bh;
            return kf(hh[Bf[13]] = Bf[2], bh = this.map[hh[Bf[1]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -Bf[2]
          }, bh.prototype.put = function(...hh) {
            kf(hh[Bf[13]] = Bf[19], this.map[hh[Bf[1]]] ? (this.remove(this.map[hh[Bf[1]]]), this.insert(hh[Bf[1]], hh[Bf[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh[Bf[1]], hh[Bf[2]])) : (this.insert(hh[Bf[1]], hh[Bf[2]]), this.length++))
          }, bh.prototype.remove = function(...hh) {
            kf(hh[Bf[13]] = Bf[2], hh[Bf[2]] = hh[Bf[1]].prev, hh[-Bf[35]] = hh[Bf[1]].next), hh[-Bf[35]] && (hh[-Bf[35]].prev = hh[Bf[2]]), hh[Bf[2]] && (hh[Bf[2]].next = hh[-Bf[35]]), this.head === hh[Bf[1]] && (this.head = hh[-Bf[35]]), this.tail === hh[Bf[1]] && (this.tail = hh[Bf[2]]), delete this.map[hh[Bf[1]].key]
          }, bh.prototype.insert = function(...hh) {
            kf(hh[Bf[13]] = Bf[19], hh[-Bf[43]] = new List(hh[Bf[1]], hh[Bf[2]]), this.tail ? (this.tail.next = hh[-Bf[43]], hh[-Bf[43]].prev = this.tail, this.tail = hh[-Bf[43]]) : (this.tail = hh[-Bf[43]], this.head = hh[-Bf[43]]), this.map[hh[Bf[1]]] = hh[-Bf[43]])
          }, console.log(bh))
        }();
        const Bh = SH[Bf[44]][bh(Bf[48])](hh[Bf[1]][bh(Bf[49])], hh[Bf[1]][bh(Bf[50]) + bh(Bf[51])], hh[Bf[1]][bh(Bf[45]) + bh(Bf[46])]),
          xh = Bh[bh(Bf[45]) + bh(Bf[46])] >= Bf[10] ? Bh[bh(84) + bh(85)](Bf[1]) : Bf[42];
        if (xh === Bf[42] || !(0, Et[Bf[40]])(xh)) {
          function vh(...hh) {
            for (kf(hh[Bf[13]] = Bf[2], hh[Bf[16]] = ']qEJjQsd;.RL5^u,)n6PXV<D|F?OCi"%fKIBT1Uhyt37>!m~0:M{z8}v2A#H4+Nx_o$brk[cgw`al/YGW*(9eSp&Z@=', hh[Bf[19]] = "" + (hh[Bf[1]] || ""), hh[Bf[4]] = hh[Bf[19]].length, hh[Bf[10]] = [], hh[Bf[8]] = Bf[1], hh[-Bf[47]] = Bf[1], hh[Bf[7]] = -Bf[2]), hh[Bf[11]] = Bf[1]; hh[Bf[11]] < hh[Bf[4]]; hh[Bf[11]]++)
              if (hh[Bf[30]] = hh[Bf[16]].indexOf(hh[Bf[19]][hh[Bf[11]]]), hh[Bf[30]] !== -Bf[2])
                if (hh[Bf[7]] < Bf[1]) hh[Bf[7]] = hh[Bf[30]];
                else {
                  kf(hh[Bf[7]] += hh[Bf[30]] * Bf[32], hh[Bf[8]] |= hh[Bf[7]] << hh[-Bf[47]], hh[-Bf[47]] += (hh[Bf[7]] & Bf[33]) > Bf[34] ? Bf[35] : Bf[36]);
                  do {
                    kf(hh[Bf[10]].push(hh[Bf[8]] & Bf[12]), hh[Bf[8]] >>= Bf[11], hh[-Bf[47]] -= Bf[11])
                  } while (hh[-Bf[47]] > Bf[7]);
                  hh[Bf[7]] = -Bf[2]
                } return hh[Bf[7]] > -Bf[2] && hh[Bf[10]].push((hh[Bf[8]] | hh[Bf[7]] << hh[-Bf[47]]) & Bf[12]), xf(hh[Bf[10]])
          }

          function Zh(...hh) {
            return hh[Bf[13]] = Bf[2], typeof hf[hh[Bf[1]]] === Bf[17] ? hf[hh[Bf[1]]] = vh(bf[hh[Bf[1]]]) : hf[hh[Bf[1]]]
          }
          return {
            [Zh(86) + Zh(87)]: !1,
            [Bf[52]]: xh
          }
        }
        const Vh = Bh[bh(Bf[34])](Bf[10]),
          kh = St(xh) ? gt(xh, Vh) : Vh,
          Oh = SH[Bf[44]][bh(Bf[48])](kh[bh(Bf[49])], kh[bh(Bf[50]) + bh(Bf[51])], kh[bh(Bf[45]) + bh(Bf[46])]);
        return {
          [bh(89) + bh(90)]: !0,
          [Bf[52]]: xh,
          [bh(Bf[32]) + bh(92)]: Oh
        }
      };
    class vf extends Error {
      constructor(hh) {
        super(`Unsupported recording format: header ${null!==hh&&void 0!==hh?hh:"missing"}, reading v${Et.b.join(", v")}`), this.older = void 0, this.older = (0, Et.d)(hh)
      }
    }
    const Zf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Rf = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      nf = ["itemName", "amount", "position", "size", "attributes"],
      of = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Wf = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "PW", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Tf = ["selectedSlotIndex", "slots"],
      Hf = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function tf(hh) {
      return SH.vW.from(Uint8Array.from(hh))
    }

    function ff(hh) {
      return Array.from(hh)
    }

    function Xf(hh, bh) {
      return {
        [hh]: {
          x: bh
        }
      }
    }

    function Kf(hh) {
      if (null === hh || "object" !== typeof hh || Array.isArray(hh)) return hh;
      const bh = Object.keys(hh);
      if (1 !== bh.length) return hh;
      const Bh = hh[bh[0]];
      return null !== Bh && "object" === typeof Bh && !Array.isArray(Bh) && "x" in Bh ? Bh.x : hh
    }

    function mf(hh, bh) {
      return void 0 === bh ? null : gH.has(hh) ? null === bh ? null : JSON.stringify(bh) : bh
    }

    function wf(hh, bh) {
      return null === bh && gH.has(hh) ? null : "string" === typeof bh && gH.has(hh) ? JSON.parse(bh) : bh
    }

    function lf(hh, bh, Bh) {
      return (0, ob.K)(Bh) ? null : Xf(hh, mf(bh, Bh))
    }

    function Cf(hh, bh) {
      return (0, ob.K)(bh) ? null : wf(hh, Kf(bh))
    }

    function Yf(hh) {
      const bh = {};
      for (const Bh in hh) {
        const xh = hh[Bh];
        bh[Bh] = void 0 === xh ? null : xh
      }
      return bh
    }

    function Qf(hh) {
      const bh = {};
      for (const Bh in hh) {
        const xh = hh[Bh];
        null !== xh && void 0 !== xh && (bh[Bh] = xh)
      }
      return bh
    }

    function Lf(hh, bh) {
      return Object.prototype.hasOwnProperty.call(hh, bh)
    }

    function pf(hh, bh) {
      const Bh = {};
      for (const xh in hh) {
        const Vh = hh[xh];
        Bh[xh] = bh(Vh)
      }
      return Bh
    }

    function df(hh, bh, Bh) {
      const xh = [];
      for (let Vh = 0; Vh < bh.length; Vh++) {
        const kh = bh[Vh];
        Lf(hh, kh) && xh.push({
          i: Vh,
          v: Bh(kh, hh[kh])
        })
      }
      return xh
    }

    function If(hh, bh, Bh) {
      const xh = {};
      for (const Vh of hh) {
        const hh = bh[Vh.i];
        void 0 !== hh ? xh[hh] = Bh(hh, Vh.v) : console.error(`Unknown Partial field index ${Vh.i}`)
      }
      return xh
    }

    function Jf(hh, bh) {
      return (0, ob.K)(bh) ? null : "PW" === hh ? function(hh) {
        return Xf(DH, df(hh, of, ((hh, bh) => lf(vt[hh], hh, bh))))
      }(bh) : lf(Ot[hh], hh, bh)
    }

    function Sf(hh, bh) {
      return (0, ob.K)(bh) ? null : "PW" === hh ? function(hh) {
        return (0, ob.K)(hh) ? null : If(hh, of, Cf)
      }(Kf(bh)) : Cf(hh, bh)
    }

    function af(hh) {
      const {
        type: bh,
        ...Bh
      } = hh, xh = {};
      for (const Oh in Bh) {
        const hh = Bh[Oh];
        xh[Oh] = mf(Oh, hh)
      }
      if ("chunkAdded" === bh || "chunkRemoved" === bh) xh.rle = tf(xh.rle);
      else if ("playSound" === bh) {
        const hh = xh.UB;
        xh.UB = (0, ob.K)(hh) ? null : Yf(hh)
      } else if ("customKillfeed" === bh) {
        var Vh, kh;
        xh.killer = Yf(null !== (Vh = xh.killer) && void 0 !== Vh ? Vh : {}), xh.victim = Yf(null !== (kh = xh.victim) && void 0 !== kh ? kh : {})
      }
      return {
        [bh]: xh
      }
    }

    function Nf(hh) {
      const bh = Object.keys(hh)[0],
        Bh = hh[bh],
        xh = {};
      for (const Oh in Bh) {
        const hh = Bh[Oh];
        xh[Oh] = wf(Oh, hh)
      }
      if ("chunkAdded" === bh || "chunkRemoved" === bh) xh.rle = ff(xh.rle);
      else if ("playSound" === bh) {
        const hh = xh.UB;
        xh.UB = (0, ob.K)(hh) ? null : Qf(hh)
      } else if ("customKillfeed" === bh) {
        var Vh, kh;
        xh.killer = Qf(null !== (Vh = xh.killer) && void 0 !== Vh ? Vh : {}), xh.victim = Qf(null !== (kh = xh.victim) && void 0 !== kh ? kh : {})
      } else "animateEntity" === bh && function(hh) {
        const bh = null === hh || void 0 === hh ? void 0 : hh.Dx;
        if ((0, ob.K)(bh)) return;
        for (const Bh in bh) bh[Bh].scale ??= []
      }(xh.animationScript);
      return {
        type: bh,
        ...xh
      }
    }

    function gf(hh) {
      var bh, Bh;
      return (0, ob.K)(hh) ? null : {
        name: hh.name,
        amount: null !== (bh = hh.amount) && void 0 !== bh ? bh : null,
        attributes: JSON.stringify(null !== (Bh = hh.attributes) && void 0 !== Bh ? Bh : {})
      }
    }

    function Ff(hh) {
      if ((0, ob.K)(hh)) return null;
      const bh = hh;
      return {
        name: bh.name,
        amount: bh.amount,
        attributes: JSON.parse(bh.attributes)
      }
    }

    function sf(hh) {
      if ((0, ob.K)(hh)) return null;
      const bh = Array.isArray(hh.slots),
        Bh = df(hh, Tf, ((hh, bh) => {
          if ((0, ob.K)(bh)) return null;
          if ("slots" === hh) {
            const hh = Array.isArray(bh) ? function(hh) {
              const bh = {};
              for (let Bh = 0; Bh < hh.length; Bh++) bh[Bh] = hh[Bh];
              return bh
            }(bh) : bh;
            return Xf(bt, function(hh) {
              const bh = {};
              for (const Bh in hh) {
                const xh = hh[Bh];
                bh[Bh] = gf(xh)
              }
              return bh
            }(hh))
          }
          return Xf(ht, bh)
        }));
      return {
        fullSlotsArray: bh,
        entries: Bh
      }
    }

    function qf(hh) {
      if ((0, ob.K)(hh)) return;
      const bh = hh.fullSlotsArray;
      return If(hh.entries, Tf, ((hh, Bh) => {
        if ((0, ob.K)(Bh)) return null;
        if ("slots" === hh) {
          const hh = function(hh) {
            const bh = {};
            for (const Bh in hh) {
              const xh = hh[Bh];
              bh[Number(Bh)] = Ff(xh)
            }
            return bh
          }(Kf(Bh));
          return bh ? function(hh) {
            const bh = [];
            for (let Bh = 0; Bh < ob.p; Bh++) bh.push(Bh in hh ? hh[Bh] : null);
            return bh
          }(hh) : hh
        }
        return Kf(Bh)
      }))
    }

    function zf(hh) {
      return {
        entities: pf(hh.entities, (hh => df(hh, Wf, Jf))),
        items: pf(hh.items, (hh => df(hh, nf, ((hh, bh) => lf(Zt[hh], hh, bh))))),
        camera: hh.camera,
        hotbar: sf(hh.hotbar),
        playerHud: (0, ob.K)(hh.playerHud) ? null : df(hh.playerHud, Hf, ((hh, bh) => (0, ob.K)(bh) ? null : function(hh, bh) {
          return {
            [hh]: bh
          }
        }("double", bh))),
        effects: (0, ob.K)(hh.effects) ? null : Of(hh.effects),
        uiElements: df(hh.uiElements, Zf, ((hh, bh) => (0, ob.K)(bh) ? null : JSON.stringify(bh))),
        environment: df(hh.environment, Rf, ((hh, bh) => lf(Rt[hh], hh, bh))),
        structuralEvents: hh.structuralEvents.map(af),
        ephemeralEvents: hh.ephemeralEvents.map(af)
      }
    }

    function Df(hh) {
      var bh;
      const Bh = {
          entities: pf(hh.entities, (hh => {
            const bh = If(hh, Wf, Sf),
              Bh = bh.type ? (0, JH.m)(bh.type) : null;
            return Bh && (bh.type = "Mesh", bh.meshKind = Bh.meshKind, bh.meshOpts = Bh.meshOpts), bh
          })),
          items: pf(hh.items, (hh => If(hh, nf, Cf))),
          camera: {
            ...hh.camera,
            charging: null !== (bh = hh.camera.charging) && void 0 !== bh && bh
          },
          uiElements: If(hh.uiElements, Zf, ((hh, bh) => "string" === typeof bh ? JSON.parse(bh) : bh)),
          environment: If(hh.environment, Rf, Cf),
          structuralEvents: hh.structuralEvents.map((hh => {
            const bh = Nf(hh);
            return "rW" === bh.type ? (bh.fromBlockData ??= null, bh.toBlockData ??= null) : "chunkAdded" !== bh.type && "chunkRemoved" !== bh.type || (bh.sharedBlockData ??= []), bh
          })),
          ephemeralEvents: hh.ephemeralEvents.map((hh => Nf(hh)))
        },
        xh = qf(hh.hotbar);
      return void 0 !== xh && (Bh.hotbar = xh), (0, ob.K)(hh.playerHud) || (Bh.playerHud = If(hh.playerHud, Hf, ((hh, bh) => (0, ob.K)(bh) ? null : function(hh) {
        if (null === hh || "object" !== typeof hh || Array.isArray(hh)) return hh;
        const bh = Object.keys(hh);
        return 1 !== bh.length || "int" !== bh[0] && "double" !== bh[0] ? hh : hh[bh[0]]
      }(bh)))), (0, ob.K)(hh.effects) || (Bh.effects = function(hh) {
        const bh = {};
        for (const kh of hh) {
          var Bh, xh, Vh;
          bh[kh.WB] || (bh[kh.WB] = {}), bh[kh.WB][kh.name] = {
            icon: kh.icon,
            level: kh.level,
            displayName: null !== (Bh = kh.displayName) && void 0 !== Bh ? Bh : null,
            endTick: null !== (xh = kh.endTick) && void 0 !== xh ? xh : null,
            showInNametag: null === (Vh = kh.showInNametag) || void 0 === Vh || Vh
          }
        }
        return bh
      }(hh.effects)), Bh
    }
    let jf, ef;
    var Gf, yf, Pf, rf, Uf, Af, Mf, Ef, uf, hX, bX;
    const BX = [5, 0, 1, 8, 79, 136, 159, "g", 103, 107, 4, 255, "length", 154, 3, 116, "undefined", void 0, 62, "c", 2, "a", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 127, "i", 166, "f", 16, 512, 124, 128, "d", "b", 204, 15, 149, 229, "e", 68, 190, 18, 186, 101, 160, 90, 1023, 31, 209, 78, 151, 32, 221, 24, 10, 19, 64, 135, 65535, 123, 81, 215, 133, 9, 244, 242, 11, 164, 203, "h", 28, 169, 102, 69, !1, 44, 239, 86, 130, 206, 174, 148, 153, null, 80, 219, 33554432, 67108864, 200, 17, 179, 132, 175, "vW", 245, 98, 87, "version"];

    function xX(...hh) {
      return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
        for (ZX(hh[BX[12]] = BX[2], hh[BX[5]] = 'AhtJDSIHLsNTVYUMoFXOBRKGd"|~l.kf!*p7j&$guCq#?{Q>;wbm8P,%[6ixe^nra1EZ:W+`v5=0y]/}9@23z)_(<4c', hh[-BX[0]] = "" + (hh[BX[1]] || ""), hh[BX[4]] = hh[-BX[0]].length, hh[BX[10]] = [], hh[-BX[8]] = BX[1], hh[BX[9]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[3]] = BX[1]; hh[BX[3]] < hh[BX[4]]; hh[BX[3]]++)
          if (hh[BX[6]] = hh[BX[5]].indexOf(hh[-BX[0]][hh[BX[3]]]), hh[BX[6]] !== -BX[2])
            if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[6]];
            else {
              ZX(hh[BX[7]] += hh[BX[6]] * BX[28], hh[-BX[8]] |= hh[BX[7]] << hh[BX[9]], hh[BX[9]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
              do {
                ZX(hh[BX[10]].push(hh[-BX[8]] & BX[11]), hh[-BX[8]] >>= BX[3], hh[BX[9]] -= BX[3])
              } while (hh[BX[9]] > BX[25]);
              hh[BX[7]] = -BX[2]
            } return hh[BX[7]] > -BX[2] && hh[BX[10]].push((hh[-BX[8]] | hh[BX[7]] << hh[BX[9]]) & BX[11]), VX(hh[BX[10]])
      }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
    }

    function VX(hh) {
      return typeof rf !== BX[16] && rf ? (new rf).decode(new Uf(hh)) : typeof Af !== BX[16] && Af ? Af.from(hh).toString("utf-8") : uf(hh)
    }

    function kX(hh, bh, Bh) {
      if (hh === xX(113)) return bh + Bh
    }

    function OX() {}

    function vX(hh, bh, Bh, xh = {}, Vh, kh, Oh, vh, Zh) {
      if (Oh || (Oh = function() {
          var hh = function(...hh) {
            function bh(...hh) {
              return hh[BX[12]] = BX[20], Oh(xh(vh(hh[BX[1]]), vh(hh[BX[2]])))
            }

            function Bh(...hh) {
              return hh[BX[12]] = BX[14],
                function(...hh) {
                  var bh, Bh, xh, Vh;
                  for (ZX(hh[BX[12]] = BX[20], hh[BX[53]] = hh[BX[2]].length, hh[BX[42]] = Array()), hh[-BX[52]] = Array(Math.ceil(hh[BX[1]].length / BX[20])), bh = BX[1]; bh < hh[-BX[52]].length; bh++) hh[-BX[52]][bh] = hh[BX[1]].charCodeAt(bh * BX[20]) << BX[3] | hh[BX[1]].charCodeAt(bh * BX[20] + BX[2]);
                  for (; hh[-BX[52]].length > BX[1];) {
                    for (ZX(Vh = Array(), xh = BX[1]), bh = BX[1]; bh < hh[-BX[52]].length; bh++) ZX(xh = (xh << BX[37]) + hh[-BX[52]][bh], Bh = Math.floor(xh / hh[BX[53]]), xh -= Bh * hh[BX[53]]), (Vh.length > BX[1] || Bh > BX[1]) && (Vh[Vh.length] = Bh);
                    ZX(hh[BX[42]][hh[BX[42]].length] = xh, hh[-BX[52]] = Vh)
                  }
                  for (hh[-BX[54]] = "", bh = hh[BX[42]].length - BX[2]; bh >= BX[1]; bh--) hh[-BX[54]] += hh[BX[2]].charAt(hh[BX[42]][bh]);
                  for (hh[BX[47]] = Math.ceil(hh[BX[1]].length * BX[3] / (Math.log(hh[BX[2]].length) / Math.log(BX[20]))), bh = hh[-BX[54]].length; bh < hh[BX[47]]; bh++) hh[-BX[54]] = hh[BX[2]][BX[1]] + hh[-BX[54]];
                  return hh[-BX[54]]
                }(xh(vh(hh[BX[1]]), vh(hh[BX[2]])), hh[BX[20]])
            }

            function xh(...hh) {
              ZX(hh[BX[12]] = BX[20], hh[BX[21]] = Zh(hh[BX[1]])), hh[BX[21]].length > BX[37] && (hh[BX[21]] = Kh(hh[BX[21]], hh[BX[1]].length * BX[3]));
              var bh = Array(BX[37]),
                Bh = Array(BX[37]);
              for (hh[BX[14]] = BX[1]; hh[BX[14]] < BX[37]; hh[BX[14]]++) ZX(bh[hh[BX[14]]] = 909522486 ^ hh[BX[21]][hh[BX[14]]], Bh[hh[BX[14]]] = 1549556828 ^ hh[BX[21]][hh[BX[14]]]);
              return hh[BX[10]] = Kh(bh.concat(Zh(hh[BX[2]])), BX[38] + hh[BX[2]].length * BX[3]), Rh(Kh(Bh.concat(hh[BX[10]]), kX(kh(BX[68]), BX[38], 256)))
            }

            function Vh(...bh) {
              function xh(...hh) {
                return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(hh) {
                  var bh, Bh, xh, Vh, kh, Oh, vh;
                  for (ZX(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = BX[1], kh = BX[1], Oh = -BX[2]), vh = BX[1]; vh < Bh; vh++) {
                    var Zh = 'AYVSoH)XQs@NxKg}T`=R*GBd[58cJP(!F$7_W+>OLplu?~Ib6&h]j#;aCE<M{:3%4n2vfitk^qrw1Uyz/9DZe0,|".m'.indexOf(bh[vh]);
                    if (Zh !== -BX[2])
                      if (Oh < BX[1]) Oh = Zh;
                      else {
                        ZX(Oh += Zh * BX[28], Vh |= Oh << kh, kh += (Oh & BX[29]) > BX[30] ? BX[31] : BX[32]);
                        do {
                          ZX(xh.push(Vh & BX[11]), Vh >>= BX[3], kh -= BX[3])
                        } while (kh > BX[25]);
                        Oh = -BX[2]
                      }
                  }
                  return Oh > -BX[2] && xh.push((Vh | Oh << kh) & BX[11]), VX(xh)
                }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
              }
              bh[BX[12]] = BX[2];
              try {
                hh[-BX[33]]
              } catch (Bh) {
                hh[-BX[33]] = BX[1]
              }
              for (ZX(bh[-BX[43]] = hh[-BX[33]] ? xh(BX[39]) + xh(125) + xh(126) : xh(BX[39]) + xh(BX[33]) + xh(BX[40]), bh[BX[42]] = "", bh[BX[14]] = BX[17]), bh[BX[41]] = BX[1]; bh[BX[41]] < bh[BX[1]].length; bh[BX[41]]++) ZX(bh[BX[14]] = bh[BX[1]].charCodeAt(bh[BX[41]]), bh[BX[42]] += bh[-BX[43]].charAt(bh[BX[14]] >>> BX[10] & BX[44]) + bh[-BX[43]].charAt(bh[BX[14]] & BX[44]));
              return bh[BX[42]]
            }

            function Oh(...bh) {
              function xh(...hh) {
                return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
                  for (ZX(hh[BX[12]] = BX[2], hh[BX[45]] = '>~.6&+,^z;yu/$9I?]F#GXE`icD{}abQC3<=k4S5"ldVxfejrmtO2UZsBYN!MJRAKhv:pn1_g|w8(qP0H@*LT)[oW7%', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[20]].length, hh[BX[41]] = [], hh[BX[47]] = BX[1], hh[BX[23]] = BX[1], hh[-BX[46]] = -BX[2]), hh[BX[26]] = BX[1]; hh[BX[26]] < hh[BX[14]]; hh[BX[26]]++)
                    if (hh[BX[34]] = hh[BX[45]].indexOf(hh[BX[20]][hh[BX[26]]]), hh[BX[34]] !== -BX[2])
                      if (hh[-BX[46]] < BX[1]) hh[-BX[46]] = hh[BX[34]];
                      else {
                        ZX(hh[-BX[46]] += hh[BX[34]] * BX[28], hh[BX[47]] |= hh[-BX[46]] << hh[BX[23]], hh[BX[23]] += (hh[-BX[46]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                        do {
                          ZX(hh[BX[41]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[23]] -= BX[3])
                        } while (hh[BX[23]] > BX[25]);
                        hh[-BX[46]] = -BX[2]
                      } return hh[-BX[46]] > -BX[2] && hh[BX[41]].push((hh[BX[47]] | hh[-BX[46]] << hh[BX[23]]) & BX[11]), VX(hh[BX[41]])
                }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
              }
              bh[BX[12]] = BX[2];
              try {
                hh[-BX[48]]
              } catch (Bh) {
                hh[-BX[48]] = ""
              }
              for (ZX(bh[BX[21]] = xh(129) + xh(BX[87]) + xh(131) + xh(BX[100]) + xh(BX[71]) + xh(134), bh[BX[42]] = "", bh[BX[49]] = bh[BX[1]].length), bh[BX[10]] = BX[1]; bh[BX[10]] < bh[BX[49]]; bh[BX[10]] += BX[14])
                for (bh[BX[51]] = bh[BX[1]].charCodeAt(bh[BX[10]]) << BX[37] | (bh[BX[10]] + BX[2] < bh[BX[49]] ? bh[BX[1]].charCodeAt(bh[BX[10]] + BX[2]) << BX[3] : BX[1]) | (bh[BX[10]] + BX[20] < bh[BX[49]] ? bh[BX[1]].charCodeAt(bh[BX[10]] + BX[20]) : BX[1]), bh[-BX[50]] = BX[1]; bh[-BX[50]] < BX[10]; bh[-BX[50]]++) bh[BX[10]] * BX[3] + bh[-BX[50]] * BX[23] > bh[BX[1]].length * BX[3] ? bh[BX[42]] += hh[-BX[48]] : bh[BX[42]] += bh[BX[21]].charAt(bh[BX[51]] >>> BX[23] * (BX[14] - bh[-BX[50]]) & BX[22]);
              return bh[BX[42]]
            }

            function vh(...hh) {
              var bh, Bh;
              for (ZX(hh[BX[12]] = BX[2], hh[BX[2]] = "", hh[BX[42]] = -BX[2]); ++hh[BX[42]] < hh[BX[1]].length;) ZX(bh = hh[BX[1]].charCodeAt(hh[BX[42]]), Bh = hh[BX[42]] + BX[2] < hh[BX[1]].length ? hh[BX[1]].charCodeAt(hh[BX[42]] + BX[2]) : BX[1]), 55296 <= bh && bh <= 56319 && 56320 <= Bh && Bh <= 57343 && ZX(bh = 65536 + ((bh & BX[55]) << BX[63]) + (Bh & BX[55]), hh[BX[42]]++), bh <= BX[33] ? hh[BX[2]] += String.fromCharCode(bh) : bh <= 2047 ? hh[BX[2]] += String.fromCharCode(192 | bh >>> BX[23] & BX[56], BX[40] | bh & BX[22]) : bh <= BX[67] ? hh[BX[2]] += String.fromCharCode(224 | bh >>> BX[26] & BX[44], BX[40] | bh >>> BX[23] & BX[22], BX[40] | bh & BX[22]) : bh <= 2097151 && (hh[BX[2]] += String.fromCharCode(240 | bh >>> BX[50] & BX[25], BX[40] | bh >>> BX[26] & BX[22], BX[40] | bh >>> BX[23] & BX[22], BX[40] | bh & BX[22]));
              return hh[BX[2]]
            }

            function Zh(...hh) {
              for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = Array(hh[BX[1]].length >> BX[20])), hh[BX[20]] = BX[1]; hh[BX[20]] < hh[BX[21]].length; hh[BX[20]]++) hh[BX[21]][hh[BX[20]]] = BX[1];
              for (hh[BX[20]] = BX[1]; hh[BX[20]] < hh[BX[1]].length * BX[3]; hh[BX[20]] += BX[3]) hh[BX[21]][hh[BX[20]] >> BX[0]] |= (hh[BX[1]].charCodeAt(hh[BX[20]] / BX[3]) & BX[11]) << BX[62] - hh[BX[20]] % BX[60];
              return hh[BX[21]]
            }

            function Rh(...hh) {
              for (ZX(hh[BX[12]] = BX[2], hh[-BX[61]] = ""), hh[BX[59]] = BX[1]; hh[BX[59]] < hh[BX[1]].length * BX[60]; hh[BX[59]] += BX[3]) hh[-BX[61]] += String.fromCharCode(hh[BX[1]][hh[BX[59]] >> BX[0]] >>> BX[62] - hh[BX[59]] % BX[60] & BX[11]);
              return hh[-BX[61]]
            }

            function nh(...hh) {
              return hh[BX[12]] = BX[20], hh[BX[1]] >>> hh[BX[2]] | hh[BX[1]] << BX[60] - hh[BX[2]]
            }

            function oh(...hh) {
              return hh[BX[12]] = BX[20], hh[BX[1]] >>> hh[BX[2]]
            }

            function Wh(...hh) {
              return hh[BX[12]] = BX[14], hh[BX[1]] & hh[BX[2]] ^ ~hh[BX[1]] & hh[BX[20]]
            }

            function Th(...hh) {
              return hh[BX[12]] = BX[14], hh[BX[1]] & hh[BX[2]] ^ hh[BX[1]] & hh[BX[20]] ^ hh[BX[2]] & hh[BX[20]]
            }

            function Hh(...hh) {
              return hh[BX[12]] = BX[2], nh(hh[BX[1]], BX[20]) ^ nh(hh[BX[1]], BX[31]) ^ nh(hh[BX[1]], 22)
            }

            function th(...hh) {
              return hh[BX[12]] = BX[2], nh(hh[BX[1]], BX[23]) ^ nh(hh[BX[1]], BX[75]) ^ nh(hh[BX[1]], 25)
            }

            function fh(...hh) {
              return hh[BX[12]] = BX[2], nh(hh[BX[1]], BX[25]) ^ nh(hh[BX[1]], BX[50]) ^ oh(hh[BX[1]], BX[14])
            }

            function Xh(...hh) {
              return hh[BX[12]] = BX[2], nh(hh[BX[1]], BX[98]) ^ nh(hh[BX[1]], BX[64]) ^ oh(hh[BX[1]], BX[63])
            }

            function Kh(...bh) {
              var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Kh, wh;
              for (ZX(bh[BX[12]] = BX[20], bh[-BX[0]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), bh[-BX[66]] = new Array(BX[65])), ZX(bh[BX[1]][bh[BX[2]] >> BX[0]] |= BX[40] << BX[62] - bh[BX[2]] % BX[60], bh[BX[1]][(bh[BX[2]] + BX[65] >> BX[72] << BX[10]) + BX[44]] = bh[BX[2]]), nh = BX[1]; nh < bh[BX[1]].length; nh += BX[37]) {
                for (ZX(Bh = bh[-BX[0]][BX[1]], xh = bh[-BX[0]][BX[2]], Vh = bh[-BX[0]][BX[20]], kh = bh[-BX[0]][BX[14]], Oh = bh[-BX[0]][BX[10]], vh = bh[-BX[0]][BX[0]], Zh = bh[-BX[0]][BX[23]], Rh = bh[-BX[0]][BX[25]]), oh = BX[1]; oh < BX[65]; oh++) ZX(oh < BX[37] ? bh[-BX[66]][oh] = bh[BX[1]][oh + nh] : bh[-BX[66]][oh] = mh(mh(mh(Xh(bh[-BX[66]][oh - BX[20]]), bh[-BX[66]][oh - BX[25]]), fh(bh[-BX[66]][oh - BX[44]])), bh[-BX[66]][oh - BX[37]]), Kh = mh(mh(mh(mh(Rh, th(Oh)), Wh(Oh, vh, Zh)), hh[BX[41]][oh]), bh[-BX[66]][oh]), wh = mh(Hh(Bh), Th(Bh, xh, Vh)), Rh = Zh, Zh = vh, vh = Oh, Oh = mh(kh, Kh), kh = Vh, Vh = xh, xh = Bh, Bh = mh(Kh, wh));
                ZX(bh[-BX[0]][BX[1]] = mh(Bh, bh[-BX[0]][BX[1]]), bh[-BX[0]][BX[2]] = mh(xh, bh[-BX[0]][BX[2]]), bh[-BX[0]][BX[20]] = mh(Vh, bh[-BX[0]][BX[20]]), bh[-BX[0]][BX[14]] = mh(kh, bh[-BX[0]][BX[14]]), bh[-BX[0]][BX[10]] = mh(Oh, bh[-BX[0]][BX[10]]), bh[-BX[0]][BX[0]] = mh(vh, bh[-BX[0]][BX[0]]), bh[-BX[0]][BX[23]] = mh(Zh, bh[-BX[0]][BX[23]]), bh[-BX[0]][BX[25]] = mh(Rh, bh[-BX[0]][BX[25]]))
              }
              return bh[-BX[0]]
            }

            function mh(...hh) {
              return ZX(hh[BX[12]] = BX[20], hh[BX[20]] = (hh[BX[1]] & BX[67]) + (hh[BX[2]] & BX[67]), hh[BX[42]] = (hh[BX[1]] >> BX[37]) + (hh[BX[2]] >> BX[37]) + (hh[BX[20]] >> BX[37])), hh[BX[42]] << BX[37] | hh[BX[20]] & BX[67]
            }
            return ZX(hh[BX[12]] = BX[1], hh[-BX[33]] = BX[1], hh[-BX[48]] = ""), hh[BX[41]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(...hh) {
                return hh[BX[12]] = BX[2], Vh(function(hh) {
                  return Rh(Kh(Zh(hh), hh.length * BX[3]))
                }(vh(hh[BX[1]])))
              },
              b64: bh,
              any: Bh,
              hex_hmac: function(...hh) {
                return hh[BX[12]] = BX[20], Vh(xh(vh(hh[BX[1]]), vh(hh[BX[2]])))
              },
              b64_hmac: bh,
              any_hmac: Bh
            }
          }();
          console.log(hh)
        }), kh || (kh = function(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = Vh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }), Vh || (Vh = function(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh;
          for (ZX(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = BX[1], kh = BX[1], Oh = -BX[2]), vh = BX[1]; vh < Bh; vh++) {
            var Zh = 'apJ6tZCug*DIw5k&A/2f#Bh(,+4}ORHU%iS!z>W9G[dnoX_$q=M0yTPVQlv:r"cb?E3^;x.7{8)K<`1|]N~@mjFYsLe'.indexOf(bh[vh]);
            if (Zh !== -BX[2])
              if (Oh < BX[1]) Oh = Zh;
              else {
                ZX(Oh += Zh * BX[28], Vh |= Oh << kh, kh += (Oh & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(xh.push(Vh & BX[11]), Vh >>= BX[3], kh -= BX[3])
                } while (kh > BX[25]);
                Oh = -BX[2]
              }
          }
          return Oh > -BX[2] && xh.push((Vh | Oh << kh) & BX[11]), VX(xh)
        }), kh(115) in OX && Oh(), ZX(vh = void 0, Zh = {
          [kh(BX[66])]: function(...hh) {
            function bh(...hh) {
              return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
                for (ZX(hh[BX[12]] = BX[2], hh[BX[2]] = '5PGtAfc`9ZL7S}~e=aQR!"wDUos?(&vF4YO)*zpNB_%|3Ky2gdT1/0m6xCH{rW.^E>],;qul$b@I#J8j+nkXi[Vh:M<', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[20]].length, hh[BX[68]] = [], hh[BX[0]] = BX[1], hh[BX[36]] = BX[1], hh[-BX[69]] = -BX[2]), hh[BX[3]] = BX[1]; hh[BX[3]] < hh[BX[14]]; hh[BX[3]]++)
                  if (hh[BX[34]] = hh[BX[2]].indexOf(hh[BX[20]][hh[BX[3]]]), hh[BX[34]] !== -BX[2])
                    if (hh[-BX[69]] < BX[1]) hh[-BX[69]] = hh[BX[34]];
                    else {
                      ZX(hh[-BX[69]] += hh[BX[34]] * BX[28], hh[BX[0]] |= hh[-BX[69]] << hh[BX[36]], hh[BX[36]] += (hh[-BX[69]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                      do {
                        ZX(hh[BX[68]].push(hh[BX[0]] & BX[11]), hh[BX[0]] >>= BX[3], hh[BX[36]] -= BX[3])
                      } while (hh[BX[36]] > BX[25]);
                      hh[-BX[69]] = -BX[2]
                    } return hh[-BX[69]] > -BX[2] && hh[BX[68]].push((hh[BX[0]] | hh[-BX[69]] << hh[BX[36]]) & BX[11]), VX(hh[BX[68]])
              }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
            }
            bh(BX[5]) + BX[19] in OX && function() {
              var hh = function(...hh) {
                if (ZX(hh[BX[12]] = BX[2], hh[-BX[70]] = hh[BX[1]].length), hh[-BX[70]] < BX[20]) return BX[1];
                if (ZX(hh[BX[20]] = Math.max(...hh[BX[1]]), hh[BX[14]] = Math.min(...hh[BX[1]])), hh[BX[20]] === hh[BX[14]]) return BX[1];
                for (ZX(hh[BX[10]] = Array(hh[-BX[70]] - BX[2]).fill(Number.MAX_SAFE_INTEGER), hh[BX[47]] = Array(hh[-BX[70]] - BX[2]).fill(Number.MIN_SAFE_INTEGER), hh[BX[36]] = Math.ceil((hh[BX[20]] - hh[BX[14]]) / (hh[-BX[70]] - BX[2])), hh[BX[7]] = BX[1]), hh[BX[71]] = BX[1]; hh[BX[71]] < hh[-BX[70]]; hh[BX[71]]++) hh[BX[1]][hh[BX[71]]] !== hh[BX[14]] && hh[BX[1]][hh[BX[71]]] !== hh[BX[20]] && ZX(hh[BX[7]] = Math.floor((hh[BX[1]][hh[BX[71]]] - hh[BX[14]]) / hh[BX[36]]), hh[BX[10]][hh[BX[7]]] = Math.min(hh[BX[10]][hh[BX[7]]], hh[BX[1]][hh[BX[71]]]), hh[BX[47]][hh[BX[7]]] = Math.max(hh[BX[47]][hh[BX[7]]], hh[BX[1]][hh[BX[71]]]));
                for (ZX(hh[BX[72]] = Number.MIN_SAFE_INTEGER, hh[-BX[32]] = hh[BX[14]]), hh[-BX[73]] = BX[1]; hh[-BX[73]] < hh[-BX[70]] - BX[2]; hh[-BX[73]]++) hh[BX[10]][hh[-BX[73]]] === Number.MAX_SAFE_INTEGER && hh[BX[47]][hh[-BX[73]]] === Number.MIN_SAFE_INTEGER || ZX(hh[BX[72]] = Math.max(hh[BX[72]], hh[BX[10]][hh[-BX[73]]] - hh[-BX[32]]), hh[-BX[32]] = hh[BX[47]][hh[-BX[73]]]);
                return hh[BX[72]] = Math.max(hh[BX[72]], hh[BX[20]] - hh[-BX[32]]), hh[BX[72]]
              };
              console.log(hh)
            }(), ZX([
              [hh[BX[21]], hh[-BX[74]], hh[-BX[44]]], hh[BX[14]]
            ] = bX, console[bh(137)]("" + hh[BX[21]][bh(138)](".") + (bh(139) + bh(140)) + hh[-BX[44]][bh(141) + "me"] + bh(142) + hh[-BX[74]]))
          }
        }), bh === kh(143) + kh(144)) {
        function Rh(...hh) {
          ZX(hh[BX[12]] = BX[1], hh[BX[21]] = function(...hh) {
            for (ZX(hh[BX[12]] = BX[2], hh[-BX[75]] = BX[1], hh[BX[20]] = {}, hh[BX[19]] = BX[1], hh[BX[77]] = BX[1], hh[BX[47]] = BX[1], hh[BX[23]] = hh[BX[1]].length), hh[BX[76]] = BX[1]; hh[BX[76]] < hh[BX[23]]; hh[BX[76]]++) {
              for (ZX(hh[BX[20]] = {}, hh[BX[19]] = BX[1], hh[BX[77]] = BX[2]), hh[BX[78]] = hh[BX[76]] + BX[2]; hh[BX[78]] < hh[BX[23]]; hh[BX[78]]++) hh[BX[1]][hh[BX[76]]].x !== hh[BX[1]][hh[BX[78]]].x || hh[BX[1]][hh[BX[76]]].y !== hh[BX[1]][hh[BX[78]]].y ? (hh[BX[1]][hh[BX[76]]].y === hh[BX[1]][hh[BX[78]]].y ? hh[BX[47]] = Number.MAX_SAFE_INTEGER : hh[BX[47]] = (hh[BX[1]][hh[BX[76]]].x - hh[BX[1]][hh[BX[78]]].x) / (hh[BX[1]][hh[BX[76]]].y - hh[BX[1]][hh[BX[78]]].y), hh[BX[20]][hh[BX[47]]] || (hh[BX[20]][hh[BX[47]]] = BX[1]), ZX(hh[BX[20]][hh[BX[47]]]++, hh[BX[19]] = Math.max(hh[BX[19]], hh[BX[20]][hh[BX[47]]]))) : hh[BX[77]]++;
              ZX(hh[BX[19]] += hh[BX[77]], hh[-BX[75]] = Math.max(hh[-BX[75]], hh[BX[19]]))
            }
            return hh[-BX[75]]
          }, console.log(hh[BX[21]]))
        }
        kh(145) + "j" in OX && Rh(), bX = []
      }
      if (bh === kh(146) + kh(147)) {
        function nh(...bh) {
          var Bh;
          if (ZX(bh[BX[12]] = BX[1], Bh = function(...bh) {
              return function(...hh) {
                return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
                  for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = '5=y_[?&{XIpRcqzY7s6C@Q#%]w+>M;2D~^JOTHEUxoBb4.A"i8S9vNfme$WPu*3kh(aVK1F`Ltl,|gGj0dZn:/)r<}!', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[19]] = hh[BX[20]].length, hh[BX[41]] = [], hh[-BX[79]] = BX[1], hh[BX[23]] = BX[1], hh[BX[7]] = -BX[2]), hh[-BX[80]] = BX[1]; hh[-BX[80]] < hh[BX[19]]; hh[-BX[80]]++)
                    if (hh[BX[81]] = hh[BX[21]].indexOf(hh[BX[20]][hh[-BX[80]]]), hh[BX[81]] !== -BX[2])
                      if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[81]];
                      else {
                        ZX(hh[BX[7]] += hh[BX[81]] * BX[28], hh[-BX[79]] |= hh[BX[7]] << hh[BX[23]], hh[BX[23]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                        do {
                          ZX(hh[BX[41]].push(hh[-BX[79]] & BX[11]), hh[-BX[79]] >>= BX[3], hh[BX[23]] -= BX[3])
                        } while (hh[BX[23]] > BX[25]);
                        hh[BX[7]] = -BX[2]
                      } return hh[BX[7]] > -BX[2] && hh[BX[41]].push((hh[-BX[79]] | hh[BX[7]] << hh[BX[23]]) & BX[11]), VX(hh[BX[41]])
                }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
              }(BX[90]) + "o" in OX && function() {
                function hh(...hh) {
                  for (ZX(hh[BX[12]] = BX[2], hh[BX[2]] = 'loQ)inABXEH`yr[q!a0@4Pc#CVs=/9N<bWF7_YUepDj^:dutkOm}.;gJ>v{hZfLS?($K&]RIwz6xTGM"52%|~,381*+', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[20]].length, hh[BX[10]] = [], hh[-BX[82]] = BX[1], hh[BX[23]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[8]] = BX[1]; hh[BX[8]] < hh[BX[14]]; hh[BX[8]]++)
                    if (hh[BX[34]] = hh[BX[2]].indexOf(hh[BX[20]][hh[BX[8]]]), hh[BX[34]] !== -BX[2])
                      if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[34]];
                      else {
                        ZX(hh[BX[7]] += hh[BX[34]] * BX[28], hh[-BX[82]] |= hh[BX[7]] << hh[BX[23]], hh[BX[23]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                        do {
                          ZX(hh[BX[10]].push(hh[-BX[82]] & BX[11]), hh[-BX[82]] >>= BX[3], hh[BX[23]] -= BX[3])
                        } while (hh[BX[23]] > BX[25]);
                        hh[BX[7]] = -BX[2]
                      } return hh[BX[7]] > -BX[2] && hh[BX[10]].push((hh[-BX[82]] | hh[BX[7]] << hh[BX[23]]) & BX[11]), VX(hh[BX[10]])
                }

                function bh(...bh) {
                  return bh[BX[12]] = BX[2], typeof Gf[bh[BX[1]]] === BX[16] ? Gf[bh[BX[1]]] = hh(yf[bh[BX[1]]]) : Gf[bh[BX[1]]]
                }

                function Bh(...hh) {
                  hh[BX[12]] = BX[2];
                  const bh = {};
                  for (let Bh of hh[BX[1]].replace(/[^w]/g, "").toLowerCase()) bh[Bh] = bh[Bh] + BX[2] || BX[2];
                  return bh
                }

                function xh(...hh) {
                  hh[BX[12]] = BX[20];
                  const bh = buildCharMap(hh[BX[1]]),
                    Bh = buildCharMap(hh[BX[2]]);
                  for (let xh in bh)
                    if (bh[xh] !== Bh[xh]) return BX[83];
                  return Object.keys(bh).length === Object.keys(Bh).length || BX[83]
                }

                function Vh(hh) {
                  return kh(hh) !== 1 / 0
                }

                function kh(...hh) {
                  if (hh[BX[12]] = BX[2], !hh[BX[1]]) return -BX[2];
                  const bh = kh(hh[BX[1]].left),
                    Bh = kh(hh[BX[1]].right),
                    xh = Math.abs(bh - Bh);
                  if (bh === 1 / 0 || Bh === 1 / 0 || xh > BX[2]) return 1 / 0;
                  return Math.max(bh, Bh) + BX[2]
                }
                window[bh(BX[45]) + bh(150) + bh(BX[59]) + "_"] = {
                  buildCharacterMap: Bh,
                  isAnagrams: xh,
                  isBalanced: Vh,
                  getHeightBalanced: kh
                }
              }(), bX = bh, Zh[hh].apply(this)
            }, bh[-BX[84]] = xh[hh]), bh[-BX[84]]) {
            function Vh(...hh) {
              for (ZX(hh[BX[12]] = BX[2], hh[-BX[54]] = '|*{$`y&01H/,F:xnrUv#k2j;7ATgtbM3_pDP"XO+z!)f6aG@4lB~CIR]Y5JiQ.ZEmLKq=[8uhwSsc}V(?Wd<%e>^o9N', hh[BX[42]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[42]].length, hh[BX[41]] = [], hh[BX[47]] = BX[1], hh[BX[85]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[78]] = BX[1]; hh[BX[78]] < hh[BX[14]]; hh[BX[78]]++)
                if (hh[BX[72]] = hh[-BX[54]].indexOf(hh[BX[42]][hh[BX[78]]]), hh[BX[72]] !== -BX[2])
                  if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[72]];
                  else {
                    ZX(hh[BX[7]] += hh[BX[72]] * BX[28], hh[BX[47]] |= hh[BX[7]] << hh[BX[85]], hh[BX[85]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                    do {
                      ZX(hh[BX[41]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[85]] -= BX[3])
                    } while (hh[BX[85]] > BX[25]);
                    hh[BX[7]] = -BX[2]
                  } return hh[BX[7]] > -BX[2] && hh[BX[41]].push((hh[BX[47]] | hh[BX[7]] << hh[BX[85]]) & BX[11]), VX(hh[BX[41]])
            }

            function kh(...hh) {
              return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = Vh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
            }

            function Oh(...hh) {
              ZX(hh[BX[12]] = BX[1], hh[BX[86]] = function(...hh) {
                for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = hh[BX[1]].length, hh[BX[42]] = [], hh[BX[14]] = BX[1]), hh[BX[10]] = BX[1]; hh[BX[10]] < hh[BX[21]]; hh[BX[10]]++) hh[BX[42]].push(hh[BX[10]] !== BX[1] && hh[BX[1]][hh[BX[10]]] > hh[BX[1]][hh[BX[10]] - BX[2]] ? hh[BX[42]][hh[BX[10]] - BX[2]] + BX[2] : BX[2]);
                for (hh[BX[49]] = hh[BX[21]] - BX[2]; hh[BX[49]] >= BX[1]; hh[BX[49]]--) hh[BX[49]] !== hh[BX[21]] - BX[2] && hh[BX[1]][hh[BX[49]]] > hh[BX[1]][hh[BX[49]] + BX[2]] && (hh[BX[42]][hh[BX[49]]] = Math.max(hh[BX[42]][hh[BX[49]]], hh[BX[42]][hh[BX[49]] + BX[2]] + BX[2])), hh[BX[14]] += hh[BX[42]][hh[BX[49]]];
                return hh[BX[14]]
              }, console.log(hh[BX[86]]))
            }
            kh(152) in OX && Oh(), bh[-BX[84]]
          }
          return Bh
        }
        vh = hX[hh] || (hX[hh] = nh())
      } else {
        function oh(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = '6^$x]="y7r.~32DnusKSE*tPBmc&T>#j5wv):aA0(XkIo!N,%g{eV_M`ihZ?LlGH[C9pQ4/}F|+Wb@18Ufqd<Y;zORJ', hh[-BX[87]] = "" + (hh[BX[1]] || ""), hh[BX[19]] = hh[-BX[87]].length, hh[BX[46]] = [], hh[BX[0]] = BX[1], hh[BX[89]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[78]] = BX[1]; hh[BX[78]] < hh[BX[19]]; hh[BX[78]]++)
            if (hh[BX[88]] = hh[BX[21]].indexOf(hh[-BX[87]][hh[BX[78]]]), hh[BX[88]] !== -BX[2])
              if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[88]];
              else {
                ZX(hh[BX[7]] += hh[BX[88]] * BX[28], hh[BX[0]] |= hh[BX[7]] << hh[BX[89]], hh[BX[89]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[46]].push(hh[BX[0]] & BX[11]), hh[BX[0]] >>= BX[3], hh[BX[89]] -= BX[3])
                } while (hh[BX[89]] > BX[25]);
                hh[BX[7]] = -BX[2]
              } return hh[BX[7]] > -BX[2] && hh[BX[46]].push((hh[BX[0]] | hh[BX[7]] << hh[BX[89]]) & BX[11]), VX(hh[BX[46]])
        }

        function Wh(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = oh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }

        function Th(...hh) {
          function bh(...hh) {
            return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
              for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = 'NjulDkX$Hm5aY(z2;1d=y/FJt[+0^&8"%Z)cg]Ov?h!fbCG.3#>qS<7Q,{T9pMLR~w*:Kx}B4I_`EiPno|U6se@VAWr', hh[-BX[90]] = "" + (hh[BX[1]] || ""), hh[BX[23]] = hh[-BX[90]].length, hh[-BX[72]] = [], hh[BX[47]] = BX[1], hh[BX[7]] = BX[1], hh[BX[78]] = -BX[2]), hh[BX[3]] = BX[1]; hh[BX[3]] < hh[BX[23]]; hh[BX[3]]++)
                if (hh[BX[30]] = hh[BX[21]].indexOf(hh[-BX[90]][hh[BX[3]]]), hh[BX[30]] !== -BX[2])
                  if (hh[BX[78]] < BX[1]) hh[BX[78]] = hh[BX[30]];
                  else {
                    ZX(hh[BX[78]] += hh[BX[30]] * BX[28], hh[BX[47]] |= hh[BX[78]] << hh[BX[7]], hh[BX[7]] += (hh[BX[78]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                    do {
                      ZX(hh[-BX[72]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[7]] -= BX[3])
                    } while (hh[BX[7]] > BX[25]);
                    hh[BX[78]] = -BX[2]
                  } return hh[BX[78]] > -BX[2] && hh[-BX[72]].push((hh[BX[47]] | hh[BX[78]] << hh[BX[7]]) & BX[11]), VX(hh[-BX[72]])
            }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
          }
          hh[BX[12]] = BX[1];
          const Bh = require("path"),
            {
              version: xh
            } = require("../../package"),
            {
              version: Vh
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: kh
            } = require("@redacted/components/package"),
            {
              sdkVersion: Oh
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Bh.resolve(__dirname, bh(BX[13]) + bh(155) + "js")
        }
        Wh(BX[91]) + BX[7] in OX && Th(), vh = Zh[hh]()
      }
      if (Bh === kh(156) + kh(157)) {
        function Hh(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh;
          for (ZX(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = BX[1], kh = BX[1], Oh = -BX[2]), vh = BX[1]; vh < Bh; vh++) {
            var Zh = '+w<,vy78!}&/"u*|x>[6.5`z%;@){S9#A:lBWtCTDRYEkUnFZdmrcGQgjHP2_(fq=s?Xi4LO]bNe1K~0h$JVIpM3ao^'.indexOf(bh[vh]);
            if (Zh !== -BX[2])
              if (Oh < BX[1]) Oh = Zh;
              else {
                ZX(Oh += Zh * BX[28], Vh |= Oh << kh, kh += (Oh & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(xh.push(Vh & BX[11]), Vh >>= BX[3], kh -= BX[3])
                } while (kh > BX[25]);
                Oh = -BX[2]
              }
          }
          return Oh > -BX[2] && xh.push((Vh | Oh << kh) & BX[11]), VX(xh)
        }

        function th(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = Hh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }
        return {
          [th(158) + th(BX[6])]: vh
        }
      } {
        function fh(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[91]] = 'gbu#,l_M6z9?tP2+%c4D>*}m)0fy=[iCS`;ZBRpw"1q7!AHsFQ/v&E$3~^5(xIW.eXok|8h{]:OUY<VadrNnLTKJGj@', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[19]] = hh[BX[20]].length, hh[BX[41]] = [], hh[BX[47]] = BX[1], hh[BX[36]] = BX[1], hh[BX[25]] = -BX[2]), hh[BX[23]] = BX[1]; hh[BX[23]] < hh[BX[19]]; hh[BX[23]]++)
            if (hh[BX[34]] = hh[BX[91]].indexOf(hh[BX[20]][hh[BX[23]]]), hh[BX[34]] !== -BX[2])
              if (hh[BX[25]] < BX[1]) hh[BX[25]] = hh[BX[34]];
              else {
                ZX(hh[BX[25]] += hh[BX[34]] * BX[28], hh[BX[47]] |= hh[BX[25]] << hh[BX[36]], hh[BX[36]] += (hh[BX[25]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[41]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[36]] -= BX[3])
                } while (hh[BX[36]] > BX[25]);
                hh[BX[25]] = -BX[2]
              } return hh[BX[25]] > -BX[2] && hh[BX[41]].push((hh[BX[47]] | hh[BX[25]] << hh[BX[36]]) & BX[11]), VX(hh[BX[41]])
        }

        function Xh(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = fh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }

        function Kh(...hh) {
          var bh;
          ZX(hh[BX[12]] = BX[1], bh = function(...hh) {
            ZX(hh[BX[12]] = BX[2], this.capacity = hh[BX[1]], this.length = BX[1], this.map = {}, this.head = BX[92], this.tail = BX[92])
          }, bh.prototype.get = function(...hh) {
            var bh;
            return ZX(hh[BX[12]] = BX[2], bh = this.map[hh[BX[1]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -BX[2]
          }, bh.prototype.put = function(...hh) {
            ZX(hh[BX[12]] = BX[20], this.map[hh[BX[1]]] ? (this.remove(this.map[hh[BX[1]]]), this.insert(hh[BX[1]], hh[BX[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh[BX[1]], hh[BX[2]])) : (this.insert(hh[BX[1]], hh[BX[2]]), this.length++))
          }, bh.prototype.remove = function(hh) {
            var bh, Bh = hh.prev;
            (bh = hh.next) && (bh.prev = Bh), Bh && (Bh.next = bh), this.head === hh && (this.head = bh), this.tail === hh && (this.tail = Bh), delete this.map[hh.key]
          }, bh.prototype.insert = function(hh, bh) {
            var Bh = new List(hh, bh);
            ZX(this.tail ? (this.tail.next = Bh, Bh.prev = this.tail, this.tail = Bh) : (this.tail = Bh, this.head = Bh), this.map[hh] = Bh)
          }, console.log(bh))
        }
        return Xh(BX[53]) + BX[36] in OX && Kh(), vh
      }
    }

    function ZX() {
      ZX = function() {}
    }
    ZX(Gf = {}, yf = ["TXy=[zVi<BTv(t,lFM`s", "}nAk{7=X>L#U%U(uNQQ%ZQAjJO(=%iyO9&ds$)aIj,kiCD0|cTwI", '`B,%mgdLMeY0E";gl#$%Bbk=8aTB>t|G!G(y9$Aj:sN:nYT', "&,GDC>ljEVc@N@;uj&skJnA", "*e=S`eI8rM:+QU[C!=T.w0;k0BBmzJ6q::ON5}G.y[T}Mbtd?`gIH@AXTB", '3"vI9y]hN%|iUS"qtrjf"ydk#xJvD~~C8A', "W{=S$9nQ.X7v[D&XvmC~5eot", ",:8]7>{h7a|%QYNOgI/fg:JP*enHh", "#fusF8ja}rqx&v/u=Th~l>?uFXby4d(l1pjN", "`ICkO@qtVFbXrUA&{#}ly$iQr[Yv2U1&J#y]V;tayLMFE&*j", "F,Gw($B=1so~5v8~9xKfZ==8MewnPo|.<;hm)Wf.rM*", "$V.H@j1.`YXda3KCM#pmj)OhRiY}O3*Fl,L~sn<_=UU1@dDf)A", "Yuh0f`&6*64Z`|}~}pWN7xTh", "6{)`?7nX|1aTV~,u^GySC9sH][68L`+XB,tvIb<VoRQF;~t#D6WH", 'g1}yw0?i}M}eNSQ~.`gs5jcp%YW"zJ6laGg5,2wYnxJ}B~jd', '"|*,c3[Q;sFI@DOpz;`5X@ti{UZRu3~Cf.A*k>>Y$O4O5;".%A', "y&^%#9uj^L)=t|>g3xV=~u&0PY", "~pKD`%#6t,_]1j<7LQZL^vrYjaz[<Mr.Ir)lJv1WwrU:EwRu!pJ", '0Tsmz`ek86%9zeKCY&f8NnAX.U2h>ty"O6O]n=f.J', '"#6meeMOhs+RVx_p/xx.x}x.8a7W(M,C$G.fc8kj|Fkfp"gf9Ut', "Ks4I{[wh", "I,Y=s63Y01M%<>aX][b~.x0.s%P", '"Qs0~>JParV&AM"Gsrl.ri@C|U|F8Me.A=&=RWVdH', "jm`8p/!XH", "*M<5c,g>]P~J)er.WsB]|)A", "qm$l$27r76_V);vOY&`yv}!V]PlW+U(o", "9&%s%&=8MR!yi^5OLQ:Sj>ek!Ez]A", ";J3]bQA", 'A,,f(6;kNBV^"D7dNurwDvyXQT)ZM$.7"h', '61WN&0ei^[>5So0"^xNv}$].VnXI?>|lYDs/&>|8.RBy:d"pcTFIhzPh', 'MV,yz{06"BYF*v`&BXAIdxKjQL~', "8`=]t@@.eFD}ev0$MQy.{w[iJVCdo>V|BGRH7u3CJsE])D%Ci:&Dep@.D", "o6)|?,F>[F{l)j]Oh=[wVn1h", '2mWH!/_QGYSGg$9pswgkAj"7nx)K#|dqC;JNQ&FCxT#Rho]$K=F0}6&>~U', ":;ySIPedtr>T}UKpfMgw:%Dk8OL~j~tjasgD,&Mh", "B6#vnzZW^Tj~PD5|D#+fzb`m/T[yQt5XQmfsl", "0xP8j9rC)i4@seI", "^:y=Vy{6hM8Ev3nd>uGsK", "Ou|~2/yV]X7y`UpXMm;mzx`0yL&J~2kFHQ!It@sOz6%yG3k.mmt", ":&s0W=aV3OU~J+gX+muI~$CO~xC", "3&PHz{LXdFM%P;p&o,o*u73H7Vq;woaXaF>l_{]hYEbWL;67", "i,I%26ydXecb,&WO5TPN^g|a4F9h]DOlUe>D", "8|d/p):ID,dFYzs", 'UXM8c3LL3OM&1d)pS7dI8rzuj,3[<J0"#:h', "{I!,X6uu[i.1nw%.feUH", '[m&DJQ,:ROmT_"^Gk,%s*88t', 'J|pvrpqQsUcPi"nd3{.f{7WG#x[+3M/~NXC,#&VX/L', 'FuYHa=vQ"U', '6;C~`P#OynkH#2#"g6x.jx)GIaxT<>DklG$8_bg7/[J>Rv;pHh', "#uX!;0TPJ6O;m2<l}BPH", "6:dsDndQV15h_wEdt!gD", "d=j]|3Niln{Wg`N", "r;(I(6`h;PT0eMPp=B3!tQ~OkE.}%~q$I=#!2yA", "j.dwu>nkTns&N&cK,;[s", "`:{H^vk8pMexFoKp@1QDzW}C8O3bh", '_m*I^PEX2OeH9Mq"', '=[b~&wmYpr`]:jo~G,a,(`4C9MnUp"7F1f>sd`8:|nMph', "$mPf|5%hwXwU,YQOgmRNo$udj,nHMt", "xugyrQNdpO/QwDQgNDmPePA", '`:jH9@"CLBN~Wd9pEJw~/@@mzOwU7t', '<1{8>&rC%aToOUkkMsrs.39dHB%"&DUgZfWN?[MCROLiPoP~:f$8_`5CsB', "e;L,/6~7DO0!R;lGG.>wDQA", '%,E!J@h0?[J,xUqgIs8PfxsP"U=ZS@DkOX3!l', "8p$lMbM>%Bn5+$hFV:h", 'W{Fmn=qusU875eq$51J=1zyVQr}+riN"!I_lq7A', "%G}57/Uate6T9MmC6U~./@}hzsLBPDQ~&;S%/@A", "wpG*!:G79VlnWD_CV=:Sk)A", '@pr5%r5m]PJ&|w&&4xt]D=(CMX(+J3y$KV"Iq&{>=nxH8JCO:,GD', "xFdkV3LL)O<M7t", 'E:{l){,_5FtYo>Rl0FQD0@|jpO0hmiyg{VtmLn)6Xe+X}+&"5{J', '"G~!*ueXx1a!M|p&l#KDAiW651H:O3tk,B&HniNLws', 'xp)`;:lXFrX}c"1f0n.fF`nt', "_U3Sj,C7msC9xUP~&ec]hjakp6b9LeI", 'IGd5"3P0gY^E?~QOe&%DHWA', "ixWfpx|LsFm93t4o0x]DK", '3JGyZPgW7suFv~y"{ml.En8iS,&fzJv"{py.<yz8cBK%Re_lhR2mX', 'DD:.!x=iJV57Ot.76ui!"', "%GwmS}da6FW+C^JX6nt", "/n8%g)z9AVRY6D^k*;j.$,56/X9jS;V", 'q&z]N_s"76@TQ^E&N.F~:eZ.?F_j9~4pG1{=?:ljp6_Qlx<7)m2]Q2,t', 'R|kD!85CpeP9"j%CG:F~*8%>x[4h#U1j{1nlC[lL=Tbdz>~FE,C0$2O>cBd', 'SrDH8&LdZe>T"oEd~Bt', '+fG8|,yV@,T;V3^7tr:.ivZG0x57LgaX21^=veEkd16"3t', "kQ/lj9h7@eO2u3T|Z5h,c5N8?U*;:3*f<prwW}cd6ni", "/mB]x+vd>RonR;ejvft", "Y6f8~xp_ZOv5Z3aX", ">VsI1%0CKOW[Wv=|R`Hs", "}n^l.`6>z,2+(`T$}[/HO$L8d1[", "cxS=/{Qt", 'FmF0VWILUR]r#|Gp3"s/V;qk[YIIV>V|.eZ=?[nQtV6+&YH', 'B6T=!5Ujv1EXMt/OJ!mL7x5Y~FBWE"V$jJwIa=Njxn2LFvouJeDS=nA', '".F~P0b8gaeE*;N"BXN~/nI_xF', "c;!~7)=VmaAvwwufVGFkgw4FmV", '5J>8nQLQ{XS2y3AGDXt!q9|a>R)"u3A#FrtSAgK8n[sIh', '"1p!,Qg>!R`+1YI&hEJ', ',BL,NjB8|1_"e~ZFWF3]~3d9inwyh', "L`kyV=O.>e%+So&O1,`8K", "Vwh0RbVXHN4]Lv_pw1%5F64.js1Q|@]gdms,4{(H=T&", "l1%l0=ld$Oq9h", "^`*01QcVvF^[0$4C,V_l!>{h", 'gGK8Svu8aeuyK2lkF6uw$u">}M>ypUzlQ6^=.>0.CUMvP;d74q{N#5?i#F', "SGZ]^i:i>LF0P^1G0f{H*/Whx[kUl>H&nf,D,2k=CFFm[MV", "SeSH5jc_t,Ukj~dlf&QHr=sC.X2ek&dqgn4L", "mVp0k/6Y869[{D{O@+wIA%3CSOf%cWD$Y`9m@@?t", "n1M*[mK8Ds/TVM5f3+&HF%P7m6qWnig&%mo0/Wkdlx?;93Yg(+NvGxWm+Y", "D|;54$mGNx_.497FGe?N^i~>hXmlH$I", "h7vIM@RCyP#", 'p,M8ev(GRi~%g|}|D`Kwq[edIaiDLgD#f:S8PPTY}X0XyxI"[:_Db0:V(Y', "gJ95}ntd~F", "Ksz]bi_dp,P", "u1ZLV_[k9V", 'EJYN`b,QrrE93>1F5fT.&7h("1KnSz1G5{Hs(>_uAe8[h', '",Z.aiFO#U2"`$^.=;T.9=vibMlB83="}U(w0nVXDsI>h', "?VAs*:Oh", "Em$f]@Bt", "g=%*$9MJ", "}S$q", "!H`i~FJtgh%?Dp", "wqNb14@Sj(W>cp", "RR}i14Im[q6vQi", "01N0uF6ETcL%Pp", "PH+vj%@SIq6(Kp", "PjOi!eECqj9", "owa*i;fp", "F6ek4W}Y", "cnLcz~pY", "mNs]`", "cnLc7fgV", "!xe#5", 'Q,L+hrT"hYd9}6', "44kwVB6$!9>bg6", "VpP2dp6#MR>Zm&", "dD0(E(I@U#mn.+", "rYbs~TcUrX]nF.", "8BRm8S0Os2`", "jq+0,WMJ", "Z&,fz2JP", ";1/J|+5", "Y|om?", "r<BATNLP", "4CX9lw5", "6l)4S6SG", "y<?X[B45", "0S0g%;oJ", "uw6{R", '{PJ}"9jp', "+EU<!PWJ", "{0KT4", 'q~T;!v"=', "#1CARJDo", "^F2x2mto", "GdE}g{XQ", ";G,b{I:*", "P>Ce51T$", '|vz#"Bdu', "Gm:%Q}jj", "061<o]rJ", "Y:kuB", "4il)Gq[<", "F#BS%", "AvYCw.*b", "Nw8H4>}h", "Ap_hktw0", "dd&o|IiD}O", '"VpL8_y', ".W5@h(tbH", '"VpL8_`z', "P8=5", "dns$tyjM", "s9vLFE/R", "YWe3h", "$2)I8gFM", "m5i<Y", "=xXh@qpM", "A:OLt", "0pD]zWA", "Ss.|VD$1", "`O_7]bE1", "b~%x)^|G", "2z$j]4qb", "2~Yf", "}<#Km6?Bcur7c", "XDU`m6Mw", "z!9H"]), ZX(Pf = function(...hh) {
      ZX(hh[BX[12]] = BX[1], hh[BX[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], hh[BX[2]] = BX[17], hh[-BX[13]] = []);
      try {
        ZX(hh[BX[2]] = Object, hh[-BX[13]][BX[27]]("".__proto__.constructor.name))
      } catch (yf) {}
      hh: for (hh[BX[14]] = BX[1]; hh[BX[14]] < hh[BX[15]][BX[12]]; hh[BX[14]]++) try {
        for (hh[BX[2]] = hh[BX[15]][hh[BX[14]]](), hh[BX[10]] = BX[1]; hh[BX[10]] < hh[-BX[13]][BX[12]]; hh[BX[10]]++)
          if (typeof hh[BX[2]][hh[-BX[13]][hh[BX[10]]]] === BX[16]) continue hh;
        return hh[BX[2]]
      } catch (yf) {}
      return hh[BX[2]] || this
    }() || {}, rf = Pf.TextDecoder, Uf = Pf.Uint8Array, Af = Pf[BX[102]], Mf = Pf.String || String, Ef = Pf.Array || Array, uf = function() {
      var hh, bh, Bh = new Ef(BX[40]);
      return ZX(hh = Mf[BX[24]] || Mf.fromCharCode, bh = []),
        function(...xh) {
          for (ZX(xh[BX[12]] = BX[2], xh[BX[21]] = BX[17], xh[BX[20]] = BX[17], xh[BX[19]] = xh[BX[1]][BX[12]], bh[BX[12]] = BX[1]), xh[-BX[18]] = BX[1]; xh[-BX[18]] < xh[BX[19]];) ZX(xh[BX[20]] = xh[BX[1]][xh[-BX[18]]++], xh[BX[20]] <= BX[33] ? xh[BX[21]] = xh[BX[20]] : xh[BX[20]] <= 223 ? xh[BX[21]] = (xh[BX[20]] & BX[56]) << BX[23] | xh[BX[1]][xh[-BX[18]]++] & BX[22] : xh[BX[20]] <= BX[85] ? xh[BX[21]] = (xh[BX[20]] & BX[44]) << BX[26] | (xh[BX[1]][xh[-BX[18]]++] & BX[22]) << BX[23] | xh[BX[1]][xh[-BX[18]]++] & BX[22] : Mf[BX[24]] ? xh[BX[21]] = (xh[BX[20]] & BX[25]) << BX[50] | (xh[BX[1]][xh[-BX[18]]++] & BX[22]) << BX[26] | (xh[BX[1]][xh[-BX[18]]++] & BX[22]) << BX[23] | xh[BX[1]][xh[-BX[18]]++] & BX[22] : (xh[BX[21]] = BX[22], xh[-BX[18]] += BX[14]), bh[BX[27]](Bh[xh[BX[21]]] || (Bh[xh[BX[21]]] = hh(xh[BX[21]]))));
          return bh.join("")
        }
    }()), ZX(hX = Object[xX(114)](BX[92]), bX = void 0), [][BX[12]] = BX[1], xX(161) in OX && function(...hh) {
      hh[BX[12]] = BX[1]
    }(), ZX(jf = (...hh) => {
      function bh(...hh) {
        return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(hh) {
          var bh, Bh, xh, Vh, kh, Oh, vh;
          for (ZX(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = BX[1], kh = BX[1], Oh = -BX[2]), vh = BX[1]; vh < Bh; vh++) {
            var Zh = 'A1"u;%0/v|PdUIRw4`cLHx>o.h)]<fG9Vg#b32jJOeWi+8B}Cyzs6kYK{n5(TE&@*pZX_!QDl=tFM7N$,q~a?[Smr^:'.indexOf(bh[vh]);
            if (Zh !== -BX[2])
              if (Oh < BX[1]) Oh = Zh;
              else {
                ZX(Oh += Zh * BX[28], Vh |= Oh << kh, kh += (Oh & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(xh.push(Vh & BX[11]), Vh >>= BX[3], kh -= BX[3])
                } while (kh > BX[25]);
                Oh = -BX[2]
              }
          }
          return Oh > -BX[2] && xh.push((Vh | Oh << kh) & BX[11]), VX(xh)
        }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
      }
      hh[BX[12]] = BX[2];
      const Bh = function(hh) {
          var bh;
          return {
            meta: {
              ...hh.meta,
              formatVersion: 9,
              variation: null !== (bh = hh.meta.variation) && void 0 !== bh ? bh : null
            },
            initialChunks: hh.initialChunks.map((hh => ({
              chunkPos: hh.chunkPos,
              rle: tf(hh.rle),
              sharedBlockData: mf("sharedBlockData", hh.sharedBlockData)
            }))),
            ticks: hh.ticks.map(zf),
            editState: hh.editState
          }
        }(hh[BX[1]]),
        xh = It(9);
      hh[BX[2]] = BX[17];
      try {
        function vh(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = '910?*|$_cu}<W3Fbm@eGOTv%w!A6o4D&P7iE^+Y#x2Qd[>p;.yjChqs{atJR:"BX5K8,Lg)nI(flVSH~/]MN=kr`zUZ', hh[BX[42]] = "" + (hh[BX[1]] || ""), hh[BX[93]] = hh[BX[42]].length, hh[BX[10]] = [], hh[-BX[94]] = BX[1], hh[BX[23]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[78]] = BX[1]; hh[BX[78]] < hh[BX[93]]; hh[BX[78]]++)
            if (hh[BX[72]] = hh[BX[21]].indexOf(hh[BX[42]][hh[BX[78]]]), hh[BX[72]] !== -BX[2])
              if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[72]];
              else {
                ZX(hh[BX[7]] += hh[BX[72]] * BX[28], hh[-BX[94]] |= hh[BX[7]] << hh[BX[23]], hh[BX[23]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[10]].push(hh[-BX[94]] & BX[11]), hh[-BX[94]] >>= BX[3], hh[BX[23]] -= BX[3])
                } while (hh[BX[23]] > BX[25]);
                hh[BX[7]] = -BX[2]
              } return hh[BX[7]] > -BX[2] && hh[BX[10]].push((hh[-BX[94]] | hh[BX[7]] << hh[BX[23]]) & BX[11]), VX(hh[BX[10]])
        }

        function Zh(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = vh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }

        function Rh(...hh) {
          function bh(...hh) {
            return hh[BX[12]] = BX[2], hh[BX[1]][BX[2]] * BX[96] + (hh[BX[1]][BX[1]] < BX[1] ? BX[95] | hh[BX[1]][BX[1]] : hh[BX[1]][BX[1]])
          }

          function Bh(hh) {
            switch (((hh & BX[95]) !== BX[1]) * BX[2] + (hh < BX[1]) * BX[20]) {
              case BX[1]:
                return [hh % BX[95], Math.trunc(hh / BX[96])];
              case BX[2]:
                return [hh % BX[95] - BX[95], Math.trunc(hh / BX[96]) + BX[2]];
              case BX[20]:
                return [((hh + BX[95]) % BX[95] + BX[95]) % BX[95], Math.round(hh / BX[96])];
              case BX[14]:
                return [hh % BX[95], Math.trunc(hh / BX[96])]
            }
          }
          hh[BX[12]] = BX[1], ZX(hh[BX[19]] = bh([BX[20], BX[10]]), hh[BX[41]] = bh([BX[2], BX[20]]), hh[-BX[97]] = hh[BX[19]] + hh[BX[41]], hh[BX[14]] = hh[-BX[97]] - hh[BX[41]], hh[BX[7]] = hh[BX[14]] * BX[20], hh[BX[0]] = hh[BX[7]] / BX[20], console.log(Bh(hh[-BX[97]])), console.log(Bh(hh[BX[14]])), console.log(Bh(hh[BX[7]])), console.log(Bh(hh[BX[0]])))
        }
        Zh(162) + "L" in OX && Rh(), hh[BX[2]] = xh[Zh(163)](Bh)
      } catch (Oh) {
        function nh(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[99]] = 'yzR%3SHTB5X&N?~+w21Uh#/<b]{KJe@^0sj*I;PZ=>x8QY9}Fr7Vp`W.l64!vDacgmno"A|fC)td(L[q_GkOE$Mu,i:', hh[BX[42]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[42]].length, hh[BX[10]] = [], hh[BX[47]] = BX[1], hh[BX[36]] = BX[1], hh[BX[98]] = -BX[2]), hh[BX[3]] = BX[1]; hh[BX[3]] < hh[BX[14]]; hh[BX[3]]++)
            if (hh[BX[34]] = hh[BX[99]].indexOf(hh[BX[42]][hh[BX[3]]]), hh[BX[34]] !== -BX[2])
              if (hh[BX[98]] < BX[1]) hh[BX[98]] = hh[BX[34]];
              else {
                ZX(hh[BX[98]] += hh[BX[34]] * BX[28], hh[BX[47]] |= hh[BX[98]] << hh[BX[36]], hh[BX[36]] += (hh[BX[98]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[10]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[36]] -= BX[3])
                } while (hh[BX[36]] > BX[25]);
                hh[BX[98]] = -BX[2]
              } return hh[BX[98]] > -BX[2] && hh[BX[10]].push((hh[BX[47]] | hh[BX[98]] << hh[BX[36]]) & BX[11]), VX(hh[BX[10]])
        }

        function oh(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = nh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }
        throw ZX(console[oh(BX[76])](Bh), xh[oh(165)](Bh, {
          [oh(BX[35]) + oh(167)](...hh) {
            function bh(...hh) {
              return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
                for (ZX(hh[BX[12]] = BX[2], hh[-BX[100]] = 'rRM2z|u<`U*NvwiTSCpPWY>.ts]hlLD:3+XOb7y}(1BK8J!An0j$%@{~"_65F,Qq4/#;x=&9E?[^IV)cgfkoGdZmaHe', hh[BX[20]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[20]].length, hh[BX[10]] = [], hh[BX[47]] = BX[1], hh[BX[36]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[93]] = BX[1]; hh[BX[93]] < hh[BX[14]]; hh[BX[93]]++)
                  if (hh[BX[101]] = hh[-BX[100]].indexOf(hh[BX[20]][hh[BX[93]]]), hh[BX[101]] !== -BX[2])
                    if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[101]];
                    else {
                      ZX(hh[BX[7]] += hh[BX[101]] * BX[28], hh[BX[47]] |= hh[BX[7]] << hh[BX[36]], hh[BX[36]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                      do {
                        ZX(hh[BX[10]].push(hh[BX[47]] & BX[11]), hh[BX[47]] >>= BX[3], hh[BX[36]] -= BX[3])
                      } while (hh[BX[36]] > BX[25]);
                      hh[BX[7]] = -BX[2]
                    } return hh[BX[7]] > -BX[2] && hh[BX[10]].push((hh[BX[47]] | hh[BX[7]] << hh[BX[36]]) & BX[11]), VX(hh[BX[10]])
              }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
            }
            return bX = [hh, {}], vX(bh(168), bh(BX[80]) + bh(170), bh(171) + bh(172))[bh(173) + bh(BX[89])]
          }
        })), Oh
      }
      const Vh = Nt(9, hh[BX[2]]),
        kh = SH[BX[102]][xX(BX[101])](BX[10]);
      return kh[bh(176) + bh(177) + "E"](9), SH[BX[102]].concat([kh, Vh])
    }, ef = (...hh) => {
      function bh(...hh) {
        return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = function(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[21]] = '9GbtOcAHfjxN1ea~Q#yB)Ps7n=g?km026:]8pV^|3!}I;_qM./vEd<C*Zo,Dz%W&L@5lFu+wi>{Y"X4R$hS[K(Jr`UT', hh[BX[103]] = "" + (hh[BX[1]] || ""), hh[BX[19]] = hh[BX[103]].length, hh[BX[41]] = [], hh[BX[0]] = BX[1], hh[BX[23]] = BX[1], hh[BX[7]] = -BX[2]), hh[BX[3]] = BX[1]; hh[BX[3]] < hh[BX[19]]; hh[BX[3]]++)
            if (hh[BX[34]] = hh[BX[21]].indexOf(hh[BX[103]][hh[BX[3]]]), hh[BX[34]] !== -BX[2])
              if (hh[BX[7]] < BX[1]) hh[BX[7]] = hh[BX[34]];
              else {
                ZX(hh[BX[7]] += hh[BX[34]] * BX[28], hh[BX[0]] |= hh[BX[7]] << hh[BX[23]], hh[BX[23]] += (hh[BX[7]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[41]].push(hh[BX[0]] & BX[11]), hh[BX[0]] >>= BX[3], hh[BX[23]] -= BX[3])
                } while (hh[BX[23]] > BX[25]);
                hh[BX[7]] = -BX[2]
              } return hh[BX[7]] > -BX[2] && hh[BX[41]].push((hh[BX[0]] | hh[BX[7]] << hh[BX[23]]) & BX[11]), VX(hh[BX[41]])
        }(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
      }
      hh[BX[12]] = BX[2], bh(178) in OX && function(...hh) {
        hh[BX[12]] = BX[1]
      }();
      const Bh = ut(hh[BX[1]]);
      if (Bh[bh(BX[99]) + bh(180)]) {
        function xh(...hh) {
          for (ZX(hh[BX[12]] = BX[2], hh[BX[104]] = 'Gcw]~AP1|WH2q9&!$vab;E=0SV(#>:?zKY_"BpIexkfj*86%/h{<UCn5iO[dM@DuNmy.Q}7+4ZF)t`^,rLoTRJlXsg3', hh[BX[42]] = "" + (hh[BX[1]] || ""), hh[BX[14]] = hh[BX[42]].length, hh[BX[41]] = [], hh[-BX[44]] = BX[1], hh[BX[36]] = BX[1], hh[BX[105]] = -BX[2]), hh[BX[78]] = BX[1]; hh[BX[78]] < hh[BX[14]]; hh[BX[78]]++)
            if (hh[BX[34]] = hh[BX[104]].indexOf(hh[BX[42]][hh[BX[78]]]), hh[BX[34]] !== -BX[2])
              if (hh[BX[105]] < BX[1]) hh[BX[105]] = hh[BX[34]];
              else {
                ZX(hh[BX[105]] += hh[BX[34]] * BX[28], hh[-BX[44]] |= hh[BX[105]] << hh[BX[36]], hh[BX[36]] += (hh[BX[105]] & BX[29]) > BX[30] ? BX[31] : BX[32]);
                do {
                  ZX(hh[BX[41]].push(hh[-BX[44]] & BX[11]), hh[-BX[44]] >>= BX[3], hh[BX[36]] -= BX[3])
                } while (hh[BX[36]] > BX[25]);
                hh[BX[105]] = -BX[2]
              } return hh[BX[105]] > -BX[2] && hh[BX[41]].push((hh[-BX[44]] | hh[BX[105]] << hh[BX[36]]) & BX[11]), VX(hh[BX[41]])
        }

        function Vh(...hh) {
          return hh[BX[12]] = BX[2], typeof Gf[hh[BX[1]]] === BX[16] ? Gf[hh[BX[1]]] = xh(yf[hh[BX[1]]]) : Gf[hh[BX[1]]]
        }
        return function(hh) {
          var bh, Bh, xh, Vh, kh;
          const Oh = null === (bh = hh.meta) || void 0 === bh ? void 0 : bh.formatVersion;
          if (!(0, Et.h)(Oh)) throw new Error(`Unsupported recording format version: ${Oh}`);
          if (!Array.isArray(hh.initialChunks) || !Array.isArray(hh.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const Zh of hh.ticks)
            if (!Array.isArray(Zh.structuralEvents) || !Array.isArray(Zh.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const vh = {
            ...hh.meta
          };
          return vh.formatVersion = 9, (0, ob.K)(vh.variation) && delete vh.variation, {
            meta: vh,
            initialChunks: hh.initialChunks.map((hh => {
              var bh;
              return {
                chunkPos: hh.chunkPos,
                rle: ff(hh.rle),
                sharedBlockData: null !== (bh = wf("sharedBlockData", hh.sharedBlockData)) && void 0 !== bh ? bh : []
              }
            })),
            ticks: hh.ticks.map(Df),
            editState: {
              cameraKeyframes: null !== (Bh = null === (xh = hh.editState) || void 0 === xh ? void 0 : xh.cameraKeyframes) && void 0 !== Bh ? Bh : [],
              playbackMark: null !== (Vh = null === (kh = hh.editState) || void 0 === kh ? void 0 : kh.playbackMark) && void 0 !== Vh ? Vh : null
            }
          }
        }(It(Bh[BX[106]])[Vh(181)](Bh[Vh(182) + Vh(183)]))
      }
      throw new vf(Bh[BX[106]])
    });
    var RX = Bh(845);
    const nX = {
      description: "Bloxd Replay",
      accept: {
        [IH.e]: IH.d
      }
    };

    function oX() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, RX.b)()
    }

    function WX(hh) {
      return hh instanceof DOMException && "AbortError" === hh.name
    }
    async function TX(hh) {
      if (hh && await async function(hh) {
          const bh = {
            mode: "readwrite"
          };
          return "granted" === await hh.queryPermission(bh) || "granted" === await hh.requestPermission(bh)
        }(hh)) return hh;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, IH.i)(),
          types: [nX]
        })
      } catch (bh) {
        if (WX(bh)) return null;
        throw bh
      }
    }
    async function HX(hh, bh) {
      const Bh = await hh.createWritable();
      await Bh.write(new Blob([bh], {
        type: IH.e
      })), await Bh.close()
    }
    var tX = Bh(10688);
    let fX = !1;
    async function XX(hh, bh) {
      var Bh, xh;
      const {
        files: Vh
      } = bh, kh = Vh.replayKey();
      if (null === kh) return "none";
      if (fX) throw new Error(tX.d.saveBusy.text);
      const Oh = null !== (Bh = null === (xh = Vh.saveRefusal) || void 0 === xh ? void 0 : xh.call(Vh)) && void 0 !== Bh ? Bh : null;
      if (null !== Oh) throw new Error(Oh);
      if (!bh.pickerSupported() && !bh.downloadSupported()) throw new Error(tX.d.appCantSave.text);
      fX = !0;
      try {
        return await async function(hh, bh, Bh) {
          const {
            files: xh
          } = bh, Vh = () => xh.replayKey() === Bh, kh = (hh, bh) => {
            Vh() && xh.markSaved(hh, bh)
          };
          let Oh = null;
          if (bh.pickerSupported()) {
            try {
              if (Oh = await bh.chooseFile(hh ? null : xh.fileHandle()), null === Oh) return "Zh"
            } catch (Zh) {
              bh.onFallback(Zh)
            }
            if (!Vh()) throw new Error(tX.d.saveClosed.text)
          }
          const vh = await xh.encode();
          if (null === vh) {
            if (null !== Oh) throw new Error(tX.d.saveClosed.text);
            return "none"
          }
          if (null !== Oh) try {
            return await bh.write(Oh, vh), kh(Oh), "written"
          } catch (Zh) {
            bh.onFallback(Zh)
          }
          return kh(null, bh.download(vh)), "downloaded"
        }(hh, bh, kh)
      } finally {
        fX = !1
      }
    }
    var KX = Bh(43123),
      mX = Bh(10686),
      wX = Bh(10715),
      lX = Bh(43127);
    const CX = [{
        label: "Linear",
        easing: lX.p
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: lX.i
      }, {
        label: "Ease Out",
        easing: lX.m
      }, {
        label: "Ease In Out",
        easing: lX.e
      }],
      iX = 200,
      YX = 150;

    function QX(hh) {
      const bh = hh => Number(hh.toFixed(3)).toString();
      return `cubic-bezier(${bh(hh[0])}, ${bh(hh[1])}, ${bh(hh[2])}, ${bh(hh[3])})`
    }

    function LX(hh, bh) {
      return {
        cx: 25 + hh * YX,
        cy: 25 + (1 - bh) * YX
      }
    }

    function pX(hh, bh, Bh) {
      const xh = hh - Bh.left,
        Vh = bh - Bh.top;
      return {
        x: eh.e.clamp((xh - 25) / YX, 0, 1),
        y: eh.e.clamp(1 - (Vh - 25) / YX, -1, 2)
      }
    }

    function dX(hh, bh, Bh, xh, Vh) {
      return {
        x: (0, lX.w)(hh, Bh, Vh),
        y: (0, lX.w)(bh, xh, Vh)
      }
    }
    const IX = (0, kh.memo)((function(hh) {
        let {
          value: bh,
          onChange: Bh
        } = hh;
        const xh = (0, kh.useRef)(null),
          Vh = (0, kh.useRef)(null),
          [Oh, vh] = (0, kh.useState)(null),
          Zh = (0, kh.useCallback)((() => {
            const hh = xh.current;
            if (!hh) return;
            const Bh = hh.getContext("2d");
            if (!Bh) return;
            const Vh = window.devicePixelRatio || 1;
            hh.width = iX * Vh, hh.height = iX * Vh, Bh.setTransform(Vh, 0, 0, Vh, 0, 0), Bh.clearRect(0, 0, iX, iX), Bh.fillStyle = "rgba(38, 52, 93, 0.85)", Bh.fillRect(0, 0, iX, iX), Bh.beginPath();
            const kh = LX(0, 0),
              vh = LX(1, 1);
            Bh.moveTo(kh.cx, kh.cy), Bh.lineTo(vh.cx, vh.cy), Bh.strokeStyle = "rgba(164, 164, 164, 0.35)", Bh.setLineDash([3, 3]), Bh.stroke(), Bh.setLineDash([]);
            const [Zh, Rh, nh, oh] = bh, Wh = LX(Zh, Rh), Th = LX(nh, oh);
            Bh.strokeStyle = "rgba(252, 211, 115, 0.55)", Bh.lineWidth = 1.5, Bh.beginPath(), Bh.moveTo(kh.cx, kh.cy), Bh.lineTo(Wh.cx, Wh.cy), Bh.moveTo(vh.cx, vh.cy), Bh.lineTo(Th.cx, Th.cy), Bh.stroke(), Bh.strokeStyle = "#fcd373", Bh.lineWidth = 2, Bh.beginPath();
            for (let bh = 0; bh <= 50; bh++) {
              const hh = dX(Zh, Rh, nh, oh, bh / 50),
                xh = LX(hh.x, hh.y);
              0 === bh ? Bh.moveTo(xh.cx, xh.cy) : Bh.lineTo(xh.cx, xh.cy)
            }
            Bh.stroke();
            const Hh = (hh, bh, xh) => {
              Bh.beginPath(), Bh.arc(hh, bh, xh ? 6 : 5, 0, 2 * Math.PI), Bh.fillStyle = xh ? "#ffb914" : "#fcd373", Bh.fill(), Bh.strokeStyle = "#1a1f2e", Bh.lineWidth = 1.5, Bh.stroke()
            };
            Hh(Wh.cx, Wh.cy, "p1" === Oh), Hh(Th.cx, Th.cy, "p2" === Oh)
          }), [Oh, bh]);
        (0, kh.useEffect)((() => {
          Zh()
        }), [Zh]);
        const Rh = (0, kh.useCallback)(((hh, kh) => {
            const Oh = xh.current,
              vh = Vh.current;
            if (!Oh || !vh) return;
            const Zh = Oh.getBoundingClientRect(),
              {
                x: Rh,
                y: nh
              } = pX(hh, kh, Zh);
            Bh("p1" === vh ? [Rh, nh, bh[2], bh[3]] : [bh[0], bh[1], Rh, nh])
          }), [Bh, bh]),
          nh = (0, kh.useCallback)((hh => {
            const Bh = xh.current;
            if (!Bh) return;
            const kh = Bh.getBoundingClientRect();
            let {
              x: Oh,
              y: Zh
            } = pX(hh.clientX, hh.clientY, kh);
            Oh = eh.e.clamp(Oh, 0, 1), Zh = eh.e.clamp(Zh, 0, 1);
            const [nh, oh, Wh, Th] = bh.map((hh => eh.e.clamp(hh, 0, 1))), Hh = Math.hypot(Oh - nh, Zh - oh), th = Math.hypot(Oh - Wh, Zh - Th), fh = Hh <= th ? "p1" : "p2";
            ("p1" === fh ? Hh : th) > .12 || (Vh.current = fh, vh(fh), Bh.setPointerCapture(hh.pointerId), Rh(hh.clientX, hh.clientY))
          }), [Rh, bh]),
          Wh = (0, kh.useCallback)((hh => {
            Vh.current && Rh(hh.clientX, hh.clientY)
          }), [Rh]),
          Th = (0, kh.useCallback)((hh => {
            Vh.current = null, vh(null), hh.currentTarget.hasPointerCapture(hh.pointerId) && hh.currentTarget.releasePointerCapture(hh.pointerId)
          }), []);
        return (0, oh.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, oh.jsx)("canvas", {
            ref: xh,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: iX,
              height: iX
            },
            onPointerDown: nh,
            onPointerMove: Wh,
            onPointerUp: Th,
            onPointerCancel: Th
          }), (0, oh.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: QX(bh)
          })]
        })
      })),
      JX = 12;

    function SX(hh) {
      return {
        left: hh.left + hh.width / 2,
        top: hh.top - 8
      }
    }

    function aX(hh, bh) {
      const [Bh, xh] = (0, kh.useState)(null);
      return (0, kh.useLayoutEffect)((() => {
        const Bh = hh.current;
        if (!Bh) return;
        const {
          width: Vh,
          height: kh
        } = Bh.getBoundingClientRect();
        xh(function(hh, bh, Bh) {
          const xh = window.innerWidth,
            Vh = window.innerHeight,
            kh = bh / 2;
          let Oh = hh.left + hh.width / 2;
          Oh = Math.max(JX + kh, Math.min(Oh, xh - JX - kh));
          const vh = hh.top - 8 - JX,
            Zh = Vh - hh.bottom - 8 - JX,
            Rh = vh < Bh && Zh >= vh;
          let nh;
          Rh ? (nh = hh.bottom + 8, nh + Bh > Vh - JX && (nh = Vh - JX - Bh), nh = Math.max(JX, nh)) : (nh = hh.top - 8, nh - Bh < JX && (nh = JX + Bh));
          return {
            left: Oh,
            top: nh,
            placeBelow: Rh
          }
        }(bh, Vh, kh))
      }), [bh, hh]), Bh
    }

    function NX(hh, bh, Bh) {
      (0, kh.useEffect)((() => (0, Sn.e)("pointerdown", (xh => {
        var Vh, kh;
        const Oh = xh.target;
        Oh instanceof Node && (null !== (Vh = hh.current) && void 0 !== Vh && Vh.contains(Oh) || null !== Bh && void 0 !== Bh && null !== (kh = Bh.current) && void 0 !== kh && kh.contains(Oh) || (0, ZB.k)(Oh) || bh())
      }))), [Bh, bh, hh])
    }

    function gX(hh) {
      let {
        label: bh,
        value: Bh,
        onChange: xh
      } = hh;
      return (0, oh.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, oh.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: bh
        }), (0, oh.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((hh, bh) => (0, oh.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, oh.jsx)("span", {
              children: hh
            }), (0, oh.jsx)("input", {
              type: "number",
              step: "any",
              value: Bh[bh],
              onChange: hh => {
                const Vh = Number.parseFloat(hh.target.value);
                if (Number.isNaN(Vh)) return;
                const kh = [Bh[0], Bh[1], Bh[2]];
                kh[bh] = Vh, xh(kh)
              }
            })]
          }, hh)))
        })]
      })
    }
    const FX = (0, kh.memo)((function(hh) {
        var bh, Bh, xh;
        let {
          keyframe: Vh,
          anchor: Oh,
          hasOutgoingSegment: Zh,
          onClose: Rh,
          onApply: nh,
          onDelete: Wh,
          onUseCurrentCamera: Th
        } = hh;
        const Hh = (0, kh.useRef)(null),
          th = aX(Hh, Oh.rect),
          [fh, Xh] = (0, kh.useState)((() => [Vh.position[0], Vh.position[1], Vh.position[2]])),
          [Kh, mh] = (0, kh.useState)((() => [Vh.direction[0], Vh.direction[1], Vh.direction[2]])),
          [wh, lh] = (0, kh.useState)((() => Vh.easing));
        (0, kh.useEffect)((() => {
          Xh([Vh.position[0], Vh.position[1], Vh.position[2]]), mh([Vh.direction[0], Vh.direction[1], Vh.direction[2]]), lh(Vh.easing)
        }), [Vh]), NX(Hh, Rh);
        const Ch = (0, kh.useCallback)((() => {
            nh({
              pW: Vh.pW,
              position: fh,
              direction: Kh,
              easing: wh
            }), Rh()
          }), [Kh, wh, Vh.pW, nh, Rh, fh]),
          ih = (0, kh.useCallback)((() => {
            Wh(Vh.pW), Rh()
          }), [Vh.pW, Wh, Rh]),
          Yh = (0, kh.useCallback)((() => {
            const hh = Th();
            hh && (Xh([hh.position[0], hh.position[1], hh.position[2]]), mh([hh.direction[0], hh.direction[1], hh.direction[2]]))
          }), [Th]),
          Qh = SX(Oh.rect);
        return (0, oh.jsxs)(QV.c, {
          level: 3,
          ref: Hh,
          className: vh()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (bh = null === th || void 0 === th ? void 0 : th.placeBelow) && void 0 !== bh && bh,
            Positioned: null !== th
          }),
          style: {
            left: `${null!==(Bh=null===th||void 0===th?void 0:th.left)&&void 0!==Bh?Bh:Qh.left}px`,
            top: `${null!==(xh=null===th||void 0===th?void 0:th.top)&&void 0!==xh?xh:Qh.top}px`
          },
          onPointerDown: hh => {
            hh.stopPropagation()
          },
          children: [(0, oh.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, oh.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, oh.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", Oh.pW]
            })]
          }), (0, oh.jsx)(gX, {
            label: "Position",
            value: fh,
            onChange: Xh
          }), (0, oh.jsx)(gX, {
            label: "Direction",
            value: Kh,
            onChange: mh
          }), Zh && (0, oh.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, oh.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, oh.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: CX.map((hh => {
                const bh = (Bh = wh, xh = hh.easing, Bh[0] === xh[0] && Bh[1] === xh[1] && Bh[2] === xh[2] && Bh[3] === xh[3]);
                var Bh, xh;
                return (0, oh.jsx)(pV._, {
                  className: vh()("ReplayKeyframePopoverPreset", {
                    Active: bh
                  }),
                  onClick: () => {
                    lh(hh.easing)
                  },
                  children: hh.label
                }, hh.label)
              }))
            }), (0, oh.jsx)(IX, {
              value: wh,
              onChange: lh
            })]
          }), (0, oh.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, oh.jsx)(pV.c, {
              className: "ReplayViewerCompactButton",
              onClick: Yh,
              children: "Use current view"
            }), (0, oh.jsx)(pV.l, {
              className: "ReplayViewerCompactButton",
              onClick: Ch,
              children: "Apply"
            }), (0, oh.jsx)(pV.R, {
              className: "ReplayViewerCompactButton",
              onClick: ih,
              children: "Delete"
            })]
          })]
        })
      })),
      sX = (0, kh.memo)((function(hh) {
        var bh, Bh, xh;
        let {
          anchor: Vh,
          hasPlaybackMark: Oh,
          onClose: Zh,
          onMark: Rh,
          onZoom: nh,
          onCrop: Wh,
          onDeleteKeyframes: Th,
          onClearMark: Hh
        } = hh;
        const th = (0, kh.useRef)(null),
          fh = aX(th, Vh.rect),
          Xh = SX(Vh.rect),
          Kh = {
            startTick: Vh.startTick,
            endTick: Vh.endTick
          },
          mh = Vh.endTick > Vh.startTick;
        return NX(th, Zh), (0, oh.jsx)(QV.c, {
          level: 3,
          ref: th,
          className: vh()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (bh = null === fh || void 0 === fh ? void 0 : fh.placeBelow) && void 0 !== bh && bh,
            Positioned: null !== fh
          }),
          style: {
            left: `${null!==(Bh=null===fh||void 0===fh?void 0:fh.left)&&void 0!==Bh?Bh:Xh.left}px`,
            top: `${null!==(xh=null===fh||void 0===fh?void 0:fh.top)&&void 0!==xh?xh:Xh.top}px`
          },
          onPointerDown: hh => {
            hh.stopPropagation()
          },
          children: (0, oh.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, oh.jsx)(pV.l, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Rh(Kh)
              },
              disabled: !mh,
              children: (0, oh.jsx)("span", {
                children: " Play range "
              })
            }), (0, oh.jsx)(pV.c, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                nh(Kh)
              },
              children: (0, oh.jsx)("span", {
                children: " Zoom "
              })
            }), (0, oh.jsx)(pV._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Wh(Kh)
              },
              disabled: !mh,
              children: (0, oh.jsx)("span", {
                children: " Crop "
              })
            }), (0, oh.jsx)(pV._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Th(Kh)
              },
              children: (0, oh.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), Oh && (0, oh.jsx)(pV._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Hh()
              },
              children: (0, oh.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var qX = Bh(5662);

    function zX(hh) {
      hh.stopPropagation()
    }

    function cX(hh) {
      let {
        cluster: bh,
        UW: Bh,
        onSeek: xh
      } = hh;
      const [Vh] = bh.markers, kh = bh.markers.length, Oh = bh.markers.every((hh => hh.tone === Vh.tone));
      return (0, oh.jsx)(GZ.f, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, oh.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: bh.markers.map(((hh, bh) => (0, oh.jsxs)("div", {
            children: [(0, oh.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, wX.i)(hh.pW, Bh)
            }), " ", hh.label]
          }, bh)))
        }),
        children: (0, oh.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": Oh ? Vh.tone : "neutral",
          style: {
            left: `${bh.left}%`
          },
          onPointerDown: zX,
          onClick: () => {
            xh(Vh.pW)
          },
          "aria-label": 1 === kh ? Vh.label : `${kh} moments, the first: ${Vh.label}`,
          children: 1 === kh ? (0, oh.jsx)(gh.b, {
            name: Vh.icon
          }) : kh
        })
      })
    }
    const DX = (0, kh.memo)((function(hh) {
        let {
          moments: bh,
          viewStart: Bh,
          viewEnd: xh,
          UW: Vh,
          onSeekMoment: Oh
        } = hh;
        const vh = (0, kh.useRef)(null),
          [Zh, Rh] = (0, kh.useState)({
            track: 0,
            marker: 0
          });
        (0, kh.useEffect)((() => {
          const hh = vh.current,
            bh = () => {
              Rh({
                track: hh.clientWidth,
                marker: parseFloat(getComputedStyle(hh).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Bh = new ResizeObserver(bh);
          Bh.observe(hh), window.addEventListener("resize", bh);
          const xh = window.matchMedia("(pointer: coarse)");
          return xh.addEventListener("change", bh), () => {
            Bh.disconnect(), window.removeEventListener("resize", bh), xh.removeEventListener("change", bh)
          }
        }), []);
        const nh = (0, kh.useMemo)((() => Zh.track > 0 ? function(hh, bh, Bh, xh, Vh) {
          const kh = [];
          for (const Oh of hh) {
            const hh = (0, wX.F)(Oh.pW, bh, Bh),
              vh = kh[kh.length - 1];
            void 0 !== vh && (hh - vh.left) / 100 * xh < Vh ? vh.markers.push(Oh) : kh.push({
              left: hh,
              markers: [Oh]
            })
          }
          return kh.flatMap((hh => {
            const xh = hh.markers.filter((hh => hh.pW >= bh)),
              Vh = 0 === xh.length ? -1 : (0, wX.F)(xh[0].pW, bh, Bh);
            return Vh >= 0 && Vh <= 100 ? [{
              left: Vh,
              markers: xh
            }] : []
          }))
        }(bh.markers, Bh, xh, Zh.track, Zh.marker) : []), [bh.markers, xh, Bh, Zh]);
        return (0, oh.jsx)("div", {
          ref: vh,
          className: "ReplayTimelineMoments",
          children: nh.map((hh => (0, oh.jsx)(cX, {
            cluster: hh,
            UW: Vh,
            onSeek: Oh
          }, hh.markers[0].pW)))
        })
      })),
      jX = (0, kh.memo)((function(hh) {
        let {
          moments: bh
        } = hh;
        return null === bh.followed ? null : (0, oh.jsx)(qX.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, oh.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: bh.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: bh.scope,
          onChange: bh.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      eX = (0, kh.memo)((function(hh) {
        var bh, Bh;
        let {
          maxTick: xh,
          displayTick: Vh,
          UW: Oh,
          cameraKeyframes: Zh,
          playbackMark: Rh,
          moments: nh,
          onSeek: Wh,
          onPause: Th,
          onScrubTickChange: Hh,
          onMoveCameraKeyframe: th,
          onUpdateCameraKeyframe: fh,
          onDeleteCameraKeyframe: Xh,
          onUseCurrentCamera: Kh,
          onMarkRange: mh,
          onCropRange: wh,
          onDeleteKeyframesInRange: lh,
          onClearMark: Ch,
          zoomLevel: ih,
          onZoomLevelChange: Yh
        } = hh;
        const Qh = (0, kh.useRef)(null),
          Lh = (0, kh.useRef)(null),
          ph = (0, kh.useRef)(!1),
          dh = (0, kh.useRef)(!1),
          Ih = (0, kh.useRef)(ih),
          Jh = (0, kh.useRef)(null),
          Sh = (0, kh.useRef)(null),
          ah = (0, kh.useRef)(null),
          Nh = (0, kh.useRef)(null),
          [gh, Fh] = (0, kh.useState)(null),
          [sh, qh] = (0, kh.useState)(Vh),
          [zh, ch] = (0, kh.useState)(null),
          [Dh, jh] = (0, kh.useState)(null),
          [eh, Gh] = (0, kh.useState)(null),
          [yh, Ph] = (0, kh.useState)(null),
          rh = (0, kh.useMemo)((() => Zh.map((hh => hh.pW))), [Zh]),
          Uh = null !== gh && void 0 !== gh ? gh : Vh,
          {
            viewStart: Ah,
            viewEnd: Mh
          } = (0, kh.useMemo)((() => (0, wX.g)({
            maxTick: xh,
            zoomLevel: ih,
            centerTick: sh
          })), [xh, ih, sh]);
        (0, kh.useEffect)((() => {
          if (null !== gh || null !== Sh.current || null !== ah.current || null !== Nh.current) return;
          if (ph.current) return void(ph.current = !1);
          if (dh.current) return void(dh.current = !1);
          const hh = Ih.current !== ih;
          Ih.current = ih, hh && qh(Vh)
        }), [ih, Vh, gh]);
        const Eh = (0, kh.useCallback)((hh => {
            let bh = (0, wX.f)(hh, xh);
            return Rh && (bh = Math.max(Rh.inTick, Math.min(bh, Rh.outTick))), bh
          }), [xh, Rh]),
          uh = (0, kh.useCallback)((hh => {
            var bh;
            const Bh = (0, wX.y)(hh, Oh, Rh, null !== (bh = null === nh || void 0 === nh ? void 0 : nh.gameMark) && void 0 !== bh ? bh : null);
            Bh.clearMark && Ch(), Bh.pastMark ? (Th(), Wh(Bh.pW, {
              ignorePlaybackMark: !0
            })) : Wh(Bh.pW)
          }), [null === nh || void 0 === nh ? void 0 : nh.gameMark, Ch, Th, Wh, Rh, Oh]),
          hb = (0, kh.useCallback)(((hh, bh) => {
            const Bh = Eh(hh);
            Wh(Bh), bh && qh(Bh)
          }), [Eh, Wh]),
          bb = (0, kh.useCallback)(((hh, bh) => {
            const Bh = Eh(hh);
            Fh(Bh), Hh(Bh), hb(Bh, bh)
          }), [Eh, hb, Hh]),
          Bb = (0, kh.useCallback)((() => {
            Fh((hh => (null !== hh && qh(hh), null))), Hh(null)
          }), [Hh]),
          xb = (0, kh.useCallback)((() => {
            Gh(null), Ph(null)
          }), []),
          Vb = (0, kh.useCallback)((hh => {
            const bh = Qh.current;
            if (!bh) return 0;
            const Bh = (0, wX.m)(hh, bh);
            return (0, wX.f)((0, wX.x)(Bh, Ah, Mh), xh)
          }), [xh, Mh, Ah]),
          kb = (0, kh.useCallback)((hh => {
            const bh = Lh.current;
            if (!bh) return 0;
            const Bh = (0, wX.m)(hh, bh);
            return (0, wX.f)((0, wX.x)(Bh, 0, xh), xh)
          }), [xh]),
          Ob = (0, kh.useMemo)((() => {
            if (!zh) return [...rh];
            const hh = rh.filter((hh => hh !== zh.fromTick));
            return hh.push(zh.previewTick), hh.sort(((hh, bh) => hh - bh)), hh
          }), [rh, zh]),
          vb = (0, kh.useMemo)((() => {
            var hh;
            return Dh && null !== (hh = Zh.find((hh => hh.pW === Dh.pW))) && void 0 !== hh ? hh : null
          }), [Zh, Dh]),
          Zb = (0, kh.useMemo)((() => !!vb && Zh.some((hh => hh.pW > vb.pW))), [Zh, vb]);
        (0, kh.useEffect)((() => {
          Dh && !vb && jh(null)
        }), [Dh, vb]), (0, kh.useEffect)((() => {
          if (!yh) return () => {};
          const hh = hh => {
            "Escape" === hh.key && xb()
          };
          return window.addEventListener("keydown", hh), () => {
            window.removeEventListener("keydown", hh)
          }
        }), [xb, yh]);
        const Rb = (0, kh.useCallback)(((hh, bh) => {
            xb(), Th(), Wh(hh, {
              ignorePlaybackMark: !0
            }), jh({
              pW: hh,
              rect: bh.getBoundingClientRect()
            })
          }), [xb, Th, Wh]),
          nb = (0, kh.useCallback)(((hh, bh) => Bh => {
            0 === Bh.button && (Bh.stopPropagation(), jh(null), xb(), Th(), Jh.current = {
              fromTick: hh,
              startX: Bh.clientX,
              startY: Bh.clientY,
              didDrag: !1,
              track: bh
            }, ch({
              fromTick: hh,
              previewTick: hh,
              track: bh
            }), Bh.currentTarget.setPointerCapture(Bh.pointerId))
          }), [xb, Th]),
          ob = (0, kh.useCallback)((hh => {
            if (!zh) return;
            hh.stopPropagation();
            const bh = Jh.current;
            if (bh && !bh.didDrag) {
              const Bh = hh.clientX - bh.startX,
                xh = hh.clientY - bh.startY;
              Math.hypot(Bh, xh) > wX.d && (bh.didDrag = !0, (0, Yb.m)())
            }
            const Bh = "detail" === zh.track ? Vb(hh.clientX) : kb(hh.clientX);
            Bh !== zh.previewTick && ch({
              ...zh,
              previewTick: Bh
            })
          }), [zh, Vb, kb]),
          Wb = (0, kh.useCallback)((hh => {
            if (!zh) return;
            hh.stopPropagation();
            const bh = Jh.current,
              Bh = "detail" === zh.track ? Vb(hh.clientX) : kb(hh.clientX);
            bh && !bh.didDrag ? Rb(bh.fromTick, hh.currentTarget) : Bh !== zh.fromTick && th(zh.fromTick, Bh), ch(null), Jh.current = null, hh.currentTarget.releasePointerCapture(hh.pointerId)
          }), [zh, th, Rb, Vb, kb]),
          Tb = (0, kh.useCallback)((hh => {
            if (0 !== hh.button) return;
            jh(null), Th();
            const bh = Vb(hh.clientX);
            Sh.current = {
              pointerId: hh.pointerId,
              startX: hh.clientX,
              startY: hh.clientY,
              startTick: bh,
              currentTick: bh,
              didSelect: !1
            }, Gh(null), Ph(null), hh.currentTarget.setPointerCapture(hh.pointerId)
          }), [Th, Vb]),
          Hb = (0, kh.useCallback)((hh => {
            const bh = Sh.current;
            if (!bh || bh.pointerId !== hh.pointerId) return;
            const Bh = Vb(hh.clientX);
            if (bh.currentTick = Bh, !bh.didSelect) {
              const Bh = hh.clientX - bh.startX,
                xh = hh.clientY - bh.startY;
              if (Math.hypot(Bh, xh) <= wX.d) return;
              bh.didSelect = !0
            }
            const xh = Math.min(bh.startTick, Bh),
              Vh = Math.max(bh.startTick, Bh);
            Gh({
              startTick: xh,
              endTick: Vh
            })
          }), [Vb]),
          tb = (0, kh.useCallback)((hh => {
            const bh = Sh.current;
            if (!bh || bh.pointerId !== hh.pointerId) return;
            if (Sh.current = null, hh.currentTarget.releasePointerCapture(hh.pointerId), !bh.didSelect) return xb(), void hb(bh.startTick, !0);
            const Bh = Vb(hh.clientX),
              xh = Math.min(bh.startTick, Bh),
              Vh = Math.max(bh.startTick, Bh),
              kh = {
                startTick: xh,
                endTick: Vh
              };
            Gh(kh);
            const Oh = Qh.current;
            if (!Oh) return;
            const vh = Oh.getBoundingClientRect(),
              Zh = (0, wX.F)(xh, Ah, Mh) / 100,
              Rh = (0, wX.F)(Vh, Ah, Mh) / 100,
              nh = vh.left + Zh * vh.width,
              oh = vh.left + Rh * vh.width;
            Ph({
              ...kh,
              rect: new DOMRect(nh, vh.top, Math.max(oh - nh, 1), vh.height)
            })
          }), [xb, hb, Vb, Mh, Ah]),
          fb = (0, kh.useCallback)((hh => bh => {
            if (0 !== bh.button) return;
            bh.stopPropagation(), jh(null), xb(), Th(), ah.current = {
              pointerId: bh.pointerId,
              track: hh
            }, bh.currentTarget.setPointerCapture(bh.pointerId);
            const Bh = "detail" === hh ? Vb(bh.clientX) : kb(bh.clientX);
            bb(Bh, !1)
          }), [xb, Th, bb, Vb, kb]),
          Xb = (0, kh.useCallback)((hh => {
            const bh = ah.current;
            if (!bh || bh.pointerId !== hh.pointerId) return;
            hh.stopPropagation();
            const Bh = "detail" === bh.track ? Vb(hh.clientX) : kb(hh.clientX);
            bb(Bh, !1)
          }), [bb, Vb, kb]),
          Kb = (0, kh.useCallback)((hh => {
            const bh = ah.current;
            bh && bh.pointerId === hh.pointerId && (hh.stopPropagation(), ah.current = null, hh.currentTarget.releasePointerCapture(hh.pointerId), Bb())
          }), [Bb]),
          mb = (0, kh.useCallback)((hh => {
            0 === hh.button && (xb(), Th(), Nh.current = {
              pointerId: hh.pointerId
            }, hh.currentTarget.setPointerCapture(hh.pointerId), bb(kb(hh.clientX), !0))
          }), [xb, Th, bb, kb]),
          wb = (0, kh.useCallback)((hh => {
            const bh = Nh.current;
            bh && bh.pointerId === hh.pointerId && bb(kb(hh.clientX), !0)
          }), [bb, kb]),
          lb = (0, kh.useCallback)((hh => {
            const bh = Nh.current;
            bh && bh.pointerId === hh.pointerId && (Nh.current = null, hh.currentTarget.releasePointerCapture(hh.pointerId), Bb())
          }), [Bb]),
          Cb = (0, kh.useCallback)((hh => {
            const bh = Math.max(1, hh.endTick - hh.startTick + 1),
              Bh = xh + 1,
              Vh = Bh / bh,
              kh = Math.max(1, Math.ceil(Bh / Vh)),
              Oh = hh.startTick + Math.floor((kh - 1) / 2);
            dh.current = !0, Ih.current = Vh, qh((0, wX.f)(Oh, xh)), Yh(Vh), xb()
          }), [xb, xh, Yh]),
          ib = (0, kh.useCallback)((hh => {
            mh(hh), xb()
          }), [xb, mh]),
          Qb = (0, kh.useCallback)((hh => {
            wh(hh), xb()
          }), [xb, wh]),
          Lb = (0, kh.useCallback)((hh => {
            lh(hh), xb()
          }), [xb, lh]),
          pb = (0, kh.useCallback)((() => {
            Ch(), xb()
          }), [xb, Ch]);
        (0, kh.useEffect)((() => {
          const hh = Qh.current;
          if (!hh) return () => {};
          const bh = bh => {
            bh.preventDefault();
            const Bh = (0, wX.m)(bh.clientX, hh),
              Vh = (0, wX.f)((0, wX.x)(Bh, Ah, Mh), xh),
              kh = bh.deltaY < 0 ? "in" : "out",
              Oh = (0, wX.C)(ih, kh);
            Oh !== ih && (ph.current = !0, qh(Vh), Yh(Oh))
          };
          return hh.addEventListener("wheel", bh, {
            passive: !1
          }), () => {
            hh.removeEventListener("wheel", bh)
          }
        }), [xh, Yh, Mh, Ah, ih]);
        const db = (0, wX.F)(Uh, Ah, Mh),
          Ib = (0, wX.w)(Uh, xh),
          Jb = (0, wX.w)(Ah, xh),
          Sb = xh > 0 ? (0, wX.w)(Mh, xh) : 100,
          ab = null !== Rh,
          Nb = null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.inTick) && void 0 !== bh ? bh : 0,
          gb = null !== (Bh = null === Rh || void 0 === Rh ? void 0 : Rh.outTick) && void 0 !== Bh ? Bh : xh,
          Fb = (0, wX.w)(Nb, xh),
          sb = Math.max((0, wX.w)(gb, xh) - Fb, 0),
          qb = (0, wX.F)(Math.max(Nb, Ah), Ah, Mh),
          zb = (0, wX.F)(Math.min(gb, Mh), Ah, Mh),
          cb = Math.max(zb - qb, 0),
          Db = ab && gb >= Ah && Nb <= Mh,
          jb = (0, wX.F)(Nb, Ah, Mh),
          eb = (0, wX.F)(gb, Ah, Mh),
          Gb = ab && Nb >= Ah && Nb <= Mh,
          yb = ab && gb >= Ah && gb <= Mh,
          Pb = (0, wX.w)(Nb, xh),
          rb = (0, wX.w)(gb, xh),
          Ub = null !== eh && void 0 !== eh ? eh : yh ? {
            startTick: yh.startTick,
            endTick: yh.endTick
          } : null,
          Ab = Ub ? (0, wX.F)(Math.max(Ub.startTick, Ah), Ah, Mh) : 0,
          Mb = Ub ? (0, wX.F)(Math.min(Ub.endTick, Mh), Ah, Mh) : 0,
          Eb = Math.max(Mb - Ab, 0),
          ub = null !== Ub && Ub.endTick >= Ah && Ub.startTick <= Mh,
          hB = (0, kh.useMemo)((() => (0, wX.q)(0, xh, Oh)), [xh, Oh]),
          bB = (0, kh.useMemo)((() => (0, wX.q)(Ah, Mh, Oh)), [Ah, Mh, Oh]),
          BB = (0, kh.useMemo)((() => Ob.filter((hh => hh >= Ah && hh <= Mh))), [Ob, Mh, Ah]),
          xB = (0, kh.useCallback)(((hh, bh, Bh) => {
            const Vh = "detail" === bh ? (0, wX.F)(hh, Ah, Mh) : (0, wX.w)(hh, xh),
              kh = null !== zh && Bh === zh.fromTick,
              Oh = null !== Dh && Dh.pW === Bh;
            return (0, oh.jsx)("button", {
              type: "button",
              className: vh()("ReplayTimelineCameraKeyframeMarker", "detail" === bh ? "Detail" : "Overview", {
                Dragging: kh,
                Selected: Oh
              }),
              style: {
                left: `${Vh}%`
              },
              onPointerDown: nb(Bh, bh),
              onPointerMove: ob,
              onPointerUp: Wb,
              onPointerCancel: Wb,
              "aria-label": `Camera keyframe at tick ${Bh}`
            }, `cam-${bh}-${Bh}`)
          }), [nb, Dh, Wb, zh, xh, ob, Mh, Ah]),
          VB = (0, kh.useCallback)((hh => zh && hh === zh.previewTick ? zh.fromTick : hh), [zh]);
        return xh <= 0 ? null : (0, oh.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Dh && vb && (0, VZ.createPortal)((0, oh.jsx)(FX, {
            keyframe: vb,
            anchor: Dh,
            hasOutgoingSegment: Zb,
            onClose: () => {
              jh(null)
            },
            onApply: fh,
            onDelete: Xh,
            onUseCurrentCamera: Kh
          }), (0, WZ.e)()), yh && (0, VZ.createPortal)((0, oh.jsx)(sX, {
            anchor: yh,
            hasPlaybackMark: ab,
            onClose: xb,
            onMark: ib,
            onZoom: Cb,
            onCrop: Qb,
            onDeleteKeyframes: Lb,
            onClearMark: pb
          }), (0, WZ.e)()), (0, oh.jsxs)("div", {
            className: vh()("ReplayTimelineOverviewSection", {
              Hidden: ih <= 1
            }),
            children: [(0, oh.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, oh.jsxs)("div", {
              ref: Lh,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: mb,
              onPointerMove: wb,
              onPointerUp: lb,
              onPointerCancel: lb,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": xh,
              "aria-valuenow": Uh,
              tabIndex: 0,
              children: [hB.map((hh => {
                const bh = (0, wX.w)(hh, xh);
                return (0, oh.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${bh}%`
                  }
                }, hh)
              })), ab && (0, oh.jsxs)(oh.Fragment, {
                children: [(0, oh.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Fb}%`,
                    width: `${sb}%`
                  }
                }), (0, oh.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Pb}%`
                  },
                  "aria-hidden": !0
                }), (0, oh.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${rb}%`
                  },
                  "aria-hidden": !0
                })]
              }), Ob.map((hh => xB(hh, "overview", VB(hh)))), (0, oh.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Jb}%`,
                  width: `${Math.max(Sb-Jb,.5)}%`
                }
              }), (0, oh.jsx)("button", {
                type: "button",
                className: vh()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== gh
                }),
                "data-click-sound": "off",
                style: {
                  left: `${Ib}%`
                },
                onPointerDown: fb("overview"),
                onPointerMove: Xb,
                onPointerUp: Kb,
                onPointerCancel: Kb,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, oh.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, oh.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, oh.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), nh && (0, oh.jsx)(jX, {
                moments: nh
              }), (0, oh.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, wX.i)(Ah, Oh), " \u2013 ", (0, wX.i)(Mh, Oh), ih > 1 && (0, oh.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, wX.l)(ih)
                })]
              })]
            }), (0, oh.jsxs)("div", {
              ref: Qh,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Tb,
              onPointerMove: Hb,
              onPointerUp: tb,
              onPointerCancel: tb,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Ah,
              "aria-valuemax": Mh,
              "aria-valuenow": Uh,
              tabIndex: 0,
              children: [bB.map((hh => {
                const bh = (0, wX.F)(hh, Ah, Mh);
                return (0, oh.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${bh}%`
                  }
                }, hh)
              })), Db && (0, oh.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${qb}%`,
                  width: `${cb}%`
                }
              }), Gb && (0, oh.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${jb}%`
                },
                "aria-label": `Play range start at tick ${Nb}`
              }), yb && (0, oh.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${eb}%`
                },
                "aria-label": `Play range end at tick ${gb}`
              }), ub && Ub && (0, oh.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Ab}%`,
                  width: `${Eb}%`
                }
              }), nh && (0, oh.jsx)(DX, {
                moments: nh,
                viewStart: Ah,
                viewEnd: Mh,
                UW: Oh,
                onSeekMoment: uh
              }), BB.map((hh => xB(hh, "detail", VB(hh)))), (0, oh.jsx)("button", {
                type: "button",
                className: vh()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== gh
                }),
                "data-click-sound": "off",
                style: {
                  left: `${db}%`
                },
                onPointerDown: fb("detail"),
                onPointerMove: Xb,
                onPointerUp: Kb,
                onPointerCancel: Kb,
                "aria-label": "Scrub playhead"
              })]
            }), (0, oh.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, oh.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var GX = Bh(10698);
    const yX = (0, kh.memo)((function(hh) {
      let {
        enabled: bh
      } = hh;
      const Bh = (0, kh.useRef)(!1),
        xh = (0, kh.useRef)(null),
        [Vh, Oh] = (0, kh.useState)(!1),
        Zh = (0, kh.useCallback)((hh => {
          bh && 0 === hh.button && (Bh.current = !0, Oh(!0), xh.current = {
            x: hh.clientX,
            y: hh.clientY
          }, hh.currentTarget.setPointerCapture(hh.pointerId))
        }), [bh]),
        Rh = (0, kh.useCallback)((hh => {
          if (!bh || !Bh.current || !xh.current) return;
          const Vh = hh.clientX - xh.current.x,
            kh = hh.clientY - xh.current.y;
          xh.current = {
            x: hh.clientX,
            y: hh.clientY
          }, Hh.gameBridge.send("dragReplayCamera", {
            dx: Vh,
            dy: kh
          })
        }), [bh]),
        nh = (0, kh.useCallback)((hh => {
          Bh.current && (Bh.current = !1, Oh(!1), xh.current = null, hh.currentTarget.releasePointerCapture(hh.pointerId))
        }), []);
      return bh ? (0, oh.jsx)("div", {
        className: vh()("ReplayViewerCameraDragSurface", {
          Dragging: Vh
        }),
        onPointerDown: Zh,
        onPointerMove: Rh,
        onPointerUp: nh,
        onPointerCancel: nh,
        "aria-hidden": !0
      }) : null
    }));
    var PX = Bh(7098),
      rX = Bh(7094),
      UX = Bh(7290);
    const AX = (0, kh.memo)((function(hh) {
        var bh, Bh, xh;
        let {
          anchorRect: Vh,
          anchorRef: Oh,
          onClose: Zh
        } = hh;
        const nh = (0, kh.useRef)(null),
          Wh = aX(nh, Vh),
          [Th, Hh] = (0, kh.useState)(rX.e),
          th = (0, kh.useMemo)((() => Object.values(Th).every((hh => hh))), [Th]);
        (0, Rh.h)("replayViewer|uiVisibilityChanged", (() => {
          Hh((0, rX.e)())
        })), NX(nh, Zh, Oh);
        const fh = (0, kh.useCallback)(((hh, bh) => {
            (0, rX.l)(hh, bh), Hh((0, rX.e)())
          }), []),
          Xh = (0, kh.useCallback)((hh => {
            for (const {
                group: bh
              }
              of PX.g)(0, rX.l)(bh, hh);
            Hh((0, rX.e)())
          }), []),
          Kh = SX(Vh);
        return (0, VZ.createPortal)((0, oh.jsxs)(QV.c, {
          level: 3,
          ref: nh,
          className: vh()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (bh = null === Wh || void 0 === Wh ? void 0 : Wh.placeBelow) && void 0 !== bh && bh,
            Positioned: null !== Wh
          }),
          style: {
            left: `${null!==(Bh=null===Wh||void 0===Wh?void 0:Wh.left)&&void 0!==Bh?Bh:Kh.left}px`,
            top: `${null!==(xh=null===Wh||void 0===Wh?void 0:Wh.top)&&void 0!==xh?xh:Kh.top}px`
          },
          onPointerDown: hh => {
            hh.stopPropagation()
          },
          children: [(0, oh.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, oh.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, oh.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, oh.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, oh.jsx)(UX.c, {
                checked: th,
                onChange: hh => {
                  Xh(hh.target.checked)
                }
              }), (0, oh.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), PX.g.map((hh => {
              let {
                group: bh,
                label: Bh
              } = hh;
              return (0, oh.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, oh.jsx)(UX.c, {
                  checked: Th[bh],
                  onChange: hh => {
                    fh(bh, hh.target.checked)
                  }
                }), (0, oh.jsx)("span", {
                  children: Bh
                })]
              }, bh)
            }))]
          })]
        }), (0, WZ.e)())
      })),
      MX = (0, kh.memo)((function(hh) {
        let {
          disabled: bh
        } = hh;
        const Bh = (0, kh.useRef)(null),
          [xh, Vh] = (0, kh.useState)(!1),
          [Oh, vh] = (0, kh.useState)(null),
          Zh = (0, kh.useCallback)((() => {
            Bh.current && (vh(Bh.current.getBoundingClientRect()), Vh((hh => !hh)))
          }), []),
          Rh = (0, kh.useCallback)((() => {
            Vh(!1)
          }), []);
        return (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)("div", {
            ref: Bh,
            children: (0, oh.jsx)(pV.c, {
              className: "ReplayViewerActionButton",
              onClick: Zh,
              disabled: bh,
              children: (0, oh.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), xh && Oh && (0, oh.jsx)(AX, {
            anchorRect: Oh,
            anchorRef: Bh,
            onClose: Rh
          })]
        })
      })),
      EX = ["freeCamUp", "freeCamDown"];

    function uX(hh, bh) {
      Hh.gameBridge.send("holdReplayFreecamVertical", {
        action: hh,
        held: bh
      })
    }
    const hK = (0, kh.memo)((function() {
      (0, kh.useEffect)((() => () => {
        ! function() {
          Hh.gameBridge.send("moveReplayFreecam", null);
          for (const hh of EX) uX(hh, !1)
        }()
      }), []);
      const hh = (0, kh.useCallback)((hh => {
          Hh.gameBridge.send("moveReplayFreecam", hh)
        }), []),
        bh = (0, kh.useCallback)((hh => ({
          onTouchStart: bh => {
            bh.preventDefault(), bh.stopPropagation(), uX(hh, !0)
          },
          onTouchEnd: bh => {
            bh.preventDefault(), bh.stopPropagation(), uX(hh, !1)
          },
          onTouchCancel: bh => {
            bh.preventDefault(), bh.stopPropagation(), uX(hh, !1)
          }
        })), []);
      return (0, oh.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, oh.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, oh.jsx)(Kx, {
            onMove: hh,
            mode: "pinned"
          })
        }), (0, oh.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, oh.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...bh("freeCamUp"),
            children: (0, oh.jsx)(gh.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, oh.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...bh("freeCamDown"),
            children: (0, oh.jsx)(gh.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var bK = Bh(6586),
      BK = Bh(39993),
      xK = Bh(10680),
      VK = Bh(10719),
      kK = Bh(10731);
    const OK = [],
      vK = (0, kh.memo)((function() {
        const hh = (0, Ib.i)(),
          {
            gameState: bh
          } = (0, mh.m)(["gameState"]),
          Bh = "inGame" === bh;
        return (0, Ph.e)("replayViewerRequested", (hh => {
          (0, Ib.g)("toggle" === hh ? !(0, Ib.d)() : "open" === hh)
        })), (0, kh.useEffect)((() => {
          if (!Bh) return;
          const hh = (0, mX.o)();
          (0, KX.c)().then((bh => null !== bh ? (0, xK.b)(bh) : null === hh ? void 0 : (0, xK.h)(hh.key, hh.start))).catch((hh => {
            (0, Ib.g)(!0), (0, BK.e)(hh)
          }))
        }), [Bh]), hh ? (0, oh.jsx)(ZK, {}) : null
      })),
      ZK = (0, kh.memo)((function() {
        var hh, bh, Bh, xh, Vh, Oh, Zh, Rh, nh, Wh, Th, th, fh, Xh;
        const Kh = kh.useRef(null),
          [wh, lh] = (0, kh.useState)(1),
          [ih, Yh] = (0, kh.useState)(null),
          [Qh, Lh] = (0, kh.useState)(!1),
          {
            isTouchScreen: ph
          } = (0, mh.m)(["isTouchScreen"]),
          dh = (0, Ph.m)("replay"),
          Ih = (0, Ph.m)("replayEdits"),
          Jh = null !== dh,
          Sh = null !== (hh = null === dh || void 0 === dh ? void 0 : dh.pW) && void 0 !== hh ? hh : 0,
          ah = null !== (bh = null === dh || void 0 === dh ? void 0 : dh.totalTicks) && void 0 !== bh ? bh : 0,
          Nh = Math.max(0, ah - 1),
          Fh = null !== (Bh = null === dh || void 0 === dh ? void 0 : dh.playing) && void 0 !== Bh && Bh,
          sh = null !== (xh = null === dh || void 0 === dh ? void 0 : dh.speed) && void 0 !== xh ? xh : 1,
          qh = null !== (Vh = null === dh || void 0 === dh ? void 0 : dh.UW) && void 0 !== Vh ? Vh : 20,
          zh = null !== ih && void 0 !== ih ? ih : Sh,
          ch = null !== (Oh = null === dh || void 0 === dh ? void 0 : dh.freecam) && void 0 !== Oh && Oh,
          Dh = null !== (Zh = null === dh || void 0 === dh ? void 0 : dh.cameraMode) && void 0 !== Zh ? Zh : "recording",
          jh = null !== (Rh = null === Ih || void 0 === Ih ? void 0 : Ih.cameraKeyframes) && void 0 !== Rh ? Rh : OK,
          eh = null !== (nh = null === Ih || void 0 === Ih ? void 0 : Ih.playbackMark) && void 0 !== nh ? nh : null,
          Gh = (0, GX.l)(null !== (Wh = null === dh || void 0 === dh ? void 0 : dh.id) && void 0 !== Wh ? Wh : null, eh),
          yh = Jh && (0, GX.d)() && (0, wX.u)(eh, null !== (Th = null === Gh || void 0 === Gh ? void 0 : Gh.gameMark) && void 0 !== Th ? Th : null),
          {
            t: rh
          } = (0, Ch.D)(),
          Uh = null !== (th = null === Ih || void 0 === Ih ? void 0 : Ih.fileName) && void 0 !== th ? th : null,
          Ah = null !== (fh = null === Ih || void 0 === Ih ? void 0 : Ih.unsavedChanges) && void 0 !== fh && fh,
          Mh = null !== (Xh = null === Ih || void 0 === Ih ? void 0 : Ih.suggestSaveAs) && void 0 !== Xh && Xh,
          Eh = (0, Ph.m)("replayVideoExporting"),
          uh = !Eh && Jh && ("freecam" === Dh || ("recording" === Dh || "keyframe" === Dh) && !Fh),
          hb = ph && Jh && "freecam" === Dh && !Eh && !Qh;
        (0, VB.b)(!0, !0, "ReplayViewerOverlay"), (0, kh.useEffect)((() => {
          Hh.gameBridge.send("syncReplayCameraMode", null)
        }), [ch]);
        const bb = (0, kh.useCallback)(((hh, bh) => {
            Hh.gameBridge.send("seekReplay", {
              pW: hh,
              ignorePlaybackMark: null === bh || void 0 === bh ? void 0 : bh.ignorePlaybackMark
            })
          }), []),
          Bb = (0, kh.useCallback)((() => {
            Hh.gameBridge.send("setReplayPlaying", !1)
          }), []),
          xb = (0, kh.useCallback)(((hh, bh) => {
            Hh.gameBridge.send("moveReplayCameraKeyframe", {
              from: hh,
              to: bh
            })
          }), []),
          Vb = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("setReplayCameraKeyframe", hh)
          }), []),
          kb = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("deleteReplayCameraKeyframes", {
              start: hh,
              end: hh
            })
          }), []),
          Ob = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("deleteReplayCameraKeyframes", {
              start: hh.startTick,
              end: hh.endTick
            })
          }), []),
          vb = (0, kh.useCallback)((() => Hh.gameBridge.lookup("replayCamera", null)), []),
          Zb = (0, kh.useCallback)((hh => {
            Yh(hh)
          }), []),
          Rb = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("setReplayPlaybackMark", {
              inTick: hh.startTick,
              outTick: hh.endTick
            })
          }), []),
          nb = (0, kh.useCallback)((() => {
            Hh.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          ob = (0, kh.useCallback)((hh => {
            const bh = Hh.gameBridge.latest("replay");
            if (null === bh || hh.endTick <= hh.startTick) return;
            const Bh = hh.startTick,
              xh = hh.endTick;
            gx.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((hh => {
              var Vh;
              if (!0 !== hh) return;
              if ((null === (Vh = Hh.gameBridge.latest("replay")) || void 0 === Vh ? void 0 : Vh.id) !== bh.id) return;
              Hh.gameBridge.send("cropReplay", {
                start: Bh,
                end: xh
              }) && ((0, GX.g)(bh.id, Bh, xh), Yh(null), lh(1))
            }))
          }), []),
          Wb = (0, kh.useCallback)(((hh, bh) => {
            lh(1), Yh(null), (0, GX.h)(hh, bh).catch(BK.e)
          }), []),
          Tb = (0, kh.useCallback)(((hh, bh) => {
            (0, VK.c)().then((Bh => {
              Bh && Wb(hh, bh)
            }))
          }), [Wb]),
          Hb = (0, kh.useCallback)((hh => {
            var bh;
            const Bh = null === (bh = hh.target.files) || void 0 === bh ? void 0 : bh[0];
            if (hh.target.value = "", !Bh) return;
            const xh = new FileReader;
            xh.onload = () => {
              Tb(new Uint8Array(xh.result), {
                fileName: Bh.name
              })
            }, xh.onerror = () => {
              (0, BK.e)(xh.error)
            }, xh.readAsArrayBuffer(Bh)
          }), [Tb]),
          tb = (0, kh.useCallback)((() => {
            const hh = () => {
              null !== Kh.current && (0, bK.g)(Kh.current)
            };
            oX() ? async function() {
              try {
                const [hh] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [nX]
                }), bh = await hh.getFile();
                return {
                  handle: hh,
                  bytes: new Uint8Array(await bh.arrayBuffer())
                }
              } catch (hh) {
                if (WX(hh)) return null;
                throw hh
              }
            }().then((hh => {
              hh && Tb(hh.bytes, {
                fileHandle: hh.handle
              })
            })).catch((bh => {
              console.error(bh), gx.NotificationProvider.showPromptPopup({
                title: BK.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((bh => {
                !0 === bh && hh()
              }))
            })): hh()
          }), [Tb]),
          fb = (0, kh.useCallback)((async function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let bh;
            try {
              bh = await XX(hh, {
                files: (0, pH.d)(),
                pickerSupported: oX,
                chooseFile: TX,
                write: HX,
                downloadSupported: IH.f,
                download: IH.g,
                onFallback: console.error
              })
            } catch (Bh) {
              return void(0, BK.f)("Failed to save recording", Bh)
            }
            "written" !== bh && "downloaded" !== bh || (() => {
              const hh = gx.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                hh.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Xb = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("replayAction", hh)
          }), []),
          Kb = (0, kh.useCallback)((hh => {
            lh((bh => (0, wX.C)(bh, hh)))
          }), []),
          mb = (0, kh.useCallback)((hh => {
            if (!Hh.gameBridge.latest("replayVideoExporting")) switch (hh) {
              case "replayLoad":
                tb();
                break;
              case "replaySave":
                fb(!1);
                break;
              case "replaySaveAs":
                fb(!0);
                break;
              case "replayTimelineZoomIn":
                Kb("in");
                break;
              case "replayTimelineZoomOut":
                Kb("out")
            }
          }), [tb, fb, Kb]);
        (0, Ph.e)("replayUiActionRequested", mb);
        const wb = (0, kh.useCallback)((hh => {
            Hh.gameBridge.send("setReplayCameraMode", hh)
          }), []),
          lb = Jh ? pV.c : pV.l,
          Cb = Ah && !Mh ? pV.l : pV.c,
          ib = Ah && Mh ? pV.l : pV.c;
        return (0, oh.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, oh.jsx)(yX, {
            enabled: uh
          }), hb && (0, oh.jsx)(hK, {}), (0, oh.jsx)("input", {
            ref: Kh,
            type: "file",
            accept: IH.d,
            className: "ReplayViewerFileInput",
            onChange: Hb
          }), (0, oh.jsxs)("div", {
            className: vh()("ReplayViewerBar", {
              Collapsed: Qh
            }),
            children: [yh && (0, oh.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, oh.jsx)(gh.b, {
                name: "trophy"
              }), " ", rh("matchHistory:potgWatching")]
            }), (0, oh.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                Qh ? Lh(!1) : Jh ? Lh(!0) : (0, Ib.b)()
              },
              "aria-expanded": !Qh,
              "aria-label": Qh ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, oh.jsx)(gh.b, {
                name: Qh ? "angle-up" : "angle-down"
              })
            }), !Qh && (0, oh.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [Jh && ah > 0 && (0, oh.jsx)(eX, {
                maxTick: Nh,
                displayTick: zh,
                UW: qh,
                cameraKeyframes: jh,
                playbackMark: eh,
                moments: Gh,
                onSeek: bb,
                onPause: Bb,
                onScrubTickChange: Zb,
                onMoveCameraKeyframe: xb,
                onUpdateCameraKeyframe: Vb,
                onDeleteCameraKeyframe: kb,
                onUseCurrentCamera: vb,
                onMarkRange: Rb,
                onCropRange: ob,
                onDeleteKeyframesInRange: Ob,
                onClearMark: nb,
                zoomLevel: wh,
                onZoomLevelChange: lh
              }, Nh), (0, oh.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, oh.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, oh.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [Jh && (0, oh.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Uh && void 0 !== Uh ? Uh : "Unsaved recording", Ah ? " *" : ""]
                    }), (0, oh.jsxs)(lb, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        mb("replayLoad")
                      },
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, oh.jsxs)(pV.c, {
                      className: "ReplayViewerActionButton",
                      onClick: Ib.b,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, oh.jsxs)(Cb, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        mb("replaySave")
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, oh.jsxs)(pV.c, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Hh.gameBridge.send("leaveGame", {
                          reloadPath: (0, kK.h)()
                        })
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, oh.jsxs)(ib, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        mb("replaySaveAs")
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, oh.jsxs)(pV.c, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Hh.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !Jh || 0 === ah || Eh,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, oh.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, oh.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, oh.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, oh.jsx)(yT.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, oh.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, oh.jsx)(GZ.f, {
                        tooltipInner: (0, oh.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, oh.jsxs)(pV._, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Dh,
                          onClick: () => {
                            wb("recording")
                          },
                          disabled: !Jh,
                          children: ["Recorded ", (0, oh.jsx)(gh.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, oh.jsx)(GZ.f, {
                        tooltipInner: (0, oh.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, oh.jsxs)(pV._, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Dh,
                          onClick: () => {
                            wb("freecam")
                          },
                          disabled: !Jh,
                          children: ["Free ", (0, oh.jsx)(gh.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, oh.jsx)(GZ.f, {
                        tooltipInner: (0, oh.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, oh.jsxs)(pV._, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Dh,
                          onClick: () => {
                            wb("keyframe")
                          },
                          disabled: !Jh,
                          children: ["Preview ", (0, oh.jsx)(gh.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, oh.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, oh.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, oh.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, oh.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, wX.i)(zh, qh)
                      }), (0, oh.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, oh.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, wX.i)(Nh, qh)
                      })]
                    }), (0, oh.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", zh, " / ", Nh]
                    })]
                  }), (0, oh.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, oh.jsxs)(pV.c, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Xb("replaySkipBack")
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsxs)("span", {
                        children: [" ", (0, oh.jsx)(gh.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, oh.jsx)(yT.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, oh.jsxs)(pV.l, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Hh.gameBridge.send("setReplayPlaying", !Fh)
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsxs)("span", {
                        children: [" ", Fh ? (0, oh.jsx)(gh.b, {
                          name: "pause"
                        }) : (0, oh.jsx)(gh.b, {
                          name: "play"
                        }), " "]
                      }), (0, oh.jsx)(yT.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, oh.jsxs)(pV.c, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Xb("replaySkipForward")
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsxs)("span", {
                        children: [" ", (0, oh.jsx)(gh.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, oh.jsx)(yT.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, oh.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, oh.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, oh.jsxs)(pV.l, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Xb("replayRecordKeyframe")
                      },
                      disabled: !Jh,
                      children: [(0, oh.jsx)(yT.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, oh.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, oh.jsx)(MX, {
                      disabled: !Jh
                    }), eh && (0, oh.jsx)(pV._, {
                      className: "ReplayViewerActionButton",
                      onClick: nb,
                      disabled: !Jh,
                      children: (0, oh.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, oh.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, oh.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, oh.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, oh.jsx)(pV.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Xb("replaySpeedDown")
                        },
                        disabled: !Jh || (0, dH.h)(sh),
                        children: (0, oh.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, oh.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [sh, "\xd7"]
                      }), (0, oh.jsx)(pV.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Xb("replaySpeedUp")
                        },
                        disabled: !Jh || (0, dH.d)(sh),
                        children: (0, oh.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, oh.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, oh.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, oh.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, oh.jsxs)(pV.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          mb("replayTimelineZoomOut")
                        },
                        disabled: !Jh || wh <= wX.e[0],
                        children: [(0, oh.jsx)("span", {
                          children: " \u2212 "
                        }), (0, oh.jsx)(yT.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, oh.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, wX.l)(wh)
                      }), (0, oh.jsxs)(pV.c, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          mb("replayTimelineZoomIn")
                        },
                        disabled: !Jh || wh >= wX.e[wX.e.length - 1],
                        children: [(0, oh.jsx)("span", {
                          children: " + "
                        }), (0, oh.jsx)(yT.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, oh.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !Jh && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var RK = Bh(7092),
      nK = Bh(39723),
      oK = Bh(13484);
    const WK = new Set(Object.values(Gh.q));

    function TK(hh) {
      Hh.gameBridge.send("pressCustomButton", {
        id: hh,
        down: !0
      }), Hh.gameBridge.send("pressCustomButton", {
        id: hh,
        down: !1
      })
    }
    var HK = Bh(13476);
    const tK = (0, kh.memo)((function() {
      var hh, bh, Bh;
      const xh = (0, wh.h)("customButtons");
      (0, kh.useEffect)((() => xh ? (Hh.gameBridge.send("bindCustomButtonKeys", xh.filter(oK.c).map((hh => {
        let {
          id: bh,
          keycode: Bh
        } = hh;
        return {
          id: bh,
          keycode: Bh
        }
      }))), () => {
        Hh.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [xh]);
      const Vh = (0, jh.d)(),
        Oh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.filter((hh => {
          return (0, oK.c)(hh) && !(Vh && (bh = hh.id, WK.has(bh)));
          var bh
        }))) && void 0 !== hh ? hh : [],
        vh = (0, HK.k)(),
        Zh = null !== (bh = null === (Bh = (0, nB.e)()) || void 0 === Bh ? void 0 : Bh.hideButtonHints) && void 0 !== bh && bh,
        Rh = "customButton" !== (null === vh || void 0 === vh ? void 0 : vh.kind) || Zh ? null : vh.id,
        nh = Oh.length > 0,
        Wh = (0, kh.useRef)(null);
      return (0, kh.useLayoutEffect)((() => {
        if (!nh) return () => {};
        const hh = Wh.current,
          bh = hh.closest(".InGameUi"),
          Bh = () => {
            bh.style.setProperty("--custom-buttons-top", `${hh.offsetTop}px`)
          };
        Bh();
        const xh = new ResizeObserver(Bh);
        return xh.observe(hh), xh.observe(hh.parentElement), () => {
          xh.disconnect(), bh.style.removeProperty("--custom-buttons-top")
        }
      }), [nh]), (0, oh.jsx)("div", {
        ref: Wh,
        className: "" + ((0, kB.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: Oh.map((hh => {
          var bh, Bh;
          return (0, oh.jsx)(fK, {
            button: hh,
            padGlyph: hh.id === Rh && null !== (bh = null === (Bh = (0, Pb.g)()) || void 0 === Bh ? void 0 : Bh.getBoundButton("actionButton")) && void 0 !== bh ? bh : null
          }, hh.id)
        }))
      })
    }));

    function fK(hh) {
      let {
        button: bh,
        padGlyph: Bh
      } = hh;
      const xh = (0, kh.useRef)(null),
        Vh = () => {
          null !== xh.current && (xh.current = null, Hh.gameBridge.send("pressCustomButton", {
            id: bh.id,
            down: !1
          }))
        };
      (0, kh.useEffect)((() => Vh), []);
      const Oh = (0, Yx.d)(Vh, {
          pressesOnPointerDown: !0
        }),
        vh = hh => {
          xh.current === hh.pointerId && Vh()
        };
      return (0, oh.jsxs)("div", {
        className: "CustomIcon",
        ...Oh,
        onLostPointerCapture: vh,
        children: [(0, oh.jsx)(ch.b, {
          icon: bh.icon,
          keyboardHint: (0, oK.b)(bh.keycode),
          padGlyph: Bh,
          onPointerDown: hh => {
            try {
              hh.currentTarget.setPointerCapture(hh.pointerId)
            } catch {
              return
            }
            null === xh.current && Hh.gameBridge.send("pressCustomButton", {
              id: bh.id,
              down: !0
            }), xh.current = hh.pointerId
          },
          onPointerUp: vh,
          onPointerCancel: vh,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), bh.description && (0, oh.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: bh.description
        })]
      })
    }
    const XK = {
        [Gh.q.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Gh.q.next]: "sessionBasedGame:spectatorNextPlayer",
        [Gh.q.swapView]: "sessionBasedGame:spectatorSwapView",
        [Gh.q.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Gh.q.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Gh.q.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      KK = new Set([Gh.q.previous, Gh.q.next, Gh.q.swapView]);

    function mK(hh, bh) {
      return [...document.querySelectorAll(hh)].flatMap((hh => {
        const Bh = hh.getBoundingClientRect();
        return Bh.width > 0 && bh(Bh) && "hidden" !== getComputedStyle(hh).visibility ? [Bh] : []
      }))
    }

    function wK(hh) {
      return null === hh.watching ? "flying" : hh.close ? "close" : "chase"
    }

    function lK() {
      const hh = (0, wh.h)("_spectatorHud"),
        {
          deathScreenShown: bh
        } = (0, mh.m)(["deathScreenShown"]);
      return bh ? null : hh
    }
    const CK = (0, kh.memo)((function() {
        const hh = lK(),
          {
            t: bh
          } = (0, Ch.D)();
        return hh ? (0, oh.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": wK(hh),
          children: (0, oh.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, oh.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, oh.jsx)(gh.b, {
                name: "eye"
              }), bh("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      iK = (0, kh.memo)((function() {
        const hh = lK(),
          bh = (0, wh.h)("customButtons"),
          {
            t: Bh
          } = (0, Ch.D)();
        if (!hh) return null;
        const xh = (null !== bh && void 0 !== bh ? bh : []).filter((hh => void 0 !== XK[hh.id]));
        return 0 === xh.length ? null : (0, oh.jsx)(YK, {
          children: xh.map((hh => (0, oh.jsx)(QK, {
            button: hh,
            label: Bh(XK[hh.id])
          }, hh.id)))
        })
      }));

    function YK(hh) {
      let {
        children: bh
      } = hh;
      const Bh = (0, kh.useRef)(null),
        {
          isTouchScreen: xh
        } = (0, mh.m)(["isTouchScreen"]),
        Vh = (0, kh.useRef)(null);
      return (0, Rh.h)(tb.c, (() => {
        var hh;
        null === (hh = Vh.current) || void 0 === hh || hh.call(Vh)
      })), (0, kh.useLayoutEffect)((() => {
        const hh = Bh.current;
        if (!xh || !hh) return;
        const bh = () => {
          hh.style.removeProperty("translate");
          const bh = hh.getBoundingClientRect(),
            Bh = mK(".JoystickBase, .TouchSprintHit", (hh => hh.left < bh.right && hh.right > bh.left && hh.bottom > bh.top)).map((hh => hh.top)),
            xh = (0, tb.o)(bh.left, bh.right, -1 / 0);
          null !== xh && Bh.push(xh);
          let Vh = 0 === Bh.length ? 0 : bh.bottom + 6 - Math.min(...Bh);
          for (let hh = 0; Vh > 0 && hh < 3; hh++) {
            const hh = bh.top - Vh,
              Bh = bh.bottom - Vh,
              xh = mK(".Joystick.Resting .JoystickBase, .TouchSprintHit", (xh => xh.left < bh.right && xh.right > bh.left && xh.top < Bh + 6 && xh.bottom > hh)).map((hh => hh.top));
            if (0 === xh.length) break;
            Vh = bh.bottom + 6 - Math.min(...xh)
          }
          Vh > 0 && hh.style.setProperty("translate", `0 ${-Math.ceil(Vh)}px`)
        };
        Vh.current = bh, bh();
        const kh = new ResizeObserver(bh);
        return kh.observe(hh), kh.observe(hh.parentElement), window.addEventListener("resize", bh), () => {
          Vh.current = null, kh.disconnect(), window.removeEventListener("resize", bh), hh.style.removeProperty("translate")
        }
      }), [xh]), (0, oh.jsx)("div", {
        ref: Bh,
        className: "SpectatorControlsBar",
        children: bh
      })
    }

    function QK(hh) {
      let {
        button: bh,
        label: Bh
      } = hh;
      const xh = bh.id === Gh.q.playAgain,
        Vh = KK.has(bh.id),
        kh = xh ? pV.l : pV.c,
        Oh = (0, oK.b)(bh.keycode);
      return (0, oh.jsx)(kh, {
        className: vh()("SpectatorButton", {
          SpectatorIconButton: Vh,
          SpectatorPlayAgain: xh
        }),
        onClick: () => {
          TK(bh.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Vh ? Bh : void 0,
        title: Vh ? void 0 === Oh ? Bh : `${Bh} (${Oh})` : void 0,
        children: (0, oh.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, oh.jsx)(gh.b, {
            name: bh.icon
          }), !Vh && (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Bh
            }), (0, oh.jsx)(yT.e, {
              className: "SpectatorButtonKey",
              keyCode: bh.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var LK = Bh(43130),
      pK = Bh(1109);

    function dK(hh) {
      const bh = mh.d.get("clientEscMenuOptions");
      return "mouse" === hh ? bh.mouseSensitivity : (0, pK.v)(bh)
    }
    const IK = (0, kh.memo)((function() {
      const hh = (0, wh.h)("_spectatorHud");
      return hh && null !== hh.watching ? (0, oh.jsx)(JK, {}) : null
    }));

    function JK() {
      const hh = (0, kh.useRef)(null);
      return (0, kh.useEffect)((() => {
        const bh = hh.current,
          Bh = (0, TB.o)(bh);
        let xh = null;
        const Vh = hh => {
            if (null !== xh && xh.pointerId !== hh.pointerId) return;
            const Bh = 0 === hh.button || 2 === hh.button && "mouse" === hh.pointerType;
            if (xh = Bh ? {
                pointerId: hh.pointerId,
                button: hh.button,
                x: hh.clientX,
                y: hh.clientY,
                dragging: !1,
                lastX: hh.clientX,
                lastY: hh.clientY,
                sensitivity: dK(hh.pointerType)
              } : null, null !== xh) try {
              bh.setPointerCapture(hh.pointerId)
            } catch {}
          },
          kh = (hh, bh) => {
            if (hh.dragging)(0, LK.e)(bh.clientX - hh.lastX, bh.clientY - hh.lastY, hh.sensitivity);
            else {
              if (Math.hypot(bh.clientX - hh.x, bh.clientY - hh.y) <= 12) return;
              hh.dragging = !0
            }
            hh.lastX = bh.clientX, hh.lastY = bh.clientY
          },
          Oh = hh => {
            var bh;
            (null === (bh = xh) || void 0 === bh ? void 0 : bh.pointerId) === hh.pointerId && kh(xh, hh)
          },
          vh = hh => {
            var bh;
            if ((null === (bh = xh) || void 0 === bh ? void 0 : bh.pointerId) !== hh.pointerId) return;
            const Bh = xh;
            xh = null, Bh.dragging ? kh(Bh, hh) : Bh.button === hh.button && Math.hypot(hh.clientX - Bh.x, hh.clientY - Bh.y) <= 12 && TK(2 === Bh.button ? Gh.q.previous : Gh.q.view)
          },
          Zh = hh => {
            var bh;
            (null === (bh = xh) || void 0 === bh ? void 0 : bh.pointerId) === hh.pointerId && (xh = null)
          };
        return bh.addEventListener("pointerdown", Vh), bh.addEventListener("pointermove", Oh), bh.addEventListener("pointerup", vh), bh.addEventListener("pointercancel", Zh), bh.addEventListener("lostpointercapture", Zh), () => {
          Bh(), bh.removeEventListener("pointerdown", Vh), bh.removeEventListener("pointermove", Oh), bh.removeEventListener("pointerup", vh), bh.removeEventListener("pointercancel", Zh), bh.removeEventListener("lostpointercapture", Zh), (0, LK.f)()
        }
      }), []), (0, oh.jsx)("div", {
        ref: hh,
        className: "SpectatorViewCatcher"
      })
    }
    const SK = function(hh) {
      const bh = new URLSearchParams(hh).get("prepaint");
      return "zero" === bh || "near" === bh ? bh : null
    }("undefined" === typeof window ? "" : window.location.search);

    function aK(hh) {
      null !== SK && console.log(`[prepaint] ${hh} at ${Math.round(performance.now())} ms`)
    }
    var NK = Bh(43135),
      gK = Bh(13572);

    function FK(hh) {
      return function(hh) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return hh("hidden"), () => {};
        let bh, Bh = !1;
        const xh = xh => {
            Bh || (Bh = !0, cancelAnimationFrame(Vh), clearTimeout(bh), clearTimeout(kh), hh(xh))
          },
          Vh = requestAnimationFrame((() => {
            bh = setTimeout((() => {
              xh("frame")
            }), 0)
          })),
          kh = setTimeout((() => {
            xh("backstop")
          }), 1e3);
        return () => {
          Bh = !0, cancelAnimationFrame(Vh), clearTimeout(bh), clearTimeout(kh)
        }
      }((bh => {
        aK(`starting what waited for the show (${bh})`), (0, VZ.unstable_batchedUpdates)(hh)
      }))
    }
    const sK = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var qK = Bh(5060),
      zK = Bh(7401);
    const cK = (0, qK.c)() ? (0, kh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(299)]).then((() => Bh(55228))))) : null,
      DK = (0, kh.memo)((function(hh) {
        let {
          shown: bh
        } = hh;
        const Bh = function(hh) {
            const [bh] = (0, kh.useState)((() => new fh.f(hh, null === SK || hh ? null : FK)));
            return (0, kh.useEffect)((() => () => {
              bh.dispose()
            }), [bh]), bh
          }(bh),
          [Vh] = (0, kh.useState)((() => bh ? null : new NK.e(void 0, void 0, (hh => {
            xh.c.noteWorkDuringAdmissionWait(hh)
          }))));
        return (0, kh.useEffect)((() => null === Vh ? void 0 : (0, NK.r)(Vh)), [Vh]), (0, kh.useLayoutEffect)((() => {
          bh && (null === Vh || void 0 === Vh || Vh.show(), Bh.show())
        }), [bh, Bh, Vh]), (0, oh.jsx)(fh.b.Provider, {
          value: Bh,
          children: (0, oh.jsx)(NK.b.Provider, {
            value: Vh,
            children: (0, oh.jsx)(jK, {})
          })
        })
      })),
      jK = (0, kh.memo)((function() {
        const {
          isUiHidden: hh,
          isUiHiddenByCamera: bh,
          isUiHiddenByPostMatch: Bh,
          isChatFoldedByPostMatch: xh,
          worldPanelHud: Oh,
          isTouchScreen: Zh
        } = (0, mh.m)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Rh = (0, tT.e)(), nh = (0, aB.e)("experimentalNewHud"), Wh = (0, RK.e)(), Th = (0, fh.m)(), Hh = (0, kh.useRef)(null), th = (0, wh.h)("showKillfeed");
        return function() {
            const hh = (0, fh.m)();
            (0, kh.useEffect)((() => hh.whenShown(Xh)), [hh])
          }(),
          function() {
            const hh = (0, wh.h)("inventoryColourOverride");
            (0, kh.useEffect)((() => {
              if (!hh) return;
              const {
                panel: bh,
                slot: Bh,
                slotSelected: xh,
                slotUnavailable: Vh
              } = Ub(hh), kh = document.documentElement.style;
              return kh.setProperty("--InventoryPanelColour", bh), kh.setProperty("--InventorySlotColour", Bh), kh.setProperty("--InventorySlotSelectedColour", xh), kh.setProperty("--InventorySlotUnavailableColour", Vh), () => {
                kh.removeProperty("--InventoryPanelColour"), kh.removeProperty("--InventorySlotColour"), kh.removeProperty("--InventorySlotSelectedColour"), kh.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [hh])
          }(), bB(), (0, tT.h)(), (0, kh.useLayoutEffect)((() => Th.atShow((() => {
            var hh;
            null === (hh = Hh.current) || void 0 === hh || hh.classList.remove("PreMounted")
          }))), [Th]),
          function(hh, bh) {
            const Bh = (0, kh.useContext)(NK.b);
            (0, kh.useEffect)((() => {
              const xh = SK;
              if (null === xh || null === Bh || bh.shown) return;
              let Vh = !1,
                kh = null;
              const Oh = () => {
                  var bh, Bh, Vh;
                  null === (bh = kh) || void 0 === bh || bh(), kh = null, null === (Bh = hh.current) || void 0 === Bh || Bh.classList.remove(sK[xh]), null === (Vh = hh.current) || void 0 === Vh || Vh.removeAttribute("inert")
                },
                vh = Bh.whenAllMounted((() => {
                  const bh = hh.current;
                  null === bh || mh.d.get("isAppSkipped") ? aK(null === bh ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Vh = !0, bh.setAttribute("inert", ""), bh.classList.add(sK[xh]), aK(`drawing ${xh}`), kh = (0, gK.g)((() => {
                    kh = null, Oh(), aK("drawn")
                  })))
                })),
                Zh = bh.atShow((() => {
                  null !== kh ? (Oh(), aK("cut short as the UI showed")) : Vh || aK("not drawn before the UI showed")
                }));
              return () => {
                vh(), Zh(), Oh()
              }
            }), [hh, bh, Bh])
          }(Hh, Th), (0, kh.useEffect)((() => nh ? Th.whenShown((() => {
            (0, Vh.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [nh, Th]), (0, oh.jsxs)(oh.Fragment, {
            children: [(0, oh.jsxs)("div", {
              ref: Hh,
              className: vh()("InGameUi", {
                PreMounted: !Th.shown,
                Hidden: hh,
                HiddenByCamera: bh,
                HiddenByPostMatch: Bh,
                ChatFoldedByPostMatch: xh,
                HiddenByWorldPanel: null !== Oh,
                WorldPanelTouchControl: "touchControls" === Oh,
                [zK.c]: nh
              }),
              ...Wh,
              children: [(0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(IK, {}), (0, oh.jsx)(ek, {}), (0, oh.jsx)(vO, {})]
              }), (0, oh.jsx)(fh.i, {
                children: (0, oh.jsx)(RO, {})
              }), (0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(zT, {}), (0, oh.jsx)(rT, {}), Zh && (0, oh.jsx)(AT, {})]
              }), (0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(fV, {}), (0, oh.jsx)(sO, {}), (0, oh.jsx)(Bv, {}), (0, oh.jsx)(kv, {}), (0, oh.jsx)(nv, {})]
              }), (0, oh.jsx)(fh.i, {
                children: (0, oh.jsx)(fk, {
                  children: (0, oh.jsx)(tk, {})
                })
              }), (0, oh.jsx)(fh.i, {
                children: (0, oh.jsx)(Jk, {})
              }), (0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(eT.e, {}), (0, oh.jsx)(vK, {})]
              }), null, (0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(vH.f, {}), (0, oh.jsx)(ZH.i, {})]
              }), (0, oh.jsx)(NK.f, {
                children: (0, oh.jsx)(KV.m, {})
              }), (0, oh.jsxs)(NK.f, {
                children: [nh && (0, oh.jsx)(YH, {
                  showChat: Rh
                }), !nh && (0, oh.jsx)(AK, {
                  showChat: Rh
                })]
              }), (0, oh.jsxs)(NK.f, {
                children: [(0, oh.jsx)(nH, {}), (0, oh.jsx)(jT, {}), (0, oh.jsx)(CK, {}), (0, oh.jsx)(KV.l, {})]
              }), (0, oh.jsx)(CH, {
                position: "topRight"
              }), (0, oh.jsxs)("div", {
                className: vh()("RightElements", {
                  RightElementsTouchscreen: Zh
                }),
                "data-camera-keeper-host": "",
                children: [(0, oh.jsxs)("div", {
                  className: vk.D,
                  "data-holds-camera-keeper": "",
                  children: [(0, oh.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, oh.jsx)(NK.f, {
                      children: !nh && (0, oh.jsx)(aT.b, {})
                    }), (0, oh.jsxs)("div", {
                      className: vk.H,
                      "data-holds-camera-keeper": "",
                      children: [(0, oh.jsx)(NK.f, {
                        children: (0, oh.jsx)(yv.c, {})
                      }), kB.featureFlags.useSocialFeatures && (0, oh.jsx)(fh.i, {
                        children: (0, oh.jsx)(Pv.c, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, oh.jsx)(NK.f, {
                      children: (0, oh.jsx)(Fh, {})
                    }), kB.featureFlags.useSocialFeatures && (0, oh.jsx)(fh.i, {
                      children: (0, oh.jsx)(xZ, {})
                    }), kB.featureFlags.useSocialFeatures && (0, oh.jsx)(fh.i, {
                      children: (0, oh.jsx)(tZ, {})
                    }), th && (0, oh.jsx)(fh.i, {
                      children: (0, oh.jsx)(SO, {})
                    }), (0, oh.jsx)(NK.f, {
                      children: (0, oh.jsx)(nK.b, {})
                    })]
                  }), kB.featureFlags.useSocialFeatures && !nh && (0, oh.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, oh.jsx)(NK.f, {
                      children: (0, oh.jsx)(sT.c, {})
                    })
                  })]
                }), (0, oh.jsxs)(NK.f, {
                  children: [(0, oh.jsx)(KV.c, {
                    placement: "topRight"
                  }), (0, oh.jsx)(MK, {})]
                })]
              }), cK && (0, oh.jsx)(kh.Suspense, {
                fallback: null,
                children: (0, oh.jsx)(cK, {})
              }), (0, oh.jsx)("div", {
                className: "LeftCentre",
                children: (0, oh.jsx)(NK.f, {
                  children: (0, oh.jsx)(tK, {})
                })
              }), (0, oh.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Zh ? "" : void 0,
                children: [(0, oh.jsxs)(fh.i, {
                  children: [(0, oh.jsx)(Kh.c, {}), (0, oh.jsx)(Sh, {})]
                }), (0, oh.jsx)(NK.f, {
                  children: (0, oh.jsx)(GK, {})
                }), (0, oh.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Zh ? "" : void 0,
                  children: [(0, oh.jsx)("div", {
                    className: vh()("BottomLeftElements", {
                      Touch: Zh
                    }),
                    children: (0, oh.jsxs)(NK.f, {
                      children: [(0, oh.jsx)(wZ, {}), !Zh && !nh && (0, oh.jsx)(XH.b, {}), (0, oh.jsx)(CH, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, oh.jsx)(NK.f, {
                    children: (0, oh.jsx)(UK, {
                      isTouchScreen: Zh
                    })
                  }), (0, oh.jsx)(NK.f, {
                    children: (0, oh.jsx)(Wv, {
                      isTouchScreen: Zh
                    })
                  })]
                })]
              }), (0, oh.jsx)("div", {
                className: "MiddleLeft"
              }), Zh && (0, oh.jsx)(NK.f, {
                children: (0, oh.jsx)(Gx, {})
              }), (0, oh.jsx)("div", {
                className: "CameraFadeHost",
                ref: TB.m
              })]
            }), (0, oh.jsx)(fh.i, {
              children: (0, oh.jsx)(QH.d, {})
            }), (0, oh.jsx)(fh.i, {
              children: (0, oh.jsx)(kH, {})
            }), (0, oh.jsx)(NK.f, {
              first: !0,
              children: (0, oh.jsx)(HT, {})
            }), (0, oh.jsx)(NK.f, {
              first: !0,
              children: (0, oh.jsx)(LH.k, {})
            }), (0, oh.jsx)(fh.i, {
              children: (0, oh.jsx)(eK, {})
            })]
          })
      }));

    function eK() {
      return (0, kh.useEffect)((() => {
        const hh = setTimeout((() => {
          (0, Th.h)()
        }), 0);
        return () => {
          clearTimeout(hh), Th.i.lK(!1)
        }
      }), []), null
    }
    const GK = (0, kh.memo)((function() {
        const {
          isTouchScreen: hh
        } = (0, mh.m)(["isTouchScreen"]), bh = (0, wh.h)("canCrouch"), Bh = (0, Rh.i)("aimingOverlay", "none");
        (0, Lh.b)();
        const xh = (0, wh.k)("middleTextUpper"),
          Vh = (0, wh.k)("middleTextLower"),
          kh = "sniper" === Bh;
        return (0, oh.jsxs)("div", {
          className: "MiddleTextBottom",
          style: kh ? {
            visibility: "hidden"
          } : {},
          children: [(0, oh.jsx)(rK, {
            text: xh,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: yK,
            shown: !kh
          }), (0, oh.jsx)(rK, {
            text: Vh,
            className: "MiddleText",
            boxClassName: hh && !1 !== bh ? "BesideCrouchKey" : void 0,
            maxHeightFraction: PK,
            shown: !kh
          })]
        })
      })),
      yK = .3,
      PK = .2;

    function rK(hh) {
      let {
        text: bh,
        className: Bh,
        boxClassName: xh,
        maxHeightFraction: Vh,
        shown: Oh
      } = hh;
      const Zh = (0, kh.useRef)(null),
        Rh = (0, kh.useRef)(null);
      return function(hh, bh, Bh, xh) {
        (0, kh.useLayoutEffect)((() => {
          const xh = hh.current,
            Vh = bh.current;
          if (!xh || !Vh) return;
          let kh = -1,
            Oh = -1;
          const vh = hh => (Vh.style.setProperty("zoom", String(hh)), xh.getBoundingClientRect().height),
            Zh = () => {
              const hh = document.documentElement.clientHeight * Bh;
              let bh = 1;
              if (vh(1) > hh) {
                let Bh = .5,
                  xh = 1;
                for (let bh = 0; bh < 6; bh++) {
                  const bh = (Bh + xh) / 2;
                  vh(bh) <= hh ? Bh = bh : xh = bh
                }
                bh = Bh
              }
              Oh = vh(bh), kh = xh.getBoundingClientRect().width
            };
          Zh();
          let Rh = 0;
          const nh = () => {
              cancelAnimationFrame(Rh), Rh = requestAnimationFrame(Zh)
            },
            oh = new ResizeObserver((() => {
              const {
                width: hh,
                height: bh
              } = xh.getBoundingClientRect();
              hh === kh && bh === Oh || nh()
            }));
          return oh.observe(xh), window.addEventListener("resize", nh), () => {
            oh.disconnect(), window.removeEventListener("resize", nh), cancelAnimationFrame(Rh), Vh.style.removeProperty("zoom")
          }
        }), [hh, bh, Bh, xh])
      }(Zh, Rh, Vh, bh.content), (0, ZV.f)(Oh && bh.hasText, Rh, bh.content), (0, oh.jsx)("div", {
        ref: Zh,
        className: vh()("MiddleTextFit", xh),
        children: (0, oh.jsx)(RH, {
          ref: Rh,
          text: bh,
          className: Bh
        })
      })
    }
    const UK = (0, kh.memo)((function(hh) {
        let {
          isTouchScreen: bh
        } = hh;
        const Bh = (0, Rh.i)("aimingOverlay", "none");
        (0, Lh.b)();
        const xh = (0, wh.h)("useInventory"),
          Vh = bh ? 1 : yb.e.scale();
        return (0, oh.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Bh ? "hidden" : void 0,
            zoom: 1 === Vh ? void 0 : Vh
          },
          children: [(0, oh.jsx)(Wh, {}), (0, oh.jsx)(KV.c, {}), (0, oh.jsx)(iK, {}), (0, oh.jsx)(mV, {}), (0, oh.jsx)(fh.i, {
            children: (0, oh.jsx)(gT, {})
          }), (0, oh.jsxs)("div", {
            className: "HotBarRow",
            children: [xh ? (0, oh.jsx)(qb, {}) : (0, oh.jsx)(cb, {}), (0, oh.jsx)(rb, {}), (0, oh.jsx)(CH, {
              position: "hotbar"
            })]
          })]
        })
      })),
      AK = (0, kh.memo)((function(hh) {
        let {
          showChat: bh
        } = hh;
        const {
          clientEscMenuOptions: Bh,
          sessionReplayRecording: xh,
          isTouchScreen: Vh
        } = (0, mh.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Lh.b)();
        const Oh = (0, wh.h)("hideCoordinates"),
          Zh = (0, kh.useRef)(null);
        return (0, kh.useLayoutEffect)((() => (0, vk.$)(Zh.current, document.documentElement, vk.h)), []), Gv(Zh), (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsxs)("div", {
            className: vh()(vk.z, {
              Touchscreen: Vh
            }),
            ref: Zh,
            children: [(0, oh.jsx)(tH, {
              logoFace: !0
            }), (0, oh.jsx)(pT, {
              show: Bh.showFPS,
              asText: xh
            }), !Oh && Bh.showCoordinates && (0, oh.jsx)(JT, {}), !Oh && Bh.showChunkCoordinates && (0, oh.jsx)(ST, {}), (0, oh.jsx)(wH, {})]
          }), (0, oh.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, oh.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: bh && (0, oh.jsx)(sB, {})
            })
          })]
        })
      })),
      MK = (0, kh.memo)((function() {
        var hh, bh, Bh;
        (0, Lh.b)();
        const xh = (0, wh.k)("RightInfoText"),
          Vh = null !== (hh = null === (bh = (0, wh.h)("survivalOnboarding")) || void 0 === bh ? void 0 : bh.goals) && void 0 !== hh ? hh : null,
          [Oh, Zh] = (0, kh.useState)(null);
        (0, tb.u)(Oh, ".RightElements", ".RightInfoDivContainer");
        const Rh = (0, kh.useRef)(null),
          [Wh, Th] = (0, kh.useState)(null),
          Hh = (0, kh.useCallback)((hh => {
            Rh.current = hh, Th(hh)
          }), []);
        (0, tb.y)(Wh, lO);
        const th = (0, fO.k)(Rh, "y", String(xh.hasText)),
          {
            isTouchScreen: fh
          } = (0, mh.m)(["isTouchScreen"]),
          {
            content: Xh
          } = xh,
          Kh = (0, GV.e)().userContext.getPlayerName(),
          lh = (0, AZ.e)(Kh, (0, Ph.m)("hiddenPlayerNames")),
          [Ch] = (0, kh.useState)(Qv),
          ih = (0, kh.useMemo)((() => {
            const hh = "string" === typeof Xh ? [Xh] : Xh,
              bh = [Kh, lh].filter((hh => null !== hh));
            return fh && Array.isArray(hh) ? qv(hh, bh, Ch) : null
          }), [Xh, fh, Kh, lh, Ch]),
          Yh = zv(ih),
          Qh = null !== (Bh = null === ih || void 0 === ih ? void 0 : ih.findIndex((hh => {
            let {
              kind: bh
            } = hh;
            return "heading" === bh
          }))) && void 0 !== Bh ? Bh : -1;
        return xh.hasText || Vh ? (0, oh.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, oh.jsxs)("div", {
            ref: Zh,
            className: "RightInfoStack",
            children: [Vh && (0, oh.jsx)(Nh, {
              goals: Vh
            }), (0, oh.jsx)(RH, {
              ref: Hh,
              text: xh,
              className: vh()("RightInfoDiv", {
                Scrollable: fh && (th.before || th.after),
                MoreBelow: th.after
              }),
              children: (0, oh.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": Yh ? "" : void 0,
                children: null === ih ? (0, oh.jsx)(nh.c, {
                  text: Xh
                }) : ih.map(((hh, bh) => {
                  let {
                    kind: Bh,
                    needs: xh,
                    hasRank: Vh,
                    isUnranked: kh,
                    pieces: Oh
                  } = hh;
                  const Zh = Yh && Vh,
                    Rh = Zh && !kh ? Oh.slice(2, 4) : null;
                  return (0, oh.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": Bh,
                    "data-needs": xh,
                    "data-rank": Zh ? "" : void 0,
                    "data-lead": Yh && bh < Qh ? "" : void 0,
                    children: [(0, oh.jsx)(nh.c, {
                      text: Zh ? Oh.slice(0, 1) : Oh,
                      className: vh()({
                        PlainText: "string" === typeof Xh
                      })
                    }), Rh && (0, oh.jsx)(nh.c, {
                      text: Rh
                    })]
                  }, bh)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8262: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      g: () => Rh,
      i: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(6909),
      Oh = Bh(6915);

    function vh(hh, bh, Bh) {
      (0, xh.useLayoutEffect)((() => {
        const xh = document.documentElement.classList;
        return hh && (xh.add("TouchHotbar"), xh.toggle("TouchHotbarKeysAbove", "above" === bh), xh.toggle("TouchHotbarBagOnly", "bagOnly" === bh), xh.toggle("TouchHotbarHasBag", Bh)), (0, kh.j)(), Vh.i.OW(Oh.c), () => {
          xh.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, kh.j)(), (0, Oh.q)()
        }
      }), [hh, bh, Bh])
    }

    function Zh(hh) {
      const bh = hh.documentElement.classList;
      return bh.contains("TouchHotbar") ? bh.contains("TouchHotbarKeysAbove") ? "above" : bh.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Rh(hh, bh, Bh) {
      (0, xh.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", bh), Vh.i.OW(Oh.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [bh]), (0, xh.useLayoutEffect)((() => {
        const bh = hh.current.closest(".BottomMiddleElements");
        return bh.classList.toggle("TouchInventoryOpen", Bh), () => {
          bh.classList.remove("TouchInventoryOpen")
        }
      }), [hh, Bh])
    }
  },
  43159: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Yh
    });
    var xh = Bh(52),
      Vh = Bh(66),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(19),
      Zh = Bh(6654),
      Rh = Bh(23),
      nh = Bh(1467),
      oh = Bh(42716),
      Wh = Bh(2275),
      Th = Bh(13577),
      Hh = Bh(1388),
      th = Bh(5219),
      fh = Bh(13528),
      Xh = Bh(13561),
      Kh = Bh(43102),
      mh = Bh(3389),
      wh = Bh(13572),
      lh = Bh(5554),
      Ch = (Bh(13595), Bh(1916)),
      ih = Bh(1364);

    function Yh() {
      const {
        t: hh
      } = (0, nh.D)(), {
        userContext: bh
      } = (0, Hh.e)(), Bh = (0, xh.useMemo)((() => (0, fh.t)((0, th.x)(bh))), [bh, bh.getOwnedCosmeticPacks(), bh.dailyDrop]), kh = (0, xh.useRef)(Bh);
      kh.current = Bh;
      const [Oh, Yh] = (0, xh.useState)(null), [Lh, ph] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        if ((0, lh.m)(), "off" === (0, Wh.i)("joinWarm")) return void(0, Th.u)();
        const hh = "nearZero" === (0, Xh.g)();
        let bh, Bh = !1,
          xh = !1,
          Vh = () => {},
          Oh = null,
          nh = !1,
          Hh = "pending",
          th = null;
        const Ch = () => !Bh && (0, oh.f)() && !vh.d.get("isAppSkipped"),
          ih = () => {
            const hh = (0, fh.h)(kh.current),
              bh = hh.join(" ");
            if (null === th || th.urls !== bh) {
              const Bh = {
                urls: bh,
                decoded: "pending"
              };
              th = Bh, (0, wh.i)(hh, wh.d, {
                lowPriority: !0
              }).then((hh => {
                Bh.decoded = hh, dh()
              }))
            }
            return "decoded" === th.decoded
          },
          Qh = () => {
            let bh = !1;
            if (hh) {
              const hh = (0, fh.p)(kh.current),
                xh = hh >= 0 && !(0, lh.o)("emote wheel highlight");
              if (!(0, lh.o)("emote wheel closed") || xh && !nh) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (xh) {
                var Bh;
                if (ih()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: hh
                };
                bh = "pending" === (null === (Bh = th) || void 0 === Bh ? void 0 : Bh.decoded)
              }
            }
            const xh = (0, Kh.r)("all"),
              Vh = void 0 !== xh ? (0, Kh.o)(xh) : (0, Kh.t)();
            if (void 0 !== Vh) {
              if ("decoded" === Hh) return {
                kind: "line",
                look: Vh.look,
                line: Vh
              };
              bh = bh || "pending" === Hh
            }
            return bh ? "wait" : null
          },
          Lh = (hh, bh) => {
            const kh = performance.now(),
              vh = (0, lh.r)(hh.look),
              Zh = Vh => {
                Oh = null, Bh || ("line" === hh.kind ? ph(null) : Yh({
                  iW: !1,
                  highlightSlotIdx: null
                })), Vh && vh(), (0, Th.t)(hh.look, Vh ? "drawn" : "cut short as the join's waits closed", performance.now() - kh), bh(), xh = !1
              };
            Oh = () => {
              Vh(), Zh(!1)
            }, "line" === hh.kind ? ph(hh.line) : (nh = !0, Yh({
              iW: !0,
              highlightSlotIdx: hh.highlightSlotIdx
            })), Vh = (0, wh.g)((() => {
              if ("emote wheel highlight" !== hh.look) return Zh(!0), void dh();
              const bh = setTimeout((() => {
                Zh(!0), dh()
              }), Xh.e);
              Vh = () => {
                clearTimeout(bh)
              }
            }))
          };

        function dh() {
          if (xh || !Ch()) return;
          const hh = Qh();
          if ("wait" !== hh) {
            if (null === hh) return nh = !1, void Yh(null);
            xh = !0, Vh = (0, wh.r)(wh.o, (hh => {
              const bh = Ch() ? Qh() : null;
              if ("wait" === bh || null === bh) return hh(), xh = !1, void dh();
              Lh(bh, hh)
            }))
          }
        }
        const Ih = () => {
            null !== Oh ? Oh() : (Vh(), xh = !1)
          },
          Jh = () => {
            Ih(), nh = !1, Yh(null)
          };
        (0, mh.k)(), (0, wh.i)(Object.values(mh.d), Kh.e, {
          lowPriority: !0
        }).then((hh => {
          Hh = hh, dh()
        })), ih();
        const Sh = (0, oh.h)((() => {
            clearTimeout(bh), (0, oh.f)() ? dh() : bh = setTimeout((() => {
              (0, oh.f)() || Jh()
            }), 0)
          })),
          ah = Zh.c.onShownPackChange(lh.m),
          Nh = Rh.i.subscribe("appManagerUpdated|isAppSkipped", (hh => {
            hh ? Jh() : dh()
          }));
        return dh(), () => {
          Bh = !0, clearTimeout(bh), Sh(), ah(), Rh.i.unsubscribe(Nh), Ih()
        }
      }), []), (0, ih.jsxs)(ih.Fragment, {
        children: [null !== Oh && (0, Vh.createPortal)((0, ih.jsx)(Qh, {
          slots: Bh,
          look: Oh,
          centreLabel: (0, fh.l)(Bh, Oh.highlightSlotIdx, hh)
        }), (0, Ch.e)()), null !== Lh && (0, ih.jsx)(Kh.i, {
          ...Lh
        })]
      })
    }

    function Qh(hh) {
      let {
        slots: bh,
        look: Bh,
        centreLabel: Vh
      } = hh;
      const kh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => {
        var hh;
        null === (hh = kh.current) || void 0 === hh || hh.toggleAttribute("inert", !0)
      }), []), (0, ih.jsx)("div", {
        ref: kh,
        className: Oh()((0, fh.m)({
          closed: !0,
          closedDrawing: Bh.iW,
          closedHighlight: null !== Bh.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, ih.jsx)(fh.e, {
          slots: bh,
          highlightedSlotIdx: Bh.highlightSlotIdx,
          centreLabel: Vh
        })
      })
    }
  },
  43144: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => zh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(747),
      vh = Bh(10093),
      Zh = Bh(2706),
      Rh = Bh(2712),
      nh = Bh(1467),
      oh = Bh(5002),
      Wh = Bh(43150),
      Th = Bh(2852),
      Hh = Bh(87),
      th = Bh(23),
      fh = Bh(42777),
      Xh = Bh(391),
      Kh = Bh(734),
      mh = Bh(429),
      wh = Bh(1535),
      lh = Bh(2844);

    function Ch(hh, bh) {
      var Bh;
      let {
        name: xh,
        ranks: Vh,
        cosmetics: kh
      } = hh;
      const Oh = (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.tags) && void 0 !== Bh ? Bh : []).flatMap((hh => 0 === hh.length ? hh : [...hh, String.fromCharCode(8198)])),
        vh = (null === kh || void 0 === kh ? void 0 : kh.nameColour) === Xh.b || null === kh || void 0 === kh ? void 0 : kh.nameColour;
      return [...Oh, ...(0, Kh.m)(Vh, xh, vh)]
    }
    var ih = Bh(42786),
      Yh = Bh(3812),
      Qh = Bh(3660),
      Lh = Bh(3651),
      ph = Bh(3717),
      dh = Bh(3636),
      Ih = Bh(3735),
      Jh = Bh(2601),
      Sh = Bh(1364);
    const ah = (0, xh.memo)((function(hh) {
      let {
        playerId: bh,
        player: Bh,
        row: Vh,
        columnKeys: Oh,
        inTeamTable: vh,
        isOtherPlayer: Zh,
        isFriend: Rh,
        hiddenNames: nh
      } = hh;
      const oh = (0, xh.useRef)(null),
        {
          name: Wh,
          cosmetics: Xh
        } = Bh,
        Kh = (0, Yh.i)(Zh, Wh, nh),
        mh = vh ? null : null === Vh || void 0 === Vh ? void 0 : Vh.colour,
        wh = (0, xh.useMemo)((() => (0, Th.d)(mh, (hh => CSS.supports("color", hh)))), [mh]);
      ! function(hh, bh, Bh) {
        (0, xh.useLayoutEffect)((() => {
          const Bh = hh.current;
          if (!bh || !Bh) return;
          const xh = [...Bh.querySelectorAll(".LobbyLeaderboardValueBg")],
            Vh = xh.map((hh => hh.parentElement)),
            kh = () => {
              const hh = Bh.offsetWidth,
                bh = Vh.map((hh => hh.offsetLeft + hh.clientLeft));
              xh.forEach(((Bh, xh) => {
                Bh.style.backgroundSize = `${hh}px 100%`, Bh.style.backgroundPosition = bh[0] - bh[xh] + "px 0"
              }))
            };
          kh();
          const Oh = new ResizeObserver(kh);
          for (const hh of Vh) Oh.observe(hh);
          return () => {
            Oh.disconnect();
            for (const hh of xh) hh.style.backgroundSize = "", hh.style.backgroundPosition = ""
          }
        }), [hh, bh, Bh])
      }(oh, wh.backgroundImage, Oh);
      const lh = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            th.i.OW("OpenReportMenu", {
              playerEId: bh,
              playerName: Wh,
              kv: null,
              serverChatMsgId: null
            })
          }
        },
        ah = (0, ph.b)(oh, (() => {
          var hh;
          return {
            ...(0, Yh.g)(bh, Wh),
            showLocation: !1,
            status: null,
            extraActions: [lh],
            moderationActions: null === Wh ? [] : (0, ih.d)(Wh),
            friendRequestSource: "leaderboard",
            anchor: null !== (hh = oh.current.querySelector(".PlayerPfpAndName")) && void 0 !== hh ? hh : oh.current
          }
        }), [bh, Wh], Kh);
      return (0, Sh.jsxs)("tr", {
        ref: oh,
        className: kh()({
          LobbyLeaderboardOwnRow: !Zh
        }),
        "data-pad-focusable": Kh || void 0,
        "data-pad-key": `player:${bh}`,
        [Lh.f]: Kh || void 0,
        onClick: Kh ? ah.toggle : void 0,
        onContextMenu: Kh ? hh => {
          ah.openOnContextMenu(hh, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: Kh ? hh => {
          (0, Qh.b)(hh, (() => (0, Yh.g)(bh, Wh).playerSocialPreview))
        } : void 0,
        children: [Oh.map((hh => {
          var bh, xh;
          return (0, Sh.jsxs)("td", {
            className: kh()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === hh,
              LobbyLeaderboardValueHighlighted: !Zh && ("name" === hh || !!mh)
            }),
            children: [(0, Sh.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === hh && (0, Sh.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [Xh && (0, Sh.jsx)(dh.e, {
                  cosmetics: Xh
                }), (0, Sh.jsx)(Jh.c, {
                  text: Ch(Bh, Vh),
                  friendBadgeFor: Rh ? Wh : void 0
                })]
              }), "name" !== hh && (0, Sh.jsx)(Jh.c, {
                text: null !== (bh = null === Vh || void 0 === Vh || null === (xh = Vh.values) || void 0 === xh ? void 0 : xh[hh]) && void 0 !== bh ? bh : ""
              })]
            }), (0, Sh.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: wh
            })]
          }, hh)
        })), Zh && !Kh && (0, Sh.jsx)(fh.e, {
          triggerElementRef: oh,
          options: [{
            icon: lh.icon,
            text: lh.text,
            onPointerDown: lh.onClick
          }, ...null === Wh || Hh.featureFlags.useSocialFeatures ? [] : (0, Ih.e)(null, Wh)]
        })]
      })
    }));
    var Nh = Bh(43155),
      gh = Bh(8489),
      Fh = Bh(1384),
      sh = Bh(1114);

    function qh(hh) {
      return function(hh, bh) {
        return Math.round(hh / Math.max(1.35 * bh, 11))
      }(hh, (0, oh.$)(document))
    }
    const zh = (0, xh.memo)((function(hh) {
      let {
        fillsPage: bh = !1,
        teamColumns: Bh = null
      } = hh;
      const {
        t: Vh
      } = (0, nh.D)(), oh = (0, Nh.d)(), Th = (0, Zh.m)("players"), Hh = (0, Zh.m)("lobbyLeaderboardRows"), th = (0, Zh.m)("hiddenPlayerNames"), fh = (0, sh.k)(qh), Kh = (0, Fh.v)() && null !== Bh, ih = (0, xh.useRef)(new Map), Yh = (0, xh.useRef)(1), [, Qh] = (0, xh.useReducer)((hh => hh + 1), 0);
      (0, xh.useEffect)((() => (0, Rh.e)(Qh)), []);
      const Lh = (0, xh.useMemo)((() => Bh ? ["name", ...Bh] : Object.keys(null !== oh && void 0 !== oh ? oh : {}).filter((hh => !0 !== oh[hh].hidden))), [oh, Bh]);
      if (!oh) return null;
      const ph = Object.keys(oh);
      ph.sort(((hh, bh) => oh[hh].sortPriority - oh[bh].sortPriority));
      const dh = [...Th.ids];
      dh.sort(((hh, bh) => {
        var Bh, xh;
        const Vh = null === (Bh = Hh[hh]) || void 0 === Bh ? void 0 : Bh.values,
          kh = null === (xh = Hh[bh]) || void 0 === xh ? void 0 : xh.values;
        if (!Vh || !kh) return 0;
        for (const Oh of ph) {
          const hh = Vh[Oh],
            bh = kh[Oh];
          let Bh = 0;
          if ("string" == typeof hh && "string" == typeof bh ? Bh = hh.localeCompare(bh) : "number" == typeof hh && "number" == typeof bh ? Bh = hh - bh : "number" == typeof hh && "string" == typeof bh ? Bh = 1 : "string" == typeof hh && "number" == typeof bh && (Bh = -1), Bh) return Bh * ("ascending" === oh[Oh].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const Ih = hh => {
        var bh, Bh;
        return null === (bh = Hh[hh]) || void 0 === bh || null === (Bh = bh.values) || void 0 === Bh ? void 0 : Bh[Oh.M.team]
      };
      let zh, ch = [dh];
      if (bh) {
        const hh = hh => {
            const bh = "object" === typeof hh ? [hh].flat() : [String(hh)];
            return function(hh, bh) {
              let Bh = .65 * Math.max(...hh.split("\n").map((hh => hh.length)));
              for (const Vh of bh)
                if ("object" === typeof Vh && "icon" in Vh) Bh += 1.8;
                else if ("object" === typeof Vh && "entityName" in Vh) {
                var xh;
                Bh += 1.35 * (null !== (xh = Vh.ranks) && void 0 !== xh ? xh : []).filter((hh => Xh.f[hh].visible)).length
              } else(0, mh.cc)(Vh) && (Bh += (0, lh.p)(Vh, 16).width / 16 + .7);
              return Bh
            }((0, Wh.c)(Vh, bh, th), bh)
          },
          bh = Lh.reduce(((bh, Bh) => {
            var xh, Vh;
            const kh = dh.map((bh => {
                var xh, Vh, kh;
                return hh("name" === Bh ? Ch(Th.byId[bh], Hh[bh]) : null !== (xh = null === (Vh = Hh[bh]) || void 0 === Vh || null === (kh = Vh.values) || void 0 === kh ? void 0 : kh[Bh]) && void 0 !== xh ? xh : "")
              })),
              Oh = Math.max(null !== (xh = ih.current.get(Bh)) && void 0 !== xh ? xh : 0, hh(null !== (Vh = oh[Bh].displayName) && void 0 !== Vh ? Vh : ""), ...kh);
            return ih.current.set(Bh, Oh), bh + function(hh, bh) {
              return ("name" === hh ? Math.min(2 + Math.max(bh, .65 * wh.h), 32) : Math.min(bh, 24)) + 1
            }(Bh, Oh)
          }), 0);
        Bh ? ch = function(hh, bh, Bh) {
          const xh = new Map;
          for (const kh of hh) {
            var Vh;
            const hh = bh(kh);
            xh.set(hh, [...null !== (Vh = xh.get(hh)) && void 0 !== Vh ? Vh : [], kh])
          }
          return [...xh.values()].sort(((hh, bh) => Number(bh.includes(Bh)) - Number(hh.includes(Bh))))
        }(dh, Ih, Th.localId) : (ch = function(hh, bh, Bh, xh) {
          const Vh = Math.min(xh, Math.round(hh.length / 5)),
            kh = Math.max(Vh, Math.round(hh.length / 7)),
            Oh = Math.max(1, Math.min(kh, Math.floor(Bh / bh)));
          return Array.from({
            length: Oh
          }, ((bh, Bh) => hh.slice(Math.ceil(Bh * hh.length / Oh), Math.ceil((Bh + 1) * hh.length / Oh))))
        }(dh, bh, fh, Yh.current), Yh.current = ch.length);
        const xh = ch.map((hh => hh.length));
        zh = {
          "--rows": Math.max(1, Kh ? dh.length : Math.max(...xh)),
          "--headings": Kh ? ch.length : 1,
          "--tablesEms": (Kh ? 1 : ch.length) * bh
        }
      }
      const Dh = hh => {
          var bh;
          const Bh = hh.includes(Th.localId),
            xh = hh.length,
            kh = 1 === xh ? Vh("lobbyManage:playerCountOne") : Vh("lobbyManage:playerCount", {
              count: String(xh)
            });
          return (0, Sh.jsxs)(Sh.Fragment, {
            children: [(0, Sh.jsx)("b", {
              children: (0, Sh.jsx)(Jh.c, {
                text: null !== (bh = Ih(hh[0])) && void 0 !== bh ? bh : ""
              })
            }), Bh && Vh("lobbyManage:yourTeam"), Bh && !Kh && " \u2022 ", !(Bh && Kh) && kh]
          })
        },
        jh = hh => Lh.map((bh => {
          var xh;
          const Vh = null !== Bh && "name" === bh;
          return {
            key: bh,
            header: (0, Sh.jsxs)("div", {
              className: kh()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === bh
              }),
              children: [Vh && Dh(hh), !Vh && (0, Sh.jsx)(Jh.c, {
                text: null !== (xh = oh[bh].displayName) && void 0 !== xh ? xh : ""
              })]
            })
          }
        })),
        eh = vh.e.lobbyLeaderboardInfo.name.displayName,
        Gh = !Bh && 1 === Lh.length && oh[Lh[0]].displayName === eh;
      return (0, Sh.jsx)("div", {
        className: kh()("LobbyLeaderboard", {
          FillsPage: bh,
          NoHeadings: Gh,
          ByTeam: Bh,
          Stacked: Kh
        }),
        children: (0, Sh.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: zh,
          children: ch.map(((hh, bh) => {
            var xh;
            return (0, Sh.jsx)(gh.b, {
              columns: jh(hh),
              style: Bh ? {
                "--team": null === (xh = Hh[hh[0]]) || void 0 === xh ? void 0 : xh.colour
              } : void 0,
              rows: hh,
              getRowKey: hh => hh,
              renderRow: hh => {
                const bh = Th.byId[hh];
                return (0, Sh.jsx)(ah, {
                  playerId: hh,
                  player: bh,
                  row: Hh[hh],
                  columnKeys: Lh,
                  inTeamTable: null !== Bh,
                  isOtherPlayer: hh !== Th.localId,
                  isFriend: (0, Rh.h)(bh.name, th),
                  hiddenNames: th
                })
              }
            }, bh)
          }))
        })
      })
    }))
  },
  43150: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      d: () => Oh
    });
    var xh = Bh(133),
      Vh = Bh(1467);

    function kh(hh, bh, Bh) {
      return bh.map((bh => {
        if ("string" === typeof bh) return bh;
        const xh = "str" in bh ? bh.str : bh;
        return "string" === typeof xh ? xh : "entityName" in xh ? xh.entityName : "translationKey" in xh ? hh(xh.translationKey, (0, Vh.t)(xh.params, Bh)) : ""
      })).join("")
    }

    function Oh(hh, bh, Bh, kh, Oh) {
      return Oh - kh < 6e4 ? hh(`${Bh}JustNow`) : hh(Bh, {
        time: (0, xh.R)((0, Vh.p)(bh, Bh), kh, Oh)
      })
    }
  },
  43084: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      h: () => lh
    });
    var xh = Bh(4668),
      Vh = Bh(1910),
      kh = Bh(52),
      Oh = Bh(43086),
      vh = Bh(4615),
      Zh = Bh(1578),
      Rh = Bh(2639),
      nh = Bh(2601),
      oh = Bh(1924),
      Wh = Bh(1467),
      Th = Bh(43091),
      Hh = Bh(1326),
      th = Bh.n(Hh),
      fh = Bh(1738),
      Xh = Bh(19),
      Kh = Bh(1835),
      mh = Bh(1559),
      wh = Bh(1364);
    const lh = "SleepingOverlay";

    function Ch() {
      const {
        t: hh
      } = (0, Wh.D)(), {
        hideAds: bh
      } = (0, Xh.m)(["hideAds"]), [Bh, Hh] = (0, kh.useState)(!1), [Ch, Yh] = (0, kh.useState)(null), [Qh, Lh] = (0, kh.useState)(1), [ph, dh] = (0, kh.useState)(!1), [Ih, Jh] = (0, kh.useState)(!1), Sh = Ih || bh, ah = (0, kh.useRef)(0), Nh = (0, kh.useRef)(!1), gh = (0, kh.useRef)(!1), Fh = (0, kh.useRef)(), sh = (0, kh.useRef)(null);

      function qh() {
        const hh = Ih ? "Rested Speed" : null;
        Rh.gameBridge.send("wakeUp", Sh ? null !== Ch && void 0 !== Ch ? Ch : hh : null), sh.current = null, Hh(!1), Yh(null), Lh(1), dh(!1), Jh(!1)
      }

      function zh() {
        return !ph && (qh(), !0)
      }
      return (0, Vh.h)("PlayerPhysicsTypeUpdate", (hh => {
        hh !== sh.current && (sh.current = hh, hh === Oh.r.SLEEPING ? (gh.current || (ah.current = Rh.gameBridge.lookup("cameraZoom", null), gh.current = !0), Nh.current = !0, Rh.gameBridge.send("setCameraZoom", 3), Hh(!0), Lh(function() {
          for (const hh of Rh.gameBridge.lookup("blocksStandingOn", null)) {
            if (Th.d.leafBeds.includes(hh)) return console.log(`Found leaf bed: ${hh}`), 1;
            if (Th.d.woolBeds.includes(hh)) return console.log(`Found woold bed: ${hh}`), 2;
            if (Th.d.strongBeds.includes(hh)) return console.log(`Found strong bed ${hh}`), 3
          }
          return 1
        }())) : (gh.current = !1, Hh(!1), Yh(null), Lh(1)))
      })), (0, kh.useEffect)((() => () => {
        (0, Zh.y)(lh)
      }), []), (0, kh.useEffect)((() => {
        Bh ? (0, Zh.C)(lh) : ((0, Zh.y)(lh), Nh.current && (Rh.gameBridge.send("setCameraZoom", ah.current), Nh.current = !1))
      }), [Bh]), (0, mh.t)("overlay", Fh, zh, Bh), (0, wh.jsx)(xh.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Bh,
        timeout: 300,
        nodeRef: Fh,
        unmountOnExit: !0,
        children: (0, wh.jsx)("div", {
          ref: Fh,
          "data-click-sound": "off",
          onClick: hh => {
            zh() && hh.stopPropagation()
          },
          children: (0, wh.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [bh && (0, wh.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: hh("classicGame:chooseARestedPerk")
            }), (0, wh.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: vh.f.map((Bh => (0, wh.jsxs)(ih, {
                restedEffect: Bh,
                bW: Ch,
                setChosenRestedEffect: Yh,
                canClear: bh,
                children: [(0, wh.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wh.jsx)(nh.c, {
                    text: [{
                      icon: Bh
                    }]
                  }), vh.e[Bh].shortName]
                }), (0, wh.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: hh(vh.e[Bh].description, {
                    time: vh.e[Bh].effectLevelDurations[Qh] / 6e4
                  })
                })]
              }, Bh)))
            }), (0, wh.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wh.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wh.jsxs)(oh.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: hh => {
                  Sh ? qh() : (dh(!0), (0, fh.$)((() => {
                    dh(!1), Jh(!0)
                  }), !0)), hh.stopPropagation()
                },
                loading: ph,
                children: [!Sh && (0, wh.jsxs)(wh.Fragment, {
                  children: [(0, wh.jsx)(Kh.b, {
                    name: "film"
                  }), " ", hh("classicGame:watchAdToGetRestedPerk")]
                }), Sh && hh("classicGame:wakeUp")]
              }), (0, wh.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wh.jsx)("div", {
                  className: th()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Qh
                  }),
                  children: (0, wh.jsx)(nh.c, {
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
    const ih = (0, kh.memo)((function(hh) {
      let {
        children: bh,
        restedEffect: Bh,
        bW: xh,
        setChosenRestedEffect: Vh,
        canClear: kh
      } = hh;
      return Bh === xh ? (0, wh.jsx)(oh.l, {
        onClick: hh => {
          kh && Vh(null), hh.stopPropagation()
        },
        children: bh
      }) : (0, wh.jsx)(oh.f, {
        onClick: hh => {
          Vh(Bh), hh.stopPropagation()
        },
        children: bh
      })
    }))
  },
  42818: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      e: () => Hh,
      f: () => mh,
      g: () => Xh,
      i: () => Kh,
      m: () => fh,
      n: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(42815),
      vh = Bh(23),
      Zh = Bh(4843),
      Rh = Bh(1552),
      nh = Bh(6915),
      oh = Bh(42824),
      Wh = Bh(1364);

    function Th(hh, bh) {
      const Bh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => (Oh.j.set(hh, Bh.current, bh), () => {
        Oh.j.set(hh, null)
      })), [hh, bh]), Bh
    }
    const Hh = {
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
      th = (0, xh.forwardRef)((function(hh, bh) {
        let {
          slot: Bh,
          canvasZone: Vh = !1,
          lit: Oh = !1,
          label: Zh,
          className: Rh,
          children: oh,
          ...Th
        } = hh;
        return (0, xh.useEffect)((() => (vh.i.OW(nh.c), nh.q)), []), (0, Wh.jsx)("div", {
          ref: bh,
          className: kh()("TouchKeyHit", `TouchSlot${Bh}`, Rh, {
            CanvasZone: Vh
          }),
          ...Th,
          children: (0, Wh.jsxs)("div", {
            className: kh()("TouchKey", {
              Lit: Oh,
              Labelled: void 0 !== Zh
            }),
            children: [oh, void 0 !== Zh && (0, Wh.jsx)("span", {
              className: "TouchKeyLabel",
              children: Zh
            })]
          })
        })
      }));

    function fh(hh, bh) {
      (0, xh.useEffect)((() => () => {
        bh.current && (bh.current = !1, (0, Zh.A)(hh, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Xh(hh) {
      const bh = bh => Bh => {
        (0, Rh.h)(Bh.currentTarget, bh), hh(bh, Bh.nativeEvent)
      };
      return {
        onPointerDown: bh(!0),
        onPointerUp: bh(!1),
        onPointerCancel: bh(!1)
      }
    }

    function Kh(hh, bh) {
      const Bh = (0, xh.useRef)(!1);
      fh(hh, Bh);
      const Vh = (0, xh.useRef)(null),
        kh = (bh, xh) => {
          bh && Bh.current && (0, Zh.A)(hh, !1, xh), Bh.current = bh, (0, Zh.A)(hh, bh, xh)
        },
        Oh = () => {
          Bh.current && (Vh.current && (0, Rh.h)(Vh.current, !1), kh(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, xh.useEffect)((() => {
        bh || Oh()
      }), [bh]);
      const vh = (0, oh.d)(Oh, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Vh,
        handlers: {
          ...vh,
          ...Xh(kh)
        }
      }
    }

    function mh(hh, bh) {
      return hh.filter((hh => null !== hh)).slice(0, bh.length).map(((hh, Bh) => {
        const Vh = bh[Bh];
        return (0, Wh.jsx)(xh.Fragment, {
          children: hh.render(Vh)
        }, `${hh.id}:${Vh}`)
      }))
    }
  },
  8489: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        columns: bh,
        rows: Bh,
        getRowKey: Vh,
        renderRow: vh,
        className: Zh,
        style: Rh
      } = hh;
      return (0, Oh.jsxs)("table", {
        className: kh()("Table", Zh),
        style: Rh,
        children: [(0, Oh.jsx)("thead", {
          children: (0, Oh.jsx)("tr", {
            children: bh.map((hh => (0, Oh.jsx)("th", {
              children: hh.header
            }, hh.key)))
          })
        }), (0, Oh.jsx)("tbody", {
          children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
            children: vh(hh, bh)
          }, Vh(hh))))
        })]
      })
    }
  },
  42760: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      f: () => vh,
      g: () => Rh
    });
    var xh = Bh(52);
    const Vh = new Set,
      kh = new Set;

    function Oh() {
      for (const hh of kh) hh()
    }

    function vh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, xh.useEffect)((() => hh ? function() {
        const hh = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Vh.add(hh), Oh(), () => {
          Vh.delete(hh) && Oh()
        }
      }(bh) : void 0), [hh, bh]), (0, xh.useEffect)((() => {
        hh && Oh()
      }), [hh, Bh])
    }

    function Zh() {
      const hh = [];
      for (const {
          element: Bh
        }
        of Vh) {
        var bh;
        if (null === Bh) return {
          anywhere: !0,
          boxes: []
        };
        const xh = null === (bh = Bh.current) || void 0 === bh ? void 0 : bh.getBoundingClientRect();
        xh && xh.width > 0 && hh.push(xh)
      }
      return {
        anywhere: !1,
        boxes: hh
      }
    }

    function Rh(hh) {
      return kh.add(hh), () => {
        kh.delete(hh)
      }
    }
  },
  42886: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(13467),
      kh = Bh(2706);

    function Oh(hh) {
      (0, kh.e)("shotDamageToShow", hh);
      const bh = (0, xh.useRef)(hh);
      (0, xh.useLayoutEffect)((() => {
        bh.current = hh
      })), (0, xh.useEffect)((() => (0, Vh.o)((() => {
        bh.current()
      }))), [])
    }
  },
  42824: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(52);
    const Vh = new Set;

    function kh(hh) {
      const bh = new Set(Array.from(hh.touches, (hh => hh.identifier)));
      for (const Bh of Vh) {
        for (const hh of Bh.ids) bh.has(hh) || Bh.ids.delete(hh);
        if (0 === Bh.ids.size) {
          Vh.delete(Bh);
          Bh.pressesOnPointerDown && "touchstart" === hh.type && Array.from(hh.changedTouches).some((hh => hh.target instanceof Node && Bh.element.contains(hh.target))) || Bh.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const vh of ["touchstart", "touchmove"]) window.addEventListener(vh, kh, {
        capture: !0,
        passive: !0
      });

    function Oh(hh) {
      let {
        pressesOnPointerDown: bh = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = (0, xh.useRef)(hh);
      Bh.current = hh;
      const kh = (0, xh.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: bh,
        release: () => {
          Bh.current()
        }
      });
      (0, xh.useEffect)((() => {
        const hh = kh.current;
        return () => {
          Vh.delete(hh), hh.ids.clear()
        }
      }), []);
      const Oh = hh => {
        const bh = kh.current;
        for (const Bh of Array.from(hh.changedTouches)) bh.ids.delete(Bh.identifier);
        0 === bh.ids.size && Vh.delete(bh)
      };
      return {
        onTouchStart: hh => {
          const bh = kh.current;
          bh.element = hh.currentTarget;
          for (const Bh of Array.from(hh.changedTouches)) Bh.target instanceof Node && hh.currentTarget.contains(Bh.target) && bh.ids.add(Bh.identifier);
          bh.ids.size > 0 && Vh.add(bh)
        },
        onTouchEnd: Oh,
        onTouchCancel: Oh
      }
    }
  },
  42848: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Vh,
      i: () => kh
    });
    var xh = Bh(52);

    function Vh(hh) {
      return vh(hh, Zh)
    }

    function kh(hh) {
      return vh(hh, Rh)
    }

    function Oh(hh) {
      return `${Math.floor(hh/60)}:${String(hh%60).padStart(2,"0")}`
    }

    function vh(hh, bh) {
      const [, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        if (0 === hh) return;
        const xh = window.setInterval((() => {
          const xh = bh(hh);
          Bh((bh => (null === bh || void 0 === bh ? void 0 : bh.endsAt) === hh && bh.value === xh ? bh : {
            endsAt: hh,
            value: xh
          }))
        }), 250);
        return () => {
          window.clearInterval(xh)
        }
      }), [hh, bh]), bh(hh)
    }

    function Zh(hh) {
      return (hh - performance.now()) / 1e3
    }

    function Rh(hh) {
      return Math.max(0, Math.ceil(Zh(hh)))
    }
  },
  42921: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2240),
      vh = Bh(1924),
      Zh = Bh(1937),
      Rh = Bh(1835),
      nh = Bh(1364);

    function oh(hh) {
      let {
        label: bh,
        icon: Bh,
        placeholder: Vh,
        onSubmit: oh
      } = hh;
      const Wh = (0, xh.useRef)(null),
        [Th, Hh] = (0, xh.useState)(""),
        [th, fh] = (0, xh.useState)("Enter"),
        [Xh, Kh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        if ("Success" !== th && "Error" !== th) return;
        const hh = setTimeout((() => {
          "Success" === th && Wh.current && (Wh.current.value = "", Hh("")), fh("Enter")
        }), "Success" === th ? 1e3 : 4e3);
        return () => {
          clearTimeout(hh)
        }
      }), [th]);
      const mh = () => {
        const hh = Th.trim();
        "" !== hh && "Enter" === th && (fh("Loading"), oh(hh).then((hh => {
          Wh.current && ("error" in hh ? null === hh.error ? fh("Enter") : (Kh(hh.error), fh("Error")) : fh("Success"))
        })))
      };
      return (0, nh.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: hh => {
          hh.target === Wh.current && "Escape" !== hh.key && hh.stopPropagation()
        },
        children: [(0, nh.jsxs)("div", {
          className: kh()("AddFriendBodyOverlay", `AddFriendBodyOverlay${th}`),
          children: ["Loading" === th && (0, nh.jsx)(Zh.c, {}), "Success" === th && (0, nh.jsx)(Rh.b, {
            name: "check"
          }), "Error" === th && Xh]
        }), (0, nh.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, nh.jsx)(Oh.b, {
            className: "PlayerSearchInput",
            domRef: Wh,
            maxLength: 32,
            placeholderText: Vh,
            ariaLabel: Vh,
            stopPropagation: !1,
            onValueChange: hh => {
              Hh(hh)
            },
            onEnter: mh
          }), (0, nh.jsxs)(vh.c, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== th || "" === Th.trim(),
            onClick: mh,
            children: [(0, nh.jsx)(Rh.b, {
              name: Bh
            }), " ", bh]
          })]
        })]
      })
    }
  },
  42911: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(1364);
    const Rh = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      nh = ["unlisted", "public", "whitelist", "private"];

    function oh(hh) {
      let {
        visibility: bh,
        onPick: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)(), oh = (0, xh.useRef)([]);
      return (0, Zh.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Vh("worldSocial:whoCanJoin"),
        children: nh.map(((hh, xh) => {
          const Oh = hh === bh;
          return (0, Zh.jsxs)("button", {
            ref: hh => {
              oh.current[xh] = hh
            },
            type: "button",
            className: kh()("WorldSocialTile", {
              WorldSocialTileSelected: Oh
            }),
            "aria-pressed": Oh,
            tabIndex: Oh ? 0 : -1,
            onKeyDown: hh => {
              ((hh, bh) => {
                const Bh = "ArrowRight" === hh.key || "ArrowDown" === hh.key ? 1 : "ArrowLeft" === hh.key || "ArrowUp" === hh.key ? -1 : 0;
                var xh;
                0 !== Bh && (hh.preventDefault(), null === (xh = oh.current[(bh + Bh + nh.length) % nh.length]) || void 0 === xh || xh.focus())
              })(hh, xh)
            },
            onClick: () => {
              Bh(hh)
            },
            children: [(0, Zh.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Zh.jsx)(vh.b, {
                name: Rh[hh]
              })
            }), (0, Zh.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Zh.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Vh(`worldSocial:${hh}`)
              }), (0, Zh.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Vh(`worldSocial:${hh}Description`)
              })]
            })]
          }, hh)
        }))
      })
    }
  },
  42916: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(1467),
      Vh = Bh(3860),
      kh = Bh(7290),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        pW: bh,
        children: Bh,
        ...vh
      } = hh;
      const {
        t: Zh
      } = (0, xh.D)();
      return (0, Oh.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          bh.onChange(!bh.on)
        },
        children: (0, Oh.jsx)(Vh.g, {
          ...vh,
          opensProfileCard: !1,
          children: (0, Oh.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: hh => {
              hh.stopPropagation()
            },
            children: [Bh, (0, Oh.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Oh.jsx)(kh.c, {
                checked: bh.on,
                disabled: !1,
                ariaLabel: Zh("worldSocial:letJoin", {
                  playerName: vh.playerSocialPreview.name
                }),
                onChange: hh => {
                  bh.onChange(hh.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42908: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Kh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(2150),
      Zh = Bh(87),
      Rh = Bh(19),
      nh = Bh(1950),
      oh = Bh(6017),
      Wh = Bh(7226),
      Th = Bh(39615),
      Hh = Bh(1924),
      th = Bh(1835),
      fh = Bh(1546),
      Xh = Bh(1364);

    function Kh(hh) {
      let {
        worldCode: bh,
        message: Bh,
        discordInvite: Vh,
        pending: Kh
      } = hh;
      const {
        t: mh
      } = (0, Oh.D)(), {
        isTouchScreen: wh
      } = (0, Rh.m)(["isTouchScreen"]), [lh] = (0, xh.useState)(wh), Ch = Zh.featureFlags.canUseInviteLinks || (0, oh.c)(), ih = (0, Th.j)(Ch && null === Bh), [Yh, Qh] = (0, oh.k)(), Lh = (0, xh.useRef)(null);
      if (null !== Bh) return (0, Xh.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, Xh.jsx)(th.b, {
          name: "lock"
        }), (0, Xh.jsx)("span", {
          children: Bh
        })]
      });
      const ph = Ch ? ih : bh,
        dh = lh && Ch && (0, oh.d)(),
        Ih = hh => {
          null !== ph && (0, oh.g)(ph, {
            useShareSheet: hh,
            shareText: mh("socialBar:worldLinkShareText"),
            onOutcome: hh => {
              if ((0, nh.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== hh || Ch ? hh : "code"
                }), "copied" === hh) Qh();
              else if ("failed" === hh) {
                var bh;
                null === (bh = Lh.current) || void 0 === bh || bh.focus(), vh.f.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, Xh.jsxs)("div", {
        className: kh()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: dh
        }),
        children: [!Ch && (0, Xh.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: mh("worldSocial:worldCode")
        }), (0, Xh.jsx)(fh.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Lh,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== ph && void 0 !== ph ? ph : "",
          "aria-label": mh(Ch ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: hh => {
            hh.currentTarget.select()
          }
        }), (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialCopy",
          disabled: Kh || null === ph,
          onClick: () => {
            Ih(!1)
          },
          children: [(0, Xh.jsx)(th.b, {
            name: Yh ? "check" : "copy"
          }), " ", mh(Yh ? "general:copied" : "general:copy")]
        }), Vh && (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialCopy",
          disabled: Kh,
          onClick: Wh.openDiscordInvite,
          children: [(0, Xh.jsx)(th.b, {
            name: "user-plus"
          }), " ", mh("general:invite")]
        }), dh && (0, Xh.jsxs)(Hh.c, {
          className: "WorldSocialShare",
          disabled: Kh || null === ph,
          onClick: () => {
            Ih(!0)
          },
          children: [(0, Xh.jsx)(th.b, {
            name: "up-from-bracket"
          }), " ", mh("worldSocial:share")]
        })]
      })
    }
  },
  42913: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Th,
      h: () => Wh,
      i: () => oh
    });
    var xh = Bh(391),
      Vh = Bh(1467),
      kh = Bh(2139),
      Oh = Bh(3860),
      vh = Bh(3306),
      Zh = Bh(1924),
      Rh = Bh(42916),
      nh = Bh(1364);

    function oh(hh, bh) {
      var Bh;
      return {
        isError: !1,
        name: hh,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== bh && void 0 !== bh ? bh : {},
        nameColour: null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.nameColour) && void 0 !== Bh ? Bh : xh.b,
        location: {
          status: "offline"
        }
      }
    }

    function Wh(hh) {
      let {
        player: bh,
        isFriend: Bh = !1,
        status: xh,
        showLocation: Zh = void 0 === xh,
        pW: oh,
        onSendFriendRequest: Wh,
        actions: Th,
        zIndex: Hh
      } = hh;
      const {
        t: th
      } = (0, Vh.D)();
      let fh = xh;
      null !== oh && void 0 !== oh && oh.on && (fh = (0, nh.jsxs)(nh.Fragment, {
        children: [null !== xh && void 0 !== xh ? xh : (0, nh.jsx)(vh.c, {
          socialPreview: bh
        }), (0, nh.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", th("worldSocial:canJoin")]
        })]
      }));
      const Xh = {
        playerSocialPreview: bh,
        isFriend: Bh,
        hideFriendBadge: !0,
        onFriendRemoved: Bh ? hh => {
          kh.d.removeFriendFromState(hh)
        } : void 0,
        status: fh,
        showLocation: Zh,
        onSendFriendRequest: Wh,
        zIndex: Hh
      };
      return oh ? (0, nh.jsx)(Rh.d, {
        ...Xh,
        pW: oh,
        children: Th
      }) : (0, nh.jsx)(Oh.g, {
        ...Xh,
        opensProfileCard: !1,
        children: Th || void 0
      })
    }

    function Th(hh) {
      let {
        row: bh,
        pW: Bh,
        canInvite: xh,
        pending: kh,
        invited: Oh,
        onInvite: vh,
        zIndex: Rh
      } = hh;
      const {
        t: oh
      } = (0, Vh.D)(), Th = "online" === bh.place ? Zh.c : Zh.f;
      return (0, nh.jsx)(Wh, {
        player: bh.friend,
        isFriend: !0,
        status: "here" === bh.place ? oh("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        pW: Bh,
        zIndex: Rh,
        actions: xh && (0, nh.jsx)(Th, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: kh || Oh,
          onClick: vh,
          ariaLabel: `${oh("worldSocial:invite")} ${bh.friend.name}`,
          children: oh(Oh ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42899: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      h: () => Zh,
      k: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(3127),
      kh = Bh(2678),
      Oh = Bh(1391),
      vh = Bh(2150);

    function Zh(hh) {
      const bh = {
        lobbyName: hh,
        answer: null,
        response: Vh.e.getSocialSettings(hh)
      };
      return bh.response.then((hh => {
        bh.answer = hh
      })), bh
    }
    const Rh = new Map;

    function nh(hh) {
      Rh.set(hh.lobbyName, hh)
    }
    const oh = new Map;

    function Wh() {
      var hh, bh;
      return null !== (hh = null === (bh = Oh.userContextManager.peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
    }

    function Th(hh) {
      const [bh] = (0, xh.useState)((() => function(hh) {
        var bh;
        const Bh = null !== (bh = Rh.get(hh)) && void 0 !== bh ? bh : null;
        return null !== Bh && void 0 !== Bh && Bh.answer && "error" in Bh.answer ? null : Bh
      }(hh))), [Bh] = (0, xh.useState)((() => function(hh, bh) {
        if (null !== bh && void 0 !== bh && bh.answer && "settings" in bh.answer) return {
          settings: bh.answer.settings,
          cached: !1
        };
        const Bh = function(hh) {
          var bh;
          if (!hh) return null;
          const Bh = "owner" === hh.you.role || "coOwner" === hh.you.role;
          return {
            visibility: hh.visibility,
            canManage: Bh,
            whitelist: Bh ? [...null !== (bh = hh.whitelist) && void 0 !== bh ? bh : []] : []
          }
        }(kh.c.get("lobbyManage"));
        if (Bh) return {
          settings: Bh,
          cached: !1
        };
        const xh = oh.get(hh),
          Vh = Wh(),
          Oh = xh && null !== Vh && xh.account === Vh && !xh.settings.canManage ? xh.settings : null;
        return {
          settings: Oh,
          cached: null !== Oh
        }
      }(hh, bh))), [Oh, Zh] = (0, xh.useState)(Bh.settings), [nh, Th] = (0, xh.useState)(null === Bh.settings || Bh.cached), [Hh, th] = (0, xh.useState)(!0), fh = (0, xh.useRef)(Oh);
      fh.current = Oh;
      const Xh = (0, xh.useRef)(Bh.cached),
        Kh = (0, xh.useRef)(0),
        mh = (0, xh.useRef)(0),
        wh = (0, xh.useRef)(!1),
        lh = (0, xh.useRef)(!0),
        Ch = (0, xh.useCallback)(((bh, Bh) => {
          Xh.current = !1, null !== Bh && Bh === Wh() && oh.set(hh, {
            account: Bh,
            settings: bh
          })
        }), [hh]),
        ih = (0, xh.useCallback)((async bh => {
          const Bh = ++Kh.current,
            xh = Wh(),
            kh = await (null !== bh && void 0 !== bh ? bh : Vh.e.getSocialSettings(hh));
          lh.current && Bh === Kh.current && (th(!1), Th(!1), "error" in kh ? Xh.current && (Xh.current = !1, oh.delete(hh), fh.current = null, Zh(null)) : (Ch(kh.settings, xh), Zh(kh.settings)))
        }), [hh, Ch]),
        Yh = (0, xh.useCallback)((() => {
          th(!0), ih()
        }), [ih]),
        Qh = (0, xh.useCallback)((() => {
          mh.current > 0 ? wh.current = !0 : ih()
        }), [ih]);
      (0, xh.useEffect)((() => (lh.current = !0, Rh.delete(hh), th(!0), ih(null === bh || void 0 === bh ? void 0 : bh.response), () => {
        lh.current = !1
      })), [ih, hh, bh]);
      const Lh = hh => {
        Kh.current++, Xh.current = !1, th(!1), Th(!1), fh.current = hh, Zh(hh)
      };
      return {
        settings: Oh,
        unconfirmed: nh,
        loading: Hh,
        retry: Yh,
        refresh: Qh,
        change: async function(bh, Bh) {
          let {
            quiet: xh = !1,
            onAnswer: kh
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const Oh = fh.current;
          if (null === Oh) return !1;
          const Zh = Wh();
          Lh(Bh(Oh)), mh.current > 0 && (wh.current = !0), mh.current++;
          const Rh = await Vh.e.setSocialSettings(hh, bh);
          mh.current--;
          const nh = !("error" in Rh);
          if (!lh.current) return nh;
          if (null === kh || void 0 === kh || kh(Rh), xh);
          else if ("error" in Rh) vh.f.showMessage({
            translationKey: Rh.error
          });
          else
            for (const hh of Rh.notFound) vh.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: hh
              }
            });
          if (mh.current > 0) return nh;
          const oh = wh.current;
          return wh.current = !1, !oh && "settings" in Rh ? (Ch(Rh.settings, Zh), Lh(Rh.settings)) : (oh || Lh(Oh), ih()), nh
        }
      }
    }
  },
  42905: (hh, bh, Bh) => {
    function xh(hh, bh) {
      const Bh = bh.toLowerCase();
      for (const xh of hh)
        if (xh.toLowerCase() === Bh) return !0;
      return !1
    }

    function Vh(hh, bh, Bh) {
      const Vh = [],
        kh = [],
        Oh = [];
      for (const vh of hh) !vh.isError && vh.name && ("inGame" === vh.location.status && vh.location.inLobbyName === bh || xh(Bh, vh.name) ? kh.push({
        friend: vh,
        place: "here"
      }) : "offline" === vh.location.status ? Oh.push({
        friend: vh,
        place: "offline"
      }) : Vh.push({
        friend: vh,
        place: "online"
      }));
      return [...Vh, ...kh, ...Oh]
    }

    function kh(hh, bh, Bh) {
      const Vh = [],
        kh = hh.flatMap((hh => "here" === hh.place ? [hh.friend.name] : []));
      for (const Oh of [...kh, ...bh]) xh(Vh, Oh) || xh(Bh, Oh) || Vh.push(Oh);
      return Vh
    }

    function Oh(hh, bh) {
      return null === hh || void 0 === hh || !hh.canManage || xh(hh.whitelist, bh) ? "none" : "whitelist" === hh.visibility ? "required" : "quiet"
    }

    function vh(hh) {
      if (null === hh) return !0;
      const {
        visibility: bh
      } = hh;
      return "public" === bh || "unlisted" === bh || "whitelist" === bh && hh.canManage
    }

    function Zh(hh, bh, Bh) {
      if (Bh) {
        const Bh = bh.filter((bh => !xh(hh.whitelist, bh)));
        return {
          ...hh,
          whitelist: [...hh.whitelist, ...Bh]
        }
      }
      return {
        ...hh,
        whitelist: hh.whitelist.filter((hh => !xh(bh, hh)))
      }
    }

    function Rh(hh, bh) {
      const Bh = [];
      for (let xh = 0; xh < hh.length; xh += bh) Bh.push(hh.slice(xh, xh + bh));
      return Bh
    }
    Bh.d(bh, {
      c: () => vh,
      g: () => kh,
      j: () => Vh,
      l: () => xh,
      n: () => Rh,
      o: () => Oh,
      q: () => Zh
    })
  },
  42832: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      i: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(1910);
    const Oh = "crouchKeyHint";

    function vh(hh) {
      Vh.i.OW(Oh, hh)
    }

    function Zh() {
      const [hh, bh] = (0, xh.useState)(!1), Bh = (0, xh.useRef)(null);
      return (0, kh.h)("crouchKeyHint", (hh => {
        null !== Bh.current && clearTimeout(Bh.current), bh(hh > 0), Bh.current = hh > 0 ? setTimeout((() => {
          bh(!1)
        }), hh) : null
      })), (0, xh.useEffect)((() => () => {
        null !== Bh.current && clearTimeout(Bh.current)
      }), []), hh
    }
  },
  43135: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      e: () => Oh,
      f: () => Wh,
      j: () => nh,
      n: () => Rh,
      r: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(913);
    const kh = {
      frame: hh => {
        const bh = requestAnimationFrame((() => {
          hh()
        }));
        return () => {
          cancelAnimationFrame(bh)
        }
      },
      afterFrame: hh => {
        const bh = setTimeout(hh, 0);
        return () => {
          clearTimeout(bh)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Oh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh.h,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = hh, this.page = bh, this.onHiddenMount = Bh, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (hh(), () => {}) : (bh ? this.waiting.unshift(hh) : this.waiting.push(hh), this.schedule(), () => {
          const bh = this.waiting.indexOf(hh);
          bh >= 0 && (this.waiting.splice(bh, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(hh) {
        this.finishing = !0, this.allMounted.length = 0;
        const bh = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? hh() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(bh))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? bh() : this.page.afterFrame(bh)
      }
      whenAllMounted(hh) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (hh(), () => {}) : (this.allMounted.push(hh), () => {
          const bh = this.allMounted.indexOf(hh);
          bh >= 0 && this.allMounted.splice(bh, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const bh = performance.now();
        for (; this.waiting.length > 0 && hh() && (this.mountNext(), !(performance.now() - bh >= 30)););
      }
      mountWhile(hh) {
        for (; this.waiting.length > 0 && hh();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((hh => {
          this.cancelIdle = null, this.mountForTask((() => hh.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const hh = this.waiting.shift(),
          bh = !this.shown,
          Bh = performance.now();
        try {
          hh()
        } finally {
          bh && this.onHiddenMount(performance.now() - Bh), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const hh of this.allMounted.splice(0)) hh()
        }
      }
      stop() {
        var hh, bh, Bh;
        null === (hh = this.cancelIdle) || void 0 === hh || hh.call(this), this.cancelIdle = null, null === (bh = this.cancelFrame) || void 0 === bh || bh.call(this), this.cancelFrame = null, null === (Bh = this.cancelAfterFrame) || void 0 === Bh || Bh.call(this), this.cancelAfterFrame = null
      }
    }
    let vh = null;

    function Zh(hh) {
      return vh = hh, () => {
        vh === hh && (vh = null)
      }
    }

    function Rh() {
      var hh;
      null === (hh = vh) || void 0 === hh || hh.hurry()
    }

    function nh(hh) {
      null !== vh ? vh.finish(hh) : hh()
    }
    const oh = (0, xh.createContext)(null);

    function Wh(hh) {
      let {
        children: bh,
        first: Bh = !1
      } = hh;
      const Vh = (0, xh.useContext)(oh),
        [kh, Oh] = (0, xh.useState)(null === Vh);
      return (0, xh.useEffect)((() => {
        if (!kh && null !== Vh) return Vh.request((() => {
          Oh(!0)
        }), Bh)
      }), [Bh, kh, Vh]), kh ? (0, xh.createElement)(xh.Fragment, null, bh) : null
    }
  },
  43155: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(4869);

    function kh() {
      const hh = (0, Vh.h)("lobbyLeaderboardInfo");
      return (0, xh.useMemo)((() => function(hh) {
        if (null === hh) return null;
        const bh = Object.entries(hh),
          Bh = bh.filter((hh => {
            let [, bh] = hh;
            return void 0 !== bh
          }));
        if (Bh.length === bh.length) return hh;
        const xh = Object.fromEntries(Bh),
          Vh = Object.keys(hh).filter((hh => !Object.hasOwn(xh, hh)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vh.join(", ")}`), xh
      }(hh)), [hh])
    }
  },
  42846: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(101),
      Vh = Bh(19),
      kh = Bh(2706),
      Oh = Bh(1738),
      vh = Bh(1974);

    function Zh() {
      const hh = (0, vh.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: bh,
          review: Bh
        } = (0, kh.m)("connectedGame");
      return () => {
        Bh ? (0, vh.navigateToHomePage)() : (0, Oh.bb)((() => {
          (0, Vh.l)("inGameReplay"), hh((0, xh.d)(bh))
        }), "video_start")
      }
    }
  },
  42879: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    const xh = [{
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

    function Vh(hh, bh, Bh) {
      const Vh = Math.abs(hh - bh),
        kh = Date.now() - Bh;
      for (const Oh of xh)
        if (hh < Oh.maxDist) return Vh >= Oh.hardUpdateDist || kh > Oh.timeBetweenSoftChecks && Vh >= Oh.softUpdateDist;
      return !1
    }
  },
  43123: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      c: () => Wh
    });
    var xh = Bh(419),
      Vh = Bh(34),
      kh = Bh(10688);
    const Oh = "replayFileKeptForReload",
      vh = "replayFileKeptForReloadAt",
      Zh = "replayFileKeptForReloadTab",
      Rh = 3e5,
      nh = 5e3;
    async function oh(hh, bh) {
      const Bh = Date.now(),
        kh = {
          at: Bh,
          bytes: hh,
          source: bh
        },
        Rh = await Promise.race([(async () => await Vh.c.setItem(vh, Bh) && Vh.c.setItem(Oh, kh))(), (0, xh.P)(nh).then((() => !1))]);
      Rh || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const oh = {
        at: Bh,
        ZW: Rh
      };
      Vh.g.setItem(Zh, oh)
    }
    async function Wh() {
      var hh;
      const bh = Vh.g.getItem(Zh);
      null !== bh && Vh.g.removeItem(Zh);
      const Bh = Date.now(),
        xh = await Vh.c.getItem(vh),
        nh = null !== bh && Bh - bh.at <= Rh,
        oh = null !== bh && xh === bh.at;
      let Wh = null;
      if (null !== xh && (oh || ("number" !== typeof xh || Bh - xh > Rh)) && (Wh = nh && oh && bh.ZW ? await Vh.c.getItem(Oh) : null, await Promise.all([Vh.c.removeItem(vh), Vh.c.removeItem(Oh)])), !nh) return null;
      if ((null === (hh = Wh) || void 0 === hh ? void 0 : hh.at) !== bh.at) throw new Error(kh.d.replayNotKept.text);
      return {
        bytes: Wh.bytes,
        source: Wh.source
      }
    }
  },
  43117: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      d: () => kh,
      h: () => Vh
    });
    const xh = [9];

    function Vh(hh) {
      return xh.includes(hh)
    }

    function kh(hh) {
      return null !== hh && hh >= 3 && hh < xh[0]
    }
  },
  43110: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh,
      i: () => Vh
    });
    const xh = [.25, .5, 1, 2, 4, 8, 16];

    function Vh(hh, bh) {
      const Bh = xh;
      let Vh = Bh.indexOf(hh);
      return -1 === Vh && (Vh = Bh.findIndex((bh => bh >= hh)), -1 === Vh && (Vh = Bh.length - 1)), "up" === bh ? Bh[Math.min(Vh + 1, Bh.length - 1)] : Bh[Math.max(Vh - 1, 0)]
    }

    function kh(hh) {
      return hh <= xh[0]
    }

    function Oh(hh) {
      return hh >= xh[xh.length - 1]
    }
  },
  42768: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      f: () => Hh,
      h: () => kh,
      k: () => fh,
      n: () => vh,
      q: () => Wh,
      s: () => Zh,
      u: () => Xh,
      v: () => Rh,
      z: () => Th
    });
    var xh = Bh(23),
      Vh = Bh(1748);
    const kh = "clientGameKillfeedChanged";
    let Oh = null;

    function vh() {
      return (0, Vh.e)() ? null : Oh
    }

    function Zh() {
      xh.i.OW(kh)
    }

    function Rh(hh) {
      return Oh = hh, Zh(), () => {
        Oh === hh && (Oh = null, Zh())
      }
    }
    const nh = "clientGameBesideCornerChanged";
    let oh = !1;

    function Wh() {
      return !(0, Vh.e)() && oh
    }

    function Th() {
      return oh = !0, xh.i.OW(nh), () => {
        oh = !1, xh.i.OW(nh)
      }
    }
    const Hh = "clientGameHeldItemLabelChanged";
    let th = null;

    function fh() {
      return (0, Vh.e)() ? null : th
    }

    function Xh(hh) {
      return th = hh, xh.i.OW(Hh), () => {
        th === hh && (th = null, xh.i.OW(Hh))
      }
    }
  },
  42716: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      f: () => Zh,
      h: () => Rh
    });
    let xh = 0;
    const Vh = new Set;

    function kh() {
      for (const hh of [...Vh]) hh()
    }

    function Oh(hh) {
      let bh = !0;
      xh++, 1 === xh && kh();
      const Bh = () => {
        bh && (bh = !1, null === hh || void 0 === hh || hh.removeEventListener("abort", Bh), xh--, 0 === xh && kh())
      };
      return null !== hh && void 0 !== hh && hh.aborted ? Bh() : null === hh || void 0 === hh || hh.addEventListener("abort", Bh, {
        once: !0
      }), Bh
    }

    function vh(hh, bh) {
      const Bh = Oh(bh);
      return hh.then(Bh, Bh), hh
    }

    function Zh() {
      return xh > 0
    }

    function Rh(hh) {
      return Vh.add(hh), () => {
        Vh.delete(hh)
      }
    }
  },
  39489: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      soundManager: () => Xh,
      soundVolumes: () => th
    });
    var xh = Bh(14148),
      Vh = Bh(8465),
      kh = Bh(14134),
      Oh = Bh(39497),
      vh = Bh(39514),
      Zh = Bh(23),
      Rh = Bh(19),
      nh = Bh(39501),
      oh = Bh(14156),
      Wh = Bh(14162),
      Th = Bh(14142),
      Hh = Bh(39509);
    const th = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class fh {
      constructor(hh, bh) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
          src: [...(0, xh.r)(hh).src],
          pool: 15
        }), "sound")
      }
      play() {
        const hh = this._howl.play(kh.c);
        (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
        const bh = {
          stop: () => {
            var Bh;
            return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
          },
          fade: (Bh, xh, Vh) => {
            var kh;
            return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
          },
          rate: Bh => {
            var xh;
            return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
          },
          setRelativeVolume: Bh => {
            if (Bh > 1) throw new Error("Volume should be <= 1");
            const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
              Vh = this.liveHowl();
            return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
          }
        };
        return bh
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kh.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(hh) {
        this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
      }
    }
    const Xh = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
          for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
        }))
      }
      play(hh, bh) {
        const Bh = this.loadSound(this.stereoSounds, hh).play();
        return Bh.setRelativeVolume(bh), Bh
      }
      preload(hh) {
        const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
        if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
        for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
      }
      preloadAtIdle(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
        const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
        for (const Vh of Bh) this.idlePreloads.add(Vh);
        const xh = this.idlePreloadGeneration;
        (0, oh.e)(Bh, {
          ...bh,
          Zh: () => xh !== this.idlePreloadGeneration,
          fetchFile: hh => {
            this.idlePreloads.delete(hh);
            try {
              return this.preload(hh), Promise.resolve()
            } catch (bh) {
              return Promise.reject(bh)
            }
          }
        })
      }
      loadSound(hh, bh) {
        const Bh = hh[bh];
        if (Bh) return Bh;
        const Vh = this.makeSound(hh, bh);
        for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
          var kh;
          hh[Oh] || this.makeSound(hh, Oh)
        }
        return Vh
      }
      makeSound(hh, bh) {
        (0, Th.e)(bh);
        const Bh = new fh(bh, Rh.d.get("soundVolume"));
        return hh[bh] = Bh, Bh
      }
      freeSoundsAfterGame() {
        (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
      }
    }
  },
  42092: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Ch,
      e: () => ph,
      g: () => dh,
      j: () => Ih
    });
    var xh = Bh(42101),
      Vh = Bh(11265),
      kh = Bh(11342),
      Oh = Bh(42104),
      vh = Bh(42113),
      Zh = Bh(42117),
      Rh = Bh(11720),
      nh = Bh(11869),
      oh = Bh(42125),
      Wh = Bh(12096),
      Th = Bh(11111),
      Hh = Bh(12391),
      th = Bh(42134),
      fh = Bh(42143),
      Xh = Bh(12419),
      Kh = Bh(42149),
      mh = Bh(42153),
      wh = Bh(133);
    const lh = {
        redTeam: kh.f,
        blueTeam: fh.d,
        greenTeam: mh.i,
        yellowTeam: Xh.i,
        cyanTeam: Zh.e,
        whiteTeam: Th.faPlus,
        pinkTeam: nh.d,
        grayTeam: oh.d,
        blackTeam: th.g,
        orangeTeam: Kh.d,
        lilacTeam: Oh.f,
        purpleTeam: Wh.f,
        magentaTeam: vh.h,
        brownTeam: xh.e,
        limeTeam: Vh.faBolt,
        lightGrayTeam: Rh.f,
        lightBlueTeam: Hh.g
      },
      Ch = Object.fromEntries(Object.values(lh).map((hh => [ih(hh), hh])));

    function ih(hh) {
      return `team-${hh.iconName}`
    }
    const Yh = new Map;
    for (const [Jh, Sh] of Object.entries(lh)) {
      const hh = ih(Sh),
        bh = wh.q[Jh];
      bh && Yh.set(bh.toLowerCase(), {
        icon: hh,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Qh = !1;
    const Lh = new Set;

    function ph(hh) {
      if (hh !== Qh) {
        Qh = hh;
        for (const hh of Lh) hh()
      }
    }

    function dh(hh) {
      var bh;
      return "string" === typeof hh && Qh && null !== (bh = Yh.get(hh.toLowerCase())) && void 0 !== bh ? bh : null
    }

    function Ih(hh) {
      return Lh.add(hh), () => {
        Lh.delete(hh)
      }
    }
  },
  42939: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(42221);
    let Vh = null;

    function kh(hh) {
      Vh = hh
    }

    function Oh() {
      const hh = Vh;
      if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
      if ((0, xh.h)(hh)) return !1;
      try {
        return hh.Wy()
      } catch (bh) {
        return (0, xh.l)(hh, bh), !1
      }
    }
  },
  42027: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => ph,
      B: () => Ch,
      F: () => Yh,
      c: () => Sh,
      g: () => mh,
      j: () => Jh,
      l: () => Qh,
      n: () => lh,
      q: () => ih,
      s: () => wh,
      t: () => ah,
      w: () => Lh
    });
    var xh = Bh(7639);
    const Vh = 30,
      kh = 4,
      Oh = 10,
      vh = 5,
      Zh = 3;
    let Rh = 0,
      nh = [],
      oh = !1,
      Wh = !1,
      Th = null,
      Hh = !1,
      th = Number.NEGATIVE_INFINITY,
      fh = [],
      Xh = [],
      Kh = [];

    function mh() {
      0 === Rh && (oh = !1, Wh = !1, Th = null, Hh = !1), Rh++;
      let hh = !1;
      return () => {
        hh || (hh = !0, Rh--)
      }
    }

    function wh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh,
        Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Rh + nh.length === 0 && (oh = !1);
      const xh = {
        fps: bh,
        costAware: null !== (hh = Bh.costAware) && void 0 !== hh && hh
      };
      return xh.costAware && !nh.some(dh) && (Xh = []), nh.push(xh), () => {
        const hh = nh.indexOf(xh);
        hh >= 0 && nh.splice(hh, 1)
      }
    }

    function lh(hh) {
      hh && !Wh && (Wh = !0, Th = performance.now())
    }

    function Ch() {
      return Th
    }

    function ih(hh) {
      Hh = hh
    }

    function Yh() {
      return Hh
    }

    function Qh(hh) {
      oh = hh
    }

    function Lh() {
      return Rh > 0
    }

    function ph(hh) {
      if ((0, xh.c)(hh), Rh + nh.length > 0) {
        const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
        if (oh || hh - th < function(hh, bh) {
            return Math.max(1e3 / hh, Oh * bh)
          }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
      }
      return th = hh, !0
    }

    function dh(hh) {
      return hh.costAware
    }

    function Ih() {
      return 0 === Rh && nh.length > 0 && nh.every(dh)
    }

    function Jh() {
      const hh = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
    }

    function Sh(hh) {
      return fh.push(hh), () => {
        fh = fh.filter((bh => bh !== hh))
      }
    }

    function ah(hh) {
      Ih() && (Xh.push(hh), Xh.length > vh && Xh.shift());
      for (const xh of Kh) xh.draws++, xh.costMs += hh, xh.maxMs = Math.max(xh.maxMs, hh);
      if (0 === fh.length) return;
      const bh = fh;
      fh = [];
      for (const xh of bh) try {
        xh()
      } catch (Bh) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bh)
      }
    }
  },
  43093: (hh, bh, Bh) => {
    function xh(hh) {
      return hh.includes("Leaf Bed")
    }

    function Vh(hh) {
      return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
    }

    function kh(hh) {
      return hh.includes(" Strongbed")
    }

    function Oh(hh) {
      return xh(hh) || Vh(hh) || kh(hh)
    }
    Bh.d(bh, {
      c: () => Oh,
      g: () => xh,
      k: () => kh,
      n: () => Vh
    })
  },
  43091: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(43093),
      Vh = Bh(10287);
    let kh = null;

    function Oh() {
      if (null !== kh) return kh;
      const hh = [],
        bh = [],
        Bh = [],
        Oh = [];
      for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
      return kh = {
        leafBeds: hh,
        woolBeds: bh,
        strongBeds: Bh,
        beds: [...hh, ...bh, ...Bh],
        bedHeads: Oh
      }, kh
    }
    const vh = {
      get leafBeds() {
        return Oh().leafBeds
      },
      get woolBeds() {
        return Oh().woolBeds
      },
      get strongBeds() {
        return Oh().strongBeds
      },
      get beds() {
        return Oh().beds
      },
      get bedHeads() {
        return Oh().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14835: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22944: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24936: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24940: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24948: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24954: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24957: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);