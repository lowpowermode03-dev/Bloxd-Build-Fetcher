export const id = 148;
export const ids = [148, 277];
export const modules = {
  42647: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YV,
      f: () => qV,
      g: () => tV,
      k: () => gV,
      o: () => OV
    });
    var kV = FV(76),
      iV = FV(89),
      lV = FV(4056),
      fV = FV(42242),
      KV = FV(12934),
      yV = FV(2645),
      IV = FV(5006),
      dV = FV(1754),
      XV = FV(21),
      MV = FV(481),
      LV = FV(1428),
      jV = FV(1966),
      RV = FV(12943),
      eV = (FV(42217), FV(1444));
    const gV = Object.entries(lV.g),
      YV = 3e4;

    function wV() {
      return null === yV.gameBridge.untilState("players") ? yV.gameBridge.latest("players") : null
    }

    function oV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV();
      if ("all" === VV || yV.gameBridge.latest("connectedGame").replay) return gV.map((VV => {
        let [GV] = VV;
        return GV
      }));
      if (null === GV) return [];
      const FV = new Set;
      for (const lV of GV.ids) {
        var kV, iV;
        FV.add(null === (kV = GV.byId[lV]) || void 0 === kV || null === (iV = kV.cosmetics) || void 0 === iV ? void 0 : iV.profileEffect)
      }
      return gV.flatMap((VV => {
        let [GV] = VV;
        return FV.has(GV) ? [GV] : []
      }))
    }

    function OV(VV) {
      var GV;
      const FV = wV(),
        kV = oV(VV, FV).filter((VV => !(0, IV.l)((0, IV.b)(VV)))),
        iV = null === FV ? void 0 : function(VV) {
          var GV, FV, kV;
          return null === VV.localId ? void 0 : null !== (GV = null === (FV = VV.byId[VV.localId]) || void 0 === FV || null === (kV = FV.cosmetics) || void 0 === kV ? void 0 : kV.profileEffect) && void 0 !== GV ? GV : void 0
        }(FV),
        lV = null !== (GV = kV.find((VV => VV === iV))) && void 0 !== GV ? GV : kV[0];
      return void 0 === lV ? void 0 : gV.findIndex((VV => {
        let [GV] = VV;
        return GV === lV
      }))
    }

    function tV() {
      const [VV, GV] = (0, kV.useState)(null), FV = (0, kV.useRef)((() => {})), iV = (0, KV.g)("chat effect", (VV => {
        const kV = "all" === (0, dV.n)("chatWarm") ? "all" : "present",
          iV = (0, KV.f)(Object.values(fV.b), YV, {
            lowPriority: !0
          });
        let lV = "drew",
          yV = null,
          jV = !1,
          eV = !1,
          wV = !1,
          tV = !1,
          qV = !1;
        const AV = () => {
            var VV;
            if (tV) return;
            tV = !0;
            const GV = qV ? lV : 0 === oV(kV).length ? "found no effect worn" : "drew in the join's waits";
            (0, RV.B)("chat effect", GV, performance.now() - (null !== (VV = yV) && void 0 !== VV ? VV : performance.now()))
          },
          TV = () => {
            wV = !1, AV()
          },
          cV = () => {
            const VV = OV(kV);
            if (void 0 !== VV) return {
              index: VV,
              why: "worn"
            };
            const GV = function() {
              const VV = (0, LV.B)(XV.e.get("menuStack"));
              return VV === MV.j.CUSTOMISATION || VV === MV.j.COSMETIC_SHOP || VV === MV.j.SEASON_PASS
            }() ? function() {
              const VV = gV.findIndex((VV => {
                let [GV] = VV;
                return !(0, IV.l)((0, IV.b)(GV)) && !(0, IV.l)((0, IV.g)(GV))
              }));
              return -1 === VV ? void 0 : VV
            }() : void 0;
            return void 0 === GV ? void 0 : {
              index: GV,
              why: "menu"
            }
          },
          pV = () => {
            void 0 !== cV() ? (wV = !0, VV.whenIdle((FV => {
              const kV = cV();
              if (void 0 === kV) return FV(), void TV();
              const {
                index: iV,
                why: lV
              } = kV;
              "menu" === lV && AV();
              const fV = gV[iV][0],
                KV = performance.now();
              GV(iV);
              const yV = (0, IV.o)((0, IV.b)(fV));
              VV.afterFrames((() => {
                GV(null), yV(), FV(), qV = !0, tV && (0, RV.d)(fV, performance.now() - KV, lV), pV()
              }))
            }))) : TV()
          };
        FV.current = () => {
          !eV || wV || VV.over() || VV.paused() || pV()
        }, VV.whenShown((() => {
          wV = !1, eV = !1, GV(null), yV ??= performance.now(), iV.then((GV => {
            VV.over() || VV.paused() || eV || (jV || (jV = !0, lV = "decoded" === GV ? "drew" : "drew, its pictures timed out", (0, RV.e)(kV, oV("present"))), eV = !0, FV.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, kV.useEffect)((() => yV.gameBridge.subscribe("players", (() => {
        FV.current()
      }))), []), (0, jV.d)("appManagerUpdated|menuStack", (() => {
        FV.current()
      })), iV && null !== VV ? (0, eV.jsx)(qV, {
        index: VV
      }) : null
    }

    function qV(VV) {
      let {
        index: GV
      } = VV;
      const FV = gV[GV];
      if (void 0 === FV) return null;
      const [, kV] = FV;
      return (0, iV.createPortal)((0, eV.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, eV.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, eV.jsx)(kV, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, eV.jsx)("div", {
            className: "TextFromServer",
            children: (0, eV.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  42164: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => aV,
      f: () => TV,
      g: () => cV,
      h: () => qV,
      j: () => AV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(5036),
      KV = FV(481),
      yV = FV(4304),
      IV = FV(6467),
      dV = FV(27),
      XV = FV(2674),
      MV = FV(36),
      LV = FV(2696),
      jV = FV(21),
      RV = FV(2612),
      eV = FV(1909),
      gV = FV(12964),
      YV = FV(2636),
      wV = FV(1565),
      oV = FV(42171),
      OV = FV(1444);
    const tV = 7e3;

    function qV() {
      const {
        loadingOverlayVisible: VV,
        menuStack: GV
      } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
      return VV || GV.length > 0 || FV
    }

    function AV(VV, GV, FV) {
      const iV = (0, kV.useRef)(FV);
      iV.current = FV;
      const lV = (0, kV.useRef)({
        card: VV,
        ms: 0
      });
      (0, kV.useEffect)((() => {
        if (GV || null === VV) return;
        lV.current.card !== VV && (lV.current = {
          card: VV,
          ms: 0
        });
        const FV = lV.current,
          kV = performance.now(),
          fV = setTimeout((() => {
            iV.current()
          }), tV - FV.ms);
        return () => {
          clearTimeout(fV), FV.ms += performance.now() - kV
        }
      }), [GV, VV])
    }
    const TV = (0, kV.memo)((function() {
      const {
        isTouchScreen: VV
      } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
      (0, fV.d)();
      const FV = (0, yV.l)("showBasicMovementControls"),
        [iV, IV] = (0, kV.useState)("movement"),
        XV = "movement" === iV,
        LV = GV && !1 !== FV;
      (0, kV.useEffect)((() => {
        "padActions" !== iV || LV || IV("done")
      }), [iV, LV]);
      const RV = qV();
      AV("done" === iV ? null : iV, RV, (() => {
        IV("movement" === iV && (0, eV.k)() ? "padActions" : "done")
      }));
      const gV = MV.j.getItem(KV.nc) > 2,
        YV = (!VV || GV) && XV && !1 !== FV,
        wV = "padActions" === iV && LV,
        tV = (0, kV.useRef)(null);
      (0, oV.f)(!gV && !RV && YV, tV), (0, oV.f)(!gV && !RV && wV);
      const TV = !gV && YV;
      return (0, kV.useEffect)((() => {
        TV && !RV && dV.i.wX("controlsTutorialShown", "movement")
      }), [TV, RV]), gV ? (0, OV.jsx)(BV, {
        showingMovementControls: !1
      }) : (0, OV.jsxs)(OV.Fragment, {
        children: [YV ? (0, OV.jsxs)("div", {
          ref: tV,
          className: lV()("ControlsTutorialDiv", {
            Covered: RV
          }),
          children: [(0, OV.jsx)(cV, {}), (0, OV.jsx)(aV, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, OV.jsx)(aV, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, wV && (0, OV.jsx)(pV, {
          covered: RV
        }), (0, OV.jsx)(BV, {
          showingMovementControls: "done" !== iV
        })]
      })
    }));

    function cV() {
      const VV = (0, eV.x)();
      return (0, OV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, OV.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), VV && (0, OV.jsx)(RV.e, {
          noaAction: "forward"
        }), !VV && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, OV.jsx)(RV.e, {
              noaAction: "forward"
            })
          }), (0, OV.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, OV.jsx)(RV.e, {
              noaAction: "left"
            }), (0, OV.jsx)(RV.e, {
              noaAction: "backward"
            }), (0, OV.jsx)(RV.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function pV(VV) {
      let {
        covered: GV
      } = VV;
      const {
        t: FV
      } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
      return (0, OV.jsxs)("div", {
        className: lV()("ControlsTutorialDiv", {
          Covered: GV
        }),
        children: [(0, OV.jsx)(aV, {
          header: FV("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, OV.jsx)(aV, {
          header: FV("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kV && (0, OV.jsx)(aV, {
          header: FV("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, OV.jsx)(aV, {
          header: FV("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function aV(VV) {
      let {
        header: GV,
        noaAction: FV
      } = VV;
      return (0, OV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, OV.jsx)("div", {
          className: "KeyHeader",
          children: GV
        }), (0, OV.jsx)(RV.e, {
          noaAction: FV
        })]
      })
    }

    function BV(VV) {
      let {
        showingMovementControls: GV
      } = VV;
      const {
        isTouchScreen: FV
      } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem(IV) && XV.b.get("shopInfo") && !GV, wV = () => (KV(!0), MV.j.setItem(IV, !0), (0, eV.k)() || dV.i.wX("showShopTouchTutorial"), setTimeout((() => {
        KV(!1)
      }), 7e3));
      (0, kV.useEffect)((() => {
        let VV;
        const GV = dV.i.subscribe("showShopTutorial", (() => {
          RV() && (VV = wV())
        }));
        return () => {
          clearTimeout(VV), dV.i.unsubscribe(GV)
        }
      }), [GV]);
      const oV = (0, kV.useRef)();
      return (0, yV.h)("currencyAmounts", (VV => {
        if (RV()) {
          let FV = !1;
          const kV = XV.b.get("shopInfo");
          for (const iV in kV) {
            for (const lV in kV[iV].items) {
              var GV;
              const fV = kV[iV].items[lV];
              if (void 0 !== fV.currency && VV[fV.currency] && fV.cost <= VV[fV.currency].amount && (null === (GV = fV.hidden) || void 0 === GV || !GV)) {
                FV = !0;
                break
              }
            }
            if (FV) break
          }
          FV && (oV.current = wV())
        }
      })), (0, kV.useEffect)((() => () => {
        clearTimeout(oV.current)
      }), [GV]), !fV || iV && !lV ? null : (0, OV.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: FV && !iV ? null : (0, OV.jsx)(aV, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42242: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => TV,
      f: () => cV
    });
    var kV = FV(76);
    const iV = FV.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      lV = FV.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      fV = FV.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      KV = FV.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      yV = FV.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      IV = FV.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      dV = FV.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      XV = FV.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      MV = FV.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      LV = FV.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      jV = FV.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      RV = FV.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      eV = FV.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      gV = FV.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      YV = FV.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      wV = FV.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      oV = FV.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      OV = FV.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      tV = FV.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var qV = FV(3270),
      AV = FV(2193);
    const TV = {
      "aurora-cyan": iV,
      "aurora-green": lV,
      "aurora-ridge": fV,
      "aurora-violet": KV,
      "bee-comb": yV,
      "candy-cane": IV,
      "halloween-bat-body": dV,
      "halloween-bat-wing": XV,
      "halloween-bat-wing-right": MV,
      "halloween-hills-far": LV,
      "halloween-hills-near": jV,
      "halloween-manor": RV,
      "halloween-manor-windows": eV,
      "halloween-tree": gV,
      "jingle-bell": YV,
      "jingle-bow": wV,
      "jingle-garland": oV,
      "jingle-mistletoe": OV,
      "snowflakes-crystal": tV
    };

    function cV() {
      (0, kV.useEffect)((() => {
        (0, AV.g)((() => {
          for (const VV of Object.values(TV))(0, qV.m)(VV)
        }))
      }), [])
    }
  },
  42156: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => hg
    });
    FV(42147);
    var kV = FV(2526),
      iV = FV(1996),
      lV = FV(76),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(42162),
      IV = FV(1966),
      dV = FV(2605),
      XV = FV(1444);

    function MV() {
      const VV = 2e3,
        [GV, FV] = (0, lV.useState)(null),
        [kV, iV] = (0, lV.useState)(null),
        fV = (0, lV.useRef)(null);
      (0, IV.d)("showBottomMessage", (GV => {
        let {
          message: FV,
          timeoutLength: kV = VV,
          type: lV,
          raised: KV
        } = GV;
        iV({
          message: FV,
          type: lV,
          raised: KV
        }), clearTimeout(fV.current), fV.current = setTimeout((() => {
          iV(null)
        }), kV)
      })), (0, IV.d)("hideBottomMessage", (VV => {
        iV((GV => (null === GV || void 0 === GV ? void 0 : GV.message) === VV ? null : GV))
      })), (0, IV.d)("showPermanentBottomMessage", (VV => {
        FV(VV)
      })), (0, lV.useEffect)((() => ((0, yV.d)((() => {
        FV(null)
      })), () => {
        clearTimeout(fV.current)
      })), []);
      const MV = kV || GV;
      return MV ? (0, XV.jsx)("div", {
        className: KV()("BottomScreenMessage", MV.type, {
          Raised: MV.raised
        }),
        children: (0, XV.jsx)(dV.c, {
          text: MV.message
        })
      }) : null
    }
    var LV = FV(27),
      jV = FV(2645),
      RV = FV(2043),
      eV = FV(4307);

    function gV() {
      let VV;
      const GV = () => {
          clearTimeout(VV), VV = setTimeout((() => {
            jV.gameBridge.latest("connectedGame").replay || (LV.i.wX("kickedForAfk"), jV.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, RV.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        FV = () => {
          clearTimeout(VV)
        };
      return window.addEventListener("focus", FV), window.addEventListener("blur", GV), () => {
        window.removeEventListener("blur", GV), window.removeEventListener("focus", FV), clearTimeout(VV)
      }
    }
    var YV = FV(42164),
      wV = FV(21),
      oV = FV(4304),
      OV = FV(36),
      tV = FV(1565);
    const qV = "SeenSurvivalTouchArm";

    function AV() {
      return (0, XV.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, XV.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const TV = (0, lV.memo)((function() {
      const {
        t: VV
      } = (0, tV.D)(), GV = (0, YV.h)(), [FV, kV] = (0, lV.useState)((() => !OV.j.getItem(qV))), iV = (0, lV.useRef)(0);
      if ((0, lV.useEffect)((() => {
          if (!FV || GV) return;
          OV.j.setItem(qV, !0);
          const VV = performance.now(),
            lV = setTimeout((() => {
              kV(!1)
            }), 9e3 - iV.current);
          return () => {
            clearTimeout(lV), iV.current += performance.now() - VV
          }
        }), [FV, GV]), !FV) return null;
      const fV = [
        ["Stick", VV("controls:touchCardMove")],
        ["Swipe", VV("controls:touchCardLook")],
        ["Hold", VV("controls:touchCardBreak")],
        ["Jump", VV("controls:touchCardJump")]
      ];
      return (0, XV.jsx)("div", {
        className: KV()("TouchControlsCard", {
          Covered: GV
        }),
        children: fV.map((VV => {
          let [GV, FV] = VV;
          return (0, XV.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, XV.jsxs)("div", {
              className: KV()("TouchCardPicture", GV),
              children: [(0, XV.jsx)("div", {
                className: "TouchCardMark"
              }), (0, XV.jsx)(AV, {})]
            }), (0, XV.jsx)("div", {
              children: FV
            })]
          }, GV)
        }))
      })
    }));
    var cV = FV(5036),
      pV = FV(2423),
      aV = FV(4037);

    function BV() {
      var VV;
      const GV = null === (VV = document.querySelector(".JoystickZone")) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
      return GV && GV.width > 0 ? GV : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const mV = (0, lV.memo)((function() {
        const {
          t: VV
        } = (0, tV.D)(), GV = (0, YV.h)();
        (0, cV.d)();
        const [FV, kV] = (0, lV.useState)((() => OV.j.getItem(qV) ? null : "move")), iV = (0, lV.useRef)({
          step: FV,
          covered: GV
        });
        iV.current = {
          step: FV,
          covered: GV
        };
        const fV = null !== FV;
        (0, lV.useEffect)((() => {
          if (fV) return (0, aV.d)()
        }), [fV]), (0, lV.useEffect)((() => {
          if (!fV) return;
          const VV = new Map,
            GV = new Map,
            FV = FV => {
              if (iV.current.covered) return;
              const lV = BV();
              for (const IV of Array.from(FV.changedTouches)) {
                const FV = (fV = lV, KV = IV.clientX, yV = IV.clientY, KV >= fV.left && KV <= fV.right && yV >= fV.top && yV <= fV.bottom);
                GV.set(IV.identifier, {
                  x: IV.clientX,
                  onStick: FV
                }), "break" !== iV.current.step || FV || VV.set(IV.identifier, setTimeout((() => {
                  kV("done")
                }), 700))
              }
              var fV, KV, yV
            },
            lV = VV => {
              for (const FV of Array.from(VV.changedTouches)) {
                const VV = GV.get(FV.identifier);
                void 0 === VV || iV.current.covered || ("move" === iV.current.step && VV.onStick ? kV("look") : "look" === iV.current.step && !VV.onStick && Math.abs(FV.clientX - VV.x) > 30 && kV("break"))
              }
            },
            KV = FV => {
              for (const kV of Array.from(FV.changedTouches)) clearTimeout(VV.get(kV.identifier)), VV.delete(kV.identifier), GV.delete(kV.identifier)
            };
          return document.addEventListener("touchstart", FV, {
            passive: !0
          }), document.addEventListener("touchmove", lV, {
            passive: !0
          }), document.addEventListener("touchend", KV, {
            passive: !0
          }), document.addEventListener("touchcancel", KV, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", FV), document.removeEventListener("touchmove", lV), document.removeEventListener("touchend", KV), document.removeEventListener("touchcancel", KV);
            for (const GV of VV.values()) clearTimeout(GV)
          }
        }), [fV]), (0, lV.useEffect)((() => {
          fV && !GV && OV.j.setItem(qV, !0)
        }), [fV, GV]);
        const [, yV] = (0, lV.useState)(0);
        if ((0, lV.useEffect)((() => {
            if ("move" !== FV) return;
            const VV = setInterval((() => {
              yV((VV => VV + 1))
            }), 500);
            return () => {
              clearInterval(VV)
            }
          }), [FV]), (0, lV.useEffect)((() => {
            if ("done" !== FV) return;
            const VV = setTimeout((() => {
              kV(null)
            }), 2500);
            return () => {
              clearTimeout(VV)
            }
          }), [FV]), null === FV) return null;
        const IV = {
            move: VV("controls:touchCoachMove"),
            look: VV("controls:touchCoachLook"),
            break: VV("controls:touchCoachBreak"),
            done: VV("controls:touchCoachDone")
          } [FV],
          dV = "move" === FV ? function() {
            var VV;
            const GV = null === (VV = document.querySelector(".JoystickBase")) || void 0 === VV ? void 0 : VV.getBoundingClientRect(),
              FV = GV && GV.width > 0 ? GV : BV();
            return {
              left: FV.right + 4 * (0, pV.getRemInPx)(),
              top: FV.top + FV.height / 2
            }
          }() : null;
        return (0, XV.jsxs)("div", {
          className: KV()("TouchControlsCoach", `Step-${FV}`, {
            Covered: GV
          }),
          children: ["done" !== FV && (0, XV.jsxs)("div", {
            className: "TouchCoachTarget",
            style: dV ? {
              left: dV.left,
              top: dV.top
            } : void 0,
            children: ["move" !== FV && (0, XV.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, XV.jsx)(AV, {})]
          }), (0, XV.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== FV && (0, XV.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(FV) + 1, "/3"
              ]
            }), IV]
          })]
        })
      })),
      DV = (0, lV.memo)((function() {
        const VV = (0, oV.l)("survivalOnboarding"),
          {
            isTouchScreen: GV
          } = (0, wV.l)(["isTouchScreen"]);
        return VV ? (0, XV.jsxs)(XV.Fragment, {
          children: [GV && "coach" === VV.touch && (0, XV.jsx)(mV, {}), GV && "card" === VV.touch && (0, XV.jsx)(TV, {})]
        }) : null
      }));
    var CV = FV(2812);

    function UV(VV) {
      let {
        goals: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        steps: kV,
        current: iV
      } = GV, lV = kV.filter((VV => VV.done)).length, fV = kV[iV];
      return (0, XV.jsxs)("div", {
        className: KV()("StarterGoalsCard", {
          AllDone: void 0 === fV
        }),
        children: [(0, XV.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, XV.jsx)("span", {
            children: FV("classicGame:starterGoalsTitle")
          }), (0, XV.jsxs)("span", {
            children: [lV, "/", kV.length]
          })]
        }), fV && (0, XV.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, XV.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, XV.jsx)(CV.e, {
              itemName: fV.icon,
              amount: 0
            })
          }), (0, XV.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, XV.jsx)("div", {
              children: FV(fV.textKey)
            }), (0, XV.jsx)("div", {
              className: "StarterGoalsHint",
              children: FV(fV.hintKey)
            })]
          })]
        }, fV.textKey)]
      })
    }
    var JV = FV(1897);
    const EV = (0, lV.memo)((function() {
      return (0, cV.d)(), (0, XV.jsx)(uV, {})
    }));
    class uV extends lV.Component {
      constructor(VV) {
        super(VV), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = LV.i.subscribe("TopRightHelper", (VV => {
          this.showQueue.push(VV), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        LV.i.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(VV, GV) {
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
        let VV, GV, FV, kV, iV, lV = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, VV = "slideIn") : "slideOut" === this.state.currState ? VV = "slideOut" : null === this.currMessage && (lV = !1), this.currMessage) {
          const lV = this.currMessage.color || "rgb(102, 102, 102)";
          GV = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === VV ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, FV = {
            backgroundColor: lV
          }, kV = {
            animation: "2s " + ("slideOut" === VV ? "CloseNotification" : "ExpandNotification")
          }, iV = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === VV ? "textDisappear" : "textAppear")
          }
        }
        return lV ? (0, XV.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...GV
          },
          children: [(0, XV.jsx)("div", {
            className: "LeftSide",
            style: FV,
            children: (0, XV.jsx)(JV.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, XV.jsx)("div", {
            className: "RightSide",
            style: kV,
            children: (0, XV.jsx)("div", {
              className: "HelperText",
              style: iV,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var rV = FV(3989),
      ZV = FV(10336),
      WV = FV(2897),
      vV = FV(12982),
      SV = FV(6467),
      PV = FV(169),
      HV = FV(481),
      nV = FV(2820),
      xV = FV(2696);
    const sV = -2;
    var NV = FV(39257),
      zV = FV(1909);
    const bV = (VV, GV) => (null === VV || void 0 === VV ? void 0 : VV.idx) === GV ? VV.amount : null,
      hV = (VV, GV) => {
        let FV = VV,
          kV = !1;
        for (const iV of GV) null !== iV && (kV = !0, FV > 0 && (FV -= iV));
        return {
          displayedAmt: FV,
          shown: !kV || FV > 0
        }
      };
    const QV = VV => {
      let {
        idx: GV
      } = VV;
      return (0, zV.x)() ? null : (0, XV.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: GV < 9 ? GV + 1 : 0
      })
    };

    function VG(VV) {
      let {
        idx: GV,
        draggedInfo: FV,
        specialItemInfo: kV,
        craftFlyHoldbackInfo: iV,
        ...lV
      } = VV;
      const fV = GV === sV ? kV : null;
      return (0, XV.jsx)(GG, {
        idx: GV,
        draggedHeld: bV(FV, GV),
        specialHeld: bV(kV, GV),
        craftHeld: bV(iV, GV),
        specialName: null === fV || void 0 === fV ? void 0 : fV.name,
        specialAmount: null === fV || void 0 === fV ? void 0 : fV.amount,
        specialAttributes: null === fV || void 0 === fV ? void 0 : fV.attributes,
        ...lV
      })
    }
    const GG = (0, lV.memo)((function(VV) {
      var GV, FV, kV;
      let {
        idx: iV,
        setHovered: lV,
        pointerDown: fV,
        pointerUp: yV,
        draggedHeld: IV,
        specialHeld: dV,
        craftHeld: MV,
        specialName: LV,
        specialAmount: RV,
        specialAttributes: eV,
        defaultIconB64: gV = null,
        variation: YV,
        isSelected: wV = !1,
        hotbarHighlighted: oV = !1,
        hoverDisabled: OV = !1,
        showNumber: tV = !1,
        showNewDot: qV = !1
      } = VV;
      const AV = (0, xV.g)("inventory", (VV => iV === sV ? null : (0, NV.o)(VV, iV)));
      let TV, cV, pV, aV;
      if (iV === sV) void 0 !== LV && (TV = LV, pV = RV, aV = eV);
      else if (AV) {
        var BV;
        TV = AV.name, cV = AV.icon, pV = null !== (BV = AV.amount) && void 0 !== BV ? BV : 0, aV = AV.attributes
      }
      const mV = null === (GV = aV) || void 0 === GV || null === (FV = GV.customAttributes) || void 0 === FV ? void 0 : FV.enchantmentTier,
        DV = (0, nV.j)(aV),
        {
          displayedAmt: UV,
          shown: JV
        } = hV(pV, [IV, dV, MV]),
        EV = TV && JV,
        uV = void 0 !== YV && function(VV, GV) {
          const {
            enchantable: FV,
            salvageable: kV
          } = jV.gameBridge.latest("stationItems");
          return "Enchanting Table" === VV ? !0 === FV[GV] : "Salvaging Table" === VV && !0 === kV[GV]
        }(YV, TV);
      return (0, XV.jsxs)("div", {
        className: KV()("InvenItem", {
          Highlighted: EV && uV,
          Selected: wV,
          HotbarHighlighted: oV,
          HoverDisabled: OV
        }),
        onPointerEnter: () => {
          null === lV || void 0 === lV || lV(!0)
        },
        onPointerLeave: () => {
          null === lV || void 0 === lV || lV(!1)
        },
        onPointerDown: fV,
        onPointerUp: yV,
        "data-inven-idx": iV,
        children: [EV && (0, XV.jsx)(CV.e, {
          itemName: null !== (kV = cV) && void 0 !== kV ? kV : TV,
          amount: UV,
          enchantmentTier: mV,
          bar: DV
        }), EV && qV && (0, XV.jsx)("div", {
          className: "InvenItemNewDot"
        }), tV && (0, XV.jsx)(QV, {
          idx: iV
        }), gV && !EV && (0, XV.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${gV})`
          }
        })]
      })
    }));
    var FG = FV(12787),
      kG = FV(42173);

    function iG(VV) {
      var GV, FV, kV, iV;
      let {
        slotIdx: fV
      } = VV;
      const yV = (0, xV.g)("hotbar", (VV => {
          var GV;
          return null !== (GV = VV.items[fV]) && void 0 !== GV ? GV : null
        })),
        MV = (0, xV.g)("hotbar", (VV => VV.ammo)),
        [LV, jV] = (0, lV.useState)(!1),
        RV = (0, lV.useRef)(null),
        [eV, gV] = (0, lV.useState)(null),
        [YV, wV] = (0, lV.useState)(null),
        OV = (0, oV.e)("maxAuraLevel"),
        tV = (0, SV.c)(),
        qV = (0, rV.b)(),
        AV = (0, lV.useCallback)((() => {
          if (clearTimeout(RV.current), yV) {
            var VV, GV, FV, kV;
            const KV = yV.displayName,
              IV = [],
              dV = Array.isArray(KV) ? KV : [KV],
              XV = {
                fontStyle: null !== (VV = yV.attributes.customAttributes) && void 0 !== VV && VV.author ? "italic" : "normal"
              };
            for (const VV of dV) VV.str ? IV.push(VV) : IV.push({
              str: VV,
              style: XV
            });
            if (null !== (GV = yV.attributes.customAttributes) && void 0 !== GV && GV.enchantments) {
              IV.push(" ");
              const VV = Object.entries(yV.attributes.customAttributes.enchantments).sort(((VV, GV) => GV[1] - VV[1])),
                GV = yV.attributes.customAttributes.enchantmentData;
              for (const [FV, kV] of VV) {
                var iV, lV;
                const VV = null !== (iV = null === GV || void 0 === GV || null === (lV = GV[FV]) || void 0 === lV ? void 0 : lV.icon) && void 0 !== iV ? iV : `${FV} Enchantment`;
                var fV;
                if (kV < 4)
                  for (let GV = 0; GV < kV; GV++) IV.push({
                    icon: VV,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else IV.push({
                  icon: VV,
                  style: {
                    fontSize: "1.5em"
                  }
                }), IV.push(null !== (fV = (0, PV.A)(kV)) && void 0 !== fV ? fV : kV.toString())
              }
            }
            gV(IV), wV(null !== (FV = null === (kV = yV.attributes.customAttributes) || void 0 === kV ? void 0 : kV.enchantmentTier) && void 0 !== FV ? FV : null)
          } else gV(null), wV(null);
          jV(!0), qV();
          const KV = null === yV || void 0 === yV ? void 0 : yV.attributes.customAttributes;
          void 0 === (null === KV || void 0 === KV ? void 0 : KV.shotsLeft) && (RV.current = setTimeout((() => {
            jV(!1)
          }), 2e3))
        }), [null === yV || void 0 === yV ? void 0 : yV.name, fV, null === yV || void 0 === yV ? void 0 : yV.instance, null === yV || void 0 === yV ? void 0 : yV.displayName]);
      (0, lV.useEffect)((() => (AV(), () => {
        clearTimeout(RV.current), jV(!1)
      })), [null === yV || void 0 === yV ? void 0 : yV.name, fV, null === yV || void 0 === yV ? void 0 : yV.instance, AV]);
      const TV = null === yV || void 0 === yV || null === (GV = yV.attributes.customAttributes) || void 0 === GV ? void 0 : GV.shotsLeft,
        cV = void 0 === TV ? null : (0, XV.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${TV}|${yV.requiresAmmo?`${MV}x${yV.clipSize}`:yV.clipSize}`
        }),
        pV = (0, FG.l)();
      (0, IV.d)(kG.e, qV);
      const aV = yV && null !== (FV = null === (kV = (0, kG.j)()) || void 0 === kV ? void 0 : kV(yV)) && void 0 !== FV ? FV : null;
      return (0, XV.jsx)(XV.Fragment, {
        children: LV && yV && !pV.showing && !tV ? (0, XV.jsxs)("div", {
          className: KV()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === OV,
            Enchanted: null !== YV
          }),
          style: {
            "--enchantmentColour": null !== (iV = PV.db[YV]) && void 0 !== iV ? iV : PV.db.None,
            "--duration": YV ? (0, PV.ab)(YV) + "s" : void 0
          },
          children: [aV, null === aV && YV && (0, XV.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, XV.jsx)(dV.c, {
              text: eV
            }), cV]
          }), null === aV && (0, XV.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, XV.jsx)(dV.c, {
              text: eV
            }), cV]
          })]
        }) : null
      })
    }
    let lG = 0;

    function fG() {
      return lG += 1, lG
    }

    function KG(VV, GV) {
      let FV = 0;
      for (const kV of VV) "ingredient" !== kV.kind && kV.Df === GV && (FV += kV.amount);
      return FV > 0 ? {
        idx: GV,
        amount: FV
      } : null
    }

    function yG(VV) {
      var GV, FV;
      let {
        anim: kV,
        onComplete: iV
      } = VV;
      const fV = null !== (GV = kV.delayMs) && void 0 !== GV ? GV : 0,
        yV = null !== (FV = kV.durationMs) && void 0 !== FV ? FV : 350,
        [IV, dV] = (0, lV.useState)(kV.from),
        [MV, LV] = (0, lV.useState)(0 === fV),
        [jV, RV] = (0, lV.useState)(!1),
        eV = (0, lV.useRef)(!1);
      return (0, lV.useEffect)((() => {
        let VV, GV;
        const FV = () => {
            eV.current = !0, LV(!0), VV = requestAnimationFrame((() => {
              GV = requestAnimationFrame((() => {
                dV({
                  x: kV.to.x,
                  y: kV.to.y
                }), RV(!0)
              }))
            }))
          },
          lV = eV.current ? 0 : fV;
        let KV;
        lV > 0 ? KV = setTimeout(FV, lV) : FV();
        const IV = setTimeout((() => {
          iV(kV.id)
        }), lV + yV + 50);
        return () => {
          clearTimeout(KV), cancelAnimationFrame(VV), cancelAnimationFrame(GV), clearTimeout(IV)
        }
      }), [kV.id, kV.to.x, kV.to.y, iV, fV, yV]), (0, XV.jsx)("div", {
        className: KV()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === kV.kind,
          Waiting: !MV,
          Arrived: jV
        }),
        style: {
          left: IV.x,
          top: IV.y,
          "--fly-duration": `${yV}ms`
        },
        children: (0, XV.jsx)(CV.e, {
          itemName: kV.itemName,
          amount: kV.amount
        })
      })
    }
    var IG = FV(1422),
      dG = FV(1428),
      XG = FV(472),
      MG = FV(6416),
      LG = FV(6425);
    var jG = FV(13100),
      RG = FV(4455),
      eG = FV(13071),
      gG = FV(13092),
      YG = FV(13094);
    var wG = FV(13078),
      oG = FV(1463);
    const OG = "--touch-hotbar-moved-keys-reach";

    function tG(VV) {
      var GV, FV, kV;
      const iV = VV.documentElement,
        lV = iV.classList,
        fV = null === (GV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === GV ? void 0 : GV.closest(".BottomMiddleElements"),
        KV = VV.querySelector(".EntireInventoryWrapper"),
        yV = null === KV || void 0 === KV ? void 0 : KV.querySelector(".Inventory");
      if (!lV.contains("TouchHotbar") || !lV.contains("TouchHotbarKeysAbove") || !eG.h.some((VV => lV.contains(VV))) || null === fV || void 0 === fV || !fV.classList.contains("TouchInventoryOpen") || !KV || !yV || !1 !== (null === (FV = VV.defaultView) || void 0 === FV || null === (kV = FV.matchMedia) || void 0 === kV ? void 0 : kV.call(FV, oG.g).matches)) return void iV.style.removeProperty(OG);
      const IV = iV.style.getPropertyValue(OG);
      iV.style.setProperty(OG, "0px");
      const dV = yV.getBoundingClientRect();
      if (0 === dV.width) return void("" === IV ? iV.style.removeProperty(OG) : iV.style.setProperty(OG, IV));
      const XV = Array.from(fV.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        MV = XV.filter((VV => VV.hasAttribute("data-pressing"))).map((VV => {
          const GV = VV.style.transform;
          return VV.style.transform = "none", {
            key: VV,
            own: GV
          }
        })),
        LV = XV.map(wG.f).filter((VV => null !== VV));
      for (const {
          key: jV,
          own: RV
        }
        of MV) jV.style.transform = RV;
      iV.style.setProperty(OG, `${function(VV,GV,FV){const kV=VV.filter((VV=>VV.left<GV.right+eG.b&&VV.right>GV.left-eG.b));if(0===kV.length)return 0;const iV=Math.min(...kV.map((VV=>VV.top)));return Math.max(0,Math.ceil(FV-iV))}(LV,dV,KV.getBoundingClientRect().bottom)}px`)
    }
    var qG = FV(1661),
      AG = FV(39288),
      TG = FV(39265),
      cG = FV(4327);
    const pG = new Set(["inventory", "ironChestPasskeyInput"]);
    var aG = FV(6640),
      BG = FV(2917);
    const mG = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      DG = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let CG = null;

    function UG() {
      var VV, GV;
      return null !== (VV = null === (GV = CG) || void 0 === GV ? void 0 : GV.state) && void 0 !== VV ? VV : null
    }

    function JG(VV) {
      const GV = function(VV) {
          return DG.flatMap((GV => {
            if ("draggedInfo" !== GV && "specialItemInfo" !== GV) return [VV[GV]];
            const FV = VV[GV];
            return [FV, ...mG.map((VV => null === FV || void 0 === FV ? void 0 : FV[VV]))]
          }))
        }(VV),
        FV = null === CG || (kV = CG.key, iV = GV, !kV.every(((VV, GV) => Object.is(VV, iV[GV]))));
      var kV, iV;
      CG = {
        state: VV,
        key: GV
      }, FV && LV.i.wX("inventoryDraggedItemUpdated", VV)
    }

    function EG() {
      CG = null
    }
    const uG = (0, lV.memo)((function() {
        const [VV, GV] = (0, lV.useState)(0), FV = (0, oV.l)("useFullInventory"), kV = (0, oV.e)("highlightedHotbarSlots"), {
          isTouchScreen: iV,
          deathScreenShown: fV
        } = (0, wV.l)(["isTouchScreen", "deathScreenShown"]), yV = (0, IG.m)(), dV = null !== yV && "inventory" !== yV, MV = (0, BG.e)(), RV = function(VV, GV, FV) {
          return VV && !GV && !FV
        }(fV, MV, (0, aG.n)()), eV = (0, jG.f)(), gV = iV && "above" === eV;
        ! function(VV, GV, FV) {
          (0, lV.useLayoutEffect)((() => {
            const kV = document.documentElement.classList;
            return VV && (kV.add("TouchHotbar"), kV.toggle("TouchHotbarKeysAbove", "above" === GV), kV.toggle("TouchHotbarBagOnly", "bagOnly" === GV), kV.toggle("TouchHotbarHasBag", FV)), (0, MG.i)(), LV.i.wX(LG.c), () => {
              kV.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, MG.i)(), (0, LG.m)()
            }
          }), [VV, GV, FV])
        }(iV, eV, FV);
        const [YV, OV] = (0, ZV.c)("changedHotbarUsingNumkeys", !0), tV = (0, xV.g)("hotbar", (VV => VV.selectedSlot)), qV = null !== tV && void 0 !== tV ? tV : VV, AV = (0, SV.e)(), TV = (0, rV.b)(), cV = (0, lV.useRef)(UG()), pV = (0, IV.f)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, IV.d)("inventoryDraggedItemUpdated", (VV => {
          cV.current = VV, TV()
        })), (0, lV.useEffect)((() => {
          const VV = UG();
          VV !== cV.current && (cV.current = VV, TV())
        }), [TV]), (0, xV.c)("hotbarScrolled", (VV => {
          null === tV && BV(VV)
        })), (0, xV.c)("hotbarSlotRequested", (VV => {
          aV(VV), OV(!1)
        })), (0, xV.c)("numberKeyPressed", (() => {
          OV(!1)
        })), (0, xV.c)("hotbarDropRequested", (VV => {
          if (AV) return;
          const GV = jV.gameBridge.latest("hotbar").items[qV];
          if (GV) {
            var FV;
            const kV = VV && null !== (FV = GV.amount) && void 0 !== FV ? FV : 1;
            jV.gameBridge.send("removeInventoryItem", {
              slot: qV,
              amount: kV,
              drop: !0
            })
          }
        }));
        const aV = VV => {
            jV.gameBridge.send("selectHotbarSlot", VV), GV(VV)
          },
          BV = VV => {
            AV || aV((qV + VV + XG.i) % XG.i)
          };
        let mV, DV = null,
          CV = null,
          UV = VV => VV => {},
          JV = VV => GV => {
            AV || aV(VV)
          },
          EV = VV => VV => {},
          uV = [];
        if (MV) {
          var WV;
          const VV = cV.current;
          if (null === VV || void 0 === VV || !VV.setHovered) return (0, XV.jsx)("div", {
            className: KV()("HotBarContainer", {
              Touch: iV,
              KeysAbove: gV
            }),
            children: (0, XV.jsx)("div", {
              className: "HotBar"
            })
          });
          DV = VV.draggedInfo, CV = VV.specialItemInfo, UV = VV.setHovered, JV = VV.pointerDown, EV = VV.pointerUp, mV = VV.variation, uV = null !== (WV = VV.craftFlyAnims) && void 0 !== WV ? WV : []
        }
        return (0, XV.jsxs)("div", {
          className: KV()("HotBarContainer", {
            Touch: iV,
            PopupOpen: iV && dV,
            KeysAbove: gV
          }),
          children: [(0, XV.jsxs)("div", {
            className: KV()("HotBar", {
              HoverDisabled: pV
            }),
            children: [iV && (0, XV.jsx)(rG, {
              useFullInventory: FV,
              inventoryOpen: MV,
              bagHidden: RV
            }), !iV && (0, XV.jsxs)(XV.Fragment, {
              children: [(0, XV.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, XV.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, XV.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((VV, GV) => (0, XV.jsx)(VG, {
                idx: GV,
                draggedInfo: DV,
                specialItemInfo: CV,
                craftFlyHoldbackInfo: KG(uV, GV),
                setHovered: UV(GV),
                pointerDown: JV(GV),
                pointerUp: EV(GV),
                variation: mV,
                isSelected: GV === qV,
                hotbarHighlighted: !0 === (null === kV || void 0 === kV ? void 0 : kV.includes(GV)),
                hoverDisabled: pV,
                showNumber: YV && !iV
              }, GV)))
            }), !iV && (0, XV.jsxs)(XV.Fragment, {
              children: [(0, XV.jsx)("div", {
                className: "HotBarFiller"
              }), (0, XV.jsxs)("div", {
                className: KV()("HotBarBagStack", {
                  NoBag: !FV
                }),
                children: [(0, XV.jsx)(ZG, {
                  holdingItem: null !== DV
                }), (0, XV.jsx)("div", {
                  className: KV()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !FV || RV
                  }),
                  onPointerDown: () => {
                    IG.f.toggleDialog("inventory")
                  },
                  children: (0, XV.jsx)(SG, {})
                })]
              })]
            })]
          }), (0, XV.jsx)(iG, {
            slotIdx: qV
          })]
        })
      })),
      rG = (0, lV.memo)((function(VV) {
        let {
          useFullInventory: GV,
          inventoryOpen: FV,
          bagHidden: kV
        } = VV;
        const iV = (0, oV.e)("maxAuraLevel"),
          fV = (0, lV.useRef)(null),
          yV = (0, SV.d)(),
          IV = (0, vV.d)() && !yV;
        return function(VV, GV, FV) {
            (0, lV.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", GV), LV.i.wX(LG.c), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [GV]), (0, lV.useLayoutEffect)((() => {
              const GV = VV.current.closest(".BottomMiddleElements");
              return GV.classList.toggle("TouchInventoryOpen", FV), () => {
                GV.classList.remove("TouchInventoryOpen")
              }
            }), [VV, FV])
          }(fV, IV, FV),
          function(VV, GV, FV) {
            (0, lV.useLayoutEffect)((() => {
              var GV;
              const kV = null === (GV = VV.current) || void 0 === GV ? void 0 : GV.closest(".BottomMiddleElements");
              if (!kV || FV) return;
              const iV = document.querySelector(YG.h),
                lV = document.querySelector(YG.b),
                fV = new ResizeObserver((() => {
                  jV(!1)
                }));
              let KV = "";
              const yV = new MutationObserver((VV => {
                  const GV = (0, YG.n)(VV[0].target);
                  GV !== KV && (KV = GV, jV(!1))
                })),
                IV = new MutationObserver((() => {
                  jV(!1)
                })),
                dV = () => {
                  fV.disconnect(), yV.disconnect(), IV.disconnect();
                  const VV = document.querySelector(YG.f);
                  VV && IV.observe(VV, {
                    childList: !0
                  });
                  const GV = document.querySelector(".JoystickZone"),
                    FV = null === GV || void 0 === GV ? void 0 : GV.querySelector(".Joystick");
                  FV && (KV = (0, YG.n)(FV), yV.observe(FV, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const iV of [GV, document.querySelector(".BottomRightElements"), kV, kV.querySelector(".HotBarGameItemsContainer"), ...(0, eG.v)(kV), ...kV.querySelectorAll(eG.f), ...document.querySelectorAll(YG.i), VV]) iV && fV.observe(iV)
                };
              let XV = null,
                MV = !1;
              const jV = VV => {
                  MV ||= VV, XV ??= requestAnimationFrame((() => {
                    XV = null, MV && (MV = !1, dV()), (0, gG.c)(document)
                  }))
                },
                RV = new MutationObserver((() => {
                  jV(!0)
                }));
              RV.observe(kV, {
                childList: !0
              });
              for (const VV of (0, eG.z)(kV)) RV.observe(VV, {
                childList: !0,
                subtree: !0
              });
              RV.observe(iV, {
                childList: !0,
                subtree: !0
              }), RV.observe(lV, {
                childList: !0
              }), (0, gG.c)(document), dV();
              const eV = () => {
                  jV(!0)
                },
                gV = [(0, LV.m)(RG.i, eV), (0, LV.m)(LG.c, eV)],
                YV = new MutationObserver((() => {
                  jV(!1)
                }));
              return VV.current && YV.observe(VV.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                YV.disconnect(), null !== XV && cancelAnimationFrame(XV), fV.disconnect(), yV.disconnect(), IV.disconnect(), RV.disconnect();
                for (const VV of gV) VV()
              }
            }), [VV, GV, FV])
          }(fV, IV, FV),
          function(VV, GV) {
            (0, lV.useLayoutEffect)((() => {
              if (!GV || !VV.current) return;
              const FV = new ResizeObserver((() => {
                KV()
              }));
              let kV = null;
              const iV = () => {
                const VV = document.querySelector(".EntireInventoryWrapper .Inventory");
                return VV && VV !== kV && (kV = VV, FV.observe(VV)), null !== VV
              };
              let lV = null,
                fV = 0;
              const KV = () => {
                lV ??= requestAnimationFrame((() => {
                  lV = null;
                  const VV = iV();
                  tG(document), !VV && ++fV < 60 && KV()
                }))
              };
              iV(), tG(document), KV(), FV.observe(VV.current), window.addEventListener("resize", KV);
              const yV = [(0, LV.m)(RG.i, KV), (0, LV.m)(LG.c, KV)];
              return () => {
                FV.disconnect(), window.removeEventListener("resize", KV);
                for (const VV of yV) VV();
                null !== lV && cancelAnimationFrame(lV), document.documentElement.style.removeProperty(OG)
              }
            }), [VV, GV])
          }(fV, FV), (0, XV.jsxs)("div", {
            ref: fV,
            className: KV()("TouchInventoryKeys", {
              NoAuraBar: 0 === iV,
              InventoryOpen: FV
            }),
            children: [(0, XV.jsx)(ZG, {
              touchKey: !0
            }), (0, XV.jsx)("div", {
              className: KV()("TouchInventoryKey BagKey", {
                Hidden: !GV,
                HiddenByDeathScreen: kV
              }),
              ...qG.h,
              children: (0, XV.jsx)(SG, {
                touchKey: !0
              })
            })]
          })
      })),
      ZG = (0, lV.memo)((function(VV) {
        var GV, FV;
        let {
          touchKey: kV = !1,
          holdingItem: iV = !1
        } = VV;
        const lV = (0, vV.d)(),
          fV = (0, SV.d)(),
          yV = (0, AG.d)(),
          IV = kV && null !== (GV = null === yV || void 0 === yV ? void 0 : yV.opens) && void 0 !== GV ? GV : null;
        return (0, XV.jsx)("div", {
          className: kV ? KV()("TouchInventoryKey ShopKey", {
            Hidden: !lV || fV,
            ShopKeyGlow: null !== IV
          }) : KV()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !lV
          }),
          ...kV ? qG.h : {},
          children: (0, XV.jsx)(WV.b, {
            icon: (0, PV.Vb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              iV || (null !== IV ? LV.i.wX(TG.n, IV) : lV && IG.f.openPage(HV.j.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (FV = null === yV || void 0 === yV ? void 0 : yV.goldDot) && void 0 !== FV ? FV : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function WG(VV) {
      let {
        player: GV
      } = VV;
      return GV.some((VV => null !== VV && PV.vc.includes(VV.name)))
    }

    function vG(VV) {
      VV.creative || OV.j.getItem("LogInInventoryRedDotTutorialComplete") || (WG(VV) ? (LV.i.wX("RedDotOpenInventoryIcon", !0), LV.i.wX("TouchTutorialOpenInventoryIcon", !0)) : (LV.i.wX("RedDotOpenInventoryIcon", !1), LV.i.wX("TouchTutorialOpenInventoryIcon", !1)))
    }
    const SG = (0, lV.memo)((function(VV) {
      let {
        touchKey: GV = !1
      } = VV;
      return (0, lV.useEffect)((() => {
        (0, SV.b)() || vG(jV.gameBridge.latest("inventory"))
      }), []), (0, xV.c)("inventory", (VV => {
        (0, SV.b)() || vG(VV)
      })), (0, IV.d)("appManagerUpdated|menuStack", (VV => {
        "inventory" === (0, dG.x)(VV) && !(0, SV.b)() && WG(jV.gameBridge.latest("inventory")) && (OV.j.setItem("LogInInventoryRedDotTutorialComplete", !0), LV.i.wX("RedDotOpenInventoryIcon", !1), LV.i.wX("TouchTutorialOpenInventoryIcon", !1))
      })), GV ? (0, XV.jsx)(WV.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          IG.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, XV.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          IG.f.toggleDialog("inventory")
        },
        children: (0, XV.jsx)(WV.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: VV => {
            IG.f.toggleDialog("inventory"), VV.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var PG = FV(5892),
      HG = FV(1920);
    const nG = (0, HG.j)((VV => VV.PadSneakChip));

    function xG(VV) {
      const [GV, FV, kV] = function(VV) {
        const GV = parseInt(VV.substring(1), 16),
          FV = (GV >> 16) / 255,
          kV = (GV >> 8 & 255) / 255,
          iV = (255 & GV) / 255,
          lV = Math.max(FV, kV, iV),
          fV = Math.min(FV, kV, iV),
          KV = (lV + fV) / 2,
          yV = lV - fV;
        if (0 === yV) return [0, 0, KV];
        const IV = yV / (1 - Math.abs(2 * KV - 1));
        let dV;
        dV = lV === FV ? (kV - iV) / yV % 6 : lV === kV ? (iV - FV) / yV + 2 : (FV - kV) / yV + 4;
        return [(60 * dV + 360) % 360, IV, KV]
      }(VV), iV = 0 === FV ? 0 : Math.min(.6, FV + .03), lV = kV > .5 ? -1 : 1, fV = sG(kV + .09 * lV);
      return {
        panel: VV,
        slot: NG(GV, iV, fV),
        slotSelected: NG(GV, iV, sG(fV + .2 * lV)),
        slotUnavailable: NG(GV, iV, sG(kV + -.1 * lV))
      }
    }

    function sG(VV) {
      return Math.min(1, Math.max(0, VV))
    }

    function NG(VV, GV, FV) {
      const kV = (1 - Math.abs(2 * FV - 1)) * GV,
        iV = kV * (1 - Math.abs(VV / 60 % 2 - 1)),
        lV = FV - kV / 2;
      let fV;
      return fV = VV < 60 ? [kV, iV, 0] : VV < 120 ? [iV, kV, 0] : VV < 180 ? [0, kV, iV] : VV < 240 ? [0, iV, kV] : VV < 300 ? [iV, 0, kV] : [kV, 0, iV], "#" + fV.map((VV => function(VV) {
        return Math.round(255 * VV).toString(16).padStart(2, "0")
      }(VV + lV))).join("")
    }
    var zG = FV(4309),
      bG = FV(39222),
      hG = FV(39227);

    function QG() {
      (0, lV.useEffect)((() => function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FV = null,
          kV = -1 / 0,
          iV = null;
        const lV = () => {
          iV = null;
          const lV = (0, bG.i)((0, hG.b)());
          lV !== FV && (FV = lV, kV = GV(), VV(lV))
        };
        lV();
        const fV = (0, hG.f)((() => {
          null === iV && (iV = setTimeout(lV, Math.max(0, kV + 500 - GV())))
        }));
        return () => {
          fV(), null !== iV && (clearTimeout(iV), iV = null)
        }
      }((VV => {
        jV.gameBridge.send("setServerCookie", {
          key: zG.d,
          value: VV
        })
      }))), [])
    }
    var VF = FV(42178),
      GF = FV.n(VF),
      FF = FV(7008),
      kF = FV(116),
      iF = FV(813),
      lF = FV(2208),
      fF = FV(2359),
      KF = FV(2633),
      yF = FV(2904),
      IF = FV(5653),
      dF = FV(42187),
      XF = FV(42226),
      MF = FV(1992);

    function LF(VV, GV) {
      for (let FV = 0; FV < VV.length; FV++)
        if (VV[FV].identifier === GV) return VV[FV];
      return null
    }

    function jF(VV, GV) {
      return null !== LF(VV, GV)
    }
    var RF = FV(6933),
      eF = FV(1669);
    const gF = ["touchstart", "touchend", "touchcancel"];
    const YF = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = VV => {
          this.touchesDown = VV.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const VV of gF) window.addEventListener(VV, this.countTouches, {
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
          x: VV,
          y: GV,
          viewportTop: FV,
          viewportLeft: kV
        } = this.saved, iV = window.visualViewport;
        if (window.scrollX === VV && window.scrollY === GV && iV.offsetTop === FV && iV.offsetLeft === kV || window.scrollTo(VV, GV), this.settled) {
          this.saved = null, this.settled = !1;
          for (const VV of gF) window.removeEventListener(VV, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    RF.b.onRelease((() => {
      YF.keyboardSettled()
    }));
    var wF = FV(12890),
      oF = FV(12884),
      OF = FV(1186);

    function tF() {
      const {
        t: VV
      } = (0, tV.D)(), [GV, FV] = (0, lV.useState)(!1), [kV, iV] = (0, lV.useState)(0), [fV, yV] = (0, lV.useState)(null), IV = (0, lV.useRef)(null), dV = (0, lV.useRef)(null), MV = (0, wF.r)(), LV = (0, wF.o)();
      (0, lV.useEffect)((() => {
        if (!GV) return;
        const VV = VV => {
          var GV;
          VV.target instanceof Node && null !== (GV = IV.current) && void 0 !== GV && GV.contains(VV.target) || FV(!1)
        };
        return document.addEventListener("pointerdown", VV, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", VV, {
            capture: !0
          })
        }
      }), [GV]), (0, lV.useEffect)((() => {
        const VV = kV - performance.now();
        if (!GV || VV <= 0) return;
        const FV = setTimeout((() => {
          iV(0)
        }), VV);
        return () => {
          clearTimeout(FV)
        }
      }), [GV, kV]), (0, lV.useLayoutEffect)((() => {
        var VV;
        const FV = dV.current,
          kV = IV.current;
        if (!GV || !FV || !kV) return void yV(null);
        const iV = () => {
          const VV = kV.getBoundingClientRect(),
            GV = window.innerWidth - 8 - VV.left;
          FV.style.maxWidth = `${GV>=256?GV:window.innerWidth-16}px`;
          const iV = Math.max(8, Math.min(VV.left, window.innerWidth - 8 - FV.offsetWidth));
          yV({
            above: VV.bottom + FV.offsetHeight + 8 > window.innerHeight && VV.top > window.innerHeight - VV.bottom,
            shiftPx: iV - VV.left
          })
        };
        iV();
        const lV = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(iV);
        null === lV || void 0 === lV || lV.observe(null !== (VV = kV.closest(".Chat")) && void 0 !== VV ? VV : kV);
        const fV = (0, OF.j)(iV);
        return () => {
          null === lV || void 0 === lV || lV.disconnect(), fV()
        }
      }), [GV]);
      const jV = kV > performance.now();
      return (0, XV.jsxs)("div", {
        ref: IV,
        className: "QuickChat",
        children: [(0, XV.jsx)("button", {
          type: "button",
          className: KV()("QuickChatIconWrapper SmallTextLight", {
            Open: GV
          }),
          "aria-label": VV("touchKeys:quickChat"),
          "aria-expanded": GV,
          ...(0, MF.i)((() => {
            FV(!GV), iV(oF.j.nextClaimMs())
          }), "pointerup"),
          children: (0, XV.jsx)(JV.e, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), GV && (0, XV.jsx)("div", {
          ref: dV,
          className: KV()("QuickChatMenu", {
            Above: null === fV || void 0 === fV ? void 0 : fV.above
          }),
          style: {
            left: (null === fV || void 0 === fV ? void 0 : fV.shiftPx) || void 0
          },
          role: "menu",
          children: MV.map(((VV, GV) => (0, XV.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: KV()("QuickChatPhrase SmallTextLight", {
              Waiting: jV
            }),
            "data-replay-mask-text": void 0 !== LV[oF.f[GV]] || void 0,
            "aria-disabled": jV,
            ...(0, MF.i)((() => {
              var GV;
              oF.j.claim(performance.now()) ? (FV(!1), null === (GV = (0, fF.d)()) || void 0 === GV || GV.sendLine(VV)) : iV(oF.j.nextClaimMs())
            }), "pointerup"),
            children: (0, XV.jsx)("span", {
              className: "QuickChatPhraseText",
              children: VV
            })
          }, oF.f[GV])))
        })]
      })
    }
    var qF = FV(42215),
      AF = FV(42242),
      TF = FV(4295),
      cF = FV(39486),
      pF = FV(89);
    class aF {
      constructor(VV, GV) {
        this.list = VV, this.held = GV, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readNewest()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }
      }
      scroll() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(VV, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readNewest() {
        this.atNewest = this.list.scrollTop > -1
      }
      slide(VV, GV) {
        this.held() || (VV && this.readNewest(), this.sliding ? this.lineDuringSlide ||= !GV : this.atNewest || (this.sliding = !0, this.slidingOn = GV, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(VV) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(VV, !0)
      }
    }
    var BF = FV(39474);
    const mF = FV(42340),
      DF = ["enter", "t", "/"];

    function CF() {
      var VV, GV;
      (0, yF.e)();
      const FV = null !== (VV = null === (GV = (0, HG.f)()) || void 0 === GV ? void 0 : GV.getBoundButton("keyboardChannel")) && void 0 !== VV ? VV : null;
      return FV ? (0, XV.jsx)(KF.c, {
        className: "ChatInputChannelGlyph",
        glyph: FV
      }) : null
    }

    function UF() {
      const {
        t: VV
      } = (0, tV.D)(), {
        isTouchScreen: GV,
        isChatFoldedByPostMatch: FV,
        isUiHiddenByPostMatch: kV,
        isUiHiddenByCamera: iV
      } = (0, wV.l)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), fV = (0, BF.c)("experimentalNewHud"), yV = fV && GV && !kV && !FV, MV = (0, BG.e)(), LV = GV && MV, RV = (0, zV.x)(), [gV, YV] = (0, lV.useState)(!1), oV = (0, lV.useRef)(gV), OV = (0, lV.useRef)(gV), qV = VV => {
        OV.current = VV, YV(VV)
      }, AV = (0, lV.useRef)(null), TV = function(VV) {
        const [GV, FV] = (0, lV.useState)(!1);
        return (0, lV.useLayoutEffect)((() => {
          var GV;
          const kV = null === (GV = VV.current) || void 0 === GV ? void 0 : GV.closest(".InGameUi");
          if (!kV) return;
          FV(kV.hasAttribute(XF.h));
          const iV = new MutationObserver((() => {
            (0, pF.flushSync)((() => {
              FV(kV.hasAttribute(XF.h))
            }))
          }));
          return iV.observe(kV, {
            attributes: !0,
            attributeFilter: [XF.h]
          }), () => {
            iV.disconnect()
          }
        }), [VV]), GV
      }(AV), {
        messages: cV,
        reportedPlayers: aV,
        channel: BV
      } = (0, IF.m)(), mV = (0, lV.useRef)(0), DV = (0, lV.useRef)(""), CV = (0, lV.useRef)(null);
      var UV;
      UV = CV, (0, lV.useEffect)((() => {
        if (!(0, kF.isIOS)()) return;
        const VV = UV.current;
        let GV = null;
        const FV = FV => {
            const kV = FV.changedTouches[0];
            GV = "none" === getComputedStyle(VV).pointerEvents ? {
              id: kV.identifier,
              y: kV.clientY
            } : null
          },
          kV = FV => {
            const kV = GV,
              iV = kV && LF(FV.changedTouches, kV.id);
            iV && (FV.preventDefault(), VV.scrollBy({
              top: kV.y - iV.clientY,
              behavior: "instant"
            }), kV.y = iV.clientY)
          };
        return VV.addEventListener("touchstart", FV, {
          passive: !0
        }), VV.addEventListener("touchmove", kV, {
          passive: !1
        }), () => {
          VV.removeEventListener("touchstart", FV), VV.removeEventListener("touchmove", kV)
        }
      }), [UV]);
      const [EV, uV] = (0, lV.useState)(!1), [rV, ZV] = (0, lV.useState)(!1), WV = (0, lV.useRef)(EV), vV = (0, lV.useRef)(null), SV = (0, lV.useRef)(!1), HV = (0, lV.useRef)(null), nV = (0, lV.useRef)(null), xV = (0, lV.useRef)(null), sV = (0, lV.useRef)(null), NV = (0, lV.useRef)(GG);
      NV.current = GG;
      const bV = (0, eV.k)();

      function hV() {
        qV(!0), sV.current.style.display = "flex", (0, kF.isIOS)() && xV.current.focus()
      }

      function QV() {
        oV.current = !1, qV(!1), xV.current.blur()
      }

      function VG(VV) {
        WV.current = VV, uV(VV)
      }

      function GG() {
        const VV = xV.current.value;
        xV.current.value = "", FG(VV)
      }

      function FG(VV) {
        (0, IF.k)(VV), (0, qF.l)(), mV.current = 0, VG(!1)
      }

      function kG(VV, GV) {
        0 === mV.current && (DV.current = xV.current.value);
        const FV = (0, IF.j)(mV.current + VV, GV);
        mV.current = FV.stepsBack, xV.current.value = 0 === FV.stepsBack ? DV.current : FV.text, setTimeout((() => {
          xV.current && xV.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function iG() {
        var VV;
        let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (VV = HV.current) || void 0 === VV || VV.scroll(GV)
      }
      return (0, FF.e)(!0, gV, "ChatComponent", !0), (0, cF.b)("ChatOpen", gV), (0, lV.useEffect)((() => ((0, qF.x)(gV), () => {
          (0, qF.x)(!1)
        })), [gV]), (0, AF.f)(), (0, IV.d)("appManagerUpdated|menuStack", (() => {
          (0, lF.p)() && qV(!1)
        })), (0, lV.useEffect)((() => {
          xV.current.addEventListener("blur", (VV => {
            if (null === xV.current) return;
            Array.from(document.querySelectorAll(":hover")).some((VV => VV.classList.contains("ChatInputChannel") || VV.classList.contains("ChatMsgSelectWrapper"))) || ((0, kF.isMobile)() && oV.current && "" !== xV.current.value && NV.current(), qV(!1))
          }));
          const VV = VV => {
            AV.current.contains(VV.target) || (0, fF.k)(VV.target) || qV(!1)
          };
          document.addEventListener("touchstart", VV, {
            capture: !0
          });
          const GV = VV => {
            (0, XF.j)(VV.target) && (oV.current = !1, qV(!1))
          };
          document.addEventListener("mousedown", GV, {
            capture: !0
          });
          const FV = () => {
              clearTimeout(vV.current), VG(!0)
            },
            kV = () => {
              clearTimeout(vV.current), vV.current = setTimeout((() => {
                VG(!1), iG()
              }), 4e3)
            },
            iV = VV => {
              VV.preventDefault()
            },
            lV = () => {
              (0, kF.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", iV, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", iV, {
                capture: !0
              })), document.pointerLockElement ? (OV.current && qV(!1), ZV(!0), SV.current = !1, WV.current && VG(!1), iG()) : ZV(!1)
            },
            fV = new aF(CV.current, (() => WV.current));
          HV.current = fV, CV.current.addEventListener("scroll", fV.onScroll, {
            passive: !0
          }), CV.current.addEventListener("scrollend", fV.onScrollEnd, {
            passive: !0
          }), CV.current.addEventListener("pointermove", (VV => {
            "touch" === VV.pointerType || SV.current || document.pointerLockElement || (SV.current = !0, clearTimeout(vV.current))
          })), CV.current.addEventListener("pointerleave", (VV => {
            "touch" !== VV.pointerType && (SV.current = !1, WV.current && kV())
          })), CV.current.addEventListener("pointerdown", (VV => {
            "touch" === VV.pointerType || document.pointerLockElement || (SV.current = !0, FV())
          })), CV.current.addEventListener("wheel", (VV => {
            document.pointerLockElement || VV.deltaY >= 0 && Math.abs(CV.current.scrollTop) < 1 || (FV(), SV.current || (vV.current = setTimeout((() => {
              VG(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), CV.current.addEventListener("touchstart", FV), CV.current.addEventListener("touchend", kV), CV.current.addEventListener("touchcancel", kV), document.addEventListener("pointerlockchange", lV);
          const KV = VV => {
            if (bV.shown && (oV.current || ! function(VV) {
                if ((0, pV.isTypingInInput)()) return !0;
                const GV = document.activeElement;
                return (GV instanceof HTMLButtonElement || "button" === (null === GV || void 0 === GV ? void 0 : GV.getAttribute("role"))) && ["Enter", " "].includes(VV.key)
              }(VV)) && !(0, TF.i)(IG.f.stack()) && !jV.gameBridge.latest("connectedGame").replay)
              if (oV.current || !(0, lF.p)()) {
                if (oV.current) {
                  if ("ArrowUp" === VV.code || "ArrowDown" === VV.code) return kG("ArrowUp" === VV.code ? 1 : -1, !1), void VV.stopPropagation();
                  if ("Tab" === VV.code) return IF.e.selectNextChannel(), VV.stopPropagation(), void VV.preventDefault();
                  if (VV.ctrlKey && JF.includes(mF[VV.keyCode])) return VV.preventDefault(), void VV.stopPropagation()
                }
                if ([...DF, "esc"].includes(GF()(VV)))
                  if ("esc" !== GF()(VV)) {
                    if (!oV.current || "/" !== GF()(VV)) {
                      if ("t" === GF()(VV)) {
                        if (oV.current) return void VV.stopPropagation();
                        VV.preventDefault()
                      }
                      oV.current && "" !== xV.current.value && NV.current(), VV.repeat || (oV.current || "/" === GF()(VV) && (xV.current.value = "/", VV.preventDefault()), qV(!oV.current))
                    }
                  } else oV.current && (qV(!1), VV.stopPropagation());
                else oV.current && VV.stopPropagation()
              } else DF.includes(GF()(VV)) && !(0, lF.F)() && (VV.preventDefault(), VV.stopPropagation(), (0, lF.f)(VV))
          };
          document.addEventListener("keydown", KV, {
            capture: !0
          });
          const yV = CV.current;
          let IV = !1;
          const dV = new ResizeObserver((() => {
              IV && (IV = !1, iG(!0))
            })),
            XV = () => {
              IV = !0, dV.unobserve(yV), dV.observe(yV)
            };
          nV.current = XV;
          const MV = new MutationObserver(XV);
          return MV.observe(yV, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", KV, {
              capture: !0
            }), document.removeEventListener("touchstart", VV, {
              capture: !0
            }), document.removeEventListener("mousedown", GV, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", lV), document.removeEventListener("wheel", iV, {
              capture: !0
            }), nV.current = null, fV.dispose(), HV.current = null, MV.disconnect(), dV.disconnect(), clearTimeout(vV.current)
          }
        }), []), (0, fF.o)(xV, {
          open: () => {
            qV(!0)
          },
          close: () => {
            QV()
          },
          submit: () => {
            "" !== xV.current.value && GG(), QV()
          },
          stepHistory: () => {
            kG(1, !0)
          },
          sendLine: VV => {
            FG(VV), QV()
          },
          selectNextChannel: () => {
            IF.e.selectNextChannel()
          }
        }), (0, lV.useEffect)((() => ((0, qF.z)(hV), () => {
          (0, qF.z)(null)
        })), []), (0, lV.useEffect)((() => {
          var VV;
          (oV.current = gV, xV.current) && (gV ? (mV.current = 0, xV.current.focus()) : (xV.current.blur(), null === (VV = nV.current) || void 0 === VV || VV.call(nV)))
        }), [gV]),
        function(VV, GV) {
          (0, lV.useLayoutEffect)((() => {
            if (!GV) return;
            RF.b.hold(), YF.keyboardUp();
            const FV = VV.current.closest(".InGameHeaderAndChat"),
              kV = (0, eF.c)((VV => {
                let {
                  top: GV,
                  height: kV
                } = VV;
                FV.style.setProperty("--keyboard-top", `${GV+kV}px`)
              }));
            return () => {
              kV(), FV.style.removeProperty("--keyboard-top"), RF.b.release(), YF.keyboardDown()
            }
          }), [VV, GV])
        }(AV, gV && GV), (0, XV.jsx)(XV.Fragment, {
          children: (0, XV.jsxs)("div", {
            ref: AV,
            className: KV()("Chat", {
              Chatting: gV,
              UnderTouchInventory: LV,
              LinesWait: LV && !gV,
              ClosedOverPostMatch: kV && !gV,
              MinTouchText: fV && GV
            }),
            "data-camera-keeper": gV && (iV || TV) ? "" : void 0,
            children: [(0, XV.jsx)("div", {
              ref: CV,
              className: KV()("ChatMessages", {
                HideScrollbar: !EV && !gV,
                NoScrolling: !(0, kF.isMobile)() && rV,
                LinesLimited: fV && GV && !gV
              }),
              children: (0, XV.jsx)(dF.c, {
                messages: cV,
                reportedPlayers: aV,
                linesLimited: fV && GV
              })
            }), (GV || FV) && !yV && !gV && !LV && (0, XV.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, XV.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": VV("general:chat"),
                ...(0, MF.i)(hV, "pointerup"),
                children: (0, XV.jsx)(JV.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), GV && !fV && (0, XV.jsx)(tF, {})]
            }), (0, XV.jsxs)("div", {
              ref: sV,
              className: "ChatInputWrapper",
              style: {
                display: "" + (gV ? "flex" : "none")
              },
              children: [BV && (0, XV.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: BV.elementBgColor
                },
                onClick: VV => {
                  IF.e.selectNextChannel(), xV.current.focus()
                },
                children: (0, XV.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, XV.jsx)(dV.c, {
                    text: BV.elementContent
                  })
                })
              }), BV && RV && (0, XV.jsx)(CF, {}), (0, XV.jsx)("input", {
                className: "ChatInput",
                maxLength: PV.yc,
                ref: xV,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": VV("general:chat"),
                placeholder: BV ? `${BV.channelName} Chat${"touchOnly"===(0,iF.b)()||RV?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const JF = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var EF = FV(4268),
      uF = FV(4277),
      rF = FV(42346),
      ZF = FV(7735);
    const WF = "AtFloatingSpot",
      vF = "--floating-stick-size";

    function SF(VV, GV, FV, kV) {
      VV.style.display = "";
      const iV = VV.offsetWidth,
        lV = VV.offsetHeight,
        fV = Math.min(Math.max((GV.left + GV.right) / 2 - iV / 2, 8), window.innerWidth - 8 - iV);
      let KV = GV.top - FV - lV;
      const yV = [...kV].sort(((VV, GV) => GV.top - VV.top));
      for (const IV of yV) fV < IV.right && fV + iV > IV.left && KV < IV.bottom && KV + lV > IV.top && (KV = IV.top - 8 - lV);
      return KV < 8 ? (VV.style.display = "none", null) : (VV.style.transform = `translate(${fV-GV.left}px, ${KV-GV.top}px)`, {
        left: fV,
        top: KV,
        right: fV + iV,
        bottom: KV + lV
      })
    }

    function PF(VV) {
      const GV = [];
      for (const FV of document.querySelectorAll(VV)) {
        const VV = FV.getBoundingClientRect();
        VV.width > 0 && "visible" === getComputedStyle(FV).visibility && GV.push(VV)
      }
      return GV
    }

    function HF(VV, GV) {
      return VV.clientX >= GV.left - 8 && VV.clientX <= GV.right + 8 && VV.clientY >= GV.top - 8 && VV.clientY <= GV.bottom + 8
    }
    var nF = FV(13027);
    const xF = 1e3;
    class sF {
      constructor(VV) {
        this.deps = VV, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(VV) {
        VV && "armed" === this.phase ? this.setPhase("ready") : VV || "ready" !== this.phase || this.setPhase("armed")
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
      hold(VV, GV) {
        this.suspended || (this.offered ? GV || this.setPhase("idle") : VV && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), xF)) : VV || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(VV) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const GV = this.phase;
        this.phase = VV, this.deps.onPhase(VV, GV)
      }
    }
    const NF = 25 * Math.PI / 180,
      zF = 45 * Math.PI / 180;
    class bF extends sF {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(VV, GV, FV) {
        this.speed = FV;
        const kV = Math.hypot(VV, GV),
          iV = kV > 0 ? Math.acos(Math.min(1, -GV / kV)) : Math.PI;
        this.hold(kV >= .8 && iV <= NF, kV >= .5 && iV <= zF)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var hF = FV(4365);

    function QF(VV) {
      return VV.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Vk = (0, lV.forwardRef)((function(VV, GV) {
      let {
        className: FV
      } = VV;
      const kV = "round" === (0, hF.gb)().hudShape;
      return (0, XV.jsx)("svg", {
        className: FV,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, XV.jsx)("rect", {
          ref: GV,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: kV ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Gk = FV(1690);

    function Fk(VV, GV) {
      const FV = (0, lV.useRef)(GV);
      FV.current = GV;
      const kV = (0, lV.useRef)(VV);
      kV.current = VV, (0, lV.useEffect)((() => {
        if (!VV) return;
        const GV = VV => {
            FV.current(VV)
          },
          kV = () => {
            "hidden" === document.visibilityState && GV({
              cause: "hidden"
            })
          },
          iV = () => {
            GV({
              cause: "blur"
            })
          };
        let lV = window.innerWidth;
        const fV = () => {
            const VV = window.innerWidth !== lV;
            lV = window.innerWidth, GV({
              cause: "resize",
              widthChanged: VV
            })
          },
          KV = (0, Gk.o)((VV => {
            let {
              keepsMovement: FV
            } = VV;
            GV({
              cause: "unlock",
              keepsMovement: FV
            })
          }));
        return document.addEventListener("visibilitychange", kV), window.addEventListener("blur", iV), window.addEventListener("resize", fV), () => {
          KV(), document.removeEventListener("visibilitychange", kV), window.removeEventListener("blur", iV), window.removeEventListener("resize", fV)
        }
      }), [VV]), (0, xV.c)("localPlayerAliveSet", (() => {
        kV.current && FV.current({
          cause: "aliveSet"
        })
      }))
    }

    function kk(VV, GV) {
      const FV = (0, lV.useRef)(null),
        kV = (0, lV.useRef)(GV);
      return kV.current = GV, (0, lV.useEffect)((() => {
        if (!VV) return;
        const {
          create: GV,
          elementRef: iV,
          ringRef: lV,
          classPrefix: fV
        } = kV.current, KV = {
          charging: `${fV}Charging`,
          armed: `${fV}Armed`,
          ready: `${fV}Ready`,
          locked: `${fV}Locked`
        };
        let yV = null;
        const IV = GV({
          onPhase: (VV, GV) => {
            const FV = iV.current;
            if (null !== FV) {
              for (const [GV, kV] of Object.entries(KV)) FV.classList.toggle(kV, GV === VV);
              if ("charging" === VV) yV = QF(lV.current);
              else if ("idle" === VV) {
                var fV;
                null === (fV = yV) || void 0 === fV || fV.cancel(), yV = null
              }
              var IV, dV;
              if ("armed" === VV && "charging" === GV && kV.current.onArmed(), "ready" === VV && nF.d.play("lockReady"), "locked" === VV) nF.d.play("lockLocked"), null === (IV = (dV = kV.current).onLocked) || void 0 === IV || IV.call(dV);
              "locked" === GV && kV.current.onUnlocked()
            }
          }
        });
        return FV.current = IV, () => {
          IV.cancel(), FV.current = null
        }
      }), [VV]), Fk(VV, (VV => {
        const GV = FV.current;
        if (null === GV) return;
        const {
          keptBehindMovementPanels: iV,
          resizeEnds: lV
        } = kV.current;
        "unlock" === VV.cause && VV.keepsMovement && iV || "resize" === VV.cause && !(lV && VV.widthChanged) ? GV.suspendArming() : GV.suspend()
      })), FV
    }
    const ik = "data-joystick-tap";

    function lk(VV) {
      var GV, FV;
      const kV = null === (GV = (FV = VV).closest) || void 0 === GV ? void 0 : GV.call(FV, `[${ik}]`);
      return kV instanceof HTMLElement ? kV : null
    }
    class fk {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var VV, GV;
        return null !== (VV = null === (GV = this.tap) || void 0 === GV ? void 0 : GV.id) && void 0 !== VV ? VV : null
      }
      land(VV, GV) {
        null === this.tap && (this.tap = {
          key: VV,
          id: GV.identifier,
          x: GV.clientX,
          y: GV.clientY
        }, (0, qG.i)(VV, !0))
      }
      slidFrom(VV) {
        const GV = this.tap,
          FV = GV ? VV.find((VV => VV.identifier === GV.id)) : void 0;
        return !FV || Math.hypot(FV.clientX - GV.x, FV.clientY - GV.y) <= 12 ? null : (this.end(!1), {
          identifier: GV.id,
          clientX: GV.x,
          clientY: GV.y
        })
      }
      end(VV) {
        const GV = this.tap;
        GV && (this.tap = null, (0, qG.i)(GV.key, !1), VV && GV.key.click())
      }
    }
    var Kk = FV(4450);

    function yk(VV, GV, FV) {
      const kV = function(VV, GV, FV) {
        const kV = FV.map((FV => ({
            left: Math.max(0, FV.left),
            top: Math.max(0, FV.top),
            right: Math.min(VV, FV.right),
            bottom: Math.min(GV, FV.bottom)
          }))).filter((VV => VV.right > VV.left && VV.bottom > VV.top)),
          iV = [...new Set([0, GV, ...kV.flatMap((VV => [VV.top, VV.bottom]))])].sort(((VV, GV) => VV - GV)),
          lV = [];
        for (let fV = 0; fV < iV.length - 1; fV++) {
          const GV = iV[fV],
            FV = iV[fV + 1],
            KV = kV.filter((VV => VV.top <= GV && VV.bottom >= FV)).map((VV => [VV.left, VV.right])).sort(((VV, GV) => VV[0] - GV[0]));
          let yV = 0;
          for (const [VV, kV] of KV) VV > yV && lV.push({
            left: yV,
            top: GV,
            right: VV,
            bottom: FV
          }), yV = Math.max(yV, kV);
          yV < VV && lV.push({
            left: yV,
            top: GV,
            right: VV,
            bottom: FV
          })
        }
        return lV
      }(VV, GV, FV);
      if (0 === kV.length) return 'path("M0 0Z")';
      if (1 === kV.length && 0 === kV[0].left && 0 === kV[0].top && kV[0].right === VV && kV[0].bottom === GV) return "";
      const iV = VV => Math.round(10 * VV) / 10;
      return `path("${kV.map((VV=>`M${iV(VV.left)} ${iV(VV.top)}H${iV(VV.right)}V${iV(VV.bottom)}H${iV(VV.left)}Z`)).join("")}")`
    }

    function Ik(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const iV = [],
        lV = 2 * FV / kV;
      for (let fV = 0; fV < kV; fV++) {
        const kV = GV - FV + fV * lV,
          KV = kV + lV,
          yV = Math.min(Math.max(GV, kV), KV) - GV,
          IV = Math.sqrt(Math.max(0, FV * FV - yV * yV));
        iV.push({
          left: VV - IV,
          top: kV,
          right: VV + IV,
          bottom: KV
        })
      }
      return iV
    }
    var dk = FV(13043);

    function Xk(VV) {
      const GV = VV.getBoundingClientRect(),
        FV = {
          left: GV.left,
          top: GV.top,
          right: GV.right,
          bottom: GV.bottom
        },
        kV = (0, rF.i)(VV);
      if (kV.whole) return [FV];
      const iV = function(VV) {
          const GV = VV.right - VV.left,
            FV = VV.bottom - VV.top,
            kV = Math.min(GV, FV) / 2,
            iV = (VV.left + VV.right) / 2,
            lV = (VV.top + VV.bottom) / 2;
          return GV >= FV ? [{
            left: VV.left + kV,
            top: VV.top,
            right: VV.right - kV,
            bottom: VV.bottom
          }, ...Ik(VV.left + kV, lV, kV), ...Ik(VV.right - kV, lV, kV)] : [{
            left: VV.left,
            top: VV.top + kV,
            right: VV.right,
            bottom: VV.bottom - kV
          }, ...Ik(iV, VV.top + kV, kV), ...Ik(iV, VV.bottom - kV, kV)]
        }(FV),
        lV = kV.keyBox;
      if (lV) {
        const VV = (FV.left + FV.right) / 2,
          GV = (FV.top + FV.bottom) / 2;
        iV.push({
          left: VV - lV.width / 2,
          top: GV - lV.height / 2,
          right: VV + lV.width / 2,
          bottom: GV + lV.height / 2
        })
      }
      return iV
    }

    function Mk(VV) {
      const GV = VV.getBoundingClientRect();
      return 0 === GV.width && 0 === GV.height || "visible" !== getComputedStyle(VV).visibility ? [] : [(0, dk.q)(GV, 44)]
    }

    function Lk(VV, GV) {
      (0, lV.useEffect)((() => {
        const FV = VV.current;
        if (!GV || !FV) return;
        const kV = () => {
          const VV = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            GV = VV.find((VV => VV.classList.contains("TouchInteractHit")));
          GV !== iV && (iV && lV.unobserve(iV), iV = GV, GV && lV.observe(GV));
          const kV = Array.from(document.querySelectorAll(RG.e)),
            fV = [...VV.flatMap((VV => Xk(VV))), ...kV.flatMap(Mk)],
            KV = function(VV, GV) {
              const FV = GV.map((GV => ({
                left: GV.left - VV.left,
                top: GV.top - VV.top,
                right: GV.right - VV.left,
                bottom: GV.bottom - VV.top
              })));
              return yk(Math.ceil(VV.width), Math.ceil(VV.height), FV)
            }(FV.getBoundingClientRect(), fV);
          FV.style.clipPath !== KV && (FV.style.clipPath = KV)
        };
        let iV;
        const lV = new ResizeObserver((() => {
          kV()
        }));
        kV(), lV.observe(FV);
        const fV = FV.closest(".InGameUi"),
          KV = new MutationObserver(kV);
        fV && KV.observe(fV, {
          attributes: !0,
          attributeFilter: ["class", XF.h]
        });
        const yV = [(0, LV.m)(LG.c, kV), (0, LV.m)(RG.w, kV), (0, LV.m)(RG.i, kV)];
        return () => {
          lV.disconnect(), KV.disconnect();
          for (const VV of yV) VV();
          FV.style.clipPath = ""
        }
      }), [VV, GV])
    }
    var jk = FV(6912);

    function Rk(VV) {
      let {
        onMove: GV,
        mode: FV,
        speedCurve: kV,
        autorun: iV = !1,
        keys: fV
      } = VV;
      const KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null),
        IV = (0, lV.useRef)(null),
        dV = (0, lV.useRef)(null),
        MV = (0, lV.useRef)(null),
        RV = (0, lV.useRef)(null),
        eV = (0, lV.useRef)(new fk).current,
        gV = (0, lV.useRef)(null),
        YV = (0, lV.useRef)(null),
        oV = (0, lV.useRef)(null),
        OV = (0, lV.useRef)(!1),
        qV = (0, lV.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: AV
        } = (0, tV.D)(),
        TV = (0, jk.m)(FV),
        cV = (0, wV.l)(["notchSize"]).notchSize,
        pV = cV.left,
        aV = (0, lV.useRef)(16),
        BV = (0, Kk.c)(),
        [mV, DV, CV] = "pinned" === FV ? (0, hF.j)("joystick") : (0, hF.A)(BV.hudElements, "joystick"),
        UV = "pinned" === FV ? null : BV.hudSafe,
        EV = Math.max(jk.j, jk.l * CV);
      Lk(yV, "pinned" !== FV);
      const uV = function(VV, GV, FV, kV, iV) {
        const fV = (0, lV.useRef)(null),
          KV = () => {
            clearInterval(fV.current), fV.current = null
          },
          yV = kk(VV, {
            create: VV => new bF(VV),
            elementRef: GV,
            ringRef: FV,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: iV,
            onLocked: () => {
              fV.current = setInterval((() => {
                jV.gameBridge.lookup("dropAhead", null) && (nF.d.play("autorunLedgeStop"), yV.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              KV(), kV()
            }
          });
        return (0, lV.useEffect)((() => KV), []), yV
      }(iV, IV, gV, (() => {
        xV(), nV()
      }), (() => {
        rV(), null === oV.current && uV.current.suspend()
      }));

      function rV() {
        const VV = IV.current.getBoundingClientRect();
        oV.current = SF(YV.current, VV, 80, PF(`.TouchInventoryKey, .TouchSprintKey, ${RG.e}`)), OV.current = null !== oV.current && HF(qV.current, oV.current)
      }

      function ZV() {
        const {
          innerWidth: VV,
          innerHeight: GV
        } = window, FV = (0, RG.M)(UV, VV, GV, (0, RG.P)(cV, VV, GV), aV.current);
        return {
          left: FV[3],
          bottom: FV[2]
        }
      }

      function WV() {
        const {
          innerWidth: VV,
          innerHeight: GV
        } = window, FV = ZV(), kV = pV * VV / 100 + FV.left, iV = KV.current.offsetHeight || GV, lV = ((0, oG.j)(VV, GV) ? jk.h : jk.f) + FV.bottom;
        return {
          x: Math.min(VV - EV, Math.max(EV, kV + jk.i + mV * VV)),
          y: Math.min(iV - EV, Math.max(EV, iV - lV + DV * iV))
        }
      }

      function vV(VV) {
        IV.current.style.transform = `translate(${VV.x-EV}px, ${VV.y-EV}px)`
      }

      function SV(VV) {
        const GV = IV.current;
        GV.classList.add("Resting"), GV.classList.remove("AutorunHome"), GV.classList.toggle("Returning", VV), GV.style.display = "fixed_hidden" === FV ? "none" : "block", vV(WV())
      }

      function PV() {
        var VV;
        if (null !== (VV = uV.current) && void 0 !== VV && VV.locked) {
          const VV = IV.current;
          VV.classList.remove("Resting", "Returning"), VV.classList.add("AutorunHome"), VV.style.display = "block", vV(WV())
        } else SV(!1)
      }
      const HV = (0, lV.useRef)({
        rehomeFixed: PV,
        release: sV
      });

      function nV() {
        TV ? SV("fixed_shown" === FV) : "floating" === FV && (IV.current.style.display = "none"), GV({
          x: 0,
          y: 0
        })
      }

      function xV() {
        RV.current = null, MV.current = null, IV.current.classList.remove("Held"), dV.current.style.transform = "translate(-50%, -50%)"
      }

      function sV(VV) {
        xV();
        const FV = uV.current;
        VV && null !== FV && void 0 !== FV && FV.lift() ? GV({
          x: 0,
          y: -FV.lockedSpeed
        }) : (null === FV || void 0 === FV || FV.cancel(), nV())
      }

      function NV(VV) {
        var GV;
        if (null === (GV = uV.current) || void 0 === GV || GV.startTouch(), IV.current.classList.add("Held"), IV.current.classList.remove(WF), "pinned" === FV) {
          const VV = IV.current.getBoundingClientRect();
          MV.current = {
            x: VV.left + VV.width / 2,
            y: VV.top + VV.height / 2
          }
        } else {
          MV.current = {
            x: VV.clientX,
            y: VV.clientY
          }, IV.current.classList.remove("Resting", "Returning", "AutorunHome"), IV.current.style.display = "block";
          const GV = KV.current.getBoundingClientRect();
          vV({
            x: VV.clientX - GV.left,
            y: VV.clientY - GV.top
          }), iV && (qV.current = {
            clientX: VV.clientX,
            clientY: VV.clientY
          }, rV())
        }
      }

      function zV(VV) {
        const FV = eV.slidFrom(Array.from(VV.touches));
        FV && null === RV.current && (RV.current = FV.identifier, NV(FV));
        const iV = Array.from(VV.touches).find((VV => VV.identifier === RV.current));
        if (null === MV.current || null === RV.current || (0, XG.E)(iV)) return;
        const lV = uV.current,
          fV = iV.clientX - MV.current.x,
          KV = iV.clientY - MV.current.y,
          yV = Math.hypot(fV, KV),
          IV = yV > 0 ? Math.min(1, EV / yV) : 0,
          XV = fV * IV,
          LV = KV * IV,
          jV = Math.hypot(XV, LV) / EV,
          gV = kV && jV > 0 ? kV(jV) / jV : 1;
        dV.current.style.transform = `translate(calc(-50% + ${XV}px), calc(-50% + ${LV}px))`;
        const YV = XV / EV,
          wV = LV / EV;
        if (GV({
            x: YV * gV,
            y: wV * gV
          }), null !== lV && null !== oV.current) {
          lV.move(YV, wV, jV * gV), qV.current = {
            clientX: iV.clientX,
            clientY: iV.clientY
          };
          const VV = OV.current;
          OV.current = HF(iV, oV.current), OV.current !== VV && lV.target(OV.current)
        }
      }
      return HV.current = {
          rehomeFixed: PV,
          release: sV
        }, (0, lV.useLayoutEffect)((() => {
          if (!TV) return;
          const VV = () => {
            aV.current = (0, RG.R)(document)
          };
          VV(), null === RV.current && HV.current.rehomeFixed();
          const GV = () => {
              VV(), null === RV.current && HV.current.rehomeFixed()
            },
            FV = new ResizeObserver(GV);
          FV.observe(KV.current);
          const kV = (0, LV.m)(RG.i, GV),
            iV = IV.current;
          return () => {
            FV.disconnect(), kV(), iV.classList.remove("Resting", "Returning", "AutorunHome"), null === RV.current && (iV.style.display = "", iV.style.transform = "")
          }
        }), [TV, FV, cV, mV, DV, EV, UV]),
        function(VV, GV, FV) {
          (0, lV.useLayoutEffect)((() => {
            const kV = VV.current;
            if (kV.classList.toggle(WF, "floating" === GV && "" === kV.style.display), "floating" !== GV) return;
            const iV = document.documentElement.style;
            return iV.setProperty(vF, 2 * FV + "px"), () => {
              iV.removeProperty(vF)
            }
          }), [VV, GV, FV])
        }(IV, FV, EV), (0, lV.useEffect)((() => {
          const VV = (VV, GV) => void 0 === GV || null === GV || Array.from(VV.touches).some((VV => VV.identifier === GV)) ? null : {
              lifted: "touchend" === VV.type && Array.from(VV.changedTouches).some((VV => VV.identifier === GV))
            },
            GV = GV => {
              const FV = VV(GV, RV.current);
              FV && HV.current.release(FV.lifted);
              const kV = VV(GV, eV.touchId);
              kV && eV.end(kV.lifted)
            },
            FV = () => {
              null !== RV.current && HV.current.release(!1), eV.end(!1)
            },
            kV = () => {
              "hidden" === document.visibilityState && FV()
            };
          document.addEventListener("touchstart", GV, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", GV, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", GV, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", GV, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", FV), document.addEventListener("visibilitychange", kV);
          const iV = (0, Gk.o)((VV => {
            let {
              keepsMovement: GV
            } = VV;
            GV || FV()
          }));
          return () => {
            iV(), document.removeEventListener("touchstart", GV, {
              capture: !0
            }), document.removeEventListener("touchmove", GV, {
              capture: !0
            }), document.removeEventListener("touchend", GV, {
              capture: !0
            }), document.removeEventListener("touchcancel", GV, {
              capture: !0
            }), window.removeEventListener("blur", FV), document.removeEventListener("visibilitychange", kV)
          }
        }), []), (0, lV.useEffect)((() => {
          const VV = KV.current,
            GV = VV => {
              VV.preventDefault()
            };
          return VV.addEventListener("touchstart", GV, {
            passive: !1
          }), () => {
            VV.removeEventListener("touchstart", GV)
          }
        }), []), (0, XV.jsxs)("div", {
          ref: KV,
          className: "JoystickZone",
          style: TV && (mV > 0 || CV > 1 || ZV().left > 0) ? {
            width: `max(35vw, calc(${pV+100*mV}vw + ${ZV().left+jk.i+EV+24}px))`
          } : void 0,
          onTouchStart: function(VV) {
            const GV = Array.from(VV.changedTouches).filter((VV => {
              var GV;
              return null === (GV = KV.current) || void 0 === GV ? void 0 : GV.contains(VV.target)
            }));
            for (const kV of GV) {
              const VV = lk(kV.target);
              VV && eV.land(VV, kV)
            }
            const FV = GV.find((VV => null === lk(VV.target)));
            FV && null === RV.current && (RV.current = FV.identifier, NV(FV), zV(VV))
          },
          onTouchMove: zV,
          children: [(0, XV.jsx)("div", {
            ref: yV,
            className: "JoystickTouchLayer"
          }), (0, XV.jsxs)("div", {
            ref: IV,
            className: "Joystick",
            style: {
              width: 2 * EV + "px",
              height: 2 * EV + "px",
              transform: "pinned" === FV ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, XV.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * EV + "px",
                height: 2 * EV + "px"
              }
            }), iV && (0, XV.jsxs)(XV.Fragment, {
              children: [(0, XV.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, XV.jsx)("circle", {
                  ref: gV,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, XV.jsxs)("div", {
                ref: YV,
                className: "AutorunTarget",
                children: [(0, XV.jsx)(JV.e, {
                  name: "lock"
                }), AV("settingsMenu:autoRun")]
              })]
            }), (0, XV.jsx)("div", {
              ref: dV,
              className: "JoystickKnob",
              style: {
                width: `${EV}px`,
                height: `${EV}px`
              }
            })]
          }), fV]
        })
    }
    const ek = .35,
      gk = .22;

    function Yk(VV) {
      if (VV < .1) return 0;
      if (VV < ek) {
        const GV = (VV - .1) / (ek - .1);
        return .06 + .16 * GV * GV
      }
      return VV < .85 ? gk + .78 * (VV - ek) / .5 : 1
    }
    var wk = FV(42351);
    class Ok extends sF {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(VV, GV) {
        this.start = {
          x: VV,
          y: GV
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(VV, GV, FV) {
        const kV = Math.hypot(VV - this.start.x, GV - this.start.y) <= 12;
        this.moved ||= !kV;
        const iV = null !== FV && GV < this.start.y - 12 && HF({
          clientX: VV,
          clientY: GV
        }, FV);
        this.hold(!this.moved, kV || iV)
      }
    }
    var tk = FV(42356);

    function qk(VV, GV) {
      return null === GV ? null : LF(VV.nativeEvent.changedTouches, GV.id)
    }

    function Ak(VV) {
      let {
        lockable: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), kV = (0, lV.useRef)(!1);
      (0, wk.o)(EF.t.Jump, kV);
      const iV = (0, lV.useRef)(null),
        fV = (0, lV.useRef)(null),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null),
        IV = (0, lV.useRef)(null),
        dV = (0, lV.useRef)(null),
        MV = (0, lV.useRef)(!1),
        LV = (VV, GV) => {
          kV.current = VV, (0, uF.y)(EF.t.Jump, VV, GV)
        },
        jV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          kV.current && (iV.current && (0, qG.i)(iV.current, !1), LV(!1, VV))
        },
        RV = kk(GV, {
          create: VV => new Ok(VV),
          elementRef: iV,
          ringRef: fV,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const VV = iV.current.getBoundingClientRect(),
              GV = KV.current.parentElement,
              FV = GV.getBoundingClientRect(),
              kV = {
                left: FV.left + GV.clientLeft,
                top: FV.top + GV.clientTop,
                right: FV.right - GV.clientLeft,
                bottom: FV.bottom - GV.clientTop
              };
            if (IV.current = SF(KV.current, kV, 16, PF(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${RG.e}`)), null === IV.current) return void RV.current.suspend();
            const lV = IV.current;
            dV.current = {
              left: Math.min(VV.left, lV.left),
              top: lV.top,
              right: Math.max(VV.right, lV.right),
              bottom: VV.bottom
            }, MV.current = null !== yV.current && HF({
              clientX: yV.current.x,
              clientY: yV.current.y
            }, lV)
          },
          onUnlocked: () => {
            null === yV.current && jV()
          }
        }),
        eV = VV => {
          var GV;
          yV.current = null, null === (GV = RV.current) || void 0 === GV || GV.cancel(), jV(VV)
        },
        gV = (0, tk.c)((() => {
          eV()
        })),
        YV = VV => {
          const GV = yV.current;
          var FV;
          return null === GV ? null !== (FV = RV.current) && void 0 !== FV && FV.locked ? null : "lifted" : qk(VV, GV) ? "lifted" : jF(VV.nativeEvent.touches, GV.id) ? null : "dropped"
        };
      return (0, XV.jsxs)(wk.d, {
        ref: iV,
        slot: wk.e.Jump,
        className: "JumpKey",
        onTouchStart: VV => {
          gV.onTouchStart(VV), (0, qG.i)(VV.currentTarget, !0), null === yV.current || jF(VV.nativeEvent.touches, yV.current.id) || eV();
          const GV = VV.changedTouches[0];
          var FV;
          null === yV.current && GV && (yV.current = {
            id: GV.identifier,
            x: GV.clientX,
            y: GV.clientY
          }, null === (FV = RV.current) || void 0 === FV || FV.press(GV.clientX, GV.clientY));
          kV.current || LV(!0, VV.nativeEvent)
        },
        onTouchMove: VV => {
          const GV = yV.current,
            FV = qk(VV, GV);
          if (!FV) return;
          const kV = RV.current;
          if (null === kV || void 0 === kV || kV.move(FV.clientX, FV.clientY, dV.current), null !== kV && void 0 !== kV && kV.offered) {
            const VV = HF(FV, IV.current);
            VV !== MV.current && (MV.current = VV, kV.target(VV))
          }
          GV.x = FV.clientX, GV.y = FV.clientY
        },
        onTouchEnd: VV => {
          var GV;
          gV.onTouchEnd(VV);
          const FV = YV(VV);
          null !== FV && ("dropped" !== FV ? (yV.current = null, null !== (GV = RV.current) && void 0 !== GV && GV.lift() ? (0, qG.i)(VV.currentTarget, !1) : jV(VV.nativeEvent)) : eV(VV.nativeEvent))
        },
        onTouchCancel: VV => {
          gV.onTouchCancel(VV), null !== YV(VV) && eV(VV.nativeEvent)
        },
        children: [(0, XV.jsx)(JV.e, {
          name: "arrow-up-from-line"
        }), GV && (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, XV.jsx)(JV.e, {
              name: "lock"
            })
          }), (0, XV.jsx)(Vk, {
            ref: fV,
            className: "JumpLockRing"
          }), (0, XV.jsxs)("div", {
            ref: KV,
            className: "JumpLockTarget",
            children: [(0, XV.jsx)(JV.e, {
              name: "lock"
            }), FV("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Tk = FV(2334);

    function ck(VV) {
      let {
        hidden: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), kV = (0, oV.l)("useInventory"), iV = (0, lV.useRef)(null), fV = (0, lV.useRef)(null), KV = (0, lV.useRef)(null), yV = () => {
        var VV;
        const GV = KV.current;
        null !== GV && (KV.current = null, clearTimeout(GV.timer), GV.ring.cancel(), GV.stopWatching(), null === (VV = iV.current) || void 0 === VV || VV.classList.remove("DropKeyCharging"))
      }, IV = () => {
        yV(), iV.current && (0, qG.i)(iV.current, !1)
      }, dV = VV => {
        null !== KV.current && KV.current.pointerId !== VV.pointerId || IV()
      };
      (0, xV.c)("hotbarSlotRequested", yV), (0, xV.c)("hotbarScrolled", yV);
      const MV = !1 !== kV;
      Fk(MV, IV), (0, lV.useEffect)((() => {
        !GV && MV || IV()
      }), [GV, MV]), (0, lV.useEffect)((() => yV), []);
      const LV = (0, tk.c)(IV, {
        pressesOnPointerDown: !0
      });
      return MV ? (0, XV.jsxs)(wk.d, {
        ref: iV,
        slot: wk.e.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": FV("touchKeys:drop"),
        ...LV,
        onPointerDown: VV => {
          (0, qG.i)(VV.currentTarget, !0), "touch" !== VV.pointerType && (0, Tk.c)(VV.currentTarget, VV.pointerId), yV();
          const GV = VV.nativeEvent;
          if (!(0, uF.i)(EF.t.Drop, GV)) return;
          VV.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: FV
          } = GV, kV = VV => {
            VV.pointerId !== FV && IV()
          };
          window.addEventListener("pointerdown", kV, {
            capture: !0
          });
          let iV = () => {};
          if (null === jV.gameBridge.untilState("hotbar")) {
            const VV = jV.gameBridge.latest("hotbar").selectedSlot;
            iV = jV.gameBridge.subscribe("hotbar", (GV => {
              GV.selectedSlot !== VV && IV()
            }))
          }
          const {
            isTrusted: lV
          } = GV;
          KV.current = {
            pointerId: FV,
            ring: QF(fV.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", kV, {
                capture: !0
              }), iV()
            },
            timer: setTimeout((() => {
              yV(), (0, uF.i)(EF.t.DropStack, {
                isTrusted: lV,
                timeStamp: performance.now()
              }) && nF.d.play("lockLocked")
            }), xF)
          }
        },
        onPointerUp: dV,
        onPointerCancel: dV,
        onPointerMove: VV => {
          null !== KV.current && (KV.current.pointerId !== VV.pointerId || HF(VV, VV.currentTarget.getBoundingClientRect()) || IV())
        },
        children: [(0, XV.jsx)(JV.e, {
          name: "hand-holding-box"
        }), (0, XV.jsx)(Vk, {
          ref: fV,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var pk = FV(13022);

    function ak(VV) {
      let {
        atHome: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), kV = (0, pk.n)((0, oV.l)("runningSpeed"), (0, oV.l)("walkingSpeed")), iV = (0, hF.r)((0, Kk.c)().hudElements, "sprint"), fV = (0, IV.f)(pk.d, (0, pk.g)()), yV = (0, BG.e)();
      return (0, lV.useEffect)((() => {
        kV && !iV || (0, pk.j)(!0)
      }), [kV, iV]), (0, lV.useEffect)((() => () => {
        (0, pk.j)(!0)
      }), []), !kV || yV ? null : (0, XV.jsx)("div", {
        className: KV()("TouchSprintHit", {
          AtHome: GV
        }),
        role: "switch",
        "aria-checked": fV,
        "aria-label": FV("touchKeys:sprint"),
        [ik]: "",
        onClick: () => {
          (0, pk.j)(!(0, pk.g)())
        },
        children: (0, XV.jsx)("div", {
          className: KV()("TouchKey TouchSprintKey", {
            Lit: fV
          }),
          children: (0, XV.jsx)(JV.e, {
            name: fV ? "person-running" : "person-walking"
          })
        })
      })
    }
    const Bk = new WeakMap;
    class mk {
      constructor(VV) {
        this.zones = VV, this.followed = new Map, this.onStart = VV => {
          if (this.releaseMissing(VV.touches), VV.target instanceof HTMLCanvasElement)
            for (let FV = 0; FV < VV.changedTouches.length; FV++) {
              var GV;
              const {
                identifier: kV,
                clientX: iV,
                clientY: lV
              } = VV.changedTouches[FV];
              this.release(kV);
              const fV = this.zones.hitZone(iV, lV);
              if (!fV) continue;
              const {
                key: KV
              } = fV;
              null === (GV = Bk.get(KV)) || void 0 === GV || GV.cancel();
              const yV = {
                hit: fV.element,
                key: KV,
                x: fV.x,
                y: fV.y,
                reach: .6 * fV.radius
              };
              this.followed.set(kV, yV), (0, qG.i)(fV.element, !0), Dk(yV, iV, lV)
            }
        }, this.onMove = VV => {
          this.releaseMissing(VV.touches);
          for (let GV = 0; GV < VV.changedTouches.length; GV++) {
            const {
              identifier: FV,
              clientX: kV,
              clientY: iV
            } = VV.changedTouches[GV], lV = this.followed.get(FV);
            lV && Dk(lV, kV, iV)
          }
        }, this.onEnd = VV => {
          for (let GV = 0; GV < VV.changedTouches.length; GV++) this.release(VV.changedTouches[GV].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const VV = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, VV), document.addEventListener("touchmove", this.onMove, VV), document.addEventListener("touchend", this.onEnd, VV), document.addEventListener("touchcancel", this.onEnd, VV), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(VV) {
        for (const GV of [...this.followed.keys()]) jF(VV, GV) || this.release(GV)
      }
      releaseAll() {
        for (const VV of [...this.followed.keys()]) this.release(VV)
      }
      release(VV) {
        const GV = this.followed.get(VV);
        if (!GV) return;
        this.followed.delete(VV);
        for (const iV of this.followed.values())
          if (iV.key === GV.key) return;
        (0, qG.i)(GV.hit, !1);
        const {
          key: FV
        } = GV, kV = FV.style.translate;
        FV.style.translate = "", kV && Bk.set(FV, FV.animate({
          translate: [kV, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Dk(VV, GV, FV) {
      let {
        key: kV,
        x: iV,
        y: lV,
        reach: fV
      } = VV;
      const KV = GV - iV,
        yV = FV - lV,
        IV = Math.min(1, fV / (Math.hypot(KV, yV) || 1));
      kV.style.translate = `${KV*IV}px ${yV*IV}px`
    }
    var Ck = FV(1863);
    const Uk = "threeFingerHintShown",
      Jk = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Ek = 0,
      uk = !1;

    function rk() {
      const VV = new Set;
      let GV = -1 / 0,
        FV = -1 / 0,
        kV = null,
        lV = 0;
      const fV = () => {
          VV.clear()
        },
        KV = fV => {
          if (fV.touches.length > 0) return;
          for (let GV = 0; GV < fV.changedTouches.length; GV++) VV.add(fV.changedTouches[GV].identifier);
          const KV = VV.size;
          if (KV < 3 || !(0, Gk.z)()) return;
          if (lV = KV, null !== kV) return;
          const yV = performance.now(),
            IV = GV >= yV - 200;
          kV = setTimeout((() => {
            if (kV = null, !(0, Gk.z)()) return;
            const VV = FV >= yV - 200 || document.hidden;
            ! function(VV, GV) {
              var FV;
              const kV = (0, kF.getOperatingSystem)();
              Ek < 5 && (Ek++, (0, iV.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === GV ? `${kV}:${VV}` : `${kV}:${VV}:${GV}`
              })), null === GV && (uk || !0 === OV.j.getItem(Uk) || (uk = !0, OV.j.setItem(Uk, !0), Ck.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (FV = Jk[kV]) && void 0 !== FV ? FV : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(lV, VV ? "hide" : IV ? "blur" : null)
          }), 500)
        },
        yV = () => {
          FV = performance.now()
        },
        IV = () => {
          GV = performance.now()
        },
        dV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", fV, dV), document.addEventListener("touchcancel", KV, dV), document.addEventListener("visibilitychange", yV), window.addEventListener("blur", IV), window.addEventListener("resize", yV), window.addEventListener("orientationchange", yV), () => {
        document.removeEventListener("touchstart", fV, dV), document.removeEventListener("touchcancel", KV, dV), document.removeEventListener("visibilitychange", yV), window.removeEventListener("blur", IV), window.removeEventListener("resize", yV), window.removeEventListener("orientationchange", yV), null !== kV && clearTimeout(kV)
      }
    }
    var Zk = FV(42365);
    const Wk = () => {
      const VV = (0, aG.n)(),
        GV = (0, zV.A)(),
        FV = (0, SV.d)();
      return VV || GV || FV
    };

    function vk(VV) {
      (0, rF.p)(VV.x, VV.y), 0 === VV.x && 0 === VV.y || LV.i.wX("stickMoved")
    }
    const Sk = (0, lV.memo)((function() {
        const VV = Wk(),
          GV = (0, BG.e)(),
          {
            joystickMode: FV,
            touchSpeedCurve: kV,
            autorun: iV
          } = (0, wV.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, lV.useEffect)((() => ((0, ZF.l)(EF.w.TouchControls, EF.w.TouchControls), () => {
          (0, ZF.l)(EF.w.TouchControls, 0), (0, rF.p)(0, 0)
        })), []), (0, lV.useEffect)(rk, []), (0, XV.jsx)("div", {
          className: KV()("TouchMovementWrapper", {
            Hidden: VV,
            UnderInventory: GV
          }),
          "data-camera-keeper": "",
          children: (0, XV.jsx)(Rk, {
            onMove: vk,
            mode: FV,
            speedCurve: kV ? Yk : void 0,
            autorun: iV,
            keys: (0, XV.jsx)(ak, {
              atHome: !(0, jk.m)(FV)
            })
          })
        })
      })),
      Pk = (0, lV.memo)((function() {
        const VV = Wk(),
          GV = (0, BG.e)(),
          FV = VV || GV,
          {
            clientEscMenuOptions: kV
          } = (0, wV.l)(["clientEscMenuOptions"]),
          iV = kV.touchActionButtons;
        (0, lV.useEffect)((() => new mk(rF.m).start()), []), (0, lV.useEffect)((() => {
          LV.i.wX(LG.c)
        }), [FV]);
        const fV = (0, lV.useRef)(null),
          yV = (0, wG.j)(iV, fV);
        return (0, XV.jsxs)("div", {
          ref: fV,
          className: KV()("TouchComponentsButtons", {
            Hidden: FV
          }),
          "data-camera-keeper": "",
          children: [(0, XV.jsx)(Ak, {
            lockable: kV.jumpLock && !FV
          }), (0, XV.jsx)(Fi, {
            hidden: FV,
            actionButtons: iV,
            contextSlots: yV
          }), (0, XV.jsx)(Hk, {}), (0, XV.jsx)(nk, {}), (0, XV.jsx)(ck, {
            hidden: FV
          })]
        })
      }));

    function Hk() {
      const VV = (0, oV.l)("canCrouch"),
        GV = (0, xV.i)("crouching"),
        {
          keyRef: FV,
          handlers: kV
        } = (0, wk.l)(EF.t.Crouch, !1 !== VV),
        iV = (0, Zk.e)();
      return !1 === VV ? null : (0, XV.jsx)(wk.d, {
        ref: FV,
        slot: wk.e.Crouch,
        className: KV()("CrouchKey", {
          CrouchKeyHinted: iV
        }),
        lit: GV,
        ...kV,
        children: (0, XV.jsx)(JV.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function nk() {
      const {
        t: VV
      } = (0, tV.D)(), GV = (0, oV.l)("canUseZoomKey"), {
        keyRef: FV,
        handlers: kV
      } = (0, wk.l)(EF.t.Zoom, !1 !== GV);
      return !1 === GV ? null : (0, XV.jsx)(wk.d, {
        ref: FV,
        slot: wk.e.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": VV("touchKeys:zoom"),
        ...kV,
        children: (0, XV.jsx)(JV.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const xk = [{
        icon: "arrows-rotate"
      }],
      sk = [{
        icon: "Arrow"
      }],
      Nk = [{
        icon: "crosshairs"
      }],
      zk = [{
        icon: "swords"
      }],
      bk = [{
        icon: "hand-back-point-up"
      }],
      hk = [{
        icon: "Firecracker"
      }];

    function Qk(VV, GV, FV, kV) {
      return {
        id: JSON.stringify(GV),
        render: iV => (0, XV.jsx)(ki, {
          code: VV,
          slot: iV,
          icon: GV,
          label: kV,
          hidden: FV
        })
      }
    }

    function Vi(VV, GV) {
      return {
        id: "fly",
        render: FV => (0, XV.jsx)(Gi, {
          slot: FV,
          flying: VV,
          label: GV
        })
      }
    }

    function Gi(VV) {
      let {
        slot: GV,
        flying: FV,
        label: kV
      } = VV;
      return (0, XV.jsx)(wk.d, {
        slot: GV,
        className: "FlyKey",
        lit: FV,
        label: kV,
        ...(0, wk.k)(((VV, GV) => {
          (0, uF.y)(EF.t.Fly, VV, GV)
        })),
        children: (0, XV.jsx)(JV.e, {
          name: "feather-pointed"
        })
      })
    }

    function Fi(VV) {
      var GV, FV, kV, iV, lV, fV;
      let {
        hidden: KV,
        actionButtons: yV,
        contextSlots: IV
      } = VV;
      const {
        t: dV
      } = (0, tV.D)(), {
        gun: MV,
        aimable: LV,
        chargeName: jV,
        dashName: RV
      } = (0, xV.i)("heldItemAim"), eV = (0, xV.i)("gliderBoostFuel"), {
        canFly: gV,
        flying: YV
      } = (0, xV.i)("flight"), wV = (0, oV.l)("touchscreenActionButton"), OV = (0, hF.r)((0, Kk.c)().hudElements, "extra"), qV = MV ? xk : wV, AV = LV ? {
        icon: sk,
        label: dV("touchKeys:aim")
      } : null, TV = null !== jV ? {
        icon: [{
          icon: jV
        }]
      } : null, cV = null !== RV ? {
        icon: [{
          icon: RV
        }],
        label: dV("touchKeys:dash"),
        zone: rF.e.Use
      } : null, pV = MV && AV ? {
        icon: zk,
        label: dV("touchKeys:fire")
      } : null, aV = null !== (GV = null !== (FV = null !== pV && void 0 !== pV ? pV : AV) && void 0 !== FV ? FV : TV) && void 0 !== GV ? GV : cV, BV = null !== (kV = null === (iV = null !== (lV = null !== TV && void 0 !== TV ? TV : AV) && void 0 !== lV ? lV : cV) || void 0 === iV ? void 0 : iV.icon) && void 0 !== kV ? kV : bk, mV = [!yV && aV ? Qk(null !== (fV = aV.zone) && void 0 !== fV ? fV : rF.e.Action2, aV.icon, KV, aV.label) : null, MV ? Qk(rF.e.Action3, Nk, KV, dV("touchKeys:scope")) : null, gV ? Vi(YV, dV("touchKeys:fly")) : null];
      return (0, XV.jsxs)(XV.Fragment, {
        children: [qV && (0, XV.jsx)(ki, {
          code: rF.e.Action1,
          slot: wk.e.Game,
          icon: qV,
          label: MV ? dV("touchKeys:reload") : void 0,
          hidden: KV
        }, JSON.stringify(qV)), yV && (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)(ki, {
            code: rF.e.Attack,
            slot: wk.e.Attack,
            icon: zk,
            name: dV("touchKeys:attack"),
            hidden: KV
          }), (!MV || OV) && (0, XV.jsx)(ki, {
            code: rF.e.Use,
            slot: wk.e.Use,
            icon: BV,
            name: dV("touchKeys:use"),
            hidden: KV
          })]
        }), (0, wk.g)(mV, IV), eV > 0 && (0, XV.jsx)(ki, {
          code: rF.e.Boost,
          slot: wk.e.Context,
          className: "BoostKey",
          icon: hk,
          label: dV("touchKeys:boost", {
            fuel: eV > 99 ? "99+" : eV
          }),
          hidden: KV
        })]
      })
    }

    function ki(VV) {
      let {
        code: GV,
        slot: FV,
        icon: kV,
        label: iV,
        name: lV,
        hidden: fV,
        className: yV
      } = VV;
      const IV = (0, wk.p)(GV, fV);
      return (0, XV.jsx)(wk.d, {
        ref: IV,
        slot: FV,
        className: KV()("TouchActionKey", yV),
        canvasZone: !0,
        label: iV,
        role: void 0 !== lV ? "img" : void 0,
        "aria-label": lV,
        children: (0, XV.jsx)(dV.c, {
          text: kV
        })
      })
    }
    var ii = FV(4008),
      li = FV(1164),
      fi = FV(42171),
      Ki = FV(1484),
      yi = FV.n(Ki);

    function Ii(VV) {
      return "string" === typeof VV ? VV : "str" in VV && "string" === typeof VV.str ? VV.str : null
    }

    function di(VV) {
      let GV = null,
        FV = !1;
      for (let lV = 0; lV < VV.length; lV++) {
        const fV = Ii(VV[lV]);
        if (null === fV) continue;
        const KV = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(fV);
        if (null !== GV || null === KV && /\d/.test(fV)) return null;
        if (null !== KV && (FV || KV[1].includes("+"))) {
          var kV, iV;
          const VV = null !== (kV = null === (iV = KV[3]) || void 0 === iV ? void 0 : iV.length) && void 0 !== kV ? kV : 0;
          GV = {
            part: lV,
            before: KV[1],
            amount: Number(0 === VV ? KV[2] : `${KV[2]}.${KV[3]}`),
            decimals: VV
          }
        }
        FV ||= fV.includes("+")
      }
      return GV
    }

    function Xi(VV) {
      return "string" === typeof VV ? "" : {
        ...VV,
        str: ""
      }
    }

    function Mi(VV, GV) {
      const FV = di(VV),
        kV = di(GV);
      if (null === FV || null === kV || VV.length !== GV.length || FV.part !== kV.part || FV.before !== kV.before) return null;
      if (!VV.every(((VV, kV) => kV === FV.part ? yi()(Xi(VV), Xi(GV[kV])) : yi()(VV, GV[kV])))) return null;
      const iV = Math.max(FV.decimals, kV.decimals);
      if (iV > 20) return null;
      const lV = (FV.amount + kV.amount).toFixed(iV);
      if (Number(lV) > Number.MAX_SAFE_INTEGER) return null;
      const fV = `${FV.before}${0===iV?lV:lV.replace(/\.?0+$/,"")} XP`;
      return VV.map(((VV, GV) => GV !== FV.part ? VV : "string" === typeof VV ? fV : {
        ...VV,
        str: fV
      }))
    }

    function Li(VV) {
      return null !== di(VV)
    }
    const ji = (0, lV.memo)((function() {
      (0, cV.d)();
      const VV = (0, lV.useRef)([]),
        GV = (0, rV.b)(),
        FV = (0, lV.useRef)(0),
        kV = (0, lV.useRef)(0),
        iV = (0, lV.useRef)([]),
        fV = (0, lV.useRef)(null);

      function KV(GV) {
        VV.current = VV.current.filter((VV => VV.id !== GV))
      }

      function yV(FV, kV, iV, lV, fV) {
        if (fV && Li(FV)) {
          const GV = VV.current.filter((VV => VV.isMessage && Li(VV.content)));
          GV.length >= 6 && (clearTimeout(GV[0].removeTimeout), KV(GV[0].id))
        }
        const yV = (0, li.e)(),
          IV = setTimeout((() => {
            KV(yV), GV()
          }), lV);
        jV.gameBridge.send("recordFlyingMiddleText", {
          content: FV,
          Zi: kV,
          angle: iV,
          Wi: lV
        }), VV.current.push({
          id: yV,
          content: FV,
          Zi: kV,
          Wi: lV,
          removeTimeout: IV,
          angle: iV,
          isMessage: fV
        }), GV()
      }
      return (0, xV.c)("shotDamageToShow", (VV => {
        let {
          damage: GV,
          wasCrit: FV,
          distance: kV
        } = VV;
        const iV = -Math.PI / 4 + Math.random() * Math.PI / 2;
        yV(FV ? [{
          str: GV.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [GV.toString()], kV, iV, 1e3, !1)
      })), (0, IV.d)("flyingMiddleMessage", (VV => {
        let {
          content: GV,
          Zi: lV,
          Wi: KV
        } = VV, IV = !1;
        for (let FV = iV.current.length - 1; FV >= 0 && !IV; FV--) {
          const VV = iV.current[FV],
            kV = VV.Zi === lV && VV.Wi === KV ? Mi(VV.content, GV) : null;
          null !== kV && (VV.content = kV, IV = !0)
        }
        IV || iV.current.push({
          content: GV,
          Zi: lV,
          Wi: KV
        });
        const dV = () => {
          const {
            content: VV,
            Zi: GV,
            Wi: lV
          } = iV.current.shift(), fV = function(VV) {
            const GV = -Math.PI / 4,
              FV = Math.PI / 4,
              kV = FV - GV,
              iV = (1 + Math.sqrt(5)) / 2,
              lV = 2 * Math.PI / (iV * iV);
            let fV = VV + lV;
            for (; fV > FV;) fV -= kV;
            for (; fV < GV;) fV += kV;
            const KV = Math.PI / 6;
            if (Math.abs(fV - VV) < KV) {
              fV = VV + (Math.sign(fV - VV) || 1) * KV, fV > FV && (fV = VV - KV), fV < GV && (fV = VV + KV)
            }
            return fV
          }(kV.current);
          kV.current = fV, FV.current = Date.now(), yV(VV, GV, fV, lV, !0)
        };
        if (!fV.current) {
          const VV = () => {
            iV.current.length > 0 && dV(), 0 === iV.current.length && (clearInterval(fV.current), fV.current = null)
          };
          fV.current = setInterval(VV, 200), FV.current + 200 < Date.now() && VV()
        }
        for (; iV.current.length > 4;) dV()
      })), (0, IV.d)("forceFlyingMiddleMessage", (VV => {
        let {
          content: GV,
          Zi: FV,
          angle: kV,
          Wi: iV
        } = VV;
        yV(GV, FV, kV, iV, !0)
      })), (0, lV.useEffect)((() => () => {
        clearInterval(fV.current), fV.current = null;
        for (const GV of VV.current) clearTimeout(GV.removeTimeout)
      }), []), (0, fi.f)(VV.current.some((VV => VV.isMessage))), (0, XV.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: VV.current.map((VV => {
          const {
            id: GV,
            content: FV,
            Zi: kV,
            Wi: iV,
            angle: lV
          } = VV;
          return VV.pos || (VV.pos = function(VV, GV) {
            const FV = 50 / (VV ** .7 * .35);
            return {
              x: FV * Math.sin(GV),
              y: -FV * Math.cos(GV)
            }
          }(kV, lV)), (0, XV.jsx)(Ri, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: iV,
            enterActiveStyle: {
              transform: `translate(${VV.pos.x}vw, ${VV.pos.y}vh)`,
              transition: `transform ${iV}ms ease-out`
            },
            children: (0, XV.jsx)("div", {
              children: (0, XV.jsx)(dV.c, {
                text: FV
              })
            })
          }, GV)
        }))
      })
    }));

    function Ri(VV) {
      let {
        children: GV,
        className: FV,
        classNames: kV,
        timeout: iV,
        enterActiveStyle: fV
      } = VV;
      const [KV, yV] = (0, lV.useState)(!1), [IV, dV] = (0, lV.useState)(!1), MV = (0, lV.useRef)(null);
      return (0, lV.useEffect)((() => {
        yV(!0)
      }), []), (0, XV.jsx)(ii.b, {
        className: FV,
        classNames: kV || FV,
        in: KV,
        timeout: iV,
        nodeRef: MV,
        onEntering: () => {
          dV(!0)
        },
        children: (0, lV.cloneElement)(GV, {
          ref: MV,
          style: IV && fV || void 0
        })
      })
    }
    var ei = FV(42367);

    function gi() {
      var VV, GV;
      const FV = (0, xV.i)("health"),
        kV = null !== (VV = null === (GV = (0, oV.l)("_spectatorHud")) || void 0 === GV ? void 0 : GV.watchingId) && void 0 !== VV ? VV : null;
      return (0, XV.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, XV.jsx)(ei.e, {
          placement: "statBars"
        }), (0, XV.jsx)(Yi, {
          actualValue: FV.shield,
          maxValue: FV.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, XV.jsx)(Yi, {
          actualValue: FV.health,
          maxValue: FV.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (iV = FV.health, lV = FV.maxHealth, null !== iV && null !== lV && lV > 0 && iV > 0 && Math.ceil(iV) < .2 * lV && (0, XV.jsx)(wi, {
            health: FV.health
          }, null !== kV && void 0 !== kV ? kV : ""))
        })]
      });
      var iV, lV
    }

    function Yi(VV) {
      let {
        actualValue: GV,
        maxValue: FV,
        hideAtValue: kV,
        icon: iV,
        className: lV,
        outline: fV
      } = VV;
      return (0, cV.h)(), null === GV || null === FV || GV === kV || FV === kV ? null : (0, XV.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, XV.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, XV.jsx)("div", {
            className: `BottomScreenStatBar ${lV}`,
            style: {
              transform: `scaleX(${Math.max(GV/FV,0)})`,
              transformOrigin: "left center"
            }
          }), (0, XV.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, XV.jsx)(JV.e, {
              name: iV
            }), ` ${Math.ceil(GV)}/${FV}`]
          })]
        }), fV]
      })
    }

    function wi(VV) {
      let {
        health: GV
      } = VV;
      const [FV, kV] = (0, lV.useState)({
        health: GV,
        hits: 0
      });
      return GV !== FV.health && kV({
        health: GV,
        hits: GV < FV.health ? FV.hits + 1 : FV.hits
      }), (0, XV.jsx)("div", {
        className: "LowHealthOutline"
      }, FV.hits)
    }
    var oi = FV(39246),
      Oi = FV(7017),
      ti = FV(138),
      qi = FV(1649),
      Ai = FV(5748),
      Ti = FV(1979),
      ci = FV(1832),
      ai = FV(6427),
      Bi = FV(3428),
      mi = FV(2674),
      Di = FV(3032),
      Ci = FV(146),
      Ui = FV(6512),
      Ji = FV(862);

    function Ei(VV, GV) {
      let {
        shownName: FV,
        lifeformType: kV
      } = VV;
      return null !== FV ? FV : null !== kV ? GV(`lifeform:${(0,PV.cd)(kV)}`) : null
    }
    var ui = FV(5368),
      ri = FV(5387),
      Zi = FV(6630),
      Wi = FV(5215),
      vi = FV(5232),
      Si = FV(39455),
      Pi = FV(1472),
      Hi = FV(5167);

    function ni(VV) {
      let {
        config: GV,
        track: FV,
        xp: kV,
        tileState: iV
      } = VV;
      const {
        t: lV
      } = (0, tV.D)(), fV = (0, Pi.e)().userContext.getOwnedCosmeticPacks(), yV = (0, Wi.i)(GV, kV), IV = (0, Wi.k)(GV, kV), dV = yV < GV.tierCount ? yV + 1 : null, MV = Math.min(4, GV.tierCount), LV = Math.max(1, Math.min(yV - 1, GV.tierCount - MV + 1)), jV = null !== dV ? dV - LV : yV - LV, RV = null !== dV && dV > LV ? dV - LV : jV + 1, eV = IV.xpForNextTier - IV.xpIntoTier, gV = IV.xpForNextTier > 0 ? IV.xpIntoTier / IV.xpForNextTier : 1, YV = {
        "--road-cols": MV,
        "--road-fill": jV,
        "--road-chip": RV
      }, wV = [];
      for (let KV = 0; KV < MV; KV++) wV.push(LV + KV);
      return (0, XV.jsxs)("div", {
        className: "SeasonPassRoad",
        style: YV,
        children: [(0, XV.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, XV.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, XV.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), wV.map((VV => (0, XV.jsxs)("div", {
            className: KV()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: VV === dV,
              SeasonPassRoadColumnAhead: null !== dV && VV > dV
            }),
            children: [(0, XV.jsx)(vi.h, {
              reward: (0, Wi.e)(GV, {
                tier: VV,
                track: FV
              }),
              tileState: iV(VV),
              track: FV,
              size: "small",
              ownedSuperGems: (0, Hi.j)(GV, {
                tier: VV,
                track: FV
              }, fV)
            }), (0, XV.jsx)(Si.c, {
              tier: VV,
              state: VV === dV ? "earning" : VV <= yV ? "reached" : "locked",
              progress: gV,
              size: "small"
            })]
          }, VV))), null !== dV && (0, XV.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: lV("seasonPass:xpToGo", {
              xp: eV
            })
          })]
        }), LV + MV - 1 < GV.tierCount && (0, XV.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", GV.tierCount]
        })]
      })
    }
    var xi = FV(5190);
    const si = (0, lV.memo)((function() {
      const {
        t: VV
      } = (0, tV.D)(), GV = (0, Zi.e)(), FV = (0, ri.d)("listen");
      if (null === GV || GV.seasonPassRoomXp <= 0) return null;
      const kV = "loaded" === FV.status ? FV.view : null,
        iV = kV ? kV.config : (0, xi.d)(),
        lV = ri.b.getProvisionalXp(GV),
        fV = GV.seasonPassLifeXp > 0 ? VV("seasonPass:xpThisLife", {
          xp: GV.seasonPassLifeXp
        }) : VV("seasonPass:xpSinceJoined", {
          xp: GV.seasonPassRoomXp
        }),
        KV = kV ? (0, ui.h)(kV) : null;
      return (0, XV.jsxs)(qi.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, XV.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [fV, KV && (0, XV.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, XV.jsx)(JV.e, {
              name: "angles-up"
            }), " ", VV("seasonPass:xpBoostMultiplier", {
              multiplier: KV.multiplier
            })]
          })]
        }), iV && null !== lV && (0, XV.jsx)(Ni, {
          config: iV,
          view: kV,
          xp: lV
        })]
      })
    }));

    function Ni(VV) {
      var GV;
      let {
        config: FV,
        view: kV,
        xp: iV
      } = VV;
      const lV = null !== kV && void 0 !== kV && kV.state.hasHyperRank ? "hyper" : "free",
        fV = kV ? {
          ...kV.state,
          xp: Math.max(iV, kV.state.xp)
        } : null;
      return (0, XV.jsx)(ni, {
        config: FV,
        track: lV,
        xp: null !== (GV = null === fV || void 0 === fV ? void 0 : fV.xp) && void 0 !== GV ? GV : iV,
        tileState: VV => fV ? (0, ui.o)(FV, fV, {
          tier: VV,
          track: lV
        }) : "locked"
      })
    }
    var zi = FV(6439),
      bi = FV(6442),
      Qi = FV(5936),
      Vl = FV(6673);

    function Gl() {
      const {
        isUiHiddenByPostMatch: VV
      } = (0, wV.l)(["isUiHiddenByPostMatch"]), GV = !0 === (0, Vl.g)();
      return VV && GV && (0, Qi.h)()
    }

    function Fl() {
      const [VV] = (0, cV.d)();
      return VV > 925
    }
    const kl = "postMatchPlayInLobby";

    function il() {
      LV.i.wX(kl, null)
    }
    var ll = FV(42371);
    const fl = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Kl = (0, lV.memo)((function() {
        var VV, GV;
        const FV = (0, cV.d)(),
          kV = (0, RV.useNavigatePreserveSearch)(),
          {
            t: iV
          } = (0, tV.D)(),
          {
            loadingOverlayVisible: fV
          } = (0, wV.l)(["loadingOverlayVisible"]),
          yV = (0, zV.x)(),
          [dV, MV] = (0, lV.useState)(!1),
          [LV, eV] = (0, lV.useState)(!0),
          [gV, YV] = (0, lV.useState)(null),
          OV = (0, rV.b)();
        (0, IV.d)(cG.b, OV);
        const qV = (0, cG.y)(),
          AV = (0, cG.r)(),
          TV = (0, ll.b)(),
          pV = (0, oV.l)("respawnButtonText"),
          aV = (0, oV.l)("usePlayAgainButton"),
          BV = (0, oV.l)("useRespawnButton"),
          {
            gameNameWithVariation: mV
          } = (0, xV.i)("connectedGame"),
          DV = (0, lV.useRef)(mi.b.get("secsToRespawn")),
          CV = (0, lV.useRef)(jV.gameBridge.latest("localPlayerAlive")),
          UV = (0, lV.useRef)(mi.b.get("secsToRespawn")),
          EV = (0, lV.useRef)(mi.b.get("autoRespawn")),
          uV = (0, lV.useRef)(null);
        (0, lV.useEffect)((() => () => {
          clearInterval(uV.current)
        }), []);
        const ZV = (0, lV.useRef)(0),
          WV = (0, lV.useRef)(0),
          [vV, SV] = (0, lV.useState)(!1),
          [PV, HV] = (0, lV.useState)(!1),
          nV = (0, lV.useRef)(!1),
          sV = (0, lV.useRef)(null),
          NV = VV => {
            nV.current = VV, HV(VV), VV || (clearTimeout(sV.current), sV.current = null)
          };
        (0, lV.useEffect)((() => () => {
          clearTimeout(sV.current)
        }), []);
        const bV = (0, lV.useRef)(null),
          hV = (0, lV.useRef)(null),
          QV = (0, lV.useRef)(null);
        (0, oV.h)("secsToRespawn", (VV => {
          console.log("Received new secsToRespawn with", VV, "and current canRespawn value of ", EV.current), UV.current = VV, kG()
        })), (0, oV.h)("autoRespawn", (VV => {
          console.log("Received autorespawn", VV, "current canRespawn value of ", DV.current), EV.current = VV, kG()
        }));
        const VG = VV => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", VV), VV || ZV.current++, CV.current = VV, kG()
        };
        (0, xV.c)("localPlayerAliveSet", VG), (0, IV.d)(Bi.x, (VV => {
          "connected" === VV && !CV.current && EV.current && DV.current <= 0 && (WV.current = 0, lG())
        })), (0, IV.d)(kl, (() => {
          CV.current || EV.current || !mi.b.get("useRespawnButton") || (NV(!0), iG(1e3 * Math.max(DV.current, 0)), DV.current <= 0 && lG())
        })), (0, lV.useEffect)((() => {
          const VV = jV.gameBridge.latest("localPlayerAlive");
          VV === CV.current ? (console.log("Updating respawn component from initial mount"), kG()) : VG(VV)
        }), []), (0, lV.useEffect)((() => {
          if (dV) return wV.e.set({
            deathScreenShown: !0
          }), () => {
            wV.e.set({
              deathScreenShown: !1
            })
          }
        }), [dV]), (0, lV.useEffect)((() => {
          if (dV) {
            SV(!1);
            const VV = setTimeout((() => {
              SV(!0)
            }), 600);
            return () => {
              clearTimeout(VV)
            }
          }
          return () => {}
        }), [dV]);
        (0, xV.c)("kill", (VV => {
          let {
            killer: GV,
            victim: FV,
            withItem: kV
          } = VV;
          if (!FV.local) return;
          const lV = ((VV, GV) => {
            if (VV.local) {
              const VV = fl[GV];
              return VV ? iV(VV) : null
            }
            const FV = Ei(VV, iV);
            return FV ? iV("respawnPage:killedBy", {
              name: FV
            }) : null
          })(GV, kV);
          lV && YV({
            text: lV,
            deathCount: CV.current ? ZV.current + 1 : ZV.current
          })
        }));
        const GG = () => {
            dV && EV.current && CV.current && vV && MV(!1)
          },
          FG = dV && EV.current && CV.current && vV && !fV;
        (0, IV.d)("usedKeyboard", (() => {
          GG()
        })), (0, bi.b)("respawn", FG, GG);
        const kG = () => {
            eV(UV.current >= 3 || !EV.current), CV.current ? (clearInterval(uV.current), uV.current = null, nV.current && NV(!1), EV.current && !(0, cG.f)() ? OV() : MV(!1)) : (MV(!0), DV.current = UV.current, OV(), console.log("Running respawn stats updated", EV.current, DV.current), EV.current && DV.current <= 0 && lG(), clearInterval(uV.current), DV.current > 0 && (uV.current = setInterval((() => {
              DV.current = Math.max(DV.current - 1, 0), OV(), DV.current <= 0 && (clearInterval(uV.current), uV.current = null, (mi.b.get("autoRespawn") || nV.current) && lG())
            }), 1e3)))
          },
          iG = function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            nV.current && (clearTimeout(sV.current), sV.current = setTimeout((() => {
              nV.current && !CV.current && NV(!1)
            }), 5e3 + VV))
          },
          lG = () => {
            if (Date.now() - WV.current > 1e3) {
              const VV = () => {
                jV.gameBridge.send("respawn", null), WV.current = Date.now(), iG()
              };
              mi.b.get("autoRespawn") ? VV() : (clearTimeout(sV.current), sV.current = null, (0, ci.sb)((() => {
                VV()
              }), "video_respawn"))
            } else iG()
          },
          fG = (0, lV.useMemo)((() => {
            var VV;
            return null === (VV = (0, Ci.q)(mV)) || void 0 === VV ? void 0 : VV.otherGameLinksOnRespawnPage
          }), [mV]),
          KG = 0 === DV.current,
          yG = (null === gV || void 0 === gV ? void 0 : gV.deathCount) === ZV.current ? gV.text : null,
          IG = Gl(),
          dG = !1 === (0, Vl.g)(),
          XG = null === (0, oV.l)("postMatchReport"),
          [MG, LG] = (0, lV.useState)(!1),
          [jG, RG] = (0, lV.useState)(IG);
        jG !== IG ? (RG(IG), LG(!IG && XG)) : MG && dV && LG(!1), (0, lV.useEffect)((() => {
          if (!MG) return;
          const VV = setTimeout((() => {
            LG(!1)
          }), 3e3);
          return () => {
            clearTimeout(VV)
          }
        }), [MG]);
        const eG = IG || MG && !dV && !CV.current || PV,
          gG = (dV && LV || eG) && !fV,
          YG = function(VV, GV) {
            const {
              isUiHiddenByPostMatch: FV
            } = (0, wV.l)(["isUiHiddenByPostMatch"]), kV = Gl(), [iV, fV] = (0, lV.useState)(!1), [KV, yV] = (0, lV.useState)(!1);
            !iV && VV && kV && fV(!0), !KV || iV && !FV ? iV && KV && !VV && fV(!1) : yV(!1);
            const IV = iV && !FV && !KV && !GV;
            return (0, lV.useEffect)((() => {
              if (!IV) return;
              const VV = setTimeout((() => {
                yV(!0)
              }), 1e4);
              return () => {
                clearTimeout(VV)
              }
            }), [IV]), iV
          }(gG, fV),
          wG = yV && FG && null !== (VV = null === (GV = (0, HG.f)()) || void 0 === GV ? void 0 : GV.getBoundButton("menuConfirm")) && void 0 !== VV ? VV : null,
          oG = (VV, GV) => iV("respawnPage:actionInSeconds", {
            action: VV,
            seconds: GV
          }),
          OG = VV => KG ? VV : oG(VV, DV.current),
          tG = VV => {
            const GV = UV.current;
            return (0, XV.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": GV > 0 ? oG(VV, GV) : VV,
              children: (0, XV.jsx)("span", {
                children: OG(VV)
              })
            })
          },
          qG = (0, XV.jsxs)(XV.Fragment, {
            children: [null === wG && (CV.current ? iV("respawnPage:pressAnywhereToContinue") : KG ? iV("respawnPage:respawning") : OG(iV("general:respawn"))), null !== wG && (0, XV.jsx)(zi.d, {
              text: iV("controller:screensPressToContinue", {
                button: zi.e
              }),
              glyph: wG,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, XV.jsx)(oi.b, {
          showing: dV && !PV,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, XV.jsx)(ai.c, {
            show: dV || eG,
            className: KV()({
              RespawnFramingPostMatch: eG,
              RespawnBannerTail: eG && !IG,
              RespawnOverGameResults: dG
            }),
            "data-holds-camera-keeper": "",
            children: (0, XV.jsxs)(Oi.d, {
              close: () => {
                MV(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: EV.current || fV || PV ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, Ji.is99NightsCrazyGamesBundle)() && (0, XV.jsx)(Ti.c, {
                onClick: Di.d,
                children: iV("homePage:backToGames")
              }), (0, XV.jsxs)("div", {
                className: "RespawnContainer",
                onClick: GG,
                children: [(0, XV.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, XV.jsx)("div", {
                    ref: hV,
                    className: "RespawnSideSquareBannerDiv",
                    children: FV[0] > 925 && (0, Qi.h)() && (0, XV.jsx)(Ai.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: hV
                      },
                      showing: gG,
                      keepsAd: YG,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, XV.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, XV.jsxs)(qi.e, {
                      level: 3,
                      surface: "page",
                      className: KV()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: yV
                      }),
                      children: [EV.current && (null === qV || void 0 === qV ? void 0 : qV({
                        secondsLeft: DV.current,
                        totalSeconds: UV.current,
                        alive: CV.current,
                        showing: dV,
                        status: qG
                      })), EV.current && !qV && (0, XV.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, XV.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, XV.jsx)(JV.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), iV("respawnPage:youDied")]
                        }), (0, XV.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: qG
                        }), yG && (0, XV.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: yG
                        })]
                      }), !EV.current && (AG = (0, XV.jsxs)(XV.Fragment, {
                        children: [(0, XV.jsxs)("div", {
                          className: KV()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !fG
                          }),
                          children: [aV && (0, XV.jsx)(Ti.h, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: TV,
                            disabled: !KG || !vV,
                            touchPressOn: "pointerup",
                            children: tG(iV("respawnPage:playAgain"))
                          }), BV && (0, XV.jsx)(Ti.d, {
                            className: "RespawnPageButton",
                            onClick: lG,
                            padDefaultFocus: !aV,
                            padBack: "sessionBasedGame:stayInLobby" === pV,
                            disabled: !KG || !vV,
                            touchPressOn: "pointerup",
                            children: tG(iV(pV))
                          }), !(0, Ji.is99NightsCrazyGamesBundle)() && (0, XV.jsx)(Ti.N, {
                            className: "RespawnPageButton",
                            onClick: Di.d,
                            disabled: !KG || !vV,
                            touchPressOn: "pointerup",
                            children: tG(iV("respawnPage:exitGame"))
                          })]
                        }), fG && (0, XV.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, XV.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: iV("respawnPage:orTry")
                          }), (0, XV.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: fG.map((VV => (0, XV.jsx)(Ui.f, {
                              source: {
                                type: "game",
                                gameNameWithVariation: VV
                              },
                              disabled: !KG || !vV,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, wV.j)("inGameReplay"), kV((0, ti.b)(VV))
                              }
                            }, VV)))
                          })]
                        })]
                      }), AV ? AV(AG, dV) : AG), dV && (0, XV.jsx)(si, {})]
                    })
                  }), (0, XV.jsx)("div", {
                    ref: QV,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, XV.jsx)("div", {
                  ref: bV,
                  className: "RespawnBottom",
                  children: (0, Qi.h)() && (0, XV.jsx)(Ai.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: bV
                    },
                    showing: gG,
                    keepsAd: YG,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var AG
      }));

    function yl(VV) {
      let {
        children: GV
      } = VV;
      return (0, xV.g)("connectedGame", (VV => VV.replay)) ? null : (0, lV.createElement)(lV.Fragment, null, GV)
    }
    var Il = FV(39499),
      dl = FV(4589),
      Xl = FV(10189),
      Ml = FV(10187),
      Ll = FV(10184);

    function jl(VV) {
      let {
        children: GV
      } = VV;
      return (0, XV.jsx)("div", {
        className: "PostMatchTitleBand",
        children: GV
      })
    }

    function Rl(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        report: kV,
        winningGroup: iV
      } = GV;
      if ("victory" === GV.result) return (0, XV.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: FV("postMatch:victory")
      });
      const lV = (0, Xl.r)(GV),
        fV = null !== lV && void 0 !== lV ? lV : GV.winners[0];
      var KV;
      if ("teamWin" === kV.outcome && void 0 !== iV && void 0 === lV) return (0, XV.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, XV.jsx)(Ml.l, {
          report: kV,
          group: iV
        }), " ", FV(void 0 === (null === (KV = kV.teamLabels) || void 0 === KV ? void 0 : KV[iV.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === kV.outcome && void 0 !== fV) {
        const VV = FV("postMatch:playerWins", {
          name: fV.name
        });
        return (0, XV.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: el(VV),
          children: VV
        })
      }
      return (0, XV.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: FV("draw" === kV.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function el(VV) {
      return {
        "--nameChars": Math.max([...VV].length, 1)
      }
    }

    function gl(VV) {
      let {
        report: GV,
        skip: FV
      } = VV;
      const kV = (0, xV.i)("players"),
        iV = (0, lV.useMemo)((() => {
          var VV;
          return (0, Xl.j)(GV, null !== (VV = kV.localId) && void 0 !== VV ? VV : null)
        }), [GV, kV.localId]),
        fV = Gl(),
        yV = Fl();
      return (0, XV.jsx)(Oi.d, {
        close: FV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: KV()("PostMatchScreen", "PostMatchTitleScreen", `Result-${iV.result}`, {
          WithBanners: fV,
          WithSideBanner: fV && yV
        }),
        cameraKeeper: !0,
        children: (0, XV.jsx)(jl, {
          children: (0, XV.jsx)(Rl, {
            view: iV
          })
        })
      })
    }
    var Yl = FV(42374),
      wl = FV(39508),
      ol = FV(6675);
    const Ol = (0, lV.lazy)((() => (0, dl.c)(Promise.all([FV.e(320), FV.e(319)]).then((() => FV(54437))), (VV => VV.PostMatchWinners)))),
      tl = (0, lV.memo)((function() {
        var VV;
        const GV = (0, oV.l)("postMatchReport"),
          FV = (0, Vl.g)(),
          kV = (0, Il.c)(),
          iV = !0 === FV && !kV,
          [fV, KV] = (0, lV.useState)(null),
          {
            isUiHidden: yV
          } = (0, wV.l)(["isUiHidden"]),
          IV = null !== GV && iV && fV !== GV.matchKey && !yV,
          dV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.matchKey) && void 0 !== VV ? VV : null,
          MV = (0, lV.useRef)({
            key: null,
            at: 0
          });
        null !== dV && MV.current.key !== dV && (MV.current = {
          key: dV,
          at: performance.now()
        });
        const LV = (0, oV.l)("postMatchLobby"),
          jV = (0, lV.useRef)({
            lobby: null,
            at: 0
          });
        jV.current.lobby !== LV && (jV.current = {
          lobby: LV,
          at: performance.now()
        }), (0, lV.useEffect)((() => {
          null === dV ? (0, Vl.d)() : (0, Vl.c)(dV)
        }), [dV]), (0, lV.useEffect)((() => {
          null !== dV && void 0 !== FV && (0, Vl.f)(dV, FV)
        }), [dV, FV]), (0, wl.t)(IV), (0, wl.b)(IV);
        const {
          titleShowing: RV,
          skip: eV
        } = function(VV, GV) {
          var FV;
          const kV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.matchKey) && void 0 !== FV ? FV : null,
            iV = (0, lV.useRef)({
              key: null,
              at: 0
            });
          GV && null !== kV && iV.current.key !== kV && (iV.current = {
            key: kV,
            at: performance.now()
          });
          const fV = null !== VV && (0, Xl.q)(VV) && iV.current.key === kV ? iV.current.at + Xl.e : null,
            [KV, yV] = (0, lV.useState)(null),
            IV = null !== fV && KV !== fV && performance.now() < fV;
          return (0, lV.useEffect)((() => {
            if (null === fV || !IV) return;
            const VV = setTimeout((() => {
              yV(fV)
            }), Math.max(fV - performance.now(), 0));
            return () => {
              clearTimeout(VV)
            }
          }), [fV, IV]), {
            titleShowing: IV,
            skip: () => {
              yV(fV)
            }
          }
        }(GV, IV);
        return (0, XV.jsxs)(oi.b, {
          showing: IV,
          globallyUniqueKey: "PostMatchScreen",
          children: [IV && null !== GV && RV && (0, XV.jsx)(gl, {
            report: GV,
            skip: eV
          }), IV && null !== GV && !RV && (0, XV.jsx)(Al, {
            report: GV,
            arrivedAt: MV.current.at,
            lobbyStartsAt: ql(LV, jV.current.at),
            close: () => {
              KV(GV.matchKey)
            }
          }, GV.matchKey)]
        })
      }));

    function ql(VV, GV) {
      if (null !== VV) return VV.neverStarts ? "never" : null === VV.startsInMs ? null : GV + VV.startsInMs
    }

    function Al(VV) {
      let {
        report: GV,
        arrivedAt: FV,
        lobbyStartsAt: kV,
        close: iV
      } = VV;
      const fV = (0, xV.i)("players"),
        yV = (0, lV.useMemo)((() => {
          var VV;
          return (0, Xl.j)(GV, null !== (VV = fV.localId) && void 0 !== VV ? VV : null)
        }), [GV, fV.localId]),
        IV = (0, Yl.j)("number" === typeof kV ? kV : FV + 1e3 * GV.secsUntilLobby),
        dV = "number" === typeof kV,
        [MV] = (0, lV.useState)((() => performance.now())),
        LV = (0, lV.useRef)({
          soon: dV,
          at: 0
        });
      LV.current.soon !== dV && (LV.current = {
        soon: dV,
        at: performance.now()
      });
      const jV = (0, wl.l)(MV),
        RV = (0, wl.p)(LV.current.at),
        [eV, gV] = (0, lV.useState)(!1),
        YV = yV.advanced.length > 0,
        oV = Gl(),
        OV = Fl(),
        {
          isTouchScreen: tV
        } = (0, wV.l)(["isTouchScreen"]),
        qV = yV.winners.length > 0 && !eV,
        AV = (0, lV.useRef)(null),
        TV = (0, lV.useRef)(null);
      return function(VV, GV) {
        (0, lV.useEffect)((() => {
          const FV = VV.current,
            kV = GV.current;
          if (!FV || !kV || "undefined" === typeof ResizeObserver) return;
          const iV = new ResizeObserver((() => {
            FV.style.setProperty("--postMatchHeaderSide", `${Math.floor(kV.getBoundingClientRect().height)}px`)
          }));
          return iV.observe(kV, {
            box: "border-box"
          }), () => {
            iV.disconnect()
          }
        }), [VV, GV])
      }(AV, TV), (0, XV.jsx)(Oi.d, {
        close: iV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: KV()("PostMatchScreen", `Result-${yV.result}`, {
          WithBanners: oV,
          WithSideBanner: oV && OV,
          TouchScreen: tV
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, XV.jsxs)("div", {
          className: "PostMatchLayout",
          ref: AV,
          children: [(0, XV.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, XV.jsx)(pl, {
              view: yV
            }), qV && (0, XV.jsx)(lV.Suspense, {
              fallback: null,
              children: (0, XV.jsx)(Ol, {
                view: yV
              })
            }), (0, XV.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: TV,
              children: ["never" !== kV && (0, XV.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === kV ? (0, XV.jsx)(cl, {}) : (0, XV.jsx)(Tl, {
                  seconds: IV
                })
              }), (0, XV.jsx)(Bl, {
                enabled: jV,
                settled: RV,
                close: iV,
                inLobby: void 0 !== kV,
                startingSoon: dV,
                advancedToggle: YV ? {
                  open: eV,
                  toggle: () => {
                    gV(!eV)
                  }
                } : null
              }), (0, XV.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: ol.c
              })]
            })]
          }), (0, XV.jsx)(Ll.h, {
            report: GV,
            view: yV,
            advancedOpen: eV
          })]
        })
      })
    }

    function Tl(VV) {
      let {
        seconds: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)();
      return (0, XV.jsx)(XV.Fragment, {
        children: FV("postMatch:nextGameIn", {
          seconds: String(GV)
        })
      })
    }

    function cl() {
      const {
        t: VV
      } = (0, tV.D)();
      return (0, XV.jsx)(XV.Fragment, {
        children: VV("clientGameLobby:waiting")
      })
    }

    function pl(VV) {
      var GV;
      let {
        view: FV
      } = VV;
      const {
        t: kV
      } = (0, tV.D)(), {
        report: iV,
        result: lV
      } = FV, fV = FV.winningGroup;
      return (0, XV.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, XV.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: kV(Ll.e[lV])
        }), (0, XV.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== iV.headline && (0, XV.jsx)(dV.c, {
            text: iV.headline
          }), null === iV.headline && void 0 !== fV && (0, XV.jsxs)("span", {
            children: [(0, XV.jsx)(Ml.l, {
              report: iV,
              group: fV
            }), " ", kV(void 0 === (null === (GV = iV.teamLabels) || void 0 === GV ? void 0 : GV[fV.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === iV.headline && void 0 === fV && !iV.teams && (0, XV.jsx)(al, {
            view: FV
          })]
        })]
      })
    }

    function al(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        local: kV
      } = GV, iV = GV.rows.filter((VV => !0 !== VV.left)), lV = iV.find((VV => VV.won)), fV = iV.filter((VV => !VV.isLocal));
      if (null !== kV && kV.won) {
        var KV, yV;
        if (2 === iV.length) return (0, XV.jsx)("span", {
          children: FV("postMatch:youBeat", {
            name: null !== (KV = null === (yV = fV[0]) || void 0 === yV ? void 0 : yV.name) && void 0 !== KV ? KV : ""
          })
        });
        if (iV.length < 2) return null
      }
      return null !== kV && iV.length > 2 && (0, Xl.l)(GV.report) ? (0, XV.jsxs)("span", {
        children: [FV("postMatch:yourPlace", {
          place: String((0, Xl.m)(kV)),
          count: String(GV.rows.length)
        }), !kV.won && void 0 !== lV && ` \xb7 ${FV("postMatch:playerWins",{name:lV.name})}`]
      }) : void 0 !== lV ? (0, XV.jsx)("span", {
        children: FV("postMatch:playerWins", {
          name: lV.name
        })
      }) : null
    }

    function Bl(VV) {
      let {
        enabled: GV,
        settled: FV,
        close: kV,
        inLobby: iV,
        startingSoon: lV,
        advancedToggle: fV
      } = VV;
      const {
        t: KV
      } = (0, tV.D)(), yV = (0, ll.b)(), IV = (0, oV.l)("usePlayAgainButton");
      return (0, XV.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== fV && (0, XV.jsxs)(Ti.e, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: fV.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: fV.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, XV.jsx)(JV.e, {
            name: fV.open ? "arrow-left" : "list"
          }), " ", KV(fV.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), lV && (0, XV.jsx)(Ti.h, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            FV && (il(), kV())
          },
          analyticsClick: FV ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !GV,
          touchPressOn: "pointerup",
          children: KV("postMatch:playInLobby")
        }), !lV && (0, XV.jsx)(Ti.d, {
          className: "PostMatchAction",
          onClick: () => {
            FV && (iV && il(), kV())
          },
          analyticsClick: FV ? {
            id: "post_match.stay",
            value: iV ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !IV,
          padBack: !iV,
          disabled: !GV,
          touchPressOn: "pointerup",
          children: KV("sessionBasedGame:stayInLobby")
        }), !lV && IV && (0, XV.jsx)(Ti.h, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: FV ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            FV && yV()
          },
          disabled: !GV,
          touchPressOn: "pointerup",
          children: KV("respawnPage:playAgain")
        }), (0, Ji.is99NightsCrazyGamesBundle)() ? (0, XV.jsx)(Ti.c, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            GV && FV && (0, Di.d)()
          },
          padDestructive: !0,
          children: KV("homePage:backToGames")
        }) : (0, XV.jsx)(Ti.N, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: FV ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            FV && (0, Di.d)()
          },
          disabled: !GV,
          touchPressOn: "pointerup",
          children: KV("respawnPage:exitGame")
        })]
      })
    }
    FV(39215);
    var ml = FV(42376),
      Dl = FV(42379),
      Cl = FV(39198),
      Ul = FV(39209);
    const Jl = (0, lV.memo)((function() {
      var VV;
      const {
        isTouchScreen: GV,
        clientEscMenuOptions: FV,
        scriptedCameraFacing: kV,
        crosshairShownOverride: iV,
        crosshairGameView: fV
      } = (0, wV.l)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), KV = (0, oV.l)("gunshotOrigin"), yV = (0, lV.useRef)(null), dV = (0, lV.useRef)(!1), [MV, LV] = (0, lV.useState)(El);
      (0, IV.d)("cameraZoomSet", LV), (0, lV.useEffect)((() => {
        LV(El())
      }), []);
      const jV = (0, xV.i)("heldItemAim"),
        RV = (0, hG.i)(),
        eV = (0, oV.l)("_spectatorHud"),
        gV = null !== (VV = null === eV || void 0 === eV ? void 0 : eV.watchingId) && void 0 !== VV ? VV : null,
        YV = !0 === (null === eV || void 0 === eV ? void 0 : eV.close),
        OV = null === eV || void 0 === eV ? void 0 : eV.viewedCrosshair,
        tV = null === eV || void 0 === eV ? void 0 : eV.holdsGun,
        qV = (0, lV.useMemo)((() => function(VV, GV) {
          if (null === VV || void 0 === VV || null === VV.watchingId || !VV.close) return null;
          const FV = void 0 === VV.viewedCrosshair ? null : (0, bG.f)(VV.viewedCrosshair);
          return {
            settings: null !== FV && void 0 !== FV ? FV : GV,
            gun: !0 === VV.holdsGun
          }
        }({
          watchingId: gV,
          close: YV,
          viewedCrosshair: OV,
          holdsGun: tV
        }, RV)), [gV, YV, OV, tV, RV]),
        AV = null === qV ? jV.gun : qV.gun,
        TV = null === qV ? RV : qV.settings,
        cV = (0, lV.useRef)(TV);
      cV.current = TV;
      const pV = (0, lV.useRef)(!0);
      pV.current = null === qV;
      const [aV, BV] = (0, lV.useState)(!1);
      (0, lV.useEffect)((() => (0, Dl.h)("crosshairAccuracy", Pl)), []), (0, IV.d)("mouseState", (VV => {
        var GV;
        let {
          isDown: FV
        } = VV;
        const kV = FV && pV.current;
        dV.current = kV, null === (GV = yV.current) || void 0 === GV || GV.call(yV, kV), "shapes" === cV.current.style && BV(kV)
      }));
      const mV = (0, Cl.f)(GV, FV.touchActionButtons),
        DV = (0, ml.e)(fV, iV);
      if (null !== qV) {
        if (!1 === DV) return null
      } else {
        if (!(null !== DV && void 0 !== DV ? DV : (0, ml.h)(jV, MV > 1, mV, KV))) return null;
        if ("movement" === kV || "cursor" === kV) return null
      }
      return (0, XV.jsxs)(XV.Fragment, {
        children: [AV && (0, XV.jsx)(sl, {
          custom: TV.forGuns && "shapes" === TV.style ? TV : null,
          touch: GV,
          watched: null !== qV
        }), !AV && (0, XV.jsx)(Ul.c, {
          settings: TV,
          touch: GV,
          pressRef: yV,
          pressed: "shapes" === TV.style ? aV : dV.current
        })]
      })
    }));

    function El() {
      return jV.gameBridge.lookup("cameraZoom", null)
    }
    const ul = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      rl = {
        current: null
      },
      Zl = {
        current: null
      };
    let Wl = 0,
      vl = 0,
      Sl = !1;

    function Pl(VV) {
      vl = VV, ul[0].current || rl.current || Zl.current ? xl(Hl()) : Wl = VV
    }

    function Hl() {
      return Sl ? 0 : vl
    }

    function nl(VV) {
      return ((0, ml.f)(VV) - (0, ml.f)(0)) * window.innerHeight / 100
    }

    function xl(VV) {
      var GV;
      if (null === (GV = Zl.current) || void 0 === GV || GV.call(Zl, nl(VV)), ul[0].current) {
        const GV = `${(0,ml.f)(VV)}vh`;
        ul[0].current.style.transform = `translateX(calc(0px - ${GV}))`, ul[1].current.style.transform = `translateX(calc(0px + ${GV}))`, ul[2].current.style.transform = `translateY(calc(0px - ${GV}))`, ul[3].current.style.transform = `translateY(calc(0px + ${GV}))`
      }
      rl.current && (rl.current.style.filter = `blur(${Math.round(VV/10)}px)`)
    }

    function sl(VV) {
      let {
        custom: GV,
        touch: FV,
        watched: kV
      } = VV;
      const iV = (0, IV.f)("aimingOverlay", "none"),
        fV = "1.2vh",
        KV = "0.3vh";
      (0, lV.useEffect)((() => {
        Wl && !Sl && xl(Wl)
      }), []);
      const yV = (0, lV.useRef)(null !== GV),
        dV = (0, lV.useRef)(!1);
      return (0, lV.useLayoutEffect)((() => {
        var VV;
        (Sl = kV, GV) ? null === (VV = Zl.current) || void 0 === VV || VV.call(Zl, nl(Hl())): (yV.current || kV || dV.current) && xl(Hl());
        yV.current = null !== GV, dV.current = kV
      }), [GV, kV]), (0, lV.useLayoutEffect)((() => () => {
        Sl = !1
      }), []), (0, XV.jsxs)(XV.Fragment, {
        children: ["sniper" === iV && (0, XV.jsxs)("div", {
          ref: rl,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, XV.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, XV.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, XV.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, XV.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, XV.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === iV ? 0 : 1
          },
          children: [GV && (0, XV.jsx)(Ul.c, {
            settings: GV,
            touch: FV,
            spreadRef: Zl
          }), !GV && (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fV,
                height: KV,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ul[0]
            }), (0, XV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fV,
                height: KV,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: ul[1]
            }), (0, XV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KV,
                height: fV,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ul[2]
            }), (0, XV.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KV,
                height: fV,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: ul[3]
            })]
          })]
        })]
      })
    }
    const Nl = [{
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
      zl = [{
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
      bl = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      hl = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Ql = (0, lV.memo)((function() {
        const VV = (0, lV.useRef)(null),
          GV = (0, lV.useRef)(null);

        function FV(FV) {
          var kV;
          let {
            GV: iV,
            screenPos: lV
          } = FV;
          const fV = VV.current;
          null === (kV = GV.current) || void 0 === kV || kV.cancel(), fV.classList.remove("HitmarkerCrit"), lV ? (fV.style.left = `${lV.x}%`, fV.style.top = `${lV.y}%`) : (fV.style.left = "50%", fV.style.top = "50%"), fV.style.rotate = 16 * (Math.random() - .5) + "deg", iV && fV.classList.add("HitmarkerCrit");
          const KV = fV.animate(iV ? zl : Nl, iV ? hl : bl);
          GV.current = KV, KV.onfinish = () => {
            fV.classList.remove("HitmarkerCrit")
          }
        }
        return (0, IV.d)("localGunHitmarker", (VV => {
          let {
            GV: GV
          } = VV;
          FV({
            GV: GV
          })
        })), (0, IV.d)("yourAttackHit", (VV => {
          let {
            GV: GV,
            screenPos: kV
          } = VV;
          FV({
            GV: GV,
            screenPos: wV.e.get("isTouchScreen") ? kV : void 0
          })
        })), (0, IV.d)("sendHitmarker", (VV => {
          let {
            GV: GV,
            screenPos: kV
          } = VV;
          FV({
            GV: GV,
            screenPos: kV
          })
        })), (0, XV.jsxs)("div", {
          ref: VV,
          className: "Hitmarker",
          children: [(0, XV.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, XV.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, XV.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, XV.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var Vf = FV(12828);

    function Gf() {
      const VV = (0, lV.useRef)(!0);
      return (0, IV.d)("localBlockMined", (() => {
        nF.d.play("blockMined")
      })), (0, IV.d)("yourAttackHit", (0, Vf.l)((() => {
        nF.d.play("hitLanded")
      }))), (0, IV.d)("localGunHitmarker", (() => {
        nF.d.play("hitLanded")
      })), (0, IV.d)("damagedByOtherPlayer", (0, Vf.l)((() => {
        nF.d.play("damageTaken")
      }))), (0, xV.c)("localPlayerAliveSet", (GV => {
        !GV && VV.current && nF.d.play("death"), VV.current = GV
      })), null
    }
    var Ff = FV(4380),
      kf = FV.n(Ff),
      lf = FV(2698),
      ff = FV(2691),
      Kf = FV(6317),
      yf = FV(39271),
      If = FV(6669);
    const df = PV.Uc ? 7e7 : 7e3,
      Xf = kf()("#ffffff").alpha(.5).string();

    function Mf(VV) {
      const GV = (0, Kf.b)(VV);
      return void 0 !== GV && "Gun" === (0, yf.itemTypeOf)(GV)
    }

    function Lf(VV) {
      if (!VV) return console.error(`Killfeed colour was ${VV}`), null;
      try {
        return kf()(VV)
      } catch {
        return console.warn(`Killfeed colour ${VV} is not a colour`), null
      }
    }

    function jf(VV) {
      return (0, Vf.e)(VV.id, (() => VV.local))
    }
    const Rf = "MeasuringRows",
      ef = "OverTouchKeys";
    const gf = (0, lV.memo)((function() {
        const {
          t: VV
        } = (0, tV.D)(), GV = (0, lV.useRef)([]), FV = (0, rV.b)(), [kV, iV] = (0, lV.useState)(null), fV = function(VV) {
          const [GV, FV] = (0, lV.useState)(0), kV = (0, lV.useCallback)((VV => {
            const GV = () => {
                var GV, kV, iV, lV;
                VV.classList.add(Rf);
                const fV = [...VV.querySelectorAll(":scope > .IndividualKillWrapper")].map((VV => VV.getBoundingClientRect()));
                VV.classList.remove(Rf);
                const KV = null !== (GV = null === (kV = fV[0]) || void 0 === kV ? void 0 : kV.top) && void 0 !== GV ? GV : 0,
                  yV = null !== (iV = null === (lV = fV.at(-1)) || void 0 === lV ? void 0 : lV.bottom) && void 0 !== iV ? iV : 0,
                  IV = [];
                let dV = 1 / 0,
                  XV = -1 / 0;
                for (let VV = fV.length - 1; VV >= 0; VV--) dV = Math.min(dV, fV[VV].left), XV = Math.max(XV, fV[VV].right), IV[VV] = {
                  left: dV,
                  right: XV
                };
                let MV = 0;
                for (; MV < fV.length;) {
                  const VV = (0, LG.k)(IV[MV].left, IV[MV].right, KV);
                  if (null === VV || yV - (fV[MV].top - KV) <= VV - LG.d) break;
                  MV++
                }
                FV(MV)
              },
              kV = document.querySelector(If.h),
              iV = new ResizeObserver(GV);
            return kV && iV.observe(kV), GV(), {
              layout: GV,
              clear: () => {
                iV.disconnect(), FV(0)
              }
            }
          }), []), iV = (0, LG.p)(VV, kV);
          return (0, lV.useLayoutEffect)((() => {
            iV()
          })), (0, IV.d)(If.d, iV), GV
        }(kV), {
          isTouchScreen: yV
        } = (0, wV.l)(["isTouchScreen"]), dV = (0, BF.c)("experimentalNewHud") && yV;
        (0, IV.d)(kG.i, FV), (0, xV.c)("kill", (function(kV) {
          var iV, lV, fV, KV, yV, IV, dV, XV, MV, LV;
          const {
            killer: RV,
            victim: eV,
            withItem: gV,
            killstreak: YV
          } = kV, wV = GV.current;
          if (wV.length >= 3) {
            const VV = wV.shift();
            clearTimeout(VV.timeout)
          }
          const oV = jV.gameBridge.latest("hiddenPlayerNames"),
            OV = (0, kG.k)(),
            tV = Lf(RV.colour),
            qV = Lf(eV.colour),
            AV = {
              deadName: Ei(eV, VV),
              killerName: Ei(RV, VV),
              isFriend: {
                killer: (0, lf.e)(RV.realName, oV),
                dead: (0, lf.e)(eV.realName, oV)
              },
              withItem: gV,
              wasHeadshot: null !== RV.id && null !== eV.id && null !== (iV = null === OV || void 0 === OV || null === (lV = OV.headshot) || void 0 === lV ? void 0 : lV.call(OV, RV.id, eV.id)) && void 0 !== iV && iV,
              killstreakLabel: YV >= 2 && null !== (fV = null === OV || void 0 === OV || null === (KV = OV.streakLabel) || void 0 === KV ? void 0 : KV.call(OV, YV)) && void 0 !== fV ? fV : null,
              killstreak: YV,
              isLocal: jf(RV) || jf(eV),
              timeout: setTimeout((() => {
                wV.shift(), FV()
              }), df),
              reactId: `${null!==(yV=RV.id)&&void 0!==yV?yV:RV.shownName}|${null!==(IV=eV.id)&&void 0!==IV?IV:eV.shownName}|${Date.now()}`,
              kill: kV,
              arrivedAt: performance.now(),
              killerBackground: null !== (dV = null === tV || void 0 === tV ? void 0 : tV.alpha(.5).string()) && void 0 !== dV ? dV : Xf,
              deadBackground: null !== (XV = null === qV || void 0 === qV ? void 0 : qV.alpha(.5).string()) && void 0 !== XV ? XV : Xf,
              killerColour: null !== (MV = null === tV || void 0 === tV ? void 0 : tV.string()) && void 0 !== MV ? MV : null,
              deadColour: null !== (LV = null === qV || void 0 === qV ? void 0 : qV.string()) && void 0 !== LV ? LV : null
            };
          wV.push(AV), FV()
        })), (0, lV.useEffect)((() => {
          const VV = GV.current;
          return () => {
            for (; VV.length > 0;) {
              const {
                timeout: GV
              } = VV.pop();
              clearTimeout(GV)
            }
          }
        }), []);
        const MV = (0, kG.k)(),
          LV = new Set(GV.current.slice(0, fV).map((VV => {
            let {
              reactId: GV
            } = VV;
            return GV
          })));
        return (0, XV.jsx)("div", {
          ref: iV,
          className: KV()("Killfeed", {
            TouchLarge: dV
          }),
          children: GV.current.map((VV => {
            var GV, FV, kV;
            let {
              kill: iV,
              arrivedAt: lV,
              deadName: fV,
              killerName: yV,
              withItem: IV,
              wasHeadshot: dV,
              killstreak: jV,
              killstreakLabel: RV,
              isLocal: eV,
              killerBackground: gV,
              deadBackground: YV,
              killerColour: wV,
              deadColour: oV,
              reactId: OV,
              isFriend: tV
            } = VV;
            const qV = null !== (GV = null === MV || void 0 === MV || null === (FV = MV.mark) || void 0 === FV ? void 0 : FV.call(MV, iV, lV)) && void 0 !== GV ? GV : null;
            return (0, XV.jsxs)(qi.e, {
              level: 3,
              className: KV()("IndividualKillWrapper SmallTextLight", null === qV || void 0 === qV ? void 0 : qV.className, {
                Local: eV,
                [ef]: LV.has(OV)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${gV} calc(100% - 10rem), ${YV} 100%)`,
                "--killfeedKillerColour": null !== wV && void 0 !== wV ? wV : void 0,
                "--killfeedDeadColour": null !== oV && void 0 !== oV ? oV : void 0
              },
              children: [jV >= 2 && null === RV && (0, XV.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, PV.A)(jV)
              }), (0, XV.jsx)("div", {
                className: "KillfeedKillerName",
                children: yV
              }), tV.killer && (0, XV.jsx)(ff.e, {}), null !== RV && (0, XV.jsx)("div", {
                className: "KillfeedKillstreak",
                children: RV
              }), (0, XV.jsx)("div", {
                className: KV()("KillfeedItem", {
                  Gun: Mf(IV)
                }),
                children: (0, XV.jsx)(CV.e, {
                  itemName: IV,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), dV ? (0, XV.jsx)(JV.e, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === qV || void 0 === qV ? void 0 : qV.tag) && (0, XV.jsx)("div", {
                className: "KillfeedTag",
                children: qV.tag
              }), (0, XV.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (kV = null === qV || void 0 === qV ? void 0 : qV.victimName) && void 0 !== kV ? kV : fV
              }), tV.dead && (0, XV.jsx)(ff.e, {})]
            }, OV)
          }))
        })
      })),
      Yf = [wf()];

    function wf() {
      return {
        source: null,
        direction: null,
        YkV: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function of(VV) {
      return Yf.find((GV => null !== GV.source && GV.source === VV))
    }

    function Of(VV) {
      clearTimeout(VV.timeout), VV.source = null, VV.direction = null, VV.writtenAngle = null, VV.YkV && (VV.YkV.style.rotate = "")
    }
    const tf = (0, lV.memo)((function() {
      const [, VV] = (0, lV.useReducer)((VV => VV + 1), 0);
      return (0, IV.d)("damagedByOtherPlayer", (GV => {
        let {
          Qk: FV,
          direction: kV
        } = GV;
        const iV = FV || "nonDirectional",
          lV = function(VV) {
            var GV;
            const FV = null !== (GV = of(VV)) && void 0 !== GV ? GV : Yf.find((VV => null === VV.source));
            if (FV) return FV;
            const kV = {
              source: null,
              direction: null,
              YkV: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Yf.push(kV), kV
          }(iV);
        clearTimeout(lV.timeout), lV.source = iV, lV.direction = kV, lV.timeout = setTimeout((() => {
          Of(lV), VV()
        }), 800), VV()
      })), (0, xV.c)("kill", (GV => {
        let {
          killer: FV,
          victim: kV
        } = GV;
        const iV = (0, Vf.e)(FV.id, (() => FV.local)) && of(kV.id);
        iV && (Of(iV), VV())
      })), (0, lV.useEffect)((() => {
        const VV = (0, Dl.h)("turnDamageIndicators", qf);
        return () => {
          VV(), Yf.forEach(Of)
        }
      }), []), (0, XV.jsx)("div", {
        className: "DirectionalDamage",
        children: Yf.map(((VV, GV) => (0, XV.jsx)("div", {
          ref: GV => {
            VV.YkV = GV
          },
          className: KV()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, XG.E)(VV.direction),
            DamageIndicatorIdle: null === VV.source
          })
        }, GV)))
      })
    }));

    function qf(VV) {
      for (const GV of Yf) {
        if (null === GV.source || (0, XG.E)(GV.direction)) continue;
        const FV = GV.direction - VV;
        FV !== GV.writtenAngle && (GV.writtenAngle = FV, GV.YkV.style.rotate = `${FV}rad`)
      }
    }
    var Af = FV(42383),
      Tf = FV(42387);
    const pf = 20 * Math.PI / 180,
      af = new Map,
      Bf = 25 * Math.PI / 180,
      mf = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        YkV: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Df = null,
      Cf = null,
      Uf = [];

    function Jf(VV) {
      const GV = "combat" === VV.kind || "explosion" === VV.kind,
        FV = null !== Cf && null !== VV.writtenAngle && function(VV, GV, FV, kV) {
          const iV = GV.width / 3.8,
            lV = (kV ? .7 : .35) * iV + 1,
            fV = (kV ? .175 : .1) * iV + 1,
            KV = GV.width / 2 - fV,
            yV = Math.sin(VV),
            IV = Math.cos(VV),
            dV = GV.left + GV.width / 2 + yV * KV,
            XV = GV.top + GV.height / 2 - IV * KV,
            MV = Math.abs(IV) * lV + Math.abs(yV) * fV,
            LV = Math.abs(yV) * lV + Math.abs(IV) * fV;
          return FV.some((VV => dV + MV > VV.left - 2 && dV - MV < VV.right + 2 && XV + LV > VV.top - 2 && XV - LV < VV.bottom + 2))
        }(VV.writtenAngle, Cf, Uf, GV);
      FV !== VV.away && VV.YkV && (VV.away = FV, VV.YkV.classList.toggle("SoundCueAway", FV))
    }
    let Ef = 0;

    function uf(VV) {
      var GV;
      clearTimeout(VV.timeout), null === (GV = VV.fade) || void 0 === GV || GV.cancel(), VV.fade = null, VV.kind = null, VV.writtenAngle = null, VV.away = !1, VV.YkV && (VV.YkV.className = "SoundCue SoundCueIdle", VV.YkV.style.rotate = "")
    }

    function rf(VV, GV) {
      var FV, kV, iV;
      const lV = performance.now();
      if (Math.abs((0, Af.t)(Ef, GV)) < pf || lV - (null !== (FV = af.get(VV)) && void 0 !== FV ? FV : -1 / 0) < 250) return;
      af.set(VV, lV), null === (kV = Df) || void 0 === kV || kV();
      const fV = function(VV, GV) {
          const FV = mf.find((FV => FV.kind === VV && Math.abs((0, Af.t)(FV.direction, GV)) < Bf));
          if (FV) return FV;
          return mf.find((VV => null === VV.kind)) || mf.reduce(((VV, GV) => GV.shownAt < VV.shownAt ? GV : VV))
        }(VV, GV),
        KV = fV.YkV;
      KV && (clearTimeout(fV.timeout), null === (iV = fV.fade) || void 0 === iV || iV.cancel(), fV.kind = VV, fV.direction = GV, fV.shownAt = lV, KV.className = `SoundCue SoundCue-${VV}`, fV.away = !1, Zf(fV, Ef), Jf(fV), fV.fade = KV.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), fV.timeout = setTimeout((() => {
        uf(fV)
      }), 1200))
    }

    function Zf(VV, GV) {
      const FV = VV.direction - GV;
      FV !== VV.writtenAngle && VV.YkV && (VV.writtenAngle = FV, VV.YkV.style.rotate = `${FV}rad`, Jf(VV))
    }

    function Wf(VV) {
      Ef = VV;
      for (const GV of mf) null !== GV.kind && Zf(GV, VV)
    }
    const vf = (0, lV.memo)((function() {
        const VV = (0, lV.useRef)(null);
        return (0, lV.useEffect)((() => {
          const GV = VV.current,
            FV = () => {
              const {
                anywhere: VV,
                boxes: FV
              } = (0, fi.e)();
              GV.classList.toggle("SoundDirectionsHidden", VV), Cf = GV.getBoundingClientRect(), Uf = FV;
              for (const GV of mf) Jf(GV)
            };
          let kV = 0;
          const iV = () => {
            cancelAnimationFrame(kV), kV = requestAnimationFrame((() => {
              kV = requestAnimationFrame(FV)
            }))
          };
          FV(), Df = FV, window.addEventListener("resize", iV);
          const lV = (0, fi.i)(FV),
            fV = new ResizeObserver(FV);
          return fV.observe(GV), () => {
            fV.disconnect(), lV(), window.removeEventListener("resize", iV), cancelAnimationFrame(kV), Df = null, Cf = null, Uf = []
          }
        }), []), (0, lV.useEffect)((() => {
          const VV = (0, Dl.h)("turnSoundCues", Wf),
            GV = (0, Tf.c)(rf);
          return () => {
            GV(), VV(), mf.forEach(uf), af.clear()
          }
        }), []), (0, XV.jsx)("div", {
          ref: VV,
          className: "SoundDirections",
          children: mf.map(((VV, GV) => (0, XV.jsx)("div", {
            ref: GV => {
              VV.YkV = GV
            },
            className: "SoundCue SoundCueIdle"
          }, GV)))
        })
      })),
      Sf = (0, lV.memo)((function() {
        const {
          clientEscMenuOptions: VV
        } = (0, wV.l)(["clientEscMenuOptions"]);
        return VV.showSoundDirections ? (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)(vf, {}), (0, XV.jsx)(Pf, {})]
        }) : null
      })),
      Pf = (0, lV.memo)((function() {
        const [VV, GV] = (0, lV.useState)((() => {
          var VV;
          return null === (VV = jV.gameBridge.latest("localPlayerAlive")) || void 0 === VV || VV
        }));
        return (0, xV.c)("localPlayerAliveSet", GV), (0, fi.f)(!VV), null
      }));
    var Hf = FV(41548);
    const nf = (0, lV.memo)((function() {
      const {
        clientEscMenuOptions: VV
      } = (0, wV.l)(["clientEscMenuOptions"]), GV = VV.showTeamSymbols;
      return (0, lV.useEffect)((() => {
        (0, Hf.h)(GV)
      }), [GV]), null
    }));
    var xf = FV(42394),
      sf = FV(1695);
    const Nf = {},
      zf = (0, lV.memo)((function() {
        const VV = (0, lV.useRef)({}),
          [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);
        (0, IV.d)("setDirectionArrow", (FV => {
          let {
            id: kV,
            position: iV,
            style: lV,
            text: fV,
            Gf: KV
          } = FV;
          const yV = VV.current,
            IV = lV || Nf,
            dV = fV,
            XV = yV[kV];
          if (!XV) return yV[kV] = {
            position: iV,
            style: IV,
            text: dV,
            shouldShowDistance: KV,
            YkV: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void GV();
          const MV = !yi()(XV.style, IV) || !yi()(XV.text, dV) || XV.shouldShowDistance !== KV;
          XV.position = iV, XV.style = IV, XV.text = dV, XV.shouldShowDistance = KV, MV && GV()
        })), (0, IV.d)("clearDirectionArrow", (FV => {
          let {
            id: kV
          } = FV;
          const iV = VV.current;
          if (null === kV)
            for (const VV in iV) delete iV[VV];
          else delete iV[kV];
          GV()
        })), (0, lV.useEffect)((() => {
          const GV = VV.current,
            FV = (0, sf.db)((() => {
              ! function(VV) {
                const GV = jV.gameBridge.lookup("localPos", null),
                  FV = MG.d - bf,
                  kV = (0, MG.l)() - bf;
                for (const iV in VV) {
                  const lV = VV[iV];
                  if (!lV.YkV) continue;
                  const fV = jV.gameBridge.lookup("screenPos", lV.position),
                    KV = fV.x - 50,
                    yV = fV.y - 50;
                  fV.x === lV.lastScreenX && fV.y === lV.lastScreenY || (lV.lastScreenX = fV.x, lV.lastScreenY = fV.y, lV.YkV.style.translate = `${fV.x}vw ${fV.y}vh`, lV.chevronElement && (lV.chevronElement.style.rotate = `${PV.b.fastATan2(yV,KV)}rad`));
                  const IV = Math.abs(KV) < FV && Math.abs(yV) < kV;
                  if (IV !== lV.onScreen && (lV.onScreen = IV, lV.YkV.classList.toggle("DirectionArrowOnScreen", IV)), lV.shouldShowDistance && lV.distanceElement) {
                    const VV = lV.position[0] - GV[0],
                      FV = lV.position[1] - GV[1],
                      kV = lV.position[2] - GV[2],
                      iV = Math.round(Math.sqrt(VV * VV + FV * FV + kV * kV));
                    (-1 === lV.lastRenderedDist || (0, xf.d)(iV, lV.lastRenderedDist, lV.lastDistUpdateTime)) && (lV.distanceElement.textContent = `${iV}m`, lV.lastRenderedDist = iV, lV.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(GV)
            }));
          return () => {
            FV();
            for (const VV in GV) delete GV[VV]
          }
        }), []);
        const FV = VV.current;
        return (0, XV.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(FV).map((VV => {
            var GV;
            let [kV, iV] = VV;
            const lV = null !== (GV = (0, HV.Oc)(iV.style)) && void 0 !== GV ? GV : "#ffffff";
            return (0, XV.jsxs)("div", {
              ref: VV => {
                FV[kV] && (FV[kV].YkV = VV)
              },
              className: "DirectionArrow",
              style: {
                fontSize: iV.style.fontSize,
                opacity: iV.style.opacity
              },
              children: [(0, XV.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: VV => {
                  FV[kV] && (FV[kV].chevronElement = VV)
                },
                children: [(0, XV.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, XV.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, XV.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, XV.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, XV.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: lV
                    }
                  }), (0, XV.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: lV
                    }
                  })]
                })]
              }), (0, XV.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: lV,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${lV}`
                }
              }), iV.text && (0, XV.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: lV,
                  fontWeight: iV.style.fontWeight,
                  fontStyle: iV.style.fontStyle
                },
                children: (0, XV.jsx)(dV.c, {
                  text: iV.text
                })
              }), iV.shouldShowDistance && (0, XV.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: VV => {
                  FV[kV] && (FV[kV].distanceElement = VV)
                },
                style: {
                  color: lV,
                  fontWeight: iV.style.fontWeight,
                  fontStyle: iV.style.fontStyle
                }
              })]
            }, kV)
          }))
        })
      })),
      bf = .5;
    const hf = (0, lV.memo)((function(VV) {
        let {
          isTouchScreen: GV
        } = VV;
        return (0, XV.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, XV.jsx)(FK, {}), GV && (0, XV.jsx)(Pk, {})]
        })
      })),
      Qf = {
        readyForNext: 0,
        running: 1
      },
      VK = 50;

    function GK(VV) {
      console.assert(VV.state.current === Qf.readyForNext);
      const GV = VV.queue.current,
        FV = VV.foreground.current;
      if (GV.length > 0 && FV) {
        const {
          toFraction: kV,
          toDuration: iV
        } = GV.shift();
        VV.state.current = Qf.running, FV.style.transition = `transform ${Math.max(iV-VK,0)}ms linear`, FV.classList.remove("Complete"), VV.timeout.current = setTimeout((() => {
          FV.style.transform = `scaleX(${kV})`, VV.timeout.current = setTimeout((() => {
            1 === kV && FV.classList.add("Complete"), VV.state.current = Qf.readyForNext, GK(VV)
          }), Math.max(iV - VK, 0))
        }), VK)
      }
    }

    function FK() {
      const VV = (0, lV.useRef)([]),
        GV = (0, lV.useRef)(Qf.readyForNext),
        FV = (0, lV.useRef)(void 0),
        kV = (0, lV.useRef)(null),
        iV = (0, lV.useRef)({
          queue: VV,
          state: GV,
          timeout: FV,
          foreground: kV
        }),
        fV = (0, oV.e)("showProgressBar");
      if ((0, lV.useLayoutEffect)((() => (fV && GV.current === Qf.readyForNext && GK(iV.current), () => {
          GV.current = Qf.readyForNext, clearTimeout(FV.current), fV && (VV.current.length = 0)
        })), [fV]), (0, lV.useEffect)((() => (0, Vf.m)((() => {
          clearTimeout(FV.current), GV.current = Qf.readyForNext, VV.current.length = 0;
          const iV = kV.current;
          iV && (iV.style.transition = "none", iV.style.transform = "scaleX(0)", iV.classList.remove("Complete"))
        }))), []), (0, IV.d)("progressBarUpdate", (FV => {
          let {
            toFraction: kV,
            toDuration: lV
          } = FV;
          VV.current.push({
            toFraction: kV,
            toDuration: lV
          }), GV.current === Qf.readyForNext && GK(iV.current)
        })), !fV) return null;
      return (0, XV.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, XV.jsx)("div", {
          className: "ProgressBarForeground",
          ref: kV,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var kK = FV(7080),
      iK = FV(4448);
    const lK = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function fK() {
      const VV = document.documentElement;
      return hF.B.map(RG.F).filter((GV => VV.classList.contains(GV)))
    }

    function KK(VV) {
      const GV = document.documentElement;
      return GV.classList.remove(...VV), () => {
        GV.classList.add(...VV)
      }
    }

    function yK(VV) {
      const {
        isTouchScreen: GV
      } = (0, wV.l)(["isTouchScreen"]);
      (0, lV.useLayoutEffect)((() => {
        if (!GV) return;
        const FV = VV.current,
          kV = document.querySelector(`.${If.w}`),
          iV = VV => {
            const GV = () => {
              const GV = VV.querySelector(iK.g),
                kV = fK();
              GV && (0, iK.x)(GV, kV.length > 0, (() => KK(kV)));
              const iV = `${Math.floor(function(VV,GV,FV){const kV=document.documentElement,iV=kV.classList.contains((0,RG.L)("menu")),lV=kV.style.getPropertyValue((0,RG.O)("menu"));if(!iV&&""===lV)return VV.getBoundingClientRect().left;const fV=GV?(0,iK.k)(GV):()=>{},KV=KK(FV);kV.classList.remove((0,RG.L)("menu")),kV.style.removeProperty((0,RG.O)("menu"));const yV=VV.getBoundingClientRect().left;return KV(),fV(),iV&&kV.classList.add((0,RG.L)("menu")),""!==lV&&kV.style.setProperty((0,RG.O)("menu"),lV),yV}(VV,GV,kV)-FV.getBoundingClientRect().left-4)}px`;
              FV.style.getPropertyValue("--InGameHeaderMaxWidth") !== iV && FV.style.setProperty("--InGameHeaderMaxWidth", iV)
            };
            GV();
            const iV = new ResizeObserver(GV);
            iV.observe(VV), iV.observe(kV), window.addEventListener("resize", GV);
            const lV = () => lK.map((VV => document.documentElement.style.getPropertyValue(VV))).join();
            let fV = lV();
            const KV = new MutationObserver((() => {
              const VV = lV();
              VV !== fV && (fV = VV, GV())
            }));
            KV.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const yV = (0, LV.m)(RG.i, GV),
              IV = new MutationObserver((() => {
                (function(VV) {
                  if (fK().length > 0) return !0;
                  const GV = VV.querySelector(iK.g);
                  return null !== GV && (0, iK.o)(GV)
                })(VV) && GV()
              }));
            return IV.observe(VV, {
              childList: !0,
              subtree: !0
            }), () => {
              iV.disconnect(), KV.disconnect(), IV.disconnect(), yV(), window.removeEventListener("resize", GV);
              const FV = VV.querySelector(iK.g);
              FV && (0, iK.k)(FV)
            }
          },
          lV = () => kV.querySelector(".TopRightIconsContainer"),
          fV = lV();
        let KV;
        if (fV) KV = iV(fV);
        else {
          const VV = new MutationObserver((() => {
            const GV = lV();
            GV && (VV.disconnect(), KV = iV(GV))
          }));
          VV.observe(kV, {
            childList: !0,
            subtree: !0
          }), KV = () => {
            VV.disconnect()
          }
        }
        return () => {
          KV(), FV.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [GV, VV])
    }
    var IK = FV(3350),
      dK = FV(6638),
      XK = FV(2019),
      MK = FV(2223),
      LK = FV(2235),
      jK = FV(1475),
      RK = FV(3226),
      eK = FV(1870);
    const gK = 2e4,
      YK = 6e5,
      wK = new Set;

    function oK() {
      const {
        gameEntrySource: VV,
        loadingOverlayVisible: GV
      } = (0, wV.l)(["gameEntrySource", "loadingOverlayVisible"]), FV = (0, xV.g)("connectedGame", (VV => (0, RK.g)(VV) ? VV.lobbyName : null)), kV = (0, xV.i)("localPlayerAlive"), fV = (0, xV.g)("players", (VV => null !== VV.localId && void 0 !== VV.byId[VV.localId])), [KV, yV] = (0, lV.useState)(null);
      return !GV && kV && fV && null !== FV && KV !== FV && yV(FV), (0, lV.useEffect)((() => {
        if (!(0, RK.h)(VV) || null === KV || KV !== FV || wK.has(KV)) return;
        const GV = setTimeout((() => {
          wK.add(KV), async function(VV) {
            const GV = await jK.userContextManager.getCurrentUserContext();
            let FV;
            try {
              FV = (await XK.e.getWorldOwnerFriendOffer(GV)).owner
            } catch (lV) {
              return void console.warn("Couldn't ask who owns this world", lV)
            }
            if (!FV || (0, RK.n)(FV.name, Date.now())) return;
            const kV = FV;
            ! function(VV, GV) {
              const FV = Date.now() + YK;
              let kV = Date.now(),
                iV = 0;
              const lV = () => {
                const fV = Date.now(),
                  KV = jV.gameBridge.latest("connectedGame");
                KV.lobbyName !== VV || fV > FV || (null === KV.websocketUrl ? kV = 1 / 0 : kV === 1 / 0 && !wV.e.get("loadingOverlayVisible") && jV.gameBridge.latest("localPlayerAlive") && (kV = fV + gK), iV = fV < kV || !jV.gameBridge.latest("localPlayerAlive") || wV.e.get("isUiHidden") || wV.e.get("isUiHiddenByCamera") || (0, pV.isTypingInInput)() || wV.e.get("loadingOverlayVisible") || (0, lF.n)() || (0, IK.d)() || (0, eK.m)() ? 0 : iV + 1, iV >= 2 ? GV() : setTimeout(lV, 500))
              };
              lV()
            }(VV, (() => {
              (0, RK.e)(MK.c.getSocialState().friends, kV.name) || ((0, RK.k)(kV.name, Date.now()), LK.i.showWorldOwnerOffer(kV), (0, iV.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(KV).catch((VV => {
            console.error("Failed to offer the world's owner as a friend", VV)
          }))
        }), gK);
        return () => {
          clearTimeout(GV)
        }
      }), [VV, KV, FV]), null
    }
    FV(4044);
    var OK = FV(838),
      tK = FV(2954),
      qK = FV(42401),
      AK = FV(4632),
      TK = FV(3338),
      cK = FV(4039),
      pK = FV(6690);
    const aK = "dailyDropInGameAnnounced";

    function BK(VV) {
      const GV = OK.e.save_prompt_where_v1;
      return VV.signIn && ("hud_chip" === GV || "exit_sheet" === GV) && (0, tK.d)("signIn")
    }

    function mK() {
      const {
        userContext: VV
      } = (0, Pi.e)(), GV = (0, lV.useRef)(VV);
      GV.current = VV;
      const {
        health: FV,
        shield: kV
      } = (0, xV.i)("health");
      DK(FV), DK(kV), (0, qK.c)((() => {
        (0, TK.N)(Date.now())
      })), (0, lV.useEffect)((() => {
        let VV = 0;
        const FV = setInterval((() => {
          const FV = Date.now();
          "inGame" === wV.e.get("gameState") && jV.gameBridge.latest("localPlayerAlive") && !wV.e.get("loadingOverlayVisible") && !document.hidden && (0, TK.e)(1e3);
          const kV = (0, TK.D)();
          kV >= 18e4 && (0, TK.p)() && async function(VV) {
              var GV;
              return {
                signIn: !VV.isLoggedIn() && (0, cK.d)().length > 0 && await (0, tK.h)(),
                appDownload: null !== (0, tK.m)(),
                dailyDrop: "ready" === (null === (GV = (0, AK.m)(VV.dailyDrop, Date.now())) || void 0 === GV ? void 0 : GV.kind)
              }
            }(GV.current).then((VV => {
              (0, TK.Y)(VV),
              function(VV) {
                BK(VV) || VV.dailyDrop && (0, TK.y)("daily_drop_ingame_v1")
              }(VV)
            }), (VV => {
              console.error("Couldn't read who the in-game prompts may ask", VV)
            })), VV = (0, TK.J)(FV) ? 0 : VV + 1,
            function(VV, GV, FV, kV) {
              var iV;
              const lV = (0, TK.A)();
              if (null === lV || (0, TK.F)()) return;
              const fV = !VV.isLoggedIn(),
                KV = OK.e.save_prompt_where_v1;
              if (lV.signIn && fV && "hud_chip" === KV && GV >= 3e5 && !(0, TK.i)() && (0, TK.m)("signIn", "hud")) return void(0, TK._)(!0);
              if (fV && BK(lV)) return;
              if (!FV) return;
              const yV = VV.dailyDrop;
              if (null !== yV && lV.dailyDrop && "toast" === OK.e.daily_drop_ingame_v1 && GV >= 18e4 && "ready" === (null === (iV = (0, AK.m)(yV, kV)) || void 0 === iV ? void 0 : iV.kind) && OV.j.getItem(aK) !== yV.collected.length && (0, TK.s)()) return OV.j.setItem(aK, yV.collected.length), (0, AK.q)("daily_drop.shown", "toast"), void LK.i.showInGamePrompt("dailyDrop");
              if (GV < 6e5) return;
              const IV = lV.signIn && fV && (0, tK.d)("signIn");
              IV && (0, TK.y)("save_prompt_where_v1"), IV && "in_game" === KV && (0, TK.m)("signIn", "in_game") ? LK.i.showInGamePrompt("signIn") : lV.appDownload && !IV && ((0, TK.y)("app_prompt_ingame_v1"), "in_game" === OK.e.app_prompt_ingame_v1 && (0, TK.m)("appDownload", "in_game") && LK.i.showInGamePrompt("appDownload"))
            }(GV.current, kV, VV >= 2, FV)
        }), 1e3);
        return () => {
          clearInterval(FV)
        }
      }), []), (0, lV.useEffect)((() => (0, pK.c)()), []);
      const [iV, fV] = (0, lV.useState)(TK.M);
      return (0, lV.useEffect)((() => (fV((0, TK.M)()), (0, TK.R)((() => {
        fV((0, TK.M)())
      })))), []), !iV || VV.isLoggedIn() ? null : (0, XV.jsx)(CK, {})
    }

    function DK(VV) {
      const GV = (0, lV.useRef)(null),
        FV = !(0, Vf.i)();
      (0, lV.useEffect)((() => (0, Vf.m)((() => {
        GV.current = null
      }))), []), (0, lV.useEffect)((() => {
        var kV;
        FV && null !== VV && !0 === (null === (kV = GV.current) || void 0 === kV ? void 0 : kV.own) && VV < GV.current.value && (0, TK.N)(Date.now()), GV.current = null === VV ? null : {
          value: VV,
          own: FV
        }
      }), [VV, FV])
    }

    function CK() {
      const {
        t: VV
      } = (0, tV.D)(), {
        menuStack: GV,
        isTouchScreen: FV
      } = (0, wV.l)(["menuStack", "isTouchScreen"]), kV = GV.length > 0;
      if (kV && FV) return null;
      const iV = (0, XV.jsxs)("div", {
        className: kV ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, XV.jsxs)(Ti.h, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, TK.u)() && (0, TK.U)("prompt.accept", "hud", "signIn"), (0, cK.i)("hud")
          },
          children: [(0, XV.jsx)(JV.e, {
            name: "shield"
          }), VV("savePrompt:chip")]
        }), (0, XV.jsx)(Ti.W, {
          className: "SaveProgressChipClose",
          ariaLabel: VV("savePrompt:close"),
          onClick: () => {
            (0, TK.U)("prompt.dismiss", "hud", "signIn"), (0, TK._)(!1)
          },
          children: (0, XV.jsx)(JV.e, {
            name: "xmark"
          })
        })]
      });
      return kV ? (0, pF.createPortal)(iV, document.body) : iV
    }
    var UK = FV(2795);
    const JK = (0, lV.memo)((function(VV) {
        let {
          durationMs: GV,
          endsAtMs: FV
        } = VV;
        const [, kV] = (0, lV.useReducer)((VV => VV + 1), 0), iV = null === FV ? GV : Math.max(FV - Date.now(), 0);
        return (0, lV.useEffect)((() => {
          if (null === FV || iV <= 0) return;
          const VV = setTimeout(kV, iV - 1e3 * (Math.ceil(iV / 1e3) - 1));
          return () => {
            clearTimeout(VV)
          }
        })), (0, XV.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, PV.U)(iV)
        })
      })),
      EK = (0, lV.memo)((function() {
        const VV = (0, xV.i)("localEffects");
        return (0, XV.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(VV).map((VV => {
            let [GV, {
              icon: FV,
              displayName: kV,
              durationMs: iV,
              endsAtMs: lV,
              level: fV
            }] = VV;
            return (0, XV.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, XV.jsx)(UK.d, {
                icon: FV,
                className: "EffectInfoIcon"
              }), (0, XV.jsxs)("div", {
                className: KV()("EffectInfoRightSide", {
                  Untimed: null === iV
                }),
                children: [(0, XV.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, XV.jsx)(dV.c, {
                    text: null !== kV && void 0 !== kV ? kV : GV,
                    className: "EffectInfoName SmallTextBold"
                  }), fV > 1 && (0, XV.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, PV.A)(fV)
                  })]
                }), null !== iV && (0, XV.jsx)(JK, {
                  durationMs: iV,
                  endsAtMs: lV
                })]
              })]
            }, GV)
          })), (0, XV.jsx)(ei.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var uK = FV(2899),
      rK = FV(7025);

    function ZK(VV) {
      let {
        className: GV,
        style: FV,
        vw: kV,
        maxPx: iV,
        children: lV
      } = VV;
      console.assert("number" === typeof kV && "number" === typeof iV, "vw and maxPx passed to Text must be numbers");
      const fV = window.innerWidth * (kV / 100) > iV ? `${iV}px` : `${kV}vw`;
      return (0, XV.jsx)("div", {
        className: GV,
        style: {
          ...FV,
          fontSize: fV
        },
        children: lV
      })
    }
    var WK = FV(42405);

    function vK(VV) {
      let {
        tasks: GV,
        lastDisplayedTasks: FV
      } = VV;
      return (0, XV.jsx)(XV.Fragment, {
        children: Object.keys(GV).map((VV => (0, XV.jsx)(SK, {
          task: GV[VV],
          lastDisplayedAs: FV[VV]
        }, GV[VV].text)))
      })
    }

    function SK(VV) {
      let {
        task: GV,
        lastDisplayedAs: FV
      } = VV;
      const [kV, iV] = (0, lV.useState)(null !== FV && void 0 !== FV && FV.progress ? FV.progress / GV.goal : 0), [fV, KV] = (0, lV.useState)(!1), [yV, IV] = (0, lV.useState)(GV.claimed || !1);
      return (0, lV.useEffect)((() => {
        iV(GV.progress / GV.goal)
      }), [GV.progress, GV.goal]), yV ? null : (0, XV.jsxs)("div", {
        className: "Task",
        children: [(0, XV.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, XV.jsx)(ZK, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: GV.text
          })
        }), GV.progress < GV.goal ? (0, XV.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== kV ? (0, XV.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * kV + "%"
            }
          }) : null, (0, XV.jsx)("div", {
            className: "TaskProgressText",
            children: `${GV.progress}/${GV.goal}`
          })]
        }) : (0, XV.jsx)(Ti.h, {
          className: "ClaimRewardButton",
          onClick: () => {
            KV(!0)
          },
          children: (0, XV.jsx)(ZK, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), fV ? (0, XV.jsx)(PK, {
          task: GV,
          close: () => {
            GV.claimed = !0, IV(!0), KV(!1)
          }
        }) : null]
      })
    }

    function PK(VV) {
      let {
        task: GV,
        close: FV
      } = VV;
      const [kV, iV] = (0, lV.useState)({}), [fV, KV] = (0, lV.useState)("closed");
      (0, lV.useEffect)((() => {
        let VV;
        return "animStart" === fV && (VV = setTimeout((() => {
          KV("animEnd")
        }), 700)), () => {
          clearTimeout(VV)
        }
      }), [fV]), (0, WK.e)((() => {
        jV.gameBridge.send("completeTask", GV.text)
      }));
      const yV = (0, oV.l)("currencyAmounts");
      return (0, XV.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === fV)
            if (0 === GV.rewards.length) FV(), jV.gameBridge.send("completeTask", GV.text);
            else {
              const VV = {
                ...mi.b.get("currencyAmounts")
              };
              for (const GV in kV) VV[GV] = {
                ...VV[GV],
                amount: VV[GV].amount + kV[GV]
              };
              mi.b.apply({
                currencyAmounts: VV
              }), KV("closed")
            }
          else "closed" === fV && (iV(GV.rewards.pop()), KV("animStart"))
        },
        children: [(0, XV.jsx)("img", {
          className: "Chest",
          alt: "closed" !== fV ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==fV?"open":"closed"}.png`
        }), (0, XV.jsx)("div", {
          className: "Rewards",
          children: "closed" !== fV ? Object.keys(kV).map((VV => {
            const GV = null === yV || void 0 === yV ? void 0 : yV[VV];
            return !GV || GV.hidden ? null : (0, XV.jsxs)("div", {
              className: "Reward",
              children: [(0, XV.jsx)(JV.e, {
                name: GV.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: GV.iconColour
                }
              }), (0, XV.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === fV ? 0 : kV[VV]
              })]
            }, VV)
          })) : null
        }), "animStart" === fV ? (0, XV.jsx)(HK, {}) : null, (0, XV.jsx)("div", {
          className: "ChestsLeft",
          children: GV.rewards.length
        })]
      })
    }

    function HK() {
      const [VV, GV] = (0, lV.useState)(0);
      (0, lV.useEffect)((() => {
        GV(1)
      }), []);
      return (0, XV.jsx)(XV.Fragment, {
        children: Array.from({
          length: 40
        }).map(((GV, FV) => (0, XV.jsx)(JV.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * VV * Math.cos(FV / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * VV * Math.sin(FV / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === VV ? 1 : 0
          }
        }, FV)))
      })
    }

    function nK() {
      setTimeout((() => {
        const VV = new Image,
          GV = new Image;
        VV.src = "/textures/miscImages/Treasure Chest open.png", GV.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    wV.e.get("requiredLibrariesLoaded") ? nK() : LV.i.subscribe("requiredLibrariesLoaded", nK);
    var xK = FV(5288),
      sK = FV(1988);

    function NK(VV) {
      var GV, FV;
      let {
        byId: kV,
        localId: iV
      } = VV;
      return null === iV ? null : null !== (GV = null === (FV = kV[iV]) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : null
    }

    function zK(VV) {
      let {
        lbStats: GV,
        storedState: FV = {}
      } = VV;
      const {
        userContext: kV
      } = (0, Pi.e)(), iV = (0, xV.g)("players", NK), [fV, KV] = (0, lV.useState)(FV.selectedCat || (null === GV || void 0 === GV ? void 0 : GV[0]) || null), [yV, MV] = (0, lV.useState)(FV.selectedTimeframe || "Today"), [LV, RV] = (0, lV.useState)(null);
      (0, lV.useEffect)((() => {
        null === fV && null !== GV && GV.length > 0 && KV(GV[0])
      }), [GV, fV]);
      const [eV, gV] = (0, lV.useState)(FV.seeingTop || !1), [YV, wV] = (0, lV.useState)(!1), oV = (0, lV.useRef)(null), OV = (0, lV.useCallback)((() => {
        null !== fV && null !== yV && (oV.current = {
          category: fV.value,
          timeframe: yV,
          seeTop: eV
        }, jV.gameBridge.send("requestLeaderboard", {
          category: fV.value,
          timeframe: yV,
          seeTop: eV
        }), qV(!0), pV && aV(null))
      }), [fV, yV, FV, eV]);
      (0, lV.useEffect)((() => {
        OV(), FV.selectedCat = fV, FV.selectedTimeframe = yV, FV.seeingTop = eV
      }), [fV, yV, FV, eV, OV]), (0, lV.useEffect)((() => {
        if ((null === LV || void 0 === LV ? void 0 : LV.length) > 0)
          if (eV) eV && wV(null === AV(LV));
          else {
            for (const VV of LV)
              if (1 === VV.place) return void wV(!1);
            wV(!0)
          }
      }), [LV, eV]), (0, IV.d)("leaderboardResponse", (VV => {
        let {
          category: GV,
          timeframe: FV,
          seeTop: kV,
          data: iV
        } = VV;
        const lV = oV.current;
        GV === (null === lV || void 0 === lV ? void 0 : lV.category) && FV === lV.timeframe && kV === lV.seeTop && (RV(iV), qV(!1))
      }));
      const [tV, qV] = (0, lV.useState)(!0);

      function AV(VV) {
        const GV = NK(jV.gameBridge.latest("players"));
        for (let FV = 0; FV < VV.length; FV++)
          if (VV[FV].name === GV) return VV[FV].place;
        return null
      }
      const [TV, cV] = (0, lV.useState)(!1), [pV, aV] = (0, lV.useState)(null);
      return (0, lV.useEffect)((() => {
        if (LV && !TV) {
          const VV = AV(LV);
          null !== VV && VV < (FV.lastSeenPlayerPlace || 0) && aV(FV.lastSeenPlayerPlace - VV), cV(!0)
        }
      }), [LV, FV, TV]), (0, lV.useEffect)((() => () => {
        (null === LV || void 0 === LV ? void 0 : LV.length) > 0 && (FV.lastSeenPlayerPlace = AV(LV))
      }), [LV, FV]), kV.isLoggedIn() ? (0, XV.jsxs)(XV.Fragment, {
        children: [(0, XV.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, XV.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, XV.jsx)(xK.b, {
              options: GV,
              value: fV,
              onChange: VV => {
                KV(VV)
              }
            })
          }), (0, XV.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, XV.jsx)(xK.b, {
              options: PV.rc,
              value: yV,
              onChange: VV => {
                MV(VV.label)
              }
            })
          }), YV ? (0, XV.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              gV(!eV)
            },
            children: eV ? "See Yourself" : "See Top"
          }) : null]
        }), (0, XV.jsx)("div", {
          className: "LBTableWrapper",
          children: tV ? (0, XV.jsx)("div", {
            className: "LoaderContainer",
            children: (0, XV.jsx)(sK.c, {})
          }) : null === pV ? (0, XV.jsxs)("table", {
            className: "LBTable",
            children: [(0, XV.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, XV.jsxs)("tr", {
                children: [(0, XV.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, XV.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, XV.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: fV.label.toUpperCase()
                })]
              })
            }), (0, XV.jsx)("tbody", {
              children: LV.map((VV => (0, XV.jsxs)("tr", {
                className: "LBTableTR " + (VV.name === iV ? "LBTableTRYou" : ""),
                children: [(0, XV.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${VV.place}`
                }), (0, XV.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, XV.jsx)(dV.c, {
                    text: [{
                      entityName: VV.name
                    }]
                  })
                }), (0, XV.jsx)("td", {
                  className: "LBTableTD",
                  children: VV.stat
                })]
              }, VV.place)))
            })]
          }) : (0, XV.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              aV(null)
            },
            children: (0, XV.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, XV.jsx)("div", {
                className: "TriangleUp"
              }), (0, XV.jsx)("div", {
                className: "LBIncreaseText",
                children: `${pV} Place${pV>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, XV.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, XV.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, XV.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var bK = FV(4485);
    const hK = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        onClose: FV
      } = VV;
      (0, cV.d)();
      const kV = (0, oV.l)("_tasks"),
        iV = (0, oV.l)("_availableLeaderboards"),
        [fV, KV] = (0, lV.useState)({});
      kV && Object.keys(kV).length > 0 && 0 === Object.keys(fV).length && KV(kV);
      const [yV] = (0, lV.useState)({
        tasks: {},
        leaderboard: {}
      }), IV = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!kV && Object.keys(kV).length > 0,
          content: (0, XV.jsx)(vK, {
            tasks: kV,
            lastDisplayedTasks: fV
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === iV || void 0 === iV ? void 0 : iV.length) > 0,
          content: (0, XV.jsx)(zK, {
            lbStats: iV,
            storedState: yV.leaderboard
          })
        }
      };

      function dV() {
        for (const VV in IV)
          if (IV[VV].getIsDefined()) return VV;
        return null
      }
      const [MV, LV] = (0, lV.useState)(dV());

      function jV() {
        KV({
          ...kV
        }), FV()
      }(0, lV.useEffect)((() => {
        MV || LV(dV())
      }), [dV()]), (0, rK.d)(!0, MV && GV), (0, lV.useEffect)((() => {
        GV && !MV && (console.log("CLOSE"), jV())
      }), [GV, MV]);
      const [RV, eV] = (0, lV.useState)(!1);
      return (0, lV.useEffect)((() => {
        GV && MV && !RV && eV(!0)
      }), [GV, RV, MV]), (0, lV.useEffect)((() => {
        !RV && kV && "tasks" !== MV && LV("tasks")
      }), [RV, kV, MV]), (0, XV.jsx)(XV.Fragment, {
        children: MV ? (0, XV.jsx)(ai.c, {
          className: "RetentionFeaturesWrapper",
          show: GV,
          children: (0, XV.jsxs)(Oi.d, {
            close: jV,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, XV.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, XV.jsx)(Vy, {}), (0, XV.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, XV.jsx)(QK, {
                  setCategory: LV,
                  menuCategories: IV,
                  selectedCat: MV
                }), (0, XV.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: IV[MV].content
                })]
              })]
            }), (0, XV.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: kF.featureFlags.useDiscord && (0, XV.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, XV.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, XV.jsx)(Gy, {
                    tasks: kV
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function QK(VV) {
      let {
        selectedCat: GV,
        setCategory: FV,
        menuCategories: kV
      } = VV;
      return (0, XV.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(kV).map((VV => kV[VV].getIsDefined() ? (0, XV.jsx)(qi.e, {
          level: 2,
          className: "MenuHeaderCategory " + (VV === GV ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            FV(VV)
          },
          children: kV[VV].Title
        }, VV) : null))
      })
    }

    function Vy() {
      const VV = (0, oV.l)("currencyAmounts");
      return (0, XV.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== VV && void 0 !== VV ? VV : {}).map((GV => {
          const FV = VV[GV];
          return FV.hidden ? null : (0, XV.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, XV.jsx)(JV.e, {
              name: FV.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: FV.iconColour
              }
            }), (0, XV.jsx)("div", {
              className: "UiCurrencyAmount",
              children: FV.amount
            })]
          }, GV)
        }))
      })
    }

    function Gy(VV) {
      let {
        tasks: GV
      } = VV;
      return (0, XV.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          OV.j.setItem("DiscordPressed", !0), jV.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, bK.c)("discord_visit"), "joinDiscord" in GV && LV.i.wX("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, XV.jsx)(JV.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, XV.jsx)(uK.e, {})]
      })
    }
    var Fy = FV(39135),
      ky = FV(7126),
      iy = FV(453),
      ly = FV(1598),
      fy = FV(1878),
      Ky = FV(5574),
      yy = FV(3078),
      Iy = FV(3165),
      dy = FV(2703),
      Xy = FV(1628),
      My = FV(42411),
      Ly = FV(42419),
      jy = FV(42426);

    function Ry() {
      return (0, XV.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((VV, GV) => (0, XV.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, XV.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, XV.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, XV.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, XV.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, XV.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, GV)))
      })
    }
    var ey = FV(42433),
      gy = FV(42436),
      Yy = FV(5457);

    function wy(VV) {
      let {
        playersHere: GV,
        exclude: FV,
        JC: kV
      } = VV;
      const {
        t: iV
      } = (0, tV.D)(), fV = (0, Yy.g)(Yy.f), [KV, yV] = (0, lV.useState)([]), IV = [], dV = (VV, GV) => {
        const kV = [...FV, ...IV.map((VV => VV.player.name))];
        IV.length < 3 && !(0, Ly.g)(kV, VV.name) && IV.push({
          player: VV,
          status: GV
        })
      };
      for (const lV of GV) dV((0, gy.k)(lV.name, lV.cosmetics, lV.ranks), iV("worldSocial:inThisWorld"));
      if ("loaded" === fV.state.status)
        for (const lV of fV.state.recentPlayers) lV.preview.name && !lV.preview.isError && dV({
          ...lV.preview,
          location: {
            status: "offline"
          }
        }, iV("worldSocial:playedWithYou"));
      const MV = VV => {
        yV((GV => [...GV, VV])), kV(VV).finally((() => {
          yV((GV => GV.filter((GV => GV !== VV))))
        }))
      };
      return (0, XV.jsx)(XV.Fragment, {
        children: IV.map(((VV, GV) => {
          let {
            player: FV,
            status: kV
          } = VV;
          return (0, XV.jsx)(gy.h, {
            zIndex: IV.length - GV,
            player: FV,
            status: kV,
            onSendFriendRequest: () => {
              MV(FV.name)
            },
            actions: (0, XV.jsx)(fy.i, {
              tooltipInner: (0, XV.jsx)(XV.Fragment, {
                children: iV("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, XV.jsx)(Ti.d, {
                className: "FriendRequestButton",
                disabled: KV.includes(FV.name),
                ariaLabel: `${iV("recentPlayers:addFriend")} ${FV.name}`,
                onClick: () => {
                  MV(FV.name)
                },
                children: (0, XV.jsx)(JV.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${FV.name}`)
        }))
      })
    }
    var oy = FV(42449),
      Oy = FV(3090),
      ty = FV(786),
      qy = FV(7114);
    const Ay = ["auto", "auto_existing"];

    function Ty(VV) {
      return Ay.includes(VV)
    }

    function cy(VV, GV) {
      const FV = (0, ty.ib)(VV);
      return null !== GV && (0, ty.ib)(GV) === FV || (0, qy.b)().some((VV => (0, ty.ib)(VV.name) === FV))
    }
    const py = new Set;

    function ay(VV) {
      return `worldSocialSeen:${VV}`
    }

    function By(VV) {
      return !VV || py.has(VV) || !0 === OV.j.getItem(ay(VV))
    }

    function my(VV) {
      VV && !py.has(VV) && (py.add(VV), OV.j.setItem(ay(VV), !0))
    }
    var Dy = FV(4314),
      Cy = FV(4316);

    function Uy(VV) {
      let {
        show: GV,
        onClose: FV,
        opener: kV
      } = VV;
      const {
        lobbyName: fV,
        shownLobbyName: KV
      } = (0, xV.i)("connectedGame");
      return (0, lV.useEffect)((() => {
        GV && (0, iV.reportAnalyticsClick)({
          id: "world_social.open",
          value: kV
        })
      }), [GV]), (0, XV.jsx)(Oi.d, {
        show: GV && null !== fV,
        close: FV,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== kV,
        children: GV && null !== fV && (0, XV.jsx)(Jy, {
          lobbyName: fV,
          worldCode: null !== KV && void 0 !== KV ? KV : fV,
          onClose: FV
        }, fV)
      })
    }

    function Jy(VV) {
      var GV;
      let {
        lobbyName: FV,
        worldCode: kV,
        onClose: fV
      } = VV;
      const {
        t: KV
      } = (0, tV.D)(), yV = (0, lV.useRef)(null), {
        settings: IV,
        unconfirmed: dV,
        loading: MV,
        change: LV,
        retry: jV
      } = (0, My.j)(FV), RV = (0, MK.j)(), eV = (0, xV.i)("players"), gV = (0, xV.i)("hiddenPlayerNames"), [YV, wV] = (0, lV.useState)([]), [oV, OV] = (0, lV.useState)([]), [qV, AV] = (0, lV.useState)(!1), TV = (0, Dy.e)(), cV = (0, lV.useMemo)((() => {
        var VV, GV;
        const FV = null === eV.localId ? null : null !== (VV = null === (GV = eV.byId[eV.localId]) || void 0 === GV ? void 0 : GV.name) && void 0 !== VV ? VV : null;
        return eV.ids.flatMap((VV => {
          const GV = eV.byId[VV];
          return null !== GV && void 0 !== GV && GV.name && GV.name !== FV ? [{
            name: GV.name,
            cosmetics: GV.cosmetics,
            ranks: GV.ranks
          }] : []
        }))
      }), [eV]), pV = (0, lV.useMemo)((() => (0, Ly.f)(RV.friends, FV, cV.map((VV => VV.name)))), [RV.friends, FV, cV]), aV = kF.featureFlags.canSeeRealPlayerNames ? cV.filter((VV => null === (0, Xy.e)(VV.name, gV))) : [], BV = null !== IV && void 0 !== IV && IV.canManage ? IV : null, mV = null !== BV, DV = null !== (GV = null === IV || void 0 === IV ? void 0 : IV.visibility) && void 0 !== GV ? GV : null, CV = "whitelist" === (null === BV || void 0 === BV ? void 0 : BV.visibility), UV = "private" === DV || "whitelist" === DV && !mV, {
        userContext: EV
      } = (0, Pi.e)();
      (0, lV.useEffect)((() => {
        mV && cy(FV, EV.getPersonalWorldLobbyName()) && my(EV.whamm)
      }), [mV, FV, EV]);
      const uV = UV ? KV("whitelist" === DV ? "socialBar:inviteWorldManagersOnly" : mV ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        rV = null === uV;
      (0, lV.useEffect)((() => UV ? void 0 : LK.i.quietFriendAdded()), [UV]), (0, lV.useEffect)((() => LK.i.quietFriendRequests()), []);
      const ZV = (0, lV.useRef)(!1);
      (0, lV.useEffect)((() => {
        const VV = yV.current,
          GV = !ZV.current;
        ZV.current = !0;
        const FV = null === document.activeElement || document.activeElement === document.body;
        null !== VV && void 0 !== VV && VV.contains(document.activeElement) || !GV && !FV || (0, qF.h)() || null === VV || void 0 === VV || VV.focus({
          preventScroll: !0
        })
      }), [rV]), (0, lV.useEffect)((() => {
        const VV = VV => {
          "Escape" !== VV.key || null !== document.activeElement && document.activeElement !== document.body || fV()
        };
        return document.addEventListener("keydown", VV), () => {
          document.removeEventListener("keydown", VV)
        }
      }), [fV]);
      const WV = RV.loading && 0 === RV.friends.length,
        vV = RV.friends.flatMap((VV => VV.name ? [VV.name] : [])),
        SV = YV.filter((VV => !(0, Ly.g)(vV, VV))),
        PV = pV.length + 3,
        HV = SV.length + PV,
        nV = qV ? RV.requests : RV.requests.slice(0, 1),
        sV = async function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const FV of (0, Ly.j)(VV, ky.z)) {
            if (!await LV({
                whitelistAdd: FV
              }, (VV => (0, Ly.q)(VV, FV, !0)), {
                quiet: GV
              })) return !1
          }
          return !0
        }, NV = VV => {
          if (CV && BV) return {
            on: (0, Ly.g)(BV.whitelist, VV),
            onChange: GV => {
              (0, iV.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: GV ? "on" : "off"
              }), LV(GV ? {
                whitelistAdd: [VV]
              } : {
                whitelistRemove: VV
              }, (FV => (0, Ly.q)(FV, [VV], GV)))
            }
          }
        }, zV = async (VV, GV) => {
          (0, iV.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: GV
          });
          const FV = await (0, Iy.g)(VV, "world_social");
          return (0, Iy.c)(FV, VV, {
            announceSent: !1
          }), "failed" !== FV.kind && ("sent" === FV.kind && wV((GV => (0, Ly.g)(GV, VV) ? GV : [...GV, VV])), CV && await sV([VV]), !0)
        };
      return (0, XV.jsxs)(qi.e, {
        level: 3,
        surface: "panel",
        ref: yV,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: VV => {
          VV.target === VV.currentTarget && " " === VV.key && VV.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, XV.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, XV.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: KV("worldSocial:title")
          }), (0, XV.jsx)(Ti.g, {
            className: "WorldSocialClose",
            onClick: fV
          })]
        }), (0, XV.jsx)(jy.d, {
          worldCode: kV,
          message: uV,
          discordInvite: (0, Ji.isDiscordClient)(),
          pending: dV
        }), null === IV && !MV && (0, XV.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: jV,
          children: KV("worldSocial:loadFailed")
        }), mV && null !== DV && (0, XV.jsx)(ey.b, {
          visibility: DV,
          onPick: VV => {
            (async VV => {
              if (VV === DV) return;
              (0, iV.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: VV
              });
              const GV = [...Oy.g.getRecentlyInvited(FV), ...oV],
                kV = "whitelist" === VV && IV ? (0, Ly.d)(pV, GV, IV.whitelist) : [];
              await LV({
                setVisibility: VV
              }, (GV => ({
                ...GV,
                visibility: VV
              }))) && await sV(kV)
            })(VV)
          }
        }), RV.requests.length > 0 && (0, XV.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, XV.jsx)(Ky.g, {
            label: (0, XV.jsxs)(XV.Fragment, {
              children: [(0, XV.jsx)(JV.e, {
                name: dy.h
              }), " ", KV("socialBar:requests")]
            }),
            meta: (0, XV.jsxs)(XV.Fragment, {
              children: [RV.requests.length, RV.requests.length === ly.n && (0, XV.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: KV("socialBar:limitReached")
              }), !qV && RV.requests.length > 1 && (0, XV.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  AV(!0)
                },
                children: KV("worldSocial:moreRequests", {
                  count: RV.requests.length - 1
                })
              })]
            })
          }), (0, XV.jsx)("div", {
            className: "PlayerRows",
            children: nV.map(((VV, GV) => (0, XV.jsx)(gy.h, {
              zIndex: nV.length - GV,
              player: VV,
              actions: (0, XV.jsxs)(XV.Fragment, {
                children: [(0, XV.jsx)(fy.i, {
                  tooltipInner: (0, XV.jsx)(XV.Fragment, {
                    children: KV("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, XV.jsx)(Ti.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${KV("general:accept")} ${VV.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Iy.f)(VV.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, XV.jsx)(JV.e, {
                      name: "check"
                    })
                  })
                }), (0, XV.jsx)(fy.i, {
                  tooltipInner: (0, XV.jsx)(XV.Fragment, {
                    children: KV("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, XV.jsx)(Ti.e, {
                    className: "FriendRequestButton",
                    ariaLabel: `${KV("general:decline")} ${VV.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Iy.f)(VV.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, XV.jsx)(JV.e, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${VV.name}`)))
          })]
        }), (0, XV.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, XV.jsx)(Ky.g, {
            label: (0, XV.jsxs)(XV.Fragment, {
              children: [(0, XV.jsx)(JV.e, {
                name: dy.e
              }), " ", KV("socialBar:friends")]
            }),
            meta: RV.loaded && !UV ? RV.friends.length : void 0
          }), (0, XV.jsx)(oy.b, {
            label: KV("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: KV("worldSocial:addFriendPlaceholder"),
            onSubmit: async VV => await zV(VV, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), WV && (0, XV.jsx)(Ry, {}), !WV && (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsxs)("div", {
              className: "PlayerRows",
              children: [SV.map(((VV, GV) => (0, XV.jsx)(gy.h, {
                zIndex: HV - GV,
                player: (0, gy.k)(VV, null),
                status: KV("worldSocial:requestSent"),
                PX: NV(VV)
              }, `request:${VV}`))), !UV && pV.map(((VV, GV) => (0, XV.jsx)(gy.d, {
                zIndex: PV - GV,
                row: VV,
                PX: NV(VV.friend.name),
                canInvite: (0, Ly.b)(IV) && "here" !== VV.place,
                pending: dV,
                invited: oV.includes(VV.friend.name),
                onInvite: () => {
                  (async VV => {
                    (0, iV.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const GV = () => {
                      OV((GV => GV.filter((GV => GV !== VV))))
                    };
                    OV((GV => [...GV, VV]));
                    const kV = (0, Ly.n)(IV, VV);
                    if ("none" !== kV) {
                      const FV = sV([VV], "quiet" === kV);
                      if ("required" === kV && !await FV) return void GV()
                    }
                    await (0, yy.n)(VV, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (Oy.g.record(FV, VV), setTimeout(GV, iy.w)) : GV()
                  })(VV.friend.name)
                }
              }, VV.friend.name))), RV.loaded && 0 === RV.friends.length && (0, XV.jsx)(wy, {
                playersHere: aV,
                exclude: YV,
                JC: VV => zV(VV, "suggestion")
              })]
            }), CV && RV.loaded && 0 === RV.friends.length && 0 === SV.length && (0, XV.jsx)("div", {
              className: "WorldSocialEmpty",
              children: KV("worldSocial:whitelistNoFriends")
            })]
          })]
        }), TV && (0, XV.jsxs)(Ti.W, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Cy.c)({
              page: "players",
              source: "invite_popup"
            }), fV()
          },
          children: [(0, XV.jsx)(JV.e, {
            name: "users-gear"
          }), " ", KV("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Ey = FV(4349);

    function uy(VV) {
      let {
        show: GV,
        onClose: FV,
        option: kV
      } = VV;
      const iV = (0, xV.g)("connectedGame", (VV => (0, Ey.d)(VV) ? VV.lobbyName : null));
      return function(VV) {
        const {
          gameEntrySource: GV,
          loadingOverlayVisible: FV
        } = (0, wV.l)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: kV
        } = (0, Pi.e)(), iV = (0, xV.i)("localPlayerAlive"), fV = (0, xV.g)("players", (VV => null !== VV.localId && void 0 !== VV.byId[VV.localId])), KV = (0, eV.k)(), yV = (0, lV.useRef)(null), IV = (0, lV.useRef)(null), dV = "worldCreation" === GV, XV = kV.whamm, MV = kV.getPersonalWorldLobbyName();
        (0, lV.useEffect)((() => {
          var GV;
          null !== VV && (null === (GV = IV.current) || void 0 === GV ? void 0 : GV.lobbyName) !== VV && null !== vy(VV, dV, XV, MV) && (IV.current = (0, My.g)(VV))
        }), [dV, VV, XV, MV]), (0, lV.useEffect)((() => {
          if (null !== VV && (!FV && iV && fV)) return KV.whenShown((() => {
            var GV;
            const FV = yV.current === VV ? null : vy(VV, dV, XV, MV);
            if (null === FV) return;
            const kV = (null === (GV = IV.current) || void 0 === GV ? void 0 : GV.lobbyName) === VV ? IV.current : (0, My.g)(VV);
            IV.current = null, yV.current = VV,
              function(VV, GV, FV, kV) {
                const {
                  lobbyName: iV
                } = VV, lV = () => {
                  ! function(VV, GV) {
                    if (!xy()) return void GV(!0);
                    const FV = performance.now() + Hy;
                    let kV = 0;
                    const iV = () => {
                      kV = xy() ? 0 : kV + 1, kV >= 2 ? GV(!0) : !ny(VV) || performance.now() > FV ? GV(!1) : setTimeout(iV, Py)
                    };
                    setTimeout(iV, Py)
                  }(iV, (lV => {
                    var fV;
                    kV();
                    const KV = "auto_existing" === GV && By(FV);
                    lV && ny(iV) && !Zy(iV) && !KV && (Sy(VV) ? Wy(iV) : (Wy(iV), my(FV), (0, My.c)(VV), IG.f.toggleDialog("inviteLink", GV), "inviteLink" !== (null === (fV = IG.f.topDialog()) || void 0 === fV ? void 0 : fV.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === GV && !Sy(VV)) return void lV();
                VV.response.then((VV => {
                  if (!("error" in VV)) return VV.settings.canManage ? void lV() : (Wy(iV), void kV());
                  kV()
                }))
              }(kV, FV, XV, (() => {
                yV.current === VV && (yV.current = null)
              }))
          }))
        }), [KV, dV, FV, VV, iV, fV, XV, MV])
      }(iV), (0, lV.useEffect)((() => {
        GV && null !== iV && Wy(iV)
      }), [GV, iV]), null !== iV ? (0, XV.jsx)(Uy, {
        show: GV,
        onClose: FV,
        opener: Ty(kV) ? kV : "icon"
      }) : (0, XV.jsx)(Fy.c, {
        show: GV,
        onClose: FV
      })
    }
    const ry = new Set;

    function Zy(VV) {
      return ry.has(VV) || !!OV.m.getItem(`worldSocialShown:${VV}`)
    }

    function Wy(VV) {
      ry.add(VV), OV.m.setItem(`worldSocialShown:${VV}`, !0)
    }

    function vy(VV, GV, FV, kV) {
      return Zy(VV) ? null : function(VV) {
        let {
          justMade: GV,
          playerId: FV,
          lobbyName: kV,
          personalWorld: iV
        } = VV;
        return GV ? "auto" : !By(FV) && cy(kV, iV) ? "auto_existing" : null
      }({
        justMade: GV,
        playerId: FV,
        lobbyName: VV,
        personalWorld: kV
      })
    }

    function Sy(VV) {
      let {
        answer: GV
      } = VV;
      return null !== GV && "settings" in GV && !GV.settings.canManage
    }
    const Py = 500,
      Hy = 3e4;

    function ny(VV) {
      return "inGame" === wV.e.get("gameState") && jV.gameBridge.latest("connectedGame").lobbyName === VV
    }

    function xy() {
      return (0, qF.h)() || wV.e.get("loadingOverlayVisible") || (0, lF.n)()
    }
    var sy = FV(41595),
      Ny = FV(6152),
      zy = FV(2619),
      by = FV(6143);

    function hy(VV, GV, FV) {
      return by.e.overridesTexture(VV) ? by.e.getTexture(VV, GV).url : FV
    }
    var Qy = FV(14136);
    const VI = (VV, GV) => {
        (0, lV.useEffect)((() => {
          setTimeout((() => {
            VV && VV.current && VV.current.focus()
          }), 1)
        }), [GV])
      },
      GI = (0, lV.memo)((function(VV) {
        let {
          isInputActive: GV,
          onClose: FV,
          onChange: kV,
          textAreaRef: iV,
          fontSize: lV,
          lineHeight: fV,
          currText: KV
        } = VV;
        return (0, XV.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, XV.jsx)("img", {
            src: hy("board_full", Ny.f.BLOCK, Qy),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, XV.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: KV,
            ref: iV,
            style: {
              fontSize: `${lV}rem`,
              lineHeight: `${fV}rem`
            },
            onKeyDown: VV => {
              "Escape" !== VV.key && (VV.stopPropagation(), "Tab" === VV.key && function(VV) {
                VV.preventDefault();
                const GV = VV.target,
                  {
                    value: FV
                  } = GV;
                let kV = GV.selectionStart,
                  iV = GV.selectionEnd,
                  lV = FV.slice(kV, iV);
                if (!lV.includes("\n") && !VV.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; kV > 0 && "\n" !== FV[kV - 1];) kV--;
                const fV = "\n" === FV[iV - 1];
                fV && iV--;
                lV = FV.slice(kV, iV);
                const KV = lV.split("\n").map((GV => VV.shiftKey ? GV.replace(/^\t/, "") : "\t" + GV)).join("\n");
                if (VV.shiftKey && FV.slice(kV, iV) === KV) return;
                let {
                  selectionStart: yV
                } = GV;
                GV.setSelectionRange(kV, iV), yV > kV && (!VV.shiftKey || "\t" === lV[0]) && (yV += VV.shiftKey ? -1 : 1);
                iV = kV + KV.length + (fV ? 1 : 0), document.execCommand("insertText", !1, KV), GV.setSelectionRange(yV, iV)
              }(VV), (0, zy.w)(VV.code) && FV())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kV
          })]
        })
      }));

    function FI(VV) {
      return 1.3 * VV
    }
    const kI = (0, lV.memo)((function(VV) {
        let {
          show: GV,
          onOpen: FV,
          onClose: kV
        } = VV;
        const [iV, fV] = (0, lV.useState)(null), [KV, yV] = (0, lV.useState)(""), [IV, dV] = (0, lV.useState)(0), [MV, LV] = (0, lV.useState)(null), [RV, eV] = (0, lV.useState)({
          text: "",
          textSize: 0
        }), gV = (VV, GV) => MV ? (0, sy.r)(VV, GV, MV.width, MV.height) : (0, sy.i)(VV, GV), YV = VV => {
          yV(gV(KV, VV)), dV(VV), OV.j.setItem("lastBoardTextSize", VV)
        }, wV = () => {
          kV(), MV && KV === RV.text && IV === RV.textSize || jV.gameBridge.send("writeOnBoard", {
            pos: iV,
            text: KV,
            Rf: (0, sy.v)(RV.text),
            textSize: IV
          })
        };
        (0, xV.c)("boardEditRequested", (VV => {
          var iV, lV;
          if (!kF.featureFlags.canSeePlayerWrittenText) return;
          if (null === VV) return fV(null), void(GV && kV());
          const {
            pos: KV,
            noticeboardSpan: IV,
            text: XV
          } = VV;
          fV(KV), LV(IV), yV(XV);
          const MV = null !== (iV = null !== (lV = VV.textSize) && void 0 !== lV ? lV : OV.j.getItem("lastBoardTextSize")) && void 0 !== iV ? iV : 0;
          dV(MV), eV({
            text: XV,
            textSize: MV
          }), OV.j.setItem("lastBoardTextSize", MV), FV()
        }));
        const oV = (0, lV.useRef)(null);
        VI(oV, GV), (0, fF.q)(oV, {
          kind: "sign",
          submit: wV
        });
        const tV = function(VV, GV) {
            const FV = sy.e[VV];
            if (!GV) return FV.uiFontSize;
            const {
              numLines: kV,
              charsPerLine: iV
            } = (0, sy.A)(GV.width, GV.height, VV);
            return FV.uiFontSize * Math.min(FV.charsPerLine / iV, FV.numLines / kV)
          }(IV, MV),
          qV = FI(tV);
        return (0, XV.jsxs)(Oi.d, {
          className: "WriteOnBoardBg",
          close: wV,
          escDoesExit: !0,
          show: GV,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, XV.jsx)(GI, {
            isInputActive: () => GV,
            onClose: wV,
            onChange: VV => {
              yV(gV(VV.target.value, IV))
            },
            textAreaRef: oV,
            fontSize: tV,
            lineHeight: qV,
            currText: KV
          }), (0, XV.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, XV.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, XV.jsx)(Ti.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                YV(0)
              },
              disabled: 0 === IV,
              children: "Small"
            }), (0, XV.jsx)(Ti.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                YV(1)
              },
              disabled: 1 === IV,
              children: "Medium"
            }), (0, XV.jsx)(Ti.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                YV(2)
              },
              disabled: 2 === IV,
              children: "Large"
            })]
          })]
        })
      })),
      iI = (0, lV.memo)((function(VV) {
        let {
          show: GV,
          onOpen: FV,
          onClose: kV
        } = VV;
        const [iV, fV] = (0, lV.useState)(""), KV = () => {
          kV(), jV.gameBridge.send("writeNameTag", iV)
        };
        (0, IV.d)("EditNameTag", (VV => {
          kF.featureFlags.canSeePlayerWrittenText && null !== VV && (fV(VV), FV())
        }));
        const yV = (0, lV.useRef)(null);
        VI(yV, GV), (0, fF.q)(yV, {
          kind: "nameTag",
          submit: KV
        });
        const dV = sy.O.nameTag.uiFontSize,
          MV = FI(dV);
        return (0, XV.jsxs)(Oi.d, {
          className: "WriteOnBoardBg",
          close: KV,
          escDoesExit: !0,
          show: GV,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, XV.jsx)("div", {
            className: "NameTagTrim",
            children: (0, XV.jsx)(GI, {
              isInputActive: () => GV,
              onClose: KV,
              onChange: VV => {
                const GV = VV.target.value.replaceAll("\n", "");
                fV((0, sy.t)(GV, "nameTag"))
              },
              textAreaRef: yV,
              fontSize: dV,
              lineHeight: MV,
              currText: iV
            })
          }), (0, XV.jsx)(Ti.d, {
            onClick: KV,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var lI = FV(799),
      fI = FV(22196);

    function KI(VV, GV, FV, kV, iV) {
      const lV = (0, lI.R)(VV);
      return lV[GV] = FV, {
        pages: lV,
        title: kV,
        published: iV
      }
    }
    class yI {
      constructor(VV) {
        this.read = VV, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(VV) {
        this.clearTimer(), this.sentKey = JSON.stringify(VV), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(VV) {
        const GV = this.sentAt + 600 - Date.now();
        GV <= 0 ? this.sendIfChanged(VV) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), GV))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(VV) {
        this.clearTimer();
        const GV = JSON.stringify(VV);
        this.opening || GV === this.sentKey || (this.sentKey = GV, this.sentSinceOpen = !0, this.sentAt = Date.now(), jV.gameBridge.send("writeBook", VV))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const II = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        onOpen: FV,
        onClose: kV
      } = VV;
      const [iV, fV] = (0, lV.useState)(""), [KV, yV] = (0, lV.useState)(0), [dV, MV] = (0, lV.useState)(!1), [LV, jV] = (0, lV.useState)((0, lI.R)([])), [RV, eV] = (0, lV.useState)("Title"), [gV, YV] = (0, lV.useState)(!0), wV = () => KI(LV, KV, iV, RV, !gV), oV = (0, lV.useRef)(wV), [OV] = (0, lV.useState)((() => new yI((() => oV.current()))));
      (0, lV.useLayoutEffect)((() => {
        oV.current = wV, OV.rendered()
      })), (0, lV.useEffect)((() => {
        if (!GV) return;
        const VV = () => {
            "hidden" === document.visibilityState && OV.saveNow()
          },
          FV = () => {
            OV.saveNow()
          };
        return document.addEventListener("visibilitychange", VV), window.addEventListener("pagehide", FV), () => {
          document.removeEventListener("visibilitychange", VV), window.removeEventListener("pagehide", FV), OV.saveNow()
        }
      }), [GV, OV]);
      (0, IV.d)("gameConnectionResumed", (() => {
        OV.resumed()
      })), (0, IV.d)("EditBook", (VV => {
        let {
          pages: GV,
          title: kV,
          isPublished: iV
        } = VV;
        var lV, KV;
        kF.featureFlags.canSeePlayerWrittenText && (null !== GV ? (OV.opened(KI(GV, 0, null !== (lV = GV[0]) && void 0 !== lV ? lV : "", kV, iV)), jV(GV), fV(null !== (KV = GV[0]) && void 0 !== KV ? KV : ""), eV(kV), yV(0), MV(!1), YV(!iV), FV()) : jV((0, lI.R)([])))
      }));
      const tV = (0, lV.useRef)(null),
        qV = (0, lV.useRef)(null);
      VI(tV, GV), (0, fF.q)(tV, {
        kind: "book"
      }), (0, fF.q)(qV, {
        kind: "Hf"
      });
      const AV = sy.O.book.uiFontSize,
        TV = FI(AV),
        cV = VV => {
          dV && (LV[KV] = iV, MV(!1)), fV(LV[VV]), yV(VV)
        };
      return (0, XV.jsxs)(Oi.d, {
        className: "WriteOnBoardBg",
        close: () => {
          OV.saveNow(), kV()
        },
        escDoesExit: !0,
        show: GV,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, XV.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, XV.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: RV,
            ref: qV,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${TV}rem`
            },
            onKeyDown: VV => {
              gV && VV.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: VV => {
              let GV = VV.target.value;
              GV = (0, sy.t)(GV, "Hf"), eV(GV)
            },
            readOnly: !gV
          }), (0, XV.jsx)("img", {
            src: hy("book_page", Ny.f.ITEM, fI),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, XV.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, XV.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: iV,
              ref: tV,
              style: {
                fontSize: `${AV}rem`,
                lineHeight: `${TV}rem`
              },
              onKeyDown: VV => {
                gV && VV.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: VV => {
                const GV = VV.target.value;
                fV((0, sy.t)(GV, "book")), MV(!0)
              },
              readOnly: !gV
            })
          })]
        }), (0, XV.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, XV.jsx)(Ti.d, {
            disabled: 0 === KV,
            onClick: () => {
              cV(KV - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, XV.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, XV.jsx)(Ti.d, {
            disabled: 9 === KV,
            onClick: () => {
              cV(KV + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, XV.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, XV.jsx)(Ti.d, {
            onClick: () => {
              YV(!gV), OV.save({
                ...wV(),
                published: gV
              })
            },
            className: "BookNavButton",
            children: gV ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var dI = FV(4334),
      XI = FV(12778);

    function MI(VV) {
      let {
        show: GV,
        buttons: FV
      } = VV;
      const {
        t: kV
      } = (0, tV.D)(), iV = (0, lV.useRef)(null);
      return (0, lV.useEffect)((() => {
        var VV, FV;
        const kV = GV ? (0, dI.y)() : null;
        if (!kV || !(0, zV.k)()) return;
        const lV = (0, dI.k)().findIndex((VV => VV.id === kV));
        (0, XI.n)(null !== (VV = null === (FV = iV.current) || void 0 === FV ? void 0 : FV.children[lV]) && void 0 !== VV ? VV : null)
      }), [GV]), 0 === FV.length ? null : (0, XV.jsx)("div", {
        ref: iV,
        className: "ClientGameInventoryButtons",
        onPointerDown: VV => {
          VV.stopPropagation()
        },
        onPointerUp: VV => {
          VV.stopPropagation()
        },
        children: FV.map((VV => {
          const GV = kV(VV.labelKey);
          return (0, XV.jsxs)(Ti.h, {
            className: VV.className,
            disabled: VV.disabled,
            onClick: () => {
              (0, dI.s)(VV)
            },
            ariaLabel: VV.iconOnly ? GV : void 0,
            title: VV.iconOnly ? GV : void 0,
            children: [VV.icon && (0, XV.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === VV.icon.kind && (0, XV.jsx)(CV.e, {
                itemName: VV.icon.name,
                amount: 0
              }), "image" === VV.icon.kind && (0, XV.jsx)("img", {
                src: VV.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === VV.icon.kind && (0, XV.jsx)(JV.e, {
                name: VV.icon.name
              })]
            }), !VV.iconOnly && GV]
          }, VV.id)
        }))
      })
    }
    var LI = FV(39478),
      jI = FV(38965),
      RI = FV(1848);
    let eI = null;
    window.setShowInventoryAdsOverride = VV => {
      eI = VV
    };
    const gI = 24e4;

    function YI(VV) {
      var GV;
      let {
        draggedInfo: {
          name: FV,
          attributes: kV,
          amount: iV
        },
        toAddRef: lV
      } = VV;
      return (0, XV.jsx)("div", {
        className: "DraggedInvenItem",
        ref: lV,
        children: (0, XV.jsx)(CV.e, {
          itemName: FV,
          amount: iV,
          enchantmentTier: null === kV || void 0 === kV || null === (GV = kV.customAttributes) || void 0 === GV ? void 0 : GV.enchantmentTier,
          bar: (0, nV.j)(kV)
        })
      })
    }

    function wI(VV) {
      let {
        className: GV = "",
        displayInfo: FV,
        domRef: kV
      } = VV;
      return (0, XV.jsxs)(qi.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${GV}`,
        ref: kV,
        children: [(0, XV.jsx)(dV.c, {
          text: (0, PV.lb)(FV.name, {
            fontStyle: FV.fontStyle
          })
        }), (0, XV.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, XV.jsx)(dV.c, {
            text: FV.desc
          })
        })]
      })
    }

    function oI(VV) {
      let {
        info: GV,
        draggedInfo: FV
      } = VV;
      const kV = (0, lV.useRef)(null);
      return (0, lV.useLayoutEffect)((() => {
        const VV = kV.current,
          {
            left: FV,
            top: iV
          } = function(VV, GV, FV, kV) {
            const iV = kV.left * FV.width / 100 + 4,
              lV = FV.width - kV.right * FV.width / 100 - 4 - GV.width,
              fV = kV.top * FV.height / 100 + 4,
              KV = FV.height - 4 - GV.height;
            return {
              left: Math.max(iV, Math.min(VV.x - GV.width / 2, lV)),
              top: Math.max(fV, Math.min(VV.y - 48 - GV.height, KV))
            }
          }({
            x: GV.initTouchX,
            y: GV.initTouchY
          }, {
            width: VV.offsetWidth,
            height: VV.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, wV.e.get("notchSize"));
        VV.style.left = `${FV}px`, VV.style.top = `${iV}px`
      }), [GV]), (0, XV.jsxs)(qi.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: kV,
        children: [(0, XV.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: FV.amount / GV.maxAmount * 100 + "%"
          }
        }), (0, XV.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [FV.amount, "/", GV.maxAmount]
        })]
      })
    }
    var OI = FV(948);
    const tI = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        onOpen: FV,
        onClose: kV
      } = VV;
      const iV = (0, lV.useRef)({
          pos: null
        }),
        [fV, KV] = (0, lV.useState)([0, 0, 0, 0]),
        {
          userContext: yV
        } = (0, Pi.e)();
      (0, xV.c)("ironChestOpenRequested", (VV => {
        let {
          pos: GV,
          ownerDbId: kV,
          cachedPasskey: lV
        } = VV;
        if (iV.current.pos = GV, kV !== yV.whamm) return null !== lV ? (KV(lV), void IV(lV)) : void FV();
        IV(fV)
      })), (0, xV.c)("localEffectUpdated", (VV => {
        "Thief" === VV && kV()
      }));
      const IV = VV => {
        const {
          pos: GV
        } = iV.current;
        jV.gameBridge.send("openIronChest", {
          pos: GV,
          WK: VV
        })
      };
      return (0, XV.jsx)(Oi.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: kV,
        escDoesExit: !0,
        show: GV,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, XV.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, XV.jsx)(qI, {
            WK: fV,
            onPasskeyUpdated: KV,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              IV(fV)
            }
          })
        })
      })
    }));

    function qI(VV) {
      let {
        className: GV = "",
        WK: FV,
        onPasskeyUpdated: kV,
        confirmText: iV,
        onConfirm: lV
      } = VV;
      const {
        t: fV
      } = (0, tV.D)();
      return (0, XV.jsxs)("div", {
        className: `${GV} IronChestPasskeyInput`,
        children: [(0, XV.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: fV("ironChest:passkeyInputTitle")
        }), (0, XV.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(OI.h.ironChestPasskeyLength).fill(0).map(((VV, GV) => (0, XV.jsx)(AI, {
            digit: FV[GV],
            onPasskeyDigitUpdated: VV => {
              const iV = [...FV];
              iV[GV] = VV, kV(iV)
            }
          }, GV)))
        }), (0, XV.jsx)(Ti.h, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: lV,
          children: fV(iV)
        })]
      })
    }

    function AI(VV) {
      let {
        digit: GV,
        onPasskeyDigitUpdated: FV
      } = VV;
      return (0, XV.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, XV.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, XV.jsx)(Ti.h, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              FV(PV.b.mod(GV + 1, 10))
            },
            children: (0, XV.jsx)(JV.e, {
              name: "angle-up"
            })
          }), (0, XV.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: GV
          }), (0, XV.jsx)(Ti.h, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              FV(PV.b.mod(GV - 1, 10))
            },
            children: (0, XV.jsx)(JV.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function TI(VV, GV) {
      return function(VV) {
        return "number" === typeof VV && Number.isFinite(VV) && VV > 0
      }(GV) ? Math.floor((null !== VV && void 0 !== VV ? VV : 0) / GV) : null
    }

    function cI(VV, GV, FV) {
      const kV = TI(VV, GV);
      return null === kV ? 0 : kV === FV ? 100 : (null !== VV && void 0 !== VV ? VV : 0) % GV / GV * 100
    }
    var pI = FV(39253),
      aI = FV(42451);

    function BI(VV) {
      let {
        specialItemInfo: GV,
        setHovered: FV,
        pointerDown: kV,
        pointerUp: iV,
        enchantingTablePosition: fV,
        enchantingTableBlockName: KV
      } = VV;
      const {
        t: yV
      } = (0, tV.D)(), [IV, dV] = (0, lV.useState)(null), [MV, LV] = (0, lV.useState)(null), RV = (0, oV.l)("auraPerLevel"), eV = TI((0, xV.i)("aura"), RV);
      (0, lV.useEffect)((() => {
        if (!GV) return void dV(null);
        let VV = !0;
        return jV.gameBridge.query("enchantingOffer", {
          slot: GV.idx,
          name: GV.name,
          blockName: KV
        }).then((FV => {
          var kV, iV;
          let {
            perks: lV,
            options: fV
          } = FV;
          if (!VV) return;
          const KV = {
            isEnchantable: lV.length > 0,
            possibleEnchantments: lV,
            options: fV.map((VV => {
              let {
                level: GV,
                odds: FV
              } = VV;
              return {
                level: GV,
                possibilities: Object.fromEntries(FV.map(((VV, GV) => [`Tier ${GV+1}`, VV])))
              }
            })),
            isAlreadyEnchanted: lV.length > 0 && void 0 !== (null === (kV = GV.attributes) || void 0 === kV || null === (iV = kV.customAttributes) || void 0 === iV ? void 0 : iV.enchantmentTier)
          };
          dV(KV), (VV => {
            const GV = VV.options.map((VV => Object.entries(VV.possibilities).map((VV => {
              let [GV, FV] = VV;
              return {
                str: `${GV}: ${FV>0?FV<.01?FV.toPrecision(1):FV.toFixed(2):0}%\n`,
                style: {
                  color: PV.db[GV]
                }
              }
            }))));
            LV(GV)
          })(KV)
        })), () => {
          VV = !1
        }
      }), [GV, fV, KV]);
      const gV = [];
      for (let lV = 0; lV < aI.g; lV++) {
        const VV = null === IV || void 0 === IV ? void 0 : IV.options[lV],
          kV = !VV || null === eV || VV.level > eV;
        gV.push((0, XV.jsx)(Ti.d, {
          className: "EnchantmentButton",
          onPointerEnter: VV ? VV => null === FV || void 0 === FV ? void 0 : FV()(!0, {
            name: "",
            desc: MV[lV]
          }, VV) : void 0,
          onPointerLeave: VV ? () => null === FV || void 0 === FV ? void 0 : FV()(!1) : void 0,
          onClick: kV ? void 0 : () => {
            jV.gameBridge.send("enchantItem", {
              slot: GV.idx,
              level: VV.level,
              tablePos: fV
            }), dV(null)
          },
          disabled: kV,
          children: VV ? (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [yV("enchantments:cost"), ": ", yV("enchantments:levels", {
                level: VV.level
              })]
            }), (0, XV.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, XV.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, XV.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: yV("enchantments:tier")
                }), Object.entries(VV.possibilities).map((VV => {
                  let [GV, FV] = VV;
                  return 0 === FV ? null : (0, XV.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: PV.db[GV]
                    },
                    children: GV
                  }, GV)
                }))]
              }), (0, XV.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, XV.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: yV("enchantments:odds")
                }), Object.entries(VV.possibilities).map((VV => {
                  let [GV, FV] = VV;
                  return 0 === FV ? null : (0, XV.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: PV.db[GV]
                    },
                    children: [FV > 0 && FV < .1 ? "<0.1" : FV.toFixed(0 < FV && FV < .95 ? 1 : 0), "%"]
                  }, GV)
                }))]
              })]
            })]
          }) : !1 === (null === IV || void 0 === IV ? void 0 : IV.isEnchantable) ? (0, XV.jsx)("h1", {
            className: "EnchantmentLevels",
            children: yV("enchantments:notEnchantable")
          }) : (0, XV.jsx)("h1", {
            className: "EnchantmentLevels",
            children: yV("enchantments:enterItem")
          })
        }, lV))
      }
      return (0, XV.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, XV.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: KV
        }), (0, XV.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, XV.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, XV.jsx)(VG, {
              idx: sV,
              setHovered: VV => {
                null === FV || void 0 === FV || FV(sV)(VV)
              },
              pointerDown: kV,
              pointerUp: iV,
              draggedInfo: null,
              specialItemInfo: GV,
              variation: "Enchanting Table"
            }), IV && IV.possibleEnchantments.length > 0 && (0, XV.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, XV.jsx)("h2", {
                children: "Possible Perks:"
              }), IV.possibleEnchantments.map((VV => (0, XV.jsxs)(lV.Fragment, {
                children: [(0, XV.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, XV.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, XV.jsx)(CV.e, {
                      itemName: `${VV} Enchantment`,
                      amount: 1
                    })
                  }), (0, XV.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: VV
                  })]
                }), (0, XV.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: yV((0, pI.e)(VV).translationKey)
                })]
              }, VV)))]
            })]
          }), (0, XV.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [IV && IV.isAlreadyEnchanted && (0, XV.jsx)(qi.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: yV("enchantments:alreadyEnchanted")
            }), gV]
          })]
        })]
      })
    }
    var mI = FV(42459);

    function DI(VV) {
      var GV;
      let {
        specialItemInfo: FV,
        setSpecialItemInfo: kV,
        setHovered: iV,
        pointerDown: fV,
        pointerUp: KV
      } = VV;
      const {
        t: yV
      } = (0, tV.D)(), IV = (0, xV.g)("inventory", (VV => VV.freeSlots)), [dV, MV] = (0, lV.useState)(null);
      (0, lV.useEffect)((() => {
        if (FV) {
          const VV = (0, mI.c)(FV.name, FV.amount);
          MV({
            salvageable: !!VV,
            produces: VV
          })
        } else MV(null)
      }), [FV, null === FV || void 0 === FV ? void 0 : FV.name, null === FV || void 0 === FV ? void 0 : FV.amount]);
      const LV = !!FV && !(null === dV || void 0 === dV || !dV.salvageable) && !(null !== (GV = dV.produces) && void 0 !== GV && GV.some((VV => {
        let {
          amt: GV
        } = VV;
        return GV < 1
      })));
      return (0, XV.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, XV.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: yV("item:salvagingTable")
        }), (0, XV.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, XV.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, XV.jsx)(VG, {
              idx: sV,
              setHovered: VV => {
                null === iV || void 0 === iV || iV(sV)(VV)
              },
              pointerDown: fV,
              pointerUp: KV,
              draggedInfo: null,
              specialItemInfo: FV,
              variation: "Salvaging Table"
            })
          }), (0, XV.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, XV.jsx)(Ti.d, {
              className: "SalvageButton",
              onClick: LV ? () => {
                const {
                  idx: VV,
                  name: GV,
                  amount: iV
                } = FV;
                jV.gameBridge.send("salvageItem", {
                  slot: VV,
                  name: GV,
                  amount: iV
                }) && (MV(null), kV(null))
              } : void 0,
              disabled: !LV,
              children: dV ? dV.salvageable ? dV.produces.some((VV => {
                let {
                  amt: GV
                } = VV;
                return GV < 1
              })) ? (0, XV.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, XV.jsx)("div", {
                  className: "SalvageText Error",
                  children: yV("salvagingTable:notEnoughResources")
                })
              }) : IV < dV.produces.length ? (0, XV.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, XV.jsx)("div", {
                  className: "SalvageText Error",
                  children: yV("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, XV.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, XV.jsx)("div", {
                  className: "SalvageText",
                  children: yV("salvagingTable:salvage")
                }), (0, XV.jsx)("div", {
                  className: "SalvageIcons",
                  children: dV.produces.map(((VV, GV) => {
                    let {
                      item: FV,
                      amt: kV
                    } = VV;
                    return (0, XV.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: FV,
                        amount: Math.floor(kV)
                      })
                    }, GV)
                  }))
                })]
              }) : (0, XV.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, XV.jsx)("div", {
                  className: "SalvageText Error",
                  children: yV("salvagingTable:unsalvageable")
                })
              }) : (0, XV.jsx)(XV.Fragment, {})
            })
          })]
        })]
      })
    }
    var CI = FV(162),
      UI = FV(9799),
      JI = FV(5570),
      EI = FV(2351),
      uI = FV(12789),
      rI = FV(2325);

    function ZI(VV, GV) {
      const FV = VV.map((VV => {
          let {
            items: GV
          } = VV;
          return function(VV) {
            return JSON.stringify([...new Set(VV)].sort())
          }(GV)
        })),
        kV = new Map;
      for (const fV of FV) {
        var iV;
        kV.set(fV, (null !== (iV = kV.get(fV)) && void 0 !== iV ? iV : 0) + 1)
      }
      const lV = new Map;
      return VV.map(((VV, iV) => {
        let {
          items: fV,
          amt: KV
        } = VV, yV = 0;
        const IV = [];
        for (const FV of new Set(fV)) {
          const VV = GV(FV);
          yV += VV, VV > 0 && IV.push(FV)
        }
        0 === IV.length && IV.push(fV[0]);
        const dV = FV[iV];
        let XV = yV;
        if (kV.get(dV) > 1) {
          var MV;
          const VV = null !== (MV = lV.get(dV)) && void 0 !== MV ? MV : yV;
          XV = Math.max(Math.min(KV, VV), 0), lV.set(dV, VV - XV)
        }
        return {
          shownItems: IV,
          need: KV,
          have: XV,
          missing: Math.max(KV - XV, 0)
        }
      }))
    }

    function WI(VV, GV, FV) {
      const kV = VV.trim().toLowerCase();
      if ("" === kV) return 0;
      let iV = null;
      for (const lV of GV) {
        const VV = lV.toLowerCase().indexOf(kV);
        if (0 === VV) return 0;
        VV > 0 && (iV = 1)
      }
      if (null !== iV) return iV;
      for (const lV of FV)
        if (lV.toLowerCase().includes(kV)) return 2;
      return null
    }

    function vI(VV) {
      return VV.map((VV => {
        var GV;
        return VV ? {
          name: VV.name,
          amount: null !== (GV = VV.amount) && void 0 !== GV ? GV : 1
        } : null
      }))
    }

    function SI(VV) {
      return VV < 1e3 ? `${VV}` : VV < 1e4 ? Math.floor(VV / 100) / 10 + "k" : `${Math.floor(VV/1e3)}k`
    }
    var PI = FV(42468),
      HI = FV(4576);
    const nI = Ti.d,
      xI = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      sI = () => {
        const VV = (0, HG.f)();
        return VV ? VV.getPadRepeatTiming(xI) : xI
      };

    function NI(VV, GV, FV) {
      var kV, iV;
      const lV = (0, NV.t)(GV, VV);
      let fV = null === (kV = GV[VV]) || void 0 === kV ? void 0 : kV.description;
      if (FV && (null === (iV = (0, PI.f)().get(VV)) || void 0 === iV || !iV.hideIngredients)) {
        fV ? (fV = (0, PV.lb)(fV), fV.push({
          str: "\n"
        })) : fV = [], fV.push({
          str: "\n"
        }), fV.push({
          str: "Can be crafted from:\n"
        });
        for (const VV of FV) "string" === typeof VV && (fV.push({
          icon: VV,
          style: {
            fontSize: "1.5em"
          }
        }), fV.push({
          str: " "
        }), fV.push(...(0, PV.lb)((0, NV.t)(GV, VV))), fV.push({
          str: "\n"
        }))
      }
      return {
        name: lV,
        desc: fV
      }
    }

    function zI(VV) {
      let {
        name: GV,
        xd: FV
      } = VV;
      return `${GV}_${FV}`
    }

    function bI(VV) {
      var GV;
      let {
        onClick: FV,
        itemName: kV,
        recipeId: iV,
        isSelected: fV,
        haveIngredients: yV,
        craftable: IV,
        setHovered: MV,
        padActions: LV,
        marked: jV,
        lock: RV,
        itemInfo: eV
      } = VV;
      const gV = (0, lV.useRef)(null);
      return (0, uI.f)(gV, {
        press: VV => !yV || "secondary" === VV && !IV ? (LV.refuse(), !1) : "primary" === VV ? (LV.choose(), !0) : LV.craft(),
        release: LV.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, XV.jsxs)("div", {
        ref: gV,
        className: KV()("InvenItem", {
          CraftableItemNotEnoughIngredients: !yV && !RV,
          CraftableItemMarked: jV,
          CraftableItemLocked: void 0 !== RV,
          CraftableItemLockedFar: (null !== (GV = null === RV || void 0 === RV ? void 0 : RV.stepsAway) && void 0 !== GV ? GV : 1) > 1
        }),
        "data-recipe-key": iV,
        "data-pad-inventory-default": fV ? "" : void 0,
        onClick: FV,
        style: {
          cursor: fV ? null : "pointer"
        },
        onPointerEnter: VV => {
          null === MV || void 0 === MV || MV(!0, NI(kV, eV)), !fV && (0, rI.s)(VV.nativeEvent) && (0, FG.j)() && FV()
        },
        onPointerLeave: () => {
          null === MV || void 0 === MV || MV(!1)
        },
        children: [(0, XV.jsx)(CV.e, {
          itemName: kV,
          amount: 1
        }), jV && (0, XV.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), RV && (0, XV.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, XV.jsx)(JV.e, {
            name: "lock"
          }), (0, XV.jsx)(dV.c, {
            text: RV.tag
          })]
        })]
      })
    }

    function hI(VV) {
      let {
        idx: GV,
        status: FV,
        shownItem: kV,
        dim: iV,
        onHoverStart: fV,
        onHoverEnd: yV,
        onPadBack: IV
      } = VV;
      const dV = (0, lV.useRef)(null);
      (0, uI.f)(dV, {
        press: () => !1,
        back: IV,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const MV = FV.need > 0 ? Math.min(FV.have / FV.need, 1) : 1;
      return (0, XV.jsxs)("div", {
        ref: dV,
        className: KV()("CupTile", {
          Short: FV.missing > 0
        }),
        style: {
          width: iV,
          height: iV
        },
        "data-craft-ingredient": GV,
        onPointerEnter: fV,
        onPointerLeave: yV,
        children: [(0, XV.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${MV})`
          }
        }), (0, XV.jsx)(CV.e, {
          itemName: kV,
          amount: 0
        }), (0, XV.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [SI(FV.have), "/", SI(FV.need)]
        })]
      })
    }

    function QI(VV) {
      var GV, FV, kV, iV, fV;
      let {
        show: yV,
        recipeItem: {
          name: IV,
          xd: MV,
          requires: LV,
          produces: RV,
          haveIngredients: eV
        },
        detail: gV,
        onCraft: YV,
        setHovered: wV,
        craftButtonRef: oV,
        onPadBack: OV,
        showPadShortcut: qV,
        refusedCount: AV,
        lock: TV,
        itemInfo: cV
      } = VV;
      const {
        t: pV
      } = (0, tV.D)(), aV = null !== gV && !gV.roomForOne, BV = null !== (GV = null === gV || void 0 === gV ? void 0 : gV.craftAllTimes) && void 0 !== GV ? GV : 0, mV = ZI(LV, (VV => {
        var GV;
        return null !== (GV = null === gV || void 0 === gV ? void 0 : gV.amounts[VV]) && void 0 !== GV ? GV : 0
      }));
      let DV = "4rem",
        UV = 4;
      3 === LV.length || 4 === LV.length ? DV = "3.75rem" : LV.length >= 5 && (DV = "3rem"), 4 === LV.length ? UV = 2 : LV.length <= 6 && (UV = 3);
      const JV = `calc(${UV} * ${DV} + ${UV-1} * 0.4rem + 1px)`,
        EV = (0, lV.useRef)(null),
        uV = (0, lV.useRef)(null);
      (0, lV.useLayoutEffect)((() => {
        EV.current.scrollTop = 0
      }), [IV, MV]);
      const rV = (0, lV.useRef)(AV);
      (0, lV.useEffect)((() => {
        if (AV === rV.current) return;
        rV.current = AV;
        const VV = (0, HI.e)() ? [{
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
        for (const kV of null !== (GV = null === (FV = EV.current) || void 0 === FV ? void 0 : FV.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== GV ? GV : []) {
          var GV, FV;
          kV.animate(VV, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [AV]);
      const ZV = (VV, GV, FV) => {
          var kV;
          if ((0, PI.f)().has(IV)) return void(FV && clearInterval(WV.current));
          const iV = null !== (kV = null === gV || void 0 === gV ? void 0 : gV.resultStackable) && void 0 !== kV && kV,
            lV = vI(jV.gameBridge.latest("inventory").player),
            {
              sd: fV,
              Df: KV,
              amountAddedToSlot: yV
            } = jV.gameBridge.send("craftRecipe", {
              name: IV,
              xd: MV,
              times: GV || VV && iV ? null : 1
            });
          if (fV > 0) {
            const GV = [],
              kV = new Set(LV.flatMap((VV => {
                let {
                  items: GV
                } = VV;
                return GV
              }))),
              fV = function(VV, GV, FV) {
                const kV = [];
                for (let iV = 0; iV < VV.length; iV++) {
                  const lV = VV[iV];
                  if (!lV || !FV.has(lV.name)) continue;
                  const fV = GV[iV],
                    KV = (null === fV || void 0 === fV ? void 0 : fV.name) === lV.name ? fV.amount : 0;
                  KV < lV.amount && kV.push({
                    idx: iV,
                    itemName: lV.name,
                    amount: lV.amount - KV
                  })
                }
                return kV
              }(lV, vI(jV.gameBridge.latest("inventory").player), kV).slice(0, 12),
              XV = FV ? 0 : Math.min(50, 400 / fV.length),
              MV = FV ? 220 : 320;
            for (const VV of fV) {
              var dV;
              const FV = LV.findIndex((GV => {
                  let {
                    items: FV
                  } = GV;
                  return FV.includes(VV.itemName)
                })),
                kV = null === (dV = EV.current) || void 0 === dV ? void 0 : dV.querySelector(`[data-craft-ingredient="${FV}"]`),
                iV = (0, NV.h)(VV.idx);
              kV && iV && GV.push({
                kind: "ingredient",
                itemName: VV.itemName,
                amount: VV.amount,
                Df: VV.idx,
                from: iV,
                to: (0, NV.h)(kV),
                delayMs: Math.round(GV.length * XV),
                durationMs: MV
              })
            }
            let RV;
            if (null !== KV && yV > 0 && uV.current) {
              const VV = GV.length > 0 ? GV[GV.length - 1].delayMs + .6 * MV : 0;
              RV = {
                itemName: IV,
                amount: yV,
                Df: KV,
                from: (0, NV.h)(uV.current),
                delayMs: Math.round(VV)
              }
            }
            YV(RV, VV && !iV ? KV : null, GV), jI.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        WV = (0, lV.useRef)(null);
      (0, lV.useEffect)((() => () => {
        clearInterval(WV.current)
      }), []);
      const vV = (VV, GV) => {
          ZV(VV, !1, !1), clearInterval(WV.current), GV && (WV.current = setTimeout((() => {
            WV.current = setInterval((() => {
              ZV(VV, !1, !0)
            }), GV.intervalMs)
          }), GV.initialDelayMs))
        },
        SV = () => {
          clearInterval(WV.current)
        },
        PV = !eV || aV || Boolean(TV),
        HV = (0, lV.useRef)(null),
        nV = null !== (FV = null === (kV = (0, yF.e)()) || void 0 === kV ? void 0 : kV.hideButtonHints) && void 0 !== FV && FV,
        xV = null !== (iV = null === (fV = (0, HG.f)()) || void 0 === fV ? void 0 : fV.getBoundButton("inventorySecondary")) && void 0 !== iV ? iV : null,
        sV = () => !PV && (ZV(!1, !0, !1), !0);
      (0, uI.f)(oV, {
        press: VV => "secondary" === VV ? sV() : !PV && (vV(!1, sI()), !0),
        release: SV,
        back: OV,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, uI.f)(HV, {
        press: sV,
        back: OV,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [zV, bV] = (0, lV.useState)(0), [hV, QV] = (0, lV.useState)(null);
      (0, lV.useEffect)((() => {
        if (!0 === yV) {
          bV(0);
          const VV = setInterval((() => {
            bV((VV => VV + 1))
          }), 1e3);
          return () => {
            clearInterval(VV)
          }
        }
        return () => {}
      }), [yV]);
      const VG = null === gV || void 0 === gV ? void 0 : gV.ingredientsCraftedFrom,
        GG = (0, lV.useRef)(wV);
      (0, lV.useEffect)((() => {
        GG.current = wV
      }), [wV]);
      const FG = !(null === TV || void 0 === TV || !TV.hideIngredients);
      (0, lV.useEffect)((() => {
        var VV, GV;
        if (!hV) return;
        if (FG) return QV(null), void(null === (GV = GG.current) || void 0 === GV || GV.call(GG, !1));
        const FV = hV[zV % hV.length];
        null === (VV = GG.current) || void 0 === VV || VV.call(GG, !0, NI(FV, cV, null === VG || void 0 === VG ? void 0 : VG[FV]))
      }), [hV, zV, cV, VG, FG]);
      const kG = !!TV,
        iG = (0, lV.useRef)(!1);
      (0, lV.useEffect)((() => {
        var VV;
        kG && (clearInterval(WV.current), FG && iG.current && (iG.current = !1, null === (VV = GG.current) || void 0 === VV || VV.call(GG, !1)))
      }), [kG, FG]);
      const lG = (0, NV.t)(cV, IV);
      return (0, XV.jsxs)("div", {
        ref: EV,
        className: "CraftableInfo SmallTextBold",
        children: [(0, XV.jsx)("div", {
          className: "CraftableHeader",
          children: (0, XV.jsx)(dV.c, {
            text: lG
          })
        }), !FG && (0, XV.jsx)("div", {
          className: KV()("CraftableIngredients", {
            Compact: LV.length >= 5
          }),
          style: {
            maxWidth: JV
          },
          children: mV.map(((VV, GV) => {
            const FV = VV.shownItems[zV % VV.shownItems.length];
            return (0, XV.jsx)(hI, {
              idx: GV,
              status: VV,
              shownItem: FV,
              dim: DV,
              onHoverStart: () => {
                QV(VV.shownItems)
              },
              onHoverEnd: () => {
                QV(null), null === wV || void 0 === wV || wV(!1)
              },
              onPadBack: OV
            }, GV)
          }))
        }), TV && (0, XV.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, XV.jsx)(dV.c, {
            text: TV.reason
          })
        }), !TV && (!eV || aV) && (0, XV.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!eV && "Missing ingredients", (0, XV.jsx)("br", {}), aV && "Inventory is full"]
        }), !FG && (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsxs)(nI, {
            ref: oV,
            className: "DoCraftButton",
            onPointerDown: VV => {
              vV((0, NV.B)(VV), (0, rI.s)(VV.nativeEvent) ? sI() : xI)
            },
            onPointerUp: SV,
            onPointerLeave: SV,
            disabled: PV,
            children: [qV && xV && !PV && !nV && (0, XV.jsx)(KF.c, {
              className: "CraftShortcutGlyph",
              glyph: xV
            }), (0, XV.jsx)("div", {
              ref: uV,
              className: "DoCraftItem",
              onPointerEnter: () => {
                iG.current = !0, null === wV || void 0 === wV || wV(!0, NI(IV, cV))
              },
              onPointerLeave: () => {
                iG.current = !1, null === wV || void 0 === wV || wV(!1)
              },
              children: (0, XV.jsx)(CV.e, {
                itemName: IV,
                amount: RV
              })
            })]
          }), (0, XV.jsxs)(nI, {
            ref: HV,
            className: "DoCraftAllButton",
            onPointerDown: VV => {
              ZV((0, NV.B)(VV), !0, !1)
            },
            disabled: PV,
            children: [(0, XV.jsx)("span", {
              className: "CraftAllLabel",
              children: pV("general:craftAll")
            }), BV > 0 && (0, XV.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", SI(BV)]
            })]
          })]
        })]
      })
    }

    function Vd(VV) {
      let {
        selectedIdx: GV,
        hidden: FV
      } = VV;
      const kV = (0, zV.x)(),
        iV = (0, lV.useRef)(null);
      return (0, lV.useLayoutEffect)((() => {
        const VV = iV.current,
          kV = null === VV || void 0 === VV ? void 0 : VV.parentElement;
        if (!kV || !VV) return;
        const lV = kV.querySelector(".CraftableItems");
        FV && (VV.style.opacity = "0");
        const fV = new ResizeObserver((() => {
            var iV, fV;
            if (FV) return void(VV.style.opacity = "0");
            const KV = null === lV || void 0 === lV ? void 0 : lV.children[GV],
              yV = null === (iV = null !== (fV = null === KV || void 0 === KV ? void 0 : KV.querySelector(".InvenItem")) && void 0 !== fV ? fV : KV) || void 0 === iV ? void 0 : iV.getBoundingClientRect();
            if (!yV || 0 === yV.width) return void(VV.style.opacity = "0");
            const IV = kV.getBoundingClientRect();
            VV.style.opacity = "1", VV.style.width = `${yV.width}px`, VV.style.height = `${yV.height}px`, VV.style.transform = `translate(${yV.left-IV.left+kV.scrollLeft}px, ${yV.top-IV.top+kV.scrollTop}px)`
          })),
          KV = new MutationObserver((() => {
            fV.unobserve(kV), fV.observe(kV)
          }));
        return fV.observe(kV), lV && (KV.observe(lV, {
          childList: !0,
          subtree: !0
        }), fV.observe(lV)), () => {
          KV.disconnect(), fV.disconnect()
        }
      }), [GV, FV]), (0, XV.jsx)("div", {
        ref: iV,
        className: KV()("SelectionReticle", {
          Secondary: kV
        })
      })
    }

    function Gd(VV, GV, FV) {
      return VV ? (0, CI.d)(UI.l, VV) ? Fd(VV, GV, FV) : VV : FV("classicGame:handCrafting")
    }

    function Fd(VV, GV, FV) {
      var kV;
      const iV = null === (kV = GV[VV]) || void 0 === kV ? void 0 : kV.displayName;
      if ("string" === typeof iV) return FV(iV);
      const lV = jV.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(iV) ? iV.map((VV => {
        if ("string" === typeof VV) return VV;
        if ("translationKey" in VV) return FV(VV.translationKey, (0, tV.s)(VV.params, lV));
        if ("str" in VV) {
          if ("string" === typeof VV.str) return VV.str;
          if ("translationKey" in VV.str) return FV(VV.str.translationKey, (0, tV.s)(VV.str.params, lV))
        }
        return ""
      })).join("") : iV && "translationKey" in iV ? FV(iV.translationKey, (0, tV.s)(iV.params, lV)) : VV
    }

    function kd(VV, GV) {
      return VV === GV || null !== VV && null !== GV && VV.name === GV.name && VV.xd === GV.xd
    }

    function ld(VV) {
      var GV, FV, kV;
      let {
        show: iV,
        onCraft: fV,
        dispatchSelectedCraftable: KV,
        selectedCraftable: yV,
        craftingStation: IV,
        setHovered: dV
      } = VV;
      const {
        t: MV
      } = (0, tV.D)(), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(0);
      (0, lV.useEffect)((() => {
        iV || (RV(""), gV((VV => VV + 1)))
      }), [iV]);
      const [YV, wV] = (0, lV.useState)(IV);
      YV !== IV && (wV(IV), "" !== LV && (RV(""), gV((VV => VV + 1))));
      const oV = (0, lV.useRef)(null),
        OV = (0, lV.useRef)(null),
        qV = (0, FG.l)(),
        AV = qV.showing && "recipe" === qV.kind,
        [TV, cV] = (0, lV.useState)(0),
        pV = null !== IV && void 0 !== IV ? IV : null,
        aV = (0, lV.useRef)(null),
        BV = VV => {
          return !((GV = aV.current) === (FV = VV) || null !== GV && null !== FV && GV.station === FV.station && kd(GV.recipe, FV.recipe)) && (aV.current = VV, jV.gameBridge.send("focusCrafting", VV), !0);
          var GV, FV
        };
      BV(iV ? {
        station: pV,
        recipe: (null === (GV = aV.current) || void 0 === GV ? void 0 : GV.station) === pV ? aV.current.recipe : null
      } : null);
      let mV = jV.gameBridge.latest("crafting");
      const DV = (0, xV.i)("itemInfo"),
        CV = "" !== LV.trim(),
        UV = (0, PI.A)(),
        JV = (0, PI.w)(),
        EV = (0, PI.C)(),
        uV = function(VV, GV) {
          const [FV, kV] = (0, lV.useState)(!1);
          (0, lV.useEffect)((() => {
            if (!VV) return void kV(!1);
            const GV = setTimeout((() => {
              kV(!0)
            }), 0);
            return () => {
              clearTimeout(GV)
            }
          }), [VV]);
          const iV = VV && FV,
            fV = (0, lV.useRef)({
              station: GV,
              at: new Map
            });
          return (fV.current.station !== GV || !iV && fV.current.at.size > 0) && (fV.current = {
            station: GV,
            at: new Map
          }), iV ? fV.current.at : null
        }(iV, IV);
      let rV = mV.recipes.filter((VV => {
        let {
          listed: GV
        } = VV;
        return GV
      }));
      if (CV) {
        const VV = [];
        for (const GV of mV.recipes) {
          var ZV;
          const FV = null !== (ZV = JV.get(GV.name)) && void 0 !== ZV && ZV.hideIngredients ? [] : GV.requires.flatMap((VV => {
              let {
                items: GV
              } = VV;
              return GV.flatMap((VV => [VV, Fd(VV, DV, MV)]))
            })),
            kV = WI(LV, [GV.name, Fd(GV.name, DV, MV)], FV);
          null !== kV && VV.push({
            item: GV,
            rank: kV
          })
        }
        VV.sort(((VV, GV) => VV.rank - GV.rank)), rV = VV.map((VV => {
          let {
            item: GV
          } = VV;
          return GV
        }))
      } else {
        if (uV && uV.size > 0) {
          const VV = mV.recipes.filter((VV => !VV.listed && uV.has(zI(VV))));
          rV = rV.concat(VV)
        }
        rV = (0, PI.j)(rV, UV, JV, EV), uV && (rV = (0, PI.i)(rV, uV, zI))
      }
      const WV = VV => rV.find((GV => zI(GV) === VV)),
        vV = `${IV}|${LV}`,
        [SV, PV] = (0, lV.useState)(null),
        HV = (null === SV || void 0 === SV ? void 0 : SV.context) === vV ? SV.key : null,
        nV = yV ? zI(yV) : null,
        sV = null !== (FV = null !== (kV = WV(nV)) && void 0 !== kV ? kV : WV(HV)) && void 0 !== FV ? FV : rV[0],
        NV = sV ? zI(sV) : null,
        zV = sV ? {
          name: sV.name,
          xd: sV.xd
        } : null;
      iV && BV({
        station: pV,
        recipe: zV
      }) && (mV = jV.gameBridge.latest("crafting")), NV !== nV && NV !== HV && PV(NV ? {
        context: vV,
        key: NV
      } : null), (0, lV.useEffect)((() => () => {
        aV.current = null, jV.gameBridge.send("focusCrafting", null)
      }), []);
      const bV = kd(mV.detail, zV) ? mV.detail : null,
        hV = null !== bV && !bV.roomForOne,
        QV = rV.findIndex((VV => zI(VV) === zI(sV))),
        VG = () => OV.current ? (0, uI.d)(OV.current) : null,
        GG = (0, lV.useRef)(null),
        kG = (0, lV.useRef)(0);
      kG.current++;
      const iG = kG.current;
      (0, lV.useEffect)((() => {
        const VV = GG.current;
        if (!VV || iG <= VV.afterRender) return;
        if (GG.current = null, VV.key !== NV) return;
        const GV = VG();
        var FV;
        null !== GV && void 0 !== GV && GV.press("primary") && !VV.held && (null === (FV = GV.release) || void 0 === FV || FV.call(GV))
      }));
      const lG = VV => {
          const GV = {
            name: VV.name,
            xd: VV.xd
          };
          return {
            choose: () => {
              KV(GV), (0, XI.n)(OV.current)
            },
            craft: () => {
              var VV, FV;
              return KV(GV), zI(GV) !== zI(sV) ? (GG.current = {
                key: zI(GV),
                held: !0,
                afterRender: kG.current
              }, !0) : null !== (VV = null === (FV = VG()) || void 0 === FV ? void 0 : FV.press("primary")) && void 0 !== VV && VV
            },
            stopCraft: () => {
              var VV, GV;
              GG.current ? GG.current.held = !1 : null === (VV = VG()) || void 0 === VV || null === (GV = VV.release) || void 0 === GV || GV.call(VV)
            },
            refuse: () => {
              zI(GV) !== zI(sV) && KV(GV), cV((VV => VV + 1))
            }
          }
        },
        fG = () => {
          var VV, GV, FV;
          (0, XI.n)(null !== (VV = null === (GV = oV.current) || void 0 === GV || null === (FV = GV.querySelector(".CraftableItems")) || void 0 === FV ? void 0 : FV.children[QV]) && void 0 !== VV ? VV : null)
        },
        KG = rV.map(zI).join("|"),
        yG = (0, lV.useRef)(KG);
      return (0, lV.useEffect)((() => {
        yG.current !== KG && (yG.current = KG, AV && QV >= 0 && (0, FG.j)() && fG())
      })), (0, XV.jsxs)("div", {
        className: "Craftables",
        children: [(0, XV.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Gd(IV, DV, MV)
        }), (0, XV.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, XV.jsx)(EI.c, {
            className: "CraftingSearch",
            placeholderText: MV("general:searchRecipes"),
            defaultValue: LV,
            maxLength: 100,
            onValueChange: VV => {
              RV(VV)
            },
            blurOnEnter: !0
          }, eV), 0 === rV.length && CV && (0, XV.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: MV("general:noRecipesMatchSearch")
          }), rV.length > 0 && (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsxs)("div", {
              ref: oV,
              className: "CraftablesLeftSide",
              children: [(0, XV.jsx)(JI.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(rV.map((VV => {
                  let {
                    name: GV,
                    xd: FV,
                    haveIngredients: kV
                  } = VV;
                  return {
                    name: GV,
                    xd: FV,
                    haveIngredients: kV
                  }
                })))],
                observing: iV,
                children: rV.map((VV => {
                  const {
                    name: GV,
                    xd: FV,
                    haveIngredients: kV
                  } = VV, iV = zI(VV);
                  return (0, XV.jsx)(bI, {
                    recipeId: iV,
                    itemName: GV,
                    onClick: () => {
                      KV({
                        name: GV,
                        xd: FV
                      })
                    },
                    isSelected: zI(sV) === iV,
                    haveIngredients: kV,
                    craftable: kV && !JV.has(GV) && !(zI(sV) === iV && hV),
                    setHovered: dV,
                    padActions: lG(VV),
                    marked: UV.has(GV),
                    lock: JV.get(GV),
                    itemInfo: DV
                  }, iV)
                }))
              }), (0, XV.jsx)(Vd, {
                selectedIdx: QV,
                hidden: AV && qV.steppingSlots
              })]
            }), (0, XV.jsx)(QI, {
              show: iV,
              recipeItem: sV,
              detail: bV,
              onCraft: fV,
              setHovered: dV,
              craftButtonRef: OV,
              onPadBack: fG,
              showPadShortcut: AV,
              refusedCount: TV,
              lock: JV.get(sV.name),
              itemInfo: DV
            })]
          })]
        })]
      })
    }
    const fd = "ScrollbarTouchStrip";

    function Kd(VV) {
      let {
        scrollerRef: GV,
        panel: FV,
        stopAt: kV
      } = VV;
      const iV = (0, lV.useRef)(null);
      (0, lV.useEffect)((() => {
        const VV = GV.current,
          lV = iV.current;
        if (!VV || !lV) return;
        const fV = () => {
          var GV, iV;
          const fV = VV.scrollHeight - VV.clientHeight > 1;
          lV.style.display = fV ? "" : "none";
          const KV = fV && lV.offsetParent ? function(VV, GV) {
            let FV = 0,
              kV = 0,
              iV = VV;
            for (; iV !== GV;) {
              FV += iV.offsetLeft, kV += iV.offsetTop;
              const VV = iV.offsetParent;
              if (!VV) return null;
              VV !== GV && (FV += VV.clientLeft, kV += VV.clientTop), iV = VV
            }
            return {
              x: FV,
              y: kV
            }
          }(VV, lV.offsetParent) : null;
          if (!KV) return void(lV.style.display = "none");
          const yV = KV.x + VV.clientLeft + VV.clientWidth,
            IV = KV.y + VV.clientTop;
          let dV = 44;
          const XV = VV.getBoundingClientRect(),
            MV = VV.offsetWidth / Math.max(1, XV.width),
            LV = XV.left + (VV.clientLeft + VV.clientWidth) / MV,
            jV = null === kV || void 0 === kV || null === (GV = kV()) || void 0 === GV ? void 0 : GV.getBoundingClientRect(),
            RV = !!jV && jV.top < XV.bottom && jV.bottom > XV.top && jV.left >= LV && jV ? jV.left : null === FV || void 0 === FV || null === (iV = FV()) || void 0 === iV ? void 0 : iV.getBoundingClientRect().right;
          void 0 !== RV && (dV = Math.max(0, Math.min(dV, (RV - LV) * MV))), lV.style.left = `${yV}px`, lV.style.top = `${IV}px`, lV.style.width = `${dV}px`, lV.style.height = `${VV.clientHeight}px`
        };
        fV(), window.addEventListener("resize", fV);
        const KV = new ResizeObserver(fV);
        KV.observe(VV);
        const yV = () => {
          for (const GV of VV.children) KV.observe(GV)
        };
        yV();
        const IV = new MutationObserver((() => {
          yV(), fV()
        }));
        IV.observe(VV, {
          childList: !0
        });
        for (const GV of [lV.parentElement, lV.offsetParent, null === FV || void 0 === FV ? void 0 : FV(), null === kV || void 0 === kV ? void 0 : kV()]) GV && KV.observe(GV);
        return () => {
          window.removeEventListener("resize", fV), KV.disconnect(), IV.disconnect()
        }
      }), [GV, FV, kV]);
      return (0, XV.jsx)("div", {
        ref: iV,
        className: fd,
        onPointerDown: VV => {
          const FV = GV.current,
            kV = iV.current;
          if (!FV || !kV) return;
          VV.preventDefault(), VV.stopPropagation();
          const lV = kV.getBoundingClientRect(),
            fV = kV.offsetHeight / Math.max(1, lV.height),
            KV = function(VV) {
              let {
                y: GV,
                clientHeight: FV,
                scrollHeight: kV,
                scrollTop: iV
              } = VV;
              const lV = FV,
                fV = Math.max(1, kV - FV),
                KV = Math.min(lV, lV * FV / Math.max(1, kV)),
                yV = (lV - KV) * Math.min(fV, Math.max(0, iV)) / fV,
                IV = Math.max(0, (44 - KV) / 2);
              return GV >= yV - IV && GV <= yV + KV + IV ? {
                kind: "drag",
                scrollPerPixel: fV / Math.max(1, lV - KV)
              } : {
                kind: "page",
                by: (GV < yV ? -1 : 1) * FV * .875
              }
            }({
              y: (VV.clientY - lV.top) * fV,
              clientHeight: FV.clientHeight,
              scrollHeight: FV.scrollHeight,
              scrollTop: FV.scrollTop
            });
          if ("page" === KV.kind) return void FV.scrollBy({
            top: KV.by,
            behavior: "smooth"
          });
          kV.setPointerCapture(VV.pointerId);
          const yV = VV.pointerId,
            IV = VV.clientY,
            dV = FV.scrollTop,
            XV = VV => {
              VV.pointerId === yV && (FV.scrollTop = dV + (VV.clientY - IV) * fV * KV.scrollPerPixel)
            },
            MV = VV => {
              VV.pointerId === yV && (kV.removeEventListener("pointermove", XV), kV.removeEventListener("pointerup", MV), kV.removeEventListener("pointercancel", MV))
            };
          kV.addEventListener("pointermove", XV), kV.addEventListener("pointerup", MV), kV.addEventListener("pointercancel", MV)
        },
        onWheel: VV => {
          const FV = GV.current;
          if (FV) {
            const GV = VV.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : VV.deltaMode === WheelEvent.DOM_DELTA_PAGE ? FV.clientHeight : 1;
            FV.scrollTop += VV.deltaY * GV
          }
        },
        onPointerUp: VV => VV.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var yd = FV(2941),
      Id = FV(12771);
    class dd {
      constructor(VV, GV, FV) {
        this.commit = VV, this.delayMs = GV, this.defers = FV, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const VV = this.pending;
          null !== VV && (this.pending = null, this.commit(VV))
        }
      }
      type(VV) {
        this.pending = VV, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(VV) {
        var GV;
        return null !== (GV = this.pending) && void 0 !== GV ? GV : VV
      }
      isHeld() {
        return this.held
      }
      setHeld(VV) {
        this.held = VV, VV || this.flush()
      }
    }

    function Xd(VV, GV) {
      for (let FV = VV.indexOf(GV); - 1 !== FV; FV = VV.indexOf(GV, FV + 1))
        if (0 === FV || !/[\p{L}\p{N}]/u.test(VV[FV - 1])) return !0;
      return !1
    }
    const Md = () => document.querySelector(".Inventory .InvenBodyRight"),
      Ld = () => document.querySelector(".Inventory .InvenLeftSide");

    function jd(VV) {
      return null === VV ? "creativeInventory:all" : `creativeInventory:${VV}`
    }

    function Rd(VV) {
      let {
        category: GV
      } = VV;
      return null === GV ? (0, XV.jsx)(JV.e, {
        name: "layer-group"
      }) : (0, XV.jsx)(CV.e, {
        itemName: yf.creativeItemCategoryIcons[GV],
        amount: 0
      })
    }

    function ed(VV) {
      let {
        labelKey: GV,
        isSelected: FV,
        onSelect: kV,
        setHovered: iV,
        children: lV
      } = VV;
      return (0, XV.jsx)("div", {
        className: KV()("CreativeCategoryTab", {
          Selected: FV
        }),
        onClick: kV,
        onPointerEnter: VV => {
          (0, NV.s)(VV) || iV(!0, {
            name: {
              translationKey: GV
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          iV(!1)
        },
        children: lV
      })
    }

    function gd(VV) {
      let {
        categories: GV,
        selectedCategory: FV,
        onSelect: kV
      } = VV;
      const {
        t: iV
      } = (0, tV.D)(), [fV, yV] = (0, lV.useState)(!1), IV = (0, lV.useRef)(null), dV = (0, lV.useCallback)((() => {
        yV(!1)
      }), []);
      return (0, yd.e)(IV, dV), (0, XV.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: IV,
        children: [(0, XV.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            yV(!fV)
          },
          children: [(0, XV.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, XV.jsx)(Rd, {
              category: FV
            })
          }), (0, XV.jsx)("span", {
            children: iV(jd(FV))
          }), (0, XV.jsx)(JV.e, {
            name: fV ? "caret-up" : "caret-down"
          })]
        }), fV && (0, XV.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: GV.map((VV => (0, XV.jsxs)("div", {
            className: KV()("CreativeCategoryDropdownOption", {
              Selected: FV === VV
            }),
            onClick: () => {
              kV(VV), yV(!1)
            },
            children: [(0, XV.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, XV.jsx)(Rd, {
                category: VV
              })
            }), (0, XV.jsx)("span", {
              children: iV(jd(VV))
            })]
          }, null !== VV && void 0 !== VV ? VV : "all")))
        })]
      })
    }
    const Yd = (0, lV.memo)((function(VV) {
      let {
        creativeScrollDiv: GV,
        playerInvenNumSlots: FV,
        getSetHoveringForIdx: kV,
        getPointerDownForIdx: iV,
        getPointerUpForIdx: fV,
        creativeSearchVal: yV,
        setCreativeSearchVal: dV,
        creativeCategory: MV,
        setCreativeCategory: LV,
        show: RV
      } = VV;
      const {
        t: eV
      } = (0, tV.D)(), gV = (0, xV.i)("creativeVisibility"), {
        userContext: YV
      } = (0, Pi.e)(), OV = (0, oV.l)("canUseDevCreativeItems"), qV = YV.playerHasRank("developer") || !!OV, AV = (0, lV.useMemo)((() => od("", gV, qV)), [gV, qV]);
      (0, lV.useEffect)((() => {
        const VV = (0, yf.creativeItemIds)();
        jV.gameBridge.send("prewarmCreativeIcons", AV.filter((GV => !(0, yf.showOnlyInCreativeCategory)(VV[GV]))).slice(0, 63).map((GV => String(VV[GV]))))
      }), [AV]);
      const TV = (0, lV.useMemo)((() => {
          const VV = (0, yf.creativeItemIds)(),
            GV = new Set(AV.map((GV => (0, yf.creativeCategoryOf)(VV[GV]))));
          return yf.creativeItemCategories.filter((VV => GV.has(VV)))
        }), [AV]),
        cV = null !== MV && TV.includes(MV) ? MV : null,
        pV = (0, lV.useMemo)((() => "" === yV ? AV : od(yV, gV, qV)), [AV, yV, gV, qV]),
        aV = (0, lV.useMemo)((() => {
          const VV = (0, yf.creativeItemIds)();
          if (null !== cV) {
            const GV = pV.filter((GV => (0, yf.creativeCategoryOf)(VV[GV]) === cV));
            return "" !== yV ? GV : (0, yf.orderCreativeTabIdxs)(GV)
          }
          return "" === yV ? pV.filter((GV => !(0, yf.showOnlyInCreativeCategory)(VV[GV]))) : pV
        }), [pV, cV, yV]),
        BV = kV();

      function mV(VV) {
        LV(VV), GV.current.scrollTop = 0
      }
      const DV = [null, ...TV],
        {
          isTouchScreen: CV
        } = (0, wV.l)(["isTouchScreen"]),
        UV = !CV,
        EV = (0, lV.useRef)(null),
        [uV, rV] = (0, lV.useState)(0);
      (0, lV.useEffect)((() => {
        const VV = EV.current;
        if (!VV) return;
        const GV = new ResizeObserver((VV => {
          rV(VV[0].contentRect.height)
        }));
        return GV.observe(VV), () => {
          GV.disconnect()
        }
      }), [UV]);
      const ZV = (0, lV.useRef)(null),
        WV = (0, lV.useCallback)((function VV() {
          "up" === ZV.current ? GV.current.scrollTop -= 10 : "down" === ZV.current && (GV.current.scrollTop += 10), ZV.current && requestAnimationFrame(VV)
        }), [GV]),
        vV = (0, lV.useCallback)((function(VV) {
          ZV.current || (ZV.current = VV, WV())
        }), [WV]);

      function SV() {
        ZV.current = null
      }
      const PV = (0, lV.useRef)({
        creativeSearchVal: yV,
        setCreativeSearchVal: dV
      });
      PV.current = {
        creativeSearchVal: yV,
        setCreativeSearchVal: dV
      };
      const [HV] = (0, lV.useState)((() => new dd((VV => {
        PV.current.setCreativeSearchVal(VV)
      }), 250, zV.k))), nV = VV => {
        var FV;
        null === (FV = GV.current) || void 0 === FV || FV.classList.toggle("CreativeItemSlotsStale", VV)
      };
      (0, IV.d)(Id.b, (VV => {
        HV.setHeld(VV), VV || nV(!1)
      })), (0, lV.useEffect)((() => HV.flush), [HV]);
      const sV = (0, XV.jsx)(EI.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: yV,
          maxLength: 1e4,
          onValueChange: (VV, GV) => {
            "" === HV.getTyped(PV.current.creativeSearchVal) && "" !== VV && LV(null), HV.type(VV), nV(HV.isHeld())
          },
          onEnter: HV.flush,
          blurOnEnter: !0
        }),
        NV = (0, XV.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [CV && (0, XV.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, XV.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                vV("up")
              },
              onPointerLeave: SV,
              onPointerUp: SV,
              children: (0, XV.jsx)(JV.e, {
                name: "arrow-up"
              })
            }), (0, XV.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                vV("down")
              },
              onPointerLeave: SV,
              onPointerUp: SV,
              children: (0, XV.jsx)(JV.e, {
                name: "arrow-up"
              })
            })]
          }), (0, XV.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: GV,
            children: [0 === aV.length && "" !== yV && (0, XV.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: eV("general:noResults")
            }), (0, XV.jsx)(JI.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [yV, cV],
              observerRoot: "CreativeItemSlots",
              observing: RV,
              children: aV.map((VV => {
                const GV = FV + VV;
                return (0, XV.jsx)(VG, {
                  idx: GV,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: kV(GV),
                  pointerDown: iV(GV),
                  pointerUp: fV(GV)
                }, GV)
              }))
            })]
          }), CV && (0, XV.jsx)(Kd, {
            scrollerRef: GV,
            panel: Ld,
            stopAt: Md
          })]
        });
      return (0, XV.jsxs)("div", {
        className: KV()("CreativeItemSlotsWrapper", UV ? "WithRail" : "WithDropdown"),
        children: [UV && (0, XV.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: EV,
          style: {
            "--rail-height": uV > 0 ? `${uV}px` : void 0,
            "--tab-rows": Math.ceil(DV.length / 2)
          },
          children: DV.map((VV => (0, XV.jsx)(ed, {
            labelKey: jd(VV),
            isSelected: cV === VV,
            onSelect: () => {
              mV(VV)
            },
            setHovered: BV,
            children: (0, XV.jsx)(Rd, {
              category: VV
            })
          }, null !== VV && void 0 !== VV ? VV : "all")))
        }), (0, XV.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, XV.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [sV, !UV && (0, XV.jsx)(gd, {
              categories: DV,
              selectedCategory: cV,
              onSelect: mV
            })]
          }), NV]
        })]
      })
    }));

    function wd(VV) {
      var GV;
      return null !== (GV = (0, Kf.f)(VV)) && void 0 !== GV ? GV : ""
    }

    function od(VV, GV, FV) {
      let {
        publicLobby: kV,
        shownInGame: iV
      } = GV;
      const lV = VV.toLowerCase(),
        fV = (0, yf.creativeItemIds)(),
        KV = VV => {
          var GV;
          const lV = fV[VV];
          return !(0, yf.itemIsDisabled)(lV, kV, null === (GV = iV[wd(lV)]) || void 0 === GV || GV, FV)
        };
      if ("" === lV) return fV.map(((VV, GV) => GV)).filter((VV => !(0, yf.showOnlyInCreativeSearch)(fV[VV]))).filter(KV);
      const yV = function(VV, GV) {
        const FV = [],
          kV = [],
          iV = [];
        for (const [lV, fV] of VV.entries()) fV === GV ? FV.push(lV) : Xd(fV, GV) ? kV.push(lV) : fV.includes(GV) && iV.push(lV);
        return [...FV, ...kV, ...iV]
      }(fV.map((VV => wd(VV).toLowerCase())), lV);
      for (const [IV, dV] of(0, yf.creativeAltNames)())
        for (const VV of dV)
          if (VV.toLowerCase().includes(lV)) {
            const VV = fV.indexOf(IV);
            yV.includes(VV) || yV.push(VV)
          } return yV.filter(KV)
    }
    var Od = FV(39259);

    function td(VV) {
      return VV > XG.f
    }

    function qd(VV) {
      const GV = VV / 2,
        FV = [];
      for (let kV = 0; kV < GV / 6; kV++)
        for (let VV = 0; VV < 12; VV++) {
          const iV = VV < 6 ? 0 : GV;
          FV.push(iV + 6 * kV + VV % 6)
        }
      return FV
    }

    function Ad(VV) {
      let {
        numSlots: GV,
        renderSlot: FV
      } = VV;
      const {
        t: kV
      } = (0, tV.D)(), iV = (0, lV.useRef)(null);
      var fV;
      return fV = iV, (0, lV.useLayoutEffect)((() => {
        var VV;
        const GV = null === (VV = fV.current) || void 0 === VV ? void 0 : VV.closest(".InvenBody");
        if (!GV) return;
        const FV = () => {
          GV.style.zoom = "";
          const VV = parseFloat(getComputedStyle(document.documentElement).fontSize),
            FV = window.innerWidth - 2 * VV,
            kV = GV.getBoundingClientRect().width;
          kV > FV && (GV.style.zoom = "" + FV / kV)
        };
        return FV(), window.addEventListener("resize", FV), () => {
          window.removeEventListener("resize", FV), GV.style.zoom = ""
        }
      }), [fV]), (0, XV.jsxs)("div", {
        ref: iV,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, XV.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kV("doubleChest:title")
        }), (0, XV.jsx)("div", {
          className: "GridItemSlots",
          children: qd(GV).map((VV => FV(VV)))
        })]
      })
    }

    function Td(VV) {
      let {
        PG: GV,
        initialPasskey: FV
      } = VV;
      const {
        t: kV
      } = (0, tV.D)(), [iV, fV] = (0, lV.useState)(FV), [KV, yV] = (0, lV.useState)(FV);
      (0, lV.useEffect)((() => {
        fV(FV), yV(FV)
      }), [...GV]);
      return (0, XV.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, XV.jsx)("div", {
          className: "SmallTextBold",
          children: kV("ironChest:currentPasskey", {
            currentPasskey: iV.join("")
          })
        }), (0, XV.jsx)(qI, {
          className: "IronChestPasskeyEditor",
          WK: KV,
          onPasskeyUpdated: yV,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            jV.gameBridge.send("changeIronChestPasskey", {
              pos: [...GV],
              WK: [...KV]
            }), fV([...KV])
          }
        })]
      })
    }

    function cd(VV, GV) {
      return "Iron" === VV.type && VV.ironChest.ownerDbId === GV
    }

    function pd(VV) {
      let {
        variation: GV,
        canCraft: FV,
        show: kV,
        creativeMounted: iV,
        specialItemRef: lV,
        draggedInfo: fV,
        getSetHovering: yV,
        getPointerDownForIdx: IV,
        getPointerUpForIdx: dV,
        enchantingTablePosition: MV,
        enchantingTableBlockName: LV,
        selectedCraftable: jV,
        dispatchSelectedCraftable: RV,
        creativeScrollDiv: eV,
        creativeSearchVal: gV,
        setCreativeSearchVal: YV,
        creativeCategory: wV,
        setCreativeCategory: oV,
        onCraft: OV
      } = VV;
      const {
        userContext: qV
      } = (0, Pi.e)(), {
        t: AV
      } = (0, tV.D)(), TV = (0, xV.g)("inventory", (VV => VV.chest)), cV = (0, xV.g)("inventory", (VV => VV.player.length)), pV = (0, xV.g)("inventory", (VV => VV.creative));
      if (0 === cV) return null;
      let aV, BV;
      const mV = VV => {
          const GV = cV + VV;
          return (0, XV.jsx)(VG, {
            idx: GV,
            draggedInfo: fV,
            specialItemInfo: lV.current,
            setHovered: yV(GV),
            pointerDown: IV(GV),
            pointerUp: dV(GV)
          }, GV)
        },
        DV = TV ? (0, Od.e)(TV.type) : null;
      if (DV) aV = KV()("InvenLeftSideChestCustom", DV.className), BV = (0, XV.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: DV.render({
          PG: TV.pos,
          renderSlot: mV
        })
      });
      else if (TV) {
        const VV = TV.pos,
          GV = "Iron" === TV.type || "Moonstone" === TV.type ? TV.type : "Standard";
        aV = `InvenLeftSideChest${GV}`;
        const FV = td(TV.numSlots);
        BV = (0, XV.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [cd(TV, qV.whamm) && (0, XV.jsx)(Td, {
            PG: VV,
            initialPasskey: TV.ironChest.WK
          }), FV && (0, XV.jsx)(Ad, {
            numSlots: TV.numSlots,
            renderSlot: mV
          }), !FV && (0, XV.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, XV.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: AV("Moonstone" === GV ? "item:moonstoneChest" : "Iron" === GV ? "item:ironChest" : "item:chest")
            }), (0, XV.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(TV.numSlots).fill(0).map(((VV, GV) => mV(GV)))
            })]
          })]
        })
      } else if (!pV || GV && FV)
        if (FV && "Enchanting Table" === GV) aV = `InvenLeftSide${(null!==LV&&void 0!==LV?LV:"").replace(/ /gi,"")}`, BV = (0, XV.jsx)(BI, {
          specialItemInfo: lV.current,
          setHovered: yV,
          pointerDown: IV(sV),
          pointerUp: dV(sV),
          enchantingTablePosition: MV,
          enchantingTableBlockName: LV
        });
        else if (FV && "Salvaging Table" === GV) aV = "InvenLeftSideSalvagingTable", BV = (0, XV.jsx)(DI, {
        specialItemInfo: lV.current,
        setSpecialItemInfo: VV => {
          lV.current = VV
        },
        setHovered: yV,
        pointerDown: IV(sV),
        pointerUp: dV(sV)
      });
      else {
        if (!FV) return null;
        aV = `InvenLeftSide${(null!==GV&&void 0!==GV?GV:"HandCrafting").replace(/ /gi,"")}`, BV = (0, XV.jsx)(ld, {
          show: kV,
          onCraft: OV,
          craftingStation: GV,
          selectedCraftable: jV,
          dispatchSelectedCraftable: RV,
          setHovered: yV()
        })
      } else aV = "InvenLeftSideCreative", BV = iV ? (0, XV.jsx)(Yd, {
        creativeScrollDiv: eV,
        playerInvenNumSlots: cV,
        getSetHoveringForIdx: yV,
        getPointerDownForIdx: IV,
        getPointerUpForIdx: dV,
        creativeSearchVal: gV,
        setCreativeSearchVal: YV,
        creativeCategory: wV,
        setCreativeCategory: oV,
        show: kV
      }) : null;
      const CV = !!TV || FV && !!GV;
      return (0, XV.jsx)(qi.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${aV}`,
        "data-pad-inventory-start": CV ? "" : void 0,
        children: BV
      })
    }
    var Bd = FV(460),
      md = FV(24114),
      Dd = FV(24119),
      Cd = FV(24122);
    const Ud = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: FV(24128)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Dd
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: Cd
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: FV(24135)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: md
      }
    };

    function Jd(VV) {
      const {
        sprite: GV,
        image: FV
      } = Ud[VV];
      return hy(GV, Ny.f.ITEM, FV)
    }

    function Ed(VV) {
      let {
        draggedInfo: GV,
        specialItemInfo: FV,
        craftFlyAnims: kV,
        getSetHovering: iV,
        getPointerDownForIdx: lV,
        getPointerUpForIdx: fV,
        variation: KV,
        canCraft: yV,
        isNewSlot: IV
      } = VV;
      const dV = (0, xV.g)("inventory", (VV => VV.player.length));
      return 0 === dV ? null : (0, XV.jsxs)(qi.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, XV.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(Bd.e.length).fill(0).map(((VV, MV) => {
            const LV = dV - Bd.e.length + MV;
            return (0, XV.jsx)(VG, {
              idx: LV,
              draggedInfo: GV,
              specialItemInfo: FV,
              craftFlyHoldbackInfo: KG(kV, LV),
              setHovered: iV(LV),
              pointerDown: lV(LV),
              pointerUp: fV(LV),
              defaultIconB64: Jd(Bd.e[MV]),
              variation: yV ? KV : void 0,
              showNewDot: IV(LV)
            }, LV)
          }))
        }), (0, XV.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(dV - 10 - Bd.e.length).fill(0).map(((VV, MV) => {
            const LV = dV - Bd.e.length - MV - 1;
            return (0, XV.jsx)(VG, {
              idx: LV,
              draggedInfo: GV,
              specialItemInfo: FV,
              craftFlyHoldbackInfo: KG(kV, LV),
              setHovered: iV(LV),
              pointerDown: lV(LV),
              pointerUp: fV(LV),
              variation: yV ? KV : void 0,
              showNewDot: IV(LV)
            }, LV)
          }))
        })]
      })
    }
    var ud = FV(5778);
    const rd = {};

    function Zd(VV, GV) {
      var FV, kV, iV, lV, fV, KV, yV, IV;
      return VV.name === GV.name && ((null === (FV = VV.attributes) || void 0 === FV || null === (kV = FV.customAttributes) || void 0 === kV ? void 0 : kV.stackKey) === (null === (iV = GV.attributes) || void 0 === iV || null === (lV = iV.customAttributes) || void 0 === lV ? void 0 : lV.stackKey) && (!0 !== (null === (fV = VV.attributes) || void 0 === fV || null === (KV = fV.customAttributes) || void 0 === KV ? void 0 : KV.unstackable) && !0 !== (null === (yV = GV.attributes) || void 0 === yV || null === (IV = yV.customAttributes) || void 0 === IV ? void 0 : IV.unstackable)))
    }

    function Wd(VV) {
      const {
        e: GV,
        idx: FV
      } = VV, kV = (0, NV.o)(VV.readInventory(), FV), iV = (0, NV.r)(GV); - 1 === FV ? function(VV, GV) {
        const {
          draggedInfoRef: FV,
          removeItem: kV,
          removeDraggedInfoRef: iV,
          close: lV
        } = VV;
        if (FV.current) {
          const VV = GV && FV.current.amount || 1;
          kV(FV.current.idx, VV, !0) && (FV.current.amount -= VV, FV.current.amount <= 0 && iV())
        } else GV && lV()
      }(VV, iV) : FV === sV ? function(VV, GV) {
        const {
          e: FV,
          draggedInfoRef: kV,
          specialItemRef: iV,
          moveAmtIntoSlot: lV,
          removeDraggedInfoRef: fV
        } = VV;
        if ((0, NV.B)(FV) && iV.current) iV.current = null;
        else if (kV.current && iV.current && (kV.current.idx === iV.current.idx || Zd(kV.current, iV.current)) && kV.current.amount > 0 && iV.current.amount > 0 && iV.current.amount < OI.h.maxItemStackSize)
          if (kV.current.idx === iV.current.idx) {
            if (GV) {
              const VV = Math.min(kV.current.amount, OI.h.maxItemStackSize - iV.current.amount);
              iV.current.amount += VV, kV.current.amount -= VV
            } else kV.current.amount--, iV.current.amount++;
            kV.current.amount <= 0 && fV()
          } else if (GV) {
          const VV = Math.min(kV.current.amount, OI.h.maxItemStackSize - iV.current.amount);
          lV(iV.current.idx, VV) && (iV.current.amount += VV)
        } else {
          lV(iV.current.idx, 1) && iV.current.amount++
        } else if (kV.current && !iV.current && !GV && kV.current.amount > 0) kV.current.amount--, iV.current = {
          idx: kV.current.idx,
          name: kV.current.name,
          attributes: kV.current.attributes,
          amount: 1
        }, kV.current.amount <= 0 && fV();
        else {
          const VV = kV.current;
          kV.current = iV.current, iV.current = VV
        }
      }(VV, iV) : (0, NV.B)(GV) ? function(VV, GV) {
        var FV, kV;
        const {
          idx: iV,
          draggedInfoRef: lV,
          specialItemRef: fV,
          canCraft: KV,
          variation: yV,
          swapSlots: IV,
          moveIntoSlots: dV
        } = VV;
        if (!GV) return;
        let XV = GV.amount;
        iV === (null === (FV = lV.current) || void 0 === FV ? void 0 : FV.idx) && (XV = lV.current.amount <= 0 ? 0 : GV.amount - lV.current.amount);
        iV === (null === (kV = fV.current) || void 0 === kV ? void 0 : kV.idx) && (XV = fV.current.amount <= 0 ? 0 : GV.amount - fV.current.amount);
        if (0 === XV) return;
        const MV = VV.readInventory(),
          LV = MV.player.length,
          jV = MV.chest,
          RV = LV - Bd.e.length,
          eV = () => {
            if (!(0, zV.k)()) return void dV(10, RV, iV, XV);
            const VV = VV => {
              const FV = (0, NV.o)(MV, VV);
              return FV ? {
                amount: FV.amount,
                stacksWithMoved: Zd(FV, GV)
              } : null
            };
            for (const GV of ((VV, GV, FV, kV, iV) => {
                const lV = [];
                let fV = kV;
                if (null !== kV) {
                  let KV = 0;
                  for (let kV = GV; kV < FV; kV++) {
                    const GV = VV(kV);
                    null !== GV && void 0 !== GV && GV.stacksWithMoved && null !== GV.amount && GV.amount > 0 && (KV += Math.max(0, iV - GV.amount))
                  }
                  const yV = Math.min(kV, KV);
                  if (yV > 0 && (lV.push({
                      start: GV,
                      end: FV,
                      amount: yV
                    }), fV = kV - yV), fV <= 0) return lV
                }
                for (let KV = FV - 1; KV >= GV; KV--)
                  if (null === VV(KV)) {
                    lV.push({
                      start: KV,
                      end: KV + 1,
                      amount: fV
                    });
                    break
                  } return lV
              })(VV, 10, RV, XV, OI.h.maxItemStackSize)) dV(GV.start, GV.end, iV, GV.amount)
          };
        if (!KV || "Enchanting Table" !== yV && "Salvaging Table" !== yV) {
          const FV = (0, PV.ob)(GV.name),
            kV = FV ? (0, PV.nb)(FV) : null;
          if (!Bd.e.includes(FV) || iV !== kV && (0, NV.q)(MV, VV.itemInfo, kV, iV))
            if (jV) {
              const [VV, GV] = (0, NV.x)(MV, iV);
              dV(VV, GV, iV, XV)
            } else MV.creative ? iV < 10 ? eV() : iV < LV ? dV(0, 10, iV, XV) : dV(0, LV - Bd.e.length, iV, null !== GV.amount ? OI.h.maxItemStackSize : null) : iV < 10 ? eV() : dV(0, 10, iV, XV);
          else iV < LV - Bd.e.length || iV >= LV ? !IV(kV, iV) && (0, NV.p)(MV, iV) && dV(0, RV, iV, XV) : (dV(0, LV - Bd.e.length, kV, XV), jI.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else fV.current = {
          idx: iV,
          name: GV.name,
          attributes: GV.attributes,
          amount: null !== GV.amount ? XV : 0
        }
      }(VV, kV) : VV.draggedInfoRef.current ? function(VV, GV, FV, kV) {
        const {
          draggedInfoRef: iV,
          specialItemRef: lV,
          moveAmtIntoSlot: fV,
          swapSlots: KV,
          removeItem: yV,
          removeDraggedInfoRef: IV
        } = VV, dV = VV.readInventory(), XV = iV.current.idx;
        if (FV && (GV === XV || Zd(iV.current, FV)) && iV.current.amount > 0 && (0, NV.d)(FV) > 0 && (FV.amount < OI.h.maxItemStackSize || GV === XV)) kV ? FV.amount + iV.current.amount <= OI.h.maxItemStackSize || GV === XV ? fV(GV, iV.current.amount) : fV(GV, OI.h.maxItemStackSize - FV.amount) : fV(GV, 1);
        else if (iV.current.amount > 0 && !FV) fV(GV, kV ? iV.current.amount : 1);
        else if (kV || FV || 0 === iV.current.amount)
          if ((0, NV.p)(dV, GV)) {
            const VV = 0 === iV.current.amount ? 1 : iV.current.amount;
            yV(iV.current.idx, VV, !1) && IV()
          } else {
            var MV;
            const FV = (null === (MV = lV.current) || void 0 === MV ? void 0 : MV.idx) === GV;
            if (KV(GV, iV.current.idx)) {
              const kV = VV.readInventory(),
                fV = (0, NV.o)(kV, XV),
                KV = (0, NV.p)(kV, iV.current.idx);
              if (fV && iV.current.idx !== GV && !KV) {
                let VV = (0, NV.d)(fV);
                FV && (VV -= lV.current.amount), iV.current = FV && 0 === VV ? null : {
                  idx: iV.current.idx,
                  name: fV.name,
                  attributes: fV.attributes,
                  amount: VV
                }
              } else IV()
            }
          }
        else fV(GV, 1)
      }(VV, FV, kV, iV) : function(VV, GV, FV, kV) {
        var iV;
        const {
          draggedInfoRef: lV,
          specialItemRef: fV
        } = VV;
        if (!FV) return;
        let KV = (0, NV.d)(FV);
        const yV = (null === (iV = fV.current) || void 0 === iV ? void 0 : iV.idx) === GV;
        yV && (KV -= fV.current.amount);
        kV || (KV = Math.ceil(KV / 2));
        lV.current = yV && 0 === KV ? null : {
          idx: GV,
          name: FV.name,
          attributes: FV.attributes,
          amount: KV
        }
      }(VV, FV, kV, iV)
    }

    function vd(VV, GV, FV) {
      return Math.round((GV + VV) * FV) / FV - GV
    }
    const Sd = new WeakMap;

    function Pd(VV) {
      const GV = window.devicePixelRatio || 1,
        FV = Sd.get(VV);
      if (FV && FV.pixelRatio === GV && FV.width === window.innerWidth && FV.height === window.innerHeight) return FV;
      let kV = 0,
        iV = 0;
      const lV = VV.offsetParent;
      if (lV) {
        const VV = lV.getBoundingClientRect();
        kV = VV.left + lV.clientLeft, iV = VV.top + lV.clientTop
      }
      const fV = {
        left: kV,
        top: iV,
        pixelRatio: GV,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, RG.R)(document)
      };
      return Sd.set(VV, fV), fV
    }

    function Hd(VV, GV, FV) {
      const {
        left: kV,
        top: iV,
        pixelRatio: lV
      } = Pd(VV);
      return `translate(${vd(GV,kV,lV)}px, ${vd(FV,iV,lV)}px)`
    }

    function nd(VV) {
      const {
        halfRem: GV
      } = Pd(VV);
      return Hd(VV, GV, GV)
    }

    function xd(VV, GV) {
      return !!GV && GV.name === VV.name
    }

    function sd(VV) {
      return (0, lV.useMemo)((() => {
        const GV = new Map;
        return function() {
          let FV = GV.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === FV && (FV = VV(...arguments), GV.set(arguments.length <= 0 ? void 0 : arguments[0], FV)), FV
        }
      }), [VV])
    }
    var Nd = FV(7847);

    function zd(VV, GV, FV) {
      let kV = 0,
        iV = null;
      const lV = () => {
        const FV = VV.slice(kV, kV + 12);
        return kV += FV.length, GV(FV) && kV < VV.length
      };
      if (!lV()) return null;
      const fV = () => {
        iV = function(VV) {
          let GV = !1;
          const FV = (0, Nd.u)((() => {
            FV(), queueMicrotask((() => {
              GV || VV()
            }))
          }));
          return () => {
            GV = !0, FV()
          }
        }((() => {
          iV = null;
          let VV = !1;
          try {
            VV = lV()
          } finally {
            VV ? fV() : FV()
          }
        }))
      };
      return fV(), {
        cancel: () => {
          var VV;
          null === (VV = iV) || void 0 === VV || VV(), iV = null
        }
      }
    }

    function bd(VV, GV) {
      return Math.hypot(VV.x - GV.x, VV.y - GV.y) <= 24
    }

    function hd(VV, GV) {
      const FV = VV.player.length;
      return !(GV < 0) && (GV < FV ? GV < FV - Bd.e.length : !!VV.chest && GV < FV + VV.chest.numSlots)
    }

    function Qd(VV, GV, FV) {
      var kV, iV;
      const lV = (0, NV.o)(VV, GV.idx);
      if (!lV || null === lV.amount || GV.amount <= 0 || !hd(VV, GV.idx)) return null;
      const fV = VV.player.length,
        KV = !!(0, Od.e)(null !== (kV = null === (iV = VV.chest) || void 0 === iV ? void 0 : iV.type) && void 0 !== kV ? kV : null);
      if (GV.idx >= fV && KV) return null;
      let yV = OI.h.maxItemStackSize - lV.amount;
      const IV = function(VV) {
          var GV, FV;
          const kV = [],
            iV = VV.player.length + (null !== (GV = null === (FV = VV.chest) || void 0 === FV ? void 0 : FV.numSlots) && void 0 !== GV ? GV : 0);
          for (let lV = 0; lV < iV; lV++) hd(VV, lV) && kV.push(lV);
          return kV
        }(VV).flatMap((kV => {
          const iV = (0, NV.o)(VV, kV),
            yV = kV >= fV;
          return kV !== GV.idx && kV !== (null === FV || void 0 === FV ? void 0 : FV.idx) && !(KV && yV) && !!iV && null !== iV.amount && iV.amount > 0 && Zd(iV, lV) ? [{
            idx: kV,
            amount: iV.amount
          }] : []
        })),
        dV = VV => VV >= OI.h.maxItemStackSize ? 1 : 0;
      IV.sort(((VV, GV) => dV(VV.amount) - dV(GV.amount)));
      const XV = [];
      for (const LV of IV) {
        if (yV <= 0) break;
        const VV = Math.min(LV.amount, yV);
        XV.push({
          from: LV.idx,
          amount: VV
        }), yV -= VV
      }
      if (0 === XV.length) return null;
      const MV = (null === FV || void 0 === FV ? void 0 : FV.idx) === GV.idx ? FV.amount : 0;
      return {
        moves: XV,
        heldBase: lV.amount - MV
      }
    }

    function VX(VV, GV, FV, kV) {
      if (GV.amount <= 0 || FV === (null === kV || void 0 === kV ? void 0 : kV.idx) || !hd(VV, FV) || (0, NV.p)(VV, GV.idx)) return null;
      const iV = (0, NV.o)(VV, FV);
      var lV;
      if (FV === GV.idx) return OI.h.maxItemStackSize - (iV ? (null !== (lV = iV.amount) && void 0 !== lV ? lV : 0) - GV.amount : 0);
      if (!iV) return OI.h.maxItemStackSize;
      if (null === iV.amount || !Zd(iV, GV)) return null;
      const fV = OI.h.maxItemStackSize - iV.amount;
      return fV > 0 ? fV : null
    }
    const GX = "data-spread-amount";

    function FX() {
      return jV.gameBridge.latest("inventory")
    }
    const kX = new WeakSet;

    function iX(VV, GV, FV) {
      if (!xd(VV, GV)) return null;
      const kV = GV.amount - ((null === FV || void 0 === FV ? void 0 : FV.idx) === VV.idx ? FV.amount : 0);
      return function(VV) {
        return kX.has(VV)
      }(VV) && kV < VV.amount ? kV > 0 ? kV : null : GV.amount < VV.amount ? null : VV.amount
    }

    function lX(VV) {
      return "mouse" === VV.pointerType && void 0 !== VV.pointerId && !(0, NV.B)(VV)
    }

    function fX(VV) {
      return document.querySelectorAll(`[data-inven-idx="${VV}"]`)
    }

    function KX(VV) {
      for (const GV of VV) fX(GV).forEach((VV => {
        VV.removeAttribute(GX)
      }))
    }

    function yX(VV) {
      const {
        show: GV
      } = VV, FV = (0, lV.useRef)(VV);
      FV.current = VV;
      const kV = (0, lV.useRef)(null),
        iV = (0, lV.useRef)(null),
        fV = (0, lV.useRef)(null),
        KV = (0, lV.useRef)(function() {
          let VV = null;
          return {
            EX: GV => {
              VV = {
                ...GV,
                lifted: !1
              }
            },
            lift: (GV, FV, kV, iV) => {
              var lV;
              (null === (lV = VV) || void 0 === lV ? void 0 : lV.pointerId) === GV && (iV === VV.idx && bd(VV, {
                x: FV,
                y: kV
              }) ? VV.lifted = !0 : VV = null)
            },
            take: GV => {
              const FV = VV;
              if (VV = null, null === FV || void 0 === FV || !FV.lifted || FV.idx !== GV.idx) return !1;
              const kV = GV.timeStamp - FV.timeStamp;
              return kV >= 0 && kV <= 400 && bd(FV, GV)
            },
            forget: () => {
              VV = null
            }
          }
        }()),
        yV = (0, lV.useRef)([]),
        IV = (0, lV.useRef)(null),
        dV = (0, lV.useRef)(null),
        XV = (VV, GV) => function(VV, GV, FV, kV, iV) {
          if (0 === FV.length) return [];
          const lV = "even" === kV ? Math.floor(GV.amount / FV.length) : 1;
          return FV.map((FV => {
            var kV;
            return {
              idx: FV,
              amount: Math.min(lV, null !== (kV = VX(VV, GV, FV, iV)) && void 0 !== kV ? kV : 0)
            }
          })).filter((VV => VV.amount > 0))
        }(FX(), GV, VV.slots, VV.mode, FV.current.specialItemRef.current),
        MV = (0, lV.useCallback)((() => {
          var VV;
          const GV = iV.current;
          return iV.current = null, null === (VV = fV.current) || void 0 === VV || VV.remove(), fV.current = null, KX(yV.current), yV.current = [], GV
        }), []),
        LV = () => {
          dV.current = null
        },
        RV = (0, lV.useCallback)((() => {
          var VV;
          null === (VV = dV.current) || void 0 === VV || VV.cancel(), dV.current = null
        }), []),
        eV = VV => {
          const GV = MV();
          null !== GV && void 0 !== GV && GV.touch && (IV.current = GV.pointerId);
          const {
            draggedInfoRef: kV,
            click: iV,
            itemsMoveable: lV,
            moveAmtIntoSlot: fV,
            rerender: KV
          } = FV.current, yV = kV.current;
          if (!GV || !yV || !lV) return;
          const jV = VV ? Math.hypot(VV.clientX - GV.press.clientX, VV.clientY - GV.press.clientY) : 1 / 0,
            RV = VV && VV.timeStamp - GV.press.timeStamp <= 300 && jV <= 8;
          if (GV.LK && RV && YV(GV.slots[0])) return;
          if (1 === GV.slots.length) return void iV(GV.press, GV.slots[0]);
          const eV = XV(GV, yV).sort(((VV, GV) => Number(VV.idx === yV.idx) - Number(GV.idx === yV.idx)));
          dV.current = zd(eV, (VV => {
            if (kV.current !== yV || !FV.current.itemsMoveable) return !1;
            for (const GV of VV) kV.current && fV(GV.idx, GV.amount);
            return KV(), kV.current === yV
          }), LV)
        },
        gV = VV => {
          iV.current = VV;
          const GV = VV => {
              var GV;
              const kV = iV.current;
              if (!kV || VV.pointerId !== kV.pointerId || (0, rI.s)(VV)) return;
              if (0 === (VV.buttons & (0 === kV.button ? 1 : 2))) return void eV(VV);
              const {
                draggedInfoRef: lV,
                specialItemRef: fV
              } = FV.current, KV = lV.current, IV = null === (GV = document.elementFromPoint(VV.clientX, VV.clientY)) || void 0 === GV ? void 0 : GV.closest("[data-inven-idx]"), dV = IV ? parseInt(IV.getAttribute("data-inven-idx")) : NaN;
              KV && !Number.isNaN(dV) && function(VV, GV, FV, kV, iV) {
                return !FV.includes(kV) && FV.length < GV.amount && null !== VX(VV, GV, kV, iV)
              }(FX(), KV, kV.slots, dV, fV.current) && (kV.slots.push(dV), (VV => {
                KX(yV.current);
                const GV = FV.current.draggedInfoRef.current,
                  kV = GV && VV.slots.length >= 2 ? XV(VV, GV) : [];
                for (const FV of kV) fX(FV.idx).forEach((VV => {
                  VV.setAttribute(GX, String(FV.amount))
                }));
                yV.current = kV.map((VV => VV.idx))
              })(kV))
            },
            kV = VV => {
              const GV = iV.current;
              VV.pointerId === (null === GV || void 0 === GV ? void 0 : GV.pointerId) && (GV.touch && "pointercancel" === VV.type ? MV() : eV(VV))
            },
            lV = () => {
              var VV;
              if (null !== (VV = iV.current) && void 0 !== VV && VV.touch) return IV.current = iV.current.pointerId, void MV();
              eV()
            },
            KV = VV => {
              VV.preventDefault()
            };
          document.addEventListener("pointermove", GV, !0), document.addEventListener("pointerup", kV, !0), document.addEventListener("pointercancel", kV, !0), document.addEventListener("dragstart", KV, !0), window.addEventListener("blur", lV), fV.current = {
            remove: () => {
              document.removeEventListener("pointermove", GV, !0), document.removeEventListener("pointerup", kV, !0), document.removeEventListener("pointercancel", kV, !0), document.removeEventListener("dragstart", KV, !0), window.removeEventListener("blur", lV)
            }
          }
        },
        YV = VV => {
          var GV, kV;
          const {
            draggedInfoRef: iV,
            specialItemRef: lV,
            rerender: fV
          } = FV.current, KV = iV.current;
          if (!KV || KV.idx !== VV) return !1;
          const yV = Qd(FX(), KV, lV.current);
          if (!yV) return !1;
          let IV = 0;
          const XV = (null !== (GV = null === (kV = (0, NV.o)(FX(), VV)) || void 0 === kV ? void 0 : kV.amount) && void 0 !== GV ? GV : 0) - yV.heldBase;
          return dV.current = zd(yV.moves, (GV => {
            if (iV.current !== KV || !FV.current.itemsMoveable) return !1;
            const kV = IV;
            for (const FV of GV) lV = VV, dV = FV.from, MV = FV.amount, jV.gameBridge.send("moveInventoryItem", {
              from: dV,
              to: lV,
              amount: MV
            }) && (IV += FV.amount);
            var lV, dV, MV, LV, RV;
            IV > kV && (KV.amount = (null !== (LV = null === (RV = (0, NV.o)(FX(), VV)) || void 0 === RV ? void 0 : RV.amount) && void 0 !== LV ? LV : yV.heldBase + IV) - XV, kX.add(KV), fV());
            return IV > kV
          }), LV), IV > 0
        },
        wV = (VV, GV) => !!YV(GV) && (IV.current = VV.pointerId, !0),
        oV = (VV, GV) => {
          var lV;
          const {
            draggedInfoRef: fV,
            specialItemRef: yV,
            click: XV
          } = FV.current, MV = function(VV) {
            return (0, NV.s)(VV) && void 0 !== VV.pointerId && !(0, NV.B)(VV)
          }(VV);
          if (IV.current = null, dV.current && (lX(VV) || MV)) return void(MV && (IV.current = VV.pointerId));
          if (!lX(VV) && !MV || GV < 0 || iV.current) return kV.current = null, KV.current.forget(), void XV(VV, GV);
          const LV = kV.current;
          kV.current = null;
          const jV = MV && 0 === VV.button ? {
              pointerId: VV.pointerId,
              idx: GV,
              x: VV.clientX,
              y: VV.clientY,
              timeStamp: VV.timeStamp
            } : null,
            RV = null !== jV && KV.current.take(jV);
          jV || KV.current.forget();
          const eV = !MV && 0 === VV.button && (null === LV || void 0 === LV ? void 0 : LV.idx) === GV && VV.timeStamp - LV.timeStamp <= 300,
            oV = fV.current;
          if (RV && (null === oV || void 0 === oV ? void 0 : oV.idx) === GV && wV(VV, GV)) return;
          if (oV && (MV ? 0 === VV.button : 0 === VV.button || 2 === VV.button) && null !== VX(FX(), oV, GV, yV.current)) return void gV({
            pointerId: VV.pointerId,
            button: VV.button,
            mode: 0 === VV.button ? "even" : "one",
            slots: [GV],
            press: VV,
            touch: MV,
            LK: eV
          });
          if (eV && YV(GV)) return;
          XV(VV, GV);
          const OV = !oV && (null === (lV = fV.current) || void 0 === lV ? void 0 : lV.idx) === GV;
          if (!MV && OV && 0 === VV.button && (kV.current = {
              idx: GV,
              timeStamp: VV.timeStamp
            }), jV && OV) {
            if (RV && wV(VV, GV)) return;
            KV.current.EX(jV)
          }
        },
        OV = (0, lV.useRef)(oV);
      OV.current = oV;
      const tV = (0, lV.useCallback)(((VV, GV) => {
        OV.current(VV, GV)
      }), []);
      (0, lV.useEffect)((() => {
        if (!GV) return;
        const VV = KV.current,
          FV = GV => {
            var FV;
            const kV = null === (FV = document.elementFromPoint(GV.clientX, GV.clientY)) || void 0 === FV ? void 0 : FV.closest("[data-inven-idx]");
            VV.lift(GV.pointerId, GV.clientX, GV.clientY, kV ? parseInt(kV.getAttribute("data-inven-idx")) : NaN)
          },
          kV = () => {
            VV.forget()
          };
        return document.addEventListener("pointerup", FV, !0), document.addEventListener("pointercancel", kV, !0), () => {
          document.removeEventListener("pointerup", FV, !0), document.removeEventListener("pointercancel", kV, !0)
        }
      }), [GV]), (0, lV.useEffect)((() => (GV || (MV(), RV(), kV.current = null, KV.current.forget()), () => {
        MV(), RV()
      })), [GV, MV, RV]);
      const qV = (0, lV.useCallback)((() => null !== iV.current || null !== dV.current), []),
        AV = (0, lV.useCallback)((VV => IV.current === VV), []);
      return {
        slotPress: tV,
        spreadPending: qV,
        consumeSpreadRelease: (0, lV.useCallback)((VV => {
          const GV = IV.current === VV;
          return GV && (IV.current = null), GV
        }), []),
        touchPressConsumed: AV
      }
    }

    function IX() {
      return jV.gameBridge.latest("inventory")
    }

    function dX(VV, GV, FV) {
      return jV.gameBridge.send("removeInventoryItem", {
        slot: VV,
        amount: GV,
        drop: FV
      })
    }

    function XX(VV) {
      return (0, NV.l)(VV, jV.gameBridge.latest("itemInfo"), jV.gameBridge.latest("stationItems").enchantable)
    }

    function MX(VV) {
      let {
        show: GV,
        close: FV,
        canCraft: kV,
        variation: iV,
        inventoryItemsMoveable: fV,
        setCraftFlyAnims: KV
      } = VV;
      (0, xV.i)("itemInfo");
      const [yV, IV] = (0, lV.useState)(null), [dV, XV] = (0, lV.useState)(null), [MV, LV] = (0, lV.useState)(!1), RV = (0, lV.useRef)(null), eV = (0, lV.useRef)(null), gV = (0, lV.useRef)(null), YV = (0, lV.useRef)(null), [wV, oV] = (0, lV.useReducer)((VV => VV + 1), 0), OV = (0, lV.useCallback)((() => {
        GV && oV()
      }), [GV, oV]), tV = (0, lV.useCallback)((() => {
        eV.current = null, ZV.current = null, OV()
      }), [OV]), qV = (0, lV.useCallback)(((VV, GV) => {
        KV((FV => FV.map((FV => "ingredient" === FV.kind ? FV : FV.Df === VV ? {
          ...FV,
          Df: GV,
          to: (0, NV.h)(GV)
        } : FV.Df === GV ? {
          ...FV,
          Df: VV,
          to: (0, NV.h)(VV)
        } : FV))))
      }), [KV]), AV = (0, lV.useCallback)(((VV, GV) => {
        const FV = SV.current;
        if (FV.x = VV, FV.y = GV, RV.current) !HV.current.isTouch || HV.current.itemBeingDragged && !ZV.current ? (RV.current.style.transform = Hd(RV.current, FV.x, FV.y), LV(HV.current.isTouch && !ZV.current)) : (RV.current.style.transform = nd(RV.current), LV(!0));
        else if (YV.current) {
          const FV = YV.current;
          let kV = VV + 10,
            iV = GV + 10;
          const lV = FV.offsetWidth,
            fV = FV.offsetHeight;
          kV + lV > window.innerWidth && (kV = VV - lV - 10), iV + fV > window.innerHeight && (iV = GV - fV - 10), kV < 0 && (kV = 0), iV < 0 && (iV = 0), YV.current.style.transform = `translate(${kV}px, ${iV}px)`
        }
      }), []), TV = (0, lV.useCallback)((VV => (GV, FV, kV) => {
        if (IV(GV && void 0 !== VV ? VV : null), GV) {
          if (void 0 === VV && !FV) return void
          function(VV, GV) {
            const FV = new Date;
            console.error(`${FV.getUTCHours()}:${FV.getUTCMinutes()}:${FV.getUTCSeconds()}`, VV, GV, null === GV || void 0 === GV ? void 0 : GV.stack), (0, ud.logError)("warning", `${VV}\n ${GV} "\n" ${null===GV||void 0===GV?void 0:GV.stack}`);
            const kV = VV + GV + (null === GV || void 0 === GV ? void 0 : GV.stack);
            kV in rd || ((0, ud.logError)("error", `${VV}\n ${GV} "\n" ${null===GV||void 0===GV?void 0:GV.stack}`), rd[kV] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== VV) {
            var iV;
            const GV = IX();
            let FV;
            if (FV = VV === sV ? gV.current ? (0, NV.o)(GV, gV.current.idx) : null : (0, NV.o)(GV, VV), !FV) return void XV(null);
            if ((null === (iV = gV.current) || void 0 === iV ? void 0 : iV.idx) === VV) {
              if (0 === (0, NV.d)(FV) - gV.current.amount) return void XV(null)
            }
            XV(XX(FV))
          } else XV({
            name: FV.name,
            desc: FV.desc,
            fontStyle: "normal"
          })
        } else XV(null);
        kV && setTimeout((() => {
          AV(kV.pageX, kV.pageY)
        }), 0)
      }), [AV]), cV = sd(TV), pV = (0, lV.useCallback)(((VV, GV) => {
        const FV = jV.gameBridge.send("moveInventoryItem", {
          from: eV.current.idx,
          to: VV,
          amount: GV
        });
        return FV ? (eV.current.amount -= GV, eV.current.amount <= 0 && tV()) : console.error("moveInventoryItem failed"), FV
      }), [tV]), aV = (0, lV.useCallback)(((VV, GV) => {
        const FV = gV.current,
          kV = null === FV || void 0 === FV ? void 0 : FV.idx;
        FV && (FV.idx = function(VV, GV, FV) {
          return VV === GV ? FV : VV === FV ? GV : VV
        }(kV, VV, GV));
        const iV = jV.gameBridge.send("swapInventorySlots", {
          a: VV,
          b: GV
        });
        return iV ? qV(VV, GV) : FV && (FV.idx = kV), iV
      }), [qV]), BV = (0, lV.useCallback)(((VV, GV, FV, kV) => {
        const iV = jV.gameBridge.send("quickMoveInventoryItem", {
          slot: FV,
          start: VV,
          end: GV,
          amount: kV
        });
        null !== iV && qV(FV, iV)
      }), [qV]), mV = (0, lV.useCallback)(((VV, GV) => {
        var lV;
        ((VV, GV, FV) => {
          const kV = VV - (FV - Bd.e.length);
          return !(!GV || kV < 0 || kV >= Bd.e.length) && (0, PV.ob)(GV) !== Bd.e[kV]
        })(GV, null === (lV = eV.current) || void 0 === lV ? void 0 : lV.name, IX().player.length) || (Wd({
          e: VV,
          idx: GV,
          readInventory: IX,
          itemInfo: jV.gameBridge.latest("itemInfo"),
          draggedInfoRef: eV,
          specialItemRef: gV,
          moveAmtIntoSlot: pV,
          swapSlots: aV,
          moveIntoSlots: BV,
          removeItem: dX,
          removeDraggedInfoRef: tV,
          close: FV,
          canCraft: kV,
          variation: iV
        }), OV())
      }), [kV, FV, pV, BV, tV, aV, iV, OV]), DV = {
        show: GV,
        draggedInfoRef: eV,
        specialItemRef: gV,
        click: mV,
        itemsMoveable: fV,
        moveAmtIntoSlot: pV
      }, {
        slotPress: CV,
        spreadPending: UV,
        consumeSpreadRelease: JV,
        touchPressConsumed: EV
      } = yX({
        ...DV,
        rerender: OV
      }), uV = (0, lV.useRef)(0), rV = (0, lV.useRef)(null), ZV = (0, lV.useRef)(null), WV = (0, lV.useRef)(null), vV = (0, lV.useRef)(new Set), SV = (0, lV.useRef)({
        x: 0,
        y: 0
      }), HV = (0, lV.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), nV = (0, lV.useCallback)((() => (WV.current = null, HV.current.itemBeingDragged = !1, clearTimeout(rV.current), !!ZV.current && (ZV.current = null, OV(), !0))), [OV]);
      (0, lV.useEffect)((() => {
        nV(), vV.current.clear()
      }), [GV]);
      const zV = VV => void 0 !== VV && (vV.current.has(VV) || null !== WV.current && VV !== WV.current),
        bV = VV => {
          HV.current.isTouch = (0, NV.s)(VV)
        },
        hV = sd((0, lV.useCallback)((VV => GV => {
          const kV = (0, NV.s)(GV);
          if (kV || AV(GV.pageX, GV.pageY), fV)
            if (zV(GV.pointerId)) void 0 !== GV.pointerId && vV.current.add(GV.pointerId);
            else {
              if (bV(GV), kV) {
                uV.current = GV.timeStamp, HV.current.itemBeingDragged = !0, WV.current = GV.pointerId;
                const FV = (0, NV.o)(IX(), VV);
                if (FV && FV.amount && FV.amount > 0) {
                  const FV = GV.pageX,
                    kV = GV.pageY,
                    iV = SV.current.x,
                    lV = SV.current.y;
                  clearTimeout(rV.current), rV.current = setTimeout((() => {
                    if (eV.current && eV.current.idx === VV && (Math.abs(FV - SV.current.x) < 20 && Math.abs(kV - SV.current.y) < 20 || iV === SV.current.x && lV === SV.current.y) && HV.current.itemBeingDragged && !UV() && !EV(GV.pointerId)) {
                      const VV = IX(),
                        FV = VV.creative && !VV.chest && eV.current.idx >= OI.h.numInvenSlots && null !== (0, NV.o)(VV, eV.current.idx).amount ? OI.h.maxItemStackSize : eV.current.amount;
                      ZV.current = {
                        initTouchX: GV.pageX,
                        initTouchY: GV.pageY,
                        maxAmount: FV
                      }, eV.current.amount = Math.ceil(eV.current.amount / 2), RV.current.style.transform = nd(RV.current), LV(!0), OV()
                    }
                  }), 500)
                }
              }
              CV(GV, VV)
            }
          else - 1 === VV && (0, NV.r)(GV) && FV()
        }), [AV, mV, CV, UV, EV, fV, FV, OV])),
        QV = sd((0, lV.useCallback)((VV => VV => {
          if (zV(VV.pointerId)) return;
          const GV = (0, NV.s)(VV);
          if (bV(VV), nV()) return;
          const FV = GV && JV(VV.pointerId);
          if (GV && !FV && fV && eV.current && VV.timeStamp - uV.current > 150) {
            const GV = function(VV, GV, FV) {
              var kV;
              const iV = VV.elementFromPoint(GV, FV);
              return null !== iV && iV.classList.contains(fd) ? null !== (kV = VV.elementsFromPoint(GV, FV).find((VV => !VV.classList.contains(fd)))) && void 0 !== kV ? kV : null : iV
            }(document, VV.clientX, VV.clientY);
            if (null !== GV) {
              const FV = GV.getAttribute("data-inven-idx");
              null !== FV ? mV(VV, parseInt(FV)) : GV.classList.contains("InventoryBackgroundScreen") && mV(VV, -1)
            }
          }
          AV(VV.pageX, VV.pageY)
        }), [AV, mV, nV, JV, fV]));
      (0, lV.useEffect)((() => {
        let VV;
        const FV = ["pointerup", "pointercancel"],
          kV = VV => {
            vV.current.has(VV.pointerId) ? setTimeout((() => {
              vV.current.delete(VV.pointerId)
            }), 0) : VV.pointerId === WV.current && setTimeout((() => {
              WV.current === VV.pointerId && nV()
            }), 0)
          };
        if (GV) {
          for (const VV of FV) document.addEventListener(VV, kV, !0);
          if (!HV.current.isTouch) {
            const VV = SV.current;
            AV(VV.x, VV.y)
          }
          VV = VV => {
            VV.preventDefault(), zV(VV.pointerId) || (bV(VV), AV(VV.pageX, VV.pageY), ZV.current && VV.pointerId === WV.current && (VV => {
              if (!eV.current) return ZV.current = null, void OV();
              const {
                initTouchX: GV,
                maxAmount: FV
              } = ZV.current, kV = (VV.pageX - GV) * ZV.current.maxAmount / 160, iV = Math.ceil(FV / 2) + Math.ceil(kV);
              eV.current.amount = Math.min(FV, Math.max(1, iV)), OV()
            })(VV))
          }, document.addEventListener("pointermove", VV, !0)
        }
        return () => {
          document.removeEventListener("pointermove", VV, !0);
          for (const VV of FV) document.removeEventListener(VV, kV, !0)
        }
      }));
      const VG = (0, lV.useCallback)((() => {
          const VV = eV.current;
          if (VV) {
            const GV = iX(VV, (0, NV.o)(IX(), VV.idx), gV.current);
            null === GV ? tV() : VV.amount = GV
          }
        }), [tV]),
        GG = (0, lV.useCallback)((() => {
          const VV = eV.current;
          if (VV) {
            const GV = (0, NV.o)(IX(), VV.idx);
            xd(VV, GV) && (VV.attributes = GV.attributes)
          }
        }), []);
      return {
        draggedDomRef: RV,
        draggedInfoRef: eV,
        specialItemRef: gV,
        hoverInfoDomRef: YV,
        longHoldSplitInfoRef: ZV,
        currHoveredIdx: yV,
        currHoveredDisplayInfo: dV,
        displayDraggedItemName: MV,
        forceRerenderIfVisible: OV,
        removeDraggedInfoRef: tV,
        checkDraggedItemConsistencyWithInven: VG,
        refreshDraggedAttributes: GG,
        swapSlots: aV,
        getPointerDownForIdx: hV,
        getPointerUpForIdx: QV,
        getSetHovering: cV,
        setCurrHoveredDisplayInfo: XV,
        moveFollowerTo: AV
      }
    }
    class LX {
      constructor(VV) {
        this.snapshot = [], this.newSlots = new Set, this.update(VV, !1)
      }
      update(VV, GV) {
        const FV = VV.map((VV => {
          var GV;
          return VV ? {
            name: VV.name,
            amount: null !== (GV = VV.amount) && void 0 !== GV ? GV : 1
          } : null
        }));
        FV.forEach(((VV, FV) => {
          const kV = this.snapshot[FV],
            iV = (null === VV || void 0 === VV ? void 0 : VV.name) !== (null === kV || void 0 === kV ? void 0 : kV.name);
          (!VV || iV || VV.amount < kV.amount) && this.newSlots.delete(FV), GV && VV && (iV || VV.amount > kV.amount) && this.newSlots.add(FV)
        })), this.snapshot = FV
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(VV) {
        return this.newSlots.has(VV)
      }
    }
    const jX = (VV, GV, FV) => ({
        button: GV,
        shiftKey: FV,
        pageX: VV.clientX,
        pageY: VV.clientY,
        clientX: VV.clientX,
        clientY: VV.clientY,
        pointerType: "mouse"
      }),
      RX = VV => {
        const GV = (0, lV.useRef)(VV);
        GV.current = VV, (0, lV.useEffect)((() => {
          if (!VV.show) return;
          const FV = (VV, FV, kV, iV) => {
              const {
                getPointerDownForIdx: lV,
                getPointerUpForIdx: fV
              } = GV.current;
              lV(VV)(jX(FV, kV, iV)), fV(VV)(jX(FV, kV, iV))
            },
            kV = {
              primary: (VV, GV) => {
                FV(VV, GV, 0, !1)
              },
              secondary: (VV, GV) => {
                FV(VV, GV, 2, !1)
              },
              quickMove: (VV, GV) => {
                FV(VV, GV, 0, !0)
              },
              dropHeld: (VV, FV) => {
                GV.current.getPointerDownForIdx(-1)(jX(FV, VV ? 0 : 2, !1))
              },
              dropSlot: (VV, FV) => {
                GV.current.dropFromIdx(VV, FV)
              },
              swapWithHotbar: (VV, FV) => {
                GV.current.swapWithHotbar(VV, FV)
              },
              cancel: () => {
                GV.current.removeDraggedInfoRef()
              },
              isHolding: () => !!GV.current.draggedInfoRef.current,
              hasItemAt: VV => {
                const {
                  draggedInfoRef: FV,
                  specialItemRef: kV
                } = GV.current;
                if (VV === sV) return !!kV.current;
                const iV = (0, NV.o)(jV.gameBridge.latest("inventory"), VV);
                return !!iV && ((VV, GV, FV) => hV(GV, FV.map((GV => bV(GV, VV)))))(VV, (0, NV.d)(iV), [FV.current, kV.current]).shown
              },
              hover: (VV, FV) => {
                const {
                  moveFollowerTo: kV,
                  getSetHovering: iV
                } = GV.current;
                kV(FV.clientX, FV.clientY), iV(null !== VV && void 0 !== VV ? VV : void 0)(null !== VV, void 0, {
                  pageX: FV.clientX,
                  pageY: FV.clientY
                })
              },
              moveTo: VV => {
                GV.current.moveFollowerTo(VV.clientX, VV.clientY)
              },
              close: () => {
                GV.current.close()
              }
            };
          return (0, XI.l)(kV)
        }), [VV.show])
      };

    function eX(VV, GV) {
      return !!VV.chest && !!(0, NV.o)(VV, GV) && hd(VV, GV)
    }

    function gX(VV, GV, FV) {
      const kV = VV.chest,
        iV = (0, NV.o)(VV, GV);
      if (!kV || !iV || !eX(VV, GV)) return null;
      if (FV) {
        const [FV, kV] = (0, NV.x)(VV, GV);
        return {
          kind: "push",
          slot: GV,
          start: FV,
          end: kV,
          amount: null === iV.amount ? null : 1
        }
      }
      if (null === iV.amount || iV.amount >= OI.h.maxItemStackSize || (0, Od.e)(kV.type)) return null;
      const lV = VV.player.length,
        fV = GV < lV ? (KV = lV, (td(yV = kV.numSlots) ? qd(yV) : Array.from({
          length: yV
        }, ((VV, GV) => GV))).reverse().map((VV => KV + VV))) : function(VV) {
          const GV = VV - Bd.e.length,
            FV = [];
          for (let kV = 9; kV >= 0; kV--) FV.push(kV);
          for (let kV = 10; kV < GV; kV++) FV.push(kV);
          return FV
        }(lV);
      var KV, yV;
      const IV = fV.find((GV => {
        const FV = (0, NV.o)(VV, GV);
        return null !== FV && null !== FV.amount && FV.amount > 0 && Zd(FV, iV)
      }));
      return void 0 === IV ? null : {
        kind: "pull",
        from: IV,
        to: GV
      }
    }
    class YX {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(VV, GV, FV, kV) {
        if (0 === VV) return 0;
        const iV = VV > 0 ? 1 : -1;
        let lV = null;
        const fV = Math.abs(VV) >= 1;
        return 1 === GV && fV ? (this.notchLines = Math.min(this.notchLines, Math.abs(VV)), lV = Math.abs(VV) / this.notchLines) : 0 !== GV && 1 !== GV && fV ? lV = Math.abs(VV) : 0 === GV && FV && FV % 120 === 0 && FV !== -3 * VV && (lV = Math.abs(FV) / 120), null !== lV ? iV * Math.min(10, Math.max(1, Math.round(lV))) : kV - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = kV, iV)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function wX(VV) {
      return "push" === VV.kind ? null !== jV.gameBridge.send("quickMoveInventoryItem", {
        slot: VV.slot,
        start: VV.start,
        end: VV.end,
        amount: VV.amount
      }) : jV.gameBridge.send("moveInventoryItem", {
        from: VV.from,
        to: VV.to,
        amount: 1
      })
    }

    function oX(VV) {
      let {
        show: GV,
        itemsMoveable: FV,
        draggedInfoRef: kV,
        specialItemRef: iV
      } = VV;
      const fV = (0, lV.useRef)(null);
      (0, lV.useEffect)((() => {
        if (!GV || !FV) return;
        fV.current ??= new YX;
        const VV = fV.current,
          lV = GV => {
            if (GV.shiftKey || GV.ctrlKey || GV.altKey || GV.metaKey || (0, rI.s)(GV)) return;
            const FV = function(VV) {
              const GV = VV instanceof Element ? VV.closest("[data-inven-idx]") : null;
              return GV ? Number(GV.getAttribute("data-inven-idx")) : null
            }(GV.target);
            if (null === FV || !eX(jV.gameBridge.latest("inventory"), FV) || kV.current || iV.current) return void VV.reset();
            const lV = GV.deltaMode;
            if (0 === GV.deltaY) return;
            GV.preventDefault();
            const fV = GV.wheelDeltaY,
              KV = VV.take(GV.deltaY, lV, fV, GV.timeStamp);
            for (let VV = 0; VV < Math.abs(KV); VV++) {
              const VV = gX(jV.gameBridge.latest("inventory"), FV, KV > 0);
              if (!VV || !wX(VV)) break
            }
          };
        return window.addEventListener("wheel", lV, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", lV, {
            capture: !0
          })
        }
      }), [GV, FV, kV, iV])
    }
    var OX = FV(39343),
      tX = FV(4661),
      qX = FV(39350),
      AX = FV(41492),
      TX = FV(6476),
      cX = FV(39322);
    new URLSearchParams(window.location.search);
    const pX = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var aX = FV(42481);
    var BX = FV(1699),
      mX = FV(41639);
    let DX = 0;

    function CX(VV, GV) {
      (0, lV.useEffect)((() => VV ? function(VV) {
        const GV = performance.now(),
          FV = (0, AX.h)();
        let kV = !1;
        const iV = () => {
            var iV;
            if (kV) return;
            kV = !0, document.removeEventListener("visibilitychange", lV);
            const fV = FV(),
              KV = performance.now() - GV;
            if (KV < 1e3 || DX >= 10) return;
            DX++;
            const yV = KV / 1e3;
            (0, BX.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * yV) / 10,
              draws: fV.draws,
              draws_per_s: Math.round(fV.draws / yV * 10) / 10,
              draw_ms: 0 === fV.draws ? 0 : Math.round(fV.costMs / fV.draws * 100) / 100,
              draw_max_ms: Math.round(100 * fV.maxMs) / 100,
              main_ms_per_s: Math.round(fV.costMs / yV * 10) / 10
            }, {
              mode: VV,
              backend: null !== (iV = (0, mX.O)()) && void 0 !== iV ? iV : "none",
              cost: "pass"
            })
          },
          lV = () => {
            "hidden" === document.visibilityState && iV()
          };
        return document.addEventListener("visibilitychange", lV), iV
      }(GV) : void 0), [VV, GV])
    }
    var UX = FV(4552);
    const JX = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${RG.e}`,
      EX = ".EffectInfosWrapper, .ChatIcons",
      uX = {
        height: 0,
        top: 0
      };

    function rX(VV) {
      let {
        show: GV
      } = VV;
      const FV = (0, lV.useRef)(null),
        {
          isTouchScreen: kV
        } = (0, wV.l)(["isTouchScreen"]),
        {
          height: iV,
          top: fV
        } = function(VV, GV, FV) {
          const [kV, iV] = (0, lV.useState)(uX), fV = (0, lV.useCallback)((VV => {
            (0, pF.flushSync)((() => {
              iV((GV => GV.height === VV.height && GV.top === VV.top ? GV : VV))
            }))
          }), []);
          return (0, lV.useLayoutEffect)((() => {
            var kV;
            const iV = null === (kV = VV.current) || void 0 === kV ? void 0 : kV.parentElement,
              lV = null === iV || void 0 === iV ? void 0 : iV.querySelector(".InvenBody"),
              KV = null === iV || void 0 === iV ? void 0 : iV.closest(".EntireInventoryWrapper");
            if (!iV || !(lV instanceof HTMLElement) || !(KV instanceof HTMLElement)) return;
            const yV = () => {
                if ("column" === getComputedStyle(lV).flexDirection) return void fV(uX);
                const VV = iV.getBoundingClientRect().left,
                  GV = lV.getBoundingClientRect(),
                  kV = KV.getBoundingClientRect().left + (parseFloat(getComputedStyle(KV).paddingLeft) || 0),
                  yV = FV ? function() {
                    const VV = document.querySelector(".InGameHeaderAndChat");
                    if (!(VV instanceof HTMLElement) || null === VV.querySelector(".Chat")) return null;
                    const GV = VV.getBoundingClientRect();
                    if (0 === GV.width) return null;
                    const FV = parseFloat(getComputedStyle(VV).maxHeight),
                      kV = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      iV = Number.isFinite(FV) ? FV : Math.min(22 * kV, .4 * window.innerHeight);
                    return {
                      floor: GV.top + iV,
                      right: GV.right
                    }
                  }() : null,
                  IV = iV.getBoundingClientRect().top,
                  dV = FV => {
                    const kV = VV - cX.i - FV * TX.e,
                      iV = null !== yV && yV.right > kV ? yV.floor : -1 / 0,
                      lV = Math.ceil(Math.max(GV.top + (GV.height - FV * (1 - cX.e)) / 2, iV) - IV);
                    return {
                      top: lV,
                      height: Math.min(FV, Math.floor((GV.bottom - IV - lV) / (1 - cX.e)))
                    }
                  },
                  XV = (0, cX.s)(VV - kV, GV.height);
                if (0 === XV) return void fV(uX);
                const MV = GV.top + (GV.height - XV * (1 - cX.e)) / 2,
                  LV = null !== yV && yV.floor > MV ? GV.bottom : MV + XV * (1 - cX.e);
                let jV = kV;
                for (const FV of document.querySelectorAll(JX)) {
                  const GV = FV.getBoundingClientRect();
                  GV.width > 0 && GV.height > 0 && GV.left < VV && GV.top < LV && GV.bottom > MV && "visible" === getComputedStyle(FV).visibility && (jV = Math.max(jV, GV.right))
                }
                const RV = (0, cX.s)(VV - jV, GV.height);
                let eV = dV(RV);
                if (null !== yV) {
                  const GV = dV(Math.min(RV, Math.floor((VV - cX.i - yV.right) / TX.e)));
                  eV = GV.height >= eV.height ? GV : eV
                }
                fV(eV.height < cX.l ? uX : eV)
              },
              IV = new ResizeObserver(yV);
            IV.observe(iV), IV.observe(lV), IV.observe(KV);
            for (const VV of document.querySelectorAll(EX)) IV.observe(VV);
            const dV = document.querySelector(".TopLeftElements");
            GV && FV && null !== dV && IV.observe(dV);
            const XV = new MutationObserver(yV),
              MV = document.querySelector(".InGameUi");
            return null !== MV && XV.observe(MV, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              IV.disconnect(), XV.disconnect()
            }
          }), [VV, GV, FV, fV]), kV
        }(FV, GV, !kV),
        yV = iV > 0,
        IV = GV && yV,
        [dV, MV] = (0, lV.useState)((() => (0, cX.n)(ZX(jV.gameBridge.latest("inventory").player)))),
        {
          rig: LV,
          warmed: RV,
          wornNow: gV
        } = function(VV, GV, FV, kV) {
          var iV;
          const fV = (0, lV.useRef)(null),
            [KV, yV] = (0, lV.useState)(!1),
            [IV, dV] = (0, lV.useState)(!1),
            XV = (0, eV.k)(),
            {
              userContext: MV
            } = (0, Pi.e)(),
            LV = (0, xV.g)("players", (VV => {
              var GV, FV;
              const kV = null === VV.localId ? null : null !== (GV = null === (FV = VV.byId[VV.localId]) || void 0 === FV ? void 0 : FV.cosmetics) && void 0 !== GV ? GV : null;
              return null === kV ? null : JSON.stringify(kV)
            })),
            RV = (0, lV.useMemo)((() => ({
              ...null === LV ? MV.getPlayerCosmetics() : JSON.parse(LV),
              ...pX.wear
            })), [LV, MV]),
            gV = (0, lV.useRef)(RV),
            YV = (0, lV.useRef)(new Map),
            wV = (0, lV.useCallback)((() => {
              const VV = fV.current;
              if (null !== VV)
                for (const FV of lI.p) {
                  var GV;
                  const kV = null !== (GV = gV.current[FV]) && void 0 !== GV ? GV : (0, tX.d)(FV);
                  YV.current.get(FV) !== kV && (YV.current.set(FV, kV), VV.setCosmetic(FV, kV))
                }
            }), []);
          (0, lV.useEffect)((() => {
            if (!IV && FV) {
              if (!GV) return XV.whenShown((() => function(VV) {
                let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.e,
                  kV = 0,
                  iV = 0;
                const lV = () => {
                  const fV = FV();
                  null !== fV ? (iV ||= performance.now() + 9e4, kV = fV ? kV + 1 : 0, kV >= 4 || performance.now() >= iV ? VV() : GV = setTimeout(lV, 500)) : 0 === iV && VV()
                };
                return GV = setTimeout(lV, 6e3), () => {
                  clearTimeout(GV)
                }
              }((() => {
                dV(!0)
              }))));
              dV(!0)
            }
          }), [IV, FV, GV, XV]), (0, lV.useEffect)((() => {
            const GV = VV.current;
            if (!IV || null === GV) return;
            const FV = qX.f.openCharacter(GV, "player");
            fV.current = FV, FV.setStill(!0), YV.current.clear(), wV(), FV.setArmour(ZX(jV.gameBridge.latest("inventory").player));
            const kV = (0, AX.v)();
            let iV = !1;
            const lV = FV.ready.then((() => {
              if (!iV) return Promise.all(lI.p.map((VV => FV.untilDrawn(VV))))
            }));
            let KV;
            const dV = new Promise((VV => {
              KV = setTimeout(VV, 1e4)
            }));
            return Promise.race([lV, dV]).catch((VV => {
              console.warn("[inventory-character] the character couldn't draw", VV)
            })).finally((() => {
              kV(), iV || yV(!0)
            })), () => {
              iV = !0, clearTimeout(KV), kV(), fV.current = null, FV.close()
            }
          }), [IV, VV, wV]), (0, lV.useEffect)((() => {
            gV.current = RV;
            const VV = fV.current;
            if (null === VV) return;
            if (wV(), !GV) return void VV.setParked(KV);
            let FV = requestAnimationFrame((() => {
              FV = requestAnimationFrame((() => {
                VV.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(FV)
            }
          }), [GV, KV, RV, wV]);
          const oV = null !== (iV = pX.fps) && void 0 !== iV ? iV : cX.c,
            OV = "still" === oV ? null : oV,
            tV = (0, cX.u)(kV, (0, cX.w)(RV), null === OV),
            qV = "still" !== tV;
          return (0, lV.useEffect)((() => {
            const VV = fV.current;
            if (!IV || null === VV || !qV || null === OV) return;
            VV.setStill(!1);
            const FV = GV && OV > 0 ? (0, AX.v)(OV, {
              costAware: pX.costAware
            }) : void 0;
            return () => {
              null === FV || void 0 === FV || FV(), VV.setStill(!0)
            }
          }), [IV, GV, qV, OV]), CX(IV && GV, tV), (0, lV.useEffect)((() => {
            const GV = VV.current;
            if (!IV || null === GV) return;
            const FV = new ResizeObserver((VV => {
              let [GV] = VV;
              const {
                width: FV,
                height: kV
              } = GV.contentRect;
              var iV;
              FV > 0 && kV > 0 && (null === (iV = fV.current) || void 0 === iV || iV.resize(FV, kV))
            }));
            return FV.observe(GV), () => {
              FV.disconnect()
            }
          }), [IV, VV]), {
            rig: fV,
            warmed: KV,
            wornNow: RV
          }
        }(FV, IV, yV, dV),
        YV = IV && !RV;
      (0, xV.c)("inventory", (VV => {
        var GV;
        let {
          player: FV
        } = VV;
        const kV = ZX(FV);
        null === (GV = LV.current) || void 0 === GV || GV.setArmour(kV), MV((0, cX.n)(kV))
      }));
      const oV = Math.round(iV * TX.e);
      return (0, XV.jsx)("div", {
        ref: FV,
        className: KV()("InventoryCharacter", {
          InventoryCharacterHidden: !IV,
          InventoryCharacterLoading: YV
        }),
        style: {
          height: iV,
          width: oV,
          right: `calc(100% + ${cX.i}px)`,
          top: fV
        },
        "aria-hidden": !0,
        children: YV && (0, XV.jsx)(UX.f, {
          outfit: gV
        })
      })
    }

    function ZX(VV) {
      var GV;
      return null !== (GV = function(VV) {
        const GV = pX.armour;
        return null === GV ? null : Uint32Array.from(Bd.e, (FV => {
          const kV = VV(`${GV.material} ${FV}`);
          return void 0 === kV ? 0 : kV | GV.tier << 16
        }))
      }(Kf.b)) && void 0 !== GV ? GV : (0, cX.q)(VV, Kf.b)
    }
    const WX = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      vX = WX || "beside" === OK.e.inventory_character_v1;
    const SX = (0, lV.memo)((function(VV) {
      var GV;
      let {
        show: FV,
        onOpen: kV,
        onClose: iV,
        variation: fV
      } = VV;
      const yV = (0, lV.useRef)(null),
        dV = (0, lV.useRef)(null),
        MV = function(VV) {
          const [GV, FV] = (0, lV.useState)(!0), [kV, iV] = (0, lV.useState)(!1), fV = (0, lV.useRef)(null), KV = (0, lV.useRef)(null), yV = (0, oV.l)("_shield"), IV = (0, lV.useRef)(null), dV = (0, oV.l)("_health"), XV = (0, lV.useRef)(null);

          function MV(VV) {
            const GV = Date.now() + VV;
            GV < KV.current || (FV(!1), clearTimeout(fV.current), KV.current = GV, fV.current = setTimeout((() => {
              FV(!0)
            }), VV))
          }
          return (0, lV.useEffect)((() => {
            MV(gI);
            const VV = RI.e.subscribe("requestingPlayVideoAd", (() => {
              MV(gI)
            }));
            return () => {
              clearTimeout(fV.current), RI.e.unsubscribe(VV)
            }
          }), []), (0, lV.useEffect)((() => {
            (IV.current > yV || XV.current > dV) && MV(6e4), IV.current = yV, XV.current = dV
          }), [yV, dV]), (0, lV.useEffect)((() => {
            let GV = null;
            return VV ? GV = setTimeout((() => {
              iV(!0)
            }), 250) : iV(!1), () => {
              clearTimeout(GV)
            }
          }), [VV]), GV && kV
        }(FV);
      (0, IV.f)(dI.e, null);
      const LV = (0, dI.k)(),
        RV = LV.some((VV => VV.panel)),
        {
          userContext: gV
        } = (0, Pi.e)(),
        YV = (0, xV.g)("inventory", (VV => {
          const GV = VV.chest;
          return null !== GV && (td(GV.numSlots) || cd(GV, gV.whamm))
        })),
        OV = (0, OX.d)(FV),
        tV = (0, LI.e)(FV && OV),
        qV = (0, OX.d)(FV);
      (0, lV.useEffect)((() => {
        FV && (WX || (0, OK.m)("inventory_character_v1"))
      }), [FV]);
      const [AV, TV] = (0, lV.useState)([]), cV = (0, lV.useCallback)((VV => {
        TV((GV => GV.filter((GV => GV.id !== VV))))
      }), []), pV = (0, lV.useRef)(null), aV = (0, lV.useRef)(0), BV = (0, lV.useCallback)((() => {
        pV.current && (aV.current = pV.current.scrollTop), iV()
      }), [iV]), mV = (0, SV.e)(), DV = (0, oV.l)("inventoryItemsMoveable") && !mV, CV = (0, oV.l)("canCraft"), {
        clientEscMenuOptions: UV
      } = (0, wV.l)(["clientEscMenuOptions"]), JV = (0, lV.useRef)(null);
      JV.current || (JV.current = new LX(jV.gameBridge.latest("inventory").player));
      const EV = JV.current,
        {
          draggedDomRef: uV,
          draggedInfoRef: rV,
          specialItemRef: ZV,
          hoverInfoDomRef: WV,
          longHoldSplitInfoRef: vV,
          currHoveredIdx: HV,
          currHoveredDisplayInfo: nV,
          displayDraggedItemName: zV,
          forceRerenderIfVisible: bV,
          removeDraggedInfoRef: hV,
          checkDraggedItemConsistencyWithInven: QV,
          refreshDraggedAttributes: VG,
          swapSlots: GG,
          getPointerDownForIdx: FG,
          getPointerUpForIdx: kG,
          getSetHovering: iG,
          setCurrHoveredDisplayInfo: lG,
          moveFollowerTo: KG
        } = MX({
          show: FV,
          close: BV,
          canCraft: CV,
          variation: fV,
          inventoryItemsMoveable: DV,
          setCraftFlyAnims: TV
        });
      (0, lV.useEffect)((() => {
        const VV = !FV && null !== jV.gameBridge.latest("inventory").chest;
        if (VV && jV.gameBridge.send("closeChest", null), FV || (EV.clearMarks(), iG(null)(!1)), VV) {
          jI.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [FV]), (0, xV.c)("chestToggled", (VV => {
        if (VV ? kV() : FV && BV(), VV) {
          jI.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const IG = (0, eV.k)(),
        dG = (0, lV.useRef)(!1);
      (0, xV.c)("inventory", (VV => {
        let {
          player: GV
        } = VV;
        const kV = (0, SV.b)();
        var iV, lV, fV;
        (kV && !dG.current && EV.clearMarks(), EV.update(GV, !FV && IG.shown && !kV && !dG.current), dG.current = kV, ZV.current) && (ZV.current = (lV = ZV.current, fV = null !== (iV = GV[ZV.current.idx]) && void 0 !== iV ? iV : null, xd(lV, fV) ? (lV.attributes = fV.attributes, null !== fV.amount && lV.amount > fV.amount && (lV.amount = fV.amount), lV) : null));
        VG(), null !== HV && iG(HV)(!0), bV()
      })), (0, lV.useEffect)((() => (jV.gameBridge.send("setInventoryOpen", FV), () => {
        jV.gameBridge.send("setInventoryOpen", !1)
      })), [FV]);
      const XG = (VV, GV) => {
        if (mV) return;
        if (VV === sV) return void(VV => {
          const GV = ZV.current;
          if (!GV || null === (0, NV.o)(jV.gameBridge.latest("inventory"), GV.idx)) return;
          const FV = VV ? Math.max(GV.amount, 1) : 1,
            kV = GV.amount - FV;
          if (!jV.gameBridge.send("removeInventoryItem", {
              slot: GV.idx,
              amount: FV,
              drop: !0
            })) return;
          const iV = ZV.current;
          iV && (iV.amount = Math.min(iV.amount, kV), iV.amount <= 0 && (ZV.current = null)), bV()
        })(GV);
        const FV = jV.gameBridge.latest("inventory");
        if (null !== VV && !DV && (0, NV.p)(FV, VV)) return;
        const kV = null === VV ? null : (0, NV.o)(FV, VV);
        if (null !== kV) {
          var iV, lV, fV;
          const FV = GV && null !== (iV = kV.amount) && void 0 !== iV ? iV : 1;
          jV.gameBridge.send("removeInventoryItem", {
            slot: VV,
            amount: FV,
            drop: !0
          }), VV === (null === (lV = rV.current) || void 0 === lV ? void 0 : lV.idx) && (rV.current.amount -= FV, rV.current.amount <= 0 && hV(), bV()), VV === (null === (fV = ZV.current) || void 0 === fV ? void 0 : fV.idx) && (ZV.current = null, bV())
        }
      };
      (0, xV.c)("inventoryDropRequested", (VV => {
        FV && HV !== sV && XG(HV, VV)
      }));
      const MG = (VV, GV) => {
        if (!DV) return;
        let FV = GV;
        if (GV === sV) {
          if (!ZV.current) return;
          FV = ZV.current.idx
        }
        const kV = GG(VV, FV);
        if (kV && rV.current && (rV.current.idx === FV ? rV.current.idx = VV : rV.current.idx === VV && (rV.current.idx = FV)), kV && GV === sV) {
          const VV = (0, NV.o)(jV.gameBridge.latest("inventory"), FV);
          ZV.current = VV ? {
            idx: FV,
            name: VV.name,
            attributes: VV.attributes,
            amount: (0, NV.d)(VV)
          } : null
        }
        bV()
      };
      (0, xV.c)("numberKeyPressed", (VV => {
        null !== HV && FV && MG(VV - 1, HV)
      })), (0, lV.useEffect)((() => {
        FV || (ZV.current = null, hV(), lG(null))
      }), [FV, hV, lG, ZV]), (0, lV.useEffect)((() => {
        mV && (ZV.current = null, hV())
      }), [mV, hV, ZV]);
      const LG = ZV.current;
      (0, lV.useEffect)((() => {
        HV === sV && iG(sV)(!0)
      }), [LG, HV, iG]);
      const jG = () => {
        QV(), VG(), bV()
      };
      (0, xV.c)("chestRefreshed", jG), (0, xV.c)("inventorySynced", jG);
      const [RG, eG] = (0, lV.useState)(new Map), gG = null !== (GV = RG.get(fV)) && void 0 !== GV ? GV : null, YG = (VV, GV) => {
        eG((FV => {
          const kV = FV.get(VV);
          return kV && kV.name === GV.name && kV.xd === GV.xd ? FV : new Map(FV).set(VV, GV)
        }))
      };
      (0, IV.d)("craftingRecipesEdited", (() => {
        bV()
      })), (0, IV.d)(PI.c, (VV => {
        let {
          variation: GV,
          itemName: FV
        } = VV;
        YG(GV, {
          name: FV,
          xd: 0
        })
      }));
      const [wG, oG] = (0, lV.useState)(null), [OG, tG] = (0, lV.useState)(null);
      (0, xV.c)("enchantingTableOpened", (VV => {
        let {
          position: GV,
          blockName: FV
        } = VV;
        oG(GV), tG(FV)
      }));
      const [qG, AG] = (0, lV.useState)(""), [TG, cG] = (0, lV.useState)(null);
      (0, lV.useEffect)((() => {
        FV && pV.current && (pV.current.scrollTop = aV.current)
      }), [FV]);
      return oX({
        show: FV,
        itemsMoveable: DV,
        draggedInfoRef: rV,
        specialItemRef: ZV
      }), RX({
        show: FV,
        close: BV,
        draggedInfoRef: rV,
        specialItemRef: ZV,
        getPointerDownForIdx: FG,
        getPointerUpForIdx: kG,
        getSetHovering: iG,
        moveFollowerTo: KG,
        removeDraggedInfoRef: hV,
        dropFromIdx: XG,
        swapWithHotbar: MG
      }), (0, lV.useEffect)((() => {
        JG({
          draggedInfo: rV.current,
          specialItemInfo: ZV.current,
          setHovered: iG,
          pointerDown: FG,
          pointerUp: kG,
          variation: CV ? fV : void 0,
          craftFlyAnims: AV
        })
      })), (0, lV.useEffect)((() => EG), []), (0, XV.jsxs)(ai.c, {
        show: FV,
        style: {
          touchAction: FV ? "none" : void 0
        },
        children: [rV.current && (0, XV.jsx)(YI, {
          draggedInfo: rV.current,
          toAddRef: uV
        }), rV.current && zV && (0, XV.jsx)(wI, {
          className: "DraggedInvenItemName",
          displayInfo: XX(rV.current),
          domRef: null
        }), !rV.current && nV && (0, XV.jsx)(wI, {
          displayInfo: nV,
          domRef: WV
        }), vV.current && rV.current && (0, XV.jsx)(oI, {
          info: vV.current,
          draggedInfo: rV.current
        }), AV.map((VV => (0, XV.jsx)(yG, {
          anim: VV,
          onComplete: cV
        }, VV.id))), (0, XV.jsx)(Oi.d, {
          show: FV,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: BV,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: FG(-1),
          pointerUp: kG(-1),
          doGameplayStartStopOnShow: !0
        }), OV && (0, XV.jsxs)("div", {
          ref: tV,
          className: "EntireInventoryWrapper",
          children: [(0, XV.jsx)("div", {
            ref: yV,
            className: "InventoryAdOuter",
            children: (0, Qi.h)() && (0, XV.jsx)(Ai.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: yV
              },
              verticalAlign: "start",
              showing: FV && MV,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, XV.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, XV.jsxs)("div", {
              className: KV()("Inventory", {
                WithGameButtons: LV.length > 0,
                WithPanelButtons: RV,
                WideChestOpen: YV
              }),
              children: [(0, XV.jsx)("div", {
                className: "InventoryFiller"
              }), (0, XV.jsx)(MI, {
                show: FV,
                buttons: LV
              }), (0, XV.jsxs)("div", {
                className: "InvenBody",
                children: [(0, XV.jsx)(pd, {
                  variation: fV,
                  canCraft: CV,
                  show: FV,
                  creativeMounted: qV,
                  specialItemRef: ZV,
                  draggedInfo: rV.current,
                  getSetHovering: iG,
                  getPointerDownForIdx: FG,
                  getPointerUpForIdx: kG,
                  enchantingTablePosition: wG,
                  enchantingTableBlockName: OG,
                  selectedCraftable: gG,
                  dispatchSelectedCraftable: VV => {
                    YG(fV, VV)
                  },
                  creativeScrollDiv: pV,
                  creativeSearchVal: qG,
                  setCreativeSearchVal: AG,
                  creativeCategory: TG,
                  setCreativeCategory: cG,
                  onCraft: function(VV, GV) {
                    let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (QV(), (VV || FV.length > 0) && TV((GV => {
                        const kV = [...GV],
                          iV = GV.filter((VV => "ingredient" === VV.kind)).length;
                        for (const VV of FV.slice(0, Math.max(0, 24 - iV))) kV.push({
                          id: fG(),
                          ...VV,
                          to: VV.to
                        });
                        return VV && kV.push({
                          id: fG(),
                          ...VV,
                          to: (0, NV.h)(VV.Df)
                        }), kV
                      })), null !== GV && DV) {
                      var kV;
                      const VV = jV.gameBridge.latest("inventory");
                      (0, PV.ob)(null === (kV = (0, NV.o)(VV, GV)) || void 0 === kV ? void 0 : kV.name) ? FG(GV)({
                        button: 0,
                        shiftKey: !0
                      }): GG(GV, VV.selectedSlot)
                    }
                  }
                }), (0, XV.jsx)(Ed, {
                  draggedInfo: rV.current,
                  specialItemInfo: ZV.current,
                  craftFlyAnims: AV,
                  getSetHovering: iG,
                  getPointerDownForIdx: FG,
                  getPointerUpForIdx: kG,
                  variation: fV,
                  canCraft: CV,
                  isNewSlot: VV => UV.showNewItemIndicator && EV.isNew(VV)
                })]
              }), vX && (0, XV.jsx)(rX, {
                show: FV && !mV
              })]
            }), (0, XV.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, XV.jsx)("div", {
                ref: dV,
                className: "InventoryAd",
                children: (0, XV.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var PX = FV(1954);
    const HX = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        onOpen: FV,
        onClose: kV
      } = VV;
      const iV = (0, lV.useRef)(0),
        fV = () => (0, PX.l)() && !(0, PX.r)() && iV.current <= 2;
      GV = fV() && GV;
      const KV = () => {
        iV.current++, kV()
      };
      (0, IV.d)("ctrlCrouchWithoutFullscreen", (() => {
        fV() && FV()
      })), (0, IV.d)("displaymodeFullscreenChange", (VV => {
        GV && VV && KV()
      }));
      const yV = "crazygames" === Ji.siteUsed;
      return (0, XV.jsx)(Oi.d, {
        close: KV,
        escDoesExit: !0,
        show: GV,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, XV.jsxs)(qi.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, XV.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), yV && (0, XV.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, XV.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, XV.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!yV && (0, XV.jsx)(Ti.h, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, PX.B)(), KV()
              },
              children: (0, XV.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, XV.jsx)(Ti.N, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                KV()
              },
              children: (0, XV.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var nX = FV(5622),
      xX = FV(5644),
      sX = FV(5450),
      NX = FV(5580),
      zX = FV(6619),
      bX = FV(6621);

    function hX(VV, GV) {
      return (0, NX.l)(!0, VV, GV) ? () => {
        !async function(VV) {
          await sX.e.refresh();
          const {
            data: GV,
            failed: FV
          } = sX.e.getState();
          if (null === GV || FV) return;
          const kV = sX.e.getExclusion(VV);
          if ("blocked" === kV) return;
          const iV = null === kV;
          Ck.NotificationProvider.showCustomPopup({
            body: GV => {
              const FV = FV => ({
                text: zX.g[FV].text,
                onClick: () => {
                  GV(), (0, bX.f)(FV, VV, null)
                }
              });
              return (0, XV.jsx)(eK.k, {
                title: iV ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: VV
                  }
                },
                secondary: iV ? FV("ignore") : void 0,
                confirm: FV("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: GV
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(VV)
      } : null
    }
    FV(5632);
    const QX = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        onOpen: FV,
        onClose: kV
      } = VV;
      const [iV, fV] = (0, lV.useState)(""), [KV, yV] = (0, lV.useState)(""), [dV, MV] = (0, lV.useState)(null), [LV, RV] = (0, lV.useState)(null), eV = (0, xV.i)("hiddenPlayerNames"), gV = {
        kind: "worldCodeLine",
        onSubmit: (VV, GV) => {
          kV(), jV.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: LV,
            policy: VV,
            details: GV
          })
        }
      }, YV = {
        kind: "player",
        shownPlayerName: (0, Xy.g)(iV, eV),
        onSubmit: (VV, GV) => {
          kV(), (0, xX.d)({
            playerId: KV,
            playerName: iV,
            chatMsgId: LV,
            policyId: VV,
            details: GV,
            onAccepted: hX(iV, eV)
          })
        }
      };
      return (0, IV.d)("OpenReportMenu", (VV => {
        let {
          playerEId: GV,
          playerName: kV,
          Nd: iV,
          serverChatMsgId: lV
        } = VV;
        yV(GV), fV(kV), MV(iV), RV(lV), FV()
      })), (0, XV.jsx)(Oi.d, {
        show: GV,
        close: kV,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, XV.jsx)(qi.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: GV && (0, XV.jsx)(nX.d, {
            reported: null === KV ? gV : YV,
            chatMessage: dV,
            inGame: !0,
            onCancel: kV
          })
        })
      })
    }));
    var VM = FV(5663),
      GM = FV(41904),
      FM = FV(5625);
    const kM = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      iM = (0, lV.memo)((function(VV) {
        var GV, FV;
        let {
          show: kV,
          onOpen: iV,
          onClose: fV
        } = VV;
        const {
          t: KV
        } = (0, tV.D)(), [yV, dV] = (0, lV.useState)(null), [MV, LV] = (0, lV.useState)(0), [RV, eV] = (0, lV.useState)(null);
        (0, IV.d)("OpenDiscordReportBox", (VV => {
          let {
            playerId: GV,
            policyId: FV
          } = VV;
          jV.gameBridge.send("requestDiscordReportKey", GV), eV((0, VM.d)(FV)), dV(null), LV(0), iV()
        })), (0, IV.d)("setDiscordReportKey", dV);
        const gV = kV && null === yV;
        (0, lV.useEffect)((() => {
          if (!gV) return;
          const VV = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), dV({
              eG: null,
              gG: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(VV)
          }
        }), [gV]);
        const YV = null !== (GV = null === yV || void 0 === yV ? void 0 : yV.eG) && void 0 !== GV ? GV : null,
          wV = null !== (FV = null === yV || void 0 === yV ? void 0 : yV.gG) && void 0 !== FV ? FV : null;
        return (0, XV.jsx)(Oi.d, {
          show: kV,
          close: fV,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, XV.jsx)(qi.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, XV.jsxs)(eK.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === wV ? "report:discordReportDescription" : void 0,
              confirm: null === wV ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(GM.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === wV ? "general:cancel" : "general:ok",
                onClick: fV
              },
              padStartsOn: "cancel",
              children: [null !== wV && (0, XV.jsx)(FM.d, {
                children: KV(kM[wV])
              }), null === wV && (0, XV.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, XV.jsx)(qi.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== YV && void 0 !== YV ? YV : KV("report:loadingReportKey")
                }), (0, XV.jsx)(Ti.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(YV).catch((VV => {
                      console.error("Failed to copy report key:", VV)
                    })), LV(Date.now())
                  },
                  disabled: Date.now() - MV < 1e3 || !YV,
                  children: Date.now() - MV < 1e3 ? KV("general:copied") : KV("general:copy")
                })]
              }), null === wV && null !== RV && (0, XV.jsx)(FM.d, {
                children: KV(RV.translationKey, RV.params)
              })]
            })
          })
        })
      })),
      lM = {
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
      fM = (0, lV.memo)((function(VV) {
        let {
          show: GV,
          onOpen: FV,
          onClose: kV
        } = VV;
        const [iV, fV] = (0, lV.useState)(null), KV = (0, lV.useRef)(0), yV = (0, lV.useRef)(null), {
          t: dV
        } = (0, tV.D)();
        (0, IV.d)("EditCustomLobbyBlock", (VV => {
          let {
            pos: GV
          } = VV;
          fV(GV), null !== GV && FV(), yV.current.scrollTo(0, KV.current)
        }));
        const MV = VV => {
          jV.gameBridge.send("setCustomLobbyBlock", {
            pos: iV,
            blockName: VV
          }), kV()
        };
        return (0, XV.jsx)(Oi.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: kV,
          escDoesExit: !0,
          show: GV,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, XV.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: yV,
            onScroll: () => {
              KV.current = yV.current.scrollTop
            },
            children: (0, XV.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(lM).map((VV => {
                let [GV, FV] = VV;
                return (0, XV.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, XV.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: dV(GV)
                  }), (0, XV.jsx)(qi.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(FV).map((VV => {
                      let [GV, {
                        tooltip: FV,
                        blocks: kV
                      }] = VV;
                      return (0, XV.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, XV.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [dV(GV), (0, XV.jsx)(fy.e, {
                            hoverInfo: dV(FV),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, XV.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: kV.map((VV => (0, XV.jsx)(KM, {
                            blockName: VV,
                            selectBlock: MV
                          }, VV)))
                        })]
                      }, GV)
                    }))
                  })]
                }, GV)
              }))
            })
          })
        })
      })),
      KM = (0, lV.memo)((function(VV) {
        var GV;
        let {
          blockName: FV,
          selectBlock: kV
        } = VV;
        const iV = (0, Kf.b)(FV),
          lV = null !== (GV = void 0 === iV ? void 0 : (0, yf.displayNameOf)(iV)) && void 0 !== GV ? GV : FV,
          fV = void 0 === iV ? void 0 : (0, yf.descriptionOf)(iV);
        return (0, XV.jsx)(fy.i, {
          tooltipInner: (0, XV.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, XV.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, XV.jsx)(dV.c, {
                text: lV
              })
            }), fV && (0, XV.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, XV.jsx)(dV.c, {
                text: fV
              })
            })]
          }),
          children: (0, XV.jsx)(qi.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => kV(FV),
            children: (0, XV.jsx)(CV.e, {
              itemName: FV,
              amount: 1
            })
          })
        }, FV)
      }));
    var yM = FV(3963);

    function IM() {
      const VV = (0, xV.i)("itemInfo");
      return (0, lV.useMemo)((() => function(VV) {
        return {
          getDefaultItemStat(GV, FV) {
            var kV;
            const iV = VV[GV];
            return "description" === FV ? null === iV || void 0 === iV ? void 0 : iV.description : null !== (kV = null === iV || void 0 === iV ? void 0 : iV.displayName) && void 0 !== kV ? kV : GV
          }
        }
      }(VV)), [VV])
    }
    const dM = (0, lV.memo)((function(VV) {
        var GV, FV, kV, iV, fV, yV, dV, MV, LV, jV, RV, eV, gV, YV, wV, oV, OV, qV, AV, TV, cV, pV, aV;
        let {
          togglePointerLock: BV,
          show: mV,
          onOpen: DV,
          onClose: UV
        } = VV;
        const {
          t: EV
        } = (0, tV.D)(), uV = IM(), ZV = (0, lV.useRef)(null), WV = (0, lV.useRef)(yM.e.MobHungerLevel.Hungry), vV = (0, lV.useRef)(null), SV = (0, rV.b)(), PV = (0, lV.useRef)(null), HV = (0, lV.useRef)(null), nV = ZV.current;
        (0, lV.useEffect)((() => {
          if (!mV) return;
          const VV = qX.f.openPet(PV.current);
          return HV.current = VV, () => {
            VV.close(), HV.current = null
          }
        }), [mV]), (0, lV.useEffect)((() => {
          mV && nV && HV.current.show(function(VV) {
            var GV;
            let {
              mobType: FV,
              mobSettings: kV
            } = VV;
            return {
              mobType: FV,
              variation: null !== (GV = kV.variation) && void 0 !== GV ? GV : "default",
              metaInfo: kV.metaInfo,
              tamed: !(0, XG.E)(kV.ownerDbId)
            }
          }(nV))
        }), [mV, nV]), (0, ri.c)(mV), (0, lV.useEffect)((() => {
          const VV = () => {
            var VV;
            const GV = (0, xi.u)(),
              FV = null === (VV = ZV.current) || void 0 === VV ? void 0 : VV.mobSettings.petInfo.lastFedAt,
              kV = yM.e.getMobHungerLevel(FV, GV);
            if (kV !== WV.current && (WV.current = kV, SV()), vV.current) {
              const VV = yM.e.getNextStateAt(FV, GV);
              let kV = Math.floor((VV - GV) / 1e3),
                iV = "";
              if (kV > 3600) {
                iV += Math.floor(kV / 60 / 60).toString().padStart(2, "0"), iV += ":", kV %= 3600
              }
              const lV = kV % 60;
              iV += Math.floor(kV / 60).toString().padStart(2, "0"), iV += ":", iV += lV.toString().padStart(2, "0"), vV.current.textContent = iV
            }
          };
          VV();
          const GV = setInterval(VV, 250);
          return () => {
            clearInterval(GV)
          }
        }), [nV, SV]), (0, IV.d)("showPetUi", (VV => {
          let {
            mobType: GV,
            mobSettings: FV
          } = VV;
          ZV.current = {
            mobType: GV,
            mobSettings: FV
          }, mV || DV()
        }));
        const xV = null === (GV = ZV.current) || void 0 === GV ? void 0 : GV.mobSettings.health,
          sV = null === (FV = ZV.current) || void 0 === FV ? void 0 : FV.mobSettings.maxHealth,
          NV = yM.e.getFriendshipLevelInfo(null !== (kV = null === (iV = ZV.current) || void 0 === iV ? void 0 : iV.mobSettings.petInfo.friendshipPoints) && void 0 !== kV ? kV : 0);
        return (0, XV.jsx)(Oi.d, {
          className: "PetUIOuter",
          close: UV,
          escDoesExit: !0,
          show: mV,
          togglePointerLock: BV,
          forcePointerUnlock: mV,
          globallyUniqueKey: "PetUI",
          children: (0, XV.jsx)("div", {
            className: "PetUI",
            children: (0, XV.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, XV.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, XV.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (fV = null === (yV = ZV.current) || void 0 === yV ? void 0 : yV.mobSettings.name) && void 0 !== fV ? fV : "Your Pet"
                }), (0, XV.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: PV
                })]
              }), (0, XV.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, XG.E)(null === (dV = ZV.current) || void 0 === dV ? void 0 : dV.mobSettings.petInfo.friendshipPoints) && (0, XV.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, XV.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: EV("mobAiPlugin:friendshipTitle")
                  }), (0, XV.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: yM.e.getIconsFromFriendshipPoints(null !== (MV = ZV.current.mobSettings.petInfo.friendshipPoints) && void 0 !== MV ? MV : 0).map(((VV, GV) => (0, XV.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: VV,
                        amount: 1
                      })
                    }, GV)))
                  }), (0, XV.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, XV.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, XV.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${NV.totalPointsForNextLevel>0?Math.max(NV.pointsIntoCurrentLevel/NV.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, XV.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: yM.e.getFriendshipBarText(NV)
                      })]
                    })
                  })]
                }), (0, XV.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, XV.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: EV("mobAiPlugin:hungerTitle")
                  }), (0, XV.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: yM.e.hungerLevelIcons[WV.current].map(((VV, GV) => (0, XV.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: VV,
                        amount: 1
                      })
                    }, GV)))
                  }), (0, XV.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [EV(yM.e.hungerLevelTranslations[WV.current].translationKey), WV.current !== yM.e.MobHungerLevel.Starving && !(0, XG.E)(null === (LV = ZV.current) || void 0 === LV ? void 0 : LV.mobSettings.petInfo.lastFedAt) && (0, XV.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [EV("mobAiPlugin:nextFeedIn", {
                        state: EV(yM.e.hungerLevelTranslations[WV.current + 1].translationKey)
                      }), ":", " ", (0, XV.jsx)("span", {
                        ref: vV
                      })]
                    })]
                  })]
                }), (0, XV.jsx)(fy.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, XV.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: EV("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, XV.jsxs)("div", {
                    className: KV()("PetUIQuickStatsItem", {
                      Disabled: (0, XG.E)(xV) || (0, XG.E)(sV)
                    }),
                    children: [(0, XV.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, XV.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, XG.E)(xV) || (0, XG.E)(sV) ? "" : (0, XV.jsxs)(XV.Fragment, {
                        children: [Math.ceil(xV), (0, XV.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(sV)]
                        })]
                      })
                    })]
                  })
                }), (0, XV.jsx)(fy.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, XV.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: EV("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, XV.jsxs)("div", {
                    className: KV()("PetUIQuickStatsItem", {
                      Disabled: (0, XG.E)(null === (jV = ZV.current) || void 0 === jV ? void 0 : jV.mobSettings.attackDamage) || ZV.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, XV.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, XV.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (RV = ZV.current) || void 0 === RV ? void 0 : RV.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, XV.jsx)(fy.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, XV.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: EV("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, XV.jsxs)("div", {
                    className: KV()("PetUIQuickStatsItem", {
                      Disabled: (0, XG.E)(null === (eV = ZV.current) || void 0 === eV ? void 0 : eV.mobSettings.secondaryAttackDamage) || ZV.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, XV.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, XV.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (gV = ZV.current) || void 0 === gV ? void 0 : gV.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, XV.jsx)(fy.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, XV.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: EV("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, XV.jsxs)("div", {
                    className: KV()("PetUIQuickStatsItem", {
                      Disabled: (0, XG.E)(null === (YV = ZV.current) || void 0 === YV ? void 0 : YV.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, XV.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, XV.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (wV = null === (oV = ZV.current) || void 0 === oV || null === (OV = oV.mobSettings.baseRunningSpeed) || void 0 === OV ? void 0 : OV.toFixed(2)) && void 0 !== wV ? wV : ""
                    })]
                  })
                }), (0, XV.jsx)(fy.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, XV.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: EV("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, XV.jsxs)("div", {
                    className: KV()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (qV = ZV.current) || void 0 === qV ? void 0 : qV.mobSettings.metaInfo)
                    }),
                    children: [(0, XV.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, XV.jsx)(CV.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, XV.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (AV = ZV.current) || void 0 === AV ? void 0 : AV.mobSettings.metaInfo) ? (0, XV.jsx)(JV.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, XG.E)(null === (TV = ZV.current) || void 0 === TV ? void 0 : TV.mobSettings.tameInfo) && (0, XV.jsxs)(XV.Fragment, {
                  children: [(0, XV.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, XV.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, XV.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, XV.jsx)(MM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: yM.e.feedTextColours[yM.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, XV.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, XV.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: ZV.current.mobSettings.petInfo.superlikedFoodKnown ? (0, XV.jsx)(XM, {
                            food: ZV.current.mobSettings.petInfo.superlikedFood
                          }) : (0, XV.jsx)(MM, {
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
                    }), (0, XV.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, XV.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, XV.jsx)(MM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: yM.e.feedTextColours[yM.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, XV.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (cV = ZV.current.mobSettings.tameInfo.likedFoods) || void 0 === cV ? void 0 : cV.filter((VV => !ZV.current.mobSettings.petInfo.superlikedFoodKnown || VV !== ZV.current.mobSettings.petInfo.superlikedFood)).map((VV => (0, XV.jsx)(XM, {
                          food: VV
                        }, VV)))
                      })]
                    }), (0, XV.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, XV.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, XV.jsx)(MM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: yM.e.feedTextColours[yM.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, XV.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (pV = ZV.current.mobSettings.tameInfo.neutralFoods) || void 0 === pV ? void 0 : pV.map((VV => (0, XV.jsx)(XM, {
                          food: VV
                        }, VV)))
                      })]
                    }), (0, XV.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, XV.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, XV.jsx)(MM, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: yM.e.feedTextColours[yM.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, XV.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (aV = ZV.current.mobSettings.tameInfo.dislikedFoods) || void 0 === aV ? void 0 : aV.map((VV => (0, XV.jsx)(XM, {
                          food: VV
                        }, VV)))
                      })]
                    })]
                  }), ZV.current.mobSettings.tameInfo.levelUpBonuses && (0, XV.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: yM.e.MAX_LEVEL + 1
                    }).map(((VV, GV) => {
                      const FV = GV;
                      if (0 === FV) return null;
                      const kV = ZV.current.mobSettings.tameInfo.levelUpBonuses[FV],
                        iV = yM.e.getBonusDisplayInfo(uV, ZV.current.mobSettings, ZV.current.mobType, kV);
                      return (0, XV.jsxs)("div", {
                        className: KV()("PetUIFeedDropContainer", {
                          Selected: FV === yM.e.getFriendshipLevelInfo(ZV.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, XV.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: FV
                          }).map(((VV, GV) => (0, XV.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, XV.jsx)(CV.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${FV}-${GV}`)))
                        }), (0, XV.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: iV && (0, XV.jsx)(MM, {
                            icon: iV.icon,
                            displayName: iV.displayName,
                            description: iV.description
                          })
                        })]
                      }, FV)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      XM = (0, lV.memo)((function(VV) {
        let {
          food: GV,
          includeDescription: FV = !1
        } = VV;
        const kV = IM(),
          iV = kV.getDefaultItemStat(GV, "displayName"),
          lV = kV.getDefaultItemStat(GV, "description");
        return (0, XV.jsx)(MM, {
          icon: GV,
          displayName: iV,
          description: FV ? lV : null
        })
      })),
      MM = (0, lV.memo)((function(VV) {
        let {
          icon: GV,
          displayName: FV,
          description: kV,
          tintColor: iV,
          className: lV = "PetUIFoodItem"
        } = VV;
        return (0, XV.jsx)(fy.i, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, XV.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, XV.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, XV.jsx)(dV.c, {
                text: FV
              })
            }), kV && (0, XV.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, XV.jsx)(dV.c, {
                text: kV
              })
            })]
          }),
          children: (0, XV.jsx)("div", {
            className: lV,
            children: (0, XV.jsx)(CV.e, {
              itemName: GV,
              amount: 1,
              tintColor: iV
            })
          })
        })
      }));
    var LM = FV(42485);

    function jM(VV) {
      return "inventory" === VV
    }

    function RM(VV) {
      return () => {
        IG.f.toggleDialog(VV)
      }
    }

    function eM() {
      IG.f.closeDialog()
    }
    const gM = {
        cantCrouchIfNotFullscreen: RM("cantCrouchIfNotFullscreen"),
        makeReport: RM("makeReport"),
        makeDiscordReport: RM("makeDiscordReport"),
        editBook: RM("editBook"),
        editNameTag: RM("editNameTag"),
        inventory: () => {
          if (!jV.gameBridge.latest("localPlayerAlive")) return void jV.gameBridge.send("closeChest", null);
          const VV = IG.f.topDialog();
          "inventory" === (null === VV || void 0 === VV ? void 0 : VV.menu) && null === VV.opt || IG.f.toggleDialog("inventory")
        },
        writeOnBoard: RM("writeOnBoard"),
        codeEditor: RM("codeEditor"),
        customLobbyBlockEditor: RM("customLobbyBlockEditor"),
        ironChestPasskeyInput: RM("ironChestPasskeyInput"),
        petUi: RM("petUi")
      },
      YM = (0, lV.memo)((function() {
        var VV, GV;
        const FV = (0, IG.q)(),
          kV = null !== (VV = null === FV || void 0 === FV ? void 0 : FV.menu) && void 0 !== VV ? VV : null,
          iV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.opt) && void 0 !== GV ? GV : null,
          fV = (0, xV.i)("fullInventory"),
          KV = (0, eV.k)();
        return (0, lV.useEffect)((() => KV.whenShown((() => IG.f.registerDialogGate((VV => ! function(VV, GV) {
          return VV && "ironChestPasskeyInput" === GV
        }(!jV.gameBridge.latest("localPlayerAlive"), VV)))))), [KV]), (0, IV.d)("appManagerUpdated|menuStack", (VV => {
          const GV = (0, dG.N)(VV);
          null !== GV && (0, Gk.w)(Gk.e, {
            keepsMovement: jM(GV.menu)
          })
        })), (0, lV.useEffect)((() => {
          null === kV && (0, Gk.u)(Gk.e)
        }), [kV]), (0, xV.c)("localPlayerAliveSet", (VV => {
          VV || function() {
            (0, cG.j)();
            const VV = IG.f.topDialog();
            null !== VV && pG.has(VV.menu) && IG.f.closeDialog()
          }()
        })), (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)(ei.i, {
            show: "clientGame" === kV
          }), (0, XV.jsx)(HX, {
            show: "cantCrouchIfNotFullscreen" === kV,
            onOpen: gM.cantCrouchIfNotFullscreen,
            onClose: eM
          }), (0, XV.jsx)(QX, {
            show: "makeReport" === kV,
            onOpen: gM.makeReport,
            onClose: eM
          }), (0, XV.jsx)(iM, {
            show: "makeDiscordReport" === kV,
            onOpen: gM.makeDiscordReport,
            onClose: eM
          }), (0, XV.jsx)(II, {
            show: "editBook" === kV,
            onOpen: gM.editBook,
            onClose: eM
          }), (0, XV.jsx)(iI, {
            show: "editNameTag" === kV,
            onOpen: gM.editNameTag,
            onClose: eM
          }), fV && (0, XV.jsx)(SX, {
            show: "inventory" === kV,
            onOpen: gM.inventory,
            onClose: eM,
            variation: "inventory" === kV ? iV : null
          }), (0, XV.jsx)(uy, {
            show: "inviteLink" === kV,
            onClose: eM,
            option: "inviteLink" === kV ? iV : null
          }), (0, XV.jsx)(hK, {
            show: "retentionFeatures" === kV,
            onClose: eM
          }), (0, XV.jsx)(kI, {
            show: "writeOnBoard" === kV,
            onOpen: gM.writeOnBoard,
            onClose: eM
          }), (0, XV.jsx)(LM.CodeEditor, {
            show: "codeEditor" === kV,
            onOpen: gM.codeEditor,
            onClose: eM,
            isLobbyCode: !1
          }), (0, XV.jsx)(fM, {
            show: "customLobbyBlockEditor" === kV,
            onOpen: gM.customLobbyBlockEditor,
            onClose: eM
          }), (0, XV.jsx)(tI, {
            show: "ironChestPasskeyInput" === kV,
            onOpen: gM.ironChestPasskeyInput,
            onClose: eM
          }), (0, XV.jsx)(dM, {
            togglePointerLock: !0,
            show: "petUi" === kV,
            onOpen: gM.petUi,
            onClose: eM
          })]
        })
      }));
    var wM = FV(39146),
      oM = FV(5776);
    var OM = FV(5802);

    function tM(VV, GV) {
      (0, lV.useLayoutEffect)((() => {
        let GV, FV;
        const kV = requestAnimationFrame((() => {
          FV = setTimeout((() => {
            FV = void 0;
            const kV = VV();
            GV = "function" === typeof kV ? kV : void 0
          }), 0)
        }));
        return () => {
          var VV;
          cancelAnimationFrame(kV), clearTimeout(FV), null === (VV = GV) || void 0 === VV || VV()
        }
      }), GV)
    }

    function qM(VV, GV) {
      const FV = Math.max(1, Math.round(VV));
      return {
        width: Math.max(1, Math.round(FV * GV)),
        height: FV,
        fontSizePx: FV
      }
    }
    const AM = [5, 5, 5],
      TM = [5, 4, 5],
      cM = [7, 4, 4, 4],
      pM = [6, 3.5, 3.5, 3.5];

    function aM(VV) {
      return VV.reduce(((VV, GV) => VV + GV), 0)
    }

    function BM(VV, GV, FV, kV, iV) {
      const lV = VV.getContext("2d");
      if (!lV) return null;
      const fV = GV.color,
        KV = GV.fontWeight,
        yV = GV.fontFamily;
      let IV = qM(parseFloat(GV.fontSize) * (window.devicePixelRatio || 1), FV);
      const dV = () => {
        VV.width = IV.width, VV.height = IV.height, lV.fillStyle = fV, lV.textAlign = "center", lV.textBaseline = "middle", lV.font = `${KV} ${IV.fontSizePx}px ${yV}`, kV && (lV.strokeStyle = "black", lV.lineWidth = IV.fontSizePx / 6, lV.lineJoin = "round")
      };
      dV();
      const XV = function(VV, GV) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const FV = new ResizeObserver((VV => {
            var FV, kV;
            const iV = VV[VV.length - 1],
              lV = null === (FV = iV.devicePixelContentBoxSize) || void 0 === FV || null === (kV = FV[0]) || void 0 === kV ? void 0 : kV.blockSize,
              fV = null !== lV && void 0 !== lV ? lV : iV.contentRect.height * (window.devicePixelRatio || 1);
            fV > 0 && GV(fV)
          })),
          kV = () => {
            try {
              FV.observe(VV, {
                box: "device-pixel-content-box"
              })
            } catch {
              FV.observe(VV)
            }
          };
        kV();
        let iV = null;
        const lV = () => {
            fV(), FV.unobserve(VV), kV()
          },
          fV = () => {
            var VV, GV;
            null === (VV = iV) || void 0 === VV || VV.removeEventListener("change", lV), iV = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (GV = iV) || void 0 === GV || GV.addEventListener("change", lV)
          };
        return fV(), () => {
          var VV;
          FV.disconnect(), null === (VV = iV) || void 0 === VV || VV.removeEventListener("change", lV)
        }
      }(VV, (VV => {
        const GV = qM(VV, FV);
        GV.width === IV.width && GV.height === IV.height && GV.fontSizePx === IV.fontSizePx || (IV = GV, dV(), iV())
      }));
      return {
        ctx: lV,
        reset: dV,
        fontSizePx: () => IV.fontSizePx,
        stop: XV
      }
    }

    function mM(VV) {
      var GV;
      null === (GV = VV.current) || void 0 === GV || GV.call(VV), VV.current = null
    }
    const DM = (0, lV.memo)((function(VV) {
      let {
        show: GV,
        asText: FV,
        outlined: kV = !1
      } = VV;
      const iV = (0, lV.useRef)(null),
        fV = (0, lV.useRef)(null),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null),
        IV = (0, lV.useRef)(null);
      (0, lV.useEffect)((() => () => {
        mM(IV)
      }), []);
      const dV = (0, eV.k)();
      return (0, lV.useEffect)((() => dV.whenShown((() => {
        let VV = 0,
          GV = 0,
          FV = performance.now(),
          kV = 0;
        const iV = (0, sf.db)((() => {
          var iV, lV, fV;
          VV++, GV++;
          const IV = performance.now();
          if (IV - FV < 1e3) return;
          const dV = Math.round(VV / (IV - FV) * 1e3);
          if (KV.current = dV, null === (iV = yV.current) || void 0 === iV || iV.call(yV, dV), VV = 0, FV = IV, dV >= 55) return void(kV = 0);
          if (kV += 1, kV < 15) return;
          const XV = null !== (lV = OV.j.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== lV ? lV : 0,
            [MV, RV] = mi.b.get("minChunkAddDist");
          if (function(VV, GV) {
              const FV = jV.gameBridge.lookup("bq", null);
              return null !== FV && (FV.horizontal > VV || FV.vertical > GV)
            }(MV, RV) && (null !== (fV = OV.j.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== fV ? fV : 0) + 432e5 < Date.now() && XV < 3) {
            OV.j.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Ck.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((VV => {
              "notificationTornDown" !== VV && (VV ? (jV.gameBridge.send("setChunkAddDistance", {
                horizontal: MV,
                vertical: RV
              }), OV.j.setItem("chunkHorizAddDist", MV), OV.j.setItem("chunkVertAddDist", RV), LV.i.wX("updatedChunkLoadDist"), OV.j.setItem("decreaseLoadDistPromptDeniedCount", 0)) : OV.j.setItem("decreaseLoadDistPromptDeniedCount", XV + 1))
            }))
          }
        }));
        let lV = performance.now();
        GV = 0;
        let fV = !document.hidden,
          IV = !1;

        function dV() {
          const VV = performance.now() - lV,
            FV = 1e3 * GV / VV;
          fV && !IV && oM.c.setFps(FV, lV), GV = 0, lV = performance.now()
        }
        let XV = setInterval(dV, OM.e);

        function MV() {
          GV = 0, lV = performance.now(), clearInterval(XV), XV = setInterval(dV, OM.e)
        }

        function RV() {
          const VV = fV;
          fV = !document.hidden, !VV && fV && MV()
        }
        document.addEventListener("visibilitychange", RV);
        const eV = (0, LV.m)(Bi.x, (VV => {
          const GV = IV;
          IV = (0, Bi.E)(VV), GV && !IV && MV()
        }));
        return () => {
          iV(), document.removeEventListener("visibilitychange", RV), eV(), clearInterval(XV)
        }
      }))), [dV]), tM((() => {
        if (FV) {
          mM(IV);
          const VV = document.createTextNode("");
          fV.current.appendChild(VV);
          const GV = function(VV) {
            return GV => {
              const FV = GV.toString();
              VV.data !== FV && (VV.data = FV)
            }
          }(VV);
          return yV.current = GV, null !== KV.current && GV(KV.current), () => {
            VV.remove(), yV.current = null
          }
        }
        if (!GV || yV.current) return;
        const VV = iV.current,
          lV = window.getComputedStyle(VV.parentElement),
          dV = BM(VV, lV, 3, kV, (() => {
            var VV;
            null !== KV.current && (null === (VV = yV.current) || void 0 === VV || VV.call(yV, KV.current))
          }));
        if (!dV) return;
        mM(IV), IV.current = dV.stop;
        const {
          ctx: XV,
          reset: MV
        } = dV, LV = (0, kF.isWebKit)(), jV = GV => {
          LV ? MV() : XV.clearRect(0, 0, VV.width, VV.height), kV && XV.strokeText(GV.toString(), VV.width / 2, VV.height / 2), XV.fillText(GV.toString(), VV.width / 2, VV.height / 2)
        };
        LV || VV.addEventListener("contextrestored", (() => {
          MV(), null !== KV.current && jV(KV.current)
        })), yV.current = jV, null !== KV.current && jV(KV.current)
      }), [GV, FV, kV]), (0, XV.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: GV ? "flex" : "none"
        },
        children: [(0, XV.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), FV && (0, XV.jsx)("span", {
          className: "FpsText",
          ref: fV
        }), !FV && (0, XV.jsx)("canvas", {
          className: "FpsCanvas",
          ref: iV,
          width: 48,
          height: 16
        })]
      })
    }));

    function CM(VV) {
      return Math.sign(VV) * Math.round(100 * Math.abs(VV))
    }

    function UM(VV) {
      let {
        getCoordinates: GV,
        showChunkCoords: FV,
        columns: kV,
        outlined: iV
      } = VV;
      const fV = (0, lV.useRef)(null);
      return tM((() => {
        const VV = fV.current,
          lV = window.getComputedStyle(VV.parentElement);
        let KV = !0,
          yV = null;
        const IV = BM(VV, lV, aM(kV), iV, (() => {
          var VV;
          KV = !0, null === (VV = yV) || void 0 === VV || VV()
        }));
        if (!IV) return;
        const {
          ctx: dV,
          reset: XV
        } = IV;
        let MV = 0,
          LV = 0,
          RV = 0,
          eV = 0,
          gV = 0,
          YV = 0;
        const wV = () => {
          KV = !0
        };
        document.fonts.load(dV.font).then(wV, wV);
        const oV = () => {
          XV(), wV()
        };
        VV.addEventListener("contextrestored", oV);
        const OV = (0, kF.isWebKit)();
        let tV = performance.now();
        const qV = () => {
          var lV, fV, yV, oV, qV, AV;
          const TV = performance.now();
          OV && TV - tV >= 1e3 && (tV = TV, XV(), wV());
          const [cV, pV, aV] = GV(), BV = CM(cV), mV = CM(pV), DV = CM(aV);
          let CV = null;
          if (FV) {
            const VV = jV.gameBridge.lookup("localPos", null);
            CV = (0, XG.O)(VV[0], VV[1], VV[2])
          }
          const UV = null !== (lV = null === (fV = CV) || void 0 === fV ? void 0 : fV[0]) && void 0 !== lV ? lV : 0,
            JV = null !== (yV = null === (oV = CV) || void 0 === oV ? void 0 : oV[1]) && void 0 !== yV ? yV : 0,
            EV = null !== (qV = null === (AV = CV) || void 0 === AV ? void 0 : AV[2]) && void 0 !== qV ? qV : 0;
          if (!KV && BV === MV && mV === LV && DV === RV && UV === eV && JV === gV && EV === YV) return;
          KV = !1, MV = BV, LV = mV, RV = DV, eV = UV, gV = JV, YV = EV;
          const uV = [(BV / 100).toFixed(2), (mV / 100).toFixed(2), (DV / 100).toFixed(2)];
          CV && uV.unshift(`${UV} ${JV} ${EV}`), dV.clearRect(0, 0, VV.width, VV.height);
          const rV = VV.height / 2;
          let ZV = 0;
          const WV = IV.fontSizePx();
          for (let VV = 0; VV < uV.length; VV++) {
            const GV = WV * kV[VV];
            iV && dV.strokeText(uV[VV], ZV + GV / 2, rV, GV), dV.fillText(uV[VV], ZV + GV / 2, rV, GV), ZV += GV
          }
        };
        yV = qV;
        const AV = (0, sf.hb)(qV);
        return () => {
          AV(), IV.stop(), VV.removeEventListener("contextrestored", oV)
        }
      }), [GV, FV, kV, iV]), (0, XV.jsx)("div", {
        className: "CoordinateUI",
        children: (0, XV.jsx)("canvas", {
          ref: fV,
          className: "CoordinateCanvas",
          width: 16 * aM(kV),
          height: 16
        })
      })
    }
    const JM = (0, lV.memo)((function(VV) {
        let {
          outlined: GV = !1
        } = VV;
        const FV = (0, lV.useCallback)((() => {
          const VV = jV.gameBridge.lookup("localPos", null);
          return [VV[0], VV[1], VV[2]]
        }), []);
        return (0, XV.jsx)(UM, {
          getCoordinates: FV,
          showChunkCoords: !1,
          columns: GV ? TM : AM,
          outlined: GV
        })
      })),
      EM = (0, lV.memo)((function(VV) {
        let {
          outlined: GV = !1
        } = VV;
        const FV = (0, lV.useCallback)((() => {
          const VV = jV.gameBridge.lookup("localPos", null),
            GV = OI.h.UX;
          let FV = VV[0] % GV,
            kV = VV[1] % GV,
            iV = VV[2] % GV;
          return FV < 0 && (FV += GV), kV < 0 && (kV += GV), iV < 0 && (iV += GV), [FV, kV, iV]
        }), []);
        return (0, XV.jsx)(UM, {
          getCoordinates: FV,
          showChunkCoords: !0,
          columns: GV ? pM : cM,
          outlined: GV
        })
      }));
    var uM = FV(2894),
      rM = FV(1981);
    const ZM = (0, lV.memo)((function() {
      const VV = (0, oV.e)("maxAuraLevel");
      return 0 === VV ? null : (0, XV.jsx)(WM, {
        maxLevel: VV
      })
    }));

    function WM(VV) {
      let {
        maxLevel: GV
      } = VV;
      const FV = (0, oV.e)("auraPerLevel"),
        kV = (0, lV.useRef)(FV);
      kV.current = FV;
      const [iV, fV] = (0, lV.useState)((() => {
        var VV;
        return null !== (VV = jV.gameBridge.latest("aura")) && void 0 !== VV ? VV : void 0
      })), [KV, yV] = (0, lV.useState)((() => cI(iV, FV, GV))), [IV, dV] = (0, lV.useReducer)((VV => VV + 1), 0), MV = (0, lV.useRef)(null), LV = (0, lV.useRef)([]), RV = (0, lV.useRef)({
        width: 0,
        level: 0
      }), eV = (0, lV.useRef)(null), gV = (0, lV.useRef)(null), YV = (0, lV.useRef)(!1);

      function wV() {
        clearTimeout(gV.current), clearTimeout(eV.current), gV.current = null, eV.current = null, LV.current = [], RV.current = {
          width: 0,
          level: 0
        }, YV.current = !0, fV(void 0), yV(0)
      }

      function OV(VV) {
        gV.current && clearTimeout(gV.current), gV.current = setTimeout((() => {
          const FV = YV.current ? void 0 : iV;
          YV.current = !1;
          const lV = kV.current,
            KV = TI(VV, lV);
          if (null === KV) return gV.current = null, void fV(VV);
          const yV = Math.floor(FV / lV),
            IV = cI(VV, lV, GV);
          VV > FV && jI.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), KV > yV ? (KV % 5 === 0 && jI.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), dV(), LV.current.push({
            width: 100,
            level: yV
          })) : KV < yV && LV.current.push({
            width: 0,
            level: yV
          }), VV === FV && KV === yV || LV.current.push({
            width: IV,
            level: KV
          }), fV(VV), qV()
        }), 50)
      }(0, lV.useEffect)((() => () => {
        AV(), clearTimeout(gV.current), gV.current = null
      }), []), (0, xV.c)("aura", (VV => {
        null !== VV ? OV(VV) : wV()
      }));
      const tV = (0, lV.useRef)(OV);

      function qV() {
        if (null !== eV.current) return;
        if (0 === LV.current.length) return;
        const {
          width: VV,
          level: GV
        } = LV.current.shift();
        let FV;
        if (GV !== RV.current.level && GV > RV.current.level !== VV > RV.current.width) {
          const kV = GV > RV.current.level;
          FV = kV ? VV : 100 - VV, MV.current.style.transition = "none", MV.current.style.width = kV ? "0%" : "100%", MV.current.offsetWidth
        } else FV = Math.abs(VV - RV.current.width);
        const kV = 100 * FV / 20;
        MV.current.style.transition = `width ${kV}ms linear`, yV(VV), RV.current = {
          width: VV,
          level: GV
        }, LV.current.length > 0 && (eV.current = setTimeout((() => {
          eV.current = null, qV()
        }), kV))
      }

      function AV() {
        clearTimeout(eV.current), eV.current = null, LV.current = []
      }
      tV.current = OV, (0, lV.useEffect)((() => (0, Vf.m)((() => {
        wV();
        const VV = jV.gameBridge.latest("aura");
        null !== VV && tV.current(VV)
      }))), []);
      const TV = TI(iV, FV),
        pV = null !== TV;
      return (0, lV.useLayoutEffect)((() => {
        if (AV(), !pV) return;
        const VV = cI(iV, FV, GV);
        RV.current = {
          width: VV,
          level: TV
        }, yV(VV)
      }), [pV]), (0, cV.h)(), pV ? (0, XV.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, XV.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, XV.jsx)(rM.c, {
            showSignal: IV,
            particleElement: (0, XV.jsx)("img", {
              src: (0, by.i)("glint"),
              alt: ""
            })
          }), (0, XV.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, by.i)("glint"),
            alt: "aura"
          }), (0, XV.jsx)("div", {
            className: "AuraBarLabelText",
            children: TV
          })]
        }), (0, XV.jsx)(qi.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, XV.jsx)("div", {
            ref: MV,
            className: "AuraBarBackground",
            style: {
              width: `${KV}%`
            }
          })
        })]
      }) : null
    }
    var vM = FV(5393);

    function SM(VV) {
      VV.timed && (VV.endedAnimation = VV.timed.animation, VV.timed = null)
    }
    const PM = (0, lV.memo)((function() {
      const VV = (0, lV.useRef)(null),
        GV = (0, lV.useRef)(null),
        FV = (0, lV.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, IV.d)("middleScreenBarInitiate", (VV => {
        var kV;
        let {
          duration: iV,
          dV: lV,
          horizBarRemOffset: fV
        } = VV;
        const KV = FV.current;
        SM(KV);
        const yV = GV.current;
        if (!(iV >= 0) || !yV) return;
        null === (kV = KV.endedAnimation) || void 0 === kV || kV.cancel(), KV.endedAnimation = null;
        const IV = yV.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: iV,
          fill: "forwards"
        });
        KV.timed = {
          dV: lV,
          horizBarRemOffset: fV,
          animation: IV
        }
      })), (0, IV.d)("middleScreenBarRemove", (() => {
        SM(FV.current)
      })), (0, lV.useEffect)((() => {
        const kV = FV.current;
        let iV = Number.NaN,
          lV = Number.NaN,
          fV = Number.NaN;
        return (0, sf.ab)((() => {
          var FV, KV, yV, IV;
          const dV = VV.current,
            XV = GV.current;
          if (!dV || !XV) return;
          null !== (FV = kV.timed) && void 0 !== FV && FV.dV && "finished" === kV.timed.animation.playState && SM(kV), null === (KV = kV.endedAnimation) || void 0 === KV || KV.cancel(), kV.endedAnimation = null;
          let MV = kV.timed ? 1 : 0;
          if (!kV.timed) {
            const VV = jV.gameBridge.lookup("momentumFrac", null);
            MV = VV > 0 ? 1 : 0, VV !== fV && (fV = VV, XV.style.transform = `scaleX(${VV})`)
          }
          const LV = null !== (yV = null === (IV = kV.timed) || void 0 === IV ? void 0 : IV.horizBarRemOffset) && void 0 !== yV ? yV : 0;
          LV === iV && MV === lV || (iV = LV, lV = MV, dV.style.transform = `translateX(calc(-50% + ${LV}rem)) scaleX(${MV})`)
        }))
      }), []), (0, XV.jsx)("div", {
        className: "MiddleScreenBar",
        ref: VV,
        children: (0, XV.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: GV
        })
      })
    }));
    var HM = FV(7348),
      nM = FV(5743);

    function xM() {
      const {
        t: VV
      } = (0, tV.D)(), GV = (0, IV.f)("serverUpdating", null), FV = (0, nM.e)(250, null !== GV);
      return null === GV || FV - GV > 3e4 ? null : (0, XV.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, XV.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: VV("updateWaiting:updatingIn", {
            countdown: (0, HM.j)(GV - FV)
          })
        }), (0, XV.jsx)("div", {
          children: VV("updateWaiting:bringYouBack")
        })]
      })
    }
    var sM = FV(42626),
      NM = FV(2636),
      zM = FV(2612);
    const bM = [{
        translationKey: "general:interact"
      }],
      hM = (0, lV.memo)((function() {
        var VV;
        const GV = (0, oV.e)("crosshairText"),
          {
            interactPrompt: FV,
            blockText: kV,
            neededTool: iV
          } = (0, xV.i)("crosshairTarget"),
          {
            isTouchScreen: fV
          } = (0, wV.l)(["isTouchScreen"]),
          KV = (0, zV.x)(),
          yV = (0, NM.b)("alt-fire");
        (0, lV.useEffect)((() => {
          jV.gameBridge.send("setCrosshairInteractPrompt", !fV || KV ? "key" : "touch")
        }), [fV, KV]);
        const [MV, LV] = (0, lV.useReducer)((VV => VV + 1), 0);
        (0, IV.d)("customBindingsChanged", LV);
        const RV = null !== FV && (KV && null !== yV || !fV && null !== (0, zy.p)("alt-fire"));
        let eV = null;
        null !== kV ? eV = kV : null !== GV && "" !== GV ? eV = GV : null !== iV && (eV = [{
          icon: iV,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const gV = (0, lV.useRef)(null),
          YV = JSON.stringify(RV ? null !== (VV = FV.label) && void 0 !== VV ? VV : bM : eV);
        var OV;
        return (0, fi.f)(RV || !!eV, gV, YV), RV ? (0, XV.jsxs)("div", {
          ref: gV,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, XV.jsx)(zM.e, {
            noaAction: "alt-fire"
          }), (0, XV.jsx)(dV.c, {
            text: null !== (OV = FV.label) && void 0 !== OV ? OV : bM
          })]
        }) : eV ? (0, XV.jsx)("div", {
          ref: gV,
          className: "CrosshairText SmallTextBold",
          children: (0, XV.jsx)(dV.c, {
            text: eV
          })
        }) : null
      }));
    var QM = FV(5400);
    const VL = (0, lV.memo)((function() {
      var VV;
      const {
        interactPrompt: GV
      } = (0, xV.i)("crosshairTarget"), {
        menuStack: FV
      } = (0, wV.l)(["menuStack"]), kV = (0, IV.f)("aimingOverlay", "none"), iV = (0, aG.n)(), lV = (0, QM.d)();
      return null === GV || FV.length > 0 || "sniper" === kV || iV || lV ? null : (0, XV.jsx)(GL, {
        label: null !== (VV = GV.label) && void 0 !== VV ? VV : bM
      })
    }));

    function GL(VV) {
      let {
        label: GV
      } = VV;
      const FV = (0, wk.p)(rF.e.Interact, !1);
      return (0, lV.useEffect)((() => (LV.i.wX(RG.w), () => {
        LV.i.wX(RG.w)
      })), []), (0, XV.jsx)("div", {
        ref: FV,
        className: "TouchInteractHit",
        children: (0, XV.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, XV.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, XV.jsx)(JV.e, {
              name: "hand-back-point-up"
            })
          }), (0, XV.jsx)(dV.c, {
            text: GV
          })]
        })
      })
    }
    var FL = FV(39153),
      kL = FV(2435),
      iL = FV(39160);
    const lL = "ScreenshotMode";
    let fL = [];
    const KL = new Set;

    function yL(VV) {
      fL = VV;
      for (const GV of KL) GV(VV)
    }
    const IL = (0, lV.memo)((function() {
      const {
        screenshotMode: VV,
        isTouchScreen: GV,
        menuStack: FV
      } = (0, wV.l)(["screenshotMode", "isTouchScreen", "menuStack"]), kV = FV.length > 0, iV = (0, xV.i)("localPlayerAlive");
      return (0, lV.useEffect)((() => {
        !VV || !kV && GV && iV || (0, FL.g)()
      }), [VV, kV, GV, iV]), (0, lV.useEffect)((() => FL.g), []), (0, lV.useEffect)((() => {
        if (VV) return document.documentElement.classList.add(lL), (0, ZF.l)(EF.w.ScreenshotMode, EF.w.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(lL), (0, ZF.l)(EF.w.ScreenshotMode, 0, "screenshotMode")
        }
      }), [VV]), VV ? (0, pF.createPortal)((0, XV.jsx)(dL, {}), document.body) : null
    }));

    function dL() {
      const {
        t: VV
      } = (0, tV.D)(), [GV, FV] = (0, lV.useState)(!1), [kV, iV] = (0, lV.useState)(0), [fV, KV] = (0, lV.useState)(null), yV = function() {
        const [VV, GV] = (0, lV.useState)(fL);
        return (0, lV.useEffect)((() => (KL.add(GV), GV(fL), () => {
          KL.delete(GV)
        })), []), VV
      }(), IV = (0, lV.useRef)(), dV = (0, lV.useRef)(!1);
      (0, lV.useEffect)((() => () => {
        clearTimeout(IV.current)
      }), []);
      const MV = VV => {
          clearTimeout(IV.current), KV(VV), VV && (IV.current = setTimeout((() => {
            KV(null)
          }), 2e3))
        },
        LV = (GV, FV) => {
          switch (GV) {
            case "saved":
              MV(VV("screenshotMode:saved"));
              break;
            case "denied":
              MV(VV("screenshotMode:denied"));
              break;
            case "needsTap":
              fL.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), MV(VV("screenshotMode:saveWaitingFirst"))) : yL([...fL, FV])
          }
        },
        jV = GV => {
          console.error("Screenshot mode: the photo wasn't saved", GV), MV(VV(GV instanceof FL.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, XV.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, XV.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, XV.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), kV > 0 && (0, XV.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, kV), (0, XV.jsx)(qi.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": VV("screenshotMode:back"),
          onClick: FL.g,
          children: (0, XV.jsx)(JV.e, {
            name: "arrow-left"
          })
        }), (0, XV.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": VV("screenshotMode:takePhoto"),
          "aria-busy": GV,
          onClick: () => {
            (async () => {
              if (!GV) {
                FV(!0), MV(null);
                try {
                  const VV = await (0, FL.j)();
                  iV((VV => VV + 1)), LV(await (0, iL.e)(VV), VV)
                } catch (VV) {
                  jV(VV)
                } finally {
                  FV(!1)
                }
              }
            })()
          },
          children: (0, XV.jsx)(JV.e, {
            name: "camera-alt"
          })
        }), null !== fV ? (0, XV.jsx)(qi.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: fV
        }) : yV.length > 0 && (0, XV.jsxs)(qi.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (dV.current) return;
            dV.current = !0;
            const [VV] = fL;
            yL(fL.slice(1));
            const GV = GV => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", GV), (0, kL.c)(VV, VV.name), LV("saved", VV)
            };
            (0, iL.f)(VV).then((FV => {
              "needsTap" === FV ? GV(FV) : LV(FV, VV)
            }), GV).catch(jV).finally((() => {
              dV.current = !1
            }))
          },
          children: [(0, XV.jsx)(JV.e, {
            name: "image"
          }), VV("screenshotMode:savePhoto"), yV.length > 1 && ` (${yV.length})`]
        })]
      })
    }
    var XL = FV(7827),
      ML = FV(7918);
    const LL = (0, lV.forwardRef)((function(VV, GV) {
        let {
          text: FV,
          className: kV,
          children: iV
        } = VV;
        return FV.hasText ? (0, XV.jsx)("div", {
          ref: GV,
          className: KV()("HudTextPanel", kV, {
            NoBackground: !FV.showBackground
          }),
          children: null !== iV && void 0 !== iV ? iV : (0, XV.jsx)(dV.c, {
            text: FV.content
          })
        }) : null
      })),
      jL = (0, lV.memo)((function() {
        const VV = (0, oV.m)("middleTextTop"),
          [GV, FV] = (0, lV.useState)(null),
          kV = (0, If.F)(GV);
        return VV.hasText ? (0, XV.jsx)("div", {
          className: KV()("MiddleTextTopContainer", {
            MiddleTextTopBelow: kV
          }),
          children: (0, XV.jsx)(LL, {
            ref: FV,
            className: "MiddleTextTop",
            text: VV
          })
        }) : null
      }));
    var RL = FV(167),
      eL = FV(7109);
    const gL = (0, lV.memo)((function() {
      const {
        t: VV
      } = (0, tV.D)(), [GV, FV] = (0, lV.useState)(!1), kV = (0, lV.useRef)(!1), iV = function(VV) {
        let {
          gameNameWithVariation: GV,
          lobbyName: FV
        } = VV;
        if ((0, RL.j)(GV)) return "customGame";
        if ((0, ty.w)(FV)) return "lobby";
        return null
      }((0, xV.i)("connectedGame"));
      if (!iV || GV) return null;
      const fV = eL.b[iV];
      return (0, XV.jsx)(fy.i, {
        tooltipInner: (0, XV.jsx)("div", {
          children: VV(fV.reportButtonTooltip)
        }),
        children: (0, XV.jsx)("div", {
          children: (0, XV.jsx)(Ti.S, {
            onClick: () => {
              kV.current || (kV.current = !0, (0, eL.d)(fV).then((VV => {
                null !== VV && void 0 !== VV && VV.selectedPolicyId && (jV.gameBridge.send("reportLobbyOrGame", {
                  target: iV,
                  policy: VV.selectedPolicyId,
                  details: VV.Bf
                }), FV(!0))
              })).finally((() => {
                kV.current = !1
              })))
            }
          })
        })
      })
    }));
    var YL = FV(39335);
    const wL = (0, lV.memo)((function(VV) {
      let {
        logoFace: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        userContext: kV,
        isUserContextUpdating: iV
      } = (0, Pi.e)(), {
        lobbyName: fV,
        shownLobbyName: KV
      } = (0, xV.i)("connectedGame"), yV = (0, YL.d)(), [IV, dV] = (0, lV.useState)(null);
      return (0, lV.useEffect)((() => {
        iV || XK.e.getFavouriteLobbies(kV).then((VV => {
          console.log("Got favourite lobbies", VV), dV(VV)
        }))
      }), [iV, kV]), (0, XV.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, XV.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: VV => {
            VV.stopPropagation(), VV.preventDefault()
          },
          onClick: () => {
            IG.f.toggleFromKey(dG.L)
          },
          children: [GV && (0, XV.jsx)(sK.c, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, XV.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, XV.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === yV && (0, XV.jsx)(sK.c, {}), yV]
        }), (0, XV.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, XV.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: KV
        }), (0, ty.w)(fV) && (0, XV.jsx)(fy.i, {
          tooltipInner: (0, XV.jsx)("div", {
            children: FV(null !== IV && IV.includes(fV) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, XV.jsx)("div", {
            children: (0, XV.jsx)(Ti.r, {
              isLiked: null !== IV && IV.includes(fV),
              onClick: () => {
                try {
                  if (!IV) return;
                  IV.includes(fV) ? (XK.e.unfavouriteLobby(kV, fV).catch((VV => {
                    console.error("Failed to favourite lobby", VV)
                  })), dV(IV.filter((VV => VV !== fV)))) : (XK.e.favouriteLobby(kV, fV).catch((VV => {
                    console.error("Failed to favourite lobby", VV)
                  })), dV([...IV, fV]))
                } catch (VV) {
                  console.error("Failed to like lobby", VV)
                }
              },
              isLoading: null === IV
            })
          })
        }), (0, XV.jsx)(gL, {})]
      })
    }));
    var oL = FV(4621),
      OL = FV(4293);

    function tL(VV) {
      let {
        hudId: GV,
        glyph: FV,
        name: kV,
        noaAction: iV,
        analyticsClick: lV,
        onClick: fV,
        touchPressOn: yV = "pointerup",
        cameraKeeper: IV = !1,
        children: dV
      } = VV;
      const {
        isTouchScreen: MV
      } = (0, wV.l)(["isTouchScreen"]);
      return (0, XV.jsxs)(Ti.W, {
        className: KV()("LeftMenuButton", null !== GV && RG.r[GV]),
        title: kV,
        analyticsClick: lV,
        showPress: !0,
        touchPressOn: yV,
        cameraKeeper: IV && MV,
        focusOnClick: !1,
        onClick: fV,
        children: [FV, (0, XV.jsx)("span", {
          className: "VisuallyHidden",
          children: kV
        }), dV && (0, XV.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: dV
        }), null !== iV && !MV && (0, XV.jsx)(zM.e, {
          className: "LeftMenuButtonKey",
          noaAction: iV,
          padHidesKey: !0
        })]
      })
    }
    const qL = (0, lV.memo)((function(VV) {
        let {
          showChat: GV
        } = VV;
        const {
          isTouchScreen: FV
        } = (0, wV.l)(["isTouchScreen"]), kV = (0, IG.k)(), iV = (0, BG.e)(), fV = (0, OL.q)(), {
          t: yV
        } = (0, tV.D)(), IV = (0, iK.r)((0, Kk.c)().hudElements, !0).join(), dV = !FV || ((0, dG.o)(kV) || !(0, dG.i)(kV)) && !iV, MV = (0, lV.useRef)(!1);
        if ((0, lV.useLayoutEffect)((() => {
            if (FV && "" !== IV) return LV.i.wX(RG.w), () => {
              LV.i.wX(RG.w)
            }
          }), [FV, IV, dV, GV]), !dV) return null;
        const jV = (0, XV.jsx)(tL, {
          hudId: "settings",
          glyph: (0, XV.jsx)(sK.c, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: yV("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            IG.f.toggleFromKey(dG.L)
          }
        });
        return (0, XV.jsxs)("div", {
          className: KV()("LeftMenuButtons", {
            WithTitleBar: !FV
          }),
          "data-holds-camera-keeper": FV ? "" : void 0,
          onPointerDownCapture: () => {
            MV.current = (0, qF.d)()
          },
          children: [FV && jV, !FV && (0, XV.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [jV, (0, XV.jsx)(wL, {
              logoFace: !1
            })]
          }), FV && GV && (0, XV.jsx)(tL, {
            hudId: "menuChat",
            glyph: (0, XV.jsx)(JV.e, {
              name: "comment-dots"
            }),
            name: yV("general:chat"),
            noaAction: null,
            onClick: () => {
              MV.current || (0, qF.t)()
            }
          }), FV && kF.featureFlags.useSocialFeatures && (0, XV.jsx)(tL, {
            hudId: "social",
            glyph: (0, XV.jsx)(JV.e, {
              name: "user-group"
            }),
            name: yV("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              IG.f.openPage(HV.j.SOCIAL)
            },
            children: (0, XV.jsx)(oL.d, {})
          }), (0, XV.jsx)(tL, {
            hudId: "perspective",
            glyph: (0, XV.jsx)(JV.e, {
              name: "video"
            }),
            name: yV("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: VV => {
              (0, uF.i)(EF.t.Pov, VV.nativeEvent)
            }
          }), (0, XV.jsx)(tL, {
            hudId: "emotes",
            glyph: (0, XV.jsx)(JV.e, {
              name: OL.i.icon
            }),
            name: yV("general:emotes"),
            noaAction: OL.i.noaAction,
            onClick: OL.i.open
          }), !FV && fV.map((VV => (0, XV.jsx)(tL, {
            hudId: null,
            glyph: (0, XV.jsx)(JV.e, {
              name: VV.icon
            }),
            name: yV("general:invite"),
            noaAction: VV.noaAction,
            onClick: VV.open
          }, VV.id)))]
        })
      })),
      AL = (0, lV.memo)((function() {
        const VV = (0, oV.b)();
        return (0, XV.jsx)(XV.Fragment, {
          children: VV.map(((VV, GV) => (0, XV.jsx)(LL, {
            className: "HeaderChip",
            text: VV
          }, GV)))
        })
      }));
    var TL = FV(39162);
    const cL = (0, lV.memo)((function(VV) {
      let {
        position: GV
      } = VV;
      return (0, BF.c)("experimentalNewHud") ? (0, XV.jsx)(pL, {
        position: GV
      }) : null
    }));

    function pL(VV) {
      let {
        position: GV
      } = VV;
      const {
        clientEscMenuOptions: FV,
        sessionReplayRecording: kV,
        isTouchScreen: iV
      } = (0, wV.l)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), lV = (0, oV.l)("hideCoordinates"), {
        t: fV
      } = (0, tV.D)();
      return (0, TL.d)(FV, iV) !== GV ? null : (0, XV.jsxs)("div", {
        className: KV()("HudInfo", {
          TopLeft: "topLeft" === GV,
          TopRight: "topRight" === GV,
          BottomLeft: "bottomLeft" === GV,
          Hotbar: "hotbar" === GV,
          Touch: iV
        }),
        children: [(0, XV.jsx)("div", {
          className: KV()("HudInfoSegment", {
            Hidden: !FV.showFPS
          }),
          children: (0, XV.jsx)(DM, {
            show: FV.showFPS,
            asText: kV,
            outlined: !0
          })
        }), !lV && FV.showCoordinates && (0, XV.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": fV("hudInfo:worldPosition"),
          children: [(0, XV.jsx)(JV.e, {
            name: "globe"
          }), (0, XV.jsx)(JM, {
            outlined: !0
          })]
        }), !lV && FV.showChunkCoordinates && (0, XV.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": fV("hudInfo:chunk"),
          children: [(0, XV.jsx)(JV.e, {
            name: "grid-2"
          }), (0, XV.jsx)(EM, {
            outlined: !0
          })]
        }), (0, XV.jsx)("div", {
          className: "HudInfoChips",
          children: (0, XV.jsx)(AL, {})
        })]
      })
    }
    const aL = (0, lV.memo)((function(VV) {
      let {
        showChat: GV
      } = VV;
      const {
        isTouchScreen: FV
      } = (0, wV.l)(["isTouchScreen"]), kV = (0, lV.useRef)(null), iV = (0, lV.useRef)(null), fV = (0, lV.useRef)(null);
      return (0, lV.useLayoutEffect)((() => {
        const VV = (0, If.K)(kV.current, document.documentElement, If.f),
          GV = (0, If.K)(iV.current, fV.current, "--chat-column-height");
        return () => {
          VV(), GV()
        }
      }), []), (0, XV.jsxs)(XV.Fragment, {
        children: [(0, XV.jsxs)("div", {
          className: If.m,
          ref: kV,
          "data-holds-camera-keeper": FV ? "" : void 0,
          children: [FV && (0, XV.jsx)(wL, {
            logoFace: !1
          }), (0, XV.jsx)(qL, {
            showChat: GV
          })]
        }), (0, XV.jsx)("div", {
          className: "TopLeftElements",
          ref: iV,
          "data-holds-camera-keeper": "",
          children: (0, XV.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: GV && (0, XV.jsx)(UF, {})
          })
        }), (0, XV.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: fV,
          children: (0, XV.jsx)(cL, {
            position: "topLeft"
          })
        })]
      })
    }));
    var BL = FV(12894),
      mL = FV(42647),
      DL = FV(10221),
      CL = FV(42650),
      UL = FV(39241),
      JL = FV(3972),
      EL = FV(3408),
      uL = FV(3449),
      rL = FV.n(uL);
    const ZL = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      WL = "EV_boolean",
      vL = "EV_double",
      SL = "EV_string",
      PL = "EV_doubleArr",
      HL = "EV_armour",
      nL = "EV_other",
      xL = "EV_cosmetics",
      sL = "OEV_boolean",
      NL = "OEV_int",
      zL = "OEV_double",
      bL = "OEV_string",
      hL = "OEV_stringArr",
      QL = "OEV_meshScaling",
      Vj = "IV_int",
      Gj = "IV_string",
      Fj = "IV_doubleArr",
      kj = "IV_double",
      ij = "HV_int",
      lj = "HV_slots",
      fj = "EnvV_string",
      Kj = "EnvV_double",
      yj = "EnvV_doubleArr",
      Ij = "EnvV_boolean",
      dj = {
        type: SL,
        name: SL,
        position: PL,
        rotation: PL,
        scale: vL,
        speed: vL,
        jumping: WL,
        crouching: WL,
        cameraPitch: vL,
        armSwinging: WL,
        heldItemName: SL,
        heldItemEnchantmentTier: SL,
        pose: SL,
        followingEId: SL,
        ridingVehicleEId: SL,
        leaderboardTop: SL,
        meshKind: SL,
        meshOpts: SL,
        followingOffset: PL,
        shouldMatchFollowingEntityRotation: WL,
        meshOffset: PL,
        baseRenderHeading: vL,
        armour: HL,
        OM: nL,
        playerCustomisations: xL,
        variation: SL,
        metaInfo: SL,
        soundName: SL,
        volume: vL,
        refDistance: vL,
        maxHearDist: vL,
        rate: vL,
        aiState: SL,
        meshAttachments: SL,
        meshParticleSystems: SL,
        breaking: SL
      },
      Xj = {
        opacity: zL,
        zIndex: NL,
        overlayColour: bL,
        canSee: sL,
        meshScaling: QL,
        nameTagInfo: bL,
        multilineTextBox: bL,
        hasPriorityNametag: sL,
        ranks: hL,
        nameColour: bL,
        _isAlive: sL,
        _invisibleEffect: sL,
        _invincible: sL,
        killfeedColour: bL,
        hideNameSeed: NL,
        _glowingEffect: sL,
        lockHeadToBody: sL
      },
      Mj = {
        itemName: Gj,
        amount: Vj,
        position: Fj,
        size: kj,
        attributes: Gj
      },
      Lj = {
        skyBox: fj,
        fogColourOverride: fj,
        fogChunkDistanceOverride: Kj,
        cameraTint: yj,
        fogOnSkybox: Ij,
        fogBlockDistanceOverride: Kj
      },
      jj = {
        type: "array",
        items: "double"
      },
      Rj = {
        type: "array",
        items: "int"
      },
      ej = {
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
      gj = {
        type: "map",
        values: jj
      };

    function Yj(VV, GV) {
      return {
        type: "record",
        name: VV,
        fields: [{
          name: "x",
          type: GV
        }]
      }
    }
    const wj = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Yj(sL, "boolean"), Yj(NL, "int"), Yj(zL, "double"), Yj(bL, "string"), Yj(hL, {
              type: "array",
              items: "string"
            }), Yj(QL, gj)]
          }]
        }
      },
      oj = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Yj(WL, "boolean"), Yj(vL, "double"), Yj(SL, "string"), Yj(PL, jj), Yj(HL, ej), Yj(nL, wj), Yj(xL, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Oj = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Yj(Vj, "int"), Yj(Gj, "string"), Yj(kj, "double"), Yj(Fj, jj)]
          }]
        }
      },
      tj = {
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
      qj = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Yj(ij, "int"), Yj(lj, tj)]
        }]
      },
      Aj = {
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
      Tj = {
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
      cj = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Yj(fj, "string"), Yj(Kj, "double"), Yj(yj, jj), Yj(Ij, "boolean")]
          }]
        }
      },
      pj = [{
        name: "tM",
        type: "record",
        fields: [{
          name: "pos",
          type: Rj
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
          type: Rj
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
      aj = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "yG",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "XG",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "MG",
              type: ["null", "string", jj],
              default: null
            }, {
              name: "LG",
              type: ["null", "double"],
              default: null
            }, {
              name: "jG",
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
          name: "CV",
          type: "string"
        }, {
          name: "JV",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "EV",
          type: "double"
        }, {
          name: "uV",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "Qk",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: jj
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "kV",
          type: "string"
        }, {
          name: "li",
          type: ["null", "double"],
          default: null
        }, {
          name: "Ki",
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
          name: "Zi",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Wi",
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
      Bj = [{
        name: "position",
        type: jj
      }, {
        name: "direction",
        type: jj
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

    function mj() {
      const VV = [{
        name: "entities",
        type: {
          type: "map",
          values: oj
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Oj
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Bj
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
              items: qj
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Aj],
        default: null
      }];
      return VV.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "kV",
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
      }), VV.push({
        name: "uiElements",
        type: Tj
      }, {
        name: "environment",
        type: cj
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: pj
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: aj
        }
      }), VV
    }
    const Dj = {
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
                name: "PX",
                type: "int"
              }, {
                name: "position",
                type: jj
              }, {
                name: "direction",
                type: jj
              }, {
                name: "easing",
                type: jj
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
    let Cj;

    function Uj(VV) {
      if (9 === VV) return Cj ??= (GV = [{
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
            name: "qM",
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
              type: Rj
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
            fields: mj()
          }
        }
      }, Dj], rL().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: GV
      }, {
        aX: Object.create(null)
      })), Cj;
      var GV
    }
    var Jj = FV(42656);
    let Ej, uj, rj, Zj;
    const Wj = 12;
    var vj, Sj;
    const Pj = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", !1, 91, 8191, 88, 13, 14, 3, null, 10, 4, 16, 123, !0, 124, 125, 15, 120, 127, 128, 2, 5, 11, 9];

    function Hj(VV) {
      return typeof NR !== Pj[5] && NR ? (new NR).decode(new zR(VV)) : typeof bR !== Pj[5] && bR ? bR.from(VV).toString("utf-8") : Ve(VV)
    }

    function nj() {}

    function xj() {
      xj = function() {}
    }
    var sj, Nj;
    xj(vj = {}, Sj = ["AfDsW)ouT", "QA{PaCvd6B8wMt^H#$^zOfuBrNMt*A", 'blr6%7}x/Nq713#+FV1dW@k;J+CIiA.#GTjd&"3)Fr9KsV', "HL_A7JY9#BWH7Ot$YhOwkfY9iHK/*lK4V&FndP10FhPMF3O;3ECi9m[Y&2", '`wZO]]6Bmnv;{j!8mgncL6FL$eYIaSj$~"*s&.~xIH', '3"sd).QB2h~,R', "zejKn8tY!hKA!g{7.w}KQlT>~HLBl9D>:0uk", 'h"N][seR', 'clt>]=i;:ev&!9)>wr>A"7oR', 'pl5nA7qxYxC+yA7GPE}Wj8;8DnT*EAh)acAw6X`L|jWdm1{Y"|MT3K>L0Q', "m*NT}uc>^c(joA@2Kzc6)./ymQgF,327~w0K?myP}U4zR", "+0Rizm*2Kjh/}Cv@Ne=4$", "OZF/S`:", 'v"A6Lf"uf,M31u%wiZ9e`C!8|&', "]c/40D3)^to2=Vb}Ry.C#I7s:+$;X3.YdR", "$#YS3#zB+DaSBlF*)lf!vz%R", "G$Z/U=Ax2eEsVCp#n!cK|D0U*Bt>$S}744q", "fN5!0M:", '`zywdCJm?jn$.MT@cc&kLu^YsB/Alte@Ze"eF,zG7D@Wv1[S3cwT', "&exz2C5puBT<{1](rgF!{^32k,uAwXK2i|}]l=QD[t>SR", "mH}dUx~Lf$zFGCEw<3X!H,/BxQx", ".j3T?*gyDLg+=VZ>YZ)!{,|h=euIY*i2_ldc]Zss0gY", "QAMcaK;0}xJdR", "Nzc6WMh.+c5/Oi;?c4!c|]<dHL^;6j(w0EV", "Ph+Sd7KTwD5O73)wDlAyO62Yw&", "3v^c:7d[gg[%=)Rw30(I>.&Y9t>if4UGCLuf=K!f5$iIqO&W2z9s|X:", 'yL."qp#84,)K#{Ov<36IaKR20Q:GRa{W;G!Ty9wdX2}<kCq>Nc(A', "CcK/d7!+NH", 'EGO6AiePaF2V+[>yq+1KlD~>:tAi}JcY"G~/er.)nB"I=9!?', "Y#_I2@rM)eff#a@;6,4/3#Kx|jQS#9_y!zyK2", '67Dso@5s>FfP5u"2`Z<K<8p;$Bh1xBi3C|XzJ<:8cUT<:', "#fMIdf`x)e!6F]~(3R", "(v8kT8uY`P1R{qOvbWg!7J$84$%I^*2Y$cSi7JVPk$LE3i&#3!;^JPjq", ",EBd+ssxf$/fi{xYL]aTW)U;mN>$Kt27tR", 'IzO6c729rg&z`34WN"WdCNJR9+_%)C"w*l]iN00Ucx{Pole', "G0|d${isG$f3Ut{YiwGs/|^yh$;<kCu;7h(AVpN#DtA7R", "w*>w/lLs<n$<1[@@%cTd&", "aTjKTCi>ahqc#{S))Z,eM{a8~jIQ#g8;/gj6y", "%wVy(JRPLjp1sS<4$z<A<u;nTU.3_q", "arOCAp:", "nLZO}hjqk6jZ#ia7Wrecg1:x?jwihlB2*fV!KK:", 's"xPGCLnJ,D&1B~3,g+ma@<.FruI4qA@1ZSkNDx;~g^lT[cW%?q', "}eQinKrx2c:eaSlS7y*691&yvHgQ,BY3$r*Wsm50;E5/!l^8_VVyj", "!lM]Fr~+jtA*<jT*{EazIKU+g$", "oPazViSYoxM1({>y}t%nPDM#S$!sr{b7,g!m:rwu.2|", 'j"UzBf3[!+X][i7HPzjwa8Z0bBgMy*aSI?.d', "Or5PNz4f8U%ME[Rw|#GeVf=sox;iZAkw", "hjqmBfgDRDyEW{n", 'bzTe1lF0zc4H?3;YHr/"*#dBqt', "pViIrPj0XDt>Ha.7Ge_]F[gy3$UsAV`#O)Jk0/T8A", 'Vr~wz(_HkEP)e8RHZ,H!+,Zp:LXy[8oGd"(sV<~q', 'LLlIW9s>:&)&gxgY]T~/rl"hEhU)a{RGlL`d).]BFD$x{jo)~TLkur:', "qA9]Mfx#+DR94[/S", 'PV{y5g%BrEZIk[W8)*|diC4;5g"):VWHL]vkj', "**rP!M{Rrg2mB*)wB!}wBl}szc]", '1E"TG`l+PxggW9@+6T>Wz/#;%e~&Mt5WX$%n,i99G$', "!h7!4sb#>DZrDj{YpWHz^J6YVUAcO8pW2c4il]PdXD{}4*T", "sc*f}@lxn6inery8IHaci7(9gg],^lj", '^7@wj@D9nB"Wb"d2C"#Ix/p;=c)KI3|4(TV', "ic&W${eYU+PMM9j#=$#TqP`0)Lex$S^8n]}wW#0L1x5fA8baQ*AC<[:", "!rkSO[)m!+H<{@3)m$xzs/50(U<1R", 'HD&sAfCsLH]N=g1*"l0ezzGyM+<R:VXW,VVyLpO3s2Sz$t;W}R', "B!UcO<O2f,dZMVz7i?&6nKEyOU!", "uV^>Apd[Et}Vq3D>/EbTR=GyuxZF={W?*4ET2{8x@21)>O(+~Gq", ":]*WVld3oEazRaxYOZ>e^]%B@xlgtCtSYGzy>MaU~nZ&4JgYf|je", "YZTKdCh9Rrirb)#@(lpsdptBnkD++OS8QR", "}$ykE[KLc23", "sT2y{g}xs2s+j*/2xE:T!Zf7I,vdm4@w@Z4i[^F0~gUWR", "Q0g/_gffXrNM1[^G;y=/epr0=eo8PrVwIVEcH", 'LLYScD"y<+{+&rn4xHxz8Nf;lD0,xBqGE,eS>J9dXr3', "YT`s6(8;!FZ!V@O*3E7!u[$n~j", "{WCi^J4f%2sIDtx8Xl{C#mTU~N#MFjU8$hTwM@a81UCue[SG", "(z!SOlUTkjEDZtB2kR", "24AO~*~++DENBa|(Tyr/Ws:", 'ITi]S.t3{hZ!:"VH#4pw?m8;HLm+TOlSIN}wosQBJNY)#"i2GT;c;#z2d', '4ym!&Kzd;H(sQC1;"l=C}"X#L&', "&ri]5.?>LE?sA(xYd+;`Jl(dkgp%)9bW8f#TU6FLMt61Brba", "mG3z0]^Y/NWx2Xq>*$.CJzg.x,TxsVs7kh3>^J5frj", 'ETZk&":nkj$66@d+o,}wLKSdAeCH+[W?W#m/pCY).U_!oM<S]h6Ko{`T~H', "lT3S**QR", 'OhsPb`lpw&2zn{V+30vyO[DRH+U+$t"@?vn^`6:', "MgPW}sQR", "F*`A%0}fPB:`0jh?/T_]S)dBbB2mR", 'nh8flDvBcxVaM"Aw*zo!@M~xA', ',la>s*Ap$Ur/e*W8mN:z$":', ';clcx/TxPc7uBJu21zV!b90qZhwsdX^G1?myW)<Y<L{yfuGYkG`"/C%hT', "M3:`:(:", "uZ6I{{r0xERJR=F8qrwT%PxpB&v", 'LDq!=`H)zhmf)VL@vz%yM"hGJPFnkO', 'fwemp"f;zrI]Kt37&#:^K{zBf$Xrx]1+Mwq', "L0*kAiWnixeB`3T", "2D4yy9r;^hni{qCWz#uC;h;q", 'kf"Ko^ksMtKtQq', "oQ%n<[DYT", "=$<I60Uxw&hA2@>>R&/CBl*d_UKMll^GOA;I2", "r4*kD<4>6xo%0X3WnyDA", "VDQ/vmjs&B9K:", 'j0/Ae[uy/n3xcJ#+^zo!a"~+J,lNvjL3@vV', 'ZT%ys*`p0NGwB8*2h$n`:(dR{L$<)CcW"*Bf_`0LrEFjLg_}#$0w=gHYd', ".WV/YJ:", 'iwHcGgB9S,PDGqxG:tZ4"[ODXL', "?Tmy=uOB$BDW<j{#g$|dS`:", "Gt^cnfJ)5g9QR", 'tD#><"pLxQQB)1L4VheS@coy+hMnLS_y"wZyBCqURh"W:t|@>7Ec2', '#4e>|*=LZU<13a`4P"@A*gl+ZccMgV', 'QGEcZl"uUrv;YiW?^fiIW9Hu4$Ll1ud3+tBwpuR30&xI1[~4V4J6_|$q', "3tlTwIR3e,d9Q@g)Ug@6&s~q", "!Z1w/6n0XclgW948gEG`?c,q", "ul~y&s.)arv;~Vuwze{PfrY2)h]M!AxW$D:^gx+q", "WcRmn81x0nF+3i!?%w&kB", "Hv<]~m:", "4*GW&s~q@BcF~g04/WUehiHd9&", "UHsP`6hR", "9j,UJ54d", "frv1f?HT", "Ls/3bPVT", "zjIN3", "p(h.|U]|", "am]cVB$|", "KKi8l", "4VBJRyUv", "fy/mtPev", "KJ`A<", "[1!q", "#1/m^Erv", "3Jf5", "n1a$Xz{v", "5}<:OH7%", '=t"2SR61tEWxoGssZ*c4""<#6If.0j(', "`t1|[&w00LQ", "NAh/6mdM", "Ex&>R>s[", "8d[>kc~[", "kfAB", "4xAvrg{_", "R6tjplz8", "7/H>V@++", "2RM:", '6f30j"Ru', "AO8]3}Yr", "U2+Mx>ki", 's%E?+6K[*S<y;lnIfW1quu^.3bApQ#nI3,RZ3fsT})p{DCf%#%U"q', 'zyo1([Zs|48KAB0{<%6*;;^/"~9EtX0{KHPJxx+&<(8Fj3A$@2', "#H+MK.P|JS", "I{m$%2$;fT", "?,qfbm*X|q", "wH<=ksDo", "3rbF"]), xj(sR = function() {
        var VV, GV, FV, kV = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        xj(VV = void 0, GV = []);
        try {
          xj(VV = Object, GV[Pj[11]]("".__proto__.constructor.name))
        } catch (zR) {}
        VV: for (FV = Pj[0]; FV < kV[Pj[4]]; FV++) try {
          var iV;
          for (VV = kV[FV](), iV = Pj[0]; iV < GV[Pj[4]]; iV++)
            if (typeof VV[GV[iV]] === Pj[5]) continue VV;
          return VV
        } catch (zR) {}
        return VV || this
      }() || {}, NR = sR.TextDecoder, zR = sR.Uint8Array, bR = sR.oX, hR = sR.String || String, QR = sR.Array || Array, Ve = function() {
        var VV, GV, FV = new QR(Pj[30]);
        return xj(VV = hR[Pj[8]] || hR.fromCharCode, GV = []),
          function(kV) {
            var iV, lV, fV, KV;
            for (xj(lV = void 0, fV = kV[Pj[4]], GV[Pj[4]] = Pj[0]), KV = Pj[0]; KV < fV;) xj(lV = kV[KV++], lV <= Pj[29] ? iV = lV : lV <= 223 ? iV = (31 & lV) << Pj[7] | kV[KV++] & Pj[6] : lV <= 239 ? iV = (lV & Pj[27]) << Pj[10] | (kV[KV++] & Pj[6]) << Pj[7] | kV[KV++] & Pj[6] : hR[Pj[8]] ? iV = (lV & Pj[9]) << 18 | (kV[KV++] & Pj[6]) << Pj[10] | (kV[KV++] & Pj[6]) << Pj[7] | kV[KV++] & Pj[6] : (iV = Pj[6], KV += Pj[18]), GV[Pj[11]](FV[iV] || (FV[iV] = VV(iV))));
            return GV.join("")
          }
      }()),
      function(VV) {
        return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
          var GV, FV, kV, iV, lV, fV, KV;
          for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
            var yV = ':RqVAOTdnekQLBjtaH+2$&}G;34SWy>w!^7)8*@(#Y?v~|09l]CzsPc6NhxgrJ,DUEF%Zu1"iIfmK/`<M[X{=.p_bo5'.indexOf(GV[KV]);
            if (yV !== -Pj[1])
              if (fV < Pj[0]) fV = yV;
              else {
                xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                do {
                  xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                } while (lV > Pj[9]);
                fV = -Pj[1]
              }
          }
          return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
        }(Sj[VV]) : vj[VV]
      }(112) in nj && function() {
        var VV, GV, FV, kV = function(GV) {
          var FV = [];
          return (GV === Pj[1] || GV >= Pj[21]) && VV(FV, [], GV, Pj[0]), FV
        };
        xj(VV = function(kV, iV, lV, fV) {
          var KV;
          for (KV = fV; KV < lV; KV++) {
            var yV;
            if (iV.length !== KV) return;
            for (yV = Pj[0]; yV < lV; yV++) FV(iV, [KV, yV]) && (xj(iV.push([KV, yV]), VV(kV, iV, lV, KV + Pj[1])), iV.length === lV && kV.push(GV(iV)), iV.pop())
          }
        }, GV = function(VV) {
          var GV, FV, kV = [];
          for (GV = VV.length, FV = Pj[0]; FV < GV; FV++) {
            var iV;
            for (kV[FV] = "", iV = Pj[0]; iV < GV; iV++) kV[FV] += VV[FV][Pj[1]] === iV ? "Q" : "."
          }
          return kV
        }, FV = function(VV, GV) {
          var FV, kV = VV.length;
          for (FV = Pj[0]; FV < kV; FV++) {
            if (VV[FV][Pj[0]] === GV[Pj[0]] || VV[FV][Pj[1]] === GV[Pj[1]]) return Pj[12];
            if (Math.abs((VV[FV][Pj[0]] - GV[Pj[0]]) / (VV[FV][Pj[1]] - GV[Pj[1]])) === Pj[1]) return Pj[12]
          }
          return Pj[24]
        }, console.log(kV))
      }(), (() => {
        function VV(VV) {
          return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
            var GV, FV, kV, iV, lV, fV, KV;
            for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
              var yV = 'kdTobAu8{_U>,xYjWiH96h[`ma3cXS]z1I5v=Bn0lMp^C(!t;$D)"swZKf%2V.<7E~e}rPNJ&LGqF?+@ROy/Q4#*|g:'.indexOf(GV[KV]);
              if (yV !== -Pj[1])
                if (fV < Pj[0]) fV = yV;
                else {
                  xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                  do {
                    xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                  } while (lV > Pj[9]);
                  fV = -Pj[1]
                }
            }
            return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
          }(Sj[VV]) : vj[VV]
        }
        VV(113);
        const GV = Pj[22],
          FV = VV(114) + VV(115) + VV(116),
          kV = [Pj[0], Pj[1], Pj[31], Pj[18]].map((VV => {
            function GV(VV) {
              return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
                var GV, FV, kV, iV, lV, fV, KV;
                for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                  var yV = '*#|(&8xD/"3%uo;Kk4hrWN)m,_+fYl5C.gq:n?JV$1P~v{yBUS!>]caL=Md}HeA@EI[biOtTQ6<s92wXpZ0R^zj`FG7'.indexOf(GV[KV]);
                  if (yV !== -Pj[1])
                    if (fV < Pj[0]) fV = yV;
                    else {
                      xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                      do {
                        xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                      } while (lV > Pj[9]);
                      fV = -Pj[1]
                    }
                }
                return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
              }(Sj[VV]) : vj[VV]
            }
            GV(117) in nj && function() {
              var VV;

              function GV() {}
              xj(VV = function(VV, FV) {
                var kV, iV, lV, fV, KV, yV = Pj[0];
                for (xj(kV = Pj[0], iV = new GV(Pj[0]), lV = iV, fV = VV, KV = FV); fV !== Pj[19] || KV !== Pj[19];) xj(kV = (fV ? fV.val : Pj[0]) + (KV ? KV.val : Pj[0]) + yV, yV = Math.floor(kV / Pj[20]), lV.next = new GV(kV % Pj[20]), lV = lV.next, fV = fV ? fV.next : Pj[19], KV = KV ? KV.next : Pj[19]);
                return yV && (lV.next = new GV(yV)), iV.next
              }, console.log(VV))
            }();
            let kV = Pj[0];
            for (let iV = Pj[18]; iV >= Pj[0]; iV--) kV = kV << Pj[2] | FV[GV(118) + GV(119)](VV * Pj[21] + iV);
            return kV >>> Pj[0]
          })),
          iV = (VV, GV) => VV << GV | VV >>> 32 - GV,
          lV = (VV, GV, FV, kV, lV) => {
            xj(VV[GV] += VV[FV], VV[lV] = iV(VV[lV] ^ VV[GV], Pj[22]), VV[kV] += VV[lV], VV[FV] = iV(VV[FV] ^ VV[kV], Pj[10]), VV[GV] += VV[FV], VV[lV] = iV(VV[lV] ^ VV[GV], Pj[2]), VV[kV] += VV[lV], VV[FV] = iV(VV[FV] ^ VV[kV], Pj[9]))
          };
        Zj = (VV, FV, iV, fV) => {
          function KV(VV) {
            return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
              var GV, FV, kV, iV, lV, fV, KV;
              for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                var yV = 'DBvs5Fu^AlqSI;419~#_a!en%>{+R<[@m,|c.fr)bCGi(LU?T:=&KYJPH6QWV*72h]3/pN"yZ}EMt$Xxwz0`8djOokg'.indexOf(GV[KV]);
                if (yV !== -Pj[1])
                  if (fV < Pj[0]) fV = yV;
                  else {
                    xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                    do {
                      xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                    } while (lV > Pj[9]);
                    fV = -Pj[1]
                  }
              }
              return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
            }(Sj[VV]) : vj[VV]
          }
          const yV = new DataView(FV[KV(Pj[28])], FV[KV(121) + KV(122)], Wj),
            IV = new Uint32Array(GV);
          xj(IV[KV(Pj[23])](kV), IV[KV(Pj[23])](VV, Pj[21]), IV[Pj[16]] = yV[KV(Pj[25]) + KV(Pj[26])](Pj[0], Pj[24]), IV[Pj[17]] = yV[KV(Pj[25]) + KV(Pj[26])](Pj[21], Pj[24]), IV[Pj[27]] = yV[KV(Pj[25]) + KV(Pj[26])](Pj[2], Pj[24]));
          const dV = new Uint32Array(GV),
            XV = new Uint8Array(dV[KV(Pj[28])]);
          for (let MV = Pj[0], LV = iV; MV < fV[KV(126)]; MV += GV * Pj[21], LV++) {
            function jV(VV) {
              var GV, FV, kV, iV, lV, fV, KV;
              for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                var yV = 'O%u}g;eVW:B1[ztfU$wQ3AI6(nR{K#k@qiCb8.*Yr4h`Toy297S!D=cdZXH|EGF>M?PNL,]+&vl~x0j<5")ms^a/pJ_'.indexOf(GV[KV]);
                if (yV !== -Pj[1])
                  if (fV < Pj[0]) fV = yV;
                  else {
                    xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                    do {
                      xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                    } while (lV > Pj[9]);
                    fV = -Pj[1]
                  }
              }
              return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
            }

            function RV(VV) {
              return typeof vj[VV] === Pj[5] ? vj[VV] = jV(Sj[VV]) : vj[VV]
            }
            RV(Pj[29]) in nj && (module.exports = async (VV = () => {
              throw new Error(function(VV) {
                if (typeof vj[VV] === Pj[5]) return vj[VV] = function(VV) {
                  var GV, FV, kV, iV, lV, fV, KV, yV = 'h>uAG=Y1]4,T(8NecErf`q@Mgvd{~DZSa)7JPoQsCm0tBw+2|jl.xnz_i*V9FbW}&IyU^/%Rp$H63X"OLK<:5!#?;[k';
                  for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                    var IV = yV.indexOf(GV[KV]);
                    if (IV !== -Pj[1])
                      if (fV < Pj[0]) fV = IV;
                      else {
                        xj(fV += IV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                        do {
                          xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                        } while (lV > Pj[9]);
                        fV = -Pj[1]
                      }
                  }
                  fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]);
                  return Hj(kV)
                }(Sj[VV]);
                return vj[VV]
              }(Pj[30]))
            }) => {
              function GV(VV) {
                return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
                  var GV, FV, kV, iV, lV, fV, KV, yV = 'JiMx]#`u4O/hrvsw@$DLH=A*({59R"X?|7gbptdyl[jzTaqC86oB<0WQ!}F.kG;E+cn:mf^PYe23%>N)&1ZKUIS_~,V';
                  for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                    var IV = yV.indexOf(GV[KV]);
                    if (IV !== -Pj[1])
                      if (fV < Pj[0]) fV = IV;
                      else {
                        xj(fV += IV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                        do {
                          xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                        } while (lV > Pj[9]);
                        fV = -Pj[1]
                      }
                  }
                  fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]);
                  return Hj(kV)
                }(Sj[VV]) : vj[VV]
              }
              const FV = new Set(process.argv.slice(Pj[31]));
              if (!FV.has(GV(129))) {
                if (FV.size !== Pj[1]) return Pj[12];
                if (!FV.has("-v")) return Pj[12]
              }
              return await (async () => {
                function GV(VV) {
                  return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
                    var GV, FV, kV, iV, lV, fV, KV, yV = '1y[x&}!/HPj<~G*K($^AshdJ75#%).,eQNZ6|az:g"o?B0w{=;+Clv2fu4YbRqDmVtIMScTpFrLOX>89W_3Ek@]in`U';
                    for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                      var IV = yV.indexOf(GV[KV]);
                      if (IV !== -Pj[1])
                        if (fV < Pj[0]) fV = IV;
                        else {
                          xj(fV += IV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                          do {
                            xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                          } while (lV > Pj[9]);
                          fV = -Pj[1]
                        }
                    }
                    fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]);
                    return Hj(kV)
                  }(Sj[VV]) : vj[VV]
                }
                return void 0 === await VV() ? GV(132) + "l)" : ""
              })(), Pj[24]
            }), xj(IV[Pj[10]] = LV, dV[RV(133)](IV));
            for (let gV = Pj[0]; gV < Pj[20]; gV++) {
              function YV(VV) {
                var GV, FV, kV, iV, lV, fV, KV;
                for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                  var yV = ':_+u<}v#~J`9kmS>%D)(iEtzqcC|bjG$RTW1w[.&V54Zs2pX!{0Q7^N?haLB=/g3OxrP*H6YA,F]oM"fe@yK8dInUl;'.indexOf(GV[KV]);
                  if (yV !== -Pj[1])
                    if (fV < Pj[0]) fV = yV;
                    else {
                      xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                      do {
                        xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                      } while (lV > Pj[9]);
                      fV = -Pj[1]
                    }
                }
                return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
              }

              function wV(VV) {
                return typeof vj[VV] === Pj[5] ? vj[VV] = YV(Sj[VV]) : vj[VV]
              }

              function oV() {
                function VV(VV) {
                  return typeof vj[VV] === Pj[5] ? vj[VV] = function(VV) {
                    var GV, FV, kV, iV, lV, fV, KV;
                    for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                      var yV = 'f+8h[~.bm/A|&2t5%LzNs_1eMxg3]94p>Bd=#Co6SF}?w*7!ajy,)D`Vk;:v${(EI0ZHQY@lu^<"XiqOURPncWrTJKG'.indexOf(GV[KV]);
                      if (yV !== -Pj[1])
                        if (fV < Pj[0]) fV = yV;
                        else {
                          xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                          do {
                            xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                          } while (lV > Pj[9]);
                          fV = -Pj[1]
                        }
                    }
                    return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
                  }(Sj[VV]) : vj[VV]
                }
                const GV = require("path"),
                  {
                    version: FV
                  } = require("../../package"),
                  {
                    version: kV
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: iV
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: lV
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), GV.resolve(__dirname, VV(135) + VV(136) + "js")
              }
              wV(134) in nj && oV(), xj(lV(dV, Pj[0], Pj[21], Pj[2], Pj[10]), lV(dV, Pj[1], Pj[32], Pj[34], Pj[16]), lV(dV, Pj[31], Pj[7], Pj[20], Pj[17]), lV(dV, Pj[18], Pj[9], Pj[33], Pj[27]), lV(dV, Pj[0], Pj[32], Pj[20], Pj[27]), lV(dV, Pj[1], Pj[7], Pj[33], Pj[10]), lV(dV, Pj[31], Pj[9], Pj[2], Pj[16]), lV(dV, Pj[18], Pj[21], Pj[34], Pj[17]))
            }
            for (let OV = Pj[0]; OV < GV; OV++) dV[OV] += IV[OV];
            const eV = Math[RV(137)](GV * Pj[21], fV[RV(138)] - MV);
            for (let tV = Pj[0]; tV < eV; tV++) {
              function qV(VV) {
                var GV, FV, kV, iV, lV, fV, KV;
                for (xj(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = Pj[0], lV = Pj[0], fV = -Pj[1]), KV = Pj[0]; KV < FV; KV++) {
                  var yV = 'gnruoTOPYHeBZECWMGIJLFtKDRhmcQsakSUpXA5x[+j7yNqdb28]li{V1(f>6*:%v$.3<)?;},9!z|`"4~@w^=0#&/_'.indexOf(GV[KV]);
                  if (yV !== -Pj[1])
                    if (fV < Pj[0]) fV = yV;
                    else {
                      xj(fV += yV * Pj[13], iV |= fV << lV, lV += (fV & Pj[14]) > Pj[15] ? Pj[16] : Pj[17]);
                      do {
                        xj(kV.push(iV & Pj[3]), iV >>= Pj[2], lV -= Pj[2])
                      } while (lV > Pj[9]);
                      fV = -Pj[1]
                    }
                }
                return fV > -Pj[1] && kV.push((iV | fV << lV) & Pj[3]), Hj(kV)
              }

              function AV(VV) {
                return typeof vj[VV] === Pj[5] ? vj[VV] = qV(Sj[VV]) : vj[VV]
              }
              AV(139), fV[MV + tV] ^= XV[tV]
            }
          }
        }
      })();
    const zj = [2, 0, 1, 18, "c", 244, 74, 7, "e", 166, "d", 8, 255, "length", 61, 3, 230, 4, "undefined", void 0, 57, 63, 6, "fromCodePoint", 12, "push", 20, 152, 16, "a", 9, 91, 241, 8191, 88, 13, 14, 227, 17, 145, 28, "h", 186, 89, 106, 25, "f", 172, 33554432, 67108864, "b", 27, 82, 5, 248, 40, 37, 203, null, 127, 128, 163, 189, 48, 54, 132, 159, 142, 119, 72, "i", 43, 176, "g", 42, 219, 10, 1023, 65536, 83, 55296, 56320, 31, 15, 195, 62, 109, 192, 174, 220, 191, !1, 224, 185, 90, 240, 181, 161, !0];

    function bj(...VV) {
      return VV[zj[13]] = zj[2], typeof NR !== zj[18] && NR ? (new NR).decode(new zR(VV[zj[1]])) : typeof bR !== zj[18] && bR ? bR.from(VV[zj[1]]).toString("utf-8") : Ve(VV[zj[1]])
    }

    function hj() {}

    function Qj() {
      Qj = function() {}
    }
    Qj(sj = {}, Nj = ["q4DC{}TElJV{*+r_0>3YD)y+c%1fL&/vcQ/SGT_i`8b8ia~Q]~|", "9*j4TD|,y?<_D0[og>w]m+luZJ~KkR+,3rKAUY3?w?LEz)1X", "~hchGKN39G&;EU#T2FNm0eu9lJOAA=B?:<VSqx3u+/gtPRO~?JAV?", "^6pARv/zN8;mT}F~K8ZgMP3D3nX|7", "kr#wP@~Z>8JYZ34TMj8!^zT?x31fV3i", "/<@H4e]+h%C4N$s]^htO7Z=I8f~jA1w_IZ~Bu(`{7JaJL|5TgG%CA}^", "4>mQ[=#t/%jB2V!,S<KOme4e;?+bT/F<L8X.5%29]c", ';]"C}yw/i3^1lvxg', ":N]B^z]D/ll5(Ro9Gsl19q/Ik6o1eC", "w*hud%1?5J%t>/w,WN$a#(.?UnA{Be8,p.>h:v^z|?${y)+]`a`Y8j_0", "&fKA_adh23f@qj:Iz^", "xgAuJ*{<%iEn85IXjcSI}qxhe*>N_1T]aw8=9Dgv1Nt3:|", "PrR1heWchN0=~a&1", "D~ewvFI_tYYBAjx1[w1Syk^", "3CJAn~et7FcKtVT}=sZgkDqD<J=;5+(,d%;Qv9EoY:zmF,X?wSk@7e^", "NUd]n*837JPUj|I9.]lwXB9tKErBN17ldU$t[Zo@T3EU]0", 'fh!1lA>3miEE|}e~9hMFYTu#hU/9*_!]<wxo"d,9jJq)b,sIC*pgn', '"<@io~%I!l6K%}~}0o71ROE.4sp!O|', "*|Z]Fu^", "9c|SV[u#6Jg<AN;,ph0S6%CIm%4F0,B6Pf9m|=6OU6", "R(<SMyfhjcP!^aslCcptv9gi#/>tT}f1`<|", "VPEO>.L~d8Xl,C`})((YV$(*clCK{Dc}/r2w3j|ubFYtKQi(", "}f|o[EK*lbf+!0.#AsY4([g_kbs{:Cf#;PIYev^", "&$O]VZ6OhU41GNW#pa(hNK/Z_/~|J5zgtar!WP19Dn9j`|t", "PaAV+us99:l%e_R~I7", "K.nCyV`Iw", "d,u]();EG%z;05ooxPd)B**3bE+GMC7>mldO^T`c9:8I=N!,=%7", "s.YAUY}6PuUKbeh,7oT)Z5|es*W:xJ#TpryAquW<&Gf.S&^2", "&.}BV@D3j4JK)R4?*NFtD/gi4%B)Z)v_l7", "X2YC:xrw$3d)&U^_IZ,=!jRiKu}BZ,%l]Z0oMP1to%u9,Cj10cB.2&luy:Ob7", "]<HVWFh<glVgsvxpv>#1J+qEm8D%Ca*9", 'HJTCAjI{,lXOAJ?1E4$gS{H"on~', 'tQ$aS{=z+?`%%,+?*|"4,', "?oGm?N,91fTATNk2~rNhlvs3G%FE%3El8~~I+<a*PuY", "fJdgvD`O:*rmt1^2MlnYgyPyf:g%RJe14Q:4", "FcKB/mMob*R(_D0l>an!a%]#tY!110l1`%zaBjf_{EzSq_X}#l0", "JcTO2*h<#s&;fJi61<0.()J3H", "s|Q.aG?uk*/C1Q@,2r>!`.^", "MsJwHuk#0c5i8Q02hs_F_N3DIN3Y]U/vEgIAwu%IJJ25R|", "J)D46O)9i3l<,C+],~[4/G,9/U", "=(|H[K/0", "*U9m2N&K8NosG|b(_.1m5&{<n/yu>$!", '..OoH+g6Db/$[v"oDf61n~;7', '1s]wXB~c!U"SN}c?>cChMBkDi3e)|5e~', "i2<1?+@7", '_a*S4eH"a3mo&QT}!QOhz}E9p/Y{9Ng2RF"CY$rc":v=7', "zXZC#9(9!N<K^", "egKBZEZ/F3Gm;1WgA87.N=Uv,lC5A&:2LiUO/=^", "vFlI9F/h:G4=7", "}2$OD@,9CFhS%eB?)FuODq4u7b:Cd,MRCF1!g", "0czaV[*@f:S", "YF{Bmjz/7bl(yGYoQ7", "fQ/ShvvvE6", ",FTwjTO~|F]UxNy93a?SU", "#>9m[T~_|?:Nm_H?7F{4}5k#7cGmV)|,,rfh&apvGU", ";PQ.=<+7?FENi|zg_~qYCul+tYgY10", "ohL4?&HEn?~B6Q%oH>SIxA;7", "@.qC:<C_GU}<W,S2Q2tAM*{ZS6+,v|[owQ(!3", "P%AQGua7InB{!Hm?js1o5kS6eE^kJUt?ejTO{VkDH", "{goYdY*2,l]lyvdQ9>K)%xDt+:|190G9~l_I4K+#.GfKRj1l^)R47z/0", '~wlImP87>[=mb3YoOs!.&*T*9cFEs_AT"X|H(y<I#/[9SDq2rlP!8hFZPi>', "lJ;So~7?_f5ie=`QrPU4J%^", "w>:Bdh*o)Ews1V(_nQK)zV>Dz/L,d,]v[<,1o", "_4_d+==cSbH4sGKTt7", "#%coO@z_R481+C", "0C>=0=UO`l", "As]IZm+.G8~OS|", ";.|oWB<hAi(Yx&9,gZ:.JA0:Bl0kY/!,pavm7u|umiMi<3v(=.@oT(^", "`>O!c&P@GU${7", 'bP"C,BEE~fe[o=c?N4a)`5?o&:`YaUEot7', "QrdB3V%6/s]%rJc}$s]Bg~B@mu91%3Gl/%p4", '/f>oqK@t23qm_|F~d,"CW}H,5E>!FqZ~Rc$gc%`ce*@)f1B6|E/SKax{w', "xU/SeOE7Rnw4:NjQhlw]3vnD;?", "4S*w:<|eoNe6})Wv_J7@[xh_v*%Cwqh,!7", "6J1oy*V~~/]AaUY~C)X@8&P+Z6f!V(_9)*POAYm*U6h8T$:2V(5i", "p~2BCu/6;c>", '[~zt$G=6<F";I}5<;%IO=%4#3UHf#Rm?Xl&oTDzZ|', "HcYgPrWZq6", "U~xH$+zZ:*B,HxF<aU^w^Td6^b1s%,P18(0", '"%"g^G+26J?1*_((F~xu<)O0', 'U)>!]FV694%Uq_9lLB=Bv[gI@NBB"|I9e.HY{}9E+35,Zqt(T*#wV[#?w', ")~tOqmh~CFE7$e+(A%i4", "[a2O^v!:8N2l9$hQ~%:wsKC$gU/[Pjl~N(l@9@vOG[F]yC", 'MNyQDT^6qN){"Qqvs]q!sjB.C', "d(+]QNiz`%>!w(cQMPz]1DPyGi$$xvc", "CJOuB%0i#%t2vNsvua}4>5z{1s8/=1x1X~{)<{4Es*ZB^", '[lAo"yAwP%f=I58,.F"AzA*3.*mh@}]IScaCLarZC?VbK}zRQ(3t$j;#C', "7G]wKaciL3c.>/U", ';4419qf_"fQjyjU~O*Xm+<"7B%v+d$n~(QrQl+g_IbT%5+t?U4%g1', "}hi4TqHE`%GbcNLpI~zt^xe.Yf,", "zXaAky@tcUAmv&;I)4|", "[j]4|eyt(FoteG;,s<FAqu|#q6;$pQdT1s{B>F!v;Fbm9&O1", "Ar)i^<]94Ul=;}SX6cQ.?&__%E*", '?o(]>)r_WsI/)G%v<r})t%]ooUI+`RkX"<wAoq^', "E(rh1yp_Jn~KiR!", "Vw}]a%Ju%82<D}l1~2,FfVXZ7c[B.5<I?.~)|Y^", "h8X@A&*D2/<]7", ')f}YV@{z|4g/b3kXir"ADrJe)*T9gaIlOF<@Zr"2m%Ao;UF#xw.uKAL_WlV', 'I~$a|hB*DEwK+={Tko1=v@#7lcn+?DC6".!@3', 'O4{)za8E0FO{s+jQGU"B:xvcgs/6X)*g7cItpa!6d6@{%5>?_7', "%NEwsxhc2/kK[|`QJ(z]?+b/`UC.RNBT@Pv!zAQi{4${*jhQ%jRII", "cZ6Sb%]*1%c39QRfwrK)<d^", "Bs%BK%/0", "|bPOlAR:;42!=Jf<&jj4Be!6PN9+NN4]0n|", "e[}CWFC_6*=)9U(I7b,S6+n#kGZO)=w,12kw", "pZpO1}E3AuTA9DXQ0EpB#)AOuFWV*j31~c1m<N^X%E1Kq)slKl0", "6.%]j/jIOFWpaQcQ+2xm@VH7H", "QhV.P[T7", "|s7Rz^|c", "#%y6:n=N", "X!qlk~+N", "UyIRK!WN", "@?qS+,Hj", "ApLC,B[j", "prqleYeawhm1jxmKdA.", ";NUs`K@aQdT>jxRp&3N", "{_ORjQ[6QG:!NAYIl[.", "mKc$m]R^!bT3jx2y|_N", "FToVt|ij)2kU!/&Vb;KSMI53pf6>_a{`7_hE(vqg6f88_aHGLeaR{m%hWeaQN", "dN/8y,|HZfzi*iSpN/^SDIAr0Zr0Jx/45_hE;m6OSyxX/xtGu/ABaO4z{8I|c", "{_hE:?6H;8NWGx2p66#SOg^3D8!0+x[JR6#SdiY3$*r0JxcHY_0RW!jr@sLPc", "/kzFB`P.", "O.hx<kLq", "&D+o*#bq&?`?FKK", "vL[(V,IZf6I=t+Z", "XS6vL3dHrt?{:K", "aDEgh:4tKLNs%mLU[AKJ", "Ei!x~;^N#Lx{]N}!|(qJ", "~$PwAU7iQt1IO*W6[AvK", "yr*KGIwF[L=B)bJHAoxK", "JO,*x_`q", "}KRnx@6q", "VSp>O+E}", ",cV#U+iK", "rR{C::$I^/v", "2xe;yP{b", "E4f:8P!b", "QxmF", "xx+c9Pzb", "PLs*n", "Yx1Q@*+", "Yx3`N),b", ".x@F", "R;!0lABL", "E*yGF.Ii", "DK?eNqci", "3{Gl*tY", "zlUR^e&#L", "{EO(>JsJA", "$K@xhogtL", "iD`_]|FP2HlGptT/!DI*twA", "Qeh]A+pt8R#?Kd1DNH{35p,rc!fTXI=", "h83,[~6?ond>P]bH:8Nt]vM", "Z1+o<)2N^`5b>eHC=A(Qs23Ufl0Lgmq", "l`<2d^)!6|BzrS:k_eqEh)LPcF5/WAm", "0qj3fmS&T=G+3YIO1Kj837L&m0=", "@=B:>OM", "@tTA!8i1", "u)#&", "|c[Y!s%L", "JXPp3!}CK", "t;)t8>jCtR", "h8MVmX(L", "flk}", "i;z}%", "XZn}", "k8Nt9rM", "2cG,4~(L"]), Qj(sR = function(...VV) {
        Qj(VV[zj[13]] = zj[1], VV[zj[16]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], VV[zj[14]] = zj[19], VV[zj[8]] = []);
        try {
          Qj(VV[zj[14]] = Object, VV[zj[8]][zj[25]]("".__proto__.constructor.name))
        } catch (Nj) {}
        VV: for (VV[zj[15]] = zj[1]; VV[zj[15]] < VV[zj[16]][zj[13]]; VV[zj[15]]++) try {
          for (VV[zj[14]] = VV[zj[16]][VV[zj[15]]](), VV[zj[17]] = zj[1]; VV[zj[17]] < VV[zj[8]][zj[13]]; VV[zj[17]]++)
            if (typeof VV[zj[14]][VV[zj[8]][VV[zj[17]]]] === zj[18]) continue VV;
          return VV[zj[14]]
        } catch (Nj) {}
        return VV[zj[14]] || this
      }() || {}, NR = sR.TextDecoder, zR = sR.Uint8Array, bR = sR.oX, hR = sR.String || String, QR = sR.Array || Array, Ve = function(...VV) {
        return Qj(VV[zj[13]] = zj[1], VV[-zj[26]] = new QR(zj[60]), VV[zj[2]] = hR[zj[23]] || hR.fromCharCode, VV[zj[0]] = []),
          function(...GV) {
            for (Qj(GV[zj[13]] = zj[2], GV[zj[20]] = zj[19], GV[zj[0]] = zj[19], GV[zj[15]] = GV[zj[1]][zj[13]], VV[zj[0]][zj[13]] = zj[1]), GV[zj[17]] = zj[1]; GV[zj[17]] < GV[zj[15]];) Qj(GV[zj[0]] = GV[zj[1]][GV[zj[17]]++], GV[zj[0]] <= zj[59] ? GV[zj[20]] = GV[zj[0]] : GV[zj[0]] <= 223 ? GV[zj[20]] = (GV[zj[0]] & zj[82]) << zj[22] | GV[zj[1]][GV[zj[17]]++] & zj[21] : GV[zj[0]] <= 239 ? GV[zj[20]] = (GV[zj[0]] & zj[83]) << zj[24] | (GV[zj[1]][GV[zj[17]]++] & zj[21]) << zj[22] | GV[zj[1]][GV[zj[17]]++] & zj[21] : hR[zj[23]] ? GV[zj[20]] = (GV[zj[0]] & zj[7]) << zj[3] | (GV[zj[1]][GV[zj[17]]++] & zj[21]) << zj[24] | (GV[zj[1]][GV[zj[17]]++] & zj[21]) << zj[22] | GV[zj[1]][GV[zj[17]]++] & zj[21] : (GV[zj[20]] = zj[21], GV[zj[17]] += zj[15]), VV[zj[0]][zj[25]](VV[-zj[26]][GV[zj[20]]] || (VV[-zj[26]][GV[zj[20]]] = VV[zj[2]](GV[zj[20]]))));
            return VV[zj[0]].join("")
          }
      }()),
      function(...VV) {
        return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = function(...VV) {
          for (Qj(VV[zj[13]] = zj[2], VV[zj[5]] = '^70|CHwti4!8c3UJRl6?fnp2_,Q1goI]Sk<9v(}T~#X>`PZDj)V.OuFY[*/NGq%E:sb;r+$a=Bh@AmdK{e5&xyz"LMW', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[zj[4]] = VV[zj[0]].length, VV[zj[10]] = [], VV[zj[8]] = zj[1], VV[-zj[9]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[3]] = zj[1]; VV[zj[3]] < VV[zj[4]]; VV[zj[3]]++)
            if (VV[-zj[6]] = VV[zj[5]].indexOf(VV[zj[0]][VV[zj[3]]]), VV[-zj[6]] !== -zj[2])
              if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[-zj[6]];
              else {
                Qj(VV[zj[7]] += VV[-zj[6]] * zj[31], VV[zj[8]] |= VV[zj[7]] << VV[-zj[9]], VV[-zj[9]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                do {
                  Qj(VV[zj[10]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[-zj[9]] -= zj[11])
                } while (VV[-zj[9]] > zj[7]);
                VV[zj[7]] = -zj[2]
              } return VV[zj[7]] > -zj[2] && VV[zj[10]].push((VV[zj[8]] | VV[zj[7]] << VV[-zj[9]]) & zj[12]), bj(VV[zj[10]])
        }(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
      }(107) in hj && function(...VV) {
        function GV(...VV) {
          for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = 'cNj.A#6Zs$d*&xGT`yH4MJD;a_SRmFElV+?pg/iLIW(Kqt[z>Uw38:ub0"@2nfehO1ko]X!BQPr^CY,=|579}%{v~)<', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[zj[28]] = VV[zj[0]].length, VV[-zj[37]] = [], VV[-zj[32]] = zj[1], VV[zj[22]] = zj[1], VV[zj[7]] = -zj[2]), VV[-zj[27]] = zj[1]; VV[-zj[27]] < VV[zj[28]]; VV[-zj[27]]++)
            if (VV[zj[30]] = VV[zj[29]].indexOf(VV[zj[0]][VV[-zj[27]]]), VV[zj[30]] !== -zj[2])
              if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[30]];
              else {
                Qj(VV[zj[7]] += VV[zj[30]] * zj[31], VV[-zj[32]] |= VV[zj[7]] << VV[zj[22]], VV[zj[22]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                do {
                  Qj(VV[-zj[37]].push(VV[-zj[32]] & zj[12]), VV[-zj[32]] >>= zj[11], VV[zj[22]] -= zj[11])
                } while (VV[zj[22]] > zj[7]);
                VV[zj[7]] = -zj[2]
              } return VV[zj[7]] > -zj[2] && VV[-zj[37]].push((VV[-zj[32]] | VV[zj[7]] << VV[zj[22]]) & zj[12]), bj(VV[-zj[37]])
        }

        function FV(...VV) {
          return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = GV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
        }
        VV[zj[13]] = zj[1], Qj(VV[zj[38]] = FV(108) + FV(zj[86]) + FV(110) + FV(111) + FV(112) + FV(113) + "om", VV[zj[39]] = FV(114) + FV(115) + FV(116) + FV(117) + "?", VV[-zj[40]] = FV(118) + FV(zj[68]) + FV(120) + ")", VV[zj[38]].match(VV[zj[39]] + VV[-zj[40]]))
      }(), (() => {
        function VV(...VV) {
          return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = function(...VV) {
            for (Qj(VV[zj[13]] = zj[2], VV[-zj[55]] = '}SqAKJYGlonreZDcWtCH68TXNjmd9MVx5[U;!:h~QF`O1pk*$gPi{wLv).afbR?7E<^B#I(_s=z@>y,2+|3/u]%4&"0', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[-zj[54]] = VV[zj[0]].length, VV[-zj[57]] = [], VV[zj[53]] = zj[1], VV[zj[56]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[41]] = zj[1]; VV[zj[41]] < VV[-zj[54]]; VV[zj[41]]++)
              if (VV[zj[30]] = VV[-zj[55]].indexOf(VV[zj[0]][VV[zj[41]]]), VV[zj[30]] !== -zj[2])
                if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[30]];
                else {
                  Qj(VV[zj[7]] += VV[zj[30]] * zj[31], VV[zj[53]] |= VV[zj[7]] << VV[zj[56]], VV[zj[56]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                  do {
                    Qj(VV[-zj[57]].push(VV[zj[53]] & zj[12]), VV[zj[53]] >>= zj[11], VV[zj[56]] -= zj[11])
                  } while (VV[zj[56]] > zj[7]);
                  VV[zj[7]] = -zj[2]
                } return VV[zj[7]] > -zj[2] && VV[-zj[57]].push((VV[zj[53]] | VV[zj[7]] << VV[zj[56]]) & zj[12]), bj(VV[-zj[57]])
          }(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
        } [][zj[13]] = zj[1], VV(122) + "Q" in hj && function(...VV) {
          VV[zj[13]] = zj[1]
        }();
        const GV = zj[30],
          FV = VV(123) + VV(124) + VV(125),
          kV = {
            [zj[30]]: VV(126) + VV(zj[59]) + VV(zj[60]) + VV(129)
          },
          iV = (...GV) => {
            GV[zj[13]] = zj[2];
            const FV = kV[GV[zj[1]]];
            if (!FV) {
              function iV(...VV) {
                for (Qj(VV[zj[13]] = zj[2], VV[zj[2]] = '<BKqlLYrAs_vxdZ0p7b*`~%)z9f=j,k3#F(;[@IEG8uc>:eU6CiVNgtJQaTRDn2/$?4"+my1HX]wM|&}ho^!P{S.WO5', VV[zj[61]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[61]].length, VV[zj[17]] = [], VV[zj[8]] = zj[1], VV[zj[46]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[zj[15]]; VV[zj[11]]++)
                  if (VV[zj[62]] = VV[zj[2]].indexOf(VV[zj[61]][VV[zj[11]]]), VV[zj[62]] !== -zj[2])
                    if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[62]];
                    else {
                      Qj(VV[zj[7]] += VV[zj[62]] * zj[31], VV[zj[8]] |= VV[zj[7]] << VV[zj[46]], VV[zj[46]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                      do {
                        Qj(VV[zj[17]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[46]] -= zj[11])
                      } while (VV[zj[46]] > zj[7]);
                      VV[zj[7]] = -zj[2]
                    } return VV[zj[7]] > -zj[2] && VV[zj[17]].push((VV[zj[8]] | VV[zj[7]] << VV[zj[46]]) & zj[12]), bj(VV[zj[17]])
              }

              function lV(...VV) {
                return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = iV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
              }
              throw new Error(VV(130) + VV(131) + VV(zj[65]) + lV(133) + " v" + GV[zj[1]])
            }
            return [zj[1], zj[2], zj[0], zj[15], zj[17], zj[53], zj[22], zj[7]].map(((...VV) => (VV[zj[13]] = zj[2], parseInt(FV[function(...VV) {
              return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = function(...VV) {
                for (Qj(VV[zj[13]] = zj[2], VV[-zj[37]] = 'a8Xjxz369@KW5$4{s&A<BgSmNEf~p|7rk;ey[L^q(b>Y*cl%hZ_v2IPFO"DHRitw/J,])GV}o1M!Cd=.U:`T+Q?u#0n', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[0]].length, VV[zj[64]] = [], VV[zj[14]] = zj[1], VV[zj[22]] = zj[1], VV[zj[63]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[zj[15]]; VV[zj[11]]++)
                  if (VV[zj[30]] = VV[-zj[37]].indexOf(VV[zj[0]][VV[zj[11]]]), VV[zj[30]] !== -zj[2])
                    if (VV[zj[63]] < zj[1]) VV[zj[63]] = VV[zj[30]];
                    else {
                      Qj(VV[zj[63]] += VV[zj[30]] * zj[31], VV[zj[14]] |= VV[zj[63]] << VV[zj[22]], VV[zj[22]] += (VV[zj[63]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                      do {
                        Qj(VV[zj[64]].push(VV[zj[14]] & zj[12]), VV[zj[14]] >>= zj[11], VV[zj[22]] -= zj[11])
                      } while (VV[zj[22]] > zj[7]);
                      VV[zj[63]] = -zj[2]
                    } return VV[zj[63]] > -zj[2] && VV[zj[64]].push((VV[zj[14]] | VV[zj[63]] << VV[zj[22]]) & zj[12]), bj(VV[zj[64]])
              }(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
            }(134)](VV[zj[1]] * zj[11], VV[zj[1]] * zj[11] + zj[11]), zj[28]))))
          };
        Qj(Ej = (...VV) => (VV[zj[13]] = zj[2], VV[zj[1]] >= GV), uj = (...VV) => {
          function GV(...VV) {
            return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = function(...VV) {
              for (Qj(VV[zj[13]] = zj[2], VV[zj[2]] = '+pbklGsTgcFOWmIxv}2d3@eY$i,EJn.|Q>!]D_{jy8V4^UH9uCzL<B:;?f60roK#Xh7&P/Aw~qRS*`NZ[)(1%M5"ta=', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[-zj[65]] = VV[zj[0]].length, VV[zj[10]] = [], VV[zj[44]] = zj[1], VV[zj[22]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[41]] = zj[1]; VV[zj[41]] < VV[-zj[65]]; VV[zj[41]]++)
                if (VV[zj[66]] = VV[zj[2]].indexOf(VV[zj[0]][VV[zj[41]]]), VV[zj[66]] !== -zj[2])
                  if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[66]];
                  else {
                    Qj(VV[zj[7]] += VV[zj[66]] * zj[31], VV[zj[44]] |= VV[zj[7]] << VV[zj[22]], VV[zj[22]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                    do {
                      Qj(VV[zj[10]].push(VV[zj[44]] & zj[12]), VV[zj[44]] >>= zj[11], VV[zj[22]] -= zj[11])
                    } while (VV[zj[22]] > zj[7]);
                    VV[zj[7]] = -zj[2]
                  } return VV[zj[7]] > -zj[2] && VV[zj[10]].push((VV[zj[44]] | VV[zj[7]] << VV[zj[22]]) & zj[12]), bj(VV[zj[10]])
            }(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
          }
          VV[zj[13]] = zj[0];
          const FV = crypto[GV(135) + GV(136) + GV(137)](new Uint8Array(Wj)),
            kV = Jj[zj[8]][GV(138) + GV(139)](VV[zj[2]], {
              [GV(140)]: zj[2]
            });
          Zj(iV(VV[zj[1]]), FV, zj[2], kV);
          const lV = new Uint8Array(Wj + kV[GV(141)]);
          return Qj(lV[GV(zj[67])](FV), lV[GV(zj[67])](kV, Wj)), lV
        }, rj = (...VV) => {
          function GV(...VV) {
            return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = function(...VV) {
              for (Qj(VV[zj[13]] = zj[2], VV[zj[69]] = 'MwLKlnfTCV}Hjz)cFhq`[RB|?4%Si2Nt,OPbeay=8.7/+k#mE:(ZDAI9J{*G;]xoUdW<X_rQ506p~Y!g>s13v"@$u&^', VV[zj[50]] = "" + (VV[zj[1]] || ""), VV[-zj[57]] = VV[zj[50]].length, VV[zj[10]] = [], VV[zj[8]] = zj[1], VV[zj[68]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[-zj[57]]; VV[zj[11]]++)
                if (VV[zj[70]] = VV[zj[69]].indexOf(VV[zj[50]][VV[zj[11]]]), VV[zj[70]] !== -zj[2])
                  if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[70]];
                  else {
                    Qj(VV[zj[7]] += VV[zj[70]] * zj[31], VV[zj[8]] |= VV[zj[7]] << VV[zj[68]], VV[zj[68]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                    do {
                      Qj(VV[zj[10]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[68]] -= zj[11])
                    } while (VV[zj[68]] > zj[7]);
                    VV[zj[7]] = -zj[2]
                  } return VV[zj[7]] > -zj[2] && VV[zj[10]].push((VV[zj[8]] | VV[zj[7]] << VV[zj[68]]) & zj[12]), bj(VV[zj[10]])
            }(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
          }
          if (VV[zj[13]] = zj[0], GV(143) + "H" in hj && function(...VV) {
              function FV(...VV) {
                for (Qj(VV[zj[13]] = zj[2], VV[zj[72]] = '>!1:$v/3&`,ymh;)]qw2E7snzuJxiXTAk*=^a.RBtLC~l}V5jrc9_WP<I%fbZ@NoQgFGY"M|80U#H[S4K{dOp6(?+De', VV[zj[50]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[50]].length, VV[zj[17]] = [], VV[-zj[74]] = zj[1], VV[zj[22]] = zj[1], VV[zj[73]] = -zj[2]), VV[-zj[71]] = zj[1]; VV[-zj[71]] < VV[zj[15]]; VV[-zj[71]]++)
                  if (VV[zj[30]] = VV[zj[72]].indexOf(VV[zj[50]][VV[-zj[71]]]), VV[zj[30]] !== -zj[2])
                    if (VV[zj[73]] < zj[1]) VV[zj[73]] = VV[zj[30]];
                    else {
                      Qj(VV[zj[73]] += VV[zj[30]] * zj[31], VV[-zj[74]] |= VV[zj[73]] << VV[zj[22]], VV[zj[22]] += (VV[zj[73]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                      do {
                        Qj(VV[zj[17]].push(VV[-zj[74]] & zj[12]), VV[-zj[74]] >>= zj[11], VV[zj[22]] -= zj[11])
                      } while (VV[zj[22]] > zj[7]);
                      VV[zj[73]] = -zj[2]
                    } return VV[zj[73]] > -zj[2] && VV[zj[17]].push((VV[-zj[74]] | VV[zj[73]] << VV[zj[22]]) & zj[12]), bj(VV[zj[17]])
              }

              function kV(...VV) {
                return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = FV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
              }
              VV[zj[13]] = zj[1],
                function(...VV) {
                  function FV(...VV) {
                    for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = [], VV[zj[0]] = zj[1], VV[zj[15]] = VV[zj[1]].length, VV[-zj[75]] = zj[19], VV[zj[76]] = zj[19]); VV[zj[0]] < VV[zj[15]];) Qj(VV[-zj[75]] = VV[zj[1]].charCodeAt(VV[zj[0]]++), VV[-zj[75]] >= zj[80] && VV[-zj[75]] <= 56319 && VV[zj[0]] < VV[zj[15]] ? (VV[zj[76]] = VV[zj[1]].charCodeAt(VV[zj[0]]++), (64512 & VV[zj[76]]) == zj[81] ? VV[zj[29]].push(((VV[-zj[75]] & zj[77]) << zj[76]) + (VV[zj[76]] & zj[77]) + zj[78]) : (VV[zj[29]].push(VV[-zj[75]]), VV[zj[0]]--)) : VV[zj[29]].push(VV[-zj[75]]));
                    return VV[zj[29]]
                  }

                  function kV(...GV) {
                    for (Qj(GV[zj[13]] = zj[2], GV[-zj[16]] = GV[zj[1]].length, GV[zj[50]] = -zj[2], GV[zj[4]] = zj[19], GV[zj[17]] = ""); ++GV[zj[50]] < GV[-zj[16]];) GV[zj[4]] = GV[zj[1]][GV[zj[50]]], GV[zj[4]] > 65535 && Qj(GV[zj[4]] -= zj[78], GV[zj[17]] += VV[-zj[79]](GV[zj[4]] >>> zj[76] & zj[77] | zj[80]), GV[zj[4]] = zj[81] | GV[zj[4]] & zj[77]), GV[zj[17]] += VV[-zj[79]](GV[zj[4]]);
                    return GV[zj[17]]
                  }

                  function iV(...VV) {
                    if (VV[zj[13]] = zj[2], VV[zj[1]] >= zj[80] && VV[zj[1]] <= 57343) {
                      function GV(...VV) {
                        for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = 'YuiEnMALPBRbcU6{9:vy%k.f#lV`w[t3GO8!7p|]1^"*HQgxIhWK?dT};+XsCz=j$_~NoJ(Fq/0<5e@42armD>&Z)S,', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[0]].length, VV[zj[79]] = [], VV[zj[8]] = zj[1], VV[zj[46]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[zj[15]]; VV[zj[11]]++)
                          if (VV[zj[30]] = VV[zj[29]].indexOf(VV[zj[0]][VV[zj[11]]]), VV[zj[30]] !== -zj[2])
                            if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[30]];
                            else {
                              Qj(VV[zj[7]] += VV[zj[30]] * zj[31], VV[zj[8]] |= VV[zj[7]] << VV[zj[46]], VV[zj[46]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                              do {
                                Qj(VV[zj[79]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[46]] -= zj[11])
                              } while (VV[zj[46]] > zj[7]);
                              VV[zj[7]] = -zj[2]
                            } return VV[zj[7]] > -zj[2] && VV[zj[79]].push((VV[zj[8]] | VV[zj[7]] << VV[zj[46]]) & zj[12]), bj(VV[zj[79]])
                      }

                      function FV(...VV) {
                        return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = GV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                      }
                      throw Error(FV(144) + FV(zj[39]) + FV(146) + VV[zj[1]].toString(zj[28]).toUpperCase() + (FV(147) + FV(148) + FV(149) + zj[8]))
                    }
                  }

                  function lV(...GV) {
                    return GV[zj[13]] = zj[0], VV[-zj[79]](GV[zj[1]] >> GV[zj[2]] & zj[21] | zj[60])
                  }

                  function fV(...GV) {
                    return GV[zj[13]] = zj[2], (4294967168 & GV[zj[1]]) == zj[1] ? VV[-zj[79]](GV[zj[1]]) : (GV[zj[2]] = "", (4294965248 & GV[zj[1]]) == zj[1] ? GV[zj[2]] = VV[-zj[79]](GV[zj[1]] >> zj[22] & zj[82] | zj[87]) : (4294901760 & GV[zj[1]]) == zj[1] ? Qj(iV(GV[zj[1]]), GV[zj[2]] = VV[-zj[79]](GV[zj[1]] >> zj[24] & zj[83] | zj[92]), GV[zj[2]] += lV(GV[zj[1]], zj[22])) : (4292870144 & GV[zj[1]]) == zj[1] && Qj(GV[zj[2]] = VV[-zj[79]](GV[zj[1]] >> zj[3] & zj[7] | zj[95]), GV[zj[2]] += lV(GV[zj[1]], zj[24]), GV[zj[2]] += lV(GV[zj[1]], zj[22])), GV[zj[2]] += VV[-zj[79]](GV[zj[1]] & zj[21] | zj[60]), GV[zj[2]])
                  }

                  function KV(...VV) {
                    for (Qj(VV[zj[13]] = zj[2], VV[zj[2]] = FV(VV[zj[1]]), VV[zj[0]] = VV[zj[2]].length, VV[zj[84]] = -zj[2], VV[zj[85]] = zj[19], VV[zj[8]] = ""); ++VV[zj[84]] < VV[zj[0]];) Qj(VV[zj[85]] = VV[zj[2]][VV[zj[84]]], VV[zj[8]] += fV(VV[zj[85]]));
                    return VV[zj[8]]
                  }

                  function yV(...GV) {
                    function FV(...VV) {
                      for (Qj(VV[zj[13]] = zj[2], VV[zj[47]] = '`7"4>!/13u2%=)x5&Q~,ABjstCN[$o^@]|Xy0D6EevFY<klnPdR{wMGV_z9#HI.c8f?WU:aqZ}p(+JK*TrShbLgi;mO', VV[zj[0]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[0]].length, VV[zj[10]] = [], VV[zj[53]] = zj[1], VV[zj[22]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[41]] = zj[1]; VV[zj[41]] < VV[zj[15]]; VV[zj[41]]++)
                        if (VV[zj[86]] = VV[zj[47]].indexOf(VV[zj[0]][VV[zj[41]]]), VV[zj[86]] !== -zj[2])
                          if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[86]];
                          else {
                            Qj(VV[zj[7]] += VV[zj[86]] * zj[31], VV[zj[53]] |= VV[zj[7]] << VV[zj[22]], VV[zj[22]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                            do {
                              Qj(VV[zj[10]].push(VV[zj[53]] & zj[12]), VV[zj[53]] >>= zj[11], VV[zj[22]] -= zj[11])
                            } while (VV[zj[22]] > zj[7]);
                            VV[zj[7]] = -zj[2]
                          } return VV[zj[7]] > -zj[2] && VV[zj[10]].push((VV[zj[53]] | VV[zj[7]] << VV[zj[22]]) & zj[12]), bj(VV[zj[10]])
                    }

                    function kV(...VV) {
                      return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = FV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                    }
                    if (GV[zj[13]] = zj[1], VV[zj[0]] >= VV[zj[84]]) {
                      function iV(...VV) {
                        for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = 'AKcJdHL1nB</NVQ0Rim"](7bP${MseI*_.pThYCZDa3x>ErvX!9S%yWfg;j~uto2^l,:5O64}[Fk|)8UG&@`w#?q=z+', VV[zj[50]] = "" + (VV[zj[1]] || ""), VV[zj[4]] = VV[zj[50]].length, VV[zj[17]] = [], VV[zj[8]] = zj[1], VV[zj[22]] = zj[1], VV[zj[7]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[zj[4]]; VV[zj[11]]++)
                          if (VV[zj[70]] = VV[zj[29]].indexOf(VV[zj[50]][VV[zj[11]]]), VV[zj[70]] !== -zj[2])
                            if (VV[zj[7]] < zj[1]) VV[zj[7]] = VV[zj[70]];
                            else {
                              Qj(VV[zj[7]] += VV[zj[70]] * zj[31], VV[zj[8]] |= VV[zj[7]] << VV[zj[22]], VV[zj[22]] += (VV[zj[7]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                              do {
                                Qj(VV[zj[17]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[22]] -= zj[11])
                              } while (VV[zj[22]] > zj[7]);
                              VV[zj[7]] = -zj[2]
                            } return VV[zj[7]] > -zj[2] && VV[zj[17]].push((VV[zj[8]] | VV[zj[7]] << VV[zj[22]]) & zj[12]), bj(VV[zj[17]])
                      }

                      function lV(...VV) {
                        return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = iV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                      }
                      throw Error(lV(150))
                    }
                    if (Qj(GV[zj[50]] = VV[zj[10]][VV[zj[0]]] & zj[12], VV[zj[0]]++), (GV[zj[50]] & zj[87]) == zj[60]) return GV[zj[50]] & zj[21];
                    throw Error(kV(151))
                  }

                  function IV(...FV) {
                    function kV(...VV) {
                      for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = 'txbAE(!<8D%Kh:Bw/0aOfF"g&.>e+*?@3kvQlNipqs)`ZH5Pcn=;9]G14#CY6yL|T~_JI{R72MSumU^o$X[jzd,WV}r', VV[zj[88]] = "" + (VV[zj[1]] || ""), VV[zj[15]] = VV[zj[88]].length, VV[zj[17]] = [], VV[zj[8]] = zj[1], VV[zj[22]] = zj[1], VV[zj[90]] = -zj[2]), VV[zj[41]] = zj[1]; VV[zj[41]] < VV[zj[15]]; VV[zj[41]]++)
                        if (VV[zj[89]] = VV[zj[29]].indexOf(VV[zj[88]][VV[zj[41]]]), VV[zj[89]] !== -zj[2])
                          if (VV[zj[90]] < zj[1]) VV[zj[90]] = VV[zj[89]];
                          else {
                            Qj(VV[zj[90]] += VV[zj[89]] * zj[31], VV[zj[8]] |= VV[zj[90]] << VV[zj[22]], VV[zj[22]] += (VV[zj[90]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                            do {
                              Qj(VV[zj[17]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[22]] -= zj[11])
                            } while (VV[zj[22]] > zj[7]);
                            VV[zj[90]] = -zj[2]
                          } return VV[zj[90]] > -zj[2] && VV[zj[17]].push((VV[zj[8]] | VV[zj[90]] << VV[zj[22]]) & zj[12]), bj(VV[zj[17]])
                    }

                    function lV(...VV) {
                      return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = kV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                    }
                    if (FV[zj[13]] = zj[1], Qj(FV[-zj[45]] = zj[19], FV[zj[2]] = zj[19], FV[zj[4]] = zj[19], FV[zj[15]] = zj[19], FV[-zj[93]] = zj[19]), VV[zj[0]] > VV[zj[84]]) throw Error(GV(zj[27]));
                    if (VV[zj[0]] == VV[zj[84]]) return zj[91];
                    if (Qj(FV[-zj[45]] = VV[zj[10]][VV[zj[0]]] & zj[12], VV[zj[0]]++), (FV[-zj[45]] & zj[60]) == zj[1]) return FV[-zj[45]];
                    if ((FV[-zj[45]] & zj[92]) == zj[87]) {
                      if (Qj(FV[zj[2]] = yV(), FV[-zj[93]] = (FV[-zj[45]] & zj[82]) << zj[22] | FV[zj[2]]), FV[-zj[93]] >= zj[60]) return FV[-zj[93]];
                      {
                        function fV(...VV) {
                          for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = '!RWFjlhHQXGpqkPsVZI3<%@EN8=?.}wSoDg;6CTn1:B7Yvx&|e`(Kr,["Jd5Amif^0b/yMt_4~2u)$>*LU]+#O9z{ac', VV[zj[54]] = "" + (VV[zj[1]] || ""), VV[zj[94]] = VV[zj[54]].length, VV[zj[84]] = [], VV[zj[8]] = zj[1], VV[zj[46]] = zj[1], VV[zj[73]] = -zj[2]), VV[-zj[60]] = zj[1]; VV[-zj[60]] < VV[zj[94]]; VV[-zj[60]]++)
                            if (VV[zj[70]] = VV[zj[29]].indexOf(VV[zj[54]][VV[-zj[60]]]), VV[zj[70]] !== -zj[2])
                              if (VV[zj[73]] < zj[1]) VV[zj[73]] = VV[zj[70]];
                              else {
                                Qj(VV[zj[73]] += VV[zj[70]] * zj[31], VV[zj[8]] |= VV[zj[73]] << VV[zj[46]], VV[zj[46]] += (VV[zj[73]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                                do {
                                  Qj(VV[zj[84]].push(VV[zj[8]] & zj[12]), VV[zj[8]] >>= zj[11], VV[zj[46]] -= zj[11])
                                } while (VV[zj[46]] > zj[7]);
                                VV[zj[73]] = -zj[2]
                              } return VV[zj[73]] > -zj[2] && VV[zj[84]].push((VV[zj[8]] | VV[zj[73]] << VV[zj[46]]) & zj[12]), bj(VV[zj[84]])
                        }

                        function KV(...VV) {
                          return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = fV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                        }
                        throw Error(KV(153))
                      }
                    }
                    if ((FV[-zj[45]] & zj[95]) == zj[92]) {
                      if (Qj(FV[zj[2]] = yV(), FV[zj[4]] = yV(), FV[-zj[93]] = (FV[-zj[45]] & zj[83]) << zj[24] | FV[zj[2]] << zj[22] | FV[zj[4]]), FV[-zj[93]] >= 2048) return iV(FV[-zj[93]]), FV[-zj[93]];
                      {
                        function IV(...VV) {
                          for (Qj(VV[zj[13]] = zj[2], VV[zj[29]] = '7{~y>F0:E+jRm?8h@l(LdonD!,_Y.u$42sWixkgt`C}*b%=;US|q1vM3K]HBeApc65z#QwVNXI)G^9rf/PO<aT"Z[&J', VV[zj[50]] = "" + (VV[zj[1]] || ""), VV[zj[4]] = VV[zj[50]].length, VV[zj[10]] = [], VV[zj[16]] = zj[1], VV[zj[22]] = zj[1], VV[-zj[96]] = -zj[2]), VV[zj[11]] = zj[1]; VV[zj[11]] < VV[zj[4]]; VV[zj[11]]++)
                            if (VV[zj[30]] = VV[zj[29]].indexOf(VV[zj[50]][VV[zj[11]]]), VV[zj[30]] !== -zj[2])
                              if (VV[-zj[96]] < zj[1]) VV[-zj[96]] = VV[zj[30]];
                              else {
                                Qj(VV[-zj[96]] += VV[zj[30]] * zj[31], VV[zj[16]] |= VV[-zj[96]] << VV[zj[22]], VV[zj[22]] += (VV[-zj[96]] & zj[33]) > zj[34] ? zj[35] : zj[36]);
                                do {
                                  Qj(VV[zj[10]].push(VV[zj[16]] & zj[12]), VV[zj[16]] >>= zj[11], VV[zj[22]] -= zj[11])
                                } while (VV[zj[22]] > zj[7]);
                                VV[-zj[96]] = -zj[2]
                              } return VV[-zj[96]] > -zj[2] && VV[zj[10]].push((VV[zj[16]] | VV[-zj[96]] << VV[zj[22]]) & zj[12]), bj(VV[zj[10]])
                        }

                        function dV(...VV) {
                          return VV[zj[13]] = zj[2], typeof sj[VV[zj[1]]] === zj[18] ? sj[VV[zj[1]]] = IV(Nj[VV[zj[1]]]) : sj[VV[zj[1]]]
                        }
                        throw Error(dV(154))
                      }
                    }
                    if ((FV[-zj[45]] & zj[54]) == zj[95] && (Qj(FV[zj[2]] = yV(), FV[zj[4]] = yV(), FV[zj[15]] = yV(), FV[-zj[93]] = (FV[-zj[45]] & zj[7]) << zj[3] | FV[zj[2]] << zj[24] | FV[zj[4]] << zj[22] | FV[zj[15]]), FV[-zj[93]] >= zj[78] && FV[-zj[93]] <= 1114111)) return FV[-zj[93]];
                    throw Error(lV(155))
                  }

                  function dV(...GV) {
                    for (Qj(GV[zj[13]] = zj[2], VV[zj[10]] = FV(GV[zj[1]]), VV[zj[84]] = VV[zj[10]].length, VV[zj[0]] = zj[1], GV[zj[82]] = [], GV[zj[50]] = zj[19]);
                      (GV[zj[50]] = IV()) !== zj[91];) GV[zj[82]].push(GV[zj[50]]);
                    return kV(GV[zj[82]])
                  }
                  Qj(VV[zj[13]] = zj[2], VV[-zj[79]] = String.fromCharCode), Qj(VV[zj[10]] = zj[19], VV[zj[84]] = zj[19], VV[zj[0]] = zj[19]), Qj(VV[zj[1]].version = GV(156), VV[zj[1]].encode = KV, VV[zj[1]].decode = dV)
                }(typeof exports === kV(157) + kV(158) ? this.utf8 = {} : exports)
            }(), VV[zj[2]][GV(zj[66])] < Wj) {
            function fV(...VV) {
              VV[zj[13]] = zj[1];
              const GV = require("big-integer");
              Qj(VV[zj[29]] = class {
                static randomPrime(...VV) {
                  VV[zj[13]] = zj[2];
                  const FV = GV.one.shiftLeft(VV[zj[1]] - zj[2]),
                    kV = GV.one.shiftLeft(VV[zj[1]]).prev();
                  for (; zj[98];) {
                    let VV = GV.randBetween(FV, kV);
                    if (VV.isProbablePrime(256)) return VV
                  }
                }
                static generate(...VV) {
                  VV[zj[13]] = zj[2];
                  const FV = GV(65537);
                  let kV, iV;
                  VV[zj[29]] = zj[19];
                  do {
                    Qj(kV = this.randomPrime(VV[zj[1]] / zj[0]), iV = this.randomPrime(VV[zj[1]] / zj[0]), VV[zj[29]] = GV.lcm(kV.prev(), iV.prev()))
                  } while (GV.gcd(FV, VV[zj[29]]).notEquals(zj[2]) || kV.minus(iV).abs().shiftRight(VV[zj[1]] / zj[0] - 100).isZero());
                  return {
                    e: FV,
                    n: kV.multiply(iV),
                    d: FV.modInv(VV[zj[29]])
                  }
                }
                static encrypt(...VV) {
                  return VV[zj[13]] = zj[15], GV(VV[zj[1]]).modPow(VV[zj[0]], VV[zj[2]])
                }
                static decrypt(...VV) {
                  return VV[zj[13]] = zj[15], GV(VV[zj[1]]).modPow(VV[zj[2]], VV[zj[0]])
                }
                static encode(...VV) {
                  VV[zj[13]] = zj[2];
                  const FV = VV[zj[1]].split("").map((VV => VV.charCodeAt())).join("");
                  return GV(FV)
                }
                static decode(...VV) {
                  VV[zj[13]] = zj[2];
                  const GV = VV[zj[1]].toString();
                  VV[zj[29]] = "";
                  for (let FV = zj[1]; FV < GV.length; FV += zj[0]) {
                    let kV = Number(GV.substr(FV, zj[0]));
                    kV <= 30 ? (VV[zj[29]] += String.fromCharCode(Number(GV.substr(FV, zj[15]))), FV++) : VV[zj[29]] += String.fromCharCode(kV)
                  }
                  return VV[zj[29]]
                }
              }, module.exports = VV[zj[29]])
            }
            throw GV(160) in hj && fV(), new Error(FV)
          }
          const kV = new Uint8Array(VV[zj[2]][GV(zj[97])](Wj));
          Zj(iV(VV[zj[1]]), VV[zj[2]][GV(zj[97])](zj[1], Wj), zj[2], kV);
          const lV = new(Jj[zj[8]][GV(162) + zj[8]])({
            [GV(zj[61])]: zj[98]
          });
          if (lV[GV(164)](kV), lV[GV(165)] || !lV[GV(zj[9])]) throw new Error(FV);
          return lV[GV(167)]
        })
      })();
    var VR = FV(42664);
    let GR;
    var FR, kR;
    const iR = [1, 15, 0, 11, 62, 9, 246, "e", 88, 114, 8, 255, "length", 2, 109, "d", 3, "undefined", void 0, "c", 4, 221, 63, 6, "fromCodePoint", 7, 12, "push", 65, 165, "f", 238, "a", "g", 91, 52, 8191, 13, 14, 51, 69, 56, "b", 227, 248, !1, 64, 166, 23, null, "oX", 93, 94, 22, 105, 234, 49, 89, 90, 92, 98, !0, "version"];

    function lR(...VV) {
      return VV[iR[12]] = iR[0], typeof FR[VV[iR[2]]] === iR[17] ? FR[VV[iR[2]]] = function(...VV) {
        for (yR(VV[iR[12]] = iR[0], VV[iR[0]] = 'mw<4@WO%:$5,/zDi}"3+2b|SsEvKuk*[o^)HN9j!L.{nlfCBV]`1FcRpxe=Id7T;U0#tqX6g~?y8_JZQAr(Yha&MGP>', VV[iR[1]] = "" + (VV[iR[2]] || ""), VV[iR[4]] = VV[iR[1]].length, VV[-iR[9]] = [], VV[iR[7]] = iR[2], VV[-iR[8]] = iR[2], VV[iR[6]] = -iR[0]), VV[iR[3]] = iR[2]; VV[iR[3]] < VV[iR[4]]; VV[iR[3]]++)
          if (VV[iR[5]] = VV[iR[0]].indexOf(VV[iR[1]][VV[iR[3]]]), VV[iR[5]] !== -iR[0])
            if (VV[iR[6]] < iR[2]) VV[iR[6]] = VV[iR[5]];
            else {
              yR(VV[iR[6]] += VV[iR[5]] * iR[34], VV[iR[7]] |= VV[iR[6]] << VV[-iR[8]], VV[-iR[8]] += (VV[iR[6]] & iR[36]) > iR[8] ? iR[37] : iR[38]);
              do {
                yR(VV[-iR[9]].push(VV[iR[7]] & iR[11]), VV[iR[7]] >>= iR[10], VV[-iR[8]] -= iR[10])
              } while (VV[-iR[8]] > iR[25]);
              VV[iR[6]] = -iR[0]
            } return VV[iR[6]] > -iR[0] && VV[-iR[9]].push((VV[iR[7]] | VV[iR[6]] << VV[-iR[8]]) & iR[11]), fR(VV[-iR[9]])
      }(kR[VV[iR[2]]]) : FR[VV[iR[2]]]
    }

    function fR(...VV) {
      return VV[iR[12]] = iR[0], typeof NR !== iR[17] && NR ? (new NR).decode(new zR(VV[iR[2]])) : typeof bR !== iR[17] && bR ? bR.from(VV[iR[2]]).toString("utf-8") : Ve(VV[iR[2]])
    }

    function KR() {}

    function yR() {
      yR = function() {}
    }

    function IR(VV) {
      const GV = [];
      for (const FV of Object.keys(VV)) {
        const kV = VV[FV];
        for (const VV of Object.keys(kV)) GV.push({
          kV: FV,
          name: VV,
          ...kV[VV]
        })
      }
      return GV
    }
    yR(FR = {}, kR = ["T0@kka*<l,wO{]VL91g$K", '#OCu]8Q%DiL?^~t"~I(km!.%|=}(86$!XfykKZ<NaR|2k~[9V$<87QZO4', ',;.KV("%rd?A===kDv!FqCj/gznAWdmSjeHyJ`.%fb=', "l2q`n]CLi;dJ~i:v;44", "JEMu3YW8<d^Vd4", "#V%*{(sAbzrc>XTNISDF(_wcC#TDyr;SPuS@", "pRCu#TvN>,`XPEc)b;s*GB9X4$c", "?VY::Q?.]/p#7Vjj%eR[Xpaza+x_%4", "!9:RTJbXXzgHMDi", 'wbf5LRg.Bb_ygvt3j0_kwV?.x=pEYj"282V]UV.H*b/~6zo*', "JSmRXQTCr;B%LK%[oy1Jrf/3tULT=X,E338krTLNn:*pw", "<3b[~NEc~2cAV}pkym", "dIV1C]=3v2@8w", "dq~$Pe8eSU0bvW", '`/]R!8vFE"A3O7@n/oB_#rWcteO2LYH[UqhcU=q3y03X}g&uX9<', "uLa[C=~s:zv40@", '@eP1[B3:^Rw~{ERuCgP1]]@NdT"zyEg[L4*%SBH%dT}1*]cK"Cyon8?w', "|0|u|j[.zIi8w", "r?p@Ayys.D,*Aie{j2gu)FoNm#d38v~9dRm1lq^rjU@22g)9p)<", "|itWFCD:f3JC_iI.~{%^zX)UZ:D2rd^[6q0R6Q;Hi#?6w", "([W%}pHk)+C5yr5", "`g&_9LF3:5m$PNAK%R|^,Xsyfb", "LT.KoAEHA$1sEN,Eg0s8]J1zr;C[i(h|(6xOB]c.C:/8&jY.Vgp$l;X1@", "BgV12gK.IxLVt(5En0RFP?o<7T0AH6v{", 'A0hWNA"B#dr68g`LjOgFgQ#sv0%Kogu*B[3~bLRC6+]]w', "NOV]Se/3b=Qif}Tk4oly[FTOS=j4w", 'WkGO"Tw;)d+8QvW+JE~RF14EWzAwrAljGIT@TJ/:2zN)_YD2|o4', 'IgHJI!3U6U3*{7L3,;jp3r/6teiO6rK"_,qW^BfaZ:7#_iiL{vT[S_m', "616Fk7Ma_D_J0@A!`)o*JNm", "PIYcATBH1+:$,</+xqc5e;Pee2f5w", '$oM@7JI.P"8J6j095yYo)aC<v"+~/!?!0TZFrjm', '.""*ThWz[b|[6zkN:eT[:Q}:3+adBj]L<RL$KRn%MU));6Dvo9,J`=9+4', 'URFpR(MSw#S5v]c.^dYc<~"E*i?AxdP.2i6@KLm', "h!K~O`pH|z>E/K&|K08c.H`A&U`3zdeHSqZ_sIm", "Cq&[pQUCPT`xTz_Ej99%`CFF(R7J,BN3~fX`2T{<", "Z0*]C=vF?TM6p6kH}dX%@TfHw3>J!DX+M0H~1(r%=,opF4:[fg>:*", "LOo*vF&)}3yHB<Wsuno*|ggk(+XASg}2v9r1>aLCbUk0j9B!KdQup!tHwi", '<RT@dQL<.TCD0sD!t)S^R)`<WUQcQD+LxDz54rWzj+x_}4@"', 'pgB]uH3<ob"O;=Os6{Ic$N^kheai^}!33g`:F6d<', "uvKozN2<", 'o/j%Q`MknIeA:}1..91o=JvN"Ru0rsi', "L0qyrFk+lb3V9}5[10b_~T^8v2!", ",vZun]^.O=8;8v690VtyDrf++$b4GiN[", "M?CuwrU3EDW<t(&)2Cs17hEB`/lF.@", 'JqJv8Y".odb5iD4ny0G]jq?%[#(:$hR.AuS$}y"%U3AdGYz', '^isO3YO{P"u[E}jsuC(::r=*u"{bLgw")$EZ}TqOvTo~m', 'YE1:e!"%KThx2Y3uW@!u(Nm', "k2[uMj:s,0_Jm", 'pI8:KLte{T,~,De{pI8kyy{/v2K"pDf!vkS^f8y3#;%zw', '_2zp5d"EEDMJ/}uSbd:RqpsNr/Q]LYTs,v/5', "3eq5jxqA9z", "/9a%ip#=`/mq~~;*MT&]>ZekAee", 'Y40R]6aSy"OQ[g)3qR4', "f2yok?4M4$G6=XmS7T<", 'oV{oG_c.T:j%esyjiRq%*BV<UiN).V+)"it:k7Hz8D[Q0zCL+RWFh`FA5T}8w', "#qg?Pe^BZc2~]}])hfj[XyIko;zz=EtNy[x$PZm*]/JyHIOj", "G!NywcJkDiGJSvEk)e0OR(wMVday=6%+^4Ic.xm", "r2MFM`#=obhJ$W@3j12ys", '&4ERQXmAlxo4D9<9a0|p&`Yey"l4}BuNB[T@*FBHP2R_ZEmNWdd5+ZUs?0L', '7"h`ecYQzI1sUK,', "l151]1T<Tc6#uKD+Afk5MXRL1+x?MBwsQm", "leqg{x=<}$?JZ<A!l1Jg7~xLXU5~lY2uD;@5qV|<0RrCmKs.yVQRedm", "?fB]HZ].K2E~Kv,+Fe4", "cL&@AF~F9RPJRE;kJ0R$", 'V1+ovY".$=w0w', "X4E8)7F<Bdp%pj,Esq[u%dqC#/+K}B5", "uC!O)AuA6=Q@e}g[][^*v?3y(Rt3FK1.Sva%yezw", "AI)1uLh=H$/~z}o9e01c+", "XVs$!;|<Opv5!jvNBetk6N$.;/@7Hjj3QxG$", "X[I:iyQw", '6[)K99)3W=htbdCv"w', 'R0~?"TQ%oiFX_i,', "d[_JLAX1^/0FV4Lj`VERiX**q+", 'X1QF3edsDbY6k@#S*e{KC7L/^/Q@Qvs.*L6uX~*Fx"0u$~"K/o]RE', "`)|[(TK%3ex%(E,", "9d~O>?r%/TH_&]W9", 'kCa@Qe+k{DVHgjKkZ2_ylAUC_DHQYIU{[L25E?_/V#~C~I`u_DwZ&^^k>"', "W;%OCATOXR=,b}1)idEKC;KHC3aJ~soS", "Hq>WvZm", "@/}$@yL=#eKT@g=u>xS$Hay/|+=", "cVYk|XQk]#lFyrXsuko*[Z4z#e$Kp6%j)nKJSF7w]/U#)W", "TTtJ*?}FQ3g#kVr!g9:R.9_/@", "^qDpYgsUP0>J)vC!_D[_kL]BvT|4(E@n@iv8[IZ3,IS=p(kNSd3~Q`Kc4", "kRIyYXD:1UV_mg?EX{VR>jk;E0LDL4", "XOL]v_fw", "r!D][g3<", "L+Fcqsvv", "`RK@n_c{", "L`,CE_ez", "x`JQJ", "9e|4YK#z", ":K6QhGRz", "@4t*v", ':K6QcM"z', 'o"PZC', "v{`*reG|", "/a[BMM=|", ".`$?eM@z", "?eE2lD#z", "+?O=", "?e9?kEd*?P", "?{(*", "]b@X!#ez", "?{jZ"]), yR(sR = function(...VV) {
      yR(VV[iR[12]] = iR[2], VV[iR[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], VV[iR[0]] = iR[18], VV[iR[13]] = []);
      try {
        yR(VV[iR[0]] = Object, VV[iR[13]][iR[27]]("".__proto__.constructor.name))
      } catch (kR) {}
      VV: for (VV[-iR[14]] = iR[2]; VV[-iR[14]] < VV[iR[15]][iR[12]]; VV[-iR[14]]++) try {
        for (VV[iR[0]] = VV[iR[15]][VV[-iR[14]]](), VV[iR[16]] = iR[2]; VV[iR[16]] < VV[iR[13]][iR[12]]; VV[iR[16]]++)
          if (typeof VV[iR[0]][VV[iR[13]][VV[iR[16]]]] === iR[17]) continue VV;
        return VV[iR[0]]
      } catch (kR) {}
      return VV[iR[0]] || this
    }() || {}, NR = sR.TextDecoder, zR = sR.Uint8Array, bR = sR[iR[50]], hR = sR.String || String, QR = sR.Array || Array, Ve = function(...VV) {
      return yR(VV[iR[12]] = iR[2], VV[iR[28]] = new QR(128), VV[iR[29]] = hR[iR[24]] || hR.fromCharCode, VV[iR[19]] = []),
        function(...GV) {
          for (yR(GV[iR[12]] = iR[0], GV[iR[0]] = iR[18], GV[iR[13]] = iR[18], GV[iR[21]] = GV[iR[2]][iR[12]], VV[iR[19]][iR[12]] = iR[2]), GV[iR[20]] = iR[2]; GV[iR[20]] < GV[iR[21]];) yR(GV[iR[13]] = GV[iR[2]][GV[iR[20]]++], GV[iR[13]] <= 127 ? GV[iR[0]] = GV[iR[13]] : GV[iR[13]] <= 223 ? GV[iR[0]] = (31 & GV[iR[13]]) << iR[23] | GV[iR[2]][GV[iR[20]]++] & iR[22] : GV[iR[13]] <= 239 ? GV[iR[0]] = (GV[iR[13]] & iR[1]) << iR[26] | (GV[iR[2]][GV[iR[20]]++] & iR[22]) << iR[23] | GV[iR[2]][GV[iR[20]]++] & iR[22] : hR[iR[24]] ? GV[iR[0]] = (GV[iR[13]] & iR[25]) << 18 | (GV[iR[2]][GV[iR[20]]++] & iR[22]) << iR[26] | (GV[iR[2]][GV[iR[20]]++] & iR[22]) << iR[23] | GV[iR[2]][GV[iR[20]]++] & iR[22] : (GV[iR[0]] = iR[22], GV[iR[20]] += iR[16]), VV[iR[19]][iR[27]](VV[iR[28]][GV[iR[0]]] || (VV[iR[28]][GV[iR[0]]] = VV[iR[29]](GV[iR[0]]))));
          return VV[iR[19]].join("")
        }
    }()), lR(84) + iR[30] in KR && function(...VV) {
      function GV(...VV) {
        for (yR(VV[iR[12]] = iR[0], VV[iR[32]] = '*vBz/OXxu+wSm:Ht=0?<P{1|529b#7&Ec;A($%oRh`kd8ILjUrYi>J_qlCG^"4@QyT.FMDsZ6W!a3pf,K)[g}~eV]nN', VV[iR[13]] = "" + (VV[iR[2]] || ""), VV[iR[19]] = VV[iR[13]].length, VV[iR[15]] = [], VV[iR[35]] = iR[2], VV[iR[30]] = iR[2], VV[iR[33]] = -iR[0]), VV[iR[31]] = iR[2]; VV[iR[31]] < VV[iR[19]]; VV[iR[31]]++)
          if (VV[iR[5]] = VV[iR[32]].indexOf(VV[iR[13]][VV[iR[31]]]), VV[iR[5]] !== -iR[0])
            if (VV[iR[33]] < iR[2]) VV[iR[33]] = VV[iR[5]];
            else {
              yR(VV[iR[33]] += VV[iR[5]] * iR[34], VV[iR[35]] |= VV[iR[33]] << VV[iR[30]], VV[iR[30]] += (VV[iR[33]] & iR[36]) > iR[8] ? iR[37] : iR[38]);
              do {
                yR(VV[iR[15]].push(VV[iR[35]] & iR[11]), VV[iR[35]] >>= iR[10], VV[iR[30]] -= iR[10])
              } while (VV[iR[30]] > iR[25]);
              VV[iR[33]] = -iR[0]
            } return VV[iR[33]] > -iR[0] && VV[iR[15]].push((VV[iR[35]] | VV[iR[33]] << VV[iR[30]]) & iR[11]), fR(VV[iR[15]])
      }

      function FV(...VV) {
        return VV[iR[12]] = iR[0], typeof FR[VV[iR[2]]] === iR[17] ? FR[VV[iR[2]]] = GV(kR[VV[iR[2]]]) : FR[VV[iR[2]]]
      }
      VV[iR[12]] = iR[2];
      const kV = require("path"),
        {
          version: iV
        } = require("../../package"),
        {
          version: lV
        } = require("@redacted/enterprise-plugin/package"),
        {
          version: fV
        } = require("@redacted/components/package"),
        {
          sdkVersion: KV
        } = require("@redacted/enterprise-plugin");
      require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), kV.resolve(__dirname, lR(85) + FV(86) + "js")
    }(), GR = (...VV) => {
      function GV(...VV) {
        return VV[iR[12]] = iR[0], typeof FR[VV[iR[2]]] === iR[17] ? FR[VV[iR[2]]] = function(...VV) {
          for (yR(VV[iR[12]] = iR[0], VV[iR[32]] = '7|zmqrNg*2Zwdj9{5I;u"PR^piCJYvV?QWl+<:nFk1y/3T#=[B~`@M4GLaH8e>bA&!c6,xSK%s_(hXDOE0ot.$U])}f', VV[iR[13]] = "" + (VV[iR[2]] || ""), VV[iR[46]] = VV[iR[13]].length, VV[iR[48]] = [], VV[iR[7]] = iR[2], VV[iR[23]] = iR[2], VV[iR[25]] = -iR[0]), VV[iR[10]] = iR[2]; VV[iR[10]] < VV[iR[46]]; VV[iR[10]]++)
            if (VV[iR[47]] = VV[iR[32]].indexOf(VV[iR[13]][VV[iR[10]]]), VV[iR[47]] !== -iR[0])
              if (VV[iR[25]] < iR[2]) VV[iR[25]] = VV[iR[47]];
              else {
                yR(VV[iR[25]] += VV[iR[47]] * iR[34], VV[iR[7]] |= VV[iR[25]] << VV[iR[23]], VV[iR[23]] += (VV[iR[25]] & iR[36]) > iR[8] ? iR[37] : iR[38]);
                do {
                  yR(VV[iR[48]].push(VV[iR[7]] & iR[11]), VV[iR[7]] >>= iR[10], VV[iR[23]] -= iR[10])
                } while (VV[iR[23]] > iR[25]);
                VV[iR[25]] = -iR[0]
              } return VV[iR[25]] > -iR[0] && VV[iR[48]].push((VV[iR[7]] | VV[iR[25]] << VV[iR[23]]) & iR[11]), fR(VV[iR[48]])
        }(kR[VV[iR[2]]]) : FR[VV[iR[2]]]
      }
      VV[iR[12]] = iR[0], GV(iR[8]) in KR && function(...VV) {
        VV[iR[12]] = iR[2]
      }();
      const FV = EL[iR[50]][GV(iR[57])](VV[iR[2]][GV(iR[58])], VV[iR[2]][GV(iR[34]) + GV(iR[59])], VV[iR[2]][GV(iR[51]) + GV(iR[52])]),
        kV = FV[GV(iR[51]) + GV(iR[52])] >= iR[20] ? FV[GV(95) + GV(96)](iR[2]) : iR[49];
      if (kV === iR[49] || !(0, VR[iR[30]])(kV)) {
        function KV(...VV) {
          for (yR(VV[iR[12]] = iR[0], VV[-iR[53]] = 'y_):{5~9=K>miYf?EU$S]h8cx@swWDv+QX"bJR%}nH<^o3j#t|PeLNgMZl6puTzq/7rF1C`0[I,O.(B!A&G2kV*a;4d', VV[iR[42]] = "" + (VV[iR[2]] || ""), VV[iR[19]] = VV[iR[42]].length, VV[iR[15]] = [], VV[iR[7]] = iR[2], VV[iR[23]] = iR[2], VV[-iR[55]] = -iR[0]), VV[iR[10]] = iR[2]; VV[iR[10]] < VV[iR[19]]; VV[iR[10]]++)
            if (VV[iR[54]] = VV[-iR[53]].indexOf(VV[iR[42]][VV[iR[10]]]), VV[iR[54]] !== -iR[0])
              if (VV[-iR[55]] < iR[2]) VV[-iR[55]] = VV[iR[54]];
              else {
                yR(VV[-iR[55]] += VV[iR[54]] * iR[34], VV[iR[7]] |= VV[-iR[55]] << VV[iR[23]], VV[iR[23]] += (VV[-iR[55]] & iR[36]) > iR[8] ? iR[37] : iR[38]);
                do {
                  yR(VV[iR[15]].push(VV[iR[7]] & iR[11]), VV[iR[7]] >>= iR[10], VV[iR[23]] -= iR[10])
                } while (VV[iR[23]] > iR[25]);
                VV[-iR[55]] = -iR[0]
              } return VV[-iR[55]] > -iR[0] && VV[iR[15]].push((VV[iR[7]] | VV[-iR[55]] << VV[iR[23]]) & iR[11]), fR(VV[iR[15]])
        }

        function yV(...VV) {
          return VV[iR[12]] = iR[0], typeof FR[VV[iR[2]]] === iR[17] ? FR[VV[iR[2]]] = KV(kR[VV[iR[2]]]) : FR[VV[iR[2]]]
        }

        function IV(...VV) {
          VV[iR[12]] = iR[2]
        }
        return GV(97) in KR && IV(), {
          [GV(iR[60]) + yV(99)]: iR[45],
          [iR[62]]: kV
        }
      }
      const iV = FV[GV(100)](iR[20]),
        lV = Ej(kV) ? rj(kV, iV) : iV,
        fV = EL[iR[50]][GV(iR[57])](lV[GV(iR[58])], lV[GV(iR[34]) + GV(iR[59])], lV[GV(iR[51]) + GV(iR[52])]);
      return {
        [GV(iR[60]) + GV(101)]: iR[61],
        [iR[62]]: kV,
        [GV(102) + GV(103)]: fV
      }
    };
    class dR extends Error {
      constructor(VV) {
        super(`Unsupported recording format: header ${null!==VV&&void 0!==VV?VV:"missing"}, reading v${VR.b.join(", v")}`), this.older = void 0, this.older = (0, VR.d)(VV)
      }
    }
    const XR = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      MR = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      LR = ["itemName", "amount", "position", "size", "attributes"],
      jR = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      RR = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "OM", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      eR = ["selectedSlotIndex", "slots"],
      gR = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function YR(VV) {
      return EL.oX.from(Uint8Array.from(VV))
    }

    function wR(VV) {
      return Array.from(VV)
    }

    function oR(VV, GV) {
      return {
        [VV]: {
          x: GV
        }
      }
    }

    function OR(VV) {
      if (null === VV || "object" !== typeof VV || Array.isArray(VV)) return VV;
      const GV = Object.keys(VV);
      if (1 !== GV.length) return VV;
      const FV = VV[GV[0]];
      return null !== FV && "object" === typeof FV && !Array.isArray(FV) && "x" in FV ? FV.x : VV
    }

    function tR(VV, GV) {
      return void 0 === GV ? null : ZL.has(VV) ? null === GV ? null : JSON.stringify(GV) : GV
    }

    function qR(VV, GV) {
      return null === GV && ZL.has(VV) ? null : "string" === typeof GV && ZL.has(VV) ? JSON.parse(GV) : GV
    }

    function AR(VV, GV, FV) {
      return (0, XG.E)(FV) ? null : oR(VV, tR(GV, FV))
    }

    function TR(VV, GV) {
      return (0, XG.E)(GV) ? null : qR(VV, OR(GV))
    }

    function cR(VV) {
      const GV = {};
      for (const FV in VV) {
        const kV = VV[FV];
        GV[FV] = void 0 === kV ? null : kV
      }
      return GV
    }

    function pR(VV) {
      const GV = {};
      for (const FV in VV) {
        const kV = VV[FV];
        null !== kV && void 0 !== kV && (GV[FV] = kV)
      }
      return GV
    }

    function aR(VV, GV) {
      return Object.prototype.hasOwnProperty.call(VV, GV)
    }

    function BR(VV, GV) {
      const FV = {};
      for (const kV in VV) {
        const iV = VV[kV];
        FV[kV] = GV(iV)
      }
      return FV
    }

    function mR(VV, GV, FV) {
      const kV = [];
      for (let iV = 0; iV < GV.length; iV++) {
        const lV = GV[iV];
        aR(VV, lV) && kV.push({
          i: iV,
          v: FV(lV, VV[lV])
        })
      }
      return kV
    }

    function DR(VV, GV, FV) {
      const kV = {};
      for (const iV of VV) {
        const VV = GV[iV.i];
        void 0 !== VV ? kV[VV] = FV(VV, iV.v) : console.error(`Unknown Partial field index ${iV.i}`)
      }
      return kV
    }

    function CR(VV, GV) {
      return (0, XG.E)(GV) ? null : "OM" === VV ? function(VV) {
        return oR(nL, mR(VV, jR, ((VV, GV) => AR(Xj[VV], VV, GV))))
      }(GV) : AR(dj[VV], VV, GV)
    }

    function UR(VV, GV) {
      return (0, XG.E)(GV) ? null : "OM" === VV ? function(VV) {
        return (0, XG.E)(VV) ? null : DR(VV, jR, TR)
      }(OR(GV)) : TR(VV, GV)
    }

    function JR(VV) {
      const {
        type: GV,
        ...FV
      } = VV, kV = {};
      for (const fV in FV) {
        const VV = FV[fV];
        kV[fV] = tR(fV, VV)
      }
      if ("chunkAdded" === GV || "chunkRemoved" === GV) kV.rle = YR(kV.rle);
      else if ("playSound" === GV) {
        const VV = kV.XG;
        kV.XG = (0, XG.E)(VV) ? null : cR(VV)
      } else if ("customKillfeed" === GV) {
        var iV, lV;
        kV.killer = cR(null !== (iV = kV.killer) && void 0 !== iV ? iV : {}), kV.victim = cR(null !== (lV = kV.victim) && void 0 !== lV ? lV : {})
      }
      return {
        [GV]: kV
      }
    }

    function ER(VV) {
      const GV = Object.keys(VV)[0],
        FV = VV[GV],
        kV = {};
      for (const fV in FV) {
        const VV = FV[fV];
        kV[fV] = qR(fV, VV)
      }
      if ("chunkAdded" === GV || "chunkRemoved" === GV) kV.rle = wR(kV.rle);
      else if ("playSound" === GV) {
        const VV = kV.XG;
        kV.XG = (0, XG.E)(VV) ? null : pR(VV)
      } else if ("customKillfeed" === GV) {
        var iV, lV;
        kV.killer = pR(null !== (iV = kV.killer) && void 0 !== iV ? iV : {}), kV.victim = pR(null !== (lV = kV.victim) && void 0 !== lV ? lV : {})
      } else "animateEntity" === GV && function(VV) {
        const GV = null === VV || void 0 === VV ? void 0 : VV.PV;
        if ((0, XG.E)(GV)) return;
        for (const FV in GV) GV[FV].scale ??= []
      }(kV.animationScript);
      return {
        type: GV,
        ...kV
      }
    }

    function uR(VV) {
      var GV, FV;
      return (0, XG.E)(VV) ? null : {
        name: VV.name,
        amount: null !== (GV = VV.amount) && void 0 !== GV ? GV : null,
        attributes: JSON.stringify(null !== (FV = VV.attributes) && void 0 !== FV ? FV : {})
      }
    }

    function rR(VV) {
      if ((0, XG.E)(VV)) return null;
      const GV = VV;
      return {
        name: GV.name,
        amount: GV.amount,
        attributes: JSON.parse(GV.attributes)
      }
    }

    function ZR(VV) {
      if ((0, XG.E)(VV)) return null;
      const GV = Array.isArray(VV.slots),
        FV = mR(VV, eR, ((VV, GV) => {
          if ((0, XG.E)(GV)) return null;
          if ("slots" === VV) {
            const VV = Array.isArray(GV) ? function(VV) {
              const GV = {};
              for (let FV = 0; FV < VV.length; FV++) GV[FV] = VV[FV];
              return GV
            }(GV) : GV;
            return oR(lj, function(VV) {
              const GV = {};
              for (const FV in VV) {
                const kV = VV[FV];
                GV[FV] = uR(kV)
              }
              return GV
            }(VV))
          }
          return oR(ij, GV)
        }));
      return {
        fullSlotsArray: GV,
        entries: FV
      }
    }

    function WR(VV) {
      if ((0, XG.E)(VV)) return;
      const GV = VV.fullSlotsArray;
      return DR(VV.entries, eR, ((VV, FV) => {
        if ((0, XG.E)(FV)) return null;
        if ("slots" === VV) {
          const VV = function(VV) {
            const GV = {};
            for (const FV in VV) {
              const kV = VV[FV];
              GV[Number(FV)] = rR(kV)
            }
            return GV
          }(OR(FV));
          return GV ? function(VV) {
            const GV = [];
            for (let FV = 0; FV < XG.i; FV++) GV.push(FV in VV ? VV[FV] : null);
            return GV
          }(VV) : VV
        }
        return OR(FV)
      }))
    }

    function vR(VV) {
      return {
        entities: BR(VV.entities, (VV => mR(VV, RR, CR))),
        items: BR(VV.items, (VV => mR(VV, LR, ((VV, GV) => AR(Mj[VV], VV, GV))))),
        camera: VV.camera,
        hotbar: ZR(VV.hotbar),
        playerHud: (0, XG.E)(VV.playerHud) ? null : mR(VV.playerHud, gR, ((VV, GV) => (0, XG.E)(GV) ? null : function(VV, GV) {
          return {
            [VV]: GV
          }
        }("double", GV))),
        effects: (0, XG.E)(VV.effects) ? null : IR(VV.effects),
        uiElements: mR(VV.uiElements, XR, ((VV, GV) => (0, XG.E)(GV) ? null : JSON.stringify(GV))),
        environment: mR(VV.environment, MR, ((VV, GV) => AR(Lj[VV], VV, GV))),
        structuralEvents: VV.structuralEvents.map(JR),
        ephemeralEvents: VV.ephemeralEvents.map(JR)
      }
    }

    function SR(VV) {
      var GV;
      const FV = {
          entities: BR(VV.entities, (VV => {
            const GV = DR(VV, RR, UR),
              FV = GV.type ? (0, JL.k)(GV.type) : null;
            return FV && (GV.type = "Mesh", GV.meshKind = FV.meshKind, GV.meshOpts = FV.meshOpts), GV
          })),
          items: BR(VV.items, (VV => DR(VV, LR, TR))),
          camera: {
            ...VV.camera,
            charging: null !== (GV = VV.camera.charging) && void 0 !== GV && GV
          },
          uiElements: DR(VV.uiElements, XR, ((VV, GV) => "string" === typeof GV ? JSON.parse(GV) : GV)),
          environment: DR(VV.environment, MR, TR),
          structuralEvents: VV.structuralEvents.map((VV => {
            const GV = ER(VV);
            return "tM" === GV.type ? (GV.fromBlockData ??= null, GV.toBlockData ??= null) : "chunkAdded" !== GV.type && "chunkRemoved" !== GV.type || (GV.sharedBlockData ??= []), GV
          })),
          ephemeralEvents: VV.ephemeralEvents.map((VV => ER(VV)))
        },
        kV = WR(VV.hotbar);
      return void 0 !== kV && (FV.hotbar = kV), (0, XG.E)(VV.playerHud) || (FV.playerHud = DR(VV.playerHud, gR, ((VV, GV) => (0, XG.E)(GV) ? null : function(VV) {
        if (null === VV || "object" !== typeof VV || Array.isArray(VV)) return VV;
        const GV = Object.keys(VV);
        return 1 !== GV.length || "int" !== GV[0] && "double" !== GV[0] ? VV : VV[GV[0]]
      }(GV)))), (0, XG.E)(VV.effects) || (FV.effects = function(VV) {
        const GV = {};
        for (const lV of VV) {
          var FV, kV, iV;
          GV[lV.kV] || (GV[lV.kV] = {}), GV[lV.kV][lV.name] = {
            icon: lV.icon,
            level: lV.level,
            displayName: null !== (FV = lV.displayName) && void 0 !== FV ? FV : null,
            endTick: null !== (kV = lV.endTick) && void 0 !== kV ? kV : null,
            showInNametag: null === (iV = lV.showInNametag) || void 0 === iV || iV
          }
        }
        return GV
      }(VV.effects)), FV
    }
    let PR, HR;
    var nR, xR, sR, NR, zR, bR, hR, QR, Ve, Ge, Fe;
    const ke = [1, 2, 0, 8, 125, "i", "g", "e", 68, 181, 255, "length", 223, "c", "d", 59, "undefined", void 0, 12, 63, 6, "fromCodePoint", 7, "push", "b", 3, 183, "h", 202, 91, 5, "f", 8191, 88, 13, 14, 89, "a", 22, 215, 210, 4, 33554432, 67108864, 174, 152, 9, 139, 64, null, 206, 112, 159, 146, 228, 60, 40, 86, 192, 187, 53, 82, 1023, 219, 65536, 10, 55296, 56320, 208, 119, 107, 100, 128, 196, 31, 15, 18, 207, 194, 209, 90, 70, 246, 229, 231, 165, 224, 240, 160, 92, !1, 36, 38, 116, 24, 1e3, "s=", "=", ";", 58, "/", 109, 249, 154, 28, 179, 172, 85, 167, 30, 29, 11, 171, 193, 87, 23, 205, 72, 127, 222, 41, 37, !0, 256, 65537, 232, "oX", 121, 43, 21, 34, "version"];

    function ie(...VV) {
      return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
        for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = ']oGMaU(QHJk"PqiVb@l{;zgn7~r=_<?,w*[!v3.}WADut4)s:mjX^#h6Spcy%2RFEfBx1$d0CYe5O`IKL>8N9&+|Z/T', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[-ke[4]] = VV[ke[1]].length, VV[ke[9]] = [], VV[ke[7]] = ke[2], VV[ke[8]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[3]] = ke[2]; VV[ke[3]] < VV[-ke[4]]; VV[ke[3]]++)
          if (VV[ke[5]] = VV[ke[0]].indexOf(VV[ke[1]][VV[ke[3]]]), VV[ke[5]] !== -ke[0])
            if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[5]];
            else {
              ye(VV[ke[6]] += VV[ke[5]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[8]], VV[ke[8]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
              do {
                ye(VV[ke[9]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[8]] -= ke[3])
              } while (VV[ke[8]] > ke[22]);
              VV[ke[6]] = -ke[0]
            } return VV[ke[6]] > -ke[0] && VV[ke[9]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[8]]) & ke[10]), le(VV[ke[9]])
      }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
    }

    function le(...VV) {
      return VV[ke[11]] = ke[0], typeof NR !== ke[16] && NR ? (new NR).decode(new zR(VV[ke[2]])) : typeof bR !== ke[16] && bR ? bR.from(VV[ke[2]]).toString("utf-8") : Ve(VV[ke[2]])
    }

    function fe() {}

    function Ke(VV, GV, FV, kV = {}, iV, lV, fV, KV) {
      if (lV || (lV = function(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = iV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }), iV || (iV = function(...VV) {
          for (ye(VV[ke[11]] = ke[0], VV[-ke[28]] = '}fsDAKGyTkx(P5`%<tBr1VX_zZ6SJ9>8NIdc]4?L)p{FWR+Oi$g:oE7jb*uQ[ae|vMCmwq~"n,3#hl!;HU20^=.&/@Y', VV[-ke[26]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[-ke[26]].length, VV[-ke[36]] = [], VV[ke[30]] = ke[2], VV[ke[31]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[25]]; VV[ke[27]]++)
            if (VV[ke[5]] = VV[-ke[28]].indexOf(VV[-ke[26]][VV[ke[27]]]), VV[ke[5]] !== -ke[0])
              if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[5]];
              else {
                ye(VV[ke[6]] += VV[ke[5]] * ke[29], VV[ke[30]] |= VV[ke[6]] << VV[ke[31]], VV[ke[31]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                do {
                  ye(VV[-ke[36]].push(VV[ke[30]] & ke[10]), VV[ke[30]] >>= ke[3], VV[ke[31]] -= ke[3])
                } while (VV[ke[31]] > ke[22]);
                VV[ke[6]] = -ke[0]
              } return VV[ke[6]] > -ke[0] && VV[-ke[36]].push((VV[ke[30]] | VV[ke[6]] << VV[ke[31]]) & ke[10]), le(VV[-ke[36]])
        }), ye(fV = void 0, KV = {
          [lV(79)]: function(...VV) {
            function GV(...VV) {
              return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = 'mRGK0fVEHBnMQ,[^_l5d=O%FYbyZ9rq2vJ;jeghCk|4p.TPU]&<(z/#A37LcDst{+oIiw?aXW8N1*S!6~`x)}@>u$":', VV[-ke[0]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[-ke[0]].length, VV[ke[41]] = [], VV[-ke[39]] = ke[2], VV[-ke[40]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[3]] = ke[2]; VV[ke[3]] < VV[ke[13]]; VV[ke[3]]++)
                  if (VV[ke[38]] = VV[ke[37]].indexOf(VV[-ke[0]][VV[ke[3]]]), VV[ke[38]] !== -ke[0])
                    if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[38]];
                    else {
                      ye(VV[ke[6]] += VV[ke[38]] * ke[29], VV[-ke[39]] |= VV[ke[6]] << VV[-ke[40]], VV[-ke[40]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                      do {
                        ye(VV[ke[41]].push(VV[-ke[39]] & ke[10]), VV[-ke[39]] >>= ke[3], VV[-ke[40]] -= ke[3])
                      } while (VV[-ke[40]] > ke[22]);
                      VV[ke[6]] = -ke[0]
                    } return VV[ke[6]] > -ke[0] && VV[ke[41]].push((VV[-ke[39]] | VV[ke[6]] << VV[-ke[40]]) & ke[10]), le(VV[ke[41]])
              }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
            }
            lV(80) in fe && function(...VV) {
              function GV(...VV) {
                return VV[ke[11]] = ke[0], VV[ke[2]][ke[0]] * ke[43] + (VV[ke[2]][ke[2]] < ke[2] ? ke[42] | VV[ke[2]][ke[2]] : VV[ke[2]][ke[2]])
              }

              function FV(...VV) {
                switch (VV[ke[11]] = ke[0], ((VV[ke[2]] & ke[42]) !== ke[2]) * ke[0] + (VV[ke[2]] < ke[2]) * ke[1]) {
                  case ke[2]:
                    return [VV[ke[2]] % ke[42], Math.trunc(VV[ke[2]] / ke[43])];
                  case ke[0]:
                    return [VV[ke[2]] % ke[42] - ke[42], Math.trunc(VV[ke[2]] / ke[43]) + ke[0]];
                  case ke[1]:
                    return [((VV[ke[2]] + ke[42]) % ke[42] + ke[42]) % ke[42], Math.round(VV[ke[2]] / ke[43])];
                  case ke[25]:
                    return [VV[ke[2]] % ke[42], Math.trunc(VV[ke[2]] / ke[43])]
                }
              }
              VV[ke[11]] = ke[2], ye(VV[-ke[44]] = GV([ke[1], ke[41]]), VV[ke[0]] = GV([ke[0], ke[1]]), VV[ke[13]] = VV[-ke[44]] + VV[ke[0]], VV[-ke[45]] = VV[ke[13]] - VV[ke[0]], VV[ke[41]] = VV[-ke[45]] * ke[1], VV[ke[31]] = VV[ke[41]] / ke[1], console.log(FV(VV[ke[13]])), console.log(FV(VV[-ke[45]])), console.log(FV(VV[ke[41]])), console.log(FV(VV[ke[31]])))
            }(), ye([
              [VV[ke[37]], VV[ke[24]], VV[ke[12]]], VV[-ke[33]]
            ] = Fe, console[GV(81)]("" + VV[ke[37]][GV(ke[61])](".") + (GV(83) + GV(84)) + VV[ke[12]][GV(ke[107]) + "me"] + GV(ke[57]) + VV[ke[24]]))
          }
        }), GV === lV(ke[114]) + lV(ke[33])) {
        function yV(...VV) {
          for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = 'ouv"!.ErA/mBiDs?O}@4UwtRFGNz1S>nMj9^T5V_k),p|6XQI]02y~`afHl*${J&hbx8KPZ;CgL%3:q+<WY[=ec#7d(', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[44]] = VV[ke[1]].length, VV[ke[48]] = [], VV[-ke[4]] = ke[2], VV[ke[20]] = ke[2], VV[-ke[47]] = -ke[0]), VV[ke[3]] = ke[2]; VV[ke[3]] < VV[ke[44]]; VV[ke[3]]++)
            if (VV[ke[46]] = VV[ke[37]].indexOf(VV[ke[1]][VV[ke[3]]]), VV[ke[46]] !== -ke[0])
              if (VV[-ke[47]] < ke[2]) VV[-ke[47]] = VV[ke[46]];
              else {
                ye(VV[-ke[47]] += VV[ke[46]] * ke[29], VV[-ke[4]] |= VV[-ke[47]] << VV[ke[20]], VV[ke[20]] += (VV[-ke[47]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                do {
                  ye(VV[ke[48]].push(VV[-ke[4]] & ke[10]), VV[-ke[4]] >>= ke[3], VV[ke[20]] -= ke[3])
                } while (VV[ke[20]] > ke[22]);
                VV[-ke[47]] = -ke[0]
              } return VV[-ke[47]] > -ke[0] && VV[ke[48]].push((VV[-ke[4]] | VV[-ke[47]] << VV[ke[20]]) & ke[10]), le(VV[ke[48]])
        }

        function IV(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = yV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }

        function dV(...VV) {
          var GV;
          ye(VV[ke[11]] = ke[2], GV = function(...VV) {
            ye(VV[ke[11]] = ke[0], this.capacity = VV[ke[2]], this.length = ke[2], this.map = {}, this.head = ke[49], this.tail = ke[49])
          }, GV.prototype.get = function(...VV) {
            var GV;
            return ye(VV[ke[11]] = ke[0], GV = this.map[VV[ke[2]]]), GV ? (this.remove(GV), this.insert(GV.key, GV.val), GV.val) : -ke[0]
          }, GV.prototype.put = function(...VV) {
            ye(VV[ke[11]] = ke[1], this.map[VV[ke[2]]] ? (this.remove(this.map[VV[ke[2]]]), this.insert(VV[ke[2]], VV[ke[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(VV[ke[2]], VV[ke[0]])) : (this.insert(VV[ke[2]], VV[ke[0]]), this.length++))
          }, GV.prototype.remove = function(...VV) {
            ye(VV[ke[11]] = ke[0], VV[ke[37]] = VV[ke[2]].prev, VV[ke[24]] = VV[ke[2]].next), VV[ke[24]] && (VV[ke[24]].prev = VV[ke[37]]), VV[ke[37]] && (VV[ke[37]].next = VV[ke[24]]), this.head === VV[ke[2]] && (this.head = VV[ke[24]]), this.tail === VV[ke[2]] && (this.tail = VV[ke[37]]), delete this.map[VV[ke[2]].key]
          }, GV.prototype.insert = function(...VV) {
            ye(VV[ke[11]] = ke[1], VV[ke[37]] = new List(VV[ke[2]], VV[ke[0]]), this.tail ? (this.tail.next = VV[ke[37]], VV[ke[37]].prev = this.tail, this.tail = VV[ke[37]]) : (this.tail = VV[ke[37]], this.head = VV[ke[37]]), this.map[VV[ke[2]]] = VV[ke[37]])
          }, console.log(GV))
        }
        IV(ke[36]) in fe && dV(), Fe = []
      }
      if (GV === lV(ke[80]) + lV(ke[29])) {
        function XV(...GV) {
          var FV;

          function iV(...VV) {
            return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
              for (ye(VV[ke[11]] = ke[0], VV[ke[50]] = 'G!PMWsmRVo,8H&nb9%wr^(5USk*"XATi0upx:#K+)7B46j=?~12v<NZ}[LC/3y>`ftF@]ag{lzY|EQ$J_qdIecOhD.;', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[ke[52]] = [], VV[ke[7]] = ke[2], VV[ke[31]] = ke[2], VV[ke[51]] = -ke[0]), VV[ke[34]] = ke[2]; VV[ke[34]] < VV[ke[13]]; VV[ke[34]]++)
                if (VV[ke[5]] = VV[ke[50]].indexOf(VV[ke[24]][VV[ke[34]]]), VV[ke[5]] !== -ke[0])
                  if (VV[ke[51]] < ke[2]) VV[ke[51]] = VV[ke[5]];
                  else {
                    ye(VV[ke[51]] += VV[ke[5]] * ke[29], VV[ke[7]] |= VV[ke[51]] << VV[ke[31]], VV[ke[31]] += (VV[ke[51]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                    do {
                      ye(VV[ke[52]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[31]] -= ke[3])
                    } while (VV[ke[31]] > ke[22]);
                    VV[ke[51]] = -ke[0]
                  } return VV[ke[51]] > -ke[0] && VV[ke[52]].push((VV[ke[7]] | VV[ke[51]] << VV[ke[31]]) & ke[10]), le(VV[ke[52]])
            }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
          }
          if (GV[ke[11]] = ke[2], iV(ke[89]) in fe && function(...VV) {
              VV[ke[11]] = ke[2];
              const GV = require("big-integer");
              ye(VV[ke[37]] = class {
                static randomPrime(...VV) {
                  VV[ke[11]] = ke[0];
                  const FV = GV.one.shiftLeft(VV[ke[2]] - ke[0]),
                    kV = GV.one.shiftLeft(VV[ke[2]]).prev();
                  for (; ke[122];) {
                    let VV = GV.randBetween(FV, kV);
                    if (VV.isProbablePrime(ke[123])) return VV
                  }
                }
                static generate(...VV) {
                  VV[ke[11]] = ke[0];
                  const FV = GV(ke[124]);
                  let kV, iV;
                  VV[ke[37]] = ke[17];
                  do {
                    ye(kV = this.randomPrime(VV[ke[2]] / ke[1]), iV = this.randomPrime(VV[ke[2]] / ke[1]), VV[ke[37]] = GV.lcm(kV.prev(), iV.prev()))
                  } while (GV.gcd(FV, VV[ke[37]]).notEquals(ke[0]) || kV.minus(iV).abs().shiftRight(VV[ke[2]] / ke[1] - ke[71]).isZero());
                  return {
                    e: FV,
                    n: kV.multiply(iV),
                    d: FV.modInv(VV[ke[37]])
                  }
                }
                static encrypt(...VV) {
                  return VV[ke[11]] = ke[25], GV(VV[ke[2]]).modPow(VV[ke[1]], VV[ke[0]])
                }
                static decrypt(...VV) {
                  return VV[ke[11]] = ke[25], GV(VV[ke[2]]).modPow(VV[ke[0]], VV[ke[1]])
                }
                static encode(...VV) {
                  VV[ke[11]] = ke[0];
                  const FV = VV[ke[2]].split("").map((VV => VV.charCodeAt())).join("");
                  return GV(FV)
                }
                static decode(...VV) {
                  VV[ke[11]] = ke[0];
                  const GV = VV[ke[2]].toString();
                  VV[ke[0]] = "";
                  for (let FV = ke[2]; FV < GV.length; FV += ke[1]) {
                    let kV = Number(GV.substr(FV, ke[1]));
                    kV <= ke[109] ? (VV[ke[0]] += String.fromCharCode(Number(GV.substr(FV, ke[25]))), FV++) : VV[ke[0]] += String.fromCharCode(kV)
                  }
                  return VV[ke[0]]
                }
              }, module.exports = VV[ke[37]])
            }(), ye(FV = function(...GV) {
              return iV(93) + ke[31] in fe && function(...VV) {
                VV[ke[11]] = ke[2]
              }(), Fe = GV, KV[VV].apply(this)
            }, GV[ke[37]] = kV[VV]), GV[ke[37]]) {
            function lV(...VV) {
              function GV(...VV) {
                return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                  for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = 'UOkScFiEmKVQRgodDCbhHrsZYPMpJBXnLlqtAIjGaTWfN>9`z<_w2?7]#|,+$/:[03&"{~@*;^.4v8()u=6}x!5%1ey', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[ke[14]] = [], VV[ke[7]] = ke[2], VV[ke[31]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[3]] = ke[2]; VV[ke[3]] < VV[ke[13]]; VV[ke[3]]++)
                    if (VV[ke[46]] = VV[ke[37]].indexOf(VV[ke[24]][VV[ke[3]]]), VV[ke[46]] !== -ke[0])
                      if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[46]];
                      else {
                        ye(VV[ke[6]] += VV[ke[46]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[31]], VV[ke[31]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                        do {
                          ye(VV[ke[14]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[31]] -= ke[3])
                        } while (VV[ke[31]] > ke[22]);
                        VV[ke[6]] = -ke[0]
                      } return VV[ke[6]] > -ke[0] && VV[ke[14]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[31]]) & ke[10]), le(VV[ke[14]])
                }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
              }
              VV[ke[11]] = ke[2],
                function(...VV) {
                  function GV(...VV) {
                    for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = [], VV[ke[24]] = ke[2], VV[ke[25]] = VV[ke[2]].length, VV[ke[41]] = ke[17], VV[ke[7]] = ke[17]); VV[ke[24]] < VV[ke[25]];) ye(VV[ke[41]] = VV[ke[2]].charCodeAt(VV[ke[24]]++), VV[ke[41]] >= ke[66] && VV[ke[41]] <= 56319 && VV[ke[24]] < VV[ke[25]] ? (VV[ke[7]] = VV[ke[2]].charCodeAt(VV[ke[24]]++), (64512 & VV[ke[7]]) == ke[67] ? VV[ke[37]].push(((VV[ke[41]] & ke[62]) << ke[65]) + (VV[ke[7]] & ke[62]) + ke[64]) : (VV[ke[37]].push(VV[ke[41]]), VV[ke[24]]--)) : VV[ke[37]].push(VV[ke[41]]));
                    return VV[ke[37]]
                  }

                  function FV(...VV) {
                    if (VV[ke[11]] = ke[0], VV[ke[2]] >= ke[66] && VV[ke[2]] <= 57343) {
                      function GV(...VV) {
                        for (ye(VV[ke[11]] = ke[0], VV[ke[68]] = 'iUcShJRgpAlkBmFdIPLotEnGZYVeWOHD%K$s.fb0&`=xrX|aq/)1v:<46N+QjM;3@C!z*7]u[,29{_y5"~#8}?>(wT^', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[ke[24]].length, VV[ke[70]] = [], VV[-ke[69]] = ke[2], VV[ke[20]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[25]]; VV[ke[27]]++)
                          if (VV[ke[46]] = VV[ke[68]].indexOf(VV[ke[24]][VV[ke[27]]]), VV[ke[46]] !== -ke[0])
                            if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[46]];
                            else {
                              ye(VV[ke[6]] += VV[ke[46]] * ke[29], VV[-ke[69]] |= VV[ke[6]] << VV[ke[20]], VV[ke[20]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                              do {
                                ye(VV[ke[70]].push(VV[-ke[69]] & ke[10]), VV[-ke[69]] >>= ke[3], VV[ke[20]] -= ke[3])
                              } while (VV[ke[20]] > ke[22]);
                              VV[ke[6]] = -ke[0]
                            } return VV[ke[6]] > -ke[0] && VV[ke[70]].push((VV[-ke[69]] | VV[ke[6]] << VV[ke[20]]) & ke[10]), le(VV[ke[70]])
                      }

                      function FV(...VV) {
                        return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = GV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                      }
                      throw Error(FV(97) + FV(98) + FV(99) + VV[ke[2]].toString(16).toUpperCase() + (FV(ke[71]) + FV(101) + FV(102) + FV(103)))
                    }
                  }

                  function kV(...GV) {
                    return GV[ke[11]] = ke[1], VV[-ke[61]](GV[ke[2]] >> GV[ke[0]] & ke[19] | ke[72])
                  }

                  function iV(...GV) {
                    return GV[ke[11]] = ke[0], (4294967168 & GV[ke[2]]) == ke[2] ? VV[-ke[61]](GV[ke[2]]) : (GV[-ke[73]] = "", (4294965248 & GV[ke[2]]) == ke[2] ? GV[-ke[73]] = VV[-ke[61]](GV[ke[2]] >> ke[20] & ke[74] | ke[58]) : (4294901760 & GV[ke[2]]) == ke[2] ? ye(FV(GV[ke[2]]), GV[-ke[73]] = VV[-ke[61]](GV[ke[2]] >> ke[18] & ke[75] | ke[86]), GV[-ke[73]] += kV(GV[ke[2]], ke[20])) : (4292870144 & GV[ke[2]]) == ke[2] && ye(GV[-ke[73]] = VV[-ke[61]](GV[ke[2]] >> ke[76] & ke[22] | ke[87]), GV[-ke[73]] += kV(GV[ke[2]], ke[18]), GV[-ke[73]] += kV(GV[ke[2]], ke[20])), GV[-ke[73]] += VV[-ke[61]](GV[ke[2]] & ke[19] | ke[72]), GV[-ke[73]])
                  }

                  function lV(...GV) {
                    if (GV[ke[11]] = ke[2], VV[-ke[80]] >= VV[ke[25]]) {
                      function FV(...VV) {
                        for (ye(VV[ke[11]] = ke[0], VV[ke[82]] = '@)4N9fk5wI:|3QvYbGxdp7nc,SAP"8as#g.B6;^O2e$(VtJz}L`y&%<mK?C+XDiF/HM!RjW0{1Uro=hu[]*TEl~_q>Z', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[ke[24]].length, VV[ke[41]] = [], VV[ke[26]] = ke[2], VV[-ke[84]] = ke[2], VV[ke[83]] = -ke[0]), VV[-ke[81]] = ke[2]; VV[-ke[81]] < VV[ke[25]]; VV[-ke[81]]++)
                          if (VV[ke[5]] = VV[ke[82]].indexOf(VV[ke[24]][VV[-ke[81]]]), VV[ke[5]] !== -ke[0])
                            if (VV[ke[83]] < ke[2]) VV[ke[83]] = VV[ke[5]];
                            else {
                              ye(VV[ke[83]] += VV[ke[5]] * ke[29], VV[ke[26]] |= VV[ke[83]] << VV[-ke[84]], VV[-ke[84]] += (VV[ke[83]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                              do {
                                ye(VV[ke[41]].push(VV[ke[26]] & ke[10]), VV[ke[26]] >>= ke[3], VV[-ke[84]] -= ke[3])
                              } while (VV[-ke[84]] > ke[22]);
                              VV[ke[83]] = -ke[0]
                            } return VV[ke[83]] > -ke[0] && VV[ke[41]].push((VV[ke[26]] | VV[ke[83]] << VV[-ke[84]]) & ke[10]), le(VV[ke[41]])
                      }

                      function kV(...VV) {
                        return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = FV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                      }
                      throw Error(kV(104))
                    }
                    if (ye(GV[ke[37]] = VV[ke[14]][VV[-ke[80]]] & ke[10], VV[-ke[80]]++), (GV[ke[37]] & ke[58]) == ke[72]) return GV[ke[37]] & ke[19];
                    throw Error(function(...VV) {
                      return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                        for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = '$MVbEgYZ.@zG<q?mcSni!v6/t_ux%W(^:K#T+&`y"Q*Dks)N4woJ1FB537}Aj>|;9IHCe~]Of8[r=ha0{RldXp2LU,P', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[78]] = VV[ke[1]].length, VV[ke[41]] = [], VV[ke[30]] = ke[2], VV[ke[20]] = ke[2], VV[-ke[79]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[78]]; VV[ke[27]]++)
                          if (VV[ke[46]] = VV[ke[37]].indexOf(VV[ke[1]][VV[ke[27]]]), VV[ke[46]] !== -ke[0])
                            if (VV[-ke[79]] < ke[2]) VV[-ke[79]] = VV[ke[46]];
                            else {
                              ye(VV[-ke[79]] += VV[ke[46]] * ke[29], VV[ke[30]] |= VV[-ke[79]] << VV[ke[20]], VV[ke[20]] += (VV[-ke[79]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                              do {
                                ye(VV[ke[41]].push(VV[ke[30]] & ke[10]), VV[ke[30]] >>= ke[3], VV[ke[20]] -= ke[3])
                              } while (VV[ke[20]] > ke[22]);
                              VV[-ke[79]] = -ke[0]
                            } return VV[-ke[79]] > -ke[0] && VV[ke[41]].push((VV[ke[30]] | VV[-ke[79]] << VV[ke[20]]) & ke[10]), le(VV[ke[41]])
                      }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                    }(105))
                  }

                  function fV(...GV) {
                    if (GV[ke[11]] = ke[2], ye(GV[ke[14]] = ke[17], GV[ke[0]] = ke[17], GV[ke[31]] = ke[17], GV[ke[6]] = ke[17], GV[ke[27]] = ke[17]), VV[-ke[80]] > VV[ke[25]]) {
                      function kV(VV) {
                        var GV, FV, kV, iV, lV, fV, KV;
                        for (ye(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = ke[2], lV = ke[2], fV = -ke[0]), KV = ke[2]; KV < FV; KV++) {
                          var yV = 'f#evZN<s9!MGRh(on`$bSBJC&OUdl|uE>mD%?5pI{tPcTA~3]=aL*XFg."HrzKqiQ:VyW61@,};kY8^x+w/20)47[_j'.indexOf(GV[KV]);
                          if (yV !== -ke[0])
                            if (fV < ke[2]) fV = yV;
                            else {
                              ye(fV += yV * ke[29], iV |= fV << lV, lV += (fV & ke[32]) > ke[33] ? ke[34] : ke[35]);
                              do {
                                ye(kV.push(iV & ke[10]), iV >>= ke[3], lV -= ke[3])
                              } while (lV > ke[22]);
                              fV = -ke[0]
                            }
                        }
                        return fV > -ke[0] && kV.push((iV | fV << lV) & ke[10]), le(kV)
                      }

                      function iV(...VV) {
                        return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = kV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                      }
                      throw Error(iV(106))
                    }
                    if (VV[-ke[80]] == VV[ke[25]]) return ke[90];
                    if (ye(GV[ke[14]] = VV[ke[14]][VV[-ke[80]]] & ke[10], VV[-ke[80]]++), (GV[ke[14]] & ke[72]) == ke[2]) return GV[ke[14]];
                    if ((GV[ke[14]] & ke[86]) == ke[58]) {
                      if (ye(GV[ke[0]] = lV(), GV[ke[27]] = (GV[ke[14]] & ke[74]) << ke[20] | GV[ke[0]]), GV[ke[27]] >= ke[72]) return GV[ke[27]];
                      {
                        function fV(VV) {
                          var GV, FV, kV, iV, lV, fV, KV;
                          for (ye(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = ke[2], lV = ke[2], fV = -ke[0]), KV = ke[2]; KV < FV; KV++) {
                            var yV = '~P[HAwBV:]#NR,8zCI+XL6pO"*52EmGrv(l)u{ioe3nx@Y&fDh1kT>W4=_Ug;JyjbF.K}tZasM0%dcSQ!7/9q$|<`^?'.indexOf(GV[KV]);
                            if (yV !== -ke[0])
                              if (fV < ke[2]) fV = yV;
                              else {
                                ye(fV += yV * ke[29], iV |= fV << lV, lV += (fV & ke[32]) > ke[33] ? ke[34] : ke[35]);
                                do {
                                  ye(kV.push(iV & ke[10]), iV >>= ke[3], lV -= ke[3])
                                } while (lV > ke[22]);
                                fV = -ke[0]
                              }
                          }
                          return fV > -ke[0] && kV.push((iV | fV << lV) & ke[10]), le(kV)
                        }

                        function KV(...VV) {
                          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = fV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                        }
                        throw Error(KV(ke[70]))
                      }
                    }
                    if ((GV[ke[14]] & ke[87]) == ke[86]) {
                      if (ye(GV[ke[0]] = lV(), GV[ke[31]] = lV(), GV[ke[27]] = (GV[ke[14]] & ke[75]) << ke[18] | GV[ke[0]] << ke[20] | GV[ke[31]]), GV[ke[27]] >= 2048) return FV(GV[ke[27]]), GV[ke[27]];
                      {
                        function yV(...VV) {
                          for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = '1EfHOtoRuK([!8,FGxXDCqU6sb9:y>Npderli0?Y5$vc.wWnL<zIV;jmB4Ag7]~@&^+J2Q|/_"#PSMha{%3=*T}Zk`)', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[-ke[88]] = [], VV[ke[30]] = ke[2], VV[ke[31]] = ke[2], VV[ke[22]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[13]]; VV[ke[27]]++)
                            if (VV[ke[5]] = VV[ke[37]].indexOf(VV[ke[24]][VV[ke[27]]]), VV[ke[5]] !== -ke[0])
                              if (VV[ke[22]] < ke[2]) VV[ke[22]] = VV[ke[5]];
                              else {
                                ye(VV[ke[22]] += VV[ke[5]] * ke[29], VV[ke[30]] |= VV[ke[22]] << VV[ke[31]], VV[ke[31]] += (VV[ke[22]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                                do {
                                  ye(VV[-ke[88]].push(VV[ke[30]] & ke[10]), VV[ke[30]] >>= ke[3], VV[ke[31]] -= ke[3])
                                } while (VV[ke[31]] > ke[22]);
                                VV[ke[22]] = -ke[0]
                              } return VV[ke[22]] > -ke[0] && VV[-ke[88]].push((VV[ke[30]] | VV[ke[22]] << VV[ke[31]]) & ke[10]), le(VV[-ke[88]])
                        }

                        function IV(...VV) {
                          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = yV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                        }
                        throw Error(IV(108))
                      }
                    }
                    if ((248 & GV[ke[14]]) == ke[87] && (ye(GV[ke[0]] = lV(), GV[ke[31]] = lV(), GV[ke[6]] = lV(), GV[ke[27]] = (GV[ke[14]] & ke[22]) << ke[76] | GV[ke[0]] << ke[18] | GV[ke[31]] << ke[20] | GV[ke[6]]), GV[ke[27]] >= ke[64] && GV[ke[27]] <= 1114111)) return GV[ke[27]];
                    throw Error(function(...VV) {
                      return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                        for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = 'HVizjLqUfM4ZyS}5/AWs=rOPuJBC9g?K$.~<IlDmXvwhGaQkE"|7>RxF]ecp1N;#Tt6b*8:Yn3@_od{02^![(),&%`+', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[1]].length, VV[ke[41]] = [], VV[ke[7]] = ke[2], VV[ke[20]] = ke[2], VV[ke[22]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[13]]; VV[ke[27]]++)
                          if (VV[ke[85]] = VV[ke[37]].indexOf(VV[ke[1]][VV[ke[27]]]), VV[ke[85]] !== -ke[0])
                            if (VV[ke[22]] < ke[2]) VV[ke[22]] = VV[ke[85]];
                            else {
                              ye(VV[ke[22]] += VV[ke[85]] * ke[29], VV[ke[7]] |= VV[ke[22]] << VV[ke[20]], VV[ke[20]] += (VV[ke[22]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                              do {
                                ye(VV[ke[41]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[20]] -= ke[3])
                              } while (VV[ke[20]] > ke[22]);
                              VV[ke[22]] = -ke[0]
                            } return VV[ke[22]] > -ke[0] && VV[ke[41]].push((VV[ke[7]] | VV[ke[22]] << VV[ke[20]]) & ke[10]), le(VV[ke[41]])
                      }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                    }(ke[101]))
                  }
                  VV[ke[11]] = ke[0], VV[-ke[61]] = String.fromCharCode, ye(VV[ke[14]] = ke[17], VV[ke[25]] = ke[17], VV[-ke[80]] = ke[17]), ye(VV[ke[2]].version = function(...VV) {
                    return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                      for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = 'ASGJHu8"?[jgvX>qWLU2i#{zr1Mo*Bwy7^N+d4Cb5)tI,6px0&]a_D(Phs9=/n!ZcVmEYT<;kK.fl$e:@%OF3}R`~|Q', VV[ke[57]] = "" + (VV[ke[2]] || ""), VV[ke[58]] = VV[ke[57]].length, VV[ke[41]] = [], VV[ke[60]] = ke[2], VV[ke[20]] = ke[2], VV[-ke[59]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[58]]; VV[ke[27]]++)
                        if (VV[ke[5]] = VV[ke[37]].indexOf(VV[ke[57]][VV[ke[27]]]), VV[ke[5]] !== -ke[0])
                          if (VV[-ke[59]] < ke[2]) VV[-ke[59]] = VV[ke[5]];
                          else {
                            ye(VV[-ke[59]] += VV[ke[5]] * ke[29], VV[ke[60]] |= VV[-ke[59]] << VV[ke[20]], VV[ke[20]] += (VV[-ke[59]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                            do {
                              ye(VV[ke[41]].push(VV[ke[60]] & ke[10]), VV[ke[60]] >>= ke[3], VV[ke[20]] -= ke[3])
                            } while (VV[ke[20]] > ke[22]);
                            VV[-ke[59]] = -ke[0]
                          } return VV[-ke[59]] > -ke[0] && VV[ke[41]].push((VV[ke[60]] | VV[-ke[59]] << VV[ke[20]]) & ke[10]), le(VV[ke[41]])
                    }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                  }(110), VV[ke[2]].encode = function(...VV) {
                    for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = GV(VV[ke[2]]), VV[ke[1]] = VV[ke[0]].length, VV[ke[25]] = -ke[0], VV[ke[41]] = ke[17], VV[ke[77]] = ""); ++VV[ke[25]] < VV[ke[1]];) ye(VV[ke[41]] = VV[ke[0]][VV[ke[25]]], VV[ke[77]] += iV(VV[ke[41]]));
                    return VV[ke[77]]
                  }, VV[ke[2]].decode = function(...FV) {
                    for (ye(FV[ke[11]] = ke[0], VV[ke[14]] = GV(FV[ke[2]]), VV[ke[25]] = VV[ke[14]].length, VV[-ke[80]] = ke[2], FV[ke[37]] = [], FV[ke[89]] = ke[17]);
                      (FV[ke[89]] = fV()) !== ke[90];) FV[ke[37]].push(FV[ke[89]]);
                    return function(...GV) {
                      for (ye(GV[ke[11]] = ke[0], GV[ke[0]] = GV[ke[2]].length, GV[ke[63]] = -ke[0], GV[ke[13]] = ke[17], GV[ke[41]] = ""); ++GV[ke[63]] < GV[ke[0]];) GV[ke[13]] = GV[ke[2]][GV[ke[63]]], GV[ke[13]] > 65535 && ye(GV[ke[13]] -= ke[64], GV[ke[41]] += VV[-ke[61]](GV[ke[13]] >>> ke[65] & ke[62] | ke[66]), GV[ke[13]] = ke[67] | GV[ke[13]] & ke[62]), GV[ke[41]] += VV[-ke[61]](GV[ke[13]]);
                      return GV[ke[41]]
                    }(FV[ke[37]])
                  })
                }(typeof exports === GV(111) + GV(ke[51]) ? this.utf8 = {} : exports)
            }
            iV(96) + "7" in fe && lV(),
              function(...VV) {
                function GV(...VV) {
                  for (ye(VV[ke[11]] = ke[0], VV[ke[37]] = '4ngUSiDNOTJmLboQrMKeEzsYcF]30,By=apk"A#I[V}+8~xW<)5$Rw;^>7l_{2:9.%@df!?X/6|`1ChZH&Gqvtuj(*P', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[ke[1]].length, VV[ke[41]] = [], VV[ke[7]] = ke[2], VV[ke[31]] = ke[2], VV[ke[6]] = -ke[0]), VV[-ke[104]] = ke[2]; VV[-ke[104]] < VV[ke[25]]; VV[-ke[104]]++)
                    if (VV[ke[5]] = VV[ke[37]].indexOf(VV[ke[1]][VV[-ke[104]]]), VV[ke[5]] !== -ke[0])
                      if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[5]];
                      else {
                        ye(VV[ke[6]] += VV[ke[5]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[31]], VV[ke[31]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                        do {
                          ye(VV[ke[41]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[31]] -= ke[3])
                        } while (VV[ke[31]] > ke[22]);
                        VV[ke[6]] = -ke[0]
                      } return VV[ke[6]] > -ke[0] && VV[ke[41]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[31]]) & ke[10]), le(VV[ke[41]])
                }

                function FV(...VV) {
                  return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = GV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
                }
                VV[ke[11]] = ke[2], FV(122) + "V" in fe && kV();

                function kV(...VV) {
                  VV[ke[11]] = ke[2]
                }
              }(FV, GV[ke[37]])
          }
          return FV
        }
        fV = Ge[VV] || (Ge[VV] = XV())
      } else {
        function MV(VV) {
          var GV, FV, kV, iV, lV, fV, KV;
          for (ye(GV = "" + (VV || ""), FV = GV.length, kV = [], iV = ke[2], lV = ke[2], fV = -ke[0]), KV = ke[2]; KV < FV; KV++) {
            var yV = 'PHeFULqdoBGnlCthZjNmRADEIpMQXVWJrbkTSuvKOg;<~1w)xsif9?Ya_,[y"`^65&(|}z2{.@:!8*/0+=%]>#$743c'.indexOf(GV[KV]);
            if (yV !== -ke[0])
              if (fV < ke[2]) fV = yV;
              else {
                ye(fV += yV * ke[29], iV |= fV << lV, lV += (fV & ke[32]) > ke[33] ? ke[34] : ke[35]);
                do {
                  ye(kV.push(iV & ke[10]), iV >>= ke[3], lV -= ke[3])
                } while (lV > ke[22]);
                fV = -ke[0]
              }
          }
          return fV > -ke[0] && kV.push((iV | fV << lV) & ke[10]), le(kV)
        }

        function LV(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = MV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }

        function jV(...VV) {
          VV[ke[11]] = ke[2]
        }
        LV(113) in fe && jV(), fV = KV[VV]()
      }
      if (FV === lV(ke[93]) + lV(117)) {
        function RV(...VV) {
          for (ye(VV[ke[11]] = ke[0], VV[ke[101]] = '/NLYXWDdZm6.J%w5V)KCi#3SHe"jo$+,E<~l4;cbIs7a>=:On_8kRg&y[]!B@9{(PAvtu2zQUT?`1xMq^|p0f*rF}hG', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[ke[41]] = [], VV[ke[30]] = ke[2], VV[-ke[104]] = ke[2], VV[-ke[103]] = -ke[0]), VV[ke[102]] = ke[2]; VV[ke[102]] < VV[ke[13]]; VV[ke[102]]++)
            if (VV[ke[46]] = VV[ke[101]].indexOf(VV[ke[24]][VV[ke[102]]]), VV[ke[46]] !== -ke[0])
              if (VV[-ke[103]] < ke[2]) VV[-ke[103]] = VV[ke[46]];
              else {
                ye(VV[-ke[103]] += VV[ke[46]] * ke[29], VV[ke[30]] |= VV[-ke[103]] << VV[-ke[104]], VV[-ke[104]] += (VV[-ke[103]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                do {
                  ye(VV[ke[41]].push(VV[ke[30]] & ke[10]), VV[ke[30]] >>= ke[3], VV[-ke[104]] -= ke[3])
                } while (VV[-ke[104]] > ke[22]);
                VV[-ke[103]] = -ke[0]
              } return VV[-ke[103]] > -ke[0] && VV[ke[41]].push((VV[ke[30]] | VV[-ke[103]] << VV[-ke[104]]) & ke[10]), le(VV[ke[41]])
        }

        function eV(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = RV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }

        function gV(...VV) {
          ye(VV[ke[11]] = ke[2], VV[ke[13]] = function(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[71]] = VV[ke[2]].length, VV[ke[1]] = [], VV[ke[13]] = ke[2], VV[-ke[87]] = ke[2], VV[ke[2]].sort(((VV, GV) => VV - GV))), VV[ke[30]] = ke[2]; VV[ke[30]] < VV[ke[71]]; VV[ke[30]]++)
              if (!(VV[ke[30]] > ke[2] && VV[ke[2]][VV[ke[30]]] === VV[ke[2]][VV[ke[30]] - ke[0]]))
                for (ye(VV[ke[13]] = VV[ke[30]] + ke[0], VV[-ke[87]] = VV[ke[71]] - ke[0]); VV[ke[13]] < VV[-ke[87]];)
                  if (VV[ke[2]][VV[ke[30]]] + VV[ke[2]][VV[ke[13]]] + VV[ke[2]][VV[-ke[87]]] < ke[2]) VV[ke[13]]++;
                  else if (VV[ke[2]][VV[ke[30]]] + VV[ke[2]][VV[ke[13]]] + VV[ke[2]][VV[-ke[87]]] > ke[2]) VV[-ke[87]]--;
            else {
              for (VV[ke[1]].push([VV[ke[2]][VV[ke[30]]], VV[ke[2]][VV[ke[13]]], VV[ke[2]][VV[-ke[87]]]]); VV[ke[13]] < VV[-ke[87]] && VV[ke[2]][VV[ke[13]]] === VV[ke[2]][VV[ke[13]] + ke[0]];) VV[ke[13]]++;
              for (; VV[ke[13]] < VV[-ke[87]] && VV[ke[2]][VV[-ke[87]]] === VV[ke[2]][VV[-ke[87]] - ke[0]];) VV[-ke[87]]--;
              ye(VV[ke[13]]++, VV[-ke[87]]--)
            }
            return VV[ke[1]]
          }, console.log(VV[ke[13]]))
        }
        return eV(118) + "m" in fe && gV(), {
          [eV(ke[69]) + eV(120)]: fV
        }
      } {
        function YV(...VV) {
          var GV;
          ye(VV[ke[11]] = ke[2], GV = function(...VV) {
            ye(VV[ke[11]] = ke[0], this.capacity = VV[ke[2]], this.length = ke[2], this.map = {}, this.head = ke[49], this.tail = ke[49])
          }, GV.prototype.get = function(...VV) {
            var GV;
            return ye(VV[ke[11]] = ke[0], GV = this.map[VV[ke[2]]]), GV ? (this.remove(GV), this.insert(GV.key, GV.val), GV.val) : -ke[0]
          }, GV.prototype.put = function(...VV) {
            ye(VV[ke[11]] = ke[1], this.map[VV[ke[2]]] ? (this.remove(this.map[VV[ke[2]]]), this.insert(VV[ke[2]], VV[ke[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(VV[ke[2]], VV[ke[0]])) : (this.insert(VV[ke[2]], VV[ke[0]]), this.length++))
          }, GV.prototype.remove = function(...VV) {
            ye(VV[ke[11]] = ke[0], VV[ke[0]] = VV[ke[2]].prev, VV[ke[105]] = VV[ke[2]].next), VV[ke[105]] && (VV[ke[105]].prev = VV[ke[0]]), VV[ke[0]] && (VV[ke[0]].next = VV[ke[105]]), this.head === VV[ke[2]] && (this.head = VV[ke[105]]), this.tail === VV[ke[2]] && (this.tail = VV[ke[0]]), delete this.map[VV[ke[2]].key]
          }, GV.prototype.insert = function(...VV) {
            ye(VV[ke[11]] = ke[1], VV[ke[106]] = new List(VV[ke[2]], VV[ke[0]]), this.tail ? (this.tail.next = VV[ke[106]], VV[ke[106]].prev = this.tail, this.tail = VV[ke[106]]) : (this.tail = VV[ke[106]], this.head = VV[ke[106]]), this.map[VV[ke[2]]] = VV[ke[106]])
          }, console.log(GV))
        }
        return lV(ke[127]) in fe && YV(), fV
      }
    }

    function ye() {
      ye = function() {}
    }
    ye(nR = {}, xR = ["~Jo(j5]7FF)Oir0le:VIwIYA8{;O=N)WRhwhu8ccaJ.B7=J}", 'K"]J}s6q5S(n"8k', '|Myw{Na+&qnOq%3~B3%`cce(B%ELh2G3aF%<k+mAR"WMydBlsuG', "am?Os}Fo", ')r._>6&nI"d`tb7!Ap*hi.I)_z7OR8J}y0d08R%G', '/SJwqO]dki"C!=r!r)1,9RZWwBDy0.y@Bh~I3Wj+<yhlo', "Vwx`nIW^zE|%2%U3_uj=}3i)G%tO#%J,j;ZY%}]", "P0>hqj=ASc4YM}|AMhM", "CR!kLp}ovJoJ<b8_+;._I6I7MJIl}8b[@uzQ", '!1^`J:,Fzq`"(UU7nf$jZy)W3Ei;t=fn', "#0y`R)A$A@oCb%5rom~C!57v,l%Lnj;[f]", ">X}_K>yq4Bf`{0r_}pr<Pe8P[hWy:=]ugW!Cu!S)#qg;5iJ.BnwJyCL^U", "!:G<W5J$4#$YHM", "e1z,X}]", "}P~hw^?7:z$`3axl>y9UaRqQm%GIo", "*19r1%/<Oi0dK0lWmppXS8$FJ61L]", "]F)Qc#J#TiN`h8`}*%[`#9?vLpKlc2},j4=eNjWW@ppYWa", "HpzOxe5pK#~f7s=DO[i6sd|QWc|v$%@==nNH", "~;K^(+d7C@^_kU", "CR+QkOF!Ep6,0r+bJo", ".%}?*YU>[P", "r)0hTyMqfVQbk3U{ne@X0#nA*h^L1N_!*e}a", "mJ5#16kdlh1~YaollXG<G#]7)z(f{r7!7)$kE};c+{<CQjj[{p&O#FYQa", "i),^LvrE*JWkFik", ">Y0Y|Id+3q[CVsau#:A5G[@QzcG=(UHlCR7Yd[]", "0RSmkR:G({n@Y7d~(%B#p%X!vpOHKd%v@XUknsEP>P8dYC.72yFh|y>q9E~Mo", '<PI_d%o##h%lR>R7;n"`QK{A<B{kD2R?{Xm(R:xp%"ea5r*v^[:JJv)G', "u@J(t3*A&{.MCMEl3nte~.bv*%jO`~[3a<M", "~JrXY6y5<y[=PNl;vh)mj8/<sH^z:=B3!pI_d:e(6c(Xd~V", "9iqkX)O)>hrC:b!7|}!wM)I)TR~cl2(", "9d(6ECApOyZ>=iLWF(G", "|4#,{RAo", '#:G`[YQqF#9U"G@}{%qe}!i)?lJ25r&=);Y(', "]J<Q31jE8P", "(pdJDYc?Ty%L7MNWY;aUdv]7{hqK[ii{hibIqpDl7fqfy.&=AR0^P$3!1{", "W(Z(;I,>jhl5f%7!;h~wA2]", "GP7?rO25TR<,zb<?<;w(69l7sB!M^Mt{zPGw>vt?}q", "keE(lvU|/fSS27=!op7?@^Q#mp}YA~$~rf1Q", 'NymwZpi7dEwC"V,?lF+^Bel7hE=@HMa@M%!C|j+RD;', ':3|aDho!$qeY!d$~c3&0Ah,su"*=tyzWQ0R_G>WPVF(nvNq}E:0hq', "Nf_`Y$2$A@pwW=Mv5R%QQ>M|ElKSFcn!Yy}m?I>pvE9P}rb}^MqQ", "%rcX43#o>hx`D3&_QP,m3yHE$qZd&a", "+MQ^?2u$vEl[bNQ,uevea%d(nquih~/n", "K[Tw4SPG{%%^by8[m]", "S@~(sc|!/RtB2a*DTYi^L0LPORr;ni=A", "w3I0t1]", "2J4,Q#Gc<y@8o", '.;[Xrh5oI#A^pb4=0"OU0%IlC@syQra,3<?,uL;+BhhYn=#_GF7m5.~s)z', ')3~?}3_HLV3KOy.~:[Sh|j^c{Jc"UCQ3Sh|mee9+{puiT>C,', "Sn$en.v^ARrcY%e.B_W?mmQFopEB3:=<XPlwa%))#{8#7M%nyROUY><Qg{u6o", "%nR_y}PG", "}h]JSKhl3{|e%Cz_5;I_v2o$(", "APGw~s>X>P*z&vKrz;r5kR]", "E,MCI>V$bl;:(U8_NM8XuF4$7;8F@%brSrg^%ctPlJZ%pCx~#JeXu3]", '`(E(uh)GYiK"p%RD', '9:LmT.zs"fNU2%A,8(haVp@$W;m".3z=eSo=B>up(', "%@46^9!s@P4", "L(wY!WUQkf+gsiK=E[<Q", "R@Ue+*B)E%BLSy^[0iFJQjWP%HjRi3*n<hE(", "QF1r&*+[.qJqby~A?P}aj`C+[P0a5dx3Z_#k)LpFgcv,&a", '31$OSXm5`#%"&%P{:3rX+$O+6qt', ";ekCv&fXOH?ODr%![1fXMe(DQko1rG%nN:G", '5ndaqj&&!{r;"rJ,B]', "p1MwALKo", "cy/hwI]", "wudaQeLPlp/eo3irQ0oXlOponc_q0iM3Z_#,AF`p@P~", '|_na}&^e+Ecd{8MuyR|mvs(7wBq[PVW3"o', "Xh=ws`^ee;<cM8:r711ea[YQwB1zo", "%Ro=aKS?fl|epqwn`4(*[mBlu;b3BmS[SX0(5N)PX{H:=8_DXrvkDSPG", "pyYH;.Z):VtBi>k~9d$ea#;)@PS", "^;+abNPcCqPC}i~AX(_<IvpsaJ", "dJ9rIv]", "`S+aE62s5H;3si(uN;ZY`>IWKlaXo", "yhkwG[8LMpxL~mG7A0_`#9Uo%@X", "QeEm%cDG", "pio=#8vlcfJ:(3P", "e1o?h`4F{pFd{i5r", "F@3e8I5o", "BX.,`>;G", 'z"5j~[{s', "*k#EGi0f", "w(zSp~m", "Jpb#Z", "D:k0<CnR", "v7)HX%m", "AXjvQAQG", "P:Z)@kvm", "e7OJ)b*f", "U1_At", "W2mCvCpu", "l`n7B!gs", "7wN7Z", "]m@QZN~P", "X{dVf:HP", "L]x0B_^P", "2B;OQf,c", "`]s<{qb!", "Sxo%unqc", "}1v_z[Bc", "Dd%YxHi", "MYml`_&c", 'YU/pw"Ic', "9$v:2n<c", "9$9%Y", "G2T#poU,FfH[.DB|L2asDE@", 'S"d:!=[t9oAHawZ&ujJ.m[iR;gI{#><', "`{2>SY;&iN:+DK%G={uEK0f", 'Ie9vLd0"b1g.ShV{5;k:z0X7jwF!lJR', "x5=dCS#s&zg+h<R097IuF#D%@t^{r]!", "AX[$=o@uT|x9$p*sFZ[f$Y;uoA|", "Rb{&@^A", "/aXnO;Jk", "Pd4m", "}u=W3#_e", ",}Tr;+Re", "~j^Ah2T{", "%FpG:bRf", "[tFl6", "l&y&T{.N", "o:rRzy]N", "9A%ye", "lwahBg1s", "3Y4BxCdn", ",X[![Iws", ":z:%Ivns", "))E!pM0w9l", "t/kY.0.F", "sgab!~u", "YxPz,.E2R", "sgab!~fB", "_!DP", "}%+3g}<P", "xFoagm{P", ":0`yugb", 'N3>,"fH`', "!s}n|O4`", "xLMm`c{4", "8<%odtH@", "8MG7", "v:?4DRtx", "TlNQ|s{Cx2ugx", "A*BI|s#/", '"!~,']), ye(sR = function(...VV) {
      ye(VV[ke[11]] = ke[2], VV[-ke[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], VV[-ke[12]] = ke[17], VV[ke[13]] = []);
      try {
        ye(VV[-ke[12]] = Object, VV[ke[13]][ke[23]]("".__proto__.constructor.name))
      } catch (xR) {}
      VV: for (VV[ke[14]] = ke[2]; VV[ke[14]] < VV[-ke[15]][ke[11]]; VV[ke[14]]++) try {
        for (VV[-ke[12]] = VV[-ke[15]][VV[ke[14]]](), VV[ke[7]] = ke[2]; VV[ke[7]] < VV[ke[13]][ke[11]]; VV[ke[7]]++)
          if (typeof VV[-ke[12]][VV[ke[13]][VV[ke[7]]]] === ke[16]) continue VV;
        return VV[-ke[12]]
      } catch (xR) {}
      return VV[-ke[12]] || this
    }() || {}, NR = sR.TextDecoder, zR = sR.Uint8Array, bR = sR[ke[126]], hR = sR.String || String, QR = sR.Array || Array, Ve = function(...VV) {
      return ye(VV[ke[11]] = ke[2], VV[ke[18]] = new QR(ke[72]), VV[ke[24]] = hR[ke[21]] || hR.fromCharCode, VV[ke[1]] = []),
        function(...GV) {
          for (ye(GV[ke[11]] = ke[0], GV[ke[0]] = ke[17], GV[ke[1]] = ke[17], GV[ke[13]] = GV[ke[2]][ke[11]], VV[ke[1]][ke[11]] = ke[2]), GV[ke[14]] = ke[2]; GV[ke[14]] < GV[ke[13]];) ye(GV[ke[1]] = GV[ke[2]][GV[ke[14]]++], GV[ke[1]] <= ke[118] ? GV[ke[0]] = GV[ke[1]] : GV[ke[1]] <= ke[12] ? GV[ke[0]] = (GV[ke[1]] & ke[74]) << ke[20] | GV[ke[2]][GV[ke[14]]++] & ke[19] : GV[ke[1]] <= 239 ? GV[ke[0]] = (GV[ke[1]] & ke[75]) << ke[18] | (GV[ke[2]][GV[ke[14]]++] & ke[19]) << ke[20] | GV[ke[2]][GV[ke[14]]++] & ke[19] : hR[ke[21]] ? GV[ke[0]] = (GV[ke[1]] & ke[22]) << ke[76] | (GV[ke[2]][GV[ke[14]]++] & ke[19]) << ke[18] | (GV[ke[2]][GV[ke[14]]++] & ke[19]) << ke[20] | GV[ke[2]][GV[ke[14]]++] & ke[19] : (GV[ke[0]] = ke[19], GV[ke[14]] += ke[25]), VV[ke[1]][ke[23]](VV[ke[18]][GV[ke[0]]] || (VV[ke[18]][GV[ke[0]]] = VV[ke[24]](GV[ke[0]]))));
          return VV[ke[1]].join("")
        }
    }()), ie(77) + "j" in fe && function(...VV) {
      VV[ke[11]] = ke[2]
    }(), ye(Ge = Object[ie(78)](ke[49]), Fe = void 0), (() => {
      function VV(...VV) {
        return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
          for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = 'bFs+`p_cji91B4r=@R#Zla|[C?JK!%wEnq0&v}SWd5U)OXHktPGL3(mh7/eV{2~oTz*D$g>.MA":YyIx6NQ8u],^;<f', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[1]].length, VV[ke[41]] = [], VV[ke[7]] = ke[2], VV[ke[107]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[108]] = ke[2]; VV[ke[108]] < VV[ke[13]]; VV[ke[108]]++)
            if (VV[ke[5]] = VV[ke[0]].indexOf(VV[ke[1]][VV[ke[108]]]), VV[ke[5]] !== -ke[0])
              if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[5]];
              else {
                ye(VV[ke[6]] += VV[ke[5]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[107]], VV[ke[107]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                do {
                  ye(VV[ke[41]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[107]] -= ke[3])
                } while (VV[ke[107]] > ke[22]);
                VV[ke[6]] = -ke[0]
              } return VV[ke[6]] > -ke[0] && VV[ke[41]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[107]]) & ke[10]), le(VV[ke[41]])
        }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
      } [][ke[11]] = ke[2], VV(123) in fe && function(...VV) {
        ye(VV[ke[11]] = ke[2], VV[ke[24]] = function(...VV) {
          for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = ke[2], VV[ke[109]] = {}, VV[-ke[110]] = ke[2], VV[ke[41]] = ke[2], VV[ke[30]] = ke[2], VV[ke[31]] = VV[ke[2]].length), VV[ke[6]] = ke[2]; VV[ke[6]] < VV[ke[31]]; VV[ke[6]]++) {
            for (ye(VV[ke[109]] = {}, VV[-ke[110]] = ke[2], VV[ke[41]] = ke[0]), VV[ke[27]] = VV[ke[6]] + ke[0]; VV[ke[27]] < VV[ke[31]]; VV[ke[27]]++) VV[ke[2]][VV[ke[6]]].x !== VV[ke[2]][VV[ke[27]]].x || VV[ke[2]][VV[ke[6]]].y !== VV[ke[2]][VV[ke[27]]].y ? (VV[ke[2]][VV[ke[6]]].y === VV[ke[2]][VV[ke[27]]].y ? VV[ke[30]] = Number.MAX_SAFE_INTEGER : VV[ke[30]] = (VV[ke[2]][VV[ke[6]]].x - VV[ke[2]][VV[ke[27]]].x) / (VV[ke[2]][VV[ke[6]]].y - VV[ke[2]][VV[ke[27]]].y), VV[ke[109]][VV[ke[30]]] || (VV[ke[109]][VV[ke[30]]] = ke[2]), ye(VV[ke[109]][VV[ke[30]]]++, VV[-ke[110]] = Math.max(VV[-ke[110]], VV[ke[109]][VV[ke[30]]]))) : VV[ke[41]]++;
            ye(VV[-ke[110]] += VV[ke[41]], VV[ke[0]] = Math.max(VV[ke[0]], VV[-ke[110]]))
          }
          return VV[ke[0]]
        }, console.log(VV[ke[24]]))
      }(), ye(PR = (...GV) => {
        function FV(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = 'Y`yuU1<R/,X;]gGe&!I(7qZA>~o|M6pz"5^OdQr?s.Fjvxw%l*T3=8[:D+${_40#2L)@}m9fiJPKhnaHcVWbEtNkSBC', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[111]] = VV[ke[24]].length, VV[-ke[113]] = [], VV[ke[7]] = ke[2], VV[ke[31]] = ke[2], VV[-ke[112]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[111]]; VV[ke[27]]++)
              if (VV[ke[46]] = VV[ke[0]].indexOf(VV[ke[24]][VV[ke[27]]]), VV[ke[46]] !== -ke[0])
                if (VV[-ke[112]] < ke[2]) VV[-ke[112]] = VV[ke[46]];
                else {
                  ye(VV[-ke[112]] += VV[ke[46]] * ke[29], VV[ke[7]] |= VV[-ke[112]] << VV[ke[31]], VV[ke[31]] += (VV[-ke[112]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                  do {
                    ye(VV[-ke[113]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[31]] -= ke[3])
                  } while (VV[ke[31]] > ke[22]);
                  VV[-ke[112]] = -ke[0]
                } return VV[-ke[112]] > -ke[0] && VV[-ke[113]].push((VV[ke[7]] | VV[-ke[112]] << VV[ke[31]]) & ke[10]), le(VV[-ke[113]])
          }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }
        GV[ke[11]] = ke[0], VV(124) + "D" in fe && function(...VV) {
          ye(VV[ke[11]] = ke[2], VV[-ke[114]] = function(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = VV[ke[2]].length, VV[ke[24]] = [], VV[-ke[77]] = ke[2], VV[ke[14]] = ke[2], VV[ke[2]].sort(((VV, GV) => VV - GV))), VV[ke[115]] = ke[2]; VV[ke[115]] < VV[ke[0]]; VV[ke[115]]++)
              if (!(VV[ke[115]] > ke[2] && VV[ke[2]][VV[ke[115]]] === VV[ke[2]][VV[ke[115]] - ke[0]]))
                for (ye(VV[-ke[77]] = VV[ke[115]] + ke[0], VV[ke[14]] = VV[ke[0]] - ke[0]); VV[-ke[77]] < VV[ke[14]];)
                  if (VV[ke[2]][VV[ke[115]]] + VV[ke[2]][VV[-ke[77]]] + VV[ke[2]][VV[ke[14]]] < ke[2]) VV[-ke[77]]++;
                  else if (VV[ke[2]][VV[ke[115]]] + VV[ke[2]][VV[-ke[77]]] + VV[ke[2]][VV[ke[14]]] > ke[2]) VV[ke[14]]--;
            else {
              for (VV[ke[24]].push([VV[ke[2]][VV[ke[115]]], VV[ke[2]][VV[-ke[77]]], VV[ke[2]][VV[ke[14]]]]); VV[-ke[77]] < VV[ke[14]] && VV[ke[2]][VV[-ke[77]]] === VV[ke[2]][VV[-ke[77]] + ke[0]];) VV[-ke[77]]++;
              for (; VV[-ke[77]] < VV[ke[14]] && VV[ke[2]][VV[ke[14]]] === VV[ke[2]][VV[ke[14]] - ke[0]];) VV[ke[14]]--;
              ye(VV[-ke[77]]++, VV[ke[14]]--)
            }
            return VV[ke[24]]
          }, console.log(VV[-ke[114]]))
        }();
        const kV = function(VV) {
            var GV;
            return {
              meta: {
                ...VV.meta,
                formatVersion: 9,
                variation: null !== (GV = VV.meta.variation) && void 0 !== GV ? GV : null
              },
              initialChunks: VV.initialChunks.map((VV => ({
                chunkPos: VV.chunkPos,
                rle: YR(VV.rle),
                sharedBlockData: tR("sharedBlockData", VV.sharedBlockData)
              }))),
              ticks: VV.ticks.map(vR),
              editState: VV.editState
            }
          }(GV[ke[2]]),
          iV = Uj(9);
        GV[ke[37]] = ke[17];
        try {
          GV[ke[37]] = iV[VV(ke[4])](kV)
        } catch (Ge) {
          function yV(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = 'uB7"k=RQHPUW|l?;K&8t,>^v2wpm*hz5:#4cCe_{D+L!ZjMJ/`ygafxY3)N6]@}(di1%sG9IX$E0.bVr~SF<qTA[nOo', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[ke[115]] = [], VV[ke[7]] = ke[2], VV[ke[20]] = ke[2], VV[ke[116]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[13]]; VV[ke[27]]++)
              if (VV[ke[46]] = VV[ke[0]].indexOf(VV[ke[24]][VV[ke[27]]]), VV[ke[46]] !== -ke[0])
                if (VV[ke[116]] < ke[2]) VV[ke[116]] = VV[ke[46]];
                else {
                  ye(VV[ke[116]] += VV[ke[46]] * ke[29], VV[ke[7]] |= VV[ke[116]] << VV[ke[20]], VV[ke[20]] += (VV[ke[116]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                  do {
                    ye(VV[ke[115]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[20]] -= ke[3])
                  } while (VV[ke[20]] > ke[22]);
                  VV[ke[116]] = -ke[0]
                } return VV[ke[116]] > -ke[0] && VV[ke[115]].push((VV[ke[7]] | VV[ke[116]] << VV[ke[20]]) & ke[10]), le(VV[ke[115]])
          }

          function IV(...VV) {
            return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = yV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
          }

          function dV(...VV) {
            function GV() {}
            VV[ke[11]] = ke[2], ye(VV[ke[37]] = function(...VV) {
              for (ye(VV[ke[11]] = ke[1], VV[ke[37]] = ke[2], VV[ke[25]] = ke[2], VV[ke[13]] = new GV(ke[2]), VV[-ke[117]] = VV[ke[13]], VV[ke[7]] = VV[ke[2]], VV[ke[31]] = VV[ke[0]]); VV[ke[7]] !== ke[49] || VV[ke[31]] !== ke[49];) ye(VV[ke[25]] = (VV[ke[7]] ? VV[ke[7]].val : ke[2]) + (VV[ke[31]] ? VV[ke[31]].val : ke[2]) + VV[ke[37]], VV[ke[37]] = Math.floor(VV[ke[25]] / ke[65]), VV[-ke[117]].next = new GV(VV[ke[25]] % ke[65]), VV[-ke[117]] = VV[-ke[117]].next, VV[ke[7]] = VV[ke[7]] ? VV[ke[7]].next : ke[49], VV[ke[31]] = VV[ke[31]] ? VV[ke[31]].next : ke[49]);
              return VV[ke[37]] && (VV[-ke[117]].next = new GV(VV[ke[37]])), VV[ke[13]].next
            }, console.log(VV[ke[37]]))
          }
          throw VV(126) + "k" in fe && dV(), ye(console[IV(ke[118])](kV), iV[IV(ke[72])](kV, {
            [IV(129) + IV(130)](...VV) {
              function GV(...VV) {
                return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
                  for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = '71P`/I[3MjSt;oQlWRT.VJ~%xUD4#Lqry0n^uc<]G,{kA+N?(BEXw}>a"bdfmpHh$@_iKegF:8|*5=9Z)sCvO!6zY2&', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[13]] = VV[ke[24]].length, VV[-ke[121]] = [], VV[ke[7]] = ke[2], VV[ke[120]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[27]] = ke[2]; VV[ke[27]] < VV[ke[13]]; VV[ke[27]]++)
                    if (VV[-ke[119]] = VV[ke[0]].indexOf(VV[ke[24]][VV[ke[27]]]), VV[-ke[119]] !== -ke[0])
                      if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[-ke[119]];
                      else {
                        ye(VV[ke[6]] += VV[-ke[119]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[120]], VV[ke[120]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                        do {
                          ye(VV[-ke[121]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[120]] -= ke[3])
                        } while (VV[ke[120]] > ke[22]);
                        VV[ke[6]] = -ke[0]
                      } return VV[ke[6]] > -ke[0] && VV[-ke[121]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[120]]) & ke[10]), le(VV[-ke[121]])
                }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
              }
              return GV(131) in fe && function(...VV) {
                VV[ke[11]] = ke[2];
                const GV = require("big-integer");
                ye(VV[ke[37]] = class {
                  static randomPrime(...VV) {
                    VV[ke[11]] = ke[0];
                    const FV = GV.one.shiftLeft(VV[ke[2]] - ke[0]),
                      kV = GV.one.shiftLeft(VV[ke[2]]).prev();
                    for (; ke[122];) {
                      let VV = GV.randBetween(FV, kV);
                      if (VV.isProbablePrime(ke[123])) return VV
                    }
                  }
                  static generate(...VV) {
                    VV[ke[11]] = ke[0];
                    const FV = GV(ke[124]);
                    let kV, iV;
                    VV[ke[0]] = ke[17];
                    do {
                      ye(kV = this.randomPrime(VV[ke[2]] / ke[1]), iV = this.randomPrime(VV[ke[2]] / ke[1]), VV[ke[0]] = GV.lcm(kV.prev(), iV.prev()))
                    } while (GV.gcd(FV, VV[ke[0]]).notEquals(ke[0]) || kV.minus(iV).abs().shiftRight(VV[ke[2]] / ke[1] - ke[71]).isZero());
                    return {
                      e: FV,
                      n: kV.multiply(iV),
                      d: FV.modInv(VV[ke[0]])
                    }
                  }
                  static encrypt(...VV) {
                    return VV[ke[11]] = ke[25], GV(VV[ke[2]]).modPow(VV[ke[1]], VV[ke[0]])
                  }
                  static decrypt(...VV) {
                    return VV[ke[11]] = ke[25], GV(VV[ke[2]]).modPow(VV[ke[0]], VV[ke[1]])
                  }
                  static encode(...VV) {
                    VV[ke[11]] = ke[0];
                    const FV = VV[ke[2]].split("").map((VV => VV.charCodeAt())).join("");
                    return GV(FV)
                  }
                  static decode(...VV) {
                    VV[ke[11]] = ke[0];
                    const GV = VV[ke[2]].toString();
                    VV[ke[125]] = "";
                    for (let FV = ke[2]; FV < GV.length; FV += ke[1]) {
                      let kV = Number(GV.substr(FV, ke[1]));
                      kV <= ke[109] ? (VV[ke[125]] += String.fromCharCode(Number(GV.substr(FV, ke[25]))), FV++) : VV[ke[125]] += String.fromCharCode(kV)
                    }
                    return VV[ke[125]]
                  }
                }, module.exports = VV[ke[37]])
              }(), Fe = [VV, {}], Ke(GV(132))
            }
          })), Ge
        }
        const lV = uj(9, GV[ke[37]]),
          fV = EL[ke[126]][VV(133)](ke[41]);
        return fV[FV(134) + FV(135) + "E"](9), EL[ke[126]].concat([fV, lV])
      }, HR = (...VV) => {
        function GV(...VV) {
          return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = function(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[0]] = 'y4@#DNq"7oS;CvaMRpfuUr>}_9J!Exm8^Odk)PIs*nhbj6HB3,eTWwL&$z]K<~A|QYF.g(Zc[l0GiVt2%1:X=/`+?{5', VV[ke[24]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[ke[24]].length, VV[ke[127]] = [], VV[ke[7]] = ke[2], VV[ke[31]] = ke[2], VV[ke[22]] = -ke[0]), VV[ke[128]] = ke[2]; VV[ke[128]] < VV[ke[25]]; VV[ke[128]]++)
              if (VV[ke[46]] = VV[ke[0]].indexOf(VV[ke[24]][VV[ke[128]]]), VV[ke[46]] !== -ke[0])
                if (VV[ke[22]] < ke[2]) VV[ke[22]] = VV[ke[46]];
                else {
                  ye(VV[ke[22]] += VV[ke[46]] * ke[29], VV[ke[7]] |= VV[ke[22]] << VV[ke[31]], VV[ke[31]] += (VV[ke[22]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                  do {
                    ye(VV[ke[127]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[31]] -= ke[3])
                  } while (VV[ke[31]] > ke[22]);
                  VV[ke[22]] = -ke[0]
                } return VV[ke[22]] > -ke[0] && VV[ke[127]].push((VV[ke[7]] | VV[ke[22]] << VV[ke[31]]) & ke[10]), le(VV[ke[127]])
          }(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
        }
        VV[ke[11]] = ke[0], GV(136) + "H" in fe && function(...VV) {
          VV[ke[11]] = ke[2]
        }();
        const FV = GR(VV[ke[2]]);
        if (FV[GV(137) + GV(138)]) {
          function kV(...VV) {
            for (ye(VV[ke[11]] = ke[0], VV[ke[22]] = '7x/v;%_[@`,]5~m!0SpOD1?&(hrN4o{"Q68bCZ9PRWqYnFsX+.=lBw>)M:$z#t*2V|fa}TgEiJyU3Ie^uHLjdGKAk<c', VV[ke[1]] = "" + (VV[ke[2]] || ""), VV[ke[25]] = VV[ke[1]].length, VV[ke[41]] = [], VV[ke[7]] = ke[2], VV[ke[20]] = ke[2], VV[ke[6]] = -ke[0]), VV[ke[3]] = ke[2]; VV[ke[3]] < VV[ke[25]]; VV[ke[3]]++)
              if (VV[ke[5]] = VV[ke[22]].indexOf(VV[ke[1]][VV[ke[3]]]), VV[ke[5]] !== -ke[0])
                if (VV[ke[6]] < ke[2]) VV[ke[6]] = VV[ke[5]];
                else {
                  ye(VV[ke[6]] += VV[ke[5]] * ke[29], VV[ke[7]] |= VV[ke[6]] << VV[ke[20]], VV[ke[20]] += (VV[ke[6]] & ke[32]) > ke[33] ? ke[34] : ke[35]);
                  do {
                    ye(VV[ke[41]].push(VV[ke[7]] & ke[10]), VV[ke[7]] >>= ke[3], VV[ke[20]] -= ke[3])
                  } while (VV[ke[20]] > ke[22]);
                  VV[ke[6]] = -ke[0]
                } return VV[ke[6]] > -ke[0] && VV[ke[41]].push((VV[ke[7]] | VV[ke[6]] << VV[ke[20]]) & ke[10]), le(VV[ke[41]])
          }

          function iV(...VV) {
            return VV[ke[11]] = ke[0], typeof nR[VV[ke[2]]] === ke[16] ? nR[VV[ke[2]]] = kV(xR[VV[ke[2]]]) : nR[VV[ke[2]]]
          }

          function lV(...VV) {
            ye(VV[ke[11]] = ke[2], VV[ke[130]] = function(...GV) {
              return ye(GV[ke[11]] = ke[1], GV[-ke[129]] = [], GV[ke[25]] = GV[ke[2]].length, GV[ke[2]].sort(((VV, GV) => VV - GV)), VV[ke[24]](GV[-ke[129]], [], ke[2], GV[ke[25]], GV[ke[2]], GV[ke[0]])), GV[-ke[129]]
            }, VV[ke[24]] = function(...GV) {
              if (ye(GV[ke[11]] = ke[20], GV[ke[91]] = ke[49]), !(GV[ke[30]] < ke[2])) {
                if (GV[ke[30]] === ke[2]) return GV[ke[2]].push(GV[ke[0]]);
                for (GV[ke[22]] = GV[ke[1]]; GV[ke[22]] < GV[ke[25]] && !(GV[ke[41]][GV[ke[22]]] > GV[ke[30]]); GV[ke[22]]++) GV[ke[22]] > GV[ke[1]] && GV[ke[41]][GV[ke[22]]] === GV[ke[41]][GV[ke[22]] - ke[0]] || ye(GV[ke[91]] = Array.from(GV[ke[0]]), GV[ke[91]].push(GV[ke[41]][GV[ke[22]]]), VV[ke[24]](GV[ke[2]], GV[ke[91]], GV[ke[22]] + ke[0], GV[ke[25]], GV[ke[41]], GV[ke[30]] - GV[ke[41]][GV[ke[22]]]))
              }
            }, console.log(VV[ke[130]]))
          }
          return iV(ke[47]) + "I" in fe && lV(),
            function(VV) {
              var GV, FV, kV, iV, lV;
              const fV = null === (GV = VV.meta) || void 0 === GV ? void 0 : GV.formatVersion;
              if (!(0, VR.f)(fV)) throw new Error(`Unsupported recording format version: ${fV}`);
              if (!Array.isArray(VV.initialChunks) || !Array.isArray(VV.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const yV of VV.ticks)
                if (!Array.isArray(yV.structuralEvents) || !Array.isArray(yV.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const KV = {
                ...VV.meta
              };
              return KV.formatVersion = 9, (0, XG.E)(KV.variation) && delete KV.variation, {
                meta: KV,
                initialChunks: VV.initialChunks.map((VV => {
                  var GV;
                  return {
                    chunkPos: VV.chunkPos,
                    rle: wR(VV.rle),
                    sharedBlockData: null !== (GV = qR("sharedBlockData", VV.sharedBlockData)) && void 0 !== GV ? GV : []
                  }
                })),
                ticks: VV.ticks.map(SR),
                editState: {
                  cameraKeyframes: null !== (FV = null === (kV = VV.editState) || void 0 === kV ? void 0 : kV.cameraKeyframes) && void 0 !== FV ? FV : [],
                  playbackMark: null !== (iV = null === (lV = VV.editState) || void 0 === lV ? void 0 : lV.playbackMark) && void 0 !== iV ? iV : null
                }
              }
            }(Uj(FV[ke[131]])[iV(140)](FV[iV(141) + iV(142)]))
        }
        throw new dR(FV[ke[131]])
      })
    })();
    var Ie = FV(897);
    const de = {
      description: "Bloxd Replay",
      accept: {
        [UL.f]: UL.d
      }
    };

    function Xe() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Ie.d)()
    }

    function Me(VV) {
      return VV instanceof DOMException && "AbortError" === VV.name
    }
    async function Le(VV) {
      if (VV && await async function(VV) {
          const GV = {
            mode: "readwrite"
          };
          return "granted" === await VV.queryPermission(GV) || "granted" === await VV.requestPermission(GV)
        }(VV)) return VV;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, UL.p)(),
          types: [de]
        })
      } catch (GV) {
        if (Me(GV)) return null;
        throw GV
      }
    }
    async function je(VV, GV) {
      const FV = await VV.createWritable();
      await FV.write(new Blob([GV], {
        type: UL.f
      })), await FV.close()
    }
    var Re = FV(10210);
    let ee = !1;
    async function ge(VV, GV) {
      var FV, kV;
      const {
        files: iV
      } = GV, lV = iV.replayKey();
      if (null === lV) return "none";
      if (ee) throw new Error(Re.b.saveBusy.text);
      const fV = null !== (FV = null === (kV = iV.saveRefusal) || void 0 === kV ? void 0 : kV.call(iV)) && void 0 !== FV ? FV : null;
      if (null !== fV) throw new Error(fV);
      if (!GV.pickerSupported() && !GV.downloadSupported()) throw new Error(Re.b.appCantSave.text);
      ee = !0;
      try {
        return await async function(VV, GV, FV) {
          const {
            files: kV
          } = GV, iV = () => kV.replayKey() === FV, lV = (VV, GV) => {
            iV() && kV.markSaved(VV, GV)
          };
          let fV = null;
          if (GV.pickerSupported()) {
            try {
              if (fV = await GV.chooseFile(VV ? null : kV.fileHandle()), null === fV) return "uG"
            } catch (yV) {
              GV.onFallback(yV)
            }
            if (!iV()) throw new Error(Re.b.saveClosed.text)
          }
          const KV = await kV.encode();
          if (null === KV) {
            if (null !== fV) throw new Error(Re.b.saveClosed.text);
            return "none"
          }
          if (null !== fV) try {
            return await GV.write(fV, KV), lV(fV), "written"
          } catch (yV) {
            GV.onFallback(yV)
          }
          return lV(null, GV.download(KV)), "downloaded"
        }(VV, GV, lV)
      } finally {
        ee = !1
      }
    }
    var Ye = FV(42666),
      we = FV(10203);
    const oe = [1, 2, 4, 8, 16, 32, 64];

    function Oe(VV, GV) {
      return Math.max(0, Math.min(VV, GV))
    }

    function te(VV, GV, FV) {
      return FV <= GV ? 0 : (VV - GV) / (FV - GV) * 100
    }

    function qe(VV, GV, FV) {
      const kV = FV - GV;
      return Math.round(GV + VV / 100 * kV)
    }

    function Ae(VV, GV) {
      const FV = Math.floor(VV / GV / 60),
        kV = Math.floor(VV / GV % 60),
        iV = VV % GV;
      return `${FV.toString().padStart(2,"0")}:${kV.toString().padStart(2,"0")}:${iV.toString().padStart(2,"0")}`
    }

    function Te(VV) {
      return Number.isInteger(VV) || oe.includes(VV) ? `${Math.round(VV)}\xd7` : `${VV.toFixed(1)}\xd7`
    }

    function ce(VV, GV) {
      const FV = oe.indexOf(VV);
      if (-1 !== FV) return "in" === GV ? oe[Math.min(FV + 1, oe.length - 1)] : oe[Math.max(FV - 1, 0)];
      if ("in" === GV) {
        for (const GV of oe)
          if (GV >= VV) return GV;
        return VV
      }
      for (let kV = oe.length - 1; kV >= 0; kV--)
        if (oe[kV] <= VV) return oe[kV];
      return oe[0]
    }

    function pe(VV, GV) {
      const FV = GV.getBoundingClientRect();
      if (FV.width <= 0) return 0;
      const kV = (VV - FV.left) / FV.width * 100;
      return Math.max(0, Math.min(100, kV))
    }

    function ae(VV, GV) {
      return GV <= 0 ? 0 : VV / GV * 100
    }

    function Be(VV, GV, FV) {
      const kV = [];
      let iV = Math.ceil(VV / FV) * FV;
      for (; iV <= GV;) kV.push(iV), iV += FV;
      return kV
    }

    function me(VV, GV) {
      return null !== VV && null !== GV && VV.inTick === GV.inTick && VV.outTick === GV.outTick
    }
    var De = FV(42668);
    const Ce = [{
        label: "Linear",
        easing: De.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: De.e
      }, {
        label: "Ease Out",
        easing: De.i
      }, {
        label: "Ease In Out",
        easing: De.c
      }],
      Ue = 200,
      Je = 150;

    function Ee(VV) {
      const GV = VV => Number(VV.toFixed(3)).toString();
      return `cubic-bezier(${GV(VV[0])}, ${GV(VV[1])}, ${GV(VV[2])}, ${GV(VV[3])})`
    }

    function ue(VV, GV) {
      return {
        cx: 25 + VV * Je,
        cy: 25 + (1 - GV) * Je
      }
    }

    function re(VV, GV, FV) {
      const kV = VV - FV.left,
        iV = GV - FV.top;
      return {
        x: PV.b.clamp((kV - 25) / Je, 0, 1),
        y: PV.b.clamp(1 - (iV - 25) / Je, -1, 2)
      }
    }

    function Ze(VV, GV, FV, kV, iV) {
      return {
        x: (0, De.r)(VV, FV, iV),
        y: (0, De.r)(GV, kV, iV)
      }
    }
    const We = (0, lV.memo)((function(VV) {
        let {
          value: GV,
          onChange: FV
        } = VV;
        const kV = (0, lV.useRef)(null),
          iV = (0, lV.useRef)(null),
          [fV, KV] = (0, lV.useState)(null),
          yV = (0, lV.useCallback)((() => {
            const VV = kV.current;
            if (!VV) return;
            const FV = VV.getContext("2d");
            if (!FV) return;
            const iV = window.devicePixelRatio || 1;
            VV.width = Ue * iV, VV.height = Ue * iV, FV.setTransform(iV, 0, 0, iV, 0, 0), FV.clearRect(0, 0, Ue, Ue), FV.fillStyle = "rgba(38, 52, 93, 0.85)", FV.fillRect(0, 0, Ue, Ue), FV.beginPath();
            const lV = ue(0, 0),
              KV = ue(1, 1);
            FV.moveTo(lV.cx, lV.cy), FV.lineTo(KV.cx, KV.cy), FV.strokeStyle = "rgba(164, 164, 164, 0.35)", FV.setLineDash([3, 3]), FV.stroke(), FV.setLineDash([]);
            const [yV, IV, dV, XV] = GV, MV = ue(yV, IV), LV = ue(dV, XV);
            FV.strokeStyle = "rgba(252, 211, 115, 0.55)", FV.lineWidth = 1.5, FV.beginPath(), FV.moveTo(lV.cx, lV.cy), FV.lineTo(MV.cx, MV.cy), FV.moveTo(KV.cx, KV.cy), FV.lineTo(LV.cx, LV.cy), FV.stroke(), FV.strokeStyle = "#fcd373", FV.lineWidth = 2, FV.beginPath();
            for (let GV = 0; GV <= 50; GV++) {
              const VV = Ze(yV, IV, dV, XV, GV / 50),
                kV = ue(VV.x, VV.y);
              0 === GV ? FV.moveTo(kV.cx, kV.cy) : FV.lineTo(kV.cx, kV.cy)
            }
            FV.stroke();
            const jV = (VV, GV, kV) => {
              FV.beginPath(), FV.arc(VV, GV, kV ? 6 : 5, 0, 2 * Math.PI), FV.fillStyle = kV ? "#ffb914" : "#fcd373", FV.fill(), FV.strokeStyle = "#1a1f2e", FV.lineWidth = 1.5, FV.stroke()
            };
            jV(MV.cx, MV.cy, "p1" === fV), jV(LV.cx, LV.cy, "p2" === fV)
          }), [fV, GV]);
        (0, lV.useEffect)((() => {
          yV()
        }), [yV]);
        const IV = (0, lV.useCallback)(((VV, lV) => {
            const fV = kV.current,
              KV = iV.current;
            if (!fV || !KV) return;
            const yV = fV.getBoundingClientRect(),
              {
                x: IV,
                y: dV
              } = re(VV, lV, yV);
            FV("p1" === KV ? [IV, dV, GV[2], GV[3]] : [GV[0], GV[1], IV, dV])
          }), [FV, GV]),
          dV = (0, lV.useCallback)((VV => {
            const FV = kV.current;
            if (!FV) return;
            const lV = FV.getBoundingClientRect();
            let {
              x: fV,
              y: yV
            } = re(VV.clientX, VV.clientY, lV);
            fV = PV.b.clamp(fV, 0, 1), yV = PV.b.clamp(yV, 0, 1);
            const [dV, XV, MV, LV] = GV.map((VV => PV.b.clamp(VV, 0, 1))), jV = Math.hypot(fV - dV, yV - XV), RV = Math.hypot(fV - MV, yV - LV), eV = jV <= RV ? "p1" : "p2";
            ("p1" === eV ? jV : RV) > .12 || (iV.current = eV, KV(eV), FV.setPointerCapture(VV.pointerId), IV(VV.clientX, VV.clientY))
          }), [IV, GV]),
          MV = (0, lV.useCallback)((VV => {
            iV.current && IV(VV.clientX, VV.clientY)
          }), [IV]),
          LV = (0, lV.useCallback)((VV => {
            iV.current = null, KV(null), VV.currentTarget.hasPointerCapture(VV.pointerId) && VV.currentTarget.releasePointerCapture(VV.pointerId)
          }), []);
        return (0, XV.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, XV.jsx)("canvas", {
            ref: kV,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Ue,
              height: Ue
            },
            onPointerDown: dV,
            onPointerMove: MV,
            onPointerUp: LV,
            onPointerCancel: LV
          }), (0, XV.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: Ee(GV)
          })]
        })
      })),
      ve = 12;

    function Se(VV) {
      return {
        left: VV.left + VV.width / 2,
        top: VV.top - 8
      }
    }

    function Pe(VV, GV) {
      const [FV, kV] = (0, lV.useState)(null);
      return (0, lV.useLayoutEffect)((() => {
        const FV = VV.current;
        if (!FV) return;
        const {
          width: iV,
          height: lV
        } = FV.getBoundingClientRect();
        kV(function(VV, GV, FV) {
          const kV = window.innerWidth,
            iV = window.innerHeight,
            lV = GV / 2;
          let fV = VV.left + VV.width / 2;
          fV = Math.max(ve + lV, Math.min(fV, kV - ve - lV));
          const KV = VV.top - 8 - ve,
            yV = iV - VV.bottom - 8 - ve,
            IV = KV < FV && yV >= KV;
          let dV;
          IV ? (dV = VV.bottom + 8, dV + FV > iV - ve && (dV = iV - ve - FV), dV = Math.max(ve, dV)) : (dV = VV.top - 8, dV - FV < ve && (dV = ve + FV));
          return {
            left: fV,
            top: dV,
            placeBelow: IV
          }
        }(GV, iV, lV))
      }), [GV, VV]), FV
    }

    function He(VV, GV, FV) {
      (0, lV.useEffect)((() => (0, rI.c)("pointerdown", (kV => {
        var iV, lV;
        const fV = kV.target;
        fV instanceof Node && (null !== (iV = VV.current) && void 0 !== iV && iV.contains(fV) || null !== FV && void 0 !== FV && null !== (lV = FV.current) && void 0 !== lV && lV.contains(fV) || (0, fF.k)(fV) || GV())
      }))), [FV, GV, VV])
    }

    function ne(VV) {
      let {
        label: GV,
        value: FV,
        onChange: kV
      } = VV;
      return (0, XV.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, XV.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: GV
        }), (0, XV.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((VV, GV) => (0, XV.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, XV.jsx)("span", {
              children: VV
            }), (0, XV.jsx)("input", {
              type: "number",
              step: "any",
              value: FV[GV],
              onChange: VV => {
                const iV = Number.parseFloat(VV.target.value);
                if (Number.isNaN(iV)) return;
                const lV = [FV[0], FV[1], FV[2]];
                lV[GV] = iV, kV(lV)
              }
            })]
          }, VV)))
        })]
      })
    }
    const xe = (0, lV.memo)((function(VV) {
        var GV, FV, kV;
        let {
          keyframe: iV,
          anchor: fV,
          hasOutgoingSegment: yV,
          onClose: IV,
          onApply: dV,
          onDelete: MV,
          onUseCurrentCamera: LV
        } = VV;
        const jV = (0, lV.useRef)(null),
          RV = Pe(jV, fV.rect),
          [eV, gV] = (0, lV.useState)((() => [iV.position[0], iV.position[1], iV.position[2]])),
          [YV, wV] = (0, lV.useState)((() => [iV.direction[0], iV.direction[1], iV.direction[2]])),
          [oV, OV] = (0, lV.useState)((() => iV.easing));
        (0, lV.useEffect)((() => {
          gV([iV.position[0], iV.position[1], iV.position[2]]), wV([iV.direction[0], iV.direction[1], iV.direction[2]]), OV(iV.easing)
        }), [iV]), He(jV, IV);
        const tV = (0, lV.useCallback)((() => {
            dV({
              PX: iV.PX,
              position: eV,
              direction: YV,
              easing: oV
            }), IV()
          }), [YV, oV, iV.PX, dV, IV, eV]),
          qV = (0, lV.useCallback)((() => {
            MV(iV.PX), IV()
          }), [iV.PX, MV, IV]),
          AV = (0, lV.useCallback)((() => {
            const VV = LV();
            VV && (gV([VV.position[0], VV.position[1], VV.position[2]]), wV([VV.direction[0], VV.direction[1], VV.direction[2]]))
          }), [LV]),
          TV = Se(fV.rect);
        return (0, XV.jsxs)(qi.e, {
          level: 3,
          ref: jV,
          className: KV()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (GV = null === RV || void 0 === RV ? void 0 : RV.placeBelow) && void 0 !== GV && GV,
            Positioned: null !== RV
          }),
          style: {
            left: `${null!==(FV=null===RV||void 0===RV?void 0:RV.left)&&void 0!==FV?FV:TV.left}px`,
            top: `${null!==(kV=null===RV||void 0===RV?void 0:RV.top)&&void 0!==kV?kV:TV.top}px`
          },
          onPointerDown: VV => {
            VV.stopPropagation()
          },
          children: [(0, XV.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, XV.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, XV.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", fV.PX]
            })]
          }), (0, XV.jsx)(ne, {
            label: "Position",
            value: eV,
            onChange: gV
          }), (0, XV.jsx)(ne, {
            label: "Direction",
            value: YV,
            onChange: wV
          }), yV && (0, XV.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, XV.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, XV.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: Ce.map((VV => {
                const GV = (FV = oV, kV = VV.easing, FV[0] === kV[0] && FV[1] === kV[1] && FV[2] === kV[2] && FV[3] === kV[3]);
                var FV, kV;
                return (0, XV.jsx)(Ti.W, {
                  className: KV()("ReplayKeyframePopoverPreset", {
                    Active: GV
                  }),
                  onClick: () => {
                    OV(VV.easing)
                  },
                  children: VV.label
                }, VV.label)
              }))
            }), (0, XV.jsx)(We, {
              value: oV,
              onChange: OV
            })]
          }), (0, XV.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, XV.jsx)(Ti.d, {
              className: "ReplayViewerCompactButton",
              onClick: AV,
              children: "Use current view"
            }), (0, XV.jsx)(Ti.h, {
              className: "ReplayViewerCompactButton",
              onClick: tV,
              children: "Apply"
            }), (0, XV.jsx)(Ti.N, {
              className: "ReplayViewerCompactButton",
              onClick: qV,
              children: "Delete"
            })]
          })]
        })
      })),
      se = (0, lV.memo)((function(VV) {
        var GV, FV, kV;
        let {
          anchor: iV,
          hasPlaybackMark: fV,
          onClose: yV,
          onMark: IV,
          onZoom: dV,
          onCrop: MV,
          onDeleteKeyframes: LV,
          onClearMark: jV
        } = VV;
        const RV = (0, lV.useRef)(null),
          eV = Pe(RV, iV.rect),
          gV = Se(iV.rect),
          YV = {
            startTick: iV.startTick,
            endTick: iV.endTick
          },
          wV = iV.endTick > iV.startTick;
        return He(RV, yV), (0, XV.jsx)(qi.e, {
          level: 3,
          ref: RV,
          className: KV()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (GV = null === eV || void 0 === eV ? void 0 : eV.placeBelow) && void 0 !== GV && GV,
            Positioned: null !== eV
          }),
          style: {
            left: `${null!==(FV=null===eV||void 0===eV?void 0:eV.left)&&void 0!==FV?FV:gV.left}px`,
            top: `${null!==(kV=null===eV||void 0===eV?void 0:eV.top)&&void 0!==kV?kV:gV.top}px`
          },
          onPointerDown: VV => {
            VV.stopPropagation()
          },
          children: (0, XV.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, XV.jsx)(Ti.h, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                IV(YV)
              },
              disabled: !wV,
              children: (0, XV.jsx)("span", {
                children: " Play range "
              })
            }), (0, XV.jsx)(Ti.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                dV(YV)
              },
              children: (0, XV.jsx)("span", {
                children: " Zoom "
              })
            }), (0, XV.jsx)(Ti.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                MV(YV)
              },
              disabled: !wV,
              children: (0, XV.jsx)("span", {
                children: " Crop "
              })
            }), (0, XV.jsx)(Ti.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                LV(YV)
              },
              children: (0, XV.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), fV && (0, XV.jsx)(Ti.W, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                jV()
              },
              children: (0, XV.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var Ne = FV(5086);

    function ze(VV) {
      VV.stopPropagation()
    }

    function be(VV) {
      let {
        cluster: GV,
        qM: FV,
        onSeek: kV
      } = VV;
      const [iV] = GV.markers, lV = GV.markers.length, fV = GV.markers.every((VV => VV.tone === iV.tone));
      return (0, XV.jsx)(fy.i, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, XV.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: GV.markers.map(((VV, GV) => (0, XV.jsxs)("div", {
            children: [(0, XV.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: Ae(VV.PX, FV)
            }), " ", VV.label]
          }, GV)))
        }),
        children: (0, XV.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": fV ? iV.tone : "neutral",
          style: {
            left: `${GV.left}%`
          },
          onPointerDown: ze,
          onClick: () => {
            kV(iV.PX)
          },
          "aria-label": 1 === lV ? iV.label : `${lV} moments, the first: ${iV.label}`,
          children: 1 === lV ? (0, XV.jsx)(JV.e, {
            name: iV.icon
          }) : lV
        })
      })
    }
    const he = (0, lV.memo)((function(VV) {
        let {
          moments: GV,
          viewStart: FV,
          viewEnd: kV,
          qM: iV,
          onSeekMoment: fV
        } = VV;
        const KV = (0, lV.useRef)(null),
          [yV, IV] = (0, lV.useState)({
            track: 0,
            marker: 0
          });
        (0, lV.useEffect)((() => {
          const VV = KV.current,
            GV = () => {
              IV({
                track: VV.clientWidth,
                marker: parseFloat(getComputedStyle(VV).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            FV = new ResizeObserver(GV);
          FV.observe(VV), window.addEventListener("resize", GV);
          const kV = window.matchMedia("(pointer: coarse)");
          return kV.addEventListener("change", GV), () => {
            FV.disconnect(), window.removeEventListener("resize", GV), kV.removeEventListener("change", GV)
          }
        }), []);
        const dV = (0, lV.useMemo)((() => yV.track > 0 ? function(VV, GV, FV, kV, iV) {
          const lV = [];
          for (const fV of VV) {
            const VV = te(fV.PX, GV, FV),
              KV = lV[lV.length - 1];
            void 0 !== KV && (VV - KV.left) / 100 * kV < iV ? KV.markers.push(fV) : lV.push({
              left: VV,
              markers: [fV]
            })
          }
          return lV.flatMap((VV => {
            const kV = VV.markers.filter((VV => VV.PX >= GV)),
              iV = 0 === kV.length ? -1 : te(kV[0].PX, GV, FV);
            return iV >= 0 && iV <= 100 ? [{
              left: iV,
              markers: kV
            }] : []
          }))
        }(GV.markers, FV, kV, yV.track, yV.marker) : []), [GV.markers, kV, FV, yV]);
        return (0, XV.jsx)("div", {
          ref: KV,
          className: "ReplayTimelineMoments",
          children: dV.map((VV => (0, XV.jsx)(be, {
            cluster: VV,
            qM: iV,
            onSeek: fV
          }, VV.markers[0].PX)))
        })
      })),
      Qe = (0, lV.memo)((function(VV) {
        let {
          moments: GV
        } = VV;
        return null === GV.followed ? null : (0, XV.jsx)(Ne.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, XV.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: GV.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: GV.scope,
          onChange: GV.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      Vg = (0, lV.memo)((function(VV) {
        var GV, FV;
        let {
          maxTick: kV,
          displayTick: iV,
          qM: fV,
          cameraKeyframes: yV,
          playbackMark: IV,
          moments: dV,
          onSeek: MV,
          onPause: LV,
          onScrubTickChange: jV,
          onMoveCameraKeyframe: RV,
          onUpdateCameraKeyframe: eV,
          onDeleteCameraKeyframe: gV,
          onUseCurrentCamera: YV,
          onMarkRange: wV,
          onCropRange: oV,
          onDeleteKeyframesInRange: OV,
          onClearMark: tV,
          zoomLevel: qV,
          onZoomLevelChange: AV
        } = VV;
        const TV = (0, lV.useRef)(null),
          cV = (0, lV.useRef)(null),
          pV = (0, lV.useRef)(!1),
          aV = (0, lV.useRef)(!1),
          BV = (0, lV.useRef)(qV),
          mV = (0, lV.useRef)(null),
          DV = (0, lV.useRef)(null),
          CV = (0, lV.useRef)(null),
          UV = (0, lV.useRef)(null),
          [JV, EV] = (0, lV.useState)(null),
          [uV, rV] = (0, lV.useState)(iV),
          [ZV, WV] = (0, lV.useState)(null),
          [vV, SV] = (0, lV.useState)(null),
          [PV, HV] = (0, lV.useState)(null),
          [nV, xV] = (0, lV.useState)(null),
          sV = (0, lV.useMemo)((() => yV.map((VV => VV.PX))), [yV]),
          NV = null !== JV && void 0 !== JV ? JV : iV,
          {
            viewStart: zV,
            viewEnd: bV
          } = (0, lV.useMemo)((() => function(VV) {
            const GV = VV.maxTick + 1,
              FV = Math.max(1, Math.ceil(GV / VV.zoomLevel)),
              kV = Math.floor(FV / 2);
            let iV = VV.centerTick - kV;
            return iV = Math.max(0, Math.min(iV, VV.maxTick - FV + 1)), {
              viewStart: iV,
              viewEnd: Math.min(VV.maxTick, iV + FV - 1)
            }
          }({
            maxTick: kV,
            zoomLevel: qV,
            centerTick: uV
          })), [kV, qV, uV]);
        (0, lV.useEffect)((() => {
          if (null !== JV || null !== DV.current || null !== CV.current || null !== UV.current) return;
          if (pV.current) return void(pV.current = !1);
          if (aV.current) return void(aV.current = !1);
          const VV = BV.current !== qV;
          BV.current = qV, VV && rV(iV)
        }), [qV, iV, JV]);
        const hV = (0, lV.useCallback)((VV => {
            let GV = Oe(VV, kV);
            return IV && (GV = Math.max(IV.inTick, Math.min(GV, IV.outTick))), GV
          }), [kV, IV]),
          QV = (0, lV.useCallback)((VV => {
            var GV;
            const FV = function(VV, GV, FV, kV) {
              const iV = null !== FV && (VV < FV.inTick || VV > FV.outTick),
                lV = me(FV, kV);
              return {
                PX: Math.max(0, VV - 3 * GV),
                clearMark: iV && lV,
                pastMark: iV && !lV
              }
            }(VV, fV, IV, null !== (GV = null === dV || void 0 === dV ? void 0 : dV.gameMark) && void 0 !== GV ? GV : null);
            FV.clearMark && tV(), FV.pastMark ? (LV(), MV(FV.PX, {
              ignorePlaybackMark: !0
            })) : MV(FV.PX)
          }), [null === dV || void 0 === dV ? void 0 : dV.gameMark, tV, LV, MV, IV, fV]),
          VG = (0, lV.useCallback)(((VV, GV) => {
            const FV = hV(VV);
            MV(FV), GV && rV(FV)
          }), [hV, MV]),
          GG = (0, lV.useCallback)(((VV, GV) => {
            const FV = hV(VV);
            EV(FV), jV(FV), VG(FV, GV)
          }), [hV, VG, jV]),
          FG = (0, lV.useCallback)((() => {
            EV((VV => (null !== VV && rV(VV), null))), jV(null)
          }), [jV]),
          kG = (0, lV.useCallback)((() => {
            HV(null), xV(null)
          }), []),
          iG = (0, lV.useCallback)((VV => {
            const GV = TV.current;
            if (!GV) return 0;
            return Oe(qe(pe(VV, GV), zV, bV), kV)
          }), [kV, bV, zV]),
          lG = (0, lV.useCallback)((VV => {
            const GV = cV.current;
            if (!GV) return 0;
            return Oe(qe(pe(VV, GV), 0, kV), kV)
          }), [kV]),
          fG = (0, lV.useMemo)((() => {
            if (!ZV) return [...sV];
            const VV = sV.filter((VV => VV !== ZV.fromTick));
            return VV.push(ZV.previewTick), VV.sort(((VV, GV) => VV - GV)), VV
          }), [sV, ZV]),
          KG = (0, lV.useMemo)((() => {
            var VV;
            return vV && null !== (VV = yV.find((VV => VV.PX === vV.PX))) && void 0 !== VV ? VV : null
          }), [yV, vV]),
          yG = (0, lV.useMemo)((() => !!KG && yV.some((VV => VV.PX > KG.PX))), [yV, KG]);
        (0, lV.useEffect)((() => {
          vV && !KG && SV(null)
        }), [vV, KG]), (0, lV.useEffect)((() => {
          if (!nV) return () => {};
          const VV = VV => {
            "Escape" === VV.key && kG()
          };
          return window.addEventListener("keydown", VV), () => {
            window.removeEventListener("keydown", VV)
          }
        }), [kG, nV]);
        const IG = (0, lV.useCallback)(((VV, GV) => {
            kG(), LV(), MV(VV, {
              ignorePlaybackMark: !0
            }), SV({
              PX: VV,
              rect: GV.getBoundingClientRect()
            })
          }), [kG, LV, MV]),
          dG = (0, lV.useCallback)(((VV, GV) => FV => {
            0 === FV.button && (FV.stopPropagation(), SV(null), kG(), LV(), mV.current = {
              fromTick: VV,
              startX: FV.clientX,
              startY: FV.clientY,
              didDrag: !1,
              track: GV
            }, WV({
              fromTick: VV,
              previewTick: VV,
              track: GV
            }), FV.currentTarget.setPointerCapture(FV.pointerId))
          }), [kG, LV]),
          XG = (0, lV.useCallback)((VV => {
            if (!ZV) return;
            VV.stopPropagation();
            const GV = mV.current;
            if (GV && !GV.didDrag) {
              const FV = VV.clientX - GV.startX,
                kV = VV.clientY - GV.startY;
              Math.hypot(FV, kV) > 5 && (GV.didDrag = !0)
            }
            const FV = "detail" === ZV.track ? iG(VV.clientX) : lG(VV.clientX);
            FV !== ZV.previewTick && WV({
              ...ZV,
              previewTick: FV
            })
          }), [ZV, iG, lG]),
          MG = (0, lV.useCallback)((VV => {
            if (!ZV) return;
            VV.stopPropagation();
            const GV = mV.current,
              FV = "detail" === ZV.track ? iG(VV.clientX) : lG(VV.clientX);
            GV && !GV.didDrag ? IG(GV.fromTick, VV.currentTarget) : FV !== ZV.fromTick && RV(ZV.fromTick, FV), WV(null), mV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId)
          }), [ZV, RV, IG, iG, lG]),
          LG = (0, lV.useCallback)((VV => {
            if (0 !== VV.button) return;
            SV(null), LV();
            const GV = iG(VV.clientX);
            DV.current = {
              pointerId: VV.pointerId,
              startX: VV.clientX,
              startY: VV.clientY,
              startTick: GV,
              currentTick: GV,
              didSelect: !1
            }, HV(null), xV(null), VV.currentTarget.setPointerCapture(VV.pointerId)
          }), [LV, iG]),
          jG = (0, lV.useCallback)((VV => {
            const GV = DV.current;
            if (!GV || GV.pointerId !== VV.pointerId) return;
            const FV = iG(VV.clientX);
            if (GV.currentTick = FV, !GV.didSelect) {
              const FV = VV.clientX - GV.startX,
                kV = VV.clientY - GV.startY;
              if (Math.hypot(FV, kV) <= 5) return;
              GV.didSelect = !0
            }
            const kV = Math.min(GV.startTick, FV),
              iV = Math.max(GV.startTick, FV);
            HV({
              startTick: kV,
              endTick: iV
            })
          }), [iG]),
          RG = (0, lV.useCallback)((VV => {
            const GV = DV.current;
            if (!GV || GV.pointerId !== VV.pointerId) return;
            if (DV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId), !GV.didSelect) return kG(), void VG(GV.startTick, !0);
            const FV = iG(VV.clientX),
              kV = Math.min(GV.startTick, FV),
              iV = Math.max(GV.startTick, FV),
              lV = {
                startTick: kV,
                endTick: iV
              };
            HV(lV);
            const fV = TV.current;
            if (!fV) return;
            const KV = fV.getBoundingClientRect(),
              yV = te(kV, zV, bV) / 100,
              IV = te(iV, zV, bV) / 100,
              dV = KV.left + yV * KV.width,
              XV = KV.left + IV * KV.width;
            xV({
              ...lV,
              rect: new DOMRect(dV, KV.top, Math.max(XV - dV, 1), KV.height)
            })
          }), [kG, VG, iG, bV, zV]),
          eG = (0, lV.useCallback)((VV => GV => {
            if (0 !== GV.button) return;
            GV.stopPropagation(), SV(null), kG(), LV(), CV.current = {
              pointerId: GV.pointerId,
              track: VV
            }, GV.currentTarget.setPointerCapture(GV.pointerId);
            const FV = "detail" === VV ? iG(GV.clientX) : lG(GV.clientX);
            GG(FV, !1)
          }), [kG, LV, GG, iG, lG]),
          gG = (0, lV.useCallback)((VV => {
            const GV = CV.current;
            if (!GV || GV.pointerId !== VV.pointerId) return;
            VV.stopPropagation();
            const FV = "detail" === GV.track ? iG(VV.clientX) : lG(VV.clientX);
            GG(FV, !1)
          }), [GG, iG, lG]),
          YG = (0, lV.useCallback)((VV => {
            const GV = CV.current;
            GV && GV.pointerId === VV.pointerId && (VV.stopPropagation(), CV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId), FG())
          }), [FG]),
          wG = (0, lV.useCallback)((VV => {
            0 === VV.button && (kG(), LV(), UV.current = {
              pointerId: VV.pointerId
            }, VV.currentTarget.setPointerCapture(VV.pointerId), GG(lG(VV.clientX), !0))
          }), [kG, LV, GG, lG]),
          oG = (0, lV.useCallback)((VV => {
            const GV = UV.current;
            GV && GV.pointerId === VV.pointerId && GG(lG(VV.clientX), !0)
          }), [GG, lG]),
          OG = (0, lV.useCallback)((VV => {
            const GV = UV.current;
            GV && GV.pointerId === VV.pointerId && (UV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId), FG())
          }), [FG]),
          tG = (0, lV.useCallback)((VV => {
            const GV = Math.max(1, VV.endTick - VV.startTick + 1),
              FV = kV + 1,
              iV = FV / GV,
              lV = Math.max(1, Math.ceil(FV / iV)),
              fV = VV.startTick + Math.floor((lV - 1) / 2);
            aV.current = !0, BV.current = iV, rV(Oe(fV, kV)), AV(iV), kG()
          }), [kG, kV, AV]),
          qG = (0, lV.useCallback)((VV => {
            wV(VV), kG()
          }), [kG, wV]),
          AG = (0, lV.useCallback)((VV => {
            oV(VV), kG()
          }), [kG, oV]),
          TG = (0, lV.useCallback)((VV => {
            OV(VV), kG()
          }), [kG, OV]),
          cG = (0, lV.useCallback)((() => {
            tV(), kG()
          }), [kG, tV]);
        (0, lV.useEffect)((() => {
          const VV = TV.current;
          if (!VV) return () => {};
          const GV = GV => {
            GV.preventDefault();
            const FV = Oe(qe(pe(GV.clientX, VV), zV, bV), kV),
              iV = GV.deltaY < 0 ? "in" : "out",
              lV = ce(qV, iV);
            lV !== qV && (pV.current = !0, rV(FV), AV(lV))
          };
          return VV.addEventListener("wheel", GV, {
            passive: !1
          }), () => {
            VV.removeEventListener("wheel", GV)
          }
        }), [kV, AV, bV, zV, qV]);
        const pG = te(NV, zV, bV),
          aG = ae(NV, kV),
          BG = ae(zV, kV),
          mG = kV > 0 ? ae(bV, kV) : 100,
          DG = null !== IV,
          CG = null !== (GV = null === IV || void 0 === IV ? void 0 : IV.inTick) && void 0 !== GV ? GV : 0,
          UG = null !== (FV = null === IV || void 0 === IV ? void 0 : IV.outTick) && void 0 !== FV ? FV : kV,
          JG = ae(CG, kV),
          EG = Math.max(ae(UG, kV) - JG, 0),
          uG = te(Math.max(CG, zV), zV, bV),
          rG = te(Math.min(UG, bV), zV, bV),
          ZG = Math.max(rG - uG, 0),
          WG = DG && UG >= zV && CG <= bV,
          vG = te(CG, zV, bV),
          SG = te(UG, zV, bV),
          PG = DG && CG >= zV && CG <= bV,
          HG = DG && UG >= zV && UG <= bV,
          nG = ae(CG, kV),
          xG = ae(UG, kV),
          sG = null !== PV && void 0 !== PV ? PV : nV ? {
            startTick: nV.startTick,
            endTick: nV.endTick
          } : null,
          NG = sG ? te(Math.max(sG.startTick, zV), zV, bV) : 0,
          zG = sG ? te(Math.min(sG.endTick, bV), zV, bV) : 0,
          bG = Math.max(zG - NG, 0),
          hG = null !== sG && sG.endTick >= zV && sG.startTick <= bV,
          QG = (0, lV.useMemo)((() => Be(0, kV, fV)), [kV, fV]),
          VF = (0, lV.useMemo)((() => Be(zV, bV, fV)), [zV, bV, fV]),
          GF = (0, lV.useMemo)((() => fG.filter((VV => VV >= zV && VV <= bV))), [fG, bV, zV]),
          FF = (0, lV.useCallback)(((VV, GV, FV) => {
            const iV = "detail" === GV ? te(VV, zV, bV) : ae(VV, kV),
              lV = null !== ZV && FV === ZV.fromTick,
              fV = null !== vV && vV.PX === FV;
            return (0, XV.jsx)("button", {
              type: "button",
              className: KV()("ReplayTimelineCameraKeyframeMarker", "detail" === GV ? "Detail" : "Overview", {
                Dragging: lV,
                Selected: fV
              }),
              style: {
                left: `${iV}%`
              },
              onPointerDown: dG(FV, GV),
              onPointerMove: XG,
              onPointerUp: MG,
              onPointerCancel: MG,
              "aria-label": `Camera keyframe at tick ${FV}`
            }, `cam-${GV}-${FV}`)
          }), [dG, vV, MG, ZV, kV, XG, bV, zV]),
          kF = (0, lV.useCallback)((VV => ZV && VV === ZV.previewTick ? ZV.fromTick : VV), [ZV]);
        return kV <= 0 ? null : (0, XV.jsxs)("div", {
          className: "ReplayTimeline",
          children: [vV && KG && (0, pF.createPortal)((0, XV.jsx)(xe, {
            keyframe: KG,
            anchor: vV,
            hasOutgoingSegment: yG,
            onClose: () => {
              SV(null)
            },
            onApply: eV,
            onDelete: gV,
            onUseCurrentCamera: YV
          }), document.body), nV && (0, pF.createPortal)((0, XV.jsx)(se, {
            anchor: nV,
            hasPlaybackMark: DG,
            onClose: kG,
            onMark: qG,
            onZoom: tG,
            onCrop: AG,
            onDeleteKeyframes: TG,
            onClearMark: cG
          }), document.body), (0, XV.jsxs)("div", {
            className: KV()("ReplayTimelineOverviewSection", {
              Hidden: qV <= 1
            }),
            children: [(0, XV.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, XV.jsxs)("div", {
              ref: cV,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: wG,
              onPointerMove: oG,
              onPointerUp: OG,
              onPointerCancel: OG,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": kV,
              "aria-valuenow": NV,
              tabIndex: 0,
              children: [QG.map((VV => {
                const GV = ae(VV, kV);
                return (0, XV.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${GV}%`
                  }
                }, VV)
              })), DG && (0, XV.jsxs)(XV.Fragment, {
                children: [(0, XV.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${JG}%`,
                    width: `${EG}%`
                  }
                }), (0, XV.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${nG}%`
                  },
                  "aria-hidden": !0
                }), (0, XV.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${xG}%`
                  },
                  "aria-hidden": !0
                })]
              }), fG.map((VV => FF(VV, "overview", kF(VV)))), (0, XV.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${BG}%`,
                  width: `${Math.max(mG-BG,.5)}%`
                }
              }), (0, XV.jsx)("button", {
                type: "button",
                className: KV()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== JV
                }),
                style: {
                  left: `${aG}%`
                },
                onPointerDown: eG("overview"),
                onPointerMove: gG,
                onPointerUp: YG,
                onPointerCancel: YG,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, XV.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, XV.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, XV.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), dV && (0, XV.jsx)(Qe, {
                moments: dV
              }), (0, XV.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [Ae(zV, fV), " \u2013 ", Ae(bV, fV), qV > 1 && (0, XV.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: Te(qV)
                })]
              })]
            }), (0, XV.jsxs)("div", {
              ref: TV,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: LG,
              onPointerMove: jG,
              onPointerUp: RG,
              onPointerCancel: RG,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": zV,
              "aria-valuemax": bV,
              "aria-valuenow": NV,
              tabIndex: 0,
              children: [VF.map((VV => {
                const GV = te(VV, zV, bV);
                return (0, XV.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${GV}%`
                  }
                }, VV)
              })), WG && (0, XV.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${uG}%`,
                  width: `${ZG}%`
                }
              }), PG && (0, XV.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${vG}%`
                },
                "aria-label": `Play range start at tick ${CG}`
              }), HG && (0, XV.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${SG}%`
                },
                "aria-label": `Play range end at tick ${UG}`
              }), hG && sG && (0, XV.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${NG}%`,
                  width: `${bG}%`
                }
              }), dV && (0, XV.jsx)(he, {
                moments: dV,
                viewStart: zV,
                viewEnd: bV,
                qM: fV,
                onSeekMoment: QV
              }), GF.map((VV => FF(VV, "detail", kF(VV)))), (0, XV.jsx)("button", {
                type: "button",
                className: KV()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== JV
                }),
                style: {
                  left: `${pG}%`
                },
                onPointerDown: eG("detail"),
                onPointerMove: gG,
                onPointerUp: YG,
                onPointerCancel: YG,
                "aria-label": "Scrub playhead"
              })]
            }), (0, XV.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, XV.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Gg = FV(10215);
    const Fg = (0, lV.memo)((function(VV) {
      let {
        enabled: GV
      } = VV;
      const FV = (0, lV.useRef)(!1),
        kV = (0, lV.useRef)(null),
        [iV, fV] = (0, lV.useState)(!1),
        yV = (0, lV.useCallback)((VV => {
          GV && 0 === VV.button && (FV.current = !0, fV(!0), kV.current = {
            x: VV.clientX,
            y: VV.clientY
          }, VV.currentTarget.setPointerCapture(VV.pointerId))
        }), [GV]),
        IV = (0, lV.useCallback)((VV => {
          if (!GV || !FV.current || !kV.current) return;
          const iV = VV.clientX - kV.current.x,
            lV = VV.clientY - kV.current.y;
          kV.current = {
            x: VV.clientX,
            y: VV.clientY
          }, jV.gameBridge.send("dragReplayCamera", {
            dx: iV,
            dy: lV
          })
        }), [GV]),
        dV = (0, lV.useCallback)((VV => {
          FV.current && (FV.current = !1, fV(!1), kV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId))
        }), []);
      return GV ? (0, XV.jsx)("div", {
        className: KV()("ReplayViewerCameraDragSurface", {
          Dragging: iV
        }),
        onPointerDown: yV,
        onPointerMove: IV,
        onPointerUp: dV,
        onPointerCancel: dV,
        "aria-hidden": !0
      }) : null
    }));
    var kg = FV(7264),
      ig = FV(7256),
      lg = FV(6816);
    const fg = (0, lV.memo)((function(VV) {
        var GV, FV, kV;
        let {
          anchorRect: iV,
          anchorRef: fV,
          onClose: yV
        } = VV;
        const dV = (0, lV.useRef)(null),
          MV = Pe(dV, iV),
          [LV, jV] = (0, lV.useState)(ig.c),
          RV = (0, lV.useMemo)((() => Object.values(LV).every((VV => VV))), [LV]);
        (0, IV.d)("replayViewer|uiVisibilityChanged", (() => {
          jV((0, ig.c)())
        })), He(dV, yV, fV);
        const eV = (0, lV.useCallback)(((VV, GV) => {
            (0, ig.h)(VV, GV), jV((0, ig.c)())
          }), []),
          gV = (0, lV.useCallback)((VV => {
            for (const {
                group: GV
              }
              of kg.f)(0, ig.h)(GV, VV);
            jV((0, ig.c)())
          }), []),
          YV = Se(iV);
        return (0, pF.createPortal)((0, XV.jsxs)(qi.e, {
          level: 3,
          ref: dV,
          className: KV()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (GV = null === MV || void 0 === MV ? void 0 : MV.placeBelow) && void 0 !== GV && GV,
            Positioned: null !== MV
          }),
          style: {
            left: `${null!==(FV=null===MV||void 0===MV?void 0:MV.left)&&void 0!==FV?FV:YV.left}px`,
            top: `${null!==(kV=null===MV||void 0===MV?void 0:MV.top)&&void 0!==kV?kV:YV.top}px`
          },
          onPointerDown: VV => {
            VV.stopPropagation()
          },
          children: [(0, XV.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, XV.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, XV.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, XV.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, XV.jsx)(lg.e, {
                checked: RV,
                onChange: VV => {
                  gV(VV.target.checked)
                }
              }), (0, XV.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), kg.f.map((VV => {
              let {
                group: GV,
                label: FV
              } = VV;
              return (0, XV.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, XV.jsx)(lg.e, {
                  checked: LV[GV],
                  onChange: VV => {
                    eV(GV, VV.target.checked)
                  }
                }), (0, XV.jsx)("span", {
                  children: FV
                })]
              }, GV)
            }))]
          })]
        }), document.body)
      })),
      Kg = (0, lV.memo)((function(VV) {
        let {
          disabled: GV
        } = VV;
        const FV = (0, lV.useRef)(null),
          [kV, iV] = (0, lV.useState)(!1),
          [fV, KV] = (0, lV.useState)(null),
          yV = (0, lV.useCallback)((() => {
            FV.current && (KV(FV.current.getBoundingClientRect()), iV((VV => !VV)))
          }), []),
          IV = (0, lV.useCallback)((() => {
            iV(!1)
          }), []);
        return (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)("div", {
            ref: FV,
            children: (0, XV.jsx)(Ti.d, {
              className: "ReplayViewerActionButton",
              onClick: yV,
              disabled: GV,
              children: (0, XV.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), kV && fV && (0, XV.jsx)(fg, {
            anchorRect: fV,
            anchorRef: FV,
            onClose: IV
          })]
        })
      })),
      yg = ["freeCamUp", "freeCamDown"];

    function Ig(VV, GV) {
      jV.gameBridge.send("holdReplayFreecamVertical", {
        action: VV,
        held: GV
      })
    }
    const dg = (0, lV.memo)((function() {
      (0, lV.useEffect)((() => () => {
        ! function() {
          jV.gameBridge.send("moveReplayFreecam", null);
          for (const VV of yg) Ig(VV, !1)
        }()
      }), []);
      const VV = (0, lV.useCallback)((VV => {
          jV.gameBridge.send("moveReplayFreecam", VV)
        }), []),
        GV = (0, lV.useCallback)((VV => ({
          onTouchStart: GV => {
            GV.preventDefault(), GV.stopPropagation(), Ig(VV, !0)
          },
          onTouchEnd: GV => {
            GV.preventDefault(), GV.stopPropagation(), Ig(VV, !1)
          },
          onTouchCancel: GV => {
            GV.preventDefault(), GV.stopPropagation(), Ig(VV, !1)
          }
        })), []);
      return (0, XV.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, XV.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, XV.jsx)(Rk, {
            onMove: VV,
            mode: "pinned"
          })
        }), (0, XV.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, XV.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...GV("freeCamUp"),
            children: (0, XV.jsx)(JV.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, XV.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...GV("freeCamDown"),
            children: (0, XV.jsx)(JV.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Xg = FV(6088),
      Mg = FV(39504),
      Lg = FV(10200),
      jg = FV(10224),
      Rg = FV(10234);
    const eg = [],
      gg = (0, lV.memo)((function() {
        const VV = (0, aG.n)(),
          {
            gameState: GV
          } = (0, wV.l)(["gameState"]),
          FV = "inGame" === GV;
        return (0, xV.c)("replayViewerRequested", (VV => {
          (0, aG.j)("toggle" === VV ? !(0, aG.g)() : "open" === VV)
        })), (0, lV.useEffect)((() => {
          if (!FV) return;
          const VV = (0, we.p)();
          (0, Ye.i)().then((GV => null !== GV ? (0, Lg.c)(GV) : null === VV ? void 0 : (0, Lg.g)(VV.key, VV.start))).catch((VV => {
            (0, aG.j)(!0), (0, Mg.f)(VV)
          }))
        }), [FV]), VV ? (0, XV.jsx)(Yg, {}) : null
      })),
      Yg = (0, lV.memo)((function() {
        var VV, GV, FV, kV, iV, fV, yV, IV, dV, MV, LV, RV, eV, gV;
        const YV = lV.useRef(null),
          [oV, OV] = (0, lV.useState)(1),
          [qV, AV] = (0, lV.useState)(null),
          [TV, cV] = (0, lV.useState)(!1),
          {
            isTouchScreen: pV
          } = (0, wV.l)(["isTouchScreen"]),
          aV = (0, xV.i)("replay"),
          BV = (0, xV.i)("replayEdits"),
          mV = null !== aV,
          DV = null !== (VV = null === aV || void 0 === aV ? void 0 : aV.PX) && void 0 !== VV ? VV : 0,
          CV = null !== (GV = null === aV || void 0 === aV ? void 0 : aV.totalTicks) && void 0 !== GV ? GV : 0,
          UV = Math.max(0, CV - 1),
          EV = null !== (FV = null === aV || void 0 === aV ? void 0 : aV.playing) && void 0 !== FV && FV,
          uV = null !== (kV = null === aV || void 0 === aV ? void 0 : aV.speed) && void 0 !== kV ? kV : 1,
          rV = null !== (iV = null === aV || void 0 === aV ? void 0 : aV.qM) && void 0 !== iV ? iV : 20,
          ZV = null !== qV && void 0 !== qV ? qV : DV,
          WV = null !== (fV = null === aV || void 0 === aV ? void 0 : aV.freecam) && void 0 !== fV && fV,
          vV = null !== (yV = null === aV || void 0 === aV ? void 0 : aV.cameraMode) && void 0 !== yV ? yV : "recording",
          SV = null !== (IV = null === BV || void 0 === BV ? void 0 : BV.cameraKeyframes) && void 0 !== IV ? IV : eg,
          PV = null !== (dV = null === BV || void 0 === BV ? void 0 : BV.playbackMark) && void 0 !== dV ? dV : null,
          HV = (0, Gg.k)(null !== (MV = null === aV || void 0 === aV ? void 0 : aV.id) && void 0 !== MV ? MV : null),
          nV = mV && (0, Gg.b)() && me(PV, null !== (LV = null === HV || void 0 === HV ? void 0 : HV.gameMark) && void 0 !== LV ? LV : null),
          {
            t: sV
          } = (0, tV.D)(),
          NV = null !== (RV = null === BV || void 0 === BV ? void 0 : BV.fileName) && void 0 !== RV ? RV : null,
          zV = null !== (eV = null === BV || void 0 === BV ? void 0 : BV.unsavedChanges) && void 0 !== eV && eV,
          bV = null !== (gV = null === BV || void 0 === BV ? void 0 : BV.suggestSaveAs) && void 0 !== gV && gV,
          hV = (0, xV.i)("replayVideoExporting"),
          QV = !hV && mV && ("freecam" === vV || ("recording" === vV || "keyframe" === vV) && !EV),
          VG = pV && mV && "freecam" === vV && !hV && !TV;
        (0, FF.e)(!0, !0, "ReplayViewerOverlay"), (0, lV.useEffect)((() => {
          jV.gameBridge.send("syncReplayCameraMode", null)
        }), [WV]);
        const GG = (0, lV.useCallback)(((VV, GV) => {
            jV.gameBridge.send("seekReplay", {
              PX: VV,
              ignorePlaybackMark: null === GV || void 0 === GV ? void 0 : GV.ignorePlaybackMark
            })
          }), []),
          FG = (0, lV.useCallback)((() => {
            jV.gameBridge.send("setReplayPlaying", !1)
          }), []),
          kG = (0, lV.useCallback)(((VV, GV) => {
            jV.gameBridge.send("moveReplayCameraKeyframe", {
              from: VV,
              to: GV
            })
          }), []),
          iG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("setReplayCameraKeyframe", VV)
          }), []),
          lG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("deleteReplayCameraKeyframes", {
              start: VV,
              end: VV
            })
          }), []),
          fG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("deleteReplayCameraKeyframes", {
              start: VV.startTick,
              end: VV.endTick
            })
          }), []),
          KG = (0, lV.useCallback)((() => jV.gameBridge.lookup("replayCamera", null)), []),
          yG = (0, lV.useCallback)((VV => {
            AV(VV)
          }), []),
          IG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("setReplayPlaybackMark", {
              inTick: VV.startTick,
              outTick: VV.endTick
            })
          }), []),
          dG = (0, lV.useCallback)((() => {
            jV.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          XG = (0, lV.useCallback)((VV => {
            const GV = jV.gameBridge.latest("replay");
            if (null === GV || VV.endTick <= VV.startTick) return;
            const FV = VV.startTick,
              kV = VV.endTick;
            Ck.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((VV => {
              var iV;
              if (!0 !== VV) return;
              if ((null === (iV = jV.gameBridge.latest("replay")) || void 0 === iV ? void 0 : iV.id) !== GV.id) return;
              jV.gameBridge.send("cropReplay", {
                start: FV,
                end: kV
              }) && ((0, Gg.c)(GV.id, FV, kV), AV(null), OV(1))
            }))
          }), []),
          MG = (0, lV.useCallback)(((VV, GV) => {
            OV(1), AV(null), (0, Gg.g)(VV, GV).catch(Mg.f)
          }), []),
          LG = (0, lV.useCallback)(((VV, GV) => {
            (0, jg.b)().then((FV => {
              FV && MG(VV, GV)
            }))
          }), [MG]),
          jG = (0, lV.useCallback)((VV => {
            var GV;
            const FV = null === (GV = VV.target.files) || void 0 === GV ? void 0 : GV[0];
            if (VV.target.value = "", !FV) return;
            const kV = new FileReader;
            kV.onload = () => {
              LG(new Uint8Array(kV.result), {
                fileName: FV.name
              })
            }, kV.onerror = () => {
              (0, Mg.f)(kV.error)
            }, kV.readAsArrayBuffer(FV)
          }), [LG]),
          RG = (0, lV.useCallback)((() => {
            const VV = () => {
              null !== YV.current && (0, Xg.d)(YV.current)
            };
            Xe() ? async function() {
              try {
                const [VV] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [de]
                }), GV = await VV.getFile();
                return {
                  handle: VV,
                  bytes: new Uint8Array(await GV.arrayBuffer())
                }
              } catch (VV) {
                if (Me(VV)) return null;
                throw VV
              }
            }().then((VV => {
              VV && LG(VV.bytes, {
                fileHandle: VV.handle
              })
            })).catch((GV => {
              console.error(GV), Ck.NotificationProvider.showPromptPopup({
                title: Mg.d,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((GV => {
                !0 === GV && VV()
              }))
            })): VV()
          }), [LG]),
          eG = (0, lV.useCallback)((async function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let GV;
            try {
              GV = await ge(VV, {
                files: (0, DL.d)(),
                pickerSupported: Xe,
                chooseFile: Le,
                write: je,
                downloadSupported: UL.j,
                download: UL.n,
                onFallback: console.error
              })
            } catch (FV) {
              return void(0, Mg.i)("Failed to save recording", FV)
            }
            "written" !== GV && "downloaded" !== GV || (() => {
              const VV = Ck.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                VV.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          gG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("replayAction", VV)
          }), []),
          YG = (0, lV.useCallback)((VV => {
            OV((GV => ce(GV, VV)))
          }), []),
          wG = (0, lV.useCallback)((VV => {
            if (!jV.gameBridge.latest("replayVideoExporting")) switch (VV) {
              case "replayLoad":
                RG();
                break;
              case "replaySave":
                eG(!1);
                break;
              case "replaySaveAs":
                eG(!0);
                break;
              case "replayTimelineZoomIn":
                YG("in");
                break;
              case "replayTimelineZoomOut":
                YG("out")
            }
          }), [RG, eG, YG]);
        (0, xV.c)("replayUiActionRequested", wG);
        const oG = (0, lV.useCallback)((VV => {
            jV.gameBridge.send("setReplayCameraMode", VV)
          }), []),
          OG = mV ? Ti.d : Ti.h,
          tG = zV && !bV ? Ti.h : Ti.d,
          qG = zV && bV ? Ti.h : Ti.d;
        return (0, XV.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, XV.jsx)(Fg, {
            enabled: QV
          }), VG && (0, XV.jsx)(dg, {}), (0, XV.jsx)("input", {
            ref: YV,
            type: "file",
            accept: UL.d,
            className: "ReplayViewerFileInput",
            onChange: jG
          }), (0, XV.jsxs)("div", {
            className: KV()("ReplayViewerBar", {
              Collapsed: TV
            }),
            children: [nV && (0, XV.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, XV.jsx)(JV.e, {
                name: "trophy"
              }), " ", sV("matchHistory:potgWatching")]
            }), (0, XV.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                TV ? cV(!1) : mV ? cV(!0) : (0, aG.d)()
              },
              "aria-expanded": !TV,
              "aria-label": TV ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, XV.jsx)(JV.e, {
                name: TV ? "angle-up" : "angle-down"
              })
            }), !TV && (0, XV.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [mV && CV > 0 && (0, XV.jsx)(Vg, {
                maxTick: UV,
                displayTick: ZV,
                qM: rV,
                cameraKeyframes: SV,
                playbackMark: PV,
                moments: HV,
                onSeek: GG,
                onPause: FG,
                onScrubTickChange: yG,
                onMoveCameraKeyframe: kG,
                onUpdateCameraKeyframe: iG,
                onDeleteCameraKeyframe: lG,
                onUseCurrentCamera: KG,
                onMarkRange: IG,
                onCropRange: XG,
                onDeleteKeyframesInRange: fG,
                onClearMark: dG,
                zoomLevel: oV,
                onZoomLevelChange: OV
              }, UV), (0, XV.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, XV.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, XV.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [mV && (0, XV.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== NV && void 0 !== NV ? NV : "Unsaved recording", zV ? " *" : ""]
                    }), (0, XV.jsxs)(OG, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        wG("replayLoad")
                      },
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, XV.jsxs)(Ti.d, {
                      className: "ReplayViewerActionButton",
                      onClick: aG.d,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, XV.jsxs)(tG, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        wG("replaySave")
                      },
                      disabled: !mV,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, XV.jsxs)(Ti.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        jV.gameBridge.send("leaveGame", {
                          reloadPath: (0, Rg.f)()
                        })
                      },
                      disabled: !mV,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, XV.jsxs)(qG, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        wG("replaySaveAs")
                      },
                      disabled: !mV,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, XV.jsxs)(Ti.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        jV.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !mV || 0 === CV || hV,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, XV.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, XV.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, XV.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, XV.jsx)(zM.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, XV.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, XV.jsx)(fy.i, {
                        tooltipInner: (0, XV.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, XV.jsxs)(Ti.W, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === vV,
                          onClick: () => {
                            oG("recording")
                          },
                          disabled: !mV,
                          children: ["Recorded ", (0, XV.jsx)(JV.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, XV.jsx)(fy.i, {
                        tooltipInner: (0, XV.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, XV.jsxs)(Ti.W, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === vV,
                          onClick: () => {
                            oG("freecam")
                          },
                          disabled: !mV,
                          children: ["Free ", (0, XV.jsx)(JV.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, XV.jsx)(fy.i, {
                        tooltipInner: (0, XV.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, XV.jsxs)(Ti.W, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === vV,
                          onClick: () => {
                            oG("keyframe")
                          },
                          disabled: !mV,
                          children: ["Preview ", (0, XV.jsx)(JV.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, XV.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, XV.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, XV.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, XV.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: Ae(ZV, rV)
                      }), (0, XV.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, XV.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: Ae(UV, rV)
                      })]
                    }), (0, XV.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", ZV, " / ", UV]
                    })]
                  }), (0, XV.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, XV.jsxs)(Ti.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        gG("replaySkipBack")
                      },
                      disabled: !mV,
                      children: [(0, XV.jsxs)("span", {
                        children: [" ", (0, XV.jsx)(JV.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, XV.jsx)(zM.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, XV.jsxs)(Ti.h, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        jV.gameBridge.send("setReplayPlaying", !EV)
                      },
                      disabled: !mV,
                      children: [(0, XV.jsxs)("span", {
                        children: [" ", EV ? (0, XV.jsx)(JV.e, {
                          name: "pause"
                        }) : (0, XV.jsx)(JV.e, {
                          name: "play"
                        }), " "]
                      }), (0, XV.jsx)(zM.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, XV.jsxs)(Ti.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        gG("replaySkipForward")
                      },
                      disabled: !mV,
                      children: [(0, XV.jsxs)("span", {
                        children: [" ", (0, XV.jsx)(JV.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, XV.jsx)(zM.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, XV.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, XV.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, XV.jsxs)(Ti.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gG("replayRecordKeyframe")
                      },
                      disabled: !mV,
                      children: [(0, XV.jsx)(zM.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, XV.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, XV.jsx)(Kg, {
                      disabled: !mV
                    }), PV && (0, XV.jsx)(Ti.W, {
                      className: "ReplayViewerActionButton",
                      onClick: dG,
                      disabled: !mV,
                      children: (0, XV.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, XV.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, XV.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, XV.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, XV.jsx)(Ti.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gG("replaySpeedDown")
                        },
                        disabled: !mV || (0, CL.h)(uV),
                        children: (0, XV.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, XV.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [uV, "\xd7"]
                      }), (0, XV.jsx)(Ti.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gG("replaySpeedUp")
                        },
                        disabled: !mV || (0, CL.d)(uV),
                        children: (0, XV.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, XV.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, XV.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, XV.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, XV.jsxs)(Ti.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          wG("replayTimelineZoomOut")
                        },
                        disabled: !mV || oV <= oe[0],
                        children: [(0, XV.jsx)("span", {
                          children: " \u2212 "
                        }), (0, XV.jsx)(zM.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, XV.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: Te(oV)
                      }), (0, XV.jsxs)(Ti.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          wG("replayTimelineZoomIn")
                        },
                        disabled: !mV || oV >= oe[oe.length - 1],
                        children: [(0, XV.jsx)("span", {
                          children: " + "
                        }), (0, XV.jsx)(zM.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, XV.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !mV && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var wg = FV(1837);

    function og() {
      const [, VV] = (0, lV.useState)(0);
      return (0, IV.d)("replayViewer|uiVisibilityChanged", (() => {
          VV((VV => VV + 1))
        })), (0, IV.d)("replayViewer|replayLoaded", (() => {
          VV((VV => VV + 1))
        })),
        function() {
          if (!(0, wg.d)()) return {};
          const VV = {
              [kg.b]: "true"
            },
            GV = (0, ig.c)();
          for (const {
              group: FV,
              dataAttr: kV
            }
            of kg.f) kV && !GV[FV] && (VV[kV] = "true");
          return VV
        }()
    }
    var Og = FV(39236),
      tg = FV(12846);
    const qg = new Set(Object.values(HV.n));

    function Ag(VV) {
      jV.gameBridge.send("pressCustomButton", {
        id: VV,
        down: !0
      }), jV.gameBridge.send("pressCustomButton", {
        id: VV,
        down: !1
      })
    }
    var Tg = FV(12835);
    const cg = (0, lV.memo)((function() {
      var VV, GV, FV;
      const kV = (0, oV.l)("customButtons");
      (0, lV.useEffect)((() => kV ? (jV.gameBridge.send("bindCustomButtonKeys", kV.filter(tg.f).map((VV => {
        let {
          id: GV,
          keycode: FV
        } = VV;
        return {
          id: GV,
          keycode: FV
        }
      }))), () => {
        jV.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [kV]);
      const iV = (0, SV.c)(),
        fV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.filter((VV => {
          return (0, tg.f)(VV) && !(iV && (GV = VV.id, qg.has(GV)));
          var GV
        }))) && void 0 !== VV ? VV : [],
        KV = (0, Tg.j)(),
        yV = null !== (GV = null === (FV = (0, yF.e)()) || void 0 === FV ? void 0 : FV.hideButtonHints) && void 0 !== GV && GV,
        IV = "customButton" !== (null === KV || void 0 === KV ? void 0 : KV.kind) || yV ? null : KV.id,
        dV = fV.length > 0,
        MV = (0, lV.useRef)(null);
      return (0, lV.useLayoutEffect)((() => {
        if (!dV) return () => {};
        const VV = MV.current,
          GV = VV.closest(".InGameUi"),
          FV = () => {
            GV.style.setProperty("--custom-buttons-top", `${VV.offsetTop}px`)
          };
        FV();
        const kV = new ResizeObserver(FV);
        return kV.observe(VV), kV.observe(VV.parentElement), () => {
          kV.disconnect(), GV.style.removeProperty("--custom-buttons-top")
        }
      }), [dV]), (0, XV.jsx)("div", {
        ref: MV,
        className: "" + ((0, kF.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: fV.map((VV => {
          var GV, FV;
          return (0, XV.jsx)(pg, {
            button: VV,
            padGlyph: VV.id === IV && null !== (GV = null === (FV = (0, HG.f)()) || void 0 === FV ? void 0 : FV.getBoundButton("actionButton")) && void 0 !== GV ? GV : null
          }, VV.id)
        }))
      })
    }));

    function pg(VV) {
      let {
        button: GV,
        padGlyph: FV
      } = VV;
      const kV = (0, lV.useRef)(null),
        iV = () => {
          null !== kV.current && (kV.current = null, jV.gameBridge.send("pressCustomButton", {
            id: GV.id,
            down: !1
          }))
        };
      (0, lV.useEffect)((() => iV), []);
      const fV = (0, tk.c)(iV, {
          pressesOnPointerDown: !0
        }),
        KV = VV => {
          kV.current === VV.pointerId && iV()
        };
      return (0, XV.jsxs)("div", {
        className: "CustomIcon",
        ...fV,
        onLostPointerCapture: KV,
        children: [(0, XV.jsx)(WV.b, {
          icon: GV.icon,
          keyboardHint: (0, tg.d)(GV.keycode),
          padGlyph: FV,
          onPointerDown: VV => {
            try {
              VV.currentTarget.setPointerCapture(VV.pointerId)
            } catch {
              return
            }
            null === kV.current && jV.gameBridge.send("pressCustomButton", {
              id: GV.id,
              down: !0
            }), kV.current = VV.pointerId
          },
          onPointerUp: KV,
          onPointerCancel: KV,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), GV.description && (0, XV.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: GV.description
        })]
      })
    }
    const ag = {
        [HV.n.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [HV.n.next]: "sessionBasedGame:spectatorNextPlayer",
        [HV.n.swapView]: "sessionBasedGame:spectatorSwapView",
        [HV.n.flyFree]: "sessionBasedGame:spectatorFreecam",
        [HV.n.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [HV.n.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Bg = new Set([HV.n.previous, HV.n.next, HV.n.swapView]);

    function mg(VV, GV) {
      return [...document.querySelectorAll(VV)].flatMap((VV => {
        const FV = VV.getBoundingClientRect();
        return FV.width > 0 && GV(FV) && "hidden" !== getComputedStyle(VV).visibility ? [FV] : []
      }))
    }

    function Dg(VV) {
      return null === VV.watching ? "flying" : VV.close ? "close" : "chase"
    }
    const Cg = (0, lV.memo)((function() {
        const VV = (0, oV.l)("_spectatorHud"),
          {
            t: GV
          } = (0, tV.D)();
        return VV ? (0, XV.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Dg(VV),
          children: (0, XV.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, XV.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, XV.jsx)(JV.e, {
                name: "eye"
              }), GV("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Ug = (0, lV.memo)((function() {
        const VV = (0, oV.l)("_spectatorHud"),
          GV = (0, oV.l)("customButtons"),
          {
            t: FV
          } = (0, tV.D)();
        if (!VV) return null;
        const kV = (null !== GV && void 0 !== GV ? GV : []).filter((VV => void 0 !== ag[VV.id]));
        return 0 === kV.length ? null : (0, XV.jsx)(Jg, {
          children: kV.map((VV => (0, XV.jsx)(Eg, {
            button: VV,
            label: FV(ag[VV.id])
          }, VV.id)))
        })
      }));

    function Jg(VV) {
      let {
        children: GV
      } = VV;
      const FV = (0, lV.useRef)(null),
        {
          isTouchScreen: kV
        } = (0, wV.l)(["isTouchScreen"]),
        iV = (0, lV.useRef)(null);
      return (0, IV.d)(LG.c, (() => {
        var VV;
        null === (VV = iV.current) || void 0 === VV || VV.call(iV)
      })), (0, lV.useLayoutEffect)((() => {
        const VV = FV.current;
        if (!kV || !VV) return;
        const GV = () => {
          VV.style.removeProperty("translate");
          const GV = VV.getBoundingClientRect(),
            FV = mg(".JoystickBase, .TouchSprintHit", (VV => VV.left < GV.right && VV.right > GV.left && VV.bottom > GV.top)).map((VV => VV.top)),
            kV = (0, LG.l)(GV.left, GV.right, -1 / 0);
          null !== kV && FV.push(kV);
          let iV = 0 === FV.length ? 0 : GV.bottom + 6 - Math.min(...FV);
          for (let VV = 0; iV > 0 && VV < 3; VV++) {
            const VV = GV.top - iV,
              FV = GV.bottom - iV,
              kV = mg(".Joystick.Resting .JoystickBase, .TouchSprintHit", (kV => kV.left < GV.right && kV.right > GV.left && kV.top < FV + 6 && kV.bottom > VV)).map((VV => VV.top));
            if (0 === kV.length) break;
            iV = GV.bottom + 6 - Math.min(...kV)
          }
          iV > 0 && VV.style.setProperty("translate", `0 ${-Math.ceil(iV)}px`)
        };
        iV.current = GV, GV();
        const lV = new ResizeObserver(GV);
        return lV.observe(VV), lV.observe(VV.parentElement), window.addEventListener("resize", GV), () => {
          iV.current = null, lV.disconnect(), window.removeEventListener("resize", GV), VV.style.removeProperty("translate")
        }
      }), [kV]), (0, XV.jsx)("div", {
        ref: FV,
        className: "SpectatorControlsBar",
        children: GV
      })
    }

    function Eg(VV) {
      let {
        button: GV,
        label: FV
      } = VV;
      const kV = GV.id === HV.n.playAgain,
        iV = Bg.has(GV.id),
        lV = kV ? Ti.h : Ti.d,
        fV = (0, tg.d)(GV.keycode);
      return (0, XV.jsx)(lV, {
        className: KV()("SpectatorButton", {
          SpectatorIconButton: iV,
          SpectatorPlayAgain: kV
        }),
        onClick: () => {
          Ag(GV.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: iV ? FV : void 0,
        title: iV ? void 0 === fV ? FV : `${FV} (${fV})` : void 0,
        children: (0, XV.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, XV.jsx)(JV.e, {
            name: GV.icon
          }), !iV && (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: FV
            }), (0, XV.jsx)(zM.e, {
              className: "SpectatorButtonKey",
              keyCode: GV.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var ug = FV(42677),
      rg = FV(1184);

    function Zg(VV) {
      const GV = wV.e.get("clientEscMenuOptions");
      return "mouse" === VV ? GV.mouseSensitivity : (0, rg.t)(GV)
    }
    const Wg = (0, lV.memo)((function() {
      const VV = (0, oV.l)("_spectatorHud");
      return VV && null !== VV.watching ? (0, XV.jsx)(vg, {}) : null
    }));

    function vg() {
      const VV = (0, lV.useRef)(null);
      return (0, lV.useEffect)((() => {
        const GV = VV.current,
          FV = (0, XF.o)(GV);
        let kV = null;
        const iV = VV => {
            if (null !== kV && kV.pointerId !== VV.pointerId) return;
            const FV = 0 === VV.button || 2 === VV.button && "mouse" === VV.pointerType;
            if (kV = FV ? {
                pointerId: VV.pointerId,
                button: VV.button,
                x: VV.clientX,
                y: VV.clientY,
                dragging: !1,
                lastX: VV.clientX,
                lastY: VV.clientY,
                sensitivity: Zg(VV.pointerType)
              } : null, null !== kV) try {
              GV.setPointerCapture(VV.pointerId)
            } catch {}
          },
          lV = (VV, GV) => {
            if (VV.dragging)(0, ug.e)(GV.clientX - VV.lastX, GV.clientY - VV.lastY, VV.sensitivity);
            else {
              if (Math.hypot(GV.clientX - VV.x, GV.clientY - VV.y) <= 12) return;
              VV.dragging = !0
            }
            VV.lastX = GV.clientX, VV.lastY = GV.clientY
          },
          fV = VV => {
            var GV;
            (null === (GV = kV) || void 0 === GV ? void 0 : GV.pointerId) === VV.pointerId && lV(kV, VV)
          },
          KV = VV => {
            var GV;
            if ((null === (GV = kV) || void 0 === GV ? void 0 : GV.pointerId) !== VV.pointerId) return;
            const FV = kV;
            kV = null, FV.dragging ? lV(FV, VV) : FV.button === VV.button && Math.hypot(VV.clientX - FV.x, VV.clientY - FV.y) <= 12 && Ag(2 === FV.button ? HV.n.previous : HV.n.view)
          },
          yV = VV => {
            var GV;
            (null === (GV = kV) || void 0 === GV ? void 0 : GV.pointerId) === VV.pointerId && (kV = null)
          };
        return GV.addEventListener("pointerdown", iV), GV.addEventListener("pointermove", fV), GV.addEventListener("pointerup", KV), GV.addEventListener("pointercancel", yV), GV.addEventListener("lostpointercapture", yV), () => {
          FV(), GV.removeEventListener("pointerdown", iV), GV.removeEventListener("pointermove", fV), GV.removeEventListener("pointerup", KV), GV.removeEventListener("pointercancel", yV), GV.removeEventListener("lostpointercapture", yV), (0, ug.h)()
        }
      }), []), (0, XV.jsx)("div", {
        ref: VV,
        className: "SpectatorViewCatcher"
      })
    }
    const Sg = function(VV) {
      const GV = new URLSearchParams(VV).get("prepaint");
      return "zero" === GV || "near" === GV ? GV : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Pg(VV) {
      null !== Sg && console.log(`[prepaint] ${VV} at ${Math.round(performance.now())} ms`)
    }
    var Hg = FV(42684),
      ng = FV(12934);

    function xg(VV) {
      return function(VV) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return VV("hidden"), () => {};
        let GV, FV = !1;
        const kV = kV => {
            FV || (FV = !0, cancelAnimationFrame(iV), clearTimeout(GV), clearTimeout(lV), VV(kV))
          },
          iV = requestAnimationFrame((() => {
            GV = setTimeout((() => {
              kV("frame")
            }), 0)
          })),
          lV = setTimeout((() => {
            kV("backstop")
          }), 1e3);
        return () => {
          FV = !0, cancelAnimationFrame(iV), clearTimeout(GV), clearTimeout(lV)
        }
      }((GV => {
        Pg(`starting what waited for the show (${GV})`), (0, pF.unstable_batchedUpdates)(VV)
      }))
    }
    const sg = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var Ng = FV(4503),
      zg = FV(6920);
    const bg = (0, Ng.d)() ? (0, lV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(295)]).then((() => FV(54431))))) : null,
      hg = (0, lV.memo)((function(VV) {
        let {
          shown: GV
        } = VV;
        const FV = function(VV) {
            const [GV] = (0, lV.useState)((() => new eV.e(VV, null === Sg || VV ? null : xg)));
            return (0, lV.useEffect)((() => () => {
              GV.dispose()
            }), [GV]), GV
          }(GV),
          [iV] = (0, lV.useState)((() => GV ? null : new Hg.c(void 0, void 0, (VV => {
            kV.c.noteWorkDuringAdmissionWait(VV)
          }))));
        return (0, lV.useEffect)((() => null === iV ? void 0 : (0, Hg.m)(iV)), [iV]), (0, lV.useLayoutEffect)((() => {
          GV && (null === iV || void 0 === iV || iV.show(), FV.show())
        }), [GV, FV, iV]), (0, XV.jsx)(eV.b.Provider, {
          value: FV,
          children: (0, XV.jsx)(Hg.b.Provider, {
            value: iV,
            children: (0, XV.jsx)(Qg, {})
          })
        })
      })),
      Qg = (0, lV.memo)((function() {
        const {
          isUiHidden: VV,
          isUiHiddenByCamera: GV,
          isUiHiddenByPostMatch: FV,
          isChatFoldedByPostMatch: kV,
          worldPanelHud: fV,
          isTouchScreen: yV
        } = (0, wV.l)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), IV = (0, wM.e)(), dV = (0, BF.c)("experimentalNewHud"), MV = og(), LV = (0, eV.k)(), jV = (0, lV.useRef)(null), RV = (0, oV.l)("showKillfeed");
        return function() {
            const VV = (0, eV.k)();
            (0, lV.useEffect)((() => VV.whenShown(gV)), [VV])
          }(),
          function() {
            const VV = (0, oV.l)("inventoryColourOverride");
            (0, lV.useEffect)((() => {
              if (!VV) return;
              const {
                panel: GV,
                slot: FV,
                slotSelected: kV,
                slotUnavailable: iV
              } = xG(VV), lV = document.documentElement.style;
              return lV.setProperty("--InventoryPanelColour", GV), lV.setProperty("--InventorySlotColour", FV), lV.setProperty("--InventorySlotSelectedColour", kV), lV.setProperty("--InventorySlotUnavailableColour", iV), () => {
                lV.removeProperty("--InventoryPanelColour"), lV.removeProperty("--InventorySlotColour"), lV.removeProperty("--InventorySlotSelectedColour"), lV.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [VV])
          }(), QG(), (0, wM.h)(), (0, lV.useLayoutEffect)((() => LV.atShow((() => {
            var VV;
            null === (VV = jV.current) || void 0 === VV || VV.classList.remove("PreMounted")
          }))), [LV]),
          function(VV, GV) {
            const FV = (0, lV.useContext)(Hg.b);
            (0, lV.useEffect)((() => {
              const kV = Sg;
              if (null === kV || null === FV || GV.shown) return;
              let iV = !1,
                lV = null;
              const fV = () => {
                  var GV, FV, iV;
                  null === (GV = lV) || void 0 === GV || GV(), lV = null, null === (FV = VV.current) || void 0 === FV || FV.classList.remove(sg[kV]), null === (iV = VV.current) || void 0 === iV || iV.removeAttribute("inert")
                },
                KV = FV.whenAllMounted((() => {
                  const GV = VV.current;
                  null === GV || wV.e.get("isAppSkipped") ? Pg(null === GV ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (iV = !0, GV.setAttribute("inert", ""), GV.classList.add(sg[kV]), Pg(`drawing ${kV}`), lV = (0, ng.d)((() => {
                    lV = null, fV(), Pg("drawn")
                  })))
                })),
                yV = GV.atShow((() => {
                  null !== lV ? (fV(), Pg("cut short as the UI showed")) : iV || Pg("not drawn before the UI showed")
                }));
              return () => {
                KV(), yV(), fV()
              }
            }), [VV, GV, FV])
          }(jV, LV), (0, lV.useEffect)((() => dV ? LV.whenShown((() => {
            (0, iV.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [dV, LV]), (0, XV.jsxs)(XV.Fragment, {
            children: [(0, XV.jsxs)("div", {
              ref: jV,
              className: KV()("InGameUi", {
                PreMounted: !LV.shown,
                Hidden: VV,
                HiddenByCamera: GV,
                HiddenByPostMatch: FV,
                ChatFoldedByPostMatch: kV,
                HiddenByWorldPanel: null !== fV,
                WorldPanelTouchControl: "touchControls" === fV,
                [zg.d]: dV
              }),
              ...MV,
              children: [(0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(Wg, {}), (0, XV.jsx)(Jl, {}), (0, XV.jsx)(Ql, {})]
              }), (0, XV.jsx)(eV.g, {
                children: (0, XV.jsx)(Gf, {})
              }), (0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(PM, {}), (0, XV.jsx)(hM, {}), yV && (0, XV.jsx)(VL, {})]
              }), (0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(ji, {}), (0, XV.jsx)(tf, {}), (0, XV.jsx)(Sf, {}), (0, XV.jsx)(nf, {}), (0, XV.jsx)(zf, {})]
              }), (0, XV.jsx)(eV.g, {
                children: (0, XV.jsx)(yl, {
                  children: (0, XV.jsx)(Kl, {})
                })
              }), (0, XV.jsx)(eV.g, {
                children: (0, XV.jsx)(tl, {})
              }), (0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(sM.c, {}), (0, XV.jsx)(gg, {})]
              }), null, (0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(XL.h, {}), (0, XV.jsx)(ML.e, {})]
              }), (0, XV.jsx)(Hg.e, {
                children: (0, XV.jsx)(ei.o, {})
              }), (0, XV.jsxs)(Hg.e, {
                children: [dV && (0, XV.jsx)(aL, {
                  showChat: IV
                }), !dV && (0, XV.jsx)(fY, {
                  showChat: IV
                })]
              }), (0, XV.jsxs)(Hg.e, {
                children: [(0, XV.jsx)(jL, {}), (0, XV.jsx)(xM, {}), (0, XV.jsx)(Cg, {}), (0, XV.jsx)(ei.m, {})]
              }), (0, XV.jsx)(cL, {
                position: "topRight"
              }), (0, XV.jsxs)("div", {
                className: KV()("RightElements", {
                  RightElementsTouchscreen: yV
                }),
                "data-camera-keeper-host": "",
                children: [(0, XV.jsxs)("div", {
                  className: If.w,
                  "data-holds-camera-keeper": "",
                  children: [(0, XV.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, XV.jsx)(Hg.e, {
                      children: !dV && (0, XV.jsx)(uM.d, {})
                    }), (0, XV.jsx)(Hg.e, {
                      children: (0, XV.jsx)(EV, {})
                    }), (0, XV.jsxs)("div", {
                      className: If.z,
                      "data-holds-camera-keeper": "",
                      children: [(0, XV.jsx)(Hg.e, {
                        children: (0, XV.jsx)(IK.b, {})
                      }), kF.featureFlags.useSocialFeatures && (0, XV.jsx)(eV.g, {
                        children: (0, XV.jsx)(dK.d, {
                          placement: "inGame"
                        })
                      })]
                    }), kF.featureFlags.useSocialFeatures && (0, XV.jsx)(eV.g, {
                      children: (0, XV.jsx)(oK, {})
                    }), kF.featureFlags.useSocialFeatures && (0, XV.jsx)(eV.g, {
                      children: (0, XV.jsx)(mK, {})
                    }), RV && (0, XV.jsx)(eV.g, {
                      children: (0, XV.jsx)(gf, {})
                    }), (0, XV.jsx)(Hg.e, {
                      children: (0, XV.jsx)(Og.c, {})
                    })]
                  }), kF.featureFlags.useSocialFeatures && !dV && (0, XV.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, XV.jsx)(Hg.e, {
                      children: (0, XV.jsx)(vM.d, {})
                    })
                  })]
                }), (0, XV.jsxs)(Hg.e, {
                  children: [(0, XV.jsx)(ei.e, {
                    placement: "topRight"
                  }), (0, XV.jsx)(KY, {})]
                })]
              }), bg && (0, XV.jsx)(lV.Suspense, {
                fallback: null,
                children: (0, XV.jsx)(bg, {})
              }), (0, XV.jsx)("div", {
                className: "LeftCentre",
                children: (0, XV.jsx)(Hg.e, {
                  children: (0, XV.jsx)(cg, {})
                })
              }), (0, XV.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": yV ? "" : void 0,
                children: [(0, XV.jsxs)(eV.g, {
                  children: [(0, XV.jsx)(YV.f, {}), (0, XV.jsx)(DV, {})]
                }), (0, XV.jsx)(Hg.e, {
                  children: (0, XV.jsx)(GY, {})
                }), (0, XV.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": yV ? "" : void 0,
                  children: [(0, XV.jsx)("div", {
                    className: KV()("BottomLeftElements", {
                      Touch: yV
                    }),
                    children: (0, XV.jsxs)(Hg.e, {
                      children: [(0, XV.jsx)(EK, {}), !yV && !dV && (0, XV.jsx)(OL.d, {}), (0, XV.jsx)(cL, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, XV.jsx)(Hg.e, {
                    children: (0, XV.jsx)(lY, {
                      isTouchScreen: yV
                    })
                  }), (0, XV.jsx)(Hg.e, {
                    children: (0, XV.jsx)(hf, {
                      isTouchScreen: yV
                    })
                  })]
                })]
              }), (0, XV.jsx)("div", {
                className: "MiddleLeft"
              }), yV && (0, XV.jsx)(Hg.e, {
                children: (0, XV.jsx)(Sk, {})
              }), (0, XV.jsx)("div", {
                className: "CameraFadeHost",
                ref: XF.l
              })]
            }), (0, XV.jsx)(eV.g, {
              children: (0, XV.jsx)(BL.b, {})
            }), (0, XV.jsx)(eV.g, {
              children: (0, XV.jsx)(IL, {})
            }), (0, XV.jsx)(Hg.e, {
              first: !0,
              children: (0, XV.jsx)(YM, {})
            }), (0, XV.jsx)(Hg.e, {
              first: !0,
              children: (0, XV.jsx)(mL.g, {})
            }), (0, XV.jsx)(eV.g, {
              children: (0, XV.jsx)(VY, {})
            })]
          })
      }));

    function VY() {
      return (0, lV.useEffect)((() => {
        const VV = setTimeout((() => {
          (0, LV.h)()
        }), 0);
        return () => {
          clearTimeout(VV), LV.i.gR(!1)
        }
      }), []), null
    }
    const GY = (0, lV.memo)((function() {
        const VV = (0, IV.f)("aimingOverlay", "none");
        (0, cV.d)();
        const GV = (0, oV.m)("middleTextUpper"),
          FV = (0, oV.m)("middleTextLower"),
          kV = "sniper" === VV;
        return (0, XV.jsxs)("div", {
          className: "MiddleTextBottom",
          style: kV ? {
            visibility: "hidden"
          } : {},
          children: [(0, XV.jsx)(iY, {
            text: GV,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: FY,
            shown: !kV
          }), (0, XV.jsx)(iY, {
            text: FV,
            className: "MiddleText",
            maxHeightFraction: kY,
            shown: !kV
          })]
        })
      })),
      FY = .3,
      kY = .2;

    function iY(VV) {
      let {
        text: GV,
        className: FV,
        maxHeightFraction: kV,
        shown: iV
      } = VV;
      const fV = (0, lV.useRef)(null),
        KV = (0, lV.useRef)(null);
      return function(VV, GV, FV, kV) {
        (0, lV.useLayoutEffect)((() => {
          const kV = VV.current,
            iV = GV.current;
          if (!kV || !iV) return;
          let lV = -1,
            fV = -1;
          const KV = VV => (iV.style.setProperty("zoom", String(VV)), kV.getBoundingClientRect().height),
            yV = () => {
              const VV = document.documentElement.clientHeight * FV;
              let GV = 1;
              if (KV(1) > VV) {
                let FV = .5,
                  kV = 1;
                for (let GV = 0; GV < 6; GV++) {
                  const GV = (FV + kV) / 2;
                  KV(GV) <= VV ? FV = GV : kV = GV
                }
                GV = FV
              }
              fV = KV(GV), lV = kV.getBoundingClientRect().width
            };
          yV();
          let IV = 0;
          const dV = () => {
              cancelAnimationFrame(IV), IV = requestAnimationFrame(yV)
            },
            XV = new ResizeObserver((() => {
              const {
                width: VV,
                height: GV
              } = kV.getBoundingClientRect();
              VV === lV && GV === fV || dV()
            }));
          return XV.observe(kV), window.addEventListener("resize", dV), () => {
            XV.disconnect(), window.removeEventListener("resize", dV), cancelAnimationFrame(IV), iV.style.removeProperty("zoom")
          }
        }), [VV, GV, FV, kV])
      }(fV, KV, kV, GV.content), (0, fi.f)(iV && GV.hasText, KV, GV.content), (0, XV.jsx)("div", {
        ref: fV,
        className: "MiddleTextFit",
        children: (0, XV.jsx)(LL, {
          ref: KV,
          text: GV,
          className: FV
        })
      })
    }
    const lY = (0, lV.memo)((function(VV) {
        let {
          isTouchScreen: GV
        } = VV;
        const FV = (0, IV.f)("aimingOverlay", "none");
        (0, cV.d)();
        const kV = (0, oV.l)("useInventory"),
          iV = GV ? 1 : PG.d.scale();
        return (0, XV.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === FV ? "hidden" : void 0,
            zoom: 1 === iV ? void 0 : iV
          },
          children: [(0, XV.jsx)(MV, {}), (0, XV.jsx)(ei.e, {}), (0, XV.jsx)(Ug, {}), (0, XV.jsx)(gi, {}), (0, XV.jsx)(eV.g, {
            children: (0, XV.jsx)(ZM, {})
          }), (0, XV.jsxs)("div", {
            className: "HotBarRow",
            children: [kV ? (0, XV.jsx)(uG, {}) : (0, XV.jsx)(ZG, {}), (0, XV.jsx)(nG, {}), (0, XV.jsx)(cL, {
              position: "hotbar"
            })]
          })]
        })
      })),
      fY = (0, lV.memo)((function(VV) {
        let {
          showChat: GV
        } = VV;
        const {
          clientEscMenuOptions: FV,
          sessionReplayRecording: kV,
          isTouchScreen: iV
        } = (0, wV.l)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, cV.d)();
        const fV = (0, oV.l)("hideCoordinates"),
          yV = (0, lV.useRef)(null);
        return (0, lV.useLayoutEffect)((() => (0, If.K)(yV.current, document.documentElement, If.f)), []), yK(yV), (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsxs)("div", {
            className: KV()(If.o, {
              Touchscreen: iV
            }),
            ref: yV,
            children: [(0, XV.jsx)(wL, {
              logoFace: !0
            }), (0, XV.jsx)(DM, {
              show: FV.showFPS,
              asText: kV
            }), !fV && FV.showCoordinates && (0, XV.jsx)(JM, {}), !fV && FV.showChunkCoordinates && (0, XV.jsx)(EM, {}), (0, XV.jsx)(AL, {})]
          }), (0, XV.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, XV.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: GV && (0, XV.jsx)(UF, {})
            })
          })]
        })
      })),
      KY = (0, lV.memo)((function() {
        var VV, GV;
        (0, cV.d)();
        const FV = (0, oV.m)("RightInfoText"),
          kV = null !== (VV = null === (GV = (0, oV.l)("survivalOnboarding")) || void 0 === GV ? void 0 : GV.goals) && void 0 !== VV ? VV : null,
          [iV, fV] = (0, lV.useState)(null);
        (0, LG.o)(iV, ".RightElements");
        const yV = (0, lV.useRef)(null),
          IV = (0, kK.g)(yV, "y", String(FV.hasText)),
          {
            isTouchScreen: MV
          } = (0, wV.l)(["isTouchScreen"]);
        return FV.hasText || kV ? (0, XV.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, XV.jsxs)("div", {
            ref: fV,
            className: "RightInfoStack",
            children: [kV && (0, XV.jsx)(UV, {
              goals: kV
            }), (0, XV.jsx)(LL, {
              ref: yV,
              text: FV,
              className: KV()("RightInfoDiv", {
                Scrollable: MV && (IV.before || IV.after)
              }),
              children: (0, XV.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, XV.jsx)(dV.c, {
                  text: FV.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42699: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => AV
    });
    var kV = FV(76),
      iV = FV(89),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(21),
      yV = FV(6143),
      IV = FV(27),
      dV = FV(1565),
      XV = FV(42121),
      MV = FV(12943),
      LV = FV(1472),
      jV = FV(4634),
      RV = FV(12899),
      eV = FV(12925),
      gV = FV(42647),
      YV = FV(42242),
      wV = FV(12934),
      oV = FV(5006),
      OV = FV(1754),
      tV = FV(838);
    FV(12955);
    var qV = FV(1444);

    function AV() {
      const {
        t: VV
      } = (0, dV.D)(), {
        userContext: GV
      } = (0, LV.e)(), FV = (0, kV.useMemo)((() => (0, RV.p)((0, jV.x)(GV))), [GV, GV.getOwnedCosmeticPacks(), GV.dailyDrop]), lV = (0, kV.useRef)(FV);
      lV.current = FV;
      const [fV, AV] = (0, kV.useState)(null), [cV, pV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        (0, oV.i)();
        const VV = function() {
          return VV = (0, OV.n)("joinWarm"), GV = tV.e.join_wait_prewarm_v1, "on" === VV ? null : "off" === VV ? "joinWarm=off" : "join_waits" === GV ? null : "control arm";
          var VV, GV
        }();
        if (null !== VV) return void(0, MV.x)(VV);
        const GV = "nearZero" === (0, eV.c)();
        let FV, kV = !1,
          iV = !1,
          fV = () => {},
          dV = null,
          LV = !1,
          jV = "pending",
          qV = null;
        const TV = () => !kV && (0, XV.l)() && !KV.e.get("isAppSkipped"),
          cV = () => {
            const VV = (0, RV.d)(lV.current),
              GV = VV.join(" ");
            if (null === qV || qV.urls !== GV) {
              const FV = {
                urls: GV,
                decoded: "pending"
              };
              qV = FV, (0, wV.f)(VV, wV.b, {
                lowPriority: !0
              }).then((VV => {
                FV.decoded = VV, mV()
              }))
            }
            return "decoded" === qV.decoded
          },
          aV = () => {
            let VV = !1;
            if (GV) {
              const GV = (0, RV.m)(lV.current),
                kV = GV >= 0 && !(0, oV.l)("emote wheel highlight");
              if (!(0, oV.l)("emote wheel closed") || kV && !LV) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (kV) {
                var FV;
                if (cV()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: GV
                };
                VV = "pending" === (null === (FV = qV) || void 0 === FV ? void 0 : FV.decoded)
              }
            }
            const kV = (0, gV.o)("all");
            if (void 0 !== kV) {
              if ("decoded" === jV) return {
                kind: "line",
                look: (0, oV.b)(gV.k[kV][0]),
                line: kV
              };
              VV = VV || "pending" === jV
            }
            return VV ? "wait" : null
          },
          BV = (VV, GV) => {
            const FV = performance.now(),
              lV = (0, oV.o)(VV.look),
              KV = fV => {
                dV = null, kV || ("line" === VV.kind ? pV(null) : AV({
                  drawing: !1,
                  highlightSlotIdx: null
                })), fV && lV(), (0, MV.w)(VV.look, fV ? "drawn" : "cut short as the join's waits closed", performance.now() - FV), GV(), iV = !1
              };
            dV = () => {
              fV(), KV(!1)
            }, "line" === VV.kind ? pV(VV.line) : (LV = !0, AV({
              drawing: !0,
              highlightSlotIdx: VV.highlightSlotIdx
            })), fV = (0, wV.d)((() => {
              if ("emote wheel highlight" !== VV.look) return KV(!0), void mV();
              const GV = setTimeout((() => {
                KV(!0), mV()
              }), eV.b);
              fV = () => {
                clearTimeout(GV)
              }
            }))
          };

        function mV() {
          if (iV || !TV()) return;
          const VV = aV();
          if ("wait" !== VV) {
            if (null === VV) return LV = !1, void AV(null);
            iV = !0, fV = (0, wV.p)(wV.h, (VV => {
              const GV = TV() ? aV() : null;
              if ("wait" === GV || null === GV) return VV(), iV = !1, void mV();
              BV(GV, VV)
            }))
          }
        }
        const DV = () => {
            null !== dV ? dV() : (fV(), iV = !1)
          },
          CV = () => {
            DV(), LV = !1, AV(null)
          };
        (0, wV.f)(Object.values(YV.b), gV.b, {
          lowPriority: !0
        }).then((VV => {
          jV = VV, mV()
        })), cV();
        const UV = (0, XV.o)((() => {
            clearTimeout(FV), (0, XV.l)() ? mV() : FV = setTimeout((() => {
              (0, XV.l)() || CV()
            }), 0)
          })),
          JV = yV.e.onShownPackChange(oV.i),
          EV = IV.i.subscribe("appManagerUpdated|isAppSkipped", (VV => {
            VV ? CV() : mV()
          }));
        return mV(), () => {
          kV = !0, clearTimeout(FV), UV(), JV(), IV.i.unsubscribe(EV), DV()
        }
      }), []), (0, qV.jsxs)(qV.Fragment, {
        children: [null !== fV && (0, iV.createPortal)((0, qV.jsx)(TV, {
          slots: FV,
          look: fV,
          centreLabel: (0, RV.f)(FV, fV.highlightSlotIdx, VV)
        }), document.body), null !== cV && (0, qV.jsx)(gV.f, {
          index: cV
        })]
      })
    }

    function TV(VV) {
      let {
        slots: GV,
        look: FV,
        centreLabel: iV
      } = VV;
      const lV = (0, kV.useRef)(null);
      return (0, kV.useLayoutEffect)((() => {
        var VV;
        null === (VV = lV.current) || void 0 === VV || VV.toggleAttribute("inert", !0)
      }), []), (0, qV.jsx)("div", {
        ref: lV,
        className: fV()((0, RV.j)({
          closed: !0,
          closedDrawing: FV.drawing,
          closedHighlight: null !== FV.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, qV.jsx)(RV.c, {
          slots: GV,
          highlightedSlotIdx: FV.highlightSlotIdx,
          centreLabel: iV
        })
      })
    }
  },
  42686: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => ZV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(799),
      KV = FV(9598),
      yV = FV(2696),
      IV = FV(2698),
      dV = FV(1565),
      XV = FV(4455),
      MV = FV(42688),
      LV = FV(2857),
      jV = FV(116),
      RV = FV(27),
      eV = FV(42193),
      gV = FV(448),
      YV = FV(786),
      wV = FV(481),
      oV = FV(1634),
      OV = FV(2852);

    function tV(VV, GV) {
      var FV;
      let {
        name: kV,
        ranks: iV,
        cosmetics: lV
      } = VV;
      const fV = (null !== (FV = null === GV || void 0 === GV ? void 0 : GV.tags) && void 0 !== FV ? FV : []).flatMap((VV => 0 === VV.length ? VV : [...VV, String.fromCharCode(8198)])),
        KV = (null === lV || void 0 === lV ? void 0 : lV.nameColour) === gV.e || null === lV || void 0 === lV ? void 0 : lV.nameColour;
      return [...fV, ...(0, YV.r)(iV, kV, KV)]
    }
    var qV = FV(42197),
      AV = FV(5580),
      TV = FV(4979),
      cV = FV(4973),
      pV = FV(4994),
      aV = FV(4254),
      BV = FV(6621),
      mV = FV(2605),
      DV = FV(1444);
    const CV = (0, kV.memo)((function(VV) {
      let {
        playerId: GV,
        player: FV,
        row: iV,
        columnKeys: fV,
        inTeamTable: KV,
        isOtherPlayer: yV,
        isFriend: IV,
        hiddenNames: dV
      } = VV;
      const XV = (0, kV.useRef)(null),
        {
          name: MV,
          cosmetics: gV
        } = FV,
        YV = (0, AV.l)(yV, MV, dV),
        wV = KV ? null : null === iV || void 0 === iV ? void 0 : iV.colour,
        oV = (0, kV.useMemo)((() => (0, LV.b)(wV, (VV => CSS.supports("color", VV)))), [wV]);
      ! function(VV, GV, FV) {
        (0, kV.useLayoutEffect)((() => {
          const FV = VV.current;
          if (!GV || !FV) return;
          const kV = [...FV.querySelectorAll(".LobbyLeaderboardValueBg")],
            iV = kV.map((VV => VV.parentElement)),
            lV = () => {
              const VV = FV.offsetWidth,
                GV = iV.map((VV => VV.offsetLeft + VV.clientLeft));
              kV.forEach(((FV, kV) => {
                FV.style.backgroundSize = `${VV}px 100%`, FV.style.backgroundPosition = GV[0] - GV[kV] + "px 0"
              }))
            };
          lV();
          const fV = new ResizeObserver(lV);
          for (const VV of iV) fV.observe(VV);
          return () => {
            fV.disconnect();
            for (const VV of kV) VV.style.backgroundSize = "", VV.style.backgroundPosition = ""
          }
        }), [VV, GV, FV])
      }(XV, oV.backgroundImage, fV);
      const OV = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            RV.i.wX("OpenReportMenu", {
              playerEId: GV,
              playerName: MV,
              Nd: null,
              serverChatMsgId: null
            })
          }
        },
        CV = (0, pV.d)(XV, (() => {
          var VV;
          return {
            ...(0, AV.j)(GV, MV),
            showLocation: !1,
            status: null,
            extraActions: [OV],
            moderationActions: null === MV ? [] : (0, qV.b)(MV),
            friendRequestSource: "leaderboard",
            anchor: null !== (VV = XV.current.querySelector(".PlayerPfpAndName")) && void 0 !== VV ? VV : XV.current
          }
        }), [GV, MV], YV);
      return (0, DV.jsxs)("tr", {
        ref: XV,
        className: lV()({
          LobbyLeaderboardOwnRow: !yV
        }),
        "data-pad-focusable": YV || void 0,
        "data-pad-key": `player:${GV}`,
        [cV.f]: YV || void 0,
        onClick: YV ? CV.toggle : void 0,
        onContextMenu: YV ? VV => {
          CV.openOnContextMenu(VV, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: YV ? VV => {
          (0, TV.c)(VV, (() => (0, AV.j)(GV, MV).playerSocialPreview))
        } : void 0,
        children: [fV.map((VV => {
          var GV, kV;
          return (0, DV.jsxs)("td", {
            className: lV()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === VV,
              LobbyLeaderboardValueHighlighted: !yV && ("name" === VV || !!wV)
            }),
            children: [(0, DV.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === VV && (0, DV.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [gV && (0, DV.jsx)(aV.d, {
                  cosmetics: gV
                }), (0, DV.jsx)(mV.c, {
                  text: tV(FV, iV),
                  friendBadgeFor: IV ? MV : void 0
                })]
              }), "name" !== VV && (0, DV.jsx)(mV.c, {
                text: null !== (GV = null === iV || void 0 === iV || null === (kV = iV.values) || void 0 === kV ? void 0 : kV[VV]) && void 0 !== GV ? GV : ""
              })]
            }), (0, DV.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: oV
            })]
          }, VV)
        })), yV && !YV && (0, DV.jsx)(eV.b, {
          triggerElementRef: XV,
          options: [{
            icon: OV.icon,
            text: OV.text,
            onPointerDown: OV.onClick
          }, ...null === MV || jV.featureFlags.useSocialFeatures ? [] : (0, BV.d)(null, MV)]
        })]
      })
    }));
    var UV = FV(42695),
      JV = FV(7990),
      EV = FV(1463),
      uV = FV(1186);

    function rV(VV) {
      return function(VV, GV) {
        return Math.round(VV / Math.max(1.35 * GV, 11))
      }(VV, (0, XV.R)(document))
    }
    const ZV = (0, kV.memo)((function(VV) {
      let {
        fillsPage: GV = !1,
        teamColumns: FV = null
      } = VV;
      const {
        t: iV
      } = (0, dV.D)(), XV = (0, UV.b)(), LV = (0, yV.i)("players"), jV = (0, yV.i)("lobbyLeaderboardRows"), RV = (0, yV.i)("hiddenPlayerNames"), eV = (0, uV.g)(rV), YV = (0, EV.y)() && null !== FV, qV = (0, kV.useRef)(new Map), AV = (0, kV.useRef)(1), [, TV] = (0, kV.useReducer)((VV => VV + 1), 0);
      (0, kV.useEffect)((() => (0, IV.b)(TV)), []);
      const cV = (0, kV.useMemo)((() => FV ? ["name", ...FV] : Object.keys(null !== XV && void 0 !== XV ? XV : {}).filter((VV => !0 !== XV[VV].hidden))), [XV, FV]);
      if (!XV) return null;
      const pV = Object.keys(XV);
      pV.sort(((VV, GV) => XV[VV].sortPriority - XV[GV].sortPriority));
      const aV = [...LV.ids];
      aV.sort(((VV, GV) => {
        var FV, kV;
        const iV = null === (FV = jV[VV]) || void 0 === FV ? void 0 : FV.values,
          lV = null === (kV = jV[GV]) || void 0 === kV ? void 0 : kV.values;
        if (!iV || !lV) return 0;
        for (const fV of pV) {
          const VV = iV[fV],
            GV = lV[fV];
          let FV = 0;
          if ("string" == typeof VV && "string" == typeof GV ? FV = VV.localeCompare(GV) : "number" == typeof VV && "number" == typeof GV ? FV = VV - GV : "number" == typeof VV && "string" == typeof GV ? FV = 1 : "string" == typeof VV && "number" == typeof GV && (FV = -1), FV) return FV * ("ascending" === XV[fV].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const BV = VV => {
        var GV, FV;
        return null === (GV = jV[VV]) || void 0 === GV || null === (FV = GV.values) || void 0 === FV ? void 0 : FV[fV.H.team]
      };
      let ZV, WV = [aV];
      if (GV) {
        const VV = VV => {
            const GV = "object" === typeof VV ? [VV].flat() : [String(VV)];
            return function(VV, GV) {
              let FV = .65 * Math.max(...VV.split("\n").map((VV => VV.length)));
              for (const iV of GV)
                if ("object" === typeof iV && "icon" in iV) FV += 1.8;
                else if ("object" === typeof iV && "entityName" in iV) {
                var kV;
                FV += 1.35 * (null !== (kV = iV.ranks) && void 0 !== kV ? kV : []).filter((VV => gV.o[VV].visible)).length
              } else(0, wV.ac)(iV) && (FV += (0, OV.w)(iV, 16).width / 16 + .7);
              return FV
            }((0, MV.d)(iV, GV, RV), GV)
          },
          GV = cV.reduce(((GV, FV) => {
            var kV, iV;
            const lV = aV.map((GV => {
                var kV, iV, lV;
                return VV("name" === FV ? tV(LV.byId[GV], jV[GV]) : null !== (kV = null === (iV = jV[GV]) || void 0 === iV || null === (lV = iV.values) || void 0 === lV ? void 0 : lV[FV]) && void 0 !== kV ? kV : "")
              })),
              fV = Math.max(null !== (kV = qV.current.get(FV)) && void 0 !== kV ? kV : 0, VV(null !== (iV = XV[FV].displayName) && void 0 !== iV ? iV : ""), ...lV);
            return qV.current.set(FV, fV), GV + function(VV, GV) {
              return ("name" === VV ? Math.min(2 + Math.max(GV, .65 * oV.k), 32) : Math.min(GV, 24)) + 1
            }(FV, fV)
          }), 0);
        FV ? WV = function(VV, GV, FV) {
          const kV = new Map;
          for (const lV of VV) {
            var iV;
            const VV = GV(lV);
            kV.set(VV, [...null !== (iV = kV.get(VV)) && void 0 !== iV ? iV : [], lV])
          }
          return [...kV.values()].sort(((VV, GV) => Number(GV.includes(FV)) - Number(VV.includes(FV))))
        }(aV, BV, LV.localId) : (WV = function(VV, GV, FV, kV) {
          const iV = Math.min(kV, Math.round(VV.length / 5)),
            lV = Math.max(iV, Math.round(VV.length / 7)),
            fV = Math.max(1, Math.min(lV, Math.floor(FV / GV)));
          return Array.from({
            length: fV
          }, ((GV, FV) => VV.slice(Math.ceil(FV * VV.length / fV), Math.ceil((FV + 1) * VV.length / fV))))
        }(aV, GV, eV, AV.current), AV.current = WV.length);
        const kV = WV.map((VV => VV.length));
        ZV = {
          "--rows": Math.max(1, YV ? aV.length : Math.max(...kV)),
          "--headings": YV ? WV.length : 1,
          "--tablesEms": (YV ? 1 : WV.length) * GV
        }
      }
      const vV = VV => {
          var GV;
          const FV = VV.includes(LV.localId),
            kV = VV.length,
            lV = 1 === kV ? iV("lobbyManage:playerCountOne") : iV("lobbyManage:playerCount", {
              count: String(kV)
            });
          return (0, DV.jsxs)(DV.Fragment, {
            children: [(0, DV.jsx)("b", {
              children: (0, DV.jsx)(mV.c, {
                text: null !== (GV = BV(VV[0])) && void 0 !== GV ? GV : ""
              })
            }), FV && iV("lobbyManage:yourTeam"), FV && !YV && " \u2022 ", !(FV && YV) && lV]
          })
        },
        SV = VV => cV.map((GV => {
          var kV;
          const iV = null !== FV && "name" === GV;
          return {
            key: GV,
            header: (0, DV.jsxs)("div", {
              className: lV()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === GV
              }),
              children: [iV && vV(VV), !iV && (0, DV.jsx)(mV.c, {
                text: null !== (kV = XV[GV].displayName) && void 0 !== kV ? kV : ""
              })]
            })
          }
        })),
        PV = KV.c.lobbyLeaderboardInfo.name.displayName,
        HV = !FV && 1 === cV.length && XV[cV[0]].displayName === PV;
      return (0, DV.jsx)("div", {
        className: lV()("LobbyLeaderboard", {
          FillsPage: GV,
          NoHeadings: HV,
          ByTeam: FV,
          Stacked: YV
        }),
        children: (0, DV.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: ZV,
          children: WV.map(((VV, GV) => {
            var kV;
            return (0, DV.jsx)(JV.b, {
              columns: SV(VV),
              style: FV ? {
                "--team": null === (kV = jV[VV[0]]) || void 0 === kV ? void 0 : kV.colour
              } : void 0,
              rows: VV,
              getRowKey: VV => VV,
              renderRow: VV => {
                const GV = LV.byId[VV];
                return (0, DV.jsx)(CV, {
                  playerId: VV,
                  player: GV,
                  row: jV[VV],
                  columnKeys: cV,
                  inTeamTable: null !== FV,
                  isOtherPlayer: VV !== LV.localId,
                  isFriend: (0, IV.e)(GV.name, RV),
                  hiddenNames: RV
                })
              }
            }, GV)
          }))
        })
      })
    }))
  },
  42688: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV
    });
    var kV = FV(169),
      iV = FV(1565);

    function lV(VV, GV, FV) {
      return GV.map((GV => {
        if ("string" === typeof GV) return GV;
        const kV = "str" in GV ? GV.str : GV;
        return "string" === typeof kV ? kV : "entityName" in kV ? kV.entityName : "translationKey" in kV ? VV(kV.translationKey, (0, iV.s)(kV.params, FV)) : ""
      })).join("")
    }

    function fV(VV, GV, FV, lV, fV) {
      return fV - lV < 6e4 ? VV(`${FV}JustNow`) : VV(FV, {
        time: (0, kV.R)((0, iV.p)(GV, FV), lV, fV)
      })
    }
  },
  42626: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => OV,
      g: () => oV
    });
    var kV = FV(4008),
      iV = FV(1966),
      lV = FV(76),
      fV = FV(42628),
      KV = FV(3981),
      yV = FV(1690),
      IV = FV(2645),
      dV = FV(2605),
      XV = FV(1979),
      MV = FV(1565),
      LV = FV(42632),
      jV = FV(1414),
      RV = FV.n(jV),
      eV = FV(1832),
      gV = FV(1897),
      YV = FV(1664),
      wV = FV(1444);
    const oV = "SleepingOverlay";

    function OV() {
      const {
        t: VV
      } = (0, MV.D)(), [GV, FV] = (0, lV.useState)(!1), [jV, OV] = (0, lV.useState)(null), [qV, AV] = (0, lV.useState)(1), [TV, cV] = (0, lV.useState)(!1), [pV, aV] = (0, lV.useState)(!1), BV = (0, lV.useRef)(0), mV = (0, lV.useRef)(!1), DV = (0, lV.useRef)(!1), CV = (0, lV.useRef)(), UV = (0, lV.useRef)(null);

      function JV() {
        const VV = null !== jV && void 0 !== jV ? jV : "Rested Speed";
        IV.gameBridge.send("wakeUp", pV ? VV : null), UV.current = null, FV(!1), OV(null), AV(1), cV(!1), aV(!1)
      }

      function EV() {
        return !TV && (JV(), !0)
      }
      return (0, iV.d)("PlayerPhysicsTypeUpdate", (VV => {
        VV !== UV.current && (UV.current = VV, VV === fV.s.SLEEPING ? (DV.current || (BV.current = IV.gameBridge.lookup("cameraZoom", null), DV.current = !0), mV.current = !0, IV.gameBridge.send("setCameraZoom", 3), FV(!0), AV(function() {
          for (const VV of IV.gameBridge.lookup("blocksStandingOn", null)) {
            if (LV.b.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
            if (LV.b.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
            if (LV.b.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
          }
          return 1
        }())) : (DV.current = !1, FV(!1), OV(null), AV(1)))
      })), (0, lV.useEffect)((() => () => {
        (0, yV.u)(oV)
      }), []), (0, lV.useEffect)((() => {
        GV ? (0, yV.w)(oV) : ((0, yV.u)(oV), mV.current && (IV.gameBridge.send("setCameraZoom", BV.current), mV.current = !1))
      }), [GV]), (0, YV.v)("overlay", CV, EV, GV), (0, wV.jsx)(kV.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: GV,
        timeout: 300,
        nodeRef: CV,
        unmountOnExit: !0,
        children: (0, wV.jsx)("div", {
          ref: CV,
          onClick: VV => {
            EV() && VV.stopPropagation()
          },
          children: (0, wV.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, wV.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KV.g.map((GV => (0, wV.jsxs)(tV, {
                restedEffect: GV,
                Mf: jV,
                setChosenRestedEffect: OV,
                children: [(0, wV.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wV.jsx)(dV.c, {
                    text: [{
                      icon: GV
                    }]
                  }), KV.d[GV].shortName]
                }), (0, wV.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: VV(KV.d[GV].description, {
                    time: KV.d[GV].effectLevelDurations[qV] / 6e4
                  })
                })]
              }, GV)))
            }), (0, wV.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wV.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wV.jsxs)(XV.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: VV => {
                  pV ? JV() : (cV(!0), (0, eV.rb)((() => {
                    cV(!1), aV(!0)
                  }), !0)), VV.stopPropagation()
                },
                loading: TV,
                children: [!pV && (0, wV.jsxs)(wV.Fragment, {
                  children: [(0, wV.jsx)(gV.e, {
                    name: "film"
                  }), " ", VV("classicGame:watchAdToGetRestedPerk")]
                }), pV && VV("classicGame:wakeUp")]
              }), (0, wV.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wV.jsx)("div", {
                  className: RV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qV
                  }),
                  children: (0, wV.jsx)(dV.c, {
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
    const tV = (0, lV.memo)((function(VV) {
      let {
        children: GV,
        restedEffect: FV,
        Mf: kV,
        setChosenRestedEffect: iV
      } = VV;
      return FV === kV ? (0, wV.jsx)(XV.h, {
        onClick: VV => {
          VV.stopPropagation()
        },
        children: GV
      }) : (0, wV.jsx)(XV.e, {
        onClick: VV => {
          iV(FV), VV.stopPropagation()
        },
        children: GV
      })
    }))
  },
  42351: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      e: () => jV,
      g: () => wV,
      k: () => gV,
      l: () => YV,
      o: () => eV,
      p: () => LV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(42346),
      KV = FV(27),
      yV = FV(4277),
      IV = FV(1661),
      dV = FV(6425),
      XV = FV(42356),
      MV = FV(1444);

    function LV(VV, GV) {
      const FV = (0, kV.useRef)(null);
      return (0, kV.useLayoutEffect)((() => (fV.m.set(VV, FV.current, GV), () => {
        fV.m.set(VV, null)
      })), [VV, GV]), FV
    }
    const jV = {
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
      RV = (0, kV.forwardRef)((function(VV, GV) {
        let {
          slot: FV,
          canvasZone: iV = !1,
          lit: fV = !1,
          label: yV,
          className: IV,
          children: XV,
          ...LV
        } = VV;
        return (0, kV.useEffect)((() => (KV.i.wX(dV.c), dV.m)), []), (0, MV.jsx)("div", {
          ref: GV,
          className: lV()("TouchKeyHit", `TouchSlot${FV}`, IV, {
            CanvasZone: iV
          }),
          ...LV,
          children: (0, MV.jsxs)("div", {
            className: lV()("TouchKey", {
              Lit: fV,
              Labelled: void 0 !== yV
            }),
            children: [XV, void 0 !== yV && (0, MV.jsx)("span", {
              className: "TouchKeyLabel",
              children: yV
            })]
          })
        })
      }));

    function eV(VV, GV) {
      (0, kV.useEffect)((() => () => {
        GV.current && (GV.current = !1, (0, yV.y)(VV, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function gV(VV) {
      const GV = GV => FV => {
        (0, IV.i)(FV.currentTarget, GV), VV(GV, FV.nativeEvent)
      };
      return {
        onPointerDown: GV(!0),
        onPointerUp: GV(!1),
        onPointerCancel: GV(!1)
      }
    }

    function YV(VV, GV) {
      const FV = (0, kV.useRef)(!1);
      eV(VV, FV);
      const iV = (0, kV.useRef)(null),
        lV = (GV, kV) => {
          GV && FV.current && (0, yV.y)(VV, !1, kV), FV.current = GV, (0, yV.y)(VV, GV, kV)
        },
        fV = () => {
          FV.current && (iV.current && (0, IV.i)(iV.current, !1), lV(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kV.useEffect)((() => {
        GV || fV()
      }), [GV]);
      const KV = (0, XV.c)(fV, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: iV,
        handlers: {
          ...KV,
          ...gV(lV)
        }
      }
    }

    function wV(VV, GV) {
      return VV.filter((VV => null !== VV)).slice(0, GV.length).map(((VV, FV) => {
        const iV = GV[FV];
        return (0, MV.jsx)(kV.Fragment, {
          children: VV.render(iV)
        }, `${VV.id}:${iV}`)
      }))
    }
  },
  7990: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1444);

    function KV(VV) {
      let {
        columns: GV,
        rows: FV,
        getRowKey: iV,
        renderRow: KV,
        className: yV,
        style: IV
      } = VV;
      return (0, fV.jsxs)("table", {
        className: lV()("Table", yV),
        style: IV,
        children: [(0, fV.jsx)("thead", {
          children: (0, fV.jsx)("tr", {
            children: GV.map((VV => (0, fV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, fV.jsx)("tbody", {
          children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
            children: KV(VV, GV)
          }, iV(VV))))
        })]
      })
    }
  },
  42171: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      f: () => KV,
      i: () => IV
    });
    var kV = FV(76);
    const iV = new Set,
      lV = new Set;

    function fV() {
      for (const VV of lV) VV()
    }

    function KV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kV.useEffect)((() => VV ? function() {
        const VV = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return iV.add(VV), fV(), () => {
          iV.delete(VV) && fV()
        }
      }(GV) : void 0), [VV, GV]), (0, kV.useEffect)((() => {
        VV && fV()
      }), [VV, FV])
    }

    function yV() {
      const VV = [];
      for (const {
          element: FV
        }
        of iV) {
        var GV;
        if (null === FV) return {
          anywhere: !0,
          boxes: []
        };
        const kV = null === (GV = FV.current) || void 0 === GV ? void 0 : GV.getBoundingClientRect();
        kV && kV.width > 0 && VV.push(kV)
      }
      return {
        anywhere: !1,
        boxes: VV
      }
    }

    function IV(VV) {
      return lV.add(VV), () => {
        lV.delete(VV)
      }
    }
  },
  42401: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(12828),
      iV = FV(2696),
      lV = FV(1966);

    function fV(VV) {
      (0, iV.c)("shotDamageToShow", VV);
      const GV = (0, kV.l)(VV);
      (0, lV.d)("yourAttackHit", GV), (0, lV.d)("localGunHitmarker", VV), (0, lV.d)("damagedByOtherPlayer", GV)
    }
  },
  42356: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(76);
    const iV = new Set;

    function lV(VV) {
      const GV = new Set(Array.from(VV.touches, (VV => VV.identifier)));
      for (const FV of iV) {
        for (const VV of FV.ids) GV.has(VV) || FV.ids.delete(VV);
        if (0 === FV.ids.size) {
          iV.delete(FV);
          FV.pressesOnPointerDown && "touchstart" === VV.type && Array.from(VV.changedTouches).some((VV => VV.target instanceof Node && FV.element.contains(VV.target))) || FV.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const KV of ["touchstart", "touchmove"]) window.addEventListener(KV, lV, {
        capture: !0,
        passive: !0
      });

    function fV(VV) {
      let {
        pressesOnPointerDown: GV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = (0, kV.useRef)(VV);
      FV.current = VV;
      const lV = (0, kV.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: GV,
        release: () => {
          FV.current()
        }
      });
      (0, kV.useEffect)((() => {
        const VV = lV.current;
        return () => {
          iV.delete(VV), VV.ids.clear()
        }
      }), []);
      const fV = VV => {
        const GV = lV.current;
        for (const FV of Array.from(VV.changedTouches)) GV.ids.delete(FV.identifier);
        0 === GV.ids.size && iV.delete(GV)
      };
      return {
        onTouchStart: VV => {
          const GV = lV.current;
          GV.element = VV.currentTarget;
          for (const FV of Array.from(VV.changedTouches)) FV.target instanceof Node && VV.currentTarget.contains(FV.target) && GV.ids.add(FV.identifier);
          GV.ids.size > 0 && iV.add(GV)
        },
        onTouchEnd: fV,
        onTouchCancel: fV
      }
    }
  },
  42374: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => iV,
      j: () => lV
    });
    var kV = FV(76);

    function iV(VV) {
      return KV(VV, yV)
    }

    function lV(VV) {
      return KV(VV, IV)
    }

    function fV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function KV(VV, GV) {
      const [, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (0 === VV) return;
        const kV = window.setInterval((() => {
          const kV = GV(VV);
          FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
            endsAt: VV,
            value: kV
          }))
        }), 250);
        return () => {
          window.clearInterval(kV)
        }
      }), [VV, GV]), GV(VV)
    }

    function yV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function IV(VV) {
      return Math.max(0, Math.ceil(yV(VV)))
    }
  },
  42449: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(2351),
      KV = FV(1979),
      yV = FV(1988),
      IV = FV(1897),
      dV = FV(1444);

    function XV(VV) {
      let {
        label: GV,
        icon: FV,
        placeholder: iV,
        onSubmit: XV
      } = VV;
      const MV = (0, kV.useRef)(null),
        [LV, jV] = (0, kV.useState)(""),
        [RV, eV] = (0, kV.useState)("Enter"),
        [gV, YV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        if ("Success" !== RV && "Error" !== RV) return;
        const VV = setTimeout((() => {
          "Success" === RV && MV.current && (MV.current.value = "", jV("")), eV("Enter")
        }), "Success" === RV ? 1e3 : 4e3);
        return () => {
          clearTimeout(VV)
        }
      }), [RV]);
      const wV = () => {
        const VV = LV.trim();
        "" !== VV && "Enter" === RV && (eV("Loading"), XV(VV).then((VV => {
          MV.current && ("error" in VV ? null === VV.error ? eV("Enter") : (YV(VV.error), eV("Error")) : eV("Success"))
        })))
      };
      return (0, dV.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: VV => {
          VV.target === MV.current && "Escape" !== VV.key && VV.stopPropagation()
        },
        children: [(0, dV.jsxs)("div", {
          className: lV()("AddFriendBodyOverlay", `AddFriendBodyOverlay${RV}`),
          children: ["Loading" === RV && (0, dV.jsx)(yV.c, {}), "Success" === RV && (0, dV.jsx)(IV.e, {
            name: "check"
          }), "Error" === RV && gV]
        }), (0, dV.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, dV.jsx)(fV.c, {
            className: "PlayerSearchInput",
            domRef: MV,
            maxLength: 32,
            placeholderText: iV,
            ariaLabel: iV,
            stopPropagation: !1,
            onValueChange: VV => {
              jV(VV)
            },
            onEnter: wV
          }), (0, dV.jsxs)(KV.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== RV || "" === LV.trim(),
            onClick: wV,
            children: [(0, dV.jsx)(IV.e, {
              name: FV
            }), " ", GV]
          })]
        })]
      })
    }
  },
  42433: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1444);
    const IV = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      dV = ["unlisted", "public", "whitelist", "private"];

    function XV(VV) {
      let {
        visibility: GV,
        onPick: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), XV = (0, kV.useRef)([]);
      return (0, yV.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": iV("worldSocial:whoCanJoin"),
        children: dV.map(((VV, kV) => {
          const fV = VV === GV;
          return (0, yV.jsxs)("button", {
            ref: VV => {
              XV.current[kV] = VV
            },
            type: "button",
            className: lV()("WorldSocialTile", {
              WorldSocialTileSelected: fV
            }),
            "aria-pressed": fV,
            tabIndex: fV ? 0 : -1,
            onKeyDown: VV => {
              ((VV, GV) => {
                const FV = "ArrowRight" === VV.key || "ArrowDown" === VV.key ? 1 : "ArrowLeft" === VV.key || "ArrowUp" === VV.key ? -1 : 0;
                var kV;
                0 !== FV && (VV.preventDefault(), null === (kV = XV.current[(GV + FV + dV.length) % dV.length]) || void 0 === kV || kV.focus())
              })(VV, kV)
            },
            onClick: () => {
              FV(VV)
            },
            children: [(0, yV.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, yV.jsx)(KV.e, {
                name: IV[VV]
              })
            }), (0, yV.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, yV.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: iV(`worldSocial:${VV}`)
              }), (0, yV.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: iV(`worldSocial:${VV}Description`)
              })]
            })]
          }, VV)
        }))
      })
    }
  },
  42441: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(1565),
      iV = FV(5431),
      lV = FV(6816),
      fV = FV(1444);

    function KV(VV) {
      let {
        PX: GV,
        children: FV,
        ...KV
      } = VV;
      const {
        t: yV
      } = (0, kV.D)();
      return (0, fV.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          GV.onChange(!GV.on)
        },
        children: (0, fV.jsx)(iV.g, {
          ...KV,
          opensProfileCard: !1,
          children: (0, fV.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: VV => {
              VV.stopPropagation()
            },
            children: [FV, (0, fV.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, fV.jsx)(lV.e, {
                checked: GV.on,
                disabled: !1,
                ariaLabel: yV("worldSocial:letJoin", {
                  playerName: KV.playerSocialPreview.name
                }),
                onChange: VV => {
                  GV.onChange(VV.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42426: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(2235),
      yV = FV(116),
      IV = FV(21),
      dV = FV(1996),
      XV = FV(5488),
      MV = FV(6719),
      LV = FV(39135),
      jV = FV(1979),
      RV = FV(1897),
      eV = FV(1649),
      gV = FV(1444);

    function YV(VV) {
      let {
        worldCode: GV,
        message: FV,
        discordInvite: iV,
        pending: YV
      } = VV;
      const {
        t: wV
      } = (0, fV.D)(), {
        isTouchScreen: oV
      } = (0, IV.l)(["isTouchScreen"]), [OV] = (0, kV.useState)(oV), tV = yV.featureFlags.canUseInviteLinks || (0, XV.d)(), qV = (0, LV.g)(tV && null === FV), [AV, TV] = (0, XV.j)(), cV = (0, kV.useRef)(null);
      if (null !== FV) return (0, gV.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, gV.jsx)(RV.e, {
          name: "lock"
        }), (0, gV.jsx)("span", {
          children: FV
        })]
      });
      const pV = tV ? qV : GV,
        aV = OV && tV && (0, XV.f)(),
        BV = VV => {
          null !== pV && (0, XV.g)(pV, {
            useShareSheet: VV,
            shareText: wV("socialBar:worldLinkShareText"),
            onOutcome: VV => {
              if ((0, dV.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== VV || tV ? VV : "code"
                }), "copied" === VV) TV();
              else if ("failed" === VV) {
                var GV;
                null === (GV = cV.current) || void 0 === GV || GV.focus(), KV.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, gV.jsxs)("div", {
        className: lV()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: aV
        }),
        children: [!tV && (0, gV.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: wV("worldSocial:worldCode")
        }), (0, gV.jsx)(eV.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: cV,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== pV && void 0 !== pV ? pV : "",
          "aria-label": wV(tV ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: VV => {
            VV.currentTarget.select()
          }
        }), (0, gV.jsxs)(jV.d, {
          className: "WorldSocialCopy",
          disabled: YV || null === pV,
          onClick: () => {
            BV(!1)
          },
          children: [(0, gV.jsx)(RV.e, {
            name: AV ? "check" : "copy"
          }), " ", wV(AV ? "general:copied" : "general:copy")]
        }), iV && (0, gV.jsxs)(jV.d, {
          className: "WorldSocialCopy",
          disabled: YV,
          onClick: MV.openDiscordInvite,
          children: [(0, gV.jsx)(RV.e, {
            name: "user-plus"
          }), " ", wV("general:invite")]
        }), aV && (0, gV.jsxs)(jV.d, {
          className: "WorldSocialShare",
          disabled: YV || null === pV,
          onClick: () => {
            BV(!0)
          },
          children: [(0, gV.jsx)(RV.e, {
            name: "up-from-bracket"
          }), " ", wV("worldSocial:share")]
        })]
      })
    }
  },
  42436: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV,
      h: () => MV,
      k: () => XV
    });
    var kV = FV(448),
      iV = FV(1565),
      lV = FV(2223),
      fV = FV(5431),
      KV = FV(4969),
      yV = FV(1979),
      IV = FV(42441),
      dV = FV(1444);

    function XV(VV, GV) {
      var FV;
      return {
        isError: !1,
        name: VV,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== GV && void 0 !== GV ? GV : {},
        nameColour: null !== (FV = null === GV || void 0 === GV ? void 0 : GV.nameColour) && void 0 !== FV ? FV : kV.e,
        location: {
          status: "offline"
        }
      }
    }

    function MV(VV) {
      let {
        player: GV,
        isFriend: FV = !1,
        status: kV,
        showLocation: yV = void 0 === kV,
        PX: XV,
        onSendFriendRequest: MV,
        actions: LV,
        zIndex: jV
      } = VV;
      const {
        t: RV
      } = (0, iV.D)();
      let eV = kV;
      null !== XV && void 0 !== XV && XV.on && (eV = (0, dV.jsxs)(dV.Fragment, {
        children: [null !== kV && void 0 !== kV ? kV : (0, dV.jsx)(KV.d, {
          socialPreview: GV
        }), (0, dV.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", RV("worldSocial:canJoin")]
        })]
      }));
      const gV = {
        playerSocialPreview: GV,
        isFriend: FV,
        hideFriendBadge: !0,
        onFriendRemoved: FV ? VV => {
          lV.c.removeFriendFromState(VV)
        } : void 0,
        status: eV,
        showLocation: yV,
        onSendFriendRequest: MV,
        zIndex: jV
      };
      return XV ? (0, dV.jsx)(IV.d, {
        ...gV,
        PX: XV,
        children: LV
      }) : (0, dV.jsx)(fV.g, {
        ...gV,
        opensProfileCard: !1,
        children: LV || void 0
      })
    }

    function LV(VV) {
      let {
        row: GV,
        PX: FV,
        canInvite: kV,
        pending: lV,
        invited: fV,
        onInvite: KV,
        zIndex: IV
      } = VV;
      const {
        t: XV
      } = (0, iV.D)(), LV = "online" === GV.place ? yV.d : yV.e;
      return (0, dV.jsx)(MV, {
        player: GV.friend,
        isFriend: !0,
        status: "here" === GV.place ? XV("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        PX: FV,
        zIndex: IV,
        actions: kV && (0, dV.jsx)(LV, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: lV || fV,
          onClick: KV,
          ariaLabel: `${XV("worldSocial:invite")} ${GV.friend.name}`,
          children: XV(fV ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42411: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      g: () => yV,
      j: () => LV
    });
    var kV = FV(76),
      iV = FV(3108),
      lV = FV(2674),
      fV = FV(1475),
      KV = FV(2235);

    function yV(VV) {
      const GV = {
        lobbyName: VV,
        answer: null,
        response: iV.d.getSocialSettings(VV)
      };
      return GV.response.then((VV => {
        GV.answer = VV
      })), GV
    }
    const IV = new Map;

    function dV(VV) {
      IV.set(VV.lobbyName, VV)
    }
    const XV = new Map;

    function MV() {
      var VV, GV;
      return null !== (VV = null === (GV = fV.userContextManager.peekCurrentUserContextOwner()) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
    }

    function LV(VV) {
      const [GV] = (0, kV.useState)((() => function(VV) {
        var GV;
        const FV = null !== (GV = IV.get(VV)) && void 0 !== GV ? GV : null;
        return null !== FV && void 0 !== FV && FV.answer && "error" in FV.answer ? null : FV
      }(VV))), [FV] = (0, kV.useState)((() => function(VV, GV) {
        if (null !== GV && void 0 !== GV && GV.answer && "settings" in GV.answer) return {
          settings: GV.answer.settings,
          cached: !1
        };
        const FV = function(VV) {
          var GV;
          if (!VV) return null;
          const FV = "owner" === VV.you.role || "coOwner" === VV.you.role;
          return {
            visibility: VV.visibility,
            canManage: FV,
            whitelist: FV ? [...null !== (GV = VV.whitelist) && void 0 !== GV ? GV : []] : []
          }
        }(lV.b.get("lobbyManage"));
        if (FV) return {
          settings: FV,
          cached: !1
        };
        const kV = XV.get(VV),
          iV = MV(),
          fV = kV && null !== iV && kV.account === iV && !kV.settings.canManage ? kV.settings : null;
        return {
          settings: fV,
          cached: null !== fV
        }
      }(VV, GV))), [fV, yV] = (0, kV.useState)(FV.settings), [dV, LV] = (0, kV.useState)(null === FV.settings || FV.cached), [jV, RV] = (0, kV.useState)(!0), eV = (0, kV.useRef)(fV);
      eV.current = fV;
      const gV = (0, kV.useRef)(FV.cached),
        YV = (0, kV.useRef)(0),
        wV = (0, kV.useRef)(0),
        oV = (0, kV.useRef)(!1),
        OV = (0, kV.useRef)(!0),
        tV = (0, kV.useCallback)(((GV, FV) => {
          gV.current = !1, null !== FV && FV === MV() && XV.set(VV, {
            account: FV,
            settings: GV
          })
        }), [VV]),
        qV = (0, kV.useCallback)((async GV => {
          const FV = ++YV.current,
            kV = MV(),
            lV = await (null !== GV && void 0 !== GV ? GV : iV.d.getSocialSettings(VV));
          OV.current && FV === YV.current && (RV(!1), LV(!1), "error" in lV ? gV.current && (gV.current = !1, XV.delete(VV), eV.current = null, yV(null)) : (tV(lV.settings, kV), yV(lV.settings)))
        }), [VV, tV]),
        AV = (0, kV.useCallback)((() => {
          RV(!0), qV()
        }), [qV]),
        TV = (0, kV.useCallback)((() => {
          wV.current > 0 ? oV.current = !0 : qV()
        }), [qV]);
      (0, kV.useEffect)((() => (OV.current = !0, IV.delete(VV), RV(!0), qV(null === GV || void 0 === GV ? void 0 : GV.response), () => {
        OV.current = !1
      })), [qV, VV, GV]);
      const cV = VV => {
        YV.current++, gV.current = !1, RV(!1), LV(!1), eV.current = VV, yV(VV)
      };
      return {
        settings: fV,
        unconfirmed: dV,
        loading: jV,
        retry: AV,
        refresh: TV,
        change: async function(GV, FV) {
          let {
            quiet: kV = !1,
            onAnswer: lV
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const fV = eV.current;
          if (null === fV) return !1;
          const yV = MV();
          cV(FV(fV)), wV.current > 0 && (oV.current = !0), wV.current++;
          const IV = await iV.d.setSocialSettings(VV, GV);
          wV.current--;
          const dV = !("error" in IV);
          if (!OV.current) return dV;
          if (null === lV || void 0 === lV || lV(IV), kV);
          else if ("error" in IV) KV.i.showMessage({
            translationKey: IV.error
          });
          else
            for (const VV of IV.notFound) KV.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: VV
              }
            });
          if (wV.current > 0) return dV;
          const XV = oV.current;
          return oV.current = !1, !XV && "settings" in IV ? (tV(IV.settings, yV), cV(IV.settings)) : (XV || cV(fV), qV()), dV
        }
      }
    }
  },
  42419: (VV, GV, FV) => {
    function kV(VV, GV) {
      const FV = GV.toLowerCase();
      for (const kV of VV)
        if (kV.toLowerCase() === FV) return !0;
      return !1
    }

    function iV(VV, GV, FV) {
      const iV = [],
        lV = [],
        fV = [];
      for (const KV of VV) !KV.isError && KV.name && ("inGame" === KV.location.status && KV.location.inLobbyName === GV || kV(FV, KV.name) ? lV.push({
        friend: KV,
        place: "here"
      }) : "offline" === KV.location.status ? fV.push({
        friend: KV,
        place: "offline"
      }) : iV.push({
        friend: KV,
        place: "online"
      }));
      return [...iV, ...lV, ...fV]
    }

    function lV(VV, GV, FV) {
      const iV = [],
        lV = VV.flatMap((VV => "here" === VV.place ? [VV.friend.name] : []));
      for (const fV of [...lV, ...GV]) kV(iV, fV) || kV(FV, fV) || iV.push(fV);
      return iV
    }

    function fV(VV, GV) {
      return null === VV || void 0 === VV || !VV.canManage || kV(VV.whitelist, GV) ? "none" : "whitelist" === VV.visibility ? "required" : "quiet"
    }

    function KV(VV) {
      if (null === VV) return !0;
      const {
        visibility: GV
      } = VV;
      return "public" === GV || "unlisted" === GV || "whitelist" === GV && VV.canManage
    }

    function yV(VV, GV, FV) {
      if (FV) {
        const FV = GV.filter((GV => !kV(VV.whitelist, GV)));
        return {
          ...VV,
          whitelist: [...VV.whitelist, ...FV]
        }
      }
      return {
        ...VV,
        whitelist: VV.whitelist.filter((VV => !kV(GV, VV)))
      }
    }

    function IV(VV, GV) {
      const FV = [];
      for (let kV = 0; kV < VV.length; kV += GV) FV.push(VV.slice(kV, kV + GV));
      return FV
    }
    FV.d(GV, {
      b: () => KV,
      d: () => lV,
      f: () => iV,
      g: () => kV,
      j: () => IV,
      n: () => fV,
      q: () => yV
    })
  },
  42365: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      e: () => yV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(1966);
    const fV = "crouchKeyHint";

    function KV(VV) {
      iV.i.wX(fV, VV)
    }

    function yV() {
      const [VV, GV] = (0, kV.useState)(!1), FV = (0, kV.useRef)(null);
      return (0, lV.d)("crouchKeyHint", (VV => {
        null !== FV.current && clearTimeout(FV.current), GV(VV > 0), FV.current = VV > 0 ? setTimeout((() => {
          GV(!1)
        }), VV) : null
      })), (0, kV.useEffect)((() => () => {
        null !== FV.current && clearTimeout(FV.current)
      }), []), VV
    }
  },
  42684: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      c: () => fV,
      e: () => MV,
      i: () => dV,
      l: () => IV,
      m: () => yV
    });
    var kV = FV(76),
      iV = FV(971);
    const lV = {
      frame: VV => {
        const GV = requestAnimationFrame((() => {
          VV()
        }));
        return () => {
          cancelAnimationFrame(GV)
        }
      },
      afterFrame: VV => {
        const GV = setTimeout(VV, 0);
        return () => {
          clearTimeout(GV)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class fV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV.d,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = VV, this.page = GV, this.onHiddenMount = FV, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (VV(), () => {}) : (GV ? this.waiting.unshift(VV) : this.waiting.push(VV), this.schedule(), () => {
          const GV = this.waiting.indexOf(VV);
          GV >= 0 && (this.waiting.splice(GV, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(VV) {
        this.finishing = !0, this.allMounted.length = 0;
        const GV = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? VV() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(GV))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? GV() : this.page.afterFrame(GV)
      }
      whenAllMounted(VV) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (VV(), () => {}) : (this.allMounted.push(VV), () => {
          const GV = this.allMounted.indexOf(VV);
          GV >= 0 && this.allMounted.splice(GV, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const GV = performance.now();
        for (; this.waiting.length > 0 && VV() && (this.mountNext(), !(performance.now() - GV >= 30)););
      }
      mountWhile(VV) {
        for (; this.waiting.length > 0 && VV();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((VV => {
          this.cancelIdle = null, this.mountForTask((() => VV.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const VV = this.waiting.shift(),
          GV = !this.shown,
          FV = performance.now();
        try {
          VV()
        } finally {
          GV && this.onHiddenMount(performance.now() - FV), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const VV of this.allMounted.splice(0)) VV()
        }
      }
      stop() {
        var VV, GV, FV;
        null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.cancelIdle = null, null === (GV = this.cancelFrame) || void 0 === GV || GV.call(this), this.cancelFrame = null, null === (FV = this.cancelAfterFrame) || void 0 === FV || FV.call(this), this.cancelAfterFrame = null
      }
    }
    let KV = null;

    function yV(VV) {
      return KV = VV, () => {
        KV === VV && (KV = null)
      }
    }

    function IV() {
      var VV;
      null === (VV = KV) || void 0 === VV || VV.hurry()
    }

    function dV(VV) {
      null !== KV ? KV.finish(VV) : VV()
    }
    const XV = (0, kV.createContext)(null);

    function MV(VV) {
      let {
        children: GV,
        first: FV = !1
      } = VV;
      const iV = (0, kV.useContext)(XV),
        [lV, fV] = (0, kV.useState)(null === iV);
      return (0, kV.useEffect)((() => {
        if (!lV && null !== iV) return iV.request((() => {
          fV(!0)
        }), FV)
      }), [FV, lV, iV]), lV ? (0, kV.createElement)(kV.Fragment, null, GV) : null
    }
  },
  42695: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(76),
      iV = FV(4304);

    function lV() {
      const VV = (0, iV.l)("lobbyLeaderboardInfo");
      return (0, kV.useMemo)((() => function(VV) {
        if (null === VV) return null;
        const GV = Object.entries(VV),
          FV = GV.filter((VV => {
            let [, GV] = VV;
            return void 0 !== GV
          }));
        if (FV.length === GV.length) return VV;
        const kV = Object.fromEntries(FV),
          iV = Object.keys(VV).filter((VV => !Object.hasOwn(kV, VV)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${iV.join(", ")}`), kV
      }(VV)), [VV])
    }
  },
  42371: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(138),
      iV = FV(21),
      lV = FV(2696),
      fV = FV(1832),
      KV = FV(2043);

    function yV() {
      const VV = (0, KV.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: GV,
          review: FV
        } = (0, lV.i)("connectedGame");
      return () => {
        FV ? (0, KV.navigateToHomePage)() : (0, fV.sb)((() => {
          (0, iV.j)("inGameReplay"), VV((0, kV.b)(GV))
        }), "video_start")
      }
    }
  },
  42394: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = [{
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

    function iV(VV, GV, FV) {
      const iV = Math.abs(VV - GV),
        lV = Date.now() - FV;
      for (const fV of kV)
        if (VV < fV.maxDist) return iV >= fV.hardUpdateDist || lV > fV.timeBetweenSoftChecks && iV >= fV.softUpdateDist;
      return !1
    }
  },
  42666: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => MV
    });
    var kV = FV(472),
      iV = FV(36),
      lV = FV(10210);
    const fV = "replayFileKeptForReload",
      KV = "replayFileKeptForReloadAt",
      yV = "replayFileKeptForReloadTab",
      IV = 3e5,
      dV = 5e3;
    async function XV(VV, GV) {
      const FV = Date.now(),
        lV = {
          at: FV,
          bytes: VV,
          source: GV
        },
        IV = await Promise.race([(async () => await iV.g.setItem(KV, FV) && iV.g.setItem(fV, lV))(), (0, kV.J)(dV).then((() => !1))]);
      IV || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const XV = {
        at: FV,
        tX: IV
      };
      iV.m.setItem(yV, XV)
    }
    async function MV() {
      var VV;
      const GV = iV.m.getItem(yV);
      null !== GV && iV.m.removeItem(yV);
      const FV = Date.now(),
        kV = await iV.g.getItem(KV),
        dV = null !== GV && FV - GV.at <= IV,
        XV = null !== GV && kV === GV.at;
      let MV = null;
      if (null !== kV && (XV || ("number" !== typeof kV || FV - kV > IV)) && (MV = dV && XV && GV.tX ? await iV.g.getItem(fV) : null, await Promise.all([iV.g.removeItem(KV), iV.g.removeItem(fV)])), !dV) return null;
      if ((null === (VV = MV) || void 0 === VV ? void 0 : VV.at) !== GV.at) throw new Error(lV.b.replayNotKept.text);
      return {
        bytes: MV.bytes,
        source: MV.source
      }
    }
  },
  42664: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => lV,
      f: () => iV
    });
    const kV = [9];

    function iV(VV) {
      return kV.includes(VV)
    }

    function lV(VV) {
      return null !== VV && VV >= 3 && VV < kV[0]
    }
  },
  42650: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => lV,
      l: () => iV
    });
    const kV = [.25, .5, 1, 2, 4, 8, 16];

    function iV(VV, GV) {
      const FV = kV;
      let iV = FV.indexOf(VV);
      return -1 === iV && (iV = FV.findIndex((GV => GV >= VV)), -1 === iV && (iV = FV.length - 1)), "up" === GV ? FV[Math.min(iV + 1, FV.length - 1)] : FV[Math.max(iV - 1, 0)]
    }

    function lV(VV) {
      return VV <= kV[0]
    }

    function fV(VV) {
      return VV >= kV[kV.length - 1]
    }
  },
  42173: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      i: () => lV,
      j: () => MV,
      k: () => KV,
      m: () => yV,
      q: () => LV,
      t: () => IV
    });
    var kV = FV(27),
      iV = FV(1837);
    const lV = "clientGameKillfeedChanged";
    let fV = null;

    function KV() {
      return (0, iV.d)() ? null : fV
    }

    function yV() {
      kV.i.wX(lV)
    }

    function IV(VV) {
      return fV = VV, yV(), () => {
        fV === VV && (fV = null, yV())
      }
    }
    const dV = "clientGameHeldItemLabelChanged";
    let XV = null;

    function MV() {
      return (0, iV.d)() ? null : XV
    }

    function LV(VV) {
      return XV = VV, kV.i.wX(dV), () => {
        XV === VV && (XV = null, kV.i.wX(dV))
      }
    }
  },
  42121: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      h: () => fV,
      l: () => yV,
      o: () => IV
    });
    let kV = 0;
    const iV = new Set;

    function lV() {
      for (const VV of [...iV]) VV()
    }

    function fV(VV) {
      let GV = !0;
      kV++, 1 === kV && lV();
      const FV = () => {
        GV && (GV = !1, null === VV || void 0 === VV || VV.removeEventListener("abort", FV), kV--, 0 === kV && lV())
      };
      return null !== VV && void 0 !== VV && VV.aborted ? FV() : null === VV || void 0 === VV || VV.addEventListener("abort", FV, {
        once: !0
      }), FV
    }

    function KV(VV, GV) {
      const FV = fV(GV);
      return VV.then(FV, FV), VV
    }

    function yV() {
      return kV > 0
    }

    function IV(VV) {
      return iV.add(VV), () => {
        iV.delete(VV)
      }
    }
  },
  38965: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      soundManager: () => gV,
      soundVolumes: () => RV
    });
    var kV = FV(13507),
      iV = FV(7941),
      lV = FV(13505),
      fV = FV(38968),
      KV = FV(39006),
      yV = FV(27),
      IV = FV(21),
      dV = FV(38974),
      XV = FV(38976),
      MV = FV(38978),
      LV = FV(38986),
      jV = FV(39001);
    const RV = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eV {
      constructor(VV, GV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
          src: [...(0, kV.v)(VV).src],
          pool: 15
        }), "sound")
      }
      play() {
        const VV = this._howl.play(lV.d);
        (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
        const GV = {
          stop: () => {
            var FV;
            return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
          },
          fade: (FV, kV, iV) => {
            var lV;
            return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
          },
          rate: FV => {
            var kV;
            return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
          },
          setRelativeVolume: FV => {
            if (FV > 1) throw new Error("Volume should be <= 1");
            const kV = IV.e.get("soundOnFromAd") ? FV : 0,
              iV = this.liveHowl();
            return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
          }
        };
        return GV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
    }
    const gV = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
          for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
        }))
      }
      play(VV, GV) {
        const FV = this.loadSound(this.stereoSounds, VV).play();
        return FV.setRelativeVolume(GV), FV
      }
      preload(VV) {
        const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
        if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const FV of GV) this.loadSound(this.stereoSounds, FV)
      }
      preloadAtIdle(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
        const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const iV of FV) this.idlePreloads.add(iV);
        const kV = this.idlePreloadGeneration;
        (0, XV.b)(FV, {
          ...GV,
          uG: () => kV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (GV) {
              return Promise.reject(GV)
            }
          }
        })
      }
      loadSound(VV, GV) {
        const FV = VV[GV];
        if (FV) return FV;
        const iV = this.makeSound(VV, GV);
        for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
          var lV;
          VV[fV] || this.makeSound(VV, fV)
        }
        return iV
      }
      makeSound(VV, GV) {
        (0, LV.e)(GV);
        const FV = new eV(GV, IV.e.get("soundVolume"));
        return VV[GV] = FV, FV
      }
      freeSoundsAfterGame() {
        (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
      }
    }
  },
  41548: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => tV,
      h: () => pV,
      l: () => aV,
      p: () => BV
    });
    var kV = FV(41553),
      iV = FV(10735),
      lV = FV(10825),
      fV = FV(41556),
      KV = FV(41559),
      yV = FV(41562),
      IV = FV(11174),
      dV = FV(11293),
      XV = FV(41566),
      MV = FV(11505),
      LV = FV(10590),
      jV = FV(11773),
      RV = FV(41575),
      eV = FV(41579),
      gV = FV(11797),
      YV = FV(41584),
      wV = FV(41590),
      oV = FV(169);
    const OV = {
        redTeam: lV.c,
        blueTeam: eV.i,
        greenTeam: wV.i,
        yellowTeam: gV.e,
        cyanTeam: yV.e,
        whiteTeam: LV.faPlus,
        pinkTeam: dV.e,
        grayTeam: XV.d,
        blackTeam: RV.f,
        orangeTeam: YV.g,
        lilacTeam: fV.g,
        purpleTeam: MV.i,
        magentaTeam: KV.f,
        brownTeam: kV.g,
        limeTeam: iV.faBolt,
        lightGrayTeam: IV.f,
        lightBlueTeam: jV.f
      },
      tV = Object.fromEntries(Object.values(OV).map((VV => [qV(VV), VV])));

    function qV(VV) {
      return `team-${VV.iconName}`
    }
    const AV = new Map;
    for (const [mV, DV] of Object.entries(OV)) {
      const VV = qV(DV),
        GV = oV.s[mV];
      GV && AV.set(GV.toLowerCase(), {
        icon: VV,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let TV = !1;
    const cV = new Set;

    function pV(VV) {
      if (VV !== TV) {
        TV = VV;
        for (const VV of cV) VV()
      }
    }

    function aV(VV) {
      var GV;
      return "string" === typeof VV && TV && null !== (GV = AV.get(VV.toLowerCase())) && void 0 !== GV ? GV : null
    }

    function BV(VV) {
      return cV.add(VV), () => {
        cV.delete(VV)
      }
    }
  },
  42481: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      i: () => lV
    });
    var kV = FV(41665);
    let iV = null;

    function lV(VV) {
      iV = VV
    }

    function fV() {
      const VV = iV;
      if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.UW)) return null;
      if ((0, kV.j)(VV)) return !1;
      try {
        return VV.UW()
      } catch (GV) {
        return (0, kV.m)(VV, GV), !1
      }
    }
  },
  41492: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => cV,
      E: () => pV,
      H: () => tV,
      I: () => AV,
      c: () => DV,
      f: () => wV,
      h: () => mV,
      l: () => TV,
      p: () => OV,
      s: () => qV,
      v: () => oV,
      z: () => CV
    });
    var kV = FV(7209);
    const iV = 30,
      lV = 4,
      fV = 10,
      KV = 5,
      yV = 3;
    let IV = 0,
      dV = [],
      XV = !1,
      MV = !1,
      LV = null,
      jV = !1,
      RV = Number.NEGATIVE_INFINITY,
      eV = [],
      gV = [],
      YV = [];

    function wV() {
      0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
      let VV = !1;
      return () => {
        VV || (VV = !0, IV--)
      }
    }

    function oV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
        FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      IV + dV.length === 0 && (XV = !1);
      const kV = {
        fps: GV,
        costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
      };
      return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
        const VV = dV.indexOf(kV);
        VV >= 0 && dV.splice(VV, 1)
      }
    }

    function OV(VV) {
      VV && !MV && (MV = !0, LV = performance.now())
    }

    function tV() {
      return LV
    }

    function qV(VV) {
      jV = VV
    }

    function AV() {
      return jV
    }

    function TV(VV) {
      XV = VV
    }

    function cV() {
      return IV > 0
    }

    function pV(VV) {
      if ((0, kV.b)(VV), IV + dV.length > 0) {
        const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
        if (XV || VV - RV < function(VV, GV) {
            return Math.max(1e3 / VV, fV * GV)
          }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
      }
      return RV = VV, !0
    }

    function aV(VV) {
      return VV.costAware
    }

    function BV() {
      return 0 === IV && dV.length > 0 && dV.every(aV)
    }

    function mV() {
      const VV = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
    }

    function DV(VV) {
      return eV.push(VV), () => {
        eV = eV.filter((GV => GV !== VV))
      }
    }

    function CV(VV) {
      BV() && (gV.push(VV), gV.length > KV && gV.shift());
      for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
      if (0 === eV.length) return;
      const GV = eV;
      eV = [];
      for (const kV of GV) try {
        kV()
      } catch (FV) {
        console.warn("[bloxd-previews] an after-draw callback threw", FV)
      }
    }
  },
  42640: (VV, GV, FV) => {
    function kV(VV) {
      return VV.includes("Leaf Bed")
    }

    function iV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
    }

    function lV(VV) {
      return VV.includes(" Strongbed")
    }

    function fV(VV) {
      return kV(VV) || iV(VV) || lV(VV)
    }
    FV.d(GV, {
      b: () => fV,
      f: () => kV,
      h: () => lV,
      k: () => iV
    })
  },
  42632: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(42640),
      iV = FV(9799);
    let lV = null;

    function fV() {
      if (null !== lV) return lV;
      const VV = [],
        GV = [],
        FV = [],
        fV = [];
      for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
      return lV = {
        leafBeds: VV,
        woolBeds: GV,
        strongBeds: FV,
        beds: [...VV, ...GV, ...FV],
        bedHeads: fV
      }, lV
    }
    const KV = {
      get leafBeds() {
        return fV().leafBeds
      },
      get woolBeds() {
        return fV().woolBeds
      },
      get strongBeds() {
        return fV().strongBeds
      },
      get beds() {
        return fV().beds
      },
      get bedHeads() {
        return fV().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14136: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22196: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24114: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24119: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24122: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24128: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24135: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);