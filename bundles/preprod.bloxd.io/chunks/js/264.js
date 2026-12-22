export const id = 264;
export const ids = [264, 275];
export const modules = {
  42671: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => lk,
      e: () => Pk,
      g: () => Rk,
      h: () => gk,
      l: () => Ck
    });
    var Qk = Gk(68),
      hk = Gk(87),
      ck = Gk(4002),
      xk = Gk(42205),
      Hk = Gk(12902),
      Jk = Gk(2579),
      dk = Gk(4965),
      Zk = Gk(1612),
      jk = Gk(19),
      Mk = Gk(439),
      nk = Gk(1307),
      ek = Gk(1905),
      Xk = Gk(12910),
      Uk = (Gk(42191), Gk(1322));
    const gk = Object.entries(ck.g),
      lk = 3e4;

    function pk() {
      return null === Jk.gameBridge.untilState("players") ? Jk.gameBridge.latest("players") : null
    }

    function qk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pk();
      if ("all" === kk || Jk.gameBridge.latest("connectedGame").replay) return gk.map((kk => {
        let [mk] = kk;
        return mk
      }));
      if (null === mk) return [];
      const Gk = new Set;
      for (const ck of mk.ids) {
        var Qk, hk;
        Gk.add(null === (Qk = mk.byId[ck]) || void 0 === Qk || null === (hk = Qk.cosmetics) || void 0 === hk ? void 0 : hk.profileEffect)
      }
      return gk.flatMap((kk => {
        let [mk] = kk;
        return Gk.has(mk) ? [mk] : []
      }))
    }

    function Ck(kk) {
      var mk;
      const Gk = pk(),
        Qk = qk(kk, Gk).filter((kk => !(0, dk.l)((0, dk.d)(kk)))),
        hk = null === Gk ? void 0 : function(kk) {
          var mk, Gk, Qk;
          return null === kk.localId ? void 0 : null !== (mk = null === (Gk = kk.byId[kk.localId]) || void 0 === Gk || null === (Qk = Gk.cosmetics) || void 0 === Qk ? void 0 : Qk.profileEffect) && void 0 !== mk ? mk : void 0
        }(Gk),
        ck = null !== (mk = Qk.find((kk => kk === hk))) && void 0 !== mk ? mk : Qk[0];
      return void 0 === ck ? void 0 : gk.findIndex((kk => {
        let [mk] = kk;
        return mk === ck
      }))
    }

    function Rk() {
      const [kk, mk] = (0, Qk.useState)(null), Gk = (0, Qk.useRef)((() => {})), hk = (0, Hk.i)("chat effect", (kk => {
        const Qk = "all" === (0, Zk.q)("chatWarm") ? "all" : "present",
          hk = (0, Hk.f)(Object.values(xk.d), lk, {
            lowPriority: !0
          });
        let ck = "drew",
          Jk = null,
          ek = !1,
          Uk = !1,
          pk = !1,
          Rk = !1,
          Pk = !1;
        const Lk = () => {
            var kk;
            if (Rk) return;
            Rk = !0;
            const mk = Pk ? ck : 0 === qk(Qk).length ? "found no effect worn" : "drew in the join's waits";
            (0, Xk.I)("chat effect", mk, performance.now() - (null !== (kk = Jk) && void 0 !== kk ? kk : performance.now()))
          },
          ik = () => {
            pk = !1, Lk()
          },
          Ik = () => {
            const kk = Ck(Qk);
            if (void 0 !== kk) return {
              index: kk,
              why: "worn"
            };
            const mk = function() {
              const kk = (0, nk.t)(jk.b.get("menuStack"));
              return kk === Mk.p.CUSTOMISATION || kk === Mk.p.COSMETIC_SHOP || kk === Mk.p.SEASON_PASS
            }() ? function() {
              const kk = gk.findIndex((kk => {
                let [mk] = kk;
                return !(0, dk.l)((0, dk.d)(mk)) && !(0, dk.l)((0, dk.g)(mk))
              }));
              return -1 === kk ? void 0 : kk
            }() : void 0;
            return void 0 === mk ? void 0 : {
              index: mk,
              why: "menu"
            }
          },
          Tk = () => {
            void 0 !== Ik() ? (pk = !0, kk.whenIdle((Gk => {
              const Qk = Ik();
              if (void 0 === Qk) return Gk(), void ik();
              const {
                index: hk,
                why: ck
              } = Qk;
              "menu" === ck && Lk();
              const xk = gk[hk][0],
                Hk = performance.now();
              mk(hk);
              const Jk = (0, dk.n)((0, dk.d)(xk));
              kk.afterFrames((() => {
                mk(null), Jk(), Gk(), Pk = !0, Rk && (0, Xk.b)(xk, performance.now() - Hk, ck), Tk()
              }))
            }))) : ik()
          };
        Gk.current = () => {
          !Uk || pk || kk.over() || kk.paused() || Tk()
        }, kk.whenShown((() => {
          pk = !1, Uk = !1, mk(null), Jk ??= performance.now(), hk.then((mk => {
            kk.over() || kk.paused() || Uk || (ek || (ek = !0, ck = "decoded" === mk ? "drew" : "drew, its pictures timed out", (0, Xk.d)(Qk, qk("present"))), Uk = !0, Gk.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, Qk.useEffect)((() => Jk.gameBridge.subscribe("players", (() => {
        Gk.current()
      }))), []), (0, ek.h)("appManagerUpdated|menuStack", (() => {
        Gk.current()
      })), hk && null !== kk ? (0, Uk.jsx)(Pk, {
        index: kk
      }) : null
    }

    function Pk(kk) {
      let {
        index: mk
      } = kk;
      const Gk = gk[mk];
      if (void 0 === Gk) return null;
      const [, Qk] = Gk;
      return (0, hk.createPortal)((0, Uk.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, Uk.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, Uk.jsx)(Qk, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, Uk.jsx)("div", {
            className: "TextFromServer",
            children: (0, Uk.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42128: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => vk,
      i: () => ik,
      m: () => Ik,
      n: () => Pk,
      q: () => Lk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(5009),
      Hk = Gk(439),
      Jk = Gk(4249),
      dk = Gk(6438),
      Zk = Gk(27),
      jk = Gk(2600),
      Mk = Gk(39),
      nk = Gk(2629),
      ek = Gk(19),
      Xk = Gk(2556),
      Uk = Gk(1830),
      gk = Gk(12936),
      lk = Gk(2571),
      pk = Gk(1424),
      qk = Gk(42135),
      Ck = Gk(1322);
    const Rk = 7e3;

    function Pk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: mk
      } = (0, ek.o)(["loadingOverlayVisible", "menuStack"]), Gk = (0, dk.f)();
      return kk || mk.length > 0 || Gk
    }

    function Lk(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk;
      const ck = (0, Qk.useRef)({
        card: kk,
        ms: 0
      });
      (0, Qk.useEffect)((() => {
        if (mk || null === kk) return;
        ck.current.card !== kk && (ck.current = {
          card: kk,
          ms: 0
        });
        const Gk = ck.current,
          Qk = performance.now(),
          xk = setTimeout((() => {
            hk.current()
          }), Rk - Gk.ms);
        return () => {
          clearTimeout(xk), Gk.ms += performance.now() - Qk
        }
      }), [mk, kk])
    }
    const ik = (0, Qk.memo)((function() {
      const {
        isTouchScreen: kk
      } = (0, ek.o)(["isTouchScreen"]), mk = (0, Uk.s)();
      (0, xk.d)();
      const Gk = (0, Jk.n)("showBasicMovementControls"),
        [hk, dk] = (0, Qk.useState)("movement"),
        jk = "movement" === hk,
        nk = mk && !1 !== Gk;
      (0, Qk.useEffect)((() => {
        "padActions" !== hk || nk || dk("done")
      }), [hk, nk]);
      const Xk = Pk();
      Lk("done" === hk ? null : hk, Xk, (() => {
        dk("movement" === hk && (0, Uk.j)() ? "padActions" : "done")
      }));
      const gk = Mk.j.getItem(Hk.fc) > 2,
        lk = (!kk || mk) && jk && !1 !== Gk,
        pk = "padActions" === hk && nk,
        Rk = (0, Qk.useRef)(null);
      (0, qk.g)(!gk && !Xk && lk, Rk), (0, qk.g)(!gk && !Xk && pk);
      const ik = !gk && lk;
      return (0, Qk.useEffect)((() => {
        ik && !Xk && Zk.l.Ij("controlsTutorialShown", "movement")
      }), [ik, Xk]), gk ? (0, Ck.jsx)(Sk, {
        showingMovementControls: !1
      }) : (0, Ck.jsxs)(Ck.Fragment, {
        children: [lk ? (0, Ck.jsxs)("div", {
          ref: Rk,
          className: ck()("ControlsTutorialDiv", {
            Covered: Xk
          }),
          children: [(0, Ck.jsx)(Ik, {}), (0, Ck.jsx)(vk, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Ck.jsx)(vk, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pk && (0, Ck.jsx)(Tk, {
          covered: Xk
        }), (0, Ck.jsx)(Sk, {
          showingMovementControls: "done" !== hk
        })]
      })
    }));

    function Ik() {
      const kk = (0, Uk.s)();
      return (0, Ck.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ck.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), kk && (0, Ck.jsx)(Xk.c, {
          noaAction: "forward"
        }), !kk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Ck.jsx)(Xk.c, {
              noaAction: "forward"
            })
          }), (0, Ck.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Ck.jsx)(Xk.c, {
              noaAction: "left"
            }), (0, Ck.jsx)(Xk.c, {
              noaAction: "backward"
            }), (0, Ck.jsx)(Xk.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Tk(kk) {
      let {
        covered: mk
      } = kk;
      const {
        t: Gk
      } = (0, pk.F)(), Qk = (0, Jk.n)("useInventory");
      return (0, Ck.jsxs)("div", {
        className: ck()("ControlsTutorialDiv", {
          Covered: mk
        }),
        children: [(0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Qk && (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Ck.jsx)(vk, {
          header: Gk("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function vk(kk) {
      let {
        header: mk,
        noaAction: Gk
      } = kk;
      return (0, Ck.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Ck.jsx)("div", {
          className: "KeyHeader",
          children: mk
        }), (0, Ck.jsx)(Xk.c, {
          noaAction: Gk
        })]
      })
    }

    function Sk(kk) {
      let {
        showingMovementControls: mk
      } = kk;
      const {
        isTouchScreen: Gk
      } = (0, ek.o)(["isTouchScreen"]), hk = (0, Uk.s)(), ck = (0, lk.d)("OpenShop"), [xk, Hk] = (0, Qk.useState)(!1), dk = `SeenShopControls|${(0,nk.j)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Xk = () => (!(0, Uk.j)() || null !== (0, gk.d)("OpenShop")) && !Mk.j.getItem(dk) && jk.c.get("shopInfo") && !mk, pk = () => (Hk(!0), Mk.j.setItem(dk, !0), (0, Uk.j)() || Zk.l.Ij("showShopTouchTutorial"), setTimeout((() => {
        Hk(!1)
      }), 7e3));
      (0, Qk.useEffect)((() => {
        let kk;
        const mk = Zk.l.subscribe("showShopTutorial", (() => {
          Xk() && (kk = pk())
        }));
        return () => {
          clearTimeout(kk), Zk.l.unsubscribe(mk)
        }
      }), [mk]);
      const qk = (0, Qk.useRef)();
      return (0, Jk.k)("currencyAmounts", (kk => {
        if (Xk()) {
          let Gk = !1;
          const Qk = jk.c.get("shopInfo");
          for (const hk in Qk) {
            for (const ck in Qk[hk].items) {
              var mk;
              const xk = Qk[hk].items[ck];
              if (void 0 !== xk.currency && kk[xk.currency] && xk.cost <= kk[xk.currency].amount && (null === (mk = xk.hidden) || void 0 === mk || !mk)) {
                Gk = !0;
                break
              }
            }
            if (Gk) break
          }
          Gk && (qk.current = pk())
        }
      })), (0, Qk.useEffect)((() => () => {
        clearTimeout(qk.current)
      }), [mk]), !xk || hk && !ck ? null : (0, Ck.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Gk && !hk ? null : (0, Ck.jsx)(vk, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42205: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ik,
      h: () => Ik
    });
    var Qk = Gk(68);
    const hk = Gk.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      ck = Gk.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      xk = Gk.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      Hk = Gk.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      Jk = Gk.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      dk = Gk.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      Zk = Gk.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      jk = Gk.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      Mk = Gk.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      nk = Gk.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      ek = Gk.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      Xk = Gk.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      Uk = Gk.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      gk = Gk.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      lk = Gk.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      pk = Gk.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      qk = Gk.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      Ck = Gk.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      Rk = Gk.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var Pk = Gk(3252),
      Lk = Gk(2098);
    const ik = {
      "aurora-cyan": hk,
      "aurora-green": ck,
      "aurora-ridge": xk,
      "aurora-violet": Hk,
      "bee-comb": Jk,
      "candy-cane": dk,
      "halloween-bat-body": Zk,
      "halloween-bat-wing": jk,
      "halloween-bat-wing-right": Mk,
      "halloween-hills-far": nk,
      "halloween-hills-near": ek,
      "halloween-manor": Xk,
      "halloween-manor-windows": Uk,
      "halloween-tree": gk,
      "jingle-bell": lk,
      "jingle-bow": pk,
      "jingle-garland": qk,
      "jingle-mistletoe": Ck,
      "snowflakes-crystal": Rk
    };

    function Ik() {
      (0, Qk.useEffect)((() => {
        (0, Lk.e)((() => {
          for (const kk of Object.values(ik))(0, Pk.i)(kk)
        }))
      }), [])
    }
  },
  42120: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Wg
    });
    Gk(42118);
    var Qk = Gk(2439),
      hk = Gk(1935),
      ck = Gk(68),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(42122),
      dk = Gk(1905),
      Zk = Gk(2548),
      jk = Gk(1322);

    function Mk() {
      const kk = 2e3,
        [mk, Gk] = (0, ck.useState)(null),
        [Qk, hk] = (0, ck.useState)(null),
        xk = (0, ck.useRef)(null);
      (0, dk.h)("showBottomMessage", (mk => {
        let {
          message: Gk,
          timeoutLength: Qk = kk,
          type: ck,
          raised: Hk
        } = mk;
        hk({
          message: Gk,
          type: ck,
          raised: Hk
        }), clearTimeout(xk.current), xk.current = setTimeout((() => {
          hk(null)
        }), Qk)
      })), (0, dk.h)("hideBottomMessage", (kk => {
        hk((mk => (null === mk || void 0 === mk ? void 0 : mk.message) === kk ? null : mk))
      })), (0, dk.h)("showPermanentBottomMessage", (kk => {
        Gk(kk)
      })), (0, ck.useEffect)((() => ((0, Jk.d)((() => {
        Gk(null)
      })), () => {
        clearTimeout(xk.current)
      })), []);
      const Mk = Qk || mk;
      return Mk ? (0, jk.jsx)("div", {
        className: Hk()("BottomScreenMessage", Mk.type, {
          Raised: Mk.raised
        }),
        children: (0, jk.jsx)(Zk.d, {
          text: Mk.message
        })
      }) : null
    }
    var nk = Gk(27),
      ek = Gk(2579),
      Xk = Gk(1976),
      Uk = Gk(4252);

    function gk() {
      let kk;
      const mk = () => {
          clearTimeout(kk), kk = setTimeout((() => {
            ek.gameBridge.latest("connectedGame").replay || (nk.l.Ij("kickedForAfk"), ek.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Xk.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Gk = () => {
          clearTimeout(kk)
        };
      return window.addEventListener("focus", Gk), window.addEventListener("blur", mk), () => {
        window.removeEventListener("blur", mk), window.removeEventListener("focus", Gk), clearTimeout(kk)
      }
    }
    var lk = Gk(42128),
      pk = Gk(19),
      qk = Gk(4249),
      Ck = Gk(39),
      Rk = Gk(1424);
    const Pk = "SeenSurvivalTouchArm";

    function Lk() {
      return (0, jk.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, jk.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const ik = (0, ck.memo)((function() {
      const {
        t: kk
      } = (0, Rk.F)(), mk = (0, lk.n)(), [Gk, Qk] = (0, ck.useState)((() => !Ck.j.getItem(Pk))), hk = (0, ck.useRef)(0);
      if ((0, ck.useEffect)((() => {
          if (!Gk || mk) return;
          Ck.j.setItem(Pk, !0);
          const kk = performance.now(),
            ck = setTimeout((() => {
              Qk(!1)
            }), 9e3 - hk.current);
          return () => {
            clearTimeout(ck), hk.current += performance.now() - kk
          }
        }), [Gk, mk]), !Gk) return null;
      const xk = [
        ["Stick", kk("controls:touchCardMove")],
        ["Swipe", kk("controls:touchCardLook")],
        ["Hold", kk("controls:touchCardBreak")],
        ["Jump", kk("controls:touchCardJump")]
      ];
      return (0, jk.jsx)("div", {
        className: Hk()("TouchControlsCard", {
          Covered: mk
        }),
        children: xk.map((kk => {
          let [mk, Gk] = kk;
          return (0, jk.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, jk.jsxs)("div", {
              className: Hk()("TouchCardPicture", mk),
              children: [(0, jk.jsx)("div", {
                className: "TouchCardMark"
              }), (0, jk.jsx)(Lk, {})]
            }), (0, jk.jsx)("div", {
              children: Gk
            })]
          }, mk)
        }))
      })
    }));
    var Ik = Gk(5009),
      Tk = Gk(2300),
      vk = Gk(3973);

    function Sk() {
      var kk;
      const mk = null === (kk = document.querySelector(".JoystickZone")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return mk && mk.width > 0 ? mk : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const uk = (0, ck.memo)((function() {
        const {
          t: kk
        } = (0, Rk.F)(), mk = (0, lk.n)();
        (0, Ik.d)();
        const [Gk, Qk] = (0, ck.useState)((() => Ck.j.getItem(Pk) ? null : "move")), hk = (0, ck.useRef)({
          step: Gk,
          covered: mk
        });
        hk.current = {
          step: Gk,
          covered: mk
        };
        const xk = null !== Gk;
        (0, ck.useEffect)((() => {
          if (xk) return (0, vk.g)()
        }), [xk]), (0, ck.useEffect)((() => {
          if (!xk) return;
          const kk = new Map,
            mk = new Map,
            Gk = Gk => {
              if (hk.current.covered) return;
              const ck = Sk();
              for (const dk of Array.from(Gk.changedTouches)) {
                const Gk = (xk = ck, Hk = dk.clientX, Jk = dk.clientY, Hk >= xk.left && Hk <= xk.right && Jk >= xk.top && Jk <= xk.bottom);
                mk.set(dk.identifier, {
                  x: dk.clientX,
                  onStick: Gk
                }), "break" !== hk.current.step || Gk || kk.set(dk.identifier, setTimeout((() => {
                  Qk("done")
                }), 700))
              }
              var xk, Hk, Jk
            },
            ck = kk => {
              for (const Gk of Array.from(kk.changedTouches)) {
                const kk = mk.get(Gk.identifier);
                void 0 === kk || hk.current.covered || ("move" === hk.current.step && kk.onStick ? Qk("look") : "look" === hk.current.step && !kk.onStick && Math.abs(Gk.clientX - kk.x) > 30 && Qk("break"))
              }
            },
            Hk = Gk => {
              for (const Qk of Array.from(Gk.changedTouches)) clearTimeout(kk.get(Qk.identifier)), kk.delete(Qk.identifier), mk.delete(Qk.identifier)
            };
          return document.addEventListener("touchstart", Gk, {
            passive: !0
          }), document.addEventListener("touchmove", ck, {
            passive: !0
          }), document.addEventListener("touchend", Hk, {
            passive: !0
          }), document.addEventListener("touchcancel", Hk, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Gk), document.removeEventListener("touchmove", ck), document.removeEventListener("touchend", Hk), document.removeEventListener("touchcancel", Hk);
            for (const mk of kk.values()) clearTimeout(mk)
          }
        }), [xk]), (0, ck.useEffect)((() => {
          xk && !mk && Ck.j.setItem(Pk, !0)
        }), [xk, mk]);
        const [, Jk] = (0, ck.useState)(0);
        if ((0, ck.useEffect)((() => {
            if ("move" !== Gk) return;
            const kk = setInterval((() => {
              Jk((kk => kk + 1))
            }), 500);
            return () => {
              clearInterval(kk)
            }
          }), [Gk]), (0, ck.useEffect)((() => {
            if ("done" !== Gk) return;
            const kk = setTimeout((() => {
              Qk(null)
            }), 2500);
            return () => {
              clearTimeout(kk)
            }
          }), [Gk]), null === Gk) return null;
        const dk = {
            move: kk("controls:touchCoachMove"),
            look: kk("controls:touchCoachLook"),
            break: kk("controls:touchCoachBreak"),
            done: kk("controls:touchCoachDone")
          } [Gk],
          Zk = "move" === Gk ? function() {
            var kk;
            const mk = null === (kk = document.querySelector(".JoystickBase")) || void 0 === kk ? void 0 : kk.getBoundingClientRect(),
              Gk = mk && mk.width > 0 ? mk : Sk();
            return {
              left: Gk.right + 4 * (0, Tk.getRemInPx)(),
              top: Gk.top + Gk.height / 2
            }
          }() : null;
        return (0, jk.jsxs)("div", {
          className: Hk()("TouchControlsCoach", `Step-${Gk}`, {
            Covered: mk
          }),
          children: ["done" !== Gk && (0, jk.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Zk ? {
              left: Zk.left,
              top: Zk.top
            } : void 0,
            children: ["move" !== Gk && (0, jk.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, jk.jsx)(Lk, {})]
          }), (0, jk.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Gk && (0, jk.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Gk) + 1, "/3"
              ]
            }), dk]
          })]
        })
      })),
      Dk = (0, ck.memo)((function() {
        const kk = (0, qk.n)("survivalOnboarding"),
          {
            isTouchScreen: mk
          } = (0, pk.o)(["isTouchScreen"]);
        return kk ? (0, jk.jsxs)(jk.Fragment, {
          children: [mk && "coach" === kk.touch && (0, jk.jsx)(uk, {}), mk && "card" === kk.touch && (0, jk.jsx)(ik, {})]
        }) : null
      }));
    var ak = Gk(2748);

    function wk(kk) {
      let {
        goals: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        steps: Qk,
        current: hk
      } = mk, ck = Qk.filter((kk => kk.done)).length, xk = Qk[hk];
      return (0, jk.jsxs)("div", {
        className: Hk()("StarterGoalsCard", {
          AllDone: void 0 === xk
        }),
        children: [(0, jk.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, jk.jsx)("span", {
            children: Gk("classicGame:starterGoalsTitle")
          }), (0, jk.jsxs)("span", {
            children: [ck, "/", Qk.length]
          })]
        }), xk && (0, jk.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, jk.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, jk.jsx)(ak.b, {
              itemName: xk.icon,
              amount: 0
            })
          }), (0, jk.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, jk.jsx)("div", {
              children: Gk(xk.textKey)
            }), (0, jk.jsx)("div", {
              className: "StarterGoalsHint",
              children: Gk(xk.hintKey)
            })]
          })]
        }, xk.textKey)]
      })
    }
    var Ek = Gk(1807);
    const Yk = (0, ck.memo)((function() {
      return (0, Ik.d)(), (0, jk.jsx)(Ok, {})
    }));
    class Ok extends ck.Component {
      constructor(kk) {
        super(kk), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = nk.l.subscribe("TopRightHelper", (kk => {
          this.showQueue.push(kk), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        nk.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(kk, mk) {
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
        let kk, mk, Gk, Qk, hk, ck = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, kk = "slideIn") : "slideOut" === this.state.currState ? kk = "slideOut" : null === this.currMessage && (ck = !1), this.currMessage) {
          const ck = this.currMessage.color || "rgb(102, 102, 102)";
          mk = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === kk ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Gk = {
            backgroundColor: ck
          }, Qk = {
            animation: "2s " + ("slideOut" === kk ? "CloseNotification" : "ExpandNotification")
          }, hk = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === kk ? "textDisappear" : "textAppear")
          }
        }
        return ck ? (0, jk.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...mk
          },
          children: [(0, jk.jsx)("div", {
            className: "LeftSide",
            style: Gk,
            children: (0, jk.jsx)(Ek.c, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, jk.jsx)("div", {
            className: "RightSide",
            style: Qk,
            children: (0, jk.jsx)("div", {
              className: "HelperText",
              style: hk,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var Kk = Gk(3940),
      bk = Gk(10306),
      tk = Gk(2844),
      Bk = Gk(12952),
      Nk = Gk(6438),
      Wk = Gk(450),
      Vk = Gk(439),
      zk = Gk(2755),
      Ak = Gk(2629);
    const yk = -2;
    var Fk = Gk(39125),
      fk = Gk(1830);
    const rk = (kk, mk) => (null === kk || void 0 === kk ? void 0 : kk.idx) === mk ? kk.amount : null,
      sk = (kk, mk) => {
        let Gk = kk,
          Qk = !1;
        for (const hk of mk) null !== hk && (Qk = !0, Gk > 0 && (Gk -= hk));
        return {
          displayedAmt: Gk,
          shown: !Qk || Gk > 0
        }
      };
    const km = kk => {
      let {
        idx: mk
      } = kk;
      return (0, fk.s)() ? null : (0, jk.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: mk < 9 ? mk + 1 : 0
      })
    };

    function mm(kk) {
      let {
        idx: mk,
        draggedInfo: Gk,
        specialItemInfo: Qk,
        craftFlyHoldbackInfo: hk,
        ...ck
      } = kk;
      const xk = mk === yk ? Qk : null;
      return (0, jk.jsx)(Gm, {
        idx: mk,
        draggedHeld: rk(Gk, mk),
        specialHeld: rk(Qk, mk),
        craftHeld: rk(hk, mk),
        specialName: null === xk || void 0 === xk ? void 0 : xk.name,
        specialAmount: null === xk || void 0 === xk ? void 0 : xk.amount,
        specialAttributes: null === xk || void 0 === xk ? void 0 : xk.attributes,
        ...ck
      })
    }
    const Gm = (0, ck.memo)((function(kk) {
      var mk, Gk, Qk;
      let {
        idx: hk,
        setHovered: ck,
        pointerDown: xk,
        pointerUp: Jk,
        draggedHeld: dk,
        specialHeld: Zk,
        craftHeld: Mk,
        specialName: nk,
        specialAmount: Xk,
        specialAttributes: Uk,
        defaultIconB64: gk = null,
        variation: lk,
        isSelected: pk = !1,
        hotbarHighlighted: qk = !1,
        hoverDisabled: Ck = !1,
        showNumber: Rk = !1,
        showNewDot: Pk = !1
      } = kk;
      const Lk = (0, Ak.j)("inventory", (kk => hk === yk ? null : (0, Fk.k)(kk, hk)));
      let ik, Ik, Tk, vk;
      if (hk === yk) void 0 !== nk && (ik = nk, Tk = Xk, vk = Uk);
      else if (Lk) {
        var Sk;
        ik = Lk.name, Ik = Lk.icon, Tk = null !== (Sk = Lk.amount) && void 0 !== Sk ? Sk : 0, vk = Lk.attributes
      }
      const uk = null === (mk = vk) || void 0 === mk || null === (Gk = mk.customAttributes) || void 0 === Gk ? void 0 : Gk.enchantmentTier,
        Dk = (0, zk.h)(vk),
        {
          displayedAmt: wk,
          shown: Ek
        } = sk(Tk, [dk, Zk, Mk]),
        Yk = ik && Ek,
        Ok = void 0 !== lk && function(kk, mk) {
          const {
            enchantable: Gk,
            salvageable: Qk
          } = ek.gameBridge.latest("stationItems");
          return "Enchanting Table" === kk ? !0 === Gk[mk] : "Salvaging Table" === kk && !0 === Qk[mk]
        }(lk, ik);
      return (0, jk.jsxs)("div", {
        className: Hk()("InvenItem", {
          Highlighted: Yk && Ok,
          Selected: pk,
          HotbarHighlighted: qk,
          HoverDisabled: Ck
        }),
        onPointerEnter: () => {
          null === ck || void 0 === ck || ck(!0)
        },
        onPointerLeave: () => {
          null === ck || void 0 === ck || ck(!1)
        },
        onPointerDown: xk,
        onPointerUp: Jk,
        "data-inven-idx": hk,
        children: [Yk && (0, jk.jsx)(ak.b, {
          itemName: null !== (Qk = Ik) && void 0 !== Qk ? Qk : ik,
          amount: wk,
          enchantmentTier: uk,
          bar: Dk
        }), Yk && Pk && (0, jk.jsx)("div", {
          className: "InvenItemNewDot"
        }), Rk && (0, jk.jsx)(km, {
          idx: hk
        }), gk && !Yk && (0, jk.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${gk})`
          }
        })]
      })
    }));
    var Qm = Gk(12747),
      hm = Gk(42141);

    function cm(kk) {
      var mk, Gk, Qk, hk;
      let {
        slotIdx: xk
      } = kk;
      const Jk = (0, Ak.j)("hotbar", (kk => {
          var mk;
          return null !== (mk = kk.items[xk]) && void 0 !== mk ? mk : null
        })),
        Mk = (0, Ak.j)("hotbar", (kk => kk.ammo)),
        [nk, ek] = (0, ck.useState)(!1),
        Xk = (0, ck.useRef)(null),
        [Uk, gk] = (0, ck.useState)(null),
        [lk, pk] = (0, ck.useState)(null),
        Ck = (0, qk.g)("maxAuraLevel"),
        Rk = (0, Nk.f)(),
        Pk = (0, Kk.e)(),
        Lk = (0, ck.useCallback)((() => {
          if (clearTimeout(Xk.current), Jk) {
            var kk, mk, Gk, Qk;
            const Hk = Jk.displayName,
              dk = [],
              Zk = Array.isArray(Hk) ? Hk : [Hk],
              jk = {
                fontStyle: null !== (kk = Jk.attributes.customAttributes) && void 0 !== kk && kk.author ? "italic" : "normal"
              };
            for (const kk of Zk) kk.str ? dk.push(kk) : dk.push({
              str: kk,
              style: jk
            });
            if (null !== (mk = Jk.attributes.customAttributes) && void 0 !== mk && mk.enchantments) {
              dk.push(" ");
              const kk = Object.entries(Jk.attributes.customAttributes.enchantments).sort(((kk, mk) => mk[1] - kk[1])),
                mk = Jk.attributes.customAttributes.enchantmentData;
              for (const [Gk, Qk] of kk) {
                var hk, ck;
                const kk = null !== (hk = null === mk || void 0 === mk || null === (ck = mk[Gk]) || void 0 === ck ? void 0 : ck.icon) && void 0 !== hk ? hk : `${Gk} Enchantment`;
                var xk;
                if (Qk < 4)
                  for (let mk = 0; mk < Qk; mk++) dk.push({
                    icon: kk,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else dk.push({
                  icon: kk,
                  style: {
                    fontSize: "1.5em"
                  }
                }), dk.push(null !== (xk = (0, Wk.D)(Qk)) && void 0 !== xk ? xk : Qk.toString())
              }
            }
            gk(dk), pk(null !== (Gk = null === (Qk = Jk.attributes.customAttributes) || void 0 === Qk ? void 0 : Qk.enchantmentTier) && void 0 !== Gk ? Gk : null)
          } else gk(null), pk(null);
          ek(!0), Pk();
          const Hk = null === Jk || void 0 === Jk ? void 0 : Jk.attributes.customAttributes;
          void 0 === (null === Hk || void 0 === Hk ? void 0 : Hk.shotsLeft) && (Xk.current = setTimeout((() => {
            ek(!1)
          }), 2e3))
        }), [null === Jk || void 0 === Jk ? void 0 : Jk.name, xk, null === Jk || void 0 === Jk ? void 0 : Jk.instance, null === Jk || void 0 === Jk ? void 0 : Jk.displayName]);
      (0, ck.useEffect)((() => (Lk(), () => {
        clearTimeout(Xk.current), ek(!1)
      })), [null === Jk || void 0 === Jk ? void 0 : Jk.name, xk, null === Jk || void 0 === Jk ? void 0 : Jk.instance, Lk]);
      const ik = null === Jk || void 0 === Jk || null === (mk = Jk.attributes.customAttributes) || void 0 === mk ? void 0 : mk.shotsLeft,
        Ik = void 0 === ik ? null : (0, jk.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${ik}|${Jk.requiresAmmo?`${Mk}x${Jk.clipSize}`:Jk.clipSize}`
        }),
        Tk = (0, Qm.n)();
      (0, dk.h)(hm.d, Pk);
      const vk = Jk && null !== (Gk = null === (Qk = (0, hm.i)()) || void 0 === Qk ? void 0 : Qk(Jk)) && void 0 !== Gk ? Gk : null;
      return (0, jk.jsx)(jk.Fragment, {
        children: nk && Jk && !Tk.showing && !Rk ? (0, jk.jsxs)("div", {
          className: Hk()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Ck,
            Enchanted: null !== lk
          }),
          style: {
            "--enchantmentColour": null !== (hk = Wk.cb[lk]) && void 0 !== hk ? hk : Wk.cb.None,
            "--duration": lk ? (0, Wk.bb)(lk) + "s" : void 0
          },
          children: [vk, null === vk && lk && (0, jk.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, jk.jsx)(Zk.d, {
              text: Uk
            }), Ik]
          }), null === vk && (0, jk.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, jk.jsx)(Zk.d, {
              text: Uk
            }), Ik]
          })]
        }) : null
      })
    }
    let xm = 0;

    function Hm() {
      return xm += 1, xm
    }

    function Jm(kk, mk) {
      let Gk = 0;
      for (const Qk of kk) "ingredient" !== Qk.kind && Qk.AJ === mk && (Gk += Qk.amount);
      return Gk > 0 ? {
        idx: mk,
        amount: Gk
      } : null
    }

    function dm(kk) {
      var mk, Gk;
      let {
        anim: Qk,
        onComplete: hk
      } = kk;
      const xk = null !== (mk = Qk.delayMs) && void 0 !== mk ? mk : 0,
        Jk = null !== (Gk = Qk.durationMs) && void 0 !== Gk ? Gk : 350,
        [dk, Zk] = (0, ck.useState)(Qk.from),
        [Mk, nk] = (0, ck.useState)(0 === xk),
        [ek, Xk] = (0, ck.useState)(!1),
        Uk = (0, ck.useRef)(!1);
      return (0, ck.useEffect)((() => {
        let kk, mk;
        const Gk = () => {
            Uk.current = !0, nk(!0), kk = requestAnimationFrame((() => {
              mk = requestAnimationFrame((() => {
                Zk({
                  x: Qk.to.x,
                  y: Qk.to.y
                }), Xk(!0)
              }))
            }))
          },
          ck = Uk.current ? 0 : xk;
        let Hk;
        ck > 0 ? Hk = setTimeout(Gk, ck) : Gk();
        const dk = setTimeout((() => {
          hk(Qk.id)
        }), ck + Jk + 50);
        return () => {
          clearTimeout(Hk), cancelAnimationFrame(kk), cancelAnimationFrame(mk), clearTimeout(dk)
        }
      }), [Qk.id, Qk.to.x, Qk.to.y, hk, xk, Jk]), (0, jk.jsx)("div", {
        className: Hk()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === Qk.kind,
          Waiting: !Mk,
          Arrived: ek
        }),
        style: {
          left: dk.x,
          top: dk.y,
          "--fly-duration": `${Jk}ms`
        },
        children: (0, jk.jsx)(ak.b, {
          itemName: Qk.itemName,
          amount: Qk.amount
        })
      })
    }
    var Zm = Gk(1298),
      jm = Gk(1307),
      Mm = Gk(745),
      nm = Gk(6398),
      em = Gk(6400);
    var Xm = Gk(13068),
      Um = Gk(4408),
      gm = Gk(13044),
      lm = Gk(13060),
      pm = Gk(13062);
    var qm = Gk(13048),
      Cm = Gk(1347);
    const om = "--touch-hotbar-moved-keys-reach";

    function Rm(kk) {
      var mk, Gk, Qk;
      const hk = kk.documentElement,
        ck = hk.classList,
        xk = null === (mk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === mk ? void 0 : mk.closest(".BottomMiddleElements"),
        Hk = kk.querySelector(".EntireInventoryWrapper"),
        Jk = null === Hk || void 0 === Hk ? void 0 : Hk.querySelector(".Inventory");
      if (!ck.contains("TouchHotbar") || !ck.contains("TouchHotbarKeysAbove") || !gm.i.some((kk => ck.contains(kk))) || null === xk || void 0 === xk || !xk.classList.contains("TouchInventoryOpen") || !Hk || !Jk || !1 !== (null === (Gk = kk.defaultView) || void 0 === Gk || null === (Qk = Gk.matchMedia) || void 0 === Qk ? void 0 : Qk.call(Gk, Cm.f).matches)) return void hk.style.removeProperty(om);
      const dk = hk.style.getPropertyValue(om);
      hk.style.setProperty(om, "0px");
      const Zk = Jk.getBoundingClientRect();
      if (0 === Zk.width) return void("" === dk ? hk.style.removeProperty(om) : hk.style.setProperty(om, dk));
      const jk = Array.from(xk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        Mk = jk.filter((kk => kk.hasAttribute("data-pressing"))).map((kk => {
          const mk = kk.style.transform;
          return kk.style.transform = "none", {
            key: kk,
            own: mk
          }
        })),
        nk = jk.map(qm.g).filter((kk => null !== kk));
      for (const {
          key: ek,
          own: Xk
        }
        of Mk) ek.style.transform = Xk;
      hk.style.setProperty(om, `${function(kk,mk,Gk){const Qk=kk.filter((kk=>kk.left<mk.right+gm.b&&kk.right>mk.left-gm.b));if(0===Qk.length)return 0;const hk=Math.min(...Qk.map((kk=>kk.top)));return Math.max(0,Math.ceil(Gk-hk))}(nk,Zk,Hk.getBoundingClientRect().bottom)}px`)
    }
    var Pm = Gk(1508),
      Lm = Gk(39159),
      im = Gk(39139),
      Im = Gk(4287);
    const Tm = new Set(["inventory", "ironChestPasskeyInput"]);
    var Sm = Gk(6585),
      um = Gk(2870);
    const Dm = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      am = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let wm = null;

    function Em() {
      var kk, mk;
      return null !== (kk = null === (mk = wm) || void 0 === mk ? void 0 : mk.state) && void 0 !== kk ? kk : null
    }

    function Ym(kk) {
      const mk = function(kk) {
          return am.flatMap((mk => {
            if ("draggedInfo" !== mk && "specialItemInfo" !== mk) return [kk[mk]];
            const Gk = kk[mk];
            return [Gk, ...Dm.map((kk => null === Gk || void 0 === Gk ? void 0 : Gk[kk]))]
          }))
        }(kk),
        Gk = null === wm || (Qk = wm.key, hk = mk, !Qk.every(((kk, mk) => Object.is(kk, hk[mk]))));
      var Qk, hk;
      wm = {
        state: kk,
        key: mk
      }, Gk && nk.l.Ij("inventoryDraggedItemUpdated", kk)
    }

    function Om() {
      wm = null
    }
    const Km = (0, ck.memo)((function() {
        const [kk, mk] = (0, ck.useState)(0), Gk = (0, qk.n)("useFullInventory"), Qk = (0, qk.g)("highlightedHotbarSlots"), {
          isTouchScreen: hk,
          deathScreenShown: xk
        } = (0, pk.o)(["isTouchScreen", "deathScreenShown"]), Jk = (0, Zm.n)(), Zk = null !== Jk && "inventory" !== Jk, Mk = (0, um.b)(), Xk = function(kk, mk, Gk) {
          return kk && !mk && !Gk
        }(xk, Mk, (0, Sm.i)()), Uk = (0, Xm.h)(), gk = hk && "above" === Uk;
        ! function(kk, mk, Gk) {
          (0, ck.useLayoutEffect)((() => {
            const Qk = document.documentElement.classList;
            return kk && (Qk.add("TouchHotbar"), Qk.toggle("TouchHotbarKeysAbove", "above" === mk), Qk.toggle("TouchHotbarBagOnly", "bagOnly" === mk), Qk.toggle("TouchHotbarHasBag", Gk)), (0, nm.e)(), nk.l.Ij(em.e), () => {
              Qk.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, nm.e)(), (0, em.p)()
            }
          }), [kk, mk, Gk])
        }(hk, Uk, Gk);
        const [lk, Ck] = (0, bk.c)("changedHotbarUsingNumkeys", !0), Rk = (0, Ak.j)("hotbar", (kk => kk.selectedSlot)), Pk = null !== Rk && void 0 !== Rk ? Rk : kk, Lk = (0, Nk.m)(), ik = (0, Kk.e)(), Ik = (0, ck.useRef)(Em()), Tk = (0, dk.k)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, dk.h)("inventoryDraggedItemUpdated", (kk => {
          Ik.current = kk, ik()
        })), (0, ck.useEffect)((() => {
          const kk = Em();
          kk !== Ik.current && (Ik.current = kk, ik())
        }), [ik]), (0, Ak.e)("hotbarScrolled", (kk => {
          null === Rk && Sk(kk)
        })), (0, Ak.e)("hotbarSlotRequested", (kk => {
          vk(kk), Ck(!1)
        })), (0, Ak.e)("numberKeyPressed", (() => {
          Ck(!1)
        })), (0, Ak.e)("hotbarDropRequested", (kk => {
          if (Lk) return;
          const mk = ek.gameBridge.latest("hotbar").items[Pk];
          if (mk) {
            var Gk;
            const Qk = kk && null !== (Gk = mk.amount) && void 0 !== Gk ? Gk : 1;
            ek.gameBridge.send("removeInventoryItem", {
              slot: Pk,
              amount: Qk,
              drop: !0
            })
          }
        }));
        const vk = kk => {
            ek.gameBridge.send("selectHotbarSlot", kk), mk(kk)
          },
          Sk = kk => {
            Lk || vk((Pk + kk + Mm.k) % Mm.k)
          };
        let uk, Dk = null,
          ak = null,
          wk = kk => kk => {},
          Ek = kk => mk => {
            Lk || vk(kk)
          },
          Yk = kk => kk => {},
          Ok = [];
        if (Mk) {
          var tk;
          const kk = Ik.current;
          if (null === kk || void 0 === kk || !kk.setHovered) return (0, jk.jsx)("div", {
            className: Hk()("HotBarContainer", {
              Touch: hk,
              KeysAbove: gk
            }),
            children: (0, jk.jsx)("div", {
              className: "HotBar"
            })
          });
          Dk = kk.draggedInfo, ak = kk.specialItemInfo, wk = kk.setHovered, Ek = kk.pointerDown, Yk = kk.pointerUp, uk = kk.variation, Ok = null !== (tk = kk.craftFlyAnims) && void 0 !== tk ? tk : []
        }
        return (0, jk.jsxs)("div", {
          className: Hk()("HotBarContainer", {
            Touch: hk,
            PopupOpen: hk && Zk,
            KeysAbove: gk
          }),
          children: [(0, jk.jsxs)("div", {
            className: Hk()("HotBar", {
              HoverDisabled: Tk
            }),
            children: [hk && (0, jk.jsx)(bm, {
              useFullInventory: Gk,
              inventoryOpen: Mk,
              bagHidden: Xk
            }), !hk && (0, jk.jsxs)(jk.Fragment, {
              children: [(0, jk.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, jk.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, jk.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((kk, mk) => (0, jk.jsx)(mm, {
                idx: mk,
                draggedInfo: Dk,
                specialItemInfo: ak,
                craftFlyHoldbackInfo: Jm(Ok, mk),
                setHovered: wk(mk),
                pointerDown: Ek(mk),
                pointerUp: Yk(mk),
                variation: uk,
                isSelected: mk === Pk,
                hotbarHighlighted: !0 === (null === Qk || void 0 === Qk ? void 0 : Qk.includes(mk)),
                hoverDisabled: Tk,
                showNumber: lk && !hk
              }, mk)))
            }), !hk && (0, jk.jsxs)(jk.Fragment, {
              children: [(0, jk.jsx)("div", {
                className: "HotBarFiller"
              }), (0, jk.jsxs)("div", {
                className: Hk()("HotBarBagStack", {
                  NoBag: !Gk
                }),
                children: [(0, jk.jsx)(tm, {
                  holdingItem: null !== Dk
                }), (0, jk.jsx)("div", {
                  className: Hk()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Gk || Xk
                  }),
                  onPointerDown: () => {
                    Zm.f.toggleDialog("inventory")
                  },
                  children: (0, jk.jsx)(Wm, {})
                })]
              })]
            })]
          }), (0, jk.jsx)(cm, {
            slotIdx: Pk
          })]
        })
      })),
      bm = (0, ck.memo)((function(kk) {
        let {
          useFullInventory: mk,
          inventoryOpen: Gk,
          bagHidden: Qk
        } = kk;
        const hk = (0, qk.g)("maxAuraLevel"),
          xk = (0, ck.useRef)(null),
          Jk = (0, Nk.i)(),
          dk = (0, Bk.e)() && !Jk;
        return function(kk, mk, Gk) {
            (0, ck.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", mk), nk.l.Ij(em.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [mk]), (0, ck.useLayoutEffect)((() => {
              const mk = kk.current.closest(".BottomMiddleElements");
              return mk.classList.toggle("TouchInventoryOpen", Gk), () => {
                mk.classList.remove("TouchInventoryOpen")
              }
            }), [kk, Gk])
          }(xk, dk, Gk),
          function(kk, mk, Gk) {
            (0, ck.useLayoutEffect)((() => {
              var mk;
              const Qk = null === (mk = kk.current) || void 0 === mk ? void 0 : mk.closest(".BottomMiddleElements");
              if (!Qk || Gk) return;
              const hk = document.querySelector(pm.j),
                ck = document.querySelector(pm.c),
                xk = new ResizeObserver((() => {
                  ek(!1)
                }));
              let Hk = "";
              const Jk = new MutationObserver((kk => {
                  const mk = (0, pm.q)(kk[0].target);
                  mk !== Hk && (Hk = mk, ek(!1))
                })),
                dk = new MutationObserver((() => {
                  ek(!1)
                })),
                Zk = () => {
                  xk.disconnect(), Jk.disconnect(), dk.disconnect();
                  const kk = document.querySelector(pm.f);
                  kk && dk.observe(kk, {
                    childList: !0
                  });
                  const mk = document.querySelector(".JoystickZone"),
                    Gk = null === mk || void 0 === mk ? void 0 : mk.querySelector(".Joystick");
                  Gk && (Hk = (0, pm.q)(Gk), Jk.observe(Gk, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const hk of [mk, document.querySelector(".BottomRightElements"), Qk, Qk.querySelector(".HotBarGameItemsContainer"), ...(0, gm.z)(Qk), ...Qk.querySelectorAll(gm.h), ...document.querySelectorAll(pm.k), kk]) hk && xk.observe(hk)
                };
              let jk = null,
                Mk = !1;
              const ek = kk => {
                  Mk ||= kk, jk ??= requestAnimationFrame((() => {
                    jk = null, Mk && (Mk = !1, Zk()), (0, lm.e)(document)
                  }))
                },
                Xk = new MutationObserver((() => {
                  ek(!0)
                }));
              Xk.observe(Qk, {
                childList: !0
              });
              for (const kk of (0, gm.A)(Qk)) Xk.observe(kk, {
                childList: !0,
                subtree: !0
              });
              Xk.observe(hk, {
                childList: !0,
                subtree: !0
              }), Xk.observe(ck, {
                childList: !0
              }), (0, lm.e)(document), Zk();
              const Uk = () => {
                  ek(!0)
                },
                gk = [(0, nk.n)(Um.d, Uk), (0, nk.n)(em.e, Uk)],
                lk = new MutationObserver((() => {
                  ek(!1)
                }));
              return kk.current && lk.observe(kk.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                lk.disconnect(), null !== jk && cancelAnimationFrame(jk), xk.disconnect(), Jk.disconnect(), dk.disconnect(), Xk.disconnect();
                for (const kk of gk) kk()
              }
            }), [kk, mk, Gk])
          }(xk, dk, Gk),
          function(kk, mk) {
            (0, ck.useLayoutEffect)((() => {
              if (!mk || !kk.current) return;
              const Gk = new ResizeObserver((() => {
                Hk()
              }));
              let Qk = null;
              const hk = () => {
                const kk = document.querySelector(".EntireInventoryWrapper .Inventory");
                return kk && kk !== Qk && (Qk = kk, Gk.observe(kk)), null !== kk
              };
              let ck = null,
                xk = 0;
              const Hk = () => {
                ck ??= requestAnimationFrame((() => {
                  ck = null;
                  const kk = hk();
                  Rm(document), !kk && ++xk < 60 && Hk()
                }))
              };
              hk(), Rm(document), Hk(), Gk.observe(kk.current), window.addEventListener("resize", Hk);
              const Jk = [(0, nk.n)(Um.d, Hk), (0, nk.n)(em.e, Hk)];
              return () => {
                Gk.disconnect(), window.removeEventListener("resize", Hk);
                for (const kk of Jk) kk();
                null !== ck && cancelAnimationFrame(ck), document.documentElement.style.removeProperty(om)
              }
            }), [kk, mk])
          }(xk, Gk), (0, jk.jsxs)("div", {
            ref: xk,
            className: Hk()("TouchInventoryKeys", {
              NoAuraBar: 0 === hk,
              InventoryOpen: Gk
            }),
            children: [(0, jk.jsx)(tm, {
              touchKey: !0
            }), (0, jk.jsx)("div", {
              className: Hk()("TouchInventoryKey BagKey", {
                Hidden: !mk,
                HiddenByDeathScreen: Qk
              }),
              ...Pm.g,
              children: (0, jk.jsx)(Wm, {
                touchKey: !0
              })
            })]
          })
      })),
      tm = (0, ck.memo)((function(kk) {
        var mk, Gk;
        let {
          touchKey: Qk = !1,
          holdingItem: hk = !1
        } = kk;
        const ck = (0, Bk.e)(),
          xk = (0, Nk.i)(),
          Jk = (0, Lm.e)(),
          dk = Qk && null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.opens) && void 0 !== mk ? mk : null;
        return (0, jk.jsx)("div", {
          className: Qk ? Hk()("TouchInventoryKey ShopKey", {
            Hidden: !ck || xk,
            ShopKeyGlow: null !== dk
          }) : Hk()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !ck
          }),
          ...Qk ? Pm.g : {},
          children: (0, jk.jsx)(tk.b, {
            icon: (0, Wk.Sb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              hk || (null !== dk ? nk.l.Ij(im.k, dk) : ck && Zm.f.openPage(Vk.p.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.goldDot) && void 0 !== Gk ? Gk : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Bm(kk) {
      let {
        player: mk
      } = kk;
      return mk.some((kk => null !== kk && Wk.yc.includes(kk.name)))
    }

    function Nm(kk) {
      kk.creative || Ck.j.getItem("LogInInventoryRedDotTutorialComplete") || (Bm(kk) ? (nk.l.Ij("RedDotOpenInventoryIcon", !0), nk.l.Ij("TouchTutorialOpenInventoryIcon", !0)) : (nk.l.Ij("RedDotOpenInventoryIcon", !1), nk.l.Ij("TouchTutorialOpenInventoryIcon", !1)))
    }
    const Wm = (0, ck.memo)((function(kk) {
      let {
        touchKey: mk = !1
      } = kk;
      return (0, ck.useEffect)((() => {
        (0, Nk.b)() || Nm(ek.gameBridge.latest("inventory"))
      }), []), (0, Ak.e)("inventory", (kk => {
        (0, Nk.b)() || Nm(kk)
      })), (0, dk.h)("appManagerUpdated|menuStack", (kk => {
        "inventory" === (0, jm.p)(kk) && !(0, Nk.b)() && Bm(ek.gameBridge.latest("inventory")) && (Ck.j.setItem("LogInInventoryRedDotTutorialComplete", !0), nk.l.Ij("RedDotOpenInventoryIcon", !1), nk.l.Ij("TouchTutorialOpenInventoryIcon", !1))
      })), mk ? (0, jk.jsx)(tk.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Zm.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, jk.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          Zm.f.toggleDialog("inventory")
        },
        children: (0, jk.jsx)(tk.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: kk => {
            Zm.f.toggleDialog("inventory"), kk.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Vm = Gk(5898),
      zm = Gk(1849);
    const Am = (0, zm.j)((kk => kk.PadSneakChip));

    function ym(kk) {
      const [mk, Gk, Qk] = function(kk) {
        const mk = parseInt(kk.substring(1), 16),
          Gk = (mk >> 16) / 255,
          Qk = (mk >> 8 & 255) / 255,
          hk = (255 & mk) / 255,
          ck = Math.max(Gk, Qk, hk),
          xk = Math.min(Gk, Qk, hk),
          Hk = (ck + xk) / 2,
          Jk = ck - xk;
        if (0 === Jk) return [0, 0, Hk];
        const dk = Jk / (1 - Math.abs(2 * Hk - 1));
        let Zk;
        Zk = ck === Gk ? (Qk - hk) / Jk % 6 : ck === Qk ? (hk - Gk) / Jk + 2 : (Gk - Qk) / Jk + 4;
        return [(60 * Zk + 360) % 360, dk, Hk]
      }(kk), hk = 0 === Gk ? 0 : Math.min(.6, Gk + .03), ck = Qk > .5 ? -1 : 1, xk = Fm(Qk + .09 * ck);
      return {
        panel: kk,
        slot: fm(mk, hk, xk),
        slotSelected: fm(mk, hk, Fm(xk + .2 * ck)),
        slotUnavailable: fm(mk, hk, Fm(Qk + -.1 * ck))
      }
    }

    function Fm(kk) {
      return Math.min(1, Math.max(0, kk))
    }

    function fm(kk, mk, Gk) {
      const Qk = (1 - Math.abs(2 * Gk - 1)) * mk,
        hk = Qk * (1 - Math.abs(kk / 60 % 2 - 1)),
        ck = Gk - Qk / 2;
      let xk;
      return xk = kk < 60 ? [Qk, hk, 0] : kk < 120 ? [hk, Qk, 0] : kk < 180 ? [0, Qk, hk] : kk < 240 ? [0, hk, Qk] : kk < 300 ? [hk, 0, Qk] : [Qk, 0, hk], "#" + xk.map((kk => function(kk) {
        return Math.round(255 * kk).toString(16).padStart(2, "0")
      }(kk + ck))).join("")
    }
    var rm = Gk(4260),
      sm = Gk(39083),
      kG = Gk(39090);

    function mG() {
      (0, ck.useEffect)((() => function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Gk = null,
          Qk = -1 / 0,
          hk = null;
        const ck = () => {
          hk = null;
          const ck = (0, sm.h)((0, kG.d)());
          ck !== Gk && (Gk = ck, Qk = mk(), kk(ck))
        };
        ck();
        const xk = (0, kG.g)((() => {
          null === hk && (hk = setTimeout(ck, Math.max(0, Qk + 500 - mk())))
        }));
        return () => {
          xk(), null !== hk && (clearTimeout(hk), hk = null)
        }
      }((kk => {
        ek.gameBridge.send("setServerCookie", {
          key: rm.c,
          value: kk
        })
      }))), [])
    }
    var GG = Gk(42144),
      QG = Gk.n(GG),
      hG = Gk(6946),
      cG = Gk(110),
      xG = Gk(780),
      HG = Gk(2113),
      JG = Gk(2216),
      dG = Gk(2568),
      ZG = Gk(2855),
      jG = Gk(5647),
      MG = Gk(42146),
      nG = Gk(42195),
      eG = Gk(1931);

    function XG(kk, mk) {
      for (let Gk = 0; Gk < kk.length; Gk++)
        if (kk[Gk].identifier === mk) return kk[Gk];
      return null
    }

    function UG(kk, mk) {
      return null !== XG(kk, mk)
    }
    var gG = Gk(6873),
      lG = Gk(1520);
    const pG = ["touchstart", "touchend", "touchcancel"];
    const qG = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = kk => {
          this.touchesDown = kk.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const kk of pG) window.addEventListener(kk, this.countTouches, {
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
          x: kk,
          y: mk,
          viewportTop: Gk,
          viewportLeft: Qk
        } = this.saved, hk = window.visualViewport;
        if (window.scrollX === kk && window.scrollY === mk && hk.offsetTop === Gk && hk.offsetLeft === Qk || window.scrollTo(kk, mk), this.settled) {
          this.saved = null, this.settled = !1;
          for (const kk of pG) window.removeEventListener(kk, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    gG.e.onRelease((() => {
      qG.keyboardSettled()
    }));
    var CG = Gk(12848),
      oG = Gk(12844),
      RG = Gk(1111);

    function PG() {
      const {
        t: kk
      } = (0, Rk.F)(), [mk, Gk] = (0, ck.useState)(!1), [Qk, hk] = (0, ck.useState)(0), [xk, Jk] = (0, ck.useState)(null), dk = (0, ck.useRef)(null), Zk = (0, ck.useRef)(null), Mk = (0, CG.p)(), nk = (0, CG.n)();
      (0, ck.useEffect)((() => {
        if (!mk) return;
        const kk = kk => {
          var mk;
          kk.target instanceof Node && null !== (mk = dk.current) && void 0 !== mk && mk.contains(kk.target) || Gk(!1)
        };
        return document.addEventListener("pointerdown", kk, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [mk]), (0, ck.useEffect)((() => {
        const kk = Qk - performance.now();
        if (!mk || kk <= 0) return;
        const Gk = setTimeout((() => {
          hk(0)
        }), kk);
        return () => {
          clearTimeout(Gk)
        }
      }), [mk, Qk]), (0, ck.useLayoutEffect)((() => {
        var kk;
        const Gk = Zk.current,
          Qk = dk.current;
        if (!mk || !Gk || !Qk) return void Jk(null);
        const hk = () => {
          const kk = Qk.getBoundingClientRect(),
            mk = window.innerWidth - 8 - kk.left;
          Gk.style.maxWidth = `${mk>=256?mk:window.innerWidth-16}px`;
          const hk = Math.max(8, Math.min(kk.left, window.innerWidth - 8 - Gk.offsetWidth));
          Jk({
            above: kk.bottom + Gk.offsetHeight + 8 > window.innerHeight && kk.top > window.innerHeight - kk.bottom,
            shiftPx: hk - kk.left
          })
        };
        hk();
        const ck = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(hk);
        null === ck || void 0 === ck || ck.observe(null !== (kk = Qk.closest(".Chat")) && void 0 !== kk ? kk : Qk);
        const xk = (0, RG.k)(hk);
        return () => {
          null === ck || void 0 === ck || ck.disconnect(), xk()
        }
      }), [mk]);
      const ek = Qk > performance.now();
      return (0, jk.jsxs)("div", {
        ref: dk,
        className: "QuickChat",
        children: [(0, jk.jsx)("button", {
          type: "button",
          className: Hk()("QuickChatIconWrapper SmallTextLight", {
            Open: mk
          }),
          "aria-label": kk("touchKeys:quickChat"),
          "aria-expanded": mk,
          ...(0, eG.f)((() => {
            Gk(!mk), hk(oG.i.nextClaimMs())
          }), "pointerup"),
          children: (0, jk.jsx)(Ek.c, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), mk && (0, jk.jsx)("div", {
          ref: Zk,
          className: Hk()("QuickChatMenu", {
            Above: null === xk || void 0 === xk ? void 0 : xk.above
          }),
          style: {
            left: (null === xk || void 0 === xk ? void 0 : xk.shiftPx) || void 0
          },
          role: "menu",
          children: Mk.map(((kk, mk) => (0, jk.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Hk()("QuickChatPhrase SmallTextLight", {
              Waiting: ek
            }),
            "data-replay-mask-text": void 0 !== nk[oG.f[mk]] || void 0,
            "aria-disabled": ek,
            ...(0, eG.f)((() => {
              var mk;
              oG.i.claim(performance.now()) ? (Gk(!1), null === (mk = (0, JG.c)()) || void 0 === mk || mk.sendLine(kk)) : hk(oG.i.nextClaimMs())
            }), "pointerup"),
            children: (0, jk.jsx)("span", {
              className: "QuickChatPhraseText",
              children: kk
            })
          }, oG.f[mk])))
        })]
      })
    }
    var LG = Gk(42183),
      iG = Gk(42205),
      IG = Gk(4236),
      TG = Gk(39338),
      vG = Gk(87);
    class SG {
      constructor(kk, mk) {
        this.list = kk, this.held = mk, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(kk, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(kk, mk) {
        this.held() || (kk && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !mk : this.atNewest || (this.sliding = !0, this.slidingOn = mk, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(kk) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(kk, !0)
      }
    }
    var uG = Gk(39327);
    const DG = Gk(42330),
      aG = ["enter", "t", "/"];

    function wG() {
      var kk, mk;
      (0, ZG.c)();
      const Gk = null !== (kk = null === (mk = (0, zm.f)()) || void 0 === mk ? void 0 : mk.getBoundButton("keyboardChannel")) && void 0 !== kk ? kk : null;
      return Gk ? (0, jk.jsx)(dG.c, {
        className: "ChatInputChannelGlyph",
        glyph: Gk
      }) : null
    }

    function EG() {
      const {
        t: kk
      } = (0, Rk.F)(), {
        isTouchScreen: mk,
        isChatFoldedByPostMatch: Gk,
        isUiHiddenByPostMatch: Qk,
        isUiHiddenByCamera: hk
      } = (0, pk.o)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), xk = (0, uG.e)("experimentalNewHud"), Jk = xk && mk && !Qk && !Gk, Mk = (0, um.b)(), nk = mk && Mk, Xk = (0, fk.s)(), [gk, lk] = (0, ck.useState)(!1), qk = (0, ck.useRef)(gk), Ck = (0, ck.useRef)(gk), Pk = kk => {
        Ck.current = kk, lk(kk)
      }, Lk = (0, ck.useRef)(null), ik = function(kk) {
        const [mk, Gk] = (0, ck.useState)(!1);
        return (0, ck.useLayoutEffect)((() => {
          var mk;
          const Qk = null === (mk = kk.current) || void 0 === mk ? void 0 : mk.closest(".InGameUi");
          if (!Qk) return;
          Gk(Qk.hasAttribute(nG.j));
          const hk = new MutationObserver((() => {
            (0, vG.flushSync)((() => {
              Gk(Qk.hasAttribute(nG.j))
            }))
          }));
          return hk.observe(Qk, {
            attributes: !0,
            attributeFilter: [nG.j]
          }), () => {
            hk.disconnect()
          }
        }), [kk]), mk
      }(Lk), {
        messages: Ik,
        reportedPlayers: vk,
        channel: Sk
      } = (0, jG.p)(), uk = (0, ck.useRef)(0), Dk = (0, ck.useRef)(""), ak = (0, ck.useRef)(null);
      var wk;
      wk = ak, (0, ck.useEffect)((() => {
        if (!(0, cG.isIOS)()) return;
        const kk = wk.current;
        let mk = null;
        const Gk = Gk => {
            const Qk = Gk.changedTouches[0];
            mk = "none" === getComputedStyle(kk).pointerEvents ? {
              id: Qk.identifier,
              y: Qk.clientY
            } : null
          },
          Qk = Gk => {
            const Qk = mk,
              hk = Qk && XG(Gk.changedTouches, Qk.id);
            hk && (Gk.preventDefault(), kk.scrollBy({
              top: Qk.y - hk.clientY,
              behavior: "instant"
            }), Qk.y = hk.clientY)
          };
        return kk.addEventListener("touchstart", Gk, {
          passive: !0
        }), kk.addEventListener("touchmove", Qk, {
          passive: !1
        }), () => {
          kk.removeEventListener("touchstart", Gk), kk.removeEventListener("touchmove", Qk)
        }
      }), [wk]);
      const [Yk, Ok] = (0, ck.useState)(!1), [Kk, bk] = (0, ck.useState)(!1), tk = (0, ck.useRef)(Yk), Bk = (0, ck.useRef)(null), Nk = (0, ck.useRef)(!1), Vk = (0, ck.useRef)(null), zk = (0, ck.useRef)(null), Ak = (0, ck.useRef)(null), yk = (0, ck.useRef)(null), Fk = (0, ck.useRef)(Gm);
      Fk.current = Gm;
      const rk = (0, Uk.j)();

      function sk() {
        Pk(!0), yk.current.style.display = "flex", (0, cG.isIOS)() && Ak.current.focus()
      }

      function km() {
        qk.current = !1, Pk(!1), Ak.current.blur()
      }

      function mm(kk) {
        tk.current = kk, Ok(kk)
      }

      function Gm() {
        const kk = Ak.current.value;
        Ak.current.value = "", Qm(kk)
      }

      function Qm(kk) {
        (0, jG.l)(kk), (0, LG.g)(), uk.current = 0, mm(!1)
      }

      function hm(kk, mk) {
        0 === uk.current && (Dk.current = Ak.current.value);
        const Gk = (0, jG.i)(uk.current + kk, mk);
        uk.current = Gk.stepsBack, Ak.current.value = 0 === Gk.stepsBack ? Dk.current : Gk.text, setTimeout((() => {
          Ak.current && Ak.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function cm() {
        var kk;
        let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (kk = Vk.current) || void 0 === kk || kk.scroll(mk)
      }
      return (0, hG.e)(!0, gk, "ChatComponent", !0), (0, TG.e)("ChatOpen", gk), (0, ck.useEffect)((() => ((0, LG.o)(gk), () => {
          (0, LG.o)(!1)
        })), [gk]), (0, iG.h)(), (0, dk.h)("appManagerUpdated|menuStack", (() => {
          (0, HG.s)() && Pk(!1)
        })), (0, ck.useEffect)((() => {
          Ak.current.addEventListener("blur", (kk => {
            if (null === Ak.current) return;
            Array.from(document.querySelectorAll(":hover")).some((kk => kk.classList.contains("ChatInputChannel") || kk.classList.contains("ChatMsgSelectWrapper"))) || ((0, cG.isMobile)() && qk.current && "" !== Ak.current.value && Fk.current(), Pk(!1))
          }));
          const kk = kk => {
            Lk.current.contains(kk.target) || (0, JG.k)(kk.target) || Pk(!1)
          };
          document.addEventListener("touchstart", kk, {
            capture: !0
          });
          const mk = kk => {
            (0, nG.l)(kk.target) && (qk.current = !1, Pk(!1))
          };
          document.addEventListener("mousedown", mk, {
            capture: !0
          });
          const Gk = () => {
              clearTimeout(Bk.current), mm(!0)
            },
            Qk = () => {
              clearTimeout(Bk.current), Bk.current = setTimeout((() => {
                mm(!1), cm()
              }), 4e3)
            },
            hk = kk => {
              kk.preventDefault()
            },
            ck = () => {
              (0, cG.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", hk, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", hk, {
                capture: !0
              })), document.pointerLockElement ? (Ck.current && Pk(!1), bk(!0), Nk.current = !1, tk.current && mm(!1), cm()) : bk(!1)
            },
            xk = new SG(ak.current, (() => tk.current));
          Vk.current = xk, ak.current.addEventListener("scroll", xk.onScroll, {
            passive: !0
          }), ak.current.addEventListener("scrollend", xk.onScrollEnd, {
            passive: !0
          }), ak.current.addEventListener("pointermove", (kk => {
            "touch" === kk.pointerType || Nk.current || document.pointerLockElement || (Nk.current = !0, clearTimeout(Bk.current))
          })), ak.current.addEventListener("pointerleave", (kk => {
            "touch" !== kk.pointerType && (Nk.current = !1, tk.current && Qk())
          })), ak.current.addEventListener("pointerdown", (kk => {
            "touch" === kk.pointerType || document.pointerLockElement || (Nk.current = !0, Gk())
          })), ak.current.addEventListener("wheel", (kk => {
            document.pointerLockElement || kk.deltaY >= 0 && Math.abs(ak.current.scrollTop) < 1 || (Gk(), Nk.current || (Bk.current = setTimeout((() => {
              mm(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), ak.current.addEventListener("touchstart", Gk), ak.current.addEventListener("touchend", Qk), ak.current.addEventListener("touchcancel", Qk), document.addEventListener("pointerlockchange", ck);
          const Hk = kk => {
            if (rk.shown && (qk.current || ! function(kk) {
                if ((0, Tk.isTypingInInput)()) return !0;
                const mk = document.activeElement;
                return (mk instanceof HTMLButtonElement || "button" === (null === mk || void 0 === mk ? void 0 : mk.getAttribute("role"))) && ["Enter", " "].includes(kk.key)
              }(kk)) && !(0, IG.f)(Zm.f.stack()) && !ek.gameBridge.latest("connectedGame").replay)
              if (qk.current || !(0, HG.s)()) {
                if (qk.current) {
                  if ("ArrowUp" === kk.code || "ArrowDown" === kk.code) return hm("ArrowUp" === kk.code ? 1 : -1, !1), void kk.stopPropagation();
                  if ("Tab" === kk.code) return jG.d.selectNextChannel(), kk.stopPropagation(), void kk.preventDefault();
                  if (kk.ctrlKey && YG.includes(DG[kk.keyCode])) return kk.preventDefault(), void kk.stopPropagation()
                }
                if ([...aG, "esc"].includes(QG()(kk)))
                  if ("esc" !== QG()(kk)) {
                    if (!qk.current || "/" !== QG()(kk)) {
                      if ("t" === QG()(kk)) {
                        if (qk.current) return void kk.stopPropagation();
                        kk.preventDefault()
                      }
                      qk.current && "" !== Ak.current.value && Fk.current(), kk.repeat || (qk.current || "/" === QG()(kk) && (Ak.current.value = "/", kk.preventDefault()), Pk(!qk.current))
                    }
                  } else qk.current && (Pk(!1), kk.stopPropagation());
                else qk.current && kk.stopPropagation()
              } else aG.includes(QG()(kk)) && !(0, HG.E)() && (kk.preventDefault(), kk.stopPropagation(), (0, HG.f)(kk))
          };
          document.addEventListener("keydown", Hk, {
            capture: !0
          });
          const Jk = ak.current;
          let dk = !1;
          const Zk = new ResizeObserver((() => {
              dk && (dk = !1, cm(!0))
            })),
            jk = () => {
              dk = !0, Zk.unobserve(Jk), Zk.observe(Jk)
            };
          zk.current = jk;
          const Mk = new MutationObserver(jk);
          return Mk.observe(Jk, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", Hk, {
              capture: !0
            }), document.removeEventListener("touchstart", kk, {
              capture: !0
            }), document.removeEventListener("mousedown", mk, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", ck), document.removeEventListener("wheel", hk, {
              capture: !0
            }), zk.current = null, xk.dispose(), Vk.current = null, Mk.disconnect(), Zk.disconnect(), clearTimeout(Bk.current)
          }
        }), []), (0, JG.o)(Ak, {
          open: () => {
            Pk(!0)
          },
          close: () => {
            km()
          },
          submit: () => {
            "" !== Ak.current.value && Gm(), km()
          },
          stepHistory: () => {
            hm(1, !0)
          },
          sendLine: kk => {
            Qm(kk), km()
          },
          selectNextChannel: () => {
            jG.d.selectNextChannel()
          }
        }), (0, ck.useEffect)((() => ((0, LG.p)(sk), () => {
          (0, LG.p)(null)
        })), []), (0, ck.useEffect)((() => {
          var kk;
          (qk.current = gk, Ak.current) && (gk ? (uk.current = 0, Ak.current.focus()) : (Ak.current.blur(), null === (kk = zk.current) || void 0 === kk || kk.call(zk)))
        }), [gk]),
        function(kk, mk) {
          (0, ck.useLayoutEffect)((() => {
            if (!mk) return;
            gG.e.hold(), qG.keyboardUp();
            const Gk = kk.current.closest(".InGameHeaderAndChat"),
              Qk = (0, lG.d)((kk => {
                let {
                  top: mk,
                  height: Qk
                } = kk;
                Gk.style.setProperty("--keyboard-top", `${mk+Qk}px`)
              }));
            return () => {
              Qk(), Gk.style.removeProperty("--keyboard-top"), gG.e.release(), qG.keyboardDown()
            }
          }), [kk, mk])
        }(Lk, gk && mk), (0, jk.jsx)(jk.Fragment, {
          children: (0, jk.jsxs)("div", {
            ref: Lk,
            className: Hk()("Chat", {
              Chatting: gk,
              UnderTouchInventory: nk,
              LinesWait: nk && !gk,
              ClosedOverPostMatch: Qk && !gk,
              MinTouchText: xk && mk
            }),
            "data-camera-keeper": gk && (hk || ik) ? "" : void 0,
            children: [(0, jk.jsx)("div", {
              ref: ak,
              className: Hk()("ChatMessages", {
                HideScrollbar: !Yk && !gk,
                NoScrolling: !(0, cG.isMobile)() && Kk,
                LinesLimited: xk && mk && !gk
              }),
              children: (0, jk.jsx)(MG.d, {
                messages: Ik,
                reportedPlayers: vk,
                linesLimited: xk && mk
              })
            }), (mk || Gk) && !Jk && !gk && !nk && (0, jk.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, jk.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": kk("general:chat"),
                ...(0, eG.f)(sk, "pointerup"),
                children: (0, jk.jsx)(Ek.c, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), mk && !xk && (0, jk.jsx)(PG, {})]
            }), (0, jk.jsxs)("div", {
              ref: yk,
              className: "ChatInputWrapper",
              style: {
                display: "" + (gk ? "flex" : "none")
              },
              children: [Sk && (0, jk.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: Sk.elementBgColor
                },
                onClick: kk => {
                  jG.d.selectNextChannel(), Ak.current.focus()
                },
                children: (0, jk.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, jk.jsx)(Zk.d, {
                    text: Sk.elementContent
                  })
                })
              }), Sk && Xk && (0, jk.jsx)(wG, {}), (0, jk.jsx)("input", {
                className: "ChatInput",
                maxLength: Wk.Bc,
                ref: Ak,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": kk("general:chat"),
                placeholder: Sk ? `${Sk.channelName} Chat${"touchOnly"===(0,xG.b)()||Xk?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const YG = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var OG = Gk(4210),
      KG = Gk(4216),
      bG = Gk(42333),
      tG = Gk(7637);
    const BG = "AtFloatingSpot",
      NG = "--floating-stick-size";

    function WG(kk, mk, Gk, Qk) {
      kk.style.display = "";
      const hk = kk.offsetWidth,
        ck = kk.offsetHeight,
        xk = Math.min(Math.max((mk.left + mk.right) / 2 - hk / 2, 8), window.innerWidth - 8 - hk);
      let Hk = mk.top - Gk - ck;
      const Jk = [...Qk].sort(((kk, mk) => mk.top - kk.top));
      for (const dk of Jk) xk < dk.right && xk + hk > dk.left && Hk < dk.bottom && Hk + ck > dk.top && (Hk = dk.top - 8 - ck);
      return Hk < 8 ? (kk.style.display = "none", null) : (kk.style.transform = `translate(${xk-mk.left}px, ${Hk-mk.top}px)`, {
        left: xk,
        top: Hk,
        right: xk + hk,
        bottom: Hk + ck
      })
    }

    function VG(kk) {
      const mk = [];
      for (const Gk of document.querySelectorAll(kk)) {
        const kk = Gk.getBoundingClientRect();
        kk.width > 0 && "visible" === getComputedStyle(Gk).visibility && mk.push(kk)
      }
      return mk
    }

    function zG(kk, mk) {
      return kk.clientX >= mk.left - 8 && kk.clientX <= mk.right + 8 && kk.clientY >= mk.top - 8 && kk.clientY <= mk.bottom + 8
    }
    var AG = Gk(12999);
    const yG = 1e3;
    class FG {
      constructor(kk) {
        this.deps = kk, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(kk) {
        kk && "armed" === this.phase ? this.setPhase("ready") : kk || "ready" !== this.phase || this.setPhase("armed")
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
      hold(kk, mk) {
        this.suspended || (this.offered ? mk || this.setPhase("idle") : kk && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), yG)) : kk || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(kk) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const mk = this.phase;
        this.phase = kk, this.deps.onPhase(kk, mk)
      }
    }
    const fG = 25 * Math.PI / 180,
      rG = 45 * Math.PI / 180;
    class sG extends FG {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(kk, mk, Gk) {
        this.speed = Gk;
        const Qk = Math.hypot(kk, mk),
          hk = Qk > 0 ? Math.acos(Math.min(1, -mk / Qk)) : Math.PI;
        this.hold(Qk >= .8 && hk <= fG, Qk >= .5 && hk <= rG)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var kQ = Gk(4322);

    function mQ(kk) {
      return kk.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const GQ = (0, ck.forwardRef)((function(kk, mk) {
      let {
        className: Gk
      } = kk;
      const Qk = "round" === (0, kQ.rb)().hudShape;
      return (0, jk.jsx)("svg", {
        className: Gk,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, jk.jsx)("rect", {
          ref: mk,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: Qk ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var QQ = Gk(1542);

    function hQ(kk, mk) {
      const Gk = (0, ck.useRef)(mk);
      Gk.current = mk;
      const Qk = (0, ck.useRef)(kk);
      Qk.current = kk, (0, ck.useEffect)((() => {
        if (!kk) return;
        const mk = kk => {
            Gk.current(kk)
          },
          Qk = () => {
            "hidden" === document.visibilityState && mk({
              cause: "hidden"
            })
          },
          hk = () => {
            mk({
              cause: "blur"
            })
          };
        let ck = window.innerWidth;
        const xk = () => {
            const kk = window.innerWidth !== ck;
            ck = window.innerWidth, mk({
              cause: "resize",
              widthChanged: kk
            })
          },
          Hk = (0, QQ.u)((kk => {
            let {
              keepsMovement: Gk
            } = kk;
            mk({
              cause: "unlock",
              keepsMovement: Gk
            })
          }));
        return document.addEventListener("visibilitychange", Qk), window.addEventListener("blur", hk), window.addEventListener("resize", xk), () => {
          Hk(), document.removeEventListener("visibilitychange", Qk), window.removeEventListener("blur", hk), window.removeEventListener("resize", xk)
        }
      }), [kk]), (0, Ak.e)("localPlayerAliveSet", (() => {
        Qk.current && Gk.current({
          cause: "aliveSet"
        })
      }))
    }

    function cQ(kk, mk) {
      const Gk = (0, ck.useRef)(null),
        Qk = (0, ck.useRef)(mk);
      return Qk.current = mk, (0, ck.useEffect)((() => {
        if (!kk) return;
        const {
          create: mk,
          elementRef: hk,
          ringRef: ck,
          classPrefix: xk
        } = Qk.current, Hk = {
          charging: `${xk}Charging`,
          armed: `${xk}Armed`,
          ready: `${xk}Ready`,
          locked: `${xk}Locked`
        };
        let Jk = null;
        const dk = mk({
          onPhase: (kk, mk) => {
            const Gk = hk.current;
            if (null !== Gk) {
              for (const [mk, Qk] of Object.entries(Hk)) Gk.classList.toggle(Qk, mk === kk);
              if ("charging" === kk) Jk = mQ(ck.current);
              else if ("idle" === kk) {
                var xk;
                null === (xk = Jk) || void 0 === xk || xk.cancel(), Jk = null
              }
              var dk, Zk;
              if ("armed" === kk && "charging" === mk && Qk.current.onArmed(), "ready" === kk && AG.d.play("lockReady"), "locked" === kk) AG.d.play("lockLocked"), null === (dk = (Zk = Qk.current).onLocked) || void 0 === dk || dk.call(Zk);
              "locked" === mk && Qk.current.onUnlocked()
            }
          }
        });
        return Gk.current = dk, () => {
          dk.cancel(), Gk.current = null
        }
      }), [kk]), hQ(kk, (kk => {
        const mk = Gk.current;
        if (null === mk) return;
        const {
          keptBehindMovementPanels: hk,
          resizeEnds: ck
        } = Qk.current;
        "unlock" === kk.cause && kk.keepsMovement && hk || "resize" === kk.cause && !(ck && kk.widthChanged) ? mk.suspendArming() : mk.suspend()
      })), Gk
    }
    const xQ = "data-joystick-tap";

    function HQ(kk) {
      var mk, Gk;
      const Qk = null === (mk = (Gk = kk).closest) || void 0 === mk ? void 0 : mk.call(Gk, `[${xQ}]`);
      return Qk instanceof HTMLElement ? Qk : null
    }
    class JQ {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var kk, mk;
        return null !== (kk = null === (mk = this.tap) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : null
      }
      land(kk, mk) {
        null === this.tap && (this.tap = {
          key: kk,
          id: mk.identifier,
          x: mk.clientX,
          y: mk.clientY
        }, (0, Pm.i)(kk, !0))
      }
      slidFrom(kk) {
        const mk = this.tap,
          Gk = mk ? kk.find((kk => kk.identifier === mk.id)) : void 0;
        return !Gk || Math.hypot(Gk.clientX - mk.x, Gk.clientY - mk.y) <= 12 ? null : (this.end(!1), {
          identifier: mk.id,
          clientX: mk.x,
          clientY: mk.y
        })
      }
      end(kk) {
        const mk = this.tap;
        mk && (this.tap = null, (0, Pm.i)(mk.key, !1), kk && mk.key.click())
      }
    }
    var dQ = Gk(4402);

    function ZQ(kk, mk, Gk) {
      const Qk = function(kk, mk, Gk) {
        const Qk = Gk.map((Gk => ({
            left: Math.max(0, Gk.left),
            top: Math.max(0, Gk.top),
            right: Math.min(kk, Gk.right),
            bottom: Math.min(mk, Gk.bottom)
          }))).filter((kk => kk.right > kk.left && kk.bottom > kk.top)),
          hk = [...new Set([0, mk, ...Qk.flatMap((kk => [kk.top, kk.bottom]))])].sort(((kk, mk) => kk - mk)),
          ck = [];
        for (let xk = 0; xk < hk.length - 1; xk++) {
          const mk = hk[xk],
            Gk = hk[xk + 1],
            Hk = Qk.filter((kk => kk.top <= mk && kk.bottom >= Gk)).map((kk => [kk.left, kk.right])).sort(((kk, mk) => kk[0] - mk[0]));
          let Jk = 0;
          for (const [kk, Qk] of Hk) kk > Jk && ck.push({
            left: Jk,
            top: mk,
            right: kk,
            bottom: Gk
          }), Jk = Math.max(Jk, Qk);
          Jk < kk && ck.push({
            left: Jk,
            top: mk,
            right: kk,
            bottom: Gk
          })
        }
        return ck
      }(kk, mk, Gk);
      if (0 === Qk.length) return 'path("M0 0Z")';
      if (1 === Qk.length && 0 === Qk[0].left && 0 === Qk[0].top && Qk[0].right === kk && Qk[0].bottom === mk) return "";
      const hk = kk => Math.round(10 * kk) / 10;
      return `path("${Qk.map((kk=>`M${hk(kk.left)} ${hk(kk.top)}H${hk(kk.right)}V${hk(kk.bottom)}H${hk(kk.left)}Z`)).join("")}")`
    }

    function jQ(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const hk = [],
        ck = 2 * Gk / Qk;
      for (let xk = 0; xk < Qk; xk++) {
        const Qk = mk - Gk + xk * ck,
          Hk = Qk + ck,
          Jk = Math.min(Math.max(mk, Qk), Hk) - mk,
          dk = Math.sqrt(Math.max(0, Gk * Gk - Jk * Jk));
        hk.push({
          left: kk - dk,
          top: Qk,
          right: kk + dk,
          bottom: Hk
        })
      }
      return hk
    }
    var MQ = Gk(13012);

    function nQ(kk) {
      const mk = kk.getBoundingClientRect(),
        Gk = {
          left: mk.left,
          top: mk.top,
          right: mk.right,
          bottom: mk.bottom
        },
        Qk = (0, bG.i)(kk);
      if (Qk.whole) return [Gk];
      const hk = function(kk) {
          const mk = kk.right - kk.left,
            Gk = kk.bottom - kk.top,
            Qk = Math.min(mk, Gk) / 2,
            hk = (kk.left + kk.right) / 2,
            ck = (kk.top + kk.bottom) / 2;
          return mk >= Gk ? [{
            left: kk.left + Qk,
            top: kk.top,
            right: kk.right - Qk,
            bottom: kk.bottom
          }, ...jQ(kk.left + Qk, ck, Qk), ...jQ(kk.right - Qk, ck, Qk)] : [{
            left: kk.left,
            top: kk.top + Qk,
            right: kk.right,
            bottom: kk.bottom - Qk
          }, ...jQ(hk, kk.top + Qk, Qk), ...jQ(hk, kk.bottom - Qk, Qk)]
        }(Gk),
        ck = Qk.keyBox;
      if (ck) {
        const kk = (Gk.left + Gk.right) / 2,
          mk = (Gk.top + Gk.bottom) / 2;
        hk.push({
          left: kk - ck.width / 2,
          top: mk - ck.height / 2,
          right: kk + ck.width / 2,
          bottom: mk + ck.height / 2
        })
      }
      return hk
    }

    function eQ(kk) {
      const mk = kk.getBoundingClientRect();
      return 0 === mk.width && 0 === mk.height || "visible" !== getComputedStyle(kk).visibility ? [] : [(0, MQ.s)(mk, 44)]
    }

    function XQ(kk, mk) {
      (0, ck.useEffect)((() => {
        const Gk = kk.current;
        if (!mk || !Gk) return;
        const Qk = () => {
          const kk = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            mk = kk.find((kk => kk.classList.contains("TouchInteractHit")));
          mk !== hk && (hk && ck.unobserve(hk), hk = mk, mk && ck.observe(mk));
          const Qk = Array.from(document.querySelectorAll(Um.b)),
            xk = [...kk.flatMap((kk => nQ(kk))), ...Qk.flatMap(eQ)],
            Hk = function(kk, mk) {
              const Gk = mk.map((mk => ({
                left: mk.left - kk.left,
                top: mk.top - kk.top,
                right: mk.right - kk.left,
                bottom: mk.bottom - kk.top
              })));
              return ZQ(Math.ceil(kk.width), Math.ceil(kk.height), Gk)
            }(Gk.getBoundingClientRect(), xk);
          Gk.style.clipPath !== Hk && (Gk.style.clipPath = Hk)
        };
        let hk;
        const ck = new ResizeObserver((() => {
          Qk()
        }));
        Qk(), ck.observe(Gk);
        const xk = Gk.closest(".InGameUi"),
          Hk = new MutationObserver(Qk);
        xk && Hk.observe(xk, {
          attributes: !0,
          attributeFilter: ["class", nG.j]
        });
        const Jk = [(0, nk.n)(em.e, Qk), (0, nk.n)(Um.n, Qk), (0, nk.n)(Um.d, Qk)];
        return () => {
          ck.disconnect(), Hk.disconnect();
          for (const kk of Jk) kk();
          Gk.style.clipPath = ""
        }
      }), [kk, mk])
    }
    var UQ = Gk(6853);

    function gQ(kk) {
      let {
        onMove: mk,
        mode: Gk,
        speedCurve: Qk,
        autorun: hk = !1,
        keys: xk
      } = kk;
      const Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null),
        dk = (0, ck.useRef)(null),
        Zk = (0, ck.useRef)(null),
        Mk = (0, ck.useRef)(null),
        Xk = (0, ck.useRef)(null),
        Uk = (0, ck.useRef)(new JQ).current,
        gk = (0, ck.useRef)(null),
        lk = (0, ck.useRef)(null),
        qk = (0, ck.useRef)(null),
        Ck = (0, ck.useRef)(!1),
        Pk = (0, ck.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: Lk
        } = (0, Rk.F)(),
        ik = (0, UQ.p)(Gk),
        Ik = (0, pk.o)(["notchSize"]).notchSize,
        Tk = Ik.left,
        vk = (0, ck.useRef)(16),
        Sk = (0, dQ.h)(),
        [uk, Dk, ak] = "pinned" === Gk ? (0, kQ.m)("joystick") : (0, kQ.C)(Sk.hudElements, "joystick"),
        wk = "pinned" === Gk ? null : Sk.hudSafe,
        Yk = Math.max(UQ.m, UQ.n * ak);
      XQ(Jk, "pinned" !== Gk);
      const Ok = function(kk, mk, Gk, Qk, hk) {
        const xk = (0, ck.useRef)(null),
          Hk = () => {
            clearInterval(xk.current), xk.current = null
          },
          Jk = cQ(kk, {
            create: kk => new sG(kk),
            elementRef: mk,
            ringRef: Gk,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: hk,
            onLocked: () => {
              xk.current = setInterval((() => {
                ek.gameBridge.lookup("dropAhead", null) && (AG.d.play("autorunLedgeStop"), Jk.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Hk(), Qk()
            }
          });
        return (0, ck.useEffect)((() => Hk), []), Jk
      }(hk, dk, gk, (() => {
        Ak(), zk()
      }), (() => {
        Kk(), null === qk.current && Ok.current.suspend()
      }));

      function Kk() {
        const kk = dk.current.getBoundingClientRect();
        qk.current = WG(lk.current, kk, 80, VG(`.TouchInventoryKey, .TouchSprintKey, ${Um.b}`)), Ck.current = null !== qk.current && zG(Pk.current, qk.current)
      }

      function bk() {
        const {
          innerWidth: kk,
          innerHeight: mk
        } = window, Gk = (0, Um.y)(wk, kk, mk, (0, Um.D)(Ik, kk, mk), vk.current);
        return {
          left: Gk[3],
          bottom: Gk[2]
        }
      }

      function tk() {
        const {
          innerWidth: kk,
          innerHeight: mk
        } = window, Gk = bk(), Qk = Tk * kk / 100 + Gk.left, hk = Hk.current.offsetHeight || mk, ck = ((0, Cm.g)(kk, mk) ? UQ.g : UQ.e) + Gk.bottom;
        return {
          x: Math.min(kk - Yk, Math.max(Yk, Qk + UQ.i + uk * kk)),
          y: Math.min(hk - Yk, Math.max(Yk, hk - ck + Dk * hk))
        }
      }

      function Bk(kk) {
        dk.current.style.transform = `translate(${kk.x-Yk}px, ${kk.y-Yk}px)`
      }

      function Nk(kk) {
        const mk = dk.current;
        mk.classList.add("Resting"), mk.classList.remove("AutorunHome"), mk.classList.toggle("Returning", kk), mk.style.display = "fixed_hidden" === Gk ? "none" : "block", Bk(tk())
      }

      function Wk() {
        var kk;
        if (null !== (kk = Ok.current) && void 0 !== kk && kk.locked) {
          const kk = dk.current;
          kk.classList.remove("Resting", "Returning"), kk.classList.add("AutorunHome"), kk.style.display = "block", Bk(tk())
        } else Nk(!1)
      }
      const Vk = (0, ck.useRef)({
        rehomeFixed: Wk,
        release: yk
      });

      function zk() {
        ik ? Nk("fixed_shown" === Gk) : "floating" === Gk && (dk.current.style.display = "none"), mk({
          x: 0,
          y: 0
        })
      }

      function Ak() {
        Xk.current = null, Mk.current = null, dk.current.classList.remove("Held"), Zk.current.style.transform = "translate(-50%, -50%)"
      }

      function yk(kk) {
        Ak();
        const Gk = Ok.current;
        kk && null !== Gk && void 0 !== Gk && Gk.lift() ? mk({
          x: 0,
          y: -Gk.lockedSpeed
        }) : (null === Gk || void 0 === Gk || Gk.cancel(), zk())
      }

      function Fk(kk) {
        var mk;
        if (null === (mk = Ok.current) || void 0 === mk || mk.startTouch(), dk.current.classList.add("Held"), dk.current.classList.remove(BG), "pinned" === Gk) {
          const kk = dk.current.getBoundingClientRect();
          Mk.current = {
            x: kk.left + kk.width / 2,
            y: kk.top + kk.height / 2
          }
        } else {
          Mk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, dk.current.classList.remove("Resting", "Returning", "AutorunHome"), dk.current.style.display = "block";
          const mk = Hk.current.getBoundingClientRect();
          Bk({
            x: kk.clientX - mk.left,
            y: kk.clientY - mk.top
          }), hk && (Pk.current = {
            clientX: kk.clientX,
            clientY: kk.clientY
          }, Kk())
        }
      }

      function fk(kk) {
        const Gk = Uk.slidFrom(Array.from(kk.touches));
        Gk && null === Xk.current && (Xk.current = Gk.identifier, Fk(Gk));
        const hk = Array.from(kk.touches).find((kk => kk.identifier === Xk.current));
        if (null === Mk.current || null === Xk.current || (0, Mm.F)(hk)) return;
        const ck = Ok.current,
          xk = hk.clientX - Mk.current.x,
          Hk = hk.clientY - Mk.current.y,
          Jk = Math.hypot(xk, Hk),
          dk = Jk > 0 ? Math.min(1, Yk / Jk) : 0,
          jk = xk * dk,
          nk = Hk * dk,
          ek = Math.hypot(jk, nk) / Yk,
          gk = Qk && ek > 0 ? Qk(ek) / ek : 1;
        Zk.current.style.transform = `translate(calc(-50% + ${jk}px), calc(-50% + ${nk}px))`;
        const lk = jk / Yk,
          pk = nk / Yk;
        if (mk({
            x: lk * gk,
            y: pk * gk
          }), null !== ck && null !== qk.current) {
          ck.move(lk, pk, ek * gk), Pk.current = {
            clientX: hk.clientX,
            clientY: hk.clientY
          };
          const kk = Ck.current;
          Ck.current = zG(hk, qk.current), Ck.current !== kk && ck.target(Ck.current)
        }
      }
      return Vk.current = {
          rehomeFixed: Wk,
          release: yk
        }, (0, ck.useLayoutEffect)((() => {
          if (!ik) return;
          const kk = () => {
            vk.current = (0, Um.I)(document)
          };
          kk(), null === Xk.current && Vk.current.rehomeFixed();
          const mk = () => {
              kk(), null === Xk.current && Vk.current.rehomeFixed()
            },
            Gk = new ResizeObserver(mk);
          Gk.observe(Hk.current);
          const Qk = (0, nk.n)(Um.d, mk),
            hk = dk.current;
          return () => {
            Gk.disconnect(), Qk(), hk.classList.remove("Resting", "Returning", "AutorunHome"), null === Xk.current && (hk.style.display = "", hk.style.transform = "")
          }
        }), [ik, Gk, Ik, uk, Dk, Yk, wk]),
        function(kk, mk, Gk) {
          (0, ck.useLayoutEffect)((() => {
            const Qk = kk.current;
            if (Qk.classList.toggle(BG, "floating" === mk && "" === Qk.style.display), "floating" !== mk) return;
            const hk = document.documentElement.style;
            return hk.setProperty(NG, 2 * Gk + "px"), () => {
              hk.removeProperty(NG)
            }
          }), [kk, mk, Gk])
        }(dk, Gk, Yk), (0, ck.useEffect)((() => {
          const kk = (kk, mk) => void 0 === mk || null === mk || Array.from(kk.touches).some((kk => kk.identifier === mk)) ? null : {
              lifted: "touchend" === kk.type && Array.from(kk.changedTouches).some((kk => kk.identifier === mk))
            },
            mk = mk => {
              const Gk = kk(mk, Xk.current);
              Gk && Vk.current.release(Gk.lifted);
              const Qk = kk(mk, Uk.touchId);
              Qk && Uk.end(Qk.lifted)
            },
            Gk = () => {
              null !== Xk.current && Vk.current.release(!1), Uk.end(!1)
            },
            Qk = () => {
              "hidden" === document.visibilityState && Gk()
            };
          document.addEventListener("touchstart", mk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", mk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", mk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", mk, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Gk), document.addEventListener("visibilitychange", Qk);
          const hk = (0, QQ.u)((kk => {
            let {
              keepsMovement: mk
            } = kk;
            mk || Gk()
          }));
          return () => {
            hk(), document.removeEventListener("touchstart", mk, {
              capture: !0
            }), document.removeEventListener("touchmove", mk, {
              capture: !0
            }), document.removeEventListener("touchend", mk, {
              capture: !0
            }), document.removeEventListener("touchcancel", mk, {
              capture: !0
            }), window.removeEventListener("blur", Gk), document.removeEventListener("visibilitychange", Qk)
          }
        }), []), (0, ck.useEffect)((() => {
          const kk = Hk.current,
            mk = kk => {
              kk.preventDefault()
            };
          return kk.addEventListener("touchstart", mk, {
            passive: !1
          }), () => {
            kk.removeEventListener("touchstart", mk)
          }
        }), []), (0, jk.jsxs)("div", {
          ref: Hk,
          className: "JoystickZone",
          style: ik && (uk > 0 || ak > 1 || bk().left > 0) ? {
            width: `max(35vw, calc(${Tk+100*uk}vw + ${bk().left+UQ.i+Yk+24}px))`
          } : void 0,
          onTouchStart: function(kk) {
            const mk = Array.from(kk.changedTouches).filter((kk => {
              var mk;
              return null === (mk = Hk.current) || void 0 === mk ? void 0 : mk.contains(kk.target)
            }));
            for (const Qk of mk) {
              const kk = HQ(Qk.target);
              kk && Uk.land(kk, Qk)
            }
            const Gk = mk.find((kk => null === HQ(kk.target)));
            Gk && null === Xk.current && (Xk.current = Gk.identifier, Fk(Gk), fk(kk))
          },
          onTouchMove: fk,
          children: [(0, jk.jsx)("div", {
            ref: Jk,
            className: "JoystickTouchLayer"
          }), (0, jk.jsxs)("div", {
            ref: dk,
            className: "Joystick",
            style: {
              width: 2 * Yk + "px",
              height: 2 * Yk + "px",
              transform: "pinned" === Gk ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, jk.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * Yk + "px",
                height: 2 * Yk + "px"
              }
            }), hk && (0, jk.jsxs)(jk.Fragment, {
              children: [(0, jk.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, jk.jsx)("circle", {
                  ref: gk,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, jk.jsxs)("div", {
                ref: lk,
                className: "AutorunTarget",
                children: [(0, jk.jsx)(Ek.c, {
                  name: "lock"
                }), Lk("settingsMenu:autoRun")]
              })]
            }), (0, jk.jsx)("div", {
              ref: Zk,
              className: "JoystickKnob",
              style: {
                width: `${Yk}px`,
                height: `${Yk}px`
              }
            })]
          }), xk]
        })
    }
    const lQ = .35,
      pQ = .22;

    function qQ(kk) {
      if (kk < .1) return 0;
      if (kk < lQ) {
        const mk = (kk - .1) / (lQ - .1);
        return .06 + .16 * mk * mk
      }
      return kk < .85 ? pQ + .78 * (kk - lQ) / .5 : 1
    }
    var CQ = Gk(42340);
    class oQ extends FG {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(kk, mk) {
        this.start = {
          x: kk,
          y: mk
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(kk, mk, Gk) {
        const Qk = Math.hypot(kk - this.start.x, mk - this.start.y) <= 12;
        this.moved ||= !Qk;
        const hk = null !== Gk && mk < this.start.y - 12 && zG({
          clientX: kk,
          clientY: mk
        }, Gk);
        this.hold(!this.moved, Qk || hk)
      }
    }
    var RQ = Gk(42343);

    function PQ(kk, mk) {
      return null === mk ? null : XG(kk.nativeEvent.changedTouches, mk.id)
    }

    function LQ(kk) {
      let {
        lockable: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), Qk = (0, ck.useRef)(!1);
      (0, CQ.q)(OG.w.Jump, Qk);
      const hk = (0, ck.useRef)(null),
        xk = (0, ck.useRef)(null),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null),
        dk = (0, ck.useRef)(null),
        Zk = (0, ck.useRef)(null),
        Mk = (0, ck.useRef)(!1),
        nk = (kk, mk) => {
          Qk.current = kk, (0, KG.m)(OG.w.Jump, kk, mk)
        },
        ek = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          Qk.current && (hk.current && (0, Pm.i)(hk.current, !1), nk(!1, kk))
        },
        Xk = cQ(mk, {
          create: kk => new oQ(kk),
          elementRef: hk,
          ringRef: xk,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const kk = hk.current.getBoundingClientRect(),
              mk = Hk.current.parentElement,
              Gk = mk.getBoundingClientRect(),
              Qk = {
                left: Gk.left + mk.clientLeft,
                top: Gk.top + mk.clientTop,
                right: Gk.right - mk.clientLeft,
                bottom: Gk.bottom - mk.clientTop
              };
            if (dk.current = WG(Hk.current, Qk, 16, VG(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Um.b}`)), null === dk.current) return void Xk.current.suspend();
            const ck = dk.current;
            Zk.current = {
              left: Math.min(kk.left, ck.left),
              top: ck.top,
              right: Math.max(kk.right, ck.right),
              bottom: kk.bottom
            }, Mk.current = null !== Jk.current && zG({
              clientX: Jk.current.x,
              clientY: Jk.current.y
            }, ck)
          },
          onUnlocked: () => {
            null === Jk.current && ek()
          }
        }),
        Uk = kk => {
          var mk;
          Jk.current = null, null === (mk = Xk.current) || void 0 === mk || mk.cancel(), ek(kk)
        },
        gk = (0, RQ.d)((() => {
          Uk()
        })),
        lk = kk => {
          const mk = Jk.current;
          var Gk;
          return null === mk ? null !== (Gk = Xk.current) && void 0 !== Gk && Gk.locked ? null : "lifted" : PQ(kk, mk) ? "lifted" : UG(kk.nativeEvent.touches, mk.id) ? null : "dropped"
        };
      return (0, jk.jsxs)(CQ.c, {
        ref: hk,
        slot: CQ.f.Jump,
        className: "JumpKey",
        onTouchStart: kk => {
          gk.onTouchStart(kk), (0, Pm.i)(kk.currentTarget, !0), null === Jk.current || UG(kk.nativeEvent.touches, Jk.current.id) || Uk();
          const mk = kk.changedTouches[0];
          var Gk;
          null === Jk.current && mk && (Jk.current = {
            id: mk.identifier,
            x: mk.clientX,
            y: mk.clientY
          }, null === (Gk = Xk.current) || void 0 === Gk || Gk.press(mk.clientX, mk.clientY));
          Qk.current || nk(!0, kk.nativeEvent)
        },
        onTouchMove: kk => {
          const mk = Jk.current,
            Gk = PQ(kk, mk);
          if (!Gk) return;
          const Qk = Xk.current;
          if (null === Qk || void 0 === Qk || Qk.move(Gk.clientX, Gk.clientY, Zk.current), null !== Qk && void 0 !== Qk && Qk.offered) {
            const kk = zG(Gk, dk.current);
            kk !== Mk.current && (Mk.current = kk, Qk.target(kk))
          }
          mk.x = Gk.clientX, mk.y = Gk.clientY
        },
        onTouchEnd: kk => {
          var mk;
          gk.onTouchEnd(kk);
          const Gk = lk(kk);
          null !== Gk && ("dropped" !== Gk ? (Jk.current = null, null !== (mk = Xk.current) && void 0 !== mk && mk.lift() ? (0, Pm.i)(kk.currentTarget, !1) : ek(kk.nativeEvent)) : Uk(kk.nativeEvent))
        },
        onTouchCancel: kk => {
          gk.onTouchCancel(kk), null !== lk(kk) && Uk(kk.nativeEvent)
        },
        children: [(0, jk.jsx)(Ek.c, {
          name: "arrow-up-from-line"
        }), mk && (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, jk.jsx)(Ek.c, {
              name: "lock"
            })
          }), (0, jk.jsx)(GQ, {
            ref: xk,
            className: "JumpLockRing"
          }), (0, jk.jsxs)("div", {
            ref: Hk,
            className: "JumpLockTarget",
            children: [(0, jk.jsx)(Ek.c, {
              name: "lock"
            }), Gk("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var iQ = Gk(2205);

    function IQ(kk) {
      let {
        hidden: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), Qk = (0, qk.n)("useInventory"), hk = (0, ck.useRef)(null), xk = (0, ck.useRef)(null), Hk = (0, ck.useRef)(null), Jk = () => {
        var kk;
        const mk = Hk.current;
        null !== mk && (Hk.current = null, clearTimeout(mk.timer), mk.ring.cancel(), mk.stopWatching(), null === (kk = hk.current) || void 0 === kk || kk.classList.remove("DropKeyCharging"))
      }, dk = () => {
        Jk(), hk.current && (0, Pm.i)(hk.current, !1)
      }, Zk = kk => {
        null !== Hk.current && Hk.current.pointerId !== kk.pointerId || dk()
      };
      (0, Ak.e)("hotbarSlotRequested", Jk), (0, Ak.e)("hotbarScrolled", Jk);
      const Mk = !1 !== Qk;
      hQ(Mk, dk), (0, ck.useEffect)((() => {
        !mk && Mk || dk()
      }), [mk, Mk]), (0, ck.useEffect)((() => Jk), []);
      const nk = (0, RQ.d)(dk, {
        pressesOnPointerDown: !0
      });
      return Mk ? (0, jk.jsxs)(CQ.c, {
        ref: hk,
        slot: CQ.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Gk("touchKeys:drop"),
        ...nk,
        onPointerDown: kk => {
          (0, Pm.i)(kk.currentTarget, !0), "touch" !== kk.pointerType && (0, iQ.c)(kk.currentTarget, kk.pointerId), Jk();
          const mk = kk.nativeEvent;
          if (!(0, KG.c)(OG.w.Drop, mk)) return;
          kk.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Gk
          } = mk, Qk = kk => {
            kk.pointerId !== Gk && dk()
          };
          window.addEventListener("pointerdown", Qk, {
            capture: !0
          });
          let hk = () => {};
          if (null === ek.gameBridge.untilState("hotbar")) {
            const kk = ek.gameBridge.latest("hotbar").selectedSlot;
            hk = ek.gameBridge.subscribe("hotbar", (mk => {
              mk.selectedSlot !== kk && dk()
            }))
          }
          const {
            isTrusted: ck
          } = mk;
          Hk.current = {
            pointerId: Gk,
            ring: mQ(xk.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", Qk, {
                capture: !0
              }), hk()
            },
            timer: setTimeout((() => {
              Jk(), (0, KG.c)(OG.w.DropStack, {
                isTrusted: ck,
                timeStamp: performance.now()
              }) && AG.d.play("lockLocked")
            }), yG)
          }
        },
        onPointerUp: Zk,
        onPointerCancel: Zk,
        onPointerMove: kk => {
          null !== Hk.current && (Hk.current.pointerId !== kk.pointerId || zG(kk, kk.currentTarget.getBoundingClientRect()) || dk())
        },
        children: [(0, jk.jsx)(Ek.c, {
          name: "hand-holding-box"
        }), (0, jk.jsx)(GQ, {
          ref: xk,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var TQ = Gk(12995);

    function vQ(kk) {
      let {
        atHome: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), Qk = (0, TQ.m)((0, qk.n)("runningSpeed"), (0, qk.n)("walkingSpeed")), hk = (0, kQ.v)((0, dQ.h)().hudElements, "sprint"), xk = (0, dk.k)(TQ.d, (0, TQ.h)()), Jk = (0, um.b)();
      return (0, ck.useEffect)((() => {
        Qk && !hk || (0, TQ.k)(!0)
      }), [Qk, hk]), (0, ck.useEffect)((() => () => {
        (0, TQ.k)(!0)
      }), []), !Qk || Jk ? null : (0, jk.jsx)("div", {
        className: Hk()("TouchSprintHit", {
          AtHome: mk
        }),
        role: "switch",
        "aria-checked": xk,
        "aria-label": Gk("touchKeys:sprint"),
        [xQ]: "",
        onClick: () => {
          (0, TQ.k)(!(0, TQ.h)())
        },
        children: (0, jk.jsx)("div", {
          className: Hk()("TouchKey TouchSprintKey", {
            Lit: xk
          }),
          children: (0, jk.jsx)(Ek.c, {
            name: xk ? "person-running" : "person-walking"
          })
        })
      })
    }
    const SQ = new WeakMap;
    class uQ {
      constructor(kk) {
        this.zones = kk, this.followed = new Map, this.onStart = kk => {
          if (this.releaseMissing(kk.touches), kk.target instanceof HTMLCanvasElement)
            for (let Gk = 0; Gk < kk.changedTouches.length; Gk++) {
              var mk;
              const {
                identifier: Qk,
                clientX: hk,
                clientY: ck
              } = kk.changedTouches[Gk];
              this.release(Qk);
              const xk = this.zones.hitZone(hk, ck);
              if (!xk) continue;
              const {
                key: Hk
              } = xk;
              null === (mk = SQ.get(Hk)) || void 0 === mk || mk.cancel();
              const Jk = {
                hit: xk.element,
                key: Hk,
                x: xk.x,
                y: xk.y,
                reach: .6 * xk.radius
              };
              this.followed.set(Qk, Jk), (0, Pm.i)(xk.element, !0), DQ(Jk, hk, ck)
            }
        }, this.onMove = kk => {
          this.releaseMissing(kk.touches);
          for (let mk = 0; mk < kk.changedTouches.length; mk++) {
            const {
              identifier: Gk,
              clientX: Qk,
              clientY: hk
            } = kk.changedTouches[mk], ck = this.followed.get(Gk);
            ck && DQ(ck, Qk, hk)
          }
        }, this.onEnd = kk => {
          for (let mk = 0; mk < kk.changedTouches.length; mk++) this.release(kk.changedTouches[mk].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const kk = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, kk), document.addEventListener("touchmove", this.onMove, kk), document.addEventListener("touchend", this.onEnd, kk), document.addEventListener("touchcancel", this.onEnd, kk), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(kk) {
        for (const mk of [...this.followed.keys()]) UG(kk, mk) || this.release(mk)
      }
      releaseAll() {
        for (const kk of [...this.followed.keys()]) this.release(kk)
      }
      release(kk) {
        const mk = this.followed.get(kk);
        if (!mk) return;
        this.followed.delete(kk);
        for (const hk of this.followed.values())
          if (hk.key === mk.key) return;
        (0, Pm.i)(mk.hit, !1);
        const {
          key: Gk
        } = mk, Qk = Gk.style.translate;
        Gk.style.translate = "", Qk && SQ.set(Gk, Gk.animate({
          translate: [Qk, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function DQ(kk, mk, Gk) {
      let {
        key: Qk,
        x: hk,
        y: ck,
        reach: xk
      } = kk;
      const Hk = mk - hk,
        Jk = Gk - ck,
        dk = Math.min(1, xk / (Math.hypot(Hk, Jk) || 1));
      Qk.style.translate = `${Hk*dk}px ${Jk*dk}px`
    }
    var aQ = Gk(1757);
    const wQ = "threeFingerHintShown",
      EQ = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let YQ = 0,
      OQ = !1;

    function KQ() {
      const kk = new Set;
      let mk = -1 / 0,
        Gk = -1 / 0,
        Qk = null,
        ck = 0;
      const xk = () => {
          kk.clear()
        },
        Hk = xk => {
          if (xk.touches.length > 0) return;
          for (let mk = 0; mk < xk.changedTouches.length; mk++) kk.add(xk.changedTouches[mk].identifier);
          const Hk = kk.size;
          if (Hk < 3 || !(0, QQ.F)()) return;
          if (ck = Hk, null !== Qk) return;
          const Jk = performance.now(),
            dk = mk >= Jk - 200;
          Qk = setTimeout((() => {
            if (Qk = null, !(0, QQ.F)()) return;
            const kk = Gk >= Jk - 200 || document.hidden;
            ! function(kk, mk) {
              var Gk;
              const Qk = (0, cG.getOperatingSystem)();
              YQ < 5 && (YQ++, (0, hk.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === mk ? `${Qk}:${kk}` : `${Qk}:${kk}:${mk}`
              })), null === mk && (OQ || !0 === Ck.j.getItem(wQ) || (OQ = !0, Ck.j.setItem(wQ, !0), aQ.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Gk = EQ[Qk]) && void 0 !== Gk ? Gk : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(ck, kk ? "hide" : dk ? "blur" : null)
          }), 500)
        },
        Jk = () => {
          Gk = performance.now()
        },
        dk = () => {
          mk = performance.now()
        },
        Zk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", xk, Zk), document.addEventListener("touchcancel", Hk, Zk), document.addEventListener("visibilitychange", Jk), window.addEventListener("blur", dk), window.addEventListener("resize", Jk), window.addEventListener("orientationchange", Jk), () => {
        document.removeEventListener("touchstart", xk, Zk), document.removeEventListener("touchcancel", Hk, Zk), document.removeEventListener("visibilitychange", Jk), window.removeEventListener("blur", dk), window.removeEventListener("resize", Jk), window.removeEventListener("orientationchange", Jk), null !== Qk && clearTimeout(Qk)
      }
    }
    var bQ = Gk(42347);
    const tQ = () => {
      const kk = (0, Sm.i)(),
        mk = (0, fk.w)(),
        Gk = (0, Nk.i)();
      return kk || mk || Gk
    };

    function BQ(kk) {
      (0, bG.q)(kk.x, kk.y), 0 === kk.x && 0 === kk.y || nk.l.Ij("stickMoved")
    }
    const NQ = (0, ck.memo)((function() {
        const kk = tQ(),
          mk = (0, um.b)(),
          {
            joystickMode: Gk,
            touchSpeedCurve: Qk,
            autorun: hk
          } = (0, pk.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, ck.useEffect)((() => ((0, tG.j)(OG.z.TouchControls, OG.z.TouchControls), () => {
          (0, tG.j)(OG.z.TouchControls, 0), (0, bG.q)(0, 0)
        })), []), (0, ck.useEffect)(KQ, []), (0, jk.jsx)("div", {
          className: Hk()("TouchMovementWrapper", {
            Hidden: kk,
            UnderInventory: mk
          }),
          "data-camera-keeper": "",
          children: (0, jk.jsx)(gQ, {
            onMove: BQ,
            mode: Gk,
            speedCurve: Qk ? qQ : void 0,
            autorun: hk,
            keys: (0, jk.jsx)(vQ, {
              atHome: !(0, UQ.p)(Gk)
            })
          })
        })
      })),
      WQ = (0, ck.memo)((function() {
        const kk = tQ(),
          mk = (0, um.b)(),
          Gk = kk || mk,
          {
            clientEscMenuOptions: Qk
          } = (0, pk.o)(["clientEscMenuOptions"]),
          hk = Qk.touchActionButtons;
        (0, ck.useEffect)((() => new uQ(bG.m).start()), []), (0, ck.useEffect)((() => {
          nk.l.Ij(em.e)
        }), [Gk]);
        const xk = (0, ck.useRef)(null),
          Jk = (0, qm.i)(hk, xk);
        return (0, jk.jsxs)("div", {
          ref: xk,
          className: Hk()("TouchComponentsButtons", {
            Hidden: Gk
          }),
          "data-camera-keeper": "",
          children: [(0, jk.jsx)(LQ, {
            lockable: Qk.jumpLock && !Gk
          }), (0, jk.jsx)(Qh, {
            hidden: Gk,
            actionButtons: hk,
            contextSlots: Jk
          }), (0, jk.jsx)(VQ, {}), (0, jk.jsx)(zQ, {}), (0, jk.jsx)(IQ, {
            hidden: Gk
          })]
        })
      }));

    function VQ() {
      const kk = (0, qk.n)("canCrouch"),
        mk = (0, Ak.l)("crouching"),
        {
          keyRef: Gk,
          handlers: Qk
        } = (0, CQ.p)(OG.w.Crouch, !1 !== kk),
        hk = (0, bQ.h)();
      return !1 === kk ? null : (0, jk.jsx)(CQ.c, {
        ref: Gk,
        slot: CQ.f.Crouch,
        className: Hk()("CrouchKey", {
          CrouchKeyHinted: hk
        }),
        lit: mk,
        ...Qk,
        children: (0, jk.jsx)(Ek.c, {
          name: "arrow-down-to-line"
        })
      })
    }

    function zQ() {
      const {
        t: kk
      } = (0, Rk.F)(), mk = (0, qk.n)("canUseZoomKey"), {
        keyRef: Gk,
        handlers: Qk
      } = (0, CQ.p)(OG.w.Zoom, !1 !== mk);
      return !1 === mk ? null : (0, jk.jsx)(CQ.c, {
        ref: Gk,
        slot: CQ.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": kk("touchKeys:zoom"),
        ...Qk,
        children: (0, jk.jsx)(Ek.c, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const AQ = [{
        icon: "arrows-rotate"
      }],
      yQ = [{
        icon: "Arrow"
      }],
      FQ = [{
        icon: "crosshairs"
      }],
      fQ = [{
        icon: "swords"
      }],
      rQ = [{
        icon: "hand-back-point-up"
      }],
      sQ = [{
        icon: "Firecracker"
      }];

    function kh(kk, mk, Gk, Qk) {
      return {
        id: JSON.stringify(mk),
        render: hk => (0, jk.jsx)(hh, {
          code: kk,
          slot: hk,
          icon: mk,
          label: Qk,
          hidden: Gk
        })
      }
    }

    function mh(kk, mk) {
      return {
        id: "fly",
        render: Gk => (0, jk.jsx)(Gh, {
          slot: Gk,
          flying: kk,
          label: mk
        })
      }
    }

    function Gh(kk) {
      let {
        slot: mk,
        flying: Gk,
        label: Qk
      } = kk;
      return (0, jk.jsx)(CQ.c, {
        slot: mk,
        className: "FlyKey",
        lit: Gk,
        label: Qk,
        ...(0, CQ.l)(((kk, mk) => {
          (0, KG.m)(OG.w.Fly, kk, mk)
        })),
        children: (0, jk.jsx)(Ek.c, {
          name: "feather-pointed"
        })
      })
    }

    function Qh(kk) {
      var mk, Gk, Qk, hk, ck, xk;
      let {
        hidden: Hk,
        actionButtons: Jk,
        contextSlots: dk
      } = kk;
      const {
        t: Zk
      } = (0, Rk.F)(), {
        gun: Mk,
        aimable: nk,
        chargeName: ek,
        dashName: Xk
      } = (0, Ak.l)("heldItemAim"), Uk = (0, Ak.l)("gliderBoostFuel"), {
        canFly: gk,
        flying: lk
      } = (0, Ak.l)("flight"), pk = (0, qk.n)("touchscreenActionButton"), Ck = (0, kQ.v)((0, dQ.h)().hudElements, "extra"), Pk = Mk ? AQ : pk, Lk = nk ? {
        icon: yQ,
        label: Zk("touchKeys:aim")
      } : null, ik = null !== ek ? {
        icon: [{
          icon: ek
        }]
      } : null, Ik = null !== Xk ? {
        icon: [{
          icon: Xk
        }],
        label: Zk("touchKeys:dash"),
        zone: bG.e.Use
      } : null, Tk = Mk && Lk ? {
        icon: fQ,
        label: Zk("touchKeys:fire")
      } : null, vk = null !== (mk = null !== (Gk = null !== Tk && void 0 !== Tk ? Tk : Lk) && void 0 !== Gk ? Gk : ik) && void 0 !== mk ? mk : Ik, Sk = null !== (Qk = null === (hk = null !== (ck = null !== ik && void 0 !== ik ? ik : Lk) && void 0 !== ck ? ck : Ik) || void 0 === hk ? void 0 : hk.icon) && void 0 !== Qk ? Qk : rQ, uk = [!Jk && vk ? kh(null !== (xk = vk.zone) && void 0 !== xk ? xk : bG.e.Action2, vk.icon, Hk, vk.label) : null, Mk ? kh(bG.e.Action3, FQ, Hk, Zk("touchKeys:scope")) : null, gk ? mh(lk, Zk("touchKeys:fly")) : null];
      return (0, jk.jsxs)(jk.Fragment, {
        children: [Pk && (0, jk.jsx)(hh, {
          code: bG.e.Action1,
          slot: CQ.f.Game,
          icon: Pk,
          label: Mk ? Zk("touchKeys:reload") : void 0,
          hidden: Hk
        }, JSON.stringify(Pk)), Jk && (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)(hh, {
            code: bG.e.Attack,
            slot: CQ.f.Attack,
            icon: fQ,
            name: Zk("touchKeys:attack"),
            hidden: Hk
          }), (!Mk || Ck) && (0, jk.jsx)(hh, {
            code: bG.e.Use,
            slot: CQ.f.Use,
            icon: Sk,
            name: Zk("touchKeys:use"),
            hidden: Hk
          })]
        }), (0, CQ.h)(uk, dk), Uk > 0 && (0, jk.jsx)(hh, {
          code: bG.e.Boost,
          slot: CQ.f.Context,
          className: "BoostKey",
          icon: sQ,
          label: Zk("touchKeys:boost", {
            fuel: Uk > 99 ? "99+" : Uk
          }),
          hidden: Hk
        })]
      })
    }

    function hh(kk) {
      let {
        code: mk,
        slot: Gk,
        icon: Qk,
        label: hk,
        name: ck,
        hidden: xk,
        className: Jk
      } = kk;
      const dk = (0, CQ.t)(mk, xk);
      return (0, jk.jsx)(CQ.c, {
        ref: dk,
        slot: Gk,
        className: Hk()("TouchActionKey", Jk),
        canvasZone: !0,
        label: hk,
        role: void 0 !== ck ? "img" : void 0,
        "aria-label": ck,
        children: (0, jk.jsx)(Zk.d, {
          text: Qk
        })
      })
    }
    var ch = Gk(3951),
      xh = Gk(1098),
      Hh = Gk(42135),
      Jh = Gk(1365),
      dh = Gk.n(Jh);

    function Zh(kk) {
      return "string" === typeof kk ? kk : "str" in kk && "string" === typeof kk.str ? kk.str : null
    }

    function jh(kk) {
      let mk = null,
        Gk = !1;
      for (let ck = 0; ck < kk.length; ck++) {
        const xk = Zh(kk[ck]);
        if (null === xk) continue;
        const Hk = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(xk);
        if (null !== mk || null === Hk && /\d/.test(xk)) return null;
        if (null !== Hk && (Gk || Hk[1].includes("+"))) {
          var Qk, hk;
          const kk = null !== (Qk = null === (hk = Hk[3]) || void 0 === hk ? void 0 : hk.length) && void 0 !== Qk ? Qk : 0;
          mk = {
            part: ck,
            before: Hk[1],
            amount: Number(0 === kk ? Hk[2] : `${Hk[2]}.${Hk[3]}`),
            decimals: kk
          }
        }
        Gk ||= xk.includes("+")
      }
      return mk
    }

    function Mh(kk) {
      return "string" === typeof kk ? "" : {
        ...kk,
        str: ""
      }
    }

    function nh(kk, mk) {
      const Gk = jh(kk),
        Qk = jh(mk);
      if (null === Gk || null === Qk || kk.length !== mk.length || Gk.part !== Qk.part || Gk.before !== Qk.before) return null;
      if (!kk.every(((kk, Qk) => Qk === Gk.part ? dh()(Mh(kk), Mh(mk[Qk])) : dh()(kk, mk[Qk])))) return null;
      const hk = Math.max(Gk.decimals, Qk.decimals);
      if (hk > 20) return null;
      const ck = (Gk.amount + Qk.amount).toFixed(hk);
      if (Number(ck) > Number.MAX_SAFE_INTEGER) return null;
      const xk = `${Gk.before}${0===hk?ck:ck.replace(/\.?0+$/,"")} XP`;
      return kk.map(((kk, mk) => mk !== Gk.part ? kk : "string" === typeof kk ? xk : {
        ...kk,
        str: xk
      }))
    }

    function eh(kk) {
      return null !== jh(kk)
    }
    const Xh = (0, ck.memo)((function() {
      (0, Ik.d)();
      const kk = (0, ck.useRef)([]),
        mk = (0, Kk.e)(),
        Gk = (0, ck.useRef)(0),
        Qk = (0, ck.useRef)(0),
        hk = (0, ck.useRef)([]),
        xk = (0, ck.useRef)(null);

      function Hk(mk) {
        kk.current = kk.current.filter((kk => kk.id !== mk))
      }

      function Jk(Gk, Qk, hk, ck, xk) {
        if (xk && eh(Gk)) {
          const mk = kk.current.filter((kk => kk.isMessage && eh(kk.content)));
          mk.length >= 6 && (clearTimeout(mk[0].removeTimeout), Hk(mk[0].id))
        }
        const Jk = (0, xh.h)(),
          dk = setTimeout((() => {
            Hk(Jk), mk()
          }), ck);
        ek.gameBridge.send("recordFlyingMiddleText", {
          content: Gk,
          oc: Qk,
          angle: hk,
          Rc: ck
        }), kk.current.push({
          id: Jk,
          content: Gk,
          oc: Qk,
          Rc: ck,
          removeTimeout: dk,
          angle: hk,
          isMessage: xk
        }), mk()
      }
      return (0, Ak.e)("shotDamageToShow", (kk => {
        let {
          damage: mk,
          wasCrit: Gk,
          distance: Qk
        } = kk;
        const hk = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Jk(Gk ? [{
          str: mk.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [mk.toString()], Qk, hk, 1e3, !1)
      })), (0, dk.h)("flyingMiddleMessage", (kk => {
        let {
          content: mk,
          oc: ck,
          Rc: Hk
        } = kk, dk = !1;
        for (let Gk = hk.current.length - 1; Gk >= 0 && !dk; Gk--) {
          const kk = hk.current[Gk],
            Qk = kk.oc === ck && kk.Rc === Hk ? nh(kk.content, mk) : null;
          null !== Qk && (kk.content = Qk, dk = !0)
        }
        dk || hk.current.push({
          content: mk,
          oc: ck,
          Rc: Hk
        });
        const Zk = () => {
          const {
            content: kk,
            oc: mk,
            Rc: ck
          } = hk.current.shift(), xk = function(kk) {
            const mk = -Math.PI / 4,
              Gk = Math.PI / 4,
              Qk = Gk - mk,
              hk = (1 + Math.sqrt(5)) / 2,
              ck = 2 * Math.PI / (hk * hk);
            let xk = kk + ck;
            for (; xk > Gk;) xk -= Qk;
            for (; xk < mk;) xk += Qk;
            const Hk = Math.PI / 6;
            if (Math.abs(xk - kk) < Hk) {
              xk = kk + (Math.sign(xk - kk) || 1) * Hk, xk > Gk && (xk = kk - Hk), xk < mk && (xk = kk + Hk)
            }
            return xk
          }(Qk.current);
          Qk.current = xk, Gk.current = Date.now(), Jk(kk, mk, xk, ck, !0)
        };
        if (!xk.current) {
          const kk = () => {
            hk.current.length > 0 && Zk(), 0 === hk.current.length && (clearInterval(xk.current), xk.current = null)
          };
          xk.current = setInterval(kk, 200), Gk.current + 200 < Date.now() && kk()
        }
        for (; hk.current.length > 4;) Zk()
      })), (0, dk.h)("forceFlyingMiddleMessage", (kk => {
        let {
          content: mk,
          oc: Gk,
          angle: Qk,
          Rc: hk
        } = kk;
        Jk(mk, Gk, Qk, hk, !0)
      })), (0, ck.useEffect)((() => () => {
        clearInterval(xk.current), xk.current = null;
        for (const mk of kk.current) clearTimeout(mk.removeTimeout)
      }), []), (0, Hh.g)(kk.current.some((kk => kk.isMessage))), (0, jk.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: kk.current.map((kk => {
          const {
            id: mk,
            content: Gk,
            oc: Qk,
            Rc: hk,
            angle: ck
          } = kk;
          return kk.pos || (kk.pos = function(kk, mk) {
            const Gk = 50 / (kk ** .7 * .35);
            return {
              x: Gk * Math.sin(mk),
              y: -Gk * Math.cos(mk)
            }
          }(Qk, ck)), (0, jk.jsx)(Uh, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: hk,
            enterActiveStyle: {
              transform: `translate(${kk.pos.x}vw, ${kk.pos.y}vh)`,
              transition: `transform ${hk}ms ease-out`
            },
            children: (0, jk.jsx)("div", {
              children: (0, jk.jsx)(Zk.d, {
                text: Gk
              })
            })
          }, mk)
        }))
      })
    }));

    function Uh(kk) {
      let {
        children: mk,
        className: Gk,
        classNames: Qk,
        timeout: hk,
        enterActiveStyle: xk
      } = kk;
      const [Hk, Jk] = (0, ck.useState)(!1), [dk, Zk] = (0, ck.useState)(!1), Mk = (0, ck.useRef)(null);
      return (0, ck.useEffect)((() => {
        Jk(!0)
      }), []), (0, jk.jsx)(ch.c, {
        className: Gk,
        classNames: Qk || Gk,
        in: Hk,
        timeout: hk,
        nodeRef: Mk,
        onEntering: () => {
          Zk(!0)
        },
        children: (0, ck.cloneElement)(mk, {
          ref: Mk,
          style: dk && xk || void 0
        })
      })
    }
    var gh = Gk(42350);

    function lh() {
      var kk, mk;
      const Gk = (0, Ak.l)("health"),
        Qk = null !== (kk = null === (mk = (0, qk.n)("_spectatorHud")) || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null;
      return (0, jk.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, jk.jsx)(gh.e, {
          placement: "statBars"
        }), (0, jk.jsx)(ph, {
          actualValue: Gk.shield,
          maxValue: Gk.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, jk.jsx)(ph, {
          actualValue: Gk.health,
          maxValue: Gk.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (hk = Gk.health, ck = Gk.maxHealth, null !== hk && null !== ck && ck > 0 && hk > 0 && Math.ceil(hk) < .2 * ck && (0, jk.jsx)(qh, {
            health: Gk.health
          }, null !== Qk && void 0 !== Qk ? Qk : ""))
        })]
      });
      var hk, ck
    }

    function ph(kk) {
      let {
        actualValue: mk,
        maxValue: Gk,
        hideAtValue: Qk,
        icon: hk,
        className: ck,
        outline: xk
      } = kk;
      return (0, Ik.g)(), null === mk || null === Gk || mk === Qk || Gk === Qk ? null : (0, jk.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, jk.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, jk.jsx)("div", {
            className: `BottomScreenStatBar ${ck}`,
            style: {
              transform: `scaleX(${Math.max(mk/Gk,0)})`,
              transformOrigin: "left center"
            }
          }), (0, jk.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, jk.jsx)(Ek.c, {
              name: hk
            }), ` ${Math.ceil(mk)}/${Gk}`]
          })]
        }), xk]
      })
    }

    function qh(kk) {
      let {
        health: mk
      } = kk;
      const [Gk, Qk] = (0, ck.useState)({
        health: mk,
        hits: 0
      });
      return mk !== Gk.health && Qk({
        health: mk,
        hits: mk < Gk.health ? Gk.hits + 1 : Gk.hits
      }), (0, jk.jsx)("div", {
        className: "LowHealthOutline"
      }, Gk.hits)
    }
    var Ch = Gk(39111),
      oh = Gk(6948),
      Rh = Gk(128),
      Ph = Gk(1500),
      Lh = Gk(5752),
      ih = Gk(1913),
      Ih = Gk(1707),
      Th = Gk(6405),
      vh = Gk(3415),
      Sh = Gk(2600),
      uh = Gk(2997),
      Dh = Gk(131),
      ah = Gk(6471),
      wh = Gk(822);

    function Eh(kk, mk) {
      let {
        shownName: Gk,
        lifeformType: Qk
      } = kk;
      return null !== Gk ? Gk : null !== Qk ? mk(`lifeform:${(0,Wk.dd)(Qk)}`) : null
    }
    var Yh = Gk(5372),
      Oh = Gk(5399),
      Kh = Gk(6565),
      bh = Gk(5214),
      th = Gk(5236),
      Bh = Gk(39312),
      Nh = Gk(1355),
      Wh = Gk(5175);

    function Vh(kk) {
      let {
        config: mk,
        track: Gk,
        xp: Qk,
        tileState: hk
      } = kk;
      const {
        t: ck
      } = (0, Rk.F)(), xk = (0, Nh.b)().userContext.getOwnedCosmeticPacks(), Jk = (0, bh.n)(mk, Qk), dk = (0, bh.q)(mk, Qk), Zk = Jk < mk.tierCount ? Jk + 1 : null, Mk = Math.min(4, mk.tierCount), nk = Math.max(1, Math.min(Jk - 1, mk.tierCount - Mk + 1)), ek = null !== Zk ? Zk - nk : Jk - nk, Xk = null !== Zk && Zk > nk ? Zk - nk : ek + 1, Uk = dk.xpForNextTier - dk.xpIntoTier, gk = dk.xpForNextTier > 0 ? dk.xpIntoTier / dk.xpForNextTier : 1, lk = {
        "--road-cols": Mk,
        "--road-fill": ek,
        "--road-chip": Xk
      }, pk = [];
      for (let Hk = 0; Hk < Mk; Hk++) pk.push(nk + Hk);
      return (0, jk.jsxs)("div", {
        className: "SeasonPassRoad",
        style: lk,
        children: [(0, jk.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, jk.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, jk.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), pk.map((kk => (0, jk.jsxs)("div", {
            className: Hk()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: kk === Zk,
              SeasonPassRoadColumnAhead: null !== Zk && kk > Zk
            }),
            children: [(0, jk.jsx)(th.c, {
              reward: (0, bh.g)(mk, {
                tier: kk,
                track: Gk
              }),
              tileState: hk(kk),
              track: Gk,
              size: "small",
              ownedSuperGems: (0, Wh.i)(mk, {
                tier: kk,
                track: Gk
              }, xk)
            }), (0, jk.jsx)(Bh.b, {
              tier: kk,
              state: kk === Zk ? "earning" : kk <= Jk ? "reached" : "locked",
              progress: gk,
              size: "small"
            })]
          }, kk))), null !== Zk && (0, jk.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: ck("seasonPass:xpToGo", {
              xp: Uk
            })
          })]
        }), nk + Mk - 1 < mk.tierCount && (0, jk.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", mk.tierCount]
        })]
      })
    }
    var zh = Gk(5201);
    const Ah = (0, ck.memo)((function() {
      const {
        t: kk
      } = (0, Rk.F)(), mk = (0, Kh.c)(), Gk = (0, Oh.h)("listen");
      if (null === mk || mk.seasonPassRoomXp <= 0) return null;
      const Qk = "loaded" === Gk.status ? Gk.view : null,
        hk = Qk ? Qk.config : (0, zh.d)(),
        ck = Oh.d.getProvisionalXp(mk),
        xk = mk.seasonPassLifeXp > 0 ? kk("seasonPass:xpThisLife", {
          xp: mk.seasonPassLifeXp
        }) : kk("seasonPass:xpSinceJoined", {
          xp: mk.seasonPassRoomXp
        }),
        Hk = Qk ? (0, Yh.h)(Qk) : null;
      return (0, jk.jsxs)(Ph.c, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, jk.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [xk, Hk && (0, jk.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, jk.jsx)(Ek.c, {
              name: "angles-up"
            }), " ", kk("seasonPass:xpBoostMultiplier", {
              multiplier: Hk.multiplier
            })]
          })]
        }), hk && null !== ck && (0, jk.jsx)(yh, {
          config: hk,
          view: Qk,
          xp: ck
        })]
      })
    }));

    function yh(kk) {
      var mk;
      let {
        config: Gk,
        view: Qk,
        xp: hk
      } = kk;
      const ck = null !== Qk && void 0 !== Qk && Qk.state.hasHyperRank ? "hyper" : "free",
        xk = Qk ? {
          ...Qk.state,
          xp: Math.max(hk, Qk.state.xp)
        } : null;
      return (0, jk.jsx)(Vh, {
        config: Gk,
        track: ck,
        xp: null !== (mk = null === xk || void 0 === xk ? void 0 : xk.xp) && void 0 !== mk ? mk : hk,
        tileState: kk => xk ? (0, Yh.l)(Gk, xk, {
          tier: kk,
          track: ck
        }) : "locked"
      })
    }
    var Fh = Gk(6417),
      fh = Gk(6419),
      rh = Gk(5949),
      sh = Gk(6605);

    function kc() {
      const {
        isUiHiddenByPostMatch: kk
      } = (0, pk.o)(["isUiHiddenByPostMatch"]), mk = !0 === (0, sh.j)();
      return kk && mk && (0, rh.k)()
    }

    function mc() {
      const [kk] = (0, Ik.d)();
      return kk > 925
    }
    const Gc = "postMatchPlayInLobby";

    function Qc() {
      nk.l.Ij(Gc, null)
    }
    var hc = Gk(42354);
    const cc = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      xc = (0, ck.memo)((function() {
        var kk, mk;
        const Gk = (0, Ik.d)(),
          Qk = (0, Xk.useNavigatePreserveSearch)(),
          {
            t: hk
          } = (0, Rk.F)(),
          {
            loadingOverlayVisible: xk
          } = (0, pk.o)(["loadingOverlayVisible"]),
          Jk = (0, fk.s)(),
          [Zk, Mk] = (0, ck.useState)(!1),
          [nk, Uk] = (0, ck.useState)(!0),
          [gk, lk] = (0, ck.useState)(null),
          Ck = (0, Kk.e)();
        (0, dk.h)(Im.e, Ck);
        const Pk = (0, Im.B)(),
          Lk = (0, Im.u)(),
          ik = (0, hc.c)(),
          Tk = (0, qk.n)("respawnButtonText"),
          vk = (0, qk.n)("usePlayAgainButton"),
          Sk = (0, qk.n)("useRespawnButton"),
          {
            gameNameWithVariation: uk
          } = (0, Ak.l)("connectedGame"),
          Dk = (0, ck.useRef)(Sh.c.get("secsToRespawn")),
          ak = (0, ck.useRef)(ek.gameBridge.latest("localPlayerAlive")),
          wk = (0, ck.useRef)(Sh.c.get("secsToRespawn")),
          Yk = (0, ck.useRef)(Sh.c.get("autoRespawn")),
          Ok = (0, ck.useRef)(null);
        (0, ck.useEffect)((() => () => {
          clearInterval(Ok.current)
        }), []);
        const bk = (0, ck.useRef)(0),
          tk = (0, ck.useRef)(0),
          [Bk, Nk] = (0, ck.useState)(!1),
          [Wk, Vk] = (0, ck.useState)(!1),
          zk = (0, ck.useRef)(!1),
          yk = (0, ck.useRef)(null),
          Fk = kk => {
            zk.current = kk, Vk(kk), kk || (clearTimeout(yk.current), yk.current = null)
          };
        (0, ck.useEffect)((() => () => {
          clearTimeout(yk.current)
        }), []);
        const rk = (0, ck.useRef)(null),
          sk = (0, ck.useRef)(null),
          km = (0, ck.useRef)(null);
        (0, qk.k)("secsToRespawn", (kk => {
          console.log("Received new secsToRespawn with", kk, "and current canRespawn value of ", Yk.current), wk.current = kk, hm()
        })), (0, qk.k)("autoRespawn", (kk => {
          console.log("Received autorespawn", kk, "current canRespawn value of ", Dk.current), Yk.current = kk, hm()
        }));
        const mm = kk => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", kk), kk || bk.current++, ak.current = kk, hm()
        };
        (0, Ak.e)("localPlayerAliveSet", mm), (0, dk.h)(vh.B, (kk => {
          "connected" === kk && !ak.current && Yk.current && Dk.current <= 0 && (tk.current = 0, xm())
        })), (0, dk.h)(Gc, (() => {
          ak.current || Yk.current || !Sh.c.get("useRespawnButton") || (Fk(!0), cm(1e3 * Math.max(Dk.current, 0)), Dk.current <= 0 && xm())
        })), (0, ck.useEffect)((() => {
          const kk = ek.gameBridge.latest("localPlayerAlive");
          kk === ak.current ? (console.log("Updating respawn component from initial mount"), hm()) : mm(kk)
        }), []), (0, ck.useEffect)((() => {
          if (Zk) return pk.b.set({
            deathScreenShown: !0
          }), () => {
            pk.b.set({
              deathScreenShown: !1
            })
          }
        }), [Zk]), (0, ck.useEffect)((() => {
          if (Zk) {
            Nk(!1);
            const kk = setTimeout((() => {
              Nk(!0)
            }), 600);
            return () => {
              clearTimeout(kk)
            }
          }
          return () => {}
        }), [Zk]);
        (0, Ak.e)("kill", (kk => {
          let {
            killer: mk,
            victim: Gk,
            withItem: Qk
          } = kk;
          if (!Gk.local) return;
          const ck = ((kk, mk) => {
            if (kk.local) {
              const kk = cc[mk];
              return kk ? hk(kk) : null
            }
            const Gk = Eh(kk, hk);
            return Gk ? hk("respawnPage:killedBy", {
              name: Gk
            }) : null
          })(mk, Qk);
          ck && lk({
            text: ck,
            deathCount: ak.current ? bk.current + 1 : bk.current
          })
        }));
        const Gm = () => {
            Zk && Yk.current && ak.current && Bk && Mk(!1)
          },
          Qm = Zk && Yk.current && ak.current && Bk && !xk;
        (0, dk.h)("usedKeyboard", (() => {
          Gm()
        })), (0, fh.d)("respawn", Qm, Gm);
        const hm = () => {
            Uk(wk.current >= 3 || !Yk.current), ak.current ? (clearInterval(Ok.current), Ok.current = null, zk.current && Fk(!1), Yk.current && !(0, Im.j)() ? Ck() : Mk(!1)) : (Mk(!0), Dk.current = wk.current, Ck(), console.log("Running respawn stats updated", Yk.current, Dk.current), Yk.current && Dk.current <= 0 && xm(), clearInterval(Ok.current), Dk.current > 0 && (Ok.current = setInterval((() => {
              Dk.current = Math.max(Dk.current - 1, 0), Ck(), Dk.current <= 0 && (clearInterval(Ok.current), Ok.current = null, (Sh.c.get("autoRespawn") || zk.current) && xm())
            }), 1e3)))
          },
          cm = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            zk.current && (clearTimeout(yk.current), yk.current = setTimeout((() => {
              zk.current && !ak.current && Fk(!1)
            }), 5e3 + kk))
          },
          xm = () => {
            if (Date.now() - tk.current > 1e3) {
              const kk = () => {
                ek.gameBridge.send("respawn", null), tk.current = Date.now(), cm()
              };
              Sh.c.get("autoRespawn") ? kk() : (clearTimeout(yk.current), yk.current = null, (0, Ih.vb)((() => {
                kk()
              }), "video_respawn"))
            } else cm()
          },
          Hm = (0, ck.useMemo)((() => {
            var kk;
            return null === (kk = (0, Dh.q)(uk)) || void 0 === kk ? void 0 : kk.otherGameLinksOnRespawnPage
          }), [uk]),
          Jm = 0 === Dk.current,
          dm = (null === gk || void 0 === gk ? void 0 : gk.deathCount) === bk.current ? gk.text : null,
          Zm = kc(),
          jm = !1 === (0, sh.j)(),
          Mm = null === (0, qk.n)("postMatchReport"),
          [nm, em] = (0, ck.useState)(!1),
          [Xm, Um] = (0, ck.useState)(Zm);
        Xm !== Zm ? (Um(Zm), em(!Zm && Mm)) : nm && Zk && em(!1), (0, ck.useEffect)((() => {
          if (!nm) return;
          const kk = setTimeout((() => {
            em(!1)
          }), 3e3);
          return () => {
            clearTimeout(kk)
          }
        }), [nm]);
        const gm = Zm || nm && !Zk && !ak.current || Wk,
          lm = (Zk && nk || gm) && !xk,
          pm = function(kk, mk) {
            const {
              isUiHiddenByPostMatch: Gk
            } = (0, pk.o)(["isUiHiddenByPostMatch"]), Qk = kc(), [hk, xk] = (0, ck.useState)(!1), [Hk, Jk] = (0, ck.useState)(!1);
            !hk && kk && Qk && xk(!0), !Hk || hk && !Gk ? hk && Hk && !kk && xk(!1) : Jk(!1);
            const dk = hk && !Gk && !Hk && !mk;
            return (0, ck.useEffect)((() => {
              if (!dk) return;
              const kk = setTimeout((() => {
                Jk(!0)
              }), 1e4);
              return () => {
                clearTimeout(kk)
              }
            }), [dk]), hk
          }(lm, xk),
          qm = Jk && Qm && null !== (kk = null === (mk = (0, zm.f)()) || void 0 === mk ? void 0 : mk.getBoundButton("menuConfirm")) && void 0 !== kk ? kk : null,
          Cm = (kk, mk) => hk("respawnPage:actionInSeconds", {
            action: kk,
            seconds: mk
          }),
          om = kk => Jm ? kk : Cm(kk, Dk.current),
          Rm = kk => {
            const mk = wk.current;
            return (0, jk.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": mk > 0 ? Cm(kk, mk) : kk,
              children: (0, jk.jsx)("span", {
                children: om(kk)
              })
            })
          },
          Pm = (0, jk.jsxs)(jk.Fragment, {
            children: [null === qm && (ak.current ? hk("respawnPage:pressAnywhereToContinue") : Jm ? hk("respawnPage:respawning") : om(hk("general:respawn"))), null !== qm && (0, jk.jsx)(Fh.d, {
              text: hk("controller:screensPressToContinue", {
                button: Fh.e
              }),
              glyph: qm,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, jk.jsx)(Ch.d, {
          showing: Zk && !Wk,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, jk.jsx)(Th.e, {
            show: Zk || gm,
            className: Hk()({
              RespawnFramingPostMatch: gm,
              RespawnBannerTail: gm && !Zm,
              RespawnOverGameResults: jm
            }),
            "data-holds-camera-keeper": "",
            children: (0, jk.jsxs)(oh.b, {
              close: () => {
                Mk(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: Yk.current || xk || Wk ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, wh.is99NightsCrazyGamesBundle)() && (0, jk.jsx)(ih.b, {
                onClick: uh.d,
                children: hk("homePage:backToGames")
              }), (0, jk.jsxs)("div", {
                className: "RespawnContainer",
                onClick: Gm,
                children: [(0, jk.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, jk.jsx)("div", {
                    ref: sk,
                    className: "RespawnSideSquareBannerDiv",
                    children: Gk[0] > 925 && (0, rh.k)() && (0, jk.jsx)(Lh.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: sk
                      },
                      showing: lm,
                      keepsAd: pm,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, jk.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, jk.jsxs)(Ph.c, {
                      level: 3,
                      surface: "page",
                      className: Hk()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: Jk
                      }),
                      children: [Yk.current && (null === Pk || void 0 === Pk ? void 0 : Pk({
                        secondsLeft: Dk.current,
                        totalSeconds: wk.current,
                        alive: ak.current,
                        showing: Zk,
                        status: Pm
                      })), Yk.current && !Pk && (0, jk.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, jk.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, jk.jsx)(Ek.c, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), hk("respawnPage:youDied")]
                        }), (0, jk.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Pm
                        }), dm && (0, jk.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: dm
                        })]
                      }), !Yk.current && (Lm = (0, jk.jsxs)(jk.Fragment, {
                        children: [(0, jk.jsxs)("div", {
                          className: Hk()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !Hm
                          }),
                          children: [vk && (0, jk.jsx)(ih.k, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: ik,
                            disabled: !Jm || !Bk,
                            touchPressOn: "pointerup",
                            children: Rm(hk("respawnPage:playAgain"))
                          }), Sk && (0, jk.jsx)(ih.d, {
                            className: "RespawnPageButton",
                            onClick: xm,
                            padDefaultFocus: !vk,
                            padBack: "sessionBasedGame:stayInLobby" === Tk,
                            disabled: !Jm || !Bk,
                            touchPressOn: "pointerup",
                            children: Rm(hk(Tk))
                          }), !(0, wh.is99NightsCrazyGamesBundle)() && (0, jk.jsx)(ih.S, {
                            className: "RespawnPageButton",
                            onClick: uh.d,
                            disabled: !Jm || !Bk,
                            touchPressOn: "pointerup",
                            children: Rm(hk("respawnPage:exitGame"))
                          })]
                        }), Hm && (0, jk.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, jk.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: hk("respawnPage:orTry")
                          }), (0, jk.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: Hm.map((kk => (0, jk.jsx)(ah.c, {
                              source: {
                                type: "game",
                                gameNameWithVariation: kk
                              },
                              disabled: !Jm || !Bk,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, pk.l)("inGameReplay"), Qk((0, Rh.b)(kk))
                              }
                            }, kk)))
                          })]
                        })]
                      }), Lk ? Lk(Lm, Zk) : Lm), Zk && (0, jk.jsx)(Ah, {})]
                    })
                  }), (0, jk.jsx)("div", {
                    ref: km,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, jk.jsx)("div", {
                  ref: rk,
                  className: "RespawnBottom",
                  children: (0, rh.k)() && (0, jk.jsx)(Lh.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: rk
                    },
                    showing: lm,
                    keepsAd: pm,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var Lm
      }));

    function Hc(kk) {
      let {
        children: mk
      } = kk;
      return (0, Ak.j)("connectedGame", (kk => kk.replay)) ? null : (0, ck.createElement)(ck.Fragment, null, mk)
    }
    var Jc = Gk(39345),
      dc = Gk(4529),
      Zc = Gk(10139),
      jc = Gk(10131),
      Mc = Gk(10123);

    function nc(kk) {
      let {
        children: mk
      } = kk;
      return (0, jk.jsx)("div", {
        className: "PostMatchTitleBand",
        children: mk
      })
    }

    function ec(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        Ej: Qk,
        winningGroup: hk
      } = mk;
      if ("victory" === mk.result) return (0, jk.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Gk("postMatch:victory")
      });
      const ck = (0, Zc.w)(mk),
        xk = null !== ck && void 0 !== ck ? ck : mk.winners[0];
      var Hk;
      if ("teamWin" === Qk.outcome && void 0 !== hk && void 0 === ck) return (0, jk.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, jk.jsx)(jc.g, {
          Ej: Qk,
          group: hk
        }), " ", Gk(void 0 === (null === (Hk = Qk.teamLabels) || void 0 === Hk ? void 0 : Hk[hk.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === Qk.outcome && void 0 !== xk) {
        const kk = Gk("postMatch:playerWins", {
          name: xk.name
        });
        return (0, jk.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Xc(kk),
          children: kk
        })
      }
      return (0, jk.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Gk("draw" === Qk.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Xc(kk) {
      return {
        "--nameChars": Math.max([...kk].length, 1)
      }
    }

    function Uc(kk) {
      let {
        Ej: mk,
        skip: Gk
      } = kk;
      const Qk = (0, Ak.l)("players"),
        hk = (0, ck.useMemo)((() => {
          var kk;
          return (0, Zc.n)(mk, null !== (kk = Qk.localId) && void 0 !== kk ? kk : null)
        }), [mk, Qk.localId]),
        xk = kc(),
        Jk = mc();
      return (0, jk.jsx)(oh.b, {
        close: Gk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Hk()("PostMatchScreen", "PostMatchTitleScreen", `Result-${hk.result}`, {
          WithBanners: xk,
          WithSideBanner: xk && Jk
        }),
        cameraKeeper: !0,
        children: (0, jk.jsx)(nc, {
          children: (0, jk.jsx)(ec, {
            view: hk
          })
        })
      })
    }
    var gc = Gk(42359),
      lc = Gk(39353),
      pc = Gk(6609);
    const qc = (0, ck.lazy)((() => (0, dc.b)(Promise.all([Gk.e(321), Gk.e(320)]).then((() => Gk(54570))), (kk => kk.PostMatchWinners)))),
      Cc = (0, ck.memo)((function() {
        var kk;
        const mk = (0, qk.n)("postMatchReport"),
          Gk = (0, sh.j)(),
          Qk = (0, Jc.b)(),
          hk = !0 === Gk && !Qk,
          [xk, Hk] = (0, ck.useState)(null),
          {
            isUiHidden: Jk
          } = (0, pk.o)(["isUiHidden"]),
          dk = null !== mk && hk && xk !== mk.matchKey && !Jk,
          Zk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.matchKey) && void 0 !== kk ? kk : null,
          Mk = (0, ck.useRef)({
            key: null,
            at: 0
          });
        null !== Zk && Mk.current.key !== Zk && (Mk.current = {
          key: Zk,
          at: performance.now()
        });
        const nk = (0, qk.n)("postMatchLobby"),
          ek = (0, ck.useRef)({
            lobby: null,
            at: 0
          });
        ek.current.lobby !== nk && (ek.current = {
          lobby: nk,
          at: performance.now()
        }), (0, ck.useEffect)((() => {
          null === Zk ? (0, sh.f)() : (0, sh.c)(Zk)
        }), [Zk]), (0, ck.useEffect)((() => {
          null !== Zk && void 0 !== Gk && (0, sh.i)(Zk, Gk)
        }), [Zk, Gk]), (0, lc.r)(dk), (0, lc.c)(dk);
        const {
          titleShowing: Xk,
          skip: Uk
        } = function(kk, mk) {
          var Gk;
          const Qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.matchKey) && void 0 !== Gk ? Gk : null,
            hk = (0, ck.useRef)({
              key: null,
              at: 0
            });
          mk && null !== Qk && hk.current.key !== Qk && (hk.current = {
            key: Qk,
            at: performance.now()
          });
          const xk = null !== kk && (0, Zc.u)(kk) && hk.current.key === Qk ? hk.current.at + Zc.i : null,
            [Hk, Jk] = (0, ck.useState)(null),
            dk = null !== xk && Hk !== xk && performance.now() < xk;
          return (0, ck.useEffect)((() => {
            if (null === xk || !dk) return;
            const kk = setTimeout((() => {
              Jk(xk)
            }), Math.max(xk - performance.now(), 0));
            return () => {
              clearTimeout(kk)
            }
          }), [xk, dk]), {
            titleShowing: dk,
            skip: () => {
              Jk(xk)
            }
          }
        }(mk, dk);
        return (0, jk.jsxs)(Ch.d, {
          showing: dk,
          globallyUniqueKey: "PostMatchScreen",
          children: [dk && null !== mk && Xk && (0, jk.jsx)(Uc, {
            Ej: mk,
            skip: Uk
          }), dk && null !== mk && !Xk && (0, jk.jsx)(Rc, {
            Ej: mk,
            arrivedAt: Mk.current.at,
            lobbyStartsAt: oc(nk, ek.current.at),
            close: () => {
              Hk(mk.matchKey)
            }
          }, mk.matchKey)]
        })
      }));

    function oc(kk, mk) {
      if (null !== kk) return kk.neverStarts ? "never" : null === kk.startsInMs ? null : mk + kk.startsInMs
    }

    function Rc(kk) {
      let {
        Ej: mk,
        arrivedAt: Gk,
        lobbyStartsAt: Qk,
        close: hk
      } = kk;
      const xk = (0, Ak.l)("players"),
        Jk = (0, ck.useMemo)((() => {
          var kk;
          return (0, Zc.n)(mk, null !== (kk = xk.localId) && void 0 !== kk ? kk : null)
        }), [mk, xk.localId]),
        dk = (0, gc.g)("number" === typeof Qk ? Qk : Gk + 1e3 * mk.secsUntilLobby),
        Zk = "number" === typeof Qk,
        [Mk] = (0, ck.useState)((() => performance.now())),
        nk = (0, ck.useRef)({
          soon: Zk,
          at: 0
        });
      nk.current.soon !== Zk && (nk.current = {
        soon: Zk,
        at: performance.now()
      });
      const ek = (0, lc.m)(Mk),
        Xk = (0, lc.n)(nk.current.at),
        [Uk, gk] = (0, ck.useState)(!1),
        lk = Jk.advanced.length > 0,
        qk = kc(),
        Ck = mc(),
        {
          isTouchScreen: Rk
        } = (0, pk.o)(["isTouchScreen"]),
        Pk = Jk.winners.length > 0 && !Uk,
        Lk = (0, ck.useRef)(null),
        ik = (0, ck.useRef)(null);
      return function(kk, mk) {
        (0, ck.useEffect)((() => {
          const Gk = kk.current,
            Qk = mk.current;
          if (!Gk || !Qk || "undefined" === typeof ResizeObserver) return;
          const hk = new ResizeObserver((() => {
            Gk.style.setProperty("--postMatchHeaderSide", `${Math.floor(Qk.getBoundingClientRect().height)}px`)
          }));
          return hk.observe(Qk, {
            box: "border-box"
          }), () => {
            hk.disconnect()
          }
        }), [kk, mk])
      }(Lk, ik), (0, jk.jsx)(oh.b, {
        close: hk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Hk()("PostMatchScreen", `Result-${Jk.result}`, {
          WithBanners: qk,
          WithSideBanner: qk && Ck,
          TouchScreen: Rk
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, jk.jsxs)("div", {
          className: "PostMatchLayout",
          ref: Lk,
          children: [(0, jk.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, jk.jsx)(ic, {
              view: Jk
            }), Pk && (0, jk.jsx)(ck.Suspense, {
              fallback: null,
              children: (0, jk.jsx)(qc, {
                view: Jk
              })
            }), (0, jk.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: ik,
              children: ["never" !== Qk && (0, jk.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === Qk ? (0, jk.jsx)(Lc, {}) : (0, jk.jsx)(Pc, {
                  seconds: dk
                })
              }), (0, jk.jsx)(Tc, {
                enabled: ek,
                settled: Xk,
                close: hk,
                inLobby: void 0 !== Qk,
                startingSoon: Zk,
                advancedToggle: lk ? {
                  open: Uk,
                  toggle: () => {
                    gk(!Uk)
                  }
                } : null
              }), (0, jk.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: pc.c
              })]
            })]
          }), (0, jk.jsx)(Mc.e, {
            Ej: mk,
            view: Jk,
            advancedOpen: Uk
          })]
        })
      })
    }

    function Pc(kk) {
      let {
        seconds: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)();
      return (0, jk.jsx)(jk.Fragment, {
        children: Gk("postMatch:nextGameIn", {
          seconds: String(mk)
        })
      })
    }

    function Lc() {
      const {
        t: kk
      } = (0, Rk.F)();
      return (0, jk.jsx)(jk.Fragment, {
        children: kk("clientGameLobby:waiting")
      })
    }

    function ic(kk) {
      var mk;
      let {
        view: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Rk.F)(), {
        Ej: hk,
        result: ck
      } = Gk, xk = Gk.winningGroup;
      return (0, jk.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, jk.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: Qk(Mc.d[ck])
        }), (0, jk.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== hk.headline && (0, jk.jsx)(Zk.d, {
            text: hk.headline
          }), null === hk.headline && void 0 !== xk && (0, jk.jsxs)("span", {
            children: [(0, jk.jsx)(jc.g, {
              Ej: hk,
              group: xk
            }), " ", Qk(void 0 === (null === (mk = hk.teamLabels) || void 0 === mk ? void 0 : mk[xk.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === hk.headline && void 0 === xk && !hk.teams && (0, jk.jsx)(Ic, {
            view: Gk
          })]
        })]
      })
    }

    function Ic(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        local: Qk
      } = mk, hk = mk.rows.filter((kk => !0 !== kk.left)), ck = hk.find((kk => kk.won)), xk = hk.filter((kk => !kk.isLocal));
      if (null !== Qk && Qk.won) {
        var Hk, Jk;
        if (2 === hk.length) return (0, jk.jsx)("span", {
          children: Gk("postMatch:youBeat", {
            name: null !== (Hk = null === (Jk = xk[0]) || void 0 === Jk ? void 0 : Jk.name) && void 0 !== Hk ? Hk : ""
          })
        });
        if (hk.length < 2) return null
      }
      return null !== Qk && hk.length > 2 && (0, Zc.p)(mk.Ej) ? (0, jk.jsxs)("span", {
        children: [Gk("postMatch:yourPlace", {
          place: String((0, Zc.q)(Qk)),
          count: String(mk.rows.length)
        }), !Qk.won && void 0 !== ck && ` \xb7 ${Gk("postMatch:playerWins",{name:ck.name})}`]
      }) : void 0 !== ck ? (0, jk.jsx)("span", {
        children: Gk("postMatch:playerWins", {
          name: ck.name
        })
      }) : null
    }

    function Tc(kk) {
      let {
        enabled: mk,
        settled: Gk,
        close: Qk,
        inLobby: hk,
        startingSoon: ck,
        advancedToggle: xk
      } = kk;
      const {
        t: Hk
      } = (0, Rk.F)(), Jk = (0, hc.c)(), dk = (0, qk.n)("usePlayAgainButton");
      return (0, jk.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== xk && (0, jk.jsxs)(ih.f, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: xk.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: xk.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, jk.jsx)(Ek.c, {
            name: xk.open ? "arrow-left" : "list"
          }), " ", Hk(xk.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), ck && (0, jk.jsx)(ih.k, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Gk && (Qc(), Qk())
          },
          analyticsClick: Gk ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !mk,
          touchPressOn: "pointerup",
          children: Hk("postMatch:playInLobby")
        }), !ck && (0, jk.jsx)(ih.d, {
          className: "PostMatchAction",
          onClick: () => {
            Gk && (hk && Qc(), Qk())
          },
          analyticsClick: Gk ? {
            id: "post_match.stay",
            value: hk ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !dk,
          padBack: !hk,
          disabled: !mk,
          touchPressOn: "pointerup",
          children: Hk("sessionBasedGame:stayInLobby")
        }), !ck && dk && (0, jk.jsx)(ih.k, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Gk ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Gk && Jk()
          },
          disabled: !mk,
          touchPressOn: "pointerup",
          children: Hk("respawnPage:playAgain")
        }), (0, wh.is99NightsCrazyGamesBundle)() ? (0, jk.jsx)(ih.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            mk && Gk && (0, uh.d)()
          },
          padDestructive: !0,
          children: Hk("homePage:backToGames")
        }) : (0, jk.jsx)(ih.S, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Gk ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Gk && (0, uh.d)()
          },
          disabled: !mk,
          touchPressOn: "pointerup",
          children: Hk("respawnPage:exitGame")
        })]
      })
    }
    Gk(39081);
    var vc = Gk(42366),
      Sc = Gk(42374),
      uc = Gk(39059),
      Dc = Gk(39075);
    const ac = (0, ck.memo)((function() {
      var kk;
      const {
        isTouchScreen: mk,
        clientEscMenuOptions: Gk,
        scriptedCameraFacing: Qk,
        crosshairShownOverride: hk,
        crosshairGameView: xk
      } = (0, pk.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Hk = (0, qk.n)("gunshotOrigin"), Jk = (0, ck.useRef)(null), Zk = (0, ck.useRef)(!1), [Mk, nk] = (0, ck.useState)(wc);
      (0, dk.h)("cameraZoomSet", nk), (0, ck.useEffect)((() => {
        nk(wc())
      }), []);
      const ek = (0, Ak.l)("heldItemAim"),
        Xk = (0, kG.k)(),
        Uk = (0, qk.n)("_spectatorHud"),
        gk = null !== (kk = null === Uk || void 0 === Uk ? void 0 : Uk.watchingId) && void 0 !== kk ? kk : null,
        lk = !0 === (null === Uk || void 0 === Uk ? void 0 : Uk.close),
        Ck = null === Uk || void 0 === Uk ? void 0 : Uk.viewedCrosshair,
        Rk = null === Uk || void 0 === Uk ? void 0 : Uk.holdsGun,
        Pk = (0, ck.useMemo)((() => function(kk, mk) {
          if (null === kk || void 0 === kk || null === kk.watchingId || !kk.close) return null;
          const Gk = void 0 === kk.viewedCrosshair ? null : (0, sm.f)(kk.viewedCrosshair);
          return {
            settings: null !== Gk && void 0 !== Gk ? Gk : mk,
            gun: !0 === kk.holdsGun
          }
        }({
          watchingId: gk,
          close: lk,
          viewedCrosshair: Ck,
          holdsGun: Rk
        }, Xk)), [gk, lk, Ck, Rk, Xk]),
        Lk = null === Pk ? ek.gun : Pk.gun,
        ik = null === Pk ? Xk : Pk.settings,
        Ik = (0, ck.useRef)(ik);
      Ik.current = ik;
      const Tk = (0, ck.useRef)(!0);
      Tk.current = null === Pk;
      const [vk, Sk] = (0, ck.useState)(!1);
      (0, ck.useEffect)((() => (0, Sc.d)("crosshairAccuracy", Bc)), []), (0, dk.h)("mouseState", (kk => {
        var mk;
        let {
          isDown: Gk
        } = kk;
        const Qk = Gk && Tk.current;
        Zk.current = Qk, null === (mk = Jk.current) || void 0 === mk || mk.call(Jk, Qk), "shapes" === Ik.current.style && Sk(Qk)
      }));
      const uk = (0, uc.i)(mk, Gk.touchActionButtons),
        Dk = (0, vc.b)(xk, hk);
      if (null !== Pk) {
        if (!1 === Dk) return null
      } else {
        if (!(null !== Dk && void 0 !== Dk ? Dk : (0, vc.h)(ek, Mk > 1, uk, Hk))) return null;
        if ("movement" === Qk || "cursor" === Qk) return null
      }
      return (0, jk.jsxs)(jk.Fragment, {
        children: [Lk && (0, jk.jsx)(zc, {
          custom: ik.forGuns && "shapes" === ik.style ? ik : null,
          touch: mk,
          watched: null !== Pk
        }), !Lk && (0, jk.jsx)(Dc.c, {
          settings: ik,
          touch: mk,
          pressRef: Jk,
          pressed: "shapes" === ik.style ? vk : Zk.current
        })]
      })
    }));

    function wc() {
      return ek.gameBridge.lookup("cameraZoom", null)
    }
    const Ec = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Yc = {
        current: null
      },
      Oc = {
        current: null
      };
    let Kc = 0,
      bc = 0,
      tc = !1;

    function Bc(kk) {
      bc = kk, Ec[0].current || Yc.current || Oc.current ? Vc(Nc()) : Kc = kk
    }

    function Nc() {
      return tc ? 0 : bc
    }

    function Wc(kk) {
      return ((0, vc.f)(kk) - (0, vc.f)(0)) * window.innerHeight / 100
    }

    function Vc(kk) {
      var mk;
      if (null === (mk = Oc.current) || void 0 === mk || mk.call(Oc, Wc(kk)), Ec[0].current) {
        const mk = `${(0,vc.f)(kk)}vh`;
        Ec[0].current.style.transform = `translateX(calc(0px - ${mk}))`, Ec[1].current.style.transform = `translateX(calc(0px + ${mk}))`, Ec[2].current.style.transform = `translateY(calc(0px - ${mk}))`, Ec[3].current.style.transform = `translateY(calc(0px + ${mk}))`
      }
      Yc.current && (Yc.current.style.filter = `blur(${Math.round(kk/10)}px)`)
    }

    function zc(kk) {
      let {
        custom: mk,
        touch: Gk,
        watched: Qk
      } = kk;
      const hk = (0, dk.k)("aimingOverlay", "none"),
        xk = "1.2vh",
        Hk = "0.3vh";
      (0, ck.useEffect)((() => {
        Kc && !tc && Vc(Kc)
      }), []);
      const Jk = (0, ck.useRef)(null !== mk),
        Zk = (0, ck.useRef)(!1);
      return (0, ck.useLayoutEffect)((() => {
        var kk;
        (tc = Qk, mk) ? null === (kk = Oc.current) || void 0 === kk || kk.call(Oc, Wc(Nc())): (Jk.current || Qk || Zk.current) && Vc(Nc());
        Jk.current = null !== mk, Zk.current = Qk
      }), [mk, Qk]), (0, ck.useLayoutEffect)((() => () => {
        tc = !1
      }), []), (0, jk.jsxs)(jk.Fragment, {
        children: ["sniper" === hk && (0, jk.jsxs)("div", {
          ref: Yc,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, jk.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, jk.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, jk.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, jk.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, jk.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === hk ? 0 : 1
          },
          children: [mk && (0, jk.jsx)(Dc.c, {
            settings: mk,
            touch: Gk,
            spreadRef: Oc
          }), !mk && (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: xk,
                height: Hk,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ec[0]
            }), (0, jk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: xk,
                height: Hk,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ec[1]
            }), (0, jk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Hk,
                height: xk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ec[2]
            }), (0, jk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Hk,
                height: xk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ec[3]
            })]
          })]
        })]
      })
    }
    const Ac = [{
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
      yc = [{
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
      Fc = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      fc = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      rc = (0, ck.memo)((function() {
        const kk = (0, ck.useRef)(null),
          mk = (0, ck.useRef)(null);

        function Gk(Gk) {
          var Qk;
          let {
            Im: hk,
            screenPos: ck
          } = Gk;
          const xk = kk.current;
          null === (Qk = mk.current) || void 0 === Qk || Qk.cancel(), xk.classList.remove("HitmarkerCrit"), ck ? (xk.style.left = `${ck.x}%`, xk.style.top = `${ck.y}%`) : (xk.style.left = "50%", xk.style.top = "50%"), xk.style.rotate = 16 * (Math.random() - .5) + "deg", hk && xk.classList.add("HitmarkerCrit");
          const Hk = xk.animate(hk ? yc : Ac, hk ? fc : Fc);
          mk.current = Hk, Hk.onfinish = () => {
            xk.classList.remove("HitmarkerCrit")
          }
        }
        return (0, dk.h)("localGunHitmarker", (kk => {
          let {
            Im: mk
          } = kk;
          Gk({
            Im: mk
          })
        })), (0, dk.h)("yourAttackHit", (kk => {
          let {
            Im: mk,
            screenPos: Qk
          } = kk;
          Gk({
            Im: mk,
            screenPos: pk.b.get("isTouchScreen") ? Qk : void 0
          })
        })), (0, dk.h)("sendHitmarker", (kk => {
          let {
            Im: mk,
            screenPos: Qk
          } = kk;
          Gk({
            Im: mk,
            screenPos: Qk
          })
        })), (0, jk.jsxs)("div", {
          ref: kk,
          className: "Hitmarker",
          children: [(0, jk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, jk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, jk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, jk.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var sc = Gk(12781);

    function kx() {
      const kk = (0, ck.useRef)(!0);
      return (0, dk.h)("localBlockMined", (() => {
        AG.d.play("blockMined")
      })), (0, dk.h)("yourAttackHit", (0, sc.i)((() => {
        AG.d.play("hitLanded")
      }))), (0, dk.h)("localGunHitmarker", (() => {
        AG.d.play("hitLanded")
      })), (0, dk.h)("damagedByOtherPlayer", (0, sc.i)((() => {
        AG.d.play("damageTaken")
      }))), (0, Ak.e)("localPlayerAliveSet", (mk => {
        !mk && kk.current && AG.d.play("death"), kk.current = mk
      })), null
    }
    var mx = Gk(4338),
      Gx = Gk.n(mx),
      Qx = Gk(2638),
      hx = Gk(2614),
      cx = Gk(6291),
      xx = Gk(39146),
      Hx = Gk(13034);
    const Jx = Wk.Yc ? 7e7 : 7e3,
      dx = Gx()("#ffffff").alpha(.5).string();

    function Zx(kk) {
      const mk = (0, cx.e)(kk);
      return void 0 !== mk && "Gun" === (0, xx.itemTypeOf)(mk)
    }

    function jx(kk) {
      if (!kk) return console.error(`Killfeed colour was ${kk}`), null;
      try {
        return Gx()(kk)
      } catch {
        return console.warn(`Killfeed colour ${kk} is not a colour`), null
      }
    }

    function Mx(kk) {
      return (0, sc.e)(kk.id, (() => kk.local))
    }
    const nx = "MeasuringRows",
      ex = "OverTouchKeys";
    const Xx = (0, ck.memo)((function() {
        const {
          t: kk
        } = (0, Rk.F)(), mk = (0, ck.useRef)([]), Gk = (0, Kk.e)(), [Qk, hk] = (0, ck.useState)(null), xk = function(kk) {
          const [mk, Gk] = (0, ck.useState)(0), Qk = (0, ck.useCallback)((kk => {
            const mk = () => {
                var mk, Qk, hk, ck;
                kk.classList.add(nx);
                const xk = [...kk.querySelectorAll(":scope > .IndividualKillWrapper")].map((kk => kk.getBoundingClientRect()));
                kk.classList.remove(nx);
                const Hk = null !== (mk = null === (Qk = xk[0]) || void 0 === Qk ? void 0 : Qk.top) && void 0 !== mk ? mk : 0,
                  Jk = null !== (hk = null === (ck = xk.at(-1)) || void 0 === ck ? void 0 : ck.bottom) && void 0 !== hk ? hk : 0,
                  dk = [];
                let Zk = 1 / 0,
                  jk = -1 / 0;
                for (let kk = xk.length - 1; kk >= 0; kk--) Zk = Math.min(Zk, xk[kk].left), jk = Math.max(jk, xk[kk].right), dk[kk] = {
                  left: Zk,
                  right: jk
                };
                let Mk = 0;
                for (; Mk < xk.length;) {
                  const kk = (0, em.k)(dk[Mk].left, dk[Mk].right, Hk);
                  if (null === kk || Jk - (xk[Mk].top - Hk) <= kk - em.f) break;
                  Mk++
                }
                Gk(Mk)
              },
              Qk = document.querySelector(Hx.l),
              hk = new ResizeObserver(mk);
            return Qk && hk.observe(Qk), mk(), {
              layout: mk,
              clear: () => {
                hk.disconnect(), Gk(0)
              }
            }
          }), []), hk = (0, em.s)(kk, Qk);
          return (0, ck.useLayoutEffect)((() => {
            hk()
          })), (0, dk.h)(Hx.f, hk), mk
        }(Qk), {
          isTouchScreen: Jk
        } = (0, pk.o)(["isTouchScreen"]), Zk = (0, uG.e)("experimentalNewHud") && Jk;
        (0, dk.h)(hm.f, Gk), (0, Ak.e)("kill", (function(Qk) {
          var hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk;
          const {
            killer: Xk,
            victim: Uk,
            withItem: gk,
            killstreak: lk
          } = Qk, pk = mk.current;
          if (pk.length >= 3) {
            const kk = pk.shift();
            clearTimeout(kk.timeout)
          }
          const qk = ek.gameBridge.latest("hiddenPlayerNames"),
            Ck = (0, hm.j)(),
            Rk = jx(Xk.colour),
            Pk = jx(Uk.colour),
            Lk = {
              deadName: Eh(Uk, kk),
              killerName: Eh(Xk, kk),
              isFriend: {
                killer: (0, Qx.d)(Xk.realName, qk),
                dead: (0, Qx.d)(Uk.realName, qk)
              },
              withItem: gk,
              wasHeadshot: null !== Xk.id && null !== Uk.id && null !== (hk = null === Ck || void 0 === Ck || null === (ck = Ck.headshot) || void 0 === ck ? void 0 : ck.call(Ck, Xk.id, Uk.id)) && void 0 !== hk && hk,
              killstreakLabel: lk >= 2 && null !== (xk = null === Ck || void 0 === Ck || null === (Hk = Ck.streakLabel) || void 0 === Hk ? void 0 : Hk.call(Ck, lk)) && void 0 !== xk ? xk : null,
              killstreak: lk,
              isLocal: Mx(Xk) || Mx(Uk),
              timeout: setTimeout((() => {
                pk.shift(), Gk()
              }), Jx),
              reactId: `${null!==(Jk=Xk.id)&&void 0!==Jk?Jk:Xk.shownName}|${null!==(dk=Uk.id)&&void 0!==dk?dk:Uk.shownName}|${Date.now()}`,
              kill: Qk,
              arrivedAt: performance.now(),
              killerBackground: null !== (Zk = null === Rk || void 0 === Rk ? void 0 : Rk.alpha(.5).string()) && void 0 !== Zk ? Zk : dx,
              deadBackground: null !== (jk = null === Pk || void 0 === Pk ? void 0 : Pk.alpha(.5).string()) && void 0 !== jk ? jk : dx,
              killerColour: null !== (Mk = null === Rk || void 0 === Rk ? void 0 : Rk.string()) && void 0 !== Mk ? Mk : null,
              deadColour: null !== (nk = null === Pk || void 0 === Pk ? void 0 : Pk.string()) && void 0 !== nk ? nk : null
            };
          pk.push(Lk), Gk()
        })), (0, ck.useEffect)((() => {
          const kk = mk.current;
          return () => {
            for (; kk.length > 0;) {
              const {
                timeout: mk
              } = kk.pop();
              clearTimeout(mk)
            }
          }
        }), []);
        const Mk = (0, hm.j)(),
          nk = new Set(mk.current.slice(0, xk).map((kk => {
            let {
              reactId: mk
            } = kk;
            return mk
          })));
        return (0, jk.jsx)("div", {
          ref: hk,
          className: Hk()("Killfeed", {
            TouchLarge: Zk
          }),
          children: mk.current.map((kk => {
            var mk, Gk, Qk;
            let {
              kill: hk,
              arrivedAt: ck,
              deadName: xk,
              killerName: Jk,
              withItem: dk,
              wasHeadshot: Zk,
              killstreak: ek,
              killstreakLabel: Xk,
              isLocal: Uk,
              killerBackground: gk,
              deadBackground: lk,
              killerColour: pk,
              deadColour: qk,
              reactId: Ck,
              isFriend: Rk
            } = kk;
            const Pk = null !== (mk = null === Mk || void 0 === Mk || null === (Gk = Mk.mark) || void 0 === Gk ? void 0 : Gk.call(Mk, hk, ck)) && void 0 !== mk ? mk : null;
            return (0, jk.jsxs)(Ph.c, {
              level: 3,
              className: Hk()("IndividualKillWrapper SmallTextLight", null === Pk || void 0 === Pk ? void 0 : Pk.className, {
                Local: Uk,
                [ex]: nk.has(Ck)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${gk} calc(100% - 10rem), ${lk} 100%)`,
                "--killfeedKillerColour": null !== pk && void 0 !== pk ? pk : void 0,
                "--killfeedDeadColour": null !== qk && void 0 !== qk ? qk : void 0
              },
              children: [ek >= 2 && null === Xk && (0, jk.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, Wk.D)(ek)
              }), (0, jk.jsx)("div", {
                className: "KillfeedKillerName",
                children: Jk
              }), Rk.killer && (0, jk.jsx)(hx.d, {}), null !== Xk && (0, jk.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Xk
              }), (0, jk.jsx)("div", {
                className: Hk()("KillfeedItem", {
                  Gun: Zx(dk)
                }),
                children: (0, jk.jsx)(ak.b, {
                  itemName: dk,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), Zk ? (0, jk.jsx)(Ek.c, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === Pk || void 0 === Pk ? void 0 : Pk.tag) && (0, jk.jsx)("div", {
                className: "KillfeedTag",
                children: Pk.tag
              }), (0, jk.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (Qk = null === Pk || void 0 === Pk ? void 0 : Pk.victimName) && void 0 !== Qk ? Qk : xk
              }), Rk.dead && (0, jk.jsx)(hx.d, {})]
            }, Ck)
          }))
        })
      })),
      Ux = [gx()];

    function gx() {
      return {
        source: null,
        direction: null,
        gQk: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function lx(kk) {
      return Ux.find((mk => null !== mk.source && mk.source === kk))
    }

    function px(kk) {
      clearTimeout(kk.timeout), kk.source = null, kk.direction = null, kk.writtenAngle = null, kk.gQk && (kk.gQk.style.rotate = "")
    }
    const qx = (0, ck.memo)((function() {
      const [, kk] = (0, ck.useReducer)((kk => kk + 1), 0);
      return (0, dk.h)("damagedByOtherPlayer", (mk => {
        let {
          lc: Gk,
          direction: Qk
        } = mk;
        const hk = Gk || "nonDirectional",
          ck = function(kk) {
            var mk;
            const Gk = null !== (mk = lx(kk)) && void 0 !== mk ? mk : Ux.find((kk => null === kk.source));
            if (Gk) return Gk;
            const Qk = {
              source: null,
              direction: null,
              gQk: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Ux.push(Qk), Qk
          }(hk);
        clearTimeout(ck.timeout), ck.source = hk, ck.direction = Qk, ck.timeout = setTimeout((() => {
          px(ck), kk()
        }), 800), kk()
      })), (0, Ak.e)("kill", (mk => {
        let {
          killer: Gk,
          victim: Qk
        } = mk;
        const hk = (0, sc.e)(Gk.id, (() => Gk.local)) && lx(Qk.id);
        hk && (px(hk), kk())
      })), (0, ck.useEffect)((() => {
        const kk = (0, Sc.d)("turnDamageIndicators", Cx);
        return () => {
          kk(), Ux.forEach(px)
        }
      }), []), (0, jk.jsx)("div", {
        className: "DirectionalDamage",
        children: Ux.map(((kk, mk) => (0, jk.jsx)("div", {
          ref: mk => {
            kk.gQk = mk
          },
          className: Hk()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Mm.F)(kk.direction),
            DamageIndicatorIdle: null === kk.source
          })
        }, mk)))
      })
    }));

    function Cx(kk) {
      for (const mk of Ux) {
        if (null === mk.source || (0, Mm.F)(mk.direction)) continue;
        const Gk = mk.direction - kk;
        Gk !== mk.writtenAngle && (mk.writtenAngle = Gk, mk.gQk.style.rotate = `${Gk}rad`)
      }
    }
    var ox = Gk(42382),
      Rx = Gk(42387);
    const Px = 20 * Math.PI / 180,
      Lx = new Map,
      ix = 25 * Math.PI / 180,
      Ix = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        gQk: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Tx = null,
      vx = null,
      Sx = [];

    function ux(kk) {
      const mk = "combat" === kk.kind || "explosion" === kk.kind,
        Gk = null !== vx && null !== kk.writtenAngle && function(kk, mk, Gk, Qk) {
          const hk = mk.width / 3.8,
            ck = (Qk ? .7 : .35) * hk + 1,
            xk = (Qk ? .175 : .1) * hk + 1,
            Hk = mk.width / 2 - xk,
            Jk = Math.sin(kk),
            dk = Math.cos(kk),
            Zk = mk.left + mk.width / 2 + Jk * Hk,
            jk = mk.top + mk.height / 2 - dk * Hk,
            Mk = Math.abs(dk) * ck + Math.abs(Jk) * xk,
            nk = Math.abs(Jk) * ck + Math.abs(dk) * xk;
          return Gk.some((kk => Zk + Mk > kk.left - 2 && Zk - Mk < kk.right + 2 && jk + nk > kk.top - 2 && jk - nk < kk.bottom + 2))
        }(kk.writtenAngle, vx, Sx, mk);
      Gk !== kk.away && kk.gQk && (kk.away = Gk, kk.gQk.classList.toggle("SoundCueAway", Gk))
    }
    let Dx = 0;

    function ax(kk) {
      var mk;
      clearTimeout(kk.timeout), null === (mk = kk.fade) || void 0 === mk || mk.cancel(), kk.fade = null, kk.kind = null, kk.writtenAngle = null, kk.away = !1, kk.gQk && (kk.gQk.className = "SoundCue SoundCueIdle", kk.gQk.style.rotate = "")
    }

    function wx(kk, mk) {
      var Gk, Qk, hk;
      const ck = performance.now();
      if (Math.abs((0, ox.y)(Dx, mk)) < Px || ck - (null !== (Gk = Lx.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < 250) return;
      Lx.set(kk, ck), null === (Qk = Tx) || void 0 === Qk || Qk();
      const xk = function(kk, mk) {
          const Gk = Ix.find((Gk => Gk.kind === kk && Math.abs((0, ox.y)(Gk.direction, mk)) < ix));
          if (Gk) return Gk;
          return Ix.find((kk => null === kk.kind)) || Ix.reduce(((kk, mk) => mk.shownAt < kk.shownAt ? mk : kk))
        }(kk, mk),
        Hk = xk.gQk;
      Hk && (clearTimeout(xk.timeout), null === (hk = xk.fade) || void 0 === hk || hk.cancel(), xk.kind = kk, xk.direction = mk, xk.shownAt = ck, Hk.className = `SoundCue SoundCue-${kk}`, xk.away = !1, Ex(xk, Dx), ux(xk), xk.fade = Hk.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), xk.timeout = setTimeout((() => {
        ax(xk)
      }), 1200))
    }

    function Ex(kk, mk) {
      const Gk = kk.direction - mk;
      Gk !== kk.writtenAngle && kk.gQk && (kk.writtenAngle = Gk, kk.gQk.style.rotate = `${Gk}rad`, ux(kk))
    }

    function Yx(kk) {
      Dx = kk;
      for (const mk of Ix) null !== mk.kind && Ex(mk, kk)
    }
    const Ox = (0, ck.memo)((function() {
        const kk = (0, ck.useRef)(null);
        return (0, ck.useEffect)((() => {
          const mk = kk.current,
            Gk = () => {
              const {
                anywhere: kk,
                boxes: Gk
              } = (0, Hh.c)();
              mk.classList.toggle("SoundDirectionsHidden", kk), vx = mk.getBoundingClientRect(), Sx = Gk;
              for (const mk of Ix) ux(mk)
            };
          let Qk = 0;
          const hk = () => {
            cancelAnimationFrame(Qk), Qk = requestAnimationFrame((() => {
              Qk = requestAnimationFrame(Gk)
            }))
          };
          Gk(), Tx = Gk, window.addEventListener("resize", hk);
          const ck = (0, Hh.k)(Gk),
            xk = new ResizeObserver(Gk);
          return xk.observe(mk), () => {
            xk.disconnect(), ck(), window.removeEventListener("resize", hk), cancelAnimationFrame(Qk), Tx = null, vx = null, Sx = []
          }
        }), []), (0, ck.useEffect)((() => {
          const kk = (0, Sc.d)("turnSoundCues", Yx),
            mk = (0, Rx.e)(wx);
          return () => {
            mk(), kk(), Ix.forEach(ax), Lx.clear()
          }
        }), []), (0, jk.jsx)("div", {
          ref: kk,
          className: "SoundDirections",
          children: Ix.map(((kk, mk) => (0, jk.jsx)("div", {
            ref: mk => {
              kk.gQk = mk
            },
            className: "SoundCue SoundCueIdle"
          }, mk)))
        })
      })),
      Kx = (0, ck.memo)((function() {
        const {
          clientEscMenuOptions: kk
        } = (0, pk.o)(["clientEscMenuOptions"]);
        return kk.showSoundDirections ? (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)(Ox, {}), (0, jk.jsx)(bx, {})]
        }) : null
      })),
      bx = (0, ck.memo)((function() {
        const [kk, mk] = (0, ck.useState)((() => {
          var kk;
          return null === (kk = ek.gameBridge.latest("localPlayerAlive")) || void 0 === kk || kk
        }));
        return (0, Ak.e)("localPlayerAliveSet", mk), (0, Hh.g)(!kk), null
      }));
    var tx = Gk(41515);
    const Bx = (0, ck.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, pk.o)(["clientEscMenuOptions"]), mk = kk.showTeamSymbols;
      return (0, ck.useEffect)((() => {
        (0, tx.f)(mk)
      }), [mk]), null
    }));
    var Nx = Gk(42393),
      Wx = Gk(1553);
    const Vx = {},
      zx = (0, ck.memo)((function() {
        const kk = (0, ck.useRef)({}),
          [, mk] = (0, ck.useReducer)((kk => kk + 1), 0);
        (0, dk.h)("setDirectionArrow", (Gk => {
          let {
            id: Qk,
            position: hk,
            style: ck,
            text: xk,
            LQ: Hk
          } = Gk;
          const Jk = kk.current,
            dk = ck || Vx,
            Zk = xk,
            jk = Jk[Qk];
          if (!jk) return Jk[Qk] = {
            position: hk,
            style: dk,
            text: Zk,
            shouldShowDistance: Hk,
            gQk: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void mk();
          const Mk = !dh()(jk.style, dk) || !dh()(jk.text, Zk) || jk.shouldShowDistance !== Hk;
          jk.position = hk, jk.style = dk, jk.text = Zk, jk.shouldShowDistance = Hk, Mk && mk()
        })), (0, dk.h)("clearDirectionArrow", (Gk => {
          let {
            id: Qk
          } = Gk;
          const hk = kk.current;
          if (null === Qk)
            for (const kk in hk) delete hk[kk];
          else delete hk[Qk];
          mk()
        })), (0, ck.useEffect)((() => {
          const mk = kk.current,
            Gk = (0, Wx.S)((() => {
              ! function(kk) {
                const mk = ek.gameBridge.lookup("localPos", null),
                  Gk = nm.c - Ax,
                  Qk = (0, nm.g)() - Ax;
                for (const hk in kk) {
                  const ck = kk[hk];
                  if (!ck.gQk) continue;
                  const xk = ek.gameBridge.lookup("screenPos", ck.position),
                    Hk = xk.x - 50,
                    Jk = xk.y - 50;
                  xk.x === ck.lastScreenX && xk.y === ck.lastScreenY || (ck.lastScreenX = xk.x, ck.lastScreenY = xk.y, ck.gQk.style.translate = `${xk.x}vw ${xk.y}vh`, ck.chevronElement && (ck.chevronElement.style.rotate = `${Wk.d.fastATan2(Jk,Hk)}rad`));
                  const dk = Math.abs(Hk) < Gk && Math.abs(Jk) < Qk;
                  if (dk !== ck.onScreen && (ck.onScreen = dk, ck.gQk.classList.toggle("DirectionArrowOnScreen", dk)), ck.shouldShowDistance && ck.distanceElement) {
                    const kk = ck.position[0] - mk[0],
                      Gk = ck.position[1] - mk[1],
                      Qk = ck.position[2] - mk[2],
                      hk = Math.round(Math.sqrt(kk * kk + Gk * Gk + Qk * Qk));
                    (-1 === ck.lastRenderedDist || (0, Nx.c)(hk, ck.lastRenderedDist, ck.lastDistUpdateTime)) && (ck.distanceElement.textContent = `${hk}m`, ck.lastRenderedDist = hk, ck.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(mk)
            }));
          return () => {
            Gk();
            for (const kk in mk) delete mk[kk]
          }
        }), []);
        const Gk = kk.current;
        return (0, jk.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Gk).map((kk => {
            var mk;
            let [Qk, hk] = kk;
            const ck = null !== (mk = (0, Vk.tc)(hk.style)) && void 0 !== mk ? mk : "#ffffff";
            return (0, jk.jsxs)("div", {
              ref: kk => {
                Gk[Qk] && (Gk[Qk].gQk = kk)
              },
              className: "DirectionArrow",
              style: {
                fontSize: hk.style.fontSize,
                opacity: hk.style.opacity
              },
              children: [(0, jk.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: kk => {
                  Gk[Qk] && (Gk[Qk].chevronElement = kk)
                },
                children: [(0, jk.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, jk.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, jk.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, jk.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, jk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ck
                    }
                  }), (0, jk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ck
                    }
                  })]
                })]
              }), (0, jk.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: ck,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${ck}`
                }
              }), hk.text && (0, jk.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: ck,
                  fontWeight: hk.style.fontWeight,
                  fontStyle: hk.style.fontStyle
                },
                children: (0, jk.jsx)(Zk.d, {
                  text: hk.text
                })
              }), hk.shouldShowDistance && (0, jk.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: kk => {
                  Gk[Qk] && (Gk[Qk].distanceElement = kk)
                },
                style: {
                  color: ck,
                  fontWeight: hk.style.fontWeight,
                  fontStyle: hk.style.fontStyle
                }
              })]
            }, Qk)
          }))
        })
      })),
      Ax = .5;
    const yx = (0, ck.memo)((function(kk) {
        let {
          isTouchScreen: mk
        } = kk;
        return (0, jk.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, jk.jsx)(sx, {}), mk && (0, jk.jsx)(WQ, {})]
        })
      })),
      Fx = {
        readyForNext: 0,
        running: 1
      },
      fx = 50;

    function rx(kk) {
      console.assert(kk.state.current === Fx.readyForNext);
      const mk = kk.queue.current,
        Gk = kk.foreground.current;
      if (mk.length > 0 && Gk) {
        const {
          toFraction: Qk,
          toDuration: hk
        } = mk.shift();
        kk.state.current = Fx.running, Gk.style.transition = `transform ${Math.max(hk-fx,0)}ms linear`, Gk.classList.remove("Complete"), kk.timeout.current = setTimeout((() => {
          Gk.style.transform = `scaleX(${Qk})`, kk.timeout.current = setTimeout((() => {
            1 === Qk && Gk.classList.add("Complete"), kk.state.current = Fx.readyForNext, rx(kk)
          }), Math.max(hk - fx, 0))
        }), fx)
      }
    }

    function sx() {
      const kk = (0, ck.useRef)([]),
        mk = (0, ck.useRef)(Fx.readyForNext),
        Gk = (0, ck.useRef)(void 0),
        Qk = (0, ck.useRef)(null),
        hk = (0, ck.useRef)({
          queue: kk,
          state: mk,
          timeout: Gk,
          foreground: Qk
        }),
        xk = (0, qk.g)("showProgressBar");
      if ((0, ck.useLayoutEffect)((() => (xk && mk.current === Fx.readyForNext && rx(hk.current), () => {
          mk.current = Fx.readyForNext, clearTimeout(Gk.current), xk && (kk.current.length = 0)
        })), [xk]), (0, ck.useEffect)((() => (0, sc.m)((() => {
          clearTimeout(Gk.current), mk.current = Fx.readyForNext, kk.current.length = 0;
          const hk = Qk.current;
          hk && (hk.style.transition = "none", hk.style.transform = "scaleX(0)", hk.classList.remove("Complete"))
        }))), []), (0, dk.h)("progressBarUpdate", (Gk => {
          let {
            toFraction: Qk,
            toDuration: ck
          } = Gk;
          kk.current.push({
            toFraction: Qk,
            toDuration: ck
          }), mk.current === Fx.readyForNext && rx(hk.current)
        })), !xk) return null;
      return (0, jk.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, jk.jsx)("div", {
          className: "ProgressBarForeground",
          ref: Qk,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var kH = Gk(7014),
      mH = Gk(4400);
    const GH = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function QH() {
      const kk = document.documentElement;
      return kQ.F.map(Um.v).filter((mk => kk.classList.contains(mk)))
    }

    function hH(kk) {
      const mk = document.documentElement;
      return mk.classList.remove(...kk), () => {
        mk.classList.add(...kk)
      }
    }

    function cH(kk) {
      const {
        isTouchScreen: mk
      } = (0, pk.o)(["isTouchScreen"]);
      (0, ck.useLayoutEffect)((() => {
        if (!mk) return;
        const Gk = kk.current,
          Qk = document.querySelector(`.${Hx.A}`),
          hk = kk => {
            const mk = () => {
              const mk = kk.querySelector(mH.j),
                Qk = QH();
              mk && (0, mH.D)(mk, Qk.length > 0, (() => hH(Qk)));
              const hk = `${Math.floor(function(kk,mk,Gk){const Qk=document.documentElement,hk=Qk.classList.contains((0,Um.x)("menu")),ck=Qk.style.getPropertyValue((0,Um.B)("menu"));if(!hk&&""===ck)return kk.getBoundingClientRect().left;const xk=mk?(0,mH.l)(mk):()=>{},Hk=hH(Gk);Qk.classList.remove((0,Um.x)("menu")),Qk.style.removeProperty((0,Um.B)("menu"));const Jk=kk.getBoundingClientRect().left;return Hk(),xk(),hk&&Qk.classList.add((0,Um.x)("menu")),""!==ck&&Qk.style.setProperty((0,Um.B)("menu"),ck),Jk}(kk,mk,Qk)-Gk.getBoundingClientRect().left-4)}px`;
              Gk.style.getPropertyValue("--InGameHeaderMaxWidth") !== hk && Gk.style.setProperty("--InGameHeaderMaxWidth", hk)
            };
            mk();
            const hk = new ResizeObserver(mk);
            hk.observe(kk), hk.observe(Qk), window.addEventListener("resize", mk);
            const ck = () => GH.map((kk => document.documentElement.style.getPropertyValue(kk))).join();
            let xk = ck();
            const Hk = new MutationObserver((() => {
              const kk = ck();
              kk !== xk && (xk = kk, mk())
            }));
            Hk.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Jk = (0, nk.n)(Um.d, mk),
              dk = new MutationObserver((() => {
                (function(kk) {
                  if (QH().length > 0) return !0;
                  const mk = kk.querySelector(mH.j);
                  return null !== mk && (0, mH.p)(mk)
                })(kk) && mk()
              }));
            return dk.observe(kk, {
              childList: !0,
              subtree: !0
            }), () => {
              hk.disconnect(), Hk.disconnect(), dk.disconnect(), Jk(), window.removeEventListener("resize", mk);
              const Gk = kk.querySelector(mH.j);
              Gk && (0, mH.l)(Gk)
            }
          },
          ck = () => Qk.querySelector(".TopRightIconsContainer"),
          xk = ck();
        let Hk;
        if (xk) Hk = hk(xk);
        else {
          const kk = new MutationObserver((() => {
            const mk = ck();
            mk && (kk.disconnect(), Hk = hk(mk))
          }));
          kk.observe(Qk, {
            childList: !0,
            subtree: !0
          }), Hk = () => {
            kk.disconnect()
          }
        }
        return () => {
          Hk(), Gk.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [mk, kk])
    }
    var xH = Gk(3339),
      HH = Gk(6581),
      JH = Gk(1958),
      dH = Gk(2122),
      ZH = Gk(2132),
      jH = Gk(1362),
      MH = Gk(3214),
      nH = Gk(1762);
    const eH = 2e4,
      XH = 6e5,
      UH = new Set;

    function gH() {
      const {
        gameEntrySource: kk,
        loadingOverlayVisible: mk
      } = (0, pk.o)(["gameEntrySource", "loadingOverlayVisible"]), Gk = (0, Ak.j)("connectedGame", (kk => (0, MH.h)(kk) ? kk.lobbyName : null)), Qk = (0, Ak.l)("localPlayerAlive"), xk = (0, Ak.j)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), [Hk, Jk] = (0, ck.useState)(null);
      return !mk && Qk && xk && null !== Gk && Hk !== Gk && Jk(Gk), (0, ck.useEffect)((() => {
        if (!(0, MH.i)(kk) || null === Hk || Hk !== Gk || UH.has(Hk)) return;
        const mk = setTimeout((() => {
          UH.add(Hk), async function(kk) {
            const mk = await jH.userContextManager.getCurrentUserContext();
            let Gk;
            try {
              Gk = (await JH.b.getWorldOwnerFriendOffer(mk)).owner
            } catch (ck) {
              return void console.warn("Couldn't ask who owns this world", ck)
            }
            if (!Gk || (0, MH.l)(Gk.name, Date.now())) return;
            const Qk = Gk;
            ! function(kk, mk) {
              const Gk = Date.now() + XH;
              let Qk = Date.now(),
                hk = 0;
              const ck = () => {
                const xk = Date.now(),
                  Hk = ek.gameBridge.latest("connectedGame");
                Hk.lobbyName !== kk || xk > Gk || (null === Hk.websocketUrl ? Qk = 1 / 0 : Qk === 1 / 0 && !pk.b.get("loadingOverlayVisible") && ek.gameBridge.latest("localPlayerAlive") && (Qk = xk + eH), hk = xk < Qk || !ek.gameBridge.latest("localPlayerAlive") || pk.b.get("isUiHidden") || pk.b.get("isUiHiddenByCamera") || (0, Tk.isTypingInInput)() || pk.b.get("loadingOverlayVisible") || (0, HG.p)() || (0, xH.c)() || (0, nH.o)() ? 0 : hk + 1, hk >= 2 ? mk() : setTimeout(ck, 500))
              };
              ck()
            }(kk, (() => {
              (0, MH.f)(dH.d.getSocialState().friends, Qk.name) || ((0, MH.j)(Qk.name, Date.now()), ZH.i.showWorldOwnerOffer(Qk), (0, hk.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Hk).catch((kk => {
            console.error("Failed to offer the world's owner as a friend", kk)
          }))
        }), eH);
        return () => {
          clearTimeout(mk)
        }
      }), [kk, Hk, Gk]), null
    }
    Gk(3981);
    var lH = Gk(808),
      pH = Gk(2913),
      qH = Gk(42397),
      CH = Gk(4574),
      oH = Gk(3322),
      RH = Gk(3976),
      PH = Gk(6634);
    const LH = "dailyDropInGameAnnounced";

    function iH(kk) {
      const mk = lH.d.save_prompt_where_v1;
      return kk.signIn && ("hud_chip" === mk || "exit_sheet" === mk) && (0, pH.b)("signIn")
    }

    function IH() {
      const {
        userContext: kk
      } = (0, Nh.b)(), mk = (0, ck.useRef)(kk);
      mk.current = kk;
      const {
        health: Gk,
        shield: Qk
      } = (0, Ak.l)("health");
      TH(Gk), TH(Qk), (0, qH.d)((() => {
        (0, oH.I)(Date.now())
      })), (0, ck.useEffect)((() => {
        let kk = 0;
        const Gk = setInterval((() => {
          const Gk = Date.now();
          "inGame" === pk.b.get("gameState") && ek.gameBridge.latest("localPlayerAlive") && !pk.b.get("loadingOverlayVisible") && !document.hidden && (0, oH.e)(1e3);
          const Qk = (0, oH.A)();
          Qk >= 18e4 && (0, oH.l)() && async function(kk) {
              var mk;
              return {
                signIn: !kk.isLoggedIn() && (0, RH.i)().length > 0 && await (0, pH.e)(),
                appDownload: null !== (0, pH.i)(),
                dailyDrop: "ready" === (null === (mk = (0, CH.n)(kk.dailyDrop, Date.now())) || void 0 === mk ? void 0 : mk.kind)
              }
            }(mk.current).then((kk => {
              (0, oH.S)(kk),
              function(kk) {
                iH(kk) || kk.dailyDrop && (0, oH.v)("daily_drop_ingame_v1")
              }(kk)
            }), (kk => {
              console.error("Couldn't read who the in-game prompts may ask", kk)
            })), kk = (0, oH.F)(Gk) ? 0 : kk + 1,
            function(kk, mk, Gk, Qk) {
              var hk;
              const ck = (0, oH.z)();
              if (null === ck || (0, oH.B)()) return;
              const xk = !kk.isLoggedIn(),
                Hk = lH.d.save_prompt_where_v1;
              if (ck.signIn && xk && "hud_chip" === Hk && mk >= 3e5 && !(0, oH.h)() && (0, oH.i)("signIn", "hud")) return void(0, oH.V)(!0);
              if (xk && iH(ck)) return;
              if (!Gk) return;
              const Jk = kk.dailyDrop;
              if (null !== Jk && ck.dailyDrop && "toast" === lH.d.daily_drop_ingame_v1 && mk >= 18e4 && "ready" === (null === (hk = (0, CH.n)(Jk, Qk)) || void 0 === hk ? void 0 : hk.kind) && Ck.j.getItem(LH) !== Jk.collected.length && (0, oH.o)()) return Ck.j.setItem(LH, Jk.collected.length), (0, CH.u)("daily_drop.shown", "toast"), void ZH.i.showInGamePrompt("dailyDrop");
              if (mk < 6e5) return;
              const dk = ck.signIn && xk && (0, pH.b)("signIn");
              dk && (0, oH.v)("save_prompt_where_v1"), dk && "in_game" === Hk && (0, oH.i)("signIn", "in_game") ? ZH.i.showInGamePrompt("signIn") : ck.appDownload && !dk && ((0, oH.v)("app_prompt_ingame_v1"), "in_game" === lH.d.app_prompt_ingame_v1 && (0, oH.i)("appDownload", "in_game") && ZH.i.showInGamePrompt("appDownload"))
            }(mk.current, Qk, kk >= 2, Gk)
        }), 1e3);
        return () => {
          clearInterval(Gk)
        }
      }), []), (0, ck.useEffect)((() => (0, PH.d)()), []);
      const [hk, xk] = (0, ck.useState)(oH.G);
      return (0, ck.useEffect)((() => (xk((0, oH.G)()), (0, oH.M)((() => {
        xk((0, oH.G)())
      })))), []), !hk || kk.isLoggedIn() ? null : (0, jk.jsx)(vH, {})
    }

    function TH(kk) {
      const mk = (0, ck.useRef)(null),
        Gk = !(0, sc.g)();
      (0, ck.useEffect)((() => (0, sc.m)((() => {
        mk.current = null
      }))), []), (0, ck.useEffect)((() => {
        var Qk;
        Gk && null !== kk && !0 === (null === (Qk = mk.current) || void 0 === Qk ? void 0 : Qk.own) && kk < mk.current.value && (0, oH.I)(Date.now()), mk.current = null === kk ? null : {
          value: kk,
          own: Gk
        }
      }), [kk, Gk])
    }

    function vH() {
      const {
        t: kk
      } = (0, Rk.F)(), {
        menuStack: mk,
        isTouchScreen: Gk
      } = (0, pk.o)(["menuStack", "isTouchScreen"]), Qk = mk.length > 0;
      if (Qk && Gk) return null;
      const hk = (0, jk.jsxs)("div", {
        className: Qk ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, jk.jsxs)(ih.k, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, oH.r)() && (0, oH.O)("prompt.accept", "hud", "signIn"), (0, RH.k)("hud")
          },
          children: [(0, jk.jsx)(Ek.c, {
            name: "shield"
          }), kk("savePrompt:chip")]
        }), (0, jk.jsx)(ih.ab, {
          className: "SaveProgressChipClose",
          ariaLabel: kk("savePrompt:close"),
          onClick: () => {
            (0, oH.O)("prompt.dismiss", "hud", "signIn"), (0, oH.V)(!1)
          },
          children: (0, jk.jsx)(Ek.c, {
            name: "xmark"
          })
        })]
      });
      return Qk ? (0, vG.createPortal)(hk, document.body) : hk
    }
    var SH = Gk(2734);
    const uH = (0, ck.memo)((function(kk) {
        let {
          durationMs: mk,
          endsAtMs: Gk
        } = kk;
        const [, Qk] = (0, ck.useReducer)((kk => kk + 1), 0), hk = null === Gk ? mk : Math.max(Gk - Date.now(), 0);
        return (0, ck.useEffect)((() => {
          if (null === Gk || hk <= 0) return;
          const kk = setTimeout(Qk, hk - 1e3 * (Math.ceil(hk / 1e3) - 1));
          return () => {
            clearTimeout(kk)
          }
        })), (0, jk.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Wk.W)(hk)
        })
      })),
      DH = (0, ck.memo)((function() {
        const kk = (0, Ak.l)("localEffects");
        return (0, jk.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(kk).map((kk => {
            let [mk, {
              icon: Gk,
              displayName: Qk,
              durationMs: hk,
              endsAtMs: ck,
              level: xk
            }] = kk;
            return (0, jk.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, jk.jsx)(SH.c, {
                icon: Gk,
                className: "EffectInfoIcon"
              }), (0, jk.jsxs)("div", {
                className: Hk()("EffectInfoRightSide", {
                  Untimed: null === hk
                }),
                children: [(0, jk.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, jk.jsx)(Zk.d, {
                    text: null !== Qk && void 0 !== Qk ? Qk : mk,
                    className: "EffectInfoName SmallTextBold"
                  }), xk > 1 && (0, jk.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Wk.D)(xk)
                  })]
                }), null !== hk && (0, jk.jsx)(uH, {
                  durationMs: hk,
                  endsAtMs: ck
                })]
              })]
            }, mk)
          })), (0, jk.jsx)(gh.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var aH = Gk(2847),
      wH = Gk(6957);

    function EH(kk) {
      let {
        className: mk,
        style: Gk,
        vw: Qk,
        maxPx: hk,
        children: ck
      } = kk;
      console.assert("number" === typeof Qk && "number" === typeof hk, "vw and maxPx passed to Text must be numbers");
      const xk = window.innerWidth * (Qk / 100) > hk ? `${hk}px` : `${Qk}vw`;
      return (0, jk.jsx)("div", {
        className: mk,
        style: {
          ...Gk,
          fontSize: xk
        },
        children: ck
      })
    }
    var YH = Gk(42402);

    function OH(kk) {
      let {
        tasks: mk,
        lastDisplayedTasks: Gk
      } = kk;
      return (0, jk.jsx)(jk.Fragment, {
        children: Object.keys(mk).map((kk => (0, jk.jsx)(KH, {
          task: mk[kk],
          lastDisplayedAs: Gk[kk]
        }, mk[kk].text)))
      })
    }

    function KH(kk) {
      let {
        task: mk,
        lastDisplayedAs: Gk
      } = kk;
      const [Qk, hk] = (0, ck.useState)(null !== Gk && void 0 !== Gk && Gk.progress ? Gk.progress / mk.goal : 0), [xk, Hk] = (0, ck.useState)(!1), [Jk, dk] = (0, ck.useState)(mk.claimed || !1);
      return (0, ck.useEffect)((() => {
        hk(mk.progress / mk.goal)
      }), [mk.progress, mk.goal]), Jk ? null : (0, jk.jsxs)("div", {
        className: "Task",
        children: [(0, jk.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, jk.jsx)(EH, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: mk.text
          })
        }), mk.progress < mk.goal ? (0, jk.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== Qk ? (0, jk.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * Qk + "%"
            }
          }) : null, (0, jk.jsx)("div", {
            className: "TaskProgressText",
            children: `${mk.progress}/${mk.goal}`
          })]
        }) : (0, jk.jsx)(ih.k, {
          className: "ClaimRewardButton",
          onClick: () => {
            Hk(!0)
          },
          children: (0, jk.jsx)(EH, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), xk ? (0, jk.jsx)(bH, {
          task: mk,
          close: () => {
            mk.claimed = !0, dk(!0), Hk(!1)
          }
        }) : null]
      })
    }

    function bH(kk) {
      let {
        task: mk,
        close: Gk
      } = kk;
      const [Qk, hk] = (0, ck.useState)({}), [xk, Hk] = (0, ck.useState)("closed");
      (0, ck.useEffect)((() => {
        let kk;
        return "animStart" === xk && (kk = setTimeout((() => {
          Hk("animEnd")
        }), 700)), () => {
          clearTimeout(kk)
        }
      }), [xk]), (0, YH.e)((() => {
        ek.gameBridge.send("completeTask", mk.text)
      }));
      const Jk = (0, qk.n)("currencyAmounts");
      return (0, jk.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === xk)
            if (0 === mk.rewards.length) Gk(), ek.gameBridge.send("completeTask", mk.text);
            else {
              const kk = {
                ...Sh.c.get("currencyAmounts")
              };
              for (const mk in Qk) kk[mk] = {
                ...kk[mk],
                amount: kk[mk].amount + Qk[mk]
              };
              Sh.c.apply({
                currencyAmounts: kk
              }), Hk("closed")
            }
          else "closed" === xk && (hk(mk.rewards.pop()), Hk("animStart"))
        },
        children: [(0, jk.jsx)("img", {
          className: "Chest",
          alt: "closed" !== xk ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==xk?"open":"closed"}.png`
        }), (0, jk.jsx)("div", {
          className: "Rewards",
          children: "closed" !== xk ? Object.keys(Qk).map((kk => {
            const mk = null === Jk || void 0 === Jk ? void 0 : Jk[kk];
            return !mk || mk.hidden ? null : (0, jk.jsxs)("div", {
              className: "Reward",
              children: [(0, jk.jsx)(Ek.c, {
                name: mk.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: mk.iconColour
                }
              }), (0, jk.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === xk ? 0 : Qk[kk]
              })]
            }, kk)
          })) : null
        }), "animStart" === xk ? (0, jk.jsx)(tH, {}) : null, (0, jk.jsx)("div", {
          className: "ChestsLeft",
          children: mk.rewards.length
        })]
      })
    }

    function tH() {
      const [kk, mk] = (0, ck.useState)(0);
      (0, ck.useEffect)((() => {
        mk(1)
      }), []);
      return (0, jk.jsx)(jk.Fragment, {
        children: Array.from({
          length: 40
        }).map(((mk, Gk) => (0, jk.jsx)(Ek.c, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * kk * Math.cos(Gk / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * kk * Math.sin(Gk / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === kk ? 1 : 0
          }
        }, Gk)))
      })
    }

    function BH() {
      setTimeout((() => {
        const kk = new Image,
          mk = new Image;
        kk.src = "/textures/miscImages/Treasure Chest open.png", mk.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    pk.b.get("requiredLibrariesLoaded") ? BH() : nk.l.subscribe("requiredLibrariesLoaded", BH);
    var NH = Gk(5296),
      WH = Gk(1922);

    function VH(kk) {
      var mk, Gk;
      let {
        byId: Qk,
        localId: hk
      } = kk;
      return null === hk ? null : null !== (mk = null === (Gk = Qk[hk]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : null
    }

    function zH(kk) {
      let {
        lbStats: mk,
        storedState: Gk = {}
      } = kk;
      const {
        userContext: Qk
      } = (0, Nh.b)(), hk = (0, Ak.j)("players", VH), [xk, Hk] = (0, ck.useState)(Gk.selectedCat || (null === mk || void 0 === mk ? void 0 : mk[0]) || null), [Jk, Mk] = (0, ck.useState)(Gk.selectedTimeframe || "Today"), [nk, Xk] = (0, ck.useState)(null);
      (0, ck.useEffect)((() => {
        null === xk && null !== mk && mk.length > 0 && Hk(mk[0])
      }), [mk, xk]);
      const [Uk, gk] = (0, ck.useState)(Gk.seeingTop || !1), [lk, pk] = (0, ck.useState)(!1), qk = (0, ck.useRef)(null), Ck = (0, ck.useCallback)((() => {
        null !== xk && null !== Jk && (qk.current = {
          category: xk.value,
          timeframe: Jk,
          seeTop: Uk
        }, ek.gameBridge.send("requestLeaderboard", {
          category: xk.value,
          timeframe: Jk,
          seeTop: Uk
        }), Pk(!0), Tk && vk(null))
      }), [xk, Jk, Gk, Uk]);
      (0, ck.useEffect)((() => {
        Ck(), Gk.selectedCat = xk, Gk.selectedTimeframe = Jk, Gk.seeingTop = Uk
      }), [xk, Jk, Gk, Uk, Ck]), (0, ck.useEffect)((() => {
        if ((null === nk || void 0 === nk ? void 0 : nk.length) > 0)
          if (Uk) Uk && pk(null === Lk(nk));
          else {
            for (const kk of nk)
              if (1 === kk.place) return void pk(!1);
            pk(!0)
          }
      }), [nk, Uk]), (0, dk.h)("leaderboardResponse", (kk => {
        let {
          category: mk,
          timeframe: Gk,
          seeTop: Qk,
          data: hk
        } = kk;
        const ck = qk.current;
        mk === (null === ck || void 0 === ck ? void 0 : ck.category) && Gk === ck.timeframe && Qk === ck.seeTop && (Xk(hk), Pk(!1))
      }));
      const [Rk, Pk] = (0, ck.useState)(!0);

      function Lk(kk) {
        const mk = VH(ek.gameBridge.latest("players"));
        for (let Gk = 0; Gk < kk.length; Gk++)
          if (kk[Gk].name === mk) return kk[Gk].place;
        return null
      }
      const [ik, Ik] = (0, ck.useState)(!1), [Tk, vk] = (0, ck.useState)(null);
      return (0, ck.useEffect)((() => {
        if (nk && !ik) {
          const kk = Lk(nk);
          null !== kk && kk < (Gk.lastSeenPlayerPlace || 0) && vk(Gk.lastSeenPlayerPlace - kk), Ik(!0)
        }
      }), [nk, Gk, ik]), (0, ck.useEffect)((() => () => {
        (null === nk || void 0 === nk ? void 0 : nk.length) > 0 && (Gk.lastSeenPlayerPlace = Lk(nk))
      }), [nk, Gk]), Qk.isLoggedIn() ? (0, jk.jsxs)(jk.Fragment, {
        children: [(0, jk.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, jk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, jk.jsx)(NH.b, {
              options: mk,
              value: xk,
              onChange: kk => {
                Hk(kk)
              }
            })
          }), (0, jk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, jk.jsx)(NH.b, {
              options: Wk.vc,
              value: Jk,
              onChange: kk => {
                Mk(kk.label)
              }
            })
          }), lk ? (0, jk.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              gk(!Uk)
            },
            children: Uk ? "See Yourself" : "See Top"
          }) : null]
        }), (0, jk.jsx)("div", {
          className: "LBTableWrapper",
          children: Rk ? (0, jk.jsx)("div", {
            className: "LoaderContainer",
            children: (0, jk.jsx)(WH.b, {})
          }) : null === Tk ? (0, jk.jsxs)("table", {
            className: "LBTable",
            children: [(0, jk.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, jk.jsxs)("tr", {
                children: [(0, jk.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, jk.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, jk.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: xk.label.toUpperCase()
                })]
              })
            }), (0, jk.jsx)("tbody", {
              children: nk.map((kk => (0, jk.jsxs)("tr", {
                className: "LBTableTR " + (kk.name === hk ? "LBTableTRYou" : ""),
                children: [(0, jk.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${kk.place}`
                }), (0, jk.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, jk.jsx)(Zk.d, {
                    text: [{
                      entityName: kk.name
                    }]
                  })
                }), (0, jk.jsx)("td", {
                  className: "LBTableTD",
                  children: kk.stat
                })]
              }, kk.place)))
            })]
          }) : (0, jk.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              vk(null)
            },
            children: (0, jk.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, jk.jsx)("div", {
                className: "TriangleUp"
              }), (0, jk.jsx)("div", {
                className: "LBIncreaseText",
                children: `${Tk} Place${Tk>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, jk.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, jk.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, jk.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var AH = Gk(4438);
    const yH = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        onClose: Gk
      } = kk;
      (0, Ik.d)();
      const Qk = (0, qk.n)("_tasks"),
        hk = (0, qk.n)("_availableLeaderboards"),
        [xk, Hk] = (0, ck.useState)({});
      Qk && Object.keys(Qk).length > 0 && 0 === Object.keys(xk).length && Hk(Qk);
      const [Jk] = (0, ck.useState)({
        tasks: {},
        leaderboard: {}
      }), dk = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!Qk && Object.keys(Qk).length > 0,
          content: (0, jk.jsx)(OH, {
            tasks: Qk,
            lastDisplayedTasks: xk
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === hk || void 0 === hk ? void 0 : hk.length) > 0,
          content: (0, jk.jsx)(zH, {
            lbStats: hk,
            storedState: Jk.leaderboard
          })
        }
      };

      function Zk() {
        for (const kk in dk)
          if (dk[kk].getIsDefined()) return kk;
        return null
      }
      const [Mk, nk] = (0, ck.useState)(Zk());

      function ek() {
        Hk({
          ...Qk
        }), Gk()
      }(0, ck.useEffect)((() => {
        Mk || nk(Zk())
      }), [Zk()]), (0, wH.b)(!0, Mk && mk), (0, ck.useEffect)((() => {
        mk && !Mk && (console.log("CLOSE"), ek())
      }), [mk, Mk]);
      const [Xk, Uk] = (0, ck.useState)(!1);
      return (0, ck.useEffect)((() => {
        mk && Mk && !Xk && Uk(!0)
      }), [mk, Xk, Mk]), (0, ck.useEffect)((() => {
        !Xk && Qk && "tasks" !== Mk && nk("tasks")
      }), [Xk, Qk, Mk]), (0, jk.jsx)(jk.Fragment, {
        children: Mk ? (0, jk.jsx)(Th.e, {
          className: "RetentionFeaturesWrapper",
          show: mk,
          children: (0, jk.jsxs)(oh.b, {
            close: ek,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, jk.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, jk.jsx)(fH, {}), (0, jk.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, jk.jsx)(FH, {
                  setCategory: nk,
                  menuCategories: dk,
                  selectedCat: Mk
                }), (0, jk.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: dk[Mk].content
                })]
              })]
            }), (0, jk.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: cG.featureFlags.useDiscord && (0, jk.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, jk.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, jk.jsx)(rH, {
                    tasks: Qk
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function FH(kk) {
      let {
        selectedCat: mk,
        setCategory: Gk,
        menuCategories: Qk
      } = kk;
      return (0, jk.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(Qk).map((kk => Qk[kk].getIsDefined() ? (0, jk.jsx)(Ph.c, {
          level: 2,
          className: "MenuHeaderCategory " + (kk === mk ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            Gk(kk)
          },
          children: Qk[kk].Title
        }, kk) : null))
      })
    }

    function fH() {
      const kk = (0, qk.n)("currencyAmounts");
      return (0, jk.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== kk && void 0 !== kk ? kk : {}).map((mk => {
          const Gk = kk[mk];
          return Gk.hidden ? null : (0, jk.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, jk.jsx)(Ek.c, {
              name: Gk.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Gk.iconColour
              }
            }), (0, jk.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Gk.amount
            })]
          }, mk)
        }))
      })
    }

    function rH(kk) {
      let {
        tasks: mk
      } = kk;
      return (0, jk.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Ck.j.setItem("DiscordPressed", !0), ek.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, AH.c)("discord_visit"), "joinDiscord" in mk && nk.l.Ij("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, jk.jsx)(Ek.c, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, jk.jsx)(aH.d, {})]
      })
    }
    var sH = Gk(38996),
      kJ = Gk(7066),
      mJ = Gk(730),
      GJ = Gk(1458),
      QJ = Gk(1770),
      hJ = Gk(5560),
      cJ = Gk(3044),
      xJ = Gk(3149),
      HJ = Gk(2645),
      JJ = Gk(1486),
      dJ = Gk(42411),
      ZJ = Gk(42420),
      jJ = Gk(42424);

    function MJ() {
      return (0, jk.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((kk, mk) => (0, jk.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, jk.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, jk.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, jk.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, jk.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, jk.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, mk)))
      })
    }
    var nJ = Gk(42433),
      eJ = Gk(42439),
      XJ = Gk(5449);

    function UJ(kk) {
      let {
        playersHere: mk,
        exclude: Gk,
        rD: Qk
      } = kk;
      const {
        t: hk
      } = (0, Rk.F)(), xk = (0, XJ.l)(XJ.i), [Hk, Jk] = (0, ck.useState)([]), dk = [], Zk = (kk, mk) => {
        const Qk = [...Gk, ...dk.map((kk => kk.player.name))];
        dk.length < 3 && !(0, ZJ.o)(Qk, kk.name) && dk.push({
          player: kk,
          status: mk
        })
      };
      for (const ck of mk) Zk((0, eJ.m)(ck.name, ck.cosmetics, ck.ranks), hk("worldSocial:inThisWorld"));
      if ("loaded" === xk.state.status)
        for (const ck of xk.state.recentPlayers) ck.preview.name && !ck.preview.isError && Zk({
          ...ck.preview,
          location: {
            status: "offline"
          }
        }, hk("worldSocial:playedWithYou"));
      const Mk = kk => {
        Jk((mk => [...mk, kk])), Qk(kk).finally((() => {
          Jk((mk => mk.filter((mk => mk !== kk))))
        }))
      };
      return (0, jk.jsx)(jk.Fragment, {
        children: dk.map(((kk, mk) => {
          let {
            player: Gk,
            status: Qk
          } = kk;
          return (0, jk.jsx)(eJ.i, {
            zIndex: dk.length - mk,
            player: Gk,
            status: Qk,
            onSendFriendRequest: () => {
              Mk(Gk.name)
            },
            actions: (0, jk.jsx)(QJ.h, {
              tooltipInner: (0, jk.jsx)(jk.Fragment, {
                children: hk("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, jk.jsx)(ih.d, {
                className: "FriendRequestButton",
                disabled: Hk.includes(Gk.name),
                ariaLabel: `${hk("recentPlayers:addFriend")} ${Gk.name}`,
                onClick: () => {
                  Mk(Gk.name)
                },
                children: (0, jk.jsx)(Ek.c, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Gk.name}`)
        }))
      })
    }
    var gJ = Gk(42451),
      lJ = Gk(3059),
      pJ = Gk(434),
      qJ = Gk(7049);
    const CJ = ["auto", "auto_existing"];

    function oJ(kk) {
      return CJ.includes(kk)
    }

    function RJ(kk, mk) {
      const Gk = (0, pJ.W)(kk);
      return null !== mk && (0, pJ.W)(mk) === Gk || (0, qJ.b)().some((kk => (0, pJ.W)(kk.name) === Gk))
    }
    const PJ = new Set;

    function LJ(kk) {
      return `worldSocialSeen:${kk}`
    }

    function iJ(kk) {
      return !kk || PJ.has(kk) || !0 === Ck.j.getItem(LJ(kk))
    }

    function IJ(kk) {
      kk && !PJ.has(kk) && (PJ.add(kk), Ck.j.setItem(LJ(kk), !0))
    }
    var TJ = Gk(4268),
      vJ = Gk(4275);

    function SJ(kk) {
      let {
        show: mk,
        onClose: Gk,
        opener: Qk
      } = kk;
      const {
        lobbyName: xk,
        shownLobbyName: Hk
      } = (0, Ak.l)("connectedGame");
      return (0, ck.useEffect)((() => {
        mk && (0, hk.reportAnalyticsClick)({
          id: "world_social.open",
          value: Qk
        })
      }), [mk]), (0, jk.jsx)(oh.b, {
        show: mk && null !== xk,
        close: Gk,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== Qk,
        children: mk && null !== xk && (0, jk.jsx)(uJ, {
          lobbyName: xk,
          worldCode: null !== Hk && void 0 !== Hk ? Hk : xk,
          onClose: Gk
        }, xk)
      })
    }

    function uJ(kk) {
      var mk;
      let {
        lobbyName: Gk,
        worldCode: Qk,
        onClose: xk
      } = kk;
      const {
        t: Hk
      } = (0, Rk.F)(), Jk = (0, ck.useRef)(null), {
        settings: dk,
        unconfirmed: Zk,
        loading: Mk,
        change: nk,
        retry: ek
      } = (0, dJ.j)(Gk), Xk = (0, dH.k)(), Uk = (0, Ak.l)("players"), gk = (0, Ak.l)("hiddenPlayerNames"), [lk, pk] = (0, ck.useState)([]), [qk, Ck] = (0, ck.useState)([]), [Pk, Lk] = (0, ck.useState)(!1), ik = (0, TJ.b)(), Ik = (0, ck.useMemo)((() => {
        var kk, mk;
        const Gk = null === Uk.localId ? null : null !== (kk = null === (mk = Uk.byId[Uk.localId]) || void 0 === mk ? void 0 : mk.name) && void 0 !== kk ? kk : null;
        return Uk.ids.flatMap((kk => {
          const mk = Uk.byId[kk];
          return null !== mk && void 0 !== mk && mk.name && mk.name !== Gk ? [{
            name: mk.name,
            cosmetics: mk.cosmetics,
            ranks: mk.ranks
          }] : []
        }))
      }), [Uk]), Tk = (0, ck.useMemo)((() => (0, ZJ.k)(Xk.friends, Gk, Ik.map((kk => kk.name)))), [Xk.friends, Gk, Ik]), vk = cG.featureFlags.canSeeRealPlayerNames ? Ik.filter((kk => null === (0, JJ.b)(kk.name, gk))) : [], Sk = null !== dk && void 0 !== dk && dk.canManage ? dk : null, uk = null !== Sk, Dk = null !== (mk = null === dk || void 0 === dk ? void 0 : dk.visibility) && void 0 !== mk ? mk : null, ak = "whitelist" === (null === Sk || void 0 === Sk ? void 0 : Sk.visibility), wk = "private" === Dk || "whitelist" === Dk && !uk, {
        userContext: Yk
      } = (0, Nh.b)();
      (0, ck.useEffect)((() => {
        uk && RJ(Gk, Yk.getPersonalWorldLobbyName()) && IJ(Yk.whamm)
      }), [uk, Gk, Yk]);
      const Ok = wk ? Hk("whitelist" === Dk ? "socialBar:inviteWorldManagersOnly" : uk ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        Kk = null === Ok;
      (0, ck.useEffect)((() => wk ? void 0 : ZH.i.quietFriendAdded()), [wk]), (0, ck.useEffect)((() => ZH.i.quietFriendRequests()), []);
      const bk = (0, ck.useRef)(!1);
      (0, ck.useEffect)((() => {
        const kk = Jk.current,
          mk = !bk.current;
        bk.current = !0;
        const Gk = null === document.activeElement || document.activeElement === document.body;
        null !== kk && void 0 !== kk && kk.contains(document.activeElement) || !mk && !Gk || (0, LG.f)() || null === kk || void 0 === kk || kk.focus({
          preventScroll: !0
        })
      }), [Kk]), (0, ck.useEffect)((() => {
        const kk = kk => {
          "Escape" !== kk.key || null !== document.activeElement && document.activeElement !== document.body || xk()
        };
        return document.addEventListener("keydown", kk), () => {
          document.removeEventListener("keydown", kk)
        }
      }), [xk]);
      const tk = Xk.loading && 0 === Xk.friends.length,
        Bk = Xk.friends.flatMap((kk => kk.name ? [kk.name] : [])),
        Nk = lk.filter((kk => !(0, ZJ.o)(Bk, kk))),
        Wk = Tk.length + 3,
        Vk = Nk.length + Wk,
        zk = Pk ? Xk.requests : Xk.requests.slice(0, 1),
        yk = async function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Gk of (0, ZJ.r)(kk, kJ.u)) {
            if (!await nk({
                whitelistAdd: Gk
              }, (kk => (0, ZJ.t)(kk, Gk, !0)), {
                quiet: mk
              })) return !1
          }
          return !0
        }, Fk = kk => {
          if (ak && Sk) return {
            on: (0, ZJ.o)(Sk.whitelist, kk),
            onChange: mk => {
              (0, hk.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: mk ? "on" : "off"
              }), nk(mk ? {
                whitelistAdd: [kk]
              } : {
                whitelistRemove: kk
              }, (Gk => (0, ZJ.t)(Gk, [kk], mk)))
            }
          }
        }, fk = async (kk, mk) => {
          (0, hk.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: mk
          });
          const Gk = await (0, xJ.j)(kk, "world_social");
          return (0, xJ.d)(Gk, kk, {
            announceSent: !1
          }), "failed" !== Gk.kind && ("sent" === Gk.kind && pk((mk => (0, ZJ.o)(mk, kk) ? mk : [...mk, kk])), ak && await yk([kk]), !0)
        };
      return (0, jk.jsxs)(Ph.c, {
        level: 3,
        surface: "panel",
        ref: Jk,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: kk => {
          kk.target === kk.currentTarget && " " === kk.key && kk.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, jk.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, jk.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Hk("worldSocial:title")
          }), (0, jk.jsx)(ih.g, {
            className: "WorldSocialClose",
            onClick: xk
          })]
        }), (0, jk.jsx)(jJ.e, {
          worldCode: Qk,
          message: Ok,
          discordInvite: (0, wh.isDiscordClient)(),
          pending: Zk
        }), null === dk && !Mk && (0, jk.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: ek,
          children: Hk("worldSocial:loadFailed")
        }), uk && null !== Dk && (0, jk.jsx)(nJ.d, {
          visibility: Dk,
          onPick: kk => {
            (async kk => {
              if (kk === Dk) return;
              (0, hk.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: kk
              });
              const mk = [...lJ.e.getRecentlyInvited(Gk), ...qk],
                Qk = "whitelist" === kk && dk ? (0, ZJ.g)(Tk, mk, dk.whitelist) : [];
              await nk({
                setVisibility: kk
              }, (mk => ({
                ...mk,
                visibility: kk
              }))) && await yk(Qk)
            })(kk)
          }
        }), Xk.requests.length > 0 && (0, jk.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, jk.jsx)(hJ.e, {
            label: (0, jk.jsxs)(jk.Fragment, {
              children: [(0, jk.jsx)(Ek.c, {
                name: HJ.c
              }), " ", Hk("socialBar:requests")]
            }),
            meta: (0, jk.jsxs)(jk.Fragment, {
              children: [Xk.requests.length, Xk.requests.length === GJ.v && (0, jk.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: Hk("socialBar:limitReached")
              }), !Pk && Xk.requests.length > 1 && (0, jk.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  Lk(!0)
                },
                children: Hk("worldSocial:moreRequests", {
                  count: Xk.requests.length - 1
                })
              })]
            })
          }), (0, jk.jsx)("div", {
            className: "PlayerRows",
            children: zk.map(((kk, mk) => (0, jk.jsx)(eJ.i, {
              zIndex: zk.length - mk,
              player: kk,
              actions: (0, jk.jsxs)(jk.Fragment, {
                children: [(0, jk.jsx)(QJ.h, {
                  tooltipInner: (0, jk.jsx)(jk.Fragment, {
                    children: Hk("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, jk.jsx)(ih.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Hk("general:accept")} ${kk.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, xJ.g)(kk.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, jk.jsx)(Ek.c, {
                      name: "check"
                    })
                  })
                }), (0, jk.jsx)(QJ.h, {
                  tooltipInner: (0, jk.jsx)(jk.Fragment, {
                    children: Hk("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, jk.jsx)(ih.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${Hk("general:decline")} ${kk.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, xJ.g)(kk.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, jk.jsx)(Ek.c, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${kk.name}`)))
          })]
        }), (0, jk.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, jk.jsx)(hJ.e, {
            label: (0, jk.jsxs)(jk.Fragment, {
              children: [(0, jk.jsx)(Ek.c, {
                name: HJ.b
              }), " ", Hk("socialBar:friends")]
            }),
            meta: Xk.loaded && !wk ? Xk.friends.length : void 0
          }), (0, jk.jsx)(gJ.e, {
            label: Hk("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: Hk("worldSocial:addFriendPlaceholder"),
            onSubmit: async kk => await fk(kk, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), tk && (0, jk.jsx)(MJ, {}), !tk && (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsxs)("div", {
              className: "PlayerRows",
              children: [Nk.map(((kk, mk) => (0, jk.jsx)(eJ.i, {
                zIndex: Vk - mk,
                player: (0, eJ.m)(kk, null),
                status: Hk("worldSocial:requestSent"),
                kM: Fk(kk)
              }, `request:${kk}`))), !wk && Tk.map(((kk, mk) => (0, jk.jsx)(eJ.e, {
                zIndex: Wk - mk,
                row: kk,
                kM: Fk(kk.friend.name),
                canInvite: (0, ZJ.c)(dk) && "here" !== kk.place,
                pending: Zk,
                invited: qk.includes(kk.friend.name),
                onInvite: () => {
                  (async kk => {
                    (0, hk.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const mk = () => {
                      Ck((mk => mk.filter((mk => mk !== kk))))
                    };
                    Ck((mk => [...mk, kk]));
                    const Qk = (0, ZJ.s)(dk, kk);
                    if ("none" !== Qk) {
                      const Gk = yk([kk], "quiet" === Qk);
                      if ("required" === Qk && !await Gk) return void mk()
                    }
                    await (0, cJ.n)(kk, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (lJ.e.record(Gk, kk), setTimeout(mk, mJ.o)) : mk()
                  })(kk.friend.name)
                }
              }, kk.friend.name))), Xk.loaded && 0 === Xk.friends.length && (0, jk.jsx)(UJ, {
                playersHere: vk,
                exclude: lk,
                rD: kk => fk(kk, "suggestion")
              })]
            }), ak && Xk.loaded && 0 === Xk.friends.length && 0 === Nk.length && (0, jk.jsx)("div", {
              className: "WorldSocialEmpty",
              children: Hk("worldSocial:whitelistNoFriends")
            })]
          })]
        }), ik && (0, jk.jsxs)(ih.ab, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, vJ.c)({
              page: "players",
              source: "invite_popup"
            }), xk()
          },
          children: [(0, jk.jsx)(Ek.c, {
            name: "users-gear"
          }), " ", Hk("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var DJ = Gk(4307);

    function aJ(kk) {
      let {
        show: mk,
        onClose: Gk,
        option: Qk
      } = kk;
      const hk = (0, Ak.j)("connectedGame", (kk => (0, DJ.e)(kk) ? kk.lobbyName : null));
      return function(kk) {
        const {
          gameEntrySource: mk,
          loadingOverlayVisible: Gk
        } = (0, pk.o)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: Qk
        } = (0, Nh.b)(), hk = (0, Ak.l)("localPlayerAlive"), xk = (0, Ak.j)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), Hk = (0, Uk.j)(), Jk = (0, ck.useRef)(null), dk = (0, ck.useRef)(null), Zk = "worldCreation" === mk, jk = Qk.whamm, Mk = Qk.getPersonalWorldLobbyName();
        (0, ck.useEffect)((() => {
          var mk;
          null !== kk && (null === (mk = dk.current) || void 0 === mk ? void 0 : mk.lobbyName) !== kk && null !== OJ(kk, Zk, jk, Mk) && (dk.current = (0, dJ.g)(kk))
        }), [Zk, kk, jk, Mk]), (0, ck.useEffect)((() => {
          if (null !== kk && (!Gk && hk && xk)) return Hk.whenShown((() => {
            var mk;
            const Gk = Jk.current === kk ? null : OJ(kk, Zk, jk, Mk);
            if (null === Gk) return;
            const Qk = (null === (mk = dk.current) || void 0 === mk ? void 0 : mk.lobbyName) === kk ? dk.current : (0, dJ.g)(kk);
            dk.current = null, Jk.current = kk,
              function(kk, mk, Gk, Qk) {
                const {
                  lobbyName: hk
                } = kk, ck = () => {
                  ! function(kk, mk) {
                    if (!NJ()) return void mk(!0);
                    const Gk = performance.now() + tJ;
                    let Qk = 0;
                    const hk = () => {
                      Qk = NJ() ? 0 : Qk + 1, Qk >= 2 ? mk(!0) : !BJ(kk) || performance.now() > Gk ? mk(!1) : setTimeout(hk, bJ)
                    };
                    setTimeout(hk, bJ)
                  }(hk, (ck => {
                    var xk;
                    Qk();
                    const Hk = "auto_existing" === mk && iJ(Gk);
                    ck && BJ(hk) && !EJ(hk) && !Hk && (KJ(kk) ? YJ(hk) : (YJ(hk), IJ(Gk), (0, dJ.c)(kk), Zm.f.toggleDialog("inviteLink", mk), "inviteLink" !== (null === (xk = Zm.f.topDialog()) || void 0 === xk ? void 0 : xk.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === mk && !KJ(kk)) return void ck();
                kk.response.then((kk => {
                  if (!("error" in kk)) return kk.settings.canManage ? void ck() : (YJ(hk), void Qk());
                  Qk()
                }))
              }(Qk, Gk, jk, (() => {
                Jk.current === kk && (Jk.current = null)
              }))
          }))
        }), [Hk, Zk, Gk, kk, hk, xk, jk, Mk])
      }(hk), (0, ck.useEffect)((() => {
        mk && null !== hk && YJ(hk)
      }), [mk, hk]), null !== hk ? (0, jk.jsx)(SJ, {
        show: mk,
        onClose: Gk,
        opener: oJ(Qk) ? Qk : "icon"
      }) : (0, jk.jsx)(sH.c, {
        show: mk,
        onClose: Gk
      })
    }
    const wJ = new Set;

    function EJ(kk) {
      return wJ.has(kk) || !!Ck.l.getItem(`worldSocialShown:${kk}`)
    }

    function YJ(kk) {
      wJ.add(kk), Ck.l.setItem(`worldSocialShown:${kk}`, !0)
    }

    function OJ(kk, mk, Gk, Qk) {
      return EJ(kk) ? null : function(kk) {
        let {
          justMade: mk,
          playerId: Gk,
          lobbyName: Qk,
          personalWorld: hk
        } = kk;
        return mk ? "auto" : !iJ(Gk) && RJ(Qk, hk) ? "auto_existing" : null
      }({
        justMade: mk,
        playerId: Gk,
        lobbyName: kk,
        personalWorld: Qk
      })
    }

    function KJ(kk) {
      let {
        answer: mk
      } = kk;
      return null !== mk && "settings" in mk && !mk.settings.canManage
    }
    const bJ = 500,
      tJ = 3e4;

    function BJ(kk) {
      return "inGame" === pk.b.get("gameState") && ek.gameBridge.latest("connectedGame").lobbyName === kk
    }

    function NJ() {
      return (0, LG.f)() || pk.b.get("loadingOverlayVisible") || (0, HG.p)()
    }
    var WJ = Gk(41571),
      VJ = Gk(6147),
      zJ = Gk(2560),
      AJ = Gk(6143);

    function yJ(kk, mk, Gk) {
      return AJ.b.overridesTexture(kk) ? AJ.b.getTexture(kk, mk).url : Gk
    }
    var FJ = Gk(14154);
    const fJ = (kk, mk) => {
        (0, ck.useEffect)((() => {
          setTimeout((() => {
            kk && kk.current && kk.current.focus()
          }), 1)
        }), [mk])
      },
      rJ = (0, ck.memo)((function(kk) {
        let {
          isInputActive: mk,
          onClose: Gk,
          onChange: Qk,
          textAreaRef: hk,
          fontSize: ck,
          lineHeight: xk,
          currText: Hk
        } = kk;
        return (0, jk.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, jk.jsx)("img", {
            src: yJ("board_full", VJ.h.BLOCK, FJ),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, jk.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Hk,
            ref: hk,
            style: {
              fontSize: `${ck}rem`,
              lineHeight: `${xk}rem`
            },
            onKeyDown: kk => {
              "Escape" !== kk.key && (kk.stopPropagation(), "Tab" === kk.key && function(kk) {
                kk.preventDefault();
                const mk = kk.target,
                  {
                    value: Gk
                  } = mk;
                let Qk = mk.selectionStart,
                  hk = mk.selectionEnd,
                  ck = Gk.slice(Qk, hk);
                if (!ck.includes("\n") && !kk.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; Qk > 0 && "\n" !== Gk[Qk - 1];) Qk--;
                const xk = "\n" === Gk[hk - 1];
                xk && hk--;
                ck = Gk.slice(Qk, hk);
                const Hk = ck.split("\n").map((mk => kk.shiftKey ? mk.replace(/^\t/, "") : "\t" + mk)).join("\n");
                if (kk.shiftKey && Gk.slice(Qk, hk) === Hk) return;
                let {
                  selectionStart: Jk
                } = mk;
                mk.setSelectionRange(Qk, hk), Jk > Qk && (!kk.shiftKey || "\t" === ck[0]) && (Jk += kk.shiftKey ? -1 : 1);
                hk = Qk + Hk.length + (xk ? 1 : 0), document.execCommand("insertText", !1, Hk), mk.setSelectionRange(Jk, hk)
              }(kk), (0, zJ.w)(kk.code) && Gk())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: Qk
          })]
        })
      }));

    function sJ(kk) {
      return 1.3 * kk
    }
    const kd = (0, ck.memo)((function(kk) {
        let {
          show: mk,
          onOpen: Gk,
          onClose: Qk
        } = kk;
        const [hk, xk] = (0, ck.useState)(null), [Hk, Jk] = (0, ck.useState)(""), [dk, Zk] = (0, ck.useState)(0), [Mk, nk] = (0, ck.useState)(null), [Xk, Uk] = (0, ck.useState)({
          text: "",
          textSize: 0
        }), gk = (kk, mk) => Mk ? (0, WJ.n)(kk, mk, Mk.width, Mk.height) : (0, WJ.h)(kk, mk), lk = kk => {
          Jk(gk(Hk, kk)), Zk(kk), Ck.j.setItem("lastBoardTextSize", kk)
        }, pk = () => {
          Qk(), Mk && Hk === Xk.text && dk === Xk.textSize || ek.gameBridge.send("writeOnBoard", {
            pos: hk,
            text: Hk,
            wJ: (0, WJ.u)(Xk.text),
            textSize: dk
          })
        };
        (0, Ak.e)("boardEditRequested", (kk => {
          var hk, ck;
          if (!cG.featureFlags.canSeePlayerWrittenText) return;
          if (null === kk) return xk(null), void(mk && Qk());
          const {
            pos: Hk,
            noticeboardSpan: dk,
            text: jk
          } = kk;
          xk(Hk), nk(dk), Jk(jk);
          const Mk = null !== (hk = null !== (ck = kk.textSize) && void 0 !== ck ? ck : Ck.j.getItem("lastBoardTextSize")) && void 0 !== hk ? hk : 0;
          Zk(Mk), Uk({
            text: jk,
            textSize: Mk
          }), Ck.j.setItem("lastBoardTextSize", Mk), Gk()
        }));
        const qk = (0, ck.useRef)(null);
        fJ(qk, mk), (0, JG.s)(qk, {
          kind: "sign",
          submit: pk
        });
        const Rk = function(kk, mk) {
            const Gk = WJ.c[kk];
            if (!mk) return Gk.uiFontSize;
            const {
              numLines: Qk,
              charsPerLine: hk
            } = (0, WJ.A)(mk.width, mk.height, kk);
            return Gk.uiFontSize * Math.min(Gk.charsPerLine / hk, Gk.numLines / Qk)
          }(dk, Mk),
          Pk = sJ(Rk);
        return (0, jk.jsxs)(oh.b, {
          className: "WriteOnBoardBg",
          close: pk,
          escDoesExit: !0,
          show: mk,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, jk.jsx)(rJ, {
            isInputActive: () => mk,
            onClose: pk,
            onChange: kk => {
              Jk(gk(kk.target.value, dk))
            },
            textAreaRef: qk,
            fontSize: Rk,
            lineHeight: Pk,
            currText: Hk
          }), (0, jk.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, jk.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, jk.jsx)(ih.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                lk(0)
              },
              disabled: 0 === dk,
              children: "Small"
            }), (0, jk.jsx)(ih.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                lk(1)
              },
              disabled: 1 === dk,
              children: "Medium"
            }), (0, jk.jsx)(ih.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                lk(2)
              },
              disabled: 2 === dk,
              children: "Large"
            })]
          })]
        })
      })),
      md = (0, ck.memo)((function(kk) {
        let {
          show: mk,
          onOpen: Gk,
          onClose: Qk
        } = kk;
        const [hk, xk] = (0, ck.useState)(""), Hk = () => {
          Qk(), ek.gameBridge.send("writeNameTag", hk)
        };
        (0, dk.h)("EditNameTag", (kk => {
          cG.featureFlags.canSeePlayerWrittenText && null !== kk && (xk(kk), Gk())
        }));
        const Jk = (0, ck.useRef)(null);
        fJ(Jk, mk), (0, JG.s)(Jk, {
          kind: "nameTag",
          submit: Hk
        });
        const Zk = WJ.P.nameTag.uiFontSize,
          Mk = sJ(Zk);
        return (0, jk.jsxs)(oh.b, {
          className: "WriteOnBoardBg",
          close: Hk,
          escDoesExit: !0,
          show: mk,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, jk.jsx)("div", {
            className: "NameTagTrim",
            children: (0, jk.jsx)(rJ, {
              isInputActive: () => mk,
              onClose: Hk,
              onChange: kk => {
                const mk = kk.target.value.replaceAll("\n", "");
                xk((0, WJ.q)(mk, "nameTag"))
              },
              textAreaRef: Jk,
              fontSize: Zk,
              lineHeight: Mk,
              currText: hk
            })
          }), (0, jk.jsx)(ih.d, {
            onClick: Hk,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Gd = Gk(767),
      Qd = Gk(22089);

    function hd(kk, mk, Gk, Qk, hk) {
      const ck = (0, Gd.W)(kk);
      return ck[mk] = Gk, {
        pages: ck,
        title: Qk,
        published: hk
      }
    }
    class cd {
      constructor(kk) {
        this.read = kk, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(kk) {
        this.clearTimer(), this.sentKey = JSON.stringify(kk), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(kk) {
        const mk = this.sentAt + 600 - Date.now();
        mk <= 0 ? this.sendIfChanged(kk) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), mk))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(kk) {
        this.clearTimer();
        const mk = JSON.stringify(kk);
        this.opening || mk === this.sentKey || (this.sentKey = mk, this.sentSinceOpen = !0, this.sentAt = Date.now(), ek.gameBridge.send("writeBook", kk))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const xd = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        onOpen: Gk,
        onClose: Qk
      } = kk;
      const [hk, xk] = (0, ck.useState)(""), [Hk, Jk] = (0, ck.useState)(0), [Zk, Mk] = (0, ck.useState)(!1), [nk, ek] = (0, ck.useState)((0, Gd.W)([])), [Xk, Uk] = (0, ck.useState)("Title"), [gk, lk] = (0, ck.useState)(!0), pk = () => hd(nk, Hk, hk, Xk, !gk), qk = (0, ck.useRef)(pk), [Ck] = (0, ck.useState)((() => new cd((() => qk.current()))));
      (0, ck.useLayoutEffect)((() => {
        qk.current = pk, Ck.rendered()
      })), (0, ck.useEffect)((() => {
        if (!mk) return;
        const kk = () => {
            "hidden" === document.visibilityState && Ck.saveNow()
          },
          Gk = () => {
            Ck.saveNow()
          };
        return document.addEventListener("visibilitychange", kk), window.addEventListener("pagehide", Gk), () => {
          document.removeEventListener("visibilitychange", kk), window.removeEventListener("pagehide", Gk), Ck.saveNow()
        }
      }), [mk, Ck]);
      (0, dk.h)("gameConnectionResumed", (() => {
        Ck.resumed()
      })), (0, dk.h)("EditBook", (kk => {
        let {
          pages: mk,
          title: Qk,
          isPublished: hk
        } = kk;
        var ck, Hk;
        cG.featureFlags.canSeePlayerWrittenText && (null !== mk ? (Ck.opened(hd(mk, 0, null !== (ck = mk[0]) && void 0 !== ck ? ck : "", Qk, hk)), ek(mk), xk(null !== (Hk = mk[0]) && void 0 !== Hk ? Hk : ""), Uk(Qk), Jk(0), Mk(!1), lk(!hk), Gk()) : ek((0, Gd.W)([])))
      }));
      const Rk = (0, ck.useRef)(null),
        Pk = (0, ck.useRef)(null);
      fJ(Rk, mk), (0, JG.s)(Rk, {
        kind: "book"
      }), (0, JG.s)(Pk, {
        kind: "jj"
      });
      const Lk = WJ.P.book.uiFontSize,
        ik = sJ(Lk),
        Ik = kk => {
          Zk && (nk[Hk] = hk, Mk(!1)), xk(nk[kk]), Jk(kk)
        };
      return (0, jk.jsxs)(oh.b, {
        className: "WriteOnBoardBg",
        close: () => {
          Ck.saveNow(), Qk()
        },
        escDoesExit: !0,
        show: mk,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, jk.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, jk.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Xk,
            ref: Pk,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${ik}rem`
            },
            onKeyDown: kk => {
              gk && kk.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kk => {
              let mk = kk.target.value;
              mk = (0, WJ.q)(mk, "jj"), Uk(mk)
            },
            readOnly: !gk
          }), (0, jk.jsx)("img", {
            src: yJ("book_page", VJ.h.ITEM, Qd),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, jk.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, jk.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: hk,
              ref: Rk,
              style: {
                fontSize: `${Lk}rem`,
                lineHeight: `${ik}rem`
              },
              onKeyDown: kk => {
                gk && kk.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: kk => {
                const mk = kk.target.value;
                xk((0, WJ.q)(mk, "book")), Mk(!0)
              },
              readOnly: !gk
            })
          })]
        }), (0, jk.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, jk.jsx)(ih.d, {
            disabled: 0 === Hk,
            onClick: () => {
              Ik(Hk - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, jk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, jk.jsx)(ih.d, {
            disabled: 9 === Hk,
            onClick: () => {
              Ik(Hk + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, jk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, jk.jsx)(ih.d, {
            onClick: () => {
              lk(!gk), Ck.save({
                ...pk(),
                published: gk
              })
            },
            className: "BookNavButton",
            children: gk ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var Hd = Gk(4290),
      Jd = Gk(12740);

    function dd(kk) {
      let {
        show: mk,
        buttons: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Rk.F)(), hk = (0, ck.useRef)(null);
      return (0, ck.useEffect)((() => {
        var kk, Gk;
        const Qk = mk ? (0, Hd.B)() : null;
        if (!Qk || !(0, fk.j)()) return;
        const ck = (0, Hd.l)().findIndex((kk => kk.id === Qk));
        (0, Jd.r)(null !== (kk = null === (Gk = hk.current) || void 0 === Gk ? void 0 : Gk.children[ck]) && void 0 !== kk ? kk : null)
      }), [mk]), 0 === Gk.length ? null : (0, jk.jsx)("div", {
        ref: hk,
        className: "ClientGameInventoryButtons",
        onPointerDown: kk => {
          kk.stopPropagation()
        },
        onPointerUp: kk => {
          kk.stopPropagation()
        },
        children: Gk.map((kk => {
          const mk = Qk(kk.labelKey);
          return (0, jk.jsxs)(ih.k, {
            className: kk.className,
            disabled: kk.disabled,
            onClick: () => {
              (0, Hd.s)(kk)
            },
            ariaLabel: kk.iconOnly ? mk : void 0,
            title: kk.iconOnly ? mk : void 0,
            children: [kk.icon && (0, jk.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === kk.icon.kind && (0, jk.jsx)(ak.b, {
                itemName: kk.icon.name,
                amount: 0
              }), "image" === kk.icon.kind && (0, jk.jsx)("img", {
                src: kk.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === kk.icon.kind && (0, jk.jsx)(Ek.c, {
                name: kk.icon.name
              })]
            }), !kk.iconOnly && mk]
          }, kk.id)
        }))
      })
    }
    var Zd = Gk(39335),
      jd = Gk(38836),
      Md = Gk(1739);
    let nd = null;
    window.setShowInventoryAdsOverride = kk => {
      nd = kk
    };
    const ed = 24e4;

    function Xd(kk) {
      var mk;
      let {
        draggedInfo: {
          name: Gk,
          attributes: Qk,
          amount: hk
        },
        toAddRef: ck
      } = kk;
      return (0, jk.jsx)("div", {
        className: "DraggedInvenItem",
        ref: ck,
        children: (0, jk.jsx)(ak.b, {
          itemName: Gk,
          amount: hk,
          enchantmentTier: null === Qk || void 0 === Qk || null === (mk = Qk.customAttributes) || void 0 === mk ? void 0 : mk.enchantmentTier,
          bar: (0, zk.h)(Qk)
        })
      })
    }

    function Ud(kk) {
      let {
        className: mk = "",
        displayInfo: Gk,
        domRef: Qk
      } = kk;
      return (0, jk.jsxs)(Ph.c, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${mk}`,
        ref: Qk,
        children: [(0, jk.jsx)(Zk.d, {
          text: (0, Wk.mb)(Gk.name, {
            fontStyle: Gk.fontStyle
          })
        }), (0, jk.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, jk.jsx)(Zk.d, {
            text: Gk.desc
          })
        })]
      })
    }

    function gd(kk) {
      let {
        info: mk,
        draggedInfo: Gk
      } = kk;
      const Qk = (0, ck.useRef)(null);
      return (0, ck.useLayoutEffect)((() => {
        const kk = Qk.current,
          {
            left: Gk,
            top: hk
          } = function(kk, mk, Gk, Qk) {
            const hk = Qk.left * Gk.width / 100 + 4,
              ck = Gk.width - Qk.right * Gk.width / 100 - 4 - mk.width,
              xk = Qk.top * Gk.height / 100 + 4,
              Hk = Gk.height - 4 - mk.height;
            return {
              left: Math.max(hk, Math.min(kk.x - mk.width / 2, ck)),
              top: Math.max(xk, Math.min(kk.y - 48 - mk.height, Hk))
            }
          }({
            x: mk.initTouchX,
            y: mk.initTouchY
          }, {
            width: kk.offsetWidth,
            height: kk.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, pk.b.get("notchSize"));
        kk.style.left = `${Gk}px`, kk.style.top = `${hk}px`
      }), [mk]), (0, jk.jsxs)(Ph.c, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: Qk,
        children: [(0, jk.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Gk.amount / mk.maxAmount * 100 + "%"
          }
        }), (0, jk.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Gk.amount, "/", mk.maxAmount]
        })]
      })
    }
    var ld = Gk(906);
    const pd = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        onOpen: Gk,
        onClose: Qk
      } = kk;
      const hk = (0, ck.useRef)({
          pos: null
        }),
        [xk, Hk] = (0, ck.useState)([0, 0, 0, 0]),
        {
          userContext: Jk
        } = (0, Nh.b)();
      (0, Ak.e)("ironChestOpenRequested", (kk => {
        let {
          pos: mk,
          ownerDbId: Qk,
          cachedPasskey: ck
        } = kk;
        if (hk.current.pos = mk, Qk !== Jk.whamm) return null !== ck ? (Hk(ck), void dk(ck)) : void Gk();
        dk(xk)
      })), (0, Ak.e)("localEffectUpdated", (kk => {
        "Thief" === kk && Qk()
      }));
      const dk = kk => {
        const {
          pos: mk
        } = hk.current;
        ek.gameBridge.send("openIronChest", {
          pos: mk,
          IH: kk
        })
      };
      return (0, jk.jsx)(oh.b, {
        className: "IronChestPasskeyInputScreenOuter",
        close: Qk,
        escDoesExit: !0,
        show: mk,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, jk.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, jk.jsx)(qd, {
            IH: xk,
            onPasskeyUpdated: Hk,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              dk(xk)
            }
          })
        })
      })
    }));

    function qd(kk) {
      let {
        className: mk = "",
        IH: Gk,
        onPasskeyUpdated: Qk,
        confirmText: hk,
        onConfirm: ck
      } = kk;
      const {
        t: xk
      } = (0, Rk.F)();
      return (0, jk.jsxs)("div", {
        className: `${mk} IronChestPasskeyInput`,
        children: [(0, jk.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: xk("ironChest:passkeyInputTitle")
        }), (0, jk.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(ld.f.ironChestPasskeyLength).fill(0).map(((kk, mk) => (0, jk.jsx)(Cd, {
            digit: Gk[mk],
            onPasskeyDigitUpdated: kk => {
              const hk = [...Gk];
              hk[mk] = kk, Qk(hk)
            }
          }, mk)))
        }), (0, jk.jsx)(ih.k, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: ck,
          children: xk(hk)
        })]
      })
    }

    function Cd(kk) {
      let {
        digit: mk,
        onPasskeyDigitUpdated: Gk
      } = kk;
      return (0, jk.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, jk.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, jk.jsx)(ih.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Gk(Wk.d.mod(mk + 1, 10))
            },
            children: (0, jk.jsx)(Ek.c, {
              name: "angle-up"
            })
          }), (0, jk.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: mk
          }), (0, jk.jsx)(ih.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Gk(Wk.d.mod(mk - 1, 10))
            },
            children: (0, jk.jsx)(Ek.c, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function od(kk, mk) {
      return function(kk) {
        return "number" === typeof kk && Number.isFinite(kk) && kk > 0
      }(mk) ? Math.floor((null !== kk && void 0 !== kk ? kk : 0) / mk) : null
    }

    function Rd(kk, mk, Gk) {
      const Qk = od(kk, mk);
      return null === Qk ? 0 : Qk === Gk ? 100 : (null !== kk && void 0 !== kk ? kk : 0) % mk / mk * 100
    }
    var Pd = Gk(39117),
      Ld = Gk(42455);

    function Id(kk) {
      let {
        specialItemInfo: mk,
        setHovered: Gk,
        pointerDown: Qk,
        pointerUp: hk,
        enchantingTablePosition: xk,
        enchantingTableBlockName: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Rk.F)(), [dk, Zk] = (0, ck.useState)(null), [Mk, nk] = (0, ck.useState)(null), Xk = (0, qk.n)("auraPerLevel"), Uk = od((0, Ak.l)("aura"), Xk);
      (0, ck.useEffect)((() => {
        if (!mk) return void Zk(null);
        let kk = !0;
        return ek.gameBridge.query("enchantingOffer", {
          slot: mk.idx,
          name: mk.name,
          blockName: Hk
        }).then((Gk => {
          var Qk, hk;
          let {
            perks: ck,
            options: xk
          } = Gk;
          if (!kk) return;
          const Hk = {
            isEnchantable: ck.length > 0,
            possibleEnchantments: ck,
            options: xk.map((kk => {
              let {
                level: mk,
                odds: Gk
              } = kk;
              return {
                level: mk,
                possibilities: Object.fromEntries(Gk.map(((kk, mk) => [`Tier ${mk+1}`, kk])))
              }
            })),
            isAlreadyEnchanted: ck.length > 0 && void 0 !== (null === (Qk = mk.attributes) || void 0 === Qk || null === (hk = Qk.customAttributes) || void 0 === hk ? void 0 : hk.enchantmentTier)
          };
          Zk(Hk), (kk => {
            const mk = kk.options.map((kk => Object.entries(kk.possibilities).map((kk => {
              let [mk, Gk] = kk;
              return {
                str: `${mk}: ${Gk>0?Gk<.01?Gk.toPrecision(1):Gk.toFixed(2):0}%\n`,
                style: {
                  color: Wk.cb[mk]
                }
              }
            }))));
            nk(mk)
          })(Hk)
        })), () => {
          kk = !1
        }
      }), [mk, xk, Hk]);
      const gk = [];
      for (let ck = 0; ck < Ld.d; ck++) {
        const kk = null === dk || void 0 === dk ? void 0 : dk.options[ck],
          Qk = !kk || null === Uk || kk.level > Uk;
        gk.push((0, jk.jsx)(ih.d, {
          className: "EnchantmentButton",
          onPointerEnter: kk ? kk => null === Gk || void 0 === Gk ? void 0 : Gk()(!0, {
            name: "",
            desc: Mk[ck]
          }, kk) : void 0,
          onPointerLeave: kk ? () => null === Gk || void 0 === Gk ? void 0 : Gk()(!1) : void 0,
          onClick: Qk ? void 0 : () => {
            ek.gameBridge.send("enchantItem", {
              slot: mk.idx,
              level: kk.level,
              tablePos: xk
            }), Zk(null)
          },
          disabled: Qk,
          children: kk ? (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Jk("enchantments:cost"), ": ", Jk("enchantments:levels", {
                level: kk.level
              })]
            }), (0, jk.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, jk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, jk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Jk("enchantments:tier")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [mk, Gk] = kk;
                  return 0 === Gk ? null : (0, jk.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Wk.cb[mk]
                    },
                    children: mk
                  }, mk)
                }))]
              }), (0, jk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, jk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Jk("enchantments:odds")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [mk, Gk] = kk;
                  return 0 === Gk ? null : (0, jk.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Wk.cb[mk]
                    },
                    children: [Gk > 0 && Gk < .1 ? "<0.1" : Gk.toFixed(0 < Gk && Gk < .95 ? 1 : 0), "%"]
                  }, mk)
                }))]
              })]
            })]
          }) : !1 === (null === dk || void 0 === dk ? void 0 : dk.isEnchantable) ? (0, jk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Jk("enchantments:notEnchantable")
          }) : (0, jk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Jk("enchantments:enterItem")
          })
        }, ck))
      }
      return (0, jk.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, jk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Hk
        }), (0, jk.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, jk.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, jk.jsx)(mm, {
              idx: yk,
              setHovered: kk => {
                null === Gk || void 0 === Gk || Gk(yk)(kk)
              },
              pointerDown: Qk,
              pointerUp: hk,
              draggedInfo: null,
              specialItemInfo: mk,
              variation: "Enchanting Table"
            }), dk && dk.possibleEnchantments.length > 0 && (0, jk.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, jk.jsx)("h2", {
                children: "Possible Perks:"
              }), dk.possibleEnchantments.map((kk => (0, jk.jsxs)(ck.Fragment, {
                children: [(0, jk.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, jk.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, jk.jsx)(ak.b, {
                      itemName: `${kk} Enchantment`,
                      amount: 1
                    })
                  }), (0, jk.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: kk
                  })]
                }), (0, jk.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Jk((0, Pd.h)(kk).translationKey)
                })]
              }, kk)))]
            })]
          }), (0, jk.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [dk && dk.isAlreadyEnchanted && (0, jk.jsx)(Ph.c, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Jk("enchantments:alreadyEnchanted")
            }), gk]
          })]
        })]
      })
    }
    var Td = Gk(42463);

    function vd(kk) {
      var mk;
      let {
        specialItemInfo: Gk,
        setSpecialItemInfo: Qk,
        setHovered: hk,
        pointerDown: xk,
        pointerUp: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Rk.F)(), dk = (0, Ak.j)("inventory", (kk => kk.freeSlots)), [Zk, Mk] = (0, ck.useState)(null);
      (0, ck.useEffect)((() => {
        if (Gk) {
          const kk = (0, Td.b)(Gk.name, Gk.amount);
          Mk({
            salvageable: !!kk,
            produces: kk
          })
        } else Mk(null)
      }), [Gk, null === Gk || void 0 === Gk ? void 0 : Gk.name, null === Gk || void 0 === Gk ? void 0 : Gk.amount]);
      const nk = !!Gk && !(null === Zk || void 0 === Zk || !Zk.salvageable) && !(null !== (mk = Zk.produces) && void 0 !== mk && mk.some((kk => {
        let {
          amt: mk
        } = kk;
        return mk < 1
      })));
      return (0, jk.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, jk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Jk("item:salvagingTable")
        }), (0, jk.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, jk.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, jk.jsx)(mm, {
              idx: yk,
              setHovered: kk => {
                null === hk || void 0 === hk || hk(yk)(kk)
              },
              pointerDown: xk,
              pointerUp: Hk,
              draggedInfo: null,
              specialItemInfo: Gk,
              variation: "Salvaging Table"
            })
          }), (0, jk.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, jk.jsx)(ih.d, {
              className: "SalvageButton",
              onClick: nk ? () => {
                const {
                  idx: kk,
                  name: mk,
                  amount: hk
                } = Gk;
                ek.gameBridge.send("salvageItem", {
                  slot: kk,
                  name: mk,
                  amount: hk
                }) && (Mk(null), Qk(null))
              } : void 0,
              disabled: !nk,
              children: Zk ? Zk.salvageable ? Zk.produces.some((kk => {
                let {
                  amt: mk
                } = kk;
                return mk < 1
              })) ? (0, jk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, jk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Jk("salvagingTable:notEnoughResources")
                })
              }) : dk < Zk.produces.length ? (0, jk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, jk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Jk("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, jk.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, jk.jsx)("div", {
                  className: "SalvageText",
                  children: Jk("salvagingTable:salvage")
                }), (0, jk.jsx)("div", {
                  className: "SalvageIcons",
                  children: Zk.produces.map(((kk, mk) => {
                    let {
                      item: Gk,
                      amt: Qk
                    } = kk;
                    return (0, jk.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: Gk,
                        amount: Math.floor(Qk)
                      })
                    }, mk)
                  }))
                })]
              }) : (0, jk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, jk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Jk("salvagingTable:unsalvageable")
                })
              }) : (0, jk.jsx)(jk.Fragment, {})
            })
          })]
        })]
      })
    }
    var Sd = Gk(151),
      ud = Gk(9761),
      Dd = Gk(5555),
      wd = Gk(2214),
      Ed = Gk(12749),
      Yd = Gk(2202);

    function Od(kk, mk) {
      const Gk = kk.map((kk => {
          let {
            items: mk
          } = kk;
          return function(kk) {
            return JSON.stringify([...new Set(kk)].sort())
          }(mk)
        })),
        Qk = new Map;
      for (const xk of Gk) {
        var hk;
        Qk.set(xk, (null !== (hk = Qk.get(xk)) && void 0 !== hk ? hk : 0) + 1)
      }
      const ck = new Map;
      return kk.map(((kk, hk) => {
        let {
          items: xk,
          amt: Hk
        } = kk, Jk = 0;
        const dk = [];
        for (const Gk of new Set(xk)) {
          const kk = mk(Gk);
          Jk += kk, kk > 0 && dk.push(Gk)
        }
        0 === dk.length && dk.push(xk[0]);
        const Zk = Gk[hk];
        let jk = Jk;
        if (Qk.get(Zk) > 1) {
          var Mk;
          const kk = null !== (Mk = ck.get(Zk)) && void 0 !== Mk ? Mk : Jk;
          jk = Math.max(Math.min(Hk, kk), 0), ck.set(Zk, kk - jk)
        }
        return {
          shownItems: dk,
          need: Hk,
          have: jk,
          missing: Math.max(Hk - jk, 0)
        }
      }))
    }

    function Kd(kk, mk, Gk) {
      const Qk = kk.trim().toLowerCase();
      if ("" === Qk) return 0;
      let hk = null;
      for (const ck of mk) {
        const kk = ck.toLowerCase().indexOf(Qk);
        if (0 === kk) return 0;
        kk > 0 && (hk = 1)
      }
      if (null !== hk) return hk;
      for (const ck of Gk)
        if (ck.toLowerCase().includes(Qk)) return 2;
      return null
    }

    function bd(kk) {
      return kk.map((kk => {
        var mk;
        return kk ? {
          name: kk.name,
          amount: null !== (mk = kk.amount) && void 0 !== mk ? mk : 1
        } : null
      }))
    }

    function td(kk) {
      return kk < 1e3 ? `${kk}` : kk < 1e4 ? Math.floor(kk / 100) / 10 + "k" : `${Math.floor(kk/1e3)}k`
    }
    var Bd = Gk(42469),
      Nd = Gk(4513);
    const Wd = ih.d,
      Vd = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      zd = () => {
        const kk = (0, zm.f)();
        return kk ? kk.getPadRepeatTiming(Vd) : Vd
      };

    function Ad(kk, mk, Gk) {
      var Qk, hk;
      const ck = (0, Fk.u)(mk, kk);
      let xk = null === (Qk = mk[kk]) || void 0 === Qk ? void 0 : Qk.description;
      if (Gk && (null === (hk = (0, Bd.f)().get(kk)) || void 0 === hk || !hk.hideIngredients)) {
        xk ? (xk = (0, Wk.mb)(xk), xk.push({
          str: "\n"
        })) : xk = [], xk.push({
          str: "\n"
        }), xk.push({
          str: "Can be crafted from:\n"
        });
        for (const kk of Gk) "string" === typeof kk && (xk.push({
          icon: kk,
          style: {
            fontSize: "1.5em"
          }
        }), xk.push({
          str: " "
        }), xk.push(...(0, Wk.mb)((0, Fk.u)(mk, kk))), xk.push({
          str: "\n"
        }))
      }
      return {
        name: ck,
        desc: xk
      }
    }

    function yd(kk) {
      let {
        name: mk,
        XH: Gk
      } = kk;
      return `${mk}_${Gk}`
    }

    function Fd(kk) {
      var mk;
      let {
        onClick: Gk,
        itemName: Qk,
        recipeId: hk,
        isSelected: xk,
        haveIngredients: Jk,
        craftable: dk,
        setHovered: Mk,
        padActions: nk,
        marked: ek,
        lock: Xk,
        itemInfo: Uk
      } = kk;
      const gk = (0, ck.useRef)(null);
      return (0, Ed.f)(gk, {
        press: kk => !Jk || "secondary" === kk && !dk ? (nk.refuse(), !1) : "primary" === kk ? (nk.choose(), !0) : nk.craft(),
        release: nk.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, jk.jsxs)("div", {
        ref: gk,
        className: Hk()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Jk && !Xk,
          CraftableItemMarked: ek,
          CraftableItemLocked: void 0 !== Xk,
          CraftableItemLockedFar: (null !== (mk = null === Xk || void 0 === Xk ? void 0 : Xk.stepsAway) && void 0 !== mk ? mk : 1) > 1
        }),
        "data-recipe-key": hk,
        "data-pad-inventory-default": xk ? "" : void 0,
        onClick: Gk,
        style: {
          cursor: xk ? null : "pointer"
        },
        onPointerEnter: kk => {
          null === Mk || void 0 === Mk || Mk(!0, Ad(Qk, Uk)), !xk && (0, Yd.l)(kk.nativeEvent) && (0, Qm.k)() && Gk()
        },
        onPointerLeave: () => {
          null === Mk || void 0 === Mk || Mk(!1)
        },
        children: [(0, jk.jsx)(ak.b, {
          itemName: Qk,
          amount: 1
        }), ek && (0, jk.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Xk && (0, jk.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, jk.jsx)(Ek.c, {
            name: "lock"
          }), (0, jk.jsx)(Zk.d, {
            text: Xk.tag
          })]
        })]
      })
    }

    function fd(kk) {
      let {
        idx: mk,
        status: Gk,
        shownItem: Qk,
        dim: hk,
        onHoverStart: xk,
        onHoverEnd: Jk,
        onPadBack: dk
      } = kk;
      const Zk = (0, ck.useRef)(null);
      (0, Ed.f)(Zk, {
        press: () => !1,
        back: dk,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const Mk = Gk.need > 0 ? Math.min(Gk.have / Gk.need, 1) : 1;
      return (0, jk.jsxs)("div", {
        ref: Zk,
        className: Hk()("CupTile", {
          Short: Gk.missing > 0
        }),
        style: {
          width: hk,
          height: hk
        },
        "data-craft-ingredient": mk,
        onPointerEnter: xk,
        onPointerLeave: Jk,
        children: [(0, jk.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${Mk})`
          }
        }), (0, jk.jsx)(ak.b, {
          itemName: Qk,
          amount: 0
        }), (0, jk.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [td(Gk.have), "/", td(Gk.need)]
        })]
      })
    }

    function rd(kk) {
      var mk, Gk, Qk, hk, xk;
      let {
        show: Jk,
        recipeItem: {
          name: dk,
          XH: Mk,
          requires: nk,
          produces: Xk,
          haveIngredients: Uk
        },
        detail: gk,
        onCraft: lk,
        setHovered: pk,
        craftButtonRef: qk,
        onPadBack: Ck,
        showPadShortcut: Pk,
        refusedCount: Lk,
        lock: ik,
        itemInfo: Ik
      } = kk;
      const {
        t: Tk
      } = (0, Rk.F)(), vk = null !== gk && !gk.roomForOne, Sk = null !== (mk = null === gk || void 0 === gk ? void 0 : gk.craftAllTimes) && void 0 !== mk ? mk : 0, uk = Od(nk, (kk => {
        var mk;
        return null !== (mk = null === gk || void 0 === gk ? void 0 : gk.amounts[kk]) && void 0 !== mk ? mk : 0
      }));
      let Dk = "4rem",
        wk = 4;
      3 === nk.length || 4 === nk.length ? Dk = "3.75rem" : nk.length >= 5 && (Dk = "3rem"), 4 === nk.length ? wk = 2 : nk.length <= 6 && (wk = 3);
      const Ek = `calc(${wk} * ${Dk} + ${wk-1} * 0.4rem + 1px)`,
        Yk = (0, ck.useRef)(null),
        Ok = (0, ck.useRef)(null);
      (0, ck.useLayoutEffect)((() => {
        Yk.current.scrollTop = 0
      }), [dk, Mk]);
      const Kk = (0, ck.useRef)(Lk);
      (0, ck.useEffect)((() => {
        if (Lk === Kk.current) return;
        Kk.current = Lk;
        const kk = (0, Nd.c)() ? [{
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
        for (const Qk of null !== (mk = null === (Gk = Yk.current) || void 0 === Gk ? void 0 : Gk.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== mk ? mk : []) {
          var mk, Gk;
          Qk.animate(kk, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [Lk]);
      const bk = (kk, mk, Gk) => {
          var Qk;
          if ((0, Bd.f)().has(dk)) return void(Gk && clearInterval(tk.current));
          const hk = null !== (Qk = null === gk || void 0 === gk ? void 0 : gk.resultStackable) && void 0 !== Qk && Qk,
            ck = bd(ek.gameBridge.latest("inventory").player),
            {
              UH: xk,
              AJ: Hk,
              amountAddedToSlot: Jk
            } = ek.gameBridge.send("craftRecipe", {
              name: dk,
              XH: Mk,
              times: mk || kk && hk ? null : 1
            });
          if (xk > 0) {
            const mk = [],
              Qk = new Set(nk.flatMap((kk => {
                let {
                  items: mk
                } = kk;
                return mk
              }))),
              xk = function(kk, mk, Gk) {
                const Qk = [];
                for (let hk = 0; hk < kk.length; hk++) {
                  const ck = kk[hk];
                  if (!ck || !Gk.has(ck.name)) continue;
                  const xk = mk[hk],
                    Hk = (null === xk || void 0 === xk ? void 0 : xk.name) === ck.name ? xk.amount : 0;
                  Hk < ck.amount && Qk.push({
                    idx: hk,
                    itemName: ck.name,
                    amount: ck.amount - Hk
                  })
                }
                return Qk
              }(ck, bd(ek.gameBridge.latest("inventory").player), Qk).slice(0, 12),
              jk = Gk ? 0 : Math.min(50, 400 / xk.length),
              Mk = Gk ? 220 : 320;
            for (const kk of xk) {
              var Zk;
              const Gk = nk.findIndex((mk => {
                  let {
                    items: Gk
                  } = mk;
                  return Gk.includes(kk.itemName)
                })),
                Qk = null === (Zk = Yk.current) || void 0 === Zk ? void 0 : Zk.querySelector(`[data-craft-ingredient="${Gk}"]`),
                hk = (0, Fk.f)(kk.idx);
              Qk && hk && mk.push({
                kind: "ingredient",
                itemName: kk.itemName,
                amount: kk.amount,
                AJ: kk.idx,
                from: hk,
                to: (0, Fk.f)(Qk),
                delayMs: Math.round(mk.length * jk),
                durationMs: Mk
              })
            }
            let Xk;
            if (null !== Hk && Jk > 0 && Ok.current) {
              const kk = mk.length > 0 ? mk[mk.length - 1].delayMs + .6 * Mk : 0;
              Xk = {
                itemName: dk,
                amount: Jk,
                AJ: Hk,
                from: (0, Fk.f)(Ok.current),
                delayMs: Math.round(kk)
              }
            }
            lk(Xk, kk && !hk ? Hk : null, mk), jd.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        tk = (0, ck.useRef)(null);
      (0, ck.useEffect)((() => () => {
        clearInterval(tk.current)
      }), []);
      const Bk = (kk, mk) => {
          bk(kk, !1, !1), clearInterval(tk.current), mk && (tk.current = setTimeout((() => {
            tk.current = setInterval((() => {
              bk(kk, !1, !0)
            }), mk.intervalMs)
          }), mk.initialDelayMs))
        },
        Nk = () => {
          clearInterval(tk.current)
        },
        Wk = !Uk || vk || Boolean(ik),
        Vk = (0, ck.useRef)(null),
        zk = null !== (Gk = null === (Qk = (0, ZG.c)()) || void 0 === Qk ? void 0 : Qk.hideButtonHints) && void 0 !== Gk && Gk,
        Ak = null !== (hk = null === (xk = (0, zm.f)()) || void 0 === xk ? void 0 : xk.getBoundButton("inventorySecondary")) && void 0 !== hk ? hk : null,
        yk = () => !Wk && (bk(!1, !0, !1), !0);
      (0, Ed.f)(qk, {
        press: kk => "secondary" === kk ? yk() : !Wk && (Bk(!1, zd()), !0),
        release: Nk,
        back: Ck,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Ed.f)(Vk, {
        press: yk,
        back: Ck,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [fk, rk] = (0, ck.useState)(0), [sk, km] = (0, ck.useState)(null);
      (0, ck.useEffect)((() => {
        if (!0 === Jk) {
          rk(0);
          const kk = setInterval((() => {
            rk((kk => kk + 1))
          }), 1e3);
          return () => {
            clearInterval(kk)
          }
        }
        return () => {}
      }), [Jk]);
      const mm = null === gk || void 0 === gk ? void 0 : gk.ingredientsCraftedFrom,
        Gm = (0, ck.useRef)(pk);
      (0, ck.useEffect)((() => {
        Gm.current = pk
      }), [pk]);
      const Qm = !(null === ik || void 0 === ik || !ik.hideIngredients);
      (0, ck.useEffect)((() => {
        var kk, mk;
        if (!sk) return;
        if (Qm) return km(null), void(null === (mk = Gm.current) || void 0 === mk || mk.call(Gm, !1));
        const Gk = sk[fk % sk.length];
        null === (kk = Gm.current) || void 0 === kk || kk.call(Gm, !0, Ad(Gk, Ik, null === mm || void 0 === mm ? void 0 : mm[Gk]))
      }), [sk, fk, Ik, mm, Qm]);
      const hm = !!ik,
        cm = (0, ck.useRef)(!1);
      (0, ck.useEffect)((() => {
        var kk;
        hm && (clearInterval(tk.current), Qm && cm.current && (cm.current = !1, null === (kk = Gm.current) || void 0 === kk || kk.call(Gm, !1)))
      }), [hm, Qm]);
      const xm = (0, Fk.u)(Ik, dk);
      return (0, jk.jsxs)("div", {
        ref: Yk,
        className: "CraftableInfo SmallTextBold",
        children: [(0, jk.jsx)("div", {
          className: "CraftableHeader",
          children: (0, jk.jsx)(Zk.d, {
            text: xm
          })
        }), !Qm && (0, jk.jsx)("div", {
          className: Hk()("CraftableIngredients", {
            Compact: nk.length >= 5
          }),
          style: {
            maxWidth: Ek
          },
          children: uk.map(((kk, mk) => {
            const Gk = kk.shownItems[fk % kk.shownItems.length];
            return (0, jk.jsx)(fd, {
              idx: mk,
              status: kk,
              shownItem: Gk,
              dim: Dk,
              onHoverStart: () => {
                km(kk.shownItems)
              },
              onHoverEnd: () => {
                km(null), null === pk || void 0 === pk || pk(!1)
              },
              onPadBack: Ck
            }, mk)
          }))
        }), ik && (0, jk.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, jk.jsx)(Zk.d, {
            text: ik.reason
          })
        }), !ik && (!Uk || vk) && (0, jk.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Uk && "Missing ingredients", (0, jk.jsx)("br", {}), vk && "Inventory is full"]
        }), !Qm && (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsxs)(Wd, {
            ref: qk,
            className: "DoCraftButton",
            onPointerDown: kk => {
              Bk((0, Fk.w)(kk), (0, Yd.l)(kk.nativeEvent) ? zd() : Vd)
            },
            onPointerUp: Nk,
            onPointerLeave: Nk,
            disabled: Wk,
            children: [Pk && Ak && !Wk && !zk && (0, jk.jsx)(dG.c, {
              className: "CraftShortcutGlyph",
              glyph: Ak
            }), (0, jk.jsx)("div", {
              ref: Ok,
              className: "DoCraftItem",
              onPointerEnter: () => {
                cm.current = !0, null === pk || void 0 === pk || pk(!0, Ad(dk, Ik))
              },
              onPointerLeave: () => {
                cm.current = !1, null === pk || void 0 === pk || pk(!1)
              },
              children: (0, jk.jsx)(ak.b, {
                itemName: dk,
                amount: Xk
              })
            })]
          }), (0, jk.jsxs)(Wd, {
            ref: Vk,
            className: "DoCraftAllButton",
            onPointerDown: kk => {
              bk((0, Fk.w)(kk), !0, !1)
            },
            disabled: Wk,
            children: [(0, jk.jsx)("span", {
              className: "CraftAllLabel",
              children: Tk("general:craftAll")
            }), Sk > 0 && (0, jk.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", td(Sk)]
            })]
          })]
        })]
      })
    }

    function sd(kk) {
      let {
        selectedIdx: mk,
        hidden: Gk
      } = kk;
      const Qk = (0, fk.s)(),
        hk = (0, ck.useRef)(null);
      return (0, ck.useLayoutEffect)((() => {
        const kk = hk.current,
          Qk = null === kk || void 0 === kk ? void 0 : kk.parentElement;
        if (!Qk || !kk) return;
        const ck = Qk.querySelector(".CraftableItems");
        Gk && (kk.style.opacity = "0");
        const xk = new ResizeObserver((() => {
            var hk, xk;
            if (Gk) return void(kk.style.opacity = "0");
            const Hk = null === ck || void 0 === ck ? void 0 : ck.children[mk],
              Jk = null === (hk = null !== (xk = null === Hk || void 0 === Hk ? void 0 : Hk.querySelector(".InvenItem")) && void 0 !== xk ? xk : Hk) || void 0 === hk ? void 0 : hk.getBoundingClientRect();
            if (!Jk || 0 === Jk.width) return void(kk.style.opacity = "0");
            const dk = Qk.getBoundingClientRect();
            kk.style.opacity = "1", kk.style.width = `${Jk.width}px`, kk.style.height = `${Jk.height}px`, kk.style.transform = `translate(${Jk.left-dk.left+Qk.scrollLeft}px, ${Jk.top-dk.top+Qk.scrollTop}px)`
          })),
          Hk = new MutationObserver((() => {
            xk.unobserve(Qk), xk.observe(Qk)
          }));
        return xk.observe(Qk), ck && (Hk.observe(ck, {
          childList: !0,
          subtree: !0
        }), xk.observe(ck)), () => {
          Hk.disconnect(), xk.disconnect()
        }
      }), [mk, Gk]), (0, jk.jsx)("div", {
        ref: hk,
        className: Hk()("SelectionReticle", {
          Secondary: Qk
        })
      })
    }

    function kZ(kk, mk, Gk) {
      return kk ? (0, Sd.e)(ud.g, kk) ? mZ(kk, mk, Gk) : kk : Gk("classicGame:handCrafting")
    }

    function mZ(kk, mk, Gk) {
      var Qk;
      const hk = null === (Qk = mk[kk]) || void 0 === Qk ? void 0 : Qk.displayName;
      if ("string" === typeof hk) return Gk(hk);
      const ck = ek.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(hk) ? hk.map((kk => {
        if ("string" === typeof kk) return kk;
        if ("translationKey" in kk) return Gk(kk.translationKey, (0, Rk.q)(kk.params, ck));
        if ("str" in kk) {
          if ("string" === typeof kk.str) return kk.str;
          if ("translationKey" in kk.str) return Gk(kk.str.translationKey, (0, Rk.q)(kk.str.params, ck))
        }
        return ""
      })).join("") : hk && "translationKey" in hk ? Gk(hk.translationKey, (0, Rk.q)(hk.params, ck)) : kk
    }

    function GZ(kk, mk) {
      return kk === mk || null !== kk && null !== mk && kk.name === mk.name && kk.XH === mk.XH
    }

    function QZ(kk) {
      var mk, Gk, Qk;
      let {
        show: hk,
        onCraft: xk,
        dispatchSelectedCraftable: Hk,
        selectedCraftable: Jk,
        craftingStation: dk,
        setHovered: Zk
      } = kk;
      const {
        t: Mk
      } = (0, Rk.F)(), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(0);
      (0, ck.useEffect)((() => {
        hk || (Xk(""), gk((kk => kk + 1)))
      }), [hk]);
      const [lk, pk] = (0, ck.useState)(dk);
      lk !== dk && (pk(dk), "" !== nk && (Xk(""), gk((kk => kk + 1))));
      const qk = (0, ck.useRef)(null),
        Ck = (0, ck.useRef)(null),
        Pk = (0, Qm.n)(),
        Lk = Pk.showing && "recipe" === Pk.kind,
        [ik, Ik] = (0, ck.useState)(0),
        Tk = null !== dk && void 0 !== dk ? dk : null,
        vk = (0, ck.useRef)(null),
        Sk = kk => {
          return !((mk = vk.current) === (Gk = kk) || null !== mk && null !== Gk && mk.station === Gk.station && GZ(mk.recipe, Gk.recipe)) && (vk.current = kk, ek.gameBridge.send("focusCrafting", kk), !0);
          var mk, Gk
        };
      Sk(hk ? {
        station: Tk,
        recipe: (null === (mk = vk.current) || void 0 === mk ? void 0 : mk.station) === Tk ? vk.current.recipe : null
      } : null);
      let uk = ek.gameBridge.latest("crafting");
      const Dk = (0, Ak.l)("itemInfo"),
        ak = "" !== nk.trim(),
        wk = (0, Bd.x)(),
        Ek = (0, Bd.t)(),
        Yk = (0, Bd.B)(),
        Ok = function(kk, mk) {
          const [Gk, Qk] = (0, ck.useState)(!1);
          (0, ck.useEffect)((() => {
            if (!kk) return void Qk(!1);
            const mk = setTimeout((() => {
              Qk(!0)
            }), 0);
            return () => {
              clearTimeout(mk)
            }
          }), [kk]);
          const hk = kk && Gk,
            xk = (0, ck.useRef)({
              station: mk,
              at: new Map
            });
          return (xk.current.station !== mk || !hk && xk.current.at.size > 0) && (xk.current = {
            station: mk,
            at: new Map
          }), hk ? xk.current.at : null
        }(hk, dk);
      let Kk = uk.recipes.filter((kk => {
        let {
          listed: mk
        } = kk;
        return mk
      }));
      if (ak) {
        const kk = [];
        for (const mk of uk.recipes) {
          var bk;
          const Gk = null !== (bk = Ek.get(mk.name)) && void 0 !== bk && bk.hideIngredients ? [] : mk.requires.flatMap((kk => {
              let {
                items: mk
              } = kk;
              return mk.flatMap((kk => [kk, mZ(kk, Dk, Mk)]))
            })),
            Qk = Kd(nk, [mk.name, mZ(mk.name, Dk, Mk)], Gk);
          null !== Qk && kk.push({
            item: mk,
            rank: Qk
          })
        }
        kk.sort(((kk, mk) => kk.rank - mk.rank)), Kk = kk.map((kk => {
          let {
            item: mk
          } = kk;
          return mk
        }))
      } else {
        if (Ok && Ok.size > 0) {
          const kk = uk.recipes.filter((kk => !kk.listed && Ok.has(yd(kk))));
          Kk = Kk.concat(kk)
        }
        Kk = (0, Bd.j)(Kk, wk, Ek, Yk), Ok && (Kk = (0, Bd.h)(Kk, Ok, yd))
      }
      const tk = kk => Kk.find((mk => yd(mk) === kk)),
        Bk = `${dk}|${nk}`,
        [Nk, Wk] = (0, ck.useState)(null),
        Vk = (null === Nk || void 0 === Nk ? void 0 : Nk.context) === Bk ? Nk.key : null,
        zk = Jk ? yd(Jk) : null,
        yk = null !== (Gk = null !== (Qk = tk(zk)) && void 0 !== Qk ? Qk : tk(Vk)) && void 0 !== Gk ? Gk : Kk[0],
        Fk = yk ? yd(yk) : null,
        fk = yk ? {
          name: yk.name,
          XH: yk.XH
        } : null;
      hk && Sk({
        station: Tk,
        recipe: fk
      }) && (uk = ek.gameBridge.latest("crafting")), Fk !== zk && Fk !== Vk && Wk(Fk ? {
        context: Bk,
        key: Fk
      } : null), (0, ck.useEffect)((() => () => {
        vk.current = null, ek.gameBridge.send("focusCrafting", null)
      }), []);
      const rk = GZ(uk.detail, fk) ? uk.detail : null,
        sk = null !== rk && !rk.roomForOne,
        km = Kk.findIndex((kk => yd(kk) === yd(yk))),
        mm = () => Ck.current ? (0, Ed.d)(Ck.current) : null,
        Gm = (0, ck.useRef)(null),
        hm = (0, ck.useRef)(0);
      hm.current++;
      const cm = hm.current;
      (0, ck.useEffect)((() => {
        const kk = Gm.current;
        if (!kk || cm <= kk.afterRender) return;
        if (Gm.current = null, kk.key !== Fk) return;
        const mk = mm();
        var Gk;
        null !== mk && void 0 !== mk && mk.press("primary") && !kk.held && (null === (Gk = mk.release) || void 0 === Gk || Gk.call(mk))
      }));
      const xm = kk => {
          const mk = {
            name: kk.name,
            XH: kk.XH
          };
          return {
            choose: () => {
              Hk(mk), (0, Jd.r)(Ck.current)
            },
            craft: () => {
              var kk, Gk;
              return Hk(mk), yd(mk) !== yd(yk) ? (Gm.current = {
                key: yd(mk),
                held: !0,
                afterRender: hm.current
              }, !0) : null !== (kk = null === (Gk = mm()) || void 0 === Gk ? void 0 : Gk.press("primary")) && void 0 !== kk && kk
            },
            stopCraft: () => {
              var kk, mk;
              Gm.current ? Gm.current.held = !1 : null === (kk = mm()) || void 0 === kk || null === (mk = kk.release) || void 0 === mk || mk.call(kk)
            },
            refuse: () => {
              yd(mk) !== yd(yk) && Hk(mk), Ik((kk => kk + 1))
            }
          }
        },
        Hm = () => {
          var kk, mk, Gk;
          (0, Jd.r)(null !== (kk = null === (mk = qk.current) || void 0 === mk || null === (Gk = mk.querySelector(".CraftableItems")) || void 0 === Gk ? void 0 : Gk.children[km]) && void 0 !== kk ? kk : null)
        },
        Jm = Kk.map(yd).join("|"),
        dm = (0, ck.useRef)(Jm);
      return (0, ck.useEffect)((() => {
        dm.current !== Jm && (dm.current = Jm, Lk && km >= 0 && (0, Qm.k)() && Hm())
      })), (0, jk.jsxs)("div", {
        className: "Craftables",
        children: [(0, jk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kZ(dk, Dk, Mk)
        }), (0, jk.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, jk.jsx)(wd.d, {
            className: "CraftingSearch",
            placeholderText: Mk("general:searchRecipes"),
            defaultValue: nk,
            maxLength: 100,
            onValueChange: kk => {
              Xk(kk)
            },
            blurOnEnter: !0
          }, Uk), 0 === Kk.length && ak && (0, jk.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: Mk("general:noRecipesMatchSearch")
          }), Kk.length > 0 && (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsxs)("div", {
              ref: qk,
              className: "CraftablesLeftSide",
              children: [(0, jk.jsx)(Dd.c, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Kk.map((kk => {
                  let {
                    name: mk,
                    XH: Gk,
                    haveIngredients: Qk
                  } = kk;
                  return {
                    name: mk,
                    XH: Gk,
                    haveIngredients: Qk
                  }
                })))],
                observing: hk,
                children: Kk.map((kk => {
                  const {
                    name: mk,
                    XH: Gk,
                    haveIngredients: Qk
                  } = kk, hk = yd(kk);
                  return (0, jk.jsx)(Fd, {
                    recipeId: hk,
                    itemName: mk,
                    onClick: () => {
                      Hk({
                        name: mk,
                        XH: Gk
                      })
                    },
                    isSelected: yd(yk) === hk,
                    haveIngredients: Qk,
                    craftable: Qk && !Ek.has(mk) && !(yd(yk) === hk && sk),
                    setHovered: Zk,
                    padActions: xm(kk),
                    marked: wk.has(mk),
                    lock: Ek.get(mk),
                    itemInfo: Dk
                  }, hk)
                }))
              }), (0, jk.jsx)(sd, {
                selectedIdx: km,
                hidden: Lk && Pk.steppingSlots
              })]
            }), (0, jk.jsx)(rd, {
              show: hk,
              recipeItem: yk,
              detail: rk,
              onCraft: xk,
              setHovered: Zk,
              craftButtonRef: Ck,
              onPadBack: Hm,
              showPadShortcut: Lk,
              refusedCount: ik,
              lock: Ek.get(yk.name),
              itemInfo: Dk
            })]
          })]
        })]
      })
    }
    const hZ = "ScrollbarTouchStrip";

    function cZ(kk) {
      let {
        scrollerRef: mk,
        panel: Gk,
        stopAt: Qk
      } = kk;
      const hk = (0, ck.useRef)(null);
      (0, ck.useEffect)((() => {
        const kk = mk.current,
          ck = hk.current;
        if (!kk || !ck) return;
        const xk = () => {
          var mk, hk;
          const xk = kk.scrollHeight - kk.clientHeight > 1;
          ck.style.display = xk ? "" : "none";
          const Hk = xk && ck.offsetParent ? function(kk, mk) {
            let Gk = 0,
              Qk = 0,
              hk = kk;
            for (; hk !== mk;) {
              Gk += hk.offsetLeft, Qk += hk.offsetTop;
              const kk = hk.offsetParent;
              if (!kk) return null;
              kk !== mk && (Gk += kk.clientLeft, Qk += kk.clientTop), hk = kk
            }
            return {
              x: Gk,
              y: Qk
            }
          }(kk, ck.offsetParent) : null;
          if (!Hk) return void(ck.style.display = "none");
          const Jk = Hk.x + kk.clientLeft + kk.clientWidth,
            dk = Hk.y + kk.clientTop;
          let Zk = 44;
          const jk = kk.getBoundingClientRect(),
            Mk = kk.offsetWidth / Math.max(1, jk.width),
            nk = jk.left + (kk.clientLeft + kk.clientWidth) / Mk,
            ek = null === Qk || void 0 === Qk || null === (mk = Qk()) || void 0 === mk ? void 0 : mk.getBoundingClientRect(),
            Xk = !!ek && ek.top < jk.bottom && ek.bottom > jk.top && ek.left >= nk && ek ? ek.left : null === Gk || void 0 === Gk || null === (hk = Gk()) || void 0 === hk ? void 0 : hk.getBoundingClientRect().right;
          void 0 !== Xk && (Zk = Math.max(0, Math.min(Zk, (Xk - nk) * Mk))), ck.style.left = `${Jk}px`, ck.style.top = `${dk}px`, ck.style.width = `${Zk}px`, ck.style.height = `${kk.clientHeight}px`
        };
        xk(), window.addEventListener("resize", xk);
        const Hk = new ResizeObserver(xk);
        Hk.observe(kk);
        const Jk = () => {
          for (const mk of kk.children) Hk.observe(mk)
        };
        Jk();
        const dk = new MutationObserver((() => {
          Jk(), xk()
        }));
        dk.observe(kk, {
          childList: !0
        });
        for (const mk of [ck.parentElement, ck.offsetParent, null === Gk || void 0 === Gk ? void 0 : Gk(), null === Qk || void 0 === Qk ? void 0 : Qk()]) mk && Hk.observe(mk);
        return () => {
          window.removeEventListener("resize", xk), Hk.disconnect(), dk.disconnect()
        }
      }), [mk, Gk, Qk]);
      return (0, jk.jsx)("div", {
        ref: hk,
        className: hZ,
        onPointerDown: kk => {
          const Gk = mk.current,
            Qk = hk.current;
          if (!Gk || !Qk) return;
          kk.preventDefault(), kk.stopPropagation();
          const ck = Qk.getBoundingClientRect(),
            xk = Qk.offsetHeight / Math.max(1, ck.height),
            Hk = function(kk) {
              let {
                y: mk,
                clientHeight: Gk,
                scrollHeight: Qk,
                scrollTop: hk
              } = kk;
              const ck = Gk,
                xk = Math.max(1, Qk - Gk),
                Hk = Math.min(ck, ck * Gk / Math.max(1, Qk)),
                Jk = (ck - Hk) * Math.min(xk, Math.max(0, hk)) / xk,
                dk = Math.max(0, (44 - Hk) / 2);
              return mk >= Jk - dk && mk <= Jk + Hk + dk ? {
                kind: "drag",
                scrollPerPixel: xk / Math.max(1, ck - Hk)
              } : {
                kind: "page",
                by: (mk < Jk ? -1 : 1) * Gk * .875
              }
            }({
              y: (kk.clientY - ck.top) * xk,
              clientHeight: Gk.clientHeight,
              scrollHeight: Gk.scrollHeight,
              scrollTop: Gk.scrollTop
            });
          if ("page" === Hk.kind) return void Gk.scrollBy({
            top: Hk.by,
            behavior: "smooth"
          });
          Qk.setPointerCapture(kk.pointerId);
          const Jk = kk.pointerId,
            dk = kk.clientY,
            Zk = Gk.scrollTop,
            jk = kk => {
              kk.pointerId === Jk && (Gk.scrollTop = Zk + (kk.clientY - dk) * xk * Hk.scrollPerPixel)
            },
            Mk = kk => {
              kk.pointerId === Jk && (Qk.removeEventListener("pointermove", jk), Qk.removeEventListener("pointerup", Mk), Qk.removeEventListener("pointercancel", Mk))
            };
          Qk.addEventListener("pointermove", jk), Qk.addEventListener("pointerup", Mk), Qk.addEventListener("pointercancel", Mk)
        },
        onWheel: kk => {
          const Gk = mk.current;
          if (Gk) {
            const mk = kk.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : kk.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Gk.clientHeight : 1;
            Gk.scrollTop += kk.deltaY * mk
          }
        },
        onPointerUp: kk => kk.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var xZ = Gk(2902),
      HZ = Gk(12724);
    class JZ {
      constructor(kk, mk, Gk) {
        this.commit = kk, this.delayMs = mk, this.defers = Gk, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const kk = this.pending;
          null !== kk && (this.pending = null, this.commit(kk))
        }
      }
      type(kk) {
        this.pending = kk, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(kk) {
        var mk;
        return null !== (mk = this.pending) && void 0 !== mk ? mk : kk
      }
      isHeld() {
        return this.held
      }
      setHeld(kk) {
        this.held = kk, kk || this.flush()
      }
    }

    function dZ(kk, mk) {
      for (let Gk = kk.indexOf(mk); - 1 !== Gk; Gk = kk.indexOf(mk, Gk + 1))
        if (0 === Gk || !/[\p{L}\p{N}]/u.test(kk[Gk - 1])) return !0;
      return !1
    }
    const ZZ = () => document.querySelector(".Inventory .InvenBodyRight"),
      jZ = () => document.querySelector(".Inventory .InvenLeftSide");

    function MZ(kk) {
      return null === kk ? "creativeInventory:all" : `creativeInventory:${kk}`
    }

    function nZ(kk) {
      let {
        category: mk
      } = kk;
      return null === mk ? (0, jk.jsx)(Ek.c, {
        name: "layer-group"
      }) : (0, jk.jsx)(ak.b, {
        itemName: xx.creativeItemCategoryIcons[mk],
        amount: 0
      })
    }

    function eZ(kk) {
      let {
        labelKey: mk,
        isSelected: Gk,
        onSelect: Qk,
        setHovered: hk,
        children: ck
      } = kk;
      return (0, jk.jsx)("div", {
        className: Hk()("CreativeCategoryTab", {
          Selected: Gk
        }),
        onClick: Qk,
        onPointerEnter: kk => {
          (0, Fk.s)(kk) || hk(!0, {
            name: {
              translationKey: mk
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          hk(!1)
        },
        children: ck
      })
    }

    function XZ(kk) {
      let {
        categories: mk,
        selectedCategory: Gk,
        onSelect: Qk
      } = kk;
      const {
        t: hk
      } = (0, Rk.F)(), [xk, Jk] = (0, ck.useState)(!1), dk = (0, ck.useRef)(null), Zk = (0, ck.useCallback)((() => {
        Jk(!1)
      }), []);
      return (0, xZ.d)(dk, Zk), (0, jk.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: dk,
        children: [(0, jk.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            Jk(!xk)
          },
          children: [(0, jk.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, jk.jsx)(nZ, {
              category: Gk
            })
          }), (0, jk.jsx)("span", {
            children: hk(MZ(Gk))
          }), (0, jk.jsx)(Ek.c, {
            name: xk ? "caret-up" : "caret-down"
          })]
        }), xk && (0, jk.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: mk.map((kk => (0, jk.jsxs)("div", {
            className: Hk()("CreativeCategoryDropdownOption", {
              Selected: Gk === kk
            }),
            onClick: () => {
              Qk(kk), Jk(!1)
            },
            children: [(0, jk.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, jk.jsx)(nZ, {
                category: kk
              })
            }), (0, jk.jsx)("span", {
              children: hk(MZ(kk))
            })]
          }, null !== kk && void 0 !== kk ? kk : "all")))
        })]
      })
    }
    const UZ = (0, ck.memo)((function(kk) {
      let {
        creativeScrollDiv: mk,
        playerInvenNumSlots: Gk,
        getSetHoveringForIdx: Qk,
        getPointerDownForIdx: hk,
        getPointerUpForIdx: xk,
        creativeSearchVal: Jk,
        setCreativeSearchVal: Zk,
        creativeCategory: Mk,
        setCreativeCategory: nk,
        show: Xk
      } = kk;
      const {
        t: Uk
      } = (0, Rk.F)(), gk = (0, Ak.l)("creativeVisibility"), {
        userContext: lk
      } = (0, Nh.b)(), Ck = (0, qk.n)("canUseDevCreativeItems"), Pk = lk.playerHasRank("developer") || !!Ck, Lk = (0, ck.useMemo)((() => lZ("", gk, Pk)), [gk, Pk]);
      (0, ck.useEffect)((() => {
        const kk = (0, xx.creativeItemIds)();
        ek.gameBridge.send("prewarmCreativeIcons", Lk.filter((mk => !(0, xx.showOnlyInCreativeCategory)(kk[mk]))).slice(0, 63).map((mk => String(kk[mk]))))
      }), [Lk]);
      const ik = (0, ck.useMemo)((() => {
          const kk = (0, xx.creativeItemIds)(),
            mk = new Set(Lk.map((mk => (0, xx.creativeCategoryOf)(kk[mk]))));
          return xx.creativeItemCategories.filter((kk => mk.has(kk)))
        }), [Lk]),
        Ik = null !== Mk && ik.includes(Mk) ? Mk : null,
        Tk = (0, ck.useMemo)((() => "" === Jk ? Lk : lZ(Jk, gk, Pk)), [Lk, Jk, gk, Pk]),
        vk = (0, ck.useMemo)((() => {
          const kk = (0, xx.creativeItemIds)();
          if (null !== Ik) {
            const mk = Tk.filter((mk => (0, xx.creativeCategoryOf)(kk[mk]) === Ik));
            return "" !== Jk ? mk : (0, xx.orderCreativeTabIdxs)(mk)
          }
          return "" === Jk ? Tk.filter((mk => !(0, xx.showOnlyInCreativeCategory)(kk[mk]))) : Tk
        }), [Tk, Ik, Jk]),
        Sk = Qk();

      function uk(kk) {
        nk(kk), mk.current.scrollTop = 0
      }
      const Dk = [null, ...ik],
        {
          isTouchScreen: ak
        } = (0, pk.o)(["isTouchScreen"]),
        wk = !ak,
        Yk = (0, ck.useRef)(null),
        [Ok, Kk] = (0, ck.useState)(0);
      (0, ck.useEffect)((() => {
        const kk = Yk.current;
        if (!kk) return;
        const mk = new ResizeObserver((kk => {
          Kk(kk[0].contentRect.height)
        }));
        return mk.observe(kk), () => {
          mk.disconnect()
        }
      }), [wk]);
      const bk = (0, ck.useRef)(null),
        tk = (0, ck.useCallback)((function kk() {
          "up" === bk.current ? mk.current.scrollTop -= 10 : "down" === bk.current && (mk.current.scrollTop += 10), bk.current && requestAnimationFrame(kk)
        }), [mk]),
        Bk = (0, ck.useCallback)((function(kk) {
          bk.current || (bk.current = kk, tk())
        }), [tk]);

      function Nk() {
        bk.current = null
      }
      const Wk = (0, ck.useRef)({
        creativeSearchVal: Jk,
        setCreativeSearchVal: Zk
      });
      Wk.current = {
        creativeSearchVal: Jk,
        setCreativeSearchVal: Zk
      };
      const [Vk] = (0, ck.useState)((() => new JZ((kk => {
        Wk.current.setCreativeSearchVal(kk)
      }), 250, fk.j))), zk = kk => {
        var Gk;
        null === (Gk = mk.current) || void 0 === Gk || Gk.classList.toggle("CreativeItemSlotsStale", kk)
      };
      (0, dk.h)(HZ.d, (kk => {
        Vk.setHeld(kk), kk || zk(!1)
      })), (0, ck.useEffect)((() => Vk.flush), [Vk]);
      const yk = (0, jk.jsx)(wd.d, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Jk,
          maxLength: 1e4,
          onValueChange: (kk, mk) => {
            "" === Vk.getTyped(Wk.current.creativeSearchVal) && "" !== kk && nk(null), Vk.type(kk), zk(Vk.isHeld())
          },
          onEnter: Vk.flush,
          blurOnEnter: !0
        }),
        Fk = (0, jk.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [ak && (0, jk.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, jk.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                Bk("up")
              },
              onPointerLeave: Nk,
              onPointerUp: Nk,
              children: (0, jk.jsx)(Ek.c, {
                name: "arrow-up"
              })
            }), (0, jk.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                Bk("down")
              },
              onPointerLeave: Nk,
              onPointerUp: Nk,
              children: (0, jk.jsx)(Ek.c, {
                name: "arrow-up"
              })
            })]
          }), (0, jk.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: mk,
            children: [0 === vk.length && "" !== Jk && (0, jk.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Uk("general:noResults")
            }), (0, jk.jsx)(Dd.c, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Jk, Ik],
              observerRoot: "CreativeItemSlots",
              observing: Xk,
              children: vk.map((kk => {
                const mk = Gk + kk;
                return (0, jk.jsx)(mm, {
                  idx: mk,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: Qk(mk),
                  pointerDown: hk(mk),
                  pointerUp: xk(mk)
                }, mk)
              }))
            })]
          }), ak && (0, jk.jsx)(cZ, {
            scrollerRef: mk,
            panel: jZ,
            stopAt: ZZ
          })]
        });
      return (0, jk.jsxs)("div", {
        className: Hk()("CreativeItemSlotsWrapper", wk ? "WithRail" : "WithDropdown"),
        children: [wk && (0, jk.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Yk,
          style: {
            "--rail-height": Ok > 0 ? `${Ok}px` : void 0,
            "--tab-rows": Math.ceil(Dk.length / 2)
          },
          children: Dk.map((kk => (0, jk.jsx)(eZ, {
            labelKey: MZ(kk),
            isSelected: Ik === kk,
            onSelect: () => {
              uk(kk)
            },
            setHovered: Sk,
            children: (0, jk.jsx)(nZ, {
              category: kk
            })
          }, null !== kk && void 0 !== kk ? kk : "all")))
        }), (0, jk.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, jk.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [yk, !wk && (0, jk.jsx)(XZ, {
              categories: Dk,
              selectedCategory: Ik,
              onSelect: uk
            })]
          }), Fk]
        })]
      })
    }));

    function gZ(kk) {
      var mk;
      return null !== (mk = (0, cx.f)(kk)) && void 0 !== mk ? mk : ""
    }

    function lZ(kk, mk, Gk) {
      let {
        publicLobby: Qk,
        shownInGame: hk
      } = mk;
      const ck = kk.toLowerCase(),
        xk = (0, xx.creativeItemIds)(),
        Hk = kk => {
          var mk;
          const ck = xk[kk];
          return !(0, xx.itemIsDisabled)(ck, Qk, null === (mk = hk[gZ(ck)]) || void 0 === mk || mk, Gk)
        };
      if ("" === ck) return xk.map(((kk, mk) => mk)).filter((kk => !(0, xx.showOnlyInCreativeSearch)(xk[kk]))).filter(Hk);
      const Jk = function(kk, mk) {
        const Gk = [],
          Qk = [],
          hk = [];
        for (const [ck, xk] of kk.entries()) xk === mk ? Gk.push(ck) : dZ(xk, mk) ? Qk.push(ck) : xk.includes(mk) && hk.push(ck);
        return [...Gk, ...Qk, ...hk]
      }(xk.map((kk => gZ(kk).toLowerCase())), ck);
      for (const [dk, Zk] of(0, xx.creativeAltNames)())
        for (const kk of Zk)
          if (kk.toLowerCase().includes(ck)) {
            const kk = xk.indexOf(dk);
            Jk.includes(kk) || Jk.push(kk)
          } return Jk.filter(Hk)
    }
    var pZ = Gk(39130);

    function qZ(kk) {
      return kk > Mm.i
    }

    function CZ(kk) {
      const mk = kk / 2,
        Gk = [];
      for (let Qk = 0; Qk < mk / 6; Qk++)
        for (let kk = 0; kk < 12; kk++) {
          const hk = kk < 6 ? 0 : mk;
          Gk.push(hk + 6 * Qk + kk % 6)
        }
      return Gk
    }

    function oZ(kk) {
      let {
        numSlots: mk,
        renderSlot: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Rk.F)(), hk = (0, ck.useRef)(null);
      var xk;
      return xk = hk, (0, ck.useLayoutEffect)((() => {
        var kk;
        const mk = null === (kk = xk.current) || void 0 === kk ? void 0 : kk.closest(".InvenBody");
        if (!mk) return;
        const Gk = () => {
          mk.style.zoom = "";
          const kk = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Gk = window.innerWidth - 2 * kk,
            Qk = mk.getBoundingClientRect().width;
          Qk > Gk && (mk.style.zoom = "" + Gk / Qk)
        };
        return Gk(), window.addEventListener("resize", Gk), () => {
          window.removeEventListener("resize", Gk), mk.style.zoom = ""
        }
      }), [xk]), (0, jk.jsxs)("div", {
        ref: hk,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, jk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Qk("doubleChest:title")
        }), (0, jk.jsx)("div", {
          className: "GridItemSlots",
          children: CZ(mk).map((kk => Gk(kk)))
        })]
      })
    }

    function RZ(kk) {
      let {
        am: mk,
        initialPasskey: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Rk.F)(), [hk, xk] = (0, ck.useState)(Gk), [Hk, Jk] = (0, ck.useState)(Gk);
      (0, ck.useEffect)((() => {
        xk(Gk), Jk(Gk)
      }), [...mk]);
      return (0, jk.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, jk.jsx)("div", {
          className: "SmallTextBold",
          children: Qk("ironChest:currentPasskey", {
            currentPasskey: hk.join("")
          })
        }), (0, jk.jsx)(qd, {
          className: "IronChestPasskeyEditor",
          IH: Hk,
          onPasskeyUpdated: Jk,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            ek.gameBridge.send("changeIronChestPasskey", {
              pos: [...mk],
              IH: [...Hk]
            }), xk([...Hk])
          }
        })]
      })
    }

    function PZ(kk, mk) {
      return "Iron" === kk.type && kk.ironChest.ownerDbId === mk
    }

    function LZ(kk) {
      let {
        variation: mk,
        canCraft: Gk,
        show: Qk,
        creativeMounted: hk,
        specialItemRef: ck,
        draggedInfo: xk,
        getSetHovering: Jk,
        getPointerDownForIdx: dk,
        getPointerUpForIdx: Zk,
        enchantingTablePosition: Mk,
        enchantingTableBlockName: nk,
        selectedCraftable: ek,
        dispatchSelectedCraftable: Xk,
        creativeScrollDiv: Uk,
        creativeSearchVal: gk,
        setCreativeSearchVal: lk,
        creativeCategory: pk,
        setCreativeCategory: qk,
        onCraft: Ck
      } = kk;
      const {
        userContext: Pk
      } = (0, Nh.b)(), {
        t: Lk
      } = (0, Rk.F)(), ik = (0, Ak.j)("inventory", (kk => kk.chest)), Ik = (0, Ak.j)("inventory", (kk => kk.player.length)), Tk = (0, Ak.j)("inventory", (kk => kk.creative));
      if (0 === Ik) return null;
      let vk, Sk;
      const uk = kk => {
          const mk = Ik + kk;
          return (0, jk.jsx)(mm, {
            idx: mk,
            draggedInfo: xk,
            specialItemInfo: ck.current,
            setHovered: Jk(mk),
            pointerDown: dk(mk),
            pointerUp: Zk(mk)
          }, mk)
        },
        Dk = ik ? (0, pZ.e)(ik.type) : null;
      if (Dk) vk = Hk()("InvenLeftSideChestCustom", Dk.className), Sk = (0, jk.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: Dk.render({
          am: ik.pos,
          renderSlot: uk
        })
      });
      else if (ik) {
        const kk = ik.pos,
          mk = "Iron" === ik.type || "Moonstone" === ik.type ? ik.type : "Standard";
        vk = `InvenLeftSideChest${mk}`;
        const Gk = qZ(ik.numSlots);
        Sk = (0, jk.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [PZ(ik, Pk.whamm) && (0, jk.jsx)(RZ, {
            am: kk,
            initialPasskey: ik.ironChest.IH
          }), Gk && (0, jk.jsx)(oZ, {
            numSlots: ik.numSlots,
            renderSlot: uk
          }), !Gk && (0, jk.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, jk.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Lk("Moonstone" === mk ? "item:moonstoneChest" : "Iron" === mk ? "item:ironChest" : "item:chest")
            }), (0, jk.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(ik.numSlots).fill(0).map(((kk, mk) => uk(mk)))
            })]
          })]
        })
      } else if (!Tk || mk && Gk)
        if (Gk && "Enchanting Table" === mk) vk = `InvenLeftSide${(null!==nk&&void 0!==nk?nk:"").replace(/ /gi,"")}`, Sk = (0, jk.jsx)(Id, {
          specialItemInfo: ck.current,
          setHovered: Jk,
          pointerDown: dk(yk),
          pointerUp: Zk(yk),
          enchantingTablePosition: Mk,
          enchantingTableBlockName: nk
        });
        else if (Gk && "Salvaging Table" === mk) vk = "InvenLeftSideSalvagingTable", Sk = (0, jk.jsx)(vd, {
        specialItemInfo: ck.current,
        setSpecialItemInfo: kk => {
          ck.current = kk
        },
        setHovered: Jk,
        pointerDown: dk(yk),
        pointerUp: Zk(yk)
      });
      else {
        if (!Gk) return null;
        vk = `InvenLeftSide${(null!==mk&&void 0!==mk?mk:"HandCrafting").replace(/ /gi,"")}`, Sk = (0, jk.jsx)(QZ, {
          show: Qk,
          onCraft: Ck,
          craftingStation: mk,
          selectedCraftable: ek,
          dispatchSelectedCraftable: Xk,
          setHovered: Jk()
        })
      } else vk = "InvenLeftSideCreative", Sk = hk ? (0, jk.jsx)(UZ, {
        creativeScrollDiv: Uk,
        playerInvenNumSlots: Ik,
        getSetHoveringForIdx: Jk,
        getPointerDownForIdx: dk,
        getPointerUpForIdx: Zk,
        creativeSearchVal: gk,
        setCreativeSearchVal: lk,
        creativeCategory: pk,
        setCreativeCategory: qk,
        show: Qk
      }) : null;
      const ak = !!ik || Gk && !!mk;
      return (0, jk.jsx)(Ph.c, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${vk}`,
        "data-pad-inventory-start": ak ? "" : void 0,
        children: Sk
      })
    }
    var iZ = Gk(732),
      IZ = Gk(24022),
      TZ = Gk(24031),
      vZ = Gk(24035);
    const SZ = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Gk(24040)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: TZ
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: vZ
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Gk(24043)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: IZ
      }
    };

    function uZ(kk) {
      const {
        sprite: mk,
        image: Gk
      } = SZ[kk];
      return yJ(mk, VJ.h.ITEM, Gk)
    }

    function DZ(kk) {
      let {
        draggedInfo: mk,
        specialItemInfo: Gk,
        craftFlyAnims: Qk,
        getSetHovering: hk,
        getPointerDownForIdx: ck,
        getPointerUpForIdx: xk,
        variation: Hk,
        canCraft: Jk,
        isNewSlot: dk
      } = kk;
      const Zk = (0, Ak.j)("inventory", (kk => kk.player.length));
      return 0 === Zk ? null : (0, jk.jsxs)(Ph.c, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, jk.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(iZ.e.length).fill(0).map(((kk, Mk) => {
            const nk = Zk - iZ.e.length + Mk;
            return (0, jk.jsx)(mm, {
              idx: nk,
              draggedInfo: mk,
              specialItemInfo: Gk,
              craftFlyHoldbackInfo: Jm(Qk, nk),
              setHovered: hk(nk),
              pointerDown: ck(nk),
              pointerUp: xk(nk),
              defaultIconB64: uZ(iZ.e[Mk]),
              variation: Jk ? Hk : void 0,
              showNewDot: dk(nk)
            }, nk)
          }))
        }), (0, jk.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Zk - 10 - iZ.e.length).fill(0).map(((kk, Mk) => {
            const nk = Zk - iZ.e.length - Mk - 1;
            return (0, jk.jsx)(mm, {
              idx: nk,
              draggedInfo: mk,
              specialItemInfo: Gk,
              craftFlyHoldbackInfo: Jm(Qk, nk),
              setHovered: hk(nk),
              pointerDown: ck(nk),
              pointerUp: xk(nk),
              variation: Jk ? Hk : void 0,
              showNewDot: dk(nk)
            }, nk)
          }))
        })]
      })
    }
    var aZ = Gk(5800);
    const wZ = {};

    function EZ(kk, mk) {
      var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
      return kk.name === mk.name && ((null === (Gk = kk.attributes) || void 0 === Gk || null === (Qk = Gk.customAttributes) || void 0 === Qk ? void 0 : Qk.stackKey) === (null === (hk = mk.attributes) || void 0 === hk || null === (ck = hk.customAttributes) || void 0 === ck ? void 0 : ck.stackKey) && (!0 !== (null === (xk = kk.attributes) || void 0 === xk || null === (Hk = xk.customAttributes) || void 0 === Hk ? void 0 : Hk.unstackable) && !0 !== (null === (Jk = mk.attributes) || void 0 === Jk || null === (dk = Jk.customAttributes) || void 0 === dk ? void 0 : dk.unstackable)))
    }

    function YZ(kk) {
      const {
        e: mk,
        idx: Gk
      } = kk, Qk = (0, Fk.k)(kk.readInventory(), Gk), hk = (0, Fk.q)(mk); - 1 === Gk ? function(kk, mk) {
        const {
          draggedInfoRef: Gk,
          removeItem: Qk,
          removeDraggedInfoRef: hk,
          close: ck
        } = kk;
        if (Gk.current) {
          const kk = mk && Gk.current.amount || 1;
          Qk(Gk.current.idx, kk, !0) && (Gk.current.amount -= kk, Gk.current.amount <= 0 && hk())
        } else mk && ck()
      }(kk, hk) : Gk === yk ? function(kk, mk) {
        const {
          e: Gk,
          draggedInfoRef: Qk,
          specialItemRef: hk,
          moveAmtIntoSlot: ck,
          removeDraggedInfoRef: xk
        } = kk;
        if ((0, Fk.w)(Gk) && hk.current) hk.current = null;
        else if (Qk.current && hk.current && (Qk.current.idx === hk.current.idx || EZ(Qk.current, hk.current)) && Qk.current.amount > 0 && hk.current.amount > 0 && hk.current.amount < ld.f.maxItemStackSize)
          if (Qk.current.idx === hk.current.idx) {
            if (mk) {
              const kk = Math.min(Qk.current.amount, ld.f.maxItemStackSize - hk.current.amount);
              hk.current.amount += kk, Qk.current.amount -= kk
            } else Qk.current.amount--, hk.current.amount++;
            Qk.current.amount <= 0 && xk()
          } else if (mk) {
          const kk = Math.min(Qk.current.amount, ld.f.maxItemStackSize - hk.current.amount);
          ck(hk.current.idx, kk) && (hk.current.amount += kk)
        } else {
          ck(hk.current.idx, 1) && hk.current.amount++
        } else if (Qk.current && !hk.current && !mk && Qk.current.amount > 0) Qk.current.amount--, hk.current = {
          idx: Qk.current.idx,
          name: Qk.current.name,
          attributes: Qk.current.attributes,
          amount: 1
        }, Qk.current.amount <= 0 && xk();
        else {
          const kk = Qk.current;
          Qk.current = hk.current, hk.current = kk
        }
      }(kk, hk) : (0, Fk.w)(mk) ? function(kk, mk) {
        var Gk, Qk;
        const {
          idx: hk,
          draggedInfoRef: ck,
          specialItemRef: xk,
          canCraft: Hk,
          variation: Jk,
          swapSlots: dk,
          moveIntoSlots: Zk
        } = kk;
        if (!mk) return;
        let jk = mk.amount;
        hk === (null === (Gk = ck.current) || void 0 === Gk ? void 0 : Gk.idx) && (jk = ck.current.amount <= 0 ? 0 : mk.amount - ck.current.amount);
        hk === (null === (Qk = xk.current) || void 0 === Qk ? void 0 : Qk.idx) && (jk = xk.current.amount <= 0 ? 0 : mk.amount - xk.current.amount);
        if (0 === jk) return;
        const Mk = kk.readInventory(),
          nk = Mk.player.length,
          ek = Mk.chest,
          Xk = nk - iZ.e.length,
          Uk = () => {
            if (!(0, fk.j)()) return void Zk(10, Xk, hk, jk);
            const kk = kk => {
              const Gk = (0, Fk.k)(Mk, kk);
              return Gk ? {
                amount: Gk.amount,
                stacksWithMoved: EZ(Gk, mk)
              } : null
            };
            for (const mk of ((kk, mk, Gk, Qk, hk) => {
                const ck = [];
                let xk = Qk;
                if (null !== Qk) {
                  let Hk = 0;
                  for (let Qk = mk; Qk < Gk; Qk++) {
                    const mk = kk(Qk);
                    null !== mk && void 0 !== mk && mk.stacksWithMoved && null !== mk.amount && mk.amount > 0 && (Hk += Math.max(0, hk - mk.amount))
                  }
                  const Jk = Math.min(Qk, Hk);
                  if (Jk > 0 && (ck.push({
                      start: mk,
                      end: Gk,
                      amount: Jk
                    }), xk = Qk - Jk), xk <= 0) return ck
                }
                for (let Hk = Gk - 1; Hk >= mk; Hk--)
                  if (null === kk(Hk)) {
                    ck.push({
                      start: Hk,
                      end: Hk + 1,
                      amount: xk
                    });
                    break
                  } return ck
              })(kk, 10, Xk, jk, ld.f.maxItemStackSize)) Zk(mk.start, mk.end, hk, mk.amount)
          };
        if (!Hk || "Enchanting Table" !== Jk && "Salvaging Table" !== Jk) {
          const Gk = (0, Wk.ob)(mk.name),
            Qk = Gk ? (0, Wk.nb)(Gk) : null;
          if (!iZ.e.includes(Gk) || hk !== Qk && (0, Fk.m)(Mk, kk.itemInfo, Qk, hk))
            if (ek) {
              const [kk, mk] = (0, Fk.v)(Mk, hk);
              Zk(kk, mk, hk, jk)
            } else Mk.creative ? hk < 10 ? Uk() : hk < nk ? Zk(0, 10, hk, jk) : Zk(0, nk - iZ.e.length, hk, null !== mk.amount ? ld.f.maxItemStackSize : null) : hk < 10 ? Uk() : Zk(0, 10, hk, jk);
          else hk < nk - iZ.e.length || hk >= nk ? dk(Qk, hk) : (Zk(0, nk - iZ.e.length, Qk, jk), jd.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else xk.current = {
          idx: hk,
          name: mk.name,
          attributes: mk.attributes,
          amount: null !== mk.amount ? jk : 0
        }
      }(kk, Qk) : kk.draggedInfoRef.current ? function(kk, mk, Gk, Qk) {
        const {
          draggedInfoRef: hk,
          specialItemRef: ck,
          moveAmtIntoSlot: xk,
          swapSlots: Hk,
          removeItem: Jk,
          removeDraggedInfoRef: dk
        } = kk, Zk = kk.readInventory(), jk = hk.current.idx;
        if (Gk && (mk === jk || EZ(hk.current, Gk)) && hk.current.amount > 0 && (0, Fk.b)(Gk) > 0 && (Gk.amount < ld.f.maxItemStackSize || mk === jk)) Qk ? Gk.amount + hk.current.amount <= ld.f.maxItemStackSize || mk === jk ? xk(mk, hk.current.amount) : xk(mk, ld.f.maxItemStackSize - Gk.amount) : xk(mk, 1);
        else if (hk.current.amount > 0 && !Gk) xk(mk, Qk ? hk.current.amount : 1);
        else if (Qk || Gk || 0 === hk.current.amount)
          if (Zk.creative && !Zk.chest && mk >= Zk.player.length) {
            const kk = 0 === hk.current.amount ? 1 : hk.current.amount;
            Jk(hk.current.idx, kk, !1) && dk()
          } else {
            var Mk;
            const Gk = (null === (Mk = ck.current) || void 0 === Mk ? void 0 : Mk.idx) === mk;
            if (Hk(mk, hk.current.idx)) {
              const Qk = kk.readInventory(),
                xk = (0, Fk.k)(Qk, jk),
                Hk = !Qk.chest && Qk.creative && hk.current.idx >= Qk.player.length;
              if (xk && hk.current.idx !== mk && !Hk) {
                let kk = (0, Fk.b)(xk);
                Gk && (kk -= ck.current.amount), hk.current = Gk && 0 === kk ? null : {
                  idx: hk.current.idx,
                  name: xk.name,
                  attributes: xk.attributes,
                  amount: kk
                }
              } else dk()
            }
          }
        else xk(mk, 1)
      }(kk, Gk, Qk, hk) : function(kk, mk, Gk, Qk) {
        var hk;
        const {
          draggedInfoRef: ck,
          specialItemRef: xk
        } = kk;
        if (!Gk) return;
        let Hk = (0, Fk.b)(Gk);
        const Jk = (null === (hk = xk.current) || void 0 === hk ? void 0 : hk.idx) === mk;
        Jk && (Hk -= xk.current.amount);
        Qk || (Hk = Math.ceil(Hk / 2));
        ck.current = Jk && 0 === Hk ? null : {
          idx: mk,
          name: Gk.name,
          attributes: Gk.attributes,
          amount: Hk
        }
      }(kk, Gk, Qk, hk)
    }

    function OZ(kk, mk, Gk) {
      return Math.round((mk + kk) * Gk) / Gk - mk
    }
    const KZ = new WeakMap;

    function bZ(kk) {
      const mk = window.devicePixelRatio || 1,
        Gk = KZ.get(kk);
      if (Gk && Gk.pixelRatio === mk && Gk.width === window.innerWidth && Gk.height === window.innerHeight) return Gk;
      let Qk = 0,
        hk = 0;
      const ck = kk.offsetParent;
      if (ck) {
        const kk = ck.getBoundingClientRect();
        Qk = kk.left + ck.clientLeft, hk = kk.top + ck.clientTop
      }
      const xk = {
        left: Qk,
        top: hk,
        pixelRatio: mk,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Um.I)(document)
      };
      return KZ.set(kk, xk), xk
    }

    function tZ(kk, mk, Gk) {
      const {
        left: Qk,
        top: hk,
        pixelRatio: ck
      } = bZ(kk);
      return `translate(${OZ(mk,Qk,ck)}px, ${OZ(Gk,hk,ck)}px)`
    }

    function BZ(kk) {
      const {
        halfRem: mk
      } = bZ(kk);
      return tZ(kk, mk, mk)
    }

    function NZ(kk, mk) {
      return !!mk && mk.name === kk.name
    }

    function WZ(kk) {
      return (0, ck.useMemo)((() => {
        const mk = new Map;
        return function() {
          let Gk = mk.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Gk && (Gk = kk(...arguments), mk.set(arguments.length <= 0 ? void 0 : arguments[0], Gk)), Gk
        }
      }), [kk])
    }
    var VZ = Gk(7773);

    function zZ(kk, mk, Gk) {
      let Qk = 0,
        hk = null;
      const ck = () => {
        const Gk = kk.slice(Qk, Qk + 12);
        return Qk += Gk.length, mk(Gk) && Qk < kk.length
      };
      if (!ck()) return null;
      const xk = () => {
        hk = function(kk) {
          let mk = !1;
          const Gk = (0, VZ.B)((() => {
            Gk(), queueMicrotask((() => {
              mk || kk()
            }))
          }));
          return () => {
            mk = !0, Gk()
          }
        }((() => {
          hk = null;
          let kk = !1;
          try {
            kk = ck()
          } finally {
            kk ? xk() : Gk()
          }
        }))
      };
      return xk(), {
        cancel: () => {
          var kk;
          null === (kk = hk) || void 0 === kk || kk(), hk = null
        }
      }
    }

    function AZ(kk, mk) {
      return Math.hypot(kk.x - mk.x, kk.y - mk.y) <= 24
    }

    function yZ(kk, mk) {
      const Gk = kk.player.length;
      return !(mk < 0) && (mk < Gk ? mk < Gk - iZ.e.length : !!kk.chest && mk < Gk + kk.chest.numSlots)
    }

    function FZ(kk, mk, Gk) {
      var Qk, hk;
      const ck = (0, Fk.k)(kk, mk.idx);
      if (!ck || null === ck.amount || mk.amount <= 0 || !yZ(kk, mk.idx)) return null;
      const xk = kk.player.length,
        Hk = !!(0, pZ.e)(null !== (Qk = null === (hk = kk.chest) || void 0 === hk ? void 0 : hk.type) && void 0 !== Qk ? Qk : null);
      if (mk.idx >= xk && Hk) return null;
      let Jk = ld.f.maxItemStackSize - ck.amount;
      const dk = function(kk) {
          var mk, Gk;
          const Qk = [],
            hk = kk.player.length + (null !== (mk = null === (Gk = kk.chest) || void 0 === Gk ? void 0 : Gk.numSlots) && void 0 !== mk ? mk : 0);
          for (let ck = 0; ck < hk; ck++) yZ(kk, ck) && Qk.push(ck);
          return Qk
        }(kk).flatMap((Qk => {
          const hk = (0, Fk.k)(kk, Qk),
            Jk = Qk >= xk;
          return Qk !== mk.idx && Qk !== (null === Gk || void 0 === Gk ? void 0 : Gk.idx) && !(Hk && Jk) && !!hk && null !== hk.amount && hk.amount > 0 && EZ(hk, ck) ? [{
            idx: Qk,
            amount: hk.amount
          }] : []
        })),
        Zk = kk => kk >= ld.f.maxItemStackSize ? 1 : 0;
      dk.sort(((kk, mk) => Zk(kk.amount) - Zk(mk.amount)));
      const jk = [];
      for (const nk of dk) {
        if (Jk <= 0) break;
        const kk = Math.min(nk.amount, Jk);
        jk.push({
          from: nk.idx,
          amount: kk
        }), Jk -= kk
      }
      if (0 === jk.length) return null;
      const Mk = (null === Gk || void 0 === Gk ? void 0 : Gk.idx) === mk.idx ? Gk.amount : 0;
      return {
        moves: jk,
        heldBase: ck.amount - Mk
      }
    }

    function fZ(kk, mk, Gk, Qk) {
      if (mk.amount <= 0 || Gk === (null === Qk || void 0 === Qk ? void 0 : Qk.idx) || !yZ(kk, Gk) || function(kk, mk) {
          return kk.creative && !kk.chest && mk >= kk.player.length
        }(kk, mk.idx)) return null;
      const hk = (0, Fk.k)(kk, Gk);
      var ck;
      if (Gk === mk.idx) return ld.f.maxItemStackSize - (hk ? (null !== (ck = hk.amount) && void 0 !== ck ? ck : 0) - mk.amount : 0);
      if (!hk) return ld.f.maxItemStackSize;
      if (null === hk.amount || !EZ(hk, mk)) return null;
      const xk = ld.f.maxItemStackSize - hk.amount;
      return xk > 0 ? xk : null
    }
    const rZ = "data-spread-amount";

    function sZ() {
      return ek.gameBridge.latest("inventory")
    }
    const kj = new WeakSet;

    function mj(kk, mk, Gk) {
      if (!NZ(kk, mk)) return null;
      const Qk = mk.amount - ((null === Gk || void 0 === Gk ? void 0 : Gk.idx) === kk.idx ? Gk.amount : 0);
      return function(kk) {
        return kj.has(kk)
      }(kk) && Qk < kk.amount ? Qk > 0 ? Qk : null : mk.amount < kk.amount ? null : kk.amount
    }

    function Gj(kk) {
      return "mouse" === kk.pointerType && void 0 !== kk.pointerId && !(0, Fk.w)(kk)
    }

    function Qj(kk) {
      return document.querySelectorAll(`[data-inven-idx="${kk}"]`)
    }

    function hj(kk) {
      for (const mk of kk) Qj(mk).forEach((kk => {
        kk.removeAttribute(rZ)
      }))
    }

    function cj(kk) {
      const {
        show: mk
      } = kk, Gk = (0, ck.useRef)(kk);
      Gk.current = kk;
      const Qk = (0, ck.useRef)(null),
        hk = (0, ck.useRef)(null),
        xk = (0, ck.useRef)(null),
        Hk = (0, ck.useRef)(function() {
          let kk = null;
          return {
            Vj: mk => {
              kk = {
                ...mk,
                lifted: !1
              }
            },
            lift: (mk, Gk, Qk, hk) => {
              var ck;
              (null === (ck = kk) || void 0 === ck ? void 0 : ck.pointerId) === mk && (hk === kk.idx && AZ(kk, {
                x: Gk,
                y: Qk
              }) ? kk.lifted = !0 : kk = null)
            },
            take: mk => {
              const Gk = kk;
              if (kk = null, null === Gk || void 0 === Gk || !Gk.lifted || Gk.idx !== mk.idx) return !1;
              const Qk = mk.timeStamp - Gk.timeStamp;
              return Qk >= 0 && Qk <= 400 && AZ(Gk, mk)
            },
            forget: () => {
              kk = null
            }
          }
        }()),
        Jk = (0, ck.useRef)([]),
        dk = (0, ck.useRef)(null),
        Zk = (0, ck.useRef)(null),
        jk = (kk, mk) => function(kk, mk, Gk, Qk, hk) {
          if (0 === Gk.length) return [];
          const ck = "even" === Qk ? Math.floor(mk.amount / Gk.length) : 1;
          return Gk.map((Gk => {
            var Qk;
            return {
              idx: Gk,
              amount: Math.min(ck, null !== (Qk = fZ(kk, mk, Gk, hk)) && void 0 !== Qk ? Qk : 0)
            }
          })).filter((kk => kk.amount > 0))
        }(sZ(), mk, kk.slots, kk.mode, Gk.current.specialItemRef.current),
        Mk = (0, ck.useCallback)((() => {
          var kk;
          const mk = hk.current;
          return hk.current = null, null === (kk = xk.current) || void 0 === kk || kk.remove(), xk.current = null, hj(Jk.current), Jk.current = [], mk
        }), []),
        nk = () => {
          Zk.current = null
        },
        Xk = (0, ck.useCallback)((() => {
          var kk;
          null === (kk = Zk.current) || void 0 === kk || kk.cancel(), Zk.current = null
        }), []),
        Uk = kk => {
          const mk = Mk();
          null !== mk && void 0 !== mk && mk.touch && (dk.current = mk.pointerId);
          const {
            draggedInfoRef: Qk,
            click: hk,
            itemsMoveable: ck,
            moveAmtIntoSlot: xk,
            rerender: Hk
          } = Gk.current, Jk = Qk.current;
          if (!mk || !Jk || !ck) return;
          const ek = kk ? Math.hypot(kk.clientX - mk.press.clientX, kk.clientY - mk.press.clientY) : 1 / 0,
            Xk = kk && kk.timeStamp - mk.press.timeStamp <= 300 && ek <= 8;
          if (mk.FH && Xk && lk(mk.slots[0])) return;
          if (1 === mk.slots.length) return void hk(mk.press, mk.slots[0]);
          const Uk = jk(mk, Jk).sort(((kk, mk) => Number(kk.idx === Jk.idx) - Number(mk.idx === Jk.idx)));
          Zk.current = zZ(Uk, (kk => {
            if (Qk.current !== Jk || !Gk.current.itemsMoveable) return !1;
            for (const mk of kk) Qk.current && xk(mk.idx, mk.amount);
            return Hk(), Qk.current === Jk
          }), nk)
        },
        gk = kk => {
          hk.current = kk;
          const mk = kk => {
              var mk;
              const Qk = hk.current;
              if (!Qk || kk.pointerId !== Qk.pointerId || (0, Yd.l)(kk)) return;
              if (0 === (kk.buttons & (0 === Qk.button ? 1 : 2))) return void Uk(kk);
              const {
                draggedInfoRef: ck,
                specialItemRef: xk
              } = Gk.current, Hk = ck.current, dk = null === (mk = document.elementFromPoint(kk.clientX, kk.clientY)) || void 0 === mk ? void 0 : mk.closest("[data-inven-idx]"), Zk = dk ? parseInt(dk.getAttribute("data-inven-idx")) : NaN;
              Hk && !Number.isNaN(Zk) && function(kk, mk, Gk, Qk, hk) {
                return !Gk.includes(Qk) && Gk.length < mk.amount && null !== fZ(kk, mk, Qk, hk)
              }(sZ(), Hk, Qk.slots, Zk, xk.current) && (Qk.slots.push(Zk), (kk => {
                hj(Jk.current);
                const mk = Gk.current.draggedInfoRef.current,
                  Qk = mk && kk.slots.length >= 2 ? jk(kk, mk) : [];
                for (const Gk of Qk) Qj(Gk.idx).forEach((kk => {
                  kk.setAttribute(rZ, String(Gk.amount))
                }));
                Jk.current = Qk.map((kk => kk.idx))
              })(Qk))
            },
            Qk = kk => {
              const mk = hk.current;
              kk.pointerId === (null === mk || void 0 === mk ? void 0 : mk.pointerId) && (mk.touch && "pointercancel" === kk.type ? Mk() : Uk(kk))
            },
            ck = () => {
              var kk;
              if (null !== (kk = hk.current) && void 0 !== kk && kk.touch) return dk.current = hk.current.pointerId, void Mk();
              Uk()
            },
            Hk = kk => {
              kk.preventDefault()
            };
          document.addEventListener("pointermove", mk, !0), document.addEventListener("pointerup", Qk, !0), document.addEventListener("pointercancel", Qk, !0), document.addEventListener("dragstart", Hk, !0), window.addEventListener("blur", ck), xk.current = {
            remove: () => {
              document.removeEventListener("pointermove", mk, !0), document.removeEventListener("pointerup", Qk, !0), document.removeEventListener("pointercancel", Qk, !0), document.removeEventListener("dragstart", Hk, !0), window.removeEventListener("blur", ck)
            }
          }
        },
        lk = kk => {
          var mk, Qk;
          const {
            draggedInfoRef: hk,
            specialItemRef: ck,
            rerender: xk
          } = Gk.current, Hk = hk.current;
          if (!Hk || Hk.idx !== kk) return !1;
          const Jk = FZ(sZ(), Hk, ck.current);
          if (!Jk) return !1;
          let dk = 0;
          const jk = (null !== (mk = null === (Qk = (0, Fk.k)(sZ(), kk)) || void 0 === Qk ? void 0 : Qk.amount) && void 0 !== mk ? mk : 0) - Jk.heldBase;
          return Zk.current = zZ(Jk.moves, (mk => {
            if (hk.current !== Hk || !Gk.current.itemsMoveable) return !1;
            const Qk = dk;
            for (const Gk of mk) ck = kk, Zk = Gk.from, Mk = Gk.amount, ek.gameBridge.send("moveInventoryItem", {
              from: Zk,
              to: ck,
              amount: Mk
            }) && (dk += Gk.amount);
            var ck, Zk, Mk, nk, Xk;
            dk > Qk && (Hk.amount = (null !== (nk = null === (Xk = (0, Fk.k)(sZ(), kk)) || void 0 === Xk ? void 0 : Xk.amount) && void 0 !== nk ? nk : Jk.heldBase + dk) - jk, kj.add(Hk), xk());
            return dk > Qk
          }), nk), dk > 0
        },
        pk = (kk, mk) => !!lk(mk) && (dk.current = kk.pointerId, !0),
        qk = (kk, mk) => {
          var ck;
          const {
            draggedInfoRef: xk,
            specialItemRef: Jk,
            click: jk
          } = Gk.current, Mk = function(kk) {
            return (0, Fk.s)(kk) && void 0 !== kk.pointerId && !(0, Fk.w)(kk)
          }(kk);
          if (dk.current = null, Zk.current && (Gj(kk) || Mk)) return void(Mk && (dk.current = kk.pointerId));
          if (!Gj(kk) && !Mk || mk < 0 || hk.current) return Qk.current = null, Hk.current.forget(), void jk(kk, mk);
          const nk = Qk.current;
          Qk.current = null;
          const ek = Mk && 0 === kk.button ? {
              pointerId: kk.pointerId,
              idx: mk,
              x: kk.clientX,
              y: kk.clientY,
              timeStamp: kk.timeStamp
            } : null,
            Xk = null !== ek && Hk.current.take(ek);
          ek || Hk.current.forget();
          const Uk = !Mk && 0 === kk.button && (null === nk || void 0 === nk ? void 0 : nk.idx) === mk && kk.timeStamp - nk.timeStamp <= 300,
            qk = xk.current;
          if (Xk && (null === qk || void 0 === qk ? void 0 : qk.idx) === mk && pk(kk, mk)) return;
          if (qk && (Mk ? 0 === kk.button : 0 === kk.button || 2 === kk.button) && null !== fZ(sZ(), qk, mk, Jk.current)) return void gk({
            pointerId: kk.pointerId,
            button: kk.button,
            mode: 0 === kk.button ? "even" : "one",
            slots: [mk],
            press: kk,
            touch: Mk,
            FH: Uk
          });
          if (Uk && lk(mk)) return;
          jk(kk, mk);
          const Ck = !qk && (null === (ck = xk.current) || void 0 === ck ? void 0 : ck.idx) === mk;
          if (!Mk && Ck && 0 === kk.button && (Qk.current = {
              idx: mk,
              timeStamp: kk.timeStamp
            }), ek && Ck) {
            if (Xk && pk(kk, mk)) return;
            Hk.current.Vj(ek)
          }
        },
        Ck = (0, ck.useRef)(qk);
      Ck.current = qk;
      const Rk = (0, ck.useCallback)(((kk, mk) => {
        Ck.current(kk, mk)
      }), []);
      (0, ck.useEffect)((() => {
        if (!mk) return;
        const kk = Hk.current,
          Gk = mk => {
            var Gk;
            const Qk = null === (Gk = document.elementFromPoint(mk.clientX, mk.clientY)) || void 0 === Gk ? void 0 : Gk.closest("[data-inven-idx]");
            kk.lift(mk.pointerId, mk.clientX, mk.clientY, Qk ? parseInt(Qk.getAttribute("data-inven-idx")) : NaN)
          },
          Qk = () => {
            kk.forget()
          };
        return document.addEventListener("pointerup", Gk, !0), document.addEventListener("pointercancel", Qk, !0), () => {
          document.removeEventListener("pointerup", Gk, !0), document.removeEventListener("pointercancel", Qk, !0)
        }
      }), [mk]), (0, ck.useEffect)((() => (mk || (Mk(), Xk(), Qk.current = null, Hk.current.forget()), () => {
        Mk(), Xk()
      })), [mk, Mk, Xk]);
      const Pk = (0, ck.useCallback)((() => null !== hk.current || null !== Zk.current), []),
        Lk = (0, ck.useCallback)((kk => dk.current === kk), []);
      return {
        slotPress: Rk,
        spreadPending: Pk,
        consumeSpreadRelease: (0, ck.useCallback)((kk => {
          const mk = dk.current === kk;
          return mk && (dk.current = null), mk
        }), []),
        touchPressConsumed: Lk
      }
    }

    function xj() {
      return ek.gameBridge.latest("inventory")
    }

    function Hj(kk, mk, Gk) {
      return ek.gameBridge.send("removeInventoryItem", {
        slot: kk,
        amount: mk,
        drop: Gk
      })
    }

    function Jj(kk) {
      return (0, Fk.i)(kk, ek.gameBridge.latest("itemInfo"), ek.gameBridge.latest("stationItems").enchantable)
    }

    function dj(kk) {
      let {
        show: mk,
        close: Gk,
        canCraft: Qk,
        variation: hk,
        inventoryItemsMoveable: xk,
        setCraftFlyAnims: Hk
      } = kk;
      (0, Ak.l)("itemInfo");
      const [Jk, dk] = (0, ck.useState)(null), [Zk, jk] = (0, ck.useState)(null), [Mk, nk] = (0, ck.useState)(!1), Xk = (0, ck.useRef)(null), Uk = (0, ck.useRef)(null), gk = (0, ck.useRef)(null), lk = (0, ck.useRef)(null), [pk, qk] = (0, ck.useReducer)((kk => kk + 1), 0), Ck = (0, ck.useCallback)((() => {
        mk && qk()
      }), [mk, qk]), Rk = (0, ck.useCallback)((() => {
        Uk.current = null, bk.current = null, Ck()
      }), [Ck]), Pk = (0, ck.useCallback)(((kk, mk) => {
        Hk((Gk => Gk.map((Gk => "ingredient" === Gk.kind ? Gk : Gk.AJ === kk ? {
          ...Gk,
          AJ: mk,
          to: (0, Fk.f)(mk)
        } : Gk.AJ === mk ? {
          ...Gk,
          AJ: kk,
          to: (0, Fk.f)(kk)
        } : Gk))))
      }), [Hk]), Lk = (0, ck.useCallback)(((kk, mk) => {
        const Gk = Nk.current;
        if (Gk.x = kk, Gk.y = mk, Xk.current) !Vk.current.isTouch || Vk.current.itemBeingDragged && !bk.current ? (Xk.current.style.transform = tZ(Xk.current, Gk.x, Gk.y), nk(Vk.current.isTouch && !bk.current)) : (Xk.current.style.transform = BZ(Xk.current), nk(!0));
        else if (lk.current) {
          const Gk = lk.current;
          let Qk = kk + 10,
            hk = mk + 10;
          const ck = Gk.offsetWidth,
            xk = Gk.offsetHeight;
          Qk + ck > window.innerWidth && (Qk = kk - ck - 10), hk + xk > window.innerHeight && (hk = mk - xk - 10), Qk < 0 && (Qk = 0), hk < 0 && (hk = 0), lk.current.style.transform = `translate(${Qk}px, ${hk}px)`
        }
      }), []), ik = (0, ck.useCallback)((kk => (mk, Gk, Qk) => {
        if (dk(mk && void 0 !== kk ? kk : null), mk) {
          if (void 0 === kk && !Gk) return void
          function(kk, mk) {
            const Gk = new Date;
            console.error(`${Gk.getUTCHours()}:${Gk.getUTCMinutes()}:${Gk.getUTCSeconds()}`, kk, mk, null === mk || void 0 === mk ? void 0 : mk.stack), (0, aZ.logError)("warning", `${kk}\n ${mk} "\n" ${null===mk||void 0===mk?void 0:mk.stack}`);
            const Qk = kk + mk + (null === mk || void 0 === mk ? void 0 : mk.stack);
            Qk in wZ || ((0, aZ.logError)("error", `${kk}\n ${mk} "\n" ${null===mk||void 0===mk?void 0:mk.stack}`), wZ[Qk] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== kk) {
            var hk;
            const mk = xj();
            let Gk;
            if (Gk = kk === yk ? gk.current ? (0, Fk.k)(mk, gk.current.idx) : null : (0, Fk.k)(mk, kk), !Gk) return void jk(null);
            if ((null === (hk = gk.current) || void 0 === hk ? void 0 : hk.idx) === kk) {
              if (0 === (0, Fk.b)(Gk) - gk.current.amount) return void jk(null)
            }
            jk(Jj(Gk))
          } else jk({
            name: Gk.name,
            desc: Gk.desc,
            fontStyle: "normal"
          })
        } else jk(null);
        Qk && setTimeout((() => {
          Lk(Qk.pageX, Qk.pageY)
        }), 0)
      }), [Lk]), Ik = WZ(ik), Tk = (0, ck.useCallback)(((kk, mk) => {
        const Gk = ek.gameBridge.send("moveInventoryItem", {
          from: Uk.current.idx,
          to: kk,
          amount: mk
        });
        return Gk ? (Uk.current.amount -= mk, Uk.current.amount <= 0 && Rk()) : console.error("moveInventoryItem failed"), Gk
      }), [Rk]), vk = (0, ck.useCallback)(((kk, mk) => {
        const Gk = gk.current,
          Qk = null === Gk || void 0 === Gk ? void 0 : Gk.idx;
        Gk && (Gk.idx = function(kk, mk, Gk) {
          return kk === mk ? Gk : kk === Gk ? mk : kk
        }(Qk, kk, mk));
        const hk = ek.gameBridge.send("swapInventorySlots", {
          a: kk,
          b: mk
        });
        return hk ? Pk(kk, mk) : Gk && (Gk.idx = Qk), hk
      }), [Pk]), Sk = (0, ck.useCallback)(((kk, mk, Gk, Qk) => {
        const hk = ek.gameBridge.send("quickMoveInventoryItem", {
          slot: Gk,
          start: kk,
          end: mk,
          amount: Qk
        });
        null !== hk && Pk(Gk, hk)
      }), [Pk]), uk = (0, ck.useCallback)(((kk, mk) => {
        var ck;
        ((kk, mk, Gk) => {
          const Qk = kk - (Gk - iZ.e.length);
          return !(!mk || Qk < 0 || Qk >= iZ.e.length) && (0, Wk.ob)(mk) !== iZ.e[Qk]
        })(mk, null === (ck = Uk.current) || void 0 === ck ? void 0 : ck.name, xj().player.length) || (YZ({
          e: kk,
          idx: mk,
          readInventory: xj,
          itemInfo: ek.gameBridge.latest("itemInfo"),
          draggedInfoRef: Uk,
          specialItemRef: gk,
          moveAmtIntoSlot: Tk,
          swapSlots: vk,
          moveIntoSlots: Sk,
          removeItem: Hj,
          removeDraggedInfoRef: Rk,
          close: Gk,
          canCraft: Qk,
          variation: hk
        }), Ck())
      }), [Qk, Gk, Tk, Sk, Rk, vk, hk, Ck]), Dk = {
        show: mk,
        draggedInfoRef: Uk,
        specialItemRef: gk,
        click: uk,
        itemsMoveable: xk,
        moveAmtIntoSlot: Tk
      }, {
        slotPress: ak,
        spreadPending: wk,
        consumeSpreadRelease: Ek,
        touchPressConsumed: Yk
      } = cj({
        ...Dk,
        rerender: Ck
      }), Ok = (0, ck.useRef)(0), Kk = (0, ck.useRef)(null), bk = (0, ck.useRef)(null), tk = (0, ck.useRef)(null), Bk = (0, ck.useRef)(new Set), Nk = (0, ck.useRef)({
        x: 0,
        y: 0
      }), Vk = (0, ck.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), zk = (0, ck.useCallback)((() => (tk.current = null, Vk.current.itemBeingDragged = !1, clearTimeout(Kk.current), !!bk.current && (bk.current = null, Ck(), !0))), [Ck]);
      (0, ck.useEffect)((() => {
        zk(), Bk.current.clear()
      }), [mk]);
      const fk = kk => void 0 !== kk && (Bk.current.has(kk) || null !== tk.current && kk !== tk.current),
        rk = kk => {
          Vk.current.isTouch = (0, Fk.s)(kk)
        },
        sk = WZ((0, ck.useCallback)((kk => mk => {
          const Qk = (0, Fk.s)(mk);
          if (Qk || Lk(mk.pageX, mk.pageY), xk)
            if (fk(mk.pointerId)) void 0 !== mk.pointerId && Bk.current.add(mk.pointerId);
            else {
              if (rk(mk), Qk) {
                Ok.current = mk.timeStamp, Vk.current.itemBeingDragged = !0, tk.current = mk.pointerId;
                const Gk = (0, Fk.k)(xj(), kk);
                if (Gk && Gk.amount && Gk.amount > 0) {
                  const Gk = mk.pageX,
                    Qk = mk.pageY,
                    hk = Nk.current.x,
                    ck = Nk.current.y;
                  clearTimeout(Kk.current), Kk.current = setTimeout((() => {
                    if (Uk.current && Uk.current.idx === kk && (Math.abs(Gk - Nk.current.x) < 20 && Math.abs(Qk - Nk.current.y) < 20 || hk === Nk.current.x && ck === Nk.current.y) && Vk.current.itemBeingDragged && !wk() && !Yk(mk.pointerId)) {
                      const kk = xj(),
                        Gk = kk.creative && !kk.chest && Uk.current.idx >= ld.f.numInvenSlots && null !== (0, Fk.k)(kk, Uk.current.idx).amount ? ld.f.maxItemStackSize : Uk.current.amount;
                      bk.current = {
                        initTouchX: mk.pageX,
                        initTouchY: mk.pageY,
                        maxAmount: Gk
                      }, Uk.current.amount = Math.ceil(Uk.current.amount / 2), Xk.current.style.transform = BZ(Xk.current), nk(!0), Ck()
                    }
                  }), 500)
                }
              }
              ak(mk, kk)
            }
          else - 1 === kk && (0, Fk.q)(mk) && Gk()
        }), [Lk, uk, ak, wk, Yk, xk, Gk, Ck])),
        km = WZ((0, ck.useCallback)((kk => kk => {
          if (fk(kk.pointerId)) return;
          const mk = (0, Fk.s)(kk);
          if (rk(kk), zk()) return;
          const Gk = mk && Ek(kk.pointerId);
          if (mk && !Gk && xk && Uk.current && kk.timeStamp - Ok.current > 150) {
            const mk = function(kk, mk, Gk) {
              var Qk;
              const hk = kk.elementFromPoint(mk, Gk);
              return null !== hk && hk.classList.contains(hZ) ? null !== (Qk = kk.elementsFromPoint(mk, Gk).find((kk => !kk.classList.contains(hZ)))) && void 0 !== Qk ? Qk : null : hk
            }(document, kk.clientX, kk.clientY);
            if (null !== mk) {
              const Gk = mk.getAttribute("data-inven-idx");
              null !== Gk ? uk(kk, parseInt(Gk)) : mk.classList.contains("InventoryBackgroundScreen") && uk(kk, -1)
            }
          }
          Lk(kk.pageX, kk.pageY)
        }), [Lk, uk, zk, Ek, xk]));
      (0, ck.useEffect)((() => {
        let kk;
        const Gk = ["pointerup", "pointercancel"],
          Qk = kk => {
            Bk.current.has(kk.pointerId) ? setTimeout((() => {
              Bk.current.delete(kk.pointerId)
            }), 0) : kk.pointerId === tk.current && setTimeout((() => {
              tk.current === kk.pointerId && zk()
            }), 0)
          };
        if (mk) {
          for (const kk of Gk) document.addEventListener(kk, Qk, !0);
          if (!Vk.current.isTouch) {
            const kk = Nk.current;
            Lk(kk.x, kk.y)
          }
          kk = kk => {
            kk.preventDefault(), fk(kk.pointerId) || (rk(kk), Lk(kk.pageX, kk.pageY), bk.current && kk.pointerId === tk.current && (kk => {
              if (!Uk.current) return bk.current = null, void Ck();
              const {
                initTouchX: mk,
                maxAmount: Gk
              } = bk.current, Qk = (kk.pageX - mk) * bk.current.maxAmount / 160, hk = Math.ceil(Gk / 2) + Math.ceil(Qk);
              Uk.current.amount = Math.min(Gk, Math.max(1, hk)), Ck()
            })(kk))
          }, document.addEventListener("pointermove", kk, !0)
        }
        return () => {
          document.removeEventListener("pointermove", kk, !0);
          for (const kk of Gk) document.removeEventListener(kk, Qk, !0)
        }
      }));
      const mm = (0, ck.useCallback)((() => {
          const kk = Uk.current;
          if (kk) {
            const mk = mj(kk, (0, Fk.k)(xj(), kk.idx), gk.current);
            null === mk ? Rk() : kk.amount = mk
          }
        }), [Rk]),
        Gm = (0, ck.useCallback)((() => {
          const kk = Uk.current;
          if (kk) {
            const mk = (0, Fk.k)(xj(), kk.idx);
            NZ(kk, mk) && (kk.attributes = mk.attributes)
          }
        }), []);
      return {
        draggedDomRef: Xk,
        draggedInfoRef: Uk,
        specialItemRef: gk,
        hoverInfoDomRef: lk,
        longHoldSplitInfoRef: bk,
        currHoveredIdx: Jk,
        currHoveredDisplayInfo: Zk,
        displayDraggedItemName: Mk,
        forceRerenderIfVisible: Ck,
        removeDraggedInfoRef: Rk,
        checkDraggedItemConsistencyWithInven: mm,
        refreshDraggedAttributes: Gm,
        swapSlots: vk,
        getPointerDownForIdx: sk,
        getPointerUpForIdx: km,
        getSetHovering: Ik,
        setCurrHoveredDisplayInfo: jk,
        moveFollowerTo: Lk
      }
    }
    class Zj {
      constructor(kk) {
        this.snapshot = [], this.newSlots = new Set, this.update(kk, !1)
      }
      update(kk, mk) {
        const Gk = kk.map((kk => {
          var mk;
          return kk ? {
            name: kk.name,
            amount: null !== (mk = kk.amount) && void 0 !== mk ? mk : 1
          } : null
        }));
        Gk.forEach(((kk, Gk) => {
          const Qk = this.snapshot[Gk],
            hk = (null === kk || void 0 === kk ? void 0 : kk.name) !== (null === Qk || void 0 === Qk ? void 0 : Qk.name);
          (!kk || hk || kk.amount < Qk.amount) && this.newSlots.delete(Gk), mk && kk && (hk || kk.amount > Qk.amount) && this.newSlots.add(Gk)
        })), this.snapshot = Gk
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(kk) {
        return this.newSlots.has(kk)
      }
    }
    const jj = (kk, mk, Gk) => ({
        button: mk,
        shiftKey: Gk,
        pageX: kk.clientX,
        pageY: kk.clientY,
        clientX: kk.clientX,
        clientY: kk.clientY,
        pointerType: "mouse"
      }),
      Mj = kk => {
        const mk = (0, ck.useRef)(kk);
        mk.current = kk, (0, ck.useEffect)((() => {
          if (!kk.show) return;
          const Gk = (kk, Gk, Qk, hk) => {
              const {
                getPointerDownForIdx: ck,
                getPointerUpForIdx: xk
              } = mk.current;
              ck(kk)(jj(Gk, Qk, hk)), xk(kk)(jj(Gk, Qk, hk))
            },
            Qk = {
              primary: (kk, mk) => {
                Gk(kk, mk, 0, !1)
              },
              secondary: (kk, mk) => {
                Gk(kk, mk, 2, !1)
              },
              quickMove: (kk, mk) => {
                Gk(kk, mk, 0, !0)
              },
              dropHeld: (kk, Gk) => {
                mk.current.getPointerDownForIdx(-1)(jj(Gk, kk ? 0 : 2, !1))
              },
              dropSlot: (kk, Gk) => {
                mk.current.dropFromIdx(kk, Gk)
              },
              swapWithHotbar: (kk, Gk) => {
                mk.current.swapWithHotbar(kk, Gk)
              },
              cancel: () => {
                mk.current.removeDraggedInfoRef()
              },
              isHolding: () => !!mk.current.draggedInfoRef.current,
              hasItemAt: kk => {
                const {
                  draggedInfoRef: Gk,
                  specialItemRef: Qk
                } = mk.current;
                if (kk === yk) return !!Qk.current;
                const hk = (0, Fk.k)(ek.gameBridge.latest("inventory"), kk);
                return !!hk && ((kk, mk, Gk) => sk(mk, Gk.map((mk => rk(mk, kk)))))(kk, (0, Fk.b)(hk), [Gk.current, Qk.current]).shown
              },
              hover: (kk, Gk) => {
                const {
                  moveFollowerTo: Qk,
                  getSetHovering: hk
                } = mk.current;
                Qk(Gk.clientX, Gk.clientY), hk(null !== kk && void 0 !== kk ? kk : void 0)(null !== kk, void 0, {
                  pageX: Gk.clientX,
                  pageY: Gk.clientY
                })
              },
              moveTo: kk => {
                mk.current.moveFollowerTo(kk.clientX, kk.clientY)
              },
              close: () => {
                mk.current.close()
              }
            };
          return (0, Jd.p)(Qk)
        }), [kk.show])
      };

    function nj(kk, mk) {
      return !!kk.chest && !!(0, Fk.k)(kk, mk) && yZ(kk, mk)
    }

    function ej(kk, mk, Gk) {
      const Qk = kk.chest,
        hk = (0, Fk.k)(kk, mk);
      if (!Qk || !hk || !nj(kk, mk)) return null;
      if (Gk) {
        const [Gk, Qk] = (0, Fk.v)(kk, mk);
        return {
          kind: "push",
          slot: mk,
          start: Gk,
          end: Qk,
          amount: null === hk.amount ? null : 1
        }
      }
      if (null === hk.amount || hk.amount >= ld.f.maxItemStackSize || (0, pZ.e)(Qk.type)) return null;
      const ck = kk.player.length,
        xk = mk < ck ? (Hk = ck, (qZ(Jk = Qk.numSlots) ? CZ(Jk) : Array.from({
          length: Jk
        }, ((kk, mk) => mk))).reverse().map((kk => Hk + kk))) : function(kk) {
          const mk = kk - iZ.e.length,
            Gk = [];
          for (let Qk = 9; Qk >= 0; Qk--) Gk.push(Qk);
          for (let Qk = 10; Qk < mk; Qk++) Gk.push(Qk);
          return Gk
        }(ck);
      var Hk, Jk;
      const dk = xk.find((mk => {
        const Gk = (0, Fk.k)(kk, mk);
        return null !== Gk && null !== Gk.amount && Gk.amount > 0 && EZ(Gk, hk)
      }));
      return void 0 === dk ? null : {
        kind: "pull",
        from: dk,
        to: mk
      }
    }
    class Xj {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(kk, mk, Gk, Qk) {
        if (0 === kk) return 0;
        const hk = kk > 0 ? 1 : -1;
        let ck = null;
        const xk = Math.abs(kk) >= 1;
        return 1 === mk && xk ? (this.notchLines = Math.min(this.notchLines, Math.abs(kk)), ck = Math.abs(kk) / this.notchLines) : 0 !== mk && 1 !== mk && xk ? ck = Math.abs(kk) : 0 === mk && Gk && Gk % 120 === 0 && Gk !== -3 * kk && (ck = Math.abs(Gk) / 120), null !== ck ? hk * Math.min(10, Math.max(1, Math.round(ck))) : Qk - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = Qk, hk)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Uj(kk) {
      return "push" === kk.kind ? null !== ek.gameBridge.send("quickMoveInventoryItem", {
        slot: kk.slot,
        start: kk.start,
        end: kk.end,
        amount: kk.amount
      }) : ek.gameBridge.send("moveInventoryItem", {
        from: kk.from,
        to: kk.to,
        amount: 1
      })
    }

    function gj(kk) {
      let {
        show: mk,
        itemsMoveable: Gk,
        draggedInfoRef: Qk,
        specialItemRef: hk
      } = kk;
      const xk = (0, ck.useRef)(null);
      (0, ck.useEffect)((() => {
        if (!mk || !Gk) return;
        xk.current ??= new Xj;
        const kk = xk.current,
          ck = mk => {
            if (mk.shiftKey || mk.ctrlKey || mk.altKey || mk.metaKey || (0, Yd.l)(mk)) return;
            const Gk = function(kk) {
              const mk = kk instanceof Element ? kk.closest("[data-inven-idx]") : null;
              return mk ? Number(mk.getAttribute("data-inven-idx")) : null
            }(mk.target);
            if (null === Gk || !nj(ek.gameBridge.latest("inventory"), Gk) || Qk.current || hk.current) return void kk.reset();
            const ck = mk.deltaMode;
            if (0 === mk.deltaY) return;
            mk.preventDefault();
            const xk = mk.wheelDeltaY,
              Hk = kk.take(mk.deltaY, ck, xk, mk.timeStamp);
            for (let kk = 0; kk < Math.abs(Hk); kk++) {
              const kk = ej(ek.gameBridge.latest("inventory"), Gk, Hk > 0);
              if (!kk || !Uj(kk)) break
            }
          };
        return window.addEventListener("wheel", ck, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", ck, {
            capture: !0
          })
        }
      }), [mk, Gk, Qk, hk])
    }
    var lj = Gk(39201),
      pj = Gk(4606),
      qj = Gk(39215),
      Cj = Gk(41450),
      oj = Gk(6444),
      Rj = Gk(39184);
    new URLSearchParams(window.location.search);
    const Pj = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Lj = Gk(42479);
    var ij = Gk(1561),
      Ij = Gk(41623);
    let Tj = 0;

    function vj(kk, mk) {
      (0, ck.useEffect)((() => kk ? function(kk) {
        const mk = performance.now(),
          Gk = (0, Cj.k)();
        let Qk = !1;
        const hk = () => {
            var hk;
            if (Qk) return;
            Qk = !0, document.removeEventListener("visibilitychange", ck);
            const xk = Gk(),
              Hk = performance.now() - mk;
            if (Hk < 1e3 || Tj >= 10) return;
            Tj++;
            const Jk = Hk / 1e3;
            (0, ij.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Jk) / 10,
              draws: xk.draws,
              draws_per_s: Math.round(xk.draws / Jk * 10) / 10,
              draw_ms: 0 === xk.draws ? 0 : Math.round(xk.costMs / xk.draws * 100) / 100,
              draw_max_ms: Math.round(100 * xk.maxMs) / 100,
              main_ms_per_s: Math.round(xk.costMs / Jk * 10) / 10
            }, {
              mode: kk,
              backend: null !== (hk = (0, Ij.G)()) && void 0 !== hk ? hk : "none",
              cost: "pass"
            })
          },
          ck = () => {
            "hidden" === document.visibilityState && hk()
          };
        return document.addEventListener("visibilitychange", ck), hk
      }(mk) : void 0), [kk, mk])
    }
    var Sj = Gk(4500);
    const uj = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Um.b}`,
      Dj = ".EffectInfosWrapper, .ChatIcons",
      aj = {
        height: 0,
        top: 0
      };

    function wj(kk) {
      let {
        show: mk
      } = kk;
      const Gk = (0, ck.useRef)(null),
        {
          isTouchScreen: Qk
        } = (0, pk.o)(["isTouchScreen"]),
        {
          height: hk,
          top: xk
        } = function(kk, mk, Gk) {
          const [Qk, hk] = (0, ck.useState)(aj), xk = (0, ck.useCallback)((kk => {
            (0, vG.flushSync)((() => {
              hk((mk => mk.height === kk.height && mk.top === kk.top ? mk : kk))
            }))
          }), []);
          return (0, ck.useLayoutEffect)((() => {
            var Qk;
            const hk = null === (Qk = kk.current) || void 0 === Qk ? void 0 : Qk.parentElement,
              ck = null === hk || void 0 === hk ? void 0 : hk.querySelector(".InvenBody"),
              Hk = null === hk || void 0 === hk ? void 0 : hk.closest(".EntireInventoryWrapper");
            if (!hk || !(ck instanceof HTMLElement) || !(Hk instanceof HTMLElement)) return;
            const Jk = () => {
                if ("column" === getComputedStyle(ck).flexDirection) return void xk(aj);
                const kk = hk.getBoundingClientRect().left,
                  mk = ck.getBoundingClientRect(),
                  Qk = Hk.getBoundingClientRect().left + (parseFloat(getComputedStyle(Hk).paddingLeft) || 0),
                  Jk = Gk ? function() {
                    const kk = document.querySelector(".InGameHeaderAndChat");
                    if (!(kk instanceof HTMLElement) || null === kk.querySelector(".Chat")) return null;
                    const mk = kk.getBoundingClientRect();
                    if (0 === mk.width) return null;
                    const Gk = parseFloat(getComputedStyle(kk).maxHeight),
                      Qk = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      hk = Number.isFinite(Gk) ? Gk : Math.min(22 * Qk, .4 * window.innerHeight);
                    return {
                      floor: mk.top + hk,
                      right: mk.right
                    }
                  }() : null,
                  dk = hk.getBoundingClientRect().top,
                  Zk = Gk => {
                    const Qk = kk - Rj.h - Gk * oj.b,
                      hk = null !== Jk && Jk.right > Qk ? Jk.floor : -1 / 0,
                      ck = Math.ceil(Math.max(mk.top + (mk.height - Gk * (1 - Rj.e)) / 2, hk) - dk);
                    return {
                      top: ck,
                      height: Math.min(Gk, Math.floor((mk.bottom - dk - ck) / (1 - Rj.e)))
                    }
                  },
                  jk = (0, Rj.s)(kk - Qk, mk.height);
                if (0 === jk) return void xk(aj);
                const Mk = mk.top + (mk.height - jk * (1 - Rj.e)) / 2,
                  nk = null !== Jk && Jk.floor > Mk ? mk.bottom : Mk + jk * (1 - Rj.e);
                let ek = Qk;
                for (const Gk of document.querySelectorAll(uj)) {
                  const mk = Gk.getBoundingClientRect();
                  mk.width > 0 && mk.height > 0 && mk.left < kk && mk.top < nk && mk.bottom > Mk && "visible" === getComputedStyle(Gk).visibility && (ek = Math.max(ek, mk.right))
                }
                const Xk = (0, Rj.s)(kk - ek, mk.height);
                let Uk = Zk(Xk);
                if (null !== Jk) {
                  const mk = Zk(Math.min(Xk, Math.floor((kk - Rj.h - Jk.right) / oj.b)));
                  Uk = mk.height >= Uk.height ? mk : Uk
                }
                xk(Uk.height < Rj.j ? aj : Uk)
              },
              dk = new ResizeObserver(Jk);
            dk.observe(hk), dk.observe(ck), dk.observe(Hk);
            for (const kk of document.querySelectorAll(Dj)) dk.observe(kk);
            const Zk = document.querySelector(".TopLeftElements");
            mk && Gk && null !== Zk && dk.observe(Zk);
            const jk = new MutationObserver(Jk),
              Mk = document.querySelector(".InGameUi");
            return null !== Mk && jk.observe(Mk, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              dk.disconnect(), jk.disconnect()
            }
          }), [kk, mk, Gk, xk]), Qk
        }(Gk, mk, !Qk),
        Jk = hk > 0,
        dk = mk && Jk,
        [Zk, Mk] = (0, ck.useState)((() => (0, Rj.n)(Ej(ek.gameBridge.latest("inventory").player)))),
        {
          rig: nk,
          warmed: Xk,
          wornNow: gk
        } = function(kk, mk, Gk, Qk) {
          var hk;
          const xk = (0, ck.useRef)(null),
            [Hk, Jk] = (0, ck.useState)(!1),
            [dk, Zk] = (0, ck.useState)(!1),
            jk = (0, Uk.j)(),
            {
              userContext: Mk
            } = (0, Nh.b)(),
            nk = (0, Ak.j)("players", (kk => {
              var mk, Gk;
              const Qk = null === kk.localId ? null : null !== (mk = null === (Gk = kk.byId[kk.localId]) || void 0 === Gk ? void 0 : Gk.cosmetics) && void 0 !== mk ? mk : null;
              return null === Qk ? null : JSON.stringify(Qk)
            })),
            Xk = (0, ck.useMemo)((() => ({
              ...null === nk ? Mk.getPlayerCosmetics() : JSON.parse(nk),
              ...Pj.wear
            })), [nk, Mk]),
            gk = (0, ck.useRef)(Xk),
            lk = (0, ck.useRef)(new Map),
            pk = (0, ck.useCallback)((() => {
              const kk = xk.current;
              if (null !== kk)
                for (const Gk of Gd.s) {
                  var mk;
                  const Qk = null !== (mk = gk.current[Gk]) && void 0 !== mk ? mk : (0, pj.c)(Gk);
                  lk.current.get(Gk) !== Qk && (lk.current.set(Gk, Qk), kk.setCosmetic(Gk, Qk))
                }
            }), []);
          (0, ck.useEffect)((() => {
            if (!dk && Gk) {
              if (!mk) return jk.whenShown((() => function(kk) {
                let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lj.c,
                  Qk = 0,
                  hk = 0;
                const ck = () => {
                  const xk = Gk();
                  null !== xk ? (hk ||= performance.now() + 9e4, Qk = xk ? Qk + 1 : 0, Qk >= 4 || performance.now() >= hk ? kk() : mk = setTimeout(ck, 500)) : 0 === hk && kk()
                };
                return mk = setTimeout(ck, 6e3), () => {
                  clearTimeout(mk)
                }
              }((() => {
                Zk(!0)
              }))));
              Zk(!0)
            }
          }), [dk, Gk, mk, jk]), (0, ck.useEffect)((() => {
            const mk = kk.current;
            if (!dk || null === mk) return;
            const Gk = qj.g.openCharacter(mk, "player");
            xk.current = Gk, Gk.setStill(!0), lk.current.clear(), pk(), Gk.setArmour(Ej(ek.gameBridge.latest("inventory").player));
            const Qk = (0, Cj.v)();
            let hk = !1;
            const ck = Gk.ready.then((() => {
              if (!hk) return Promise.all(Gd.s.map((kk => Gk.untilDrawn(kk))))
            }));
            let Hk;
            const Zk = new Promise((kk => {
              Hk = setTimeout(kk, 1e4)
            }));
            return Promise.race([ck, Zk]).catch((kk => {
              console.warn("[inventory-character] the character couldn't draw", kk)
            })).finally((() => {
              Qk(), hk || Jk(!0)
            })), () => {
              hk = !0, clearTimeout(Hk), Qk(), xk.current = null, Gk.close()
            }
          }), [dk, kk, pk]), (0, ck.useEffect)((() => {
            gk.current = Xk;
            const kk = xk.current;
            if (null === kk) return;
            if (pk(), !mk) return void kk.setParked(Hk);
            let Gk = requestAnimationFrame((() => {
              Gk = requestAnimationFrame((() => {
                kk.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Gk)
            }
          }), [mk, Hk, Xk, pk]);
          const qk = null !== (hk = Pj.fps) && void 0 !== hk ? hk : Rj.d,
            Ck = "still" === qk ? null : qk,
            Rk = (0, Rj.u)(Qk, (0, Rj.x)(Xk), null === Ck),
            Pk = "still" !== Rk;
          return (0, ck.useEffect)((() => {
            const kk = xk.current;
            if (!dk || null === kk || !Pk || null === Ck) return;
            kk.setStill(!1);
            const Gk = mk && Ck > 0 ? (0, Cj.v)(Ck, {
              costAware: Pj.costAware
            }) : void 0;
            return () => {
              null === Gk || void 0 === Gk || Gk(), kk.setStill(!0)
            }
          }), [dk, mk, Pk, Ck]), vj(dk && mk, Rk), (0, ck.useEffect)((() => {
            const mk = kk.current;
            if (!dk || null === mk) return;
            const Gk = new ResizeObserver((kk => {
              let [mk] = kk;
              const {
                width: Gk,
                height: Qk
              } = mk.contentRect;
              var hk;
              Gk > 0 && Qk > 0 && (null === (hk = xk.current) || void 0 === hk || hk.resize(Gk, Qk))
            }));
            return Gk.observe(mk), () => {
              Gk.disconnect()
            }
          }), [dk, kk]), {
            rig: xk,
            warmed: Hk,
            wornNow: Xk
          }
        }(Gk, dk, Jk, Zk),
        lk = dk && !Xk;
      (0, Ak.e)("inventory", (kk => {
        var mk;
        let {
          player: Gk
        } = kk;
        const Qk = Ej(Gk);
        null === (mk = nk.current) || void 0 === mk || mk.setArmour(Qk), Mk((0, Rj.n)(Qk))
      }));
      const qk = Math.round(hk * oj.b);
      return (0, jk.jsx)("div", {
        ref: Gk,
        className: Hk()("InventoryCharacter", {
          InventoryCharacterHidden: !dk,
          InventoryCharacterLoading: lk
        }),
        style: {
          height: hk,
          width: qk,
          right: `calc(100% + ${Rj.h}px)`,
          top: xk
        },
        "aria-hidden": !0,
        children: lk && (0, jk.jsx)(Sj.f, {
          outfit: gk
        })
      })
    }

    function Ej(kk) {
      var mk;
      return null !== (mk = function(kk) {
        const mk = Pj.armour;
        return null === mk ? null : Uint32Array.from(iZ.e, (Gk => {
          const Qk = kk(`${mk.material} ${Gk}`);
          return void 0 === Qk ? 0 : Qk | mk.tier << 16
        }))
      }(cx.e)) && void 0 !== mk ? mk : (0, Rj.q)(kk, cx.e)
    }
    const Yj = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      Oj = Yj || "beside" === lH.d.inventory_character_v1;
    const Kj = (0, ck.memo)((function(kk) {
      var mk;
      let {
        show: Gk,
        onOpen: Qk,
        onClose: hk,
        variation: xk
      } = kk;
      const Jk = (0, ck.useRef)(null),
        Zk = (0, ck.useRef)(null),
        Mk = function(kk) {
          const [mk, Gk] = (0, ck.useState)(!0), [Qk, hk] = (0, ck.useState)(!1), xk = (0, ck.useRef)(null), Hk = (0, ck.useRef)(null), Jk = (0, qk.n)("_shield"), dk = (0, ck.useRef)(null), Zk = (0, qk.n)("_health"), jk = (0, ck.useRef)(null);

          function Mk(kk) {
            const mk = Date.now() + kk;
            mk < Hk.current || (Gk(!1), clearTimeout(xk.current), Hk.current = mk, xk.current = setTimeout((() => {
              Gk(!0)
            }), kk))
          }
          return (0, ck.useEffect)((() => {
            Mk(ed);
            const kk = Md.b.subscribe("requestingPlayVideoAd", (() => {
              Mk(ed)
            }));
            return () => {
              clearTimeout(xk.current), Md.b.unsubscribe(kk)
            }
          }), []), (0, ck.useEffect)((() => {
            (dk.current > Jk || jk.current > Zk) && Mk(6e4), dk.current = Jk, jk.current = Zk
          }), [Jk, Zk]), (0, ck.useEffect)((() => {
            let mk = null;
            return kk ? mk = setTimeout((() => {
              hk(!0)
            }), 250) : hk(!1), () => {
              clearTimeout(mk)
            }
          }), [kk]), mk && Qk
        }(Gk);
      (0, dk.k)(Hd.b, null);
      const nk = (0, Hd.l)(),
        Xk = nk.some((kk => kk.panel)),
        {
          userContext: gk
        } = (0, Nh.b)(),
        lk = (0, Ak.j)("inventory", (kk => {
          const mk = kk.chest;
          return null !== mk && (qZ(mk.numSlots) || PZ(mk, gk.whamm))
        })),
        Ck = (0, lj.b)(Gk),
        Rk = (0, Zd.d)(Gk && Ck),
        Pk = (0, lj.b)(Gk);
      (0, ck.useEffect)((() => {
        Gk && (Yj || (0, lH.j)("inventory_character_v1"))
      }), [Gk]);
      const [Lk, ik] = (0, ck.useState)([]), Ik = (0, ck.useCallback)((kk => {
        ik((mk => mk.filter((mk => mk.id !== kk))))
      }), []), Tk = (0, ck.useRef)(null), vk = (0, ck.useRef)(0), Sk = (0, ck.useCallback)((() => {
        Tk.current && (vk.current = Tk.current.scrollTop), hk()
      }), [hk]), uk = (0, Nk.m)(), Dk = (0, qk.n)("inventoryItemsMoveable") && !uk, ak = (0, qk.n)("canCraft"), {
        clientEscMenuOptions: wk
      } = (0, pk.o)(["clientEscMenuOptions"]), Ek = (0, ck.useRef)(null);
      Ek.current || (Ek.current = new Zj(ek.gameBridge.latest("inventory").player));
      const Yk = Ek.current,
        {
          draggedDomRef: Ok,
          draggedInfoRef: Kk,
          specialItemRef: bk,
          hoverInfoDomRef: tk,
          longHoldSplitInfoRef: Bk,
          currHoveredIdx: Vk,
          currHoveredDisplayInfo: zk,
          displayDraggedItemName: fk,
          forceRerenderIfVisible: rk,
          removeDraggedInfoRef: sk,
          checkDraggedItemConsistencyWithInven: km,
          refreshDraggedAttributes: mm,
          swapSlots: Gm,
          getPointerDownForIdx: Qm,
          getPointerUpForIdx: hm,
          getSetHovering: cm,
          setCurrHoveredDisplayInfo: xm,
          moveFollowerTo: Jm
        } = dj({
          show: Gk,
          close: Sk,
          canCraft: ak,
          variation: xk,
          inventoryItemsMoveable: Dk,
          setCraftFlyAnims: ik
        });
      (0, ck.useEffect)((() => {
        const kk = !Gk && null !== ek.gameBridge.latest("inventory").chest;
        if (kk && ek.gameBridge.send("closeChest", null), Gk || (Yk.clearMarks(), cm(null)(!1)), kk) {
          jd.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Gk]), (0, Ak.e)("chestToggled", (kk => {
        if (kk ? Qk() : Gk && Sk(), kk) {
          jd.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Zm = (0, Uk.j)(),
        jm = (0, ck.useRef)(!1);
      (0, Ak.e)("inventory", (kk => {
        let {
          player: mk
        } = kk;
        const Qk = (0, Nk.b)();
        var hk, ck, xk;
        (Qk && !jm.current && Yk.clearMarks(), Yk.update(mk, !Gk && Zm.shown && !Qk && !jm.current), jm.current = Qk, bk.current) && (bk.current = (ck = bk.current, xk = null !== (hk = mk[bk.current.idx]) && void 0 !== hk ? hk : null, NZ(ck, xk) ? (ck.attributes = xk.attributes, null !== xk.amount && ck.amount > xk.amount && (ck.amount = xk.amount), ck) : null));
        mm(), null !== Vk && cm(Vk)(!0), rk()
      })), (0, ck.useEffect)((() => (ek.gameBridge.send("setInventoryOpen", Gk), () => {
        ek.gameBridge.send("setInventoryOpen", !1)
      })), [Gk]);
      const Mm = (kk, mk) => {
        if (uk) return;
        if (kk === yk) return void(kk => {
          const mk = bk.current;
          if (!mk || null === (0, Fk.k)(ek.gameBridge.latest("inventory"), mk.idx)) return;
          const Gk = kk ? Math.max(mk.amount, 1) : 1,
            Qk = mk.amount - Gk;
          if (!ek.gameBridge.send("removeInventoryItem", {
              slot: mk.idx,
              amount: Gk,
              drop: !0
            })) return;
          const hk = bk.current;
          hk && (hk.amount = Math.min(hk.amount, Qk), hk.amount <= 0 && (bk.current = null)), rk()
        })(mk);
        const Gk = null === kk ? null : (0, Fk.k)(ek.gameBridge.latest("inventory"), kk);
        if (null !== Gk) {
          var Qk, hk, ck;
          const xk = mk && null !== (Qk = Gk.amount) && void 0 !== Qk ? Qk : 1;
          ek.gameBridge.send("removeInventoryItem", {
            slot: kk,
            amount: xk,
            drop: !0
          }), kk === (null === (hk = Kk.current) || void 0 === hk ? void 0 : hk.idx) && (Kk.current.amount -= xk, Kk.current.amount <= 0 && sk(), rk()), kk === (null === (ck = bk.current) || void 0 === ck ? void 0 : ck.idx) && (bk.current = null, rk())
        }
      };
      (0, Ak.e)("inventoryDropRequested", (kk => {
        Gk && Vk !== yk && Mm(Vk, kk)
      }));
      const nm = (kk, mk) => {
        if (!Dk) return;
        let Gk = mk;
        if (mk === yk) {
          if (!bk.current) return;
          Gk = bk.current.idx
        }
        const Qk = Gm(kk, Gk);
        if (Qk && Kk.current && (Kk.current.idx === Gk ? Kk.current.idx = kk : Kk.current.idx === kk && (Kk.current.idx = Gk)), Qk && mk === yk) {
          const kk = (0, Fk.k)(ek.gameBridge.latest("inventory"), Gk);
          bk.current = kk ? {
            idx: Gk,
            name: kk.name,
            attributes: kk.attributes,
            amount: (0, Fk.b)(kk)
          } : null
        }
        rk()
      };
      (0, Ak.e)("numberKeyPressed", (kk => {
        null !== Vk && Gk && nm(kk - 1, Vk)
      })), (0, ck.useEffect)((() => {
        Gk || (bk.current = null, sk(), xm(null))
      }), [Gk, sk, xm, bk]), (0, ck.useEffect)((() => {
        uk && (bk.current = null, sk())
      }), [uk, sk, bk]);
      const em = bk.current;
      (0, ck.useEffect)((() => {
        Vk === yk && cm(yk)(!0)
      }), [em, Vk, cm]);
      const Xm = () => {
        km(), mm(), rk()
      };
      (0, Ak.e)("chestRefreshed", Xm), (0, Ak.e)("inventorySynced", Xm);
      const [Um, gm] = (0, ck.useState)(new Map), lm = null !== (mk = Um.get(xk)) && void 0 !== mk ? mk : null, pm = (kk, mk) => {
        gm((Gk => {
          const Qk = Gk.get(kk);
          return Qk && Qk.name === mk.name && Qk.XH === mk.XH ? Gk : new Map(Gk).set(kk, mk)
        }))
      };
      (0, dk.h)("craftingRecipesEdited", (() => {
        rk()
      })), (0, dk.h)(Bd.b, (kk => {
        let {
          variation: mk,
          itemName: Gk
        } = kk;
        pm(mk, {
          name: Gk,
          XH: 0
        })
      }));
      const [qm, Cm] = (0, ck.useState)(null), [om, Rm] = (0, ck.useState)(null);
      (0, Ak.e)("enchantingTableOpened", (kk => {
        let {
          position: mk,
          blockName: Gk
        } = kk;
        Cm(mk), Rm(Gk)
      }));
      const [Pm, Lm] = (0, ck.useState)(""), [im, Im] = (0, ck.useState)(null);
      (0, ck.useEffect)((() => {
        Gk && Tk.current && (Tk.current.scrollTop = vk.current)
      }), [Gk]);
      return gj({
        show: Gk,
        itemsMoveable: Dk,
        draggedInfoRef: Kk,
        specialItemRef: bk
      }), Mj({
        show: Gk,
        close: Sk,
        draggedInfoRef: Kk,
        specialItemRef: bk,
        getPointerDownForIdx: Qm,
        getPointerUpForIdx: hm,
        getSetHovering: cm,
        moveFollowerTo: Jm,
        removeDraggedInfoRef: sk,
        dropFromIdx: Mm,
        swapWithHotbar: nm
      }), (0, ck.useEffect)((() => {
        Ym({
          draggedInfo: Kk.current,
          specialItemInfo: bk.current,
          setHovered: cm,
          pointerDown: Qm,
          pointerUp: hm,
          variation: ak ? xk : void 0,
          craftFlyAnims: Lk
        })
      })), (0, ck.useEffect)((() => Om), []), (0, jk.jsxs)(Th.e, {
        show: Gk,
        style: {
          touchAction: Gk ? "none" : void 0
        },
        children: [Kk.current && (0, jk.jsx)(Xd, {
          draggedInfo: Kk.current,
          toAddRef: Ok
        }), Kk.current && fk && (0, jk.jsx)(Ud, {
          className: "DraggedInvenItemName",
          displayInfo: Jj(Kk.current),
          domRef: null
        }), !Kk.current && zk && (0, jk.jsx)(Ud, {
          displayInfo: zk,
          domRef: tk
        }), Bk.current && Kk.current && (0, jk.jsx)(gd, {
          info: Bk.current,
          draggedInfo: Kk.current
        }), Lk.map((kk => (0, jk.jsx)(dm, {
          anim: kk,
          onComplete: Ik
        }, kk.id))), (0, jk.jsx)(oh.b, {
          show: Gk,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: Sk,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Qm(-1),
          pointerUp: hm(-1),
          doGameplayStartStopOnShow: !0
        }), Ck && (0, jk.jsxs)("div", {
          ref: Rk,
          className: "EntireInventoryWrapper",
          children: [(0, jk.jsx)("div", {
            ref: Jk,
            className: "InventoryAdOuter",
            children: (0, rh.k)() && (0, jk.jsx)(Lh.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Jk
              },
              verticalAlign: "start",
              showing: Gk && Mk,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, jk.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, jk.jsxs)("div", {
              className: Hk()("Inventory", {
                WithGameButtons: nk.length > 0,
                WithPanelButtons: Xk,
                WideChestOpen: lk
              }),
              children: [(0, jk.jsx)("div", {
                className: "InventoryFiller"
              }), (0, jk.jsx)(dd, {
                show: Gk,
                buttons: nk
              }), (0, jk.jsxs)("div", {
                className: "InvenBody",
                children: [(0, jk.jsx)(LZ, {
                  variation: xk,
                  canCraft: ak,
                  show: Gk,
                  creativeMounted: Pk,
                  specialItemRef: bk,
                  draggedInfo: Kk.current,
                  getSetHovering: cm,
                  getPointerDownForIdx: Qm,
                  getPointerUpForIdx: hm,
                  enchantingTablePosition: qm,
                  enchantingTableBlockName: om,
                  selectedCraftable: lm,
                  dispatchSelectedCraftable: kk => {
                    pm(xk, kk)
                  },
                  creativeScrollDiv: Tk,
                  creativeSearchVal: Pm,
                  setCreativeSearchVal: Lm,
                  creativeCategory: im,
                  setCreativeCategory: Im,
                  onCraft: function(kk, mk) {
                    let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (km(), (kk || Gk.length > 0) && ik((mk => {
                        const Qk = [...mk],
                          hk = mk.filter((kk => "ingredient" === kk.kind)).length;
                        for (const kk of Gk.slice(0, Math.max(0, 24 - hk))) Qk.push({
                          id: Hm(),
                          ...kk,
                          to: kk.to
                        });
                        return kk && Qk.push({
                          id: Hm(),
                          ...kk,
                          to: (0, Fk.f)(kk.AJ)
                        }), Qk
                      })), null !== mk && Dk) {
                      var Qk;
                      const kk = ek.gameBridge.latest("inventory");
                      (0, Wk.ob)(null === (Qk = (0, Fk.k)(kk, mk)) || void 0 === Qk ? void 0 : Qk.name) ? Qm(mk)({
                        button: 0,
                        shiftKey: !0
                      }): Gm(mk, kk.selectedSlot)
                    }
                  }
                }), (0, jk.jsx)(DZ, {
                  draggedInfo: Kk.current,
                  specialItemInfo: bk.current,
                  craftFlyAnims: Lk,
                  getSetHovering: cm,
                  getPointerDownForIdx: Qm,
                  getPointerUpForIdx: hm,
                  variation: xk,
                  canCraft: ak,
                  isNewSlot: kk => wk.showNewItemIndicator && Yk.isNew(kk)
                })]
              }), Oj && (0, jk.jsx)(wj, {
                show: Gk && !uk
              })]
            }), (0, jk.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, jk.jsx)("div", {
                ref: Zk,
                className: "InventoryAd",
                children: (0, jk.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var bj = Gk(1892);
    const tj = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        onOpen: Gk,
        onClose: Qk
      } = kk;
      const hk = (0, ck.useRef)(0),
        xk = () => (0, bj.l)() && !(0, bj.q)() && hk.current <= 2;
      mk = xk() && mk;
      const Hk = () => {
        hk.current++, Qk()
      };
      (0, dk.h)("ctrlCrouchWithoutFullscreen", (() => {
        xk() && Gk()
      })), (0, dk.h)("displaymodeFullscreenChange", (kk => {
        mk && kk && Hk()
      }));
      const Jk = "crazygames" === wh.siteUsed;
      return (0, jk.jsx)(oh.b, {
        close: Hk,
        escDoesExit: !0,
        show: mk,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, jk.jsxs)(Ph.c, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, jk.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Jk && (0, jk.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, jk.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, jk.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Jk && (0, jk.jsx)(ih.k, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, bj.u)(), Hk()
              },
              children: (0, jk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, jk.jsx)(ih.S, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Hk()
              },
              children: (0, jk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Bj = Gk(5612),
      Nj = Gk(5639),
      Wj = Gk(5442),
      Vj = Gk(5566),
      zj = Gk(6555),
      Aj = Gk(6561);

    function yj(kk, mk) {
      return (0, Vj.p)(!0, kk, mk) ? () => {
        !async function(kk) {
          await Wj.c.refresh();
          const {
            data: mk,
            failed: Gk
          } = Wj.c.getState();
          if (null === mk || Gk) return;
          const Qk = Wj.c.getExclusion(kk);
          if ("blocked" === Qk) return;
          const hk = null === Qk;
          aQ.NotificationProvider.showCustomPopup({
            body: mk => {
              const Gk = Gk => ({
                text: zj.j[Gk].text,
                onClick: () => {
                  mk(), (0, Aj.g)(Gk, kk, null)
                }
              });
              return (0, jk.jsx)(nH.k, {
                title: hk ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: kk
                  }
                },
                secondary: hk ? Gk("ignore") : void 0,
                confirm: Gk("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: mk
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(kk)
      } : null
    }
    Gk(5625);
    const Fj = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        onOpen: Gk,
        onClose: Qk
      } = kk;
      const [hk, xk] = (0, ck.useState)(""), [Hk, Jk] = (0, ck.useState)(""), [Zk, Mk] = (0, ck.useState)(null), [nk, Xk] = (0, ck.useState)(null), Uk = (0, Ak.l)("hiddenPlayerNames"), gk = {
        kind: "worldCodeLine",
        onSubmit: (kk, mk) => {
          Qk(), ek.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: nk,
            policy: kk,
            details: mk
          })
        }
      }, lk = {
        kind: "player",
        shownPlayerName: (0, JJ.f)(hk, Uk),
        onSubmit: (kk, mk) => {
          Qk(), (0, Nj.c)({
            playerId: Hk,
            playerName: hk,
            chatMsgId: nk,
            policyId: kk,
            details: mk,
            onAccepted: yj(hk, Uk)
          })
        }
      };
      return (0, dk.h)("OpenReportMenu", (kk => {
        let {
          playerEId: mk,
          playerName: Qk,
          ej: hk,
          serverChatMsgId: ck
        } = kk;
        Jk(mk), xk(Qk), Mk(hk), Xk(ck), Gk()
      })), (0, jk.jsx)(oh.b, {
        show: mk,
        close: Qk,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, jk.jsx)(Ph.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: mk && (0, jk.jsx)(Bj.c, {
            reported: null === Hk ? gk : lk,
            chatMessage: Zk,
            inGame: !0,
            onCancel: Qk
          })
        })
      })
    }));
    var fj = Gk(5665),
      rj = Gk(41876),
      sj = Gk(5621);
    const kM = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      mM = (0, ck.memo)((function(kk) {
        var mk, Gk;
        let {
          show: Qk,
          onOpen: hk,
          onClose: xk
        } = kk;
        const {
          t: Hk
        } = (0, Rk.F)(), [Jk, Zk] = (0, ck.useState)(null), [Mk, nk] = (0, ck.useState)(0), [Xk, Uk] = (0, ck.useState)(null);
        (0, dk.h)("OpenDiscordReportBox", (kk => {
          let {
            playerId: mk,
            policyId: Gk
          } = kk;
          ek.gameBridge.send("requestDiscordReportKey", mk), Uk((0, fj.c)(Gk)), Zk(null), nk(0), hk()
        })), (0, dk.h)("setDiscordReportKey", Zk);
        const gk = Qk && null === Jk;
        (0, ck.useEffect)((() => {
          if (!gk) return;
          const kk = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Zk({
              Fc: null,
              fc: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(kk)
          }
        }), [gk]);
        const lk = null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.Fc) && void 0 !== mk ? mk : null,
          pk = null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.fc) && void 0 !== Gk ? Gk : null;
        return (0, jk.jsx)(oh.b, {
          show: Qk,
          close: xk,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, jk.jsx)(Ph.c, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, jk.jsxs)(nH.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === pk ? "report:discordReportDescription" : void 0,
              confirm: null === pk ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(rj.c, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === pk ? "general:cancel" : "general:ok",
                onClick: xk
              },
              padStartsOn: "cancel",
              children: [null !== pk && (0, jk.jsx)(sj.c, {
                children: Hk(kM[pk])
              }), null === pk && (0, jk.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, jk.jsx)(Ph.c, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== lk && void 0 !== lk ? lk : Hk("report:loadingReportKey")
                }), (0, jk.jsx)(ih.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(lk).catch((kk => {
                      console.error("Failed to copy report key:", kk)
                    })), nk(Date.now())
                  },
                  disabled: Date.now() - Mk < 1e3 || !lk,
                  children: Date.now() - Mk < 1e3 ? Hk("general:copied") : Hk("general:copy")
                })]
              }), null === pk && null !== Xk && (0, jk.jsx)(sj.c, {
                children: Hk(Xk.translationKey, Xk.params)
              })]
            })
          })
        })
      })),
      GM = {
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
      QM = (0, ck.memo)((function(kk) {
        let {
          show: mk,
          onOpen: Gk,
          onClose: Qk
        } = kk;
        const [hk, xk] = (0, ck.useState)(null), Hk = (0, ck.useRef)(0), Jk = (0, ck.useRef)(null), {
          t: Zk
        } = (0, Rk.F)();
        (0, dk.h)("EditCustomLobbyBlock", (kk => {
          let {
            pos: mk
          } = kk;
          xk(mk), null !== mk && Gk(), Jk.current.scrollTo(0, Hk.current)
        }));
        const Mk = kk => {
          ek.gameBridge.send("setCustomLobbyBlock", {
            pos: hk,
            blockName: kk
          }), Qk()
        };
        return (0, jk.jsx)(oh.b, {
          className: "CustomLobbyBlockEditorOuter",
          close: Qk,
          escDoesExit: !0,
          show: mk,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, jk.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Jk,
            onScroll: () => {
              Hk.current = Jk.current.scrollTop
            },
            children: (0, jk.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(GM).map((kk => {
                let [mk, Gk] = kk;
                return (0, jk.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, jk.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Zk(mk)
                  }), (0, jk.jsx)(Ph.c, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Gk).map((kk => {
                      let [mk, {
                        tooltip: Gk,
                        blocks: Qk
                      }] = kk;
                      return (0, jk.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, jk.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Zk(mk), (0, jk.jsx)(QJ.d, {
                            hoverInfo: Zk(Gk),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, jk.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: Qk.map((kk => (0, jk.jsx)(hM, {
                            blockName: kk,
                            selectBlock: Mk
                          }, kk)))
                        })]
                      }, mk)
                    }))
                  })]
                }, mk)
              }))
            })
          })
        })
      })),
      hM = (0, ck.memo)((function(kk) {
        var mk;
        let {
          blockName: Gk,
          selectBlock: Qk
        } = kk;
        const hk = (0, cx.e)(Gk),
          ck = null !== (mk = void 0 === hk ? void 0 : (0, xx.displayNameOf)(hk)) && void 0 !== mk ? mk : Gk,
          xk = void 0 === hk ? void 0 : (0, xx.descriptionOf)(hk);
        return (0, jk.jsx)(QJ.h, {
          tooltipInner: (0, jk.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, jk.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, jk.jsx)(Zk.d, {
                text: ck
              })
            }), xk && (0, jk.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, jk.jsx)(Zk.d, {
                text: xk
              })
            })]
          }),
          children: (0, jk.jsx)(Ph.c, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => Qk(Gk),
            children: (0, jk.jsx)(ak.b, {
              itemName: Gk,
              amount: 1
            })
          })
        }, Gk)
      }));
    var cM = Gk(3907);

    function xM() {
      const kk = (0, Ak.l)("itemInfo");
      return (0, ck.useMemo)((() => function(kk) {
        return {
          getDefaultItemStat(mk, Gk) {
            var Qk;
            const hk = kk[mk];
            return "description" === Gk ? null === hk || void 0 === hk ? void 0 : hk.description : null !== (Qk = null === hk || void 0 === hk ? void 0 : hk.displayName) && void 0 !== Qk ? Qk : mk
          }
        }
      }(kk)), [kk])
    }
    const HM = (0, ck.memo)((function(kk) {
        var mk, Gk, Qk, hk, xk, Jk, Zk, Mk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck, Pk, Lk, ik, Ik, Tk, vk;
        let {
          togglePointerLock: Sk,
          show: uk,
          onOpen: Dk,
          onClose: wk
        } = kk;
        const {
          t: Yk
        } = (0, Rk.F)(), Ok = xM(), bk = (0, ck.useRef)(null), tk = (0, ck.useRef)(cM.e.MobHungerLevel.Hungry), Bk = (0, ck.useRef)(null), Nk = (0, Kk.e)(), Wk = (0, ck.useRef)(null), Vk = (0, ck.useRef)(null), zk = bk.current;
        (0, ck.useEffect)((() => {
          if (!uk) return;
          const kk = qj.g.openPet(Wk.current);
          return Vk.current = kk, () => {
            kk.close(), Vk.current = null
          }
        }), [uk]), (0, ck.useEffect)((() => {
          uk && zk && Vk.current.show(function(kk) {
            var mk;
            let {
              mobType: Gk,
              mobSettings: Qk
            } = kk;
            return {
              mobType: Gk,
              variation: null !== (mk = Qk.variation) && void 0 !== mk ? mk : "default",
              metaInfo: Qk.metaInfo,
              tamed: !(0, Mm.F)(Qk.ownerDbId)
            }
          }(zk))
        }), [uk, zk]), (0, ck.useEffect)((() => {
          const kk = () => {
            var kk;
            const mk = cM.e.getMobHungerLevel(null === (kk = bk.current) || void 0 === kk ? void 0 : kk.mobSettings.petInfo.lastFedAt);
            if (mk !== tk.current && (tk.current = mk, Nk()), Bk.current) {
              var Gk;
              const kk = Date.now(),
                mk = cM.e.getNextStateAt(null === (Gk = bk.current) || void 0 === Gk ? void 0 : Gk.mobSettings.petInfo.lastFedAt);
              let Qk = Math.floor((mk - kk) / 1e3),
                hk = "";
              if (Qk > 3600) {
                hk += Math.floor(Qk / 60 / 60).toString().padStart(2, "0"), hk += ":", Qk %= 3600
              }
              const ck = Qk % 60;
              hk += Math.floor(Qk / 60).toString().padStart(2, "0"), hk += ":", hk += ck.toString().padStart(2, "0"), Bk.current.textContent = hk
            }
          };
          kk();
          const mk = setInterval(kk, 250);
          return () => {
            clearInterval(mk)
          }
        }), [zk, Nk]), (0, dk.h)("showPetUi", (kk => {
          let {
            mobType: mk,
            mobSettings: Gk
          } = kk;
          bk.current = {
            mobType: mk,
            mobSettings: Gk
          }, uk || Dk()
        }));
        const Ak = null === (mk = bk.current) || void 0 === mk ? void 0 : mk.mobSettings.health,
          yk = null === (Gk = bk.current) || void 0 === Gk ? void 0 : Gk.mobSettings.maxHealth,
          Fk = cM.e.getFriendshipLevelInfo(null !== (Qk = null === (hk = bk.current) || void 0 === hk ? void 0 : hk.mobSettings.petInfo.friendshipPoints) && void 0 !== Qk ? Qk : 0);
        return (0, jk.jsx)(oh.b, {
          className: "PetUIOuter",
          close: wk,
          escDoesExit: !0,
          show: uk,
          togglePointerLock: Sk,
          forcePointerUnlock: uk,
          globallyUniqueKey: "PetUI",
          children: (0, jk.jsx)("div", {
            className: "PetUI",
            children: (0, jk.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, jk.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, jk.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (xk = null === (Jk = bk.current) || void 0 === Jk ? void 0 : Jk.mobSettings.name) && void 0 !== xk ? xk : "Your Pet"
                }), (0, jk.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Wk
                })]
              }), (0, jk.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, Mm.F)(null === (Zk = bk.current) || void 0 === Zk ? void 0 : Zk.mobSettings.petInfo.friendshipPoints) && (0, jk.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, jk.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: Yk("mobAiPlugin:friendshipTitle")
                  }), (0, jk.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: cM.e.getIconsFromFriendshipPoints(null !== (Mk = bk.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Mk ? Mk : 0).map(((kk, mk) => (0, jk.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: kk,
                        amount: 1
                      })
                    }, mk)))
                  }), (0, jk.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, jk.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, jk.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Fk.totalPointsForNextLevel>0?Math.max(Fk.pointsIntoCurrentLevel/Fk.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, jk.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: cM.e.getFriendshipBarText(Fk)
                      })]
                    })
                  })]
                }), (0, jk.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, jk.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: Yk("mobAiPlugin:hungerTitle")
                  }), (0, jk.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: cM.e.hungerLevelIcons[tk.current].map(((kk, mk) => (0, jk.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: kk,
                        amount: 1
                      })
                    }, mk)))
                  }), (0, jk.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [Yk(cM.e.hungerLevelTranslations[tk.current].translationKey), tk.current !== cM.e.MobHungerLevel.Starving && !(0, Mm.F)(null === (nk = bk.current) || void 0 === nk ? void 0 : nk.mobSettings.petInfo.lastFedAt) && (0, jk.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [Yk("mobAiPlugin:nextFeedIn", {
                        state: Yk(cM.e.hungerLevelTranslations[tk.current + 1].translationKey)
                      }), ":", " ", (0, jk.jsx)("span", {
                        ref: Bk
                      })]
                    })]
                  })]
                }), (0, jk.jsx)(QJ.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, jk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Yk("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, jk.jsxs)("div", {
                    className: Hk()("PetUIQuickStatsItem", {
                      Disabled: (0, Mm.F)(Ak) || (0, Mm.F)(yk)
                    }),
                    children: [(0, jk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, jk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, Mm.F)(Ak) || (0, Mm.F)(yk) ? "" : (0, jk.jsxs)(jk.Fragment, {
                        children: [Math.ceil(Ak), (0, jk.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(yk)]
                        })]
                      })
                    })]
                  })
                }), (0, jk.jsx)(QJ.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, jk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Yk("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, jk.jsxs)("div", {
                    className: Hk()("PetUIQuickStatsItem", {
                      Disabled: (0, Mm.F)(null === (ek = bk.current) || void 0 === ek ? void 0 : ek.mobSettings.attackDamage) || bk.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, jk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, jk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Xk = bk.current) || void 0 === Xk ? void 0 : Xk.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, jk.jsx)(QJ.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, jk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Yk("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, jk.jsxs)("div", {
                    className: Hk()("PetUIQuickStatsItem", {
                      Disabled: (0, Mm.F)(null === (Uk = bk.current) || void 0 === Uk ? void 0 : Uk.mobSettings.secondaryAttackDamage) || bk.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, jk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, jk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (gk = bk.current) || void 0 === gk ? void 0 : gk.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, jk.jsx)(QJ.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, jk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Yk("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, jk.jsxs)("div", {
                    className: Hk()("PetUIQuickStatsItem", {
                      Disabled: (0, Mm.F)(null === (lk = bk.current) || void 0 === lk ? void 0 : lk.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, jk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, jk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (pk = null === (qk = bk.current) || void 0 === qk || null === (Ck = qk.mobSettings.baseRunningSpeed) || void 0 === Ck ? void 0 : Ck.toFixed(2)) && void 0 !== pk ? pk : ""
                    })]
                  })
                }), (0, jk.jsx)(QJ.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, jk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: Yk("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, jk.jsxs)("div", {
                    className: Hk()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Pk = bk.current) || void 0 === Pk ? void 0 : Pk.mobSettings.metaInfo)
                    }),
                    children: [(0, jk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, jk.jsx)(ak.b, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, jk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (Lk = bk.current) || void 0 === Lk ? void 0 : Lk.mobSettings.metaInfo) ? (0, jk.jsx)(Ek.c, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, Mm.F)(null === (ik = bk.current) || void 0 === ik ? void 0 : ik.mobSettings.tameInfo) && (0, jk.jsxs)(jk.Fragment, {
                  children: [(0, jk.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, jk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, jk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, jk.jsx)(dM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: cM.e.feedTextColours[cM.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, jk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, jk.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: bk.current.mobSettings.petInfo.superlikedFoodKnown ? (0, jk.jsx)(JM, {
                            food: bk.current.mobSettings.petInfo.superlikedFood
                          }) : (0, jk.jsx)(dM, {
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
                    }), (0, jk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, jk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, jk.jsx)(dM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: cM.e.feedTextColours[cM.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, jk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Ik = bk.current.mobSettings.tameInfo.likedFoods) || void 0 === Ik ? void 0 : Ik.filter((kk => !bk.current.mobSettings.petInfo.superlikedFoodKnown || kk !== bk.current.mobSettings.petInfo.superlikedFood)).map((kk => (0, jk.jsx)(JM, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, jk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, jk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, jk.jsx)(dM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: cM.e.feedTextColours[cM.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, jk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Tk = bk.current.mobSettings.tameInfo.neutralFoods) || void 0 === Tk ? void 0 : Tk.map((kk => (0, jk.jsx)(JM, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, jk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, jk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, jk.jsx)(dM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: cM.e.feedTextColours[cM.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, jk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (vk = bk.current.mobSettings.tameInfo.dislikedFoods) || void 0 === vk ? void 0 : vk.map((kk => (0, jk.jsx)(JM, {
                          food: kk
                        }, kk)))
                      })]
                    })]
                  }), bk.current.mobSettings.tameInfo.levelUpBonuses && (0, jk.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: cM.e.MAX_LEVEL + 1
                    }).map(((kk, mk) => {
                      const Gk = mk;
                      if (0 === Gk) return null;
                      const Qk = bk.current.mobSettings.tameInfo.levelUpBonuses[Gk],
                        hk = cM.e.getBonusDisplayInfo(Ok, bk.current.mobSettings, bk.current.mobType, Qk);
                      return (0, jk.jsxs)("div", {
                        className: Hk()("PetUIFeedDropContainer", {
                          Selected: Gk === cM.e.getFriendshipLevelInfo(bk.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, jk.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Gk
                          }).map(((kk, mk) => (0, jk.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, jk.jsx)(ak.b, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Gk}-${mk}`)))
                        }), (0, jk.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: hk && (0, jk.jsx)(dM, {
                            icon: hk.icon,
                            displayName: hk.displayName,
                            description: hk.description
                          })
                        })]
                      }, Gk)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      JM = (0, ck.memo)((function(kk) {
        let {
          food: mk,
          includeDescription: Gk = !1
        } = kk;
        const Qk = xM(),
          hk = Qk.getDefaultItemStat(mk, "displayName"),
          ck = Qk.getDefaultItemStat(mk, "description");
        return (0, jk.jsx)(dM, {
          icon: mk,
          displayName: hk,
          description: Gk ? ck : null
        })
      })),
      dM = (0, ck.memo)((function(kk) {
        let {
          icon: mk,
          displayName: Gk,
          description: Qk,
          tintColor: hk,
          className: ck = "PetUIFoodItem"
        } = kk;
        return (0, jk.jsx)(QJ.h, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, jk.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, jk.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, jk.jsx)(Zk.d, {
                text: Gk
              })
            }), Qk && (0, jk.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, jk.jsx)(Zk.d, {
                text: Qk
              })
            })]
          }),
          children: (0, jk.jsx)("div", {
            className: ck,
            children: (0, jk.jsx)(ak.b, {
              itemName: mk,
              amount: 1,
              tintColor: hk
            })
          })
        })
      }));
    var ZM = Gk(42487);

    function jM(kk) {
      return "inventory" === kk
    }

    function MM(kk) {
      return () => {
        Zm.f.toggleDialog(kk)
      }
    }

    function nM() {
      Zm.f.closeDialog()
    }
    const eM = {
        cantCrouchIfNotFullscreen: MM("cantCrouchIfNotFullscreen"),
        makeReport: MM("makeReport"),
        makeDiscordReport: MM("makeDiscordReport"),
        editBook: MM("editBook"),
        editNameTag: MM("editNameTag"),
        inventory: () => {
          if (!ek.gameBridge.latest("localPlayerAlive")) return void ek.gameBridge.send("closeChest", null);
          const kk = Zm.f.topDialog();
          "inventory" === (null === kk || void 0 === kk ? void 0 : kk.menu) && null === kk.opt || Zm.f.toggleDialog("inventory")
        },
        writeOnBoard: MM("writeOnBoard"),
        codeEditor: MM("codeEditor"),
        customLobbyBlockEditor: MM("customLobbyBlockEditor"),
        ironChestPasskeyInput: MM("ironChestPasskeyInput"),
        petUi: MM("petUi")
      },
      XM = (0, ck.memo)((function() {
        var kk, mk;
        const Gk = (0, Zm.q)(),
          Qk = null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.menu) && void 0 !== kk ? kk : null,
          hk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.opt) && void 0 !== mk ? mk : null,
          xk = (0, Ak.l)("fullInventory"),
          Hk = (0, Uk.j)();
        return (0, ck.useEffect)((() => Hk.whenShown((() => Zm.f.registerDialogGate((kk => ! function(kk, mk) {
          return kk && "ironChestPasskeyInput" === mk
        }(!ek.gameBridge.latest("localPlayerAlive"), kk)))))), [Hk]), (0, dk.h)("appManagerUpdated|menuStack", (kk => {
          const mk = (0, jm.D)(kk);
          null !== mk && (0, QQ.C)(QQ.h, {
            keepsMovement: jM(mk.menu)
          })
        })), (0, ck.useEffect)((() => {
          null === Qk && (0, QQ.y)(QQ.h)
        }), [Qk]), (0, Ak.e)("localPlayerAliveSet", (kk => {
          kk || function() {
            (0, Im.n)();
            const kk = Zm.f.topDialog();
            null !== kk && Tm.has(kk.menu) && Zm.f.closeDialog()
          }()
        })), (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)(gh.i, {
            show: "clientGame" === Qk
          }), (0, jk.jsx)(tj, {
            show: "cantCrouchIfNotFullscreen" === Qk,
            onOpen: eM.cantCrouchIfNotFullscreen,
            onClose: nM
          }), (0, jk.jsx)(Fj, {
            show: "makeReport" === Qk,
            onOpen: eM.makeReport,
            onClose: nM
          }), (0, jk.jsx)(mM, {
            show: "makeDiscordReport" === Qk,
            onOpen: eM.makeDiscordReport,
            onClose: nM
          }), (0, jk.jsx)(xd, {
            show: "editBook" === Qk,
            onOpen: eM.editBook,
            onClose: nM
          }), (0, jk.jsx)(md, {
            show: "editNameTag" === Qk,
            onOpen: eM.editNameTag,
            onClose: nM
          }), xk && (0, jk.jsx)(Kj, {
            show: "inventory" === Qk,
            onOpen: eM.inventory,
            onClose: nM,
            variation: "inventory" === Qk ? hk : null
          }), (0, jk.jsx)(aJ, {
            show: "inviteLink" === Qk,
            onClose: nM,
            option: "inviteLink" === Qk ? hk : null
          }), (0, jk.jsx)(yH, {
            show: "retentionFeatures" === Qk,
            onClose: nM
          }), (0, jk.jsx)(kd, {
            show: "writeOnBoard" === Qk,
            onOpen: eM.writeOnBoard,
            onClose: nM
          }), (0, jk.jsx)(ZM.CodeEditor, {
            show: "codeEditor" === Qk,
            onOpen: eM.codeEditor,
            onClose: nM,
            isLobbyCode: !1
          }), (0, jk.jsx)(QM, {
            show: "customLobbyBlockEditor" === Qk,
            onOpen: eM.customLobbyBlockEditor,
            onClose: nM
          }), (0, jk.jsx)(pd, {
            show: "ironChestPasskeyInput" === Qk,
            onOpen: eM.ironChestPasskeyInput,
            onClose: nM
          }), (0, jk.jsx)(HM, {
            togglePointerLock: !0,
            show: "petUi" === Qk,
            onOpen: eM.petUi,
            onClose: nM
          })]
        })
      }));
    var UM = Gk(39012),
      gM = Gk(5791);
    var lM = Gk(5828);

    function pM(kk, mk) {
      (0, ck.useLayoutEffect)((() => {
        let mk, Gk;
        const Qk = requestAnimationFrame((() => {
          Gk = setTimeout((() => {
            Gk = void 0;
            const Qk = kk();
            mk = "function" === typeof Qk ? Qk : void 0
          }), 0)
        }));
        return () => {
          var kk;
          cancelAnimationFrame(Qk), clearTimeout(Gk), null === (kk = mk) || void 0 === kk || kk()
        }
      }), mk)
    }

    function qM(kk, mk) {
      const Gk = Math.max(1, Math.round(kk));
      return {
        width: Math.max(1, Math.round(Gk * mk)),
        height: Gk,
        fontSizePx: Gk
      }
    }
    const CM = [5, 5, 5],
      oM = [7, 4, 4, 4];

    function RM(kk) {
      return kk.reduce(((kk, mk) => kk + mk), 0)
    }

    function PM(kk, mk, Gk, Qk, hk) {
      const ck = kk.getContext("2d");
      if (!ck) return null;
      const xk = mk.color,
        Hk = mk.fontWeight,
        Jk = mk.fontFamily;
      let dk = qM(parseFloat(mk.fontSize) * (window.devicePixelRatio || 1), Gk);
      const Zk = () => {
        kk.width = dk.width, kk.height = dk.height, ck.fillStyle = xk, ck.textAlign = "center", ck.textBaseline = "middle", ck.font = `${Hk} ${dk.fontSizePx}px ${Jk}`, Qk && (ck.strokeStyle = "black", ck.lineWidth = dk.fontSizePx / 6, ck.lineJoin = "round")
      };
      Zk();
      const jk = function(kk, mk) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Gk = new ResizeObserver((kk => {
            var Gk, Qk;
            const hk = kk[kk.length - 1],
              ck = null === (Gk = hk.devicePixelContentBoxSize) || void 0 === Gk || null === (Qk = Gk[0]) || void 0 === Qk ? void 0 : Qk.blockSize,
              xk = null !== ck && void 0 !== ck ? ck : hk.contentRect.height * (window.devicePixelRatio || 1);
            xk > 0 && mk(xk)
          })),
          Qk = () => {
            try {
              Gk.observe(kk, {
                box: "device-pixel-content-box"
              })
            } catch {
              Gk.observe(kk)
            }
          };
        Qk();
        let hk = null;
        const ck = () => {
            xk(), Gk.unobserve(kk), Qk()
          },
          xk = () => {
            var kk, mk;
            null === (kk = hk) || void 0 === kk || kk.removeEventListener("change", ck), hk = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (mk = hk) || void 0 === mk || mk.addEventListener("change", ck)
          };
        return xk(), () => {
          var kk;
          Gk.disconnect(), null === (kk = hk) || void 0 === kk || kk.removeEventListener("change", ck)
        }
      }(kk, (kk => {
        const mk = qM(kk, Gk);
        mk.width === dk.width && mk.height === dk.height && mk.fontSizePx === dk.fontSizePx || (dk = mk, Zk(), hk())
      }));
      return {
        ctx: ck,
        reset: Zk,
        fontSizePx: () => dk.fontSizePx,
        stop: jk
      }
    }

    function LM(kk) {
      var mk;
      null === (mk = kk.current) || void 0 === mk || mk.call(kk), kk.current = null
    }
    const iM = (0, ck.memo)((function(kk) {
      let {
        show: mk,
        asText: Gk,
        outlined: Qk = !1
      } = kk;
      const hk = (0, ck.useRef)(null),
        xk = (0, ck.useRef)(null),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null),
        dk = (0, ck.useRef)(null);
      (0, ck.useEffect)((() => () => {
        LM(dk)
      }), []);
      const Zk = (0, Uk.j)();
      return (0, ck.useEffect)((() => Zk.whenShown((() => {
        let kk = 0,
          mk = 0,
          Gk = performance.now(),
          Qk = 0;
        const hk = (0, Wx.S)((() => {
          var hk, ck, xk;
          kk++, mk++;
          const dk = performance.now();
          if (dk - Gk < 1e3) return;
          const Zk = Math.round(kk / (dk - Gk) * 1e3);
          if (Hk.current = Zk, null === (hk = Jk.current) || void 0 === hk || hk.call(Jk, Zk), kk = 0, Gk = dk, Zk >= 55) return void(Qk = 0);
          if (Qk += 1, Qk < 15) return;
          const jk = null !== (ck = Ck.j.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== ck ? ck : 0,
            [Mk, Xk] = Sh.c.get("minChunkAddDist");
          if (function(kk, mk) {
              const Gk = ek.gameBridge.lookup("pR", null);
              return null !== Gk && (Gk.horizontal > kk || Gk.vertical > mk)
            }(Mk, Xk) && (null !== (xk = Ck.j.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== xk ? xk : 0) + 432e5 < Date.now() && jk < 3) {
            Ck.j.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            aQ.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((kk => {
              "notificationTornDown" !== kk && (kk ? (ek.gameBridge.send("setChunkAddDistance", {
                horizontal: Mk,
                vertical: Xk
              }), Ck.j.setItem("chunkHorizAddDist", Mk), Ck.j.setItem("chunkVertAddDist", Xk), nk.l.Ij("updatedChunkLoadDist"), Ck.j.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Ck.j.setItem("decreaseLoadDistPromptDeniedCount", jk + 1))
            }))
          }
        }));
        let ck = performance.now();
        mk = 0;
        let xk = !document.hidden,
          dk = !1;

        function Zk() {
          const kk = performance.now() - ck,
            Gk = 1e3 * mk / kk;
          xk && !dk && gM.b.setFps(Gk), mk = 0, ck = performance.now()
        }
        let jk = setInterval(Zk, lM.e);

        function Mk() {
          mk = 0, ck = performance.now(), clearInterval(jk), jk = setInterval(Zk, lM.e)
        }

        function Xk() {
          const kk = xk;
          xk = !document.hidden, !kk && xk && Mk()
        }
        document.addEventListener("visibilitychange", Xk);
        const Uk = (0, nk.n)(vh.B, (kk => {
          const mk = dk;
          dk = (0, vh.G)(kk), mk && !dk && Mk()
        }));
        return () => {
          hk(), document.removeEventListener("visibilitychange", Xk), Uk(), clearInterval(jk)
        }
      }))), [Zk]), pM((() => {
        if (Gk) {
          LM(dk);
          const kk = document.createTextNode("");
          xk.current.appendChild(kk);
          const mk = function(kk) {
            return mk => {
              const Gk = mk.toString();
              kk.data !== Gk && (kk.data = Gk)
            }
          }(kk);
          return Jk.current = mk, null !== Hk.current && mk(Hk.current), () => {
            kk.remove(), Jk.current = null
          }
        }
        if (!mk || Jk.current) return;
        const kk = hk.current,
          ck = window.getComputedStyle(kk.parentElement),
          Zk = PM(kk, ck, 3, Qk, (() => {
            var kk;
            null !== Hk.current && (null === (kk = Jk.current) || void 0 === kk || kk.call(Jk, Hk.current))
          }));
        if (!Zk) return;
        LM(dk), dk.current = Zk.stop;
        const {
          ctx: jk,
          reset: Mk
        } = Zk, nk = (0, cG.isWebKit)(), ek = mk => {
          nk ? Mk() : jk.clearRect(0, 0, kk.width, kk.height), Qk && jk.strokeText(mk.toString(), kk.width / 2, kk.height / 2), jk.fillText(mk.toString(), kk.width / 2, kk.height / 2)
        };
        nk || kk.addEventListener("contextrestored", (() => {
          Mk(), null !== Hk.current && ek(Hk.current)
        })), Jk.current = ek, null !== Hk.current && ek(Hk.current)
      }), [mk, Gk, Qk]), (0, jk.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: mk ? "flex" : "none"
        },
        children: [(0, jk.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Gk && (0, jk.jsx)("span", {
          className: "FpsText",
          ref: xk
        }), !Gk && (0, jk.jsx)("canvas", {
          className: "FpsCanvas",
          ref: hk,
          width: 48,
          height: 16
        })]
      })
    }));

    function IM(kk) {
      return Math.sign(kk) * Math.round(100 * Math.abs(kk))
    }

    function TM(kk) {
      let {
        getCoordinates: mk,
        showChunkCoords: Gk,
        columns: Qk,
        outlined: hk
      } = kk;
      const xk = (0, ck.useRef)(null);
      return pM((() => {
        const kk = xk.current,
          ck = window.getComputedStyle(kk.parentElement);
        let Hk = !0,
          Jk = null;
        const dk = PM(kk, ck, RM(Qk), hk, (() => {
          var kk;
          Hk = !0, null === (kk = Jk) || void 0 === kk || kk()
        }));
        if (!dk) return;
        const {
          ctx: Zk,
          reset: jk
        } = dk;
        let Mk = 0,
          nk = 0,
          Xk = 0,
          Uk = 0,
          gk = 0,
          lk = 0;
        const pk = () => {
          Hk = !0
        };
        document.fonts.load(Zk.font).then(pk, pk);
        const qk = () => {
          jk(), pk()
        };
        kk.addEventListener("contextrestored", qk);
        const Ck = (0, cG.isWebKit)();
        let Rk = performance.now();
        const Pk = () => {
          var ck, xk, Jk, qk, Pk, Lk;
          const ik = performance.now();
          Ck && ik - Rk >= 1e3 && (Rk = ik, jk(), pk());
          const [Ik, Tk, vk] = mk(), Sk = IM(Ik), uk = IM(Tk), Dk = IM(vk);
          let ak = null;
          if (Gk) {
            const kk = ek.gameBridge.lookup("localPos", null);
            ak = (0, Mm.Q)(kk[0], kk[1], kk[2])
          }
          const wk = null !== (ck = null === (xk = ak) || void 0 === xk ? void 0 : xk[0]) && void 0 !== ck ? ck : 0,
            Ek = null !== (Jk = null === (qk = ak) || void 0 === qk ? void 0 : qk[1]) && void 0 !== Jk ? Jk : 0,
            Yk = null !== (Pk = null === (Lk = ak) || void 0 === Lk ? void 0 : Lk[2]) && void 0 !== Pk ? Pk : 0;
          if (!Hk && Sk === Mk && uk === nk && Dk === Xk && wk === Uk && Ek === gk && Yk === lk) return;
          Hk = !1, Mk = Sk, nk = uk, Xk = Dk, Uk = wk, gk = Ek, lk = Yk;
          const Ok = [(Sk / 100).toFixed(2), (uk / 100).toFixed(2), (Dk / 100).toFixed(2)];
          ak && Ok.unshift(`${wk} ${Ek} ${Yk}`), Zk.clearRect(0, 0, kk.width, kk.height);
          const Kk = kk.height / 2;
          let bk = 0;
          const tk = dk.fontSizePx();
          for (let kk = 0; kk < Ok.length; kk++) {
            const mk = tk * Qk[kk];
            hk && Zk.strokeText(Ok[kk], bk + mk / 2, Kk, mk), Zk.fillText(Ok[kk], bk + mk / 2, Kk, mk), bk += mk
          }
        };
        Jk = Pk;
        const Lk = (0, Wx.U)(Pk);
        return () => {
          Lk(), dk.stop(), kk.removeEventListener("contextrestored", qk)
        }
      }), [mk, Gk, Qk, hk]), (0, jk.jsx)("div", {
        className: "CoordinateUI",
        children: (0, jk.jsx)("canvas", {
          ref: xk,
          className: "CoordinateCanvas",
          width: 16 * RM(Qk),
          height: 16
        })
      })
    }
    const vM = (0, ck.memo)((function(kk) {
        let {
          outlined: mk = !1
        } = kk;
        const Gk = (0, ck.useCallback)((() => {
          const kk = ek.gameBridge.lookup("localPos", null);
          return [kk[0], kk[1], kk[2]]
        }), []);
        return (0, jk.jsx)(TM, {
          getCoordinates: Gk,
          showChunkCoords: !1,
          columns: CM,
          outlined: mk
        })
      })),
      SM = (0, ck.memo)((function(kk) {
        let {
          outlined: mk = !1
        } = kk;
        const Gk = (0, ck.useCallback)((() => {
          const kk = ek.gameBridge.lookup("localPos", null),
            mk = ld.f.Nj;
          let Gk = kk[0] % mk,
            Qk = kk[1] % mk,
            hk = kk[2] % mk;
          return Gk < 0 && (Gk += mk), Qk < 0 && (Qk += mk), hk < 0 && (hk += mk), [Gk, Qk, hk]
        }), []);
        return (0, jk.jsx)(TM, {
          getCoordinates: Gk,
          showChunkCoords: !0,
          columns: oM,
          outlined: mk
        })
      }));
    var uM = Gk(2839),
      DM = Gk(1919);
    const aM = (0, ck.memo)((function() {
      const kk = (0, qk.g)("maxAuraLevel");
      return 0 === kk ? null : (0, jk.jsx)(wM, {
        maxLevel: kk
      })
    }));

    function wM(kk) {
      let {
        maxLevel: mk
      } = kk;
      const Gk = (0, qk.g)("auraPerLevel"),
        Qk = (0, ck.useRef)(Gk);
      Qk.current = Gk;
      const [hk, xk] = (0, ck.useState)((() => {
        var kk;
        return null !== (kk = ek.gameBridge.latest("aura")) && void 0 !== kk ? kk : void 0
      })), [Hk, Jk] = (0, ck.useState)((() => Rd(hk, Gk, mk))), [dk, Zk] = (0, ck.useReducer)((kk => kk + 1), 0), Mk = (0, ck.useRef)(null), nk = (0, ck.useRef)([]), Xk = (0, ck.useRef)({
        width: 0,
        level: 0
      }), Uk = (0, ck.useRef)(null), gk = (0, ck.useRef)(null), lk = (0, ck.useRef)(!1);

      function pk() {
        clearTimeout(gk.current), clearTimeout(Uk.current), gk.current = null, Uk.current = null, nk.current = [], Xk.current = {
          width: 0,
          level: 0
        }, lk.current = !0, xk(void 0), Jk(0)
      }

      function Ck(kk) {
        gk.current && clearTimeout(gk.current), gk.current = setTimeout((() => {
          const Gk = lk.current ? void 0 : hk;
          lk.current = !1;
          const ck = Qk.current,
            Hk = od(kk, ck);
          if (null === Hk) return gk.current = null, void xk(kk);
          const Jk = Math.floor(Gk / ck),
            dk = Rd(kk, ck, mk);
          kk > Gk && jd.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Hk > Jk ? (Hk % 5 === 0 && jd.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Zk(), nk.current.push({
            width: 100,
            level: Jk
          })) : Hk < Jk && nk.current.push({
            width: 0,
            level: Jk
          }), kk === Gk && Hk === Jk || nk.current.push({
            width: dk,
            level: Hk
          }), xk(kk), Pk()
        }), 50)
      }(0, ck.useEffect)((() => () => {
        Lk(), clearTimeout(gk.current), gk.current = null
      }), []), (0, Ak.e)("aura", (kk => {
        null !== kk ? Ck(kk) : pk()
      }));
      const Rk = (0, ck.useRef)(Ck);

      function Pk() {
        if (null !== Uk.current) return;
        if (0 === nk.current.length) return;
        const {
          width: kk,
          level: mk
        } = nk.current.shift();
        let Gk;
        if (mk !== Xk.current.level && mk > Xk.current.level !== kk > Xk.current.width) {
          const Qk = mk > Xk.current.level;
          Gk = Qk ? kk : 100 - kk, Mk.current.style.transition = "none", Mk.current.style.width = Qk ? "0%" : "100%", Mk.current.offsetWidth
        } else Gk = Math.abs(kk - Xk.current.width);
        const Qk = 100 * Gk / 20;
        Mk.current.style.transition = `width ${Qk}ms linear`, Jk(kk), Xk.current = {
          width: kk,
          level: mk
        }, nk.current.length > 0 && (Uk.current = setTimeout((() => {
          Uk.current = null, Pk()
        }), Qk))
      }

      function Lk() {
        clearTimeout(Uk.current), Uk.current = null, nk.current = []
      }
      Rk.current = Ck, (0, ck.useEffect)((() => (0, sc.m)((() => {
        pk();
        const kk = ek.gameBridge.latest("aura");
        null !== kk && Rk.current(kk)
      }))), []);
      const ik = od(hk, Gk),
        Tk = null !== ik;
      return (0, ck.useLayoutEffect)((() => {
        if (Lk(), !Tk) return;
        const kk = Rd(hk, Gk, mk);
        Xk.current = {
          width: kk,
          level: ik
        }, Jk(kk)
      }), [Tk]), (0, Ik.g)(), Tk ? (0, jk.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, jk.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, jk.jsx)(DM.c, {
            showSignal: dk,
            particleElement: (0, jk.jsx)("img", {
              src: (0, AJ.e)("glint"),
              alt: ""
            })
          }), (0, jk.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, AJ.e)("glint"),
            alt: "aura"
          }), (0, jk.jsx)("div", {
            className: "AuraBarLabelText",
            children: ik
          })]
        }), (0, jk.jsx)(Ph.c, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, jk.jsx)("div", {
            ref: Mk,
            className: "AuraBarBackground",
            style: {
              width: `${Hk}%`
            }
          })
        })]
      }) : null
    }
    var EM = Gk(5403);

    function YM(kk) {
      kk.timed && (kk.endedAnimation = kk.timed.animation, kk.timed = null)
    }
    const OM = (0, ck.memo)((function() {
      const kk = (0, ck.useRef)(null),
        mk = (0, ck.useRef)(null),
        Gk = (0, ck.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, dk.h)("middleScreenBarInitiate", (kk => {
        var Qk;
        let {
          duration: hk,
          IQ: ck,
          horizBarRemOffset: xk
        } = kk;
        const Hk = Gk.current;
        YM(Hk);
        const Jk = mk.current;
        if (!(hk >= 0) || !Jk) return;
        null === (Qk = Hk.endedAnimation) || void 0 === Qk || Qk.cancel(), Hk.endedAnimation = null;
        const dk = Jk.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: hk,
          fill: "forwards"
        });
        Hk.timed = {
          IQ: ck,
          horizBarRemOffset: xk,
          animation: dk
        }
      })), (0, dk.h)("middleScreenBarRemove", (() => {
        YM(Gk.current)
      })), (0, ck.useEffect)((() => {
        const Qk = Gk.current;
        let hk = Number.NaN,
          ck = Number.NaN,
          xk = Number.NaN;
        return (0, Wx.Q)((() => {
          var Gk, Hk, Jk, dk;
          const Zk = kk.current,
            jk = mk.current;
          if (!Zk || !jk) return;
          null !== (Gk = Qk.timed) && void 0 !== Gk && Gk.IQ && "finished" === Qk.timed.animation.playState && YM(Qk), null === (Hk = Qk.endedAnimation) || void 0 === Hk || Hk.cancel(), Qk.endedAnimation = null;
          let Mk = Qk.timed ? 1 : 0;
          if (!Qk.timed) {
            const kk = ek.gameBridge.lookup("momentumFrac", null);
            Mk = kk > 0 ? 1 : 0, kk !== xk && (xk = kk, jk.style.transform = `scaleX(${kk})`)
          }
          const nk = null !== (Jk = null === (dk = Qk.timed) || void 0 === dk ? void 0 : dk.horizBarRemOffset) && void 0 !== Jk ? Jk : 0;
          nk === hk && Mk === ck || (hk = nk, ck = Mk, Zk.style.transform = `translateX(calc(-50% + ${nk}rem)) scaleX(${Mk})`)
        }))
      }), []), (0, jk.jsx)("div", {
        className: "MiddleScreenBar",
        ref: kk,
        children: (0, jk.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: mk
        })
      })
    }));
    var KM = Gk(7299),
      bM = Gk(5748);

    function tM() {
      const {
        t: kk
      } = (0, Rk.F)(), mk = (0, dk.k)("serverUpdating", null), Gk = (0, bM.e)(250, null !== mk);
      return null === mk || Gk - mk > 3e4 ? null : (0, jk.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, jk.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: kk("updateWaiting:updatingIn", {
            countdown: (0, KM.k)(mk - Gk)
          })
        }), (0, jk.jsx)("div", {
          children: kk("updateWaiting:bringYouBack")
        })]
      })
    }
    var BM = Gk(42641),
      NM = Gk(2571),
      WM = Gk(2556);
    const VM = [{
        translationKey: "general:interact"
      }],
      zM = (0, ck.memo)((function() {
        var kk;
        const mk = (0, qk.g)("crosshairText"),
          {
            interactPrompt: Gk,
            blockText: Qk,
            neededTool: hk
          } = (0, Ak.l)("crosshairTarget"),
          {
            isTouchScreen: xk
          } = (0, pk.o)(["isTouchScreen"]),
          Hk = (0, fk.s)(),
          Jk = (0, NM.d)("alt-fire");
        (0, ck.useEffect)((() => {
          ek.gameBridge.send("setCrosshairInteractPrompt", !xk || Hk ? "key" : "touch")
        }), [xk, Hk]);
        const [Mk, nk] = (0, ck.useReducer)((kk => kk + 1), 0);
        (0, dk.h)("customBindingsChanged", nk);
        const Xk = null !== Gk && (Hk && null !== Jk || !xk && null !== (0, zJ.s)("alt-fire"));
        let Uk = null;
        null !== Qk ? Uk = Qk : null !== mk && "" !== mk ? Uk = mk : null !== hk && (Uk = [{
          icon: hk,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const gk = (0, ck.useRef)(null),
          lk = JSON.stringify(Xk ? null !== (kk = Gk.label) && void 0 !== kk ? kk : VM : Uk);
        var Ck;
        return (0, Hh.g)(Xk || !!Uk, gk, lk), Xk ? (0, jk.jsxs)("div", {
          ref: gk,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, jk.jsx)(WM.c, {
            noaAction: "alt-fire"
          }), (0, jk.jsx)(Zk.d, {
            text: null !== (Ck = Gk.label) && void 0 !== Ck ? Ck : VM
          })]
        }) : Uk ? (0, jk.jsx)("div", {
          ref: gk,
          className: "CrosshairText SmallTextBold",
          children: (0, jk.jsx)(Zk.d, {
            text: Uk
          })
        }) : null
      }));
    var AM = Gk(5408);
    const yM = (0, ck.memo)((function() {
      var kk;
      const {
        interactPrompt: mk
      } = (0, Ak.l)("crosshairTarget"), {
        menuStack: Gk
      } = (0, pk.o)(["menuStack"]), Qk = (0, dk.k)("aimingOverlay", "none"), hk = (0, Sm.i)(), ck = (0, AM.e)();
      return null === mk || Gk.length > 0 || "sniper" === Qk || hk || ck ? null : (0, jk.jsx)(FM, {
        label: null !== (kk = mk.label) && void 0 !== kk ? kk : VM
      })
    }));

    function FM(kk) {
      let {
        label: mk
      } = kk;
      const Gk = (0, CQ.t)(bG.e.Interact, !1);
      return (0, ck.useEffect)((() => (nk.l.Ij(Um.n), () => {
        nk.l.Ij(Um.n)
      })), []), (0, jk.jsx)("div", {
        ref: Gk,
        className: "TouchInteractHit",
        children: (0, jk.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, jk.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, jk.jsx)(Ek.c, {
              name: "hand-back-point-up"
            })
          }), (0, jk.jsx)(Zk.d, {
            text: mk
          })]
        })
      })
    }
    var fM = Gk(39014),
      rM = Gk(2316),
      sM = Gk(39021);
    const kn = "ScreenshotMode";
    let mn = [];
    const Gn = new Set;

    function Qn(kk) {
      mn = kk;
      for (const mk of Gn) mk(kk)
    }
    const hn = (0, ck.memo)((function() {
      const {
        screenshotMode: kk,
        isTouchScreen: mk,
        menuStack: Gk
      } = (0, pk.o)(["screenshotMode", "isTouchScreen", "menuStack"]), Qk = Gk.length > 0, hk = (0, Ak.l)("localPlayerAlive");
      return (0, ck.useEffect)((() => {
        !kk || !Qk && mk && hk || (0, fM.i)()
      }), [kk, Qk, mk, hk]), (0, ck.useEffect)((() => fM.i), []), (0, ck.useEffect)((() => {
        if (kk) return document.documentElement.classList.add(kn), (0, tG.j)(OG.z.ScreenshotMode, OG.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(kn), (0, tG.j)(OG.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [kk]), kk ? (0, vG.createPortal)((0, jk.jsx)(cn, {}), document.body) : null
    }));

    function cn() {
      const {
        t: kk
      } = (0, Rk.F)(), [mk, Gk] = (0, ck.useState)(!1), [Qk, hk] = (0, ck.useState)(0), [xk, Hk] = (0, ck.useState)(null), Jk = function() {
        const [kk, mk] = (0, ck.useState)(mn);
        return (0, ck.useEffect)((() => (Gn.add(mk), mk(mn), () => {
          Gn.delete(mk)
        })), []), kk
      }(), dk = (0, ck.useRef)(), Zk = (0, ck.useRef)(!1);
      (0, ck.useEffect)((() => () => {
        clearTimeout(dk.current)
      }), []);
      const Mk = kk => {
          clearTimeout(dk.current), Hk(kk), kk && (dk.current = setTimeout((() => {
            Hk(null)
          }), 2e3))
        },
        nk = (mk, Gk) => {
          switch (mk) {
            case "saved":
              Mk(kk("screenshotMode:saved"));
              break;
            case "denied":
              Mk(kk("screenshotMode:denied"));
              break;
            case "needsTap":
              mn.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), Mk(kk("screenshotMode:saveWaitingFirst"))) : Qn([...mn, Gk])
          }
        },
        ek = mk => {
          console.error("Screenshot mode: the photo wasn't saved", mk), Mk(kk(mk instanceof fM.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, jk.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, jk.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, jk.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), Qk > 0 && (0, jk.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, Qk), (0, jk.jsx)(Ph.c, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": kk("screenshotMode:back"),
          onClick: fM.i,
          children: (0, jk.jsx)(Ek.c, {
            name: "arrow-left"
          })
        }), (0, jk.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": kk("screenshotMode:takePhoto"),
          "aria-busy": mk,
          onClick: () => {
            (async () => {
              if (!mk) {
                Gk(!0), Mk(null);
                try {
                  const kk = await (0, fM.m)();
                  hk((kk => kk + 1)), nk(await (0, sM.f)(kk), kk)
                } catch (kk) {
                  ek(kk)
                } finally {
                  Gk(!1)
                }
              }
            })()
          },
          children: (0, jk.jsx)(Ek.c, {
            name: "camera-alt"
          })
        }), null !== xk ? (0, jk.jsx)(Ph.c, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: xk
        }) : Jk.length > 0 && (0, jk.jsxs)(Ph.c, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Zk.current) return;
            Zk.current = !0;
            const [kk] = mn;
            Qn(mn.slice(1));
            const mk = mk => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", mk), (0, rM.c)(kk, kk.name), nk("saved", kk)
            };
            (0, sM.g)(kk).then((Gk => {
              "needsTap" === Gk ? mk(Gk) : nk(Gk, kk)
            }), mk).catch(ek).finally((() => {
              Zk.current = !1
            }))
          },
          children: [(0, jk.jsx)(Ek.c, {
            name: "image"
          }), kk("screenshotMode:savePhoto"), Jk.length > 1 && ` (${Jk.length})`]
        })]
      })
    }
    var xn = Gk(7758),
      Hn = Gk(7829);
    const Jn = (0, ck.forwardRef)((function(kk, mk) {
        let {
          text: Gk,
          className: Qk,
          children: hk
        } = kk;
        return Gk.hasText ? (0, jk.jsx)("div", {
          ref: mk,
          className: Hk()("HudTextPanel", Qk, {
            NoBackground: !Gk.showBackground
          }),
          children: null !== hk && void 0 !== hk ? hk : (0, jk.jsx)(Zk.d, {
            text: Gk.content
          })
        }) : null
      })),
      dn = (0, ck.memo)((function() {
        const kk = (0, qk.p)("middleTextTop"),
          [mk, Gk] = (0, ck.useState)(null),
          Qk = (0, Hx.N)(mk);
        return kk.hasText ? (0, jk.jsx)("div", {
          className: Hk()("MiddleTextTopContainer", {
            MiddleTextTopBelow: Qk
          }),
          children: (0, jk.jsx)(Jn, {
            ref: Gk,
            className: "MiddleTextTop",
            text: kk
          })
        }) : null
      }));
    var Zn = Gk(757),
      jn = Gk(7043);
    const Mn = (0, ck.memo)((function() {
      const {
        t: kk
      } = (0, Rk.F)(), [mk, Gk] = (0, ck.useState)(!1), Qk = (0, ck.useRef)(!1), hk = function(kk) {
        let {
          gameNameWithVariation: mk,
          lobbyName: Gk
        } = kk;
        if ((0, Zn.j)(mk)) return "customGame";
        if ((0, pJ.r)(Gk)) return "lobby";
        return null
      }((0, Ak.l)("connectedGame"));
      if (!hk || mk) return null;
      const xk = jn.b[hk];
      return (0, jk.jsx)(QJ.h, {
        tooltipInner: (0, jk.jsx)("div", {
          children: kk(xk.reportButtonTooltip)
        }),
        children: (0, jk.jsx)("div", {
          children: (0, jk.jsx)(ih.Z, {
            onClick: () => {
              Qk.current || (Qk.current = !0, (0, jn.c)(xk).then((kk => {
                null !== kk && void 0 !== kk && kk.selectedPolicyId && (ek.gameBridge.send("reportLobbyOrGame", {
                  target: hk,
                  policy: kk.selectedPolicyId,
                  details: kk.fH
                }), Gk(!0))
              })).finally((() => {
                Qk.current = !1
              })))
            }
          })
        })
      })
    }));
    var nn = Gk(39193);
    const en = (0, ck.memo)((function(kk) {
      let {
        logoFace: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        userContext: Qk,
        isUserContextUpdating: hk
      } = (0, Nh.b)(), {
        lobbyName: xk,
        shownLobbyName: Hk
      } = (0, Ak.l)("connectedGame"), Jk = (0, nn.c)(), [dk, Zk] = (0, ck.useState)(null);
      return (0, ck.useEffect)((() => {
        hk || JH.b.getFavouriteLobbies(Qk).then((kk => {
          console.log("Got favourite lobbies", kk), Zk(kk)
        }))
      }), [hk, Qk]), (0, jk.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, jk.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: kk => {
            kk.stopPropagation(), kk.preventDefault()
          },
          onClick: () => {
            Zm.f.toggleFromKey(jm.z)
          },
          children: [mk && (0, jk.jsx)(WH.b, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, jk.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, jk.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Jk && (0, jk.jsx)(WH.b, {}), Jk]
        }), (0, jk.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, jk.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: Hk
        }), (0, pJ.r)(xk) && (0, jk.jsx)(QJ.h, {
          tooltipInner: (0, jk.jsx)("div", {
            children: Gk(null !== dk && dk.includes(xk) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, jk.jsx)("div", {
            children: (0, jk.jsx)(ih.w, {
              isLiked: null !== dk && dk.includes(xk),
              onClick: () => {
                try {
                  if (!dk) return;
                  dk.includes(xk) ? (JH.b.unfavouriteLobby(Qk, xk).catch((kk => {
                    console.error("Failed to favourite lobby", kk)
                  })), Zk(dk.filter((kk => kk !== xk)))) : (JH.b.favouriteLobby(Qk, xk).catch((kk => {
                    console.error("Failed to favourite lobby", kk)
                  })), Zk([...dk, xk]))
                } catch (kk) {
                  console.error("Failed to like lobby", kk)
                }
              },
              isLoading: null === dk
            })
          })
        }), (0, jk.jsx)(Mn, {})]
      })
    }));
    var Xn = Gk(4555),
      Un = Gk(4232);

    function gn(kk) {
      let {
        hudId: mk,
        glyph: Gk,
        name: Qk,
        noaAction: hk,
        analyticsClick: ck,
        onClick: xk,
        touchPressOn: Jk = "pointerup",
        cameraKeeper: dk = !1,
        children: Zk
      } = kk;
      const {
        isTouchScreen: Mk
      } = (0, pk.o)(["isTouchScreen"]);
      return (0, jk.jsxs)(ih.ab, {
        className: Hk()("LeftMenuButton", null !== mk && Um.k[mk]),
        title: Qk,
        analyticsClick: ck,
        showPress: !0,
        touchPressOn: Jk,
        cameraKeeper: dk && Mk,
        focusOnClick: !1,
        onClick: xk,
        children: [Gk, (0, jk.jsx)("span", {
          className: "VisuallyHidden",
          children: Qk
        }), Zk && (0, jk.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: Zk
        }), null !== hk && !Mk && (0, jk.jsx)(WM.c, {
          className: "LeftMenuButtonKey",
          noaAction: hk,
          padHidesKey: !0
        })]
      })
    }
    const pn = (0, ck.memo)((function(kk) {
        let {
          showChat: mk
        } = kk;
        const {
          isTouchScreen: Gk
        } = (0, pk.o)(["isTouchScreen"]), Qk = (0, Zm.j)(), hk = (0, um.b)(), xk = (0, Un.l)(), {
          t: Jk
        } = (0, Rk.F)(), dk = (0, mH.s)((0, dQ.h)().hudElements, !0).join(), Zk = ((0, jm.l)(Qk) || !(0, jm.e)(Qk)) && !(Gk && hk), Mk = (0, ck.useRef)(!1);
        return (0, ck.useLayoutEffect)((() => {
          if (Gk && "" !== dk) return nk.l.Ij(Um.n), () => {
            nk.l.Ij(Um.n)
          }
        }), [Gk, dk, Zk, mk]), Zk ? (0, jk.jsxs)("div", {
          className: Hk()("LeftMenuButtons", {
            Fill: !Gk
          }),
          "data-holds-camera-keeper": Gk ? "" : void 0,
          onPointerDownCapture: () => {
            Mk.current = (0, LG.e)()
          },
          children: [(0, jk.jsx)(gn, {
            hudId: "settings",
            glyph: (0, jk.jsx)(WH.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }),
            name: Jk("general:menu"),
            noaAction: "OpenSettings",
            cameraKeeper: !0,
            onClick: () => {
              Zm.f.toggleFromKey(jm.z)
            }
          }), Gk && mk && (0, jk.jsx)(gn, {
            hudId: "menuChat",
            glyph: (0, jk.jsx)(Ek.c, {
              name: "comment-dots"
            }),
            name: Jk("general:chat"),
            noaAction: null,
            onClick: () => {
              Mk.current || (0, LG.m)()
            }
          }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(gn, {
            hudId: "social",
            glyph: (0, jk.jsx)(Ek.c, {
              name: "user-group"
            }),
            name: Jk("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Zm.f.openPage(Vk.p.SOCIAL)
            },
            children: (0, jk.jsx)(Xn.d, {})
          }), (0, jk.jsx)(gn, {
            hudId: "perspective",
            glyph: (0, jk.jsx)(Ek.c, {
              name: "video"
            }),
            name: Jk("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: kk => {
              (0, KG.c)(OG.w.Pov, kk.nativeEvent)
            }
          }), (0, jk.jsx)(gn, {
            hudId: "emotes",
            glyph: (0, jk.jsx)(Ek.c, {
              name: Un.f.icon
            }),
            name: Jk("general:emotes"),
            noaAction: Un.f.noaAction,
            onClick: Un.f.open
          }), !Gk && xk.map((kk => (0, jk.jsx)(gn, {
            hudId: null,
            glyph: (0, jk.jsx)(Ek.c, {
              name: kk.icon
            }),
            name: Jk("general:invite"),
            noaAction: kk.noaAction,
            onClick: kk.open
          }, kk.id)))]
        }) : null
      })),
      qn = (0, ck.memo)((function() {
        const kk = (0, qk.e)();
        return (0, jk.jsx)(jk.Fragment, {
          children: kk.map(((kk, mk) => (0, jk.jsx)(Jn, {
            className: "HeaderChip",
            text: kk
          }, mk)))
        })
      }));
    var Cn = Gk(39025);
    const Rn = (0, ck.memo)((function(kk) {
      let {
        position: mk
      } = kk;
      return (0, uG.e)("experimentalNewHud") ? (0, jk.jsx)(Pn, {
        position: mk
      }) : null
    }));

    function Pn(kk) {
      let {
        position: mk
      } = kk;
      const {
        clientEscMenuOptions: Gk,
        sessionReplayRecording: Qk,
        isTouchScreen: hk
      } = (0, pk.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), ck = (0, qk.n)("hideCoordinates"), {
        t: xk
      } = (0, Rk.F)();
      return (0, Cn.h)(Gk, hk) !== mk ? null : (0, jk.jsxs)("div", {
        className: Hk()("HudInfo", {
          TopLeft: "topLeft" === mk,
          TopRight: "topRight" === mk,
          BottomLeft: "bottomLeft" === mk,
          Hotbar: "hotbar" === mk,
          Touch: hk
        }),
        children: [(0, jk.jsx)("div", {
          className: Hk()("HudInfoSegment", {
            Hidden: !Gk.showFPS
          }),
          children: (0, jk.jsx)(iM, {
            show: Gk.showFPS,
            asText: Qk,
            outlined: !0
          })
        }), !ck && Gk.showCoordinates && (0, jk.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": xk("hudInfo:worldPosition"),
          children: [(0, jk.jsx)(Ek.c, {
            name: "globe"
          }), (0, jk.jsx)(vM, {
            outlined: !0
          })]
        }), !ck && Gk.showChunkCoordinates && (0, jk.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": xk("hudInfo:chunk"),
          children: [(0, jk.jsx)(Ek.c, {
            name: "grid-2"
          }), (0, jk.jsx)(SM, {
            outlined: !0
          })]
        }), (0, jk.jsx)("div", {
          className: "HudInfoChips",
          children: (0, jk.jsx)(qn, {})
        })]
      })
    }
    const Ln = (0, ck.memo)((function(kk) {
      let {
        showChat: mk
      } = kk;
      const {
        isTouchScreen: Gk
      } = (0, pk.o)(["isTouchScreen"]), Qk = (0, ck.useRef)(null), hk = (0, ck.useRef)(null), xk = (0, ck.useRef)(null);
      return (0, ck.useLayoutEffect)((() => {
        const kk = (0, Hx.S)(Qk.current, document.documentElement, Hx.j),
          mk = (0, Hx.S)(hk.current, xk.current, "--chat-column-height");
        return () => {
          kk(), mk()
        }
      }), []), (0, jk.jsxs)(jk.Fragment, {
        children: [(0, jk.jsxs)("div", {
          className: Hx.s,
          ref: Qk,
          "data-holds-camera-keeper": Gk ? "" : void 0,
          children: [(0, jk.jsx)(en, {
            logoFace: !1
          }), (0, jk.jsx)(pn, {
            showChat: mk
          })]
        }), (0, jk.jsx)("div", {
          className: "TopLeftElements",
          ref: hk,
          "data-holds-camera-keeper": "",
          children: (0, jk.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: mk && (0, jk.jsx)(EG, {})
          })
        }), (0, jk.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: xk,
          children: (0, jk.jsx)(Rn, {
            position: "topLeft"
          })
        })]
      })
    }));
    var In = Gk(12857),
      Tn = Gk(42671),
      vn = Gk(10185),
      Sn = Gk(42677),
      un = Gk(39098),
      Dn = Gk(3922),
      an = Gk(3398),
      wn = Gk(3436),
      En = Gk.n(wn);
    const Yn = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      On = "EV_boolean",
      Kn = "EV_double",
      bn = "EV_string",
      tn = "EV_doubleArr",
      Bn = "EV_armour",
      Nn = "EV_other",
      Wn = "EV_cosmetics",
      Vn = "OEV_boolean",
      zn = "OEV_int",
      An = "OEV_double",
      yn = "OEV_string",
      Fn = "OEV_stringArr",
      fn = "OEV_meshScaling",
      rn = "IV_int",
      sn = "IV_string",
      ke = "IV_doubleArr",
      me = "IV_double",
      Ge = "HV_int",
      Qe = "HV_slots",
      he = "EnvV_string",
      ce = "EnvV_double",
      xe = "EnvV_doubleArr",
      He = "EnvV_boolean",
      Je = {
        type: bn,
        name: bn,
        position: tn,
        rotation: tn,
        scale: Kn,
        speed: Kn,
        jumping: On,
        crouching: On,
        cameraPitch: Kn,
        armSwinging: On,
        heldItemName: bn,
        heldItemEnchantmentTier: bn,
        pose: bn,
        followingEId: bn,
        ridingVehicleEId: bn,
        leaderboardTop: bn,
        meshKind: bn,
        meshOpts: bn,
        followingOffset: tn,
        shouldMatchFollowingEntityRotation: On,
        meshOffset: tn,
        baseRenderHeading: Kn,
        armour: Bn,
        iM: Nn,
        playerCustomisations: Wn,
        variation: bn,
        metaInfo: bn,
        soundName: bn,
        volume: Kn,
        refDistance: Kn,
        maxHearDist: Kn,
        rate: Kn,
        aiState: bn,
        meshAttachments: bn,
        meshParticleSystems: bn,
        breaking: bn
      },
      de = {
        opacity: An,
        zIndex: zn,
        overlayColour: yn,
        canSee: Vn,
        meshScaling: fn,
        nameTagInfo: yn,
        multilineTextBox: yn,
        hasPriorityNametag: Vn,
        ranks: Fn,
        nameColour: yn,
        _isAlive: Vn,
        _invisibleEffect: Vn,
        _invincible: Vn,
        killfeedColour: yn,
        hideNameSeed: zn,
        _glowingEffect: Vn,
        lockHeadToBody: Vn
      },
      Ze = {
        itemName: sn,
        amount: rn,
        position: ke,
        size: me,
        attributes: sn
      },
      je = {
        skyBox: he,
        fogColourOverride: he,
        fogChunkDistanceOverride: ce,
        cameraTint: xe,
        fogOnSkybox: He,
        fogBlockDistanceOverride: ce
      },
      Me = {
        type: "array",
        items: "double"
      },
      ne = {
        type: "array",
        items: "int"
      },
      ee = {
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
      Xe = {
        type: "map",
        values: Me
      };

    function Ue(kk, mk) {
      return {
        type: "record",
        name: kk,
        fields: [{
          name: "x",
          type: mk
        }]
      }
    }
    const ge = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ue(Vn, "boolean"), Ue(zn, "int"), Ue(An, "double"), Ue(yn, "string"), Ue(Fn, {
              type: "array",
              items: "string"
            }), Ue(fn, Xe)]
          }]
        }
      },
      le = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ue(On, "boolean"), Ue(Kn, "double"), Ue(bn, "string"), Ue(tn, Me), Ue(Bn, ee), Ue(Nn, ge), Ue(Wn, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      pe = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ue(rn, "int"), Ue(sn, "string"), Ue(me, "double"), Ue(ke, Me)]
          }]
        }
      },
      qe = {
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
      Ce = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Ue(Ge, "int"), Ue(Qe, qe)]
        }]
      },
      oe = {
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
      Re = {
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
      Pe = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ue(he, "string"), Ue(ce, "double"), Ue(xe, Me), Ue(He, "boolean")]
          }]
        }
      },
      Le = [{
        name: "IM",
        type: "record",
        fields: [{
          name: "pos",
          type: ne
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
          type: ne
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
      ie = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "uk",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "wk",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Ek",
              type: ["null", "string", Me],
              default: null
            }, {
              name: "Yk",
              type: ["null", "double"],
              default: null
            }, {
              name: "Ok",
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
          name: "vc",
          type: "string"
        }, {
          name: "Sc",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "uc",
          type: "double"
        }, {
          name: "Dc",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "lc",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Me
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Lk",
          type: "string"
        }, {
          name: "Rk",
          type: ["null", "double"],
          default: null
        }, {
          name: "Pk",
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
          name: "oc",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Rc",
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
      Ie = [{
        name: "position",
        type: Me
      }, {
        name: "direction",
        type: Me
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

    function Te() {
      const kk = [{
        name: "entities",
        type: {
          type: "map",
          values: le
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: pe
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Ie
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
              items: Ce
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", oe],
        default: null
      }];
      return kk.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Lk",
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
      }), kk.push({
        name: "uiElements",
        type: Re
      }, {
        name: "environment",
        type: Pe
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: Le
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: ie
        }
      }), kk
    }
    const ve = {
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
                name: "kM",
                type: "int"
              }, {
                name: "position",
                type: Me
              }, {
                name: "direction",
                type: Me
              }, {
                name: "easing",
                type: Me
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
    let Se;

    function ue(kk) {
      if (9 === kk) return Se ??= (mk = [{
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
            name: "TM",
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
              type: ne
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
            fields: Te()
          }
        }
      }, ve], En().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: mk
      }, {
        Oj: Object.create(null)
      })), Se;
      var mk
    }
    var De = Gk(42682);
    let ae, we, Ee, Ye;
    const Oe = 12;
    var Ke, be;
    const te = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, null, 16, 116, 4, 117, 118, !0, 15, 113, 2, !1, 10, 5, 11, 9, 127, 128];

    function Be(kk) {
      return typeof VX !== te[5] && VX ? (new VX).decode(new zX(kk)) : typeof AX !== te[5] && AX ? AX.from(kk).toString("utf-8") : fX(kk)
    }

    function Ne() {}

    function We() {
      We = function() {}
    }
    var Ve, ze;
    We(Ke = {}, be = ['[$B48i3;~6TTlTwLObx{VYQq`O8x3>RYG$"W"XAk8u]^R(:.w^,M,Sps', '%2M@lPFk!OG|kh:|Eb#eC"d;y=Ox~]h@L6}ybmies?o[,T[z]ps', "y$2aKf%jyG", "{B<Wzh6[S$~x#3.@CtIv/Y_", "/TAfLfS]bzVCNib=<6~yGh^FUFWx6A", '^2nx%Utj6O<K_oN{"??9VppJs=+ex>+}Wh0WwO#q(zi|]}@(1#KM0|B[.]y', 'Gy>x1i1sSc,Tg$`|N~_l9Ou<ScyW?("(Ho:C*Krl/mfJ@/O;:.Z4W|eaER', ".?YKM84jiF24!M", "p:`S5/Reuz$P3}Ak", 'xOHEwf:i.]mc6A{i#BN9"|(zM', 'ym^WF8a7y2bI_$6=mQ]q}YDkC*hvb{cYelFlGf)Ng${E">h(x77R}h_', "gl)1(xKe<~sg1kwL60l4=Xv75G*(;Z", "]|[W(d(zX2WN{Q5+Bb)uh0vNo2*(c^Fa<;avEfBgL]=[JYia/_", "F>he`OZaZ?YE[ikvht(E/0,[rzp^t({J2joyL", "Ey*PJglE|mCJU~CQO;6?ybmjjIGoko_a^$*aA>%k@7TxoQ%=l_", 'J;o1]T..t:i"XmuJ0oe<txD|xm)CHXkJ^mUET>r<ZIeKXNo}[7@v%Cus', "&l}{]TyCD]F9>$7:%0~uAu~<`2c]H}hYWpN?@9|CD]m1Ng5z+h!l28+OSu%}s", "&huAye^i0uxJ)}W<N^Y@((pElzv0Khvt1nMWe][[P~hLSxz&D#Z", "+>(C]1^e|ml%q+!(Wb02*W_", "uoNxoW{PB6FTW$@*=7m<I|2XPcTJ9mP+0>b@ibJI*$4mm,t}#?dCtJ,s", ":lW?zSz<&]>9x}P}<hGAWIIOG[QW<An&3ha2", '^BvCL"7jImE`4o:|e.luDg2}0=}', "D*hA_|Dk6m9r|/gQ{j(K:hgz>%|@v{~;}y^WDe0=:Oo[EQ?.9b%ya3_", 'Cc3Ch8i7{::(l]z{ub"ff/$gG]]', 'B.je~]lIz2o3"m;<.bx{7f_', '&hE#~4N#d?g"4kY(*lCu5(z&fm@@%}[Q}joygTlgA', "h>=<6m*zrOPAb,D`,}k#vJGg*ms{.oia9cXl%C2PR:ULwQd&9*g9{geZZ2", "G.x{oj+[30geG4@<W?lR@d|eA", "ulweu4ja!7pvFoF*#?.lZu?Z", "bpdf9m;g8I$aRX{&oy4xu1*us2/IZ(2", "lp^Wfx{g,7teF~Dt%_", ';lty#uddd[>K~Y^:]p"As4!ED[SIzZA@^O!lH!S=[^eJ|x*:fOo', "A;c<?nM&aIR4B^((G;.?Wl}zII#|}iba`s", "d:9?xUS=R*K$Xm4z<;RyO+_", "}QZ{h857!$x9n~QiymJRg/W;jngcax$+U|Uu=", "w~?@nlHH]^1X3kqz,vaeGKRaG[GKF~[zib71/fE[{6$6s", "d:+KgbBzNIST,TKQ^s", "%>(R>/6l_G", '+:@2xlnejqg%d>:.z<By),VsAO6u.~o@";+v;g_', '8pPf`06I0=!KS"L&F97RbjgIrzv', "O0*{&gOd5n.Nvgo}Z=kSl/~;PcT%<`*|)63RAuQe76_:,TyitOF2", 'e#YE;"07n*^WY(5+L7$2', "VqSv3|@J~^b1%xvtT#uC+Ij=gI8c_{1+I?o", "!$!?4i:eXOWNL^_=pOZ", '%|zyh"+zgIL|.oL&G$E!7>g[&^ZPtQRzhp:E)SQZ', "1l_l8iP&^G99aM", '{.+A8"7FC:', "A2yaS0_", "}b:W9Ka7v^E`Ah~J)o#e&gLi$%{8?]R", ',TCl?IN7]cG"f}>{EbyPz', '<B}S:"Es6=.~h]+z50GEwgDk}]RlF{R@W6(R{9Cj9*78w~N{>(bC+bS=Nm;[s', '>2ka?u%7]~"N@fUv!(eu"",&A', '!l"@$0#k(zL#G>(@K_', "x#,yRm_k^%Yv4oGvbveRBl_", '"989Bl;E~6;#Fo9Q8coy[X6PUFs!boA=l(o', "tCdC`epg_2s2noq@F~#!7CJJC*91r/MBVv&PEC`es$HO~^p{S#rqQ", ',#c<8CE"HFy~6il{,^N9qXW&`=uI4$u.S^&aad6[5^pe!AXQ', "pQ;x?(rlhFz89kNQV6+A@d<JPn6NY[_ar([RWuiC&6XM?3C}H~k2oH)kA", 'U}e1RC`igIq?N{U{RyQ{sX5j]*mJ">;|x|:CBIus', "0(MW7>HeO0cP][]v)oU<H!GJgI`kn{S.W^o", "N|ru@gAa(]Fet}yi=OMKQ", "T0jvS>_", "O6bE+xS.ScZS$~ItuOTh}KaiKu0}T}R}qbFlp/.F0=", "OQEK)!LZc^r^64!i@s", "%?W9RX+z/OZ`~^W&6bMEkfW[mq^8p>>QGl%<:YgPdz919iR", '}?i@D~C|GzPn3A$Qh0^2xI,&%$!"XX?vXlrC,0rl1=tJEQ4(]~T2Z4Nj%2', "KlpRsX1si[%xJ/_B4:gKNYs&x2drs", ')6*?U,"P2WfnNgM@xl.a,f"&Fm]%QMn<thw9{~1[|2<0N,RQeQRybuK.+]e', "9lA<xxS|LzPJ6k{<5bq{i~]a/2", 'B<;vE":H&*5W=(H|GbClm1X&uzzP!(`.GCa@aee=A', ':Iy2(n$gU?VFHXd&#Iaebux&w]!*oYoachMKqWs[3^UMH"`|+;LEu+ZtD6eEs', "=OuK?uI[/2bT5oz:{?&?_8;<$%nKNg2zQ6S9$0y7gqsb`$MYROq#40QiKq", 'qhB1Fjz"Q0xku>[', 'Xp3ADghEM]]ci~Y="@:<t(2&tcCNUi};Yo1@~u_', ">o1hxT`Z", ',peR|enN5n1C:$U{?*X?q>["`mYEih=v8p(AH!1"y=7Pp>MBDt2#', "c(|PuIJEz7}4``AYE<ry+?eHIuFcG`It#2VlkY^jeF$4+Qb@Sp+?s89En[pks", "i;#EMi.i{^>K~o<JfO.#@SsPzO+~;Q3<Xp0@kSLF#", "(m`#h|S7q6,Mf3X+;63CVSNjt~s2uA1+&:@vOIlz!IE]ZM", "n~S9CYu[p0>N{~I;4pRl^Cd*Z7WI_{b*@?5R*", "e:jA[iT=o", "AB.22K%]2*7{cQ}|36k#&?ugJO]c>{LvSv.?DOhsbzi", "l2Lvel<Ev0Wx`oF(;6SKZ4yZ", "ClT@1p4#>m{oKhr(j#~1h83<c*<8zfaiK|y2=,pgTzpWX>$+.;LeXi8<:O?Ns", 'zj{4EmvqIq@kfxY(<.E!"m*uAz8Xkg_kI#.2el:kZ$G(gZq(b_', "v:h9C0x&`GlN7+#", "up|4.gqa]04meow&F?F#4f9li?{{>~J**Oc<Vh4kX=i4_UikmovC:", 'z?L!CX$ESI="J{4QG?y?%UBOY]I%5h7Y<2B1#uxESI{*Vm3*bbiRcf_', "0?vEZ>Qe{~.e:oi(#hofBT2EqR", "5@dfcX7e505W0xR:R=*#n8p[,F`*JfiY", "N(Byu4IlA?)1MMy(>o#@D!CjAFG#@Q`.t*E!d,d;D:;|l/uvo?zC(gZkd[(", "N}?@@d^qpcSIM>Mkh0;aCOGJjGWNJQ_<Ib=lhXjj)*@6Q3@<tbK<TX_", 'BO*4MWR]?[`kK{L|vC2{8i:i!21s9k6t*?N2gT>eFmnN"Av<?hr<?I}PsI>', "z?q{U~*X?]?@>{0;7Oxq", '0bQPF+I"[~x%dA9Q5#RPBPN7B~0AK$]&_7?@He~;50bN5{pY<mI2$0vemq', '1;"@G.AqP^1j?[N.ObAC013"LFQ{u`{;+(HeiSVOh]m1Gi2', "^xZ1fjQeWF*4e,%=3^IA)?sJ0I.0`o", 'l>R1"||an6Eb*`<;u2!anmqes%`kH})v', 'M$tydp&zJzFc]"Vv@28x?]Y7E', 'a;6#P>&JZOh1}>l{`7q!A|Tj20(om${*WpRPH":qB~6TCTwJE;f{Nf_', "H}Af0mG&q[_?xmmaP:tlAihO~*t", "~*3RhfLZ", "<jhA4K^j;:#6@fQv:O<AEmr<5~KxGmhYVlh2Sf/ko", '5;Hh!3NeB:)rPQ+Y1}LKc,B"`%B"{,TYZ=+2I1ls', "VuB<RY>]6=0^ig~&?Qo", "%poyjNXJ%2&K1>O<@j_#2H!&/2<Rfx<<", "JCB1COfZEFXL*iH|/9l1BTqjB6;>^M~t40w2|eY=.:h$Uo", "]sqD][6T", "1OzEX}|T", "uk!4E", "$2^*cq7b", "Z2q{}k1j", "))=+R", "uROlVm)F", "CmTgWj1F", "/l%SZ", "iaof", "qaTg5cQF", "hlCx", "+a!&.}<F", "[>Z>mf%]", "Vz}){fEtzA28lMZZ`%Q;}}4(Erp7IX0", "kxC%+z8>>|X", "Em!qvaUM", "W|_!B!v[", "Yd[!uUm[", "YEXj", "u:b>", "lEDA3W:y"]), We(WX = function() {
      var kk, mk, Gk, Qk = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      We(kk = void 0, mk = []);
      try {
        We(kk = Object, mk[te[11]]("".__proto__.constructor.name))
      } catch (zX) {}
      kk: for (Gk = te[0]; Gk < Qk[te[4]]; Gk++) try {
        var hk;
        for (kk = Qk[Gk](), hk = te[0]; hk < mk[te[4]]; hk++)
          if (typeof kk[mk[hk]] === te[5]) continue kk;
        return kk
      } catch (zX) {}
      return kk || this
    }() || {}, VX = WX.TextDecoder, zX = WX.Uint8Array, AX = WX.Tj, yX = WX.String || String, FX = WX.Array || Array, fX = function() {
      var kk, mk, Gk = new FX(te[34]);
      return We(kk = yX[te[8]] || yX.fromCharCode, mk = []),
        function(Qk) {
          var hk, ck, xk, Hk;
          for (We(ck = void 0, xk = Qk[te[4]], mk[te[4]] = te[0]), Hk = te[0]; Hk < xk;) We(ck = Qk[Hk++], ck <= te[33] ? hk = ck : ck <= 223 ? hk = (31 & ck) << te[7] | Qk[Hk++] & te[6] : ck <= 239 ? hk = (ck & te[25]) << te[10] | (Qk[Hk++] & te[6]) << te[7] | Qk[Hk++] & te[6] : yX[te[8]] ? hk = (ck & te[9]) << 18 | (Qk[Hk++] & te[6]) << te[10] | (Qk[Hk++] & te[6]) << te[7] | Qk[Hk++] & te[6] : (hk = te[6], Hk += te[17]), mk[te[11]](Gk[hk] || (Gk[hk] = kk(hk))));
          return mk.join("")
        }
    }()), (() => {
      function kk(kk) {
        return typeof Ke[kk] === te[5] ? Ke[kk] = function(kk) {
          var mk, Gk, Qk, hk, ck, xk, Hk;
          for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
            var Jk = 'YhTnXgim;A&>r:HkbI6a~GPdQBE"JS.uD!0q9cZLxpU@#oW3l,eR%OfMj]$)|K+FV=Nts}42/1{yv[`(758z^w<_*?C'.indexOf(mk[Hk]);
            if (Jk !== -te[1])
              if (xk < te[0]) xk = Jk;
              else {
                We(xk += Jk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                do {
                  We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                } while (ck > te[9]);
                xk = -te[1]
              }
          }
          return xk > -te[1] && Qk.push((hk | xk << ck) & te[3]), Be(Qk)
        }(be[kk]) : Ke[kk]
      }
      const mk = te[19],
        Gk = kk(107) + kk(108) + kk(109),
        Qk = [te[0], te[1], te[27], te[17]].map((kk => {
          function mk(kk) {
            return typeof Ke[kk] === te[5] ? Ke[kk] = function(kk) {
              var mk, Gk, Qk, hk, ck, xk, Hk;
              for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
                var Jk = 'YbjQa?yznN;Ti:C`KHd%_=I2MAlPF*LBUm<(feG}1#.X]D3krhE"q{Z0gJ,S$wR7O/p4ux)8!|~^v@+9V5&[>6Wsotc'.indexOf(mk[Hk]);
                if (Jk !== -te[1])
                  if (xk < te[0]) xk = Jk;
                  else {
                    We(xk += Jk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                    do {
                      We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                    } while (ck > te[9]);
                    xk = -te[1]
                  }
              }
              return xk > -te[1] && Qk.push((hk | xk << ck) & te[3]), Be(Qk)
            }(be[kk]) : Ke[kk]
          }
          mk(110) in Ne && function() {
            var kk = function(kk) {
              We(this.capacity = kk, this.length = te[0], this.map = {}, this.head = te[18], this.tail = te[18])
            };
            We(kk.prototype.get = function(kk) {
              var mk = this.map[kk];
              return mk ? (this.remove(mk), this.insert(mk.key, mk.val), mk.val) : -te[1]
            }, kk.prototype.put = function(kk, mk) {
              this.map[kk] ? (this.remove(this.map[kk]), this.insert(kk, mk)) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk, mk)) : (this.insert(kk, mk), this.length++)
            }, kk.prototype.remove = function(kk) {
              var mk, Gk = kk.prev;
              (mk = kk.next) && (mk.prev = Gk), Gk && (Gk.next = mk), this.head === kk && (this.head = mk), this.tail === kk && (this.tail = Gk), delete this.map[kk.key]
            }, kk.prototype.insert = function(kk, mk) {
              var Gk = new List(kk, mk);
              We(this.tail ? (this.tail.next = Gk, Gk.prev = this.tail, this.tail = Gk) : (this.tail = Gk, this.head = Gk), this.map[kk] = Gk)
            }, console.log(kk))
          }();
          let Qk = te[0];
          for (let hk = te[17]; hk >= te[0]; hk--) {
            function ck(kk) {
              var mk, Gk, Qk, hk, ck, xk, Hk;
              for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
                var Jk = '8`47%+}^z~>6an_)uXq{9(H2G!;MLRQ3@N?FV5Egiv]lsJxZAI/Tmwj.$hbofDOUr<,p=B#yP*1&C0kW[tSd:ce"Y|K'.indexOf(mk[Hk]);
                if (Jk !== -te[1])
                  if (xk < te[0]) xk = Jk;
                  else {
                    We(xk += Jk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                    do {
                      We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                    } while (ck > te[9]);
                    xk = -te[1]
                  }
              }
              return xk > -te[1] && Qk.push((hk | xk << ck) & te[3]), Be(Qk)
            }

            function xk(kk) {
              return typeof Ke[kk] === te[5] ? Ke[kk] = ck(be[kk]) : Ke[kk]
            }
            Qk = Qk << te[2] | Gk[mk(111) + xk(112)](kk * te[21] + hk)
          }
          return Qk >>> te[0]
        })),
        hk = (kk, mk) => kk << mk | kk >>> 32 - mk,
        ck = (kk, mk, Gk, Qk, ck) => {
          We(kk[mk] += kk[Gk], kk[ck] = hk(kk[ck] ^ kk[mk], te[19]), kk[Qk] += kk[ck], kk[Gk] = hk(kk[Gk] ^ kk[Qk], te[10]), kk[mk] += kk[Gk], kk[ck] = hk(kk[ck] ^ kk[mk], te[2]), kk[Qk] += kk[ck], kk[Gk] = hk(kk[Gk] ^ kk[Qk], te[9]))
        };
      Ye = (kk, Gk, hk, xk) => {
        function Hk(kk) {
          return typeof Ke[kk] === te[5] ? Ke[kk] = function(kk) {
            var mk, Gk, Qk, hk, ck, xk, Hk;
            for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
              var Jk = 'YOFDxdp5S;f~(Nua20q`!o1+"=<yVZiKgesPnCQrwMBH6^)_z9Jt/,ljIb#ARX:?vGhT>EUm4kc@W&.3$}*%7[]|L8{'.indexOf(mk[Hk]);
              if (Jk !== -te[1])
                if (xk < te[0]) xk = Jk;
                else {
                  We(xk += Jk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                  do {
                    We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                  } while (ck > te[9]);
                  xk = -te[1]
                }
            }
            return xk > -te[1] && Qk.push((hk | xk << ck) & te[3]), Be(Qk)
          }(be[kk]) : Ke[kk]
        }
        const Jk = new DataView(Gk[Hk(te[26])], Gk[Hk(114) + Hk(115)], Oe),
          dk = new Uint32Array(mk);
        We(dk[Hk(te[20])](Qk), dk[Hk(te[20])](kk, te[21]), dk[te[15]] = Jk[Hk(te[22]) + Hk(te[23])](te[0], te[24]), dk[te[16]] = Jk[Hk(te[22]) + Hk(te[23])](te[21], te[24]), dk[te[25]] = Jk[Hk(te[22]) + Hk(te[23])](te[2], te[24]));
        const Zk = new Uint32Array(mk),
          jk = new Uint8Array(Zk[Hk(te[26])]);
        for (let Mk = te[0], nk = hk; Mk < xk[Hk(119)]; Mk += mk * te[21], nk++) {
          function ek(kk) {
            var mk, Gk, Qk, hk, ck, xk, Hk;
            for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
              var Jk = 'O]y<a=~+v>j)F*5E[zSsDXnlV1:t@!YL^Qo/?JRCi}T6qd`u&N(9"%H;I|wf,#e7bkx.rGBZMp0U2A3_gW4KcmP$8h{'.indexOf(mk[Hk]);
              if (Jk !== -te[1])
                if (xk < te[0]) xk = Jk;
                else {
                  We(xk += Jk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                  do {
                    We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                  } while (ck > te[9]);
                  xk = -te[1]
                }
            }
            return xk > -te[1] && Qk.push((hk | xk << ck) & te[3]), Be(Qk)
          }

          function Xk(kk) {
            return typeof Ke[kk] === te[5] ? Ke[kk] = ek(be[kk]) : Ke[kk]
          }
          Xk(120) + "6" in Ne && (module.exports = async (kk = () => {
            throw new Error(function(kk) {
              if (typeof Ke[kk] === te[5]) return Ke[kk] = function(kk) {
                var mk, Gk, Qk, hk, ck, xk, Hk, Jk = 'wYbqMVPt~;jG0H<RQAvpBn3#&".?Ou`{5@ah9lFZoCIzNWU)yXD78*1/=%cm!^2$]rs_6>|fi+dEk:}K,e4S[L(JxgT';
                for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
                  var dk = Jk.indexOf(mk[Hk]);
                  if (dk !== -te[1])
                    if (xk < te[0]) xk = dk;
                    else {
                      We(xk += dk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                      do {
                        We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                      } while (ck > te[9]);
                      xk = -te[1]
                    }
                }
                xk > -te[1] && Qk.push((hk | xk << ck) & te[3]);
                return Be(Qk)
              }(be[kk]);
              return Ke[kk]
            }(121))
          }) => {
            function mk(kk) {
              return typeof Ke[kk] === te[5] ? Ke[kk] = function(kk) {
                var mk, Gk, Qk, hk, ck, xk, Hk, Jk = '9AMhJckL1Pq!&6u8Kp,|y3m^Vwdl"oN~%j@H?xUt;+B4=0{)Tvs_Y>gXF(/*e7}b:i#Da.2r5Q[nIGE$zC`fR]<ZSWO';
                for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
                  var dk = Jk.indexOf(mk[Hk]);
                  if (dk !== -te[1])
                    if (xk < te[0]) xk = dk;
                    else {
                      We(xk += dk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                      do {
                        We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                      } while (ck > te[9]);
                      xk = -te[1]
                    }
                }
                xk > -te[1] && Qk.push((hk | xk << ck) & te[3]);
                return Be(Qk)
              }(be[kk]) : Ke[kk]
            }
            const Gk = new Set(process.argv.slice(te[27]));
            if (!Gk.has(mk(122))) {
              if (Gk.size !== te[1]) return te[28];
              if (!Gk.has("-v")) return te[28]
            }
            return await (async () => {
              function mk(kk) {
                return typeof Ke[kk] === te[5] ? Ke[kk] = function(kk) {
                  var mk, Gk, Qk, hk, ck, xk, Hk, Jk = 'h<[|_^@w+7Mpm&k$tGzRvPd#CI19=;5e`2*L}TD/6{8lcO4(EFx0nJ"iVqHSBrAyaKo:NUf,]?%bj!YQXs~Wu.>gZ)3';
                  for (We(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = te[0], ck = te[0], xk = -te[1]), Hk = te[0]; Hk < Gk; Hk++) {
                    var dk = Jk.indexOf(mk[Hk]);
                    if (dk !== -te[1])
                      if (xk < te[0]) xk = dk;
                      else {
                        We(xk += dk * te[12], hk |= xk << ck, ck += (xk & te[13]) > te[14] ? te[15] : te[16]);
                        do {
                          We(Qk.push(hk & te[3]), hk >>= te[2], ck -= te[2])
                        } while (ck > te[9]);
                        xk = -te[1]
                      }
                  }
                  xk > -te[1] && Qk.push((hk | xk << ck) & te[3]);
                  return Be(Qk)
                }(be[kk]) : Ke[kk]
              }
              return void 0 === await kk() ? mk(125) + "l)" : ""
            })(), te[24]
          }), We(dk[te[10]] = nk, Zk[Xk(126)](dk));
          for (let gk = te[0]; gk < te[29]; gk++) We(ck(Zk, te[0], te[21], te[2], te[10]), ck(Zk, te[1], te[30], te[32], te[15]), ck(Zk, te[27], te[7], te[29], te[16]), ck(Zk, te[17], te[9], te[31], te[25]), ck(Zk, te[0], te[30], te[29], te[25]), ck(Zk, te[1], te[7], te[31], te[10]), ck(Zk, te[27], te[9], te[2], te[15]), ck(Zk, te[17], te[21], te[32], te[16]));
          for (let lk = te[0]; lk < mk; lk++) Zk[lk] += dk[lk];
          const Uk = Math[Xk(te[33])](mk * te[21], xk[Xk(te[34])] - Mk);
          for (let pk = te[0]; pk < Uk; pk++) xk[Mk + pk] ^= jk[pk]
        }
      }
    })();
    const Ae = [197, 0, 1, "h", "c", "a", "i", "g", 5, 68, 245, 8, 255, "length", 172, 2, 206, 201, 178, "undefined", void 0, 169, 4, 237, 111, 63, 6, "fromCodePoint", 7, 12, "push", 16, 222, "b", 33, 59, 91, 48, 44, 8191, 88, 13, 14, "d", null, 120, 108, 191, 150, 97, "f", 66, 243, "e", 127, 128, 9, 3, 165, 79, 185, 223, 159, 92, 225, 200, 173, 170, 248, 123, 105, 219, 10, 135, 104, 235, 71, 149, 57, 95, 151, 26, 180, 214, 118, 227, 163];

    function ye(...kk) {
      return kk[Ae[13]] = Ae[2], typeof VX !== Ae[19] && VX ? (new VX).decode(new zX(kk[Ae[1]])) : typeof AX !== Ae[19] && AX ? AX.from(kk[Ae[1]]).toString("utf-8") : fX(kk[Ae[1]])
    }

    function Fe() {}

    function fe() {
      fe = function() {}
    }
    fe(Ve = {}, ze = ['1"dvz&Ie)YFCDYf@~{r!9JZDUC_O?45@J31b$"4X)o|K.{|I"f`n)d>,?A>s#', ")fILS)FeiO]V.Y@N{K#7WM#", ">v=j@]^D)A9)C~Xd8!qwA:3$|Ov30,Ooq!=gNgV7`o", "5o{3H6#", '_](!E.v*Vtzv0,|7J!^`oM:7$E6Yd,.oaI!E"*L(ih&wEL0us:H|H4Lva_`EX', "lF}!_%Yd.4J$D[B//TN7DM*,th", 'zRmU!!lEzt)w7{*NB<M|"]S(ihWCaK%I%RW^)[D,~Y?', '$]uc=f2=kT)V4Y2N^FR]J.p".8P?^Y`@`o+7,~.y|IGx,V*o^ro]X0k(n', "X|.^8%yho;RyQzSFNFM8cBM(FT4aFBjL%b0)5zH)FY7s}sB/z&qUf=ij[r", "H<ELH43,8}c:?;*e./<wrst*LRSXX", 'MV1b]%b6T]BBsxx3{:OER?&QZ_!`zFl"$fm]|]lG', "fK!1*kh=R$m)TLs3<K)|Y", '"hkvj!lG', ".uX]eb,(vIo:|M6D3=}|jxQCO$nf/acTsfu1C^GEUt%.ox=/q#", '@]"LFJ>,W_^`7Y+D3=*)C:#', "4:*)Dj8(>.Z8seuDnb7g&zcdn]=gE;cTRgXLS`EjDCCftzUNUX", "]6@3%fAB>R^3y,b{yV%jE.36=4%SpY`FfrmUY6upARM)f?T/8&buL", '({lahML(rTN:&a1%S.XUX0z"k.73M@YTlb^rE./epCQS"wfea67ayM{Bl}>', "%6lu[<OhmYixDL/I1Tew6!t(#6.jQFYT8&Z8L/gX", ";?1b`)5=3I=3.w.2b]:L^=udK", 'R"ucNb]7J$oR1:|dg{|UP`0jmoLTtYlu', ")R3`]{MsU", 'i;4|DJ?Guo]N/M;LQw&jLP4*bTgV:;IL&"W)~?_hD_nSDY5t_!Qr', "|fu30.djI;GGaM@{Z:]gOxWs2TCk$@a@Zf*1qjm(rY6`^MMLU>P3D@==a", "8!%]:0]=oO)I]wktI6Wj(k^C$E", '5RDr]$#d7I$uON%@<":wWP>s|IBA0bHvi?g!r:#', "nrbu3b9v#h!gx?X>s2K|bSX8P_=YE;~7_3W^S[2G3Iz=&iTu%]`v!}IG", 'HYTv?xUj6TnfCi?d${0)3]D(^}":bV+dp"Nk/,z}:Od`S49lV!q]M4+vQ', 'h$Z|}=*C^}0dkYcT^D,jc6r(#W!<JN(%*K,r<?ph_6"', "T!rL9joX", "!K`nd4$(~8!QUBTuvRWc>]l}Q^w3%@purh!8Mbl_j_IL(a", ";6r|]$^D>AWSMVL(zRK", 'Yw|7"~2jLRaSiiZ7kDKv%*0p)T', "N=s)ksTejrT:0;euEDXUcBfy$$oSkY2%(>p3idBs>R[y0d1LKWr]e", "i>`[,$:/qRl}X?~*W;,a3~9o~ISAE%+d(DIk(~sDaC6|2N1@U>]uw$QX", "lvR]!{#", "k2W^.=lG}4KUX:ktcfrk}8sQX$[uX?CtoX", "7?$jV.;X", '"fwL]"?G2Rgl,}/3TF;rGd7j3hoS~:4o+6sb~0BX', "/{@^H4[/.EARkVHi9UL|y@:/th[`[~F22!QjB+*,:$D3yLWu5R0Q", '#;r]Njy"mo_$$zx3L{pQ', 'p:i!1BW*Zt+:4@VekAkva?575R;SqK^"7)wUeM#', 'Q*83F/5/O?[4X0s3rvPbj})e"]EK_4gN2>i]&yR$.Ifgw:"70#', "oUO|9JWsa]B|ZY+7k<f8G8G7w]]*T,>NQ$+|=~#", "g4C35$R6.<H_YnRDB{Q`)B`jzhLL={u*Ru4894MQj_QRX", "E)fFjx{sR;kV`xrNR/SrOxIy)Ts1#K", '^opa_)OINY=Yn?9"[R8QsxSX4TPZK[C', "ch%ul@}7!h~W#%_2F?Pa{,NvK6ZuJN=%I=dv!<#", "yY^a;d+tU", "6!@wy)R*_htUSG1tZoXL2k/G,hCxRxiF@Rp3Q[5=S8rf~{[/", "@FG|Z:Q(ARgyvwY", "U]C3zd[jBIwOX", "F]Tv7y7GJ4<`)sW/k{K", "64Va9bnXvI~ycY+d<.>vib#", 'STp`tsO}=O)Vlnm"qu.u3PmD_$?$2{Gdr>M1@gP*ARz15a', ";?DJFJ=/3W!sZY^uZD5cS[4XLY~1l@>%Wr|w&~_pJETz4zh", "#6?8bS[=uRGL.wKI2vkn=1XCwIFUw:9(", "N|U3yM^*w?5`wwCT+6IxE^[}K]Sa}sRevX", "EwIvwwlG<R)*fM`@vTwU", "_ri+ib^CD_*:=wWu&6Sw6xZ6t]xXPat/*><gI", "1&.u^8W8^}z1GFJtPKc|2VR(i63^*FZN0&K", "{f>|#:d}jr", "nDUQF`>tIr.Ia;dIXILvO8CX", "!hWcS)~,Q_IxfK=tLf.jS)#", "$K[xtJ%tMtf4ox#2s!!8y`!,DCx||,F25{!1{w>Q(Rveo:U", "6KX][zYdz$BBbY<vAX", "MU]uxdxU(o#be4X{#r[L(<:/qo[AT,$oG6,]IJ5G", '#IeU1`v$;$pvtFYtD=Ov#dp"7WGUP?5@36|wo', ";Uk1Y)|d;?%S>GP*).K", "m4,wY6UjY4`IE%0LS3XUu*@j,<^", "s&fF.8I}ARO|{x_I}{puw1KtQ", 'moXk[V@h(}JV*GO3")(LT.&C:hs1{~yL%hX7IJ:j`E~ag:l/kfV^V8#', 'I]48oBEeN.w`6?bIf"G', 'cF%ub[p=rRBB<L6v4RG!QdP6|$MIxbwLC$iUu4&k!6[gM;w"m<`8a)jjAY', ']K"|??_7Fo;{?L#d,3j)81P(><1?}{m(~rncgB)UB?l:~a', "TbqgM&#", "u)n3@,N8xo]QEK", "a)9wZ^L8rTuQJBN*2{R!jVeek.dSL[ZI#Ia[U[C(;h", ',"9g"*eGw?[*UBgNwh.QtBl}~.>oXxvv`4N7M4xUho', "R!wEU?IG", "o?hci[VjT]eUwa@e1.&^JB8Qu.e", 'x2Z8_"zhL.#kV@{{FR.`.)sD6or}[N=tw:+UF', "8Dr]X0q=J4TK_M37&6+7!%u_G]Cf*[#IL?k8u4sX", '&T.`N4{Q=OOVu:+Dy.X!G)m(3hofodgN6K}|gddeET7Su:0"y<G', "=U3je[;CP_<<In", '3?4co@,(iWMn?KUtSY%`,}B*S?/^C0pi4{&)K"/=s}[', '8"(!9sKkBroxRN(%^fcL:!v$yIoTdMXDy{Dr(,sDj]h7,GNu|:K', '5/8Q&!4XA."`]w?D<F]uuy8,O;v.F{|7O#', ">Rs[|]o(Ircr|b*7g.}8QpbCiO_YyKz%iX", "T]>v%z#emRQS`aRdUhucJ6)7+IjWTLf@B<@rGx@duYdL!z*NTI^j{PjG", "Wh1b>]^(xRdO;FSF.fegm&Vhz?AC]~}2", 'R:#Uqj>C(RZ1(:"d2{n3"jHj=Wy;,zr', 'MRJ3A["h3WyaX:UeBT^aK=<7irATW?h%Nfi!sdxU+I8`)V"{kTK', 'e=h3g6NB+6ya|bQIkA>v^11vF.m)eaRI=TSjO)Fe$h7"uK', "}r;rK:OId_w`5MRd^]rU|f=G,Emd^@E@4YH!q4YeptF", "dfp3u*1Q+Oj$e4sttFxU", "<FiJI.,6i?>39Yw/(U.^kB#", 'Nffn."G7ar"SX', "I$9j(<hjz];kcG", ";r*1D6)/4oH1@@DvP3%g.1EpB$J;Eb>N", '?Y6!E)ue^C"s0ad3,6G', '"v5vv4x=uYxZtbr', "<bG!W6R*$?_gTizL/h?1j0$6R;Q74Yxt9.6UL", "~RNxH+tv`E[y2{GI3>%j/,**FRCk#:tLUrFL@,@}1E34LGC", 'Y6/gej0=1."Y:;ODrw^j94DtQ_6aSYXe(fCc>]#', '_"GkH&$XuRF"Ynd7`#', '}TJu9JQt~.KxsByF9T@^)dDv*]g=~eZ{yu+7i[o*;$e.LY^"wbZcy@wX', "}o:U:kmvW]P|:K", '"ri7TjieVCWcg:j/U]iLS.b!nCk*&:;F;{N!Tb3,hW6*+a+7;IerLg^CP]JEX', "^6u1q@~,9C|R;Y=/u?4EG=2}iWS$ndf3!/oLN@wXItS?T4:/*!8jtsYVU", "qA<rQBQ8O?OgIYAtqYGLKpLtQ", "1AVjH`!C[r]uRaQ", '2U@^c@jI0_.W:Kh%0RpbMJBs:OjaJwned!9U3jJj,ETe%@?D,3$u^"(Pa', "Db]3O)9ohRgwtGHdi]D`f^cEJErD:LSL#?O8I", "|{~^|4aIU}9BMV6uK?bUdyr(3h", "E$Y^_%vt;WNo2NXe(bk81`+,UC4wl{sNDbi!#%$$Aob1^Vu76oKx:0#", "wbe7{/nXhRrDLFGevfgUtMRX", 'W6]`=~CC=$W^_K#7C=f[ub=Gf6$gIzdeb:"1`d#', "JV~)*y~,6Y.wPeDvmT{^8zBQ3OweL@ht?]OvrsM*E^6ji,U", "6TW^(g+Q&<Q]VCLDt6Y+B+Vhst", 'M{8Q>*o*v4@::;e2i?"!d,MS#I%S:4$2$YK', "bTw]uMNk&A_O[{m(BUZ1sdQX", "nf~j:%&tmom)W{9*M#", '868ax^J",EK]MVE', "j3Yf{N5c", "k<<SrAjt", "%0&Pod,D%UXUTOO", "jSz.m8nJ[1n(<&J", "Mt1jSL?K7<UQZO", "90ew/Zu<OSGhIO", "eC_;^IiJ(U8.IO", "(]^?u/@iOS`&/D", "^F5PYz:>tvFE=O", "GgwN7/~K&PHg$D", ",[dWwZaBTUG", "k$Ne;~P9", "9[$t*A`&", 'v2|,*z"&', "6N7>[aHv", "^[Prtc%&", 'ToY+zz!"<5G', "$QA|)@WC", "TS6.Z0eJ", "1lNr704J", "CS;b", "SSP[G0*J", "05m3j", "tS`CQ3P", "tSFA#)qJ", "dSQb", ")$I=*n!j", "beKbOypcbH", "JOL4W&1j", ":s#U", "deXU!", "&DuU", "#OQbTYL", "lfE@hz`T", "^Q}4Ru^k", "2~>5t/9w", "pcS8DUuw", "a>y#xc;w", '@FS*u)"%', "z6oJ)7[%", "6RS8KsKdWlO{%XOxhz2hOA8:v", 'g]?Wnp[5/K4cpX<Iv"2*q+d]|', '[e{TN9.rZ"H[t/`jg]2*#6pB%', "gq^T3V!%b+Dac?]T1ex*IykB6E5`(d5", "1+&*/{CcG/m[;zYFd`cabOzRy1,[QE]", '..t7#050xKDa%a"Mg``#fO~l1>YlLV5', "k(lQeO50*>Xp?X3MH?z7d0GYr4yVpX2", "H?QawiaB6E+[;zYFd`HabOzRn|~Pr@|", "teQa:!#~.>Ylm6r=H<Uv?O.5=N,PZ", "r$qvi51j"]), fe(WX = function(...kk) {
      fe(kk[Ae[13]] = Ae[1], kk[-Ae[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[Ae[14]] = Ae[20], kk[Ae[15]] = []);
      try {
        fe(kk[Ae[14]] = Object, kk[Ae[15]][Ae[30]]("".__proto__.constructor.name))
      } catch (ze) {}
      kk: for (kk[-Ae[16]] = Ae[1]; kk[-Ae[16]] < kk[-Ae[17]][Ae[13]]; kk[-Ae[16]]++) try {
        for (kk[Ae[14]] = kk[-Ae[17]][kk[-Ae[16]]](), kk[-Ae[18]] = Ae[1]; kk[-Ae[18]] < kk[Ae[15]][Ae[13]]; kk[-Ae[18]]++)
          if (typeof kk[Ae[14]][kk[Ae[15]][kk[-Ae[18]]]] === Ae[19]) continue kk;
        return kk[Ae[14]]
      } catch (ze) {}
      return kk[Ae[14]] || this
    }() || {}, VX = WX.TextDecoder, zX = WX.Uint8Array, AX = WX.Tj, yX = WX.String || String, FX = WX.Array || Array, fX = function(...kk) {
      return fe(kk[Ae[13]] = Ae[1], kk[Ae[31]] = new FX(Ae[55]), kk[Ae[32]] = yX[Ae[27]] || yX.fromCharCode, kk[Ae[21]] = []),
        function(...mk) {
          for (fe(mk[Ae[13]] = Ae[2], mk[Ae[24]] = Ae[20], mk[Ae[23]] = Ae[20], mk[Ae[4]] = mk[Ae[1]][Ae[13]], kk[Ae[21]][Ae[13]] = Ae[1]), mk[Ae[22]] = Ae[1]; mk[Ae[22]] < mk[Ae[4]];) fe(mk[Ae[23]] = mk[Ae[1]][mk[Ae[22]]++], mk[Ae[23]] <= Ae[54] ? mk[Ae[24]] = mk[Ae[23]] : mk[Ae[23]] <= Ae[61] ? mk[Ae[24]] = (31 & mk[Ae[23]]) << Ae[26] | mk[Ae[1]][mk[Ae[22]]++] & Ae[25] : mk[Ae[23]] <= 239 ? mk[Ae[24]] = (15 & mk[Ae[23]]) << Ae[29] | (mk[Ae[1]][mk[Ae[22]]++] & Ae[25]) << Ae[26] | mk[Ae[1]][mk[Ae[22]]++] & Ae[25] : yX[Ae[27]] ? mk[Ae[24]] = (mk[Ae[23]] & Ae[28]) << 18 | (mk[Ae[1]][mk[Ae[22]]++] & Ae[25]) << Ae[29] | (mk[Ae[1]][mk[Ae[22]]++] & Ae[25]) << Ae[26] | mk[Ae[1]][mk[Ae[22]]++] & Ae[25] : (mk[Ae[24]] = Ae[25], mk[Ae[22]] += Ae[57]), kk[Ae[21]][Ae[30]](kk[Ae[31]][mk[Ae[24]]] || (kk[Ae[31]][mk[Ae[24]]] = kk[Ae[32]](mk[Ae[24]]))));
          return kk[Ae[21]].join("")
        }
    }()), (() => {
      function kk(...kk) {
        return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
          for (fe(kk[Ae[13]] = Ae[2], kk[-Ae[47]] = '5tDFOlC~NPV7:J0yH<>K1|}MGx;?sRm2^zBi=Z/$ITX"`*coAwqgQ6Sj+!9[,)Uve]bfdn.Wh(#4pr8E&YL@3_au%{k', kk[Ae[15]] = "" + (kk[Ae[1]] || ""), kk[-Ae[46]] = kk[Ae[15]].length, kk[Ae[43]] = [], kk[Ae[48]] = Ae[1], kk[-Ae[49]] = Ae[1], kk[Ae[28]] = -Ae[2]), kk[-Ae[45]] = Ae[1]; kk[-Ae[45]] < kk[-Ae[46]]; kk[-Ae[45]]++)
            if (kk[Ae[6]] = kk[-Ae[47]].indexOf(kk[Ae[15]][kk[-Ae[45]]]), kk[Ae[6]] !== -Ae[2])
              if (kk[Ae[28]] < Ae[1]) kk[Ae[28]] = kk[Ae[6]];
              else {
                fe(kk[Ae[28]] += kk[Ae[6]] * Ae[36], kk[Ae[48]] |= kk[Ae[28]] << kk[-Ae[49]], kk[-Ae[49]] += (kk[Ae[28]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                do {
                  fe(kk[Ae[43]].push(kk[Ae[48]] & Ae[12]), kk[Ae[48]] >>= Ae[11], kk[-Ae[49]] -= Ae[11])
                } while (kk[-Ae[49]] > Ae[28]);
                kk[Ae[28]] = -Ae[2]
              } return kk[Ae[28]] > -Ae[2] && kk[Ae[43]].push((kk[Ae[48]] | kk[Ae[28]] << kk[-Ae[49]]) & Ae[12]), ye(kk[Ae[43]])
        }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
      } [][Ae[13]] = Ae[1], kk(125) in Fe && function(...kk) {
        fe(kk[Ae[13]] = Ae[1], kk[Ae[5]] = function(...kk) {
          for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = Ae[1], kk[Ae[33]] = {}, kk[-Ae[51]] = Ae[1], kk[Ae[52]] = Ae[1], kk[Ae[53]] = Ae[1], kk[Ae[50]] = kk[Ae[1]].length), kk[Ae[28]] = Ae[1]; kk[Ae[28]] < kk[Ae[50]]; kk[Ae[28]]++) {
            for (fe(kk[Ae[33]] = {}, kk[-Ae[51]] = Ae[1], kk[Ae[52]] = Ae[2]), kk[Ae[3]] = kk[Ae[28]] + Ae[2]; kk[Ae[3]] < kk[Ae[50]]; kk[Ae[3]]++) kk[Ae[1]][kk[Ae[28]]].x !== kk[Ae[1]][kk[Ae[3]]].x || kk[Ae[1]][kk[Ae[28]]].y !== kk[Ae[1]][kk[Ae[3]]].y ? (kk[Ae[1]][kk[Ae[28]]].y === kk[Ae[1]][kk[Ae[3]]].y ? kk[Ae[53]] = Number.MAX_SAFE_INTEGER : kk[Ae[53]] = (kk[Ae[1]][kk[Ae[28]]].x - kk[Ae[1]][kk[Ae[3]]].x) / (kk[Ae[1]][kk[Ae[28]]].y - kk[Ae[1]][kk[Ae[3]]].y), kk[Ae[33]][kk[Ae[53]]] || (kk[Ae[33]][kk[Ae[53]]] = Ae[1]), fe(kk[Ae[33]][kk[Ae[53]]]++, kk[-Ae[51]] = Math.max(kk[-Ae[51]], kk[Ae[33]][kk[Ae[53]]]))) : kk[Ae[52]]++;
            fe(kk[-Ae[51]] += kk[Ae[52]], kk[Ae[2]] = Math.max(kk[Ae[2]], kk[-Ae[51]]))
          }
          return kk[Ae[2]]
        }, console.log(kk[Ae[5]]))
      }();
      const mk = Ae[56],
        Gk = kk(126) + kk(Ae[54]) + kk(Ae[55]),
        Qk = {
          [Ae[56]]: kk(129) + kk(130) + kk(131) + kk(132) + kk(133) + kk(134)
        },
        hk = (...kk) => {
          kk[Ae[13]] = Ae[2],
            function(...kk) {
              return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
                for (fe(kk[Ae[13]] = Ae[2], kk[-Ae[59]] = 'C9`y_Ks*(g?x:<NY#O}S!qjJB>+[rh8,DE.5Iw)c$Md%UkVa/"WobQ{L]6v0=Rl|4ZtufX;2G@~AezFPiT7&n1pm^H3', kk[Ae[33]] = "" + (kk[Ae[1]] || ""), kk[Ae[57]] = kk[Ae[33]].length, kk[Ae[22]] = [], kk[-Ae[48]] = Ae[1], kk[Ae[26]] = Ae[1], kk[-Ae[60]] = -Ae[2]), kk[Ae[58]] = Ae[1]; kk[Ae[58]] < kk[Ae[57]]; kk[Ae[58]]++)
                  if (kk[Ae[56]] = kk[-Ae[59]].indexOf(kk[Ae[33]][kk[Ae[58]]]), kk[Ae[56]] !== -Ae[2])
                    if (kk[-Ae[60]] < Ae[1]) kk[-Ae[60]] = kk[Ae[56]];
                    else {
                      fe(kk[-Ae[60]] += kk[Ae[56]] * Ae[36], kk[-Ae[48]] |= kk[-Ae[60]] << kk[Ae[26]], kk[Ae[26]] += (kk[-Ae[60]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                      do {
                        fe(kk[Ae[22]].push(kk[-Ae[48]] & Ae[12]), kk[-Ae[48]] >>= Ae[11], kk[Ae[26]] -= Ae[11])
                      } while (kk[Ae[26]] > Ae[28]);
                      kk[-Ae[60]] = -Ae[2]
                    } return kk[-Ae[60]] > -Ae[2] && kk[Ae[22]].push((kk[-Ae[48]] | kk[-Ae[60]] << kk[Ae[26]]) & Ae[12]), ye(kk[Ae[22]])
              }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
            }(Ae[73]) in Fe && function(...kk) {
              fe(kk[Ae[13]] = Ae[1], kk[-Ae[61]] = function(...kk) {
                for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = kk[Ae[1]].length, kk[Ae[15]] = [], kk[Ae[4]] = Ae[1]), kk[Ae[62]] = Ae[1]; kk[Ae[62]] < kk[Ae[2]]; kk[Ae[62]]++) kk[Ae[15]].push(kk[Ae[62]] !== Ae[1] && kk[Ae[1]][kk[Ae[62]]] > kk[Ae[1]][kk[Ae[62]] - Ae[2]] ? kk[Ae[15]][kk[Ae[62]] - Ae[2]] + Ae[2] : Ae[2]);
                for (kk[Ae[8]] = kk[Ae[2]] - Ae[2]; kk[Ae[8]] >= Ae[1]; kk[Ae[8]]--) kk[Ae[8]] !== kk[Ae[2]] - Ae[2] && kk[Ae[1]][kk[Ae[8]]] > kk[Ae[1]][kk[Ae[8]] + Ae[2]] && (kk[Ae[15]][kk[Ae[8]]] = Math.max(kk[Ae[15]][kk[Ae[8]]], kk[Ae[15]][kk[Ae[8]] + Ae[2]] + Ae[2])), kk[Ae[4]] += kk[Ae[15]][kk[Ae[8]]];
                return kk[Ae[4]]
              }, console.log(kk[-Ae[61]]))
            }();
          const mk = Qk[kk[Ae[1]]];
          if (!mk) {
            function Gk(...kk) {
              for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = 'vN&b29o3i},sDpQx4lqC"hFu_mUYL^6*rJ0yR]/M.{`[B7Ot+5%P1#8Ew(en:|K!HjWTc)XAd;@z>S$IaV?=<g~kGfZ', kk[Ae[15]] = "" + (kk[Ae[1]] || ""), kk[Ae[57]] = kk[Ae[15]].length, kk[-Ae[65]] = [], kk[-Ae[64]] = Ae[1], kk[Ae[50]] = Ae[1], kk[Ae[63]] = -Ae[2]), kk[Ae[3]] = Ae[1]; kk[Ae[3]] < kk[Ae[57]]; kk[Ae[3]]++)
                if (kk[Ae[56]] = kk[Ae[2]].indexOf(kk[Ae[15]][kk[Ae[3]]]), kk[Ae[56]] !== -Ae[2])
                  if (kk[Ae[63]] < Ae[1]) kk[Ae[63]] = kk[Ae[56]];
                  else {
                    fe(kk[Ae[63]] += kk[Ae[56]] * Ae[36], kk[-Ae[64]] |= kk[Ae[63]] << kk[Ae[50]], kk[Ae[50]] += (kk[Ae[63]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                    do {
                      fe(kk[-Ae[65]].push(kk[-Ae[64]] & Ae[12]), kk[-Ae[64]] >>= Ae[11], kk[Ae[50]] -= Ae[11])
                    } while (kk[Ae[50]] > Ae[28]);
                    kk[Ae[63]] = -Ae[2]
                  } return kk[Ae[63]] > -Ae[2] && kk[-Ae[65]].push((kk[-Ae[64]] | kk[Ae[63]] << kk[Ae[50]]) & Ae[12]), ye(kk[-Ae[65]])
            }

            function hk(...kk) {
              return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = Gk(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
            }
            throw new Error(hk(136) + hk(137) + hk(138) + hk(139) + " v" + kk[Ae[1]])
          }
          return [Ae[1], Ae[2], Ae[15], Ae[57], Ae[22], Ae[8], Ae[26], Ae[28]].map(((...kk) => (kk[Ae[13]] = Ae[2], parseInt(mk[function(...kk) {
            return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
              for (fe(kk[Ae[13]] = Ae[2], kk[Ae[5]] = '}HfResbM9qScx!,YWm3BEhDrA?k/Na)T0&^Liw<X;@v#7Q$CZP~GJ"1nd2>uogK_5IF{%OltyU:V+6|j=z([*4`]8p.', kk[Ae[51]] = "" + (kk[Ae[1]] || ""), kk[-Ae[66]] = kk[Ae[51]].length, kk[Ae[22]] = [], kk[-Ae[67]] = Ae[1], kk[Ae[50]] = Ae[1], kk[Ae[7]] = -Ae[2]), kk[Ae[11]] = Ae[1]; kk[Ae[11]] < kk[-Ae[66]]; kk[Ae[11]]++)
                if (kk[Ae[6]] = kk[Ae[5]].indexOf(kk[Ae[51]][kk[Ae[11]]]), kk[Ae[6]] !== -Ae[2])
                  if (kk[Ae[7]] < Ae[1]) kk[Ae[7]] = kk[Ae[6]];
                  else {
                    fe(kk[Ae[7]] += kk[Ae[6]] * Ae[36], kk[-Ae[67]] |= kk[Ae[7]] << kk[Ae[50]], kk[Ae[50]] += (kk[Ae[7]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                    do {
                      fe(kk[Ae[22]].push(kk[-Ae[67]] & Ae[12]), kk[-Ae[67]] >>= Ae[11], kk[Ae[50]] -= Ae[11])
                    } while (kk[Ae[50]] > Ae[28]);
                    kk[Ae[7]] = -Ae[2]
                  } return kk[Ae[7]] > -Ae[2] && kk[Ae[22]].push((kk[-Ae[67]] | kk[Ae[7]] << kk[Ae[50]]) & Ae[12]), ye(kk[Ae[22]])
            }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
          }(140)](kk[Ae[1]] * Ae[11], kk[Ae[1]] * Ae[11] + Ae[11]), Ae[31]))))
        };
      fe(ae = (...kk) => (kk[Ae[13]] = Ae[2], function(...kk) {
        return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
          for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = 'sCJBmWZLbcPSeEwUx;!gq:rQG9t}>Rv_$^+0iYO@uITd,%.DokK|<pXFh[fNM3z7)=Vjyl(&5AHa"]*12#?{`n/4~86', kk[-Ae[68]] = "" + (kk[Ae[1]] || ""), kk[Ae[4]] = kk[-Ae[68]].length, kk[Ae[22]] = [], kk[Ae[8]] = Ae[1], kk[Ae[69]] = Ae[1], kk[Ae[28]] = -Ae[2]), kk[Ae[3]] = Ae[1]; kk[Ae[3]] < kk[Ae[4]]; kk[Ae[3]]++)
            if (kk[Ae[6]] = kk[Ae[2]].indexOf(kk[-Ae[68]][kk[Ae[3]]]), kk[Ae[6]] !== -Ae[2])
              if (kk[Ae[28]] < Ae[1]) kk[Ae[28]] = kk[Ae[6]];
              else {
                fe(kk[Ae[28]] += kk[Ae[6]] * Ae[36], kk[Ae[8]] |= kk[Ae[28]] << kk[Ae[69]], kk[Ae[69]] += (kk[Ae[28]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                do {
                  fe(kk[Ae[22]].push(kk[Ae[8]] & Ae[12]), kk[Ae[8]] >>= Ae[11], kk[Ae[69]] -= Ae[11])
                } while (kk[Ae[69]] > Ae[28]);
                kk[Ae[28]] = -Ae[2]
              } return kk[Ae[28]] > -Ae[2] && kk[Ae[22]].push((kk[Ae[8]] | kk[Ae[28]] << kk[Ae[69]]) & Ae[12]), ye(kk[Ae[22]])
        }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
      }(141) in Fe && function(...kk) {
        function mk() {}
        kk[Ae[13]] = Ae[1], fe(kk[Ae[5]] = function(...kk) {
          for (fe(kk[Ae[13]] = Ae[15], kk[Ae[5]] = Ae[1], kk[Ae[57]] = Ae[1], kk[Ae[4]] = new mk(Ae[1]), kk[Ae[71]] = kk[Ae[4]], kk[Ae[70]] = kk[Ae[1]], kk[Ae[50]] = kk[Ae[2]]); kk[Ae[70]] !== Ae[44] || kk[Ae[50]] !== Ae[44];) fe(kk[Ae[57]] = (kk[Ae[70]] ? kk[Ae[70]].val : Ae[1]) + (kk[Ae[50]] ? kk[Ae[50]].val : Ae[1]) + kk[Ae[5]], kk[Ae[5]] = Math.floor(kk[Ae[57]] / Ae[72]), kk[Ae[71]].next = new mk(kk[Ae[57]] % Ae[72]), kk[Ae[71]] = kk[Ae[71]].next, kk[Ae[70]] = kk[Ae[70]] ? kk[Ae[70]].next : Ae[44], kk[Ae[50]] = kk[Ae[50]] ? kk[Ae[50]].next : Ae[44]);
          return kk[Ae[5]] && (kk[Ae[71]].next = new mk(kk[Ae[5]])), kk[Ae[4]].next
        }, console.log(kk[Ae[5]]))
      }(), kk[Ae[1]] >= mk), we = (...kk) => {
        function mk(...kk) {
          return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
            for (fe(kk[Ae[13]] = Ae[2], kk[-Ae[75]] = 'PzJ(yhmEx[bHD;|SLaT%FQ6t@kq1UjdWC&49fge"Z7slnI_G<B*5/^r.cN8pK,w+iMVX0{}Yv:]o3A#O2)>`?=u!$~R', kk[Ae[73]] = "" + (kk[Ae[1]] || ""), kk[Ae[74]] = kk[Ae[73]].length, kk[Ae[43]] = [], kk[Ae[8]] = Ae[1], kk[Ae[76]] = Ae[1], kk[Ae[7]] = -Ae[2]), kk[Ae[3]] = Ae[1]; kk[Ae[3]] < kk[Ae[74]]; kk[Ae[3]]++)
              if (kk[Ae[6]] = kk[-Ae[75]].indexOf(kk[Ae[73]][kk[Ae[3]]]), kk[Ae[6]] !== -Ae[2])
                if (kk[Ae[7]] < Ae[1]) kk[Ae[7]] = kk[Ae[6]];
                else {
                  fe(kk[Ae[7]] += kk[Ae[6]] * Ae[36], kk[Ae[8]] |= kk[Ae[7]] << kk[Ae[76]], kk[Ae[76]] += (kk[Ae[7]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                  do {
                    fe(kk[Ae[43]].push(kk[Ae[8]] & Ae[12]), kk[Ae[8]] >>= Ae[11], kk[Ae[76]] -= Ae[11])
                  } while (kk[Ae[76]] > Ae[28]);
                  kk[Ae[7]] = -Ae[2]
                } return kk[Ae[7]] > -Ae[2] && kk[Ae[43]].push((kk[Ae[8]] | kk[Ae[7]] << kk[Ae[76]]) & Ae[12]), ye(kk[Ae[43]])
          }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
        }
        kk[Ae[13]] = Ae[15];
        const Gk = crypto[mk(142) + mk(143) + mk(144)](new Uint8Array(Oe)),
          Qk = De[Ae[4]][mk(145) + mk(146)](kk[Ae[2]], {
            [mk(147)]: Ae[2]
          });
        Ye(hk(kk[Ae[1]]), Gk, Ae[2], Qk);
        const ck = new Uint8Array(Oe + Qk[mk(148)]);
        return fe(ck[mk(Ae[77])](Gk), ck[mk(Ae[77])](Qk, Oe)), ck
      }, Ee = (...kk) => {
        function mk(...kk) {
          return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
            for (fe(kk[Ae[13]] = Ae[2], kk[Ae[5]] = 'L"jasu:0c4UfpXK$`J,RIHG)Mi!|drQbv.o/(]}%OZm[l#FW^E1Dt?@Tgz3qehCS8P<w&BYx;k9{5=*Nyn7A~+2_>6V', kk[Ae[15]] = "" + (kk[Ae[1]] || ""), kk[Ae[57]] = kk[Ae[15]].length, kk[Ae[43]] = [], kk[Ae[8]] = Ae[1], kk[Ae[50]] = Ae[1], kk[Ae[28]] = -Ae[2]), kk[Ae[78]] = Ae[1]; kk[Ae[78]] < kk[Ae[57]]; kk[Ae[78]]++)
              if (kk[-Ae[79]] = kk[Ae[5]].indexOf(kk[Ae[15]][kk[Ae[78]]]), kk[-Ae[79]] !== -Ae[2])
                if (kk[Ae[28]] < Ae[1]) kk[Ae[28]] = kk[-Ae[79]];
                else {
                  fe(kk[Ae[28]] += kk[-Ae[79]] * Ae[36], kk[Ae[8]] |= kk[Ae[28]] << kk[Ae[50]], kk[Ae[50]] += (kk[Ae[28]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                  do {
                    fe(kk[Ae[43]].push(kk[Ae[8]] & Ae[12]), kk[Ae[8]] >>= Ae[11], kk[Ae[50]] -= Ae[11])
                  } while (kk[Ae[50]] > Ae[28]);
                  kk[Ae[28]] = -Ae[2]
                } return kk[Ae[28]] > -Ae[2] && kk[Ae[43]].push((kk[Ae[8]] | kk[Ae[28]] << kk[Ae[50]]) & Ae[12]), ye(kk[Ae[43]])
          }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
        }
        if (kk[Ae[13]] = Ae[15], kk[Ae[2]][mk(Ae[48])] < Oe) throw new Error(Gk);
        const Qk = new Uint8Array(kk[Ae[2]][mk(Ae[80])](Oe));
        Ye(hk(kk[Ae[1]]), kk[Ae[2]][mk(Ae[80])](Ae[1], Oe), Ae[2], Qk);
        const ck = new(De[Ae[4]][mk(152) + Ae[53]])({
          [mk(153)]: !0
        });
        if (ck[mk(154)](Qk), ck[mk(155)] || !ck[mk(156)]) {
          function xk(...kk) {
            for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = 'kLT]CU#tQVZYqW)g320E&(<6=*j4rdF?8HeDaGOB/Jm1`i.RfMbvXlAPs:_hn7ISocwKp,!%@~>u|zy[^x}+"5$;9{N', kk[Ae[15]] = "" + (kk[Ae[1]] || ""), kk[Ae[57]] = kk[Ae[15]].length, kk[Ae[22]] = [], kk[Ae[53]] = Ae[1], kk[Ae[82]] = Ae[1], kk[Ae[28]] = -Ae[2]), kk[Ae[11]] = Ae[1]; kk[Ae[11]] < kk[Ae[57]]; kk[Ae[11]]++)
              if (kk[-Ae[81]] = kk[Ae[2]].indexOf(kk[Ae[15]][kk[Ae[11]]]), kk[-Ae[81]] !== -Ae[2])
                if (kk[Ae[28]] < Ae[1]) kk[Ae[28]] = kk[-Ae[81]];
                else {
                  fe(kk[Ae[28]] += kk[-Ae[81]] * Ae[36], kk[Ae[53]] |= kk[Ae[28]] << kk[Ae[82]], kk[Ae[82]] += (kk[Ae[28]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                  do {
                    fe(kk[Ae[22]].push(kk[Ae[53]] & Ae[12]), kk[Ae[53]] >>= Ae[11], kk[Ae[82]] -= Ae[11])
                  } while (kk[Ae[82]] > Ae[28]);
                  kk[Ae[28]] = -Ae[2]
                } return kk[Ae[28]] > -Ae[2] && kk[Ae[22]].push((kk[Ae[53]] | kk[Ae[28]] << kk[Ae[82]]) & Ae[12]), ye(kk[Ae[22]])
          }

          function Hk(...kk) {
            return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = xk(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
          }

          function Jk(...kk) {
            function mk(...kk) {
              return kk[Ae[13]] = Ae[2], typeof Ve[kk[Ae[1]]] === Ae[19] ? Ve[kk[Ae[1]]] = function(...kk) {
                for (fe(kk[Ae[13]] = Ae[2], kk[Ae[2]] = 'Zw%vz25|nNh&]XMq=>"GIjCed(*#OgQ8TuF6i?!oy;$xS3[Y`aWB4tH1.P@+/EKl0{D^Apc7}<R:Js)9Vk_mL~r,Ubf', kk[Ae[33]] = "" + (kk[Ae[1]] || ""), kk[Ae[57]] = kk[Ae[33]].length, kk[-Ae[45]] = [], kk[Ae[8]] = Ae[1], kk[Ae[40]] = Ae[1], kk[Ae[85]] = -Ae[2]), kk[Ae[83]] = Ae[1]; kk[Ae[83]] < kk[Ae[57]]; kk[Ae[83]]++)
                  if (kk[Ae[84]] = kk[Ae[2]].indexOf(kk[Ae[33]][kk[Ae[83]]]), kk[Ae[84]] !== -Ae[2])
                    if (kk[Ae[85]] < Ae[1]) kk[Ae[85]] = kk[Ae[84]];
                    else {
                      fe(kk[Ae[85]] += kk[Ae[84]] * Ae[36], kk[Ae[8]] |= kk[Ae[85]] << kk[Ae[40]], kk[Ae[40]] += (kk[Ae[85]] & Ae[39]) > Ae[40] ? Ae[41] : Ae[42]);
                      do {
                        fe(kk[-Ae[45]].push(kk[Ae[8]] & Ae[12]), kk[Ae[8]] >>= Ae[11], kk[Ae[40]] -= Ae[11])
                      } while (kk[Ae[40]] > Ae[28]);
                      kk[Ae[85]] = -Ae[2]
                    } return kk[Ae[85]] > -Ae[2] && kk[-Ae[45]].push((kk[Ae[8]] | kk[Ae[85]] << kk[Ae[40]]) & Ae[12]), ye(kk[-Ae[45]])
              }(ze[kk[Ae[1]]]) : Ve[kk[Ae[1]]]
            }
            kk[Ae[13]] = Ae[1], fe(kk[Ae[86]] = Hk(158) + mk(Ae[62]) + mk(160) + mk(161) + mk(162) + mk(Ae[86]) + "om", kk[-Ae[66]] = mk(164) + mk(Ae[58]) + mk(166) + "?", kk[Ae[4]] = mk(167) + mk(168) + mk(Ae[21]) + mk(Ae[67]) + mk(171) + mk(Ae[14]), kk[Ae[86]].match(kk[-Ae[66]] + kk[Ae[4]]))
          }
          throw Hk(157) + "m" in Fe && Jk(), new Error(Gk)
        }
        return ck[mk(Ae[66])]
      })
    })();
    var re = Gk(42689);
    let se;
    var kX, mX;
    const GX = [8, 0, 1, "i", "c", 35, 232, "g", 169, 6, "d", 255, "length", "b", 2, 223, "e", "undefined", 88, 7, void 0, 182, 3, "a", 63, "fromCodePoint", 12, "push", 243, 9, 91, 126, 8191, 13, 14, 4, 205, 46, 1023, 65536, 89, 10, 55296, 56320, 5, 73, 128, 190, 31, 15, 18, 53, "h", 21, 180, 11, 192, 117, 133, 51, "f", 154, 224, 162, 240, 147, 124, 127, !1, 99, 39, "Tj", 135, 136, null, 220, 141, 198, 65, 233, 131, 132, 134, "version"];

    function QX(...kk) {
      return kk[GX[12]] = GX[2], typeof VX !== GX[17] && VX ? (new VX).decode(new zX(kk[GX[1]])) : typeof AX !== GX[17] && AX ? AX.from(kk[GX[1]]).toString("utf-8") : fX(kk[GX[1]])
    }

    function hX() {}

    function cX() {
      cX = function() {}
    }

    function xX(kk) {
      const mk = [];
      for (const Gk of Object.keys(kk)) {
        const Qk = kk[Gk];
        for (const kk of Object.keys(Qk)) mk.push({
          Lk: Gk,
          name: kk,
          ...Qk[kk]
        })
      }
      return mk
    }
    cX(kX = {}, mX = ["8S45?)W:,T$(V.u!Zu(5!8Ndj@+;9ip:XF", "~8l0PJ9DR[0.HS.^w7(5NLa(^$,{)WRw9w2%", "5ub;:y,svzc`,iOCTCLI:EF", "v[wcd7r}orAcs", "U({SdWd}H>xx|JJCu@A/{7BkDc,k$iJ,m}!H>lxp:>q:a`*09s", "&ae?{1x}u#uQ~yCMIf:K_L^ZdBozdGY1~JlI|*$%/Twa{SFbWveA+SF", 'ptpk~)]2a3H{Z4(MnA#?"YMs"D7<1E+&q.tcL@,s', "La@uj!&zKzm_lJ#vWUoA", "E(Zmar{d~d", "s`+?AqeVVObVMR@o", "S$IucDH1bM", ",0,kAq6kfabkE!,I#@U].Jd1*PV=yz61Yudn!`MZWcqOVE88", "jCVcSjtY(Tjf`K;Z", "j+D%aC5D~@IQ*4tbeEjP1*l&9zhUno*GnC*u", 'g?sA`N^%8r:IS!xo*^Xk5D**Kc"', 'ev_KGcoocT"VOBn!tSup]2%jj@h+ByT1!^gk@}&Z%rrxs', "1(;A&c@&X@?31.8IQ(UIujXA{B8", "h?K7WSk}NT*IM1PO_+jA*@oT.uI%c`(I4[Rub`m1Ou:M51|IW+eA", "}8^ny;BPsu[G=r&I[c.~1c;pNcdCyoDY}C/KmSwdpxt3*BOG/M@`[~G*)P#9s", "UvM?S~KTZZL{=B{+1c4m9k%2$E=H?ix8+cNI,*1pbvy", ';?X]"ytztv#8ryHYqE8#E}e}}@tn5;=OAtr:?,kp9vrEc+AO', "6Q/k>WEs5T^%W0YIm[n7+t&lgzbE0848Q]FuBtK1MfhU4jPZAs", "]?/AT,aO4tL{b`l&kJ4;PjO1$QD{PNg<(8Yn[{TdxZ", 'S.WPa_[ZbQ~ILJeH/LOGt_jzWTM_".', ">()7,iBkev7:21s9nH8#lL(A}@u9#8P", "=?17mXI&n3[idW],<[D%o!W%0BO2jKSo.u2StU4pBEMQ~z(!", "WU#m=Dao:xII[~zv", "SIH:A2QYVO6T>;!!qUbGok}dK", "!QqkEC!rZdJ`#5`C)C17#t;oid>/jVYIoc,ACk>:|drks", "=b9|gldo>z", "cwN7~rQ?pO", 'NI/``)"k}[xHN[#0}dSu&3n:A', "bwH#Btm1Qc:_r!1oUMb)HwdPZZ_+&;!+AKB%@fc}[OUxs", "Ct9uX~7oMdr$noW&R[c/6cAoez?H!zFO;(Z:?@o4", "d`Hn&`3r0Q0rG~=OS?s", "{3Yn??)@j[*kryFO~F", "s^Su5_wOa$", 'T]B{}nj?crFXq0S+7II]JN]2or"2I0[', "QuMp+ld1XOe7/G&I905%_Lbk>TP(|`RvNBH7HSls{QPA{.T9&t`?;1:DnB", "&?vI;7>:lr*$,0~HO:{7FN5DidC2E.1!:d9|:W&*)QckWUY+@u3]u{F", "#9<HcU+Y^EyH;E1OK^.", "i]D%crHPXD_U#5", "Bdq%RkKpDTzykGm1&9Z:|cCp[OJ`nKH9:f/A$q$z%", ';c6n(/rw">_$^Bz,~tg`|*>Z.Z', "wQlk+wKo6a?V`+[", "$SPcN{Es", ",Sf%+*|tKcY", "2]%uLV`%%", "^QqKLix7Cf.9T.Iod0xmYl(7yDD{]KeCEBgkPfiC7vj$z1JGQA.", "gCou5_vPJdq@sfs1YC5#|E>%}OZ_iUrbQH2/[2pk%TBCazL0eF", "Yc</GY3k~Z%(ffAo/E[c5jkO,rV1J.%+!89H5j[+.tGrS0pbE.a/v~F", "ECuAH*mO~@j`s", "6$9Hk@y9F[1;KG.+i]p/^U[sT@l~{E%8iIcIK_h%XPMaLR<Ccu=5k@J4", "ZS%k=7.@{P(nwGtHD?5IIXF", "P`d:Vtj:+v)PP,gY<dT]NE,tKtHGKS,Zn8}KJ`_zAZ.cazf&nB4", "RS>7X{]?hQgn^.X,17spmSWt=fF;yozG,ujc<lzsbEw", "g?]c3_OVUruu0yrHB[N5Vj=s", ")BsG0w.z2cFXP,kCFceu", "yQj?FqJpuvM;}rkG{IIK/,bw)Q7V=Gn0{CT]l{5+jf?H1.%8z@K5", 'C.aK%D"oC[$805}Zx?NDA1h&/ve1,44ohJU]{{c})3inF', "=IRp5J_?VfrU3GpM87.5Zj,t[>V17+&I5ORuO1St~[QDG!r1eLF?dq/s", "P(6P#1jz1t}H)U!o~IU/@r[sYT`VvfCpsO|?dJF", "9uh?L@o}%/]]ErIM:S*KGltYM[!{cr%8JIg`^`**+Q3V8yH9!^X{q~F", "}AMcg!Ok[>AA1*abTu4", "6v|AT,=&hQ(YU`lY=c</hLKp9TI_mGgw", "A73usjFUxdpoUj::/9l0|wB4EPH%e[h:`I.", "#(QAKJvo`fPRh1WGo^|)by{oT@+Q^42O6F", "0}8IHExd1ZYC`;~w4>sXqk/*Ifv2b`|8Ea}HRj#1LE~Ys", "=a9`_Si}wv~EsJq&E.cIm(uzK", "VI!H1V@YFO,BQJ8I$(<{:", "Mwk#:WQ?LB;=0iI9P}G7^?HOA", "JtyIFfn?Mc?>I~q&eLq`!(3pnD$zsRz", '@a?;j{]2`ti}zRp1g]0GFJbk"E5AQ;LG+c8IiWh%uBi5:JlYbMp%J,6wlZF*s', "Ou,u~(F", "]3Ym^i,s", ".m=n=C=s", "18<{h|%2I>)=T.z!$}D%>l:YK", "]boA/}3pm@=@Erlwt?Ruuj#Ty$xUs", "gCmp1*KqyEpkr8s^T8y#o~8Z`@I/N*SI7LqKB", "D._{W2@&y3J3!`ToJt=#KCw4", "6v@`YY>%#ML{N1>HeMVu", '<vSuS1,s_OprU`<HS$aKJ?qa"B._,BMwGuz/eSQ)<TNDP,RGgB~m3?E&Q[', '*c!KujyYBO{n;o"Z+u6mUJ"wlr`aczYMHS!/*)Z%lTj@=!W&:s', 'jQxn<2}d4dh}dWGMBw|)ISt&_DI;B5"+_+d#+*v7s@+.%iiCUI@u', "lAAI]1>s|x54wSJCeM4", "VB?;;13OXP|QzRGM5un0iLKoHM@>SrnGo(D%[7X7)$u;Oja1_F", "H0}IWELYKZEE^Ud", "/uRp|*(rFOq@s", ":d@K&`s)`tC;^E#", "~.b?gSF", ">vb)yDFUM@l=*.u0w8b?Q,XCFt1J|K~GNJ!`}rdPi[KrxzNG{B.", 'gQoGQJ"d!rO_qB*,ktRpJ@yYF[', "Z7(#HEOrs[tKvEl&M^F|F;2:M[T@[!F^}d.", '6.):+k:tf3NOnf|MhD.~H!<}oM]$dWQ1R?E#D,{AjO1%EB|bWQ"#', "%7L%C`0kJ[N+PSpbK[Y:2f/&UzHrs", ')8IK?n(q1cH/r+0H"Mz7<t"dEa6Uyf?CD0SuBjl&I@,%<5', "kwcKpk)znPq:@!FpOt`G>~edrB6n*Un,3L=D(}#Umx4z=!y:Gs", "iAn7%jdPSv%r08(IA9H#", "7bMXllSs3M!_<8R,{BEDhLC1[f}aDK4Mna%kcrts.d", "]B20C(wV$QlUN1VGDda/yC_s%", '"0Tc]_Zj/zyB)B<HmJ9kp', "%S200t,*xuI_W!Vw|u1njtAppx,EwWob`?OG|c>:fEj}C`kCjQ^m0", "kJ>/^idk[d?$4j2Itcg`&`Y)HBSstR;8L9y/Af|&7$H", "u0;u57:Z~cT>`JdZ>?bGitj?`uM(E[;Z", "#@u;s}<o|[Q+0jW&M?8H_/WYAz0/kEvw8(/u2/COQuc]FR5ZD93AR1zjK", '}u4m9!1pDc"23JwI5^ec/iHofE%R]ow0.u6?M', "b^9|P{E9`di5RWHYya5/dJW%A", "F7p/?3_&Rf6Z_45O3B@u$2@::xrx+13CF@U]+{]s", "C?<|cUdkTfW=aBEHiHFAM", "10B{n{io<z?Vs", "uw$:A2~O{D8", "[t^:!yIjRd]Vhj`,19oAw*g&8rbYI!cwM?h?<k>zRuyk%~d", "fQFX4q)zbEP(rrFOgM4)a7CTmO$ySr=Is``AwcTO.", "fJL/77#rL3IEA57It(;AmE^s", "T?20lLWs", "1~%xEQrD", "F0n1:?S>", "w(I|rP3>", "9Q1]0KA", "!]%s,|<>", "]BXk&zN>", "#HI6W?_>", "#H#1]", "N~%xu!Av2q687^nUc~Zy^*]", '0kz24N158KP;FbrwB}{.V1XM#!+U"<=', 'iO&^L;"mB%*[r)QGtOJE)db', "NZ/x~v#m(^[g,GbTU+?jP#903koware", "0kz24N158KdG2P?Xxvz.2oj5N0K", "T>cbU@`", "<k*ADaG7", "ZV(.", "Gr*U*", "pfHz@[/]", "4[:U(PE]", "2z0?k", "4[:U9.6]", "c6x;l", "kgr?>fPH", "5Im~..yH", "m[k2$e_H", "n_p~B[D]", "Ef~r9xNN", "#?zfP<+I", "#Hor", "BfpBdO}?Bx", "BfO3QW/]", "Bgj?", 'V{2s"/f]', "Bg$;"]), cX(WX = function(...kk) {
        cX(kk[GX[12]] = GX[1], kk[-GX[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], kk[GX[13]] = GX[20], kk[GX[14]] = []);
        try {
          cX(kk[GX[13]] = Object, kk[GX[14]][GX[27]]("".__proto__.constructor.name))
        } catch (mX) {}
        kk: for (kk[GX[10]] = GX[1]; kk[GX[10]] < kk[-GX[15]][GX[12]]; kk[GX[10]]++) try {
          for (kk[GX[13]] = kk[-GX[15]][kk[GX[10]]](), kk[GX[16]] = GX[1]; kk[GX[16]] < kk[GX[14]][GX[12]]; kk[GX[16]]++)
            if (typeof kk[GX[13]][kk[GX[14]][kk[GX[16]]]] === GX[17]) continue kk;
          return kk[GX[13]]
        } catch (mX) {}
        return kk[GX[13]] || this
      }() || {}, VX = WX.TextDecoder, zX = WX.Uint8Array, AX = WX[GX[71]], yX = WX.String || String, FX = WX.Array || Array, fX = function(...kk) {
        return cX(kk[GX[12]] = GX[1], kk[-GX[18]] = new FX(GX[46]), kk[GX[19]] = yX[GX[25]] || yX.fromCharCode, kk[-GX[21]] = []),
          function(...mk) {
            for (cX(mk[GX[12]] = GX[2], mk[GX[23]] = GX[20], mk[GX[13]] = GX[20], mk[GX[22]] = mk[GX[1]][GX[12]], kk[-GX[21]][GX[12]] = GX[1]), mk[GX[10]] = GX[1]; mk[GX[10]] < mk[GX[22]];) cX(mk[GX[13]] = mk[GX[1]][mk[GX[10]]++], mk[GX[13]] <= GX[67] ? mk[GX[23]] = mk[GX[13]] : mk[GX[13]] <= GX[15] ? mk[GX[23]] = (mk[GX[13]] & GX[48]) << GX[9] | mk[GX[1]][mk[GX[10]]++] & GX[24] : mk[GX[13]] <= 239 ? mk[GX[23]] = (mk[GX[13]] & GX[49]) << GX[26] | (mk[GX[1]][mk[GX[10]]++] & GX[24]) << GX[9] | mk[GX[1]][mk[GX[10]]++] & GX[24] : yX[GX[25]] ? mk[GX[23]] = (mk[GX[13]] & GX[19]) << GX[50] | (mk[GX[1]][mk[GX[10]]++] & GX[24]) << GX[26] | (mk[GX[1]][mk[GX[10]]++] & GX[24]) << GX[9] | mk[GX[1]][mk[GX[10]]++] & GX[24] : (mk[GX[23]] = GX[24], mk[GX[10]] += GX[22]), kk[-GX[21]][GX[27]](kk[-GX[18]][mk[GX[23]]] || (kk[-GX[18]][mk[GX[23]]] = kk[GX[19]](mk[GX[23]]))));
            return kk[-GX[21]].join("")
          }
      }()),
      function(...kk) {
        return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = function(...kk) {
          for (cX(kk[GX[12]] = GX[2], kk[GX[5]] = 'Fs4.K5A%Pu#$dzB[RMOZv><9o+0GH:pIm|CY18!,w&b^"L}*J`~?kDc/3trEfya@TQx=(2US;]7){nX_VjiWNlqgeh6', kk[GX[0]] = "" + (kk[GX[1]] || ""), kk[GX[4]] = kk[GX[0]].length, kk[GX[10]] = [], kk[-GX[8]] = GX[1], kk[GX[9]] = GX[1], kk[GX[7]] = -GX[2]), kk[GX[3]] = GX[1]; kk[GX[3]] < kk[GX[4]]; kk[GX[3]]++)
            if (kk[GX[6]] = kk[GX[5]].indexOf(kk[GX[0]][kk[GX[3]]]), kk[GX[6]] !== -GX[2])
              if (kk[GX[7]] < GX[1]) kk[GX[7]] = kk[GX[6]];
              else {
                cX(kk[GX[7]] += kk[GX[6]] * GX[30], kk[-GX[8]] |= kk[GX[7]] << kk[GX[9]], kk[GX[9]] += (kk[GX[7]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                do {
                  cX(kk[GX[10]].push(kk[-GX[8]] & GX[11]), kk[-GX[8]] >>= GX[0], kk[GX[9]] -= GX[0])
                } while (kk[GX[9]] > GX[19]);
                kk[GX[7]] = -GX[2]
              } return kk[GX[7]] > -GX[2] && kk[GX[10]].push((kk[-GX[8]] | kk[GX[7]] << kk[GX[9]]) & GX[11]), QX(kk[GX[10]])
        }(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
      }(114) in hX && function() {
        var kk = function(kk) {
          var mk, Gk, Qk, hk, ck = kk.length;
          for (cX(mk = [], Gk = GX[1]), Qk = GX[1]; Qk < ck; Qk++) mk.push(Qk !== GX[1] && kk[Qk] > kk[Qk - GX[2]] ? mk[Qk - GX[2]] + GX[2] : GX[2]);
          for (hk = ck - GX[2]; hk >= GX[1]; hk--) hk !== ck - GX[2] && kk[hk] > kk[hk + GX[2]] && (mk[hk] = Math.max(mk[hk], mk[hk + GX[2]] + GX[2])), Gk += mk[hk];
          return Gk
        };
        console.log(kk)
      }(), (() => {
        function kk(...kk) {
          return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = function(...kk) {
            for (cX(kk[GX[12]] = GX[2], kk[GX[23]] = '`D7:n!|r.LJv=I$V30[X4ucl5ZB,G)*A2@"iSwQ>kmCq9~&fObK{%Rdx/tWP}<j#8+;s?p]oa_1(N^FEUMyz6gThHeY', kk[-GX[28]] = "" + (kk[GX[1]] || ""), kk[GX[4]] = kk[-GX[28]].length, kk[GX[35]] = [], kk[GX[31]] = GX[1], kk[-GX[19]] = GX[1], kk[GX[19]] = -GX[2]), kk[GX[3]] = GX[1]; kk[GX[3]] < kk[GX[4]]; kk[GX[3]]++)
              if (kk[GX[29]] = kk[GX[23]].indexOf(kk[-GX[28]][kk[GX[3]]]), kk[GX[29]] !== -GX[2])
                if (kk[GX[19]] < GX[1]) kk[GX[19]] = kk[GX[29]];
                else {
                  cX(kk[GX[19]] += kk[GX[29]] * GX[30], kk[GX[31]] |= kk[GX[19]] << kk[-GX[19]], kk[-GX[19]] += (kk[GX[19]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                  do {
                    cX(kk[GX[35]].push(kk[GX[31]] & GX[11]), kk[GX[31]] >>= GX[0], kk[-GX[19]] -= GX[0])
                  } while (kk[-GX[19]] > GX[19]);
                  kk[GX[19]] = -GX[2]
                } return kk[GX[19]] > -GX[2] && kk[GX[35]].push((kk[GX[31]] | kk[GX[19]] << kk[-GX[19]]) & GX[11]), QX(kk[GX[35]])
          }(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
        }
        kk(115) in hX && function() {
          ! function(...mk) {
            function Gk(...kk) {
              for (cX(kk[GX[12]] = GX[2], kk[GX[23]] = [], kk[GX[36]] = GX[1], kk[-GX[37]] = kk[GX[1]].length, kk[GX[10]] = GX[20], kk[GX[2]] = GX[20]); kk[GX[36]] < kk[-GX[37]];) cX(kk[GX[10]] = kk[GX[1]].charCodeAt(kk[GX[36]]++), kk[GX[10]] >= GX[42] && kk[GX[10]] <= 56319 && kk[GX[36]] < kk[-GX[37]] ? (kk[GX[2]] = kk[GX[1]].charCodeAt(kk[GX[36]]++), (64512 & kk[GX[2]]) == GX[43] ? kk[GX[23]].push(((kk[GX[10]] & GX[38]) << GX[41]) + (kk[GX[2]] & GX[38]) + GX[39]) : (kk[GX[23]].push(kk[GX[10]]), kk[GX[36]]--)) : kk[GX[23]].push(kk[GX[10]]));
              return kk[GX[23]]
            }

            function Qk(...kk) {
              for (cX(kk[GX[12]] = GX[2], kk[GX[2]] = kk[GX[1]].length, kk[GX[13]] = -GX[2], kk[-GX[34]] = GX[20], kk[GX[10]] = ""); ++kk[GX[13]] < kk[GX[2]];) kk[-GX[34]] = kk[GX[1]][kk[GX[13]]], kk[-GX[34]] > 65535 && cX(kk[-GX[34]] -= GX[39], kk[GX[10]] += mk[-GX[40]](kk[-GX[34]] >>> GX[41] & GX[38] | GX[42]), kk[-GX[34]] = GX[43] | kk[-GX[34]] & GX[38]), kk[GX[10]] += mk[-GX[40]](kk[-GX[34]]);
              return kk[GX[10]]
            }

            function hk(...kk) {
              if (kk[GX[12]] = GX[2], kk[GX[1]] >= GX[42] && kk[GX[1]] <= 57343) {
                function mk(...kk) {
                  for (cX(kk[GX[12]] = GX[2], kk[-GX[44]] = 'AB>FZiCDkLsO3%YQN*8nUM?c.]yvtJK91pHV2xej<,`0/5d{SXb(I6_R)uGqf!@;7hTr~=}:P+W#o|gmzl$4waE[&^"', kk[GX[13]] = "" + (kk[GX[1]] || ""), kk[GX[22]] = kk[GX[13]].length, kk[GX[10]] = [], kk[GX[44]] = GX[1], kk[GX[45]] = GX[1], kk[GX[19]] = -GX[2]), kk[GX[0]] = GX[1]; kk[GX[0]] < kk[GX[22]]; kk[GX[0]]++)
                    if (kk[GX[3]] = kk[-GX[44]].indexOf(kk[GX[13]][kk[GX[0]]]), kk[GX[3]] !== -GX[2])
                      if (kk[GX[19]] < GX[1]) kk[GX[19]] = kk[GX[3]];
                      else {
                        cX(kk[GX[19]] += kk[GX[3]] * GX[30], kk[GX[44]] |= kk[GX[19]] << kk[GX[45]], kk[GX[45]] += (kk[GX[19]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                        do {
                          cX(kk[GX[10]].push(kk[GX[44]] & GX[11]), kk[GX[44]] >>= GX[0], kk[GX[45]] -= GX[0])
                        } while (kk[GX[45]] > GX[19]);
                        kk[GX[19]] = -GX[2]
                      } return kk[GX[19]] > -GX[2] && kk[GX[10]].push((kk[GX[44]] | kk[GX[19]] << kk[GX[45]]) & GX[11]), QX(kk[GX[10]])
                }

                function Gk(...kk) {
                  return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = mk(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
                }
                throw Error(Gk(116) + Gk(GX[57]) + Gk(118) + kk[GX[1]].toString(16).toUpperCase() + (Gk(119) + Gk(120) + Gk(121) + Gk(122)))
              }
            }

            function ck(...kk) {
              return kk[GX[12]] = GX[14], mk[-GX[40]](kk[GX[1]] >> kk[GX[2]] & GX[24] | GX[46])
            }

            function xk(...kk) {
              return kk[GX[12]] = GX[2], (4294967168 & kk[GX[1]]) == GX[1] ? mk[-GX[40]](kk[GX[1]]) : (kk[GX[47]] = "", (4294965248 & kk[GX[1]]) == GX[1] ? kk[GX[47]] = mk[-GX[40]](kk[GX[1]] >> GX[9] & GX[48] | GX[56]) : (4294901760 & kk[GX[1]]) == GX[1] ? cX(hk(kk[GX[1]]), kk[GX[47]] = mk[-GX[40]](kk[GX[1]] >> GX[26] & GX[49] | GX[62]), kk[GX[47]] += ck(kk[GX[1]], GX[9])) : (4292870144 & kk[GX[1]]) == GX[1] && cX(kk[GX[47]] = mk[-GX[40]](kk[GX[1]] >> GX[50] & GX[19] | GX[64]), kk[GX[47]] += ck(kk[GX[1]], GX[26]), kk[GX[47]] += ck(kk[GX[1]], GX[9])), kk[GX[47]] += mk[-GX[40]](kk[GX[1]] & GX[24] | GX[46]), kk[GX[47]])
            }

            function Hk(...kk) {
              for (cX(kk[GX[12]] = GX[2], kk[GX[2]] = Gk(kk[GX[1]]), kk[GX[14]] = kk[GX[2]].length, kk[GX[22]] = -GX[2], kk[GX[10]] = GX[20], kk[GX[44]] = ""); ++kk[GX[22]] < kk[GX[14]];) cX(kk[GX[10]] = kk[GX[2]][kk[GX[22]]], kk[GX[44]] += xk(kk[GX[10]]));
              return kk[GX[44]]
            }

            function Jk(...Gk) {
              if (Gk[GX[12]] = GX[1], mk[GX[13]] >= mk[GX[4]]) {
                function Qk(...kk) {
                  for (cX(kk[GX[12]] = GX[2], kk[-GX[54]] = ']PdDrqhRmHCUkF=BWN}fu4[gvaSt|wZyx?7n&{>z~(;$s#OL,cQ+o_lV`i9e/^02j61Ib@TX:EA3!JY58KM%*p.)<G"', kk[-GX[51]] = "" + (kk[GX[1]] || ""), kk[GX[53]] = kk[-GX[51]].length, kk[GX[55]] = [], kk[GX[44]] = GX[1], kk[GX[9]] = GX[1], kk[GX[7]] = -GX[2]), kk[GX[52]] = GX[1]; kk[GX[52]] < kk[GX[53]]; kk[GX[52]]++)
                    if (kk[GX[29]] = kk[-GX[54]].indexOf(kk[-GX[51]][kk[GX[52]]]), kk[GX[29]] !== -GX[2])
                      if (kk[GX[7]] < GX[1]) kk[GX[7]] = kk[GX[29]];
                      else {
                        cX(kk[GX[7]] += kk[GX[29]] * GX[30], kk[GX[44]] |= kk[GX[7]] << kk[GX[9]], kk[GX[9]] += (kk[GX[7]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                        do {
                          cX(kk[GX[55]].push(kk[GX[44]] & GX[11]), kk[GX[44]] >>= GX[0], kk[GX[9]] -= GX[0])
                        } while (kk[GX[9]] > GX[19]);
                        kk[GX[7]] = -GX[2]
                      } return kk[GX[7]] > -GX[2] && kk[GX[55]].push((kk[GX[44]] | kk[GX[7]] << kk[GX[9]]) & GX[11]), QX(kk[GX[55]])
                }

                function hk(...kk) {
                  return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = Qk(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
                }
                throw Error(hk(123))
              }
              if (cX(Gk[GX[23]] = mk[GX[10]][mk[GX[13]]] & GX[11], mk[GX[13]]++), (Gk[GX[23]] & GX[56]) == GX[46]) return Gk[GX[23]] & GX[24];
              throw Error(kk(GX[66]))
            }

            function dk(...Gk) {
              if (cX(Gk[GX[12]] = GX[1], Gk[GX[61]] = GX[20], Gk[-GX[63]] = GX[20], Gk[GX[65]] = GX[20], Gk[GX[22]] = GX[20], Gk[GX[57]] = GX[20]), mk[GX[13]] > mk[GX[4]]) {
                function Qk(...kk) {
                  for (cX(kk[GX[12]] = GX[2], kk[GX[59]] = 'b3xHK%gnUY#G/kP|9i5`L.hqmFc}v{JE^zrQS>f@ODNX!=j+(t]CVo~u_RWMI)4Be*1y6w82$A"a;,pT[0Z&ds<?7:l', kk[GX[13]] = "" + (kk[GX[1]] || ""), kk[-GX[58]] = kk[GX[13]].length, kk[GX[35]] = [], kk[GX[16]] = GX[1], kk[GX[60]] = GX[1], kk[GX[19]] = -GX[2]), kk[GX[52]] = GX[1]; kk[GX[52]] < kk[-GX[58]]; kk[GX[52]]++)
                    if (kk[GX[3]] = kk[GX[59]].indexOf(kk[GX[13]][kk[GX[52]]]), kk[GX[3]] !== -GX[2])
                      if (kk[GX[19]] < GX[1]) kk[GX[19]] = kk[GX[3]];
                      else {
                        cX(kk[GX[19]] += kk[GX[3]] * GX[30], kk[GX[16]] |= kk[GX[19]] << kk[GX[60]], kk[GX[60]] += (kk[GX[19]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                        do {
                          cX(kk[GX[35]].push(kk[GX[16]] & GX[11]), kk[GX[16]] >>= GX[0], kk[GX[60]] -= GX[0])
                        } while (kk[GX[60]] > GX[19]);
                        kk[GX[19]] = -GX[2]
                      } return kk[GX[19]] > -GX[2] && kk[GX[35]].push((kk[GX[16]] | kk[GX[19]] << kk[GX[60]]) & GX[11]), QX(kk[GX[35]])
                }

                function ck(kk) {
                  return typeof kX[kk] === GX[17] ? kX[kk] = Qk(mX[kk]) : kX[kk]
                }
                throw Error(ck(125))
              }
              if (mk[GX[13]] == mk[GX[4]]) return GX[68];
              if (cX(Gk[GX[61]] = mk[GX[10]][mk[GX[13]]] & GX[11], mk[GX[13]]++), (Gk[GX[61]] & GX[46]) == GX[1]) return Gk[GX[61]];
              if ((Gk[GX[61]] & GX[62]) == GX[56]) {
                if (cX(Gk[-GX[63]] = Jk(), Gk[GX[57]] = (Gk[GX[61]] & GX[48]) << GX[9] | Gk[-GX[63]]), Gk[GX[57]] >= GX[46]) return Gk[GX[57]];
                {
                  function xk(kk) {
                    var mk, Gk, Qk, hk, ck, xk, Hk, Jk = 'ufOtXkLbjRAdeFnPJND9~V|Qm@U`;=)zxla$yTBhZi6KI!CH1G^?5&Ecp.q[+rM3(og8%7YSsW#:v],}w04/2"_><*{';
                    for (cX(mk = "" + (kk || ""), Gk = mk.length, Qk = [], hk = GX[1], ck = GX[1], xk = -GX[2]), Hk = GX[1]; Hk < Gk; Hk++) {
                      var dk = Jk.indexOf(mk[Hk]);
                      if (dk !== -GX[2])
                        if (xk < GX[1]) xk = dk;
                        else {
                          cX(xk += dk * GX[30], hk |= xk << ck, ck += (xk & GX[32]) > GX[18] ? GX[33] : GX[34]);
                          do {
                            cX(Qk.push(hk & GX[11]), hk >>= GX[0], ck -= GX[0])
                          } while (ck > GX[19]);
                          xk = -GX[2]
                        }
                    }
                    return xk > -GX[2] && Qk.push((hk | xk << ck) & GX[11]), QX(Qk)
                  }

                  function Hk(...kk) {
                    return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = xk(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
                  }
                  throw Error(Hk(GX[31]))
                }
              }
              if ((Gk[GX[61]] & GX[64]) == GX[62]) {
                if (cX(Gk[-GX[63]] = Jk(), Gk[GX[65]] = Jk(), Gk[GX[57]] = (Gk[GX[61]] & GX[49]) << GX[26] | Gk[-GX[63]] << GX[9] | Gk[GX[65]]), Gk[GX[57]] >= 2048) return hk(Gk[GX[57]]), Gk[GX[57]];
                throw Error(kk(GX[66]))
              }
              if ((248 & Gk[GX[61]]) == GX[64] && (cX(Gk[-GX[63]] = Jk(), Gk[GX[65]] = Jk(), Gk[GX[22]] = Jk(), Gk[GX[57]] = (Gk[GX[61]] & GX[19]) << GX[50] | Gk[-GX[63]] << GX[26] | Gk[GX[65]] << GX[9] | Gk[GX[22]]), Gk[GX[57]] >= GX[39] && Gk[GX[57]] <= 1114111)) return Gk[GX[57]];
              throw Error(kk(GX[67]))
            }

            function Zk(...kk) {
              for (cX(kk[GX[12]] = GX[2], mk[GX[10]] = Gk(kk[GX[1]]), mk[GX[4]] = mk[GX[10]].length, mk[GX[13]] = GX[1], kk[GX[23]] = [], kk[GX[13]] = GX[20]);
                (kk[GX[13]] = dk()) !== GX[68];) kk[GX[23]].push(kk[GX[13]]);
              return Qk(kk[GX[23]])
            }
            cX(mk[GX[12]] = GX[2], mk[-GX[40]] = String.fromCharCode), cX(mk[GX[10]] = GX[20], mk[GX[4]] = GX[20], mk[GX[13]] = GX[20]), cX(mk[GX[1]].version = kk(GX[46]), mk[GX[1]].encode = Hk, mk[GX[1]].decode = Zk)
          }(typeof exports === kk(129) + kk(130) ? this.utf8 = {} : exports)
        }(), se = kk => {
          function mk(kk) {
            return typeof kX[kk] === GX[17] ? kX[kk] = function(...kk) {
              for (cX(kk[GX[12]] = GX[2], kk[-GX[70]] = 'CH]8,>uv?3;o}$pgTFDq6xEb`!l*@kYBUZQN<4w_d=&5^M/ym~+r2.zPAILXfJ{ta"9:SG)[KRej(sW7Onc0h|iV#%1', kk[GX[14]] = "" + (kk[GX[1]] || ""), kk[-GX[69]] = kk[GX[14]].length, kk[GX[10]] = [], kk[GX[16]] = GX[1], kk[GX[9]] = GX[1], kk[GX[19]] = -GX[2]), kk[GX[0]] = GX[1]; kk[GX[0]] < kk[-GX[69]]; kk[GX[0]]++)
                if (kk[GX[29]] = kk[-GX[70]].indexOf(kk[GX[14]][kk[GX[0]]]), kk[GX[29]] !== -GX[2])
                  if (kk[GX[19]] < GX[1]) kk[GX[19]] = kk[GX[29]];
                  else {
                    cX(kk[GX[19]] += kk[GX[29]] * GX[30], kk[GX[16]] |= kk[GX[19]] << kk[GX[9]], kk[GX[9]] += (kk[GX[19]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                    do {
                      cX(kk[GX[10]].push(kk[GX[16]] & GX[11]), kk[GX[16]] >>= GX[0], kk[GX[9]] -= GX[0])
                    } while (kk[GX[9]] > GX[19]);
                    kk[GX[19]] = -GX[2]
                  } return kk[GX[19]] > -GX[2] && kk[GX[10]].push((kk[GX[16]] | kk[GX[19]] << kk[GX[9]]) & GX[11]), QX(kk[GX[10]])
            }(mX[kk]) : kX[kk]
          }
          const Gk = an[GX[71]][mk(GX[80])](kk[mk(GX[81])], kk[mk(GX[58]) + mk(GX[82])], kk[mk(GX[72]) + mk(GX[73])]),
            Qk = Gk[mk(GX[72]) + mk(GX[73])] >= GX[35] ? Gk[mk(137) + mk(138)](GX[1]) : GX[74];
          if (Qk === GX[74] || !(0, re[GX[52]])(Qk)) {
            function Hk(...kk) {
              for (cX(kk[GX[12]] = GX[2], kk[GX[76]] = 'AbI7WxmZrfyJUBhHC~iDj|TN3*8e/M^#V"P4>EOl)w]:tY+p51v_g}Snc[Qa?R=$u@(%Ls6{kX`o,K<!zFq&d092.;G', kk[GX[13]] = "" + (kk[GX[1]] || ""), kk[-GX[75]] = kk[GX[13]].length, kk[GX[10]] = [], kk[GX[44]] = GX[1], kk[GX[9]] = GX[1], kk[GX[7]] = -GX[2]), kk[GX[52]] = GX[1]; kk[GX[52]] < kk[-GX[75]]; kk[GX[52]]++)
                if (kk[GX[3]] = kk[GX[76]].indexOf(kk[GX[13]][kk[GX[52]]]), kk[GX[3]] !== -GX[2])
                  if (kk[GX[7]] < GX[1]) kk[GX[7]] = kk[GX[3]];
                  else {
                    cX(kk[GX[7]] += kk[GX[3]] * GX[30], kk[GX[44]] |= kk[GX[7]] << kk[GX[9]], kk[GX[9]] += (kk[GX[7]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                    do {
                      cX(kk[GX[10]].push(kk[GX[44]] & GX[11]), kk[GX[44]] >>= GX[0], kk[GX[9]] -= GX[0])
                    } while (kk[GX[9]] > GX[19]);
                    kk[GX[7]] = -GX[2]
                  } return kk[GX[7]] > -GX[2] && kk[GX[10]].push((kk[GX[44]] | kk[GX[7]] << kk[GX[9]]) & GX[11]), QX(kk[GX[10]])
            }

            function Jk(...kk) {
              return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = Hk(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
            }

            function dk() {
              const kk = require("path"),
                {
                  version: Gk
                } = require("../../package"),
                {
                  version: Qk
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: hk
                } = require("@redacted/components/package"),
                {
                  sdkVersion: ck
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), kk.resolve(__dirname, mk(140) + function(kk) {
                return typeof kX[kk] === GX[17] ? kX[kk] = function(...kk) {
                  for (cX(kk[GX[12]] = GX[2], kk[GX[78]] = 'TNDMAmFJnfGBOcZQICgPqkXHSsLRehpordbUWVlita)8KzEj+("$?,u9!v|%[w3]_;`~{>x&=y047@12*#6.Y5/}:<^', kk[GX[14]] = "" + (kk[GX[1]] || ""), kk[-GX[77]] = kk[GX[14]].length, kk[GX[63]] = [], kk[-GX[45]] = GX[1], kk[GX[60]] = GX[1], kk[GX[7]] = -GX[2]), kk[GX[52]] = GX[1]; kk[GX[52]] < kk[-GX[77]]; kk[GX[52]]++)
                    if (kk[-GX[79]] = kk[GX[78]].indexOf(kk[GX[14]][kk[GX[52]]]), kk[-GX[79]] !== -GX[2])
                      if (kk[GX[7]] < GX[1]) kk[GX[7]] = kk[-GX[79]];
                      else {
                        cX(kk[GX[7]] += kk[-GX[79]] * GX[30], kk[-GX[45]] |= kk[GX[7]] << kk[GX[60]], kk[GX[60]] += (kk[GX[7]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
                        do {
                          cX(kk[GX[63]].push(kk[-GX[45]] & GX[11]), kk[-GX[45]] >>= GX[0], kk[GX[60]] -= GX[0])
                        } while (kk[GX[60]] > GX[19]);
                        kk[GX[7]] = -GX[2]
                      } return kk[GX[7]] > -GX[2] && kk[GX[63]].push((kk[-GX[45]] | kk[GX[7]] << kk[GX[60]]) & GX[11]), QX(kk[GX[63]])
                }(mX[kk]) : kX[kk]
              }(GX[76]) + "js")
            }
            return mk(139) in hX && dk(), {
              [Jk(142) + Jk(143)]: GX[68],
              [GX[83]]: Qk
            }
          }
          const hk = Gk[mk(144)](GX[35]),
            ck = ae(Qk) ? Ee(Qk, hk) : hk,
            xk = an[GX[71]][mk(GX[80])](ck[mk(GX[81])], ck[mk(GX[58]) + mk(GX[82])], ck[mk(GX[72]) + mk(GX[73])]);
          return {
            [mk(145) + mk(146)]: !0,
            [GX[83]]: Qk,
            [mk(GX[65]) + mk(148)]: xk
          }
        }
      })();
    class HX extends Error {
      constructor(kk) {
        super(`Unsupported recording format: header ${null!==kk&&void 0!==kk?kk:"missing"}, reading v${re.b.join(", v")}`), this.older = void 0, this.older = (0, re.e)(kk)
      }
    }
    const JX = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      dX = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      ZX = ["itemName", "amount", "position", "size", "attributes"],
      jX = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      MX = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "iM", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      nX = ["selectedSlotIndex", "slots"],
      eX = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function XX(kk) {
      return an.Tj.from(Uint8Array.from(kk))
    }

    function UX(kk) {
      return Array.from(kk)
    }

    function gX(kk, mk) {
      return {
        [kk]: {
          x: mk
        }
      }
    }

    function lX(kk) {
      if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
      const mk = Object.keys(kk);
      if (1 !== mk.length) return kk;
      const Gk = kk[mk[0]];
      return null !== Gk && "object" === typeof Gk && !Array.isArray(Gk) && "x" in Gk ? Gk.x : kk
    }

    function pX(kk, mk) {
      return void 0 === mk ? null : Yn.has(kk) ? null === mk ? null : JSON.stringify(mk) : mk
    }

    function qX(kk, mk) {
      return null === mk && Yn.has(kk) ? null : "string" === typeof mk && Yn.has(kk) ? JSON.parse(mk) : mk
    }

    function CX(kk, mk, Gk) {
      return (0, Mm.F)(Gk) ? null : gX(kk, pX(mk, Gk))
    }

    function oX(kk, mk) {
      return (0, Mm.F)(mk) ? null : qX(kk, lX(mk))
    }

    function RX(kk) {
      const mk = {};
      for (const Gk in kk) {
        const Qk = kk[Gk];
        mk[Gk] = void 0 === Qk ? null : Qk
      }
      return mk
    }

    function PX(kk) {
      const mk = {};
      for (const Gk in kk) {
        const Qk = kk[Gk];
        null !== Qk && void 0 !== Qk && (mk[Gk] = Qk)
      }
      return mk
    }

    function LX(kk, mk) {
      return Object.prototype.hasOwnProperty.call(kk, mk)
    }

    function iX(kk, mk) {
      const Gk = {};
      for (const Qk in kk) {
        const hk = kk[Qk];
        Gk[Qk] = mk(hk)
      }
      return Gk
    }

    function IX(kk, mk, Gk) {
      const Qk = [];
      for (let hk = 0; hk < mk.length; hk++) {
        const ck = mk[hk];
        LX(kk, ck) && Qk.push({
          i: hk,
          v: Gk(ck, kk[ck])
        })
      }
      return Qk
    }

    function TX(kk, mk, Gk) {
      const Qk = {};
      for (const hk of kk) {
        const kk = mk[hk.i];
        void 0 !== kk ? Qk[kk] = Gk(kk, hk.v) : console.error(`Unknown Partial field index ${hk.i}`)
      }
      return Qk
    }

    function vX(kk, mk) {
      return (0, Mm.F)(mk) ? null : "iM" === kk ? function(kk) {
        return gX(Nn, IX(kk, jX, ((kk, mk) => CX(de[kk], kk, mk))))
      }(mk) : CX(Je[kk], kk, mk)
    }

    function SX(kk, mk) {
      return (0, Mm.F)(mk) ? null : "iM" === kk ? function(kk) {
        return (0, Mm.F)(kk) ? null : TX(kk, jX, oX)
      }(lX(mk)) : oX(kk, mk)
    }

    function uX(kk) {
      const {
        type: mk,
        ...Gk
      } = kk, Qk = {};
      for (const xk in Gk) {
        const kk = Gk[xk];
        Qk[xk] = pX(xk, kk)
      }
      if ("chunkAdded" === mk || "chunkRemoved" === mk) Qk.rle = XX(Qk.rle);
      else if ("playSound" === mk) {
        const kk = Qk.wk;
        Qk.wk = (0, Mm.F)(kk) ? null : RX(kk)
      } else if ("customKillfeed" === mk) {
        var hk, ck;
        Qk.killer = RX(null !== (hk = Qk.killer) && void 0 !== hk ? hk : {}), Qk.victim = RX(null !== (ck = Qk.victim) && void 0 !== ck ? ck : {})
      }
      return {
        [mk]: Qk
      }
    }

    function DX(kk) {
      const mk = Object.keys(kk)[0],
        Gk = kk[mk],
        Qk = {};
      for (const xk in Gk) {
        const kk = Gk[xk];
        Qk[xk] = qX(xk, kk)
      }
      if ("chunkAdded" === mk || "chunkRemoved" === mk) Qk.rle = UX(Qk.rle);
      else if ("playSound" === mk) {
        const kk = Qk.wk;
        Qk.wk = (0, Mm.F)(kk) ? null : PX(kk)
      } else if ("customKillfeed" === mk) {
        var hk, ck;
        Qk.killer = PX(null !== (hk = Qk.killer) && void 0 !== hk ? hk : {}), Qk.victim = PX(null !== (ck = Qk.victim) && void 0 !== ck ? ck : {})
      } else "animateEntity" === mk && function(kk) {
        const mk = null === kk || void 0 === kk ? void 0 : kk.bc;
        if ((0, Mm.F)(mk)) return;
        for (const Gk in mk) mk[Gk].scale ??= []
      }(Qk.animationScript);
      return {
        type: mk,
        ...Qk
      }
    }

    function aX(kk) {
      var mk, Gk;
      return (0, Mm.F)(kk) ? null : {
        name: kk.name,
        amount: null !== (mk = kk.amount) && void 0 !== mk ? mk : null,
        attributes: JSON.stringify(null !== (Gk = kk.attributes) && void 0 !== Gk ? Gk : {})
      }
    }

    function wX(kk) {
      if ((0, Mm.F)(kk)) return null;
      const mk = kk;
      return {
        name: mk.name,
        amount: mk.amount,
        attributes: JSON.parse(mk.attributes)
      }
    }

    function EX(kk) {
      if ((0, Mm.F)(kk)) return null;
      const mk = Array.isArray(kk.slots),
        Gk = IX(kk, nX, ((kk, mk) => {
          if ((0, Mm.F)(mk)) return null;
          if ("slots" === kk) {
            const kk = Array.isArray(mk) ? function(kk) {
              const mk = {};
              for (let Gk = 0; Gk < kk.length; Gk++) mk[Gk] = kk[Gk];
              return mk
            }(mk) : mk;
            return gX(Qe, function(kk) {
              const mk = {};
              for (const Gk in kk) {
                const Qk = kk[Gk];
                mk[Gk] = aX(Qk)
              }
              return mk
            }(kk))
          }
          return gX(Ge, mk)
        }));
      return {
        fullSlotsArray: mk,
        entries: Gk
      }
    }

    function YX(kk) {
      if ((0, Mm.F)(kk)) return;
      const mk = kk.fullSlotsArray;
      return TX(kk.entries, nX, ((kk, Gk) => {
        if ((0, Mm.F)(Gk)) return null;
        if ("slots" === kk) {
          const kk = function(kk) {
            const mk = {};
            for (const Gk in kk) {
              const Qk = kk[Gk];
              mk[Number(Gk)] = wX(Qk)
            }
            return mk
          }(lX(Gk));
          return mk ? function(kk) {
            const mk = [];
            for (let Gk = 0; Gk < Mm.k; Gk++) mk.push(Gk in kk ? kk[Gk] : null);
            return mk
          }(kk) : kk
        }
        return lX(Gk)
      }))
    }

    function OX(kk) {
      return {
        entities: iX(kk.entities, (kk => IX(kk, MX, vX))),
        items: iX(kk.items, (kk => IX(kk, ZX, ((kk, mk) => CX(Ze[kk], kk, mk))))),
        camera: kk.camera,
        hotbar: EX(kk.hotbar),
        playerHud: (0, Mm.F)(kk.playerHud) ? null : IX(kk.playerHud, eX, ((kk, mk) => (0, Mm.F)(mk) ? null : function(kk, mk) {
          return {
            [kk]: mk
          }
        }("double", mk))),
        effects: (0, Mm.F)(kk.effects) ? null : xX(kk.effects),
        uiElements: IX(kk.uiElements, JX, ((kk, mk) => (0, Mm.F)(mk) ? null : JSON.stringify(mk))),
        environment: IX(kk.environment, dX, ((kk, mk) => CX(je[kk], kk, mk))),
        structuralEvents: kk.structuralEvents.map(uX),
        ephemeralEvents: kk.ephemeralEvents.map(uX)
      }
    }

    function KX(kk) {
      var mk;
      const Gk = {
          entities: iX(kk.entities, (kk => {
            const mk = TX(kk, MX, SX),
              Gk = mk.type ? (0, Dn.o)(mk.type) : null;
            return Gk && (mk.type = "Mesh", mk.meshKind = Gk.meshKind, mk.meshOpts = Gk.meshOpts), mk
          })),
          items: iX(kk.items, (kk => TX(kk, ZX, oX))),
          camera: {
            ...kk.camera,
            charging: null !== (mk = kk.camera.charging) && void 0 !== mk && mk
          },
          uiElements: TX(kk.uiElements, JX, ((kk, mk) => "string" === typeof mk ? JSON.parse(mk) : mk)),
          environment: TX(kk.environment, dX, oX),
          structuralEvents: kk.structuralEvents.map((kk => {
            const mk = DX(kk);
            return "IM" === mk.type ? (mk.fromBlockData ??= null, mk.toBlockData ??= null) : "chunkAdded" !== mk.type && "chunkRemoved" !== mk.type || (mk.sharedBlockData ??= []), mk
          })),
          ephemeralEvents: kk.ephemeralEvents.map((kk => DX(kk)))
        },
        Qk = YX(kk.hotbar);
      return void 0 !== Qk && (Gk.hotbar = Qk), (0, Mm.F)(kk.playerHud) || (Gk.playerHud = TX(kk.playerHud, eX, ((kk, mk) => (0, Mm.F)(mk) ? null : function(kk) {
        if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
        const mk = Object.keys(kk);
        return 1 !== mk.length || "int" !== mk[0] && "double" !== mk[0] ? kk : kk[mk[0]]
      }(mk)))), (0, Mm.F)(kk.effects) || (Gk.effects = function(kk) {
        const mk = {};
        for (const ck of kk) {
          var Gk, Qk, hk;
          mk[ck.Lk] || (mk[ck.Lk] = {}), mk[ck.Lk][ck.name] = {
            icon: ck.icon,
            level: ck.level,
            displayName: null !== (Gk = ck.displayName) && void 0 !== Gk ? Gk : null,
            endTick: null !== (Qk = ck.endTick) && void 0 !== Qk ? Qk : null,
            showInNametag: null === (hk = ck.showInNametag) || void 0 === hk || hk
          }
        }
        return mk
      }(kk.effects)), Gk
    }
    let bX, tX;
    var BX, NX, WX, VX, zX, AX, yX, FX, fX;
    const rX = [2, 0, 1, 189, "c", "a", 9, "g", 150, 198, 4, 8, 255, "length", 236, "b", "f", "undefined", void 0, "d", 194, 63, 6, "fromCodePoint", 7, 12, "push", 171, 3, 97, 34, "i", 91, 5, 8191, 88, 13, 14, 226, null, 99, "e", 59, 39, "h", 156, 26, 172, 89, 110, 182, 185, 204, 126, !1, !0, "Tj", 148, 18, 149, 218, 164, "version"];

    function sX(...kk) {
      return kk[rX[13]] = rX[2], typeof VX !== rX[17] && VX ? (new VX).decode(new zX(kk[rX[1]])) : typeof AX !== rX[17] && AX ? AX.from(kk[rX[1]]).toString("utf-8") : fX(kk[rX[1]])
    }

    function kU() {}

    function mU() {
      mU = function() {}
    }
    mU(BX = {}, NX = [",l1_`3p{12m4BhK.[)k3Y;]u$R9ofeRL!NL_GsM", "JLj}~~aa|ZiSzJ{6UURhh3)p.cf", "FRgX*+__^R", "0@!#uXlmWqAhtdF}b>3XPeoH(L3]T<j6z+7", "(U2v4slSrR#eB", "G?5wRbpaJGaG/5&J1p@oqY*j@L+8:~@=9@`}jY=xeU6", '3?bS~N3ZaEp2zOOR=!7XKziTlv"9CO', "PN?6Yg1x5:wxYs5TWVEU*3v_TdsC>GMRn?p_", "%L<I^Fcj|DB)z=PV^?EU|5`a>DT1>?:sB9Rx%=yq1", "O[qI5FOwuuBv+8P(UN{23s5p>5q7C=uRUl_vNHadqAnnB", "sbCoL3gS;E2", "SZfINEq;mv!6.4/6!U7", "JIco=i=(X{ow0?B?lfJ)Pk)B", "`v>SRslcd5e<k(ZPZ;KUfHptyG$,VNx(X?J%qSUqAA1Op&|TN:B", "^>JH{e8(~:|t.#", "GZ2oUl.SW]y)(7.[hrl%;iid?d8lgb*r#8c1*W&;#ca2:Ny", "4)D|;06q;{hoKbUl+:n)=krqGqkIf0:s.byp[m%Q5>![U?v", "n!EoI[;x5Ei]Y&lqeLT|=9qO]L~Ggzz%/7#_", ",1iy~0:pCuc`(b=VmGrIEC2ko:N54NY6", "7I|UJUA{fR", "W>;}e41qY>j,rd)6&~?yIott)A=t{Ns=<:S_N9[dqD_vM7", "1!KU]nzph:4#f0UlBI6n5P9k~>jDMb,}GB", "5!PxrH[a[cst=Fcx3?7IntMjBu{VBs?(jLGS?E&OaEV0PJoPS)n#", "H5^n9g|a~wi_RsV64G#2`Y}[NDe]oh(6@Ut_sEZSa{U9MPq6", "4lZn%@e;7", "Z;_xKYRdRv*nm~V6ypw1dnlq&YZ?*VWA", "lZlhz<(SCEC]4(mP{UMx<?=0nLTe,0b=t6G3.=wxjAxCxJ&J%@6XC2@s_", "t}VxRYM", "zPcU+e4dKcQm&zvA1uQ%+!2pMu@oQ&L6_U*p~)Ct/0,[o~>(aU;}MNsO", "Y>@)pbM", "@Y#Si0Ad*>u87<ip0RR1}Wkk}u6%YNIqYlBHeY.O4Z)", "!}bSaeM", '[!i6>g0(Z5[5CJF?;:qH<?JsW57hC5#?:)3<=@y(p"hFM%ePy?O', "~Ru90l}_WqZHL&1}R;Zpj=:[Nv{", "D?@xTWP_G`|t87#}%;:)R4jZ>5`dwz%Rjo/vJo:TGu@(fO", 'zVK9M0a[)ZYoxG|(|Ud3XnIjNq&l`s|sn]>3U?"nfRP_gzMqz?]hC=M', ".nO)ktz_iw}Cn4>(5!7n:Nwqy:!V~%06comU$3TA_", '[N,<h3lsOD"oPz7f`ZgJ`3r(LYD?YN@ABn%I&3[pY>KVma,RCR7', "U!C9g<4Y*>S_PO#=qB", "Q>G};e]V9Dy!qi|?RYkJo23l%>vd20Irb)8n65.jrLSo.J6s{N!XA", "`bqIgzM", "M`T8A57d3{:[Q&cpcUY):4`aLA`3AD@};JR%1N;O", '4F"#2?1(sUn9[eHP<:EveWBVUdgn(&xTGb(9JzP43El%S5RLC?/vyYRBHLC~B', 'v[VU"4GSqY;tI5!(v!S2MNN0_0yh=dtqBY21blM', "AUaoe>Qd8Ypth8b(!67", "}D=6WN@(~EcqksAli6[h(YIsiEn,ZD$l:NkJ@U}u1y.7]e|?lY$)}kO0MuY", "fT]pV@`_w2!6[0}TNZ7hq<0@<YLdg[!x}f=3j=xZNZqC57`6W]zw", "8U`3W22daZc`0V!}W:O", "u:F9(W5a!v^(R~UQXT7#7jzB", 'yJcvRbiQRUNR[FaP55*)"n:[OAtqZ5h}<@&v7>xxC~"6z={@<1O)KaM', "KG<IsiP4O~L3[G>T$L^pwCqs&YQ", "<ljS{H^SkAXB5==(PZn)J=[A.c)[@z7x}?kbIbHp1cEmmhmJVT7", "1~e#S00O", "*NG_}UuTXw1:Q&>TlYU2WN2[1", '};P9|o{aqAW8L%7fr)`2KSNOPL"9g[^AbGV1/z]B', 'C6USWY"1auJ', '))=6r[3(x"DT`&Z=H129otG(X]:"]=F(wZ^pH2:dnR]ltsKl{J;2{)M', ")Yp6EPjSmvV", "0+nXa!2kscuonJ7sN)=62{X)_L", '9UU8NeA{_c6hSh[V#9y){u(;"uWsYh@Aqu?6#Np[hLQ(o(:xITBU!CqO', "*+OHEuN0[AqCG</6^nO%(bcx#0x3QVo}xU8<h3X_6:G:X(GA]f>8&SM", '47v%F4%QD`5XF0mJ.v3<$=rx=0Ge;?2l>Uty74s(vR@m0d_=%fH{{0M(~E""B', "89=}TktYd`Ah:?/l*+3nJ", "vT91*YAd+G", "}1+2MCg(+`Mb/~5QzM", '[~;6G4C_UdF6>d>r|7B)"n[agYdeB', "@!QI?ai[Fdwv1i$&$NPx}[+_@LQSxibV_!fIi~NmQRbm^&}?*w>2f)XumqbFB", "Sb[nnnE@/L&!{idP", '|?U3P[&s+G;Gm5mJ0!(xQiHCI"T%&D+%e?~{"~A[MvtoM', "CFY)Oh0xZRDl<?!}91B12gbB|qLy0V@=SM", "_fQHxS*;6G8)|Nn=97x}b<4k|Y_!NDALlDz#0XL(#c6CrVxxPv){Ml}A7", "SZ}vP9}a*GP2jVMrKM", "G@G3<0Oc?Aa3&zw=qIOHj=4d^Gr", "E5R)c~9AuZ/uXh!}Nb.|K=w;RqA}E%ipZB", "TJF}u~~xmDq%ZbMrjFy)6[ApAv~`>9kQ$w4)R", 'ori2y~T{:D^tO?{@HrMx.SIxv2]e[<"x#v)wK<LsmD}3&D@A', 'MvVH$5}_*5(3s&^=n)+y{{?d<AXX!5mP$ry%>nlOqYsC"44%CVwv', "Lp$UT31wo0@", "=v){@!5kYRLh_JR@v8P6z+L;E0I5xijlYT7p6W.;[v0XI7K&YG7", 'i:"p]jx(;ur>s7WP~>"XR>ws)Yp((zRLlN~pMnLj1', "bo#:W74T", "BBG,|*ocAu", ":56M{S>", "e*w4V@+At", ":56M{SkC", "D{(w", "a[Gbef9C", "29GJ5>r", '"54pY', "~]PaXF;A", "=zfl@Ir", "0@1=B0B(", "o]YfuP=r", "<4q.3[Y", 'p"[qOx=U', "S]N_I7!U", "t2|]3+h0", "tHEM", "w97J4heNnT(on", "*m1@4hQ&", "5lC2"]), mU(WX = function(...kk) {
      mU(kk[rX[13]] = rX[1], kk[rX[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[rX[2]] = rX[18], kk[rX[0]] = []);
      try {
        mU(kk[rX[2]] = Object, kk[rX[0]][rX[26]]("".__proto__.constructor.name))
      } catch (NX) {}
      kk: for (kk[rX[14]] = rX[1]; kk[rX[14]] < kk[rX[15]][rX[13]]; kk[rX[14]]++) try {
        for (kk[rX[2]] = kk[rX[15]][kk[rX[14]]](), kk[rX[16]] = rX[1]; kk[rX[16]] < kk[rX[0]][rX[13]]; kk[rX[16]]++)
          if (typeof kk[rX[2]][kk[rX[0]][kk[rX[16]]]] === rX[17]) continue kk;
        return kk[rX[2]]
      } catch (NX) {}
      return kk[rX[2]] || this
    }() || {}, VX = WX.TextDecoder, zX = WX.Uint8Array, AX = WX[rX[56]], yX = WX.String || String, FX = WX.Array || Array, fX = function(...kk) {
      return mU(kk[rX[13]] = rX[1], kk[-rX[27]] = new FX(128), kk[rX[4]] = yX[rX[23]] || yX.fromCharCode, kk[rX[19]] = []),
        function(...mk) {
          for (mU(mk[rX[13]] = rX[2], mk[rX[5]] = rX[18], mk[rX[0]] = rX[18], mk[-rX[20]] = mk[rX[1]][rX[13]], kk[rX[19]][rX[13]] = rX[1]), mk[rX[10]] = rX[1]; mk[rX[10]] < mk[-rX[20]];) mU(mk[rX[0]] = mk[rX[1]][mk[rX[10]]++], mk[rX[0]] <= 127 ? mk[rX[5]] = mk[rX[0]] : mk[rX[0]] <= 223 ? mk[rX[5]] = (31 & mk[rX[0]]) << rX[22] | mk[rX[1]][mk[rX[10]]++] & rX[21] : mk[rX[0]] <= 239 ? mk[rX[5]] = (15 & mk[rX[0]]) << rX[25] | (mk[rX[1]][mk[rX[10]]++] & rX[21]) << rX[22] | mk[rX[1]][mk[rX[10]]++] & rX[21] : yX[rX[23]] ? mk[rX[5]] = (mk[rX[0]] & rX[24]) << rX[58] | (mk[rX[1]][mk[rX[10]]++] & rX[21]) << rX[25] | (mk[rX[1]][mk[rX[10]]++] & rX[21]) << rX[22] | mk[rX[1]][mk[rX[10]]++] & rX[21] : (mk[rX[5]] = rX[21], mk[rX[10]] += rX[28]), kk[rX[19]][rX[26]](kk[-rX[27]][mk[rX[5]]] || (kk[-rX[27]][mk[rX[5]]] = kk[rX[4]](mk[rX[5]]))));
          return kk[rX[19]].join("")
        }
    }()), (() => {
      function kk(...kk) {
        return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
          for (mU(kk[rX[13]] = rX[2], kk[-rX[30]] = 'Y;TUqjpQrMCDGkduE#feJ^6?NmP%|5Xit74!(}a,l_{nF=*yvS2o$R:b&`1KwAx@)hLZz[+cOB]<0.~8HW>I3/g9Vs"', kk[rX[15]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[rX[15]].length, kk[rX[38]] = [], kk[rX[33]] = rX[1], kk[rX[22]] = rX[1], kk[rX[3]] = -rX[2]), kk[-rX[29]] = rX[1]; kk[-rX[29]] < kk[rX[28]]; kk[-rX[29]]++)
            if (kk[rX[31]] = kk[-rX[30]].indexOf(kk[rX[15]][kk[-rX[29]]]), kk[rX[31]] !== -rX[2])
              if (kk[rX[3]] < rX[1]) kk[rX[3]] = kk[rX[31]];
              else {
                mU(kk[rX[3]] += kk[rX[31]] * rX[32], kk[rX[33]] |= kk[rX[3]] << kk[rX[22]], kk[rX[22]] += (kk[rX[3]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                do {
                  mU(kk[rX[38]].push(kk[rX[33]] & rX[12]), kk[rX[33]] >>= rX[11], kk[rX[22]] -= rX[11])
                } while (kk[rX[22]] > rX[24]);
                kk[rX[3]] = -rX[2]
              } return kk[rX[3]] > -rX[2] && kk[rX[38]].push((kk[rX[33]] | kk[rX[3]] << kk[rX[22]]) & rX[12]), sX(kk[rX[38]])
        }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
      } [][rX[13]] = rX[1], kk(80) + "1" in kU && function(...kk) {
        kk[rX[13]] = rX[1]
      }(), mU(bX = (...mk) => {
        function Gk(...kk) {
          return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
            for (mU(kk[rX[13]] = rX[2], kk[rX[5]] = 'yUDcLCTkjqhXmibn3S(RY.4u[M1IaHs&O?~7foG/])d2:P@#{8^"9KJvF`>gB!Eew5<rN+Ax%V$Z0_z=Q*t|}6p,l;W', kk[rX[15]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[rX[15]].length, kk[rX[10]] = [], kk[rX[41]] = rX[1], kk[rX[22]] = rX[1], kk[rX[7]] = -rX[2]), kk[rX[40]] = rX[1]; kk[rX[40]] < kk[rX[4]]; kk[rX[40]]++)
              if (kk[rX[31]] = kk[rX[5]].indexOf(kk[rX[15]][kk[rX[40]]]), kk[rX[31]] !== -rX[2])
                if (kk[rX[7]] < rX[1]) kk[rX[7]] = kk[rX[31]];
                else {
                  mU(kk[rX[7]] += kk[rX[31]] * rX[32], kk[rX[41]] |= kk[rX[7]] << kk[rX[22]], kk[rX[22]] += (kk[rX[7]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                  do {
                    mU(kk[rX[10]].push(kk[rX[41]] & rX[12]), kk[rX[41]] >>= rX[11], kk[rX[22]] -= rX[11])
                  } while (kk[rX[22]] > rX[24]);
                  kk[rX[7]] = -rX[2]
                } return kk[rX[7]] > -rX[2] && kk[rX[10]].push((kk[rX[41]] | kk[rX[7]] << kk[rX[22]]) & rX[12]), sX(kk[rX[10]])
          }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
        }
        mk[rX[13]] = rX[2];
        const Qk = function(kk) {
            var mk;
            return {
              meta: {
                ...kk.meta,
                formatVersion: 9,
                variation: null !== (mk = kk.meta.variation) && void 0 !== mk ? mk : null
              },
              initialChunks: kk.initialChunks.map((kk => ({
                chunkPos: kk.chunkPos,
                rle: XX(kk.rle),
                sharedBlockData: pX("sharedBlockData", kk.sharedBlockData)
              }))),
              ticks: kk.ticks.map(OX),
              editState: kk.editState
            }
          }(mk[rX[1]]),
          hk = ue(9);
        mk[rX[5]] = rX[18];
        try {
          function Jk(...kk) {
            for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '2x3/6|$)^.A1rvs>H`(pu5LU]N#;,=cGCwo!ntJM}mFBI_"?%TajkgyRz<DOe7Q&i{dS9Kql*V[Eh@0Y4XP:f+bZW8~', kk[-rX[42]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[-rX[42]].length, kk[rX[10]] = [], kk[rX[43]] = rX[1], kk[-rX[46]] = rX[1], kk[rX[45]] = -rX[2]), kk[rX[44]] = rX[1]; kk[rX[44]] < kk[rX[4]]; kk[rX[44]]++)
              if (kk[rX[6]] = kk[rX[2]].indexOf(kk[-rX[42]][kk[rX[44]]]), kk[rX[6]] !== -rX[2])
                if (kk[rX[45]] < rX[1]) kk[rX[45]] = kk[rX[6]];
                else {
                  mU(kk[rX[45]] += kk[rX[6]] * rX[32], kk[rX[43]] |= kk[rX[45]] << kk[-rX[46]], kk[-rX[46]] += (kk[rX[45]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                  do {
                    mU(kk[rX[10]].push(kk[rX[43]] & rX[12]), kk[rX[43]] >>= rX[11], kk[-rX[46]] -= rX[11])
                  } while (kk[-rX[46]] > rX[24]);
                  kk[rX[45]] = -rX[2]
                } return kk[rX[45]] > -rX[2] && kk[rX[10]].push((kk[rX[43]] | kk[rX[45]] << kk[-rX[46]]) & rX[12]), sX(kk[rX[10]])
          }

          function dk(...kk) {
            return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Jk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
          }
          mk[rX[5]] = hk[dk(81)](Qk)
        } catch (Hk) {
          function Zk(...kk) {
            for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '>CdKRWtBFwiaYU/0~x=%VPO!ANGmE[4Xb|?^qLDf(H3{_;cg2su56k*e<r1o`8Ip}&]Q:yZz79+.@Mh,S#l"J)v$jTn', kk[-rX[47]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[-rX[47]].length, kk[rX[19]] = [], kk[-rX[48]] = rX[1], kk[rX[49]] = rX[1], kk[rX[24]] = -rX[2]), kk[rX[11]] = rX[1]; kk[rX[11]] < kk[rX[28]]; kk[rX[11]]++)
              if (kk[rX[6]] = kk[rX[2]].indexOf(kk[-rX[47]][kk[rX[11]]]), kk[rX[6]] !== -rX[2])
                if (kk[rX[24]] < rX[1]) kk[rX[24]] = kk[rX[6]];
                else {
                  mU(kk[rX[24]] += kk[rX[6]] * rX[32], kk[-rX[48]] |= kk[rX[24]] << kk[rX[49]], kk[rX[49]] += (kk[rX[24]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                  do {
                    mU(kk[rX[19]].push(kk[-rX[48]] & rX[12]), kk[-rX[48]] >>= rX[11], kk[rX[49]] -= rX[11])
                  } while (kk[rX[49]] > rX[24]);
                  kk[rX[24]] = -rX[2]
                } return kk[rX[24]] > -rX[2] && kk[rX[19]].push((kk[-rX[48]] | kk[rX[24]] << kk[rX[49]]) & rX[12]), sX(kk[rX[19]])
          }

          function jk(...kk) {
            return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Zk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
          }
          throw mU(console[jk(82)](Qk), hk[jk(83)](Qk, {
            [jk(84) + jk(85)](...kk) {
              function mk(...kk) {
                return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
                  for (mU(kk[rX[13]] = rX[2], kk[rX[51]] = 'rA(naUkLl/;7B,O_mb8?|CIh!4^YNq3+="W1%{RFPHD5$cosSMX9G*p0jzy)~`g:&Ztx2.d@#i<VEJw[>QvfeuTK}6]', kk[rX[0]] = "" + (kk[rX[1]] || ""), kk[rX[50]] = kk[rX[0]].length, kk[rX[53]] = [], kk[-rX[52]] = rX[1], kk[rX[22]] = rX[1], kk[rX[7]] = -rX[2]), kk[rX[44]] = rX[1]; kk[rX[44]] < kk[rX[50]]; kk[rX[44]]++)
                    if (kk[rX[31]] = kk[rX[51]].indexOf(kk[rX[0]][kk[rX[44]]]), kk[rX[31]] !== -rX[2])
                      if (kk[rX[7]] < rX[1]) kk[rX[7]] = kk[rX[31]];
                      else {
                        mU(kk[rX[7]] += kk[rX[31]] * rX[32], kk[-rX[52]] |= kk[rX[7]] << kk[rX[22]], kk[rX[22]] += (kk[rX[7]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                        do {
                          mU(kk[rX[53]].push(kk[-rX[52]] & rX[12]), kk[-rX[52]] >>= rX[11], kk[rX[22]] -= rX[11])
                        } while (kk[rX[22]] > rX[24]);
                        kk[rX[7]] = -rX[2]
                      } return kk[rX[7]] > -rX[2] && kk[rX[53]].push((kk[-rX[52]] | kk[rX[7]] << kk[rX[22]]) & rX[12]), sX(kk[rX[53]])
                }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
              }
              kk[rX[13]] = rX[28], jk(86) + "j" in kU && function(...kk) {
                mU(kk[rX[13]] = rX[1], kk[rX[15]] = function(...mk) {
                  return mk[rX[13]] = rX[0], kk[rX[4]]({}, mk[rX[1]], mk[rX[2]])
                }, kk[rX[4]] = function(...mk) {
                  if (mU(mk[rX[13]] = rX[28], mk[rX[5]] = {}), mk[rX[1]][mk[rX[2]] + mk[rX[0]]] !== rX[18]) return mk[rX[1]][mk[rX[2]] + mk[rX[0]]];
                  if (mk[rX[2]] === mk[rX[0]]) return rX[55];
                  for (mk[rX[15]] = rX[1]; mk[rX[15]] < mk[rX[2]].length; mk[rX[15]]++) mk[rX[5]][mk[rX[2]][mk[rX[15]]]] === rX[18] && (mk[rX[5]][mk[rX[2]][mk[rX[15]]]] = rX[1]), mk[rX[5]][mk[rX[0]][mk[rX[15]]]] === rX[18] && (mk[rX[5]][mk[rX[0]][mk[rX[15]]]] = rX[1]), mU(mk[rX[5]][mk[rX[2]][mk[rX[15]]]]++, mk[rX[5]][mk[rX[0]][mk[rX[15]]]]--);
                  for (mk[rX[4]] in mk[rX[5]])
                    if (mk[rX[5]][mk[rX[4]]] !== rX[1]) return mk[rX[1]][mk[rX[2]] + mk[rX[0]]] = rX[54], rX[54];
                  for (mk[rX[22]] = rX[2]; mk[rX[22]] < mk[rX[2]].length; mk[rX[22]]++)
                    if (kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(rX[1], mk[rX[22]]), mk[rX[0]].substr(rX[1], mk[rX[22]])) && kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(mk[rX[22]]), mk[rX[0]].substr(mk[rX[22]])) || kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(rX[1], mk[rX[22]]), mk[rX[0]].substr(mk[rX[0]].length - mk[rX[22]])) && kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(mk[rX[22]]), mk[rX[0]].substr(rX[1], mk[rX[0]].length - mk[rX[22]]))) return mk[rX[1]][mk[rX[2]] + mk[rX[0]]] = rX[55], rX[55];
                  return mk[rX[1]][mk[rX[2]] + mk[rX[0]]] = rX[54], rX[54]
                }, console.log(kk[rX[15]]))
              }(), console[mk(87)]("" + kk[rX[1]][mk(rX[35])](".") + (mk(rX[48]) + mk(90)) + kk[rX[0]][mk(rX[32]) + "me"] + mk(92) + kk[rX[2]])
            }
          })), Hk
        }
        const ck = we(9, mk[rX[5]]),
          xk = an[rX[56]][kk(93)](rX[10]);
        return xk[Gk(94) + Gk(95) + "E"](9), an[rX[56]].concat([xk, ck])
      }, tX = (...kk) => {
        function mk(...kk) {
          return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
            for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '=,0;9&!$M]6/DgSHrz<>C^4(V~ZGqy.tuP3`OX"nYAsUd8hx*[k#i}avNwK)2%o1QB{p@eFc57REbI+_|L:?JTlfjWm', kk[rX[57]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[rX[57]].length, kk[rX[10]] = [], kk[-rX[51]] = rX[1], kk[rX[40]] = rX[1], kk[rX[21]] = -rX[2]), kk[-rX[21]] = rX[1]; kk[-rX[21]] < kk[rX[4]]; kk[-rX[21]]++)
              if (kk[rX[31]] = kk[rX[2]].indexOf(kk[rX[57]][kk[-rX[21]]]), kk[rX[31]] !== -rX[2])
                if (kk[rX[21]] < rX[1]) kk[rX[21]] = kk[rX[31]];
                else {
                  mU(kk[rX[21]] += kk[rX[31]] * rX[32], kk[-rX[51]] |= kk[rX[21]] << kk[rX[40]], kk[rX[40]] += (kk[rX[21]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                  do {
                    mU(kk[rX[10]].push(kk[-rX[51]] & rX[12]), kk[-rX[51]] >>= rX[11], kk[rX[40]] -= rX[11])
                  } while (kk[rX[40]] > rX[24]);
                  kk[rX[21]] = -rX[2]
                } return kk[rX[21]] > -rX[2] && kk[rX[10]].push((kk[-rX[51]] | kk[rX[21]] << kk[rX[40]]) & rX[12]), sX(kk[rX[10]])
          }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
        }
        kk[rX[13]] = rX[2];
        const Gk = se(kk[rX[1]]);
        if (Gk[mk(96) + mk(rX[29])]) {
          function Qk(...kk) {
            for (mU(kk[rX[13]] = rX[2], kk[rX[59]] = 'tn&yZOD<G%2z|CLlc[xgvkaqrS.7j>e5JAIHNXU]$V3pRPh;K}691/`~u#F0QBmTW4)E=wodsi"M_@Yb(,!:^?8*+{f', kk[rX[0]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[rX[0]].length, kk[-rX[58]] = [], kk[-rX[61]] = rX[1], kk[rX[22]] = rX[1], kk[-rX[60]] = -rX[2]), kk[rX[44]] = rX[1]; kk[rX[44]] < kk[rX[28]]; kk[rX[44]]++)
              if (kk[rX[6]] = kk[rX[59]].indexOf(kk[rX[0]][kk[rX[44]]]), kk[rX[6]] !== -rX[2])
                if (kk[-rX[60]] < rX[1]) kk[-rX[60]] = kk[rX[6]];
                else {
                  mU(kk[-rX[60]] += kk[rX[6]] * rX[32], kk[-rX[61]] |= kk[-rX[60]] << kk[rX[22]], kk[rX[22]] += (kk[-rX[60]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
                  do {
                    mU(kk[-rX[58]].push(kk[-rX[61]] & rX[12]), kk[-rX[61]] >>= rX[11], kk[rX[22]] -= rX[11])
                  } while (kk[rX[22]] > rX[24]);
                  kk[-rX[60]] = -rX[2]
                } return kk[-rX[60]] > -rX[2] && kk[-rX[58]].push((kk[-rX[61]] | kk[-rX[60]] << kk[rX[22]]) & rX[12]), sX(kk[-rX[58]])
          }

          function hk(...kk) {
            return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Qk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
          }
          return function(kk) {
            var mk, Gk, Qk, hk, ck;
            const xk = null === (mk = kk.meta) || void 0 === mk ? void 0 : mk.formatVersion;
            if (!(0, re.h)(xk)) throw new Error(`Unsupported recording format version: ${xk}`);
            if (!Array.isArray(kk.initialChunks) || !Array.isArray(kk.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const Jk of kk.ticks)
              if (!Array.isArray(Jk.structuralEvents) || !Array.isArray(Jk.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const Hk = {
              ...kk.meta
            };
            return Hk.formatVersion = 9, (0, Mm.F)(Hk.variation) && delete Hk.variation, {
              meta: Hk,
              initialChunks: kk.initialChunks.map((kk => {
                var mk;
                return {
                  chunkPos: kk.chunkPos,
                  rle: UX(kk.rle),
                  sharedBlockData: null !== (mk = qX("sharedBlockData", kk.sharedBlockData)) && void 0 !== mk ? mk : []
                }
              })),
              ticks: kk.ticks.map(KX),
              editState: {
                cameraKeyframes: null !== (Gk = null === (Qk = kk.editState) || void 0 === Qk ? void 0 : Qk.cameraKeyframes) && void 0 !== Gk ? Gk : [],
                playbackMark: null !== (hk = null === (ck = kk.editState) || void 0 === ck ? void 0 : ck.playbackMark) && void 0 !== hk ? hk : null
              }
            }
          }(ue(Gk[rX[62]])[hk(98)](Gk[hk(rX[40]) + hk(100)]))
        }
        throw new HX(Gk[rX[62]])
      })
    })();
    var GU = Gk(862);
    const QU = {
      description: "Bloxd Replay",
      accept: {
        [un.d]: un.c
      }
    };

    function hU() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, GU.b)()
    }

    function cU(kk) {
      return kk instanceof DOMException && "AbortError" === kk.name
    }
    async function xU(kk) {
      if (kk && await async function(kk) {
          const mk = {
            mode: "readwrite"
          };
          return "granted" === await kk.queryPermission(mk) || "granted" === await kk.requestPermission(mk)
        }(kk)) return kk;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, un.m)(),
          types: [QU]
        })
      } catch (mk) {
        if (cU(mk)) return null;
        throw mk
      }
    }
    async function HU(kk, mk) {
      const Gk = await kk.createWritable();
      await Gk.write(new Blob([mk], {
        type: un.d
      })), await Gk.close()
    }
    var JU = Gk(10170);
    let dU = !1;
    async function ZU(kk, mk) {
      var Gk, Qk;
      const {
        files: hk
      } = mk, ck = hk.replayKey();
      if (null === ck) return "none";
      if (dU) throw new Error(JU.c.saveBusy.text);
      const xk = null !== (Gk = null === (Qk = hk.saveRefusal) || void 0 === Qk ? void 0 : Qk.call(hk)) && void 0 !== Gk ? Gk : null;
      if (null !== xk) throw new Error(xk);
      if (!mk.pickerSupported() && !mk.downloadSupported()) throw new Error(JU.c.appCantSave.text);
      dU = !0;
      try {
        return await async function(kk, mk, Gk) {
          const {
            files: Qk
          } = mk, hk = () => Qk.replayKey() === Gk, ck = (kk, mk) => {
            hk() && Qk.markSaved(kk, mk)
          };
          let xk = null;
          if (mk.pickerSupported()) {
            try {
              if (xk = await mk.chooseFile(kk ? null : Qk.fileHandle()), null === xk) return "Nm"
            } catch (Jk) {
              mk.onFallback(Jk)
            }
            if (!hk()) throw new Error(JU.c.saveClosed.text)
          }
          const Hk = await Qk.encode();
          if (null === Hk) {
            if (null !== xk) throw new Error(JU.c.saveClosed.text);
            return "none"
          }
          if (null !== xk) try {
            return await mk.write(xk, Hk), ck(xk), "written"
          } catch (Jk) {
            mk.onFallback(Jk)
          }
          return ck(null, mk.download(Hk)), "downloaded"
        }(kk, mk, ck)
      } finally {
        dU = !1
      }
    }
    var jU = Gk(42698),
      MU = Gk(10163);
    const nU = [1, 2, 4, 8, 16, 32, 64];

    function eU(kk, mk) {
      return Math.max(0, Math.min(kk, mk))
    }

    function XU(kk, mk, Gk) {
      return Gk <= mk ? 0 : (kk - mk) / (Gk - mk) * 100
    }

    function UU(kk, mk, Gk) {
      const Qk = Gk - mk;
      return Math.round(mk + kk / 100 * Qk)
    }

    function gU(kk, mk) {
      const Gk = Math.floor(kk / mk / 60),
        Qk = Math.floor(kk / mk % 60),
        hk = kk % mk;
      return `${Gk.toString().padStart(2,"0")}:${Qk.toString().padStart(2,"0")}:${hk.toString().padStart(2,"0")}`
    }

    function lU(kk) {
      return Number.isInteger(kk) || nU.includes(kk) ? `${Math.round(kk)}\xd7` : `${kk.toFixed(1)}\xd7`
    }

    function pU(kk, mk) {
      const Gk = nU.indexOf(kk);
      if (-1 !== Gk) return "in" === mk ? nU[Math.min(Gk + 1, nU.length - 1)] : nU[Math.max(Gk - 1, 0)];
      if ("in" === mk) {
        for (const mk of nU)
          if (mk >= kk) return mk;
        return kk
      }
      for (let Qk = nU.length - 1; Qk >= 0; Qk--)
        if (nU[Qk] <= kk) return nU[Qk];
      return nU[0]
    }

    function qU(kk, mk) {
      const Gk = mk.getBoundingClientRect();
      if (Gk.width <= 0) return 0;
      const Qk = (kk - Gk.left) / Gk.width * 100;
      return Math.max(0, Math.min(100, Qk))
    }

    function CU(kk, mk) {
      return mk <= 0 ? 0 : kk / mk * 100
    }

    function oU(kk, mk, Gk) {
      const Qk = [];
      let hk = Math.ceil(kk / Gk) * Gk;
      for (; hk <= mk;) Qk.push(hk), hk += Gk;
      return Qk
    }

    function RU(kk, mk) {
      return null !== kk && null !== mk && kk.inTick === mk.inTick && kk.outTick === mk.outTick
    }
    var PU = Gk(42704);
    const LU = [{
        label: "Linear",
        easing: PU.o
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: PU.h
      }, {
        label: "Ease Out",
        easing: PU.l
      }, {
        label: "Ease In Out",
        easing: PU.e
      }],
      iU = 200,
      IU = 150;

    function TU(kk) {
      const mk = kk => Number(kk.toFixed(3)).toString();
      return `cubic-bezier(${mk(kk[0])}, ${mk(kk[1])}, ${mk(kk[2])}, ${mk(kk[3])})`
    }

    function vU(kk, mk) {
      return {
        cx: 25 + kk * IU,
        cy: 25 + (1 - mk) * IU
      }
    }

    function SU(kk, mk, Gk) {
      const Qk = kk - Gk.left,
        hk = mk - Gk.top;
      return {
        x: Wk.d.clamp((Qk - 25) / IU, 0, 1),
        y: Wk.d.clamp(1 - (hk - 25) / IU, -1, 2)
      }
    }

    function uU(kk, mk, Gk, Qk, hk) {
      return {
        x: (0, PU.w)(kk, Gk, hk),
        y: (0, PU.w)(mk, Qk, hk)
      }
    }
    const DU = (0, ck.memo)((function(kk) {
        let {
          value: mk,
          onChange: Gk
        } = kk;
        const Qk = (0, ck.useRef)(null),
          hk = (0, ck.useRef)(null),
          [xk, Hk] = (0, ck.useState)(null),
          Jk = (0, ck.useCallback)((() => {
            const kk = Qk.current;
            if (!kk) return;
            const Gk = kk.getContext("2d");
            if (!Gk) return;
            const hk = window.devicePixelRatio || 1;
            kk.width = iU * hk, kk.height = iU * hk, Gk.setTransform(hk, 0, 0, hk, 0, 0), Gk.clearRect(0, 0, iU, iU), Gk.fillStyle = "rgba(38, 52, 93, 0.85)", Gk.fillRect(0, 0, iU, iU), Gk.beginPath();
            const ck = vU(0, 0),
              Hk = vU(1, 1);
            Gk.moveTo(ck.cx, ck.cy), Gk.lineTo(Hk.cx, Hk.cy), Gk.strokeStyle = "rgba(164, 164, 164, 0.35)", Gk.setLineDash([3, 3]), Gk.stroke(), Gk.setLineDash([]);
            const [Jk, dk, Zk, jk] = mk, Mk = vU(Jk, dk), nk = vU(Zk, jk);
            Gk.strokeStyle = "rgba(252, 211, 115, 0.55)", Gk.lineWidth = 1.5, Gk.beginPath(), Gk.moveTo(ck.cx, ck.cy), Gk.lineTo(Mk.cx, Mk.cy), Gk.moveTo(Hk.cx, Hk.cy), Gk.lineTo(nk.cx, nk.cy), Gk.stroke(), Gk.strokeStyle = "#fcd373", Gk.lineWidth = 2, Gk.beginPath();
            for (let mk = 0; mk <= 50; mk++) {
              const kk = uU(Jk, dk, Zk, jk, mk / 50),
                Qk = vU(kk.x, kk.y);
              0 === mk ? Gk.moveTo(Qk.cx, Qk.cy) : Gk.lineTo(Qk.cx, Qk.cy)
            }
            Gk.stroke();
            const ek = (kk, mk, Qk) => {
              Gk.beginPath(), Gk.arc(kk, mk, Qk ? 6 : 5, 0, 2 * Math.PI), Gk.fillStyle = Qk ? "#ffb914" : "#fcd373", Gk.fill(), Gk.strokeStyle = "#1a1f2e", Gk.lineWidth = 1.5, Gk.stroke()
            };
            ek(Mk.cx, Mk.cy, "p1" === xk), ek(nk.cx, nk.cy, "p2" === xk)
          }), [xk, mk]);
        (0, ck.useEffect)((() => {
          Jk()
        }), [Jk]);
        const dk = (0, ck.useCallback)(((kk, ck) => {
            const xk = Qk.current,
              Hk = hk.current;
            if (!xk || !Hk) return;
            const Jk = xk.getBoundingClientRect(),
              {
                x: dk,
                y: Zk
              } = SU(kk, ck, Jk);
            Gk("p1" === Hk ? [dk, Zk, mk[2], mk[3]] : [mk[0], mk[1], dk, Zk])
          }), [Gk, mk]),
          Zk = (0, ck.useCallback)((kk => {
            const Gk = Qk.current;
            if (!Gk) return;
            const ck = Gk.getBoundingClientRect();
            let {
              x: xk,
              y: Jk
            } = SU(kk.clientX, kk.clientY, ck);
            xk = Wk.d.clamp(xk, 0, 1), Jk = Wk.d.clamp(Jk, 0, 1);
            const [Zk, jk, Mk, nk] = mk.map((kk => Wk.d.clamp(kk, 0, 1))), ek = Math.hypot(xk - Zk, Jk - jk), Xk = Math.hypot(xk - Mk, Jk - nk), Uk = ek <= Xk ? "p1" : "p2";
            ("p1" === Uk ? ek : Xk) > .12 || (hk.current = Uk, Hk(Uk), Gk.setPointerCapture(kk.pointerId), dk(kk.clientX, kk.clientY))
          }), [dk, mk]),
          Mk = (0, ck.useCallback)((kk => {
            hk.current && dk(kk.clientX, kk.clientY)
          }), [dk]),
          nk = (0, ck.useCallback)((kk => {
            hk.current = null, Hk(null), kk.currentTarget.hasPointerCapture(kk.pointerId) && kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), []);
        return (0, jk.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, jk.jsx)("canvas", {
            ref: Qk,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: iU,
              height: iU
            },
            onPointerDown: Zk,
            onPointerMove: Mk,
            onPointerUp: nk,
            onPointerCancel: nk
          }), (0, jk.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: TU(mk)
          })]
        })
      })),
      aU = 12;

    function wU(kk) {
      return {
        left: kk.left + kk.width / 2,
        top: kk.top - 8
      }
    }

    function EU(kk, mk) {
      const [Gk, Qk] = (0, ck.useState)(null);
      return (0, ck.useLayoutEffect)((() => {
        const Gk = kk.current;
        if (!Gk) return;
        const {
          width: hk,
          height: ck
        } = Gk.getBoundingClientRect();
        Qk(function(kk, mk, Gk) {
          const Qk = window.innerWidth,
            hk = window.innerHeight,
            ck = mk / 2;
          let xk = kk.left + kk.width / 2;
          xk = Math.max(aU + ck, Math.min(xk, Qk - aU - ck));
          const Hk = kk.top - 8 - aU,
            Jk = hk - kk.bottom - 8 - aU,
            dk = Hk < Gk && Jk >= Hk;
          let Zk;
          dk ? (Zk = kk.bottom + 8, Zk + Gk > hk - aU && (Zk = hk - aU - Gk), Zk = Math.max(aU, Zk)) : (Zk = kk.top - 8, Zk - Gk < aU && (Zk = aU + Gk));
          return {
            left: xk,
            top: Zk,
            placeBelow: dk
          }
        }(mk, hk, ck))
      }), [mk, kk]), Gk
    }

    function YU(kk, mk, Gk) {
      (0, ck.useEffect)((() => (0, Yd.b)("pointerdown", (Qk => {
        var hk, ck;
        const xk = Qk.target;
        xk instanceof Node && (null !== (hk = kk.current) && void 0 !== hk && hk.contains(xk) || null !== Gk && void 0 !== Gk && null !== (ck = Gk.current) && void 0 !== ck && ck.contains(xk) || (0, JG.k)(xk) || mk())
      }))), [Gk, mk, kk])
    }

    function OU(kk) {
      let {
        label: mk,
        value: Gk,
        onChange: Qk
      } = kk;
      return (0, jk.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, jk.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: mk
        }), (0, jk.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((kk, mk) => (0, jk.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, jk.jsx)("span", {
              children: kk
            }), (0, jk.jsx)("input", {
              type: "number",
              step: "any",
              value: Gk[mk],
              onChange: kk => {
                const hk = Number.parseFloat(kk.target.value);
                if (Number.isNaN(hk)) return;
                const ck = [Gk[0], Gk[1], Gk[2]];
                ck[mk] = hk, Qk(ck)
              }
            })]
          }, kk)))
        })]
      })
    }
    const KU = (0, ck.memo)((function(kk) {
        var mk, Gk, Qk;
        let {
          keyframe: hk,
          anchor: xk,
          hasOutgoingSegment: Jk,
          onClose: dk,
          onApply: Zk,
          onDelete: Mk,
          onUseCurrentCamera: nk
        } = kk;
        const ek = (0, ck.useRef)(null),
          Xk = EU(ek, xk.rect),
          [Uk, gk] = (0, ck.useState)((() => [hk.position[0], hk.position[1], hk.position[2]])),
          [lk, pk] = (0, ck.useState)((() => [hk.direction[0], hk.direction[1], hk.direction[2]])),
          [qk, Ck] = (0, ck.useState)((() => hk.easing));
        (0, ck.useEffect)((() => {
          gk([hk.position[0], hk.position[1], hk.position[2]]), pk([hk.direction[0], hk.direction[1], hk.direction[2]]), Ck(hk.easing)
        }), [hk]), YU(ek, dk);
        const Rk = (0, ck.useCallback)((() => {
            Zk({
              kM: hk.kM,
              position: Uk,
              direction: lk,
              easing: qk
            }), dk()
          }), [lk, qk, hk.kM, Zk, dk, Uk]),
          Pk = (0, ck.useCallback)((() => {
            Mk(hk.kM), dk()
          }), [hk.kM, Mk, dk]),
          Lk = (0, ck.useCallback)((() => {
            const kk = nk();
            kk && (gk([kk.position[0], kk.position[1], kk.position[2]]), pk([kk.direction[0], kk.direction[1], kk.direction[2]]))
          }), [nk]),
          ik = wU(xk.rect);
        return (0, jk.jsxs)(Ph.c, {
          level: 3,
          ref: ek,
          className: Hk()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (mk = null === Xk || void 0 === Xk ? void 0 : Xk.placeBelow) && void 0 !== mk && mk,
            Positioned: null !== Xk
          }),
          style: {
            left: `${null!==(Gk=null===Xk||void 0===Xk?void 0:Xk.left)&&void 0!==Gk?Gk:ik.left}px`,
            top: `${null!==(Qk=null===Xk||void 0===Xk?void 0:Xk.top)&&void 0!==Qk?Qk:ik.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, jk.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, jk.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, jk.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", xk.kM]
            })]
          }), (0, jk.jsx)(OU, {
            label: "Position",
            value: Uk,
            onChange: gk
          }), (0, jk.jsx)(OU, {
            label: "Direction",
            value: lk,
            onChange: pk
          }), Jk && (0, jk.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, jk.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, jk.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: LU.map((kk => {
                const mk = (Gk = qk, Qk = kk.easing, Gk[0] === Qk[0] && Gk[1] === Qk[1] && Gk[2] === Qk[2] && Gk[3] === Qk[3]);
                var Gk, Qk;
                return (0, jk.jsx)(ih.ab, {
                  className: Hk()("ReplayKeyframePopoverPreset", {
                    Active: mk
                  }),
                  onClick: () => {
                    Ck(kk.easing)
                  },
                  children: kk.label
                }, kk.label)
              }))
            }), (0, jk.jsx)(DU, {
              value: qk,
              onChange: Ck
            })]
          }), (0, jk.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, jk.jsx)(ih.d, {
              className: "ReplayViewerCompactButton",
              onClick: Lk,
              children: "Use current view"
            }), (0, jk.jsx)(ih.k, {
              className: "ReplayViewerCompactButton",
              onClick: Rk,
              children: "Apply"
            }), (0, jk.jsx)(ih.S, {
              className: "ReplayViewerCompactButton",
              onClick: Pk,
              children: "Delete"
            })]
          })]
        })
      })),
      bU = (0, ck.memo)((function(kk) {
        var mk, Gk, Qk;
        let {
          anchor: hk,
          hasPlaybackMark: xk,
          onClose: Jk,
          onMark: dk,
          onZoom: Zk,
          onCrop: Mk,
          onDeleteKeyframes: nk,
          onClearMark: ek
        } = kk;
        const Xk = (0, ck.useRef)(null),
          Uk = EU(Xk, hk.rect),
          gk = wU(hk.rect),
          lk = {
            startTick: hk.startTick,
            endTick: hk.endTick
          },
          pk = hk.endTick > hk.startTick;
        return YU(Xk, Jk), (0, jk.jsx)(Ph.c, {
          level: 3,
          ref: Xk,
          className: Hk()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.placeBelow) && void 0 !== mk && mk,
            Positioned: null !== Uk
          }),
          style: {
            left: `${null!==(Gk=null===Uk||void 0===Uk?void 0:Uk.left)&&void 0!==Gk?Gk:gk.left}px`,
            top: `${null!==(Qk=null===Uk||void 0===Uk?void 0:Uk.top)&&void 0!==Qk?Qk:gk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: (0, jk.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, jk.jsx)(ih.k, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                dk(lk)
              },
              disabled: !pk,
              children: (0, jk.jsx)("span", {
                children: " Play range "
              })
            }), (0, jk.jsx)(ih.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Zk(lk)
              },
              children: (0, jk.jsx)("span", {
                children: " Zoom "
              })
            }), (0, jk.jsx)(ih.ab, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Mk(lk)
              },
              disabled: !pk,
              children: (0, jk.jsx)("span", {
                children: " Crop "
              })
            }), (0, jk.jsx)(ih.ab, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                nk(lk)
              },
              children: (0, jk.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), xk && (0, jk.jsx)(ih.ab, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                ek()
              },
              children: (0, jk.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var tU = Gk(5066);

    function BU(kk) {
      kk.stopPropagation()
    }

    function NU(kk) {
      let {
        cluster: mk,
        TM: Gk,
        onSeek: Qk
      } = kk;
      const [hk] = mk.markers, ck = mk.markers.length, xk = mk.markers.every((kk => kk.tone === hk.tone));
      return (0, jk.jsx)(QJ.h, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, jk.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: mk.markers.map(((kk, mk) => (0, jk.jsxs)("div", {
            children: [(0, jk.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: gU(kk.kM, Gk)
            }), " ", kk.label]
          }, mk)))
        }),
        children: (0, jk.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": xk ? hk.tone : "neutral",
          style: {
            left: `${mk.left}%`
          },
          onPointerDown: BU,
          onClick: () => {
            Qk(hk.kM)
          },
          "aria-label": 1 === ck ? hk.label : `${ck} moments, the first: ${hk.label}`,
          children: 1 === ck ? (0, jk.jsx)(Ek.c, {
            name: hk.icon
          }) : ck
        })
      })
    }
    const WU = (0, ck.memo)((function(kk) {
        let {
          moments: mk,
          viewStart: Gk,
          viewEnd: Qk,
          TM: hk,
          onSeekMoment: xk
        } = kk;
        const Hk = (0, ck.useRef)(null),
          [Jk, dk] = (0, ck.useState)({
            track: 0,
            marker: 0
          });
        (0, ck.useEffect)((() => {
          const kk = Hk.current,
            mk = () => {
              dk({
                track: kk.clientWidth,
                marker: parseFloat(getComputedStyle(kk).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Gk = new ResizeObserver(mk);
          Gk.observe(kk), window.addEventListener("resize", mk);
          const Qk = window.matchMedia("(pointer: coarse)");
          return Qk.addEventListener("change", mk), () => {
            Gk.disconnect(), window.removeEventListener("resize", mk), Qk.removeEventListener("change", mk)
          }
        }), []);
        const Zk = (0, ck.useMemo)((() => Jk.track > 0 ? function(kk, mk, Gk, Qk, hk) {
          const ck = [];
          for (const xk of kk) {
            const kk = XU(xk.kM, mk, Gk),
              Hk = ck[ck.length - 1];
            void 0 !== Hk && (kk - Hk.left) / 100 * Qk < hk ? Hk.markers.push(xk) : ck.push({
              left: kk,
              markers: [xk]
            })
          }
          return ck.flatMap((kk => {
            const Qk = kk.markers.filter((kk => kk.kM >= mk)),
              hk = 0 === Qk.length ? -1 : XU(Qk[0].kM, mk, Gk);
            return hk >= 0 && hk <= 100 ? [{
              left: hk,
              markers: Qk
            }] : []
          }))
        }(mk.markers, Gk, Qk, Jk.track, Jk.marker) : []), [mk.markers, Qk, Gk, Jk]);
        return (0, jk.jsx)("div", {
          ref: Hk,
          className: "ReplayTimelineMoments",
          children: Zk.map((kk => (0, jk.jsx)(NU, {
            cluster: kk,
            TM: hk,
            onSeek: xk
          }, kk.markers[0].kM)))
        })
      })),
      VU = (0, ck.memo)((function(kk) {
        let {
          moments: mk
        } = kk;
        return null === mk.followed ? null : (0, jk.jsx)(tU.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, jk.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: mk.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: mk.scope,
          onChange: mk.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      zU = (0, ck.memo)((function(kk) {
        var mk, Gk;
        let {
          maxTick: Qk,
          displayTick: hk,
          TM: xk,
          cameraKeyframes: Jk,
          playbackMark: dk,
          moments: Zk,
          onSeek: Mk,
          onPause: nk,
          onScrubTickChange: ek,
          onMoveCameraKeyframe: Xk,
          onUpdateCameraKeyframe: Uk,
          onDeleteCameraKeyframe: gk,
          onUseCurrentCamera: lk,
          onMarkRange: pk,
          onCropRange: qk,
          onDeleteKeyframesInRange: Ck,
          onClearMark: Rk,
          zoomLevel: Pk,
          onZoomLevelChange: Lk
        } = kk;
        const ik = (0, ck.useRef)(null),
          Ik = (0, ck.useRef)(null),
          Tk = (0, ck.useRef)(!1),
          vk = (0, ck.useRef)(!1),
          Sk = (0, ck.useRef)(Pk),
          uk = (0, ck.useRef)(null),
          Dk = (0, ck.useRef)(null),
          ak = (0, ck.useRef)(null),
          wk = (0, ck.useRef)(null),
          [Ek, Yk] = (0, ck.useState)(null),
          [Ok, Kk] = (0, ck.useState)(hk),
          [bk, tk] = (0, ck.useState)(null),
          [Bk, Nk] = (0, ck.useState)(null),
          [Wk, Vk] = (0, ck.useState)(null),
          [zk, Ak] = (0, ck.useState)(null),
          yk = (0, ck.useMemo)((() => Jk.map((kk => kk.kM))), [Jk]),
          Fk = null !== Ek && void 0 !== Ek ? Ek : hk,
          {
            viewStart: fk,
            viewEnd: rk
          } = (0, ck.useMemo)((() => function(kk) {
            const mk = kk.maxTick + 1,
              Gk = Math.max(1, Math.ceil(mk / kk.zoomLevel)),
              Qk = Math.floor(Gk / 2);
            let hk = kk.centerTick - Qk;
            return hk = Math.max(0, Math.min(hk, kk.maxTick - Gk + 1)), {
              viewStart: hk,
              viewEnd: Math.min(kk.maxTick, hk + Gk - 1)
            }
          }({
            maxTick: Qk,
            zoomLevel: Pk,
            centerTick: Ok
          })), [Qk, Pk, Ok]);
        (0, ck.useEffect)((() => {
          if (null !== Ek || null !== Dk.current || null !== ak.current || null !== wk.current) return;
          if (Tk.current) return void(Tk.current = !1);
          if (vk.current) return void(vk.current = !1);
          const kk = Sk.current !== Pk;
          Sk.current = Pk, kk && Kk(hk)
        }), [Pk, hk, Ek]);
        const sk = (0, ck.useCallback)((kk => {
            let mk = eU(kk, Qk);
            return dk && (mk = Math.max(dk.inTick, Math.min(mk, dk.outTick))), mk
          }), [Qk, dk]),
          km = (0, ck.useCallback)((kk => {
            var mk;
            const Gk = function(kk, mk, Gk, Qk) {
              const hk = null !== Gk && (kk < Gk.inTick || kk > Gk.outTick),
                ck = RU(Gk, Qk);
              return {
                kM: Math.max(0, kk - 3 * mk),
                clearMark: hk && ck,
                pastMark: hk && !ck
              }
            }(kk, xk, dk, null !== (mk = null === Zk || void 0 === Zk ? void 0 : Zk.gameMark) && void 0 !== mk ? mk : null);
            Gk.clearMark && Rk(), Gk.pastMark ? (nk(), Mk(Gk.kM, {
              ignorePlaybackMark: !0
            })) : Mk(Gk.kM)
          }), [null === Zk || void 0 === Zk ? void 0 : Zk.gameMark, Rk, nk, Mk, dk, xk]),
          mm = (0, ck.useCallback)(((kk, mk) => {
            const Gk = sk(kk);
            Mk(Gk), mk && Kk(Gk)
          }), [sk, Mk]),
          Gm = (0, ck.useCallback)(((kk, mk) => {
            const Gk = sk(kk);
            Yk(Gk), ek(Gk), mm(Gk, mk)
          }), [sk, mm, ek]),
          Qm = (0, ck.useCallback)((() => {
            Yk((kk => (null !== kk && Kk(kk), null))), ek(null)
          }), [ek]),
          hm = (0, ck.useCallback)((() => {
            Vk(null), Ak(null)
          }), []),
          cm = (0, ck.useCallback)((kk => {
            const mk = ik.current;
            if (!mk) return 0;
            return eU(UU(qU(kk, mk), fk, rk), Qk)
          }), [Qk, rk, fk]),
          xm = (0, ck.useCallback)((kk => {
            const mk = Ik.current;
            if (!mk) return 0;
            return eU(UU(qU(kk, mk), 0, Qk), Qk)
          }), [Qk]),
          Hm = (0, ck.useMemo)((() => {
            if (!bk) return [...yk];
            const kk = yk.filter((kk => kk !== bk.fromTick));
            return kk.push(bk.previewTick), kk.sort(((kk, mk) => kk - mk)), kk
          }), [yk, bk]),
          Jm = (0, ck.useMemo)((() => {
            var kk;
            return Bk && null !== (kk = Jk.find((kk => kk.kM === Bk.kM))) && void 0 !== kk ? kk : null
          }), [Jk, Bk]),
          dm = (0, ck.useMemo)((() => !!Jm && Jk.some((kk => kk.kM > Jm.kM))), [Jk, Jm]);
        (0, ck.useEffect)((() => {
          Bk && !Jm && Nk(null)
        }), [Bk, Jm]), (0, ck.useEffect)((() => {
          if (!zk) return () => {};
          const kk = kk => {
            "Escape" === kk.key && hm()
          };
          return window.addEventListener("keydown", kk), () => {
            window.removeEventListener("keydown", kk)
          }
        }), [hm, zk]);
        const Zm = (0, ck.useCallback)(((kk, mk) => {
            hm(), nk(), Mk(kk, {
              ignorePlaybackMark: !0
            }), Nk({
              kM: kk,
              rect: mk.getBoundingClientRect()
            })
          }), [hm, nk, Mk]),
          jm = (0, ck.useCallback)(((kk, mk) => Gk => {
            0 === Gk.button && (Gk.stopPropagation(), Nk(null), hm(), nk(), uk.current = {
              fromTick: kk,
              startX: Gk.clientX,
              startY: Gk.clientY,
              didDrag: !1,
              track: mk
            }, tk({
              fromTick: kk,
              previewTick: kk,
              track: mk
            }), Gk.currentTarget.setPointerCapture(Gk.pointerId))
          }), [hm, nk]),
          Mm = (0, ck.useCallback)((kk => {
            if (!bk) return;
            kk.stopPropagation();
            const mk = uk.current;
            if (mk && !mk.didDrag) {
              const Gk = kk.clientX - mk.startX,
                Qk = kk.clientY - mk.startY;
              Math.hypot(Gk, Qk) > 5 && (mk.didDrag = !0)
            }
            const Gk = "detail" === bk.track ? cm(kk.clientX) : xm(kk.clientX);
            Gk !== bk.previewTick && tk({
              ...bk,
              previewTick: Gk
            })
          }), [bk, cm, xm]),
          nm = (0, ck.useCallback)((kk => {
            if (!bk) return;
            kk.stopPropagation();
            const mk = uk.current,
              Gk = "detail" === bk.track ? cm(kk.clientX) : xm(kk.clientX);
            mk && !mk.didDrag ? Zm(mk.fromTick, kk.currentTarget) : Gk !== bk.fromTick && Xk(bk.fromTick, Gk), tk(null), uk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), [bk, Xk, Zm, cm, xm]),
          em = (0, ck.useCallback)((kk => {
            if (0 !== kk.button) return;
            Nk(null), nk();
            const mk = cm(kk.clientX);
            Dk.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              startTick: mk,
              currentTick: mk,
              didSelect: !1
            }, Vk(null), Ak(null), kk.currentTarget.setPointerCapture(kk.pointerId)
          }), [nk, cm]),
          Xm = (0, ck.useCallback)((kk => {
            const mk = Dk.current;
            if (!mk || mk.pointerId !== kk.pointerId) return;
            const Gk = cm(kk.clientX);
            if (mk.currentTick = Gk, !mk.didSelect) {
              const Gk = kk.clientX - mk.startX,
                Qk = kk.clientY - mk.startY;
              if (Math.hypot(Gk, Qk) <= 5) return;
              mk.didSelect = !0
            }
            const Qk = Math.min(mk.startTick, Gk),
              hk = Math.max(mk.startTick, Gk);
            Vk({
              startTick: Qk,
              endTick: hk
            })
          }), [cm]),
          Um = (0, ck.useCallback)((kk => {
            const mk = Dk.current;
            if (!mk || mk.pointerId !== kk.pointerId) return;
            if (Dk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), !mk.didSelect) return hm(), void mm(mk.startTick, !0);
            const Gk = cm(kk.clientX),
              Qk = Math.min(mk.startTick, Gk),
              hk = Math.max(mk.startTick, Gk),
              ck = {
                startTick: Qk,
                endTick: hk
              };
            Vk(ck);
            const xk = ik.current;
            if (!xk) return;
            const Hk = xk.getBoundingClientRect(),
              Jk = XU(Qk, fk, rk) / 100,
              dk = XU(hk, fk, rk) / 100,
              Zk = Hk.left + Jk * Hk.width,
              jk = Hk.left + dk * Hk.width;
            Ak({
              ...ck,
              rect: new DOMRect(Zk, Hk.top, Math.max(jk - Zk, 1), Hk.height)
            })
          }), [hm, mm, cm, rk, fk]),
          gm = (0, ck.useCallback)((kk => mk => {
            if (0 !== mk.button) return;
            mk.stopPropagation(), Nk(null), hm(), nk(), ak.current = {
              pointerId: mk.pointerId,
              track: kk
            }, mk.currentTarget.setPointerCapture(mk.pointerId);
            const Gk = "detail" === kk ? cm(mk.clientX) : xm(mk.clientX);
            Gm(Gk, !1)
          }), [hm, nk, Gm, cm, xm]),
          lm = (0, ck.useCallback)((kk => {
            const mk = ak.current;
            if (!mk || mk.pointerId !== kk.pointerId) return;
            kk.stopPropagation();
            const Gk = "detail" === mk.track ? cm(kk.clientX) : xm(kk.clientX);
            Gm(Gk, !1)
          }), [Gm, cm, xm]),
          pm = (0, ck.useCallback)((kk => {
            const mk = ak.current;
            mk && mk.pointerId === kk.pointerId && (kk.stopPropagation(), ak.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), Qm())
          }), [Qm]),
          qm = (0, ck.useCallback)((kk => {
            0 === kk.button && (hm(), nk(), wk.current = {
              pointerId: kk.pointerId
            }, kk.currentTarget.setPointerCapture(kk.pointerId), Gm(xm(kk.clientX), !0))
          }), [hm, nk, Gm, xm]),
          Cm = (0, ck.useCallback)((kk => {
            const mk = wk.current;
            mk && mk.pointerId === kk.pointerId && Gm(xm(kk.clientX), !0)
          }), [Gm, xm]),
          om = (0, ck.useCallback)((kk => {
            const mk = wk.current;
            mk && mk.pointerId === kk.pointerId && (wk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), Qm())
          }), [Qm]),
          Rm = (0, ck.useCallback)((kk => {
            const mk = Math.max(1, kk.endTick - kk.startTick + 1),
              Gk = Qk + 1,
              hk = Gk / mk,
              ck = Math.max(1, Math.ceil(Gk / hk)),
              xk = kk.startTick + Math.floor((ck - 1) / 2);
            vk.current = !0, Sk.current = hk, Kk(eU(xk, Qk)), Lk(hk), hm()
          }), [hm, Qk, Lk]),
          Pm = (0, ck.useCallback)((kk => {
            pk(kk), hm()
          }), [hm, pk]),
          Lm = (0, ck.useCallback)((kk => {
            qk(kk), hm()
          }), [hm, qk]),
          im = (0, ck.useCallback)((kk => {
            Ck(kk), hm()
          }), [hm, Ck]),
          Im = (0, ck.useCallback)((() => {
            Rk(), hm()
          }), [hm, Rk]);
        (0, ck.useEffect)((() => {
          const kk = ik.current;
          if (!kk) return () => {};
          const mk = mk => {
            mk.preventDefault();
            const Gk = eU(UU(qU(mk.clientX, kk), fk, rk), Qk),
              hk = mk.deltaY < 0 ? "in" : "out",
              ck = pU(Pk, hk);
            ck !== Pk && (Tk.current = !0, Kk(Gk), Lk(ck))
          };
          return kk.addEventListener("wheel", mk, {
            passive: !1
          }), () => {
            kk.removeEventListener("wheel", mk)
          }
        }), [Qk, Lk, rk, fk, Pk]);
        const Tm = XU(Fk, fk, rk),
          Sm = CU(Fk, Qk),
          um = CU(fk, Qk),
          Dm = Qk > 0 ? CU(rk, Qk) : 100,
          am = null !== dk,
          wm = null !== (mk = null === dk || void 0 === dk ? void 0 : dk.inTick) && void 0 !== mk ? mk : 0,
          Em = null !== (Gk = null === dk || void 0 === dk ? void 0 : dk.outTick) && void 0 !== Gk ? Gk : Qk,
          Ym = CU(wm, Qk),
          Om = Math.max(CU(Em, Qk) - Ym, 0),
          Km = XU(Math.max(wm, fk), fk, rk),
          bm = XU(Math.min(Em, rk), fk, rk),
          tm = Math.max(bm - Km, 0),
          Bm = am && Em >= fk && wm <= rk,
          Nm = XU(wm, fk, rk),
          Wm = XU(Em, fk, rk),
          Vm = am && wm >= fk && wm <= rk,
          zm = am && Em >= fk && Em <= rk,
          Am = CU(wm, Qk),
          ym = CU(Em, Qk),
          Fm = null !== Wk && void 0 !== Wk ? Wk : zk ? {
            startTick: zk.startTick,
            endTick: zk.endTick
          } : null,
          fm = Fm ? XU(Math.max(Fm.startTick, fk), fk, rk) : 0,
          rm = Fm ? XU(Math.min(Fm.endTick, rk), fk, rk) : 0,
          sm = Math.max(rm - fm, 0),
          kG = null !== Fm && Fm.endTick >= fk && Fm.startTick <= rk,
          mG = (0, ck.useMemo)((() => oU(0, Qk, xk)), [Qk, xk]),
          GG = (0, ck.useMemo)((() => oU(fk, rk, xk)), [fk, rk, xk]),
          QG = (0, ck.useMemo)((() => Hm.filter((kk => kk >= fk && kk <= rk))), [Hm, rk, fk]),
          hG = (0, ck.useCallback)(((kk, mk, Gk) => {
            const hk = "detail" === mk ? XU(kk, fk, rk) : CU(kk, Qk),
              ck = null !== bk && Gk === bk.fromTick,
              xk = null !== Bk && Bk.kM === Gk;
            return (0, jk.jsx)("button", {
              type: "button",
              className: Hk()("ReplayTimelineCameraKeyframeMarker", "detail" === mk ? "Detail" : "Overview", {
                Dragging: ck,
                Selected: xk
              }),
              style: {
                left: `${hk}%`
              },
              onPointerDown: jm(Gk, mk),
              onPointerMove: Mm,
              onPointerUp: nm,
              onPointerCancel: nm,
              "aria-label": `Camera keyframe at tick ${Gk}`
            }, `cam-${mk}-${Gk}`)
          }), [jm, Bk, nm, bk, Qk, Mm, rk, fk]),
          cG = (0, ck.useCallback)((kk => bk && kk === bk.previewTick ? bk.fromTick : kk), [bk]);
        return Qk <= 0 ? null : (0, jk.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Bk && Jm && (0, vG.createPortal)((0, jk.jsx)(KU, {
            keyframe: Jm,
            anchor: Bk,
            hasOutgoingSegment: dm,
            onClose: () => {
              Nk(null)
            },
            onApply: Uk,
            onDelete: gk,
            onUseCurrentCamera: lk
          }), document.body), zk && (0, vG.createPortal)((0, jk.jsx)(bU, {
            anchor: zk,
            hasPlaybackMark: am,
            onClose: hm,
            onMark: Pm,
            onZoom: Rm,
            onCrop: Lm,
            onDeleteKeyframes: im,
            onClearMark: Im
          }), document.body), (0, jk.jsxs)("div", {
            className: Hk()("ReplayTimelineOverviewSection", {
              Hidden: Pk <= 1
            }),
            children: [(0, jk.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, jk.jsxs)("div", {
              ref: Ik,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: qm,
              onPointerMove: Cm,
              onPointerUp: om,
              onPointerCancel: om,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": Qk,
              "aria-valuenow": Fk,
              tabIndex: 0,
              children: [mG.map((kk => {
                const mk = CU(kk, Qk);
                return (0, jk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${mk}%`
                  }
                }, kk)
              })), am && (0, jk.jsxs)(jk.Fragment, {
                children: [(0, jk.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Ym}%`,
                    width: `${Om}%`
                  }
                }), (0, jk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Am}%`
                  },
                  "aria-hidden": !0
                }), (0, jk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${ym}%`
                  },
                  "aria-hidden": !0
                })]
              }), Hm.map((kk => hG(kk, "overview", cG(kk)))), (0, jk.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${um}%`,
                  width: `${Math.max(Dm-um,.5)}%`
                }
              }), (0, jk.jsx)("button", {
                type: "button",
                className: Hk()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Ek
                }),
                style: {
                  left: `${Sm}%`
                },
                onPointerDown: gm("overview"),
                onPointerMove: lm,
                onPointerUp: pm,
                onPointerCancel: pm,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, jk.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, jk.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, jk.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Zk && (0, jk.jsx)(VU, {
                moments: Zk
              }), (0, jk.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [gU(fk, xk), " \u2013 ", gU(rk, xk), Pk > 1 && (0, jk.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: lU(Pk)
                })]
              })]
            }), (0, jk.jsxs)("div", {
              ref: ik,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: em,
              onPointerMove: Xm,
              onPointerUp: Um,
              onPointerCancel: Um,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": fk,
              "aria-valuemax": rk,
              "aria-valuenow": Fk,
              tabIndex: 0,
              children: [GG.map((kk => {
                const mk = XU(kk, fk, rk);
                return (0, jk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${mk}%`
                  }
                }, kk)
              })), Bm && (0, jk.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Km}%`,
                  width: `${tm}%`
                }
              }), Vm && (0, jk.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${Nm}%`
                },
                "aria-label": `Play range start at tick ${wm}`
              }), zm && (0, jk.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Wm}%`
                },
                "aria-label": `Play range end at tick ${Em}`
              }), kG && Fm && (0, jk.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${fm}%`,
                  width: `${sm}%`
                }
              }), Zk && (0, jk.jsx)(WU, {
                moments: Zk,
                viewStart: fk,
                viewEnd: rk,
                TM: xk,
                onSeekMoment: km
              }), QG.map((kk => hG(kk, "detail", cG(kk)))), (0, jk.jsx)("button", {
                type: "button",
                className: Hk()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Ek
                }),
                style: {
                  left: `${Tm}%`
                },
                onPointerDown: gm("detail"),
                onPointerMove: lm,
                onPointerUp: pm,
                onPointerCancel: pm,
                "aria-label": "Scrub playhead"
              })]
            }), (0, jk.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, jk.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var AU = Gk(10179);
    const yU = (0, ck.memo)((function(kk) {
      let {
        enabled: mk
      } = kk;
      const Gk = (0, ck.useRef)(!1),
        Qk = (0, ck.useRef)(null),
        [hk, xk] = (0, ck.useState)(!1),
        Jk = (0, ck.useCallback)((kk => {
          mk && 0 === kk.button && (Gk.current = !0, xk(!0), Qk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, kk.currentTarget.setPointerCapture(kk.pointerId))
        }), [mk]),
        dk = (0, ck.useCallback)((kk => {
          if (!mk || !Gk.current || !Qk.current) return;
          const hk = kk.clientX - Qk.current.x,
            ck = kk.clientY - Qk.current.y;
          Qk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, ek.gameBridge.send("dragReplayCamera", {
            dx: hk,
            dy: ck
          })
        }), [mk]),
        Zk = (0, ck.useCallback)((kk => {
          Gk.current && (Gk.current = !1, xk(!1), Qk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId))
        }), []);
      return mk ? (0, jk.jsx)("div", {
        className: Hk()("ReplayViewerCameraDragSurface", {
          Dragging: hk
        }),
        onPointerDown: Jk,
        onPointerMove: dk,
        onPointerUp: Zk,
        onPointerCancel: Zk,
        "aria-hidden": !0
      }) : null
    }));
    var FU = Gk(7212),
      fU = Gk(7208),
      rU = Gk(6769);
    const sU = (0, ck.memo)((function(kk) {
        var mk, Gk, Qk;
        let {
          anchorRect: hk,
          anchorRef: xk,
          onClose: Jk
        } = kk;
        const Zk = (0, ck.useRef)(null),
          Mk = EU(Zk, hk),
          [nk, ek] = (0, ck.useState)(fU.b),
          Xk = (0, ck.useMemo)((() => Object.values(nk).every((kk => kk))), [nk]);
        (0, dk.h)("replayViewer|uiVisibilityChanged", (() => {
          ek((0, fU.b)())
        })), YU(Zk, Jk, xk);
        const Uk = (0, ck.useCallback)(((kk, mk) => {
            (0, fU.e)(kk, mk), ek((0, fU.b)())
          }), []),
          gk = (0, ck.useCallback)((kk => {
            for (const {
                group: mk
              }
              of FU.c)(0, fU.e)(mk, kk);
            ek((0, fU.b)())
          }), []),
          lk = wU(hk);
        return (0, vG.createPortal)((0, jk.jsxs)(Ph.c, {
          level: 3,
          ref: Zk,
          className: Hk()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (mk = null === Mk || void 0 === Mk ? void 0 : Mk.placeBelow) && void 0 !== mk && mk,
            Positioned: null !== Mk
          }),
          style: {
            left: `${null!==(Gk=null===Mk||void 0===Mk?void 0:Mk.left)&&void 0!==Gk?Gk:lk.left}px`,
            top: `${null!==(Qk=null===Mk||void 0===Mk?void 0:Mk.top)&&void 0!==Qk?Qk:lk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, jk.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, jk.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, jk.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, jk.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, jk.jsx)(rU.d, {
                checked: Xk,
                onChange: kk => {
                  gk(kk.target.checked)
                }
              }), (0, jk.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), FU.c.map((kk => {
              let {
                group: mk,
                label: Gk
              } = kk;
              return (0, jk.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, jk.jsx)(rU.d, {
                  checked: nk[mk],
                  onChange: kk => {
                    Uk(mk, kk.target.checked)
                  }
                }), (0, jk.jsx)("span", {
                  children: Gk
                })]
              }, mk)
            }))]
          })]
        }), document.body)
      })),
      kg = (0, ck.memo)((function(kk) {
        let {
          disabled: mk
        } = kk;
        const Gk = (0, ck.useRef)(null),
          [Qk, hk] = (0, ck.useState)(!1),
          [xk, Hk] = (0, ck.useState)(null),
          Jk = (0, ck.useCallback)((() => {
            Gk.current && (Hk(Gk.current.getBoundingClientRect()), hk((kk => !kk)))
          }), []),
          dk = (0, ck.useCallback)((() => {
            hk(!1)
          }), []);
        return (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)("div", {
            ref: Gk,
            children: (0, jk.jsx)(ih.d, {
              className: "ReplayViewerActionButton",
              onClick: Jk,
              disabled: mk,
              children: (0, jk.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), Qk && xk && (0, jk.jsx)(sU, {
            anchorRect: xk,
            anchorRef: Gk,
            onClose: dk
          })]
        })
      })),
      mg = ["freeCamUp", "freeCamDown"];

    function Gg(kk, mk) {
      ek.gameBridge.send("holdReplayFreecamVertical", {
        action: kk,
        held: mk
      })
    }
    const Qg = (0, ck.memo)((function() {
      (0, ck.useEffect)((() => () => {
        ! function() {
          ek.gameBridge.send("moveReplayFreecam", null);
          for (const kk of mg) Gg(kk, !1)
        }()
      }), []);
      const kk = (0, ck.useCallback)((kk => {
          ek.gameBridge.send("moveReplayFreecam", kk)
        }), []),
        mk = (0, ck.useCallback)((kk => ({
          onTouchStart: mk => {
            mk.preventDefault(), mk.stopPropagation(), Gg(kk, !0)
          },
          onTouchEnd: mk => {
            mk.preventDefault(), mk.stopPropagation(), Gg(kk, !1)
          },
          onTouchCancel: mk => {
            mk.preventDefault(), mk.stopPropagation(), Gg(kk, !1)
          }
        })), []);
      return (0, jk.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, jk.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, jk.jsx)(gQ, {
            onMove: kk,
            mode: "pinned"
          })
        }), (0, jk.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, jk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...mk("freeCamUp"),
            children: (0, jk.jsx)(Ek.c, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, jk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...mk("freeCamDown"),
            children: (0, jk.jsx)(Ek.c, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var hg = Gk(6081),
      cg = Gk(39351),
      xg = Gk(10161),
      Hg = Gk(10190),
      Jg = Gk(10204);
    const dg = [],
      Zg = (0, ck.memo)((function() {
        const kk = (0, Sm.i)(),
          {
            gameState: mk
          } = (0, pk.o)(["gameState"]),
          Gk = "inGame" === mk;
        return (0, Ak.e)("replayViewerRequested", (kk => {
          (0, Sm.g)("toggle" === kk ? !(0, Sm.d)() : "open" === kk)
        })), (0, ck.useEffect)((() => {
          if (!Gk) return;
          const kk = (0, MU.n)();
          (0, jU.f)().then((mk => null !== mk ? (0, xg.e)(mk) : null === kk ? void 0 : (0, xg.m)(kk.key, kk.start))).catch((kk => {
            (0, Sm.g)(!0), (0, cg.f)(kk)
          }))
        }), [Gk]), kk ? (0, jk.jsx)(jg, {}) : null
      })),
      jg = (0, ck.memo)((function() {
        var kk, mk, Gk, Qk, hk, xk, Jk, dk, Zk, Mk, nk, Xk, Uk, gk;
        const lk = ck.useRef(null),
          [qk, Ck] = (0, ck.useState)(1),
          [Pk, Lk] = (0, ck.useState)(null),
          [ik, Ik] = (0, ck.useState)(!1),
          {
            isTouchScreen: Tk
          } = (0, pk.o)(["isTouchScreen"]),
          vk = (0, Ak.l)("replay"),
          Sk = (0, Ak.l)("replayEdits"),
          uk = null !== vk,
          Dk = null !== (kk = null === vk || void 0 === vk ? void 0 : vk.kM) && void 0 !== kk ? kk : 0,
          ak = null !== (mk = null === vk || void 0 === vk ? void 0 : vk.totalTicks) && void 0 !== mk ? mk : 0,
          wk = Math.max(0, ak - 1),
          Yk = null !== (Gk = null === vk || void 0 === vk ? void 0 : vk.playing) && void 0 !== Gk && Gk,
          Ok = null !== (Qk = null === vk || void 0 === vk ? void 0 : vk.speed) && void 0 !== Qk ? Qk : 1,
          Kk = null !== (hk = null === vk || void 0 === vk ? void 0 : vk.TM) && void 0 !== hk ? hk : 20,
          bk = null !== Pk && void 0 !== Pk ? Pk : Dk,
          tk = null !== (xk = null === vk || void 0 === vk ? void 0 : vk.freecam) && void 0 !== xk && xk,
          Bk = null !== (Jk = null === vk || void 0 === vk ? void 0 : vk.cameraMode) && void 0 !== Jk ? Jk : "recording",
          Nk = null !== (dk = null === Sk || void 0 === Sk ? void 0 : Sk.cameraKeyframes) && void 0 !== dk ? dk : dg,
          Wk = null !== (Zk = null === Sk || void 0 === Sk ? void 0 : Sk.playbackMark) && void 0 !== Zk ? Zk : null,
          Vk = (0, AU.i)(null !== (Mk = null === vk || void 0 === vk ? void 0 : vk.id) && void 0 !== Mk ? Mk : null),
          zk = uk && (0, AU.d)() && RU(Wk, null !== (nk = null === Vk || void 0 === Vk ? void 0 : Vk.gameMark) && void 0 !== nk ? nk : null),
          {
            t: yk
          } = (0, Rk.F)(),
          Fk = null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.fileName) && void 0 !== Xk ? Xk : null,
          fk = null !== (Uk = null === Sk || void 0 === Sk ? void 0 : Sk.unsavedChanges) && void 0 !== Uk && Uk,
          rk = null !== (gk = null === Sk || void 0 === Sk ? void 0 : Sk.suggestSaveAs) && void 0 !== gk && gk,
          sk = (0, Ak.l)("replayVideoExporting"),
          km = !sk && uk && ("freecam" === Bk || ("recording" === Bk || "keyframe" === Bk) && !Yk),
          mm = Tk && uk && "freecam" === Bk && !sk && !ik;
        (0, hG.e)(!0, !0, "ReplayViewerOverlay"), (0, ck.useEffect)((() => {
          ek.gameBridge.send("syncReplayCameraMode", null)
        }), [tk]);
        const Gm = (0, ck.useCallback)(((kk, mk) => {
            ek.gameBridge.send("seekReplay", {
              kM: kk,
              ignorePlaybackMark: null === mk || void 0 === mk ? void 0 : mk.ignorePlaybackMark
            })
          }), []),
          Qm = (0, ck.useCallback)((() => {
            ek.gameBridge.send("setReplayPlaying", !1)
          }), []),
          hm = (0, ck.useCallback)(((kk, mk) => {
            ek.gameBridge.send("moveReplayCameraKeyframe", {
              from: kk,
              to: mk
            })
          }), []),
          cm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("setReplayCameraKeyframe", kk)
          }), []),
          xm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk,
              end: kk
            })
          }), []),
          Hm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk.startTick,
              end: kk.endTick
            })
          }), []),
          Jm = (0, ck.useCallback)((() => ek.gameBridge.lookup("replayCamera", null)), []),
          dm = (0, ck.useCallback)((kk => {
            Lk(kk)
          }), []),
          Zm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("setReplayPlaybackMark", {
              inTick: kk.startTick,
              outTick: kk.endTick
            })
          }), []),
          jm = (0, ck.useCallback)((() => {
            ek.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Mm = (0, ck.useCallback)((kk => {
            const mk = ek.gameBridge.latest("replay");
            if (null === mk || kk.endTick <= kk.startTick) return;
            const Gk = kk.startTick,
              Qk = kk.endTick;
            aQ.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((kk => {
              var hk;
              if (!0 !== kk) return;
              if ((null === (hk = ek.gameBridge.latest("replay")) || void 0 === hk ? void 0 : hk.id) !== mk.id) return;
              ek.gameBridge.send("cropReplay", {
                start: Gk,
                end: Qk
              }) && ((0, AU.e)(mk.id, Gk, Qk), Lk(null), Ck(1))
            }))
          }), []),
          nm = (0, ck.useCallback)(((kk, mk) => {
            Ck(1), Lk(null), (0, AU.f)(kk, mk).catch(cg.f)
          }), []),
          em = (0, ck.useCallback)(((kk, mk) => {
            (0, Hg.b)().then((Gk => {
              Gk && nm(kk, mk)
            }))
          }), [nm]),
          Xm = (0, ck.useCallback)((kk => {
            var mk;
            const Gk = null === (mk = kk.target.files) || void 0 === mk ? void 0 : mk[0];
            if (kk.target.value = "", !Gk) return;
            const Qk = new FileReader;
            Qk.onload = () => {
              em(new Uint8Array(Qk.result), {
                fileName: Gk.name
              })
            }, Qk.onerror = () => {
              (0, cg.f)(Qk.error)
            }, Qk.readAsArrayBuffer(Gk)
          }), [em]),
          Um = (0, ck.useCallback)((() => {
            const kk = () => {
              null !== lk.current && (0, hg.f)(lk.current)
            };
            hU() ? async function() {
              try {
                const [kk] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [QU]
                }), mk = await kk.getFile();
                return {
                  handle: kk,
                  bytes: new Uint8Array(await mk.arrayBuffer())
                }
              } catch (kk) {
                if (cU(kk)) return null;
                throw kk
              }
            }().then((kk => {
              kk && em(kk.bytes, {
                fileHandle: kk.handle
              })
            })).catch((mk => {
              console.error(mk), aQ.NotificationProvider.showPromptPopup({
                title: cg.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((mk => {
                !0 === mk && kk()
              }))
            })): kk()
          }), [em]),
          gm = (0, ck.useCallback)((async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let mk;
            try {
              mk = await ZU(kk, {
                files: (0, vn.e)(),
                pickerSupported: hU,
                chooseFile: xU,
                write: HU,
                downloadSupported: un.f,
                download: un.j,
                onFallback: console.error
              })
            } catch (Gk) {
              return void(0, cg.j)("Failed to save recording", Gk)
            }
            "written" !== mk && "downloaded" !== mk || (() => {
              const kk = aQ.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                kk.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          lm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("replayAction", kk)
          }), []),
          pm = (0, ck.useCallback)((kk => {
            Ck((mk => pU(mk, kk)))
          }), []),
          qm = (0, ck.useCallback)((kk => {
            if (!ek.gameBridge.latest("replayVideoExporting")) switch (kk) {
              case "replayLoad":
                Um();
                break;
              case "replaySave":
                gm(!1);
                break;
              case "replaySaveAs":
                gm(!0);
                break;
              case "replayTimelineZoomIn":
                pm("in");
                break;
              case "replayTimelineZoomOut":
                pm("out")
            }
          }), [Um, gm, pm]);
        (0, Ak.e)("replayUiActionRequested", qm);
        const Cm = (0, ck.useCallback)((kk => {
            ek.gameBridge.send("setReplayCameraMode", kk)
          }), []),
          om = uk ? ih.d : ih.k,
          Rm = fk && !rk ? ih.k : ih.d,
          Pm = fk && rk ? ih.k : ih.d;
        return (0, jk.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, jk.jsx)(yU, {
            enabled: km
          }), mm && (0, jk.jsx)(Qg, {}), (0, jk.jsx)("input", {
            ref: lk,
            type: "file",
            accept: un.c,
            className: "ReplayViewerFileInput",
            onChange: Xm
          }), (0, jk.jsxs)("div", {
            className: Hk()("ReplayViewerBar", {
              Collapsed: ik
            }),
            children: [zk && (0, jk.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, jk.jsx)(Ek.c, {
                name: "trophy"
              }), " ", yk("matchHistory:potgWatching")]
            }), (0, jk.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                ik ? Ik(!1) : uk ? Ik(!0) : (0, Sm.c)()
              },
              "aria-expanded": !ik,
              "aria-label": ik ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, jk.jsx)(Ek.c, {
                name: ik ? "angle-up" : "angle-down"
              })
            }), !ik && (0, jk.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [uk && ak > 0 && (0, jk.jsx)(zU, {
                maxTick: wk,
                displayTick: bk,
                TM: Kk,
                cameraKeyframes: Nk,
                playbackMark: Wk,
                moments: Vk,
                onSeek: Gm,
                onPause: Qm,
                onScrubTickChange: dm,
                onMoveCameraKeyframe: hm,
                onUpdateCameraKeyframe: cm,
                onDeleteCameraKeyframe: xm,
                onUseCurrentCamera: Jm,
                onMarkRange: Zm,
                onCropRange: Mm,
                onDeleteKeyframesInRange: Hm,
                onClearMark: jm,
                zoomLevel: qk,
                onZoomLevelChange: Ck
              }, wk), (0, jk.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, jk.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, jk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [uk && (0, jk.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Fk && void 0 !== Fk ? Fk : "Unsaved recording", fk ? " *" : ""]
                    }), (0, jk.jsxs)(om, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        qm("replayLoad")
                      },
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, jk.jsxs)(ih.d, {
                      className: "ReplayViewerActionButton",
                      onClick: Sm.c,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, jk.jsxs)(Rm, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        qm("replaySave")
                      },
                      disabled: !uk,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, jk.jsxs)(ih.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ek.gameBridge.send("leaveGame", {
                          reloadPath: (0, Jg.e)()
                        })
                      },
                      disabled: !uk,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, jk.jsxs)(Pm, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        qm("replaySaveAs")
                      },
                      disabled: !uk,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, jk.jsxs)(ih.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ek.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !uk || 0 === ak || sk,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, jk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, jk.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, jk.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, jk.jsx)(WM.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, jk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, jk.jsx)(QJ.h, {
                        tooltipInner: (0, jk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, jk.jsxs)(ih.ab, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Bk,
                          onClick: () => {
                            Cm("recording")
                          },
                          disabled: !uk,
                          children: ["Recorded ", (0, jk.jsx)(Ek.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, jk.jsx)(QJ.h, {
                        tooltipInner: (0, jk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, jk.jsxs)(ih.ab, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Bk,
                          onClick: () => {
                            Cm("freecam")
                          },
                          disabled: !uk,
                          children: ["Free ", (0, jk.jsx)(Ek.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, jk.jsx)(QJ.h, {
                        tooltipInner: (0, jk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, jk.jsxs)(ih.ab, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Bk,
                          onClick: () => {
                            Cm("keyframe")
                          },
                          disabled: !uk,
                          children: ["Preview ", (0, jk.jsx)(Ek.c, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, jk.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, jk.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, jk.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, jk.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: gU(bk, Kk)
                      }), (0, jk.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, jk.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: gU(wk, Kk)
                      })]
                    }), (0, jk.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", bk, " / ", wk]
                    })]
                  }), (0, jk.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, jk.jsxs)(ih.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        lm("replaySkipBack")
                      },
                      disabled: !uk,
                      children: [(0, jk.jsxs)("span", {
                        children: [" ", (0, jk.jsx)(Ek.c, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, jk.jsx)(WM.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, jk.jsxs)(ih.k, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        ek.gameBridge.send("setReplayPlaying", !Yk)
                      },
                      disabled: !uk,
                      children: [(0, jk.jsxs)("span", {
                        children: [" ", Yk ? (0, jk.jsx)(Ek.c, {
                          name: "pause"
                        }) : (0, jk.jsx)(Ek.c, {
                          name: "play"
                        }), " "]
                      }), (0, jk.jsx)(WM.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, jk.jsxs)(ih.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        lm("replaySkipForward")
                      },
                      disabled: !uk,
                      children: [(0, jk.jsxs)("span", {
                        children: [" ", (0, jk.jsx)(Ek.c, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, jk.jsx)(WM.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, jk.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, jk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, jk.jsxs)(ih.k, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        lm("replayRecordKeyframe")
                      },
                      disabled: !uk,
                      children: [(0, jk.jsx)(WM.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, jk.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, jk.jsx)(kg, {
                      disabled: !uk
                    }), Wk && (0, jk.jsx)(ih.ab, {
                      className: "ReplayViewerActionButton",
                      onClick: jm,
                      disabled: !uk,
                      children: (0, jk.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, jk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, jk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, jk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, jk.jsx)(ih.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          lm("replaySpeedDown")
                        },
                        disabled: !uk || (0, Sn.e)(Ok),
                        children: (0, jk.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, jk.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Ok, "\xd7"]
                      }), (0, jk.jsx)(ih.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          lm("replaySpeedUp")
                        },
                        disabled: !uk || (0, Sn.c)(Ok),
                        children: (0, jk.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, jk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, jk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, jk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, jk.jsxs)(ih.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          qm("replayTimelineZoomOut")
                        },
                        disabled: !uk || qk <= nU[0],
                        children: [(0, jk.jsx)("span", {
                          children: " \u2212 "
                        }), (0, jk.jsx)(WM.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, jk.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: lU(qk)
                      }), (0, jk.jsxs)(ih.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          qm("replayTimelineZoomIn")
                        },
                        disabled: !uk || qk >= nU[nU.length - 1],
                        children: [(0, jk.jsx)("span", {
                          children: " + "
                        }), (0, jk.jsx)(WM.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, jk.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !uk && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Mg = Gk(1724);

    function ng() {
      const [, kk] = (0, ck.useState)(0);
      return (0, dk.h)("replayViewer|uiVisibilityChanged", (() => {
          kk((kk => kk + 1))
        })), (0, dk.h)("replayViewer|replayLoaded", (() => {
          kk((kk => kk + 1))
        })),
        function() {
          if (!(0, Mg.g)()) return {};
          const kk = {
              [FU.b]: "true"
            },
            mk = (0, fU.b)();
          for (const {
              group: Gk,
              dataAttr: Qk
            }
            of FU.c) Qk && !mk[Gk] && (kk[Qk] = "true");
          return kk
        }()
    }
    var eg = Gk(39094),
      Xg = Gk(12807);
    const Ug = new Set(Object.values(Vk.s));

    function gg(kk) {
      ek.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !0
      }), ek.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !1
      })
    }
    var lg = Gk(12798);
    const pg = (0, ck.memo)((function() {
      var kk, mk, Gk;
      const Qk = (0, qk.n)("customButtons");
      (0, ck.useEffect)((() => Qk ? (ek.gameBridge.send("bindCustomButtonKeys", Qk.filter(Xg.h).map((kk => {
        let {
          id: mk,
          keycode: Gk
        } = kk;
        return {
          id: mk,
          keycode: Gk
        }
      }))), () => {
        ek.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [Qk]);
      const hk = (0, Nk.f)(),
        xk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.filter((kk => {
          return (0, Xg.h)(kk) && !(hk && (mk = kk.id, Ug.has(mk)));
          var mk
        }))) && void 0 !== kk ? kk : [],
        Hk = (0, lg.g)(),
        Jk = null !== (mk = null === (Gk = (0, ZG.c)()) || void 0 === Gk ? void 0 : Gk.hideButtonHints) && void 0 !== mk && mk,
        dk = "customButton" !== (null === Hk || void 0 === Hk ? void 0 : Hk.kind) || Jk ? null : Hk.id,
        Zk = xk.length > 0,
        Mk = (0, ck.useRef)(null);
      return (0, ck.useLayoutEffect)((() => {
        if (!Zk) return () => {};
        const kk = Mk.current,
          mk = kk.closest(".InGameUi"),
          Gk = () => {
            mk.style.setProperty("--custom-buttons-top", `${kk.offsetTop}px`)
          };
        Gk();
        const Qk = new ResizeObserver(Gk);
        return Qk.observe(kk), Qk.observe(kk.parentElement), () => {
          Qk.disconnect(), mk.style.removeProperty("--custom-buttons-top")
        }
      }), [Zk]), (0, jk.jsx)("div", {
        ref: Mk,
        className: "" + ((0, cG.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: xk.map((kk => {
          var mk, Gk;
          return (0, jk.jsx)(qg, {
            button: kk,
            padGlyph: kk.id === dk && null !== (mk = null === (Gk = (0, zm.f)()) || void 0 === Gk ? void 0 : Gk.getBoundButton("actionButton")) && void 0 !== mk ? mk : null
          }, kk.id)
        }))
      })
    }));

    function qg(kk) {
      let {
        button: mk,
        padGlyph: Gk
      } = kk;
      const Qk = (0, ck.useRef)(null),
        hk = () => {
          null !== Qk.current && (Qk.current = null, ek.gameBridge.send("pressCustomButton", {
            id: mk.id,
            down: !1
          }))
        };
      (0, ck.useEffect)((() => hk), []);
      const xk = (0, RQ.d)(hk, {
          pressesOnPointerDown: !0
        }),
        Hk = kk => {
          Qk.current === kk.pointerId && hk()
        };
      return (0, jk.jsxs)("div", {
        className: "CustomIcon",
        ...xk,
        onLostPointerCapture: Hk,
        children: [(0, jk.jsx)(tk.b, {
          icon: mk.icon,
          keyboardHint: (0, Xg.d)(mk.keycode),
          padGlyph: Gk,
          onPointerDown: kk => {
            try {
              kk.currentTarget.setPointerCapture(kk.pointerId)
            } catch {
              return
            }
            null === Qk.current && ek.gameBridge.send("pressCustomButton", {
              id: mk.id,
              down: !0
            }), Qk.current = kk.pointerId
          },
          onPointerUp: Hk,
          onPointerCancel: Hk,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), mk.description && (0, jk.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: mk.description
        })]
      })
    }
    const Cg = {
        [Vk.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Vk.s.next]: "sessionBasedGame:spectatorNextPlayer",
        [Vk.s.swapView]: "sessionBasedGame:spectatorSwapView",
        [Vk.s.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Vk.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Vk.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      og = new Set([Vk.s.previous, Vk.s.next, Vk.s.swapView]);

    function Rg(kk, mk) {
      return [...document.querySelectorAll(kk)].flatMap((kk => {
        const Gk = kk.getBoundingClientRect();
        return Gk.width > 0 && mk(Gk) && "hidden" !== getComputedStyle(kk).visibility ? [Gk] : []
      }))
    }

    function Pg(kk) {
      return null === kk.watching ? "flying" : kk.close ? "close" : "chase"
    }
    const Lg = (0, ck.memo)((function() {
        const kk = (0, qk.n)("_spectatorHud"),
          {
            t: mk
          } = (0, Rk.F)();
        return kk ? (0, jk.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Pg(kk),
          children: (0, jk.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, jk.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, jk.jsx)(Ek.c, {
                name: "eye"
              }), mk("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      ig = (0, ck.memo)((function() {
        const kk = (0, qk.n)("_spectatorHud"),
          mk = (0, qk.n)("customButtons"),
          {
            t: Gk
          } = (0, Rk.F)();
        if (!kk) return null;
        const Qk = (null !== mk && void 0 !== mk ? mk : []).filter((kk => void 0 !== Cg[kk.id]));
        return 0 === Qk.length ? null : (0, jk.jsx)(Ig, {
          children: Qk.map((kk => (0, jk.jsx)(Tg, {
            button: kk,
            label: Gk(Cg[kk.id])
          }, kk.id)))
        })
      }));

    function Ig(kk) {
      let {
        children: mk
      } = kk;
      const Gk = (0, ck.useRef)(null),
        {
          isTouchScreen: Qk
        } = (0, pk.o)(["isTouchScreen"]),
        hk = (0, ck.useRef)(null);
      return (0, dk.h)(em.e, (() => {
        var kk;
        null === (kk = hk.current) || void 0 === kk || kk.call(hk)
      })), (0, ck.useLayoutEffect)((() => {
        const kk = Gk.current;
        if (!Qk || !kk) return;
        const mk = () => {
          kk.style.removeProperty("translate");
          const mk = kk.getBoundingClientRect(),
            Gk = Rg(".JoystickBase, .TouchSprintHit", (kk => kk.left < mk.right && kk.right > mk.left && kk.bottom > mk.top)).map((kk => kk.top)),
            Qk = (0, em.n)(mk.left, mk.right, -1 / 0);
          null !== Qk && Gk.push(Qk);
          let hk = 0 === Gk.length ? 0 : mk.bottom + 6 - Math.min(...Gk);
          for (let kk = 0; hk > 0 && kk < 3; kk++) {
            const kk = mk.top - hk,
              Gk = mk.bottom - hk,
              Qk = Rg(".Joystick.Resting .JoystickBase, .TouchSprintHit", (Qk => Qk.left < mk.right && Qk.right > mk.left && Qk.top < Gk + 6 && Qk.bottom > kk)).map((kk => kk.top));
            if (0 === Qk.length) break;
            hk = mk.bottom + 6 - Math.min(...Qk)
          }
          hk > 0 && kk.style.setProperty("translate", `0 ${-Math.ceil(hk)}px`)
        };
        hk.current = mk, mk();
        const ck = new ResizeObserver(mk);
        return ck.observe(kk), ck.observe(kk.parentElement), window.addEventListener("resize", mk), () => {
          hk.current = null, ck.disconnect(), window.removeEventListener("resize", mk), kk.style.removeProperty("translate")
        }
      }), [Qk]), (0, jk.jsx)("div", {
        ref: Gk,
        className: "SpectatorControlsBar",
        children: mk
      })
    }

    function Tg(kk) {
      let {
        button: mk,
        label: Gk
      } = kk;
      const Qk = mk.id === Vk.s.playAgain,
        hk = og.has(mk.id),
        ck = Qk ? ih.k : ih.d,
        xk = (0, Xg.d)(mk.keycode);
      return (0, jk.jsx)(ck, {
        className: Hk()("SpectatorButton", {
          SpectatorIconButton: hk,
          SpectatorPlayAgain: Qk
        }),
        onClick: () => {
          gg(mk.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: hk ? Gk : void 0,
        title: hk ? void 0 === xk ? Gk : `${Gk} (${xk})` : void 0,
        children: (0, jk.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, jk.jsx)(Ek.c, {
            name: mk.icon
          }), !hk && (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Gk
            }), (0, jk.jsx)(WM.c, {
              className: "SpectatorButtonKey",
              keyCode: mk.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var vg = Gk(42706),
      Sg = Gk(1109);

    function ug(kk) {
      const mk = pk.b.get("clientEscMenuOptions");
      return "mouse" === kk ? mk.mouseSensitivity : (0, Sg.s)(mk)
    }
    const Dg = (0, ck.memo)((function() {
      const kk = (0, qk.n)("_spectatorHud");
      return kk && null !== kk.watching ? (0, jk.jsx)(ag, {}) : null
    }));

    function ag() {
      const kk = (0, ck.useRef)(null);
      return (0, ck.useEffect)((() => {
        const mk = kk.current,
          Gk = (0, nG.t)(mk);
        let Qk = null;
        const hk = kk => {
            if (null !== Qk && Qk.pointerId !== kk.pointerId) return;
            const Gk = 0 === kk.button || 2 === kk.button && "mouse" === kk.pointerType;
            if (Qk = Gk ? {
                pointerId: kk.pointerId,
                button: kk.button,
                x: kk.clientX,
                y: kk.clientY,
                dragging: !1,
                lastX: kk.clientX,
                lastY: kk.clientY,
                sensitivity: ug(kk.pointerType)
              } : null, null !== Qk) try {
              mk.setPointerCapture(kk.pointerId)
            } catch {}
          },
          ck = (kk, mk) => {
            if (kk.dragging)(0, vg.c)(mk.clientX - kk.lastX, mk.clientY - kk.lastY, kk.sensitivity);
            else {
              if (Math.hypot(mk.clientX - kk.x, mk.clientY - kk.y) <= 12) return;
              kk.dragging = !0
            }
            kk.lastX = mk.clientX, kk.lastY = mk.clientY
          },
          xk = kk => {
            var mk;
            (null === (mk = Qk) || void 0 === mk ? void 0 : mk.pointerId) === kk.pointerId && ck(Qk, kk)
          },
          Hk = kk => {
            var mk;
            if ((null === (mk = Qk) || void 0 === mk ? void 0 : mk.pointerId) !== kk.pointerId) return;
            const Gk = Qk;
            Qk = null, Gk.dragging ? ck(Gk, kk) : Gk.button === kk.button && Math.hypot(kk.clientX - Gk.x, kk.clientY - Gk.y) <= 12 && gg(2 === Gk.button ? Vk.s.previous : Vk.s.view)
          },
          Jk = kk => {
            var mk;
            (null === (mk = Qk) || void 0 === mk ? void 0 : mk.pointerId) === kk.pointerId && (Qk = null)
          };
        return mk.addEventListener("pointerdown", hk), mk.addEventListener("pointermove", xk), mk.addEventListener("pointerup", Hk), mk.addEventListener("pointercancel", Jk), mk.addEventListener("lostpointercapture", Jk), () => {
          Gk(), mk.removeEventListener("pointerdown", hk), mk.removeEventListener("pointermove", xk), mk.removeEventListener("pointerup", Hk), mk.removeEventListener("pointercancel", Jk), mk.removeEventListener("lostpointercapture", Jk), (0, vg.e)()
        }
      }), []), (0, jk.jsx)("div", {
        ref: kk,
        className: "SpectatorViewCatcher"
      })
    }
    const wg = function(kk) {
      const mk = new URLSearchParams(kk).get("prepaint");
      return "zero" === mk || "near" === mk ? mk : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Eg(kk) {
      null !== wg && console.log(`[prepaint] ${kk} at ${Math.round(performance.now())} ms`)
    }
    var Yg = Gk(42713),
      Og = Gk(12902);

    function Kg(kk) {
      return function(kk) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return kk("hidden"), () => {};
        let mk, Gk = !1;
        const Qk = Qk => {
            Gk || (Gk = !0, cancelAnimationFrame(hk), clearTimeout(mk), clearTimeout(ck), kk(Qk))
          },
          hk = requestAnimationFrame((() => {
            mk = setTimeout((() => {
              Qk("frame")
            }), 0)
          })),
          ck = setTimeout((() => {
            Qk("backstop")
          }), 1e3);
        return () => {
          Gk = !0, cancelAnimationFrame(hk), clearTimeout(mk), clearTimeout(ck)
        }
      }((mk => {
        Eg(`starting what waited for the show (${mk})`), (0, vG.unstable_batchedUpdates)(kk)
      }))
    }
    const bg = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var tg = Gk(4466),
      Bg = Gk(6863);
    const Ng = (0, tg.e)() ? (0, ck.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(296)]).then((() => Gk(54564))))) : null,
      Wg = (0, ck.memo)((function(kk) {
        let {
          shown: mk
        } = kk;
        const Gk = function(kk) {
            const [mk] = (0, ck.useState)((() => new Uk.e(kk, null === wg || kk ? null : Kg)));
            return (0, ck.useEffect)((() => () => {
              mk.dispose()
            }), [mk]), mk
          }(mk),
          [hk] = (0, ck.useState)((() => mk ? null : new Yg.g(void 0, void 0, (kk => {
            Qk.e.noteWorkDuringAdmissionWait(kk)
          }))));
        return (0, ck.useEffect)((() => null === hk ? void 0 : (0, Yg.p)(hk)), [hk]), (0, ck.useLayoutEffect)((() => {
          mk && (null === hk || void 0 === hk || hk.show(), Gk.show())
        }), [mk, Gk, hk]), (0, jk.jsx)(Uk.d.Provider, {
          value: Gk,
          children: (0, jk.jsx)(Yg.d.Provider, {
            value: hk,
            children: (0, jk.jsx)(Vg, {})
          })
        })
      })),
      Vg = (0, ck.memo)((function() {
        const {
          isUiHidden: kk,
          isUiHiddenByCamera: mk,
          isUiHiddenByPostMatch: Gk,
          isChatFoldedByPostMatch: Qk,
          worldPanelHud: xk,
          isTouchScreen: Jk
        } = (0, pk.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), dk = (0, UM.f)(), Zk = (0, uG.e)("experimentalNewHud"), Mk = ng(), nk = (0, Uk.j)(), ek = (0, ck.useRef)(null), Xk = (0, qk.n)("showKillfeed");
        return function() {
            const kk = (0, Uk.j)();
            (0, ck.useEffect)((() => kk.whenShown(gk)), [kk])
          }(),
          function() {
            const kk = (0, qk.n)("inventoryColourOverride");
            (0, ck.useEffect)((() => {
              if (!kk) return;
              const {
                panel: mk,
                slot: Gk,
                slotSelected: Qk,
                slotUnavailable: hk
              } = ym(kk), ck = document.documentElement.style;
              return ck.setProperty("--InventoryPanelColour", mk), ck.setProperty("--InventorySlotColour", Gk), ck.setProperty("--InventorySlotSelectedColour", Qk), ck.setProperty("--InventorySlotUnavailableColour", hk), () => {
                ck.removeProperty("--InventoryPanelColour"), ck.removeProperty("--InventorySlotColour"), ck.removeProperty("--InventorySlotSelectedColour"), ck.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [kk])
          }(), mG(), (0, UM.i)(), (0, ck.useLayoutEffect)((() => nk.atShow((() => {
            var kk;
            null === (kk = ek.current) || void 0 === kk || kk.classList.remove("PreMounted")
          }))), [nk]),
          function(kk, mk) {
            const Gk = (0, ck.useContext)(Yg.d);
            (0, ck.useEffect)((() => {
              const Qk = wg;
              if (null === Qk || null === Gk || mk.shown) return;
              let hk = !1,
                ck = null;
              const xk = () => {
                  var mk, Gk, hk;
                  null === (mk = ck) || void 0 === mk || mk(), ck = null, null === (Gk = kk.current) || void 0 === Gk || Gk.classList.remove(bg[Qk]), null === (hk = kk.current) || void 0 === hk || hk.removeAttribute("inert")
                },
                Hk = Gk.whenAllMounted((() => {
                  const mk = kk.current;
                  null === mk || pk.b.get("isAppSkipped") ? Eg(null === mk ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (hk = !0, mk.setAttribute("inert", ""), mk.classList.add(bg[Qk]), Eg(`drawing ${Qk}`), ck = (0, Og.e)((() => {
                    ck = null, xk(), Eg("drawn")
                  })))
                })),
                Jk = mk.atShow((() => {
                  null !== ck ? (xk(), Eg("cut short as the UI showed")) : hk || Eg("not drawn before the UI showed")
                }));
              return () => {
                Hk(), Jk(), xk()
              }
            }), [kk, mk, Gk])
          }(ek, nk), (0, ck.useEffect)((() => Zk ? nk.whenShown((() => {
            (0, hk.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [Zk, nk]), (0, jk.jsxs)(jk.Fragment, {
            children: [(0, jk.jsxs)("div", {
              ref: ek,
              className: Hk()("InGameUi", {
                PreMounted: !nk.shown,
                Hidden: kk,
                HiddenByCamera: mk,
                HiddenByPostMatch: Gk,
                ChatFoldedByPostMatch: Qk,
                HiddenByWorldPanel: null !== xk,
                WorldPanelTouchControl: "touchControls" === xk,
                [Bg.d]: Zk
              }),
              ...Mk,
              children: [(0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(Dg, {}), (0, jk.jsx)(ac, {}), (0, jk.jsx)(rc, {})]
              }), (0, jk.jsx)(Uk.g, {
                children: (0, jk.jsx)(kx, {})
              }), (0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(OM, {}), (0, jk.jsx)(zM, {}), Jk && (0, jk.jsx)(yM, {})]
              }), (0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(Xh, {}), (0, jk.jsx)(qx, {}), (0, jk.jsx)(Kx, {}), (0, jk.jsx)(Bx, {}), (0, jk.jsx)(zx, {})]
              }), (0, jk.jsx)(Uk.g, {
                children: (0, jk.jsx)(Hc, {
                  children: (0, jk.jsx)(xc, {})
                })
              }), (0, jk.jsx)(Uk.g, {
                children: (0, jk.jsx)(Cc, {})
              }), (0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(BM.e, {}), (0, jk.jsx)(Zg, {})]
              }), null, (0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(xn.g, {}), (0, jk.jsx)(Hn.h, {})]
              }), (0, jk.jsx)(Yg.h, {
                children: (0, jk.jsx)(gh.l, {})
              }), (0, jk.jsxs)(Yg.h, {
                children: [Zk && (0, jk.jsx)(Ln, {
                  showChat: dk
                }), !Zk && (0, jk.jsx)(sg, {
                  showChat: dk
                })]
              }), (0, jk.jsxs)(Yg.h, {
                children: [(0, jk.jsx)(dn, {}), (0, jk.jsx)(tM, {}), (0, jk.jsx)(Lg, {}), (0, jk.jsx)(gh.j, {})]
              }), (0, jk.jsx)(Rn, {
                position: "topRight"
              }), (0, jk.jsxs)("div", {
                className: Hk()("RightElements", {
                  RightElementsTouchscreen: Jk
                }),
                "data-camera-keeper-host": "",
                children: [(0, jk.jsxs)("div", {
                  className: Hx.A,
                  "data-holds-camera-keeper": "",
                  children: [(0, jk.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, jk.jsx)(Yg.h, {
                      children: !Zk && (0, jk.jsx)(uM.b, {})
                    }), (0, jk.jsx)(Yg.h, {
                      children: (0, jk.jsx)(Yk, {})
                    }), (0, jk.jsxs)("div", {
                      className: Hx.C,
                      "data-holds-camera-keeper": "",
                      children: [(0, jk.jsx)(Yg.h, {
                        children: (0, jk.jsx)(xH.b, {})
                      }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
                        children: (0, jk.jsx)(HH.c, {
                          placement: "inGame"
                        })
                      })]
                    }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
                      children: (0, jk.jsx)(gH, {})
                    }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
                      children: (0, jk.jsx)(IH, {})
                    }), Xk && (0, jk.jsx)(Uk.g, {
                      children: (0, jk.jsx)(Xx, {})
                    }), (0, jk.jsx)(Yg.h, {
                      children: (0, jk.jsx)(eg.e, {})
                    })]
                  }), cG.featureFlags.useSocialFeatures && !Zk && (0, jk.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, jk.jsx)(Yg.h, {
                      children: (0, jk.jsx)(EM.d, {})
                    })
                  })]
                }), (0, jk.jsxs)(Yg.h, {
                  children: [(0, jk.jsx)(gh.e, {
                    placement: "topRight"
                  }), (0, jk.jsx)(kl, {})]
                })]
              }), Ng && (0, jk.jsx)(ck.Suspense, {
                fallback: null,
                children: (0, jk.jsx)(Ng, {})
              }), (0, jk.jsx)("div", {
                className: "LeftCentre",
                children: (0, jk.jsx)(Yg.h, {
                  children: (0, jk.jsx)(pg, {})
                })
              }), (0, jk.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Jk ? "" : void 0,
                children: [(0, jk.jsxs)(Uk.g, {
                  children: [(0, jk.jsx)(lk.i, {}), (0, jk.jsx)(Dk, {})]
                }), (0, jk.jsx)(Yg.h, {
                  children: (0, jk.jsx)(Ag, {})
                }), (0, jk.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Jk ? "" : void 0,
                  children: [(0, jk.jsx)("div", {
                    className: Hk()("BottomLeftElements", {
                      Touch: Jk
                    }),
                    children: (0, jk.jsxs)(Yg.h, {
                      children: [(0, jk.jsx)(DH, {}), !Jk && !Zk && (0, jk.jsx)(Un.b, {}), (0, jk.jsx)(Rn, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, jk.jsx)(Yg.h, {
                    children: (0, jk.jsx)(rg, {
                      isTouchScreen: Jk
                    })
                  }), (0, jk.jsx)(Yg.h, {
                    children: (0, jk.jsx)(yx, {
                      isTouchScreen: Jk
                    })
                  })]
                })]
              }), (0, jk.jsx)("div", {
                className: "MiddleLeft"
              }), Jk && (0, jk.jsx)(Yg.h, {
                children: (0, jk.jsx)(NQ, {})
              }), (0, jk.jsx)("div", {
                className: "CameraFadeHost",
                ref: nG.p
              })]
            }), (0, jk.jsx)(Uk.g, {
              children: (0, jk.jsx)(In.e, {})
            }), (0, jk.jsx)(Uk.g, {
              children: (0, jk.jsx)(hn, {})
            }), (0, jk.jsx)(Yg.h, {
              first: !0,
              children: (0, jk.jsx)(XM, {})
            }), (0, jk.jsx)(Yg.h, {
              first: !0,
              children: (0, jk.jsx)(Tn.g, {})
            }), (0, jk.jsx)(Uk.g, {
              children: (0, jk.jsx)(zg, {})
            })]
          })
      }));

    function zg() {
      return (0, ck.useEffect)((() => {
        const kk = setTimeout((() => {
          (0, nk.h)()
        }), 0);
        return () => {
          clearTimeout(kk), nk.l.IU(!1)
        }
      }), []), null
    }
    const Ag = (0, ck.memo)((function() {
        const kk = (0, dk.k)("aimingOverlay", "none");
        (0, Ik.d)();
        const mk = (0, qk.p)("middleTextUpper"),
          Gk = (0, qk.p)("middleTextLower"),
          Qk = "sniper" === kk;
        return (0, jk.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Qk ? {
            visibility: "hidden"
          } : {},
          children: [(0, jk.jsx)(fg, {
            text: mk,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: yg,
            shown: !Qk
          }), (0, jk.jsx)(fg, {
            text: Gk,
            className: "MiddleText",
            maxHeightFraction: Fg,
            shown: !Qk
          })]
        })
      })),
      yg = .3,
      Fg = .2;

    function fg(kk) {
      let {
        text: mk,
        className: Gk,
        maxHeightFraction: Qk,
        shown: hk
      } = kk;
      const xk = (0, ck.useRef)(null),
        Hk = (0, ck.useRef)(null);
      return function(kk, mk, Gk, Qk) {
        (0, ck.useLayoutEffect)((() => {
          const Qk = kk.current,
            hk = mk.current;
          if (!Qk || !hk) return;
          let ck = -1,
            xk = -1;
          const Hk = kk => (hk.style.setProperty("zoom", String(kk)), Qk.getBoundingClientRect().height),
            Jk = () => {
              const kk = document.documentElement.clientHeight * Gk;
              let mk = 1;
              if (Hk(1) > kk) {
                let Gk = .5,
                  Qk = 1;
                for (let mk = 0; mk < 6; mk++) {
                  const mk = (Gk + Qk) / 2;
                  Hk(mk) <= kk ? Gk = mk : Qk = mk
                }
                mk = Gk
              }
              xk = Hk(mk), ck = Qk.getBoundingClientRect().width
            };
          Jk();
          let dk = 0;
          const Zk = () => {
              cancelAnimationFrame(dk), dk = requestAnimationFrame(Jk)
            },
            jk = new ResizeObserver((() => {
              const {
                width: kk,
                height: mk
              } = Qk.getBoundingClientRect();
              kk === ck && mk === xk || Zk()
            }));
          return jk.observe(Qk), window.addEventListener("resize", Zk), () => {
            jk.disconnect(), window.removeEventListener("resize", Zk), cancelAnimationFrame(dk), hk.style.removeProperty("zoom")
          }
        }), [kk, mk, Gk, Qk])
      }(xk, Hk, Qk, mk.content), (0, Hh.g)(hk && mk.hasText, Hk, mk.content), (0, jk.jsx)("div", {
        ref: xk,
        className: "MiddleTextFit",
        children: (0, jk.jsx)(Jn, {
          ref: Hk,
          text: mk,
          className: Gk
        })
      })
    }
    const rg = (0, ck.memo)((function(kk) {
        let {
          isTouchScreen: mk
        } = kk;
        const Gk = (0, dk.k)("aimingOverlay", "none");
        (0, Ik.d)();
        const Qk = (0, qk.n)("useInventory"),
          hk = mk ? 1 : Vm.e.scale();
        return (0, jk.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Gk ? "hidden" : void 0,
            zoom: 1 === hk ? void 0 : hk
          },
          children: [(0, jk.jsx)(Mk, {}), (0, jk.jsx)(gh.e, {}), (0, jk.jsx)(ig, {}), (0, jk.jsx)(lh, {}), (0, jk.jsx)(Uk.g, {
            children: (0, jk.jsx)(aM, {})
          }), (0, jk.jsxs)("div", {
            className: "HotBarRow",
            children: [Qk ? (0, jk.jsx)(Km, {}) : (0, jk.jsx)(tm, {}), (0, jk.jsx)(Am, {}), (0, jk.jsx)(Rn, {
              position: "hotbar"
            })]
          })]
        })
      })),
      sg = (0, ck.memo)((function(kk) {
        let {
          showChat: mk
        } = kk;
        const {
          clientEscMenuOptions: Gk,
          sessionReplayRecording: Qk,
          isTouchScreen: hk
        } = (0, pk.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, Ik.d)();
        const xk = (0, qk.n)("hideCoordinates"),
          Jk = (0, ck.useRef)(null);
        return (0, ck.useLayoutEffect)((() => (0, Hx.S)(Jk.current, document.documentElement, Hx.j)), []), cH(Jk), (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsxs)("div", {
            className: Hk()(Hx.v, {
              Touchscreen: hk
            }),
            ref: Jk,
            children: [(0, jk.jsx)(en, {
              logoFace: !0
            }), (0, jk.jsx)(iM, {
              show: Gk.showFPS,
              asText: Qk
            }), !xk && Gk.showCoordinates && (0, jk.jsx)(vM, {}), !xk && Gk.showChunkCoordinates && (0, jk.jsx)(SM, {}), (0, jk.jsx)(qn, {})]
          }), (0, jk.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, jk.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: mk && (0, jk.jsx)(EG, {})
            })
          })]
        })
      })),
      kl = (0, ck.memo)((function() {
        var kk, mk;
        (0, Ik.d)();
        const Gk = (0, qk.p)("RightInfoText"),
          Qk = null !== (kk = null === (mk = (0, qk.n)("survivalOnboarding")) || void 0 === mk ? void 0 : mk.goals) && void 0 !== kk ? kk : null,
          [hk, xk] = (0, ck.useState)(null);
        (0, em.r)(hk, ".RightElements");
        const Jk = (0, ck.useRef)(null),
          dk = (0, kH.d)(Jk, "y", String(Gk.hasText)),
          {
            isTouchScreen: Mk
          } = (0, pk.o)(["isTouchScreen"]);
        return Gk.hasText || Qk ? (0, jk.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, jk.jsxs)("div", {
            ref: xk,
            className: "RightInfoStack",
            children: [Qk && (0, jk.jsx)(wk, {
              goals: Qk
            }), (0, jk.jsx)(Jn, {
              ref: Jk,
              text: Gk,
              className: Hk()("RightInfoDiv", {
                Scrollable: Mk && (dk.before || dk.after)
              }),
              children: (0, jk.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, jk.jsx)(Zk.d, {
                  text: Gk.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42738: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Lk
    });
    var Qk = Gk(68),
      hk = Gk(87),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(19),
      Jk = Gk(6143),
      dk = Gk(27),
      Zk = Gk(1424),
      jk = Gk(42091),
      Mk = Gk(12910),
      nk = Gk(1355),
      ek = Gk(4576),
      Xk = Gk(12859),
      Uk = Gk(12893),
      gk = Gk(42671),
      lk = Gk(42205),
      pk = Gk(12902),
      qk = Gk(4965),
      Ck = Gk(1612),
      Rk = Gk(808);
    Gk(12928);
    var Pk = Gk(1322);

    function Lk() {
      const {
        t: kk
      } = (0, Zk.F)(), {
        userContext: mk
      } = (0, nk.b)(), Gk = (0, Qk.useMemo)((() => (0, Xk.p)((0, ek.x)(mk))), [mk, mk.getOwnedCosmeticPacks(), mk.dailyDrop]), ck = (0, Qk.useRef)(Gk);
      ck.current = Gk;
      const [xk, Lk] = (0, Qk.useState)(null), [Ik, Tk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        (0, qk.k)();
        const kk = function() {
          return kk = (0, Ck.q)("joinWarm"), mk = Rk.d.join_wait_prewarm_v1, "on" === kk ? null : "off" === kk ? "joinWarm=off" : "join_waits" === mk ? null : "control arm";
          var kk, mk
        }();
        if (null !== kk) return void(0, Mk.F)(kk);
        const mk = "nearZero" === (0, Uk.e)();
        let Gk, Qk = !1,
          hk = !1,
          xk = () => {},
          Zk = null,
          nk = !1,
          ek = "pending",
          Pk = null;
        const ik = () => !Qk && (0, jk.k)() && !Hk.b.get("isAppSkipped"),
          Ik = () => {
            const kk = (0, Xk.f)(ck.current),
              mk = kk.join(" ");
            if (null === Pk || Pk.urls !== mk) {
              const Gk = {
                urls: mk,
                decoded: "pending"
              };
              Pk = Gk, (0, pk.f)(kk, pk.d, {
                lowPriority: !0
              }).then((kk => {
                Gk.decoded = kk, uk()
              }))
            }
            return "decoded" === Pk.decoded
          },
          vk = () => {
            let kk = !1;
            if (mk) {
              const mk = (0, Xk.m)(ck.current),
                Qk = mk >= 0 && !(0, qk.l)("emote wheel highlight");
              if (!(0, qk.l)("emote wheel closed") || Qk && !nk) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (Qk) {
                var Gk;
                if (Ik()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: mk
                };
                kk = "pending" === (null === (Gk = Pk) || void 0 === Gk ? void 0 : Gk.decoded)
              }
            }
            const Qk = (0, gk.l)("all");
            if (void 0 !== Qk) {
              if ("decoded" === ek) return {
                kind: "line",
                look: (0, qk.d)(gk.h[Qk][0]),
                line: Qk
              };
              kk = kk || "pending" === ek
            }
            return kk ? "wait" : null
          },
          Sk = (kk, mk) => {
            const Gk = performance.now(),
              ck = (0, qk.n)(kk.look),
              Hk = xk => {
                Zk = null, Qk || ("line" === kk.kind ? Tk(null) : Lk({
                  Aj: !1,
                  highlightSlotIdx: null
                })), xk && ck(), (0, Mk.C)(kk.look, xk ? "drawn" : "cut short as the join's waits closed", performance.now() - Gk), mk(), hk = !1
              };
            Zk = () => {
              xk(), Hk(!1)
            }, "line" === kk.kind ? Tk(kk.line) : (nk = !0, Lk({
              Aj: !0,
              highlightSlotIdx: kk.highlightSlotIdx
            })), xk = (0, pk.e)((() => {
              if ("emote wheel highlight" !== kk.look) return Hk(!0), void uk();
              const mk = setTimeout((() => {
                Hk(!0), uk()
              }), Uk.c);
              xk = () => {
                clearTimeout(mk)
              }
            }))
          };

        function uk() {
          if (hk || !ik()) return;
          const kk = vk();
          if ("wait" !== kk) {
            if (null === kk) return nk = !1, void Lk(null);
            hk = !0, xk = (0, pk.p)(pk.k, (kk => {
              const mk = ik() ? vk() : null;
              if ("wait" === mk || null === mk) return kk(), hk = !1, void uk();
              Sk(mk, kk)
            }))
          }
        }
        const Dk = () => {
            null !== Zk ? Zk() : (xk(), hk = !1)
          },
          ak = () => {
            Dk(), nk = !1, Lk(null)
          };
        (0, pk.f)(Object.values(lk.d), gk.d, {
          lowPriority: !0
        }).then((kk => {
          ek = kk, uk()
        })), Ik();
        const wk = (0, jk.n)((() => {
            clearTimeout(Gk), (0, jk.k)() ? uk() : Gk = setTimeout((() => {
              (0, jk.k)() || ak()
            }), 0)
          })),
          Ek = Jk.b.onShownPackChange(qk.k),
          Yk = dk.l.subscribe("appManagerUpdated|isAppSkipped", (kk => {
            kk ? ak() : uk()
          }));
        return uk(), () => {
          Qk = !0, clearTimeout(Gk), wk(), Ek(), dk.l.unsubscribe(Yk), Dk()
        }
      }), []), (0, Pk.jsxs)(Pk.Fragment, {
        children: [null !== xk && (0, hk.createPortal)((0, Pk.jsx)(ik, {
          slots: Gk,
          look: xk,
          centreLabel: (0, Xk.i)(Gk, xk.highlightSlotIdx, kk)
        }), document.body), null !== Ik && (0, Pk.jsx)(gk.e, {
          index: Ik
        })]
      })
    }

    function ik(kk) {
      let {
        slots: mk,
        look: Gk,
        centreLabel: hk
      } = kk;
      const ck = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        var kk;
        null === (kk = ck.current) || void 0 === kk || kk.toggleAttribute("inert", !0)
      }), []), (0, Pk.jsx)("div", {
        ref: ck,
        className: xk()((0, Xk.l)({
          closed: !0,
          closedDrawing: Gk.Aj,
          closedHighlight: null !== Gk.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, Pk.jsx)(Xk.b, {
          slots: mk,
          highlightedSlotIdx: Gk.highlightSlotIdx,
          centreLabel: hk
        })
      })
    }
  },
  42719: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => bk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(767),
      Hk = Gk(9539),
      Jk = Gk(2629),
      dk = Gk(2638),
      Zk = Gk(1424),
      jk = Gk(4408),
      Mk = Gk(42725),
      nk = Gk(2802),
      ek = Gk(110),
      Xk = Gk(27),
      Uk = Gk(42152),
      gk = Gk(722),
      lk = Gk(434),
      pk = Gk(439),
      qk = Gk(1494),
      Ck = Gk(2800);

    function Rk(kk, mk) {
      var Gk;
      let {
        name: Qk,
        ranks: hk,
        cosmetics: ck
      } = kk;
      const xk = (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.tags) && void 0 !== Gk ? Gk : []).flatMap((kk => 0 === kk.length ? kk : [...kk, String.fromCharCode(8198)])),
        Hk = (null === ck || void 0 === ck ? void 0 : ck.nameColour) === gk.c || null === ck || void 0 === ck ? void 0 : ck.nameColour;
      return [...xk, ...(0, lk.k)(hk, Qk, Hk)]
    }
    var Pk = Gk(42159),
      Lk = Gk(5566),
      ik = Gk(4937),
      Ik = Gk(4931),
      Tk = Gk(4957),
      vk = Gk(4191),
      Sk = Gk(6561),
      uk = Gk(2548),
      Dk = Gk(1322);
    const ak = (0, Qk.memo)((function(kk) {
      let {
        playerId: mk,
        player: Gk,
        row: hk,
        columnKeys: xk,
        inTeamTable: Hk,
        isOtherPlayer: Jk,
        isFriend: dk,
        hiddenNames: Zk
      } = kk;
      const jk = (0, Qk.useRef)(null),
        {
          name: Mk,
          cosmetics: gk
        } = Gk,
        lk = (0, Lk.p)(Jk, Mk, Zk),
        pk = Hk ? null : null === hk || void 0 === hk ? void 0 : hk.colour,
        qk = (0, Qk.useMemo)((() => (0, nk.d)(pk, (kk => CSS.supports("color", kk)))), [pk]);
      ! function(kk, mk, Gk) {
        (0, Qk.useLayoutEffect)((() => {
          const Gk = kk.current;
          if (!mk || !Gk) return;
          const Qk = [...Gk.querySelectorAll(".LobbyLeaderboardValueBg")],
            hk = Qk.map((kk => kk.parentElement)),
            ck = () => {
              const kk = Gk.offsetWidth,
                mk = hk.map((kk => kk.offsetLeft + kk.clientLeft));
              Qk.forEach(((Gk, Qk) => {
                Gk.style.backgroundSize = `${kk}px 100%`, Gk.style.backgroundPosition = mk[0] - mk[Qk] + "px 0"
              }))
            };
          ck();
          const xk = new ResizeObserver(ck);
          for (const kk of hk) xk.observe(kk);
          return () => {
            xk.disconnect();
            for (const kk of Qk) kk.style.backgroundSize = "", kk.style.backgroundPosition = ""
          }
        }), [kk, mk, Gk])
      }(jk, qk.backgroundImage, xk);
      const Ck = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Xk.l.Ij("OpenReportMenu", {
              playerEId: mk,
              playerName: Mk,
              ej: null,
              serverChatMsgId: null
            })
          }
        },
        ak = (0, Tk.e)(jk, (() => {
          var kk;
          return {
            ...(0, Lk.m)(mk, Mk),
            showLocation: !1,
            status: null,
            extraActions: [Ck],
            moderationActions: null === Mk ? [] : (0, Pk.b)(Mk),
            friendRequestSource: "leaderboard",
            anchor: null !== (kk = jk.current.querySelector(".PlayerPfpAndName")) && void 0 !== kk ? kk : jk.current
          }
        }), [mk, Mk], lk);
      return (0, Dk.jsxs)("tr", {
        ref: jk,
        className: ck()({
          LobbyLeaderboardOwnRow: !Jk
        }),
        "data-pad-focusable": lk || void 0,
        "data-pad-key": `player:${mk}`,
        [Ik.d]: lk || void 0,
        onClick: lk ? ak.toggle : void 0,
        onContextMenu: lk ? kk => {
          ak.openOnContextMenu(kk, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: lk ? kk => {
          (0, ik.d)(kk, (() => (0, Lk.m)(mk, Mk).playerSocialPreview))
        } : void 0,
        children: [xk.map((kk => {
          var mk, Qk;
          return (0, Dk.jsxs)("td", {
            className: ck()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === kk,
              LobbyLeaderboardValueHighlighted: !Jk && ("name" === kk || !!pk)
            }),
            children: [(0, Dk.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === kk && (0, Dk.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [gk && (0, Dk.jsx)(vk.c, {
                  cosmetics: gk
                }), (0, Dk.jsx)(uk.d, {
                  text: Rk(Gk, hk),
                  friendBadgeFor: dk ? Mk : void 0
                })]
              }), "name" !== kk && (0, Dk.jsx)(uk.d, {
                text: null !== (mk = null === hk || void 0 === hk || null === (Qk = hk.values) || void 0 === Qk ? void 0 : Qk[kk]) && void 0 !== mk ? mk : ""
              })]
            }), (0, Dk.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: qk
            })]
          }, kk)
        })), Jk && !lk && (0, Dk.jsx)(Uk.e, {
          triggerElementRef: jk,
          options: [{
            icon: Ck.icon,
            text: Ck.text,
            onPointerDown: Ck.onClick
          }, ...null === Mk || ek.featureFlags.useSocialFeatures ? [] : (0, Sk.c)(null, Mk)]
        })]
      })
    }));
    var wk = Gk(42731),
      Ek = Gk(7918),
      Yk = Gk(1347),
      Ok = Gk(1111);

    function Kk(kk) {
      return function(kk, mk) {
        return Math.round(kk / Math.max(1.35 * mk, 11))
      }(kk, (0, jk.I)(document))
    }
    const bk = (0, Qk.memo)((function(kk) {
      let {
        fillsPage: mk = !1,
        teamColumns: Gk = null
      } = kk;
      const {
        t: hk
      } = (0, Zk.F)(), jk = (0, wk.c)(), nk = (0, Jk.l)("players"), ek = (0, Jk.l)("lobbyLeaderboardRows"), Xk = (0, Jk.l)("hiddenPlayerNames"), Uk = (0, Ok.i)(Kk), lk = (0, Yk.t)() && null !== Gk, Pk = (0, Qk.useRef)(new Map), Lk = (0, Qk.useRef)(1), [, ik] = (0, Qk.useReducer)((kk => kk + 1), 0);
      (0, Qk.useEffect)((() => (0, dk.b)(ik)), []);
      const Ik = (0, Qk.useMemo)((() => Gk ? ["name", ...Gk] : Object.keys(null !== jk && void 0 !== jk ? jk : {}).filter((kk => !0 !== jk[kk].hidden))), [jk, Gk]);
      if (!jk) return null;
      const Tk = Object.keys(jk);
      Tk.sort(((kk, mk) => jk[kk].sortPriority - jk[mk].sortPriority));
      const vk = [...nk.ids];
      vk.sort(((kk, mk) => {
        var Gk, Qk;
        const hk = null === (Gk = ek[kk]) || void 0 === Gk ? void 0 : Gk.values,
          ck = null === (Qk = ek[mk]) || void 0 === Qk ? void 0 : Qk.values;
        if (!hk || !ck) return 0;
        for (const xk of Tk) {
          const kk = hk[xk],
            mk = ck[xk];
          let Gk = 0;
          if ("string" == typeof kk && "string" == typeof mk ? Gk = kk.localeCompare(mk) : "number" == typeof kk && "number" == typeof mk ? Gk = kk - mk : "number" == typeof kk && "string" == typeof mk ? Gk = 1 : "string" == typeof kk && "number" == typeof mk && (Gk = -1), Gk) return Gk * ("ascending" === jk[xk].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const Sk = kk => {
        var mk, Gk;
        return null === (mk = ek[kk]) || void 0 === mk || null === (Gk = mk.values) || void 0 === Gk ? void 0 : Gk[xk.J.team]
      };
      let bk, tk = [vk];
      if (mk) {
        const kk = kk => {
            const mk = "object" === typeof kk ? [kk].flat() : [String(kk)];
            return function(kk, mk) {
              let Gk = .65 * Math.max(...kk.split("\n").map((kk => kk.length)));
              for (const hk of mk)
                if ("object" === typeof hk && "icon" in hk) Gk += 1.8;
                else if ("object" === typeof hk && "entityName" in hk) {
                var Qk;
                Gk += 1.35 * (null !== (Qk = hk.ranks) && void 0 !== Qk ? Qk : []).filter((kk => gk.l[kk].visible)).length
              } else(0, pk.Qb)(hk) && (Gk += (0, Ck.x)(hk, 16).width / 16 + .7);
              return Gk
            }((0, Mk.e)(hk, mk, Xk), mk)
          },
          mk = Ik.reduce(((mk, Gk) => {
            var Qk, hk;
            const ck = vk.map((mk => {
                var Qk, hk, ck;
                return kk("name" === Gk ? Rk(nk.byId[mk], ek[mk]) : null !== (Qk = null === (hk = ek[mk]) || void 0 === hk || null === (ck = hk.values) || void 0 === ck ? void 0 : ck[Gk]) && void 0 !== Qk ? Qk : "")
              })),
              xk = Math.max(null !== (Qk = Pk.current.get(Gk)) && void 0 !== Qk ? Qk : 0, kk(null !== (hk = jk[Gk].displayName) && void 0 !== hk ? hk : ""), ...ck);
            return Pk.current.set(Gk, xk), mk + function(kk, mk) {
              return ("name" === kk ? Math.min(2 + Math.max(mk, .65 * qk.h), 32) : Math.min(mk, 24)) + 1
            }(Gk, xk)
          }), 0);
        Gk ? tk = function(kk, mk, Gk) {
          const Qk = new Map;
          for (const ck of kk) {
            var hk;
            const kk = mk(ck);
            Qk.set(kk, [...null !== (hk = Qk.get(kk)) && void 0 !== hk ? hk : [], ck])
          }
          return [...Qk.values()].sort(((kk, mk) => Number(mk.includes(Gk)) - Number(kk.includes(Gk))))
        }(vk, Sk, nk.localId) : (tk = function(kk, mk, Gk, Qk) {
          const hk = Math.min(Qk, Math.round(kk.length / 5)),
            ck = Math.max(hk, Math.round(kk.length / 7)),
            xk = Math.max(1, Math.min(ck, Math.floor(Gk / mk)));
          return Array.from({
            length: xk
          }, ((mk, Gk) => kk.slice(Math.ceil(Gk * kk.length / xk), Math.ceil((Gk + 1) * kk.length / xk))))
        }(vk, mk, Uk, Lk.current), Lk.current = tk.length);
        const Qk = tk.map((kk => kk.length));
        bk = {
          "--rows": Math.max(1, lk ? vk.length : Math.max(...Qk)),
          "--headings": lk ? tk.length : 1,
          "--tablesEms": (lk ? 1 : tk.length) * mk
        }
      }
      const Bk = kk => {
          var mk;
          const Gk = kk.includes(nk.localId),
            Qk = kk.length,
            ck = 1 === Qk ? hk("lobbyManage:playerCountOne") : hk("lobbyManage:playerCount", {
              count: String(Qk)
            });
          return (0, Dk.jsxs)(Dk.Fragment, {
            children: [(0, Dk.jsx)("b", {
              children: (0, Dk.jsx)(uk.d, {
                text: null !== (mk = Sk(kk[0])) && void 0 !== mk ? mk : ""
              })
            }), Gk && hk("lobbyManage:yourTeam"), Gk && !lk && " \u2022 ", !(Gk && lk) && ck]
          })
        },
        Nk = kk => Ik.map((mk => {
          var Qk;
          const hk = null !== Gk && "name" === mk;
          return {
            key: mk,
            header: (0, Dk.jsxs)("div", {
              className: ck()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === mk
              }),
              children: [hk && Bk(kk), !hk && (0, Dk.jsx)(uk.d, {
                text: null !== (Qk = jk[mk].displayName) && void 0 !== Qk ? Qk : ""
              })]
            })
          }
        })),
        Wk = Hk.c.lobbyLeaderboardInfo.name.displayName,
        Vk = !Gk && 1 === Ik.length && jk[Ik[0]].displayName === Wk;
      return (0, Dk.jsx)("div", {
        className: ck()("LobbyLeaderboard", {
          FillsPage: mk,
          NoHeadings: Vk,
          ByTeam: Gk,
          Stacked: lk
        }),
        children: (0, Dk.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: bk,
          children: tk.map(((kk, mk) => {
            var Qk;
            return (0, Dk.jsx)(Ek.c, {
              columns: Nk(kk),
              style: Gk ? {
                "--team": null === (Qk = ek[kk[0]]) || void 0 === Qk ? void 0 : Qk.colour
              } : void 0,
              rows: kk,
              getRowKey: kk => kk,
              renderRow: kk => {
                const mk = nk.byId[kk];
                return (0, Dk.jsx)(ak, {
                  playerId: kk,
                  player: mk,
                  row: ek[kk],
                  columnKeys: Ik,
                  inTeamTable: null !== Gk,
                  isOtherPlayer: kk !== nk.localId,
                  isFriend: (0, dk.d)(mk.name, Xk),
                  hiddenNames: Xk
                })
              }
            }, mk)
          }))
        })
      })
    }))
  },
  42725: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => xk
    });
    var Qk = Gk(450),
      hk = Gk(1424);

    function ck(kk, mk, Gk) {
      return mk.map((mk => {
        if ("string" === typeof mk) return mk;
        const Qk = "str" in mk ? mk.str : mk;
        return "string" === typeof Qk ? Qk : "entityName" in Qk ? Qk.entityName : "translationKey" in Qk ? kk(Qk.translationKey, (0, hk.q)(Qk.params, Gk)) : ""
      })).join("")
    }

    function xk(kk, mk, Gk, ck, xk) {
      return xk - ck < 6e4 ? kk(`${Gk}JustNow`) : kk(Gk, {
        time: (0, Qk.V)((0, hk.o)(mk, Gk), ck, xk)
      })
    }
  },
  42641: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Ck,
      g: () => qk
    });
    var Qk = Gk(3951),
      hk = Gk(1905),
      ck = Gk(68),
      xk = Gk(42649),
      Hk = Gk(3929),
      Jk = Gk(1542),
      dk = Gk(2579),
      Zk = Gk(2548),
      jk = Gk(1913),
      Mk = Gk(1424),
      nk = Gk(42658),
      ek = Gk(1291),
      Xk = Gk.n(ek),
      Uk = Gk(1707),
      gk = Gk(1807),
      lk = Gk(1513),
      pk = Gk(1322);
    const qk = "SleepingOverlay";

    function Ck() {
      const {
        t: kk
      } = (0, Mk.F)(), [mk, Gk] = (0, ck.useState)(!1), [ek, Ck] = (0, ck.useState)(null), [Pk, Lk] = (0, ck.useState)(1), [ik, Ik] = (0, ck.useState)(!1), [Tk, vk] = (0, ck.useState)(!1), Sk = (0, ck.useRef)(0), uk = (0, ck.useRef)(!1), Dk = (0, ck.useRef)(!1), ak = (0, ck.useRef)(), wk = (0, ck.useRef)(null);

      function Ek() {
        const kk = null !== ek && void 0 !== ek ? ek : "Rested Speed";
        dk.gameBridge.send("wakeUp", Tk ? kk : null), wk.current = null, Gk(!1), Ck(null), Lk(1), Ik(!1), vk(!1)
      }

      function Yk() {
        return !ik && (Ek(), !0)
      }
      return (0, hk.h)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== wk.current && (wk.current = kk, kk === xk.o.SLEEPING ? (Dk.current || (Sk.current = dk.gameBridge.lookup("cameraZoom", null), Dk.current = !0), uk.current = !0, dk.gameBridge.send("setCameraZoom", 3), Gk(!0), Lk(function() {
          for (const kk of dk.gameBridge.lookup("blocksStandingOn", null)) {
            if (nk.d.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (nk.d.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (nk.d.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Dk.current = !1, Gk(!1), Ck(null), Lk(1)))
      })), (0, ck.useEffect)((() => () => {
        (0, Jk.y)(qk)
      }), []), (0, ck.useEffect)((() => {
        mk ? (0, Jk.C)(qk) : ((0, Jk.y)(qk), uk.current && (dk.gameBridge.send("setCameraZoom", Sk.current), uk.current = !1))
      }), [mk]), (0, lk.w)("overlay", ak, Yk, mk), (0, pk.jsx)(Qk.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: mk,
        timeout: 300,
        nodeRef: ak,
        unmountOnExit: !0,
        children: (0, pk.jsx)("div", {
          ref: ak,
          onClick: kk => {
            Yk() && kk.stopPropagation()
          },
          children: (0, pk.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pk.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Hk.h.map((mk => (0, pk.jsxs)(Rk, {
                restedEffect: mk,
                nJ: ek,
                setChosenRestedEffect: Ck,
                children: [(0, pk.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: mk
                    }]
                  }), Hk.f[mk].shortName]
                }), (0, pk.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(Hk.f[mk].description, {
                    time: Hk.f[mk].effectLevelDurations[Pk] / 6e4
                  })
                })]
              }, mk)))
            }), (0, pk.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pk.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pk.jsxs)(jk.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  Tk ? Ek() : (Ik(!0), (0, Uk.rb)((() => {
                    Ik(!1), vk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: ik,
                children: [!Tk && (0, pk.jsxs)(pk.Fragment, {
                  children: [(0, pk.jsx)(gk.c, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), Tk && kk("classicGame:wakeUp")]
              }), (0, pk.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pk.jsx)("div", {
                  className: Xk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Pk
                  }),
                  children: (0, pk.jsx)(Zk.d, {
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
    const Rk = (0, ck.memo)((function(kk) {
      let {
        children: mk,
        restedEffect: Gk,
        nJ: Qk,
        setChosenRestedEffect: hk
      } = kk;
      return Gk === Qk ? (0, pk.jsx)(jk.k, {
        onClick: kk => {
          kk.stopPropagation()
        },
        children: mk
      }) : (0, pk.jsx)(jk.f, {
        onClick: kk => {
          hk(Gk), kk.stopPropagation()
        },
        children: mk
      })
    }))
  },
  42340: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Xk,
      f: () => ek,
      h: () => pk,
      l: () => gk,
      p: () => lk,
      q: () => Uk,
      t: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(42333),
      Hk = Gk(27),
      Jk = Gk(4216),
      dk = Gk(1508),
      Zk = Gk(6400),
      jk = Gk(42343),
      Mk = Gk(1322);

    function nk(kk, mk) {
      const Gk = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => (xk.m.set(kk, Gk.current, mk), () => {
        xk.m.set(kk, null)
      })), [kk, mk]), Gk
    }
    const ek = {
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
      Xk = (0, Qk.forwardRef)((function(kk, mk) {
        let {
          slot: Gk,
          canvasZone: hk = !1,
          lit: xk = !1,
          label: Jk,
          className: dk,
          children: jk,
          ...nk
        } = kk;
        return (0, Qk.useEffect)((() => (Hk.l.Ij(Zk.e), Zk.p)), []), (0, Mk.jsx)("div", {
          ref: mk,
          className: ck()("TouchKeyHit", `TouchSlot${Gk}`, dk, {
            CanvasZone: hk
          }),
          ...nk,
          children: (0, Mk.jsxs)("div", {
            className: ck()("TouchKey", {
              Lit: xk,
              Labelled: void 0 !== Jk
            }),
            children: [jk, void 0 !== Jk && (0, Mk.jsx)("span", {
              className: "TouchKeyLabel",
              children: Jk
            })]
          })
        })
      }));

    function Uk(kk, mk) {
      (0, Qk.useEffect)((() => () => {
        mk.current && (mk.current = !1, (0, Jk.m)(kk, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function gk(kk) {
      const mk = mk => Gk => {
        (0, dk.i)(Gk.currentTarget, mk), kk(mk, Gk.nativeEvent)
      };
      return {
        onPointerDown: mk(!0),
        onPointerUp: mk(!1),
        onPointerCancel: mk(!1)
      }
    }

    function lk(kk, mk) {
      const Gk = (0, Qk.useRef)(!1);
      Uk(kk, Gk);
      const hk = (0, Qk.useRef)(null),
        ck = (mk, Qk) => {
          mk && Gk.current && (0, Jk.m)(kk, !1, Qk), Gk.current = mk, (0, Jk.m)(kk, mk, Qk)
        },
        xk = () => {
          Gk.current && (hk.current && (0, dk.i)(hk.current, !1), ck(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Qk.useEffect)((() => {
        mk || xk()
      }), [mk]);
      const Hk = (0, jk.d)(xk, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: hk,
        handlers: {
          ...Hk,
          ...gk(ck)
        }
      }
    }

    function pk(kk, mk) {
      return kk.filter((kk => null !== kk)).slice(0, mk.length).map(((kk, Gk) => {
        const hk = mk[Gk];
        return (0, Mk.jsx)(Qk.Fragment, {
          children: kk.render(hk)
        }, `${kk.id}:${hk}`)
      }))
    }
  },
  42135: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => Hk,
      k: () => dk
    });
    var Qk = Gk(68);
    const hk = new Set,
      ck = new Set;

    function xk() {
      for (const kk of ck) kk()
    }

    function Hk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Qk.useEffect)((() => kk ? function() {
        const kk = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return hk.add(kk), xk(), () => {
          hk.delete(kk) && xk()
        }
      }(mk) : void 0), [kk, mk]), (0, Qk.useEffect)((() => {
        kk && xk()
      }), [kk, Gk])
    }

    function Jk() {
      const kk = [];
      for (const {
          element: Gk
        }
        of hk) {
        var mk;
        if (null === Gk) return {
          anywhere: !0,
          boxes: []
        };
        const Qk = null === (mk = Gk.current) || void 0 === mk ? void 0 : mk.getBoundingClientRect();
        Qk && Qk.width > 0 && kk.push(Qk)
      }
      return {
        anywhere: !1,
        boxes: kk
      }
    }

    function dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  42397: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(12781),
      hk = Gk(2629),
      ck = Gk(1905);

    function xk(kk) {
      (0, hk.e)("shotDamageToShow", kk);
      const mk = (0, Qk.i)(kk);
      (0, ck.h)("yourAttackHit", mk), (0, ck.h)("localGunHitmarker", kk), (0, ck.h)("damagedByOtherPlayer", mk)
    }
  },
  42343: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(68);
    const hk = new Set;

    function ck(kk) {
      const mk = new Set(Array.from(kk.touches, (kk => kk.identifier)));
      for (const Gk of hk) {
        for (const kk of Gk.ids) mk.has(kk) || Gk.ids.delete(kk);
        if (0 === Gk.ids.size) {
          hk.delete(Gk);
          Gk.pressesOnPointerDown && "touchstart" === kk.type && Array.from(kk.changedTouches).some((kk => kk.target instanceof Node && Gk.element.contains(kk.target))) || Gk.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Hk of ["touchstart", "touchmove"]) window.addEventListener(Hk, ck, {
        capture: !0,
        passive: !0
      });

    function xk(kk) {
      let {
        pressesOnPointerDown: mk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = (0, Qk.useRef)(kk);
      Gk.current = kk;
      const ck = (0, Qk.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: mk,
        release: () => {
          Gk.current()
        }
      });
      (0, Qk.useEffect)((() => {
        const kk = ck.current;
        return () => {
          hk.delete(kk), kk.ids.clear()
        }
      }), []);
      const xk = kk => {
        const mk = ck.current;
        for (const Gk of Array.from(kk.changedTouches)) mk.ids.delete(Gk.identifier);
        0 === mk.ids.size && hk.delete(mk)
      };
      return {
        onTouchStart: kk => {
          const mk = ck.current;
          mk.element = kk.currentTarget;
          for (const Gk of Array.from(kk.changedTouches)) Gk.target instanceof Node && kk.currentTarget.contains(Gk.target) && mk.ids.add(Gk.identifier);
          mk.ids.size > 0 && hk.add(mk)
        },
        onTouchEnd: xk,
        onTouchCancel: xk
      }
    }
  },
  42451: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(2214),
      Hk = Gk(1913),
      Jk = Gk(1922),
      dk = Gk(1807),
      Zk = Gk(1322);

    function jk(kk) {
      let {
        label: mk,
        icon: Gk,
        placeholder: hk,
        onSubmit: jk
      } = kk;
      const Mk = (0, Qk.useRef)(null),
        [nk, ek] = (0, Qk.useState)(""),
        [Xk, Uk] = (0, Qk.useState)("Enter"),
        [gk, lk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        if ("Success" !== Xk && "Error" !== Xk) return;
        const kk = setTimeout((() => {
          "Success" === Xk && Mk.current && (Mk.current.value = "", ek("")), Uk("Enter")
        }), "Success" === Xk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Xk]);
      const pk = () => {
        const kk = nk.trim();
        "" !== kk && "Enter" === Xk && (Uk("Loading"), jk(kk).then((kk => {
          Mk.current && ("error" in kk ? null === kk.error ? Uk("Enter") : (lk(kk.error), Uk("Error")) : Uk("Success"))
        })))
      };
      return (0, Zk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === Mk.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Zk.jsxs)("div", {
          className: ck()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Xk}`),
          children: ["Loading" === Xk && (0, Zk.jsx)(Jk.b, {}), "Success" === Xk && (0, Zk.jsx)(dk.c, {
            name: "check"
          }), "Error" === Xk && gk]
        }), (0, Zk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Zk.jsx)(xk.d, {
            className: "PlayerSearchInput",
            domRef: Mk,
            maxLength: 32,
            placeholderText: hk,
            ariaLabel: hk,
            stopPropagation: !1,
            onValueChange: kk => {
              ek(kk)
            },
            onEnter: pk
          }), (0, Zk.jsxs)(Hk.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Xk || "" === nk.trim(),
            onClick: pk,
            children: [(0, Zk.jsx)(dk.c, {
              name: Gk
            }), " ", mk]
          })]
        })]
      })
    }
  },
  42433: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1322);
    const dk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Zk = ["unlisted", "public", "whitelist", "private"];

    function jk(kk) {
      let {
        visibility: mk,
        onPick: Gk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), jk = (0, Qk.useRef)([]);
      return (0, Jk.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": hk("worldSocial:whoCanJoin"),
        children: Zk.map(((kk, Qk) => {
          const xk = kk === mk;
          return (0, Jk.jsxs)("button", {
            ref: kk => {
              jk.current[Qk] = kk
            },
            type: "button",
            className: ck()("WorldSocialTile", {
              WorldSocialTileSelected: xk
            }),
            "aria-pressed": xk,
            tabIndex: xk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, mk) => {
                const Gk = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var Qk;
                0 !== Gk && (kk.preventDefault(), null === (Qk = jk.current[(mk + Gk + Zk.length) % Zk.length]) || void 0 === Qk || Qk.focus())
              })(kk, Qk)
            },
            onClick: () => {
              Gk(kk)
            },
            children: [(0, Jk.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Jk.jsx)(Hk.c, {
                name: dk[kk]
              })
            }), (0, Jk.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Jk.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: hk(`worldSocial:${kk}`)
              }), (0, Jk.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: hk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  42445: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1424),
      hk = Gk(5426),
      ck = Gk(6769),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        kM: mk,
        children: Gk,
        ...Hk
      } = kk;
      const {
        t: Jk
      } = (0, Qk.F)();
      return (0, xk.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          mk.onChange(!mk.on)
        },
        children: (0, xk.jsx)(hk.g, {
          ...Hk,
          opensProfileCard: !1,
          children: (0, xk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [Gk, (0, xk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, xk.jsx)(ck.d, {
                checked: mk.on,
                disabled: !1,
                ariaLabel: Jk("worldSocial:letJoin", {
                  playerName: Hk.playerSocialPreview.name
                }),
                onChange: kk => {
                  mk.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42424: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(2132),
      Jk = Gk(110),
      dk = Gk(19),
      Zk = Gk(1935),
      jk = Gk(5482),
      Mk = Gk(6683),
      nk = Gk(38996),
      ek = Gk(1913),
      Xk = Gk(1807),
      Uk = Gk(1500),
      gk = Gk(1322);

    function lk(kk) {
      let {
        worldCode: mk,
        message: Gk,
        discordInvite: hk,
        pending: lk
      } = kk;
      const {
        t: pk
      } = (0, xk.F)(), {
        isTouchScreen: qk
      } = (0, dk.o)(["isTouchScreen"]), [Ck] = (0, Qk.useState)(qk), Rk = Jk.featureFlags.canUseInviteLinks || (0, jk.e)(), Pk = (0, nk.h)(Rk && null === Gk), [Lk, ik] = (0, jk.m)(), Ik = (0, Qk.useRef)(null);
      if (null !== Gk) return (0, gk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, gk.jsx)(Xk.c, {
          name: "lock"
        }), (0, gk.jsx)("span", {
          children: Gk
        })]
      });
      const Tk = Rk ? Pk : mk,
        vk = Ck && Rk && (0, jk.i)(),
        Sk = kk => {
          null !== Tk && (0, jk.k)(Tk, {
            useShareSheet: kk,
            shareText: pk("socialBar:worldLinkShareText"),
            onOutcome: kk => {
              if ((0, Zk.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== kk || Rk ? kk : "code"
                }), "copied" === kk) ik();
              else if ("failed" === kk) {
                var mk;
                null === (mk = Ik.current) || void 0 === mk || mk.focus(), Hk.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, gk.jsxs)("div", {
        className: ck()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: vk
        }),
        children: [!Rk && (0, gk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: pk("worldSocial:worldCode")
        }), (0, gk.jsx)(Uk.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Ik,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Tk && void 0 !== Tk ? Tk : "",
          "aria-label": pk(Rk ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, gk.jsxs)(ek.d, {
          className: "WorldSocialCopy",
          disabled: lk || null === Tk,
          onClick: () => {
            Sk(!1)
          },
          children: [(0, gk.jsx)(Xk.c, {
            name: Lk ? "check" : "copy"
          }), " ", pk(Lk ? "general:copied" : "general:copy")]
        }), hk && (0, gk.jsxs)(ek.d, {
          className: "WorldSocialCopy",
          disabled: lk,
          onClick: Mk.openDiscordInvite,
          children: [(0, gk.jsx)(Xk.c, {
            name: "user-plus"
          }), " ", pk("general:invite")]
        }), vk && (0, gk.jsxs)(ek.d, {
          className: "WorldSocialShare",
          disabled: lk || null === Tk,
          onClick: () => {
            Sk(!0)
          },
          children: [(0, gk.jsx)(Xk.c, {
            name: "up-from-bracket"
          }), " ", pk("worldSocial:share")]
        })]
      })
    }
  },
  42439: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => nk,
      i: () => Mk,
      m: () => jk
    });
    var Qk = Gk(722),
      hk = Gk(1424),
      ck = Gk(2122),
      xk = Gk(5426),
      Hk = Gk(4925),
      Jk = Gk(1913),
      dk = Gk(42445),
      Zk = Gk(1322);

    function jk(kk, mk) {
      var Gk;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== mk && void 0 !== mk ? mk : {},
        nameColour: null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.nameColour) && void 0 !== Gk ? Gk : Qk.c,
        location: {
          status: "offline"
        }
      }
    }

    function Mk(kk) {
      let {
        player: mk,
        isFriend: Gk = !1,
        status: Qk,
        showLocation: Jk = void 0 === Qk,
        kM: jk,
        onSendFriendRequest: Mk,
        actions: nk,
        zIndex: ek
      } = kk;
      const {
        t: Xk
      } = (0, hk.F)();
      let Uk = Qk;
      null !== jk && void 0 !== jk && jk.on && (Uk = (0, Zk.jsxs)(Zk.Fragment, {
        children: [null !== Qk && void 0 !== Qk ? Qk : (0, Zk.jsx)(Hk.c, {
          socialPreview: mk
        }), (0, Zk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Xk("worldSocial:canJoin")]
        })]
      }));
      const gk = {
        playerSocialPreview: mk,
        isFriend: Gk,
        hideFriendBadge: !0,
        onFriendRemoved: Gk ? kk => {
          ck.d.removeFriendFromState(kk)
        } : void 0,
        status: Uk,
        showLocation: Jk,
        onSendFriendRequest: Mk,
        zIndex: ek
      };
      return jk ? (0, Zk.jsx)(dk.d, {
        ...gk,
        kM: jk,
        children: nk
      }) : (0, Zk.jsx)(xk.g, {
        ...gk,
        opensProfileCard: !1,
        children: nk || void 0
      })
    }

    function nk(kk) {
      let {
        row: mk,
        kM: Gk,
        canInvite: Qk,
        pending: ck,
        invited: xk,
        onInvite: Hk,
        zIndex: dk
      } = kk;
      const {
        t: jk
      } = (0, hk.F)(), nk = "online" === mk.place ? Jk.d : Jk.f;
      return (0, Zk.jsx)(Mk, {
        player: mk.friend,
        isFriend: !0,
        status: "here" === mk.place ? jk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        kM: Gk,
        zIndex: dk,
        actions: Qk && (0, Zk.jsx)(nk, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ck || xk,
          onClick: Hk,
          ariaLabel: `${jk("worldSocial:invite")} ${mk.friend.name}`,
          children: jk(xk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42411: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => Jk,
      j: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(3070),
      ck = Gk(2600),
      xk = Gk(1362),
      Hk = Gk(2132);

    function Jk(kk) {
      const mk = {
        lobbyName: kk,
        answer: null,
        response: hk.b.getSocialSettings(kk)
      };
      return mk.response.then((kk => {
        mk.answer = kk
      })), mk
    }
    const dk = new Map;

    function Zk(kk) {
      dk.set(kk.lobbyName, kk)
    }
    const jk = new Map;

    function Mk() {
      var kk, mk;
      return null !== (kk = null === (mk = xk.userContextManager.peekCurrentUserContextOwner()) || void 0 === mk ? void 0 : mk.whamm) && void 0 !== kk ? kk : null
    }

    function nk(kk) {
      const [mk] = (0, Qk.useState)((() => function(kk) {
        var mk;
        const Gk = null !== (mk = dk.get(kk)) && void 0 !== mk ? mk : null;
        return null !== Gk && void 0 !== Gk && Gk.answer && "error" in Gk.answer ? null : Gk
      }(kk))), [Gk] = (0, Qk.useState)((() => function(kk, mk) {
        if (null !== mk && void 0 !== mk && mk.answer && "settings" in mk.answer) return {
          settings: mk.answer.settings,
          cached: !1
        };
        const Gk = function(kk) {
          var mk;
          if (!kk) return null;
          const Gk = "owner" === kk.you.role || "coOwner" === kk.you.role;
          return {
            visibility: kk.visibility,
            canManage: Gk,
            whitelist: Gk ? [...null !== (mk = kk.whitelist) && void 0 !== mk ? mk : []] : []
          }
        }(ck.c.get("lobbyManage"));
        if (Gk) return {
          settings: Gk,
          cached: !1
        };
        const Qk = jk.get(kk),
          hk = Mk(),
          xk = Qk && null !== hk && Qk.account === hk && !Qk.settings.canManage ? Qk.settings : null;
        return {
          settings: xk,
          cached: null !== xk
        }
      }(kk, mk))), [xk, Jk] = (0, Qk.useState)(Gk.settings), [Zk, nk] = (0, Qk.useState)(null === Gk.settings || Gk.cached), [ek, Xk] = (0, Qk.useState)(!0), Uk = (0, Qk.useRef)(xk);
      Uk.current = xk;
      const gk = (0, Qk.useRef)(Gk.cached),
        lk = (0, Qk.useRef)(0),
        pk = (0, Qk.useRef)(0),
        qk = (0, Qk.useRef)(!1),
        Ck = (0, Qk.useRef)(!0),
        Rk = (0, Qk.useCallback)(((mk, Gk) => {
          gk.current = !1, null !== Gk && Gk === Mk() && jk.set(kk, {
            account: Gk,
            settings: mk
          })
        }), [kk]),
        Pk = (0, Qk.useCallback)((async mk => {
          const Gk = ++lk.current,
            Qk = Mk(),
            ck = await (null !== mk && void 0 !== mk ? mk : hk.b.getSocialSettings(kk));
          Ck.current && Gk === lk.current && (Xk(!1), nk(!1), "error" in ck ? gk.current && (gk.current = !1, jk.delete(kk), Uk.current = null, Jk(null)) : (Rk(ck.settings, Qk), Jk(ck.settings)))
        }), [kk, Rk]),
        Lk = (0, Qk.useCallback)((() => {
          Xk(!0), Pk()
        }), [Pk]),
        ik = (0, Qk.useCallback)((() => {
          pk.current > 0 ? qk.current = !0 : Pk()
        }), [Pk]);
      (0, Qk.useEffect)((() => (Ck.current = !0, dk.delete(kk), Xk(!0), Pk(null === mk || void 0 === mk ? void 0 : mk.response), () => {
        Ck.current = !1
      })), [Pk, kk, mk]);
      const Ik = kk => {
        lk.current++, gk.current = !1, Xk(!1), nk(!1), Uk.current = kk, Jk(kk)
      };
      return {
        settings: xk,
        unconfirmed: Zk,
        loading: ek,
        retry: Lk,
        refresh: ik,
        change: async function(mk, Gk) {
          let {
            quiet: Qk = !1,
            onAnswer: ck
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const xk = Uk.current;
          if (null === xk) return !1;
          const Jk = Mk();
          Ik(Gk(xk)), pk.current > 0 && (qk.current = !0), pk.current++;
          const dk = await hk.b.setSocialSettings(kk, mk);
          pk.current--;
          const Zk = !("error" in dk);
          if (!Ck.current) return Zk;
          if (null === ck || void 0 === ck || ck(dk), Qk);
          else if ("error" in dk) Hk.i.showMessage({
            translationKey: dk.error
          });
          else
            for (const kk of dk.notFound) Hk.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (pk.current > 0) return Zk;
          const jk = qk.current;
          return qk.current = !1, !jk && "settings" in dk ? (Rk(dk.settings, Jk), Ik(dk.settings)) : (jk || Ik(xk), Pk()), Zk
        }
      }
    }
  },
  42420: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      const Gk = mk.toLowerCase();
      for (const Qk of kk)
        if (Qk.toLowerCase() === Gk) return !0;
      return !1
    }

    function hk(kk, mk, Gk) {
      const hk = [],
        ck = [],
        xk = [];
      for (const Hk of kk) !Hk.isError && Hk.name && ("inGame" === Hk.location.status && Hk.location.inLobbyName === mk || Qk(Gk, Hk.name) ? ck.push({
        friend: Hk,
        place: "here"
      }) : "offline" === Hk.location.status ? xk.push({
        friend: Hk,
        place: "offline"
      }) : hk.push({
        friend: Hk,
        place: "online"
      }));
      return [...hk, ...ck, ...xk]
    }

    function ck(kk, mk, Gk) {
      const hk = [],
        ck = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const xk of [...ck, ...mk]) Qk(hk, xk) || Qk(Gk, xk) || hk.push(xk);
      return hk
    }

    function xk(kk, mk) {
      return null === kk || void 0 === kk || !kk.canManage || Qk(kk.whitelist, mk) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function Hk(kk) {
      if (null === kk) return !0;
      const {
        visibility: mk
      } = kk;
      return "public" === mk || "unlisted" === mk || "whitelist" === mk && kk.canManage
    }

    function Jk(kk, mk, Gk) {
      if (Gk) {
        const Gk = mk.filter((mk => !Qk(kk.whitelist, mk)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...Gk]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !Qk(mk, kk)))
      }
    }

    function dk(kk, mk) {
      const Gk = [];
      for (let Qk = 0; Qk < kk.length; Qk += mk) Gk.push(kk.slice(Qk, Qk + mk));
      return Gk
    }
    Gk.d(mk, {
      c: () => Hk,
      g: () => ck,
      k: () => hk,
      o: () => Qk,
      r: () => dk,
      s: () => xk,
      t: () => Jk
    })
  },
  42347: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(1905);
    const xk = "crouchKeyHint";

    function Hk(kk) {
      hk.l.Ij(xk, kk)
    }

    function Jk() {
      const [kk, mk] = (0, Qk.useState)(!1), Gk = (0, Qk.useRef)(null);
      return (0, ck.h)("crouchKeyHint", (kk => {
        null !== Gk.current && clearTimeout(Gk.current), mk(kk > 0), Gk.current = kk > 0 ? setTimeout((() => {
          mk(!1)
        }), kk) : null
      })), (0, Qk.useEffect)((() => () => {
        null !== Gk.current && clearTimeout(Gk.current)
      }), []), kk
    }
  },
  42713: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      g: () => xk,
      h: () => Mk,
      l: () => Zk,
      m: () => dk,
      p: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(932);
    const ck = {
      frame: kk => {
        const mk = requestAnimationFrame((() => {
          kk()
        }));
        return () => {
          cancelAnimationFrame(mk)
        }
      },
      afterFrame: kk => {
        const mk = setTimeout(kk, 0);
        return () => {
          clearTimeout(mk)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class xk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk.h,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = kk, this.page = mk, this.onHiddenMount = Gk, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (kk(), () => {}) : (mk ? this.waiting.unshift(kk) : this.waiting.push(kk), this.schedule(), () => {
          const mk = this.waiting.indexOf(kk);
          mk >= 0 && (this.waiting.splice(mk, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(kk) {
        this.finishing = !0, this.allMounted.length = 0;
        const mk = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(mk))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? mk() : this.page.afterFrame(mk)
      }
      whenAllMounted(kk) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
          const mk = this.allMounted.indexOf(kk);
          mk >= 0 && this.allMounted.splice(mk, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const mk = performance.now();
        for (; this.waiting.length > 0 && kk() && (this.mountNext(), !(performance.now() - mk >= 30)););
      }
      mountWhile(kk) {
        for (; this.waiting.length > 0 && kk();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((kk => {
          this.cancelIdle = null, this.mountForTask((() => kk.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const kk = this.waiting.shift(),
          mk = !this.shown,
          Gk = performance.now();
        try {
          kk()
        } finally {
          mk && this.onHiddenMount(performance.now() - Gk), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const kk of this.allMounted.splice(0)) kk()
        }
      }
      stop() {
        var kk, mk, Gk;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null, null === (mk = this.cancelFrame) || void 0 === mk || mk.call(this), this.cancelFrame = null, null === (Gk = this.cancelAfterFrame) || void 0 === Gk || Gk.call(this), this.cancelAfterFrame = null
      }
    }
    let Hk = null;

    function Jk(kk) {
      return Hk = kk, () => {
        Hk === kk && (Hk = null)
      }
    }

    function dk() {
      var kk;
      null === (kk = Hk) || void 0 === kk || kk.hurry()
    }

    function Zk(kk) {
      null !== Hk ? Hk.finish(kk) : kk()
    }
    const jk = (0, Qk.createContext)(null);

    function Mk(kk) {
      let {
        children: mk,
        first: Gk = !1
      } = kk;
      const hk = (0, Qk.useContext)(jk),
        [ck, xk] = (0, Qk.useState)(null === hk);
      return (0, Qk.useEffect)((() => {
        if (!ck && null !== hk) return hk.request((() => {
          xk(!0)
        }), Gk)
      }), [Gk, ck, hk]), ck ? (0, Qk.createElement)(Qk.Fragment, null, mk) : null
    }
  },
  42731: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(4249);

    function ck() {
      const kk = (0, hk.n)("lobbyLeaderboardInfo");
      return (0, Qk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const mk = Object.entries(kk),
          Gk = mk.filter((kk => {
            let [, mk] = kk;
            return void 0 !== mk
          }));
        if (Gk.length === mk.length) return kk;
        const Qk = Object.fromEntries(Gk),
          hk = Object.keys(kk).filter((kk => !Object.hasOwn(Qk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${hk.join(", ")}`), Qk
      }(kk)), [kk])
    }
  },
  42354: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(128),
      hk = Gk(19),
      ck = Gk(2629),
      xk = Gk(1707),
      Hk = Gk(1976);

    function Jk() {
      const kk = (0, Hk.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: mk,
          review: Gk
        } = (0, ck.l)("connectedGame");
      return () => {
        Gk ? (0, Hk.navigateToHomePage)() : (0, xk.vb)((() => {
          (0, hk.l)("inGameReplay"), kk((0, Qk.b)(mk))
        }), "video_start")
      }
    }
  },
  42393: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    const Qk = [{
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

    function hk(kk, mk, Gk) {
      const hk = Math.abs(kk - mk),
        ck = Date.now() - Gk;
      for (const xk of Qk)
        if (kk < xk.maxDist) return hk >= xk.hardUpdateDist || ck > xk.timeBetweenSoftChecks && hk >= xk.softUpdateDist;
      return !1
    }
  },
  42698: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      f: () => Mk
    });
    var Qk = Gk(745),
      hk = Gk(39),
      ck = Gk(10170);
    const xk = "replayFileKeptForReload",
      Hk = "replayFileKeptForReloadAt",
      Jk = "replayFileKeptForReloadTab",
      dk = 3e5,
      Zk = 5e3;
    async function jk(kk, mk) {
      const Gk = Date.now(),
        ck = {
          at: Gk,
          bytes: kk,
          source: mk
        },
        dk = await Promise.race([(async () => await hk.f.setItem(Hk, Gk) && hk.f.setItem(xk, ck))(), (0, Qk.L)(Zk).then((() => !1))]);
      dk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const jk = {
        at: Gk,
        Sj: dk
      };
      hk.l.setItem(Jk, jk)
    }
    async function Mk() {
      var kk;
      const mk = hk.l.getItem(Jk);
      null !== mk && hk.l.removeItem(Jk);
      const Gk = Date.now(),
        Qk = await hk.f.getItem(Hk),
        Zk = null !== mk && Gk - mk.at <= dk,
        jk = null !== mk && Qk === mk.at;
      let Mk = null;
      if (null !== Qk && (jk || ("number" !== typeof Qk || Gk - Qk > dk)) && (Mk = Zk && jk && mk.Sj ? await hk.f.getItem(xk) : null, await Promise.all([hk.f.removeItem(Hk), hk.f.removeItem(xk)])), !Zk) return null;
      if ((null === (kk = Mk) || void 0 === kk ? void 0 : kk.at) !== mk.at) throw new Error(ck.c.replayNotKept.text);
      return {
        bytes: Mk.bytes,
        source: Mk.source
      }
    }
  },
  42689: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      e: () => ck,
      h: () => hk
    });
    const Qk = [9];

    function hk(kk) {
      return Qk.includes(kk)
    }

    function ck(kk) {
      return null !== kk && kk >= 3 && kk < Qk[0]
    }
  },
  42677: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      e: () => ck,
      i: () => hk
    });
    const Qk = [.25, .5, 1, 2, 4, 8, 16];

    function hk(kk, mk) {
      const Gk = Qk;
      let hk = Gk.indexOf(kk);
      return -1 === hk && (hk = Gk.findIndex((mk => mk >= kk)), -1 === hk && (hk = Gk.length - 1)), "up" === mk ? Gk[Math.min(hk + 1, Gk.length - 1)] : Gk[Math.max(hk - 1, 0)]
    }

    function ck(kk) {
      return kk <= Qk[0]
    }

    function xk(kk) {
      return kk >= Qk[Qk.length - 1]
    }
  },
  42091: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => xk,
      k: () => Jk,
      n: () => dk
    });
    let Qk = 0;
    const hk = new Set;

    function ck() {
      for (const kk of [...hk]) kk()
    }

    function xk(kk) {
      let mk = !0;
      Qk++, 1 === Qk && ck();
      const Gk = () => {
        mk && (mk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Gk), Qk--, 0 === Qk && ck())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Gk() : null === kk || void 0 === kk || kk.addEventListener("abort", Gk, {
        once: !0
      }), Gk
    }

    function Hk(kk, mk) {
      const Gk = xk(mk);
      return kk.then(Gk, Gk), kk
    }

    function Jk() {
      return Qk > 0
    }

    function dk(kk) {
      return hk.add(kk), () => {
        hk.delete(kk)
      }
    }
  },
  38836: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      soundManager: () => gk,
      soundVolumes: () => Xk
    });
    var Qk = Gk(13480),
      hk = Gk(7847),
      ck = Gk(13473),
      xk = Gk(38839),
      Hk = Gk(38873),
      Jk = Gk(27),
      dk = Gk(19),
      Zk = Gk(38841),
      jk = Gk(38843),
      Mk = Gk(38849),
      nk = Gk(38858),
      ek = Gk(38871);
    const Xk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Uk {
      constructor(kk, mk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
          src: [...(0, Qk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(ck.c);
        (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const mk = {
          stop: () => {
            var Gk;
            return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
          },
          fade: (Gk, Qk, hk) => {
            var ck;
            return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
          },
          rate: Gk => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
          },
          setRelativeVolume: Gk => {
            if (Gk > 1) throw new Error("Volume should be <= 1");
            const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
              hk = this.liveHowl();
            return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
          }
        };
        return mk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ck.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const gk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
        }))
      }
      play(kk, mk) {
        const Gk = this.loadSound(this.stereoSounds, kk).play();
        return Gk.setRelativeVolume(mk), Gk
      }
      preload(kk) {
        const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
        if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
      }
      preloadAtIdle(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
        const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const hk of Gk) this.idlePreloads.add(hk);
        const Qk = this.idlePreloadGeneration;
        (0, jk.d)(Gk, {
          ...mk,
          Nm: () => Qk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (mk) {
              return Promise.reject(mk)
            }
          }
        })
      }
      loadSound(kk, mk) {
        const Gk = kk[mk];
        if (Gk) return Gk;
        const hk = this.makeSound(kk, mk);
        for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
          var ck;
          kk[xk] || this.makeSound(kk, xk)
        }
        return hk
      }
      makeSound(kk, mk) {
        (0, nk.e)(mk);
        const Gk = new Uk(mk, dk.b.get("soundVolume"));
        return kk[mk] = Gk, Gk
      }
      freeSoundsAfterGame() {
        (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  },
  41515: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Rk,
      f: () => Tk,
      i: () => vk,
      l: () => Sk
    });
    var Qk = Gk(41517),
      hk = Gk(10744),
      ck = Gk(10837),
      xk = Gk(41519),
      Hk = Gk(41525),
      Jk = Gk(41534),
      dk = Gk(11161),
      Zk = Gk(11304),
      jk = Gk(41543),
      Mk = Gk(11535),
      nk = Gk(10584),
      ek = Gk(11770),
      Xk = Gk(41546),
      Uk = Gk(41554),
      gk = Gk(11791),
      lk = Gk(41557),
      pk = Gk(41566),
      qk = Gk(450);
    const Ck = {
        redTeam: ck.i,
        blueTeam: Uk.f,
        greenTeam: pk.c,
        yellowTeam: gk.i,
        cyanTeam: Jk.d,
        whiteTeam: nk.faPlus,
        pinkTeam: Zk.f,
        grayTeam: jk.f,
        blackTeam: Xk.e,
        orangeTeam: lk.e,
        lilacTeam: xk.i,
        purpleTeam: Mk.e,
        magentaTeam: Hk.g,
        brownTeam: Qk.f,
        limeTeam: hk.faBolt,
        lightGrayTeam: dk.i,
        lightBlueTeam: ek.h
      },
      Rk = Object.fromEntries(Object.values(Ck).map((kk => [Pk(kk), kk])));

    function Pk(kk) {
      return `team-${kk.iconName}`
    }
    const Lk = new Map;
    for (const [uk, Dk] of Object.entries(Ck)) {
      const kk = Pk(Dk),
        mk = qk.t[uk];
      mk && Lk.set(mk.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ik = !1;
    const Ik = new Set;

    function Tk(kk) {
      if (kk !== ik) {
        ik = kk;
        for (const kk of Ik) kk()
      }
    }

    function vk(kk) {
      var mk;
      return "string" === typeof kk && ik && null !== (mk = Lk.get(kk.toLowerCase())) && void 0 !== mk ? mk : null
    }

    function Sk(kk) {
      return Ik.add(kk), () => {
        Ik.delete(kk)
      }
    }
  },
  42479: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      f: () => ck
    });
    var Qk = Gk(41639);
    let hk = null;

    function ck(kk) {
      hk = kk
    }

    function xk() {
      const kk = hk;
      if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.iN)) return null;
      if ((0, Qk.j)(kk)) return !1;
      try {
        return kk.iN()
      } catch (mk) {
        return (0, Qk.k)(kk, mk), !1
      }
    }
  },
  41450: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Ik,
      F: () => Tk,
      G: () => Rk,
      I: () => Lk,
      d: () => Dk,
      h: () => pk,
      k: () => uk,
      n: () => ik,
      q: () => Ck,
      t: () => Pk,
      v: () => qk,
      x: () => ak
    });
    var Qk = Gk(7163);
    const hk = 30,
      ck = 4,
      xk = 10,
      Hk = 5,
      Jk = 3;
    let dk = 0,
      Zk = [],
      jk = !1,
      Mk = !1,
      nk = null,
      ek = !1,
      Xk = Number.NEGATIVE_INFINITY,
      Uk = [],
      gk = [],
      lk = [];

    function pk() {
      0 === dk && (jk = !1, Mk = !1, nk = null, ek = !1), dk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, dk--)
      }
    }

    function qk() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk,
        Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      dk + Zk.length === 0 && (jk = !1);
      const Qk = {
        fps: mk,
        costAware: null !== (kk = Gk.costAware) && void 0 !== kk && kk
      };
      return Qk.costAware && !Zk.some(vk) && (gk = []), Zk.push(Qk), () => {
        const kk = Zk.indexOf(Qk);
        kk >= 0 && Zk.splice(kk, 1)
      }
    }

    function Ck(kk) {
      kk && !Mk && (Mk = !0, nk = performance.now())
    }

    function Rk() {
      return nk
    }

    function Pk(kk) {
      ek = kk
    }

    function Lk() {
      return ek
    }

    function ik(kk) {
      jk = kk
    }

    function Ik() {
      return dk > 0
    }

    function Tk(kk) {
      if ((0, Qk.b)(kk), dk + Zk.length > 0) {
        const mk = Sk() ? gk.length < Jk ? 0 : Math.min(...gk) : 0;
        if (jk || kk - Xk < function(kk, mk) {
            return Math.max(1e3 / kk, xk * mk)
          }(Math.min(dk > 0 ? hk : 1 / 0, ...Zk.map((kk => kk.fps))), mk) - ck) return !1
      }
      return Xk = kk, !0
    }

    function vk(kk) {
      return kk.costAware
    }

    function Sk() {
      return 0 === dk && Zk.length > 0 && Zk.every(vk)
    }

    function uk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return lk.push(kk), () => (lk = lk.filter((mk => mk !== kk)), kk)
    }

    function Dk(kk) {
      return Uk.push(kk), () => {
        Uk = Uk.filter((mk => mk !== kk))
      }
    }

    function ak(kk) {
      Sk() && (gk.push(kk), gk.length > Hk && gk.shift());
      for (const Qk of lk) Qk.draws++, Qk.costMs += kk, Qk.maxMs = Math.max(Qk.maxMs, kk);
      if (0 === Uk.length) return;
      const mk = Uk;
      Uk = [];
      for (const Qk of mk) try {
        Qk()
      } catch (Gk) {
        console.warn("[bloxd-previews] an after-draw callback threw", Gk)
      }
    }
  },
  42663: (kk, mk, Gk) => {
    function Qk(kk) {
      return kk.includes("Leaf Bed")
    }

    function hk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Qk(kk)
    }

    function ck(kk) {
      return kk.includes(" Strongbed")
    }

    function xk(kk) {
      return Qk(kk) || hk(kk) || ck(kk)
    }
    Gk.d(mk, {
      d: () => xk,
      e: () => Qk,
      h: () => ck,
      j: () => hk
    })
  },
  42658: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(42663),
      hk = Gk(9761);
    let ck = null;

    function xk() {
      if (null !== ck) return ck;
      const kk = [],
        mk = [],
        Gk = [],
        xk = [];
      for (const ck of Object.keys(hk.j))(0, Qk.e)(ck) ? kk.push(ck) : (0, Qk.j)(ck) && mk.push(ck), (0, Qk.h)(ck) && Gk.push(ck), (ck.includes(" Bed Head") || ck.includes(" Strongbed Head")) && xk.push(ck);
      return ck = {
        leafBeds: kk,
        woolBeds: mk,
        strongBeds: Gk,
        beds: [...kk, ...mk, ...Gk],
        bedHeads: xk
      }, ck
    }
    const Hk = {
      get leafBeds() {
        return xk().leafBeds
      },
      get woolBeds() {
        return xk().woolBeds
      },
      get strongBeds() {
        return xk().strongBeds
      },
      get beds() {
        return xk().beds
      },
      get bedHeads() {
        return xk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14154: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22089: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24022: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24031: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24035: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24040: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24043: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);