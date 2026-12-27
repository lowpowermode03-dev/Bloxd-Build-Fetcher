export const id = 111;
export const ids = [111, 280];
export const modules = {
  43189: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => oZ,
      c: () => LZ,
      g: () => SZ,
      i: () => JZ,
      k: () => AZ,
      o: () => WZ
    });
    var aZ = QZ(74),
      sZ = QZ(92),
      GZ = QZ(4072),
      pZ = QZ(4151),
      yZ = QZ(13459),
      rZ = QZ(2637),
      NZ = QZ(5363),
      gZ = QZ(2275),
      IZ = QZ(20),
      CZ = QZ(481),
      KZ = QZ(1381),
      vZ = QZ(1900),
      uZ = QZ(13464),
      qZ = (QZ(42855), QZ(1902)),
      zZ = QZ(1395);
    const hZ = Object.entries(GZ.g),
      oZ = 3e4;

    function nZ(ZZ) {
      return (0, NZ.e)("profileEffect_candyCanes2026" === ZZ && (0, pZ.i)() ? `${ZZ} from pictures` : ZZ)
    }

    function JZ(ZZ) {
      return {
        index: ZZ,
        look: nZ(hZ[ZZ][0]),
        asTile: !1
      }
    }

    function cZ() {
      return null === rZ.gameBridge.untilState("players") ? rZ.gameBridge.latest("players") : null
    }

    function bZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cZ();
      if ("all" === ZZ || rZ.gameBridge.latest("connectedGame").replay) return hZ.map((ZZ => {
        let [fZ] = ZZ;
        return fZ
      }));
      if (null === fZ) return [];
      const QZ = new Set;
      for (const GZ of fZ.ids) {
        var aZ, sZ;
        QZ.add(null === (aZ = fZ.byId[GZ]) || void 0 === aZ || null === (sZ = aZ.cosmetics) || void 0 === sZ ? void 0 : sZ.profileEffect)
      }
      return hZ.flatMap((ZZ => {
        let [fZ] = ZZ;
        return QZ.has(fZ) ? [fZ] : []
      }))
    }

    function AZ(ZZ) {
      var fZ;
      const QZ = cZ(),
        aZ = bZ(ZZ, QZ).filter((ZZ => !(0, NZ.n)(nZ(ZZ)))),
        sZ = null === QZ ? void 0 : function(ZZ) {
          var fZ, QZ, aZ;
          return null === ZZ.localId ? void 0 : null !== (fZ = null === (QZ = ZZ.byId[ZZ.localId]) || void 0 === QZ || null === (aZ = QZ.cosmetics) || void 0 === aZ ? void 0 : aZ.profileEffect) && void 0 !== fZ ? fZ : void 0
        }(QZ),
        GZ = null !== (fZ = aZ.find((ZZ => ZZ === sZ))) && void 0 !== fZ ? fZ : aZ[0];
      return void 0 === GZ ? void 0 : hZ.findIndex((ZZ => {
        let [fZ] = ZZ;
        return fZ === GZ
      }))
    }

    function WZ() {
      for (const [ZZ, [fZ]] of hZ.entries()) {
        const QZ = (0, NZ.e)(fZ),
          aZ = (0, NZ.n)(QZ) || (0, NZ.n)((0, NZ.j)(fZ)),
          sZ = JZ(ZZ);
        if (sZ.look === QZ ? !aZ : !(0, NZ.n)(sZ.look)) return sZ;
        if (!aZ) return {
          index: ZZ,
          look: QZ,
          asTile: !0
        }
      }
    }

    function SZ() {
      const [ZZ, fZ] = (0, aZ.useState)(null), QZ = (0, aZ.useRef)((() => {})), sZ = (0, yZ.k)("chat effect", (ZZ => {
        const aZ = "all" === (0, gZ.k)("chatWarm") ? "all" : "present",
          sZ = (0, yZ.j)(Object.values(pZ.b), oZ, {
            lowPriority: !0
          });
        let GZ = "drew",
          rZ = null,
          vZ = !1,
          qZ = !1,
          zZ = !1,
          nZ = !1,
          cZ = !1;
        const SZ = () => {
            var ZZ;
            if (nZ) return;
            nZ = !0;
            const fZ = cZ ? GZ : 0 === bZ(aZ).length ? "found no effect worn" : "drew in the join's waits";
            (0, uZ.v)("chat effect", fZ, performance.now() - (null !== (ZZ = rZ) && void 0 !== ZZ ? ZZ : performance.now()))
          },
          LZ = () => {
            zZ = !1, SZ()
          },
          eZ = () => {
            const ZZ = AZ(aZ);
            if (void 0 !== ZZ) return {
              line: JZ(ZZ),
              why: "worn"
            };
            const fZ = function() {
              const ZZ = (0, KZ.y)(IZ.e.get("menuStack"));
              return ZZ === CZ.s.CUSTOMISATION || ZZ === CZ.s.COSMETIC_SHOP || ZZ === CZ.s.SEASON_PASS
            }() ? WZ() : void 0;
            return void 0 === fZ ? void 0 : {
              line: fZ,
              why: "menu"
            }
          },
          MZ = () => {
            void 0 !== eZ() ? (zZ = !0, ZZ.whenIdle((QZ => {
              const aZ = eZ();
              if (void 0 === aZ) return QZ(), void LZ();
              const {
                line: sZ,
                why: GZ
              } = aZ;
              "menu" === GZ && SZ();
              const pZ = hZ[sZ.index][0],
                yZ = performance.now();
              fZ(sZ);
              const rZ = (0, NZ.o)(sZ.look);
              ZZ.afterFrames((() => {
                fZ(null), rZ(), QZ(), cZ = !0, nZ && (0, uZ.e)(pZ, performance.now() - yZ, GZ), MZ()
              }))
            }))) : LZ()
          };
        QZ.current = () => {
          !qZ || zZ || ZZ.over() || ZZ.paused() || MZ()
        }, ZZ.whenShown((() => {
          zZ = !1, qZ = !1, fZ(null), rZ ??= performance.now(), sZ.then((fZ => {
            ZZ.over() || ZZ.paused() || qZ || (vZ || (vZ = !0, GZ = "decoded" === fZ ? "drew" : "drew, its pictures timed out", (0, uZ.f)(aZ, bZ("present"))), qZ = !0, QZ.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, aZ.useEffect)((() => rZ.gameBridge.subscribe("players", (() => {
        QZ.current()
      }))), []), (0, vZ.i)("appManagerUpdated|menuStack", (() => {
        QZ.current()
      })), sZ && null !== ZZ ? (0, zZ.jsx)(LZ, {
        ...ZZ
      }) : null
    }

    function LZ(ZZ) {
      let {
        index: fZ,
        asTile: QZ
      } = ZZ;
      const aZ = hZ[fZ];
      if (void 0 === aZ) return null;
      const [, GZ] = aZ;
      return (0, sZ.createPortal)((0, zZ.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, zZ.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, zZ.jsx)(GZ, {
            className: QZ ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, zZ.jsx)("div", {
            className: "TextFromServer",
            children: (0, zZ.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, qZ.f)())
    }
  },
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  42797: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => eZ,
      e: () => WZ,
      h: () => SZ,
      i: () => bZ,
      k: () => AZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(5412),
      yZ = QZ(481),
      rZ = QZ(4573),
      NZ = QZ(6879),
      gZ = QZ(23),
      IZ = QZ(2671),
      CZ = QZ(34),
      KZ = QZ(2696),
      vZ = QZ(20),
      uZ = QZ(2602),
      qZ = QZ(1845),
      zZ = QZ(13483),
      hZ = QZ(2626),
      oZ = QZ(1509),
      nZ = QZ(42804),
      JZ = QZ(1395);
    const cZ = 7e3;

    function bZ() {
      const {
        loadingOverlayVisible: ZZ,
        menuStack: fZ
      } = (0, vZ.p)(["loadingOverlayVisible", "menuStack"]), QZ = (0, NZ.e)();
      return ZZ || fZ.length > 0 || QZ
    }

    function AZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ;
      const GZ = (0, aZ.useRef)({
        card: ZZ,
        ms: 0
      });
      (0, aZ.useEffect)((() => {
        if (fZ || null === ZZ) return;
        GZ.current.card !== ZZ && (GZ.current = {
          card: ZZ,
          ms: 0
        });
        const QZ = GZ.current,
          aZ = performance.now(),
          pZ = setTimeout((() => {
            sZ.current()
          }), cZ - QZ.ms);
        return () => {
          clearTimeout(pZ), QZ.ms += performance.now() - aZ
        }
      }), [fZ, ZZ])
    }
    const WZ = (0, aZ.memo)((function() {
      const {
        isTouchScreen: ZZ
      } = (0, vZ.p)(["isTouchScreen"]), fZ = (0, qZ.w)();
      (0, pZ.b)();
      const QZ = (0, rZ.i)("showBasicMovementControls"),
        [sZ, NZ] = (0, aZ.useState)("movement"),
        IZ = "movement" === sZ,
        KZ = fZ && !1 !== QZ;
      (0, aZ.useEffect)((() => {
        "padActions" !== sZ || KZ || NZ("done")
      }), [sZ, KZ]);
      const uZ = bZ();
      AZ("done" === sZ ? null : sZ, uZ, (() => {
        NZ("movement" === sZ && (0, qZ.k)() ? "padActions" : "done")
      }));
      const zZ = CZ.j.getItem(yZ.fc) > 2,
        hZ = (!ZZ || fZ) && IZ && !1 !== QZ,
        oZ = "padActions" === sZ && KZ,
        cZ = (0, aZ.useRef)(null);
      (0, nZ.d)(!zZ && !uZ && hZ, cZ), (0, nZ.d)(!zZ && !uZ && oZ);
      const WZ = !zZ && hZ;
      return (0, aZ.useEffect)((() => {
        WZ && !uZ && gZ.l.jI("controlsTutorialShown", "movement")
      }), [WZ, uZ]), zZ ? (0, JZ.jsx)(MZ, {
        showingMovementControls: !1
      }) : (0, JZ.jsxs)(JZ.Fragment, {
        children: [hZ ? (0, JZ.jsxs)("div", {
          ref: cZ,
          className: GZ()("ControlsTutorialDiv", {
            Covered: uZ
          }),
          children: [(0, JZ.jsx)(SZ, {}), (0, JZ.jsx)(eZ, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, JZ.jsx)(eZ, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, oZ && (0, JZ.jsx)(LZ, {
          covered: uZ
        }), (0, JZ.jsx)(MZ, {
          showingMovementControls: "done" !== sZ
        })]
      })
    }));

    function SZ() {
      const ZZ = (0, qZ.w)();
      return (0, JZ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, JZ.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ZZ && (0, JZ.jsx)(uZ.b, {
          noaAction: "forward"
        }), !ZZ && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, JZ.jsx)(uZ.b, {
              noaAction: "forward"
            })
          }), (0, JZ.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, JZ.jsx)(uZ.b, {
              noaAction: "left"
            }), (0, JZ.jsx)(uZ.b, {
              noaAction: "backward"
            }), (0, JZ.jsx)(uZ.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function LZ(ZZ) {
      let {
        covered: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, oZ.J)(), aZ = (0, rZ.i)("useInventory");
      return (0, JZ.jsxs)("div", {
        className: GZ()("ControlsTutorialDiv", {
          Covered: fZ
        }),
        children: [(0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== aZ && (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function eZ(ZZ) {
      let {
        header: fZ,
        noaAction: QZ
      } = ZZ;
      return (0, JZ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, JZ.jsx)("div", {
          className: "KeyHeader",
          children: fZ
        }), (0, JZ.jsx)(uZ.b, {
          noaAction: QZ
        })]
      })
    }

    function MZ(ZZ) {
      let {
        showingMovementControls: fZ
      } = ZZ;
      const {
        isTouchScreen: QZ
      } = (0, vZ.p)(["isTouchScreen"]), sZ = (0, qZ.w)(), GZ = (0, hZ.b)("OpenShop"), [pZ, yZ] = (0, aZ.useState)(!1), NZ = `SeenShopControls|${(0,KZ.f)("connectedGame",(ZZ=>ZZ.gameNameWithVariation))}`, uZ = () => (!(0, qZ.k)() || null !== (0, zZ.e)("OpenShop")) && !CZ.j.getItem(NZ) && IZ.c.get("shopInfo") && !fZ, oZ = () => (yZ(!0), CZ.j.setItem(NZ, !0), (0, qZ.k)() || gZ.l.jI("showShopTouchTutorial"), setTimeout((() => {
        yZ(!1)
      }), 7e3));
      (0, aZ.useEffect)((() => {
        let ZZ;
        const fZ = gZ.l.subscribe("showShopTutorial", (() => {
          uZ() && (ZZ = oZ())
        }));
        return () => {
          clearTimeout(ZZ), gZ.l.unsubscribe(fZ)
        }
      }), [fZ]);
      const nZ = (0, aZ.useRef)();
      return (0, rZ.g)("currencyAmounts", (ZZ => {
        if (uZ()) {
          let QZ = !1;
          const aZ = IZ.c.get("shopInfo");
          for (const sZ in aZ) {
            for (const GZ in aZ[sZ].items) {
              var fZ;
              const pZ = aZ[sZ].items[GZ];
              if (void 0 !== pZ.currency && ZZ[pZ.currency] && pZ.cost <= ZZ[pZ.currency].amount && (null === (fZ = pZ.hidden) || void 0 === fZ || !fZ)) {
                QZ = !0;
                break
              }
            }
            if (QZ) break
          }
          QZ && (nZ.current = oZ())
        }
      })), (0, aZ.useEffect)((() => () => {
        clearTimeout(nZ.current)
      }), [fZ]), !pZ || sZ && !GZ ? null : (0, JZ.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: QZ && !sZ ? null : (0, JZ.jsx)(eZ, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42784: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => Jh
    });
    QZ(42780);
    var aZ = QZ(2495),
      sZ = QZ(1937),
      GZ = QZ(74),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(42790),
      NZ = QZ(1900),
      gZ = QZ(2593),
      IZ = QZ(1395);

    function CZ() {
      const ZZ = 2e3,
        [fZ, QZ] = (0, GZ.useState)(null),
        [aZ, sZ] = (0, GZ.useState)(null),
        pZ = (0, GZ.useRef)(null);
      (0, NZ.i)("showBottomMessage", (fZ => {
        let {
          message: QZ,
          timeoutLength: aZ = ZZ,
          type: GZ,
          raised: yZ
        } = fZ;
        sZ({
          message: QZ,
          type: GZ,
          raised: yZ
        }), clearTimeout(pZ.current), pZ.current = setTimeout((() => {
          sZ(null)
        }), aZ)
      })), (0, NZ.i)("hideBottomMessage", (ZZ => {
        sZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.message) === ZZ ? null : fZ))
      })), (0, NZ.i)("showPermanentBottomMessage", (ZZ => {
        QZ(ZZ)
      })), (0, GZ.useEffect)((() => ((0, rZ.d)((() => {
        QZ(null)
      })), () => {
        clearTimeout(pZ.current)
      })), []);
      const CZ = aZ || fZ;
      return CZ ? (0, IZ.jsx)("div", {
        className: yZ()("BottomScreenMessage", CZ.type, {
          Raised: CZ.raised
        }),
        children: (0, IZ.jsx)(gZ.c, {
          text: CZ.message
        })
      }) : null
    }
    var KZ = QZ(23),
      vZ = QZ(2637),
      uZ = QZ(1970),
      qZ = QZ(4579);

    function zZ() {
      let ZZ;
      const fZ = () => {
          clearTimeout(ZZ), ZZ = setTimeout((() => {
            vZ.gameBridge.latest("connectedGame").replay || (KZ.l.jI("kickedForAfk"), vZ.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, uZ.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        QZ = () => {
          clearTimeout(ZZ)
        };
      return window.addEventListener("focus", QZ), window.addEventListener("blur", fZ), () => {
        window.removeEventListener("blur", fZ), window.removeEventListener("focus", QZ), clearTimeout(ZZ)
      }
    }
    var hZ = QZ(42797),
      oZ = QZ(20),
      nZ = QZ(4573),
      JZ = QZ(34),
      cZ = QZ(1509);
    const bZ = "SeenSurvivalTouchArm";

    function AZ() {
      return (0, IZ.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, IZ.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const WZ = (0, GZ.memo)((function() {
      const {
        t: ZZ
      } = (0, cZ.J)(), fZ = (0, hZ.i)(), [QZ, aZ] = (0, GZ.useState)((() => !JZ.j.getItem(bZ))), sZ = (0, GZ.useRef)(0);
      if ((0, GZ.useEffect)((() => {
          if (!QZ || fZ) return;
          JZ.j.setItem(bZ, !0);
          const ZZ = performance.now(),
            GZ = setTimeout((() => {
              aZ(!1)
            }), 9e3 - sZ.current);
          return () => {
            clearTimeout(GZ), sZ.current += performance.now() - ZZ
          }
        }), [QZ, fZ]), !QZ) return null;
      const pZ = [
        ["Stick", ZZ("controls:touchCardMove")],
        ["Swipe", ZZ("controls:touchCardLook")],
        ["Hold", ZZ("controls:touchCardBreak")],
        ["Jump", ZZ("controls:touchCardJump")]
      ];
      return (0, IZ.jsx)("div", {
        className: yZ()("TouchControlsCard", {
          Covered: fZ
        }),
        children: pZ.map((ZZ => {
          let [fZ, QZ] = ZZ;
          return (0, IZ.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, IZ.jsxs)("div", {
              className: yZ()("TouchCardPicture", fZ),
              children: [(0, IZ.jsx)("div", {
                className: "TouchCardMark"
              }), (0, IZ.jsx)(AZ, {})]
            }), (0, IZ.jsx)("div", {
              children: QZ
            })]
          }, fZ)
        }))
      })
    }));
    var SZ = QZ(5412),
      LZ = QZ(2333),
      eZ = QZ(4044);

    function MZ() {
      var ZZ;
      const fZ = null === (ZZ = document.querySelector(".JoystickZone")) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
      return fZ && fZ.width > 0 ? fZ : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const XZ = (0, GZ.memo)((function() {
        const {
          t: ZZ
        } = (0, cZ.J)(), fZ = (0, hZ.i)();
        (0, SZ.b)();
        const [QZ, aZ] = (0, GZ.useState)((() => JZ.j.getItem(bZ) ? null : "move")), sZ = (0, GZ.useRef)({
          step: QZ,
          covered: fZ
        });
        sZ.current = {
          step: QZ,
          covered: fZ
        };
        const pZ = null !== QZ;
        (0, GZ.useEffect)((() => {
          if (pZ) return (0, eZ.g)()
        }), [pZ]), (0, GZ.useEffect)((() => {
          if (!pZ) return;
          const ZZ = new Map,
            fZ = new Map,
            QZ = QZ => {
              if (sZ.current.covered) return;
              const GZ = MZ();
              for (const NZ of Array.from(QZ.changedTouches)) {
                const QZ = (pZ = GZ, yZ = NZ.clientX, rZ = NZ.clientY, yZ >= pZ.left && yZ <= pZ.right && rZ >= pZ.top && rZ <= pZ.bottom);
                fZ.set(NZ.identifier, {
                  x: NZ.clientX,
                  onStick: QZ
                }), "break" !== sZ.current.step || QZ || ZZ.set(NZ.identifier, setTimeout((() => {
                  aZ("done")
                }), 700))
              }
              var pZ, yZ, rZ
            },
            GZ = ZZ => {
              for (const QZ of Array.from(ZZ.changedTouches)) {
                const ZZ = fZ.get(QZ.identifier);
                void 0 === ZZ || sZ.current.covered || ("move" === sZ.current.step && ZZ.onStick ? aZ("look") : "look" === sZ.current.step && !ZZ.onStick && Math.abs(QZ.clientX - ZZ.x) > 30 && aZ("break"))
              }
            },
            yZ = QZ => {
              for (const aZ of Array.from(QZ.changedTouches)) clearTimeout(ZZ.get(aZ.identifier)), ZZ.delete(aZ.identifier), fZ.delete(aZ.identifier)
            };
          return document.addEventListener("touchstart", QZ, {
            passive: !0
          }), document.addEventListener("touchmove", GZ, {
            passive: !0
          }), document.addEventListener("touchend", yZ, {
            passive: !0
          }), document.addEventListener("touchcancel", yZ, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", QZ), document.removeEventListener("touchmove", GZ), document.removeEventListener("touchend", yZ), document.removeEventListener("touchcancel", yZ);
            for (const fZ of ZZ.values()) clearTimeout(fZ)
          }
        }), [pZ]), (0, GZ.useEffect)((() => {
          pZ && !fZ && JZ.j.setItem(bZ, !0)
        }), [pZ, fZ]);
        const [, rZ] = (0, GZ.useState)(0);
        if ((0, GZ.useEffect)((() => {
            if ("move" !== QZ) return;
            const ZZ = setInterval((() => {
              rZ((ZZ => ZZ + 1))
            }), 500);
            return () => {
              clearInterval(ZZ)
            }
          }), [QZ]), (0, GZ.useEffect)((() => {
            if ("done" !== QZ) return;
            const ZZ = setTimeout((() => {
              aZ(null)
            }), 2500);
            return () => {
              clearTimeout(ZZ)
            }
          }), [QZ]), null === QZ) return null;
        const NZ = {
            move: ZZ("controls:touchCoachMove"),
            look: ZZ("controls:touchCoachLook"),
            break: ZZ("controls:touchCoachBreak"),
            done: ZZ("controls:touchCoachDone")
          } [QZ],
          gZ = "move" === QZ ? function() {
            var ZZ;
            const fZ = null === (ZZ = document.querySelector(".JoystickBase")) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect(),
              QZ = fZ && fZ.width > 0 ? fZ : MZ();
            return {
              left: QZ.right + 4 * (0, LZ.getRemInPx)(),
              top: QZ.top + QZ.height / 2
            }
          }() : null;
        return (0, IZ.jsxs)("div", {
          className: yZ()("TouchControlsCoach", `Step-${QZ}`, {
            Covered: fZ
          }),
          children: ["done" !== QZ && (0, IZ.jsxs)("div", {
            className: "TouchCoachTarget",
            style: gZ ? {
              left: gZ.left,
              top: gZ.top
            } : void 0,
            children: ["move" !== QZ && (0, IZ.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, IZ.jsx)(AZ, {})]
          }), (0, IZ.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== QZ && (0, IZ.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(QZ) + 1, "/3"
              ]
            }), NZ]
          })]
        })
      })),
      dZ = (0, GZ.memo)((function() {
        const ZZ = (0, nZ.i)("survivalOnboarding"),
          {
            isTouchScreen: fZ
          } = (0, oZ.p)(["isTouchScreen"]);
        return ZZ ? (0, IZ.jsxs)(IZ.Fragment, {
          children: [fZ && "coach" === ZZ.touch && (0, IZ.jsx)(XZ, {}), fZ && "card" === ZZ.touch && (0, IZ.jsx)(WZ, {})]
        }) : null
      }));
    var EZ = QZ(2820);

    function tZ(ZZ) {
      let {
        goals: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        steps: aZ,
        current: sZ
      } = fZ, GZ = aZ.filter((ZZ => ZZ.done)).length, pZ = aZ[sZ];
      return (0, IZ.jsxs)("div", {
        className: yZ()("StarterGoalsCard", {
          AllDone: void 0 === pZ
        }),
        children: [(0, IZ.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, IZ.jsx)("span", {
            children: QZ("classicGame:starterGoalsTitle")
          }), (0, IZ.jsxs)("span", {
            children: [GZ, "/", aZ.length]
          })]
        }), pZ && (0, IZ.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, IZ.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, IZ.jsx)(EZ.d, {
              itemName: pZ.icon,
              amount: 0
            })
          }), (0, IZ.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, IZ.jsx)("div", {
              children: QZ(pZ.textKey)
            }), (0, IZ.jsx)("div", {
              className: "StarterGoalsHint",
              children: QZ(pZ.hintKey)
            })]
          })]
        }, pZ.textKey)]
      })
    }
    var iZ = QZ(1829);
    const HZ = (0, GZ.memo)((function() {
      return (0, SZ.b)(), (0, IZ.jsx)(PZ, {})
    }));
    class PZ extends GZ.Component {
      constructor(ZZ) {
        super(ZZ), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = KZ.l.subscribe("TopRightHelper", (ZZ => {
          this.showQueue.push(ZZ), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        KZ.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(ZZ, fZ) {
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
        let ZZ, fZ, QZ, aZ, sZ, GZ = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, ZZ = "slideIn") : "slideOut" === this.state.currState ? ZZ = "slideOut" : null === this.currMessage && (GZ = !1), this.currMessage) {
          const GZ = this.currMessage.color || "rgb(102, 102, 102)";
          fZ = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === ZZ ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, QZ = {
            backgroundColor: GZ
          }, aZ = {
            animation: "2s " + ("slideOut" === ZZ ? "CloseNotification" : "ExpandNotification")
          }, sZ = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === ZZ ? "textDisappear" : "textAppear")
          }
        }
        return GZ ? (0, IZ.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...fZ
          },
          children: [(0, IZ.jsx)("div", {
            className: "LeftSide",
            style: QZ,
            children: (0, IZ.jsx)(iZ.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, IZ.jsx)("div", {
            className: "RightSide",
            style: aZ,
            children: (0, IZ.jsx)("div", {
              className: "HelperText",
              style: sZ,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var UZ = QZ(4008),
      kZ = QZ(10808),
      VZ = QZ(2908),
      DZ = QZ(13491),
      YZ = QZ(6879),
      OZ = QZ(167),
      FZ = QZ(481),
      TZ = QZ(2822),
      RZ = QZ(2696);
    const mZ = -2;
    var lZ = QZ(39809),
      xZ = QZ(1845);
    const wZ = (ZZ, fZ) => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.idx) === fZ ? ZZ.amount : null,
      jZ = (ZZ, fZ) => {
        let QZ = ZZ,
          aZ = !1;
        for (const sZ of fZ) null !== sZ && (aZ = !0, QZ > 0 && (QZ -= sZ));
        return {
          displayedAmt: QZ,
          shown: !aZ || QZ > 0
        }
      };
    const BZ = ZZ => {
      let {
        idx: fZ
      } = ZZ;
      return (0, xZ.w)() ? null : (0, IZ.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: fZ < 9 ? fZ + 1 : 0
      })
    };

    function Zf(ZZ) {
      let {
        idx: fZ,
        draggedInfo: QZ,
        specialItemInfo: aZ,
        craftFlyHoldbackInfo: sZ,
        ...GZ
      } = ZZ;
      const pZ = fZ === mZ ? aZ : null;
      return (0, IZ.jsx)(ff, {
        idx: fZ,
        draggedHeld: wZ(QZ, fZ),
        specialHeld: wZ(aZ, fZ),
        craftHeld: wZ(sZ, fZ),
        specialName: null === pZ || void 0 === pZ ? void 0 : pZ.name,
        specialAmount: null === pZ || void 0 === pZ ? void 0 : pZ.amount,
        specialAttributes: null === pZ || void 0 === pZ ? void 0 : pZ.attributes,
        ...GZ
      })
    }
    const ff = (0, GZ.memo)((function(ZZ) {
      var fZ, QZ, aZ;
      let {
        idx: sZ,
        setHovered: GZ,
        pointerDown: pZ,
        pointerUp: rZ,
        draggedHeld: NZ,
        specialHeld: gZ,
        craftHeld: CZ,
        specialName: KZ,
        specialAmount: uZ,
        specialAttributes: qZ,
        defaultIconB64: zZ = null,
        variation: hZ,
        isSelected: oZ = !1,
        hotbarHighlighted: nZ = !1,
        hoverDisabled: JZ = !1,
        showNumber: cZ = !1,
        showNewDot: bZ = !1
      } = ZZ;
      const AZ = (0, RZ.f)("inventory", (ZZ => sZ === mZ ? null : (0, lZ.l)(ZZ, sZ)));
      let WZ, SZ, LZ, eZ;
      if (sZ === mZ) void 0 !== KZ && (WZ = KZ, LZ = uZ, eZ = qZ);
      else if (AZ) {
        var MZ;
        WZ = AZ.name, SZ = AZ.icon, LZ = null !== (MZ = AZ.amount) && void 0 !== MZ ? MZ : 0, eZ = AZ.attributes
      }
      const XZ = null === (fZ = eZ) || void 0 === fZ || null === (QZ = fZ.customAttributes) || void 0 === QZ ? void 0 : QZ.enchantmentTier,
        dZ = (0, TZ.h)(eZ),
        {
          displayedAmt: tZ,
          shown: iZ
        } = jZ(LZ, [NZ, gZ, CZ]),
        HZ = WZ && iZ,
        PZ = void 0 !== hZ && function(ZZ, fZ) {
          const {
            enchantable: QZ,
            salvageable: aZ
          } = vZ.gameBridge.latest("stationItems");
          return "Enchanting Table" === ZZ ? !0 === QZ[fZ] : "Salvaging Table" === ZZ && !0 === aZ[fZ]
        }(hZ, WZ);
      return (0, IZ.jsxs)("div", {
        className: yZ()("InvenItem", {
          Highlighted: HZ && PZ,
          Selected: oZ,
          HotbarHighlighted: nZ,
          HoverDisabled: JZ
        }),
        onPointerEnter: () => {
          null === GZ || void 0 === GZ || GZ(!0)
        },
        onPointerLeave: () => {
          null === GZ || void 0 === GZ || GZ(!1)
        },
        onPointerDown: pZ,
        onPointerUp: rZ,
        "data-inven-idx": sZ,
        children: [HZ && (0, IZ.jsx)(EZ.d, {
          itemName: null !== (aZ = SZ) && void 0 !== aZ ? aZ : WZ,
          amount: tZ,
          enchantmentTier: XZ,
          bar: dZ
        }), HZ && bZ && (0, IZ.jsx)("div", {
          className: "InvenItemNewDot"
        }), cZ && (0, IZ.jsx)(BZ, {
          idx: sZ
        }), zZ && !HZ && (0, IZ.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${zZ})`
          }
        })]
      })
    }));
    var Qf = QZ(13293),
      af = QZ(42808);

    function sf(ZZ) {
      var fZ, QZ, aZ, sZ;
      let {
        slotIdx: pZ
      } = ZZ;
      const rZ = (0, RZ.f)("hotbar", (ZZ => {
          var fZ;
          return null !== (fZ = ZZ.items[pZ]) && void 0 !== fZ ? fZ : null
        })),
        CZ = (0, RZ.f)("hotbar", (ZZ => ZZ.ammo)),
        KZ = (0, nZ.d)("maxAuraLevel"),
        vZ = (0, YZ.e)(),
        uZ = (0, UZ.b)(),
        qZ = (0, GZ.useMemo)((() => {
          if (rZ) {
            var ZZ, fZ, QZ, aZ;
            const yZ = rZ.displayName,
              NZ = [],
              gZ = Array.isArray(yZ) ? yZ : [yZ],
              IZ = {
                fontStyle: null !== (ZZ = rZ.attributes.customAttributes) && void 0 !== ZZ && ZZ.author ? "italic" : "normal"
              };
            for (const ZZ of gZ) ZZ.str ? NZ.push(ZZ) : NZ.push({
              str: ZZ,
              style: IZ
            });
            if (null !== (fZ = rZ.attributes.customAttributes) && void 0 !== fZ && fZ.enchantments) {
              NZ.push(" ");
              const ZZ = Object.entries(rZ.attributes.customAttributes.enchantments).sort(((ZZ, fZ) => fZ[1] - ZZ[1])),
                fZ = rZ.attributes.customAttributes.enchantmentData;
              for (const [QZ, aZ] of ZZ) {
                var sZ, GZ;
                const ZZ = null !== (sZ = null === fZ || void 0 === fZ || null === (GZ = fZ[QZ]) || void 0 === GZ ? void 0 : GZ.icon) && void 0 !== sZ ? sZ : `${QZ} Enchantment`;
                var pZ;
                if (aZ < 4)
                  for (let fZ = 0; fZ < aZ; fZ++) NZ.push({
                    icon: ZZ,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else NZ.push({
                  icon: ZZ,
                  style: {
                    fontSize: "1.5em"
                  }
                }), NZ.push(null !== (pZ = (0, OZ.E)(aZ)) && void 0 !== pZ ? pZ : aZ.toString())
              }
            }
            return {
              displayName: NZ,
              enchantmentTier: null !== (QZ = null === (aZ = rZ.attributes.customAttributes) || void 0 === aZ ? void 0 : aZ.enchantmentTier) && void 0 !== QZ ? QZ : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === rZ || void 0 === rZ ? void 0 : rZ.name, pZ, null === rZ || void 0 === rZ ? void 0 : rZ.instance, null === rZ || void 0 === rZ ? void 0 : rZ.displayName]),
        {
          displayName: zZ,
          enchantmentTier: hZ
        } = qZ,
        [oZ, JZ] = (0, GZ.useState)(null);
      (0, GZ.useEffect)((() => {
        var ZZ;
        if (void 0 !== (null === rZ || void 0 === rZ || null === (ZZ = rZ.attributes.customAttributes) || void 0 === ZZ ? void 0 : ZZ.shotsLeft)) return;
        const fZ = setTimeout((() => {
          JZ(qZ)
        }), 2e3);
        return () => {
          clearTimeout(fZ)
        }
      }), [qZ]);
      const cZ = null === rZ || void 0 === rZ || null === (fZ = rZ.attributes.customAttributes) || void 0 === fZ ? void 0 : fZ.shotsLeft,
        bZ = void 0 === cZ ? null : (0, IZ.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${cZ}|${rZ.requiresAmmo?`${CZ}x${rZ.clipSize}`:rZ.clipSize}`
        }),
        AZ = (0, Qf.i)();
      (0, NZ.i)(af.d, uZ);
      const WZ = rZ && null !== (QZ = null === (aZ = (0, af.g)()) || void 0 === aZ ? void 0 : aZ(rZ)) && void 0 !== QZ ? QZ : null;
      return (0, IZ.jsx)(IZ.Fragment, {
        children: qZ === oZ || !rZ || AZ.showing || vZ ? null : (0, IZ.jsxs)("div", {
          className: yZ()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === KZ,
            Enchanted: null !== hZ
          }),
          style: {
            "--enchantmentColour": null !== (sZ = OZ.ib[hZ]) && void 0 !== sZ ? sZ : OZ.ib.None,
            "--duration": hZ ? (0, OZ.eb)(hZ) + "s" : void 0
          },
          children: [WZ, null === WZ && hZ && (0, IZ.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, IZ.jsx)(gZ.c, {
              text: zZ
            }), bZ]
          }), null === WZ && (0, IZ.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, IZ.jsx)(gZ.c, {
              text: zZ
            }), bZ]
          })]
        })
      })
    }
    let Gf = 0;

    function pf() {
      return Gf += 1, Gf
    }

    function yf(ZZ, fZ) {
      let QZ = 0;
      for (const aZ of ZZ) "ingredient" !== aZ.kind && aZ.jN === fZ && (QZ += aZ.amount);
      return QZ > 0 ? {
        idx: fZ,
        amount: QZ
      } : null
    }

    function rf(ZZ) {
      var fZ, QZ;
      let {
        anim: aZ,
        onComplete: sZ
      } = ZZ;
      const pZ = null !== (fZ = aZ.delayMs) && void 0 !== fZ ? fZ : 0,
        rZ = null !== (QZ = aZ.durationMs) && void 0 !== QZ ? QZ : 350,
        [NZ, gZ] = (0, GZ.useState)(aZ.from),
        [CZ, KZ] = (0, GZ.useState)(0 === pZ),
        [vZ, uZ] = (0, GZ.useState)(!1),
        qZ = (0, GZ.useRef)(!1);
      return (0, GZ.useEffect)((() => {
        let ZZ, fZ;
        const QZ = () => {
            qZ.current = !0, KZ(!0), ZZ = requestAnimationFrame((() => {
              fZ = requestAnimationFrame((() => {
                gZ({
                  x: aZ.to.x,
                  y: aZ.to.y
                }), uZ(!0)
              }))
            }))
          },
          GZ = qZ.current ? 0 : pZ;
        let yZ;
        GZ > 0 ? yZ = setTimeout(QZ, GZ) : QZ();
        const NZ = setTimeout((() => {
          sZ(aZ.id)
        }), GZ + rZ + 50);
        return () => {
          clearTimeout(yZ), cancelAnimationFrame(ZZ), cancelAnimationFrame(fZ), clearTimeout(NZ)
        }
      }), [aZ.id, aZ.to.x, aZ.to.y, sZ, pZ, rZ]), (0, IZ.jsx)("div", {
        className: yZ()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === aZ.kind,
          Waiting: !CZ,
          Arrived: vZ
        }),
        style: {
          left: NZ.x,
          top: NZ.y,
          "--fly-duration": `${rZ}ms`
        },
        children: (0, IZ.jsx)(EZ.d, {
          itemName: aZ.itemName,
          amount: aZ.amount
        })
      })
    }
    var Nf = QZ(1364),
      gf = QZ(1381),
      If = QZ(472),
      Cf = QZ(8254),
      Kf = QZ(8251),
      vf = QZ(4719),
      uf = QZ(6829),
      qf = QZ(8222),
      zf = QZ(8185),
      hf = QZ(8247);
    var of = QZ(8197), nf = QZ(1415);
    const Jf = "--touch-hotbar-moved-keys-reach";

    function bf(ZZ) {
      var fZ, QZ, aZ;
      const sZ = ZZ.documentElement,
        GZ = sZ.classList,
        pZ = null === (fZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === fZ ? void 0 : fZ.closest(".BottomMiddleElements"),
        yZ = ZZ.querySelector(".EntireInventoryWrapper"),
        rZ = null === yZ || void 0 === yZ ? void 0 : yZ.querySelector(".Inventory");
      if (!GZ.contains("TouchHotbar") || !GZ.contains("TouchHotbarKeysAbove") || !qf.f.some((ZZ => GZ.contains(ZZ))) || null === pZ || void 0 === pZ || !pZ.classList.contains("TouchInventoryOpen") || !yZ || !rZ || !1 !== (null === (QZ = ZZ.defaultView) || void 0 === QZ || null === (aZ = QZ.matchMedia) || void 0 === aZ ? void 0 : aZ.call(QZ, nf.g).matches)) return void sZ.style.removeProperty(Jf);
      const NZ = sZ.style.getPropertyValue(Jf);
      sZ.style.setProperty(Jf, "0px");
      const gZ = rZ.getBoundingClientRect();
      if (0 === gZ.width) return void("" === NZ ? sZ.style.removeProperty(Jf) : sZ.style.setProperty(Jf, NZ));
      const IZ = Array.from(pZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        CZ = IZ.filter((ZZ => ZZ.hasAttribute("data-pressing"))).map((ZZ => {
          const fZ = ZZ.style.transform;
          return ZZ.style.transform = "none", {
            key: ZZ,
            own: fZ
          }
        })),
        KZ = IZ.map(of.f).filter((ZZ => null !== ZZ));
      for (const {
          key: vZ,
          own: uZ
        }
        of CZ) vZ.style.transform = uZ;
      sZ.style.setProperty(Jf, `${function(ZZ,fZ,QZ){const aZ=ZZ.filter((ZZ=>ZZ.left<fZ.right+qf.b&&ZZ.right>fZ.left-qf.b));if(0===aZ.length)return 0;const sZ=Math.min(...aZ.map((ZZ=>ZZ.top)));return Math.max(0,Math.ceil(QZ-sZ))}(KZ,gZ,yZ.getBoundingClientRect().bottom)}px`)
    }
    var Af = QZ(1588),
      Wf = QZ(39851),
      Sf = QZ(39829),
      Lf = QZ(4607);
    const ef = new Set(["inventory", "ironChestPasskeyInput"]);
    var Mf = QZ(7055),
      Xf = QZ(2934);
    const df = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Ef = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let tf = null;

    function Hf() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = tf) || void 0 === fZ ? void 0 : fZ.state) && void 0 !== ZZ ? ZZ : null
    }

    function Pf(ZZ) {
      const fZ = function(ZZ) {
          return Ef.flatMap((fZ => {
            if ("draggedInfo" !== fZ && "specialItemInfo" !== fZ) return [ZZ[fZ]];
            const QZ = ZZ[fZ];
            return [QZ, ...df.map((ZZ => null === QZ || void 0 === QZ ? void 0 : QZ[ZZ]))]
          }))
        }(ZZ),
        QZ = null === tf || (aZ = tf.key, sZ = fZ, !aZ.every(((ZZ, fZ) => Object.is(ZZ, sZ[fZ]))));
      var aZ, sZ;
      tf = {
        state: ZZ,
        key: fZ
      }, QZ && KZ.l.jI("inventoryDraggedItemUpdated", ZZ)
    }

    function Uf() {
      tf = null
    }
    const kf = (0, GZ.memo)((function() {
        const [ZZ, fZ] = (0, GZ.useState)(0), QZ = (0, nZ.i)("useFullInventory"), aZ = (0, nZ.d)("highlightedHotbarSlots"), {
          isTouchScreen: sZ,
          deathScreenShown: pZ
        } = (0, oZ.p)(["isTouchScreen", "deathScreenShown"]), rZ = (0, Nf.r)(), gZ = null !== rZ && "inventory" !== rZ, CZ = (0, Xf.b)(), KZ = function(ZZ, fZ, QZ) {
          return ZZ && !fZ && !QZ
        }(pZ, CZ, (0, Mf.m)()), uZ = (0, Kf.l)(), qZ = sZ && "above" === uZ;
        (0, Cf.c)(sZ, uZ, QZ);
        const [zZ, hZ] = (0, kZ.d)("changedHotbarUsingNumkeys", !0), JZ = (0, RZ.f)("hotbar", (ZZ => ZZ.selectedSlot)), cZ = null !== JZ && void 0 !== JZ ? JZ : ZZ, bZ = (0, YZ.j)(), AZ = (0, UZ.b)(), WZ = (0, GZ.useRef)(Hf()), SZ = (0, NZ.k)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, NZ.i)("inventoryDraggedItemUpdated", (ZZ => {
          WZ.current = ZZ, AZ()
        })), (0, GZ.useEffect)((() => {
          const ZZ = Hf();
          ZZ !== WZ.current && (WZ.current = ZZ, AZ())
        }), [AZ]), (0, RZ.c)("hotbarScrolled", (ZZ => {
          null === JZ && eZ(ZZ)
        })), (0, RZ.c)("hotbarSlotRequested", (ZZ => {
          LZ(ZZ), hZ(!1)
        })), (0, RZ.c)("numberKeyPressed", (() => {
          hZ(!1)
        })), (0, RZ.c)("hotbarDropRequested", (ZZ => {
          if (bZ) return;
          const fZ = vZ.gameBridge.latest("hotbar").items[cZ];
          if (fZ) {
            var QZ;
            const aZ = ZZ && null !== (QZ = fZ.amount) && void 0 !== QZ ? QZ : 1;
            vZ.gameBridge.send("removeInventoryItem", {
              slot: cZ,
              amount: aZ,
              drop: !0
            })
          }
        }));
        const LZ = ZZ => {
            vZ.gameBridge.send("selectHotbarSlot", ZZ), fZ(ZZ)
          },
          eZ = ZZ => {
            bZ || LZ((cZ + ZZ + If.m) % If.m)
          };
        let MZ, XZ = null,
          dZ = null,
          EZ = ZZ => ZZ => {},
          tZ = ZZ => fZ => {
            bZ || LZ(ZZ)
          },
          iZ = ZZ => ZZ => {},
          HZ = [];
        if (CZ) {
          var PZ;
          const ZZ = WZ.current;
          if (null === ZZ || void 0 === ZZ || !ZZ.setHovered) return (0, IZ.jsx)("div", {
            className: yZ()("HotBarContainer", {
              Touch: sZ,
              KeysAbove: qZ
            }),
            children: (0, IZ.jsx)("div", {
              className: "HotBar"
            })
          });
          XZ = ZZ.draggedInfo, dZ = ZZ.specialItemInfo, EZ = ZZ.setHovered, tZ = ZZ.pointerDown, iZ = ZZ.pointerUp, MZ = ZZ.variation, HZ = null !== (PZ = ZZ.craftFlyAnims) && void 0 !== PZ ? PZ : []
        }
        return (0, IZ.jsxs)("div", {
          className: yZ()("HotBarContainer", {
            Touch: sZ,
            PopupOpen: sZ && gZ,
            KeysAbove: qZ
          }),
          children: [(0, IZ.jsxs)("div", {
            className: yZ()("HotBar", {
              HoverDisabled: SZ
            }),
            children: [sZ && (0, IZ.jsx)(Vf, {
              useFullInventory: QZ,
              inventoryOpen: CZ,
              bagHidden: KZ
            }), !sZ && (0, IZ.jsxs)(IZ.Fragment, {
              children: [(0, IZ.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, IZ.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, IZ.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((ZZ, fZ) => (0, IZ.jsx)(Zf, {
                idx: fZ,
                draggedInfo: XZ,
                specialItemInfo: dZ,
                craftFlyHoldbackInfo: yf(HZ, fZ),
                setHovered: EZ(fZ),
                pointerDown: tZ(fZ),
                pointerUp: iZ(fZ),
                variation: MZ,
                isSelected: fZ === cZ,
                hotbarHighlighted: !0 === (null === aZ || void 0 === aZ ? void 0 : aZ.includes(fZ)),
                hoverDisabled: SZ,
                showNumber: zZ && !sZ
              }, fZ)))
            }), !sZ && (0, IZ.jsxs)(IZ.Fragment, {
              children: [(0, IZ.jsx)("div", {
                className: "HotBarFiller"
              }), (0, IZ.jsxs)("div", {
                className: yZ()("HotBarBagStack", {
                  NoBag: !QZ
                }),
                children: [(0, IZ.jsx)(Df, {
                  holdingItem: null !== XZ
                }), (0, IZ.jsx)("div", {
                  className: yZ()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !QZ || KZ
                  }),
                  onPointerDown: () => {
                    Nf.f.toggleDialog("inventory")
                  },
                  children: (0, IZ.jsx)(Ff, {})
                })]
              })]
            })]
          }), (0, IZ.jsx)(sf, {
            slotIdx: cZ
          })]
        })
      })),
      Vf = (0, GZ.memo)((function(ZZ) {
        let {
          useFullInventory: fZ,
          inventoryOpen: QZ,
          bagHidden: aZ
        } = ZZ;
        const sZ = (0, nZ.d)("maxAuraLevel"),
          pZ = (0, GZ.useRef)(null),
          rZ = (0, YZ.h)(),
          NZ = (0, DZ.c)() && !rZ;
        return (0, Cf.e)(pZ, NZ, QZ),
          function(ZZ, fZ, QZ) {
            (0, GZ.useLayoutEffect)((() => {
              var fZ;
              const aZ = null === (fZ = ZZ.current) || void 0 === fZ ? void 0 : fZ.closest(".BottomMiddleElements");
              if (!aZ || QZ) return;
              const sZ = document.querySelector(hf.i),
                GZ = document.querySelector(hf.c),
                pZ = new ResizeObserver((() => {
                  vZ(!1)
                }));
              let yZ = "";
              const rZ = new MutationObserver((ZZ => {
                  const fZ = (0, hf.q)(ZZ[0].target);
                  fZ !== yZ && (yZ = fZ, vZ(!1))
                })),
                NZ = new MutationObserver((() => {
                  vZ(!1)
                })),
                gZ = () => {
                  pZ.disconnect(), rZ.disconnect(), NZ.disconnect();
                  const ZZ = document.querySelector(hf.f);
                  ZZ && NZ.observe(ZZ, {
                    childList: !0
                  });
                  const fZ = document.querySelector(".JoystickZone"),
                    QZ = null === fZ || void 0 === fZ ? void 0 : fZ.querySelector(".Joystick");
                  QZ && (yZ = (0, hf.q)(QZ), rZ.observe(QZ, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const sZ of [fZ, document.querySelector(".BottomRightElements"), aZ, aZ.querySelector(".HotBarGameItemsContainer"), ...(0, qf.q)(aZ), ...aZ.querySelectorAll(qf.e), ...document.querySelectorAll(hf.k), ZZ]) sZ && pZ.observe(sZ)
                };
              let IZ = null,
                CZ = !1;
              const vZ = ZZ => {
                  CZ ||= ZZ, IZ ??= requestAnimationFrame((() => {
                    IZ = null, CZ && (CZ = !1, gZ()), (0, zf.h)(document)
                  }))
                },
                uZ = new MutationObserver((() => {
                  vZ(!0)
                }));
              uZ.observe(aZ, {
                childList: !0
              });
              for (const ZZ of (0, qf.r)(aZ)) uZ.observe(ZZ, {
                childList: !0,
                subtree: !0
              });
              uZ.observe(sZ, {
                childList: !0,
                subtree: !0
              }), uZ.observe(GZ, {
                childList: !0
              }), (0, zf.h)(document), gZ();
              const qZ = () => {
                  vZ(!0)
                },
                zZ = [(0, KZ.p)(vf.f, qZ), (0, KZ.p)(uf.c, qZ)],
                hZ = new MutationObserver((() => {
                  vZ(!1)
                }));
              return ZZ.current && hZ.observe(ZZ.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                hZ.disconnect(), null !== IZ && cancelAnimationFrame(IZ), pZ.disconnect(), rZ.disconnect(), NZ.disconnect(), uZ.disconnect();
                for (const ZZ of zZ) ZZ()
              }
            }), [ZZ, fZ, QZ])
          }(pZ, NZ, QZ),
          function(ZZ, fZ) {
            (0, GZ.useLayoutEffect)((() => {
              if (!fZ || !ZZ.current) return;
              const QZ = new ResizeObserver((() => {
                yZ()
              }));
              let aZ = null;
              const sZ = () => {
                const ZZ = document.querySelector(".EntireInventoryWrapper .Inventory");
                return ZZ && ZZ !== aZ && (aZ = ZZ, QZ.observe(ZZ)), null !== ZZ
              };
              let GZ = null,
                pZ = 0;
              const yZ = () => {
                GZ ??= requestAnimationFrame((() => {
                  GZ = null;
                  const ZZ = sZ();
                  bf(document), !ZZ && ++pZ < 60 && yZ()
                }))
              };
              sZ(), bf(document), yZ(), QZ.observe(ZZ.current), window.addEventListener("resize", yZ);
              const rZ = [(0, KZ.p)(vf.f, yZ), (0, KZ.p)(uf.c, yZ)];
              return () => {
                QZ.disconnect(), window.removeEventListener("resize", yZ);
                for (const ZZ of rZ) ZZ();
                null !== GZ && cancelAnimationFrame(GZ), document.documentElement.style.removeProperty(Jf)
              }
            }), [ZZ, fZ])
          }(pZ, QZ), (0, IZ.jsxs)("div", {
            ref: pZ,
            className: yZ()("TouchInventoryKeys", {
              NoAuraBar: 0 === sZ,
              InventoryOpen: QZ
            }),
            children: [(0, IZ.jsx)(Df, {
              touchKey: !0
            }), (0, IZ.jsx)("div", {
              className: yZ()("TouchInventoryKey BagKey", {
                Hidden: !fZ,
                HiddenByDeathScreen: aZ
              }),
              ...Af.e,
              children: (0, IZ.jsx)(Ff, {
                touchKey: !0
              })
            })]
          })
      })),
      Df = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ;
        let {
          touchKey: aZ = !1,
          holdingItem: sZ = !1
        } = ZZ;
        const GZ = (0, DZ.c)(),
          pZ = (0, YZ.h)(),
          rZ = (0, Wf.g)(),
          NZ = aZ && null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.opens) && void 0 !== fZ ? fZ : null;
        return (0, IZ.jsx)("div", {
          className: aZ ? yZ()("TouchInventoryKey ShopKey", {
            Hidden: !GZ || pZ,
            ShopKeyGlow: null !== NZ
          }) : yZ()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !GZ
          }),
          ...aZ ? Af.e : {},
          children: (0, IZ.jsx)(VZ.d, {
            icon: (0, OZ._b)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              sZ || (null !== NZ ? KZ.l.jI(Sf.j, NZ) : GZ && Nf.f.openPage(FZ.s.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.goldDot) && void 0 !== QZ ? QZ : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Yf(ZZ) {
      let {
        player: fZ
      } = ZZ;
      return fZ.some((ZZ => null !== ZZ && OZ.Ic.includes(ZZ.name)))
    }

    function Of(ZZ) {
      ZZ.creative || JZ.j.getItem("LogInInventoryRedDotTutorialComplete") || (Yf(ZZ) ? (KZ.l.jI("RedDotOpenInventoryIcon", !0), KZ.l.jI("TouchTutorialOpenInventoryIcon", !0)) : (KZ.l.jI("RedDotOpenInventoryIcon", !1), KZ.l.jI("TouchTutorialOpenInventoryIcon", !1)))
    }
    const Ff = (0, GZ.memo)((function(ZZ) {
      let {
        touchKey: fZ = !1
      } = ZZ;
      return (0, GZ.useEffect)((() => {
        (0, YZ.c)() || Of(vZ.gameBridge.latest("inventory"))
      }), []), (0, RZ.c)("inventory", (ZZ => {
        (0, YZ.c)() || Of(ZZ)
      })), (0, NZ.i)("appManagerUpdated|menuStack", (ZZ => {
        "inventory" === (0, gf.x)(ZZ) && !(0, YZ.c)() && Yf(vZ.gameBridge.latest("inventory")) && (JZ.j.setItem("LogInInventoryRedDotTutorialComplete", !0), KZ.l.jI("RedDotOpenInventoryIcon", !1), KZ.l.jI("TouchTutorialOpenInventoryIcon", !1))
      })), fZ ? (0, IZ.jsx)(VZ.d, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Nf.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, IZ.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          Nf.f.toggleDialog("inventory")
        },
        children: (0, IZ.jsx)(VZ.d, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: ZZ => {
            Nf.f.toggleDialog("inventory"), ZZ.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Tf = QZ(6285),
      Rf = QZ(1857);
    const mf = (0, Rf.g)((ZZ => ZZ.PadSneakChip));

    function lf(ZZ) {
      const [fZ, QZ, aZ] = function(ZZ) {
        const fZ = parseInt(ZZ.substring(1), 16),
          QZ = (fZ >> 16) / 255,
          aZ = (fZ >> 8 & 255) / 255,
          sZ = (255 & fZ) / 255,
          GZ = Math.max(QZ, aZ, sZ),
          pZ = Math.min(QZ, aZ, sZ),
          yZ = (GZ + pZ) / 2,
          rZ = GZ - pZ;
        if (0 === rZ) return [0, 0, yZ];
        const NZ = rZ / (1 - Math.abs(2 * yZ - 1));
        let gZ;
        gZ = GZ === QZ ? (aZ - sZ) / rZ % 6 : GZ === aZ ? (sZ - QZ) / rZ + 2 : (QZ - aZ) / rZ + 4;
        return [(60 * gZ + 360) % 360, NZ, yZ]
      }(ZZ), sZ = 0 === QZ ? 0 : Math.min(.6, QZ + .03), GZ = aZ > .5 ? -1 : 1, pZ = xf(aZ + .09 * GZ);
      return {
        panel: ZZ,
        slot: wf(fZ, sZ, pZ),
        slotSelected: wf(fZ, sZ, xf(pZ + .2 * GZ)),
        slotUnavailable: wf(fZ, sZ, xf(aZ + -.1 * GZ))
      }
    }

    function xf(ZZ) {
      return Math.min(1, Math.max(0, ZZ))
    }

    function wf(ZZ, fZ, QZ) {
      const aZ = (1 - Math.abs(2 * QZ - 1)) * fZ,
        sZ = aZ * (1 - Math.abs(ZZ / 60 % 2 - 1)),
        GZ = QZ - aZ / 2;
      let pZ;
      return pZ = ZZ < 60 ? [aZ, sZ, 0] : ZZ < 120 ? [sZ, aZ, 0] : ZZ < 180 ? [0, aZ, sZ] : ZZ < 240 ? [0, sZ, aZ] : ZZ < 300 ? [sZ, 0, aZ] : [aZ, 0, sZ], "#" + pZ.map((ZZ => function(ZZ) {
        return Math.round(255 * ZZ).toString(16).padStart(2, "0")
      }(ZZ + GZ))).join("")
    }
    var jf = QZ(4588),
      Bf = QZ(39774),
      ZQ = QZ(39779);

    function fQ() {
      (0, GZ.useEffect)((() => function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          QZ = null,
          aZ = -1 / 0,
          sZ = null;
        const GZ = () => {
          sZ = null;
          const GZ = (0, Bf.i)((0, ZQ.d)());
          GZ !== QZ && (QZ = GZ, aZ = fZ(), ZZ(GZ))
        };
        GZ();
        const pZ = (0, ZQ.k)((() => {
          null === sZ && (sZ = setTimeout(GZ, Math.max(0, aZ + 500 - fZ())))
        }));
        return () => {
          pZ(), null !== sZ && (clearTimeout(sZ), sZ = null)
        }
      }((ZZ => {
        vZ.gameBridge.send("setServerCookie", {
          key: jf.c,
          value: ZZ
        })
      }))), [])
    }
    var QQ = QZ(42815),
      aQ = QZ.n(QQ),
      sQ = QZ(7450),
      GQ = QZ(116),
      pQ = QZ(774),
      yQ = QZ(2126),
      rQ = QZ(2259),
      NQ = QZ(2623),
      gQ = QZ(2919),
      IQ = QZ(6049),
      CQ = QZ(42820),
      KQ = QZ(42858),
      vQ = QZ(1935);

    function uQ(ZZ, fZ) {
      for (let QZ = 0; QZ < ZZ.length; QZ++)
        if (ZZ[QZ].identifier === fZ) return ZZ[QZ];
      return null
    }

    function qQ(ZZ, fZ) {
      return null !== uQ(ZZ, fZ)
    }
    var zQ = QZ(7369),
      hQ = QZ(1593);
    const oQ = ["touchstart", "touchend", "touchcancel"];
    const nQ = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ZZ => {
          this.touchesDown = ZZ.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const ZZ of oQ) window.addEventListener(ZZ, this.countTouches, {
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
          x: ZZ,
          y: fZ,
          viewportTop: QZ,
          viewportLeft: aZ
        } = this.saved, sZ = window.visualViewport;
        if (window.scrollX === ZZ && window.scrollY === fZ && sZ.offsetTop === QZ && sZ.offsetLeft === aZ || window.scrollTo(ZZ, fZ), this.settled) {
          this.saved = null, this.settled = !1;
          for (const ZZ of oQ) window.removeEventListener(ZZ, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    zQ.b.onRelease((() => {
      nQ.keyboardSettled()
    }));
    var JQ = QZ(13411),
      cQ = QZ(13408),
      bQ = QZ(1167);

    function AQ() {
      const {
        t: ZZ
      } = (0, cZ.J)(), [fZ, QZ] = (0, GZ.useState)(!1), [aZ, sZ] = (0, GZ.useState)(0), [pZ, rZ] = (0, GZ.useState)(null), NZ = (0, GZ.useRef)(null), gZ = (0, GZ.useRef)(null), CZ = (0, JQ.r)(), KZ = (0, JQ.n)();
      (0, GZ.useEffect)((() => {
        if (!fZ) return;
        const ZZ = ZZ => {
          var fZ;
          ZZ.target instanceof Node && null !== (fZ = NZ.current) && void 0 !== fZ && fZ.contains(ZZ.target) || QZ(!1)
        };
        return document.addEventListener("pointerdown", ZZ, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", ZZ, {
            capture: !0
          })
        }
      }), [fZ]), (0, GZ.useEffect)((() => {
        const ZZ = aZ - performance.now();
        if (!fZ || ZZ <= 0) return;
        const QZ = setTimeout((() => {
          sZ(0)
        }), ZZ);
        return () => {
          clearTimeout(QZ)
        }
      }), [fZ, aZ]), (0, GZ.useLayoutEffect)((() => {
        var ZZ;
        const QZ = gZ.current,
          aZ = NZ.current;
        if (!fZ || !QZ || !aZ) return void rZ(null);
        const sZ = () => {
          const ZZ = aZ.getBoundingClientRect(),
            fZ = window.innerWidth - 8 - ZZ.left;
          QZ.style.maxWidth = `${fZ>=256?fZ:window.innerWidth-16}px`;
          const sZ = Math.max(8, Math.min(ZZ.left, window.innerWidth - 8 - QZ.offsetWidth));
          rZ({
            above: ZZ.bottom + QZ.offsetHeight + 8 > window.innerHeight && ZZ.top > window.innerHeight - ZZ.bottom,
            shiftPx: sZ - ZZ.left
          })
        };
        sZ();
        const GZ = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sZ);
        null === GZ || void 0 === GZ || GZ.observe(null !== (ZZ = aZ.closest(".Chat")) && void 0 !== ZZ ? ZZ : aZ);
        const pZ = (0, bQ.q)(sZ);
        return () => {
          null === GZ || void 0 === GZ || GZ.disconnect(), pZ()
        }
      }), [fZ]);
      const vZ = aZ > performance.now();
      return (0, IZ.jsxs)("div", {
        ref: NZ,
        className: "QuickChat",
        children: [(0, IZ.jsx)("button", {
          type: "button",
          className: yZ()("QuickChatIconWrapper SmallTextLight", {
            Open: fZ
          }),
          "aria-label": ZZ("touchKeys:quickChat"),
          "aria-expanded": fZ,
          ...(0, vQ.f)((() => {
            QZ(!fZ), sZ(cQ.i.nextClaimMs())
          }), "pointerup"),
          children: (0, IZ.jsx)(iZ.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), fZ && (0, IZ.jsx)("div", {
          ref: gZ,
          className: yZ()("QuickChatMenu", {
            Above: null === pZ || void 0 === pZ ? void 0 : pZ.above
          }),
          style: {
            left: (null === pZ || void 0 === pZ ? void 0 : pZ.shiftPx) || void 0
          },
          role: "menu",
          children: CZ.map(((ZZ, fZ) => (0, IZ.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: yZ()("QuickChatPhrase SmallTextLight", {
              Waiting: vZ
            }),
            "data-replay-mask-text": void 0 !== KZ[cQ.g[fZ]] || void 0,
            "aria-disabled": vZ,
            ...(0, vQ.f)((() => {
              var fZ;
              cQ.i.claim(performance.now()) ? (QZ(!1), null === (fZ = (0, rQ.e)()) || void 0 === fZ || fZ.sendLine(ZZ)) : sZ(cQ.i.nextClaimMs())
            }), "pointerup"),
            children: (0, IZ.jsx)("span", {
              className: "QuickChatPhraseText",
              children: ZZ
            })
          }, cQ.g[fZ])))
        })]
      })
    }
    var WQ = QZ(42852),
      SQ = QZ(4151),
      LQ = QZ(4565),
      eQ = QZ(40020),
      MQ = QZ(92);
    const XQ = "data-at-scroll-origin";
    class dQ {
      constructor(ZZ, fZ) {
        this.list = ZZ, this.held = fZ, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, ZZ.toggleAttribute(XQ, !0)
      }
      scroll() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(ZZ, !1)
      }
      dispose() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null
      }
      readPosition() {
        const {
          scrollTop: ZZ
        } = this.list;
        this.atNewest = ZZ > -1, this.list.toggleAttribute(XQ, 0 === ZZ)
      }
      slide(ZZ, fZ) {
        this.held() || (ZZ && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !fZ : this.atNewest || (this.sliding = !0, this.slidingOn = fZ, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(ZZ) {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1, this.slidingOn && !this.lineDuringSlide || this.slide(ZZ, !0)
      }
    }
    var EQ = QZ(40005);
    const tQ = QZ(42869),
      iQ = ["enter", "t", "/"];

    function HQ() {
      var ZZ, fZ;
      (0, gQ.b)();
      const QZ = null !== (ZZ = null === (fZ = (0, Rf.e)()) || void 0 === fZ ? void 0 : fZ.getBoundButton("keyboardChannel")) && void 0 !== ZZ ? ZZ : null;
      return QZ ? (0, IZ.jsx)(NQ.e, {
        className: "ChatInputChannelGlyph",
        glyph: QZ
      }) : null
    }

    function PQ() {
      const {
        t: ZZ
      } = (0, cZ.J)(), {
        isTouchScreen: fZ,
        isChatFoldedByPostMatch: QZ,
        isUiHiddenByPostMatch: aZ,
        isUiHiddenByCamera: sZ
      } = (0, oZ.p)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), pZ = (0, EQ.d)("experimentalNewHud"), rZ = pZ && fZ && !aZ && !QZ, CZ = (0, Xf.b)(), KZ = fZ && CZ, uZ = (0, xZ.w)(), [zZ, hZ] = (0, GZ.useState)(!1), nZ = (0, GZ.useRef)(zZ), JZ = (0, GZ.useRef)(zZ), bZ = ZZ => {
        JZ.current = ZZ, hZ(ZZ)
      }, AZ = (0, GZ.useRef)(null), WZ = function(ZZ) {
        const [fZ, QZ] = (0, GZ.useState)(!1);
        return (0, GZ.useLayoutEffect)((() => {
          var fZ;
          const aZ = null === (fZ = ZZ.current) || void 0 === fZ ? void 0 : fZ.closest(".InGameUi");
          if (!aZ) return;
          QZ(aZ.hasAttribute(KQ.j));
          const sZ = new MutationObserver((() => {
            (0, MQ.flushSync)((() => {
              QZ(aZ.hasAttribute(KQ.j))
            }))
          }));
          return sZ.observe(aZ, {
            attributes: !0,
            attributeFilter: [KQ.j]
          }), () => {
            sZ.disconnect()
          }
        }), [ZZ]), fZ
      }(AZ), {
        messages: SZ,
        reportedPlayers: eZ,
        channel: MZ
      } = (0, IQ.j)(), XZ = (0, GZ.useRef)(0), dZ = (0, GZ.useRef)(""), EZ = (0, GZ.useRef)(null);
      var tZ;
      tZ = EZ, (0, GZ.useEffect)((() => {
        if (!(0, GQ.isIOS)()) return;
        const ZZ = tZ.current;
        let fZ = null;
        const QZ = QZ => {
            const aZ = QZ.changedTouches[0];
            fZ = "none" === getComputedStyle(ZZ).pointerEvents ? {
              id: aZ.identifier,
              y: aZ.clientY
            } : null
          },
          aZ = QZ => {
            const aZ = fZ,
              sZ = aZ && uQ(QZ.changedTouches, aZ.id);
            sZ && (QZ.preventDefault(), ZZ.scrollBy({
              top: aZ.y - sZ.clientY,
              behavior: "instant"
            }), aZ.y = sZ.clientY)
          };
        return ZZ.addEventListener("touchstart", QZ, {
          passive: !0
        }), ZZ.addEventListener("touchmove", aZ, {
          passive: !1
        }), () => {
          ZZ.removeEventListener("touchstart", QZ), ZZ.removeEventListener("touchmove", aZ)
        }
      }), [tZ]);
      const [HZ, PZ] = (0, GZ.useState)(!1), [UZ, kZ] = (0, GZ.useState)(!1), VZ = (0, GZ.useRef)(HZ), DZ = (0, GZ.useRef)(null), YZ = (0, GZ.useRef)(!1), FZ = (0, GZ.useRef)(null), TZ = (0, GZ.useRef)(null), RZ = (0, GZ.useRef)(null), mZ = (0, GZ.useRef)(null), lZ = (0, GZ.useRef)(ff);
      lZ.current = ff;
      const wZ = (0, qZ.k)();

      function jZ() {
        bZ(!0), mZ.current.style.display = "flex", (0, GQ.isIOS)() && RZ.current.focus()
      }

      function BZ() {
        nZ.current = !1, bZ(!1), RZ.current.blur()
      }

      function Zf(ZZ) {
        VZ.current = ZZ, PZ(ZZ)
      }

      function ff() {
        const ZZ = RZ.current.value;
        RZ.current.value = "", Qf(ZZ)
      }

      function Qf(ZZ) {
        (0, IQ.i)(ZZ), (0, WQ.h)(), XZ.current = 0, Zf(!1)
      }

      function af(ZZ, fZ) {
        0 === XZ.current && (dZ.current = RZ.current.value);
        const QZ = (0, IQ.h)(XZ.current + ZZ, fZ);
        XZ.current = QZ.stepsBack, RZ.current.value = 0 === QZ.stepsBack ? dZ.current : QZ.text, setTimeout((() => {
          RZ.current && RZ.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function sf() {
        var ZZ;
        let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (ZZ = FZ.current) || void 0 === ZZ || ZZ.scroll(fZ)
      }
      return (0, sQ.b)(!0, zZ, "ChatComponent", !0), (0, eQ.b)("ChatOpen", zZ), (0, GZ.useEffect)((() => ((0, WQ.p)(zZ), () => {
          (0, WQ.p)(!1)
        })), [zZ]), (0, SQ.o)(), (0, NZ.i)("appManagerUpdated|menuStack", (() => {
          (0, yQ.s)() && bZ(!1)
        })), (0, GZ.useEffect)((() => {
          RZ.current.addEventListener("blur", (ZZ => {
            if (null === RZ.current) return;
            Array.from(document.querySelectorAll(":hover")).some((ZZ => ZZ.classList.contains("ChatInputChannel") || ZZ.classList.contains("ChatMsgSelectWrapper"))) || ((0, GQ.isMobile)() && nZ.current && "" !== RZ.current.value && lZ.current(), bZ(!1))
          }));
          const ZZ = ZZ => {
            AZ.current.contains(ZZ.target) || (0, rQ.m)(ZZ.target) || bZ(!1)
          };
          document.addEventListener("touchstart", ZZ, {
            capture: !0
          });
          const fZ = ZZ => {
            (0, KQ.k)(ZZ.target) && (nZ.current = !1, bZ(!1))
          };
          document.addEventListener("mousedown", fZ, {
            capture: !0
          });
          const QZ = () => {
              clearTimeout(DZ.current), Zf(!0)
            },
            aZ = () => {
              clearTimeout(DZ.current), DZ.current = setTimeout((() => {
                Zf(!1), sf()
              }), 4e3)
            },
            sZ = ZZ => {
              ZZ.preventDefault()
            },
            GZ = () => {
              (0, GQ.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", sZ, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", sZ, {
                capture: !0
              })), document.pointerLockElement ? (JZ.current && bZ(!1), kZ(!0), YZ.current = !1, VZ.current && Zf(!1), sf()) : kZ(!1)
            },
            pZ = new dQ(EZ.current, (() => VZ.current));
          FZ.current = pZ, EZ.current.addEventListener("scroll", pZ.onScroll, {
            passive: !0
          }), EZ.current.addEventListener("scrollend", pZ.onScrollEnd, {
            passive: !0
          }), EZ.current.addEventListener("pointermove", (ZZ => {
            "touch" === ZZ.pointerType || YZ.current || document.pointerLockElement || (YZ.current = !0, clearTimeout(DZ.current))
          })), EZ.current.addEventListener("pointerleave", (ZZ => {
            "touch" !== ZZ.pointerType && (YZ.current = !1, VZ.current && aZ())
          })), EZ.current.addEventListener("pointerdown", (ZZ => {
            "touch" === ZZ.pointerType || document.pointerLockElement || (YZ.current = !0, QZ())
          })), EZ.current.addEventListener("wheel", (ZZ => {
            document.pointerLockElement || ZZ.deltaY >= 0 && Math.abs(EZ.current.scrollTop) < 1 || (QZ(), YZ.current || (DZ.current = setTimeout((() => {
              Zf(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), EZ.current.addEventListener("touchstart", QZ), EZ.current.addEventListener("touchend", aZ), EZ.current.addEventListener("touchcancel", aZ), document.addEventListener("pointerlockchange", GZ);
          const yZ = ZZ => {
            if (wZ.shown && (nZ.current || ! function(ZZ) {
                if ((0, LZ.isTypingInInput)()) return !0;
                const fZ = document.activeElement;
                return (fZ instanceof HTMLButtonElement || "button" === (null === fZ || void 0 === fZ ? void 0 : fZ.getAttribute("role"))) && ["Enter", " "].includes(ZZ.key)
              }(ZZ)) && !(0, LQ.l)(Nf.f.stack()) && !vZ.gameBridge.latest("connectedGame").replay)
              if (nZ.current || !(0, yQ.s)()) {
                if (nZ.current) {
                  if ("ArrowUp" === ZZ.code || "ArrowDown" === ZZ.code) return af("ArrowUp" === ZZ.code ? 1 : -1, !1), void ZZ.stopPropagation();
                  if ("Tab" === ZZ.code) return IQ.c.selectNextChannel(), ZZ.stopPropagation(), void ZZ.preventDefault();
                  if (ZZ.ctrlKey && UQ.includes(tQ[ZZ.keyCode])) return ZZ.preventDefault(), void ZZ.stopPropagation()
                }
                if ([...iQ, "esc"].includes(aQ()(ZZ)))
                  if ("esc" !== aQ()(ZZ)) {
                    if (!nZ.current || "/" !== aQ()(ZZ)) {
                      if ("t" === aQ()(ZZ)) {
                        if (nZ.current) return void ZZ.stopPropagation();
                        ZZ.preventDefault()
                      }
                      nZ.current && "" !== RZ.current.value && lZ.current(), ZZ.repeat || (nZ.current || "/" === aQ()(ZZ) && (RZ.current.value = "/", ZZ.preventDefault()), bZ(!nZ.current))
                    }
                  } else nZ.current && (bZ(!1), ZZ.stopPropagation());
                else nZ.current && ZZ.stopPropagation()
              } else iQ.includes(aQ()(ZZ)) && !(0, yQ.z)() && (ZZ.preventDefault(), ZZ.stopPropagation(), (0, yQ.d)(ZZ))
          };
          document.addEventListener("keydown", yZ, {
            capture: !0
          });
          const rZ = EZ.current;
          let NZ = !1;
          const gZ = new ResizeObserver((() => {
              NZ && (NZ = !1, sf(!0))
            })),
            IZ = () => {
              NZ = !0, gZ.unobserve(rZ), gZ.observe(rZ)
            };
          TZ.current = IZ;
          const CZ = new MutationObserver(IZ);
          return CZ.observe(rZ, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", yZ, {
              capture: !0
            }), document.removeEventListener("touchstart", ZZ, {
              capture: !0
            }), document.removeEventListener("mousedown", fZ, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", GZ), document.removeEventListener("wheel", sZ, {
              capture: !0
            }), TZ.current = null, pZ.dispose(), FZ.current = null, CZ.disconnect(), gZ.disconnect(), clearTimeout(DZ.current)
          }
        }), []), (0, rQ.u)(RZ, {
          open: () => {
            bZ(!0)
          },
          close: () => {
            BZ()
          },
          submit: () => {
            "" !== RZ.current.value && ff(), BZ()
          },
          stepHistory: () => {
            af(1, !0)
          },
          sendLine: ZZ => {
            Qf(ZZ), BZ()
          },
          selectNextChannel: () => {
            IQ.c.selectNextChannel()
          }
        }), (0, GZ.useEffect)((() => ((0, WQ.s)(jZ), () => {
          (0, WQ.s)(null)
        })), []), (0, GZ.useEffect)((() => {
          var ZZ;
          (nZ.current = zZ, RZ.current) && (zZ ? (XZ.current = 0, RZ.current.focus()) : (RZ.current.blur(), null === (ZZ = TZ.current) || void 0 === ZZ || ZZ.call(TZ)))
        }), [zZ]),
        function(ZZ, fZ) {
          (0, GZ.useLayoutEffect)((() => {
            if (!fZ) return;
            zQ.b.hold(), nQ.keyboardUp();
            const QZ = ZZ.current.closest(".InGameHeaderAndChat"),
              aZ = (0, hQ.d)((ZZ => {
                let {
                  top: fZ,
                  height: aZ
                } = ZZ;
                QZ.style.setProperty("--keyboard-top", `${fZ+aZ}px`)
              }));
            return () => {
              aZ(), QZ.style.removeProperty("--keyboard-top"), zQ.b.release(), nQ.keyboardDown()
            }
          }), [ZZ, fZ])
        }(AZ, zZ && fZ), (0, IZ.jsx)(IZ.Fragment, {
          children: (0, IZ.jsxs)("div", {
            ref: AZ,
            className: yZ()("Chat", {
              Chatting: zZ,
              UnderTouchInventory: KZ,
              LinesWait: KZ && !zZ,
              ClosedOverPostMatch: aZ && !zZ,
              MinTouchText: pZ && fZ
            }),
            "data-camera-keeper": zZ && (sZ || WZ) ? "" : void 0,
            children: [(0, IZ.jsx)("div", {
              ref: EZ,
              className: yZ()("ChatMessages", {
                HideScrollbar: !HZ && !zZ,
                NoScrolling: !(0, GQ.isMobile)() && UZ,
                LinesLimited: pZ && fZ && !zZ
              }),
              children: (0, IZ.jsx)(CQ.d, {
                messages: SZ,
                reportedPlayers: eZ,
                linesLimited: pZ && fZ
              })
            }), (fZ || QZ) && !rZ && !zZ && !KZ && (0, IZ.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, IZ.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": ZZ("general:chat"),
                ...(0, vQ.f)(jZ, "pointerup"),
                children: (0, IZ.jsx)(iZ.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), fZ && !pZ && (0, IZ.jsx)(AQ, {})]
            }), (0, IZ.jsxs)("div", {
              ref: mZ,
              className: "ChatInputWrapper",
              style: {
                display: "" + (zZ ? "flex" : "none")
              },
              children: [MZ && (0, IZ.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: MZ.elementBgColor
                },
                onClick: ZZ => {
                  IQ.c.selectNextChannel(), RZ.current.focus()
                },
                children: (0, IZ.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, IZ.jsx)(gZ.c, {
                    text: MZ.elementContent
                  })
                })
              }), MZ && uZ && (0, IZ.jsx)(HQ, {}), (0, IZ.jsx)("input", {
                className: "ChatInput",
                maxLength: OZ.Jc,
                ref: RZ,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": ZZ("general:chat"),
                placeholder: MZ ? `${MZ.channelName} Chat${"touchOnly"===(0,pQ.c)()||uZ?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const UQ = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var kQ = QZ(4543),
      VQ = QZ(4548),
      DQ = QZ(42878),
      YQ = QZ(8169);
    const OQ = "AtFloatingSpot",
      FQ = "--floating-stick-size";

    function TQ(ZZ, fZ, QZ, aZ) {
      ZZ.style.display = "";
      const sZ = ZZ.offsetWidth,
        GZ = ZZ.offsetHeight,
        pZ = Math.min(Math.max((fZ.left + fZ.right) / 2 - sZ / 2, 8), window.innerWidth - 8 - sZ);
      let yZ = fZ.top - QZ - GZ;
      const rZ = [...aZ].sort(((ZZ, fZ) => fZ.top - ZZ.top));
      for (const NZ of rZ) pZ < NZ.right && pZ + sZ > NZ.left && yZ < NZ.bottom && yZ + GZ > NZ.top && (yZ = NZ.top - 8 - GZ);
      return yZ < 8 ? (ZZ.style.display = "none", null) : (ZZ.style.transform = `translate(${pZ-fZ.left}px, ${yZ-fZ.top}px)`, {
        left: pZ,
        top: yZ,
        right: pZ + sZ,
        bottom: yZ + GZ
      })
    }

    function RQ(ZZ) {
      const fZ = [];
      for (const QZ of document.querySelectorAll(ZZ)) {
        const ZZ = QZ.getBoundingClientRect();
        ZZ.width > 0 && "visible" === getComputedStyle(QZ).visibility && fZ.push(ZZ)
      }
      return fZ
    }

    function mQ(ZZ, fZ) {
      return ZZ.clientX >= fZ.left - 8 && ZZ.clientX <= fZ.right + 8 && ZZ.clientY >= fZ.top - 8 && ZZ.clientY <= fZ.bottom + 8
    }
    var lQ = QZ(13541);
    const xQ = 1e3;
    class wQ {
      constructor(ZZ) {
        this.deps = ZZ, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(ZZ) {
        ZZ && "armed" === this.phase ? this.setPhase("ready") : ZZ || "ready" !== this.phase || this.setPhase("armed")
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
      hold(ZZ, fZ) {
        this.suspended || (this.offered ? fZ || this.setPhase("idle") : ZZ && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), xQ)) : ZZ || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(ZZ) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const fZ = this.phase;
        this.phase = ZZ, this.deps.onPhase(ZZ, fZ)
      }
    }
    const jQ = 25 * Math.PI / 180,
      BQ = 45 * Math.PI / 180;
    class Za extends wQ {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(ZZ, fZ, QZ) {
        this.speed = QZ;
        const aZ = Math.hypot(ZZ, fZ),
          sZ = aZ > 0 ? Math.acos(Math.min(1, -fZ / aZ)) : Math.PI;
        this.hold(aZ >= .8 && sZ <= jQ, aZ >= .5 && sZ <= BQ)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var fa = QZ(4645);

    function Qa(ZZ) {
      return ZZ.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const aa = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        className: QZ
      } = ZZ;
      const aZ = "round" === (0, fa.tb)().hudShape;
      return (0, IZ.jsx)("svg", {
        className: QZ,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, IZ.jsx)("rect", {
          ref: fZ,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: aZ ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var sa = QZ(1608);

    function Ga(ZZ, fZ) {
      const QZ = (0, GZ.useRef)(fZ);
      QZ.current = fZ;
      const aZ = (0, GZ.useRef)(ZZ);
      aZ.current = ZZ, (0, GZ.useEffect)((() => {
        if (!ZZ) return;
        const fZ = ZZ => {
            QZ.current(ZZ)
          },
          aZ = () => {
            "hidden" === document.visibilityState && fZ({
              cause: "hidden"
            })
          },
          sZ = () => {
            fZ({
              cause: "blur"
            })
          };
        let GZ = window.innerWidth;
        const pZ = () => {
            const ZZ = window.innerWidth !== GZ;
            GZ = window.innerWidth, fZ({
              cause: "resize",
              widthChanged: ZZ
            })
          },
          yZ = (0, sa.o)((ZZ => {
            let {
              keepsMovement: QZ
            } = ZZ;
            fZ({
              cause: "unlock",
              keepsMovement: QZ
            })
          }));
        return document.addEventListener("visibilitychange", aZ), window.addEventListener("blur", sZ), window.addEventListener("resize", pZ), () => {
          yZ(), document.removeEventListener("visibilitychange", aZ), window.removeEventListener("blur", sZ), window.removeEventListener("resize", pZ)
        }
      }), [ZZ]), (0, RZ.c)("localPlayerAliveSet", (() => {
        aZ.current && QZ.current({
          cause: "aliveSet"
        })
      }))
    }

    function pa(ZZ, fZ) {
      const QZ = (0, GZ.useRef)(null),
        aZ = (0, GZ.useRef)(fZ);
      return aZ.current = fZ, (0, GZ.useEffect)((() => {
        if (!ZZ) return;
        const {
          create: fZ,
          elementRef: sZ,
          ringRef: GZ,
          classPrefix: pZ
        } = aZ.current, yZ = {
          charging: `${pZ}Charging`,
          armed: `${pZ}Armed`,
          ready: `${pZ}Ready`,
          locked: `${pZ}Locked`
        };
        let rZ = null;
        const NZ = fZ({
          onPhase: (ZZ, fZ) => {
            const QZ = sZ.current;
            if (null !== QZ) {
              for (const [fZ, aZ] of Object.entries(yZ)) QZ.classList.toggle(aZ, fZ === ZZ);
              if ("charging" === ZZ) rZ = Qa(GZ.current);
              else if ("idle" === ZZ) {
                var pZ;
                null === (pZ = rZ) || void 0 === pZ || pZ.cancel(), rZ = null
              }
              var NZ, gZ;
              if ("armed" === ZZ && "charging" === fZ && aZ.current.onArmed(), "ready" === ZZ && lQ.f.play("lockReady"), "locked" === ZZ) lQ.f.play("lockLocked"), null === (NZ = (gZ = aZ.current).onLocked) || void 0 === NZ || NZ.call(gZ);
              "locked" === fZ && aZ.current.onUnlocked()
            }
          }
        });
        return QZ.current = NZ, () => {
          NZ.cancel(), QZ.current = null
        }
      }), [ZZ]), Ga(ZZ, (ZZ => {
        const fZ = QZ.current;
        if (null === fZ) return;
        const {
          keptBehindMovementPanels: sZ,
          resizeEnds: GZ
        } = aZ.current;
        "unlock" === ZZ.cause && ZZ.keepsMovement && sZ || "resize" === ZZ.cause && !(GZ && ZZ.widthChanged) ? fZ.suspendArming() : fZ.suspend()
      })), QZ
    }
    const ya = "data-joystick-tap";

    function ra(ZZ) {
      var fZ, QZ;
      const aZ = null === (fZ = (QZ = ZZ).closest) || void 0 === fZ ? void 0 : fZ.call(QZ, `[${ya}]`);
      return aZ instanceof HTMLElement ? aZ : null
    }
    class Na {
      constructor() {
        this.tap = null
      }
      get landed() {
        const ZZ = this.tap;
        return ZZ && {
          identifier: ZZ.id,
          clientX: ZZ.x,
          clientY: ZZ.y
        }
      }
      land(ZZ, fZ) {
        null === this.tap && (this.tap = {
          key: ZZ,
          id: fZ.identifier,
          x: fZ.clientX,
          y: fZ.clientY
        }, (0, Af.h)(ZZ, !0))
      }
      slidFrom(ZZ) {
        const fZ = this.tap,
          QZ = fZ ? ZZ.find((ZZ => ZZ.identifier === fZ.id)) : void 0;
        if (!QZ || Math.hypot(QZ.clientX - fZ.x, QZ.clientY - fZ.y) <= 12) return null;
        const aZ = this.landed;
        return this.end(!1), aZ
      }
      end(ZZ) {
        const fZ = this.tap;
        fZ && (this.tap = null, (0, Af.h)(fZ.key, !1), ZZ && fZ.key.click())
      }
    }
    var ga = QZ(4713);

    function Ia(ZZ, fZ, QZ) {
      const aZ = function(ZZ, fZ, QZ) {
        const aZ = QZ.map((QZ => ({
            left: Math.max(0, QZ.left),
            top: Math.max(0, QZ.top),
            right: Math.min(ZZ, QZ.right),
            bottom: Math.min(fZ, QZ.bottom)
          }))).filter((ZZ => ZZ.right > ZZ.left && ZZ.bottom > ZZ.top)),
          sZ = [...new Set([0, fZ, ...aZ.flatMap((ZZ => [ZZ.top, ZZ.bottom]))])].sort(((ZZ, fZ) => ZZ - fZ)),
          GZ = [];
        for (let pZ = 0; pZ < sZ.length - 1; pZ++) {
          const fZ = sZ[pZ],
            QZ = sZ[pZ + 1],
            yZ = aZ.filter((ZZ => ZZ.top <= fZ && ZZ.bottom >= QZ)).map((ZZ => [ZZ.left, ZZ.right])).sort(((ZZ, fZ) => ZZ[0] - fZ[0]));
          let rZ = 0;
          for (const [ZZ, aZ] of yZ) ZZ > rZ && GZ.push({
            left: rZ,
            top: fZ,
            right: ZZ,
            bottom: QZ
          }), rZ = Math.max(rZ, aZ);
          rZ < ZZ && GZ.push({
            left: rZ,
            top: fZ,
            right: ZZ,
            bottom: QZ
          })
        }
        return GZ
      }(ZZ, fZ, QZ);
      if (0 === aZ.length) return 'path("M0 0Z")';
      if (1 === aZ.length && 0 === aZ[0].left && 0 === aZ[0].top && aZ[0].right === ZZ && aZ[0].bottom === fZ) return "";
      const sZ = ZZ => Math.round(10 * ZZ) / 10;
      return `path("${aZ.map((ZZ=>`M${sZ(ZZ.left)} ${sZ(ZZ.top)}H${sZ(ZZ.right)}V${sZ(ZZ.bottom)}H${sZ(ZZ.left)}Z`)).join("")}")`
    }

    function Ca(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const sZ = [],
        GZ = 2 * QZ / aZ;
      for (let pZ = 0; pZ < aZ; pZ++) {
        const aZ = fZ - QZ + pZ * GZ,
          yZ = aZ + GZ,
          rZ = Math.min(Math.max(fZ, aZ), yZ) - fZ,
          NZ = Math.sqrt(Math.max(0, QZ * QZ - rZ * rZ));
        sZ.push({
          left: ZZ - NZ,
          top: aZ,
          right: ZZ + NZ,
          bottom: yZ
        })
      }
      return sZ
    }
    var Ka = QZ(8191);

    function va(ZZ) {
      const fZ = ZZ.getBoundingClientRect(),
        QZ = {
          left: fZ.left,
          top: fZ.top,
          right: fZ.right,
          bottom: fZ.bottom
        },
        aZ = (0, DQ.j)(ZZ);
      if (aZ.whole) return [QZ];
      const sZ = function(ZZ) {
          const fZ = ZZ.right - ZZ.left,
            QZ = ZZ.bottom - ZZ.top,
            aZ = Math.min(fZ, QZ) / 2,
            sZ = (ZZ.left + ZZ.right) / 2,
            GZ = (ZZ.top + ZZ.bottom) / 2;
          return fZ >= QZ ? [{
            left: ZZ.left + aZ,
            top: ZZ.top,
            right: ZZ.right - aZ,
            bottom: ZZ.bottom
          }, ...Ca(ZZ.left + aZ, GZ, aZ), ...Ca(ZZ.right - aZ, GZ, aZ)] : [{
            left: ZZ.left,
            top: ZZ.top + aZ,
            right: ZZ.right,
            bottom: ZZ.bottom - aZ
          }, ...Ca(sZ, ZZ.top + aZ, aZ), ...Ca(sZ, ZZ.bottom - aZ, aZ)]
        }(QZ),
        GZ = aZ.keyBox;
      if (GZ) {
        const ZZ = (QZ.left + QZ.right) / 2,
          fZ = (QZ.top + QZ.bottom) / 2;
        sZ.push({
          left: ZZ - GZ.width / 2,
          top: fZ - GZ.height / 2,
          right: ZZ + GZ.width / 2,
          bottom: fZ + GZ.height / 2
        })
      }
      return sZ
    }

    function ua(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      return 0 === fZ.width && 0 === fZ.height || "visible" !== getComputedStyle(ZZ).visibility ? [] : [(0, Ka.o)(fZ, 44)]
    }

    function qa(ZZ, fZ) {
      (0, GZ.useEffect)((() => {
        const QZ = ZZ.current;
        if (!fZ || !QZ) return;
        const aZ = () => {
          const ZZ = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            fZ = ZZ.find((ZZ => ZZ.classList.contains("TouchInteractHit")));
          fZ !== sZ && (sZ && GZ.unobserve(sZ), sZ = fZ, fZ && GZ.observe(fZ));
          const aZ = Array.from(document.querySelectorAll(vf.d)),
            pZ = [...ZZ.flatMap((ZZ => va(ZZ))), ...aZ.flatMap(ua)],
            yZ = function(ZZ, fZ) {
              const QZ = fZ.map((fZ => ({
                left: fZ.left - ZZ.left,
                top: fZ.top - ZZ.top,
                right: fZ.right - ZZ.left,
                bottom: fZ.bottom - ZZ.top
              })));
              return Ia(Math.ceil(ZZ.width), Math.ceil(ZZ.height), QZ)
            }(QZ.getBoundingClientRect(), pZ);
          QZ.style.clipPath !== yZ && (QZ.style.clipPath = yZ)
        };
        let sZ;
        const GZ = new ResizeObserver((() => {
          aZ()
        }));
        aZ(), GZ.observe(QZ);
        const pZ = QZ.closest(".InGameUi"),
          yZ = new MutationObserver(aZ);
        pZ && yZ.observe(pZ, {
          attributes: !0,
          attributeFilter: ["class", KQ.j]
        });
        const rZ = [(0, KZ.p)(uf.c, aZ), (0, KZ.p)(vf.w, aZ), (0, KZ.p)(vf.f, aZ)];
        return () => {
          GZ.disconnect(), yZ.disconnect();
          for (const ZZ of rZ) ZZ();
          QZ.style.clipPath = ""
        }
      }), [ZZ, fZ])
    }
    var za = QZ(7345);

    function ha(ZZ) {
      let {
        onMove: fZ,
        mode: QZ,
        speedCurve: aZ,
        autorun: sZ = !1,
        keys: pZ
      } = ZZ;
      const yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null),
        NZ = (0, GZ.useRef)(null),
        gZ = (0, GZ.useRef)(null),
        CZ = (0, GZ.useRef)(null),
        uZ = (0, GZ.useRef)(null),
        qZ = (0, GZ.useRef)(null),
        zZ = (0, GZ.useRef)(new Na).current,
        hZ = (0, GZ.useRef)(null),
        nZ = (0, GZ.useRef)(null),
        JZ = (0, GZ.useRef)(null),
        bZ = (0, GZ.useRef)(!1),
        AZ = (0, GZ.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: WZ
        } = (0, cZ.J)(),
        SZ = (0, za.w)(QZ),
        LZ = (0, oZ.p)(["notchSize"]).notchSize,
        eZ = LZ.left,
        MZ = (0, GZ.useRef)(16),
        XZ = (0, ga.c)(),
        [dZ, EZ, tZ] = "pinned" === QZ ? (0, fa.p)("joystick") : (0, fa.H)(XZ.hudElements, "joystick"),
        HZ = "pinned" === QZ ? null : XZ.hudSafe,
        PZ = Math.max(za.q, za.s * tZ);
      qa(rZ, "pinned" !== QZ);
      const UZ = function(ZZ, fZ, QZ, aZ, sZ) {
        const pZ = (0, GZ.useRef)(null),
          yZ = () => {
            clearInterval(pZ.current), pZ.current = null
          },
          rZ = pa(ZZ, {
            create: ZZ => new Za(ZZ),
            elementRef: fZ,
            ringRef: QZ,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: sZ,
            onLocked: () => {
              pZ.current = setInterval((() => {
                vZ.gameBridge.lookup("dropAhead", null) && (lQ.f.play("autorunLedgeStop"), rZ.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              yZ(), aZ()
            }
          });
        return (0, GZ.useEffect)((() => yZ), []), rZ
      }(sZ, NZ, hZ, (() => {
        mZ(), RZ()
      }), (() => {
        kZ(), null === JZ.current && UZ.current.suspend()
      }));

      function kZ() {
        const ZZ = NZ.current.getBoundingClientRect();
        JZ.current = TQ(nZ.current, ZZ, 80, RQ(`.TouchInventoryKey, .TouchSprintKey, ${vf.d}`)), bZ.current = null !== JZ.current && mQ(AZ.current, JZ.current)
      }

      function VZ() {
        const {
          innerWidth: ZZ,
          innerHeight: fZ
        } = window, QZ = (0, vf.L)(HZ, ZZ, fZ, (0, vf.U)(LZ, ZZ, fZ), MZ.current);
        return {
          left: QZ[3],
          bottom: QZ[2]
        }
      }

      function DZ() {
        const {
          innerWidth: ZZ,
          innerHeight: fZ
        } = window, QZ = VZ(), aZ = eZ * ZZ / 100 + QZ.left, sZ = yZ.current.offsetHeight || fZ, GZ = ((0, nf.i)(ZZ, fZ) ? za.i : za.e) + QZ.bottom;
        return {
          x: Math.min(ZZ - PZ, Math.max(PZ, aZ + za.m + dZ * ZZ)),
          y: Math.min(sZ - PZ, Math.max(PZ, sZ - GZ + EZ * sZ))
        }
      }

      function YZ(ZZ) {
        NZ.current.style.transform = `translate(${ZZ.x-PZ}px, ${ZZ.y-PZ}px)`
      }

      function OZ(ZZ) {
        const fZ = NZ.current;
        fZ.classList.add("Resting"), fZ.classList.remove("AutorunHome"), fZ.classList.toggle("Returning", ZZ), fZ.style.display = "fixed_hidden" === QZ ? "none" : "block", YZ(DZ())
      }

      function FZ() {
        var ZZ;
        if (null !== (ZZ = UZ.current) && void 0 !== ZZ && ZZ.locked) {
          const ZZ = NZ.current;
          ZZ.classList.remove("Resting", "Returning"), ZZ.classList.add("AutorunHome"), ZZ.style.display = "block", YZ(DZ())
        } else OZ(!1)
      }
      const TZ = (0, GZ.useRef)({
        rehomeFixed: FZ,
        release: lZ
      });

      function RZ() {
        SZ ? OZ("fixed_shown" === QZ) : "floating" === QZ && (NZ.current.style.display = "none"), fZ({
          x: 0,
          y: 0
        })
      }

      function mZ() {
        uZ.current = null, qZ.current = null, CZ.current = null, NZ.current.classList.remove("Held"), gZ.current.style.transform = "translate(-50%, -50%)"
      }

      function lZ(ZZ) {
        mZ();
        const QZ = UZ.current;
        ZZ && null !== QZ && void 0 !== QZ && QZ.lift() ? fZ({
          x: 0,
          y: -QZ.lockedSpeed
        }) : (null === QZ || void 0 === QZ || QZ.cancel(), RZ())
      }

      function xZ(ZZ) {
        var fZ;
        if (uZ.current = ZZ.identifier, qZ.current = {
            identifier: ZZ.identifier,
            clientX: ZZ.clientX,
            clientY: ZZ.clientY
          }, null === (fZ = UZ.current) || void 0 === fZ || fZ.startTouch(), NZ.current.classList.add("Held"), NZ.current.classList.remove(OQ), "pinned" === QZ) {
          const ZZ = NZ.current.getBoundingClientRect();
          CZ.current = {
            x: ZZ.left + ZZ.width / 2,
            y: ZZ.top + ZZ.height / 2
          }
        } else {
          CZ.current = {
            x: ZZ.clientX,
            y: ZZ.clientY
          }, NZ.current.classList.remove("Resting", "Returning", "AutorunHome"), NZ.current.style.display = "block";
          const fZ = yZ.current.getBoundingClientRect();
          YZ({
            x: ZZ.clientX - fZ.left,
            y: ZZ.clientY - fZ.top
          }), sZ && (AZ.current = {
            clientX: ZZ.clientX,
            clientY: ZZ.clientY
          }, kZ())
        }
      }

      function wZ(ZZ) {
        const QZ = zZ.slidFrom(Array.from(ZZ.touches));
        QZ && null === uZ.current && xZ(QZ);
        const sZ = Array.from(ZZ.touches).find((ZZ => ZZ.identifier === uZ.current));
        if (null === CZ.current || null === uZ.current || (0, If.I)(sZ)) return;
        const GZ = UZ.current,
          pZ = sZ.clientX - CZ.current.x,
          yZ = sZ.clientY - CZ.current.y,
          rZ = Math.hypot(pZ, yZ),
          NZ = rZ > 0 ? Math.min(1, PZ / rZ) : 0,
          IZ = pZ * NZ,
          KZ = yZ * NZ,
          vZ = Math.hypot(IZ, KZ) / PZ,
          qZ = aZ && vZ > 0 ? aZ(vZ) / vZ : 1;
        gZ.current.style.transform = `translate(calc(-50% + ${IZ}px), calc(-50% + ${KZ}px))`;
        const hZ = IZ / PZ,
          oZ = KZ / PZ;
        if (fZ({
            x: hZ * qZ,
            y: oZ * qZ
          }), null !== GZ && null !== JZ.current) {
          GZ.move(hZ, oZ, vZ * qZ), AZ.current = {
            clientX: sZ.clientX,
            clientY: sZ.clientY
          };
          const ZZ = bZ.current;
          bZ.current = mQ(sZ, JZ.current), bZ.current !== ZZ && GZ.target(bZ.current)
        }
      }
      return TZ.current = {
          rehomeFixed: FZ,
          release: lZ
        }, (0, GZ.useLayoutEffect)((() => {
          if (!SZ) return;
          const ZZ = () => {
            MZ.current = (0, vf.Z)(document)
          };
          ZZ(), null === uZ.current && TZ.current.rehomeFixed();
          const fZ = () => {
              ZZ(), null === uZ.current && TZ.current.rehomeFixed()
            },
            QZ = new ResizeObserver(fZ);
          QZ.observe(yZ.current);
          const aZ = (0, KZ.p)(vf.f, fZ),
            sZ = NZ.current;
          return () => {
            QZ.disconnect(), aZ(), sZ.classList.remove("Resting", "Returning", "AutorunHome"), null === uZ.current && (sZ.style.display = "", sZ.style.transform = "")
          }
        }), [SZ, QZ, LZ, dZ, EZ, PZ, HZ]),
        function(ZZ, fZ, QZ) {
          (0, GZ.useLayoutEffect)((() => {
            const aZ = ZZ.current;
            if (aZ.classList.toggle(OQ, "floating" === fZ && "" === aZ.style.display), "floating" !== fZ) return;
            const sZ = document.documentElement.style;
            return sZ.setProperty(FQ, 2 * QZ + "px"), () => {
              sZ.removeProperty(FQ)
            }
          }), [ZZ, fZ, QZ])
        }(NZ, QZ, PZ), (0, GZ.useEffect)((() => {
          const ZZ = (ZZ, fZ) => {
              if (null === fZ) return null;
              const QZ = uQ(ZZ.changedTouches, fZ.identifier),
                aZ = "touchstart" === ZZ.type && null !== QZ && (QZ.clientX !== fZ.clientX || QZ.clientY !== fZ.clientY);
              return qQ(ZZ.touches, fZ.identifier) && !aZ ? null : {
                lifted: "touchend" === ZZ.type && null !== QZ
              }
            },
            fZ = fZ => {
              const QZ = ZZ(fZ, qZ.current);
              QZ && TZ.current.release(QZ.lifted);
              const aZ = ZZ(fZ, zZ.landed);
              aZ && zZ.end(aZ.lifted)
            },
            QZ = () => {
              null !== uZ.current && TZ.current.release(!1), zZ.end(!1)
            },
            aZ = () => {
              "hidden" === document.visibilityState && QZ()
            };
          document.addEventListener("touchstart", fZ, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", fZ, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", fZ, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", fZ, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", QZ), document.addEventListener("visibilitychange", aZ);
          const sZ = (0, sa.o)((ZZ => {
            let {
              keepsMovement: fZ
            } = ZZ;
            fZ || QZ()
          }));
          return () => {
            sZ(), document.removeEventListener("touchstart", fZ, {
              capture: !0
            }), document.removeEventListener("touchmove", fZ, {
              capture: !0
            }), document.removeEventListener("touchend", fZ, {
              capture: !0
            }), document.removeEventListener("touchcancel", fZ, {
              capture: !0
            }), window.removeEventListener("blur", QZ), document.removeEventListener("visibilitychange", aZ)
          }
        }), []), (0, GZ.useEffect)((() => {
          const ZZ = yZ.current,
            fZ = ZZ => {
              ZZ.preventDefault()
            };
          return ZZ.addEventListener("touchstart", fZ, {
            passive: !1
          }), () => {
            ZZ.removeEventListener("touchstart", fZ)
          }
        }), []), (0, IZ.jsxs)("div", {
          ref: yZ,
          className: "JoystickZone",
          style: SZ && (dZ > 0 || tZ > 1 || VZ().left > 0) ? {
            width: `max(35vw, calc(${eZ+100*dZ}vw + ${VZ().left+za.m+PZ+24}px))`
          } : void 0,
          onTouchStart: function(ZZ) {
            const fZ = Array.from(ZZ.changedTouches).filter((ZZ => {
              var fZ;
              return null === (fZ = yZ.current) || void 0 === fZ ? void 0 : fZ.contains(ZZ.target)
            }));
            for (const aZ of fZ) {
              const ZZ = ra(aZ.target);
              ZZ && zZ.land(ZZ, aZ)
            }
            const QZ = fZ.find((ZZ => null === ra(ZZ.target)));
            QZ && null === uZ.current && (xZ(QZ), wZ(ZZ))
          },
          onTouchMove: wZ,
          children: [(0, IZ.jsx)("div", {
            ref: rZ,
            className: "JoystickTouchLayer"
          }), (0, IZ.jsxs)("div", {
            ref: NZ,
            className: "Joystick",
            style: {
              width: 2 * PZ + "px",
              height: 2 * PZ + "px",
              transform: "pinned" === QZ ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, IZ.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * PZ + "px",
                height: 2 * PZ + "px"
              }
            }), sZ && (0, IZ.jsxs)(IZ.Fragment, {
              children: [(0, IZ.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, IZ.jsx)("circle", {
                  ref: hZ,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, IZ.jsxs)("div", {
                ref: nZ,
                className: "AutorunTarget",
                children: [(0, IZ.jsx)(iZ.d, {
                  name: "lock"
                }), WZ("settingsMenu:autoRun")]
              })]
            }), (0, IZ.jsx)("div", {
              ref: gZ,
              className: "JoystickKnob",
              style: {
                width: `${PZ}px`,
                height: `${PZ}px`
              }
            })]
          }), pZ]
        })
    }
    const oa = .35,
      na = .22;

    function Ja(ZZ) {
      if (ZZ < .1) return 0;
      if (ZZ < oa) {
        const fZ = (ZZ - .1) / (oa - .1);
        return .06 + .16 * fZ * fZ
      }
      return ZZ < .85 ? na + .78 * (ZZ - oa) / .5 : 1
    }
    var ca = QZ(42885);
    class ba extends wQ {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(ZZ, fZ) {
        this.start = {
          x: ZZ,
          y: fZ
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(ZZ, fZ, QZ) {
        const aZ = Math.hypot(ZZ - this.start.x, fZ - this.start.y) <= 12;
        this.moved ||= !aZ;
        const sZ = null !== QZ && fZ < this.start.y - 12 && mQ({
          clientX: ZZ,
          clientY: fZ
        }, QZ);
        this.hold(!this.moved, aZ || sZ)
      }
    }
    var Aa = QZ(42893);

    function Wa(ZZ, fZ) {
      return null === fZ ? null : uQ(ZZ.nativeEvent.changedTouches, fZ.id)
    }

    function Sa(ZZ) {
      let {
        lockable: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), aZ = (0, GZ.useRef)(!1);
      (0, ca.m)(kQ.y.Jump, aZ);
      const sZ = (0, GZ.useRef)(null),
        pZ = (0, GZ.useRef)(null),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null),
        NZ = (0, GZ.useRef)(null),
        gZ = (0, GZ.useRef)(null),
        CZ = (0, GZ.useRef)(!1),
        KZ = (ZZ, fZ) => {
          aZ.current = ZZ, (0, VQ.t)(kQ.y.Jump, ZZ, fZ)
        },
        vZ = function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          aZ.current && (sZ.current && (0, Af.h)(sZ.current, !1), KZ(!1, ZZ))
        },
        uZ = pa(fZ, {
          create: ZZ => new ba(ZZ),
          elementRef: sZ,
          ringRef: pZ,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const ZZ = sZ.current.getBoundingClientRect(),
              fZ = yZ.current.parentElement,
              QZ = fZ.getBoundingClientRect(),
              aZ = {
                left: QZ.left + fZ.clientLeft,
                top: QZ.top + fZ.clientTop,
                right: QZ.right - fZ.clientLeft,
                bottom: QZ.bottom - fZ.clientTop
              };
            if (NZ.current = TQ(yZ.current, aZ, 16, RQ(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${vf.d}`)), null === NZ.current) return void uZ.current.suspend();
            const GZ = NZ.current;
            gZ.current = {
              left: Math.min(ZZ.left, GZ.left),
              top: GZ.top,
              right: Math.max(ZZ.right, GZ.right),
              bottom: ZZ.bottom
            }, CZ.current = null !== rZ.current && mQ({
              clientX: rZ.current.x,
              clientY: rZ.current.y
            }, GZ)
          },
          onUnlocked: () => {
            null === rZ.current && vZ()
          }
        }),
        qZ = ZZ => {
          var fZ;
          rZ.current = null, null === (fZ = uZ.current) || void 0 === fZ || fZ.cancel(), vZ(ZZ)
        },
        zZ = (0, Aa.d)((() => {
          qZ()
        })),
        hZ = ZZ => {
          const fZ = rZ.current;
          var QZ;
          return null === fZ ? null !== (QZ = uZ.current) && void 0 !== QZ && QZ.locked ? null : "lifted" : Wa(ZZ, fZ) ? "lifted" : qQ(ZZ.nativeEvent.touches, fZ.id) ? null : "dropped"
        };
      return (0, IZ.jsxs)(ca.c, {
        ref: sZ,
        slot: ca.e.Jump,
        className: "JumpKey",
        onTouchStart: ZZ => {
          zZ.onTouchStart(ZZ), (0, Af.h)(ZZ.currentTarget, !0), null === rZ.current || qQ(ZZ.nativeEvent.touches, rZ.current.id) || qZ();
          const fZ = ZZ.changedTouches[0];
          var QZ;
          null === rZ.current && fZ && (rZ.current = {
            id: fZ.identifier,
            x: fZ.clientX,
            y: fZ.clientY
          }, null === (QZ = uZ.current) || void 0 === QZ || QZ.press(fZ.clientX, fZ.clientY));
          aZ.current || KZ(!0, ZZ.nativeEvent)
        },
        onTouchMove: ZZ => {
          const fZ = rZ.current,
            QZ = Wa(ZZ, fZ);
          if (!QZ) return;
          const aZ = uZ.current;
          if (null === aZ || void 0 === aZ || aZ.move(QZ.clientX, QZ.clientY, gZ.current), null !== aZ && void 0 !== aZ && aZ.offered) {
            const ZZ = mQ(QZ, NZ.current);
            ZZ !== CZ.current && (CZ.current = ZZ, aZ.target(ZZ))
          }
          fZ.x = QZ.clientX, fZ.y = QZ.clientY
        },
        onTouchEnd: ZZ => {
          var fZ;
          zZ.onTouchEnd(ZZ);
          const QZ = hZ(ZZ);
          null !== QZ && ("dropped" !== QZ ? (rZ.current = null, null !== (fZ = uZ.current) && void 0 !== fZ && fZ.lift() ? (0, Af.h)(ZZ.currentTarget, !1) : vZ(ZZ.nativeEvent)) : qZ(ZZ.nativeEvent))
        },
        onTouchCancel: ZZ => {
          zZ.onTouchCancel(ZZ), null !== hZ(ZZ) && qZ(ZZ.nativeEvent)
        },
        children: [(0, IZ.jsx)(iZ.d, {
          name: "arrow-up-from-line"
        }), fZ && (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, IZ.jsx)(iZ.d, {
              name: "lock"
            })
          }), (0, IZ.jsx)(aa, {
            ref: pZ,
            className: "JumpLockRing"
          }), (0, IZ.jsxs)("div", {
            ref: yZ,
            className: "JumpLockTarget",
            children: [(0, IZ.jsx)(iZ.d, {
              name: "lock"
            }), QZ("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var La = QZ(2243);

    function ea(ZZ) {
      let {
        hidden: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), aZ = (0, nZ.i)("useInventory"), sZ = (0, GZ.useRef)(null), pZ = (0, GZ.useRef)(null), yZ = (0, GZ.useRef)(null), rZ = () => {
        var ZZ;
        const fZ = yZ.current;
        null !== fZ && (yZ.current = null, clearTimeout(fZ.timer), fZ.ring.cancel(), fZ.stopWatching(), null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.classList.remove("DropKeyCharging"))
      }, NZ = () => {
        rZ(), sZ.current && (0, Af.h)(sZ.current, !1)
      }, gZ = ZZ => {
        null !== yZ.current && yZ.current.pointerId !== ZZ.pointerId || NZ()
      };
      (0, RZ.c)("hotbarSlotRequested", rZ), (0, RZ.c)("hotbarScrolled", rZ);
      const CZ = !1 !== aZ;
      Ga(CZ, NZ), (0, GZ.useEffect)((() => {
        !fZ && CZ || NZ()
      }), [fZ, CZ]), (0, GZ.useEffect)((() => rZ), []);
      const KZ = (0, Aa.d)(NZ, {
        pressesOnPointerDown: !0
      });
      return CZ ? (0, IZ.jsxs)(ca.c, {
        ref: sZ,
        slot: ca.e.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": QZ("touchKeys:drop"),
        ...KZ,
        onPointerDown: ZZ => {
          (0, Af.h)(ZZ.currentTarget, !0), "touch" !== ZZ.pointerType && (0, La.c)(ZZ.currentTarget, ZZ.pointerId), rZ();
          const fZ = ZZ.nativeEvent;
          if (!(0, VQ.g)(kQ.y.Drop, fZ)) return;
          ZZ.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: QZ
          } = fZ, aZ = ZZ => {
            ZZ.pointerId !== QZ && NZ()
          };
          window.addEventListener("pointerdown", aZ, {
            capture: !0
          });
          let sZ = () => {};
          if (null === vZ.gameBridge.untilState("hotbar")) {
            const ZZ = vZ.gameBridge.latest("hotbar").selectedSlot;
            sZ = vZ.gameBridge.subscribe("hotbar", (fZ => {
              fZ.selectedSlot !== ZZ && NZ()
            }))
          }
          const {
            isTrusted: GZ
          } = fZ;
          yZ.current = {
            pointerId: QZ,
            ring: Qa(pZ.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", aZ, {
                capture: !0
              }), sZ()
            },
            timer: setTimeout((() => {
              rZ(), (0, VQ.g)(kQ.y.DropStack, {
                isTrusted: GZ,
                timeStamp: performance.now()
              }) && lQ.f.play("lockLocked")
            }), xQ)
          }
        },
        onPointerUp: gZ,
        onPointerCancel: gZ,
        onPointerMove: ZZ => {
          null !== yZ.current && (yZ.current.pointerId !== ZZ.pointerId || mQ(ZZ, ZZ.currentTarget.getBoundingClientRect()) || NZ())
        },
        children: [(0, IZ.jsx)(iZ.d, {
          name: "hand-holding-box"
        }), (0, IZ.jsx)(aa, {
          ref: pZ,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Ma = QZ(13539);

    function Xa(ZZ) {
      let {
        atHome: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), aZ = (0, Ma.l)((0, nZ.i)("runningSpeed"), (0, nZ.i)("walkingSpeed")), sZ = (0, fa.y)((0, ga.c)().hudElements, "sprint"), pZ = (0, NZ.k)(Ma.d, (0, Ma.g)()), rZ = (0, Xf.b)(), gZ = aZ && !rZ, CZ = (0, GZ.useRef)(null), [KZ, vZ] = function(ZZ) {
        const [fZ, QZ] = (0, GZ.useState)(!1);
        return (0, GZ.useEffect)((() => {
          if (!fZ) return;
          const aZ = fZ => {
              Array.from(fZ.touches).some((fZ => {
                var QZ;
                return null === (QZ = ZZ.current) || void 0 === QZ ? void 0 : QZ.contains(fZ.target)
              })) || QZ(!1)
            },
            sZ = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const ZZ of sZ) document.addEventListener(ZZ, aZ, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const ZZ of sZ) document.removeEventListener(ZZ, aZ, {
              capture: !0
            })
          }
        }), [fZ, ZZ]), [fZ, () => {
          QZ(!0)
        }]
      }(CZ);
      return (0, GZ.useEffect)((() => {
        aZ && !sZ || (0, Ma.h)(!0)
      }), [aZ, sZ]), (0, GZ.useEffect)((() => () => {
        (0, Ma.h)(!0)
      }), []), gZ || KZ ? (0, IZ.jsx)("div", {
        ref: CZ,
        className: gZ ? yZ()("TouchSprintHit", {
          AtHome: fZ
        }) : void 0,
        role: "switch",
        "aria-checked": pZ,
        "aria-label": QZ("touchKeys:sprint"),
        [ya]: "",
        style: gZ ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: vZ,
        onClick: () => {
          gZ && (0, Ma.h)(!(0, Ma.g)())
        },
        children: (0, IZ.jsx)("div", {
          className: gZ ? yZ()("TouchKey TouchSprintKey", {
            Lit: pZ
          }) : void 0,
          children: (0, IZ.jsx)(iZ.d, {
            name: pZ ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const da = new WeakMap;
    class Ea {
      constructor(ZZ) {
        this.zones = ZZ, this.followed = new Map, this.onStart = ZZ => {
          if (this.releaseMissing(ZZ.touches), ZZ.target instanceof HTMLCanvasElement)
            for (let QZ = 0; QZ < ZZ.changedTouches.length; QZ++) {
              var fZ;
              const {
                identifier: aZ,
                clientX: sZ,
                clientY: GZ
              } = ZZ.changedTouches[QZ];
              this.release(aZ);
              const pZ = this.zones.hitZone(sZ, GZ);
              if (!pZ) continue;
              const {
                key: yZ
              } = pZ;
              null === (fZ = da.get(yZ)) || void 0 === fZ || fZ.cancel();
              const rZ = {
                hit: pZ.element,
                key: yZ,
                x: pZ.x,
                y: pZ.y,
                reach: .6 * pZ.radius
              };
              this.followed.set(aZ, rZ), (0, Af.h)(pZ.element, !0), ta(rZ, sZ, GZ)
            }
        }, this.onMove = ZZ => {
          this.releaseMissing(ZZ.touches);
          for (let fZ = 0; fZ < ZZ.changedTouches.length; fZ++) {
            const {
              identifier: QZ,
              clientX: aZ,
              clientY: sZ
            } = ZZ.changedTouches[fZ], GZ = this.followed.get(QZ);
            GZ && ta(GZ, aZ, sZ)
          }
        }, this.onEnd = ZZ => {
          for (let fZ = 0; fZ < ZZ.changedTouches.length; fZ++) this.release(ZZ.changedTouches[fZ].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const ZZ = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, ZZ), document.addEventListener("touchmove", this.onMove, ZZ), document.addEventListener("touchend", this.onEnd, ZZ), document.addEventListener("touchcancel", this.onEnd, ZZ), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(ZZ) {
        for (const fZ of [...this.followed.keys()]) qQ(ZZ, fZ) || this.release(fZ)
      }
      releaseAll() {
        for (const ZZ of [...this.followed.keys()]) this.release(ZZ)
      }
      release(ZZ) {
        const fZ = this.followed.get(ZZ);
        if (!fZ) return;
        this.followed.delete(ZZ);
        for (const sZ of this.followed.values())
          if (sZ.key === fZ.key) return;
        (0, Af.h)(fZ.hit, !1);
        const {
          key: QZ
        } = fZ, aZ = QZ.style.translate;
        QZ.style.translate = "", aZ && da.set(QZ, QZ.animate({
          translate: [aZ, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function ta(ZZ, fZ, QZ) {
      let {
        key: aZ,
        x: sZ,
        y: GZ,
        reach: pZ
      } = ZZ;
      const yZ = fZ - sZ,
        rZ = QZ - GZ,
        NZ = Math.min(1, pZ / (Math.hypot(yZ, rZ) || 1));
      aZ.style.translate = `${yZ*NZ}px ${rZ*NZ}px`
    }
    var ia = QZ(1782);
    const Ha = "threeFingerHintShown",
      Pa = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Ua = 0,
      ka = !1;

    function Va() {
      const ZZ = new Set;
      let fZ = -1 / 0,
        QZ = -1 / 0,
        aZ = null,
        GZ = 0;
      const pZ = () => {
          ZZ.clear()
        },
        yZ = pZ => {
          if (pZ.touches.length > 0) return;
          for (let fZ = 0; fZ < pZ.changedTouches.length; fZ++) ZZ.add(pZ.changedTouches[fZ].identifier);
          const yZ = ZZ.size;
          if (yZ < 3 || !(0, sa.v)()) return;
          if (GZ = yZ, null !== aZ) return;
          const rZ = performance.now(),
            NZ = fZ >= rZ - 200;
          aZ = setTimeout((() => {
            if (aZ = null, !(0, sa.v)()) return;
            const ZZ = QZ >= rZ - 200 || document.hidden;
            ! function(ZZ, fZ) {
              var QZ;
              const aZ = (0, GQ.getOperatingSystem)();
              Ua < 5 && (Ua++, (0, sZ.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === fZ ? `${aZ}:${ZZ}` : `${aZ}:${ZZ}:${fZ}`
              })), null === fZ && (ka || !0 === JZ.j.getItem(Ha) || (ka = !0, JZ.j.setItem(Ha, !0), ia.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (QZ = Pa[aZ]) && void 0 !== QZ ? QZ : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(GZ, ZZ ? "hide" : NZ ? "blur" : null)
          }), 500)
        },
        rZ = () => {
          QZ = performance.now()
        },
        NZ = () => {
          fZ = performance.now()
        },
        gZ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", pZ, gZ), document.addEventListener("touchcancel", yZ, gZ), document.addEventListener("visibilitychange", rZ), window.addEventListener("blur", NZ), window.addEventListener("resize", rZ), window.addEventListener("orientationchange", rZ), () => {
        document.removeEventListener("touchstart", pZ, gZ), document.removeEventListener("touchcancel", yZ, gZ), document.removeEventListener("visibilitychange", rZ), window.removeEventListener("blur", NZ), window.removeEventListener("resize", rZ), window.removeEventListener("orientationchange", rZ), null !== aZ && clearTimeout(aZ)
      }
    }
    var Da = QZ(42895);
    const Ya = () => {
      const ZZ = (0, Mf.m)(),
        fZ = (0, xZ.x)(),
        QZ = (0, YZ.h)();
      return ZZ || fZ || QZ
    };

    function Oa(ZZ) {
      (0, DQ.p)(ZZ.x, ZZ.y), 0 === ZZ.x && 0 === ZZ.y || KZ.l.jI("stickMoved")
    }
    const Fa = (0, GZ.memo)((function() {
        const ZZ = Ya(),
          fZ = (0, Xf.b)(),
          {
            joystickMode: QZ,
            touchSpeedCurve: aZ,
            autorun: sZ
          } = (0, oZ.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, GZ.useEffect)((() => ((0, YQ.e)(kQ.B.TouchControls, kQ.B.TouchControls), () => {
          (0, YQ.e)(kQ.B.TouchControls, 0), (0, DQ.p)(0, 0)
        })), []), (0, GZ.useEffect)(Va, []), (0, IZ.jsx)("div", {
          className: yZ()("TouchMovementWrapper", {
            Hidden: ZZ,
            UnderInventory: fZ
          }),
          "data-camera-keeper": "",
          children: (0, IZ.jsx)(ha, {
            onMove: Oa,
            mode: QZ,
            speedCurve: aZ ? Ja : void 0,
            autorun: sZ,
            keys: (0, IZ.jsx)(Xa, {
              atHome: !(0, za.w)(QZ)
            })
          })
        })
      })),
      Ta = (0, GZ.memo)((function() {
        const ZZ = Ya(),
          fZ = (0, Xf.b)(),
          QZ = ZZ || fZ,
          {
            clientEscMenuOptions: aZ
          } = (0, oZ.p)(["clientEscMenuOptions"]),
          sZ = aZ.touchActionButtons;
        (0, GZ.useEffect)((() => new Ea(DQ.n).start()), []), (0, GZ.useEffect)((() => {
          KZ.l.jI(uf.c)
        }), [QZ]);
        const pZ = (0, GZ.useRef)(null),
          rZ = (0, of.i)(sZ, pZ);
        return (0, IZ.jsxs)("div", {
          ref: pZ,
          className: yZ()("TouchComponentsButtons", {
            Hidden: QZ
          }),
          "data-camera-keeper": "",
          children: [(0, IZ.jsx)(Sa, {
            lockable: aZ.jumpLock && !QZ
          }), (0, IZ.jsx)(ss, {
            hidden: QZ,
            actionButtons: sZ,
            contextSlots: rZ
          }), (0, IZ.jsx)(Ra, {}), (0, IZ.jsx)(ma, {}), (0, IZ.jsx)(ea, {
            hidden: QZ
          })]
        })
      }));

    function Ra() {
      const ZZ = (0, nZ.i)("canCrouch"),
        fZ = (0, RZ.i)("crouching"),
        {
          keyRef: QZ,
          handlers: aZ
        } = (0, ca.j)(kQ.y.Crouch, !1 !== ZZ),
        sZ = (0, Da.g)();
      return !1 === ZZ ? null : (0, IZ.jsx)(ca.c, {
        ref: QZ,
        slot: ca.e.Crouch,
        className: yZ()("CrouchKey", {
          CrouchKeyHinted: sZ
        }),
        lit: fZ,
        ...aZ,
        children: (0, IZ.jsx)(iZ.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function ma() {
      const {
        t: ZZ
      } = (0, cZ.J)(), fZ = (0, nZ.i)("canUseZoomKey"), {
        keyRef: QZ,
        handlers: aZ
      } = (0, ca.j)(kQ.y.Zoom, !1 !== fZ);
      return !1 === fZ ? null : (0, IZ.jsx)(ca.c, {
        ref: QZ,
        slot: ca.e.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": ZZ("touchKeys:zoom"),
        ...aZ,
        children: (0, IZ.jsx)(iZ.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const la = [{
        icon: "arrows-rotate"
      }],
      xa = [{
        icon: "Arrow"
      }],
      wa = [{
        icon: "crosshairs"
      }],
      ja = [{
        icon: "swords"
      }],
      Ba = [{
        icon: "hand-back-point-up"
      }],
      Zs = [{
        icon: "Firecracker"
      }];

    function fs(ZZ, fZ, QZ, aZ) {
      return {
        id: JSON.stringify(fZ),
        render: sZ => (0, IZ.jsx)(Gs, {
          code: ZZ,
          slot: sZ,
          icon: fZ,
          label: aZ,
          hidden: QZ
        })
      }
    }

    function Qs(ZZ, fZ) {
      return {
        id: "fly",
        render: QZ => (0, IZ.jsx)(as, {
          slot: QZ,
          flying: ZZ,
          label: fZ
        })
      }
    }

    function as(ZZ) {
      let {
        slot: fZ,
        flying: QZ,
        label: aZ
      } = ZZ;
      return (0, IZ.jsx)(ca.c, {
        slot: fZ,
        className: "FlyKey",
        lit: QZ,
        label: aZ,
        ...(0, ca.h)(((ZZ, fZ) => {
          (0, VQ.t)(kQ.y.Fly, ZZ, fZ)
        })),
        children: (0, IZ.jsx)(iZ.d, {
          name: "feather-pointed"
        })
      })
    }

    function ss(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ;
      let {
        hidden: yZ,
        actionButtons: rZ,
        contextSlots: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, cZ.J)(), {
        gun: CZ,
        aimable: KZ,
        chargeName: vZ,
        dashName: uZ
      } = (0, RZ.i)("heldItemAim"), qZ = (0, RZ.i)("gliderBoostFuel"), {
        canFly: zZ,
        flying: hZ
      } = (0, RZ.i)("flight"), oZ = (0, nZ.i)("touchscreenActionButton"), JZ = (0, fa.y)((0, ga.c)().hudElements, "extra"), bZ = CZ ? la : oZ, AZ = KZ ? {
        icon: xa,
        label: gZ("touchKeys:aim")
      } : null, WZ = null !== vZ ? {
        icon: [{
          icon: vZ
        }]
      } : null, SZ = null !== uZ ? {
        icon: [{
          icon: uZ
        }],
        label: gZ("touchKeys:dash"),
        zone: DQ.e.Use
      } : null, LZ = CZ && AZ ? {
        icon: ja,
        label: gZ("touchKeys:fire")
      } : null, eZ = null !== (fZ = null !== (QZ = null !== LZ && void 0 !== LZ ? LZ : AZ) && void 0 !== QZ ? QZ : WZ) && void 0 !== fZ ? fZ : SZ, MZ = null !== (aZ = null === (sZ = null !== (GZ = null !== WZ && void 0 !== WZ ? WZ : AZ) && void 0 !== GZ ? GZ : SZ) || void 0 === sZ ? void 0 : sZ.icon) && void 0 !== aZ ? aZ : Ba, XZ = [!rZ && eZ ? fs(null !== (pZ = eZ.zone) && void 0 !== pZ ? pZ : DQ.e.Action2, eZ.icon, yZ, eZ.label) : null, CZ ? fs(DQ.e.Action3, wa, yZ, gZ("touchKeys:scope")) : null, zZ ? Qs(hZ, gZ("touchKeys:fly")) : null];
      return (0, IZ.jsxs)(IZ.Fragment, {
        children: [bZ && (0, IZ.jsx)(Gs, {
          code: DQ.e.Action1,
          slot: ca.e.Game,
          icon: bZ,
          label: CZ ? gZ("touchKeys:reload") : void 0,
          hidden: yZ
        }, JSON.stringify(bZ)), rZ && (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)(Gs, {
            code: DQ.e.Attack,
            slot: ca.e.Attack,
            icon: ja,
            name: gZ("touchKeys:attack"),
            hidden: yZ
          }), (!CZ || JZ) && (0, IZ.jsx)(Gs, {
            code: DQ.e.Use,
            slot: ca.e.Use,
            icon: MZ,
            name: gZ("touchKeys:use"),
            hidden: yZ
          })]
        }), (0, ca.f)(XZ, NZ), qZ > 0 && (0, IZ.jsx)(Gs, {
          code: DQ.e.Boost,
          slot: ca.e.Context,
          className: "BoostKey",
          icon: Zs,
          label: gZ("touchKeys:boost", {
            fuel: qZ > 99 ? "99+" : qZ
          }),
          hidden: yZ
        })]
      })
    }

    function Gs(ZZ) {
      let {
        code: fZ,
        slot: QZ,
        icon: aZ,
        label: sZ,
        name: GZ,
        hidden: pZ,
        className: rZ
      } = ZZ;
      const NZ = (0, ca.o)(fZ, pZ);
      return (0, IZ.jsx)(ca.c, {
        ref: NZ,
        slot: QZ,
        className: yZ()("TouchActionKey", rZ),
        canvasZone: !0,
        label: sZ,
        role: void 0 !== GZ ? "img" : void 0,
        "aria-label": GZ,
        children: (0, IZ.jsx)(gZ.c, {
          text: aZ
        })
      })
    }
    var ps = QZ(4022),
      ys = QZ(1144),
      rs = QZ(42804),
      Ns = QZ(1436),
      gs = QZ.n(Ns);

    function Is(ZZ) {
      return "string" === typeof ZZ ? ZZ : "str" in ZZ && "string" === typeof ZZ.str ? ZZ.str : null
    }

    function Cs(ZZ) {
      let fZ = null,
        QZ = !1;
      for (let GZ = 0; GZ < ZZ.length; GZ++) {
        const pZ = Is(ZZ[GZ]);
        if (null === pZ) continue;
        const yZ = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(pZ);
        if (null !== fZ || null === yZ && /\d/.test(pZ)) return null;
        if (null !== yZ && (QZ || yZ[1].includes("+"))) {
          var aZ, sZ;
          const ZZ = null !== (aZ = null === (sZ = yZ[3]) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0;
          fZ = {
            part: GZ,
            before: yZ[1],
            amount: Number(0 === ZZ ? yZ[2] : `${yZ[2]}.${yZ[3]}`),
            decimals: ZZ
          }
        }
        QZ ||= pZ.includes("+")
      }
      return fZ
    }

    function Ks(ZZ) {
      return "string" === typeof ZZ ? "" : {
        ...ZZ,
        str: ""
      }
    }

    function vs(ZZ, fZ) {
      const QZ = Cs(ZZ),
        aZ = Cs(fZ);
      if (null === QZ || null === aZ || ZZ.length !== fZ.length || QZ.part !== aZ.part || QZ.before !== aZ.before) return null;
      if (!ZZ.every(((ZZ, aZ) => aZ === QZ.part ? gs()(Ks(ZZ), Ks(fZ[aZ])) : gs()(ZZ, fZ[aZ])))) return null;
      const sZ = Math.max(QZ.decimals, aZ.decimals);
      if (sZ > 20) return null;
      const GZ = (QZ.amount + aZ.amount).toFixed(sZ);
      if (Number(GZ) > Number.MAX_SAFE_INTEGER) return null;
      const pZ = `${QZ.before}${0===sZ?GZ:GZ.replace(/\.?0+$/,"")} XP`;
      return ZZ.map(((ZZ, fZ) => fZ !== QZ.part ? ZZ : "string" === typeof ZZ ? pZ : {
        ...ZZ,
        str: pZ
      }))
    }

    function us(ZZ) {
      return null !== Cs(ZZ)
    }
    const qs = (0, GZ.memo)((function() {
      (0, SZ.b)();
      const ZZ = (0, GZ.useRef)([]),
        fZ = (0, UZ.b)(),
        QZ = (0, GZ.useRef)(0),
        aZ = (0, GZ.useRef)(0),
        sZ = (0, GZ.useRef)([]),
        pZ = (0, GZ.useRef)(null);

      function yZ(fZ) {
        ZZ.current = ZZ.current.filter((ZZ => ZZ.id !== fZ))
      }

      function rZ(QZ, aZ, sZ, GZ, pZ) {
        if (pZ && us(QZ)) {
          const fZ = ZZ.current.filter((ZZ => ZZ.isMessage && us(ZZ.content)));
          fZ.length >= 6 && (clearTimeout(fZ[0].removeTimeout), yZ(fZ[0].id))
        }
        const rZ = (0, ys.d)(),
          NZ = setTimeout((() => {
            yZ(rZ), fZ()
          }), GZ);
        vZ.gameBridge.send("recordFlyingMiddleText", {
          content: QZ,
          lQ: aZ,
          angle: sZ,
          xQ: GZ
        }), ZZ.current.push({
          id: rZ,
          content: QZ,
          lQ: aZ,
          xQ: GZ,
          removeTimeout: NZ,
          angle: sZ,
          isMessage: pZ
        }), fZ()
      }
      return (0, RZ.c)("shotDamageToShow", (ZZ => {
        let {
          damage: fZ,
          wasCrit: QZ,
          distance: aZ
        } = ZZ;
        const sZ = -Math.PI / 4 + Math.random() * Math.PI / 2;
        rZ(QZ ? [{
          str: fZ.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [fZ.toString()], aZ, sZ, 1e3, !1)
      })), (0, NZ.i)("flyingMiddleMessage", (ZZ => {
        let {
          content: fZ,
          lQ: GZ,
          xQ: yZ
        } = ZZ, NZ = !1;
        for (let QZ = sZ.current.length - 1; QZ >= 0 && !NZ; QZ--) {
          const ZZ = sZ.current[QZ],
            aZ = ZZ.lQ === GZ && ZZ.xQ === yZ ? vs(ZZ.content, fZ) : null;
          null !== aZ && (ZZ.content = aZ, NZ = !0)
        }
        NZ || sZ.current.push({
          content: fZ,
          lQ: GZ,
          xQ: yZ
        });
        const gZ = () => {
          const {
            content: ZZ,
            lQ: fZ,
            xQ: GZ
          } = sZ.current.shift(), pZ = function(ZZ) {
            const fZ = -Math.PI / 4,
              QZ = Math.PI / 4,
              aZ = QZ - fZ,
              sZ = (1 + Math.sqrt(5)) / 2,
              GZ = 2 * Math.PI / (sZ * sZ);
            let pZ = ZZ + GZ;
            for (; pZ > QZ;) pZ -= aZ;
            for (; pZ < fZ;) pZ += aZ;
            const yZ = Math.PI / 6;
            if (Math.abs(pZ - ZZ) < yZ) {
              pZ = ZZ + (Math.sign(pZ - ZZ) || 1) * yZ, pZ > QZ && (pZ = ZZ - yZ), pZ < fZ && (pZ = ZZ + yZ)
            }
            return pZ
          }(aZ.current);
          aZ.current = pZ, QZ.current = Date.now(), rZ(ZZ, fZ, pZ, GZ, !0)
        };
        if (!pZ.current) {
          const ZZ = () => {
            sZ.current.length > 0 && gZ(), 0 === sZ.current.length && (clearInterval(pZ.current), pZ.current = null)
          };
          pZ.current = setInterval(ZZ, 200), QZ.current + 200 < Date.now() && ZZ()
        }
        for (; sZ.current.length > 4;) gZ()
      })), (0, NZ.i)("forceFlyingMiddleMessage", (ZZ => {
        let {
          content: fZ,
          lQ: QZ,
          angle: aZ,
          xQ: sZ
        } = ZZ;
        rZ(fZ, QZ, aZ, sZ, !0)
      })), (0, GZ.useEffect)((() => () => {
        clearInterval(pZ.current), pZ.current = null;
        for (const fZ of ZZ.current) clearTimeout(fZ.removeTimeout)
      }), []), (0, rs.d)(ZZ.current.some((ZZ => ZZ.isMessage))), (0, IZ.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: ZZ.current.map((ZZ => {
          const {
            id: fZ,
            content: QZ,
            lQ: aZ,
            xQ: sZ,
            angle: GZ
          } = ZZ;
          return ZZ.pos || (ZZ.pos = function(ZZ, fZ) {
            const QZ = 50 / (ZZ ** .7 * .35);
            return {
              x: QZ * Math.sin(fZ),
              y: -QZ * Math.cos(fZ)
            }
          }(aZ, GZ)), (0, IZ.jsx)(zs, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: sZ,
            enterActiveStyle: {
              transform: `translate(${ZZ.pos.x}vw, ${ZZ.pos.y}vh)`,
              transition: `transform ${sZ}ms ease-out`
            },
            children: (0, IZ.jsx)("div", {
              children: (0, IZ.jsx)(gZ.c, {
                text: QZ
              })
            })
          }, fZ)
        }))
      })
    }));

    function zs(ZZ) {
      let {
        children: fZ,
        className: QZ,
        classNames: aZ,
        timeout: sZ,
        enterActiveStyle: pZ
      } = ZZ;
      const [yZ, rZ] = (0, GZ.useState)(!1), [NZ, gZ] = (0, GZ.useState)(!1), CZ = (0, GZ.useRef)(null);
      return (0, GZ.useEffect)((() => {
        rZ(!0)
      }), []), (0, IZ.jsx)(ps.c, {
        className: QZ,
        classNames: aZ || QZ,
        in: yZ,
        timeout: sZ,
        nodeRef: CZ,
        onEntering: () => {
          gZ(!0)
        },
        children: (0, GZ.cloneElement)(fZ, {
          ref: CZ,
          style: NZ && pZ || void 0
        })
      })
    }
    var hs = QZ(42900);

    function os() {
      var ZZ, fZ;
      const QZ = (0, RZ.i)("health"),
        aZ = null !== (ZZ = null === (fZ = (0, nZ.i)("_spectatorHud")) || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null;
      return (0, IZ.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, IZ.jsx)(hs.c, {
          placement: "statBars"
        }), (0, IZ.jsx)(ns, {
          actualValue: QZ.shield,
          maxValue: QZ.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, IZ.jsx)(ns, {
          actualValue: QZ.health,
          maxValue: QZ.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (sZ = QZ.health, GZ = QZ.maxHealth, null !== sZ && null !== GZ && GZ > 0 && sZ > 0 && Math.ceil(sZ) < .2 * GZ && (0, IZ.jsx)(cs, {
            health: QZ.health
          }, null !== aZ && void 0 !== aZ ? aZ : ""))
        })]
      });
      var sZ, GZ
    }

    function ns(ZZ) {
      let {
        actualValue: fZ,
        maxValue: QZ,
        hideAtValue: aZ,
        icon: sZ,
        className: GZ,
        outline: pZ
      } = ZZ;
      return (0, SZ.c)(), null === fZ || null === QZ || fZ === aZ || QZ === aZ ? null : (0, IZ.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, IZ.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, IZ.jsx)("div", {
            className: `BottomScreenStatBar ${GZ}`,
            style: {
              transform: `scaleX(${Math.max(fZ/QZ,0)})`,
              transformOrigin: "left center"
            }
          }), (0, IZ.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, IZ.jsx)(iZ.d, {
              name: sZ
            }), ` ${Math.ceil(fZ)}/${QZ}`]
          })]
        }), pZ]
      })
    }

    function cs(ZZ) {
      let {
        health: fZ
      } = ZZ;
      const [QZ, aZ] = (0, GZ.useState)({
        health: fZ,
        hits: 0
      });
      return fZ !== QZ.health && aZ({
        health: fZ,
        hits: fZ < QZ.health ? QZ.hits + 1 : QZ.hits
      }), (0, IZ.jsx)("div", {
        className: "LowHealthOutline"
      }, QZ.hits)
    }
    var bs = QZ(39794),
      As = QZ(7453),
      Ws = QZ(137),
      Ss = QZ(1581),
      Ls = QZ(6137),
      es = QZ(1909),
      Ms = QZ(1743),
      Xs = QZ(6841),
      ds = QZ(3475),
      Es = QZ(2671),
      ts = QZ(3058),
      Hs = QZ(143),
      Ps = QZ(6908),
      Us = QZ(826);

    function ks(ZZ, fZ) {
      let {
        shownName: QZ,
        lifeformType: aZ
      } = ZZ;
      return null !== QZ ? QZ : null !== aZ ? fZ(`lifeform:${(0,OZ.td)(aZ)}`) : null
    }
    var Vs = QZ(5064),
      Ds = QZ(5055),
      Ys = QZ(7014),
      Os = QZ(5091),
      Fs = QZ(5609),
      Ts = QZ(39988),
      Rs = QZ(1422),
      ms = QZ(5591);

    function ls(ZZ) {
      let {
        config: fZ,
        track: QZ,
        xp: aZ,
        tileState: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, cZ.J)(), pZ = (0, Rs.d)().userContext.getOwnedCosmeticPacks(), rZ = (0, Os.o)(fZ, aZ), NZ = (0, Os.r)(fZ, aZ), gZ = rZ < fZ.tierCount ? rZ + 1 : null, CZ = Math.min(4, fZ.tierCount), KZ = Math.max(1, Math.min(rZ - 1, fZ.tierCount - CZ + 1)), vZ = null !== gZ ? gZ - KZ : rZ - KZ, uZ = null !== gZ && gZ > KZ ? gZ - KZ : vZ + 1, qZ = NZ.xpForNextTier - NZ.xpIntoTier, zZ = NZ.xpForNextTier > 0 ? NZ.xpIntoTier / NZ.xpForNextTier : 1, hZ = {
        "--road-cols": CZ,
        "--road-fill": vZ,
        "--road-chip": uZ
      }, oZ = [];
      for (let yZ = 0; yZ < CZ; yZ++) oZ.push(KZ + yZ);
      return (0, IZ.jsxs)("div", {
        className: "SeasonPassRoad",
        style: hZ,
        children: [(0, IZ.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, IZ.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, IZ.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), oZ.map((ZZ => (0, IZ.jsxs)("div", {
            className: yZ()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: ZZ === gZ,
              SeasonPassRoadColumnAhead: null !== gZ && ZZ > gZ
            }),
            children: [(0, IZ.jsx)(Fs.h, {
              reward: (0, Os.h)(fZ, {
                tier: ZZ,
                track: QZ
              }),
              tileState: sZ(ZZ),
              track: QZ,
              size: "small",
              ownedSuperGems: (0, ms.g)(fZ, {
                tier: ZZ,
                track: QZ
              }, pZ)
            }), (0, IZ.jsx)(Ts.c, {
              tier: ZZ,
              state: ZZ === gZ ? "earning" : ZZ <= rZ ? "reached" : "locked",
              progress: zZ,
              size: "small"
            })]
          }, ZZ))), null !== gZ && (0, IZ.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: GZ("seasonPass:xpToGo", {
              xp: qZ
            })
          })]
        }), KZ + CZ - 1 < fZ.tierCount && (0, IZ.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", fZ.tierCount]
        })]
      })
    }
    var xs = QZ(5046);
    const ws = (0, GZ.memo)((function() {
      const {
        t: ZZ
      } = (0, cZ.J)(), fZ = (0, Ys.d)(), QZ = (0, Ds.k)("listen");
      if (null === fZ || fZ.seasonPassRoomXp <= 0) return null;
      const aZ = "loaded" === QZ.status ? QZ.view : null,
        sZ = aZ ? aZ.config : (0, xs.c)(),
        GZ = Ds.b.getProvisionalXp(fZ),
        pZ = fZ.seasonPassLifeXp > 0 ? ZZ("seasonPass:xpThisLife", {
          xp: fZ.seasonPassLifeXp
        }) : ZZ("seasonPass:xpSinceJoined", {
          xp: fZ.seasonPassRoomXp
        }),
        yZ = aZ ? (0, Vs.l)(aZ) : null;
      return (0, IZ.jsxs)(Ss.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, IZ.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [pZ, yZ && (0, IZ.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, IZ.jsx)(iZ.d, {
              name: "angles-up"
            }), " ", ZZ("seasonPass:xpBoostMultiplier", {
              multiplier: yZ.multiplier
            })]
          })]
        }), sZ && null !== GZ && (0, IZ.jsx)(Bs, {
          config: sZ,
          view: aZ,
          xp: GZ
        })]
      })
    }));

    function Bs(ZZ) {
      var fZ;
      let {
        config: QZ,
        view: aZ,
        xp: sZ
      } = ZZ;
      const GZ = null !== aZ && void 0 !== aZ && aZ.state.hasHyperRank ? "hyper" : "free",
        pZ = aZ ? {
          ...aZ.state,
          xp: Math.max(sZ, aZ.state.xp)
        } : null;
      return (0, IZ.jsx)(ls, {
        config: QZ,
        track: GZ,
        xp: null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.xp) && void 0 !== fZ ? fZ : sZ,
        tileState: ZZ => pZ ? (0, Vs.r)(QZ, pZ, {
          tier: ZZ,
          track: GZ
        }) : "locked"
      })
    }
    var ZG = QZ(6848),
      fG = QZ(6851),
      QG = QZ(6337),
      aG = QZ(7085);

    function sG() {
      const {
        isUiHiddenByPostMatch: ZZ
      } = (0, oZ.p)(["isUiHiddenByPostMatch"]), fZ = !0 === (0, aG.j)();
      return ZZ && fZ && (0, QG.i)()
    }

    function GG() {
      const [ZZ] = (0, SZ.b)();
      return ZZ > 925
    }
    const pG = "postMatchPlayInLobby";

    function yG() {
      KZ.l.jI(pG, null)
    }
    var rG = QZ(42902),
      NG = QZ(6836),
      gG = QZ(7076);

    function IG(ZZ, fZ) {
      return ZZ.left < fZ.right && ZZ.right > fZ.left
    }
    const CG = `${gG.z}, .MiddleTextTop`;

    function KG(ZZ, fZ) {
      (0, GZ.useLayoutEffect)((() => {
        const QZ = ZZ.current,
          aZ = null === QZ || void 0 === QZ ? void 0 : QZ.firstElementChild;
        if (!fZ || !QZ || !aZ) return;
        let sZ = 0,
          GZ = null;
        const pZ = () => {
            const {
              top: ZZ,
              bottom: fZ,
              left: pZ,
              right: yZ,
              height: rZ
            } = aZ.getBoundingClientRect();
            GZ = rZ;
            let NZ = 0;
            if (oZ.e.get("isTouchScreen") && window.matchMedia(nf.g).matches) {
              const aZ = oZ.e.get("notchSize").top * window.innerHeight / 100;
              NZ = function(ZZ, fZ, QZ, aZ) {
                if (!fZ || !IG(ZZ, fZ) || ZZ.bottom <= fZ.top || ZZ.top >= fZ.bottom) return 0;
                const sZ = QZ.filter((fZ => IG(ZZ, fZ))).reduce(((ZZ, fZ) => Math.max(ZZ, fZ.bottom)), aZ),
                  GZ = Math.floor(ZZ.top - sZ - 4);
                return Math.max(0, Math.min(Math.ceil(ZZ.bottom - fZ.top), GZ))
              }({
                top: ZZ + sZ,
                bottom: fZ + sZ,
                left: pZ,
                right: yZ
              }, function() {
                const ZZ = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".RightElements");
                if (!ZZ || !fZ || "hidden" === getComputedStyle(ZZ).visibility && "hidden" !== getComputedStyle(fZ).visibility) return null;
                const QZ = (0, NG.b)(ZZ);
                return QZ.height > 0 ? QZ : null
              }(), function(ZZ) {
                var fZ, QZ;
                const aZ = null !== (fZ = null === (QZ = ZZ.closest(".RespawnBackgroundScreen")) || void 0 === QZ ? void 0 : QZ.querySelectorAll(".BackButton")) && void 0 !== fZ ? fZ : [];
                return [...document.querySelectorAll(CG), ...aZ].map((ZZ => ZZ.getBoundingClientRect())).filter((ZZ => ZZ.height > 0))
              }(QZ), aZ)
            }
            NZ !== sZ && (sZ = NZ, QZ.style.top = NZ > 0 ? -NZ + "px" : "")
          },
          yZ = new ResizeObserver((() => {
            aZ.getBoundingClientRect().height !== GZ && pZ()
          }));
        yZ.observe(aZ);
        let rZ = 0;
        const NZ = () => {
            pZ(), cancelAnimationFrame(rZ), rZ = requestAnimationFrame((() => {
              rZ = requestAnimationFrame(pZ)
            }))
          },
          gZ = (0, bQ.q)(NZ),
          IZ = (0, KZ.p)("appManagerUpdated|notchSize", NZ);
        return () => {
          cancelAnimationFrame(rZ), yZ.disconnect(), gZ(), IZ(), QZ.style.top = ""
        }
      }), [ZZ, fZ])
    }
    const vG = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      uG = (0, GZ.memo)((function() {
        var ZZ, fZ;
        const QZ = (0, SZ.b)(),
          aZ = (0, uZ.useNavigatePreserveSearch)(),
          {
            t: sZ
          } = (0, cZ.J)(),
          {
            loadingOverlayVisible: pZ
          } = (0, oZ.p)(["loadingOverlayVisible"]),
          rZ = (0, xZ.w)(),
          [gZ, CZ] = (0, GZ.useState)(!1),
          [KZ, qZ] = (0, GZ.useState)(!0),
          [zZ, hZ] = (0, GZ.useState)(null),
          JZ = (0, UZ.b)();
        (0, NZ.i)(Lf.c, JZ);
        const bZ = (0, Lf.s)(),
          AZ = (0, Lf.m)(),
          WZ = (0, rG.d)(),
          LZ = (0, nZ.i)("respawnButtonText"),
          eZ = (0, nZ.i)("usePlayAgainButton"),
          MZ = (0, nZ.i)("useRespawnButton"),
          {
            gameNameWithVariation: XZ
          } = (0, RZ.i)("connectedGame"),
          dZ = (0, GZ.useRef)(Es.c.get("secsToRespawn")),
          EZ = (0, GZ.useRef)(vZ.gameBridge.latest("localPlayerAlive")),
          tZ = (0, GZ.useRef)(Es.c.get("secsToRespawn")),
          HZ = (0, GZ.useRef)(Es.c.get("autoRespawn")),
          PZ = (0, GZ.useRef)(null);
        (0, GZ.useEffect)((() => () => {
          clearInterval(PZ.current)
        }), []);
        const kZ = (0, GZ.useRef)(0),
          VZ = (0, GZ.useRef)(0),
          [DZ, YZ] = (0, GZ.useState)(!1),
          [OZ, FZ] = (0, GZ.useState)(!1),
          TZ = (0, GZ.useRef)(!1),
          mZ = (0, GZ.useRef)(null),
          lZ = ZZ => {
            TZ.current = ZZ, FZ(ZZ), ZZ || (clearTimeout(mZ.current), mZ.current = null)
          };
        (0, GZ.useEffect)((() => () => {
          clearTimeout(mZ.current)
        }), []);
        const wZ = (0, GZ.useRef)(null),
          jZ = (0, GZ.useRef)(null),
          BZ = (0, GZ.useRef)(null),
          Zf = (0, GZ.useRef)(null);
        KG(Zf, gZ), (0, nZ.g)("secsToRespawn", (ZZ => {
          console.log("Received new secsToRespawn with", ZZ, "and current canRespawn value of ", HZ.current), tZ.current = ZZ, sf()
        })), (0, nZ.g)("autoRespawn", (ZZ => {
          console.log("Received autorespawn", ZZ, "current canRespawn value of ", dZ.current), HZ.current = ZZ, sf()
        }));
        const ff = ZZ => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", ZZ), ZZ || kZ.current++, EZ.current = ZZ, sf()
        };
        (0, RZ.c)("localPlayerAliveSet", ff), (0, NZ.i)(ds.v, (ZZ => {
          "connected" === ZZ && !EZ.current && HZ.current && dZ.current <= 0 && (VZ.current = 0, pf())
        })), (0, NZ.i)(pG, (() => {
          EZ.current || HZ.current || !Es.c.get("useRespawnButton") || (lZ(!0), Gf(1e3 * Math.max(dZ.current, 0)), dZ.current <= 0 && pf())
        })), (0, GZ.useEffect)((() => {
          const ZZ = vZ.gameBridge.latest("localPlayerAlive");
          ZZ === EZ.current ? (console.log("Updating respawn component from initial mount"), sf()) : ff(ZZ)
        }), []), (0, GZ.useEffect)((() => {
          if (gZ) return oZ.e.set({
            deathScreenShown: !0
          }), () => {
            oZ.e.set({
              deathScreenShown: !1
            })
          }
        }), [gZ]), (0, GZ.useEffect)((() => {
          if (gZ) {
            YZ(!1);
            const ZZ = setTimeout((() => {
              YZ(!0)
            }), 600);
            return () => {
              clearTimeout(ZZ)
            }
          }
          return () => {}
        }), [gZ]);
        (0, RZ.c)("kill", (ZZ => {
          let {
            killer: fZ,
            victim: QZ,
            withItem: aZ
          } = ZZ;
          if (!QZ.local) return;
          const GZ = ((ZZ, fZ) => {
            if (ZZ.local) {
              const ZZ = vG[fZ];
              return ZZ ? sZ(ZZ) : null
            }
            const QZ = ks(ZZ, sZ);
            return QZ ? sZ("respawnPage:killedBy", {
              name: QZ
            }) : null
          })(fZ, aZ);
          GZ && hZ({
            text: GZ,
            deathCount: EZ.current ? kZ.current + 1 : kZ.current
          })
        }));
        const Qf = () => {
            gZ && HZ.current && EZ.current && DZ && CZ(!1)
          },
          af = gZ && HZ.current && EZ.current && DZ && !pZ;
        (0, NZ.i)("usedKeyboard", (() => {
          Qf()
        })), (0, fG.b)("respawn", af, Qf);
        const sf = () => {
            qZ(tZ.current >= 3 || !HZ.current), EZ.current ? (clearInterval(PZ.current), PZ.current = null, TZ.current && lZ(!1), HZ.current && !(0, Lf.e)() ? JZ() : CZ(!1)) : (CZ(!0), dZ.current = tZ.current, JZ(), console.log("Running respawn stats updated", HZ.current, dZ.current), HZ.current && dZ.current <= 0 && pf(), clearInterval(PZ.current), dZ.current > 0 && (PZ.current = setInterval((() => {
              dZ.current = Math.max(dZ.current - 1, 0), JZ(), dZ.current <= 0 && (clearInterval(PZ.current), PZ.current = null, (Es.c.get("autoRespawn") || TZ.current) && pf())
            }), 1e3)))
          },
          Gf = function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            TZ.current && (clearTimeout(mZ.current), mZ.current = setTimeout((() => {
              TZ.current && !EZ.current && lZ(!1)
            }), 5e3 + ZZ))
          },
          pf = () => {
            if (Date.now() - VZ.current > 1e3) {
              const ZZ = () => {
                vZ.gameBridge.send("respawn", null), VZ.current = Date.now(), Gf()
              };
              Es.c.get("autoRespawn") ? ZZ() : (clearTimeout(mZ.current), mZ.current = null, (0, Ms.db)((() => {
                ZZ()
              }), "video_respawn"))
            } else Gf()
          },
          yf = (0, GZ.useMemo)((() => {
            var ZZ;
            return null === (ZZ = (0, Hs.r)(XZ)) || void 0 === ZZ ? void 0 : ZZ.otherGameLinksOnRespawnPage
          }), [XZ]),
          rf = 0 === dZ.current,
          Nf = (null === zZ || void 0 === zZ ? void 0 : zZ.deathCount) === kZ.current ? zZ.text : null,
          gf = sG(),
          If = !1 === (0, aG.j)(),
          Cf = null === (0, nZ.i)("postMatchReport"),
          [Kf, vf] = (0, GZ.useState)(!1),
          [uf, qf] = (0, GZ.useState)(gf);
        uf !== gf ? (qf(gf), vf(!gf && Cf)) : Kf && gZ && vf(!1), (0, GZ.useEffect)((() => {
          if (!Kf) return;
          const ZZ = setTimeout((() => {
            vf(!1)
          }), 3e3);
          return () => {
            clearTimeout(ZZ)
          }
        }), [Kf]);
        const zf = gf || Kf && !gZ && !EZ.current || OZ,
          hf = (gZ && KZ || zf) && !pZ,
          of = function(ZZ, fZ) {
            const {
              isUiHiddenByPostMatch: QZ
            } = (0, oZ.p)(["isUiHiddenByPostMatch"]), aZ = sG(), [sZ, pZ] = (0, GZ.useState)(!1), [yZ, rZ] = (0, GZ.useState)(!1);
            !sZ && ZZ && aZ && pZ(!0), !yZ || sZ && !QZ ? sZ && yZ && !ZZ && pZ(!1) : rZ(!1);
            const NZ = sZ && !QZ && !yZ && !fZ;
            return (0, GZ.useEffect)((() => {
              if (!NZ) return;
              const ZZ = setTimeout((() => {
                rZ(!0)
              }), 1e4);
              return () => {
                clearTimeout(ZZ)
              }
            }), [NZ]), sZ
          }(hf, pZ),
          nf = rZ && af && null !== (ZZ = null === (fZ = (0, Rf.e)()) || void 0 === fZ ? void 0 : fZ.getBoundButton("menuConfirm")) && void 0 !== ZZ ? ZZ : null,
          Jf = (ZZ, fZ) => sZ("respawnPage:actionInSeconds", {
            action: ZZ,
            seconds: fZ
          }),
          bf = ZZ => rf ? ZZ : Jf(ZZ, dZ.current),
          Af = ZZ => {
            const fZ = tZ.current;
            return (0, IZ.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": fZ > 0 ? Jf(ZZ, fZ) : ZZ,
              children: (0, IZ.jsx)("span", {
                children: bf(ZZ)
              })
            })
          },
          Wf = (0, IZ.jsxs)(IZ.Fragment, {
            children: [null === nf && (EZ.current ? sZ("respawnPage:pressAnywhereToContinue") : rf ? sZ("respawnPage:respawning") : bf(sZ("general:respawn"))), null !== nf && (0, IZ.jsx)(ZG.b, {
              text: sZ("controller:screensPressToContinue", {
                button: ZG.e
              }),
              glyph: nf,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, IZ.jsx)(bs.b, {
          showing: gZ && !OZ,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, IZ.jsx)(Xs.e, {
            show: gZ || zf,
            className: yZ()({
              RespawnFramingPostMatch: zf,
              RespawnBannerTail: zf && !gf,
              RespawnOverGameResults: If
            }),
            "data-holds-camera-keeper": "",
            children: (0, IZ.jsxs)(As.e, {
              close: Qf,
              escDoesExit: EZ.current,
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: HZ.current || pZ || OZ ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, Us.is99NightsCrazyGamesBundle)() && (0, IZ.jsx)(es.b, {
                onClick: ts.h,
                children: sZ("homePage:backToGames")
              }), (0, IZ.jsxs)("div", {
                className: "RespawnContainer",
                onClick: Qf,
                children: [(0, IZ.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, IZ.jsx)("div", {
                    ref: jZ,
                    className: "RespawnSideSquareBannerDiv",
                    children: QZ[0] > 925 && (0, QG.i)() && (0, IZ.jsx)(Ls.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: jZ
                      },
                      showing: hf,
                      keepsAd: of,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, IZ.jsx)("div", {
                    ref: Zf,
                    className: "RespawnMainContent",
                    children: (0, IZ.jsxs)(Ss.d, {
                      level: 3,
                      surface: "page",
                      className: yZ()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: rZ
                      }),
                      children: [HZ.current && (null === bZ || void 0 === bZ ? void 0 : bZ({
                        secondsLeft: dZ.current,
                        totalSeconds: tZ.current,
                        alive: EZ.current,
                        showing: gZ,
                        status: Wf
                      })), HZ.current && !bZ && (0, IZ.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, IZ.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, IZ.jsx)(iZ.d, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), sZ("respawnPage:youDied")]
                        }), (0, IZ.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Wf
                        }), Nf && (0, IZ.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Nf
                        })]
                      }), !HZ.current && (Sf = (0, IZ.jsxs)(IZ.Fragment, {
                        children: [(0, IZ.jsxs)("div", {
                          className: yZ()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !yf
                          }),
                          children: [eZ && (0, IZ.jsx)(es.k, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: WZ,
                            disabled: !rf || !DZ,
                            touchPressOn: "pointerup",
                            children: Af(sZ("respawnPage:playAgain"))
                          }), MZ && (0, IZ.jsx)(es.d, {
                            className: "RespawnPageButton",
                            onClick: pf,
                            padDefaultFocus: !eZ,
                            padBack: "sessionBasedGame:stayInLobby" === LZ,
                            disabled: !rf || !DZ,
                            touchPressOn: "pointerup",
                            children: Af(sZ(LZ))
                          }), !(0, Us.is99NightsCrazyGamesBundle)() && (0, IZ.jsx)(es.M, {
                            className: "RespawnPageButton",
                            onClick: ts.h,
                            disabled: !rf || !DZ,
                            touchPressOn: "pointerup",
                            children: Af(sZ("respawnPage:exitGame"))
                          })]
                        }), yf && (0, IZ.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, IZ.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: sZ("respawnPage:orTry")
                          }), (0, IZ.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: yf.map((ZZ => (0, IZ.jsx)(Ps.f, {
                              source: {
                                type: "game",
                                gameNameWithVariation: ZZ
                              },
                              disabled: !rf || !DZ,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, oZ.m)("inGameReplay"), aZ((0, Ws.d)(ZZ))
                              }
                            }, ZZ)))
                          })]
                        })]
                      }), AZ ? AZ(Sf, gZ) : Sf), gZ && (0, IZ.jsx)(ws, {})]
                    })
                  }), (0, IZ.jsx)("div", {
                    ref: BZ,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, IZ.jsx)("div", {
                  ref: wZ,
                  className: "RespawnBottom",
                  children: (0, QG.i)() && (0, IZ.jsx)(Ls.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: wZ
                    },
                    showing: hf,
                    keepsAd: of,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var Sf
      }));

    function qG(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, RZ.f)("connectedGame", (ZZ => ZZ.replay)) ? null : (0, GZ.createElement)(GZ.Fragment, null, fZ)
    }
    var zG = QZ(40033),
      hG = QZ(1770),
      oG = QZ(10630),
      nG = QZ(10621),
      JG = QZ(10618);

    function cG(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, IZ.jsx)("div", {
        className: "PostMatchTitleBand",
        children: fZ
      })
    }

    function bG(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        report: aZ,
        winningGroup: sZ
      } = fZ;
      if ("victory" === fZ.result) return (0, IZ.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: QZ("postMatch:victory")
      });
      const GZ = (0, oG.q)(fZ),
        pZ = null !== GZ && void 0 !== GZ ? GZ : fZ.winners[0];
      var yZ;
      if ("teamWin" === aZ.outcome && void 0 !== sZ && void 0 === GZ) return (0, IZ.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, IZ.jsx)(nG.i, {
          report: aZ,
          group: sZ
        }), " ", QZ(void 0 === (null === (yZ = aZ.teamLabels) || void 0 === yZ ? void 0 : yZ[sZ.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === aZ.outcome && void 0 !== pZ) {
        const ZZ = QZ("postMatch:playerWins", {
          name: pZ.name
        });
        return (0, IZ.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: AG(ZZ),
          children: ZZ
        })
      }
      return (0, IZ.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: QZ("draw" === aZ.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function AG(ZZ) {
      return {
        "--nameChars": Math.max([...ZZ].length, 1)
      }
    }

    function WG(ZZ) {
      let {
        report: fZ,
        skip: QZ
      } = ZZ;
      const aZ = (0, RZ.i)("players"),
        sZ = (0, GZ.useMemo)((() => {
          var ZZ;
          return (0, oG.g)(fZ, null !== (ZZ = aZ.localId) && void 0 !== ZZ ? ZZ : null)
        }), [fZ, aZ.localId]),
        pZ = sG(),
        rZ = GG();
      return (0, IZ.jsx)(As.e, {
        close: QZ,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: yZ()("PostMatchScreen", "PostMatchTitleScreen", `Result-${sZ.result}`, {
          WithBanners: pZ,
          WithSideBanner: pZ && rZ
        }),
        cameraKeeper: !0,
        children: (0, IZ.jsx)(cG, {
          children: (0, IZ.jsx)(bG, {
            view: sZ
          })
        })
      })
    }
    var SG = QZ(42908),
      LG = QZ(40045),
      eG = QZ(7091);
    const MG = (0, GZ.lazy)((() => (0, hG.e)(Promise.all([QZ.e(323), QZ.e(322)]).then((() => QZ(55088))), (ZZ => ZZ.PostMatchWinners)))),
      XG = (0, GZ.memo)((function() {
        var ZZ;
        const fZ = (0, nZ.i)("postMatchReport"),
          QZ = (0, aG.j)(),
          aZ = (0, zG.e)(),
          sZ = !0 === QZ && !aZ,
          [pZ, yZ] = (0, GZ.useState)(null),
          {
            isUiHidden: rZ
          } = (0, oZ.p)(["isUiHidden"]),
          NZ = null !== fZ && sZ && pZ !== fZ.matchKey && !rZ,
          gZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.matchKey) && void 0 !== ZZ ? ZZ : null,
          CZ = (0, GZ.useRef)({
            key: null,
            at: 0
          });
        null !== gZ && CZ.current.key !== gZ && (CZ.current = {
          key: gZ,
          at: performance.now()
        });
        const KZ = (0, nZ.i)("postMatchLobby"),
          vZ = (0, GZ.useRef)({
            lobby: null,
            at: 0
          });
        vZ.current.lobby !== KZ && (vZ.current = {
          lobby: KZ,
          at: performance.now()
        }), (0, GZ.useEffect)((() => {
          null === gZ ? (0, aG.h)() : (0, aG.e)(gZ)
        }), [gZ]), (0, GZ.useEffect)((() => {
          null !== gZ && void 0 !== QZ && (0, aG.i)(gZ, QZ)
        }), [gZ, QZ]), (0, LG.s)(NZ), (0, LG.e)(NZ);
        const {
          titleShowing: uZ,
          skip: qZ
        } = function(ZZ, fZ) {
          var QZ;
          const aZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.matchKey) && void 0 !== QZ ? QZ : null,
            sZ = (0, GZ.useRef)({
              key: null,
              at: 0
            });
          fZ && null !== aZ && sZ.current.key !== aZ && (sZ.current = {
            key: aZ,
            at: performance.now()
          });
          const pZ = null !== ZZ && (0, oG.o)(ZZ) && sZ.current.key === aZ ? sZ.current.at + oG.d : null,
            [yZ, rZ] = (0, GZ.useState)(null),
            NZ = null !== pZ && yZ !== pZ && performance.now() < pZ;
          return (0, GZ.useEffect)((() => {
            if (null === pZ || !NZ) return;
            const ZZ = setTimeout((() => {
              rZ(pZ)
            }), Math.max(pZ - performance.now(), 0));
            return () => {
              clearTimeout(ZZ)
            }
          }), [pZ, NZ]), {
            titleShowing: NZ,
            skip: () => {
              rZ(pZ)
            }
          }
        }(fZ, NZ);
        return (0, IZ.jsxs)(bs.b, {
          showing: NZ,
          globallyUniqueKey: "PostMatchScreen",
          children: [NZ && null !== fZ && uZ && (0, IZ.jsx)(WG, {
            report: fZ,
            skip: qZ
          }), NZ && null !== fZ && !uZ && (0, IZ.jsx)(EG, {
            report: fZ,
            arrivedAt: CZ.current.at,
            lobbyStartsAt: dG(KZ, vZ.current.at),
            close: () => {
              yZ(fZ.matchKey)
            }
          }, fZ.matchKey)]
        })
      }));

    function dG(ZZ, fZ) {
      if (null !== ZZ) return ZZ.neverStarts ? "never" : null === ZZ.startsInMs ? null : fZ + ZZ.startsInMs
    }

    function EG(ZZ) {
      let {
        report: fZ,
        arrivedAt: QZ,
        lobbyStartsAt: aZ,
        close: sZ
      } = ZZ;
      const pZ = (0, RZ.i)("players"),
        rZ = (0, GZ.useMemo)((() => {
          var ZZ;
          return (0, oG.g)(fZ, null !== (ZZ = pZ.localId) && void 0 !== ZZ ? ZZ : null)
        }), [fZ, pZ.localId]),
        NZ = (0, SG.h)("number" === typeof aZ ? aZ : QZ + 1e3 * fZ.secsUntilLobby),
        gZ = "number" === typeof aZ,
        [CZ] = (0, GZ.useState)((() => performance.now())),
        KZ = (0, GZ.useRef)({
          soon: gZ,
          at: 0
        });
      KZ.current.soon !== gZ && (KZ.current = {
        soon: gZ,
        at: performance.now()
      });
      const vZ = (0, LG.o)(CZ),
        uZ = (0, LG.p)(KZ.current.at),
        [qZ, zZ] = (0, GZ.useState)(!1),
        hZ = rZ.advanced.length > 0,
        nZ = sG(),
        JZ = GG(),
        {
          isTouchScreen: cZ
        } = (0, oZ.p)(["isTouchScreen"]),
        bZ = rZ.winners.length > 0 && !qZ,
        AZ = (0, GZ.useRef)(null),
        WZ = (0, GZ.useRef)(null);
      return function(ZZ, fZ) {
        (0, GZ.useEffect)((() => {
          const QZ = ZZ.current,
            aZ = fZ.current;
          if (!QZ || !aZ || "undefined" === typeof ResizeObserver) return;
          const sZ = new ResizeObserver((() => {
            QZ.style.setProperty("--postMatchHeaderSide", `${Math.floor(aZ.getBoundingClientRect().height)}px`)
          }));
          return sZ.observe(aZ, {
            box: "border-box"
          }), () => {
            sZ.disconnect()
          }
        }), [ZZ, fZ])
      }(AZ, WZ), (0, IZ.jsx)(As.e, {
        close: sZ,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: yZ()("PostMatchScreen", `Result-${rZ.result}`, {
          WithBanners: nZ,
          WithSideBanner: nZ && JZ,
          TouchScreen: cZ
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, IZ.jsxs)("div", {
          className: "PostMatchLayout",
          ref: AZ,
          children: [(0, IZ.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, IZ.jsx)(HG, {
              view: rZ
            }), bZ && (0, IZ.jsx)(GZ.Suspense, {
              fallback: null,
              children: (0, IZ.jsx)(MG, {
                view: rZ
              })
            }), (0, IZ.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: WZ,
              children: ["never" !== aZ && (0, IZ.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === aZ ? (0, IZ.jsx)(iG, {}) : (0, IZ.jsx)(tG, {
                  seconds: NZ
                })
              }), (0, IZ.jsx)(UG, {
                enabled: vZ,
                settled: uZ,
                close: sZ,
                inLobby: void 0 !== aZ,
                startingSoon: gZ,
                advancedToggle: hZ ? {
                  open: qZ,
                  toggle: () => {
                    zZ(!qZ)
                  }
                } : null
              }), (0, IZ.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: eG.e
              })]
            })]
          }), (0, IZ.jsx)(JG.f, {
            report: fZ,
            view: rZ,
            advancedOpen: qZ
          })]
        })
      })
    }

    function tG(ZZ) {
      let {
        seconds: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)();
      return (0, IZ.jsx)(IZ.Fragment, {
        children: QZ("postMatch:nextGameIn", {
          seconds: String(fZ)
        })
      })
    }

    function iG() {
      const {
        t: ZZ
      } = (0, cZ.J)();
      return (0, IZ.jsx)(IZ.Fragment, {
        children: ZZ("clientGameLobby:waiting")
      })
    }

    function HG(ZZ) {
      var fZ;
      let {
        view: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, cZ.J)(), {
        report: sZ,
        result: GZ
      } = QZ, pZ = QZ.winningGroup;
      return (0, IZ.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, IZ.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: aZ(JG.b[GZ])
        }), (0, IZ.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== sZ.headline && (0, IZ.jsx)(gZ.c, {
            text: sZ.headline
          }), null === sZ.headline && void 0 !== pZ && (0, IZ.jsxs)("span", {
            children: [(0, IZ.jsx)(nG.i, {
              report: sZ,
              group: pZ
            }), " ", aZ(void 0 === (null === (fZ = sZ.teamLabels) || void 0 === fZ ? void 0 : fZ[pZ.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === sZ.headline && void 0 === pZ && !sZ.teams && (0, IZ.jsx)(PG, {
            view: QZ
          })]
        })]
      })
    }

    function PG(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        local: aZ
      } = fZ, sZ = fZ.rows.filter((ZZ => !0 !== ZZ.left)), GZ = sZ.find((ZZ => ZZ.won)), pZ = sZ.filter((ZZ => !ZZ.isLocal));
      if (null !== aZ && aZ.won) {
        var yZ, rZ;
        if (2 === sZ.length) return (0, IZ.jsx)("span", {
          children: QZ("postMatch:youBeat", {
            name: null !== (yZ = null === (rZ = pZ[0]) || void 0 === rZ ? void 0 : rZ.name) && void 0 !== yZ ? yZ : ""
          })
        });
        if (sZ.length < 2) return null
      }
      return null !== aZ && sZ.length > 2 && (0, oG.h)(fZ.report) ? (0, IZ.jsxs)("span", {
        children: [QZ("postMatch:yourPlace", {
          place: String((0, oG.l)(aZ)),
          count: String(fZ.rows.length)
        }), !aZ.won && void 0 !== GZ && ` \xb7 ${QZ("postMatch:playerWins",{name:GZ.name})}`]
      }) : void 0 !== GZ ? (0, IZ.jsx)("span", {
        children: QZ("postMatch:playerWins", {
          name: GZ.name
        })
      }) : null
    }

    function UG(ZZ) {
      let {
        enabled: fZ,
        settled: QZ,
        close: aZ,
        inLobby: sZ,
        startingSoon: GZ,
        advancedToggle: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, cZ.J)(), rZ = (0, rG.d)(), NZ = (0, nZ.i)("usePlayAgainButton");
      return (0, IZ.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== pZ && (0, IZ.jsxs)(es.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: pZ.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: pZ.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, IZ.jsx)(iZ.d, {
            name: pZ.open ? "arrow-left" : "list"
          }), " ", yZ(pZ.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), GZ && (0, IZ.jsx)(es.k, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            QZ && (yG(), aZ())
          },
          analyticsClick: QZ ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !fZ,
          touchPressOn: "pointerup",
          children: yZ("postMatch:playInLobby")
        }), !GZ && (0, IZ.jsx)(es.d, {
          className: "PostMatchAction",
          onClick: () => {
            QZ && (sZ && yG(), aZ())
          },
          analyticsClick: QZ ? {
            id: "post_match.stay",
            value: sZ ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !NZ,
          padBack: !sZ,
          disabled: !fZ,
          touchPressOn: "pointerup",
          children: yZ("sessionBasedGame:stayInLobby")
        }), !GZ && NZ && (0, IZ.jsx)(es.k, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: QZ ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            QZ && rZ()
          },
          disabled: !fZ,
          touchPressOn: "pointerup",
          children: yZ("respawnPage:playAgain")
        }), (0, Us.is99NightsCrazyGamesBundle)() ? (0, IZ.jsx)(es.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            fZ && QZ && (0, ts.h)()
          },
          padDestructive: !0,
          children: yZ("homePage:backToGames")
        }) : (0, IZ.jsx)(es.M, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: QZ ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            QZ && (0, ts.h)()
          },
          disabled: !fZ,
          touchPressOn: "pointerup",
          children: yZ("respawnPage:exitGame")
        })]
      })
    }
    QZ(39768);
    var kG = QZ(42913),
      VG = QZ(42922),
      DG = QZ(39747),
      YG = QZ(39762);
    const OG = (0, GZ.memo)((function() {
      var ZZ;
      const {
        isTouchScreen: fZ,
        clientEscMenuOptions: QZ,
        scriptedCameraFacing: aZ,
        crosshairShownOverride: sZ,
        crosshairGameView: pZ
      } = (0, oZ.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), yZ = (0, nZ.i)("gunshotOrigin"), rZ = (0, GZ.useRef)(null), gZ = (0, GZ.useRef)(!1), [CZ, KZ] = (0, GZ.useState)(FG);
      (0, NZ.i)("cameraZoomSet", KZ), (0, GZ.useEffect)((() => {
        KZ(FG())
      }), []);
      const vZ = (0, RZ.i)("heldItemAim"),
        uZ = (0, ZQ.n)(),
        qZ = (0, nZ.i)("_spectatorHud"),
        zZ = null !== (ZZ = null === qZ || void 0 === qZ ? void 0 : qZ.watchingId) && void 0 !== ZZ ? ZZ : null,
        hZ = !0 === (null === qZ || void 0 === qZ ? void 0 : qZ.close),
        JZ = null === qZ || void 0 === qZ ? void 0 : qZ.viewedCrosshair,
        cZ = null === qZ || void 0 === qZ ? void 0 : qZ.holdsGun,
        bZ = (0, GZ.useMemo)((() => function(ZZ, fZ) {
          if (null === ZZ || void 0 === ZZ || null === ZZ.watchingId || !ZZ.close) return null;
          const QZ = void 0 === ZZ.viewedCrosshair ? null : (0, Bf.g)(ZZ.viewedCrosshair);
          return {
            settings: null !== QZ && void 0 !== QZ ? QZ : fZ,
            gun: !0 === ZZ.holdsGun
          }
        }({
          watchingId: zZ,
          close: hZ,
          viewedCrosshair: JZ,
          holdsGun: cZ
        }, uZ)), [zZ, hZ, JZ, cZ, uZ]),
        AZ = null === bZ ? vZ.gun : bZ.gun,
        WZ = null === bZ ? uZ : bZ.settings,
        SZ = (0, GZ.useRef)(WZ);
      SZ.current = WZ;
      const LZ = (0, GZ.useRef)(!0);
      LZ.current = null === bZ;
      const [eZ, MZ] = (0, GZ.useState)(!1);
      (0, GZ.useEffect)((() => (0, VG.h)("crosshairAccuracy", jG)), []), (0, NZ.i)("mouseState", (ZZ => {
        var fZ;
        let {
          isDown: QZ
        } = ZZ;
        const aZ = QZ && LZ.current;
        gZ.current = aZ, null === (fZ = rZ.current) || void 0 === fZ || fZ.call(rZ, aZ), "shapes" === SZ.current.style && MZ(aZ)
      }));
      const XZ = (0, DG.f)(fZ, QZ.touchActionButtons),
        dZ = (0, kG.c)(pZ, sZ);
      if (null !== bZ) {
        if (!1 === dZ) return null
      } else {
        if (!(null !== dZ && void 0 !== dZ ? dZ : (0, kG.h)(vZ, CZ > 1, XZ, yZ))) return null;
        if ("movement" === aZ || "cursor" === aZ) return null
      }
      return (0, IZ.jsxs)(IZ.Fragment, {
        children: [AZ && (0, IZ.jsx)(Qp, {
          custom: WZ.forGuns && "shapes" === WZ.style ? WZ : null,
          touch: fZ,
          watched: null !== bZ
        }), !AZ && (0, IZ.jsx)(YG.b, {
          settings: WZ,
          touch: fZ,
          pressRef: rZ,
          pressed: "shapes" === WZ.style ? eZ : gZ.current
        })]
      })
    }));

    function FG() {
      return vZ.gameBridge.lookup("cameraZoom", null)
    }
    const TG = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      RG = {
        current: null
      },
      mG = {
        current: null
      };
    let lG = 0,
      xG = 0,
      wG = !1;

    function jG(ZZ) {
      xG = ZZ, TG[0].current || RG.current || mG.current ? fp(BG()) : lG = ZZ
    }

    function BG() {
      return wG ? 0 : xG
    }

    function Zp(ZZ) {
      return ((0, kG.e)(ZZ) - (0, kG.e)(0)) * window.innerHeight / 100
    }

    function fp(ZZ) {
      var fZ;
      if (null === (fZ = mG.current) || void 0 === fZ || fZ.call(mG, Zp(ZZ)), TG[0].current) {
        const fZ = `${(0,kG.e)(ZZ)}vh`;
        TG[0].current.style.transform = `translateX(calc(0px - ${fZ}))`, TG[1].current.style.transform = `translateX(calc(0px + ${fZ}))`, TG[2].current.style.transform = `translateY(calc(0px - ${fZ}))`, TG[3].current.style.transform = `translateY(calc(0px + ${fZ}))`
      }
      RG.current && (RG.current.style.filter = `blur(${Math.round(ZZ/10)}px)`)
    }

    function Qp(ZZ) {
      let {
        custom: fZ,
        touch: QZ,
        watched: aZ
      } = ZZ;
      const sZ = (0, NZ.k)("aimingOverlay", "none"),
        pZ = "1.2vh",
        yZ = "0.3vh";
      (0, GZ.useEffect)((() => {
        lG && !wG && fp(lG)
      }), []);
      const rZ = (0, GZ.useRef)(null !== fZ),
        gZ = (0, GZ.useRef)(!1);
      return (0, GZ.useLayoutEffect)((() => {
        var ZZ;
        (wG = aZ, fZ) ? null === (ZZ = mG.current) || void 0 === ZZ || ZZ.call(mG, Zp(BG())): (rZ.current || aZ || gZ.current) && fp(BG());
        rZ.current = null !== fZ, gZ.current = aZ
      }), [fZ, aZ]), (0, GZ.useLayoutEffect)((() => () => {
        wG = !1
      }), []), (0, IZ.jsxs)(IZ.Fragment, {
        children: ["sniper" === sZ && (0, IZ.jsxs)("div", {
          ref: RG,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, IZ.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, IZ.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, IZ.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, IZ.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, IZ.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === sZ ? 0 : 1
          },
          children: [fZ && (0, IZ.jsx)(YG.b, {
            settings: fZ,
            touch: QZ,
            spreadRef: mG
          }), !fZ && (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pZ,
                height: yZ,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: TG[0]
            }), (0, IZ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pZ,
                height: yZ,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: TG[1]
            }), (0, IZ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: yZ,
                height: pZ,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: TG[2]
            }), (0, IZ.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: yZ,
                height: pZ,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: TG[3]
            })]
          })]
        })]
      })
    }
    const ap = [{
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
      sp = [{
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
      Gp = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      pp = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      yp = (0, GZ.memo)((function() {
        const ZZ = (0, GZ.useRef)(null),
          fZ = (0, GZ.useRef)(null);

        function QZ(QZ) {
          var aZ;
          let {
            qa: sZ,
            screenPos: GZ
          } = QZ;
          const pZ = ZZ.current;
          null === (aZ = fZ.current) || void 0 === aZ || aZ.cancel(), pZ.classList.remove("HitmarkerCrit"), GZ ? (pZ.style.left = `${GZ.x}%`, pZ.style.top = `${GZ.y}%`) : (pZ.style.left = "50%", pZ.style.top = "50%"), pZ.style.rotate = 16 * (Math.random() - .5) + "deg", sZ && pZ.classList.add("HitmarkerCrit");
          const yZ = pZ.animate(sZ ? sp : ap, sZ ? pp : Gp);
          fZ.current = yZ, yZ.onfinish = () => {
            pZ.classList.remove("HitmarkerCrit")
          }
        }
        return (0, NZ.i)("localGunHitmarker", (ZZ => {
          let {
            qa: fZ
          } = ZZ;
          QZ({
            qa: fZ
          })
        })), (0, NZ.i)("yourAttackHit", (ZZ => {
          let {
            qa: fZ,
            screenPos: aZ
          } = ZZ;
          QZ({
            qa: fZ,
            screenPos: oZ.e.get("isTouchScreen") ? aZ : void 0
          })
        })), (0, NZ.i)("sendHitmarker", (ZZ => {
          let {
            qa: fZ,
            screenPos: aZ
          } = ZZ;
          QZ({
            qa: fZ,
            screenPos: aZ
          })
        })), (0, IZ.jsxs)("div", {
          ref: ZZ,
          className: "Hitmarker",
          children: [(0, IZ.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, IZ.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, IZ.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, IZ.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var rp = QZ(13345);

    function Np() {
      const ZZ = (0, GZ.useRef)(!0);
      return (0, NZ.i)("localBlockMined", (() => {
        lQ.f.play("blockMined")
      })), (0, NZ.i)("yourAttackHit", (0, rp.q)((() => {
        lQ.f.play("hitLanded")
      }))), (0, NZ.i)("localGunHitmarker", (() => {
        lQ.f.play("hitLanded")
      })), (0, NZ.i)("damagedByOtherPlayer", (0, rp.q)((() => {
        lQ.f.play("damageTaken")
      }))), (0, RZ.c)("localPlayerAliveSet", (fZ => {
        !fZ && ZZ.current && lQ.f.play("death"), ZZ.current = fZ
      })), null
    }
    var gp = QZ(4656),
      Ip = QZ.n(gp),
      Cp = QZ(2701),
      Kp = QZ(2685),
      vp = QZ(6709),
      qp = QZ(39836);
    const zp = OZ.jd ? 7e7 : 7e3,
      hp = Ip()("#ffffff").alpha(.5).string();

    function op(ZZ) {
      const fZ = (0, vp.d)(ZZ);
      return void 0 !== fZ && "Gun" === (0, qp.itemTypeOf)(fZ)
    }

    function np(ZZ) {
      if (!ZZ) return console.error(`Killfeed colour was ${ZZ}`), null;
      try {
        return Ip()(ZZ)
      } catch {
        return console.warn(`Killfeed colour ${ZZ} is not a colour`), null
      }
    }

    function Jp(ZZ) {
      return (0, rp.i)(ZZ.id, (() => ZZ.local))
    }
    const cp = "MeasuringRows",
      bp = "OverTouchKeys";
    const Ap = (0, GZ.memo)((function() {
        const {
          t: ZZ
        } = (0, cZ.J)(), fZ = (0, GZ.useRef)([]), QZ = (0, UZ.b)(), [aZ, sZ] = (0, GZ.useState)(null), pZ = function(ZZ) {
          const [fZ, QZ] = (0, GZ.useState)(0), aZ = (0, GZ.useCallback)((ZZ => {
            const fZ = () => {
                var fZ, aZ, sZ, GZ;
                ZZ.classList.add(cp);
                const pZ = [...ZZ.querySelectorAll(":scope > .IndividualKillWrapper")].map((ZZ => ZZ.getBoundingClientRect()));
                ZZ.classList.remove(cp);
                const yZ = null !== (fZ = null === (aZ = pZ[0]) || void 0 === aZ ? void 0 : aZ.top) && void 0 !== fZ ? fZ : 0,
                  rZ = null !== (sZ = null === (GZ = pZ.at(-1)) || void 0 === GZ ? void 0 : GZ.bottom) && void 0 !== sZ ? sZ : 0,
                  NZ = [];
                let gZ = 1 / 0,
                  IZ = -1 / 0;
                for (let ZZ = pZ.length - 1; ZZ >= 0; ZZ--) gZ = Math.min(gZ, pZ[ZZ].left), IZ = Math.max(IZ, pZ[ZZ].right), NZ[ZZ] = {
                  left: gZ,
                  right: IZ
                };
                let CZ = 0;
                for (; CZ < pZ.length;) {
                  const ZZ = (0, uf.i)(NZ[CZ].left, NZ[CZ].right, yZ);
                  if (null === ZZ || rZ - (pZ[CZ].top - yZ) <= ZZ - uf.d) break;
                  CZ++
                }
                QZ(CZ)
              },
              aZ = document.querySelector(gG.m),
              sZ = new ResizeObserver(fZ);
            return aZ && sZ.observe(aZ), fZ(), {
              layout: fZ,
              clear: () => {
                sZ.disconnect(), QZ(0)
              }
            }
          }), []), sZ = (0, uf.r)(ZZ, aZ);
          return (0, GZ.useLayoutEffect)((() => {
            sZ()
          })), (0, NZ.i)(gG.h, sZ), fZ
        }(aZ), {
          isTouchScreen: rZ
        } = (0, oZ.p)(["isTouchScreen"]), gZ = (0, EQ.d)("experimentalNewHud") && rZ;
        (0, NZ.i)(af.f, QZ), (0, RZ.c)("kill", (function(aZ) {
          var sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ;
          const {
            killer: uZ,
            victim: qZ,
            withItem: zZ,
            killstreak: hZ
          } = aZ, oZ = fZ.current;
          if (oZ.length >= 3) {
            const ZZ = oZ.shift();
            clearTimeout(ZZ.timeout)
          }
          const nZ = vZ.gameBridge.latest("hiddenPlayerNames"),
            JZ = (0, af.i)(),
            cZ = np(uZ.colour),
            bZ = np(qZ.colour),
            AZ = {
              deadName: ks(qZ, ZZ),
              killerName: ks(uZ, ZZ),
              isFriend: {
                killer: (0, Cp.e)(uZ.realName, nZ),
                dead: (0, Cp.e)(qZ.realName, nZ)
              },
              withItem: zZ,
              wasHeadshot: null !== uZ.id && null !== qZ.id && null !== (sZ = null === JZ || void 0 === JZ || null === (GZ = JZ.headshot) || void 0 === GZ ? void 0 : GZ.call(JZ, uZ.id, qZ.id)) && void 0 !== sZ && sZ,
              killstreakLabel: hZ >= 2 && null !== (pZ = null === JZ || void 0 === JZ || null === (yZ = JZ.streakLabel) || void 0 === yZ ? void 0 : yZ.call(JZ, hZ)) && void 0 !== pZ ? pZ : null,
              killstreak: hZ,
              isLocal: Jp(uZ) || Jp(qZ),
              timeout: setTimeout((() => {
                oZ.shift(), QZ()
              }), zp),
              reactId: `${null!==(rZ=uZ.id)&&void 0!==rZ?rZ:uZ.shownName}|${null!==(NZ=qZ.id)&&void 0!==NZ?NZ:qZ.shownName}|${Date.now()}`,
              kill: aZ,
              arrivedAt: performance.now(),
              killerBackground: null !== (gZ = null === cZ || void 0 === cZ ? void 0 : cZ.alpha(.5).string()) && void 0 !== gZ ? gZ : hp,
              deadBackground: null !== (IZ = null === bZ || void 0 === bZ ? void 0 : bZ.alpha(.5).string()) && void 0 !== IZ ? IZ : hp,
              killerColour: null !== (CZ = null === cZ || void 0 === cZ ? void 0 : cZ.string()) && void 0 !== CZ ? CZ : null,
              deadColour: null !== (KZ = null === bZ || void 0 === bZ ? void 0 : bZ.string()) && void 0 !== KZ ? KZ : null
            };
          oZ.push(AZ), QZ()
        })), (0, GZ.useEffect)((() => {
          const ZZ = fZ.current;
          return () => {
            for (; ZZ.length > 0;) {
              const {
                timeout: fZ
              } = ZZ.pop();
              clearTimeout(fZ)
            }
          }
        }), []);
        const CZ = (0, af.i)(),
          KZ = new Set(fZ.current.slice(0, pZ).map((ZZ => {
            let {
              reactId: fZ
            } = ZZ;
            return fZ
          })));
        return (0, IZ.jsx)("div", {
          ref: sZ,
          className: yZ()("Killfeed", {
            TouchLarge: gZ
          }),
          children: fZ.current.map((ZZ => {
            var fZ, QZ, aZ;
            let {
              kill: sZ,
              arrivedAt: GZ,
              deadName: pZ,
              killerName: rZ,
              withItem: NZ,
              wasHeadshot: gZ,
              killstreak: vZ,
              killstreakLabel: uZ,
              isLocal: qZ,
              killerBackground: zZ,
              deadBackground: hZ,
              killerColour: oZ,
              deadColour: nZ,
              reactId: JZ,
              isFriend: cZ
            } = ZZ;
            const bZ = null !== (fZ = null === CZ || void 0 === CZ || null === (QZ = CZ.mark) || void 0 === QZ ? void 0 : QZ.call(CZ, sZ, GZ)) && void 0 !== fZ ? fZ : null;
            return (0, IZ.jsxs)(Ss.d, {
              level: 3,
              className: yZ()("IndividualKillWrapper SmallTextLight", null === bZ || void 0 === bZ ? void 0 : bZ.className, {
                Local: qZ,
                [bp]: KZ.has(JZ)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${zZ} calc(100% - 10rem), ${hZ} 100%)`,
                "--killfeedKillerColour": null !== oZ && void 0 !== oZ ? oZ : void 0,
                "--killfeedDeadColour": null !== nZ && void 0 !== nZ ? nZ : void 0
              },
              children: [vZ >= 2 && null === uZ && (0, IZ.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, OZ.E)(vZ)
              }), (0, IZ.jsx)("div", {
                className: "KillfeedKillerName",
                children: rZ
              }), cZ.killer && (0, IZ.jsx)(Kp.b, {}), null !== uZ && (0, IZ.jsx)("div", {
                className: "KillfeedKillstreak",
                children: uZ
              }), (0, IZ.jsx)("div", {
                className: yZ()("KillfeedItem", {
                  Gun: op(NZ)
                }),
                children: (0, IZ.jsx)(EZ.d, {
                  itemName: NZ,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), gZ ? (0, IZ.jsx)(iZ.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === bZ || void 0 === bZ ? void 0 : bZ.tag) && (0, IZ.jsx)("div", {
                className: "KillfeedTag",
                children: bZ.tag
              }), (0, IZ.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (aZ = null === bZ || void 0 === bZ ? void 0 : bZ.victimName) && void 0 !== aZ ? aZ : pZ
              }), cZ.dead && (0, IZ.jsx)(Kp.b, {})]
            }, JZ)
          }))
        })
      })),
      Wp = [Sp()];

    function Sp() {
      return {
        source: null,
        direction: null,
        xfZ: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Lp(ZZ) {
      return Wp.find((fZ => null !== fZ.source && fZ.source === ZZ))
    }

    function ep(ZZ) {
      clearTimeout(ZZ.timeout), ZZ.source = null, ZZ.direction = null, ZZ.writtenAngle = null, ZZ.xfZ && (ZZ.xfZ.style.rotate = "")
    }
    const Mp = (0, GZ.memo)((function() {
      const [, ZZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
      return (0, NZ.i)("damagedByOtherPlayer", (fZ => {
        let {
          yQ: QZ,
          direction: aZ
        } = fZ;
        const sZ = QZ || "nonDirectional",
          GZ = function(ZZ) {
            var fZ;
            const QZ = null !== (fZ = Lp(ZZ)) && void 0 !== fZ ? fZ : Wp.find((ZZ => null === ZZ.source));
            if (QZ) return QZ;
            const aZ = {
              source: null,
              direction: null,
              xfZ: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Wp.push(aZ), aZ
          }(sZ);
        clearTimeout(GZ.timeout), GZ.source = sZ, GZ.direction = aZ, GZ.timeout = setTimeout((() => {
          ep(GZ), ZZ()
        }), 800), ZZ()
      })), (0, RZ.c)("kill", (fZ => {
        let {
          killer: QZ,
          victim: aZ
        } = fZ;
        const sZ = (0, rp.i)(QZ.id, (() => QZ.local)) && Lp(aZ.id);
        sZ && (ep(sZ), ZZ())
      })), (0, GZ.useEffect)((() => {
        const ZZ = (0, VG.h)("turnDamageIndicators", Xp);
        return () => {
          ZZ(), Wp.forEach(ep)
        }
      }), []), (0, IZ.jsx)("div", {
        className: "DirectionalDamage",
        children: Wp.map(((ZZ, fZ) => (0, IZ.jsx)("div", {
          ref: fZ => {
            ZZ.xfZ = fZ
          },
          className: yZ()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, If.I)(ZZ.direction),
            DamageIndicatorIdle: null === ZZ.source
          })
        }, fZ)))
      })
    }));

    function Xp(ZZ) {
      for (const fZ of Wp) {
        if (null === fZ.source || (0, If.I)(fZ.direction)) continue;
        const QZ = fZ.direction - ZZ;
        QZ !== fZ.writtenAngle && (fZ.writtenAngle = QZ, fZ.xfZ.style.rotate = `${QZ}rad`)
      }
    }
    var dp = QZ(42924),
      Ep = QZ(42928);
    const tp = 20 * Math.PI / 180,
      ip = new Map,
      Hp = 25 * Math.PI / 180,
      Pp = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        xfZ: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Up = null,
      kp = null,
      Vp = [];

    function Dp(ZZ) {
      const fZ = "combat" === ZZ.kind || "explosion" === ZZ.kind,
        QZ = null !== kp && null !== ZZ.writtenAngle && function(ZZ, fZ, QZ, aZ) {
          const sZ = fZ.width / 3.8,
            GZ = (aZ ? .7 : .35) * sZ + 1,
            pZ = (aZ ? .175 : .1) * sZ + 1,
            yZ = fZ.width / 2 - pZ,
            rZ = Math.sin(ZZ),
            NZ = Math.cos(ZZ),
            gZ = fZ.left + fZ.width / 2 + rZ * yZ,
            IZ = fZ.top + fZ.height / 2 - NZ * yZ,
            CZ = Math.abs(NZ) * GZ + Math.abs(rZ) * pZ,
            KZ = Math.abs(rZ) * GZ + Math.abs(NZ) * pZ;
          return QZ.some((ZZ => gZ + CZ > ZZ.left - 2 && gZ - CZ < ZZ.right + 2 && IZ + KZ > ZZ.top - 2 && IZ - KZ < ZZ.bottom + 2))
        }(ZZ.writtenAngle, kp, Vp, fZ);
      QZ !== ZZ.away && ZZ.xfZ && (ZZ.away = QZ, ZZ.xfZ.classList.toggle("SoundCueAway", QZ))
    }
    let Yp = 0;

    function Op(ZZ) {
      var fZ;
      clearTimeout(ZZ.timeout), null === (fZ = ZZ.fade) || void 0 === fZ || fZ.cancel(), ZZ.fade = null, ZZ.kind = null, ZZ.writtenAngle = null, ZZ.away = !1, ZZ.xfZ && (ZZ.xfZ.className = "SoundCue SoundCueIdle", ZZ.xfZ.style.rotate = "")
    }

    function Fp(ZZ, fZ) {
      var QZ, aZ, sZ;
      const GZ = performance.now();
      if (Math.abs((0, dp.x)(Yp, fZ)) < tp || GZ - (null !== (QZ = ip.get(ZZ)) && void 0 !== QZ ? QZ : -1 / 0) < 250) return;
      ip.set(ZZ, GZ), null === (aZ = Up) || void 0 === aZ || aZ();
      const pZ = function(ZZ, fZ) {
          const QZ = Pp.find((QZ => QZ.kind === ZZ && Math.abs((0, dp.x)(QZ.direction, fZ)) < Hp));
          if (QZ) return QZ;
          return Pp.find((ZZ => null === ZZ.kind)) || Pp.reduce(((ZZ, fZ) => fZ.shownAt < ZZ.shownAt ? fZ : ZZ))
        }(ZZ, fZ),
        yZ = pZ.xfZ;
      yZ && (clearTimeout(pZ.timeout), null === (sZ = pZ.fade) || void 0 === sZ || sZ.cancel(), pZ.kind = ZZ, pZ.direction = fZ, pZ.shownAt = GZ, yZ.className = `SoundCue SoundCue-${ZZ}`, pZ.away = !1, Tp(pZ, Yp), Dp(pZ), pZ.fade = yZ.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), pZ.timeout = setTimeout((() => {
        Op(pZ)
      }), 1200))
    }

    function Tp(ZZ, fZ) {
      const QZ = ZZ.direction - fZ;
      QZ !== ZZ.writtenAngle && ZZ.xfZ && (ZZ.writtenAngle = QZ, ZZ.xfZ.style.rotate = `${QZ}rad`, Dp(ZZ))
    }

    function Rp(ZZ) {
      Yp = ZZ;
      for (const fZ of Pp) null !== fZ.kind && Tp(fZ, ZZ)
    }
    const mp = (0, GZ.memo)((function() {
        const ZZ = (0, GZ.useRef)(null);
        return (0, GZ.useEffect)((() => {
          const fZ = ZZ.current,
            QZ = () => {
              const {
                anywhere: ZZ,
                boxes: QZ
              } = (0, rs.b)();
              fZ.classList.toggle("SoundDirectionsHidden", ZZ), kp = fZ.getBoundingClientRect(), Vp = QZ;
              for (const fZ of Pp) Dp(fZ)
            };
          let aZ = 0;
          const sZ = () => {
            cancelAnimationFrame(aZ), aZ = requestAnimationFrame((() => {
              aZ = requestAnimationFrame(QZ)
            }))
          };
          QZ(), Up = QZ, window.addEventListener("resize", sZ);
          const GZ = (0, rs.f)(QZ),
            pZ = new ResizeObserver(QZ);
          return pZ.observe(fZ), () => {
            pZ.disconnect(), GZ(), window.removeEventListener("resize", sZ), cancelAnimationFrame(aZ), Up = null, kp = null, Vp = []
          }
        }), []), (0, GZ.useEffect)((() => {
          const ZZ = (0, VG.h)("turnSoundCues", Rp),
            fZ = (0, Ep.b)(Fp);
          return () => {
            fZ(), ZZ(), Pp.forEach(Op), ip.clear()
          }
        }), []), (0, IZ.jsx)("div", {
          ref: ZZ,
          className: "SoundDirections",
          children: Pp.map(((ZZ, fZ) => (0, IZ.jsx)("div", {
            ref: fZ => {
              ZZ.xfZ = fZ
            },
            className: "SoundCue SoundCueIdle"
          }, fZ)))
        })
      })),
      lp = (0, GZ.memo)((function() {
        const {
          clientEscMenuOptions: ZZ
        } = (0, oZ.p)(["clientEscMenuOptions"]);
        return ZZ.showSoundDirections ? (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)(mp, {}), (0, IZ.jsx)(xp, {})]
        }) : null
      })),
      xp = (0, GZ.memo)((function() {
        const [ZZ, fZ] = (0, GZ.useState)((() => {
          var ZZ;
          return null === (ZZ = vZ.gameBridge.latest("localPlayerAlive")) || void 0 === ZZ || ZZ
        }));
        return (0, RZ.c)("localPlayerAliveSet", fZ), (0, rs.d)(!ZZ), null
      }));
    var wp = QZ(42150);
    const jp = (0, GZ.memo)((function() {
      const {
        clientEscMenuOptions: ZZ
      } = (0, oZ.p)(["clientEscMenuOptions"]), fZ = ZZ.showTeamSymbols;
      return (0, GZ.useEffect)((() => {
        (0, wp.f)(fZ)
      }), [fZ]), null
    }));
    var Bp = QZ(6823),
      Zy = QZ(42932),
      fy = QZ(1614);
    const Qy = {},
      ay = (0, GZ.memo)((function() {
        const ZZ = (0, GZ.useRef)({}),
          [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
        (0, NZ.i)("setDirectionArrow", (QZ => {
          let {
            id: aZ,
            position: sZ,
            style: GZ,
            text: pZ,
            hf: yZ
          } = QZ;
          const rZ = ZZ.current,
            NZ = GZ || Qy,
            gZ = pZ,
            IZ = rZ[aZ];
          if (!IZ) return rZ[aZ] = {
            position: sZ,
            style: NZ,
            text: gZ,
            shouldShowDistance: yZ,
            xfZ: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void fZ();
          const CZ = !gs()(IZ.style, NZ) || !gs()(IZ.text, gZ) || IZ.shouldShowDistance !== yZ;
          IZ.position = sZ, IZ.style = NZ, IZ.text = gZ, IZ.shouldShowDistance = yZ, CZ && fZ()
        })), (0, NZ.i)("clearDirectionArrow", (QZ => {
          let {
            id: aZ
          } = QZ;
          const sZ = ZZ.current;
          if (null === aZ)
            for (const ZZ in sZ) delete sZ[ZZ];
          else delete sZ[aZ];
          fZ()
        })), (0, GZ.useEffect)((() => {
          const fZ = ZZ.current,
            QZ = (0, fy.fb)((() => {
              ! function(ZZ) {
                const fZ = vZ.gameBridge.lookup("localPos", null),
                  QZ = Bp.d - sy,
                  aZ = (0, Bp.l)() - sy;
                for (const sZ in ZZ) {
                  const GZ = ZZ[sZ];
                  if (!GZ.xfZ) continue;
                  const pZ = vZ.gameBridge.lookup("screenPos", GZ.position),
                    yZ = pZ.x - 50,
                    rZ = pZ.y - 50;
                  pZ.x === GZ.lastScreenX && pZ.y === GZ.lastScreenY || (GZ.lastScreenX = pZ.x, GZ.lastScreenY = pZ.y, GZ.xfZ.style.translate = `${pZ.x}vw ${pZ.y}vh`, GZ.chevronElement && (GZ.chevronElement.style.rotate = `${OZ.d.fastATan2(rZ,yZ)}rad`));
                  const NZ = Math.abs(yZ) < QZ && Math.abs(rZ) < aZ;
                  if (NZ !== GZ.onScreen && (GZ.onScreen = NZ, GZ.xfZ.classList.toggle("DirectionArrowOnScreen", NZ)), GZ.shouldShowDistance && GZ.distanceElement) {
                    const ZZ = GZ.position[0] - fZ[0],
                      QZ = GZ.position[1] - fZ[1],
                      aZ = GZ.position[2] - fZ[2],
                      sZ = Math.round(Math.sqrt(ZZ * ZZ + QZ * QZ + aZ * aZ));
                    (-1 === GZ.lastRenderedDist || (0, Zy.e)(sZ, GZ.lastRenderedDist, GZ.lastDistUpdateTime)) && (GZ.distanceElement.textContent = `${sZ}m`, GZ.lastRenderedDist = sZ, GZ.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(fZ)
            }));
          return () => {
            QZ();
            for (const ZZ in fZ) delete fZ[ZZ]
          }
        }), []);
        const QZ = ZZ.current;
        return (0, IZ.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(QZ).map((ZZ => {
            var fZ;
            let [aZ, sZ] = ZZ;
            const GZ = null !== (fZ = (0, FZ.uc)(sZ.style)) && void 0 !== fZ ? fZ : "#ffffff";
            return (0, IZ.jsxs)("div", {
              ref: ZZ => {
                QZ[aZ] && (QZ[aZ].xfZ = ZZ)
              },
              className: "DirectionArrow",
              style: {
                fontSize: sZ.style.fontSize,
                opacity: sZ.style.opacity
              },
              children: [(0, IZ.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: ZZ => {
                  QZ[aZ] && (QZ[aZ].chevronElement = ZZ)
                },
                children: [(0, IZ.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, IZ.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, IZ.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, IZ.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, IZ.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: GZ
                    }
                  }), (0, IZ.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: GZ
                    }
                  })]
                })]
              }), (0, IZ.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: GZ,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${GZ}`
                }
              }), sZ.text && (0, IZ.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: GZ,
                  fontWeight: sZ.style.fontWeight,
                  fontStyle: sZ.style.fontStyle
                },
                children: (0, IZ.jsx)(gZ.c, {
                  text: sZ.text
                })
              }), sZ.shouldShowDistance && (0, IZ.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: ZZ => {
                  QZ[aZ] && (QZ[aZ].distanceElement = ZZ)
                },
                style: {
                  color: GZ,
                  fontWeight: sZ.style.fontWeight,
                  fontStyle: sZ.style.fontStyle
                }
              })]
            }, aZ)
          }))
        })
      })),
      sy = .5;
    const Gy = (0, GZ.memo)((function(ZZ) {
        let {
          isTouchScreen: fZ
        } = ZZ;
        return (0, IZ.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, IZ.jsx)(Ny, {}), fZ && (0, IZ.jsx)(Ta, {})]
        })
      })),
      py = {
        readyForNext: 0,
        running: 1
      },
      yy = 50;

    function ry(ZZ) {
      console.assert(ZZ.state.current === py.readyForNext);
      const fZ = ZZ.queue.current,
        QZ = ZZ.foreground.current;
      if (fZ.length > 0 && QZ) {
        const {
          toFraction: aZ,
          toDuration: sZ
        } = fZ.shift();
        ZZ.state.current = py.running, QZ.style.transition = `transform ${Math.max(sZ-yy,0)}ms linear`, QZ.classList.remove("Complete"), ZZ.timeout.current = setTimeout((() => {
          QZ.style.transform = `scaleX(${aZ})`, ZZ.timeout.current = setTimeout((() => {
            1 === aZ && QZ.classList.add("Complete"), ZZ.state.current = py.readyForNext, ry(ZZ)
          }), Math.max(sZ - yy, 0))
        }), yy)
      }
    }

    function Ny() {
      const ZZ = (0, GZ.useRef)([]),
        fZ = (0, GZ.useRef)(py.readyForNext),
        QZ = (0, GZ.useRef)(void 0),
        aZ = (0, GZ.useRef)(null),
        sZ = (0, GZ.useRef)({
          queue: ZZ,
          state: fZ,
          timeout: QZ,
          foreground: aZ
        }),
        pZ = (0, nZ.d)("showProgressBar");
      if ((0, GZ.useLayoutEffect)((() => (pZ && fZ.current === py.readyForNext && ry(sZ.current), () => {
          fZ.current = py.readyForNext, clearTimeout(QZ.current), pZ && (ZZ.current.length = 0)
        })), [pZ]), (0, GZ.useEffect)((() => (0, rp.x)((() => {
          clearTimeout(QZ.current), fZ.current = py.readyForNext, ZZ.current.length = 0;
          const sZ = aZ.current;
          sZ && (sZ.style.transition = "none", sZ.style.transform = "scaleX(0)", sZ.classList.remove("Complete"))
        }))), []), (0, NZ.i)("progressBarUpdate", (QZ => {
          let {
            toFraction: aZ,
            toDuration: GZ
          } = QZ;
          ZZ.current.push({
            toFraction: aZ,
            toDuration: GZ
          }), fZ.current === py.readyForNext && ry(sZ.current)
        })), !pZ) return null;
      return (0, IZ.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, IZ.jsx)("div", {
          className: "ProgressBarForeground",
          ref: aZ,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var gy = QZ(2269);
    const Iy = [0, 0, 1.35, 1.2, 1.1],
      Cy = Iy[Iy.length - 1];

    function Ky(ZZ, fZ) {
      const {
        top: QZ
      } = ZZ.getBoundingClientRect(), aZ = [], sZ = ZZ => {
        const fZ = aZ.filter((fZ => fZ <= ZZ));
        return fZ.length > 0 ? Math.max(...fZ) : null
      };
      for (const yZ of null !== (GZ = null === (pZ = ZZ.querySelector(".TextFromServer")) || void 0 === pZ ? void 0 : pZ.children) && void 0 !== GZ ? GZ : []) {
        var GZ, pZ;
        for (const ZZ of yZ.getClientRects()) {
          if (0 === ZZ.width) continue;
          const GZ = ZZ.bottom - QZ;
          if (GZ > fZ) return sZ(GZ - ZZ.height / 2);
          aZ.push(GZ)
        }
      }
      return sZ(fZ)
    }

    function vy(ZZ, fZ, QZ) {
      ZZ.style[fZ] !== QZ && (ZZ.style[fZ] = QZ)
    }

    function uy(ZZ) {
      const fZ = ZZ.querySelector(".RightInfoDivInner"),
        QZ = ZZ.parentElement,
        aZ = QZ.parentElement;
      let sZ = 0,
        GZ = !1,
        pZ = 0,
        yZ = 0,
        rZ = null,
        NZ = 0,
        gZ = 0,
        IZ = 0,
        CZ = "",
        KZ = 0,
        vZ = [],
        uZ = null,
        qZ = null,
        zZ = null;
      const hZ = () => fZ.getBoundingClientRect().height,
        oZ = fZ => {
          sZ = fZ, ZZ.toggleAttribute("data-gaps", sZ > 0), ZZ.toggleAttribute("data-tight", sZ >= 2), sZ >= 2 ? ZZ.style.setProperty("--tight-line-height", String(Iy[sZ])) : ZZ.style.removeProperty("--tight-line-height")
        },
        nZ = fZ => {
          GZ = fZ, ZZ.toggleAttribute("data-scrolls", fZ)
        },
        JZ = () => {
          null !== rZ && (clearTimeout(rZ), rZ = null), NZ = 0
        },
        cZ = () => {
          JZ(), oZ(0), nZ(!1), PZ(), QZ.style.removeProperty(uf.e)
        },
        bZ = () => {
          const ZZ = NZ;
          0 !== ZZ ? (JZ(), oZ(ZZ), ZZ < 2 && QZ.style.removeProperty(uf.e)) : cZ()
        },
        AZ = (fZ, QZ) => sZ > 0 ? fZ <= QZ + .5 : fZ <= QZ + gy.e || ZZ.scrollHeight <= ZZ.clientHeight + gy.e,
        WZ = (fZ, aZ) => {
          GZ || (gZ = ZZ.offsetHeight - ZZ.clientHeight);
          const pZ = aZ - gZ;
          if (AZ(fZ, pZ)) return sZ > 0 && (ZZ => {
            const fZ = sZ;
            let QZ = NZ;
            for (; QZ < fZ && (oZ(QZ), !AZ(hZ(), ZZ)); QZ++);
            oZ(fZ), QZ !== fZ ? (NZ = QZ, rZ ??= setTimeout(bZ, 1e4)) : JZ()
          })(pZ), fZ;
          JZ();
          let yZ = fZ;
          for (; !AZ(yZ, pZ) && sZ < Iy.length - 1;) {
            const ZZ = sZ + 1 === 2 ? QZ.offsetWidth : null;
            oZ(sZ + 1), null !== ZZ && QZ.style.setProperty(uf.e, `${Math.max(0,ZZ-QZ.offsetWidth)}px`), yZ = hZ()
          }
          return yZ
        },
        SZ = fZ => fZ - (ZZ.getBoundingClientRect().top - QZ.getBoundingClientRect().top),
        LZ = ZZ => ZZ.isPinned && "heading" === ZZ.kind,
        eZ = ZZ => ZZ.isPinned && !ZZ.isTopOnly,
        MZ = QZ => {
          let aZ = parseFloat(getComputedStyle(fZ).paddingTop) || 0;
          const sZ = [...fZ.querySelectorAll(".RightInfoRow")].map((ZZ => {
              const {
                height: fZ
              } = ZZ.getBoundingClientRect(), QZ = {
                element: ZZ,
                kind: ZZ.dataset.row,
                top: aZ,
                height: fZ,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return aZ += fZ, QZ
            })),
            GZ = ZZ => sZ.filter((fZ => fZ.kind === ZZ)),
            pZ = GZ("heading"),
            yZ = GZ("own"),
            rZ = 1 === pZ.length,
            NZ = ZZ.classList.contains("NoBackground") ? [] : [...rZ ? [...yZ, ...pZ] : [...pZ, ...yZ], ...GZ("clock")];
          let gZ = QZ - 2 * XZ(sZ);
          for (const ZZ of NZ) {
            const {
              needs: fZ
            } = ZZ.element.dataset, QZ = sZ.filter((QZ => void 0 !== fZ && QZ.kind === fZ && QZ.top < ZZ.top)), aZ = [ZZ, ...QZ.slice(-1)].filter((ZZ => {
              let {
                isPinned: fZ
              } = ZZ;
              return !fZ
            })), GZ = aZ.reduce(((ZZ, fZ) => ZZ + fZ.height), 0);
            if (GZ <= gZ) {
              for (const ZZ of aZ) ZZ.isPinned = !0;
              gZ -= GZ
            }
          }
          rZ && (pZ[0].isTopOnly = !yZ.some((ZZ => ZZ.isPinned && ZZ.top > pZ[0].top)));
          let IZ = 0;
          for (const ZZ of sZ) ZZ.above = IZ, IZ += LZ(ZZ) ? ZZ.height : 0;
          let CZ = 0;
          for (const ZZ of [...sZ].reverse()) ZZ.below = CZ, CZ += eZ(ZZ) ? ZZ.height : 0;
          return sZ
        },
        XZ = ZZ => {
          var fZ;
          const QZ = ZZ.filter((ZZ => {
            let {
              kind: fZ
            } = ZZ;
            return "text" === fZ
          })).map((ZZ => {
            let {
              height: fZ
            } = ZZ;
            return fZ
          })).sort(((ZZ, fZ) => ZZ - fZ));
          return null !== (fZ = QZ[Math.floor(QZ.length / 2)]) && void 0 !== fZ ? fZ : 0
        },
        dZ = (fZ, QZ) => fZ.find((fZ => !eZ(fZ) && fZ.top + fZ.height > QZ + ZZ.clientHeight - fZ.below + 1)),
        EZ = fZ => {
          var QZ;
          if (qZ = null, null === uZ) return;
          const aZ = dZ(fZ, uZ),
            sZ = aZ ? uZ + ZZ.clientHeight - aZ.below - aZ.top : 0;
          if (!aZ || sZ <= 1) return;
          const GZ = null !== (QZ = Ky(aZ.element, sZ + .5)) && void 0 !== QZ ? QZ : 0;
          sZ - GZ < 2 * XZ(fZ) && (qZ = {
            element: aZ.element,
            clip: aZ.height - GZ
          })
        },
        tZ = () => null !== uZ && Math.abs(ZZ.scrollTop - uZ) <= 1 ? uZ : ZZ.scrollTop,
        iZ = () => {
          HZ(), (() => {
            var ZZ;
            const fZ = GZ && tZ() === uZ ? qZ : null;
            zZ && zZ !== (null === fZ || void 0 === fZ ? void 0 : fZ.element) && vy(zZ, "clipPath", ""), fZ && vy(fZ.element, "clipPath", `inset(0px 0px ${fZ.clip.toFixed(1)}px)`), zZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.element) && void 0 !== ZZ ? ZZ : null
          })()
        },
        HZ = () => {
          if (0 === vZ.length) return;
          const {
            scrollTop: fZ,
            clientHeight: QZ
          } = ZZ;
          for (const ZZ of vZ) {
            const aZ = LZ(ZZ) && ZZ.top < fZ + ZZ.above - 1,
              sZ = eZ(ZZ) && ZZ.top + ZZ.height > fZ + QZ - ZZ.below + 1;
            ZZ.element.toggleAttribute("data-displaced", aZ || sZ)
          }
        },
        PZ = () => {
          var QZ, sZ;
          const pZ = .9 * IZ,
            yZ = GZ ? SZ(aZ.getBoundingClientRect().height) - pZ : 0;
          KZ = yZ;
          const rZ = GZ ? MZ(yZ) : [];
          let NZ = 0,
            gZ = 0;
          for (const ZZ of rZ) {
            const fZ = ZZ.top + ZZ.height + ZZ.below;
            if (fZ > yZ) {
              const fZ = Ky(ZZ.element, yZ - ZZ.below - ZZ.top);
              null !== fZ && (NZ = ZZ.top + fZ + ZZ.below, gZ = NZ);
              break
            }
            NZ = fZ, gZ = "gap" === ZZ.kind || "none" === ZZ.kind ? gZ : fZ
          }
          const CZ = null !== (QZ = null === (sZ = rZ[0]) || void 0 === sZ ? void 0 : sZ.top) && void 0 !== QZ ? QZ : 0,
            qZ = Cy * parseFloat(getComputedStyle(fZ).fontSize),
            zZ = GZ && gZ - CZ < 2 * qZ - .5 && yZ - CZ < 4 * qZ;
          ZZ.toggleAttribute("data-no-room", zZ);
          const hZ = GZ && NZ >= yZ / 2,
            oZ = Math.floor(NZ + pZ);
          vy(ZZ, "maxHeight", hZ ? `${oZ}px` : "");
          const nZ = hZ ? fZ.getBoundingClientRect().height - (oZ - pZ) : 0,
            JZ = rZ.find((ZZ => !LZ(ZZ) && ZZ.height > 0 && ZZ.top - ZZ.above >= nZ)),
            cZ = hZ && JZ ? JZ.top - JZ.above - nZ : 0;
          vy(fZ, "marginBottom", cZ > 0 && cZ < 2 * XZ(rZ) ? `${cZ.toFixed(1)}px` : ""), vZ = rZ.filter((ZZ => ZZ.isPinned));
          for (const ZZ of fZ.querySelectorAll("[data-pinned]")) vZ.some((fZ => fZ.element === ZZ)) || (ZZ.removeAttribute("data-pinned"), ZZ.removeAttribute("data-displaced"), vy(ZZ, "top", ""), vy(ZZ, "bottom", ""));
          for (const ZZ of vZ) ZZ.element.toggleAttribute("data-pinned", !0), vy(ZZ.element, "top", LZ(ZZ) ? `${ZZ.above}px` : ""), vy(ZZ.element, "bottom", eZ(ZZ) ? `${ZZ.below}px` : "");
          GZ || (uZ = null), EZ(rZ), iZ()
        },
        UZ = fZ => {
          const {
            left: QZ,
            right: aZ,
            bottom: sZ
          } = ZZ.getBoundingClientRect(), pZ = fZ.clientY >= sZ - 36 && Math.abs(fZ.clientX - (QZ + aZ) / 2) <= 36, yZ = fZ.target instanceof Element && fZ.target.closest(".ClickableIndividualText"), {
            clientHeight: rZ,
            scrollHeight: NZ
          } = ZZ, gZ = tZ();
          if (!GZ || !pZ || yZ || gZ + rZ >= NZ - gy.e) return;
          const IZ = MZ(KZ),
            CZ = dZ(IZ, gZ),
            vZ = CZ ? CZ.top - CZ.above : 0;
          uZ = Math.min(vZ > gZ + 2 ? vZ : gZ + rZ / 2, NZ - rZ), EZ(IZ), ZZ.scrollTo({
            top: uZ,
            behavior: "smooth"
          })
        },
        kZ = () => {
          IZ = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const ZZ = `${window.innerWidth} ${IZ}`;
          ZZ !== CZ && (CZ = ZZ, pZ = 0, cZ());
          let fZ = hZ();
          const QZ = SZ((0, NG.b)(aZ).height);
          0 === fZ || QZ <= 0 || (fZ === pZ && QZ === yZ || (pZ = fZ, yZ = QZ, fZ = WZ(fZ, QZ)), nZ(!AZ(fZ, SZ(aZ.getBoundingClientRect().height) - gZ)), PZ())
        },
        VZ = new ResizeObserver(kZ);
      VZ.observe(fZ), VZ.observe(QZ), VZ.observe(aZ);
      let DZ = 0;
      const YZ = new MutationObserver((() => {
        GZ && (cancelAnimationFrame(DZ), DZ = requestAnimationFrame(PZ))
      }));
      return YZ.observe(fZ, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), YZ.observe(ZZ, {
        attributeFilter: ["class"]
      }), ZZ.addEventListener("click", UZ), ZZ.addEventListener("scroll", iZ, {
        passive: !0
      }), {
        layout: kZ,
        clear: () => {
          ZZ.removeEventListener("click", UZ), ZZ.removeEventListener("scroll", iZ), VZ.disconnect(), YZ.disconnect(), cancelAnimationFrame(DZ), cZ()
        }
      }
    }
    const qy = /[([]you[)\]]/i,
      zy = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      hy = /^[\s>\xb7\u2022]/,
      oy = /^\s*(\.{3}|\u2026)\s*$/,
      ny = /[\p{L}\p{N}_]/u,
      Jy = /[+-]?\d+(?:[.,:/]\d+)*/g,
      cy = /^\d+$/,
      by = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function Ay() {
      return {
        said: [],
        counts: new Map
      }
    }

    function Wy(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ("entityName" in ZZ || "translationKey" in ZZ)
    }

    function Sy(ZZ) {
      if ("string" === typeof ZZ || Wy(ZZ)) return ZZ;
      if ("object" !== typeof ZZ || null === ZZ) return "";
      if ((0, FZ.Sb)(ZZ) || (0, FZ.Rb)(ZZ) || "icon" in ZZ || "item" in ZZ) return null;
      const fZ = ZZ.str;
      return "string" === typeof fZ || Wy(fZ) ? fZ : ""
    }

    function Ly(ZZ) {
      const fZ = Sy(ZZ);
      return "string" === typeof fZ ? fZ : null
    }

    function ey(ZZ) {
      var fZ;
      const QZ = Sy(ZZ);
      if (null === QZ || "string" === typeof QZ) return [];
      if ("entityName" in QZ) return [QZ.entityName];
      return ("translationKey" in QZ ? Object.values(null !== (fZ = QZ.params) && void 0 !== fZ ? fZ : {}) : []).flatMap((ZZ => "object" === typeof ZZ && null !== ZZ && "entityName" in ZZ ? [ZZ.entityName] : []))
    }

    function My(ZZ) {
      return ZZ.map((ZZ => {
        var fZ;
        const QZ = Sy(ZZ);
        if ("string" === typeof QZ) return QZ;
        return ` ${(Wy(QZ)&&"translationKey"in QZ?Object.values(null!==(fZ=QZ.params)&&void 0!==fZ?fZ:{}):[]).filter((ZZ=>"object"!==typeof ZZ)).join(" ")} `
      })).join("")
    }

    function Xy(ZZ) {
      return [...ZZ.matchAll(Jy)].map((fZ => {
        var QZ;
        const [aZ] = fZ, sZ = null !== (QZ = fZ.index) && void 0 !== QZ ? QZ : 0;
        return {
          number: aZ,
          rest: ZZ.slice(0, sZ) + "\ue000" + ZZ.slice(sZ + aZ.length)
        }
      }))
    }

    function dy(ZZ) {
      return by.test(ZZ) ? ZZ.split(":").reduce(((ZZ, fZ) => 60 * ZZ + Number(fZ)), 0) : cy.test(ZZ) ? Number(ZZ) : NaN
    }

    function Ey(ZZ, fZ) {
      const QZ = new Map;
      fZ.forEach(((fZ, aZ) => {
        const sZ = void 0 === ZZ.said[aZ] || ZZ.said[aZ] === fZ ? [] : Xy(ZZ.said[aZ]);
        Xy(fZ).forEach(((fZ, aZ) => {
          var GZ;
          let {
            number: pZ,
            rest: yZ
          } = fZ;
          const rZ = (null === (GZ = sZ[aZ]) || void 0 === GZ ? void 0 : GZ.rest) === yZ ? dy(pZ) - dy(sZ[aZ].number) : 0,
            NZ = -1 === rZ ? "down" : 1 === rZ ? "up" : ZZ.counts.get(yZ);
          NZ && QZ.set(yZ, NZ)
        }))
      })), ZZ.said = fZ, ZZ.counts = QZ
    }

    function ty(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ay();
      const aZ = function(ZZ) {
        const fZ = [
          []
        ];
        for (const QZ of ZZ) {
          const ZZ = Ly(QZ);
          if (null === ZZ || !ZZ.includes("\n")) {
            fZ[fZ.length - 1].push(QZ);
            continue
          }
          const aZ = ZZ.split("\n");
          if (fZ.length + aZ.length > 200) return null;
          const sZ = "string" === typeof QZ ? null : QZ;
          aZ.forEach(((ZZ, QZ) => {
            var GZ;
            const pZ = QZ === aZ.length - 1,
              yZ = pZ ? ZZ : `${ZZ}\n`;
            ("" !== yZ || null !== sZ && void 0 !== sZ && null !== (GZ = sZ.style) && void 0 !== GZ && GZ.fontSize) && fZ[fZ.length - 1].push(sZ ? {
              ...sZ,
              str: yZ
            } : yZ), pZ || fZ.push([])
          }))
        }
        return fZ[fZ.length - 1].every((ZZ => "" === Ly(ZZ))) && fZ.pop(), fZ
      }(ZZ);
      if (!aZ) return Ey(QZ, []), [{
        kind: "text",
        pieces: ZZ
      }];
      const sZ = aZ.map((ZZ => ZZ.flatMap(ey))),
        GZ = aZ.map((ZZ => ZZ.every((ZZ => {
          var fZ;
          return "" === (null === (fZ = Ly(ZZ)) || void 0 === fZ ? void 0 : fZ.trim())
        })))),
        pZ = aZ.map(My),
        yZ = pZ.map((ZZ => fZ.some((fZ => function(ZZ, fZ) {
          for (let sZ = ZZ.indexOf(fZ); - 1 !== sZ && "" !== fZ; sZ = ZZ.indexOf(fZ, sZ + 1)) {
            var QZ, aZ;
            if (!ny.test(null !== (QZ = ZZ[sZ - 1]) && void 0 !== QZ ? QZ : "") && !ny.test(null !== (aZ = ZZ[sZ + fZ.length]) && void 0 !== aZ ? aZ : "")) return !0
          }
          return !1
        }(ZZ, fZ))))),
        rZ = sZ.findIndex((ZZ => ZZ.length > 0)),
        NZ = aZ.map(((ZZ, fZ) => {
          var QZ, aZ;
          return !GZ[fZ] && 0 === sZ[fZ].length && (null !== (QZ = null === (aZ = sZ[fZ + 1]) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== QZ ? QZ : 0) > 0 && (fZ < rZ || GZ[fZ - 1])
        })),
        gZ = NZ.indexOf(!0) === NZ.lastIndexOf(!0),
        IZ = NZ.map(((ZZ, fZ) => ZZ && !(gZ && yZ[fZ]))),
        CZ = pZ.map(((ZZ, QZ) => !IZ[QZ] && (qy.test(ZZ) || fZ.some((ZZ => sZ[QZ].includes(ZZ)))))),
        KZ = CZ.includes(!0) ? CZ : yZ.map(((ZZ, fZ) => ZZ && !IZ[fZ])),
        vZ = aZ.map(((ZZ, fZ) => `${pZ[fZ]}\n${function(ZZ){return ZZ.flatMap((ZZ=>{const fZ=Sy(ZZ);return Wy(fZ)&&"translationKey"in fZ?[fZ.translationKey]:[]})).join(" ")}(ZZ)}`));
      Ey(QZ, vZ);
      const uZ = vZ.map(((ZZ, fZ) => KZ[fZ] || sZ[fZ].length > 0 || zy.test(ZZ) ? 0 : function(ZZ, fZ) {
          let {
            counts: QZ
          } = fZ;
          const aZ = Xy(ZZ).map((ZZ => {
            let {
              number: fZ,
              rest: aZ
            } = ZZ;
            return by.test(fZ) ? "up" === QZ.get(aZ) ? 0 : /\([^)]*\uE000[^(]*\)/.test(aZ) ? 2 : 3 : "down" === QZ.get(aZ) ? 1 : 0
          }));
          return Math.max(0, ...aZ)
        }(ZZ, QZ))),
        qZ = Math.max(...uZ),
        zZ = qZ > 0 ? uZ.indexOf(qZ) : -1,
        {
          own: hZ,
          title: oZ,
          needs: nZ
        } = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          const pZ = ZZ.map((ZZ => ZZ.find((ZZ => "" !== Ly(ZZ))))),
            yZ = pZ.map(((ZZ, aZ) => {
              var sZ;
              return !QZ[aZ] && void 0 !== ZZ && (zy.test(fZ[aZ]) || hy.test(null !== (sZ = Ly(ZZ)) && void 0 !== sZ ? sZ : ""))
            })),
            rZ = pZ.map(((ZZ, fZ) => {
              const QZ = void 0 === ZZ ? "" : Sy(ZZ);
              return yZ[fZ] || Wy(QZ) && "entityName" in QZ
            }));
          let NZ = aZ.lastIndexOf(!0),
            gZ = NZ;
          if (yZ[NZ])
            for (; yZ[gZ] || oy.test(null !== (IZ = fZ[gZ]) && void 0 !== IZ ? IZ : ""); gZ--) {
              var IZ;
              NZ = aZ[gZ] ? gZ : NZ
            } else
              for (; gZ >= 0 && !QZ[gZ] && !sZ[gZ];) gZ--;
          const CZ = QZ[gZ] ? -1 : gZ,
            KZ = rZ.lastIndexOf(!0, gZ);
          return !rZ[NZ] || gZ < 0 || -1 === KZ ? {
            own: NZ,
            title: CZ
          } : -1 !== CZ ? {
            own: NZ,
            title: CZ,
            needs: CZ === GZ ? "clock" : "heading"
          } : GZ > KZ && GZ < NZ && fZ[NZ].trim() !== fZ[aZ.indexOf(!0)].trim() ? {
            own: NZ,
            title: CZ,
            needs: "clock"
          } : {
            own: -1,
            title: CZ
          }
        }(aZ, pZ, GZ, KZ, IZ, zZ),
        JZ = GZ.lastIndexOf(!1);
      return aZ.map(((ZZ, fZ) => GZ[fZ] ? {
        kind: fZ > 0 && fZ < JZ && !GZ[fZ - 1] ? "gap" : "none",
        pieces: ZZ
      } : fZ === hZ ? {
        kind: "own",
        ...nZ && {
          needs: nZ
        },
        pieces: ZZ
      } : {
        kind: IZ[fZ] ? "heading" : fZ === zZ ? "clock" : fZ === oZ ? "heading" : "text",
        pieces: ZZ
      }))
    }
    var iy = QZ(4707);
    const Hy = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Py() {
      const ZZ = document.documentElement;
      return fa.L.map(vf.D).filter((fZ => ZZ.classList.contains(fZ)))
    }

    function Uy(ZZ) {
      const fZ = document.documentElement;
      return fZ.classList.remove(...ZZ), () => {
        fZ.classList.add(...ZZ)
      }
    }

    function ky(ZZ) {
      const {
        isTouchScreen: fZ
      } = (0, oZ.p)(["isTouchScreen"]);
      (0, GZ.useLayoutEffect)((() => {
        if (!fZ) return;
        const QZ = ZZ.current,
          aZ = document.querySelector(`.${gG.D}`),
          sZ = ZZ => {
            const fZ = () => {
              const fZ = ZZ.querySelector(iy.h),
                aZ = Py();
              fZ && (0, iy.y)(fZ, aZ.length > 0, (() => Uy(aZ)));
              const sZ = `${Math.floor(function(ZZ,fZ,QZ){const aZ=document.documentElement,sZ=aZ.classList.contains((0,vf.I)("menu")),GZ=aZ.style.getPropertyValue((0,vf.R)("menu"));if(!sZ&&""===GZ)return ZZ.getBoundingClientRect().left;const pZ=fZ?(0,iy.k)(fZ):()=>{},yZ=Uy(QZ);aZ.classList.remove((0,vf.I)("menu")),aZ.style.removeProperty((0,vf.R)("menu"));const rZ=ZZ.getBoundingClientRect().left;return yZ(),pZ(),sZ&&aZ.classList.add((0,vf.I)("menu")),""!==GZ&&aZ.style.setProperty((0,vf.R)("menu"),GZ),rZ}(ZZ,fZ,aZ)-QZ.getBoundingClientRect().left-4)}px`;
              QZ.style.getPropertyValue("--InGameHeaderMaxWidth") !== sZ && QZ.style.setProperty("--InGameHeaderMaxWidth", sZ)
            };
            fZ();
            const sZ = new ResizeObserver(fZ);
            sZ.observe(ZZ), sZ.observe(aZ), window.addEventListener("resize", fZ);
            const GZ = () => Hy.map((ZZ => document.documentElement.style.getPropertyValue(ZZ))).join();
            let pZ = GZ();
            const yZ = new MutationObserver((() => {
              const ZZ = GZ();
              ZZ !== pZ && (pZ = ZZ, fZ())
            }));
            yZ.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const rZ = (0, KZ.p)(vf.f, fZ),
              NZ = new MutationObserver((() => {
                (function(ZZ) {
                  if (Py().length > 0) return !0;
                  const fZ = ZZ.querySelector(iy.h);
                  return null !== fZ && (0, iy.r)(fZ)
                })(ZZ) && fZ()
              }));
            return NZ.observe(ZZ, {
              childList: !0,
              subtree: !0
            }), () => {
              sZ.disconnect(), yZ.disconnect(), NZ.disconnect(), rZ(), window.removeEventListener("resize", fZ);
              const QZ = ZZ.querySelector(iy.h);
              QZ && (0, iy.k)(QZ)
            }
          },
          GZ = () => aZ.querySelector(".TopRightIconsContainer"),
          pZ = GZ();
        let yZ;
        if (pZ) yZ = sZ(pZ);
        else {
          const ZZ = new MutationObserver((() => {
            const fZ = GZ();
            fZ && (ZZ.disconnect(), yZ = sZ(fZ))
          }));
          ZZ.observe(aZ, {
            childList: !0,
            subtree: !0
          }), yZ = () => {
            ZZ.disconnect()
          }
        }
        return () => {
          yZ(), QZ.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [fZ, ZZ])
    }
    var Vy = QZ(3387),
      Dy = QZ(7046),
      Yy = QZ(1957),
      Oy = QZ(2143),
      Fy = QZ(2158),
      Ty = QZ(1428),
      Ry = QZ(3260),
      my = QZ(1791);
    const ly = 2e4,
      xy = 6e5,
      wy = new Set;

    function jy() {
      const {
        gameEntrySource: ZZ,
        loadingOverlayVisible: fZ
      } = (0, oZ.p)(["gameEntrySource", "loadingOverlayVisible"]), QZ = (0, RZ.f)("connectedGame", (ZZ => (0, Ry.h)(ZZ) ? ZZ.lobbyName : null)), aZ = (0, RZ.i)("localPlayerAlive"), pZ = (0, RZ.f)("players", (ZZ => null !== ZZ.localId && void 0 !== ZZ.byId[ZZ.localId])), [yZ, rZ] = (0, GZ.useState)(null);
      return !fZ && aZ && pZ && null !== QZ && yZ !== QZ && rZ(QZ), (0, GZ.useEffect)((() => {
        if (!(0, Ry.k)(ZZ) || null === yZ || yZ !== QZ || wy.has(yZ)) return;
        const fZ = setTimeout((() => {
          wy.add(yZ), async function(ZZ) {
            const fZ = await Ty.userContextManager.getCurrentUserContext();
            let QZ;
            try {
              QZ = (await Yy.c.getWorldOwnerFriendOffer(fZ)).owner
            } catch (GZ) {
              return void console.warn("Couldn't ask who owns this world", GZ)
            }
            if (!QZ || (0, Ry.r)(QZ.name, Date.now())) return;
            const aZ = QZ;
            ! function(ZZ, fZ) {
              const QZ = Date.now() + xy;
              let aZ = Date.now(),
                sZ = 0;
              const GZ = () => {
                const pZ = Date.now(),
                  yZ = vZ.gameBridge.latest("connectedGame");
                yZ.lobbyName !== ZZ || pZ > QZ || (null === yZ.websocketUrl ? aZ = 1 / 0 : aZ === 1 / 0 && !oZ.e.get("loadingOverlayVisible") && vZ.gameBridge.latest("localPlayerAlive") && (aZ = pZ + ly), sZ = pZ < aZ || !vZ.gameBridge.latest("localPlayerAlive") || oZ.e.get("isUiHidden") || oZ.e.get("isUiHiddenByCamera") || (0, LZ.isTypingInInput)() || oZ.e.get("loadingOverlayVisible") || (0, yQ.o)() || (0, Vy.c)() || (0, my.j)() ? 0 : sZ + 1, sZ >= 2 ? fZ() : setTimeout(GZ, 500))
              };
              GZ()
            }(ZZ, (() => {
              (0, Ry.d)(Oy.e.getSocialState().friends, aZ.name) || ((0, Ry.n)(aZ.name, Date.now()), Fy.k.showWorldOwnerOffer(aZ), (0, sZ.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(yZ).catch((ZZ => {
            console.error("Failed to offer the world's owner as a friend", ZZ)
          }))
        }), ly);
        return () => {
          clearTimeout(fZ)
        }
      }), [ZZ, yZ, QZ]), null
    }
    QZ(4055);
    var By = QZ(806),
      Zr = QZ(2966),
      fr = QZ(42937),
      Qr = QZ(4901),
      ar = QZ(3369),
      sr = QZ(4049),
      Gr = QZ(7122),
      pr = QZ(1902);
    const yr = "dailyDropInGameAnnounced";

    function rr(ZZ) {
      const fZ = By.c.save_prompt_where_v1;
      return ZZ.signIn && ("hud_chip" === fZ || "exit_sheet" === fZ) && (0, Zr.c)("signIn")
    }

    function Nr() {
      const {
        userContext: ZZ
      } = (0, Rs.d)(), fZ = (0, GZ.useRef)(ZZ);
      fZ.current = ZZ;
      const {
        health: QZ,
        shield: aZ
      } = (0, RZ.i)("health");
      gr(QZ), gr(aZ), (0, fr.d)((() => {
        (0, ar.L)(Date.now())
      })), (0, GZ.useEffect)((() => {
        let ZZ = 0;
        const QZ = setInterval((() => {
          const QZ = Date.now();
          "inGame" === oZ.e.get("gameState") && vZ.gameBridge.latest("localPlayerAlive") && !oZ.e.get("loadingOverlayVisible") && !document.hidden && (0, ar.c)(1e3);
          const aZ = (0, ar.y)();
          aZ >= 18e4 && (0, ar.l)() && async function(ZZ) {
              var fZ;
              return {
                signIn: !ZZ.isLoggedIn() && (0, sr.g)().length > 0 && await (0, Zr.e)(),
                appDownload: null !== (0, Zr.k)(),
                dailyDrop: "ready" === (null === (fZ = (0, Qr.l)(ZZ.dailyDrop, Date.now())) || void 0 === fZ ? void 0 : fZ.kind)
              }
            }(fZ.current).then((ZZ => {
              (0, ar.T)(ZZ),
              function(ZZ) {
                rr(ZZ) || ZZ.dailyDrop && (0, ar.u)("daily_drop_ingame_v1")
              }(ZZ)
            }), (ZZ => {
              console.error("Couldn't read who the in-game prompts may ask", ZZ)
            })), ZZ = (0, ar.E)(QZ) ? 0 : ZZ + 1,
            function(ZZ, fZ, QZ, aZ) {
              var sZ;
              const GZ = (0, ar.x)();
              if (null === GZ || (0, ar.A)()) return;
              const pZ = !ZZ.isLoggedIn(),
                yZ = By.c.save_prompt_where_v1;
              if (GZ.signIn && pZ && "hud_chip" === yZ && fZ >= 3e5 && !(0, ar.e)() && (0, ar.i)("signIn", "hud")) return void(0, ar.X)(!0);
              if (pZ && rr(GZ)) return;
              if (!QZ) return;
              const rZ = ZZ.dailyDrop;
              if (null !== rZ && GZ.dailyDrop && "toast" === By.c.daily_drop_ingame_v1 && fZ >= 18e4 && "ready" === (null === (sZ = (0, Qr.l)(rZ, aZ)) || void 0 === sZ ? void 0 : sZ.kind) && JZ.j.getItem(yr) !== rZ.collected.length && (0, ar.n)()) return JZ.j.setItem(yr, rZ.collected.length), (0, Qr.t)("daily_drop.shown", "toast"), void Fy.k.showInGamePrompt("dailyDrop");
              if (fZ < 6e5) return;
              const NZ = GZ.signIn && pZ && (0, Zr.c)("signIn");
              NZ && (0, ar.u)("save_prompt_where_v1"), NZ && "in_game" === yZ && (0, ar.i)("signIn", "in_game") ? Fy.k.showInGamePrompt("signIn") : GZ.appDownload && !NZ && ((0, ar.u)("app_prompt_ingame_v1"), "in_game" === By.c.app_prompt_ingame_v1 && (0, ar.i)("appDownload", "in_game") && Fy.k.showInGamePrompt("appDownload"))
            }(fZ.current, aZ, ZZ >= 2, QZ)
        }), 1e3);
        return () => {
          clearInterval(QZ)
        }
      }), []), (0, GZ.useEffect)((() => (0, Gr.e)()), []);
      const [sZ, pZ] = (0, GZ.useState)(ar.I);
      return (0, GZ.useEffect)((() => (pZ((0, ar.I)()), (0, ar.N)((() => {
        pZ((0, ar.I)())
      })))), []), !sZ || ZZ.isLoggedIn() ? null : (0, IZ.jsx)(Ir, {})
    }

    function gr(ZZ) {
      const fZ = (0, GZ.useRef)(null),
        QZ = !(0, rp.m)();
      (0, GZ.useEffect)((() => (0, rp.x)((() => {
        fZ.current = null
      }))), []), (0, GZ.useEffect)((() => {
        var aZ;
        QZ && null !== ZZ && !0 === (null === (aZ = fZ.current) || void 0 === aZ ? void 0 : aZ.own) && ZZ < fZ.current.value && (0, ar.L)(Date.now()), fZ.current = null === ZZ ? null : {
          value: ZZ,
          own: QZ
        }
      }), [ZZ, QZ])
    }

    function Ir() {
      const {
        t: ZZ
      } = (0, cZ.J)(), {
        menuStack: fZ,
        isTouchScreen: QZ
      } = (0, oZ.p)(["menuStack", "isTouchScreen"]), aZ = fZ.length > 0;
      if (aZ && QZ) return null;
      const sZ = (0, IZ.jsxs)("div", {
        className: aZ ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, IZ.jsxs)(es.k, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, ar.r)() && (0, ar.Q)("prompt.accept", "hud", "signIn"), (0, sr.k)("hud")
          },
          children: [(0, IZ.jsx)(iZ.d, {
            name: "shield"
          }), ZZ("savePrompt:chip")]
        }), (0, IZ.jsx)(es.U, {
          className: "SaveProgressChipClose",
          ariaLabel: ZZ("savePrompt:close"),
          onClick: () => {
            (0, ar.Q)("prompt.dismiss", "hud", "signIn"), (0, ar.X)(!1)
          },
          children: (0, IZ.jsx)(iZ.d, {
            name: "xmark"
          })
        })]
      });
      return aZ ? (0, MQ.createPortal)(sZ, (0, pr.f)()) : sZ
    }
    var Cr = QZ(2809);
    const Kr = (0, GZ.memo)((function(ZZ) {
        let {
          durationMs: fZ,
          endsAtMs: QZ
        } = ZZ;
        const [, aZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0), sZ = null === QZ ? fZ : Math.max(QZ - Date.now(), 0);
        return (0, GZ.useEffect)((() => {
          if (null === QZ || sZ <= 0) return;
          const ZZ = setTimeout(aZ, sZ - 1e3 * (Math.ceil(sZ / 1e3) - 1));
          return () => {
            clearTimeout(ZZ)
          }
        })), (0, IZ.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, OZ._)(sZ)
        })
      })),
      vr = (0, GZ.memo)((function() {
        const ZZ = (0, RZ.i)("localEffects");
        return (0, IZ.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(ZZ).map((ZZ => {
            let [fZ, {
              icon: QZ,
              displayName: aZ,
              durationMs: sZ,
              endsAtMs: GZ,
              level: pZ
            }] = ZZ;
            return (0, IZ.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, IZ.jsx)(Cr.d, {
                icon: QZ,
                className: "EffectInfoIcon"
              }), (0, IZ.jsxs)("div", {
                className: yZ()("EffectInfoRightSide", {
                  Untimed: null === sZ
                }),
                children: [(0, IZ.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, IZ.jsx)(gZ.c, {
                    text: null !== aZ && void 0 !== aZ ? aZ : fZ,
                    className: "EffectInfoName SmallTextBold"
                  }), pZ > 1 && (0, IZ.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, OZ.E)(pZ)
                  })]
                }), null !== sZ && (0, IZ.jsx)(Kr, {
                  durationMs: sZ,
                  endsAtMs: GZ
                })]
              })]
            }, fZ)
          })), (0, IZ.jsx)(hs.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var ur = QZ(2913),
      qr = QZ(7458);

    function zr(ZZ) {
      let {
        className: fZ,
        style: QZ,
        vw: aZ,
        maxPx: sZ,
        children: GZ
      } = ZZ;
      console.assert("number" === typeof aZ && "number" === typeof sZ, "vw and maxPx passed to Text must be numbers");
      const pZ = window.innerWidth * (aZ / 100) > sZ ? `${sZ}px` : `${aZ}vw`;
      return (0, IZ.jsx)("div", {
        className: fZ,
        style: {
          ...QZ,
          fontSize: pZ
        },
        children: GZ
      })
    }
    var hr = QZ(42942);

    function or(ZZ) {
      let {
        tasks: fZ,
        lastDisplayedTasks: QZ
      } = ZZ;
      return (0, IZ.jsx)(IZ.Fragment, {
        children: Object.keys(fZ).map((ZZ => (0, IZ.jsx)(nr, {
          task: fZ[ZZ],
          lastDisplayedAs: QZ[ZZ]
        }, fZ[ZZ].text)))
      })
    }

    function nr(ZZ) {
      let {
        task: fZ,
        lastDisplayedAs: QZ
      } = ZZ;
      const [aZ, sZ] = (0, GZ.useState)(null !== QZ && void 0 !== QZ && QZ.progress ? QZ.progress / fZ.goal : 0), [pZ, yZ] = (0, GZ.useState)(!1), [rZ, NZ] = (0, GZ.useState)(fZ.claimed || !1);
      return (0, GZ.useEffect)((() => {
        sZ(fZ.progress / fZ.goal)
      }), [fZ.progress, fZ.goal]), rZ ? null : (0, IZ.jsxs)("div", {
        className: "Task",
        children: [(0, IZ.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, IZ.jsx)(zr, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: fZ.text
          })
        }), fZ.progress < fZ.goal ? (0, IZ.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== aZ ? (0, IZ.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * aZ + "%"
            }
          }) : null, (0, IZ.jsx)("div", {
            className: "TaskProgressText",
            children: `${fZ.progress}/${fZ.goal}`
          })]
        }) : (0, IZ.jsx)(es.k, {
          className: "ClaimRewardButton",
          onClick: () => {
            yZ(!0)
          },
          children: (0, IZ.jsx)(zr, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), pZ ? (0, IZ.jsx)(Jr, {
          task: fZ,
          close: () => {
            fZ.claimed = !0, NZ(!0), yZ(!1)
          }
        }) : null]
      })
    }

    function Jr(ZZ) {
      let {
        task: fZ,
        close: QZ
      } = ZZ;
      const [aZ, sZ] = (0, GZ.useState)({}), [pZ, yZ] = (0, GZ.useState)("closed");
      (0, GZ.useEffect)((() => {
        let ZZ;
        return "animStart" === pZ && (ZZ = setTimeout((() => {
          yZ("animEnd")
        }), 700)), () => {
          clearTimeout(ZZ)
        }
      }), [pZ]), (0, hr.d)((() => {
        vZ.gameBridge.send("completeTask", fZ.text)
      }));
      const rZ = (0, nZ.i)("currencyAmounts");
      return (0, IZ.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === pZ)
            if (0 === fZ.rewards.length) QZ(), vZ.gameBridge.send("completeTask", fZ.text);
            else {
              const ZZ = {
                ...Es.c.get("currencyAmounts")
              };
              for (const fZ in aZ) ZZ[fZ] = {
                ...ZZ[fZ],
                amount: ZZ[fZ].amount + aZ[fZ]
              };
              Es.c.apply({
                currencyAmounts: ZZ
              }), yZ("closed")
            }
          else "closed" === pZ && (sZ(fZ.rewards.pop()), yZ("animStart"))
        },
        children: [(0, IZ.jsx)("img", {
          className: "Chest",
          alt: "closed" !== pZ ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==pZ?"open":"closed"}.png`
        }), (0, IZ.jsx)("div", {
          className: "Rewards",
          children: "closed" !== pZ ? Object.keys(aZ).map((ZZ => {
            const fZ = null === rZ || void 0 === rZ ? void 0 : rZ[ZZ];
            return !fZ || fZ.hidden ? null : (0, IZ.jsxs)("div", {
              className: "Reward",
              children: [(0, IZ.jsx)(iZ.d, {
                name: fZ.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: fZ.iconColour
                }
              }), (0, IZ.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === pZ ? 0 : aZ[ZZ]
              })]
            }, ZZ)
          })) : null
        }), "animStart" === pZ ? (0, IZ.jsx)(cr, {}) : null, (0, IZ.jsx)("div", {
          className: "ChestsLeft",
          children: fZ.rewards.length
        })]
      })
    }

    function cr() {
      const [ZZ, fZ] = (0, GZ.useState)(0);
      (0, GZ.useEffect)((() => {
        fZ(1)
      }), []);
      return (0, IZ.jsx)(IZ.Fragment, {
        children: Array.from({
          length: 40
        }).map(((fZ, QZ) => (0, IZ.jsx)(iZ.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * ZZ * Math.cos(QZ / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * ZZ * Math.sin(QZ / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === ZZ ? 1 : 0
          }
        }, QZ)))
      })
    }

    function br() {
      setTimeout((() => {
        const ZZ = new Image,
          fZ = new Image;
        ZZ.src = "/textures/miscImages/Treasure Chest open.png", fZ.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    oZ.e.get("requiredLibrariesLoaded") ? br() : KZ.l.subscribe("requiredLibrariesLoaded", br);
    var Ar = QZ(5697),
      Wr = QZ(1923);

    function Sr(ZZ) {
      var fZ, QZ;
      let {
        byId: aZ,
        localId: sZ
      } = ZZ;
      return null === sZ ? null : null !== (fZ = null === (QZ = aZ[sZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null
    }

    function Lr(ZZ) {
      let {
        lbStats: fZ,
        storedState: QZ = {}
      } = ZZ;
      const {
        userContext: aZ
      } = (0, Rs.d)(), sZ = (0, RZ.f)("players", Sr), [pZ, yZ] = (0, GZ.useState)(QZ.selectedCat || (null === fZ || void 0 === fZ ? void 0 : fZ[0]) || null), [rZ, CZ] = (0, GZ.useState)(QZ.selectedTimeframe || "Today"), [KZ, uZ] = (0, GZ.useState)(null);
      (0, GZ.useEffect)((() => {
        null === pZ && null !== fZ && fZ.length > 0 && yZ(fZ[0])
      }), [fZ, pZ]);
      const [qZ, zZ] = (0, GZ.useState)(QZ.seeingTop || !1), [hZ, oZ] = (0, GZ.useState)(!1), nZ = (0, GZ.useRef)(null), JZ = (0, GZ.useCallback)((() => {
        null !== pZ && null !== rZ && (nZ.current = {
          category: pZ.value,
          timeframe: rZ,
          seeTop: qZ
        }, vZ.gameBridge.send("requestLeaderboard", {
          category: pZ.value,
          timeframe: rZ,
          seeTop: qZ
        }), bZ(!0), LZ && eZ(null))
      }), [pZ, rZ, QZ, qZ]);
      (0, GZ.useEffect)((() => {
        JZ(), QZ.selectedCat = pZ, QZ.selectedTimeframe = rZ, QZ.seeingTop = qZ
      }), [pZ, rZ, QZ, qZ, JZ]), (0, GZ.useEffect)((() => {
        if ((null === KZ || void 0 === KZ ? void 0 : KZ.length) > 0)
          if (qZ) qZ && oZ(null === AZ(KZ));
          else {
            for (const ZZ of KZ)
              if (1 === ZZ.place) return void oZ(!1);
            oZ(!0)
          }
      }), [KZ, qZ]), (0, NZ.i)("leaderboardResponse", (ZZ => {
        let {
          category: fZ,
          timeframe: QZ,
          seeTop: aZ,
          data: sZ
        } = ZZ;
        const GZ = nZ.current;
        fZ === (null === GZ || void 0 === GZ ? void 0 : GZ.category) && QZ === GZ.timeframe && aZ === GZ.seeTop && (uZ(sZ), bZ(!1))
      }));
      const [cZ, bZ] = (0, GZ.useState)(!0);

      function AZ(ZZ) {
        const fZ = Sr(vZ.gameBridge.latest("players"));
        for (let QZ = 0; QZ < ZZ.length; QZ++)
          if (ZZ[QZ].name === fZ) return ZZ[QZ].place;
        return null
      }
      const [WZ, SZ] = (0, GZ.useState)(!1), [LZ, eZ] = (0, GZ.useState)(null);
      return (0, GZ.useEffect)((() => {
        if (KZ && !WZ) {
          const ZZ = AZ(KZ);
          null !== ZZ && ZZ < (QZ.lastSeenPlayerPlace || 0) && eZ(QZ.lastSeenPlayerPlace - ZZ), SZ(!0)
        }
      }), [KZ, QZ, WZ]), (0, GZ.useEffect)((() => () => {
        (null === KZ || void 0 === KZ ? void 0 : KZ.length) > 0 && (QZ.lastSeenPlayerPlace = AZ(KZ))
      }), [KZ, QZ]), aZ.isLoggedIn() ? (0, IZ.jsxs)(IZ.Fragment, {
        children: [(0, IZ.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, IZ.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, IZ.jsx)(Ar.c, {
              options: fZ,
              value: pZ,
              onChange: ZZ => {
                yZ(ZZ)
              }
            })
          }), (0, IZ.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, IZ.jsx)(Ar.c, {
              options: OZ.Bc,
              value: rZ,
              onChange: ZZ => {
                CZ(ZZ.label)
              }
            })
          }), hZ ? (0, IZ.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              zZ(!qZ)
            },
            children: qZ ? "See Yourself" : "See Top"
          }) : null]
        }), (0, IZ.jsx)("div", {
          className: "LBTableWrapper",
          children: cZ ? (0, IZ.jsx)("div", {
            className: "LoaderContainer",
            children: (0, IZ.jsx)(Wr.d, {})
          }) : null === LZ ? (0, IZ.jsxs)("table", {
            className: "LBTable",
            children: [(0, IZ.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, IZ.jsxs)("tr", {
                children: [(0, IZ.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, IZ.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, IZ.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: pZ.label.toUpperCase()
                })]
              })
            }), (0, IZ.jsx)("tbody", {
              children: KZ.map((ZZ => (0, IZ.jsxs)("tr", {
                className: "LBTableTR " + (ZZ.name === sZ ? "LBTableTRYou" : ""),
                children: [(0, IZ.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${ZZ.place}`
                }), (0, IZ.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, IZ.jsx)(gZ.c, {
                    text: [{
                      entityName: ZZ.name
                    }]
                  })
                }), (0, IZ.jsx)("td", {
                  className: "LBTableTD",
                  children: ZZ.stat
                })]
              }, ZZ.place)))
            })]
          }) : (0, IZ.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              eZ(null)
            },
            children: (0, IZ.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, IZ.jsx)("div", {
                className: "TriangleUp"
              }), (0, IZ.jsx)("div", {
                className: "LBIncreaseText",
                children: `${LZ} Place${LZ>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, IZ.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, IZ.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, IZ.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var er = QZ(4751);
    const Mr = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        onClose: QZ
      } = ZZ;
      (0, SZ.b)();
      const aZ = (0, nZ.i)("_tasks"),
        sZ = (0, nZ.i)("_availableLeaderboards"),
        [pZ, yZ] = (0, GZ.useState)({});
      aZ && Object.keys(aZ).length > 0 && 0 === Object.keys(pZ).length && yZ(aZ);
      const [rZ] = (0, GZ.useState)({
        tasks: {},
        leaderboard: {}
      }), NZ = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!aZ && Object.keys(aZ).length > 0,
          content: (0, IZ.jsx)(or, {
            tasks: aZ,
            lastDisplayedTasks: pZ
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === sZ || void 0 === sZ ? void 0 : sZ.length) > 0,
          content: (0, IZ.jsx)(Lr, {
            lbStats: sZ,
            storedState: rZ.leaderboard
          })
        }
      };

      function gZ() {
        for (const ZZ in NZ)
          if (NZ[ZZ].getIsDefined()) return ZZ;
        return null
      }
      const [CZ, KZ] = (0, GZ.useState)(gZ());

      function vZ() {
        yZ({
          ...aZ
        }), QZ()
      }(0, GZ.useEffect)((() => {
        CZ || KZ(gZ())
      }), [gZ()]), (0, qr.c)(!0, CZ && fZ), (0, GZ.useEffect)((() => {
        fZ && !CZ && (console.log("CLOSE"), vZ())
      }), [fZ, CZ]);
      const [uZ, qZ] = (0, GZ.useState)(!1);
      return (0, GZ.useEffect)((() => {
        fZ && CZ && !uZ && qZ(!0)
      }), [fZ, uZ, CZ]), (0, GZ.useEffect)((() => {
        !uZ && aZ && "tasks" !== CZ && KZ("tasks")
      }), [uZ, aZ, CZ]), (0, IZ.jsx)(IZ.Fragment, {
        children: CZ ? (0, IZ.jsx)(Xs.e, {
          className: "RetentionFeaturesWrapper",
          show: fZ,
          children: (0, IZ.jsxs)(As.e, {
            close: vZ,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, IZ.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, IZ.jsx)(dr, {}), (0, IZ.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, IZ.jsx)(Xr, {
                  setCategory: KZ,
                  menuCategories: NZ,
                  selectedCat: CZ
                }), (0, IZ.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: NZ[CZ].content
                })]
              })]
            }), (0, IZ.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: GQ.featureFlags.useDiscord && (0, IZ.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, IZ.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, IZ.jsx)(Er, {
                    tasks: aZ
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Xr(ZZ) {
      let {
        selectedCat: fZ,
        setCategory: QZ,
        menuCategories: aZ
      } = ZZ;
      return (0, IZ.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(aZ).map((ZZ => aZ[ZZ].getIsDefined() ? (0, IZ.jsx)(Ss.d, {
          level: 2,
          className: "MenuHeaderCategory " + (ZZ === fZ ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            QZ(ZZ)
          },
          children: aZ[ZZ].Title
        }, ZZ) : null))
      })
    }

    function dr() {
      const ZZ = (0, nZ.i)("currencyAmounts");
      return (0, IZ.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== ZZ && void 0 !== ZZ ? ZZ : {}).map((fZ => {
          const QZ = ZZ[fZ];
          return QZ.hidden ? null : (0, IZ.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, IZ.jsx)(iZ.d, {
              name: QZ.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: QZ.iconColour
              }
            }), (0, IZ.jsx)("div", {
              className: "UiCurrencyAmount",
              children: QZ.amount
            })]
          }, fZ)
        }))
      })
    }

    function Er(ZZ) {
      let {
        tasks: fZ
      } = ZZ;
      return (0, IZ.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          JZ.j.setItem("DiscordPressed", !0), vZ.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, er.d)("discord_visit"), "joinDiscord" in fZ && KZ.l.jI("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, IZ.jsx)(iZ.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, IZ.jsx)(ur.e, {})]
      })
    }
    var tr = QZ(39692),
      ir = QZ(8518),
      Hr = QZ(459),
      Pr = QZ(1540),
      Ur = QZ(1794),
      kr = QZ(5978),
      Vr = QZ(3108),
      Dr = QZ(3205),
      Yr = QZ(2707),
      Or = QZ(1571),
      Fr = QZ(42946),
      Tr = QZ(42951),
      Rr = QZ(42958);

    function mr() {
      return (0, IZ.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((ZZ, fZ) => (0, IZ.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, IZ.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, IZ.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, IZ.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, IZ.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, IZ.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, fZ)))
      })
    }
    var lr = QZ(42967),
      xr = QZ(42976),
      wr = QZ(5846);

    function jr(ZZ) {
      let {
        playersHere: fZ,
        exclude: QZ,
        qP: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, cZ.J)(), pZ = (0, wr.k)(wr.g), [yZ, rZ] = (0, GZ.useState)([]), NZ = [], gZ = (ZZ, fZ) => {
        const aZ = [...QZ, ...NZ.map((ZZ => ZZ.player.name))];
        NZ.length < 3 && !(0, Tr.n)(aZ, ZZ.name) && NZ.push({
          player: ZZ,
          status: fZ
        })
      };
      for (const GZ of fZ) gZ((0, xr.g)(GZ.name, GZ.cosmetics, GZ.ranks), sZ("worldSocial:inThisWorld"));
      if ("loaded" === pZ.state.status)
        for (const GZ of pZ.state.recentPlayers) GZ.preview.name && !GZ.preview.isError && gZ({
          ...GZ.preview,
          location: {
            status: "offline"
          }
        }, sZ("worldSocial:playedWithYou"));
      const CZ = ZZ => {
        rZ((fZ => [...fZ, ZZ])), aZ(ZZ).finally((() => {
          rZ((fZ => fZ.filter((fZ => fZ !== ZZ))))
        }))
      };
      return (0, IZ.jsx)(IZ.Fragment, {
        children: NZ.map(((ZZ, fZ) => {
          let {
            player: QZ,
            status: aZ
          } = ZZ;
          return (0, IZ.jsx)(xr.e, {
            zIndex: NZ.length - fZ,
            player: QZ,
            status: aZ,
            onSendFriendRequest: () => {
              CZ(QZ.name)
            },
            actions: (0, IZ.jsx)(Ur.h, {
              tooltipInner: (0, IZ.jsx)(IZ.Fragment, {
                children: sZ("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, IZ.jsx)(es.d, {
                className: "FriendRequestButton",
                disabled: yZ.includes(QZ.name),
                ariaLabel: `${sZ("recentPlayers:addFriend")} ${QZ.name}`,
                onClick: () => {
                  CZ(QZ.name)
                },
                children: (0, IZ.jsx)(iZ.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${QZ.name}`)
        }))
      })
    }
    var Br = QZ(42984),
      ZN = QZ(3115),
      fN = QZ(746),
      QN = QZ(7530);
    const aN = ["auto", "auto_existing"];

    function sN(ZZ) {
      return aN.includes(ZZ)
    }

    function GN(ZZ, fZ) {
      const QZ = (0, fN.ib)(ZZ);
      return null !== fZ && (0, fN.ib)(fZ) === QZ || (0, QN.b)().some((ZZ => (0, fN.ib)(ZZ.name) === QZ))
    }
    const pN = new Set;

    function yN(ZZ) {
      return `worldSocialSeen:${ZZ}`
    }

    function rN(ZZ) {
      return !ZZ || pN.has(ZZ) || !0 === JZ.j.getItem(yN(ZZ))
    }

    function NN(ZZ) {
      ZZ && !pN.has(ZZ) && (pN.add(ZZ), JZ.j.setItem(yN(ZZ), !0))
    }
    var gN = QZ(4590),
      IN = QZ(4594);

    function CN(ZZ) {
      let {
        show: fZ,
        onClose: QZ,
        opener: aZ
      } = ZZ;
      const {
        lobbyName: pZ,
        shownLobbyName: yZ
      } = (0, RZ.i)("connectedGame");
      return (0, GZ.useEffect)((() => {
        fZ && (0, sZ.reportAnalyticsClick)({
          id: "world_social.open",
          value: aZ
        })
      }), [fZ]), (0, IZ.jsx)(As.e, {
        show: fZ && null !== pZ,
        close: QZ,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== aZ,
        children: fZ && null !== pZ && (0, IZ.jsx)(KN, {
          lobbyName: pZ,
          worldCode: null !== yZ && void 0 !== yZ ? yZ : pZ,
          onClose: QZ
        }, pZ)
      })
    }

    function KN(ZZ) {
      var fZ;
      let {
        lobbyName: QZ,
        worldCode: aZ,
        onClose: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, cZ.J)(), rZ = (0, GZ.useRef)(null), {
        settings: NZ,
        unconfirmed: gZ,
        loading: CZ,
        change: KZ,
        retry: vZ
      } = (0, Fr.m)(QZ), uZ = (0, Oy.k)(), qZ = (0, RZ.i)("players"), zZ = (0, RZ.i)("hiddenPlayerNames"), [hZ, oZ] = (0, GZ.useState)([]), [nZ, JZ] = (0, GZ.useState)([]), [bZ, AZ] = (0, GZ.useState)(!1), WZ = (0, gN.d)(), SZ = (0, GZ.useMemo)((() => {
        var ZZ, fZ;
        const QZ = null === qZ.localId ? null : null !== (ZZ = null === (fZ = qZ.byId[qZ.localId]) || void 0 === fZ ? void 0 : fZ.name) && void 0 !== ZZ ? ZZ : null;
        return qZ.ids.flatMap((ZZ => {
          const fZ = qZ.byId[ZZ];
          return null !== fZ && void 0 !== fZ && fZ.name && fZ.name !== QZ ? [{
            name: fZ.name,
            cosmetics: fZ.cosmetics,
            ranks: fZ.ranks
          }] : []
        }))
      }), [qZ]), LZ = (0, GZ.useMemo)((() => (0, Tr.l)(uZ.friends, QZ, SZ.map((ZZ => ZZ.name)))), [uZ.friends, QZ, SZ]), eZ = GQ.featureFlags.canSeeRealPlayerNames ? SZ.filter((ZZ => null === (0, Or.d)(ZZ.name, zZ))) : [], MZ = null !== NZ && void 0 !== NZ && NZ.canManage ? NZ : null, XZ = null !== MZ, dZ = null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.visibility) && void 0 !== fZ ? fZ : null, EZ = "whitelist" === (null === MZ || void 0 === MZ ? void 0 : MZ.visibility), tZ = "private" === dZ || "whitelist" === dZ && !XZ, {
        userContext: HZ
      } = (0, Rs.d)();
      (0, GZ.useEffect)((() => {
        XZ && GN(QZ, HZ.getPersonalWorldLobbyName()) && NN(HZ.whamm)
      }), [XZ, QZ, HZ]);
      const PZ = tZ ? yZ("whitelist" === dZ ? "socialBar:inviteWorldManagersOnly" : XZ ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        UZ = null === PZ;
      (0, GZ.useEffect)((() => tZ ? void 0 : Fy.k.quietFriendAdded()), [tZ]), (0, GZ.useEffect)((() => Fy.k.quietFriendRequests()), []);
      const kZ = (0, GZ.useRef)(!1);
      (0, GZ.useEffect)((() => {
        const ZZ = rZ.current,
          fZ = !kZ.current;
        kZ.current = !0;
        const QZ = null === document.activeElement || document.activeElement === document.body;
        null !== ZZ && void 0 !== ZZ && ZZ.contains(document.activeElement) || !fZ && !QZ || (0, WQ.d)() || null === ZZ || void 0 === ZZ || ZZ.focus({
          preventScroll: !0
        })
      }), [UZ]), (0, GZ.useEffect)((() => {
        const ZZ = ZZ => {
          "Escape" !== ZZ.key || null !== document.activeElement && document.activeElement !== document.body || pZ()
        };
        return document.addEventListener("keydown", ZZ), () => {
          document.removeEventListener("keydown", ZZ)
        }
      }), [pZ]);
      const VZ = uZ.loading && 0 === uZ.friends.length,
        DZ = uZ.friends.flatMap((ZZ => ZZ.name ? [ZZ.name] : [])),
        YZ = hZ.filter((ZZ => !(0, Tr.n)(DZ, ZZ))),
        OZ = LZ.length + 3,
        FZ = YZ.length + OZ,
        TZ = bZ ? uZ.requests : uZ.requests.slice(0, 1),
        mZ = async function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const QZ of (0, Tr.r)(ZZ, ir.w)) {
            if (!await KZ({
                whitelistAdd: QZ
              }, (ZZ => (0, Tr.x)(ZZ, QZ, !0)), {
                quiet: fZ
              })) return !1
          }
          return !0
        }, lZ = ZZ => {
          if (EZ && MZ) return {
            on: (0, Tr.n)(MZ.whitelist, ZZ),
            onChange: fZ => {
              (0, sZ.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: fZ ? "on" : "off"
              }), KZ(fZ ? {
                whitelistAdd: [ZZ]
              } : {
                whitelistRemove: ZZ
              }, (QZ => (0, Tr.x)(QZ, [ZZ], fZ)))
            }
          }
        }, xZ = async (ZZ, fZ) => {
          (0, sZ.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: fZ
          });
          const QZ = await (0, Dr.h)(ZZ, "world_social");
          return (0, Dr.c)(QZ, ZZ, {
            announceSent: !1
          }), "failed" !== QZ.kind && ("sent" === QZ.kind && oZ((fZ => (0, Tr.n)(fZ, ZZ) ? fZ : [...fZ, ZZ])), EZ && await mZ([ZZ]), !0)
        };
      return (0, IZ.jsxs)(Ss.d, {
        level: 3,
        surface: "panel",
        ref: rZ,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: ZZ => {
          ZZ.target === ZZ.currentTarget && " " === ZZ.key && ZZ.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, IZ.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, IZ.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: yZ("worldSocial:title")
          }), (0, IZ.jsx)(es.h, {
            className: "WorldSocialClose",
            onClick: pZ
          })]
        }), (0, IZ.jsx)(Rr.d, {
          worldCode: aZ,
          message: PZ,
          discordInvite: (0, Us.isDiscordClient)(),
          pending: gZ
        }), null === NZ && !CZ && (0, IZ.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: vZ,
          children: yZ("worldSocial:loadFailed")
        }), XZ && null !== dZ && (0, IZ.jsx)(lr.d, {
          visibility: dZ,
          onPick: ZZ => {
            (async ZZ => {
              if (ZZ === dZ) return;
              (0, sZ.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: ZZ
              });
              const fZ = [...ZN.e.getRecentlyInvited(QZ), ...nZ],
                aZ = "whitelist" === ZZ && NZ ? (0, Tr.h)(LZ, fZ, NZ.whitelist) : [];
              await KZ({
                setVisibility: ZZ
              }, (fZ => ({
                ...fZ,
                visibility: ZZ
              }))) && await mZ(aZ)
            })(ZZ)
          }
        }), uZ.requests.length > 0 && (0, IZ.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, IZ.jsx)(kr.i, {
            label: (0, IZ.jsxs)(IZ.Fragment, {
              children: [(0, IZ.jsx)(iZ.d, {
                name: Yr.f
              }), " ", yZ("socialBar:requests")]
            }),
            meta: (0, IZ.jsxs)(IZ.Fragment, {
              children: [uZ.requests.length, uZ.requests.length === Pr.p && (0, IZ.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: yZ("socialBar:limitReached")
              }), !bZ && uZ.requests.length > 1 && (0, IZ.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  AZ(!0)
                },
                children: yZ("worldSocial:moreRequests", {
                  count: uZ.requests.length - 1
                })
              })]
            })
          }), (0, IZ.jsx)("div", {
            className: "PlayerRows",
            children: TZ.map(((ZZ, fZ) => (0, IZ.jsx)(xr.e, {
              zIndex: TZ.length - fZ,
              player: ZZ,
              actions: (0, IZ.jsxs)(IZ.Fragment, {
                children: [(0, IZ.jsx)(Ur.h, {
                  tooltipInner: (0, IZ.jsx)(IZ.Fragment, {
                    children: yZ("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, IZ.jsx)(es.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${yZ("general:accept")} ${ZZ.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Dr.f)(ZZ.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, IZ.jsx)(iZ.d, {
                      name: "check"
                    })
                  })
                }), (0, IZ.jsx)(Ur.h, {
                  tooltipInner: (0, IZ.jsx)(IZ.Fragment, {
                    children: yZ("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, IZ.jsx)(es.g, {
                    className: "FriendRequestButton",
                    ariaLabel: `${yZ("general:decline")} ${ZZ.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Dr.f)(ZZ.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, IZ.jsx)(iZ.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${ZZ.name}`)))
          })]
        }), (0, IZ.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, IZ.jsx)(kr.i, {
            label: (0, IZ.jsxs)(IZ.Fragment, {
              children: [(0, IZ.jsx)(iZ.d, {
                name: Yr.b
              }), " ", yZ("socialBar:friends")]
            }),
            meta: uZ.loaded && !tZ ? uZ.friends.length : void 0
          }), (0, IZ.jsx)(Br.e, {
            label: yZ("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: yZ("worldSocial:addFriendPlaceholder"),
            onSubmit: async ZZ => await xZ(ZZ, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), VZ && (0, IZ.jsx)(mr, {}), !VZ && (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsxs)("div", {
              className: "PlayerRows",
              children: [YZ.map(((ZZ, fZ) => (0, IZ.jsx)(xr.e, {
                zIndex: FZ - fZ,
                player: (0, xr.g)(ZZ, null),
                status: yZ("worldSocial:requestSent"),
                oC: lZ(ZZ)
              }, `request:${ZZ}`))), !tZ && LZ.map(((ZZ, fZ) => (0, IZ.jsx)(xr.d, {
                zIndex: OZ - fZ,
                row: ZZ,
                oC: lZ(ZZ.friend.name),
                canInvite: (0, Tr.d)(NZ) && "here" !== ZZ.place,
                pending: gZ,
                invited: nZ.includes(ZZ.friend.name),
                onInvite: () => {
                  (async ZZ => {
                    (0, sZ.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const fZ = () => {
                      JZ((fZ => fZ.filter((fZ => fZ !== ZZ))))
                    };
                    JZ((fZ => [...fZ, ZZ]));
                    const aZ = (0, Tr.t)(NZ, ZZ);
                    if ("none" !== aZ) {
                      const QZ = mZ([ZZ], "quiet" === aZ);
                      if ("required" === aZ && !await QZ) return void fZ()
                    }
                    await (0, Vr.p)(ZZ, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (ZN.e.record(QZ, ZZ), setTimeout(fZ, Hr.y)) : fZ()
                  })(ZZ.friend.name)
                }
              }, ZZ.friend.name))), uZ.loaded && 0 === uZ.friends.length && (0, IZ.jsx)(jr, {
                playersHere: eZ,
                exclude: hZ,
                qP: ZZ => xZ(ZZ, "suggestion")
              })]
            }), EZ && uZ.loaded && 0 === uZ.friends.length && 0 === YZ.length && (0, IZ.jsx)("div", {
              className: "WorldSocialEmpty",
              children: yZ("worldSocial:whitelistNoFriends")
            })]
          })]
        }), WZ && (0, IZ.jsxs)(es.U, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, IN.h)({
              page: "players",
              source: "invite_popup"
            }), pZ()
          },
          children: [(0, IZ.jsx)(iZ.d, {
            name: "users-gear"
          }), " ", yZ("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var vN = QZ(4623);

    function uN(ZZ) {
      let {
        show: fZ,
        onClose: QZ,
        option: aZ
      } = ZZ;
      const sZ = (0, RZ.f)("connectedGame", (ZZ => (0, vN.b)(ZZ) ? ZZ.lobbyName : null));
      return function(ZZ) {
        const {
          gameEntrySource: fZ,
          loadingOverlayVisible: QZ
        } = (0, oZ.p)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: aZ
        } = (0, Rs.d)(), sZ = (0, RZ.i)("localPlayerAlive"), pZ = (0, RZ.f)("players", (ZZ => null !== ZZ.localId && void 0 !== ZZ.byId[ZZ.localId])), yZ = (0, qZ.k)(), rZ = (0, GZ.useRef)(null), NZ = (0, GZ.useRef)(null), gZ = "worldCreation" === fZ, IZ = aZ.whamm, CZ = aZ.getPersonalWorldLobbyName();
        (0, GZ.useEffect)((() => {
          var fZ;
          null !== ZZ && (null === (fZ = NZ.current) || void 0 === fZ ? void 0 : fZ.lobbyName) !== ZZ && null !== oN(ZZ, gZ, IZ, CZ) && (NZ.current = (0, Fr.i)(ZZ))
        }), [gZ, ZZ, IZ, CZ]), (0, GZ.useEffect)((() => {
          if (null !== ZZ && (!QZ && sZ && pZ)) return yZ.whenShown((() => {
            var fZ;
            const QZ = rZ.current === ZZ ? null : oN(ZZ, gZ, IZ, CZ);
            if (null === QZ) return;
            const aZ = (null === (fZ = NZ.current) || void 0 === fZ ? void 0 : fZ.lobbyName) === ZZ ? NZ.current : (0, Fr.i)(ZZ);
            NZ.current = null, rZ.current = ZZ,
              function(ZZ, fZ, QZ, aZ) {
                const {
                  lobbyName: sZ
                } = ZZ, GZ = () => {
                  ! function(ZZ, fZ) {
                    if (!AN()) return void fZ(!0);
                    const QZ = performance.now() + cN;
                    let aZ = 0;
                    const sZ = () => {
                      aZ = AN() ? 0 : aZ + 1, aZ >= 2 ? fZ(!0) : !bN(ZZ) || performance.now() > QZ ? fZ(!1) : setTimeout(sZ, JN)
                    };
                    setTimeout(sZ, JN)
                  }(sZ, (GZ => {
                    var pZ;
                    aZ();
                    const yZ = "auto_existing" === fZ && rN(QZ);
                    GZ && bN(sZ) && !zN(sZ) && !yZ && (nN(ZZ) ? hN(sZ) : (hN(sZ), NN(QZ), (0, Fr.e)(ZZ), Nf.f.toggleDialog("inviteLink", fZ), "inviteLink" !== (null === (pZ = Nf.f.topDialog()) || void 0 === pZ ? void 0 : pZ.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === fZ && !nN(ZZ)) return void GZ();
                ZZ.response.then((ZZ => {
                  if (!("error" in ZZ)) return ZZ.settings.canManage ? void GZ() : (hN(sZ), void aZ());
                  aZ()
                }))
              }(aZ, QZ, IZ, (() => {
                rZ.current === ZZ && (rZ.current = null)
              }))
          }))
        }), [yZ, gZ, QZ, ZZ, sZ, pZ, IZ, CZ])
      }(sZ), (0, GZ.useEffect)((() => {
        fZ && null !== sZ && hN(sZ)
      }), [fZ, sZ]), null !== sZ ? (0, IZ.jsx)(CN, {
        show: fZ,
        onClose: QZ,
        opener: sN(aZ) ? aZ : "icon"
      }) : (0, IZ.jsx)(tr.c, {
        show: fZ,
        onClose: QZ
      })
    }
    const qN = new Set;

    function zN(ZZ) {
      return qN.has(ZZ) || !!JZ.m.getItem(`worldSocialShown:${ZZ}`)
    }

    function hN(ZZ) {
      qN.add(ZZ), JZ.m.setItem(`worldSocialShown:${ZZ}`, !0)
    }

    function oN(ZZ, fZ, QZ, aZ) {
      return zN(ZZ) ? null : function(ZZ) {
        let {
          justMade: fZ,
          playerId: QZ,
          lobbyName: aZ,
          personalWorld: sZ
        } = ZZ;
        return fZ ? "auto" : !rN(QZ) && GN(aZ, sZ) ? "auto_existing" : null
      }({
        justMade: fZ,
        playerId: QZ,
        lobbyName: ZZ,
        personalWorld: aZ
      })
    }

    function nN(ZZ) {
      let {
        answer: fZ
      } = ZZ;
      return null !== fZ && "settings" in fZ && !fZ.settings.canManage
    }
    const JN = 500,
      cN = 3e4;

    function bN(ZZ) {
      return "inGame" === oZ.e.get("gameState") && vZ.gameBridge.latest("connectedGame").lobbyName === ZZ
    }

    function AN() {
      return (0, WQ.d)() || oZ.e.get("loadingOverlayVisible") || (0, yQ.o)()
    }
    var WN = QZ(42202),
      SN = QZ(6565),
      LN = QZ(2611),
      eN = QZ(6557);

    function MN(ZZ, fZ, QZ) {
      return eN.e.overridesTexture(ZZ) ? eN.e.getTexture(ZZ, fZ).url : QZ
    }
    var XN = QZ(14631);
    const dN = (ZZ, fZ) => {
        (0, GZ.useEffect)((() => {
          setTimeout((() => {
            ZZ && ZZ.current && ZZ.current.focus()
          }), 1)
        }), [fZ])
      },
      EN = (0, GZ.memo)((function(ZZ) {
        let {
          isInputActive: fZ,
          onClose: QZ,
          onChange: aZ,
          textAreaRef: sZ,
          fontSize: GZ,
          lineHeight: pZ,
          currText: yZ
        } = ZZ;
        return (0, IZ.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, IZ.jsx)("img", {
            src: MN("board_full", SN.f.BLOCK, XN),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, IZ.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: yZ,
            ref: sZ,
            style: {
              fontSize: `${GZ}rem`,
              lineHeight: `${pZ}rem`
            },
            onKeyDown: ZZ => {
              "Escape" !== ZZ.key && (ZZ.stopPropagation(), "Tab" === ZZ.key && function(ZZ) {
                ZZ.preventDefault();
                const fZ = ZZ.target,
                  {
                    value: QZ
                  } = fZ;
                let aZ = fZ.selectionStart,
                  sZ = fZ.selectionEnd,
                  GZ = QZ.slice(aZ, sZ);
                if (!GZ.includes("\n") && !ZZ.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; aZ > 0 && "\n" !== QZ[aZ - 1];) aZ--;
                const pZ = "\n" === QZ[sZ - 1];
                pZ && sZ--;
                GZ = QZ.slice(aZ, sZ);
                const yZ = GZ.split("\n").map((fZ => ZZ.shiftKey ? fZ.replace(/^\t/, "") : "\t" + fZ)).join("\n");
                if (ZZ.shiftKey && QZ.slice(aZ, sZ) === yZ) return;
                let {
                  selectionStart: rZ
                } = fZ;
                fZ.setSelectionRange(aZ, sZ), rZ > aZ && (!ZZ.shiftKey || "\t" === GZ[0]) && (rZ += ZZ.shiftKey ? -1 : 1);
                sZ = aZ + yZ.length + (pZ ? 1 : 0), document.execCommand("insertText", !1, yZ), fZ.setSelectionRange(rZ, sZ)
              }(ZZ), (0, LN.q)(ZZ.code) && QZ())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: aZ
          })]
        })
      }));

    function tN(ZZ) {
      return 1.3 * ZZ
    }

    function iN(ZZ, fZ, QZ) {
      return QZ ? (0, WN.r)(ZZ, fZ, QZ.width, QZ.height) : (0, WN.j)(ZZ, fZ)
    }
    const HN = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ, aZ;
        let {
          show: sZ,
          onOpen: pZ,
          onClose: yZ
        } = ZZ;
        const [rZ, NZ] = (0, GZ.useState)(null), gZ = (0, GZ.useRef)(null), CZ = ZZ => {
          gZ.current = ZZ, NZ(ZZ)
        }, KZ = (0, GZ.useCallback)((() => {
          const ZZ = gZ.current;
          gZ.current = null, ZZ && function(ZZ) {
            let {
              pos: fZ,
              noticeboardSpan: QZ,
              text: aZ,
              textSize: sZ,
              openedWith: GZ
            } = ZZ;
            QZ && aZ === GZ.text && sZ === GZ.textSize || vZ.gameBridge.send("writeOnBoard", {
              pos: fZ,
              text: aZ,
              ey: (0, WN.w)(GZ.text),
              textSize: sZ
            })
          }(ZZ)
        }), []);
        (0, GZ.useLayoutEffect)((() => sZ ? KZ : void 0), [sZ, KZ]), (0, RZ.c)("boardEditRequested", (ZZ => {
          var fZ, QZ;
          if (!GQ.featureFlags.canSeePlayerWrittenText) return;
          if (sZ) return void yZ();
          if (null === ZZ) return;
          const {
            pos: aZ,
            noticeboardSpan: GZ,
            text: rZ
          } = ZZ, NZ = null !== (fZ = null !== (QZ = ZZ.textSize) && void 0 !== QZ ? QZ : JZ.j.getItem("lastBoardTextSize")) && void 0 !== fZ ? fZ : 0;
          CZ({
            pos: aZ,
            noticeboardSpan: GZ,
            text: rZ,
            typed: rZ,
            textSize: NZ,
            openedWith: {
              text: rZ,
              textSize: NZ
            }
          }), JZ.j.setItem("lastBoardTextSize", NZ), pZ()
        }));
        const uZ = (0, GZ.useRef)(null);
        dN(uZ, sZ), (0, rQ.v)(uZ, {
          kind: "sign",
          submit: yZ
        });
        const qZ = (0, GZ.useRef)(null);
        (0, GZ.useLayoutEffect)((() => {
          if (sZ) return (0, hQ.d)((ZZ => {
            var fZ;
            let {
              top: QZ
            } = ZZ;
            null === (fZ = qZ.current) || void 0 === fZ || fZ.style.setProperty("--visible-top", `${QZ}px`)
          }))
        }), [sZ]), (0, eQ.b)("WriteOnBoardOpen", sZ);
        const zZ = null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.textSize) && void 0 !== fZ ? fZ : 0,
          hZ = function(ZZ, fZ) {
            const QZ = WN.b[ZZ];
            if (!fZ) return QZ.uiFontSize;
            const {
              numLines: aZ,
              charsPerLine: sZ
            } = (0, WN.E)(fZ.width, fZ.height, ZZ);
            return QZ.uiFontSize * Math.min(QZ.charsPerLine / sZ, QZ.numLines / aZ)
          }(zZ, null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.noticeboardSpan) && void 0 !== QZ ? QZ : null),
          oZ = tN(hZ);
        return (0, IZ.jsxs)(As.e, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: yZ,
          escDoesExit: !0,
          show: sZ,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, IZ.jsx)(EN, {
            isInputActive: () => sZ,
            onClose: yZ,
            onChange: ZZ => {
              const fZ = iN(ZZ.target.value, zZ, rZ.noticeboardSpan);
              fZ !== rZ.text && CZ({
                ...rZ,
                text: fZ,
                typed: fZ
              })
            },
            textAreaRef: uZ,
            fontSize: hZ,
            lineHeight: oZ,
            currText: null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.text) && void 0 !== aZ ? aZ : ""
          }), (0, IZ.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: qZ,
            onMouseDown: ZZ => {
              ZZ.preventDefault()
            },
            children: [(0, IZ.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, IZ.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((ZZ, fZ) => (0, IZ.jsx)(es.d, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var ZZ;
                  ZZ = fZ, CZ({
                    ...rZ,
                    textSize: ZZ,
                    text: iN(rZ.typed, ZZ, rZ.noticeboardSpan)
                  }), JZ.j.setItem("lastBoardTextSize", ZZ)
                },
                disabled: zZ === fZ,
                children: ZZ
              }, ZZ)))
            })]
          })]
        })
      })),
      PN = (0, GZ.memo)((function(ZZ) {
        let {
          show: fZ,
          onOpen: QZ,
          onClose: aZ
        } = ZZ;
        const [sZ, pZ] = (0, GZ.useState)(""), yZ = () => {
          aZ(), vZ.gameBridge.send("writeNameTag", sZ)
        };
        (0, NZ.i)("EditNameTag", (ZZ => {
          GQ.featureFlags.canSeePlayerWrittenText && null !== ZZ && (pZ(ZZ), QZ())
        }));
        const rZ = (0, GZ.useRef)(null);
        dN(rZ, fZ), (0, rQ.v)(rZ, {
          kind: "nameTag",
          submit: yZ
        });
        const gZ = WN.P.nameTag.uiFontSize,
          CZ = tN(gZ);
        return (0, IZ.jsxs)(As.e, {
          className: "WriteOnBoardBg",
          close: yZ,
          escDoesExit: !0,
          show: fZ,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, IZ.jsx)("div", {
            className: "NameTagTrim",
            children: (0, IZ.jsx)(EN, {
              isInputActive: () => fZ,
              onClose: yZ,
              onChange: ZZ => {
                const fZ = ZZ.target.value.replaceAll("\n", "");
                pZ((0, WN.t)(fZ, "nameTag"))
              },
              textAreaRef: rZ,
              fontSize: gZ,
              lineHeight: CZ,
              currText: sZ
            })
          }), (0, IZ.jsx)(es.d, {
            onClick: yZ,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var UN = QZ(764),
      kN = QZ(22724);

    function VN(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = (0, UN.T)(ZZ);
      return GZ[fZ] = QZ, {
        pages: GZ,
        title: aZ,
        published: sZ
      }
    }
    class DN {
      constructor(ZZ) {
        this.read = ZZ, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(ZZ) {
        this.clearTimer(), this.sentKey = JSON.stringify(ZZ), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(ZZ) {
        const fZ = this.sentAt + 600 - Date.now();
        fZ <= 0 ? this.sendIfChanged(ZZ) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), fZ))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(ZZ) {
        this.clearTimer();
        const fZ = JSON.stringify(ZZ);
        this.opening || fZ === this.sentKey || (this.sentKey = fZ, this.sentSinceOpen = !0, this.sentAt = Date.now(), vZ.gameBridge.send("writeBook", ZZ))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const YN = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        onOpen: QZ,
        onClose: aZ
      } = ZZ;
      const [sZ, pZ] = (0, GZ.useState)(""), [yZ, rZ] = (0, GZ.useState)(0), [gZ, CZ] = (0, GZ.useState)(!1), [KZ, vZ] = (0, GZ.useState)((0, UN.T)([])), [uZ, qZ] = (0, GZ.useState)("Title"), [zZ, hZ] = (0, GZ.useState)(!0), oZ = () => VN(KZ, yZ, sZ, uZ, !zZ), nZ = (0, GZ.useRef)(oZ), [JZ] = (0, GZ.useState)((() => new DN((() => nZ.current()))));
      (0, GZ.useLayoutEffect)((() => {
        nZ.current = oZ, JZ.rendered()
      })), (0, GZ.useEffect)((() => {
        if (!fZ) return;
        const ZZ = () => {
            "hidden" === document.visibilityState && JZ.saveNow()
          },
          QZ = () => {
            JZ.saveNow()
          };
        return document.addEventListener("visibilitychange", ZZ), window.addEventListener("pagehide", QZ), () => {
          document.removeEventListener("visibilitychange", ZZ), window.removeEventListener("pagehide", QZ), JZ.saveNow()
        }
      }), [fZ, JZ]);
      (0, NZ.i)("gameConnectionResumed", (() => {
        JZ.resumed()
      })), (0, NZ.i)("EditBook", (ZZ => {
        let {
          pages: fZ,
          title: aZ,
          isPublished: sZ
        } = ZZ;
        var GZ, yZ;
        GQ.featureFlags.canSeePlayerWrittenText && (null !== fZ ? (JZ.opened(VN(fZ, 0, null !== (GZ = fZ[0]) && void 0 !== GZ ? GZ : "", aZ, sZ)), vZ(fZ), pZ(null !== (yZ = fZ[0]) && void 0 !== yZ ? yZ : ""), qZ(aZ), rZ(0), CZ(!1), hZ(!sZ), QZ()) : vZ((0, UN.T)([])))
      }));
      const cZ = (0, GZ.useRef)(null),
        bZ = (0, GZ.useRef)(null);
      dN(cZ, fZ), (0, rQ.v)(cZ, {
        kind: "book"
      }), (0, rQ.v)(bZ, {
        kind: "sg"
      });
      const AZ = WN.P.book.uiFontSize,
        WZ = tN(AZ),
        SZ = ZZ => {
          gZ && (KZ[yZ] = sZ, CZ(!1)), pZ(KZ[ZZ]), rZ(ZZ)
        };
      return (0, IZ.jsxs)(As.e, {
        className: "WriteOnBoardBg",
        close: () => {
          JZ.saveNow(), aZ()
        },
        escDoesExit: !0,
        show: fZ,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, IZ.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, IZ.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: uZ,
            ref: bZ,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${WZ}rem`
            },
            onKeyDown: ZZ => {
              zZ && ZZ.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ZZ => {
              let fZ = ZZ.target.value;
              fZ = (0, WN.t)(fZ, "sg"), qZ(fZ)
            },
            readOnly: !zZ
          }), (0, IZ.jsx)("img", {
            src: MN("book_page", SN.f.ITEM, kN),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, IZ.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, IZ.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: sZ,
              ref: cZ,
              style: {
                fontSize: `${AZ}rem`,
                lineHeight: `${WZ}rem`
              },
              onKeyDown: ZZ => {
                zZ && ZZ.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: ZZ => {
                const fZ = ZZ.target.value;
                pZ((0, WN.t)(fZ, "book")), CZ(!0)
              },
              readOnly: !zZ
            })
          })]
        }), (0, IZ.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, IZ.jsx)(es.d, {
            disabled: 0 === yZ,
            onClick: () => {
              SZ(yZ - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, IZ.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, IZ.jsx)(es.d, {
            disabled: 9 === yZ,
            onClick: () => {
              SZ(yZ + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, IZ.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, IZ.jsx)(es.d, {
            onClick: () => {
              hZ(!zZ), JZ.save({
                ...oZ(),
                published: zZ
              })
            },
            className: "BookNavButton",
            children: zZ ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var ON = QZ(4610),
      FN = QZ(13285);

    function TN(ZZ) {
      let {
        show: fZ,
        buttons: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, cZ.J)(), sZ = (0, GZ.useRef)(null);
      return (0, GZ.useEffect)((() => {
        var ZZ, QZ;
        const aZ = fZ ? (0, ON.z)() : null;
        if (!aZ || !(0, xZ.k)()) return;
        const GZ = (0, ON.h)().findIndex((ZZ => ZZ.id === aZ));
        (0, FN.r)(null !== (ZZ = null === (QZ = sZ.current) || void 0 === QZ ? void 0 : QZ.children[GZ]) && void 0 !== ZZ ? ZZ : null)
      }), [fZ]), 0 === QZ.length ? null : (0, IZ.jsx)("div", {
        ref: sZ,
        className: "ClientGameInventoryButtons",
        onPointerDown: ZZ => {
          ZZ.stopPropagation()
        },
        onPointerUp: ZZ => {
          ZZ.stopPropagation()
        },
        children: QZ.map((ZZ => {
          const fZ = aZ(ZZ.labelKey);
          return (0, IZ.jsxs)(es.k, {
            className: ZZ.className,
            disabled: ZZ.disabled,
            onClick: () => {
              (0, ON.p)(ZZ)
            },
            ariaLabel: ZZ.iconOnly ? fZ : void 0,
            title: ZZ.iconOnly ? fZ : void 0,
            children: [ZZ.icon && (0, IZ.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === ZZ.icon.kind && (0, IZ.jsx)(EZ.d, {
                itemName: ZZ.icon.name,
                amount: 0
              }), "image" === ZZ.icon.kind && (0, IZ.jsx)("img", {
                src: ZZ.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === ZZ.icon.kind && (0, IZ.jsx)(iZ.d, {
                name: ZZ.icon.name
              })]
            }), !ZZ.iconOnly && fZ]
          }, ZZ.id)
        }))
      })
    }
    var RN = QZ(40012),
      mN = QZ(39528),
      lN = QZ(1764);
    let xN = null;
    window.setShowInventoryAdsOverride = ZZ => {
      xN = ZZ
    };
    const wN = 24e4;

    function jN(ZZ) {
      var fZ;
      let {
        draggedInfo: {
          name: QZ,
          attributes: aZ,
          amount: sZ
        },
        toAddRef: GZ
      } = ZZ;
      return (0, IZ.jsx)("div", {
        className: "DraggedInvenItem",
        ref: GZ,
        children: (0, IZ.jsx)(EZ.d, {
          itemName: QZ,
          amount: sZ,
          enchantmentTier: null === aZ || void 0 === aZ || null === (fZ = aZ.customAttributes) || void 0 === fZ ? void 0 : fZ.enchantmentTier,
          bar: (0, TZ.h)(aZ)
        })
      })
    }

    function BN(ZZ) {
      let {
        className: fZ = "",
        displayInfo: QZ,
        domRef: aZ
      } = ZZ;
      return (0, IZ.jsxs)(Ss.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${fZ}`,
        ref: aZ,
        children: [(0, IZ.jsx)(gZ.c, {
          text: (0, OZ.qb)(QZ.name, {
            fontStyle: QZ.fontStyle
          })
        }), (0, IZ.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, IZ.jsx)(gZ.c, {
            text: QZ.desc
          })
        })]
      })
    }

    function Zg(ZZ) {
      let {
        info: fZ,
        draggedInfo: QZ
      } = ZZ;
      const aZ = (0, GZ.useRef)(null);
      return (0, GZ.useLayoutEffect)((() => {
        const ZZ = aZ.current,
          {
            left: QZ,
            top: sZ
          } = function(ZZ, fZ, QZ, aZ) {
            const sZ = aZ.left * QZ.width / 100 + 4,
              GZ = QZ.width - aZ.right * QZ.width / 100 - 4 - fZ.width,
              pZ = aZ.top * QZ.height / 100 + 4,
              yZ = QZ.height - 4 - fZ.height;
            return {
              left: Math.max(sZ, Math.min(ZZ.x - fZ.width / 2, GZ)),
              top: Math.max(pZ, Math.min(ZZ.y - 48 - fZ.height, yZ))
            }
          }({
            x: fZ.initTouchX,
            y: fZ.initTouchY
          }, {
            width: ZZ.offsetWidth,
            height: ZZ.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, oZ.e.get("notchSize"));
        ZZ.style.left = `${QZ}px`, ZZ.style.top = `${sZ}px`
      }), [fZ]), (0, IZ.jsxs)(Ss.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: aZ,
        children: [(0, IZ.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: QZ.amount / fZ.maxAmount * 100 + "%"
          }
        }), (0, IZ.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [QZ.amount, "/", fZ.maxAmount]
        })]
      })
    }
    var fg = QZ(913);
    const Qg = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        onOpen: QZ,
        onClose: aZ
      } = ZZ;
      const sZ = (0, GZ.useRef)({
          pos: null
        }),
        [pZ, yZ] = (0, GZ.useState)([0, 0, 0, 0]),
        {
          userContext: rZ
        } = (0, Rs.d)();
      (0, RZ.c)("ironChestOpenRequested", (ZZ => {
        let {
          pos: fZ,
          ownerDbId: aZ,
          cachedPasskey: GZ
        } = ZZ;
        if (sZ.current.pos = fZ, aZ !== rZ.whamm) return null !== GZ ? (yZ(GZ), void NZ(GZ)) : void QZ();
        NZ(pZ)
      })), (0, RZ.c)("localEffectUpdated", (ZZ => {
        "Thief" === ZZ && aZ()
      }));
      const NZ = ZZ => {
        const {
          pos: fZ
        } = sZ.current;
        vZ.gameBridge.send("openIronChest", {
          pos: fZ,
          ty: ZZ
        })
      };
      return (0, IZ.jsx)(As.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: aZ,
        escDoesExit: !0,
        show: fZ,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, IZ.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, IZ.jsx)(ag, {
            ty: pZ,
            onPasskeyUpdated: yZ,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              NZ(pZ)
            }
          })
        })
      })
    }));

    function ag(ZZ) {
      let {
        className: fZ = "",
        ty: QZ,
        onPasskeyUpdated: aZ,
        confirmText: sZ,
        onConfirm: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, cZ.J)();
      return (0, IZ.jsxs)("div", {
        className: `${fZ} IronChestPasskeyInput`,
        children: [(0, IZ.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: pZ("ironChest:passkeyInputTitle")
        }), (0, IZ.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(fg.h.ironChestPasskeyLength).fill(0).map(((ZZ, fZ) => (0, IZ.jsx)(sg, {
            digit: QZ[fZ],
            onPasskeyDigitUpdated: ZZ => {
              const sZ = [...QZ];
              sZ[fZ] = ZZ, aZ(sZ)
            }
          }, fZ)))
        }), (0, IZ.jsx)(es.k, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: GZ,
          children: pZ(sZ)
        })]
      })
    }

    function sg(ZZ) {
      let {
        digit: fZ,
        onPasskeyDigitUpdated: QZ
      } = ZZ;
      return (0, IZ.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, IZ.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, IZ.jsx)(es.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              QZ(OZ.d.mod(fZ + 1, 10))
            },
            children: (0, IZ.jsx)(iZ.d, {
              name: "angle-up"
            })
          }), (0, IZ.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: fZ
          }), (0, IZ.jsx)(es.k, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              QZ(OZ.d.mod(fZ - 1, 10))
            },
            children: (0, IZ.jsx)(iZ.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Gg(ZZ, fZ) {
      return function(ZZ) {
        return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0
      }(fZ) ? Math.floor((null !== ZZ && void 0 !== ZZ ? ZZ : 0) / fZ) : null
    }

    function pg(ZZ, fZ, QZ) {
      const aZ = Gg(ZZ, fZ);
      return null === aZ ? 0 : aZ === QZ ? 100 : (null !== ZZ && void 0 !== ZZ ? ZZ : 0) % fZ / fZ * 100
    }
    var yg = QZ(39803),
      rg = QZ(42990);

    function Ng(ZZ) {
      let {
        specialItemInfo: fZ,
        setHovered: QZ,
        pointerDown: aZ,
        pointerUp: sZ,
        enchantingTablePosition: pZ,
        enchantingTableBlockName: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, cZ.J)(), [NZ, gZ] = (0, GZ.useState)(null), [CZ, KZ] = (0, GZ.useState)(null), uZ = (0, nZ.i)("auraPerLevel"), qZ = Gg((0, RZ.i)("aura"), uZ);
      (0, GZ.useEffect)((() => {
        if (!fZ) return void gZ(null);
        let ZZ = !0;
        return vZ.gameBridge.query("enchantingOffer", {
          slot: fZ.idx,
          name: fZ.name,
          blockName: yZ
        }).then((QZ => {
          var aZ, sZ;
          let {
            perks: GZ,
            options: pZ
          } = QZ;
          if (!ZZ) return;
          const yZ = {
            isEnchantable: GZ.length > 0,
            possibleEnchantments: GZ,
            options: pZ.map((ZZ => {
              let {
                level: fZ,
                odds: QZ
              } = ZZ;
              return {
                level: fZ,
                possibilities: Object.fromEntries(QZ.map(((ZZ, fZ) => [`Tier ${fZ+1}`, ZZ])))
              }
            })),
            isAlreadyEnchanted: GZ.length > 0 && void 0 !== (null === (aZ = fZ.attributes) || void 0 === aZ || null === (sZ = aZ.customAttributes) || void 0 === sZ ? void 0 : sZ.enchantmentTier)
          };
          gZ(yZ), (ZZ => {
            const fZ = ZZ.options.map((ZZ => Object.entries(ZZ.possibilities).map((ZZ => {
              let [fZ, QZ] = ZZ;
              return {
                str: `${fZ}: ${QZ>0?QZ<.01?QZ.toPrecision(1):QZ.toFixed(2):0}%\n`,
                style: {
                  color: OZ.ib[fZ]
                }
              }
            }))));
            KZ(fZ)
          })(yZ)
        })), () => {
          ZZ = !1
        }
      }), [fZ, pZ, yZ]);
      const zZ = [];
      for (let GZ = 0; GZ < rg.f; GZ++) {
        const ZZ = null === NZ || void 0 === NZ ? void 0 : NZ.options[GZ],
          aZ = !ZZ || null === qZ || ZZ.level > qZ;
        zZ.push((0, IZ.jsx)(es.d, {
          className: "EnchantmentButton",
          onPointerEnter: ZZ ? ZZ => null === QZ || void 0 === QZ ? void 0 : QZ()(!0, {
            name: "",
            desc: CZ[GZ]
          }, ZZ) : void 0,
          onPointerLeave: ZZ ? () => null === QZ || void 0 === QZ ? void 0 : QZ()(!1) : void 0,
          onClick: aZ ? void 0 : () => {
            vZ.gameBridge.send("enchantItem", {
              slot: fZ.idx,
              level: ZZ.level,
              tablePos: pZ
            }), gZ(null)
          },
          disabled: aZ,
          children: ZZ ? (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [rZ("enchantments:cost"), ": ", rZ("enchantments:levels", {
                level: ZZ.level
              })]
            }), (0, IZ.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, IZ.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, IZ.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: rZ("enchantments:tier")
                }), Object.entries(ZZ.possibilities).map((ZZ => {
                  let [fZ, QZ] = ZZ;
                  return 0 === QZ ? null : (0, IZ.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: OZ.ib[fZ]
                    },
                    children: fZ
                  }, fZ)
                }))]
              }), (0, IZ.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, IZ.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: rZ("enchantments:odds")
                }), Object.entries(ZZ.possibilities).map((ZZ => {
                  let [fZ, QZ] = ZZ;
                  return 0 === QZ ? null : (0, IZ.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: OZ.ib[fZ]
                    },
                    children: [QZ > 0 && QZ < .1 ? "<0.1" : QZ.toFixed(0 < QZ && QZ < .95 ? 1 : 0), "%"]
                  }, fZ)
                }))]
              })]
            })]
          }) : !1 === (null === NZ || void 0 === NZ ? void 0 : NZ.isEnchantable) ? (0, IZ.jsx)("h1", {
            className: "EnchantmentLevels",
            children: rZ("enchantments:notEnchantable")
          }) : (0, IZ.jsx)("h1", {
            className: "EnchantmentLevels",
            children: rZ("enchantments:enterItem")
          })
        }, GZ))
      }
      return (0, IZ.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, IZ.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: yZ
        }), (0, IZ.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, IZ.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, IZ.jsx)(Zf, {
              idx: mZ,
              setHovered: ZZ => {
                null === QZ || void 0 === QZ || QZ(mZ)(ZZ)
              },
              pointerDown: aZ,
              pointerUp: sZ,
              draggedInfo: null,
              specialItemInfo: fZ,
              variation: "Enchanting Table"
            }), NZ && NZ.possibleEnchantments.length > 0 && (0, IZ.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, IZ.jsx)("h2", {
                children: "Possible Perks:"
              }), NZ.possibleEnchantments.map((ZZ => (0, IZ.jsxs)(GZ.Fragment, {
                children: [(0, IZ.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, IZ.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, IZ.jsx)(EZ.d, {
                      itemName: `${ZZ} Enchantment`,
                      amount: 1
                    })
                  }), (0, IZ.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: ZZ
                  })]
                }), (0, IZ.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: rZ((0, yg.g)(ZZ).translationKey)
                })]
              }, ZZ)))]
            })]
          }), (0, IZ.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [NZ && NZ.isAlreadyEnchanted && (0, IZ.jsx)(Ss.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: rZ("enchantments:alreadyEnchanted")
            }), zZ]
          })]
        })]
      })
    }
    var gg = QZ(42994);

    function Ig(ZZ) {
      var fZ;
      let {
        specialItemInfo: QZ,
        setSpecialItemInfo: aZ,
        setHovered: sZ,
        pointerDown: pZ,
        pointerUp: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, cZ.J)(), NZ = (0, RZ.f)("inventory", (ZZ => ZZ.freeSlots)), [gZ, CZ] = (0, GZ.useState)(null);
      (0, GZ.useEffect)((() => {
        if (QZ) {
          const ZZ = (0, gg.e)(QZ.name, QZ.amount);
          CZ({
            salvageable: !!ZZ,
            produces: ZZ
          })
        } else CZ(null)
      }), [QZ, null === QZ || void 0 === QZ ? void 0 : QZ.name, null === QZ || void 0 === QZ ? void 0 : QZ.amount]);
      const KZ = !!QZ && !(null === gZ || void 0 === gZ || !gZ.salvageable) && !(null !== (fZ = gZ.produces) && void 0 !== fZ && fZ.some((ZZ => {
        let {
          amt: fZ
        } = ZZ;
        return fZ < 1
      })));
      return (0, IZ.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, IZ.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: rZ("item:salvagingTable")
        }), (0, IZ.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, IZ.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, IZ.jsx)(Zf, {
              idx: mZ,
              setHovered: ZZ => {
                null === sZ || void 0 === sZ || sZ(mZ)(ZZ)
              },
              pointerDown: pZ,
              pointerUp: yZ,
              draggedInfo: null,
              specialItemInfo: QZ,
              variation: "Salvaging Table"
            })
          }), (0, IZ.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, IZ.jsx)(es.d, {
              className: "SalvageButton",
              onClick: KZ ? () => {
                const {
                  idx: ZZ,
                  name: fZ,
                  amount: sZ
                } = QZ;
                vZ.gameBridge.send("salvageItem", {
                  slot: ZZ,
                  name: fZ,
                  amount: sZ
                }) && (CZ(null), aZ(null))
              } : void 0,
              disabled: !KZ,
              children: gZ ? gZ.salvageable ? gZ.produces.some((ZZ => {
                let {
                  amt: fZ
                } = ZZ;
                return fZ < 1
              })) ? (0, IZ.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, IZ.jsx)("div", {
                  className: "SalvageText Error",
                  children: rZ("salvagingTable:notEnoughResources")
                })
              }) : NZ < gZ.produces.length ? (0, IZ.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, IZ.jsx)("div", {
                  className: "SalvageText Error",
                  children: rZ("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, IZ.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, IZ.jsx)("div", {
                  className: "SalvageText",
                  children: rZ("salvagingTable:salvage")
                }), (0, IZ.jsx)("div", {
                  className: "SalvageIcons",
                  children: gZ.produces.map(((ZZ, fZ) => {
                    let {
                      item: QZ,
                      amt: aZ
                    } = ZZ;
                    return (0, IZ.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: QZ,
                        amount: Math.floor(aZ)
                      })
                    }, fZ)
                  }))
                })]
              }) : (0, IZ.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, IZ.jsx)("div", {
                  className: "SalvageText Error",
                  children: rZ("salvagingTable:unsalvageable")
                })
              }) : (0, IZ.jsx)(IZ.Fragment, {})
            })
          })]
        })]
      })
    }
    var Cg = QZ(155),
      Kg = QZ(10264),
      vg = QZ(5969),
      ug = QZ(2253),
      qg = QZ(13302),
      zg = QZ(2237);

    function hg(ZZ, fZ) {
      const QZ = ZZ.map((ZZ => {
          let {
            items: fZ
          } = ZZ;
          return function(ZZ) {
            return JSON.stringify([...new Set(ZZ)].sort())
          }(fZ)
        })),
        aZ = new Map;
      for (const pZ of QZ) {
        var sZ;
        aZ.set(pZ, (null !== (sZ = aZ.get(pZ)) && void 0 !== sZ ? sZ : 0) + 1)
      }
      const GZ = new Map;
      return ZZ.map(((ZZ, sZ) => {
        let {
          items: pZ,
          amt: yZ
        } = ZZ, rZ = 0;
        const NZ = [];
        for (const QZ of new Set(pZ)) {
          const ZZ = fZ(QZ);
          rZ += ZZ, ZZ > 0 && NZ.push(QZ)
        }
        0 === NZ.length && NZ.push(pZ[0]);
        const gZ = QZ[sZ];
        let IZ = rZ;
        if (aZ.get(gZ) > 1) {
          var CZ;
          const ZZ = null !== (CZ = GZ.get(gZ)) && void 0 !== CZ ? CZ : rZ;
          IZ = Math.max(Math.min(yZ, ZZ), 0), GZ.set(gZ, ZZ - IZ)
        }
        return {
          shownItems: NZ,
          need: yZ,
          have: IZ,
          missing: Math.max(yZ - IZ, 0)
        }
      }))
    }

    function og(ZZ, fZ, QZ) {
      const aZ = ZZ.trim().toLowerCase();
      if ("" === aZ) return 0;
      let sZ = null;
      for (const GZ of fZ) {
        const ZZ = GZ.toLowerCase().indexOf(aZ);
        if (0 === ZZ) return 0;
        ZZ > 0 && (sZ = 1)
      }
      if (null !== sZ) return sZ;
      for (const GZ of QZ)
        if (GZ.toLowerCase().includes(aZ)) return 2;
      return null
    }

    function ng(ZZ) {
      return ZZ.map((ZZ => {
        var fZ;
        return ZZ ? {
          name: ZZ.name,
          amount: null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : 1
        } : null
      }))
    }

    function Jg(ZZ) {
      return ZZ < 1e3 ? `${ZZ}` : ZZ < 1e4 ? Math.floor(ZZ / 100) / 10 + "k" : `${Math.floor(ZZ/1e3)}k`
    }
    var cg = QZ(43002),
      bg = QZ(4844);
    const Ag = es.d,
      Wg = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Sg = () => {
        const ZZ = (0, Rf.e)();
        return ZZ ? ZZ.getPadRepeatTiming(Wg) : Wg
      };

    function Lg(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = (0, lZ.s)(fZ, ZZ);
      let pZ = null === (aZ = fZ[ZZ]) || void 0 === aZ ? void 0 : aZ.description;
      if (QZ && (null === (sZ = (0, cg.f)().get(ZZ)) || void 0 === sZ || !sZ.hideIngredients)) {
        pZ ? (pZ = (0, OZ.qb)(pZ), pZ.push({
          str: "\n"
        })) : pZ = [], pZ.push({
          str: "\n"
        }), pZ.push({
          str: "Can be crafted from:\n"
        });
        for (const ZZ of QZ) "string" === typeof ZZ && (pZ.push({
          icon: ZZ,
          style: {
            fontSize: "1.5em"
          }
        }), pZ.push({
          str: " "
        }), pZ.push(...(0, OZ.qb)((0, lZ.s)(fZ, ZZ))), pZ.push({
          str: "\n"
        }))
      }
      return {
        name: GZ,
        desc: pZ
      }
    }

    function eg(ZZ) {
      let {
        name: fZ,
        GI: QZ
      } = ZZ;
      return `${fZ}_${QZ}`
    }

    function Mg(ZZ) {
      var fZ;
      let {
        onClick: QZ,
        itemName: aZ,
        recipeId: sZ,
        isSelected: pZ,
        haveIngredients: rZ,
        craftable: NZ,
        setHovered: CZ,
        padActions: KZ,
        marked: vZ,
        lock: uZ,
        itemInfo: qZ
      } = ZZ;
      const zZ = (0, GZ.useRef)(null);
      return (0, qg.d)(zZ, {
        press: ZZ => !rZ || "secondary" === ZZ && !NZ ? (KZ.refuse(), !1) : "primary" === ZZ ? (KZ.choose(), !0) : KZ.craft(),
        release: KZ.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, IZ.jsxs)("div", {
        ref: zZ,
        className: yZ()("InvenItem", {
          CraftableItemNotEnoughIngredients: !rZ && !uZ,
          CraftableItemMarked: vZ,
          CraftableItemLocked: void 0 !== uZ,
          CraftableItemLockedFar: (null !== (fZ = null === uZ || void 0 === uZ ? void 0 : uZ.stepsAway) && void 0 !== fZ ? fZ : 1) > 1
        }),
        "data-recipe-key": sZ,
        "data-pad-inventory-default": pZ ? "" : void 0,
        onClick: QZ,
        style: {
          cursor: pZ ? null : "pointer"
        },
        onPointerEnter: ZZ => {
          null === CZ || void 0 === CZ || CZ(!0, Lg(aZ, qZ)), !pZ && (0, zg.n)(ZZ.nativeEvent) && (0, Qf.f)() && QZ()
        },
        onPointerLeave: () => {
          null === CZ || void 0 === CZ || CZ(!1)
        },
        children: [(0, IZ.jsx)(EZ.d, {
          itemName: aZ,
          amount: 1
        }), vZ && (0, IZ.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), uZ && (0, IZ.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, IZ.jsx)(iZ.d, {
            name: "lock"
          }), (0, IZ.jsx)(gZ.c, {
            text: uZ.tag
          })]
        })]
      })
    }

    function Xg(ZZ) {
      let {
        idx: fZ,
        status: QZ,
        shownItem: aZ,
        dim: sZ,
        onHoverStart: pZ,
        onHoverEnd: rZ,
        onPadBack: NZ
      } = ZZ;
      const gZ = (0, GZ.useRef)(null);
      (0, qg.d)(gZ, {
        press: () => !1,
        back: NZ,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const CZ = QZ.need > 0 ? Math.min(QZ.have / QZ.need, 1) : 1;
      return (0, IZ.jsxs)("div", {
        ref: gZ,
        className: yZ()("CupTile", {
          Short: QZ.missing > 0
        }),
        style: {
          width: sZ,
          height: sZ
        },
        "data-craft-ingredient": fZ,
        onPointerEnter: pZ,
        onPointerLeave: rZ,
        children: [(0, IZ.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${CZ})`
          }
        }), (0, IZ.jsx)(EZ.d, {
          itemName: aZ,
          amount: 0
        }), (0, IZ.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [Jg(QZ.have), "/", Jg(QZ.need)]
        })]
      })
    }

    function dg(ZZ) {
      var fZ, QZ, aZ, sZ, pZ;
      let {
        show: rZ,
        recipeItem: {
          name: NZ,
          GI: CZ,
          requires: KZ,
          produces: uZ,
          haveIngredients: qZ
        },
        detail: zZ,
        onCraft: hZ,
        setHovered: oZ,
        craftButtonRef: nZ,
        onPadBack: JZ,
        showPadShortcut: bZ,
        refusedCount: AZ,
        lock: WZ,
        itemInfo: SZ
      } = ZZ;
      const {
        t: LZ
      } = (0, cZ.J)(), eZ = null !== zZ && !zZ.roomForOne, MZ = null !== (fZ = null === zZ || void 0 === zZ ? void 0 : zZ.craftAllTimes) && void 0 !== fZ ? fZ : 0, XZ = hg(KZ, (ZZ => {
        var fZ;
        return null !== (fZ = null === zZ || void 0 === zZ ? void 0 : zZ.amounts[ZZ]) && void 0 !== fZ ? fZ : 0
      }));
      let dZ = "4rem",
        tZ = 4;
      3 === KZ.length || 4 === KZ.length ? dZ = "3.75rem" : KZ.length >= 5 && (dZ = "3rem"), 4 === KZ.length ? tZ = 2 : KZ.length <= 6 && (tZ = 3);
      const iZ = `calc(${tZ} * ${dZ} + ${tZ-1} * 0.4rem + 1px)`,
        HZ = (0, GZ.useRef)(null),
        PZ = (0, GZ.useRef)(null);
      (0, GZ.useLayoutEffect)((() => {
        HZ.current.scrollTop = 0
      }), [NZ, CZ]);
      const UZ = (0, GZ.useRef)(AZ);
      (0, GZ.useEffect)((() => {
        if (AZ === UZ.current) return;
        UZ.current = AZ;
        const ZZ = (0, bg.b)() ? [{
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
        for (const aZ of null !== (fZ = null === (QZ = HZ.current) || void 0 === QZ ? void 0 : QZ.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== fZ ? fZ : []) {
          var fZ, QZ;
          aZ.animate(ZZ, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [AZ]);
      const kZ = (ZZ, fZ, QZ) => {
          var aZ;
          if ((0, cg.f)().has(NZ)) return void(QZ && clearInterval(VZ.current));
          const sZ = null !== (aZ = null === zZ || void 0 === zZ ? void 0 : zZ.resultStackable) && void 0 !== aZ && aZ,
            GZ = ng(vZ.gameBridge.latest("inventory").player),
            {
              pI: pZ,
              jN: yZ,
              amountAddedToSlot: rZ
            } = vZ.gameBridge.send("craftRecipe", {
              name: NZ,
              GI: CZ,
              times: fZ || ZZ && sZ ? null : 1
            });
          if (pZ > 0) {
            const fZ = [],
              aZ = new Set(KZ.flatMap((ZZ => {
                let {
                  items: fZ
                } = ZZ;
                return fZ
              }))),
              pZ = function(ZZ, fZ, QZ) {
                const aZ = [];
                for (let sZ = 0; sZ < ZZ.length; sZ++) {
                  const GZ = ZZ[sZ];
                  if (!GZ || !QZ.has(GZ.name)) continue;
                  const pZ = fZ[sZ],
                    yZ = (null === pZ || void 0 === pZ ? void 0 : pZ.name) === GZ.name ? pZ.amount : 0;
                  yZ < GZ.amount && aZ.push({
                    idx: sZ,
                    itemName: GZ.name,
                    amount: GZ.amount - yZ
                  })
                }
                return aZ
              }(GZ, ng(vZ.gameBridge.latest("inventory").player), aZ).slice(0, 12),
              IZ = QZ ? 0 : Math.min(50, 400 / pZ.length),
              CZ = QZ ? 220 : 320;
            for (const ZZ of pZ) {
              var gZ;
              const QZ = KZ.findIndex((fZ => {
                  let {
                    items: QZ
                  } = fZ;
                  return QZ.includes(ZZ.itemName)
                })),
                aZ = null === (gZ = HZ.current) || void 0 === gZ ? void 0 : gZ.querySelector(`[data-craft-ingredient="${QZ}"]`),
                sZ = (0, lZ.d)(ZZ.idx);
              aZ && sZ && fZ.push({
                kind: "ingredient",
                itemName: ZZ.itemName,
                amount: ZZ.amount,
                jN: ZZ.idx,
                from: sZ,
                to: (0, lZ.d)(aZ),
                delayMs: Math.round(fZ.length * IZ),
                durationMs: CZ
              })
            }
            let uZ;
            if (null !== yZ && rZ > 0 && PZ.current) {
              const ZZ = fZ.length > 0 ? fZ[fZ.length - 1].delayMs + .6 * CZ : 0;
              uZ = {
                itemName: NZ,
                amount: rZ,
                jN: yZ,
                from: (0, lZ.d)(PZ.current),
                delayMs: Math.round(ZZ)
              }
            }
            hZ(uZ, ZZ && !sZ ? yZ : null, fZ), mN.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        VZ = (0, GZ.useRef)(null);
      (0, GZ.useEffect)((() => () => {
        clearInterval(VZ.current)
      }), []);
      const DZ = (ZZ, fZ) => {
          kZ(ZZ, !1, !1), clearInterval(VZ.current), fZ && (VZ.current = setTimeout((() => {
            VZ.current = setInterval((() => {
              kZ(ZZ, !1, !0)
            }), fZ.intervalMs)
          }), fZ.initialDelayMs))
        },
        YZ = () => {
          clearInterval(VZ.current)
        },
        OZ = !qZ || eZ || Boolean(WZ),
        FZ = (0, GZ.useRef)(null),
        TZ = null !== (QZ = null === (aZ = (0, gQ.b)()) || void 0 === aZ ? void 0 : aZ.hideButtonHints) && void 0 !== QZ && QZ,
        RZ = null !== (sZ = null === (pZ = (0, Rf.e)()) || void 0 === pZ ? void 0 : pZ.getBoundButton("inventorySecondary")) && void 0 !== sZ ? sZ : null,
        mZ = () => !OZ && (kZ(!1, !0, !1), !0);
      (0, qg.d)(nZ, {
        press: ZZ => "secondary" === ZZ ? mZ() : !OZ && (DZ(!1, Sg()), !0),
        release: YZ,
        back: JZ,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, qg.d)(FZ, {
        press: mZ,
        back: JZ,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [xZ, wZ] = (0, GZ.useState)(0), [jZ, BZ] = (0, GZ.useState)(null);
      (0, GZ.useEffect)((() => {
        if (!0 === rZ) {
          wZ(0);
          const ZZ = setInterval((() => {
            wZ((ZZ => ZZ + 1))
          }), 1e3);
          return () => {
            clearInterval(ZZ)
          }
        }
        return () => {}
      }), [rZ]);
      const Zf = null === zZ || void 0 === zZ ? void 0 : zZ.ingredientsCraftedFrom,
        ff = (0, GZ.useRef)(oZ);
      (0, GZ.useEffect)((() => {
        ff.current = oZ
      }), [oZ]);
      const Qf = !(null === WZ || void 0 === WZ || !WZ.hideIngredients);
      (0, GZ.useEffect)((() => {
        var ZZ, fZ;
        if (!jZ) return;
        if (Qf) return BZ(null), void(null === (fZ = ff.current) || void 0 === fZ || fZ.call(ff, !1));
        const QZ = jZ[xZ % jZ.length];
        null === (ZZ = ff.current) || void 0 === ZZ || ZZ.call(ff, !0, Lg(QZ, SZ, null === Zf || void 0 === Zf ? void 0 : Zf[QZ]))
      }), [jZ, xZ, SZ, Zf, Qf]);
      const af = !!WZ,
        sf = (0, GZ.useRef)(!1);
      (0, GZ.useEffect)((() => {
        var ZZ;
        af && (clearInterval(VZ.current), Qf && sf.current && (sf.current = !1, null === (ZZ = ff.current) || void 0 === ZZ || ZZ.call(ff, !1)))
      }), [af, Qf]);
      const Gf = (0, lZ.s)(SZ, NZ);
      return (0, IZ.jsxs)("div", {
        ref: HZ,
        className: "CraftableInfo SmallTextBold",
        children: [(0, IZ.jsx)("div", {
          className: "CraftableHeader",
          children: (0, IZ.jsx)(gZ.c, {
            text: Gf
          })
        }), !Qf && (0, IZ.jsx)("div", {
          className: yZ()("CraftableIngredients", {
            Compact: KZ.length >= 5
          }),
          style: {
            maxWidth: iZ
          },
          children: XZ.map(((ZZ, fZ) => {
            const QZ = ZZ.shownItems[xZ % ZZ.shownItems.length];
            return (0, IZ.jsx)(Xg, {
              idx: fZ,
              status: ZZ,
              shownItem: QZ,
              dim: dZ,
              onHoverStart: () => {
                BZ(ZZ.shownItems)
              },
              onHoverEnd: () => {
                BZ(null), null === oZ || void 0 === oZ || oZ(!1)
              },
              onPadBack: JZ
            }, fZ)
          }))
        }), WZ && (0, IZ.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, IZ.jsx)(gZ.c, {
            text: WZ.reason
          })
        }), !WZ && (!qZ || eZ) && (0, IZ.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!qZ && "Missing ingredients", (0, IZ.jsx)("br", {}), eZ && "Inventory is full"]
        }), !Qf && (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsxs)(Ag, {
            ref: nZ,
            className: "DoCraftButton",
            onPointerDown: ZZ => {
              DZ((0, lZ.x)(ZZ), (0, zg.n)(ZZ.nativeEvent) ? Sg() : Wg)
            },
            onPointerUp: YZ,
            onPointerLeave: YZ,
            disabled: OZ,
            children: [bZ && RZ && !OZ && !TZ && (0, IZ.jsx)(NQ.e, {
              className: "CraftShortcutGlyph",
              glyph: RZ
            }), (0, IZ.jsx)("div", {
              ref: PZ,
              className: "DoCraftItem",
              onPointerEnter: () => {
                sf.current = !0, null === oZ || void 0 === oZ || oZ(!0, Lg(NZ, SZ))
              },
              onPointerLeave: () => {
                sf.current = !1, null === oZ || void 0 === oZ || oZ(!1)
              },
              children: (0, IZ.jsx)(EZ.d, {
                itemName: NZ,
                amount: uZ
              })
            })]
          }), (0, IZ.jsxs)(Ag, {
            ref: FZ,
            className: "DoCraftAllButton",
            onPointerDown: ZZ => {
              kZ((0, lZ.x)(ZZ), !0, !1)
            },
            disabled: OZ,
            children: [(0, IZ.jsx)("span", {
              className: "CraftAllLabel",
              children: LZ("general:craftAll")
            }), MZ > 0 && (0, IZ.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", Jg(MZ)]
            })]
          })]
        })]
      })
    }

    function Eg(ZZ) {
      let {
        selectedIdx: fZ,
        hidden: QZ
      } = ZZ;
      const aZ = (0, xZ.w)(),
        sZ = (0, GZ.useRef)(null);
      return (0, GZ.useLayoutEffect)((() => {
        const ZZ = sZ.current,
          aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.parentElement;
        if (!aZ || !ZZ) return;
        const GZ = aZ.querySelector(".CraftableItems");
        QZ && (ZZ.style.opacity = "0");
        const pZ = new ResizeObserver((() => {
            var sZ, pZ;
            if (QZ) return void(ZZ.style.opacity = "0");
            const yZ = null === GZ || void 0 === GZ ? void 0 : GZ.children[fZ],
              rZ = null === (sZ = null !== (pZ = null === yZ || void 0 === yZ ? void 0 : yZ.querySelector(".InvenItem")) && void 0 !== pZ ? pZ : yZ) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect();
            if (!rZ || 0 === rZ.width) return void(ZZ.style.opacity = "0");
            const NZ = aZ.getBoundingClientRect();
            ZZ.style.opacity = "1", ZZ.style.width = `${rZ.width}px`, ZZ.style.height = `${rZ.height}px`, ZZ.style.transform = `translate(${rZ.left-NZ.left+aZ.scrollLeft}px, ${rZ.top-NZ.top+aZ.scrollTop}px)`
          })),
          yZ = new MutationObserver((() => {
            pZ.unobserve(aZ), pZ.observe(aZ)
          }));
        return pZ.observe(aZ), GZ && (yZ.observe(GZ, {
          childList: !0,
          subtree: !0
        }), pZ.observe(GZ)), () => {
          yZ.disconnect(), pZ.disconnect()
        }
      }), [fZ, QZ]), (0, IZ.jsx)("div", {
        ref: sZ,
        className: yZ()("SelectionReticle", {
          Secondary: aZ
        })
      })
    }

    function tg(ZZ, fZ, QZ) {
      return ZZ ? (0, Cg.e)(Kg.j, ZZ) ? ig(ZZ, fZ, QZ) : ZZ : QZ("classicGame:handCrafting")
    }

    function ig(ZZ, fZ, QZ) {
      var aZ;
      const sZ = null === (aZ = fZ[ZZ]) || void 0 === aZ ? void 0 : aZ.displayName;
      if ("string" === typeof sZ) return QZ(sZ);
      const GZ = vZ.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(sZ) ? sZ.map((ZZ => {
        if ("string" === typeof ZZ) return ZZ;
        if ("translationKey" in ZZ) return QZ(ZZ.translationKey, (0, cZ.v)(ZZ.params, GZ));
        if ("str" in ZZ) {
          if ("string" === typeof ZZ.str) return ZZ.str;
          if ("translationKey" in ZZ.str) return QZ(ZZ.str.translationKey, (0, cZ.v)(ZZ.str.params, GZ))
        }
        return ""
      })).join("") : sZ && "translationKey" in sZ ? QZ(sZ.translationKey, (0, cZ.v)(sZ.params, GZ)) : ZZ
    }

    function Hg(ZZ, fZ) {
      return ZZ === fZ || null !== ZZ && null !== fZ && ZZ.name === fZ.name && ZZ.GI === fZ.GI
    }

    function Pg(ZZ) {
      var fZ, QZ, aZ;
      let {
        show: sZ,
        onCraft: pZ,
        dispatchSelectedCraftable: yZ,
        selectedCraftable: rZ,
        craftingStation: NZ,
        setHovered: gZ
      } = ZZ;
      const {
        t: CZ
      } = (0, cZ.J)(), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(0);
      (0, GZ.useEffect)((() => {
        sZ || (uZ(""), zZ((ZZ => ZZ + 1)))
      }), [sZ]);
      const [hZ, oZ] = (0, GZ.useState)(NZ);
      hZ !== NZ && (oZ(NZ), "" !== KZ && (uZ(""), zZ((ZZ => ZZ + 1))));
      const nZ = (0, GZ.useRef)(null),
        JZ = (0, GZ.useRef)(null),
        bZ = (0, Qf.i)(),
        AZ = bZ.showing && "recipe" === bZ.kind,
        [WZ, SZ] = (0, GZ.useState)(0),
        LZ = null !== NZ && void 0 !== NZ ? NZ : null,
        eZ = (0, GZ.useRef)(null),
        MZ = ZZ => {
          return !((fZ = eZ.current) === (QZ = ZZ) || null !== fZ && null !== QZ && fZ.station === QZ.station && Hg(fZ.recipe, QZ.recipe)) && (eZ.current = ZZ, vZ.gameBridge.send("focusCrafting", ZZ), !0);
          var fZ, QZ
        };
      MZ(sZ ? {
        station: LZ,
        recipe: (null === (fZ = eZ.current) || void 0 === fZ ? void 0 : fZ.station) === LZ ? eZ.current.recipe : null
      } : null);
      let XZ = vZ.gameBridge.latest("crafting");
      const dZ = (0, RZ.i)("itemInfo"),
        EZ = "" !== KZ.trim(),
        tZ = (0, cg.J)(),
        iZ = (0, cg.F)(),
        HZ = (0, cg.M)(),
        PZ = function(ZZ, fZ) {
          const [QZ, aZ] = (0, GZ.useState)(!1);
          (0, GZ.useEffect)((() => {
            if (!ZZ) return void aZ(!1);
            const fZ = setTimeout((() => {
              aZ(!0)
            }), 0);
            return () => {
              clearTimeout(fZ)
            }
          }), [ZZ]);
          const sZ = ZZ && QZ,
            pZ = (0, GZ.useRef)({
              station: fZ,
              at: new Map
            });
          return (pZ.current.station !== fZ || !sZ && pZ.current.at.size > 0) && (pZ.current = {
            station: fZ,
            at: new Map
          }), sZ ? pZ.current.at : null
        }(sZ, NZ);
      let UZ = XZ.recipes.filter((ZZ => {
        let {
          listed: fZ
        } = ZZ;
        return fZ
      }));
      if (EZ) {
        const ZZ = [];
        for (const fZ of XZ.recipes) {
          var kZ;
          const QZ = null !== (kZ = iZ.get(fZ.name)) && void 0 !== kZ && kZ.hideIngredients ? [] : fZ.requires.flatMap((ZZ => {
              let {
                items: fZ
              } = ZZ;
              return fZ.flatMap((ZZ => [ZZ, ig(ZZ, dZ, CZ)]))
            })),
            aZ = og(KZ, [fZ.name, ig(fZ.name, dZ, CZ)], QZ);
          null !== aZ && ZZ.push({
            item: fZ,
            rank: aZ
          })
        }
        ZZ.sort(((ZZ, fZ) => ZZ.rank - fZ.rank)), UZ = ZZ.map((ZZ => {
          let {
            item: fZ
          } = ZZ;
          return fZ
        }))
      } else {
        if (PZ && PZ.size > 0) {
          const ZZ = XZ.recipes.filter((ZZ => !ZZ.listed && PZ.has(eg(ZZ))));
          UZ = UZ.concat(ZZ)
        }
        UZ = (0, cg.k)(UZ, tZ, iZ, HZ), PZ && (UZ = (0, cg.i)(UZ, PZ, eg))
      }
      const VZ = ZZ => UZ.find((fZ => eg(fZ) === ZZ)),
        DZ = `${NZ}|${KZ}`,
        [YZ, OZ] = (0, GZ.useState)(null),
        FZ = (null === YZ || void 0 === YZ ? void 0 : YZ.context) === DZ ? YZ.key : null,
        TZ = rZ ? eg(rZ) : null,
        mZ = null !== (QZ = null !== (aZ = VZ(TZ)) && void 0 !== aZ ? aZ : VZ(FZ)) && void 0 !== QZ ? QZ : UZ[0],
        lZ = mZ ? eg(mZ) : null,
        xZ = mZ ? {
          name: mZ.name,
          GI: mZ.GI
        } : null;
      sZ && MZ({
        station: LZ,
        recipe: xZ
      }) && (XZ = vZ.gameBridge.latest("crafting")), lZ !== TZ && lZ !== FZ && OZ(lZ ? {
        context: DZ,
        key: lZ
      } : null), (0, GZ.useEffect)((() => () => {
        eZ.current = null, vZ.gameBridge.send("focusCrafting", null)
      }), []);
      const wZ = Hg(XZ.detail, xZ) ? XZ.detail : null,
        jZ = null !== wZ && !wZ.roomForOne,
        BZ = UZ.findIndex((ZZ => eg(ZZ) === eg(mZ))),
        Zf = () => JZ.current ? (0, qg.b)(JZ.current) : null,
        ff = (0, GZ.useRef)(null),
        af = (0, GZ.useRef)(0);
      af.current++;
      const sf = af.current;
      (0, GZ.useEffect)((() => {
        const ZZ = ff.current;
        if (!ZZ || sf <= ZZ.afterRender) return;
        if (ff.current = null, ZZ.key !== lZ) return;
        const fZ = Zf();
        var QZ;
        null !== fZ && void 0 !== fZ && fZ.press("primary") && !ZZ.held && (null === (QZ = fZ.release) || void 0 === QZ || QZ.call(fZ))
      }));
      const Gf = ZZ => {
          const fZ = {
            name: ZZ.name,
            GI: ZZ.GI
          };
          return {
            choose: () => {
              yZ(fZ), (0, FN.r)(JZ.current)
            },
            craft: () => {
              var ZZ, QZ;
              return yZ(fZ), eg(fZ) !== eg(mZ) ? (ff.current = {
                key: eg(fZ),
                held: !0,
                afterRender: af.current
              }, !0) : null !== (ZZ = null === (QZ = Zf()) || void 0 === QZ ? void 0 : QZ.press("primary")) && void 0 !== ZZ && ZZ
            },
            stopCraft: () => {
              var ZZ, fZ;
              ff.current ? ff.current.held = !1 : null === (ZZ = Zf()) || void 0 === ZZ || null === (fZ = ZZ.release) || void 0 === fZ || fZ.call(ZZ)
            },
            refuse: () => {
              eg(fZ) !== eg(mZ) && yZ(fZ), SZ((ZZ => ZZ + 1))
            }
          }
        },
        pf = () => {
          var ZZ, fZ, QZ;
          (0, FN.r)(null !== (ZZ = null === (fZ = nZ.current) || void 0 === fZ || null === (QZ = fZ.querySelector(".CraftableItems")) || void 0 === QZ ? void 0 : QZ.children[BZ]) && void 0 !== ZZ ? ZZ : null)
        },
        yf = UZ.map(eg).join("|"),
        rf = (0, GZ.useRef)(yf);
      return (0, GZ.useEffect)((() => {
        rf.current !== yf && (rf.current = yf, AZ && BZ >= 0 && (0, Qf.f)() && pf())
      })), (0, IZ.jsxs)("div", {
        className: "Craftables",
        children: [(0, IZ.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: tg(NZ, dZ, CZ)
        }), (0, IZ.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, IZ.jsx)(ug.e, {
            className: "CraftingSearch",
            placeholderText: CZ("general:searchRecipes"),
            defaultValue: KZ,
            maxLength: 100,
            onValueChange: ZZ => {
              uZ(ZZ)
            },
            blurOnEnter: !0
          }, qZ), 0 === UZ.length && EZ && (0, IZ.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: CZ("general:noRecipesMatchSearch")
          }), UZ.length > 0 && (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsxs)("div", {
              ref: nZ,
              className: "CraftablesLeftSide",
              children: [(0, IZ.jsx)(vg.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(UZ.map((ZZ => {
                  let {
                    name: fZ,
                    GI: QZ,
                    haveIngredients: aZ
                  } = ZZ;
                  return {
                    name: fZ,
                    GI: QZ,
                    haveIngredients: aZ
                  }
                })))],
                observing: sZ,
                children: UZ.map((ZZ => {
                  const {
                    name: fZ,
                    GI: QZ,
                    haveIngredients: aZ
                  } = ZZ, sZ = eg(ZZ);
                  return (0, IZ.jsx)(Mg, {
                    recipeId: sZ,
                    itemName: fZ,
                    onClick: () => {
                      yZ({
                        name: fZ,
                        GI: QZ
                      })
                    },
                    isSelected: eg(mZ) === sZ,
                    haveIngredients: aZ,
                    craftable: aZ && !iZ.has(fZ) && !(eg(mZ) === sZ && jZ),
                    setHovered: gZ,
                    padActions: Gf(ZZ),
                    marked: tZ.has(fZ),
                    lock: iZ.get(fZ),
                    itemInfo: dZ
                  }, sZ)
                }))
              }), (0, IZ.jsx)(Eg, {
                selectedIdx: BZ,
                hidden: AZ && bZ.steppingSlots
              })]
            }), (0, IZ.jsx)(dg, {
              show: sZ,
              recipeItem: mZ,
              detail: wZ,
              onCraft: pZ,
              setHovered: gZ,
              craftButtonRef: JZ,
              onPadBack: pf,
              showPadShortcut: AZ,
              refusedCount: WZ,
              lock: iZ.get(mZ.name),
              itemInfo: dZ
            })]
          })]
        })]
      })
    }
    const Ug = "ScrollbarTouchStrip";

    function kg(ZZ) {
      let {
        scrollerRef: fZ,
        panel: QZ,
        stopAt: aZ
      } = ZZ;
      const sZ = (0, GZ.useRef)(null);
      (0, GZ.useEffect)((() => {
        const ZZ = fZ.current,
          GZ = sZ.current;
        if (!ZZ || !GZ) return;
        const pZ = () => {
          var fZ, sZ;
          const pZ = ZZ.scrollHeight - ZZ.clientHeight > 1;
          GZ.style.display = pZ ? "" : "none";
          const yZ = pZ && GZ.offsetParent ? function(ZZ, fZ) {
            let QZ = 0,
              aZ = 0,
              sZ = ZZ;
            for (; sZ !== fZ;) {
              QZ += sZ.offsetLeft, aZ += sZ.offsetTop;
              const ZZ = sZ.offsetParent;
              if (!ZZ) return null;
              ZZ !== fZ && (QZ += ZZ.clientLeft, aZ += ZZ.clientTop), sZ = ZZ
            }
            return {
              x: QZ,
              y: aZ
            }
          }(ZZ, GZ.offsetParent) : null;
          if (!yZ) return void(GZ.style.display = "none");
          const rZ = yZ.x + ZZ.clientLeft + ZZ.clientWidth,
            NZ = yZ.y + ZZ.clientTop;
          let gZ = 44;
          const IZ = ZZ.getBoundingClientRect(),
            CZ = ZZ.offsetWidth / Math.max(1, IZ.width),
            KZ = IZ.left + (ZZ.clientLeft + ZZ.clientWidth) / CZ,
            vZ = null === aZ || void 0 === aZ || null === (fZ = aZ()) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect(),
            uZ = !!vZ && vZ.top < IZ.bottom && vZ.bottom > IZ.top && vZ.left >= KZ && vZ ? vZ.left : null === QZ || void 0 === QZ || null === (sZ = QZ()) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().right;
          void 0 !== uZ && (gZ = Math.max(0, Math.min(gZ, (uZ - KZ) * CZ))), GZ.style.left = `${rZ}px`, GZ.style.top = `${NZ}px`, GZ.style.width = `${gZ}px`, GZ.style.height = `${ZZ.clientHeight}px`
        };
        pZ(), window.addEventListener("resize", pZ);
        const yZ = new ResizeObserver(pZ);
        yZ.observe(ZZ);
        const rZ = () => {
          for (const fZ of ZZ.children) yZ.observe(fZ)
        };
        rZ();
        const NZ = new MutationObserver((() => {
          rZ(), pZ()
        }));
        NZ.observe(ZZ, {
          childList: !0
        });
        for (const fZ of [GZ.parentElement, GZ.offsetParent, null === QZ || void 0 === QZ ? void 0 : QZ(), null === aZ || void 0 === aZ ? void 0 : aZ()]) fZ && yZ.observe(fZ);
        return () => {
          window.removeEventListener("resize", pZ), yZ.disconnect(), NZ.disconnect()
        }
      }), [fZ, QZ, aZ]);
      return (0, IZ.jsx)("div", {
        ref: sZ,
        className: Ug,
        onPointerDown: ZZ => {
          const QZ = fZ.current,
            aZ = sZ.current;
          if (!QZ || !aZ) return;
          ZZ.preventDefault(), ZZ.stopPropagation();
          const GZ = aZ.getBoundingClientRect(),
            pZ = aZ.offsetHeight / Math.max(1, GZ.height),
            yZ = function(ZZ) {
              let {
                y: fZ,
                clientHeight: QZ,
                scrollHeight: aZ,
                scrollTop: sZ
              } = ZZ;
              const GZ = QZ,
                pZ = Math.max(1, aZ - QZ),
                yZ = Math.min(GZ, GZ * QZ / Math.max(1, aZ)),
                rZ = (GZ - yZ) * Math.min(pZ, Math.max(0, sZ)) / pZ,
                NZ = Math.max(0, (44 - yZ) / 2);
              return fZ >= rZ - NZ && fZ <= rZ + yZ + NZ ? {
                kind: "drag",
                scrollPerPixel: pZ / Math.max(1, GZ - yZ)
              } : {
                kind: "page",
                by: (fZ < rZ ? -1 : 1) * QZ * .875
              }
            }({
              y: (ZZ.clientY - GZ.top) * pZ,
              clientHeight: QZ.clientHeight,
              scrollHeight: QZ.scrollHeight,
              scrollTop: QZ.scrollTop
            });
          if ("page" === yZ.kind) return void QZ.scrollBy({
            top: yZ.by,
            behavior: "smooth"
          });
          aZ.setPointerCapture(ZZ.pointerId);
          const rZ = ZZ.pointerId,
            NZ = ZZ.clientY,
            gZ = QZ.scrollTop,
            IZ = ZZ => {
              ZZ.pointerId === rZ && (QZ.scrollTop = gZ + (ZZ.clientY - NZ) * pZ * yZ.scrollPerPixel)
            },
            CZ = ZZ => {
              ZZ.pointerId === rZ && (aZ.removeEventListener("pointermove", IZ), aZ.removeEventListener("pointerup", CZ), aZ.removeEventListener("pointercancel", CZ))
            };
          aZ.addEventListener("pointermove", IZ), aZ.addEventListener("pointerup", CZ), aZ.addEventListener("pointercancel", CZ)
        },
        onWheel: ZZ => {
          const QZ = fZ.current;
          if (QZ) {
            const fZ = ZZ.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : ZZ.deltaMode === WheelEvent.DOM_DELTA_PAGE ? QZ.clientHeight : 1;
            QZ.scrollTop += ZZ.deltaY * fZ
          }
        },
        onPointerUp: ZZ => ZZ.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var Vg = QZ(2960),
      Dg = QZ(13274);
    class Yg {
      constructor(ZZ, fZ, QZ) {
        this.commit = ZZ, this.delayMs = fZ, this.defers = QZ, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const ZZ = this.pending;
          null !== ZZ && (this.pending = null, this.commit(ZZ))
        }
      }
      type(ZZ) {
        this.pending = ZZ, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(ZZ) {
        var fZ;
        return null !== (fZ = this.pending) && void 0 !== fZ ? fZ : ZZ
      }
      isHeld() {
        return this.held
      }
      setHeld(ZZ) {
        this.held = ZZ, ZZ || this.flush()
      }
    }

    function Og(ZZ, fZ) {
      for (let QZ = ZZ.indexOf(fZ); - 1 !== QZ; QZ = ZZ.indexOf(fZ, QZ + 1))
        if (0 === QZ || !/[\p{L}\p{N}]/u.test(ZZ[QZ - 1])) return !0;
      return !1
    }
    const Fg = () => document.querySelector(".Inventory .InvenBodyRight"),
      Tg = () => document.querySelector(".Inventory .InvenLeftSide");

    function Rg(ZZ) {
      return null === ZZ ? "creativeInventory:all" : `creativeInventory:${ZZ}`
    }

    function mg(ZZ) {
      let {
        category: fZ
      } = ZZ;
      return null === fZ ? (0, IZ.jsx)(iZ.d, {
        name: "layer-group"
      }) : (0, IZ.jsx)(EZ.d, {
        itemName: qp.creativeItemCategoryIcons[fZ],
        amount: 0
      })
    }

    function lg(ZZ) {
      let {
        labelKey: fZ,
        isSelected: QZ,
        onSelect: aZ,
        setHovered: sZ,
        children: GZ
      } = ZZ;
      return (0, IZ.jsx)("div", {
        className: yZ()("CreativeCategoryTab", {
          Selected: QZ
        }),
        onClick: aZ,
        onPointerEnter: ZZ => {
          (0, lZ.r)(ZZ) || sZ(!0, {
            name: {
              translationKey: fZ
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          sZ(!1)
        },
        children: GZ
      })
    }

    function xg(ZZ) {
      let {
        categories: fZ,
        selectedCategory: QZ,
        onSelect: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, cZ.J)(), [pZ, rZ] = (0, GZ.useState)(!1), NZ = (0, GZ.useRef)(null), gZ = (0, GZ.useCallback)((() => {
        rZ(!1)
      }), []);
      return (0, Vg.e)(NZ, gZ), (0, IZ.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: NZ,
        children: [(0, IZ.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            rZ(!pZ)
          },
          children: [(0, IZ.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, IZ.jsx)(mg, {
              category: QZ
            })
          }), (0, IZ.jsx)("span", {
            children: sZ(Rg(QZ))
          }), (0, IZ.jsx)(iZ.d, {
            name: pZ ? "caret-up" : "caret-down"
          })]
        }), pZ && (0, IZ.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: fZ.map((ZZ => (0, IZ.jsxs)("div", {
            className: yZ()("CreativeCategoryDropdownOption", {
              Selected: QZ === ZZ
            }),
            onClick: () => {
              aZ(ZZ), rZ(!1)
            },
            children: [(0, IZ.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, IZ.jsx)(mg, {
                category: ZZ
              })
            }), (0, IZ.jsx)("span", {
              children: sZ(Rg(ZZ))
            })]
          }, null !== ZZ && void 0 !== ZZ ? ZZ : "all")))
        })]
      })
    }
    const wg = (0, GZ.memo)((function(ZZ) {
      let {
        creativeScrollDiv: fZ,
        playerInvenNumSlots: QZ,
        getSetHoveringForIdx: aZ,
        getPointerDownForIdx: sZ,
        getPointerUpForIdx: pZ,
        creativeSearchVal: rZ,
        setCreativeSearchVal: gZ,
        creativeCategory: CZ,
        setCreativeCategory: KZ,
        show: uZ
      } = ZZ;
      const {
        t: qZ
      } = (0, cZ.J)(), zZ = (0, RZ.i)("creativeVisibility"), {
        userContext: hZ
      } = (0, Rs.d)(), JZ = (0, nZ.i)("canUseDevCreativeItems"), bZ = hZ.playerHasRank("developer") || !!JZ, AZ = (0, GZ.useMemo)((() => Bg("", zZ, bZ)), [zZ, bZ]);
      (0, GZ.useEffect)((() => {
        const ZZ = (0, qp.creativeItemIds)();
        vZ.gameBridge.send("prewarmCreativeIcons", AZ.filter((fZ => !(0, qp.showOnlyInCreativeCategory)(ZZ[fZ]))).slice(0, 63).map((fZ => String(ZZ[fZ]))))
      }), [AZ]);
      const WZ = (0, GZ.useMemo)((() => {
          const ZZ = (0, qp.creativeItemIds)(),
            fZ = new Set(AZ.map((fZ => (0, qp.creativeCategoryOf)(ZZ[fZ]))));
          return qp.creativeItemCategories.filter((ZZ => fZ.has(ZZ)))
        }), [AZ]),
        SZ = null !== CZ && WZ.includes(CZ) ? CZ : null,
        LZ = (0, GZ.useMemo)((() => "" === rZ ? AZ : Bg(rZ, zZ, bZ)), [AZ, rZ, zZ, bZ]),
        eZ = (0, GZ.useMemo)((() => {
          const ZZ = (0, qp.creativeItemIds)();
          if (null !== SZ) {
            const fZ = LZ.filter((fZ => (0, qp.creativeCategoryOf)(ZZ[fZ]) === SZ));
            return "" !== rZ ? fZ : (0, qp.orderCreativeTabIdxs)(fZ)
          }
          return "" === rZ ? LZ.filter((fZ => !(0, qp.showOnlyInCreativeCategory)(ZZ[fZ]))) : LZ
        }), [LZ, SZ, rZ]),
        MZ = aZ();

      function XZ(ZZ) {
        KZ(ZZ), fZ.current.scrollTop = 0
      }
      const dZ = [null, ...WZ],
        {
          isTouchScreen: EZ
        } = (0, oZ.p)(["isTouchScreen"]),
        tZ = !EZ,
        HZ = (0, GZ.useRef)(null),
        [PZ, UZ] = (0, GZ.useState)(0);
      (0, GZ.useEffect)((() => {
        const ZZ = HZ.current;
        if (!ZZ) return;
        const fZ = new ResizeObserver((ZZ => {
          UZ(ZZ[0].contentRect.height)
        }));
        return fZ.observe(ZZ), () => {
          fZ.disconnect()
        }
      }), [tZ]);
      const kZ = (0, GZ.useRef)(null),
        VZ = (0, GZ.useCallback)((function ZZ() {
          "up" === kZ.current ? fZ.current.scrollTop -= 10 : "down" === kZ.current && (fZ.current.scrollTop += 10), kZ.current && requestAnimationFrame(ZZ)
        }), [fZ]),
        DZ = (0, GZ.useCallback)((function(ZZ) {
          kZ.current || (kZ.current = ZZ, VZ())
        }), [VZ]);

      function YZ() {
        kZ.current = null
      }
      const OZ = (0, GZ.useRef)({
        creativeSearchVal: rZ,
        setCreativeSearchVal: gZ
      });
      OZ.current = {
        creativeSearchVal: rZ,
        setCreativeSearchVal: gZ
      };
      const [FZ] = (0, GZ.useState)((() => new Yg((ZZ => {
        OZ.current.setCreativeSearchVal(ZZ)
      }), 250, xZ.k))), TZ = ZZ => {
        var QZ;
        null === (QZ = fZ.current) || void 0 === QZ || QZ.classList.toggle("CreativeItemSlotsStale", ZZ)
      };
      (0, NZ.i)(Dg.e, (ZZ => {
        FZ.setHeld(ZZ), ZZ || TZ(!1)
      })), (0, GZ.useEffect)((() => FZ.flush), [FZ]);
      const mZ = (0, IZ.jsx)(ug.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: rZ,
          maxLength: 1e4,
          onValueChange: (ZZ, fZ) => {
            "" === FZ.getTyped(OZ.current.creativeSearchVal) && "" !== ZZ && KZ(null), FZ.type(ZZ), TZ(FZ.isHeld())
          },
          onEnter: FZ.flush,
          blurOnEnter: !0
        }),
        lZ = (0, IZ.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [EZ && (0, IZ.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, IZ.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                DZ("up")
              },
              onPointerLeave: YZ,
              onPointerUp: YZ,
              children: (0, IZ.jsx)(iZ.d, {
                name: "arrow-up"
              })
            }), (0, IZ.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                DZ("down")
              },
              onPointerLeave: YZ,
              onPointerUp: YZ,
              children: (0, IZ.jsx)(iZ.d, {
                name: "arrow-up"
              })
            })]
          }), (0, IZ.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: fZ,
            children: [0 === eZ.length && "" !== rZ && (0, IZ.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: qZ("general:noResults")
            }), (0, IZ.jsx)(vg.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [rZ, SZ],
              observerRoot: "CreativeItemSlots",
              observing: uZ,
              children: eZ.map((ZZ => {
                const fZ = QZ + ZZ;
                return (0, IZ.jsx)(Zf, {
                  idx: fZ,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: aZ(fZ),
                  pointerDown: sZ(fZ),
                  pointerUp: pZ(fZ)
                }, fZ)
              }))
            })]
          }), EZ && (0, IZ.jsx)(kg, {
            scrollerRef: fZ,
            panel: Tg,
            stopAt: Fg
          })]
        });
      return (0, IZ.jsxs)("div", {
        className: yZ()("CreativeItemSlotsWrapper", tZ ? "WithRail" : "WithDropdown"),
        children: [tZ && (0, IZ.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: HZ,
          style: {
            "--rail-height": PZ > 0 ? `${PZ}px` : void 0,
            "--tab-rows": Math.ceil(dZ.length / 2)
          },
          children: dZ.map((ZZ => (0, IZ.jsx)(lg, {
            labelKey: Rg(ZZ),
            isSelected: SZ === ZZ,
            onSelect: () => {
              XZ(ZZ)
            },
            setHovered: MZ,
            children: (0, IZ.jsx)(mg, {
              category: ZZ
            })
          }, null !== ZZ && void 0 !== ZZ ? ZZ : "all")))
        }), (0, IZ.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, IZ.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [mZ, !tZ && (0, IZ.jsx)(xg, {
              categories: dZ,
              selectedCategory: SZ,
              onSelect: XZ
            })]
          }), lZ]
        })]
      })
    }));

    function jg(ZZ) {
      var fZ;
      return null !== (fZ = (0, vp.g)(ZZ)) && void 0 !== fZ ? fZ : ""
    }

    function Bg(ZZ, fZ, QZ) {
      let {
        publicLobby: aZ,
        shownInGame: sZ
      } = fZ;
      const GZ = ZZ.toLowerCase(),
        pZ = (0, qp.creativeItemIds)(),
        yZ = ZZ => {
          var fZ;
          const GZ = pZ[ZZ];
          return !(0, qp.itemIsDisabled)(GZ, aZ, null === (fZ = sZ[jg(GZ)]) || void 0 === fZ || fZ, QZ)
        };
      if ("" === GZ) return pZ.map(((ZZ, fZ) => fZ)).filter((ZZ => !(0, qp.showOnlyInCreativeSearch)(pZ[ZZ]))).filter(yZ);
      const rZ = function(ZZ, fZ) {
        const QZ = [],
          aZ = [],
          sZ = [];
        for (const [GZ, pZ] of ZZ.entries()) pZ === fZ ? QZ.push(GZ) : Og(pZ, fZ) ? aZ.push(GZ) : pZ.includes(fZ) && sZ.push(GZ);
        return [...QZ, ...aZ, ...sZ]
      }(pZ.map((ZZ => jg(ZZ).toLowerCase())), GZ);
      for (const [NZ, gZ] of(0, qp.creativeAltNames)())
        for (const ZZ of gZ)
          if (ZZ.toLowerCase().includes(GZ)) {
            const ZZ = pZ.indexOf(NZ);
            rZ.includes(ZZ) || rZ.push(ZZ)
          } return rZ.filter(yZ)
    }
    var ZI = QZ(39818);

    function fI(ZZ) {
      return ZZ > If.i
    }

    function QI(ZZ) {
      const fZ = ZZ / 2,
        QZ = [];
      for (let aZ = 0; aZ < fZ / 6; aZ++)
        for (let ZZ = 0; ZZ < 12; ZZ++) {
          const sZ = ZZ < 6 ? 0 : fZ;
          QZ.push(sZ + 6 * aZ + ZZ % 6)
        }
      return QZ
    }

    function aI(ZZ) {
      let {
        numSlots: fZ,
        renderSlot: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, cZ.J)(), sZ = (0, GZ.useRef)(null);
      var pZ;
      return pZ = sZ, (0, GZ.useLayoutEffect)((() => {
        var ZZ;
        const fZ = null === (ZZ = pZ.current) || void 0 === ZZ ? void 0 : ZZ.closest(".InvenBody");
        if (!fZ) return;
        const QZ = () => {
          fZ.style.zoom = "";
          const ZZ = parseFloat(getComputedStyle(document.documentElement).fontSize),
            QZ = window.innerWidth - 2 * ZZ,
            aZ = fZ.getBoundingClientRect().width;
          aZ > QZ && (fZ.style.zoom = "" + QZ / aZ)
        };
        return QZ(), window.addEventListener("resize", QZ), () => {
          window.removeEventListener("resize", QZ), fZ.style.zoom = ""
        }
      }), [pZ]), (0, IZ.jsxs)("div", {
        ref: sZ,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, IZ.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: aZ("doubleChest:title")
        }), (0, IZ.jsx)("div", {
          className: "GridItemSlots",
          children: QI(fZ).map((ZZ => QZ(ZZ)))
        })]
      })
    }

    function sI(ZZ) {
      let {
        Ds: fZ,
        initialPasskey: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, cZ.J)(), [sZ, pZ] = (0, GZ.useState)(QZ), [yZ, rZ] = (0, GZ.useState)(QZ);
      (0, GZ.useEffect)((() => {
        pZ(QZ), rZ(QZ)
      }), [...fZ]);
      return (0, IZ.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, IZ.jsx)("div", {
          className: "SmallTextBold",
          children: aZ("ironChest:currentPasskey", {
            currentPasskey: sZ.join("")
          })
        }), (0, IZ.jsx)(ag, {
          className: "IronChestPasskeyEditor",
          ty: yZ,
          onPasskeyUpdated: rZ,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            vZ.gameBridge.send("changeIronChestPasskey", {
              pos: [...fZ],
              ty: [...yZ]
            }), pZ([...yZ])
          }
        })]
      })
    }

    function GI(ZZ, fZ) {
      return "Iron" === ZZ.type && ZZ.ironChest.ownerDbId === fZ
    }

    function pI(ZZ) {
      let {
        variation: fZ,
        canCraft: QZ,
        show: aZ,
        creativeMounted: sZ,
        specialItemRef: GZ,
        draggedInfo: pZ,
        getSetHovering: rZ,
        getPointerDownForIdx: NZ,
        getPointerUpForIdx: gZ,
        enchantingTablePosition: CZ,
        enchantingTableBlockName: KZ,
        selectedCraftable: vZ,
        dispatchSelectedCraftable: uZ,
        creativeScrollDiv: qZ,
        creativeSearchVal: zZ,
        setCreativeSearchVal: hZ,
        creativeCategory: oZ,
        setCreativeCategory: nZ,
        onCraft: JZ
      } = ZZ;
      const {
        userContext: bZ
      } = (0, Rs.d)(), {
        t: AZ
      } = (0, cZ.J)(), WZ = (0, RZ.f)("inventory", (ZZ => ZZ.chest)), SZ = (0, RZ.f)("inventory", (ZZ => ZZ.player.length)), LZ = (0, RZ.f)("inventory", (ZZ => ZZ.creative));
      if (0 === SZ) return null;
      let eZ, MZ;
      const XZ = ZZ => {
          const fZ = SZ + ZZ;
          return (0, IZ.jsx)(Zf, {
            idx: fZ,
            draggedInfo: pZ,
            specialItemInfo: GZ.current,
            setHovered: rZ(fZ),
            pointerDown: NZ(fZ),
            pointerUp: gZ(fZ)
          }, fZ)
        },
        dZ = WZ ? (0, ZI.c)(WZ.type) : null;
      if (dZ) eZ = yZ()("InvenLeftSideChestCustom", dZ.className), MZ = (0, IZ.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: dZ.render({
          Ds: WZ.pos,
          renderSlot: XZ
        })
      });
      else if (WZ) {
        const ZZ = WZ.pos,
          fZ = "Iron" === WZ.type || "Moonstone" === WZ.type ? WZ.type : "Standard";
        eZ = `InvenLeftSideChest${fZ}`;
        const QZ = fI(WZ.numSlots);
        MZ = (0, IZ.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [GI(WZ, bZ.whamm) && (0, IZ.jsx)(sI, {
            Ds: ZZ,
            initialPasskey: WZ.ironChest.ty
          }), QZ && (0, IZ.jsx)(aI, {
            numSlots: WZ.numSlots,
            renderSlot: XZ
          }), !QZ && (0, IZ.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, IZ.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: AZ("Moonstone" === fZ ? "item:moonstoneChest" : "Iron" === fZ ? "item:ironChest" : "item:chest")
            }), (0, IZ.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(WZ.numSlots).fill(0).map(((ZZ, fZ) => XZ(fZ)))
            })]
          })]
        })
      } else if (!LZ || fZ && QZ)
        if (QZ && "Enchanting Table" === fZ) eZ = `InvenLeftSide${(null!==KZ&&void 0!==KZ?KZ:"").replace(/ /gi,"")}`, MZ = (0, IZ.jsx)(Ng, {
          specialItemInfo: GZ.current,
          setHovered: rZ,
          pointerDown: NZ(mZ),
          pointerUp: gZ(mZ),
          enchantingTablePosition: CZ,
          enchantingTableBlockName: KZ
        });
        else if (QZ && "Salvaging Table" === fZ) eZ = "InvenLeftSideSalvagingTable", MZ = (0, IZ.jsx)(Ig, {
        specialItemInfo: GZ.current,
        setSpecialItemInfo: ZZ => {
          GZ.current = ZZ
        },
        setHovered: rZ,
        pointerDown: NZ(mZ),
        pointerUp: gZ(mZ)
      });
      else {
        if (!QZ) return null;
        eZ = `InvenLeftSide${(null!==fZ&&void 0!==fZ?fZ:"HandCrafting").replace(/ /gi,"")}`, MZ = (0, IZ.jsx)(Pg, {
          show: aZ,
          onCraft: JZ,
          craftingStation: fZ,
          selectedCraftable: vZ,
          dispatchSelectedCraftable: uZ,
          setHovered: rZ()
        })
      } else eZ = "InvenLeftSideCreative", MZ = sZ ? (0, IZ.jsx)(wg, {
        creativeScrollDiv: qZ,
        playerInvenNumSlots: SZ,
        getSetHoveringForIdx: rZ,
        getPointerDownForIdx: NZ,
        getPointerUpForIdx: gZ,
        creativeSearchVal: zZ,
        setCreativeSearchVal: hZ,
        creativeCategory: oZ,
        setCreativeCategory: nZ,
        show: aZ
      }) : null;
      const EZ = !!WZ || QZ && !!fZ;
      return (0, IZ.jsx)(Ss.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${eZ}`,
        "data-pad-inventory-start": EZ ? "" : void 0,
        children: MZ
      })
    }
    var yI = QZ(461),
      rI = QZ(24673),
      NI = QZ(24676),
      gI = QZ(24682);
    const II = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: QZ(24687)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: NI
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: gI
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: QZ(24690)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: rI
      }
    };

    function CI(ZZ) {
      const {
        sprite: fZ,
        image: QZ
      } = II[ZZ];
      return MN(fZ, SN.f.ITEM, QZ)
    }

    function KI(ZZ) {
      let {
        draggedInfo: fZ,
        specialItemInfo: QZ,
        craftFlyAnims: aZ,
        getSetHovering: sZ,
        getPointerDownForIdx: GZ,
        getPointerUpForIdx: pZ,
        variation: yZ,
        canCraft: rZ,
        isNewSlot: NZ
      } = ZZ;
      const gZ = (0, RZ.f)("inventory", (ZZ => ZZ.player.length));
      return 0 === gZ ? null : (0, IZ.jsxs)(Ss.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, IZ.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(yI.b.length).fill(0).map(((ZZ, CZ) => {
            const KZ = gZ - yI.b.length + CZ;
            return (0, IZ.jsx)(Zf, {
              idx: KZ,
              draggedInfo: fZ,
              specialItemInfo: QZ,
              craftFlyHoldbackInfo: yf(aZ, KZ),
              setHovered: sZ(KZ),
              pointerDown: GZ(KZ),
              pointerUp: pZ(KZ),
              defaultIconB64: CI(yI.b[CZ]),
              variation: rZ ? yZ : void 0,
              showNewDot: NZ(KZ)
            }, KZ)
          }))
        }), (0, IZ.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(gZ - 10 - yI.b.length).fill(0).map(((ZZ, CZ) => {
            const KZ = gZ - yI.b.length - CZ - 1;
            return (0, IZ.jsx)(Zf, {
              idx: KZ,
              draggedInfo: fZ,
              specialItemInfo: QZ,
              craftFlyHoldbackInfo: yf(aZ, KZ),
              setHovered: sZ(KZ),
              pointerDown: GZ(KZ),
              pointerUp: pZ(KZ),
              variation: rZ ? yZ : void 0,
              showNewDot: NZ(KZ)
            }, KZ)
          }))
        })]
      })
    }
    var vI = QZ(6186);
    const uI = {};

    function qI(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
      return ZZ.name === fZ.name && ((null === (QZ = ZZ.attributes) || void 0 === QZ || null === (aZ = QZ.customAttributes) || void 0 === aZ ? void 0 : aZ.stackKey) === (null === (sZ = fZ.attributes) || void 0 === sZ || null === (GZ = sZ.customAttributes) || void 0 === GZ ? void 0 : GZ.stackKey) && (!0 !== (null === (pZ = ZZ.attributes) || void 0 === pZ || null === (yZ = pZ.customAttributes) || void 0 === yZ ? void 0 : yZ.unstackable) && !0 !== (null === (rZ = fZ.attributes) || void 0 === rZ || null === (NZ = rZ.customAttributes) || void 0 === NZ ? void 0 : NZ.unstackable)))
    }

    function zI(ZZ) {
      const {
        e: fZ,
        idx: QZ
      } = ZZ, aZ = (0, lZ.l)(ZZ.readInventory(), QZ), sZ = (0, lZ.p)(fZ); - 1 === QZ ? function(ZZ, fZ) {
        const {
          draggedInfoRef: QZ,
          removeItem: aZ,
          removeDraggedInfoRef: sZ,
          close: GZ
        } = ZZ;
        if (QZ.current) {
          const ZZ = fZ && QZ.current.amount || 1;
          aZ(QZ.current.idx, ZZ, !0) && (QZ.current.amount -= ZZ, QZ.current.amount <= 0 && sZ())
        } else fZ && GZ()
      }(ZZ, sZ) : QZ === mZ ? function(ZZ, fZ) {
        const {
          e: QZ,
          draggedInfoRef: aZ,
          specialItemRef: sZ,
          moveAmtIntoSlot: GZ,
          removeDraggedInfoRef: pZ
        } = ZZ;
        if ((0, lZ.x)(QZ) && sZ.current) sZ.current = null;
        else if (aZ.current && sZ.current && (aZ.current.idx === sZ.current.idx || qI(aZ.current, sZ.current)) && aZ.current.amount > 0 && sZ.current.amount > 0 && sZ.current.amount < fg.h.maxItemStackSize)
          if (aZ.current.idx === sZ.current.idx) {
            if (fZ) {
              const ZZ = Math.min(aZ.current.amount, fg.h.maxItemStackSize - sZ.current.amount);
              sZ.current.amount += ZZ, aZ.current.amount -= ZZ
            } else aZ.current.amount--, sZ.current.amount++;
            aZ.current.amount <= 0 && pZ()
          } else if (fZ) {
          const ZZ = Math.min(aZ.current.amount, fg.h.maxItemStackSize - sZ.current.amount);
          GZ(sZ.current.idx, ZZ) && (sZ.current.amount += ZZ)
        } else {
          GZ(sZ.current.idx, 1) && sZ.current.amount++
        } else if (aZ.current && !sZ.current && !fZ && aZ.current.amount > 0) aZ.current.amount--, sZ.current = {
          idx: aZ.current.idx,
          name: aZ.current.name,
          attributes: aZ.current.attributes,
          amount: 1
        }, aZ.current.amount <= 0 && pZ();
        else {
          const ZZ = aZ.current;
          aZ.current = sZ.current, sZ.current = ZZ
        }
      }(ZZ, sZ) : (0, lZ.x)(fZ) ? function(ZZ, fZ) {
        var QZ, aZ;
        const {
          idx: sZ,
          draggedInfoRef: GZ,
          specialItemRef: pZ,
          canCraft: yZ,
          variation: rZ,
          swapSlots: NZ,
          moveIntoSlots: gZ
        } = ZZ;
        if (!fZ) return;
        let IZ = fZ.amount;
        sZ === (null === (QZ = GZ.current) || void 0 === QZ ? void 0 : QZ.idx) && (IZ = GZ.current.amount <= 0 ? 0 : fZ.amount - GZ.current.amount);
        sZ === (null === (aZ = pZ.current) || void 0 === aZ ? void 0 : aZ.idx) && (IZ = pZ.current.amount <= 0 ? 0 : fZ.amount - pZ.current.amount);
        if (0 === IZ) return;
        const CZ = ZZ.readInventory(),
          KZ = CZ.player.length,
          vZ = CZ.chest,
          uZ = KZ - yI.b.length,
          qZ = () => {
            if (!(0, xZ.k)()) return void gZ(10, uZ, sZ, IZ);
            const ZZ = ZZ => {
              const QZ = (0, lZ.l)(CZ, ZZ);
              return QZ ? {
                amount: QZ.amount,
                stacksWithMoved: qI(QZ, fZ)
              } : null
            };
            for (const fZ of ((ZZ, fZ, QZ, aZ, sZ) => {
                const GZ = [];
                let pZ = aZ;
                if (null !== aZ) {
                  let yZ = 0;
                  for (let aZ = fZ; aZ < QZ; aZ++) {
                    const fZ = ZZ(aZ);
                    null !== fZ && void 0 !== fZ && fZ.stacksWithMoved && null !== fZ.amount && fZ.amount > 0 && (yZ += Math.max(0, sZ - fZ.amount))
                  }
                  const rZ = Math.min(aZ, yZ);
                  if (rZ > 0 && (GZ.push({
                      start: fZ,
                      end: QZ,
                      amount: rZ
                    }), pZ = aZ - rZ), pZ <= 0) return GZ
                }
                for (let yZ = QZ - 1; yZ >= fZ; yZ--)
                  if (null === ZZ(yZ)) {
                    GZ.push({
                      start: yZ,
                      end: yZ + 1,
                      amount: pZ
                    });
                    break
                  } return GZ
              })(ZZ, 10, uZ, IZ, fg.h.maxItemStackSize)) gZ(fZ.start, fZ.end, sZ, fZ.amount)
          };
        if (!yZ || "Enchanting Table" !== rZ && "Salvaging Table" !== rZ) {
          const QZ = (0, OZ.vb)(fZ.name),
            aZ = QZ ? (0, OZ.rb)(QZ) : null;
          if (!yI.b.includes(QZ) || sZ !== aZ && (0, lZ.n)(CZ, ZZ.itemInfo, aZ, sZ))
            if (vZ) {
              const [ZZ, fZ] = (0, lZ.v)(CZ, sZ);
              gZ(ZZ, fZ, sZ, IZ)
            } else CZ.creative ? sZ < 10 ? qZ() : sZ < KZ ? gZ(0, 10, sZ, IZ) : gZ(0, KZ - yI.b.length, sZ, null !== fZ.amount ? fg.h.maxItemStackSize : null) : sZ < 10 ? qZ() : gZ(0, 10, sZ, IZ);
          else sZ < KZ - yI.b.length || sZ >= KZ ? !NZ(aZ, sZ) && (0, lZ.m)(CZ, sZ) && gZ(0, uZ, sZ, IZ) : (gZ(0, KZ - yI.b.length, aZ, IZ), mN.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else pZ.current = {
          idx: sZ,
          name: fZ.name,
          attributes: fZ.attributes,
          amount: null !== fZ.amount ? IZ : 0
        }
      }(ZZ, aZ) : ZZ.draggedInfoRef.current ? function(ZZ, fZ, QZ, aZ) {
        const {
          draggedInfoRef: sZ,
          specialItemRef: GZ,
          moveAmtIntoSlot: pZ,
          swapSlots: yZ,
          removeItem: rZ,
          removeDraggedInfoRef: NZ
        } = ZZ, gZ = ZZ.readInventory(), IZ = sZ.current.idx;
        if (QZ && (fZ === IZ || qI(sZ.current, QZ)) && sZ.current.amount > 0 && (0, lZ.c)(QZ) > 0 && (QZ.amount < fg.h.maxItemStackSize || fZ === IZ)) aZ ? QZ.amount + sZ.current.amount <= fg.h.maxItemStackSize || fZ === IZ ? pZ(fZ, sZ.current.amount) : pZ(fZ, fg.h.maxItemStackSize - QZ.amount) : pZ(fZ, 1);
        else if (sZ.current.amount > 0 && !QZ) pZ(fZ, aZ ? sZ.current.amount : 1);
        else if (aZ || QZ || 0 === sZ.current.amount)
          if ((0, lZ.m)(gZ, fZ)) {
            const ZZ = 0 === sZ.current.amount ? 1 : sZ.current.amount;
            rZ(sZ.current.idx, ZZ, !1) && NZ()
          } else {
            var CZ;
            const QZ = (null === (CZ = GZ.current) || void 0 === CZ ? void 0 : CZ.idx) === fZ;
            if (yZ(fZ, sZ.current.idx)) {
              const aZ = ZZ.readInventory(),
                pZ = (0, lZ.l)(aZ, IZ),
                yZ = (0, lZ.m)(aZ, sZ.current.idx);
              if (pZ && sZ.current.idx !== fZ && !yZ) {
                let ZZ = (0, lZ.c)(pZ);
                QZ && (ZZ -= GZ.current.amount), sZ.current = QZ && 0 === ZZ ? null : {
                  idx: sZ.current.idx,
                  name: pZ.name,
                  attributes: pZ.attributes,
                  amount: ZZ
                }
              } else NZ()
            }
          }
        else pZ(fZ, 1)
      }(ZZ, QZ, aZ, sZ) : function(ZZ, fZ, QZ, aZ) {
        var sZ;
        const {
          draggedInfoRef: GZ,
          specialItemRef: pZ
        } = ZZ;
        if (!QZ) return;
        let yZ = (0, lZ.c)(QZ);
        const rZ = (null === (sZ = pZ.current) || void 0 === sZ ? void 0 : sZ.idx) === fZ;
        rZ && (yZ -= pZ.current.amount);
        aZ || (yZ = Math.ceil(yZ / 2));
        GZ.current = rZ && 0 === yZ ? null : {
          idx: fZ,
          name: QZ.name,
          attributes: QZ.attributes,
          amount: yZ
        }
      }(ZZ, QZ, aZ, sZ)
    }

    function hI(ZZ, fZ, QZ) {
      return Math.round((fZ + ZZ) * QZ) / QZ - fZ
    }
    const oI = new WeakMap;

    function nI(ZZ) {
      const fZ = window.devicePixelRatio || 1,
        QZ = oI.get(ZZ);
      if (QZ && QZ.pixelRatio === fZ && QZ.width === window.innerWidth && QZ.height === window.innerHeight) return QZ;
      let aZ = 0,
        sZ = 0;
      const GZ = ZZ.offsetParent;
      if (GZ) {
        const ZZ = GZ.getBoundingClientRect();
        aZ = ZZ.left + GZ.clientLeft, sZ = ZZ.top + GZ.clientTop
      }
      const pZ = {
        left: aZ,
        top: sZ,
        pixelRatio: fZ,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, vf.Z)(document)
      };
      return oI.set(ZZ, pZ), pZ
    }

    function JI(ZZ, fZ, QZ) {
      const {
        left: aZ,
        top: sZ,
        pixelRatio: GZ
      } = nI(ZZ);
      return `translate(${hI(fZ,aZ,GZ)}px, ${hI(QZ,sZ,GZ)}px)`
    }

    function cI(ZZ) {
      const {
        halfRem: fZ
      } = nI(ZZ);
      return JI(ZZ, fZ, fZ)
    }

    function bI(ZZ, fZ) {
      return !!fZ && fZ.name === ZZ.name
    }

    function AI(ZZ) {
      return (0, GZ.useMemo)((() => {
        const fZ = new Map;
        return function() {
          let QZ = fZ.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === QZ && (QZ = ZZ(...arguments), fZ.set(arguments.length <= 0 ? void 0 : arguments[0], QZ)), QZ
        }
      }), [ZZ])
    }
    var WI = QZ(8367);

    function SI(ZZ, fZ, QZ) {
      let aZ = 0,
        sZ = null;
      const GZ = () => {
        const QZ = ZZ.slice(aZ, aZ + 12);
        return aZ += QZ.length, fZ(QZ) && aZ < ZZ.length
      };
      if (!GZ()) return null;
      const pZ = () => {
        sZ = function(ZZ) {
          let fZ = !1;
          const QZ = (0, WI.B)((() => {
            QZ(), queueMicrotask((() => {
              fZ || ZZ()
            }))
          }));
          return () => {
            fZ = !0, QZ()
          }
        }((() => {
          sZ = null;
          let ZZ = !1;
          try {
            ZZ = GZ()
          } finally {
            ZZ ? pZ() : QZ()
          }
        }))
      };
      return pZ(), {
        cancel: () => {
          var ZZ;
          null === (ZZ = sZ) || void 0 === ZZ || ZZ(), sZ = null
        }
      }
    }

    function LI(ZZ, fZ) {
      return Math.hypot(ZZ.x - fZ.x, ZZ.y - fZ.y) <= 24
    }

    function eI(ZZ, fZ) {
      const QZ = ZZ.player.length;
      return !(fZ < 0) && (fZ < QZ ? fZ < QZ - yI.b.length : !!ZZ.chest && fZ < QZ + ZZ.chest.numSlots)
    }

    function MI(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = (0, lZ.l)(ZZ, fZ.idx);
      if (!GZ || null === GZ.amount || fZ.amount <= 0 || !eI(ZZ, fZ.idx)) return null;
      const pZ = ZZ.player.length,
        yZ = !!(0, ZI.c)(null !== (aZ = null === (sZ = ZZ.chest) || void 0 === sZ ? void 0 : sZ.type) && void 0 !== aZ ? aZ : null);
      if (fZ.idx >= pZ && yZ) return null;
      let rZ = fg.h.maxItemStackSize - GZ.amount;
      const NZ = function(ZZ) {
          var fZ, QZ;
          const aZ = [],
            sZ = ZZ.player.length + (null !== (fZ = null === (QZ = ZZ.chest) || void 0 === QZ ? void 0 : QZ.numSlots) && void 0 !== fZ ? fZ : 0);
          for (let GZ = 0; GZ < sZ; GZ++) eI(ZZ, GZ) && aZ.push(GZ);
          return aZ
        }(ZZ).flatMap((aZ => {
          const sZ = (0, lZ.l)(ZZ, aZ),
            rZ = aZ >= pZ;
          return aZ !== fZ.idx && aZ !== (null === QZ || void 0 === QZ ? void 0 : QZ.idx) && !(yZ && rZ) && !!sZ && null !== sZ.amount && sZ.amount > 0 && qI(sZ, GZ) ? [{
            idx: aZ,
            amount: sZ.amount
          }] : []
        })),
        gZ = ZZ => ZZ >= fg.h.maxItemStackSize ? 1 : 0;
      NZ.sort(((ZZ, fZ) => gZ(ZZ.amount) - gZ(fZ.amount)));
      const IZ = [];
      for (const KZ of NZ) {
        if (rZ <= 0) break;
        const ZZ = Math.min(KZ.amount, rZ);
        IZ.push({
          from: KZ.idx,
          amount: ZZ
        }), rZ -= ZZ
      }
      if (0 === IZ.length) return null;
      const CZ = (null === QZ || void 0 === QZ ? void 0 : QZ.idx) === fZ.idx ? QZ.amount : 0;
      return {
        moves: IZ,
        heldBase: GZ.amount - CZ
      }
    }

    function XI(ZZ, fZ, QZ, aZ) {
      if (fZ.amount <= 0 || QZ === (null === aZ || void 0 === aZ ? void 0 : aZ.idx) || !eI(ZZ, QZ) || (0, lZ.m)(ZZ, fZ.idx)) return null;
      const sZ = (0, lZ.l)(ZZ, QZ);
      var GZ;
      if (QZ === fZ.idx) return fg.h.maxItemStackSize - (sZ ? (null !== (GZ = sZ.amount) && void 0 !== GZ ? GZ : 0) - fZ.amount : 0);
      if (!sZ) return fg.h.maxItemStackSize;
      if (null === sZ.amount || !qI(sZ, fZ)) return null;
      const pZ = fg.h.maxItemStackSize - sZ.amount;
      return pZ > 0 ? pZ : null
    }
    const dI = "data-spread-amount";

    function EI() {
      return vZ.gameBridge.latest("inventory")
    }
    const tI = new WeakSet;

    function iI(ZZ, fZ, QZ) {
      if (!bI(ZZ, fZ)) return null;
      const aZ = fZ.amount - ((null === QZ || void 0 === QZ ? void 0 : QZ.idx) === ZZ.idx ? QZ.amount : 0);
      return function(ZZ) {
        return tI.has(ZZ)
      }(ZZ) && aZ < ZZ.amount ? aZ > 0 ? aZ : null : fZ.amount < ZZ.amount ? null : ZZ.amount
    }

    function HI(ZZ) {
      return "mouse" === ZZ.pointerType && void 0 !== ZZ.pointerId && !(0, lZ.x)(ZZ)
    }

    function PI(ZZ) {
      return document.querySelectorAll(`[data-inven-idx="${ZZ}"]`)
    }

    function UI(ZZ) {
      for (const fZ of ZZ) PI(fZ).forEach((ZZ => {
        ZZ.removeAttribute(dI)
      }))
    }

    function kI(ZZ) {
      const {
        show: fZ
      } = ZZ, QZ = (0, GZ.useRef)(ZZ);
      QZ.current = ZZ;
      const aZ = (0, GZ.useRef)(null),
        sZ = (0, GZ.useRef)(null),
        pZ = (0, GZ.useRef)(null),
        yZ = (0, GZ.useRef)(function() {
          let ZZ = null;
          return {
            KC: fZ => {
              ZZ = {
                ...fZ,
                lifted: !1
              }
            },
            lift: (fZ, QZ, aZ, sZ) => {
              var GZ;
              (null === (GZ = ZZ) || void 0 === GZ ? void 0 : GZ.pointerId) === fZ && (sZ === ZZ.idx && LI(ZZ, {
                x: QZ,
                y: aZ
              }) ? ZZ.lifted = !0 : ZZ = null)
            },
            take: fZ => {
              const QZ = ZZ;
              if (ZZ = null, null === QZ || void 0 === QZ || !QZ.lifted || QZ.idx !== fZ.idx) return !1;
              const aZ = fZ.timeStamp - QZ.timeStamp;
              return aZ >= 0 && aZ <= 400 && LI(QZ, fZ)
            },
            forget: () => {
              ZZ = null
            }
          }
        }()),
        rZ = (0, GZ.useRef)([]),
        NZ = (0, GZ.useRef)(null),
        gZ = (0, GZ.useRef)(null),
        IZ = (ZZ, fZ) => function(ZZ, fZ, QZ, aZ, sZ) {
          if (0 === QZ.length) return [];
          const GZ = "even" === aZ ? Math.floor(fZ.amount / QZ.length) : 1;
          return QZ.map((QZ => {
            var aZ;
            return {
              idx: QZ,
              amount: Math.min(GZ, null !== (aZ = XI(ZZ, fZ, QZ, sZ)) && void 0 !== aZ ? aZ : 0)
            }
          })).filter((ZZ => ZZ.amount > 0))
        }(EI(), fZ, ZZ.slots, ZZ.mode, QZ.current.specialItemRef.current),
        CZ = (0, GZ.useCallback)((() => {
          var ZZ;
          const fZ = sZ.current;
          return sZ.current = null, null === (ZZ = pZ.current) || void 0 === ZZ || ZZ.remove(), pZ.current = null, UI(rZ.current), rZ.current = [], fZ
        }), []),
        KZ = () => {
          gZ.current = null
        },
        uZ = (0, GZ.useCallback)((() => {
          var ZZ;
          null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.cancel(), gZ.current = null
        }), []),
        qZ = ZZ => {
          const fZ = CZ();
          null !== fZ && void 0 !== fZ && fZ.touch && (NZ.current = fZ.pointerId);
          const {
            draggedInfoRef: aZ,
            click: sZ,
            itemsMoveable: GZ,
            moveAmtIntoSlot: pZ,
            rerender: yZ
          } = QZ.current, rZ = aZ.current;
          if (!fZ || !rZ || !GZ) return;
          const vZ = ZZ ? Math.hypot(ZZ.clientX - fZ.press.clientX, ZZ.clientY - fZ.press.clientY) : 1 / 0,
            uZ = ZZ && ZZ.timeStamp - fZ.press.timeStamp <= 300 && vZ <= 8;
          if (fZ.kI && uZ && hZ(fZ.slots[0])) return;
          if (1 === fZ.slots.length) return void sZ(fZ.press, fZ.slots[0]);
          const qZ = IZ(fZ, rZ).sort(((ZZ, fZ) => Number(ZZ.idx === rZ.idx) - Number(fZ.idx === rZ.idx)));
          gZ.current = SI(qZ, (ZZ => {
            if (aZ.current !== rZ || !QZ.current.itemsMoveable) return !1;
            for (const fZ of ZZ) aZ.current && pZ(fZ.idx, fZ.amount);
            return yZ(), aZ.current === rZ
          }), KZ)
        },
        zZ = ZZ => {
          sZ.current = ZZ;
          const fZ = ZZ => {
              var fZ;
              const aZ = sZ.current;
              if (!aZ || ZZ.pointerId !== aZ.pointerId || (0, zg.n)(ZZ)) return;
              if (0 === (ZZ.buttons & (0 === aZ.button ? 1 : 2))) return void qZ(ZZ);
              const {
                draggedInfoRef: GZ,
                specialItemRef: pZ
              } = QZ.current, yZ = GZ.current, NZ = null === (fZ = document.elementFromPoint(ZZ.clientX, ZZ.clientY)) || void 0 === fZ ? void 0 : fZ.closest("[data-inven-idx]"), gZ = NZ ? parseInt(NZ.getAttribute("data-inven-idx")) : NaN;
              yZ && !Number.isNaN(gZ) && function(ZZ, fZ, QZ, aZ, sZ) {
                return !QZ.includes(aZ) && QZ.length < fZ.amount && null !== XI(ZZ, fZ, aZ, sZ)
              }(EI(), yZ, aZ.slots, gZ, pZ.current) && (aZ.slots.push(gZ), (ZZ => {
                UI(rZ.current);
                const fZ = QZ.current.draggedInfoRef.current,
                  aZ = fZ && ZZ.slots.length >= 2 ? IZ(ZZ, fZ) : [];
                for (const QZ of aZ) PI(QZ.idx).forEach((ZZ => {
                  ZZ.setAttribute(dI, String(QZ.amount))
                }));
                rZ.current = aZ.map((ZZ => ZZ.idx))
              })(aZ))
            },
            aZ = ZZ => {
              const fZ = sZ.current;
              ZZ.pointerId === (null === fZ || void 0 === fZ ? void 0 : fZ.pointerId) && (fZ.touch && "pointercancel" === ZZ.type ? CZ() : qZ(ZZ))
            },
            GZ = () => {
              var ZZ;
              if (null !== (ZZ = sZ.current) && void 0 !== ZZ && ZZ.touch) return NZ.current = sZ.current.pointerId, void CZ();
              qZ()
            },
            yZ = ZZ => {
              ZZ.preventDefault()
            };
          document.addEventListener("pointermove", fZ, !0), document.addEventListener("pointerup", aZ, !0), document.addEventListener("pointercancel", aZ, !0), document.addEventListener("dragstart", yZ, !0), window.addEventListener("blur", GZ), pZ.current = {
            remove: () => {
              document.removeEventListener("pointermove", fZ, !0), document.removeEventListener("pointerup", aZ, !0), document.removeEventListener("pointercancel", aZ, !0), document.removeEventListener("dragstart", yZ, !0), window.removeEventListener("blur", GZ)
            }
          }
        },
        hZ = ZZ => {
          var fZ, aZ;
          const {
            draggedInfoRef: sZ,
            specialItemRef: GZ,
            rerender: pZ
          } = QZ.current, yZ = sZ.current;
          if (!yZ || yZ.idx !== ZZ) return !1;
          const rZ = MI(EI(), yZ, GZ.current);
          if (!rZ) return !1;
          let NZ = 0;
          const IZ = (null !== (fZ = null === (aZ = (0, lZ.l)(EI(), ZZ)) || void 0 === aZ ? void 0 : aZ.amount) && void 0 !== fZ ? fZ : 0) - rZ.heldBase;
          return gZ.current = SI(rZ.moves, (fZ => {
            if (sZ.current !== yZ || !QZ.current.itemsMoveable) return !1;
            const aZ = NZ;
            for (const QZ of fZ) GZ = ZZ, gZ = QZ.from, CZ = QZ.amount, vZ.gameBridge.send("moveInventoryItem", {
              from: gZ,
              to: GZ,
              amount: CZ
            }) && (NZ += QZ.amount);
            var GZ, gZ, CZ, KZ, uZ;
            NZ > aZ && (yZ.amount = (null !== (KZ = null === (uZ = (0, lZ.l)(EI(), ZZ)) || void 0 === uZ ? void 0 : uZ.amount) && void 0 !== KZ ? KZ : rZ.heldBase + NZ) - IZ, tI.add(yZ), pZ());
            return NZ > aZ
          }), KZ), NZ > 0
        },
        oZ = (ZZ, fZ) => !!hZ(fZ) && (NZ.current = ZZ.pointerId, !0),
        nZ = (ZZ, fZ) => {
          var GZ;
          const {
            draggedInfoRef: pZ,
            specialItemRef: rZ,
            click: IZ
          } = QZ.current, CZ = function(ZZ) {
            return (0, lZ.r)(ZZ) && void 0 !== ZZ.pointerId && !(0, lZ.x)(ZZ)
          }(ZZ);
          if (NZ.current = null, gZ.current && (HI(ZZ) || CZ)) return void(CZ && (NZ.current = ZZ.pointerId));
          if (!HI(ZZ) && !CZ || fZ < 0 || sZ.current) return aZ.current = null, yZ.current.forget(), void IZ(ZZ, fZ);
          const KZ = aZ.current;
          aZ.current = null;
          const vZ = CZ && 0 === ZZ.button ? {
              pointerId: ZZ.pointerId,
              idx: fZ,
              x: ZZ.clientX,
              y: ZZ.clientY,
              timeStamp: ZZ.timeStamp
            } : null,
            uZ = null !== vZ && yZ.current.take(vZ);
          vZ || yZ.current.forget();
          const qZ = !CZ && 0 === ZZ.button && (null === KZ || void 0 === KZ ? void 0 : KZ.idx) === fZ && ZZ.timeStamp - KZ.timeStamp <= 300,
            nZ = pZ.current;
          if (uZ && (null === nZ || void 0 === nZ ? void 0 : nZ.idx) === fZ && oZ(ZZ, fZ)) return;
          if (nZ && (CZ ? 0 === ZZ.button : 0 === ZZ.button || 2 === ZZ.button) && null !== XI(EI(), nZ, fZ, rZ.current)) return void zZ({
            pointerId: ZZ.pointerId,
            button: ZZ.button,
            mode: 0 === ZZ.button ? "even" : "one",
            slots: [fZ],
            press: ZZ,
            touch: CZ,
            kI: qZ
          });
          if (qZ && hZ(fZ)) return;
          IZ(ZZ, fZ);
          const JZ = !nZ && (null === (GZ = pZ.current) || void 0 === GZ ? void 0 : GZ.idx) === fZ;
          if (!CZ && JZ && 0 === ZZ.button && (aZ.current = {
              idx: fZ,
              timeStamp: ZZ.timeStamp
            }), vZ && JZ) {
            if (uZ && oZ(ZZ, fZ)) return;
            yZ.current.KC(vZ)
          }
        },
        JZ = (0, GZ.useRef)(nZ);
      JZ.current = nZ;
      const cZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        JZ.current(ZZ, fZ)
      }), []);
      (0, GZ.useEffect)((() => {
        if (!fZ) return;
        const ZZ = yZ.current,
          QZ = fZ => {
            var QZ;
            const aZ = null === (QZ = document.elementFromPoint(fZ.clientX, fZ.clientY)) || void 0 === QZ ? void 0 : QZ.closest("[data-inven-idx]");
            ZZ.lift(fZ.pointerId, fZ.clientX, fZ.clientY, aZ ? parseInt(aZ.getAttribute("data-inven-idx")) : NaN)
          },
          aZ = () => {
            ZZ.forget()
          };
        return document.addEventListener("pointerup", QZ, !0), document.addEventListener("pointercancel", aZ, !0), () => {
          document.removeEventListener("pointerup", QZ, !0), document.removeEventListener("pointercancel", aZ, !0)
        }
      }), [fZ]), (0, GZ.useEffect)((() => (fZ || (CZ(), uZ(), aZ.current = null, yZ.current.forget()), () => {
        CZ(), uZ()
      })), [fZ, CZ, uZ]);
      const bZ = (0, GZ.useCallback)((() => null !== sZ.current || null !== gZ.current), []),
        AZ = (0, GZ.useCallback)((ZZ => NZ.current === ZZ), []);
      return {
        slotPress: cZ,
        spreadPending: bZ,
        consumeSpreadRelease: (0, GZ.useCallback)((ZZ => {
          const fZ = NZ.current === ZZ;
          return fZ && (NZ.current = null), fZ
        }), []),
        touchPressConsumed: AZ,
        cancelTouchSpread: (0, GZ.useCallback)((() => {
          var ZZ;
          null !== (ZZ = sZ.current) && void 0 !== ZZ && ZZ.touch && CZ()
        }), [CZ])
      }
    }

    function VI() {
      return vZ.gameBridge.latest("inventory")
    }

    function DI(ZZ, fZ, QZ) {
      return vZ.gameBridge.send("removeInventoryItem", {
        slot: ZZ,
        amount: fZ,
        drop: QZ
      })
    }

    function YI(ZZ) {
      return (0, lZ.h)(ZZ, vZ.gameBridge.latest("itemInfo"), vZ.gameBridge.latest("stationItems").enchantable)
    }

    function OI(ZZ) {
      let {
        show: fZ,
        close: QZ,
        canCraft: aZ,
        variation: sZ,
        inventoryItemsMoveable: pZ,
        setCraftFlyAnims: yZ
      } = ZZ;
      (0, RZ.i)("itemInfo");
      const [rZ, NZ] = (0, GZ.useState)(null), [gZ, IZ] = (0, GZ.useState)(null), [CZ, KZ] = (0, GZ.useState)(!1), uZ = (0, GZ.useRef)(null), qZ = (0, GZ.useRef)(null), zZ = (0, GZ.useRef)(null), hZ = (0, GZ.useRef)(null), [oZ, nZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0), JZ = (0, GZ.useCallback)((() => {
        fZ && nZ()
      }), [fZ, nZ]), cZ = (0, GZ.useCallback)((() => {
        qZ.current = null, VZ.current = null, JZ()
      }), [JZ]), bZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        yZ((QZ => QZ.map((QZ => "ingredient" === QZ.kind ? QZ : QZ.jN === ZZ ? {
          ...QZ,
          jN: fZ,
          to: (0, lZ.d)(fZ)
        } : QZ.jN === fZ ? {
          ...QZ,
          jN: ZZ,
          to: (0, lZ.d)(ZZ)
        } : QZ))))
      }), [yZ]), AZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        const QZ = FZ.current;
        if (QZ.x = ZZ, QZ.y = fZ, uZ.current) !TZ.current.isTouch || TZ.current.itemBeingDragged && !VZ.current ? (uZ.current.style.transform = JI(uZ.current, QZ.x, QZ.y), KZ(TZ.current.isTouch && !VZ.current)) : (uZ.current.style.transform = cI(uZ.current), KZ(!0));
        else if (hZ.current) {
          const QZ = hZ.current;
          let aZ = ZZ + 10,
            sZ = fZ + 10;
          const GZ = QZ.offsetWidth,
            pZ = QZ.offsetHeight;
          aZ + GZ > window.innerWidth && (aZ = ZZ - GZ - 10), sZ + pZ > window.innerHeight && (sZ = fZ - pZ - 10), aZ < 0 && (aZ = 0), sZ < 0 && (sZ = 0), hZ.current.style.transform = `translate(${aZ}px, ${sZ}px)`
        }
      }), []), WZ = (0, GZ.useCallback)((ZZ => (fZ, QZ, aZ) => {
        if (NZ(fZ && void 0 !== ZZ ? ZZ : null), fZ) {
          if (void 0 === ZZ && !QZ) return void
          function(ZZ, fZ) {
            const QZ = new Date;
            console.error(`${QZ.getUTCHours()}:${QZ.getUTCMinutes()}:${QZ.getUTCSeconds()}`, ZZ, fZ, null === fZ || void 0 === fZ ? void 0 : fZ.stack), (0, vI.logError)("warning", `${ZZ}\n ${fZ} "\n" ${null===fZ||void 0===fZ?void 0:fZ.stack}`);
            const aZ = ZZ + fZ + (null === fZ || void 0 === fZ ? void 0 : fZ.stack);
            aZ in uI || ((0, vI.logError)("error", `${ZZ}\n ${fZ} "\n" ${null===fZ||void 0===fZ?void 0:fZ.stack}`), uI[aZ] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== ZZ) {
            var sZ;
            const fZ = VI();
            let QZ;
            if (QZ = ZZ === mZ ? zZ.current ? (0, lZ.l)(fZ, zZ.current.idx) : null : (0, lZ.l)(fZ, ZZ), !QZ) return void IZ(null);
            if ((null === (sZ = zZ.current) || void 0 === sZ ? void 0 : sZ.idx) === ZZ) {
              if (0 === (0, lZ.c)(QZ) - zZ.current.amount) return void IZ(null)
            }
            IZ(YI(QZ))
          } else IZ({
            name: QZ.name,
            desc: QZ.desc,
            fontStyle: "normal"
          })
        } else IZ(null);
        aZ && setTimeout((() => {
          AZ(aZ.pageX, aZ.pageY)
        }), 0)
      }), [AZ]), SZ = AI(WZ), LZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        const QZ = vZ.gameBridge.send("moveInventoryItem", {
          from: qZ.current.idx,
          to: ZZ,
          amount: fZ
        });
        return QZ ? (qZ.current.amount -= fZ, qZ.current.amount <= 0 && cZ()) : console.error("moveInventoryItem failed"), QZ
      }), [cZ]), eZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        const QZ = zZ.current,
          aZ = null === QZ || void 0 === QZ ? void 0 : QZ.idx;
        QZ && (QZ.idx = function(ZZ, fZ, QZ) {
          return ZZ === fZ ? QZ : ZZ === QZ ? fZ : ZZ
        }(aZ, ZZ, fZ));
        const sZ = vZ.gameBridge.send("swapInventorySlots", {
          a: ZZ,
          b: fZ
        });
        return sZ ? bZ(ZZ, fZ) : QZ && (QZ.idx = aZ), sZ
      }), [bZ]), MZ = (0, GZ.useCallback)(((ZZ, fZ, QZ, aZ) => {
        const sZ = vZ.gameBridge.send("quickMoveInventoryItem", {
          slot: QZ,
          start: ZZ,
          end: fZ,
          amount: aZ
        });
        null !== sZ && bZ(QZ, sZ)
      }), [bZ]), XZ = (0, GZ.useCallback)(((ZZ, fZ) => {
        var GZ;
        ((ZZ, fZ, QZ) => {
          const aZ = ZZ - (QZ - yI.b.length);
          return !(!fZ || aZ < 0 || aZ >= yI.b.length) && (0, OZ.vb)(fZ) !== yI.b[aZ]
        })(fZ, null === (GZ = qZ.current) || void 0 === GZ ? void 0 : GZ.name, VI().player.length) || (zI({
          e: ZZ,
          idx: fZ,
          readInventory: VI,
          itemInfo: vZ.gameBridge.latest("itemInfo"),
          draggedInfoRef: qZ,
          specialItemRef: zZ,
          moveAmtIntoSlot: LZ,
          swapSlots: eZ,
          moveIntoSlots: MZ,
          removeItem: DI,
          removeDraggedInfoRef: cZ,
          close: QZ,
          canCraft: aZ,
          variation: sZ
        }), JZ())
      }), [aZ, QZ, LZ, MZ, cZ, eZ, sZ, JZ]), dZ = {
        show: fZ,
        draggedInfoRef: qZ,
        specialItemRef: zZ,
        click: XZ,
        itemsMoveable: pZ,
        moveAmtIntoSlot: LZ
      }, {
        slotPress: EZ,
        spreadPending: tZ,
        consumeSpreadRelease: iZ,
        touchPressConsumed: HZ,
        cancelTouchSpread: PZ
      } = kI({
        ...dZ,
        rerender: JZ
      }), UZ = (0, GZ.useRef)(0), kZ = (0, GZ.useRef)(null), VZ = (0, GZ.useRef)(null), DZ = (0, GZ.useRef)(null), YZ = (0, GZ.useRef)(new Set), FZ = (0, GZ.useRef)({
        x: 0,
        y: 0
      }), TZ = (0, GZ.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), xZ = (0, GZ.useCallback)((() => (DZ.current = null, TZ.current.itemBeingDragged = !1, clearTimeout(kZ.current), !!VZ.current && (VZ.current = null, JZ(), !0))), [JZ]), wZ = (0, GZ.useCallback)((() => {
        xZ(), YZ.current.clear(), PZ()
      }), [xZ, PZ]);
      (0, GZ.useEffect)((() => {
        wZ()
      }), [fZ]), (0, GZ.useEffect)((() => {
        if (!fZ) return;
        const ZZ = ZZ => {
          var fZ;
          ZZ.isPrimary && ZZ.pointerType === (null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.type) && wZ()
        };
        return document.addEventListener("pointerdown", ZZ, !0), () => {
          document.removeEventListener("pointerdown", ZZ, !0)
        }
      }), [fZ, wZ]);
      const jZ = ZZ => void 0 !== ZZ && (YZ.current.has(ZZ) || null !== DZ.current && ZZ !== DZ.current.id),
        BZ = ZZ => {
          TZ.current.isTouch = (0, lZ.r)(ZZ)
        },
        Zf = AI((0, GZ.useCallback)((ZZ => fZ => {
          const aZ = (0, lZ.r)(fZ);
          if (aZ || AZ(fZ.pageX, fZ.pageY), pZ)
            if (jZ(fZ.pointerId)) void 0 !== fZ.pointerId && YZ.current.add(fZ.pointerId);
            else {
              if (BZ(fZ), aZ) {
                UZ.current = fZ.timeStamp, TZ.current.itemBeingDragged = !0, DZ.current = {
                  id: fZ.pointerId,
                  type: fZ.pointerType
                };
                const QZ = (0, lZ.l)(VI(), ZZ);
                if (QZ && QZ.amount && QZ.amount > 0) {
                  const QZ = fZ.pageX,
                    aZ = fZ.pageY,
                    sZ = FZ.current.x,
                    GZ = FZ.current.y;
                  clearTimeout(kZ.current), kZ.current = setTimeout((() => {
                    if (qZ.current && qZ.current.idx === ZZ && (Math.abs(QZ - FZ.current.x) < 20 && Math.abs(aZ - FZ.current.y) < 20 || sZ === FZ.current.x && GZ === FZ.current.y) && TZ.current.itemBeingDragged && !tZ() && !HZ(fZ.pointerId)) {
                      const ZZ = VI(),
                        QZ = ZZ.creative && !ZZ.chest && qZ.current.idx >= fg.h.numInvenSlots && null !== (0, lZ.l)(ZZ, qZ.current.idx).amount ? fg.h.maxItemStackSize : qZ.current.amount;
                      VZ.current = {
                        initTouchX: fZ.pageX,
                        initTouchY: fZ.pageY,
                        maxAmount: QZ
                      }, qZ.current.amount = Math.ceil(qZ.current.amount / 2), uZ.current.style.transform = cI(uZ.current), KZ(!0), JZ()
                    }
                  }), 500)
                }
              }
              EZ(fZ, ZZ)
            }
          else - 1 === ZZ && (0, lZ.p)(fZ) && QZ()
        }), [AZ, XZ, EZ, tZ, HZ, pZ, QZ, JZ])),
        ff = AI((0, GZ.useCallback)((ZZ => ZZ => {
          if (jZ(ZZ.pointerId)) return;
          const fZ = (0, lZ.r)(ZZ);
          if (BZ(ZZ), xZ()) return;
          const QZ = fZ && iZ(ZZ.pointerId);
          if (fZ && !QZ && pZ && qZ.current && ZZ.timeStamp - UZ.current > 150) {
            const fZ = function(ZZ, fZ, QZ) {
              var aZ;
              const sZ = ZZ.elementFromPoint(fZ, QZ);
              return null !== sZ && sZ.classList.contains(Ug) ? null !== (aZ = ZZ.elementsFromPoint(fZ, QZ).find((ZZ => !ZZ.classList.contains(Ug)))) && void 0 !== aZ ? aZ : null : sZ
            }(document, ZZ.clientX, ZZ.clientY);
            if (null !== fZ) {
              const QZ = fZ.getAttribute("data-inven-idx");
              null !== QZ ? XZ(ZZ, parseInt(QZ)) : fZ.classList.contains("InventoryBackgroundScreen") && XZ(ZZ, -1)
            }
          }
          AZ(ZZ.pageX, ZZ.pageY)
        }), [AZ, XZ, xZ, iZ, pZ]));
      (0, GZ.useEffect)((() => {
        let ZZ;
        const QZ = ["pointerup", "pointercancel"],
          aZ = ZZ => {
            var fZ;
            YZ.current.has(ZZ.pointerId) ? setTimeout((() => {
              YZ.current.delete(ZZ.pointerId)
            }), 0) : ZZ.pointerId === (null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.id) && setTimeout((() => {
              var fZ;
              (null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.id) === ZZ.pointerId && xZ()
            }), 0)
          };
        if (fZ) {
          for (const ZZ of QZ) document.addEventListener(ZZ, aZ, !0);
          if (!TZ.current.isTouch) {
            const ZZ = FZ.current;
            AZ(ZZ.x, ZZ.y)
          }
          ZZ = ZZ => {
            var fZ;
            ZZ.preventDefault(), jZ(ZZ.pointerId) || (BZ(ZZ), AZ(ZZ.pageX, ZZ.pageY), VZ.current && ZZ.pointerId === (null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.id) && (ZZ => {
              if (!qZ.current) return VZ.current = null, void JZ();
              const {
                initTouchX: fZ,
                maxAmount: QZ
              } = VZ.current, aZ = (ZZ.pageX - fZ) * VZ.current.maxAmount / 160, sZ = Math.ceil(QZ / 2) + Math.ceil(aZ);
              qZ.current.amount = Math.min(QZ, Math.max(1, sZ)), JZ()
            })(ZZ))
          }, document.addEventListener("pointermove", ZZ, !0)
        }
        return () => {
          document.removeEventListener("pointermove", ZZ, !0);
          for (const ZZ of QZ) document.removeEventListener(ZZ, aZ, !0)
        }
      }));
      const Qf = (0, GZ.useCallback)((() => {
          const ZZ = qZ.current;
          if (ZZ) {
            const fZ = iI(ZZ, (0, lZ.l)(VI(), ZZ.idx), zZ.current);
            null === fZ ? cZ() : ZZ.amount = fZ
          }
        }), [cZ]),
        af = (0, GZ.useCallback)((() => {
          const ZZ = qZ.current;
          if (ZZ) {
            const fZ = (0, lZ.l)(VI(), ZZ.idx);
            bI(ZZ, fZ) && (ZZ.attributes = fZ.attributes)
          }
        }), []);
      return {
        draggedDomRef: uZ,
        draggedInfoRef: qZ,
        specialItemRef: zZ,
        hoverInfoDomRef: hZ,
        longHoldSplitInfoRef: VZ,
        currHoveredIdx: rZ,
        currHoveredDisplayInfo: gZ,
        displayDraggedItemName: CZ,
        forceRerenderIfVisible: JZ,
        removeDraggedInfoRef: cZ,
        checkDraggedItemConsistencyWithInven: Qf,
        refreshDraggedAttributes: af,
        swapSlots: eZ,
        getPointerDownForIdx: Zf,
        getPointerUpForIdx: ff,
        getSetHovering: SZ,
        setCurrHoveredDisplayInfo: IZ,
        moveFollowerTo: AZ
      }
    }
    class FI {
      constructor(ZZ) {
        this.snapshot = [], this.newSlots = new Set, this.update(ZZ, !1)
      }
      update(ZZ, fZ) {
        const QZ = ZZ.map((ZZ => {
          var fZ;
          return ZZ ? {
            name: ZZ.name,
            amount: null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : 1
          } : null
        }));
        QZ.forEach(((ZZ, QZ) => {
          const aZ = this.snapshot[QZ],
            sZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) !== (null === aZ || void 0 === aZ ? void 0 : aZ.name);
          (!ZZ || sZ || ZZ.amount < aZ.amount) && this.newSlots.delete(QZ), fZ && ZZ && (sZ || ZZ.amount > aZ.amount) && this.newSlots.add(QZ)
        })), this.snapshot = QZ
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(ZZ) {
        return this.newSlots.has(ZZ)
      }
    }
    const TI = (ZZ, fZ, QZ) => ({
        button: fZ,
        shiftKey: QZ,
        pageX: ZZ.clientX,
        pageY: ZZ.clientY,
        clientX: ZZ.clientX,
        clientY: ZZ.clientY,
        pointerType: "mouse"
      }),
      RI = ZZ => {
        const fZ = (0, GZ.useRef)(ZZ);
        fZ.current = ZZ, (0, GZ.useEffect)((() => {
          if (!ZZ.show) return;
          const QZ = (ZZ, QZ, aZ, sZ) => {
              const {
                getPointerDownForIdx: GZ,
                getPointerUpForIdx: pZ
              } = fZ.current;
              GZ(ZZ)(TI(QZ, aZ, sZ)), pZ(ZZ)(TI(QZ, aZ, sZ))
            },
            aZ = {
              primary: (ZZ, fZ) => {
                QZ(ZZ, fZ, 0, !1)
              },
              secondary: (ZZ, fZ) => {
                QZ(ZZ, fZ, 2, !1)
              },
              quickMove: (ZZ, fZ) => {
                QZ(ZZ, fZ, 0, !0)
              },
              dropHeld: (ZZ, QZ) => {
                fZ.current.getPointerDownForIdx(-1)(TI(QZ, ZZ ? 0 : 2, !1))
              },
              dropSlot: (ZZ, QZ) => {
                fZ.current.dropFromIdx(ZZ, QZ)
              },
              swapWithHotbar: (ZZ, QZ) => {
                fZ.current.swapWithHotbar(ZZ, QZ)
              },
              cancel: () => {
                fZ.current.removeDraggedInfoRef()
              },
              isHolding: () => !!fZ.current.draggedInfoRef.current,
              hasItemAt: ZZ => {
                const {
                  draggedInfoRef: QZ,
                  specialItemRef: aZ
                } = fZ.current;
                if (ZZ === mZ) return !!aZ.current;
                const sZ = (0, lZ.l)(vZ.gameBridge.latest("inventory"), ZZ);
                return !!sZ && ((ZZ, fZ, QZ) => jZ(fZ, QZ.map((fZ => wZ(fZ, ZZ)))))(ZZ, (0, lZ.c)(sZ), [QZ.current, aZ.current]).shown
              },
              hover: (ZZ, QZ) => {
                const {
                  moveFollowerTo: aZ,
                  getSetHovering: sZ
                } = fZ.current;
                aZ(QZ.clientX, QZ.clientY), sZ(null !== ZZ && void 0 !== ZZ ? ZZ : void 0)(null !== ZZ, void 0, {
                  pageX: QZ.clientX,
                  pageY: QZ.clientY
                })
              },
              moveTo: ZZ => {
                fZ.current.moveFollowerTo(ZZ.clientX, ZZ.clientY)
              },
              close: () => {
                fZ.current.close()
              }
            };
          return (0, FN.n)(aZ)
        }), [ZZ.show])
      };

    function mI(ZZ, fZ) {
      return !!ZZ.chest && !!(0, lZ.l)(ZZ, fZ) && eI(ZZ, fZ)
    }

    function lI(ZZ, fZ, QZ) {
      const aZ = ZZ.chest,
        sZ = (0, lZ.l)(ZZ, fZ);
      if (!aZ || !sZ || !mI(ZZ, fZ)) return null;
      if (QZ) {
        const [QZ, aZ] = (0, lZ.v)(ZZ, fZ);
        return {
          kind: "push",
          slot: fZ,
          start: QZ,
          end: aZ,
          amount: null === sZ.amount ? null : 1
        }
      }
      if (null === sZ.amount || sZ.amount >= fg.h.maxItemStackSize || (0, ZI.c)(aZ.type)) return null;
      const GZ = ZZ.player.length,
        pZ = fZ < GZ ? (yZ = GZ, (fI(rZ = aZ.numSlots) ? QI(rZ) : Array.from({
          length: rZ
        }, ((ZZ, fZ) => fZ))).reverse().map((ZZ => yZ + ZZ))) : function(ZZ) {
          const fZ = ZZ - yI.b.length,
            QZ = [];
          for (let aZ = 9; aZ >= 0; aZ--) QZ.push(aZ);
          for (let aZ = 10; aZ < fZ; aZ++) QZ.push(aZ);
          return QZ
        }(GZ);
      var yZ, rZ;
      const NZ = pZ.find((fZ => {
        const QZ = (0, lZ.l)(ZZ, fZ);
        return null !== QZ && null !== QZ.amount && QZ.amount > 0 && qI(QZ, sZ)
      }));
      return void 0 === NZ ? null : {
        kind: "pull",
        from: NZ,
        to: fZ
      }
    }
    class xI {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(ZZ, fZ, QZ, aZ) {
        if (0 === ZZ) return 0;
        const sZ = ZZ > 0 ? 1 : -1;
        let GZ = null;
        const pZ = Math.abs(ZZ) >= 1;
        return 1 === fZ && pZ ? (this.notchLines = Math.min(this.notchLines, Math.abs(ZZ)), GZ = Math.abs(ZZ) / this.notchLines) : 0 !== fZ && 1 !== fZ && pZ ? GZ = Math.abs(ZZ) : 0 === fZ && QZ && QZ % 120 === 0 && QZ !== -3 * ZZ && (GZ = Math.abs(QZ) / 120), null !== GZ ? sZ * Math.min(10, Math.max(1, Math.round(GZ))) : aZ - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = aZ, sZ)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function wI(ZZ) {
      return "push" === ZZ.kind ? null !== vZ.gameBridge.send("quickMoveInventoryItem", {
        slot: ZZ.slot,
        start: ZZ.start,
        end: ZZ.end,
        amount: ZZ.amount
      }) : vZ.gameBridge.send("moveInventoryItem", {
        from: ZZ.from,
        to: ZZ.to,
        amount: 1
      })
    }

    function jI(ZZ) {
      let {
        show: fZ,
        itemsMoveable: QZ,
        draggedInfoRef: aZ,
        specialItemRef: sZ
      } = ZZ;
      const pZ = (0, GZ.useRef)(null);
      (0, GZ.useEffect)((() => {
        if (!fZ || !QZ) return;
        pZ.current ??= new xI;
        const ZZ = pZ.current,
          GZ = fZ => {
            if (fZ.shiftKey || fZ.ctrlKey || fZ.altKey || fZ.metaKey || (0, zg.n)(fZ)) return;
            const QZ = function(ZZ) {
              const fZ = ZZ instanceof Element ? ZZ.closest("[data-inven-idx]") : null;
              return fZ ? Number(fZ.getAttribute("data-inven-idx")) : null
            }(fZ.target);
            if (null === QZ || !mI(vZ.gameBridge.latest("inventory"), QZ) || aZ.current || sZ.current) return void ZZ.reset();
            const GZ = fZ.deltaMode;
            if (0 === fZ.deltaY) return;
            fZ.preventDefault();
            const pZ = fZ.wheelDeltaY,
              yZ = ZZ.take(fZ.deltaY, GZ, pZ, fZ.timeStamp);
            for (let ZZ = 0; ZZ < Math.abs(yZ); ZZ++) {
              const ZZ = lI(vZ.gameBridge.latest("inventory"), QZ, yZ > 0);
              if (!ZZ || !wI(ZZ)) break
            }
          };
        return window.addEventListener("wheel", GZ, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", GZ, {
            capture: !0
          })
        }
      }), [fZ, QZ, aZ, sZ])
    }
    var BI = QZ(39883),
      ZC = QZ(4940),
      fC = QZ(39895),
      QC = QZ(42087),
      aC = QZ(944),
      sC = QZ(6883),
      GC = QZ(39868);
    new URLSearchParams(window.location.search);
    const pC = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var yC = QZ(43010);
    var rC = QZ(1621),
      NC = QZ(42249);
    let gC = 0;

    function IC(ZZ, fZ) {
      (0, GZ.useEffect)((() => ZZ ? function(ZZ) {
        const fZ = performance.now(),
          QZ = (0, QC.i)();
        let aZ = !1;
        const sZ = () => {
            var sZ;
            if (aZ) return;
            aZ = !0, document.removeEventListener("visibilitychange", GZ);
            const pZ = QZ(),
              yZ = performance.now() - fZ;
            if (yZ < 1e3 || gC >= 10) return;
            gC++;
            const rZ = yZ / 1e3;
            (0, rC.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * rZ) / 10,
              draws: pZ.draws,
              draws_per_s: Math.round(pZ.draws / rZ * 10) / 10,
              draw_ms: 0 === pZ.draws ? 0 : Math.round(pZ.costMs / pZ.draws * 100) / 100,
              draw_max_ms: Math.round(100 * pZ.maxMs) / 100,
              main_ms_per_s: Math.round(pZ.costMs / rZ * 10) / 10
            }, {
              mode: ZZ,
              backend: null !== (sZ = (0, NC.C)()) && void 0 !== sZ ? sZ : "none",
              cost: "pass"
            })
          },
          GZ = () => {
            "hidden" === document.visibilityState && sZ()
          };
        return document.addEventListener("visibilitychange", GZ), sZ
      }(fZ) : void 0), [ZZ, fZ])
    }
    var CC = QZ(4818);
    const KC = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${vf.d}`,
      vC = ".EffectInfosWrapper, .ChatIcons",
      uC = {
        height: 0,
        top: 0
      };

    function qC(ZZ) {
      let {
        show: fZ
      } = ZZ;
      const QZ = (0, GZ.useRef)(null),
        {
          isTouchScreen: aZ
        } = (0, oZ.p)(["isTouchScreen"]),
        {
          height: sZ,
          top: pZ
        } = function(ZZ, fZ, QZ) {
          const [aZ, sZ] = (0, GZ.useState)(uC), pZ = (0, GZ.useCallback)((ZZ => {
            (0, MQ.flushSync)((() => {
              sZ((fZ => fZ.height === ZZ.height && fZ.top === ZZ.top ? fZ : ZZ))
            }))
          }), []);
          return (0, GZ.useLayoutEffect)((() => {
            var aZ;
            const sZ = null === (aZ = ZZ.current) || void 0 === aZ ? void 0 : aZ.parentElement,
              GZ = null === sZ || void 0 === sZ ? void 0 : sZ.querySelector(".InvenBody"),
              yZ = null === sZ || void 0 === sZ ? void 0 : sZ.closest(".EntireInventoryWrapper");
            if (!sZ || !(GZ instanceof HTMLElement) || !(yZ instanceof HTMLElement)) return;
            const rZ = () => {
              if ("column" === getComputedStyle(GZ).flexDirection) return void pZ(uC);
              const ZZ = sZ.getBoundingClientRect().left,
                fZ = GZ.getBoundingClientRect(),
                aZ = yZ.getBoundingClientRect().left + (parseFloat(getComputedStyle(yZ).paddingLeft) || 0),
                rZ = QZ ? function() {
                  const ZZ = document.querySelector(".InGameHeaderAndChat");
                  if (!(ZZ instanceof HTMLElement) || null === ZZ.querySelector(".Chat")) return null;
                  const fZ = ZZ.getBoundingClientRect();
                  if (0 === fZ.width) return null;
                  const QZ = parseFloat(getComputedStyle(ZZ).maxHeight),
                    aZ = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    sZ = Number.isFinite(QZ) ? QZ : Math.min(22 * aZ, .4 * window.innerHeight);
                  return {
                    floor: fZ.top + sZ,
                    right: fZ.right
                  }
                }() : null,
                NZ = sZ.getBoundingClientRect().top,
                gZ = QZ => {
                  const aZ = ZZ - GC.j - QZ * sC.d,
                    sZ = null !== rZ && rZ.right > aZ ? rZ.floor : -1 / 0,
                    GZ = Math.ceil(Math.max(fZ.top + (fZ.height - QZ * (1 - GC.f)) / 2, sZ) - NZ);
                  return {
                    top: GZ,
                    height: Math.min(QZ, Math.floor((fZ.bottom - NZ - GZ) / (1 - GC.f)))
                  }
                },
                IZ = (0, GC.s)(ZZ - aZ, fZ.height);
              if (0 === IZ) return void pZ(uC);
              const CZ = fZ.top + (fZ.height - IZ * (1 - GC.f)) / 2,
                KZ = null !== rZ && rZ.floor > CZ ? fZ.bottom : CZ + IZ * (1 - GC.f);
              let vZ = aZ;
              for (const QZ of document.querySelectorAll(KC)) {
                const fZ = QZ.getBoundingClientRect();
                fZ.width > 0 && fZ.height > 0 && fZ.left < ZZ && fZ.top < KZ && fZ.bottom > CZ && "visible" === getComputedStyle(QZ).visibility && (vZ = Math.max(vZ, fZ.right))
              }
              const uZ = (0, GC.s)(ZZ - vZ, fZ.height);
              let qZ = gZ(uZ);
              if (null !== rZ) {
                const fZ = gZ(Math.min(uZ, Math.floor((ZZ - GC.j - rZ.right) / sC.d)));
                qZ = fZ.height >= qZ.height ? fZ : qZ
              }
              pZ(qZ.height < GC.m ? uC : qZ)
            };
            let NZ = null;
            const gZ = () => {
                NZ ??= (0, aC.i)((() => {
                  NZ = null, rZ()
                }), {
                  timeoutMs: 1e3
                })
              },
              IZ = fZ ? rZ : gZ,
              CZ = new ResizeObserver(IZ);
            CZ.observe(sZ), CZ.observe(GZ), CZ.observe(yZ);
            for (const ZZ of document.querySelectorAll(vC)) CZ.observe(ZZ);
            const KZ = document.querySelector(".TopLeftElements");
            fZ && QZ && null !== KZ && CZ.observe(KZ);
            const vZ = new MutationObserver(IZ),
              uZ = document.querySelector(".InGameUi");
            return null !== uZ && vZ.observe(uZ, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var ZZ;
              CZ.disconnect(), vZ.disconnect(), null === (ZZ = NZ) || void 0 === ZZ || ZZ()
            }
          }), [ZZ, fZ, QZ, pZ]), aZ
        }(QZ, fZ, !aZ),
        rZ = sZ > 0,
        NZ = fZ && rZ,
        [gZ, CZ] = (0, GZ.useState)((() => (0, GC.n)(zC(vZ.gameBridge.latest("inventory").player)))),
        {
          rig: KZ,
          warmed: uZ,
          wornNow: zZ
        } = function(ZZ, fZ, QZ, aZ) {
          var sZ;
          const pZ = (0, GZ.useRef)(null),
            [yZ, rZ] = (0, GZ.useState)(!1),
            [NZ, gZ] = (0, GZ.useState)(!1),
            IZ = (0, qZ.k)(),
            {
              userContext: CZ
            } = (0, Rs.d)(),
            KZ = (0, RZ.f)("players", (ZZ => {
              var fZ, QZ;
              const aZ = null === ZZ.localId ? null : null !== (fZ = null === (QZ = ZZ.byId[ZZ.localId]) || void 0 === QZ ? void 0 : QZ.cosmetics) && void 0 !== fZ ? fZ : null;
              return null === aZ ? null : JSON.stringify(aZ)
            })),
            uZ = (0, GZ.useMemo)((() => ({
              ...null === KZ ? CZ.getPlayerCosmetics() : JSON.parse(KZ),
              ...pC.wear
            })), [KZ, CZ]),
            zZ = (0, GZ.useRef)(uZ),
            hZ = (0, GZ.useRef)(new Map),
            oZ = (0, GZ.useCallback)((() => {
              const ZZ = pZ.current;
              if (null !== ZZ)
                for (const QZ of UN.p) {
                  var fZ;
                  const aZ = null !== (fZ = zZ.current[QZ]) && void 0 !== fZ ? fZ : (0, ZC.d)(QZ);
                  hZ.current.get(QZ) !== aZ && (hZ.current.set(QZ, aZ), ZZ.setCosmetic(QZ, aZ))
                }
            }), []);
          (0, GZ.useEffect)((() => {
            if (!NZ && QZ) {
              if (!fZ) return IZ.whenShown((() => function(ZZ) {
                let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC.d,
                  aZ = 0,
                  sZ = 0;
                const GZ = () => {
                  const pZ = QZ();
                  null !== pZ ? (sZ ||= performance.now() + 9e4, aZ = pZ ? aZ + 1 : 0, aZ >= 4 || performance.now() >= sZ ? ZZ() : fZ = setTimeout(GZ, 500)) : 0 === sZ && ZZ()
                };
                return fZ = setTimeout(GZ, 6e3), () => {
                  clearTimeout(fZ)
                }
              }((() => {
                gZ(!0)
              }))));
              gZ(!0)
            }
          }), [NZ, QZ, fZ, IZ]), (0, GZ.useEffect)((() => {
            const fZ = ZZ.current;
            if (!NZ || null === fZ) return;
            const QZ = fC.j.openCharacter(fZ, "player");
            pZ.current = QZ, QZ.setStill(!0), hZ.current.clear(), oZ(), QZ.setArmour(zC(vZ.gameBridge.latest("inventory").player));
            const aZ = (0, QC.r)();
            let sZ = !1;
            const GZ = QZ.ready.then((() => {
              if (!sZ) return Promise.all(UN.p.map((ZZ => QZ.untilDrawn(ZZ))))
            })).then((() => {
              var ZZ;
              return sZ || null === (ZZ = QZ.untilShown) || void 0 === ZZ ? void 0 : ZZ.call(QZ)
            }));
            let yZ;
            const gZ = new Promise((ZZ => {
              yZ = setTimeout(ZZ, 1e4)
            }));
            return Promise.race([GZ, gZ]).catch((ZZ => {
              console.warn("[inventory-character] the character couldn't draw", ZZ)
            })).finally((() => {
              aZ(), sZ || rZ(!0)
            })), () => {
              sZ = !0, clearTimeout(yZ), aZ(), pZ.current = null, QZ.close()
            }
          }), [NZ, ZZ, oZ]), (0, GZ.useEffect)((() => {
            zZ.current = uZ;
            const ZZ = pZ.current;
            if (null === ZZ) return;
            if (oZ(), !fZ) return void ZZ.setParked(yZ);
            let QZ = requestAnimationFrame((() => {
              QZ = requestAnimationFrame((() => {
                ZZ.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(QZ)
            }
          }), [fZ, yZ, uZ, oZ]);
          const nZ = null !== (sZ = pC.fps) && void 0 !== sZ ? sZ : GC.b,
            JZ = "still" === nZ ? null : nZ,
            cZ = (0, GC.w)(aZ, (0, GC.A)(uZ), null === JZ),
            bZ = "still" !== cZ;
          return (0, GZ.useEffect)((() => {
            const ZZ = pZ.current;
            if (!NZ || null === ZZ || !bZ || null === JZ) return;
            ZZ.setStill(!1);
            const QZ = fZ && JZ > 0 ? (0, QC.r)(JZ, {
              costAware: pC.costAware
            }) : void 0;
            return () => {
              null === QZ || void 0 === QZ || QZ(), ZZ.setStill(!0)
            }
          }), [NZ, fZ, bZ, JZ]), IC(NZ && fZ, cZ), (0, GZ.useEffect)((() => {
            const fZ = ZZ.current;
            if (!NZ || null === fZ) return;
            const QZ = new ResizeObserver((ZZ => {
              let [fZ] = ZZ;
              const {
                width: QZ,
                height: aZ
              } = fZ.contentRect;
              var sZ;
              QZ > 0 && aZ > 0 && (null === (sZ = pZ.current) || void 0 === sZ || sZ.resize(QZ, aZ))
            }));
            return QZ.observe(fZ), () => {
              QZ.disconnect()
            }
          }), [NZ, ZZ]), {
            rig: pZ,
            warmed: yZ,
            wornNow: uZ
          }
        }(QZ, NZ, rZ, gZ),
        hZ = NZ && !uZ;
      (0, RZ.c)("inventory", (ZZ => {
        var fZ;
        let {
          player: QZ
        } = ZZ;
        const aZ = zC(QZ);
        null === (fZ = KZ.current) || void 0 === fZ || fZ.setArmour(aZ), CZ((0, GC.n)(aZ))
      }));
      const nZ = Math.round(sZ * sC.d);
      return (0, IZ.jsx)("div", {
        ref: QZ,
        className: yZ()("InventoryCharacter", {
          InventoryCharacterHidden: !NZ,
          InventoryCharacterLoading: hZ
        }),
        style: {
          height: sZ,
          width: nZ,
          right: `calc(100% + ${GC.j}px)`,
          top: pZ
        },
        "aria-hidden": !0,
        children: hZ && (0, IZ.jsx)(CC.h, {
          outfit: zZ
        })
      })
    }

    function zC(ZZ) {
      var fZ;
      return null !== (fZ = function(ZZ) {
        const fZ = pC.armour;
        return null === fZ ? null : Uint32Array.from(yI.b, (QZ => {
          const aZ = ZZ(`${fZ.material} ${QZ}`);
          return void 0 === aZ ? 0 : aZ | fZ.tier << 16
        }))
      }(vp.d)) && void 0 !== fZ ? fZ : (0, GC.p)(ZZ, vp.d)
    }
    const hC = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      oC = hC || "beside" === By.c.inventory_character_v1;
    const nC = (0, GZ.memo)((function(ZZ) {
      var fZ;
      let {
        show: QZ,
        onOpen: aZ,
        onClose: sZ,
        variation: pZ
      } = ZZ;
      const rZ = (0, GZ.useRef)(null),
        gZ = (0, GZ.useRef)(null),
        CZ = function(ZZ) {
          const [fZ, QZ] = (0, GZ.useState)(!0), [aZ, sZ] = (0, GZ.useState)(!1), pZ = (0, GZ.useRef)(null), yZ = (0, GZ.useRef)(null), rZ = (0, nZ.i)("_shield"), NZ = (0, GZ.useRef)(null), gZ = (0, nZ.i)("_health"), IZ = (0, GZ.useRef)(null);

          function CZ(ZZ) {
            const fZ = Date.now() + ZZ;
            fZ < yZ.current || (QZ(!1), clearTimeout(pZ.current), yZ.current = fZ, pZ.current = setTimeout((() => {
              QZ(!0)
            }), ZZ))
          }
          return (0, GZ.useEffect)((() => {
            CZ(wN);
            const ZZ = lN.c.subscribe("requestingPlayVideoAd", (() => {
              CZ(wN)
            }));
            return () => {
              clearTimeout(pZ.current), lN.c.unsubscribe(ZZ)
            }
          }), []), (0, GZ.useEffect)((() => {
            (NZ.current > rZ || IZ.current > gZ) && CZ(6e4), NZ.current = rZ, IZ.current = gZ
          }), [rZ, gZ]), (0, GZ.useEffect)((() => {
            let fZ = null;
            return ZZ ? fZ = setTimeout((() => {
              sZ(!0)
            }), 250) : sZ(!1), () => {
              clearTimeout(fZ)
            }
          }), [ZZ]), fZ && aZ
        }(QZ);
      (0, NZ.k)(ON.d, null);
      const KZ = (0, ON.h)(),
        uZ = KZ.some((ZZ => ZZ.panel)),
        {
          userContext: zZ
        } = (0, Rs.d)(),
        hZ = (0, RZ.f)("inventory", (ZZ => {
          const fZ = ZZ.chest;
          return null !== fZ && (fI(fZ.numSlots) || GI(fZ, zZ.whamm))
        })),
        JZ = (0, BI.b)(QZ),
        cZ = (0, RN.d)(QZ && JZ),
        bZ = (0, BI.b)(QZ);
      (0, GZ.useEffect)((() => {
        QZ && (hC || (0, By.k)("inventory_character_v1"))
      }), [QZ]);
      const [AZ, WZ] = (0, GZ.useState)([]), SZ = (0, GZ.useCallback)((ZZ => {
        WZ((fZ => fZ.filter((fZ => fZ.id !== ZZ))))
      }), []), LZ = (0, GZ.useRef)(null), eZ = (0, GZ.useRef)(0), MZ = (0, GZ.useCallback)((() => {
        LZ.current && (eZ.current = LZ.current.scrollTop), sZ()
      }), [sZ]), XZ = (0, YZ.j)(), dZ = (0, nZ.i)("inventoryItemsMoveable") && !XZ, EZ = (0, nZ.i)("canCraft"), {
        clientEscMenuOptions: tZ
      } = (0, oZ.p)(["clientEscMenuOptions"]), iZ = (0, GZ.useRef)(null);
      iZ.current || (iZ.current = new FI(vZ.gameBridge.latest("inventory").player));
      const HZ = iZ.current,
        {
          draggedDomRef: PZ,
          draggedInfoRef: UZ,
          specialItemRef: kZ,
          hoverInfoDomRef: VZ,
          longHoldSplitInfoRef: DZ,
          currHoveredIdx: FZ,
          currHoveredDisplayInfo: TZ,
          displayDraggedItemName: xZ,
          forceRerenderIfVisible: wZ,
          removeDraggedInfoRef: jZ,
          checkDraggedItemConsistencyWithInven: BZ,
          refreshDraggedAttributes: Zf,
          swapSlots: ff,
          getPointerDownForIdx: Qf,
          getPointerUpForIdx: af,
          getSetHovering: sf,
          setCurrHoveredDisplayInfo: Gf,
          moveFollowerTo: yf
        } = OI({
          show: QZ,
          close: MZ,
          canCraft: EZ,
          variation: pZ,
          inventoryItemsMoveable: dZ,
          setCraftFlyAnims: WZ
        });
      (0, GZ.useEffect)((() => {
        const ZZ = !QZ && null !== vZ.gameBridge.latest("inventory").chest;
        if (ZZ && vZ.gameBridge.send("closeChest", null), QZ || (HZ.clearMarks(), sf(null)(!1)), ZZ) {
          mN.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [QZ]), (0, RZ.c)("chestToggled", (ZZ => {
        if (ZZ ? aZ() : QZ && MZ(), ZZ) {
          mN.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Nf = (0, qZ.k)(),
        gf = (0, GZ.useRef)(!1);
      (0, RZ.c)("inventory", (ZZ => {
        let {
          player: fZ
        } = ZZ;
        const aZ = (0, YZ.c)();
        var sZ, GZ, pZ;
        (aZ && !gf.current && HZ.clearMarks(), HZ.update(fZ, !QZ && Nf.shown && !aZ && !gf.current), gf.current = aZ, kZ.current) && (kZ.current = (GZ = kZ.current, pZ = null !== (sZ = fZ[kZ.current.idx]) && void 0 !== sZ ? sZ : null, bI(GZ, pZ) ? (GZ.attributes = pZ.attributes, null !== pZ.amount && GZ.amount > pZ.amount && (GZ.amount = pZ.amount), GZ) : null));
        Zf(), null !== FZ && sf(FZ)(!0), wZ()
      })), (0, GZ.useEffect)((() => (vZ.gameBridge.send("setInventoryOpen", QZ), () => {
        vZ.gameBridge.send("setInventoryOpen", !1)
      })), [QZ]);
      const If = (ZZ, fZ) => {
        if (XZ) return;
        if (ZZ === mZ) return void(ZZ => {
          const fZ = kZ.current;
          if (!fZ || null === (0, lZ.l)(vZ.gameBridge.latest("inventory"), fZ.idx)) return;
          const QZ = ZZ ? Math.max(fZ.amount, 1) : 1,
            aZ = fZ.amount - QZ;
          if (!vZ.gameBridge.send("removeInventoryItem", {
              slot: fZ.idx,
              amount: QZ,
              drop: !0
            })) return;
          const sZ = kZ.current;
          sZ && (sZ.amount = Math.min(sZ.amount, aZ), sZ.amount <= 0 && (kZ.current = null)), wZ()
        })(fZ);
        const QZ = vZ.gameBridge.latest("inventory");
        if (null !== ZZ && !dZ && (0, lZ.m)(QZ, ZZ)) return;
        const aZ = null === ZZ ? null : (0, lZ.l)(QZ, ZZ);
        if (null !== aZ) {
          var sZ, GZ, pZ;
          const QZ = fZ && null !== (sZ = aZ.amount) && void 0 !== sZ ? sZ : 1;
          vZ.gameBridge.send("removeInventoryItem", {
            slot: ZZ,
            amount: QZ,
            drop: !0
          }), ZZ === (null === (GZ = UZ.current) || void 0 === GZ ? void 0 : GZ.idx) && (UZ.current.amount -= QZ, UZ.current.amount <= 0 && jZ(), wZ()), ZZ === (null === (pZ = kZ.current) || void 0 === pZ ? void 0 : pZ.idx) && (kZ.current = null, wZ())
        }
      };
      (0, RZ.c)("inventoryDropRequested", (ZZ => {
        QZ && FZ !== mZ && If(FZ, ZZ)
      }));
      const Cf = (ZZ, fZ) => {
        if (!dZ) return;
        let QZ = fZ;
        if (fZ === mZ) {
          if (!kZ.current) return;
          QZ = kZ.current.idx
        }
        const aZ = ff(ZZ, QZ);
        if (aZ && UZ.current && (UZ.current.idx === QZ ? UZ.current.idx = ZZ : UZ.current.idx === ZZ && (UZ.current.idx = QZ)), aZ && fZ === mZ) {
          const ZZ = (0, lZ.l)(vZ.gameBridge.latest("inventory"), QZ);
          kZ.current = ZZ ? {
            idx: QZ,
            name: ZZ.name,
            attributes: ZZ.attributes,
            amount: (0, lZ.c)(ZZ)
          } : null
        }
        wZ()
      };
      (0, RZ.c)("numberKeyPressed", (ZZ => {
        null !== FZ && QZ && Cf(ZZ - 1, FZ)
      })), (0, GZ.useEffect)((() => {
        QZ || (kZ.current = null, jZ(), Gf(null))
      }), [QZ, jZ, Gf, kZ]), (0, GZ.useEffect)((() => {
        XZ && (kZ.current = null, jZ())
      }), [XZ, jZ, kZ]);
      const Kf = kZ.current;
      (0, GZ.useEffect)((() => {
        FZ === mZ && sf(mZ)(!0)
      }), [Kf, FZ, sf]);
      const vf = () => {
        BZ(), Zf(), wZ()
      };
      (0, RZ.c)("chestRefreshed", vf), (0, RZ.c)("inventorySynced", vf);
      const [uf, qf] = (0, GZ.useState)(new Map), zf = null !== (fZ = uf.get(pZ)) && void 0 !== fZ ? fZ : null, hf = (ZZ, fZ) => {
        qf((QZ => {
          const aZ = QZ.get(ZZ);
          return aZ && aZ.name === fZ.name && aZ.GI === fZ.GI ? QZ : new Map(QZ).set(ZZ, fZ)
        }))
      };
      (0, NZ.i)("craftingRecipesEdited", (() => {
        wZ()
      })), (0, NZ.i)(cg.b, (ZZ => {
        let {
          variation: fZ,
          itemName: QZ
        } = ZZ;
        hf(fZ, {
          name: QZ,
          GI: 0
        })
      }));
      const [of, nf] = (0, GZ.useState)(null), [Jf, bf] = (0, GZ.useState)(null);
      (0, RZ.c)("enchantingTableOpened", (ZZ => {
        let {
          position: fZ,
          blockName: QZ
        } = ZZ;
        nf(fZ), bf(QZ)
      }));
      const [Af, Wf] = (0, GZ.useState)(""), [Sf, Lf] = (0, GZ.useState)(null);
      (0, GZ.useEffect)((() => {
        QZ && LZ.current && (LZ.current.scrollTop = eZ.current)
      }), [QZ]);
      return jI({
        show: QZ,
        itemsMoveable: dZ,
        draggedInfoRef: UZ,
        specialItemRef: kZ
      }), RI({
        show: QZ,
        close: MZ,
        draggedInfoRef: UZ,
        specialItemRef: kZ,
        getPointerDownForIdx: Qf,
        getPointerUpForIdx: af,
        getSetHovering: sf,
        moveFollowerTo: yf,
        removeDraggedInfoRef: jZ,
        dropFromIdx: If,
        swapWithHotbar: Cf
      }), (0, GZ.useEffect)((() => {
        Pf({
          draggedInfo: UZ.current,
          specialItemInfo: kZ.current,
          setHovered: sf,
          pointerDown: Qf,
          pointerUp: af,
          variation: EZ ? pZ : void 0,
          craftFlyAnims: AZ
        })
      })), (0, GZ.useEffect)((() => Uf), []), (0, IZ.jsxs)(Xs.e, {
        show: QZ,
        style: {
          touchAction: QZ ? "none" : void 0
        },
        children: [UZ.current && (0, IZ.jsx)(jN, {
          draggedInfo: UZ.current,
          toAddRef: PZ
        }), UZ.current && xZ && (0, IZ.jsx)(BN, {
          className: "DraggedInvenItemName",
          displayInfo: YI(UZ.current),
          domRef: null
        }), !UZ.current && TZ && (0, IZ.jsx)(BN, {
          displayInfo: TZ,
          domRef: VZ
        }), DZ.current && UZ.current && (0, IZ.jsx)(Zg, {
          info: DZ.current,
          draggedInfo: UZ.current
        }), AZ.map((ZZ => (0, IZ.jsx)(rf, {
          anim: ZZ,
          onComplete: SZ
        }, ZZ.id))), (0, IZ.jsx)(As.e, {
          show: QZ,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: MZ,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Qf(-1),
          pointerUp: af(-1),
          doGameplayStartStopOnShow: !0
        }), JZ && (0, IZ.jsxs)("div", {
          ref: cZ,
          className: "EntireInventoryWrapper",
          children: [(0, IZ.jsx)("div", {
            ref: rZ,
            className: "InventoryAdOuter",
            children: (0, QG.i)() && (0, IZ.jsx)(Ls.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: rZ
              },
              verticalAlign: "start",
              showing: QZ && CZ,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, IZ.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, IZ.jsxs)("div", {
              className: yZ()("Inventory", {
                WithGameButtons: KZ.length > 0,
                WithPanelButtons: uZ,
                WideChestOpen: hZ
              }),
              children: [(0, IZ.jsx)("div", {
                className: "InventoryFiller"
              }), (0, IZ.jsx)(TN, {
                show: QZ,
                buttons: KZ
              }), (0, IZ.jsxs)("div", {
                className: "InvenBody",
                children: [(0, IZ.jsx)(pI, {
                  variation: pZ,
                  canCraft: EZ,
                  show: QZ,
                  creativeMounted: bZ,
                  specialItemRef: kZ,
                  draggedInfo: UZ.current,
                  getSetHovering: sf,
                  getPointerDownForIdx: Qf,
                  getPointerUpForIdx: af,
                  enchantingTablePosition: of,
                  enchantingTableBlockName: Jf,
                  selectedCraftable: zf,
                  dispatchSelectedCraftable: ZZ => {
                    hf(pZ, ZZ)
                  },
                  creativeScrollDiv: LZ,
                  creativeSearchVal: Af,
                  setCreativeSearchVal: Wf,
                  creativeCategory: Sf,
                  setCreativeCategory: Lf,
                  onCraft: function(ZZ, fZ) {
                    let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (BZ(), (ZZ || QZ.length > 0) && WZ((fZ => {
                        const aZ = [...fZ],
                          sZ = fZ.filter((ZZ => "ingredient" === ZZ.kind)).length;
                        for (const ZZ of QZ.slice(0, Math.max(0, 24 - sZ))) aZ.push({
                          id: pf(),
                          ...ZZ,
                          to: ZZ.to
                        });
                        return ZZ && aZ.push({
                          id: pf(),
                          ...ZZ,
                          to: (0, lZ.d)(ZZ.jN)
                        }), aZ
                      })), null !== fZ && dZ) {
                      var aZ;
                      const ZZ = vZ.gameBridge.latest("inventory");
                      (0, OZ.vb)(null === (aZ = (0, lZ.l)(ZZ, fZ)) || void 0 === aZ ? void 0 : aZ.name) ? Qf(fZ)({
                        button: 0,
                        shiftKey: !0
                      }): ff(fZ, ZZ.selectedSlot)
                    }
                  }
                }), (0, IZ.jsx)(KI, {
                  draggedInfo: UZ.current,
                  specialItemInfo: kZ.current,
                  craftFlyAnims: AZ,
                  getSetHovering: sf,
                  getPointerDownForIdx: Qf,
                  getPointerUpForIdx: af,
                  variation: pZ,
                  canCraft: EZ,
                  isNewSlot: ZZ => tZ.showNewItemIndicator && HZ.isNew(ZZ)
                })]
              }), oC && (0, IZ.jsx)(qC, {
                show: QZ && !XZ
              })]
            }), (0, IZ.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, IZ.jsx)("div", {
                ref: gZ,
                className: "InventoryAd",
                children: (0, IZ.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var JC = QZ(1888);
    const cC = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        onOpen: QZ,
        onClose: aZ
      } = ZZ;
      const sZ = (0, GZ.useRef)(0),
        pZ = () => (0, JC.i)() && !(0, JC.o)() && sZ.current <= 2;
      fZ = pZ() && fZ;
      const yZ = () => {
        sZ.current++, aZ()
      };
      (0, NZ.i)("ctrlCrouchWithoutFullscreen", (() => {
        pZ() && QZ()
      })), (0, NZ.i)("displaymodeFullscreenChange", (ZZ => {
        fZ && ZZ && yZ()
      }));
      const rZ = "crazygames" === Us.siteUsed;
      return (0, IZ.jsx)(As.e, {
        close: yZ,
        escDoesExit: !0,
        show: fZ,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, IZ.jsxs)(Ss.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, IZ.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), rZ && (0, IZ.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, IZ.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, IZ.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!rZ && (0, IZ.jsx)(es.k, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, JC.x)(), yZ()
              },
              children: (0, IZ.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, IZ.jsx)(es.M, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                yZ()
              },
              children: (0, IZ.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var bC = QZ(6027),
      AC = QZ(6045),
      WC = QZ(5837),
      SC = QZ(5987),
      LC = QZ(7006),
      eC = QZ(7009);

    function MC(ZZ, fZ) {
      return (0, SC.i)(!0, ZZ, fZ) ? () => {
        !async function(ZZ) {
          await WC.e.refresh();
          const {
            data: fZ,
            failed: QZ
          } = WC.e.getState();
          if (null === fZ || QZ) return;
          const aZ = WC.e.getExclusion(ZZ);
          if ("blocked" === aZ) return;
          const sZ = null === aZ;
          ia.NotificationProvider.showCustomPopup({
            body: fZ => {
              const QZ = QZ => ({
                text: LC.j[QZ].text,
                onClick: () => {
                  fZ(), (0, eC.g)(QZ, ZZ, null)
                }
              });
              return (0, IZ.jsx)(my.i, {
                title: sZ ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: ZZ
                  }
                },
                secondary: sZ ? QZ("ignore") : void 0,
                confirm: QZ("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: fZ
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(ZZ)
      } : null
    }
    QZ(6034);
    const XC = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        onOpen: QZ,
        onClose: aZ
      } = ZZ;
      const [sZ, pZ] = (0, GZ.useState)(""), [yZ, rZ] = (0, GZ.useState)(""), [gZ, CZ] = (0, GZ.useState)(null), [KZ, uZ] = (0, GZ.useState)(null), qZ = (0, RZ.i)("hiddenPlayerNames"), zZ = {
        kind: "worldCodeLine",
        onSubmit: (ZZ, fZ) => {
          aZ(), vZ.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: KZ,
            policy: ZZ,
            details: fZ
          })
        }
      }, hZ = {
        kind: "player",
        shownPlayerName: (0, Or.h)(sZ, qZ),
        onSubmit: (ZZ, fZ) => {
          aZ(), (0, AC.e)({
            playerId: yZ,
            playerName: sZ,
            chatMsgId: KZ,
            policyId: ZZ,
            details: fZ,
            onAccepted: MC(sZ, qZ)
          })
        }
      };
      return (0, NZ.i)("OpenReportMenu", (ZZ => {
        let {
          playerEId: fZ,
          playerName: aZ,
          hg: sZ,
          serverChatMsgId: GZ
        } = ZZ;
        rZ(fZ), pZ(aZ), CZ(sZ), uZ(GZ), QZ()
      })), (0, IZ.jsx)(As.e, {
        show: fZ,
        close: aZ,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, IZ.jsx)(Ss.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: fZ && (0, IZ.jsx)(bC.c, {
            reported: null === yZ ? zZ : hZ,
            chatMessage: gZ,
            inGame: !0,
            onCancel: aZ
          })
        })
      })
    }));
    var dC = QZ(6065),
      EC = QZ(42537),
      tC = QZ(5822),
      iC = QZ(6032);
    const HC = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      PC = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ;
        let {
          show: aZ,
          onOpen: sZ,
          onClose: pZ
        } = ZZ;
        const {
          t: yZ
        } = (0, cZ.J)(), [rZ, gZ] = (0, GZ.useState)(null), [CZ, KZ] = (0, GZ.useState)(0), [uZ, qZ] = (0, GZ.useState)(null);
        (0, NZ.i)("OpenDiscordReportBox", (ZZ => {
          let {
            playerId: fZ,
            policyId: QZ
          } = ZZ;
          vZ.gameBridge.send("requestDiscordReportKey", fZ), qZ((0, dC.d)(QZ)), gZ(null), KZ(0), sZ()
        })), (0, NZ.i)("setDiscordReportKey", gZ);
        const zZ = aZ && null === rZ;
        (0, GZ.useEffect)((() => {
          if (!zZ) return;
          const ZZ = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), gZ({
              Ia: null,
              Ca: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(ZZ)
          }
        }), [zZ]);
        const hZ = null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.Ia) && void 0 !== fZ ? fZ : null,
          oZ = null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.Ca) && void 0 !== QZ ? QZ : null;
        return (0, IZ.jsx)(As.e, {
          show: aZ,
          close: pZ,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, IZ.jsx)(Ss.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, IZ.jsxs)(my.i, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === oZ ? "report:discordReportDescription" : void 0,
              confirm: null === oZ ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(EC.c, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === oZ ? "general:cancel" : "general:ok",
                onClick: pZ
              },
              padStartsOn: "cancel",
              children: [null !== oZ && (0, IZ.jsx)(iC.c, {
                children: yZ(HC[oZ])
              }), null === oZ && (0, IZ.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, IZ.jsx)(Ss.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== hZ && void 0 !== hZ ? hZ : yZ("report:loadingReportKey")
                }), (0, IZ.jsx)(es.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, tC.h)(hZ).then((() => {
                      KZ(Date.now())
                    }), (ZZ => {
                      console.error("Failed to copy report key:", ZZ)
                    }))
                  },
                  disabled: Date.now() - CZ < 1e3 || !hZ,
                  children: Date.now() - CZ < 1e3 ? yZ("general:copied") : yZ("general:copy")
                })]
              }), null === oZ && null !== uZ && (0, IZ.jsx)(iC.c, {
                children: yZ(uZ.translationKey, uZ.params)
              })]
            })
          })
        })
      })),
      UC = {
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
      kC = (0, GZ.memo)((function(ZZ) {
        let {
          show: fZ,
          onOpen: QZ,
          onClose: aZ
        } = ZZ;
        const [sZ, pZ] = (0, GZ.useState)(null), yZ = (0, GZ.useRef)(0), rZ = (0, GZ.useRef)(null), {
          t: gZ
        } = (0, cZ.J)();
        (0, NZ.i)("EditCustomLobbyBlock", (ZZ => {
          let {
            pos: fZ
          } = ZZ;
          pZ(fZ), null !== fZ && QZ(), rZ.current.scrollTo(0, yZ.current)
        }));
        const CZ = ZZ => {
          vZ.gameBridge.send("setCustomLobbyBlock", {
            pos: sZ,
            blockName: ZZ
          }), aZ()
        };
        return (0, IZ.jsx)(As.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: aZ,
          escDoesExit: !0,
          show: fZ,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, IZ.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: rZ,
            onScroll: () => {
              yZ.current = rZ.current.scrollTop
            },
            children: (0, IZ.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(UC).map((ZZ => {
                let [fZ, QZ] = ZZ;
                return (0, IZ.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, IZ.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: gZ(fZ)
                  }), (0, IZ.jsx)(Ss.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(QZ).map((ZZ => {
                      let [fZ, {
                        tooltip: QZ,
                        blocks: aZ
                      }] = ZZ;
                      return (0, IZ.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, IZ.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [gZ(fZ), (0, IZ.jsx)(Ur.e, {
                            hoverInfo: gZ(QZ),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, IZ.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: aZ.map((ZZ => (0, IZ.jsx)(VC, {
                            blockName: ZZ,
                            selectBlock: CZ
                          }, ZZ)))
                        })]
                      }, fZ)
                    }))
                  })]
                }, fZ)
              }))
            })
          })
        })
      })),
      VC = (0, GZ.memo)((function(ZZ) {
        var fZ;
        let {
          blockName: QZ,
          selectBlock: aZ
        } = ZZ;
        const sZ = (0, vp.d)(QZ),
          GZ = null !== (fZ = void 0 === sZ ? void 0 : (0, qp.displayNameOf)(sZ)) && void 0 !== fZ ? fZ : QZ,
          pZ = void 0 === sZ ? void 0 : (0, qp.descriptionOf)(sZ);
        return (0, IZ.jsx)(Ur.h, {
          tooltipInner: (0, IZ.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, IZ.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, IZ.jsx)(gZ.c, {
                text: GZ
              })
            }), pZ && (0, IZ.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, IZ.jsx)(gZ.c, {
                text: pZ
              })
            })]
          }),
          children: (0, IZ.jsx)(Ss.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => aZ(QZ),
            children: (0, IZ.jsx)(EZ.d, {
              itemName: QZ,
              amount: 1
            })
          })
        }, QZ)
      }));
    var DC = QZ(3974);

    function YC() {
      const ZZ = (0, RZ.i)("itemInfo");
      return (0, GZ.useMemo)((() => function(ZZ) {
        return {
          getDefaultItemStat(fZ, QZ) {
            var aZ;
            const sZ = ZZ[fZ];
            return "description" === QZ ? null === sZ || void 0 === sZ ? void 0 : sZ.description : null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.displayName) && void 0 !== aZ ? aZ : fZ
          }
        }
      }(ZZ)), [ZZ])
    }
    const OC = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ, aZ, sZ, pZ, rZ, gZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, bZ, AZ, WZ, SZ, LZ, eZ;
        let {
          togglePointerLock: MZ,
          show: XZ,
          onOpen: dZ,
          onClose: tZ
        } = ZZ;
        const {
          t: HZ
        } = (0, cZ.J)(), PZ = YC(), kZ = (0, GZ.useRef)(null), VZ = (0, GZ.useRef)(DC.c.MobHungerLevel.Hungry), DZ = (0, GZ.useRef)(null), YZ = (0, UZ.b)(), OZ = (0, GZ.useRef)(null), FZ = (0, GZ.useRef)(null), TZ = kZ.current;
        (0, GZ.useEffect)((() => {
          if (!XZ) return;
          const ZZ = fC.j.openPet(OZ.current);
          return FZ.current = ZZ, () => {
            ZZ.close(), FZ.current = null
          }
        }), [XZ]), (0, GZ.useEffect)((() => {
          XZ && TZ && FZ.current.show(function(ZZ) {
            var fZ;
            let {
              mobType: QZ,
              mobSettings: aZ
            } = ZZ;
            return {
              mobType: QZ,
              variation: null !== (fZ = aZ.variation) && void 0 !== fZ ? fZ : "default",
              metaInfo: aZ.metaInfo,
              tamed: !(0, If.I)(aZ.ownerDbId)
            }
          }(TZ))
        }), [XZ, TZ]), (0, Ds.h)(XZ), (0, GZ.useEffect)((() => {
          const ZZ = () => {
            var ZZ;
            const fZ = (0, xs.x)(),
              QZ = null === (ZZ = kZ.current) || void 0 === ZZ ? void 0 : ZZ.mobSettings.petInfo.lastFedAt,
              aZ = DC.c.getMobHungerLevel(QZ, fZ);
            if (aZ !== VZ.current && (VZ.current = aZ, YZ()), DZ.current) {
              const ZZ = DC.c.getNextStateAt(QZ, fZ);
              let aZ = Math.floor((ZZ - fZ) / 1e3),
                sZ = "";
              if (aZ > 3600) {
                sZ += Math.floor(aZ / 60 / 60).toString().padStart(2, "0"), sZ += ":", aZ %= 3600
              }
              const GZ = aZ % 60;
              sZ += Math.floor(aZ / 60).toString().padStart(2, "0"), sZ += ":", sZ += GZ.toString().padStart(2, "0"), DZ.current.textContent = sZ
            }
          };
          ZZ();
          const fZ = setInterval(ZZ, 250);
          return () => {
            clearInterval(fZ)
          }
        }), [TZ, YZ]), (0, NZ.i)("showPetUi", (ZZ => {
          let {
            mobType: fZ,
            mobSettings: QZ
          } = ZZ;
          kZ.current = {
            mobType: fZ,
            mobSettings: QZ
          }, XZ || dZ()
        }));
        const RZ = null === (fZ = kZ.current) || void 0 === fZ ? void 0 : fZ.mobSettings.health,
          mZ = null === (QZ = kZ.current) || void 0 === QZ ? void 0 : QZ.mobSettings.maxHealth,
          lZ = DC.c.getFriendshipLevelInfo(null !== (aZ = null === (sZ = kZ.current) || void 0 === sZ ? void 0 : sZ.mobSettings.petInfo.friendshipPoints) && void 0 !== aZ ? aZ : 0);
        return (0, IZ.jsx)(As.e, {
          className: "PetUIOuter",
          close: tZ,
          escDoesExit: !0,
          show: XZ,
          togglePointerLock: MZ,
          forcePointerUnlock: XZ,
          globallyUniqueKey: "PetUI",
          children: (0, IZ.jsx)("div", {
            className: "PetUI",
            children: (0, IZ.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, IZ.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, IZ.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (pZ = null === (rZ = kZ.current) || void 0 === rZ ? void 0 : rZ.mobSettings.name) && void 0 !== pZ ? pZ : "Your Pet"
                }), (0, IZ.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: OZ
                })]
              }), (0, IZ.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, If.I)(null === (gZ = kZ.current) || void 0 === gZ ? void 0 : gZ.mobSettings.petInfo.friendshipPoints) && (0, IZ.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, IZ.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: HZ("mobAiPlugin:friendshipTitle")
                  }), (0, IZ.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: DC.c.getIconsFromFriendshipPoints(null !== (CZ = kZ.current.mobSettings.petInfo.friendshipPoints) && void 0 !== CZ ? CZ : 0).map(((ZZ, fZ) => (0, IZ.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: ZZ,
                        amount: 1
                      })
                    }, fZ)))
                  }), (0, IZ.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, IZ.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, IZ.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${lZ.totalPointsForNextLevel>0?Math.max(lZ.pointsIntoCurrentLevel/lZ.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, IZ.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: DC.c.getFriendshipBarText(lZ)
                      })]
                    })
                  })]
                }), (0, IZ.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, IZ.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: HZ("mobAiPlugin:hungerTitle")
                  }), (0, IZ.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: DC.c.hungerLevelIcons[VZ.current].map(((ZZ, fZ) => (0, IZ.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: ZZ,
                        amount: 1
                      })
                    }, fZ)))
                  }), (0, IZ.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [HZ(DC.c.hungerLevelTranslations[VZ.current].translationKey), VZ.current !== DC.c.MobHungerLevel.Starving && !(0, If.I)(null === (KZ = kZ.current) || void 0 === KZ ? void 0 : KZ.mobSettings.petInfo.lastFedAt) && (0, IZ.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [HZ("mobAiPlugin:nextFeedIn", {
                        state: HZ(DC.c.hungerLevelTranslations[VZ.current + 1].translationKey)
                      }), ":", " ", (0, IZ.jsx)("span", {
                        ref: DZ
                      })]
                    })]
                  })]
                }), (0, IZ.jsx)(Ur.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, IZ.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: HZ("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, IZ.jsxs)("div", {
                    className: yZ()("PetUIQuickStatsItem", {
                      Disabled: (0, If.I)(RZ) || (0, If.I)(mZ)
                    }),
                    children: [(0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, If.I)(RZ) || (0, If.I)(mZ) ? "" : (0, IZ.jsxs)(IZ.Fragment, {
                        children: [Math.ceil(RZ), (0, IZ.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(mZ)]
                        })]
                      })
                    })]
                  })
                }), (0, IZ.jsx)(Ur.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, IZ.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: HZ("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, IZ.jsxs)("div", {
                    className: yZ()("PetUIQuickStatsItem", {
                      Disabled: (0, If.I)(null === (vZ = kZ.current) || void 0 === vZ ? void 0 : vZ.mobSettings.attackDamage) || kZ.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (uZ = kZ.current) || void 0 === uZ ? void 0 : uZ.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, IZ.jsx)(Ur.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, IZ.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: HZ("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, IZ.jsxs)("div", {
                    className: yZ()("PetUIQuickStatsItem", {
                      Disabled: (0, If.I)(null === (qZ = kZ.current) || void 0 === qZ ? void 0 : qZ.mobSettings.secondaryAttackDamage) || kZ.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (zZ = kZ.current) || void 0 === zZ ? void 0 : zZ.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, IZ.jsx)(Ur.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, IZ.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: HZ("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, IZ.jsxs)("div", {
                    className: yZ()("PetUIQuickStatsItem", {
                      Disabled: (0, If.I)(null === (hZ = kZ.current) || void 0 === hZ ? void 0 : hZ.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (oZ = null === (nZ = kZ.current) || void 0 === nZ || null === (JZ = nZ.mobSettings.baseRunningSpeed) || void 0 === JZ ? void 0 : JZ.toFixed(2)) && void 0 !== oZ ? oZ : ""
                    })]
                  })
                }), (0, IZ.jsx)(Ur.h, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, IZ.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: HZ("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, IZ.jsxs)("div", {
                    className: yZ()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (bZ = kZ.current) || void 0 === bZ ? void 0 : bZ.mobSettings.metaInfo)
                    }),
                    children: [(0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, IZ.jsx)(EZ.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, IZ.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (AZ = kZ.current) || void 0 === AZ ? void 0 : AZ.mobSettings.metaInfo) ? (0, IZ.jsx)(iZ.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, If.I)(null === (WZ = kZ.current) || void 0 === WZ ? void 0 : WZ.mobSettings.tameInfo) && (0, IZ.jsxs)(IZ.Fragment, {
                  children: [(0, IZ.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, IZ.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, IZ.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, IZ.jsx)(TC, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: DC.c.feedTextColours[DC.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, IZ.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, IZ.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: kZ.current.mobSettings.petInfo.superlikedFoodKnown ? (0, IZ.jsx)(FC, {
                            food: kZ.current.mobSettings.petInfo.superlikedFood
                          }) : (0, IZ.jsx)(TC, {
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
                    }), (0, IZ.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, IZ.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, IZ.jsx)(TC, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: DC.c.feedTextColours[DC.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, IZ.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (SZ = kZ.current.mobSettings.tameInfo.likedFoods) || void 0 === SZ ? void 0 : SZ.filter((ZZ => !kZ.current.mobSettings.petInfo.superlikedFoodKnown || ZZ !== kZ.current.mobSettings.petInfo.superlikedFood)).map((ZZ => (0, IZ.jsx)(FC, {
                          food: ZZ
                        }, ZZ)))
                      })]
                    }), (0, IZ.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, IZ.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, IZ.jsx)(TC, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: DC.c.feedTextColours[DC.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, IZ.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (LZ = kZ.current.mobSettings.tameInfo.neutralFoods) || void 0 === LZ ? void 0 : LZ.map((ZZ => (0, IZ.jsx)(FC, {
                          food: ZZ
                        }, ZZ)))
                      })]
                    }), (0, IZ.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, IZ.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, IZ.jsx)(TC, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: DC.c.feedTextColours[DC.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, IZ.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (eZ = kZ.current.mobSettings.tameInfo.dislikedFoods) || void 0 === eZ ? void 0 : eZ.map((ZZ => (0, IZ.jsx)(FC, {
                          food: ZZ
                        }, ZZ)))
                      })]
                    })]
                  }), kZ.current.mobSettings.tameInfo.levelUpBonuses && (0, IZ.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: DC.c.MAX_LEVEL + 1
                    }).map(((ZZ, fZ) => {
                      const QZ = fZ;
                      if (0 === QZ) return null;
                      const aZ = kZ.current.mobSettings.tameInfo.levelUpBonuses[QZ],
                        sZ = DC.c.getBonusDisplayInfo(PZ, kZ.current.mobSettings, kZ.current.mobType, aZ);
                      return (0, IZ.jsxs)("div", {
                        className: yZ()("PetUIFeedDropContainer", {
                          Selected: QZ === DC.c.getFriendshipLevelInfo(kZ.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, IZ.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: QZ
                          }).map(((ZZ, fZ) => (0, IZ.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, IZ.jsx)(EZ.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${QZ}-${fZ}`)))
                        }), (0, IZ.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: sZ && (0, IZ.jsx)(TC, {
                            icon: sZ.icon,
                            displayName: sZ.displayName,
                            description: sZ.description
                          })
                        })]
                      }, QZ)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      FC = (0, GZ.memo)((function(ZZ) {
        let {
          food: fZ,
          includeDescription: QZ = !1
        } = ZZ;
        const aZ = YC(),
          sZ = aZ.getDefaultItemStat(fZ, "displayName"),
          GZ = aZ.getDefaultItemStat(fZ, "description");
        return (0, IZ.jsx)(TC, {
          icon: fZ,
          displayName: sZ,
          description: QZ ? GZ : null
        })
      })),
      TC = (0, GZ.memo)((function(ZZ) {
        let {
          icon: fZ,
          displayName: QZ,
          description: aZ,
          tintColor: sZ,
          className: GZ = "PetUIFoodItem"
        } = ZZ;
        return (0, IZ.jsx)(Ur.h, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, IZ.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, IZ.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, IZ.jsx)(gZ.c, {
                text: QZ
              })
            }), aZ && (0, IZ.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, IZ.jsx)(gZ.c, {
                text: aZ
              })
            })]
          }),
          children: (0, IZ.jsx)("div", {
            className: GZ,
            children: (0, IZ.jsx)(EZ.d, {
              itemName: fZ,
              amount: 1,
              tintColor: sZ
            })
          })
        })
      }));
    var RC = QZ(43019);

    function mC(ZZ) {
      return "inventory" === ZZ
    }

    function lC(ZZ) {
      return () => {
        Nf.f.toggleDialog(ZZ)
      }
    }

    function xC() {
      Nf.f.closeDialog()
    }
    const wC = {
        cantCrouchIfNotFullscreen: lC("cantCrouchIfNotFullscreen"),
        makeReport: lC("makeReport"),
        makeDiscordReport: lC("makeDiscordReport"),
        editBook: lC("editBook"),
        editNameTag: lC("editNameTag"),
        inventory: () => {
          if (!vZ.gameBridge.latest("localPlayerAlive")) return void vZ.gameBridge.send("closeChest", null);
          const ZZ = Nf.f.topDialog();
          "inventory" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.menu) && null === ZZ.opt || Nf.f.toggleDialog("inventory")
        },
        writeOnBoard: lC("writeOnBoard"),
        codeEditor: lC("codeEditor"),
        customLobbyBlockEditor: lC("customLobbyBlockEditor"),
        ironChestPasskeyInput: lC("ironChestPasskeyInput"),
        petUi: lC("petUi")
      },
      jC = (0, GZ.memo)((function() {
        var ZZ, fZ;
        const QZ = (0, Nf.u)(),
          aZ = null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.menu) && void 0 !== ZZ ? ZZ : null,
          sZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.opt) && void 0 !== fZ ? fZ : null,
          pZ = (0, RZ.i)("fullInventory"),
          yZ = (0, qZ.k)();
        return (0, GZ.useEffect)((() => yZ.whenShown((() => Nf.f.registerDialogGate((ZZ => ! function(ZZ, fZ) {
          return ZZ && "ironChestPasskeyInput" === fZ
        }(!vZ.gameBridge.latest("localPlayerAlive"), ZZ)))))), [yZ]), (0, NZ.i)("appManagerUpdated|menuStack", (ZZ => {
          const fZ = (0, gf.I)(ZZ);
          null !== fZ && (0, sa.u)(sa.e, {
            keepsMovement: mC(fZ.menu)
          })
        })), (0, GZ.useEffect)((() => {
          null === aZ && (0, sa.r)(sa.e)
        }), [aZ]), (0, RZ.c)("localPlayerAliveSet", (ZZ => {
          ZZ || function() {
            (0, Lf.h)();
            const ZZ = Nf.f.topDialog();
            null !== ZZ && ef.has(ZZ.menu) && Nf.f.closeDialog()
          }()
        })), (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)(hs.g, {
            show: "clientGame" === aZ
          }), (0, IZ.jsx)(cC, {
            show: "cantCrouchIfNotFullscreen" === aZ,
            onOpen: wC.cantCrouchIfNotFullscreen,
            onClose: xC
          }), (0, IZ.jsx)(XC, {
            show: "makeReport" === aZ,
            onOpen: wC.makeReport,
            onClose: xC
          }), (0, IZ.jsx)(PC, {
            show: "makeDiscordReport" === aZ,
            onOpen: wC.makeDiscordReport,
            onClose: xC
          }), (0, IZ.jsx)(YN, {
            show: "editBook" === aZ,
            onOpen: wC.editBook,
            onClose: xC
          }), (0, IZ.jsx)(PN, {
            show: "editNameTag" === aZ,
            onOpen: wC.editNameTag,
            onClose: xC
          }), pZ && (0, IZ.jsx)(nC, {
            show: "inventory" === aZ,
            onOpen: wC.inventory,
            onClose: xC,
            variation: "inventory" === aZ ? sZ : null
          }), (0, IZ.jsx)(uN, {
            show: "inviteLink" === aZ,
            onClose: xC,
            option: "inviteLink" === aZ ? sZ : null
          }), (0, IZ.jsx)(Mr, {
            show: "retentionFeatures" === aZ,
            onClose: xC
          }), (0, IZ.jsx)(HN, {
            show: "writeOnBoard" === aZ,
            onOpen: wC.writeOnBoard,
            onClose: xC
          }), (0, IZ.jsx)(RC.CodeEditor, {
            show: "codeEditor" === aZ,
            onOpen: wC.codeEditor,
            onClose: xC,
            isLobbyCode: !1
          }), (0, IZ.jsx)(kC, {
            show: "customLobbyBlockEditor" === aZ,
            onOpen: wC.customLobbyBlockEditor,
            onClose: xC
          }), (0, IZ.jsx)(Qg, {
            show: "ironChestPasskeyInput" === aZ,
            onOpen: wC.ironChestPasskeyInput,
            onClose: xC
          }), (0, IZ.jsx)(OC, {
            togglePointerLock: !0,
            show: "petUi" === aZ,
            onOpen: wC.petUi,
            onClose: xC
          })]
        })
      }));
    var BC = QZ(39699),
      ZK = QZ(6177);
    var fK = QZ(6211);

    function QK(ZZ, fZ) {
      (0, GZ.useLayoutEffect)((() => {
        let fZ, QZ;
        const aZ = requestAnimationFrame((() => {
          QZ = setTimeout((() => {
            QZ = void 0;
            const aZ = ZZ();
            fZ = "function" === typeof aZ ? aZ : void 0
          }), 0)
        }));
        return () => {
          var ZZ;
          cancelAnimationFrame(aZ), clearTimeout(QZ), null === (ZZ = fZ) || void 0 === ZZ || ZZ()
        }
      }), fZ)
    }

    function aK(ZZ, fZ) {
      const QZ = Math.max(1, Math.round(ZZ));
      return {
        width: Math.max(1, Math.round(QZ * fZ)),
        height: QZ,
        fontSizePx: QZ
      }
    }
    const sK = [5, 5, 5],
      GK = [5, 4, 5],
      pK = [7, 4, 4, 4],
      yK = [6, 3.5, 3.5, 3.5];

    function rK(ZZ) {
      return ZZ.reduce(((ZZ, fZ) => ZZ + fZ), 0)
    }

    function NK(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = ZZ.getContext("2d");
      if (!GZ) return null;
      const pZ = fZ.color,
        yZ = fZ.fontWeight,
        rZ = fZ.fontFamily;
      let NZ = aK(parseFloat(fZ.fontSize) * (window.devicePixelRatio || 1), QZ);
      const gZ = () => {
        ZZ.width = NZ.width, ZZ.height = NZ.height, GZ.fillStyle = pZ, GZ.textAlign = "center", GZ.textBaseline = "middle", GZ.font = `${yZ} ${NZ.fontSizePx}px ${rZ}`, aZ && (GZ.strokeStyle = "black", GZ.lineWidth = NZ.fontSizePx / 6, GZ.lineJoin = "round")
      };
      gZ();
      const IZ = function(ZZ, fZ) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const QZ = new ResizeObserver((ZZ => {
            var QZ, aZ;
            const sZ = ZZ[ZZ.length - 1],
              GZ = null === (QZ = sZ.devicePixelContentBoxSize) || void 0 === QZ || null === (aZ = QZ[0]) || void 0 === aZ ? void 0 : aZ.blockSize,
              pZ = null !== GZ && void 0 !== GZ ? GZ : sZ.contentRect.height * (window.devicePixelRatio || 1);
            pZ > 0 && fZ(pZ)
          })),
          aZ = () => {
            try {
              QZ.observe(ZZ, {
                box: "device-pixel-content-box"
              })
            } catch {
              QZ.observe(ZZ)
            }
          };
        aZ();
        let sZ = null;
        const GZ = () => {
            pZ(), QZ.unobserve(ZZ), aZ()
          },
          pZ = () => {
            var ZZ, fZ;
            null === (ZZ = sZ) || void 0 === ZZ || ZZ.removeEventListener("change", GZ), sZ = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (fZ = sZ) || void 0 === fZ || fZ.addEventListener("change", GZ)
          };
        return pZ(), () => {
          var ZZ;
          QZ.disconnect(), null === (ZZ = sZ) || void 0 === ZZ || ZZ.removeEventListener("change", GZ)
        }
      }(ZZ, (ZZ => {
        const fZ = aK(ZZ, QZ);
        fZ.width === NZ.width && fZ.height === NZ.height && fZ.fontSizePx === NZ.fontSizePx || (NZ = fZ, gZ(), sZ())
      }));
      return {
        ctx: GZ,
        reset: gZ,
        fontSizePx: () => NZ.fontSizePx,
        stop: IZ
      }
    }

    function gK(ZZ) {
      var fZ;
      null === (fZ = ZZ.current) || void 0 === fZ || fZ.call(ZZ), ZZ.current = null
    }
    const IK = (0, GZ.memo)((function(ZZ) {
      let {
        show: fZ,
        asText: QZ,
        outlined: aZ = !1
      } = ZZ;
      const sZ = (0, GZ.useRef)(null),
        pZ = (0, GZ.useRef)(null),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null),
        NZ = (0, GZ.useRef)(null);
      (0, GZ.useEffect)((() => () => {
        gK(NZ)
      }), []);
      const gZ = (0, qZ.k)();
      return (0, GZ.useEffect)((() => gZ.whenShown((() => {
        let ZZ = 0,
          fZ = 0,
          QZ = performance.now(),
          aZ = 0;
        const sZ = (0, fy.fb)((() => {
          var sZ, GZ, pZ;
          ZZ++, fZ++;
          const NZ = performance.now();
          if (NZ - QZ < 1e3) return;
          const gZ = Math.round(ZZ / (NZ - QZ) * 1e3);
          if (yZ.current = gZ, null === (sZ = rZ.current) || void 0 === sZ || sZ.call(rZ, gZ), ZZ = 0, QZ = NZ, gZ >= 55) return void(aZ = 0);
          if (aZ += 1, aZ < 15) return;
          const IZ = null !== (GZ = JZ.j.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== GZ ? GZ : 0,
            [CZ, uZ] = Es.c.get("minChunkAddDist");
          if (function(ZZ, fZ) {
              const QZ = vZ.gameBridge.lookup("DW", null);
              return null !== QZ && (QZ.horizontal > ZZ || QZ.vertical > fZ)
            }(CZ, uZ) && (null !== (pZ = JZ.j.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== pZ ? pZ : 0) + 432e5 < Date.now() && IZ < 3) {
            JZ.j.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            ia.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((ZZ => {
              "notificationTornDown" !== ZZ && (ZZ ? (vZ.gameBridge.send("setChunkAddDistance", {
                horizontal: CZ,
                vertical: uZ
              }), JZ.j.setItem("chunkHorizAddDist", CZ), JZ.j.setItem("chunkVertAddDist", uZ), KZ.l.jI("updatedChunkLoadDist"), JZ.j.setItem("decreaseLoadDistPromptDeniedCount", 0)) : JZ.j.setItem("decreaseLoadDistPromptDeniedCount", IZ + 1))
            }))
          }
        }));
        let GZ = performance.now();
        fZ = 0;
        let pZ = !document.hidden,
          NZ = !1;

        function gZ() {
          const ZZ = performance.now() - GZ,
            QZ = 1e3 * fZ / ZZ;
          pZ && !NZ && ZK.c.setFps(QZ, GZ), fZ = 0, GZ = performance.now()
        }
        let IZ = setInterval(gZ, fK.b);

        function CZ() {
          fZ = 0, GZ = performance.now(), clearInterval(IZ), IZ = setInterval(gZ, fK.b)
        }

        function uZ() {
          const ZZ = pZ;
          pZ = !document.hidden, !ZZ && pZ && CZ()
        }
        document.addEventListener("visibilitychange", uZ);
        const qZ = (0, KZ.p)(ds.v, (ZZ => {
          const fZ = NZ;
          NZ = (0, ds.B)(ZZ), fZ && !NZ && CZ()
        }));
        return () => {
          sZ(), document.removeEventListener("visibilitychange", uZ), qZ(), clearInterval(IZ)
        }
      }))), [gZ]), QK((() => {
        if (QZ) {
          gK(NZ);
          const ZZ = document.createTextNode("");
          pZ.current.appendChild(ZZ);
          const fZ = function(ZZ) {
            return fZ => {
              const QZ = fZ.toString();
              ZZ.data !== QZ && (ZZ.data = QZ)
            }
          }(ZZ);
          return rZ.current = fZ, null !== yZ.current && fZ(yZ.current), () => {
            ZZ.remove(), rZ.current = null
          }
        }
        if (!fZ || rZ.current) return;
        const ZZ = sZ.current,
          GZ = window.getComputedStyle(ZZ.parentElement),
          gZ = NK(ZZ, GZ, 3, aZ, (() => {
            var ZZ;
            null !== yZ.current && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.call(rZ, yZ.current))
          }));
        if (!gZ) return;
        gK(NZ), NZ.current = gZ.stop;
        const {
          ctx: IZ,
          reset: CZ
        } = gZ, KZ = (0, GQ.isWebKit)(), vZ = fZ => {
          KZ ? CZ() : IZ.clearRect(0, 0, ZZ.width, ZZ.height), aZ && IZ.strokeText(fZ.toString(), ZZ.width / 2, ZZ.height / 2), IZ.fillText(fZ.toString(), ZZ.width / 2, ZZ.height / 2)
        };
        KZ || ZZ.addEventListener("contextrestored", (() => {
          CZ(), null !== yZ.current && vZ(yZ.current)
        })), rZ.current = vZ, null !== yZ.current && vZ(yZ.current)
      }), [fZ, QZ, aZ]), (0, IZ.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: fZ ? "flex" : "none"
        },
        children: [(0, IZ.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), QZ && (0, IZ.jsx)("span", {
          className: "FpsText",
          ref: pZ
        }), !QZ && (0, IZ.jsx)("canvas", {
          className: "FpsCanvas",
          ref: sZ,
          width: 48,
          height: 16
        })]
      })
    }));

    function CK(ZZ) {
      return Math.sign(ZZ) * Math.round(100 * Math.abs(ZZ))
    }

    function KK(ZZ) {
      let {
        getCoordinates: fZ,
        showChunkCoords: QZ,
        columns: aZ,
        outlined: sZ
      } = ZZ;
      const pZ = (0, GZ.useRef)(null);
      return QK((() => {
        const ZZ = pZ.current,
          GZ = window.getComputedStyle(ZZ.parentElement);
        let yZ = !0,
          rZ = null;
        const NZ = NK(ZZ, GZ, rK(aZ), sZ, (() => {
          var ZZ;
          yZ = !0, null === (ZZ = rZ) || void 0 === ZZ || ZZ()
        }));
        if (!NZ) return;
        const {
          ctx: gZ,
          reset: IZ
        } = NZ;
        let CZ = 0,
          KZ = 0,
          uZ = 0,
          qZ = 0,
          zZ = 0,
          hZ = 0;
        const oZ = () => {
          yZ = !0
        };
        document.fonts.load(gZ.font).then(oZ, oZ);
        const nZ = () => {
          IZ(), oZ()
        };
        ZZ.addEventListener("contextrestored", nZ);
        const JZ = (0, GQ.isWebKit)();
        let cZ = performance.now();
        const bZ = () => {
          var GZ, pZ, rZ, nZ, bZ, AZ;
          const WZ = performance.now();
          JZ && WZ - cZ >= 1e3 && (cZ = WZ, IZ(), oZ());
          const [SZ, LZ, eZ] = fZ(), MZ = CK(SZ), XZ = CK(LZ), dZ = CK(eZ);
          let EZ = null;
          if (QZ) {
            const ZZ = vZ.gameBridge.lookup("localPos", null);
            EZ = (0, If.P)(ZZ[0], ZZ[1], ZZ[2])
          }
          const tZ = null !== (GZ = null === (pZ = EZ) || void 0 === pZ ? void 0 : pZ[0]) && void 0 !== GZ ? GZ : 0,
            iZ = null !== (rZ = null === (nZ = EZ) || void 0 === nZ ? void 0 : nZ[1]) && void 0 !== rZ ? rZ : 0,
            HZ = null !== (bZ = null === (AZ = EZ) || void 0 === AZ ? void 0 : AZ[2]) && void 0 !== bZ ? bZ : 0;
          if (!yZ && MZ === CZ && XZ === KZ && dZ === uZ && tZ === qZ && iZ === zZ && HZ === hZ) return;
          yZ = !1, CZ = MZ, KZ = XZ, uZ = dZ, qZ = tZ, zZ = iZ, hZ = HZ;
          const PZ = [(MZ / 100).toFixed(2), (XZ / 100).toFixed(2), (dZ / 100).toFixed(2)];
          EZ && PZ.unshift(`${tZ} ${iZ} ${HZ}`), gZ.clearRect(0, 0, ZZ.width, ZZ.height);
          const UZ = ZZ.height / 2;
          let kZ = 0;
          const VZ = NZ.fontSizePx();
          for (let ZZ = 0; ZZ < PZ.length; ZZ++) {
            const fZ = VZ * aZ[ZZ];
            sZ && gZ.strokeText(PZ[ZZ], kZ + fZ / 2, UZ, fZ), gZ.fillText(PZ[ZZ], kZ + fZ / 2, UZ, fZ), kZ += fZ
          }
        };
        rZ = bZ;
        const AZ = (0, fy.mb)(bZ);
        return () => {
          AZ(), NZ.stop(), ZZ.removeEventListener("contextrestored", nZ)
        }
      }), [fZ, QZ, aZ, sZ]), (0, IZ.jsx)("div", {
        className: "CoordinateUI",
        children: (0, IZ.jsx)("canvas", {
          ref: pZ,
          className: "CoordinateCanvas",
          width: 16 * rK(aZ),
          height: 16
        })
      })
    }
    const vK = (0, GZ.memo)((function(ZZ) {
        let {
          outlined: fZ = !1
        } = ZZ;
        const QZ = (0, GZ.useCallback)((() => {
          const ZZ = vZ.gameBridge.lookup("localPos", null);
          return [ZZ[0], ZZ[1], ZZ[2]]
        }), []);
        return (0, IZ.jsx)(KK, {
          getCoordinates: QZ,
          showChunkCoords: !1,
          columns: fZ ? GK : sK,
          outlined: fZ
        })
      })),
      uK = (0, GZ.memo)((function(ZZ) {
        let {
          outlined: fZ = !1
        } = ZZ;
        const QZ = (0, GZ.useCallback)((() => {
          const ZZ = vZ.gameBridge.lookup("localPos", null),
            fZ = fg.h.IC;
          let QZ = ZZ[0] % fZ,
            aZ = ZZ[1] % fZ,
            sZ = ZZ[2] % fZ;
          return QZ < 0 && (QZ += fZ), aZ < 0 && (aZ += fZ), sZ < 0 && (sZ += fZ), [QZ, aZ, sZ]
        }), []);
        return (0, IZ.jsx)(KK, {
          getCoordinates: QZ,
          showChunkCoords: !0,
          columns: fZ ? yK : pK,
          outlined: fZ
        })
      }));
    var qK = QZ(2906),
      zK = QZ(1918);
    const hK = (0, GZ.memo)((function() {
      const ZZ = (0, nZ.d)("maxAuraLevel");
      return 0 === ZZ ? null : (0, IZ.jsx)(oK, {
        maxLevel: ZZ
      })
    }));

    function oK(ZZ) {
      let {
        maxLevel: fZ
      } = ZZ;
      const QZ = (0, nZ.d)("auraPerLevel"),
        aZ = (0, GZ.useRef)(QZ);
      aZ.current = QZ;
      const [sZ, pZ] = (0, GZ.useState)((() => {
        var ZZ;
        return null !== (ZZ = vZ.gameBridge.latest("aura")) && void 0 !== ZZ ? ZZ : void 0
      })), [yZ, rZ] = (0, GZ.useState)((() => pg(sZ, QZ, fZ))), [NZ, gZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0), CZ = (0, GZ.useRef)(null), KZ = (0, GZ.useRef)([]), uZ = (0, GZ.useRef)({
        width: 0,
        level: 0
      }), qZ = (0, GZ.useRef)(null), zZ = (0, GZ.useRef)(null), hZ = (0, GZ.useRef)(!1);

      function oZ() {
        clearTimeout(zZ.current), clearTimeout(qZ.current), zZ.current = null, qZ.current = null, KZ.current = [], uZ.current = {
          width: 0,
          level: 0
        }, hZ.current = !0, pZ(void 0), rZ(0)
      }

      function JZ(ZZ) {
        zZ.current && clearTimeout(zZ.current), zZ.current = setTimeout((() => {
          const QZ = hZ.current ? void 0 : sZ;
          hZ.current = !1;
          const GZ = aZ.current,
            yZ = Gg(ZZ, GZ);
          if (null === yZ) return zZ.current = null, void pZ(ZZ);
          const rZ = Math.floor(QZ / GZ),
            NZ = pg(ZZ, GZ, fZ);
          ZZ > QZ && mN.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), yZ > rZ ? (yZ % 5 === 0 && mN.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), gZ(), KZ.current.push({
            width: 100,
            level: rZ
          })) : yZ < rZ && KZ.current.push({
            width: 0,
            level: rZ
          }), ZZ === QZ && yZ === rZ || KZ.current.push({
            width: NZ,
            level: yZ
          }), pZ(ZZ), bZ()
        }), 50)
      }(0, GZ.useEffect)((() => () => {
        AZ(), clearTimeout(zZ.current), zZ.current = null
      }), []), (0, RZ.c)("aura", (ZZ => {
        null !== ZZ ? JZ(ZZ) : oZ()
      }));
      const cZ = (0, GZ.useRef)(JZ);

      function bZ() {
        if (null !== qZ.current) return;
        if (0 === KZ.current.length) return;
        const {
          width: ZZ,
          level: fZ
        } = KZ.current.shift();
        let QZ;
        if (fZ !== uZ.current.level && fZ > uZ.current.level !== ZZ > uZ.current.width) {
          const aZ = fZ > uZ.current.level;
          QZ = aZ ? ZZ : 100 - ZZ, CZ.current.style.transition = "none", CZ.current.style.width = aZ ? "0%" : "100%", CZ.current.offsetWidth
        } else QZ = Math.abs(ZZ - uZ.current.width);
        const aZ = 100 * QZ / 20;
        CZ.current.style.transition = `width ${aZ}ms linear`, rZ(ZZ), uZ.current = {
          width: ZZ,
          level: fZ
        }, KZ.current.length > 0 && (qZ.current = setTimeout((() => {
          qZ.current = null, bZ()
        }), aZ))
      }

      function AZ() {
        clearTimeout(qZ.current), qZ.current = null, KZ.current = []
      }
      cZ.current = JZ, (0, GZ.useEffect)((() => (0, rp.x)((() => {
        oZ();
        const ZZ = vZ.gameBridge.latest("aura");
        null !== ZZ && cZ.current(ZZ)
      }))), []);
      const WZ = Gg(sZ, QZ),
        LZ = null !== WZ;
      return (0, GZ.useLayoutEffect)((() => {
        if (AZ(), !LZ) return;
        const ZZ = pg(sZ, QZ, fZ);
        uZ.current = {
          width: ZZ,
          level: WZ
        }, rZ(ZZ)
      }), [LZ]), (0, SZ.c)(), LZ ? (0, IZ.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, IZ.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, IZ.jsx)(zK.c, {
            showSignal: NZ,
            particleElement: (0, IZ.jsx)("img", {
              src: (0, eN.h)("glint"),
              alt: ""
            })
          }), (0, IZ.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, eN.h)("glint"),
            alt: "aura"
          }), (0, IZ.jsx)("div", {
            className: "AuraBarLabelText",
            children: WZ
          })]
        }), (0, IZ.jsx)(Ss.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, IZ.jsx)("div", {
            ref: CZ,
            className: "AuraBarBackground",
            style: {
              width: `${yZ}%`
            }
          })
        })]
      }) : null
    }
    var nK = QZ(5795);

    function JK(ZZ) {
      ZZ.timed && (ZZ.endedAnimation = ZZ.timed.animation, ZZ.timed = null)
    }
    const cK = (0, GZ.memo)((function() {
      const ZZ = (0, GZ.useRef)(null),
        fZ = (0, GZ.useRef)(null),
        QZ = (0, GZ.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, NZ.i)("middleScreenBarInitiate", (ZZ => {
        var aZ;
        let {
          duration: sZ,
          aa: GZ,
          horizBarRemOffset: pZ
        } = ZZ;
        const yZ = QZ.current;
        JK(yZ);
        const rZ = fZ.current;
        if (!(sZ >= 0) || !rZ) return;
        null === (aZ = yZ.endedAnimation) || void 0 === aZ || aZ.cancel(), yZ.endedAnimation = null;
        const NZ = rZ.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: sZ,
          fill: "forwards"
        });
        yZ.timed = {
          aa: GZ,
          horizBarRemOffset: pZ,
          animation: NZ
        }
      })), (0, NZ.i)("middleScreenBarRemove", (() => {
        JK(QZ.current)
      })), (0, GZ.useEffect)((() => {
        const aZ = QZ.current;
        let sZ = Number.NaN,
          GZ = Number.NaN,
          pZ = Number.NaN;
        return (0, fy.db)((() => {
          var QZ, yZ, rZ, NZ;
          const gZ = ZZ.current,
            IZ = fZ.current;
          if (!gZ || !IZ) return;
          null !== (QZ = aZ.timed) && void 0 !== QZ && QZ.aa && "finished" === aZ.timed.animation.playState && JK(aZ), null === (yZ = aZ.endedAnimation) || void 0 === yZ || yZ.cancel(), aZ.endedAnimation = null;
          let CZ = aZ.timed ? 1 : 0;
          if (!aZ.timed) {
            const ZZ = vZ.gameBridge.lookup("momentumFrac", null);
            CZ = ZZ > 0 ? 1 : 0, ZZ !== pZ && (pZ = ZZ, IZ.style.transform = `scaleX(${ZZ})`)
          }
          const KZ = null !== (rZ = null === (NZ = aZ.timed) || void 0 === NZ ? void 0 : NZ.horizBarRemOffset) && void 0 !== rZ ? rZ : 0;
          KZ === sZ && CZ === GZ || (sZ = KZ, GZ = CZ, gZ.style.transform = `translateX(calc(-50% + ${KZ}rem)) scaleX(${CZ})`)
        }))
      }), []), (0, IZ.jsx)("div", {
        className: "MiddleScreenBar",
        ref: ZZ,
        children: (0, IZ.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: fZ
        })
      })
    }));
    var bK = QZ(7791),
      AK = QZ(6129);

    function WK() {
      const {
        t: ZZ
      } = (0, cZ.J)(), fZ = (0, NZ.k)("serverUpdating", null), QZ = (0, AK.b)(250, null !== fZ);
      return null === fZ || QZ - fZ > 3e4 ? null : (0, IZ.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, IZ.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: ZZ("updateWaiting:updatingIn", {
            countdown: (0, bK.q)(fZ - QZ)
          })
        }), (0, IZ.jsx)("div", {
          children: ZZ("updateWaiting:bringYouBack")
        })]
      })
    }
    var SK = QZ(43167),
      LK = QZ(2626),
      eK = QZ(2602);
    const MK = [{
        translationKey: "general:interact"
      }],
      XK = (0, GZ.memo)((function() {
        var ZZ;
        const fZ = (0, nZ.d)("crosshairText"),
          {
            interactPrompt: QZ,
            blockText: aZ,
            neededTool: sZ
          } = (0, RZ.i)("crosshairTarget"),
          {
            isTouchScreen: pZ
          } = (0, oZ.p)(["isTouchScreen"]),
          yZ = (0, xZ.w)(),
          rZ = (0, LK.b)("alt-fire");
        (0, GZ.useEffect)((() => {
          vZ.gameBridge.send("setCrosshairInteractPrompt", !pZ || yZ ? "key" : "touch")
        }), [pZ, yZ]);
        const [CZ, KZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
        (0, NZ.i)("customBindingsChanged", KZ);
        const uZ = null !== QZ && (yZ && null !== rZ || !pZ && null !== (0, LN.m)("alt-fire"));
        let qZ = null;
        null !== aZ ? qZ = aZ : null !== fZ && "" !== fZ ? qZ = fZ : null !== sZ && (qZ = [{
          icon: sZ,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const zZ = (0, GZ.useRef)(null),
          hZ = JSON.stringify(uZ ? null !== (ZZ = QZ.label) && void 0 !== ZZ ? ZZ : MK : qZ);
        var JZ;
        return (0, rs.d)(uZ || !!qZ, zZ, hZ), uZ ? (0, IZ.jsxs)("div", {
          ref: zZ,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, IZ.jsx)(eK.b, {
            noaAction: "alt-fire"
          }), (0, IZ.jsx)(gZ.c, {
            text: null !== (JZ = QZ.label) && void 0 !== JZ ? JZ : MK
          })]
        }) : qZ ? (0, IZ.jsx)("div", {
          ref: zZ,
          className: "CrosshairText SmallTextBold",
          children: (0, IZ.jsx)(gZ.c, {
            text: qZ
          })
        }) : null
      }));
    var dK = QZ(5803);
    const EK = (0, GZ.memo)((function() {
      var ZZ;
      const {
        interactPrompt: fZ
      } = (0, RZ.i)("crosshairTarget"), {
        menuStack: QZ
      } = (0, oZ.p)(["menuStack"]), aZ = (0, NZ.k)("aimingOverlay", "none"), sZ = (0, Mf.m)(), GZ = (0, dK.d)();
      return null === fZ || QZ.length > 0 || "sniper" === aZ || sZ || GZ ? null : (0, IZ.jsx)(tK, {
        label: null !== (ZZ = fZ.label) && void 0 !== ZZ ? ZZ : MK
      })
    }));

    function tK(ZZ) {
      let {
        label: fZ
      } = ZZ;
      const QZ = (0, ca.o)(DQ.e.Interact, !1);
      return (0, GZ.useEffect)((() => (KZ.l.jI(vf.w), () => {
        KZ.l.jI(vf.w)
      })), []), (0, IZ.jsx)("div", {
        ref: QZ,
        className: "TouchInteractHit",
        children: (0, IZ.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, IZ.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, IZ.jsx)(iZ.d, {
              name: "hand-back-point-up"
            })
          }), (0, IZ.jsx)(gZ.c, {
            text: fZ
          })]
        })
      })
    }
    var iK = QZ(39701),
      HK = QZ(2341),
      PK = QZ(39711);
    const UK = "ScreenshotMode";
    let kK = [];
    const VK = new Set;

    function DK(ZZ) {
      kK = ZZ;
      for (const fZ of VK) fZ(ZZ)
    }
    const YK = (0, GZ.memo)((function() {
      const {
        screenshotMode: ZZ,
        isTouchScreen: fZ,
        menuStack: QZ
      } = (0, oZ.p)(["screenshotMode", "isTouchScreen", "menuStack"]), aZ = QZ.length > 0, sZ = (0, RZ.i)("localPlayerAlive");
      return (0, GZ.useEffect)((() => {
        !ZZ || !aZ && fZ && sZ || (0, iK.h)()
      }), [ZZ, aZ, fZ, sZ]), (0, GZ.useEffect)((() => iK.h), []), (0, GZ.useEffect)((() => {
        if (ZZ) return document.documentElement.classList.add(UK), (0, YQ.e)(kQ.B.ScreenshotMode, kQ.B.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(UK), (0, YQ.e)(kQ.B.ScreenshotMode, 0, "screenshotMode")
        }
      }), [ZZ]), ZZ ? (0, MQ.createPortal)((0, IZ.jsx)(OK, {}), (0, pr.f)()) : null
    }));

    function OK() {
      const {
        t: ZZ
      } = (0, cZ.J)(), [fZ, QZ] = (0, GZ.useState)(!1), [aZ, sZ] = (0, GZ.useState)(0), [pZ, yZ] = (0, GZ.useState)(null), rZ = function() {
        const [ZZ, fZ] = (0, GZ.useState)(kK);
        return (0, GZ.useEffect)((() => (VK.add(fZ), fZ(kK), () => {
          VK.delete(fZ)
        })), []), ZZ
      }(), NZ = (0, GZ.useRef)(), gZ = (0, GZ.useRef)(!1);
      (0, GZ.useEffect)((() => () => {
        clearTimeout(NZ.current)
      }), []);
      const CZ = ZZ => {
          clearTimeout(NZ.current), yZ(ZZ), ZZ && (NZ.current = setTimeout((() => {
            yZ(null)
          }), 2e3))
        },
        KZ = (fZ, QZ) => {
          switch (fZ) {
            case "saved":
              CZ(ZZ("screenshotMode:saved"));
              break;
            case "denied":
              CZ(ZZ("screenshotMode:denied"));
              break;
            case "needsTap":
              kK.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), CZ(ZZ("screenshotMode:saveWaitingFirst"))) : DK([...kK, QZ])
          }
        },
        vZ = fZ => {
          console.error("Screenshot mode: the photo wasn't saved", fZ), CZ(ZZ(fZ instanceof iK.d ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, IZ.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, IZ.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, IZ.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), aZ > 0 && (0, IZ.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, aZ), (0, IZ.jsx)(Ss.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": ZZ("screenshotMode:back"),
          onClick: iK.h,
          children: (0, IZ.jsx)(iZ.d, {
            name: "arrow-left"
          })
        }), (0, IZ.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": ZZ("screenshotMode:takePhoto"),
          "aria-busy": fZ,
          onClick: () => {
            (async () => {
              if (!fZ) {
                QZ(!0), CZ(null);
                try {
                  const ZZ = await (0, iK.i)();
                  sZ((ZZ => ZZ + 1)), KZ(await (0, PK.f)(ZZ), ZZ)
                } catch (ZZ) {
                  vZ(ZZ)
                } finally {
                  QZ(!1)
                }
              }
            })()
          },
          children: (0, IZ.jsx)(iZ.d, {
            name: "camera-alt"
          })
        }), null !== pZ ? (0, IZ.jsx)(Ss.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: pZ
        }) : rZ.length > 0 && (0, IZ.jsxs)(Ss.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (gZ.current) return;
            gZ.current = !0;
            const [ZZ] = kK;
            DK(kK.slice(1));
            const fZ = fZ => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", fZ), (0, HK.c)(ZZ, ZZ.name), KZ("saved", ZZ)
            };
            (0, PK.i)(ZZ).then((QZ => {
              "needsTap" === QZ ? fZ(QZ) : KZ(QZ, ZZ)
            }), fZ).catch(vZ).finally((() => {
              gZ.current = !1
            }))
          },
          children: [(0, IZ.jsx)(iZ.d, {
            name: "image"
          }), ZZ("screenshotMode:savePhoto"), rZ.length > 1 && ` (${rZ.length})`]
        })]
      })
    }
    var FK = QZ(8351),
      TK = QZ(8413);
    const RK = (0, GZ.forwardRef)((function(ZZ, fZ) {
        let {
          text: QZ,
          className: aZ,
          children: sZ
        } = ZZ;
        return QZ.hasText ? (0, IZ.jsx)("div", {
          ref: fZ,
          className: yZ()("HudTextPanel", aZ, {
            NoBackground: !QZ.showBackground
          }),
          children: null !== sZ && void 0 !== sZ ? sZ : (0, IZ.jsx)(gZ.c, {
            text: QZ.content
          })
        }) : null
      })),
      mK = (0, GZ.memo)((function() {
        const ZZ = (0, nZ.l)("middleTextTop"),
          [fZ, QZ] = (0, GZ.useState)(null),
          aZ = (0, gG.Z)(fZ);
        return ZZ.hasText ? (0, IZ.jsx)("div", {
          className: yZ()("MiddleTextTopContainer", {
            MiddleTextTopBelow: aZ
          }),
          children: (0, IZ.jsx)(RK, {
            ref: QZ,
            className: "MiddleTextTop",
            text: ZZ
          })
        }) : null
      }));
    var lK = QZ(164),
      xK = QZ(7527);
    const wK = (0, GZ.memo)((function() {
      const {
        t: ZZ
      } = (0, cZ.J)(), [fZ, QZ] = (0, GZ.useState)(!1), aZ = (0, GZ.useRef)(!1), sZ = function(ZZ) {
        let {
          gameNameWithVariation: fZ,
          lobbyName: QZ
        } = ZZ;
        if ((0, lK.l)(fZ)) return "customGame";
        if ((0, fN.A)(QZ)) return "lobby";
        return null
      }((0, RZ.i)("connectedGame"));
      if (!sZ || fZ) return null;
      const pZ = xK.d[sZ];
      return (0, IZ.jsx)(Ur.h, {
        tooltipInner: (0, IZ.jsx)("div", {
          children: ZZ(pZ.reportButtonTooltip)
        }),
        children: (0, IZ.jsx)("div", {
          children: (0, IZ.jsx)(es.T, {
            onClick: () => {
              aZ.current || (aZ.current = !0, (0, xK.h)(pZ).then((ZZ => {
                null !== ZZ && void 0 !== ZZ && ZZ.selectedPolicyId && (vZ.gameBridge.send("reportLobbyOrGame", {
                  target: sZ,
                  policy: ZZ.selectedPolicyId,
                  details: ZZ.Fp
                }), QZ(!0))
              })).finally((() => {
                aZ.current = !1
              })))
            }
          })
        })
      })
    }));
    var jK = QZ(39875);
    const BK = (0, GZ.memo)((function(ZZ) {
      let {
        logoFace: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        userContext: aZ,
        isUserContextUpdating: sZ
      } = (0, Rs.d)(), {
        lobbyName: pZ,
        shownLobbyName: yZ
      } = (0, RZ.i)("connectedGame"), rZ = (0, jK.e)(), [NZ, gZ] = (0, GZ.useState)(null);
      return (0, GZ.useEffect)((() => {
        sZ || Yy.c.getFavouriteLobbies(aZ).then((ZZ => {
          console.log("Got favourite lobbies", ZZ), gZ(ZZ)
        }))
      }), [sZ, aZ]), (0, IZ.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, IZ.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: ZZ => {
            ZZ.stopPropagation(), ZZ.preventDefault()
          },
          onClick: () => {
            Nf.f.toggleFromKey(gf.H)
          },
          children: [fZ && (0, IZ.jsx)(Wr.d, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, IZ.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, IZ.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === rZ && (0, IZ.jsx)(Wr.d, {}), rZ]
        }), (0, IZ.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, IZ.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: yZ
        }), (0, fN.A)(pZ) && (0, IZ.jsx)(Ur.h, {
          tooltipInner: (0, IZ.jsx)("div", {
            children: QZ(null !== NZ && NZ.includes(pZ) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, IZ.jsx)("div", {
            children: (0, IZ.jsx)(es.u, {
              isLiked: null !== NZ && NZ.includes(pZ),
              onClick: () => {
                try {
                  if (!NZ) return;
                  NZ.includes(pZ) ? (Yy.c.unfavouriteLobby(aZ, pZ).catch((ZZ => {
                    console.error("Failed to favourite lobby", ZZ)
                  })), gZ(NZ.filter((ZZ => ZZ !== pZ)))) : (Yy.c.favouriteLobby(aZ, pZ).catch((ZZ => {
                    console.error("Failed to favourite lobby", ZZ)
                  })), gZ([...NZ, pZ]))
                } catch (ZZ) {
                  console.error("Failed to like lobby", ZZ)
                }
              },
              isLoading: null === NZ
            })
          })
        }), (0, IZ.jsx)(wK, {})]
      })
    }));
    var Zv = QZ(4886),
      fv = QZ(4562);

    function Qv(ZZ) {
      let {
        hudId: fZ,
        glyph: QZ,
        name: aZ,
        noaAction: sZ,
        analyticsClick: GZ,
        onClick: pZ,
        touchPressOn: rZ = "pointerup",
        cameraKeeper: NZ = !1,
        children: gZ
      } = ZZ;
      const {
        isTouchScreen: CZ
      } = (0, oZ.p)(["isTouchScreen"]);
      return (0, IZ.jsxs)(es.U, {
        className: yZ()("LeftMenuButton", null !== fZ && vf.p[fZ]),
        title: aZ,
        analyticsClick: GZ,
        showPress: !0,
        touchPressOn: rZ,
        cameraKeeper: NZ && CZ,
        focusOnClick: !1,
        onClick: pZ,
        children: [QZ, (0, IZ.jsx)("span", {
          className: "VisuallyHidden",
          children: aZ
        }), gZ && (0, IZ.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: gZ
        }), null !== sZ && !CZ && (0, IZ.jsx)(eK.b, {
          className: "LeftMenuButtonKey",
          noaAction: sZ,
          padHidesKey: !0
        })]
      })
    }
    const av = (0, GZ.memo)((function(ZZ) {
        let {
          showChat: fZ
        } = ZZ;
        const {
          isTouchScreen: QZ
        } = (0, oZ.p)(["isTouchScreen"]), aZ = (0, Nf.p)(), sZ = (0, Xf.b)(), pZ = (0, fv.s)(), {
          t: rZ
        } = (0, cZ.J)(), NZ = (0, iy.s)((0, ga.c)().hudElements, !0).join(), gZ = !QZ || ((0, gf.p)(aZ) || !(0, gf.h)(aZ)) && !sZ, CZ = (0, GZ.useRef)(!1);
        if ((0, GZ.useLayoutEffect)((() => {
            if (QZ && "" !== NZ) return KZ.l.jI(vf.w), () => {
              KZ.l.jI(vf.w)
            }
          }), [QZ, NZ, gZ, fZ]), !gZ) return null;
        const vZ = (0, IZ.jsx)(Qv, {
          hudId: "settings",
          glyph: (0, IZ.jsx)(Wr.d, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: rZ("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Nf.f.toggleFromKey(gf.H)
          }
        });
        return (0, IZ.jsxs)("div", {
          className: yZ()("LeftMenuButtons", {
            WithTitleBar: !QZ
          }),
          "data-holds-camera-keeper": QZ ? "" : void 0,
          onPointerDownCapture: () => {
            CZ.current = (0, WQ.c)()
          },
          children: [QZ && vZ, !QZ && (0, IZ.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [vZ, (0, IZ.jsx)(BK, {
              logoFace: !1
            })]
          }), QZ && fZ && (0, IZ.jsx)(Qv, {
            hudId: "menuChat",
            glyph: (0, IZ.jsx)(iZ.d, {
              name: "comment-dots"
            }),
            name: rZ("general:chat"),
            noaAction: null,
            onClick: () => {
              CZ.current || (0, WQ.o)()
            }
          }), QZ && GQ.featureFlags.useSocialFeatures && (0, IZ.jsx)(Qv, {
            hudId: "social",
            glyph: (0, IZ.jsx)(iZ.d, {
              name: "user-group"
            }),
            name: rZ("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Nf.f.openPage(FZ.s.SOCIAL)
            },
            children: (0, IZ.jsx)(Zv.c, {})
          }), (0, IZ.jsx)(Qv, {
            hudId: "perspective",
            glyph: (0, IZ.jsx)(iZ.d, {
              name: "video"
            }),
            name: rZ("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: ZZ => {
              (0, VQ.g)(kQ.y.Pov, ZZ.nativeEvent)
            }
          }), (0, IZ.jsx)(Qv, {
            hudId: "emotes",
            glyph: (0, IZ.jsx)(iZ.d, {
              name: fv.h.icon
            }),
            name: rZ("general:emotes"),
            noaAction: fv.h.noaAction,
            onClick: fv.h.open
          }), !QZ && pZ.map((ZZ => (0, IZ.jsx)(Qv, {
            hudId: null,
            glyph: (0, IZ.jsx)(iZ.d, {
              name: ZZ.icon
            }),
            name: rZ("general:invite"),
            noaAction: ZZ.noaAction,
            onClick: ZZ.open
          }, ZZ.id)))]
        })
      })),
      sv = (0, GZ.memo)((function() {
        const ZZ = (0, nZ.c)();
        return (0, IZ.jsx)(IZ.Fragment, {
          children: ZZ.map(((ZZ, fZ) => (0, IZ.jsx)(RK, {
            className: "HeaderChip",
            text: ZZ
          }, fZ)))
        })
      }));
    var Gv = QZ(39716);
    const pv = (0, GZ.memo)((function(ZZ) {
      let {
        position: fZ
      } = ZZ;
      return (0, EQ.d)("experimentalNewHud") ? (0, IZ.jsx)(yv, {
        position: fZ
      }) : null
    }));

    function yv(ZZ) {
      let {
        position: fZ
      } = ZZ;
      const {
        clientEscMenuOptions: QZ,
        sessionReplayRecording: aZ,
        isTouchScreen: sZ
      } = (0, oZ.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), GZ = (0, nZ.i)("hideCoordinates"), {
        t: pZ
      } = (0, cZ.J)();
      return (0, Gv.f)(QZ, sZ) !== fZ ? null : (0, IZ.jsxs)("div", {
        className: yZ()("HudInfo", {
          TopLeft: "topLeft" === fZ,
          TopRight: "topRight" === fZ,
          BottomLeft: "bottomLeft" === fZ,
          Hotbar: "hotbar" === fZ,
          Touch: sZ
        }),
        children: [(0, IZ.jsx)("div", {
          className: yZ()("HudInfoSegment", {
            Hidden: !QZ.showFPS
          }),
          children: (0, IZ.jsx)(IK, {
            show: QZ.showFPS,
            asText: aZ,
            outlined: !0
          })
        }), !GZ && QZ.showCoordinates && (0, IZ.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": pZ("hudInfo:worldPosition"),
          children: [(0, IZ.jsx)(iZ.d, {
            name: "globe"
          }), (0, IZ.jsx)(vK, {
            outlined: !0
          })]
        }), !GZ && QZ.showChunkCoordinates && (0, IZ.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": pZ("hudInfo:chunk"),
          children: [(0, IZ.jsx)(iZ.d, {
            name: "grid-2"
          }), (0, IZ.jsx)(uK, {
            outlined: !0
          })]
        }), (0, IZ.jsx)("div", {
          className: "HudInfoChips",
          children: (0, IZ.jsx)(sv, {})
        })]
      })
    }
    const rv = (0, GZ.memo)((function(ZZ) {
      let {
        showChat: fZ
      } = ZZ;
      const {
        isTouchScreen: QZ
      } = (0, oZ.p)(["isTouchScreen"]), aZ = (0, GZ.useRef)(null), sZ = (0, GZ.useRef)(null), pZ = (0, GZ.useRef)(null);
      return (0, GZ.useLayoutEffect)((() => {
        const ZZ = (0, gG.bb)(aZ.current, document.documentElement, gG.j),
          fZ = (0, gG.bb)(sZ.current, pZ.current, "--chat-column-height");
        return () => {
          ZZ(), fZ()
        }
      }), []), (0, IZ.jsxs)(IZ.Fragment, {
        children: [(0, IZ.jsxs)("div", {
          className: gG.q,
          ref: aZ,
          "data-holds-camera-keeper": QZ ? "" : void 0,
          children: [QZ && (0, IZ.jsx)(BK, {
            logoFace: !1
          }), (0, IZ.jsx)(av, {
            showChat: fZ
          })]
        }), (0, IZ.jsx)("div", {
          className: "TopLeftElements",
          ref: sZ,
          "data-holds-camera-keeper": "",
          children: (0, IZ.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: fZ && (0, IZ.jsx)(PQ, {})
          })
        }), (0, IZ.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: pZ,
          children: (0, IZ.jsx)(pv, {
            position: "topLeft"
          })
        })]
      })
    }));
    var Nv = QZ(13416),
      gv = QZ(43189),
      Iv = QZ(10671),
      Cv = QZ(43195),
      Kv = QZ(39784),
      vv = QZ(3988),
      uv = QZ(3455),
      qv = QZ(3495),
      zv = QZ.n(qv);
    const hv = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      ov = "EV_boolean",
      nv = "EV_double",
      Jv = "EV_string",
      cv = "EV_doubleArr",
      bv = "EV_armour",
      Av = "EV_other",
      Wv = "EV_cosmetics",
      Sv = "OEV_boolean",
      Lv = "OEV_int",
      ev = "OEV_double",
      Mv = "OEV_string",
      Xv = "OEV_stringArr",
      dv = "OEV_meshScaling",
      Ev = "IV_int",
      tv = "IV_string",
      iv = "IV_doubleArr",
      Hv = "IV_double",
      Pv = "HV_int",
      Uv = "HV_slots",
      kv = "EnvV_string",
      Vv = "EnvV_double",
      Dv = "EnvV_doubleArr",
      Yv = "EnvV_boolean",
      Ov = {
        type: Jv,
        name: Jv,
        position: cv,
        rotation: cv,
        scale: nv,
        speed: nv,
        jumping: ov,
        crouching: ov,
        cameraPitch: nv,
        armSwinging: ov,
        heldItemName: Jv,
        heldItemEnchantmentTier: Jv,
        pose: Jv,
        followingEId: Jv,
        ridingVehicleEId: Jv,
        leaderboardTop: Jv,
        meshKind: Jv,
        meshOpts: Jv,
        followingOffset: cv,
        shouldMatchFollowingEntityRotation: ov,
        meshOffset: cv,
        baseRenderHeading: nv,
        armour: bv,
        VC: Av,
        playerCustomisations: Wv,
        variation: Jv,
        metaInfo: Jv,
        soundName: Jv,
        volume: nv,
        refDistance: nv,
        maxHearDist: nv,
        rate: nv,
        aiState: Jv,
        meshAttachments: Jv,
        meshParticleSystems: Jv,
        breaking: Jv
      },
      Fv = {
        opacity: ev,
        zIndex: Lv,
        overlayColour: Mv,
        canSee: Sv,
        meshScaling: dv,
        nameTagInfo: Mv,
        multilineTextBox: Mv,
        hasPriorityNametag: Sv,
        ranks: Xv,
        nameColour: Mv,
        _isAlive: Sv,
        _invisibleEffect: Sv,
        _invincible: Sv,
        killfeedColour: Mv,
        hideNameSeed: Lv,
        _glowingEffect: Sv,
        lockHeadToBody: Sv
      },
      Tv = {
        itemName: tv,
        amount: Ev,
        position: iv,
        size: Hv,
        attributes: tv
      },
      Rv = {
        skyBox: kv,
        fogColourOverride: kv,
        fogChunkDistanceOverride: Vv,
        cameraTint: Dv,
        fogOnSkybox: Yv,
        fogBlockDistanceOverride: Vv
      },
      mv = {
        type: "array",
        items: "double"
      },
      lv = {
        type: "array",
        items: "int"
      },
      xv = {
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
      wv = {
        type: "map",
        values: mv
      };

    function jv(ZZ, fZ) {
      return {
        type: "record",
        name: ZZ,
        fields: [{
          name: "x",
          type: fZ
        }]
      }
    }
    const Bv = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jv(Sv, "boolean"), jv(Lv, "int"), jv(ev, "double"), jv(Mv, "string"), jv(Xv, {
              type: "array",
              items: "string"
            }), jv(dv, wv)]
          }]
        }
      },
      Zu = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jv(ov, "boolean"), jv(nv, "double"), jv(Jv, "string"), jv(cv, mv), jv(bv, xv), jv(Av, Bv), jv(Wv, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      fu = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jv(Ev, "int"), jv(tv, "string"), jv(Hv, "double"), jv(iv, mv)]
          }]
        }
      },
      Qu = {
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
      au = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", jv(Pv, "int"), jv(Uv, Qu)]
        }]
      },
      su = {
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
      Gu = {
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
      pu = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jv(kv, "string"), jv(Vv, "double"), jv(Dv, mv), jv(Yv, "boolean")]
          }]
        }
      },
      yu = [{
        name: "DC",
        type: "record",
        fields: [{
          name: "pos",
          type: lv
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
          type: lv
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
      ru = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Xf",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "tf",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Hf",
              type: ["null", "string", mv],
              default: null
            }, {
              name: "Pf",
              type: ["null", "double"],
              default: null
            }, {
              name: "Uf",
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
          name: "pG",
          type: "string"
        }, {
          name: "yG",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "rG",
          type: "double"
        }, {
          name: "NG",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "yQ",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: mv
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "vZ",
          type: "string"
        }, {
          name: "Na",
          type: ["null", "double"],
          default: null
        }, {
          name: "ga",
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
          name: "lQ",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "xQ",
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
      Nu = [{
        name: "position",
        type: mv
      }, {
        name: "direction",
        type: mv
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

    function gu() {
      const ZZ = [{
        name: "entities",
        type: {
          type: "map",
          values: Zu
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: fu
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Nu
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
              items: au
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", su],
        default: null
      }];
      return ZZ.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "vZ",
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
      }), ZZ.push({
        name: "uiElements",
        type: Gu
      }, {
        name: "environment",
        type: pu
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: yu
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: ru
        }
      }), ZZ
    }
    const Iu = {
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
                name: "oC",
                type: "int"
              }, {
                name: "position",
                type: mv
              }, {
                name: "direction",
                type: mv
              }, {
                name: "easing",
                type: mv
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
    let Cu;

    function Ku(ZZ) {
      if (9 === ZZ) return Cu ??= (fZ = [{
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
            name: "YC",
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
              type: lv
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
            fields: gu()
          }
        }
      }, Iu], zv().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: fZ
      }, {
        pC: Object.create(null)
      })), Cu;
      var fZ
    }
    var vu = QZ(43203);
    let uu, qu, zu, hu;
    const ou = 12;
    var nu, Ju;
    const cu = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, !1, 3, null, 4, 127, 128, 16, 512, 15, 2, 1023, 31, 18, 32, 5, 24, 10, 19, 64, 65535, 60, 153, !0, 154, 155, 150, "_", 9, 11, 1e3, "s=", "=", ";", "/"];

    function bu(ZZ) {
      return typeof Lq !== cu[5] && Lq ? (new Lq).decode(new eq(ZZ)) : typeof Mq !== cu[5] && Mq ? Mq.from(ZZ).toString("utf-8") : Eq(ZZ)
    }

    function Au() {}

    function Wu() {
      Wu = function() {}
    }
    var Su, Lu;
    Wu(nu = {}, Ju = ["m+Q]2C77}w", 'V+U`gnfx@M&4DxKYyQ"Xe,bK7~o{qT(&gR/*S', '*~iO*~G^u^xw06&j<AjqKZPB$rz_g2@T"Q@k', "yj{zPGOK=E", '.NTOS_KI1gU"Ts)^}mYf>C#2L{ac||kW)NVEYZ1f9{7Fi&W<.~0uzA9Vs|', "fG7!|_EcR9oXq0jyo+Jq(=:rbB+_c&fTgyLY9+wd", "WEVq~?.fFr<pd0Cxq)`qzp:Woj>t4d", "kRDR$]P2*iok;NE[CEGRH", "dS3sF2>GD>i5jH8/rIc{:AtWI@?`7t,GPld", "N].f:0jGG~2_,7oh#6v*W", '(6"kZ(MB(MjcH9MPN<Wf`zt7:{5{=9nTz;', "?<U`}(5/@i0", '$+QOd=i/L>0si|TxJDELX4TB$9Vt[s"T^M(X1VlGTp@Cs6QF"m[cB', "Vx~Y?0Kyfw3Vab<hTlf*t+a^o%rc.t3[{N+&Ez;", "!jxW=1WW,86>,&|", '!+7Otms2qBDz/&!?O[/q:#R/u~mS_&8Tqt"{(n44=MGSgeW/6An`6cDye9+', ",6BuQ9J4t~U7k7$/1AIF,?KQM8A_:HP^!1ZF<eDI2#c|R>i", "584_JZQI;Mhz4CCnv|{OlG2aPpR.2d", ")8_[Xen/o8Nq4dG/.D`AyGC/Ym<po.Vyi|.[D,jPj@.{(d", "gMRc{{3/i8(k:N", "NtZf$I4Pu~FjkboY@A]XyQAG~$:.yN=yK>aRrn~u6r&&o=Iy6+Q!lGvdx%", "H#{FQ4FGr^", ')~be>CtKZB.C!7_n7AF`,3x2K$wq/2Xr"A<qw(;', "#Y[cI00#&8ega", "O]It1T;", 'QQR&Yu_qVMTj&["/fs;LDVOua#TN06JGZ1a', "}XTfTyF=F#T", 'ZF~fR`0G9g6,FdY<7QnuVzvII{S5(d%^)6A{51bpCBR309A&";', "wRnFU_l2D>&&2pfFm%jA()1f0X8`<N_xj|<sj_Ex;|em9(gnCq@RDQS=q", "#<qFP~g=]%f~WknTaG;~65D/Y8jjOkp7>EnzuTF.8E{`$9cnjiLt", "p+UtQzcMl>@!l%*DEs4E(mOX:%@`fNu&eTjqP,>#1gi4][&Y],IFTy;", "c</WJ19W%#V9G[A+XQ!_J*P.H9&&~T%wY|5R&L>ZMjr47tq^Oa", "PhP&}_;", 'z+keXK5+"~_]{6fre~Wtf7j^QM(enx2?', "sE)s$+ir[w74Q3<G38d", "F];qDctXq", 'Q6(["4,Q?BR.UGXn#8qEoMS^h%;L&[RhCj6qL]tpywr.zpJY282Ey2;', '[l"!|n)Bq$8sJ7][x8]AGcW7c8,Y,(JG[R~zQ6#PV{c!+%JhLw3~geCqS^', 'iypAS_1a($=gH)"j0NHq)eNx^MM', ".Q=RM?_pOm)`g|}h;l#un`>h,pSq|dF7rRd3gnZhQEoka68jy~jRB7@i;|j.a", "nh:OG03ICpv4]sq/tR{]NKHpH9`CA&B", "!x*&B.&h9m6Y@B<y<8z~y2}iEzj+[kAyHRgR&~$pt", "<Mo!x(9WQB[/Q&nrflCYI0h2${Vg3|kFj)@hC6#h!XqwA%3r%t/WH(;", "8qBfC4Hd", "7T?uJ1Hd4,br7)Cx/Ayq~!ja}jzY[s8jIAa", 'Gh?YW~|^FiZ"UNGjXI;Lxn*MdM3g`tzyx<oXa7mpR|M`W[AP', ',)QFDV:IbM[mF%?FO]vfC{?BAM?mV27n;9`Xe!~rri"!z&APojD3n~;', "EG_]+G.<^M(#ms/G,[jAzA1^p>I`^|s?C6xLKLZGXBVCge.xm<@REKsB4{XEa", "tlMq,b)f6@sgdkU+^E4u)4/Wv^/&U%Bn58,skzbi5ECva", "`D{OVz7WD>fQMt@TMQELn0*h:Sq+V>vP,~d", "H9F~v)4a1%lGV|073w*WZ(|2LgF+7>`^0>}EE4FfT^+3;", 'Xi"RtzbIm|%W=7[DtG&!K)V]hSu', "u6~E7Zmiq^Xc&28F*h_eZ_Xpow", "VAWFlV;", "}1?YuT]/Q^", "rMBFI5:uu$4=Gp>j&~/q+L^{q", "4C[RE4`f;i9", 'fs0fC4N{Pj~`M06y8qa&j)F=&8+..6fTK69]a=Zh1r)"Z=iwy)uF06;', "`>A{FLRiWrE&`/^P`%k]/>&Ppm,GE3bv7TKYGL+7m>t<i|?/t|N", "jy>!dIOru$s%CBYP6+WFecTBo>yOK=f^Uj<Yh>)Bd~F.Y(lnNh:]6Q;", "u[A{I#bpMj9", "(NFuH_m/K$N0r=7rnEw!~?0h>,9", "GA7O4eS2(iCxUdKyga", "FIb]n522k", "Y)j3`7XW`j[.$NJDVA7Fep<P^9s_7N%yo%DcVM3/5^sm}N#W}DtO>ApWk$!,a", '"QzYk74At$;3c|xDX)2u1#qWs9.9msF<', "2)~`ZuZB_%)Gy)y^AMXcyVNxgwmr/2><L%w]>pd7$rTfu>qn>6#q", "$>*~J)&^LX&", "[~Ecv..cqpa&u|9<Vw)Yr7!MojgcG&)^tt|_f4f=$9uV!7nx)Djqyc<^Z^zxa", "9YuOt6]K=|v6!9aF%Tc!tzMa6SA.g5R7}+:OY>zP,jq2/2!^Sa", "nQWEiz=Z+96%M3>D:TRE[~Dd", "e)6AYyV+V9cgs9`x", "YTQe65h^=~.VH3a72wQ!VufxLrY4h3.^%ryEsQXW_%oaV>.x>QBF{3;", '"T9]6QcP@M$GF5"x', 'aE)tT>eIV{8xm={Gm8Kt?0BPMmZ"GN>7p6GRR>6Km,|Qw||', ",E/q{Tuyh>6/=/J+a#aR?0)BIra33txG<yWtZ.Y/VEISld", "dlEWM!py5|G.)[9W,yLt+~.APpufesKYqQxL^LE{:X5#%=trO]j~yQ:/Z$~", 'Syqz"4OuD>,u=t', "qEIYdb|x}w{.Ek#/R6Wf5*w7VEi4C.3F^~c](L9/k~~VRt", "6+bkb>ZG6#9t!6X[b;", ">QDcB6;", "p+oA+>:d", "*TH*q7<{|9Z!g?O", "8Y3`U>jaVEM`ZxYDIi;EZZ(P9%^5X|w&UC|~,pZa", "]Ay~X+bICp<Oe0D[GM:OS.^fC$T4VNF/^y7O", "QT&!/yyuQ~y_d=q", 'DlCuO6v7pgljY(;r%MoRGV"Mu^KR!/9Gb1X*/25p=i"!hsGj!;', "@yXLk7{fv$ma*t&Y+l7h:T~V:mCVcN,G/]uOHn(41S+@ZVKHHa", "P6:!9b;K%@W4Zt", "asaqt{&.t$k5ox_[l]1]>I8.sM+3o=&<G66se![d", "k]GR$4h^.$C|3&GjgM]{r7BB@^B3]n!^_mCueTpVim8!NCy^(1|~p{;", "ElIF)9{hI#G4FN", "*6{OTV:rUB", "Xhbkg],rr~t4h6MGzwLf;?02(E", "{EWuR)//OwqT89J<{)Qea?Hd:S8VB3L[>~{Ojz8P($],[s9Do{QkgKUPk", "Z>nY^LHI?pT+UdIyWhnF5=]pN^ero=*jn<RWX4?Gc8VIw&XF^rz`U_zG!mH8a", "TM1fy2kf@Mv6stal^~0Fm?sa", '9[AR"{[u>mX0)CSP!Q6sU2<{^9]Xms9GSA?Ykz~I%r1jK.>js;', '58u]a7cARi"RH2X[c<$~W', "4C8XnVnrd95RB9j?>%;*Q7H/$Es_G(FhJ?>{37VK&>XAJt_[DAN", "W~%_nTYdc,w6;&P?NlWF#!|2uM{_AnWhe;", 'y@"47@TD', "bx90bZ%D", "UdXuK&MD", "lN#=u", "t0s6vHe9", "+tq<(k&1", 'qM[hVR0J?Bol8gyv<XS+UU_i.k)wDjyv.dO(.<q=G#w,"f<MjM6C+', 'ClTL$<wuN>}Wa"nM.fF)AADo(d12~gnMW&;Gqqv[.$}Z6xap]#', "<n=84pbW", "L#=)_#RW", "{r@ut?RW", "]r(.X?:J", "2FO8dK}J", "|9,W", "<DWd7p(b", "n?4XP3hb", ">50X6}ph^l/(&@cFVm[GQQi9rDv4odcFrIRHrV>:.O4tfuV5d5+]G", '>50X6}ph^l/(&@cFVm[GQQi9rDv4odcF(w1HZZ*bV6/"BR&yY2', "<w4X(%J:n=[_J", "XSOHF.!B+vzt2", "_>f84g.=WaAVP", "/w6Z", "+a8:Ij5b", "mm%lU", "}0gR)Z4D", "=ySR", "MWHP0Fn!Oi(", "!5}4O*Cp7w:", "Db+PgZ$U[ob", "/T`tOD&,Q+|", "`bu}7n1y8w]", "D49+}DpVa<T", "`b.+Mmoymwb", '0@Y"+gNE', "S$(Ss*nE", "fvuwi", "@J+{[^_D", "gB%gnAaK", ";?+I>", "3yc~K!_QK2TM#!BC~|~/", "!x#/EIspeI~@ht7`kkU5", "[osGePDPb>?F.CGQ}I@A", 'PFRg8`=SU5$Lf1Z"X3f4', ";OdPB[U?", "_xebs?om", "2c/F!]dd", "J9WHl~Yc", "D)A^iZ4`", "5uO@iYs=", "d&cTh93W", ".9@E~:JW", "5TZe;", "`N78", "FN@EXKsW", "#T.a", '2NQ/z("W', "vY*U", 'Mz";DRu0', ";tO6~/4Z", "N5vyvz:Z", "TWHR3dm0", "yiZ=^rk~", "4Z*=:a;G", "+d7h:x@l", ".%yz", "NYu/3P%0"]), Wu(Sq = function() {
      var ZZ, fZ, QZ, aZ = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      Wu(ZZ = void 0, fZ = []);
      try {
        Wu(ZZ = Object, fZ[cu[11]]("".__proto__.constructor.name))
      } catch (eq) {}
      ZZ: for (QZ = cu[0]; QZ < aZ[cu[4]]; QZ++) try {
        var sZ;
        for (ZZ = aZ[QZ](), sZ = cu[0]; sZ < fZ[cu[4]]; sZ++)
          if (typeof ZZ[fZ[sZ]] === cu[5]) continue ZZ;
        return ZZ
      } catch (eq) {}
      return ZZ || this
    }() || {}, Lq = Sq.TextDecoder, eq = Sq.Uint8Array, Mq = Sq.BI, Xq = Sq.String || String, dq = Sq.Array || Array, Eq = function() {
      var ZZ, fZ, QZ = new dq(cu[22]);
      return Wu(ZZ = Xq[cu[8]] || Xq.fromCharCode, fZ = []),
        function(aZ) {
          var sZ, GZ, pZ, yZ;
          for (Wu(GZ = void 0, pZ = aZ[cu[4]], fZ[cu[4]] = cu[0]), yZ = cu[0]; yZ < pZ;) Wu(GZ = aZ[yZ++], GZ <= cu[21] ? sZ = GZ : GZ <= 223 ? sZ = (GZ & cu[28]) << cu[7] | aZ[yZ++] & cu[6] : GZ <= 239 ? sZ = (GZ & cu[25]) << cu[10] | (aZ[yZ++] & cu[6]) << cu[7] | aZ[yZ++] & cu[6] : Xq[cu[8]] ? sZ = (GZ & cu[9]) << cu[29] | (aZ[yZ++] & cu[6]) << cu[10] | (aZ[yZ++] & cu[6]) << cu[7] | aZ[yZ++] & cu[6] : (sZ = cu[6], yZ += cu[18]), fZ[cu[11]](QZ[sZ] || (QZ[sZ] = ZZ(sZ))));
          return fZ.join("")
        }
    }()), (() => {
      function ZZ(ZZ) {
        return typeof nu[ZZ] === cu[5] ? nu[ZZ] = function(ZZ) {
          var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
          for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
            var rZ = '7EDQKAFOm.R8T/^Nt1%3BoH]}CuS{,jl0#W9gz;2(nGvw*h<@Pay|d4)?b:VMfpe+$L!x&="cUrJkZ[sqIiXY5_>~6`'.indexOf(fZ[yZ]);
            if (rZ !== -cu[1])
              if (pZ < cu[0]) pZ = rZ;
              else {
                Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                do {
                  Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                } while (GZ > cu[9]);
                pZ = -cu[1]
              }
          }
          return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
        }(Ju[ZZ]) : nu[ZZ]
      }
      ZZ(101) in Au && function() {
        var ZZ, fZ, QZ, aZ = function(fZ) {
          var QZ = [];
          return (fZ === cu[1] || fZ >= cu[20]) && ZZ(QZ, [], fZ, cu[0]), QZ
        };
        Wu(ZZ = function(aZ, sZ, GZ, pZ) {
          var yZ;
          for (yZ = pZ; yZ < GZ; yZ++) {
            var rZ;
            if (sZ.length !== yZ) return;
            for (rZ = cu[0]; rZ < GZ; rZ++) QZ(sZ, [yZ, rZ]) && (Wu(sZ.push([yZ, rZ]), ZZ(aZ, sZ, GZ, yZ + cu[1])), sZ.length === GZ && aZ.push(fZ(sZ)), sZ.pop())
          }
        }, fZ = function(ZZ) {
          var fZ, QZ, aZ = [];
          for (fZ = ZZ.length, QZ = cu[0]; QZ < fZ; QZ++) {
            var sZ;
            for (aZ[QZ] = "", sZ = cu[0]; sZ < fZ; sZ++) aZ[QZ] += ZZ[QZ][cu[1]] === sZ ? "Q" : "."
          }
          return aZ
        }, QZ = function(ZZ, fZ) {
          var QZ, aZ = ZZ.length;
          for (QZ = cu[0]; QZ < aZ; QZ++) {
            if (ZZ[QZ][cu[0]] === fZ[cu[0]] || ZZ[QZ][cu[1]] === fZ[cu[1]]) return cu[17];
            if (Math.abs((ZZ[QZ][cu[0]] - fZ[cu[0]]) / (ZZ[QZ][cu[1]] - fZ[cu[1]])) === cu[1]) return cu[17]
          }
          return cu[39]
        }, console.log(aZ))
      }();
      const fZ = cu[23],
        QZ = ZZ(102) + ZZ(103) + ZZ(104),
        aZ = [cu[0], cu[1], cu[26], cu[18]].map((ZZ => {
          ! function(ZZ) {
            typeof nu[ZZ] === cu[5] ? nu[ZZ] = function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
              for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                var rZ = '=z9#7<v>u6x/:]2"Nt^E?8p5ynX)SA~3k(DKh4sT$QG&V[MqLgjJBZ0@W.e%odaUw,POlH_*1IR;+bFc}fY{mrC!i|`'.indexOf(fZ[yZ]);
                if (rZ !== -cu[1])
                  if (pZ < cu[0]) pZ = rZ;
                  else {
                    Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                    do {
                      Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                    } while (GZ > cu[9]);
                    pZ = -cu[1]
                  }
              }
              return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
            }(Ju[ZZ]) : nu[ZZ]
          }(105);
          let fZ = cu[0];
          for (let aZ = cu[18]; aZ >= cu[0]; aZ--) {
            function sZ(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
              for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                var rZ = '2JbgNlfkKHGFsBwm@>qv6eVah{x;AUM]X&,cy$WI5YoSTt(jndu48:+L1?zP*[`^OD=|%!".R_pr}3Q~7Zi0EC9)/<#'.indexOf(fZ[yZ]);
                if (rZ !== -cu[1])
                  if (pZ < cu[0]) pZ = rZ;
                  else {
                    Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                    do {
                      Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                    } while (GZ > cu[9]);
                    pZ = -cu[1]
                  }
              }
              return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
            }

            function GZ(ZZ) {
              return typeof nu[ZZ] === cu[5] ? nu[ZZ] = sZ(Ju[ZZ]) : nu[ZZ]
            }
            GZ(115), cu[43], fZ = fZ << cu[2] | QZ[GZ(123) + GZ(124)](ZZ * cu[20] + aZ)
          }
          return fZ >>> cu[0]
        })),
        sZ = (fZ, QZ) => (ZZ(125) in Au && function() {
          var fZ = function() {
            var fZ, QZ, aZ = cu[0];

            function sZ(ZZ) {
              return gZ(rZ(KZ(ZZ)))
            }

            function GZ(ZZ, fZ) {
              return gZ(NZ(KZ(ZZ), KZ(fZ)))
            }

            function pZ(ZZ, fZ) {
              return IZ(NZ(KZ(ZZ), KZ(fZ)))
            }

            function yZ(ZZ, fZ, QZ) {
              return CZ(NZ(KZ(ZZ), KZ(fZ)), QZ)
            }

            function rZ(ZZ) {
              return uZ(AZ(vZ(ZZ), ZZ.length * cu[2]))
            }

            function NZ(ZZ, fZ) {
              var QZ, aZ, sZ = vZ(ZZ);
              sZ.length > cu[23] && (sZ = AZ(sZ, ZZ.length * cu[2]));
              var GZ = Array(cu[23]),
                pZ = Array(cu[23]);
              for (QZ = cu[0]; QZ < cu[23]; QZ++) Wu(GZ[QZ] = 909522486 ^ sZ[QZ], pZ[QZ] = 1549556828 ^ sZ[QZ]);
              return aZ = AZ(GZ.concat(vZ(fZ)), cu[24] + fZ.length * cu[2]), uZ(AZ(pZ.concat(aZ), cu[24] + 256))
            }

            function gZ(fZ) {
              var QZ, sZ, GZ, pZ;

              function yZ(ZZ) {
                var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ = 'yDKVGYe09u:v?La_}iU8O(4HW>cgQ.S;@2nl^bZM%!Cjm3RtJ"rw5ITk`o*1N$|s[BF/A~d{&PqhE,px7Xz<+)=6]#f';
                for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                  var NZ = rZ.indexOf(fZ[yZ]);
                  if (NZ !== -cu[1])
                    if (pZ < cu[0]) pZ = NZ;
                    else {
                      Wu(pZ += NZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                      do {
                        Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                      } while (GZ > cu[9]);
                      pZ = -cu[1]
                    }
                }
                return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
              }

              function rZ(ZZ) {
                return typeof nu[ZZ] === cu[5] ? nu[ZZ] = yZ(Ju[ZZ]) : nu[ZZ]
              }
              for (Wu(QZ = aZ ? ZZ(134) + ZZ(135) + rZ(136) : rZ(137) + rZ(138) + rZ(139), sZ = "", GZ = void 0), pZ = cu[0]; pZ < fZ.length; pZ++) Wu(GZ = fZ.charCodeAt(pZ), sZ += QZ.charAt(GZ >>> cu[20] & cu[25]) + QZ.charAt(GZ & cu[25]));
              return sZ
            }

            function IZ(ZZ) {
              var QZ, aZ, sZ, GZ;

              function pZ(ZZ) {
                var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ = 'UEju4~y/85A?SfMkBrz"HwJo{stCl#=3}O`v]@b)QpT|.WmD!enxXqGgY2[&I^Ri>K,dFZ0h%(LP$V:691ac_N7<+*;';
                for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                  var NZ = rZ.indexOf(fZ[yZ]);
                  if (NZ !== -cu[1])
                    if (pZ < cu[0]) pZ = NZ;
                    else {
                      Wu(pZ += NZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                      do {
                        Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                      } while (GZ > cu[9]);
                      pZ = -cu[1]
                    }
                }
                return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
              }

              function yZ(ZZ) {
                return typeof nu[ZZ] === cu[5] ? nu[ZZ] = pZ(Ju[ZZ]) : nu[ZZ]
              }
              for (Wu(QZ = yZ(140) + yZ(141) + yZ(142) + yZ(143), aZ = "", sZ = ZZ.length), GZ = cu[0]; GZ < sZ; GZ += cu[18]) {
                var rZ, NZ = ZZ.charCodeAt(GZ) << cu[23] | (GZ + cu[1] < sZ ? ZZ.charCodeAt(GZ + cu[1]) << cu[2] : cu[0]) | (GZ + cu[26] < sZ ? ZZ.charCodeAt(GZ + cu[26]) : cu[0]);
                for (rZ = cu[0]; rZ < cu[20]; rZ++) GZ * cu[2] + rZ * cu[7] > ZZ.length * cu[2] ? aZ += fZ : aZ += QZ.charAt(NZ >>> cu[7] * (cu[18] - rZ) & cu[6])
              }
              return aZ
            }

            function CZ(ZZ, fZ) {
              var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = fZ.length;
              for (QZ = Array(), aZ = Array(Math.ceil(ZZ.length / cu[26])), pZ = cu[0]; pZ < aZ.length; pZ++) aZ[pZ] = ZZ.charCodeAt(pZ * cu[26]) << cu[2] | ZZ.charCodeAt(pZ * cu[26] + cu[1]);
              for (; aZ.length > cu[0];) {
                for (Wu(NZ = Array(), rZ = cu[0]), pZ = cu[0]; pZ < aZ.length; pZ++) Wu(rZ = (rZ << cu[23]) + aZ[pZ], yZ = Math.floor(rZ / gZ), rZ -= yZ * gZ), (NZ.length > cu[0] || yZ > cu[0]) && (NZ[NZ.length] = yZ);
                Wu(QZ[QZ.length] = rZ, aZ = NZ)
              }
              for (sZ = "", pZ = QZ.length - cu[1]; pZ >= cu[0]; pZ--) sZ += fZ.charAt(QZ[pZ]);
              for (GZ = Math.ceil(ZZ.length * cu[2] / (Math.log(fZ.length) / Math.log(cu[26]))), pZ = sZ.length; pZ < GZ; pZ++) sZ = fZ[cu[0]] + sZ;
              return sZ
            }

            function KZ(ZZ) {
              var fZ, QZ, aZ, sZ = "";
              for (fZ = -cu[1]; ++fZ < ZZ.length;) Wu(QZ = ZZ.charCodeAt(fZ), aZ = fZ + cu[1] < ZZ.length ? ZZ.charCodeAt(fZ + cu[1]) : cu[0]), 55296 <= QZ && QZ <= 56319 && 56320 <= aZ && aZ <= 57343 && Wu(QZ = 65536 + ((QZ & cu[27]) << cu[33]) + (aZ & cu[27]), fZ++), QZ <= cu[21] ? sZ += String.fromCharCode(QZ) : QZ <= 2047 ? sZ += String.fromCharCode(192 | QZ >>> cu[7] & cu[28], cu[22] | QZ & cu[6]) : QZ <= cu[36] ? sZ += String.fromCharCode(224 | QZ >>> cu[10] & cu[25], cu[22] | QZ >>> cu[7] & cu[6], cu[22] | QZ & cu[6]) : QZ <= 2097151 && (sZ += String.fromCharCode(240 | QZ >>> cu[29] & cu[9], cu[22] | QZ >>> cu[10] & cu[6], cu[22] | QZ >>> cu[7] & cu[6], cu[22] | QZ & cu[6]));
              return sZ
            }

            function vZ(ZZ) {
              var fZ, QZ = Array(ZZ.length >> cu[26]);
              for (fZ = cu[0]; fZ < QZ.length; fZ++) QZ[fZ] = cu[0];
              for (fZ = cu[0]; fZ < ZZ.length * cu[2]; fZ += cu[2]) QZ[fZ >> cu[31]] |= (ZZ.charCodeAt(fZ / cu[2]) & cu[3]) << cu[32] - fZ % cu[30];
              return QZ
            }

            function uZ(ZZ) {
              var fZ, QZ = "";
              for (fZ = cu[0]; fZ < ZZ.length * cu[30]; fZ += cu[2]) QZ += String.fromCharCode(ZZ[fZ >> cu[31]] >>> cu[32] - fZ % cu[30] & cu[3]);
              return QZ
            }

            function qZ(ZZ, fZ) {
              return ZZ >>> fZ | ZZ << cu[30] - fZ
            }

            function zZ(ZZ, fZ) {
              return ZZ >>> fZ
            }

            function hZ(ZZ, fZ, QZ) {
              return ZZ & fZ ^ ~ZZ & QZ
            }

            function oZ(ZZ, fZ, QZ) {
              return ZZ & fZ ^ ZZ & QZ ^ fZ & QZ
            }

            function nZ(ZZ) {
              return qZ(ZZ, cu[26]) ^ qZ(ZZ, cu[15]) ^ qZ(ZZ, 22)
            }

            function JZ(ZZ) {
              return qZ(ZZ, cu[7]) ^ qZ(ZZ, cu[45]) ^ qZ(ZZ, 25)
            }

            function cZ(ZZ) {
              return qZ(ZZ, cu[9]) ^ qZ(ZZ, cu[29]) ^ zZ(ZZ, cu[18])
            }

            function bZ(ZZ) {
              return qZ(ZZ, 17) ^ qZ(ZZ, cu[34]) ^ zZ(ZZ, cu[33])
            }

            function AZ(ZZ, fZ) {
              var aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
              for (aZ = new Array(cu[35]), Wu(ZZ[fZ >> cu[31]] |= cu[22] << cu[32] - fZ % cu[30], ZZ[(fZ + cu[35] >> cu[44] << cu[20]) + cu[25]] = fZ), CZ = cu[0]; CZ < ZZ.length; CZ += cu[23]) {
                for (Wu(sZ = qZ[cu[0]], GZ = qZ[cu[1]], pZ = qZ[cu[26]], yZ = qZ[cu[18]], rZ = qZ[cu[20]], NZ = qZ[cu[31]], gZ = qZ[cu[7]], IZ = qZ[cu[9]]), KZ = cu[0]; KZ < cu[35]; KZ++) Wu(KZ < cu[23] ? aZ[KZ] = ZZ[KZ + CZ] : aZ[KZ] = WZ(WZ(WZ(bZ(aZ[KZ - cu[26]]), aZ[KZ - cu[9]]), cZ(aZ[KZ - cu[25]])), aZ[KZ - cu[23]]), vZ = WZ(WZ(WZ(WZ(IZ, JZ(rZ)), hZ(rZ, NZ, gZ)), QZ[KZ]), aZ[KZ]), uZ = WZ(nZ(sZ), oZ(sZ, GZ, pZ)), IZ = gZ, gZ = NZ, NZ = rZ, rZ = WZ(yZ, vZ), yZ = pZ, pZ = GZ, GZ = sZ, sZ = WZ(vZ, uZ));
                Wu(qZ[cu[0]] = WZ(sZ, qZ[cu[0]]), qZ[cu[1]] = WZ(GZ, qZ[cu[1]]), qZ[cu[26]] = WZ(pZ, qZ[cu[26]]), qZ[cu[18]] = WZ(yZ, qZ[cu[18]]), qZ[cu[20]] = WZ(rZ, qZ[cu[20]]), qZ[cu[31]] = WZ(NZ, qZ[cu[31]]), qZ[cu[7]] = WZ(gZ, qZ[cu[7]]), qZ[cu[9]] = WZ(IZ, qZ[cu[9]]))
              }
              return qZ
            }

            function WZ(ZZ, fZ) {
              var QZ = (ZZ & cu[36]) + (fZ & cu[36]);
              return (ZZ >> cu[23]) + (fZ >> cu[23]) + (QZ >> cu[23]) << cu[23] | QZ & cu[36]
            }
            return fZ = "", QZ = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: sZ,
              b64: pZ,
              any: yZ,
              hex_hmac: GZ,
              b64_hmac: pZ,
              any_hmac: yZ
            }
          }();
          console.log(fZ)
        }(), fZ << QZ | fZ >>> cu[30] - QZ),
        GZ = (ZZ, fZ, QZ, aZ, GZ) => {
          (function(ZZ) {
            return typeof nu[ZZ] === cu[5] ? nu[ZZ] = function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
              for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                var rZ = 'D?4*/y+0.;xNs~M2hnkUA=S<wotb^"{>3)#_vYQ|pfV]7KHu86rl%ER`za}FC$(BL1d@j&mO[qeIJPZ5XiWc!,:gTG9'.indexOf(fZ[yZ]);
                if (rZ !== -cu[1])
                  if (pZ < cu[0]) pZ = rZ;
                  else {
                    Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                    do {
                      Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                    } while (GZ > cu[9]);
                    pZ = -cu[1]
                  }
              }
              return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
            }(Ju[ZZ]) : nu[ZZ]
          })(144) + "E" in Au && function() {
            function ZZ(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ = 'HdmOStINjcABQneUhXoVaMpYZWJlLGPsFqw#T}kx[8{E|C2v,b)irfR!KuD3=("*79%/5~]?4&y@:+`1<_.z$;6^0g>';
              for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                var NZ = rZ.indexOf(fZ[yZ]);
                if (NZ !== -cu[1])
                  if (pZ < cu[0]) pZ = NZ;
                  else {
                    Wu(pZ += NZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                    do {
                      Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                    } while (GZ > cu[9]);
                    pZ = -cu[1]
                  }
              }
              return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
            }

            function fZ(fZ) {
              return typeof nu[fZ] === cu[5] ? nu[fZ] = ZZ(Ju[fZ]) : nu[fZ]
            }
            const QZ = require("path"),
              {
                version: aZ
              } = require("../../package"),
              {
                version: sZ
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: GZ
              } = require("@redacted/components/package"),
              {
                sdkVersion: pZ
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), QZ.resolve(__dirname, fZ(145) + fZ(146) + "js")
          }(), Wu(ZZ[fZ] += ZZ[QZ], ZZ[GZ] = sZ(ZZ[GZ] ^ ZZ[fZ], cu[23]), ZZ[aZ] += ZZ[GZ], ZZ[QZ] = sZ(ZZ[QZ] ^ ZZ[aZ], cu[10]), ZZ[fZ] += ZZ[QZ], ZZ[GZ] = sZ(ZZ[GZ] ^ ZZ[fZ], cu[2]), ZZ[aZ] += ZZ[GZ], ZZ[QZ] = sZ(ZZ[QZ] ^ ZZ[aZ], cu[9]))
        };
      hu = (ZZ, QZ, sZ, pZ) => {
        function yZ(ZZ) {
          return typeof nu[ZZ] === cu[5] ? nu[ZZ] = function(ZZ) {
            var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
              var rZ = ']cWka^>XeI8MB0dNqAF|Q7J2Gy"nh;`<E?VSu.sm%CUY!R3*}{$i5)T:vx4o&6+jpf#@Ob,9H1KL~/zl=(PZgDw_tr['.indexOf(fZ[yZ]);
              if (rZ !== -cu[1])
                if (pZ < cu[0]) pZ = rZ;
                else {
                  Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                  do {
                    Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                  } while (GZ > cu[9]);
                  pZ = -cu[1]
                }
            }
            return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
          }(Ju[ZZ]) : nu[ZZ]
        }
        yZ(147);
        const rZ = new DataView(QZ[yZ(cu[42])], QZ[yZ(151) + yZ(152)], ou),
          NZ = new Uint32Array(fZ);
        Wu(NZ[yZ(cu[38])](aZ), NZ[yZ(cu[38])](ZZ, cu[20]), NZ[cu[15]] = rZ[yZ(cu[40]) + yZ(cu[41])](cu[0], cu[39]), NZ[cu[16]] = rZ[yZ(cu[40]) + yZ(cu[41])](cu[20], cu[39]), NZ[cu[25]] = rZ[yZ(cu[40]) + yZ(cu[41])](cu[2], cu[39]));
        const gZ = new Uint32Array(fZ),
          IZ = new Uint8Array(gZ[yZ(cu[42])]);
        for (let CZ = cu[0], KZ = sZ; CZ < pZ[yZ(156)]; CZ += fZ * cu[20], KZ++) {
          function vZ(ZZ) {
            var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
              var rZ = '&~09(2qA,zUpBDfYckomu*lN:F%Vs+vZ[QLx51grK|w"H4M.I=REe_n?`ST^])GCyh7Ji<X{;t6}a/38jPW>O!$#db@'.indexOf(fZ[yZ]);
              if (rZ !== -cu[1])
                if (pZ < cu[0]) pZ = rZ;
                else {
                  Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                  do {
                    Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                  } while (GZ > cu[9]);
                  pZ = -cu[1]
                }
            }
            return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
          }

          function uZ(ZZ) {
            return typeof nu[ZZ] === cu[5] ? nu[ZZ] = vZ(Ju[ZZ]) : nu[ZZ]
          }
          Wu(NZ[cu[10]] = KZ, gZ[uZ(157)](NZ));
          for (let zZ = cu[0]; zZ < cu[33]; zZ++) {
            function hZ() {
              function ZZ(ZZ) {
                return typeof nu[ZZ] === cu[5] ? nu[ZZ] = function(ZZ) {
                  var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
                  for (Wu(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = cu[0], GZ = cu[0], pZ = -cu[1]), yZ = cu[0]; yZ < QZ; yZ++) {
                    var rZ = ',Z0c826}mH#>Bj@)pC{iuq!;O9nAlQ_$1?5U|wGFK4.NIWP:X`zR(x3/h[dE=]Dek"Mo*7~&%VYyfTLgav^+Ss<Jtbr'.indexOf(fZ[yZ]);
                    if (rZ !== -cu[1])
                      if (pZ < cu[0]) pZ = rZ;
                      else {
                        Wu(pZ += rZ * cu[12], sZ |= pZ << GZ, GZ += (pZ & cu[13]) > cu[14] ? cu[15] : cu[16]);
                        do {
                          Wu(aZ.push(sZ & cu[3]), sZ >>= cu[2], GZ -= cu[2])
                        } while (GZ > cu[9]);
                        pZ = -cu[1]
                      }
                  }
                  return pZ > -cu[1] && aZ.push((sZ | pZ << GZ) & cu[3]), bu(aZ)
                }(Ju[ZZ]) : nu[ZZ]
              }

              function fZ(ZZ) {
                if (!ZZ) return -cu[1];
                const QZ = fZ(ZZ.left),
                  aZ = fZ(ZZ.right),
                  sZ = Math.abs(QZ - aZ);
                if (QZ === 1 / 0 || aZ === 1 / 0 || sZ > cu[1]) return 1 / 0;
                return Math.max(QZ, aZ) + cu[1]
              }
              window[ZZ(159) + ZZ(160) + ZZ(161) + cu[43]] = {
                buildCharacterMap: function(ZZ) {
                  const fZ = {};
                  for (let QZ of ZZ.replace(/[^w]/g, "").toLowerCase()) fZ[QZ] = fZ[QZ] + cu[1] || cu[1];
                  return fZ
                },
                isAnagrams: function(ZZ, fZ) {
                  const QZ = buildCharMap(ZZ),
                    aZ = buildCharMap(fZ);
                  for (let sZ in QZ)
                    if (QZ[sZ] !== aZ[sZ]) return cu[17];
                  return Object.keys(QZ).length !== Object.keys(aZ).length ? cu[17] : cu[39]
                },
                isBalanced: function(ZZ) {
                  return fZ(ZZ) !== 1 / 0
                },
                getHeightBalanced: fZ
              }
            }
            uZ(158) + "2" in Au && hZ(), Wu(GZ(gZ, cu[0], cu[20], cu[2], cu[10]), GZ(gZ, cu[1], cu[31], cu[44], cu[15]), GZ(gZ, cu[26], cu[7], cu[33], cu[16]), GZ(gZ, cu[18], cu[9], cu[45], cu[25]), GZ(gZ, cu[0], cu[31], cu[33], cu[25]), GZ(gZ, cu[1], cu[7], cu[45], cu[10]), GZ(gZ, cu[26], cu[9], cu[2], cu[15]), GZ(gZ, cu[18], cu[20], cu[44], cu[16]))
          }
          for (let oZ = cu[0]; oZ < fZ; oZ++) {
            uZ(162), gZ[oZ] += NZ[oZ]
          }
          const qZ = Math[uZ(165)](fZ * cu[20], pZ[uZ(166)] - CZ);
          for (let nZ = cu[0]; nZ < qZ; nZ++) pZ[CZ + nZ] ^= IZ[nZ]
        }
      }
    })();
    const eu = [1, 2, 3, 0, 87, "i", 7, "e", "f", 8, 255, "length", "b", "c", "d", 141, 4, "undefined", void 0, 185, "a", 63, 6, "fromCodePoint", 12, "push", null, 86, 162, 91, 8191, 88, 13, 14, 9, 230, 136, 157, 69, 31, "g", 237, "j", 135, 5, 67, 148, "h", 121, 41, 158, 124, 33554432, 67108864, 127, 128, 107, 133, 139];

    function Mu(...ZZ) {
      return ZZ[eu[11]] = eu[0], typeof Lq !== eu[17] && Lq ? (new Lq).decode(new eq(ZZ[eu[3]])) : typeof Mq !== eu[17] && Mq ? Mq.from(ZZ[eu[3]]).toString("utf-8") : Eq(ZZ[eu[3]])
    }

    function Xu() {}

    function du() {
      du = function() {}
    }
    du(Su = {}, Lu = ["?Xo<6A/u@K|<u4IFw<}4EO8(5<^CuG2Fm~", 'aXci(A|j0OA1i.<q&&Fvz&;$;yBN4b@Fx9vw|>"]?j_Vb2o*48pH{;~', 'bI!4t"$Pz9s48ci3g"O|atO5%JJcN92HZvzDp;dB^b|/>|)*8i"gXAdAT$', 'bV[EXOM)ixJJ*R2F12p1hw]p9"Ctf;0.*Sdg=:m&EeHtJa', "wxfLGZc]sKH%;YY", "(8a]r]muN$", "l2vHFAX%$8e=*2PqLb>JvhZYN>3iPG_&`*S]DuHATqy)OY41(8@a4", "4lA5M!~", "`T{vtgM+g?3gm9j*nZK4XU^BhOvMuGg;", 'V"|(2N~.nObMH!L;,8uit!uuU?GRYPZB]G|J`>sn|QqzmLVMrv0', 'rGAixL]qvJ~2n/"*XZM1`],&)9^P)P8MkQ{E@+]l6dR', "EISJY]k0", "[VLOe&lqCYYcK2BnjOE@0>zYrqu", "}}ivxuD.;Y>F({aI.)", 'xZFZx"e$&QU1FPFXCQ*@ywiZsbM8t04Pu2t|', "SSZ]Nwc$=GP", "6Q$(;onh~$Gd&Faq;zt5&umutVxc1|yKbDmveP/jq[Ed*ULFAZ)", "2]^Zp![%ux2", "Rx65GZxjMYqt5TA}pF{O1N8Yq<#`t[!&+Kcv", "%I`aJT]5Sn[jjYiFkS^D$;.y[dV5X;Y", "69LO>2x0gsq.P_y.b[z", "]T(]v!t)", 'd<O1~plq4KCg]F"(ev^vPXJ.kGJx,FyPdOYH3i_(#n4zm_3qTvC|(N~', 'zRlgc9wXE9?TU.((0O{<{Qf6>y00"FS.*I3<@_/p`<!q_fk;g~', '{DC|l/BYkdbwaTF(wS"wv98BCyD5)', "?Rd1RZgl$di`KTXqJLEZ{P+@kb!Nj/PH0|~6@QVMNq#o)", "vL71EX+ZR[%Z?_yq[I_?(5i+:>URCai;qDNRoc<nW<BgE|yK", 'a91H`hXQ#O2d{4/36<Ni?wCy/$9ocG"Kw:M69Zej@"pquGm1', '%M<rM;@Z4"8)^PB3cSmZ(5Y)u8)@*}2.eSLOrT"]#nr>nbd&', 'i:*ZASJ.Bj[cNLEMf2#H0cKY=>#!$3&KQZ*@0"cqdn|@ObH2>Z2%[+~', '%le=Cr,$c8]f7L8MpF5J0cL@Isc=I4L2)eea"c{.BK2+O;229zw<', "QxZ?]+]jKe0Zx4x4eZ)", "UiPJuSuNiK~Z#9$", "!Ow|it(%8O)<wft3#z*cuX~", "QxJ@]hlN&$!s3bduevmO[]iB:?,nI}pCgxbw>c9qrV!GGj.*rGL5{_hXz", 'XQJ@zcsB6q+9vh@nOZ$]Gj|q2ya&$[n1r"*clUy$nyj5{z1*FMM|', "h&;w9W/&@b", '8Zc<H5t+`nv&n/aIKu|=a&f]&O$S6U`HYDr1mg$yG8A")', ',zZDU=HB/Q6J^9YxiblHuid>mK{"VbS2,:OR#:D0', '4LEDO2;N@s*5{zWBo&ncmL"]uj2%402.<Qq@gT~', "oLEOK+s+nQoNLbb3V<@?wt~qTeUs,h}1iS4(3UEXijRs&2+F/:04b", "NF%5_r<)?KHJuzKxxDA<+&zFN$02i.qu12M5#L#M6G?@|9k;*8(HhwU)", '!})OM_`XuK<Ts/,PEv)Z"9ojjx;tQ2QX?RBvGfe.OYPHva', "K$X=+t<)T>7P)", "go@]cP+YpYkd%/^MXz9J&uXA;j6byGEPqu`?`lZ)z$<8.LBn(9Ai{hS6%", 'W8H5[;W]{9E"I0mChoAgft_%^x"5|_OB+:P%', "vR|aM;R)9>9q.LY", ']"$=&RAYj"7Dkz|6]SNO8c)@l?cF<P3FJl+wxg2nJ"3gr0', "cG5wCg|yIK;%nbzFRzt</rC?GKjf`_EP:Imv(", 'tZ]a4GBh*"aj3jP.$DE@m;jj)9iiKUMB8&|!DLdXvn)<"R?', '{OLg%&QB@KMzhc"P3TVRStwAwjk', "h2A5Q=s%Lj#PL;H2Y}qc:Ut(.xdZS[8P4<{v3U7Kfy+D)", "(<_?JTdAwyURn0", '~u`ag"VBaYnY3;e68HUHTWEVVVGRhc~MOTv5ocY%v', ">Z?Z)T*$_$eN#+QB$Mt<", "Z$F60p^tUGL[A0oBEQ]?", ',*L14Ai(fYtVva/u"Ozc)cMn=sAgbh$', "DO}c4_u0Uq@`4bJ", 'jK#!f"_)Uq|{3}"6@H0', "SS#1:@ZAGK7C!R).jLr5=hD$dYETF{8P:Sp|ig1qT9R+t;[},G6R&rZ)", '$u=]}r6$4"g?^.|q]Z>11A=%v', "KO~Z~WWlt>{z{_a2x)", 'RzW=0"`QDV^F.Gy6yTF6[g~', "DO`?d_pS%wui~L&2#825b;1y/$H+)aGB", 'bul|V]cjhQ?Y7}"P3SL1!S^)&V$&>9y.2[x=uX{5v', "bQ_!;/#YxYhhG;=4yHpL&u~", ":IUJhQtY{[#Q|[rn9Lfw+P>)", 'eSm<s"U)&Q9RjUxurv=H!o2An9bj%!j1H)', "ZLT<_:#QUsP15[[3W~", 'MO#Lf]]&Yq8e<P".I8pg)PS6{<==f+(KE$2JchEQ|', "B}FOB2W.fjY@n/5&l$a%$])B~94", "Q:71]hC0", "a}P(l2QY<w[cT{F1KZ)", 'Fucv"&Bh>Yqc&R2F$ML1=]xjXOMtA[EqGG!c!2Fh,b"lI;u}fv(%', "NZp%53D5OjLiDGLH@~", "GG)@9T2Y&QBdi9v", 'L*C%6Az@*"~SrRL;gS0=n!9q8O$MGbUM{IdJfTypv', ',sX(U3D."G`ND41X|Vhvvh+M|Y3b0hGK;Srig!/uA[=[~3:4aV~@.', "q2YwBAD.![0r:{r}GT%Ow2FXmYqciFwu=bz", 'JL"|9=/lsbd/)', "uvhZ/!_+E<x.y_Oukx.v;U!q9G~0Ib|;<}z", "0$#%OWkq)Q+Dd{E2[v7iYPU)|noi*;I3`zROlos>6d(tPG^B)VPJ", "2zK6_L@Y[dVoj2+.XT/?>ZkN>Y5g${K4YShZko~", "2vzDENVMn$9d1_0Kxq3iw/%+y$CJt;{}|$K4~cg.#yZ+)", 'Hlp|xLC][[D"c_5ub${<,:zY[[Ht|30.Cu61:SP$jG3', 'wv"H3Vb0HeReHbi;$D$=k@~', "nQ$][;GMK$y%]h96t8_}zh2%}G@VU|7B%Vz=8>O0", "gv2H#QsY{dN[xAFB/G.4;OP]IK(g|TI;@Gd%", "bq!D;Ai)z", '32Z(;2<hdn)@jY^1tbA59>".*"4t`G(M:8.iq"p.pYQNs}w(q<"gU>~', "5MPJFrMn9s,=b2515uz", "!8=%ywr]Ad&cNNa2+:$]aT:nI?nZ>{0H4u/?", 'eT5>v9hBYq0Z#|oX+OaJTSSq*"4z7}|q_*5(cTaYGGwi~', "N&.v,#R)kK", "[9a%J+>Ayq}jH}]FtH&4(LQ)", 'gbf|V&GXWnwR2TM(Q:MR!/}5roB+Jb9B=1kJ=_GMSn4%3bpC<l7vx"KnQb', "qQf<^Lj6;jyf^.S6D()ZkNwVWy_`sL`FxO0", "AZNvDOguSn,l1z^M|I{<jfbyEQV1E|1X9O0", "ILC1NPf6{VH87bl}Szg!{!4+48IG)", "fOmZbh+)", "tBP:C4}.", "fV^:,ns8", "/yk*,F@.", ",}P:|%d.", "0;m/y)e.", ")]_~/*8", 'xBs{eHQV=y^<"byp', "k]icLqJIRYVM5SYq", "fwC[mdxd}Y7YA.3m", "tVE=#*@W>V%[Be!G", ",WpceHUVq:0[/(w", "rMgYe/c1", "%p8PIG+E", "w4/JIKLE", "r1mnp!3w", "YpsUPg*E", "]Yg=00v)s<t", "5(%/d4e.", "cD6y`4p.", "~(T3", "aaK4wDI{", 'D"6MF', "ga]Q+MK", "gaWj`#0{", "<a+:", "edL[}$Wo", "cDFBl*F>", "jwnji3hPjg", "Mi^qI/xo", "mE0G", "TwFGW", "/1UG", "0iSjf6^", "O$.lH5%+", 'pd"aH@xo']), du(Sq = function(...ZZ) {
        du(ZZ[eu[11]] = eu[3], ZZ[-eu[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], ZZ[eu[12]] = eu[18], ZZ[eu[13]] = []);
        try {
          du(ZZ[eu[12]] = Object, ZZ[eu[13]][eu[25]]("".__proto__.constructor.name))
        } catch (Lu) {}
        ZZ: for (ZZ[eu[14]] = eu[3]; ZZ[eu[14]] < ZZ[-eu[15]][eu[11]]; ZZ[eu[14]]++) try {
          for (ZZ[eu[12]] = ZZ[-eu[15]][ZZ[eu[14]]](), ZZ[eu[16]] = eu[3]; ZZ[eu[16]] < ZZ[eu[13]][eu[11]]; ZZ[eu[16]]++)
            if (typeof ZZ[eu[12]][ZZ[eu[13]][ZZ[eu[16]]]] === eu[17]) continue ZZ;
          return ZZ[eu[12]]
        } catch (Lu) {}
        return ZZ[eu[12]] || this
      }() || {}, Lq = Sq.TextDecoder, eq = Sq.Uint8Array, Mq = Sq.BI, Xq = Sq.String || String, dq = Sq.Array || Array, Eq = function() {
        var ZZ, fZ, QZ = new dq(eu[55]);
        return du(ZZ = Xq[eu[23]] || Xq.fromCharCode, fZ = []),
          function(...aZ) {
            for (du(aZ[eu[11]] = eu[0], aZ[eu[20]] = eu[18], aZ[eu[12]] = eu[18], aZ[eu[19]] = aZ[eu[3]][eu[11]], fZ[eu[11]] = eu[3]), aZ[eu[14]] = eu[3]; aZ[eu[14]] < aZ[eu[19]];) du(aZ[eu[12]] = aZ[eu[3]][aZ[eu[14]]++], aZ[eu[12]] <= eu[54] ? aZ[eu[20]] = aZ[eu[12]] : aZ[eu[12]] <= 223 ? aZ[eu[20]] = (aZ[eu[12]] & eu[39]) << eu[22] | aZ[eu[3]][aZ[eu[14]]++] & eu[21] : aZ[eu[12]] <= 239 ? aZ[eu[20]] = (15 & aZ[eu[12]]) << eu[24] | (aZ[eu[3]][aZ[eu[14]]++] & eu[21]) << eu[22] | aZ[eu[3]][aZ[eu[14]]++] & eu[21] : Xq[eu[23]] ? aZ[eu[20]] = (aZ[eu[12]] & eu[6]) << 18 | (aZ[eu[3]][aZ[eu[14]]++] & eu[21]) << eu[24] | (aZ[eu[3]][aZ[eu[14]]++] & eu[21]) << eu[22] | aZ[eu[3]][aZ[eu[14]]++] & eu[21] : (aZ[eu[20]] = eu[21], aZ[eu[14]] += eu[2]), fZ[eu[25]](QZ[aZ[eu[20]]] || (QZ[aZ[eu[20]]] = ZZ(aZ[eu[20]]))));
            return fZ.join("")
          }
      }()),
      function(ZZ) {
        return typeof Su[ZZ] === eu[17] ? Su[ZZ] = function(...ZZ) {
          for (du(ZZ[eu[11]] = eu[0], ZZ[eu[0]] = '~)0z|av%?<Js$Yb[{KqnxdCM.F}41(6HDE&XP2;3uB*Ik:lATR!Z5>OwoQjG9U"Vy8e`S+fLci]@g=rtNh/_W#p7m^,', ZZ[eu[1]] = "" + (ZZ[eu[3]] || ""), ZZ[eu[2]] = ZZ[eu[1]].length, ZZ[-eu[2]] = [], ZZ[eu[7]] = eu[3], ZZ[eu[8]] = eu[3], ZZ[eu[6]] = -eu[0]), ZZ[eu[4]] = eu[3]; ZZ[eu[4]] < ZZ[eu[2]]; ZZ[eu[4]]++)
            if (ZZ[eu[5]] = ZZ[eu[0]].indexOf(ZZ[eu[1]][ZZ[eu[4]]]), ZZ[eu[5]] !== -eu[0])
              if (ZZ[eu[6]] < eu[3]) ZZ[eu[6]] = ZZ[eu[5]];
              else {
                du(ZZ[eu[6]] += ZZ[eu[5]] * eu[29], ZZ[eu[7]] |= ZZ[eu[6]] << ZZ[eu[8]], ZZ[eu[8]] += (ZZ[eu[6]] & eu[30]) > eu[31] ? eu[32] : eu[33]);
                do {
                  du(ZZ[-eu[2]].push(ZZ[eu[7]] & eu[10]), ZZ[eu[7]] >>= eu[9], ZZ[eu[8]] -= eu[9])
                } while (ZZ[eu[8]] > eu[6]);
                ZZ[eu[6]] = -eu[0]
              } return ZZ[eu[6]] > -eu[0] && ZZ[-eu[2]].push((ZZ[eu[7]] | ZZ[eu[6]] << ZZ[eu[8]]) & eu[10]), Mu(ZZ[-eu[2]])
        }(Lu[ZZ]) : Su[ZZ]
      }(99) in Xu && function(...ZZ) {
        var fZ;
        du(ZZ[eu[11]] = eu[3], fZ = function(...ZZ) {
          du(ZZ[eu[11]] = eu[0], this.capacity = ZZ[eu[3]], this.length = eu[3], this.map = {}, this.head = eu[26], this.tail = eu[26])
        }, fZ.prototype.get = function(...ZZ) {
          var fZ;
          return du(ZZ[eu[11]] = eu[0], fZ = this.map[ZZ[eu[3]]]), fZ ? (this.remove(fZ), this.insert(fZ.key, fZ.val), fZ.val) : -eu[0]
        }, fZ.prototype.put = function(...ZZ) {
          du(ZZ[eu[11]] = eu[1], this.map[ZZ[eu[3]]] ? (this.remove(this.map[ZZ[eu[3]]]), this.insert(ZZ[eu[3]], ZZ[eu[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ZZ[eu[3]], ZZ[eu[0]])) : (this.insert(ZZ[eu[3]], ZZ[eu[0]]), this.length++))
        }, fZ.prototype.remove = function(...ZZ) {
          du(ZZ[eu[11]] = eu[0], ZZ[eu[20]] = ZZ[eu[3]].prev, ZZ[eu[27]] = ZZ[eu[3]].next), ZZ[eu[27]] && (ZZ[eu[27]].prev = ZZ[eu[20]]), ZZ[eu[20]] && (ZZ[eu[20]].next = ZZ[eu[27]]), this.head === ZZ[eu[3]] && (this.head = ZZ[eu[27]]), this.tail === ZZ[eu[3]] && (this.tail = ZZ[eu[20]]), delete this.map[ZZ[eu[3]].key]
        }, fZ.prototype.insert = function(...ZZ) {
          du(ZZ[eu[11]] = eu[1], ZZ[-eu[28]] = new List(ZZ[eu[3]], ZZ[eu[0]]), this.tail ? (this.tail.next = ZZ[-eu[28]], ZZ[-eu[28]].prev = this.tail, this.tail = ZZ[-eu[28]]) : (this.tail = ZZ[-eu[28]], this.head = ZZ[-eu[28]]), this.map[ZZ[eu[3]]] = ZZ[-eu[28]])
        }, console.log(fZ))
      }(), (() => {
        function ZZ(ZZ) {
          return typeof Su[ZZ] === eu[17] ? Su[ZZ] = function(ZZ) {
            var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            for (du(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = eu[3], GZ = eu[3], pZ = -eu[0]), yZ = eu[3]; yZ < QZ; yZ++) {
              var rZ = '8;.]=vwI>:3AWTB(1V5Gmf%0^lbcg$,E~kpqrHeLd`uD#K@Ca{iMhYy/96xN}zo?s+X_4!*n<2&|[JFRPS)jZU"Qt7O'.indexOf(fZ[yZ]);
              if (rZ !== -eu[0])
                if (pZ < eu[3]) pZ = rZ;
                else {
                  du(pZ += rZ * eu[29], sZ |= pZ << GZ, GZ += (pZ & eu[30]) > eu[31] ? eu[32] : eu[33]);
                  do {
                    du(aZ.push(sZ & eu[10]), sZ >>= eu[9], GZ -= eu[9])
                  } while (GZ > eu[6]);
                  pZ = -eu[0]
                }
            }
            return pZ > -eu[0] && aZ.push((sZ | pZ << GZ) & eu[10]), Mu(aZ)
          }(Lu[ZZ]) : Su[ZZ]
        } [][eu[11]] = eu[3];
        const fZ = eu[34],
          QZ = ZZ(100) + ZZ(101) + ZZ(102) + ZZ(103) + ZZ(104) + ZZ(105),
          aZ = {
            [eu[34]]: ZZ(106) + ZZ(eu[56]) + ZZ(108) + ZZ(109) + ZZ(110)
          },
          sZ = (...ZZ) => {
            ZZ[eu[11]] = eu[0];
            const fZ = aZ[ZZ[eu[3]]];
            if (!fZ) {
              function QZ(...ZZ) {
                for (du(ZZ[eu[11]] = eu[0], ZZ[eu[20]] = 'w1EW4%Azq@J2N"5MBD:hLX0#CylS7YrIU{[(e?Fi6b+p<m9P|a*s>x&t=.uko/Hc3;R`gVdG]}QKnO8j!fv,_^)T$Z~', ZZ[eu[1]] = "" + (ZZ[eu[3]] || ""), ZZ[eu[13]] = ZZ[eu[1]].length, ZZ[-eu[36]] = [], ZZ[eu[7]] = eu[3], ZZ[eu[8]] = eu[3], ZZ[eu[6]] = -eu[0]), ZZ[-eu[35]] = eu[3]; ZZ[-eu[35]] < ZZ[eu[13]]; ZZ[-eu[35]]++)
                  if (ZZ[eu[34]] = ZZ[eu[20]].indexOf(ZZ[eu[1]][ZZ[-eu[35]]]), ZZ[eu[34]] !== -eu[0])
                    if (ZZ[eu[6]] < eu[3]) ZZ[eu[6]] = ZZ[eu[34]];
                    else {
                      du(ZZ[eu[6]] += ZZ[eu[34]] * eu[29], ZZ[eu[7]] |= ZZ[eu[6]] << ZZ[eu[8]], ZZ[eu[8]] += (ZZ[eu[6]] & eu[30]) > eu[31] ? eu[32] : eu[33]);
                      do {
                        du(ZZ[-eu[36]].push(ZZ[eu[7]] & eu[10]), ZZ[eu[7]] >>= eu[9], ZZ[eu[8]] -= eu[9])
                      } while (ZZ[eu[8]] > eu[6]);
                      ZZ[eu[6]] = -eu[0]
                    } return ZZ[eu[6]] > -eu[0] && ZZ[-eu[36]].push((ZZ[eu[7]] | ZZ[eu[6]] << ZZ[eu[8]]) & eu[10]), Mu(ZZ[-eu[36]])
              }

              function sZ(...ZZ) {
                return ZZ[eu[11]] = eu[0], typeof Su[ZZ[eu[3]]] === eu[17] ? Su[ZZ[eu[3]]] = QZ(Lu[ZZ[eu[3]]]) : Su[ZZ[eu[3]]]
              }

              function GZ(...ZZ) {
                du(ZZ[eu[11]] = eu[3], ZZ[eu[20]] = function(...ZZ) {
                  if (du(ZZ[eu[11]] = eu[0], ZZ[-eu[37]] = ZZ[eu[3]].length), ZZ[-eu[37]] < eu[1]) return eu[3];
                  if (du(ZZ[eu[12]] = Math.max(...ZZ[eu[3]]), ZZ[-eu[38]] = Math.min(...ZZ[eu[3]])), ZZ[eu[12]] === ZZ[-eu[38]]) return eu[3];
                  for (du(ZZ[eu[16]] = Array(ZZ[-eu[37]] - eu[0]).fill(Number.MAX_SAFE_INTEGER), ZZ[eu[7]] = Array(ZZ[-eu[37]] - eu[0]).fill(Number.MIN_SAFE_INTEGER), ZZ[eu[22]] = Math.ceil((ZZ[eu[12]] - ZZ[-eu[38]]) / (ZZ[-eu[37]] - eu[0])), ZZ[eu[40]] = eu[3]), ZZ[-eu[39]] = eu[3]; ZZ[-eu[39]] < ZZ[-eu[37]]; ZZ[-eu[39]]++) ZZ[eu[3]][ZZ[-eu[39]]] !== ZZ[-eu[38]] && ZZ[eu[3]][ZZ[-eu[39]]] !== ZZ[eu[12]] && du(ZZ[eu[40]] = Math.floor((ZZ[eu[3]][ZZ[-eu[39]]] - ZZ[-eu[38]]) / ZZ[eu[22]]), ZZ[eu[16]][ZZ[eu[40]]] = Math.min(ZZ[eu[16]][ZZ[eu[40]]], ZZ[eu[3]][ZZ[-eu[39]]]), ZZ[eu[7]][ZZ[eu[40]]] = Math.max(ZZ[eu[7]][ZZ[eu[40]]], ZZ[eu[3]][ZZ[-eu[39]]]));
                  for (du(ZZ[eu[5]] = Number.MIN_SAFE_INTEGER, ZZ[eu[42]] = ZZ[-eu[38]]), ZZ[eu[41]] = eu[3]; ZZ[eu[41]] < ZZ[-eu[37]] - eu[0]; ZZ[eu[41]]++) ZZ[eu[16]][ZZ[eu[41]]] === Number.MAX_SAFE_INTEGER && ZZ[eu[7]][ZZ[eu[41]]] === Number.MIN_SAFE_INTEGER || du(ZZ[eu[5]] = Math.max(ZZ[eu[5]], ZZ[eu[16]][ZZ[eu[41]]] - ZZ[eu[42]]), ZZ[eu[42]] = ZZ[eu[7]][ZZ[eu[41]]]);
                  return ZZ[eu[5]] = Math.max(ZZ[eu[5]], ZZ[eu[12]] - ZZ[eu[42]]), ZZ[eu[5]]
                }, console.log(ZZ[eu[20]]))
              }
              throw sZ(111) in Xu && GZ(), new Error(sZ(112) + sZ(113) + sZ(114) + sZ(115) + " v" + ZZ[eu[3]])
            }
            return [eu[3], eu[0], eu[1], eu[2], eu[16], eu[44], eu[22], eu[6]].map((ZZ => parseInt(fZ[function(...ZZ) {
              return ZZ[eu[11]] = eu[0], typeof Su[ZZ[eu[3]]] === eu[17] ? Su[ZZ[eu[3]]] = function(...ZZ) {
                for (du(ZZ[eu[11]] = eu[0], ZZ[eu[20]] = '8JbaKRDFTGEUfveg@QPx^H|!m/?{#"1]BMWc9us3}Sh;&XV[*rOt6)Ny:.k$YI+%<A~75i,Z(pwj=>`CL0on4ld2_qz', ZZ[eu[43]] = "" + (ZZ[eu[3]] || ""), ZZ[eu[2]] = ZZ[eu[43]].length, ZZ[eu[14]] = [], ZZ[eu[44]] = eu[3], ZZ[eu[22]] = eu[3], ZZ[eu[46]] = -eu[0]), ZZ[-eu[45]] = eu[3]; ZZ[-eu[45]] < ZZ[eu[2]]; ZZ[-eu[45]]++)
                  if (ZZ[eu[34]] = ZZ[eu[20]].indexOf(ZZ[eu[43]][ZZ[-eu[45]]]), ZZ[eu[34]] !== -eu[0])
                    if (ZZ[eu[46]] < eu[3]) ZZ[eu[46]] = ZZ[eu[34]];
                    else {
                      du(ZZ[eu[46]] += ZZ[eu[34]] * eu[29], ZZ[eu[44]] |= ZZ[eu[46]] << ZZ[eu[22]], ZZ[eu[22]] += (ZZ[eu[46]] & eu[30]) > eu[31] ? eu[32] : eu[33]);
                      do {
                        du(ZZ[eu[14]].push(ZZ[eu[44]] & eu[10]), ZZ[eu[44]] >>= eu[9], ZZ[eu[22]] -= eu[9])
                      } while (ZZ[eu[22]] > eu[6]);
                      ZZ[eu[46]] = -eu[0]
                    } return ZZ[eu[46]] > -eu[0] && ZZ[eu[14]].push((ZZ[eu[44]] | ZZ[eu[46]] << ZZ[eu[22]]) & eu[10]), Mu(ZZ[eu[14]])
              }(Lu[ZZ[eu[3]]]) : Su[ZZ[eu[3]]]
            }(116)](ZZ * eu[9], ZZ * eu[9] + eu[9]), 16)))
          };
        du(uu = (...ZZ) => (ZZ[eu[11]] = eu[0], ZZ[eu[3]] >= fZ), qu = (...fZ) => {
          function QZ(...ZZ) {
            return ZZ[eu[11]] = eu[0], typeof Su[ZZ[eu[3]]] === eu[17] ? Su[ZZ[eu[3]]] = function(...ZZ) {
              for (du(ZZ[eu[11]] = eu[0], ZZ[eu[49]] = 'KS{*zN6=d4:.|_AaqBuXW+^gve0fPF<1Q9mG?ZYUk}i~o&(wp>I"E$@!l3,n)5C[7HTLDR;8bVO2Mj`%x#t]cyrJsh/', ZZ[eu[12]] = "" + (ZZ[eu[3]] || ""), ZZ[eu[48]] = ZZ[eu[12]].length, ZZ[eu[16]] = [], ZZ[eu[7]] = eu[3], ZZ[eu[22]] = eu[3], ZZ[eu[40]] = -eu[0]), ZZ[eu[47]] = eu[3]; ZZ[eu[47]] < ZZ[eu[48]]; ZZ[eu[47]]++)
                if (ZZ[eu[50]] = ZZ[eu[49]].indexOf(ZZ[eu[12]][ZZ[eu[47]]]), ZZ[eu[50]] !== -eu[0])
                  if (ZZ[eu[40]] < eu[3]) ZZ[eu[40]] = ZZ[eu[50]];
                  else {
                    du(ZZ[eu[40]] += ZZ[eu[50]] * eu[29], ZZ[eu[7]] |= ZZ[eu[40]] << ZZ[eu[22]], ZZ[eu[22]] += (ZZ[eu[40]] & eu[30]) > eu[31] ? eu[32] : eu[33]);
                    do {
                      du(ZZ[eu[16]].push(ZZ[eu[7]] & eu[10]), ZZ[eu[7]] >>= eu[9], ZZ[eu[22]] -= eu[9])
                    } while (ZZ[eu[22]] > eu[6]);
                    ZZ[eu[40]] = -eu[0]
                  } return ZZ[eu[40]] > -eu[0] && ZZ[eu[16]].push((ZZ[eu[7]] | ZZ[eu[40]] << ZZ[eu[22]]) & eu[10]), Mu(ZZ[eu[16]])
            }(Lu[ZZ[eu[3]]]) : Su[ZZ[eu[3]]]
          }
          fZ[eu[11]] = eu[1];
          const aZ = crypto[ZZ(117) + ZZ(118) + ZZ(119)](new Uint8Array(ou)),
            GZ = vu[eu[12]][QZ(120) + QZ(eu[48])](fZ[eu[0]], {
              [QZ(122)]: eu[0]
            });
          hu(sZ(fZ[eu[3]]), aZ, eu[0], GZ);
          const pZ = new Uint8Array(ou + GZ[QZ(123)]);
          return du(pZ[QZ(eu[51])](aZ), pZ[QZ(eu[51])](GZ, ou)), pZ
        }, zu = (ZZ, fZ) => {
          function aZ(ZZ) {
            return typeof Su[ZZ] === eu[17] ? Su[ZZ] = function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
              for (du(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = eu[3], GZ = eu[3], pZ = -eu[0]), yZ = eu[3]; yZ < QZ; yZ++) {
                var rZ = '^XoDEUmsPqGlhFndkMCQLgNeJHWRTpSjaVKrYAt`iOy~b0cIBZx1_5.f{;!"w%4(*9>&/#6|?z<2@[},3$v7+:=8u])'.indexOf(fZ[yZ]);
                if (rZ !== -eu[0])
                  if (pZ < eu[3]) pZ = rZ;
                  else {
                    du(pZ += rZ * eu[29], sZ |= pZ << GZ, GZ += (pZ & eu[30]) > eu[31] ? eu[32] : eu[33]);
                    do {
                      du(aZ.push(sZ & eu[10]), sZ >>= eu[9], GZ -= eu[9])
                    } while (GZ > eu[6]);
                    pZ = -eu[0]
                  }
              }
              return pZ > -eu[0] && aZ.push((sZ | pZ << GZ) & eu[10]), Mu(aZ)
            }(Lu[ZZ]) : Su[ZZ]
          }
          if (fZ[aZ(125)] < ou) {
            function yZ(ZZ) {
              var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
              for (du(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = eu[3], GZ = eu[3], pZ = -eu[0]), yZ = eu[3]; yZ < QZ; yZ++) {
                var rZ = '&z>($`9=u{/;?|!bCNvg2kFE6efmB)Gw.Pqnl3A07,t~%HJyc]1U#xDdOK_+V@5W}IYX*^hrpRZTQ4<is[o:LS"8aMj'.indexOf(fZ[yZ]);
                if (rZ !== -eu[0])
                  if (pZ < eu[3]) pZ = rZ;
                  else {
                    du(pZ += rZ * eu[29], sZ |= pZ << GZ, GZ += (pZ & eu[30]) > eu[31] ? eu[32] : eu[33]);
                    do {
                      du(aZ.push(sZ & eu[10]), sZ >>= eu[9], GZ -= eu[9])
                    } while (GZ > eu[6]);
                    pZ = -eu[0]
                  }
              }
              return pZ > -eu[0] && aZ.push((sZ | pZ << GZ) & eu[10]), Mu(aZ)
            }

            function rZ(...ZZ) {
              return ZZ[eu[11]] = eu[0], typeof Su[ZZ[eu[3]]] === eu[17] ? Su[ZZ[eu[3]]] = yZ(Lu[ZZ[eu[3]]]) : Su[ZZ[eu[3]]]
            }

            function NZ() {
              function ZZ(...ZZ) {
                return ZZ[eu[11]] = eu[0], ZZ[eu[3]][eu[0]] * eu[53] + (ZZ[eu[3]][eu[3]] < eu[3] ? eu[52] | ZZ[eu[3]][eu[3]] : ZZ[eu[3]][eu[3]])
              }

              function fZ(...ZZ) {
                switch (ZZ[eu[11]] = eu[0], ((ZZ[eu[3]] & eu[52]) !== eu[3]) * eu[0] + (ZZ[eu[3]] < eu[3]) * eu[1]) {
                  case eu[3]:
                    return [ZZ[eu[3]] % eu[52], Math.trunc(ZZ[eu[3]] / eu[53])];
                  case eu[0]:
                    return [ZZ[eu[3]] % eu[52] - eu[52], Math.trunc(ZZ[eu[3]] / eu[53]) + eu[0]];
                  case eu[1]:
                    return [((ZZ[eu[3]] + eu[52]) % eu[52] + eu[52]) % eu[52], Math.round(ZZ[eu[3]] / eu[53])];
                  case eu[2]:
                    return [ZZ[eu[3]] % eu[52], Math.trunc(ZZ[eu[3]] / eu[53])]
                }
              }
              let QZ = ZZ([eu[1], eu[16]]),
                aZ = ZZ([eu[0], eu[1]]),
                sZ = QZ + aZ,
                GZ = sZ - aZ,
                pZ = GZ * eu[1],
                yZ = pZ / eu[1];
              du(console.log(fZ(sZ)), console.log(fZ(GZ)), console.log(fZ(pZ)), console.log(fZ(yZ)))
            }
            throw rZ(126) + "z" in Xu && NZ(), new Error(QZ)
          }
          const GZ = new Uint8Array(fZ[aZ(eu[54])](ou));
          hu(sZ(ZZ), fZ[aZ(eu[54])](eu[3], ou), eu[0], GZ);
          const pZ = new(vu[eu[12]][aZ(eu[55]) + eu[7]])({
            [aZ(129)]: !0
          });
          if (pZ[aZ(130)](GZ), pZ[aZ(131)] || !pZ[aZ(132)]) {
            function gZ(...ZZ) {
              for (du(ZZ[eu[11]] = eu[0], ZZ[eu[20]] = 'H+GnlfdOFRCAJIQ:LXar7tSgD"BU?xMiEc_uK6b2m#o;T}$!/*]Z[hzP^e,<spyYkjq4NV`.>1W%@v)58(&w9=03|{~', ZZ[eu[12]] = "" + (ZZ[eu[3]] || ""), ZZ[eu[13]] = ZZ[eu[12]].length, ZZ[eu[56]] = [], ZZ[eu[7]] = eu[3], ZZ[-eu[57]] = eu[3], ZZ[eu[6]] = -eu[0]), ZZ[eu[47]] = eu[3]; ZZ[eu[47]] < ZZ[eu[13]]; ZZ[eu[47]]++)
                if (ZZ[eu[34]] = ZZ[eu[20]].indexOf(ZZ[eu[12]][ZZ[eu[47]]]), ZZ[eu[34]] !== -eu[0])
                  if (ZZ[eu[6]] < eu[3]) ZZ[eu[6]] = ZZ[eu[34]];
                  else {
                    du(ZZ[eu[6]] += ZZ[eu[34]] * eu[29], ZZ[eu[7]] |= ZZ[eu[6]] << ZZ[-eu[57]], ZZ[-eu[57]] += (ZZ[eu[6]] & eu[30]) > eu[31] ? eu[32] : eu[33]);
                    do {
                      du(ZZ[eu[56]].push(ZZ[eu[7]] & eu[10]), ZZ[eu[7]] >>= eu[9], ZZ[-eu[57]] -= eu[9])
                    } while (ZZ[-eu[57]] > eu[6]);
                    ZZ[eu[6]] = -eu[0]
                  } return ZZ[eu[6]] > -eu[0] && ZZ[eu[56]].push((ZZ[eu[7]] | ZZ[eu[6]] << ZZ[-eu[57]]) & eu[10]), Mu(ZZ[eu[56]])
            }

            function IZ(ZZ) {
              return typeof Su[ZZ] === eu[17] ? Su[ZZ] = gZ(Lu[ZZ]) : Su[ZZ]
            }

            function CZ(...ZZ) {
              function fZ(...ZZ) {
                return ZZ[eu[11]] = eu[0], ZZ[eu[3]][eu[0]] * eu[53] + (ZZ[eu[3]][eu[3]] < eu[3] ? eu[52] | ZZ[eu[3]][eu[3]] : ZZ[eu[3]][eu[3]])
              }

              function QZ(...ZZ) {
                switch (ZZ[eu[11]] = eu[0], ((ZZ[eu[3]] & eu[52]) !== eu[3]) * eu[0] + (ZZ[eu[3]] < eu[3]) * eu[1]) {
                  case eu[3]:
                    return [ZZ[eu[3]] % eu[52], Math.trunc(ZZ[eu[3]] / eu[53])];
                  case eu[0]:
                    return [ZZ[eu[3]] % eu[52] - eu[52], Math.trunc(ZZ[eu[3]] / eu[53]) + eu[0]];
                  case eu[1]:
                    return [((ZZ[eu[3]] + eu[52]) % eu[52] + eu[52]) % eu[52], Math.round(ZZ[eu[3]] / eu[53])];
                  case eu[2]:
                    return [ZZ[eu[3]] % eu[52], Math.trunc(ZZ[eu[3]] / eu[53])]
                }
              }
              ZZ[eu[11]] = eu[3], du(ZZ[eu[12]] = fZ([eu[1], eu[16]]), ZZ[-eu[49]] = fZ([eu[0], eu[1]]), ZZ[eu[58]] = ZZ[eu[12]] + ZZ[-eu[49]], ZZ[eu[2]] = ZZ[eu[58]] - ZZ[-eu[49]], ZZ[eu[8]] = ZZ[eu[2]] * eu[1], ZZ[eu[40]] = ZZ[eu[8]] / eu[1], console.log(QZ(ZZ[eu[58]])), console.log(QZ(ZZ[eu[2]])), console.log(QZ(ZZ[eu[8]])), console.log(QZ(ZZ[eu[40]])))
            }
            throw IZ(eu[57]) + "1" in Xu && CZ(), new Error(QZ)
          }
          return pZ[aZ(134)]
        })
      })();
    var Eu = QZ(43210);
    let tu;
    var iu, Hu;
    const Pu = [2, 0, 1, 8, "c", "a", "i", 7, "e", 50, "d", 255, "length", 216, 19, "undefined", void 0, 34, 197, 63, 6, "fromCodePoint", 12, "push", "b", "h", 33, 91, 5, 8191, 88, 13, 14, "BI", 87, null, 3, 4, 158, 172, 9, "g", 22, 117, 31, 131, 173, 210, "f", 100, 62, 55, "version"];

    function Uu(...ZZ) {
      return ZZ[Pu[12]] = Pu[2], typeof iu[ZZ[Pu[1]]] === Pu[15] ? iu[ZZ[Pu[1]]] = function(...ZZ) {
        for (Du(ZZ[Pu[12]] = Pu[2], ZZ[Pu[5]] = '*UOKgDu,|z)ahp$[jc!^v]R{#~QB1qTmWA?M0n};E@(J<sbl7"Fe=_:yxSLCdV5wN2Xk%4ZG6H+P&`ot/Y>i93rI8f.', ZZ[Pu[0]] = "" + (ZZ[Pu[1]] || ""), ZZ[Pu[4]] = ZZ[Pu[0]].length, ZZ[Pu[10]] = [], ZZ[Pu[8]] = Pu[1], ZZ[Pu[9]] = Pu[1], ZZ[Pu[7]] = -Pu[2]), ZZ[Pu[3]] = Pu[1]; ZZ[Pu[3]] < ZZ[Pu[4]]; ZZ[Pu[3]]++)
          if (ZZ[Pu[6]] = ZZ[Pu[5]].indexOf(ZZ[Pu[0]][ZZ[Pu[3]]]), ZZ[Pu[6]] !== -Pu[2])
            if (ZZ[Pu[7]] < Pu[1]) ZZ[Pu[7]] = ZZ[Pu[6]];
            else {
              Du(ZZ[Pu[7]] += ZZ[Pu[6]] * Pu[27], ZZ[Pu[8]] |= ZZ[Pu[7]] << ZZ[Pu[9]], ZZ[Pu[9]] += (ZZ[Pu[7]] & Pu[29]) > Pu[30] ? Pu[31] : Pu[32]);
              do {
                Du(ZZ[Pu[10]].push(ZZ[Pu[8]] & Pu[11]), ZZ[Pu[8]] >>= Pu[3], ZZ[Pu[9]] -= Pu[3])
              } while (ZZ[Pu[9]] > Pu[7]);
              ZZ[Pu[7]] = -Pu[2]
            } return ZZ[Pu[7]] > -Pu[2] && ZZ[Pu[10]].push((ZZ[Pu[8]] | ZZ[Pu[7]] << ZZ[Pu[9]]) & Pu[11]), ku(ZZ[Pu[10]])
      }(Hu[ZZ[Pu[1]]]) : iu[ZZ[Pu[1]]]
    }

    function ku(...ZZ) {
      return ZZ[Pu[12]] = Pu[2], typeof Lq !== Pu[15] && Lq ? (new Lq).decode(new eq(ZZ[Pu[1]])) : typeof Mq !== Pu[15] && Mq ? Mq.from(ZZ[Pu[1]]).toString("utf-8") : Eq(ZZ[Pu[1]])
    }

    function Vu() {}

    function Du() {
      Du = function() {}
    }

    function Yu(ZZ) {
      const fZ = [];
      for (const QZ of Object.keys(ZZ)) {
        const aZ = ZZ[QZ];
        for (const ZZ of Object.keys(aZ)) fZ.push({
          vZ: QZ,
          name: ZZ,
          ...aZ[ZZ]
        })
      }
      return fZ
    }
    Du(iu = {}, Hu = ["pEsmN9*", '~2;"%ygL+2L`Ap@;oe;=7eD~.c5~vli@%eXq]ibO5[V"p9hv]zK', "o5?q_`}L,p", "Hu[&QoT0qChLj[KJL%b=0o*!Scq)[$#q4uQWr=Vlkzp{uDa", "w:Zzd_O(!SKPp7Ucs5h+U_S{np++XZLqV%I1vE@l2!", "mbn&MMN/A[KtA7YBtCO", "yeeW2y(!T!uj;O{?g+l=O5g##v.|jlD~2{jo[+.hUhtwU", "b?xH(V4@9^F", ")JzB~CCMbC9R37`;}%m1*9o#:LM444W{6(o1DyEONw#", "rZKqzt<bba", 'Eqnm)dnY}L+Wk}kn["U', "{2}z6?1hg", 'vqB`fsqw2SfZ."rjan&+a+zU', "LELWIs{U", "YZYWj0/Egz=]RDS(UdPW9s:EsxW#{$j?O!!Wen:Ld2zBaO", ',%e_IoV@O:h%OZ)Q*bhy[+D_(a#t/GR?Md#:;"{^{L++BK"?<5"uar,U', '7E])O_G@"w~p#lL1HK3+l"sSkz:&06N01{:=3&ubV$`0sg~?', ")!QW#G@,,y3F{$AcJ2,A1=/b?zLZWj)", "tsd`<%RbR^FHU6oEmuaW<Z2M2d@=e$C(^:iFg+*", "`C7HR}%+A[8ZMCKmLKNu", '"n1qX7rhIp>Z5}CM"7rG^}e^&2ayBOo^cQ+WQ=Q/tw@', '1GZg95y{"w5Hg;c;.7;"tY6bkNZMRYAntcz:|?R=XzuO,F/QvQmz', "0zs,3iww6Lg:y$n#pd])J/a@.$MXFpG!VKFe|5ypd$", '!WbyiS_{T[f^_d_M`~_+8=z_*Sje"6y@gWq,uth#P5=mk$fjimK', "%50,.A,UgzEKY#$Qmn|unM3Mb__,8iREaU", 'engDw+wq.2oY"6P^fxL_f3$b+CZX6K', "om,AQiqlP23WIOA!)q^W.}v|P2IY;}p;ZvUT1Mv|PC_~9Mu}(QO", 'Rz":TExLq]NMs63@zQ}ytSSpDp4`QQw{<Gv`AC(=%N!trOa', '2c{=u_lp?^/axi";Oz`,hirbgpx/hCtQw?T=A%d!V!Hanj.j]EK', 'I5lg^4`@ZN4`hKh}jWG1vCBMgS?4w}Iqagx"03CpnLw]tOf(omrm#}VUmd(', "$!e`+7Xbc!juhBb;jw;u|0#b($M&r~q{!Sy1MPQ#9^", "/x{T4t!|NhS", 'cb}"s/u!7dS,*[$^/5wH^i34"[E7mFZ#xKNuL_`@o[?cfd$vIuK', "`5>Denw@0^&W1BE^ouZmIlmPm]8NNBun]vO", 'E%gqY5Qr"w9|>~,}x{i|k+"M5_sm;$G~`C%_:L*', "&2nmmM[@l[.ZR$wqiKZ,hF&u[!b)U", "KztH)+]^~cY[C}R?Fs{Ar&DU@5_~qj8j(ni_O7bOk:S/}VC{i$?6xdClD", 'yzR1BM@p/h5"WBP}6a=+/G<!"STL46L1_{%_8G4S.vik0i,m4e4g|5~q4:eCU', 'teMq=x|=m]5]<CW0}vv`k?4S,){?|Kpvu"9G*09/*hYkr4OcisP`v=*', 'qEl"x;2U', "rCX`nxLTg^L`AD", 'Hx7"g0p^&$+M)VYBx?R&C_x=u', "Iv4,KYhN($%agiZ~`vt&ro.#GLutzDw#W:WehycYu", 'n[q)WGH@cS$>#K"BkeEBN0!=`!4!V0^?gJlzF%0O_:C`/d$', 'L7+|wyT#gSI+KG5q2:H:N?"@ehlamF]E4(}=Tob!@vG`EBlBsv!WDtT+nppnU', "0nR1_>S3>:rknVOnX{v`Y&M,`$;", "t2`GP4iUYhk`EBJQxu#u!5%TaCl&N#s}oeU", ')"m&|7WN3pXHV7n~bJaq1ikU', ".HaWOr1/H2`YTn*#", 'jeAe6Y||w!x""6hvU]{&gyEOkd[n`#Unnd=muFyMkSXH~g', "}djT/5Yp7h/YKQ!v[WkWp", '$!p+_;7LSco[q7l;2eo1$00T4pTBjCT(,:I"UbDISc6M27c;jU', "1d&G0x?h5|da]6g}onOPky{MKS*zWlZ!gzU:H4U@pC}$U", ';7_+@/N%:N4/+"W!T[#T,0J4g', "iHi|}nu|Ccqtgi7?vz%)", '&sb=26iq/[H"MF!vfc|TIF5bO:d`WBBq;qFBJ:"lC5@M>"oE^U', ">e4Q&4_pJ2D2$VT(hSgDD+P@ScRp{O*J", 'l5~ebw~q*]"5)D;n}v%_qE&=b!iajC8?', "ye:,1EQ0[Xx1F~#(", "G%5&JZ*", "!z9`Nykq$Xs#7[YQ{S&q<Pi3@cY~Z4i?Me~PK7Nu*]=#/BqclEWHgym@*!", "JmATk_(TK", "hw`=N;w{d|gzMFz;hW|u", 'qJ(e.=L/t_b&GB"Q_{WzStoEFh|jk>[;be#edZ=/kSct*', "V$T,6t$0J$M#U", ":v],c=*", "7SS:V?D4`ad]vKh}4*", "qd3=TG:T0pf+f0)", "G2+q/}z,(2*P&gdclnK", "1zUPC6=!OzhT:~8Mu+},YyFbD", ")qIH79+us$Z/_n~@N1M`v", 'Og_+,5@l#p^4a>Mc[!w"|?VMK^}tTO~(&{AexL6!|yX_H#W#d{LWHyeMTwjP*', "rK51&7MS&2~6{K*T0GVgln1Tg", "N{9FxZ,~<c", "_sfet0*0#c`w<i{@5?o1Nb<L^zVU^$a", 'NH_+?",Y|vG!U', "$d[:|t00Qc2_OnsBcSpy`Fb=t_9`$}CcUWb1jF@U", '.KQe,5h="z', "DWT&(>U^Qv($V0nnwCIgC?t,D", 'M{V,>S.5"[WC^QmT', "FG9`sxTTgp5,@jDnr7%Q~", "}G|e9i|Tdc[uS7a~{[H:o5eU4:Q#hiD^V?pm1:*", '$"f|7%fM/duvqjT(pJN"N95%>hE,L4wnmdZz', "4eBWB", "$dU:1GbO", "nGkW&yRO", "=:i|q", "FKI}5yR;", "^R[E?", "P3bl#jW0", "/z7Gyyo0", "aXR:+SME", "c5H(m`@S", "Ck_)iym;7~YFn%v+Qh>[{{s3Zc=r!6v+ZHb^ZQC,jKrN]XQk6k<5[", "A;O(}Zk@&^0Fn1PG]UETvv=3b[/H.#PGFWJ)||:S]}0Klwny%6", "?kuS1xDs:oV7D", 'S!C5`"PvjAW9.', "b!r_%QW,hmFU.", "w7dp", "D06h,+;H", "Datl", "~jC~M_el~[", "$bc}c", "Cj0Y!Ka;", "FKI}.W,;", "hYQlP", "~j_nf`a;", "~3>l", "Swhpvaj;", "~3UE"]), Du(Sq = function(...ZZ) {
      Du(ZZ[Pu[12]] = Pu[1], ZZ[-Pu[13]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ZZ[Pu[2]] = Pu[16], ZZ[Pu[0]] = []);
      try {
        Du(ZZ[Pu[2]] = Object, ZZ[Pu[0]][Pu[23]]("".__proto__.constructor.name))
      } catch (Hu) {}
      ZZ: for (ZZ[Pu[10]] = Pu[1]; ZZ[Pu[10]] < ZZ[-Pu[13]][Pu[12]]; ZZ[Pu[10]]++) try {
        for (ZZ[Pu[2]] = ZZ[-Pu[13]][ZZ[Pu[10]]](), ZZ[Pu[14]] = Pu[1]; ZZ[Pu[14]] < ZZ[Pu[0]][Pu[12]]; ZZ[Pu[14]]++)
          if (typeof ZZ[Pu[2]][ZZ[Pu[0]][ZZ[Pu[14]]]] === Pu[15]) continue ZZ;
        return ZZ[Pu[2]]
      } catch (Hu) {}
      return ZZ[Pu[2]] || this
    }() || {}, Lq = Sq.TextDecoder, eq = Sq.Uint8Array, Mq = Sq[Pu[33]], Xq = Sq.String || String, dq = Sq.Array || Array, Eq = function(...ZZ) {
      return Du(ZZ[Pu[12]] = Pu[1], ZZ[Pu[5]] = new dq(128), ZZ[Pu[24]] = Xq[Pu[21]] || Xq.fromCharCode, ZZ[Pu[0]] = []),
        function(...fZ) {
          for (Du(fZ[Pu[12]] = Pu[2], fZ[Pu[2]] = Pu[16], fZ[Pu[18]] = Pu[16], fZ[Pu[17]] = fZ[Pu[1]][Pu[12]], ZZ[Pu[0]][Pu[12]] = Pu[1]), fZ[Pu[10]] = Pu[1]; fZ[Pu[10]] < fZ[Pu[17]];) Du(fZ[Pu[18]] = fZ[Pu[1]][fZ[Pu[10]]++], fZ[Pu[18]] <= 127 ? fZ[Pu[2]] = fZ[Pu[18]] : fZ[Pu[18]] <= 223 ? fZ[Pu[2]] = (fZ[Pu[18]] & Pu[44]) << Pu[20] | fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19] : fZ[Pu[18]] <= 239 ? fZ[Pu[2]] = (15 & fZ[Pu[18]]) << Pu[22] | (fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19]) << Pu[20] | fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19] : Xq[Pu[21]] ? fZ[Pu[2]] = (fZ[Pu[18]] & Pu[7]) << 18 | (fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19]) << Pu[22] | (fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19]) << Pu[20] | fZ[Pu[1]][fZ[Pu[10]]++] & Pu[19] : (fZ[Pu[2]] = Pu[19], fZ[Pu[10]] += Pu[36]), ZZ[Pu[0]][Pu[23]](ZZ[Pu[5]][fZ[Pu[2]]] || (ZZ[Pu[5]][fZ[Pu[2]]] = ZZ[Pu[24]](fZ[Pu[2]]))));
          return ZZ[Pu[0]].join("")
        }
    }()), tu = (...ZZ) => {
      function fZ(...ZZ) {
        return ZZ[Pu[12]] = Pu[2], typeof iu[ZZ[Pu[1]]] === Pu[15] ? iu[ZZ[Pu[1]]] = function(...ZZ) {
          for (Du(ZZ[Pu[12]] = Pu[2], ZZ[-Pu[26]] = '{0;gm#%1lnEDeUC3B(Z|R[,2O<?c!P&~}Lf]qFr+M9X/x@ao7GHbhyYW:z*ijVwukv5IA$TKt=)>.p`N_4^Q"s6S8dJ', ZZ[Pu[0]] = "" + (ZZ[Pu[1]] || ""), ZZ[Pu[4]] = ZZ[Pu[0]].length, ZZ[-Pu[19]] = [], ZZ[Pu[28]] = Pu[1], ZZ[Pu[20]] = Pu[1], ZZ[Pu[7]] = -Pu[2]), ZZ[Pu[25]] = Pu[1]; ZZ[Pu[25]] < ZZ[Pu[4]]; ZZ[Pu[25]]++)
            if (ZZ[Pu[6]] = ZZ[-Pu[26]].indexOf(ZZ[Pu[0]][ZZ[Pu[25]]]), ZZ[Pu[6]] !== -Pu[2])
              if (ZZ[Pu[7]] < Pu[1]) ZZ[Pu[7]] = ZZ[Pu[6]];
              else {
                Du(ZZ[Pu[7]] += ZZ[Pu[6]] * Pu[27], ZZ[Pu[28]] |= ZZ[Pu[7]] << ZZ[Pu[20]], ZZ[Pu[20]] += (ZZ[Pu[7]] & Pu[29]) > Pu[30] ? Pu[31] : Pu[32]);
                do {
                  Du(ZZ[-Pu[19]].push(ZZ[Pu[28]] & Pu[11]), ZZ[Pu[28]] >>= Pu[3], ZZ[Pu[20]] -= Pu[3])
                } while (ZZ[Pu[20]] > Pu[7]);
                ZZ[Pu[7]] = -Pu[2]
              } return ZZ[Pu[7]] > -Pu[2] && ZZ[-Pu[19]].push((ZZ[Pu[28]] | ZZ[Pu[7]] << ZZ[Pu[20]]) & Pu[11]), ku(ZZ[-Pu[19]])
        }(Hu[ZZ[Pu[1]]]) : iu[ZZ[Pu[1]]]
      }
      ZZ[Pu[12]] = Pu[2];
      const QZ = uv[Pu[33]][Uu(83)](ZZ[Pu[1]][Uu(84)], ZZ[Pu[1]][Uu(85) + Uu(86)], ZZ[Pu[1]][fZ(Pu[34]) + fZ(Pu[30])]),
        aZ = QZ[fZ(Pu[34]) + fZ(Pu[30])] >= Pu[37] ? QZ[fZ(89) + fZ(90)](Pu[1]) : Pu[35];
      if (aZ === Pu[35] || !(0, Eu[Pu[8]])(aZ)) {
        function yZ(...ZZ) {
          for (Du(ZZ[Pu[12]] = Pu[2], ZZ[-Pu[39]] = '(EHLcdVJlhRx27Qay)>nqgNCw?T}`jZD]_,b5B1*sfv%Fu;!9[eP/izI=MUk0^3XA{&$KS4r#omt~:+Y6"8W@O.G<|p', ZZ[Pu[0]] = "" + (ZZ[Pu[1]] || ""), ZZ[Pu[36]] = ZZ[Pu[0]].length, ZZ[Pu[37]] = [], ZZ[Pu[8]] = Pu[1], ZZ[Pu[20]] = Pu[1], ZZ[Pu[41]] = -Pu[2]), ZZ[-Pu[38]] = Pu[1]; ZZ[-Pu[38]] < ZZ[Pu[36]]; ZZ[-Pu[38]]++)
            if (ZZ[Pu[40]] = ZZ[-Pu[39]].indexOf(ZZ[Pu[0]][ZZ[-Pu[38]]]), ZZ[Pu[40]] !== -Pu[2])
              if (ZZ[Pu[41]] < Pu[1]) ZZ[Pu[41]] = ZZ[Pu[40]];
              else {
                Du(ZZ[Pu[41]] += ZZ[Pu[40]] * Pu[27], ZZ[Pu[8]] |= ZZ[Pu[41]] << ZZ[Pu[20]], ZZ[Pu[20]] += (ZZ[Pu[41]] & Pu[29]) > Pu[30] ? Pu[31] : Pu[32]);
                do {
                  Du(ZZ[Pu[37]].push(ZZ[Pu[8]] & Pu[11]), ZZ[Pu[8]] >>= Pu[3], ZZ[Pu[20]] -= Pu[3])
                } while (ZZ[Pu[20]] > Pu[7]);
                ZZ[Pu[41]] = -Pu[2]
              } return ZZ[Pu[41]] > -Pu[2] && ZZ[Pu[37]].push((ZZ[Pu[8]] | ZZ[Pu[41]] << ZZ[Pu[20]]) & Pu[11]), ku(ZZ[Pu[37]])
        }

        function rZ(...ZZ) {
          return ZZ[Pu[12]] = Pu[2], typeof iu[ZZ[Pu[1]]] === Pu[15] ? iu[ZZ[Pu[1]]] = yZ(Hu[ZZ[Pu[1]]]) : iu[ZZ[Pu[1]]]
        }

        function NZ(...ZZ) {
          ZZ[Pu[12]] = Pu[1]
        }
        return rZ(Pu[27]) + Pu[4] in Vu && NZ(), {
          [rZ(99) + rZ(Pu[49])]: !1,
          [Pu[52]]: aZ
        }
      }
      const sZ = QZ[fZ(101)](Pu[37]),
        GZ = uu(aZ) ? zu(aZ, sZ) : sZ,
        pZ = uv[Pu[33]][fZ(102)](GZ[fZ(103)], GZ[fZ(104) + fZ(105)], GZ[fZ(Pu[34]) + fZ(Pu[30])]);
      return {
        [fZ(106) + fZ(107)]: !0,
        [Pu[52]]: aZ,
        [fZ(108) + fZ(109)]: pZ
      }
    };
    class Ou extends Error {
      constructor(ZZ) {
        super(`Unsupported recording format: header ${null!==ZZ&&void 0!==ZZ?ZZ:"missing"}, reading v${Eu.b.join(", v")}`), this.older = void 0, this.older = (0, Eu.d)(ZZ)
      }
    }
    const Fu = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Tu = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Ru = ["itemName", "amount", "position", "size", "attributes"],
      mu = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      lu = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "VC", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      xu = ["selectedSlotIndex", "slots"],
      wu = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function ju(ZZ) {
      return uv.BI.from(Uint8Array.from(ZZ))
    }

    function Bu(ZZ) {
      return Array.from(ZZ)
    }

    function Zq(ZZ, fZ) {
      return {
        [ZZ]: {
          x: fZ
        }
      }
    }

    function fq(ZZ) {
      if (null === ZZ || "object" !== typeof ZZ || Array.isArray(ZZ)) return ZZ;
      const fZ = Object.keys(ZZ);
      if (1 !== fZ.length) return ZZ;
      const QZ = ZZ[fZ[0]];
      return null !== QZ && "object" === typeof QZ && !Array.isArray(QZ) && "x" in QZ ? QZ.x : ZZ
    }

    function Qq(ZZ, fZ) {
      return void 0 === fZ ? null : hv.has(ZZ) ? null === fZ ? null : JSON.stringify(fZ) : fZ
    }

    function aq(ZZ, fZ) {
      return null === fZ && hv.has(ZZ) ? null : "string" === typeof fZ && hv.has(ZZ) ? JSON.parse(fZ) : fZ
    }

    function sq(ZZ, fZ, QZ) {
      return (0, If.I)(QZ) ? null : Zq(ZZ, Qq(fZ, QZ))
    }

    function Gq(ZZ, fZ) {
      return (0, If.I)(fZ) ? null : aq(ZZ, fq(fZ))
    }

    function pq(ZZ) {
      const fZ = {};
      for (const QZ in ZZ) {
        const aZ = ZZ[QZ];
        fZ[QZ] = void 0 === aZ ? null : aZ
      }
      return fZ
    }

    function yq(ZZ) {
      const fZ = {};
      for (const QZ in ZZ) {
        const aZ = ZZ[QZ];
        null !== aZ && void 0 !== aZ && (fZ[QZ] = aZ)
      }
      return fZ
    }

    function rq(ZZ, fZ) {
      return Object.prototype.hasOwnProperty.call(ZZ, fZ)
    }

    function Nq(ZZ, fZ) {
      const QZ = {};
      for (const aZ in ZZ) {
        const sZ = ZZ[aZ];
        QZ[aZ] = fZ(sZ)
      }
      return QZ
    }

    function gq(ZZ, fZ, QZ) {
      const aZ = [];
      for (let sZ = 0; sZ < fZ.length; sZ++) {
        const GZ = fZ[sZ];
        rq(ZZ, GZ) && aZ.push({
          i: sZ,
          v: QZ(GZ, ZZ[GZ])
        })
      }
      return aZ
    }

    function Iq(ZZ, fZ, QZ) {
      const aZ = {};
      for (const sZ of ZZ) {
        const ZZ = fZ[sZ.i];
        void 0 !== ZZ ? aZ[ZZ] = QZ(ZZ, sZ.v) : console.error(`Unknown Partial field index ${sZ.i}`)
      }
      return aZ
    }

    function Cq(ZZ, fZ) {
      return (0, If.I)(fZ) ? null : "VC" === ZZ ? function(ZZ) {
        return Zq(Av, gq(ZZ, mu, ((ZZ, fZ) => sq(Fv[ZZ], ZZ, fZ))))
      }(fZ) : sq(Ov[ZZ], ZZ, fZ)
    }

    function Kq(ZZ, fZ) {
      return (0, If.I)(fZ) ? null : "VC" === ZZ ? function(ZZ) {
        return (0, If.I)(ZZ) ? null : Iq(ZZ, mu, Gq)
      }(fq(fZ)) : Gq(ZZ, fZ)
    }

    function vq(ZZ) {
      const {
        type: fZ,
        ...QZ
      } = ZZ, aZ = {};
      for (const pZ in QZ) {
        const ZZ = QZ[pZ];
        aZ[pZ] = Qq(pZ, ZZ)
      }
      if ("chunkAdded" === fZ || "chunkRemoved" === fZ) aZ.rle = ju(aZ.rle);
      else if ("playSound" === fZ) {
        const ZZ = aZ.tf;
        aZ.tf = (0, If.I)(ZZ) ? null : pq(ZZ)
      } else if ("customKillfeed" === fZ) {
        var sZ, GZ;
        aZ.killer = pq(null !== (sZ = aZ.killer) && void 0 !== sZ ? sZ : {}), aZ.victim = pq(null !== (GZ = aZ.victim) && void 0 !== GZ ? GZ : {})
      }
      return {
        [fZ]: aZ
      }
    }

    function uq(ZZ) {
      const fZ = Object.keys(ZZ)[0],
        QZ = ZZ[fZ],
        aZ = {};
      for (const pZ in QZ) {
        const ZZ = QZ[pZ];
        aZ[pZ] = aq(pZ, ZZ)
      }
      if ("chunkAdded" === fZ || "chunkRemoved" === fZ) aZ.rle = Bu(aZ.rle);
      else if ("playSound" === fZ) {
        const ZZ = aZ.tf;
        aZ.tf = (0, If.I)(ZZ) ? null : yq(ZZ)
      } else if ("customKillfeed" === fZ) {
        var sZ, GZ;
        aZ.killer = yq(null !== (sZ = aZ.killer) && void 0 !== sZ ? sZ : {}), aZ.victim = yq(null !== (GZ = aZ.victim) && void 0 !== GZ ? GZ : {})
      } else "animateEntity" === fZ && function(ZZ) {
        const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.uG;
        if ((0, If.I)(fZ)) return;
        for (const QZ in fZ) fZ[QZ].scale ??= []
      }(aZ.animationScript);
      return {
        type: fZ,
        ...aZ
      }
    }

    function qq(ZZ) {
      var fZ, QZ;
      return (0, If.I)(ZZ) ? null : {
        name: ZZ.name,
        amount: null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : null,
        attributes: JSON.stringify(null !== (QZ = ZZ.attributes) && void 0 !== QZ ? QZ : {})
      }
    }

    function zq(ZZ) {
      if ((0, If.I)(ZZ)) return null;
      const fZ = ZZ;
      return {
        name: fZ.name,
        amount: fZ.amount,
        attributes: JSON.parse(fZ.attributes)
      }
    }

    function hq(ZZ) {
      if ((0, If.I)(ZZ)) return null;
      const fZ = Array.isArray(ZZ.slots),
        QZ = gq(ZZ, xu, ((ZZ, fZ) => {
          if ((0, If.I)(fZ)) return null;
          if ("slots" === ZZ) {
            const ZZ = Array.isArray(fZ) ? function(ZZ) {
              const fZ = {};
              for (let QZ = 0; QZ < ZZ.length; QZ++) fZ[QZ] = ZZ[QZ];
              return fZ
            }(fZ) : fZ;
            return Zq(Uv, function(ZZ) {
              const fZ = {};
              for (const QZ in ZZ) {
                const aZ = ZZ[QZ];
                fZ[QZ] = qq(aZ)
              }
              return fZ
            }(ZZ))
          }
          return Zq(Pv, fZ)
        }));
      return {
        fullSlotsArray: fZ,
        entries: QZ
      }
    }

    function oq(ZZ) {
      if ((0, If.I)(ZZ)) return;
      const fZ = ZZ.fullSlotsArray;
      return Iq(ZZ.entries, xu, ((ZZ, QZ) => {
        if ((0, If.I)(QZ)) return null;
        if ("slots" === ZZ) {
          const ZZ = function(ZZ) {
            const fZ = {};
            for (const QZ in ZZ) {
              const aZ = ZZ[QZ];
              fZ[Number(QZ)] = zq(aZ)
            }
            return fZ
          }(fq(QZ));
          return fZ ? function(ZZ) {
            const fZ = [];
            for (let QZ = 0; QZ < If.m; QZ++) fZ.push(QZ in ZZ ? ZZ[QZ] : null);
            return fZ
          }(ZZ) : ZZ
        }
        return fq(QZ)
      }))
    }

    function nq(ZZ) {
      return {
        entities: Nq(ZZ.entities, (ZZ => gq(ZZ, lu, Cq))),
        items: Nq(ZZ.items, (ZZ => gq(ZZ, Ru, ((ZZ, fZ) => sq(Tv[ZZ], ZZ, fZ))))),
        camera: ZZ.camera,
        hotbar: hq(ZZ.hotbar),
        playerHud: (0, If.I)(ZZ.playerHud) ? null : gq(ZZ.playerHud, wu, ((ZZ, fZ) => (0, If.I)(fZ) ? null : function(ZZ, fZ) {
          return {
            [ZZ]: fZ
          }
        }("double", fZ))),
        effects: (0, If.I)(ZZ.effects) ? null : Yu(ZZ.effects),
        uiElements: gq(ZZ.uiElements, Fu, ((ZZ, fZ) => (0, If.I)(fZ) ? null : JSON.stringify(fZ))),
        environment: gq(ZZ.environment, Tu, ((ZZ, fZ) => sq(Rv[ZZ], ZZ, fZ))),
        structuralEvents: ZZ.structuralEvents.map(vq),
        ephemeralEvents: ZZ.ephemeralEvents.map(vq)
      }
    }

    function Jq(ZZ) {
      var fZ;
      const QZ = {
          entities: Nq(ZZ.entities, (ZZ => {
            const fZ = Iq(ZZ, lu, Kq),
              QZ = fZ.type ? (0, vv.m)(fZ.type) : null;
            return QZ && (fZ.type = "Mesh", fZ.meshKind = QZ.meshKind, fZ.meshOpts = QZ.meshOpts), fZ
          })),
          items: Nq(ZZ.items, (ZZ => Iq(ZZ, Ru, Gq))),
          camera: {
            ...ZZ.camera,
            charging: null !== (fZ = ZZ.camera.charging) && void 0 !== fZ && fZ
          },
          uiElements: Iq(ZZ.uiElements, Fu, ((ZZ, fZ) => "string" === typeof fZ ? JSON.parse(fZ) : fZ)),
          environment: Iq(ZZ.environment, Tu, Gq),
          structuralEvents: ZZ.structuralEvents.map((ZZ => {
            const fZ = uq(ZZ);
            return "DC" === fZ.type ? (fZ.fromBlockData ??= null, fZ.toBlockData ??= null) : "chunkAdded" !== fZ.type && "chunkRemoved" !== fZ.type || (fZ.sharedBlockData ??= []), fZ
          })),
          ephemeralEvents: ZZ.ephemeralEvents.map((ZZ => uq(ZZ)))
        },
        aZ = oq(ZZ.hotbar);
      return void 0 !== aZ && (QZ.hotbar = aZ), (0, If.I)(ZZ.playerHud) || (QZ.playerHud = Iq(ZZ.playerHud, wu, ((ZZ, fZ) => (0, If.I)(fZ) ? null : function(ZZ) {
        if (null === ZZ || "object" !== typeof ZZ || Array.isArray(ZZ)) return ZZ;
        const fZ = Object.keys(ZZ);
        return 1 !== fZ.length || "int" !== fZ[0] && "double" !== fZ[0] ? ZZ : ZZ[fZ[0]]
      }(fZ)))), (0, If.I)(ZZ.effects) || (QZ.effects = function(ZZ) {
        const fZ = {};
        for (const GZ of ZZ) {
          var QZ, aZ, sZ;
          fZ[GZ.vZ] || (fZ[GZ.vZ] = {}), fZ[GZ.vZ][GZ.name] = {
            icon: GZ.icon,
            level: GZ.level,
            displayName: null !== (QZ = GZ.displayName) && void 0 !== QZ ? QZ : null,
            endTick: null !== (aZ = GZ.endTick) && void 0 !== aZ ? aZ : null,
            showInNametag: null === (sZ = GZ.showInNametag) || void 0 === sZ || sZ
          }
        }
        return fZ
      }(ZZ.effects)), QZ
    }
    let cq, bq;
    var Aq, Wq, Sq, Lq, eq, Mq, Xq, dq, Eq, tq, iq;
    const Hq = [1, 125, 0, 102, "c", 31, "g", 5, "f", "d", 8, 255, "length", "b", 50, 246, "a", 58, "undefined", void 0, 4, 3, 2, 197, 63, 6, "fromCodePoint", 7, 12, "push", 17, 224, "h", 190, 9, 91, 8191, 88, 13, 14, 157, null, 128, 237, "i", 112, 134, 245, 187, 119, 151, 172, 60, 175, 204, 179, 97, 244, 53, 227, 29, 184, 21, "e", 243, 19, 124, 137, 80, 100, !0, 256, 65537, 30, 220, 228, 232, 213, 51, 64, 198, 11, "l", 10, 121, 66, 16, 32, 71, 202, 15, 194, 146, 24, 1e3, "s=", "=", ";", "/", 130, 69, 139, 127, 234, 118, 154, 189, 116, 108, !1, 205, 166, 65, 235, 120, 87, 169, "BI", 37, 98, 132, 159, "version"];

    function Pq(...ZZ) {
      return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
        for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = 'D/Az0uOSB3KEhv|L<QwyYP8[I61ti9jNG,5F#pMf^xd&RTo4s$}_U*+;r@`W]>2!X=mHcV{a(%7).?Jb"~:CqlknZge', ZZ[-Hq[1]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[4]] = ZZ[-Hq[1]].length, ZZ[Hq[9]] = [], ZZ[Hq[7]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[6]] = -Hq[0]), ZZ[-Hq[3]] = Hq[2]; ZZ[-Hq[3]] < ZZ[Hq[4]]; ZZ[-Hq[3]]++)
          if (ZZ[-Hq[5]] = ZZ[Hq[0]].indexOf(ZZ[-Hq[1]][ZZ[-Hq[3]]]), ZZ[-Hq[5]] !== -Hq[0])
            if (ZZ[Hq[6]] < Hq[2]) ZZ[Hq[6]] = ZZ[-Hq[5]];
            else {
              Dq(ZZ[Hq[6]] += ZZ[-Hq[5]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[6]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[6]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
              do {
                Dq(ZZ[Hq[9]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
              } while (ZZ[Hq[8]] > Hq[27]);
              ZZ[Hq[6]] = -Hq[0]
            } return ZZ[Hq[6]] > -Hq[0] && ZZ[Hq[9]].push((ZZ[Hq[7]] | ZZ[Hq[6]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[9]])
      }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
    }

    function Uq(...ZZ) {
      return ZZ[Hq[12]] = Hq[0], typeof Lq !== Hq[18] && Lq ? (new Lq).decode(new eq(ZZ[Hq[2]])) : typeof Mq !== Hq[18] && Mq ? Mq.from(ZZ[Hq[2]]).toString("utf-8") : Eq(ZZ[Hq[2]])
    }

    function kq() {}

    function Vq(ZZ, fZ, QZ, aZ = {}, sZ, GZ, pZ, yZ, rZ) {
      if (pZ || (pZ = function(...ZZ) {
          ZZ[Hq[12]] = Hq[2]
        }), GZ || (GZ = function(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = sZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }), sZ || (sZ = function(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[33]] = 'w@3]*9UDapvOW%Qksz$C;N,x)"TZyYABHm<Kq!|JgM+{P(6&5h8j^GI>?}.b/l2Vinf7_F#XL1et4ur[c~d`S=o0E:R', ZZ[Hq[31]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[21]] = ZZ[Hq[31]].length, ZZ[Hq[40]] = [], ZZ[Hq[7]] = Hq[2], ZZ[-Hq[31]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[32]] = Hq[2]; ZZ[Hq[32]] < ZZ[Hq[21]]; ZZ[Hq[32]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[33]].indexOf(ZZ[Hq[31]][ZZ[Hq[32]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[27]] << ZZ[-Hq[31]], ZZ[-Hq[31]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[40]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[-Hq[31]] -= Hq[10])
                } while (ZZ[-Hq[31]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[Hq[40]].push((ZZ[Hq[7]] | ZZ[Hq[27]] << ZZ[-Hq[31]]) & Hq[11]), Uq(ZZ[Hq[40]])
        }), GZ(Hq[68]) + Hq[44] in kq && pZ(), Dq(yZ = void 0, rZ = {
          [GZ(81)]: function(...ZZ) {
            function fZ(...ZZ) {
              return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
                for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[-Hq[42]] = '~VCmc>zNoS[2(H5MGlxB,68T]I#ZKt@Es)+3`D9dw.&=1QAJ"WLqbnY;_v%P}!keRh^fr*yX<O47:p|0j$U?uF{agi/', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[21]] = ZZ[Hq[13]].length, ZZ[Hq[9]] = [], ZZ[Hq[7]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[43]] = Hq[2]; ZZ[Hq[43]] < ZZ[Hq[21]]; ZZ[Hq[43]]++)
                  if (ZZ[Hq[44]] = ZZ[-Hq[42]].indexOf(ZZ[Hq[13]][ZZ[Hq[43]]]), ZZ[Hq[44]] !== -Hq[0])
                    if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[44]];
                    else {
                      Dq(ZZ[Hq[27]] += ZZ[Hq[44]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[27]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                      do {
                        Dq(ZZ[Hq[9]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                      } while (ZZ[Hq[8]] > Hq[27]);
                      ZZ[Hq[27]] = -Hq[0]
                    } return ZZ[Hq[27]] > -Hq[0] && ZZ[Hq[9]].push((ZZ[Hq[7]] | ZZ[Hq[27]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[9]])
              }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
            }
            Dq([
              [ZZ[-Hq[45]], ZZ[Hq[47]], ZZ[-Hq[46]]], ZZ[Hq[21]]
            ] = iq, console[fZ(82)]("" + ZZ[-Hq[45]][fZ(83)](".") + (fZ(84) + fZ(85)) + ZZ[-Hq[46]][fZ(86) + "me"] + fZ(Hq[115]) + ZZ[Hq[47]]))
          }
        }), fZ === GZ(Hq[37]) + GZ(89)) {
        function NZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[-Hq[50]] = '}iAPXBcrbhmQosd;`qV03Syj$!J1lf:MYtnLaF8u)5OU[z_>|*&{.NvWx(+T694/w%HeR^Z@Ek]g~p,K="2<CD?G7I#', ZZ[Hq[22]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[49]] = ZZ[Hq[22]].length, ZZ[Hq[20]] = [], ZZ[Hq[7]] = Hq[2], ZZ[Hq[25]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[-Hq[48]] = Hq[2]; ZZ[-Hq[48]] < ZZ[Hq[49]]; ZZ[-Hq[48]]++)
            if (ZZ[Hq[44]] = ZZ[-Hq[50]].indexOf(ZZ[Hq[22]][ZZ[-Hq[48]]]), ZZ[Hq[44]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[44]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[Hq[44]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[27]] << ZZ[Hq[25]], ZZ[Hq[25]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[20]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[Hq[25]] -= Hq[10])
                } while (ZZ[Hq[25]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[Hq[20]].push((ZZ[Hq[7]] | ZZ[Hq[27]] << ZZ[Hq[25]]) & Hq[11]), Uq(ZZ[Hq[20]])
        }

        function gZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = NZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function IZ(...ZZ) {
          ZZ[Hq[12]] = Hq[2]
        }
        gZ(90) + "w" in kq && IZ(), iq = []
      }
      if (fZ === GZ(93) + GZ(94)) {
        function CZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[16]] = 'aH=O]yBgeYhW0<kp*NtXqnmuJ3_@DIr|8/.d[FT6cb$(Q)x1l"Evs:~fLC9UPZAij,w>5K&{`RV}M;?%4^S7o!z2#+G', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[53]] = ZZ[Hq[13]].length, ZZ[-Hq[37]] = [], ZZ[Hq[23]] = Hq[2], ZZ[Hq[25]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[32]] = Hq[2]; ZZ[Hq[32]] < ZZ[Hq[53]]; ZZ[Hq[32]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[16]].indexOf(ZZ[Hq[13]][ZZ[Hq[32]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[23]] |= ZZ[Hq[27]] << ZZ[Hq[25]], ZZ[Hq[25]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[-Hq[37]].push(ZZ[Hq[23]] & Hq[11]), ZZ[Hq[23]] >>= Hq[10], ZZ[Hq[25]] -= Hq[10])
                } while (ZZ[Hq[25]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[-Hq[37]].push((ZZ[Hq[23]] | ZZ[Hq[27]] << ZZ[Hq[25]]) & Hq[11]), Uq(ZZ[-Hq[37]])
        }

        function KZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = CZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function vZ(...ZZ) {
          ZZ[Hq[12]] = Hq[2];
          const fZ = require("big-integer");
          Dq(ZZ[Hq[55]] = class {
            static randomPrime(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = fZ.one.shiftLeft(ZZ[Hq[2]] - Hq[0]),
                aZ = fZ.one.shiftLeft(ZZ[Hq[2]]).prev();
              for (; Hq[70];) {
                let ZZ = fZ.randBetween(QZ, aZ);
                if (ZZ.isProbablePrime(Hq[71])) return ZZ
              }
            }
            static generate(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = fZ(Hq[72]);
              let aZ, sZ;
              ZZ[Hq[54]] = Hq[19];
              do {
                Dq(aZ = this.randomPrime(ZZ[Hq[2]] / Hq[22]), sZ = this.randomPrime(ZZ[Hq[2]] / Hq[22]), ZZ[Hq[54]] = fZ.lcm(aZ.prev(), sZ.prev()))
              } while (fZ.gcd(QZ, ZZ[Hq[54]]).notEquals(Hq[0]) || aZ.minus(sZ).abs().shiftRight(ZZ[Hq[2]] / Hq[22] - Hq[69]).isZero());
              return {
                e: QZ,
                n: aZ.multiply(sZ),
                d: QZ.modInv(ZZ[Hq[54]])
              }
            }
            static encrypt(...ZZ) {
              return ZZ[Hq[12]] = Hq[21], fZ(ZZ[Hq[2]]).modPow(ZZ[Hq[22]], ZZ[Hq[0]])
            }
            static decrypt(...ZZ) {
              return ZZ[Hq[12]] = Hq[21], fZ(ZZ[Hq[2]]).modPow(ZZ[Hq[0]], ZZ[Hq[22]])
            }
            static encode(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = ZZ[Hq[2]].split("").map((ZZ => ZZ.charCodeAt())).join("");
              return fZ(QZ)
            }
            static decode(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const fZ = ZZ[Hq[2]].toString();
              ZZ[Hq[16]] = "";
              for (let QZ = Hq[2]; QZ < fZ.length; QZ += Hq[22]) {
                let aZ = Number(fZ.substr(QZ, Hq[22]));
                aZ <= Hq[73] ? (ZZ[Hq[16]] += String.fromCharCode(Number(fZ.substr(QZ, Hq[21]))), QZ++) : ZZ[Hq[16]] += String.fromCharCode(aZ)
              }
              return ZZ[Hq[16]]
            }
          }, module.exports = ZZ[Hq[55]])
        }

        function uZ(...fZ) {
          var QZ;
          return Dq(fZ[Hq[12]] = Hq[2], QZ = function(...fZ) {
            return function(...ZZ) {
              return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
                for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[16]] = '_StnmkdHLIKVGu~g5b$Y6XP=8)T4UslrF`?{v|,91E;&](jD7i"C<%}p.y!N^[ecBAZhf0#MOaQ*Jw>@oxW23z/q+:R', ZZ[Hq[56]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[4]] = ZZ[Hq[56]].length, ZZ[-Hq[5]] = [], ZZ[Hq[7]] = Hq[2], ZZ[Hq[25]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[32]] = Hq[2]; ZZ[Hq[32]] < ZZ[Hq[4]]; ZZ[Hq[32]]++)
                  if (ZZ[Hq[34]] = ZZ[Hq[16]].indexOf(ZZ[Hq[56]][ZZ[Hq[32]]]), ZZ[Hq[34]] !== -Hq[0])
                    if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[34]];
                    else {
                      Dq(ZZ[Hq[27]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[27]] << ZZ[Hq[25]], ZZ[Hq[25]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                      do {
                        Dq(ZZ[-Hq[5]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[Hq[25]] -= Hq[10])
                      } while (ZZ[Hq[25]] > Hq[27]);
                      ZZ[Hq[27]] = -Hq[0]
                    } return ZZ[Hq[27]] > -Hq[0] && ZZ[-Hq[5]].push((ZZ[Hq[7]] | ZZ[Hq[27]] << ZZ[Hq[25]]) & Hq[11]), Uq(ZZ[-Hq[5]])
              }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
            }(96) + "L" in kq && function(...ZZ) {
              Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[58]] = function(...fZ) {
                return Dq(fZ[Hq[12]] = Hq[22], fZ[Hq[57]] = [], fZ[Hq[13]] = fZ[Hq[2]].length, fZ[Hq[2]].sort(((ZZ, fZ) => ZZ - fZ)), ZZ[-Hq[39]](fZ[Hq[57]], [], Hq[2], fZ[Hq[13]], fZ[Hq[2]], fZ[Hq[0]])), fZ[Hq[57]]
              }, ZZ[-Hq[39]] = function(fZ, QZ, aZ, sZ, GZ, pZ) {
                var yZ, rZ = Hq[41];
                if (!(pZ < Hq[2])) {
                  if (pZ === Hq[2]) return fZ.push(QZ);
                  for (yZ = aZ; yZ < sZ && !(GZ[yZ] > pZ); yZ++) yZ > aZ && GZ[yZ] === GZ[yZ - Hq[0]] || Dq(rZ = Array.from(QZ), rZ.push(GZ[yZ]), ZZ[-Hq[39]](fZ, rZ, yZ + Hq[0], sZ, GZ, pZ - GZ[yZ]))
                }
              }, console.log(ZZ[Hq[58]]))
            }(), iq = fZ, rZ[ZZ].apply(this)
          }, fZ[Hq[16]] = aZ[ZZ]), fZ[Hq[16]] && function(...ZZ) {
            function fZ(...ZZ) {
              for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[-Hq[87]] = 'E+C3;ua5)tyXW/,Y:T7RvBI]#.z@|9k<Z`DJ$oA}0"8wc%i4[U!V^NHf1~xnjG6b?_{O=d>2s(g*h&pmFKQrLlMPSeq', ZZ[-Hq[85]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[21]] = ZZ[-Hq[85]].length, ZZ[-Hq[89]] = [], ZZ[-Hq[88]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[6]] = -Hq[0]), ZZ[Hq[86]] = Hq[2]; ZZ[Hq[86]] < ZZ[Hq[21]]; ZZ[Hq[86]]++)
                if (ZZ[-Hq[37]] = ZZ[-Hq[87]].indexOf(ZZ[-Hq[85]][ZZ[Hq[86]]]), ZZ[-Hq[37]] !== -Hq[0])
                  if (ZZ[Hq[6]] < Hq[2]) ZZ[Hq[6]] = ZZ[-Hq[37]];
                  else {
                    Dq(ZZ[Hq[6]] += ZZ[-Hq[37]] * Hq[35], ZZ[-Hq[88]] |= ZZ[Hq[6]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[6]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                    do {
                      Dq(ZZ[-Hq[89]].push(ZZ[-Hq[88]] & Hq[11]), ZZ[-Hq[88]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                    } while (ZZ[Hq[8]] > Hq[27]);
                    ZZ[Hq[6]] = -Hq[0]
                  } return ZZ[Hq[6]] > -Hq[0] && ZZ[-Hq[89]].push((ZZ[-Hq[88]] | ZZ[Hq[6]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[-Hq[89]])
            }

            function QZ(...ZZ) {
              return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = fZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
            }
            ZZ[Hq[12]] = Hq[2], QZ(104) in kq && aZ();

            function aZ(...ZZ) {
              ZZ[Hq[12]] = Hq[2]
            }
          }(QZ, fZ[Hq[16]]), QZ
        }
        KZ(95) + "s" in kq && vZ(), yZ = tq[ZZ] || (tq[ZZ] = uZ())
      } else {
        function qZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[60]] = '&BNDkFT7|JrfR`OVIu[2Q$Lg>aA*PX_W3{G5Ccp=8:,z;~/e%U(Ev#6M)@.SohKdt]"lmjq0Y<Z^1y9xi+b}!s4nwH?', ZZ[Hq[22]] = "" + (ZZ[Hq[2]] || ""), ZZ[-Hq[59]] = ZZ[Hq[22]].length, ZZ[Hq[9]] = [], ZZ[Hq[63]] = Hq[2], ZZ[-Hq[64]] = Hq[2], ZZ[Hq[62]] = -Hq[0]), ZZ[Hq[10]] = Hq[2]; ZZ[Hq[10]] < ZZ[-Hq[59]]; ZZ[Hq[10]]++)
            if (ZZ[Hq[61]] = ZZ[Hq[60]].indexOf(ZZ[Hq[22]][ZZ[Hq[10]]]), ZZ[Hq[61]] !== -Hq[0])
              if (ZZ[Hq[62]] < Hq[2]) ZZ[Hq[62]] = ZZ[Hq[61]];
              else {
                Dq(ZZ[Hq[62]] += ZZ[Hq[61]] * Hq[35], ZZ[Hq[63]] |= ZZ[Hq[62]] << ZZ[-Hq[64]], ZZ[-Hq[64]] += (ZZ[Hq[62]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[9]].push(ZZ[Hq[63]] & Hq[11]), ZZ[Hq[63]] >>= Hq[10], ZZ[-Hq[64]] -= Hq[10])
                } while (ZZ[-Hq[64]] > Hq[27]);
                ZZ[Hq[62]] = -Hq[0]
              } return ZZ[Hq[62]] > -Hq[0] && ZZ[Hq[9]].push((ZZ[Hq[63]] | ZZ[Hq[62]] << ZZ[-Hq[64]]) & Hq[11]), Uq(ZZ[Hq[9]])
        }

        function zZ(ZZ) {
          return typeof Aq[ZZ] === Hq[18] ? Aq[ZZ] = qZ(Wq[ZZ]) : Aq[ZZ]
        }

        function hZ(...ZZ) {
          Dq(ZZ[Hq[12]] = Hq[2], ZZ[-Hq[67]] = function(...ZZ) {
            for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[62]] = ZZ[Hq[2]].length, ZZ[Hq[65]] = [], ZZ[-Hq[66]] = Hq[2]), ZZ[Hq[20]] = Hq[2]; ZZ[Hq[20]] < ZZ[Hq[62]]; ZZ[Hq[20]]++) ZZ[Hq[65]].push(ZZ[Hq[20]] !== Hq[2] && ZZ[Hq[2]][ZZ[Hq[20]]] > ZZ[Hq[2]][ZZ[Hq[20]] - Hq[0]] ? ZZ[Hq[65]][ZZ[Hq[20]] - Hq[0]] + Hq[0] : Hq[0]);
            for (ZZ[Hq[63]] = ZZ[Hq[62]] - Hq[0]; ZZ[Hq[63]] >= Hq[2]; ZZ[Hq[63]]--) ZZ[Hq[63]] !== ZZ[Hq[62]] - Hq[0] && ZZ[Hq[2]][ZZ[Hq[63]]] > ZZ[Hq[2]][ZZ[Hq[63]] + Hq[0]] && (ZZ[Hq[65]][ZZ[Hq[63]]] = Math.max(ZZ[Hq[65]][ZZ[Hq[63]]], ZZ[Hq[65]][ZZ[Hq[63]] + Hq[0]] + Hq[0])), ZZ[-Hq[66]] += ZZ[Hq[65]][ZZ[Hq[63]]];
            return ZZ[-Hq[66]]
          }, console.log(ZZ[-Hq[67]]))
        }
        zZ(Hq[56]) in kq && hZ(), yZ = rZ[ZZ]()
      }
      if (QZ === GZ(Hq[119]) + GZ(99)) {
        function oZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = 'cKq29P*/@bw.sA>D&gRlh}GYH_%Omk!daE`67B<"CT,r1e~fp:?uzvtFV$5;Jx=Zn+y|]LoNXQ4{IjiS03WU)([^8#M', ZZ[Hq[68]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[21]] = ZZ[Hq[68]].length, ZZ[Hq[9]] = [], ZZ[Hq[7]] = Hq[2], ZZ[Hq[25]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[31]] = Hq[2]; ZZ[Hq[31]] < ZZ[Hq[21]]; ZZ[Hq[31]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[0]].indexOf(ZZ[Hq[68]][ZZ[Hq[31]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[7]] |= ZZ[Hq[27]] << ZZ[Hq[25]], ZZ[Hq[25]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[9]].push(ZZ[Hq[7]] & Hq[11]), ZZ[Hq[7]] >>= Hq[10], ZZ[Hq[25]] -= Hq[10])
                } while (ZZ[Hq[25]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[Hq[9]].push((ZZ[Hq[7]] | ZZ[Hq[27]] << ZZ[Hq[25]]) & Hq[11]), Uq(ZZ[Hq[9]])
        }

        function nZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = oZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function JZ(...ZZ) {
          ZZ[Hq[12]] = Hq[2];
          const fZ = require("big-integer");
          Dq(ZZ[-Hq[74]] = class {
            static randomPrime(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = fZ.one.shiftLeft(ZZ[Hq[2]] - Hq[0]),
                aZ = fZ.one.shiftLeft(ZZ[Hq[2]]).prev();
              for (; Hq[70];) {
                let ZZ = fZ.randBetween(QZ, aZ);
                if (ZZ.isProbablePrime(Hq[71])) return ZZ
              }
            }
            static generate(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = fZ(Hq[72]);
              let aZ, sZ;
              ZZ[-Hq[45]] = Hq[19];
              do {
                Dq(aZ = this.randomPrime(ZZ[Hq[2]] / Hq[22]), sZ = this.randomPrime(ZZ[Hq[2]] / Hq[22]), ZZ[-Hq[45]] = fZ.lcm(aZ.prev(), sZ.prev()))
              } while (fZ.gcd(QZ, ZZ[-Hq[45]]).notEquals(Hq[0]) || aZ.minus(sZ).abs().shiftRight(ZZ[Hq[2]] / Hq[22] - Hq[69]).isZero());
              return {
                e: QZ,
                n: aZ.multiply(sZ),
                d: QZ.modInv(ZZ[-Hq[45]])
              }
            }
            static encrypt(...ZZ) {
              return ZZ[Hq[12]] = Hq[21], fZ(ZZ[Hq[2]]).modPow(ZZ[Hq[22]], ZZ[Hq[0]])
            }
            static decrypt(...ZZ) {
              return ZZ[Hq[12]] = Hq[21], fZ(ZZ[Hq[2]]).modPow(ZZ[Hq[0]], ZZ[Hq[22]])
            }
            static encode(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const QZ = ZZ[Hq[2]].split("").map((ZZ => ZZ.charCodeAt())).join("");
              return fZ(QZ)
            }
            static decode(...ZZ) {
              ZZ[Hq[12]] = Hq[0];
              const fZ = ZZ[Hq[2]].toString();
              ZZ[Hq[0]] = "";
              for (let QZ = Hq[2]; QZ < fZ.length; QZ += Hq[22]) {
                let aZ = Number(fZ.substr(QZ, Hq[22]));
                aZ <= Hq[73] ? (ZZ[Hq[0]] += String.fromCharCode(Number(fZ.substr(QZ, Hq[21]))), QZ++) : ZZ[Hq[0]] += String.fromCharCode(aZ)
              }
              return ZZ[Hq[0]]
            }
          }, module.exports = ZZ[-Hq[74]])
        }
        return nZ(Hq[69]) in kq && JZ(), {
          [nZ(101) + nZ(Hq[3])]: yZ
        }
      } {
        function cZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[76]] = '~UCEhJnoPHKNcDGBFpQfTAVIywrkS>97`bja0,?Yiq<*m%RgtLWv!{3X+.dM:$(5"uOe#&_Z[2xsl|4/816z;=)]@^}', ZZ[Hq[22]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[75]] = ZZ[Hq[22]].length, ZZ[Hq[79]] = [], ZZ[Hq[78]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[-Hq[77]] = -Hq[0]), ZZ[Hq[10]] = Hq[2]; ZZ[Hq[10]] < ZZ[Hq[75]]; ZZ[Hq[10]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[76]].indexOf(ZZ[Hq[22]][ZZ[Hq[10]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[-Hq[77]] < Hq[2]) ZZ[-Hq[77]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[-Hq[77]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[78]] |= ZZ[-Hq[77]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[-Hq[77]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[79]].push(ZZ[Hq[78]] & Hq[11]), ZZ[Hq[78]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[-Hq[77]] = -Hq[0]
              } return ZZ[-Hq[77]] > -Hq[0] && ZZ[Hq[79]].push((ZZ[Hq[78]] | ZZ[-Hq[77]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[79]])
        }

        function bZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = cZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function AZ(...ZZ) {
          Dq(ZZ[Hq[12]] = Hq[2], ZZ[-Hq[84]] = function(...ZZ) {
            if (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = ZZ[Hq[2]].length), ZZ[Hq[0]] < Hq[22]) return Hq[2];
            if (Dq(ZZ[-Hq[80]] = Math.max(...ZZ[Hq[2]]), ZZ[Hq[4]] = Math.min(...ZZ[Hq[2]])), ZZ[-Hq[80]] === ZZ[Hq[4]]) return Hq[2];
            for (Dq(ZZ[Hq[9]] = Array(ZZ[Hq[0]] - Hq[0]).fill(Number.MAX_SAFE_INTEGER), ZZ[-Hq[64]] = Array(ZZ[Hq[0]] - Hq[0]).fill(Number.MIN_SAFE_INTEGER), ZZ[Hq[66]] = Math.ceil((ZZ[-Hq[80]] - ZZ[Hq[4]]) / (ZZ[Hq[0]] - Hq[0])), ZZ[Hq[27]] = Hq[2]), ZZ[Hq[81]] = Hq[2]; ZZ[Hq[81]] < ZZ[Hq[0]]; ZZ[Hq[81]]++) ZZ[Hq[2]][ZZ[Hq[81]]] !== ZZ[Hq[4]] && ZZ[Hq[2]][ZZ[Hq[81]]] !== ZZ[-Hq[80]] && Dq(ZZ[Hq[27]] = Math.floor((ZZ[Hq[2]][ZZ[Hq[81]]] - ZZ[Hq[4]]) / ZZ[Hq[66]]), ZZ[Hq[9]][ZZ[Hq[27]]] = Math.min(ZZ[Hq[9]][ZZ[Hq[27]]], ZZ[Hq[2]][ZZ[Hq[81]]]), ZZ[-Hq[64]][ZZ[Hq[27]]] = Math.max(ZZ[-Hq[64]][ZZ[Hq[27]]], ZZ[Hq[2]][ZZ[Hq[81]]]));
            for (Dq(ZZ[Hq[44]] = Number.MIN_SAFE_INTEGER, ZZ[Hq[83]] = ZZ[Hq[4]]), ZZ[Hq[82]] = Hq[2]; ZZ[Hq[82]] < ZZ[Hq[0]] - Hq[0]; ZZ[Hq[82]]++) ZZ[Hq[9]][ZZ[Hq[82]]] === Number.MAX_SAFE_INTEGER && ZZ[-Hq[64]][ZZ[Hq[82]]] === Number.MIN_SAFE_INTEGER || Dq(ZZ[Hq[44]] = Math.max(ZZ[Hq[44]], ZZ[Hq[9]][ZZ[Hq[82]]] - ZZ[Hq[83]]), ZZ[Hq[83]] = ZZ[-Hq[64]][ZZ[Hq[82]]]);
            return ZZ[Hq[44]] = Math.max(ZZ[Hq[44]], ZZ[-Hq[80]] - ZZ[Hq[83]]), ZZ[Hq[44]]
          }, console.log(ZZ[-Hq[84]]))
        }
        return bZ(103) + "D" in kq && AZ(), yZ
      }
    }

    function Dq() {
      Dq = function() {}
    }
    Dq(Aq = {}, Wq = ["3&F9N4;/!hr0jped", "Kc];n@*4_]ZHD", "A]!0ZM_FP+2!^40MzF1G6", "j=!3*?GhVy^sR4P^[G_B>quxs]K)q4=I/$+Sl.ZUw+o.YWe8mTIJ<", "&^m_=o:UK=A`/", "[+PSQa9*Xw$.(0d63!0SS*ij1Q)B)|{6J580l.!49wtz@IR6>Q;iy}B#oL", 'AhS3W{YAfXXU"zDQ`2@OkT6y0', 'pa|Uroz64hH"wMCx!cT05+(UR|_.{6&y~r{;U{>v_]wO[1wY`2i7w', ']1X3+r.wGLA37$Op![uS*rbxgQ%"g$~fC%JivVD', 'pszuT"D', 'r=o;B2M"omYbdMNdw@"_``D', "_zo;nJpFQ@Sc~$1xX+A_,UAj?w4m0CP^Th:B", "Y@C}Y2V@+XDJft!pP7?}e@*/", 'U1E9]qu6"h,', "22:_E7QyD!P:sL]#M[q?9^T!)Q:uk$fwI=uN!`XkZ`/(4WapF]U;vV)bsmQ(/", "N5|;HoA{Q@]EhtpNI+[O", 'i]JU^"JU}hDc;LwfS14$CVBUgQA<cLX9Jp/JgT]`S;a"bz', ".r*iE;V_]*1v[|ot", "x2QJx)V@Iv]|&{76rO4i%@[ySvT.rz5pS[zulT^Ior*VaCOw{cHK", ")Q+;_{*F_h^s|u", "L&y(DsYA)2aia|36NhU?>fj#m+yv2p`dSaTi.CW/xY3tH:O", "+zkiDqiI]Q[_[AcpUTMSl}#UJwn@?0,N9LI3]bG#c3^", "`sA(ta|oZQRK/", "#s59T)n/SY.#wu/w9oGt~U!_7QoP~]?fv!n0", ":sL+pFo^G!r%s]t[!WvNRpmjg`p.LLTf_a]93.D", "T&r+}c{cJrOY`$XjMpN3!b!v?*=/@IWx", '.2o%Sk=)*vu[<L)fPO+SM%"5$!kLE:q^,[9N4_]"12B[K>hf', "CizGHo7IWY$Qn1Fp2cJUJ#v/TBtQqL7f?6?14`(o2wXUf{4fcia$u~``wLP;/", "}+jNyCIBWE5(?~Gd22[3~anx,+g6G4qt4^?76lGjw]*%o$GdI^k.w~sje|", "s=H?u]/yOyXr0tr5r1I,d$E*U@N;]z", ")Q/)&:L*)YjN(a^Mq%{0", '*53j5l"50', "#&.1J}dh&2p.V~EM*@RK3~]jH@U", "_s;+#)s`>Bs%nzI9Z__?k.mk<m0Y`~WQKc!+v}77/@oI]W=[L$8S", "gro02s:IX*sIrL;FMzl1:U94lvz+T0(1`pl7nC[x/h]", "0@O;}?PF7Y", "aT(%rf36yyBYBa+52+4i!5,9{v;.D", '"iBJ`*|Bx=/4Q<Dd#&HGB]WFBvg/z:QY>YI+X#XhN]:6`$bt*=7Bk@Lxz', 'F3i?O2}wWrZhL|sf@2_GRc@/y+U"O>Xj%rt(a#Ty1=I(~6^NE/', "{38i05hA", "*cvS+pOdKWvb5`Aj+=Z_m~D", "jc0}Y}]jTm($Yt&68h}Bcs]`Fh@Wsz(w*zbiiF27$@h(E}@FVzl}T)4/", '"OK(3]^j=LsNp0Uxho,_Zay90', ")Wr%(]y*tW~u:VxfE1a3c7mOPyis_|0Q~N8NMpx@IvZH1}<1C=J3|", "p&`BM%^o4mvQv(HN~D", "M&c76M_Fsh<baCE1{%U7!q}`)=MS5$Vp6Li7M4D", '+T]N5^|It2Nt.aIF2|<3J;Z"xQ)?D', 'Hi{UrfmI:yuY[|/dDmRKIJA"k`6Y`vL', "19Atb}a)sh!%9(XdrD", "HsV;(]uyq3FscC5#", "z3>;t@JUIQS3g0`x^cz", 'Nz1("@Ak:ho0e$X#j5>7,%6xWB)$_:U542A', "zPPNr{FFN]nG^C`xP9[$j4qIz", "B9l1hkf4G@1_*]MI~YxjyJnlpvU.@~J1P36tO}?S7Q$U5pL1gzz", "{2Q_`qWF)r3c4MMp0Gd_Z46x?Bv;iCXIu+M$+{69avds^tO", "T@EKO]PF:3sFUtPx;Y<+;:8IIv+FczZFyoE(FWTF/w|(DqDd,sfO_{l/", "`YYK;fx!?E@WYt5wD]p0h2p@Nmr%:1(wb_qSm(NyBYM5?0", "i7VN1@36u", '2^/JT:"`c+Ura`mI=D', 'md;$a~&4Q]"B&{1d#LGji^Zh/])r/', "Loc;`q_vEQG5W|3f1]JN6^AIy@o;YLH6fcy?nJMhgQ", "B$b.J7b!omsN`vVM4Yr%S}eU5yw:n|z&l|WG7]O`,wZh|pO6+[G3", '+=bU@!j"[vXB,stF$zz', "c_Via~,~`|B=v]zQK@{$#)`^TW0:<C<5Use?q.P/", "+O5GP}F)Rr+wlI,IJi.725^A", "VY}(~T17,!,", ']Qs3B5g9NL#SIz`9A$p.&_4F,h}"M>Xw2NG$W`Kj}h', "y@;O~~(O@YxWstk<[cJ.g.k5z", '4^F(A2"k&Qm{j}%6F5fUF^ho^`R2u(rF<1A_Tc,yBKF.NA}fazHu{5D', "2%G${]nSWB<IAps5qNwt,c&SF+<p>]6F|O@_32a9!wB<*<5Qia1(<", 'PGu;o`NF*vrWy:Gj"ivK;buyyh4%*(fpnD', 'Pcs_u#"oKQKvTscj)="%u75hU3L[/]Z<*^M;E7g/:y#', "Y!j;el&y|m)E|p!pliN.ppIA", "42~G[@]72wn/iW$t5^A", "McRKJ##j&=Zy$(K", "B!C?KM2OBY|ck{P^Y/", 'c[a$/(#Af`c?i<~5M[}(v@hItQmB5vHwu]Q_)C"^u', "xp3jwJg9Q3ubc(s5tcJ$TFKwW=t(qs.1g2d_wJ64#@#", 'TNB3T"QFO', "m_MN?~YA", "IIprs>C@", '"H)hKtW3', "rqbp=j~", ")=IYZ", "}/wcLd[V", "sv?oX8~", ";X3s(;(C", "A/Z?Fws~", "fzt9D~W3", "w*SuY", "&PJ{~WbA", ".%/5Vfb_", ":w[IV=@u", "S#gpt5(@", "[2+tZ", "Vqo_=:8=", "`dHIpw;t", "E0s7MGpN", "E]mUYX%@", "cBXy%", "aJ^I:jTK", "b4{PGI3K", "CN7/h", "L3p`A!iC", "LD!VR6m+", "~=JZ8FvC", "O!KyoPw/", "BFf$(#y/", "7I(43ZB<", "ii|rPDq/9)", "o$xbWQ:", "&(F~q[`yA", "o$xbWQSK", "%W?F", "2X~IbEFK", "?3eQIqxY", ")50?qVD", "U94Gp)jL", "}?Z$PSTL", "#~Ul9Pmf", "#Lai", '"z@?r()@', "Ga8QgX?P@u!f@", ")WAqgXh~", "5`j;"]), Dq(Sq = function(...ZZ) {
      Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ZZ[Hq[13]] = Hq[19], ZZ[-Hq[14]] = []);
      try {
        Dq(ZZ[Hq[13]] = Object, ZZ[-Hq[14]][Hq[29]]("".__proto__.constructor.name))
      } catch (Wq) {}
      ZZ: for (ZZ[-Hq[15]] = Hq[2]; ZZ[-Hq[15]] < ZZ[Hq[16]][Hq[12]]; ZZ[-Hq[15]]++) try {
        for (ZZ[Hq[13]] = ZZ[Hq[16]][ZZ[-Hq[15]]](), ZZ[Hq[17]] = Hq[2]; ZZ[Hq[17]] < ZZ[-Hq[14]][Hq[12]]; ZZ[Hq[17]]++)
          if (typeof ZZ[Hq[13]][ZZ[-Hq[14]][ZZ[Hq[17]]]] === Hq[18]) continue ZZ;
        return ZZ[Hq[13]]
      } catch (Wq) {}
      return ZZ[Hq[13]] || this
    }() || {}, Lq = Sq.TextDecoder, eq = Sq.Uint8Array, Mq = Sq[Hq[117]], Xq = Sq.String || String, dq = Sq.Array || Array, Eq = function(...ZZ) {
      return Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[30]] = new dq(Hq[42]), ZZ[Hq[0]] = Xq[Hq[26]] || Xq.fromCharCode, ZZ[Hq[9]] = []),
        function(...fZ) {
          for (Dq(fZ[Hq[12]] = Hq[0], fZ[Hq[23]] = Hq[19], fZ[Hq[22]] = Hq[19], fZ[Hq[21]] = fZ[Hq[2]][Hq[12]], ZZ[Hq[9]][Hq[12]] = Hq[2]), fZ[Hq[20]] = Hq[2]; fZ[Hq[20]] < fZ[Hq[21]];) Dq(fZ[Hq[22]] = fZ[Hq[2]][fZ[Hq[20]]++], fZ[Hq[22]] <= Hq[102] ? fZ[Hq[23]] = fZ[Hq[22]] : fZ[Hq[22]] <= 223 ? fZ[Hq[23]] = (fZ[Hq[22]] & Hq[5]) << Hq[25] | fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24] : fZ[Hq[22]] <= 239 ? fZ[Hq[23]] = (fZ[Hq[22]] & Hq[90]) << Hq[28] | (fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24]) << Hq[25] | fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24] : Xq[Hq[26]] ? fZ[Hq[23]] = (fZ[Hq[22]] & Hq[27]) << 18 | (fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24]) << Hq[28] | (fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24]) << Hq[25] | fZ[Hq[2]][fZ[Hq[20]]++] & Hq[24] : (fZ[Hq[23]] = Hq[24], fZ[Hq[20]] += Hq[21]), ZZ[Hq[9]][Hq[29]](ZZ[Hq[30]][fZ[Hq[23]]] || (ZZ[Hq[30]][fZ[Hq[23]]] = ZZ[Hq[0]](fZ[Hq[23]]))));
          return ZZ[Hq[9]].join("")
        }
    }()), Dq(tq = Object[Pq(79)](Hq[41]), iq = void 0), [][Hq[12]] = Hq[2], Pq(107) + "0" in kq && function(...ZZ) {
      Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[16]] = function(...ZZ) {
        if (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = ZZ[Hq[2]].length), ZZ[Hq[0]] < Hq[22]) return Hq[2];
        if (Dq(ZZ[Hq[13]] = Math.max(...ZZ[Hq[2]]), ZZ[Hq[99]] = Math.min(...ZZ[Hq[2]])), ZZ[Hq[13]] === ZZ[Hq[99]]) return Hq[2];
        for (Dq(ZZ[Hq[9]] = Array(ZZ[Hq[0]] - Hq[0]).fill(Number.MAX_SAFE_INTEGER), ZZ[Hq[7]] = Array(ZZ[Hq[0]] - Hq[0]).fill(Number.MIN_SAFE_INTEGER), ZZ[Hq[25]] = Math.ceil((ZZ[Hq[13]] - ZZ[Hq[99]]) / (ZZ[Hq[0]] - Hq[0])), ZZ[Hq[27]] = Hq[2]), ZZ[Hq[100]] = Hq[2]; ZZ[Hq[100]] < ZZ[Hq[0]]; ZZ[Hq[100]]++) ZZ[Hq[2]][ZZ[Hq[100]]] !== ZZ[Hq[99]] && ZZ[Hq[2]][ZZ[Hq[100]]] !== ZZ[Hq[13]] && Dq(ZZ[Hq[27]] = Math.floor((ZZ[Hq[2]][ZZ[Hq[100]]] - ZZ[Hq[99]]) / ZZ[Hq[25]]), ZZ[Hq[9]][ZZ[Hq[27]]] = Math.min(ZZ[Hq[9]][ZZ[Hq[27]]], ZZ[Hq[2]][ZZ[Hq[100]]]), ZZ[Hq[7]][ZZ[Hq[27]]] = Math.max(ZZ[Hq[7]][ZZ[Hq[27]]], ZZ[Hq[2]][ZZ[Hq[100]]]));
        for (Dq(ZZ[Hq[34]] = Number.MIN_SAFE_INTEGER, ZZ[-Hq[74]] = ZZ[Hq[99]]), ZZ[-Hq[101]] = Hq[2]; ZZ[-Hq[101]] < ZZ[Hq[0]] - Hq[0]; ZZ[-Hq[101]]++) ZZ[Hq[9]][ZZ[-Hq[101]]] === Number.MAX_SAFE_INTEGER && ZZ[Hq[7]][ZZ[-Hq[101]]] === Number.MIN_SAFE_INTEGER || Dq(ZZ[Hq[34]] = Math.max(ZZ[Hq[34]], ZZ[Hq[9]][ZZ[-Hq[101]]] - ZZ[-Hq[74]]), ZZ[-Hq[74]] = ZZ[Hq[7]][ZZ[-Hq[101]]]);
        return ZZ[Hq[34]] = Math.max(ZZ[Hq[34]], ZZ[Hq[13]] - ZZ[-Hq[74]]), ZZ[Hq[34]]
      }, console.log(ZZ[Hq[16]]))
    }(), Dq(cq = (...ZZ) => {
      function fZ(...ZZ) {
        return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[-Hq[103]] = 'uLCBRnsq_Gf1mJ~Q<}aMtI.F4NKP>*Y@pvlS"87W?d0Ezwe5:o^9](HX`D2;%T[+y|cAZ/!),k{6h$3jg&O#bxUVi=r', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[4]] = ZZ[Hq[13]].length, ZZ[Hq[104]] = [], ZZ[-Hq[1]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[-Hq[102]] = -Hq[0]), ZZ[Hq[32]] = Hq[2]; ZZ[Hq[32]] < ZZ[Hq[4]]; ZZ[Hq[32]]++)
            if (ZZ[-Hq[45]] = ZZ[-Hq[103]].indexOf(ZZ[Hq[13]][ZZ[Hq[32]]]), ZZ[-Hq[45]] !== -Hq[0])
              if (ZZ[-Hq[102]] < Hq[2]) ZZ[-Hq[102]] = ZZ[-Hq[45]];
              else {
                Dq(ZZ[-Hq[102]] += ZZ[-Hq[45]] * Hq[35], ZZ[-Hq[1]] |= ZZ[-Hq[102]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[-Hq[102]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[104]].push(ZZ[-Hq[1]] & Hq[11]), ZZ[-Hq[1]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[-Hq[102]] = -Hq[0]
              } return ZZ[-Hq[102]] > -Hq[0] && ZZ[Hq[104]].push((ZZ[-Hq[1]] | ZZ[-Hq[102]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[104]])
        }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
      }
      ZZ[Hq[12]] = Hq[0];
      const QZ = function(ZZ) {
          var fZ;
          return {
            meta: {
              ...ZZ.meta,
              formatVersion: 9,
              variation: null !== (fZ = ZZ.meta.variation) && void 0 !== fZ ? fZ : null
            },
            initialChunks: ZZ.initialChunks.map((ZZ => ({
              chunkPos: ZZ.chunkPos,
              rle: ju(ZZ.rle),
              sharedBlockData: Qq("sharedBlockData", ZZ.sharedBlockData)
            }))),
            ticks: ZZ.ticks.map(nq),
            editState: ZZ.editState
          }
        }(ZZ[Hq[2]]),
        aZ = Ku(9);
      ZZ[-Hq[108]] = Hq[19];
      try {
        function yZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[105]] = 'M<_A]P4=kI9!N1wb{sdR)&H5,YpSr:/|X*qV#o7@(}FiQWLB8czxO3$vt+nCEmaKe%j~ul`JDf6ZgU".?G0Ty[>^2;h', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[4]] = ZZ[Hq[13]].length, ZZ[Hq[107]] = [], ZZ[Hq[24]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[106]] = -Hq[0]), ZZ[Hq[10]] = Hq[2]; ZZ[Hq[10]] < ZZ[Hq[4]]; ZZ[Hq[10]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[105]].indexOf(ZZ[Hq[13]][ZZ[Hq[10]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[Hq[106]] < Hq[2]) ZZ[Hq[106]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[Hq[106]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[24]] |= ZZ[Hq[106]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[106]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[107]].push(ZZ[Hq[24]] & Hq[11]), ZZ[Hq[24]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[Hq[106]] = -Hq[0]
              } return ZZ[Hq[106]] > -Hq[0] && ZZ[Hq[107]].push((ZZ[Hq[24]] | ZZ[Hq[106]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[107]])
        }

        function rZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = yZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function NZ(...ZZ) {
          ZZ[Hq[12]] = Hq[2]
        }
        rZ(Hq[108]) in kq && NZ(), ZZ[-Hq[108]] = aZ[rZ(109)](QZ)
      } catch (pZ) {
        function gZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = ':KGarVAIHFRn69g!uB#iqTLCym/"@k~+7<;=]{%s?_PWv5}pEew$xS(&h14)Y^z*|ODNo,cfJX`j[b0.QM>l8dZt32U', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[-Hq[111]] = ZZ[Hq[13]].length, ZZ[-Hq[114]] = [], ZZ[-Hq[113]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[110]] = Hq[2]; ZZ[Hq[110]] < ZZ[-Hq[111]]; ZZ[Hq[110]]++)
            if (ZZ[-Hq[112]] = ZZ[Hq[0]].indexOf(ZZ[Hq[13]][ZZ[Hq[110]]]), ZZ[-Hq[112]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[-Hq[112]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[-Hq[112]] * Hq[35], ZZ[-Hq[113]] |= ZZ[Hq[27]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[-Hq[114]].push(ZZ[-Hq[113]] & Hq[11]), ZZ[-Hq[113]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[-Hq[114]].push((ZZ[-Hq[113]] | ZZ[Hq[27]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[-Hq[114]])
        }

        function IZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = gZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }
        throw Dq(console[IZ(110)](QZ), aZ[IZ(111)](QZ, {
          [IZ(Hq[45]) + IZ(113)]: (...ZZ) => (IZ(114) + "Y" in kq && function(...ZZ) {
            Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[16]] = function(ZZ) {
              var fZ, QZ, aZ, sZ, GZ = ZZ.length;
              for (Dq(fZ = [], QZ = Hq[2], aZ = Hq[2], ZZ.sort(((ZZ, fZ) => ZZ - fZ))), sZ = Hq[2]; sZ < GZ; sZ++)
                if (!(sZ > Hq[2] && ZZ[sZ] === ZZ[sZ - Hq[0]]))
                  for (Dq(QZ = sZ + Hq[0], aZ = GZ - Hq[0]); QZ < aZ;)
                    if (ZZ[sZ] + ZZ[QZ] + ZZ[aZ] < Hq[2]) QZ++;
                    else if (ZZ[sZ] + ZZ[QZ] + ZZ[aZ] > Hq[2]) aZ--;
              else {
                for (fZ.push([ZZ[sZ], ZZ[QZ], ZZ[aZ]]); QZ < aZ && ZZ[QZ] === ZZ[QZ + Hq[0]];) QZ++;
                for (; QZ < aZ && ZZ[aZ] === ZZ[aZ - Hq[0]];) aZ--;
                Dq(QZ++, aZ--)
              }
              return fZ
            }, console.log(ZZ[Hq[16]]))
          }(), iq = [ZZ, {}], Vq(function(...ZZ) {
            return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
              for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = 'jCY;OWPNflp<x=Hu>Rswdck.e?|$&h2}3oXImGJ_Mt,Zbg"4UQ0ai8[ryLB9F7+~TKnA)SV`5E!qD6:@v1z(]{#%/^*', ZZ[Hq[13]] = "" + (ZZ[Hq[2]] || ""), ZZ[-Hq[33]] = ZZ[Hq[13]].length, ZZ[Hq[20]] = [], ZZ[Hq[116]] = Hq[2], ZZ[Hq[45]] = Hq[2], ZZ[Hq[6]] = -Hq[0]), ZZ[Hq[115]] = Hq[2]; ZZ[Hq[115]] < ZZ[-Hq[33]]; ZZ[Hq[115]]++)
                if (ZZ[Hq[34]] = ZZ[Hq[0]].indexOf(ZZ[Hq[13]][ZZ[Hq[115]]]), ZZ[Hq[34]] !== -Hq[0])
                  if (ZZ[Hq[6]] < Hq[2]) ZZ[Hq[6]] = ZZ[Hq[34]];
                  else {
                    Dq(ZZ[Hq[6]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[116]] |= ZZ[Hq[6]] << ZZ[Hq[45]], ZZ[Hq[45]] += (ZZ[Hq[6]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                    do {
                      Dq(ZZ[Hq[20]].push(ZZ[Hq[116]] & Hq[11]), ZZ[Hq[116]] >>= Hq[10], ZZ[Hq[45]] -= Hq[10])
                    } while (ZZ[Hq[45]] > Hq[27]);
                    ZZ[Hq[6]] = -Hq[0]
                  } return ZZ[Hq[6]] > -Hq[0] && ZZ[Hq[20]].push((ZZ[Hq[116]] | ZZ[Hq[6]] << ZZ[Hq[45]]) & Hq[11]), Uq(ZZ[Hq[20]])
            }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
          }(115)))
        })), pZ
      }
      const sZ = qu(9, ZZ[-Hq[108]]),
        GZ = uv[Hq[117]][Pq(Hq[107])](Hq[20]);
      return GZ[fZ(117) + fZ(Hq[104]) + "E"](9), uv[Hq[117]].concat([GZ, sZ])
    }, bq = (...ZZ) => {
      function fZ(...ZZ) {
        return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = function(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = '6BfcApeHilbjZn%LwRg_=[S4vq3`{hF#+/9Dtsy]d(;&*km>O,7$E2VrJ)C|~zQ0.WM^"xo?N@<aGIPTUY5:uK!1X}8', ZZ[-Hq[118]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[21]] = ZZ[-Hq[118]].length, ZZ[Hq[20]] = [], ZZ[Hq[63]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[6]] = -Hq[0]), ZZ[Hq[32]] = Hq[2]; ZZ[Hq[32]] < ZZ[Hq[21]]; ZZ[Hq[32]]++)
            if (ZZ[Hq[34]] = ZZ[Hq[0]].indexOf(ZZ[-Hq[118]][ZZ[Hq[32]]]), ZZ[Hq[34]] !== -Hq[0])
              if (ZZ[Hq[6]] < Hq[2]) ZZ[Hq[6]] = ZZ[Hq[34]];
              else {
                Dq(ZZ[Hq[6]] += ZZ[Hq[34]] * Hq[35], ZZ[Hq[63]] |= ZZ[Hq[6]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[6]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[Hq[20]].push(ZZ[Hq[63]] & Hq[11]), ZZ[Hq[63]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[Hq[6]] = -Hq[0]
              } return ZZ[Hq[6]] > -Hq[0] && ZZ[Hq[20]].push((ZZ[Hq[63]] | ZZ[Hq[6]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[Hq[20]])
        }(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
      }
      ZZ[Hq[12]] = Hq[0];
      const QZ = tu(ZZ[Hq[2]]);
      if (QZ[fZ(Hq[49]) + fZ(Hq[114])]) {
        function aZ(...ZZ) {
          for (Dq(ZZ[Hq[12]] = Hq[0], ZZ[Hq[0]] = 'x@~wIJ1i%s;7Vj"`EvR^+ckmC.p8HD?5Q2NrPO]MB[3SY}X{LKeaAT/UZztyh,WulgF&0Gf<n(#b_q49!|=:$>d)6*o', ZZ[Hq[22]] = "" + (ZZ[Hq[2]] || ""), ZZ[Hq[4]] = ZZ[Hq[22]].length, ZZ[-Hq[120]] = [], ZZ[Hq[63]] = Hq[2], ZZ[Hq[8]] = Hq[2], ZZ[Hq[27]] = -Hq[0]), ZZ[Hq[10]] = Hq[2]; ZZ[Hq[10]] < ZZ[Hq[4]]; ZZ[Hq[10]]++)
            if (ZZ[Hq[119]] = ZZ[Hq[0]].indexOf(ZZ[Hq[22]][ZZ[Hq[10]]]), ZZ[Hq[119]] !== -Hq[0])
              if (ZZ[Hq[27]] < Hq[2]) ZZ[Hq[27]] = ZZ[Hq[119]];
              else {
                Dq(ZZ[Hq[27]] += ZZ[Hq[119]] * Hq[35], ZZ[Hq[63]] |= ZZ[Hq[27]] << ZZ[Hq[8]], ZZ[Hq[8]] += (ZZ[Hq[27]] & Hq[36]) > Hq[37] ? Hq[38] : Hq[39]);
                do {
                  Dq(ZZ[-Hq[120]].push(ZZ[Hq[63]] & Hq[11]), ZZ[Hq[63]] >>= Hq[10], ZZ[Hq[8]] -= Hq[10])
                } while (ZZ[Hq[8]] > Hq[27]);
                ZZ[Hq[27]] = -Hq[0]
              } return ZZ[Hq[27]] > -Hq[0] && ZZ[-Hq[120]].push((ZZ[Hq[63]] | ZZ[Hq[27]] << ZZ[Hq[8]]) & Hq[11]), Uq(ZZ[-Hq[120]])
        }

        function sZ(...ZZ) {
          return ZZ[Hq[12]] = Hq[0], typeof Aq[ZZ[Hq[2]]] === Hq[18] ? Aq[ZZ[Hq[2]]] = aZ(Wq[ZZ[Hq[2]]]) : Aq[ZZ[Hq[2]]]
        }

        function GZ(...ZZ) {
          Dq(ZZ[Hq[12]] = Hq[2], ZZ[Hq[33]] = function(...fZ) {
            return Dq(fZ[Hq[12]] = Hq[22], fZ[-Hq[35]] = [], fZ[Hq[21]] = fZ[Hq[2]].length, fZ[Hq[2]].sort(((ZZ, fZ) => ZZ - fZ)), ZZ[Hq[4]](fZ[-Hq[35]], [], Hq[2], fZ[Hq[21]], fZ[Hq[2]], fZ[Hq[0]])), fZ[-Hq[35]]
          }, ZZ[Hq[4]] = function(...fZ) {
            if (Dq(fZ[Hq[12]] = Hq[25], fZ[-Hq[121]] = Hq[41]), !(fZ[Hq[7]] < Hq[2])) {
              if (fZ[Hq[7]] === Hq[2]) return fZ[Hq[2]].push(fZ[Hq[0]]);
              for (fZ[Hq[27]] = fZ[Hq[22]]; fZ[Hq[27]] < fZ[Hq[21]] && !(fZ[Hq[20]][fZ[Hq[27]]] > fZ[Hq[7]]); fZ[Hq[27]]++) fZ[Hq[27]] > fZ[Hq[22]] && fZ[Hq[20]][fZ[Hq[27]]] === fZ[Hq[20]][fZ[Hq[27]] - Hq[0]] || Dq(fZ[-Hq[121]] = Array.from(fZ[Hq[0]]), fZ[-Hq[121]].push(fZ[Hq[20]][fZ[Hq[27]]]), ZZ[Hq[4]](fZ[Hq[2]], fZ[-Hq[121]], fZ[Hq[27]] + Hq[0], fZ[Hq[21]], fZ[Hq[20]], fZ[Hq[7]] - fZ[Hq[20]][fZ[Hq[27]]]))
            }
          }, console.log(ZZ[Hq[33]]))
        }
        return sZ(Hq[84]) + "T" in kq && GZ(),
          function(ZZ) {
            var fZ, QZ, aZ, sZ, GZ;
            const pZ = null === (fZ = ZZ.meta) || void 0 === fZ ? void 0 : fZ.formatVersion;
            if (!(0, Eu.e)(pZ)) throw new Error(`Unsupported recording format version: ${pZ}`);
            if (!Array.isArray(ZZ.initialChunks) || !Array.isArray(ZZ.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const rZ of ZZ.ticks)
              if (!Array.isArray(rZ.structuralEvents) || !Array.isArray(rZ.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const yZ = {
              ...ZZ.meta
            };
            return yZ.formatVersion = 9, (0, If.I)(yZ.variation) && delete yZ.variation, {
              meta: yZ,
              initialChunks: ZZ.initialChunks.map((ZZ => {
                var fZ;
                return {
                  chunkPos: ZZ.chunkPos,
                  rle: Bu(ZZ.rle),
                  sharedBlockData: null !== (fZ = aq("sharedBlockData", ZZ.sharedBlockData)) && void 0 !== fZ ? fZ : []
                }
              })),
              ticks: ZZ.ticks.map(Jq),
              editState: {
                cameraKeyframes: null !== (QZ = null === (aZ = ZZ.editState) || void 0 === aZ ? void 0 : aZ.cameraKeyframes) && void 0 !== QZ ? QZ : [],
                playbackMark: null !== (sZ = null === (GZ = ZZ.editState) || void 0 === GZ ? void 0 : GZ.playbackMark) && void 0 !== sZ ? sZ : null
              }
            }
          }(Ku(QZ[Hq[122]])[sZ(122)](QZ[sZ(123) + sZ(Hq[66])]))
      }
      throw new Ou(QZ[Hq[122]])
    });
    var Yq = QZ(859);
    const Oq = {
      description: "Bloxd Replay",
      accept: {
        [Kv.c]: Kv.b
      }
    };

    function Fq() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Yq.b)()
    }

    function Tq(ZZ) {
      return ZZ instanceof DOMException && "AbortError" === ZZ.name
    }
    async function Rq(ZZ) {
      if (ZZ && await async function(ZZ) {
          const fZ = {
            mode: "readwrite"
          };
          return "granted" === await ZZ.queryPermission(fZ) || "granted" === await ZZ.requestPermission(fZ)
        }(ZZ)) return ZZ;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Kv.h)(),
          types: [Oq]
        })
      } catch (fZ) {
        if (Tq(fZ)) return null;
        throw fZ
      }
    }
    async function mq(ZZ, fZ) {
      const QZ = await ZZ.createWritable();
      await QZ.write(new Blob([fZ], {
        type: Kv.c
      })), await QZ.close()
    }
    var lq = QZ(10648);
    let xq = !1;
    async function wq(ZZ, fZ) {
      var QZ, aZ;
      const {
        files: sZ
      } = fZ, GZ = sZ.replayKey();
      if (null === GZ) return "none";
      if (xq) throw new Error(lq.e.saveBusy.text);
      const pZ = null !== (QZ = null === (aZ = sZ.saveRefusal) || void 0 === aZ ? void 0 : aZ.call(sZ)) && void 0 !== QZ ? QZ : null;
      if (null !== pZ) throw new Error(pZ);
      if (!fZ.pickerSupported() && !fZ.downloadSupported()) throw new Error(lq.e.appCantSave.text);
      xq = !0;
      try {
        return await async function(ZZ, fZ, QZ) {
          const {
            files: aZ
          } = fZ, sZ = () => aZ.replayKey() === QZ, GZ = (ZZ, fZ) => {
            sZ() && aZ.markSaved(ZZ, fZ)
          };
          let pZ = null;
          if (fZ.pickerSupported()) {
            try {
              if (pZ = await fZ.chooseFile(ZZ ? null : aZ.fileHandle()), null === pZ) return "GZ"
            } catch (rZ) {
              fZ.onFallback(rZ)
            }
            if (!sZ()) throw new Error(lq.e.saveClosed.text)
          }
          const yZ = await aZ.encode();
          if (null === yZ) {
            if (null !== pZ) throw new Error(lq.e.saveClosed.text);
            return "none"
          }
          if (null !== pZ) try {
            return await fZ.write(pZ, yZ), GZ(pZ), "written"
          } catch (rZ) {
            fZ.onFallback(rZ)
          }
          return GZ(null, fZ.download(yZ)), "downloaded"
        }(ZZ, fZ, GZ)
      } finally {
        xq = !1
      }
    }
    var jq = QZ(43215),
      Bq = QZ(10645),
      Zz = QZ(10677),
      fz = QZ(43224);
    const Qz = [{
        label: "Linear",
        easing: fz.l
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: fz.f
      }, {
        label: "Ease Out",
        easing: fz.j
      }, {
        label: "Ease In Out",
        easing: fz.d
      }],
      az = 200,
      sz = 150;

    function Gz(ZZ) {
      const fZ = ZZ => Number(ZZ.toFixed(3)).toString();
      return `cubic-bezier(${fZ(ZZ[0])}, ${fZ(ZZ[1])}, ${fZ(ZZ[2])}, ${fZ(ZZ[3])})`
    }

    function pz(ZZ, fZ) {
      return {
        cx: 25 + ZZ * sz,
        cy: 25 + (1 - fZ) * sz
      }
    }

    function yz(ZZ, fZ, QZ) {
      const aZ = ZZ - QZ.left,
        sZ = fZ - QZ.top;
      return {
        x: OZ.d.clamp((aZ - 25) / sz, 0, 1),
        y: OZ.d.clamp(1 - (sZ - 25) / sz, -1, 2)
      }
    }

    function rz(ZZ, fZ, QZ, aZ, sZ) {
      return {
        x: (0, fz.u)(ZZ, QZ, sZ),
        y: (0, fz.u)(fZ, aZ, sZ)
      }
    }
    const Nz = (0, GZ.memo)((function(ZZ) {
        let {
          value: fZ,
          onChange: QZ
        } = ZZ;
        const aZ = (0, GZ.useRef)(null),
          sZ = (0, GZ.useRef)(null),
          [pZ, yZ] = (0, GZ.useState)(null),
          rZ = (0, GZ.useCallback)((() => {
            const ZZ = aZ.current;
            if (!ZZ) return;
            const QZ = ZZ.getContext("2d");
            if (!QZ) return;
            const sZ = window.devicePixelRatio || 1;
            ZZ.width = az * sZ, ZZ.height = az * sZ, QZ.setTransform(sZ, 0, 0, sZ, 0, 0), QZ.clearRect(0, 0, az, az), QZ.fillStyle = "rgba(38, 52, 93, 0.85)", QZ.fillRect(0, 0, az, az), QZ.beginPath();
            const GZ = pz(0, 0),
              yZ = pz(1, 1);
            QZ.moveTo(GZ.cx, GZ.cy), QZ.lineTo(yZ.cx, yZ.cy), QZ.strokeStyle = "rgba(164, 164, 164, 0.35)", QZ.setLineDash([3, 3]), QZ.stroke(), QZ.setLineDash([]);
            const [rZ, NZ, gZ, IZ] = fZ, CZ = pz(rZ, NZ), KZ = pz(gZ, IZ);
            QZ.strokeStyle = "rgba(252, 211, 115, 0.55)", QZ.lineWidth = 1.5, QZ.beginPath(), QZ.moveTo(GZ.cx, GZ.cy), QZ.lineTo(CZ.cx, CZ.cy), QZ.moveTo(yZ.cx, yZ.cy), QZ.lineTo(KZ.cx, KZ.cy), QZ.stroke(), QZ.strokeStyle = "#fcd373", QZ.lineWidth = 2, QZ.beginPath();
            for (let fZ = 0; fZ <= 50; fZ++) {
              const ZZ = rz(rZ, NZ, gZ, IZ, fZ / 50),
                aZ = pz(ZZ.x, ZZ.y);
              0 === fZ ? QZ.moveTo(aZ.cx, aZ.cy) : QZ.lineTo(aZ.cx, aZ.cy)
            }
            QZ.stroke();
            const vZ = (ZZ, fZ, aZ) => {
              QZ.beginPath(), QZ.arc(ZZ, fZ, aZ ? 6 : 5, 0, 2 * Math.PI), QZ.fillStyle = aZ ? "#ffb914" : "#fcd373", QZ.fill(), QZ.strokeStyle = "#1a1f2e", QZ.lineWidth = 1.5, QZ.stroke()
            };
            vZ(CZ.cx, CZ.cy, "p1" === pZ), vZ(KZ.cx, KZ.cy, "p2" === pZ)
          }), [pZ, fZ]);
        (0, GZ.useEffect)((() => {
          rZ()
        }), [rZ]);
        const NZ = (0, GZ.useCallback)(((ZZ, GZ) => {
            const pZ = aZ.current,
              yZ = sZ.current;
            if (!pZ || !yZ) return;
            const rZ = pZ.getBoundingClientRect(),
              {
                x: NZ,
                y: gZ
              } = yz(ZZ, GZ, rZ);
            QZ("p1" === yZ ? [NZ, gZ, fZ[2], fZ[3]] : [fZ[0], fZ[1], NZ, gZ])
          }), [QZ, fZ]),
          gZ = (0, GZ.useCallback)((ZZ => {
            const QZ = aZ.current;
            if (!QZ) return;
            const GZ = QZ.getBoundingClientRect();
            let {
              x: pZ,
              y: rZ
            } = yz(ZZ.clientX, ZZ.clientY, GZ);
            pZ = OZ.d.clamp(pZ, 0, 1), rZ = OZ.d.clamp(rZ, 0, 1);
            const [gZ, IZ, CZ, KZ] = fZ.map((ZZ => OZ.d.clamp(ZZ, 0, 1))), vZ = Math.hypot(pZ - gZ, rZ - IZ), uZ = Math.hypot(pZ - CZ, rZ - KZ), qZ = vZ <= uZ ? "p1" : "p2";
            ("p1" === qZ ? vZ : uZ) > .12 || (sZ.current = qZ, yZ(qZ), QZ.setPointerCapture(ZZ.pointerId), NZ(ZZ.clientX, ZZ.clientY))
          }), [NZ, fZ]),
          CZ = (0, GZ.useCallback)((ZZ => {
            sZ.current && NZ(ZZ.clientX, ZZ.clientY)
          }), [NZ]),
          KZ = (0, GZ.useCallback)((ZZ => {
            sZ.current = null, yZ(null), ZZ.currentTarget.hasPointerCapture(ZZ.pointerId) && ZZ.currentTarget.releasePointerCapture(ZZ.pointerId)
          }), []);
        return (0, IZ.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, IZ.jsx)("canvas", {
            ref: aZ,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: az,
              height: az
            },
            onPointerDown: gZ,
            onPointerMove: CZ,
            onPointerUp: KZ,
            onPointerCancel: KZ
          }), (0, IZ.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: Gz(fZ)
          })]
        })
      })),
      gz = 12;

    function Iz(ZZ) {
      return {
        left: ZZ.left + ZZ.width / 2,
        top: ZZ.top - 8
      }
    }

    function Cz(ZZ, fZ) {
      const [QZ, aZ] = (0, GZ.useState)(null);
      return (0, GZ.useLayoutEffect)((() => {
        const QZ = ZZ.current;
        if (!QZ) return;
        const {
          width: sZ,
          height: GZ
        } = QZ.getBoundingClientRect();
        aZ(function(ZZ, fZ, QZ) {
          const aZ = window.innerWidth,
            sZ = window.innerHeight,
            GZ = fZ / 2;
          let pZ = ZZ.left + ZZ.width / 2;
          pZ = Math.max(gz + GZ, Math.min(pZ, aZ - gz - GZ));
          const yZ = ZZ.top - 8 - gz,
            rZ = sZ - ZZ.bottom - 8 - gz,
            NZ = yZ < QZ && rZ >= yZ;
          let gZ;
          NZ ? (gZ = ZZ.bottom + 8, gZ + QZ > sZ - gz && (gZ = sZ - gz - QZ), gZ = Math.max(gz, gZ)) : (gZ = ZZ.top - 8, gZ - QZ < gz && (gZ = gz + QZ));
          return {
            left: pZ,
            top: gZ,
            placeBelow: NZ
          }
        }(fZ, sZ, GZ))
      }), [fZ, ZZ]), QZ
    }

    function Kz(ZZ, fZ, QZ) {
      (0, GZ.useEffect)((() => (0, zg.d)("pointerdown", (aZ => {
        var sZ, GZ;
        const pZ = aZ.target;
        pZ instanceof Node && (null !== (sZ = ZZ.current) && void 0 !== sZ && sZ.contains(pZ) || null !== QZ && void 0 !== QZ && null !== (GZ = QZ.current) && void 0 !== GZ && GZ.contains(pZ) || (0, rQ.m)(pZ) || fZ())
      }))), [QZ, fZ, ZZ])
    }

    function vz(ZZ) {
      let {
        label: fZ,
        value: QZ,
        onChange: aZ
      } = ZZ;
      return (0, IZ.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, IZ.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: fZ
        }), (0, IZ.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((ZZ, fZ) => (0, IZ.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, IZ.jsx)("span", {
              children: ZZ
            }), (0, IZ.jsx)("input", {
              type: "number",
              step: "any",
              value: QZ[fZ],
              onChange: ZZ => {
                const sZ = Number.parseFloat(ZZ.target.value);
                if (Number.isNaN(sZ)) return;
                const GZ = [QZ[0], QZ[1], QZ[2]];
                GZ[fZ] = sZ, aZ(GZ)
              }
            })]
          }, ZZ)))
        })]
      })
    }
    const uz = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ, aZ;
        let {
          keyframe: sZ,
          anchor: pZ,
          hasOutgoingSegment: rZ,
          onClose: NZ,
          onApply: gZ,
          onDelete: CZ,
          onUseCurrentCamera: KZ
        } = ZZ;
        const vZ = (0, GZ.useRef)(null),
          uZ = Cz(vZ, pZ.rect),
          [qZ, zZ] = (0, GZ.useState)((() => [sZ.position[0], sZ.position[1], sZ.position[2]])),
          [hZ, oZ] = (0, GZ.useState)((() => [sZ.direction[0], sZ.direction[1], sZ.direction[2]])),
          [nZ, JZ] = (0, GZ.useState)((() => sZ.easing));
        (0, GZ.useEffect)((() => {
          zZ([sZ.position[0], sZ.position[1], sZ.position[2]]), oZ([sZ.direction[0], sZ.direction[1], sZ.direction[2]]), JZ(sZ.easing)
        }), [sZ]), Kz(vZ, NZ);
        const cZ = (0, GZ.useCallback)((() => {
            gZ({
              oC: sZ.oC,
              position: qZ,
              direction: hZ,
              easing: nZ
            }), NZ()
          }), [hZ, nZ, sZ.oC, gZ, NZ, qZ]),
          bZ = (0, GZ.useCallback)((() => {
            CZ(sZ.oC), NZ()
          }), [sZ.oC, CZ, NZ]),
          AZ = (0, GZ.useCallback)((() => {
            const ZZ = KZ();
            ZZ && (zZ([ZZ.position[0], ZZ.position[1], ZZ.position[2]]), oZ([ZZ.direction[0], ZZ.direction[1], ZZ.direction[2]]))
          }), [KZ]),
          WZ = Iz(pZ.rect);
        return (0, IZ.jsxs)(Ss.d, {
          level: 3,
          ref: vZ,
          className: yZ()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (fZ = null === uZ || void 0 === uZ ? void 0 : uZ.placeBelow) && void 0 !== fZ && fZ,
            Positioned: null !== uZ
          }),
          style: {
            left: `${null!==(QZ=null===uZ||void 0===uZ?void 0:uZ.left)&&void 0!==QZ?QZ:WZ.left}px`,
            top: `${null!==(aZ=null===uZ||void 0===uZ?void 0:uZ.top)&&void 0!==aZ?aZ:WZ.top}px`
          },
          onPointerDown: ZZ => {
            ZZ.stopPropagation()
          },
          children: [(0, IZ.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, IZ.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, IZ.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", pZ.oC]
            })]
          }), (0, IZ.jsx)(vz, {
            label: "Position",
            value: qZ,
            onChange: zZ
          }), (0, IZ.jsx)(vz, {
            label: "Direction",
            value: hZ,
            onChange: oZ
          }), rZ && (0, IZ.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, IZ.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, IZ.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: Qz.map((ZZ => {
                const fZ = (QZ = nZ, aZ = ZZ.easing, QZ[0] === aZ[0] && QZ[1] === aZ[1] && QZ[2] === aZ[2] && QZ[3] === aZ[3]);
                var QZ, aZ;
                return (0, IZ.jsx)(es.U, {
                  className: yZ()("ReplayKeyframePopoverPreset", {
                    Active: fZ
                  }),
                  onClick: () => {
                    JZ(ZZ.easing)
                  },
                  children: ZZ.label
                }, ZZ.label)
              }))
            }), (0, IZ.jsx)(Nz, {
              value: nZ,
              onChange: JZ
            })]
          }), (0, IZ.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, IZ.jsx)(es.d, {
              className: "ReplayViewerCompactButton",
              onClick: AZ,
              children: "Use current view"
            }), (0, IZ.jsx)(es.k, {
              className: "ReplayViewerCompactButton",
              onClick: cZ,
              children: "Apply"
            }), (0, IZ.jsx)(es.M, {
              className: "ReplayViewerCompactButton",
              onClick: bZ,
              children: "Delete"
            })]
          })]
        })
      })),
      qz = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ, aZ;
        let {
          anchor: sZ,
          hasPlaybackMark: pZ,
          onClose: rZ,
          onMark: NZ,
          onZoom: gZ,
          onCrop: CZ,
          onDeleteKeyframes: KZ,
          onClearMark: vZ
        } = ZZ;
        const uZ = (0, GZ.useRef)(null),
          qZ = Cz(uZ, sZ.rect),
          zZ = Iz(sZ.rect),
          hZ = {
            startTick: sZ.startTick,
            endTick: sZ.endTick
          },
          oZ = sZ.endTick > sZ.startTick;
        return Kz(uZ, rZ), (0, IZ.jsx)(Ss.d, {
          level: 3,
          ref: uZ,
          className: yZ()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (fZ = null === qZ || void 0 === qZ ? void 0 : qZ.placeBelow) && void 0 !== fZ && fZ,
            Positioned: null !== qZ
          }),
          style: {
            left: `${null!==(QZ=null===qZ||void 0===qZ?void 0:qZ.left)&&void 0!==QZ?QZ:zZ.left}px`,
            top: `${null!==(aZ=null===qZ||void 0===qZ?void 0:qZ.top)&&void 0!==aZ?aZ:zZ.top}px`
          },
          onPointerDown: ZZ => {
            ZZ.stopPropagation()
          },
          children: (0, IZ.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, IZ.jsx)(es.k, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                NZ(hZ)
              },
              disabled: !oZ,
              children: (0, IZ.jsx)("span", {
                children: " Play range "
              })
            }), (0, IZ.jsx)(es.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                gZ(hZ)
              },
              children: (0, IZ.jsx)("span", {
                children: " Zoom "
              })
            }), (0, IZ.jsx)(es.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                CZ(hZ)
              },
              disabled: !oZ,
              children: (0, IZ.jsx)("span", {
                children: " Crop "
              })
            }), (0, IZ.jsx)(es.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                KZ(hZ)
              },
              children: (0, IZ.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), pZ && (0, IZ.jsx)(es.U, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                vZ()
              },
              children: (0, IZ.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var zz = QZ(5467);

    function hz(ZZ) {
      ZZ.stopPropagation()
    }

    function oz(ZZ) {
      let {
        cluster: fZ,
        YC: QZ,
        onSeek: aZ
      } = ZZ;
      const [sZ] = fZ.markers, GZ = fZ.markers.length, pZ = fZ.markers.every((ZZ => ZZ.tone === sZ.tone));
      return (0, IZ.jsx)(Ur.h, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, IZ.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: fZ.markers.map(((ZZ, fZ) => (0, IZ.jsxs)("div", {
            children: [(0, IZ.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, Zz.k)(ZZ.oC, QZ)
            }), " ", ZZ.label]
          }, fZ)))
        }),
        children: (0, IZ.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": pZ ? sZ.tone : "neutral",
          style: {
            left: `${fZ.left}%`
          },
          onPointerDown: hz,
          onClick: () => {
            aZ(sZ.oC)
          },
          "aria-label": 1 === GZ ? sZ.label : `${GZ} moments, the first: ${sZ.label}`,
          children: 1 === GZ ? (0, IZ.jsx)(iZ.d, {
            name: sZ.icon
          }) : GZ
        })
      })
    }
    const nz = (0, GZ.memo)((function(ZZ) {
        let {
          moments: fZ,
          viewStart: QZ,
          viewEnd: aZ,
          YC: sZ,
          onSeekMoment: pZ
        } = ZZ;
        const yZ = (0, GZ.useRef)(null),
          [rZ, NZ] = (0, GZ.useState)({
            track: 0,
            marker: 0
          });
        (0, GZ.useEffect)((() => {
          const ZZ = yZ.current,
            fZ = () => {
              NZ({
                track: ZZ.clientWidth,
                marker: parseFloat(getComputedStyle(ZZ).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            QZ = new ResizeObserver(fZ);
          QZ.observe(ZZ), window.addEventListener("resize", fZ);
          const aZ = window.matchMedia("(pointer: coarse)");
          return aZ.addEventListener("change", fZ), () => {
            QZ.disconnect(), window.removeEventListener("resize", fZ), aZ.removeEventListener("change", fZ)
          }
        }), []);
        const gZ = (0, GZ.useMemo)((() => rZ.track > 0 ? function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = [];
          for (const pZ of ZZ) {
            const ZZ = (0, Zz.G)(pZ.oC, fZ, QZ),
              yZ = GZ[GZ.length - 1];
            void 0 !== yZ && (ZZ - yZ.left) / 100 * aZ < sZ ? yZ.markers.push(pZ) : GZ.push({
              left: ZZ,
              markers: [pZ]
            })
          }
          return GZ.flatMap((ZZ => {
            const aZ = ZZ.markers.filter((ZZ => ZZ.oC >= fZ)),
              sZ = 0 === aZ.length ? -1 : (0, Zz.G)(aZ[0].oC, fZ, QZ);
            return sZ >= 0 && sZ <= 100 ? [{
              left: sZ,
              markers: aZ
            }] : []
          }))
        }(fZ.markers, QZ, aZ, rZ.track, rZ.marker) : []), [fZ.markers, aZ, QZ, rZ]);
        return (0, IZ.jsx)("div", {
          ref: yZ,
          className: "ReplayTimelineMoments",
          children: gZ.map((ZZ => (0, IZ.jsx)(oz, {
            cluster: ZZ,
            YC: sZ,
            onSeek: pZ
          }, ZZ.markers[0].oC)))
        })
      })),
      Jz = (0, GZ.memo)((function(ZZ) {
        let {
          moments: fZ
        } = ZZ;
        return null === fZ.followed ? null : (0, IZ.jsx)(zz.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, IZ.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: fZ.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: fZ.scope,
          onChange: fZ.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      cz = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ;
        let {
          maxTick: aZ,
          displayTick: sZ,
          YC: pZ,
          cameraKeyframes: rZ,
          playbackMark: NZ,
          moments: gZ,
          onSeek: CZ,
          onPause: KZ,
          onScrubTickChange: vZ,
          onMoveCameraKeyframe: uZ,
          onUpdateCameraKeyframe: qZ,
          onDeleteCameraKeyframe: zZ,
          onUseCurrentCamera: hZ,
          onMarkRange: oZ,
          onCropRange: nZ,
          onDeleteKeyframesInRange: JZ,
          onClearMark: cZ,
          zoomLevel: bZ,
          onZoomLevelChange: AZ
        } = ZZ;
        const WZ = (0, GZ.useRef)(null),
          SZ = (0, GZ.useRef)(null),
          LZ = (0, GZ.useRef)(!1),
          eZ = (0, GZ.useRef)(!1),
          MZ = (0, GZ.useRef)(bZ),
          XZ = (0, GZ.useRef)(null),
          dZ = (0, GZ.useRef)(null),
          EZ = (0, GZ.useRef)(null),
          tZ = (0, GZ.useRef)(null),
          [iZ, HZ] = (0, GZ.useState)(null),
          [PZ, UZ] = (0, GZ.useState)(sZ),
          [kZ, VZ] = (0, GZ.useState)(null),
          [DZ, YZ] = (0, GZ.useState)(null),
          [OZ, FZ] = (0, GZ.useState)(null),
          [TZ, RZ] = (0, GZ.useState)(null),
          mZ = (0, GZ.useMemo)((() => rZ.map((ZZ => ZZ.oC))), [rZ]),
          lZ = null !== iZ && void 0 !== iZ ? iZ : sZ,
          {
            viewStart: xZ,
            viewEnd: wZ
          } = (0, GZ.useMemo)((() => (0, Zz.j)({
            maxTick: aZ,
            zoomLevel: bZ,
            centerTick: PZ
          })), [aZ, bZ, PZ]);
        (0, GZ.useEffect)((() => {
          if (null !== iZ || null !== dZ.current || null !== EZ.current || null !== tZ.current) return;
          if (LZ.current) return void(LZ.current = !1);
          if (eZ.current) return void(eZ.current = !1);
          const ZZ = MZ.current !== bZ;
          MZ.current = bZ, ZZ && UZ(sZ)
        }), [bZ, sZ, iZ]);
        const jZ = (0, GZ.useCallback)((ZZ => {
            let fZ = (0, Zz.h)(ZZ, aZ);
            return NZ && (fZ = Math.max(NZ.inTick, Math.min(fZ, NZ.outTick))), fZ
          }), [aZ, NZ]),
          BZ = (0, GZ.useCallback)((ZZ => {
            var fZ;
            const QZ = (0, Zz.E)(ZZ, pZ, NZ, null !== (fZ = null === gZ || void 0 === gZ ? void 0 : gZ.gameMark) && void 0 !== fZ ? fZ : null);
            QZ.clearMark && cZ(), QZ.pastMark ? (KZ(), CZ(QZ.oC, {
              ignorePlaybackMark: !0
            })) : CZ(QZ.oC)
          }), [null === gZ || void 0 === gZ ? void 0 : gZ.gameMark, cZ, KZ, CZ, NZ, pZ]),
          Zf = (0, GZ.useCallback)(((ZZ, fZ) => {
            const QZ = jZ(ZZ);
            CZ(QZ), fZ && UZ(QZ)
          }), [jZ, CZ]),
          ff = (0, GZ.useCallback)(((ZZ, fZ) => {
            const QZ = jZ(ZZ);
            HZ(QZ), vZ(QZ), Zf(QZ, fZ)
          }), [jZ, Zf, vZ]),
          Qf = (0, GZ.useCallback)((() => {
            HZ((ZZ => (null !== ZZ && UZ(ZZ), null))), vZ(null)
          }), [vZ]),
          af = (0, GZ.useCallback)((() => {
            FZ(null), RZ(null)
          }), []),
          sf = (0, GZ.useCallback)((ZZ => {
            const fZ = WZ.current;
            if (!fZ) return 0;
            const QZ = (0, Zz.o)(ZZ, fZ);
            return (0, Zz.h)((0, Zz.A)(QZ, xZ, wZ), aZ)
          }), [aZ, wZ, xZ]),
          Gf = (0, GZ.useCallback)((ZZ => {
            const fZ = SZ.current;
            if (!fZ) return 0;
            const QZ = (0, Zz.o)(ZZ, fZ);
            return (0, Zz.h)((0, Zz.A)(QZ, 0, aZ), aZ)
          }), [aZ]),
          pf = (0, GZ.useMemo)((() => {
            if (!kZ) return [...mZ];
            const ZZ = mZ.filter((ZZ => ZZ !== kZ.fromTick));
            return ZZ.push(kZ.previewTick), ZZ.sort(((ZZ, fZ) => ZZ - fZ)), ZZ
          }), [mZ, kZ]),
          yf = (0, GZ.useMemo)((() => {
            var ZZ;
            return DZ && null !== (ZZ = rZ.find((ZZ => ZZ.oC === DZ.oC))) && void 0 !== ZZ ? ZZ : null
          }), [rZ, DZ]),
          rf = (0, GZ.useMemo)((() => !!yf && rZ.some((ZZ => ZZ.oC > yf.oC))), [rZ, yf]);
        (0, GZ.useEffect)((() => {
          DZ && !yf && YZ(null)
        }), [DZ, yf]), (0, GZ.useEffect)((() => {
          if (!TZ) return () => {};
          const ZZ = ZZ => {
            "Escape" === ZZ.key && af()
          };
          return window.addEventListener("keydown", ZZ), () => {
            window.removeEventListener("keydown", ZZ)
          }
        }), [af, TZ]);
        const Nf = (0, GZ.useCallback)(((ZZ, fZ) => {
            af(), KZ(), CZ(ZZ, {
              ignorePlaybackMark: !0
            }), YZ({
              oC: ZZ,
              rect: fZ.getBoundingClientRect()
            })
          }), [af, KZ, CZ]),
          gf = (0, GZ.useCallback)(((ZZ, fZ) => QZ => {
            0 === QZ.button && (QZ.stopPropagation(), YZ(null), af(), KZ(), XZ.current = {
              fromTick: ZZ,
              startX: QZ.clientX,
              startY: QZ.clientY,
              didDrag: !1,
              track: fZ
            }, VZ({
              fromTick: ZZ,
              previewTick: ZZ,
              track: fZ
            }), QZ.currentTarget.setPointerCapture(QZ.pointerId))
          }), [af, KZ]),
          If = (0, GZ.useCallback)((ZZ => {
            if (!kZ) return;
            ZZ.stopPropagation();
            const fZ = XZ.current;
            if (fZ && !fZ.didDrag) {
              const QZ = ZZ.clientX - fZ.startX,
                aZ = ZZ.clientY - fZ.startY;
              Math.hypot(QZ, aZ) > Zz.e && (fZ.didDrag = !0)
            }
            const QZ = "detail" === kZ.track ? sf(ZZ.clientX) : Gf(ZZ.clientX);
            QZ !== kZ.previewTick && VZ({
              ...kZ,
              previewTick: QZ
            })
          }), [kZ, sf, Gf]),
          Cf = (0, GZ.useCallback)((ZZ => {
            if (!kZ) return;
            ZZ.stopPropagation();
            const fZ = XZ.current,
              QZ = "detail" === kZ.track ? sf(ZZ.clientX) : Gf(ZZ.clientX);
            fZ && !fZ.didDrag ? Nf(fZ.fromTick, ZZ.currentTarget) : QZ !== kZ.fromTick && uZ(kZ.fromTick, QZ), VZ(null), XZ.current = null, ZZ.currentTarget.releasePointerCapture(ZZ.pointerId)
          }), [kZ, uZ, Nf, sf, Gf]),
          Kf = (0, GZ.useCallback)((ZZ => {
            if (0 !== ZZ.button) return;
            YZ(null), KZ();
            const fZ = sf(ZZ.clientX);
            dZ.current = {
              pointerId: ZZ.pointerId,
              startX: ZZ.clientX,
              startY: ZZ.clientY,
              startTick: fZ,
              currentTick: fZ,
              didSelect: !1
            }, FZ(null), RZ(null), ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
          }), [KZ, sf]),
          vf = (0, GZ.useCallback)((ZZ => {
            const fZ = dZ.current;
            if (!fZ || fZ.pointerId !== ZZ.pointerId) return;
            const QZ = sf(ZZ.clientX);
            if (fZ.currentTick = QZ, !fZ.didSelect) {
              const QZ = ZZ.clientX - fZ.startX,
                aZ = ZZ.clientY - fZ.startY;
              if (Math.hypot(QZ, aZ) <= Zz.e) return;
              fZ.didSelect = !0
            }
            const aZ = Math.min(fZ.startTick, QZ),
              sZ = Math.max(fZ.startTick, QZ);
            FZ({
              startTick: aZ,
              endTick: sZ
            })
          }), [sf]),
          uf = (0, GZ.useCallback)((ZZ => {
            const fZ = dZ.current;
            if (!fZ || fZ.pointerId !== ZZ.pointerId) return;
            if (dZ.current = null, ZZ.currentTarget.releasePointerCapture(ZZ.pointerId), !fZ.didSelect) return af(), void Zf(fZ.startTick, !0);
            const QZ = sf(ZZ.clientX),
              aZ = Math.min(fZ.startTick, QZ),
              sZ = Math.max(fZ.startTick, QZ),
              GZ = {
                startTick: aZ,
                endTick: sZ
              };
            FZ(GZ);
            const pZ = WZ.current;
            if (!pZ) return;
            const yZ = pZ.getBoundingClientRect(),
              rZ = (0, Zz.G)(aZ, xZ, wZ) / 100,
              NZ = (0, Zz.G)(sZ, xZ, wZ) / 100,
              gZ = yZ.left + rZ * yZ.width,
              IZ = yZ.left + NZ * yZ.width;
            RZ({
              ...GZ,
              rect: new DOMRect(gZ, yZ.top, Math.max(IZ - gZ, 1), yZ.height)
            })
          }), [af, Zf, sf, wZ, xZ]),
          qf = (0, GZ.useCallback)((ZZ => fZ => {
            if (0 !== fZ.button) return;
            fZ.stopPropagation(), YZ(null), af(), KZ(), EZ.current = {
              pointerId: fZ.pointerId,
              track: ZZ
            }, fZ.currentTarget.setPointerCapture(fZ.pointerId);
            const QZ = "detail" === ZZ ? sf(fZ.clientX) : Gf(fZ.clientX);
            ff(QZ, !1)
          }), [af, KZ, ff, sf, Gf]),
          zf = (0, GZ.useCallback)((ZZ => {
            const fZ = EZ.current;
            if (!fZ || fZ.pointerId !== ZZ.pointerId) return;
            ZZ.stopPropagation();
            const QZ = "detail" === fZ.track ? sf(ZZ.clientX) : Gf(ZZ.clientX);
            ff(QZ, !1)
          }), [ff, sf, Gf]),
          hf = (0, GZ.useCallback)((ZZ => {
            const fZ = EZ.current;
            fZ && fZ.pointerId === ZZ.pointerId && (ZZ.stopPropagation(), EZ.current = null, ZZ.currentTarget.releasePointerCapture(ZZ.pointerId), Qf())
          }), [Qf]),
          of = (0, GZ.useCallback)((ZZ => {
            0 === ZZ.button && (af(), KZ(), tZ.current = {
              pointerId: ZZ.pointerId
            }, ZZ.currentTarget.setPointerCapture(ZZ.pointerId), ff(Gf(ZZ.clientX), !0))
          }), [af, KZ, ff, Gf]),
          nf = (0, GZ.useCallback)((ZZ => {
            const fZ = tZ.current;
            fZ && fZ.pointerId === ZZ.pointerId && ff(Gf(ZZ.clientX), !0)
          }), [ff, Gf]),
          Jf = (0, GZ.useCallback)((ZZ => {
            const fZ = tZ.current;
            fZ && fZ.pointerId === ZZ.pointerId && (tZ.current = null, ZZ.currentTarget.releasePointerCapture(ZZ.pointerId), Qf())
          }), [Qf]),
          bf = (0, GZ.useCallback)((ZZ => {
            const fZ = Math.max(1, ZZ.endTick - ZZ.startTick + 1),
              QZ = aZ + 1,
              sZ = QZ / fZ,
              GZ = Math.max(1, Math.ceil(QZ / sZ)),
              pZ = ZZ.startTick + Math.floor((GZ - 1) / 2);
            eZ.current = !0, MZ.current = sZ, UZ((0, Zz.h)(pZ, aZ)), AZ(sZ), af()
          }), [af, aZ, AZ]),
          Af = (0, GZ.useCallback)((ZZ => {
            oZ(ZZ), af()
          }), [af, oZ]),
          Wf = (0, GZ.useCallback)((ZZ => {
            nZ(ZZ), af()
          }), [af, nZ]),
          Sf = (0, GZ.useCallback)((ZZ => {
            JZ(ZZ), af()
          }), [af, JZ]),
          Lf = (0, GZ.useCallback)((() => {
            cZ(), af()
          }), [af, cZ]);
        (0, GZ.useEffect)((() => {
          const ZZ = WZ.current;
          if (!ZZ) return () => {};
          const fZ = fZ => {
            fZ.preventDefault();
            const QZ = (0, Zz.o)(fZ.clientX, ZZ),
              sZ = (0, Zz.h)((0, Zz.A)(QZ, xZ, wZ), aZ),
              GZ = fZ.deltaY < 0 ? "in" : "out",
              pZ = (0, Zz.F)(bZ, GZ);
            pZ !== bZ && (LZ.current = !0, UZ(sZ), AZ(pZ))
          };
          return ZZ.addEventListener("wheel", fZ, {
            passive: !1
          }), () => {
            ZZ.removeEventListener("wheel", fZ)
          }
        }), [aZ, AZ, wZ, xZ, bZ]);
        const ef = (0, Zz.G)(lZ, xZ, wZ),
          Mf = (0, Zz.z)(lZ, aZ),
          Xf = (0, Zz.z)(xZ, aZ),
          df = aZ > 0 ? (0, Zz.z)(wZ, aZ) : 100,
          Ef = null !== NZ,
          tf = null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.inTick) && void 0 !== fZ ? fZ : 0,
          Hf = null !== (QZ = null === NZ || void 0 === NZ ? void 0 : NZ.outTick) && void 0 !== QZ ? QZ : aZ,
          Pf = (0, Zz.z)(tf, aZ),
          Uf = Math.max((0, Zz.z)(Hf, aZ) - Pf, 0),
          kf = (0, Zz.G)(Math.max(tf, xZ), xZ, wZ),
          Vf = (0, Zz.G)(Math.min(Hf, wZ), xZ, wZ),
          Df = Math.max(Vf - kf, 0),
          Yf = Ef && Hf >= xZ && tf <= wZ,
          Of = (0, Zz.G)(tf, xZ, wZ),
          Ff = (0, Zz.G)(Hf, xZ, wZ),
          Tf = Ef && tf >= xZ && tf <= wZ,
          Rf = Ef && Hf >= xZ && Hf <= wZ,
          mf = (0, Zz.z)(tf, aZ),
          lf = (0, Zz.z)(Hf, aZ),
          xf = null !== OZ && void 0 !== OZ ? OZ : TZ ? {
            startTick: TZ.startTick,
            endTick: TZ.endTick
          } : null,
          wf = xf ? (0, Zz.G)(Math.max(xf.startTick, xZ), xZ, wZ) : 0,
          jf = xf ? (0, Zz.G)(Math.min(xf.endTick, wZ), xZ, wZ) : 0,
          Bf = Math.max(jf - wf, 0),
          ZQ = null !== xf && xf.endTick >= xZ && xf.startTick <= wZ,
          fQ = (0, GZ.useMemo)((() => (0, Zz.s)(0, aZ, pZ)), [aZ, pZ]),
          QQ = (0, GZ.useMemo)((() => (0, Zz.s)(xZ, wZ, pZ)), [xZ, wZ, pZ]),
          aQ = (0, GZ.useMemo)((() => pf.filter((ZZ => ZZ >= xZ && ZZ <= wZ))), [pf, wZ, xZ]),
          sQ = (0, GZ.useCallback)(((ZZ, fZ, QZ) => {
            const sZ = "detail" === fZ ? (0, Zz.G)(ZZ, xZ, wZ) : (0, Zz.z)(ZZ, aZ),
              GZ = null !== kZ && QZ === kZ.fromTick,
              pZ = null !== DZ && DZ.oC === QZ;
            return (0, IZ.jsx)("button", {
              type: "button",
              className: yZ()("ReplayTimelineCameraKeyframeMarker", "detail" === fZ ? "Detail" : "Overview", {
                Dragging: GZ,
                Selected: pZ
              }),
              style: {
                left: `${sZ}%`
              },
              onPointerDown: gf(QZ, fZ),
              onPointerMove: If,
              onPointerUp: Cf,
              onPointerCancel: Cf,
              "aria-label": `Camera keyframe at tick ${QZ}`
            }, `cam-${fZ}-${QZ}`)
          }), [gf, DZ, Cf, kZ, aZ, If, wZ, xZ]),
          GQ = (0, GZ.useCallback)((ZZ => kZ && ZZ === kZ.previewTick ? kZ.fromTick : ZZ), [kZ]);
        return aZ <= 0 ? null : (0, IZ.jsxs)("div", {
          className: "ReplayTimeline",
          children: [DZ && yf && (0, MQ.createPortal)((0, IZ.jsx)(uz, {
            keyframe: yf,
            anchor: DZ,
            hasOutgoingSegment: rf,
            onClose: () => {
              YZ(null)
            },
            onApply: qZ,
            onDelete: zZ,
            onUseCurrentCamera: hZ
          }), (0, pr.f)()), TZ && (0, MQ.createPortal)((0, IZ.jsx)(qz, {
            anchor: TZ,
            hasPlaybackMark: Ef,
            onClose: af,
            onMark: Af,
            onZoom: bf,
            onCrop: Wf,
            onDeleteKeyframes: Sf,
            onClearMark: Lf
          }), (0, pr.f)()), (0, IZ.jsxs)("div", {
            className: yZ()("ReplayTimelineOverviewSection", {
              Hidden: bZ <= 1
            }),
            children: [(0, IZ.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, IZ.jsxs)("div", {
              ref: SZ,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: of,
              onPointerMove: nf,
              onPointerUp: Jf,
              onPointerCancel: Jf,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": aZ,
              "aria-valuenow": lZ,
              tabIndex: 0,
              children: [fQ.map((ZZ => {
                const fZ = (0, Zz.z)(ZZ, aZ);
                return (0, IZ.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${fZ}%`
                  }
                }, ZZ)
              })), Ef && (0, IZ.jsxs)(IZ.Fragment, {
                children: [(0, IZ.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Pf}%`,
                    width: `${Uf}%`
                  }
                }), (0, IZ.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${mf}%`
                  },
                  "aria-hidden": !0
                }), (0, IZ.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${lf}%`
                  },
                  "aria-hidden": !0
                })]
              }), pf.map((ZZ => sQ(ZZ, "overview", GQ(ZZ)))), (0, IZ.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${Xf}%`,
                  width: `${Math.max(df-Xf,.5)}%`
                }
              }), (0, IZ.jsx)("button", {
                type: "button",
                className: yZ()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== iZ
                }),
                style: {
                  left: `${Mf}%`
                },
                onPointerDown: qf("overview"),
                onPointerMove: zf,
                onPointerUp: hf,
                onPointerCancel: hf,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, IZ.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, IZ.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, IZ.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), gZ && (0, IZ.jsx)(Jz, {
                moments: gZ
              }), (0, IZ.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, Zz.k)(xZ, pZ), " \u2013 ", (0, Zz.k)(wZ, pZ), bZ > 1 && (0, IZ.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, Zz.l)(bZ)
                })]
              })]
            }), (0, IZ.jsxs)("div", {
              ref: WZ,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Kf,
              onPointerMove: vf,
              onPointerUp: uf,
              onPointerCancel: uf,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": xZ,
              "aria-valuemax": wZ,
              "aria-valuenow": lZ,
              tabIndex: 0,
              children: [QQ.map((ZZ => {
                const fZ = (0, Zz.G)(ZZ, xZ, wZ);
                return (0, IZ.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${fZ}%`
                  }
                }, ZZ)
              })), Yf && (0, IZ.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${kf}%`,
                  width: `${Df}%`
                }
              }), Tf && (0, IZ.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${Of}%`
                },
                "aria-label": `Play range start at tick ${tf}`
              }), Rf && (0, IZ.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Ff}%`
                },
                "aria-label": `Play range end at tick ${Hf}`
              }), ZQ && xf && (0, IZ.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${wf}%`,
                  width: `${Bf}%`
                }
              }), gZ && (0, IZ.jsx)(nz, {
                moments: gZ,
                viewStart: xZ,
                viewEnd: wZ,
                YC: pZ,
                onSeekMoment: BZ
              }), aQ.map((ZZ => sQ(ZZ, "detail", GQ(ZZ)))), (0, IZ.jsx)("button", {
                type: "button",
                className: yZ()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== iZ
                }),
                style: {
                  left: `${ef}%`
                },
                onPointerDown: qf("detail"),
                onPointerMove: zf,
                onPointerUp: hf,
                onPointerCancel: hf,
                "aria-label": "Scrub playhead"
              })]
            }), (0, IZ.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, IZ.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var bz = QZ(10663);
    const Az = (0, GZ.memo)((function(ZZ) {
      let {
        enabled: fZ
      } = ZZ;
      const QZ = (0, GZ.useRef)(!1),
        aZ = (0, GZ.useRef)(null),
        [sZ, pZ] = (0, GZ.useState)(!1),
        rZ = (0, GZ.useCallback)((ZZ => {
          fZ && 0 === ZZ.button && (QZ.current = !0, pZ(!0), aZ.current = {
            x: ZZ.clientX,
            y: ZZ.clientY
          }, ZZ.currentTarget.setPointerCapture(ZZ.pointerId))
        }), [fZ]),
        NZ = (0, GZ.useCallback)((ZZ => {
          if (!fZ || !QZ.current || !aZ.current) return;
          const sZ = ZZ.clientX - aZ.current.x,
            GZ = ZZ.clientY - aZ.current.y;
          aZ.current = {
            x: ZZ.clientX,
            y: ZZ.clientY
          }, vZ.gameBridge.send("dragReplayCamera", {
            dx: sZ,
            dy: GZ
          })
        }), [fZ]),
        gZ = (0, GZ.useCallback)((ZZ => {
          QZ.current && (QZ.current = !1, pZ(!1), aZ.current = null, ZZ.currentTarget.releasePointerCapture(ZZ.pointerId))
        }), []);
      return fZ ? (0, IZ.jsx)("div", {
        className: yZ()("ReplayViewerCameraDragSurface", {
          Dragging: sZ
        }),
        onPointerDown: rZ,
        onPointerMove: NZ,
        onPointerUp: gZ,
        onPointerCancel: gZ,
        "aria-hidden": !0
      }) : null
    }));
    var Wz = QZ(7646),
      Sz = QZ(7643),
      Lz = QZ(7242);
    const ez = (0, GZ.memo)((function(ZZ) {
        var fZ, QZ, aZ;
        let {
          anchorRect: sZ,
          anchorRef: pZ,
          onClose: rZ
        } = ZZ;
        const gZ = (0, GZ.useRef)(null),
          CZ = Cz(gZ, sZ),
          [KZ, vZ] = (0, GZ.useState)(Sz.e),
          uZ = (0, GZ.useMemo)((() => Object.values(KZ).every((ZZ => ZZ))), [KZ]);
        (0, NZ.i)("replayViewer|uiVisibilityChanged", (() => {
          vZ((0, Sz.e)())
        })), Kz(gZ, rZ, pZ);
        const qZ = (0, GZ.useCallback)(((ZZ, fZ) => {
            (0, Sz.i)(ZZ, fZ), vZ((0, Sz.e)())
          }), []),
          zZ = (0, GZ.useCallback)((ZZ => {
            for (const {
                group: fZ
              }
              of Wz.h)(0, Sz.i)(fZ, ZZ);
            vZ((0, Sz.e)())
          }), []),
          hZ = Iz(sZ);
        return (0, MQ.createPortal)((0, IZ.jsxs)(Ss.d, {
          level: 3,
          ref: gZ,
          className: yZ()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (fZ = null === CZ || void 0 === CZ ? void 0 : CZ.placeBelow) && void 0 !== fZ && fZ,
            Positioned: null !== CZ
          }),
          style: {
            left: `${null!==(QZ=null===CZ||void 0===CZ?void 0:CZ.left)&&void 0!==QZ?QZ:hZ.left}px`,
            top: `${null!==(aZ=null===CZ||void 0===CZ?void 0:CZ.top)&&void 0!==aZ?aZ:hZ.top}px`
          },
          onPointerDown: ZZ => {
            ZZ.stopPropagation()
          },
          children: [(0, IZ.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, IZ.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, IZ.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, IZ.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, IZ.jsx)(Lz.c, {
                checked: uZ,
                onChange: ZZ => {
                  zZ(ZZ.target.checked)
                }
              }), (0, IZ.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), Wz.h.map((ZZ => {
              let {
                group: fZ,
                label: QZ
              } = ZZ;
              return (0, IZ.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, IZ.jsx)(Lz.c, {
                  checked: KZ[fZ],
                  onChange: ZZ => {
                    qZ(fZ, ZZ.target.checked)
                  }
                }), (0, IZ.jsx)("span", {
                  children: QZ
                })]
              }, fZ)
            }))]
          })]
        }), (0, pr.f)())
      })),
      Mz = (0, GZ.memo)((function(ZZ) {
        let {
          disabled: fZ
        } = ZZ;
        const QZ = (0, GZ.useRef)(null),
          [aZ, sZ] = (0, GZ.useState)(!1),
          [pZ, yZ] = (0, GZ.useState)(null),
          rZ = (0, GZ.useCallback)((() => {
            QZ.current && (yZ(QZ.current.getBoundingClientRect()), sZ((ZZ => !ZZ)))
          }), []),
          NZ = (0, GZ.useCallback)((() => {
            sZ(!1)
          }), []);
        return (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)("div", {
            ref: QZ,
            children: (0, IZ.jsx)(es.d, {
              className: "ReplayViewerActionButton",
              onClick: rZ,
              disabled: fZ,
              children: (0, IZ.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), aZ && pZ && (0, IZ.jsx)(ez, {
            anchorRect: pZ,
            anchorRef: QZ,
            onClose: NZ
          })]
        })
      })),
      Xz = ["freeCamUp", "freeCamDown"];

    function dz(ZZ, fZ) {
      vZ.gameBridge.send("holdReplayFreecamVertical", {
        action: ZZ,
        held: fZ
      })
    }
    const Ez = (0, GZ.memo)((function() {
      (0, GZ.useEffect)((() => () => {
        ! function() {
          vZ.gameBridge.send("moveReplayFreecam", null);
          for (const ZZ of Xz) dz(ZZ, !1)
        }()
      }), []);
      const ZZ = (0, GZ.useCallback)((ZZ => {
          vZ.gameBridge.send("moveReplayFreecam", ZZ)
        }), []),
        fZ = (0, GZ.useCallback)((ZZ => ({
          onTouchStart: fZ => {
            fZ.preventDefault(), fZ.stopPropagation(), dz(ZZ, !0)
          },
          onTouchEnd: fZ => {
            fZ.preventDefault(), fZ.stopPropagation(), dz(ZZ, !1)
          },
          onTouchCancel: fZ => {
            fZ.preventDefault(), fZ.stopPropagation(), dz(ZZ, !1)
          }
        })), []);
      return (0, IZ.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, IZ.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, IZ.jsx)(ha, {
            onMove: ZZ,
            mode: "pinned"
          })
        }), (0, IZ.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, IZ.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...fZ("freeCamUp"),
            children: (0, IZ.jsx)(iZ.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, IZ.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...fZ("freeCamDown"),
            children: (0, IZ.jsx)(iZ.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var tz = QZ(6489),
      iz = QZ(40040),
      Hz = QZ(10643),
      Pz = QZ(10684),
      Uz = QZ(10698);
    const kz = [],
      Vz = (0, GZ.memo)((function() {
        const ZZ = (0, Mf.m)(),
          {
            gameState: fZ
          } = (0, oZ.p)(["gameState"]),
          QZ = "inGame" === fZ;
        return (0, RZ.c)("replayViewerRequested", (ZZ => {
          (0, Mf.j)("toggle" === ZZ ? !(0, Mf.f)() : "open" === ZZ)
        })), (0, GZ.useEffect)((() => {
          if (!QZ) return;
          const ZZ = (0, Bq.n)();
          (0, jq.g)().then((fZ => null !== fZ ? (0, Hz.e)(fZ) : null === ZZ ? void 0 : (0, Hz.i)(ZZ.key, ZZ.start))).catch((ZZ => {
            (0, Mf.j)(!0), (0, iz.g)(ZZ)
          }))
        }), [QZ]), ZZ ? (0, IZ.jsx)(Dz, {}) : null
      })),
      Dz = (0, GZ.memo)((function() {
        var ZZ, fZ, QZ, aZ, sZ, pZ, rZ, NZ, gZ, CZ, KZ, uZ, qZ, zZ;
        const hZ = GZ.useRef(null),
          [nZ, JZ] = (0, GZ.useState)(1),
          [bZ, AZ] = (0, GZ.useState)(null),
          [WZ, SZ] = (0, GZ.useState)(!1),
          {
            isTouchScreen: LZ
          } = (0, oZ.p)(["isTouchScreen"]),
          eZ = (0, RZ.i)("replay"),
          MZ = (0, RZ.i)("replayEdits"),
          XZ = null !== eZ,
          dZ = null !== (ZZ = null === eZ || void 0 === eZ ? void 0 : eZ.oC) && void 0 !== ZZ ? ZZ : 0,
          EZ = null !== (fZ = null === eZ || void 0 === eZ ? void 0 : eZ.totalTicks) && void 0 !== fZ ? fZ : 0,
          tZ = Math.max(0, EZ - 1),
          HZ = null !== (QZ = null === eZ || void 0 === eZ ? void 0 : eZ.playing) && void 0 !== QZ && QZ,
          PZ = null !== (aZ = null === eZ || void 0 === eZ ? void 0 : eZ.speed) && void 0 !== aZ ? aZ : 1,
          UZ = null !== (sZ = null === eZ || void 0 === eZ ? void 0 : eZ.YC) && void 0 !== sZ ? sZ : 20,
          kZ = null !== bZ && void 0 !== bZ ? bZ : dZ,
          VZ = null !== (pZ = null === eZ || void 0 === eZ ? void 0 : eZ.freecam) && void 0 !== pZ && pZ,
          DZ = null !== (rZ = null === eZ || void 0 === eZ ? void 0 : eZ.cameraMode) && void 0 !== rZ ? rZ : "recording",
          YZ = null !== (NZ = null === MZ || void 0 === MZ ? void 0 : MZ.cameraKeyframes) && void 0 !== NZ ? NZ : kz,
          OZ = null !== (gZ = null === MZ || void 0 === MZ ? void 0 : MZ.playbackMark) && void 0 !== gZ ? gZ : null,
          FZ = (0, bz.k)(null !== (CZ = null === eZ || void 0 === eZ ? void 0 : eZ.id) && void 0 !== CZ ? CZ : null, OZ),
          TZ = XZ && (0, bz.b)() && (0, Zz.w)(OZ, null !== (KZ = null === FZ || void 0 === FZ ? void 0 : FZ.gameMark) && void 0 !== KZ ? KZ : null),
          {
            t: mZ
          } = (0, cZ.J)(),
          lZ = null !== (uZ = null === MZ || void 0 === MZ ? void 0 : MZ.fileName) && void 0 !== uZ ? uZ : null,
          xZ = null !== (qZ = null === MZ || void 0 === MZ ? void 0 : MZ.unsavedChanges) && void 0 !== qZ && qZ,
          wZ = null !== (zZ = null === MZ || void 0 === MZ ? void 0 : MZ.suggestSaveAs) && void 0 !== zZ && zZ,
          jZ = (0, RZ.i)("replayVideoExporting"),
          BZ = !jZ && XZ && ("freecam" === DZ || ("recording" === DZ || "keyframe" === DZ) && !HZ),
          Zf = LZ && XZ && "freecam" === DZ && !jZ && !WZ;
        (0, sQ.b)(!0, !0, "ReplayViewerOverlay"), (0, GZ.useEffect)((() => {
          vZ.gameBridge.send("syncReplayCameraMode", null)
        }), [VZ]);
        const ff = (0, GZ.useCallback)(((ZZ, fZ) => {
            vZ.gameBridge.send("seekReplay", {
              oC: ZZ,
              ignorePlaybackMark: null === fZ || void 0 === fZ ? void 0 : fZ.ignorePlaybackMark
            })
          }), []),
          Qf = (0, GZ.useCallback)((() => {
            vZ.gameBridge.send("setReplayPlaying", !1)
          }), []),
          af = (0, GZ.useCallback)(((ZZ, fZ) => {
            vZ.gameBridge.send("moveReplayCameraKeyframe", {
              from: ZZ,
              to: fZ
            })
          }), []),
          sf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("setReplayCameraKeyframe", ZZ)
          }), []),
          Gf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ZZ,
              end: ZZ
            })
          }), []),
          pf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ZZ.startTick,
              end: ZZ.endTick
            })
          }), []),
          yf = (0, GZ.useCallback)((() => vZ.gameBridge.lookup("replayCamera", null)), []),
          rf = (0, GZ.useCallback)((ZZ => {
            AZ(ZZ)
          }), []),
          Nf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("setReplayPlaybackMark", {
              inTick: ZZ.startTick,
              outTick: ZZ.endTick
            })
          }), []),
          gf = (0, GZ.useCallback)((() => {
            vZ.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          If = (0, GZ.useCallback)((ZZ => {
            const fZ = vZ.gameBridge.latest("replay");
            if (null === fZ || ZZ.endTick <= ZZ.startTick) return;
            const QZ = ZZ.startTick,
              aZ = ZZ.endTick;
            ia.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((ZZ => {
              var sZ;
              if (!0 !== ZZ) return;
              if ((null === (sZ = vZ.gameBridge.latest("replay")) || void 0 === sZ ? void 0 : sZ.id) !== fZ.id) return;
              vZ.gameBridge.send("cropReplay", {
                start: QZ,
                end: aZ
              }) && ((0, bz.e)(fZ.id, QZ, aZ), AZ(null), JZ(1))
            }))
          }), []),
          Cf = (0, GZ.useCallback)(((ZZ, fZ) => {
            JZ(1), AZ(null), (0, bz.h)(ZZ, fZ).catch(iz.g)
          }), []),
          Kf = (0, GZ.useCallback)(((ZZ, fZ) => {
            (0, Pz.e)().then((QZ => {
              QZ && Cf(ZZ, fZ)
            }))
          }), [Cf]),
          vf = (0, GZ.useCallback)((ZZ => {
            var fZ;
            const QZ = null === (fZ = ZZ.target.files) || void 0 === fZ ? void 0 : fZ[0];
            if (ZZ.target.value = "", !QZ) return;
            const aZ = new FileReader;
            aZ.onload = () => {
              Kf(new Uint8Array(aZ.result), {
                fileName: QZ.name
              })
            }, aZ.onerror = () => {
              (0, iz.g)(aZ.error)
            }, aZ.readAsArrayBuffer(QZ)
          }), [Kf]),
          uf = (0, GZ.useCallback)((() => {
            const ZZ = () => {
              null !== hZ.current && (0, tz.d)(hZ.current)
            };
            Fq() ? async function() {
              try {
                const [ZZ] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [Oq]
                }), fZ = await ZZ.getFile();
                return {
                  handle: ZZ,
                  bytes: new Uint8Array(await fZ.arrayBuffer())
                }
              } catch (ZZ) {
                if (Tq(ZZ)) return null;
                throw ZZ
              }
            }().then((ZZ => {
              ZZ && Kf(ZZ.bytes, {
                fileHandle: ZZ.handle
              })
            })).catch((fZ => {
              console.error(fZ), ia.NotificationProvider.showPromptPopup({
                title: iz.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((fZ => {
                !0 === fZ && ZZ()
              }))
            })): ZZ()
          }), [Kf]),
          qf = (0, GZ.useCallback)((async function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let fZ;
            try {
              fZ = await wq(ZZ, {
                files: (0, Iv.b)(),
                pickerSupported: Fq,
                chooseFile: Rq,
                write: mq,
                downloadSupported: Kv.f,
                download: Kv.g,
                onFallback: console.error
              })
            } catch (QZ) {
              return void(0, iz.h)("Failed to save recording", QZ)
            }
            "written" !== fZ && "downloaded" !== fZ || (() => {
              const ZZ = ia.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                ZZ.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          zf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("replayAction", ZZ)
          }), []),
          hf = (0, GZ.useCallback)((ZZ => {
            JZ((fZ => (0, Zz.F)(fZ, ZZ)))
          }), []),
          of = (0, GZ.useCallback)((ZZ => {
            if (!vZ.gameBridge.latest("replayVideoExporting")) switch (ZZ) {
              case "replayLoad":
                uf();
                break;
              case "replaySave":
                qf(!1);
                break;
              case "replaySaveAs":
                qf(!0);
                break;
              case "replayTimelineZoomIn":
                hf("in");
                break;
              case "replayTimelineZoomOut":
                hf("out")
            }
          }), [uf, qf, hf]);
        (0, RZ.c)("replayUiActionRequested", of);
        const nf = (0, GZ.useCallback)((ZZ => {
            vZ.gameBridge.send("setReplayCameraMode", ZZ)
          }), []),
          Jf = XZ ? es.d : es.k,
          bf = xZ && !wZ ? es.k : es.d,
          Af = xZ && wZ ? es.k : es.d;
        return (0, IZ.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, IZ.jsx)(Az, {
            enabled: BZ
          }), Zf && (0, IZ.jsx)(Ez, {}), (0, IZ.jsx)("input", {
            ref: hZ,
            type: "file",
            accept: Kv.b,
            className: "ReplayViewerFileInput",
            onChange: vf
          }), (0, IZ.jsxs)("div", {
            className: yZ()("ReplayViewerBar", {
              Collapsed: WZ
            }),
            children: [TZ && (0, IZ.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, IZ.jsx)(iZ.d, {
                name: "trophy"
              }), " ", mZ("matchHistory:potgWatching")]
            }), (0, IZ.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                WZ ? SZ(!1) : XZ ? SZ(!0) : (0, Mf.c)()
              },
              "aria-expanded": !WZ,
              "aria-label": WZ ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, IZ.jsx)(iZ.d, {
                name: WZ ? "angle-up" : "angle-down"
              })
            }), !WZ && (0, IZ.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [XZ && EZ > 0 && (0, IZ.jsx)(cz, {
                maxTick: tZ,
                displayTick: kZ,
                YC: UZ,
                cameraKeyframes: YZ,
                playbackMark: OZ,
                moments: FZ,
                onSeek: ff,
                onPause: Qf,
                onScrubTickChange: rf,
                onMoveCameraKeyframe: af,
                onUpdateCameraKeyframe: sf,
                onDeleteCameraKeyframe: Gf,
                onUseCurrentCamera: yf,
                onMarkRange: Nf,
                onCropRange: If,
                onDeleteKeyframesInRange: pf,
                onClearMark: gf,
                zoomLevel: nZ,
                onZoomLevelChange: JZ
              }, tZ), (0, IZ.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, IZ.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, IZ.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [XZ && (0, IZ.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== lZ && void 0 !== lZ ? lZ : "Unsaved recording", xZ ? " *" : ""]
                    }), (0, IZ.jsxs)(Jf, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        of("replayLoad")
                      },
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, IZ.jsxs)(es.d, {
                      className: "ReplayViewerActionButton",
                      onClick: Mf.c,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, IZ.jsxs)(bf, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        of("replaySave")
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, IZ.jsxs)(es.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        vZ.gameBridge.send("leaveGame", {
                          reloadPath: (0, Uz.c)()
                        })
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, IZ.jsxs)(Af, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        of("replaySaveAs")
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, IZ.jsxs)(es.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        vZ.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !XZ || 0 === EZ || jZ,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, IZ.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, IZ.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, IZ.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, IZ.jsx)(eK.b, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, IZ.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, IZ.jsx)(Ur.h, {
                        tooltipInner: (0, IZ.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, IZ.jsxs)(es.U, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === DZ,
                          onClick: () => {
                            nf("recording")
                          },
                          disabled: !XZ,
                          children: ["Recorded ", (0, IZ.jsx)(iZ.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, IZ.jsx)(Ur.h, {
                        tooltipInner: (0, IZ.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, IZ.jsxs)(es.U, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === DZ,
                          onClick: () => {
                            nf("freecam")
                          },
                          disabled: !XZ,
                          children: ["Free ", (0, IZ.jsx)(iZ.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, IZ.jsx)(Ur.h, {
                        tooltipInner: (0, IZ.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, IZ.jsxs)(es.U, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === DZ,
                          onClick: () => {
                            nf("keyframe")
                          },
                          disabled: !XZ,
                          children: ["Preview ", (0, IZ.jsx)(iZ.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, IZ.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, IZ.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, IZ.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, IZ.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, Zz.k)(kZ, UZ)
                      }), (0, IZ.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, IZ.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, Zz.k)(tZ, UZ)
                      })]
                    }), (0, IZ.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", kZ, " / ", tZ]
                    })]
                  }), (0, IZ.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, IZ.jsxs)(es.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        zf("replaySkipBack")
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsxs)("span", {
                        children: [" ", (0, IZ.jsx)(iZ.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, IZ.jsx)(eK.b, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, IZ.jsxs)(es.k, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        vZ.gameBridge.send("setReplayPlaying", !HZ)
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsxs)("span", {
                        children: [" ", HZ ? (0, IZ.jsx)(iZ.d, {
                          name: "pause"
                        }) : (0, IZ.jsx)(iZ.d, {
                          name: "play"
                        }), " "]
                      }), (0, IZ.jsx)(eK.b, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, IZ.jsxs)(es.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        zf("replaySkipForward")
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsxs)("span", {
                        children: [" ", (0, IZ.jsx)(iZ.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, IZ.jsx)(eK.b, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, IZ.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, IZ.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, IZ.jsxs)(es.k, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        zf("replayRecordKeyframe")
                      },
                      disabled: !XZ,
                      children: [(0, IZ.jsx)(eK.b, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, IZ.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, IZ.jsx)(Mz, {
                      disabled: !XZ
                    }), OZ && (0, IZ.jsx)(es.U, {
                      className: "ReplayViewerActionButton",
                      onClick: gf,
                      disabled: !XZ,
                      children: (0, IZ.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, IZ.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, IZ.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, IZ.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, IZ.jsx)(es.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          zf("replaySpeedDown")
                        },
                        disabled: !XZ || (0, Cv.d)(PZ),
                        children: (0, IZ.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, IZ.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [PZ, "\xd7"]
                      }), (0, IZ.jsx)(es.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          zf("replaySpeedUp")
                        },
                        disabled: !XZ || (0, Cv.b)(PZ),
                        children: (0, IZ.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, IZ.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, IZ.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, IZ.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, IZ.jsxs)(es.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          of("replayTimelineZoomOut")
                        },
                        disabled: !XZ || nZ <= Zz.f[0],
                        children: [(0, IZ.jsx)("span", {
                          children: " \u2212 "
                        }), (0, IZ.jsx)(eK.b, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, IZ.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, Zz.l)(nZ)
                      }), (0, IZ.jsxs)(es.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          of("replayTimelineZoomIn")
                        },
                        disabled: !XZ || nZ >= Zz.f[Zz.f.length - 1],
                        children: [(0, IZ.jsx)("span", {
                          children: " + "
                        }), (0, IZ.jsx)(eK.b, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, IZ.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !XZ && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Yz = QZ(1756);

    function Oz() {
      const [, ZZ] = (0, GZ.useState)(0);
      return (0, NZ.i)("replayViewer|uiVisibilityChanged", (() => {
          ZZ((ZZ => ZZ + 1))
        })), (0, NZ.i)("replayViewer|replayLoaded", (() => {
          ZZ((ZZ => ZZ + 1))
        })),
        function() {
          if (!(0, Yz.f)()) return {};
          const ZZ = {
              [Wz.e]: "true"
            },
            fZ = (0, Sz.e)();
          for (const {
              group: QZ,
              dataAttr: aZ
            }
            of Wz.h) aZ && !fZ[QZ] && (ZZ[aZ] = "true");
          return ZZ
        }()
    }
    var Fz = QZ(39782),
      Tz = QZ(13371);
    const Rz = new Set(Object.values(FZ.w));

    function mz(ZZ) {
      vZ.gameBridge.send("pressCustomButton", {
        id: ZZ,
        down: !0
      }), vZ.gameBridge.send("pressCustomButton", {
        id: ZZ,
        down: !1
      })
    }
    var lz = QZ(13360);
    const xz = (0, GZ.memo)((function() {
      var ZZ, fZ, QZ;
      const aZ = (0, nZ.i)("customButtons");
      (0, GZ.useEffect)((() => aZ ? (vZ.gameBridge.send("bindCustomButtonKeys", aZ.filter(Tz.h).map((ZZ => {
        let {
          id: fZ,
          keycode: QZ
        } = ZZ;
        return {
          id: fZ,
          keycode: QZ
        }
      }))), () => {
        vZ.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [aZ]);
      const sZ = (0, YZ.e)(),
        pZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.filter((ZZ => {
          return (0, Tz.h)(ZZ) && !(sZ && (fZ = ZZ.id, Rz.has(fZ)));
          var fZ
        }))) && void 0 !== ZZ ? ZZ : [],
        yZ = (0, lz.i)(),
        rZ = null !== (fZ = null === (QZ = (0, gQ.b)()) || void 0 === QZ ? void 0 : QZ.hideButtonHints) && void 0 !== fZ && fZ,
        NZ = "customButton" !== (null === yZ || void 0 === yZ ? void 0 : yZ.kind) || rZ ? null : yZ.id,
        gZ = pZ.length > 0,
        CZ = (0, GZ.useRef)(null);
      return (0, GZ.useLayoutEffect)((() => {
        if (!gZ) return () => {};
        const ZZ = CZ.current,
          fZ = ZZ.closest(".InGameUi"),
          QZ = () => {
            fZ.style.setProperty("--custom-buttons-top", `${ZZ.offsetTop}px`)
          };
        QZ();
        const aZ = new ResizeObserver(QZ);
        return aZ.observe(ZZ), aZ.observe(ZZ.parentElement), () => {
          aZ.disconnect(), fZ.style.removeProperty("--custom-buttons-top")
        }
      }), [gZ]), (0, IZ.jsx)("div", {
        ref: CZ,
        className: "" + ((0, GQ.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: pZ.map((ZZ => {
          var fZ, QZ;
          return (0, IZ.jsx)(wz, {
            button: ZZ,
            padGlyph: ZZ.id === NZ && null !== (fZ = null === (QZ = (0, Rf.e)()) || void 0 === QZ ? void 0 : QZ.getBoundButton("actionButton")) && void 0 !== fZ ? fZ : null
          }, ZZ.id)
        }))
      })
    }));

    function wz(ZZ) {
      let {
        button: fZ,
        padGlyph: QZ
      } = ZZ;
      const aZ = (0, GZ.useRef)(null),
        sZ = () => {
          null !== aZ.current && (aZ.current = null, vZ.gameBridge.send("pressCustomButton", {
            id: fZ.id,
            down: !1
          }))
        };
      (0, GZ.useEffect)((() => sZ), []);
      const pZ = (0, Aa.d)(sZ, {
          pressesOnPointerDown: !0
        }),
        yZ = ZZ => {
          aZ.current === ZZ.pointerId && sZ()
        };
      return (0, IZ.jsxs)("div", {
        className: "CustomIcon",
        ...pZ,
        onLostPointerCapture: yZ,
        children: [(0, IZ.jsx)(VZ.d, {
          icon: fZ.icon,
          keyboardHint: (0, Tz.d)(fZ.keycode),
          padGlyph: QZ,
          onPointerDown: ZZ => {
            try {
              ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
            } catch {
              return
            }
            null === aZ.current && vZ.gameBridge.send("pressCustomButton", {
              id: fZ.id,
              down: !0
            }), aZ.current = ZZ.pointerId
          },
          onPointerUp: yZ,
          onPointerCancel: yZ,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), fZ.description && (0, IZ.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: fZ.description
        })]
      })
    }
    const jz = {
        [FZ.w.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [FZ.w.next]: "sessionBasedGame:spectatorNextPlayer",
        [FZ.w.swapView]: "sessionBasedGame:spectatorSwapView",
        [FZ.w.flyFree]: "sessionBasedGame:spectatorFreecam",
        [FZ.w.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [FZ.w.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Bz = new Set([FZ.w.previous, FZ.w.next, FZ.w.swapView]);

    function Zh(ZZ, fZ) {
      return [...document.querySelectorAll(ZZ)].flatMap((ZZ => {
        const QZ = ZZ.getBoundingClientRect();
        return QZ.width > 0 && fZ(QZ) && "hidden" !== getComputedStyle(ZZ).visibility ? [QZ] : []
      }))
    }

    function fh(ZZ) {
      return null === ZZ.watching ? "flying" : ZZ.close ? "close" : "chase"
    }

    function Qh() {
      const ZZ = (0, nZ.i)("_spectatorHud"),
        {
          deathScreenShown: fZ
        } = (0, oZ.p)(["deathScreenShown"]);
      return fZ ? null : ZZ
    }
    const ah = (0, GZ.memo)((function() {
        const ZZ = Qh(),
          {
            t: fZ
          } = (0, cZ.J)();
        return ZZ ? (0, IZ.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": fh(ZZ),
          children: (0, IZ.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, IZ.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, IZ.jsx)(iZ.d, {
                name: "eye"
              }), fZ("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      sh = (0, GZ.memo)((function() {
        const ZZ = Qh(),
          fZ = (0, nZ.i)("customButtons"),
          {
            t: QZ
          } = (0, cZ.J)();
        if (!ZZ) return null;
        const aZ = (null !== fZ && void 0 !== fZ ? fZ : []).filter((ZZ => void 0 !== jz[ZZ.id]));
        return 0 === aZ.length ? null : (0, IZ.jsx)(Gh, {
          children: aZ.map((ZZ => (0, IZ.jsx)(ph, {
            button: ZZ,
            label: QZ(jz[ZZ.id])
          }, ZZ.id)))
        })
      }));

    function Gh(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const QZ = (0, GZ.useRef)(null),
        {
          isTouchScreen: aZ
        } = (0, oZ.p)(["isTouchScreen"]),
        sZ = (0, GZ.useRef)(null);
      return (0, NZ.i)(uf.c, (() => {
        var ZZ;
        null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.call(sZ)
      })), (0, GZ.useLayoutEffect)((() => {
        const ZZ = QZ.current;
        if (!aZ || !ZZ) return;
        const fZ = () => {
          ZZ.style.removeProperty("translate");
          const fZ = ZZ.getBoundingClientRect(),
            QZ = Zh(".JoystickBase, .TouchSprintHit", (ZZ => ZZ.left < fZ.right && ZZ.right > fZ.left && ZZ.bottom > fZ.top)).map((ZZ => ZZ.top)),
            aZ = (0, uf.j)(fZ.left, fZ.right, -1 / 0);
          null !== aZ && QZ.push(aZ);
          let sZ = 0 === QZ.length ? 0 : fZ.bottom + 6 - Math.min(...QZ);
          for (let ZZ = 0; sZ > 0 && ZZ < 3; ZZ++) {
            const ZZ = fZ.top - sZ,
              QZ = fZ.bottom - sZ,
              aZ = Zh(".Joystick.Resting .JoystickBase, .TouchSprintHit", (aZ => aZ.left < fZ.right && aZ.right > fZ.left && aZ.top < QZ + 6 && aZ.bottom > ZZ)).map((ZZ => ZZ.top));
            if (0 === aZ.length) break;
            sZ = fZ.bottom + 6 - Math.min(...aZ)
          }
          sZ > 0 && ZZ.style.setProperty("translate", `0 ${-Math.ceil(sZ)}px`)
        };
        sZ.current = fZ, fZ();
        const GZ = new ResizeObserver(fZ);
        return GZ.observe(ZZ), GZ.observe(ZZ.parentElement), window.addEventListener("resize", fZ), () => {
          sZ.current = null, GZ.disconnect(), window.removeEventListener("resize", fZ), ZZ.style.removeProperty("translate")
        }
      }), [aZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        className: "SpectatorControlsBar",
        children: fZ
      })
    }

    function ph(ZZ) {
      let {
        button: fZ,
        label: QZ
      } = ZZ;
      const aZ = fZ.id === FZ.w.playAgain,
        sZ = Bz.has(fZ.id),
        GZ = aZ ? es.k : es.d,
        pZ = (0, Tz.d)(fZ.keycode);
      return (0, IZ.jsx)(GZ, {
        className: yZ()("SpectatorButton", {
          SpectatorIconButton: sZ,
          SpectatorPlayAgain: aZ
        }),
        onClick: () => {
          mz(fZ.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: sZ ? QZ : void 0,
        title: sZ ? void 0 === pZ ? QZ : `${QZ} (${pZ})` : void 0,
        children: (0, IZ.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, IZ.jsx)(iZ.d, {
            name: fZ.icon
          }), !sZ && (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: QZ
            }), (0, IZ.jsx)(eK.b, {
              className: "SpectatorButtonKey",
              keyCode: fZ.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var yh = QZ(43230),
      rh = QZ(1158);

    function Nh(ZZ) {
      const fZ = oZ.e.get("clientEscMenuOptions");
      return "mouse" === ZZ ? fZ.mouseSensitivity : (0, rh.r)(fZ)
    }
    const gh = (0, GZ.memo)((function() {
      const ZZ = (0, nZ.i)("_spectatorHud");
      return ZZ && null !== ZZ.watching ? (0, IZ.jsx)(Ih, {}) : null
    }));

    function Ih() {
      const ZZ = (0, GZ.useRef)(null);
      return (0, GZ.useEffect)((() => {
        const fZ = ZZ.current,
          QZ = (0, KQ.q)(fZ);
        let aZ = null;
        const sZ = ZZ => {
            if (null !== aZ && aZ.pointerId !== ZZ.pointerId) return;
            const QZ = 0 === ZZ.button || 2 === ZZ.button && "mouse" === ZZ.pointerType;
            if (aZ = QZ ? {
                pointerId: ZZ.pointerId,
                button: ZZ.button,
                x: ZZ.clientX,
                y: ZZ.clientY,
                dragging: !1,
                lastX: ZZ.clientX,
                lastY: ZZ.clientY,
                sensitivity: Nh(ZZ.pointerType)
              } : null, null !== aZ) try {
              fZ.setPointerCapture(ZZ.pointerId)
            } catch {}
          },
          GZ = (ZZ, fZ) => {
            if (ZZ.dragging)(0, yh.e)(fZ.clientX - ZZ.lastX, fZ.clientY - ZZ.lastY, ZZ.sensitivity);
            else {
              if (Math.hypot(fZ.clientX - ZZ.x, fZ.clientY - ZZ.y) <= 12) return;
              ZZ.dragging = !0
            }
            ZZ.lastX = fZ.clientX, ZZ.lastY = fZ.clientY
          },
          pZ = ZZ => {
            var fZ;
            (null === (fZ = aZ) || void 0 === fZ ? void 0 : fZ.pointerId) === ZZ.pointerId && GZ(aZ, ZZ)
          },
          yZ = ZZ => {
            var fZ;
            if ((null === (fZ = aZ) || void 0 === fZ ? void 0 : fZ.pointerId) !== ZZ.pointerId) return;
            const QZ = aZ;
            aZ = null, QZ.dragging ? GZ(QZ, ZZ) : QZ.button === ZZ.button && Math.hypot(ZZ.clientX - QZ.x, ZZ.clientY - QZ.y) <= 12 && mz(2 === QZ.button ? FZ.w.previous : FZ.w.view)
          },
          rZ = ZZ => {
            var fZ;
            (null === (fZ = aZ) || void 0 === fZ ? void 0 : fZ.pointerId) === ZZ.pointerId && (aZ = null)
          };
        return fZ.addEventListener("pointerdown", sZ), fZ.addEventListener("pointermove", pZ), fZ.addEventListener("pointerup", yZ), fZ.addEventListener("pointercancel", rZ), fZ.addEventListener("lostpointercapture", rZ), () => {
          QZ(), fZ.removeEventListener("pointerdown", sZ), fZ.removeEventListener("pointermove", pZ), fZ.removeEventListener("pointerup", yZ), fZ.removeEventListener("pointercancel", rZ), fZ.removeEventListener("lostpointercapture", rZ), (0, yh.i)()
        }
      }), []), (0, IZ.jsx)("div", {
        ref: ZZ,
        className: "SpectatorViewCatcher"
      })
    }
    const Ch = function(ZZ) {
      const fZ = new URLSearchParams(ZZ).get("prepaint");
      return "zero" === fZ || "near" === fZ ? fZ : null
    }("undefined" === typeof window ? "" : window.location.search);

    function Kh(ZZ) {
      null !== Ch && console.log(`[prepaint] ${ZZ} at ${Math.round(performance.now())} ms`)
    }
    var vh = QZ(43238),
      uh = QZ(13459);

    function qh(ZZ) {
      return function(ZZ) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return ZZ("hidden"), () => {};
        let fZ, QZ = !1;
        const aZ = aZ => {
            QZ || (QZ = !0, cancelAnimationFrame(sZ), clearTimeout(fZ), clearTimeout(GZ), ZZ(aZ))
          },
          sZ = requestAnimationFrame((() => {
            fZ = setTimeout((() => {
              aZ("frame")
            }), 0)
          })),
          GZ = setTimeout((() => {
            aZ("backstop")
          }), 1e3);
        return () => {
          QZ = !0, cancelAnimationFrame(sZ), clearTimeout(fZ), clearTimeout(GZ)
        }
      }((fZ => {
        Kh(`starting what waited for the show (${fZ})`), (0, MQ.unstable_batchedUpdates)(ZZ)
      }))
    }
    const zh = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var hh = QZ(4783),
      oh = QZ(7358);
    const nh = (0, hh.b)() ? (0, GZ.lazy)((() => Promise.all([QZ.e(316), QZ.e(310), QZ.e(314), QZ.e(297)]).then((() => QZ(55086))))) : null,
      Jh = (0, GZ.memo)((function(ZZ) {
        let {
          shown: fZ
        } = ZZ;
        const QZ = function(ZZ) {
            const [fZ] = (0, GZ.useState)((() => new qZ.e(ZZ, null === Ch || ZZ ? null : qh)));
            return (0, GZ.useEffect)((() => () => {
              fZ.dispose()
            }), [fZ]), fZ
          }(fZ),
          [sZ] = (0, GZ.useState)((() => fZ ? null : new vh.g(void 0, void 0, (ZZ => {
            aZ.b.noteWorkDuringAdmissionWait(ZZ)
          }))));
        return (0, GZ.useEffect)((() => null === sZ ? void 0 : (0, vh.u)(sZ)), [sZ]), (0, GZ.useLayoutEffect)((() => {
          fZ && (null === sZ || void 0 === sZ || sZ.show(), QZ.show())
        }), [fZ, QZ, sZ]), (0, IZ.jsx)(qZ.c.Provider, {
          value: QZ,
          children: (0, IZ.jsx)(vh.e.Provider, {
            value: sZ,
            children: (0, IZ.jsx)(ch, {})
          })
        })
      })),
      ch = (0, GZ.memo)((function() {
        const {
          isUiHidden: ZZ,
          isUiHiddenByCamera: fZ,
          isUiHiddenByPostMatch: QZ,
          isChatFoldedByPostMatch: aZ,
          worldPanelHud: pZ,
          isTouchScreen: rZ
        } = (0, oZ.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), NZ = (0, BC.e)(), gZ = (0, EQ.d)("experimentalNewHud"), CZ = Oz(), KZ = (0, qZ.k)(), vZ = (0, GZ.useRef)(null), uZ = (0, nZ.i)("showKillfeed");
        return function() {
            const ZZ = (0, qZ.k)();
            (0, GZ.useEffect)((() => ZZ.whenShown(zZ)), [ZZ])
          }(),
          function() {
            const ZZ = (0, nZ.i)("inventoryColourOverride");
            (0, GZ.useEffect)((() => {
              if (!ZZ) return;
              const {
                panel: fZ,
                slot: QZ,
                slotSelected: aZ,
                slotUnavailable: sZ
              } = lf(ZZ), GZ = document.documentElement.style;
              return GZ.setProperty("--InventoryPanelColour", fZ), GZ.setProperty("--InventorySlotColour", QZ), GZ.setProperty("--InventorySlotSelectedColour", aZ), GZ.setProperty("--InventorySlotUnavailableColour", sZ), () => {
                GZ.removeProperty("--InventoryPanelColour"), GZ.removeProperty("--InventorySlotColour"), GZ.removeProperty("--InventorySlotSelectedColour"), GZ.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [ZZ])
          }(), fQ(), (0, BC.j)(), (0, GZ.useLayoutEffect)((() => KZ.atShow((() => {
            var ZZ;
            null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.classList.remove("PreMounted")
          }))), [KZ]),
          function(ZZ, fZ) {
            const QZ = (0, GZ.useContext)(vh.e);
            (0, GZ.useEffect)((() => {
              const aZ = Ch;
              if (null === aZ || null === QZ || fZ.shown) return;
              let sZ = !1,
                GZ = null;
              const pZ = () => {
                  var fZ, QZ, sZ;
                  null === (fZ = GZ) || void 0 === fZ || fZ(), GZ = null, null === (QZ = ZZ.current) || void 0 === QZ || QZ.classList.remove(zh[aZ]), null === (sZ = ZZ.current) || void 0 === sZ || sZ.removeAttribute("inert")
                },
                yZ = QZ.whenAllMounted((() => {
                  const fZ = ZZ.current;
                  null === fZ || oZ.e.get("isAppSkipped") ? Kh(null === fZ ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (sZ = !0, fZ.setAttribute("inert", ""), fZ.classList.add(zh[aZ]), Kh(`drawing ${aZ}`), GZ = (0, uh.f)((() => {
                    GZ = null, pZ(), Kh("drawn")
                  })))
                })),
                rZ = fZ.atShow((() => {
                  null !== GZ ? (pZ(), Kh("cut short as the UI showed")) : sZ || Kh("not drawn before the UI showed")
                }));
              return () => {
                yZ(), rZ(), pZ()
              }
            }), [ZZ, fZ, QZ])
          }(vZ, KZ), (0, GZ.useEffect)((() => gZ ? KZ.whenShown((() => {
            (0, sZ.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [gZ, KZ]), (0, IZ.jsxs)(IZ.Fragment, {
            children: [(0, IZ.jsxs)("div", {
              ref: vZ,
              className: yZ()("InGameUi", {
                PreMounted: !KZ.shown,
                Hidden: ZZ,
                HiddenByCamera: fZ,
                HiddenByPostMatch: QZ,
                ChatFoldedByPostMatch: aZ,
                HiddenByWorldPanel: null !== pZ,
                WorldPanelTouchControl: "touchControls" === pZ,
                [oh.e]: gZ
              }),
              ...CZ,
              children: [(0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(gh, {}), (0, IZ.jsx)(OG, {}), (0, IZ.jsx)(yp, {})]
              }), (0, IZ.jsx)(qZ.i, {
                children: (0, IZ.jsx)(Np, {})
              }), (0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(cK, {}), (0, IZ.jsx)(XK, {}), rZ && (0, IZ.jsx)(EK, {})]
              }), (0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(qs, {}), (0, IZ.jsx)(Mp, {}), (0, IZ.jsx)(lp, {}), (0, IZ.jsx)(jp, {}), (0, IZ.jsx)(ay, {})]
              }), (0, IZ.jsx)(qZ.i, {
                children: (0, IZ.jsx)(qG, {
                  children: (0, IZ.jsx)(uG, {})
                })
              }), (0, IZ.jsx)(qZ.i, {
                children: (0, IZ.jsx)(XG, {})
              }), (0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(SK.e, {}), (0, IZ.jsx)(Vz, {})]
              }), null, (0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(FK.d, {}), (0, IZ.jsx)(TK.g, {})]
              }), (0, IZ.jsx)(vh.j, {
                children: (0, IZ.jsx)(hs.l, {})
              }), (0, IZ.jsxs)(vh.j, {
                children: [gZ && (0, IZ.jsx)(rv, {
                  showChat: NZ
                }), !gZ && (0, IZ.jsx)(Mh, {
                  showChat: NZ
                })]
              }), (0, IZ.jsxs)(vh.j, {
                children: [(0, IZ.jsx)(mK, {}), (0, IZ.jsx)(WK, {}), (0, IZ.jsx)(ah, {}), (0, IZ.jsx)(hs.i, {})]
              }), (0, IZ.jsx)(pv, {
                position: "topRight"
              }), (0, IZ.jsxs)("div", {
                className: yZ()("RightElements", {
                  RightElementsTouchscreen: rZ
                }),
                "data-camera-keeper-host": "",
                children: [(0, IZ.jsxs)("div", {
                  className: gG.D,
                  "data-holds-camera-keeper": "",
                  children: [(0, IZ.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, IZ.jsx)(vh.j, {
                      children: !gZ && (0, IZ.jsx)(qK.e, {})
                    }), (0, IZ.jsx)(vh.j, {
                      children: (0, IZ.jsx)(HZ, {})
                    }), (0, IZ.jsxs)("div", {
                      className: gG.G,
                      "data-holds-camera-keeper": "",
                      children: [(0, IZ.jsx)(vh.j, {
                        children: (0, IZ.jsx)(Vy.b, {})
                      }), GQ.featureFlags.useSocialFeatures && (0, IZ.jsx)(qZ.i, {
                        children: (0, IZ.jsx)(Dy.c, {
                          placement: "inGame"
                        })
                      })]
                    }), GQ.featureFlags.useSocialFeatures && (0, IZ.jsx)(qZ.i, {
                      children: (0, IZ.jsx)(jy, {})
                    }), GQ.featureFlags.useSocialFeatures && (0, IZ.jsx)(qZ.i, {
                      children: (0, IZ.jsx)(Nr, {})
                    }), uZ && (0, IZ.jsx)(qZ.i, {
                      children: (0, IZ.jsx)(Ap, {})
                    }), (0, IZ.jsx)(vh.j, {
                      children: (0, IZ.jsx)(Fz.b, {})
                    })]
                  }), GQ.featureFlags.useSocialFeatures && !gZ && (0, IZ.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, IZ.jsx)(vh.j, {
                      children: (0, IZ.jsx)(nK.d, {})
                    })
                  })]
                }), (0, IZ.jsxs)(vh.j, {
                  children: [(0, IZ.jsx)(hs.c, {
                    placement: "topRight"
                  }), (0, IZ.jsx)(Xh, {})]
                })]
              }), nh && (0, IZ.jsx)(GZ.Suspense, {
                fallback: null,
                children: (0, IZ.jsx)(nh, {})
              }), (0, IZ.jsx)("div", {
                className: "LeftCentre",
                children: (0, IZ.jsx)(vh.j, {
                  children: (0, IZ.jsx)(xz, {})
                })
              }), (0, IZ.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": rZ ? "" : void 0,
                children: [(0, IZ.jsxs)(qZ.i, {
                  children: [(0, IZ.jsx)(hZ.e, {}), (0, IZ.jsx)(dZ, {})]
                }), (0, IZ.jsx)(vh.j, {
                  children: (0, IZ.jsx)(Ah, {})
                }), (0, IZ.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": rZ ? "" : void 0,
                  children: [(0, IZ.jsx)("div", {
                    className: yZ()("BottomLeftElements", {
                      Touch: rZ
                    }),
                    children: (0, IZ.jsxs)(vh.j, {
                      children: [(0, IZ.jsx)(vr, {}), !rZ && !gZ && (0, IZ.jsx)(fv.b, {}), (0, IZ.jsx)(pv, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, IZ.jsx)(vh.j, {
                    children: (0, IZ.jsx)(eh, {
                      isTouchScreen: rZ
                    })
                  }), (0, IZ.jsx)(vh.j, {
                    children: (0, IZ.jsx)(Gy, {
                      isTouchScreen: rZ
                    })
                  })]
                })]
              }), (0, IZ.jsx)("div", {
                className: "MiddleLeft"
              }), rZ && (0, IZ.jsx)(vh.j, {
                children: (0, IZ.jsx)(Fa, {})
              }), (0, IZ.jsx)("div", {
                className: "CameraFadeHost",
                ref: KQ.o
              })]
            }), (0, IZ.jsx)(qZ.i, {
              children: (0, IZ.jsx)(Nv.c, {})
            }), (0, IZ.jsx)(qZ.i, {
              children: (0, IZ.jsx)(YK, {})
            }), (0, IZ.jsx)(vh.j, {
              first: !0,
              children: (0, IZ.jsx)(jC, {})
            }), (0, IZ.jsx)(vh.j, {
              first: !0,
              children: (0, IZ.jsx)(gv.g, {})
            }), (0, IZ.jsx)(qZ.i, {
              children: (0, IZ.jsx)(bh, {})
            })]
          })
      }));

    function bh() {
      return (0, GZ.useEffect)((() => {
        const ZZ = setTimeout((() => {
          (0, KZ.h)()
        }), 0);
        return () => {
          clearTimeout(ZZ), KZ.l.Cz(!1)
        }
      }), []), null
    }
    const Ah = (0, GZ.memo)((function() {
        const {
          isTouchScreen: ZZ
        } = (0, oZ.p)(["isTouchScreen"]), fZ = (0, nZ.i)("canCrouch"), QZ = (0, NZ.k)("aimingOverlay", "none");
        (0, SZ.b)();
        const aZ = (0, nZ.l)("middleTextUpper"),
          sZ = (0, nZ.l)("middleTextLower"),
          GZ = "sniper" === QZ;
        return (0, IZ.jsxs)("div", {
          className: "MiddleTextBottom",
          style: GZ ? {
            visibility: "hidden"
          } : {},
          children: [(0, IZ.jsx)(Lh, {
            text: aZ,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Wh,
            shown: !GZ
          }), (0, IZ.jsx)(Lh, {
            text: sZ,
            className: "MiddleText",
            boxClassName: ZZ && !1 !== fZ ? "BesideCrouchKey" : void 0,
            maxHeightFraction: Sh,
            shown: !GZ
          })]
        })
      })),
      Wh = .3,
      Sh = .2;

    function Lh(ZZ) {
      let {
        text: fZ,
        className: QZ,
        boxClassName: aZ,
        maxHeightFraction: sZ,
        shown: pZ
      } = ZZ;
      const rZ = (0, GZ.useRef)(null),
        NZ = (0, GZ.useRef)(null);
      return function(ZZ, fZ, QZ, aZ) {
        (0, GZ.useLayoutEffect)((() => {
          const aZ = ZZ.current,
            sZ = fZ.current;
          if (!aZ || !sZ) return;
          let GZ = -1,
            pZ = -1;
          const yZ = ZZ => (sZ.style.setProperty("zoom", String(ZZ)), aZ.getBoundingClientRect().height),
            rZ = () => {
              const ZZ = document.documentElement.clientHeight * QZ;
              let fZ = 1;
              if (yZ(1) > ZZ) {
                let QZ = .5,
                  aZ = 1;
                for (let fZ = 0; fZ < 6; fZ++) {
                  const fZ = (QZ + aZ) / 2;
                  yZ(fZ) <= ZZ ? QZ = fZ : aZ = fZ
                }
                fZ = QZ
              }
              pZ = yZ(fZ), GZ = aZ.getBoundingClientRect().width
            };
          rZ();
          let NZ = 0;
          const gZ = () => {
              cancelAnimationFrame(NZ), NZ = requestAnimationFrame(rZ)
            },
            IZ = new ResizeObserver((() => {
              const {
                width: ZZ,
                height: fZ
              } = aZ.getBoundingClientRect();
              ZZ === GZ && fZ === pZ || gZ()
            }));
          return IZ.observe(aZ), window.addEventListener("resize", gZ), () => {
            IZ.disconnect(), window.removeEventListener("resize", gZ), cancelAnimationFrame(NZ), sZ.style.removeProperty("zoom")
          }
        }), [ZZ, fZ, QZ, aZ])
      }(rZ, NZ, sZ, fZ.content), (0, rs.d)(pZ && fZ.hasText, NZ, fZ.content), (0, IZ.jsx)("div", {
        ref: rZ,
        className: yZ()("MiddleTextFit", aZ),
        children: (0, IZ.jsx)(RK, {
          ref: NZ,
          text: fZ,
          className: QZ
        })
      })
    }
    const eh = (0, GZ.memo)((function(ZZ) {
        let {
          isTouchScreen: fZ
        } = ZZ;
        const QZ = (0, NZ.k)("aimingOverlay", "none");
        (0, SZ.b)();
        const aZ = (0, nZ.i)("useInventory"),
          sZ = fZ ? 1 : Tf.d.scale();
        return (0, IZ.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === QZ ? "hidden" : void 0,
            zoom: 1 === sZ ? void 0 : sZ
          },
          children: [(0, IZ.jsx)(CZ, {}), (0, IZ.jsx)(hs.c, {}), (0, IZ.jsx)(sh, {}), (0, IZ.jsx)(os, {}), (0, IZ.jsx)(qZ.i, {
            children: (0, IZ.jsx)(hK, {})
          }), (0, IZ.jsxs)("div", {
            className: "HotBarRow",
            children: [aZ ? (0, IZ.jsx)(kf, {}) : (0, IZ.jsx)(Df, {}), (0, IZ.jsx)(mf, {}), (0, IZ.jsx)(pv, {
              position: "hotbar"
            })]
          })]
        })
      })),
      Mh = (0, GZ.memo)((function(ZZ) {
        let {
          showChat: fZ
        } = ZZ;
        const {
          clientEscMenuOptions: QZ,
          sessionReplayRecording: aZ,
          isTouchScreen: sZ
        } = (0, oZ.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, SZ.b)();
        const pZ = (0, nZ.i)("hideCoordinates"),
          rZ = (0, GZ.useRef)(null);
        return (0, GZ.useLayoutEffect)((() => (0, gG.bb)(rZ.current, document.documentElement, gG.j)), []), ky(rZ), (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsxs)("div", {
            className: yZ()(gG.v, {
              Touchscreen: sZ
            }),
            ref: rZ,
            children: [(0, IZ.jsx)(BK, {
              logoFace: !0
            }), (0, IZ.jsx)(IK, {
              show: QZ.showFPS,
              asText: aZ
            }), !pZ && QZ.showCoordinates && (0, IZ.jsx)(vK, {}), !pZ && QZ.showChunkCoordinates && (0, IZ.jsx)(uK, {}), (0, IZ.jsx)(sv, {})]
          }), (0, IZ.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, IZ.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: fZ && (0, IZ.jsx)(PQ, {})
            })
          })]
        })
      })),
      Xh = (0, GZ.memo)((function() {
        var ZZ, fZ;
        (0, SZ.b)();
        const QZ = (0, nZ.l)("RightInfoText"),
          aZ = null !== (ZZ = null === (fZ = (0, nZ.i)("survivalOnboarding")) || void 0 === fZ ? void 0 : fZ.goals) && void 0 !== ZZ ? ZZ : null,
          [sZ, pZ] = (0, GZ.useState)(null);
        (0, uf.p)(sZ, ".RightElements", ".RightInfoDivContainer");
        const rZ = (0, GZ.useRef)(null),
          [NZ, CZ] = (0, GZ.useState)(null),
          KZ = (0, GZ.useCallback)((ZZ => {
            rZ.current = ZZ, CZ(ZZ)
          }), []);
        (0, uf.r)(NZ, uy);
        const vZ = (0, gy.k)(rZ, "y", String(QZ.hasText)),
          {
            isTouchScreen: uZ
          } = (0, oZ.p)(["isTouchScreen"]),
          {
            content: qZ
          } = QZ,
          zZ = (0, Rs.d)().userContext.getPlayerName(),
          hZ = (0, Or.d)(zZ, (0, RZ.i)("hiddenPlayerNames")),
          [JZ] = (0, GZ.useState)(Ay),
          cZ = (0, GZ.useMemo)((() => {
            const ZZ = "string" === typeof qZ ? [qZ] : qZ,
              fZ = [zZ, hZ].filter((ZZ => null !== ZZ));
            return uZ && Array.isArray(ZZ) ? ty(ZZ, fZ, JZ) : null
          }), [qZ, uZ, zZ, hZ, JZ]);
        return QZ.hasText || aZ ? (0, IZ.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, IZ.jsxs)("div", {
            ref: pZ,
            className: "RightInfoStack",
            children: [aZ && (0, IZ.jsx)(tZ, {
              goals: aZ
            }), (0, IZ.jsx)(RK, {
              ref: KZ,
              text: QZ,
              className: yZ()("RightInfoDiv", {
                Scrollable: uZ && (vZ.before || vZ.after),
                MoreBelow: vZ.after
              }),
              children: (0, IZ.jsx)("div", {
                className: "RightInfoDivInner",
                children: null === cZ ? (0, IZ.jsx)(gZ.c, {
                  text: qZ
                }) : cZ.map(((ZZ, fZ) => {
                  let {
                    kind: QZ,
                    needs: aZ,
                    pieces: sZ
                  } = ZZ;
                  return (0, IZ.jsx)("div", {
                    className: "RightInfoRow",
                    "data-row": QZ,
                    "data-needs": aZ,
                    children: (0, IZ.jsx)(gZ.c, {
                      text: sZ,
                      className: yZ()({
                        PlainText: "string" === typeof qZ
                      })
                    })
                  }, fZ)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => NZ,
      f: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(6823),
      pZ = QZ(6829);

    function yZ(ZZ, fZ, QZ) {
      (0, aZ.useLayoutEffect)((() => {
        const aZ = document.documentElement.classList;
        return ZZ && (aZ.add("TouchHotbar"), aZ.toggle("TouchHotbarKeysAbove", "above" === fZ), aZ.toggle("TouchHotbarBagOnly", "bagOnly" === fZ), aZ.toggle("TouchHotbarHasBag", QZ)), (0, GZ.j)(), sZ.l.jI(pZ.c), () => {
          aZ.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, GZ.j)(), (0, pZ.l)()
        }
      }), [ZZ, fZ, QZ])
    }

    function rZ(ZZ) {
      const fZ = ZZ.documentElement.classList;
      return fZ.contains("TouchHotbar") ? fZ.contains("TouchHotbarKeysAbove") ? "above" : fZ.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function NZ(ZZ, fZ, QZ) {
      (0, aZ.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", fZ), sZ.l.jI(pZ.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [fZ]), (0, aZ.useLayoutEffect)((() => {
        const fZ = ZZ.current.closest(".BottomMiddleElements");
        return fZ.classList.toggle("TouchInventoryOpen", QZ), () => {
          fZ.classList.remove("TouchInventoryOpen")
        }
      }), [ZZ, QZ])
    }
  },
  43261: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => AZ
    });
    var aZ = QZ(74),
      sZ = QZ(92),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(20),
      rZ = QZ(6557),
      NZ = QZ(23),
      gZ = QZ(1509),
      IZ = QZ(42749),
      CZ = QZ(2275),
      KZ = QZ(13464),
      vZ = QZ(1422),
      uZ = QZ(4910),
      qZ = QZ(13419),
      zZ = QZ(13449),
      hZ = QZ(43189),
      oZ = QZ(4151),
      nZ = QZ(13459),
      JZ = QZ(5363),
      cZ = (QZ(13477), QZ(1902)),
      bZ = QZ(1395);

    function AZ() {
      const {
        t: ZZ
      } = (0, gZ.J)(), {
        userContext: fZ
      } = (0, vZ.d)(), QZ = (0, aZ.useMemo)((() => (0, qZ.q)((0, uZ.s)(fZ))), [fZ, fZ.getOwnedCosmeticPacks(), fZ.dailyDrop]), GZ = (0, aZ.useRef)(QZ);
      GZ.current = QZ;
      const [pZ, AZ] = (0, aZ.useState)(null), [SZ, LZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if ((0, JZ.m)(), "off" === (0, CZ.k)("joinWarm")) return void(0, KZ.t)();
        const ZZ = "nearZero" === (0, zZ.c)();
        let fZ, QZ = !1,
          aZ = !1,
          sZ = () => {},
          pZ = null,
          gZ = !1,
          vZ = "pending",
          uZ = null;
        const cZ = () => !QZ && (0, IZ.i)() && !yZ.e.get("isAppSkipped"),
          bZ = () => {
            const ZZ = (0, qZ.d)(GZ.current),
              fZ = ZZ.join(" ");
            if (null === uZ || uZ.urls !== fZ) {
              const QZ = {
                urls: fZ,
                decoded: "pending"
              };
              uZ = QZ, (0, nZ.j)(ZZ, nZ.d, {
                lowPriority: !0
              }).then((ZZ => {
                QZ.decoded = ZZ, eZ()
              }))
            }
            return "decoded" === uZ.decoded
          },
          WZ = () => {
            let fZ = !1;
            if (ZZ) {
              const ZZ = (0, qZ.m)(GZ.current),
                aZ = ZZ >= 0 && !(0, JZ.n)("emote wheel highlight");
              if (!(0, JZ.n)("emote wheel closed") || aZ && !gZ) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (aZ) {
                var QZ;
                if (bZ()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: ZZ
                };
                fZ = "pending" === (null === (QZ = uZ) || void 0 === QZ ? void 0 : QZ.decoded)
              }
            }
            const aZ = (0, hZ.k)("all"),
              sZ = void 0 !== aZ ? (0, hZ.i)(aZ) : (0, hZ.o)();
            if (void 0 !== sZ) {
              if ("decoded" === vZ) return {
                kind: "line",
                look: sZ.look,
                line: sZ
              };
              fZ = fZ || "pending" === vZ
            }
            return fZ ? "wait" : null
          },
          SZ = (ZZ, fZ) => {
            const GZ = performance.now(),
              yZ = (0, JZ.o)(ZZ.look),
              rZ = sZ => {
                pZ = null, QZ || ("line" === ZZ.kind ? LZ(null) : AZ({
                  uC: !1,
                  highlightSlotIdx: null
                })), sZ && yZ(), (0, KZ.q)(ZZ.look, sZ ? "drawn" : "cut short as the join's waits closed", performance.now() - GZ), fZ(), aZ = !1
              };
            pZ = () => {
              sZ(), rZ(!1)
            }, "line" === ZZ.kind ? LZ(ZZ.line) : (gZ = !0, AZ({
              uC: !0,
              highlightSlotIdx: ZZ.highlightSlotIdx
            })), sZ = (0, nZ.f)((() => {
              if ("emote wheel highlight" !== ZZ.look) return rZ(!0), void eZ();
              const fZ = setTimeout((() => {
                rZ(!0), eZ()
              }), zZ.b);
              sZ = () => {
                clearTimeout(fZ)
              }
            }))
          };

        function eZ() {
          if (aZ || !cZ()) return;
          const ZZ = WZ();
          if ("wait" !== ZZ) {
            if (null === ZZ) return gZ = !1, void AZ(null);
            aZ = !0, sZ = (0, nZ.r)(nZ.m, (ZZ => {
              const fZ = cZ() ? WZ() : null;
              if ("wait" === fZ || null === fZ) return ZZ(), aZ = !1, void eZ();
              SZ(fZ, ZZ)
            }))
          }
        }
        const MZ = () => {
            null !== pZ ? pZ() : (sZ(), aZ = !1)
          },
          XZ = () => {
            MZ(), gZ = !1, AZ(null)
          };
        (0, oZ.l)(), (0, nZ.j)(Object.values(oZ.b), hZ.b, {
          lowPriority: !0
        }).then((ZZ => {
          vZ = ZZ, eZ()
        })), bZ();
        const dZ = (0, IZ.l)((() => {
            clearTimeout(fZ), (0, IZ.i)() ? eZ() : fZ = setTimeout((() => {
              (0, IZ.i)() || XZ()
            }), 0)
          })),
          EZ = rZ.e.onShownPackChange(JZ.m),
          tZ = NZ.l.subscribe("appManagerUpdated|isAppSkipped", (ZZ => {
            ZZ ? XZ() : eZ()
          }));
        return eZ(), () => {
          QZ = !0, clearTimeout(fZ), dZ(), EZ(), NZ.l.unsubscribe(tZ), MZ()
        }
      }), []), (0, bZ.jsxs)(bZ.Fragment, {
        children: [null !== pZ && (0, sZ.createPortal)((0, bZ.jsx)(WZ, {
          slots: QZ,
          look: pZ,
          centreLabel: (0, qZ.h)(QZ, pZ.highlightSlotIdx, ZZ)
        }), (0, cZ.f)()), null !== SZ && (0, bZ.jsx)(hZ.c, {
          ...SZ
        })]
      })
    }

    function WZ(ZZ) {
      let {
        slots: fZ,
        look: QZ,
        centreLabel: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => {
        var ZZ;
        null === (ZZ = GZ.current) || void 0 === ZZ || ZZ.toggleAttribute("inert", !0)
      }), []), (0, bZ.jsx)("div", {
        ref: GZ,
        className: pZ()((0, qZ.k)({
          closed: !0,
          closedDrawing: QZ.uC,
          closedHighlight: null !== QZ.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, bZ.jsx)(qZ.b, {
          slots: fZ,
          highlightedSlotIdx: QZ.highlightSlotIdx,
          centreLabel: sZ
        })
      })
    }
  },
  43242: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => kZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(764),
      yZ = QZ(10057),
      rZ = QZ(2696),
      NZ = QZ(2701),
      gZ = QZ(1509),
      IZ = QZ(4719),
      CZ = QZ(43246),
      KZ = QZ(2856),
      vZ = QZ(116),
      uZ = QZ(23),
      qZ = QZ(42828),
      zZ = QZ(450),
      hZ = QZ(746),
      oZ = QZ(481),
      nZ = QZ(1573),
      JZ = QZ(2853);

    function cZ(ZZ, fZ) {
      var QZ;
      let {
        name: aZ,
        ranks: sZ,
        cosmetics: GZ
      } = ZZ;
      const pZ = (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.tags) && void 0 !== QZ ? QZ : []).flatMap((ZZ => 0 === ZZ.length ? ZZ : [...ZZ, String.fromCharCode(8198)])),
        yZ = (null === GZ || void 0 === GZ ? void 0 : GZ.nameColour) === zZ.e || null === GZ || void 0 === GZ ? void 0 : GZ.nameColour;
      return [...pZ, ...(0, hZ.u)(sZ, aZ, yZ)]
    }
    var bZ = QZ(42830),
      AZ = QZ(5987),
      WZ = QZ(5339),
      SZ = QZ(5333),
      LZ = QZ(5352),
      eZ = QZ(4500),
      MZ = QZ(7009),
      XZ = QZ(2593),
      dZ = QZ(1395);
    const EZ = (0, aZ.memo)((function(ZZ) {
      let {
        playerId: fZ,
        player: QZ,
        row: sZ,
        columnKeys: pZ,
        inTeamTable: yZ,
        isOtherPlayer: rZ,
        isFriend: NZ,
        hiddenNames: gZ
      } = ZZ;
      const IZ = (0, aZ.useRef)(null),
        {
          name: CZ,
          cosmetics: zZ
        } = QZ,
        hZ = (0, AZ.i)(rZ, CZ, gZ),
        oZ = yZ ? null : null === sZ || void 0 === sZ ? void 0 : sZ.colour,
        nZ = (0, aZ.useMemo)((() => (0, KZ.c)(oZ, (ZZ => CSS.supports("color", ZZ)))), [oZ]);
      ! function(ZZ, fZ, QZ) {
        (0, aZ.useLayoutEffect)((() => {
          const QZ = ZZ.current;
          if (!fZ || !QZ) return;
          const aZ = [...QZ.querySelectorAll(".LobbyLeaderboardValueBg")],
            sZ = aZ.map((ZZ => ZZ.parentElement)),
            GZ = () => {
              const ZZ = QZ.offsetWidth,
                fZ = sZ.map((ZZ => ZZ.offsetLeft + ZZ.clientLeft));
              aZ.forEach(((QZ, aZ) => {
                QZ.style.backgroundSize = `${ZZ}px 100%`, QZ.style.backgroundPosition = fZ[0] - fZ[aZ] + "px 0"
              }))
            };
          GZ();
          const pZ = new ResizeObserver(GZ);
          for (const ZZ of sZ) pZ.observe(ZZ);
          return () => {
            pZ.disconnect();
            for (const ZZ of aZ) ZZ.style.backgroundSize = "", ZZ.style.backgroundPosition = ""
          }
        }), [ZZ, fZ, QZ])
      }(IZ, nZ.backgroundImage, pZ);
      const JZ = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            uZ.l.jI("OpenReportMenu", {
              playerEId: fZ,
              playerName: CZ,
              hg: null,
              serverChatMsgId: null
            })
          }
        },
        EZ = (0, LZ.c)(IZ, (() => {
          var ZZ;
          return {
            ...(0, AZ.h)(fZ, CZ),
            showLocation: !1,
            status: null,
            extraActions: [JZ],
            moderationActions: null === CZ ? [] : (0, bZ.e)(CZ),
            friendRequestSource: "leaderboard",
            anchor: null !== (ZZ = IZ.current.querySelector(".PlayerPfpAndName")) && void 0 !== ZZ ? ZZ : IZ.current
          }
        }), [fZ, CZ], hZ);
      return (0, dZ.jsxs)("tr", {
        ref: IZ,
        className: GZ()({
          LobbyLeaderboardOwnRow: !rZ
        }),
        "data-pad-focusable": hZ || void 0,
        "data-pad-key": `player:${fZ}`,
        [SZ.f]: hZ || void 0,
        onClick: hZ ? EZ.toggle : void 0,
        onContextMenu: hZ ? ZZ => {
          EZ.openOnContextMenu(ZZ, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: hZ ? ZZ => {
          (0, WZ.c)(ZZ, (() => (0, AZ.h)(fZ, CZ).playerSocialPreview))
        } : void 0,
        children: [pZ.map((ZZ => {
          var fZ, aZ;
          return (0, dZ.jsxs)("td", {
            className: GZ()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === ZZ,
              LobbyLeaderboardValueHighlighted: !rZ && ("name" === ZZ || !!oZ)
            }),
            children: [(0, dZ.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === ZZ && (0, dZ.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [zZ && (0, dZ.jsx)(eZ.d, {
                  cosmetics: zZ
                }), (0, dZ.jsx)(XZ.c, {
                  text: cZ(QZ, sZ),
                  friendBadgeFor: NZ ? CZ : void 0
                })]
              }), "name" !== ZZ && (0, dZ.jsx)(XZ.c, {
                text: null !== (fZ = null === sZ || void 0 === sZ || null === (aZ = sZ.values) || void 0 === aZ ? void 0 : aZ[ZZ]) && void 0 !== fZ ? fZ : ""
              })]
            }), (0, dZ.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: nZ
            })]
          }, ZZ)
        })), rZ && !hZ && (0, dZ.jsx)(qZ.e, {
          triggerElementRef: IZ,
          options: [{
            icon: JZ.icon,
            text: JZ.text,
            onPointerDown: JZ.onClick
          }, ...null === CZ || vZ.featureFlags.useSocialFeatures ? [] : (0, MZ.e)(null, CZ)]
        })]
      })
    }));
    var tZ = QZ(43255),
      iZ = QZ(8482),
      HZ = QZ(1415),
      PZ = QZ(1167);

    function UZ(ZZ) {
      return function(ZZ, fZ) {
        return Math.round(ZZ / Math.max(1.35 * fZ, 11))
      }(ZZ, (0, IZ.Z)(document))
    }
    const kZ = (0, aZ.memo)((function(ZZ) {
      let {
        fillsPage: fZ = !1,
        teamColumns: QZ = null
      } = ZZ;
      const {
        t: sZ
      } = (0, gZ.J)(), IZ = (0, tZ.d)(), KZ = (0, rZ.i)("players"), vZ = (0, rZ.i)("lobbyLeaderboardRows"), uZ = (0, rZ.i)("hiddenPlayerNames"), qZ = (0, PZ.o)(UZ), hZ = (0, HZ.s)() && null !== QZ, bZ = (0, aZ.useRef)(new Map), AZ = (0, aZ.useRef)(1), [, WZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
      (0, aZ.useEffect)((() => (0, NZ.c)(WZ)), []);
      const SZ = (0, aZ.useMemo)((() => QZ ? ["name", ...QZ] : Object.keys(null !== IZ && void 0 !== IZ ? IZ : {}).filter((ZZ => !0 !== IZ[ZZ].hidden))), [IZ, QZ]);
      if (!IZ) return null;
      const LZ = Object.keys(IZ);
      LZ.sort(((ZZ, fZ) => IZ[ZZ].sortPriority - IZ[fZ].sortPriority));
      const eZ = [...KZ.ids];
      eZ.sort(((ZZ, fZ) => {
        var QZ, aZ;
        const sZ = null === (QZ = vZ[ZZ]) || void 0 === QZ ? void 0 : QZ.values,
          GZ = null === (aZ = vZ[fZ]) || void 0 === aZ ? void 0 : aZ.values;
        if (!sZ || !GZ) return 0;
        for (const pZ of LZ) {
          const ZZ = sZ[pZ],
            fZ = GZ[pZ];
          let QZ = 0;
          if ("string" == typeof ZZ && "string" == typeof fZ ? QZ = ZZ.localeCompare(fZ) : "number" == typeof ZZ && "number" == typeof fZ ? QZ = ZZ - fZ : "number" == typeof ZZ && "string" == typeof fZ ? QZ = 1 : "string" == typeof ZZ && "number" == typeof fZ && (QZ = -1), QZ) return QZ * ("ascending" === IZ[pZ].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const MZ = ZZ => {
        var fZ, QZ;
        return null === (fZ = vZ[ZZ]) || void 0 === fZ || null === (QZ = fZ.values) || void 0 === QZ ? void 0 : QZ[pZ.F.team]
      };
      let kZ, VZ = [eZ];
      if (fZ) {
        const ZZ = ZZ => {
            const fZ = "object" === typeof ZZ ? [ZZ].flat() : [String(ZZ)];
            return function(ZZ, fZ) {
              let QZ = .65 * Math.max(...ZZ.split("\n").map((ZZ => ZZ.length)));
              for (const sZ of fZ)
                if ("object" === typeof sZ && "icon" in sZ) QZ += 1.8;
                else if ("object" === typeof sZ && "entityName" in sZ) {
                var aZ;
                QZ += 1.35 * (null !== (aZ = sZ.ranks) && void 0 !== aZ ? aZ : []).filter((ZZ => zZ.i[ZZ].visible)).length
              } else(0, oZ.Sb)(sZ) && (QZ += (0, JZ.p)(sZ, 16).width / 16 + .7);
              return QZ
            }((0, CZ.b)(sZ, fZ, uZ), fZ)
          },
          fZ = SZ.reduce(((fZ, QZ) => {
            var aZ, sZ;
            const GZ = eZ.map((fZ => {
                var aZ, sZ, GZ;
                return ZZ("name" === QZ ? cZ(KZ.byId[fZ], vZ[fZ]) : null !== (aZ = null === (sZ = vZ[fZ]) || void 0 === sZ || null === (GZ = sZ.values) || void 0 === GZ ? void 0 : GZ[QZ]) && void 0 !== aZ ? aZ : "")
              })),
              pZ = Math.max(null !== (aZ = bZ.current.get(QZ)) && void 0 !== aZ ? aZ : 0, ZZ(null !== (sZ = IZ[QZ].displayName) && void 0 !== sZ ? sZ : ""), ...GZ);
            return bZ.current.set(QZ, pZ), fZ + function(ZZ, fZ) {
              return ("name" === ZZ ? Math.min(2 + Math.max(fZ, .65 * nZ.k), 32) : Math.min(fZ, 24)) + 1
            }(QZ, pZ)
          }), 0);
        QZ ? VZ = function(ZZ, fZ, QZ) {
          const aZ = new Map;
          for (const GZ of ZZ) {
            var sZ;
            const ZZ = fZ(GZ);
            aZ.set(ZZ, [...null !== (sZ = aZ.get(ZZ)) && void 0 !== sZ ? sZ : [], GZ])
          }
          return [...aZ.values()].sort(((ZZ, fZ) => Number(fZ.includes(QZ)) - Number(ZZ.includes(QZ))))
        }(eZ, MZ, KZ.localId) : (VZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = Math.min(aZ, Math.round(ZZ.length / 5)),
            GZ = Math.max(sZ, Math.round(ZZ.length / 7)),
            pZ = Math.max(1, Math.min(GZ, Math.floor(QZ / fZ)));
          return Array.from({
            length: pZ
          }, ((fZ, QZ) => ZZ.slice(Math.ceil(QZ * ZZ.length / pZ), Math.ceil((QZ + 1) * ZZ.length / pZ))))
        }(eZ, fZ, qZ, AZ.current), AZ.current = VZ.length);
        const aZ = VZ.map((ZZ => ZZ.length));
        kZ = {
          "--rows": Math.max(1, hZ ? eZ.length : Math.max(...aZ)),
          "--headings": hZ ? VZ.length : 1,
          "--tablesEms": (hZ ? 1 : VZ.length) * fZ
        }
      }
      const DZ = ZZ => {
          var fZ;
          const QZ = ZZ.includes(KZ.localId),
            aZ = ZZ.length,
            GZ = 1 === aZ ? sZ("lobbyManage:playerCountOne") : sZ("lobbyManage:playerCount", {
              count: String(aZ)
            });
          return (0, dZ.jsxs)(dZ.Fragment, {
            children: [(0, dZ.jsx)("b", {
              children: (0, dZ.jsx)(XZ.c, {
                text: null !== (fZ = MZ(ZZ[0])) && void 0 !== fZ ? fZ : ""
              })
            }), QZ && sZ("lobbyManage:yourTeam"), QZ && !hZ && " \u2022 ", !(QZ && hZ) && GZ]
          })
        },
        YZ = ZZ => SZ.map((fZ => {
          var aZ;
          const sZ = null !== QZ && "name" === fZ;
          return {
            key: fZ,
            header: (0, dZ.jsxs)("div", {
              className: GZ()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === fZ
              }),
              children: [sZ && DZ(ZZ), !sZ && (0, dZ.jsx)(XZ.c, {
                text: null !== (aZ = IZ[fZ].displayName) && void 0 !== aZ ? aZ : ""
              })]
            })
          }
        })),
        OZ = yZ.c.lobbyLeaderboardInfo.name.displayName,
        FZ = !QZ && 1 === SZ.length && IZ[SZ[0]].displayName === OZ;
      return (0, dZ.jsx)("div", {
        className: GZ()("LobbyLeaderboard", {
          FillsPage: fZ,
          NoHeadings: FZ,
          ByTeam: QZ,
          Stacked: hZ
        }),
        children: (0, dZ.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: kZ,
          children: VZ.map(((ZZ, fZ) => {
            var aZ;
            return (0, dZ.jsx)(iZ.b, {
              columns: YZ(ZZ),
              style: QZ ? {
                "--team": null === (aZ = vZ[ZZ[0]]) || void 0 === aZ ? void 0 : aZ.colour
              } : void 0,
              rows: ZZ,
              getRowKey: ZZ => ZZ,
              renderRow: ZZ => {
                const fZ = KZ.byId[ZZ];
                return (0, dZ.jsx)(EZ, {
                  playerId: ZZ,
                  player: fZ,
                  row: vZ[ZZ],
                  columnKeys: SZ,
                  inTeamTable: null !== QZ,
                  isOtherPlayer: ZZ !== KZ.localId,
                  isFriend: (0, NZ.e)(fZ.name, uZ),
                  hiddenNames: uZ
                })
              }
            }, fZ)
          }))
        })
      })
    }))
  },
  43246: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      f: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(1509);

    function GZ(ZZ, fZ, QZ) {
      return fZ.map((fZ => {
        if ("string" === typeof fZ) return fZ;
        const aZ = "str" in fZ ? fZ.str : fZ;
        return "string" === typeof aZ ? aZ : "entityName" in aZ ? aZ.entityName : "translationKey" in aZ ? ZZ(aZ.translationKey, (0, sZ.v)(aZ.params, QZ)) : ""
      })).join("")
    }

    function pZ(ZZ, fZ, QZ, GZ, pZ) {
      return pZ - GZ < 6e4 ? ZZ(`${QZ}JustNow`) : ZZ(QZ, {
        time: (0, aZ.W)((0, sZ.r)(fZ, QZ), GZ, pZ)
      })
    }
  },
  43167: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => cZ,
      g: () => JZ
    });
    var aZ = QZ(4022),
      sZ = QZ(1900),
      GZ = QZ(74),
      pZ = QZ(43174),
      yZ = QZ(3993),
      rZ = QZ(1608),
      NZ = QZ(2637),
      gZ = QZ(2593),
      IZ = QZ(1909),
      CZ = QZ(1509),
      KZ = QZ(43182),
      vZ = QZ(1360),
      uZ = QZ.n(vZ),
      qZ = QZ(1743),
      zZ = QZ(20),
      hZ = QZ(1829),
      oZ = QZ(1590),
      nZ = QZ(1395);
    const JZ = "SleepingOverlay";

    function cZ() {
      const {
        t: ZZ
      } = (0, CZ.J)(), {
        hideAds: fZ
      } = (0, zZ.p)(["hideAds"]), [QZ, vZ] = (0, GZ.useState)(!1), [cZ, AZ] = (0, GZ.useState)(null), [WZ, SZ] = (0, GZ.useState)(1), [LZ, eZ] = (0, GZ.useState)(!1), [MZ, XZ] = (0, GZ.useState)(!1), dZ = MZ || fZ, EZ = (0, GZ.useRef)(0), tZ = (0, GZ.useRef)(!1), iZ = (0, GZ.useRef)(!1), HZ = (0, GZ.useRef)(), PZ = (0, GZ.useRef)(null);

      function UZ() {
        const ZZ = MZ ? "Rested Speed" : null;
        NZ.gameBridge.send("wakeUp", dZ ? null !== cZ && void 0 !== cZ ? cZ : ZZ : null), PZ.current = null, vZ(!1), AZ(null), SZ(1), eZ(!1), XZ(!1)
      }

      function kZ() {
        return !LZ && (UZ(), !0)
      }
      return (0, sZ.i)("PlayerPhysicsTypeUpdate", (ZZ => {
        ZZ !== PZ.current && (PZ.current = ZZ, ZZ === pZ.q.SLEEPING ? (iZ.current || (EZ.current = NZ.gameBridge.lookup("cameraZoom", null), iZ.current = !0), tZ.current = !0, NZ.gameBridge.send("setCameraZoom", 3), vZ(!0), SZ(function() {
          for (const ZZ of NZ.gameBridge.lookup("blocksStandingOn", null)) {
            if (KZ.e.leafBeds.includes(ZZ)) return console.log(`Found leaf bed: ${ZZ}`), 1;
            if (KZ.e.woolBeds.includes(ZZ)) return console.log(`Found woold bed: ${ZZ}`), 2;
            if (KZ.e.strongBeds.includes(ZZ)) return console.log(`Found strong bed ${ZZ}`), 3
          }
          return 1
        }())) : (iZ.current = !1, vZ(!1), AZ(null), SZ(1)))
      })), (0, GZ.useEffect)((() => () => {
        (0, rZ.r)(JZ)
      }), []), (0, GZ.useEffect)((() => {
        QZ ? (0, rZ.u)(JZ) : ((0, rZ.r)(JZ), tZ.current && (NZ.gameBridge.send("setCameraZoom", EZ.current), tZ.current = !1))
      }), [QZ]), (0, oZ.p)("overlay", HZ, kZ, QZ), (0, nZ.jsx)(aZ.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: QZ,
        timeout: 300,
        nodeRef: HZ,
        unmountOnExit: !0,
        children: (0, nZ.jsx)("div", {
          ref: HZ,
          onClick: ZZ => {
            kZ() && ZZ.stopPropagation()
          },
          children: (0, nZ.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [fZ && (0, nZ.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: ZZ("classicGame:chooseARestedPerk")
            }), (0, nZ.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: yZ.j.map((QZ => (0, nZ.jsxs)(bZ, {
                restedEffect: QZ,
                Hy: cZ,
                setChosenRestedEffect: AZ,
                canClear: fZ,
                children: [(0, nZ.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: QZ
                    }]
                  }), yZ.g[QZ].shortName]
                }), (0, nZ.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ZZ(yZ.g[QZ].description, {
                    time: yZ.g[QZ].effectLevelDurations[WZ] / 6e4
                  })
                })]
              }, QZ)))
            }), (0, nZ.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, nZ.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, nZ.jsxs)(IZ.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ZZ => {
                  dZ ? UZ() : (eZ(!0), (0, qZ.ab)((() => {
                    eZ(!1), XZ(!0)
                  }), !0)), ZZ.stopPropagation()
                },
                loading: LZ,
                children: [!dZ && (0, nZ.jsxs)(nZ.Fragment, {
                  children: [(0, nZ.jsx)(hZ.d, {
                    name: "film"
                  }), " ", ZZ("classicGame:watchAdToGetRestedPerk")]
                }), dZ && ZZ("classicGame:wakeUp")]
              }), (0, nZ.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, nZ.jsx)("div", {
                  className: uZ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === WZ
                  }),
                  children: (0, nZ.jsx)(gZ.c, {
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
    const bZ = (0, GZ.memo)((function(ZZ) {
      let {
        children: fZ,
        restedEffect: QZ,
        Hy: aZ,
        setChosenRestedEffect: sZ,
        canClear: GZ
      } = ZZ;
      return QZ === aZ ? (0, nZ.jsx)(IZ.k, {
        onClick: ZZ => {
          GZ && sZ(null), ZZ.stopPropagation()
        },
        children: fZ
      }) : (0, nZ.jsx)(IZ.g, {
        onClick: ZZ => {
          sZ(QZ), ZZ.stopPropagation()
        },
        children: fZ
      })
    }))
  },
  42885: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      e: () => vZ,
      f: () => oZ,
      h: () => zZ,
      j: () => hZ,
      m: () => qZ,
      o: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(42878),
      yZ = QZ(23),
      rZ = QZ(4548),
      NZ = QZ(1588),
      gZ = QZ(6829),
      IZ = QZ(42893),
      CZ = QZ(1395);

    function KZ(ZZ, fZ) {
      const QZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => (pZ.n.set(ZZ, QZ.current, fZ), () => {
        pZ.n.set(ZZ, null)
      })), [ZZ, fZ]), QZ
    }
    const vZ = {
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
      uZ = (0, aZ.forwardRef)((function(ZZ, fZ) {
        let {
          slot: QZ,
          canvasZone: sZ = !1,
          lit: pZ = !1,
          label: rZ,
          className: NZ,
          children: IZ,
          ...KZ
        } = ZZ;
        return (0, aZ.useEffect)((() => (yZ.l.jI(gZ.c), gZ.l)), []), (0, CZ.jsx)("div", {
          ref: fZ,
          className: GZ()("TouchKeyHit", `TouchSlot${QZ}`, NZ, {
            CanvasZone: sZ
          }),
          ...KZ,
          children: (0, CZ.jsxs)("div", {
            className: GZ()("TouchKey", {
              Lit: pZ,
              Labelled: void 0 !== rZ
            }),
            children: [IZ, void 0 !== rZ && (0, CZ.jsx)("span", {
              className: "TouchKeyLabel",
              children: rZ
            })]
          })
        })
      }));

    function qZ(ZZ, fZ) {
      (0, aZ.useEffect)((() => () => {
        fZ.current && (fZ.current = !1, (0, rZ.t)(ZZ, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zZ(ZZ) {
      const fZ = fZ => QZ => {
        (0, NZ.h)(QZ.currentTarget, fZ), ZZ(fZ, QZ.nativeEvent)
      };
      return {
        onPointerDown: fZ(!0),
        onPointerUp: fZ(!1),
        onPointerCancel: fZ(!1)
      }
    }

    function hZ(ZZ, fZ) {
      const QZ = (0, aZ.useRef)(!1);
      qZ(ZZ, QZ);
      const sZ = (0, aZ.useRef)(null),
        GZ = (fZ, aZ) => {
          fZ && QZ.current && (0, rZ.t)(ZZ, !1, aZ), QZ.current = fZ, (0, rZ.t)(ZZ, fZ, aZ)
        },
        pZ = () => {
          QZ.current && (sZ.current && (0, NZ.h)(sZ.current, !1), GZ(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, aZ.useEffect)((() => {
        fZ || pZ()
      }), [fZ]);
      const yZ = (0, IZ.d)(pZ, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: sZ,
        handlers: {
          ...yZ,
          ...zZ(GZ)
        }
      }
    }

    function oZ(ZZ, fZ) {
      return ZZ.filter((ZZ => null !== ZZ)).slice(0, fZ.length).map(((ZZ, QZ) => {
        const sZ = fZ[QZ];
        return (0, CZ.jsx)(aZ.Fragment, {
          children: ZZ.render(sZ)
        }, `${ZZ.id}:${sZ}`)
      }))
    }
  },
  8482: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        columns: fZ,
        rows: QZ,
        getRowKey: sZ,
        renderRow: yZ,
        className: rZ,
        style: NZ
      } = ZZ;
      return (0, pZ.jsxs)("table", {
        className: GZ()("Table", rZ),
        style: NZ,
        children: [(0, pZ.jsx)("thead", {
          children: (0, pZ.jsx)("tr", {
            children: fZ.map((ZZ => (0, pZ.jsx)("th", {
              children: ZZ.header
            }, ZZ.key)))
          })
        }), (0, pZ.jsx)("tbody", {
          children: QZ.map(((ZZ, fZ) => (0, pZ.jsx)(aZ.Fragment, {
            children: yZ(ZZ, fZ)
          }, sZ(ZZ))))
        })]
      })
    }
  },
  42804: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => yZ,
      f: () => NZ
    });
    var aZ = QZ(74);
    const sZ = new Set,
      GZ = new Set;

    function pZ() {
      for (const ZZ of GZ) ZZ()
    }

    function yZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, aZ.useEffect)((() => ZZ ? function() {
        const ZZ = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sZ.add(ZZ), pZ(), () => {
          sZ.delete(ZZ) && pZ()
        }
      }(fZ) : void 0), [ZZ, fZ]), (0, aZ.useEffect)((() => {
        ZZ && pZ()
      }), [ZZ, QZ])
    }

    function rZ() {
      const ZZ = [];
      for (const {
          element: QZ
        }
        of sZ) {
        var fZ;
        if (null === QZ) return {
          anywhere: !0,
          boxes: []
        };
        const aZ = null === (fZ = QZ.current) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
        aZ && aZ.width > 0 && ZZ.push(aZ)
      }
      return {
        anywhere: !1,
        boxes: ZZ
      }
    }

    function NZ(ZZ) {
      return GZ.add(ZZ), () => {
        GZ.delete(ZZ)
      }
    }
  },
  42937: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(13345),
      GZ = QZ(2696);

    function pZ(ZZ) {
      (0, GZ.c)("shotDamageToShow", ZZ);
      const fZ = (0, aZ.useRef)(ZZ);
      (0, aZ.useLayoutEffect)((() => {
        fZ.current = ZZ
      })), (0, aZ.useEffect)((() => (0, sZ.u)((() => {
        fZ.current()
      }))), [])
    }
  },
  42893: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74);
    const sZ = new Set;

    function GZ(ZZ) {
      const fZ = new Set(Array.from(ZZ.touches, (ZZ => ZZ.identifier)));
      for (const QZ of sZ) {
        for (const ZZ of QZ.ids) fZ.has(ZZ) || QZ.ids.delete(ZZ);
        if (0 === QZ.ids.size) {
          sZ.delete(QZ);
          QZ.pressesOnPointerDown && "touchstart" === ZZ.type && Array.from(ZZ.changedTouches).some((ZZ => ZZ.target instanceof Node && QZ.element.contains(ZZ.target))) || QZ.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const yZ of ["touchstart", "touchmove"]) window.addEventListener(yZ, GZ, {
        capture: !0,
        passive: !0
      });

    function pZ(ZZ) {
      let {
        pressesOnPointerDown: fZ = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = (0, aZ.useRef)(ZZ);
      QZ.current = ZZ;
      const GZ = (0, aZ.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: fZ,
        release: () => {
          QZ.current()
        }
      });
      (0, aZ.useEffect)((() => {
        const ZZ = GZ.current;
        return () => {
          sZ.delete(ZZ), ZZ.ids.clear()
        }
      }), []);
      const pZ = ZZ => {
        const fZ = GZ.current;
        for (const QZ of Array.from(ZZ.changedTouches)) fZ.ids.delete(QZ.identifier);
        0 === fZ.ids.size && sZ.delete(fZ)
      };
      return {
        onTouchStart: ZZ => {
          const fZ = GZ.current;
          fZ.element = ZZ.currentTarget;
          for (const QZ of Array.from(ZZ.changedTouches)) QZ.target instanceof Node && ZZ.currentTarget.contains(QZ.target) && fZ.ids.add(QZ.identifier);
          fZ.ids.size > 0 && sZ.add(fZ)
        },
        onTouchEnd: pZ,
        onTouchCancel: pZ
      }
    }
  },
  42908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      return yZ(ZZ, rZ)
    }

    function GZ(ZZ) {
      return yZ(ZZ, NZ)
    }

    function pZ(ZZ) {
      return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
    }

    function yZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (0 === ZZ) return;
        const aZ = window.setInterval((() => {
          const aZ = fZ(ZZ);
          QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
            endsAt: ZZ,
            value: aZ
          }))
        }), 250);
        return () => {
          window.clearInterval(aZ)
        }
      }), [ZZ, fZ]), fZ(ZZ)
    }

    function rZ(ZZ) {
      return (ZZ - performance.now()) / 1e3
    }

    function NZ(ZZ) {
      return Math.max(0, Math.ceil(rZ(ZZ)))
    }
  },
  42984: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2253),
      yZ = QZ(1909),
      rZ = QZ(1923),
      NZ = QZ(1829),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        label: fZ,
        icon: QZ,
        placeholder: sZ,
        onSubmit: IZ
      } = ZZ;
      const CZ = (0, aZ.useRef)(null),
        [KZ, vZ] = (0, aZ.useState)(""),
        [uZ, qZ] = (0, aZ.useState)("Enter"),
        [zZ, hZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        if ("Success" !== uZ && "Error" !== uZ) return;
        const ZZ = setTimeout((() => {
          "Success" === uZ && CZ.current && (CZ.current.value = "", vZ("")), qZ("Enter")
        }), "Success" === uZ ? 1e3 : 4e3);
        return () => {
          clearTimeout(ZZ)
        }
      }), [uZ]);
      const oZ = () => {
        const ZZ = KZ.trim();
        "" !== ZZ && "Enter" === uZ && (qZ("Loading"), IZ(ZZ).then((ZZ => {
          CZ.current && ("error" in ZZ ? null === ZZ.error ? qZ("Enter") : (hZ(ZZ.error), qZ("Error")) : qZ("Success"))
        })))
      };
      return (0, gZ.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ZZ => {
          ZZ.target === CZ.current && "Escape" !== ZZ.key && ZZ.stopPropagation()
        },
        children: [(0, gZ.jsxs)("div", {
          className: GZ()("AddFriendBodyOverlay", `AddFriendBodyOverlay${uZ}`),
          children: ["Loading" === uZ && (0, gZ.jsx)(rZ.d, {}), "Success" === uZ && (0, gZ.jsx)(NZ.d, {
            name: "check"
          }), "Error" === uZ && zZ]
        }), (0, gZ.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, gZ.jsx)(pZ.e, {
            className: "PlayerSearchInput",
            domRef: CZ,
            maxLength: 32,
            placeholderText: sZ,
            ariaLabel: sZ,
            stopPropagation: !1,
            onValueChange: ZZ => {
              vZ(ZZ)
            },
            onEnter: oZ
          }), (0, gZ.jsxs)(yZ.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== uZ || "" === KZ.trim(),
            onClick: oZ,
            children: [(0, gZ.jsx)(NZ.d, {
              name: QZ
            }), " ", fZ]
          })]
        })]
      })
    }
  },
  42967: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(1395);
    const NZ = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      gZ = ["unlisted", "public", "whitelist", "private"];

    function IZ(ZZ) {
      let {
        visibility: fZ,
        onPick: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)(), IZ = (0, aZ.useRef)([]);
      return (0, rZ.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": sZ("worldSocial:whoCanJoin"),
        children: gZ.map(((ZZ, aZ) => {
          const pZ = ZZ === fZ;
          return (0, rZ.jsxs)("button", {
            ref: ZZ => {
              IZ.current[aZ] = ZZ
            },
            type: "button",
            className: GZ()("WorldSocialTile", {
              WorldSocialTileSelected: pZ
            }),
            "aria-pressed": pZ,
            tabIndex: pZ ? 0 : -1,
            onKeyDown: ZZ => {
              ((ZZ, fZ) => {
                const QZ = "ArrowRight" === ZZ.key || "ArrowDown" === ZZ.key ? 1 : "ArrowLeft" === ZZ.key || "ArrowUp" === ZZ.key ? -1 : 0;
                var aZ;
                0 !== QZ && (ZZ.preventDefault(), null === (aZ = IZ.current[(fZ + QZ + gZ.length) % gZ.length]) || void 0 === aZ || aZ.focus())
              })(ZZ, aZ)
            },
            onClick: () => {
              QZ(ZZ)
            },
            children: [(0, rZ.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, rZ.jsx)(yZ.d, {
                name: NZ[ZZ]
              })
            }), (0, rZ.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, rZ.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: sZ(`worldSocial:${ZZ}`)
              }), (0, rZ.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: sZ(`worldSocial:${ZZ}Description`)
              })]
            })]
          }, ZZ)
        }))
      })
    }
  },
  42979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(1509),
      sZ = QZ(5824),
      GZ = QZ(7242),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        oC: fZ,
        children: QZ,
        ...yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, aZ.J)();
      return (0, pZ.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          fZ.onChange(!fZ.on)
        },
        children: (0, pZ.jsx)(sZ.e, {
          ...yZ,
          opensProfileCard: !1,
          children: (0, pZ.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ZZ => {
              ZZ.stopPropagation()
            },
            children: [QZ, (0, pZ.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, pZ.jsx)(GZ.c, {
                checked: fZ.on,
                disabled: !1,
                ariaLabel: rZ("worldSocial:letJoin", {
                  playerName: yZ.playerSocialPreview.name
                }),
                onChange: ZZ => {
                  fZ.onChange(ZZ.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => hZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(2158),
      rZ = QZ(116),
      NZ = QZ(20),
      gZ = QZ(1937),
      IZ = QZ(5876),
      CZ = QZ(7165),
      KZ = QZ(39692),
      vZ = QZ(1909),
      uZ = QZ(1829),
      qZ = QZ(1581),
      zZ = QZ(1395);

    function hZ(ZZ) {
      let {
        worldCode: fZ,
        message: QZ,
        discordInvite: sZ,
        pending: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, pZ.J)(), {
        isTouchScreen: nZ
      } = (0, NZ.p)(["isTouchScreen"]), [JZ] = (0, aZ.useState)(nZ), cZ = rZ.featureFlags.canUseInviteLinks || (0, IZ.c)(), bZ = (0, KZ.i)(cZ && null === QZ), [AZ, WZ] = (0, IZ.l)(), SZ = (0, aZ.useRef)(null);
      if (null !== QZ) return (0, zZ.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, zZ.jsx)(uZ.d, {
          name: "lock"
        }), (0, zZ.jsx)("span", {
          children: QZ
        })]
      });
      const LZ = cZ ? bZ : fZ,
        eZ = JZ && cZ && (0, IZ.e)(),
        MZ = ZZ => {
          null !== LZ && (0, IZ.h)(LZ, {
            useShareSheet: ZZ,
            shareText: oZ("socialBar:worldLinkShareText"),
            onOutcome: ZZ => {
              if ((0, gZ.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== ZZ || cZ ? ZZ : "code"
                }), "copied" === ZZ) WZ();
              else if ("failed" === ZZ) {
                var fZ;
                null === (fZ = SZ.current) || void 0 === fZ || fZ.focus(), yZ.k.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, zZ.jsxs)("div", {
        className: GZ()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: eZ
        }),
        children: [!cZ && (0, zZ.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: oZ("worldSocial:worldCode")
        }), (0, zZ.jsx)(qZ.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: SZ,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== LZ && void 0 !== LZ ? LZ : "",
          "aria-label": oZ(cZ ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ZZ => {
            ZZ.currentTarget.select()
          }
        }), (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialCopy",
          disabled: hZ || null === LZ,
          onClick: () => {
            MZ(!1)
          },
          children: [(0, zZ.jsx)(uZ.d, {
            name: AZ ? "check" : "copy"
          }), " ", oZ(AZ ? "general:copied" : "general:copy")]
        }), sZ && (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialCopy",
          disabled: hZ,
          onClick: CZ.openDiscordInvite,
          children: [(0, zZ.jsx)(uZ.d, {
            name: "user-plus"
          }), " ", oZ("general:invite")]
        }), eZ && (0, zZ.jsxs)(vZ.d, {
          className: "WorldSocialShare",
          disabled: hZ || null === LZ,
          onClick: () => {
            MZ(!0)
          },
          children: [(0, zZ.jsx)(uZ.d, {
            name: "up-from-bracket"
          }), " ", oZ("worldSocial:share")]
        })]
      })
    }
  },
  42976: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ,
      e: () => CZ,
      g: () => IZ
    });
    var aZ = QZ(450),
      sZ = QZ(1509),
      GZ = QZ(2143),
      pZ = QZ(5824),
      yZ = QZ(5331),
      rZ = QZ(1909),
      NZ = QZ(42979),
      gZ = QZ(1395);

    function IZ(ZZ, fZ) {
      var QZ;
      return {
        isError: !1,
        name: ZZ,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== fZ && void 0 !== fZ ? fZ : {},
        nameColour: null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.nameColour) && void 0 !== QZ ? QZ : aZ.e,
        location: {
          status: "offline"
        }
      }
    }

    function CZ(ZZ) {
      let {
        player: fZ,
        isFriend: QZ = !1,
        status: aZ,
        showLocation: rZ = void 0 === aZ,
        oC: IZ,
        onSendFriendRequest: CZ,
        actions: KZ,
        zIndex: vZ
      } = ZZ;
      const {
        t: uZ
      } = (0, sZ.J)();
      let qZ = aZ;
      null !== IZ && void 0 !== IZ && IZ.on && (qZ = (0, gZ.jsxs)(gZ.Fragment, {
        children: [null !== aZ && void 0 !== aZ ? aZ : (0, gZ.jsx)(yZ.e, {
          socialPreview: fZ
        }), (0, gZ.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", uZ("worldSocial:canJoin")]
        })]
      }));
      const zZ = {
        playerSocialPreview: fZ,
        isFriend: QZ,
        hideFriendBadge: !0,
        onFriendRemoved: QZ ? ZZ => {
          GZ.e.removeFriendFromState(ZZ)
        } : void 0,
        status: qZ,
        showLocation: rZ,
        onSendFriendRequest: CZ,
        zIndex: vZ
      };
      return IZ ? (0, gZ.jsx)(NZ.e, {
        ...zZ,
        oC: IZ,
        children: KZ
      }) : (0, gZ.jsx)(pZ.e, {
        ...zZ,
        opensProfileCard: !1,
        children: KZ || void 0
      })
    }

    function KZ(ZZ) {
      let {
        row: fZ,
        oC: QZ,
        canInvite: aZ,
        pending: GZ,
        invited: pZ,
        onInvite: yZ,
        zIndex: NZ
      } = ZZ;
      const {
        t: IZ
      } = (0, sZ.J)(), KZ = "online" === fZ.place ? rZ.d : rZ.g;
      return (0, gZ.jsx)(CZ, {
        player: fZ.friend,
        isFriend: !0,
        status: "here" === fZ.place ? IZ("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        oC: QZ,
        zIndex: NZ,
        actions: aZ && (0, gZ.jsx)(KZ, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: GZ || pZ,
          onClick: yZ,
          ariaLabel: `${IZ("worldSocial:invite")} ${fZ.friend.name}`,
          children: IZ(pZ ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42946: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      i: () => rZ,
      m: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(3127),
      GZ = QZ(2671),
      pZ = QZ(1428),
      yZ = QZ(2158);

    function rZ(ZZ) {
      const fZ = {
        lobbyName: ZZ,
        answer: null,
        response: sZ.c.getSocialSettings(ZZ)
      };
      return fZ.response.then((ZZ => {
        fZ.answer = ZZ
      })), fZ
    }
    const NZ = new Map;

    function gZ(ZZ) {
      NZ.set(ZZ.lobbyName, ZZ)
    }
    const IZ = new Map;

    function CZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = pZ.userContextManager.peekCurrentUserContextOwner()) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
    }

    function KZ(ZZ) {
      const [fZ] = (0, aZ.useState)((() => function(ZZ) {
        var fZ;
        const QZ = null !== (fZ = NZ.get(ZZ)) && void 0 !== fZ ? fZ : null;
        return null !== QZ && void 0 !== QZ && QZ.answer && "error" in QZ.answer ? null : QZ
      }(ZZ))), [QZ] = (0, aZ.useState)((() => function(ZZ, fZ) {
        if (null !== fZ && void 0 !== fZ && fZ.answer && "settings" in fZ.answer) return {
          settings: fZ.answer.settings,
          cached: !1
        };
        const QZ = function(ZZ) {
          var fZ;
          if (!ZZ) return null;
          const QZ = "owner" === ZZ.you.role || "coOwner" === ZZ.you.role;
          return {
            visibility: ZZ.visibility,
            canManage: QZ,
            whitelist: QZ ? [...null !== (fZ = ZZ.whitelist) && void 0 !== fZ ? fZ : []] : []
          }
        }(GZ.c.get("lobbyManage"));
        if (QZ) return {
          settings: QZ,
          cached: !1
        };
        const aZ = IZ.get(ZZ),
          sZ = CZ(),
          pZ = aZ && null !== sZ && aZ.account === sZ && !aZ.settings.canManage ? aZ.settings : null;
        return {
          settings: pZ,
          cached: null !== pZ
        }
      }(ZZ, fZ))), [pZ, rZ] = (0, aZ.useState)(QZ.settings), [gZ, KZ] = (0, aZ.useState)(null === QZ.settings || QZ.cached), [vZ, uZ] = (0, aZ.useState)(!0), qZ = (0, aZ.useRef)(pZ);
      qZ.current = pZ;
      const zZ = (0, aZ.useRef)(QZ.cached),
        hZ = (0, aZ.useRef)(0),
        oZ = (0, aZ.useRef)(0),
        nZ = (0, aZ.useRef)(!1),
        JZ = (0, aZ.useRef)(!0),
        cZ = (0, aZ.useCallback)(((fZ, QZ) => {
          zZ.current = !1, null !== QZ && QZ === CZ() && IZ.set(ZZ, {
            account: QZ,
            settings: fZ
          })
        }), [ZZ]),
        bZ = (0, aZ.useCallback)((async fZ => {
          const QZ = ++hZ.current,
            aZ = CZ(),
            GZ = await (null !== fZ && void 0 !== fZ ? fZ : sZ.c.getSocialSettings(ZZ));
          JZ.current && QZ === hZ.current && (uZ(!1), KZ(!1), "error" in GZ ? zZ.current && (zZ.current = !1, IZ.delete(ZZ), qZ.current = null, rZ(null)) : (cZ(GZ.settings, aZ), rZ(GZ.settings)))
        }), [ZZ, cZ]),
        AZ = (0, aZ.useCallback)((() => {
          uZ(!0), bZ()
        }), [bZ]),
        WZ = (0, aZ.useCallback)((() => {
          oZ.current > 0 ? nZ.current = !0 : bZ()
        }), [bZ]);
      (0, aZ.useEffect)((() => (JZ.current = !0, NZ.delete(ZZ), uZ(!0), bZ(null === fZ || void 0 === fZ ? void 0 : fZ.response), () => {
        JZ.current = !1
      })), [bZ, ZZ, fZ]);
      const SZ = ZZ => {
        hZ.current++, zZ.current = !1, uZ(!1), KZ(!1), qZ.current = ZZ, rZ(ZZ)
      };
      return {
        settings: pZ,
        unconfirmed: gZ,
        loading: vZ,
        retry: AZ,
        refresh: WZ,
        change: async function(fZ, QZ) {
          let {
            quiet: aZ = !1,
            onAnswer: GZ
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const pZ = qZ.current;
          if (null === pZ) return !1;
          const rZ = CZ();
          SZ(QZ(pZ)), oZ.current > 0 && (nZ.current = !0), oZ.current++;
          const NZ = await sZ.c.setSocialSettings(ZZ, fZ);
          oZ.current--;
          const gZ = !("error" in NZ);
          if (!JZ.current) return gZ;
          if (null === GZ || void 0 === GZ || GZ(NZ), aZ);
          else if ("error" in NZ) yZ.k.showMessage({
            translationKey: NZ.error
          });
          else
            for (const ZZ of NZ.notFound) yZ.k.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ZZ
              }
            });
          if (oZ.current > 0) return gZ;
          const IZ = nZ.current;
          return nZ.current = !1, !IZ && "settings" in NZ ? (cZ(NZ.settings, rZ), SZ(NZ.settings)) : (IZ || SZ(pZ), bZ()), gZ
        }
      }
    }
  },
  42951: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      const QZ = fZ.toLowerCase();
      for (const aZ of ZZ)
        if (aZ.toLowerCase() === QZ) return !0;
      return !1
    }

    function sZ(ZZ, fZ, QZ) {
      const sZ = [],
        GZ = [],
        pZ = [];
      for (const yZ of ZZ) !yZ.isError && yZ.name && ("inGame" === yZ.location.status && yZ.location.inLobbyName === fZ || aZ(QZ, yZ.name) ? GZ.push({
        friend: yZ,
        place: "here"
      }) : "offline" === yZ.location.status ? pZ.push({
        friend: yZ,
        place: "offline"
      }) : sZ.push({
        friend: yZ,
        place: "online"
      }));
      return [...sZ, ...GZ, ...pZ]
    }

    function GZ(ZZ, fZ, QZ) {
      const sZ = [],
        GZ = ZZ.flatMap((ZZ => "here" === ZZ.place ? [ZZ.friend.name] : []));
      for (const pZ of [...GZ, ...fZ]) aZ(sZ, pZ) || aZ(QZ, pZ) || sZ.push(pZ);
      return sZ
    }

    function pZ(ZZ, fZ) {
      return null === ZZ || void 0 === ZZ || !ZZ.canManage || aZ(ZZ.whitelist, fZ) ? "none" : "whitelist" === ZZ.visibility ? "required" : "quiet"
    }

    function yZ(ZZ) {
      if (null === ZZ) return !0;
      const {
        visibility: fZ
      } = ZZ;
      return "public" === fZ || "unlisted" === fZ || "whitelist" === fZ && ZZ.canManage
    }

    function rZ(ZZ, fZ, QZ) {
      if (QZ) {
        const QZ = fZ.filter((fZ => !aZ(ZZ.whitelist, fZ)));
        return {
          ...ZZ,
          whitelist: [...ZZ.whitelist, ...QZ]
        }
      }
      return {
        ...ZZ,
        whitelist: ZZ.whitelist.filter((ZZ => !aZ(fZ, ZZ)))
      }
    }

    function NZ(ZZ, fZ) {
      const QZ = [];
      for (let aZ = 0; aZ < ZZ.length; aZ += fZ) QZ.push(ZZ.slice(aZ, aZ + fZ));
      return QZ
    }
    QZ.d(fZ, {
      d: () => yZ,
      h: () => GZ,
      l: () => sZ,
      n: () => aZ,
      r: () => NZ,
      t: () => pZ,
      x: () => rZ
    })
  },
  42895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(1900);
    const pZ = "crouchKeyHint";

    function yZ(ZZ) {
      sZ.l.jI(pZ, ZZ)
    }

    function rZ() {
      const [ZZ, fZ] = (0, aZ.useState)(!1), QZ = (0, aZ.useRef)(null);
      return (0, GZ.i)("crouchKeyHint", (ZZ => {
        null !== QZ.current && clearTimeout(QZ.current), fZ(ZZ > 0), QZ.current = ZZ > 0 ? setTimeout((() => {
          fZ(!1)
        }), ZZ) : null
      })), (0, aZ.useEffect)((() => () => {
        null !== QZ.current && clearTimeout(QZ.current)
      }), []), ZZ
    }
  },
  43238: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => pZ,
      j: () => CZ,
      n: () => gZ,
      q: () => NZ,
      u: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(944);
    const GZ = {
      frame: ZZ => {
        const fZ = requestAnimationFrame((() => {
          ZZ()
        }));
        return () => {
          cancelAnimationFrame(fZ)
        }
      },
      afterFrame: ZZ => {
        const fZ = setTimeout(ZZ, 0);
        return () => {
          clearTimeout(fZ)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class pZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ.i,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ZZ, this.page = fZ, this.onHiddenMount = QZ, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ZZ(), () => {}) : (fZ ? this.waiting.unshift(ZZ) : this.waiting.push(ZZ), this.schedule(), () => {
          const fZ = this.waiting.indexOf(ZZ);
          fZ >= 0 && (this.waiting.splice(fZ, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ZZ) {
        this.finishing = !0, this.allMounted.length = 0;
        const fZ = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ZZ() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(fZ))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? fZ() : this.page.afterFrame(fZ)
      }
      whenAllMounted(ZZ) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ZZ(), () => {}) : (this.allMounted.push(ZZ), () => {
          const fZ = this.allMounted.indexOf(ZZ);
          fZ >= 0 && this.allMounted.splice(fZ, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const fZ = performance.now();
        for (; this.waiting.length > 0 && ZZ() && (this.mountNext(), !(performance.now() - fZ >= 30)););
      }
      mountWhile(ZZ) {
        for (; this.waiting.length > 0 && ZZ();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ZZ => {
          this.cancelIdle = null, this.mountForTask((() => ZZ.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ZZ = this.waiting.shift(),
          fZ = !this.shown,
          QZ = performance.now();
        try {
          ZZ()
        } finally {
          fZ && this.onHiddenMount(performance.now() - QZ), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ZZ of this.allMounted.splice(0)) ZZ()
        }
      }
      stop() {
        var ZZ, fZ, QZ;
        null === (ZZ = this.cancelIdle) || void 0 === ZZ || ZZ.call(this), this.cancelIdle = null, null === (fZ = this.cancelFrame) || void 0 === fZ || fZ.call(this), this.cancelFrame = null, null === (QZ = this.cancelAfterFrame) || void 0 === QZ || QZ.call(this), this.cancelAfterFrame = null
      }
    }
    let yZ = null;

    function rZ(ZZ) {
      return yZ = ZZ, () => {
        yZ === ZZ && (yZ = null)
      }
    }

    function NZ() {
      var ZZ;
      null === (ZZ = yZ) || void 0 === ZZ || ZZ.hurry()
    }

    function gZ(ZZ) {
      null !== yZ ? yZ.finish(ZZ) : ZZ()
    }
    const IZ = (0, aZ.createContext)(null);

    function CZ(ZZ) {
      let {
        children: fZ,
        first: QZ = !1
      } = ZZ;
      const sZ = (0, aZ.useContext)(IZ),
        [GZ, pZ] = (0, aZ.useState)(null === sZ);
      return (0, aZ.useEffect)((() => {
        if (!GZ && null !== sZ) return sZ.request((() => {
          pZ(!0)
        }), QZ)
      }), [QZ, GZ, sZ]), GZ ? (0, aZ.createElement)(aZ.Fragment, null, fZ) : null
    }
  },
  43255: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(4573);

    function GZ() {
      const ZZ = (0, sZ.i)("lobbyLeaderboardInfo");
      return (0, aZ.useMemo)((() => function(ZZ) {
        if (null === ZZ) return null;
        const fZ = Object.entries(ZZ),
          QZ = fZ.filter((ZZ => {
            let [, fZ] = ZZ;
            return void 0 !== fZ
          }));
        if (QZ.length === fZ.length) return ZZ;
        const aZ = Object.fromEntries(QZ),
          sZ = Object.keys(ZZ).filter((ZZ => !Object.hasOwn(aZ, ZZ)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sZ.join(", ")}`), aZ
      }(ZZ)), [ZZ])
    }
  },
  42902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(137),
      sZ = QZ(20),
      GZ = QZ(2696),
      pZ = QZ(1743),
      yZ = QZ(1970);

    function rZ() {
      const ZZ = (0, yZ.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: fZ,
          review: QZ
        } = (0, GZ.i)("connectedGame");
      return () => {
        QZ ? (0, yZ.navigateToHomePage)() : (0, pZ.db)((() => {
          (0, sZ.m)("inGameReplay"), ZZ((0, aZ.d)(fZ))
        }), "video_start")
      }
    }
  },
  42932: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    const aZ = [{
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

    function sZ(ZZ, fZ, QZ) {
      const sZ = Math.abs(ZZ - fZ),
        GZ = Date.now() - QZ;
      for (const pZ of aZ)
        if (ZZ < pZ.maxDist) return sZ >= pZ.hardUpdateDist || GZ > pZ.timeBetweenSoftChecks && sZ >= pZ.softUpdateDist;
      return !1
    }
  },
  43215: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => CZ
    });
    var aZ = QZ(472),
      sZ = QZ(34),
      GZ = QZ(10648);
    const pZ = "replayFileKeptForReload",
      yZ = "replayFileKeptForReloadAt",
      rZ = "replayFileKeptForReloadTab",
      NZ = 3e5,
      gZ = 5e3;
    async function IZ(ZZ, fZ) {
      const QZ = Date.now(),
        GZ = {
          at: QZ,
          bytes: ZZ,
          source: fZ
        },
        NZ = await Promise.race([(async () => await sZ.g.setItem(yZ, QZ) && sZ.g.setItem(pZ, GZ))(), (0, aZ.N)(gZ).then((() => !1))]);
      NZ || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IZ = {
        at: QZ,
        ZC: NZ
      };
      sZ.m.setItem(rZ, IZ)
    }
    async function CZ() {
      var ZZ;
      const fZ = sZ.m.getItem(rZ);
      null !== fZ && sZ.m.removeItem(rZ);
      const QZ = Date.now(),
        aZ = await sZ.g.getItem(yZ),
        gZ = null !== fZ && QZ - fZ.at <= NZ,
        IZ = null !== fZ && aZ === fZ.at;
      let CZ = null;
      if (null !== aZ && (IZ || ("number" !== typeof aZ || QZ - aZ > NZ)) && (CZ = gZ && IZ && fZ.ZC ? await sZ.g.getItem(pZ) : null, await Promise.all([sZ.g.removeItem(yZ), sZ.g.removeItem(pZ)])), !gZ) return null;
      if ((null === (ZZ = CZ) || void 0 === ZZ ? void 0 : ZZ.at) !== fZ.at) throw new Error(GZ.e.replayNotKept.text);
      return {
        bytes: CZ.bytes,
        source: CZ.source
      }
    }
  },
  43210: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      d: () => GZ,
      e: () => sZ
    });
    const aZ = [9];

    function sZ(ZZ) {
      return aZ.includes(ZZ)
    }

    function GZ(ZZ) {
      return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
    }
  },
  43195: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ,
      g: () => sZ
    });
    const aZ = [.25, .5, 1, 2, 4, 8, 16];

    function sZ(ZZ, fZ) {
      const QZ = aZ;
      let sZ = QZ.indexOf(ZZ);
      return -1 === sZ && (sZ = QZ.findIndex((fZ => fZ >= ZZ)), -1 === sZ && (sZ = QZ.length - 1)), "up" === fZ ? QZ[Math.min(sZ + 1, QZ.length - 1)] : QZ[Math.max(sZ - 1, 0)]
    }

    function GZ(ZZ) {
      return ZZ <= aZ[0]
    }

    function pZ(ZZ) {
      return ZZ >= aZ[aZ.length - 1]
    }
  },
  42808: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => GZ,
      g: () => CZ,
      i: () => yZ,
      m: () => rZ,
      n: () => KZ,
      o: () => NZ
    });
    var aZ = QZ(23),
      sZ = QZ(1756);
    const GZ = "clientGameKillfeedChanged";
    let pZ = null;

    function yZ() {
      return (0, sZ.f)() ? null : pZ
    }

    function rZ() {
      aZ.l.jI(GZ)
    }

    function NZ(ZZ) {
      return pZ = ZZ, rZ(), () => {
        pZ === ZZ && (pZ = null, rZ())
      }
    }
    const gZ = "clientGameHeldItemLabelChanged";
    let IZ = null;

    function CZ() {
      return (0, sZ.f)() ? null : IZ
    }

    function KZ(ZZ) {
      return IZ = ZZ, aZ.l.jI(gZ), () => {
        IZ === ZZ && (IZ = null, aZ.l.jI(gZ))
      }
    }
  },
  42749: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => pZ,
      i: () => rZ,
      l: () => NZ
    });
    let aZ = 0;
    const sZ = new Set;

    function GZ() {
      for (const ZZ of [...sZ]) ZZ()
    }

    function pZ(ZZ) {
      let fZ = !0;
      aZ++, 1 === aZ && GZ();
      const QZ = () => {
        fZ && (fZ = !1, null === ZZ || void 0 === ZZ || ZZ.removeEventListener("abort", QZ), aZ--, 0 === aZ && GZ())
      };
      return null !== ZZ && void 0 !== ZZ && ZZ.aborted ? QZ() : null === ZZ || void 0 === ZZ || ZZ.addEventListener("abort", QZ, {
        once: !0
      }), QZ
    }

    function yZ(ZZ, fZ) {
      const QZ = pZ(fZ);
      return ZZ.then(QZ, QZ), ZZ
    }

    function rZ() {
      return aZ > 0
    }

    function NZ(ZZ) {
      return sZ.add(ZZ), () => {
        sZ.delete(ZZ)
      }
    }
  },
  39528: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      soundManager: () => zZ,
      soundVolumes: () => uZ
    });
    var aZ = QZ(13968),
      sZ = QZ(8451),
      GZ = QZ(13962),
      pZ = QZ(39533),
      yZ = QZ(39577),
      rZ = QZ(23),
      NZ = QZ(20),
      gZ = QZ(39538),
      IZ = QZ(39545),
      CZ = QZ(39554),
      KZ = QZ(39564),
      vZ = QZ(39569);
    const uZ = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class qZ {
      constructor(ZZ, fZ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
          src: [...(0, aZ.q)(ZZ).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ZZ = this._howl.play(GZ.b);
        (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
        const fZ = {
          stop: () => {
            var QZ;
            return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
          },
          fade: (QZ, aZ, sZ) => {
            var GZ;
            return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
          },
          rate: QZ => {
            var aZ;
            return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
          },
          setRelativeVolume: QZ => {
            if (QZ > 1) throw new Error("Volume should be <= 1");
            const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
              sZ = this.liveHowl();
            return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
          }
        };
        return fZ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, GZ.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ZZ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
      }
    }
    const zZ = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
          for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
        }))
      }
      play(ZZ, fZ) {
        const QZ = this.loadSound(this.stereoSounds, ZZ).play();
        return QZ.setRelativeVolume(fZ), QZ
      }
      preload(ZZ) {
        const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
        if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
        for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
      }
      preloadAtIdle(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
        const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
        for (const sZ of QZ) this.idlePreloads.add(sZ);
        const aZ = this.idlePreloadGeneration;
        (0, IZ.b)(QZ, {
          ...fZ,
          GZ: () => aZ !== this.idlePreloadGeneration,
          fetchFile: ZZ => {
            this.idlePreloads.delete(ZZ);
            try {
              return this.preload(ZZ), Promise.resolve()
            } catch (fZ) {
              return Promise.reject(fZ)
            }
          }
        })
      }
      loadSound(ZZ, fZ) {
        const QZ = ZZ[fZ];
        if (QZ) return QZ;
        const sZ = this.makeSound(ZZ, fZ);
        for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
          var GZ;
          ZZ[pZ] || this.makeSound(ZZ, pZ)
        }
        return sZ
      }
      makeSound(ZZ, fZ) {
        (0, KZ.c)(fZ);
        const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
        return ZZ[fZ] = QZ, QZ
      }
      freeSoundsAfterGame() {
        (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
      }
    }
  },
  42150: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => cZ,
      f: () => LZ,
      i: () => eZ,
      j: () => MZ
    });
    var aZ = QZ(42155),
      sZ = QZ(11254),
      GZ = QZ(11350),
      pZ = QZ(42160),
      yZ = QZ(42165),
      rZ = QZ(42171),
      NZ = QZ(11680),
      gZ = QZ(11813),
      IZ = QZ(42178),
      CZ = QZ(12048),
      KZ = QZ(11091),
      vZ = QZ(12317),
      uZ = QZ(42183),
      qZ = QZ(42186),
      zZ = QZ(12345),
      hZ = QZ(42195),
      oZ = QZ(42200),
      nZ = QZ(167);
    const JZ = {
        redTeam: GZ.f,
        blueTeam: qZ.g,
        greenTeam: oZ.h,
        yellowTeam: zZ.g,
        cyanTeam: rZ.f,
        whiteTeam: KZ.faPlus,
        pinkTeam: gZ.g,
        grayTeam: IZ.h,
        blackTeam: uZ.d,
        orangeTeam: hZ.g,
        lilacTeam: pZ.g,
        purpleTeam: CZ.g,
        magentaTeam: yZ.d,
        brownTeam: aZ.f,
        limeTeam: sZ.faBolt,
        lightGrayTeam: NZ.e,
        lightBlueTeam: vZ.e
      },
      cZ = Object.fromEntries(Object.values(JZ).map((ZZ => [bZ(ZZ), ZZ])));

    function bZ(ZZ) {
      return `team-${ZZ.iconName}`
    }
    const AZ = new Map;
    for (const [XZ, dZ] of Object.entries(JZ)) {
      const ZZ = bZ(dZ),
        fZ = nZ.t[XZ];
      fZ && AZ.set(fZ.toLowerCase(), {
        icon: ZZ,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let WZ = !1;
    const SZ = new Set;

    function LZ(ZZ) {
      if (ZZ !== WZ) {
        WZ = ZZ;
        for (const ZZ of SZ) ZZ()
      }
    }

    function eZ(ZZ) {
      var fZ;
      return "string" === typeof ZZ && WZ && null !== (fZ = AZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : null
    }

    function MZ(ZZ) {
      return SZ.add(ZZ), () => {
        SZ.delete(ZZ)
      }
    }
  },
  43010: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(42270);
    let sZ = null;

    function GZ(ZZ) {
      sZ = ZZ
    }

    function pZ() {
      const ZZ = sZ;
      if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
      if ((0, aZ.e)(ZZ)) return !1;
      try {
        return ZZ.FY()
      } catch (fZ) {
        return (0, aZ.g)(ZZ, fZ), !1
      }
    }
  },
  42087: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => LZ,
      B: () => cZ,
      F: () => AZ,
      d: () => dZ,
      h: () => oZ,
      i: () => XZ,
      j: () => WZ,
      m: () => JZ,
      q: () => bZ,
      r: () => nZ,
      u: () => EZ,
      y: () => SZ
    });
    var aZ = QZ(7599);
    const sZ = 30,
      GZ = 4,
      pZ = 10,
      yZ = 5,
      rZ = 3;
    let NZ = 0,
      gZ = [],
      IZ = !1,
      CZ = !1,
      KZ = null,
      vZ = !1,
      uZ = Number.NEGATIVE_INFINITY,
      qZ = [],
      zZ = [],
      hZ = [];

    function oZ() {
      0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
      let ZZ = !1;
      return () => {
        ZZ || (ZZ = !0, NZ--)
      }
    }

    function nZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
        QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      NZ + gZ.length === 0 && (IZ = !1);
      const aZ = {
        fps: fZ,
        costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
      };
      return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
        const ZZ = gZ.indexOf(aZ);
        ZZ >= 0 && gZ.splice(ZZ, 1)
      }
    }

    function JZ(ZZ) {
      ZZ && !CZ && (CZ = !0, KZ = performance.now())
    }

    function cZ() {
      return KZ
    }

    function bZ(ZZ) {
      vZ = ZZ
    }

    function AZ() {
      return vZ
    }

    function WZ(ZZ) {
      IZ = ZZ
    }

    function SZ() {
      return NZ > 0
    }

    function LZ(ZZ) {
      if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
        const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
        if (IZ || ZZ - uZ < function(ZZ, fZ) {
            return Math.max(1e3 / ZZ, pZ * fZ)
          }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
      }
      return uZ = ZZ, !0
    }

    function eZ(ZZ) {
      return ZZ.costAware
    }

    function MZ() {
      return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
    }

    function XZ() {
      const ZZ = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
    }

    function dZ(ZZ) {
      return qZ.push(ZZ), () => {
        qZ = qZ.filter((fZ => fZ !== ZZ))
      }
    }

    function EZ(ZZ) {
      MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
      for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
      if (0 === qZ.length) return;
      const fZ = qZ;
      qZ = [];
      for (const aZ of fZ) try {
        aZ()
      } catch (QZ) {
        console.warn("[bloxd-previews] an after-draw callback threw", QZ)
      }
    }
  },
  43187: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return ZZ.includes("Leaf Bed")
    }

    function sZ(ZZ) {
      return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
    }

    function GZ(ZZ) {
      return ZZ.includes(" Strongbed")
    }

    function pZ(ZZ) {
      return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
    }
    QZ.d(fZ, {
      d: () => pZ,
      h: () => aZ,
      l: () => GZ,
      p: () => sZ
    })
  },
  43182: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(43187),
      sZ = QZ(10264);
    let GZ = null;

    function pZ() {
      if (null !== GZ) return GZ;
      const ZZ = [],
        fZ = [],
        QZ = [],
        pZ = [];
      for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
      return GZ = {
        leafBeds: ZZ,
        woolBeds: fZ,
        strongBeds: QZ,
        beds: [...ZZ, ...fZ, ...QZ],
        bedHeads: pZ
      }, GZ
    }
    const yZ = {
      get leafBeds() {
        return pZ().leafBeds
      },
      get woolBeds() {
        return pZ().woolBeds
      },
      get strongBeds() {
        return pZ().strongBeds
      },
      get beds() {
        return pZ().beds
      },
      get bedHeads() {
        return pZ().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  14631: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22724: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  24673: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  24676: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  24682: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  24687: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  24690: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);