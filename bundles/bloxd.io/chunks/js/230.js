export const id = 230;
export const ids = [230];
export const modules = {
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  43139: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => mD,
      i: () => kD
    });
    var cD = aD(70);

    function mD(DD) {
      return vD(DD, nD)
    }

    function kD(DD) {
      return vD(DD, sD)
    }

    function TD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function vD(DD, ED) {
      const [, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (0 === DD) return;
        const cD = window.setInterval((() => {
          const cD = ED(DD);
          aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
            endsAt: DD,
            value: cD
          }))
        }), 250);
        return () => {
          window.clearInterval(cD)
        }
      }), [DD, ED]), ED(DD)
    }

    function nD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function sD(DD) {
      return Math.max(0, Math.ceil(nD(DD)))
    }
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  66301: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    const cD = 1e3;

    function mD(DD, ED) {
      const aD = performance.now() + DD;
      return 0 !== ED && Math.abs(aD - ED) < cD ? ED : aD
    }
  },
  66306: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(2820),
      mD = aD(66295),
      kD = aD(1435);

    function TD(DD) {
      let {
        status: ED,
        cards: aD
      } = DD;
      const TD = (0, cD.j)("localPlayerAlive");
      return (0, mD.m)() ? null : (0, kD.jsxs)(kD.Fragment, {
        children: [ED, TD && aD]
      })
    }
  },
  66312: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => wD,
      f: () => AD,
      g: () => bD,
      h: () => MD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1911),
      vD = aD(1583),
      nD = aD(7400),
      sD = aD(1450),
      ID = aD(43139),
      uD = aD(1170),
      yD = aD(25),
      SD = aD(1522),
      CD = aD(28),
      FD = aD(66315),
      jD = aD(66324),
      VD = aD(1435);
    const eD = 10;

    function bD(DD) {
      let {
        waiting: ED,
        waitingFor: aD,
        startsAt: mD,
        lead: kD,
        children: TD
      } = DD;
      const [ID, SD] = (0, cD.useState)(null), [eD, bD] = (0, cD.useState)(null), {
        isTouchScreen: wD
      } = (0, yD.n)(["isTouchScreen"]), MD = (0, uD.k)(sD.o) && wD, {
        top: AD,
        belowToasts: PD
      } = (0, nD.Q)(ID, eD, !1, MD);
      (0, FD.e)(MD ? null : ID, AD);
      const ND = null === PD ? AD : Math.max(null !== AD && void 0 !== AD ? AD : 0, PD);
      return (0, cD.useLayoutEffect)((() => {
        CD.l.Ou(jD.b)
      }), [ND]), (0, VD.jsx)("div", {
        ref: bD,
        className: "LobbyStatusContainer",
        style: null === ND ? void 0 : {
          top: ND
        },
        children: (0, VD.jsxs)("div", {
          ref: SD,
          className: "LobbyStatus",
          children: [(0, VD.jsx)(WD, {
            waiting: ED,
            waitingFor: aD,
            startsAt: mD,
            lead: kD
          }), void 0 !== TD && (0, VD.jsx)(vD.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: TD
          })]
        })
      })
    }

    function WD(DD) {
      let {
        waiting: ED,
        waitingFor: aD,
        startsAt: cD,
        lead: mD
      } = DD;
      const {
        t: TD
      } = (0, SD.H)(), nD = (0, ID.i)(ED ? 0 : cD);
      return (0, VD.jsxs)(vD.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== mD && (0, VD.jsx)("span", {
          className: "LobbyCountdownLead",
          children: mD
        }), ED && (0, VD.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === aD ? TD("clientGameLobby:waiting") : TD(1 === aD ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: aD
          })
        }), !ED && (0, VD.jsxs)(VD.Fragment, {
          children: [(0, VD.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: TD("clientGameLobby:startingIn")
          }), (0, VD.jsx)("span", {
            className: kD()("LobbyCountdownTime", {
              Soon: nD < eD
            }),
            children: (0, ID.b)(nD)
          })]
        })]
      })
    }

    function wD(DD) {
      let {
        count: ED,
        cap: aD,
        mine: cD,
        style: mD,
        label: TD,
        className: vD,
        title: nD
      } = DD;
      const {
        t: sD
      } = (0, SD.H)();
      return (0, VD.jsxs)("span", {
        className: kD()("LobbyPad", vD, {
          Mine: cD,
          Full: ED >= aD
        }),
        style: mD,
        title: nD,
        children: [TD, (0, VD.jsx)("span", {
          className: "LobbyPadCount",
          children: sD("clientGameLobby:teamCount", {
            count: ED,
            cap: aD
          })
        })]
      })
    }

    function MD(DD) {
      let {
        onPad: ED
      } = DD;
      const {
        t: aD
      } = (0, SD.H)(), {
        isTouchScreen: cD
      } = (0, yD.n)(["isTouchScreen"]);
      return (0, VD.jsx)("span", {
        className: "LobbyTeamHint",
        children: aD(cD ? "clientGameLobby:teamHintTouch" : ED ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function AD(DD) {
      let {
        count: ED,
        max: aD
      } = DD;
      const {
        t: cD
      } = (0, SD.H)();
      return (0, VD.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, VD.jsx)(TD.e, {
          name: "user-group"
        }), cD("clientGameLobby:players", {
          count: ED,
          max: aD
        })]
      })
    }
  },
  66324: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      e: () => eD
    });
    var cD = aD(70),
      mD = aD(5132),
      kD = aD(2927),
      TD = aD(7116),
      vD = aD(7400),
      nD = aD(1450),
      sD = aD(28);
    const ID = "lobbyStatusMoved",
      uD = 4,
      yD = 1e3,
      SD = [".LobbyStatus"],
      CD = [...SD, ".ChatIconWrapper", ".ChatInputWrapper"],
      FD = [...CD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jD = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      VD = [...jD, ".HotBarContainer.Touch .TouchInventoryKey"];

    function eD(DD, ED) {
      const [aD, eD] = (0, cD.useState)(null), bD = (0, cD.useRef)(!1);
      bD.current = null !== aD;
      const WD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => {
        if (!DD) return;
        let aD = !1;
        const cD = () => {
          const ED = document.querySelector(vD.l);
          return bD.current && null !== ED && (0, vD.K)(ED, DD.getBoundingClientRect(), uD)
        };
        let wD = [];
        const MD = () => {
          var mD;
          wD = (0, vD.C)(ND, wD, [...document.querySelectorAll(`${vD.j}, ${vD.l}`)]);
          const TD = DD.getBoundingClientRect(),
            sD = DD => [...document.querySelectorAll(DD.join(","))].flatMap((DD => {
              const ED = DD.getBoundingClientRect(),
                aD = (ED.left + ED.right) / 2,
                cD = (0, kD.b)(DD) && !DD.closest(".HudPreviewStage");
              return ED.width > 0 && ED.height > 0 && aD > TD.left && aD < TD.right && cD ? [ED] : []
            })),
            ID = ED && matchMedia("(orientation: portrait)").matches,
            yD = ED && ((0, nD.o)(window.innerWidth, window.innerHeight) || matchMedia(nD.c).matches);
          let bD = ID ? CD : SD;
          yD && (bD = FD);
          let WD = null !== (mD = (() => {
            const DD = document.querySelector(vD.l),
              ED = DD && (0, vD.H)(DD);
            return aD = null !== ED && (aD || cD()), aD ? ED : null
          })()) && void 0 !== mD ? mD : 0;
          for (const DD of sD(bD)) WD = Math.max(WD, DD.bottom);
          let MD = ID && !yD ? window.innerHeight / 2 : window.innerHeight;
          for (const DD of sD(yD ? jD : VD)) MD = Math.min(MD, DD.top);
          const AD = {
            top: WD + uD,
            bottom: Math.max(WD + uD, MD - uD)
          };
          eD((DD => (null === DD || void 0 === DD ? void 0 : DD.top) === AD.top && DD.bottom === AD.bottom ? DD : AD))
        };
        let AD = 0;
        const PD = () => {
            cancelAnimationFrame(AD), AD = requestAnimationFrame(MD)
          },
          ND = new ResizeObserver(PD);
        MD(), WD.current = () => {
          !aD && cD() && MD()
        };
        const GD = setInterval(MD, yD);
        window.addEventListener("resize", PD);
        const tD = [(0, sD.m)(mD.f, PD), (0, sD.m)(TD.c, PD), (0, sD.m)(ID, PD), (0, sD.m)(vD.h, PD)];
        return () => {
          WD.current = null, ND.disconnect(), clearInterval(GD), cancelAnimationFrame(AD), window.removeEventListener("resize", PD);
          for (const DD of tD) DD()
        }
      }), [DD, ED]), (0, cD.useLayoutEffect)((() => {
        var DD;
        null === (DD = WD.current) || void 0 === DD || DD.call(WD)
      }), [aD]), aD
    }
  },
  66295: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      f: () => jD,
      j: () => FD,
      l: () => SD,
      m: () => CD,
      o: () => uD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2820),
      vD = aD(3769),
      nD = aD(1583),
      sD = aD(1572),
      ID = aD(1435);

    function uD() {
      const DD = (0, TD.j)("hiddenPlayerNames");
      return (0, cD.useCallback)((ED => "" === ED ? "" : (0, sD.f)(ED, DD)), [DD])
    }

    function yD(DD) {
      var ED;
      let {
        playerId: aD
      } = DD;
      const cD = null === (ED = (0, TD.j)("players").byId[aD]) || void 0 === ED ? void 0 : ED.cosmetics;
      return (0, ID.jsx)(vD.e, {
        cosmetics: null !== cD && void 0 !== cD ? cD : {}
      })
    }

    function SD() {
      return (0, TD.h)("players", (DD => DD.localId))
    }

    function CD() {
      return (0, TD.h)("connectedGame", (DD => DD.replay))
    }

    function FD(DD) {
      let {
        icon: ED,
        value: aD,
        label: cD,
        gold: mD = !1,
        surface: TD
      } = DD;
      return (0, ID.jsxs)(nD.c, {
        level: 2,
        surface: TD,
        className: "MatchStat",
        children: [(0, ID.jsxs)("b", {
          className: kD()("FullyFancyText", {
            Gold: mD
          }),
          children: [ED, aD]
        }), (0, ID.jsx)("span", {
          className: "SmallTextBold",
          children: cD
        })]
      })
    }

    function jD(DD) {
      let {
        children: ED
      } = DD;
      return (0, ID.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ED
      })
    }
  },
  66320: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(70),
      mD = aD(7400),
      kD = aD(28),
      TD = aD(2478);

    function vD(DD, ED, aD, vD) {
      const nD = (0, cD.useRef)(vD);
      nD.current = vD, (0, cD.useLayoutEffect)((() => {
        if (!DD) return;
        const {
          offsetVar: ED,
          gapRem: cD,
          find: vD,
          watch: sD
        } = aD, ID = DD => {
          const aD = null === DD ? "" : `${DD}px`;
          document.body.style.getPropertyValue(ED) !== aD && (document.body.style.setProperty(ED, aD), kD.l.Ou(mD.h))
        }, uD = new ResizeObserver((() => {
          SD()
        }));
        uD.observe(DD);
        let yD = [];
        const SD = () => {
          var ED;
          (() => {
            const DD = [mD.j, ...void 0 === sD ? [] : [sD]].map((DD => document.querySelector(DD))).filter((DD => null !== DD));
            yD = (0, mD.C)(uD, yD, DD)
          })();
          const aD = DD.getBoundingClientRect(),
            kD = vD(aD);
          if (null === (ED = nD.current) || void 0 === ED || ED.call(nD, kD ? {
              part: kD,
              rect: aD
            } : null), !kD) return void ID(null);
          const SD = cD * (0, TD.getRemInPx)(),
            CD = kD.getBoundingClientRect().top - parseFloat(getComputedStyle(kD).marginTop);
          ID(Math.max(Math.ceil(SD), Math.ceil(aD.bottom + mD.p - CD)))
        };
        SD(), window.addEventListener("resize", SD);
        const CD = setInterval(SD, mD.e);
        return () => {
          var DD;
          clearInterval(CD), uD.disconnect(), window.removeEventListener("resize", SD), ID(null), null === (DD = nD.current) || void 0 === DD || DD.call(nD, null)
        }
      }), [DD, ED, aD])
    }
  },
  66315: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(7400),
      mD = aD(66320);
    const kD = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: DD => {
        const ED = document.querySelector(cD.l);
        return ED && (0, cD.D)(ED, DD) ? ED : null
      },
      watch: cD.l
    };

    function TD(DD, ED, aD) {
      (0, mD.b)(DD, ED, kD, aD && (DD => {
        aD(null !== DD && (0, cD.M)(DD.part, DD.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);