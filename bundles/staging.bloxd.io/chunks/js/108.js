export const id = 108;
export const ids = [90, 108, 285, 290];
export const modules = {
  43397: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => UC,
      h: () => xC,
      k: () => bC,
      l: () => PC,
      n: () => HC,
      o: () => OC
    });
    var IC = zC(81),
      wC = zC(98),
      cC = zC(3499),
      gC = zC(3562),
      yC = zC(13915),
      kC = zC(2744),
      GC = zC(5853),
      vC = zC(2370),
      pC = zC(29),
      nC = zC(481),
      MC = zC(1435),
      NC = zC(1981),
      iC = zC(13921),
      tC = (zC(43074), zC(1985)),
      JC = zC(1449);
    const fC = Object.entries(cC.f),
      UC = 3e4;

    function SC(CC) {
      const FC = gC.o.has(CC) && (0, gC.k)() ? " light" : "",
        zC = "profileEffect_candyCanes2026" === CC && (0, gC.f)() ? " from pictures" : "";
      return (0, GC.d)(`${CC}${FC}${zC}`)
    }

    function PC(CC) {
      return {
        index: CC,
        look: SC(fC[CC][0]),
        asTile: !1
      }
    }

    function WC() {
      return null === kC.gameBridge.untilState("players") ? kC.gameBridge.latest("players") : null
    }

    function VC(CC) {
      var FC, zC, IC;
      return null === CC.localId ? void 0 : null !== (FC = null === (zC = CC.byId[CC.localId]) || void 0 === zC || null === (IC = zC.cosmetics) || void 0 === IC ? void 0 : IC.profileEffect) && void 0 !== FC ? FC : void 0
    }

    function aC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC();
      if ("all" === CC || kC.gameBridge.latest("connectedGame").replay) return fC.map((CC => {
        let [FC] = CC;
        return FC
      }));
      if (null === FC) return [];
      const zC = new Set;
      for (const cC of FC.ids) {
        var IC, wC;
        zC.add(null === (IC = FC.byId[cC]) || void 0 === IC || null === (wC = IC.cosmetics) || void 0 === wC ? void 0 : wC.profileEffect)
      }
      return fC.flatMap((CC => {
        let [FC] = CC;
        return zC.has(FC) ? [FC] : []
      }))
    }

    function HC(CC) {
      var FC;
      const zC = WC(),
        IC = aC(CC, zC).filter((CC => !(0, GC.j)(SC(CC)))),
        wC = null === zC ? void 0 : VC(zC),
        cC = null !== (FC = IC.find((CC => CC === wC))) && void 0 !== FC ? FC : IC[0];
      return void 0 === cC ? void 0 : fC.findIndex((CC => {
        let [FC] = CC;
        return FC === cC
      }))
    }

    function RC() {
      const CC = (0, MC.x)(pC.b.get("menuStack"));
      return CC === nC.v.CUSTOMISATION || CC === nC.v.COSMETIC_SHOP || CC === nC.v.SEASON_PASS
    }

    function OC() {
      for (const [CC, [FC]] of fC.entries()) {
        const zC = (0, GC.d)(FC),
          IC = (0, GC.j)(zC) || (0, GC.j)((0, GC.g)(FC)),
          wC = PC(CC);
        if (wC.look === zC ? !IC : !(0, GC.j)(wC.look)) return wC;
        if (!IC) return {
          index: CC,
          look: zC,
          asTile: !0
        }
      }
    }

    function bC() {
      const [CC, FC] = (0, IC.useState)(null), zC = (0, IC.useRef)((() => {})), wC = (0, yC.p)("chat effect", (CC => {
        const IC = "all" === (0, vC.n)("chatWarm") ? "all" : "present",
          wC = (0, yC.l)(Object.values(gC.b), UC, {
            lowPriority: !0
          });
        let cC = "drew",
          kC = null,
          pC = !1,
          nC = !1,
          MC = !1,
          NC = !1,
          tC = !1;
        const JC = () => {
            var CC;
            if (NC) return;
            NC = !0;
            const FC = tC ? cC : 0 === aC(IC).length ? "found no effect worn" : "drew in the join's waits";
            (0, iC.I)("chat effect", FC, performance.now() - (null !== (CC = kC) && void 0 !== CC ? CC : performance.now()))
          },
          SC = () => {
            MC = !1, JC()
          },
          WC = () => {
            const CC = HC(IC);
            if (void 0 !== CC) return {
              line: PC(CC),
              why: "worn"
            };
            const FC = RC() ? OC() : void 0;
            return void 0 === FC ? void 0 : {
              line: FC,
              why: "menu"
            }
          },
          VC = () => {
            void 0 !== WC() ? (MC = !0, CC.whenIdle((zC => {
              const IC = WC();
              if (void 0 === IC) return zC(), void SC();
              const {
                line: wC,
                why: cC
              } = IC;
              "menu" === cC && JC();
              const gC = fC[wC.index][0],
                yC = performance.now();
              FC(wC);
              const kC = (0, GC.l)(wC.look);
              CC.afterFrames((() => {
                FC(null), kC(), zC(), tC = !0, NC && (0, iC.e)(gC, performance.now() - yC, cC), VC()
              }))
            }))) : SC()
          };
        zC.current = () => {
          !nC || MC || CC.over() || CC.paused() || VC()
        }, CC.whenShown((() => {
          MC = !1, nC = !1, FC(null), kC ??= performance.now(), wC.then((FC => {
            CC.over() || CC.paused() || nC || (pC || (pC = !0, cC = "decoded" === FC ? "drew" : "drew, its pictures timed out", (0, iC.i)(IC, aC("present"))), nC = !0, zC.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, IC.useEffect)((() => kC.gameBridge.subscribe("players", (() => {
        zC.current()
      }))), []), (0, NC.d)("appManagerUpdated|menuStack", (() => {
        zC.current()
      })), wC && null !== CC ? (0, JC.jsx)(xC, {
        ...CC
      }) : null
    }

    function xC(CC) {
      let {
        index: FC,
        asTile: zC
      } = CC;
      const IC = fC[FC];
      if (void 0 === IC) return null;
      const [, cC] = IC;
      return (0, wC.createPortal)((0, JC.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, JC.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, JC.jsx)(cC, {
            className: zC ? void 0 : "ChatMessageBackground",
            simple: !0,
            row: !zC
          }), (0, JC.jsx)("div", {
            className: "TextFromServer",
            children: (0, JC.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, tC.h)())
    }
  },
  43102: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => fC,
      g: () => MC,
      i: () => SC,
      m: () => nC,
      o: () => UC,
      q: () => JC
    });
    var IC = zC(40037),
      wC = zC(5129),
      cC = zC(5138),
      gC = zC(13789),
      yC = zC(1981),
      kC = zC(3981),
      GC = zC(81),
      vC = zC(98),
      pC = zC(1449);

    function nC() {
      var CC;
      return (0, yC.g)(wC.f, (0, wC.C)()), (0, pC.jsx)(pC.Fragment, {
        children: null === (CC = (0, wC.C)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function MC(CC) {
      var FC;
      let {
        show: zC
      } = CC;
      (0, yC.g)(wC.f, (0, wC.C)());
      const kC = null === (FC = (0, wC.C)()) || void 0 === FC ? void 0 : FC.menu;
      return (0, GC.useEffect)((() => {
        var CC;
        zC || (null === kC || void 0 === kC || null === (CC = kC.onClose) || void 0 === CC || CC.call(kC), (0, cC.m)())
      }), [zC, kC]), (0, GC.useEffect)((() => zC ? (0, gC.g)(cC.q, cC.d) : void 0), [zC]), (0, pC.jsx)(IC.e, {
        showing: zC,
        globallyUniqueKey: "clientGameMenu",
        children: null === kC || void 0 === kC ? void 0 : kC.content
      })
    }
    const NC = new Map;

    function iC(CC) {
      let FC = NC.get(CC);
      return FC || (FC = new kC.e, NC.set(CC, FC)), FC
    }

    function tC(CC) {
      let {
        placement: FC = "bottom"
      } = CC;
      const zC = (0, GC.useRef)(null);
      return (0, GC.useLayoutEffect)((() => iC(FC).claim(zC.current)), [FC]), (0, pC.jsx)("div", {
        ref: zC,
        id: `clientGameHud-${FC}`,
        style: {
          display: "contents"
        }
      })
    }

    function JC(CC) {
      return (0, kC.f)(iC(CC))
    }

    function fC(CC) {
      let {
        children: FC,
        placement: zC = "bottom"
      } = CC;
      const IC = JC(zC);
      return IC ? (0, vC.createPortal)(FC, IC) : null
    }
    const UC = new kC.e;

    function SC() {
      const CC = (0, kC.f)(UC);
      return (0, pC.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === CC ? void 0 : {
          "--top-hud-floor": `${CC}px`
        },
        children: (0, pC.jsx)(tC, {
          placement: "topCentre"
        })
      })
    }
  },
  43023: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => xC,
      i: () => RC,
      k: () => OC,
      o: () => aC,
      q: () => HC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(5096),
      yC = zC(7266),
      kC = zC(37),
      GC = zC(2778),
      vC = zC(53),
      pC = zC(43029),
      nC = zC(2808),
      MC = zC(29),
      NC = zC(2719),
      iC = zC(1930),
      tC = zC(13939),
      JC = zC(2736),
      fC = zC(1598),
      UC = zC(43034),
      SC = zC(1245),
      PC = zC(40249),
      WC = zC(1449);
    const VC = 7e3;

    function aC() {
      const {
        loadingOverlayVisible: CC,
        menuStack: FC
      } = (0, MC.q)(["loadingOverlayVisible", "menuStack"]), zC = (0, yC.h)(), IC = (0, PC.d)();
      return CC || FC.length > 0 || zC || IC
    }

    function HC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC;
      const cC = (0, IC.useRef)({
        card: CC,
        ms: 0
      });
      (0, IC.useEffect)((() => {
        if (FC || null === CC) return;
        cC.current.card !== CC && (cC.current = {
          card: CC,
          ms: 0
        });
        const zC = cC.current,
          IC = performance.now(),
          gC = setTimeout((() => {
            wC.current()
          }), VC - zC.ms);
        return () => {
          clearTimeout(gC), zC.ms += performance.now() - IC
        }
      }), [FC, CC])
    }
    const RC = (0, IC.memo)((function() {
      const {
        isTouchScreen: CC
      } = (0, MC.q)(["isTouchScreen"]), FC = (0, iC.C)();
      (0, SC.o)();
      const zC = (0, gC.l)("showBasicMovementControls"),
        [wC, yC] = (0, IC.useState)("movement"),
        GC = "movement" === wC,
        vC = FC && !1 !== zC;
      (0, IC.useEffect)((() => {
        "padActions" !== wC || vC || yC("done")
      }), [wC, vC]);
      const nC = aC();
      HC("done" === wC ? null : wC, nC, (() => {
        yC("movement" === wC && (0, iC.n)() ? "padActions" : "done")
      }));
      const NC = (0, pC.j)() > 2,
        tC = (!CC || FC) && GC && !1 !== zC,
        JC = "padActions" === wC && vC,
        fC = (0, IC.useRef)(null);
      (0, UC.g)(!NC && !nC && tC, fC), (0, UC.g)(!NC && !nC && JC);
      const PC = !NC && tC;
      return (0, IC.useEffect)((() => {
        PC && !nC && kC.k.sp("controlsTutorialShown", "movement")
      }), [PC, nC]), NC ? (0, WC.jsx)(ZC, {
        showingMovementControls: !1
      }) : (0, WC.jsxs)(WC.Fragment, {
        children: [tC ? (0, WC.jsxs)("div", {
          ref: fC,
          className: cC()("ControlsTutorialDiv", {
            Covered: nC
          }),
          children: [(0, WC.jsx)(OC, {}), (0, WC.jsx)(xC, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, WC.jsx)(xC, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, JC && (0, WC.jsx)(bC, {
          covered: nC
        }), (0, WC.jsx)(ZC, {
          showingMovementControls: "done" !== wC
        })]
      })
    }));

    function OC() {
      const CC = (0, iC.C)();
      return (0, WC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WC.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), CC && (0, WC.jsx)(NC.b, {
          noaAction: "forward"
        }), !CC && (0, WC.jsxs)(WC.Fragment, {
          children: [(0, WC.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, WC.jsx)(NC.b, {
              noaAction: "forward"
            })
          }), (0, WC.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, WC.jsx)(NC.b, {
              noaAction: "left"
            }), (0, WC.jsx)(NC.b, {
              noaAction: "backward"
            }), (0, WC.jsx)(NC.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function bC(CC) {
      let {
        covered: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)(), IC = (0, gC.l)("useInventory");
      return (0, WC.jsxs)("div", {
        className: cC()("ControlsTutorialDiv", {
          Covered: FC
        }),
        children: [(0, WC.jsx)(xC, {
          header: zC("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, WC.jsx)(xC, {
          header: zC("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== IC && (0, WC.jsx)(xC, {
          header: zC("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, WC.jsx)(xC, {
          header: zC("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function xC(CC) {
      let {
        header: FC,
        noaAction: zC
      } = CC;
      return (0, WC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WC.jsx)("div", {
          className: "KeyHeader",
          children: FC
        }), (0, WC.jsx)(NC.b, {
          noaAction: zC
        })]
      })
    }

    function ZC(CC) {
      let {
        showingMovementControls: FC
      } = CC;
      const {
        isTouchScreen: zC
      } = (0, MC.q)(["isTouchScreen"]), wC = (0, iC.C)(), cC = (0, JC.c)("OpenShop"), yC = (0, PC.d)(), [pC, NC] = (0, IC.useState)(!1);
      HC(pC ? "shop" : null, yC, (() => {
        NC(!1)
      }));
      const fC = `SeenShopControls|${(0,nC.j)("connectedGame",(CC=>CC.gameNameWithVariation))}`,
        UC = () => (!(0, iC.n)() || null !== (0, tC.b)("OpenShop")) && !vC.k.getItem(fC) && GC.d.get("shopInfo") && !FC,
        SC = pC && !yC;
      return (0, IC.useEffect)((() => {
        SC && !vC.k.getItem(fC) && (vC.k.setItem(fC, !0), (0, iC.n)() || kC.k.sp("showShopTouchTutorial"))
      }), [SC, fC]), (0, IC.useEffect)((() => {
        const CC = kC.k.subscribe("showShopTutorial", (() => {
          UC() && NC(!0)
        }));
        return () => {
          kC.k.unsubscribe(CC)
        }
      }), [FC]), (0, gC.i)("currencyAmounts", (CC => {
        if (UC()) {
          let zC = !1;
          const IC = GC.d.get("shopInfo");
          for (const wC in IC) {
            for (const cC in IC[wC].items) {
              var FC;
              const gC = IC[wC].items[cC];
              if (void 0 !== gC.currency && CC[gC.currency] && gC.cost <= CC[gC.currency].amount && (null === (FC = gC.hidden) || void 0 === FC || !FC)) {
                zC = !0;
                break
              }
            }
            if (zC) break
          }
          zC && NC(!0)
        }
      })), !SC || wC && !cC ? null : (0, WC.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: zC && !wC ? null : (0, WC.jsx)(xC, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  43014: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => ZP
    });
    zC(43011);
    var IC = zC(2619),
      wC = zC(2028),
      cC = zC(81),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(43016),
      GC = zC(1981),
      vC = zC(2715),
      pC = zC(1449);

    function nC() {
      const CC = 2e3,
        [FC, zC] = (0, cC.useState)(null),
        [IC, wC] = (0, cC.useState)(null),
        gC = (0, cC.useRef)(null);
      (0, GC.d)("showBottomMessage", (FC => {
        let {
          message: zC,
          timeoutLength: IC = CC,
          type: cC,
          raised: yC
        } = FC;
        wC({
          message: zC,
          type: cC,
          raised: yC
        }), clearTimeout(gC.current), gC.current = setTimeout((() => {
          wC(null)
        }), IC)
      })), (0, GC.d)("hideBottomMessage", (CC => {
        wC((FC => (null === FC || void 0 === FC ? void 0 : FC.message) === CC ? null : FC))
      })), (0, GC.d)("showPermanentBottomMessage", (CC => {
        zC(CC)
      })), (0, cC.useEffect)((() => ((0, kC.c)((() => {
        zC(null)
      })), () => {
        clearTimeout(gC.current)
      })), []);
      const nC = IC || FC;
      return nC ? (0, pC.jsx)("div", {
        className: yC()("BottomScreenMessage", nC.type, {
          Raised: nC.raised
        }),
        children: (0, pC.jsx)(vC.d, {
          text: nC.message
        })
      }) : null
    }
    var MC = zC(37),
      NC = zC(2744),
      iC = zC(2068),
      tC = zC(5099);

    function JC() {
      const CC = (0, tC.k)();
      (0, cC.useEffect)((() => CC.whenShown(fC)), [CC])
    }

    function fC() {
      let CC;
      const FC = () => {
          clearTimeout(CC), CC = setTimeout((() => {
            NC.gameBridge.latest("connectedGame").replay || (MC.k.sp("kickedForAfk"), NC.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, iC.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        zC = () => {
          clearTimeout(CC)
        };
      return window.addEventListener("focus", zC), window.addEventListener("blur", FC), () => {
        window.removeEventListener("blur", FC), window.removeEventListener("focus", zC), clearTimeout(CC)
      }
    }

    function UC(CC, FC, zC, IC) {
      (0, cC.useLayoutEffect)((() => {
        const IC = CC.current,
          wC = FC.current;
        if (!IC || !wC) return;
        let cC = -1,
          gC = -1;
        const yC = CC => (wC.style.setProperty("zoom", String(CC)), IC.getBoundingClientRect().height),
          kC = () => {
            const CC = document.documentElement.clientHeight * zC;
            let FC = 1;
            if (yC(1) > CC) {
              let zC = .5,
                IC = 1;
              for (let FC = 0; FC < 6; FC++) {
                const FC = (zC + IC) / 2;
                yC(FC) <= CC ? zC = FC : IC = FC
              }
              FC = zC
            }
            gC = yC(FC), cC = IC.getBoundingClientRect().width
          };
        kC();
        let GC = 0;
        const vC = () => {
            cancelAnimationFrame(GC), GC = requestAnimationFrame(kC)
          },
          pC = new ResizeObserver((() => {
            const {
              width: CC,
              height: FC
            } = IC.getBoundingClientRect();
            CC === cC && FC === gC || vC()
          }));
        return pC.observe(IC), window.addEventListener("resize", vC), () => {
          pC.disconnect(), window.removeEventListener("resize", vC), cancelAnimationFrame(GC), wC.style.removeProperty("zoom")
        }
      }), [CC, FC, zC, IC])
    }
    var SC = zC(43023),
      PC = zC(29),
      WC = zC(5096),
      VC = zC(53),
      aC = zC(1598);
    const HC = "SeenSurvivalTouchArm";

    function RC() {
      return (0, pC.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, pC.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const OC = (0, cC.memo)((function() {
      const {
        t: CC
      } = (0, aC.D)(), FC = (0, SC.o)(), [zC, IC] = (0, cC.useState)((() => !VC.k.getItem(HC))), wC = (0, cC.useRef)(0);
      if ((0, cC.useEffect)((() => {
          if (!zC || FC) return;
          VC.k.setItem(HC, !0);
          const CC = performance.now(),
            cC = setTimeout((() => {
              IC(!1)
            }), 9e3 - wC.current);
          return () => {
            clearTimeout(cC), wC.current += performance.now() - CC
          }
        }), [zC, FC]), !zC) return null;
      const gC = [
        ["Stick", CC("controls:touchCardMove")],
        ["Swipe", CC("controls:touchCardLook")],
        ["Hold", CC("controls:touchCardBreak")],
        ["Jump", CC("controls:touchCardJump")]
      ];
      return (0, pC.jsx)("div", {
        className: yC()("TouchControlsCard", {
          Covered: FC
        }),
        children: gC.map((CC => {
          let [FC, zC] = CC;
          return (0, pC.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, pC.jsxs)("div", {
              className: yC()("TouchCardPicture", FC),
              children: [(0, pC.jsx)("div", {
                className: "TouchCardMark"
              }), (0, pC.jsx)(RC, {})]
            }), (0, pC.jsx)("div", {
              children: zC
            })]
          }, FC)
        }))
      })
    }));
    var bC = zC(2470),
      xC = zC(4927),
      ZC = zC(1245);

    function EC() {
      var CC;
      const FC = null === (CC = document.querySelector(".JoystickZone")) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      return FC && FC.width > 0 ? FC : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }

    function QC() {
      var CC;
      const FC = null === (CC = document.querySelector(".JoystickBase")) || void 0 === CC ? void 0 : CC.getBoundingClientRect(),
        zC = FC && FC.width > 0 ? FC : EC();
      return {
        left: zC.right + 4 * (0, bC.getRemInPx)(),
        top: zC.top + zC.height / 2
      }
    }
    const DC = (0, cC.memo)((function() {
        const {
          t: CC
        } = (0, aC.D)(), FC = (0, SC.o)();
        (0, ZC.o)();
        const [zC, IC] = (0, cC.useState)((() => VC.k.getItem(HC) ? null : "move")), wC = (0, cC.useRef)({
          step: zC,
          covered: FC
        });
        wC.current = {
          step: zC,
          covered: FC
        };
        const gC = null !== zC;
        (0, cC.useEffect)((() => {
          if (gC) return (0, xC.d)()
        }), [gC]), (0, cC.useEffect)((() => {
          if (!gC) return;
          const CC = new Map,
            FC = new Map,
            zC = zC => {
              if (wC.current.covered) return;
              const cC = EC();
              for (const GC of Array.from(zC.changedTouches)) {
                const zC = (gC = cC, yC = GC.clientX, kC = GC.clientY, yC >= gC.left && yC <= gC.right && kC >= gC.top && kC <= gC.bottom);
                FC.set(GC.identifier, {
                  x: GC.clientX,
                  onStick: zC
                }), "break" !== wC.current.step || zC || CC.set(GC.identifier, setTimeout((() => {
                  IC("done")
                }), 700))
              }
              var gC, yC, kC
            },
            cC = CC => {
              for (const zC of Array.from(CC.changedTouches)) {
                const CC = FC.get(zC.identifier);
                void 0 === CC || wC.current.covered || ("move" === wC.current.step && CC.onStick ? IC("look") : "look" === wC.current.step && !CC.onStick && Math.abs(zC.clientX - CC.x) > 30 && IC("break"))
              }
            },
            yC = zC => {
              for (const IC of Array.from(zC.changedTouches)) clearTimeout(CC.get(IC.identifier)), CC.delete(IC.identifier), FC.delete(IC.identifier)
            };
          return document.addEventListener("touchstart", zC, {
            passive: !0
          }), document.addEventListener("touchmove", cC, {
            passive: !0
          }), document.addEventListener("touchend", yC, {
            passive: !0
          }), document.addEventListener("touchcancel", yC, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", zC), document.removeEventListener("touchmove", cC), document.removeEventListener("touchend", yC), document.removeEventListener("touchcancel", yC);
            for (const FC of CC.values()) clearTimeout(FC)
          }
        }), [gC]), (0, cC.useEffect)((() => {
          gC && !FC && VC.k.setItem(HC, !0)
        }), [gC, FC]);
        const [, kC] = (0, cC.useState)(0);
        if ((0, cC.useEffect)((() => {
            if ("move" !== zC) return;
            const CC = setInterval((() => {
              kC((CC => CC + 1))
            }), 500);
            return () => {
              clearInterval(CC)
            }
          }), [zC]), (0, cC.useEffect)((() => {
            if ("done" !== zC) return;
            const CC = setTimeout((() => {
              IC(null)
            }), 2500);
            return () => {
              clearTimeout(CC)
            }
          }), [zC]), null === zC) return null;
        const GC = {
            move: CC("controls:touchCoachMove"),
            look: CC("controls:touchCoachLook"),
            break: CC("controls:touchCoachBreak"),
            done: CC("controls:touchCoachDone")
          } [zC],
          vC = "move" === zC ? QC() : null;
        return (0, pC.jsxs)("div", {
          className: yC()("TouchControlsCoach", `Step-${zC}`, {
            Covered: FC
          }),
          children: ["done" !== zC && (0, pC.jsxs)("div", {
            className: "TouchCoachTarget",
            style: vC ? {
              left: vC.left,
              top: vC.top
            } : void 0,
            children: ["move" !== zC && (0, pC.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, pC.jsx)(RC, {})]
          }), (0, pC.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== zC && (0, pC.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(zC) + 1, "/3"
              ]
            }), GC]
          })]
        })
      })),
      uC = (0, cC.memo)((function() {
        const CC = (0, WC.l)("survivalOnboarding"),
          {
            isTouchScreen: FC
          } = (0, PC.q)(["isTouchScreen"]);
        return CC ? (0, pC.jsxs)(pC.Fragment, {
          children: [FC && "coach" === CC.touch && (0, pC.jsx)(DC, {}), FC && "card" === CC.touch && (0, pC.jsx)(OC, {})]
        }) : null
      }));
    var qC = zC(2925);

    function dC(CC) {
      let {
        goals: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), {
        steps: IC,
        current: wC
      } = FC, cC = IC.filter((CC => CC.done)).length, gC = IC[wC];
      return (0, pC.jsxs)("div", {
        className: yC()("StarterGoalsCard", {
          AllDone: void 0 === gC
        }),
        children: [(0, pC.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, pC.jsx)("span", {
            children: zC("classicGame:starterGoalsTitle")
          }), (0, pC.jsxs)("span", {
            children: [cC, "/", IC.length]
          })]
        }), gC && (0, pC.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, pC.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, pC.jsx)(qC.b, {
              itemName: gC.icon,
              amount: 0
            })
          }), (0, pC.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, pC.jsx)("div", {
              children: zC(gC.textKey)
            }), (0, pC.jsx)("div", {
              className: "StarterGoalsHint",
              children: zC(gC.hintKey)
            })]
          })]
        }, gC.textKey)]
      })
    }
    var hC = zC(5899),
      TC = zC(1918);
    const BC = (0, cC.memo)((function() {
      return (0, hC.d)(), (0, pC.jsx)(XC, {})
    }));
    class XC extends cC.Component {
      constructor(CC) {
        super(CC), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = MC.k.subscribe("TopRightHelper", (CC => {
          this.showQueue.push(CC), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        MC.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(CC, FC) {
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
        let CC, FC, zC, IC, wC, cC = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, CC = "slideIn") : "slideOut" === this.state.currState ? CC = "slideOut" : null === this.currMessage && (cC = !1), this.currMessage) {
          const cC = this.currMessage.color || "rgb(102, 102, 102)";
          FC = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === CC ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, zC = {
            backgroundColor: cC
          }, IC = {
            animation: "2s " + ("slideOut" === CC ? "CloseNotification" : "ExpandNotification")
          }, wC = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === CC ? "textDisappear" : "textAppear")
          }
        }
        return cC ? (0, pC.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...FC
          },
          children: [(0, pC.jsx)("div", {
            className: "LeftSide",
            style: zC,
            children: (0, pC.jsx)(TC.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, pC.jsx)("div", {
            className: "RightSide",
            style: IC,
            children: (0, pC.jsx)("div", {
              className: "HelperText",
              style: wC,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var mC = zC(4841),
      LC = zC(11299),
      lC = zC(3050),
      eC = zC(13952),
      sC = zC(7266),
      jC = zC(169),
      KC = zC(481),
      YC = zC(2932),
      rC = zC(2808);
    const AC = -2;
    var oC = zC(40052),
      CF = zC(1930);
    const FF = (CC, FC) => (null === CC || void 0 === CC ? void 0 : CC.idx) === FC ? CC.amount : null,
      zF = (CC, FC) => {
        let zC = CC,
          IC = !1;
        for (const wC of FC) null !== wC && (IC = !0, zC > 0 && (zC -= wC));
        return {
          displayedAmt: zC,
          shown: !IC || zC > 0
        }
      },
      IF = (CC, FC, zC) => zF(FC, zC.map((FC => FF(FC, CC))));

    function wF(CC, FC) {
      const {
        enchantable: zC,
        salvageable: IC
      } = NC.gameBridge.latest("stationItems");
      return "Enchanting Table" === CC ? !0 === zC[FC] : "Salvaging Table" === CC && !0 === IC[FC]
    }
    const cF = CC => {
      let {
        idx: FC
      } = CC;
      return (0, CF.C)() ? null : (0, pC.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: FC < 9 ? FC + 1 : 0
      })
    };

    function gF(CC) {
      let {
        idx: FC,
        draggedInfo: zC,
        specialItemInfo: IC,
        craftFlyHoldbackInfo: wC,
        ...cC
      } = CC;
      const gC = FC === AC ? IC : null;
      return (0, pC.jsx)(yF, {
        idx: FC,
        draggedHeld: FF(zC, FC),
        specialHeld: FF(IC, FC),
        craftHeld: FF(wC, FC),
        specialName: null === gC || void 0 === gC ? void 0 : gC.name,
        specialAmount: null === gC || void 0 === gC ? void 0 : gC.amount,
        specialAttributes: null === gC || void 0 === gC ? void 0 : gC.attributes,
        ...cC
      })
    }
    const yF = (0, cC.memo)((function(CC) {
      var FC, zC, IC;
      let {
        idx: wC,
        setHovered: cC,
        pointerDown: gC,
        pointerUp: kC,
        draggedHeld: GC,
        specialHeld: vC,
        craftHeld: nC,
        specialName: MC,
        specialAmount: NC,
        specialAttributes: iC,
        defaultIconB64: tC = null,
        variation: JC,
        isSelected: fC = !1,
        hotbarHighlighted: UC = !1,
        hoverDisabled: SC = !1,
        showNumber: PC = !1,
        showNewDot: WC = !1
      } = CC;
      const VC = (0, rC.j)("inventory", (CC => wC === AC ? null : (0, oC.l)(CC, wC)));
      let aC, HC, RC, OC;
      if (wC === AC) void 0 !== MC && (aC = MC, RC = NC, OC = iC);
      else if (VC) {
        var bC;
        aC = VC.name, HC = VC.icon, RC = null !== (bC = VC.amount) && void 0 !== bC ? bC : 0, OC = VC.attributes
      }
      const xC = null === (FC = OC) || void 0 === FC || null === (zC = FC.customAttributes) || void 0 === zC ? void 0 : zC.enchantmentTier,
        ZC = (0, YC.h)(OC),
        {
          displayedAmt: EC,
          shown: QC
        } = zF(RC, [GC, vC, nC]),
        DC = aC && QC,
        uC = void 0 !== JC && wF(JC, aC);
      return (0, pC.jsxs)("div", {
        className: yC()("InvenItem", {
          Highlighted: DC && uC,
          Selected: fC,
          HotbarHighlighted: UC,
          HoverDisabled: SC
        }),
        onPointerEnter: () => {
          null === cC || void 0 === cC || cC(!0)
        },
        onPointerLeave: () => {
          null === cC || void 0 === cC || cC(!1)
        },
        onPointerDown: gC,
        onPointerUp: kC,
        "data-inven-idx": wC,
        children: [DC && (0, pC.jsx)(qC.b, {
          itemName: null !== (IC = HC) && void 0 !== IC ? IC : aC,
          amount: EC,
          enchantmentTier: xC,
          bar: ZC
        }), DC && WC && (0, pC.jsx)("div", {
          className: "InvenItemNewDot"
        }), PC && (0, pC.jsx)(cF, {
          idx: wC
        }), tC && !DC && (0, pC.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${tC})`
          }
        })]
      })
    }));
    var kF = zC(13767),
      GF = zC(43036);

    function vF(CC) {
      var FC, zC, IC, wC;
      let {
        slotIdx: gC
      } = CC;
      const kC = (0, rC.j)("hotbar", (CC => {
          var FC;
          return null !== (FC = CC.items[gC]) && void 0 !== FC ? FC : null
        })),
        nC = (0, rC.j)("hotbar", (CC => CC.ammo)),
        MC = (0, WC.f)("maxAuraLevel"),
        NC = (0, sC.h)(),
        iC = (0, mC.e)(),
        tC = (0, cC.useMemo)((() => {
          if (kC) {
            var CC, FC, zC, IC;
            const yC = kC.displayName,
              GC = [],
              vC = Array.isArray(yC) ? yC : [yC],
              pC = {
                fontStyle: null !== (CC = kC.attributes.customAttributes) && void 0 !== CC && CC.author ? "italic" : "normal"
              };
            for (const CC of vC) CC.str ? GC.push(CC) : GC.push({
              str: CC,
              style: pC
            });
            if (null !== (FC = kC.attributes.customAttributes) && void 0 !== FC && FC.enchantments) {
              GC.push(" ");
              const CC = Object.entries(kC.attributes.customAttributes.enchantments).sort(((CC, FC) => FC[1] - CC[1])),
                FC = kC.attributes.customAttributes.enchantmentData;
              for (const [zC, IC] of CC) {
                var wC, cC;
                const CC = null !== (wC = null === FC || void 0 === FC || null === (cC = FC[zC]) || void 0 === cC ? void 0 : cC.icon) && void 0 !== wC ? wC : `${zC} Enchantment`;
                var gC;
                if (IC < 4)
                  for (let FC = 0; FC < IC; FC++) GC.push({
                    icon: CC,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else GC.push({
                  icon: CC,
                  style: {
                    fontSize: "1.5em"
                  }
                }), GC.push(null !== (gC = (0, jC.E)(IC)) && void 0 !== gC ? gC : IC.toString())
              }
            }
            return {
              displayName: GC,
              enchantmentTier: null !== (zC = null === (IC = kC.attributes.customAttributes) || void 0 === IC ? void 0 : IC.enchantmentTier) && void 0 !== zC ? zC : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === kC || void 0 === kC ? void 0 : kC.name, gC, null === kC || void 0 === kC ? void 0 : kC.instance, null === kC || void 0 === kC ? void 0 : kC.displayName]),
        {
          displayName: JC,
          enchantmentTier: fC
        } = tC,
        [UC, SC] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        var CC;
        if (void 0 !== (null === kC || void 0 === kC || null === (CC = kC.attributes.customAttributes) || void 0 === CC ? void 0 : CC.shotsLeft)) return;
        const FC = setTimeout((() => {
          SC(tC)
        }), 2e3);
        return () => {
          clearTimeout(FC)
        }
      }), [tC]);
      const PC = null === kC || void 0 === kC || null === (FC = kC.attributes.customAttributes) || void 0 === FC ? void 0 : FC.shotsLeft,
        VC = void 0 === PC ? null : (0, pC.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${PC}|${kC.requiresAmmo?`${nC}x${kC.clipSize}`:kC.clipSize}`
        }),
        aC = (0, kF.j)();
      (0, GC.d)(GF.g, iC);
      const HC = kC && null !== (zC = null === (IC = (0, GF.j)()) || void 0 === IC ? void 0 : IC(kC)) && void 0 !== zC ? zC : null;
      return (0, pC.jsx)(pC.Fragment, {
        children: tC === UC || !kC || aC.showing || NC ? null : (0, pC.jsxs)("div", {
          className: yC()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === MC,
            Enchanted: null !== fC
          }),
          style: {
            "--enchantmentColour": null !== (wC = jC.gb[fC]) && void 0 !== wC ? wC : jC.gb.None,
            "--duration": fC ? (0, jC.eb)(fC) + "s" : void 0
          },
          children: [HC, null === HC && fC && (0, pC.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, pC.jsx)(vC.d, {
              text: JC
            }), VC]
          }), null === HC && (0, pC.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, pC.jsx)(vC.d, {
              text: JC
            }), VC]
          })]
        })
      })
    }
    let pF = 0;

    function nF() {
      return pF += 1, pF
    }

    function MF(CC, FC) {
      let zC = 0;
      for (const IC of CC) "ingredient" !== IC.kind && IC.Zg === FC && (zC += IC.amount);
      return zC > 0 ? {
        idx: FC,
        amount: zC
      } : null
    }

    function NF(CC) {
      var FC, zC;
      let {
        anim: IC,
        onComplete: wC
      } = CC;
      const gC = null !== (FC = IC.delayMs) && void 0 !== FC ? FC : 0,
        kC = null !== (zC = IC.durationMs) && void 0 !== zC ? zC : 350,
        [GC, vC] = (0, cC.useState)(IC.from),
        [nC, MC] = (0, cC.useState)(0 === gC),
        [NC, iC] = (0, cC.useState)(!1),
        tC = (0, cC.useRef)(!1);
      return (0, cC.useEffect)((() => {
        let CC, FC;
        const zC = () => {
            tC.current = !0, MC(!0), CC = requestAnimationFrame((() => {
              FC = requestAnimationFrame((() => {
                vC({
                  x: IC.to.x,
                  y: IC.to.y
                }), iC(!0)
              }))
            }))
          },
          cC = tC.current ? 0 : gC;
        let yC;
        cC > 0 ? yC = setTimeout(zC, cC) : zC();
        const GC = setTimeout((() => {
          wC(IC.id)
        }), cC + kC + 50);
        return () => {
          clearTimeout(yC), cancelAnimationFrame(CC), cancelAnimationFrame(FC), clearTimeout(GC)
        }
      }), [IC.id, IC.to.x, IC.to.y, wC, gC, kC]), (0, pC.jsx)("div", {
        className: yC()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === IC.kind,
          Waiting: !nC,
          Arrived: NC
        }),
        style: {
          left: GC.x,
          top: GC.y,
          "--fly-duration": `${kC}ms`
        },
        children: (0, pC.jsx)(qC.b, {
          itemName: IC.itemName,
          amount: IC.amount
        })
      })
    }
    var iF = zC(1426),
      tF = zC(1435),
      JF = zC(467),
      fF = zC(8575),
      UF = zC(8568),
      SF = zC(5257),
      PF = zC(7226),
      WF = zC(8549),
      VF = zC(8516),
      aF = zC(8564);

    function HF(CC, FC, zC) {
      (0, cC.useLayoutEffect)((() => {
        var FC;
        const IC = null === (FC = CC.current) || void 0 === FC ? void 0 : FC.closest(".BottomMiddleElements");
        if (!IC || zC) return;
        const wC = document.querySelector(aF.i),
          cC = document.querySelector(aF.e),
          gC = new ResizeObserver((() => {
            NC(!1)
          }));
        let yC = "";
        const kC = new MutationObserver((CC => {
            const FC = (0, aF.p)(CC[0].target);
            FC !== yC && (yC = FC, NC(!1))
          })),
          GC = new MutationObserver((() => {
            NC(!1)
          })),
          vC = () => {
            gC.disconnect(), kC.disconnect(), GC.disconnect();
            const CC = document.querySelector(aF.g);
            CC && GC.observe(CC, {
              childList: !0
            });
            const FC = document.querySelector(".JoystickZone"),
              zC = null === FC || void 0 === FC ? void 0 : FC.querySelector(".Joystick");
            zC && (yC = (0, aF.p)(zC), kC.observe(zC, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const wC of [FC, document.querySelector(".BottomRightElements"), IC, IC.querySelector(".HotBarGameItemsContainer"), ...(0, WF.F)(IC), ...IC.querySelectorAll(WF.j), ...document.querySelectorAll(aF.m), CC]) wC && gC.observe(wC)
          };
        let pC = null,
          nC = !1;
        const NC = CC => {
            nC ||= CC, pC ??= requestAnimationFrame((() => {
              pC = null, nC && (nC = !1, vC()), (0, VF.c)(document)
            }))
          },
          iC = new MutationObserver((() => {
            NC(!0)
          }));
        iC.observe(IC, {
          childList: !0
        });
        for (const CC of (0, WF.H)(IC)) iC.observe(CC, {
          childList: !0,
          subtree: !0
        });
        iC.observe(wC, {
          childList: !0,
          subtree: !0
        }), iC.observe(cC, {
          childList: !0
        }), (0, VF.c)(document), vC();
        const tC = () => {
            NC(!0)
          },
          JC = [(0, MC.o)(SF.i, tC), (0, MC.o)(PF.c, tC)],
          fC = new MutationObserver((() => {
            NC(!1)
          }));
        return CC.current && fC.observe(CC.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          fC.disconnect(), null !== pC && cancelAnimationFrame(pC), gC.disconnect(), kC.disconnect(), GC.disconnect(), iC.disconnect();
          for (const CC of JC) CC()
        }
      }), [CC, FC, zC])
    }
    var RF = zC(8529),
      OF = zC(1470),
      bF = zC(4870);
    const xF = "--touch-hotbar-moved-keys-reach";

    function ZF(CC, FC, zC) {
      const IC = CC.filter((CC => CC.left < FC.right + WF.d && CC.right > FC.left - WF.d));
      if (0 === IC.length) return 0;
      const wC = Math.min(...IC.map((CC => CC.top)));
      return Math.max(0, Math.ceil(zC - wC))
    }

    function EF(CC) {
      var FC, zC, IC;
      const wC = CC.documentElement,
        cC = wC.classList,
        gC = null === (FC = CC.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === FC ? void 0 : FC.closest(".BottomMiddleElements"),
        yC = CC.querySelector(".EntireInventoryWrapper"),
        kC = null === yC || void 0 === yC ? void 0 : yC.querySelector(".Inventory");
      if (!cC.contains("TouchHotbar") || !cC.contains("TouchHotbarKeysAbove") || !WF.l.some((CC => cC.contains(CC))) || null === gC || void 0 === gC || !gC.classList.contains("TouchInventoryOpen") || !yC || !kC || !1 !== (null === (zC = CC.defaultView) || void 0 === zC || null === (IC = zC.matchMedia) || void 0 === IC ? void 0 : IC.call(zC, OF.f).matches)) return void wC.style.removeProperty(xF);
      const GC = wC.style.getPropertyValue(xF);
      wC.style.setProperty(xF, "0px");
      const vC = kC.getBoundingClientRect();
      if (0 === vC.width) return void("" === GC ? wC.style.removeProperty(xF) : wC.style.setProperty(xF, GC));
      const pC = Array.from(gC.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        nC = pC.filter((CC => CC.hasAttribute("data-pressing"))).map((CC => {
          const FC = CC.style.transform;
          return CC.style.transform = "none", {
            key: CC,
            own: FC
          }
        })),
        MC = pC.map(RF.e).filter((CC => null !== CC));
      for (const {
          key: NC,
          own: iC
        }
        of nC) NC.style.transform = iC;
      wC.style.setProperty(xF, `${ZF(MC,vC,yC.getBoundingClientRect().bottom)}px`)
    }

    function QF(CC, FC) {
      (0, cC.useLayoutEffect)((() => {
        if (!FC || !CC.current) return;
        const zC = new ResizeObserver((() => {
          yC()
        }));
        let IC = null;
        const wC = () => {
          const CC = document.querySelector(".EntireInventoryWrapper .Inventory");
          return CC && CC !== IC && (IC = CC, zC.observe(CC)), null !== CC
        };
        let cC = null,
          gC = 0;
        const yC = () => {
          cC ??= requestAnimationFrame((() => {
            cC = null;
            const CC = wC();
            EF(document), !CC && ++gC < 60 && yC()
          }))
        };
        wC(), EF(document), yC(), zC.observe(CC.current);
        const kC = (0, bF.n)(yC),
          GC = [(0, MC.o)(SF.i, yC), (0, MC.o)(PF.c, yC)];
        return () => {
          zC.disconnect(), kC();
          for (const CC of GC) CC();
          null !== cC && cancelAnimationFrame(cC), document.documentElement.style.removeProperty(xF)
        }
      }), [CC, FC])
    }
    var DF = zC(1648),
      uF = zC(2333),
      qF = zC(40083),
      dF = zC(40065),
      hF = zC(5129);
    const TF = new Set(["inventory", "ironChestPasskeyInput"]);

    function BF() {
      (0, hF.k)();
      const CC = iF.f.topDialog();
      null !== CC && TF.has(CC.menu) && iF.f.closeDialog()
    }

    function XF(CC, FC) {
      return CC && "ironChestPasskeyInput" === FC
    }

    function mF(CC, FC, zC) {
      return CC && !FC && !zC
    }
    var LF = zC(7404),
      lF = zC(3073);
    const eF = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      sF = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });

    function jF(CC) {
      return sF.flatMap((FC => {
        if ("draggedInfo" !== FC && "specialItemInfo" !== FC) return [CC[FC]];
        const zC = CC[FC];
        return [zC, ...eF.map((CC => null === zC || void 0 === zC ? void 0 : zC[CC]))]
      }))
    }
    let KF = null;

    function YF() {
      var CC, FC;
      return null !== (CC = null === (FC = KF) || void 0 === FC ? void 0 : FC.state) && void 0 !== CC ? CC : null
    }

    function rF(CC) {
      const FC = jF(CC),
        zC = null === KF || (IC = KF.key, wC = FC, !IC.every(((CC, FC) => Object.is(CC, wC[FC]))));
      var IC, wC;
      KF = {
        state: CC,
        key: FC
      }, zC && MC.k.sp("inventoryDraggedItemUpdated", CC)
    }

    function AF() {
      KF = null
    }
    const oF = (0, cC.memo)((function() {
        const [CC, FC] = (0, cC.useState)(0), zC = (0, WC.l)("useFullInventory"), IC = (0, WC.f)("highlightedHotbarSlots"), {
          isTouchScreen: wC,
          deathScreenShown: gC
        } = (0, PC.q)(["isTouchScreen", "deathScreenShown"]), kC = (0, iF.m)(), vC = null !== kC && "inventory" !== kC, nC = (0, lF.b)(), MC = mF(gC, nC, (0, LF.o)()), iC = (0, UF.n)(), tC = wC && "above" === iC;
        (0, fF.e)(wC, iC, zC);
        const [JC, fC] = (0, LC.c)("changedHotbarUsingNumkeys", !0), UC = (0, rC.j)("hotbar", (CC => CC.selectedSlot)), SC = null !== UC && void 0 !== UC ? UC : CC, VC = (0, sC.l)(), aC = (0, mC.e)(), HC = (0, cC.useRef)(YF()), RC = (0, GC.g)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, GC.d)("inventoryDraggedItemUpdated", (CC => {
          HC.current = CC, aC()
        })), (0, cC.useEffect)((() => {
          const CC = YF();
          CC !== HC.current && (HC.current = CC, aC())
        }), [aC]), (0, rC.e)("hotbarScrolled", (CC => {
          null === UC && bC(CC)
        })), (0, rC.e)("hotbarSlotRequested", (CC => {
          OC(CC), fC(!1)
        })), (0, rC.e)("numberKeyPressed", (() => {
          fC(!1)
        })), (0, rC.e)("hotbarDropRequested", (CC => {
          if (VC) return;
          const FC = NC.gameBridge.latest("hotbar").items[SC];
          if (FC) {
            var zC;
            const IC = CC && null !== (zC = FC.amount) && void 0 !== zC ? zC : 1;
            NC.gameBridge.send("removeInventoryItem", {
              slot: SC,
              amount: IC,
              drop: !0
            })
          }
        }));
        const OC = CC => {
            NC.gameBridge.send("selectHotbarSlot", CC), FC(CC)
          },
          bC = CC => {
            VC || OC((SC + CC + JF.m) % JF.m)
          };
        let xC, ZC = null,
          EC = null,
          QC = CC => CC => {},
          DC = CC => FC => {
            VC || OC(CC)
          },
          uC = CC => CC => {},
          qC = [];
        if (nC) {
          var dC;
          const CC = HC.current;
          if (null === CC || void 0 === CC || !CC.setHovered) return (0, pC.jsx)("div", {
            className: yC()("HotBarContainer", {
              Touch: wC,
              KeysAbove: tC
            }),
            children: (0, pC.jsx)("div", {
              className: "HotBar"
            })
          });
          ZC = CC.draggedInfo, EC = CC.specialItemInfo, QC = CC.setHovered, DC = CC.pointerDown, uC = CC.pointerUp, xC = CC.variation, qC = null !== (dC = CC.craftFlyAnims) && void 0 !== dC ? dC : []
        }
        return (0, pC.jsxs)("div", {
          className: yC()("HotBarContainer", {
            Touch: wC,
            PopupOpen: wC && vC,
            KeysAbove: tC
          }),
          children: [(0, pC.jsxs)("div", {
            className: yC()("HotBar", {
              HoverDisabled: RC
            }),
            children: [wC && (0, pC.jsx)(Cz, {
              useFullInventory: zC,
              inventoryOpen: nC,
              bagHidden: MC
            }), !wC && (0, pC.jsxs)(pC.Fragment, {
              children: [(0, pC.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, pC.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, pC.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((CC, FC) => (0, pC.jsx)(gF, {
                idx: FC,
                draggedInfo: ZC,
                specialItemInfo: EC,
                craftFlyHoldbackInfo: MF(qC, FC),
                setHovered: QC(FC),
                pointerDown: DC(FC),
                pointerUp: uC(FC),
                variation: xC,
                isSelected: FC === SC,
                hotbarHighlighted: !0 === (null === IC || void 0 === IC ? void 0 : IC.includes(FC)),
                hoverDisabled: RC,
                showNumber: JC && !wC
              }, FC)))
            }), !wC && (0, pC.jsxs)(pC.Fragment, {
              children: [(0, pC.jsx)("div", {
                className: "HotBarFiller"
              }), (0, pC.jsxs)("div", {
                className: yC()("HotBarBagStack", {
                  NoBag: !zC
                }),
                children: [(0, pC.jsx)(Fz, {
                  holdingItem: null !== ZC
                }), (0, pC.jsx)("div", {
                  className: yC()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !zC || MC
                  }),
                  onPointerDown: wz,
                  children: (0, pC.jsx)(cz, {})
                })]
              })]
            })]
          }), (0, pC.jsx)(vF, {
            slotIdx: SC
          })]
        })
      })),
      Cz = (0, cC.memo)((function(CC) {
        let {
          useFullInventory: FC,
          inventoryOpen: zC,
          bagHidden: IC
        } = CC;
        const wC = (0, WC.f)("maxAuraLevel"),
          gC = (0, cC.useRef)(null),
          kC = (0, sC.k)(),
          GC = (0, eC.b)() && !kC;
        return (0, fF.g)(gC, GC, zC), HF(gC, GC, zC), QF(gC, zC), (0, pC.jsxs)("div", {
          ref: gC,
          className: yC()("TouchInventoryKeys", {
            NoAuraBar: 0 === wC,
            InventoryOpen: zC
          }),
          children: [(0, pC.jsx)(Fz, {
            touchKey: !0
          }), (0, pC.jsx)("div", {
            className: yC()("TouchInventoryKey BagKey", {
              Hidden: !FC,
              HiddenByDeathScreen: IC
            }),
            ...DF.h,
            children: (0, pC.jsx)(cz, {
              touchKey: !0
            })
          })]
        })
      })),
      Fz = (0, cC.memo)((function(CC) {
        var FC, zC;
        let {
          touchKey: IC = !1,
          holdingItem: wC = !1
        } = CC;
        const cC = (0, eC.b)(),
          gC = (0, sC.k)(),
          kC = (0, qF.e)(),
          GC = IC && null !== (FC = null === kC || void 0 === kC ? void 0 : kC.opens) && void 0 !== FC ? FC : null;
        return (0, pC.jsx)("div", {
          className: IC ? yC()("TouchInventoryKey ShopKey", {
            Hidden: !cC || gC,
            ShopKeyGlow: null !== GC
          }) : yC()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !cC
          }),
          ...IC ? DF.h : {},
          children: (0, pC.jsx)(lC.e, {
            icon: (0, jC.Rb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: wC ? "off" : "on",
            onClick: () => {
              wC || (null !== GC ? MC.k.sp(dF.h, GC) : cC && iF.f.openPage(KC.v.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (zC = null === kC || void 0 === kC ? void 0 : kC.goldDot) && void 0 !== zC ? zC : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function zz(CC) {
      let {
        player: FC
      } = CC;
      return FC.some((CC => null !== CC && jC.Ac.includes(CC.name)))
    }

    function Iz(CC) {
      CC.creative || VC.k.getItem("LogInInventoryRedDotTutorialComplete") || (zz(CC) ? (MC.k.sp("RedDotOpenInventoryIcon", !0), MC.k.sp("TouchTutorialOpenInventoryIcon", !0)) : (MC.k.sp("RedDotOpenInventoryIcon", !1), MC.k.sp("TouchTutorialOpenInventoryIcon", !1)))
    }

    function wz() {
      (0, uF.r)(), iF.f.toggleDialog("inventory")
    }
    const cz = (0, cC.memo)((function(CC) {
      let {
        touchKey: FC = !1
      } = CC;
      return (0, cC.useEffect)((() => {
        (0, sC.d)() || Iz(NC.gameBridge.latest("inventory"))
      }), []), (0, rC.e)("inventory", (CC => {
        (0, sC.d)() || Iz(CC)
      })), (0, GC.d)("appManagerUpdated|menuStack", (CC => {
        "inventory" === (0, tF.t)(CC) && !(0, sC.d)() && zz(NC.gameBridge.latest("inventory")) && (VC.k.setItem("LogInInventoryRedDotTutorialComplete", !0), MC.k.sp("RedDotOpenInventoryIcon", !1), MC.k.sp("TouchTutorialOpenInventoryIcon", !1))
      })), FC ? (0, pC.jsx)(lC.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          iF.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, pC.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: wz,
        children: (0, pC.jsx)(lC.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: CC => {
            wz(), CC.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var gz = zC(6641),
      yz = zC(1943);
    const kz = (0, yz.j)((CC => CC.PadSneakChip));

    function Gz(CC) {
      const [FC, zC, IC] = pz(CC), wC = 0 === zC ? 0 : Math.min(.6, zC + .03), cC = IC > .5 ? -1 : 1, gC = vz(IC + .09 * cC);
      return {
        panel: CC,
        slot: nz(FC, wC, gC),
        slotSelected: nz(FC, wC, vz(gC + .2 * cC)),
        slotUnavailable: nz(FC, wC, vz(IC + -.1 * cC))
      }
    }

    function vz(CC) {
      return Math.min(1, Math.max(0, CC))
    }

    function pz(CC) {
      const FC = parseInt(CC.substring(1), 16),
        zC = (FC >> 16) / 255,
        IC = (FC >> 8 & 255) / 255,
        wC = (255 & FC) / 255,
        cC = Math.max(zC, IC, wC),
        gC = Math.min(zC, IC, wC),
        yC = (cC + gC) / 2,
        kC = cC - gC;
      if (0 === kC) return [0, 0, yC];
      let GC;
      return GC = cC === zC ? (IC - wC) / kC % 6 : cC === IC ? (wC - zC) / kC + 2 : (zC - IC) / kC + 4, [(60 * GC + 360) % 360, kC / (1 - Math.abs(2 * yC - 1)), yC]
    }

    function nz(CC, FC, zC) {
      const IC = (1 - Math.abs(2 * zC - 1)) * FC,
        wC = IC * (1 - Math.abs(CC / 60 % 2 - 1)),
        cC = zC - IC / 2;
      let gC;
      return gC = CC < 60 ? [IC, wC, 0] : CC < 120 ? [wC, IC, 0] : CC < 180 ? [0, IC, wC] : CC < 240 ? [0, wC, IC] : CC < 300 ? [wC, 0, IC] : [IC, 0, wC], "#" + gC.map((CC => Mz(CC + cC))).join("")
    }

    function Mz(CC) {
      return Math.round(255 * CC).toString(16).padStart(2, "0")
    }

    function Nz() {
      const CC = (0, WC.l)("inventoryColourOverride");
      (0, cC.useEffect)((() => {
        if (!CC) return;
        const {
          panel: FC,
          slot: zC,
          slotSelected: IC,
          slotUnavailable: wC
        } = Gz(CC), cC = document.documentElement.style;
        return cC.setProperty("--InventoryPanelColour", FC), cC.setProperty("--InventorySlotColour", zC), cC.setProperty("--InventorySlotSelectedColour", IC), cC.setProperty("--InventorySlotUnavailableColour", wC), () => {
          cC.removeProperty("--InventoryPanelColour"), cC.removeProperty("--InventorySlotColour"), cC.removeProperty("--InventorySlotSelectedColour"), cC.removeProperty("--InventorySlotUnavailableColour")
        }
      }), [CC])
    }
    var iz = zC(5107),
      tz = zC(39986),
      Jz = zC(39988);

    function fz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
        zC = null,
        IC = -1 / 0,
        wC = null;
      const cC = () => {
        wC = null;
        const cC = (0, tz.f)((0, Jz.b)());
        cC !== zC && (zC = cC, IC = FC(), CC(cC))
      };
      cC();
      const gC = (0, Jz.g)((() => {
        null === wC && (wC = setTimeout(cC, Math.max(0, IC + 500 - FC())))
      }));
      return () => {
        gC(), null !== wC && (clearTimeout(wC), wC = null)
      }
    }
    var Uz = zC(43045),
      Sz = zC.n(Uz),
      Pz = zC(7833),
      Wz = zC(119),
      Vz = zC(862),
      az = zC(2229),
      Hz = zC(2354),
      Rz = zC(2731),
      Oz = zC(3060),
      bz = zC(1670),
      xz = zC(3944),
      Zz = zC(43051),
      Ez = zC(4851),
      Qz = zC(2020);

    function Dz(CC, FC) {
      for (let zC = 0; zC < CC.length; zC++)
        if (CC[zC].identifier === FC) return CC[zC];
      return null
    }

    function uz(CC, FC) {
      return null !== Dz(CC, FC)
    }
    var qz = zC(7758),
      dz = zC(1663);
    const hz = ["touchstart", "touchend", "touchcancel"];
    const Tz = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = CC => {
          this.touchesDown = CC.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const CC of hz) window.addEventListener(CC, this.countTouches, {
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
          x: CC,
          y: FC,
          viewportTop: zC,
          viewportLeft: IC
        } = this.saved, wC = window.visualViewport;
        if (window.scrollX === CC && window.scrollY === FC && wC.offsetTop === zC && wC.offsetLeft === IC || window.scrollTo(CC, FC), this.settled) {
          this.saved = null, this.settled = !1;
          for (const CC of hz) window.removeEventListener(CC, this.countTouches, {
            capture: !0
          })
        }
      }
    };

    function Bz(CC, FC) {
      (0, cC.useLayoutEffect)((() => {
        if (!FC) return;
        qz.d.hold(), Tz.keyboardUp();
        const zC = CC.current.closest(".InGameHeaderAndChat"),
          IC = (0, dz.c)((CC => {
            let {
              top: FC,
              height: IC
            } = CC;
            zC.style.setProperty("--keyboard-top", `${FC+IC}px`)
          }));
        return () => {
          IC(), zC.style.removeProperty("--keyboard-top"), qz.d.release(), Tz.keyboardDown()
        }
      }), [CC, FC])
    }
    qz.d.onRelease((() => {
      Tz.keyboardSettled()
    }));
    var Xz = zC(13865),
      mz = zC(13861);

    function Lz() {
      const {
        t: CC
      } = (0, aC.D)(), [FC, zC] = (0, cC.useState)(!1), [IC, wC] = (0, cC.useState)(0), [gC, kC] = (0, cC.useState)(null), GC = (0, cC.useRef)(null), vC = (0, cC.useRef)(null), nC = (0, Xz.k)(), MC = (0, Xz.j)();
      (0, cC.useEffect)((() => {
        if (!FC) return;
        const CC = CC => {
          var FC;
          CC.target instanceof Node && null !== (FC = GC.current) && void 0 !== FC && FC.contains(CC.target) || zC(!1)
        };
        return document.addEventListener("pointerdown", CC, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", CC, {
            capture: !0
          })
        }
      }), [FC]), (0, cC.useEffect)((() => {
        const CC = IC - performance.now();
        if (!FC || CC <= 0) return;
        const zC = setTimeout((() => {
          wC(0)
        }), CC);
        return () => {
          clearTimeout(zC)
        }
      }), [FC, IC]), (0, cC.useLayoutEffect)((() => {
        var CC;
        const zC = vC.current,
          IC = GC.current;
        if (!FC || !zC || !IC) return void kC(null);
        const wC = () => {
          const CC = IC.getBoundingClientRect(),
            FC = window.innerWidth - 8 - CC.left;
          zC.style.maxWidth = `${FC>=256?FC:window.innerWidth-16}px`;
          const wC = Math.max(8, Math.min(CC.left, window.innerWidth - 8 - zC.offsetWidth));
          kC({
            above: CC.bottom + zC.offsetHeight + 8 > window.innerHeight && CC.top > window.innerHeight - CC.bottom,
            shiftPx: wC - CC.left
          })
        };
        wC();
        const cC = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(wC);
        null === cC || void 0 === cC || cC.observe(null !== (CC = IC.closest(".Chat")) && void 0 !== CC ? CC : IC);
        const gC = (0, ZC.s)(wC);
        return () => {
          null === cC || void 0 === cC || cC.disconnect(), gC()
        }
      }), [FC]);
      const NC = IC > performance.now();
      return (0, pC.jsxs)("div", {
        ref: GC,
        className: "QuickChat",
        children: [(0, pC.jsx)("button", {
          type: "button",
          className: yC()("QuickChatIconWrapper SmallTextLight", {
            Open: FC
          }),
          "aria-label": CC("touchKeys:quickChat"),
          "aria-expanded": FC,
          ...(0, Qz.d)((() => {
            zC(!FC), wC(mz.k.nextClaimMs())
          }), "pointerup"),
          children: (0, pC.jsx)(TC.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), FC && (0, pC.jsx)("div", {
          ref: vC,
          className: yC()("QuickChatMenu", {
            Above: null === gC || void 0 === gC ? void 0 : gC.above
          }),
          style: {
            left: (null === gC || void 0 === gC ? void 0 : gC.shiftPx) || void 0
          },
          role: "menu",
          children: nC.map(((CC, FC) => (0, pC.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: yC()("QuickChatPhrase SmallTextLight", {
              Waiting: NC
            }),
            "data-replay-mask-text": void 0 !== MC[mz.g[FC]] || void 0,
            "aria-disabled": NC,
            ...(0, Qz.d)((() => {
              var FC;
              mz.k.claim(performance.now()) ? (zC(!1), null === (FC = (0, Hz.e)()) || void 0 === FC || FC.sendLine(CC)) : wC(mz.k.nextClaimMs())
            }), "pointerup"),
            children: (0, pC.jsx)("span", {
              className: "QuickChatPhraseText",
              children: CC
            })
          }, mz.g[FC])))
        })]
      })
    }
    var lz = zC(3988),
      ez = zC(3562),
      sz = zC(5089),
      jz = zC(40235),
      Kz = zC(4848);
    const Yz = "data-at-scroll-origin";
    class rz {
      constructor(CC, FC) {
        this.list = CC, this.held = FC, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.KU = CC => {
          let FC = !1;
          for (const {
              target: zC,
              contentRect: IC
            }
            of CC) zC === this.list ? (FC ||= 0 === this.width, this.width = IC.width) : (FC ||= IC.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = IC.width);
          FC && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, CC.toggleAttribute(Yz, !0)
      }
      scroll() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(CC, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: CC
        } = this.list;
        this.atNewest = CC > -1, this.list.toggleAttribute(Yz, 0 === CC)
      }
      slide(CC, FC) {
        this.held() || (CC && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !FC : this.atNewest || (this.sliding = !0, this.slidingOn = FC, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(CC) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(CC, !0)
      }
    }
    var Az = zC(40222);
    const oz = zC(43078),
      CI = ["enter", "t", "/"];

    function FI(CC) {
      if ((0, bC.isTypingInInput)()) return !0;
      const FC = document.activeElement;
      return (FC instanceof HTMLButtonElement || "button" === (null === FC || void 0 === FC ? void 0 : FC.getAttribute("role"))) && ["Enter", " "].includes(CC.key)
    }

    function zI() {
      var CC, FC;
      (0, Oz.e)();
      const zC = null !== (CC = null === (FC = (0, yz.g)()) || void 0 === FC ? void 0 : FC.getBoundButton("keyboardChannel")) && void 0 !== CC ? CC : null;
      return zC ? (0, pC.jsx)(Rz.d, {
        className: "ChatInputChannelGlyph",
        glyph: zC
      }) : null
    }

    function II() {
      const {
        t: CC
      } = (0, aC.D)(), {
        isTouchScreen: FC,
        isChatFoldedByPostMatch: zC,
        isUiHiddenByPostMatch: IC,
        isUiHiddenByCamera: wC
      } = (0, PC.q)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), gC = (0, Az.c)("experimentalNewHud"), kC = gC && FC && !IC && !zC, nC = (0, lF.b)(), MC = FC && nC, iC = (0, CF.C)(), [JC, fC] = (0, cC.useState)(!1), UC = (0, cC.useRef)(JC), SC = (0, cC.useRef)(JC), WC = CC => {
        SC.current = CC, fC(CC)
      }, VC = (0, cC.useRef)(null), HC = (0, Kz.c)(VC), {
        messages: RC,
        reportedPlayers: OC,
        channel: bC
      } = (0, xz.l)(), xC = (0, cC.useRef)(0), ZC = (0, cC.useRef)(""), EC = (0, cC.useRef)(null);
      var QC;
      QC = EC, (0, cC.useEffect)((() => {
        if (!(0, Wz.isIOS)()) return;
        const CC = QC.current;
        let FC = null;
        const zC = zC => {
            const IC = zC.changedTouches[0];
            FC = "none" === getComputedStyle(CC).pointerEvents ? {
              id: IC.identifier,
              y: IC.clientY
            } : null
          },
          IC = zC => {
            const IC = FC,
              wC = IC && Dz(zC.changedTouches, IC.id);
            wC && (zC.preventDefault(), CC.scrollBy({
              top: IC.y - wC.clientY,
              behavior: "instant"
            }), IC.y = wC.clientY)
          };
        return CC.addEventListener("touchstart", zC, {
          passive: !0
        }), CC.addEventListener("touchmove", IC, {
          passive: !1
        }), () => {
          CC.removeEventListener("touchstart", zC), CC.removeEventListener("touchmove", IC)
        }
      }), [QC]);
      const [DC, uC] = (0, cC.useState)(!1), [qC, dC] = (0, cC.useState)(!1), hC = (0, cC.useRef)(DC), BC = (0, cC.useRef)(null), XC = (0, cC.useRef)(!1), mC = (0, cC.useRef)(null), LC = (0, cC.useRef)(null), lC = (0, cC.useRef)(null), eC = (0, cC.useRef)(null), sC = (0, cC.useRef)(oC);
      sC.current = oC;
      const KC = (0, tC.k)();

      function YC() {
        WC(!0), eC.current.style.display = "flex", (0, Wz.isIOS)() && lC.current.focus()
      }

      function rC() {
        UC.current = !1, WC(!1), lC.current.blur()
      }

      function AC(CC) {
        hC.current = CC, uC(CC)
      }

      function oC() {
        const CC = lC.current.value;
        lC.current.value = "", FF(CC)
      }

      function FF(CC) {
        (0, xz.i)(CC), (0, lz.f)(), xC.current = 0, AC(!1)
      }

      function zF(CC, FC) {
        0 === xC.current && (ZC.current = lC.current.value);
        const zC = (0, xz.h)(xC.current + CC, FC);
        xC.current = zC.stepsBack, lC.current.value = 0 === zC.stepsBack ? ZC.current : zC.text, setTimeout((() => {
          lC.current && lC.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function IF() {
        var CC;
        let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (CC = mC.current) || void 0 === CC || CC.scroll(FC)
      }
      return (0, Pz.b)(!0, JC, "ChatComponent", !0), (0, jz.b)("ChatOpen", JC), (0, cC.useEffect)((() => ((0, lz.p)(JC), () => {
        (0, lz.p)(!1)
      })), [JC]), (0, ez.p)(), (0, GC.d)("appManagerUpdated|menuStack", (() => {
        (0, az.t)() && WC(!1)
      })), (0, cC.useEffect)((() => {
        lC.current.addEventListener("blur", (CC => {
          if (null === lC.current) return;
          Array.from(document.querySelectorAll(":hover")).some((CC => CC.classList.contains("ChatInputChannel") || CC.classList.contains("ChatMsgSelectWrapper"))) || ((0, Wz.isMobile)() && UC.current && "" !== lC.current.value && sC.current(), WC(!1))
        }));
        const CC = CC => {
          VC.current.contains(CC.target) || (0, Hz.i)(CC.target) || WC(!1)
        };
        document.addEventListener("touchstart", CC, {
          capture: !0
        });
        const FC = CC => {
          (0, Ez.n)(CC.target) && (UC.current = !1, WC(!1))
        };
        document.addEventListener("mousedown", FC, {
          capture: !0
        });
        const zC = () => {
            clearTimeout(BC.current), AC(!0)
          },
          IC = () => {
            clearTimeout(BC.current), BC.current = setTimeout((() => {
              AC(!1), IF()
            }), 4e3)
          },
          wC = CC => {
            CC.preventDefault()
          },
          cC = () => {
            (0, Wz.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", wC, {
              capture: !0,
              passive: !1
            }) : document.removeEventListener("wheel", wC, {
              capture: !0
            })), document.pointerLockElement ? (SC.current && WC(!1), dC(!0), XC.current = !1, hC.current && AC(!1), IF()) : dC(!1)
          },
          gC = new rz(EC.current, (() => hC.current));
        mC.current = gC, EC.current.addEventListener("scroll", gC.onScroll, {
          passive: !0
        }), EC.current.addEventListener("scrollend", gC.onScrollEnd, {
          passive: !0
        }), EC.current.addEventListener("pointermove", (CC => {
          "touch" === CC.pointerType || XC.current || document.pointerLockElement || (XC.current = !0, clearTimeout(BC.current))
        })), EC.current.addEventListener("pointerleave", (CC => {
          "touch" !== CC.pointerType && (XC.current = !1, hC.current && IC())
        })), EC.current.addEventListener("pointerdown", (CC => {
          "touch" === CC.pointerType || document.pointerLockElement || (XC.current = !0, zC())
        })), EC.current.addEventListener("wheel", (CC => {
          document.pointerLockElement || CC.deltaY >= 0 && Math.abs(EC.current.scrollTop) < 1 || (zC(), XC.current || (BC.current = setTimeout((() => {
            AC(!1)
          }), 4e3)))
        }), {
          passive: !0
        }), EC.current.addEventListener("touchstart", zC), EC.current.addEventListener("touchend", IC), EC.current.addEventListener("touchcancel", IC), document.addEventListener("pointerlockchange", cC);
        const yC = CC => {
          if (KC.shown && (UC.current || !FI(CC)) && !(0, sz.j)(iF.f.stack()) && !NC.gameBridge.latest("connectedGame").replay)
            if (UC.current || !(0, az.t)()) {
              if (UC.current) {
                if ((0, bz.g)(CC)) return void CC.stopPropagation();
                if ("ArrowUp" === CC.code || "ArrowDown" === CC.code) return zF("ArrowUp" === CC.code ? 1 : -1, !1), void CC.stopPropagation();
                if ("Tab" === CC.code) return xz.b.selectNextChannel(), CC.stopPropagation(), void CC.preventDefault();
                if (CC.ctrlKey && wI.includes(oz[CC.keyCode])) return CC.preventDefault(), void CC.stopPropagation()
              }
              if ([...CI, "esc"].includes(Sz()(CC)))
                if ("esc" !== Sz()(CC)) {
                  if (!UC.current || "/" !== Sz()(CC)) {
                    if ("t" === Sz()(CC)) {
                      if (UC.current) return void CC.stopPropagation();
                      CC.preventDefault()
                    }
                    UC.current && "" !== lC.current.value && sC.current(), CC.repeat || (UC.current || "/" === Sz()(CC) && (lC.current.value = "/", CC.preventDefault()), WC(!UC.current))
                  }
                } else UC.current && (WC(!1), CC.stopPropagation());
              else UC.current && CC.stopPropagation()
            } else CI.includes(Sz()(CC)) && !(0, az.C)() && (CC.preventDefault(), CC.stopPropagation(), (0, az.f)(CC))
        };
        document.addEventListener("keydown", yC, {
          capture: !0
        });
        const kC = EC.current;
        let GC = !1;
        const vC = new ResizeObserver((() => {
            GC && (GC = !1, IF(!0))
          })),
          pC = () => {
            GC = !0, vC.unobserve(kC), vC.observe(kC)
          };
        LC.current = pC;
        const nC = new ResizeObserver(gC.KU);
        nC.observe(kC), nC.observe(VC.current.parentElement);
        const MC = new MutationObserver(pC);
        return MC.observe(kC, {
          childList: !0,
          subtree: !0
        }), () => {
          document.removeEventListener("keydown", yC, {
            capture: !0
          }), document.removeEventListener("touchstart", CC, {
            capture: !0
          }), document.removeEventListener("mousedown", FC, {
            capture: !0
          }), document.removeEventListener("pointerlockchange", cC), document.removeEventListener("wheel", wC, {
            capture: !0
          }), LC.current = null, gC.dispose(), mC.current = null, MC.disconnect(), vC.disconnect(), nC.disconnect(), clearTimeout(BC.current)
        }
      }), []), (0, Hz.m)(lC, {
        open: () => {
          WC(!0)
        },
        close: () => {
          rC()
        },
        submit: () => {
          "" !== lC.current.value && oC(), rC()
        },
        stepHistory: () => {
          zF(1, !0)
        },
        sendLine: CC => {
          FF(CC), rC()
        },
        selectNextChannel: () => {
          xz.b.selectNextChannel()
        }
      }), (0, cC.useEffect)((() => ((0, lz.t)(YC), () => {
        (0, lz.t)(null)
      })), []), (0, cC.useEffect)((() => {
        var CC;
        (UC.current = JC, lC.current) && (JC ? (xC.current = 0, lC.current.focus()) : (lC.current.blur(), null === (CC = LC.current) || void 0 === CC || CC.call(LC)))
      }), [JC]), Bz(VC, JC && FC), (0, pC.jsx)(pC.Fragment, {
        children: (0, pC.jsxs)("div", {
          ref: VC,
          className: yC()("Chat", {
            Chatting: JC,
            OverTouchInventory: MC && !JC,
            ClosedOverPostMatch: IC && !JC,
            MinTouchText: gC && FC
          }),
          "data-camera-keeper": JC && (wC || HC) ? "" : void 0,
          children: [(0, pC.jsx)("div", {
            ref: EC,
            className: yC()("ChatMessages", {
              HideScrollbar: !DC && !JC,
              NoScrolling: !(0, Wz.isMobile)() && qC,
              LinesLimited: gC && FC && !JC
            }),
            children: (0, pC.jsx)(Zz.c, {
              messages: RC,
              reportedPlayers: OC,
              linesLimited: gC && FC
            })
          }), (FC || zC) && !kC && !JC && !MC && (0, pC.jsxs)("div", {
            className: "ChatIcons",
            children: [(0, pC.jsx)("button", {
              type: "button",
              className: "ChatIconWrapper SmallTextLight",
              "aria-label": CC("general:chat"),
              ...(0, Qz.d)(YC, "pointerup"),
              children: (0, pC.jsx)(TC.d, {
                name: "comment-dots",
                className: "ChatIcon"
              })
            }), FC && !gC && (0, pC.jsx)(Lz, {})]
          }), (0, pC.jsxs)("div", {
            ref: eC,
            className: "ChatInputWrapper",
            style: {
              display: "" + (JC ? "flex" : "none")
            },
            children: [bC && (0, pC.jsx)("button", {
              type: "button",
              className: "ChatInputChannel",
              style: {
                backgroundColor: bC.elementBgColor
              },
              onClick: CC => {
                xz.b.selectNextChannel(), lC.current.focus()
              },
              children: (0, pC.jsx)("span", {
                className: "SmallTextBold",
                children: (0, pC.jsx)(vC.d, {
                  text: bC.elementContent
                })
              })
            }), bC && iC && (0, pC.jsx)(zI, {}), (0, pC.jsx)("input", {
              className: "ChatInput",
              maxLength: jC.Bc,
              ref: lC,
              spellCheck: "false",
              autoComplete: "off",
              autoCorrect: "off",
              "aria-label": CC("general:chat"),
              placeholder: bC ? `${bC.channelName} Chat${"touchOnly"===(0,Vz.d)()||iC?"":" [Tab]"}` : ""
            })]
          })]
        })
      })
    }
    const wI = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var cI = zC(5071),
      gI = zC(5074),
      yI = zC(43086),
      kI = zC(8506);
    const GI = "AtFloatingSpot",
      vI = "--floating-stick-size";

    function pI(CC, FC, zC) {
      (0, cC.useLayoutEffect)((() => {
        const IC = CC.current;
        if (IC.classList.toggle(GI, "floating" === FC && "" === IC.style.display), "floating" !== FC) return;
        const wC = document.documentElement.style;
        return wC.setProperty(vI, 2 * zC + "px"), () => {
          wC.removeProperty(vI)
        }
      }), [CC, FC, zC])
    }

    function nI(CC, FC, zC, IC) {
      CC.style.display = "";
      const wC = CC.offsetWidth,
        cC = CC.offsetHeight,
        gC = Math.min(Math.max((FC.left + FC.right) / 2 - wC / 2, 8), window.innerWidth - 8 - wC);
      let yC = FC.top - zC - cC;
      const kC = [...IC].sort(((CC, FC) => FC.top - CC.top));
      for (const GC of kC) gC < GC.right && gC + wC > GC.left && yC < GC.bottom && yC + cC > GC.top && (yC = GC.top - 8 - cC);
      return yC < 8 ? (CC.style.display = "none", null) : (CC.style.transform = `translate(${gC-FC.left}px, ${yC-FC.top}px)`, {
        left: gC,
        top: yC,
        right: gC + wC,
        bottom: yC + cC
      })
    }

    function MI(CC) {
      const FC = [];
      for (const zC of document.querySelectorAll(CC)) {
        const CC = zC.getBoundingClientRect();
        CC.width > 0 && "visible" === getComputedStyle(zC).visibility && FC.push(CC)
      }
      return FC
    }

    function NI(CC, FC) {
      return CC.clientX >= FC.left - 8 && CC.clientX <= FC.right + 8 && CC.clientY >= FC.top - 8 && CC.clientY <= FC.bottom + 8
    }
    var iI = zC(14011);
    const tI = 1e3;
    class JI {
      constructor(CC) {
        this.deps = CC, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(CC) {
        CC && "armed" === this.phase ? this.setPhase("ready") : CC || "ready" !== this.phase || this.setPhase("armed")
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
      hold(CC, FC) {
        this.suspended || (this.offered ? FC || this.setPhase("idle") : CC && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), tI)) : CC || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(CC) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const FC = this.phase;
        this.phase = CC, this.deps.onPhase(CC, FC)
      }
    }
    const fI = 25 * Math.PI / 180,
      UI = 45 * Math.PI / 180;
    class SI extends JI {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(CC, FC, zC) {
        this.speed = zC;
        const IC = Math.hypot(CC, FC),
          wC = IC > 0 ? Math.acos(Math.min(1, -FC / IC)) : Math.PI;
        this.hold(IC >= .8 && wC <= fI, IC >= .5 && wC <= UI)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var PI = zC(5176);

    function WI(CC) {
      return CC.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const VI = (0, cC.forwardRef)((function(CC, FC) {
      let {
        className: zC
      } = CC;
      const IC = "round" === (0, PI.Kb)().hudShape;
      return (0, pC.jsx)("svg", {
        className: zC,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, pC.jsx)("rect", {
          ref: FC,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: IC ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var aI = zC(1694);

    function HI(CC, FC) {
      const zC = (0, cC.useRef)(FC);
      zC.current = FC;
      const IC = (0, cC.useRef)(CC);
      IC.current = CC, (0, cC.useEffect)((() => {
        if (!CC) return;
        const FC = CC => {
            zC.current(CC)
          },
          IC = () => {
            "hidden" === document.visibilityState && FC({
              cause: "hidden"
            })
          },
          wC = () => {
            FC({
              cause: "blur"
            })
          };
        let cC = window.innerWidth;
        const gC = () => {
            const CC = window.innerWidth !== cC;
            cC = window.innerWidth, FC({
              cause: "resize",
              widthChanged: CC
            })
          },
          yC = (0, aI.q)((CC => {
            let {
              keepsMovement: zC
            } = CC;
            FC({
              cause: "unlock",
              keepsMovement: zC
            })
          }));
        return document.addEventListener("visibilitychange", IC), window.addEventListener("blur", wC), window.addEventListener("resize", gC), () => {
          yC(), document.removeEventListener("visibilitychange", IC), window.removeEventListener("blur", wC), window.removeEventListener("resize", gC)
        }
      }), [CC]), (0, rC.e)("localPlayerAliveSet", (() => {
        IC.current && zC.current({
          cause: "aliveSet"
        })
      }))
    }

    function RI(CC, FC) {
      const zC = (0, cC.useRef)(null),
        IC = (0, cC.useRef)(FC);
      return IC.current = FC, (0, cC.useEffect)((() => {
        if (!CC) return;
        const {
          create: FC,
          elementRef: wC,
          ringRef: cC,
          classPrefix: gC
        } = IC.current, yC = {
          charging: `${gC}Charging`,
          armed: `${gC}Armed`,
          ready: `${gC}Ready`,
          locked: `${gC}Locked`
        };
        let kC = null;
        const GC = FC({
          onPhase: (CC, FC) => {
            const zC = wC.current;
            if (null !== zC) {
              for (const [FC, IC] of Object.entries(yC)) zC.classList.toggle(IC, FC === CC);
              if ("charging" === CC) kC = WI(cC.current);
              else if ("idle" === CC) {
                var gC;
                null === (gC = kC) || void 0 === gC || gC.cancel(), kC = null
              }
              var GC, vC;
              if ("armed" === CC && "charging" === FC && IC.current.onArmed(), "ready" === CC && iI.h.play("lockReady"), "locked" === CC) iI.h.play("lockLocked"), null === (GC = (vC = IC.current).onLocked) || void 0 === GC || GC.call(vC);
              "locked" === FC && IC.current.onUnlocked()
            }
          }
        });
        return zC.current = GC, () => {
          GC.cancel(), zC.current = null
        }
      }), [CC]), HI(CC, (CC => {
        const FC = zC.current;
        if (null === FC) return;
        const {
          keptBehindMovementPanels: wC,
          resizeEnds: cC
        } = IC.current;
        "unlock" === CC.cause && CC.keepsMovement && wC || "resize" === CC.cause && !(cC && CC.widthChanged) ? FC.suspendArming() : FC.suspend()
      })), zC
    }

    function OI(CC, FC, zC, IC, wC) {
      const gC = (0, cC.useRef)(null),
        yC = () => {
          clearInterval(gC.current), gC.current = null
        },
        kC = RI(CC, {
          create: CC => new SI(CC),
          elementRef: FC,
          ringRef: zC,
          classPrefix: "Autorun",
          keptBehindMovementPanels: !0,
          resizeEnds: !0,
          onArmed: wC,
          onLocked: () => {
            gC.current = setInterval((() => {
              NC.gameBridge.lookup("dropAhead", null) && (iI.h.play("autorunLedgeStop"), kC.current.cancel())
            }), 100)
          },
          onUnlocked: () => {
            yC(), IC()
          }
        });
      return (0, cC.useEffect)((() => yC), []), kC
    }
    const bI = "data-joystick-tap";

    function xI(CC) {
      var FC, zC;
      const IC = null === (FC = (zC = CC).closest) || void 0 === FC ? void 0 : FC.call(zC, `[${bI}]`);
      return IC instanceof HTMLElement ? IC : null
    }
    class ZI {
      constructor() {
        this.tap = null
      }
      get landed() {
        const CC = this.tap;
        return CC && {
          identifier: CC.id,
          clientX: CC.x,
          clientY: CC.y
        }
      }
      land(CC, FC) {
        null === this.tap && (this.tap = {
          key: CC,
          id: FC.identifier,
          x: FC.clientX,
          y: FC.clientY
        }, (0, DF.k)(CC, !0))
      }
      slidFrom(CC) {
        const FC = this.tap,
          zC = FC ? CC.find((CC => CC.identifier === FC.id)) : void 0;
        if (!zC || Math.hypot(zC.clientX - FC.x, zC.clientY - FC.y) <= 12) return null;
        const IC = this.landed;
        return this.end(!1), IC
      }
      end(CC) {
        const FC = this.tap;
        FC && (this.tap = null, (0, DF.k)(FC.key, !1), CC && FC.key.click())
      }
    }
    var EI = zC(5255);

    function QI(CC, FC, zC) {
      const IC = zC.map((zC => ({
          left: Math.max(0, zC.left),
          top: Math.max(0, zC.top),
          right: Math.min(CC, zC.right),
          bottom: Math.min(FC, zC.bottom)
        }))).filter((CC => CC.right > CC.left && CC.bottom > CC.top)),
        wC = [...new Set([0, FC, ...IC.flatMap((CC => [CC.top, CC.bottom]))])].sort(((CC, FC) => CC - FC)),
        cC = [];
      for (let gC = 0; gC < wC.length - 1; gC++) {
        const FC = wC[gC],
          zC = wC[gC + 1],
          yC = IC.filter((CC => CC.top <= FC && CC.bottom >= zC)).map((CC => [CC.left, CC.right])).sort(((CC, FC) => CC[0] - FC[0]));
        let kC = 0;
        for (const [CC, IC] of yC) CC > kC && cC.push({
          left: kC,
          top: FC,
          right: CC,
          bottom: zC
        }), kC = Math.max(kC, IC);
        kC < CC && cC.push({
          left: kC,
          top: FC,
          right: CC,
          bottom: zC
        })
      }
      return cC
    }

    function DI(CC, FC, zC) {
      const IC = QI(CC, FC, zC);
      if (0 === IC.length) return 'path("M0 0Z")';
      if (1 === IC.length && 0 === IC[0].left && 0 === IC[0].top && IC[0].right === CC && IC[0].bottom === FC) return "";
      const wC = CC => Math.round(10 * CC) / 10;
      return `path("${IC.map((CC=>`M${wC(CC.left)} ${wC(CC.top)}H${wC(CC.right)}V${wC(CC.bottom)}H${wC(CC.left)}Z`)).join("")}")`
    }

    function uI(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const wC = [],
        cC = 2 * zC / IC;
      for (let gC = 0; gC < IC; gC++) {
        const IC = FC - zC + gC * cC,
          yC = IC + cC,
          kC = Math.min(Math.max(FC, IC), yC) - FC,
          GC = Math.sqrt(Math.max(0, zC * zC - kC * kC));
        wC.push({
          left: CC - GC,
          top: IC,
          right: CC + GC,
          bottom: yC
        })
      }
      return wC
    }

    function qI(CC) {
      const FC = CC.right - CC.left,
        zC = CC.bottom - CC.top,
        IC = Math.min(FC, zC) / 2,
        wC = (CC.left + CC.right) / 2,
        cC = (CC.top + CC.bottom) / 2;
      return FC >= zC ? [{
        left: CC.left + IC,
        top: CC.top,
        right: CC.right - IC,
        bottom: CC.bottom
      }, ...uI(CC.left + IC, cC, IC), ...uI(CC.right - IC, cC, IC)] : [{
        left: CC.left,
        top: CC.top + IC,
        right: CC.right,
        bottom: CC.bottom - IC
      }, ...uI(wC, CC.top + IC, IC), ...uI(wC, CC.bottom - IC, IC)]
    }
    var dI = zC(8522);

    function hI(CC, FC) {
      const zC = FC.map((FC => ({
        left: FC.left - CC.left,
        top: FC.top - CC.top,
        right: FC.right - CC.left,
        bottom: FC.bottom - CC.top
      })));
      return DI(Math.ceil(CC.width), Math.ceil(CC.height), zC)
    }

    function TI(CC) {
      const FC = CC.getBoundingClientRect(),
        zC = {
          left: FC.left,
          top: FC.top,
          right: FC.right,
          bottom: FC.bottom
        },
        IC = (0, yI.i)(CC);
      if (IC.whole) return [zC];
      const wC = qI(zC),
        cC = IC.keyBox;
      if (cC) {
        const CC = (zC.left + zC.right) / 2,
          FC = (zC.top + zC.bottom) / 2;
        wC.push({
          left: CC - cC.width / 2,
          top: FC - cC.height / 2,
          right: CC + cC.width / 2,
          bottom: FC + cC.height / 2
        })
      }
      return wC
    }

    function BI(CC) {
      const FC = CC.getBoundingClientRect();
      return 0 === FC.width && 0 === FC.height || "visible" !== getComputedStyle(CC).visibility ? [] : [(0, dI.n)(FC, 44)]
    }

    function XI(CC, FC) {
      (0, cC.useEffect)((() => {
        const zC = CC.current;
        if (!FC || !zC) return;
        const IC = () => {
          const CC = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            FC = CC.find((CC => CC.classList.contains("TouchInteractHit")));
          FC !== wC && (wC && cC.unobserve(wC), wC = FC, FC && cC.observe(FC));
          const IC = Array.from(document.querySelectorAll(SF.e)),
            gC = [...CC.flatMap((CC => TI(CC))), ...IC.flatMap(BI)],
            yC = hI(zC.getBoundingClientRect(), gC);
          zC.style.clipPath !== yC && (zC.style.clipPath = yC)
        };
        let wC;
        const cC = new ResizeObserver((() => {
          IC()
        }));
        IC(), cC.observe(zC);
        const gC = zC.closest(".InGameUi"),
          yC = new MutationObserver(IC);
        gC && yC.observe(gC, {
          attributes: !0,
          attributeFilter: ["class", Ez.j]
        });
        const kC = [(0, MC.o)(PF.c, IC), (0, MC.o)(SF.t, IC), (0, MC.o)(SF.i, IC)];
        return () => {
          cC.disconnect(), yC.disconnect();
          for (const CC of kC) CC();
          zC.style.clipPath = ""
        }
      }), [CC, FC])
    }
    var mI = zC(7742);

    function LI(CC) {
      let {
        onMove: FC,
        mode: zC,
        speedCurve: IC,
        autorun: wC = !1,
        keys: gC
      } = CC;
      const yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null),
        GC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        nC = (0, cC.useRef)(null),
        NC = (0, cC.useRef)(null),
        iC = (0, cC.useRef)(null),
        tC = (0, cC.useRef)(new ZI).current,
        JC = (0, cC.useRef)(null),
        fC = (0, cC.useRef)(null),
        UC = (0, cC.useRef)(null),
        SC = (0, cC.useRef)(!1),
        WC = (0, cC.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: VC
        } = (0, aC.D)(),
        HC = (0, mI.q)(zC),
        RC = (0, PC.q)(["notchSize"]).notchSize,
        OC = RC.left,
        bC = (0, cC.useRef)(16),
        xC = (0, EI.g)(),
        [ZC, EC, QC] = "pinned" === zC ? (0, PI.o)("joystick") : (0, PI.J)(xC.hudElements, "joystick"),
        DC = "pinned" === zC ? null : xC.hudSafe,
        uC = Math.max(mI.o, mI.p * QC);
      XI(kC, "pinned" !== zC);
      const qC = OI(wC, GC, JC, (() => {
        sC(), eC()
      }), (() => {
        dC(), null === UC.current && qC.current.suspend()
      }));

      function dC() {
        const CC = GC.current.getBoundingClientRect();
        UC.current = nI(fC.current, CC, 80, MI(`.TouchInventoryKey, .TouchSprintKey, ${SF.e}`)), SC.current = null !== UC.current && NI(WC.current, UC.current)
      }

      function hC() {
        const {
          innerWidth: CC,
          innerHeight: FC
        } = window, zC = (0, SF.F)(DC, CC, FC, (0, SF.O)(RC, CC, FC), bC.current);
        return {
          left: zC[3],
          bottom: zC[2]
        }
      }

      function BC() {
        const {
          innerWidth: CC,
          innerHeight: FC
        } = window, zC = hC(), IC = OC * CC / 100 + zC.left, wC = yC.current.offsetHeight || FC, cC = ((0, OF.i)(CC, FC) ? mI.g : mI.e) + zC.bottom;
        return {
          x: Math.min(CC - uC, Math.max(uC, IC + mI.k + ZC * CC)),
          y: Math.min(wC - uC, Math.max(uC, wC - cC + EC * wC))
        }
      }

      function XC(CC) {
        GC.current.style.transform = `translate(${CC.x-uC}px, ${CC.y-uC}px)`
      }

      function mC(CC) {
        const FC = GC.current;
        FC.classList.add("Resting"), FC.classList.remove("AutorunHome"), FC.classList.toggle("Returning", CC), FC.style.display = "fixed_hidden" === zC ? "none" : "block", XC(BC())
      }

      function LC() {
        var CC;
        if (null !== (CC = qC.current) && void 0 !== CC && CC.locked) {
          const CC = GC.current;
          CC.classList.remove("Resting", "Returning"), CC.classList.add("AutorunHome"), CC.style.display = "block", XC(BC())
        } else mC(!1)
      }
      const lC = (0, cC.useRef)({
        rehomeFixed: LC,
        release: jC
      });

      function eC() {
        HC ? mC("fixed_shown" === zC) : "floating" === zC && (GC.current.style.display = "none"), FC({
          x: 0,
          y: 0
        })
      }

      function sC() {
        NC.current = null, iC.current = null, nC.current = null, GC.current.classList.remove("Held"), vC.current.style.transform = "translate(-50%, -50%)"
      }

      function jC(CC) {
        sC();
        const zC = qC.current;
        CC && null !== zC && void 0 !== zC && zC.lift() ? FC({
          x: 0,
          y: -zC.lockedSpeed
        }) : (null === zC || void 0 === zC || zC.cancel(), eC())
      }

      function KC(CC) {
        var FC;
        if (NC.current = CC.identifier, iC.current = {
            identifier: CC.identifier,
            clientX: CC.clientX,
            clientY: CC.clientY
          }, null === (FC = qC.current) || void 0 === FC || FC.startTouch(), GC.current.classList.add("Held"), GC.current.classList.remove(GI), "pinned" === zC) {
          const CC = GC.current.getBoundingClientRect();
          nC.current = {
            x: CC.left + CC.width / 2,
            y: CC.top + CC.height / 2
          }
        } else {
          nC.current = {
            x: CC.clientX,
            y: CC.clientY
          }, GC.current.classList.remove("Resting", "Returning", "AutorunHome"), GC.current.style.display = "block";
          const FC = yC.current.getBoundingClientRect();
          XC({
            x: CC.clientX - FC.left,
            y: CC.clientY - FC.top
          }), wC && (WC.current = {
            clientX: CC.clientX,
            clientY: CC.clientY
          }, dC())
        }
      }

      function YC(CC) {
        const zC = tC.slidFrom(Array.from(CC.touches));
        zC && null === NC.current && KC(zC);
        const wC = Array.from(CC.touches).find((CC => CC.identifier === NC.current));
        if (null === nC.current || null === NC.current || (0, JF.C)(wC)) return;
        const cC = qC.current,
          gC = wC.clientX - nC.current.x,
          yC = wC.clientY - nC.current.y,
          kC = Math.hypot(gC, yC),
          GC = kC > 0 ? Math.min(1, uC / kC) : 0,
          pC = gC * GC,
          MC = yC * GC,
          iC = Math.hypot(pC, MC) / uC,
          JC = IC && iC > 0 ? IC(iC) / iC : 1;
        vC.current.style.transform = `translate(calc(-50% + ${pC}px), calc(-50% + ${MC}px))`;
        const fC = pC / uC,
          PC = MC / uC;
        if (FC({
            x: fC * JC,
            y: PC * JC
          }), null !== cC && null !== UC.current) {
          cC.move(fC, PC, iC * JC), WC.current = {
            clientX: wC.clientX,
            clientY: wC.clientY
          };
          const CC = SC.current;
          SC.current = NI(wC, UC.current), SC.current !== CC && cC.target(SC.current)
        }
      }
      return lC.current = {
        rehomeFixed: LC,
        release: jC
      }, (0, cC.useLayoutEffect)((() => {
        if (!HC) return;
        const CC = () => {
          bC.current = (0, SF.V)(document)
        };
        CC(), null === NC.current && lC.current.rehomeFixed();
        const FC = () => {
            CC(), null === NC.current && lC.current.rehomeFixed()
          },
          zC = new ResizeObserver(FC);
        zC.observe(yC.current);
        const IC = (0, MC.o)(SF.i, FC),
          wC = GC.current;
        return () => {
          zC.disconnect(), IC(), wC.classList.remove("Resting", "Returning", "AutorunHome"), null === NC.current && (wC.style.display = "", wC.style.transform = "")
        }
      }), [HC, zC, RC, ZC, EC, uC, DC]), pI(GC, zC, uC), (0, cC.useEffect)((() => {
        const CC = (CC, FC) => {
            if (null === FC) return null;
            const zC = Dz(CC.changedTouches, FC.identifier),
              IC = "touchstart" === CC.type && null !== zC && (zC.clientX !== FC.clientX || zC.clientY !== FC.clientY);
            return uz(CC.touches, FC.identifier) && !IC ? null : {
              lifted: "touchend" === CC.type && null !== zC
            }
          },
          FC = FC => {
            const zC = CC(FC, iC.current);
            zC && lC.current.release(zC.lifted);
            const IC = CC(FC, tC.landed);
            IC && tC.end(IC.lifted)
          },
          zC = () => {
            null !== NC.current && lC.current.release(!1), tC.end(!1)
          },
          IC = () => {
            "hidden" === document.visibilityState && zC()
          };
        document.addEventListener("touchstart", FC, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchmove", FC, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchend", FC, {
          capture: !0,
          passive: !0
        }), document.addEventListener("touchcancel", FC, {
          capture: !0,
          passive: !0
        }), window.addEventListener("blur", zC), document.addEventListener("visibilitychange", IC);
        const wC = (0, aI.q)((CC => {
          let {
            keepsMovement: FC
          } = CC;
          FC || zC()
        }));
        return () => {
          wC(), document.removeEventListener("touchstart", FC, {
            capture: !0
          }), document.removeEventListener("touchmove", FC, {
            capture: !0
          }), document.removeEventListener("touchend", FC, {
            capture: !0
          }), document.removeEventListener("touchcancel", FC, {
            capture: !0
          }), window.removeEventListener("blur", zC), document.removeEventListener("visibilitychange", IC)
        }
      }), []), (0, cC.useEffect)((() => {
        const CC = yC.current,
          FC = CC => {
            CC.preventDefault()
          };
        return CC.addEventListener("touchstart", FC, {
          passive: !1
        }), () => {
          CC.removeEventListener("touchstart", FC)
        }
      }), []), (0, pC.jsxs)("div", {
        ref: yC,
        className: "JoystickZone",
        style: HC && (ZC > 0 || QC > 1 || hC().left > 0) ? {
          width: `max(35vw, calc(${OC+100*ZC}vw + ${hC().left+mI.k+uC+24}px))`
        } : void 0,
        onTouchStart: function(CC) {
          const FC = Array.from(CC.changedTouches).filter((CC => {
            var FC;
            return null === (FC = yC.current) || void 0 === FC ? void 0 : FC.contains(CC.target)
          }));
          for (const IC of FC) {
            const CC = xI(IC.target);
            CC && tC.land(CC, IC)
          }
          const zC = FC.find((CC => null === xI(CC.target)));
          zC && null === NC.current && (KC(zC), YC(CC))
        },
        onTouchMove: YC,
        children: [(0, pC.jsx)("div", {
          ref: kC,
          className: "JoystickTouchLayer"
        }), (0, pC.jsxs)("div", {
          ref: GC,
          className: "Joystick",
          style: {
            width: 2 * uC + "px",
            height: 2 * uC + "px",
            transform: "pinned" === zC ? "translate(4vw, calc(50vh - 50%))" : void 0
          },
          children: [(0, pC.jsx)("div", {
            className: "JoystickBase",
            style: {
              width: 2 * uC + "px",
              height: 2 * uC + "px"
            }
          }), wC && (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsx)("svg", {
              className: "AutorunRing",
              viewBox: "0 0 100 100",
              children: (0, pC.jsx)("circle", {
                ref: JC,
                cx: "50",
                cy: "50",
                r: "48",
                pathLength: 1
              })
            }), (0, pC.jsxs)("div", {
              ref: fC,
              className: "AutorunTarget",
              children: [(0, pC.jsx)(TC.d, {
                name: "lock"
              }), VC("settingsMenu:autoRun")]
            })]
          }), (0, pC.jsx)("div", {
            ref: vC,
            className: "JoystickKnob",
            style: {
              width: `${uC}px`,
              height: `${uC}px`
            }
          })]
        }), gC]
      })
    }
    const lI = .35,
      eI = .22;

    function sI(CC) {
      if (CC < .1) return 0;
      if (CC < lI) {
        const FC = (CC - .1) / (lI - .1);
        return .06 + .16 * FC * FC
      }
      return CC < .85 ? eI + .78 * (CC - lI) / .5 : 1
    }
    var jI = zC(43088);
    class KI extends JI {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(CC, FC) {
        this.start = {
          x: CC,
          y: FC
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(CC, FC, zC) {
        const IC = Math.hypot(CC - this.start.x, FC - this.start.y) <= 12;
        this.moved ||= !IC;
        const wC = null !== zC && FC < this.start.y - 12 && NI({
          clientX: CC,
          clientY: FC
        }, zC);
        this.hold(!this.moved, IC || wC)
      }
    }
    var YI = zC(43093);

    function rI(CC, FC) {
      return null === FC ? null : Dz(CC.nativeEvent.changedTouches, FC.id)
    }

    function AI(CC) {
      let {
        lockable: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), IC = (0, cC.useRef)(!1);
      (0, jI.r)(cI.x.Jump, IC);
      const wC = (0, cC.useRef)(null),
        gC = (0, cC.useRef)(null),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null),
        GC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        nC = (0, cC.useRef)(!1),
        MC = (CC, FC) => {
          IC.current = CC, (0, gI.u)(cI.x.Jump, CC, FC)
        },
        NC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          IC.current && (wC.current && (0, DF.k)(wC.current, !1), MC(!1, CC))
        },
        iC = RI(FC, {
          create: CC => new KI(CC),
          elementRef: wC,
          ringRef: gC,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const CC = wC.current.getBoundingClientRect(),
              FC = yC.current.parentElement,
              zC = FC.getBoundingClientRect(),
              IC = {
                left: zC.left + FC.clientLeft,
                top: zC.top + FC.clientTop,
                right: zC.right - FC.clientLeft,
                bottom: zC.bottom - FC.clientTop
              };
            if (GC.current = nI(yC.current, IC, 16, MI(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${SF.e}`)), null === GC.current) return void iC.current.suspend();
            const cC = GC.current;
            vC.current = {
              left: Math.min(CC.left, cC.left),
              top: cC.top,
              right: Math.max(CC.right, cC.right),
              bottom: CC.bottom
            }, nC.current = null !== kC.current && NI({
              clientX: kC.current.x,
              clientY: kC.current.y
            }, cC)
          },
          onUnlocked: () => {
            null === kC.current && NC()
          }
        }),
        tC = CC => {
          var FC;
          kC.current = null, null === (FC = iC.current) || void 0 === FC || FC.cancel(), NC(CC)
        },
        JC = (0, YI.c)((() => {
          tC()
        })),
        fC = CC => {
          const FC = kC.current;
          var zC;
          return null === FC ? null !== (zC = iC.current) && void 0 !== zC && zC.locked ? null : "lifted" : rI(CC, FC) ? "lifted" : uz(CC.nativeEvent.touches, FC.id) ? null : "dropped"
        };
      return (0, pC.jsxs)(jI.b, {
        ref: wC,
        slot: jI.f.Jump,
        className: "JumpKey",
        onTouchStart: CC => {
          JC.onTouchStart(CC), (0, DF.k)(CC.currentTarget, !0), null === kC.current || uz(CC.nativeEvent.touches, kC.current.id) || tC();
          const FC = CC.changedTouches[0];
          var zC;
          null === kC.current && FC && (kC.current = {
            id: FC.identifier,
            x: FC.clientX,
            y: FC.clientY
          }, null === (zC = iC.current) || void 0 === zC || zC.press(FC.clientX, FC.clientY));
          IC.current || MC(!0, CC.nativeEvent)
        },
        onTouchMove: CC => {
          const FC = kC.current,
            zC = rI(CC, FC);
          if (!zC) return;
          const IC = iC.current;
          if (null === IC || void 0 === IC || IC.move(zC.clientX, zC.clientY, vC.current), null !== IC && void 0 !== IC && IC.offered) {
            const CC = NI(zC, GC.current);
            CC !== nC.current && (nC.current = CC, IC.target(CC))
          }
          FC.x = zC.clientX, FC.y = zC.clientY
        },
        onTouchEnd: CC => {
          var FC;
          JC.onTouchEnd(CC);
          const zC = fC(CC);
          null !== zC && ("dropped" !== zC ? (kC.current = null, null !== (FC = iC.current) && void 0 !== FC && FC.lift() ? (0, DF.k)(CC.currentTarget, !1) : NC(CC.nativeEvent)) : tC(CC.nativeEvent))
        },
        onTouchCancel: CC => {
          JC.onTouchCancel(CC), null !== fC(CC) && tC(CC.nativeEvent)
        },
        children: [(0, pC.jsx)(TC.d, {
          name: "arrow-up-from-line"
        }), FC && (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, pC.jsx)(TC.d, {
              name: "lock"
            })
          }), (0, pC.jsx)(VI, {
            ref: gC,
            className: "JumpLockRing"
          }), (0, pC.jsxs)("div", {
            ref: yC,
            className: "JumpLockTarget",
            children: [(0, pC.jsx)(TC.d, {
              name: "lock"
            }), zC("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var oI = zC(2329);

    function Cw(CC) {
      let {
        hidden: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), IC = (0, WC.l)("useInventory"), wC = (0, cC.useRef)(null), gC = (0, cC.useRef)(null), yC = (0, cC.useRef)(null), kC = () => {
        var CC;
        const FC = yC.current;
        null !== FC && (yC.current = null, clearTimeout(FC.timer), FC.ring.cancel(), FC.stopWatching(), null === (CC = wC.current) || void 0 === CC || CC.classList.remove("DropKeyCharging"))
      }, GC = () => {
        kC(), wC.current && (0, DF.k)(wC.current, !1)
      }, vC = CC => {
        null !== yC.current && yC.current.pointerId !== CC.pointerId || GC()
      };
      (0, rC.e)("hotbarSlotRequested", kC), (0, rC.e)("hotbarScrolled", kC);
      const nC = !1 !== IC;
      HI(nC, GC), (0, cC.useEffect)((() => {
        !FC && nC || GC()
      }), [FC, nC]), (0, cC.useEffect)((() => kC), []);
      const MC = (0, YI.c)(GC, {
        pressesOnPointerDown: !0
      });
      return nC ? (0, pC.jsxs)(jI.b, {
        ref: wC,
        slot: jI.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": zC("touchKeys:drop"),
        ...MC,
        onPointerDown: CC => {
          (0, DF.k)(CC.currentTarget, !0), "touch" !== CC.pointerType && (0, oI.b)(CC.currentTarget, CC.pointerId), kC();
          const FC = CC.nativeEvent;
          if (!(0, gI.i)(cI.x.Drop, FC)) return;
          CC.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: zC
          } = FC, IC = CC => {
            CC.pointerId !== zC && GC()
          };
          window.addEventListener("pointerdown", IC, {
            capture: !0
          });
          let wC = () => {};
          if (null === NC.gameBridge.untilState("hotbar")) {
            const CC = NC.gameBridge.latest("hotbar").selectedSlot;
            wC = NC.gameBridge.subscribe("hotbar", (FC => {
              FC.selectedSlot !== CC && GC()
            }))
          }
          const {
            isTrusted: cC
          } = FC;
          yC.current = {
            pointerId: zC,
            ring: WI(gC.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", IC, {
                capture: !0
              }), wC()
            },
            timer: setTimeout((() => {
              kC(), (0, gI.i)(cI.x.DropStack, {
                isTrusted: cC,
                timeStamp: performance.now()
              }) && iI.h.play("lockLocked")
            }), tI)
          }
        },
        onPointerUp: vC,
        onPointerCancel: vC,
        onPointerMove: CC => {
          null !== yC.current && (yC.current.pointerId !== CC.pointerId || NI(CC, CC.currentTarget.getBoundingClientRect()) || GC())
        },
        children: [(0, pC.jsx)(TC.d, {
          name: "hand-holding-box"
        }), (0, pC.jsx)(VI, {
          ref: gC,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Fw = zC(14005);

    function zw(CC) {
      let {
        atHome: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), IC = (0, Fw.i)((0, WC.l)("runningSpeed"), (0, WC.l)("walkingSpeed")), wC = (0, PI.w)((0, EI.g)().hudElements, "sprint"), gC = (0, GC.g)(Fw.b, (0, Fw.f)()), kC = (0, lF.b)(), vC = IC && !kC, nC = (0, cC.useRef)(null), [MC, NC] = Iw(nC);
      return (0, cC.useEffect)((() => {
        IC && !wC || (0, Fw.g)(!0)
      }), [IC, wC]), (0, cC.useEffect)((() => () => {
        (0, Fw.g)(!0)
      }), []), vC || MC ? (0, pC.jsx)("div", {
        ref: nC,
        className: vC ? yC()("TouchSprintHit", {
          AtHome: FC
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": gC,
        "aria-label": zC("touchKeys:sprint"),
        [bI]: "",
        style: vC ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: NC,
        onClick: () => {
          vC && (0, Fw.g)(!(0, Fw.f)())
        },
        children: (0, pC.jsx)("div", {
          className: vC ? yC()("TouchKey TouchSprintKey", {
            Lit: gC
          }) : void 0,
          children: (0, pC.jsx)(TC.d, {
            name: gC ? "person-running" : "person-walking"
          })
        })
      }) : null
    }

    function Iw(CC) {
      const [FC, zC] = (0, cC.useState)(!1);
      return (0, cC.useEffect)((() => {
        if (!FC) return;
        const IC = FC => {
            Array.from(FC.touches).some((FC => {
              var zC;
              return null === (zC = CC.current) || void 0 === zC ? void 0 : zC.contains(FC.target)
            })) || zC(!1)
          },
          wC = ["touchstart", "touchmove", "touchend", "touchcancel"];
        for (const CC of wC) document.addEventListener(CC, IC, {
          capture: !0,
          passive: !0
        });
        return () => {
          for (const CC of wC) document.removeEventListener(CC, IC, {
            capture: !0
          })
        }
      }), [FC, CC]), [FC, () => {
        zC(!0)
      }]
    }
    const ww = new WeakMap;
    class gw {
      constructor(CC) {
        this.zones = CC, this.followed = new Map, this.onStart = CC => {
          if (this.releaseMissing(CC.touches), CC.target instanceof HTMLCanvasElement)
            for (let zC = 0; zC < CC.changedTouches.length; zC++) {
              var FC;
              const {
                identifier: IC,
                clientX: wC,
                clientY: cC
              } = CC.changedTouches[zC];
              this.release(IC);
              const gC = this.zones.hitZone(wC, cC);
              if (!gC) continue;
              const {
                key: yC
              } = gC;
              null === (FC = ww.get(yC)) || void 0 === FC || FC.cancel();
              const kC = {
                hit: gC.element,
                key: yC,
                x: gC.x,
                y: gC.y,
                reach: .6 * gC.radius
              };
              this.followed.set(IC, kC), (0, DF.k)(gC.element, !0), yw(kC, wC, cC)
            }
        }, this.onMove = CC => {
          this.releaseMissing(CC.touches);
          for (let FC = 0; FC < CC.changedTouches.length; FC++) {
            const {
              identifier: zC,
              clientX: IC,
              clientY: wC
            } = CC.changedTouches[FC], cC = this.followed.get(zC);
            cC && yw(cC, IC, wC)
          }
        }, this.onEnd = CC => {
          for (let FC = 0; FC < CC.changedTouches.length; FC++) this.release(CC.changedTouches[FC].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const CC = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, CC), document.addEventListener("touchmove", this.onMove, CC), document.addEventListener("touchend", this.onEnd, CC), document.addEventListener("touchcancel", this.onEnd, CC), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(CC) {
        for (const FC of [...this.followed.keys()]) uz(CC, FC) || this.release(FC)
      }
      releaseAll() {
        for (const CC of [...this.followed.keys()]) this.release(CC)
      }
      release(CC) {
        const FC = this.followed.get(CC);
        if (!FC) return;
        this.followed.delete(CC);
        for (const wC of this.followed.values())
          if (wC.key === FC.key) return;
        (0, DF.k)(FC.hit, !1);
        const {
          key: zC
        } = FC, IC = zC.style.translate;
        zC.style.translate = "", IC && ww.set(zC, zC.animate({
          translate: [IC, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function yw(CC, FC, zC) {
      let {
        key: IC,
        x: wC,
        y: cC,
        reach: gC
      } = CC;
      const yC = FC - wC,
        kC = zC - cC,
        GC = Math.min(1, gC / (Math.hypot(yC, kC) || 1));
      IC.style.translate = `${yC*GC}px ${kC*GC}px`
    }
    var kw = zC(1874);
    const Gw = "threeFingerHintShown",
      vw = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let pw = 0,
      nw = !1;

    function Mw(CC, FC) {
      var zC;
      const IC = (0, Wz.getOperatingSystem)();
      pw < 5 && (pw++, (0, wC.reportAnalyticsClick)({
        id: "touch.os_cancel",
        value: null === FC ? `${IC}:${CC}` : `${IC}:${CC}:${FC}`
      })), null === FC && (nw || !0 === VC.k.getItem(Gw) || (nw = !0, VC.k.setItem(Gw, !0), kw.NotificationProvider.showAlertPopup({
        title: "touchHint:threeFingerTitle",
        subtitle: null !== (zC = vw[IC]) && void 0 !== zC ? zC : "touchHint:threeFingerOther",
        confirmText: "general:ok",
        disablePressBackgroundToClose: !0,
        unlockPointerKey: "threeFingerHint"
      })))
    }

    function Nw() {
      const CC = new Set;
      let FC = -1 / 0,
        zC = -1 / 0,
        IC = null,
        wC = 0;
      const cC = () => {
          CC.clear()
        },
        gC = cC => {
          if (cC.touches.length > 0) return;
          for (let FC = 0; FC < cC.changedTouches.length; FC++) CC.add(cC.changedTouches[FC].identifier);
          const gC = CC.size;
          if (gC < 3 || !(0, aI.y)()) return;
          if (wC = gC, null !== IC) return;
          const yC = performance.now(),
            kC = FC >= yC - 200;
          IC = setTimeout((() => {
            if (IC = null, !(0, aI.y)()) return;
            const CC = zC >= yC - 200 || document.hidden;
            Mw(wC, CC ? "hide" : kC ? "blur" : null)
          }), 500)
        },
        yC = () => {
          zC = performance.now()
        },
        kC = () => {
          FC = performance.now()
        },
        GC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", cC, GC), document.addEventListener("touchcancel", gC, GC), document.addEventListener("visibilitychange", yC), window.addEventListener("blur", kC), window.addEventListener("resize", yC), window.addEventListener("orientationchange", yC), () => {
        document.removeEventListener("touchstart", cC, GC), document.removeEventListener("touchcancel", gC, GC), document.removeEventListener("visibilitychange", yC), window.removeEventListener("blur", kC), window.removeEventListener("resize", yC), window.removeEventListener("orientationchange", yC), null !== IC && clearTimeout(IC)
      }
    }
    var iw = zC(43097);
    const tw = () => {
      const CC = (0, LF.o)(),
        FC = (0, CF.F)(),
        zC = (0, sC.k)();
      return CC || FC || zC
    };

    function Jw(CC) {
      (0, yI.n)(CC.x, CC.y), 0 === CC.x && 0 === CC.y || MC.k.sp("stickMoved")
    }
    const fw = (0, cC.memo)((function() {
        const CC = tw(),
          FC = (0, lF.b)(),
          {
            joystickMode: zC,
            touchSpeedCurve: IC,
            autorun: wC
          } = (0, PC.q)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, cC.useEffect)((() => ((0, kI.g)(cI.z.TouchControls, cI.z.TouchControls), () => {
          (0, kI.g)(cI.z.TouchControls, 0), (0, yI.n)(0, 0)
        })), []), (0, cC.useEffect)(Nw, []), (0, pC.jsx)("div", {
          className: yC()("TouchMovementWrapper", {
            Hidden: CC,
            UnderInventory: FC
          }),
          "data-camera-keeper": "",
          children: (0, pC.jsx)(LI, {
            onMove: Jw,
            mode: zC,
            speedCurve: IC ? sI : void 0,
            autorun: wC,
            keys: (0, pC.jsx)(zw, {
              atHome: !(0, mI.q)(zC)
            })
          })
        })
      })),
      Uw = (0, cC.memo)((function() {
        const CC = tw(),
          FC = (0, lF.b)(),
          zC = CC || FC,
          {
            clientEscMenuOptions: IC
          } = (0, PC.q)(["clientEscMenuOptions"]),
          wC = IC.touchActionButtons;
        (0, cC.useEffect)((() => new gw(yI.l).start()), []), (0, cC.useEffect)((() => {
          MC.k.sp(PF.c)
        }), [zC]);
        const gC = (0, cC.useRef)(null),
          kC = (0, RF.i)(wC, gC);
        return (0, pC.jsxs)("div", {
          ref: gC,
          className: yC()("TouchComponentsButtons", {
            Hidden: zC
          }),
          "data-camera-keeper": "",
          children: [(0, pC.jsx)(AI, {
            lockable: IC.jumpLock && !zC
          }), (0, pC.jsx)(Ew, {
            hidden: zC,
            actionButtons: wC,
            contextSlots: kC
          }), (0, pC.jsx)(Sw, {}), (0, pC.jsx)(Pw, {}), (0, pC.jsx)(Cw, {
            hidden: zC
          })]
        })
      }));

    function Sw() {
      const CC = (0, WC.l)("canCrouch"),
        FC = (0, rC.k)("crouching"),
        {
          keyRef: zC,
          handlers: IC
        } = (0, jI.o)(cI.x.Crouch, !1 !== CC),
        wC = (0, iw.h)();
      return !1 === CC ? null : (0, pC.jsx)(jI.b, {
        ref: zC,
        slot: jI.f.Crouch,
        className: yC()("CrouchKey", {
          CrouchKeyHinted: wC
        }),
        lit: FC,
        ...IC,
        children: (0, pC.jsx)(TC.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function Pw() {
      const {
        t: CC
      } = (0, aC.D)(), FC = (0, WC.l)("canUseZoomKey"), {
        keyRef: zC,
        handlers: IC
      } = (0, jI.o)(cI.x.Zoom, !1 !== FC);
      return !1 === FC ? null : (0, pC.jsx)(jI.b, {
        ref: zC,
        slot: jI.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": CC("touchKeys:zoom"),
        ...IC,
        children: (0, pC.jsx)(TC.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Ww = [{
        icon: "arrows-rotate"
      }],
      Vw = [{
        icon: "Arrow"
      }],
      aw = [{
        icon: "crosshairs"
      }],
      Hw = [{
        icon: "swords"
      }],
      Rw = [{
        icon: "hand-back-point-up"
      }],
      Ow = [{
        icon: "Firecracker"
      }];

    function bw(CC, FC, zC, IC) {
      return {
        id: JSON.stringify(FC),
        render: wC => (0, pC.jsx)(Qw, {
          code: CC,
          slot: wC,
          icon: FC,
          label: IC,
          hidden: zC
        })
      }
    }

    function xw(CC, FC) {
      return {
        id: "fly",
        render: zC => (0, pC.jsx)(Zw, {
          slot: zC,
          flying: CC,
          label: FC
        })
      }
    }

    function Zw(CC) {
      let {
        slot: FC,
        flying: zC,
        label: IC
      } = CC;
      return (0, pC.jsx)(jI.b, {
        slot: FC,
        className: "FlyKey",
        lit: zC,
        label: IC,
        ...(0, jI.k)(((CC, FC) => {
          (0, gI.u)(cI.x.Fly, CC, FC)
        })),
        children: (0, pC.jsx)(TC.d, {
          name: "feather-pointed"
        })
      })
    }

    function Ew(CC) {
      var FC, zC, IC, wC, cC, gC;
      let {
        hidden: yC,
        actionButtons: kC,
        contextSlots: GC
      } = CC;
      const {
        t: vC
      } = (0, aC.D)(), {
        gun: nC,
        aimable: MC,
        chargeName: NC,
        dashName: iC
      } = (0, rC.k)("heldItemAim"), tC = (0, rC.k)("gliderBoostFuel"), {
        canFly: JC,
        flying: fC
      } = (0, rC.k)("flight"), UC = (0, WC.l)("touchscreenActionButton"), SC = (0, PI.w)((0, EI.g)().hudElements, "extra"), PC = nC ? Ww : UC, VC = MC ? {
        icon: Vw,
        label: vC("touchKeys:aim")
      } : null, HC = null !== NC ? {
        icon: [{
          icon: NC
        }]
      } : null, RC = null !== iC ? {
        icon: [{
          icon: iC
        }],
        label: vC("touchKeys:dash"),
        zone: yI.d.Use
      } : null, OC = nC && VC ? {
        icon: Hw,
        label: vC("touchKeys:fire")
      } : null, bC = null !== (FC = null !== (zC = null !== OC && void 0 !== OC ? OC : VC) && void 0 !== zC ? zC : HC) && void 0 !== FC ? FC : RC, xC = null !== (IC = null === (wC = null !== (cC = null !== HC && void 0 !== HC ? HC : VC) && void 0 !== cC ? cC : RC) || void 0 === wC ? void 0 : wC.icon) && void 0 !== IC ? IC : Rw, ZC = [!kC && bC ? bw(null !== (gC = bC.zone) && void 0 !== gC ? gC : yI.d.Action2, bC.icon, yC, bC.label) : null, nC ? bw(yI.d.Action3, aw, yC, vC("touchKeys:scope")) : null, JC ? xw(fC, vC("touchKeys:fly")) : null];
      return (0, pC.jsxs)(pC.Fragment, {
        children: [PC && (0, pC.jsx)(Qw, {
          code: yI.d.Action1,
          slot: jI.f.Game,
          icon: PC,
          label: nC ? vC("touchKeys:reload") : void 0,
          hidden: yC
        }, JSON.stringify(PC)), kC && (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)(Qw, {
            code: yI.d.Attack,
            slot: jI.f.Attack,
            icon: Hw,
            name: vC("touchKeys:attack"),
            hidden: yC
          }), (!nC || SC) && (0, pC.jsx)(Qw, {
            code: yI.d.Use,
            slot: jI.f.Use,
            icon: xC,
            name: vC("touchKeys:use"),
            hidden: yC
          })]
        }), (0, jI.i)(ZC, GC), tC > 0 && (0, pC.jsx)(Qw, {
          code: yI.d.Boost,
          slot: jI.f.Context,
          className: "BoostKey",
          icon: Ow,
          label: vC("touchKeys:boost", {
            fuel: tC > 99 ? "99+" : tC
          }),
          hidden: yC
        })]
      })
    }

    function Qw(CC) {
      let {
        code: FC,
        slot: zC,
        icon: IC,
        label: wC,
        name: cC,
        hidden: gC,
        className: kC
      } = CC;
      const GC = (0, jI.s)(FC, gC);
      return (0, pC.jsx)(jI.b, {
        ref: GC,
        slot: zC,
        className: yC()("TouchActionKey", kC),
        canvasZone: !0,
        label: wC,
        role: void 0 !== cC ? "img" : void 0,
        "aria-label": cC,
        children: (0, pC.jsx)(vC.d, {
          text: IC
        })
      })
    }
    var Dw = zC(4897),
      uw = zC(1221),
      qw = zC(43034),
      dw = zC(1483),
      hw = zC.n(dw);

    function Tw(CC) {
      return "string" === typeof CC ? CC : "str" in CC && "string" === typeof CC.str ? CC.str : null
    }

    function Bw(CC) {
      let FC = null,
        zC = !1;
      for (let cC = 0; cC < CC.length; cC++) {
        const gC = Tw(CC[cC]);
        if (null === gC) continue;
        const yC = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(gC);
        if (null !== FC || null === yC && /\d/.test(gC)) return null;
        if (null !== yC && (zC || yC[1].includes("+"))) {
          var IC, wC;
          const CC = null !== (IC = null === (wC = yC[3]) || void 0 === wC ? void 0 : wC.length) && void 0 !== IC ? IC : 0;
          FC = {
            part: cC,
            before: yC[1],
            amount: Number(0 === CC ? yC[2] : `${yC[2]}.${yC[3]}`),
            decimals: CC
          }
        }
        zC ||= gC.includes("+")
      }
      return FC
    }

    function Xw(CC) {
      return "string" === typeof CC ? "" : {
        ...CC,
        str: ""
      }
    }

    function mw(CC, FC) {
      const zC = Bw(CC),
        IC = Bw(FC);
      if (null === zC || null === IC || CC.length !== FC.length || zC.part !== IC.part || zC.before !== IC.before) return null;
      if (!CC.every(((CC, IC) => IC === zC.part ? hw()(Xw(CC), Xw(FC[IC])) : hw()(CC, FC[IC])))) return null;
      const wC = Math.max(zC.decimals, IC.decimals);
      if (wC > 20) return null;
      const cC = (zC.amount + IC.amount).toFixed(wC);
      if (Number(cC) > Number.MAX_SAFE_INTEGER) return null;
      const gC = `${zC.before}${0===wC?cC:cC.replace(/\.?0+$/,"")} XP`;
      return CC.map(((CC, FC) => FC !== zC.part ? CC : "string" === typeof CC ? gC : {
        ...CC,
        str: gC
      }))
    }

    function Lw(CC) {
      return null !== Bw(CC)
    }
    const lw = (0, cC.memo)((function() {
      (0, ZC.o)();
      const CC = (0, cC.useRef)([]),
        FC = (0, mC.e)(),
        zC = (0, cC.useRef)(0),
        IC = (0, cC.useRef)(0),
        wC = (0, cC.useRef)([]),
        gC = (0, cC.useRef)(null);

      function yC(FC) {
        CC.current = CC.current.filter((CC => CC.id !== FC))
      }

      function kC(zC, IC, wC, cC, gC) {
        if (gC && Lw(zC)) {
          const FC = CC.current.filter((CC => CC.isMessage && Lw(CC.content)));
          FC.length >= 6 && (clearTimeout(FC[0].removeTimeout), yC(FC[0].id))
        }
        const kC = (0, uw.h)(),
          GC = setTimeout((() => {
            yC(kC), FC()
          }), cC);
        NC.gameBridge.send("recordFlyingMiddleText", {
          content: zC,
          GF: IC,
          angle: wC,
          vF: cC
        }), CC.current.push({
          id: kC,
          content: zC,
          GF: IC,
          vF: cC,
          removeTimeout: GC,
          angle: wC,
          isMessage: gC
        }), FC()
      }
      return (0, rC.e)("shotDamageToShow", (CC => {
        let {
          damage: FC,
          wasCrit: zC,
          distance: IC
        } = CC;
        const wC = -Math.PI / 4 + Math.random() * Math.PI / 2;
        kC(zC ? [{
          str: FC.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [FC.toString()], IC, wC, 1e3, !1)
      })), (0, GC.d)("flyingMiddleMessage", (CC => {
        let {
          content: FC,
          GF: cC,
          vF: yC
        } = CC, GC = !1;
        for (let zC = wC.current.length - 1; zC >= 0 && !GC; zC--) {
          const CC = wC.current[zC],
            IC = CC.GF === cC && CC.vF === yC ? mw(CC.content, FC) : null;
          null !== IC && (CC.content = IC, GC = !0)
        }
        GC || wC.current.push({
          content: FC,
          GF: cC,
          vF: yC
        });
        const vC = () => {
          const {
            content: CC,
            GF: FC,
            vF: cC
          } = wC.current.shift(), gC = jw(IC.current);
          IC.current = gC, zC.current = Date.now(), kC(CC, FC, gC, cC, !0)
        };
        if (!gC.current) {
          const CC = () => {
            wC.current.length > 0 && vC(), 0 === wC.current.length && (clearInterval(gC.current), gC.current = null)
          };
          gC.current = setInterval(CC, 200), zC.current + 200 < Date.now() && CC()
        }
        for (; wC.current.length > 4;) vC()
      })), (0, GC.d)("forceFlyingMiddleMessage", (CC => {
        let {
          content: FC,
          GF: zC,
          angle: IC,
          vF: wC
        } = CC;
        kC(FC, zC, IC, wC, !0)
      })), (0, cC.useEffect)((() => () => {
        clearInterval(gC.current), gC.current = null;
        for (const FC of CC.current) clearTimeout(FC.removeTimeout)
      }), []), (0, qw.g)(CC.current.some((CC => CC.isMessage))), (0, pC.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: CC.current.map((CC => {
          const {
            id: FC,
            content: zC,
            GF: IC,
            vF: wC,
            angle: cC
          } = CC;
          return CC.pos || (CC.pos = ew(IC, cC)), (0, pC.jsx)(sw, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: wC,
            enterActiveStyle: {
              transform: `translate(${CC.pos.x}vw, ${CC.pos.y}vh)`,
              transition: `transform ${wC}ms ease-out`
            },
            children: (0, pC.jsx)("div", {
              children: (0, pC.jsx)(vC.d, {
                text: zC
              })
            })
          }, FC)
        }))
      })
    }));

    function ew(CC, FC) {
      const zC = 50 / (CC ** .7 * .35);
      return {
        x: zC * Math.sin(FC),
        y: -zC * Math.cos(FC)
      }
    }

    function sw(CC) {
      let {
        children: FC,
        className: zC,
        classNames: IC,
        timeout: wC,
        enterActiveStyle: gC
      } = CC;
      const [yC, kC] = (0, cC.useState)(!1), [GC, vC] = (0, cC.useState)(!1), nC = (0, cC.useRef)(null);
      return (0, cC.useEffect)((() => {
        kC(!0)
      }), []), (0, pC.jsx)(Dw.d, {
        className: zC,
        classNames: IC || zC,
        in: yC,
        timeout: wC,
        nodeRef: nC,
        onEntering: () => {
          vC(!0)
        },
        children: (0, cC.cloneElement)(FC, {
          ref: nC,
          style: GC && gC || void 0
        })
      })
    }

    function jw(CC) {
      const FC = -Math.PI / 4,
        zC = Math.PI / 4,
        IC = zC - FC,
        wC = (1 + Math.sqrt(5)) / 2;
      let cC = CC + 2 * Math.PI / (wC * wC);
      for (; cC > zC;) cC -= IC;
      for (; cC < FC;) cC += IC;
      const gC = Math.PI / 6;
      if (Math.abs(cC - CC) < gC) {
        cC = CC + (Math.sign(cC - CC) || 1) * gC, cC > zC && (cC = CC - gC), cC < FC && (cC = CC + gC)
      }
      return cC
    }
    var Kw = zC(43102);

    function Yw() {
      var CC, FC;
      const zC = (0, rC.k)("health"),
        IC = null !== (CC = null === (FC = (0, WC.l)("_spectatorHud")) || void 0 === FC ? void 0 : FC.watchingId) && void 0 !== CC ? CC : null;
      return (0, pC.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, pC.jsx)(Kw.d, {
          placement: "statBars"
        }), (0, pC.jsx)(rw, {
          actualValue: zC.shield,
          maxValue: zC.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, pC.jsx)(rw, {
          actualValue: zC.health,
          maxValue: zC.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (wC = zC.health, cC = zC.maxHealth, null !== wC && null !== cC && cC > 0 && wC > 0 && Math.ceil(wC) < .2 * cC && (0, pC.jsx)(Aw, {
            health: zC.health
          }, null !== IC && void 0 !== IC ? IC : ""))
        })]
      });
      var wC, cC
    }

    function rw(CC) {
      let {
        actualValue: FC,
        maxValue: zC,
        hideAtValue: IC,
        icon: wC,
        className: cC,
        outline: gC
      } = CC;
      return (0, ZC.o)(), null === FC || null === zC || FC === IC || zC === IC ? null : (0, pC.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, pC.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, pC.jsx)("div", {
            className: `BottomScreenStatBar ${cC}`,
            style: {
              transform: `scaleX(${Math.max(FC/zC,0)})`,
              transformOrigin: "left center"
            }
          }), (0, pC.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, pC.jsx)(TC.d, {
              name: wC
            }), ` ${Math.ceil(FC)}/${zC}`]
          })]
        }), gC]
      })
    }

    function Aw(CC) {
      let {
        health: FC
      } = CC;
      const [zC, IC] = (0, cC.useState)({
        health: FC,
        hits: 0
      });
      return FC !== zC.health && IC({
        health: FC,
        hits: FC < zC.health ? zC.hits + 1 : zC.hits
      }), (0, pC.jsx)("div", {
        className: "LowHealthOutline"
      }, zC.hits)
    }
    var ow = zC(40037),
      Cc = zC(7836),
      Fc = zC(134),
      zc = zC(1644),
      Ic = zC(6486),
      wc = zC(1992),
      cc = zC(1812),
      gc = zC(7236),
      yc = zC(4283),
      kc = zC(2778),
      Gc = zC(3225),
      vc = zC(142),
      pc = zC(7304),
      nc = zC(921);

    function Mc(CC, FC) {
      let {
        shownName: zC,
        lifeformType: IC
      } = CC;
      return null !== zC ? zC : null !== IC ? FC(`lifeform:${(0,jC.jd)(IC)}`) : null
    }
    var Nc = zC(5410),
      ic = zC(5406),
      tc = zC(7390),
      Jc = zC(5453),
      fc = zC(6091),
      Uc = zC(40207),
      Sc = zC(1473),
      Pc = zC(6063);

    function Wc(CC) {
      let {
        config: FC,
        track: zC,
        xp: IC,
        tileState: wC
      } = CC;
      const {
        t: cC
      } = (0, aC.D)(), gC = (0, Sc.d)().userContext.getOwnedCosmeticPacks(), kC = (0, Jc.m)(FC, IC), GC = (0, Jc.p)(FC, IC), vC = kC < FC.tierCount ? kC + 1 : null, nC = Math.min(4, FC.tierCount), MC = Math.max(1, Math.min(kC - 1, FC.tierCount - nC + 1)), NC = null !== vC ? vC - MC : kC - MC, iC = null !== vC && vC > MC ? vC - MC : NC + 1, tC = GC.xpForNextTier - GC.xpIntoTier, JC = GC.xpForNextTier > 0 ? GC.xpIntoTier / GC.xpForNextTier : 1, fC = {
        "--road-cols": nC,
        "--road-fill": NC,
        "--road-chip": iC
      }, UC = [];
      for (let yC = 0; yC < nC; yC++) UC.push(MC + yC);
      return (0, pC.jsxs)("div", {
        className: "SeasonPassRoad",
        style: fC,
        children: [(0, pC.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, pC.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, pC.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), UC.map((CC => (0, pC.jsxs)("div", {
            className: yC()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: CC === vC,
              SeasonPassRoadColumnAhead: null !== vC && CC > vC
            }),
            children: [(0, pC.jsx)(fc.f, {
              reward: (0, Jc.h)(FC, {
                tier: CC,
                track: zC
              }),
              tileState: wC(CC),
              track: zC,
              size: "small",
              ownedSuperGems: (0, Pc.k)(FC, {
                tier: CC,
                track: zC
              }, gC)
            }), (0, pC.jsx)(Uc.e, {
              tier: CC,
              state: CC === vC ? "earning" : CC <= kC ? "reached" : "locked",
              progress: JC,
              size: "small"
            })]
          }, CC))), null !== vC && (0, pC.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: cC("seasonPass:xpToGo", {
              xp: tC
            })
          })]
        }), MC + nC - 1 < FC.tierCount && (0, pC.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", FC.tierCount]
        })]
      })
    }
    var Vc = zC(5401);
    const ac = (0, cC.memo)((function() {
      const {
        t: CC
      } = (0, aC.D)(), FC = (0, tc.e)(), zC = (0, ic.i)("listen");
      if (null === FC || FC.seasonPassRoomXp <= 0) return null;
      const IC = "loaded" === zC.status ? zC.view : null,
        wC = IC ? IC.config : (0, Vc.c)(),
        cC = ic.c.getProvisionalXp(FC),
        gC = FC.seasonPassLifeXp > 0 ? CC("seasonPass:xpThisLife", {
          xp: FC.seasonPassLifeXp
        }) : CC("seasonPass:xpSinceJoined", {
          xp: FC.seasonPassRoomXp
        }),
        yC = IC ? (0, Nc.i)(IC) : null;
      return (0, pC.jsxs)(zc.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, pC.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [gC, yC && (0, pC.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, pC.jsx)(TC.d, {
              name: "angles-up"
            }), " ", CC("seasonPass:xpBoostMultiplier", {
              multiplier: yC.multiplier
            })]
          })]
        }), wC && null !== cC && (0, pC.jsx)(Hc, {
          config: wC,
          view: IC,
          xp: cC
        })]
      })
    }));

    function Hc(CC) {
      var FC;
      let {
        config: zC,
        view: IC,
        xp: wC
      } = CC;
      const cC = null !== IC && void 0 !== IC && IC.state.hasHyperRank ? "hyper" : "free",
        gC = IC ? {
          ...IC.state,
          xp: Math.max(wC, IC.state.xp)
        } : null;
      return (0, pC.jsx)(Wc, {
        config: zC,
        track: cC,
        xp: null !== (FC = null === gC || void 0 === gC ? void 0 : gC.xp) && void 0 !== FC ? FC : wC,
        tileState: CC => gC ? (0, Nc.n)(zC, gC, {
          tier: CC,
          track: cC
        }) : "locked"
      })
    }
    var Rc = zC(7245),
      Oc = zC(7251),
      bc = zC(6712),
      xc = zC(7479);

    function Zc() {
      const {
        isUiHiddenByPostMatch: CC
      } = (0, PC.q)(["isUiHiddenByPostMatch"]), FC = !0 === (0, xc.j)();
      return CC && FC && (0, bc.q)()
    }

    function Ec() {
      const [CC] = (0, hC.d)();
      return CC > 925
    }

    function Qc(CC, FC) {
      const {
        isUiHiddenByPostMatch: zC
      } = (0, PC.q)(["isUiHiddenByPostMatch"]), IC = Zc(), [wC, gC] = (0, cC.useState)(!1), [yC, kC] = (0, cC.useState)(!1);
      !wC && CC && IC && gC(!0), !yC || wC && !zC ? wC && yC && !CC && gC(!1) : kC(!1);
      const GC = wC && !zC && !yC && !FC;
      return (0, cC.useEffect)((() => {
        if (!GC) return;
        const CC = setTimeout((() => {
          kC(!0)
        }), 1e4);
        return () => {
          clearTimeout(CC)
        }
      }), [GC]), wC
    }
    const Dc = "postMatchPlayInLobby";

    function uc() {
      MC.k.sp(Dc, null)
    }
    var qc = zC(43111),
      dc = zC(7233),
      hc = zC(7477);

    function Tc(CC, FC) {
      return CC.left < FC.right && CC.right > FC.left
    }

    function Bc(CC, FC, zC, IC) {
      if (!FC || !Tc(CC, FC) || CC.bottom <= FC.top || CC.top >= FC.bottom) return 0;
      const wC = zC.filter((FC => Tc(CC, FC))).reduce(((CC, FC) => Math.max(CC, FC.bottom)), IC),
        cC = Math.floor(CC.top - wC - 4);
      return Math.max(0, Math.min(Math.ceil(CC.bottom - FC.top), cC))
    }
    const Xc = `${hc.G}, .MiddleTextTop`;

    function mc(CC) {
      var FC, zC;
      const IC = null !== (FC = null === (zC = CC.closest(".RespawnBackgroundScreen")) || void 0 === zC ? void 0 : zC.querySelectorAll(".BackButton")) && void 0 !== FC ? FC : [];
      return [...document.querySelectorAll(Xc), ...IC].map((CC => CC.getBoundingClientRect())).filter((CC => CC.height > 0))
    }

    function Lc() {
      const CC = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
        FC = null === CC || void 0 === CC ? void 0 : CC.closest(".RightElements");
      if (!CC || !FC || "hidden" === getComputedStyle(CC).visibility && "hidden" !== getComputedStyle(FC).visibility) return null;
      const zC = (0, dc.e)(CC);
      return zC.height > 0 ? zC : null
    }

    function lc(CC, FC) {
      (0, cC.useLayoutEffect)((() => {
        const zC = CC.current,
          IC = null === zC || void 0 === zC ? void 0 : zC.firstElementChild;
        if (!FC || !zC || !IC) return;
        let wC = 0,
          cC = null;
        const gC = () => {
            const {
              top: CC,
              bottom: FC,
              left: gC,
              right: yC,
              height: kC
            } = IC.getBoundingClientRect();
            cC = kC;
            let GC = 0;
            if (PC.b.get("isTouchScreen") && window.matchMedia(OF.f).matches) {
              const IC = PC.b.get("notchSize").top * window.innerHeight / 100;
              GC = Bc({
                top: CC + wC,
                bottom: FC + wC,
                left: gC,
                right: yC
              }, Lc(), mc(zC), IC)
            }
            GC !== wC && (wC = GC, zC.style.top = GC > 0 ? -GC + "px" : "")
          },
          yC = new ResizeObserver((() => {
            IC.getBoundingClientRect().height !== cC && gC()
          }));
        yC.observe(IC);
        let kC = 0;
        const GC = () => {
            gC(), cancelAnimationFrame(kC), kC = requestAnimationFrame((() => {
              kC = requestAnimationFrame(gC)
            }))
          },
          vC = (0, ZC.s)(GC),
          pC = (0, MC.o)("appManagerUpdated|notchSize", GC);
        return () => {
          cancelAnimationFrame(kC), yC.disconnect(), vC(), pC(), zC.style.top = ""
        }
      }), [CC, FC])
    }
    const ec = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      sc = {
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

    function jc(CC) {
      const FC = (0, tF.t)(CC);
      return null === FC ? (0, tF.g)(CC) : sc[FC]
    }
    const Kc = (0, cC.memo)((function() {
      var CC, FC;
      const zC = (0, hC.d)(),
        IC = (0, iC.useNavigatePreserveSearch)(),
        {
          t: wC
        } = (0, aC.D)(),
        {
          loadingOverlayVisible: gC
        } = (0, PC.q)(["loadingOverlayVisible"]),
        kC = (0, CF.C)(),
        [vC, nC] = (0, cC.useState)(!1),
        [MC, tC] = (0, cC.useState)(!0),
        [JC, fC] = (0, cC.useState)(null),
        UC = (0, mC.e)();
      (0, GC.d)(hF.b, UC);
      const SC = (0, hF.z)(),
        VC = (0, hF.s)(),
        HC = (0, qc.d)(),
        RC = (0, WC.l)("respawnButtonText"),
        OC = (0, WC.l)("usePlayAgainButton"),
        bC = (0, WC.l)("useRespawnButton"),
        {
          gameNameWithVariation: xC
        } = (0, rC.k)("connectedGame"),
        ZC = (0, cC.useRef)(kc.d.get("secsToRespawn")),
        EC = (0, cC.useRef)(NC.gameBridge.latest("localPlayerAlive")),
        QC = (0, cC.useRef)(kc.d.get("secsToRespawn")),
        DC = (0, cC.useRef)(kc.d.get("autoRespawn")),
        uC = (0, cC.useRef)(null);
      (0, cC.useEffect)((() => () => {
        clearInterval(uC.current)
      }), []);
      const qC = (0, cC.useRef)(0),
        dC = (0, cC.useRef)(0),
        [BC, XC] = (0, cC.useState)(!1),
        [LC, lC] = (0, cC.useState)(!1),
        eC = (0, cC.useRef)(!1),
        sC = (0, cC.useRef)(null),
        jC = CC => {
          eC.current = CC, lC(CC), CC || (clearTimeout(sC.current), sC.current = null)
        };
      (0, cC.useEffect)((() => () => {
        clearTimeout(sC.current)
      }), []);
      const KC = (0, cC.useRef)(null),
        YC = (0, cC.useRef)(null),
        AC = (0, cC.useRef)(null),
        oC = (0, cC.useRef)(null);
      lc(oC, vC), (0, WC.i)("secsToRespawn", (CC => {
        console.log("Received new secsToRespawn with", CC, "and current canRespawn value of ", DC.current), QC.current = CC, cF()
      })), (0, WC.i)("autoRespawn", (CC => {
        console.log("Received autorespawn", CC, "current canRespawn value of ", ZC.current), DC.current = CC, cF()
      }));
      const FF = CC => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", CC), CC || qC.current++, EC.current = CC, cF()
      };
      (0, rC.e)("localPlayerAliveSet", FF), (0, GC.d)(yc.H, (CC => {
        "connected" === CC && !EC.current && DC.current && ZC.current <= 0 && (dC.current = 0, yF())
      })), (0, GC.d)(Dc, (() => {
        EC.current || DC.current || !kc.d.get("useRespawnButton") || (jC(!0), gF(1e3 * Math.max(ZC.current, 0)), ZC.current <= 0 && yF())
      })), (0, cC.useEffect)((() => {
        const CC = NC.gameBridge.latest("localPlayerAlive");
        CC === EC.current ? (console.log("Updating respawn component from initial mount"), cF()) : FF(CC)
      }), []), (0, cC.useEffect)((() => {
        if (vC) return PC.b.set({
          deathScreenShown: !0
        }), () => {
          PC.b.set({
            deathScreenShown: !1
          })
        }
      }), [vC]), (0, cC.useEffect)((() => {
        if (vC) {
          XC(!1);
          const CC = setTimeout((() => {
            XC(!0)
          }), 600);
          return () => {
            clearTimeout(CC)
          }
        }
        return () => {}
      }), [vC]);
      const zF = (CC, FC) => {
        if (CC.local) {
          const CC = ec[FC];
          return CC ? wC(CC) : null
        }
        const zC = Mc(CC, wC);
        return zC ? wC("respawnPage:killedBy", {
          name: zC
        }) : null
      };
      (0, rC.e)("kill", (CC => {
        let {
          killer: FC,
          victim: zC,
          withItem: IC
        } = CC;
        if (!zC.local) return;
        const wC = zF(FC, IC);
        wC && fC({
          text: wC,
          deathCount: EC.current ? qC.current + 1 : qC.current
        })
      }));
      const IF = () => {
          vC && DC.current && EC.current && BC && nC(!1)
        },
        wF = vC && DC.current && EC.current && BC && !gC;
      (0, GC.d)("usedKeyboard", (() => {
        IF()
      })), (0, Oc.d)("respawn", wF, IF);
      const cF = () => {
          tC(QC.current >= 3 || !DC.current), EC.current ? (clearInterval(uC.current), uC.current = null, eC.current && jC(!1), DC.current && !(0, hF.i)() ? UC() : nC(!1)) : (nC(!0), ZC.current = QC.current, UC(), console.log("Running respawn stats updated", DC.current, ZC.current), DC.current && ZC.current <= 0 && yF(), clearInterval(uC.current), ZC.current > 0 && (uC.current = setInterval((() => {
            ZC.current = Math.max(ZC.current - 1, 0), UC(), ZC.current <= 0 && (clearInterval(uC.current), uC.current = null, (kc.d.get("autoRespawn") || eC.current) && yF())
          }), 1e3)))
        },
        gF = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          eC.current && (clearTimeout(sC.current), sC.current = setTimeout((() => {
            eC.current && !EC.current && jC(!1)
          }), 5e3 + CC))
        },
        yF = () => {
          if (Date.now() - dC.current > 1e3) {
            const CC = () => {
              NC.gameBridge.send("respawn", null), dC.current = Date.now(), gF()
            };
            kc.d.get("autoRespawn") ? CC() : (clearTimeout(sC.current), sC.current = null, (0, cc.kb)((() => {
              CC()
            }), "video_respawn"))
          } else gF()
        },
        kF = (0, cC.useMemo)((() => {
          var CC;
          return null === (CC = (0, vc.s)(xC)) || void 0 === CC ? void 0 : CC.otherGameLinksOnRespawnPage
        }), [xC]),
        GF = 0 === ZC.current,
        vF = (null === JC || void 0 === JC ? void 0 : JC.deathCount) === qC.current ? JC.text : null,
        pF = Zc(),
        nF = !1 === (0, xc.j)(),
        MF = null === (0, WC.l)("postMatchReport"),
        [NF, tF] = (0, cC.useState)(!1),
        [JF, fF] = (0, cC.useState)(pF);
      JF !== pF ? (fF(pF), tF(!pF && MF)) : NF && vC && tF(!1), (0, cC.useEffect)((() => {
        if (!NF) return;
        const CC = setTimeout((() => {
          tF(!1)
        }), 3e3);
        return () => {
          clearTimeout(CC)
        }
      }), [NF]);
      const UF = pF || NF && !vC && !EC.current || LC,
        SF = (vC && MC || UF) && !gC,
        PF = Qc(SF, gC),
        WF = (0, iF.i)(jc),
        VF = kC && wF && null !== (CC = null === (FC = (0, yz.g)()) || void 0 === FC ? void 0 : FC.getBoundButton("menuConfirm")) && void 0 !== CC ? CC : null,
        aF = (CC, FC) => wC("respawnPage:actionInSeconds", {
          action: CC,
          seconds: FC
        }),
        HF = CC => GF ? CC : aF(CC, ZC.current),
        RF = CC => {
          const FC = QC.current;
          return (0, pC.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": FC > 0 ? aF(CC, FC) : CC,
            children: (0, pC.jsx)("span", {
              children: HF(CC)
            })
          })
        },
        OF = (0, pC.jsxs)(pC.Fragment, {
          children: [null === VF && (EC.current ? wC("respawnPage:pressAnywhereToContinue") : GF ? wC("respawnPage:respawning") : HF(wC("general:respawn"))), null !== VF && (0, pC.jsx)(Rc.d, {
            text: wC("controller:screensPressToContinue", {
              button: Rc.g
            }),
            glyph: VF,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, pC.jsx)(ow.e, {
        showing: vC && !LC,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, pC.jsx)(gc.c, {
          show: vC || UF,
          className: yC()({
            RespawnFramingPostMatch: UF,
            RespawnBannerTail: UF && !pF,
            RespawnOverGameResults: nF
          }),
          "data-holds-camera-keeper": "",
          children: (0, pC.jsxs)(Cc.e, {
            close: IF,
            escDoesExit: EC.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: DC.current || gC || LC ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, nc.is99NightsCrazyGamesBundle)() && (0, pC.jsx)(wc.d, {
              onClick: Gc.g,
              children: wC("homePage:backToGames")
            }), (0, pC.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: IF,
              children: [(0, pC.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, pC.jsx)("div", {
                  ref: YC,
                  className: "RespawnSideSquareBannerDiv",
                  children: zC[0] > 925 && (0, bc.q)() && (0, pC.jsx)(Ic.d, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: YC
                    },
                    showing: SF,
                    covered: WF,
                    coverPausesRefresh: !0,
                    keepsAd: PF,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, pC.jsx)("div", {
                  ref: oC,
                  className: "RespawnMainContent",
                  children: (0, pC.jsxs)(zc.d, {
                    level: 3,
                    surface: "page",
                    className: yC()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: kC
                    }),
                    children: [DC.current && (null === SC || void 0 === SC ? void 0 : SC({
                      secondsLeft: ZC.current,
                      totalSeconds: QC.current,
                      alive: EC.current,
                      showing: vC,
                      status: OF
                    })), DC.current && !SC && (0, pC.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, pC.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, pC.jsx)(TC.d, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), wC("respawnPage:youDied")]
                      }), (0, pC.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: OF
                      }), vF && (0, pC.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: vF
                      })]
                    }), !DC.current && (bF = (0, pC.jsxs)(pC.Fragment, {
                      children: [(0, pC.jsxs)("div", {
                        className: yC()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !kF
                        }),
                        children: [OC && (0, pC.jsx)(wc.q, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: HC,
                          disabled: !GF || !BC,
                          touchPressOn: "pointerup",
                          children: RF(wC("respawnPage:playAgain"))
                        }), bC && (0, pC.jsx)(wc.h, {
                          className: "RespawnPageButton",
                          onClick: yF,
                          padDefaultFocus: !OC,
                          padBack: "sessionBasedGame:stayInLobby" === RC,
                          disabled: !GF || !BC,
                          touchPressOn: "pointerup",
                          children: RF(wC(RC))
                        }), !(0, nc.is99NightsCrazyGamesBundle)() && (0, pC.jsx)(wc.V, {
                          className: "RespawnPageButton",
                          onClick: Gc.g,
                          disabled: !GF || !BC,
                          touchPressOn: "pointerup",
                          children: RF(wC("respawnPage:exitGame"))
                        })]
                      }), kF && (0, pC.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, pC.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: wC("respawnPage:orTry")
                        }), (0, pC.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: kF.map((CC => (0, pC.jsx)(pc.g, {
                            source: {
                              type: "game",
                              gameNameWithVariation: CC
                            },
                            disabled: !GF || !BC,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, PC.m)("inGameReplay"), IC((0, Fc.c)(CC))
                            }
                          }, CC)))
                        })]
                      })]
                    }), VC ? VC(bF, vC) : bF), vC && (0, pC.jsx)(ac, {})]
                  })
                }), (0, pC.jsx)("div", {
                  ref: AC,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, pC.jsx)("div", {
                ref: KC,
                className: "RespawnBottom",
                children: (0, bc.q)() && (0, pC.jsx)(Ic.d, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: KC
                  },
                  showing: SF,
                  covered: WF,
                  coverPausesRefresh: !0,
                  keepsAd: PF,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var bF
    }));

    function Yc(CC) {
      let {
        children: FC
      } = CC;
      return (0, rC.j)("connectedGame", (CC => CC.replay)) ? null : (0, cC.createElement)(cC.Fragment, null, FC)
    }
    var rc = zC(40249),
      Ac = zC(1858),
      oc = zC(11098),
      Cg = zC(11091),
      Fg = zC(11088);

    function zg(CC) {
      let {
        children: FC
      } = CC;
      return (0, pC.jsx)("div", {
        className: "PostMatchTitleBand",
        children: FC
      })
    }

    function Ig(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), {
        report: IC,
        winningGroup: wC
      } = FC;
      if ("victory" === FC.result) return (0, pC.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: zC("postMatch:victory")
      });
      const cC = (0, oc.w)(FC),
        gC = null !== cC && void 0 !== cC ? cC : FC.winners[0];
      var yC;
      if ("teamWin" === IC.outcome && void 0 !== wC && void 0 === cC) return (0, pC.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, pC.jsx)(Cg.l, {
          report: IC,
          group: wC
        }), " ", zC(void 0 === (null === (yC = IC.teamLabels) || void 0 === yC ? void 0 : yC[wC.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === IC.outcome && void 0 !== gC) {
        const CC = zC("postMatch:playerWins", {
          name: gC.name
        });
        return (0, pC.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: wg(CC),
          children: CC
        })
      }
      return (0, pC.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: zC("draw" === IC.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function wg(CC) {
      return {
        "--nameChars": Math.max([...CC].length, 1)
      }
    }

    function cg(CC, FC) {
      var zC;
      const IC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.matchKey) && void 0 !== zC ? zC : null,
        wC = (0, cC.useRef)({
          key: null,
          at: 0
        });
      FC && null !== IC && wC.current.key !== IC && (wC.current = {
        key: IC,
        at: performance.now()
      });
      const gC = null !== CC && (0, oc.v)(CC) && wC.current.key === IC ? wC.current.at + oc.g : null,
        [yC, kC] = (0, cC.useState)(null),
        GC = null !== gC && yC !== gC && performance.now() < gC;
      return (0, cC.useEffect)((() => {
        if (null === gC || !GC) return;
        const CC = setTimeout((() => {
          kC(gC)
        }), Math.max(gC - performance.now(), 0));
        return () => {
          clearTimeout(CC)
        }
      }), [gC, GC]), {
        titleShowing: GC,
        skip: () => {
          kC(gC)
        }
      }
    }

    function gg(CC) {
      let {
        report: FC,
        skip: zC
      } = CC;
      const IC = (0, rC.k)("players"),
        wC = (0, cC.useMemo)((() => {
          var CC;
          return (0, oc.l)(FC, null !== (CC = IC.localId) && void 0 !== CC ? CC : null)
        }), [FC, IC.localId]),
        gC = Zc(),
        kC = Ec();
      return (0, pC.jsx)(Cc.e, {
        close: zC,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: yC()("PostMatchScreen", "PostMatchTitleScreen", `Result-${wC.result}`, {
          WithBanners: gC,
          WithSideBanner: gC && kC
        }),
        cameraKeeper: !0,
        children: (0, pC.jsx)(zg, {
          children: (0, pC.jsx)(Ig, {
            view: wC
          })
        })
      })
    }
    var yg = zC(43119),
      kg = zC(40261),
      Gg = zC(7487);
    const vg = (0, cC.lazy)((() => (0, Ac.b)(Promise.all([zC.e(330), zC.e(329)]).then((() => zC(55324))), (CC => CC.PostMatchWinners)))),
      pg = (0, cC.memo)((function() {
        var CC;
        const FC = (0, WC.l)("postMatchReport"),
          zC = (0, xc.j)(),
          IC = (0, rc.g)(),
          wC = !0 === zC && !IC,
          [gC, yC] = (0, cC.useState)(null),
          {
            isUiHidden: kC
          } = (0, PC.q)(["isUiHidden"]),
          GC = null !== FC && wC && gC !== FC.matchKey && !kC,
          vC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.matchKey) && void 0 !== CC ? CC : null,
          nC = (0, cC.useRef)({
            key: null,
            at: 0
          });
        null !== vC && nC.current.key !== vC && (nC.current = {
          key: vC,
          at: performance.now()
        });
        const MC = (0, WC.l)("postMatchLobby"),
          NC = (0, cC.useRef)({
            lobby: null,
            at: 0
          });
        NC.current.lobby !== MC && (NC.current = {
          lobby: MC,
          at: performance.now()
        }), (0, cC.useEffect)((() => {
          null === vC ? (0, xc.f)() : (0, xc.b)(vC)
        }), [vC]), (0, cC.useEffect)((() => {
          null !== vC && void 0 !== zC && (0, xc.g)(vC, zC)
        }), [vC, zC]), (0, kg.n)(GC), (0, kg.c)(GC);
        const {
          titleShowing: iC,
          skip: tC
        } = cg(FC, GC);
        return (0, pC.jsxs)(ow.e, {
          showing: GC,
          globallyUniqueKey: "PostMatchScreen",
          children: [GC && null !== FC && iC && (0, pC.jsx)(gg, {
            report: FC,
            skip: tC
          }), GC && null !== FC && !iC && (0, pC.jsx)(Mg, {
            report: FC,
            arrivedAt: nC.current.at,
            lobbyStartsAt: ng(MC, NC.current.at),
            close: () => {
              yC(FC.matchKey)
            }
          }, FC.matchKey)]
        })
      }));

    function ng(CC, FC) {
      if (null !== CC) return CC.neverStarts ? "never" : null === CC.startsInMs ? null : FC + CC.startsInMs
    }

    function Mg(CC) {
      let {
        report: FC,
        arrivedAt: zC,
        lobbyStartsAt: IC,
        close: wC
      } = CC;
      const gC = (0, rC.k)("players"),
        kC = (0, cC.useMemo)((() => {
          var CC;
          return (0, oc.l)(FC, null !== (CC = gC.localId) && void 0 !== CC ? CC : null)
        }), [FC, gC.localId]),
        GC = (0, yg.h)("number" === typeof IC ? IC : zC + 1e3 * FC.secsUntilLobby),
        vC = "number" === typeof IC,
        [nC] = (0, cC.useState)((() => performance.now())),
        MC = (0, cC.useRef)({
          soon: vC,
          at: 0
        });
      MC.current.soon !== vC && (MC.current = {
        soon: vC,
        at: performance.now()
      });
      const NC = (0, kg.k)(nC),
        iC = (0, kg.m)(MC.current.at),
        [tC, JC] = (0, cC.useState)(!1),
        fC = kC.advanced.length > 0,
        UC = Zc(),
        SC = Ec(),
        {
          isTouchScreen: WC
        } = (0, PC.q)(["isTouchScreen"]),
        VC = kC.winners.length > 0 && !tC,
        aC = (0, cC.useRef)(null),
        HC = (0, cC.useRef)(null);
      return Ng(aC, HC), (0, pC.jsx)(Cc.e, {
        close: wC,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: yC()("PostMatchScreen", `Result-${kC.result}`, {
          WithBanners: UC,
          WithSideBanner: UC && SC,
          TouchScreen: WC
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, pC.jsxs)("div", {
          className: "PostMatchLayout",
          ref: aC,
          children: [(0, pC.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, pC.jsx)(Jg, {
              view: kC
            }), VC && (0, pC.jsx)(cC.Suspense, {
              fallback: null,
              children: (0, pC.jsx)(vg, {
                view: kC
              })
            }), (0, pC.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: HC,
              children: ["never" !== IC && (0, pC.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === IC ? (0, pC.jsx)(tg, {}) : (0, pC.jsx)(ig, {
                  seconds: GC
                })
              }), (0, pC.jsx)(Ug, {
                enabled: NC,
                settled: iC,
                close: wC,
                inLobby: void 0 !== IC,
                startingSoon: vC,
                advancedToggle: fC ? {
                  open: tC,
                  toggle: () => {
                    JC(!tC)
                  }
                } : null
              }), (0, pC.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Gg.d
              })]
            })]
          }), (0, pC.jsx)(Fg.f, {
            report: FC,
            view: kC,
            advancedOpen: tC
          })]
        })
      })
    }

    function Ng(CC, FC) {
      (0, cC.useEffect)((() => {
        const zC = CC.current,
          IC = FC.current;
        if (!zC || !IC || "undefined" === typeof ResizeObserver) return;
        const wC = new ResizeObserver((() => {
          zC.style.setProperty("--postMatchHeaderSide", `${Math.floor(IC.getBoundingClientRect().height)}px`)
        }));
        return wC.observe(IC, {
          box: "border-box"
        }), () => {
          wC.disconnect()
        }
      }), [CC, FC])
    }

    function ig(CC) {
      let {
        seconds: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)();
      return (0, pC.jsx)(pC.Fragment, {
        children: zC("postMatch:nextGameIn", {
          seconds: String(FC)
        })
      })
    }

    function tg() {
      const {
        t: CC
      } = (0, aC.D)();
      return (0, pC.jsx)(pC.Fragment, {
        children: CC("clientGameLobby:waiting")
      })
    }

    function Jg(CC) {
      var FC;
      let {
        view: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), {
        report: wC,
        result: cC
      } = zC, gC = zC.winningGroup;
      return (0, pC.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, pC.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: IC(Fg.d[cC])
        }), (0, pC.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== wC.headline && (0, pC.jsx)(vC.d, {
            text: wC.headline
          }), null === wC.headline && void 0 !== gC && (0, pC.jsxs)("span", {
            children: [(0, pC.jsx)(Cg.l, {
              report: wC,
              group: gC
            }), " ", IC(void 0 === (null === (FC = wC.teamLabels) || void 0 === FC ? void 0 : FC[gC.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === wC.headline && void 0 === gC && !wC.teams && (0, pC.jsx)(fg, {
            view: zC
          })]
        })]
      })
    }

    function fg(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), {
        local: IC
      } = FC, wC = FC.rows.filter((CC => !0 !== CC.left)), cC = wC.find((CC => CC.won)), gC = wC.filter((CC => !CC.isLocal));
      if (null !== IC && IC.won) {
        var yC, kC;
        if (2 === wC.length) return (0, pC.jsx)("span", {
          children: zC("postMatch:youBeat", {
            name: null !== (yC = null === (kC = gC[0]) || void 0 === kC ? void 0 : kC.name) && void 0 !== yC ? yC : ""
          })
        });
        if (wC.length < 2) return null
      }
      return null !== IC && wC.length > 2 && (0, oc.o)(FC.report) ? (0, pC.jsxs)("span", {
        children: [zC("postMatch:yourPlace", {
          place: String((0, oc.s)(IC)),
          count: String(FC.rows.length)
        }), !IC.won && void 0 !== cC && ` \xb7 ${zC("postMatch:playerWins",{name:cC.name})}`]
      }) : void 0 !== cC ? (0, pC.jsx)("span", {
        children: zC("postMatch:playerWins", {
          name: cC.name
        })
      }) : null
    }

    function Ug(CC) {
      let {
        enabled: FC,
        settled: zC,
        close: IC,
        inLobby: wC,
        startingSoon: cC,
        advancedToggle: gC
      } = CC;
      const {
        t: yC
      } = (0, aC.D)(), kC = (0, qc.d)(), GC = (0, WC.l)("usePlayAgainButton");
      return (0, pC.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== gC && (0, pC.jsxs)(wc.k, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: gC.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: gC.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, pC.jsx)(TC.d, {
            name: gC.open ? "arrow-left" : "list"
          }), " ", yC(gC.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), cC && (0, pC.jsx)(wc.q, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            zC && (uc(), IC())
          },
          analyticsClick: zC ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !FC,
          touchPressOn: "pointerup",
          children: yC("postMatch:playInLobby")
        }), !cC && (0, pC.jsx)(wc.h, {
          className: "PostMatchAction",
          onClick: () => {
            zC && (wC && uc(), IC())
          },
          analyticsClick: zC ? {
            id: "post_match.stay",
            value: wC ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !GC,
          padBack: !wC,
          disabled: !FC,
          touchPressOn: "pointerup",
          children: yC("sessionBasedGame:stayInLobby")
        }), !cC && GC && (0, pC.jsx)(wc.q, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: zC ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            zC && kC()
          },
          disabled: !FC,
          touchPressOn: "pointerup",
          children: yC("respawnPage:playAgain")
        }), (0, nc.is99NightsCrazyGamesBundle)() ? (0, pC.jsx)(wc.d, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            FC && zC && (0, Gc.g)()
          },
          padDestructive: !0,
          children: yC("homePage:backToGames")
        }) : (0, pC.jsx)(wc.V, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: zC ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            zC && (0, Gc.g)()
          },
          disabled: !FC,
          touchPressOn: "pointerup",
          children: yC("respawnPage:exitGame")
        })]
      })
    }
    zC(39981);
    var Sg = zC(43123),
      Pg = zC(43125),
      Wg = zC(39959),
      Vg = zC(39972);

    function ag(CC, FC) {
      if (null === CC || void 0 === CC || null === CC.watchingId || !CC.close) return null;
      const zC = void 0 === CC.viewedCrosshair ? null : (0, tz.c)(CC.viewedCrosshair);
      return {
        settings: null !== zC && void 0 !== zC ? zC : FC,
        gun: !0 === CC.holdsGun
      }
    }
    const Hg = (0, cC.memo)((function() {
      var CC;
      const {
        isTouchScreen: FC,
        clientEscMenuOptions: zC,
        scriptedCameraFacing: IC,
        crosshairShownOverride: wC,
        crosshairGameView: gC
      } = (0, PC.q)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), yC = (0, WC.l)("gunshotOrigin"), kC = (0, cC.useRef)(null), vC = (0, cC.useRef)(!1), [nC, MC] = (0, cC.useState)(Rg);
      (0, GC.d)("cameraZoomSet", MC), (0, cC.useEffect)((() => {
        MC(Rg())
      }), []);
      const NC = (0, rC.k)("heldItemAim"),
        iC = (0, Jz.j)(),
        tC = (0, WC.l)("_spectatorHud"),
        JC = null !== (CC = null === tC || void 0 === tC ? void 0 : tC.watchingId) && void 0 !== CC ? CC : null,
        fC = !0 === (null === tC || void 0 === tC ? void 0 : tC.close),
        UC = null === tC || void 0 === tC ? void 0 : tC.viewedCrosshair,
        SC = null === tC || void 0 === tC ? void 0 : tC.holdsGun,
        VC = (0, cC.useMemo)((() => ag({
          watchingId: JC,
          close: fC,
          viewedCrosshair: UC,
          holdsGun: SC
        }, iC)), [JC, fC, UC, SC, iC]),
        aC = null === VC ? NC.gun : VC.gun,
        HC = null === VC ? iC : VC.settings,
        RC = (0, cC.useRef)(HC);
      RC.current = HC;
      const OC = (0, cC.useRef)(!0);
      OC.current = null === VC;
      const [bC, xC] = (0, cC.useState)(!1);
      (0, cC.useEffect)((() => (0, Pg.f)("crosshairAccuracy", Dg)), []), (0, GC.d)("mouseState", (CC => {
        var FC;
        let {
          isDown: zC
        } = CC;
        const IC = zC && OC.current;
        vC.current = IC, null === (FC = kC.current) || void 0 === FC || FC.call(kC, IC), "shapes" === RC.current.style && xC(IC)
      }));
      const ZC = (0, Wg.f)(FC, zC.touchActionButtons),
        EC = (0, Sg.b)(gC, wC);
      if (null !== VC) {
        if (!1 === EC) return null
      } else {
        if (!(null !== EC && void 0 !== EC ? EC : (0, Sg.i)(NC, nC > 1, ZC, yC))) return null;
        if ("movement" === IC || "cursor" === IC) return null
      }
      return (0, pC.jsxs)(pC.Fragment, {
        children: [aC && (0, pC.jsx)(hg, {
          custom: HC.forGuns && "shapes" === HC.style ? HC : null,
          touch: FC,
          watched: null !== VC
        }), !aC && (0, pC.jsx)(Vg.b, {
          settings: HC,
          touch: FC,
          pressRef: kC,
          pressed: "shapes" === HC.style ? bC : vC.current
        })]
      })
    }));

    function Rg() {
      return NC.gameBridge.lookup("cameraZoom", null)
    }
    const Og = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      bg = {
        current: null
      },
      xg = {
        current: null
      };
    let Zg = 0,
      Eg = 0,
      Qg = !1;

    function Dg(CC) {
      Eg = CC, Og[0].current || bg.current || xg.current ? dg(ug()) : Zg = CC
    }

    function ug() {
      return Qg ? 0 : Eg
    }

    function qg(CC) {
      return ((0, Sg.f)(CC) - (0, Sg.f)(0)) * window.innerHeight / 100
    }

    function dg(CC) {
      var FC;
      if (null === (FC = xg.current) || void 0 === FC || FC.call(xg, qg(CC)), Og[0].current) {
        const FC = `${(0,Sg.f)(CC)}vh`;
        Og[0].current.style.transform = `translateX(calc(0px - ${FC}))`, Og[1].current.style.transform = `translateX(calc(0px + ${FC}))`, Og[2].current.style.transform = `translateY(calc(0px - ${FC}))`, Og[3].current.style.transform = `translateY(calc(0px + ${FC}))`
      }
      bg.current && (bg.current.style.filter = `blur(${Math.round(CC/10)}px)`)
    }

    function hg(CC) {
      let {
        custom: FC,
        touch: zC,
        watched: IC
      } = CC;
      const wC = (0, GC.g)("aimingOverlay", "none"),
        gC = "1.2vh",
        yC = "0.3vh";
      (0, cC.useEffect)((() => {
        Zg && !Qg && dg(Zg)
      }), []);
      const kC = (0, cC.useRef)(null !== FC),
        vC = (0, cC.useRef)(!1);
      return (0, cC.useLayoutEffect)((() => {
        var CC;
        (Qg = IC, FC) ? null === (CC = xg.current) || void 0 === CC || CC.call(xg, qg(ug())): (kC.current || IC || vC.current) && dg(ug());
        kC.current = null !== FC, vC.current = IC
      }), [FC, IC]), (0, cC.useLayoutEffect)((() => () => {
        Qg = !1
      }), []), (0, pC.jsxs)(pC.Fragment, {
        children: ["sniper" === wC && (0, pC.jsxs)("div", {
          ref: bg,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, pC.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, pC.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, pC.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, pC.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, pC.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === wC ? 0 : 1
          },
          children: [FC && (0, pC.jsx)(Vg.b, {
            settings: FC,
            touch: zC,
            spreadRef: xg
          }), !FC && (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gC,
                height: yC,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Og[0]
            }), (0, pC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gC,
                height: yC,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Og[1]
            }), (0, pC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: yC,
                height: gC,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Og[2]
            }), (0, pC.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: yC,
                height: gC,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Og[3]
            })]
          })]
        })]
      })
    }
    const Tg = [{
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
      Bg = [{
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
      Xg = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      mg = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Lg = (0, cC.memo)((function() {
        const CC = (0, cC.useRef)(null),
          FC = (0, cC.useRef)(null);

        function zC(zC) {
          var IC;
          let {
            gC: wC,
            screenPos: cC
          } = zC;
          const gC = CC.current;
          null === (IC = FC.current) || void 0 === IC || IC.cancel(), gC.classList.remove("HitmarkerCrit"), cC ? (gC.style.left = `${cC.x}%`, gC.style.top = `${cC.y}%`) : (gC.style.left = "50%", gC.style.top = "50%"), gC.style.rotate = 16 * (Math.random() - .5) + "deg", wC && gC.classList.add("HitmarkerCrit");
          const yC = gC.animate(wC ? Bg : Tg, wC ? mg : Xg);
          FC.current = yC, yC.onfinish = () => {
            gC.classList.remove("HitmarkerCrit")
          }
        }
        return (0, GC.d)("localGunHitmarker", (CC => {
          let {
            gC: FC
          } = CC;
          zC({
            gC: FC
          })
        })), (0, GC.d)("yourAttackHit", (CC => {
          let {
            gC: FC,
            screenPos: IC
          } = CC;
          zC({
            gC: FC,
            screenPos: PC.b.get("isTouchScreen") ? IC : void 0
          })
        })), (0, GC.d)("sendHitmarker", (CC => {
          let {
            gC: FC,
            screenPos: IC
          } = CC;
          zC({
            gC: FC,
            screenPos: IC
          })
        })), (0, GC.d)("replayHitmarker", (CC => {
          let {
            gC: FC,
            screenPos: IC
          } = CC;
          zC({
            gC: FC,
            screenPos: IC
          })
        })), (0, pC.jsxs)("div", {
          ref: CC,
          className: "Hitmarker",
          children: [(0, pC.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pC.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pC.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pC.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var lg = zC(13803);

    function eg() {
      const CC = (0, cC.useRef)(!0);
      return (0, GC.d)("localBlockMined", (() => {
        iI.h.play("blockMined")
      })), (0, GC.d)("yourAttackHit", (0, lg.h)((() => {
        iI.h.play("hitLanded")
      }))), (0, GC.d)("localGunHitmarker", (() => {
        iI.h.play("hitLanded")
      })), (0, GC.d)("damagedByOtherPlayer", (0, lg.h)((() => {
        iI.h.play("damageTaken")
      }))), (0, rC.e)("localPlayerAliveSet", (FC => {
        !FC && CC.current && iI.h.play("death"), CC.current = FC
      })), null
    }
    var sg = zC(5182),
      jg = zC.n(sg),
      Kg = zC(2814),
      Yg = zC(2799),
      rg = zC(7106),
      Ag = zC(40069),
      og = zC(2365);
    const Cy = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      Fy = Cy[4];

    function zy(CC, FC) {
      const {
        top: zC
      } = CC.getBoundingClientRect(), IC = [], wC = CC => {
        const FC = IC.filter((FC => FC <= CC));
        return FC.length > 0 ? Math.max(...FC) : null
      };
      for (const yC of null !== (cC = null === (gC = CC.querySelector(".TextFromServer")) || void 0 === gC ? void 0 : gC.children) && void 0 !== cC ? cC : []) {
        var cC, gC;
        for (const CC of yC.getClientRects()) {
          if (0 === CC.width) continue;
          const cC = CC.bottom - zC;
          if (cC > FC) return wC(cC - CC.height / 2);
          IC.push(cC)
        }
      }
      return wC(FC)
    }

    function Iy(CC) {
      const FC = parseFloat(getComputedStyle(document.documentElement).fontSize);
      return [...CC.querySelectorAll('.RightInfoRow[data-row="heading"], .RightInfoRow[data-row="own"]')].reduce(((CC, FC) => CC + FC.getBoundingClientRect().height), (parseFloat(getComputedStyle(CC).paddingTop) || 0) + .9 * FC)
    }

    function wy(CC, FC, zC) {
      CC.style[FC] !== zC && (CC.style[FC] = zC)
    }

    function cy(CC) {
      const FC = CC.querySelector(".RightInfoDivInner"),
        zC = CC.parentElement,
        IC = zC.parentElement;
      let wC = 0,
        cC = 0,
        gC = !1,
        yC = 0,
        kC = 0,
        GC = null,
        vC = 0,
        pC = 0,
        nC = 0,
        MC = "",
        NC = 0,
        iC = [],
        tC = null,
        JC = null,
        fC = null;
      const UC = () => FC.getBoundingClientRect().height,
        SC = FC => {
          wC = FC, CC.toggleAttribute("data-gaps", wC > 0), CC.toggleAttribute("data-tight", wC >= 2), CC.toggleAttribute("data-no-lead", wC >= 5), CC.toggleAttribute("data-no-gaps", wC >= 6), wC >= 2 ? CC.style.setProperty("--tight-line-height", String(Cy[wC])) : CC.style.removeProperty("--tight-line-height")
        },
        PC = () => FC.hasAttribute("data-ranks"),
        WC = () => {
          wC < 2 ? zC.style.removeProperty(PF.k) : zC.style.setProperty(PF.k, `${Math.max(0,cC-zC.offsetWidth)}px`)
        },
        VC = FC => {
          gC = FC, CC.toggleAttribute("data-scrolls", FC)
        },
        aC = () => {
          null !== GC && (clearTimeout(GC), GC = null), vC = 0
        },
        HC = () => {
          aC(), SC(0), VC(!1), mC(), zC.style.removeProperty(PF.k)
        },
        RC = () => {
          const CC = vC;
          0 !== CC ? (aC(), SC(CC), WC()) : HC()
        },
        OC = (FC, zC) => wC > 0 ? FC <= zC + .5 : FC <= zC + og.e || CC.scrollHeight <= CC.clientHeight + og.e,
        bC = CC => {
          const FC = wC;
          let zC = vC;
          for (; zC < FC && (SC(zC), !OC(UC(), CC)); zC++);
          SC(FC), zC !== FC ? (vC = zC, GC ??= setTimeout(RC, 1e4)) : aC()
        },
        xC = (FC, IC) => {
          gC || (pC = CC.offsetHeight - CC.clientHeight);
          const yC = IC - pC;
          if (OC(FC, yC)) return wC > 0 && bC(yC), FC;
          aC();
          let kC = FC;
          for (; !OC(kC, yC) && wC < (PC() ? 6 : 4);) wC + 1 === 2 && (cC = zC.offsetWidth), SC(wC + 1), WC(), kC = UC();
          return kC
        },
        ZC = FC => FC - (CC.getBoundingClientRect().top - zC.getBoundingClientRect().top),
        EC = CC => CC.isPinned && "heading" === CC.kind,
        QC = CC => CC.isPinned && !CC.isTopOnly,
        DC = zC => {
          const IC = parseFloat(getComputedStyle(FC).paddingTop) || 0;
          let wC = IC;
          const cC = [...FC.querySelectorAll(".RightInfoRow")].map((CC => {
              const {
                height: FC
              } = CC.getBoundingClientRect(), zC = {
                element: CC,
                kind: CC.dataset.row,
                top: wC,
                height: FC,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return wC += FC, zC
            })),
            gC = CC => cC.filter((FC => FC.kind === CC)),
            yC = gC("heading"),
            kC = gC("own"),
            GC = 1 === yC.length,
            vC = CC.classList.contains("NoBackground") ? [] : [...GC || PC() ? [...kC, ...yC] : [...yC, ...kC], ...gC("clock")];
          let pC = zC - (PC() ? IC : 2 * uC(cC));
          for (const CC of vC) {
            const {
              needs: FC
            } = CC.element.dataset, zC = cC.filter((zC => void 0 !== FC && zC.kind === FC && zC.top < CC.top)), IC = [CC, ...zC.slice(-1)].filter((CC => {
              let {
                isPinned: FC
              } = CC;
              return !FC
            })), wC = IC.reduce(((CC, FC) => CC + FC.height), 0);
            if (wC <= pC) {
              for (const CC of IC) CC.isPinned = !0;
              pC -= wC
            }
          }
          GC && (yC[0].isTopOnly = !kC.some((CC => CC.isPinned && CC.top > yC[0].top)));
          let nC = 0;
          for (const CC of cC) CC.above = nC, nC += EC(CC) ? CC.height : 0;
          let MC = 0;
          for (const CC of [...cC].reverse()) CC.below = MC, MC += QC(CC) ? CC.height : 0;
          return cC
        },
        uC = CC => {
          var FC;
          const zC = CC.filter((CC => {
            let {
              kind: FC
            } = CC;
            return "text" === FC
          })).map((CC => {
            let {
              height: FC
            } = CC;
            return FC
          })).sort(((CC, FC) => CC - FC));
          return null !== (FC = zC[Math.floor(zC.length / 2)]) && void 0 !== FC ? FC : 0
        },
        qC = (FC, zC) => FC.find((FC => !QC(FC) && FC.top + FC.height > zC + CC.clientHeight - FC.below + 1)),
        dC = FC => {
          var zC;
          if (JC = null, null === tC) return;
          const IC = qC(FC, tC),
            wC = IC ? tC + CC.clientHeight - IC.below - IC.top : 0;
          if (!IC || wC <= 1) return;
          const cC = null !== (zC = zy(IC.element, wC + .5)) && void 0 !== zC ? zC : 0;
          wC - cC < 2 * uC(FC) && (JC = {
            element: IC.element,
            clip: IC.height - cC
          })
        },
        hC = () => null !== tC && Math.abs(CC.scrollTop - tC) <= 1 ? tC : CC.scrollTop,
        TC = () => {
          var CC;
          const FC = gC && hC() === tC ? JC : null;
          fC && fC !== (null === FC || void 0 === FC ? void 0 : FC.element) && wy(fC, "clipPath", ""), FC && wy(FC.element, "clipPath", `inset(0px 0px ${FC.clip.toFixed(1)}px)`), fC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.element) && void 0 !== CC ? CC : null
        },
        BC = () => {
          XC(), TC()
        },
        XC = () => {
          if (0 === iC.length) return;
          const {
            scrollTop: FC,
            clientHeight: zC
          } = CC;
          for (const CC of iC) {
            const IC = EC(CC) && CC.top < FC + CC.above - 1,
              wC = QC(CC) && CC.top + CC.height > FC + zC - CC.below + 1;
            CC.element.toggleAttribute("data-displaced", IC || wC)
          }
        },
        mC = () => {
          var zC, cC;
          const yC = .9 * nC,
            kC = gC ? ZC(IC.getBoundingClientRect().height) - yC : 0;
          NC = kC;
          const GC = gC ? DC(kC) : [],
            vC = null !== (zC = null === (cC = GC[0]) || void 0 === cC ? void 0 : cC.top) && void 0 !== zC ? zC : 0,
            pC = GC.reduce(((CC, FC) => CC + (FC.isPinned ? FC.height : 0)), 0);
          let MC = PC() && pC > 0 ? vC + pC : 0,
            JC = MC;
          for (const CC of GC) {
            const FC = CC.top + CC.height + CC.below;
            if (FC > kC) {
              const FC = zy(CC.element, kC - CC.below - CC.top);
              null !== FC && (MC = CC.top + FC + CC.below, JC = MC);
              break
            }
            MC = FC, JC = "gap" === CC.kind || "none" === CC.kind ? JC : FC
          }
          const fC = (6 === wC ? Cy[wC] : Fy) * parseFloat(getComputedStyle(FC).fontSize),
            UC = gC && JC - vC < 2 * fC - .5 && kC - vC < 4 * fC;
          CC.toggleAttribute("data-no-room", UC);
          const SC = gC && MC >= kC / 2,
            WC = Math.floor(MC + yC);
          wy(CC, "maxHeight", SC ? `${WC}px` : "");
          const VC = SC ? FC.getBoundingClientRect().height - (WC - yC) : 0,
            aC = GC.find((CC => !EC(CC) && CC.height > 0 && CC.top - CC.above >= VC)),
            HC = SC && aC ? aC.top - aC.above - VC : 0;
          wy(FC, "marginBottom", HC > 0 && HC < 2 * uC(GC) ? `${HC.toFixed(1)}px` : ""), iC = GC.filter((CC => CC.isPinned));
          for (const CC of FC.querySelectorAll("[data-pinned]")) iC.some((FC => FC.element === CC)) || (CC.removeAttribute("data-pinned"), CC.removeAttribute("data-displaced"), wy(CC, "top", ""), wy(CC, "bottom", ""));
          for (const CC of iC) CC.element.toggleAttribute("data-pinned", !0), wy(CC.element, "top", EC(CC) ? `${CC.above}px` : ""), wy(CC.element, "bottom", QC(CC) ? `${CC.below}px` : "");
          gC || (tC = null), dC(GC), BC()
        },
        LC = FC => {
          const {
            left: zC,
            right: IC,
            bottom: wC
          } = CC.getBoundingClientRect(), cC = FC.clientY >= wC - 36 && Math.abs(FC.clientX - (zC + IC) / 2) <= 36, yC = FC.target instanceof Element && FC.target.closest(".ClickableIndividualText"), {
            clientHeight: kC,
            scrollHeight: GC
          } = CC, vC = hC();
          if (!gC || !cC || yC || vC + kC >= GC - og.e) return;
          (0, uF.r)();
          const pC = DC(NC),
            nC = qC(pC, vC),
            MC = nC ? nC.top - nC.above : 0;
          tC = Math.min(MC > vC + 2 ? MC : vC + kC / 2, GC - kC), dC(pC), CC.scrollTo({
            top: tC,
            behavior: "smooth"
          })
        },
        lC = () => {
          nC = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const CC = `${window.innerWidth} ${nC} ${PC()}`;
          CC !== MC && (MC = CC, yC = 0, HC());
          let FC = UC();
          const zC = ZC((0, dc.e)(IC).height);
          0 === FC || zC <= 0 || (FC === yC && zC === kC || (yC = FC, kC = zC, FC = xC(FC, zC)), VC(!OC(FC, ZC(IC.getBoundingClientRect().height) - pC)), mC())
        },
        eC = new ResizeObserver(lC);
      eC.observe(FC), eC.observe(zC), eC.observe(IC);
      let sC = 0;
      const jC = new MutationObserver((() => {
        gC && (cancelAnimationFrame(sC), sC = requestAnimationFrame(mC))
      }));
      return jC.observe(FC, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), jC.observe(CC, {
        attributeFilter: ["class"]
      }), CC.addEventListener("click", LC), CC.addEventListener("scroll", BC, {
        passive: !0
      }), {
        layout: lC,
        clear: () => {
          CC.removeEventListener("click", LC), CC.removeEventListener("scroll", BC), eC.disconnect(), jC.disconnect(), cancelAnimationFrame(sC), HC()
        }
      }
    }
    const gy = jC._c ? 7e7 : 7e3,
      yy = jg()("#ffffff").alpha(.5).string();

    function ky(CC) {
      const FC = (0, rg.e)(CC);
      return void 0 !== FC && "Gun" === (0, Ag.itemTypeOf)(FC)
    }

    function Gy(CC) {
      if (!CC) return console.error(`Killfeed colour was ${CC}`), null;
      try {
        return jg()(CC)
      } catch {
        return console.warn(`Killfeed colour ${CC} is not a colour`), null
      }
    }

    function vy(CC) {
      return (0, lg.d)(CC.id, (() => CC.local))
    }
    const py = "MeasuringRows",
      ny = "NoRoom";

    function My(CC) {
      const FC = CC.closest(".RightElements"),
        zC = null === FC || void 0 === FC ? void 0 : FC.querySelector(".RightInfoDivContainer"),
        IC = null === zC || void 0 === zC ? void 0 : zC.querySelector(".RightInfoDivInner[data-ranks]");
      if (!FC || !zC || !IC) return 0;
      const wC = FC.getBoundingClientRect().bottom - parseFloat(getComputedStyle(FC).paddingBottom);
      return Math.max(0, zC.getBoundingClientRect().top + Iy(IC) - wC)
    }

    function Ny(CC) {
      return (parseFloat(getComputedStyle(CC[0]).marginTop) || 0) + (parseFloat(getComputedStyle(CC.at(-1)).marginBottom) || 0)
    }

    function iy(CC) {
      const [FC, zC] = (0, cC.useState)(0), IC = (0, cC.useCallback)((CC => {
        const FC = () => {
            var FC, IC, wC, cC;
            CC.classList.add(py);
            const gC = [...CC.querySelectorAll(":scope > .IndividualKillWrapper")],
              yC = gC.map((CC => CC.getBoundingClientRect()));
            let kC = yC.length > 0 ? My(CC) : 0;
            const GC = kC > 0 ? Ny(gC) : 0;
            CC.classList.remove(py);
            const vC = Math.max(0, yC.findIndex((CC => {
                let {
                  top: FC,
                  bottom: zC
                } = CC;
                return zC > FC
              }))),
              pC = null !== (FC = null === (IC = yC[vC]) || void 0 === IC ? void 0 : IC.top) && void 0 !== FC ? FC : 0,
              nC = null !== (wC = null === (cC = yC.at(-1)) || void 0 === cC ? void 0 : cC.bottom) && void 0 !== wC ? wC : 0;
            kC > nC - pC + GC && (kC = 0);
            const MC = [];
            let NC = 1 / 0,
              iC = -1 / 0;
            for (let CC = yC.length - 1; CC >= 0; CC--) NC = Math.min(NC, yC[CC].left), iC = Math.max(iC, yC[CC].right), MC[CC] = {
              left: NC,
              right: iC
            };
            let tC = vC;
            for (; tC < yC.length;) {
              const CC = yC[tC].top - pC;
              if (CC < kC) {
                tC++;
                continue
              }
              const FC = (0, PF.p)(MC[tC].left, MC[tC].right, pC);
              if (null === FC || nC - CC <= FC - PF.g) break;
              tC++
            }
            zC(tC)
          },
          IC = document.querySelector(hc.o),
          wC = new ResizeObserver(FC);
        return IC && wC.observe(IC), FC(), {
          layout: FC,
          clear: () => {
            wC.disconnect(), zC(0)
          }
        }
      }), []), wC = (0, PF.z)(CC, IC);
      return (0, cC.useLayoutEffect)((() => {
        wC()
      })), (0, GC.d)(hc.h, wC), FC
    }
    const ty = (0, cC.memo)((function() {
        const {
          t: CC
        } = (0, aC.D)(), FC = (0, cC.useRef)([]), zC = (0, mC.e)(), [IC, wC] = (0, cC.useState)(null), gC = iy(IC), {
          isTouchScreen: kC
        } = (0, PC.q)(["isTouchScreen"]), vC = (0, Az.c)("experimentalNewHud") && kC;
        (0, GC.d)(GF.i, zC), (0, rC.e)("kill", (function(IC) {
          var wC, cC, gC, yC, kC, GC, vC, pC, nC, MC;
          const {
            killer: iC,
            victim: tC,
            withItem: JC,
            killstreak: fC
          } = IC, UC = FC.current;
          if (UC.length >= 3) {
            const CC = UC.shift();
            clearTimeout(CC.timeout)
          }
          const SC = NC.gameBridge.latest("hiddenPlayerNames"),
            PC = (0, GF.l)(),
            WC = Gy(iC.colour),
            VC = Gy(tC.colour),
            aC = {
              deadName: Mc(tC, CC),
              killerName: Mc(iC, CC),
              isFriend: {
                killer: (0, Kg.c)(iC.realName, SC),
                dead: (0, Kg.c)(tC.realName, SC)
              },
              withItem: JC,
              wasHeadshot: null !== iC.id && null !== tC.id && null !== (wC = null === PC || void 0 === PC || null === (cC = PC.headshot) || void 0 === cC ? void 0 : cC.call(PC, iC.id, tC.id)) && void 0 !== wC && wC,
              killstreakLabel: fC >= 2 && null !== (gC = null === PC || void 0 === PC || null === (yC = PC.streakLabel) || void 0 === yC ? void 0 : yC.call(PC, fC)) && void 0 !== gC ? gC : null,
              killstreak: fC,
              isLocal: vy(iC) || vy(tC),
              timeout: setTimeout((() => {
                UC.shift(), zC()
              }), gy),
              reactId: `${null!==(kC=iC.id)&&void 0!==kC?kC:iC.shownName}|${null!==(GC=tC.id)&&void 0!==GC?GC:tC.shownName}|${Date.now()}`,
              kill: IC,
              arrivedAt: performance.now(),
              killerBackground: null !== (vC = null === WC || void 0 === WC ? void 0 : WC.alpha(.5).string()) && void 0 !== vC ? vC : yy,
              deadBackground: null !== (pC = null === VC || void 0 === VC ? void 0 : VC.alpha(.5).string()) && void 0 !== pC ? pC : yy,
              killerColour: null !== (nC = null === WC || void 0 === WC ? void 0 : WC.string()) && void 0 !== nC ? nC : null,
              deadColour: null !== (MC = null === VC || void 0 === VC ? void 0 : VC.string()) && void 0 !== MC ? MC : null
            };
          UC.push(aC), zC()
        })), (0, cC.useEffect)((() => {
          const CC = FC.current;
          return () => {
            for (; CC.length > 0;) {
              const {
                timeout: FC
              } = CC.pop();
              clearTimeout(FC)
            }
          }
        }), []);
        const nC = (0, GF.l)(),
          MC = new Set(FC.current.slice(0, gC).map((CC => {
            let {
              reactId: FC
            } = CC;
            return FC
          })));
        return (0, pC.jsx)("div", {
          ref: wC,
          className: yC()("Killfeed", {
            TouchLarge: vC
          }),
          children: FC.current.map((CC => {
            var FC, zC, IC;
            let {
              kill: wC,
              arrivedAt: cC,
              deadName: gC,
              killerName: kC,
              withItem: GC,
              wasHeadshot: vC,
              killstreak: NC,
              killstreakLabel: iC,
              isLocal: tC,
              killerBackground: JC,
              deadBackground: fC,
              killerColour: UC,
              deadColour: SC,
              reactId: PC,
              isFriend: WC
            } = CC;
            const VC = null !== (FC = null === nC || void 0 === nC || null === (zC = nC.mark) || void 0 === zC ? void 0 : zC.call(nC, wC, cC)) && void 0 !== FC ? FC : null;
            return (0, pC.jsxs)(zc.d, {
              level: 3,
              className: yC()("IndividualKillWrapper SmallTextLight", null === VC || void 0 === VC ? void 0 : VC.className, {
                Local: tC,
                [ny]: MC.has(PC)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${JC} calc(100% - 10rem), ${fC} 100%)`,
                "--killfeedKillerColour": null !== UC && void 0 !== UC ? UC : void 0,
                "--killfeedDeadColour": null !== SC && void 0 !== SC ? SC : void 0
              },
              children: [NC >= 2 && null === iC && (0, pC.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, jC.E)(NC)
              }), (0, pC.jsx)("div", {
                className: "KillfeedKillerName",
                children: kC
              }), WC.killer && (0, pC.jsx)(Yg.e, {}), null !== iC && (0, pC.jsx)("div", {
                className: "KillfeedKillstreak",
                children: iC
              }), (0, pC.jsx)("div", {
                className: yC()("KillfeedItem", {
                  Gun: ky(GC)
                }),
                children: (0, pC.jsx)(qC.b, {
                  itemName: GC,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), vC ? (0, pC.jsx)(TC.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === VC || void 0 === VC ? void 0 : VC.tag) && (0, pC.jsx)("div", {
                className: "KillfeedTag",
                children: VC.tag
              }), (0, pC.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (IC = null === VC || void 0 === VC ? void 0 : VC.victimName) && void 0 !== IC ? IC : gC
              }), WC.dead && (0, pC.jsx)(Yg.e, {})]
            }, PC)
          }))
        })
      })),
      Jy = [fy()];

    function fy() {
      return {
        source: null,
        direction: null,
        xzC: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Uy(CC) {
      return Jy.find((FC => null !== FC.source && FC.source === CC))
    }

    function Sy(CC) {
      var FC;
      const zC = null !== (FC = Uy(CC)) && void 0 !== FC ? FC : Jy.find((CC => null === CC.source));
      if (zC) return zC;
      const IC = {
        source: null,
        direction: null,
        xzC: null,
        timeout: void 0,
        writtenAngle: null
      };
      return Jy.push(IC), IC
    }

    function Py(CC) {
      clearTimeout(CC.timeout), CC.source = null, CC.direction = null, CC.writtenAngle = null, CC.xzC && (CC.xzC.style.rotate = "")
    }
    const Wy = (0, cC.memo)((function() {
      const [, CC] = (0, cC.useReducer)((CC => CC + 1), 0);

      function FC(FC) {
        let {
          kI: zC,
          direction: IC
        } = FC;
        const wC = zC || "nonDirectional",
          cC = Sy(wC);
        clearTimeout(cC.timeout), cC.source = wC, cC.direction = IC, cC.timeout = setTimeout((() => {
          Py(cC), CC()
        }), 800), CC()
      }
      return (0, GC.d)("damagedByOtherPlayer", FC), (0, GC.d)("replayDamage", (CC => {
        let {
          direction: zC
        } = CC;
        FC({
          kI: null,
          direction: zC
        })
      })), (0, rC.e)("kill", (FC => {
        let {
          killer: zC,
          victim: IC
        } = FC;
        const wC = (0, lg.d)(zC.id, (() => zC.local)) && Uy(IC.id);
        wC && (Py(wC), CC())
      })), (0, cC.useEffect)((() => {
        const CC = (0, Pg.f)("turnDamageIndicators", Vy);
        return () => {
          CC(), Jy.forEach(Py)
        }
      }), []), (0, pC.jsx)("div", {
        className: "DirectionalDamage",
        children: Jy.map(((CC, FC) => (0, pC.jsx)("div", {
          ref: FC => {
            CC.xzC = FC
          },
          className: yC()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, JF.C)(CC.direction),
            DamageIndicatorIdle: null === CC.source
          })
        }, FC)))
      })
    }));

    function Vy(CC) {
      for (const FC of Jy) {
        if (null === FC.source || (0, JF.C)(FC.direction)) continue;
        const zC = FC.direction - CC;
        zC !== FC.writtenAngle && (FC.writtenAngle = zC, FC.xzC.style.rotate = `${zC}rad`)
      }
    }
    var ay = zC(43134),
      Hy = zC(43143);
    const Ry = 20 * Math.PI / 180,
      Oy = new Map,
      by = 25 * Math.PI / 180,
      xy = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        xzC: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Zy = null,
      Ey = null,
      Qy = [];

    function Dy(CC, FC, zC, IC) {
      const wC = FC.width / 3.8,
        cC = (IC ? .7 : .35) * wC + 1,
        gC = (IC ? .175 : .1) * wC + 1,
        yC = FC.width / 2 - gC,
        kC = Math.sin(CC),
        GC = Math.cos(CC),
        vC = FC.left + FC.width / 2 + kC * yC,
        pC = FC.top + FC.height / 2 - GC * yC,
        nC = Math.abs(GC) * cC + Math.abs(kC) * gC,
        MC = Math.abs(kC) * cC + Math.abs(GC) * gC;
      return zC.some((CC => vC + nC > CC.left - 2 && vC - nC < CC.right + 2 && pC + MC > CC.top - 2 && pC - MC < CC.bottom + 2))
    }

    function uy(CC) {
      const FC = "combat" === CC.kind || "explosion" === CC.kind,
        zC = null !== Ey && null !== CC.writtenAngle && Dy(CC.writtenAngle, Ey, Qy, FC);
      zC !== CC.away && CC.xzC && (CC.away = zC, CC.xzC.classList.toggle("SoundCueAway", zC))
    }
    let qy = 0;

    function dy(CC) {
      var FC;
      clearTimeout(CC.timeout), null === (FC = CC.fade) || void 0 === FC || FC.cancel(), CC.fade = null, CC.kind = null, CC.writtenAngle = null, CC.away = !1, CC.xzC && (CC.xzC.className = "SoundCue SoundCueIdle", CC.xzC.style.rotate = "")
    }

    function hy(CC, FC) {
      const zC = xy.find((zC => zC.kind === CC && Math.abs((0, ay.D)(zC.direction, FC)) < by));
      if (zC) return zC;
      const IC = xy.find((CC => null === CC.kind));
      return IC || xy.reduce(((CC, FC) => FC.shownAt < CC.shownAt ? FC : CC))
    }

    function Ty(CC, FC) {
      var zC, IC, wC;
      const cC = performance.now();
      if (Math.abs((0, ay.D)(qy, FC)) < Ry || cC - (null !== (zC = Oy.get(CC)) && void 0 !== zC ? zC : -1 / 0) < 250) return;
      Oy.set(CC, cC), null === (IC = Zy) || void 0 === IC || IC();
      const gC = hy(CC, FC),
        yC = gC.xzC;
      yC && (clearTimeout(gC.timeout), null === (wC = gC.fade) || void 0 === wC || wC.cancel(), gC.kind = CC, gC.direction = FC, gC.shownAt = cC, yC.className = `SoundCue SoundCue-${CC}`, gC.away = !1, By(gC, qy), uy(gC), gC.fade = yC.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), gC.timeout = setTimeout((() => {
        dy(gC)
      }), 1200))
    }

    function By(CC, FC) {
      const zC = CC.direction - FC;
      zC !== CC.writtenAngle && CC.xzC && (CC.writtenAngle = zC, CC.xzC.style.rotate = `${zC}rad`, uy(CC))
    }

    function Xy(CC) {
      qy = CC;
      for (const FC of xy) null !== FC.kind && By(FC, CC)
    }
    const my = (0, cC.memo)((function() {
        const CC = (0, cC.useRef)(null);
        return (0, cC.useEffect)((() => {
          const FC = CC.current,
            zC = () => {
              const {
                anywhere: CC,
                boxes: zC
              } = (0, qw.d)();
              FC.classList.toggle("SoundDirectionsHidden", CC), Ey = FC.getBoundingClientRect(), Qy = zC;
              for (const FC of xy) uy(FC)
            };
          let IC = 0;
          zC(), Zy = zC;
          const wC = (0, bF.n)((() => {
              cancelAnimationFrame(IC), IC = requestAnimationFrame((() => {
                IC = requestAnimationFrame(zC)
              }))
            })),
            cC = (0, qw.h)(zC),
            gC = new ResizeObserver(zC);
          return gC.observe(FC), () => {
            gC.disconnect(), cC(), wC(), cancelAnimationFrame(IC), Zy = null, Ey = null, Qy = []
          }
        }), []), (0, cC.useEffect)((() => {
          const CC = (0, Pg.f)("turnSoundCues", Xy),
            FC = (0, Hy.b)(Ty);
          return () => {
            FC(), CC(), xy.forEach(dy), Oy.clear()
          }
        }), []), (0, pC.jsx)("div", {
          ref: CC,
          className: "SoundDirections",
          children: xy.map(((CC, FC) => (0, pC.jsx)("div", {
            ref: FC => {
              CC.xzC = FC
            },
            className: "SoundCue SoundCueIdle"
          }, FC)))
        })
      })),
      Ly = (0, cC.memo)((function() {
        const {
          clientEscMenuOptions: CC
        } = (0, PC.q)(["clientEscMenuOptions"]);
        return CC.showSoundDirections ? (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)(my, {}), (0, pC.jsx)(ly, {})]
        }) : null
      })),
      ly = (0, cC.memo)((function() {
        const [CC, FC] = (0, cC.useState)((() => {
          var CC;
          return null === (CC = NC.gameBridge.latest("localPlayerAlive")) || void 0 === CC || CC
        }));
        return (0, rC.e)("localPlayerAliveSet", FC), (0, qw.g)(!CC), null
      }));
    var ey = zC(42369);
    const sy = (0, cC.memo)((function() {
      const {
        clientEscMenuOptions: CC
      } = (0, PC.q)(["clientEscMenuOptions"]), FC = CC.showTeamSymbols;
      return (0, cC.useEffect)((() => {
        (0, ey.e)(FC)
      }), [FC]), null
    }));
    var jy = zC(7219),
      Ky = zC(43151),
      Yy = zC(1701);
    const ry = {},
      Ay = (0, cC.memo)((function() {
        const CC = (0, cC.useRef)({}),
          [, FC] = (0, cC.useReducer)((CC => CC + 1), 0);
        (0, GC.d)("setDirectionArrow", (zC => {
          let {
            id: IC,
            position: wC,
            style: cC,
            text: gC,
            Kz: yC
          } = zC;
          const kC = CC.current,
            GC = cC || ry,
            vC = gC,
            pC = kC[IC];
          if (!pC) return kC[IC] = {
            position: wC,
            style: GC,
            text: vC,
            shouldShowDistance: yC,
            xzC: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void FC();
          const nC = !hw()(pC.style, GC) || !hw()(pC.text, vC) || pC.shouldShowDistance !== yC;
          pC.position = wC, pC.style = GC, pC.text = vC, pC.shouldShowDistance = yC, nC && FC()
        })), (0, GC.d)("clearDirectionArrow", (zC => {
          let {
            id: IC
          } = zC;
          const wC = CC.current;
          if (null === IC)
            for (const CC in wC) delete wC[CC];
          else delete wC[IC];
          FC()
        })), (0, cC.useEffect)((() => {
          const FC = CC.current,
            zC = (0, Yy.pb)((() => {
              Ck(FC)
            }));
          return () => {
            zC();
            for (const CC in FC) delete FC[CC]
          }
        }), []);
        const zC = CC.current;
        return (0, pC.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(zC).map((CC => {
            var FC;
            let [IC, wC] = CC;
            const cC = null !== (FC = (0, KC.xc)(wC.style)) && void 0 !== FC ? FC : "#ffffff";
            return (0, pC.jsxs)("div", {
              ref: CC => {
                zC[IC] && (zC[IC].xzC = CC)
              },
              className: "DirectionArrow",
              style: {
                fontSize: wC.style.fontSize,
                opacity: wC.style.opacity
              },
              children: [(0, pC.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: CC => {
                  zC[IC] && (zC[IC].chevronElement = CC)
                },
                children: [(0, pC.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, pC.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, pC.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, pC.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, pC.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: cC
                    }
                  }), (0, pC.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: cC
                    }
                  })]
                })]
              }), (0, pC.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: cC,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${cC}`
                }
              }), wC.text && (0, pC.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: cC,
                  fontWeight: wC.style.fontWeight,
                  fontStyle: wC.style.fontStyle
                },
                children: (0, pC.jsx)(vC.d, {
                  text: wC.text
                })
              }), wC.shouldShowDistance && (0, pC.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: CC => {
                  zC[IC] && (zC[IC].distanceElement = CC)
                },
                style: {
                  color: cC,
                  fontWeight: wC.style.fontWeight,
                  fontStyle: wC.style.fontStyle
                }
              })]
            }, IC)
          }))
        })
      })),
      oy = .5;

    function Ck(CC) {
      const FC = NC.gameBridge.lookup("localPos", null),
        zC = jy.c - oy,
        IC = (0, jy.k)() - oy;
      for (const wC in CC) {
        const cC = CC[wC];
        if (!cC.xzC) continue;
        const gC = NC.gameBridge.lookup("screenPos", cC.position),
          yC = gC.x - 50,
          kC = gC.y - 50;
        gC.x === cC.lastScreenX && gC.y === cC.lastScreenY || (cC.lastScreenX = gC.x, cC.lastScreenY = gC.y, cC.xzC.style.translate = `${gC.x}vw ${gC.y}vh`, cC.chevronElement && (cC.chevronElement.style.rotate = `${jC.e.fastATan2(kC,yC)}rad`));
        const GC = Math.abs(yC) < zC && Math.abs(kC) < IC;
        if (GC !== cC.onScreen && (cC.onScreen = GC, cC.xzC.classList.toggle("DirectionArrowOnScreen", GC)), cC.shouldShowDistance && cC.distanceElement) {
          const CC = cC.position[0] - FC[0],
            zC = cC.position[1] - FC[1],
            IC = cC.position[2] - FC[2],
            wC = Math.round(Math.sqrt(CC * CC + zC * zC + IC * IC));
          (-1 === cC.lastRenderedDist || (0, Ky.c)(wC, cC.lastRenderedDist, cC.lastDistUpdateTime)) && (cC.distanceElement.textContent = `${wC}m`, cC.lastRenderedDist = wC, cC.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
        }
      }
    }
    const Fk = (0, cC.memo)((function(CC) {
        let {
          isTouchScreen: FC
        } = CC;
        return (0, pC.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, pC.jsx)(ck, {}), FC && (0, pC.jsx)(Uw, {})]
        })
      })),
      zk = {
        readyForNext: 0,
        running: 1
      },
      Ik = 50;

    function wk(CC) {
      console.assert(CC.state.current === zk.readyForNext);
      const FC = CC.queue.current,
        zC = CC.foreground.current;
      if (FC.length > 0 && zC) {
        const {
          toFraction: IC,
          toDuration: wC
        } = FC.shift();
        CC.state.current = zk.running, zC.style.transition = `transform ${Math.max(wC-Ik,0)}ms linear`, zC.classList.remove("Complete"), CC.timeout.current = setTimeout((() => {
          zC.style.transform = `scaleX(${IC})`, CC.timeout.current = setTimeout((() => {
            1 === IC && zC.classList.add("Complete"), CC.state.current = zk.readyForNext, wk(CC)
          }), Math.max(wC - Ik, 0))
        }), Ik)
      }
    }

    function ck() {
      const CC = (0, cC.useRef)([]),
        FC = (0, cC.useRef)(zk.readyForNext),
        zC = (0, cC.useRef)(void 0),
        IC = (0, cC.useRef)(null),
        wC = (0, cC.useRef)({
          queue: CC,
          state: FC,
          timeout: zC,
          foreground: IC
        }),
        gC = (0, WC.f)("showProgressBar");
      if ((0, cC.useLayoutEffect)((() => (gC && FC.current === zk.readyForNext && wk(wC.current), () => {
          FC.current = zk.readyForNext, clearTimeout(zC.current), gC && (CC.current.length = 0)
        })), [gC]), (0, cC.useEffect)((() => (0, lg.o)((() => {
          clearTimeout(zC.current), FC.current = zk.readyForNext, CC.current.length = 0;
          const wC = IC.current;
          wC && (wC.style.transition = "none", wC.style.transform = "scaleX(0)", wC.classList.remove("Complete"))
        }))), []), (0, GC.d)("progressBarUpdate", (zC => {
          let {
            toFraction: IC,
            toDuration: cC
          } = zC;
          CC.current.push({
            toFraction: IC,
            toDuration: cC
          }), FC.current === zk.readyForNext && wk(wC.current)
        })), !gC) return null;
      return (0, pC.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, pC.jsx)("div", {
          className: "ProgressBarForeground",
          ref: IC,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const gk = /[([]you[)\]]/i,
      yk = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      kk = /^[\s>\xb7\u2022]/,
      Gk = /^\s*(\.{3}|\u2026)\s*$/,
      vk = /[\p{L}\p{N}_]/u,
      pk = /[+-]?\d+(?:[.,:/]\d+)*/g,
      nk = /^\d+$/,
      Mk = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function Nk() {
      return {
        said: [],
        counts: new Map
      }
    }

    function ik(CC) {
      return "object" === typeof CC && null !== CC && ("entityName" in CC || "translationKey" in CC)
    }

    function tk(CC) {
      if ("string" === typeof CC || ik(CC)) return CC;
      if ("object" !== typeof CC || null === CC) return "";
      if ((0, KC.Lb)(CC) || (0, KC.Ib)(CC) || "icon" in CC || "item" in CC) return null;
      const FC = CC.str;
      return "string" === typeof FC || ik(FC) ? FC : ""
    }

    function Jk(CC) {
      const FC = tk(CC);
      return "string" === typeof FC ? FC : null
    }

    function fk(CC) {
      var FC;
      const zC = tk(CC);
      if (null === zC || "string" === typeof zC) return [];
      if ("entityName" in zC) return [zC.entityName];
      return ("translationKey" in zC ? Object.values(null !== (FC = zC.params) && void 0 !== FC ? FC : {}) : []).flatMap((CC => "object" === typeof CC && null !== CC && "entityName" in CC ? [CC.entityName] : []))
    }

    function Uk(CC) {
      return CC.map((CC => {
        var FC;
        const zC = tk(CC);
        if ("string" === typeof zC) return zC;
        return ` ${(ik(zC)&&"translationKey"in zC?Object.values(null!==(FC=zC.params)&&void 0!==FC?FC:{}):[]).filter((CC=>"object"!==typeof CC)).join(" ")} `
      })).join("")
    }

    function Sk(CC) {
      return CC.flatMap((CC => {
        const FC = tk(CC);
        return ik(FC) && "translationKey" in FC ? [FC.translationKey] : []
      })).join(" ")
    }

    function Pk(CC, FC) {
      for (let wC = CC.indexOf(FC); - 1 !== wC && "" !== FC; wC = CC.indexOf(FC, wC + 1)) {
        var zC, IC;
        if (!vk.test(null !== (zC = CC[wC - 1]) && void 0 !== zC ? zC : "") && !vk.test(null !== (IC = CC[wC + FC.length]) && void 0 !== IC ? IC : "")) return !0
      }
      return !1
    }

    function Wk(CC) {
      return [...CC.matchAll(pk)].map((FC => {
        var zC;
        const [IC] = FC, wC = null !== (zC = FC.index) && void 0 !== zC ? zC : 0;
        return {
          number: IC,
          rest: CC.slice(0, wC) + "\ue000" + CC.slice(wC + IC.length)
        }
      }))
    }

    function Vk(CC) {
      return Mk.test(CC) ? CC.split(":").reduce(((CC, FC) => 60 * CC + Number(FC)), 0) : nk.test(CC) ? Number(CC) : NaN
    }

    function ak(CC, FC) {
      const zC = new Map;
      FC.forEach(((FC, IC) => {
        const wC = void 0 === CC.said[IC] || CC.said[IC] === FC ? [] : Wk(CC.said[IC]);
        Wk(FC).forEach(((FC, IC) => {
          var cC;
          let {
            number: gC,
            rest: yC
          } = FC;
          const kC = (null === (cC = wC[IC]) || void 0 === cC ? void 0 : cC.rest) === yC ? Vk(gC) - Vk(wC[IC].number) : 0,
            GC = -1 === kC ? "down" : 1 === kC ? "up" : CC.counts.get(yC);
          GC && zC.set(yC, GC)
        }))
      })), CC.said = FC, CC.counts = zC
    }

    function Hk(CC, FC) {
      let {
        counts: zC
      } = FC;
      const IC = Wk(CC).map((CC => {
        let {
          number: FC,
          rest: IC
        } = CC;
        return Mk.test(FC) ? "up" === zC.get(IC) ? 0 : /\([^)]*\uE000[^(]*\)/.test(IC) ? 2 : 3 : "down" === zC.get(IC) ? 1 : 0
      }));
      return Math.max(0, ...IC)
    }
    const Rk = /\bunranked\b/i;

    function Ok(CC) {
      return "object" === typeof CC && null !== CC && "icon" in CC && "string" === typeof CC.icon ? CC.icon : null
    }

    function bk(CC) {
      var FC;
      const [zC, IC, wC] = CC, cC = Ok(wC);
      if (null === cC || 0 === fk(zC).length || "-" !== (null === (FC = Jk(IC)) || void 0 === FC ? void 0 : FC.trim())) return {};
      const gC = "Damage Reduction" === cC && Rk.test(Uk(CC.slice(3)));
      return {
        hasRank: !0,
        ...gC && {
          isUnranked: gC
        }
      }
    }

    function xk(CC) {
      return 2 === CC.filter((CC => {
        var FC;
        let {
          kind: zC,
          pieces: [IC]
        } = CC;
        return "heading" === zC && (null === (FC = Ok(IC)) || void 0 === FC ? void 0 : FC.endsWith(" Bed"))
      })).length && CC.some((CC => {
        let {
          hasRank: FC
        } = CC;
        return FC
      }))
    }

    function Zk(CC) {
      const FC = [
        []
      ];
      for (const zC of CC) {
        const CC = Jk(zC);
        if (null === CC || !CC.includes("\n")) {
          FC[FC.length - 1].push(zC);
          continue
        }
        const IC = CC.split("\n");
        if (FC.length + IC.length > 200) return null;
        const wC = "string" === typeof zC ? null : zC;
        IC.forEach(((CC, zC) => {
          var cC;
          const gC = zC === IC.length - 1,
            yC = gC ? CC : `${CC}\n`;
          ("" !== yC || null !== wC && void 0 !== wC && null !== (cC = wC.style) && void 0 !== cC && cC.fontSize) && FC[FC.length - 1].push(wC ? {
            ...wC,
            str: yC
          } : yC), gC || FC.push([])
        }))
      }
      return FC[FC.length - 1].every((CC => "" === Jk(CC))) && FC.pop(), FC
    }

    function Ek(CC, FC, zC, IC, wC, cC) {
      const gC = CC.map((CC => CC.find((CC => "" !== Jk(CC))))),
        yC = gC.map(((CC, IC) => {
          var wC;
          return !zC[IC] && void 0 !== CC && (yk.test(FC[IC]) || kk.test(null !== (wC = Jk(CC)) && void 0 !== wC ? wC : ""))
        })),
        kC = gC.map(((CC, FC) => {
          const zC = void 0 === CC ? "" : tk(CC);
          return yC[FC] || ik(zC) && "entityName" in zC
        }));
      let GC = IC.lastIndexOf(!0),
        vC = GC;
      if (yC[GC])
        for (; yC[vC] || Gk.test(null !== (pC = FC[vC]) && void 0 !== pC ? pC : ""); vC--) {
          var pC;
          GC = IC[vC] ? vC : GC
        } else
          for (; vC >= 0 && !zC[vC] && !wC[vC];) vC--;
      const nC = zC[vC] ? -1 : vC,
        MC = kC.lastIndexOf(!0, vC);
      if (!kC[GC] || vC < 0 || -1 === MC) return {
        own: GC,
        title: nC
      };
      if (-1 !== nC) return {
        own: GC,
        title: nC,
        needs: nC === cC ? "clock" : "heading"
      };
      return cC > MC && cC < GC && FC[GC].trim() !== FC[IC.indexOf(!0)].trim() ? {
        own: GC,
        title: nC,
        needs: "clock"
      } : {
        own: -1,
        title: nC
      }
    }

    function Qk(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nk();
      const IC = Zk(CC);
      if (!IC) return ak(zC, []), [{
        kind: "text",
        pieces: CC
      }];
      const wC = IC.map((CC => CC.flatMap(fk))),
        cC = IC.map((CC => CC.every((CC => {
          var FC;
          return "" === (null === (FC = Jk(CC)) || void 0 === FC ? void 0 : FC.trim())
        })))),
        gC = IC.map(Uk),
        yC = gC.map((CC => FC.some((FC => Pk(CC, FC))))),
        kC = wC.findIndex((CC => CC.length > 0)),
        GC = IC.map(((CC, FC) => {
          var zC, IC;
          return !cC[FC] && 0 === wC[FC].length && (null !== (zC = null === (IC = wC[FC + 1]) || void 0 === IC ? void 0 : IC.length) && void 0 !== zC ? zC : 0) > 0 && (FC < kC || cC[FC - 1])
        })),
        vC = GC.indexOf(!0) === GC.lastIndexOf(!0),
        pC = GC.map(((CC, FC) => CC && !(vC && yC[FC]))),
        nC = gC.map(((CC, zC) => !pC[zC] && (gk.test(CC) || FC.some((CC => wC[zC].includes(CC)))))),
        MC = nC.includes(!0) ? nC : yC.map(((CC, FC) => CC && !pC[FC])),
        NC = IC.map(((CC, FC) => `${gC[FC]}\n${Sk(CC)}`));
      ak(zC, NC);
      const iC = NC.map(((CC, FC) => MC[FC] || wC[FC].length > 0 || yk.test(CC) ? 0 : Hk(CC, zC))),
        tC = Math.max(...iC),
        JC = tC > 0 ? iC.indexOf(tC) : -1,
        {
          own: fC,
          title: UC,
          needs: SC
        } = Ek(IC, gC, cC, MC, pC, JC),
        PC = cC.lastIndexOf(!1);
      return IC.map(((CC, FC) => cC[FC] ? {
        kind: FC > 0 && FC < PC && !cC[FC - 1] ? "gap" : "none",
        pieces: CC
      } : FC === fC ? {
        kind: "own",
        ...SC && {
          needs: SC
        },
        ...bk(CC),
        pieces: CC
      } : {
        kind: pC[FC] ? "heading" : FC === JC ? "clock" : FC === UC ? "heading" : "text",
        ...bk(CC),
        pieces: CC
      }))
    }

    function Dk(CC) {
      const [, FC] = (0, cC.useReducer)((CC => CC + 1), 0);
      return (0, GC.d)(GF.c, FC), (0, cC.useEffect)(FC, [FC]), (0, GF.o)() && null !== CC && xk(CC)
    }
    var uk = zC(5248);
    const qk = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function dk() {
      const CC = document.documentElement;
      return PI.M.map(SF.B).filter((FC => CC.classList.contains(FC)))
    }

    function hk(CC) {
      const FC = document.documentElement;
      return FC.classList.remove(...CC), () => {
        FC.classList.add(...CC)
      }
    }

    function Tk(CC, FC, zC) {
      const IC = document.documentElement,
        wC = IC.classList.contains((0, SF.E)("menu")),
        cC = IC.style.getPropertyValue((0, SF.M)("menu"));
      if (!wC && "" === cC) return CC.getBoundingClientRect().left;
      const gC = FC ? (0, uk.n)(FC) : () => {},
        yC = hk(zC);
      IC.classList.remove((0, SF.E)("menu")), IC.style.removeProperty((0, SF.M)("menu"));
      const kC = CC.getBoundingClientRect().left;
      return yC(), gC(), wC && IC.classList.add((0, SF.E)("menu")), "" !== cC && IC.style.setProperty((0, SF.M)("menu"), cC), kC
    }

    function Bk(CC) {
      if (dk().length > 0) return !0;
      const FC = CC.querySelector(uk.k);
      return null !== FC && (0, uk.q)(FC)
    }

    function Xk(CC) {
      const {
        isTouchScreen: FC
      } = (0, PC.q)(["isTouchScreen"]);
      (0, cC.useLayoutEffect)((() => {
        if (!FC) return;
        const zC = CC.current,
          IC = document.querySelector(`.${hc.J}`),
          wC = CC => {
            const FC = () => {
              const FC = CC.querySelector(uk.k),
                IC = dk();
              FC && (0, uk.D)(FC, IC.length > 0, (() => hk(IC)));
              const wC = `${Math.floor(Tk(CC,FC,IC)-zC.getBoundingClientRect().left-4)}px`;
              zC.style.getPropertyValue("--InGameHeaderMaxWidth") !== wC && zC.style.setProperty("--InGameHeaderMaxWidth", wC)
            };
            FC();
            const wC = new ResizeObserver(FC);
            wC.observe(CC), wC.observe(IC);
            const cC = (0, bF.n)(FC),
              gC = () => qk.map((CC => document.documentElement.style.getPropertyValue(CC))).join();
            let yC = gC();
            const kC = new MutationObserver((() => {
              const CC = gC();
              CC !== yC && (yC = CC, FC())
            }));
            kC.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const GC = (0, MC.o)(SF.i, FC),
              vC = new MutationObserver((() => {
                Bk(CC) && FC()
              }));
            return vC.observe(CC, {
              childList: !0,
              subtree: !0
            }), () => {
              wC.disconnect(), kC.disconnect(), vC.disconnect(), GC(), cC();
              const FC = CC.querySelector(uk.k);
              FC && (0, uk.n)(FC)
            }
          },
          cC = () => IC.querySelector(".TopRightIconsContainer"),
          gC = cC();
        let yC;
        if (gC) yC = wC(gC);
        else {
          const CC = new MutationObserver((() => {
            const FC = cC();
            FC && (CC.disconnect(), yC = wC(FC))
          }));
          CC.observe(IC, {
            childList: !0,
            subtree: !0
          }), yC = () => {
            CC.disconnect()
          }
        }
        return () => {
          yC(), zC.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [FC, CC])
    }
    var mk = zC(4198),
      Lk = zC(7398),
      lk = zC(2052),
      ek = zC(2239),
      sk = zC(2251),
      jk = zC(1479),
      Kk = zC(4096),
      Yk = zC(1880);
    const rk = new Set;

    function Ak() {
      const {
        gameEntrySource: CC,
        loadingOverlayVisible: FC
      } = (0, PC.q)(["gameEntrySource", "loadingOverlayVisible"]), zC = (0, rC.j)("connectedGame", (CC => (0, Kk.i)(CC) ? CC.lobbyName : null)), IC = (0, rC.k)("localPlayerAlive"), wC = (0, rC.j)("players", (CC => null !== CC.localId && void 0 !== CC.byId[CC.localId])), [gC, yC] = (0, cC.useState)(null);
      return !FC && IC && wC && null !== zC && gC !== zC && yC(zC), (0, cC.useEffect)((() => {
        if (!(0, Kk.k)(CC) || null === gC || gC !== zC || rk.has(gC)) return;
        const FC = setTimeout((() => {
          rk.add(gC), CG(gC).catch((CC => {
            console.error("Failed to offer the world's owner as a friend", CC)
          }))
        }), 2e4);
        return () => {
          clearTimeout(FC)
        }
      }), [CC, gC, zC]), null
    }
    async function CG(CC) {
      const FC = await jk.userContextManager.getCurrentUserContext();
      let zC;
      try {
        zC = (await lk.d.getWorldOwnerFriendOffer(FC)).owner
      } catch (cC) {
        return void console.warn("Couldn't ask who owns this world", cC)
      }
      if (!zC || (0, Kk.q)(zC.name, Date.now())) return;
      const IC = zC;
      FG(CC, (() => {
        (0, Kk.f)(ek.b.getSocialState().friends, IC.name) || ((0, Kk.m)(IC.name, Date.now()), sk.f.showWorldOwnerOffer(IC), (0, wC.reportAnalyticsClick)({
          id: "social.world_owner_offer",
          value: "shown"
        }))
      }))
    }

    function FG(CC, FC) {
      const zC = Date.now() + 6e5;
      let IC = Date.now(),
        wC = 0;
      const cC = () => {
        const gC = Date.now(),
          yC = NC.gameBridge.latest("connectedGame");
        yC.lobbyName !== CC || gC > zC || (null === yC.websocketUrl ? IC = 1 / 0 : IC === 1 / 0 && !PC.b.get("loadingOverlayVisible") && NC.gameBridge.latest("localPlayerAlive") && (IC = gC + 2e4), wC = gC < IC || !NC.gameBridge.latest("localPlayerAlive") || PC.b.get("isUiHidden") || PC.b.get("isUiHiddenByCamera") || (0, bC.isTypingInInput)() || PC.b.get("loadingOverlayVisible") || (0, az.q)() || (0, mk.f)() || (0, Yk.k)() ? 0 : wC + 1, wC >= 2 ? FC() : setTimeout(cC, 500))
      };
      cC()
    }
    var zG = zC(1684),
      IG = zC(5682),
      wG = zC(895),
      cG = zC(7563),
      gG = zC(2992),
      yG = zC(3117),
      kG = zC(43159),
      GG = zC(5395),
      vG = zC(4196),
      pG = zC(4934);
    const nG = "dailyDropInGameAnnounced";
    let MG = null,
      NG = !1;
    async function iG(CC) {
      var FC;
      return {
        signIn: !CC.isLoggedIn() && (0, pG.e)().length > 0 && await (0, yG.h)() && ("crazygames" !== nc.siteUsed || await (0, cG.b)(zG.sb)),
        dailyDrop: "ready" === (null === (FC = (0, GG.j)(CC.dailyDrop, (0, Vc.y)())) || void 0 === FC ? void 0 : FC.kind)
      }
    }

    function tG(CC, FC) {
      var zC;
      if (null === MG || (0, vG.p)()) return;
      const IC = CC.dailyDrop;
      if (null !== IC && MG.dailyDrop && "toast" === wG.d.daily_drop_ingame_v1 && FC >= 18e4 && "ready" === (null === (zC = (0, GG.j)(IC, (0, Vc.y)())) || void 0 === zC ? void 0 : zC.kind) && VC.k.getItem(nG) !== IC.collected.length && (0, vG.k)()) return VC.k.setItem(nG, IC.collected.length), (0, GG.q)("daily_drop.shown", "toast"), void sk.f.showInGamePrompt("dailyDrop");
      FC >= 12e5 && MG.signIn && !CC.isLoggedIn() && !(0, cG.c)() && (0, vG.i)("signIn") && sk.f.showInGamePrompt("signIn")
    }

    function JG() {
      const {
        userContext: CC
      } = (0, Sc.d)(), FC = (0, cC.useRef)(CC);
      FC.current = CC;
      const {
        health: zC,
        shield: IC
      } = (0, rC.k)("health");
      return fG(zC), fG(IC), (0, kG.c)((() => {
        (0, vG.r)(Date.now())
      })), (0, cC.useEffect)((() => {
        if ((0, gG.e)()) return;
        let CC = 0;
        const zC = setInterval((() => {
          const zC = Date.now();
          "inGame" === PC.b.get("gameState") && NC.gameBridge.latest("localPlayerAlive") && !PC.b.get("loadingOverlayVisible") && !document.hidden && (0, vG.e)(1e3);
          const IC = (0, vG.o)();
          IC >= 18e4 && !NG && (NG = !0, iG(FC.current).then((CC => {
            MG = CC, CC.dailyDrop && (0, wG.f)("daily_drop_ingame_v1") && ((0, wG.g)("daily_drop_ingame_v1"), (0, IG.reportAbTestClick)("daily_drop_ingame_v1", "prompt.exposed", "daily_drop_ingame_v1"))
          }), (CC => {
            console.error("Couldn't read who the in-game prompts may ask", CC)
          }))), CC = (0, vG.q)(zC) ? 0 : CC + 1, CC >= 2 && tG(FC.current, IC)
        }), 1e3);
        return () => {
          clearInterval(zC)
        }
      }), []), null
    }

    function fG(CC) {
      const FC = (0, cC.useRef)(null),
        zC = !(0, lg.f)();
      (0, cC.useEffect)((() => (0, lg.o)((() => {
        FC.current = null
      }))), []), (0, cC.useEffect)((() => {
        var IC;
        zC && null !== CC && !0 === (null === (IC = FC.current) || void 0 === IC ? void 0 : IC.own) && CC < FC.current.value && (0, vG.r)(Date.now()), FC.current = null === CC ? null : {
          value: CC,
          own: zC
        }
      }), [CC, zC])
    }
    var UG = zC(2914);
    const SG = (0, cC.memo)((function(CC) {
        let {
          durationMs: FC,
          endsAtMs: zC
        } = CC;
        const [, IC] = (0, cC.useReducer)((CC => CC + 1), 0), wC = null === zC ? FC : Math.max(zC - Date.now(), 0);
        return (0, cC.useEffect)((() => {
          if (null === zC || wC <= 0) return;
          const CC = setTimeout(IC, wC - 1e3 * (Math.ceil(wC / 1e3) - 1));
          return () => {
            clearTimeout(CC)
          }
        })), (0, pC.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, jC.$)(wC)
        })
      })),
      PG = (0, cC.memo)((function() {
        const CC = (0, rC.k)("localEffects");
        return (0, pC.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(CC).map((CC => {
            let [FC, {
              icon: zC,
              displayName: IC,
              durationMs: wC,
              endsAtMs: cC,
              level: gC
            }] = CC;
            return (0, pC.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, pC.jsx)(UG.e, {
                icon: zC,
                className: "EffectInfoIcon"
              }), (0, pC.jsxs)("div", {
                className: yC()("EffectInfoRightSide", {
                  Untimed: null === wC
                }),
                children: [(0, pC.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, pC.jsx)(vC.d, {
                    text: null !== IC && void 0 !== IC ? IC : FC,
                    className: "EffectInfoName SmallTextBold"
                  }), gC > 1 && (0, pC.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, jC.E)(gC)
                  })]
                }), null !== wC && (0, pC.jsx)(SG, {
                  durationMs: wC,
                  endsAtMs: cC
                })]
              })]
            }, FC)
          })), (0, pC.jsx)(Kw.d, {
            placement: "bottomLeft"
          })]
        })
      }));
    var WG = zC(3053),
      VG = zC(7843);

    function aG(CC) {
      let {
        className: FC,
        style: zC,
        vw: IC,
        maxPx: wC,
        children: cC
      } = CC;
      console.assert("number" === typeof IC && "number" === typeof wC, "vw and maxPx passed to Text must be numbers");
      const gC = window.innerWidth * (IC / 100) > wC ? `${wC}px` : `${IC}vw`;
      return (0, pC.jsx)("div", {
        className: FC,
        style: {
          ...zC,
          fontSize: gC
        },
        children: cC
      })
    }
    var HG = zC(43163);

    function RG(CC) {
      let {
        tasks: FC,
        lastDisplayedTasks: zC
      } = CC;
      return (0, pC.jsx)(pC.Fragment, {
        children: Object.keys(FC).map((CC => (0, pC.jsx)(OG, {
          task: FC[CC],
          lastDisplayedAs: zC[CC]
        }, FC[CC].text)))
      })
    }

    function OG(CC) {
      let {
        task: FC,
        lastDisplayedAs: zC
      } = CC;
      const [IC, wC] = (0, cC.useState)(null !== zC && void 0 !== zC && zC.progress ? zC.progress / FC.goal : 0), [gC, yC] = (0, cC.useState)(!1), [kC, GC] = (0, cC.useState)(FC.claimed || !1);
      return (0, cC.useEffect)((() => {
        wC(FC.progress / FC.goal)
      }), [FC.progress, FC.goal]), kC ? null : (0, pC.jsxs)("div", {
        className: "Task",
        children: [(0, pC.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, pC.jsx)(aG, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: FC.text
          })
        }), FC.progress < FC.goal ? (0, pC.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== IC ? (0, pC.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * IC + "%"
            }
          }) : null, (0, pC.jsx)("div", {
            className: "TaskProgressText",
            children: `${FC.progress}/${FC.goal}`
          })]
        }) : (0, pC.jsx)(wc.q, {
          className: "ClaimRewardButton",
          onClick: () => {
            yC(!0)
          },
          children: (0, pC.jsx)(aG, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), gC ? (0, pC.jsx)(bG, {
          task: FC,
          close: () => {
            FC.claimed = !0, GC(!0), yC(!1)
          }
        }) : null]
      })
    }

    function bG(CC) {
      let {
        task: FC,
        close: zC
      } = CC;
      const [IC, wC] = (0, cC.useState)({}), [gC, yC] = (0, cC.useState)("closed");
      (0, cC.useEffect)((() => {
        let CC;
        return "animStart" === gC && (CC = setTimeout((() => {
          yC("animEnd")
        }), 700)), () => {
          clearTimeout(CC)
        }
      }), [gC]), (0, HG.b)((() => {
        NC.gameBridge.send("completeTask", FC.text)
      }));
      const kC = (0, WC.l)("currencyAmounts");
      return (0, pC.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === gC ? "off" : "on",
        onClick: () => {
          if ("animEnd" === gC)
            if (0 === FC.rewards.length) zC(), NC.gameBridge.send("completeTask", FC.text);
            else {
              const CC = {
                ...kc.d.get("currencyAmounts")
              };
              for (const FC in IC) CC[FC] = {
                ...CC[FC],
                amount: CC[FC].amount + IC[FC]
              };
              kc.d.apply({
                currencyAmounts: CC
              }), yC("closed")
            }
          else "closed" === gC && (wC(FC.rewards.pop()), yC("animStart"))
        },
        children: [(0, pC.jsx)("img", {
          className: "Chest",
          alt: "closed" !== gC ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==gC?"open":"closed"}.png`
        }), (0, pC.jsx)("div", {
          className: "Rewards",
          children: "closed" !== gC ? Object.keys(IC).map((CC => {
            const FC = null === kC || void 0 === kC ? void 0 : kC[CC];
            return !FC || FC.hidden ? null : (0, pC.jsxs)("div", {
              className: "Reward",
              children: [(0, pC.jsx)(TC.d, {
                name: FC.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: FC.iconColour
                }
              }), (0, pC.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === gC ? 0 : IC[CC]
              })]
            }, CC)
          })) : null
        }), "animStart" === gC ? (0, pC.jsx)(xG, {}) : null, (0, pC.jsx)("div", {
          className: "ChestsLeft",
          children: FC.rewards.length
        })]
      })
    }

    function xG() {
      const [CC, FC] = (0, cC.useState)(0);
      (0, cC.useEffect)((() => {
        FC(1)
      }), []);
      return (0, pC.jsx)(pC.Fragment, {
        children: Array.from({
          length: 40
        }).map(((FC, zC) => (0, pC.jsx)(TC.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * CC * Math.cos(zC / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * CC * Math.sin(zC / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === CC ? 1 : 0
          }
        }, zC)))
      })
    }

    function ZG() {
      setTimeout((() => {
        const CC = new Image,
          FC = new Image;
        CC.src = "/textures/miscImages/Treasure Chest open.png", FC.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    PC.b.get("requiredLibrariesLoaded") ? ZG() : MC.k.subscribe("requiredLibrariesLoaded", ZG);
    var EG = zC(6171),
      QG = zC(2009);

    function DG(CC) {
      var FC, zC;
      let {
        byId: IC,
        localId: wC
      } = CC;
      return null === wC ? null : null !== (FC = null === (zC = IC[wC]) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : null
    }

    function uG(CC) {
      let {
        lbStats: FC,
        storedState: zC = {}
      } = CC;
      const {
        userContext: IC
      } = (0, Sc.d)(), wC = (0, rC.j)("players", DG), [gC, yC] = (0, cC.useState)(zC.selectedCat || (null === FC || void 0 === FC ? void 0 : FC[0]) || null), [kC, nC] = (0, cC.useState)(zC.selectedTimeframe || "Today"), [MC, iC] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        null === gC && null !== FC && FC.length > 0 && yC(FC[0])
      }), [FC, gC]);
      const [tC, JC] = (0, cC.useState)(zC.seeingTop || !1), [fC, UC] = (0, cC.useState)(!1), SC = (0, cC.useRef)(null), PC = (0, cC.useCallback)((() => {
        null !== gC && null !== kC && (SC.current = {
          category: gC.value,
          timeframe: kC,
          seeTop: tC
        }, NC.gameBridge.send("requestLeaderboard", {
          category: gC.value,
          timeframe: kC,
          seeTop: tC
        }), VC(!0), OC && bC(null))
      }), [gC, kC, zC, tC]);
      (0, cC.useEffect)((() => {
        PC(), zC.selectedCat = gC, zC.selectedTimeframe = kC, zC.seeingTop = tC
      }), [gC, kC, zC, tC, PC]), (0, cC.useEffect)((() => {
        if ((null === MC || void 0 === MC ? void 0 : MC.length) > 0)
          if (tC) tC && UC(null === aC(MC));
          else {
            for (const CC of MC)
              if (1 === CC.place) return void UC(!1);
            UC(!0)
          }
      }), [MC, tC]), (0, GC.d)("leaderboardResponse", (CC => {
        let {
          category: FC,
          timeframe: zC,
          seeTop: IC,
          data: wC
        } = CC;
        const cC = SC.current;
        FC === (null === cC || void 0 === cC ? void 0 : cC.category) && zC === cC.timeframe && IC === cC.seeTop && (iC(wC), VC(!1))
      }));
      const [WC, VC] = (0, cC.useState)(!0);

      function aC(CC) {
        const FC = DG(NC.gameBridge.latest("players"));
        for (let zC = 0; zC < CC.length; zC++)
          if (CC[zC].name === FC) return CC[zC].place;
        return null
      }
      const [HC, RC] = (0, cC.useState)(!1), [OC, bC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        if (MC && !HC) {
          const CC = aC(MC);
          null !== CC && CC < (zC.lastSeenPlayerPlace || 0) && bC(zC.lastSeenPlayerPlace - CC), RC(!0)
        }
      }), [MC, zC, HC]), (0, cC.useEffect)((() => () => {
        (null === MC || void 0 === MC ? void 0 : MC.length) > 0 && (zC.lastSeenPlayerPlace = aC(MC))
      }), [MC, zC]), IC.isLoggedIn() ? (0, pC.jsxs)(pC.Fragment, {
        children: [(0, pC.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, pC.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, pC.jsx)(EG.d, {
              options: FC,
              value: gC,
              onChange: CC => {
                yC(CC)
              }
            })
          }), (0, pC.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, pC.jsx)(EG.d, {
              options: jC.wc,
              value: kC,
              onChange: CC => {
                nC(CC.label)
              }
            })
          }), fC ? (0, pC.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              JC(!tC)
            },
            children: tC ? "See Yourself" : "See Top"
          }) : null]
        }), (0, pC.jsx)("div", {
          className: "LBTableWrapper",
          children: WC ? (0, pC.jsx)("div", {
            className: "LoaderContainer",
            children: (0, pC.jsx)(QG.b, {})
          }) : null === OC ? (0, pC.jsxs)("table", {
            className: "LBTable",
            children: [(0, pC.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, pC.jsxs)("tr", {
                children: [(0, pC.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, pC.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, pC.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: gC.label.toUpperCase()
                })]
              })
            }), (0, pC.jsx)("tbody", {
              children: MC.map((CC => (0, pC.jsxs)("tr", {
                className: "LBTableTR " + (CC.name === wC ? "LBTableTRYou" : ""),
                children: [(0, pC.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${CC.place}`
                }), (0, pC.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, pC.jsx)(vC.d, {
                    text: [{
                      entityName: CC.name
                    }]
                  })
                }), (0, pC.jsx)("td", {
                  className: "LBTableTD",
                  children: CC.stat
                })]
              }, CC.place)))
            })]
          }) : (0, pC.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              bC(null)
            },
            children: (0, pC.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, pC.jsx)("div", {
                className: "TriangleUp"
              }), (0, pC.jsx)("div", {
                className: "LBIncreaseText",
                children: `${OC} Place${OC>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, pC.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, pC.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, pC.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var qG = zC(5282);
    const dG = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        onClose: zC
      } = CC;
      (0, ZC.o)();
      const IC = (0, WC.l)("_tasks"),
        wC = (0, WC.l)("_availableLeaderboards"),
        [gC, yC] = (0, cC.useState)({});
      IC && Object.keys(IC).length > 0 && 0 === Object.keys(gC).length && yC(IC);
      const [kC] = (0, cC.useState)({
        tasks: {},
        leaderboard: {}
      }), GC = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!IC && Object.keys(IC).length > 0,
          content: (0, pC.jsx)(RG, {
            tasks: IC,
            lastDisplayedTasks: gC
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === wC || void 0 === wC ? void 0 : wC.length) > 0,
          content: (0, pC.jsx)(uG, {
            lbStats: wC,
            storedState: kC.leaderboard
          })
        }
      };

      function vC() {
        for (const CC in GC)
          if (GC[CC].getIsDefined()) return CC;
        return null
      }
      const [nC, MC] = (0, cC.useState)(vC());

      function NC() {
        yC({
          ...IC
        }), zC()
      }(0, cC.useEffect)((() => {
        nC || MC(vC())
      }), [vC()]), (0, VG.d)(!0, nC && FC), (0, cC.useEffect)((() => {
        FC && !nC && (console.log("CLOSE"), NC())
      }), [FC, nC]);
      const [iC, tC] = (0, cC.useState)(!1);
      return (0, cC.useEffect)((() => {
        FC && nC && !iC && tC(!0)
      }), [FC, iC, nC]), (0, cC.useEffect)((() => {
        !iC && IC && "tasks" !== nC && MC("tasks")
      }), [iC, IC, nC]), (0, pC.jsx)(pC.Fragment, {
        children: nC ? (0, pC.jsx)(gc.c, {
          className: "RetentionFeaturesWrapper",
          show: FC,
          children: (0, pC.jsxs)(Cc.e, {
            close: NC,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, pC.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, pC.jsx)(TG, {}), (0, pC.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, pC.jsx)(hG, {
                  setCategory: MC,
                  menuCategories: GC,
                  selectedCat: nC
                }), (0, pC.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: GC[nC].content
                })]
              })]
            }), (0, pC.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: Wz.featureFlags.useDiscord && (0, pC.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, pC.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, pC.jsx)(BG, {
                    tasks: IC
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function hG(CC) {
      let {
        selectedCat: FC,
        setCategory: zC,
        menuCategories: IC
      } = CC;
      return (0, pC.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(IC).map((CC => IC[CC].getIsDefined() ? (0, pC.jsx)(zc.d, {
          level: 2,
          className: "MenuHeaderCategory " + (CC === FC ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            zC(CC)
          },
          children: IC[CC].Title
        }, CC) : null))
      })
    }

    function TG() {
      const CC = (0, WC.l)("currencyAmounts");
      return (0, pC.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== CC && void 0 !== CC ? CC : {}).map((FC => {
          const zC = CC[FC];
          return zC.hidden ? null : (0, pC.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, pC.jsx)(TC.d, {
              name: zC.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: zC.iconColour
              }
            }), (0, pC.jsx)("div", {
              className: "UiCurrencyAmount",
              children: zC.amount
            })]
          }, FC)
        }))
      })
    }

    function BG(CC) {
      let {
        tasks: FC
      } = CC;
      return (0, pC.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          VC.k.setItem("DiscordPressed", !0), NC.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, qG.c)("discord_visit"), "joinDiscord" in FC && MC.k.sp("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, pC.jsx)(TC.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, pC.jsx)(WG.b, {})]
      })
    }
    var XG = zC(39877),
      mG = zC(8861),
      LG = zC(453),
      lG = zC(840),
      eG = zC(1889),
      sG = zC(4058),
      jG = zC(3266),
      KG = zC(3382),
      YG = zC(2821),
      rG = zC(1628),
      AG = zC(43166),
      oG = zC(43171),
      Cv = zC(43174);

    function Fv() {
      return (0, pC.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((CC, FC) => (0, pC.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, pC.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, pC.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, pC.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, pC.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, pC.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, FC)))
      })
    }
    var zv = zC(43179),
      Iv = zC(43187),
      wv = zC(3473);

    function cv(CC) {
      let {
        playersHere: FC,
        exclude: zC,
        Kx: IC
      } = CC;
      const {
        t: wC
      } = (0, aC.D)(), gC = (0, wv.i)(wv.f), [yC, kC] = (0, cC.useState)([]), GC = [], vC = (CC, FC) => {
        const IC = [...zC, ...GC.map((CC => CC.player.name))];
        GC.length < 3 && !(0, oG.j)(IC, CC.name) && GC.push({
          player: CC,
          status: FC
        })
      };
      for (const cC of FC) vC((0, Iv.l)(cC.name, cC.cosmetics, cC.ranks), wC("worldSocial:inThisWorld"));
      if ("loaded" === gC.state.status)
        for (const cC of gC.state.recentPlayers) cC.preview.name && !cC.preview.isError && vC({
          ...cC.preview,
          location: {
            status: "offline"
          }
        }, wC("worldSocial:playedWithYou"));
      const nC = CC => {
        kC((FC => [...FC, CC])), IC(CC).finally((() => {
          kC((FC => FC.filter((FC => FC !== CC))))
        }))
      };
      return (0, pC.jsx)(pC.Fragment, {
        children: GC.map(((CC, FC) => {
          let {
            player: zC,
            status: IC
          } = CC;
          return (0, pC.jsx)(Iv.h, {
            zIndex: GC.length - FC,
            player: zC,
            status: IC,
            onSendFriendRequest: () => {
              nC(zC.name)
            },
            actions: (0, pC.jsx)(eG.g, {
              tooltipInner: (0, pC.jsx)(pC.Fragment, {
                children: wC("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, pC.jsx)(wc.h, {
                className: "FriendRequestButton",
                disabled: yC.includes(zC.name),
                ariaLabel: `${wC("recentPlayers:addFriend")} ${zC.name}`,
                onClick: () => {
                  nC(zC.name)
                },
                children: (0, pC.jsx)(TC.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${zC.name}`)
        }))
      })
    }
    var gv = zC(43198),
      yv = zC(3287),
      kv = zC(810),
      Gv = zC(7919);
    const vv = ["auto", "auto_existing"];

    function pv(CC) {
      return vv.includes(CC)
    }

    function nv(CC) {
      let {
        justMade: FC,
        playerId: zC,
        lobbyName: IC,
        personalWorld: wC
      } = CC;
      return FC ? "auto" : !tv(zC) && Mv(IC, wC) ? "auto_existing" : null
    }

    function Mv(CC, FC) {
      const zC = (0, kv.hb)(CC);
      return null !== FC && (0, kv.hb)(FC) === zC || (0, Gv.e)().some((CC => (0, kv.hb)(CC.name) === zC))
    }
    const Nv = new Set;

    function iv(CC) {
      return `worldSocialSeen:${CC}`
    }

    function tv(CC) {
      return !CC || Nv.has(CC) || !0 === VC.k.getItem(iv(CC))
    }

    function Jv(CC) {
      CC && !Nv.has(CC) && (Nv.add(CC), VC.k.setItem(iv(CC), !0))
    }
    var fv = zC(5110),
      Uv = zC(5119);

    function Sv(CC) {
      let {
        show: FC,
        onClose: zC,
        opener: IC
      } = CC;
      const {
        lobbyName: gC,
        shownLobbyName: yC
      } = (0, rC.k)("connectedGame");
      return (0, cC.useEffect)((() => {
        FC && (0, wC.reportAnalyticsClick)({
          id: "world_social.open",
          value: IC
        })
      }), [FC]), (0, pC.jsx)(Cc.e, {
        show: FC && null !== gC,
        close: zC,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== IC,
        children: FC && null !== gC && (0, pC.jsx)(Pv, {
          lobbyName: gC,
          worldCode: null !== yC && void 0 !== yC ? yC : gC,
          onClose: zC
        }, gC)
      })
    }

    function Pv(CC) {
      var FC;
      let {
        lobbyName: zC,
        worldCode: IC,
        onClose: gC
      } = CC;
      const {
        t: yC
      } = (0, aC.D)(), kC = (0, cC.useRef)(null), {
        settings: GC,
        unconfirmed: vC,
        loading: nC,
        change: MC,
        retry: NC
      } = (0, AG.f)(zC), iC = (0, ek.h)(), tC = (0, rC.k)("players"), JC = (0, rC.k)("hiddenPlayerNames"), [fC, UC] = (0, cC.useState)([]), [SC, PC] = (0, cC.useState)([]), [WC, VC] = (0, cC.useState)(!1), HC = (0, fv.e)(), RC = (0, cC.useMemo)((() => {
        var CC, FC;
        const zC = null === tC.localId ? null : null !== (CC = null === (FC = tC.byId[tC.localId]) || void 0 === FC ? void 0 : FC.name) && void 0 !== CC ? CC : null;
        return tC.ids.flatMap((CC => {
          const FC = tC.byId[CC];
          return null !== FC && void 0 !== FC && FC.name && FC.name !== zC ? [{
            name: FC.name,
            cosmetics: FC.cosmetics,
            ranks: FC.ranks
          }] : []
        }))
      }), [tC]), OC = (0, cC.useMemo)((() => (0, oG.g)(iC.friends, zC, RC.map((CC => CC.name)))), [iC.friends, zC, RC]), bC = Wz.featureFlags.canSeeRealPlayerNames ? RC.filter((CC => null === (0, rG.b)(CC.name, JC))) : [], xC = null !== GC && void 0 !== GC && GC.canManage ? GC : null, ZC = null !== xC, EC = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.visibility) && void 0 !== FC ? FC : null, QC = "whitelist" === (null === xC || void 0 === xC ? void 0 : xC.visibility), DC = "private" === EC || "whitelist" === EC && !ZC, {
        userContext: uC
      } = (0, Sc.d)();
      (0, cC.useEffect)((() => {
        ZC && Mv(zC, uC.getPersonalWorldLobbyName()) && Jv(uC.whamm)
      }), [ZC, zC, uC]);
      const qC = DC ? yC("whitelist" === EC ? "socialBar:inviteWorldManagersOnly" : ZC ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        dC = null === qC;
      (0, cC.useEffect)((() => DC ? void 0 : sk.f.quietFriendAdded()), [DC]), (0, cC.useEffect)((() => sk.f.quietFriendRequests()), []);
      const hC = (0, cC.useRef)(!1);
      (0, cC.useEffect)((() => {
        const CC = kC.current,
          FC = !hC.current;
        hC.current = !0;
        const zC = null === document.activeElement || document.activeElement === document.body;
        null !== CC && void 0 !== CC && CC.contains(document.activeElement) || !FC && !zC || (0, lz.c)() || null === CC || void 0 === CC || CC.focus({
          preventScroll: !0
        })
      }), [dC]), (0, cC.useEffect)((() => {
        const CC = CC => {
          "Escape" !== CC.key || (0, az.w)() || null !== document.activeElement && document.activeElement !== document.body || gC()
        };
        return document.addEventListener("keydown", CC), () => {
          document.removeEventListener("keydown", CC)
        }
      }), [gC]);
      const BC = iC.loading && 0 === iC.friends.length,
        XC = iC.friends.flatMap((CC => CC.name ? [CC.name] : [])),
        mC = fC.filter((CC => !(0, oG.j)(XC, CC))),
        LC = OC.length + 3,
        lC = mC.length + LC,
        eC = WC ? iC.requests : iC.requests.slice(0, 1),
        sC = async function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const zC of (0, oG.k)(CC, mG.s)) {
            if (!await MC({
                whitelistAdd: zC
              }, (CC => (0, oG.p)(CC, zC, !0)), {
                quiet: FC
              })) return !1
          }
          return !0
        }, jC = async CC => {
          if (CC === EC) return;
          (0, wC.reportAnalyticsClick)({
            id: "world_social.set_mode",
            value: CC
          });
          const FC = [...yv.e.getRecentlyInvited(zC), ...SC],
            IC = "whitelist" === CC && GC ? (0, oG.d)(OC, FC, GC.whitelist) : [];
          await MC({
            setVisibility: CC
          }, (FC => ({
            ...FC,
            visibility: CC
          }))) && await sC(IC)
        }, KC = CC => {
          if (QC && xC) return {
            on: (0, oG.j)(xC.whitelist, CC),
            onChange: FC => {
              (0, wC.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: FC ? "on" : "off"
              }), MC(FC ? {
                whitelistAdd: [CC]
              } : {
                whitelistRemove: CC
              }, (zC => (0, oG.p)(zC, [CC], FC)))
            }
          }
        }, YC = async CC => {
          (0, wC.reportAnalyticsClick)({
            id: "world_social.invite",
            value: "friend"
          });
          const FC = () => {
            PC((FC => FC.filter((FC => FC !== CC))))
          };
          PC((FC => [...FC, CC]));
          const IC = (0, oG.m)(GC, CC);
          if ("none" !== IC) {
            const zC = sC([CC], "quiet" === IC);
            if ("required" === IC && !await zC) return void FC()
          }
          await (0, jG.m)(CC, "game", {
            announceSent: !1,
            source: "world_social"
          }) ? (yv.e.record(zC, CC), setTimeout(FC, LG.G)) : FC()
        }, AC = async (CC, FC) => {
          (0, wC.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: FC
          });
          const zC = await (0, KG.f)(CC, "world_social");
          return (0, KG.b)(zC, CC, {
            announceSent: !1
          }), "failed" !== zC.kind && ("sent" === zC.kind && UC((FC => (0, oG.j)(FC, CC) ? FC : [...FC, CC])), QC && await sC([CC]), !0)
        };
      return (0, pC.jsxs)(zc.d, {
        level: 3,
        surface: "panel",
        ref: kC,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: CC => {
          CC.target === CC.currentTarget && " " === CC.key && CC.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, pC.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, pC.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: yC("worldSocial:title")
          }), (0, pC.jsx)(wc.m, {
            className: "WorldSocialClose",
            onClick: gC
          })]
        }), (0, pC.jsx)(Cv.b, {
          worldCode: IC,
          message: qC,
          discordInvite: (0, nc.isDiscordClient)(),
          pending: vC
        }), null === GC && !nC && (0, pC.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: NC,
          children: yC("worldSocial:loadFailed")
        }), ZC && null !== EC && (0, pC.jsx)(zv.d, {
          visibility: EC,
          onPick: CC => {
            jC(CC)
          }
        }), iC.requests.length > 0 && (0, pC.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, pC.jsx)(sG.e, {
            label: (0, pC.jsxs)(pC.Fragment, {
              children: [(0, pC.jsx)(TC.d, {
                name: YG.g
              }), " ", yC("socialBar:requests")]
            }),
            meta: (0, pC.jsxs)(pC.Fragment, {
              children: [iC.requests.length, iC.requests.length === lG.t && (0, pC.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: yC("socialBar:limitReached")
              }), !WC && iC.requests.length > 1 && (0, pC.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  VC(!0)
                },
                children: yC("worldSocial:moreRequests", {
                  count: iC.requests.length - 1
                })
              })]
            })
          }), (0, pC.jsx)("div", {
            className: "PlayerRows",
            children: eC.map(((CC, FC) => (0, pC.jsx)(Iv.h, {
              zIndex: eC.length - FC,
              player: CC,
              actions: (0, pC.jsxs)(pC.Fragment, {
                children: [(0, pC.jsx)(eG.g, {
                  tooltipInner: (0, pC.jsx)(pC.Fragment, {
                    children: yC("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, pC.jsx)(wc.h, {
                    className: "FriendRequestButton",
                    ariaLabel: `${yC("general:accept")} ${CC.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, KG.d)(CC.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, pC.jsx)(TC.d, {
                      name: "check"
                    })
                  })
                }), (0, pC.jsx)(eG.g, {
                  tooltipInner: (0, pC.jsx)(pC.Fragment, {
                    children: yC("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, pC.jsx)(wc.k, {
                    className: "FriendRequestButton",
                    ariaLabel: `${yC("general:decline")} ${CC.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, KG.d)(CC.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, pC.jsx)(TC.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${CC.name}`)))
          })]
        }), (0, pC.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, pC.jsx)(sG.e, {
            label: (0, pC.jsxs)(pC.Fragment, {
              children: [(0, pC.jsx)(TC.d, {
                name: YG.c
              }), " ", yC("socialBar:friends")]
            }),
            meta: iC.loaded && !DC ? iC.friends.length : void 0
          }), (0, pC.jsx)(gv.b, {
            label: yC("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: yC("worldSocial:addFriendPlaceholder"),
            onSubmit: async CC => await AC(CC, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), BC && (0, pC.jsx)(Fv, {}), !BC && (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsxs)("div", {
              className: "PlayerRows",
              children: [mC.map(((CC, FC) => (0, pC.jsx)(Iv.h, {
                zIndex: lC - FC,
                player: (0, Iv.l)(CC, null),
                status: yC("worldSocial:requestSent"),
                tn: KC(CC)
              }, `request:${CC}`))), !DC && OC.map(((CC, FC) => (0, pC.jsx)(Iv.e, {
                zIndex: LC - FC,
                row: CC,
                tn: KC(CC.friend.name),
                canInvite: (0, oG.c)(GC) && "here" !== CC.place,
                pending: vC,
                invited: SC.includes(CC.friend.name),
                onInvite: () => {
                  YC(CC.friend.name)
                }
              }, CC.friend.name))), iC.loaded && 0 === iC.friends.length && (0, pC.jsx)(cv, {
                playersHere: bC,
                exclude: fC,
                Kx: CC => AC(CC, "suggestion")
              })]
            }), QC && iC.loaded && 0 === iC.friends.length && 0 === mC.length && (0, pC.jsx)("div", {
              className: "WorldSocialEmpty",
              children: yC("worldSocial:whitelistNoFriends")
            })]
          })]
        }), HC && (0, pC.jsxs)(wc.bb, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Uv.e)({
              page: "players",
              source: "invite_popup"
            }), gC()
          },
          children: [(0, pC.jsx)(TC.d, {
            name: "users-gear"
          }), " ", yC("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Wv = zC(5149);

    function Vv(CC) {
      let {
        show: FC,
        onClose: zC,
        option: IC
      } = CC;
      const wC = (0, rC.j)("connectedGame", (CC => (0, Wv.b)(CC) ? CC.lobbyName : null));
      return Ov(wC), (0, cC.useEffect)((() => {
        FC && null !== wC && Rv(wC)
      }), [FC, wC]), null !== wC ? (0, pC.jsx)(Sv, {
        show: FC,
        onClose: zC,
        opener: pv(IC) ? IC : "icon"
      }) : (0, pC.jsx)(XG.d, {
        show: FC,
        onClose: zC
      })
    }
    const av = new Set;

    function Hv(CC) {
      return av.has(CC) || !!VC.m.getItem(`worldSocialShown:${CC}`)
    }

    function Rv(CC) {
      av.add(CC), VC.m.setItem(`worldSocialShown:${CC}`, !0)
    }

    function Ov(CC) {
      const {
        gameEntrySource: FC,
        loadingOverlayVisible: zC
      } = (0, PC.q)(["gameEntrySource", "loadingOverlayVisible"]), {
        userContext: IC
      } = (0, Sc.d)(), wC = (0, rC.k)("localPlayerAlive"), gC = (0, rC.j)("players", (CC => null !== CC.localId && void 0 !== CC.byId[CC.localId])), yC = (0, tC.k)(), kC = (0, cC.useRef)(null), GC = (0, cC.useRef)(null), vC = "worldCreation" === FC, pC = IC.whamm, nC = IC.getPersonalWorldLobbyName();
      (0, cC.useEffect)((() => {
        var FC;
        null !== CC && (null === (FC = GC.current) || void 0 === FC ? void 0 : FC.lobbyName) !== CC && null !== bv(CC, vC, pC, nC) && (GC.current = (0, AG.e)(CC))
      }), [vC, CC, pC, nC]), (0, cC.useEffect)((() => {
        if (null !== CC && (!zC && wC && gC)) return yC.whenShown((() => {
          var FC;
          const zC = kC.current === CC ? null : bv(CC, vC, pC, nC);
          if (null === zC) return;
          const IC = (null === (FC = GC.current) || void 0 === FC ? void 0 : FC.lobbyName) === CC ? GC.current : (0, AG.e)(CC);
          GC.current = null, kC.current = CC, xv(IC, zC, pC, (() => {
            kC.current === CC && (kC.current = null)
          }))
        }))
      }), [yC, vC, zC, CC, wC, gC, pC, nC])
    }

    function bv(CC, FC, zC, IC) {
      return Hv(CC) ? null : nv({
        justMade: FC,
        playerId: zC,
        lobbyName: CC,
        personalWorld: IC
      })
    }

    function xv(CC, FC, zC, IC) {
      const {
        lobbyName: wC
      } = CC, cC = () => {
        qv(wC, (cC => {
          var gC;
          IC();
          const yC = "auto_existing" === FC && tv(zC);
          cC && Dv(wC) && !Hv(wC) && !yC && (Zv(CC) ? Rv(wC) : (Rv(wC), Jv(zC), (0, AG.c)(CC), iF.f.toggleDialog("inviteLink", FC), "inviteLink" !== (null === (gC = iF.f.topDialog()) || void 0 === gC ? void 0 : gC.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
        }))
      };
      "auto" !== FC || Zv(CC) ? CC.response.then((CC => {
        if (!("error" in CC)) return CC.settings.canManage ? void cC() : (Rv(wC), void IC());
        IC()
      })) : cC()
    }

    function Zv(CC) {
      let {
        answer: FC
      } = CC;
      return null !== FC && "settings" in FC && !FC.settings.canManage
    }
    const Ev = 500,
      Qv = 3e4;

    function Dv(CC) {
      return "inGame" === PC.b.get("gameState") && NC.gameBridge.latest("connectedGame").lobbyName === CC
    }

    function uv() {
      return (0, lz.c)() || PC.b.get("loadingOverlayVisible") || (0, az.q)()
    }

    function qv(CC, FC) {
      if (!uv()) return void FC(!0);
      const zC = performance.now() + Qv;
      let IC = 0;
      const wC = () => {
        IC = uv() ? 0 : IC + 1, IC >= 2 ? FC(!0) : !Dv(CC) || performance.now() > zC ? FC(!1) : setTimeout(wC, Ev)
      };
      setTimeout(wC, Ev)
    }
    var dv = zC(42425),
      hv = zC(6964),
      Tv = zC(2722),
      Bv = zC(1679),
      Xv = zC(6956);

    function mv(CC, FC, zC) {
      return Xv.c.overridesTexture(CC) ? Xv.c.getTexture(CC, FC).url : zC
    }
    var Lv = zC(15144);
    const lv = (CC, FC) => {
      (0, cC.useEffect)((() => {
        setTimeout((() => {
          CC && CC.current && CC.current.focus()
        }), 1)
      }), [FC])
    };

    function ev(CC) {
      let {
        text: FC,
        fit: zC,
        onText: IC,
        areaRef: wC,
        ...gC
      } = CC;
      const [yC, kC] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        kC((CC => (null === CC || void 0 === CC ? void 0 : CC.fitted) === FC ? CC : null))
      }), [FC]);
      const GC = (CC, wC) => {
        const cC = zC(CC);
        kC(wC ? {
          typed: CC,
          fitted: cC
        } : null), cC !== FC && IC(cC)
      };
      return (0, pC.jsx)("textarea", {
        ...gC,
        ref: wC,
        value: (null === yC || void 0 === yC ? void 0 : yC.fitted) === FC ? yC.typed : FC,
        onChange: CC => {
          GC(CC.target.value, (0, Bv.d)(CC.nativeEvent))
        },
        onCompositionEnd: CC => {
          null !== yC && GC(CC.currentTarget.value, !1)
        }
      })
    }
    const sv = (0, cC.memo)((function(CC) {
      let {
        onClose: FC,
        fit: zC,
        onText: IC,
        textAreaRef: wC,
        fontSize: cC,
        lineHeight: gC,
        currText: yC
      } = CC;
      return (0, pC.jsxs)("div", {
        className: "WriteOnBoardWrapper",
        children: [(0, pC.jsx)("img", {
          src: mv("board_full", hv.g.BLOCK, Lv),
          alt: "Board",
          className: "WriteOnBoardImg"
        }), (0, pC.jsx)(ev, {
          className: "WriteOnBoardTextArea",
          text: yC,
          fit: zC,
          onText: IC,
          areaRef: wC,
          style: {
            fontSize: `${cC}rem`,
            lineHeight: `${gC}rem`
          },
          onKeyDown: CC => {
            (0, bz.g)(CC.nativeEvent) ? CC.stopPropagation(): "Escape" !== CC.key && (CC.stopPropagation(), "Tab" === CC.key && Kv(CC), (0, Tv.w)(CC.code) && FC())
          },
          spellCheck: "false",
          autoComplete: "off"
        })]
      })
    }));

    function jv(CC) {
      return 1.3 * CC
    }

    function Kv(CC) {
      CC.preventDefault();
      const FC = CC.target,
        {
          value: zC
        } = FC;
      let IC = FC.selectionStart,
        wC = FC.selectionEnd,
        cC = zC.slice(IC, wC);
      if (!cC.includes("\n") && !CC.shiftKey) return void document.execCommand("insertText", !1, "\t");
      for (; IC > 0 && "\n" !== zC[IC - 1];) IC--;
      const gC = "\n" === zC[wC - 1];
      gC && wC--, cC = zC.slice(IC, wC);
      const yC = cC.split("\n").map((FC => CC.shiftKey ? FC.replace(/^\t/, "") : "\t" + FC)).join("\n");
      if (CC.shiftKey && zC.slice(IC, wC) === yC) return;
      let {
        selectionStart: kC
      } = FC;
      FC.setSelectionRange(IC, wC), kC > IC && (!CC.shiftKey || "\t" === cC[0]) && (kC += CC.shiftKey ? -1 : 1), wC = IC + yC.length + (gC ? 1 : 0), document.execCommand("insertText", !1, yC), FC.setSelectionRange(kC, wC)
    }

    function Yv(CC, FC) {
      const zC = dv.b[CC];
      if (!FC) return zC.uiFontSize;
      const {
        numLines: IC,
        charsPerLine: wC
      } = (0, dv.x)(FC.width, FC.height, CC);
      return zC.uiFontSize * Math.min(zC.charsPerLine / wC, zC.numLines / IC)
    }

    function rv(CC, FC, zC) {
      return zC ? (0, dv.n)(CC, FC, zC.width, zC.height) : (0, dv.f)(CC, FC)
    }

    function Av(CC) {
      let {
        pos: FC,
        noticeboardSpan: zC,
        text: IC,
        typed: cC,
        textSize: gC,
        openedWith: yC
      } = CC;
      zC && IC === yC.text && gC === yC.textSize || (cC !== yC.text && (0, wC.reportAnalyticsClick)({
        id: "writeable_item.written",
        value: zC ? "noticeboard" : "board"
      }), NC.gameBridge.send("writeOnBoard", {
        pos: FC,
        text: IC,
        GG: (0, dv.r)(yC.text),
        textSize: gC
      }))
    }
    const ov = (0, cC.memo)((function(CC) {
        var FC, zC, IC;
        let {
          show: wC,
          onOpen: gC,
          onClose: yC
        } = CC;
        const [kC, GC] = (0, cC.useState)(null), vC = (0, cC.useRef)(null), nC = CC => {
          vC.current = CC, GC(CC)
        }, MC = (0, cC.useCallback)((() => {
          const CC = vC.current;
          vC.current = null, CC && Av(CC)
        }), []);
        (0, cC.useLayoutEffect)((() => wC ? MC : void 0), [wC, MC]), (0, rC.e)("boardEditRequested", (CC => {
          var FC, zC;
          if (!Wz.featureFlags.canSeePlayerWrittenText) return;
          if (wC) return void yC();
          if (null === CC) return;
          const {
            pos: IC,
            noticeboardSpan: cC,
            text: kC
          } = CC, GC = null !== (FC = null !== (zC = CC.textSize) && void 0 !== zC ? zC : VC.k.getItem("lastBoardTextSize")) && void 0 !== FC ? FC : 0;
          nC({
            pos: IC,
            noticeboardSpan: cC,
            text: kC,
            typed: kC,
            textSize: GC,
            openedWith: {
              text: kC,
              textSize: GC
            }
          }), VC.k.setItem("lastBoardTextSize", GC), gC()
        }));
        const NC = (0, cC.useRef)(null);
        lv(NC, wC), (0, Hz.o)(NC, {
          kind: "sign",
          submit: yC
        });
        const iC = (0, cC.useRef)(null);
        (0, cC.useLayoutEffect)((() => {
          if (wC) return (0, dz.c)((CC => {
            var FC;
            let {
              top: zC
            } = CC;
            null === (FC = iC.current) || void 0 === FC || FC.style.setProperty("--visible-top", `${zC}px`)
          }))
        }), [wC]), (0, jz.b)("WriteOnBoardOpen", wC);
        const tC = null !== (FC = null === kC || void 0 === kC ? void 0 : kC.textSize) && void 0 !== FC ? FC : 0,
          JC = Yv(tC, null !== (zC = null === kC || void 0 === kC ? void 0 : kC.noticeboardSpan) && void 0 !== zC ? zC : null),
          fC = jv(JC);
        return (0, pC.jsxs)(Cc.e, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: yC,
          escDoesExit: !0,
          show: wC,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, pC.jsx)(sv, {
            onClose: yC,
            fit: CC => rv(CC, tC, kC.noticeboardSpan),
            onText: CC => {
              nC({
                ...kC,
                text: CC,
                typed: CC
              })
            },
            textAreaRef: NC,
            fontSize: JC,
            lineHeight: fC,
            currText: null !== (IC = null === kC || void 0 === kC ? void 0 : kC.text) && void 0 !== IC ? IC : ""
          }), (0, pC.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: iC,
            onMouseDown: CC => {
              CC.preventDefault()
            },
            children: [(0, pC.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, pC.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((CC, FC) => (0, pC.jsx)(wc.h, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var CC;
                  CC = FC, nC({
                    ...kC,
                    textSize: CC,
                    text: rv(kC.typed, CC, kC.noticeboardSpan)
                  }), VC.k.setItem("lastBoardTextSize", CC)
                },
                disabled: tC === FC,
                children: CC
              }, CC)))
            })]
          })]
        })
      })),
      Cp = (0, cC.memo)((function(CC) {
        let {
          show: FC,
          onOpen: zC,
          onClose: IC
        } = CC;
        const [gC, yC] = (0, cC.useState)(""), kC = (0, cC.useRef)(""), vC = () => {
          IC(), gC !== kC.current && (0, wC.reportAnalyticsClick)({
            id: "writeable_item.written",
            value: "name_tag"
          }), NC.gameBridge.send("writeNameTag", gC)
        };
        (0, GC.d)("EditNameTag", (CC => {
          Wz.featureFlags.canSeePlayerWrittenText && null !== CC && (yC(CC), kC.current = CC, zC())
        }));
        const nC = (0, cC.useRef)(null);
        lv(nC, FC), (0, Hz.o)(nC, {
          kind: "nameTag",
          submit: vC
        });
        const MC = dv.I.nameTag.uiFontSize,
          iC = jv(MC);
        return (0, pC.jsxs)(Cc.e, {
          className: "WriteOnBoardBg",
          close: vC,
          escDoesExit: !0,
          show: FC,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, pC.jsx)("div", {
            className: "NameTagTrim",
            children: (0, pC.jsx)(sv, {
              onClose: vC,
              fit: CC => (0, dv.q)(CC.replaceAll("\n", ""), "nameTag"),
              onText: yC,
              textAreaRef: nC,
              fontSize: MC,
              lineHeight: iC,
              currText: gC
            })
          }), (0, pC.jsx)(wc.h, {
            onClick: vC,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Fp = zC(830),
      zp = zC(23230);

    function Ip(CC, FC, zC, IC, wC) {
      const cC = (0, Fp.M)(CC);
      return cC[FC] = zC, {
        pages: cC,
        title: IC,
        published: wC
      }
    }
    class wp {
      constructor(CC) {
        this.read = CC, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(CC) {
        this.clearTimer(), this.sentKey = JSON.stringify(CC), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(CC) {
        const FC = this.sentAt + 600 - Date.now();
        FC <= 0 ? this.sendIfChanged(CC) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), FC))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(CC) {
        this.clearTimer();
        const FC = JSON.stringify(CC);
        this.opening || FC === this.sentKey || (this.sentKey = FC, this.sentSinceOpen = !0, this.sentAt = Date.now(), NC.gameBridge.send("writeBook", CC))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }

    function cp(CC) {
      let {
        pages: FC,
        title: zC
      } = CC;
      return JSON.stringify([FC, zC])
    }
    const gp = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        onOpen: zC,
        onClose: IC
      } = CC;
      const [gC, yC] = (0, cC.useState)(""), [kC, vC] = (0, cC.useState)(0), [nC, MC] = (0, cC.useState)(!1), [NC, iC] = (0, cC.useState)((0, Fp.M)([])), [tC, JC] = (0, cC.useState)("Title"), [fC, UC] = (0, cC.useState)(!0), SC = () => Ip(NC, kC, gC, tC, !fC), PC = (0, cC.useRef)(SC), WC = (0, cC.useRef)(""), [VC] = (0, cC.useState)((() => new wp((() => PC.current()))));
      (0, cC.useLayoutEffect)((() => {
        PC.current = SC, VC.rendered()
      })), (0, cC.useEffect)((() => {
        if (!FC) return;
        const CC = () => {
            "hidden" === document.visibilityState && VC.saveNow()
          },
          zC = () => {
            VC.saveNow()
          };
        return document.addEventListener("visibilitychange", CC), window.addEventListener("pagehide", zC), () => {
          document.removeEventListener("visibilitychange", CC), window.removeEventListener("pagehide", zC), VC.saveNow(), cp(PC.current()) !== WC.current && (0, wC.reportAnalyticsClick)({
            id: "writeable_item.written",
            value: "book"
          })
        }
      }), [FC, VC]);
      (0, GC.d)("gameConnectionResumed", (() => {
        VC.resumed()
      })), (0, GC.d)("EditBook", (CC => {
        let {
          pages: FC,
          title: IC,
          isPublished: wC
        } = CC;
        if (Wz.featureFlags.canSeePlayerWrittenText)
          if (null !== FC) {
            var cC, gC;
            const CC = Ip(FC, 0, null !== (cC = FC[0]) && void 0 !== cC ? cC : "", IC, wC);
            VC.opened(CC), WC.current = cp(CC), iC(FC), yC(null !== (gC = FC[0]) && void 0 !== gC ? gC : ""), JC(IC), vC(0), MC(!1), UC(!wC), zC()
          } else iC((0, Fp.M)([]))
      }));
      const aC = (0, cC.useRef)(null),
        HC = (0, cC.useRef)(null);
      lv(aC, FC), (0, Hz.o)(aC, {
        kind: "book"
      }), (0, Hz.o)(HC, {
        kind: "ny"
      });
      const RC = dv.I.book.uiFontSize,
        OC = jv(RC),
        bC = CC => {
          nC && (NC[kC] = gC, MC(!1)), yC(NC[CC]), vC(CC)
        };
      return (0, pC.jsxs)(Cc.e, {
        className: "WriteOnBoardBg",
        close: () => {
          VC.saveNow(), IC()
        },
        escDoesExit: !0,
        show: FC,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, pC.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, pC.jsx)(ev, {
            className: "BookTitleTextArea SmallTextLight",
            text: tC,
            fit: CC => (0, dv.q)(CC, "ny"),
            onText: JC,
            areaRef: HC,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${OC}rem`
            },
            onKeyDown: CC => {
              fC && CC.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            readOnly: !fC
          }), (0, pC.jsx)("img", {
            src: mv("book_page", hv.g.ITEM, zp),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, pC.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, pC.jsx)(ev, {
              className: "WriteOnBookPageTextArea",
              text: gC,
              fit: CC => (0, dv.q)(CC, "book"),
              onText: CC => {
                yC(CC), MC(!0)
              },
              areaRef: aC,
              style: {
                fontSize: `${RC}rem`,
                lineHeight: `${OC}rem`
              },
              onKeyDown: CC => {
                fC && CC.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              readOnly: !fC
            })
          })]
        }), (0, pC.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, pC.jsx)(wc.h, {
            disabled: 0 === kC,
            onClick: () => {
              bC(kC - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, pC.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, pC.jsx)(wc.h, {
            disabled: 9 === kC,
            onClick: () => {
              bC(kC + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, pC.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, pC.jsx)(wc.h, {
            onClick: () => {
              UC(!fC), VC.save({
                ...SC(),
                published: fC
              })
            },
            className: "BookNavButton",
            children: fC ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var yp = zC(5138),
      kp = zC(13765);

    function Gp(CC) {
      let {
        show: FC,
        buttons: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), wC = (0, cC.useRef)(null);
      return (0, cC.useEffect)((() => {
        var CC, zC;
        const IC = FC ? (0, yp.s)() : null;
        if (!IC || !(0, CF.n)()) return;
        const cC = (0, yp.i)().findIndex((CC => CC.id === IC));
        (0, kp.l)(null !== (CC = null === (zC = wC.current) || void 0 === zC ? void 0 : zC.children[cC]) && void 0 !== CC ? CC : null)
      }), [FC]), 0 === zC.length ? null : (0, pC.jsx)("div", {
        ref: wC,
        className: yC()("ClientGameInventoryButtons", {
          [gc.e]: !FC
        }),
        onPointerDown: CC => {
          CC.stopPropagation()
        },
        onPointerUp: CC => {
          CC.stopPropagation()
        },
        children: zC.map((CC => {
          const FC = IC(CC.labelKey);
          return (0, pC.jsxs)(wc.q, {
            className: CC.className,
            disabled: CC.disabled,
            onClick: () => {
              (0, yp.o)(CC)
            },
            ariaLabel: CC.iconOnly ? FC : void 0,
            title: CC.iconOnly ? FC : void 0,
            children: [CC.icon && (0, pC.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === CC.icon.kind && (0, pC.jsx)(qC.b, {
                itemName: CC.icon.name,
                amount: 0
              }), "image" === CC.icon.kind && (0, pC.jsx)("img", {
                src: CC.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === CC.icon.kind && (0, pC.jsx)(TC.d, {
                name: CC.icon.name
              })]
            }), !CC.iconOnly && FC]
          }, CC.id)
        }))
      })
    }
    var vp = zC(40230),
      pp = zC(39734),
      np = zC(1825);
    let Mp = null;
    window.setShowInventoryAdsOverride = CC => {
      Mp = CC
    };
    const Np = 24e4;

    function ip(CC) {
      const [FC, zC] = (0, cC.useState)(!0), [IC, wC] = (0, cC.useState)(!1), gC = (0, cC.useRef)(null), yC = (0, cC.useRef)(null), kC = (0, WC.l)("_shield"), GC = (0, cC.useRef)(null), vC = (0, WC.l)("_health"), pC = (0, cC.useRef)(null);

      function nC(CC) {
        const FC = Date.now() + CC;
        FC < yC.current || (zC(!1), clearTimeout(gC.current), yC.current = FC, gC.current = setTimeout((() => {
          zC(!0)
        }), CC))
      }
      return (0, cC.useEffect)((() => {
        nC(Np);
        const CC = np.c.subscribe("requestingPlayVideoAd", (() => {
          nC(Np)
        }));
        return () => {
          clearTimeout(gC.current), np.c.unsubscribe(CC)
        }
      }), []), (0, cC.useEffect)((() => {
        (GC.current > kC || pC.current > vC) && nC(6e4), GC.current = kC, pC.current = vC
      }), [kC, vC]), (0, cC.useEffect)((() => {
        let FC = null;
        return CC ? FC = setTimeout((() => {
          wC(!0)
        }), 250) : wC(!1), () => {
          clearTimeout(FC)
        }
      }), [CC]), {
        adsDue: FC,
        showAds: FC && IC
      }
    }
    var tp = zC(2456),
      Jp = zC(2846),
      fp = zC(6877),
      Up = zC(4863);
    let Sp = !1;

    function Pp(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null), [wC, gC] = (0, cC.useState)(!1), [yC, kC] = (0, cC.useState)(Sp), [GC, vC] = (0, cC.useState)("none"), pC = (0, Up.n)(), nC = (0, fp.e)("top"), MC = null === zC ? 1 / 0 : (window.innerWidth - zC.width) / 2 - nC.width / 2 * (0, bC.getRemInPx)(), NC = pC > MC, iC = MC < 38 * (0, bC.getRemInPx)(), tC = NC && "under" !== GC, JC = FC && !tC && null !== zC;
      (0, cC.useLayoutEffect)((() => {
        if (!JC) return;
        const CC = () => {
          Sp = wC, kC(wC)
        };
        if (wC) return void CC();
        const FC = setTimeout(CC, tp.e);
        return () => {
          clearTimeout(FC)
        }
      }), [JC, wC]);
      const fC = CC && yC && null !== zC;
      (0, cC.useLayoutEffect)((() => {
        if (0 === pC) {
          vC(fC ? iC ? "under" : "beside" : "none")
        } else fC && !NC && vC((CC => "none" === CC ? "beside" : CC))
      }), [pC, NC, iC, fC]);
      const UC = "none" !== GC;
      (0, cC.useLayoutEffect)((() => ((0, Up.d)(UC), () => {
        (0, Up.d)(!1)
      })), [UC]);
      const SC = (0, Jp.usePurchasesAllowed)(),
        PC = null !== zC && UC ? `calc(${zC.height}px + ${nC.height+(SC?1.6:0)}rem)` : null;
      return (0, jz.b)("InventoryAdUnderToasts", null !== PC && "under" === GC), (0, cC.useLayoutEffect)((() => {
        if (null === PC) return;
        const CC = document.documentElement.style;
        return CC.setProperty("--inventory-ad-height", PC), () => {
          CC.removeProperty("--inventory-ad-height")
        }
      }), [PC]), {
        onFit: IC,
        onFilled: gC,
        waitsForCards: tC
      }
    }

    function Wp(CC, FC, zC, IC) {
      const wC = IC.left * zC.width / 100 + 4,
        cC = zC.width - IC.right * zC.width / 100 - 4 - FC.width,
        gC = IC.top * zC.height / 100 + 4,
        yC = zC.height - 4 - FC.height;
      return {
        left: Math.max(wC, Math.min(CC.x - FC.width / 2, cC)),
        top: Math.max(gC, Math.min(CC.y - 48 - FC.height, yC))
      }
    }

    function Vp(CC) {
      var FC;
      let {
        draggedInfo: {
          name: zC,
          attributes: IC,
          amount: wC
        },
        toAddRef: cC
      } = CC;
      return (0, pC.jsx)("div", {
        className: "DraggedInvenItem",
        ref: cC,
        children: (0, pC.jsx)(qC.b, {
          itemName: zC,
          amount: wC,
          enchantmentTier: null === IC || void 0 === IC || null === (FC = IC.customAttributes) || void 0 === FC ? void 0 : FC.enchantmentTier,
          bar: (0, YC.h)(IC)
        })
      })
    }

    function ap(CC) {
      let {
        className: FC = "",
        displayInfo: zC,
        domRef: IC
      } = CC;
      return (0, pC.jsxs)(zc.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${FC}`,
        ref: IC,
        children: [(0, pC.jsx)(vC.d, {
          text: (0, jC.mb)(zC.name, {
            fontStyle: zC.fontStyle
          })
        }), (0, pC.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, pC.jsx)(vC.d, {
            text: zC.desc
          })
        })]
      })
    }

    function Hp(CC) {
      let {
        info: FC,
        draggedInfo: zC
      } = CC;
      const IC = (0, cC.useRef)(null);
      return (0, cC.useLayoutEffect)((() => {
        const CC = IC.current,
          {
            left: zC,
            top: wC
          } = Wp({
            x: FC.initTouchX,
            y: FC.initTouchY
          }, {
            width: CC.offsetWidth,
            height: CC.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, PC.b.get("notchSize"));
        CC.style.left = `${zC}px`, CC.style.top = `${wC}px`
      }), [FC]), (0, pC.jsxs)(zc.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: IC,
        children: [(0, pC.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: zC.amount / FC.maxAmount * 100 + "%"
          }
        }), (0, pC.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [zC.amount, "/", FC.maxAmount]
        })]
      })
    }
    var Rp = zC(990);
    const Op = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        onOpen: zC,
        onClose: IC
      } = CC;
      const wC = (0, cC.useRef)({
          pos: null
        }),
        [gC, yC] = (0, cC.useState)([0, 0, 0, 0]),
        {
          userContext: kC
        } = (0, Sc.d)();
      (0, rC.e)("ironChestOpenRequested", (CC => {
        let {
          pos: FC,
          ownerDbId: IC,
          cachedPasskey: cC
        } = CC;
        if (wC.current.pos = FC, IC !== kC.whamm) return null !== cC ? (yC(cC), void GC(cC)) : void zC();
        GC(gC)
      })), (0, rC.e)("localEffectUpdated", (CC => {
        "Thief" === CC && IC()
      }));
      const GC = CC => {
        const {
          pos: FC
        } = wC.current;
        NC.gameBridge.send("openIronChest", {
          pos: FC,
          zy: CC
        })
      };
      return (0, pC.jsx)(Cc.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: IC,
        escDoesExit: !0,
        show: FC,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, pC.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, pC.jsx)(bp, {
            zy: gC,
            onPasskeyUpdated: yC,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              GC(gC)
            }
          })
        })
      })
    }));

    function bp(CC) {
      let {
        className: FC = "",
        zy: zC,
        onPasskeyUpdated: IC,
        confirmText: wC,
        onConfirm: cC
      } = CC;
      const {
        t: gC
      } = (0, aC.D)();
      return (0, pC.jsxs)("div", {
        className: `${FC} IronChestPasskeyInput`,
        children: [(0, pC.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: gC("ironChest:passkeyInputTitle")
        }), (0, pC.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Rp.j.ironChestPasskeyLength).fill(0).map(((CC, FC) => (0, pC.jsx)(xp, {
            digit: zC[FC],
            onPasskeyDigitUpdated: CC => {
              const wC = [...zC];
              wC[FC] = CC, IC(wC)
            }
          }, FC)))
        }), (0, pC.jsx)(wc.q, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: cC,
          children: gC(wC)
        })]
      })
    }

    function xp(CC) {
      let {
        digit: FC,
        onPasskeyDigitUpdated: zC
      } = CC;
      return (0, pC.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, pC.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, pC.jsx)(wc.q, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              zC(jC.e.mod(FC + 1, 10))
            },
            children: (0, pC.jsx)(TC.d, {
              name: "angle-up"
            })
          }), (0, pC.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: FC
          }), (0, pC.jsx)(wc.q, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              zC(jC.e.mod(FC - 1, 10))
            },
            children: (0, pC.jsx)(TC.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Zp(CC) {
      return "number" === typeof CC && Number.isFinite(CC) && CC > 0
    }

    function Ep(CC, FC) {
      return Zp(FC) ? Math.floor((null !== CC && void 0 !== CC ? CC : 0) / FC) : null
    }

    function Qp(CC, FC, zC) {
      const IC = Ep(CC, FC);
      return null === IC ? 0 : IC === zC ? 100 : (null !== CC && void 0 !== CC ? CC : 0) % FC / FC * 100
    }
    var Dp = zC(40048),
      qp = zC(43204);

    function dp(CC) {
      let {
        specialItemInfo: FC,
        setHovered: zC,
        pointerDown: IC,
        pointerUp: wC,
        enchantingTablePosition: gC,
        enchantingTableBlockName: yC
      } = CC;
      const {
        t: kC
      } = (0, aC.D)(), [GC, vC] = (0, cC.useState)(null), [nC, MC] = (0, cC.useState)(null), iC = (0, WC.l)("auraPerLevel"), tC = Ep((0, rC.k)("aura"), iC), JC = CC => {
        const FC = CC.options.map((CC => Object.entries(CC.possibilities).map((CC => {
          let [FC, zC] = CC;
          return {
            str: `${FC}: ${zC>0?zC<.01?zC.toPrecision(1):zC.toFixed(2):0}%\n`,
            style: {
              color: jC.gb[FC]
            }
          }
        }))));
        MC(FC)
      };
      (0, cC.useEffect)((() => {
        if (!FC) return void vC(null);
        let CC = !0;
        return NC.gameBridge.query("enchantingOffer", {
          slot: FC.idx,
          name: FC.name,
          blockName: yC
        }).then((zC => {
          var IC, wC;
          let {
            perks: cC,
            options: gC
          } = zC;
          if (!CC) return;
          const yC = {
            isEnchantable: cC.length > 0,
            possibleEnchantments: cC,
            options: gC.map((CC => {
              let {
                level: FC,
                odds: zC
              } = CC;
              return {
                level: FC,
                possibilities: Object.fromEntries(zC.map(((CC, FC) => [`Tier ${FC+1}`, CC])))
              }
            })),
            isAlreadyEnchanted: cC.length > 0 && void 0 !== (null === (IC = FC.attributes) || void 0 === IC || null === (wC = IC.customAttributes) || void 0 === wC ? void 0 : wC.enchantmentTier)
          };
          vC(yC), JC(yC)
        })), () => {
          CC = !1
        }
      }), [FC, gC, yC]);
      const fC = [];
      for (let cC = 0; cC < qp.f; cC++) {
        const CC = null === GC || void 0 === GC ? void 0 : GC.options[cC],
          IC = !CC || null === tC || CC.level > tC;
        fC.push((0, pC.jsx)(wc.h, {
          className: "EnchantmentButton",
          onPointerEnter: CC ? CC => null === zC || void 0 === zC ? void 0 : zC()(!0, {
            name: "",
            desc: nC[cC]
          }, CC) : void 0,
          onPointerLeave: CC ? () => null === zC || void 0 === zC ? void 0 : zC()(!1) : void 0,
          onClick: IC ? void 0 : () => {
            NC.gameBridge.send("enchantItem", {
              slot: FC.idx,
              level: CC.level,
              tablePos: gC
            }), vC(null)
          },
          disabled: IC,
          children: CC ? (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [kC("enchantments:cost"), ": ", kC("enchantments:levels", {
                level: CC.level
              })]
            }), (0, pC.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, pC.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, pC.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: kC("enchantments:tier")
                }), Object.entries(CC.possibilities).map((CC => {
                  let [FC, zC] = CC;
                  return 0 === zC ? null : (0, pC.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: jC.gb[FC]
                    },
                    children: FC
                  }, FC)
                }))]
              }), (0, pC.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, pC.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: kC("enchantments:odds")
                }), Object.entries(CC.possibilities).map((CC => {
                  let [FC, zC] = CC;
                  return 0 === zC ? null : (0, pC.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: jC.gb[FC]
                    },
                    children: [zC > 0 && zC < .1 ? "<0.1" : zC.toFixed(0 < zC && zC < .95 ? 1 : 0), "%"]
                  }, FC)
                }))]
              })]
            })]
          }) : !1 === (null === GC || void 0 === GC ? void 0 : GC.isEnchantable) ? (0, pC.jsx)("h1", {
            className: "EnchantmentLevels",
            children: kC("enchantments:notEnchantable")
          }) : (0, pC.jsx)("h1", {
            className: "EnchantmentLevels",
            children: kC("enchantments:enterItem")
          })
        }, cC))
      }
      return (0, pC.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, pC.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: yC
        }), (0, pC.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, pC.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, pC.jsx)(gF, {
              idx: AC,
              setHovered: CC => {
                null === zC || void 0 === zC || zC(AC)(CC)
              },
              pointerDown: IC,
              pointerUp: wC,
              draggedInfo: null,
              specialItemInfo: FC,
              variation: "Enchanting Table"
            }), GC && GC.possibleEnchantments.length > 0 && (0, pC.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, pC.jsx)("h2", {
                children: "Possible Perks:"
              }), GC.possibleEnchantments.map((CC => (0, pC.jsxs)(cC.Fragment, {
                children: [(0, pC.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, pC.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, pC.jsx)(qC.b, {
                      itemName: `${CC} Enchantment`,
                      amount: 1
                    })
                  }), (0, pC.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: CC
                  })]
                }), (0, pC.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: kC((0, Dp.e)(CC).translationKey)
                })]
              }, CC)))]
            })]
          }), (0, pC.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [GC && GC.isAlreadyEnchanted && (0, pC.jsx)(zc.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: kC("enchantments:alreadyEnchanted")
            }), fC]
          })]
        })]
      })
    }
    var hp = zC(43206);

    function Tp(CC) {
      var FC;
      let {
        specialItemInfo: zC,
        setSpecialItemInfo: IC,
        setHovered: wC,
        pointerDown: gC,
        pointerUp: yC
      } = CC;
      const {
        t: kC
      } = (0, aC.D)(), GC = (0, rC.j)("inventory", (CC => CC.freeSlots)), [vC, nC] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        if (zC) {
          const CC = (0, hp.e)(zC.name, zC.amount);
          nC({
            salvageable: !!CC,
            produces: CC
          })
        } else nC(null)
      }), [zC, null === zC || void 0 === zC ? void 0 : zC.name, null === zC || void 0 === zC ? void 0 : zC.amount]);
      const MC = !!zC && !(null === vC || void 0 === vC || !vC.salvageable) && !(null !== (FC = vC.produces) && void 0 !== FC && FC.some((CC => {
        let {
          amt: FC
        } = CC;
        return FC < 1
      })));
      return (0, pC.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, pC.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kC("item:salvagingTable")
        }), (0, pC.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, pC.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, pC.jsx)(gF, {
              idx: AC,
              setHovered: CC => {
                null === wC || void 0 === wC || wC(AC)(CC)
              },
              pointerDown: gC,
              pointerUp: yC,
              draggedInfo: null,
              specialItemInfo: zC,
              variation: "Salvaging Table"
            })
          }), (0, pC.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, pC.jsx)(wc.h, {
              className: "SalvageButton",
              onClick: MC ? () => {
                const {
                  idx: CC,
                  name: FC,
                  amount: wC
                } = zC;
                NC.gameBridge.send("salvageItem", {
                  slot: CC,
                  name: FC,
                  amount: wC
                }) && (nC(null), IC(null))
              } : void 0,
              disabled: !MC,
              children: vC ? vC.salvageable ? vC.produces.some((CC => {
                let {
                  amt: FC
                } = CC;
                return FC < 1
              })) ? (0, pC.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pC.jsx)("div", {
                  className: "SalvageText Error",
                  children: kC("salvagingTable:notEnoughResources")
                })
              }) : GC < vC.produces.length ? (0, pC.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pC.jsx)("div", {
                  className: "SalvageText Error",
                  children: kC("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, pC.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, pC.jsx)("div", {
                  className: "SalvageText",
                  children: kC("salvagingTable:salvage")
                }), (0, pC.jsx)("div", {
                  className: "SalvageIcons",
                  children: vC.produces.map(((CC, FC) => {
                    let {
                      item: zC,
                      amt: IC
                    } = CC;
                    return (0, pC.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: zC,
                        amount: Math.floor(IC)
                      })
                    }, FC)
                  }))
                })]
              }) : (0, pC.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pC.jsx)("div", {
                  className: "SalvageText Error",
                  children: kC("salvagingTable:unsalvageable")
                })
              }) : (0, pC.jsx)(pC.Fragment, {})
            })
          })]
        })]
      })
    }
    var Bp = zC(156),
      Xp = zC(10683),
      mp = zC(4041),
      Lp = zC(2346);

    function lp(CC) {
      return /[\u0080-\uffff]/.test(CC) ? CC.normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6\u30fd\u30fe]/g, (CC => String.fromCharCode(CC.charCodeAt(0) - 96))).replace(/[\u2018\u2019\u02bc]/g, "'").replace(/i\u0307|\u0131/g, "i").replace(/\xdf/g, "ss").replace(/\u0451/g, "\u0435").replace(/[\u0622\u0623\u0625]/g, "\u0627").replace(/[\u064b-\u0652]/g, "").replace(/\u093c/g, "").replace(/\u0901/g, "\u0902") : CC.toLowerCase()
    }

    function ep(CC) {
      return [...new Set(CC.map(lp))]
    }

    function sp(CC, FC, zC) {
      var IC;
      const wC = null === (IC = FC[CC]) || void 0 === IC ? void 0 : IC.displayName;
      if ("string" === typeof wC) return zC(wC);
      const cC = NC.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(wC) ? wC.map((CC => {
        const FC = "object" === typeof CC && null !== CC && "str" in CC ? CC.str : CC;
        return "string" === typeof FC ? FC : "object" !== typeof FC || null === FC ? "" : "entityName" in FC ? (0, rG.f)(FC.entityName, cC) : "translationKey" in FC ? zC(FC.translationKey, (0, aC.r)(FC.params, cC)) : ""
      })).join("") : wC && "translationKey" in wC ? zC(wC.translationKey, (0, aC.r)(wC.params, cC)) : CC
    }
    var jp = zC(13771),
      Kp = zC(2325);

    function Yp(CC, FC) {
      const zC = CC.map((CC => {
          let {
            items: FC
          } = CC;
          return rp(FC)
        })),
        IC = new Map;
      for (const gC of zC) {
        var wC;
        IC.set(gC, (null !== (wC = IC.get(gC)) && void 0 !== wC ? wC : 0) + 1)
      }
      const cC = new Map;
      return CC.map(((CC, wC) => {
        let {
          items: gC,
          amt: yC
        } = CC, kC = 0;
        const GC = [];
        for (const zC of new Set(gC)) {
          const CC = FC(zC);
          kC += CC, CC > 0 && GC.push(zC)
        }
        0 === GC.length && GC.push(gC[0]);
        const vC = zC[wC];
        let pC = kC;
        if (IC.get(vC) > 1) {
          var nC;
          const CC = null !== (nC = cC.get(vC)) && void 0 !== nC ? nC : kC;
          pC = Math.max(Math.min(yC, CC), 0), cC.set(vC, CC - pC)
        }
        return {
          shownItems: GC,
          need: yC,
          have: pC,
          missing: Math.max(yC - pC, 0)
        }
      }))
    }

    function rp(CC) {
      return JSON.stringify([...new Set(CC)].sort())
    }

    function Ap(CC, FC, zC) {
      if ("" === CC) return 0;
      let IC = null;
      for (const wC of FC) {
        const FC = wC.indexOf(CC);
        if (0 === FC) return 0;
        FC > 0 && (IC = 1)
      }
      if (null !== IC) return IC;
      for (const wC of zC)
        if (wC.includes(CC)) return 2;
      return null
    }

    function op(CC) {
      return CC.map((CC => {
        var FC;
        return CC ? {
          name: CC.name,
          amount: null !== (FC = CC.amount) && void 0 !== FC ? FC : 1
        } : null
      }))
    }

    function Cn(CC, FC, zC) {
      const IC = [];
      for (let wC = 0; wC < CC.length; wC++) {
        const cC = CC[wC];
        if (!cC || !zC.has(cC.name)) continue;
        const gC = FC[wC],
          yC = (null === gC || void 0 === gC ? void 0 : gC.name) === cC.name ? gC.amount : 0;
        yC < cC.amount && IC.push({
          idx: wC,
          itemName: cC.name,
          amount: cC.amount - yC
        })
      }
      return IC
    }

    function Fn(CC) {
      return CC < 1e3 ? `${CC}` : CC < 1e4 ? Math.floor(CC / 100) / 10 + "k" : `${Math.floor(CC/1e3)}k`
    }
    var zn = zC(43211),
      In = zC(3872);
    const wn = wc.h,
      cn = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      gn = () => {
        const CC = (0, yz.g)();
        return CC ? CC.getPadRepeatTiming(cn) : cn
      };

    function yn(CC, FC, zC) {
      var IC, wC;
      const cC = (0, oC.w)(FC, CC);
      let gC = null === (IC = FC[CC]) || void 0 === IC ? void 0 : IC.description;
      if (zC && (null === (wC = (0, zn.g)().get(CC)) || void 0 === wC || !wC.hideIngredients)) {
        gC ? (gC = (0, jC.mb)(gC), gC.push({
          str: "\n"
        })) : gC = [], gC.push({
          str: "\n"
        }), gC.push({
          str: "Can be crafted from:\n"
        });
        for (const CC of zC) "string" === typeof CC && (gC.push({
          icon: CC,
          style: {
            fontSize: "1.5em"
          }
        }), gC.push({
          str: " "
        }), gC.push(...(0, jC.mb)((0, oC.w)(FC, CC))), gC.push({
          str: "\n"
        }))
      }
      return {
        name: cC,
        desc: gC
      }
    }

    function kn(CC) {
      let {
        name: FC,
        yk: zC
      } = CC;
      return `${FC}_${zC}`
    }

    function Gn(CC, FC) {
      const [zC, IC] = (0, cC.useState)(!1);
      (0, cC.useEffect)((() => {
        if (!CC) return void IC(!1);
        const FC = setTimeout((() => {
          IC(!0)
        }), 0);
        return () => {
          clearTimeout(FC)
        }
      }), [CC]);
      const wC = CC && zC,
        gC = (0, cC.useRef)({
          station: FC,
          at: new Map
        });
      return (gC.current.station !== FC || !wC && gC.current.at.size > 0) && (gC.current = {
        station: FC,
        at: new Map
      }), wC ? gC.current.at : null
    }

    function vn(CC) {
      var FC;
      let {
        onClick: zC,
        itemName: IC,
        recipeId: wC,
        isSelected: gC,
        haveIngredients: kC,
        craftable: GC,
        setHovered: nC,
        padActions: MC,
        marked: NC,
        lock: iC,
        itemInfo: tC
      } = CC;
      const JC = (0, cC.useRef)(null);
      return (0, jp.h)(JC, {
        press: CC => !kC || "secondary" === CC && !GC ? (MC.refuse(), !1) : "primary" === CC ? (MC.choose(), !0) : MC.craft(),
        release: MC.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, pC.jsxs)("div", {
        ref: JC,
        className: yC()("InvenItem", {
          CraftableItemNotEnoughIngredients: !kC && !iC,
          CraftableItemMarked: NC,
          CraftableItemLocked: void 0 !== iC,
          CraftableItemLockedFar: (null !== (FC = null === iC || void 0 === iC ? void 0 : iC.stepsAway) && void 0 !== FC ? FC : 1) > 1
        }),
        "data-recipe-key": wC,
        "data-click-sound": "on",
        "data-pad-inventory-default": gC ? "" : void 0,
        onClick: zC,
        style: {
          cursor: gC ? null : "pointer"
        },
        onPointerEnter: CC => {
          null === nC || void 0 === nC || nC(!0, yn(IC, tC)), !gC && (0, Kp.s)(CC.nativeEvent) && (0, kF.h)() && zC()
        },
        onPointerLeave: () => {
          null === nC || void 0 === nC || nC(!1)
        },
        children: [(0, pC.jsx)(qC.b, {
          itemName: IC,
          amount: 1
        }), NC && (0, pC.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), iC && (0, pC.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, pC.jsx)(TC.d, {
            name: "lock"
          }), (0, pC.jsx)(vC.d, {
            text: iC.tag
          })]
        })]
      })
    }

    function pn(CC) {
      let {
        idx: FC,
        status: zC,
        shownItem: IC,
        dim: wC,
        onHoverStart: gC,
        onHoverEnd: kC,
        onPadBack: GC
      } = CC;
      const vC = (0, cC.useRef)(null);
      (0, jp.h)(vC, {
        press: () => !1,
        back: GC,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const nC = zC.need > 0 ? Math.min(zC.have / zC.need, 1) : 1;
      return (0, pC.jsxs)("div", {
        ref: vC,
        className: yC()("CupTile", {
          Short: zC.missing > 0
        }),
        style: {
          width: wC,
          height: wC
        },
        "data-craft-ingredient": FC,
        onPointerEnter: gC,
        onPointerLeave: kC,
        children: [(0, pC.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${nC})`
          }
        }), (0, pC.jsx)(qC.b, {
          itemName: IC,
          amount: 0
        }), (0, pC.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [Fn(zC.have), "/", Fn(zC.need)]
        })]
      })
    }

    function nn(CC) {
      var FC, zC, IC, wC, gC;
      let {
        show: kC,
        recipeItem: {
          name: GC,
          yk: nC,
          requires: MC,
          produces: iC,
          haveIngredients: tC
        },
        detail: JC,
        onCraft: fC,
        setHovered: UC,
        craftButtonRef: SC,
        onPadBack: PC,
        showPadShortcut: WC,
        refusedCount: VC,
        lock: HC,
        itemInfo: RC
      } = CC;
      const {
        t: OC
      } = (0, aC.D)(), bC = null !== JC && !JC.roomForOne, xC = null !== (FC = null === JC || void 0 === JC ? void 0 : JC.craftAllTimes) && void 0 !== FC ? FC : 0, ZC = Yp(MC, (CC => {
        var FC;
        return null !== (FC = null === JC || void 0 === JC ? void 0 : JC.amounts[CC]) && void 0 !== FC ? FC : 0
      }));
      let EC = "4rem",
        QC = 4;
      3 === MC.length || 4 === MC.length ? EC = "3.75rem" : MC.length >= 5 && (EC = "3rem"), 4 === MC.length ? QC = 2 : MC.length <= 6 && (QC = 3);
      const DC = `calc(${QC} * ${EC} + ${QC-1} * 0.4rem + 1px)`,
        uC = (0, cC.useRef)(null),
        dC = (0, cC.useRef)(null);
      (0, cC.useLayoutEffect)((() => {
        uC.current.scrollTop = 0
      }), [GC, nC]);
      const hC = (0, cC.useRef)(VC);
      (0, cC.useEffect)((() => {
        if (VC === hC.current) return;
        hC.current = VC;
        const CC = (0, In.b)() ? [{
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
        for (const IC of null !== (FC = null === (zC = uC.current) || void 0 === zC ? void 0 : zC.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== FC ? FC : []) {
          var FC, zC;
          IC.animate(CC, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [VC]);
      const TC = (CC, FC, zC) => {
          var IC;
          if ((0, zn.g)().has(GC)) return void(zC && clearInterval(BC.current));
          const wC = null !== (IC = null === JC || void 0 === JC ? void 0 : JC.resultStackable) && void 0 !== IC && IC,
            cC = op(NC.gameBridge.latest("inventory").player),
            {
              kk: gC,
              Zg: yC,
              amountAddedToSlot: kC
            } = NC.gameBridge.send("craftRecipe", {
              name: GC,
              yk: nC,
              times: FC || CC && wC ? null : 1
            });
          if (gC > 0) {
            const FC = [],
              IC = new Set(MC.flatMap((CC => {
                let {
                  items: FC
                } = CC;
                return FC
              }))),
              gC = Cn(cC, op(NC.gameBridge.latest("inventory").player), IC).slice(0, 12),
              pC = zC ? 0 : Math.min(50, 400 / gC.length),
              nC = zC ? 220 : 320;
            for (const CC of gC) {
              var vC;
              const zC = MC.findIndex((FC => {
                  let {
                    items: zC
                  } = FC;
                  return zC.includes(CC.itemName)
                })),
                IC = null === (vC = uC.current) || void 0 === vC ? void 0 : vC.querySelector(`[data-craft-ingredient="${zC}"]`),
                wC = (0, oC.h)(CC.idx);
              IC && wC && FC.push({
                kind: "ingredient",
                itemName: CC.itemName,
                amount: CC.amount,
                Zg: CC.idx,
                from: wC,
                to: (0, oC.h)(IC),
                delayMs: Math.round(FC.length * pC),
                durationMs: nC
              })
            }
            let iC;
            if (null !== yC && kC > 0 && dC.current) {
              const CC = FC.length > 0 ? FC[FC.length - 1].delayMs + .6 * nC : 0;
              iC = {
                itemName: GC,
                amount: kC,
                Zg: yC,
                from: (0, oC.h)(dC.current),
                delayMs: Math.round(CC)
              }
            }
            fC(iC, CC && !wC ? yC : null, FC), pp.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        BC = (0, cC.useRef)(null);
      (0, cC.useEffect)((() => () => {
        clearInterval(BC.current)
      }), []);
      const XC = (CC, FC) => {
          TC(CC, !1, !1), clearInterval(BC.current), FC && (BC.current = setTimeout((() => {
            BC.current = setInterval((() => {
              TC(CC, !1, !0)
            }), FC.intervalMs)
          }), FC.initialDelayMs))
        },
        mC = () => {
          clearInterval(BC.current)
        },
        LC = !tC || bC || Boolean(HC),
        lC = (0, cC.useRef)(null),
        eC = null !== (zC = null === (IC = (0, Oz.e)()) || void 0 === IC ? void 0 : IC.hideButtonHints) && void 0 !== zC && zC,
        sC = null !== (wC = null === (gC = (0, yz.g)()) || void 0 === gC ? void 0 : gC.getBoundButton("inventorySecondary")) && void 0 !== wC ? wC : null,
        jC = () => !LC && (TC(!1, !0, !1), !0);
      (0, jp.h)(SC, {
        press: CC => "secondary" === CC ? jC() : !LC && (XC(!1, gn()), !0),
        release: mC,
        back: PC,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, jp.h)(lC, {
        press: jC,
        back: PC,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [KC, YC] = (0, cC.useState)(0), [rC, AC] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        if (!0 === kC) {
          YC(0);
          const CC = setInterval((() => {
            YC((CC => CC + 1))
          }), 1e3);
          return () => {
            clearInterval(CC)
          }
        }
        return () => {}
      }), [kC]);
      const CF = null === JC || void 0 === JC ? void 0 : JC.ingredientsCraftedFrom,
        FF = (0, cC.useRef)(UC);
      (0, cC.useEffect)((() => {
        FF.current = UC
      }), [UC]);
      const zF = !(null === HC || void 0 === HC || !HC.hideIngredients);
      (0, cC.useEffect)((() => {
        var CC, FC;
        if (!rC) return;
        if (zF) return AC(null), void(null === (FC = FF.current) || void 0 === FC || FC.call(FF, !1));
        const zC = rC[KC % rC.length];
        null === (CC = FF.current) || void 0 === CC || CC.call(FF, !0, yn(zC, RC, null === CF || void 0 === CF ? void 0 : CF[zC]))
      }), [rC, KC, RC, CF, zF]);
      const IF = !!HC,
        wF = (0, cC.useRef)(!1);
      (0, cC.useEffect)((() => {
        var CC;
        IF && (clearInterval(BC.current), zF && wF.current && (wF.current = !1, null === (CC = FF.current) || void 0 === CC || CC.call(FF, !1)))
      }), [IF, zF]);
      const cF = (0, oC.w)(RC, GC);
      return (0, pC.jsxs)("div", {
        ref: uC,
        className: "CraftableInfo SmallTextBold",
        children: [(0, pC.jsx)("div", {
          className: "CraftableHeader",
          children: (0, pC.jsx)(vC.d, {
            text: cF
          })
        }), !zF && (0, pC.jsx)("div", {
          className: yC()("CraftableIngredients", {
            Compact: MC.length >= 5
          }),
          style: {
            maxWidth: DC
          },
          children: ZC.map(((CC, FC) => {
            const zC = CC.shownItems[KC % CC.shownItems.length];
            return (0, pC.jsx)(pn, {
              idx: FC,
              status: CC,
              shownItem: zC,
              dim: EC,
              onHoverStart: () => {
                AC(CC.shownItems)
              },
              onHoverEnd: () => {
                AC(null), null === UC || void 0 === UC || UC(!1)
              },
              onPadBack: PC
            }, FC)
          }))
        }), HC && (0, pC.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, pC.jsx)(vC.d, {
            text: HC.reason
          })
        }), !HC && (!tC || bC) && (0, pC.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!tC && "Missing ingredients", (0, pC.jsx)("br", {}), bC && "Inventory is full"]
        }), !zF && (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsxs)(wn, {
            ref: SC,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: CC => {
              XC((0, oC.A)(CC), (0, Kp.s)(CC.nativeEvent) ? gn() : cn)
            },
            onPointerUp: mC,
            onPointerLeave: mC,
            disabled: LC,
            children: [WC && sC && !LC && !eC && (0, pC.jsx)(Rz.d, {
              className: "CraftShortcutGlyph",
              glyph: sC
            }), (0, pC.jsx)("div", {
              ref: dC,
              className: "DoCraftItem",
              onPointerEnter: () => {
                wF.current = !0, null === UC || void 0 === UC || UC(!0, yn(GC, RC))
              },
              onPointerLeave: () => {
                wF.current = !1, null === UC || void 0 === UC || UC(!1)
              },
              children: (0, pC.jsx)(qC.b, {
                itemName: GC,
                amount: iC
              })
            })]
          }), (0, pC.jsxs)(wn, {
            ref: lC,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: CC => {
              TC((0, oC.A)(CC), !0, !1)
            },
            disabled: LC,
            children: [(0, pC.jsx)("span", {
              className: "CraftAllLabel",
              children: OC("general:craftAll")
            }), xC > 0 && (0, pC.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", Fn(xC)]
            })]
          })]
        })]
      })
    }

    function Mn(CC) {
      let {
        selectedIdx: FC,
        hidden: zC
      } = CC;
      const IC = (0, CF.C)(),
        wC = (0, cC.useRef)(null);
      return (0, cC.useLayoutEffect)((() => {
        const CC = wC.current,
          IC = null === CC || void 0 === CC ? void 0 : CC.parentElement;
        if (!IC || !CC) return;
        const cC = IC.querySelector(".CraftableItems");
        zC && (CC.style.opacity = "0");
        const gC = new ResizeObserver((() => {
            var wC, gC;
            if (zC) return void(CC.style.opacity = "0");
            const yC = null === cC || void 0 === cC ? void 0 : cC.children[FC],
              kC = null === (wC = null !== (gC = null === yC || void 0 === yC ? void 0 : yC.querySelector(".InvenItem")) && void 0 !== gC ? gC : yC) || void 0 === wC ? void 0 : wC.getBoundingClientRect();
            if (!kC || 0 === kC.width) return void(CC.style.opacity = "0");
            const GC = IC.getBoundingClientRect();
            CC.style.opacity = "1", CC.style.width = `${kC.width}px`, CC.style.height = `${kC.height}px`, CC.style.transform = `translate(${kC.left-GC.left+IC.scrollLeft}px, ${kC.top-GC.top+IC.scrollTop}px)`
          })),
          yC = new MutationObserver((() => {
            gC.unobserve(IC), gC.observe(IC)
          }));
        return gC.observe(IC), cC && (yC.observe(cC, {
          childList: !0,
          subtree: !0
        }), gC.observe(cC)), () => {
          yC.disconnect(), gC.disconnect()
        }
      }), [FC, zC]), (0, pC.jsx)("div", {
        ref: wC,
        className: yC()("SelectionReticle", {
          Secondary: IC
        })
      })
    }

    function Nn(CC, FC, zC) {
      return CC ? (0, Bp.b)(Xp.h, CC) ? sp(CC, FC, zC) : CC : zC("classicGame:handCrafting")
    }

    function tn(CC, FC) {
      return CC === FC || null !== CC && null !== FC && CC.name === FC.name && CC.yk === FC.yk
    }

    function Jn(CC) {
      var FC, zC, IC;
      let {
        show: wC,
        onCraft: gC,
        dispatchSelectedCraftable: yC,
        selectedCraftable: kC,
        craftingStation: GC,
        setHovered: vC
      } = CC;
      const {
        t: nC
      } = (0, aC.D)(), [MC, iC] = (0, cC.useState)(""), [tC, JC] = (0, cC.useState)(0);
      (0, cC.useEffect)((() => {
        wC || (iC(""), JC((CC => CC + 1)))
      }), [wC]);
      const [fC, UC] = (0, cC.useState)(GC);
      fC !== GC && (UC(GC), "" !== MC && (iC(""), JC((CC => CC + 1))));
      const SC = (0, cC.useRef)(null),
        PC = (0, cC.useRef)(null),
        WC = (0, kF.j)(),
        VC = WC.showing && "recipe" === WC.kind,
        [HC, RC] = (0, cC.useState)(0),
        OC = null !== GC && void 0 !== GC ? GC : null,
        bC = (0, cC.useRef)(null),
        xC = CC => {
          return !((FC = bC.current) === (zC = CC) || null !== FC && null !== zC && FC.station === zC.station && tn(FC.recipe, zC.recipe)) && (bC.current = CC, NC.gameBridge.send("focusCrafting", CC), !0);
          var FC, zC
        };
      xC(wC ? {
        station: OC,
        recipe: (null === (FC = bC.current) || void 0 === FC ? void 0 : FC.station) === OC ? bC.current.recipe : null
      } : null);
      let ZC = NC.gameBridge.latest("crafting");
      const EC = (0, rC.k)("itemInfo"),
        QC = lp(MC).trim(),
        DC = "" !== QC,
        uC = (0, cC.useMemo)((() => {
          const CC = new Map;
          return FC => {
            let zC = CC.get(FC);
            return void 0 === zC && (zC = ep([FC, sp(FC, EC, nC)]), CC.set(FC, zC)), zC
          }
        }), [EC, nC]),
        qC = (0, zn.B)(),
        dC = (0, zn.x)(),
        hC = (0, zn.C)(),
        TC = Gn(wC, GC);
      let BC = ZC.recipes.filter((CC => {
        let {
          listed: FC
        } = CC;
        return FC
      }));
      if (DC) {
        const CC = [];
        for (const FC of ZC.recipes) {
          var XC;
          const zC = null !== (XC = dC.get(FC.name)) && void 0 !== XC && XC.hideIngredients ? [] : FC.requires.flatMap((CC => {
              let {
                items: FC
              } = CC;
              return FC.flatMap(uC)
            })),
            IC = Ap(QC, uC(FC.name), zC);
          null !== IC && CC.push({
            item: FC,
            rank: IC
          })
        }
        CC.sort(((CC, FC) => CC.rank - FC.rank)), BC = CC.map((CC => {
          let {
            item: FC
          } = CC;
          return FC
        }))
      } else {
        if (TC && TC.size > 0) {
          const CC = ZC.recipes.filter((CC => !CC.listed && TC.has(kn(CC))));
          BC = BC.concat(CC)
        }
        BC = (0, zn.j)(BC, qC, dC, hC), TC && (BC = (0, zn.i)(BC, TC, kn))
      }
      const mC = CC => BC.find((FC => kn(FC) === CC)),
        LC = `${GC}|${MC}`,
        [lC, eC] = (0, cC.useState)(null),
        sC = (null === lC || void 0 === lC ? void 0 : lC.context) === LC ? lC.key : null,
        jC = kC ? kn(kC) : null,
        KC = null !== (zC = null !== (IC = mC(jC)) && void 0 !== IC ? IC : mC(sC)) && void 0 !== zC ? zC : BC[0],
        YC = KC ? kn(KC) : null,
        AC = KC ? {
          name: KC.name,
          yk: KC.yk
        } : null;
      wC && xC({
        station: OC,
        recipe: AC
      }) && (ZC = NC.gameBridge.latest("crafting")), YC !== jC && YC !== sC && eC(YC ? {
        context: LC,
        key: YC
      } : null), (0, cC.useEffect)((() => () => {
        bC.current = null, NC.gameBridge.send("focusCrafting", null)
      }), []);
      const oC = tn(ZC.detail, AC) ? ZC.detail : null,
        CF = null !== oC && !oC.roomForOne,
        FF = BC.findIndex((CC => kn(CC) === kn(KC))),
        zF = () => PC.current ? (0, jp.d)(PC.current) : null,
        IF = (0, cC.useRef)(null),
        wF = (0, cC.useRef)(0);
      wF.current++;
      const cF = wF.current;
      (0, cC.useEffect)((() => {
        const CC = IF.current;
        if (!CC || cF <= CC.afterRender) return;
        if (IF.current = null, CC.key !== YC) return;
        const FC = zF();
        var zC;
        null !== FC && void 0 !== FC && FC.press("primary") && !CC.held && (null === (zC = FC.release) || void 0 === zC || zC.call(FC))
      }));
      const gF = CC => {
          const FC = {
            name: CC.name,
            yk: CC.yk
          };
          return {
            choose: () => {
              (0, uF.r)(), yC(FC), (0, kp.l)(PC.current)
            },
            craft: () => {
              var CC, zC;
              return yC(FC), kn(FC) !== kn(KC) ? (IF.current = {
                key: kn(FC),
                held: !0,
                afterRender: wF.current
              }, !0) : null !== (CC = null === (zC = zF()) || void 0 === zC ? void 0 : zC.press("primary")) && void 0 !== CC && CC
            },
            stopCraft: () => {
              var CC, FC;
              IF.current ? IF.current.held = !1 : null === (CC = zF()) || void 0 === CC || null === (FC = CC.release) || void 0 === FC || FC.call(CC)
            },
            refuse: () => {
              kn(FC) !== kn(KC) && yC(FC), RC((CC => CC + 1))
            }
          }
        },
        yF = () => {
          var CC, FC, zC;
          (0, kp.l)(null !== (CC = null === (FC = SC.current) || void 0 === FC || null === (zC = FC.querySelector(".CraftableItems")) || void 0 === zC ? void 0 : zC.children[FF]) && void 0 !== CC ? CC : null)
        },
        GF = BC.map(kn).join("|"),
        vF = (0, cC.useRef)(GF);
      return (0, cC.useEffect)((() => {
        vF.current !== GF && (vF.current = GF, VC && FF >= 0 && (0, kF.h)() && yF())
      })), (0, pC.jsxs)("div", {
        className: "Craftables",
        children: [(0, pC.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Nn(GC, EC, nC)
        }), (0, pC.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, pC.jsx)(Lp.e, {
            className: "CraftingSearch",
            placeholderText: nC("general:searchRecipes"),
            defaultValue: MC,
            maxLength: 100,
            onValueChange: CC => {
              iC(CC)
            },
            blurOnEnter: !0
          }, tC), 0 === BC.length && DC && (0, pC.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: nC("general:noRecipesMatchSearch")
          }), BC.length > 0 && (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsxs)("div", {
              ref: SC,
              className: "CraftablesLeftSide",
              children: [(0, pC.jsx)(mp.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(BC.map((CC => {
                  let {
                    name: FC,
                    yk: zC,
                    haveIngredients: IC
                  } = CC;
                  return {
                    name: FC,
                    yk: zC,
                    haveIngredients: IC
                  }
                })))],
                observing: wC,
                children: BC.map((CC => {
                  const {
                    name: FC,
                    yk: zC,
                    haveIngredients: IC
                  } = CC, wC = kn(CC);
                  return (0, pC.jsx)(vn, {
                    recipeId: wC,
                    itemName: FC,
                    onClick: () => {
                      yC({
                        name: FC,
                        yk: zC
                      })
                    },
                    isSelected: kn(KC) === wC,
                    haveIngredients: IC,
                    craftable: IC && !dC.has(FC) && !(kn(KC) === wC && CF),
                    setHovered: vC,
                    padActions: gF(CC),
                    marked: qC.has(FC),
                    lock: dC.get(FC),
                    itemInfo: EC
                  }, wC)
                }))
              }), (0, pC.jsx)(Mn, {
                selectedIdx: FF,
                hidden: VC && WC.steppingSlots
              })]
            }), (0, pC.jsx)(nn, {
              show: wC,
              recipeItem: KC,
              detail: oC,
              onCraft: gC,
              setHovered: vC,
              craftButtonRef: PC,
              onPadBack: yF,
              showPadShortcut: VC,
              refusedCount: HC,
              lock: dC.get(KC.name),
              itemInfo: EC
            })]
          })]
        })]
      })
    }
    const fn = "ScrollbarTouchStrip";

    function Un(CC, FC, zC) {
      var IC;
      const wC = CC.elementFromPoint(FC, zC);
      return null !== wC && wC.classList.contains(fn) ? null !== (IC = CC.elementsFromPoint(FC, zC).find((CC => !CC.classList.contains(fn)))) && void 0 !== IC ? IC : null : wC
    }

    function Sn(CC) {
      let {
        y: FC,
        clientHeight: zC,
        scrollHeight: IC,
        scrollTop: wC
      } = CC;
      const cC = zC,
        gC = Math.max(1, IC - zC),
        yC = Math.min(cC, cC * zC / Math.max(1, IC)),
        kC = (cC - yC) * Math.min(gC, Math.max(0, wC)) / gC,
        GC = Math.max(0, (44 - yC) / 2);
      return FC >= kC - GC && FC <= kC + yC + GC ? {
        kind: "drag",
        scrollPerPixel: gC / Math.max(1, cC - yC)
      } : {
        kind: "page",
        by: (FC < kC ? -1 : 1) * zC * .875
      }
    }

    function Pn(CC, FC) {
      let zC = 0,
        IC = 0,
        wC = CC;
      for (; wC !== FC;) {
        zC += wC.offsetLeft, IC += wC.offsetTop;
        const CC = wC.offsetParent;
        if (!CC) return null;
        CC !== FC && (zC += CC.clientLeft, IC += CC.clientTop), wC = CC
      }
      return {
        x: zC,
        y: IC
      }
    }

    function Wn(CC) {
      let {
        scrollerRef: FC,
        panel: zC,
        stopAt: IC
      } = CC;
      const wC = (0, cC.useRef)(null);
      (0, cC.useEffect)((() => {
        const CC = FC.current,
          cC = wC.current;
        if (!CC || !cC) return;
        const gC = () => {
          var FC, wC;
          const gC = CC.scrollHeight - CC.clientHeight > 1;
          cC.style.display = gC ? "" : "none";
          const yC = gC && cC.offsetParent ? Pn(CC, cC.offsetParent) : null;
          if (!yC) return void(cC.style.display = "none");
          const kC = yC.x + CC.clientLeft + CC.clientWidth,
            GC = yC.y + CC.clientTop;
          let vC = 44;
          const pC = CC.getBoundingClientRect(),
            nC = CC.offsetWidth / Math.max(1, pC.width),
            MC = pC.left + (CC.clientLeft + CC.clientWidth) / nC,
            NC = null === IC || void 0 === IC || null === (FC = IC()) || void 0 === FC ? void 0 : FC.getBoundingClientRect(),
            iC = !!NC && NC.top < pC.bottom && NC.bottom > pC.top && NC.left >= MC && NC ? NC.left : null === zC || void 0 === zC || null === (wC = zC()) || void 0 === wC ? void 0 : wC.getBoundingClientRect().right;
          void 0 !== iC && (vC = Math.max(0, Math.min(vC, (iC - MC) * nC))), cC.style.left = `${kC}px`, cC.style.top = `${GC}px`, cC.style.width = `${vC}px`, cC.style.height = `${CC.clientHeight}px`
        };
        gC(), window.addEventListener("resize", gC);
        const yC = new ResizeObserver(gC);
        yC.observe(CC);
        const kC = () => {
          for (const FC of CC.children) yC.observe(FC)
        };
        kC();
        const GC = new MutationObserver((() => {
          kC(), gC()
        }));
        GC.observe(CC, {
          childList: !0
        });
        for (const FC of [cC.parentElement, cC.offsetParent, null === zC || void 0 === zC ? void 0 : zC(), null === IC || void 0 === IC ? void 0 : IC()]) FC && yC.observe(FC);
        return () => {
          window.removeEventListener("resize", gC), yC.disconnect(), GC.disconnect()
        }
      }), [FC, zC, IC]);
      return (0, pC.jsx)("div", {
        ref: wC,
        className: fn,
        onPointerDown: CC => {
          const zC = FC.current,
            IC = wC.current;
          if (!zC || !IC) return;
          CC.preventDefault(), CC.stopPropagation();
          const cC = IC.getBoundingClientRect(),
            gC = IC.offsetHeight / Math.max(1, cC.height),
            yC = Sn({
              y: (CC.clientY - cC.top) * gC,
              clientHeight: zC.clientHeight,
              scrollHeight: zC.scrollHeight,
              scrollTop: zC.scrollTop
            });
          if ("page" === yC.kind) return void zC.scrollBy({
            top: yC.by,
            behavior: "smooth"
          });
          IC.setPointerCapture(CC.pointerId);
          const kC = CC.pointerId,
            GC = CC.clientY,
            vC = zC.scrollTop,
            pC = CC => {
              CC.pointerId === kC && (zC.scrollTop = vC + (CC.clientY - GC) * gC * yC.scrollPerPixel)
            },
            nC = CC => {
              CC.pointerId === kC && (IC.removeEventListener("pointermove", pC), IC.removeEventListener("pointerup", nC), IC.removeEventListener("pointercancel", nC))
            };
          IC.addEventListener("pointermove", pC), IC.addEventListener("pointerup", nC), IC.addEventListener("pointercancel", nC)
        },
        onWheel: CC => {
          const zC = FC.current;
          if (zC) {
            const FC = CC.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : CC.deltaMode === WheelEvent.DOM_DELTA_PAGE ? zC.clientHeight : 1;
            zC.scrollTop += CC.deltaY * FC
          }
        },
        onPointerUp: CC => CC.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var Vn = zC(3105),
      an = zC(13753);
    class Hn {
      constructor(CC, FC, zC) {
        this.commit = CC, this.delayMs = FC, this.defers = zC, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const CC = this.pending;
          null !== CC && (this.pending = null, this.commit(CC))
        }
      }
      type(CC) {
        this.pending = CC, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(CC) {
        var FC;
        return null !== (FC = this.pending) && void 0 !== FC ? FC : CC
      }
      isHeld() {
        return this.held
      }
      setHeld(CC) {
        this.held = CC, CC || this.flush()
      }
    }

    function Rn(CC, FC) {
      for (let zC = CC.indexOf(FC); - 1 !== zC; zC = CC.indexOf(FC, zC + 1))
        if (0 === zC || !/[\p{L}\p{M}\p{N}]/u.test(CC[zC - 1])) return !0;
      return !1
    }

    function On() {
      const CC = (0, Ag.creativeItemIds)();
      return {
        names: CC.map((CC => {
          var FC;
          return [lp(null !== (FC = (0, rg.h)(CC)) && void 0 !== FC ? FC : "")]
        })),
        altNames: [...(0, Ag.creativeAltNames)()].map((FC => {
          let [zC, IC] = FC;
          return [CC.indexOf(zC), ep(IC)]
        }))
      }
    }

    function bn(CC, FC) {
      const zC = lp(FC);
      return CC.includes(zC) ? CC : [...CC, zC]
    }

    function xn(CC, FC) {
      return CC.includes(FC) ? CC === FC ? 0 : Rn(CC, FC) ? 1 : 2 : null
    }

    function Zn(CC, FC) {
      let {
        names: zC,
        altNames: IC
      } = CC;
      const wC = [
        [],
        [],
        []
      ];
      for (const [gC, yC] of zC.entries()) {
        let CC = null;
        for (const zC of yC) {
          const IC = xn(zC, FC);
          null !== IC && (null === CC || IC < CC) && (CC = IC)
        }
        null !== CC && wC[CC].push(gC)
      }
      const cC = new Set(wC.flat());
      for (const [gC, yC] of IC) yC.some((CC => CC.includes(FC))) && cC.add(gC);
      return [...cC]
    }
    class En {
      constructor(CC) {
        this.onShownNames = CC, this.english = null, this.shown = null, this.wanted = null, this.timer = void 0
      }
      getEnglish() {
        var CC;
        const FC = (0, rg.i)();
        return (null === (CC = this.english) || void 0 === CC ? void 0 : CC.version) !== FC && (this.english = {
          version: FC,
          names: On()
        }), this.english.names
      }
      getWithShown(CC) {
        var FC;
        return (null === (FC = this.shown) || void 0 === FC ? void 0 : FC.source.t) === CC ? this.shown.names : null
      }
      readShown(CC, FC) {
        var zC;
        (null === (zC = this.wanted) || void 0 === zC ? void 0 : zC.itemInfo) === CC && this.wanted.t === FC || (this.wanted = {
          itemInfo: CC,
          t: FC
        }, void 0 === this.timer && this.startReading(this.wanted))
      }
      stop() {
        clearTimeout(this.timer), this.timer = void 0, this.wanted = null
      }
      startReading(CC) {
        const {
          names: FC,
          altNames: zC
        } = this.getEnglish(), IC = (0, Ag.creativeItemIds)(), wC = [], cC = () => {
          const gC = performance.now() + 6;
          for (; wC.length < FC.length;) {
            var yC;
            if (performance.now() >= gC) return void(this.timer = setTimeout(cC));
            const zC = null !== (yC = (0, rg.h)(IC[wC.length])) && void 0 !== yC ? yC : "";
            wC.push(bn(FC[wC.length], sp(zC, CC.itemInfo, CC.t)))
          }
          this.timer = void 0, this.shown = {
            source: CC,
            names: {
              names: wC,
              altNames: zC
            }
          }, null !== this.wanted && this.wanted !== CC && this.startReading(this.wanted), this.onShownNames()
        };
        this.timer = setTimeout(cC)
      }
    }

    function Qn(CC, FC) {
      let {
        show: zC,
        inEnglish: IC,
        t: wC
      } = FC;
      const gC = zC && "" !== CC,
        yC = (0, cC.useRef)(gC);
      yC.current = gC;
      const [, kC] = (0, cC.useReducer)((CC => CC + 1), 0), [GC] = (0, cC.useState)((() => new En((() => {
        yC.current && kC()
      }))));
      (0, cC.useEffect)((() => () => {
        GC.stop()
      }), [GC]);
      const vC = (0, rC.j)("itemInfo", (CC => gC && !IC ? CC : null));
      (0, cC.useEffect)((() => {
        null !== vC && GC.readShown(vC, wC)
      }), [GC, vC, wC]);
      const pC = IC ? null : GC.getWithShown(wC);
      return {
        names: "" === CC ? null : null !== pC && void 0 !== pC ? pC : GC.getEnglish(),
        reading: gC && !IC && null === pC,
        readAhead: () => {
          IC || GC.readShown(NC.gameBridge.latest("itemInfo"), wC)
        }
      }
    }
    var Dn = zC(1623);
    const un = () => document.querySelector(".Inventory .InvenBodyRight"),
      qn = () => document.querySelector(".Inventory .InvenLeftSide");

    function dn(CC) {
      return null === CC ? "creativeInventory:all" : `creativeInventory:${CC}`
    }

    function hn(CC) {
      let {
        category: FC
      } = CC;
      return null === FC ? (0, pC.jsx)(TC.d, {
        name: "layer-group"
      }) : (0, pC.jsx)(qC.b, {
        itemName: Ag.creativeItemCategoryIcons[FC],
        amount: 0
      })
    }

    function Tn(CC) {
      let {
        labelKey: FC,
        isSelected: zC,
        onSelect: IC,
        setHovered: wC,
        children: cC
      } = CC;
      return (0, pC.jsx)("div", {
        className: yC()("CreativeCategoryTab", {
          Selected: zC
        }),
        "data-click-sound": "on",
        onClick: IC,
        onPointerEnter: CC => {
          (0, oC.s)(CC) || wC(!0, {
            name: {
              translationKey: FC
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          wC(!1)
        },
        children: cC
      })
    }

    function Bn(CC) {
      let {
        categories: FC,
        selectedCategory: zC,
        onSelect: IC
      } = CC;
      const {
        t: wC
      } = (0, aC.D)(), [gC, kC] = (0, cC.useState)(!1), GC = (0, cC.useRef)(null), vC = (0, cC.useCallback)((() => {
        kC(!1)
      }), []);
      return (0, Vn.d)(GC, vC), (0, pC.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: GC,
        children: [(0, pC.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            kC(!gC)
          },
          children: [(0, pC.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, pC.jsx)(hn, {
              category: zC
            })
          }), (0, pC.jsx)("span", {
            children: wC(dn(zC))
          }), (0, pC.jsx)(TC.d, {
            name: gC ? "caret-up" : "caret-down"
          })]
        }), gC && (0, pC.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: FC.map((CC => (0, pC.jsxs)("div", {
            className: yC()("CreativeCategoryDropdownOption", {
              Selected: zC === CC
            }),
            "data-click-sound": "on",
            onClick: () => {
              IC(CC), kC(!1)
            },
            children: [(0, pC.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, pC.jsx)(hn, {
                category: CC
              })
            }), (0, pC.jsx)("span", {
              children: wC(dn(CC))
            })]
          }, null !== CC && void 0 !== CC ? CC : "all")))
        })]
      })
    }
    const Xn = (0, cC.memo)((function(CC) {
      let {
        creativeScrollDiv: FC,
        playerInvenNumSlots: zC,
        getSetHoveringForIdx: IC,
        getPointerDownForIdx: wC,
        getPointerUpForIdx: gC,
        creativeSearchVal: kC,
        setCreativeSearchVal: vC,
        creativeCategory: nC,
        setCreativeCategory: MC,
        show: iC
      } = CC;
      const {
        t: tC,
        selectedLanguage: JC
      } = (0, aC.D)(), fC = (0, rC.k)("creativeVisibility"), {
        userContext: UC
      } = (0, Sc.d)(), SC = (0, WC.l)("canUseDevCreativeItems"), VC = UC.playerHasRank("developer") || !!SC, HC = (0, cC.useMemo)((() => en(fC, VC)), [fC, VC]);
      (0, cC.useEffect)((() => {
        const CC = (0, Ag.creativeItemIds)();
        NC.gameBridge.send("prewarmCreativeIcons", HC.filter((FC => !(0, Ag.showOnlyInCreativeCategory)(CC[FC]))).slice(0, 63).map((FC => String(CC[FC]))))
      }), [HC]);
      const RC = (0, cC.useMemo)((() => {
          const CC = (0, Ag.creativeItemIds)(),
            FC = new Set(HC.map((FC => (0, Ag.creativeCategoryOf)(CC[FC]))));
          return Ag.creativeItemCategories.filter((CC => FC.has(CC)))
        }), [HC]),
        OC = null !== nC && RC.includes(nC) ? nC : null,
        bC = JC.code === Dn.c.ENGLISH,
        xC = lp(kC),
        ZC = bC ? xC : xC.trim(),
        {
          names: EC,
          reading: QC,
          readAhead: DC
        } = Qn(ZC, {
          show: iC,
          inEnglish: bC,
          t: tC
        }),
        uC = (0, cC.useMemo)((() => null === EC ? HC : sn(ZC, EC, fC, VC)), [HC, ZC, EC, fC, VC]),
        qC = (0, cC.useMemo)((() => {
          const CC = (0, Ag.creativeItemIds)();
          if (null !== OC) {
            const FC = uC.filter((FC => (0, Ag.creativeCategoryOf)(CC[FC]) === OC));
            return "" !== ZC ? FC : (0, Ag.orderCreativeTabIdxs)(FC)
          }
          return "" === ZC ? uC.filter((FC => !(0, Ag.showOnlyInCreativeCategory)(CC[FC]))) : uC
        }), [uC, OC, ZC]),
        dC = (0, cC.useMemo)((() => qC.map((CC => {
          const FC = zC + CC;
          return (0, pC.jsx)(gF, {
            idx: FC,
            draggedInfo: null,
            specialItemInfo: null,
            setHovered: IC(FC),
            pointerDown: wC(FC),
            pointerUp: gC(FC)
          }, FC)
        }))), [qC, zC, IC, wC, gC]),
        hC = IC();

      function BC(CC) {
        MC(CC), FC.current.scrollTop = 0
      }
      const XC = [null, ...RC],
        {
          isTouchScreen: mC
        } = (0, PC.q)(["isTouchScreen"]),
        LC = !mC,
        lC = (0, cC.useRef)(null),
        [eC, sC] = (0, cC.useState)(0);
      (0, cC.useEffect)((() => {
        const CC = lC.current;
        if (!CC) return;
        const FC = new ResizeObserver((CC => {
          sC(CC[0].contentRect.height)
        }));
        return FC.observe(CC), () => {
          FC.disconnect()
        }
      }), [LC]);
      const jC = (0, cC.useRef)(null),
        KC = (0, cC.useCallback)((function CC() {
          "up" === jC.current ? FC.current.scrollTop -= 10 : "down" === jC.current && (FC.current.scrollTop += 10), jC.current && requestAnimationFrame(CC)
        }), [FC]),
        YC = (0, cC.useCallback)((function(CC) {
          jC.current || (jC.current = CC, KC())
        }), [KC]);

      function AC() {
        jC.current = null
      }
      const oC = (0, cC.useRef)({
        creativeSearchVal: kC,
        setCreativeSearchVal: vC
      });
      oC.current = {
        creativeSearchVal: kC,
        setCreativeSearchVal: vC
      };
      const [FF] = (0, cC.useState)((() => new Hn((CC => {
        oC.current.setCreativeSearchVal(CC)
      }), 250, CF.n))), zF = CC => {
        var zC;
        null === (zC = FC.current) || void 0 === zC || zC.classList.toggle("CreativeItemSlotsStale", CC)
      };
      (0, GC.d)(an.b, (CC => {
        FF.setHeld(CC), CC || zF(!1)
      })), (0, cC.useEffect)((() => FF.flush), [FF]);
      const IF = (0, pC.jsx)(Lp.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: kC,
          maxLength: 1e4,
          onValueChange: (CC, FC) => {
            "" === FF.getTyped(oC.current.creativeSearchVal) && "" !== CC && MC(null), FF.type(CC), zF(FF.isHeld())
          },
          onEnter: FF.flush,
          blurOnEnter: !0
        }),
        wF = (0, pC.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [mC && (0, pC.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, pC.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, uF.r)(), YC("up")
              },
              onPointerLeave: AC,
              onPointerUp: AC,
              children: (0, pC.jsx)(TC.d, {
                name: "arrow-up"
              })
            }), (0, pC.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, uF.r)(), YC("down")
              },
              onPointerLeave: AC,
              onPointerUp: AC,
              children: (0, pC.jsx)(TC.d, {
                name: "arrow-up"
              })
            })]
          }), (0, pC.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: FC,
            children: [0 === qC.length && "" !== kC && !QC && (0, pC.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: tC("general:noResults")
            }), (0, pC.jsx)(mp.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [kC, OC],
              observerRoot: "CreativeItemSlots",
              observing: iC,
              children: dC
            })]
          }), mC && (0, pC.jsx)(Wn, {
            scrollerRef: FC,
            panel: qn,
            stopAt: un
          })]
        });
      return (0, pC.jsxs)("div", {
        className: yC()("CreativeItemSlotsWrapper", LC ? "WithRail" : "WithDropdown"),
        children: [LC && (0, pC.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: lC,
          style: {
            "--rail-height": eC > 0 ? `${eC}px` : void 0,
            "--tab-rows": Math.ceil(XC.length / 2)
          },
          children: XC.map((CC => (0, pC.jsx)(Tn, {
            labelKey: dn(CC),
            isSelected: OC === CC,
            onSelect: () => {
              BC(CC)
            },
            setHovered: hC,
            children: (0, pC.jsx)(hn, {
              category: CC
            })
          }, null !== CC && void 0 !== CC ? CC : "all")))
        }), (0, pC.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, pC.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            onFocus: DC,
            children: [IF, !LC && (0, pC.jsx)(Bn, {
              categories: XC,
              selectedCategory: OC,
              onSelect: BC
            })]
          }), wF]
        })]
      })
    }));

    function mn(CC) {
      var FC;
      return null !== (FC = (0, rg.h)(CC)) && void 0 !== FC ? FC : ""
    }

    function Ln(CC, FC, zC) {
      var IC;
      let {
        publicLobby: wC,
        shownInGame: cC
      } = FC;
      const gC = (0, Ag.creativeItemIds)()[CC];
      return !(0, Ag.itemIsDisabled)(gC, wC, null === (IC = cC[mn(gC)]) || void 0 === IC || IC, zC)
    }

    function en(CC, FC) {
      const zC = (0, Ag.creativeItemIds)();
      return [...zC.keys()].filter((IC => !(0, Ag.showOnlyInCreativeSearch)(zC[IC]) && Ln(IC, CC, FC)))
    }

    function sn(CC, FC, zC, IC) {
      return Zn(FC, CC).filter((CC => Ln(CC, zC, IC)))
    }
    var jn = zC(40055);

    function Kn(CC) {
      return CC > JF.j
    }

    function Yn(CC) {
      const FC = CC / 2,
        zC = [];
      for (let IC = 0; IC < FC / 6; IC++)
        for (let CC = 0; CC < 12; CC++) {
          const wC = CC < 6 ? 0 : FC;
          zC.push(wC + 6 * IC + CC % 6)
        }
      return zC
    }

    function rn(CC) {
      let {
        numSlots: FC,
        renderSlot: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), wC = (0, cC.useRef)(null);
      var gC;
      return gC = wC, (0, cC.useLayoutEffect)((() => {
        var CC;
        const FC = null === (CC = gC.current) || void 0 === CC ? void 0 : CC.closest(".InvenBody");
        if (!FC) return;
        const zC = () => {
          FC.style.zoom = "";
          const CC = parseFloat(getComputedStyle(document.documentElement).fontSize),
            zC = window.innerWidth - 2 * CC,
            IC = FC.getBoundingClientRect().width;
          IC > zC && (FC.style.zoom = "" + zC / IC)
        };
        return zC(), window.addEventListener("resize", zC), () => {
          window.removeEventListener("resize", zC), FC.style.zoom = ""
        }
      }), [gC]), (0, pC.jsxs)("div", {
        ref: wC,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, pC.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: IC("doubleChest:title")
        }), (0, pC.jsx)("div", {
          className: "GridItemSlots",
          children: Yn(FC).map((CC => zC(CC)))
        })]
      })
    }

    function An(CC) {
      let {
        Jg: FC,
        initialPasskey: zC
      } = CC;
      const {
        t: IC
      } = (0, aC.D)(), [wC, gC] = (0, cC.useState)(zC), [yC, kC] = (0, cC.useState)(zC);
      (0, cC.useEffect)((() => {
        gC(zC), kC(zC)
      }), [...FC]);
      return (0, pC.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, pC.jsx)("div", {
          className: "SmallTextBold",
          children: IC("ironChest:currentPasskey", {
            currentPasskey: wC.join("")
          })
        }), (0, pC.jsx)(bp, {
          className: "IronChestPasskeyEditor",
          zy: yC,
          onPasskeyUpdated: kC,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            NC.gameBridge.send("changeIronChestPasskey", {
              pos: [...FC],
              zy: [...yC]
            }), gC([...yC])
          }
        })]
      })
    }

    function CM(CC, FC) {
      return "Iron" === CC.type && CC.ironChest.ownerDbId === FC
    }

    function FM(CC) {
      let {
        variation: FC,
        canCraft: zC,
        show: IC,
        creativeMounted: wC,
        specialItemRef: cC,
        draggedInfo: gC,
        getSetHovering: kC,
        getPointerDownForIdx: GC,
        getPointerUpForIdx: vC,
        enchantingTablePosition: nC,
        enchantingTableBlockName: MC,
        selectedCraftable: NC,
        dispatchSelectedCraftable: iC,
        creativeScrollDiv: tC,
        creativeSearchVal: JC,
        setCreativeSearchVal: fC,
        creativeCategory: UC,
        setCreativeCategory: SC,
        onCraft: PC
      } = CC;
      const {
        userContext: WC
      } = (0, Sc.d)(), {
        t: VC
      } = (0, aC.D)(), HC = (0, rC.j)("inventory", (CC => CC.chest)), RC = (0, rC.j)("inventory", (CC => CC.player.length)), OC = (0, rC.j)("inventory", (CC => CC.creative));
      if (0 === RC) return null;
      let bC, xC;
      const ZC = CC => {
          const FC = RC + CC;
          return (0, pC.jsx)(gF, {
            idx: FC,
            draggedInfo: gC,
            specialItemInfo: cC.current,
            setHovered: kC(FC),
            pointerDown: GC(FC),
            pointerUp: vC(FC)
          }, FC)
        },
        EC = HC ? (0, jn.b)(HC.type) : null;
      if (EC) bC = yC()("InvenLeftSideChestCustom", EC.className), xC = (0, pC.jsx)("div", {
        className: yC()("ChestItemSlotsWrapper", {
          [gc.e]: !IC
        }),
        children: EC.render({
          Jg: HC.pos,
          renderSlot: ZC
        })
      });
      else if (HC) {
        const CC = HC.pos,
          FC = "Iron" === HC.type || "Moonstone" === HC.type ? HC.type : "Standard";
        bC = `InvenLeftSideChest${FC}`;
        const zC = Kn(HC.numSlots);
        xC = (0, pC.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [CM(HC, WC.whamm) && (0, pC.jsx)(An, {
            Jg: CC,
            initialPasskey: HC.ironChest.zy
          }), zC && (0, pC.jsx)(rn, {
            numSlots: HC.numSlots,
            renderSlot: ZC
          }), !zC && (0, pC.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, pC.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: VC("Moonstone" === FC ? "item:moonstoneChest" : "Iron" === FC ? "item:ironChest" : "item:chest")
            }), (0, pC.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(HC.numSlots).fill(0).map(((CC, FC) => ZC(FC)))
            })]
          })]
        })
      } else if (!OC || FC && zC)
        if (zC && "Enchanting Table" === FC) bC = `InvenLeftSide${(null!==MC&&void 0!==MC?MC:"").replace(/ /gi,"")}`, xC = (0, pC.jsx)(dp, {
          specialItemInfo: cC.current,
          setHovered: kC,
          pointerDown: GC(AC),
          pointerUp: vC(AC),
          enchantingTablePosition: nC,
          enchantingTableBlockName: MC
        });
        else if (zC && "Salvaging Table" === FC) bC = "InvenLeftSideSalvagingTable", xC = (0, pC.jsx)(Tp, {
        specialItemInfo: cC.current,
        setSpecialItemInfo: CC => {
          cC.current = CC
        },
        setHovered: kC,
        pointerDown: GC(AC),
        pointerUp: vC(AC)
      });
      else {
        if (!zC) return null;
        bC = `InvenLeftSide${(null!==FC&&void 0!==FC?FC:"HandCrafting").replace(/ /gi,"")}`, xC = (0, pC.jsx)(Jn, {
          show: IC,
          onCraft: PC,
          craftingStation: FC,
          selectedCraftable: NC,
          dispatchSelectedCraftable: iC,
          setHovered: kC()
        })
      } else bC = "InvenLeftSideCreative", xC = wC ? (0, pC.jsx)(Xn, {
        creativeScrollDiv: tC,
        playerInvenNumSlots: RC,
        getSetHoveringForIdx: kC,
        getPointerDownForIdx: GC,
        getPointerUpForIdx: vC,
        creativeSearchVal: JC,
        setCreativeSearchVal: fC,
        creativeCategory: UC,
        setCreativeCategory: SC,
        show: IC
      }) : null;
      const QC = !!HC || zC && !!FC;
      return (0, pC.jsx)(zc.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${bC}`,
        "data-pad-inventory-start": QC ? "" : void 0,
        children: xC
      })
    }
    var zM = zC(460),
      IM = zC(25134),
      wM = zC(25139),
      cM = zC(25146);
    const gM = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: zC(25152)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: wM
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: cM
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: zC(25155)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: IM
      }
    };

    function yM(CC) {
      const {
        sprite: FC,
        image: zC
      } = gM[CC];
      return mv(FC, hv.g.ITEM, zC)
    }

    function kM(CC) {
      let {
        draggedInfo: FC,
        specialItemInfo: zC,
        craftFlyAnims: IC,
        getSetHovering: wC,
        getPointerDownForIdx: cC,
        getPointerUpForIdx: gC,
        variation: yC,
        canCraft: kC,
        isNewSlot: GC
      } = CC;
      const vC = (0, rC.j)("inventory", (CC => CC.player.length));
      return 0 === vC ? null : (0, pC.jsxs)(zc.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, pC.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(zM.c.length).fill(0).map(((CC, nC) => {
            const MC = vC - zM.c.length + nC;
            return (0, pC.jsx)(gF, {
              idx: MC,
              draggedInfo: FC,
              specialItemInfo: zC,
              craftFlyHoldbackInfo: MF(IC, MC),
              setHovered: wC(MC),
              pointerDown: cC(MC),
              pointerUp: gC(MC),
              defaultIconB64: yM(zM.c[nC]),
              variation: kC ? yC : void 0,
              showNewDot: GC(MC)
            }, MC)
          }))
        }), (0, pC.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(vC - 10 - zM.c.length).fill(0).map(((CC, nC) => {
            const MC = vC - zM.c.length - nC - 1;
            return (0, pC.jsx)(gF, {
              idx: MC,
              draggedInfo: FC,
              specialItemInfo: zC,
              craftFlyHoldbackInfo: MF(IC, MC),
              setHovered: wC(MC),
              pointerDown: cC(MC),
              pointerUp: gC(MC),
              variation: kC ? yC : void 0,
              showNewDot: GC(MC)
            }, MC)
          }))
        })]
      })
    }
    var GM = zC(6526);
    const vM = {};

    function pM(CC, FC) {
      const zC = new Date;
      console.error(`${zC.getUTCHours()}:${zC.getUTCMinutes()}:${zC.getUTCSeconds()}`, CC, FC, null === FC || void 0 === FC ? void 0 : FC.stack), (0, GM.logError)("warning", `${CC}\n ${FC} "\n" ${null===FC||void 0===FC?void 0:FC.stack}`);
      const IC = CC + FC + (null === FC || void 0 === FC ? void 0 : FC.stack);
      IC in vM || ((0, GM.logError)("error", `${CC}\n ${FC} "\n" ${null===FC||void 0===FC?void 0:FC.stack}`), vM[IC] = !0)
    }

    function nM(CC, FC) {
      var zC, IC, wC, cC, gC, yC, kC, GC;
      return CC.name === FC.name && ((null === (zC = CC.attributes) || void 0 === zC || null === (IC = zC.customAttributes) || void 0 === IC ? void 0 : IC.stackKey) === (null === (wC = FC.attributes) || void 0 === wC || null === (cC = wC.customAttributes) || void 0 === cC ? void 0 : cC.stackKey) && (!0 !== (null === (gC = CC.attributes) || void 0 === gC || null === (yC = gC.customAttributes) || void 0 === yC ? void 0 : yC.unstackable) && !0 !== (null === (kC = FC.attributes) || void 0 === kC || null === (GC = kC.customAttributes) || void 0 === GC ? void 0 : GC.unstackable)))
    }
    const MM = (CC, FC, zC, IC, wC) => {
      const cC = [];
      let gC = IC;
      if (null !== IC) {
        let yC = 0;
        for (let IC = FC; IC < zC; IC++) {
          const FC = CC(IC);
          null !== FC && void 0 !== FC && FC.stacksWithMoved && null !== FC.amount && FC.amount > 0 && (yC += Math.max(0, wC - FC.amount))
        }
        const kC = Math.min(IC, yC);
        if (kC > 0 && (cC.push({
            start: FC,
            end: zC,
            amount: kC
          }), gC = IC - kC), gC <= 0) return cC
      }
      for (let yC = zC - 1; yC >= FC; yC--)
        if (null === CC(yC)) {
          cC.push({
            start: yC,
            end: yC + 1,
            amount: gC
          });
          break
        } return cC
    };

    function NM(CC) {
      const {
        e: FC,
        idx: zC
      } = CC, IC = (0, oC.l)(CC.readInventory(), zC), wC = (0, oC.q)(FC); - 1 === zC ? iM(CC, wC) : zC === AC ? tM(CC, wC) : (0, oC.A)(FC) ? JM(CC, IC) : CC.draggedInfoRef.current ? fM(CC, zC, IC, wC) : UM(CC, zC, IC, wC)
    }

    function iM(CC, FC) {
      const {
        draggedInfoRef: zC,
        dropFromHeld: IC,
        close: wC
      } = CC, cC = zC.current;
      cC ? IC(cC, FC && cC.amount || 1) : FC && wC()
    }

    function tM(CC, FC) {
      const {
        e: zC,
        draggedInfoRef: IC,
        specialItemRef: wC,
        moveAmtIntoSlot: cC,
        removeDraggedInfoRef: gC
      } = CC;
      if ((0, oC.A)(zC) && wC.current) wC.current = null;
      else if (IC.current && wC.current && (IC.current.idx === wC.current.idx || nM(IC.current, wC.current)) && IC.current.amount > 0 && wC.current.amount > 0 && wC.current.amount < Rp.j.maxItemStackSize)
        if (IC.current.idx === wC.current.idx) {
          if (FC) {
            const CC = Math.min(IC.current.amount, Rp.j.maxItemStackSize - wC.current.amount);
            wC.current.amount += CC, IC.current.amount -= CC
          } else IC.current.amount--, wC.current.amount++;
          IC.current.amount <= 0 && gC()
        } else {
          const CC = FC ? Math.min(IC.current.amount, Rp.j.maxItemStackSize - wC.current.amount) : 1;
          cC(wC.current.idx, CC) && wC.current && (wC.current.amount += CC)
        }
      else if (IC.current && !wC.current && !FC && IC.current.amount > 0) IC.current.amount--, wC.current = {
        idx: IC.current.idx,
        name: IC.current.name,
        attributes: IC.current.attributes,
        amount: 1
      }, IC.current.amount <= 0 && gC();
      else {
        const CC = IC.current;
        IC.current = wC.current, wC.current = CC
      }
    }

    function JM(CC, FC) {
      var zC, IC;
      const {
        idx: wC,
        draggedInfoRef: cC,
        specialItemRef: gC,
        canCraft: yC,
        variation: kC,
        swapSlots: GC,
        moveIntoSlots: vC
      } = CC;
      if (!FC) return;
      let pC = FC.amount;
      if (wC === (null === (zC = cC.current) || void 0 === zC ? void 0 : zC.idx) && (pC = cC.current.amount <= 0 ? 0 : FC.amount - cC.current.amount), wC === (null === (IC = gC.current) || void 0 === IC ? void 0 : IC.idx) && (pC = gC.current.amount <= 0 ? 0 : FC.amount - gC.current.amount), 0 === pC) return;
      const nC = CC.readInventory(),
        MC = nC.player.length,
        NC = nC.chest,
        iC = MC - zM.c.length,
        tC = () => {
          if (!(0, CF.n)()) return void vC(10, iC, wC, pC);
          const CC = CC => {
            const zC = (0, oC.l)(nC, CC);
            return zC ? {
              amount: zC.amount,
              stacksWithMoved: nM(zC, FC)
            } : null
          };
          for (const FC of MM(CC, 10, iC, pC, Rp.j.maxItemStackSize)) vC(FC.start, FC.end, wC, FC.amount)
        };
      if (!yC || "Enchanting Table" !== kC && "Salvaging Table" !== kC) {
        const zC = (0, jC.sb)(FC.name),
          IC = zC ? (0, jC.pb)(zC) : null;
        if (!zM.c.includes(zC) || wC !== IC && (0, oC.o)(nC, CC.itemInfo, IC, wC))
          if (NC) {
            const [CC, FC] = (0, oC.z)(nC, wC);
            vC(CC, FC, wC, pC)
          } else nC.creative ? wC < 10 ? tC() : wC < MC ? vC(0, 10, wC, pC) : vC(0, MC - zM.c.length, wC, null !== FC.amount ? Rp.j.maxItemStackSize : null) : wC < 10 ? tC() : vC(0, 10, wC, pC);
        else wC < MC - zM.c.length || wC >= MC ? !GC(IC, wC) && (0, oC.m)(nC, wC) && vC(0, iC, wC, pC) : (vC(0, MC - zM.c.length, IC, pC), pp.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
      } else gC.current = {
        idx: wC,
        name: FC.name,
        attributes: FC.attributes,
        amount: null !== FC.amount ? pC : 0
      }
    }

    function fM(CC, FC, zC, IC) {
      const {
        draggedInfoRef: wC,
        specialItemRef: cC,
        moveAmtIntoSlot: gC,
        swapSlots: yC,
        removeItem: kC,
        removeDraggedInfoRef: GC
      } = CC, vC = CC.readInventory(), pC = wC.current.idx;
      if (zC && (FC === pC || nM(wC.current, zC)) && wC.current.amount > 0 && (0, oC.d)(zC) > 0 && (zC.amount < Rp.j.maxItemStackSize || FC === pC)) IC ? zC.amount + wC.current.amount <= Rp.j.maxItemStackSize || FC === pC ? gC(FC, wC.current.amount) : gC(FC, Rp.j.maxItemStackSize - zC.amount) : gC(FC, 1);
      else if (wC.current.amount > 0 && !zC) gC(FC, IC ? wC.current.amount : 1);
      else if (IC || zC || 0 === wC.current.amount)
        if ((0, oC.m)(vC, FC)) {
          const CC = 0 === wC.current.amount ? 1 : wC.current.amount;
          kC(wC.current.idx, CC, !1) && GC()
        } else {
          var nC;
          const zC = (null === (nC = cC.current) || void 0 === nC ? void 0 : nC.idx) === FC;
          if (yC(FC, wC.current.idx) && wC.current) {
            const IC = CC.readInventory(),
              gC = (0, oC.l)(IC, pC),
              yC = (0, oC.m)(IC, wC.current.idx);
            if (gC && wC.current.idx !== FC && !yC) {
              let CC = (0, oC.d)(gC);
              var MC, NC;
              if (zC) CC -= null !== (MC = null === (NC = cC.current) || void 0 === NC ? void 0 : NC.amount) && void 0 !== MC ? MC : 0;
              wC.current = zC && 0 === CC ? null : {
                idx: wC.current.idx,
                name: gC.name,
                attributes: gC.attributes,
                amount: CC
              }
            } else GC()
          }
        }
      else gC(FC, 1)
    }

    function UM(CC, FC, zC, IC) {
      var wC;
      const {
        draggedInfoRef: cC,
        specialItemRef: gC
      } = CC;
      if (!zC) return;
      let yC = (0, oC.d)(zC);
      const kC = (null === (wC = gC.current) || void 0 === wC ? void 0 : wC.idx) === FC;
      kC && (yC -= gC.current.amount), IC || (yC = Math.ceil(yC / 2)), cC.current = kC && 0 === yC ? null : {
        idx: FC,
        name: zC.name,
        attributes: zC.attributes,
        amount: yC
      }
    }

    function SM(CC, FC, zC) {
      return Math.round((FC + CC) * zC) / zC - FC
    }
    const PM = new WeakMap;

    function WM(CC) {
      const FC = window.devicePixelRatio || 1,
        zC = PM.get(CC);
      if (zC && zC.pixelRatio === FC && zC.width === window.innerWidth && zC.height === window.innerHeight) return zC;
      let IC = 0,
        wC = 0;
      const cC = CC.offsetParent;
      if (cC) {
        const CC = cC.getBoundingClientRect();
        IC = CC.left + cC.clientLeft, wC = CC.top + cC.clientTop
      }
      const gC = {
        left: IC,
        top: wC,
        pixelRatio: FC,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, SF.V)(document)
      };
      return PM.set(CC, gC), gC
    }

    function VM(CC, FC, zC) {
      const {
        left: IC,
        top: wC,
        pixelRatio: cC
      } = WM(CC);
      return `translate(${SM(FC,IC,cC)}px, ${SM(zC,wC,cC)}px)`
    }

    function aM(CC) {
      const {
        halfRem: FC
      } = WM(CC);
      return VM(CC, FC, FC)
    }

    function HM(CC, FC) {
      return !!FC && FC.name === CC.name
    }

    function RM(CC, FC, zC) {
      return HM(CC, FC) ? FC.amount - ((null === zC || void 0 === zC ? void 0 : zC.idx) === CC.idx ? zC.amount : 0) : 0
    }

    function OM(CC, FC, zC) {
      return CC === FC ? zC : CC === zC ? FC : CC
    }
    const bM = (CC, FC, zC) => {
      const IC = CC - (zC - zM.c.length);
      return !(!FC || IC < 0 || IC >= zM.c.length) && (0, jC.sb)(FC) !== zM.c[IC]
    };

    function xM(CC) {
      return (0, cC.useMemo)((() => {
        const FC = new Map;
        return function() {
          let zC = FC.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === zC && (zC = CC(...arguments), FC.set(arguments.length <= 0 ? void 0 : arguments[0], zC)), zC
        }
      }), [CC])
    }
    var ZM = zC(8695);

    function EM(CC) {
      let FC = !1;
      const zC = (0, ZM.A)((() => {
        zC(), queueMicrotask((() => {
          FC || CC()
        }))
      }));
      return () => {
        FC = !0, zC()
      }
    }

    function QM(CC, FC, zC) {
      let IC = 0,
        wC = null;
      const cC = () => {
        const zC = CC.slice(IC, IC + 12);
        return IC += zC.length, FC(zC) && IC < CC.length
      };
      if (!cC()) return null;
      const gC = () => {
        wC = EM((() => {
          wC = null;
          let CC = !1;
          try {
            CC = cC()
          } finally {
            CC ? gC() : zC()
          }
        }))
      };
      return gC(), {
        cancel: () => {
          var CC;
          null === (CC = wC) || void 0 === CC || CC(), wC = null
        }
      }
    }

    function DM(CC, FC) {
      return Math.hypot(CC.x - FC.x, CC.y - FC.y) <= 24
    }

    function uM() {
      let CC = null;
      return {
        Gn: FC => {
          CC = {
            ...FC,
            lifted: !1
          }
        },
        lift: (FC, zC, IC, wC) => {
          var cC;
          (null === (cC = CC) || void 0 === cC ? void 0 : cC.pointerId) === FC && (wC === CC.idx && DM(CC, {
            x: zC,
            y: IC
          }) ? CC.lifted = !0 : CC = null)
        },
        take: FC => {
          const zC = CC;
          if (CC = null, null === zC || void 0 === zC || !zC.lifted || zC.idx !== FC.idx) return !1;
          const IC = FC.timeStamp - zC.timeStamp;
          return IC >= 0 && IC <= 400 && DM(zC, FC)
        },
        forget: () => {
          CC = null
        }
      }
    }

    function qM(CC, FC) {
      const zC = CC.player.length;
      return !(FC < 0) && (FC < zC ? FC < zC - zM.c.length : !!CC.chest && FC < zC + CC.chest.numSlots)
    }

    function dM(CC) {
      var FC, zC;
      const IC = [],
        wC = CC.player.length + (null !== (FC = null === (zC = CC.chest) || void 0 === zC ? void 0 : zC.numSlots) && void 0 !== FC ? FC : 0);
      for (let cC = 0; cC < wC; cC++) qM(CC, cC) && IC.push(cC);
      return IC
    }

    function hM(CC, FC, zC) {
      var IC, wC;
      const cC = (0, oC.l)(CC, FC.idx);
      if (!cC || null === cC.amount || FC.amount <= 0 || !qM(CC, FC.idx)) return null;
      const gC = CC.player.length,
        yC = !!(0, jn.b)(null !== (IC = null === (wC = CC.chest) || void 0 === wC ? void 0 : wC.type) && void 0 !== IC ? IC : null);
      if (FC.idx >= gC && yC) return null;
      let kC = Rp.j.maxItemStackSize - cC.amount;
      const GC = dM(CC).flatMap((IC => {
          const wC = (0, oC.l)(CC, IC),
            kC = IC >= gC;
          return IC !== FC.idx && IC !== (null === zC || void 0 === zC ? void 0 : zC.idx) && !(yC && kC) && !!wC && null !== wC.amount && wC.amount > 0 && nM(wC, cC) ? [{
            idx: IC,
            amount: wC.amount
          }] : []
        })),
        vC = CC => CC >= Rp.j.maxItemStackSize ? 1 : 0;
      GC.sort(((CC, FC) => vC(CC.amount) - vC(FC.amount)));
      const pC = [];
      for (const nC of GC) {
        if (kC <= 0) break;
        const CC = Math.min(nC.amount, kC);
        pC.push({
          from: nC.idx,
          amount: CC
        }), kC -= CC
      }
      return 0 === pC.length ? null : {
        moves: pC,
        heldBase: RM(FC, cC, zC)
      }
    }

    function TM(CC, FC, zC, IC) {
      if (FC.amount <= 0 || zC === (null === IC || void 0 === IC ? void 0 : IC.idx) || !qM(CC, zC) || (0, oC.m)(CC, FC.idx)) return null;
      const wC = (0, oC.l)(CC, zC);
      var cC;
      if (zC === FC.idx) return Rp.j.maxItemStackSize - (wC ? (null !== (cC = wC.amount) && void 0 !== cC ? cC : 0) - FC.amount : 0);
      if (!wC) return Rp.j.maxItemStackSize;
      if (null === wC.amount || !nM(wC, FC)) return null;
      const gC = Rp.j.maxItemStackSize - wC.amount;
      return gC > 0 ? gC : null
    }

    function BM(CC, FC, zC, IC, wC) {
      return !zC.includes(IC) && zC.length < FC.amount && null !== TM(CC, FC, IC, wC)
    }

    function XM(CC, FC, zC, IC, wC) {
      if (0 === zC.length) return [];
      const cC = "even" === IC ? Math.floor(FC.amount / zC.length) : 1;
      return zC.map((zC => {
        var IC;
        return {
          idx: zC,
          amount: Math.min(cC, null !== (IC = TM(CC, FC, zC, wC)) && void 0 !== IC ? IC : 0)
        }
      })).filter((CC => CC.amount > 0))
    }
    const mM = "data-spread-amount";

    function LM() {
      return NC.gameBridge.latest("inventory")
    }
    const lM = new WeakSet;

    function eM(CC) {
      return lM.has(CC)
    }

    function sM(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.amount;
      if (!HM(CC, FC)) return null;
      const wC = RM(CC, FC, zC);
      return eM(CC) && wC < IC ? wC > 0 ? wC : null : FC.amount < IC ? null : IC
    }

    function jM(CC) {
      return "mouse" === CC.pointerType && void 0 !== CC.pointerId && !(0, oC.A)(CC)
    }

    function KM(CC) {
      return (0, oC.s)(CC) && void 0 !== CC.pointerId && !(0, oC.A)(CC)
    }

    function YM(CC) {
      return document.querySelectorAll(`[data-inven-idx="${CC}"]`)
    }

    function rM(CC) {
      for (const FC of CC) YM(FC).forEach((CC => {
        CC.removeAttribute(mM)
      }))
    }

    function AM(CC) {
      const {
        show: FC
      } = CC, zC = (0, cC.useRef)(CC);
      zC.current = CC;
      const IC = (0, cC.useRef)(null),
        wC = (0, cC.useRef)(null),
        gC = (0, cC.useRef)(null),
        yC = (0, cC.useRef)(uM()),
        kC = (0, cC.useRef)([]),
        GC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        pC = (CC, FC) => XM(LM(), FC, CC.slots, CC.mode, zC.current.specialItemRef.current),
        nC = CC => {
          rM(kC.current);
          const FC = zC.current.draggedInfoRef.current,
            IC = FC && CC.slots.length >= 2 ? pC(CC, FC) : [];
          for (const zC of IC) YM(zC.idx).forEach((CC => {
            CC.setAttribute(mM, String(zC.amount))
          }));
          kC.current = IC.map((CC => CC.idx))
        },
        MC = (0, cC.useCallback)((() => {
          var CC;
          const FC = wC.current;
          return wC.current = null, null === (CC = gC.current) || void 0 === CC || CC.remove(), gC.current = null, rM(kC.current), kC.current = [], FC
        }), []),
        iC = () => {
          vC.current = null
        },
        tC = (0, cC.useCallback)((() => {
          var CC;
          null === (CC = vC.current) || void 0 === CC || CC.cancel(), vC.current = null
        }), []),
        JC = CC => {
          const FC = MC();
          null !== FC && void 0 !== FC && FC.touch && (GC.current = FC.pointerId);
          const {
            draggedInfoRef: IC,
            click: wC,
            itemsMoveable: cC,
            moveAmtIntoSlot: gC,
            rerender: yC
          } = zC.current, kC = IC.current;
          if (!FC || !kC || !cC) return;
          const nC = CC ? Math.hypot(CC.clientX - FC.press.clientX, CC.clientY - FC.press.clientY) : 1 / 0,
            NC = CC && CC.timeStamp - FC.press.timeStamp <= 300 && nC <= 8;
          if (FC.ck && NC && UC(FC.slots[0])) return;
          if (1 === FC.slots.length) return void wC(FC.press, FC.slots[0]);
          const tC = pC(FC, kC).sort(((CC, FC) => Number(CC.idx === kC.idx) - Number(FC.idx === kC.idx)));
          let JC = !1;
          const fC = () => zC.current.itemsMoveable && (IC.current === kC || JC && !IC.current),
            SC = CC => {
              const FC = LM();
              return !(0, oC.m)(FC, CC.idx) && !(0, oC.m)(FC, kC.idx) && RM(kC, (0, oC.l)(FC, kC.idx), zC.current.specialItemRef.current) >= CC.amount
            };
          vC.current = QM(tC, (CC => {
            for (const FC of CC) !fC() || JC && !SC(FC) || (gC(FC.idx, FC.amount, kC), JC ||= !IC.current);
            return yC(), fC()
          }), iC)
        },
        fC = CC => {
          wC.current = CC;
          const FC = CC => {
              var FC;
              const IC = wC.current;
              if (!IC || CC.pointerId !== IC.pointerId || (0, Kp.s)(CC)) return;
              if (0 === (CC.buttons & (0 === IC.button ? 1 : 2))) return void JC(CC);
              const {
                draggedInfoRef: cC,
                specialItemRef: gC
              } = zC.current, yC = cC.current, kC = null === (FC = document.elementFromPoint(CC.clientX, CC.clientY)) || void 0 === FC ? void 0 : FC.closest("[data-inven-idx]"), GC = kC ? parseInt(kC.getAttribute("data-inven-idx")) : NaN;
              yC && !Number.isNaN(GC) && BM(LM(), yC, IC.slots, GC, gC.current) && (IC.slots.push(GC), nC(IC))
            },
            IC = CC => {
              const FC = wC.current;
              CC.pointerId === (null === FC || void 0 === FC ? void 0 : FC.pointerId) && (FC.touch && "pointercancel" === CC.type ? MC() : JC(CC))
            },
            cC = () => {
              var CC;
              if (null !== (CC = wC.current) && void 0 !== CC && CC.touch) return GC.current = wC.current.pointerId, void MC();
              JC()
            },
            yC = CC => {
              CC.preventDefault()
            };
          document.addEventListener("pointermove", FC, !0), document.addEventListener("pointerup", IC, !0), document.addEventListener("pointercancel", IC, !0), document.addEventListener("dragstart", yC, !0), window.addEventListener("blur", cC), gC.current = {
            remove: () => {
              document.removeEventListener("pointermove", FC, !0), document.removeEventListener("pointerup", IC, !0), document.removeEventListener("pointercancel", IC, !0), document.removeEventListener("dragstart", yC, !0), window.removeEventListener("blur", cC)
            }
          }
        },
        UC = CC => {
          var FC, IC;
          const {
            draggedInfoRef: wC,
            specialItemRef: cC,
            rerender: gC
          } = zC.current, yC = wC.current;
          if (!yC || yC.idx !== CC) return !1;
          const kC = hM(LM(), yC, cC.current);
          if (!kC) return !1;
          let GC = 0;
          const pC = (null !== (FC = null === (IC = (0, oC.l)(LM(), CC)) || void 0 === IC ? void 0 : IC.amount) && void 0 !== FC ? FC : 0) - kC.heldBase;
          return vC.current = QM(kC.moves, (FC => {
            if (wC.current !== yC || !zC.current.itemsMoveable) return !1;
            const IC = GC;
            for (const zC of FC) cC = CC, vC = zC.from, nC = zC.amount, NC.gameBridge.send("moveInventoryItem", {
              from: vC,
              to: cC,
              amount: nC
            }) && (GC += zC.amount);
            var cC, vC, nC, MC, iC;
            GC > IC && (yC.amount = (null !== (MC = null === (iC = (0, oC.l)(LM(), CC)) || void 0 === iC ? void 0 : iC.amount) && void 0 !== MC ? MC : kC.heldBase + GC) - pC, lM.add(yC), gC());
            return GC > IC
          }), iC), GC > 0
        },
        SC = (CC, FC) => !!UC(FC) && (GC.current = CC.pointerId, !0),
        PC = (CC, FC) => {
          var cC;
          const {
            draggedInfoRef: gC,
            specialItemRef: kC,
            click: pC
          } = zC.current, nC = KM(CC);
          if (GC.current = null, vC.current && (jM(CC) || nC)) return void(nC && (GC.current = CC.pointerId));
          if (!jM(CC) && !nC || FC < 0 || wC.current) return IC.current = null, yC.current.forget(), void pC(CC, FC);
          const MC = IC.current;
          IC.current = null;
          const NC = nC && 0 === CC.button ? {
              pointerId: CC.pointerId,
              idx: FC,
              x: CC.clientX,
              y: CC.clientY,
              timeStamp: CC.timeStamp
            } : null,
            iC = null !== NC && yC.current.take(NC);
          NC || yC.current.forget();
          const tC = !nC && 0 === CC.button && (null === MC || void 0 === MC ? void 0 : MC.idx) === FC && CC.timeStamp - MC.timeStamp <= 300,
            JC = gC.current;
          if (iC && (null === JC || void 0 === JC ? void 0 : JC.idx) === FC && SC(CC, FC)) return;
          if (JC && (nC ? 0 === CC.button : 0 === CC.button || 2 === CC.button) && null !== TM(LM(), JC, FC, kC.current)) return void fC({
            pointerId: CC.pointerId,
            button: CC.button,
            mode: 0 === CC.button ? "even" : "one",
            slots: [FC],
            press: CC,
            touch: nC,
            ck: tC
          });
          if (tC && UC(FC)) return;
          pC(CC, FC);
          const PC = !JC && (null === (cC = gC.current) || void 0 === cC ? void 0 : cC.idx) === FC;
          if (!nC && PC && 0 === CC.button && (IC.current = {
              idx: FC,
              timeStamp: CC.timeStamp
            }), NC && PC) {
            if (iC && SC(CC, FC)) return;
            yC.current.Gn(NC)
          }
        },
        WC = (0, cC.useRef)(PC);
      WC.current = PC;
      const VC = (0, cC.useCallback)(((CC, FC) => {
        WC.current(CC, FC)
      }), []);
      (0, cC.useEffect)((() => {
        if (!FC) return;
        const CC = yC.current,
          zC = FC => {
            var zC;
            const IC = null === (zC = document.elementFromPoint(FC.clientX, FC.clientY)) || void 0 === zC ? void 0 : zC.closest("[data-inven-idx]");
            CC.lift(FC.pointerId, FC.clientX, FC.clientY, IC ? parseInt(IC.getAttribute("data-inven-idx")) : NaN)
          },
          IC = () => {
            CC.forget()
          };
        return document.addEventListener("pointerup", zC, !0), document.addEventListener("pointercancel", IC, !0), () => {
          document.removeEventListener("pointerup", zC, !0), document.removeEventListener("pointercancel", IC, !0)
        }
      }), [FC]), (0, cC.useEffect)((() => (FC || (MC(), tC(), IC.current = null, yC.current.forget()), () => {
        MC(), tC()
      })), [FC, MC, tC]);
      const aC = (0, cC.useCallback)((() => null !== wC.current || null !== vC.current), []),
        HC = (0, cC.useCallback)((CC => GC.current === CC), []);
      return {
        slotPress: VC,
        spreadPending: aC,
        consumeSpreadRelease: (0, cC.useCallback)((CC => {
          const FC = GC.current === CC;
          return FC && (GC.current = null), FC
        }), []),
        touchPressConsumed: HC,
        cancelTouchSpread: (0, cC.useCallback)((() => {
          var CC;
          null !== (CC = wC.current) && void 0 !== CC && CC.touch && MC()
        }), [MC])
      }
    }

    function oM() {
      return NC.gameBridge.latest("inventory")
    }

    function CN(CC, FC, zC) {
      return NC.gameBridge.send("removeInventoryItem", {
        slot: CC,
        amount: FC,
        drop: zC
      })
    }

    function FN(CC) {
      return (0, oC.k)(CC, NC.gameBridge.latest("itemInfo"), NC.gameBridge.latest("stationItems").enchantable)
    }

    function zN(CC) {
      let {
        show: FC,
        close: zC,
        canCraft: IC,
        variation: wC,
        inventoryItemsMoveable: gC,
        setCraftFlyAnims: yC
      } = CC;
      (0, rC.k)("itemInfo");
      const [kC, GC] = (0, cC.useState)(null), [vC, pC] = (0, cC.useState)(null), [nC, MC] = (0, cC.useState)(!1), iC = (0, cC.useRef)(null), tC = (0, cC.useRef)(null), JC = (0, cC.useRef)(null), fC = (0, cC.useRef)(null), [UC, SC] = (0, cC.useReducer)((CC => CC + 1), 0), PC = (0, cC.useRef)(FC);
      PC.current = FC;
      const WC = (0, cC.useCallback)((() => {
          PC.current && SC()
        }), [SC]),
        VC = (0, cC.useCallback)((() => {
          tC.current = null, LC.current = null, WC()
        }), [WC]),
        aC = (0, cC.useCallback)(((CC, FC) => {
          yC((zC => zC.map((zC => "ingredient" === zC.kind ? zC : zC.Zg === CC ? {
            ...zC,
            Zg: FC,
            to: (0, oC.h)(FC)
          } : zC.Zg === FC ? {
            ...zC,
            Zg: CC,
            to: (0, oC.h)(CC)
          } : zC))))
        }), [yC]),
        HC = (0, cC.useCallback)(((CC, FC) => {
          const zC = sC.current;
          if (zC.x = CC, zC.y = FC, iC.current) !jC.current.isTouch || jC.current.itemBeingDragged && !LC.current ? (iC.current.style.transform = VM(iC.current, zC.x, zC.y), MC(jC.current.isTouch && !LC.current)) : (iC.current.style.transform = aM(iC.current), MC(!0));
          else if (fC.current) {
            const zC = fC.current;
            let IC = CC + 10,
              wC = FC + 10;
            const cC = zC.offsetWidth,
              gC = zC.offsetHeight;
            IC + cC > window.innerWidth && (IC = CC - cC - 10), wC + gC > window.innerHeight && (wC = FC - gC - 10), IC < 0 && (IC = 0), wC < 0 && (wC = 0), fC.current.style.transform = `translate(${IC}px, ${wC}px)`
          }
        }), []),
        RC = xM((0, cC.useCallback)((CC => (FC, zC, IC) => {
          if (GC(FC && void 0 !== CC ? CC : null), FC) {
            if (void 0 === CC && !zC) return void pM("Error in invenComp", new Error("isHovering true but no idx or text"));
            if (void 0 !== CC) {
              var wC;
              const FC = oM();
              let zC;
              if (zC = CC === AC ? JC.current ? (0, oC.l)(FC, JC.current.idx) : null : (0, oC.l)(FC, CC), !zC) return void pC(null);
              if ((null === (wC = JC.current) || void 0 === wC ? void 0 : wC.idx) === CC) {
                if (0 === (0, oC.d)(zC) - JC.current.amount) return void pC(null)
              }
              pC(FN(zC))
            } else pC({
              name: zC.name,
              desc: zC.desc,
              fontStyle: "normal"
            })
          } else pC(null);
          IC && setTimeout((() => {
            HC(IC.pageX, IC.pageY)
          }), 0)
        }), [HC])),
        OC = (0, cC.useCallback)((function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.amount;
          const zC = oM();
          return (0, oC.m)(zC, CC.idx) ? FC : sM(CC, (0, oC.l)(zC, CC.idx), JC.current, FC)
        }), []),
        bC = (0, cC.useCallback)((function(CC, FC, zC) {
          let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          const wC = CC.amount,
            cC = zC();
          if (tC.current !== CC) return cC;
          const gC = cC && IC === CC.idx ? FC : 0,
            yC = OC(CC, (cC ? wC - FC : wC) + gC);
          return CC.amount = (null !== yC && void 0 !== yC ? yC : 0) - gC, (null === yC || cC && CC.amount <= 0) && VC(), cC
        }), [OC, VC]),
        xC = (0, cC.useCallback)(((CC, FC) => {
          bC(CC, FC, (() => CN(CC.idx, FC, !0)))
        }), [bC]),
        ZC = (0, cC.useCallback)((function(CC, FC) {
          let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tC.current;
          const IC = bC(zC, FC, (() => NC.gameBridge.send("moveInventoryItem", {
            from: zC.idx,
            to: CC,
            amount: FC
          })), CC);
          return IC || console.error("moveInventoryItem failed"), IC
        }), [bC]),
        EC = (0, cC.useCallback)(((CC, FC) => {
          const zC = JC.current,
            IC = null === zC || void 0 === zC ? void 0 : zC.idx;
          zC && (zC.idx = OM(IC, CC, FC));
          const wC = NC.gameBridge.send("swapInventorySlots", {
            a: CC,
            b: FC
          });
          return wC ? aC(CC, FC) : zC && (zC.idx = IC), wC
        }), [aC]),
        QC = (0, cC.useCallback)(((CC, FC, zC, IC) => {
          const wC = NC.gameBridge.send("quickMoveInventoryItem", {
            slot: zC,
            start: CC,
            end: FC,
            amount: IC
          });
          null !== wC && aC(zC, wC)
        }), [aC]),
        DC = (0, cC.useCallback)(((CC, FC) => {
          var cC;
          bM(FC, null === (cC = tC.current) || void 0 === cC ? void 0 : cC.name, oM().player.length) || (NM({
            e: CC,
            idx: FC,
            readInventory: oM,
            itemInfo: NC.gameBridge.latest("itemInfo"),
            draggedInfoRef: tC,
            specialItemRef: JC,
            moveAmtIntoSlot: ZC,
            swapSlots: EC,
            moveIntoSlots: QC,
            removeItem: CN,
            dropFromHeld: xC,
            removeDraggedInfoRef: VC,
            close: zC,
            canCraft: IC,
            variation: wC
          }), WC())
        }), [IC, zC, ZC, QC, xC, VC, EC, wC, WC]),
        uC = {
          show: FC,
          draggedInfoRef: tC,
          specialItemRef: JC,
          click: DC,
          itemsMoveable: gC,
          moveAmtIntoSlot: ZC
        },
        {
          slotPress: qC,
          spreadPending: dC,
          consumeSpreadRelease: hC,
          touchPressConsumed: TC,
          cancelTouchSpread: BC
        } = AM({
          ...uC,
          rerender: WC
        }),
        XC = (0, cC.useRef)(0),
        mC = (0, cC.useRef)(null),
        LC = (0, cC.useRef)(null),
        lC = (0, cC.useRef)(null),
        eC = (0, cC.useRef)(new Set),
        sC = (0, cC.useRef)({
          x: 0,
          y: 0
        }),
        jC = (0, cC.useRef)({
          isTouch: !1,
          itemBeingDragged: !1
        }),
        KC = (0, cC.useCallback)((() => (lC.current = null, jC.current.itemBeingDragged = !1, clearTimeout(mC.current), !!LC.current && (LC.current = null, WC(), !0))), [WC]),
        YC = (0, cC.useCallback)((() => {
          KC(), eC.current.clear(), BC()
        }), [KC, BC]);
      (0, cC.useEffect)((() => {
        YC()
      }), [FC]), (0, cC.useEffect)((() => {
        if (!FC) return;
        const CC = CC => {
          var FC;
          CC.isPrimary && CC.pointerType === (null === (FC = lC.current) || void 0 === FC ? void 0 : FC.type) && YC()
        };
        return document.addEventListener("pointerdown", CC, !0), () => {
          document.removeEventListener("pointerdown", CC, !0)
        }
      }), [FC, YC]);
      const CF = CC => void 0 !== CC && (eC.current.has(CC) || null !== lC.current && CC !== lC.current.id),
        FF = CC => {
          jC.current.isTouch = (0, oC.s)(CC)
        },
        zF = CC => {
          if (!tC.current) return LC.current = null, void WC();
          const {
            initTouchX: FC,
            maxAmount: zC
          } = LC.current, IC = (CC.pageX - FC) * LC.current.maxAmount / 160, wC = Math.ceil(zC / 2) + Math.ceil(IC);
          tC.current.amount = Math.min(zC, Math.max(1, wC)), WC()
        },
        IF = xM((0, cC.useCallback)((CC => FC => {
          const IC = (0, oC.s)(FC);
          if (IC || HC(FC.pageX, FC.pageY), gC)
            if (CF(FC.pointerId)) void 0 !== FC.pointerId && eC.current.add(FC.pointerId);
            else {
              if (FF(FC), IC) {
                XC.current = FC.timeStamp, jC.current.itemBeingDragged = !0, lC.current = {
                  id: FC.pointerId,
                  type: FC.pointerType
                };
                const zC = (0, oC.l)(oM(), CC);
                if (zC && zC.amount && zC.amount > 0) {
                  const zC = FC.pageX,
                    IC = FC.pageY,
                    wC = sC.current.x,
                    cC = sC.current.y;
                  clearTimeout(mC.current), mC.current = setTimeout((() => {
                    if (tC.current && tC.current.idx === CC && (Math.abs(zC - sC.current.x) < 20 && Math.abs(IC - sC.current.y) < 20 || wC === sC.current.x && cC === sC.current.y) && jC.current.itemBeingDragged && !dC() && !TC(FC.pointerId)) {
                      const CC = oM(),
                        zC = CC.creative && !CC.chest && tC.current.idx >= Rp.j.numInvenSlots && null !== (0, oC.l)(CC, tC.current.idx).amount ? Rp.j.maxItemStackSize : tC.current.amount;
                      LC.current = {
                        initTouchX: FC.pageX,
                        initTouchY: FC.pageY,
                        maxAmount: zC
                      }, tC.current.amount = Math.ceil(tC.current.amount / 2), iC.current.style.transform = aM(iC.current), MC(!0), WC()
                    }
                  }), 500)
                }
              }
              qC(FC, CC)
            }
          else - 1 === CC && (0, oC.q)(FC) && zC()
        }), [HC, DC, qC, dC, TC, gC, zC, WC])),
        wF = xM((0, cC.useCallback)((CC => CC => {
          if (CF(CC.pointerId)) return;
          const FC = (0, oC.s)(CC);
          if (FF(CC), KC()) return;
          const zC = FC && hC(CC.pointerId);
          if (FC && !zC && gC && tC.current && CC.timeStamp - XC.current > 150) {
            const FC = Un(document, CC.clientX, CC.clientY);
            if (null !== FC) {
              const zC = FC.getAttribute("data-inven-idx");
              null !== zC ? DC(CC, parseInt(zC)) : FC.classList.contains("InventoryBackgroundScreen") && DC(CC, -1)
            }
          }
          HC(CC.pageX, CC.pageY)
        }), [HC, DC, KC, hC, gC]));
      (0, cC.useEffect)((() => {
        let CC;
        const zC = ["pointerup", "pointercancel"],
          IC = CC => {
            var FC;
            eC.current.has(CC.pointerId) ? setTimeout((() => {
              eC.current.delete(CC.pointerId)
            }), 0) : CC.pointerId === (null === (FC = lC.current) || void 0 === FC ? void 0 : FC.id) && setTimeout((() => {
              var FC;
              (null === (FC = lC.current) || void 0 === FC ? void 0 : FC.id) === CC.pointerId && KC()
            }), 0)
          };
        if (FC) {
          for (const CC of zC) document.addEventListener(CC, IC, !0);
          if (!jC.current.isTouch) {
            const CC = sC.current;
            HC(CC.x, CC.y)
          }
          CC = CC => {
            var FC;
            CC.preventDefault(), CF(CC.pointerId) || (FF(CC), HC(CC.pageX, CC.pageY), LC.current && CC.pointerId === (null === (FC = lC.current) || void 0 === FC ? void 0 : FC.id) && zF(CC))
          }, document.addEventListener("pointermove", CC, !0)
        }
        return () => {
          document.removeEventListener("pointermove", CC, !0);
          for (const CC of zC) document.removeEventListener(CC, IC, !0)
        }
      }));
      const cF = (0, cC.useCallback)((() => {
          const CC = tC.current;
          if (!CC) return;
          const FC = OC(CC);
          null === FC ? VC() : FC !== CC.amount && (CC.amount = FC, WC())
        }), [OC, VC, WC]),
        gF = (0, cC.useCallback)((() => {
          const CC = tC.current;
          if (CC) {
            const FC = (0, oC.l)(oM(), CC.idx);
            HM(CC, FC) && (CC.attributes = FC.attributes)
          }
        }), []),
        yF = (0, cC.useCallback)((() => {
          gF(), tC.current && queueMicrotask(cF)
        }), [gF, cF]),
        kF = (0, cC.useCallback)((() => {
          cF(), gF(), WC()
        }), [cF, gF, WC]);
      return {
        draggedDomRef: iC,
        draggedInfoRef: tC,
        specialItemRef: JC,
        hoverInfoDomRef: fC,
        longHoldSplitInfoRef: LC,
        currHoveredIdx: kC,
        currHoveredDisplayInfo: vC,
        displayDraggedItemName: nC,
        forceRerenderIfVisible: WC,
        dropFromHeld: xC,
        removeDraggedInfoRef: VC,
        checkDraggedItemConsistencyWithInven: cF,
        followInventoryUpdate: yF,
        recheckDragAfterServerRefresh: kF,
        swapSlots: EC,
        getPointerDownForIdx: IF,
        getPointerUpForIdx: wF,
        getSetHovering: RC,
        setCurrHoveredDisplayInfo: pC,
        moveFollowerTo: HC
      }
    }
    class IN {
      constructor(CC) {
        this.snapshot = [], this.newSlots = new Set, this.update(CC, !1)
      }
      update(CC, FC) {
        const zC = CC.map((CC => {
          var FC;
          return CC ? {
            name: CC.name,
            amount: null !== (FC = CC.amount) && void 0 !== FC ? FC : 1
          } : null
        }));
        zC.forEach(((CC, zC) => {
          const IC = this.snapshot[zC],
            wC = (null === CC || void 0 === CC ? void 0 : CC.name) !== (null === IC || void 0 === IC ? void 0 : IC.name);
          (!CC || wC || CC.amount < IC.amount) && this.newSlots.delete(zC), FC && CC && (wC || CC.amount > IC.amount) && this.newSlots.add(zC)
        })), this.snapshot = zC
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(CC) {
        return this.newSlots.has(CC)
      }
    }
    const wN = (CC, FC, zC) => ({
        button: FC,
        shiftKey: zC,
        pageX: CC.clientX,
        pageY: CC.clientY,
        clientX: CC.clientX,
        clientY: CC.clientY,
        pointerType: "mouse"
      }),
      cN = CC => {
        const FC = (0, cC.useRef)(CC);
        FC.current = CC, (0, cC.useEffect)((() => {
          if (!CC.show) return;
          const zC = (CC, zC, IC, wC) => {
              const {
                getPointerDownForIdx: cC,
                getPointerUpForIdx: gC
              } = FC.current;
              cC(CC)(wN(zC, IC, wC)), gC(CC)(wN(zC, IC, wC))
            },
            IC = {
              primary: (CC, FC) => {
                zC(CC, FC, 0, !1)
              },
              secondary: (CC, FC) => {
                zC(CC, FC, 2, !1)
              },
              quickMove: (CC, FC) => {
                zC(CC, FC, 0, !0)
              },
              dropHeld: (CC, zC) => {
                FC.current.getPointerDownForIdx(-1)(wN(zC, CC ? 0 : 2, !1))
              },
              dropSlot: (CC, zC) => {
                FC.current.dropFromIdx(CC, zC)
              },
              swapWithHotbar: (CC, zC) => {
                FC.current.swapWithHotbar(CC, zC)
              },
              cancel: () => {
                FC.current.removeDraggedInfoRef()
              },
              isHolding: () => !!FC.current.draggedInfoRef.current,
              hasItemAt: CC => {
                const {
                  draggedInfoRef: zC,
                  specialItemRef: IC
                } = FC.current;
                if (CC === AC) return !!IC.current;
                const wC = (0, oC.l)(NC.gameBridge.latest("inventory"), CC);
                return !!wC && IF(CC, (0, oC.d)(wC), [zC.current, IC.current]).shown
              },
              hover: (CC, zC) => {
                const {
                  moveFollowerTo: IC,
                  getSetHovering: wC
                } = FC.current;
                IC(zC.clientX, zC.clientY), wC(null !== CC && void 0 !== CC ? CC : void 0)(null !== CC, void 0, {
                  pageX: zC.clientX,
                  pageY: zC.clientY
                })
              },
              moveTo: CC => {
                FC.current.moveFollowerTo(CC.clientX, CC.clientY)
              },
              close: () => {
                FC.current.close()
              }
            };
          return (0, kp.j)(IC)
        }), [CC.show])
      };

    function gN(CC) {
      const FC = CC - zM.c.length,
        zC = [];
      for (let IC = 9; IC >= 0; IC--) zC.push(IC);
      for (let IC = 10; IC < FC; IC++) zC.push(IC);
      return zC
    }

    function yN(CC, FC) {
      return !!CC.chest && !!(0, oC.l)(CC, FC) && qM(CC, FC)
    }

    function kN(CC, FC, zC) {
      const IC = CC.chest,
        wC = (0, oC.l)(CC, FC);
      if (!IC || !wC || !yN(CC, FC)) return null;
      if (zC) {
        const [zC, IC] = (0, oC.z)(CC, FC);
        return {
          kind: "push",
          slot: FC,
          start: zC,
          end: IC,
          amount: null === wC.amount ? null : 1
        }
      }
      if (null === wC.amount || wC.amount >= Rp.j.maxItemStackSize || (0, jn.b)(IC.type)) return null;
      const cC = CC.player.length;
      var gC, yC;
      const kC = (FC < cC ? (gC = cC, (Kn(yC = IC.numSlots) ? Yn(yC) : Array.from({
        length: yC
      }, ((CC, FC) => FC))).reverse().map((CC => gC + CC))) : gN(cC)).find((FC => {
        const zC = (0, oC.l)(CC, FC);
        return null !== zC && null !== zC.amount && zC.amount > 0 && nM(zC, wC)
      }));
      return void 0 === kC ? null : {
        kind: "pull",
        from: kC,
        to: FC
      }
    }
    class GN {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(CC, FC, zC, IC) {
        if (0 === CC) return 0;
        const wC = CC > 0 ? 1 : -1;
        let cC = null;
        const gC = Math.abs(CC) >= 1;
        return 1 === FC && gC ? (this.notchLines = Math.min(this.notchLines, Math.abs(CC)), cC = Math.abs(CC) / this.notchLines) : 0 !== FC && 1 !== FC && gC ? cC = Math.abs(CC) : 0 === FC && zC && zC % 120 === 0 && zC !== -3 * CC && (cC = Math.abs(zC) / 120), null !== cC ? wC * Math.min(10, Math.max(1, Math.round(cC))) : IC - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = IC, wC)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function vN(CC) {
      return "push" === CC.kind ? null !== NC.gameBridge.send("quickMoveInventoryItem", {
        slot: CC.slot,
        start: CC.start,
        end: CC.end,
        amount: CC.amount
      }) : NC.gameBridge.send("moveInventoryItem", {
        from: CC.from,
        to: CC.to,
        amount: 1
      })
    }

    function pN(CC) {
      const FC = CC instanceof Element ? CC.closest("[data-inven-idx]") : null;
      return FC ? Number(FC.getAttribute("data-inven-idx")) : null
    }

    function nN(CC) {
      let {
        show: FC,
        itemsMoveable: zC,
        draggedInfoRef: IC,
        specialItemRef: wC
      } = CC;
      const gC = (0, cC.useRef)(null);
      (0, cC.useEffect)((() => {
        if (!FC || !zC) return;
        gC.current ??= new GN;
        const CC = gC.current,
          cC = FC => {
            if (FC.shiftKey || FC.ctrlKey || FC.altKey || FC.metaKey || (0, Kp.s)(FC)) return;
            const zC = pN(FC.target);
            if (null === zC || !yN(NC.gameBridge.latest("inventory"), zC) || IC.current || wC.current) return void CC.reset();
            const cC = FC.deltaMode;
            if (0 === FC.deltaY) return;
            FC.preventDefault();
            const gC = FC.wheelDeltaY,
              yC = CC.take(FC.deltaY, cC, gC, FC.timeStamp);
            for (let CC = 0; CC < Math.abs(yC); CC++) {
              const CC = kN(NC.gameBridge.latest("inventory"), zC, yC > 0);
              if (!CC || !vN(CC)) break
            }
          };
        return window.addEventListener("wheel", cC, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", cC, {
            capture: !0
          })
        }
      }), [FC, zC, IC, wC])
    }
    var MN = zC(40113),
      NN = zC(98),
      iN = zC(5500),
      tN = zC(40123),
      JN = zC(42308),
      fN = zC(1021),
      UN = zC(7273),
      SN = zC(40102);
    new URLSearchParams(window.location.search);
    const PN = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };

    function WN(CC) {
      const FC = PN.armour;
      return null === FC ? null : Uint32Array.from(zM.c, (zC => {
        const IC = CC(`${FC.material} ${zC}`);
        return void 0 === IC ? 0 : IC | FC.tier << 16
      }))
    }
    var VN = zC(43224);

    function aN(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.c,
        IC = 0,
        wC = 0;
      const cC = () => {
        const gC = zC();
        null !== gC ? (wC ||= performance.now() + 9e4, IC = gC ? IC + 1 : 0, IC >= 4 || performance.now() >= wC ? CC() : FC = setTimeout(cC, 500)) : 0 === wC && CC()
      };
      return FC = setTimeout(cC, 6e3), () => {
        clearTimeout(FC)
      }
    }
    var HN = zC(1707),
      RN = zC(42471);
    let ON = 0;

    function bN(CC) {
      const FC = performance.now(),
        zC = (0, JN.k)();
      let IC = !1;
      const wC = () => {
          var wC;
          if (IC) return;
          IC = !0, document.removeEventListener("visibilitychange", cC);
          const gC = zC(),
            yC = performance.now() - FC;
          if (yC < 1e3 || ON >= 10) return;
          ON++;
          const kC = yC / 1e3;
          (0, HN.logClientMeasurement)("inventory_character_draws", {
            seconds: Math.round(10 * kC) / 10,
            draws: gC.draws,
            draws_per_s: Math.round(gC.draws / kC * 10) / 10,
            draw_ms: 0 === gC.draws ? 0 : Math.round(gC.costMs / gC.draws * 100) / 100,
            draw_max_ms: Math.round(100 * gC.maxMs) / 100,
            main_ms_per_s: Math.round(gC.costMs / kC * 10) / 10
          }, {
            mode: CC,
            backend: null !== (wC = (0, RN.Q)()) && void 0 !== wC ? wC : "none",
            cost: "pass"
          })
        },
        cC = () => {
          "hidden" === document.visibilityState && wC()
        };
      return document.addEventListener("visibilitychange", cC), wC
    }

    function xN(CC, FC) {
      (0, cC.useEffect)((() => CC ? bN(FC) : void 0), [CC, FC])
    }
    var ZN = zC(3849);
    const EN = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${SF.e}`,
      QN = {
        height: 0,
        top: 0
      };

    function DN(CC) {
      let {
        show: FC
      } = CC;
      const zC = (0, cC.useRef)(null),
        {
          isTouchScreen: IC
        } = (0, PC.q)(["isTouchScreen"]),
        {
          height: wC,
          top: gC
        } = uN(zC, FC, IC),
        kC = wC > 0,
        GC = FC && kC,
        [vC, nC] = (0, cC.useState)((() => (0, SN.o)(dN(NC.gameBridge.latest("inventory").player)))),
        {
          rig: MC,
          warmed: iC,
          wornNow: tC
        } = hN(zC, GC, kC, vC),
        JC = GC && !iC;
      (0, rC.e)("inventory", (CC => {
        var FC;
        let {
          player: zC
        } = CC;
        const IC = dN(zC);
        null === (FC = MC.current) || void 0 === FC || FC.setArmour(IC), nC((0, SN.o)(IC))
      }));
      const fC = Math.round(wC * UN.d);
      return (0, pC.jsx)("div", {
        ref: zC,
        className: yC()("InventoryCharacter", {
          InventoryCharacterHidden: !GC,
          InventoryCharacterLoading: JC
        }),
        style: {
          height: wC,
          width: fC,
          right: `calc(100% + ${SN.k}px)`,
          top: gC
        },
        "aria-hidden": !0,
        children: JC && (0, pC.jsx)(ZN.f, {
          framing: "inventory",
          outfit: tC
        })
      })
    }

    function uN(CC, FC, zC) {
      const [IC, wC] = (0, cC.useState)(QN), gC = (0, cC.useCallback)((CC => {
        (0, NN.flushSync)((() => {
          wC((FC => FC.height === CC.height && FC.top === CC.top ? FC : CC))
        }))
      }), []);
      return (0, cC.useLayoutEffect)((() => {
        var IC;
        const wC = null === (IC = CC.current) || void 0 === IC ? void 0 : IC.parentElement,
          cC = null === wC || void 0 === wC ? void 0 : wC.querySelector(".InvenBody"),
          yC = null === wC || void 0 === wC ? void 0 : wC.closest(".EntireInventoryWrapper");
        if (!wC || !(cC instanceof HTMLElement) || !(yC instanceof HTMLElement)) return;
        const kC = () => {
          if ("column" === getComputedStyle(cC).flexDirection) return void gC(QN);
          const CC = wC.getBoundingClientRect().left,
            FC = cC.getBoundingClientRect(),
            IC = yC.getBoundingClientRect().left + (parseFloat(getComputedStyle(yC).paddingLeft) || 0),
            kC = qN(zC),
            GC = wC.getBoundingClientRect().top,
            vC = zC => {
              const IC = CC - SN.k - zC * UN.d,
                wC = null !== kC && kC.right > IC ? kC.floor : -1 / 0,
                cC = Math.ceil(Math.max(FC.top + (FC.height - zC * (1 - SN.g)) / 2, wC) - GC);
              return {
                top: cC,
                height: Math.min(zC, Math.floor((FC.bottom - GC - cC) / (1 - SN.g)))
              }
            },
            pC = (0, SN.t)(CC - IC, FC.height);
          if (0 === pC) return void gC(QN);
          const nC = FC.top + (FC.height - pC * (1 - SN.g)) / 2,
            MC = null !== kC && kC.floor > nC ? FC.bottom : nC + pC * (1 - SN.g);
          let NC = IC;
          for (const zC of document.querySelectorAll(EN)) {
            const FC = zC.getBoundingClientRect();
            FC.width > 0 && FC.height > 0 && FC.left < CC && FC.top < MC && FC.bottom > nC && "visible" === getComputedStyle(zC).visibility && (NC = Math.max(NC, FC.right))
          }
          const iC = (0, SN.t)(CC - NC, FC.height);
          let tC = vC(iC);
          if (null !== kC) {
            const FC = vC(Math.min(iC, Math.floor((CC - SN.k - kC.right) / UN.d)));
            tC = FC.height >= tC.height ? FC : tC
          }
          gC(tC.height < SN.l ? QN : tC)
        };
        let GC = null;
        const vC = FC ? kC : () => {
            GC ??= (0, fN.g)((() => {
              GC = null, kC()
            }), {
              timeoutMs: 1e3
            })
          },
          pC = new ResizeObserver(vC);
        pC.observe(wC), pC.observe(cC), pC.observe(yC);
        for (const CC of document.querySelectorAll(".EffectInfosWrapper, .ChatIcons")) pC.observe(CC);
        const nC = document.querySelector(".TopLeftElements");
        FC && null !== nC && pC.observe(nC);
        const MC = new MutationObserver(vC),
          NC = document.querySelector(".InGameUi");
        return null !== NC && MC.observe(NC, {
          attributes: !0,
          attributeFilter: ["class"]
        }), () => {
          var CC;
          pC.disconnect(), MC.disconnect(), null === (CC = GC) || void 0 === CC || CC()
        }
      }), [CC, FC, zC, gC]), IC
    }

    function qN(CC) {
      const FC = document.querySelector(".InGameHeaderAndChat");
      if (!(FC instanceof HTMLElement) || null === FC.querySelector(".Chat")) return null;
      const zC = FC.getBoundingClientRect();
      if (0 === zC.width) return null;
      const IC = getComputedStyle(FC),
        wC = parseFloat(IC.maxHeight),
        cC = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
        gC = Number.isFinite(wC) ? wC : Math.min(22 * cC, .4 * window.innerHeight),
        yC = CC ? IC.getPropertyValue("--chat-max-height-over-inventory") : "",
        kC = yC.endsWith("px") ? parseFloat(yC) : 1 / 0;
      return {
        floor: zC.top + Math.min(gC, kC),
        right: zC.right
      }
    }

    function dN(CC) {
      var FC;
      return null !== (FC = WN(rg.e)) && void 0 !== FC ? FC : (0, SN.s)(CC, rg.e)
    }

    function hN(CC, FC, zC, IC) {
      var wC;
      const gC = (0, cC.useRef)(null),
        [yC, kC] = (0, cC.useState)(!1),
        [GC, vC] = (0, cC.useState)(!1),
        pC = (0, tC.k)(),
        {
          userContext: nC
        } = (0, Sc.d)(),
        MC = (0, rC.j)("players", (CC => {
          var FC, zC;
          const IC = null === CC.localId ? null : null !== (FC = null === (zC = CC.byId[CC.localId]) || void 0 === zC ? void 0 : zC.cosmetics) && void 0 !== FC ? FC : null;
          return null === IC ? null : JSON.stringify(IC)
        })),
        iC = (0, cC.useMemo)((() => ({
          ...null === MC ? nC.getPlayerCosmetics() : JSON.parse(MC),
          ...PN.wear
        })), [MC, nC]),
        JC = (0, cC.useRef)(iC),
        fC = (0, cC.useRef)(new Map),
        UC = (0, cC.useCallback)((() => {
          const CC = gC.current;
          if (null !== CC)
            for (const zC of Fp.r) {
              var FC;
              const IC = null !== (FC = JC.current[zC]) && void 0 !== FC ? FC : (0, iN.c)(zC);
              fC.current.get(zC) !== IC && (fC.current.set(zC, IC), CC.setCosmetic(zC, IC))
            }
        }), []);
      (0, cC.useEffect)((() => {
        if (!GC && zC) {
          if (!FC) return pC.whenShown((() => aN((() => {
            vC(!0)
          }))));
          vC(!0)
        }
      }), [GC, zC, FC, pC]), (0, cC.useEffect)((() => {
        const FC = CC.current;
        if (!GC || null === FC) return;
        const zC = tN.h.openCharacter(FC, "inventory");
        gC.current = zC, zC.setStill(!0), fC.current.clear(), UC(), zC.setArmour(dN(NC.gameBridge.latest("inventory").player));
        const IC = (0, JN.r)();
        let wC = !1;
        const cC = zC.ready.then((() => {
          if (!wC) return Promise.all(Fp.r.map((CC => zC.untilDrawn(CC))))
        })).then((() => {
          var CC;
          return wC || null === (CC = zC.untilShown) || void 0 === CC ? void 0 : CC.call(zC)
        }));
        let yC;
        const vC = new Promise((CC => {
          yC = setTimeout(CC, 1e4)
        }));
        return Promise.race([cC, vC]).catch((CC => {
          console.warn("[inventory-character] the character couldn't draw", CC)
        })).finally((() => {
          IC(), wC || kC(!0)
        })), () => {
          wC = !0, clearTimeout(yC), IC(), gC.current = null, zC.close()
        }
      }), [GC, CC, UC]), (0, cC.useEffect)((() => {
        JC.current = iC;
        const CC = gC.current;
        if (null === CC) return;
        if (UC(), !FC) return void CC.setParked(yC);
        let zC = requestAnimationFrame((() => {
          zC = requestAnimationFrame((() => {
            CC.setParked(!1)
          }))
        }));
        return () => {
          cancelAnimationFrame(zC)
        }
      }), [FC, yC, iC, UC]);
      const SC = null !== (wC = PN.fps) && void 0 !== wC ? wC : SN.c,
        PC = "still" === SC ? null : SC,
        WC = (0, SN.u)(IC, (0, SN.x)(iC), null === PC),
        VC = "still" !== WC;
      return (0, cC.useEffect)((() => {
        const CC = gC.current;
        if (!GC || null === CC || !VC || null === PC) return;
        CC.setStill(!1);
        const zC = FC && PC > 0 ? (0, JN.r)(PC, {
          costAware: PN.costAware
        }) : void 0;
        return () => {
          null === zC || void 0 === zC || zC(), CC.setStill(!0)
        }
      }), [GC, FC, VC, PC]), xN(GC && FC, WC), (0, cC.useEffect)((() => {
        const FC = CC.current;
        if (!GC || null === FC) return;
        const zC = new ResizeObserver((CC => {
          let [FC] = CC;
          const {
            width: zC,
            height: IC
          } = FC.contentRect;
          var wC;
          zC > 0 && IC > 0 && (null === (wC = gC.current) || void 0 === wC || wC.resize(zC, IC))
        }));
        return zC.observe(FC), () => {
          zC.disconnect()
        }
      }), [GC, CC]), {
        rig: gC,
        warmed: yC,
        wornNow: iC
      }
    }
    const TN = (0, cC.memo)((function(CC) {
      var FC;
      let {
        show: zC,
        onOpen: IC,
        onClose: wC,
        variation: gC
      } = CC;
      const kC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        {
          adsDue: nC,
          showAds: MC
        } = ip(zC),
        {
          hideAds: iC
        } = (0, PC.q)(["hideAds"]),
        {
          onFit: JC,
          onFilled: fC,
          waitsForCards: UC
        } = Pp(zC && nC && !iC, zC && MC && !iC);
      (0, GC.g)(yp.c, null);
      const SC = (0, yp.i)(),
        VC = SC.some((CC => CC.panel)),
        {
          userContext: aC
        } = (0, Sc.d)(),
        HC = (0, rC.j)("inventory", (CC => {
          const FC = CC.chest;
          return null !== FC && (Kn(FC.numSlots) || CM(FC, aC.whamm))
        })),
        RC = (0, MN.b)(zC),
        OC = (0, vp.c)(zC && RC),
        bC = (0, MN.b)(zC),
        [xC, ZC] = (0, cC.useState)([]),
        EC = (0, cC.useCallback)((CC => {
          ZC((FC => FC.filter((FC => FC.id !== CC))))
        }), []),
        QC = (0, cC.useRef)(null),
        DC = (0, cC.useRef)(0),
        uC = (0, cC.useCallback)((() => {
          QC.current && (DC.current = QC.current.scrollTop), wC()
        }), [wC]),
        qC = (0, sC.l)(),
        dC = (0, WC.l)("inventoryItemsMoveable") && !qC,
        hC = (0, WC.l)("canCraft"),
        {
          clientEscMenuOptions: TC
        } = (0, PC.q)(["clientEscMenuOptions"]),
        BC = (0, cC.useRef)(null);
      BC.current || (BC.current = new IN(NC.gameBridge.latest("inventory").player));
      const XC = BC.current,
        {
          draggedDomRef: mC,
          draggedInfoRef: LC,
          specialItemRef: lC,
          hoverInfoDomRef: eC,
          longHoldSplitInfoRef: KC,
          currHoveredIdx: YC,
          currHoveredDisplayInfo: CF,
          displayDraggedItemName: FF,
          forceRerenderIfVisible: zF,
          dropFromHeld: IF,
          removeDraggedInfoRef: wF,
          checkDraggedItemConsistencyWithInven: cF,
          followInventoryUpdate: gF,
          recheckDragAfterServerRefresh: yF,
          swapSlots: kF,
          getPointerDownForIdx: GF,
          getPointerUpForIdx: vF,
          getSetHovering: pF,
          setCurrHoveredDisplayInfo: MF,
          moveFollowerTo: iF
        } = zN({
          show: zC,
          close: uC,
          canCraft: hC,
          variation: gC,
          inventoryItemsMoveable: dC,
          setCraftFlyAnims: ZC
        });
      (0, cC.useEffect)((() => {
        const CC = !zC && null !== NC.gameBridge.latest("inventory").chest;
        if (CC && NC.gameBridge.send("closeChest", null), zC || (XC.clearMarks(), pF(null)(!1)), CC) {
          pp.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [zC]), (0, rC.e)("chestToggled", (CC => {
        if (CC ? IC() : zC && uC(), CC) {
          pp.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const tF = (0, tC.k)(),
        JF = (0, cC.useRef)(!1);
      (0, rC.e)("inventory", (CC => {
        let {
          player: FC
        } = CC;
        const IC = (0, sC.d)();
        var wC, cC, gC;
        (IC && !JF.current && XC.clearMarks(), XC.update(FC, !zC && tF.shown && !IC && !JF.current), JF.current = IC, lC.current) && (lC.current = (cC = lC.current, gC = null !== (wC = FC[lC.current.idx]) && void 0 !== wC ? wC : null, HM(cC, gC) ? (cC.attributes = gC.attributes, null !== gC.amount && cC.amount > gC.amount && (cC.amount = gC.amount), cC) : null));
        gF(), null !== YC && pF(YC)(!0), zF()
      })), (0, cC.useEffect)((() => (NC.gameBridge.send("setInventoryOpen", zC), () => {
        NC.gameBridge.send("setInventoryOpen", !1)
      })), [zC]);
      const fF = CC => {
          const FC = lC.current;
          if (!FC || null === (0, oC.l)(NC.gameBridge.latest("inventory"), FC.idx)) return;
          const zC = CC ? Math.max(FC.amount, 1) : 1,
            IC = FC.amount - zC;
          if (!NC.gameBridge.send("removeInventoryItem", {
              slot: FC.idx,
              amount: zC,
              drop: !0
            })) return;
          const wC = lC.current;
          wC && (wC.amount = Math.min(wC.amount, IC), wC.amount <= 0 && (lC.current = null)), zF()
        },
        UF = (CC, FC) => {
          if (qC) return;
          if (CC === AC) return void fF(FC);
          const zC = NC.gameBridge.latest("inventory");
          if (null !== CC && !dC && (0, oC.m)(zC, CC)) return;
          const IC = null === CC ? null : (0, oC.l)(zC, CC);
          if (null !== IC) {
            var wC, cC;
            const zC = FC && null !== (wC = IC.amount) && void 0 !== wC ? wC : 1,
              gC = LC.current;
            CC === (null === gC || void 0 === gC ? void 0 : gC.idx) ? (IF(gC, zC), zF()) : NC.gameBridge.send("removeInventoryItem", {
              slot: CC,
              amount: zC,
              drop: !0
            }), CC === (null === (cC = lC.current) || void 0 === cC ? void 0 : cC.idx) && (lC.current = null, zF())
          }
        };
      (0, rC.e)("inventoryDropRequested", (CC => {
        zC && YC !== AC && UF(YC, CC)
      }));
      const SF = (CC, FC) => {
        if (!dC) return;
        let zC = FC;
        if (FC === AC) {
          if (!lC.current) return;
          zC = lC.current.idx
        }
        const IC = kF(CC, zC);
        if (IC && LC.current && (LC.current.idx === zC ? LC.current.idx = CC : LC.current.idx === CC && (LC.current.idx = zC)), IC && FC === AC) {
          const CC = (0, oC.l)(NC.gameBridge.latest("inventory"), zC);
          lC.current = CC ? {
            idx: zC,
            name: CC.name,
            attributes: CC.attributes,
            amount: (0, oC.d)(CC)
          } : null
        }
        zF()
      };
      (0, rC.e)("numberKeyPressed", (CC => {
        null !== YC && zC && SF(CC - 1, YC)
      })), (0, cC.useEffect)((() => {
        zC || (lC.current = null, wF(), MF(null))
      }), [zC, wF, MF, lC]), (0, cC.useEffect)((() => {
        qC && (lC.current = null, wF())
      }), [qC, wF, lC]);
      const PF = lC.current;
      (0, cC.useEffect)((() => {
        YC === AC && pF(AC)(!0)
      }), [PF, YC, pF]), (0, rC.e)("chestRefreshed", yF), (0, rC.e)("inventorySynced", yF);
      const [WF, VF] = (0, cC.useState)(new Map), aF = null !== (FC = WF.get(gC)) && void 0 !== FC ? FC : null, HF = (CC, FC) => {
        VF((zC => {
          const IC = zC.get(CC);
          return IC && IC.name === FC.name && IC.yk === FC.yk ? zC : new Map(zC).set(CC, FC)
        }))
      };
      (0, GC.d)("craftingRecipesEdited", (() => {
        zF()
      })), (0, GC.d)(zn.d, (CC => {
        let {
          variation: FC,
          itemName: zC
        } = CC;
        HF(FC, {
          name: zC,
          yk: 0
        })
      }));
      const [RF, OF] = (0, cC.useState)(null), [bF, xF] = (0, cC.useState)(null);
      (0, rC.e)("enchantingTableOpened", (CC => {
        let {
          position: FC,
          blockName: zC
        } = CC;
        OF(FC), xF(zC)
      }));
      const [ZF, EF] = (0, cC.useState)(""), [QF, DF] = (0, cC.useState)(null);
      (0, cC.useEffect)((() => {
        zC && QC.current && (QC.current.scrollTop = DC.current)
      }), [zC]);
      return nN({
        show: zC,
        itemsMoveable: dC,
        draggedInfoRef: LC,
        specialItemRef: lC
      }), cN({
        show: zC,
        close: uC,
        draggedInfoRef: LC,
        specialItemRef: lC,
        getPointerDownForIdx: GF,
        getPointerUpForIdx: vF,
        getSetHovering: pF,
        moveFollowerTo: iF,
        removeDraggedInfoRef: wF,
        dropFromIdx: UF,
        swapWithHotbar: SF
      }), (0, cC.useEffect)((() => {
        rF({
          draggedInfo: LC.current,
          specialItemInfo: lC.current,
          setHovered: pF,
          pointerDown: GF,
          pointerUp: vF,
          variation: hC ? gC : void 0,
          craftFlyAnims: xC
        })
      })), (0, cC.useEffect)((() => AF), []), (0, pC.jsxs)(gc.c, {
        show: zC,
        pausesDescendants: !1,
        className: yC()({
          InventoryClosed: !zC
        }),
        style: {
          touchAction: zC ? "none" : void 0
        },
        children: [LC.current && (0, pC.jsx)(Vp, {
          draggedInfo: LC.current,
          toAddRef: mC
        }), LC.current && FF && (0, pC.jsx)(ap, {
          className: "DraggedInvenItemName",
          displayInfo: FN(LC.current),
          domRef: null
        }), !LC.current && CF && (0, pC.jsx)(ap, {
          displayInfo: CF,
          domRef: eC
        }), KC.current && LC.current && (0, pC.jsx)(Hp, {
          info: KC.current,
          draggedInfo: LC.current
        }), xC.map((CC => (0, pC.jsx)(NF, {
          anim: CC,
          onComplete: EC
        }, CC.id))), (0, pC.jsx)(Cc.e, {
          show: zC,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: uC,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: GF(-1),
          pointerUp: vF(-1),
          doGameplayStartStopOnShow: !0
        }), RC && (0, pC.jsxs)("div", {
          ref: OC,
          className: "EntireInventoryWrapper",
          children: [(0, pC.jsx)("div", {
            ref: kC,
            className: yC()("InventoryAdOuter", {
              [gc.e]: !zC
            }),
            children: (0, bc.q)() && (0, pC.jsx)(Ic.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: kC
              },
              verticalAlign: "start",
              showing: zC && MC && !UC,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: JC,
              onFilled: fC
            })
          }), (0, pC.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, pC.jsxs)("div", {
              className: yC()("Inventory", {
                WithGameButtons: SC.length > 0,
                WithPanelButtons: VC,
                WideChestOpen: HC
              }),
              children: [(0, pC.jsx)("div", {
                className: "InventoryFiller"
              }), (0, pC.jsx)(Gp, {
                show: zC,
                buttons: SC
              }), (0, pC.jsxs)("div", {
                className: "InvenBody",
                children: [(0, pC.jsx)(FM, {
                  variation: gC,
                  canCraft: hC,
                  show: zC,
                  creativeMounted: bC,
                  specialItemRef: lC,
                  draggedInfo: LC.current,
                  getSetHovering: pF,
                  getPointerDownForIdx: GF,
                  getPointerUpForIdx: vF,
                  enchantingTablePosition: RF,
                  enchantingTableBlockName: bF,
                  selectedCraftable: aF,
                  dispatchSelectedCraftable: CC => {
                    HF(gC, CC)
                  },
                  creativeScrollDiv: QC,
                  creativeSearchVal: ZF,
                  setCreativeSearchVal: EF,
                  creativeCategory: QF,
                  setCreativeCategory: DF,
                  onCraft: function(CC, FC) {
                    let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (cF(), (CC || zC.length > 0) && ZC((FC => {
                        const IC = [...FC],
                          wC = FC.filter((CC => "ingredient" === CC.kind)).length;
                        for (const CC of zC.slice(0, Math.max(0, 24 - wC))) IC.push({
                          id: nF(),
                          ...CC,
                          to: CC.to
                        });
                        return CC && IC.push({
                          id: nF(),
                          ...CC,
                          to: (0, oC.h)(CC.Zg)
                        }), IC
                      })), null !== FC && dC) {
                      var IC;
                      const CC = NC.gameBridge.latest("inventory");
                      (0, jC.sb)(null === (IC = (0, oC.l)(CC, FC)) || void 0 === IC ? void 0 : IC.name) ? GF(FC)({
                        button: 0,
                        shiftKey: !0
                      }): kF(FC, CC.selectedSlot)
                    }
                  }
                }), (0, pC.jsx)(kM, {
                  draggedInfo: LC.current,
                  specialItemInfo: lC.current,
                  craftFlyAnims: xC,
                  getSetHovering: pF,
                  getPointerDownForIdx: GF,
                  getPointerUpForIdx: vF,
                  variation: gC,
                  canCraft: hC,
                  isNewSlot: CC => TC.showNewItemIndicator && XC.isNew(CC)
                })]
              }), (0, pC.jsx)(DN, {
                show: zC && !qC
              })]
            }), (0, pC.jsx)("div", {
              className: yC()("InventoryAdOuter", {
                [gc.e]: !zC
              }),
              children: (0, pC.jsx)("div", {
                ref: vC,
                className: "InventoryAd",
                children: (0, pC.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var BN = zC(1977);
    const XN = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        onOpen: zC,
        onClose: IC
      } = CC;
      const wC = (0, cC.useRef)(0),
        gC = () => (0, BN.g)() && !(0, BN.p)() && wC.current <= 2;
      FC = gC() && FC;
      const yC = () => {
        wC.current++, IC()
      };
      (0, GC.d)("ctrlCrouchWithoutFullscreen", (() => {
        gC() && zC()
      })), (0, GC.d)("displaymodeFullscreenChange", (CC => {
        FC && CC && yC()
      }));
      const kC = "crazygames" === nc.siteUsed;
      return (0, pC.jsx)(Cc.e, {
        close: yC,
        escDoesExit: !0,
        show: FC,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, pC.jsxs)(zc.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, pC.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), kC && (0, pC.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, pC.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, pC.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!kC && (0, pC.jsx)(wc.q, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, BN.u)(), yC()
              },
              children: (0, pC.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, pC.jsx)(wc.V, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                yC()
              },
              children: (0, pC.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var mN = zC(3918),
      LN = zC(3941),
      lN = zC(3465),
      eN = zC(3999),
      sN = zC(3896),
      jN = zC(3904);
    async function KN(CC) {
      await lN.e.refresh();
      const {
        data: FC,
        failed: zC
      } = lN.e.getState();
      if (null === FC || zC) return;
      const IC = lN.e.getExclusion(CC);
      if ("blocked" === IC) return;
      const wC = null === IC;
      kw.NotificationProvider.showCustomPopup({
        body: FC => {
          const zC = zC => ({
            text: sN.m[zC].text,
            onClick: () => {
              FC(), (0, jN.g)(zC, CC, null)
            }
          });
          return (0, pC.jsx)(Yk.g, {
            title: wC ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
            textOpts: {
              title: {
                playerName: CC
              }
            },
            secondary: wC ? zC("ignore") : void 0,
            confirm: zC("block"),
            cancel: {
              text: "socialBar:notNow",
              onClick: FC
            },
            tone: "destructive"
          })
        },
        disableExitButton: !0,
        unlockPointerKey: "exclusionAfterReport"
      })
    }

    function YN(CC, FC) {
      return (0, eN.j)(!0, CC, FC) ? () => {
        KN(CC)
      } : null
    }
    zC(3925);
    const rN = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        onOpen: zC,
        onClose: IC
      } = CC;
      const [wC, gC] = (0, cC.useState)(""), [yC, kC] = (0, cC.useState)(""), [vC, nC] = (0, cC.useState)(null), [MC, iC] = (0, cC.useState)(null), tC = (0, rC.k)("hiddenPlayerNames"), JC = {
        kind: "worldCodeLine",
        onSubmit: (CC, FC) => {
          IC(), NC.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: MC,
            policy: CC,
            details: FC
          })
        }
      }, fC = {
        kind: "player",
        shownPlayerName: (0, rG.f)(wC, tC),
        onSubmit: (CC, FC) => {
          IC(), (0, LN.d)({
            playerId: yC,
            playerName: wC,
            chatMsgId: MC,
            policyId: CC,
            details: FC,
            onAccepted: YN(wC, tC)
          })
        }
      };
      return (0, GC.d)("OpenReportMenu", (CC => {
        let {
          playerEId: FC,
          playerName: IC,
          ty: wC,
          serverChatMsgId: cC
        } = CC;
        kC(FC), gC(IC), nC(wC), iC(cC), zC()
      })), (0, pC.jsx)(Cc.e, {
        show: FC,
        close: IC,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, pC.jsx)(zc.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: FC && (0, pC.jsx)(mN.c, {
            reported: null === yC ? JC : fC,
            chatMessage: vC,
            inGame: !0,
            onCancel: IC
          })
        })
      })
    }));
    var AN = zC(4006),
      oN = zC(42768),
      Ci = zC(5159),
      Fi = zC(3920);
    const zi = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Ii = (0, cC.memo)((function(CC) {
        var FC, zC;
        let {
          show: IC,
          onOpen: wC,
          onClose: gC
        } = CC;
        const {
          t: yC
        } = (0, aC.D)(), [kC, vC] = (0, cC.useState)(null), [nC, MC] = (0, cC.useState)(0), [iC, tC] = (0, cC.useState)(null);
        (0, GC.d)("OpenDiscordReportBox", (CC => {
          let {
            playerId: FC,
            policyId: zC
          } = CC;
          NC.gameBridge.send("requestDiscordReportKey", FC), tC((0, AN.c)(zC)), vC(null), MC(0), wC()
        })), (0, GC.d)("setDiscordReportKey", vC);
        const JC = IC && null === kC;
        (0, cC.useEffect)((() => {
          if (!JC) return;
          const CC = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), vC({
              SF: null,
              PF: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(CC)
          }
        }), [JC]);
        const fC = null !== (FC = null === kC || void 0 === kC ? void 0 : kC.SF) && void 0 !== FC ? FC : null,
          UC = null !== (zC = null === kC || void 0 === kC ? void 0 : kC.PF) && void 0 !== zC ? zC : null;
        return (0, pC.jsx)(Cc.e, {
          show: IC,
          close: gC,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, pC.jsx)(zc.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, pC.jsxs)(Yk.g, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === UC ? "report:discordReportDescription" : void 0,
              confirm: null === UC ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(oN.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === UC ? "general:cancel" : "general:ok",
                onClick: gC
              },
              padStartsOn: "cancel",
              children: [null !== UC && (0, pC.jsx)(Fi.d, {
                children: yC(zi[UC])
              }), null === UC && (0, pC.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, pC.jsx)(zc.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== fC && void 0 !== fC ? fC : yC("report:loadingReportKey")
                }), (0, pC.jsx)(wc.h, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, Ci.k)(fC).then((() => {
                      MC(Date.now())
                    }), (CC => {
                      console.error("Failed to copy report key:", CC)
                    }))
                  },
                  disabled: Date.now() - nC < 1e3 || !fC,
                  children: Date.now() - nC < 1e3 ? yC("general:copied") : yC("general:copy")
                })]
              }), null === UC && null !== iC && (0, pC.jsx)(Fi.d, {
                children: yC(iC.translationKey, iC.params)
              })]
            })
          })
        })
      })),
      wi = {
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
      ci = (0, cC.memo)((function(CC) {
        let {
          show: FC,
          onOpen: zC,
          onClose: IC
        } = CC;
        const [wC, gC] = (0, cC.useState)(null), yC = (0, cC.useRef)(0), kC = (0, cC.useRef)(null), {
          t: vC
        } = (0, aC.D)();
        (0, GC.d)("EditCustomLobbyBlock", (CC => {
          let {
            pos: FC
          } = CC;
          gC(FC), null !== FC && zC(), kC.current.scrollTo(0, yC.current)
        }));
        const nC = CC => {
          NC.gameBridge.send("setCustomLobbyBlock", {
            pos: wC,
            blockName: CC
          }), IC()
        };
        return (0, pC.jsx)(Cc.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: IC,
          escDoesExit: !0,
          show: FC,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, pC.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: kC,
            onScroll: () => {
              yC.current = kC.current.scrollTop
            },
            children: (0, pC.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(wi).map((CC => {
                let [FC, zC] = CC;
                return (0, pC.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, pC.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: vC(FC)
                  }), (0, pC.jsx)(zc.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(zC).map((CC => {
                      let [FC, {
                        tooltip: zC,
                        blocks: IC
                      }] = CC;
                      return (0, pC.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, pC.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [vC(FC), (0, pC.jsx)(eG.c, {
                            hoverInfo: vC(zC),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, pC.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: IC.map((CC => (0, pC.jsx)(gi, {
                            blockName: CC,
                            selectBlock: nC
                          }, CC)))
                        })]
                      }, FC)
                    }))
                  })]
                }, FC)
              }))
            })
          })
        })
      })),
      gi = (0, cC.memo)((function(CC) {
        var FC;
        let {
          blockName: zC,
          selectBlock: IC
        } = CC;
        const wC = (0, rg.e)(zC),
          cC = null !== (FC = void 0 === wC ? void 0 : (0, Ag.displayNameOf)(wC)) && void 0 !== FC ? FC : zC,
          gC = void 0 === wC ? void 0 : (0, Ag.descriptionOf)(wC);
        return (0, pC.jsx)(eG.g, {
          tooltipInner: (0, pC.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, pC.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, pC.jsx)(vC.d, {
                text: cC
              })
            }), gC && (0, pC.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, pC.jsx)(vC.d, {
                text: gC
              })
            })]
          }),
          children: (0, pC.jsx)(zc.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => IC(zC),
            children: (0, pC.jsx)(qC.b, {
              itemName: zC,
              amount: 1
            })
          })
        }, zC)
      }));
    var yi = zC(4813);

    function ki(CC) {
      return {
        getDefaultItemStat(FC, zC) {
          var IC;
          const wC = CC[FC];
          return "description" === zC ? null === wC || void 0 === wC ? void 0 : wC.description : null !== (IC = null === wC || void 0 === wC ? void 0 : wC.displayName) && void 0 !== IC ? IC : FC
        }
      }
    }

    function Gi() {
      const CC = (0, rC.k)("itemInfo");
      return (0, cC.useMemo)((() => ki(CC)), [CC])
    }

    function vi(CC) {
      var FC;
      let {
        mobType: zC,
        mobSettings: IC
      } = CC;
      return {
        mobType: zC,
        variation: null !== (FC = IC.variation) && void 0 !== FC ? FC : "default",
        metaInfo: IC.metaInfo,
        tamed: !(0, JF.C)(IC.ownerDbId)
      }
    }
    const ni = (0, cC.memo)((function(CC) {
        var FC, zC, IC, wC, gC, kC, vC, nC, MC, NC, iC, tC, JC, fC, UC, SC, PC, WC, VC, HC, RC, OC, bC;
        let {
          togglePointerLock: xC,
          show: ZC,
          onOpen: EC,
          onClose: QC
        } = CC;
        const {
          t: DC
        } = (0, aC.D)(), uC = Gi(), dC = (0, cC.useRef)(null), hC = (0, cC.useRef)(yi.c.MobHungerLevel.Hungry), BC = (0, cC.useRef)(null), XC = (0, mC.e)(), LC = (0, cC.useRef)(null), lC = (0, cC.useRef)(null), eC = dC.current;
        (0, cC.useEffect)((() => {
          if (!ZC) return;
          const CC = tN.h.openPet(LC.current);
          return lC.current = CC, () => {
            CC.close(), lC.current = null
          }
        }), [ZC]), (0, cC.useEffect)((() => {
          ZC && eC && lC.current.show(vi(eC))
        }), [ZC, eC]), (0, ic.f)(ZC), (0, cC.useEffect)((() => {
          const CC = () => {
            var CC;
            const FC = (0, Vc.y)(),
              zC = null === (CC = dC.current) || void 0 === CC ? void 0 : CC.mobSettings.petInfo.lastFedAt,
              IC = yi.c.getMobHungerLevel(zC, FC);
            if (IC !== hC.current && (hC.current = IC, XC()), BC.current) {
              const CC = yi.c.getNextStateAt(zC, FC);
              let IC = Math.floor((CC - FC) / 1e3),
                wC = "";
              if (IC > 3600) {
                wC += Math.floor(IC / 60 / 60).toString().padStart(2, "0"), wC += ":", IC %= 3600
              }
              const cC = IC % 60;
              wC += Math.floor(IC / 60).toString().padStart(2, "0"), wC += ":", wC += cC.toString().padStart(2, "0"), BC.current.textContent = wC
            }
          };
          CC();
          const FC = setInterval(CC, 250);
          return () => {
            clearInterval(FC)
          }
        }), [eC, XC]), (0, GC.d)("showPetUi", (CC => {
          let {
            mobType: FC,
            mobSettings: zC
          } = CC;
          dC.current = {
            mobType: FC,
            mobSettings: zC
          }, ZC || EC()
        }));
        const sC = null === (FC = dC.current) || void 0 === FC ? void 0 : FC.mobSettings.health,
          jC = null === (zC = dC.current) || void 0 === zC ? void 0 : zC.mobSettings.maxHealth,
          KC = yi.c.getFriendshipLevelInfo(null !== (IC = null === (wC = dC.current) || void 0 === wC ? void 0 : wC.mobSettings.petInfo.friendshipPoints) && void 0 !== IC ? IC : 0);
        return (0, pC.jsx)(Cc.e, {
          className: "PetUIOuter",
          close: QC,
          escDoesExit: !0,
          show: ZC,
          togglePointerLock: xC,
          forcePointerUnlock: ZC,
          globallyUniqueKey: "PetUI",
          children: (0, pC.jsx)("div", {
            className: "PetUI",
            children: (0, pC.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, pC.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, pC.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (gC = null === (kC = dC.current) || void 0 === kC ? void 0 : kC.mobSettings.name) && void 0 !== gC ? gC : "Your Pet"
                }), (0, pC.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: LC
                })]
              }), (0, pC.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, JF.C)(null === (vC = dC.current) || void 0 === vC ? void 0 : vC.mobSettings.petInfo.friendshipPoints) && (0, pC.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, pC.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: DC("mobAiPlugin:friendshipTitle")
                  }), (0, pC.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: yi.c.getIconsFromFriendshipPoints(null !== (nC = dC.current.mobSettings.petInfo.friendshipPoints) && void 0 !== nC ? nC : 0).map(((CC, FC) => (0, pC.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: CC,
                        amount: 1
                      })
                    }, FC)))
                  }), (0, pC.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, pC.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, pC.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${KC.totalPointsForNextLevel>0?Math.max(KC.pointsIntoCurrentLevel/KC.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, pC.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: yi.c.getFriendshipBarText(KC)
                      })]
                    })
                  })]
                }), (0, pC.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, pC.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: DC("mobAiPlugin:hungerTitle")
                  }), (0, pC.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: yi.c.hungerLevelIcons[hC.current].map(((CC, FC) => (0, pC.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: CC,
                        amount: 1
                      })
                    }, FC)))
                  }), (0, pC.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [DC(yi.c.hungerLevelTranslations[hC.current].translationKey), hC.current !== yi.c.MobHungerLevel.Starving && !(0, JF.C)(null === (MC = dC.current) || void 0 === MC ? void 0 : MC.mobSettings.petInfo.lastFedAt) && (0, pC.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [DC("mobAiPlugin:nextFeedIn", {
                        state: DC(yi.c.hungerLevelTranslations[hC.current + 1].translationKey)
                      }), ":", " ", (0, pC.jsx)("span", {
                        ref: BC
                      })]
                    })]
                  })]
                }), (0, pC.jsx)(eG.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pC.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: DC("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, pC.jsxs)("div", {
                    className: yC()("PetUIQuickStatsItem", {
                      Disabled: (0, JF.C)(sC) || (0, JF.C)(jC)
                    }),
                    children: [(0, pC.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, pC.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, JF.C)(sC) || (0, JF.C)(jC) ? "" : (0, pC.jsxs)(pC.Fragment, {
                        children: [Math.ceil(sC), (0, pC.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(jC)]
                        })]
                      })
                    })]
                  })
                }), (0, pC.jsx)(eG.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pC.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: DC("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, pC.jsxs)("div", {
                    className: yC()("PetUIQuickStatsItem", {
                      Disabled: (0, JF.C)(null === (NC = dC.current) || void 0 === NC ? void 0 : NC.mobSettings.attackDamage) || dC.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, pC.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, pC.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (iC = dC.current) || void 0 === iC ? void 0 : iC.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, pC.jsx)(eG.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pC.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: DC("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, pC.jsxs)("div", {
                    className: yC()("PetUIQuickStatsItem", {
                      Disabled: (0, JF.C)(null === (tC = dC.current) || void 0 === tC ? void 0 : tC.mobSettings.secondaryAttackDamage) || dC.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, pC.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, pC.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (JC = dC.current) || void 0 === JC ? void 0 : JC.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, pC.jsx)(eG.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pC.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: DC("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, pC.jsxs)("div", {
                    className: yC()("PetUIQuickStatsItem", {
                      Disabled: (0, JF.C)(null === (fC = dC.current) || void 0 === fC ? void 0 : fC.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, pC.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, pC.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (UC = null === (SC = dC.current) || void 0 === SC || null === (PC = SC.mobSettings.baseRunningSpeed) || void 0 === PC ? void 0 : PC.toFixed(2)) && void 0 !== UC ? UC : ""
                    })]
                  })
                }), (0, pC.jsx)(eG.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pC.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: DC("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, pC.jsxs)("div", {
                    className: yC()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (WC = dC.current) || void 0 === WC ? void 0 : WC.mobSettings.metaInfo)
                    }),
                    children: [(0, pC.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pC.jsx)(qC.b, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, pC.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (VC = dC.current) || void 0 === VC ? void 0 : VC.mobSettings.metaInfo) ? (0, pC.jsx)(TC.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, JF.C)(null === (HC = dC.current) || void 0 === HC ? void 0 : HC.mobSettings.tameInfo) && (0, pC.jsxs)(pC.Fragment, {
                  children: [(0, pC.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, pC.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pC.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pC.jsx)(Ni, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: yi.c.feedTextColours[yi.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pC.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, pC.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: dC.current.mobSettings.petInfo.superlikedFoodKnown ? (0, pC.jsx)(Mi, {
                            food: dC.current.mobSettings.petInfo.superlikedFood
                          }) : (0, pC.jsx)(Ni, {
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
                    }), (0, pC.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pC.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pC.jsx)(Ni, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: yi.c.feedTextColours[yi.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pC.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (RC = dC.current.mobSettings.tameInfo.likedFoods) || void 0 === RC ? void 0 : RC.filter((CC => !dC.current.mobSettings.petInfo.superlikedFoodKnown || CC !== dC.current.mobSettings.petInfo.superlikedFood)).map((CC => (0, pC.jsx)(Mi, {
                          food: CC
                        }, CC)))
                      })]
                    }), (0, pC.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pC.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pC.jsx)(Ni, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: yi.c.feedTextColours[yi.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pC.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (OC = dC.current.mobSettings.tameInfo.neutralFoods) || void 0 === OC ? void 0 : OC.map((CC => (0, pC.jsx)(Mi, {
                          food: CC
                        }, CC)))
                      })]
                    }), (0, pC.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pC.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pC.jsx)(Ni, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: yi.c.feedTextColours[yi.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pC.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (bC = dC.current.mobSettings.tameInfo.dislikedFoods) || void 0 === bC ? void 0 : bC.map((CC => (0, pC.jsx)(Mi, {
                          food: CC
                        }, CC)))
                      })]
                    })]
                  }), dC.current.mobSettings.tameInfo.levelUpBonuses && (0, pC.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: yi.c.MAX_LEVEL + 1
                    }).map(((CC, FC) => {
                      const zC = FC;
                      if (0 === zC) return null;
                      const IC = dC.current.mobSettings.tameInfo.levelUpBonuses[zC],
                        wC = yi.c.getBonusDisplayInfo(uC, dC.current.mobSettings, dC.current.mobType, IC);
                      return (0, pC.jsxs)("div", {
                        className: yC()("PetUIFeedDropContainer", {
                          Selected: zC === yi.c.getFriendshipLevelInfo(dC.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, pC.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: zC
                          }).map(((CC, FC) => (0, pC.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, pC.jsx)(qC.b, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${zC}-${FC}`)))
                        }), (0, pC.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: wC && (0, pC.jsx)(Ni, {
                            icon: wC.icon,
                            displayName: wC.displayName,
                            description: wC.description
                          })
                        })]
                      }, zC)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Mi = (0, cC.memo)((function(CC) {
        let {
          food: FC,
          includeDescription: zC = !1
        } = CC;
        const IC = Gi(),
          wC = IC.getDefaultItemStat(FC, "displayName"),
          cC = IC.getDefaultItemStat(FC, "description");
        return (0, pC.jsx)(Ni, {
          icon: FC,
          displayName: wC,
          description: zC ? cC : null
        })
      })),
      Ni = (0, cC.memo)((function(CC) {
        let {
          icon: FC,
          displayName: zC,
          description: IC,
          tintColor: wC,
          className: cC = "PetUIFoodItem"
        } = CC;
        return (0, pC.jsx)(eG.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, pC.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, pC.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, pC.jsx)(vC.d, {
                text: zC
              })
            }), IC && (0, pC.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, pC.jsx)(vC.d, {
                text: IC
              })
            })]
          }),
          children: (0, pC.jsx)("div", {
            className: cC,
            children: (0, pC.jsx)(qC.b, {
              itemName: FC,
              amount: 1,
              tintColor: wC
            })
          })
        })
      }));
    var ii = zC(43229);

    function ti(CC) {
      return "inventory" === CC
    }

    function Ji(CC) {
      return () => {
        iF.f.toggleDialog(CC)
      }
    }

    function fi() {
      iF.f.closeDialog()
    }
    const Ui = {
        cantCrouchIfNotFullscreen: Ji("cantCrouchIfNotFullscreen"),
        makeReport: Ji("makeReport"),
        makeDiscordReport: Ji("makeDiscordReport"),
        editBook: Ji("editBook"),
        editNameTag: Ji("editNameTag"),
        inventory: () => {
          if (!NC.gameBridge.latest("localPlayerAlive")) return void NC.gameBridge.send("closeChest", null);
          const CC = iF.f.topDialog();
          "inventory" === (null === CC || void 0 === CC ? void 0 : CC.menu) && null === CC.opt || iF.f.toggleDialog("inventory")
        },
        writeOnBoard: Ji("writeOnBoard"),
        codeEditor: Ji("codeEditor"),
        customLobbyBlockEditor: Ji("customLobbyBlockEditor"),
        ironChestPasskeyInput: Ji("ironChestPasskeyInput"),
        petUi: Ji("petUi")
      },
      Si = (0, cC.memo)((function() {
        var CC, FC;
        const zC = (0, iF.o)(),
          IC = null !== (CC = null === zC || void 0 === zC ? void 0 : zC.menu) && void 0 !== CC ? CC : null,
          wC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.opt) && void 0 !== FC ? FC : null,
          gC = (0, rC.k)("fullInventory"),
          yC = (0, tC.k)();
        return (0, cC.useEffect)((() => yC.whenShown((() => iF.f.registerDialogGate((CC => !XF(!NC.gameBridge.latest("localPlayerAlive"), CC)))))), [yC]), (0, GC.d)("appManagerUpdated|menuStack", (CC => {
          const FC = (0, tF.D)(CC);
          null !== FC && (0, aI.v)(aI.e, {
            keepsMovement: ti(FC.menu)
          })
        })), (0, cC.useEffect)((() => {
          null === IC && (0, aI.t)(aI.e)
        }), [IC]), (0, rC.e)("localPlayerAliveSet", (CC => {
          CC || BF()
        })), (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)(Kw.g, {
            show: "clientGame" === IC
          }), (0, pC.jsx)(XN, {
            show: "cantCrouchIfNotFullscreen" === IC,
            onOpen: Ui.cantCrouchIfNotFullscreen,
            onClose: fi
          }), (0, pC.jsx)(rN, {
            show: "makeReport" === IC,
            onOpen: Ui.makeReport,
            onClose: fi
          }), (0, pC.jsx)(Ii, {
            show: "makeDiscordReport" === IC,
            onOpen: Ui.makeDiscordReport,
            onClose: fi
          }), (0, pC.jsx)(gp, {
            show: "editBook" === IC,
            onOpen: Ui.editBook,
            onClose: fi
          }), (0, pC.jsx)(Cp, {
            show: "editNameTag" === IC,
            onOpen: Ui.editNameTag,
            onClose: fi
          }), gC && (0, pC.jsx)(TN, {
            show: "inventory" === IC,
            onOpen: Ui.inventory,
            onClose: fi,
            variation: "inventory" === IC ? wC : null
          }), (0, pC.jsx)(Vv, {
            show: "inviteLink" === IC,
            onClose: fi,
            option: "inviteLink" === IC ? wC : null
          }), (0, pC.jsx)(dG, {
            show: "retentionFeatures" === IC,
            onClose: fi
          }), (0, pC.jsx)(ov, {
            show: "writeOnBoard" === IC,
            onOpen: Ui.writeOnBoard,
            onClose: fi
          }), (0, pC.jsx)(ii.CodeEditor, {
            show: "codeEditor" === IC,
            onOpen: Ui.codeEditor,
            onClose: fi,
            isLobbyCode: !1
          }), (0, pC.jsx)(ci, {
            show: "customLobbyBlockEditor" === IC,
            onOpen: Ui.customLobbyBlockEditor,
            onClose: fi
          }), (0, pC.jsx)(Op, {
            show: "ironChestPasskeyInput" === IC,
            onOpen: Ui.ironChestPasskeyInput,
            onClose: fi
          }), (0, pC.jsx)(ni, {
            togglePointerLock: !0,
            show: "petUi" === IC,
            onOpen: Ui.petUi,
            onClose: fi
          })]
        })
      }));
    var Pi = zC(7384),
      Wi = zC(6903),
      Vi = zC(6519);

    function ai(CC) {
      return FC => {
        const zC = FC.toString();
        CC.data !== zC && (CC.data = zC)
      }
    }
    var Hi = zC(6564);

    function Ri(CC, FC) {
      (0, cC.useLayoutEffect)((() => {
        let FC, zC;
        const IC = requestAnimationFrame((() => {
          zC = setTimeout((() => {
            zC = void 0;
            const IC = CC();
            FC = "function" === typeof IC ? IC : void 0
          }), 0)
        }));
        return () => {
          var CC;
          cancelAnimationFrame(IC), clearTimeout(zC), null === (CC = FC) || void 0 === CC || CC()
        }
      }), FC)
    }

    function Oi(CC, FC) {
      const zC = Math.max(1, Math.round(CC));
      return {
        width: Math.max(1, Math.round(zC * FC)),
        height: zC,
        fontSizePx: zC
      }
    }

    function bi(CC, FC) {
      if ("undefined" === typeof ResizeObserver) return () => {};
      const zC = new ResizeObserver((CC => {
          var zC, IC;
          const wC = CC[CC.length - 1],
            cC = null === (zC = wC.devicePixelContentBoxSize) || void 0 === zC || null === (IC = zC[0]) || void 0 === IC ? void 0 : IC.blockSize,
            gC = null !== cC && void 0 !== cC ? cC : wC.contentRect.height * (window.devicePixelRatio || 1);
          gC > 0 && FC(gC)
        })),
        IC = () => {
          try {
            zC.observe(CC, {
              box: "device-pixel-content-box"
            })
          } catch {
            zC.observe(CC)
          }
        };
      IC();
      let wC = null;
      const cC = () => {
          gC(), zC.unobserve(CC), IC()
        },
        gC = () => {
          var CC, FC;
          null === (CC = wC) || void 0 === CC || CC.removeEventListener("change", cC), wC = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (FC = wC) || void 0 === FC || FC.addEventListener("change", cC)
        };
      return gC(), () => {
        var CC;
        zC.disconnect(), null === (CC = wC) || void 0 === CC || CC.removeEventListener("change", cC)
      }
    }
    const xi = [5, 5, 5],
      Zi = [5, 4, 5],
      Ei = [7, 4, 4, 4],
      Qi = [6, 3.5, 3.5, 3.5];

    function Di(CC) {
      return CC.reduce(((CC, FC) => CC + FC), 0)
    }

    function ui(CC, FC, zC, IC, wC) {
      const cC = CC.getContext("2d");
      if (!cC) return null;
      const gC = FC.color,
        yC = FC.fontWeight,
        kC = FC.fontFamily;
      let GC = Oi(parseFloat(FC.fontSize) * (window.devicePixelRatio || 1), zC);
      const vC = () => {
        CC.width = GC.width, CC.height = GC.height, cC.fillStyle = gC, cC.textAlign = "center", cC.textBaseline = "middle", cC.font = `${yC} ${GC.fontSizePx}px ${kC}`, IC && (cC.strokeStyle = "black", cC.lineWidth = GC.fontSizePx / 6, cC.lineJoin = "round")
      };
      vC();
      const pC = bi(CC, (CC => {
        const FC = Oi(CC, zC);
        FC.width === GC.width && FC.height === GC.height && FC.fontSizePx === GC.fontSizePx || (GC = FC, vC(), wC())
      }));
      return {
        ctx: cC,
        reset: vC,
        fontSizePx: () => GC.fontSizePx,
        stop: pC
      }
    }

    function qi(CC) {
      var FC;
      null === (FC = CC.current) || void 0 === FC || FC.call(CC), CC.current = null
    }

    function di(CC, FC) {
      const zC = NC.gameBridge.lookup("xW", null);
      return null !== zC && (zC.horizontal > CC || zC.vertical > FC)
    }
    const Ti = (0, cC.memo)((function(CC) {
      let {
        show: FC,
        asText: zC,
        outlined: IC = !1
      } = CC;
      const wC = (0, cC.useRef)(null),
        gC = (0, cC.useRef)(null),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null),
        GC = (0, cC.useRef)(null);
      (0, cC.useEffect)((() => () => {
        qi(GC)
      }), []);
      const vC = (0, tC.k)();
      return (0, cC.useEffect)((() => vC.whenShown((() => {
        let CC = 0,
          FC = 0,
          zC = performance.now(),
          IC = 0,
          wC = !1;
        const cC = Wi.c.onRelease((() => {
            wC = !0
          })),
          gC = (0, Yy.pb)((() => {
            var cC, gC, GC;
            if (Wi.c.isHeld()) return;
            const vC = performance.now();
            if (wC) return wC = !1, CC = 0, zC = vC, void tC();
            if (CC++, FC++, vC - zC < 1e3) return;
            const pC = Math.round(CC / (vC - zC) * 1e3);
            if (yC.current = pC, null === (cC = kC.current) || void 0 === cC || cC.call(kC, pC), CC = 0, zC = vC, pC >= 55) return void(IC = 0);
            if (IC += 1, IC < 15) return;
            const nC = null !== (gC = VC.k.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== gC ? gC : 0,
              [iC, JC] = kc.d.get("minChunkAddDist");
            if (di(iC, JC) && (null !== (GC = VC.k.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== GC ? GC : 0) + 432e5 < Date.now() && nC < 3) {
              VC.k.setItem("lastDecreaseLoadDistPromptTime", Date.now());
              kw.NotificationProvider.showPromptPopup({
                title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
                confirmText: "general:yes",
                cancelText: "general:no",
                unlockPointerKey: "chunkLoadDistanceLagPopup"
              }).getResult().then((CC => {
                "notificationTornDown" !== CC && (CC ? (NC.gameBridge.send("setChunkAddDistance", {
                  horizontal: iC,
                  vertical: JC
                }), VC.k.setItem("chunkHorizAddDist", iC), VC.k.setItem("chunkVertAddDist", JC), MC.k.sp("updatedChunkLoadDist"), VC.k.setItem("decreaseLoadDistPromptDeniedCount", 0)) : VC.k.setItem("decreaseLoadDistPromptDeniedCount", nC + 1))
              }))
            }
          }));
        let GC = performance.now();
        FC = 0;
        let vC = !document.hidden,
          pC = !1;

        function nC() {
          const CC = performance.now() - GC,
            zC = 1e3 * FC / CC;
          !vC || pC || wC || Wi.c.isHeld() || Vi.e.setFps(zC, GC), FC = 0, GC = performance.now()
        }
        let iC = setInterval(nC, Hi.c);

        function tC() {
          FC = 0, GC = performance.now(), clearInterval(iC), iC = setInterval(nC, Hi.c)
        }

        function JC() {
          const CC = vC;
          vC = !document.hidden, !CC && vC && tC()
        }
        document.addEventListener("visibilitychange", JC);
        const fC = (0, MC.o)(yc.H, (CC => {
          const FC = pC;
          pC = (0, yc.N)(CC), FC && !pC && tC()
        }));
        return () => {
          gC(), cC(), document.removeEventListener("visibilitychange", JC), fC(), clearInterval(iC)
        }
      }))), [vC]), Ri((() => {
        if (zC) {
          qi(GC);
          const CC = document.createTextNode("");
          gC.current.appendChild(CC);
          const FC = ai(CC);
          return kC.current = FC, null !== yC.current && FC(yC.current), () => {
            CC.remove(), kC.current = null
          }
        }
        if (!FC || kC.current) return;
        const CC = wC.current,
          cC = window.getComputedStyle(CC.parentElement),
          vC = ui(CC, cC, 3, IC, (() => {
            var CC;
            null !== yC.current && (null === (CC = kC.current) || void 0 === CC || CC.call(kC, yC.current))
          }));
        if (!vC) return;
        qi(GC), GC.current = vC.stop;
        const {
          ctx: pC,
          reset: nC
        } = vC, MC = (0, Wz.isWebKit)(), NC = FC => {
          MC ? nC() : pC.clearRect(0, 0, CC.width, CC.height), IC && pC.strokeText(FC.toString(), CC.width / 2, CC.height / 2), pC.fillText(FC.toString(), CC.width / 2, CC.height / 2)
        };
        MC || CC.addEventListener("contextrestored", (() => {
          nC(), null !== yC.current && NC(yC.current)
        })), kC.current = NC, null !== yC.current && NC(yC.current)
      }), [FC, zC, IC]), (0, pC.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: FC ? "flex" : "none"
        },
        children: [(0, pC.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), zC && (0, pC.jsx)("span", {
          className: "FpsText",
          ref: gC
        }), !zC && (0, pC.jsx)("canvas", {
          className: "FpsCanvas",
          ref: wC,
          width: 48,
          height: 16
        })]
      })
    }));

    function Bi(CC) {
      return Math.sign(CC) * Math.round(100 * Math.abs(CC))
    }

    function Xi(CC) {
      let {
        getCoordinates: FC,
        showChunkCoords: zC,
        columns: IC,
        outlined: wC
      } = CC;
      const gC = (0, cC.useRef)(null);
      return Ri((() => {
        const CC = gC.current,
          cC = window.getComputedStyle(CC.parentElement);
        let yC = !0,
          kC = null;
        const GC = ui(CC, cC, Di(IC), wC, (() => {
          var CC;
          yC = !0, null === (CC = kC) || void 0 === CC || CC()
        }));
        if (!GC) return;
        const {
          ctx: vC,
          reset: pC
        } = GC;
        let nC = 0,
          MC = 0,
          iC = 0,
          tC = 0,
          JC = 0,
          fC = 0;
        const UC = () => {
          yC = !0
        };
        document.fonts.load(vC.font).then(UC, UC);
        const SC = () => {
          pC(), UC()
        };
        CC.addEventListener("contextrestored", SC);
        const PC = (0, Wz.isWebKit)();
        let WC = performance.now();
        const VC = () => {
          var cC, gC, kC, SC, VC, aC;
          const HC = performance.now();
          PC && HC - WC >= 1e3 && (WC = HC, pC(), UC());
          const [RC, OC, bC] = FC(), xC = Bi(RC), ZC = Bi(OC), EC = Bi(bC);
          let QC = null;
          if (zC) {
            const CC = NC.gameBridge.lookup("localPos", null);
            QC = (0, JF.N)(CC[0], CC[1], CC[2])
          }
          const DC = null !== (cC = null === (gC = QC) || void 0 === gC ? void 0 : gC[0]) && void 0 !== cC ? cC : 0,
            uC = null !== (kC = null === (SC = QC) || void 0 === SC ? void 0 : SC[1]) && void 0 !== kC ? kC : 0,
            qC = null !== (VC = null === (aC = QC) || void 0 === aC ? void 0 : aC[2]) && void 0 !== VC ? VC : 0;
          if (!yC && xC === nC && ZC === MC && EC === iC && DC === tC && uC === JC && qC === fC) return;
          yC = !1, nC = xC, MC = ZC, iC = EC, tC = DC, JC = uC, fC = qC;
          const dC = [(xC / 100).toFixed(2), (ZC / 100).toFixed(2), (EC / 100).toFixed(2)];
          QC && dC.unshift(`${DC} ${uC} ${qC}`), vC.clearRect(0, 0, CC.width, CC.height);
          const hC = CC.height / 2;
          let TC = 0;
          const BC = GC.fontSizePx();
          for (let CC = 0; CC < dC.length; CC++) {
            const FC = BC * IC[CC];
            wC && vC.strokeText(dC[CC], TC + FC / 2, hC, FC), vC.fillText(dC[CC], TC + FC / 2, hC, FC), TC += FC
          }
        };
        kC = VC;
        const aC = (0, Yy.sb)(VC);
        return () => {
          aC(), GC.stop(), CC.removeEventListener("contextrestored", SC)
        }
      }), [FC, zC, IC, wC]), (0, pC.jsx)("div", {
        className: "CoordinateUI",
        children: (0, pC.jsx)("canvas", {
          ref: gC,
          className: "CoordinateCanvas",
          width: 16 * Di(IC),
          height: 16
        })
      })
    }
    const mi = (0, cC.memo)((function(CC) {
        let {
          outlined: FC = !1
        } = CC;
        const zC = (0, cC.useCallback)((() => {
          const CC = NC.gameBridge.lookup("localPos", null);
          return [CC[0], CC[1], CC[2]]
        }), []);
        return (0, pC.jsx)(Xi, {
          getCoordinates: zC,
          showChunkCoords: !1,
          columns: FC ? Zi : xi,
          outlined: FC
        })
      })),
      Li = (0, cC.memo)((function(CC) {
        let {
          outlined: FC = !1
        } = CC;
        const zC = (0, cC.useCallback)((() => {
          const CC = NC.gameBridge.lookup("localPos", null),
            FC = Rp.j.yn;
          let zC = CC[0] % FC,
            IC = CC[1] % FC,
            wC = CC[2] % FC;
          return zC < 0 && (zC += FC), IC < 0 && (IC += FC), wC < 0 && (wC += FC), [zC, IC, wC]
        }), []);
        return (0, pC.jsx)(Xi, {
          getCoordinates: zC,
          showChunkCoords: !0,
          columns: FC ? Qi : Ei,
          outlined: FC
        })
      }));
    var li = zC(3043),
      ei = zC(2e3);
    const si = (0, cC.memo)((function() {
      const CC = (0, WC.f)("maxAuraLevel");
      return 0 === CC ? null : (0, pC.jsx)(ji, {
        maxLevel: CC
      })
    }));

    function ji(CC) {
      let {
        maxLevel: FC
      } = CC;
      const zC = (0, WC.f)("auraPerLevel"),
        IC = (0, cC.useRef)(zC);
      IC.current = zC;
      const [wC, gC] = (0, cC.useState)((() => {
        var CC;
        return null !== (CC = NC.gameBridge.latest("aura")) && void 0 !== CC ? CC : void 0
      })), [yC, kC] = (0, cC.useState)((() => Qp(wC, zC, FC))), [GC, vC] = (0, cC.useReducer)((CC => CC + 1), 0), nC = (0, cC.useRef)(null), MC = (0, cC.useRef)([]), iC = (0, cC.useRef)({
        width: 0,
        level: 0
      }), tC = (0, cC.useRef)(null), JC = (0, cC.useRef)(null), fC = (0, cC.useRef)(!1);

      function UC() {
        clearTimeout(JC.current), clearTimeout(tC.current), JC.current = null, tC.current = null, MC.current = [], iC.current = {
          width: 0,
          level: 0
        }, fC.current = !0, gC(void 0), kC(0)
      }

      function SC(CC) {
        JC.current && clearTimeout(JC.current), JC.current = setTimeout((() => {
          const zC = fC.current ? void 0 : wC;
          fC.current = !1;
          const cC = IC.current,
            yC = Ep(CC, cC);
          if (null === yC) return JC.current = null, void gC(CC);
          const kC = Math.floor(zC / cC),
            GC = Qp(CC, cC, FC);
          CC > zC && pp.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), yC > kC ? (yC % 5 === 0 && pp.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), vC(), MC.current.push({
            width: 100,
            level: kC
          })) : yC < kC && MC.current.push({
            width: 0,
            level: kC
          }), CC === zC && yC === kC || MC.current.push({
            width: GC,
            level: yC
          }), gC(CC), VC()
        }), 50)
      }(0, cC.useEffect)((() => () => {
        aC(), clearTimeout(JC.current), JC.current = null
      }), []), (0, rC.e)("aura", (CC => {
        null !== CC ? SC(CC) : UC()
      }));
      const PC = (0, cC.useRef)(SC);

      function VC() {
        if (null !== tC.current) return;
        if (0 === MC.current.length) return;
        const {
          width: CC,
          level: FC
        } = MC.current.shift();
        let zC;
        if (FC !== iC.current.level && FC > iC.current.level !== CC > iC.current.width) {
          const IC = FC > iC.current.level;
          zC = IC ? CC : 100 - CC, nC.current.style.transition = "none", nC.current.style.width = IC ? "0%" : "100%", nC.current.offsetWidth
        } else zC = Math.abs(CC - iC.current.width);
        const IC = 100 * zC / 20;
        nC.current.style.transition = `width ${IC}ms linear`, kC(CC), iC.current = {
          width: CC,
          level: FC
        }, MC.current.length > 0 && (tC.current = setTimeout((() => {
          tC.current = null, VC()
        }), IC))
      }

      function aC() {
        clearTimeout(tC.current), tC.current = null, MC.current = []
      }
      PC.current = SC, (0, cC.useEffect)((() => (0, lg.o)((() => {
        UC();
        const CC = NC.gameBridge.latest("aura");
        null !== CC && PC.current(CC)
      }))), []);
      const HC = Ep(wC, zC),
        RC = null !== HC;
      return (0, cC.useLayoutEffect)((() => {
        if (aC(), !RC) return;
        const CC = Qp(wC, zC, FC);
        iC.current = {
          width: CC,
          level: HC
        }, kC(CC)
      }), [RC]), (0, ZC.o)(), RC ? (0, pC.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, pC.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, pC.jsx)(ei.e, {
            showSignal: GC,
            particleElement: (0, pC.jsx)("img", {
              src: (0, Xv.e)("glint"),
              alt: ""
            })
          }), (0, pC.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Xv.e)("glint"),
            alt: "aura"
          }), (0, pC.jsx)("div", {
            className: "AuraBarLabelText",
            children: HC
          })]
        }), (0, pC.jsx)(zc.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, pC.jsx)("div", {
            ref: nC,
            className: "AuraBarBackground",
            style: {
              width: `${yC}%`
            }
          })
        })]
      }) : null
    }
    var Ki = zC(6272);

    function Yi(CC) {
      CC.timed && (CC.endedAnimation = CC.timed.animation, CC.timed = null)
    }
    const ri = (0, cC.memo)((function() {
      const CC = (0, cC.useRef)(null),
        FC = (0, cC.useRef)(null),
        zC = (0, cC.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, GC.d)("middleScreenBarInitiate", (CC => {
        var IC;
        let {
          duration: wC,
          lz: cC,
          horizBarRemOffset: gC
        } = CC;
        const yC = zC.current;
        Yi(yC);
        const kC = FC.current;
        if (!(wC >= 0) || !kC) return;
        null === (IC = yC.endedAnimation) || void 0 === IC || IC.cancel(), yC.endedAnimation = null;
        const GC = kC.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: wC,
          fill: "forwards"
        });
        yC.timed = {
          lz: cC,
          horizBarRemOffset: gC,
          animation: GC
        }
      })), (0, GC.d)("middleScreenBarRemove", (() => {
        Yi(zC.current)
      })), (0, cC.useEffect)((() => {
        const IC = zC.current;
        let wC = Number.NaN,
          cC = Number.NaN,
          gC = Number.NaN;
        return (0, Yy.ob)((() => {
          var zC, yC, kC, GC;
          const vC = CC.current,
            pC = FC.current;
          if (!vC || !pC) return;
          null !== (zC = IC.timed) && void 0 !== zC && zC.lz && "finished" === IC.timed.animation.playState && Yi(IC), null === (yC = IC.endedAnimation) || void 0 === yC || yC.cancel(), IC.endedAnimation = null;
          let nC = IC.timed ? 1 : 0;
          if (!IC.timed) {
            const CC = NC.gameBridge.lookup("momentumFrac", null);
            nC = CC > 0 ? 1 : 0, CC !== gC && (gC = CC, pC.style.transform = `scaleX(${CC})`)
          }
          const MC = null !== (kC = null === (GC = IC.timed) || void 0 === GC ? void 0 : GC.horizBarRemOffset) && void 0 !== kC ? kC : 0;
          MC === wC && nC === cC || (wC = MC, cC = nC, vC.style.transform = `translateX(calc(-50% + ${MC}rem)) scaleX(${nC})`)
        }))
      }), []), (0, pC.jsx)("div", {
        className: "MiddleScreenBar",
        ref: CC,
        children: (0, pC.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: FC
        })
      })
    }));
    var Ai = zC(8155),
      oi = zC(6477);

    function Ct() {
      const {
        t: CC
      } = (0, aC.D)(), FC = (0, GC.g)("serverUpdating", null), zC = (0, oi.e)(250, null !== FC);
      return null === FC || zC - FC > 3e4 ? null : (0, pC.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, pC.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: CC("updateWaiting:updatingIn", {
            countdown: (0, Ai.k)(FC - zC)
          })
        }), (0, pC.jsx)("div", {
          children: CC("updateWaiting:bringYouBack")
        })]
      })
    }
    var Ft = zC(43374),
      zt = zC(2736),
      It = zC(2719);
    const wt = [{
        translationKey: "general:interact"
      }],
      ct = (0, cC.memo)((function() {
        var CC;
        const FC = (0, WC.f)("crosshairText"),
          {
            interactPrompt: zC,
            blockText: IC,
            neededTool: wC
          } = (0, rC.k)("crosshairTarget"),
          {
            isTouchScreen: gC
          } = (0, PC.q)(["isTouchScreen"]),
          yC = (0, CF.C)(),
          kC = (0, zt.c)("alt-fire");
        (0, cC.useEffect)((() => {
          NC.gameBridge.send("setCrosshairInteractPrompt", !gC || yC ? "key" : "touch")
        }), [gC, yC]);
        const [nC, MC] = (0, cC.useReducer)((CC => CC + 1), 0);
        (0, GC.d)("customBindingsChanged", MC);
        const iC = null !== zC && (yC && null !== kC || !gC && null !== (0, Tv.p)("alt-fire"));
        let tC = null;
        null !== IC ? tC = IC : null !== FC && "" !== FC ? tC = FC : null !== wC && (tC = [{
          icon: wC,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const JC = (0, cC.useRef)(null),
          fC = JSON.stringify(iC ? null !== (CC = zC.label) && void 0 !== CC ? CC : wt : tC);
        var UC;
        return (0, qw.g)(iC || !!tC, JC, fC), iC ? (0, pC.jsxs)("div", {
          ref: JC,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, pC.jsx)(It.b, {
            noaAction: "alt-fire"
          }), (0, pC.jsx)(vC.d, {
            text: null !== (UC = zC.label) && void 0 !== UC ? UC : wt
          })]
        }) : tC ? (0, pC.jsx)("div", {
          ref: JC,
          className: "CrosshairText SmallTextBold",
          children: (0, pC.jsx)(vC.d, {
            text: tC
          })
        }) : null
      }));
    var gt = zC(6279);
    const yt = (0, cC.memo)((function() {
      var CC;
      const {
        interactPrompt: FC
      } = (0, rC.k)("crosshairTarget"), {
        menuStack: zC
      } = (0, PC.q)(["menuStack"]), IC = (0, GC.g)("aimingOverlay", "none"), wC = (0, LF.o)(), cC = (0, gt.d)();
      return null === FC || zC.length > 0 || "sniper" === IC || wC || cC ? null : (0, pC.jsx)(kt, {
        label: null !== (CC = FC.label) && void 0 !== CC ? CC : wt
      })
    }));

    function kt(CC) {
      let {
        label: FC
      } = CC;
      const zC = (0, jI.s)(yI.d.Interact, !1);
      return (0, cC.useEffect)((() => (MC.k.sp(SF.t), () => {
        MC.k.sp(SF.t)
      })), []), (0, pC.jsx)("div", {
        ref: zC,
        className: "TouchInteractHit",
        children: (0, pC.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, pC.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, pC.jsx)(TC.d, {
              name: "hand-back-point-up"
            })
          }), (0, pC.jsx)(vC.d, {
            text: FC
          })]
        })
      })
    }
    var Gt = zC(39889),
      vt = zC(2477),
      pt = zC(39900),
      nt = zC(1985);
    const Mt = "ScreenshotMode";
    let Nt = [];
    const it = new Set;

    function tt(CC) {
      Nt = CC;
      for (const FC of it) FC(CC)
    }

    function Jt() {
      const [CC, FC] = (0, cC.useState)(Nt);
      return (0, cC.useEffect)((() => (it.add(FC), FC(Nt), () => {
        it.delete(FC)
      })), []), CC
    }
    const ft = (0, cC.memo)((function() {
      const {
        screenshotMode: CC,
        isTouchScreen: FC,
        menuStack: zC
      } = (0, PC.q)(["screenshotMode", "isTouchScreen", "menuStack"]), IC = zC.length > 0, wC = (0, rC.k)("localPlayerAlive");
      return (0, cC.useEffect)((() => {
        !CC || !IC && FC && wC || (0, Gt.f)()
      }), [CC, IC, FC, wC]), (0, cC.useEffect)((() => Gt.f), []), (0, cC.useEffect)((() => {
        if (CC) return document.documentElement.classList.add(Mt), (0, kI.g)(cI.z.ScreenshotMode, cI.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(Mt), (0, kI.g)(cI.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [CC]), CC ? (0, NN.createPortal)((0, pC.jsx)(Ut, {}), (0, nt.h)()) : null
    }));

    function Ut() {
      const {
        t: CC
      } = (0, aC.D)(), [FC, zC] = (0, cC.useState)(!1), [IC, wC] = (0, cC.useState)(0), [gC, yC] = (0, cC.useState)(null), kC = Jt(), GC = (0, cC.useRef)(), vC = (0, cC.useRef)(!1);
      (0, cC.useEffect)((() => () => {
        clearTimeout(GC.current)
      }), []);
      const nC = CC => {
          clearTimeout(GC.current), yC(CC), CC && (GC.current = setTimeout((() => {
            yC(null)
          }), 2e3))
        },
        MC = (FC, zC) => {
          switch (FC) {
            case "saved":
              nC(CC("screenshotMode:saved"));
              break;
            case "denied":
              nC(CC("screenshotMode:denied"));
              break;
            case "needsTap":
              Nt.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), nC(CC("screenshotMode:saveWaitingFirst"))) : tt([...Nt, zC])
          }
        },
        NC = FC => {
          console.error("Screenshot mode: the photo wasn't saved", FC), nC(CC(FC instanceof Gt.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        },
        iC = async () => {
          if (!FC) {
            zC(!0), nC(null);
            try {
              const CC = await (0, Gt.i)();
              wC((CC => CC + 1)), MC(await (0, pt.d)(CC), CC)
            } catch (CC) {
              NC(CC)
            } finally {
              zC(!1)
            }
          }
        };
      return (0, pC.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, pC.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, pC.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), IC > 0 && (0, pC.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, IC), (0, pC.jsx)(zc.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": CC("screenshotMode:back"),
          onClick: Gt.f,
          children: (0, pC.jsx)(TC.d, {
            name: "arrow-left"
          })
        }), (0, pC.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": CC("screenshotMode:takePhoto"),
          "aria-busy": FC,
          onClick: () => {
            iC()
          },
          children: (0, pC.jsx)(TC.d, {
            name: "camera-alt"
          })
        }), null !== gC ? (0, pC.jsx)(zc.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: gC
        }) : kC.length > 0 && (0, pC.jsxs)(zc.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (vC.current) return;
            vC.current = !0;
            const [CC] = Nt;
            tt(Nt.slice(1));
            const FC = FC => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", FC), (0, vt.e)(CC, CC.name), MC("saved", CC)
            };
            (0, pt.e)(CC).then((zC => {
              "needsTap" === zC ? FC(zC) : MC(zC, CC)
            }), FC).catch(NC).finally((() => {
              vC.current = !1
            }))
          },
          children: [(0, pC.jsx)(TC.d, {
            name: "image"
          }), CC("screenshotMode:savePhoto"), kC.length > 1 && ` (${kC.length})`]
        })]
      })
    }
    var St = zC(8679),
      Pt = zC(8761);
    const Wt = (0, cC.forwardRef)((function(CC, FC) {
        let {
          text: zC,
          className: IC,
          children: wC
        } = CC;
        return zC.hasText ? (0, pC.jsx)("div", {
          ref: FC,
          className: yC()("HudTextPanel", IC, {
            NoBackground: !zC.showBackground
          }),
          children: null !== wC && void 0 !== wC ? wC : (0, pC.jsx)(vC.d, {
            text: zC.content
          })
        }) : null
      })),
      Vt = (0, cC.memo)((function() {
        const CC = (0, WC.o)("middleTextTop"),
          [FC, zC] = (0, cC.useState)(null),
          IC = (0, hc.bb)(FC);
        return CC.hasText ? (0, pC.jsx)("div", {
          className: yC()("MiddleTextTopContainer", {
            MiddleTextTopBelow: IC
          }),
          children: (0, pC.jsx)(Wt, {
            ref: zC,
            className: "MiddleTextTop",
            text: CC
          })
        }) : null
      }));
    var Ht = zC(162),
      Rt = zC(7911);
    const Ot = (0, cC.memo)((function() {
      const {
        t: CC
      } = (0, aC.D)(), [FC, zC] = (0, cC.useState)(!1), IC = (0, cC.useRef)(!1), wC = bt((0, rC.k)("connectedGame"));
      if (!wC || FC) return null;
      const gC = Rt.c[wC];
      return (0, pC.jsx)(eG.g, {
        tooltipInner: (0, pC.jsx)("div", {
          children: CC(gC.reportButtonTooltip)
        }),
        children: (0, pC.jsx)("div", {
          children: (0, pC.jsx)(wc.Z, {
            onClick: () => {
              IC.current || (IC.current = !0, (0, Rt.e)(gC).then((CC => {
                null !== CC && void 0 !== CC && CC.selectedPolicyId && (NC.gameBridge.send("reportLobbyOrGame", {
                  target: wC,
                  policy: CC.selectedPolicyId,
                  details: CC.Hy
                }), zC(!0))
              })).finally((() => {
                IC.current = !1
              })))
            }
          })
        })
      })
    }));

    function bt(CC) {
      let {
        gameNameWithVariation: FC,
        lobbyName: zC
      } = CC;
      return (0, Ht.k)(FC) ? "customGame" : (0, kv.w)(zC) ? "lobby" : null
    }
    var xt = zC(40111);
    const Zt = (0, cC.memo)((function(CC) {
      let {
        logoFace: FC
      } = CC;
      const {
        t: zC
      } = (0, aC.D)(), {
        userContext: IC,
        isUserContextUpdating: wC
      } = (0, Sc.d)(), {
        lobbyName: gC,
        shownLobbyName: yC
      } = (0, rC.k)("connectedGame"), kC = (0, xt.c)(), [GC, vC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        wC || lk.d.getFavouriteLobbies(IC).then((CC => {
          console.log("Got favourite lobbies", CC), vC(CC)
        }))
      }), [wC, IC]), (0, pC.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, pC.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: CC => {
            CC.stopPropagation(), CC.preventDefault()
          },
          onClick: () => {
            iF.f.toggleFromKey(tF.B)
          },
          children: [FC && (0, pC.jsx)(QG.b, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, pC.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, pC.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === kC && (0, pC.jsx)(QG.b, {}), kC]
        }), (0, pC.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, pC.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: yC
        }), (0, kv.w)(gC) && (0, pC.jsx)(eG.g, {
          tooltipInner: (0, pC.jsx)("div", {
            children: zC(null !== GC && GC.includes(gC) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, pC.jsx)("div", {
            children: (0, pC.jsx)(wc.G, {
              isLiked: null !== GC && GC.includes(gC),
              onClick: () => {
                try {
                  if (!GC) return;
                  GC.includes(gC) ? (lk.d.unfavouriteLobby(IC, gC).catch((CC => {
                    console.error("Failed to favourite lobby", CC)
                  })), vC(GC.filter((CC => CC !== gC)))) : (lk.d.favouriteLobby(IC, gC).catch((CC => {
                    console.error("Failed to favourite lobby", CC)
                  })), vC([...GC, gC]))
                } catch (CC) {
                  console.error("Failed to like lobby", CC)
                }
              },
              isLoading: null === GC
            })
          })
        }), (0, pC.jsx)(Ot, {})]
      })
    }));
    var Et = zC(5371),
      Qt = zC(5087);

    function Dt(CC) {
      let {
        hudId: FC,
        glyph: zC,
        name: IC,
        noaAction: wC,
        analyticsClick: cC,
        onClick: gC,
        touchPressOn: kC = "pointerup",
        cameraKeeper: GC = !1,
        clickSound: vC,
        children: nC
      } = CC;
      const {
        isTouchScreen: MC
      } = (0, PC.q)(["isTouchScreen"]);
      return (0, pC.jsxs)(wc.bb, {
        className: yC()("LeftMenuButton", null !== FC && SF.r[FC]),
        title: IC,
        analyticsClick: cC,
        showPress: !0,
        touchPressOn: kC,
        cameraKeeper: GC && MC,
        clickSound: vC,
        focusOnClick: !1,
        onClick: gC,
        children: [zC, (0, pC.jsx)("span", {
          className: "VisuallyHidden",
          children: IC
        }), nC && (0, pC.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: nC
        }), null !== wC && !MC && (0, pC.jsx)(It.b, {
          className: "LeftMenuButtonKey",
          noaAction: wC,
          padHidesKey: !0
        })]
      })
    }
    const ut = (0, cC.memo)((function(CC) {
        let {
          showChat: FC
        } = CC;
        const {
          isTouchScreen: zC
        } = (0, PC.q)(["isTouchScreen"]), IC = (0, iF.l)(), wC = (0, lF.b)(), gC = (0, Qt.t)(), {
          t: kC
        } = (0, aC.D)(), GC = (0, uk.t)((0, EI.g)().hudElements, !0).join(), vC = !zC || ((0, tF.p)(IC) || !(0, tF.g)(IC)) && !wC, nC = (0, cC.useRef)(!1);
        if ((0, cC.useLayoutEffect)((() => {
            if (zC && "" !== GC) return MC.k.sp(SF.t), () => {
              MC.k.sp(SF.t)
            }
          }), [zC, GC, vC, FC]), !vC) return null;
        const NC = (0, pC.jsx)(Dt, {
          hudId: "settings",
          glyph: (0, pC.jsx)(QG.b, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: kC("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            iF.f.toggleFromKey(tF.B)
          }
        });
        return (0, pC.jsxs)("div", {
          className: yC()("LeftMenuButtons", {
            WithTitleBar: !zC
          }),
          "data-holds-camera-keeper": zC ? "" : void 0,
          onPointerDownCapture: () => {
            nC.current = (0, lz.b)()
          },
          children: [zC && NC, !zC && (0, pC.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [NC, (0, pC.jsx)(Zt, {
              logoFace: !1
            })]
          }), zC && FC && (0, pC.jsx)(Dt, {
            hudId: "menuChat",
            glyph: (0, pC.jsx)(TC.d, {
              name: "comment-dots"
            }),
            name: kC("general:chat"),
            noaAction: null,
            onClick: () => {
              nC.current || (0, lz.m)()
            }
          }), zC && Wz.featureFlags.useSocialFeatures && (0, pC.jsx)(Dt, {
            hudId: "social",
            glyph: (0, pC.jsx)(TC.d, {
              name: "user-group"
            }),
            name: kC("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              iF.f.openPage(KC.v.SOCIAL)
            },
            children: (0, pC.jsx)(Et.e, {})
          }), (0, pC.jsx)(Dt, {
            hudId: "perspective",
            glyph: (0, pC.jsx)(TC.d, {
              name: "video"
            }),
            name: kC("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: CC => {
              (0, gI.i)(cI.x.Pov, CC.nativeEvent)
            }
          }), (0, pC.jsx)(Dt, {
            hudId: "emotes",
            glyph: (0, pC.jsx)(TC.d, {
              name: Qt.i.icon
            }),
            name: kC("general:emotes"),
            noaAction: Qt.i.noaAction,
            onClick: Qt.i.open
          }), !zC && gC.map((CC => (0, pC.jsx)(Dt, {
            hudId: null,
            glyph: (0, pC.jsx)(TC.d, {
              name: CC.icon
            }),
            name: kC("general:invite"),
            noaAction: CC.noaAction,
            onClick: CC.open
          }, CC.id)))]
        })
      })),
      qt = (0, cC.memo)((function() {
        const CC = (0, WC.c)();
        return (0, pC.jsx)(pC.Fragment, {
          children: CC.map(((CC, FC) => (0, pC.jsx)(Wt, {
            className: "HeaderChip",
            text: CC
          }, FC)))
        })
      }));
    var dt = zC(39909);
    const ht = (0, cC.memo)((function(CC) {
      let {
        position: FC
      } = CC;
      return (0, Az.c)("experimentalNewHud") ? (0, pC.jsx)(Tt, {
        position: FC
      }) : null
    }));

    function Tt(CC) {
      let {
        position: FC
      } = CC;
      const {
        clientEscMenuOptions: zC,
        sessionReplayRecording: IC,
        isTouchScreen: wC
      } = (0, PC.q)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), cC = (0, WC.l)("hideCoordinates"), {
        t: gC
      } = (0, aC.D)();
      return (0, dt.e)(zC, wC) !== FC ? null : (0, pC.jsxs)("div", {
        className: yC()("HudInfo", {
          TopLeft: "topLeft" === FC,
          TopRight: "topRight" === FC,
          BottomLeft: "bottomLeft" === FC,
          Hotbar: "hotbar" === FC,
          Touch: wC
        }),
        children: [(0, pC.jsx)("div", {
          className: yC()("HudInfoSegment", {
            Hidden: !zC.showFPS
          }),
          children: (0, pC.jsx)(Ti, {
            show: zC.showFPS,
            asText: IC,
            outlined: !0
          })
        }), !cC && zC.showCoordinates && (0, pC.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": gC("hudInfo:worldPosition"),
          children: [(0, pC.jsx)(TC.d, {
            name: "globe"
          }), (0, pC.jsx)(mi, {
            outlined: !0
          })]
        }), !cC && zC.showChunkCoordinates && (0, pC.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": gC("hudInfo:chunk"),
          children: [(0, pC.jsx)(TC.d, {
            name: "grid-2"
          }), (0, pC.jsx)(Li, {
            outlined: !0
          })]
        }), (0, pC.jsx)("div", {
          className: "HudInfoChips",
          children: (0, pC.jsx)(qt, {})
        })]
      })
    }
    const Bt = (0, cC.memo)((function(CC) {
      let {
        showChat: FC
      } = CC;
      const {
        isTouchScreen: zC
      } = (0, PC.q)(["isTouchScreen"]), IC = (0, cC.useRef)(null), wC = (0, cC.useRef)(null), gC = (0, cC.useRef)(null);
      return (0, cC.useLayoutEffect)((() => {
        const CC = (0, hc.eb)(IC.current, document.documentElement, hc.l),
          FC = (0, hc.eb)(wC.current, gC.current, "--chat-column-height");
        return () => {
          CC(), FC()
        }
      }), []), (0, pC.jsxs)(pC.Fragment, {
        children: [(0, pC.jsxs)("div", {
          className: hc.u,
          ref: IC,
          "data-holds-camera-keeper": zC ? "" : void 0,
          children: [zC && (0, pC.jsx)(Zt, {
            logoFace: !1
          }), (0, pC.jsx)(ut, {
            showChat: FC
          })]
        }), (0, pC.jsx)("div", {
          className: "TopLeftElements",
          ref: wC,
          "data-holds-camera-keeper": "",
          children: (0, pC.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: FC && (0, pC.jsx)(II, {})
          })
        }), (0, pC.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: gC,
          children: (0, pC.jsx)(ht, {
            position: "topLeft"
          })
        })]
      })
    }));
    var Xt = zC(13870),
      mt = zC(43397),
      Lt = zC(11144),
      lt = zC(43403),
      et = zC(39999),
      st = zC(4830),
      jt = zC(4263),
      Kt = zC(4305),
      Yt = zC.n(Kt);
    const rt = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      At = "EV_boolean",
      ot = "EV_double",
      CJ = "EV_string",
      FJ = "EV_doubleArr",
      zJ = "EV_armour",
      IJ = "EV_other",
      wJ = "EV_cosmetics",
      cJ = "OEV_boolean",
      gJ = "OEV_int",
      yJ = "OEV_double",
      kJ = "OEV_string",
      GJ = "OEV_stringArr",
      vJ = "OEV_meshScaling",
      pJ = "IV_int",
      nJ = "IV_string",
      MJ = "IV_doubleArr",
      NJ = "IV_double",
      iJ = "HV_int",
      tJ = "HV_slots",
      JJ = "EnvV_string",
      fJ = "EnvV_double",
      UJ = "EnvV_doubleArr",
      SJ = "EnvV_boolean",
      PJ = {
        type: CJ,
        name: CJ,
        position: FJ,
        rotation: FJ,
        scale: ot,
        speed: ot,
        jumping: At,
        crouching: At,
        cameraPitch: ot,
        armSwinging: At,
        heldItemName: CJ,
        heldItemEnchantmentTier: CJ,
        pose: CJ,
        followingEId: CJ,
        ridingVehicleEId: CJ,
        leaderboardTop: CJ,
        meshKind: CJ,
        meshOpts: CJ,
        followingOffset: FJ,
        shouldMatchFollowingEntityRotation: At,
        meshOffset: FJ,
        baseRenderHeading: ot,
        armour: zJ,
        mn: IJ,
        playerCustomisations: wJ,
        variation: CJ,
        metaInfo: CJ,
        soundName: CJ,
        volume: ot,
        refDistance: ot,
        maxHearDist: ot,
        rate: ot,
        aiState: CJ,
        meshAttachments: CJ,
        meshParticleSystems: CJ,
        breaking: CJ
      },
      WJ = {
        opacity: yJ,
        zIndex: gJ,
        overlayColour: kJ,
        canSee: cJ,
        meshScaling: vJ,
        nameTagInfo: kJ,
        multilineTextBox: kJ,
        hasPriorityNametag: cJ,
        ranks: GJ,
        nameColour: kJ,
        _isAlive: cJ,
        _invisibleEffect: cJ,
        _invincible: cJ,
        killfeedColour: kJ,
        hideNameSeed: gJ,
        _glowingEffect: cJ,
        lockHeadToBody: cJ
      },
      VJ = {
        itemName: nJ,
        amount: pJ,
        position: MJ,
        size: NJ,
        attributes: nJ
      },
      aJ = {
        skyBox: JJ,
        fogColourOverride: JJ,
        fogChunkDistanceOverride: fJ,
        cameraTint: UJ,
        fogOnSkybox: SJ,
        fogBlockDistanceOverride: fJ
      },
      HJ = {
        type: "array",
        items: "double"
      },
      RJ = {
        type: "array",
        items: "int"
      },
      OJ = {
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
      bJ = {
        type: "map",
        values: HJ
      };

    function xJ(CC, FC) {
      return {
        type: "record",
        name: CC,
        fields: [{
          name: "x",
          type: FC
        }]
      }
    }
    const ZJ = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", xJ(cJ, "boolean"), xJ(gJ, "int"), xJ(yJ, "double"), xJ(kJ, "string"), xJ(GJ, {
              type: "array",
              items: "string"
            }), xJ(vJ, bJ)]
          }]
        }
      },
      EJ = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", xJ(At, "boolean"), xJ(ot, "double"), xJ(CJ, "string"), xJ(FJ, HJ), xJ(zJ, OJ), xJ(IJ, ZJ), xJ(wJ, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      QJ = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", xJ(pJ, "int"), xJ(nJ, "string"), xJ(NJ, "double"), xJ(MJ, HJ)]
          }]
        }
      },
      DJ = {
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
      uJ = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", xJ(iJ, "int"), xJ(tJ, DJ)]
        }]
      },
      qJ = {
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
      dJ = {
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
      hJ = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", xJ(JJ, "string"), xJ(fJ, "double"), xJ(UJ, HJ), xJ(SJ, "boolean")]
          }]
        }
      },
      TJ = [{
        name: "Ln",
        type: "record",
        fields: [{
          name: "pos",
          type: RJ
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
          type: RJ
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
      BJ = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "pF",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "NF",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "iF",
              type: ["null", "string", HJ],
              default: null
            }, {
              name: "tF",
              type: ["null", "double"],
              default: null
            }, {
              name: "JF",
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
          name: "Fw",
          type: "string"
        }, {
          name: "zw",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "Iw",
          type: "double"
        }, {
          name: "ww",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "kI",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: HJ
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Dz",
          type: "string"
        }, {
          name: "vC",
          type: ["null", "double"],
          default: null
        }, {
          name: "pC",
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
          name: "GF",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "vF",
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
      XJ = [{
        name: "position",
        type: HJ
      }, {
        name: "direction",
        type: HJ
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

    function mJ() {
      const CC = [{
        name: "entities",
        type: {
          type: "map",
          values: EJ
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: QJ
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: XJ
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
              items: uJ
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", qJ],
        default: null
      }];
      return CC.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Dz",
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
      }), CC.push({
        name: "uiElements",
        type: dJ
      }, {
        name: "environment",
        type: hJ
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: TJ
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: BJ
        }
      }), CC
    }
    const LJ = {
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
                name: "tn",
                type: "int"
              }, {
                name: "position",
                type: HJ
              }, {
                name: "direction",
                type: HJ
              }, {
                name: "easing",
                type: HJ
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
    let lJ;

    function eJ(CC) {
      if (9 === CC) return lJ ??= (FC = [{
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
            name: "sn",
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
              type: RJ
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
            fields: mJ()
          }
        }
      }, LJ], Yt().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: FC
      }, {
        Fn: Object.create(null)
      })), lJ;
      var FC
    }
    var sJ = zC(43410);
    let jJ, KJ, YJ, rJ;
    const AJ = 12;
    var oJ, Cf;
    const Ff = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 2, 3, 33554432, 67108864, 4, 16, !1, !0, 100, 101, 102, 103, 15, 98, 256, 65537, 30, 10, 5, 11, 9];

    function zf(CC) {
      var FC, zC, IC, wC, cC, gC, yC;
      for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
        var kC = '<u6|0z[7_FvkoO{p+QNE%~$3tDra,)54T:2nL./w}cSqCgfG#BmbZ^AKRsXy=19U8*?>"I&Jde!(@hHli]VjY;WMx`P'.indexOf(FC[yC]);
        if (kC !== -Ff[1])
          if (gC < Ff[0]) gC = kC;
          else {
            yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
            do {
              yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
            } while (cC > Ff[9]);
            gC = -Ff[1]
          }
      }
      return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
    }

    function If(CC) {
      return typeof oJ[CC] === Ff[5] ? oJ[CC] = zf(Cf[CC]) : oJ[CC]
    }

    function wf(CC) {
      return typeof HU !== Ff[5] && HU ? (new HU).decode(new RU(CC)) : typeof OU !== Ff[5] && OU ? OU.from(CC).toString("utf-8") : ZU(CC)
    }

    function gf() {}

    function yf() {
      yf = function() {}
    }
    var kf, Gf;
    yf(oJ = {}, Cf = ["O=jhl@vLs%L2xyGwOpsA/.q7vy|a*tM2|nZ^yd^)aQw|1=nD7u", "FN<::1MQ~OfBXDTt#s,)G.`)+sQ.6Ds2Qu", ')=i[:B}NcQ["3VrL89deBhZZ;E]=yVTL1y^0re^(#ogZAO|4TqtF', "Pko!g.Ni(y:@,dP$(9)0,;(7TsC@r]n.%pp@,", "*};!jI)]?ADQj{8t?4RFV]Y2)y24&B7E[u", 'E[w,*K;)+pZ49.|D@"(!B"[LF%w9b{|q~AiFgh8[~A^,x|k', "fr:au]]b>FA~1t1n.sV^es;s<pL@Zpv%afq!N", "J[bTVZN_WO", "&.l@=^8W<=0lwy:L.!Re3ZrZC9xLaVa)v3NaF9Gng9l=?O=Q89&eL;H}bo", "Yw.7{Kl7BA06l/}42F][GB&ZIA0bu", "B.^vmBPWqyWT!]pa*9g0[IDc6E.ZlrP$>[|", "~*zK3s&t@Qn#DL6.HbP_2yh)_vXnJ{Q%X%BabXY}rQxLu", "V#3:v@6N=^@__|", 'k"F[(I1I{?W=uLrS)*Cv/i__RQR', "c[Yh`@3^>sDQT|Q}s*3e{I=Nc{32E{F", "0qNb8wa^Uo]=w64QP^94~y47VpDtz+(rDT[73@W!tXU{u", "xQ!_pm.7XyCQSONaap()jsQE*=]hZ0", "<ft(II<", 'kJ~!*#[S2og9P]vDwr{ZMjJcbFX0CJ.Ef"G,_L*unoiB0jK2h,:5N', '@"7@ZU~7v%Vm]0<3[B*TEm(7y*eeu', "4!uaYjbuK%C|F+0Q]*=KOm|OIXv5w{8t5u", 'xk$Z02gOy_%K5BJ/Y*wFT"&"_v!e=0', "/%vTbw6t+UftH]qEpFG0", ".|<:ZX5LryT*c0", "13GZ2i7UjFF*u", '^g90N9DG}*bn(&m2."b_~', '&"C7]:|OQN6FC|5t9,qTFIf82=HLGVZa_q}F9dgU_viUxp6qDu', 'k"AZrH;c^O/7<a)n>,GBe]fNbA;!_LkDg%_FDH]O7', "vrz!k!%Xf^M!$]nQJ%4F{", 'B}U@g"cOSQT*w{9SlgJ@VgBcdQsRu', "]b1@!s:)NFhB^+6qI<", 't)kdnHXtm=YmLa?.O"{4j9Oc;X*fSB`n/FU0', 'fsO7&INt+?QIT#)3S"dewe<W|F:~udf}y"pAkW?53%', "vUSb]jyu7", "`Rmb$@6X;8t##p[", "cJ<a`:9ov*57G&s)~UEh8l_NmUh=}Jr,PeM@}UKcE=Uyl/3c,u", "cJ4@;;Qu6p!ixLaQL!BAG(E)Bp", "lg!z`JgsToEaB0zELq{@N9pD9Us~wr^};gW,u=bO*oUe/{e4wb:bulOGf~", "]R`b^(,8g^RnA1`n|!B[92ucC_=Z?Bsn}.(znePZ|", "<=3B5HwEzvq~#aJDK3,)!/1u", "0?(z>]I7@yhDh=wN]4&0]sEu", "0=sT5Z~OKOz[mBu.s{h7ciPZ~A4aFLz4}J*AVg}NO~X", "{JB[NLjOdXd={z)Ln#cA:1=tuAdf<pY20NJF_@<", "q.1Kij@f|=MD6z", '%s;@zLioO9Ntb&TLtA/ZaAPZ[O>UG/"5#|yT,ALNqk)@ZykD7f~Ksb?X:=6Au', "LAFTZU<", "j#)7,yX5ry+l^=DcWD0)TG68&X)%8yx,b<", "=3ahSA$L,~xo2.%}3u", "tJZvI=fX2pZyC|$,{qIv@Kfi}Xu:BdXSQ.9KQZpcL8UDk/Y}R}RF", 'c.&@C"@fa*dD21j21A2TvWb;r%CQs0:SR#+bx/nGJ%"^u', "}QJZAf/LNpr", "UQMen;,ZCQ;=%Gy)j#DTZw,6@*.I=j^ck)K0", '2=K,"9z^poei4m<L14g!+Ja][', 'v"*[s=?X>A[FiJ4SjwKBVjNZl={5`i7E}3jT<l)^=^C', "sAZ7mR85|skv)0e/7q1Ku]2ZPy0btjX,/AF(BY&[?E{*yV[tq2[7_L,isQ", 'V|lBbb<_!y^4DdTSa"xbhIn)dXA&L#Dcqq6', "$bnT,yeb2F0V+pOr7f@4lgy)lNgI${RS", ',"Yrnyffy*1kn{]rP%pFUXbG}*dTkr0Q>9Xb."NZr*sZq/zD60:[Cb,tP{', "{oC!P;Q]|Eq#hdu.", 'f"$0eLEGqRLl&][.|~17', 'n.|h72Wo6E#09.3)*3`AT"i[f~Ii({`,r*Ym}i(bx*3lbp|L', '`w/7G&zDc9z"10p', 'BA?^6^7O"E7lh0K}a=zZ/"foz', ']|h4~j1(Bsp.B+Qr{}Da~s<ts*:#D0I47sAB[mt_vyJikV4Qe".7#U%6', "#|8e}eKc|", "(y;rDy`7EAV>u", "ms0K`jRZEEhN)0", "Lqj_,/L5]F@B{1nQ*#I,f1wE%8n@AXan~b{:?^qnM%pV,a4LlR7[@/b)E=~Vu", "bFA4$/E)c*6An/V2", 'tf"z:in7yR#', 'yrLhryecQ?p.f1Kce|FA"L{ZD9>hu.A}AgdFDswI)yi>LJ?Q<FZ!7WQu', '{UhJ`;37!y[*s0_/YbcA"Kr5!*)*eL5)s3*bq(yO+=A', "$AebJ=Z5n8q4_a!/g2ad]ZwO]=DvF=vDV%|", 'L[v(TJbUkQ"_PBu4^r|', 'U"uT;;%L4?v5+joEJSqh@@<W[', '<}:[H#;Q"A??9IJE', "1eOv.;$tCkUyCaO/Y,!TK.+Z|", "RQu[NZ[&qk", "@Q][GUhOS{?Tu", '4|6aSR;33%=Rkr?5]#_agbbO2pv"}0N}?S!TLRL8.E', "fow,UfgUxX.|D0Y$y%4@Yj96", "Lp,!tsMsYs0GE{4Lmskh8YnEuF{5K{5t@Qhm0#TN(Q}ibp{", 'os^7C&GcHR<(xn!D!gA,L":EZA,9a/I4afBaCbecj=u(2D`+5"lAB(`77', '",/40^FE9kubR|[DR3/Z~jK7|', "^s{F[m.G3OEIQzzN83m_", "%U$7;mqu", "h,A3hS:x", ")`rN$45x", "{(dCN", ";x@5S$mA", "hw37Z@JA", "aa(Ul", "r|cRIM<?", "i3U(M+zn39`QT,LLhA.1UU@~z0;V^xX", "f7WFzA`rrU<", "C10=fx^s", "EwL,~,|s", "C1s,T){s", "p*?R#IQu", "7I]FN<Cu", "qRiY6", "{`)s", ".`]FE0=u", "gR7:", "v`;K[W%u", "bztiG8JX", 'l3"a', "I(dbH}lA", ">K_p", "(3O|[=KA", "Pl/TV+h["]), yf(aU = function() {
      var CC, FC, zC, IC = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      yf(CC = void 0, FC = []);
      try {
        yf(CC = Object, FC[Ff[11]]("".__proto__.constructor.name))
      } catch (RU) {}
      CC: for (zC = Ff[0]; zC < IC[Ff[4]]; zC++) try {
        var wC;
        for (CC = IC[zC](), wC = Ff[0]; wC < FC[Ff[4]]; wC++)
          if (typeof CC[FC[wC]] === Ff[5]) continue CC;
        return CC
      } catch (RU) {}
      return CC || this
    }() || {}, HU = aU.TextDecoder, RU = aU.Uint8Array, OU = aU.jp, bU = aU.String || String, xU = aU.Array || Array, ZU = function() {
      var CC, FC, zC = new xU(128);
      return yf(CC = bU[Ff[8]] || bU.fromCharCode, FC = []),
        function(IC) {
          var wC, cC, gC, yC;
          for (yf(cC = void 0, gC = IC[Ff[4]], FC[Ff[4]] = Ff[0]), yC = Ff[0]; yC < gC;) yf(cC = IC[yC++], cC <= 127 ? wC = cC : cC <= 223 ? wC = (31 & cC) << Ff[7] | IC[yC++] & Ff[6] : cC <= 239 ? wC = (cC & Ff[29]) << Ff[10] | (IC[yC++] & Ff[6]) << Ff[7] | IC[yC++] & Ff[6] : bU[Ff[8]] ? wC = (cC & Ff[9]) << 18 | (IC[yC++] & Ff[6]) << Ff[10] | (IC[yC++] & Ff[6]) << Ff[7] | IC[yC++] & Ff[6] : (wC = Ff[6], yC += Ff[18]), FC[Ff[11]](zC[wC] || (zC[wC] = CC(wC))));
          return FC.join("")
        }
    }()), (() => {
      function CC(CC) {
        var FC, zC, IC, wC, cC, gC, yC;
        for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
          var kC = '#8xv$"!W9T]@sly(}g:/Hkuj[aNw>eO{3d;AnQJ_+|~UZLR6ibXz&`G0ch*M57IV?.oB,4CPD)E=FSK2p%trmq^Yf1<'.indexOf(FC[yC]);
          if (kC !== -Ff[1])
            if (gC < Ff[0]) gC = kC;
            else {
              yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
              do {
                yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
              } while (cC > Ff[9]);
              gC = -Ff[1]
            }
        }
        return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
      }

      function FC(FC) {
        return typeof oJ[FC] === Ff[5] ? oJ[FC] = CC(Cf[FC]) : oJ[FC]
      }
      If(85) in gf && function() {
        const CC = require("big-integer");
        class FC {
          static randomPrime(FC) {
            const zC = CC.one.shiftLeft(FC - Ff[1]),
              IC = CC.one.shiftLeft(FC).prev();
            for (; Ff[24];) {
              let FC = CC.randBetween(zC, IC);
              if (FC.isProbablePrime(Ff[31])) return FC
            }
          }
          static generate(FC) {
            const zC = CC(Ff[32]);
            let IC, wC, cC;
            do {
              yf(IC = this.randomPrime(FC / Ff[17]), wC = this.randomPrime(FC / Ff[17]), cC = CC.lcm(IC.prev(), wC.prev()))
            } while (CC.gcd(zC, cC).notEquals(Ff[1]) || IC.minus(wC).abs().shiftRight(FC / Ff[17] - Ff[25]).isZero());
            return {
              e: zC,
              n: IC.multiply(wC),
              d: zC.modInv(cC)
            }
          }
          static encrypt(FC, zC, IC) {
            return CC(FC).modPow(IC, zC)
          }
          static decrypt(FC, zC, IC) {
            return CC(FC).modPow(zC, IC)
          }
          static encode(FC) {
            const zC = FC.split("").map((CC => CC.charCodeAt())).join("");
            return CC(zC)
          }
          static decode(CC) {
            const FC = CC.toString();
            let zC = "";
            for (let IC = Ff[0]; IC < FC.length; IC += Ff[17]) {
              let CC = Number(FC.substr(IC, Ff[17]));
              CC <= Ff[33] ? (zC += String.fromCharCode(Number(FC.substr(IC, Ff[18]))), IC++) : zC += String.fromCharCode(CC)
            }
            return zC
          }
        }
        module.exports = FC
      }();
      const zC = Ff[22],
        IC = FC(86) + FC(87) + FC(Ff[14]),
        wC = [Ff[0], Ff[1], Ff[17], Ff[18]].map((CC => {
          let FC = Ff[0];
          for (let zC = Ff[18]; zC >= Ff[0]; zC--) {
            function wC(CC) {
              var FC, zC, IC, wC, cC, gC, yC;
              for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
                var kC = 'X}AWKUzyp|"sB^:a?fnQN)OwHDm`%l>8e/P{jtrZJ!<_+x#@M[L637hcIoi]&~$*=TuS(4kGv5F2,b0d1qCRYE.g9V;'.indexOf(FC[yC]);
                if (kC !== -Ff[1])
                  if (gC < Ff[0]) gC = kC;
                  else {
                    yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                    do {
                      yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                    } while (cC > Ff[9]);
                    gC = -Ff[1]
                  }
              }
              return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
            }

            function cC(CC) {
              return typeof oJ[CC] === Ff[5] ? oJ[CC] = wC(Cf[CC]) : oJ[CC]
            }

            function gC() {
              function CC(CC) {
                return CC[Ff[1]] * Ff[20] + (CC[Ff[0]] < Ff[0] ? Ff[19] | CC[Ff[0]] : CC[Ff[0]])
              }

              function FC(CC) {
                switch (((CC & Ff[19]) !== Ff[0]) * Ff[1] + (CC < Ff[0]) * Ff[17]) {
                  case Ff[0]:
                    return [CC % Ff[19], Math.trunc(CC / Ff[20])];
                  case Ff[1]:
                    return [CC % Ff[19] - Ff[19], Math.trunc(CC / Ff[20]) + Ff[1]];
                  case Ff[17]:
                    return [((CC + Ff[19]) % Ff[19] + Ff[19]) % Ff[19], Math.round(CC / Ff[20])];
                  case Ff[18]:
                    return [CC % Ff[19], Math.trunc(CC / Ff[20])]
                }
              }
              let zC = CC([Ff[17], Ff[21]]),
                IC = CC([Ff[1], Ff[17]]),
                wC = zC + IC,
                cC = wC - IC,
                gC = cC * Ff[17],
                yC = gC / Ff[17];
              yf(console.log(FC(wC)), console.log(FC(cC)), console.log(FC(gC)), console.log(FC(yC)))
            }
            cC(89) + "8" in gf && gC(), FC = FC << Ff[2] | IC[cC(90) + cC(Ff[12])](CC * Ff[21] + zC)
          }
          return FC >>> Ff[0]
        })),
        cC = (CC, FC) => CC << FC | CC >>> 32 - FC,
        gC = (CC, FC, zC, IC, wC) => {
          yf(CC[FC] += CC[zC], CC[wC] = cC(CC[wC] ^ CC[FC], Ff[22]), CC[IC] += CC[wC], CC[zC] = cC(CC[zC] ^ CC[IC], Ff[10]), CC[FC] += CC[zC], CC[wC] = cC(CC[wC] ^ CC[FC], Ff[2]), CC[IC] += CC[wC], CC[zC] = cC(CC[zC] ^ CC[IC], Ff[9]))
        };
      rJ = (CC, FC, IC, cC) => {
        function yC(CC) {
          var FC, zC, IC, wC, cC, gC, yC;
          for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
            var kC = 'a?u|:hfEYjsTtDp`LS.U;)Cv5,%$#6{@F+9ZV7=bOz1^nGQ2&dH(qrR<ywxk*>3"Bcg]/eJI4o0XNK[MAW!i8}mP~_l'.indexOf(FC[yC]);
            if (kC !== -Ff[1])
              if (gC < Ff[0]) gC = kC;
              else {
                yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                do {
                  yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                } while (cC > Ff[9]);
                gC = -Ff[1]
              }
          }
          return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
        }

        function kC(CC) {
          return typeof oJ[CC] === Ff[5] ? oJ[CC] = yC(Cf[CC]) : oJ[CC]
        }
        kC(92) in gf && (module.exports = async (CC = () => {
          function CC(CC) {
            var FC, zC, IC, wC, cC, gC, yC, kC = ':<}f,ion?1YHXDwt.9r;kqNI4yPC6>hM8EZ{jTKL%B^3/[a(=x&VQvgs#A5c_R`OS0]JbW$+u!Gz*lUdem@7pF~"|2)';
            for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
              var GC = kC.indexOf(FC[yC]);
              if (GC !== -Ff[1])
                if (gC < Ff[0]) gC = GC;
                else {
                  yf(gC += GC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                  do {
                    yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                  } while (cC > Ff[9]);
                  gC = -Ff[1]
                }
            }
            return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
          }

          function FC(FC) {
            return typeof oJ[FC] === Ff[5] ? oJ[FC] = CC(Cf[FC]) : oJ[FC]
          }
          throw new Error(FC(93))
        }) => {
          const FC = new Set(process.argv.slice(Ff[17]));
          if (!FC.has(kC(94))) {
            if (FC.size !== Ff[1]) return Ff[23];
            if (!FC.has("-v")) return Ff[23]
          }
          return await (async (FC, zC) => {
            function IC(CC) {
              var FC, zC, IC, wC, cC, gC, yC, kC = 'NDswL]Hmp%=0{rh;P6t+|I1Bn.ae8Fg@MOKv}c^`jZS4!A59uf:Y23&(/[Wz~iXb_$7#x)>d?lyo*,CJ<"qETGkRUQV';
              for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
                var GC = kC.indexOf(FC[yC]);
                if (GC !== -Ff[1])
                  if (gC < Ff[0]) gC = GC;
                  else {
                    yf(gC += GC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                    do {
                      yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                    } while (cC > Ff[9]);
                    gC = -Ff[1]
                  }
              }
              return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
            }

            function wC(CC) {
              return typeof oJ[CC] === Ff[5] ? oJ[CC] = IC(Cf[CC]) : oJ[CC]
            }
            return zC === await CC() ? wC(97) + "l)" : ""
          })(), Ff[24]
        });
        const GC = new DataView(FC[kC(Ff[30])], FC[kC(99) + kC(Ff[25])], AJ),
          vC = new Uint32Array(zC);
        yf(vC[kC(Ff[26])](wC), vC[kC(Ff[26])](CC, Ff[21]), vC[Ff[15]] = GC[kC(Ff[27]) + kC(Ff[28])](Ff[0], Ff[24]), vC[Ff[16]] = GC[kC(Ff[27]) + kC(Ff[28])](Ff[21], Ff[24]), vC[Ff[29]] = GC[kC(Ff[27]) + kC(Ff[28])](Ff[2], Ff[24]));
        const pC = new Uint32Array(zC),
          nC = new Uint8Array(pC[kC(Ff[30])]);
        for (let MC = Ff[0], NC = IC; MC < cC[kC(104)]; MC += zC * Ff[21], NC++) {
          function iC(CC) {
            var FC, zC, IC, wC, cC, gC, yC;
            for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
              var kC = ')XABjkTbSpaP;Y93Q@w<O"q({HK`#Flu7eVLn4W&~tZ,c^y>M0:iI8sx61%}!JCr_$Nv?*G5hDzR+|[]f=E/2dUmog.'.indexOf(FC[yC]);
              if (kC !== -Ff[1])
                if (gC < Ff[0]) gC = kC;
                else {
                  yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                  do {
                    yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                  } while (cC > Ff[9]);
                  gC = -Ff[1]
                }
            }
            return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
          }

          function tC(CC) {
            return typeof oJ[CC] === Ff[5] ? oJ[CC] = iC(Cf[CC]) : oJ[CC]
          }

          function JC() {
            const CC = require("big-integer");
            module.exports = class {
              static randomPrime(FC) {
                const zC = CC.one.shiftLeft(FC - Ff[1]),
                  IC = CC.one.shiftLeft(FC).prev();
                for (; Ff[24];) {
                  let FC = CC.randBetween(zC, IC);
                  if (FC.isProbablePrime(Ff[31])) return FC
                }
              }
              static generate(FC) {
                const zC = CC(Ff[32]);
                let IC, wC, cC;
                do {
                  yf(IC = this.randomPrime(FC / Ff[17]), wC = this.randomPrime(FC / Ff[17]), cC = CC.lcm(IC.prev(), wC.prev()))
                } while (CC.gcd(zC, cC).notEquals(Ff[1]) || IC.minus(wC).abs().shiftRight(FC / Ff[17] - Ff[25]).isZero());
                return {
                  e: zC,
                  n: IC.multiply(wC),
                  d: zC.modInv(cC)
                }
              }
              static encrypt(FC, zC, IC) {
                return CC(FC).modPow(IC, zC)
              }
              static decrypt(FC, zC, IC) {
                return CC(FC).modPow(zC, IC)
              }
              static encode(FC) {
                const zC = FC.split("").map((CC => CC.charCodeAt())).join("");
                return CC(zC)
              }
              static decode(CC) {
                const FC = CC.toString();
                let zC = "";
                for (let IC = Ff[0]; IC < FC.length; IC += Ff[17]) {
                  let CC = Number(FC.substr(IC, Ff[17]));
                  CC <= Ff[33] ? (zC += String.fromCharCode(Number(FC.substr(IC, Ff[18]))), IC++) : zC += String.fromCharCode(CC)
                }
                return zC
              }
            }
          }
          tC(105) + "0" in gf && JC(), yf(vC[Ff[10]] = NC, pC[tC(106)](vC));
          for (let UC = Ff[0]; UC < Ff[34]; UC++) {
            function SC() {
              const CC = require("big-integer");
              module.exports = class {
                static randomPrime(FC) {
                  const zC = CC.one.shiftLeft(FC - Ff[1]),
                    IC = CC.one.shiftLeft(FC).prev();
                  for (; Ff[24];) {
                    let FC = CC.randBetween(zC, IC);
                    if (FC.isProbablePrime(Ff[31])) return FC
                  }
                }
                static generate(FC) {
                  const zC = CC(Ff[32]);
                  let IC, wC, cC;
                  do {
                    yf(IC = this.randomPrime(FC / Ff[17]), wC = this.randomPrime(FC / Ff[17]), cC = CC.lcm(IC.prev(), wC.prev()))
                  } while (CC.gcd(zC, cC).notEquals(Ff[1]) || IC.minus(wC).abs().shiftRight(FC / Ff[17] - Ff[25]).isZero());
                  return {
                    e: zC,
                    n: IC.multiply(wC),
                    d: zC.modInv(cC)
                  }
                }
                static encrypt(FC, zC, IC) {
                  return CC(FC).modPow(IC, zC)
                }
                static decrypt(FC, zC, IC) {
                  return CC(FC).modPow(zC, IC)
                }
                static encode(FC) {
                  const zC = FC.split("").map((CC => CC.charCodeAt())).join("");
                  return CC(zC)
                }
                static decode(CC) {
                  const FC = CC.toString();
                  let zC = "";
                  for (let IC = Ff[0]; IC < FC.length; IC += Ff[17]) {
                    let CC = Number(FC.substr(IC, Ff[17]));
                    CC <= Ff[33] ? (zC += String.fromCharCode(Number(FC.substr(IC, Ff[18]))), IC++) : zC += String.fromCharCode(CC)
                  }
                  return zC
                }
              }
            }
            tC(107) in gf && SC(), yf(gC(pC, Ff[0], Ff[21], Ff[2], Ff[10]), gC(pC, Ff[1], Ff[35], Ff[37], Ff[15]), gC(pC, Ff[17], Ff[7], Ff[34], Ff[16]), gC(pC, Ff[18], Ff[9], Ff[36], Ff[29]), gC(pC, Ff[0], Ff[35], Ff[34], Ff[29]), gC(pC, Ff[1], Ff[7], Ff[36], Ff[10]), gC(pC, Ff[17], Ff[9], Ff[2], Ff[15]), gC(pC, Ff[18], Ff[21], Ff[37], Ff[16]))
          }
          for (let PC = Ff[0]; PC < zC; PC++) pC[PC] += vC[PC];
          const fC = Math[tC(108)](zC * Ff[21], cC[tC(109)] - MC);
          for (let WC = Ff[0]; WC < fC; WC++) {
            function VC(CC) {
              var FC, zC, IC, wC, cC, gC, yC;
              for (yf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Ff[0], cC = Ff[0], gC = -Ff[1]), yC = Ff[0]; yC < zC; yC++) {
                var kC = '2[u]3}x=7${,18|/z(<FMqfJZ@%a&5Tj~+prHUE4^vw6o?#s!O_>ILdSDQy;Yn.CRl9)Bi"NcgkebA0hX*VtP`WGmK:'.indexOf(FC[yC]);
                if (kC !== -Ff[1])
                  if (gC < Ff[0]) gC = kC;
                  else {
                    yf(gC += kC * Ff[12], wC |= gC << cC, cC += (gC & Ff[13]) > Ff[14] ? Ff[15] : Ff[16]);
                    do {
                      yf(IC.push(wC & Ff[3]), wC >>= Ff[2], cC -= Ff[2])
                    } while (cC > Ff[9]);
                    gC = -Ff[1]
                  }
              }
              return gC > -Ff[1] && IC.push((wC | gC << cC) & Ff[3]), wf(IC)
            }

            function aC(CC) {
              return typeof oJ[CC] === Ff[5] ? oJ[CC] = VC(Cf[CC]) : oJ[CC]
            }

            function HC() {
              var CC, FC, zC;
              yf(CC = function(IC, wC, cC, gC) {
                var yC;
                for (yC = gC; yC < cC; yC++) {
                  var kC;
                  if (wC.length !== yC) return;
                  for (kC = Ff[0]; kC < cC; kC++) zC(wC, [yC, kC]) && (yf(wC.push([yC, kC]), CC(IC, wC, cC, yC + Ff[1])), wC.length === cC && IC.push(FC(wC)), wC.pop())
                }
              }, FC = function(CC) {
                var FC, zC, IC = [];
                for (FC = CC.length, zC = Ff[0]; zC < FC; zC++) {
                  var wC;
                  for (IC[zC] = "", wC = Ff[0]; wC < FC; wC++) IC[zC] += CC[zC][Ff[1]] === wC ? "Q" : "."
                }
                return IC
              }, zC = function(CC, FC) {
                var zC, IC = CC.length;
                for (zC = Ff[0]; zC < IC; zC++) {
                  if (CC[zC][Ff[0]] === FC[Ff[0]] || CC[zC][Ff[1]] === FC[Ff[1]]) return Ff[23];
                  if (Math.abs((CC[zC][Ff[0]] - FC[Ff[0]]) / (CC[zC][Ff[1]] - FC[Ff[1]])) === Ff[1]) return Ff[23]
                }
                return Ff[24]
              }, console.log((function(FC) {
                var zC = [];
                return (FC === Ff[1] || FC >= Ff[21]) && CC(zC, [], FC, Ff[0]), zC
              })))
            }
            aC(110) in gf && HC(), cC[MC + WC] ^= nC[WC]
          }
        }
      }
    })();
    const vf = [2, 0, 1, 82, "c", 41, 204, 52, 186, 6, "d", 8, 255, "length", 139, "a", 94, "undefined", void 0, "g", 225, 3, 63, "fromCodePoint", 7, 12, "push", 198, "f", 209, 9, 91, 175, 8191, 88, 13, 14, 142, 73, 36, 119, 5, 165, 4, "b", 138, 213, "e", 118, 1023, 24, 39, 65536, 10, 55296, 56320, 180, "h", 28, 105, 51, 150, 128, 31, 15, 18, 240, 21, "i", 144, 145, 207, 25, 69, 147, 148, 192, 239, 167, 172, 224, 97, 159, !1, 127, 42, 16, 116, 512, 141, 133, 44, 38, 248, 235, 56319, 57343, 237, 65535, 244, 32, 19, 64, 191, null, 221, 124, 27, 33554432, 67108864, 11, 103, 111, 151, 85, 77, 218, 168, 179, 129, 130, 56, 184, 216];

    function pf(...CC) {
      return CC[vf[13]] = vf[2], typeof HU !== vf[17] && HU ? (new HU).decode(new RU(CC[vf[1]])) : typeof OU !== vf[17] && OU ? OU.from(CC[vf[1]]).toString("utf-8") : ZU(CC[vf[1]])
    }

    function nf(...CC) {
      function FC(...CC) {
        for (Nf(CC[vf[13]] = vf[2], CC[vf[2]] = '.;|8w*&4^e?_FRqE`s<L>O"S}jm%,JZ+9Q@Gv[)KBXPU({lAi#ct72TzIn5gDHCpMk0=N/~u!yb]Wx3rd1ha:V6Yf$o', CC[vf[0]] = "" + (CC[vf[1]] || ""), CC[vf[21]] = CC[vf[0]].length, CC[vf[10]] = [], CC[vf[32]] = vf[1], CC[vf[9]] = vf[1], CC[vf[24]] = -vf[2]), CC[vf[29]] = vf[1]; CC[vf[29]] < CC[vf[21]]; CC[vf[29]]++)
          if (CC[vf[30]] = CC[vf[2]].indexOf(CC[vf[0]][CC[vf[29]]]), CC[vf[30]] !== -vf[2])
            if (CC[vf[24]] < vf[1]) CC[vf[24]] = CC[vf[30]];
            else {
              Nf(CC[vf[24]] += CC[vf[30]] * vf[31], CC[vf[32]] |= CC[vf[24]] << CC[vf[9]], CC[vf[9]] += (CC[vf[24]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
              do {
                Nf(CC[vf[10]].push(CC[vf[32]] & vf[12]), CC[vf[32]] >>= vf[11], CC[vf[9]] -= vf[11])
              } while (CC[vf[9]] > vf[24]);
              CC[vf[24]] = -vf[2]
            } return CC[vf[24]] > -vf[2] && CC[vf[10]].push((CC[vf[32]] | CC[vf[24]] << CC[vf[9]]) & vf[12]), pf(CC[vf[10]])
      }
      if (CC[vf[13]] = vf[21], CC[vf[1]] === function(CC) {
          return typeof kf[CC] === vf[17] ? kf[CC] = FC(Gf[CC]) : kf[CC]
        }(109)) return CC[vf[2]] + CC[vf[0]]
    }

    function Mf() {}

    function Nf() {
      Nf = function() {}
    }
    Nf(kf = {}, Gf = ["/4`8Q)MyD", "fLa<J)k`38^oL+6RpaHi#U=Y_+qpSu", 'O4P}|]Q6"8Y)$wbeEnOSGIkF|w[x,DRe@UL}^(de_b`l;M]r}dXO01rc$,e){', "<U8TAKM!($]Yz}#Y8{", "]2FD&TZJV+Il6", "_u/$60^A|$FO^ynywx#*k}cvVd/`Ne@s/zcRUCFq!_5b;%+", "IU$p4gVmLdV|*&~?]t6CWS|cw~a2n+SMk`~8!@Ecnb1}bqixc6", "bUu;;S4yu", "T2ZR_:=v#", "Im4*3E%vCYSeX?:p]z{c=EFF*q##iH~Z}$z%h&m=HqfgQ&jay9GH", "&ngrsLc^;O7G{tH?1Q+Rs`Zh;1rtS[Myd[j,}].y@_~$tX/zO{", ")$%$~(7iD8sK*+%RH8a:pnJOy|oWvn6R;nP#[(P!wOxFJ?niG{", "3Q:%QCNkadX>h=q", "oK4R/THzn+TSPpuZQaC!", "hbW,#O@0(Yf", "mEQS[I=G.$Yvtu3RZ[u;&(gyjbQ,[=.Rjay%NXm0!", "{9:OCS2Qf>oWbMayb+a%KtGvuJf>IM?v8Ktp9GXqLd8gFa#9+`x<#b{", "w8]Df:_=", "ewCL>)Mk4W:+OtVrBLk8xX~v7d&;!pH?_xTOinme0>mF=(za", ";R4!eC00nnktIqoYaK#*H*L:(`^<>=qB`tT,>@%@}gJ)xwUeX{", 'J8g#V.]T&8BrJ&WyM8M<p"T=', "0Lk%N`|@&8GGzZpQtuXD", "=wo<5T[6", "1$3~chE#e`Y_%u[d5iPTFb{_ldiS`(<QL8i*)eY~OJ.U6", "0a.:vS#0`d|1d[#MP+GR}BXkj1e", "]nmRHw(k$+Oy6", "Xl)!)ENiH8S~b}<cT4&:m", 'ug"RcLRkoJu:B+Kxa0M8Fbt0)89', "8Q>;ZloQs`[d>&(AqY}p)UGm>+_>leGv):Pr>X!ML|+PqZ=Z!mhrAh{", "&:h#zFGc~_Bb;e9BALKOQI=~fOi)X?cxE4vFSt9))q<TO%$B1Av#ZF|#+WFy6", 'smz%8&ug9x"<E};pEdKIF(=Yin6FG+xp[8TifBZ!ywt', '&nAFT_d|Zq*Rdp/sB$*Sw_ec<3RS?+<x9mGrDe<Yzbrt6srQUU}py"+eo85q6', "Wg{#jZOitYsxGMhBJE{.mIs=bg!KcavUDY5!=@@0#", "027r#el)S~#=UDeYTR;Rme4ht3wrHuNzO8Xi{%Xy:w7i*?}Be:m;M", "$A68MlF6;1%;~uj?/::;xS%cHJY:+(evB#cRrhc=GJ=%>n$", "RmH,.8(qd8st%u+AUKPT&(qhV>Qbqs4ar8XOG)*ktW", "bd:O9:tYDq{.y+>Biw|:0Z,0X`cR8fhpXnz<~Pfh!", "I8Wr{Bx6/2v2.s+A=`_i1_5_4Ov*snQifr$:d", '+A4,*]Pkbnb1y&,?%8|#4Fih4naU`sPp#EF;1wk"Sb*n{ppQkdN:q', 'RmU<5"2QjO03qtocgx188ZAe>xE0?}KRO$%}1%96', '`Ly<"`z=e$c!zfq', "cQ7rlbkJ^`zxV)%J!`XI5TS_Q_$%QIiy]U[T[`Xi*|_!Ow%aUtwO>t{", "?i`:6w6qjOlOALPad[7}a", "o4IO9ZAv6mhxfewe0:K,g;a|w1n>|[rypa4R|*uk`xfn3}KvHgQrv", "uH0rw:(:j~#2i%SB3#V:ZK(!9>(6W%7Ufl)Izf%YtW8H#D", "jZZ*2w3mHq,:$t=eT`BlFtJJSnM", "3r<$~Um0#_!PLG1z6[u", "YY=<&b!qKJBRvX6x", "4#+SZA=cPw3r~[!Y@4Q$G*+vU8WPZtrz^d7l&XGct$", "zx]aDE~eAx+&XGIAu3bHf:X)Vdy", "G#YpvSfQ~_vSNv$RhA;atg3_jx[#SXLMkEGRG**qu", "#E)aBF#T<wg}:?uZOu<8Un10ow[K.H[", "U:blN?zv`dGHjuxdSb8}7h}kH", "{3A8]L5e91|~H[.c0xbTj8SUJ`hxV}&UhLPr!wZg/d", "y[,:I_JkJm^6^[Kc@lBrjyj=xYF>Uf9Jum0*Eb1c.$75lw(Bxm!$", ":R#*ww$k`+", "@da:.AjvO_/6/uzJpE~.+EHc(mlraD", "9bs8Ah,_b>.WSLCaBmR}jyH~<[hn?Z*iJAo<<Lb^iWFENvsUR$/8<Lt=", "eiE~P?VK~,vx5(xB^{", 'sa"LE`Dgu`.W<hAaea|$Qh:"[g|gIq#YAQA}[Eo`C>?S`wz?D$=', "=}}#JCWJO8c,?M$B]2nO@TXkcnC>VM{Y3Ku", '`d5Hh&C0h[!K.s{x"{', 'iLH;=t*"~_t^U_Jksg~:qII=', "jmu%)Uo`,bEOXa@U}:sc^*xO4+E;cf%?DQ=", '0UCSl)Q6{$0rB_uxk9KIW"vTZ_p,EMkR_L{C"S"!&[v', "50~$O]QkX|6C%v}B289<MAA=n~!c=MsAKR>%C?P6CneTrX8A&UX<SbAY^m", "_db*Zhwc]`7G&)aeh8@!}BZq.[VE>&E?hZxp8Z*icnv", "J:Bcb]Y~Y`5_vuxU", 'm0;r1&uMmnKgHLOr%>l#Q`bEsmx)|uSa"rx#f%#z(`9', "$a><81p!A2K;k}~a(d6#Y", "qZf,~IZJX`s#TpSM#L^:JI8AA_*TpIsBoQ2#", "6g;EbU!k[Y);m%&U]:crj&Cm3`1^JLuxhdN:%b<m68N|lwNk", "Pn8rFI_v!|~Qt[{YZLM:6w%Tax8SD(.eeaP}}FOk=[BPf}$RC:6", "kb;TVlg`lxb+o+dAx:/:gEoyg~Zl5&Vi", "x:$FZA1AqYIY[=bi]+Yp{0NiP1cT>?My", "A`&<jyNksYhSL?8AEnpE@S|0JJ", "C>l8$S+T4YsUUDlaK:w,|Pr@Vb1<3(]r/t=", "#<J%+I}F;O^}mhmd", "0bJijy,eIJoOuagztm<8))$q&`DscD5AC{", "Lb{:eCbvtYvSfZ3v7rs83wign2[%!L2e:aZEs($qYJi)~pDYr9c!d", '^ncTVl5^.`;~0qakEKDIo%K#&J^g)t"y7z6pKbe|=m}lWD', "_2&iqe$)|Y:gQ+`z$a@S]IC_,xmPxwLR^noDy^{^F>C[jpBJyZQ$", "lQ/$y^.h41,Q5f{ea6", '#g`8hZxi"|*GH[Vi', ',g9%h&~c&wS^((NQ^Mri&.2QuJrp#Z"A/U3~', "KK6<eFwvw1$tGMvze90!>Xh!zxJtD]Mi9UbHp`qO;n|^VMXp%4^#c", ')Z~#a`|0Qqw!E(?Z%2XIKeM)hWxP:G|e1U"L|exi}wWP9aS??L<l}]{', "vAG!1:=eH", '~i?rj:Mho8>%^y#M:tgTb_phK`"Gm[nio{', 'WK5R0Z^#Ex=CgntBqKt:*;|vu|"(ru%ZsY6c|PJ!|`>*|upkot_:I0?=', "8+*l5T~~/q_Hh&lR9m6c6]khsmBSV)(pN{", ";rZEBg:6w2H:9_bvT`7rA}KcjWC~6", '34g}tgV0$b)WcDfeJLqS")yFIwS[rhRc9dE~py{', "4xKEN.N6_xWP>+zM]:&<cfj_!", "Y$A}B8$);Ov", "wK$F|%AejW", "P>brt1/TImuZwu", '$9)a."xi<`l~WeKYA`78+?{', "Hw!.tB/K>2(D@MLYcZc*3bwYJm*M6", "7U_:`0N!T|U", "rQkpAlw_zd?l6", "z`*8+*s~4W|>Weja{w8H7Sc=zx*l,a2c/zLTsS?v0[grP?$", 'yQ18nO7",+$pqtRc~m[SG)!6<`{cGq"y4mr;r^SY~,mf6', "M2fS.yihnnrUIf`i<K6c8%}!9neP3(ecawz:LEqqm+qPSwakaZ`8s", "A:9<#)7Pk2/;3?arHK?}j&tA5JJ)n[q?J`#T,(AT|mDh3}*ymmA$", "<85rvnhJ7|gTy&5U<APl@4<Y~dXGz&{Ys`[8s", 'v$*S*]s_"Ja)#&yZH8Ji""1YG|8H$sNy#8N<E)Acm2$K[=pxxgXDZyr=', ")tyi7S`i$x`TsL=Zm6", "JLk<`0l6", "CtXZU]S;", "EH.;[Idf", "9J$dxi7c", "{(:!bmgc", "Iod<Jpr", ",<L0e![c", "<N]f82wc", '+G:Vhi"c', "+G+d<", "9{oesP)KI(g1M6,Dr{U]6RJ", 'j(r&I}>M6nu9X"H<s4PFz>OmRL0.3cZ', "w%k;/0_ASVB(Y!v#E%4X!9`", "^sj`%qr}$i*K.lPAWO8CYr3+eN2;9>G", "w%k;/0_A?N<^sE=~{ReP]_QnSVB(Y!d", "w%k;/0_A?N,J;<KQy#kP;HmA0wN", "[upE(q`", "]w)~^Dt<", "MJWv", "VWB$TNhM", "<>wA", '&vH"hRQ`ky]pRF8R=J06MRLu)!', "9Gx#;L.X^6MLE.I=Wp.1NE]0K!", ',+N1NQtFe{9wkbG@x=t"&d@%6=', "jt/lH1RO", "=snN]|6O", "D@cDT./O", "v7:t(", "A^uA9[7y", "1kKbL", 'gIxuKzmDKO$"H8', 'LLWX3q8*n"&>#8', "3+Qe$+80~.&c6_", "$htiPi4U@06f]u", "zO>!Ym<@zsofJ]", "bq.6b`tC!eN", "L%Q:!+kM", "^(h:lN]d", "f8B2lE_M", "lkQ:1)cM", "RObf8mgM", "m`w=f2d", 'Y%]"g?I(V8h$o58J', "B`rD{#S,T3(teF3#", "^>!PbcYck3q37Mxb", "L(0V~2_}A()P%g;4", "l}JDg?Z(#:RPf6>", "DLouvU{O", "[HE!0NCM", "Nh`.X6Wp", "P[38cgAN", ">c~s*Rup", "@n*96w,s", "hLP8YYd2j:&", "LLF<vtWE", "as?|GJik", 'l.,wL!:r"B}O{jScde>W33[Q8]oD`TSc8E?I8dl~=<DtFid.T._hW', '~xH3C>${z_bt}(!uw"oT//NM&=W1n,!ut9ZRAAIywCbr:B}k0q', "Obd|o0=D", "B,dZs,*D", "}i@#(4*D", "Ei/:K4[%", "JAq|>v2%", "+elD", "U)Yk%1+q", "9&WZ41Nq", "c)>R", "))s;K1jq", '1L":H', "3)vcX:s", "3)C6x_oq", "S)XR", "Qsi_.~fn", '"esPE]0N', "~&WML1hn", "+G>Z57NN", "L@WLr*OVLS", "UrbG9^qn", "PYRC", "I@kCf", "^(lC", "RrdL57b", "j@6?IrGN", "#sgZH=qn"]), Nf(aU = function(...CC) {
      Nf(CC[vf[13]] = vf[1], CC[vf[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], CC[vf[2]] = vf[18], CC[vf[0]] = []);
      try {
        Nf(CC[vf[2]] = Object, CC[vf[0]][vf[26]]("".__proto__.constructor.name))
      } catch (Gf) {}
      CC: for (CC[vf[14]] = vf[1]; CC[vf[14]] < CC[vf[15]][vf[13]]; CC[vf[14]]++) try {
        for (CC[vf[2]] = CC[vf[15]][CC[vf[14]]](), CC[vf[16]] = vf[1]; CC[vf[16]] < CC[vf[0]][vf[13]]; CC[vf[16]]++)
          if (typeof CC[vf[2]][CC[vf[0]][CC[vf[16]]]] === vf[17]) continue CC;
        return CC[vf[2]]
      } catch (Gf) {}
      return CC[vf[2]] || this
    }() || {}, HU = aU.TextDecoder, RU = aU.Uint8Array, OU = aU.jp, bU = aU.String || String, xU = aU.Array || Array, ZU = function(...CC) {
      return Nf(CC[vf[13]] = vf[1], CC[-vf[27]] = new xU(vf[62]), CC[vf[28]] = bU[vf[23]] || bU.fromCharCode, CC[vf[19]] = []),
        function(...FC) {
          for (Nf(FC[vf[13]] = vf[2], FC[vf[2]] = vf[18], FC[vf[0]] = vf[18], FC[vf[21]] = FC[vf[1]][vf[13]], CC[vf[19]][vf[13]] = vf[1]), FC[vf[20]] = vf[1]; FC[vf[20]] < FC[vf[21]];) Nf(FC[vf[0]] = FC[vf[1]][FC[vf[20]]++], FC[vf[0]] <= vf[84] ? FC[vf[2]] = FC[vf[0]] : FC[vf[0]] <= 223 ? FC[vf[2]] = (FC[vf[0]] & vf[63]) << vf[9] | FC[vf[1]][FC[vf[20]]++] & vf[22] : FC[vf[0]] <= vf[77] ? FC[vf[2]] = (FC[vf[0]] & vf[64]) << vf[25] | (FC[vf[1]][FC[vf[20]]++] & vf[22]) << vf[9] | FC[vf[1]][FC[vf[20]]++] & vf[22] : bU[vf[23]] ? FC[vf[2]] = (FC[vf[0]] & vf[24]) << vf[65] | (FC[vf[1]][FC[vf[20]]++] & vf[22]) << vf[25] | (FC[vf[1]][FC[vf[20]]++] & vf[22]) << vf[9] | FC[vf[1]][FC[vf[20]]++] & vf[22] : (FC[vf[2]] = vf[22], FC[vf[20]] += vf[21]), CC[vf[19]][vf[26]](CC[-vf[27]][FC[vf[2]]] || (CC[-vf[27]][FC[vf[2]]] = CC[vf[28]](FC[vf[2]]))));
          return CC[vf[19]].join("")
        }
    }()), (() => {
      function CC(...CC) {
        for (Nf(CC[vf[13]] = vf[2], CC[vf[2]] = 'dOM`V[>,A:x7}K%6X(e4b^)Rhi5Duzl0=BJ#|?g{c/CH~._!s"rta38f*UY9kGj<]@Ww+;2N$y&1PSETQFmpnZoILqv', CC[-vf[24]] = "" + (CC[vf[1]] || ""), CC[vf[4]] = CC[-vf[24]].length, CC[-vf[5]] = [], CC[vf[41]] = vf[1], CC[vf[28]] = vf[1], CC[vf[24]] = -vf[2]), CC[vf[11]] = vf[1]; CC[vf[11]] < CC[vf[4]]; CC[vf[11]]++)
          if (CC[vf[68]] = CC[vf[2]].indexOf(CC[-vf[24]][CC[vf[11]]]), CC[vf[68]] !== -vf[2])
            if (CC[vf[24]] < vf[1]) CC[vf[24]] = CC[vf[68]];
            else {
              Nf(CC[vf[24]] += CC[vf[68]] * vf[31], CC[vf[41]] |= CC[vf[24]] << CC[vf[28]], CC[vf[28]] += (CC[vf[24]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
              do {
                Nf(CC[-vf[5]].push(CC[vf[41]] & vf[12]), CC[vf[41]] >>= vf[11], CC[vf[28]] -= vf[11])
              } while (CC[vf[28]] > vf[24]);
              CC[vf[24]] = -vf[2]
            } return CC[vf[24]] > -vf[2] && CC[-vf[5]].push((CC[vf[41]] | CC[vf[24]] << CC[vf[28]]) & vf[12]), pf(CC[-vf[5]])
      }

      function FC(...FC) {
        return FC[vf[13]] = vf[2], typeof kf[FC[vf[1]]] === vf[17] ? kf[FC[vf[1]]] = CC(Gf[FC[vf[1]]]) : kf[FC[vf[1]]]
      } [][vf[13]] = vf[1], FC(vf[84]) + "q" in Mf && function(...CC) {
        Nf(CC[vf[13]] = vf[1], CC[vf[103]] = function(...CC) {
          function zC(...CC) {
            return CC[vf[13]] = vf[2], kC(gC(pC(CC[vf[1]])))
          }

          function IC(...CC) {
            return CC[vf[13]] = vf[0], kC(yC(pC(CC[vf[1]]), pC(CC[vf[2]])))
          }

          function wC(...CC) {
            return CC[vf[13]] = vf[0], GC(yC(pC(CC[vf[1]]), pC(CC[vf[2]])))
          }

          function cC(...CC) {
            return CC[vf[13]] = vf[21], vC(yC(pC(CC[vf[1]]), pC(CC[vf[2]])), CC[vf[0]])
          }

          function gC(...CC) {
            return CC[vf[13]] = vf[2], MC(WC(nC(CC[vf[1]]), CC[vf[1]].length * vf[11]))
          }

          function yC(...CC) {
            Nf(CC[vf[13]] = vf[0], CC[vf[0]] = nC(CC[vf[1]])), CC[vf[0]].length > vf[86] && (CC[vf[0]] = WC(CC[vf[0]], CC[vf[1]].length * vf[11]));
            var zC = Array(vf[86]),
              IC = Array(vf[86]);
            for (CC[vf[21]] = vf[1]; CC[vf[21]] < vf[86]; CC[vf[21]]++) Nf(zC[CC[vf[21]]] = 909522486 ^ CC[vf[0]][CC[vf[21]]], IC[CC[vf[21]]] = 1549556828 ^ CC[vf[0]][CC[vf[21]]]);
            return CC[-vf[87]] = WC(zC.concat(nC(CC[vf[2]])), vf[88] + CC[vf[2]].length * vf[11]), MC(WC(IC.concat(CC[-vf[87]]), nf(FC(132), vf[88], 256)))
          }

          function kC(...zC) {
            function IC(...CC) {
              for (Nf(CC[vf[13]] = vf[2], CC[vf[15]] = 'w_y,S&#QDN"@kg7>BG~|qZ4H5LsA.=Y1vp9V8{d2uzc3i<:I)r%]6bhx/t0mO}TE`^*+[;?naXlJRWPMfoCFK!$(ejU', CC[vf[0]] = "" + (CC[vf[1]] || ""), CC[vf[4]] = CC[vf[0]].length, CC[vf[10]] = [], CC[vf[41]] = vf[1], CC[-vf[40]] = vf[1], CC[vf[19]] = -vf[2]), CC[vf[89]] = vf[1]; CC[vf[89]] < CC[vf[4]]; CC[vf[89]]++)
                if (CC[vf[68]] = CC[vf[15]].indexOf(CC[vf[0]][CC[vf[89]]]), CC[vf[68]] !== -vf[2])
                  if (CC[vf[19]] < vf[1]) CC[vf[19]] = CC[vf[68]];
                  else {
                    Nf(CC[vf[19]] += CC[vf[68]] * vf[31], CC[vf[41]] |= CC[vf[19]] << CC[-vf[40]], CC[-vf[40]] += (CC[vf[19]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                    do {
                      Nf(CC[vf[10]].push(CC[vf[41]] & vf[12]), CC[vf[41]] >>= vf[11], CC[-vf[40]] -= vf[11])
                    } while (CC[-vf[40]] > vf[24]);
                    CC[vf[19]] = -vf[2]
                  } return CC[vf[19]] > -vf[2] && CC[vf[10]].push((CC[vf[41]] | CC[vf[19]] << CC[-vf[40]]) & vf[12]), pf(CC[vf[10]])
            }

            function wC(...CC) {
              return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = IC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
            }
            zC[vf[13]] = vf[2];
            try {
              CC[vf[15]]
            } catch (cC) {
              CC[vf[15]] = vf[1]
            }
            for (Nf(zC[vf[91]] = CC[vf[15]] ? FC(vf[90]) + FC(134) + FC(135) : FC(vf[90]) + wC(136) + wC(137), zC[vf[0]] = "", zC[vf[21]] = vf[18]), zC[vf[43]] = vf[1]; zC[vf[43]] < zC[vf[1]].length; zC[vf[43]]++) Nf(zC[vf[21]] = zC[vf[1]].charCodeAt(zC[vf[43]]), zC[vf[0]] += zC[vf[91]].charAt(zC[vf[21]] >>> vf[43] & vf[64]) + zC[vf[91]].charAt(zC[vf[21]] & vf[64]));
            return zC[vf[0]]
          }

          function GC(...FC) {
            function zC(...CC) {
              for (Nf(CC[vf[13]] = vf[2], CC[vf[2]] = '&Y]8_uI^9v/AB*"41oJ0,sPN{<hlH:>g?5FaWL`MDT$3rZ|kz6;Ce@c!qO=n~7.R%Kwp+f}(#VXbi)QtGUExmSdyj2[', CC[vf[92]] = "" + (CC[vf[1]] || ""), CC[-vf[94]] = CC[vf[92]].length, CC[vf[10]] = [], CC[vf[47]] = vf[1], CC[vf[9]] = vf[1], CC[-vf[93]] = -vf[2]), CC[vf[57]] = vf[1]; CC[vf[57]] < CC[-vf[94]]; CC[vf[57]]++)
                if (CC[vf[30]] = CC[vf[2]].indexOf(CC[vf[92]][CC[vf[57]]]), CC[vf[30]] !== -vf[2])
                  if (CC[-vf[93]] < vf[1]) CC[-vf[93]] = CC[vf[30]];
                  else {
                    Nf(CC[-vf[93]] += CC[vf[30]] * vf[31], CC[vf[47]] |= CC[-vf[93]] << CC[vf[9]], CC[vf[9]] += (CC[-vf[93]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                    do {
                      Nf(CC[vf[10]].push(CC[vf[47]] & vf[12]), CC[vf[47]] >>= vf[11], CC[vf[9]] -= vf[11])
                    } while (CC[vf[9]] > vf[24]);
                    CC[-vf[93]] = -vf[2]
                  } return CC[-vf[93]] > -vf[2] && CC[vf[10]].push((CC[vf[47]] | CC[-vf[93]] << CC[vf[9]]) & vf[12]), pf(CC[vf[10]])
            }

            function IC(...CC) {
              return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = zC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
            }
            FC[vf[13]] = vf[2];
            try {
              CC[-vf[70]]
            } catch (cC) {
              CC[-vf[70]] = ""
            }
            for (Nf(FC[vf[2]] = IC(vf[45]) + IC(vf[14]) + IC(140) + IC(vf[89]) + IC(vf[37]) + IC(143), FC[vf[0]] = "", FC[vf[4]] = FC[vf[1]].length), FC[vf[43]] = vf[1]; FC[vf[43]] < FC[vf[4]]; FC[vf[43]] += vf[21])
              for (FC[vf[47]] = FC[vf[1]].charCodeAt(FC[vf[43]]) << vf[86] | (FC[vf[43]] + vf[2] < FC[vf[4]] ? FC[vf[1]].charCodeAt(FC[vf[43]] + vf[2]) << vf[11] : vf[1]) | (FC[vf[43]] + vf[0] < FC[vf[4]] ? FC[vf[1]].charCodeAt(FC[vf[43]] + vf[0]) : vf[1]), FC[vf[9]] = vf[1]; FC[vf[9]] < vf[43]; FC[vf[9]]++) FC[vf[43]] * vf[11] + FC[vf[9]] * vf[9] > FC[vf[1]].length * vf[11] ? FC[vf[0]] += CC[-vf[70]] : FC[vf[0]] += FC[vf[2]].charAt(FC[vf[47]] >>> vf[9] * (vf[21] - FC[vf[9]]) & vf[22]);
            return FC[vf[0]]
          }

          function vC(...CC) {
            var FC, zC, IC, wC;
            for (Nf(CC[vf[13]] = vf[0], CC[vf[15]] = CC[vf[2]].length, CC[-vf[14]] = Array()), CC[vf[43]] = Array(Math.ceil(CC[vf[1]].length / vf[0])), FC = vf[1]; FC < CC[vf[43]].length; FC++) CC[vf[43]][FC] = CC[vf[1]].charCodeAt(FC * vf[0]) << vf[11] | CC[vf[1]].charCodeAt(FC * vf[0] + vf[2]);
            for (; CC[vf[43]].length > vf[1];) {
              for (Nf(wC = Array(), IC = vf[1]), FC = vf[1]; FC < CC[vf[43]].length; FC++) Nf(IC = (IC << vf[86]) + CC[vf[43]][FC], zC = Math.floor(IC / CC[vf[15]]), IC -= zC * CC[vf[15]]), (wC.length > vf[1] || zC > vf[1]) && (wC[wC.length] = zC);
              Nf(CC[-vf[14]][CC[-vf[14]].length] = IC, CC[vf[43]] = wC)
            }
            for (CC[vf[41]] = "", FC = CC[-vf[14]].length - vf[2]; FC >= vf[1]; FC--) CC[vf[41]] += CC[vf[2]].charAt(CC[-vf[14]][FC]);
            for (CC[vf[9]] = Math.ceil(CC[vf[1]].length * vf[11] / (Math.log(CC[vf[2]].length) / Math.log(vf[0]))), FC = CC[vf[41]].length; FC < CC[vf[9]]; FC++) CC[vf[41]] = CC[vf[2]][vf[1]] + CC[vf[41]];
            return CC[vf[41]]
          }

          function pC(...CC) {
            var FC, zC;
            for (Nf(CC[vf[13]] = vf[2], CC[vf[97]] = "", CC[vf[44]] = -vf[2]); ++CC[vf[44]] < CC[vf[1]].length;) Nf(FC = CC[vf[1]].charCodeAt(CC[vf[44]]), zC = CC[vf[44]] + vf[2] < CC[vf[1]].length ? CC[vf[1]].charCodeAt(CC[vf[44]] + vf[2]) : vf[1]), vf[54] <= FC && FC <= vf[95] && vf[55] <= zC && zC <= vf[96] && Nf(FC = vf[52] + ((FC & vf[49]) << vf[53]) + (zC & vf[49]), CC[vf[44]]++), FC <= vf[84] ? CC[vf[97]] += String.fromCharCode(FC) : FC <= 2047 ? CC[vf[97]] += String.fromCharCode(vf[76] | FC >>> vf[9] & vf[63], vf[62] | FC & vf[22]) : FC <= vf[98] ? CC[vf[97]] += String.fromCharCode(vf[80] | FC >>> vf[25] & vf[64], vf[62] | FC >>> vf[9] & vf[22], vf[62] | FC & vf[22]) : FC <= 2097151 && (CC[vf[97]] += String.fromCharCode(vf[66] | FC >>> vf[65] & vf[24], vf[62] | FC >>> vf[25] & vf[22], vf[62] | FC >>> vf[9] & vf[22], vf[62] | FC & vf[22]));
            return CC[vf[97]]
          }

          function nC(...CC) {
            for (Nf(CC[vf[13]] = vf[2], CC[vf[15]] = Array(CC[vf[1]].length >> vf[0])), CC[vf[99]] = vf[1]; CC[vf[99]] < CC[vf[15]].length; CC[vf[99]]++) CC[vf[15]][CC[vf[99]]] = vf[1];
            for (CC[vf[99]] = vf[1]; CC[vf[99]] < CC[vf[1]].length * vf[11]; CC[vf[99]] += vf[11]) CC[vf[15]][CC[vf[99]] >> vf[41]] |= (CC[vf[1]].charCodeAt(CC[vf[99]] / vf[11]) & vf[12]) << vf[50] - CC[vf[99]] % vf[100];
            return CC[vf[15]]
          }

          function MC(...CC) {
            for (Nf(CC[vf[13]] = vf[2], CC[vf[2]] = ""), CC[vf[44]] = vf[1]; CC[vf[44]] < CC[vf[1]].length * vf[100]; CC[vf[44]] += vf[11]) CC[vf[2]] += String.fromCharCode(CC[vf[1]][CC[vf[44]] >> vf[41]] >>> vf[50] - CC[vf[44]] % vf[100] & vf[12]);
            return CC[vf[2]]
          }

          function NC(...CC) {
            return CC[vf[13]] = vf[0], CC[vf[1]] >>> CC[vf[2]] | CC[vf[1]] << vf[100] - CC[vf[2]]
          }

          function iC(...CC) {
            return CC[vf[13]] = vf[0], CC[vf[1]] >>> CC[vf[2]]
          }

          function tC(CC, FC, zC) {
            return CC & FC ^ ~CC & zC
          }

          function JC(...CC) {
            return CC[vf[13]] = vf[21], CC[vf[1]] & CC[vf[2]] ^ CC[vf[1]] & CC[vf[0]] ^ CC[vf[2]] & CC[vf[0]]
          }

          function fC(...CC) {
            return CC[vf[13]] = vf[2], NC(CC[vf[1]], vf[0]) ^ NC(CC[vf[1]], vf[35]) ^ NC(CC[vf[1]], 22)
          }

          function UC(CC) {
            return NC(CC, vf[9]) ^ NC(CC, vf[110]) ^ NC(CC, vf[72])
          }

          function SC(...CC) {
            return CC[vf[13]] = vf[2], NC(CC[vf[1]], vf[24]) ^ NC(CC[vf[1]], vf[65]) ^ iC(CC[vf[1]], vf[21])
          }

          function PC(CC) {
            return NC(CC, 17) ^ NC(CC, vf[101]) ^ iC(CC, vf[53])
          }

          function WC(FC, zC) {
            var IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, WC = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
            for (IC = new Array(vf[102]), Nf(FC[zC >> vf[41]] |= vf[62] << vf[50] - zC % vf[100], FC[(zC + vf[102] >> vf[30] << vf[43]) + vf[64]] = zC), nC = vf[1]; nC < FC.length; nC += vf[86]) {
              for (Nf(wC = WC[vf[1]], cC = WC[vf[2]], gC = WC[vf[0]], yC = WC[vf[21]], kC = WC[vf[43]], GC = WC[vf[41]], vC = WC[vf[9]], pC = WC[vf[24]]), MC = vf[1]; MC < vf[102]; MC++) Nf(MC < vf[86] ? IC[MC] = FC[MC + nC] : IC[MC] = VC(VC(VC(PC(IC[MC - vf[0]]), IC[MC - vf[24]]), SC(IC[MC - vf[64]])), IC[MC - vf[86]]), NC = VC(VC(VC(VC(pC, UC(kC)), tC(kC, GC, vC)), CC[vf[4]][MC]), IC[MC]), iC = VC(fC(wC), JC(wC, cC, gC)), pC = vC, vC = GC, GC = kC, kC = VC(yC, NC), yC = gC, gC = cC, cC = wC, wC = VC(NC, iC));
              Nf(WC[vf[1]] = VC(wC, WC[vf[1]]), WC[vf[2]] = VC(cC, WC[vf[2]]), WC[vf[0]] = VC(gC, WC[vf[0]]), WC[vf[21]] = VC(yC, WC[vf[21]]), WC[vf[43]] = VC(kC, WC[vf[43]]), WC[vf[41]] = VC(GC, WC[vf[41]]), WC[vf[9]] = VC(vC, WC[vf[9]]), WC[vf[24]] = VC(pC, WC[vf[24]]))
            }
            return WC
          }

          function VC(...CC) {
            return Nf(CC[vf[13]] = vf[0], CC[vf[0]] = (CC[vf[1]] & vf[98]) + (CC[vf[2]] & vf[98]), CC[vf[44]] = (CC[vf[1]] >> vf[86]) + (CC[vf[2]] >> vf[86]) + (CC[vf[0]] >> vf[86])), CC[vf[44]] << vf[86] | CC[vf[0]] & vf[98]
          }
          return Nf(CC[vf[13]] = vf[1], CC[vf[15]] = vf[1], CC[-vf[70]] = ""), CC[vf[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: zC,
            b64: wC,
            any: cC,
            hex_hmac: IC,
            b64_hmac: wC,
            any_hmac: cC
          }
        }(), console.log(CC[vf[103]]))
      }();
      const zC = vf[30],
        IC = FC(vf[69]) + FC(vf[70]) + FC(146) + FC(vf[74]) + FC(vf[75]) + FC(149),
        wC = {
          [vf[30]]: FC(vf[61]) + FC(vf[113]) + FC(152) + FC(153) + FC(154)
        },
        cC = (...CC) => {
          CC[vf[13]] = vf[2], FC(155);
          const zC = wC[CC[vf[1]]];
          if (!zC) {
            function IC(...CC) {
              for (Nf(CC[vf[13]] = vf[2], CC[vf[2]] = 'N[pChF21qn.|Y"%tJSlaWObB^;QfL>PXs=T<Zxv_I0zcH3?*9Vu~)K}]dD5{w`/7A,$ER4&+!iy68k(#gjGMUorem@:', CC[vf[65]] = "" + (CC[vf[1]] || ""), CC[vf[76]] = CC[vf[65]].length, CC[-vf[58]] = [], CC[vf[47]] = vf[1], CC[vf[28]] = vf[1], CC[vf[24]] = -vf[2]), CC[vf[105]] = vf[1]; CC[vf[105]] < CC[vf[76]]; CC[vf[105]]++)
                if (CC[vf[68]] = CC[vf[2]].indexOf(CC[vf[65]][CC[vf[105]]]), CC[vf[68]] !== -vf[2])
                  if (CC[vf[24]] < vf[1]) CC[vf[24]] = CC[vf[68]];
                  else {
                    Nf(CC[vf[24]] += CC[vf[68]] * vf[31], CC[vf[47]] |= CC[vf[24]] << CC[vf[28]], CC[vf[28]] += (CC[vf[24]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                    do {
                      Nf(CC[-vf[58]].push(CC[vf[47]] & vf[12]), CC[vf[47]] >>= vf[11], CC[vf[28]] -= vf[11])
                    } while (CC[vf[28]] > vf[24]);
                    CC[vf[24]] = -vf[2]
                  } return CC[vf[24]] > -vf[2] && CC[-vf[58]].push((CC[vf[47]] | CC[vf[24]] << CC[vf[28]]) & vf[12]), pf(CC[-vf[58]])
            }

            function cC(...CC) {
              return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = IC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
            }
            throw new Error(FC(156) + cC(157) + cC(158) + cC(vf[82]) + " v" + CC[vf[1]])
          }
          return [vf[1], vf[2], vf[0], vf[21], vf[43], vf[41], vf[9], vf[24]].map(((...CC) => {
            function FC(...CC) {
              for (Nf(CC[vf[13]] = vf[2], CC[vf[15]] = 'GUs}q=*91]y)OdlPW{5R,x^aC~Fc0nJhz[o<kHjwT@fB|V(Mv/4&g2D!.6_rL$`X:u>"7S3Z%Q?#8E;+IYtpmAeiNbK', CC[vf[14]] = "" + (CC[vf[1]] || ""), CC[vf[4]] = CC[vf[14]].length, CC[vf[10]] = [], CC[vf[41]] = vf[1], CC[vf[9]] = vf[1], CC[-vf[107]] = -vf[2]), CC[-vf[106]] = vf[1]; CC[-vf[106]] < CC[vf[4]]; CC[-vf[106]]++)
                if (CC[vf[68]] = CC[vf[15]].indexOf(CC[vf[14]][CC[-vf[106]]]), CC[vf[68]] !== -vf[2])
                  if (CC[-vf[107]] < vf[1]) CC[-vf[107]] = CC[vf[68]];
                  else {
                    Nf(CC[-vf[107]] += CC[vf[68]] * vf[31], CC[vf[41]] |= CC[-vf[107]] << CC[vf[9]], CC[vf[9]] += (CC[-vf[107]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                    do {
                      Nf(CC[vf[10]].push(CC[vf[41]] & vf[12]), CC[vf[41]] >>= vf[11], CC[vf[9]] -= vf[11])
                    } while (CC[vf[9]] > vf[24]);
                    CC[-vf[107]] = -vf[2]
                  } return CC[-vf[107]] > -vf[2] && CC[vf[10]].push((CC[vf[41]] | CC[-vf[107]] << CC[vf[9]]) & vf[12]), pf(CC[vf[10]])
            }

            function IC(...CC) {
              return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = FC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
            }
            return CC[vf[13]] = vf[2], IC(160) + "S" in Mf && function(...CC) {
              function FC(...CC) {
                return CC[vf[13]] = vf[2], CC[vf[1]][vf[2]] * vf[109] + (CC[vf[1]][vf[1]] < vf[1] ? vf[108] | CC[vf[1]][vf[1]] : CC[vf[1]][vf[1]])
              }

              function zC(...CC) {
                switch (CC[vf[13]] = vf[2], ((CC[vf[1]] & vf[108]) !== vf[1]) * vf[2] + (CC[vf[1]] < vf[1]) * vf[0]) {
                  case vf[1]:
                    return [CC[vf[1]] % vf[108], Math.trunc(CC[vf[1]] / vf[109])];
                  case vf[2]:
                    return [CC[vf[1]] % vf[108] - vf[108], Math.trunc(CC[vf[1]] / vf[109]) + vf[2]];
                  case vf[0]:
                    return [((CC[vf[1]] + vf[108]) % vf[108] + vf[108]) % vf[108], Math.round(CC[vf[1]] / vf[109])];
                  case vf[21]:
                    return [CC[vf[1]] % vf[108], Math.trunc(CC[vf[1]] / vf[109])]
                }
              }
              CC[vf[13]] = vf[1], Nf(CC[vf[15]] = FC([vf[0], vf[43]]), CC[vf[44]] = FC([vf[2], vf[0]]), CC[vf[59]] = CC[vf[15]] + CC[vf[44]], CC[vf[10]] = CC[vf[59]] - CC[vf[44]], CC[vf[43]] = CC[vf[10]] * vf[0], CC[vf[28]] = CC[vf[43]] / vf[0], console.log(zC(CC[vf[59]])), console.log(zC(CC[vf[10]])), console.log(zC(CC[vf[43]])), console.log(zC(CC[vf[28]])))
            }(), parseInt(zC[IC(161)](CC[vf[1]] * vf[11], CC[vf[1]] * vf[11] + vf[11]), vf[86])
          }))
        };
      Nf(jJ = (...CC) => (CC[vf[13]] = vf[2], CC[vf[1]] >= zC), KJ = (...CC) => {
        function FC(...CC) {
          for (Nf(CC[vf[13]] = vf[2], CC[-vf[94]] = 'sEqy5f"I[;RTr>|)nDU`CXY3bio9BHS<cQN$PA+^%4M&VF~Kl0jLmpZkGWd@J#azhOe71/,t*!.(:6x2]_wvu{?}=8g', CC[-vf[110]] = "" + (CC[vf[1]] || ""), CC[vf[4]] = CC[-vf[110]].length, CC[vf[10]] = [], CC[-vf[85]] = vf[1], CC[vf[28]] = vf[1], CC[vf[19]] = -vf[2]), CC[vf[111]] = vf[1]; CC[vf[111]] < CC[vf[4]]; CC[vf[111]]++)
            if (CC[-vf[112]] = CC[-vf[94]].indexOf(CC[-vf[110]][CC[vf[111]]]), CC[-vf[112]] !== -vf[2])
              if (CC[vf[19]] < vf[1]) CC[vf[19]] = CC[-vf[112]];
              else {
                Nf(CC[vf[19]] += CC[-vf[112]] * vf[31], CC[-vf[85]] |= CC[vf[19]] << CC[vf[28]], CC[vf[28]] += (CC[vf[19]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                do {
                  Nf(CC[vf[10]].push(CC[-vf[85]] & vf[12]), CC[-vf[85]] >>= vf[11], CC[vf[28]] -= vf[11])
                } while (CC[vf[28]] > vf[24]);
                CC[vf[19]] = -vf[2]
              } return CC[vf[19]] > -vf[2] && CC[vf[10]].push((CC[-vf[85]] | CC[vf[19]] << CC[vf[28]]) & vf[12]), pf(CC[vf[10]])
        }

        function zC(...CC) {
          return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = FC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
        }
        CC[vf[13]] = vf[0], zC(162) in Mf && function(...CC) {
          CC[vf[13]] = vf[1]
        }();
        const IC = crypto[zC(vf[79]) + zC(173) + zC(174)](new Uint8Array(AJ)),
          wC = sJ[vf[44]][zC(vf[32]) + zC(176)](CC[vf[2]], {
            [zC(177)]: vf[2]
          });
        rJ(cC(CC[vf[1]]), IC, vf[2], wC);
        const gC = new Uint8Array(AJ + wC[zC(178)]);
        return Nf(gC[zC(vf[118])](IC), gC[zC(vf[118])](wC, AJ)), gC
      }, YJ = (...CC) => {
        function FC(...CC) {
          for (Nf(CC[vf[13]] = vf[2], CC[vf[119]] = 'bNnFYlPEVGCoOkWsBUhTiScQpHfAI#dLZ{3u$jt&r%a`,R+9!Mq(8K<5XyJg@xe2m})>^071z?];=_.:*~/4v[|6w"D', CC[vf[44]] = "" + (CC[vf[1]] || ""), CC[vf[4]] = CC[vf[44]].length, CC[-vf[121]] = [], CC[vf[47]] = vf[1], CC[-vf[120]] = vf[1], CC[vf[19]] = -vf[2]), CC[vf[11]] = vf[1]; CC[vf[11]] < CC[vf[4]]; CC[vf[11]]++)
            if (CC[vf[30]] = CC[vf[119]].indexOf(CC[vf[44]][CC[vf[11]]]), CC[vf[30]] !== -vf[2])
              if (CC[vf[19]] < vf[1]) CC[vf[19]] = CC[vf[30]];
              else {
                Nf(CC[vf[19]] += CC[vf[30]] * vf[31], CC[vf[47]] |= CC[vf[19]] << CC[-vf[120]], CC[-vf[120]] += (CC[vf[19]] & vf[33]) > vf[34] ? vf[35] : vf[36]);
                do {
                  Nf(CC[-vf[121]].push(CC[vf[47]] & vf[12]), CC[vf[47]] >>= vf[11], CC[-vf[120]] -= vf[11])
                } while (CC[-vf[120]] > vf[24]);
                CC[vf[19]] = -vf[2]
              } return CC[vf[19]] > -vf[2] && CC[-vf[121]].push((CC[vf[47]] | CC[vf[19]] << CC[-vf[120]]) & vf[12]), pf(CC[-vf[121]])
        }

        function zC(...CC) {
          return CC[vf[13]] = vf[2], typeof kf[CC[vf[1]]] === vf[17] ? kf[CC[vf[1]]] = FC(Gf[CC[vf[1]]]) : kf[CC[vf[1]]]
        }
        if (CC[vf[13]] = vf[0], CC[vf[2]][zC(vf[56])] < AJ) {
          function yC(...CC) {
            CC[vf[13]] = vf[1];
            const FC = require("path"),
              {
                version: IC
              } = require("../../package"),
              {
                version: wC
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: cC
              } = require("@redacted/components/package"),
              {
                sdkVersion: gC
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), FC.resolve(__dirname, zC(182) + zC(183) + "js")
          }
          throw zC(181) in Mf && yC(), new Error(IC)
        }
        const wC = new Uint8Array(CC[vf[2]][zC(vf[122])](AJ));
        rJ(cC(CC[vf[1]]), CC[vf[2]][zC(vf[122])](vf[1], AJ), vf[2], wC);
        const gC = new(sJ[vf[44]][zC(185) + vf[47]])({
          [zC(vf[8])]: !0
        });
        if (gC[zC(187)](wC), gC[zC(188)] || !gC[zC(189)]) {
          function kC(...CC) {
            function FC(...CC) {
              return CC[vf[13]] = vf[2], CC[vf[1]][vf[2]] * vf[109] + (CC[vf[1]][vf[1]] < vf[1] ? vf[108] | CC[vf[1]][vf[1]] : CC[vf[1]][vf[1]])
            }

            function zC(...CC) {
              switch (CC[vf[13]] = vf[2], ((CC[vf[1]] & vf[108]) !== vf[1]) * vf[2] + (CC[vf[1]] < vf[1]) * vf[0]) {
                case vf[1]:
                  return [CC[vf[1]] % vf[108], Math.trunc(CC[vf[1]] / vf[109])];
                case vf[2]:
                  return [CC[vf[1]] % vf[108] - vf[108], Math.trunc(CC[vf[1]] / vf[109]) + vf[2]];
                case vf[0]:
                  return [((CC[vf[1]] + vf[108]) % vf[108] + vf[108]) % vf[108], Math.round(CC[vf[1]] / vf[109])];
                case vf[21]:
                  return [CC[vf[1]] % vf[108], Math.trunc(CC[vf[1]] / vf[109])]
              }
            }
            CC[vf[13]] = vf[1], Nf(CC[-vf[67]] = FC([vf[0], vf[43]]), CC[vf[44]] = FC([vf[2], vf[0]]), CC[-vf[29]] = CC[-vf[67]] + CC[vf[44]], CC[vf[21]] = CC[-vf[29]] - CC[vf[44]], CC[-vf[75]] = CC[vf[21]] * vf[0], CC[-vf[123]] = CC[-vf[75]] / vf[0], console.log(zC(CC[-vf[29]])), console.log(zC(CC[vf[21]])), console.log(zC(CC[-vf[75]])), console.log(zC(CC[-vf[123]])))
          }
          throw zC(190) + "J" in Mf && kC(), new Error(IC)
        }
        return gC[zC(vf[103])]
      })
    })();
    var tf = zC(43412);
    let Jf;
    var ff, Uf;
    const Sf = ["b", 0, 1, 8, "c", 194, 244, "g", "e", 6, 4, 255, "length", 55, 3, 125, "undefined", void 0, 2, "d", 180, "a", 63, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, "h", 198, 203, 90, 103, 123, 178, 175, "i", 129, 145, 16, "2", 512, 18, 151, "f", 136, 65, 15, 67, 5, 170, 233, 1023, 127, 31, 128, 58, 49, 32, 24, 10, 19, 64, 65535, 131, 9, 126, 56, 73, "jp", 113, 114, null, 190, 109, 110, 111, 112, "version"];

    function Pf(...CC) {
      for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[5]] = 's92)+I.lDXA35H4aFLdNj`Qm~"}0kbup(6PS>G%B7Ue!JnZvy?Yc=1V]o|W;C{xK[h$#Eqi:<tf_8M*w^&z,TRO@/rg', CC[Sf[0]] = "" + (CC[Sf[1]] || ""), CC[Sf[4]] = CC[Sf[0]].length, CC[Sf[10]] = [], CC[Sf[8]] = Sf[1], CC[Sf[9]] = Sf[1], CC[Sf[7]] = -Sf[2]), CC[Sf[3]] = Sf[1]; CC[Sf[3]] < CC[Sf[4]]; CC[Sf[3]]++)
        if (CC[-Sf[6]] = CC[Sf[5]].indexOf(CC[Sf[0]][CC[Sf[3]]]), CC[-Sf[6]] !== -Sf[2])
          if (CC[Sf[7]] < Sf[1]) CC[Sf[7]] = CC[-Sf[6]];
          else {
            Rf(CC[Sf[7]] += CC[-Sf[6]] * Sf[27], CC[Sf[8]] |= CC[Sf[7]] << CC[Sf[9]], CC[Sf[9]] += (CC[Sf[7]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
            do {
              Rf(CC[Sf[10]].push(CC[Sf[8]] & Sf[11]), CC[Sf[8]] >>= Sf[3], CC[Sf[9]] -= Sf[3])
            } while (CC[Sf[9]] > Sf[24]);
            CC[Sf[7]] = -Sf[2]
          } return CC[Sf[7]] > -Sf[2] && CC[Sf[10]].push((CC[Sf[8]] | CC[Sf[7]] << CC[Sf[9]]) & Sf[11]), Vf(CC[Sf[10]])
    }

    function Wf(...CC) {
      return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = Pf(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
    }

    function Vf(...CC) {
      return CC[Sf[12]] = Sf[2], typeof HU !== Sf[16] && HU ? (new HU).decode(new RU(CC[Sf[1]])) : typeof OU !== Sf[16] && OU ? OU.from(CC[Sf[1]]).toString("utf-8") : ZU(CC[Sf[1]])
    }

    function af(...CC) {
      function FC(CC) {
        var FC, zC, IC, wC, cC, gC, yC;
        for (Rf(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = Sf[1], cC = Sf[1], gC = -Sf[2]), yC = Sf[1]; yC < zC; yC++) {
          var kC = 'cCnxHPoRJ?B:qwa10*W@^9v/;yAhDml6N#p}j<8.g3i5$`UFI%|Q{>K!]r2"[zf+=EL&4_u(kd7~,)XbYOsSGtTVZeM'.indexOf(FC[yC]);
          if (kC !== -Sf[2])
            if (gC < Sf[1]) gC = kC;
            else {
              Rf(gC += kC * Sf[27], wC |= gC << cC, cC += (gC & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
              do {
                Rf(IC.push(wC & Sf[11]), wC >>= Sf[3], cC -= Sf[3])
              } while (cC > Sf[24]);
              gC = -Sf[2]
            }
        }
        return gC > -Sf[2] && IC.push((wC | gC << cC) & Sf[11]), Vf(IC)
      }
      if (CC[Sf[12]] = Sf[14], CC[Sf[1]] === function(...CC) {
          return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = FC(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
        }(87) + Sf[44]) return CC[Sf[2]] + CC[Sf[18]]
    }

    function Hf() {}

    function Rf() {
      Rf = function() {}
    }

    function Of(CC) {
      const FC = [];
      for (const zC of Object.keys(CC)) {
        const IC = CC[zC];
        for (const CC of Object.keys(IC)) FC.push({
          Dz: zC,
          name: CC,
          ...IC[CC]
        })
      }
      return FC
    }

    function bf(CC) {
      const FC = {};
      for (const cC of CC) {
        var zC, IC, wC;
        FC[cC.Dz] || (FC[cC.Dz] = {}), FC[cC.Dz][cC.name] = {
          icon: cC.icon,
          level: cC.level,
          displayName: null !== (zC = cC.displayName) && void 0 !== zC ? zC : null,
          endTick: null !== (IC = cC.endTick) && void 0 !== IC ? IC : null,
          showInNametag: null === (wC = cC.showInNametag) || void 0 === wC || wC
        }
      }
      return FC
    }
    Rf(ff = {}, Uf = ["0h>f&|L9", '>5A_K]rq*oq`9Ti%s56_]i9@VW[i1+A"', "X?P<xffW=XBS#i5j0G7u}", "0aFXS;N9Ld4<%2Gpt),(Q|WdJ13<5,FjMxx+!?p&PVK+!4ELF9", "$GbpnGs", "QaKkJiIUMo2_N,A}L.i8KBXqNN", "Bx<V]PHNPN`j!z~SVhnA=cZde4}x%H%GNd9.xws", "%:=p!G,9~hk~=;XN", '%)<V.wP2}hJ+eGN0*c3bYZ.>ehd)7:OF"9', "MhfcAx/5&V(j5:ue?P(XDfF2", "F5s67V`1l]1K+)>LqGS(Vos", "KyycEyGK6|C", "cpL.`;AD+|PxB2DdMcEl)Pb1bdy82&rmAE6.}7@9", "l||D0Vf7JxO>]z9~eEE1L", 'bhyV1B4D+XqKf?!"D}cMKW2eRHy+%?SpEVFXifh92a*3IF7}<mGpyWbS3j{', "{);baY=uxDA.!i<ptmOlvW(5da4mt>pbsZ0<TY_ly|:tf4.", "UEwXWZ87Zo8+rC9mtm7u6;DW/j}WS%:%nG/tJERUW;9<V?>p0}hcv_NHEHQL9", '@h7X/69K`NsEV"f"z.Cbk=5Z[XKoJ0m7?X0<lxQZy$?~I<gFTe2', "W:*=3]gZn3fMa)9>mE8}P7Ddy1;", "|)~6%E/Pn4]S9C4}_PS<oi(u8;40a%3N4.Vl$C[^/j3.hCubF.<V3Ys", 'xyeb(Ef.}L6hFa?B3GEbHyd^rLHFVG=05!?0sZvv2KTYw4I"<x(0},&Hmjk', "^t*:M|EuSC)WX<8}qnHlt8Q>^KlHvi&0pEfIuR9Nrx,f{?5BZ5VlPV3HT[|", '<eMf8qnvHdtQ?yE%Enr.u=wwY5~8^,VUj}nl^8CdzCB4)Ye"?p5f!z;HzaVd9', "Z![V$y[~)[8^P2h>", 'WV0bn_6le;??">`S[Px8s</ZO[@9a4aj', '":M:;Z6K~Wq$M<~S`5rVMfT7>X6wo<,P~7KXS_Z=}j.jeH0LaZ9', "`Cu8{TV7e4C", "JPbfxfb&LX|;WH4Bjcnlet]9Ux.hPIeB(Vz(>ErSj|qM`G9pJE)ANYsW6X", "jc9u[B6vV[R>M+", "{p*k7E[dQNvLR~3", "cc_(v?e~Md#ik;C>[7oV%V|9", 'D?bA{wj2&5z3f"q~gDc(??pUM4S;9TVU]|Z+{ws', "?7C1;Z/7~L#i7;@b~C|VD].Z.", ':nqloZxZn1c^"yX', "Qc.64Yk5CxIz9F+%X:AM/:5Wgj}yV{VkoLrVt>lU@jBA<aWkz.YD", '|jyt/v1H_j@>5:17&kOkA&Q[cNO#/>:"ws', ")CycL8/OKa", 'V5aX|CDi;hKo4&%G[GUV$PRlXhpw1"XdGaR}lCQ[xDt^,)E"4}?..w.dfj', "%X6Vm*:|SCo804,kxtRp4yAuxD/MYGX", "^hV?l>[f54q^N4s>Idv=P?s", "Tn?.G__l6d;`m%^B", ":4Q=2P>=2Xu<s:KuvxB.~;(5&deyoatdPEAMS;Yd?dYq~<mS_o,bp:s", "+EyV8>dWDHop#z!}cG}_(Ek5L|hK$G*7", "{Vmkswf5RWp4H>6~2?*:Q=VdMx~HFa~ec7v?5>@U<jdwaa+GnE}_073NdCY", '2`bfM|Nv<j%)a23"`V1+.<kODW}', ".+bp_xu~UW^i9", "_37X=iFW@[=+`<UBRBK?YG72uKw+T)", 'zy:.1oRw_h%yx"Pd|VjpT,_b`W7ka4+G/s', 'kbA_/=)NCDT"&^~SHCsXAC!q2V4zNYueOs', 'S}1A":u=$5>wei+u%L:?|C/~MorZ~0;e?:2', "Qam+YE_K+", "Z.V8dqqUDWU4=,ldoX2", '"ZI],%X_Ka/&UFJBNZmknM]9J3vq3Y8%,t~?#P#b9$*C2I', "1h+b>EdZXj4<F>QPsC5p=Z{S$N:SA&s>ehFcn?;bJ`?", '7:x=;WeW+XHLB}A"|XHpF', "j:5bR6Ai6K1t!4t}v.:=n{Edr4e", "?}O=N,qU!j4j!2", '>bCMh<H1)5rZt>Pu&i.6tx;UF|$M}2"eom]ksPn|lA/&$?H', "SVQ8=oEZ[X:S;z.GijEAF8uuhK*D8;^7Ys", "lEDV~v>uDh/M[<5jP)(?`:@b&dDEcW>~hm[.wnXKIN@i@2", ",4%pz*?l!D$oPHuLr1dM!{=2L5{=]zPu]mrVG7:HiN", "~jT1.O770hwCE;M06yq=>vwUA4+z9", 'c)~VR|^W1Vbwc)6u)Kp.^];Hoj?~+B)"3?Xc,YKq%[J~]zP>', "^xc<dYZuAxyx!zG~RyvVpS>^.", "wi|.t]~=P|o^(0TPd|;M0:&U,5o8iHh>", "3mY(Bt%~)", ">E+l|Zkdn3Iw]ihmNf1A(tD>f4..oad7*xJAC1<un$X<Ea6~Im+YvK&S*a!", "t3ip|C_cw5U~9", "&)Q8]Pf~9a2H3YBp*s", "kZ/.nGudj|s2R^=k^ccD~,O=&VzD+,s>{X7u5", '"!}c=oi.TX*d!4|SOk(?DxYWb;jj}?L0W)X0{yrR8D', "X|vVl1/EJ4r(/a9myc2", "iVZt;Z{moH(~c%$~k}jAk7UH`V_M4IbeB.K+", "Z7m6vE@SYXkq,4U%EVDu/*8WR[]tx&Wk", 'nc}_3]Gl?X"cy0@kJL~VWT[~OWjP(0M}R4EI', "3GEM_YNHH$cd>,VUKXVl}tB9I", "I:p+/6,|xd_1W{h~ypIA!zVu,5OCD)9!~h%+5", "SPhc1<hH!DqS;idk)?iX", 'Whg(@:aqy$FLTaY0EEPbt]!SxDV8]zy70ZV8uvhc)|FE"&IGrs', '1h}_BzvN4${;;4>%*E*kCZ9"za?8~:xLB|)', 'y|5]{wZZ0j0jO&rk0:Bt}R87[1"', "sCqAa8Gqu$[+^S:%Nf@?BStH~L.{@%B%r;qp[B31EH|86GDd{7>AYTU9", '"h".GRxW34s.Kzf"z;8}F=zW9$duhy]Pixn8",>2u`"', "8hxXT;|b,[`cYHHjM.[X3qo=)", "Qjv8v_EdpCwDxH~eZEdMd*}On`", "jC}(^=s", "FaQp;Bh9v$pw44rUp7BtCC&l/Hx3h>17s5#(K]F2", "=?!%Lk8n", "TP0M&|H9", "K.#D", "@V{T(k1sHd:^Sn", "+iEX8`#BqFR2Gn", 'ff"T8`/M&iA0gT', "z8EzhkANJGr:Pn", "PVQ0q:#B/iAFan", "Pq9T@CNmiqt", "^a`cLxQg", "(yT:[>a9", "0h70wnU9", "6hbvm", "W23wj&QB", "<Y;<5!ne", "CA3M>", "7R|J.G`d.cSeKG/~", "JEaK+cp5AMX46M$7", "tR;k1_c{xtll8WE>", "zEP4HwO*l=B?W/RE", "4G`_mQ`smDHw,wJ", 'N:?,";?b', "X^0o0", "]3b_,?Z6", "Y?Eo$T&6", "#_48k", "Y?EoGUH6", "|HwCD", "kc^8O3Tb", ">}rqUU@b", "fs_jir0M", "*D%d@w3M", "*H=L", "g3]gv5~8gw", "g35PV[Z6", "gc=8", "JA#BsZ36", "gcjC"]), Rf(aU = function(...CC) {
      Rf(CC[Sf[12]] = Sf[1], CC[-Sf[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], CC[Sf[13]] = Sf[17], CC[Sf[4]] = []);
      try {
        Rf(CC[Sf[13]] = Object, CC[Sf[4]][Sf[26]]("".__proto__.constructor.name))
      } catch (Uf) {}
      CC: for (CC[Sf[14]] = Sf[1]; CC[Sf[14]] < CC[-Sf[15]][Sf[12]]; CC[Sf[14]]++) try {
        for (CC[Sf[13]] = CC[-Sf[15]][CC[Sf[14]]](), CC[Sf[10]] = Sf[1]; CC[Sf[10]] < CC[Sf[4]][Sf[12]]; CC[Sf[10]]++)
          if (typeof CC[Sf[13]][CC[Sf[4]][CC[Sf[10]]]] === Sf[16]) continue CC;
        return CC[Sf[13]]
      } catch (Uf) {}
      return CC[Sf[13]] || this
    }() || {}, HU = aU.TextDecoder, RU = aU.Uint8Array, OU = aU[Sf[73]], bU = aU.String || String, xU = aU.Array || Array, ZU = function(...CC) {
      return Rf(CC[Sf[12]] = Sf[1], CC[Sf[0]] = new xU(Sf[59]), CC[Sf[4]] = bU[Sf[23]] || bU.fromCharCode, CC[Sf[18]] = []),
        function(...FC) {
          for (Rf(FC[Sf[12]] = Sf[2], FC[Sf[21]] = Sf[17], FC[Sf[18]] = Sf[17], FC[-Sf[20]] = FC[Sf[1]][Sf[12]], CC[Sf[18]][Sf[12]] = Sf[1]), FC[Sf[19]] = Sf[1]; FC[Sf[19]] < FC[-Sf[20]];) Rf(FC[Sf[18]] = FC[Sf[1]][FC[Sf[19]]++], FC[Sf[18]] <= Sf[57] ? FC[Sf[21]] = FC[Sf[18]] : FC[Sf[18]] <= 223 ? FC[Sf[21]] = (FC[Sf[18]] & Sf[58]) << Sf[9] | FC[Sf[1]][FC[Sf[19]]++] & Sf[22] : FC[Sf[18]] <= 239 ? FC[Sf[21]] = (FC[Sf[18]] & Sf[51]) << Sf[25] | (FC[Sf[1]][FC[Sf[19]]++] & Sf[22]) << Sf[9] | FC[Sf[1]][FC[Sf[19]]++] & Sf[22] : bU[Sf[23]] ? FC[Sf[21]] = (FC[Sf[18]] & Sf[24]) << Sf[46] | (FC[Sf[1]][FC[Sf[19]]++] & Sf[22]) << Sf[25] | (FC[Sf[1]][FC[Sf[19]]++] & Sf[22]) << Sf[9] | FC[Sf[1]][FC[Sf[19]]++] & Sf[22] : (FC[Sf[21]] = Sf[22], FC[Sf[19]] += Sf[14]), CC[Sf[18]][Sf[26]](CC[Sf[0]][FC[Sf[21]]] || (CC[Sf[0]][FC[Sf[21]]] = CC[Sf[4]](FC[Sf[21]]))));
          return CC[Sf[18]].join("")
        }
    }()), Wf(Sf[29]) in Hf && function(...CC) {
      Rf(CC[Sf[12]] = Sf[1], CC[-Sf[68]] = function(...CC) {
        function FC(...CC) {
          return CC[Sf[12]] = Sf[2], yC(cC(vC(CC[Sf[1]])))
        }

        function zC(...CC) {
          return CC[Sf[12]] = Sf[18], yC(gC(vC(CC[Sf[1]]), vC(CC[Sf[2]])))
        }

        function IC(...CC) {
          return CC[Sf[12]] = Sf[18], kC(gC(vC(CC[Sf[1]]), vC(CC[Sf[2]])))
        }

        function wC(...CC) {
          return CC[Sf[12]] = Sf[14], GC(gC(vC(CC[Sf[1]]), vC(CC[Sf[2]])), CC[Sf[18]])
        }

        function cC(...CC) {
          return CC[Sf[12]] = Sf[2], nC(PC(pC(CC[Sf[1]]), CC[Sf[1]].length * Sf[3]))
        }

        function gC(...CC) {
          function FC(...CC) {
            for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[21]] = 'szgnkBUKha(NRm#8A;$29|S4j)I"M6>Fel{wt3Qi,[r/vqE=*cobCuG`:V5%?]D1^fLPH<WXx&Jy}_ZO@+07pd!.YT~', CC[Sf[37]] = "" + (CC[Sf[1]] || ""), CC[Sf[39]] = CC[Sf[37]].length, CC[Sf[19]] = [], CC[Sf[41]] = Sf[1], CC[Sf[42]] = Sf[1], CC[Sf[24]] = -Sf[2]), CC[-Sf[38]] = Sf[1]; CC[-Sf[38]] < CC[Sf[39]]; CC[-Sf[38]]++)
              if (CC[Sf[40]] = CC[Sf[21]].indexOf(CC[Sf[37]][CC[-Sf[38]]]), CC[Sf[40]] !== -Sf[2])
                if (CC[Sf[24]] < Sf[1]) CC[Sf[24]] = CC[Sf[40]];
                else {
                  Rf(CC[Sf[24]] += CC[Sf[40]] * Sf[27], CC[Sf[41]] |= CC[Sf[24]] << CC[Sf[42]], CC[Sf[42]] += (CC[Sf[24]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
                  do {
                    Rf(CC[Sf[19]].push(CC[Sf[41]] & Sf[11]), CC[Sf[41]] >>= Sf[3], CC[Sf[42]] -= Sf[3])
                  } while (CC[Sf[42]] > Sf[24]);
                  CC[Sf[24]] = -Sf[2]
                } return CC[Sf[24]] > -Sf[2] && CC[Sf[19]].push((CC[Sf[41]] | CC[Sf[24]] << CC[Sf[42]]) & Sf[11]), Vf(CC[Sf[19]])
          }

          function zC(...CC) {
            return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = FC(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
          }
          CC[Sf[12]] = Sf[18], CC[Sf[18]] = pC(CC[Sf[1]]), CC[Sf[18]].length > Sf[43] && (CC[Sf[18]] = PC(CC[Sf[18]], CC[Sf[1]].length * Sf[3]));
          var IC = Array(Sf[43]),
            wC = Array(Sf[43]);
          for (CC[Sf[14]] = Sf[1]; CC[Sf[14]] < Sf[43]; CC[Sf[14]]++) Rf(IC[CC[Sf[14]]] = 909522486 ^ CC[Sf[18]][CC[Sf[14]]], wC[CC[Sf[14]]] = 1549556828 ^ CC[Sf[18]][CC[Sf[14]]]);
          return CC[Sf[10]] = PC(IC.concat(pC(CC[Sf[2]])), Sf[45] + CC[Sf[2]].length * Sf[3]), nC(PC(wC.concat(CC[Sf[10]]), af(zC(96) + Sf[44], Sf[45], 256)))
        }

        function yC(...FC) {
          function zC(...CC) {
            for (Rf(CC[Sf[12]] = Sf[2], CC[-Sf[47]] = '[BeqgEiXfbdhAcnQKmSRL*T:.>u<tP|CWl5$&H7`;Dr(}"x%2_^vZMNI049sp~/zjY?,!V]w)oU+@1G{kOaJ38Fy=#6', CC[-Sf[46]] = "" + (CC[Sf[1]] || ""), CC[Sf[14]] = CC[-Sf[46]].length, CC[Sf[10]] = [], CC[Sf[8]] = Sf[1], CC[Sf[48]] = Sf[1], CC[Sf[7]] = -Sf[2]), CC[-Sf[39]] = Sf[1]; CC[-Sf[39]] < CC[Sf[14]]; CC[-Sf[39]]++)
              if (CC[Sf[40]] = CC[-Sf[47]].indexOf(CC[-Sf[46]][CC[-Sf[39]]]), CC[Sf[40]] !== -Sf[2])
                if (CC[Sf[7]] < Sf[1]) CC[Sf[7]] = CC[Sf[40]];
                else {
                  Rf(CC[Sf[7]] += CC[Sf[40]] * Sf[27], CC[Sf[8]] |= CC[Sf[7]] << CC[Sf[48]], CC[Sf[48]] += (CC[Sf[7]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
                  do {
                    Rf(CC[Sf[10]].push(CC[Sf[8]] & Sf[11]), CC[Sf[8]] >>= Sf[3], CC[Sf[48]] -= Sf[3])
                  } while (CC[Sf[48]] > Sf[24]);
                  CC[Sf[7]] = -Sf[2]
                } return CC[Sf[7]] > -Sf[2] && CC[Sf[10]].push((CC[Sf[8]] | CC[Sf[7]] << CC[Sf[48]]) & Sf[11]), Vf(CC[Sf[10]])
          }

          function IC(CC) {
            return typeof ff[CC] === Sf[16] ? ff[CC] = zC(Uf[CC]) : ff[CC]
          }
          FC[Sf[12]] = Sf[2];
          try {
            CC[Sf[19]]
          } catch (wC) {
            CC[Sf[19]] = Sf[1]
          }
          for (Rf(FC[Sf[2]] = CC[Sf[19]] ? Wf(97) + Wf(98) + IC(99) : IC(100) + IC(101) + IC(102), FC[Sf[50]] = "", FC[-Sf[49]] = Sf[17]), FC[Sf[10]] = Sf[1]; FC[Sf[10]] < FC[Sf[1]].length; FC[Sf[10]]++) Rf(FC[-Sf[49]] = FC[Sf[1]].charCodeAt(FC[Sf[10]]), FC[Sf[50]] += FC[Sf[2]].charAt(FC[-Sf[49]] >>> Sf[10] & Sf[51]) + FC[Sf[2]].charAt(FC[-Sf[49]] & Sf[51]));
          return FC[Sf[50]]
        }

        function kC(FC) {
          var zC, IC, wC, cC;

          function gC(...CC) {
            for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[2]] = 'ABrOCJRYkDvj6VeM/hnq=]TN5*9~1Kp74xsPQz>%d{SEHFo@GW^ab2uy(cgl,<Itm.8;f}$_ZLUX)!?#w+[|`:&"03i', CC[Sf[18]] = "" + (CC[Sf[1]] || ""), CC[Sf[4]] = CC[Sf[18]].length, CC[Sf[19]] = [], CC[Sf[53]] = Sf[1], CC[Sf[48]] = Sf[1], CC[Sf[7]] = -Sf[2]), CC[-Sf[52]] = Sf[1]; CC[-Sf[52]] < CC[Sf[4]]; CC[-Sf[52]]++)
              if (CC[Sf[40]] = CC[Sf[2]].indexOf(CC[Sf[18]][CC[-Sf[52]]]), CC[Sf[40]] !== -Sf[2])
                if (CC[Sf[7]] < Sf[1]) CC[Sf[7]] = CC[Sf[40]];
                else {
                  Rf(CC[Sf[7]] += CC[Sf[40]] * Sf[27], CC[Sf[53]] |= CC[Sf[7]] << CC[Sf[48]], CC[Sf[48]] += (CC[Sf[7]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
                  do {
                    Rf(CC[Sf[19]].push(CC[Sf[53]] & Sf[11]), CC[Sf[53]] >>= Sf[3], CC[Sf[48]] -= Sf[3])
                  } while (CC[Sf[48]] > Sf[24]);
                  CC[Sf[7]] = -Sf[2]
                } return CC[Sf[7]] > -Sf[2] && CC[Sf[19]].push((CC[Sf[53]] | CC[Sf[7]] << CC[Sf[48]]) & Sf[11]), Vf(CC[Sf[19]])
          }

          function yC(...CC) {
            return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = gC(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
          }
          try {
            CC[Sf[2]]
          } catch (kC) {
            CC[Sf[2]] = ""
          }
          for (Rf(zC = yC(Sf[36]) + yC(104) + yC(105) + yC(106) + yC(107), IC = "", wC = FC.length), cC = Sf[1]; cC < wC; cC += Sf[14]) {
            var GC, vC = FC.charCodeAt(cC) << Sf[43] | (cC + Sf[2] < wC ? FC.charCodeAt(cC + Sf[2]) << Sf[3] : Sf[1]) | (cC + Sf[18] < wC ? FC.charCodeAt(cC + Sf[18]) : Sf[1]);
            for (GC = Sf[1]; GC < Sf[10]; GC++) cC * Sf[3] + GC * Sf[9] > FC.length * Sf[3] ? IC += CC[Sf[2]] : IC += zC.charAt(vC >>> Sf[9] * (Sf[14] - GC) & Sf[22])
          }
          return IC
        }

        function GC(...CC) {
          var FC, zC, IC, wC;
          for (Rf(CC[Sf[12]] = Sf[18], CC[Sf[18]] = CC[Sf[2]].length, CC[Sf[36]] = Array()), CC[Sf[10]] = Array(Math.ceil(CC[Sf[1]].length / Sf[18])), FC = Sf[1]; FC < CC[Sf[10]].length; FC++) CC[Sf[10]][FC] = CC[Sf[1]].charCodeAt(FC * Sf[18]) << Sf[3] | CC[Sf[1]].charCodeAt(FC * Sf[18] + Sf[2]);
          for (; CC[Sf[10]].length > Sf[1];) {
            for (Rf(wC = Array(), IC = Sf[1]), FC = Sf[1]; FC < CC[Sf[10]].length; FC++) Rf(IC = (IC << Sf[43]) + CC[Sf[10]][FC], zC = Math.floor(IC / CC[Sf[18]]), IC -= zC * CC[Sf[18]]), (wC.length > Sf[1] || zC > Sf[1]) && (wC[wC.length] = zC);
            Rf(CC[Sf[36]][CC[Sf[36]].length] = IC, CC[Sf[10]] = wC)
          }
          for (CC[-Sf[54]] = "", FC = CC[Sf[36]].length - Sf[2]; FC >= Sf[1]; FC--) CC[-Sf[54]] += CC[Sf[2]].charAt(CC[Sf[36]][FC]);
          for (CC[Sf[9]] = Math.ceil(CC[Sf[1]].length * Sf[3] / (Math.log(CC[Sf[2]].length) / Math.log(Sf[18]))), FC = CC[-Sf[54]].length; FC < CC[Sf[9]]; FC++) CC[-Sf[54]] = CC[Sf[2]][Sf[1]] + CC[-Sf[54]];
          return CC[-Sf[54]]
        }

        function vC(...CC) {
          var FC, zC;
          for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[2]] = "", CC[Sf[55]] = -Sf[2]); ++CC[Sf[55]] < CC[Sf[1]].length;) Rf(FC = CC[Sf[1]].charCodeAt(CC[Sf[55]]), zC = CC[Sf[55]] + Sf[2] < CC[Sf[1]].length ? CC[Sf[1]].charCodeAt(CC[Sf[55]] + Sf[2]) : Sf[1]), 55296 <= FC && FC <= 56319 && 56320 <= zC && zC <= 57343 && Rf(FC = 65536 + ((FC & Sf[56]) << Sf[64]) + (zC & Sf[56]), CC[Sf[55]]++), FC <= Sf[57] ? CC[Sf[2]] += String.fromCharCode(FC) : FC <= 2047 ? CC[Sf[2]] += String.fromCharCode(192 | FC >>> Sf[9] & Sf[58], Sf[59] | FC & Sf[22]) : FC <= Sf[67] ? CC[Sf[2]] += String.fromCharCode(224 | FC >>> Sf[25] & Sf[51], Sf[59] | FC >>> Sf[9] & Sf[22], Sf[59] | FC & Sf[22]) : FC <= 2097151 && (CC[Sf[2]] += String.fromCharCode(240 | FC >>> Sf[46] & Sf[24], Sf[59] | FC >>> Sf[25] & Sf[22], Sf[59] | FC >>> Sf[9] & Sf[22], Sf[59] | FC & Sf[22]));
          return CC[Sf[2]]
        }

        function pC(...CC) {
          for (Rf(CC[Sf[12]] = Sf[2], CC[-Sf[61]] = Array(CC[Sf[1]].length >> Sf[18])), CC[Sf[18]] = Sf[1]; CC[Sf[18]] < CC[-Sf[61]].length; CC[Sf[18]]++) CC[-Sf[61]][CC[Sf[18]]] = Sf[1];
          for (CC[Sf[18]] = Sf[1]; CC[Sf[18]] < CC[Sf[1]].length * Sf[3]; CC[Sf[18]] += Sf[3]) CC[-Sf[61]][CC[Sf[18]] >> Sf[53]] |= (CC[Sf[1]].charCodeAt(CC[Sf[18]] / Sf[3]) & Sf[11]) << Sf[63] - CC[Sf[18]] % Sf[62];
          return CC[-Sf[61]]
        }

        function nC(...CC) {
          for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[2]] = ""), CC[Sf[18]] = Sf[1]; CC[Sf[18]] < CC[Sf[1]].length * Sf[62]; CC[Sf[18]] += Sf[3]) CC[Sf[2]] += String.fromCharCode(CC[Sf[1]][CC[Sf[18]] >> Sf[53]] >>> Sf[63] - CC[Sf[18]] % Sf[62] & Sf[11]);
          return CC[Sf[2]]
        }

        function MC(CC, FC) {
          return CC >>> FC | CC << Sf[62] - FC
        }

        function NC(...CC) {
          return CC[Sf[12]] = Sf[18], CC[Sf[1]] >>> CC[Sf[2]]
        }

        function iC(CC, FC, zC) {
          return CC & FC ^ ~CC & zC
        }

        function tC(...CC) {
          return CC[Sf[12]] = Sf[14], CC[Sf[1]] & CC[Sf[2]] ^ CC[Sf[1]] & CC[Sf[18]] ^ CC[Sf[2]] & CC[Sf[18]]
        }

        function JC(...CC) {
          return CC[Sf[12]] = Sf[2], MC(CC[Sf[1]], Sf[18]) ^ MC(CC[Sf[1]], Sf[30]) ^ MC(CC[Sf[1]], 22)
        }

        function fC(...CC) {
          return CC[Sf[12]] = Sf[2], MC(CC[Sf[1]], Sf[9]) ^ MC(CC[Sf[1]], 11) ^ MC(CC[Sf[1]], 25)
        }

        function UC(...CC) {
          return CC[Sf[12]] = Sf[2], MC(CC[Sf[1]], Sf[24]) ^ MC(CC[Sf[1]], Sf[46]) ^ NC(CC[Sf[1]], Sf[14])
        }

        function SC(...CC) {
          return CC[Sf[12]] = Sf[2], MC(CC[Sf[1]], 17) ^ MC(CC[Sf[1]], Sf[65]) ^ NC(CC[Sf[1]], Sf[64])
        }

        function PC(...FC) {
          var zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC;
          for (Rf(FC[Sf[12]] = Sf[18], FC[Sf[18]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), FC[Sf[0]] = new Array(Sf[66])), Rf(FC[Sf[1]][FC[Sf[2]] >> Sf[53]] |= Sf[59] << Sf[63] - FC[Sf[2]] % Sf[62], FC[Sf[1]][(FC[Sf[2]] + Sf[66] >> Sf[69] << Sf[10]) + Sf[51]] = FC[Sf[2]]), vC = Sf[1]; vC < FC[Sf[1]].length; vC += Sf[43]) {
            for (Rf(zC = FC[Sf[18]][Sf[1]], IC = FC[Sf[18]][Sf[2]], wC = FC[Sf[18]][Sf[18]], cC = FC[Sf[18]][Sf[14]], gC = FC[Sf[18]][Sf[10]], yC = FC[Sf[18]][Sf[53]], kC = FC[Sf[18]][Sf[9]], GC = FC[Sf[18]][Sf[24]]), pC = Sf[1]; pC < Sf[66]; pC++) Rf(FC[Sf[0]][pC] = pC < Sf[43] ? FC[Sf[1]][pC + vC] : WC(WC(WC(SC(FC[Sf[0]][pC - Sf[18]]), FC[Sf[0]][pC - Sf[24]]), UC(FC[Sf[0]][pC - Sf[51]])), FC[Sf[0]][pC - Sf[43]]), nC = WC(WC(WC(WC(GC, fC(gC)), iC(gC, yC, kC)), CC[Sf[48]][pC]), FC[Sf[0]][pC]), MC = WC(JC(zC), tC(zC, IC, wC)), GC = kC, kC = yC, yC = gC, gC = WC(cC, nC), cC = wC, wC = IC, IC = zC, zC = WC(nC, MC));
            Rf(FC[Sf[18]][Sf[1]] = WC(zC, FC[Sf[18]][Sf[1]]), FC[Sf[18]][Sf[2]] = WC(IC, FC[Sf[18]][Sf[2]]), FC[Sf[18]][Sf[18]] = WC(wC, FC[Sf[18]][Sf[18]]), FC[Sf[18]][Sf[14]] = WC(cC, FC[Sf[18]][Sf[14]]), FC[Sf[18]][Sf[10]] = WC(gC, FC[Sf[18]][Sf[10]]), FC[Sf[18]][Sf[53]] = WC(yC, FC[Sf[18]][Sf[53]]), FC[Sf[18]][Sf[9]] = WC(kC, FC[Sf[18]][Sf[9]]), FC[Sf[18]][Sf[24]] = WC(GC, FC[Sf[18]][Sf[24]]))
          }
          return FC[Sf[18]]
        }

        function WC(CC, FC) {
          var zC = (CC & Sf[67]) + (FC & Sf[67]);
          return (CC >> Sf[43]) + (FC >> Sf[43]) + (zC >> Sf[43]) << Sf[43] | zC & Sf[67]
        }
        return Rf(CC[Sf[12]] = Sf[1], CC[Sf[19]] = Sf[1], CC[Sf[2]] = ""), CC[Sf[48]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
          hex: FC,
          b64: IC,
          any: wC,
          hex_hmac: zC,
          b64_hmac: IC,
          any_hmac: wC
        }
      }(), console.log(CC[-Sf[68]]))
    }(), Jf = (...CC) => {
      function FC(...CC) {
        for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[2]] = '1b6:dORW8PCI~j]cfetKHw&pyLD0,kSgo)V"iY2hv9F>{uZ@rql^#U_Tn}*/3+A`QsGEmX%?N;x=$B[(5z|4M7!J.<a', CC[Sf[0]] = "" + (CC[Sf[1]] || ""), CC[Sf[4]] = CC[Sf[0]].length, CC[Sf[19]] = [], CC[Sf[53]] = Sf[1], CC[Sf[9]] = Sf[1], CC[Sf[70]] = -Sf[2]), CC[Sf[32]] = Sf[1]; CC[Sf[32]] < CC[Sf[4]]; CC[Sf[32]]++)
          if (CC[Sf[69]] = CC[Sf[2]].indexOf(CC[Sf[0]][CC[Sf[32]]]), CC[Sf[69]] !== -Sf[2])
            if (CC[Sf[70]] < Sf[1]) CC[Sf[70]] = CC[Sf[69]];
            else {
              Rf(CC[Sf[70]] += CC[Sf[69]] * Sf[27], CC[Sf[53]] |= CC[Sf[70]] << CC[Sf[9]], CC[Sf[9]] += (CC[Sf[70]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
              do {
                Rf(CC[Sf[19]].push(CC[Sf[53]] & Sf[11]), CC[Sf[53]] >>= Sf[3], CC[Sf[9]] -= Sf[3])
              } while (CC[Sf[9]] > Sf[24]);
              CC[Sf[70]] = -Sf[2]
            } return CC[Sf[70]] > -Sf[2] && CC[Sf[19]].push((CC[Sf[53]] | CC[Sf[70]] << CC[Sf[9]]) & Sf[11]), Vf(CC[Sf[19]])
      }

      function zC(...CC) {
        return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = FC(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
      }
      CC[Sf[12]] = Sf[2], zC(108) in Hf && function(...CC) {
        Rf(CC[Sf[12]] = Sf[1], CC[Sf[36]] = function(...CC) {
          for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[21]] = CC[Sf[1]].length, CC[Sf[72]] = [], CC[Sf[4]] = Sf[1]), CC[Sf[71]] = Sf[1]; CC[Sf[71]] < CC[Sf[21]]; CC[Sf[71]]++) CC[Sf[72]].push(CC[Sf[71]] !== Sf[1] && CC[Sf[1]][CC[Sf[71]]] > CC[Sf[1]][CC[Sf[71]] - Sf[2]] ? CC[Sf[72]][CC[Sf[71]] - Sf[2]] + Sf[2] : Sf[2]);
          for (CC[Sf[13]] = CC[Sf[21]] - Sf[2]; CC[Sf[13]] >= Sf[1]; CC[Sf[13]]--) CC[Sf[13]] !== CC[Sf[21]] - Sf[2] && CC[Sf[1]][CC[Sf[13]]] > CC[Sf[1]][CC[Sf[13]] + Sf[2]] && (CC[Sf[72]][CC[Sf[13]]] = Math.max(CC[Sf[72]][CC[Sf[13]]], CC[Sf[72]][CC[Sf[13]] + Sf[2]] + Sf[2])), CC[Sf[4]] += CC[Sf[72]][CC[Sf[13]]];
          return CC[Sf[4]]
        }, console.log(CC[Sf[36]]))
      }();
      const IC = jt[Sf[73]][zC(Sf[78])](CC[Sf[1]][zC(Sf[79])], CC[Sf[1]][zC(Sf[80]) + zC(Sf[81])], CC[Sf[1]][zC(Sf[74]) + zC(Sf[75])]),
        wC = IC[zC(Sf[74]) + zC(Sf[75])] >= Sf[10] ? IC[zC(115) + zC(116)](Sf[1]) : Sf[76];
      if (wC === Sf[76] || !(0, tf.k)(wC)) {
        function kC(...CC) {
          for (Rf(CC[Sf[12]] = Sf[2], CC[Sf[2]] = 'WmM5Pe."Ld,A9X~H{`?ERfJ>Byn;0)/*ht@U]igYrqZKx[3kTj2VNIsQ<Cc&DFO8uol}1G^p|vb=S6w7%$#!(+4_z:a', CC[Sf[0]] = "" + (CC[Sf[1]] || ""), CC[Sf[4]] = CC[Sf[0]].length, CC[Sf[77]] = [], CC[Sf[53]] = Sf[1], CC[Sf[48]] = Sf[1], CC[Sf[7]] = -Sf[2]), CC[Sf[32]] = Sf[1]; CC[Sf[32]] < CC[Sf[4]]; CC[Sf[32]]++)
            if (CC[Sf[40]] = CC[Sf[2]].indexOf(CC[Sf[0]][CC[Sf[32]]]), CC[Sf[40]] !== -Sf[2])
              if (CC[Sf[7]] < Sf[1]) CC[Sf[7]] = CC[Sf[40]];
              else {
                Rf(CC[Sf[7]] += CC[Sf[40]] * Sf[27], CC[Sf[53]] |= CC[Sf[7]] << CC[Sf[48]], CC[Sf[48]] += (CC[Sf[7]] & Sf[28]) > Sf[29] ? Sf[30] : Sf[31]);
                do {
                  Rf(CC[Sf[77]].push(CC[Sf[53]] & Sf[11]), CC[Sf[53]] >>= Sf[3], CC[Sf[48]] -= Sf[3])
                } while (CC[Sf[48]] > Sf[24]);
                CC[Sf[7]] = -Sf[2]
              } return CC[Sf[7]] > -Sf[2] && CC[Sf[77]].push((CC[Sf[53]] | CC[Sf[7]] << CC[Sf[48]]) & Sf[11]), Vf(CC[Sf[77]])
        }

        function GC(...CC) {
          return CC[Sf[12]] = Sf[2], typeof ff[CC[Sf[1]]] === Sf[16] ? ff[CC[Sf[1]]] = kC(Uf[CC[Sf[1]]]) : ff[CC[Sf[1]]]
        }

        function vC(...CC) {
          Rf(CC[Sf[12]] = Sf[1], CC[Sf[21]] = function(...CC) {
            for (Rf(CC[Sf[12]] = Sf[2], CC[-Sf[71]] = CC[Sf[1]].length, CC[Sf[18]] = [], CC[-Sf[54]] = Sf[1], CC[Sf[10]] = Sf[1], CC[Sf[1]].sort(((CC, FC) => CC - FC))), CC[Sf[48]] = Sf[1]; CC[Sf[48]] < CC[-Sf[71]]; CC[Sf[48]]++)
              if (!(CC[Sf[48]] > Sf[1] && CC[Sf[1]][CC[Sf[48]]] === CC[Sf[1]][CC[Sf[48]] - Sf[2]]))
                for (Rf(CC[-Sf[54]] = CC[Sf[48]] + Sf[2], CC[Sf[10]] = CC[-Sf[71]] - Sf[2]); CC[-Sf[54]] < CC[Sf[10]];)
                  if (CC[Sf[1]][CC[Sf[48]]] + CC[Sf[1]][CC[-Sf[54]]] + CC[Sf[1]][CC[Sf[10]]] < Sf[1]) CC[-Sf[54]]++;
                  else if (CC[Sf[1]][CC[Sf[48]]] + CC[Sf[1]][CC[-Sf[54]]] + CC[Sf[1]][CC[Sf[10]]] > Sf[1]) CC[Sf[10]]--;
            else {
              for (CC[Sf[18]].push([CC[Sf[1]][CC[Sf[48]]], CC[Sf[1]][CC[-Sf[54]]], CC[Sf[1]][CC[Sf[10]]]]); CC[-Sf[54]] < CC[Sf[10]] && CC[Sf[1]][CC[-Sf[54]]] === CC[Sf[1]][CC[-Sf[54]] + Sf[2]];) CC[-Sf[54]]++;
              for (; CC[-Sf[54]] < CC[Sf[10]] && CC[Sf[1]][CC[Sf[10]]] === CC[Sf[1]][CC[Sf[10]] - Sf[2]];) CC[Sf[10]]--;
              Rf(CC[-Sf[54]]++, CC[Sf[10]]--)
            }
            return CC[Sf[18]]
          }, console.log(CC[Sf[21]]))
        }
        return GC(117) in Hf && vC(), {
          [GC(118) + GC(119)]: !1,
          [Sf[82]]: wC
        }
      }
      const cC = IC[zC(120)](Sf[10]),
        gC = jJ(wC) ? YJ(wC, cC) : cC,
        yC = jt[Sf[73]][zC(Sf[78])](gC[zC(Sf[79])], gC[zC(Sf[80]) + zC(Sf[81])], gC[zC(Sf[74]) + zC(Sf[75])]);
      return {
        [zC(121) + zC(122)]: !0,
        [Sf[82]]: wC,
        [zC(Sf[37]) + zC(124)]: yC
      }
    };
    class xf extends Error {
      constructor(CC) {
        super(`Unsupported recording format: header ${null!==CC&&void 0!==CC?CC:"missing"}, reading v${tf.d.join(", v")}`), this.older = void 0, this.older = (0, tf.g)(CC)
      }
    }
    const Zf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Ef = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Qf = ["itemName", "amount", "position", "size", "attributes"],
      Df = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      uf = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "mn", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      qf = ["selectedSlotIndex", "slots"],
      df = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function hf(CC) {
      return jt.jp.from(Uint8Array.from(CC))
    }

    function Tf(CC) {
      return Array.from(CC)
    }

    function Bf(CC, FC) {
      return {
        [CC]: {
          x: FC
        }
      }
    }

    function Xf(CC) {
      if (null === CC || "object" !== typeof CC || Array.isArray(CC)) return CC;
      const FC = Object.keys(CC);
      if (1 !== FC.length) return CC;
      const zC = CC[FC[0]];
      return null !== zC && "object" === typeof zC && !Array.isArray(zC) && "x" in zC ? zC.x : CC
    }

    function mf(CC, FC) {
      return {
        [CC]: FC
      }
    }

    function Lf(CC) {
      if (null === CC || "object" !== typeof CC || Array.isArray(CC)) return CC;
      const FC = Object.keys(CC);
      return 1 !== FC.length || "int" !== FC[0] && "double" !== FC[0] ? CC : CC[FC[0]]
    }

    function lf(CC, FC) {
      return void 0 === FC ? null : rt.has(CC) ? null === FC ? null : JSON.stringify(FC) : FC
    }

    function ef(CC, FC) {
      return null === FC && rt.has(CC) ? null : "string" === typeof FC && rt.has(CC) ? JSON.parse(FC) : FC
    }

    function sf(CC, FC, zC) {
      return (0, JF.C)(zC) ? null : Bf(CC, lf(FC, zC))
    }

    function jf(CC, FC) {
      return (0, JF.C)(FC) ? null : ef(CC, Xf(FC))
    }

    function Kf(CC) {
      const FC = {};
      for (const zC in CC) {
        const IC = CC[zC];
        FC[zC] = void 0 === IC ? null : IC
      }
      return FC
    }

    function Yf(CC) {
      const FC = {};
      for (const zC in CC) {
        const IC = CC[zC];
        null !== IC && void 0 !== IC && (FC[zC] = IC)
      }
      return FC
    }

    function rf(CC, FC) {
      return Object.prototype.hasOwnProperty.call(CC, FC)
    }

    function Af(CC, FC) {
      const zC = {};
      for (const IC in CC) {
        const wC = CC[IC];
        zC[IC] = FC(wC)
      }
      return zC
    }

    function of(CC, FC, zC) {
      const IC = [];
      for (let wC = 0; wC < FC.length; wC++) {
        const cC = FC[wC];
        rf(CC, cC) && IC.push({
          i: wC,
          v: zC(cC, CC[cC])
        })
      }
      return IC
    }

    function CU(CC, FC, zC) {
      const IC = {};
      for (const wC of CC) {
        const CC = FC[wC.i];
        void 0 !== CC ? IC[CC] = zC(CC, wC.v) : console.error(`Unknown Partial field index ${wC.i}`)
      }
      return IC
    }

    function FU(CC) {
      return Bf(IJ, of(CC, Df, ((CC, FC) => sf(WJ[CC], CC, FC))))
    }

    function zU(CC) {
      return (0, JF.C)(CC) ? null : CU(CC, Df, jf)
    }

    function IU(CC, FC) {
      return (0, JF.C)(FC) ? null : "mn" === CC ? FU(FC) : sf(PJ[CC], CC, FC)
    }

    function wU(CC, FC) {
      return (0, JF.C)(FC) ? null : "mn" === CC ? zU(Xf(FC)) : jf(CC, FC)
    }

    function cU(CC) {
      const {
        type: FC,
        ...zC
      } = CC, IC = {};
      for (const gC in zC) {
        const CC = zC[gC];
        IC[gC] = lf(gC, CC)
      }
      if ("chunkAdded" === FC || "chunkRemoved" === FC) IC.rle = hf(IC.rle);
      else if ("playSound" === FC) {
        const CC = IC.NF;
        IC.NF = (0, JF.C)(CC) ? null : Kf(CC)
      } else if ("customKillfeed" === FC) {
        var wC, cC;
        IC.killer = Kf(null !== (wC = IC.killer) && void 0 !== wC ? wC : {}), IC.victim = Kf(null !== (cC = IC.victim) && void 0 !== cC ? cC : {})
      }
      return {
        [FC]: IC
      }
    }

    function gU(CC) {
      const FC = Object.keys(CC)[0],
        zC = CC[FC],
        IC = {};
      for (const gC in zC) {
        const CC = zC[gC];
        IC[gC] = ef(gC, CC)
      }
      if ("chunkAdded" === FC || "chunkRemoved" === FC) IC.rle = Tf(IC.rle);
      else if ("playSound" === FC) {
        const CC = IC.NF;
        IC.NF = (0, JF.C)(CC) ? null : Yf(CC)
      } else if ("customKillfeed" === FC) {
        var wC, cC;
        IC.killer = Yf(null !== (wC = IC.killer) && void 0 !== wC ? wC : {}), IC.victim = Yf(null !== (cC = IC.victim) && void 0 !== cC ? cC : {})
      } else "animateEntity" === FC && yU(IC.animationScript);
      return {
        type: FC,
        ...IC
      }
    }

    function yU(CC) {
      const FC = null === CC || void 0 === CC ? void 0 : CC.nw;
      if (!(0, JF.C)(FC))
        for (const zC in FC) FC[zC].scale ??= []
    }

    function kU(CC) {
      var FC, zC;
      return (0, JF.C)(CC) ? null : {
        name: CC.name,
        amount: null !== (FC = CC.amount) && void 0 !== FC ? FC : null,
        attributes: JSON.stringify(null !== (zC = CC.attributes) && void 0 !== zC ? zC : {})
      }
    }

    function GU(CC) {
      if ((0, JF.C)(CC)) return null;
      const FC = CC;
      return {
        name: FC.name,
        amount: FC.amount,
        attributes: JSON.parse(FC.attributes)
      }
    }

    function vU(CC) {
      const FC = {};
      for (let zC = 0; zC < CC.length; zC++) FC[zC] = CC[zC];
      return FC
    }

    function pU(CC) {
      const FC = [];
      for (let zC = 0; zC < JF.m; zC++) FC.push(zC in CC ? CC[zC] : null);
      return FC
    }

    function nU(CC) {
      const FC = {};
      for (const zC in CC) {
        const IC = CC[zC];
        FC[zC] = kU(IC)
      }
      return FC
    }

    function MU(CC) {
      const FC = {};
      for (const zC in CC) {
        const IC = CC[zC];
        FC[Number(zC)] = GU(IC)
      }
      return FC
    }

    function NU(CC) {
      if ((0, JF.C)(CC)) return null;
      return {
        fullSlotsArray: Array.isArray(CC.slots),
        entries: of(CC, qf, ((CC, FC) => {
          if ((0, JF.C)(FC)) return null;
          if ("slots" === CC) {
            const CC = Array.isArray(FC) ? vU(FC) : FC;
            return Bf(tJ, nU(CC))
          }
          return Bf(iJ, FC)
        }))
      }
    }

    function iU(CC) {
      if ((0, JF.C)(CC)) return;
      const FC = CC.fullSlotsArray;
      return CU(CC.entries, qf, ((CC, zC) => {
        if ((0, JF.C)(zC)) return null;
        if ("slots" === CC) {
          const CC = MU(Xf(zC));
          return FC ? pU(CC) : CC
        }
        return Xf(zC)
      }))
    }

    function tU(CC) {
      return {
        entities: Af(CC.entities, (CC => of(CC, uf, IU))),
        items: Af(CC.items, (CC => of(CC, Qf, ((CC, FC) => sf(VJ[CC], CC, FC))))),
        camera: CC.camera,
        hotbar: NU(CC.hotbar),
        playerHud: (0, JF.C)(CC.playerHud) ? null : of(CC.playerHud, df, ((CC, FC) => (0, JF.C)(FC) ? null : mf("double", FC))),
        effects: (0, JF.C)(CC.effects) ? null : Of(CC.effects),
        uiElements: of(CC.uiElements, Zf, ((CC, FC) => (0, JF.C)(FC) ? null : JSON.stringify(FC))),
        environment: of(CC.environment, Ef, ((CC, FC) => sf(aJ[CC], CC, FC))),
        structuralEvents: CC.structuralEvents.map(cU),
        ephemeralEvents: CC.ephemeralEvents.map(cU)
      }
    }

    function JU(CC) {
      var FC;
      const zC = {
          entities: Af(CC.entities, (CC => {
            const FC = CU(CC, uf, wU),
              zC = FC.type ? (0, st.l)(FC.type) : null;
            return zC && (FC.type = "Mesh", FC.meshKind = zC.meshKind, FC.meshOpts = zC.meshOpts), FC
          })),
          items: Af(CC.items, (CC => CU(CC, Qf, jf))),
          camera: {
            ...CC.camera,
            charging: null !== (FC = CC.camera.charging) && void 0 !== FC && FC
          },
          uiElements: CU(CC.uiElements, Zf, ((CC, FC) => "string" === typeof FC ? JSON.parse(FC) : FC)),
          environment: CU(CC.environment, Ef, jf),
          structuralEvents: CC.structuralEvents.map((CC => {
            const FC = gU(CC);
            return "Ln" === FC.type ? (FC.fromBlockData ??= null, FC.toBlockData ??= null) : "chunkAdded" !== FC.type && "chunkRemoved" !== FC.type || (FC.sharedBlockData ??= []), FC
          })),
          ephemeralEvents: CC.ephemeralEvents.map((CC => gU(CC)))
        },
        IC = iU(CC.hotbar);
      return void 0 !== IC && (zC.hotbar = IC), (0, JF.C)(CC.playerHud) || (zC.playerHud = CU(CC.playerHud, df, ((CC, FC) => (0, JF.C)(FC) ? null : Lf(FC)))), (0, JF.C)(CC.effects) || (zC.effects = bf(CC.effects)), zC
    }

    function fU(CC) {
      var FC;
      return {
        meta: {
          ...CC.meta,
          formatVersion: 9,
          variation: null !== (FC = CC.meta.variation) && void 0 !== FC ? FC : null
        },
        initialChunks: CC.initialChunks.map((CC => ({
          chunkPos: CC.chunkPos,
          rle: hf(CC.rle),
          sharedBlockData: lf("sharedBlockData", CC.sharedBlockData)
        }))),
        ticks: CC.ticks.map(tU),
        editState: CC.editState
      }
    }

    function UU(CC) {
      var FC, zC, IC, wC, cC;
      const gC = null === (FC = CC.meta) || void 0 === FC ? void 0 : FC.formatVersion;
      if (!(0, tf.k)(gC)) throw new Error(`Unsupported recording format version: ${gC}`);
      if (!Array.isArray(CC.initialChunks) || !Array.isArray(CC.ticks)) throw new Error("Recording is missing initialChunks or ticks");
      for (const kC of CC.ticks)
        if (!Array.isArray(kC.structuralEvents) || !Array.isArray(kC.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
      const yC = {
        ...CC.meta
      };
      return yC.formatVersion = 9, (0, JF.C)(yC.variation) && delete yC.variation, {
        meta: yC,
        initialChunks: CC.initialChunks.map((CC => {
          var FC;
          return {
            chunkPos: CC.chunkPos,
            rle: Tf(CC.rle),
            sharedBlockData: null !== (FC = ef("sharedBlockData", CC.sharedBlockData)) && void 0 !== FC ? FC : []
          }
        })),
        ticks: CC.ticks.map(JU),
        editState: {
          cameraKeyframes: null !== (zC = null === (IC = CC.editState) || void 0 === IC ? void 0 : IC.cameraKeyframes) && void 0 !== zC ? zC : [],
          playbackMark: null !== (wC = null === (cC = CC.editState) || void 0 === cC ? void 0 : cC.playbackMark) && void 0 !== wC ? wC : null
        }
      }
    }
    let SU, PU;
    var WU, VU, aU, HU, RU, OU, bU, xU, ZU, EU, QU;
    const DU = [1, 2, 0, "h", 86, 9, "g", "e", 6, 4, 8, 255, "length", 147, "c", 3, "a", "undefined", void 0, 11, 243, 229, 148, 246, 63, "fromCodePoint", 7, 12, "push", 182, 98, 91, 5, 8191, 88, 13, 14, 184, "b", 207, 35, !1, !0, 231, "i", 156, 37, 218, "d", null, 21, 181, 201, 178, "f", 237, 209, 90, 158, 47, 175, 111, 174, 130, 81, 149, 194, 172, 52, 127, 128, 240, 133, 113, 33554432, 67108864, 235, 26, 238, 57, 212, 140, 157, 43, 144, 221, 131, 125, 75, 186, 1023, 119, 124, 78, 65536, 10, 55296, 56320, 191, 31, 15, 18, 137, 187, 151, 216, 192, 145, 224, 152, 93, 188, 245, 103, 244, 211, 236, "m", "jp", "version"];

    function uU(...CC) {
      for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = 'K?:z/$}061E#RyvoTnfbD9@Q+CXmMW"[qO(FgNG_`Z2J;)Hr{=Suxi*jshpda,%.keB>c]47L!AlUP^V3~w5Y&8tI|<', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[-DU[4]] = CC[DU[1]].length, CC[DU[9]] = [], CC[DU[7]] = DU[2], CC[DU[8]] = DU[2], CC[DU[6]] = -DU[0]), CC[DU[3]] = DU[2]; CC[DU[3]] < CC[-DU[4]]; CC[DU[3]]++)
        if (CC[DU[5]] = CC[DU[0]].indexOf(CC[DU[1]][CC[DU[3]]]), CC[DU[5]] !== -DU[0])
          if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[5]];
          else {
            BU(CC[DU[6]] += CC[DU[5]] * DU[31], CC[DU[7]] |= CC[DU[6]] << CC[DU[8]], CC[DU[8]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
            do {
              BU(CC[DU[9]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[8]] -= DU[10])
            } while (CC[DU[8]] > DU[26]);
            CC[DU[6]] = -DU[0]
          } return CC[DU[6]] > -DU[0] && CC[DU[9]].push((CC[DU[7]] | CC[DU[6]] << CC[DU[8]]) & DU[11]), dU(CC[DU[9]])
    }

    function qU(...CC) {
      return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = uU(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
    }

    function dU(...CC) {
      return CC[DU[12]] = DU[0], typeof HU !== DU[17] && HU ? (new HU).decode(new RU(CC[DU[2]])) : typeof OU !== DU[17] && OU ? OU.from(CC[DU[2]]).toString("utf-8") : ZU(CC[DU[2]])
    }

    function hU() {}

    function TU(CC, FC, zC, IC = {}, wC, cC, gC, yC, kC) {
      if (gC || (gC = function() {
          var CC;
          BU(CC = function(...FC) {
            if (BU(FC[DU[12]] = DU[15], FC[-DU[39]] = {}), FC[DU[2]][FC[DU[0]] + FC[DU[1]]] !== DU[18]) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]];
            if (FC[DU[0]] === FC[DU[1]]) return DU[42];
            for (FC[DU[38]] = DU[2]; FC[DU[38]] < FC[DU[0]].length; FC[DU[38]]++) FC[-DU[39]][FC[DU[0]][FC[DU[38]]]] === DU[18] && (FC[-DU[39]][FC[DU[0]][FC[DU[38]]]] = DU[2]), FC[-DU[39]][FC[DU[1]][FC[DU[38]]]] === DU[18] && (FC[-DU[39]][FC[DU[1]][FC[DU[38]]]] = DU[2]), BU(FC[-DU[39]][FC[DU[0]][FC[DU[38]]]]++, FC[-DU[39]][FC[DU[1]][FC[DU[38]]]]--);
            for (FC[DU[40]] in FC[-DU[39]])
              if (FC[-DU[39]][FC[DU[40]]] !== DU[2]) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[41], DU[41];
            for (FC[DU[8]] = DU[0]; FC[DU[8]] < FC[DU[0]].length; FC[DU[8]]++)
              if (CC(FC[DU[2]], FC[DU[0]].substr(DU[2], FC[DU[8]]), FC[DU[1]].substr(DU[2], FC[DU[8]])) && CC(FC[DU[2]], FC[DU[0]].substr(FC[DU[8]]), FC[DU[1]].substr(FC[DU[8]])) || CC(FC[DU[2]], FC[DU[0]].substr(DU[2], FC[DU[8]]), FC[DU[1]].substr(FC[DU[1]].length - FC[DU[8]])) && CC(FC[DU[2]], FC[DU[0]].substr(FC[DU[8]]), FC[DU[1]].substr(DU[2], FC[DU[1]].length - FC[DU[8]]))) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[42], DU[42];
            return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[41], DU[41]
          }, console.log((function(...FC) {
            return FC[DU[12]] = DU[1], CC({}, FC[DU[2]], FC[DU[0]])
          })))
        }), cC || (cC = function(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = wC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }), wC || (wC = function(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = 'fJu=.<$1T#8etqD_C{P)96l+c}bWQdxF[^mMg`4B!K"Y(;&%X>yG7Es,RH2/N]:~iOj?@3LV*zroI0U5v|SahAZknpw', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[1]].length, CC[DU[37]] = [], CC[DU[32]] = DU[2], CC[DU[8]] = DU[2], CC[-DU[30]] = -DU[0]), CC[-DU[21]] = DU[2]; CC[-DU[21]] < CC[DU[15]]; CC[-DU[21]]++)
            if (CC[DU[5]] = CC[DU[16]].indexOf(CC[DU[1]][CC[-DU[21]]]), CC[DU[5]] !== -DU[0])
              if (CC[-DU[30]] < DU[2]) CC[-DU[30]] = CC[DU[5]];
              else {
                BU(CC[-DU[30]] += CC[DU[5]] * DU[31], CC[DU[32]] |= CC[-DU[30]] << CC[DU[8]], CC[DU[8]] += (CC[-DU[30]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[37]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[8]] -= DU[10])
                } while (CC[DU[8]] > DU[26]);
                CC[-DU[30]] = -DU[0]
              } return CC[-DU[30]] > -DU[0] && CC[DU[37]].push((CC[DU[32]] | CC[-DU[30]] << CC[DU[8]]) & DU[11]), dU(CC[DU[37]])
        }), cC(97) in hU && gC(), BU(yC = void 0, kC = {
          [cC(DU[30])]: function(...CC) {
            function FC(...CC) {
              for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = '!LTGWIXQDhMKgBl*0|49dr?Psku/7ZNmv%UO>"$2Fqz6;e)a~oJ<53&Y(f{R.b8[#y]tV+,_SA1`CijHc=x^pn}E:@w', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[1]].length, CC[DU[48]] = [], CC[-DU[46]] = DU[2], CC[DU[47]] = DU[2], CC[-DU[45]] = -DU[0]), CC[-DU[43]] = DU[2]; CC[-DU[43]] < CC[DU[15]]; CC[-DU[43]]++)
                if (CC[DU[44]] = CC[DU[16]].indexOf(CC[DU[1]][CC[-DU[43]]]), CC[DU[44]] !== -DU[0])
                  if (CC[-DU[45]] < DU[2]) CC[-DU[45]] = CC[DU[44]];
                  else {
                    BU(CC[-DU[45]] += CC[DU[44]] * DU[31], CC[-DU[46]] |= CC[-DU[45]] << CC[DU[47]], CC[DU[47]] += (CC[-DU[45]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                    do {
                      BU(CC[DU[48]].push(CC[-DU[46]] & DU[11]), CC[-DU[46]] >>= DU[10], CC[DU[47]] -= DU[10])
                    } while (CC[DU[47]] > DU[26]);
                    CC[-DU[45]] = -DU[0]
                  } return CC[-DU[45]] > -DU[0] && CC[DU[48]].push((CC[-DU[46]] | CC[-DU[45]] << CC[DU[47]]) & DU[11]), dU(CC[DU[48]])
            }

            function zC(...CC) {
              return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
            }
            zC(99) in hU && function(...CC) {
              CC[DU[12]] = DU[2]
            }(), BU([
              [CC[-DU[50]], CC[-DU[52]], CC[-DU[51]]], CC[DU[15]]
            ] = QU, console[zC(100)]("" + CC[-DU[50]][zC(101)](".") + (zC(102) + zC(DU[113])) + CC[-DU[51]][zC(104) + "me"] + zC(105) + CC[-DU[52]]))
          }
        }), FC === cC(106) + cC(107)) {
        function GC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = 'x]%+z4,&wAYocBL_8(aVRv1$|h;pJ}9/{~CWI`!kf7=5Py^Q*irNlqZuHseD.[E"b6<X@d0Fj>tU3KG?#O2gS):TMnm', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[1]].length, CC[DU[48]] = [], CC[DU[32]] = DU[2], CC[DU[54]] = DU[2], CC[DU[39]] = -DU[0]), CC[DU[3]] = DU[2]; CC[DU[3]] < CC[DU[15]]; CC[DU[3]]++)
            if (CC[DU[53]] = CC[DU[16]].indexOf(CC[DU[1]][CC[DU[3]]]), CC[DU[53]] !== -DU[0])
              if (CC[DU[39]] < DU[2]) CC[DU[39]] = CC[DU[53]];
              else {
                BU(CC[DU[39]] += CC[DU[53]] * DU[31], CC[DU[32]] |= CC[DU[39]] << CC[DU[54]], CC[DU[54]] += (CC[DU[39]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[48]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[54]] -= DU[10])
                } while (CC[DU[54]] > DU[26]);
                CC[DU[39]] = -DU[0]
              } return CC[DU[39]] > -DU[0] && CC[DU[48]].push((CC[DU[32]] | CC[DU[39]] << CC[DU[54]]) & DU[11]), dU(CC[DU[48]])
        }

        function vC(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = GC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }

        function pC(...CC) {
          CC[DU[12]] = DU[2]
        }
        vC(108) + DU[6] in hU && pC(), QU = []
      }
      if (FC === cC(109) + cC(110)) {
        function nC(...FC) {
          var zC;
          if (BU(FC[DU[12]] = DU[2], zC = function(...FC) {
              function zC(CC) {
                var FC, zC, IC, wC, cC, gC, yC;
                for (BU(FC = "" + (CC || ""), zC = FC.length, IC = [], wC = DU[2], cC = DU[2], gC = -DU[0]), yC = DU[2]; yC < zC; yC++) {
                  var kC = 'MsKIoTiOeQkFCXhPE5>?]!djmt*BYcyz;<v%H0=f6rqD89G,[&WSV4nNl~Rw:JL`a_2UA#1{^"$Zpu7g3.+)(x}|/@b'.indexOf(FC[yC]);
                  if (kC !== -DU[0])
                    if (gC < DU[2]) gC = kC;
                    else {
                      BU(gC += kC * DU[31], wC |= gC << cC, cC += (gC & DU[33]) > DU[34] ? DU[35] : DU[36]);
                      do {
                        BU(IC.push(wC & DU[11]), wC >>= DU[10], cC -= DU[10])
                      } while (cC > DU[26]);
                      gC = -DU[0]
                    }
                }
                return gC > -DU[0] && IC.push((wC | gC << cC) & DU[11]), dU(IC)
              }
              return function(...CC) {
                return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = zC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
              }(DU[61]) in hU && function(...CC) {
                CC[DU[12]] = DU[2]
              }(), QU = FC, kC[CC].apply(this)
            }, FC[-DU[63]] = IC[CC]), FC[-DU[63]]) {
            function wC(...CC) {
              for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = '{NcjaPQtYF@EWudw%$2Ug^"ier+=9zD]#6hylMvA7OK(,HL|*>XS0~nx3B:_&`m<k/R[C8JfqsZ1}4Tp!I;)GV5?o.b', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[1]].length, CC[DU[9]] = [], CC[DU[7]] = DU[2], CC[DU[55]] = DU[2], CC[DU[26]] = -DU[0]), CC[DU[3]] = DU[2]; CC[DU[3]] < CC[DU[14]]; CC[DU[3]]++)
                if (CC[DU[44]] = CC[DU[0]].indexOf(CC[DU[1]][CC[DU[3]]]), CC[DU[44]] !== -DU[0])
                  if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[44]];
                  else {
                    BU(CC[DU[26]] += CC[DU[44]] * DU[31], CC[DU[7]] |= CC[DU[26]] << CC[DU[55]], CC[DU[55]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                    do {
                      BU(CC[DU[9]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[55]] -= DU[10])
                    } while (CC[DU[55]] > DU[26]);
                    CC[DU[26]] = -DU[0]
                  } return CC[DU[26]] > -DU[0] && CC[DU[9]].push((CC[DU[7]] | CC[DU[26]] << CC[DU[55]]) & DU[11]), dU(CC[DU[9]])
            }

            function cC(...CC) {
              return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = wC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
            }

            function gC(...CC) {
              CC[DU[12]] = DU[2]
            }
            cC(121) in hU && gC(), FC[-DU[63]]
          }
          return zC
        }
        yC = EU[CC] || (EU[CC] = nC())
      } else {
        function MC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = 'uNIUO=|{3:%<ZE@(ABJehHYkosMFSt;18[.25K,C$Giycx~f!*+`m#RT^z6?]}g"nvlp4Q>/DVq)XbWwjPr90da_7L&', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[1]].length, CC[DU[48]] = [], CC[DU[32]] = DU[2], CC[DU[65]] = DU[2], CC[DU[26]] = -DU[0]), CC[DU[64]] = DU[2]; CC[DU[64]] < CC[DU[14]]; CC[DU[64]]++)
            if (CC[DU[44]] = CC[DU[0]].indexOf(CC[DU[1]][CC[DU[64]]]), CC[DU[44]] !== -DU[0])
              if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[44]];
              else {
                BU(CC[DU[26]] += CC[DU[44]] * DU[31], CC[DU[32]] |= CC[DU[26]] << CC[DU[65]], CC[DU[65]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[48]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[65]] -= DU[10])
                } while (CC[DU[65]] > DU[26]);
                CC[DU[26]] = -DU[0]
              } return CC[DU[26]] > -DU[0] && CC[DU[48]].push((CC[DU[32]] | CC[DU[26]] << CC[DU[65]]) & DU[11]), dU(CC[DU[48]])
        }

        function NC(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = MC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }

        function iC(...CC) {
          function FC(...CC) {
            for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = 'A{BuyKGipQ|W,#EO.Sn4/sr$v(;=gewtT]`Ph2*[~:}xFXaV10"63m?H8boM^Y5+U7%z9Rc_)N!qCfZI@kDlJd<j&>L', CC[-DU[66]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[-DU[66]].length, CC[DU[9]] = [], CC[DU[68]] = DU[2], CC[DU[54]] = DU[2], CC[DU[6]] = -DU[0]), CC[-DU[67]] = DU[2]; CC[-DU[67]] < CC[DU[15]]; CC[-DU[67]]++)
              if (CC[DU[44]] = CC[DU[16]].indexOf(CC[-DU[66]][CC[-DU[67]]]), CC[DU[44]] !== -DU[0])
                if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[44]];
                else {
                  BU(CC[DU[6]] += CC[DU[44]] * DU[31], CC[DU[68]] |= CC[DU[6]] << CC[DU[54]], CC[DU[54]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                  do {
                    BU(CC[DU[9]].push(CC[DU[68]] & DU[11]), CC[DU[68]] >>= DU[10], CC[DU[54]] -= DU[10])
                  } while (CC[DU[54]] > DU[26]);
                  CC[DU[6]] = -DU[0]
                } return CC[DU[6]] > -DU[0] && CC[DU[9]].push((CC[DU[68]] | CC[DU[6]] << CC[DU[54]]) & DU[11]), dU(CC[DU[9]])
          }

          function zC(...CC) {
            return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
          }
          CC[DU[12]] = DU[2], BU(CC[-DU[71]] = NC(123) + NC(DU[92]) + NC(DU[87]), CC[DU[0]] = NC(126) + zC(DU[69]) + zC(DU[70]) + "?", CC[DU[60]] = zC(129) + zC(DU[63]) + zC(DU[86]) + ")", CC[-DU[71]].match(CC[DU[0]] + CC[DU[60]]))
        }
        NC(122) + DU[117] in hU && iC(), yC = kC[CC]()
      }
      if (zC === cC(132) + cC(DU[72])) {
        function tC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = '8XehLjMTPKYUW[Ra<AC`FoEBZH0.QNl"G{_p?5@:q]b|#(/u>z7;k!$3gm&rySJxvDw,I~6tVnsO^ci}4f*9)1=d2%+', CC[DU[73]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[73]].length, CC[DU[48]] = [], CC[DU[7]] = DU[2], CC[DU[54]] = DU[2], CC[DU[32]] = -DU[0]), CC[DU[10]] = DU[2]; CC[DU[10]] < CC[DU[14]]; CC[DU[10]]++)
            if (CC[DU[51]] = CC[DU[0]].indexOf(CC[DU[73]][CC[DU[10]]]), CC[DU[51]] !== -DU[0])
              if (CC[DU[32]] < DU[2]) CC[DU[32]] = CC[DU[51]];
              else {
                BU(CC[DU[32]] += CC[DU[51]] * DU[31], CC[DU[7]] |= CC[DU[32]] << CC[DU[54]], CC[DU[54]] += (CC[DU[32]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[48]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[54]] -= DU[10])
                } while (CC[DU[54]] > DU[26]);
                CC[DU[32]] = -DU[0]
              } return CC[DU[32]] > -DU[0] && CC[DU[48]].push((CC[DU[7]] | CC[DU[32]] << CC[DU[54]]) & DU[11]), dU(CC[DU[48]])
        }

        function JC(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = tC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }

        function fC(...CC) {
          function FC(...CC) {
            return CC[DU[12]] = DU[0], CC[DU[2]][DU[0]] * DU[75] + (CC[DU[2]][DU[2]] < DU[2] ? DU[74] | CC[DU[2]][DU[2]] : CC[DU[2]][DU[2]])
          }

          function zC(...CC) {
            switch (CC[DU[12]] = DU[0], ((CC[DU[2]] & DU[74]) !== DU[2]) * DU[0] + (CC[DU[2]] < DU[2]) * DU[1]) {
              case DU[2]:
                return [CC[DU[2]] % DU[74], Math.trunc(CC[DU[2]] / DU[75])];
              case DU[0]:
                return [CC[DU[2]] % DU[74] - DU[74], Math.trunc(CC[DU[2]] / DU[75]) + DU[0]];
              case DU[1]:
                return [((CC[DU[2]] + DU[74]) % DU[74] + DU[74]) % DU[74], Math.round(CC[DU[2]] / DU[75])];
              case DU[15]:
                return [CC[DU[2]] % DU[74], Math.trunc(CC[DU[2]] / DU[75])]
            }
          }
          CC[DU[12]] = DU[2], BU(CC[-DU[76]] = FC([DU[1], DU[9]]), CC[DU[77]] = FC([DU[0], DU[1]]), CC[DU[1]] = CC[-DU[76]] + CC[DU[77]], CC[DU[15]] = CC[DU[1]] - CC[DU[77]], CC[-DU[78]] = CC[DU[15]] * DU[1], CC[DU[32]] = CC[-DU[78]] / DU[1], console.log(zC(CC[DU[1]])), console.log(zC(CC[DU[15]])), console.log(zC(CC[-DU[78]])), console.log(zC(CC[DU[32]])))
        }
        return JC(134) + DU[3] in hU && fC(), {
          [JC(135) + JC(136)]: yC
        }
      } {
        function UC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[-DU[80]] = 'qPAn2Z3u]B(fr"M|*!Td`+xWlG[E{h,b$mI=v/s:~7RS#zt>w8yULH);69ci.J&_gF5o1XKC^Y<4?0Q}jpDNeOkVa%@', CC[DU[79]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[79]].length, CC[DU[4]] = [], CC[DU[32]] = DU[2], CC[DU[54]] = DU[2], CC[DU[6]] = -DU[0]), CC[-DU[1]] = DU[2]; CC[-DU[1]] < CC[DU[15]]; CC[-DU[1]]++)
            if (CC[DU[81]] = CC[-DU[80]].indexOf(CC[DU[79]][CC[-DU[1]]]), CC[DU[81]] !== -DU[0])
              if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[81]];
              else {
                BU(CC[DU[6]] += CC[DU[81]] * DU[31], CC[DU[32]] |= CC[DU[6]] << CC[DU[54]], CC[DU[54]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[4]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[54]] -= DU[10])
                } while (CC[DU[54]] > DU[26]);
                CC[DU[6]] = -DU[0]
              } return CC[DU[6]] > -DU[0] && CC[DU[4]].push((CC[DU[32]] | CC[DU[6]] << CC[DU[54]]) & DU[11]), dU(CC[DU[4]])
        }

        function SC(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = UC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }

        function PC(...CC) {
          function FC(...CC) {
            for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = 'EOZuHmAreQM0o]vw)4,:i*#!3b;d{=j<a8pB6&>I9T1U+N~y`5D%C^.ct?qsRP2$SGx_gn|Y(/zJFkh7}KlfLWVX@"[', CC[DU[38]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[38]].length, CC[DU[82]] = [], CC[DU[7]] = DU[2], CC[DU[54]] = DU[2], CC[DU[26]] = -DU[0]), CC[DU[3]] = DU[2]; CC[DU[3]] < CC[DU[14]]; CC[DU[3]]++)
              if (CC[DU[5]] = CC[DU[16]].indexOf(CC[DU[38]][CC[DU[3]]]), CC[DU[5]] !== -DU[0])
                if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[5]];
                else {
                  BU(CC[DU[26]] += CC[DU[5]] * DU[31], CC[DU[7]] |= CC[DU[26]] << CC[DU[54]], CC[DU[54]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                  do {
                    BU(CC[DU[82]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[54]] -= DU[10])
                  } while (CC[DU[54]] > DU[26]);
                  CC[DU[26]] = -DU[0]
                } return CC[DU[26]] > -DU[0] && CC[DU[82]].push((CC[DU[7]] | CC[DU[26]] << CC[DU[54]]) & DU[11]), dU(CC[DU[82]])
          }
          CC[DU[12]] = DU[2],
            function(...CC) {
              function FC(...CC) {
                for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = ',mZUCO*rKug(GcsfPNY9H!46BS;RV[2tlDix)vq5^J0%db?>A"1eoQ_aT#Iy:7=]Xj.WFp{/kE`w$8&@M+L<|~h}z3n', CC[DU[83]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[83]].length, CC[DU[9]] = [], CC[DU[70]] = DU[2], CC[DU[85]] = DU[2], CC[DU[6]] = -DU[0]), CC[DU[84]] = DU[2]; CC[DU[84]] < CC[DU[14]]; CC[DU[84]]++)
                  if (CC[DU[44]] = CC[DU[0]].indexOf(CC[DU[83]][CC[DU[84]]]), CC[DU[44]] !== -DU[0])
                    if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[44]];
                    else {
                      BU(CC[DU[6]] += CC[DU[44]] * DU[31], CC[DU[70]] |= CC[DU[6]] << CC[DU[85]], CC[DU[85]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                      do {
                        BU(CC[DU[9]].push(CC[DU[70]] & DU[11]), CC[DU[70]] >>= DU[10], CC[DU[85]] -= DU[10])
                      } while (CC[DU[85]] > DU[26]);
                      CC[DU[6]] = -DU[0]
                    } return CC[DU[6]] > -DU[0] && CC[DU[9]].push((CC[DU[70]] | CC[DU[6]] << CC[DU[85]]) & DU[11]), dU(CC[DU[9]])
              }

              function zC(...CC) {
                for (BU(CC[DU[12]] = DU[0], CC[DU[89]] = [], CC[DU[88]] = DU[2], CC[DU[15]] = CC[DU[2]].length, CC[-DU[87]] = DU[18], CC[DU[32]] = DU[18]); CC[DU[88]] < CC[DU[15]];) BU(CC[-DU[87]] = CC[DU[2]].charCodeAt(CC[DU[88]]++), CC[-DU[87]] >= DU[96] && CC[-DU[87]] <= 56319 && CC[DU[88]] < CC[DU[15]] ? (CC[DU[32]] = CC[DU[2]].charCodeAt(CC[DU[88]]++), (64512 & CC[DU[32]]) == DU[97] ? CC[DU[89]].push(((CC[-DU[87]] & DU[90]) << DU[95]) + (CC[DU[32]] & DU[90]) + DU[94]) : (CC[DU[89]].push(CC[-DU[87]]), CC[DU[88]]--)) : CC[DU[89]].push(CC[-DU[87]]));
                return CC[DU[89]]
              }

              function IC(...FC) {
                for (BU(FC[DU[12]] = DU[0], FC[-DU[93]] = FC[DU[2]].length, FC[DU[1]] = -DU[0], FC[DU[91]] = DU[18], FC[DU[92]] = ""); ++FC[DU[1]] < FC[-DU[93]];) FC[DU[91]] = FC[DU[2]][FC[DU[1]]], FC[DU[91]] > 65535 && BU(FC[DU[91]] -= DU[94], FC[DU[92]] += CC[-DU[86]](FC[DU[91]] >>> DU[95] & DU[90] | DU[96]), FC[DU[91]] = DU[97] | FC[DU[91]] & DU[90]), FC[DU[92]] += CC[-DU[86]](FC[DU[91]]);
                return FC[DU[92]]
              }

              function wC(...CC) {
                if (CC[DU[12]] = DU[0], CC[DU[2]] >= DU[96] && CC[DU[2]] <= 57343) {
                  function FC(...CC) {
                    for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = 'z4#:?$!).@}E%ybaA(xr[>Geftpc2wH&oPU36;7MmJL]RTBS+IhkZ9Y/n5vFCQ^q8sX,_0W<l1KV|=DN`i~j*O{ud"g', CC[-DU[10]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[-DU[10]].length, CC[DU[9]] = [], CC[DU[7]] = DU[2], CC[-DU[61]] = DU[2], CC[DU[26]] = -DU[0]), CC[-DU[98]] = DU[2]; CC[-DU[98]] < CC[DU[15]]; CC[-DU[98]]++)
                      if (CC[DU[44]] = CC[DU[0]].indexOf(CC[-DU[10]][CC[-DU[98]]]), CC[DU[44]] !== -DU[0])
                        if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[44]];
                        else {
                          BU(CC[DU[26]] += CC[DU[44]] * DU[31], CC[DU[7]] |= CC[DU[26]] << CC[-DU[61]], CC[-DU[61]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                          do {
                            BU(CC[DU[9]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[-DU[61]] -= DU[10])
                          } while (CC[-DU[61]] > DU[26]);
                          CC[DU[26]] = -DU[0]
                        } return CC[DU[26]] > -DU[0] && CC[DU[9]].push((CC[DU[7]] | CC[DU[26]] << CC[-DU[61]]) & DU[11]), dU(CC[DU[9]])
                  }

                  function zC(...CC) {
                    return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
                  }
                  throw Error(zC(138) + zC(139) + zC(DU[81]) + CC[DU[2]].toString(16).toUpperCase() + (zC(141) + zC(142) + zC(143) + zC(DU[84])))
                }
              }

              function cC(...FC) {
                return FC[DU[12]] = DU[1], CC[-DU[86]](FC[DU[2]] >> FC[DU[0]] & DU[24] | DU[70])
              }

              function gC(...FC) {
                return FC[DU[12]] = DU[0], (4294967168 & FC[DU[2]]) == DU[2] ? CC[-DU[86]](FC[DU[2]]) : (FC[DU[0]] = "", (4294965248 & FC[DU[2]]) == DU[2] ? FC[DU[0]] = CC[-DU[86]](FC[DU[2]] >> DU[8] & DU[99] | DU[106]) : (4294901760 & FC[DU[2]]) == DU[2] ? BU(wC(FC[DU[2]]), FC[DU[0]] = CC[-DU[86]](FC[DU[2]] >> DU[27] & DU[100] | DU[108]), FC[DU[0]] += cC(FC[DU[2]], DU[8])) : (4292870144 & FC[DU[2]]) == DU[2] && BU(FC[DU[0]] = CC[-DU[86]](FC[DU[2]] >> DU[101] & DU[26] | DU[71]), FC[DU[0]] += cC(FC[DU[2]], DU[27]), FC[DU[0]] += cC(FC[DU[2]], DU[8])), FC[DU[0]] += CC[-DU[86]](FC[DU[2]] & DU[24] | DU[70]), FC[DU[0]])
              }

              function yC(...FC) {
                function zC(...CC) {
                  for (BU(CC[DU[12]] = DU[0], CC[DU[104]] = 'uhAYsd^_B4S%MQv"n5I69y?!.*}]rj|F;2L<Z7>T3b/ip8+Um&Hl0C@wtD~J{K(zG$:goa=#Vf1),XRPx[eENWcq`Ok', CC[DU[38]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[38]].length, CC[DU[9]] = [], CC[-DU[105]] = DU[2], CC[DU[54]] = DU[2], CC[DU[26]] = -DU[0]), CC[DU[3]] = DU[2]; CC[DU[3]] < CC[DU[14]]; CC[DU[3]]++)
                    if (CC[DU[44]] = CC[DU[104]].indexOf(CC[DU[38]][CC[DU[3]]]), CC[DU[44]] !== -DU[0])
                      if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[44]];
                      else {
                        BU(CC[DU[26]] += CC[DU[44]] * DU[31], CC[-DU[105]] |= CC[DU[26]] << CC[DU[54]], CC[DU[54]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                        do {
                          BU(CC[DU[9]].push(CC[-DU[105]] & DU[11]), CC[-DU[105]] >>= DU[10], CC[DU[54]] -= DU[10])
                        } while (CC[DU[54]] > DU[26]);
                        CC[DU[26]] = -DU[0]
                      } return CC[DU[26]] > -DU[0] && CC[DU[9]].push((CC[-DU[105]] | CC[DU[26]] << CC[DU[54]]) & DU[11]), dU(CC[DU[9]])
                }
                if (FC[DU[12]] = DU[2], CC[DU[1]] >= CC[DU[15]]) throw Error(SC(DU[107]));
                if (BU(FC[DU[80]] = CC[DU[48]][CC[DU[1]]] & DU[11], CC[DU[1]]++), (FC[DU[80]] & DU[106]) == DU[70]) return FC[DU[80]] & DU[24];
                throw Error(function(...CC) {
                  return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = zC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
                }(146))
              }

              function kC(...FC) {
                if (BU(FC[DU[12]] = DU[2], FC[DU[38]] = DU[18], FC[DU[0]] = DU[18], FC[DU[1]] = DU[18], FC[DU[15]] = DU[18], FC[DU[54]] = DU[18]), CC[DU[1]] > CC[DU[15]]) throw Error(SC(DU[107]));
                if (CC[DU[1]] == CC[DU[15]]) return DU[41];
                if (BU(FC[DU[38]] = CC[DU[48]][CC[DU[1]]] & DU[11], CC[DU[1]]++), (FC[DU[38]] & DU[70]) == DU[2]) return FC[DU[38]];
                if ((FC[DU[38]] & DU[108]) == DU[106]) {
                  if (BU(FC[DU[0]] = yC(), FC[DU[54]] = (FC[DU[38]] & DU[99]) << DU[8] | FC[DU[0]]), FC[DU[54]] >= DU[70]) return FC[DU[54]];
                  throw Error(SC(DU[13]))
                }
                if ((FC[DU[38]] & DU[71]) == DU[108]) {
                  if (BU(FC[DU[0]] = yC(), FC[DU[1]] = yC(), FC[DU[54]] = (FC[DU[38]] & DU[100]) << DU[27] | FC[DU[0]] << DU[8] | FC[DU[1]]), FC[DU[54]] >= 2048) return wC(FC[DU[54]]), FC[DU[54]];
                  throw Error(SC(DU[13]))
                }
                if ((248 & FC[DU[38]]) == DU[71] && (BU(FC[DU[0]] = yC(), FC[DU[1]] = yC(), FC[DU[15]] = yC(), FC[DU[54]] = (FC[DU[38]] & DU[26]) << DU[101] | FC[DU[0]] << DU[27] | FC[DU[1]] << DU[8] | FC[DU[15]]), FC[DU[54]] >= DU[94] && FC[DU[54]] <= 1114111)) return FC[DU[54]];
                throw Error(SC(DU[22]))
              }
              CC[DU[12]] = DU[0], CC[-DU[86]] = String.fromCharCode, BU(CC[DU[48]] = DU[18], CC[DU[15]] = DU[18], CC[DU[1]] = DU[18]), BU(CC[DU[2]].version = function(...CC) {
                return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
              }(DU[65]), CC[DU[2]].encode = function(...CC) {
                for (BU(CC[DU[12]] = DU[0], CC[DU[69]] = zC(CC[DU[2]]), CC[DU[102]] = CC[DU[69]].length, CC[DU[103]] = -DU[0], CC[DU[9]] = DU[18], CC[DU[32]] = ""); ++CC[DU[103]] < CC[DU[102]];) BU(CC[DU[9]] = CC[DU[69]][CC[DU[103]]], CC[DU[32]] += gC(CC[DU[9]]));
                return CC[DU[32]]
              }, CC[DU[2]].decode = function(FC) {
                var wC, cC;
                for (BU(CC[DU[48]] = zC(FC), CC[DU[15]] = CC[DU[48]].length, CC[DU[1]] = DU[2], wC = [], cC = void 0);
                  (cC = kC()) !== DU[41];) wC.push(cC);
                return IC(wC)
              })
            }(typeof exports === SC(150) + function(...CC) {
              return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
            }(DU[104]) ? this.utf8 = {} : exports)
        }
        return SC(DU[102]) + DU[48] in hU && PC(), yC
      }
    }

    function BU() {
      BU = function() {}
    }
    BU(WU = {}, VU = ["f.+**PS:", 'I_Z*4a>lw*P6Q:Lf9*NEh_M++e$y~3."u}BuE8&F:*#eC{D(oqL!m', "ad$[:Y|W1nS[4y/CsdlAb%Ef^slA_p}NrhUAl{G:", 'W`r/h.("d%vlhNymZDvU}(3`Qp1T${sM@R)je{>ZckJ{mwrm4%U[iP&ZW9', "S}s1Vjxf&b(zv~2G?.&0Z3ExW%8?]LkQBu]0`!qxwb@zI5Rbq(zq[&V?", "Uc+OXh]?hp%0mv$JbW4jd(oiRn:mT5RXrN0x[!3H&*>41$bZh7*1", "B!YSU59r:oV/mv1C>uG/Mr(:[fTQ{5:g!uWA7Sj?", "#W5P)3?Cv9VHWTMW[Ai0Hpfxn1AFq78@jcYS<*SH;ddP&/*Fz*7x[^00vf", 'Ae6"MxDH|n<A2GJ_~vZuk_~?0', "{R>66SoCD1/rTrhZ3!:", "&e~}3~U(Gy=3)yo", "XQDEV%n?$p!4Qvj`&(T1uun]$yK7?", "#q80KYYHxh737X/[Ca@[VGS3Ba`3rdg[OJ:", "H7{*w^%p:R$r1g(f@1]0", "a*]jqd.?0pRc,glGU%L!4Vb?f.kHTr0G.*@1", ':1?"[7;+*b{9I5)_^K', "VDT^TUb?", "I_n*xLpf4yM%K77b!2~*_*CW6y*!?", "TR(q(`_y:b,PyLqg?*/W@7?b#dvcya:gy/q*xuBRH.dv`r:n", ',NS6)NT+Ip?,[GYMGaD[EGA"Qp^fX~GC~e{1', "]u.1oSW0Qy/lLL[WR`JL6%K", "r[Vx0i[]9b", "lejM/g.uchMp~LWFIvI=L%2k51", 'L{bE0g<x~aLF[:q"OouLChNb%sEEh{dn&){!q7K', '#R0x*(ppb*44R{>nUcyUO31~|e~>&=/"Hh;EMdL"$k*.iLy', "i)0U._!udD", "ZnZuoUf3Yk+y1{*M", "7{;[$AZrkicixoRDTNN0~~]y*k:LKL%guD{*FF;fz", "^Mwq/(.F9*8h|+xM]n]S%AJ?", "27PM8htQ;nSfT73m?WgElhRxlnn}oXUX;7,EGNaf(hb{rGR", '"e1m?LPWBb:uf$pZCo(l#SPZ,vB46TNC6/V=9', 'c}wu#~A}%fy(N{N++JG/U%#C!nWE,L;b"e?', "4z6^p4;3Ev8PY/o`", "OQk=iLFrPi{!KgUXT`Q13h~hKf}yxd;X", "&(hut]ZF1EC{3m,F<#iEJNdycbi3Qz", 'me5X,LWbQDw@/zu(a7ZL#%Rx6n{#2yfm?B>AZFmb(oxBX~%"#?', '7*8=G,Ggoayw_v~_RRW[Y5=.vfK"/m0+W`<q}gRgLyyVA4uZXJox,a"f7DJ', "dQ)Az%^xq.Z]A=GG)JoUiilZdsx", "a*3*sLJban8@QXcG@uli.(U8Kf", "[}<q0jp:nB[%0Sag,*}x2lA(/", "JQ]E;*w+Gbbp?", "0W]0bhaApD)]K", "uuj/+xfxrBDD%ykn9qo1W5D:", "m7.!xlYA*k1mlGUG[oRE`cgf;e(VfXBgluU$a(}2(a|~8]egQhO}", 'A}EmTG.FTfGV`d4+;nbqgseQZpv":$iFieT18hWb<v01AC:fhu/j_*K', 'l)q}y5DxKaZz:,!CrJ2u.YQZ1e=B"N/++W7=q!3(/', 'j(47R{=Zai@(fNc"s75$M^xxgktP55EX5d1*LUgp}', 't{nl6{1?c1ycf$ZXr}k*+5c+g15ap]f`RN"/N`qf+n9{Rm8ZI%31n', "THAuSHK", "KaG=BHJ.HBl#cz`bX70OzLursy{=Lo}", "p)%!+rK", "$ayjup<x;e`+?", "Ze%j97yCA%1L=LJG+cG/:~~W3Rcq.ps(8e<q8UG+V66e}$OQ]{v[n", "a1)A8]Uf(bJ{bv2Ce[[M2=q:,s[0yg6", "nu)AlGuZ$", "o.7M>Laf!vU?(Cs(gzl6/V90:*qUH:ym+XYWESorW%a=9aXguu4Utd7ZFkA??", "HR]j$(<Hf1vE8=iZ9uZ}[&8(PdGUpy~(FhdqyUeF)f7B&+3XQ*z", 'nf3}/8g"b1n{FwR', "av7x!Vb0)9+}9{n_K=$Sei~?cyEuHCwMZQ:", ':B9Ayh,rfaG[dG|ZY}fuWxlW"db]u4O[>K', 'c1`1|!#b2D%vYrtZXHflu.6f"B|H7X[gqhmWSsob<vfV@:9Mu[_/kjBpLD', "K.|*XxK", "d`(u>H5&Tf9{G=T(ON`=L{5h1p54Vv}[!nj1", "0c<iF*5yw1g9Kma2ThoOuP?CXv1pxz", 'y741X^!W{RQVe/"F9ogE"!H`"fcaF4I2v`&0D', "G}li(Fdyhe=UY3mnDq!u$a>u7pS]2,k+Pd?", 'sDC"dLlyQy', ">!H0${>?%dj", "LN80V%gR~*nVZ,#bEJ[/", 'wz0xthxHT1%s+rp2Rf"0', '&D9[yS$yU6pv9gz"?.*//LbW5*=!aa("`{PMVGB+c*DUuw&Mv?', ".M9AKY4}6DQysz4No.e}", 'pe@MkAZ0?fZz<C%")c,UrlARM%{+am;bCq!*D`K', "T1bWqxQZOf?*NTH`E79M^)yyqh[m?", '$.zPm7G3,i"Uxd!b~[0xIxWbz', ")7nuEhcf{1:Lc{y", '4Q5qA%x`o9bL3ok"DHYXipYx;#bE]g.NEN(mR', "F1Qx]V!0=.<@p~;btK", ".`T}5~:8Cn/L>v]C$A+!o%gpkozpn{P_Vs2PmGi0<v5C|a*Md{w$", "<2cP(`tWa%loCL;G/ch65^Fb)i@VRLw`J}XlR", 'ecZLW7^8xk"USN?N~{@MeHw(<D', "Oo_M_FV0!%{BNT3XWaCL_c|WR%a=rvN+Q1:mil48OoKLK7aFW?", "xuWUo~@H{1D}cmN+&[1*/H>Q+e[VYaOn5)8M/8}Hz*}T}$", "RcV=is7yd6`!=aO[lQnllGAHb1NV1L1", 'hv8[~~pA+DMnJG&M`z@U),A"ghE*?TzNo*B6$(%",6}cKa|T)cL*6gSx[RZ', "oJ:uOrWWl%FU+r*M>{n^*P;+uhQzYFCFs}^0w]>Qds@%G,;Gad:", "wNzWu_7W7yvyTm2[^(Z*8^xp|n_({d,g[1<6", '?Wj=!ajFbRk!?$HbFc7=(!"8Pd>P!~Bgsu~*TgK', "%co*Zr&nXdzu)LenD},[:8SkD*&?GNR", "xDr=}{;kqacaao#", ";hh6U5^H2#YP9g$[Tu2mIUYxAnomDd,W,[QOQ7qRx1nV?{IM^#$E", "(}L=b^_y3onN9gjWre&S@7!?", "sz?*^j}4eo#cOC>C$W5$.YY+(a?L%pGfWaZLD5Zb_y>4H4z[~K", "hQ>6usP?", "2uij>A&V/kwWRz>fo*Q10(6+=oa3X=jWzFdqIxp`K.Od|{tF^K", "qH#Agl=ZzkYRIdCFXo{1", "BuG[P~D:", "vG%7I,bu", "x#sQFzlu", "G*7Z#>hL", "V<5i6c!", "%6k&/", ".wFWJ2ML", "vf^D_?!", "Y_OvgYgT", ")w/^nFv!", "}@:IkaNu", ">;@FC", "kAkJcgL%", "aO`rY](u", "E+X$}", "NQ]uX$`s", "u>P[=*bX", "B0aT?~Dl#K|s%C5i4`tf,,^G>[3g_M5i>+;&>4B!$NgvqP40M0Fof", 'sRK[%^UbtmaD0FJSB5e"}}9iEo2P,pJSDq/w++`XB%acAL0vz)', "gqP[D7~X", "B2!et23U", "kc{M=&3U", "Tcm8u&%9", "wO+H$Rv9", "F50U", "Kohq|17c", "l|2DI!PN", "j3rFf)54BYI`O])E", "~B?!ay{2jR0+9IXM", "|KD:`r~;;3P>@}E", '2qc1gbgo+"SvIESy%O=%S41)U', 'e,2"pRaG^53cR#N/unK;OMv,i', "a$7TQI8<An?am^1se,K;=PR6B", "eOzTX@*B>M%0c2,TH$x;/~k6PYG1(v<.D(+w}jFhGY33(vnE[5v=<gd+:5v){", "|{23SZ@niYV*W*;P{2q;r~y!8i!8s#24k(+w$gGU;S#R2#XE?2y_vU4V<3~@A", "<(+wm`Gn$3{:E#MPGGK;Uhq6r3c8]#as=GK;|*f6QW!8s#Anf(8=:cB!op[NA", "5m.yaUyu", "d#KWt", "`$+cd{cX", "G$H;8_rX", 'Sr?"F', "J1i]Sj>P", ":]ro<G+#", "*kZ=,l%#", "&aot]Hz", "Qty}J=m#", "t4I.d`A#", "VUZ9KGY#", "VUVot", "!~N$`?<l_ZFjIJ=f8~,bJeq", '53E;9,1.GHJ:R&_7}{lB"16[zd$xLKM', "!~N$`?<lgyi5Q8u/[.U]|<dp_ZFjIJr", "!~N$`?<lgy){$i1d;fN]$C&l?!y", 'h54"MD,', "J~,bP^{A", "bwJe", "*z1}y]d?", "ddFb!QXqw=", ",lL8On2R", "Nb;Dwe]", "fYki4>t`X", "Nb;Dwe:R", "nwlk", "&,mAI+ZS", "0mj!HpBS", "_kJ&f#RR", "ikYsH8GS", "E&+vG;YS", "1PB,3", "q9AZ|MZS", "9[Y,@", "^(~L!a0A", "D0pK=", "l(/PY]K", "E=#xYR@l", ",8mP?`ql", "[a31(^H:", "[ol6", "H1*0kVM:", ']umqeH"g?.34?', "t%xPeHa:", "[oyE"]), BU(aU = function(...CC) {
      BU(CC[DU[12]] = DU[2], CC[DU[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], CC[DU[13]] = DU[18], CC[DU[14]] = []);
      try {
        BU(CC[DU[13]] = Object, CC[DU[14]][DU[28]]("".__proto__.constructor.name))
      } catch (VU) {}
      CC: for (CC[DU[15]] = DU[2]; CC[DU[15]] < CC[DU[16]][DU[12]]; CC[DU[15]]++) try {
        for (CC[DU[13]] = CC[DU[16]][CC[DU[15]]](), CC[DU[7]] = DU[2]; CC[DU[7]] < CC[DU[14]][DU[12]]; CC[DU[7]]++)
          if (typeof CC[DU[13]][CC[DU[14]][CC[DU[7]]]] === DU[17]) continue CC;
        return CC[DU[13]]
      } catch (VU) {}
      return CC[DU[13]] || this
    }() || {}, HU = aU.TextDecoder, RU = aU.Uint8Array, OU = aU[DU[118]], bU = aU.String || String, xU = aU.Array || Array, ZU = function(...CC) {
      return BU(CC[DU[12]] = DU[2], CC[DU[16]] = new xU(DU[70]), CC[-DU[29]] = bU[DU[25]] || bU.fromCharCode, CC[DU[19]] = []),
        function(...FC) {
          for (BU(FC[DU[12]] = DU[0], FC[DU[23]] = DU[18], FC[DU[22]] = DU[18], FC[-DU[21]] = FC[DU[2]][DU[12]], CC[DU[19]][DU[12]] = DU[2]), FC[-DU[20]] = DU[2]; FC[-DU[20]] < FC[-DU[21]];) BU(FC[DU[22]] = FC[DU[2]][FC[-DU[20]]++], FC[DU[22]] <= DU[69] ? FC[DU[23]] = FC[DU[22]] : FC[DU[22]] <= 223 ? FC[DU[23]] = (FC[DU[22]] & DU[99]) << DU[8] | FC[DU[2]][FC[-DU[20]]++] & DU[24] : FC[DU[22]] <= 239 ? FC[DU[23]] = (FC[DU[22]] & DU[100]) << DU[27] | (FC[DU[2]][FC[-DU[20]]++] & DU[24]) << DU[8] | FC[DU[2]][FC[-DU[20]]++] & DU[24] : bU[DU[25]] ? FC[DU[23]] = (FC[DU[22]] & DU[26]) << DU[101] | (FC[DU[2]][FC[-DU[20]]++] & DU[24]) << DU[27] | (FC[DU[2]][FC[-DU[20]]++] & DU[24]) << DU[8] | FC[DU[2]][FC[-DU[20]]++] & DU[24] : (FC[DU[23]] = DU[24], FC[-DU[20]] += DU[15]), CC[DU[19]][DU[28]](CC[DU[16]][FC[DU[23]]] || (CC[DU[16]][FC[DU[23]]] = CC[-DU[29]](FC[DU[23]]))));
          return CC[DU[19]].join("")
        }
    }()), BU(EU = Object[qU(96)](DU[49]), QU = void 0), [][DU[12]] = DU[2], qU(DU[109]) in hU && function(...CC) {
      BU(CC[DU[12]] = DU[2], CC[DU[109]] = function(...CC) {
        for (BU(CC[DU[12]] = DU[0], CC[-DU[102]] = CC[DU[2]].length, CC[DU[20]] = [], CC[DU[64]] = DU[2]), CC[DU[9]] = DU[2]; CC[DU[9]] < CC[-DU[102]]; CC[DU[9]]++) CC[DU[20]].push(CC[DU[9]] !== DU[2] && CC[DU[2]][CC[DU[9]]] > CC[DU[2]][CC[DU[9]] - DU[0]] ? CC[DU[20]][CC[DU[9]] - DU[0]] + DU[0] : DU[0]);
        for (CC[DU[110]] = CC[-DU[102]] - DU[0]; CC[DU[110]] >= DU[2]; CC[DU[110]]--) CC[DU[110]] !== CC[-DU[102]] - DU[0] && CC[DU[2]][CC[DU[110]]] > CC[DU[2]][CC[DU[110]] + DU[0]] && (CC[DU[20]][CC[DU[110]]] = Math.max(CC[DU[20]][CC[DU[110]]], CC[DU[20]][CC[DU[110]] + DU[0]] + DU[0])), CC[DU[64]] += CC[DU[20]][CC[DU[110]]];
        return CC[DU[64]]
      }, console.log(CC[DU[109]]))
    }(), BU(SU = (...CC) => {
      function FC(...CC) {
        for (BU(CC[DU[12]] = DU[0], CC[DU[16]] = '^lUAdv}wNxFfW&+[4,hK;j$y#_a?3/S~Ys<`"GX)8t]O*VuD:ir=TQn026>B9q7LIH5em{cRkM!%1Pg@ozZ(.JE|Cpb', CC[DU[1]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[DU[1]].length, CC[DU[48]] = [], CC[DU[32]] = DU[2], CC[DU[8]] = DU[2], CC[DU[6]] = -DU[0]), CC[DU[10]] = DU[2]; CC[DU[10]] < CC[DU[14]]; CC[DU[10]]++)
          if (CC[DU[5]] = CC[DU[16]].indexOf(CC[DU[1]][CC[DU[10]]]), CC[DU[5]] !== -DU[0])
            if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[5]];
            else {
              BU(CC[DU[6]] += CC[DU[5]] * DU[31], CC[DU[32]] |= CC[DU[6]] << CC[DU[8]], CC[DU[8]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
              do {
                BU(CC[DU[48]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[8]] -= DU[10])
              } while (CC[DU[8]] > DU[26]);
              CC[DU[6]] = -DU[0]
            } return CC[DU[6]] > -DU[0] && CC[DU[48]].push((CC[DU[32]] | CC[DU[6]] << CC[DU[8]]) & DU[11]), dU(CC[DU[48]])
      }

      function zC(...CC) {
        return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
      }
      CC[DU[12]] = DU[0];
      const IC = fU(CC[DU[2]]),
        wC = eJ(9);
      CC[DU[0]] = DU[18];
      try {
        function yC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[111]] = '|7y%x![^40w3uzmAv_fH=DOcnBJobjqFN,Xl8UZ$".9dIE{Cg#`~t?]1Y5PsT)aG<r&}/:e*QVLMk(+>S2ph@i6;KRW', CC[DU[38]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[38]].length, CC[DU[9]] = [], CC[DU[7]] = DU[2], CC[DU[8]] = DU[2], CC[DU[26]] = -DU[0]), CC[DU[10]] = DU[2]; CC[DU[10]] < CC[DU[15]]; CC[DU[10]]++)
            if (CC[DU[5]] = CC[DU[111]].indexOf(CC[DU[38]][CC[DU[10]]]), CC[DU[5]] !== -DU[0])
              if (CC[DU[26]] < DU[2]) CC[DU[26]] = CC[DU[5]];
              else {
                BU(CC[DU[26]] += CC[DU[5]] * DU[31], CC[DU[7]] |= CC[DU[26]] << CC[DU[8]], CC[DU[8]] += (CC[DU[26]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[9]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[8]] -= DU[10])
                } while (CC[DU[8]] > DU[26]);
                CC[DU[26]] = -DU[0]
              } return CC[DU[26]] > -DU[0] && CC[DU[9]].push((CC[DU[7]] | CC[DU[26]] << CC[DU[8]]) & DU[11]), dU(CC[DU[9]])
        }

        function kC(...CC) {
          return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = yC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
        }
        CC[DU[0]] = wC[kC(153)](IC)
      } catch (EU) {
        function vC(...CC) {
          for (BU(CC[DU[12]] = DU[0], CC[DU[0]] = ']RSFAWXrhk6%7"j)KOB34EG^`yv@s,iH&u9}dUnml*Vw1c_=Q!Zb;:Yf?Pz5<$~xLTIJNC#pg8t2>DMqe0a|+[/o.{(', CC[-DU[112]] = "" + (CC[DU[2]] || ""), CC[DU[14]] = CC[-DU[112]].length, CC[DU[9]] = [], CC[DU[7]] = DU[2], CC[DU[54]] = DU[2], CC[-DU[52]] = -DU[0]), CC[-DU[113]] = DU[2]; CC[-DU[113]] < CC[DU[14]]; CC[-DU[113]]++)
            if (CC[DU[114]] = CC[DU[0]].indexOf(CC[-DU[112]][CC[-DU[113]]]), CC[DU[114]] !== -DU[0])
              if (CC[-DU[52]] < DU[2]) CC[-DU[52]] = CC[DU[114]];
              else {
                BU(CC[-DU[52]] += CC[DU[114]] * DU[31], CC[DU[7]] |= CC[-DU[52]] << CC[DU[54]], CC[DU[54]] += (CC[-DU[52]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                do {
                  BU(CC[DU[9]].push(CC[DU[7]] & DU[11]), CC[DU[7]] >>= DU[10], CC[DU[54]] -= DU[10])
                } while (CC[DU[54]] > DU[26]);
                CC[-DU[52]] = -DU[0]
              } return CC[-DU[52]] > -DU[0] && CC[DU[9]].push((CC[DU[7]] | CC[-DU[52]] << CC[DU[54]]) & DU[11]), dU(CC[DU[9]])
        }

        function pC(CC) {
          return typeof WU[CC] === DU[17] ? WU[CC] = vC(VU[CC]) : WU[CC]
        }

        function nC(...CC) {
          BU(CC[DU[12]] = DU[2], CC[DU[115]] = function(...FC) {
            return FC[DU[12]] = DU[1], CC[DU[7]]({}, FC[DU[2]], FC[DU[0]])
          }, CC[DU[7]] = function(...FC) {
            if (BU(FC[DU[12]] = DU[15], FC[DU[16]] = {}), FC[DU[2]][FC[DU[0]] + FC[DU[1]]] !== DU[18]) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]];
            if (FC[DU[0]] === FC[DU[1]]) return DU[42];
            for (FC[DU[9]] = DU[2]; FC[DU[9]] < FC[DU[0]].length; FC[DU[9]]++) FC[DU[16]][FC[DU[0]][FC[DU[9]]]] === DU[18] && (FC[DU[16]][FC[DU[0]][FC[DU[9]]]] = DU[2]), FC[DU[16]][FC[DU[1]][FC[DU[9]]]] === DU[18] && (FC[DU[16]][FC[DU[1]][FC[DU[9]]]] = DU[2]), BU(FC[DU[16]][FC[DU[0]][FC[DU[9]]]]++, FC[DU[16]][FC[DU[1]][FC[DU[9]]]]--);
            for (FC[DU[14]] in FC[DU[16]])
              if (FC[DU[16]][FC[DU[14]]] !== DU[2]) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[41], DU[41];
            for (FC[DU[8]] = DU[0]; FC[DU[8]] < FC[DU[0]].length; FC[DU[8]]++)
              if (CC[DU[7]](FC[DU[2]], FC[DU[0]].substr(DU[2], FC[DU[8]]), FC[DU[1]].substr(DU[2], FC[DU[8]])) && CC[DU[7]](FC[DU[2]], FC[DU[0]].substr(FC[DU[8]]), FC[DU[1]].substr(FC[DU[8]])) || CC[DU[7]](FC[DU[2]], FC[DU[0]].substr(DU[2], FC[DU[8]]), FC[DU[1]].substr(FC[DU[1]].length - FC[DU[8]])) && CC[DU[7]](FC[DU[2]], FC[DU[0]].substr(FC[DU[8]]), FC[DU[1]].substr(DU[2], FC[DU[1]].length - FC[DU[8]]))) return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[42], DU[42];
            return FC[DU[2]][FC[DU[0]] + FC[DU[1]]] = DU[41], DU[41]
          }, console.log(CC[DU[115]]))
        }
        throw pC(154) in hU && nC(), BU(console[pC(155)](IC), wC[pC(DU[45])](IC, {
          [pC(DU[82]) + pC(DU[58])](...CC) {
            function FC(...CC) {
              for (BU(CC[DU[12]] = DU[0], CC[DU[116]] = '!AoF:QJnM[G8@OXm{1tb=W"Nf~;,<9]K^%aHpr*xRYhw.#Bge5vLTl(?4dy0VDsqEku/&}2jzZ6|+IP3)C7_cU$`Si>', CC[DU[38]] = "" + (CC[DU[2]] || ""), CC[DU[15]] = CC[DU[38]].length, CC[DU[9]] = [], CC[DU[32]] = DU[2], CC[DU[54]] = DU[2], CC[DU[6]] = -DU[0]), CC[DU[58]] = DU[2]; CC[DU[58]] < CC[DU[15]]; CC[DU[58]]++)
                if (CC[DU[44]] = CC[DU[116]].indexOf(CC[DU[38]][CC[DU[58]]]), CC[DU[44]] !== -DU[0])
                  if (CC[DU[6]] < DU[2]) CC[DU[6]] = CC[DU[44]];
                  else {
                    BU(CC[DU[6]] += CC[DU[44]] * DU[31], CC[DU[32]] |= CC[DU[6]] << CC[DU[54]], CC[DU[54]] += (CC[DU[6]] & DU[33]) > DU[34] ? DU[35] : DU[36]);
                    do {
                      BU(CC[DU[9]].push(CC[DU[32]] & DU[11]), CC[DU[32]] >>= DU[10], CC[DU[54]] -= DU[10])
                    } while (CC[DU[54]] > DU[26]);
                    CC[DU[6]] = -DU[0]
                  } return CC[DU[6]] > -DU[0] && CC[DU[9]].push((CC[DU[32]] | CC[DU[6]] << CC[DU[54]]) & DU[11]), dU(CC[DU[9]])
            }

            function zC(...CC) {
              return CC[DU[12]] = DU[0], typeof WU[CC[DU[2]]] === DU[17] ? WU[CC[DU[2]]] = FC(VU[CC[DU[2]]]) : WU[CC[DU[2]]]
            }
            return pC(159) + DU[117] in hU && function(...CC) {
              CC[DU[12]] = DU[2];
              const FC = require("path"),
                {
                  version: zC
                } = require("../../package"),
                {
                  version: IC
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: wC
                } = require("@redacted/components/package"),
                {
                  sdkVersion: cC
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), FC.resolve(__dirname, pC(160) + pC(161) + "js")
            }(), QU = [CC, {}], TU(pC(162), pC(163) + pC(164), pC(165) + zC(166))[zC(167) + zC(168)]
          }
        })), EU
      }
      const cC = KJ(9, CC[DU[0]]),
        gC = jt[DU[118]][qU(169)](DU[9]);
      return gC[zC(170) + zC(171) + "E"](9), jt[DU[118]].concat([gC, cC])
    }, PU = (...CC) => {
      CC[DU[12]] = DU[0];
      const FC = Jf(CC[DU[2]]);
      if (FC[qU(DU[67]) + qU(173)]) {
        function zC(...CC) {
          BU(CC[DU[12]] = DU[2], CC[DU[16]] = function(...FC) {
            return BU(FC[DU[12]] = DU[15], FC[DU[15]] = {}), FC[DU[1]].length !== FC[DU[2]].length + FC[DU[0]].length ? DU[41] : CC[DU[38]](FC[DU[2]], FC[DU[0]], FC[DU[1]], DU[2], DU[2], DU[2], FC[DU[15]])
          }, CC[DU[38]] = function(...FC) {
            return BU(FC[DU[12]] = DU[26], FC[DU[26]] = DU[41]), FC[DU[32]] >= FC[DU[1]].length ? DU[42] : FC[DU[8]]["" + FC[DU[15]] + FC[DU[9]] + FC[DU[32]]] !== DU[18] ? FC[DU[8]]["" + FC[DU[15]] + FC[DU[9]] + FC[DU[32]]] : (FC[DU[1]][FC[DU[32]]] === FC[DU[2]][FC[DU[15]]] && FC[DU[1]][FC[DU[32]]] === FC[DU[0]][FC[DU[9]]] ? FC[DU[26]] = CC[DU[38]](FC[DU[2]], FC[DU[0]], FC[DU[1]], FC[DU[15]] + DU[0], FC[DU[9]], FC[DU[32]] + DU[0], FC[DU[8]]) || CC[DU[38]](FC[DU[2]], FC[DU[0]], FC[DU[1]], FC[DU[15]], FC[DU[9]] + DU[0], FC[DU[32]] + DU[0], FC[DU[8]]) : FC[DU[1]][FC[DU[32]]] === FC[DU[2]][FC[DU[15]]] ? FC[DU[26]] = CC[DU[38]](FC[DU[2]], FC[DU[0]], FC[DU[1]], FC[DU[15]] + DU[0], FC[DU[9]], FC[DU[32]] + DU[0], FC[DU[8]]) : FC[DU[1]][FC[DU[32]]] === FC[DU[0]][FC[DU[9]]] && (FC[DU[26]] = CC[DU[38]](FC[DU[2]], FC[DU[0]], FC[DU[1]], FC[DU[15]], FC[DU[9]] + DU[0], FC[DU[32]] + DU[0], FC[DU[8]])), FC[DU[8]]["" + FC[DU[15]] + FC[DU[9]] + FC[DU[32]]] = FC[DU[26]], FC[DU[26]])
          }, console.log(CC[DU[16]]))
        }
        return qU(DU[62]) in hU && zC(), UU(eJ(FC[DU[119]])[qU(DU[60])](FC[qU(176) + qU(177)]))
      }
      throw new xf(FC[DU[119]])
    });
    var XU = zC(951);
    const mU = {
      description: "Bloxd Replay",
      accept: {
        [et.d]: et.b
      }
    };

    function LU() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, XU.e)()
    }

    function lU(CC) {
      return CC instanceof DOMException && "AbortError" === CC.name
    }
    async function eU() {
      try {
        const [CC] = await window.showOpenFilePicker({
          multiple: !1,
          types: [mU]
        }), FC = await CC.getFile();
        return {
          handle: CC,
          bytes: new Uint8Array(await FC.arrayBuffer())
        }
      } catch (CC) {
        if (lU(CC)) return null;
        throw CC
      }
    }
    async function sU(CC) {
      const FC = {
        mode: "readwrite"
      };
      return "granted" === await CC.queryPermission(FC) || "granted" === await CC.requestPermission(FC)
    }
    async function jU(CC) {
      if (CC && await sU(CC)) return CC;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, et.i)(),
          types: [mU]
        })
      } catch (FC) {
        if (lU(FC)) return null;
        throw FC
      }
    }
    async function KU(CC, FC) {
      const zC = await CC.createWritable();
      await zC.write(new Blob([FC], {
        type: et.d
      })), await zC.close()
    }
    var YU = zC(11124);
    let rU = !1;
    async function AU(CC, FC) {
      var zC, IC;
      const {
        files: wC
      } = FC, cC = wC.replayKey();
      if (null === cC) return "none";
      if (rU) throw new Error(YU.d.saveBusy.text);
      const gC = null !== (zC = null === (IC = wC.saveRefusal) || void 0 === IC ? void 0 : IC.call(wC)) && void 0 !== zC ? zC : null;
      if (null !== gC) throw new Error(gC);
      if (!FC.pickerSupported() && !FC.downloadSupported()) throw new Error(YU.d.appCantSave.text);
      rU = !0;
      try {
        return await oU(CC, FC, cC)
      } finally {
        rU = !1
      }
    }
    async function oU(CC, FC, zC) {
      const {
        files: IC
      } = FC, wC = () => IC.replayKey() === zC, cC = (CC, FC) => {
        wC() && IC.markSaved(CC, FC)
      };
      let gC = null;
      if (FC.pickerSupported()) {
        try {
          if (gC = await FC.chooseFile(CC ? null : IC.fileHandle()), null === gC) return "EF"
        } catch (kC) {
          FC.onFallback(kC)
        }
        if (!wC()) throw new Error(YU.d.saveClosed.text)
      }
      const yC = await IC.encode();
      if (null === yC) {
        if (null !== gC) throw new Error(YU.d.saveClosed.text);
        return "none"
      }
      if (null !== gC) try {
        return await FC.write(gC, yC), cC(gC), "written"
      } catch (kC) {
        FC.onFallback(kC)
      }
      return cC(null, FC.download(yC)), "downloaded"
    }
    var CS = zC(43414),
      FS = zC(11122),
      zS = zC(11154),
      IS = zC(43420);
    const wS = [{
        label: "Linear",
        easing: IS.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: IS.f
      }, {
        label: "Ease Out",
        easing: IS.h
      }, {
        label: "Ease In Out",
        easing: IS.b
      }],
      cS = 200,
      gS = 150;

    function yS(CC) {
      const FC = CC => Number(CC.toFixed(3)).toString();
      return `cubic-bezier(${FC(CC[0])}, ${FC(CC[1])}, ${FC(CC[2])}, ${FC(CC[3])})`
    }

    function kS(CC, FC) {
      return {
        cx: 25 + CC * gS,
        cy: 25 + (1 - FC) * gS
      }
    }

    function GS(CC, FC, zC) {
      const IC = CC - zC.left,
        wC = FC - zC.top;
      return {
        x: jC.e.clamp((IC - 25) / gS, 0, 1),
        y: jC.e.clamp(1 - (wC - 25) / gS, -1, 2)
      }
    }

    function vS(CC, FC, zC, IC, wC) {
      return {
        x: (0, IS.r)(CC, zC, wC),
        y: (0, IS.r)(FC, IC, wC)
      }
    }
    const pS = (0, cC.memo)((function(CC) {
        let {
          value: FC,
          onChange: zC
        } = CC;
        const IC = (0, cC.useRef)(null),
          wC = (0, cC.useRef)(null),
          [gC, yC] = (0, cC.useState)(null),
          kC = (0, cC.useCallback)((() => {
            const CC = IC.current;
            if (!CC) return;
            const zC = CC.getContext("2d");
            if (!zC) return;
            const wC = window.devicePixelRatio || 1;
            CC.width = cS * wC, CC.height = cS * wC, zC.setTransform(wC, 0, 0, wC, 0, 0), zC.clearRect(0, 0, cS, cS), zC.fillStyle = "rgba(38, 52, 93, 0.85)", zC.fillRect(0, 0, cS, cS), zC.beginPath();
            const cC = kS(0, 0),
              yC = kS(1, 1);
            zC.moveTo(cC.cx, cC.cy), zC.lineTo(yC.cx, yC.cy), zC.strokeStyle = "rgba(164, 164, 164, 0.35)", zC.setLineDash([3, 3]), zC.stroke(), zC.setLineDash([]);
            const [kC, GC, vC, pC] = FC, nC = kS(kC, GC), MC = kS(vC, pC);
            zC.strokeStyle = "rgba(252, 211, 115, 0.55)", zC.lineWidth = 1.5, zC.beginPath(), zC.moveTo(cC.cx, cC.cy), zC.lineTo(nC.cx, nC.cy), zC.moveTo(yC.cx, yC.cy), zC.lineTo(MC.cx, MC.cy), zC.stroke(), zC.strokeStyle = "#fcd373", zC.lineWidth = 2, zC.beginPath();
            for (let FC = 0; FC <= 50; FC++) {
              const CC = vS(kC, GC, vC, pC, FC / 50),
                IC = kS(CC.x, CC.y);
              0 === FC ? zC.moveTo(IC.cx, IC.cy) : zC.lineTo(IC.cx, IC.cy)
            }
            zC.stroke();
            const NC = (CC, FC, IC) => {
              zC.beginPath(), zC.arc(CC, FC, IC ? 6 : 5, 0, 2 * Math.PI), zC.fillStyle = IC ? "#ffb914" : "#fcd373", zC.fill(), zC.strokeStyle = "#1a1f2e", zC.lineWidth = 1.5, zC.stroke()
            };
            NC(nC.cx, nC.cy, "p1" === gC), NC(MC.cx, MC.cy, "p2" === gC)
          }), [gC, FC]);
        (0, cC.useEffect)((() => {
          kC()
        }), [kC]);
        const GC = (0, cC.useCallback)(((CC, cC) => {
            const gC = IC.current,
              yC = wC.current;
            if (!gC || !yC) return;
            const kC = gC.getBoundingClientRect(),
              {
                x: GC,
                y: vC
              } = GS(CC, cC, kC);
            zC("p1" === yC ? [GC, vC, FC[2], FC[3]] : [FC[0], FC[1], GC, vC])
          }), [zC, FC]),
          vC = (0, cC.useCallback)((CC => {
            const zC = IC.current;
            if (!zC) return;
            const cC = zC.getBoundingClientRect();
            let {
              x: gC,
              y: kC
            } = GS(CC.clientX, CC.clientY, cC);
            gC = jC.e.clamp(gC, 0, 1), kC = jC.e.clamp(kC, 0, 1);
            const [vC, pC, nC, MC] = FC.map((CC => jC.e.clamp(CC, 0, 1))), NC = Math.hypot(gC - vC, kC - pC), iC = Math.hypot(gC - nC, kC - MC), tC = NC <= iC ? "p1" : "p2";
            ("p1" === tC ? NC : iC) > .12 || (wC.current = tC, yC(tC), zC.setPointerCapture(CC.pointerId), GC(CC.clientX, CC.clientY))
          }), [GC, FC]),
          nC = (0, cC.useCallback)((CC => {
            wC.current && GC(CC.clientX, CC.clientY)
          }), [GC]),
          MC = (0, cC.useCallback)((CC => {
            wC.current = null, yC(null), CC.currentTarget.hasPointerCapture(CC.pointerId) && CC.currentTarget.releasePointerCapture(CC.pointerId)
          }), []);
        return (0, pC.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, pC.jsx)("canvas", {
            ref: IC,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: cS,
              height: cS
            },
            onPointerDown: vC,
            onPointerMove: nC,
            onPointerUp: MC,
            onPointerCancel: MC
          }), (0, pC.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: yS(FC)
          })]
        })
      })),
      nS = 12;

    function MS(CC, FC, zC) {
      const IC = window.innerWidth,
        wC = window.innerHeight,
        cC = FC / 2;
      let gC = CC.left + CC.width / 2;
      gC = Math.max(nS + cC, Math.min(gC, IC - nS - cC));
      const yC = CC.top - 8 - nS,
        kC = wC - CC.bottom - 8 - nS,
        GC = yC < zC && kC >= yC;
      let vC;
      if (GC) {
        vC = CC.bottom + 8;
        vC + zC > wC - nS && (vC = wC - nS - zC), vC = Math.max(nS, vC)
      } else {
        vC = CC.top - 8;
        vC - zC < nS && (vC = nS + zC)
      }
      return {
        left: gC,
        top: vC,
        placeBelow: GC
      }
    }

    function NS(CC) {
      return {
        left: CC.left + CC.width / 2,
        top: CC.top - 8
      }
    }

    function iS(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return (0, cC.useLayoutEffect)((() => {
        const zC = CC.current;
        if (!zC) return;
        const {
          width: wC,
          height: cC
        } = zC.getBoundingClientRect();
        IC(MS(FC, wC, cC))
      }), [FC, CC]), zC
    }

    function tS(CC, FC, zC) {
      (0, cC.useEffect)((() => (0, Kp.c)("pointerdown", (IC => {
        var wC, cC;
        const gC = IC.target;
        gC instanceof Node && (null !== (wC = CC.current) && void 0 !== wC && wC.contains(gC) || null !== zC && void 0 !== zC && null !== (cC = zC.current) && void 0 !== cC && cC.contains(gC) || (0, Hz.i)(gC) || FC())
      }))), [zC, FC, CC])
    }

    function JS(CC) {
      let {
        label: FC,
        value: zC,
        onChange: IC
      } = CC;
      return (0, pC.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, pC.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: FC
        }), (0, pC.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((CC, FC) => (0, pC.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, pC.jsx)("span", {
              children: CC
            }), (0, pC.jsx)("input", {
              type: "number",
              step: "any",
              value: zC[FC],
              onChange: CC => {
                const wC = Number.parseFloat(CC.target.value);
                if (Number.isNaN(wC)) return;
                const cC = [zC[0], zC[1], zC[2]];
                cC[FC] = wC, IC(cC)
              }
            })]
          }, CC)))
        })]
      })
    }
    const fS = (0, cC.memo)((function(CC) {
        var FC, zC, IC;
        let {
          keyframe: wC,
          anchor: gC,
          hasOutgoingSegment: kC,
          onClose: GC,
          onApply: vC,
          onDelete: nC,
          onUseCurrentCamera: MC
        } = CC;
        const NC = (0, cC.useRef)(null),
          iC = iS(NC, gC.rect),
          [tC, JC] = (0, cC.useState)((() => [wC.position[0], wC.position[1], wC.position[2]])),
          [fC, UC] = (0, cC.useState)((() => [wC.direction[0], wC.direction[1], wC.direction[2]])),
          [SC, PC] = (0, cC.useState)((() => wC.easing));
        (0, cC.useEffect)((() => {
          JC([wC.position[0], wC.position[1], wC.position[2]]), UC([wC.direction[0], wC.direction[1], wC.direction[2]]), PC(wC.easing)
        }), [wC]), tS(NC, GC);
        const WC = (0, cC.useCallback)((() => {
            vC({
              tn: wC.tn,
              position: tC,
              direction: fC,
              easing: SC
            }), GC()
          }), [fC, SC, wC.tn, vC, GC, tC]),
          VC = (0, cC.useCallback)((() => {
            nC(wC.tn), GC()
          }), [wC.tn, nC, GC]),
          aC = (0, cC.useCallback)((() => {
            const CC = MC();
            CC && (JC([CC.position[0], CC.position[1], CC.position[2]]), UC([CC.direction[0], CC.direction[1], CC.direction[2]]))
          }), [MC]),
          HC = NS(gC.rect);
        return (0, pC.jsxs)(zc.d, {
          level: 3,
          ref: NC,
          className: yC()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (FC = null === iC || void 0 === iC ? void 0 : iC.placeBelow) && void 0 !== FC && FC,
            Positioned: null !== iC
          }),
          style: {
            left: `${null!==(zC=null===iC||void 0===iC?void 0:iC.left)&&void 0!==zC?zC:HC.left}px`,
            top: `${null!==(IC=null===iC||void 0===iC?void 0:iC.top)&&void 0!==IC?IC:HC.top}px`
          },
          onPointerDown: CC => {
            CC.stopPropagation()
          },
          children: [(0, pC.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, pC.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, pC.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", gC.tn]
            })]
          }), (0, pC.jsx)(JS, {
            label: "Position",
            value: tC,
            onChange: JC
          }), (0, pC.jsx)(JS, {
            label: "Direction",
            value: fC,
            onChange: UC
          }), kC && (0, pC.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, pC.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, pC.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: wS.map((CC => {
                const FC = (zC = SC, IC = CC.easing, zC[0] === IC[0] && zC[1] === IC[1] && zC[2] === IC[2] && zC[3] === IC[3]);
                var zC, IC;
                return (0, pC.jsx)(wc.bb, {
                  className: yC()("ReplayKeyframePopoverPreset", {
                    Active: FC
                  }),
                  onClick: () => {
                    PC(CC.easing)
                  },
                  children: CC.label
                }, CC.label)
              }))
            }), (0, pC.jsx)(pS, {
              value: SC,
              onChange: PC
            })]
          }), (0, pC.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, pC.jsx)(wc.h, {
              className: "ReplayViewerCompactButton",
              onClick: aC,
              children: "Use current view"
            }), (0, pC.jsx)(wc.q, {
              className: "ReplayViewerCompactButton",
              onClick: WC,
              children: "Apply"
            }), (0, pC.jsx)(wc.V, {
              className: "ReplayViewerCompactButton",
              onClick: VC,
              children: "Delete"
            })]
          })]
        })
      })),
      US = (0, cC.memo)((function(CC) {
        var FC, zC, IC;
        let {
          anchor: wC,
          hasPlaybackMark: gC,
          onClose: kC,
          onMark: GC,
          onZoom: vC,
          onCrop: nC,
          onDeleteKeyframes: MC,
          onClearMark: NC
        } = CC;
        const iC = (0, cC.useRef)(null),
          tC = iS(iC, wC.rect),
          JC = NS(wC.rect),
          fC = {
            startTick: wC.startTick,
            endTick: wC.endTick
          },
          UC = wC.endTick > wC.startTick;
        return tS(iC, kC), (0, pC.jsx)(zc.d, {
          level: 3,
          ref: iC,
          className: yC()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (FC = null === tC || void 0 === tC ? void 0 : tC.placeBelow) && void 0 !== FC && FC,
            Positioned: null !== tC
          }),
          style: {
            left: `${null!==(zC=null===tC||void 0===tC?void 0:tC.left)&&void 0!==zC?zC:JC.left}px`,
            top: `${null!==(IC=null===tC||void 0===tC?void 0:tC.top)&&void 0!==IC?IC:JC.top}px`
          },
          onPointerDown: CC => {
            CC.stopPropagation()
          },
          children: (0, pC.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, pC.jsx)(wc.q, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                GC(fC)
              },
              disabled: !UC,
              children: (0, pC.jsx)("span", {
                children: " Play range "
              })
            }), (0, pC.jsx)(wc.h, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                vC(fC)
              },
              children: (0, pC.jsx)("span", {
                children: " Zoom "
              })
            }), (0, pC.jsx)(wc.bb, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                nC(fC)
              },
              disabled: !UC,
              children: (0, pC.jsx)("span", {
                children: " Crop "
              })
            }), (0, pC.jsx)(wc.bb, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                MC(fC)
              },
              children: (0, pC.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), gC && (0, pC.jsx)(wc.bb, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                NC()
              },
              children: (0, pC.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var SS = zC(5950);

    function PS(CC, FC, zC, IC, wC) {
      const cC = [];
      for (const gC of CC) {
        const CC = (0, zS.N)(gC.tn, FC, zC),
          yC = cC[cC.length - 1];
        void 0 !== yC && (CC - yC.left) / 100 * IC < wC ? yC.markers.push(gC) : cC.push({
          left: CC,
          markers: [gC]
        })
      }
      return cC.flatMap((CC => {
        const IC = CC.markers.filter((CC => CC.tn >= FC)),
          wC = 0 === IC.length ? -1 : (0, zS.N)(IC[0].tn, FC, zC);
        return wC >= 0 && wC <= 100 ? [{
          left: wC,
          markers: IC
        }] : []
      }))
    }

    function WS(CC) {
      CC.stopPropagation()
    }

    function VS(CC) {
      let {
        cluster: FC,
        sn: zC,
        onSeek: IC
      } = CC;
      const [wC] = FC.markers, cC = FC.markers.length, gC = FC.markers.every((CC => CC.tone === wC.tone));
      return (0, pC.jsx)(eG.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, pC.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: FC.markers.map(((CC, FC) => (0, pC.jsxs)("div", {
            children: [(0, pC.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, zS.s)(CC.tn, zC)
            }), " ", CC.label]
          }, FC)))
        }),
        children: (0, pC.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": gC ? wC.tone : "neutral",
          style: {
            left: `${FC.left}%`
          },
          onPointerDown: WS,
          onClick: () => {
            IC(wC.tn)
          },
          "aria-label": 1 === cC ? wC.label : `${cC} moments, the first: ${wC.label}`,
          children: 1 === cC ? (0, pC.jsx)(TC.d, {
            name: wC.icon
          }) : cC
        })
      })
    }
    const aS = (0, cC.memo)((function(CC) {
        let {
          moments: FC,
          viewStart: zC,
          viewEnd: IC,
          sn: wC,
          onSeekMoment: gC
        } = CC;
        const yC = (0, cC.useRef)(null),
          [kC, GC] = (0, cC.useState)({
            track: 0,
            marker: 0
          });
        (0, cC.useEffect)((() => {
          const CC = yC.current,
            FC = () => {
              GC({
                track: CC.clientWidth,
                marker: parseFloat(getComputedStyle(CC).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            zC = new ResizeObserver(FC);
          zC.observe(CC), window.addEventListener("resize", FC);
          const IC = window.matchMedia("(pointer: coarse)");
          return IC.addEventListener("change", FC), () => {
            zC.disconnect(), window.removeEventListener("resize", FC), IC.removeEventListener("change", FC)
          }
        }), []);
        const vC = (0, cC.useMemo)((() => kC.track > 0 ? PS(FC.markers, zC, IC, kC.track, kC.marker) : []), [FC.markers, IC, zC, kC]);
        return (0, pC.jsx)("div", {
          ref: yC,
          className: "ReplayTimelineMoments",
          children: vC.map((CC => (0, pC.jsx)(VS, {
            cluster: CC,
            sn: wC,
            onSeek: gC
          }, CC.markers[0].tn)))
        })
      })),
      HS = (0, cC.memo)((function(CC) {
        let {
          moments: FC
        } = CC;
        return null === FC.followed ? null : (0, pC.jsx)(SS.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, pC.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: FC.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: FC.scope,
          onChange: FC.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      RS = (0, cC.memo)((function(CC) {
        var FC, zC;
        let {
          maxTick: IC,
          displayTick: wC,
          sn: gC,
          cameraKeyframes: kC,
          playbackMark: GC,
          moments: vC,
          onSeek: nC,
          onPause: MC,
          onScrubTickChange: NC,
          onMoveCameraKeyframe: iC,
          onUpdateCameraKeyframe: tC,
          onDeleteCameraKeyframe: JC,
          onUseCurrentCamera: fC,
          onMarkRange: UC,
          onCropRange: SC,
          onDeleteKeyframesInRange: PC,
          onClearMark: WC,
          zoomLevel: VC,
          onZoomLevelChange: aC
        } = CC;
        const HC = (0, cC.useRef)(null),
          RC = (0, cC.useRef)(null),
          OC = (0, cC.useRef)(!1),
          bC = (0, cC.useRef)(!1),
          xC = (0, cC.useRef)(VC),
          ZC = (0, cC.useRef)(null),
          EC = (0, cC.useRef)(null),
          QC = (0, cC.useRef)(null),
          DC = (0, cC.useRef)(null),
          [uC, qC] = (0, cC.useState)(null),
          [dC, hC] = (0, cC.useState)(wC),
          [TC, BC] = (0, cC.useState)(null),
          [XC, mC] = (0, cC.useState)(null),
          [LC, lC] = (0, cC.useState)(null),
          [eC, sC] = (0, cC.useState)(null),
          jC = (0, cC.useMemo)((() => kC.map((CC => CC.tn))), [kC]),
          KC = null !== uC && void 0 !== uC ? uC : wC,
          {
            viewStart: YC,
            viewEnd: rC
          } = (0, cC.useMemo)((() => (0, zS.o)({
            maxTick: IC,
            zoomLevel: VC,
            centerTick: dC
          })), [IC, VC, dC]);
        (0, cC.useEffect)((() => {
          if (null !== uC || null !== EC.current || null !== QC.current || null !== DC.current) return;
          if (OC.current) return void(OC.current = !1);
          if (bC.current) return void(bC.current = !1);
          const CC = xC.current !== VC;
          xC.current = VC, CC && hC(wC)
        }), [VC, wC, uC]);
        const AC = (0, cC.useCallback)((CC => {
            let FC = (0, zS.k)(CC, IC);
            return GC && (FC = Math.max(GC.inTick, Math.min(FC, GC.outTick))), FC
          }), [IC, GC]),
          oC = (0, cC.useCallback)((CC => {
            var FC;
            const zC = (0, zS.F)(CC, gC, GC, null !== (FC = null === vC || void 0 === vC ? void 0 : vC.gameMark) && void 0 !== FC ? FC : null);
            zC.clearMark && WC(), zC.pastMark ? (MC(), nC(zC.tn, {
              ignorePlaybackMark: !0
            })) : nC(zC.tn)
          }), [null === vC || void 0 === vC ? void 0 : vC.gameMark, WC, MC, nC, GC, gC]),
          CF = (0, cC.useCallback)(((CC, FC) => {
            const zC = AC(CC);
            nC(zC), FC && hC(zC)
          }), [AC, nC]),
          FF = (0, cC.useCallback)(((CC, FC) => {
            const zC = AC(CC);
            qC(zC), NC(zC), CF(zC, FC)
          }), [AC, CF, NC]),
          zF = (0, cC.useCallback)((() => {
            qC((CC => (null !== CC && hC(CC), null))), NC(null)
          }), [NC]),
          IF = (0, cC.useCallback)((() => {
            lC(null), sC(null)
          }), []),
          wF = (0, cC.useCallback)((CC => {
            const FC = HC.current;
            if (!FC) return 0;
            const zC = (0, zS.y)(CC, FC);
            return (0, zS.k)((0, zS.E)(zC, YC, rC), IC)
          }), [IC, rC, YC]),
          cF = (0, cC.useCallback)((CC => {
            const FC = RC.current;
            if (!FC) return 0;
            const zC = (0, zS.y)(CC, FC);
            return (0, zS.k)((0, zS.E)(zC, 0, IC), IC)
          }), [IC]),
          gF = (0, cC.useMemo)((() => {
            if (!TC) return [...jC];
            const CC = jC.filter((CC => CC !== TC.fromTick));
            return CC.push(TC.previewTick), CC.sort(((CC, FC) => CC - FC)), CC
          }), [jC, TC]),
          yF = (0, cC.useMemo)((() => {
            var CC;
            return XC && null !== (CC = kC.find((CC => CC.tn === XC.tn))) && void 0 !== CC ? CC : null
          }), [kC, XC]),
          kF = (0, cC.useMemo)((() => !!yF && kC.some((CC => CC.tn > yF.tn))), [kC, yF]);
        (0, cC.useEffect)((() => {
          XC && !yF && mC(null)
        }), [XC, yF]), (0, cC.useEffect)((() => {
          if (!eC) return () => {};
          const CC = CC => {
            "Escape" === CC.key && IF()
          };
          return window.addEventListener("keydown", CC), () => {
            window.removeEventListener("keydown", CC)
          }
        }), [IF, eC]);
        const GF = (0, cC.useCallback)(((CC, FC) => {
            IF(), MC(), nC(CC, {
              ignorePlaybackMark: !0
            }), mC({
              tn: CC,
              rect: FC.getBoundingClientRect()
            })
          }), [IF, MC, nC]),
          vF = (0, cC.useCallback)(((CC, FC) => zC => {
            0 === zC.button && (zC.stopPropagation(), mC(null), IF(), MC(), ZC.current = {
              fromTick: CC,
              startX: zC.clientX,
              startY: zC.clientY,
              didDrag: !1,
              track: FC
            }, BC({
              fromTick: CC,
              previewTick: CC,
              track: FC
            }), zC.currentTarget.setPointerCapture(zC.pointerId))
          }), [IF, MC]),
          pF = (0, cC.useCallback)((CC => {
            if (!TC) return;
            CC.stopPropagation();
            const FC = ZC.current;
            if (FC && !FC.didDrag) {
              const zC = CC.clientX - FC.startX,
                IC = CC.clientY - FC.startY;
              Math.hypot(zC, IC) > zS.e && (FC.didDrag = !0, (0, uF.x)())
            }
            const zC = "detail" === TC.track ? wF(CC.clientX) : cF(CC.clientX);
            zC !== TC.previewTick && BC({
              ...TC,
              previewTick: zC
            })
          }), [TC, wF, cF]),
          nF = (0, cC.useCallback)((CC => {
            if (!TC) return;
            CC.stopPropagation();
            const FC = ZC.current,
              zC = "detail" === TC.track ? wF(CC.clientX) : cF(CC.clientX);
            FC && !FC.didDrag ? GF(FC.fromTick, CC.currentTarget) : zC !== TC.fromTick && iC(TC.fromTick, zC), BC(null), ZC.current = null, CC.currentTarget.releasePointerCapture(CC.pointerId)
          }), [TC, iC, GF, wF, cF]),
          MF = (0, cC.useCallback)((CC => {
            if (0 !== CC.button) return;
            mC(null), MC();
            const FC = wF(CC.clientX);
            EC.current = {
              pointerId: CC.pointerId,
              startX: CC.clientX,
              startY: CC.clientY,
              startTick: FC,
              currentTick: FC,
              didSelect: !1
            }, lC(null), sC(null), CC.currentTarget.setPointerCapture(CC.pointerId)
          }), [MC, wF]),
          NF = (0, cC.useCallback)((CC => {
            const FC = EC.current;
            if (!FC || FC.pointerId !== CC.pointerId) return;
            const zC = wF(CC.clientX);
            if (FC.currentTick = zC, !FC.didSelect) {
              const zC = CC.clientX - FC.startX,
                IC = CC.clientY - FC.startY;
              if (Math.hypot(zC, IC) <= zS.e) return;
              FC.didSelect = !0
            }
            const IC = Math.min(FC.startTick, zC),
              wC = Math.max(FC.startTick, zC);
            lC({
              startTick: IC,
              endTick: wC
            })
          }), [wF]),
          iF = (0, cC.useCallback)((CC => {
            const FC = EC.current;
            if (!FC || FC.pointerId !== CC.pointerId) return;
            if (EC.current = null, CC.currentTarget.releasePointerCapture(CC.pointerId), !FC.didSelect) return IF(), void CF(FC.startTick, !0);
            const zC = wF(CC.clientX),
              IC = Math.min(FC.startTick, zC),
              wC = Math.max(FC.startTick, zC),
              cC = {
                startTick: IC,
                endTick: wC
              };
            lC(cC);
            const gC = HC.current;
            if (!gC) return;
            const yC = gC.getBoundingClientRect(),
              kC = (0, zS.N)(IC, YC, rC) / 100,
              GC = (0, zS.N)(wC, YC, rC) / 100,
              vC = yC.left + kC * yC.width,
              pC = yC.left + GC * yC.width;
            sC({
              ...cC,
              rect: new DOMRect(vC, yC.top, Math.max(pC - vC, 1), yC.height)
            })
          }), [IF, CF, wF, rC, YC]),
          tF = (0, cC.useCallback)((CC => FC => {
            if (0 !== FC.button) return;
            FC.stopPropagation(), mC(null), IF(), MC(), QC.current = {
              pointerId: FC.pointerId,
              track: CC
            }, FC.currentTarget.setPointerCapture(FC.pointerId);
            const zC = "detail" === CC ? wF(FC.clientX) : cF(FC.clientX);
            FF(zC, !1)
          }), [IF, MC, FF, wF, cF]),
          JF = (0, cC.useCallback)((CC => {
            const FC = QC.current;
            if (!FC || FC.pointerId !== CC.pointerId) return;
            CC.stopPropagation();
            const zC = "detail" === FC.track ? wF(CC.clientX) : cF(CC.clientX);
            FF(zC, !1)
          }), [FF, wF, cF]),
          fF = (0, cC.useCallback)((CC => {
            const FC = QC.current;
            FC && FC.pointerId === CC.pointerId && (CC.stopPropagation(), QC.current = null, CC.currentTarget.releasePointerCapture(CC.pointerId), zF())
          }), [zF]),
          UF = (0, cC.useCallback)((CC => {
            0 === CC.button && (IF(), MC(), DC.current = {
              pointerId: CC.pointerId
            }, CC.currentTarget.setPointerCapture(CC.pointerId), FF(cF(CC.clientX), !0))
          }), [IF, MC, FF, cF]),
          SF = (0, cC.useCallback)((CC => {
            const FC = DC.current;
            FC && FC.pointerId === CC.pointerId && FF(cF(CC.clientX), !0)
          }), [FF, cF]),
          PF = (0, cC.useCallback)((CC => {
            const FC = DC.current;
            FC && FC.pointerId === CC.pointerId && (DC.current = null, CC.currentTarget.releasePointerCapture(CC.pointerId), zF())
          }), [zF]),
          WF = (0, cC.useCallback)((CC => {
            const FC = Math.max(1, CC.endTick - CC.startTick + 1),
              zC = IC + 1,
              wC = zC / FC,
              cC = Math.max(1, Math.ceil(zC / wC)),
              gC = CC.startTick + Math.floor((cC - 1) / 2);
            bC.current = !0, xC.current = wC, hC((0, zS.k)(gC, IC)), aC(wC), IF()
          }), [IF, IC, aC]),
          VF = (0, cC.useCallback)((CC => {
            UC(CC), IF()
          }), [IF, UC]),
          aF = (0, cC.useCallback)((CC => {
            SC(CC), IF()
          }), [IF, SC]),
          HF = (0, cC.useCallback)((CC => {
            PC(CC), IF()
          }), [IF, PC]),
          RF = (0, cC.useCallback)((() => {
            WC(), IF()
          }), [IF, WC]);
        (0, cC.useEffect)((() => {
          const CC = HC.current;
          if (!CC) return () => {};
          const FC = FC => {
            FC.preventDefault();
            const zC = (0, zS.y)(FC.clientX, CC),
              wC = (0, zS.k)((0, zS.E)(zC, YC, rC), IC),
              cC = FC.deltaY < 0 ? "in" : "out",
              gC = (0, zS.J)(VC, cC);
            gC !== VC && (OC.current = !0, hC(wC), aC(gC))
          };
          return CC.addEventListener("wheel", FC, {
            passive: !1
          }), () => {
            CC.removeEventListener("wheel", FC)
          }
        }), [IC, aC, rC, YC, VC]);
        const OF = (0, zS.N)(KC, YC, rC),
          bF = (0, zS.D)(KC, IC),
          xF = (0, zS.D)(YC, IC),
          ZF = IC > 0 ? (0, zS.D)(rC, IC) : 100,
          EF = null !== GC,
          QF = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.inTick) && void 0 !== FC ? FC : 0,
          DF = null !== (zC = null === GC || void 0 === GC ? void 0 : GC.outTick) && void 0 !== zC ? zC : IC,
          qF = (0, zS.D)(QF, IC),
          dF = Math.max((0, zS.D)(DF, IC) - qF, 0),
          hF = (0, zS.N)(Math.max(QF, YC), YC, rC),
          TF = (0, zS.N)(Math.min(DF, rC), YC, rC),
          BF = Math.max(TF - hF, 0),
          XF = EF && DF >= YC && QF <= rC,
          mF = (0, zS.N)(QF, YC, rC),
          LF = (0, zS.N)(DF, YC, rC),
          lF = EF && QF >= YC && QF <= rC,
          eF = EF && DF >= YC && DF <= rC,
          sF = (0, zS.D)(QF, IC),
          jF = (0, zS.D)(DF, IC),
          KF = null !== LC && void 0 !== LC ? LC : eC ? {
            startTick: eC.startTick,
            endTick: eC.endTick
          } : null,
          YF = KF ? (0, zS.N)(Math.max(KF.startTick, YC), YC, rC) : 0,
          rF = KF ? (0, zS.N)(Math.min(KF.endTick, rC), YC, rC) : 0,
          AF = Math.max(rF - YF, 0),
          oF = null !== KF && KF.endTick >= YC && KF.startTick <= rC,
          Cz = (0, cC.useMemo)((() => (0, zS.B)(0, IC, gC)), [IC, gC]),
          Fz = (0, cC.useMemo)((() => (0, zS.B)(YC, rC, gC)), [YC, rC, gC]),
          zz = (0, cC.useMemo)((() => gF.filter((CC => CC >= YC && CC <= rC))), [gF, rC, YC]),
          Iz = (0, cC.useCallback)(((CC, FC, zC) => {
            const wC = "detail" === FC ? (0, zS.N)(CC, YC, rC) : (0, zS.D)(CC, IC),
              cC = null !== TC && zC === TC.fromTick,
              gC = null !== XC && XC.tn === zC;
            return (0, pC.jsx)("button", {
              type: "button",
              className: yC()("ReplayTimelineCameraKeyframeMarker", "detail" === FC ? "Detail" : "Overview", {
                Dragging: cC,
                Selected: gC
              }),
              style: {
                left: `${wC}%`
              },
              onPointerDown: vF(zC, FC),
              onPointerMove: pF,
              onPointerUp: nF,
              onPointerCancel: nF,
              "aria-label": `Camera keyframe at tick ${zC}`
            }, `cam-${FC}-${zC}`)
          }), [vF, XC, nF, TC, IC, pF, rC, YC]),
          wz = (0, cC.useCallback)((CC => TC && CC === TC.previewTick ? TC.fromTick : CC), [TC]);
        return IC <= 0 ? null : (0, pC.jsxs)("div", {
          className: "ReplayTimeline",
          children: [XC && yF && (0, NN.createPortal)((0, pC.jsx)(fS, {
            keyframe: yF,
            anchor: XC,
            hasOutgoingSegment: kF,
            onClose: () => {
              mC(null)
            },
            onApply: tC,
            onDelete: JC,
            onUseCurrentCamera: fC
          }), (0, nt.h)()), eC && (0, NN.createPortal)((0, pC.jsx)(US, {
            anchor: eC,
            hasPlaybackMark: EF,
            onClose: IF,
            onMark: VF,
            onZoom: WF,
            onCrop: aF,
            onDeleteKeyframes: HF,
            onClearMark: RF
          }), (0, nt.h)()), (0, pC.jsxs)("div", {
            className: yC()("ReplayTimelineOverviewSection", {
              Hidden: VC <= 1
            }),
            children: [(0, pC.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, pC.jsxs)("div", {
              ref: RC,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: UF,
              onPointerMove: SF,
              onPointerUp: PF,
              onPointerCancel: PF,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": IC,
              "aria-valuenow": KC,
              tabIndex: 0,
              children: [Cz.map((CC => {
                const FC = (0, zS.D)(CC, IC);
                return (0, pC.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${FC}%`
                  }
                }, CC)
              })), EF && (0, pC.jsxs)(pC.Fragment, {
                children: [(0, pC.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${qF}%`,
                    width: `${dF}%`
                  }
                }), (0, pC.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${sF}%`
                  },
                  "aria-hidden": !0
                }), (0, pC.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${jF}%`
                  },
                  "aria-hidden": !0
                })]
              }), gF.map((CC => Iz(CC, "overview", wz(CC)))), (0, pC.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${xF}%`,
                  width: `${Math.max(ZF-xF,.5)}%`
                }
              }), (0, pC.jsx)("button", {
                type: "button",
                className: yC()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== uC
                }),
                "data-click-sound": "off",
                style: {
                  left: `${bF}%`
                },
                onPointerDown: tF("overview"),
                onPointerMove: JF,
                onPointerUp: fF,
                onPointerCancel: fF,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, pC.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, pC.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, pC.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), vC && (0, pC.jsx)(HS, {
                moments: vC
              }), (0, pC.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, zS.s)(YC, gC), " \u2013 ", (0, zS.s)(rC, gC), VC > 1 && (0, pC.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, zS.v)(VC)
                })]
              })]
            }), (0, pC.jsxs)("div", {
              ref: HC,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: MF,
              onPointerMove: NF,
              onPointerUp: iF,
              onPointerCancel: iF,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": YC,
              "aria-valuemax": rC,
              "aria-valuenow": KC,
              tabIndex: 0,
              children: [Fz.map((CC => {
                const FC = (0, zS.N)(CC, YC, rC);
                return (0, pC.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${FC}%`
                  }
                }, CC)
              })), XF && (0, pC.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${hF}%`,
                  width: `${BF}%`
                }
              }), lF && (0, pC.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${mF}%`
                },
                "aria-label": `Play range start at tick ${QF}`
              }), eF && (0, pC.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${LF}%`
                },
                "aria-label": `Play range end at tick ${DF}`
              }), oF && KF && (0, pC.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${YF}%`,
                  width: `${AF}%`
                }
              }), vC && (0, pC.jsx)(aS, {
                moments: vC,
                viewStart: YC,
                viewEnd: rC,
                sn: gC,
                onSeekMoment: oC
              }), zz.map((CC => Iz(CC, "detail", wz(CC)))), (0, pC.jsx)("button", {
                type: "button",
                className: yC()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== uC
                }),
                "data-click-sound": "off",
                style: {
                  left: `${OF}%`
                },
                onPointerDown: tF("detail"),
                onPointerMove: JF,
                onPointerUp: fF,
                onPointerCancel: fF,
                "aria-label": "Scrub playhead"
              })]
            }), (0, pC.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, pC.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var OS = zC(11135);
    const bS = (0, cC.memo)((function(CC) {
      let {
        enabled: FC
      } = CC;
      const zC = (0, cC.useRef)(!1),
        IC = (0, cC.useRef)(null),
        [wC, gC] = (0, cC.useState)(!1),
        kC = (0, cC.useCallback)((CC => {
          FC && 0 === CC.button && (zC.current = !0, gC(!0), IC.current = {
            x: CC.clientX,
            y: CC.clientY
          }, CC.currentTarget.setPointerCapture(CC.pointerId))
        }), [FC]),
        GC = (0, cC.useCallback)((CC => {
          if (!FC || !zC.current || !IC.current) return;
          const wC = CC.clientX - IC.current.x,
            cC = CC.clientY - IC.current.y;
          IC.current = {
            x: CC.clientX,
            y: CC.clientY
          }, NC.gameBridge.send("dragReplayCamera", {
            dx: wC,
            dy: cC
          })
        }), [FC]),
        vC = (0, cC.useCallback)((CC => {
          zC.current && (zC.current = !1, gC(!1), IC.current = null, CC.currentTarget.releasePointerCapture(CC.pointerId))
        }), []);
      return FC ? (0, pC.jsx)("div", {
        className: yC()("ReplayViewerCameraDragSurface", {
          Dragging: wC
        }),
        onPointerDown: kC,
        onPointerMove: GC,
        onPointerUp: vC,
        onPointerCancel: vC,
        "aria-hidden": !0
      }) : null
    }));
    var xS = zC(7419),
      ZS = zC(7415),
      ES = zC(7639);
    const QS = (0, cC.memo)((function(CC) {
        var FC, zC, IC;
        let {
          anchorRect: wC,
          anchorRef: gC,
          onClose: kC
        } = CC;
        const vC = (0, cC.useRef)(null),
          nC = iS(vC, wC),
          [MC, NC] = (0, cC.useState)(ZS.b),
          iC = (0, cC.useMemo)((() => Object.values(MC).every((CC => CC))), [MC]);
        (0, GC.d)("replayViewer|uiVisibilityChanged", (() => {
          NC((0, ZS.b)())
        })), tS(vC, kC, gC);
        const tC = (0, cC.useCallback)(((CC, FC) => {
            (0, ZS.g)(CC, FC), NC((0, ZS.b)())
          }), []),
          JC = (0, cC.useCallback)((CC => {
            for (const {
                group: FC
              }
              of xS.g)(0, ZS.g)(FC, CC);
            NC((0, ZS.b)())
          }), []),
          fC = NS(wC);
        return (0, NN.createPortal)((0, pC.jsxs)(zc.d, {
          level: 3,
          ref: vC,
          className: yC()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (FC = null === nC || void 0 === nC ? void 0 : nC.placeBelow) && void 0 !== FC && FC,
            Positioned: null !== nC
          }),
          style: {
            left: `${null!==(zC=null===nC||void 0===nC?void 0:nC.left)&&void 0!==zC?zC:fC.left}px`,
            top: `${null!==(IC=null===nC||void 0===nC?void 0:nC.top)&&void 0!==IC?IC:fC.top}px`
          },
          onPointerDown: CC => {
            CC.stopPropagation()
          },
          children: [(0, pC.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, pC.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, pC.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, pC.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, pC.jsx)(ES.c, {
                checked: iC,
                onChange: CC => {
                  JC(CC.target.checked)
                }
              }), (0, pC.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), xS.g.map((CC => {
              let {
                group: FC,
                label: zC
              } = CC;
              return (0, pC.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, pC.jsx)(ES.c, {
                  checked: MC[FC],
                  onChange: CC => {
                    tC(FC, CC.target.checked)
                  }
                }), (0, pC.jsx)("span", {
                  children: zC
                })]
              }, FC)
            }))]
          })]
        }), (0, nt.h)())
      })),
      DS = (0, cC.memo)((function(CC) {
        let {
          disabled: FC
        } = CC;
        const zC = (0, cC.useRef)(null),
          [IC, wC] = (0, cC.useState)(!1),
          [gC, yC] = (0, cC.useState)(null),
          kC = (0, cC.useCallback)((() => {
            zC.current && (yC(zC.current.getBoundingClientRect()), wC((CC => !CC)))
          }), []),
          GC = (0, cC.useCallback)((() => {
            wC(!1)
          }), []);
        return (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)("div", {
            ref: zC,
            children: (0, pC.jsx)(wc.h, {
              className: "ReplayViewerActionButton",
              onClick: kC,
              disabled: FC,
              children: (0, pC.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), IC && gC && (0, pC.jsx)(QS, {
            anchorRect: gC,
            anchorRef: zC,
            onClose: GC
          })]
        })
      })),
      uS = ["freeCamUp", "freeCamDown"];

    function qS(CC, FC) {
      NC.gameBridge.send("holdReplayFreecamVertical", {
        action: CC,
        held: FC
      })
    }

    function dS() {
      NC.gameBridge.send("moveReplayFreecam", null);
      for (const CC of uS) qS(CC, !1)
    }
    const hS = (0, cC.memo)((function() {
      (0, cC.useEffect)((() => () => {
        dS()
      }), []);
      const CC = (0, cC.useCallback)((CC => {
          NC.gameBridge.send("moveReplayFreecam", CC)
        }), []),
        FC = (0, cC.useCallback)((CC => ({
          onTouchStart: FC => {
            FC.preventDefault(), FC.stopPropagation(), qS(CC, !0)
          },
          onTouchEnd: FC => {
            FC.preventDefault(), FC.stopPropagation(), qS(CC, !1)
          },
          onTouchCancel: FC => {
            FC.preventDefault(), FC.stopPropagation(), qS(CC, !1)
          }
        })), []);
      return (0, pC.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, pC.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, pC.jsx)(LI, {
            onMove: CC,
            mode: "pinned"
          })
        }), (0, pC.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, pC.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...FC("freeCamUp"),
            children: (0, pC.jsx)(TC.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, pC.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...FC("freeCamDown"),
            children: (0, pC.jsx)(TC.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var TS = zC(6899),
      BS = zC(40254),
      XS = zC(11113),
      mS = zC(11162),
      LS = zC(11172),
      lS = zC(43029);
    const eS = [];
    let sS = !1;
    const jS = (0, cC.memo)((function() {
        const CC = (0, LF.o)(),
          {
            gameState: FC
          } = (0, PC.q)(["gameState"]),
          zC = "inGame" === FC;
        return (0, rC.e)("replayViewerRequested", (CC => {
          (0, LF.k)("toggle" === CC ? !(0, LF.h)() : "open" === CC)
        })), (0, cC.useEffect)((() => {
          if (!zC) return;
          const CC = (0, FS.m)(),
            FC = null !== CC || (0, CS.c)(),
            IC = FC && !sS;
          sS = !0, FC && LF.j.set(!0), IC && (0, lS.h)(), (0, CS.f)().then((async FC => {
            null !== FC ? await (0, XS.h)(FC) : null !== CC && await (0, XS.l)(CC.key, CC.start)
          })).catch((CC => {
            (0, LF.k)(!0), (0, BS.h)(CC)
          })).finally((() => {
            FC && (IC && (0, XS.d)() && (0, lS.k)(), LF.j.set(!1))
          }))
        }), [zC]), CC ? (0, pC.jsx)(KS, {}) : null
      })),
      KS = (0, cC.memo)((function() {
        var CC, FC, zC, IC, wC, gC, kC, GC, vC, nC, MC, iC, tC, JC;
        const fC = cC.useRef(null),
          [UC, SC] = (0, cC.useState)(1),
          [WC, VC] = (0, cC.useState)(null),
          [HC, RC] = (0, cC.useState)(!1),
          {
            isTouchScreen: OC
          } = (0, PC.q)(["isTouchScreen"]),
          bC = (0, rC.k)("replay"),
          xC = (0, rC.k)("replayEdits"),
          ZC = null !== bC,
          EC = null !== (CC = null === bC || void 0 === bC ? void 0 : bC.tn) && void 0 !== CC ? CC : 0,
          QC = null !== (FC = null === bC || void 0 === bC ? void 0 : bC.totalTicks) && void 0 !== FC ? FC : 0,
          DC = Math.max(0, QC - 1),
          uC = null !== (zC = null === bC || void 0 === bC ? void 0 : bC.playing) && void 0 !== zC && zC,
          qC = null !== (IC = null === bC || void 0 === bC ? void 0 : bC.speed) && void 0 !== IC ? IC : 1,
          dC = null !== (wC = null === bC || void 0 === bC ? void 0 : bC.sn) && void 0 !== wC ? wC : 20,
          hC = null !== WC && void 0 !== WC ? WC : EC,
          BC = null !== (gC = null === bC || void 0 === bC ? void 0 : bC.freecam) && void 0 !== gC && gC,
          XC = null !== (kC = null === bC || void 0 === bC ? void 0 : bC.cameraMode) && void 0 !== kC ? kC : "recording",
          mC = null !== (GC = null === xC || void 0 === xC ? void 0 : xC.cameraKeyframes) && void 0 !== GC ? GC : eS,
          LC = null !== (vC = null === xC || void 0 === xC ? void 0 : xC.playbackMark) && void 0 !== vC ? vC : null,
          lC = (0, OS.k)(null !== (nC = null === bC || void 0 === bC ? void 0 : bC.id) && void 0 !== nC ? nC : null, LC),
          eC = ZC && (0, OS.d)() && (0, zS.C)(LC, null !== (MC = null === lC || void 0 === lC ? void 0 : lC.gameMark) && void 0 !== MC ? MC : null),
          {
            t: sC
          } = (0, aC.D)(),
          jC = null !== (iC = null === xC || void 0 === xC ? void 0 : xC.fileName) && void 0 !== iC ? iC : null,
          KC = null !== (tC = null === xC || void 0 === xC ? void 0 : xC.unsavedChanges) && void 0 !== tC && tC,
          YC = null !== (JC = null === xC || void 0 === xC ? void 0 : xC.suggestSaveAs) && void 0 !== JC && JC,
          AC = (0, rC.k)("replayVideoExporting"),
          oC = !AC && ZC && ("freecam" === XC || ("recording" === XC || "keyframe" === XC) && !uC),
          CF = OC && ZC && "freecam" === XC && !AC && !HC;
        (0, Pz.b)(!0, !0, "ReplayViewerOverlay"), (0, cC.useEffect)((() => {
          NC.gameBridge.send("syncReplayCameraMode", null)
        }), [BC]);
        const FF = (0, cC.useCallback)(((CC, FC) => {
            NC.gameBridge.send("seekReplay", {
              tn: CC,
              ignorePlaybackMark: null === FC || void 0 === FC ? void 0 : FC.ignorePlaybackMark
            })
          }), []),
          zF = (0, cC.useCallback)((() => {
            NC.gameBridge.send("setReplayPlaying", !1)
          }), []),
          IF = (0, cC.useCallback)(((CC, FC) => {
            NC.gameBridge.send("moveReplayCameraKeyframe", {
              from: CC,
              to: FC
            })
          }), []),
          wF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("setReplayCameraKeyframe", CC)
          }), []),
          cF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("deleteReplayCameraKeyframes", {
              start: CC,
              end: CC
            })
          }), []),
          gF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("deleteReplayCameraKeyframes", {
              start: CC.startTick,
              end: CC.endTick
            })
          }), []),
          yF = (0, cC.useCallback)((() => NC.gameBridge.lookup("replayCamera", null)), []),
          kF = (0, cC.useCallback)((CC => {
            VC(CC)
          }), []),
          GF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("setReplayPlaybackMark", {
              inTick: CC.startTick,
              outTick: CC.endTick
            })
          }), []),
          vF = (0, cC.useCallback)((() => {
            NC.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          pF = (0, cC.useCallback)((CC => {
            const FC = NC.gameBridge.latest("replay");
            if (null === FC || CC.endTick <= CC.startTick) return;
            const zC = CC.startTick,
              IC = CC.endTick;
            kw.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((CC => {
              var wC;
              if (!0 !== CC) return;
              if ((null === (wC = NC.gameBridge.latest("replay")) || void 0 === wC ? void 0 : wC.id) !== FC.id) return;
              NC.gameBridge.send("cropReplay", {
                start: zC,
                end: IC
              }) && ((0, OS.g)(FC.id, zC, IC), VC(null), SC(1))
            }))
          }), []),
          nF = (0, cC.useCallback)(((CC, FC) => {
            SC(1), VC(null), (0, OS.j)(CC, FC).catch(BS.h)
          }), []),
          MF = (0, cC.useCallback)(((CC, FC) => {
            (0, mS.e)().then((zC => {
              zC && nF(CC, FC)
            }))
          }), [nF]),
          NF = (0, cC.useCallback)((CC => {
            var FC;
            const zC = null === (FC = CC.target.files) || void 0 === FC ? void 0 : FC[0];
            if (CC.target.value = "", !zC) return;
            const IC = new FileReader;
            IC.onload = () => {
              MF(new Uint8Array(IC.result), {
                fileName: zC.name
              })
            }, IC.onerror = () => {
              (0, BS.h)(IC.error)
            }, IC.readAsArrayBuffer(zC)
          }), [MF]),
          iF = (0, cC.useCallback)((() => {
            const CC = () => {
              null !== fC.current && (0, TS.f)(fC.current)
            };
            LU() ? eU().then((CC => {
              CC && MF(CC.bytes, {
                fileHandle: CC.handle
              })
            })).catch((FC => {
              console.error(FC), kw.NotificationProvider.showPromptPopup({
                title: BS.d,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((FC => {
                !0 === FC && CC()
              }))
            })) : CC()
          }), [MF]),
          tF = (0, cC.useCallback)((async function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            const FC = () => {
              const CC = kw.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                CC.tearDownNotification()
              }), 1e3)
            };
            let zC;
            try {
              zC = await AU(CC, {
                files: (0, Lt.e)(),
                pickerSupported: LU,
                chooseFile: jU,
                write: KU,
                downloadSupported: et.e,
                download: et.f,
                onFallback: console.error
              })
            } catch (IC) {
              return void(0, BS.k)("Failed to save recording", IC)
            }
            "written" !== zC && "downloaded" !== zC || FC()
          }), []),
          JF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("replayAction", CC)
          }), []),
          fF = (0, cC.useCallback)((CC => {
            SC((FC => (0, zS.J)(FC, CC)))
          }), []),
          UF = (0, cC.useCallback)((CC => {
            if (!NC.gameBridge.latest("replayVideoExporting")) switch (CC) {
              case "replayLoad":
                iF();
                break;
              case "replaySave":
                tF(!1);
                break;
              case "replaySaveAs":
                tF(!0);
                break;
              case "replayTimelineZoomIn":
                fF("in");
                break;
              case "replayTimelineZoomOut":
                fF("out")
            }
          }), [iF, tF, fF]);
        (0, rC.e)("replayUiActionRequested", UF);
        const SF = (0, cC.useCallback)((CC => {
            NC.gameBridge.send("setReplayCameraMode", CC)
          }), []),
          PF = ZC ? wc.h : wc.q,
          WF = KC && !YC ? wc.q : wc.h,
          VF = KC && YC ? wc.q : wc.h;
        return (0, pC.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, pC.jsx)(bS, {
            enabled: oC
          }), CF && (0, pC.jsx)(hS, {}), (0, pC.jsx)("input", {
            ref: fC,
            type: "file",
            accept: et.b,
            className: "ReplayViewerFileInput",
            onChange: NF
          }), (0, pC.jsxs)("div", {
            className: yC()("ReplayViewerBar", {
              Collapsed: HC
            }),
            children: [eC && (0, pC.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, pC.jsx)(TC.d, {
                name: "trophy"
              }), " ", sC("matchHistory:potgWatching")]
            }), (0, pC.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                HC ? RC(!1) : ZC ? RC(!0) : (0, LF.d)()
              },
              "aria-expanded": !HC,
              "aria-label": HC ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, pC.jsx)(TC.d, {
                name: HC ? "angle-up" : "angle-down"
              })
            }), !HC && (0, pC.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [ZC && QC > 0 && (0, pC.jsx)(RS, {
                maxTick: DC,
                displayTick: hC,
                sn: dC,
                cameraKeyframes: mC,
                playbackMark: LC,
                moments: lC,
                onSeek: FF,
                onPause: zF,
                onScrubTickChange: kF,
                onMoveCameraKeyframe: IF,
                onUpdateCameraKeyframe: wF,
                onDeleteCameraKeyframe: cF,
                onUseCurrentCamera: yF,
                onMarkRange: GF,
                onCropRange: pF,
                onDeleteKeyframesInRange: gF,
                onClearMark: vF,
                zoomLevel: UC,
                onZoomLevelChange: SC
              }, DC), (0, pC.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, pC.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, pC.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [ZC && (0, pC.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== jC && void 0 !== jC ? jC : "Unsaved recording", KC ? " *" : ""]
                    }), (0, pC.jsxs)(PF, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        UF("replayLoad")
                      },
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, pC.jsxs)(wc.h, {
                      className: "ReplayViewerActionButton",
                      onClick: LF.d,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, pC.jsxs)(WF, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        UF("replaySave")
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, pC.jsxs)(wc.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        NC.gameBridge.send("leaveGame", {
                          reloadPath: (0, LS.g)()
                        })
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, pC.jsxs)(VF, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        UF("replaySaveAs")
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, pC.jsxs)(wc.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        NC.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !ZC || 0 === QC || AC,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, pC.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pC.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, pC.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, pC.jsx)(It.b, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, pC.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, pC.jsx)(eG.g, {
                        tooltipInner: (0, pC.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, pC.jsxs)(wc.bb, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === XC,
                          onClick: () => {
                            SF("recording")
                          },
                          disabled: !ZC,
                          children: ["Recorded ", (0, pC.jsx)(TC.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, pC.jsx)(eG.g, {
                        tooltipInner: (0, pC.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, pC.jsxs)(wc.bb, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === XC,
                          onClick: () => {
                            SF("freecam")
                          },
                          disabled: !ZC,
                          children: ["Free ", (0, pC.jsx)(TC.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, pC.jsx)(eG.g, {
                        tooltipInner: (0, pC.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, pC.jsxs)(wc.bb, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === XC,
                          onClick: () => {
                            SF("keyframe")
                          },
                          disabled: !ZC,
                          children: ["Preview ", (0, pC.jsx)(TC.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, pC.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, pC.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, pC.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, pC.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, zS.s)(hC, dC)
                      }), (0, pC.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, pC.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, zS.s)(DC, dC)
                      })]
                    }), (0, pC.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", hC, " / ", DC]
                    })]
                  }), (0, pC.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, pC.jsxs)(wc.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        JF("replaySkipBack")
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsxs)("span", {
                        children: [" ", (0, pC.jsx)(TC.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, pC.jsx)(It.b, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, pC.jsxs)(wc.q, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        NC.gameBridge.send("setReplayPlaying", !uC)
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsxs)("span", {
                        children: [" ", uC ? (0, pC.jsx)(TC.d, {
                          name: "pause"
                        }) : (0, pC.jsx)(TC.d, {
                          name: "play"
                        }), " "]
                      }), (0, pC.jsx)(It.b, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, pC.jsxs)(wc.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        JF("replaySkipForward")
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsxs)("span", {
                        children: [" ", (0, pC.jsx)(TC.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, pC.jsx)(It.b, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, pC.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, pC.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, pC.jsxs)(wc.q, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        JF("replayRecordKeyframe")
                      },
                      disabled: !ZC,
                      children: [(0, pC.jsx)(It.b, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, pC.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, pC.jsx)(DS, {
                      disabled: !ZC
                    }), LC && (0, pC.jsx)(wc.bb, {
                      className: "ReplayViewerActionButton",
                      onClick: vF,
                      disabled: !ZC,
                      children: (0, pC.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, pC.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pC.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, pC.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, pC.jsx)(wc.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          JF("replaySpeedDown")
                        },
                        disabled: !ZC || (0, lt.e)(qC),
                        children: (0, pC.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, pC.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [qC, "\xd7"]
                      }), (0, pC.jsx)(wc.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          JF("replaySpeedUp")
                        },
                        disabled: !ZC || (0, lt.b)(qC),
                        children: (0, pC.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, pC.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pC.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, pC.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, pC.jsxs)(wc.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          UF("replayTimelineZoomOut")
                        },
                        disabled: !ZC || UC <= zS.h[0],
                        children: [(0, pC.jsx)("span", {
                          children: " \u2212 "
                        }), (0, pC.jsx)(It.b, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, pC.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, zS.v)(UC)
                      }), (0, pC.jsxs)(wc.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          UF("replayTimelineZoomIn")
                        },
                        disabled: !ZC || UC >= zS.h[zS.h.length - 1],
                        children: [(0, pC.jsx)("span", {
                          children: " + "
                        }), (0, pC.jsx)(It.b, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, pC.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !ZC && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var YS = zC(7406),
      rS = zC(39990),
      AS = zC(13823);
    const oS = new Set(Object.values(KC.w));

    function CP(CC) {
      NC.gameBridge.send("pressCustomButton", {
        id: CC,
        down: !0
      }), NC.gameBridge.send("pressCustomButton", {
        id: CC,
        down: !1
      })
    }
    var FP = zC(13813);
    const zP = (0, cC.memo)((function() {
      var CC, FC, zC;
      const IC = (0, WC.l)("customButtons");
      (0, cC.useEffect)((() => IC ? (NC.gameBridge.send("bindCustomButtonKeys", IC.filter(AS.f).map((CC => {
        let {
          id: FC,
          keycode: zC
        } = CC;
        return {
          id: FC,
          keycode: zC
        }
      }))), () => {
        NC.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [IC]);
      const wC = (0, sC.h)(),
        gC = null !== (CC = null === IC || void 0 === IC ? void 0 : IC.filter((CC => {
          return (0, AS.f)(CC) && !(wC && (FC = CC.id, oS.has(FC)));
          var FC
        }))) && void 0 !== CC ? CC : [],
        yC = (0, FP.g)(),
        kC = null !== (FC = null === (zC = (0, Oz.e)()) || void 0 === zC ? void 0 : zC.hideButtonHints) && void 0 !== FC && FC,
        GC = "customButton" !== (null === yC || void 0 === yC ? void 0 : yC.kind) || kC ? null : yC.id,
        vC = gC.length > 0,
        nC = (0, cC.useRef)(null);
      return (0, cC.useLayoutEffect)((() => {
        if (!vC) return () => {};
        const CC = nC.current,
          FC = CC.closest(".InGameUi"),
          zC = () => {
            FC.style.setProperty("--custom-buttons-top", `${CC.offsetTop}px`)
          };
        zC();
        const IC = new ResizeObserver(zC);
        return IC.observe(CC), IC.observe(CC.parentElement), () => {
          IC.disconnect(), FC.style.removeProperty("--custom-buttons-top")
        }
      }), [vC]), (0, pC.jsx)("div", {
        ref: nC,
        className: "" + ((0, Wz.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: gC.map((CC => {
          var FC, zC;
          return (0, pC.jsx)(IP, {
            button: CC,
            padGlyph: CC.id === GC && null !== (FC = null === (zC = (0, yz.g)()) || void 0 === zC ? void 0 : zC.getBoundButton("actionButton")) && void 0 !== FC ? FC : null
          }, CC.id)
        }))
      })
    }));

    function IP(CC) {
      let {
        button: FC,
        padGlyph: zC
      } = CC;
      const IC = (0, cC.useRef)(null),
        wC = () => {
          null !== IC.current && (IC.current = null, NC.gameBridge.send("pressCustomButton", {
            id: FC.id,
            down: !1
          }))
        };
      (0, cC.useEffect)((() => wC), []);
      const gC = (0, YI.c)(wC, {
          pressesOnPointerDown: !0
        }),
        yC = CC => {
          IC.current === CC.pointerId && wC()
        };
      return (0, pC.jsxs)("div", {
        className: "CustomIcon",
        ...gC,
        onLostPointerCapture: yC,
        children: [(0, pC.jsx)(lC.e, {
          icon: FC.icon,
          keyboardHint: (0, AS.d)(FC.keycode),
          padGlyph: zC,
          onPointerDown: CC => {
            try {
              CC.currentTarget.setPointerCapture(CC.pointerId)
            } catch {
              return
            }
            null === IC.current && NC.gameBridge.send("pressCustomButton", {
              id: FC.id,
              down: !0
            }), IC.current = CC.pointerId
          },
          onPointerUp: yC,
          onPointerCancel: yC,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), FC.description && (0, pC.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: FC.description
        })]
      })
    }
    const wP = {
        [KC.w.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [KC.w.next]: "sessionBasedGame:spectatorNextPlayer",
        [KC.w.swapView]: "sessionBasedGame:spectatorSwapView",
        [KC.w.flyFree]: "sessionBasedGame:spectatorFreecam",
        [KC.w.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [KC.w.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      cP = new Set([KC.w.previous, KC.w.next, KC.w.swapView]);

    function gP(CC, FC) {
      return [...document.querySelectorAll(CC)].flatMap((CC => {
        const zC = CC.getBoundingClientRect();
        return zC.width > 0 && FC(zC) && "hidden" !== getComputedStyle(CC).visibility ? [zC] : []
      }))
    }

    function yP(CC) {
      return null === CC.watching ? "flying" : CC.close ? "close" : "chase"
    }

    function kP() {
      const CC = (0, WC.l)("_spectatorHud"),
        {
          deathScreenShown: FC
        } = (0, PC.q)(["deathScreenShown"]);
      return FC ? null : CC
    }
    const GP = (0, cC.memo)((function() {
        const CC = kP(),
          {
            t: FC
          } = (0, aC.D)();
        return CC ? (0, pC.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": yP(CC),
          children: (0, pC.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, pC.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, pC.jsx)(TC.d, {
                name: "eye"
              }), FC("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      vP = (0, cC.memo)((function() {
        const CC = kP(),
          FC = (0, WC.l)("customButtons"),
          {
            t: zC
          } = (0, aC.D)();
        if (!CC) return null;
        const IC = (null !== FC && void 0 !== FC ? FC : []).filter((CC => void 0 !== wP[CC.id]));
        return 0 === IC.length ? null : (0, pC.jsx)(pP, {
          children: IC.map((CC => (0, pC.jsx)(nP, {
            button: CC,
            label: zC(wP[CC.id])
          }, CC.id)))
        })
      }));

    function pP(CC) {
      let {
        children: FC
      } = CC;
      const zC = (0, cC.useRef)(null),
        {
          isTouchScreen: IC
        } = (0, PC.q)(["isTouchScreen"]),
        wC = (0, cC.useRef)(null);
      return (0, GC.d)(PF.c, (() => {
        var CC;
        null === (CC = wC.current) || void 0 === CC || CC.call(wC)
      })), (0, cC.useLayoutEffect)((() => {
        const CC = zC.current;
        if (!IC || !CC) return;
        const FC = () => {
          CC.style.removeProperty("translate");
          const FC = CC.getBoundingClientRect(),
            zC = gP(".JoystickBase, .TouchSprintHit", (CC => CC.left < FC.right && CC.right > FC.left && CC.bottom > FC.top)).map((CC => CC.top)),
            IC = (0, PF.s)(FC.left, FC.right, -1 / 0);
          null !== IC && zC.push(IC);
          let wC = 0 === zC.length ? 0 : FC.bottom + 6 - Math.min(...zC);
          for (let CC = 0; wC > 0 && CC < 3; CC++) {
            const CC = FC.top - wC,
              zC = FC.bottom - wC,
              IC = gP(".Joystick.Resting .JoystickBase, .TouchSprintHit", (IC => IC.left < FC.right && IC.right > FC.left && IC.top < zC + 6 && IC.bottom > CC)).map((CC => CC.top));
            if (0 === IC.length) break;
            wC = FC.bottom + 6 - Math.min(...IC)
          }
          wC > 0 && CC.style.setProperty("translate", `0 ${-Math.ceil(wC)}px`)
        };
        wC.current = FC, FC();
        const cC = new ResizeObserver(FC);
        cC.observe(CC), cC.observe(CC.parentElement);
        const gC = (0, bF.n)(FC);
        return () => {
          wC.current = null, cC.disconnect(), gC(), CC.style.removeProperty("translate")
        }
      }), [IC]), (0, pC.jsx)("div", {
        ref: zC,
        className: "SpectatorControlsBar",
        children: FC
      })
    }

    function nP(CC) {
      let {
        button: FC,
        label: zC
      } = CC;
      const IC = FC.id === KC.w.playAgain,
        wC = cP.has(FC.id),
        cC = IC ? wc.q : wc.h,
        gC = (0, AS.d)(FC.keycode);
      return (0, pC.jsx)(cC, {
        className: yC()("SpectatorButton", {
          SpectatorIconButton: wC,
          SpectatorPlayAgain: IC
        }),
        onClick: () => {
          CP(FC.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: wC ? zC : void 0,
        title: wC ? void 0 === gC ? zC : `${zC} (${gC})` : void 0,
        children: (0, pC.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, pC.jsx)(TC.d, {
            name: FC.icon
          }), !wC && (0, pC.jsxs)(pC.Fragment, {
            children: [(0, pC.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: zC
            }), (0, pC.jsx)(It.b, {
              className: "SpectatorButtonKey",
              keyCode: FC.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var MP = zC(43428),
      NP = zC(1243);

    function iP(CC) {
      const FC = PC.b.get("clientEscMenuOptions");
      return "mouse" === CC ? FC.mouseSensitivity : (0, NP.u)(FC)
    }
    const tP = (0, cC.memo)((function() {
      const CC = (0, WC.l)("_spectatorHud");
      return CC && null !== CC.watching ? (0, pC.jsx)(JP, {}) : null
    }));

    function JP() {
      const CC = (0, cC.useRef)(null);
      return (0, cC.useEffect)((() => {
        const FC = CC.current,
          zC = (0, Ez.v)(FC);
        let IC = null;
        const wC = CC => {
            if (null !== IC && IC.pointerId !== CC.pointerId) return;
            const zC = 0 === CC.button || 2 === CC.button && "mouse" === CC.pointerType;
            if (IC = zC ? {
                pointerId: CC.pointerId,
                button: CC.button,
                x: CC.clientX,
                y: CC.clientY,
                dragging: !1,
                lastX: CC.clientX,
                lastY: CC.clientY,
                sensitivity: iP(CC.pointerType)
              } : null, null !== IC) try {
              FC.setPointerCapture(CC.pointerId)
            } catch {}
          },
          cC = (CC, FC) => {
            if (CC.dragging)(0, MP.g)(FC.clientX - CC.lastX, FC.clientY - CC.lastY, CC.sensitivity);
            else {
              if (Math.hypot(FC.clientX - CC.x, FC.clientY - CC.y) <= 12) return;
              CC.dragging = !0
            }
            CC.lastX = FC.clientX, CC.lastY = FC.clientY
          },
          gC = CC => {
            var FC;
            (null === (FC = IC) || void 0 === FC ? void 0 : FC.pointerId) === CC.pointerId && cC(IC, CC)
          },
          yC = CC => {
            var FC;
            if ((null === (FC = IC) || void 0 === FC ? void 0 : FC.pointerId) !== CC.pointerId) return;
            const zC = IC;
            IC = null, zC.dragging ? cC(zC, CC) : zC.button === CC.button && Math.hypot(CC.clientX - zC.x, CC.clientY - zC.y) <= 12 && CP(2 === zC.button ? KC.w.previous : KC.w.view)
          },
          kC = CC => {
            var FC;
            (null === (FC = IC) || void 0 === FC ? void 0 : FC.pointerId) === CC.pointerId && (IC = null)
          };
        return FC.addEventListener("pointerdown", wC), FC.addEventListener("pointermove", gC), FC.addEventListener("pointerup", yC), FC.addEventListener("pointercancel", kC), FC.addEventListener("lostpointercapture", kC), () => {
          zC(), FC.removeEventListener("pointerdown", wC), FC.removeEventListener("pointermove", gC), FC.removeEventListener("pointerup", yC), FC.removeEventListener("pointercancel", kC), FC.removeEventListener("lostpointercapture", kC), (0, MP.k)()
        }
      }), []), (0, pC.jsx)("div", {
        ref: CC,
        className: "SpectatorViewCatcher"
      })
    }
    const fP = function(CC) {
      const FC = new URLSearchParams(CC).get("prepaint");
      return "zero" === FC || "near" === FC ? FC : null
    }("undefined" === typeof window ? "" : window.location.search);

    function UP(CC) {
      if ("undefined" !== typeof document && "hidden" === document.visibilityState) return CC("hidden"), () => {};
      let FC, zC = !1;
      const IC = IC => {
          zC || (zC = !0, cancelAnimationFrame(wC), clearTimeout(FC), clearTimeout(cC), CC(IC))
        },
        wC = requestAnimationFrame((() => {
          FC = setTimeout((() => {
            IC("frame")
          }), 0)
        })),
        cC = setTimeout((() => {
          IC("backstop")
        }), 1e3);
      return () => {
        zC = !0, cancelAnimationFrame(wC), clearTimeout(FC), clearTimeout(cC)
      }
    }

    function SP(CC) {
      null !== fP && console.log(`[prepaint] ${CC} at ${Math.round(performance.now())} ms`)
    }
    var PP = zC(43432),
      WP = zC(13915);

    function VP(CC) {
      return UP((FC => {
        SP(`starting what waited for the show (${FC})`), (0, NN.unstable_batchedUpdates)(CC)
      }))
    }

    function aP(CC) {
      const [FC] = (0, cC.useState)((() => new tC.g(CC, null === fP || CC ? null : VP)));
      return (0, cC.useEffect)((() => () => {
        FC.dispose()
      }), [FC]), FC
    }
    const HP = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };

    function RP(CC, FC) {
      const zC = (0, cC.useContext)(PP.c);
      (0, cC.useEffect)((() => {
        const IC = fP;
        if (null === IC || null === zC || FC.shown) return;
        let wC = !1,
          cC = null;
        const gC = () => {
            var FC, zC, wC;
            null === (FC = cC) || void 0 === FC || FC(), cC = null, null === (zC = CC.current) || void 0 === zC || zC.classList.remove(HP[IC]), null === (wC = CC.current) || void 0 === wC || wC.removeAttribute("inert")
          },
          yC = zC.whenAllMounted((() => {
            const FC = CC.current;
            null === FC || PC.b.get("isAppSkipped") ? SP(null === FC ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (wC = !0, FC.setAttribute("inert", ""), FC.classList.add(HP[IC]), SP(`drawing ${IC}`), cC = (0, WP.i)((() => {
              cC = null, gC(), SP("drawn")
            })))
          })),
          kC = FC.atShow((() => {
            null !== cC ? (gC(), SP("cut short as the UI showed")) : wC || SP("not drawn before the UI showed")
          }));
        return () => {
          yC(), kC(), gC()
        }
      }), [CC, FC, zC])
    }
    var OP = zC(5311),
      bP = zC(7751);
    const xP = (0, OP.e)() ? (0, cC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(302)]).then((() => zC(55322))))) : null,
      ZP = (0, cC.memo)((function(CC) {
        let {
          shown: FC
        } = CC;
        const zC = aP(FC),
          [wC] = (0, cC.useState)((() => FC ? null : new PP.g(void 0, void 0, (CC => {
            IC.c.noteWorkDuringAdmissionWait(CC)
          }))));
        return (0, cC.useEffect)((() => null === wC ? void 0 : (0, PP.t)(wC)), [wC]), (0, cC.useLayoutEffect)((() => {
          FC && (null === wC || void 0 === wC || wC.show(), zC.show())
        }), [FC, zC, wC]), (0, pC.jsx)(tC.c.Provider, {
          value: zC,
          children: (0, pC.jsx)(PP.c.Provider, {
            value: wC,
            children: (0, pC.jsx)(EP, {})
          })
        })
      })),
      EP = (0, cC.memo)((function() {
        const {
          isUiHidden: CC,
          isUiHiddenByCamera: FC,
          isUiHiddenByPostMatch: zC,
          isChatFoldedByPostMatch: IC,
          worldPanelHud: gC,
          isTouchScreen: kC
        } = (0, PC.q)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), GC = (0, Pi.d)(), vC = (0, Az.c)("experimentalNewHud"), nC = (0, YS.d)(), MC = (0, tC.k)(), iC = (0, cC.useRef)(null), fC = (0, WC.l)("showKillfeed");
        return JC(), Nz(), (0, cC.useEffect)((() => fz((CC => {
          NC.gameBridge.send("setServerCookie", {
            key: iz.e,
            value: CC
          })
        }))), []), (0, Pi.g)(), (0, cC.useLayoutEffect)((() => MC.atShow((() => {
          var CC;
          null === (CC = iC.current) || void 0 === CC || CC.classList.remove("PreMounted")
        }))), [MC]), RP(iC, MC), (0, cC.useEffect)((() => vC ? MC.whenShown((() => {
          (0, wC.reportAnalyticsClick)({
            id: "new_hud.played"
          })
        })) : void 0), [vC, MC]), (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsxs)("div", {
            ref: iC,
            className: yC()("InGameUi", {
              PreMounted: !MC.shown,
              Hidden: CC,
              HiddenByCamera: FC,
              HiddenByPostMatch: zC,
              ChatFoldedByPostMatch: IC,
              HiddenByWorldPanel: null !== gC,
              WorldPanelTouchControl: "touchControls" === gC,
              [bP.e]: vC
            }),
            ...nC,
            children: [(0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(tP, {}), (0, pC.jsx)(Hg, {}), (0, pC.jsx)(Lg, {})]
            }), (0, pC.jsx)(tC.i, {
              children: (0, pC.jsx)(eg, {})
            }), (0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(ri, {}), (0, pC.jsx)(ct, {}), kC && (0, pC.jsx)(yt, {})]
            }), (0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(lw, {}), (0, pC.jsx)(Wy, {}), (0, pC.jsx)(Ly, {}), (0, pC.jsx)(sy, {}), (0, pC.jsx)(Ay, {})]
            }), (0, pC.jsx)(tC.i, {
              children: (0, pC.jsx)(Yc, {
                children: (0, pC.jsx)(Kc, {})
              })
            }), (0, pC.jsx)(tC.i, {
              children: (0, pC.jsx)(pg, {})
            }), (0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(Ft.c, {}), (0, pC.jsx)(jS, {})]
            }), null, (0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(St.g, {}), (0, pC.jsx)(Pt.h, {})]
            }), (0, pC.jsx)(PP.j, {
              children: (0, pC.jsx)(Kw.m, {})
            }), (0, pC.jsxs)(PP.j, {
              children: [vC && (0, pC.jsx)(Bt, {
                showChat: GC
              }), !vC && (0, pC.jsx)(TP, {
                showChat: GC
              })]
            }), (0, pC.jsxs)(PP.j, {
              children: [(0, pC.jsx)(Vt, {}), (0, pC.jsx)(Ct, {}), (0, pC.jsx)(GP, {}), (0, pC.jsx)(Kw.i, {})]
            }), (0, pC.jsx)(ht, {
              position: "topRight"
            }), (0, pC.jsxs)("div", {
              className: yC()("RightElements", {
                RightElementsTouchscreen: kC
              }),
              "data-camera-keeper-host": "",
              children: [(0, pC.jsxs)("div", {
                className: hc.J,
                "data-holds-camera-keeper": "",
                children: [(0, pC.jsxs)("div", {
                  className: "TopRightElementsLeft",
                  "data-holds-camera-keeper": "",
                  children: [(0, pC.jsx)(PP.j, {
                    children: !vC && (0, pC.jsx)(li.b, {})
                  }), (0, pC.jsxs)("div", {
                    className: hc.L,
                    "data-holds-camera-keeper": "",
                    children: [(0, pC.jsx)(PP.j, {
                      children: (0, pC.jsx)(mk.b, {})
                    }), Wz.featureFlags.useSocialFeatures && (0, pC.jsx)(tC.i, {
                      children: (0, pC.jsx)(Lk.b, {
                        placement: "inGame"
                      })
                    })]
                  }), (0, pC.jsx)(PP.j, {
                    children: (0, pC.jsx)(BC, {})
                  }), Wz.featureFlags.useSocialFeatures && (0, pC.jsx)(tC.i, {
                    children: (0, pC.jsx)(Ak, {})
                  }), Wz.featureFlags.useSocialFeatures && (0, pC.jsx)(tC.i, {
                    children: (0, pC.jsx)(JG, {})
                  }), fC && (0, pC.jsx)(tC.i, {
                    children: (0, pC.jsx)(ty, {})
                  }), (0, pC.jsx)(PP.j, {
                    children: (0, pC.jsx)(rS.b, {})
                  })]
                }), Wz.featureFlags.useSocialFeatures && !vC && (0, pC.jsx)("div", {
                  className: "TopRightElementsRight",
                  children: (0, pC.jsx)(PP.j, {
                    children: (0, pC.jsx)(Ki.e, {})
                  })
                })]
              }), (0, pC.jsxs)(PP.j, {
                children: [(0, pC.jsx)(Kw.d, {
                  placement: "topRight"
                }), (0, pC.jsx)(BP, {})]
              })]
            }), xP && (0, pC.jsx)(cC.Suspense, {
              fallback: null,
              children: (0, pC.jsx)(xP, {})
            }), (0, pC.jsx)("div", {
              className: "LeftCentre",
              children: (0, pC.jsx)(PP.j, {
                children: (0, pC.jsx)(zP, {})
              })
            }), (0, pC.jsxs)("div", {
              className: "BottomCentre",
              "data-holds-camera-keeper": kC ? "" : void 0,
              children: [(0, pC.jsxs)(tC.i, {
                children: [(0, pC.jsx)(SC.i, {}), (0, pC.jsx)(uC, {})]
              }), (0, pC.jsx)(PP.j, {
                children: (0, pC.jsx)(DP, {})
              }), (0, pC.jsxs)("div", {
                className: "BottomElements",
                "data-holds-camera-keeper": kC ? "" : void 0,
                children: [(0, pC.jsx)("div", {
                  className: yC()("BottomLeftElements", {
                    Touch: kC
                  }),
                  children: (0, pC.jsxs)(PP.j, {
                    children: [(0, pC.jsx)(PG, {}), !kC && !vC && (0, pC.jsx)(Qt.e, {}), (0, pC.jsx)(ht, {
                      position: "bottomLeft"
                    })]
                  })
                }), (0, pC.jsx)(PP.j, {
                  children: (0, pC.jsx)(hP, {
                    isTouchScreen: kC
                  })
                }), (0, pC.jsx)(PP.j, {
                  children: (0, pC.jsx)(Fk, {
                    isTouchScreen: kC
                  })
                })]
              })]
            }), (0, pC.jsx)("div", {
              className: "MiddleLeft"
            }), kC && (0, pC.jsx)(PP.j, {
              children: (0, pC.jsx)(fw, {})
            }), (0, pC.jsx)("div", {
              className: "CameraFadeHost",
              ref: Ez.r
            })]
          }), (0, pC.jsx)(tC.i, {
            children: (0, pC.jsx)(Xt.d, {})
          }), (0, pC.jsx)(tC.i, {
            children: (0, pC.jsx)(ft, {})
          }), (0, pC.jsx)(PP.j, {
            first: !0,
            children: (0, pC.jsx)(Si, {})
          }), (0, pC.jsx)(PP.j, {
            first: !0,
            children: (0, pC.jsx)(mt.k, {})
          }), (0, pC.jsx)(tC.i, {
            children: (0, pC.jsx)(QP, {})
          })]
        })
      }));

    function QP() {
      return (0, cC.useEffect)((() => {
        const CC = setTimeout((() => {
          (0, MC.h)()
        }), 0);
        return () => {
          clearTimeout(CC), MC.k.ZJ(!1)
        }
      }), []), null
    }
    const DP = (0, cC.memo)((function() {
        const {
          isTouchScreen: CC
        } = (0, PC.q)(["isTouchScreen"]), FC = (0, WC.l)("canCrouch"), zC = (0, GC.g)("aimingOverlay", "none");
        (0, ZC.o)();
        const IC = (0, WC.o)("middleTextUpper"),
          wC = (0, WC.o)("middleTextLower"),
          cC = "sniper" === zC;
        return (0, pC.jsxs)("div", {
          className: "MiddleTextBottom",
          style: cC ? {
            visibility: "hidden"
          } : {},
          children: [(0, pC.jsx)(dP, {
            text: IC,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: uP,
            shown: !cC
          }), (0, pC.jsx)(dP, {
            text: wC,
            className: "MiddleText",
            boxClassName: CC && !1 !== FC ? "BesideCrouchKey" : void 0,
            maxHeightFraction: qP,
            shown: !cC
          })]
        })
      })),
      uP = .3,
      qP = .2;

    function dP(CC) {
      let {
        text: FC,
        className: zC,
        boxClassName: IC,
        maxHeightFraction: wC,
        shown: gC
      } = CC;
      const kC = (0, cC.useRef)(null),
        GC = (0, cC.useRef)(null);
      return UC(kC, GC, wC, FC.content), (0, qw.g)(gC && FC.hasText, GC, FC.content), (0, pC.jsx)("div", {
        ref: kC,
        className: yC()("MiddleTextFit", IC),
        children: (0, pC.jsx)(Wt, {
          ref: GC,
          text: FC,
          className: zC
        })
      })
    }
    const hP = (0, cC.memo)((function(CC) {
        let {
          isTouchScreen: FC
        } = CC;
        const zC = (0, GC.g)("aimingOverlay", "none");
        (0, ZC.o)();
        const IC = (0, WC.l)("useInventory"),
          wC = FC ? 1 : gz.d.scale();
        return (0, pC.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === zC ? "hidden" : void 0,
            zoom: 1 === wC ? void 0 : wC
          },
          children: [(0, pC.jsx)(nC, {}), (0, pC.jsx)(Kw.d, {}), (0, pC.jsx)(vP, {}), (0, pC.jsx)(Yw, {}), (0, pC.jsx)(tC.i, {
            children: (0, pC.jsx)(si, {})
          }), (0, pC.jsxs)("div", {
            className: "HotBarRow",
            children: [IC ? (0, pC.jsx)(oF, {}) : (0, pC.jsx)(Fz, {}), (0, pC.jsx)(kz, {}), (0, pC.jsx)(ht, {
              position: "hotbar"
            })]
          })]
        })
      })),
      TP = (0, cC.memo)((function(CC) {
        let {
          showChat: FC
        } = CC;
        const {
          clientEscMenuOptions: zC,
          sessionReplayRecording: IC,
          isTouchScreen: wC
        } = (0, PC.q)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, ZC.o)();
        const gC = (0, WC.l)("hideCoordinates"),
          kC = (0, cC.useRef)(null);
        return (0, cC.useLayoutEffect)((() => (0, hc.eb)(kC.current, document.documentElement, hc.l)), []), Xk(kC), (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsxs)("div", {
            className: yC()(hc.C, {
              Touchscreen: wC
            }),
            ref: kC,
            children: [(0, pC.jsx)(Zt, {
              logoFace: !0
            }), (0, pC.jsx)(Ti, {
              show: zC.showFPS,
              asText: IC
            }), !gC && zC.showCoordinates && (0, pC.jsx)(mi, {}), !gC && zC.showChunkCoordinates && (0, pC.jsx)(Li, {}), (0, pC.jsx)(qt, {})]
          }), (0, pC.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, pC.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: FC && (0, pC.jsx)(II, {})
            })
          })]
        })
      })),
      BP = (0, cC.memo)((function() {
        var CC, FC, zC;
        (0, ZC.o)();
        const IC = (0, WC.o)("RightInfoText"),
          wC = null !== (CC = null === (FC = (0, WC.l)("survivalOnboarding")) || void 0 === FC ? void 0 : FC.goals) && void 0 !== CC ? CC : null,
          [gC, kC] = (0, cC.useState)(null);
        (0, PF.y)(gC, ".RightElements", ".RightInfoDivContainer");
        const GC = (0, cC.useRef)(null),
          [nC, MC] = (0, cC.useState)(null),
          NC = (0, cC.useCallback)((CC => {
            GC.current = CC, MC(CC)
          }), []);
        (0, PF.z)(nC, cy);
        const iC = (0, og.j)(GC, "y", String(IC.hasText)),
          {
            isTouchScreen: tC
          } = (0, PC.q)(["isTouchScreen"]),
          {
            content: JC
          } = IC,
          fC = (0, Sc.d)().userContext.getPlayerName(),
          UC = (0, rG.b)(fC, (0, rC.k)("hiddenPlayerNames")),
          [SC] = (0, cC.useState)(Nk),
          VC = (0, cC.useMemo)((() => {
            const CC = "string" === typeof JC ? [JC] : JC,
              FC = [fC, UC].filter((CC => null !== CC));
            return tC && Array.isArray(CC) ? Qk(CC, FC, SC) : null
          }), [JC, tC, fC, UC, SC]),
          aC = Dk(VC),
          HC = null !== (zC = null === VC || void 0 === VC ? void 0 : VC.findIndex((CC => {
            let {
              kind: FC
            } = CC;
            return "heading" === FC
          }))) && void 0 !== zC ? zC : -1;
        return IC.hasText || wC ? (0, pC.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, pC.jsxs)("div", {
            ref: kC,
            className: "RightInfoStack",
            children: [wC && (0, pC.jsx)(dC, {
              goals: wC
            }), (0, pC.jsx)(Wt, {
              ref: NC,
              text: IC,
              className: yC()("RightInfoDiv", {
                Scrollable: tC && (iC.before || iC.after),
                MoreBelow: iC.after
              }),
              children: (0, pC.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": aC ? "" : void 0,
                children: null === VC ? (0, pC.jsx)(vC.d, {
                  text: JC
                }) : VC.map(((CC, FC) => {
                  let {
                    kind: zC,
                    needs: IC,
                    hasRank: wC,
                    isUnranked: cC,
                    pieces: gC
                  } = CC;
                  const kC = aC && wC,
                    GC = kC && !cC ? gC.slice(2, 4) : null;
                  return (0, pC.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": zC,
                    "data-needs": IC,
                    "data-rank": kC ? "" : void 0,
                    "data-lead": aC && FC < HC ? "" : void 0,
                    children: [(0, pC.jsx)(vC.d, {
                      text: kC ? gC.slice(0, 1) : gC,
                      className: yC()({
                        PlainText: "string" === typeof JC
                      })
                    }), GC && (0, pC.jsx)(vC.d, {
                      text: GC
                    })]
                  }, FC)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  40046: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => gC,
      i: () => yC,
      k: () => cC
    });
    var IC = zC(169),
      wC = zC(40048);

    function cC(CC) {
      return Object.entries(CC).sort(((CC, FC) => FC[1] - CC[1]))
    }

    function gC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === FC || void 0 === FC || null === (IC = FC[CC]) || void 0 === IC ? void 0 : IC.icon) && void 0 !== zC ? zC : `${CC} Enchantment`
    }

    function yC(CC, FC) {
      var zC;
      return `${CC}\xa0${null!==(zC=(0,IC.E)(FC))&&void 0!==zC?zC:FC}`
    }

    function kC(CC, FC, zC) {
      const kC = cC(FC),
        GC = (0, IC.mb)(CC);
      GC.push(CC ? "\n\n" : "\n");
      for (const [IC, wC] of kC) GC.push({
        icon: gC(IC, zC),
        style: {
          fontSize: "1.5rem"
        }
      }), GC.push({
        str: `${yC(IC,wC)}\n`
      });
      GC.push({
        str: "\n"
      });
      for (const [IC, cC] of kC) {
        var vC, pC;
        const CC = gC(IC, zC),
          FC = null !== (vC = null === zC || void 0 === zC || null === (pC = zC[IC]) || void 0 === pC ? void 0 : pC.description) && void 0 !== vC ? vC : (0, wC.e)(IC);
        GC.push({
          icon: CC,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), GC.push({
          str: FC,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), GC.push({
          str: "\n"
        })
      }
      return GC
    }
  },
  40102: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      g: () => nC,
      k: () => MC,
      l: () => pC,
      o: () => fC,
      s: () => iC,
      t: () => NC,
      u: () => JC,
      x: () => UC
    });
    var IC = zC(460),
      wC = zC(830),
      cC = zC(3822),
      gC = zC(5881),
      yC = zC(40106),
      kC = zC(7273);
    const GC = 420,
      vC = 200,
      pC = 120,
      nC = .146,
      MC = 16;

    function NC(CC, FC) {
      const zC = (CC - 2 * MC) / kC.d,
        IC = Math.floor(Math.min(FC, GC, zC));
      return IC >= vC ? IC : 0
    }

    function iC(CC, FC) {
      const zC = CC.slice(-IC.c.length),
        wC = new Uint32Array(IC.c.length);
      for (let gC = 0; gC < IC.c.length; gC++) {
        var cC;
        const CC = null !== (cC = zC[gC]) && void 0 !== cC ? cC : null,
          IC = null === CC ? void 0 : FC(CC.name);
        void 0 !== IC && (wC[gC] = IC | SC(CC) << 16)
      }
      return wC
    }
    const tC = 15;

    function JC(CC, FC, zC) {
      return zC || !CC && !FC ? "still" : CC && FC ? "glint_animated" : CC ? "glint" : "animated"
    }

    function fC(CC) {
      return CC.some((CC => CC >>> 16 > 0))
    }

    function UC(CC) {
      const FC = void 0 !== CC.pet && null !== (0, yC.j)(CC.pet),
        zC = void 0 !== CC.aura && null !== (0, yC.i)(CC.aura);
      return !(!FC && !zC) || wC.r.some((FC => {
        var zC, IC;
        const wC = CC[FC],
          yC = void 0 === wC || null === (zC = (0, cC.j)(FC, wC)) || void 0 === zC ? void 0 : zC.attachments;
        return null !== (IC = null === yC || void 0 === yC ? void 0 : yC.some((CC => {
          var FC;
          return void 0 !== CC.animation || void 0 !== (0, gC.c)(null !== (FC = CC.texture) && void 0 !== FC ? FC : CC.modelGlb)
        }))) && void 0 !== IC && IC
      }))
    }

    function SC(CC) {
      var FC, zC;
      const IC = null === CC || void 0 === CC || null === (FC = CC.attributes) || void 0 === FC || null === (zC = FC.customAttributes) || void 0 === zC ? void 0 : zC.enchantmentTier,
        wC = "string" === typeof IC ? /^Tier ([1-5])$/.exec(IC) : null;
      return null === wC ? 0 : Number(wC[1])
    }
  },
  40052: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => tC,
      d: () => NC,
      h: () => aC,
      k: () => WC,
      l: () => pC,
      m: () => nC,
      o: () => VC,
      q: () => iC,
      s: () => JC,
      w: () => PC,
      z: () => MC
    });
    var IC = zC(460),
      wC = zC(481),
      cC = zC(467),
      gC = zC(169),
      yC = zC(4813),
      kC = zC(40055),
      GC = zC(5401),
      vC = zC(40046);

    function pC(CC, FC) {
      var zC;
      let {
        player: IC,
        chestOrCreative: wC
      } = CC;
      var cC;
      return FC < IC.length ? null !== (cC = IC[FC]) && void 0 !== cC ? cC : null : null !== (zC = wC[FC - IC.length]) && void 0 !== zC ? zC : null
    }

    function nC(CC, FC) {
      return CC.creative && !CC.chest && FC >= CC.player.length
    }

    function MC(CC, FC) {
      var zC, wC;
      const cC = CC.player.length;
      if (FC >= cC || !CC.chest) return [0, cC - IC.c.length];
      const [gC, yC] = null !== (zC = null === (wC = (0, kC.b)(CC.chest.type)) || void 0 === wC ? void 0 : wC.quickMoveRange) && void 0 !== zC ? zC : [0, CC.chest.numSlots];
      return [cC + gC, cC + yC]
    }

    function NC(CC) {
      var FC;
      return null !== (FC = CC.amount) && void 0 !== FC ? FC : 0
    }

    function iC(CC) {
      return 0 === CC.button || void 0 === CC.button
    }

    function tC(CC) {
      return !!CC.shiftKey
    }

    function JC(CC) {
      return "touches" in CC || "touch" === CC.pointerType || "pen" === CC.pointerType
    }

    function fC(CC, FC) {
      var zC;
      if (void 0 === CC || null !== (zC = FC.customAttributes) && void 0 !== zC && zC.author) return CC;
      const IC = (0, wC.Gc)(CC);
      return IC.every((CC => "string" === typeof CC)) ? CC : IC.map((CC => "string" === typeof CC ? CC : {
        icon: CC.icon,
        style: {
          fontSize: "1.5em"
        }
      }))
    }
    const UC = new Set,
      SC = 50;

    function PC(CC, FC) {
      var zC;
      const IC = null === (zC = CC[FC]) || void 0 === zC ? void 0 : zC.displayName;
      return (0, cC.C)(IC) ? "string" !== typeof FC ? "" : (!UC.has(FC) && UC.size < SC && (UC.add(FC), console.warn(`No item called "${FC}", so its hover shows the name as given`)), FC) : IC
    }

    function WC(CC, FC, zC) {
      var IC, wC, kC, pC, nC, MC, NC, iC, tC, JC, UC, SC, WC, VC;
      const aC = CC.attributes,
        HC = null !== (IC = null === (wC = FC[CC.name]) || void 0 === wC ? void 0 : wC.rootName) && void 0 !== IC ? IC : CC.name,
        RC = null !== (kC = null !== (pC = aC.customDisplayName) && void 0 !== pC ? pC : null === (nC = FC[CC.name]) || void 0 === nC ? void 0 : nC.displayName) && void 0 !== kC ? kC : PC(FC, HC);
      let OC = RC;
      const bC = null === (MC = aC.customAttributes) || void 0 === MC ? void 0 : MC.enchantmentTier;
      bC && (OC = (0, gC.mb)(RC, {
        colour: gC.gb[bC]
      }));
      const xC = null !== (NC = null !== (iC = null !== (tC = fC(aC.customDescription, aC)) && void 0 !== tC ? tC : null === (JC = FC[CC.name]) || void 0 === JC ? void 0 : JC.description) && void 0 !== iC ? iC : null === (UC = FC[HC]) || void 0 === UC ? void 0 : UC.description) && void 0 !== NC ? NC : "";
      let ZC = xC;
      if (null !== (SC = aC.customAttributes) && void 0 !== SC && SC.enchantments) ZC = (0, vC.b)(xC, aC.customAttributes.enchantments, aC.customAttributes.enchantmentData);
      else if (zC[HC]) ZC = (0, gC.mb)(xC), ZC.push({
        str: "\n"
      }), ZC.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (WC = aC.customAttributes) && void 0 !== WC && WC.mobSettings) {
        var EC, QC;
        const CC = aC.customAttributes.mobSettings;
        var DC, uC;
        if (ZC = [], (0, cC.C)(aC.customAttributes.health) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: aC.customAttributes.health.toString()
          }), (0, cC.C)(CC.maxHealth) || (ZC.push({
            str: "/"
          }), ZC.push({
            str: CC.maxHealth.toString()
          }))), !(0, cC.C)(CC.attackDamage) && CC.attackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.attackDamage.toString()
          })), !(0, cC.C)(CC.secondaryAttackDamage) && CC.secondaryAttackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.secondaryAttackDamage.toString()
          })), (0, cC.C)(CC.baseRunningSpeed) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.baseRunningSpeed.toFixed(2)
          })), "Saddled" === CC.metaInfo) ZC.push({
          str: "\n"
        }), ZC.push({
          str: {
            translationKey: "general:has"
          }
        }), ZC.push({
          str: " "
        }), ZC.push({
          icon: null !== (DC = null === (uC = CC.tameInfo) || void 0 === uC ? void 0 : uC.saddleItemName) && void 0 !== DC ? DC : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (ZC.push({
            str: "\n"
          }), ZC.push({
            str: "\n"
          }), CC.petInfo && null !== (EC = CC.tameInfo) && void 0 !== EC && EC.supportsFriendship) {
          const FC = yC.c.getIconsFromFriendshipPoints(CC.petInfo.friendshipPoints);
          for (const CC of FC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          });
          const zC = yC.c.getMobHungerLevel(CC.petInfo.lastFedAt, (0, GC.y)());
          for (const CC of yC.c.hungerLevelIcons[zC]) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: " "
          }), ZC.push({
            str: yC.c.hungerLevelTranslations[zC],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (CC.tameInfo && null !== (QC = CC.tameInfo) && void 0 !== QC && QC.supportsFriendship) {
          var qC, dC;
          let FC = null !== (qC = CC.tameInfo.likedFoods) && void 0 !== qC ? qC : [];
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Superliked]
            }
          }), ZC.push({
            str: " "
          }), null !== (dC = CC.petInfo) && void 0 !== dC && dC.superlikedFoodKnown ? (ZC.push({
            icon: CC.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), FC = FC.filter((FC => FC !== CC.petInfo.superlikedFood))) : ZC.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Liked]
            }
          }), ZC.push({
            str: " "
          });
          for (const CC of FC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Neutral]
            }
          }), ZC.push({
            str: " "
          });
          for (const zC of null !== (hC = CC.tameInfo.neutralFoods) && void 0 !== hC ? hC : []) {
            var hC;
            ZC.push({
              icon: zC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Disliked]
            }
          }), ZC.push({
            str: " "
          });
          for (const zC of null !== (TC = CC.tameInfo.dislikedFoods) && void 0 !== TC ? TC : []) {
            var TC;
            ZC.push({
              icon: zC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        ZC.length > 0 ? (ZC.shift(), ZC.unshift(...(0, gC.mb)(xC))) : ZC = (0, gC.mb)(xC)
      }
      return {
        name: OC,
        desc: ZC,
        fontStyle: null !== (VC = aC.customAttributes) && void 0 !== VC && VC.author ? "italic" : "normal"
      }
    }

    function VC(CC, FC, zC, IC) {
      const wC = pC(CC, zC),
        cC = pC(CC, IC);
      if (!wC) return !1;
      const gC = FC[wC.name].armourReduction,
        yC = FC[cC.name].armourReduction;
      if (yC === gC) {
        var kC, GC, vC, nC;
        const CC = null !== (kC = null === (GC = wC.attributes.customAttributes) || void 0 === GC ? void 0 : GC.enchantmentTier) && void 0 !== kC ? kC : "Tier 0",
          FC = null !== (vC = null === (nC = cC.attributes.customAttributes) || void 0 === nC ? void 0 : nC.enchantmentTier) && void 0 !== vC ? vC : "Tier 0";
        return parseInt(CC.replace("Tier ", "")) >= parseInt(FC.replace("Tier ", ""))
      }
      return gC > yC
    }

    function aC(CC) {
      let FC;
      if ("number" === typeof CC) {
        const zC = document.querySelector(`[data-inven-idx="${CC}"]`);
        if (!zC) return null;
        FC = zC.getBoundingClientRect()
      } else FC = CC.getBoundingClientRect();
      return {
        x: FC.left + FC.width / 2,
        y: FC.top + FC.height / 2
      }
    }
  },
  8575: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      g: () => GC,
      k: () => kC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(7219),
      gC = zC(7226);

    function yC(CC, FC, zC) {
      (0, IC.useLayoutEffect)((() => {
        const IC = document.documentElement.classList;
        return CC && (IC.add("TouchHotbar"), IC.toggle("TouchHotbarKeysAbove", "above" === FC), IC.toggle("TouchHotbarBagOnly", "bagOnly" === FC), IC.toggle("TouchHotbarHasBag", zC)), (0, cC.h)(), wC.k.sp(gC.c), () => {
          IC.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, cC.h)(), (0, gC.u)()
        }
      }), [CC, FC, zC])
    }

    function kC(CC) {
      const FC = CC.documentElement.classList;
      return FC.contains("TouchHotbar") ? FC.contains("TouchHotbarKeysAbove") ? "above" : FC.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function GC(CC, FC, zC) {
      (0, IC.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", FC), wC.k.sp(gC.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [FC]), (0, IC.useLayoutEffect)((() => {
        const FC = CC.current.closest(".BottomMiddleElements");
        return FC.classList.toggle("TouchInventoryOpen", zC), () => {
          FC.classList.remove("TouchInventoryOpen")
        }
      }), [CC, zC])
    }
  },
  39877: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      e: () => tC,
      g: () => JC
    });
    var IC = zC(1644),
      wC = zC(81),
      cC = zC(1812),
      gC = zC(7836),
      yC = zC(1692),
      kC = zC(3494),
      GC = zC(1598),
      vC = zC(5141),
      pC = zC(2808),
      nC = zC(39885),
      MC = zC(2009),
      NC = zC(1449);

    function iC(CC) {
      let {
        show: FC,
        onClose: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), {
        requestedGameNameWithVariation: cC,
        lobbyName: nC,
        shownLobbyName: iC
      } = (0, pC.k)("connectedGame"), JC = (0, kC.c)(cC, nC, !1);
      return (0, vC.f)() && (0, NC.jsx)(gC.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: FC,
        close: zC,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, NC.jsxs)(IC.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, NC.jsx)(yC.c, {
            children: wC("worldSocial:title")
          }), (0, NC.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, NC.jsx)("div", {
              className: "SmallTextBold",
              children: null === JC ? (0, NC.jsx)(MC.b, {}) : JC
            }), (0, NC.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [wC("homePage:lobbyName"), ": ", iC]
            })]
          }), (0, NC.jsx)(tC, {})]
        })
      })
    }

    function tC() {
      const {
        t: CC
      } = (0, GC.D)(), FC = JC(!0);
      return (0, NC.jsx)(nC.b, {
        kind: "link",
        text: FC,
        label: CC("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function JC(CC) {
      const [FC, zC] = (0, wC.useState)(null);
      return (0, wC.useEffect)((() => {
        if (!CC) return;
        let FC = !0;
        return (0, cC.w)().then((CC => {
          FC && zC(CC)
        })).catch((CC => {
          console.error("Failed to get invite link:", CC)
        })), () => {
          FC = !1
        }
      }), [CC]), FC
    }
  },
  39885: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(2251),
      kC = zC(29),
      GC = zC(2028),
      vC = zC(5155),
      pC = zC(1992),
      nC = zC(1918),
      MC = zC(1644),
      NC = zC(1449);

    function iC(CC) {
      let {
        kind: FC,
        text: zC,
        label: wC,
        clickId: iC,
        pending: tC = !1,
        extraButton: JC
      } = CC;
      const {
        t: fC
      } = (0, gC.D)(), {
        isTouchScreen: UC
      } = (0, kC.q)(["isTouchScreen"]), [SC] = (0, IC.useState)(UC), [PC, WC] = (0, vC.h)(), VC = (0, IC.useRef)(null), aC = SC && "link" === FC && (0, vC.e)(), HC = CC => {
        null !== zC && (0, vC.g)(zC, {
          useShareSheet: CC,
          shareText: fC("socialBar:worldLinkShareText"),
          onOutcome: CC => {
            if ((0, GC.reportAnalyticsClick)({
                id: iC,
                value: "copied" === CC && "code" === FC ? "code" : CC
              }), "copied" === CC) WC();
            else if ("failed" === CC) {
              var zC;
              null === (zC = VC.current) || void 0 === zC || zC.focus(), yC.f.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, NC.jsxs)("div", {
        className: cC()("InviteLinkRow", {
          InviteLinkRowShares: aC
        }),
        children: ["code" === FC && (0, NC.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: wC
        }), (0, NC.jsx)(MC.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: VC,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== zC && void 0 !== zC ? zC : "",
          "aria-label": wC,
          onFocus: CC => {
            CC.currentTarget.select()
          }
        }), (0, NC.jsxs)(pC.h, {
          className: "InviteLinkRowCopy",
          disabled: tC || null === zC,
          onClick: () => {
            HC(!1)
          },
          children: [(0, NC.jsx)(nC.d, {
            name: PC ? "check" : "copy"
          }), " ", fC(PC ? "general:copied" : "general:copy")]
        }), JC, aC && (0, NC.jsxs)(pC.h, {
          className: "InviteLinkRowShare",
          disabled: tC || null === zC,
          onClick: () => {
            HC(!0)
          },
          children: [(0, NC.jsx)(nC.d, {
            name: "up-from-bracket"
          }), " ", fC("worldSocial:share")]
        })]
      })
    }
  },
  43461: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => aC
    });
    var IC = zC(81),
      wC = zC(98),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(29),
      kC = zC(6956),
      GC = zC(37),
      vC = zC(1598),
      pC = zC(42974),
      nC = zC(2370),
      MC = zC(13921),
      NC = zC(1473),
      iC = zC(5466),
      tC = zC(13877),
      JC = zC(13903),
      fC = zC(43397),
      UC = zC(3562),
      SC = zC(13915),
      PC = zC(5853),
      WC = (zC(13930), zC(1985)),
      VC = zC(1449);

    function aC() {
      const {
        t: CC
      } = (0, vC.D)(), {
        userContext: FC
      } = (0, NC.d)(), zC = (0, IC.useMemo)((() => (0, tC.m)((0, iC.y)(FC))), [FC, FC.getOwnedCosmeticPacks(), FC.dailyDrop]), cC = (0, IC.useRef)(zC);
      cC.current = zC;
      const [gC, aC] = (0, IC.useState)(null), [RC, OC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if ((0, PC.i)(), "off" === (0, nC.n)("joinWarm")) return void(0, MC.G)();
        const CC = "nearZero" === (0, JC.g)();
        let FC, zC = !1,
          IC = !1,
          wC = () => {},
          gC = null,
          vC = !1,
          NC = "pending",
          iC = null;
        const WC = () => !zC && (0, pC.i)() && !yC.b.get("isAppSkipped"),
          VC = () => {
            const CC = (0, tC.e)(cC.current),
              FC = CC.join(" ");
            if (null === iC || iC.urls !== FC) {
              const zC = {
                urls: FC,
                decoded: "pending"
              };
              iC = zC, (0, SC.l)(CC, SC.e, {
                lowPriority: !0
              }).then((CC => {
                zC.decoded = CC, bC()
              }))
            }
            return "decoded" === iC.decoded
          },
          HC = () => {
            let FC = !1;
            if (CC) {
              const CC = (0, tC.j)(cC.current),
                IC = CC >= 0 && !(0, PC.j)("emote wheel highlight");
              if (!(0, PC.j)("emote wheel closed") || IC && !vC) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (IC) {
                var zC;
                if (VC()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: CC
                };
                FC = "pending" === (null === (zC = iC) || void 0 === zC ? void 0 : zC.decoded)
              }
            }
            const IC = (0, fC.n)("all"),
              wC = void 0 !== IC ? (0, fC.l)(IC) : (0, fC.o)();
            if (void 0 !== wC) {
              if ("decoded" === NC) return {
                kind: "line",
                look: wC.look,
                line: wC
              };
              FC = FC || "pending" === NC
            }
            return FC ? "wait" : null
          },
          RC = (CC, FC) => {
            const cC = performance.now(),
              yC = (0, PC.l)(CC.look),
              kC = wC => {
                gC = null, zC || ("line" === CC.kind ? OC(null) : aC({
                  pn: !1,
                  highlightSlotIdx: null
                })), wC && yC(), (0, MC.D)(CC.look, wC ? "drawn" : "cut short as the join's waits closed", performance.now() - cC), FC(), IC = !1
              };
            gC = () => {
              wC(), kC(!1)
            }, "line" === CC.kind ? OC(CC.line) : (vC = !0, aC({
              pn: !0,
              highlightSlotIdx: CC.highlightSlotIdx
            })), wC = (0, SC.i)((() => {
              if ("emote wheel highlight" !== CC.look) return kC(!0), void bC();
              const FC = setTimeout((() => {
                kC(!0), bC()
              }), JC.d);
              wC = () => {
                clearTimeout(FC)
              }
            }))
          };

        function bC() {
          if (IC || !WC()) return;
          const CC = HC();
          if ("wait" !== CC) {
            if (null === CC) return vC = !1, void aC(null);
            IC = !0, wC = (0, SC.t)(SC.q, (CC => {
              const FC = WC() ? HC() : null;
              if ("wait" === FC || null === FC) return CC(), IC = !1, void bC();
              RC(FC, CC)
            }))
          }
        }
        const xC = () => {
            null !== gC ? gC() : (wC(), IC = !1)
          },
          ZC = () => {
            xC(), vC = !1, aC(null)
          };
        (0, UC.i)(), (0, SC.l)(Object.values(UC.b), fC.d, {
          lowPriority: !0
        }).then((CC => {
          NC = CC, bC()
        })), VC();
        const EC = (0, pC.l)((() => {
            clearTimeout(FC), (0, pC.i)() ? bC() : FC = setTimeout((() => {
              (0, pC.i)() || ZC()
            }), 0)
          })),
          QC = kC.c.onShownPackChange(PC.i),
          DC = GC.k.subscribe("appManagerUpdated|isAppSkipped", (CC => {
            CC ? ZC() : bC()
          }));
        return bC(), () => {
          zC = !0, clearTimeout(FC), EC(), QC(), GC.k.unsubscribe(DC), xC()
        }
      }), []), (0, VC.jsxs)(VC.Fragment, {
        children: [null !== gC && (0, wC.createPortal)((0, VC.jsx)(HC, {
          slots: zC,
          look: gC,
          centreLabel: (0, tC.f)(zC, gC.highlightSlotIdx, CC)
        }), (0, WC.h)()), null !== RC && (0, VC.jsx)(fC.h, {
          ...RC
        })]
      })
    }

    function HC(CC) {
      let {
        slots: FC,
        look: zC,
        centreLabel: wC
      } = CC;
      const cC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        var CC;
        null === (CC = cC.current) || void 0 === CC || CC.toggleAttribute("inert", !0)
      }), []), (0, VC.jsx)("div", {
        ref: cC,
        className: gC()((0, tC.h)({
          closed: !0,
          closedDrawing: zC.pn,
          closedHighlight: null !== zC.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, VC.jsx)(tC.d, {
          slots: FC,
          highlightedSlotIdx: zC.highlightSlotIdx,
          centreLabel: wC
        })
      })
    }
  },
  43440: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => eC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(830),
      yC = zC(10415),
      kC = zC(2808),
      GC = zC(2814),
      vC = zC(1598),
      pC = zC(5257),
      nC = zC(43448),
      MC = zC(2974),
      NC = zC(119),
      iC = zC(37),
      tC = zC(43053),
      JC = zC(450),
      fC = zC(810),
      UC = zC(481),
      SC = zC(1631),
      PC = zC(2965);

    function WC(CC, FC) {
      return Math.round(CC / Math.max(1.35 * FC, 11))
    }

    function VC(CC, FC) {
      var zC;
      let {
        name: IC,
        ranks: wC,
        cosmetics: cC
      } = CC;
      const gC = (null !== (zC = null === FC || void 0 === FC ? void 0 : FC.tags) && void 0 !== zC ? zC : []).flatMap((CC => 0 === CC.length ? CC : [...CC, String.fromCharCode(8198)])),
        yC = (null === cC || void 0 === cC ? void 0 : cC.nameColour) === JC.c || null === cC || void 0 === cC ? void 0 : cC.nameColour;
      return [...gC, ...(0, fC.r)(wC, IC, yC)]
    }

    function aC(CC, FC) {
      let zC = .65 * Math.max(...CC.split("\n").map((CC => CC.length)));
      for (const wC of FC)
        if ("object" === typeof wC && "icon" in wC) zC += 1.8;
        else if ("object" === typeof wC && "entityName" in wC) {
        var IC;
        zC += 1.35 * (null !== (IC = wC.ranks) && void 0 !== IC ? IC : []).filter((CC => JC.k[CC].visible)).length
      } else(0, UC.Lb)(wC) && (zC += (0, PC.x)(wC, 16).width / 16 + .7);
      return zC
    }

    function HC(CC, FC) {
      return ("name" === CC ? Math.min(2 + Math.max(FC, .65 * SC.g), 32) : Math.min(FC, 24)) + 1
    }

    function RC(CC, FC, zC) {
      const IC = new Map;
      for (const cC of CC) {
        var wC;
        const CC = FC(cC);
        IC.set(CC, [...null !== (wC = IC.get(CC)) && void 0 !== wC ? wC : [], cC])
      }
      return [...IC.values()].sort(((CC, FC) => Number(FC.includes(zC)) - Number(CC.includes(zC))))
    }

    function OC(CC, FC, zC, IC) {
      const wC = Math.min(IC, Math.round(CC.length / 5)),
        cC = Math.max(wC, Math.round(CC.length / 7)),
        gC = Math.max(1, Math.min(cC, Math.floor(zC / FC)));
      return Array.from({
        length: gC
      }, ((FC, zC) => CC.slice(Math.ceil(zC * CC.length / gC), Math.ceil((zC + 1) * CC.length / gC))))
    }
    var bC = zC(43062),
      xC = zC(3999),
      ZC = zC(3837),
      EC = zC(3831),
      QC = zC(3888),
      DC = zC(3819),
      uC = zC(3904),
      qC = zC(2715),
      dC = zC(1449);
    const hC = (0, IC.memo)((function(CC) {
      let {
        playerId: FC,
        player: zC,
        row: wC,
        columnKeys: gC,
        inTeamTable: yC,
        isOtherPlayer: kC,
        isFriend: GC,
        hiddenNames: vC
      } = CC;
      const pC = (0, IC.useRef)(null),
        {
          name: nC,
          cosmetics: JC
        } = zC,
        fC = (0, xC.j)(kC, nC, vC),
        UC = yC ? null : null === wC || void 0 === wC ? void 0 : wC.colour,
        SC = (0, IC.useMemo)((() => (0, MC.e)(UC, (CC => CSS.supports("color", CC)))), [UC]);
      TC(pC, SC.backgroundImage, gC);
      const PC = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            iC.k.sp("OpenReportMenu", {
              playerEId: FC,
              playerName: nC,
              ty: null,
              serverChatMsgId: null
            })
          }
        },
        WC = (0, QC.b)(pC, (() => {
          var CC;
          return {
            ...(0, xC.g)(FC, nC),
            showLocation: !1,
            status: null,
            extraActions: [PC],
            moderationActions: null === nC ? [] : (0, bC.e)(nC),
            friendRequestSource: "leaderboard",
            anchor: null !== (CC = pC.current.querySelector(".PlayerPfpAndName")) && void 0 !== CC ? CC : pC.current
          }
        }), [FC, nC], fC);
      return (0, dC.jsxs)("tr", {
        ref: pC,
        className: cC()({
          LobbyLeaderboardOwnRow: !kC
        }),
        "data-pad-focusable": fC || void 0,
        "data-pad-key": `player:${FC}`,
        [EC.g]: fC || void 0,
        onClick: fC ? WC.toggle : void 0,
        onContextMenu: fC ? CC => {
          WC.openOnContextMenu(CC, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: fC ? CC => {
          (0, ZC.c)(CC, (() => (0, xC.g)(FC, nC).playerSocialPreview))
        } : void 0,
        children: [gC.map((CC => {
          var FC, IC;
          return (0, dC.jsxs)("td", {
            className: cC()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === CC,
              LobbyLeaderboardValueHighlighted: !kC && ("name" === CC || !!UC)
            }),
            children: [(0, dC.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === CC && (0, dC.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [JC && (0, dC.jsx)(DC.c, {
                  cosmetics: JC
                }), (0, dC.jsx)(qC.d, {
                  text: VC(zC, wC),
                  friendBadgeFor: GC ? nC : void 0
                })]
              }), "name" !== CC && (0, dC.jsx)(qC.d, {
                text: null !== (FC = null === wC || void 0 === wC || null === (IC = wC.values) || void 0 === IC ? void 0 : IC[CC]) && void 0 !== FC ? FC : ""
              })]
            }), (0, dC.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: SC
            })]
          }, CC)
        })), kC && !fC && (0, dC.jsx)(tC.e, {
          triggerElementRef: pC,
          options: [{
            icon: PC.icon,
            text: PC.text,
            onPointerDown: PC.onClick
          }, ...null === nC || NC.featureFlags.useSocialFeatures ? [] : (0, uC.d)(null, nC)]
        })]
      })
    }));

    function TC(CC, FC, zC) {
      (0, IC.useLayoutEffect)((() => {
        const zC = CC.current;
        if (!FC || !zC) return;
        const IC = [...zC.querySelectorAll(".LobbyLeaderboardValueBg")],
          wC = IC.map((CC => CC.parentElement)),
          cC = () => {
            const CC = zC.offsetWidth,
              FC = wC.map((CC => CC.offsetLeft + CC.clientLeft));
            IC.forEach(((zC, IC) => {
              zC.style.backgroundSize = `${CC}px 100%`, zC.style.backgroundPosition = FC[0] - FC[IC] + "px 0"
            }))
          };
        cC();
        const gC = new ResizeObserver(cC);
        for (const CC of wC) gC.observe(CC);
        return () => {
          gC.disconnect();
          for (const CC of IC) CC.style.backgroundSize = "", CC.style.backgroundPosition = ""
        }
      }), [CC, FC, zC])
    }
    var BC = zC(43454),
      XC = zC(8818),
      mC = zC(1470),
      LC = zC(1245);

    function lC(CC) {
      return WC(CC, (0, pC.V)(document))
    }
    const eC = (0, IC.memo)((function(CC) {
      let {
        fillsPage: FC = !1,
        teamColumns: zC = null
      } = CC;
      const {
        t: wC
      } = (0, vC.D)(), pC = (0, BC.e)(), MC = (0, kC.k)("players"), NC = (0, kC.k)("lobbyLeaderboardRows"), iC = (0, kC.k)("hiddenPlayerNames"), tC = (0, LC.q)(lC), JC = (0, mC.B)() && null !== zC, fC = (0, IC.useRef)(new Map), UC = (0, IC.useRef)(1), [, SC] = (0, IC.useReducer)((CC => CC + 1), 0);
      (0, IC.useEffect)((() => (0, GC.b)(SC)), []);
      const PC = (0, IC.useMemo)((() => zC ? ["name", ...zC] : Object.keys(null !== pC && void 0 !== pC ? pC : {}).filter((CC => !0 !== pC[CC].hidden))), [pC, zC]);
      if (!pC) return null;
      const WC = Object.keys(pC);
      WC.sort(((CC, FC) => pC[CC].sortPriority - pC[FC].sortPriority));
      const bC = [...MC.ids];
      bC.sort(((CC, FC) => {
        var zC, IC;
        const wC = null === (zC = NC[CC]) || void 0 === zC ? void 0 : zC.values,
          cC = null === (IC = NC[FC]) || void 0 === IC ? void 0 : IC.values;
        if (!wC || !cC) return 0;
        for (const gC of WC) {
          const CC = wC[gC],
            FC = cC[gC];
          let zC = 0;
          if ("string" == typeof CC && "string" == typeof FC ? zC = CC.localeCompare(FC) : "number" == typeof CC && "number" == typeof FC ? zC = CC - FC : "number" == typeof CC && "string" == typeof FC ? zC = 1 : "string" == typeof CC && "number" == typeof FC && (zC = -1), zC) return zC * ("ascending" === pC[gC].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const xC = CC => {
        var FC, zC;
        return null === (FC = NC[CC]) || void 0 === FC || null === (zC = FC.values) || void 0 === zC ? void 0 : zC[gC.z.team]
      };
      let ZC, EC = [bC];
      if (FC) {
        const CC = CC => {
            const FC = "object" === typeof CC ? [CC].flat() : [String(CC)];
            return aC((0, nC.e)(wC, FC, iC), FC)
          },
          FC = PC.reduce(((FC, zC) => {
            var IC, wC;
            const cC = bC.map((FC => {
                var IC, wC, cC;
                return CC("name" === zC ? VC(MC.byId[FC], NC[FC]) : null !== (IC = null === (wC = NC[FC]) || void 0 === wC || null === (cC = wC.values) || void 0 === cC ? void 0 : cC[zC]) && void 0 !== IC ? IC : "")
              })),
              gC = Math.max(null !== (IC = fC.current.get(zC)) && void 0 !== IC ? IC : 0, CC(null !== (wC = pC[zC].displayName) && void 0 !== wC ? wC : ""), ...cC);
            return fC.current.set(zC, gC), FC + HC(zC, gC)
          }), 0);
        zC ? EC = RC(bC, xC, MC.localId) : (EC = OC(bC, FC, tC, UC.current), UC.current = EC.length);
        const IC = EC.map((CC => CC.length));
        ZC = {
          "--rows": Math.max(1, JC ? bC.length : Math.max(...IC)),
          "--headings": JC ? EC.length : 1,
          "--tablesEms": (JC ? 1 : EC.length) * FC
        }
      }
      const QC = CC => {
          var FC;
          const zC = CC.includes(MC.localId),
            IC = CC.length,
            cC = 1 === IC ? wC("lobbyManage:playerCountOne") : wC("lobbyManage:playerCount", {
              count: String(IC)
            });
          return (0, dC.jsxs)(dC.Fragment, {
            children: [(0, dC.jsx)("b", {
              children: (0, dC.jsx)(qC.d, {
                text: null !== (FC = xC(CC[0])) && void 0 !== FC ? FC : ""
              })
            }), zC && wC("lobbyManage:yourTeam"), zC && !JC && " \u2022 ", !(zC && JC) && cC]
          })
        },
        DC = CC => PC.map((FC => {
          var IC;
          const wC = null !== zC && "name" === FC;
          return {
            key: FC,
            header: (0, dC.jsxs)("div", {
              className: cC()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === FC
              }),
              children: [wC && QC(CC), !wC && (0, dC.jsx)(qC.d, {
                text: null !== (IC = pC[FC].displayName) && void 0 !== IC ? IC : ""
              })]
            })
          }
        })),
        uC = yC.d.lobbyLeaderboardInfo.name.displayName,
        TC = !zC && 1 === PC.length && pC[PC[0]].displayName === uC;
      return (0, dC.jsx)("div", {
        className: cC()("LobbyLeaderboard", {
          FillsPage: FC,
          NoHeadings: TC,
          ByTeam: zC,
          Stacked: JC
        }),
        children: (0, dC.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: ZC,
          children: EC.map(((CC, FC) => {
            var IC;
            return (0, dC.jsx)(XC.d, {
              columns: DC(CC),
              style: zC ? {
                "--team": null === (IC = NC[CC[0]]) || void 0 === IC ? void 0 : IC.colour
              } : void 0,
              rows: CC,
              getRowKey: CC => CC,
              renderRow: CC => {
                const FC = MC.byId[CC];
                return (0, dC.jsx)(hC, {
                  playerId: CC,
                  player: FC,
                  row: NC[CC],
                  columnKeys: PC,
                  inTeamTable: null !== zC,
                  isOtherPlayer: CC !== MC.localId,
                  isFriend: (0, GC.c)(FC.name, iC),
                  hiddenNames: iC
                })
              }
            }, FC)
          }))
        })
      })
    }))
  },
  43448: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      i: () => gC
    });
    var IC = zC(169),
      wC = zC(1598);

    function cC(CC, FC, zC) {
      return FC.map((FC => {
        if ("string" === typeof FC) return FC;
        const IC = "str" in FC ? FC.str : FC;
        return "string" === typeof IC ? IC : "entityName" in IC ? IC.entityName : "translationKey" in IC ? CC(IC.translationKey, (0, wC.r)(IC.params, zC)) : ""
      })).join("")
    }

    function gC(CC, FC, zC, cC, gC) {
      return gC - cC < 6e4 ? CC(`${zC}JustNow`) : CC(zC, {
        time: (0, IC.Y)((0, wC.q)(FC, zC), cC, gC)
      })
    }
  },
  39807: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(39810),
      kC = zC(39800),
      GC = zC(11454),
      vC = zC(6171),
      pC = zC(5950),
      nC = zC(1470),
      MC = zC(39817),
      NC = zC(1245),
      iC = zC(6182),
      tC = zC(1449);

    function JC(CC) {
      let {
        tabs: FC,
        value: zC,
        onChange: IC,
        ariaLabel: JC,
        reselectable: fC,
        rowRef: UC,
        swipeable: SC = !1,
        dropdown: PC = !1
      } = CC;
      const WC = (0, cC.useRef)(null),
        VC = null !== UC && void 0 !== UC ? UC : WC,
        {
          tabs: aC,
          body: HC,
          pageTabs: RC
        } = (0, cC.useContext)(kC.g);
      (0, GC.f)(HC, SC && null !== aC, (CC => {
        const wC = FC.findIndex((CC => CC.value === zC)),
          cC = FC[wC + CC];
        void 0 !== cC && IC(cC.value)
      }));
      const OC = (0, NC.q)(nC.t),
        bC = FC.length > 1 && (OC || PC || RC),
        xC = RC && FC.length < 2;
      if ((0, MC.b)(VC, {
          attached: null !== aC && !xC
        }), (0, cC.useLayoutEffect)((() => {
          const CC = VC.current,
            FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SegmentedToggleOptionSelected");
          CC && FC && (0, iC.e)(CC, FC, "x")
        }), [zC, aC, VC, bC]), null === aC || xC) return null;
      const ZC = FC.map((CC => ({
        value: CC.value,
        label: (0, tC.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": CC.value,
          children: [(0, tC.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, tC.jsx)(yC.d, {
              icon: CC.icon
            })
          }), (0, tC.jsx)("span", {
            className: "MenuBarTabLabel",
            children: CC.label
          })]
        }),
        ariaLabel: CC.label
      })));
      return (0, gC.createPortal)((0, tC.jsxs)("div", {
        ref: VC,
        className: wC()({
          MenuBarTabsDropdown: bC,
          MenuBarTabs: !bC
        }),
        children: [bC && (0, tC.jsx)(vC.d, {
          options: ZC,
          value: zC,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: CC => {
            IC(CC.value)
          }
        }), !bC && (0, tC.jsx)(pC.d, {
          options: ZC,
          value: zC,
          padTabs: "2",
          ariaLabel: JC,
          reselectable: fC,
          onChange: IC
        })]
      }), aC)
    }
  },
  39802: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC,
      f: () => iC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(39800),
      yC = zC(39807),
      kC = zC(39823),
      GC = zC(39831),
      vC = zC(1470),
      pC = zC(1245),
      nC = zC(6182),
      MC = zC(1449);
    const NC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        className: zC,
        bleed: IC = !1,
        clearFoot: cC = !1,
        ...gC
      } = CC;
      return (0, MC.jsx)("div", {
        ref: FC,
        className: wC()("FullScreenMenu", {
          FullScreenMenuBleed: IC,
          FullScreenMenuClearFoot: cC
        }, zC),
        ...gC
      })
    }));

    function iC(CC) {
      let {
        tabs: FC,
        value: zC,
        onChange: IC,
        ariaLabel: NC,
        reselectable: iC = !1,
        swipeable: tC = !1,
        tabsRef: JC,
        tallTabs: fC = !1,
        children: UC
      } = CC;
      const SC = (0, pC.q)(vC.i),
        {
          pageTabs: PC
        } = (0, cC.useContext)(gC.g);
      (0, gC.i)(!SC && !PC);
      const WC = (0, cC.useRef)(null),
        VC = (0, cC.useCallback)((CC => {
          WC.current = CC, null === JC || void 0 === JC || JC(CC)
        }), [JC]);
      return (0, cC.useLayoutEffect)((() => {
        const CC = WC.current,
          FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".ActiveMenuSideBarBodyTab");
        CC && FC && (0, nC.e)(CC, FC, "y")
      }), [zC, SC]), (0, MC.jsxs)("div", {
        className: wC()("TabbedMenu", {
          TabbedMenuTabsInBar: SC,
          TabbedMenuUnderBar: PC && !SC
        }),
        children: [SC && (0, MC.jsx)(yC.e, {
          tabs: FC,
          value: zC,
          onChange: IC,
          ariaLabel: NC,
          reselectable: iC,
          swipeable: tC,
          dropdown: !0
        }), !SC && (0, MC.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!PC && (0, MC.jsx)(kC.i, {
            place: "tabs"
          }), (0, MC.jsx)("div", {
            ref: VC,
            className: "TabbedMenuTabs",
            children: (0, MC.jsx)(GC.d, {
              items: FC.map((CC => ({
                id: CC.value,
                title: CC.label,
                icon: CC.icon,
                redDot: !1
              }))),
              selectedItemId: zC,
              ariaLabel: NC,
              onClick: CC => {
                (CC !== zC || iC) && IC(CC)
              },
              tall: fC
            })
          })]
        }), (0, MC.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: UC
        })]
      })
    }
  },
  39823: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => iC,
      i: () => tC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(29),
      yC = zC(13956),
      kC = zC(1426),
      GC = zC(1437),
      vC = zC(1435),
      pC = zC(1598),
      nC = zC(1918),
      MC = zC(1992),
      NC = zC(1449);

    function iC(CC) {
      let {
        className: FC,
        labelClassName: zC,
        quiet: IC,
        titled: wC,
        analyticsClick: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), kC = gC("settingsMenu:exitGame");
      return (0, NC.jsx)(MC.V, {
        quiet: IC,
        className: FC,
        analyticsClick: cC,
        title: wC ? kC : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, yC.c)()
        },
        children: (0, NC.jsxs)("span", {
          className: zC,
          children: [(0, NC.jsx)(nC.d, {
            name: "right-from-bracket"
          }), (0, NC.jsx)("span", {
            className: "LeaveLobbyText",
            children: kC
          })]
        })
      })
    }
    const tC = (0, IC.memo)((function(CC) {
      let {
        place: FC
      } = CC;
      const {
        gameState: zC
      } = (0, gC.q)(["gameState"]), IC = (0, vC.H)((0, GC.b)((0, kC.l)()));
      return "inGame" !== zC || "page" !== (null === IC || void 0 === IC ? void 0 : IC.kind) ? null : (0, NC.jsx)(iC, {
        quiet: !0,
        className: cC()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === FC,
          MenuPageLeaveOnTabs: "tabs" === FC
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === FC,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, vC.r)(IC)
        }
      })
    }))
  },
  40261: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      f: () => JC,
      j: () => kC,
      k: () => vC,
      m: () => nC,
      n: () => iC
    });
    var IC = zC(81),
      wC = zC(1697),
      cC = zC(29);
    let gC = !1;
    const yC = new wC.b;

    function kC() {
      const [CC, FC] = (0, IC.useState)(gC);
      return (0, IC.useEffect)((() => (FC(gC), yC.add(FC))), []), CC
    }
    const GC = 800;

    function vC(CC) {
      return UC(CC + GC)
    }
    const pC = 600;

    function nC(CC) {
      return UC(CC + pC)
    }
    let MC = 0,
      NC = 0;

    function iC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC + 1, NC), () => {
          fC(MC - 1, NC)
        }
      }), [CC])
    }

    function tC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return cC.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          cC.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [CC])
    }

    function JC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC, NC + 1), () => {
          fC(MC, NC - 1)
        }
      }), [CC])
    }

    function fC(CC, FC) {
      MC = CC, NC = FC, cC.b.set({
        isUiHiddenByPostMatch: CC > 0
      });
      const zC = CC + FC > 0;
      zC !== gC && (gC = zC, yC.forEach((CC => {
        CC(zC)
      })))
    }

    function UC(CC) {
      const [FC, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        const FC = CC - performance.now();
        if (FC <= 0) return void zC(CC);
        const IC = window.setTimeout((() => {
          zC(CC)
        }), FC);
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC]), FC === CC || performance.now() >= CC
    }
  },
  39990: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2808),
      yC = zC(1449);

    function kC(CC) {
      const FC = Math.floor(CC / 3600),
        zC = Math.floor(CC % 3600 / 60),
        IC = Math.floor(CC % 60),
        wC = `${zC.toString().padStart(2,"0")}:${IC.toString().padStart(2,"0")}`;
      return FC > 0 ? `${FC}:${wC}` : wC
    }
    const GC = (0, IC.memo)((function(CC) {
      let {
        className: FC
      } = CC;
      const {
        recording: zC,
        seconds: IC
      } = (0, gC.k)("replayRecorder");
      return zC ? (0, yC.jsxs)("div", {
        className: cC()("RecordingIndicator", FC),
        "data-camera-keeper": "",
        children: [(0, yC.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, yC.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, yC.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: kC(IC)
        })]
      }) : null
    }))
  },
  40254: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => yC,
      k: () => gC
    });
    var IC = zC(1874),
      wC = zC(11124);
    const cC = "Failed to load recording";

    function gC(CC, FC, zC) {
      var cC;
      console.error(FC), IC.NotificationProvider.showAlertPopup({
        title: CC,
        subtitle: null !== (cC = (0, wC.l)(FC)) && void 0 !== cC ? cC : zC,
        confirmText: "OK"
      })
    }

    function yC(CC) {
      gC(cC, CC, wC.d.cantOpen.text)
    }
  },
  40249: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC
    });
    var IC = zC(2808),
      wC = zC(5607),
      cC = zC(7404);

    function gC() {
      const CC = (0, cC.o)(),
        FC = (0, IC.j)("replay", (CC => null !== CC));
      return CC || FC
    }

    function yC() {
      const CC = gC(),
        FC = (0, wC.h)(cC.j),
        zC = (0, IC.j)("connectedGame", (CC => CC.replay));
      return CC || FC || zC
    }
  },
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40207: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1449);
    const gC = 21,
      yC = 2 * Math.PI * gC;

    function kC(CC) {
      let {
        tier: FC,
        state: zC,
        progress: IC,
        size: kC = "large"
      } = CC;
      const GC = wC()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === kC,
        SeasonPassTierNodeLarge: "large" === kC,
        SeasonPassTierNodeReached: "reached" === zC,
        SeasonPassTierNodeEarning: "earning" === zC
      });
      if ("earning" !== zC || "large" === kC) return (0, cC.jsx)("span", {
        className: GC,
        children: (0, cC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: FC
        })
      });
      const vC = Math.max(0, Math.min(1, IC));
      return (0, cC.jsxs)("span", {
        className: GC,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * vC),
        children: [(0, cC.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: gC
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: gC,
            strokeDasharray: `${vC*yC} ${yC}`,
            transform: "rotate(-90 28 28)"
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, cC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: FC
        })]
      })
    }
  },
  8933: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(8895),
      yC = zC(2009),
      kC = zC(1598),
      GC = zC(6964),
      vC = zC(7118),
      pC = zC(1918),
      nC = zC(6969),
      MC = zC(8940),
      NC = zC(8958),
      iC = zC(1449);

    function tC(CC, FC) {
      const IC = CC.modelOverrides;
      IC && zC.e(304).then((() => zC(40288))).then((zC => {
        let {
          packDisplayName: wC,
          refusedPackModels: cC,
          packModelSummary: gC
        } = zC;
        const yC = wC(CC.metaData),
          kC = gC(yC, cC(yC, IC, !1));
        kC && FC(kC)
      })).catch((CC => {
        console.error("Checking the texture pack's models failed:", CC)
      }))
    }

    function JC(CC) {
      let {
        folderName: FC,
        onTexturePackUpdated: zC,
        disabled: wC = !1,
        maxFileSizeMb: JC,
        packOwner: fC
      } = CC;
      const {
        t: UC
      } = (0, kC.D)(), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(null), [aC, HC] = (0, IC.useState)([]), RC = (0, IC.useRef)(null);
      async function OC(CC) {
        PC(!0), HC([]), RC.current = null;
        try {
          const {
            texturePackJson: FC,
            warnings: IC
          } = await (0, GC.k)(CC);
          if ("customGame" === fC && (0, vC.m)(FC)) return void VC(UC(vC.e));
          if (void 0 !== JC) {
            const CC = JSON.stringify(FC).length / 1048576;
            if (CC > JC) return void VC(UC("customTexturePack:packTooBig", {
              size: CC.toFixed(1),
              max: JC
            }))
          }
          VC(null);
          const wC = IC.map((CC => {
            let {
              translationKey: FC,
              params: zC
            } = CC;
            return (0, MC.g)(UC, FC, zC)
          }));
          HC(wC), zC(FC), RC.current = FC, tC(FC, (CC => {
            RC.current === FC && HC([...wC, CC])
          }))
        } catch (FC) {
          if (FC instanceof nC.b) {
            const CC = "customTexturePack:invalidPack" !== FC.translationKey || (0, NC.d)() ? FC.translationKey : "customTexturePack:invalidPackZip";
            VC((0, MC.g)(UC, CC, FC.params))
          } else console.error("Couldn't read the texture pack", FC), VC(UC("customTexturePack:errorTitle"))
        } finally {
          PC(!1)
        }
      }
      const {
        getRootProps: bC,
        getInputProps: xC,
        isDragActive: ZC,
        open: EC
      } = (0, gC.e)({
        onDrop: OC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: wC
      });
      return (0, iC.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, iC.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [UC("settingsMenu:customTextureWarning"), ".", (0, iC.jsx)("br", {}), UC("settingsMenu:viewDocumentation"), ":", " ", (0, iC.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WC && (0, iC.jsxs)("div", {
          className: "CustomTextureError",
          children: [UC("general:error"), ": ", WC]
        }), aC.length > 0 && (0, iC.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, iC.jsx)("div", {
            children: UC("customTexturePack:loadedWithSkips")
          }), aC.map((CC => (0, iC.jsx)("div", {
            children: CC
          }, CC)))]
        }), (0, iC.jsxs)("div", {
          ...bC({
            className: cC()("CustomTextureFolderUpload", {
              ActiveDrag: ZC,
              Disabled: wC
            })
          }),
          children: [(0, iC.jsx)("input", {
            ...xC({
              webkitdirectory: "true"
            })
          }), SC && (0, iC.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, iC.jsx)(yC.b, {})
          }), !SC && !ZC && FC && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, iC.jsx)(pC.d, {
                name: "folder-image"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: FC
            })]
          }), !SC && (ZC || !FC) && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, iC.jsx)(pC.d, {
                name: "up-from-bracket"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: UC((0, NC.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SC && (0, iC.jsx)(NC.b, {
            disabled: wC,
            openFolderPicker: EC,
            onFiles: CC => {
              OC(CC)
            }
          })]
        })]
      })
    }
  },
  8958: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => GC
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(6899),
      kC = zC(1449);

    function GC() {
      return !(0, gC.isMobile)()
    }

    function vC(CC) {
      let {
        disabled: FC,
        openFolderPicker: zC,
        onFiles: gC
      } = CC;
      const {
        t: vC
      } = (0, cC.D)(), pC = (0, IC.useRef)(null);
      return (0, kC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kC.jsx)("input", {
          ref: pC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const FC = Array.from(CC.target.files);
            CC.target.value = "", gC(FC)
          }
        }), GC() && (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: zC,
          children: vC("general:chooseFolder")
        }), (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: () => {
            (0, yC.f)(pC.current)
          },
          children: vC("general:chooseZip")
        })]
      })
    }
  },
  8928: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      f: () => tC
    });
    var IC = zC(6964),
      wC = zC(3244),
      cC = zC(81),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(1644),
      GC = zC(2009),
      vC = zC(6956),
      pC = zC(1874),
      nC = zC(8933),
      MC = zC(8961),
      NC = zC(1449);

    function iC() {
      var CC;
      const [, FC] = (0, cC.useReducer)((CC => CC + 1), 0);

      function zC(CC) {
        vC.c.setFromJson(CC, "player");
        const zC = vC.c.saveTexturePack(),
          IC = vC.c.toJson();
        zC.then((CC => {
          CC && (0, MC.e)(IC)
        })), FC()
      }
      async function gC(CC) {
        if (vC.c.getId() !== CC.metaData.id) {
          if (vC.c.getId() === wC.l.CUSTOM && vC.c.getFromFolderName()) {
            const CC = pC.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await CC.getResult()) return
          }
          zC(CC)
        }
      }
      const yC = IC.e,
        kC = [yC, ...Object.values(wC.l).filter((CC => CC !== yC))];
      return (0, NC.jsx)(NC.Fragment, {
        children: (0, NC.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, NC.jsx)("div", {
            className: "TexturePackList",
            children: kC.map((CC => (0, NC.jsx)(tC, {
              id: CC,
              isSelected: CC === vC.c.getId(),
              setSelected: gC
            }, CC)))
          }), vC.c.getId() === wC.l.CUSTOM && (0, NC.jsx)(nC.d, {
            folderName: null !== (CC = vC.c.getFromFolderName()) && void 0 !== CC ? CC : null,
            onTexturePackUpdated: function(CC) {
              zC(CC)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tC(CC) {
      let {
        id: FC,
        isSelected: zC,
        setSelected: gC,
        disabled: vC = !1
      } = CC;
      const [pC, nC] = (0, cC.useState)(!0), [MC, iC] = (0, cC.useState)(""), [tC, JC] = (0, cC.useState)(""), [fC, UC] = (0, cC.useState)(""), SC = (0, cC.useRef)({});
      return (0, cC.useEffect)((() => {
        (0, IC.i)(FC).then((CC => {
          var FC;
          CC && (SC.current = CC, nC(!1), iC(SC.current.metaData.name), JC(SC.current.metaData.author), UC(null !== (FC = SC.current.metaData.previewImage) && void 0 !== FC ? FC : ""))
        })).catch((CC => {
          console.warn(`Failed to fetch texture pack ${FC}`, CC)
        }))
      }), [FC]), (0, NC.jsxs)(kC.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": vC || void 0,
        className: yC()("TexturePack", {
          Selected: zC,
          Custom: FC === wC.l.CUSTOM,
          Disabled: vC
        }),
        onClick: () => {
          pC || vC || gC(SC.current)
        },
        children: [(0, NC.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fC ? `url(${fC})` : void 0
          }
        }), pC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: (0, NC.jsx)(GC.b, {})
        }), !pC && MC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: MC
        }), !pC && tC && (0, NC.jsx)("div", {
          className: "TexturePackAuthor",
          children: tC
        })]
      })
    }
  },
  8940: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => gC,
      g: () => cC
    });
    var IC = zC(8946);
    const wC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function cC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = {};
      for (const wC in zC) IC[wC] = `\0${wC}\0`;
      return CC(FC, IC).replace(/\0(\w+)\0/g, ((CC, FC) => zC[FC]))
    }

    function gC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function yC(CC) {
      const FC = new Map(CC.map((CC => [kC(CC).join("."), CC])));
      if (0 === FC.size) return [];
      const zC = vC([...FC.values()]);
      return 0 === zC[0].length ? [] : zC
    }

    function kC(CC) {
      return wC.map((FC => FC(CC)))
    }
    const GC = wC.map((CC => new Set(IC.h.map(CC)).size));

    function vC(CC) {
      const FC = wC.map((FC => new Set(CC.map(FC)))),
        zC = FC.reduce(((CC, FC) => CC * FC.size), 1),
        IC = FC.every(((CC, FC) => 1 === CC.size || CC.size === GC[FC]));
      if (zC === CC.length && IC) return [wC.filter(((CC, zC) => 1 === FC[zC].size)).map((FC => FC(CC[0])))];
      let cC = null;
      for (let gC = 0; gC < wC.length; gC++) {
        if (1 === FC[gC].size) continue;
        const zC = pC(CC, wC[gC]).flatMap(vC);
        (null === cC || zC.length < cC.length) && (cC = zC)
      }
      return cC
    }

    function pC(CC, FC) {
      const zC = new Map;
      for (const wC of CC) {
        var IC;
        const CC = FC(wC);
        zC.set(CC, [...null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : [], wC])
      }
      return [...zC.values()]
    }
  },
  43374: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => WC,
      g: () => PC
    });
    var IC = zC(4897),
      wC = zC(1981),
      cC = zC(81),
      gC = zC(43381),
      yC = zC(4835),
      kC = zC(1694),
      GC = zC(2744),
      vC = zC(2715),
      pC = zC(1992),
      nC = zC(1598),
      MC = zC(43387),
      NC = zC(1420),
      iC = zC.n(NC),
      tC = zC(1812),
      JC = zC(29),
      fC = zC(1918),
      UC = zC(1654),
      SC = zC(1449);
    const PC = "SleepingOverlay";

    function WC() {
      const {
        t: CC
      } = (0, nC.D)(), {
        hideAds: FC
      } = (0, JC.q)(["hideAds"]), [zC, NC] = (0, cC.useState)(!1), [WC, aC] = (0, cC.useState)(null), [HC, RC] = (0, cC.useState)(1), [OC, bC] = (0, cC.useState)(!1), [xC, ZC] = (0, cC.useState)(!1), EC = xC || FC, QC = (0, cC.useRef)(0), DC = (0, cC.useRef)(!1), uC = (0, cC.useRef)(!1), qC = (0, cC.useRef)(), dC = (0, cC.useRef)(null);

      function hC() {
        for (const CC of GC.gameBridge.lookup("blocksStandingOn", null)) {
          if (MC.c.leafBeds.includes(CC)) return console.log(`Found leaf bed: ${CC}`), 1;
          if (MC.c.woolBeds.includes(CC)) return console.log(`Found woold bed: ${CC}`), 2;
          if (MC.c.strongBeds.includes(CC)) return console.log(`Found strong bed ${CC}`), 3
        }
        return 1
      }

      function TC() {
        const CC = xC ? "Rested Speed" : null;
        GC.gameBridge.send("wakeUp", EC ? null !== WC && void 0 !== WC ? WC : CC : null), dC.current = null, NC(!1), aC(null), RC(1), bC(!1), ZC(!1)
      }

      function BC() {
        return !OC && (TC(), !0)
      }
      return (0, wC.d)("PlayerPhysicsTypeUpdate", (CC => {
        CC !== dC.current && (dC.current = CC, CC === gC.k.SLEEPING ? (uC.current || (QC.current = GC.gameBridge.lookup("cameraZoom", null), uC.current = !0), DC.current = !0, GC.gameBridge.send("setCameraZoom", 3), NC(!0), RC(hC())) : (uC.current = !1, NC(!1), aC(null), RC(1)))
      })), (0, cC.useEffect)((() => () => {
        (0, kC.t)(PC)
      }), []), (0, cC.useEffect)((() => {
        zC ? (0, kC.v)(PC) : ((0, kC.t)(PC), DC.current && (GC.gameBridge.send("setCameraZoom", QC.current), DC.current = !1))
      }), [zC]), (0, UC.j)("overlay", qC, BC, zC), (0, SC.jsx)(IC.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: zC,
        timeout: 300,
        nodeRef: qC,
        unmountOnExit: !0,
        children: (0, SC.jsx)("div", {
          ref: qC,
          "data-click-sound": "off",
          onClick: CC => {
            BC() && CC.stopPropagation()
          },
          children: (0, SC.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [FC && (0, SC.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: CC("classicGame:chooseARestedPerk")
            }), (0, SC.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: yC.h.map((zC => (0, SC.jsxs)(VC, {
                restedEffect: zC,
                Og: WC,
                setChosenRestedEffect: aC,
                canClear: FC,
                children: [(0, SC.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, SC.jsx)(vC.d, {
                    text: [{
                      icon: zC
                    }]
                  }), yC.d[zC].shortName]
                }), (0, SC.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: CC(yC.d[zC].description, {
                    time: yC.d[zC].effectLevelDurations[HC] / 6e4
                  })
                })]
              }, zC)))
            }), (0, SC.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, SC.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, SC.jsxs)(pC.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: CC => {
                  EC ? TC() : (bC(!0), (0, tC.hb)((() => {
                    bC(!1), ZC(!0)
                  }), !0)), CC.stopPropagation()
                },
                loading: OC,
                children: [!EC && (0, SC.jsxs)(SC.Fragment, {
                  children: [(0, SC.jsx)(fC.d, {
                    name: "film"
                  }), " ", CC("classicGame:watchAdToGetRestedPerk")]
                }), EC && CC("classicGame:wakeUp")]
              }), (0, SC.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, SC.jsx)("div", {
                  className: iC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HC
                  }),
                  children: (0, SC.jsx)(vC.d, {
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
    const VC = (0, cC.memo)((function(CC) {
      let {
        children: FC,
        restedEffect: zC,
        Og: IC,
        setChosenRestedEffect: wC,
        canClear: cC
      } = CC;
      return zC === IC ? (0, SC.jsx)(pC.q, {
        onClick: CC => {
          cC && wC(null), CC.stopPropagation()
        },
        children: FC
      }) : (0, SC.jsx)(pC.k, {
        onClick: CC => {
          wC(zC), CC.stopPropagation()
        },
        children: FC
      })
    }))
  },
  43088: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      f: () => NC,
      i: () => UC,
      k: () => JC,
      o: () => fC,
      r: () => tC,
      s: () => MC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(43086),
      yC = zC(37),
      kC = zC(5074),
      GC = zC(1648),
      vC = zC(7226),
      pC = zC(43093),
      nC = zC(1449);

    function MC(CC, FC) {
      const zC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => (gC.l.set(CC, zC.current, FC), () => {
        gC.l.set(CC, null)
      })), [CC, FC]), zC
    }
    const NC = {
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
      iC = (0, IC.forwardRef)((function(CC, FC) {
        let {
          slot: zC,
          canvasZone: wC = !1,
          lit: gC = !1,
          label: kC,
          className: GC,
          children: pC,
          ...MC
        } = CC;
        return (0, IC.useEffect)((() => (yC.k.sp(vC.c), vC.u)), []), (0, nC.jsx)("div", {
          ref: FC,
          className: cC()("TouchKeyHit", `TouchSlot${zC}`, GC, {
            CanvasZone: wC
          }),
          ...MC,
          children: (0, nC.jsxs)("div", {
            className: cC()("TouchKey", {
              Lit: gC,
              Labelled: void 0 !== kC
            }),
            children: [pC, void 0 !== kC && (0, nC.jsx)("span", {
              className: "TouchKeyLabel",
              children: kC
            })]
          })
        })
      }));

    function tC(CC, FC) {
      (0, IC.useEffect)((() => () => {
        FC.current && (FC.current = !1, (0, kC.u)(CC, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function JC(CC) {
      const FC = FC => zC => {
        (0, GC.k)(zC.currentTarget, FC), CC(FC, zC.nativeEvent)
      };
      return {
        onPointerDown: FC(!0),
        onPointerUp: FC(!1),
        onPointerCancel: FC(!1)
      }
    }

    function fC(CC, FC) {
      const zC = (0, IC.useRef)(!1);
      tC(CC, zC);
      const wC = (0, IC.useRef)(null),
        cC = (FC, IC) => {
          FC && zC.current && (0, kC.u)(CC, !1, IC), zC.current = FC, (0, kC.u)(CC, FC, IC)
        },
        gC = () => {
          zC.current && (wC.current && (0, GC.k)(wC.current, !1), cC(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, IC.useEffect)((() => {
        FC || gC()
      }), [FC]);
      const yC = (0, pC.c)(gC, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: wC,
        handlers: {
          ...yC,
          ...JC(cC)
        }
      }
    }

    function UC(CC, FC) {
      return CC.filter((CC => null !== CC)).slice(0, FC.length).map(((CC, zC) => {
        const wC = FC[zC];
        return (0, nC.jsx)(IC.Fragment, {
          children: CC.render(wC)
        }, `${CC.id}:${wC}`)
      }))
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  39831: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(3053),
      yC = zC(1992),
      kC = zC(39810),
      GC = zC(1449);

    function vC(CC) {
      let {
        items: FC,
        link: zC,
        onClick: IC,
        selectedItemId: vC,
        padStartsOnTab: pC = !0,
        ariaLabel: nC,
        tall: MC = !1
      } = CC;
      return (0, GC.jsxs)("div", {
        className: wC()("MenuSideBarBody", {
          MenuSideBarBodyTall: MC
        }),
        "data-pad-tabs": "2",
        children: [(0, GC.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": nC,
          children: FC.map((CC => (0, GC.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": CC.id,
            "data-pad-selected": vC === CC.id ? "true" : void 0,
            "data-pad-default-focus": pC && vC === CC.id || void 0,
            "aria-pressed": vC === CC.id,
            className: wC()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: vC === CC.id
            }),
            onMouseDown: yC.jb,
            onClick: () => {
              IC(CC.id)
            },
            children: [void 0 !== CC.icon && (0, GC.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, GC.jsx)(kC.d, {
                icon: CC.icon
              })
            }), (0, GC.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: CC.title
            }), CC.redDot && (0, GC.jsx)(gC.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, CC.id)))
        }), zC && (0, GC.jsxs)("div", {
          ...(0, yC.mb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: zC.onClick,
          children: [(0, GC.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, GC.jsx)(cC.d, {
              name: zC.faIcon
            })
          }), (0, GC.jsx)("div", {
            children: zC.title
          }), (0, GC.jsx)(cC.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  8818: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1449);

    function yC(CC) {
      let {
        columns: FC,
        rows: zC,
        getRowKey: wC,
        renderRow: yC,
        className: kC,
        style: GC
      } = CC;
      return (0, gC.jsxs)("table", {
        className: cC()("Table", kC),
        style: GC,
        children: [(0, gC.jsx)("thead", {
          children: (0, gC.jsx)("tr", {
            children: FC.map((CC => (0, gC.jsx)("th", {
              children: CC.header
            }, CC.key)))
          })
        }), (0, gC.jsx)("tbody", {
          children: zC.map(((CC, FC) => (0, gC.jsx)(IC.Fragment, {
            children: yC(CC, FC)
          }, wC(CC))))
        })]
      })
    }
  },
  43034: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      g: () => kC,
      h: () => vC
    });
    var IC = zC(81);
    const wC = new Set,
      cC = new Set;

    function gC() {
      for (const CC of cC) CC()
    }

    function yC() {
      const CC = {
        element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
      };
      return wC.add(CC), gC(), () => {
        wC.delete(CC) && gC()
      }
    }

    function kC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, IC.useEffect)((() => CC ? yC(FC) : void 0), [CC, FC]), (0, IC.useEffect)((() => {
        CC && gC()
      }), [CC, zC])
    }

    function GC() {
      const CC = [];
      for (const {
          element: zC
        }
        of wC) {
        var FC;
        if (null === zC) return {
          anywhere: !0,
          boxes: []
        };
        const IC = null === (FC = zC.current) || void 0 === FC ? void 0 : FC.getBoundingClientRect();
        IC && IC.width > 0 && CC.push(IC)
      }
      return {
        anywhere: !1,
        boxes: CC
      }
    }

    function vC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }
  },
  43159: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81),
      wC = zC(13803),
      cC = zC(2808);

    function gC(CC) {
      (0, cC.e)("shotDamageToShow", CC);
      const FC = (0, IC.useRef)(CC);
      (0, IC.useLayoutEffect)((() => {
        FC.current = CC
      })), (0, IC.useEffect)((() => (0, wC.k)((() => {
        FC.current()
      }))), [])
    }
  },
  40111: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(162),
      wC = zC(2808),
      cC = zC(5096),
      gC = zC(3494);

    function yC() {
      const {
        requestedGameNameWithVariation: CC,
        gameNameWithVariation: FC,
        lobbyName: zC
      } = (0, wC.k)("connectedGame"), yC = (0, gC.c)(CC, zC, !1), kC = (0, cC.l)("customVariationTitle") || (0, IC.r)(FC || CC || "");
      return null !== yC && kC ? `${yC} ${kC}` : yC
    }
  },
  43093: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81);
    const wC = new Set;

    function cC(CC) {
      const FC = new Set(Array.from(CC.touches, (CC => CC.identifier)));
      for (const zC of wC) {
        for (const CC of zC.ids) FC.has(CC) || zC.ids.delete(CC);
        if (0 === zC.ids.size) {
          wC.delete(zC);
          zC.pressesOnPointerDown && "touchstart" === CC.type && Array.from(CC.changedTouches).some((CC => CC.target instanceof Node && zC.element.contains(CC.target))) || zC.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const yC of ["touchstart", "touchmove"]) window.addEventListener(yC, cC, {
        capture: !0,
        passive: !0
      });

    function gC(CC) {
      let {
        pressesOnPointerDown: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = (0, IC.useRef)(CC);
      zC.current = CC;
      const cC = (0, IC.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: FC,
        release: () => {
          zC.current()
        }
      });
      (0, IC.useEffect)((() => {
        const CC = cC.current;
        return () => {
          wC.delete(CC), CC.ids.clear()
        }
      }), []);
      const gC = CC => {
        const FC = cC.current;
        for (const zC of Array.from(CC.changedTouches)) FC.ids.delete(zC.identifier);
        0 === FC.ids.size && wC.delete(FC)
      };
      return {
        onTouchStart: CC => {
          const FC = cC.current;
          FC.element = CC.currentTarget;
          for (const zC of Array.from(CC.changedTouches)) zC.target instanceof Node && CC.currentTarget.contains(zC.target) && FC.ids.add(zC.identifier);
          FC.ids.size > 0 && wC.add(FC)
        },
        onTouchEnd: gC,
        onTouchCancel: gC
      }
    }
  },
  40222: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81),
      wC = zC(29),
      cC = zC(1981);

    function gC(CC) {
      const [FC, zC] = (0, IC.useState)((() => wC.b.get("clientEscMenuOptions")[CC]));
      return (0, cC.d)("appManagerUpdated|clientEscMenuOptions", (FC => {
        zC(FC[CC])
      })), FC
    }
  },
  11299: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    var IC = zC(81),
      wC = zC(53);

    function cC(CC, FC) {
      var zC;
      const [cC, gC] = (0, IC.useState)(null !== (zC = wC.k.getItem(CC)) && void 0 !== zC ? zC : FC);
      return [cC, FC => {
        wC.k.setItem(CC, FC), gC(FC)
      }]
    }
  },
  40113: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(81),
      wC = zC(1021);
    const cC = 2e3,
      gC = 1e3;

    function yC(CC) {
      let {
        idleOnly: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [zC, yC] = (0, IC.useState)(CC);
      return CC && !zC && yC(!0), (0, IC.useEffect)((() => {
        if (zC) return;
        if (FC) return (0, wC.d)() ? (0, wC.g)((() => {
          yC(!0)
        })) : void 0;
        let CC = !0;
        const IC = () => {
            CC && (CC = !1, yC(!0))
          },
          kC = "function" === typeof window.requestIdleCallback,
          GC = kC ? window.requestIdleCallback(IC, {
            timeout: cC
          }) : void 0,
          vC = setTimeout(IC, kC ? cC : gC);
        return () => {
          CC = !1, clearTimeout(vC), void 0 !== GC && window.cancelIdleCallback(GC)
        }
      }), [zC, FC]), zC
    }
  },
  40235: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (!FC) return;
        const zC = document.documentElement.classList;
        return zC.add(CC), () => {
          zC.remove(CC)
        }
      }), [CC, FC])
    }
  },
  43119: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => wC,
      h: () => cC
    });
    var IC = zC(81);

    function wC(CC) {
      return yC(CC, kC)
    }

    function cC(CC) {
      return yC(CC, GC)
    }

    function gC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function yC(CC, FC) {
      const [, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (0 === CC) return;
        const IC = window.setInterval((() => {
          const IC = FC(CC);
          zC((FC => (null === FC || void 0 === FC ? void 0 : FC.endsAt) === CC && FC.value === IC ? FC : {
            endsAt: CC,
            value: IC
          }))
        }), 250);
        return () => {
          window.clearInterval(IC)
        }
      }), [CC, FC]), FC(CC)
    }

    function kC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function GC(CC) {
      return Math.max(0, Math.ceil(kC(CC)))
    }
  },
  39817: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      let {
        attached: FC = !0,
        onWheel: zC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        if (!FC) return;
        const zC = CC.current;

        function IC(CC) {
          var FC;
          null === (FC = wC.current) || void 0 === FC || FC.call(wC), Math.abs(CC.deltaY) <= Math.abs(CC.deltaX) || zC.scrollWidth <= zC.clientWidth || (CC.preventDefault(), zC.scrollLeft += CC.deltaY)
        }
        return zC.addEventListener("wheel", IC, {
          passive: !1
        }), () => {
          zC.removeEventListener("wheel", IC)
        }
      }), [CC, FC])
    }
  },
  43198: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2346),
      yC = zC(1992),
      kC = zC(2009),
      GC = zC(1918),
      vC = zC(1449);

    function pC(CC) {
      let {
        label: FC,
        icon: zC,
        placeholder: wC,
        onSubmit: pC
      } = CC;
      const nC = (0, IC.useRef)(null),
        [MC, NC] = (0, IC.useState)(""),
        [iC, tC] = (0, IC.useState)("Enter"),
        [JC, fC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        if ("Success" !== iC && "Error" !== iC) return;
        const CC = setTimeout((() => {
          "Success" === iC && nC.current && (nC.current.value = "", NC("")), tC("Enter")
        }), "Success" === iC ? 1e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [iC]);
      const UC = () => {
        const CC = MC.trim();
        "" !== CC && "Enter" === iC && (tC("Loading"), pC(CC).then((CC => {
          nC.current && ("error" in CC ? null === CC.error ? tC("Enter") : (fC(CC.error), tC("Error")) : tC("Success"))
        })))
      };
      return (0, vC.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: CC => {
          CC.target === nC.current && "Escape" !== CC.key && CC.stopPropagation()
        },
        children: [(0, vC.jsxs)("div", {
          className: cC()("AddFriendBodyOverlay", `AddFriendBodyOverlay${iC}`),
          children: ["Loading" === iC && (0, vC.jsx)(kC.b, {}), "Success" === iC && (0, vC.jsx)(GC.d, {
            name: "check"
          }), "Error" === iC && JC]
        }), (0, vC.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, vC.jsx)(gC.e, {
            className: "PlayerSearchInput",
            domRef: nC,
            maxLength: 32,
            placeholderText: wC,
            ariaLabel: wC,
            stopPropagation: !1,
            onValueChange: CC => {
              NC(CC)
            },
            onEnter: UC
          }), (0, vC.jsxs)(yC.h, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== iC || "" === MC.trim(),
            onClick: UC,
            children: [(0, vC.jsx)(GC.d, {
              name: zC
            }), " ", FC]
          })]
        })]
      })
    }
  },
  43179: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(1449);
    const GC = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      vC = ["unlisted", "public", "whitelist", "private"];

    function pC(CC) {
      let {
        visibility: FC,
        onPick: zC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)(), pC = (0, IC.useRef)([]), nC = (CC, FC) => {
        const zC = "ArrowRight" === CC.key || "ArrowDown" === CC.key ? 1 : "ArrowLeft" === CC.key || "ArrowUp" === CC.key ? -1 : 0;
        var IC;
        0 !== zC && (CC.preventDefault(), null === (IC = pC.current[(FC + zC + vC.length) % vC.length]) || void 0 === IC || IC.focus())
      };
      return (0, kC.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": wC("worldSocial:whoCanJoin"),
        children: vC.map(((CC, IC) => {
          const gC = CC === FC;
          return (0, kC.jsxs)("button", {
            ref: CC => {
              pC.current[IC] = CC
            },
            type: "button",
            className: cC()("WorldSocialTile", {
              WorldSocialTileSelected: gC
            }),
            "aria-pressed": gC,
            tabIndex: gC ? 0 : -1,
            onKeyDown: CC => {
              nC(CC, IC)
            },
            onClick: () => {
              zC(CC)
            },
            children: [(0, kC.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, kC.jsx)(yC.d, {
                name: GC[CC]
              })
            }), (0, kC.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, kC.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: wC(`worldSocial:${CC}`)
              }), (0, kC.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: wC(`worldSocial:${CC}Description`)
              })]
            })]
          }, CC)
        }))
      })
    }
  },
  43192: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(1598),
      wC = zC(4046),
      cC = zC(7639),
      gC = zC(1449);

    function yC(CC) {
      let {
        tn: FC,
        children: zC,
        ...yC
      } = CC;
      const {
        t: kC
      } = (0, IC.D)();
      return (0, gC.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          FC.onChange(!FC.on)
        },
        children: (0, gC.jsx)(wC.f, {
          ...yC,
          opensProfileCard: !1,
          children: (0, gC.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: CC => {
              CC.stopPropagation()
            },
            children: [zC, (0, gC.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, gC.jsx)(cC.c, {
                checked: FC.on,
                disabled: !1,
                ariaLabel: kC("worldSocial:letJoin", {
                  playerName: yC.playerSocialPreview.name
                }),
                onChange: CC => {
                  FC.onChange(CC.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43174: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(1598),
      wC = zC(5141),
      cC = zC(7535),
      gC = zC(39877),
      yC = zC(39885),
      kC = zC(1992),
      GC = zC(1918),
      vC = zC(1449);

    function pC(CC) {
      let {
        worldCode: FC,
        message: zC,
        discordInvite: pC,
        pending: nC
      } = CC;
      const {
        t: MC
      } = (0, IC.D)(), NC = (0, wC.f)(), iC = (0, gC.g)(NC && null === zC);
      return null !== zC ? (0, vC.jsxs)("div", {
        className: "InviteLinkRow WorldLinkRowMessage",
        children: [(0, vC.jsx)(GC.d, {
          name: "lock"
        }), (0, vC.jsx)("span", {
          children: zC
        })]
      }) : (0, vC.jsx)(yC.b, {
        kind: NC ? "link" : "code",
        text: NC ? iC : FC,
        label: MC(NC ? "worldSocial:worldLink" : "worldSocial:worldCode"),
        clickId: "world_social.copy_link",
        pending: nC,
        extraButton: pC && (0, vC.jsxs)(kC.h, {
          className: "InviteLinkRowCopy",
          disabled: nC,
          onClick: cC.openDiscordInvite,
          children: [(0, vC.jsx)(GC.d, {
            name: "user-plus"
          }), " ", MC("general:invite")]
        })
      })
    }
  },
  43187: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      h: () => nC,
      l: () => pC
    });
    var IC = zC(450),
      wC = zC(1598),
      cC = zC(2239),
      gC = zC(4046),
      yC = zC(3487),
      kC = zC(1992),
      GC = zC(43192),
      vC = zC(1449);

    function pC(CC, FC) {
      var zC;
      return {
        isError: !1,
        name: CC,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== FC && void 0 !== FC ? FC : {},
        nameColour: null !== (zC = null === FC || void 0 === FC ? void 0 : FC.nameColour) && void 0 !== zC ? zC : IC.c,
        location: {
          status: "offline"
        }
      }
    }

    function nC(CC) {
      let {
        player: FC,
        isFriend: zC = !1,
        status: IC,
        showLocation: kC = void 0 === IC,
        tn: pC,
        onSendFriendRequest: nC,
        actions: MC,
        zIndex: NC
      } = CC;
      const {
        t: iC
      } = (0, wC.D)();
      let tC = IC;
      null !== pC && void 0 !== pC && pC.on && (tC = (0, vC.jsxs)(vC.Fragment, {
        children: [null !== IC && void 0 !== IC ? IC : (0, vC.jsx)(yC.c, {
          socialPreview: FC
        }), (0, vC.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", iC("worldSocial:canJoin")]
        })]
      }));
      const JC = {
        playerSocialPreview: FC,
        isFriend: zC,
        hideFriendBadge: !0,
        onFriendRemoved: zC ? CC => {
          cC.b.removeFriendFromState(CC)
        } : void 0,
        status: tC,
        showLocation: kC,
        onSendFriendRequest: nC,
        zIndex: NC
      };
      return pC ? (0, vC.jsx)(GC.d, {
        ...JC,
        tn: pC,
        children: MC
      }) : (0, vC.jsx)(gC.f, {
        ...JC,
        opensProfileCard: !1,
        children: MC || void 0
      })
    }

    function MC(CC) {
      let {
        row: FC,
        tn: zC,
        canInvite: IC,
        pending: cC,
        invited: gC,
        onInvite: yC,
        zIndex: GC
      } = CC;
      const {
        t: pC
      } = (0, wC.D)(), MC = "online" === FC.place ? kC.h : kC.k;
      return (0, vC.jsx)(nC, {
        player: FC.friend,
        isFriend: !0,
        status: "here" === FC.place ? pC("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        tn: zC,
        zIndex: GC,
        actions: IC && (0, vC.jsx)(MC, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: cC || gC,
          onClick: yC,
          ariaLabel: `${pC("worldSocial:invite")} ${FC.friend.name}`,
          children: pC(gC ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43166: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => kC,
      f: () => tC
    });
    var IC = zC(81),
      wC = zC(3307),
      cC = zC(2778),
      gC = zC(1479),
      yC = zC(2251);

    function kC(CC) {
      const FC = {
        lobbyName: CC,
        answer: null,
        response: wC.b.getSocialSettings(CC)
      };
      return FC.response.then((CC => {
        FC.answer = CC
      })), FC
    }
    const GC = new Map;

    function vC(CC) {
      GC.set(CC.lobbyName, CC)
    }

    function pC(CC) {
      var FC;
      const zC = null !== (FC = GC.get(CC)) && void 0 !== FC ? FC : null;
      return null !== zC && void 0 !== zC && zC.answer && "error" in zC.answer ? null : zC
    }
    const nC = new Map;

    function MC() {
      var CC, FC;
      return null !== (CC = null === (FC = gC.userContextManager.peekCurrentUserContextOwner()) || void 0 === FC ? void 0 : FC.whamm) && void 0 !== CC ? CC : null
    }

    function NC(CC) {
      var FC;
      if (!CC) return null;
      const zC = "owner" === CC.you.role || "coOwner" === CC.you.role;
      return {
        visibility: CC.visibility,
        canManage: zC,
        whitelist: zC ? [...null !== (FC = CC.whitelist) && void 0 !== FC ? FC : []] : []
      }
    }

    function iC(CC, FC) {
      if (null !== FC && void 0 !== FC && FC.answer && "settings" in FC.answer) return {
        settings: FC.answer.settings,
        cached: !1
      };
      const zC = NC(cC.d.get("lobbyManage"));
      if (zC) return {
        settings: zC,
        cached: !1
      };
      const IC = nC.get(CC),
        wC = MC(),
        gC = IC && null !== wC && IC.account === wC && !IC.settings.canManage ? IC.settings : null;
      return {
        settings: gC,
        cached: null !== gC
      }
    }

    function tC(CC) {
      const [FC] = (0, IC.useState)((() => pC(CC))), [zC] = (0, IC.useState)((() => iC(CC, FC))), [cC, gC] = (0, IC.useState)(zC.settings), [kC, vC] = (0, IC.useState)(null === zC.settings || zC.cached), [NC, tC] = (0, IC.useState)(!0), JC = (0, IC.useRef)(cC);
      JC.current = cC;
      const fC = (0, IC.useRef)(zC.cached),
        UC = (0, IC.useRef)(0),
        SC = (0, IC.useRef)(0),
        PC = (0, IC.useRef)(!1),
        WC = (0, IC.useRef)(!0),
        VC = (0, IC.useCallback)(((FC, zC) => {
          fC.current = !1, null !== zC && zC === MC() && nC.set(CC, {
            account: zC,
            settings: FC
          })
        }), [CC]),
        aC = (0, IC.useCallback)((async FC => {
          const zC = ++UC.current,
            IC = MC(),
            cC = await (null !== FC && void 0 !== FC ? FC : wC.b.getSocialSettings(CC));
          WC.current && zC === UC.current && (tC(!1), vC(!1), "error" in cC ? fC.current && (fC.current = !1, nC.delete(CC), JC.current = null, gC(null)) : (VC(cC.settings, IC), gC(cC.settings)))
        }), [CC, VC]),
        HC = (0, IC.useCallback)((() => {
          tC(!0), aC()
        }), [aC]),
        RC = (0, IC.useCallback)((() => {
          SC.current > 0 ? PC.current = !0 : aC()
        }), [aC]);
      (0, IC.useEffect)((() => (WC.current = !0, GC.delete(CC), tC(!0), aC(null === FC || void 0 === FC ? void 0 : FC.response), () => {
        WC.current = !1
      })), [aC, CC, FC]);
      const OC = CC => {
        UC.current++, fC.current = !1, tC(!1), vC(!1), JC.current = CC, gC(CC)
      };
      return {
        settings: cC,
        unconfirmed: kC,
        loading: NC,
        retry: HC,
        refresh: RC,
        change: async function(FC, zC) {
          let {
            quiet: IC = !1,
            onAnswer: cC
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const gC = JC.current;
          if (null === gC) return !1;
          const kC = MC();
          OC(zC(gC)), SC.current > 0 && (PC.current = !0), SC.current++;
          const GC = await wC.b.setSocialSettings(CC, FC);
          SC.current--;
          const vC = !("error" in GC);
          if (!WC.current) return vC;
          if (null === cC || void 0 === cC || cC(GC), IC);
          else if ("error" in GC) yC.f.showMessage({
            translationKey: GC.error
          });
          else
            for (const CC of GC.notFound) yC.f.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: CC
              }
            });
          if (SC.current > 0) return vC;
          const pC = PC.current;
          return PC.current = !1, !pC && "settings" in GC ? (VC(GC.settings, kC), OC(GC.settings)) : (pC || OC(gC), aC()), vC
        }
      }
    }
  },
  43171: (CC, FC, zC) => {
    function IC(CC, FC) {
      const zC = FC.toLowerCase();
      for (const IC of CC)
        if (IC.toLowerCase() === zC) return !0;
      return !1
    }

    function wC(CC, FC, zC) {
      const wC = [],
        cC = [],
        gC = [];
      for (const yC of CC) !yC.isError && yC.name && ("inGame" === yC.location.status && yC.location.inLobbyName === FC || IC(zC, yC.name) ? cC.push({
        friend: yC,
        place: "here"
      }) : "offline" === yC.location.status ? gC.push({
        friend: yC,
        place: "offline"
      }) : wC.push({
        friend: yC,
        place: "online"
      }));
      return [...wC, ...cC, ...gC]
    }

    function cC(CC, FC, zC) {
      const wC = [],
        cC = CC.flatMap((CC => "here" === CC.place ? [CC.friend.name] : []));
      for (const gC of [...cC, ...FC]) IC(wC, gC) || IC(zC, gC) || wC.push(gC);
      return wC
    }

    function gC(CC, FC) {
      return null === CC || void 0 === CC || !CC.canManage || IC(CC.whitelist, FC) ? "none" : "whitelist" === CC.visibility ? "required" : "quiet"
    }

    function yC(CC) {
      if (null === CC) return !0;
      const {
        visibility: FC
      } = CC;
      return "public" === FC || "unlisted" === FC || "whitelist" === FC && CC.canManage
    }

    function kC(CC, FC, zC) {
      if (zC) {
        const zC = FC.filter((FC => !IC(CC.whitelist, FC)));
        return {
          ...CC,
          whitelist: [...CC.whitelist, ...zC]
        }
      }
      return {
        ...CC,
        whitelist: CC.whitelist.filter((CC => !IC(FC, CC)))
      }
    }

    function GC(CC, FC) {
      const zC = [];
      for (let IC = 0; IC < CC.length; IC += FC) zC.push(CC.slice(IC, IC + FC));
      return zC
    }
    zC.d(FC, {
      c: () => yC,
      d: () => cC,
      g: () => wC,
      j: () => IC,
      k: () => GC,
      m: () => gC,
      p: () => kC
    })
  },
  40083: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => pC
    });
    var IC = zC(13851),
      wC = zC(37),
      cC = zC(1981),
      gC = zC(40065),
      yC = zC(40074);
    const kC = "bedwarsShopKey";
    let GC = null;

    function vC(CC, FC) {
      const zC = (0, yC.C)(CC, (CC => (0, gC.d)(FC, CC, (0, IC.e)(CC, null))));
      JSON.stringify(zC) !== JSON.stringify(GC) && (GC = zC, wC.k.sp(kC, zC, !0))
    }

    function pC() {
      return (0, cC.g)(kC, GC)
    }
  },
  40074: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => JC,
      C: () => EC,
      D: () => aC,
      G: () => VC,
      K: () => PC,
      O: () => UC,
      b: () => tC,
      e: () => kC,
      h: () => nC,
      j: () => HC,
      m: () => MC,
      n: () => WC,
      p: () => pC,
      t: () => GC,
      w: () => vC,
      y: () => bC
    });
    var IC = zC(40079),
      wC = zC(40065),
      cC = zC(1470);
    const gC = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      yC = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function kC(CC, FC) {
      return (0, cC.t)(CC, FC) ? "upright" : (0, cC.k)(CC, FC) ? "phone" : "wide"
    }

    function GC(CC) {
      return null === CC || "recycle" === CC
    }

    function vC(CC) {
      return "done" === CC || "lost" === CC
    }

    function pC(CC) {
      return Object.keys(CC).some((FC => !!CC[FC].bedwars))
    }

    function nC(CC) {
      const FC = [],
        zC = [];
      for (const IC of (0, wC.j)(CC)) {
        const wC = CC[IC].bedwars;
        wC ? FC.push({
          categoryKey: IC,
          tab: wC.tab
        }) : zC.push({
          categoryKey: IC,
          tab: null
        })
      }
      return [...FC, ...zC]
    }

    function MC(CC) {
      return nC(CC).map((CC => {
        let {
          categoryKey: FC
        } = CC;
        return FC
      }))
    }

    function NC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === (IC = nC(CC).find((CC => {
        let {
          tab: zC
        } = CC;
        return FC(zC)
      }))) || void 0 === IC ? void 0 : IC.categoryKey) && void 0 !== zC ? zC : null
    }

    function iC(CC) {
      for (const zC in CC) {
        var FC;
        const IC = null === (FC = CC[zC].bedwars) || void 0 === FC ? void 0 : FC.grid;
        if (IC) return IC
      }
      return null
    }

    function tC(CC, FC) {
      const zC = iC(CC);
      return zC ? "upright" === FC ? {
        ...yC,
        columns: zC.uprightColumns,
        fullTiles: !0
      } : "phone" === FC ? {
        columns: zC.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...gC,
        columns: zC.columns
      } : "upright" === FC ? yC : gC
    }

    function JC(CC, FC) {
      return iC(CC) ? FC.maxRows : Math.min(FC.maxRows, RC(CC, FC))
    }

    function fC(CC, FC, zC) {
      const IC = new Map;
      for (const {
          categoryKey: wC,
          tab: cC
        }
        of nC(CC)) {
        if (GC(cC)) continue;
        const gC = CC[wC].items,
          yC = Math.max(1, SC(gC, FC.columns, PC(CC, wC, zC))),
          kC = WC(gC) ? yC : 0;
        IC.set(`${yC}:${kC}`, {
          rows: yC,
          chipRows: kC
        })
      }
      return [...IC.values()]
    }

    function UC(CC, FC, zC) {
      return `max(${[{rows:JC(CC,FC),chipRows:0},...fC(CC,FC,zC)].map((CC=>{let{rows:FC,chipRows:zC}=CC;return`
      $ {
        FC
      }*
      var (--bwTileH) + $ {
        zC
      }*
      var (--bwChipH) + $ {
        FC - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function SC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const IC = null !== zC && void 0 !== zC ? zC : Math.ceil(aC(CC).length / FC);
      return HC(CC).length > 0 ? IC + 1 : IC
    }

    function PC(CC, FC, zC) {
      var IC;
      const wC = iC(CC);
      return "upright" === zC && wC && null !== (IC = CC[FC].bedwars) && void 0 !== IC && IC.transposeUpright ? wC.columns : null
    }

    function WC(CC) {
      return Object.values(CC).some((CC => {
        var FC;
        return void 0 !== (null === (FC = CC.bedwars) || void 0 === FC ? void 0 : FC.chipIn)
      }))
    }

    function VC(CC, FC) {
      const zC = CC.bedwars;
      return null !== zC && void 0 !== zC && zC.lost ? "lost" : !1 === CC.canBuy || null !== zC && void 0 !== zC && zC.tiers && zC.tiers.owned >= zC.tiers.total ? "done" : FC ? "buy" : "short"
    }

    function aC(CC) {
      return (0, wC.j)(CC).filter((FC => {
        var zC;
        return !(null !== (zC = CC[FC].bedwars) && void 0 !== zC && zC.board)
      }))
    }

    function HC(CC) {
      const FC = [];
      for (const wC of IC.i)
        for (const IC in CC) {
          var zC;
          (null === (zC = CC[IC].bedwars) || void 0 === zC ? void 0 : zC.board) === wC && FC.push({
            stat: wC,
            itemKey: IC
          })
        }
      return FC
    }

    function RC(CC, FC) {
      let {
        columns: zC
      } = FC, IC = 1;
      for (const {
          categoryKey: wC,
          tab: cC
        }
        of nC(CC)) GC(cC) || (IC = Math.max(IC, SC(CC[wC].items, zC)));
      return IC
    }
    const OC = ["quickBuy", "luckyBlocks"];

    function bC(CC) {
      return null !== CC && OC.includes(CC)
    }

    function xC(CC) {
      var FC;
      return null !== (FC = NC(CC, bC)) && void 0 !== FC ? FC : NC(CC, (CC => "upgrades" === CC))
    }

    function ZC(CC, FC) {
      const zC = NC(CC, bC);
      return null !== zC && Object.values(CC[zC].items).some(FC)
    }

    function EC(CC, FC) {
      return pC(CC) ? {
        opens: xC(CC),
        goldDot: ZC(CC, FC)
      } : null
    }
  },
  39972: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => PC
    });
    zC(39981);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(39967);

    function yC(CC, FC) {
      return Math.max(1, Math.round(CC * FC))
    }

    function kC(CC, FC) {
      const zC = FC * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        IC = GC(CC, FC),
        wC = pC(CC.lineThickness * zC, IC),
        cC = yC(CC.lineLength, zC),
        gC = Math.round(CC.gap * zC),
        kC = CC.outline > 0 ? yC(CC.outline, zC) : 0,
        NC = [];
      if (CC.lines && (NC.push({
          x: wC + gC,
          y: 0,
          w: cC,
          h: wC,
          arm: "right"
        }), NC.push({
          x: -gC - cC,
          y: 0,
          w: cC,
          h: wC,
          arm: "left"
        }), NC.push({
          x: 0,
          y: wC + gC,
          w: wC,
          h: cC,
          arm: "down"
        }), CC.tStyle || NC.push({
          x: 0,
          y: -gC - cC,
          w: wC,
          h: cC,
          arm: "up"
        }), 0 === gC && NC.push({
          x: 0,
          y: 0,
          w: wC,
          h: wC
        })), CC.dot) {
        const FC = pC(CC.dotSize * zC, IC),
          cC = CC.lines && 0 === gC && CC.dotSize > CC.lineThickness ? Math.max(FC, wC + 2) : FC,
          yC = (wC - cC) / 2;
        NC.push({
          x: yC,
          y: yC,
          w: cC,
          h: cC
        })
      }
      const iC = NC.map((CC => ({
        ...CC,
        x: CC.x - kC,
        y: CC.y - kC,
        w: CC.w + 2 * kC,
        h: CC.h + 2 * kC
      })));
      let tC = null,
        JC = null;
      if (CC.circle) {
        const FC = yC(CC.circleThickness, zC),
          cC = nC(vC(CC, zC), IC),
          gC = (wC - cC) / 2;
        tC = MC(gC, cC, FC), kC > 0 && (JC = MC(gC - kC, cC + 2 * kC, FC + 2 * kC))
      }
      return {
        cell: wC,
        fills: NC,
        outlines: kC > 0 ? iC : [],
        ring: tC,
        ringOutline: JC
      }
    }

    function GC(CC, FC) {
      return CC.lines ? yC(CC.lineThickness, FC) % 2 : CC.dot ? yC(CC.dotSize, FC) % 2 : vC(CC, FC) % 2
    }

    function vC(CC, FC) {
      return Math.round(CC.circleRadius * FC * 2 + yC(CC.circleThickness, FC))
    }

    function pC(CC, FC) {
      return Math.max(2 - FC, 2 * Math.round((CC - FC) / 2) + FC)
    }

    function nC(CC, FC) {
      return CC + (CC % 2 === FC ? 0 : 1)
    }

    function MC(CC, FC, zC) {
      const IC = 2 * zC >= FC - 1;
      return {
        x: CC,
        y: CC,
        size: FC,
        border: Math.min(zC, Math.floor(FC / 2)),
        filled: IC
      }
    }

    function NC(CC, FC, zC) {
      const IC = Math.round((CC.left + CC.width / 2) * zC - FC / 2),
        wC = Math.round((CC.top + CC.height / 2) * zC - FC / 2);
      return {
        x: IC / zC - CC.left,
        y: wC / zC - CC.top
      }
    }
    var iC = zC(4870),
      tC = zC(1449);
    const JC = 1.4,
      fC = .999,
      UC = .001;

    function SC(CC) {
      return String(CC ? fC : UC)
    }

    function PC(CC) {
      return "classic" === CC.settings.style ? (0, tC.jsx)(aC, {
        ...CC
      }) : (0, tC.jsx)(DC, {
        ...CC
      })
    }
    const WC = .125;

    function VC(CC, FC) {
      const zC = {};
      if (CC.color !== gC.f.color && (zC.color = (0, gC.l)(CC.color)), CC.opacity !== gC.f.opacity && (zC.opacity = CC.opacity / 100), CC.outline !== gC.f.outline || CC.outlineColor !== gC.f.outlineColor) {
        const FC = CC.outline,
          IC = (0, gC.l)(CC.outlineColor);
        zC.textShadow = FC > 0 ? `-${FC}px 0 ${IC}, 0 ${FC}px ${IC}, ${FC}px 0 ${IC}, 0 -${FC}px ${IC}` : "none"
      }
      if (CC.size !== gC.f.size) {
        const IC = CC.size / 100;
        zC.fontSize = FC ? `calc(max(1.3rem, 18px) * ${IC})` : `calc(1.3rem * ${IC})`, zC.marginTop = `-${WC}em`, zC.transformOrigin = `50% calc(50% + ${WC}em)`
      }
      return zC
    }

    function aC(CC) {
      let {
        settings: FC,
        touch: zC,
        inPreview: IC,
        inEditor: gC,
        pressed: yC = !1,
        pressRef: kC
      } = CC;
      const GC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        pC = void 0 !== kC && FC.growOnClick;
      (0, cC.useLayoutEffect)((() => {
        if (kC && pC) return kC.current = CC => {
          GC.current && vC.current && (GC.current.style.opacity = SC(!CC), vC.current.style.opacity = SC(CC))
        }, () => {
          kC.current = null
        }
      }), [kC, pC]);
      const nC = CC => (0, tC.jsx)("div", {
        className: wC()("Crosshair", {
          Touch: zC,
          CrosshairInPreview: IC,
          CrosshairInEditor: gC || IC
        }),
        style: {
          transform: CC ? `scale(${JC})` : "scale(1)",
          ...VC(FC, zC)
        },
        children: "+"
      });
      return pC ? (0, tC.jsxs)(tC.Fragment, {
        children: [(0, tC.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: GC,
          style: {
            opacity: SC(!yC)
          },
          children: nC(!1)
        }), (0, tC.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: vC,
          style: {
            opacity: SC(yC)
          },
          children: nC(!0)
        })]
      }) : nC(yC && FC.growOnClick)
    }

    function HC(CC, FC) {
      return CC / FC + "px"
    }

    function RC(CC, FC, zC, IC) {
      return {
        ...xC(CC, FC, zC),
        width: HC(CC.w, zC),
        height: HC(CC.h, zC),
        background: IC
      }
    }

    function OC(CC, FC, zC) {
      return {
        left: HC(CC.x, FC),
        top: HC(CC.y, FC),
        width: HC(CC.size, FC),
        height: HC(CC.size, FC),
        borderWidth: HC(CC.border, FC),
        borderColor: zC,
        background: CC.filled ? zC : void 0
      }
    }
    const bC = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function xC(CC, FC, zC) {
      const [IC, wC] = CC.arm ? bC[CC.arm] : [0, 0], cC = Math.round(FC * zC);
      return {
        left: HC(CC.x + IC * cC, zC),
        top: HC(CC.y + wC * cC, zC)
      }
    }

    function ZC(CC) {
      return CC.arm ? {
        "data-arm": CC.arm,
        "data-x": CC.x,
        "data-y": CC.y
      } : {}
    }

    function EC(CC) {
      return {
        x: Number(CC.dataset.x),
        y: Number(CC.dataset.y),
        arm: CC.dataset.arm
      }
    }

    function QC(CC) {
      const [FC, zC] = (0, cC.useState)({
        box: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        dpr: 1
      });
      return (0, cC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const IC = () => {
          const CC = FC.getBoundingClientRect(),
            IC = window.devicePixelRatio || 1;
          zC((FC => FC.dpr === IC && FC.box.left === CC.left && FC.box.top === CC.top && FC.box.width === CC.width && FC.box.height === CC.height ? FC : {
            box: {
              left: CC.left,
              top: CC.top,
              width: CC.width,
              height: CC.height
            },
            dpr: IC
          }))
        };
        IC();
        const wC = new ResizeObserver(IC);
        wC.observe(FC);
        const cC = (0, iC.n)(IC);
        return window.addEventListener("scroll", IC, !0), () => {
          wC.disconnect(), cC(), window.removeEventListener("scroll", IC, !0)
        }
      }), [CC]), FC
    }

    function DC(CC) {
      let {
        settings: FC,
        inPreview: zC,
        inEditor: IC,
        pressed: yC = !1,
        spread: GC,
        spreadRef: vC
      } = CC;
      const pC = (0, cC.useRef)(null),
        {
          box: nC,
          dpr: MC
        } = QC(pC),
        iC = (0, cC.useRef)(MC);
      iC.current = MC;
      const fC = kC(FC, MC, yC && FC.growOnClick ? JC : 1),
        UC = NC(nC, fC.cell, MC),
        SC = (0, gC.l)(FC.color),
        PC = (0, gC.l)(FC.outlineColor),
        WC = (0, cC.useRef)(0);
      (0, cC.useLayoutEffect)((() => {
        if (vC) return vC.current = CC => {
          var FC;
          WC.current = CC, null === (FC = pC.current) || void 0 === FC || FC.querySelectorAll("[data-arm]").forEach((FC => {
            Object.assign(FC.style, xC(EC(FC), CC, iC.current))
          }))
        }, () => {
          vC.current = null
        }
      }), [vC]);
      const VC = null !== GC && void 0 !== GC ? GC : WC.current;
      return (0, tC.jsx)("div", {
        ref: pC,
        className: wC()("CrosshairShapes", {
          CrosshairInPreview: zC,
          CrosshairInEditor: IC || zC,
          CrosshairSpreads: void 0 !== vC
        }),
        children: (0, tC.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: UC.x,
            top: UC.y,
            opacity: FC.opacity / 100
          },
          children: (0, tC.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [fC.ringOutline && (0, tC.jsx)("div", {
              className: "CrosshairRing",
              style: OC(fC.ringOutline, MC, PC)
            }), fC.outlines.map(((CC, FC) => (0, tC.jsx)("div", {
              className: "CrosshairPart",
              ...ZC(CC),
              style: RC(CC, VC, MC, PC)
            }, `o${FC}`))), fC.ring && (0, tC.jsx)("div", {
              className: "CrosshairRing",
              style: OC(fC.ring, MC, SC)
            }), fC.fills.map(((CC, FC) => (0, tC.jsx)("div", {
              className: "CrosshairPart",
              ...ZC(CC),
              style: RC(CC, VC, MC, SC)
            }, `f${FC}`)))]
          })
        })
      })
    }
  },
  39986: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      c: () => JC,
      f: () => tC
    });
    var IC = zC(39967);
    const wC = "XH1-",
      cC = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      gC = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      yC = ["color", "outlineColor"],
      kC = 1 + 3 * yC.length + gC.length + 1,
      GC = Math.ceil(8 * kC / Math.log2(62)),
      vC = wC.length + GC;

    function pC(CC) {
      let FC = 90;
      for (const zC of CC) FC = 31 * FC + zC & 255;
      return FC
    }
    const nC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      MC = BigInt(nC.length);

    function NC(CC, FC) {
      let zC = 0n;
      for (const wC of CC) zC = zC << 8n | BigInt(wC);
      let IC = "";
      for (let wC = 0; wC < FC; wC++) IC = nC[Number(zC % MC)] + IC, zC /= MC;
      return IC
    }

    function iC(CC, FC) {
      let zC = 0n;
      for (const wC of CC) {
        const CC = nC.indexOf(wC);
        if (CC < 0) return null;
        zC = zC * MC + BigInt(CC)
      }
      if (zC >> BigInt(8 * FC) !== 0n) return null;
      const IC = [];
      for (let wC = 0; wC < FC; wC++) IC.unshift(Number(0xffn & zC)), zC >>= 8n;
      return IC
    }

    function tC(CC) {
      let FC = "shapes" === CC.style ? 1 : 0;
      cC.forEach(((zC, IC) => {
        CC[zC] && (FC |= 1 << IC + 1)
      }));
      const zC = [FC];
      for (const wC of yC) {
        const FC = (0, IC.j)(wC, CC[wC]);
        zC.push(FC >> 16 & 255, FC >> 8 & 255, 255 & FC)
      }
      for (const wC of gC) {
        const {
          min: FC,
          step: cC
        } = IC.e[wC];
        zC.push(Math.round(((0, IC.j)(wC, CC[wC]) - FC) / cC))
      }
      return zC.push(pC(zC)), wC + NC(zC, GC)
    }

    function JC(CC) {
      for (const FC of CC.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${GC}})`, "gi"))) {
        const CC = fC(iC(FC[1], kC));
        if (CC) return CC
      }
      return null
    }

    function fC(CC) {
      if (!CC || CC.length !== kC || pC(CC.slice(0, -1)) !== CC[CC.length - 1]) return null;
      const FC = CC[0],
        zC = {
          ...IC.f,
          style: 1 & FC ? "shapes" : "classic"
        };
      cC.forEach(((CC, IC) => {
        zC[CC] = 0 !== (FC & 1 << IC + 1)
      }));
      let wC = 1;
      for (const IC of yC) zC[IC] = CC[wC] << 16 | CC[wC + 1] << 8 | CC[wC + 2], wC += 3;
      for (const cC of gC) {
        const {
          min: FC,
          step: gC
        } = IC.e[cC];
        zC[cC] = (0, IC.j)(cC, FC + CC[wC] * gC), wC++
      }
      return zC
    }
  },
  39967: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      f: () => wC,
      j: () => cC,
      l: () => GC,
      n: () => kC,
      r: () => vC,
      v: () => yC,
      x: () => gC
    });
    const IC = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      wC = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function cC(CC, FC) {
      var zC;
      const {
        min: cC,
        max: gC,
        step: yC
      } = IC[CC];
      if (!Number.isFinite(FC)) return wC[CC];
      const kC = (null !== (zC = String(yC).split(".")[1]) && void 0 !== zC ? zC : "").length,
        GC = Number((Math.round(FC / yC) * yC).toFixed(kC));
      return Math.min(gC, Math.max(cC, GC))
    }

    function gC(CC, FC, zC) {
      const IC = "number" === typeof zC ? cC(FC, zC) : zC;
      return {
        ...CC,
        [FC]: IC
      }
    }

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(wC).every((IC => zC.includes(IC) || CC[IC] === FC[IC]))
    }

    function kC(CC) {
      return yC(CC, wC)
    }

    function GC(CC) {
      return `#${CC.toString(16).padStart(6,"0")}`
    }

    function vC(CC) {
      const FC = /^#?([0-9a-f]{6})$/i.exec(CC.trim());
      return FC ? parseInt(FC[1], 16) : null
    }
  },
  39988: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      c: () => pC,
      g: () => nC,
      j: () => MC
    });
    var IC = zC(81),
      wC = zC(53),
      cC = zC(39986),
      gC = zC(39967);
    const yC = "crosshairCode";
    let kC = null;
    const GC = new Set;

    function vC() {
      if (null === kC) {
        var CC;
        const FC = wC.k.getItem(yC);
        kC = null !== (CC = "string" === typeof FC ? (0, cC.c)(FC) : null) && void 0 !== CC ? CC : gC.f
      }
      return kC
    }

    function pC(CC) {
      kC = CC, (0, gC.n)(CC) ? wC.k.removeItem(yC) : wC.k.setItem(yC, (0, cC.f)(CC));
      for (const FC of GC) FC()
    }

    function nC(CC) {
      return GC.add(CC), () => {
        GC.delete(CC)
      }
    }

    function MC() {
      const [CC, FC] = (0, IC.useState)(vC);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(vC())
        };
        return CC(), nC(CC)
      }), []), CC
    }
  },
  43097: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(1981);
    const gC = "crouchKeyHint";

    function yC(CC) {
      wC.k.sp(gC, CC)
    }

    function kC() {
      const [CC, FC] = (0, IC.useState)(!1), zC = (0, IC.useRef)(null);
      return (0, cC.d)("crouchKeyHint", (CC => {
        null !== zC.current && clearTimeout(zC.current), FC(CC > 0), zC.current = CC > 0 ? setTimeout((() => {
          FC(!1)
        }), CC) : null
      })), (0, IC.useEffect)((() => () => {
        null !== zC.current && clearTimeout(zC.current)
      }), []), CC
    }
  },
  39909: (CC, FC, zC) => {
    function IC(CC, FC) {
      return FC || "hotbar" !== CC
    }

    function wC(CC, FC) {
      const zC = CC.hudInfoPosition;
      return null !== zC && IC(zC, FC) ? zC : "bottomLeft"
    }
    zC.d(FC, {
      c: () => IC,
      e: () => wC
    })
  },
  43432: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      g: () => gC,
      j: () => nC,
      n: () => vC,
      q: () => GC,
      t: () => kC
    });
    var IC = zC(81),
      wC = zC(1021);
    const cC = {
      frame: CC => {
        const FC = requestAnimationFrame((() => {
          CC()
        }));
        return () => {
          cancelAnimationFrame(FC)
        }
      },
      afterFrame: CC => {
        const FC = setTimeout(CC, 0);
        return () => {
          clearTimeout(FC)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class gC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC.g,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = CC, this.page = FC, this.onHiddenMount = zC, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (CC(), () => {}) : (FC ? this.waiting.unshift(CC) : this.waiting.push(CC), this.schedule(), () => {
          const FC = this.waiting.indexOf(CC);
          FC >= 0 && (this.waiting.splice(FC, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(CC) {
        this.finishing = !0, this.allMounted.length = 0;
        const FC = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? CC() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(FC))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? FC() : this.page.afterFrame(FC)
      }
      whenAllMounted(CC) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (CC(), () => {}) : (this.allMounted.push(CC), () => {
          const FC = this.allMounted.indexOf(CC);
          FC >= 0 && this.allMounted.splice(FC, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const FC = performance.now();
        for (; this.waiting.length > 0 && CC() && (this.mountNext(), !(performance.now() - FC >= 30)););
      }
      mountWhile(CC) {
        for (; this.waiting.length > 0 && CC();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((CC => {
          this.cancelIdle = null, this.mountForTask((() => CC.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const CC = this.waiting.shift(),
          FC = !this.shown,
          zC = performance.now();
        try {
          CC()
        } finally {
          FC && this.onHiddenMount(performance.now() - zC), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const CC of this.allMounted.splice(0)) CC()
        }
      }
      stop() {
        var CC, FC, zC;
        null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.cancelIdle = null, null === (FC = this.cancelFrame) || void 0 === FC || FC.call(this), this.cancelFrame = null, null === (zC = this.cancelAfterFrame) || void 0 === zC || zC.call(this), this.cancelAfterFrame = null
      }
    }
    let yC = null;

    function kC(CC) {
      return yC = CC, () => {
        yC === CC && (yC = null)
      }
    }

    function GC() {
      var CC;
      null === (CC = yC) || void 0 === CC || CC.hurry()
    }

    function vC(CC) {
      null !== yC ? yC.finish(CC) : CC()
    }
    const pC = (0, IC.createContext)(null);

    function nC(CC) {
      let {
        children: FC,
        first: zC = !1
      } = CC;
      const wC = (0, IC.useContext)(pC),
        [cC, gC] = (0, IC.useState)(null === wC);
      return (0, IC.useEffect)((() => {
        if (!cC && null !== wC) return wC.request((() => {
          gC(!0)
        }), zC)
      }), [zC, cC, wC]), cC ? (0, IC.createElement)(IC.Fragment, null, FC) : null
    }
  },
  39800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      f: () => yC,
      g: () => cC,
      i: () => kC
    });
    var IC = zC(81),
      wC = zC(98);
    const cC = (0, IC.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      gC = (0, IC.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function yC(CC) {
      let {
        children: FC
      } = CC;
      const zC = (0, IC.useContext)(cC).page;
      return null === zC ? null : (0, wC.createPortal)(FC, zC)
    }

    function kC(CC) {
      const FC = (0, IC.useContext)(gC);
      (0, IC.useLayoutEffect)((() => {
        if (CC) return FC((CC => CC + 1)), () => {
          FC((CC => CC - 1))
        }
      }), [CC, FC])
    }
  },
  39810: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(1918),
      wC = zC(1449);

    function cC(CC) {
      let {
        icon: FC
      } = CC;
      return "string" === typeof FC ? (0, wC.jsx)(IC.d, {
        name: FC
      }) : (0, wC.jsx)(FC, {})
    }
  },
  39891: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => IC
    });
    const IC = "image/jpeg",
      wC = "jpg"
  },
  39900: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => GC,
      e: () => vC
    });
    var IC = zC(2376),
      wC = zC(7020),
      cC = zC(119),
      gC = zC(2477),
      yC = zC(39891);

    function kC() {
      return !(0, cC.isMobileApp)() || IC.appBridge.supports("photos")
    }
    async function GC(CC) {
      var FC, zC;
      if ((0, cC.isMobileApp)()) {
        const {
          saved: FC
        } = await IC.appBridge.request("photos.save", {
          data: await (0, wC.f)(CC),
          mimeType: yC.e
        });
        return FC ? "saved" : "denied"
      }
      return (0, cC.isIOS)() && null !== (FC = (zC = navigator).canShare) && void 0 !== FC && FC.call(zC, {
        files: [CC]
      }) ? vC(CC) : ((0, gC.e)(CC, CC.name), "saved")
    }
    async function vC(CC) {
      try {
        return await navigator.share({
          files: [CC]
        }), "shared"
      } catch (FC) {
        if (FC instanceof DOMException && "AbortError" === FC.name) return "EF";
        if (FC instanceof DOMException && "NotAllowedError" === FC.name) return "needsTap";
        throw FC
      }
    }
  },
  39889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      d: () => tC,
      f: () => JC,
      i: () => SC
    });
    var IC = zC(29),
      wC = zC(39836),
      cC = zC(2229),
      gC = zC(13925);
    const yC = 64,
      kC = 8;

    function GC(CC) {
      for (let FC = 0; FC < CC.length; FC += 4)
        if (CC[FC] > kC || CC[FC + 1] > kC || CC[FC + 2] > kC) return !1;
      return !0
    }
    async function vC(CC) {
      try {
        const FC = await createImageBitmap(CC, {
          resizeWidth: yC,
          resizeHeight: yC,
          resizeQuality: "high"
        });
        try {
          const CC = document.createElement("canvas");
          CC.width = yC, CC.height = yC;
          const zC = CC.getContext("2d", {
            willReadFrequently: !0
          });
          return zC.drawImage(FC, 0, 0, yC, yC), GC(zC.getImageData(0, 0, yC, yC).data)
        } finally {
          FC.close()
        }
      } catch (FC) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", FC), !1
      }
    }
    var pC = zC(39891);
    const nC = 8294400,
      MC = .92,
      NC = 3;
    class iC extends Error {
      constructor(CC) {
        super(`The photo came out blank ${CC} times`), this.name = "BlankPhotoError"
      }
    }

    function tC() {
      (0, cC.i)(), IC.b.set({
        screenshotMode: !0
      })
    }

    function JC() {
      IC.b.set({
        screenshotMode: !1
      })
    }

    function fC(CC, FC, zC) {
      const IC = Math.max(1, CC),
        wC = Math.max(1, FC),
        cC = Math.min(Math.max(1, zC), Math.sqrt(nC / (IC * wC)));
      return {
        width: Math.round(IC * cC),
        height: Math.round(wC * cC),
        scale: cC
      }
    }
    async function UC(CC, FC) {
      let zC = 0;
      for (; zC < NC;) {
        let wC;
        try {
          wC = await CC()
        } catch (IC) {
          if (0 === zC) throw IC;
          return {
            outcome: "failed",
            error: IC,
            blanks: zC
          }
        }
        if (!await FC(wC)) return {
          outcome: "saved",
          blob: wC,
          blanks: zC
        };
        zC++
      }
      return {
        outcome: "refused",
        blanks: zC
      }
    }
    async function SC() {
      const CC = performance.now(),
        FC = await UC((async () => {
          const {
            width: CC,
            height: FC,
            scale: zC
          } = fC(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await wC.devTools.capturePhoto(CC, FC, {
            scale: zC,
            type: pC.e,
            quality: MC
          })).blob
        }), vC);
      if (FC.blanks > 0) {
        const IC = (0, gC.e)();
        zC.e(359).then((() => zC(45320))).then((zC => {
          let {
            reportBlankPhoto: wC
          } = zC;
          wC(FC.blanks, FC.outcome, CC, IC)
        })).catch((CC => {
          console.warn("Screenshot mode: couldn't report a blank photo", CC)
        }))
      }
      switch (FC.outcome) {
        case "saved":
          return new File([FC.blob], PC(new Date), {
            type: pC.e
          });
        case "refused":
          throw new iC(FC.blanks);
        case "failed":
          throw FC.error
      }
    }

    function PC(CC) {
      const FC = CC => String(CC).padStart(2, "0");
      return `bloxd-${`${CC.getFullYear()}${FC(CC.getMonth()+1)}${FC(CC.getDate())}`}-${`${FC(CC.getHours())}${FC(CC.getMinutes())}${FC(CC.getSeconds())}`}.${pC.b}`
    }
  },
  40065: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      d: () => cC,
      e: () => wC,
      h: () => kC,
      j: () => gC
    });
    var IC = zC(467);

    function wC(CC, FC) {
      return !(0, IC.C)(FC) && !(0, IC.C)(CC) && FC in CC
    }

    function cC(CC, FC, zC) {
      var wC, cC;
      return (isNaN(zC) || (0, IC.C)(FC.currency) || !(0, IC.C)(CC) && FC.currency in CC && zC <= CC[FC.currency].amount) && (null === (wC = FC.canBuy) || void 0 === wC || wC) && !(null !== (cC = FC.hidden) && void 0 !== cC && cC)
    }

    function gC(CC) {
      return CC ? Object.keys(CC).sort(((FC, zC) => {
        var IC, wC, cC, gC;
        const yC = (null !== (IC = null === (wC = CC[zC]) || void 0 === wC ? void 0 : wC.sortPriority) && void 0 !== IC ? IC : 0) - (null !== (cC = null === (gC = CC[FC]) || void 0 === gC ? void 0 : gC.sortPriority) && void 0 !== cC ? cC : 0);
        return 0 !== yC ? yC : FC.localeCompare(zC)
      })) : []
    }
    const yC = 3e3,
      kC = "openShopOnCategory"
  },
  40230: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      g: () => yC
    });
    var IC = zC(81),
      wC = zC(8480),
      cC = zC(119),
      gC = zC(2808);

    function yC(CC, FC, zC, gC) {
      (0, IC.useEffect)((() => {
        var IC;
        const yC = (0, wC.d)();
        if (!FC || null === yC || (0, cC.isMobileApp)()) return;
        const kC = null === (IC = CC.current) || void 0 === IC ? void 0 : IC.querySelector(zC);
        return kC ? yC(kC, gC) : void 0
      }), [CC, FC, zC, gC])
    }

    function kC(CC) {
      const FC = (0, IC.useRef)(null);
      return yC(FC, CC, ".InvenBody", (0, gC.j)("inventory", (CC => null !== CC.chest)) ? "chest" : "inventory"), FC
    }
  },
  43454: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(81),
      wC = zC(5096);

    function cC() {
      const CC = (0, wC.l)("lobbyLeaderboardInfo");
      return (0, IC.useMemo)((() => gC(CC)), [CC])
    }

    function gC(CC) {
      if (null === CC) return null;
      const FC = Object.entries(CC),
        zC = FC.filter((CC => {
          let [, FC] = CC;
          return void 0 !== FC
        }));
      if (zC.length === FC.length) return CC;
      const IC = Object.fromEntries(zC),
        wC = Object.keys(CC).filter((CC => !Object.hasOwn(IC, CC)));
      return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${wC.join(", ")}`), IC
    }
  },
  43111: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(134),
      wC = zC(29),
      cC = zC(2808),
      gC = zC(1812),
      yC = zC(2068);

    function kC() {
      const CC = (0, yC.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: FC,
          review: zC
        } = (0, cC.k)("connectedGame");
      return () => {
        zC ? (0, yC.navigateToHomePage)() : (0, gC.kb)((() => {
          (0, wC.m)("inGameReplay"), CC((0, IC.c)(FC))
        }), "video_start")
      }
    }
  },
  43151: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    const IC = [{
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

    function wC(CC, FC, zC) {
      const wC = Math.abs(CC - FC),
        cC = Date.now() - zC;
      for (const gC of IC)
        if (CC < gC.maxDist) return wC >= gC.hardUpdateDist || cC > gC.timeBetweenSoftChecks && wC >= gC.softUpdateDist;
      return !1
    }
  },
  43414: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      d: () => pC,
      f: () => MC
    });
    var IC = zC(467),
      wC = zC(53),
      cC = zC(11124);
    const gC = "replayFileKeptForReload",
      yC = "replayFileKeptForReloadAt",
      kC = "replayFileKeptForReloadTab",
      GC = 3e5,
      vC = 5e3;
    async function pC(CC, FC) {
      const zC = Date.now(),
        cC = {
          at: zC,
          bytes: CC,
          source: FC
        },
        GC = await Promise.race([(async () => await wC.h.setItem(yC, zC) && wC.h.setItem(gC, cC))(), (0, IC.I)(vC).then((() => !1))]);
      GC || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const pC = {
        at: zC,
        Kp: GC
      };
      wC.m.setItem(kC, pC)
    }

    function nC() {
      return null !== wC.m.getItem(kC)
    }
    async function MC() {
      var CC;
      const FC = wC.m.getItem(kC);
      null !== FC && wC.m.removeItem(kC);
      const zC = Date.now(),
        IC = await wC.h.getItem(yC),
        vC = null !== FC && zC - FC.at <= GC,
        pC = null !== FC && IC === FC.at;
      let nC = null;
      if (null !== IC && (pC || ("number" !== typeof IC || zC - IC > GC)) && (nC = vC && pC && FC.Kp ? await wC.h.getItem(gC) : null, await Promise.all([wC.h.removeItem(yC), wC.h.removeItem(gC)])), !vC) return null;
      if ((null === (CC = nC) || void 0 === CC ? void 0 : CC.at) !== FC.at) throw new Error(cC.d.replayNotKept.text);
      return {
        bytes: nC.bytes,
        source: nC.source
      }
    }
  },
  43412: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      g: () => cC,
      k: () => wC
    });
    const IC = [9];

    function wC(CC) {
      return IC.includes(CC)
    }

    function cC(CC) {
      return null !== CC && CC >= 3 && CC < IC[0]
    }
  },
  43403: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      e: () => cC,
      g: () => wC
    });
    const IC = [.25, .5, 1, 2, 4, 8, 16];

    function wC(CC, FC) {
      const zC = IC;
      let wC = zC.indexOf(CC);
      return -1 === wC && (wC = zC.findIndex((FC => FC >= CC)), -1 === wC && (wC = zC.length - 1)), "up" === FC ? zC[Math.min(wC + 1, zC.length - 1)] : zC[Math.max(wC - 1, 0)]
    }

    function cC(CC) {
      return CC <= IC[0]
    }

    function gC(CC) {
      return CC >= IC[IC.length - 1]
    }
  },
  8480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
    }
  },
  39843: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = new Set(["chunkBorders"])
  },
  39836: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      coreDevTools: () => wC,
      devTools: () => cC
    });
    var IC = zC(1701);
    const wC = {
      tools: zC(39843).c,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const cC = new class {
      constructor() {
        this.host = wC
      }
      setHost(CC) {
        this.host = null !== CC && void 0 !== CC ? CC : wC
      }
      supports(CC) {
        return this.host.tools.has(CC)
      }
      downloadScene(CC, FC) {
        return this.host.downloadScene(CC, FC)
      }
      setAmbientLightIntensity(CC) {
        return this.host.setAmbientLightIntensity(CC)
      }
      capturePhoto(CC, FC, zC) {
        return this.host.capturePhoto(CC, FC, zC)
      }
    };
    (0, IC.qb)((() => {
      cC.setHost(wC)
    }))
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  40123: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC.c,
      f: () => cC,
      h: () => IC.d
    });
    var IC = zC(40126);
    class wC {
      constructor() {
        this.client = "wasm"
      }
      open(CC) {
        return zC.e(236).then((() => zC(14047))).then((CC => CC.loadWasmPreviews())).then((() => {
          const FC = IC.d.hostNow();
          if (FC === this) throw new Error("the wasm client's previews set no host");
          return CC(FC)
        }))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function cC(CC) {
      return IC.d.openMobLineup(CC)
    }
    IC.d.setDefaultHost((() => new wC))
  },
  40055: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => cC
    });
    const IC = new Map;

    function wC(CC) {
      var FC;
      return null === CC ? null : null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : null
    }

    function cC(CC, FC) {
      return IC.set(CC, FC), () => {
        IC.get(CC) === FC && IC.delete(CC)
      }
    }
  },
  43036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      g: () => NC,
      i: () => cC,
      j: () => tC,
      l: () => yC,
      o: () => nC,
      q: () => kC,
      u: () => JC,
      x: () => GC,
      y: () => MC
    });
    var IC = zC(37),
      wC = zC(1817);
    const cC = "clientGameKillfeedChanged";
    let gC = null;

    function yC() {
      return (0, wC.e)() ? null : gC
    }

    function kC() {
      IC.k.sp(cC)
    }

    function GC(CC) {
      return gC = CC, kC(), () => {
        gC === CC && (gC = null, kC())
      }
    }
    const vC = "clientGameBesideCornerChanged";
    let pC = !1;

    function nC() {
      return !(0, wC.e)() && pC
    }

    function MC() {
      return pC = !0, IC.k.sp(vC), () => {
        pC = !1, IC.k.sp(vC)
      }
    }
    const NC = "clientGameHeldItemLabelChanged";
    let iC = null;

    function tC() {
      return (0, wC.e)() ? null : iC
    }

    function JC(CC) {
      return iC = CC, IC.k.sp(NC), () => {
        iC === CC && (iC = null, IC.k.sp(NC))
      }
    }
  },
  42974: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => gC,
      i: () => kC,
      l: () => GC
    });
    let IC = 0;
    const wC = new Set;

    function cC() {
      for (const CC of [...wC]) CC()
    }

    function gC(CC) {
      let FC = !0;
      IC++, 1 === IC && cC();
      const zC = () => {
        FC && (FC = !1, null === CC || void 0 === CC || CC.removeEventListener("abort", zC), IC--, 0 === IC && cC())
      };
      return null !== CC && void 0 !== CC && CC.aborted ? zC() : null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
        once: !0
      }), zC
    }

    function yC(CC, FC) {
      const zC = gC(FC);
      return CC.then(zC, zC), CC
    }

    function kC() {
      return IC > 0
    }

    function GC(CC) {
      return wC.add(CC), () => {
        wC.delete(CC)
      }
    }
  },
  43029: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => kC,
      j: () => vC,
      k: () => GC
    });
    var IC = zC(481),
      wC = zC(921),
      cC = zC(53);

    function gC() {
      cC.k.setItem(IC.Zb, cC.k.getItem(IC.Zb) + 1), (0, wC.is99NightsCrazyGamesBundle)() && cC.k.setItem(IC.Wb, cC.k.getItem(IC.Wb) + 1)
    }
    const yC = "numReplayPages";

    function kC() {
      cC.k.setItem(yC, cC.k.getItem(yC) + 1)
    }

    function GC() {
      cC.k.setItem(yC, cC.k.getItem(yC) - 1)
    }

    function vC() {
      return cC.k.getItem(IC.Zb) - cC.k.getItem(yC)
    }
  },
  39734: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      soundManager: () => JC,
      soundVolumes: () => iC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(39736),
      yC = zC(39748),
      kC = zC(37),
      GC = zC(29),
      vC = zC(39738),
      pC = zC(14467),
      nC = zC(14475),
      MC = zC(14455),
      NC = zC(39740);
    const iC = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tC {
      constructor(CC, FC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yC.h, this._volumeMultiplier.setMultiplierType("globalVolume", FC), this._howl = (0, gC.countDecodesAs)(new wC.Howl({
          src: [...(0, IC.l)(CC).src],
          pool: 15
        }), "sound")
      }
      play(CC) {
        if (CC > 1) throw new Error("Volume should be <= 1");
        const FC = GC.b.get("soundOnFromAd") ? CC : 0,
          zC = (0, cC.e)(this._howl, Math.min(1, FC * this._volumeMultiplier.getTotalMultipliedVal())),
          IC = {
            stop: () => {
              var CC;
              return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(zC), IC
            },
            fade: (CC, FC, wC) => {
              var cC;
              return null === (cC = this.liveHowl()) || void 0 === cC || cC.fade(CC, FC, wC, zC), IC
            },
            rate: CC => {
              var FC;
              return null === (FC = this.liveHowl()) || void 0 === FC || FC.rate(CC, zC), IC
            }
          };
        return IC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cC.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
    }
    const JC = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, kC.k.subscribe("appManagerUpdated|soundVolume", (CC => {
          for (const FC of Object.values(this.stereoSounds)) FC.setGlobalVolume(CC)
        }))
      }
      play(CC, FC) {
        return this.loadSound(this.stereoSounds, CC).play(FC)
      }
      preload(CC) {
        const FC = (0, IC.i)(CC) ? [CC] : (0, IC.p)(CC);
        if (0 === FC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const zC of FC) this.loadSound(this.stereoSounds, zC)
      }
      preloadAtIdle(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC.g;
        const zC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const wC of zC) this.idlePreloads.add(wC);
        const IC = this.idlePreloadGeneration;
        (0, pC.b)(zC, {
          ...FC,
          EF: () => IC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (FC) {
              return Promise.reject(FC)
            }
          }
        })
      }
      loadSound(CC, FC) {
        const zC = CC[FC];
        if (zC) return zC;
        const wC = this.makeSound(CC, FC);
        for (const gC of null !== (cC = (0, IC.j)(FC)) && void 0 !== cC ? cC : []) {
          var cC;
          CC[gC] || this.makeSound(CC, gC)
        }
        return wC
      }
      makeSound(CC, FC) {
        (0, MC.h)(FC);
        const zC = new tC(FC, GC.b.get("soundVolume"));
        return CC[FC] = zC, zC
      }
      freeSoundsAfterGame() {
        (0, NC.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [CC, FC] of Object.entries(this.stereoSounds)) !vC.e.has((0, IC.d)(CC)) && FC.loaded() && (FC.unloadOnceIdle(), delete this.stereoSounds[CC])
      }
    }
  },
  42369: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => WC,
      e: () => OC,
      f: () => bC,
      h: () => xC
    });
    var IC = zC(42377),
      wC = zC(11744),
      cC = zC(11836),
      gC = zC(42381),
      yC = zC(42387),
      kC = zC(42394),
      GC = zC(12175),
      vC = zC(12313),
      pC = zC(42396),
      nC = zC(12537),
      MC = zC(11581),
      NC = zC(12789),
      iC = zC(42403),
      tC = zC(42406),
      JC = zC(12811),
      fC = zC(42412),
      UC = zC(42416),
      SC = zC(169);
    const PC = {
        redTeam: cC.h,
        blueTeam: tC.c,
        greenTeam: UC.g,
        yellowTeam: JC.g,
        cyanTeam: kC.e,
        whiteTeam: MC.faPlus,
        pinkTeam: vC.g,
        grayTeam: pC.e,
        blackTeam: iC.f,
        orangeTeam: fC.f,
        lilacTeam: gC.g,
        purpleTeam: nC.e,
        magentaTeam: yC.h,
        brownTeam: IC.g,
        limeTeam: wC.faBolt,
        lightGrayTeam: GC.g,
        lightBlueTeam: NC.f
      },
      WC = Object.fromEntries(Object.values(PC).map((CC => [VC(CC), CC])));

    function VC(CC) {
      return `team-${CC.iconName}`
    }
    const aC = new Map;
    for (const [ZC, EC] of Object.entries(PC)) {
      const CC = VC(EC),
        FC = SC.x[ZC];
      FC && aC.set(FC.toLowerCase(), {
        icon: CC,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let HC = !1;
    const RC = new Set;

    function OC(CC) {
      if (CC !== HC) {
        HC = CC;
        for (const CC of RC) CC()
      }
    }

    function bC(CC) {
      var FC;
      return "string" === typeof CC && HC && null !== (FC = aC.get(CC.toLowerCase())) && void 0 !== FC ? FC : null
    }

    function xC(CC) {
      return RC.add(CC), () => {
        RC.delete(CC)
      }
    }
  },
  43224: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      d: () => cC
    });
    var IC = zC(42489);
    let wC = null;

    function cC(CC) {
      wC = CC
    }

    function gC() {
      const CC = wC;
      if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.BX)) return null;
      if ((0, IC.h)(CC)) return !1;
      try {
        return CC.BX()
      } catch (FC) {
        return (0, IC.l)(CC, FC), !1
      }
    }
  },
  42308: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => OC,
      E: () => WC,
      F: () => aC,
      e: () => QC,
      i: () => UC,
      k: () => EC,
      l: () => HC,
      o: () => PC,
      q: () => VC,
      r: () => SC,
      u: () => DC,
      x: () => RC
    });
    var IC = zC(7978);
    const wC = 30,
      cC = 4,
      gC = 10,
      yC = 5,
      kC = 3;
    let GC = 0,
      vC = [],
      pC = !1,
      nC = !1,
      MC = null,
      NC = !1,
      iC = Number.NEGATIVE_INFINITY,
      tC = [],
      JC = [],
      fC = [];

    function UC() {
      0 === GC && (pC = !1, nC = !1, MC = null, NC = !1), GC++;
      let CC = !1;
      return () => {
        CC || (CC = !0, GC--)
      }
    }

    function SC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC,
        zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GC + vC.length === 0 && (pC = !1);
      const IC = {
        fps: FC,
        costAware: null !== (CC = zC.costAware) && void 0 !== CC && CC
      };
      return IC.costAware && !vC.some(xC) && (JC = []), vC.push(IC), () => {
        const CC = vC.indexOf(IC);
        CC >= 0 && vC.splice(CC, 1)
      }
    }

    function PC(CC) {
      CC && !nC && (nC = !0, MC = performance.now())
    }

    function WC() {
      return MC
    }

    function VC(CC) {
      NC = CC
    }

    function aC() {
      return NC
    }

    function HC(CC) {
      pC = CC
    }

    function RC() {
      return GC > 0
    }

    function OC(CC) {
      if ((0, IC.d)(CC), GC + vC.length > 0) {
        const FC = ZC() ? JC.length < kC ? 0 : Math.min(...JC) : 0;
        if (pC || CC - iC < bC(Math.min(GC > 0 ? wC : 1 / 0, ...vC.map((CC => CC.fps))), FC) - cC) return !1
      }
      return iC = CC, !0
    }

    function bC(CC, FC) {
      return Math.max(1e3 / CC, gC * FC)
    }

    function xC(CC) {
      return CC.costAware
    }

    function ZC() {
      return 0 === GC && vC.length > 0 && vC.every(xC)
    }

    function EC() {
      const CC = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fC.push(CC), () => (fC = fC.filter((FC => FC !== CC)), CC)
    }

    function QC(CC) {
      return tC.push(CC), () => {
        tC = tC.filter((FC => FC !== CC))
      }
    }

    function DC(CC) {
      ZC() && (JC.push(CC), JC.length > yC && JC.shift());
      for (const IC of fC) IC.draws++, IC.costMs += CC, IC.maxMs = Math.max(IC.maxMs, CC);
      if (0 === tC.length) return;
      const FC = tC;
      tC = [];
      for (const IC of FC) try {
        IC()
      } catch (zC) {
        console.warn("[bloxd-previews] an after-draw callback threw", zC)
      }
    }
  },
  8963: (CC, FC, zC) => {
    function IC(CC, FC) {
      return gC(CC, FC)
    }

    function wC(CC, FC) {
      return gC(cC(CC), cC(FC))
    }

    function cC(CC) {
      var FC, zC, IC, wC, cC;
      return {
        textureOverrides: null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {},
        modelOverrides: null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {},
        skyBoxes: null !== (IC = CC.skyBoxes) && void 0 !== IC ? IC : {},
        customCss: null !== (wC = CC.customCss) && void 0 !== wC ? wC : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cC = CC.animations) && void 0 !== cC ? cC : {}
      }
    }

    function gC(CC, FC) {
      if (CC === FC) return !0;
      if ("object" !== typeof CC || "object" !== typeof FC || null === CC || null === FC || Array.isArray(CC) !== Array.isArray(FC)) return !1;
      const zC = CC,
        IC = FC,
        wC = Object.keys(zC);
      return wC.length === Object.keys(IC).length && wC.every((CC => Object.prototype.hasOwnProperty.call(IC, CC) && gC(zC[CC], IC[CC])))
    }
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    })
  },
  8961: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => yC
    });
    var IC = zC(3244),
      wC = zC(8963);
    let cC = null;

    function gC(CC) {
      cC = {
        pack: CC.metaData.id === IC.d ? null : CC
      }
    }

    function yC(CC) {
      return !(null === cC || !(0, wC.e)(cC.pack, CC)) && (cC = null, !0)
    }
  },
  43390: (CC, FC, zC) => {
    function IC(CC) {
      return CC.includes("Leaf Bed")
    }

    function wC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !IC(CC)
    }

    function cC(CC) {
      return CC.includes(" Strongbed")
    }

    function gC(CC) {
      return IC(CC) || wC(CC) || cC(CC)
    }
    zC.d(FC, {
      e: () => gC,
      g: () => IC,
      j: () => cC,
      l: () => wC
    })
  },
  43387: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(43390),
      wC = zC(10683);
    let cC = null;

    function gC() {
      if (null !== cC) return cC;
      const CC = [],
        FC = [],
        zC = [],
        gC = [];
      for (const cC of Object.keys(wC.l))(0, IC.g)(cC) ? CC.push(cC) : (0, IC.l)(cC) && FC.push(cC), (0, IC.j)(cC) && zC.push(cC), (cC.includes(" Bed Head") || cC.includes(" Strongbed Head")) && gC.push(cC);
      return cC = {
        leafBeds: CC,
        woolBeds: FC,
        strongBeds: zC,
        beds: [...CC, ...FC, ...zC],
        bedHeads: gC
      }, cC
    }
    const yC = {
      get leafBeds() {
        return gC().leafBeds
      },
      get woolBeds() {
        return gC().woolBeds
      },
      get strongBeds() {
        return gC().strongBeds
      },
      get beds() {
        return gC().beds
      },
      get bedHeads() {
        return gC().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40079: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC
    });
    const IC = "bedwarsQuickBuy",
      wC = ["damage", "protection", "generator"]
  },
  39981: () => {},
  15144: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  23230: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  25134: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  25139: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  25146: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  25152: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  25155: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);