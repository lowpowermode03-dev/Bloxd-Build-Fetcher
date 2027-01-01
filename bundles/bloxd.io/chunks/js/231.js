export const id = 231;
export const ids = [231];
export const modules = {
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
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  66023: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    const IC = 1e3;

    function wC(CC, FC) {
      const zC = performance.now() + CC;
      return 0 !== FC && Math.abs(zC - FC) < IC ? FC : zC
    }
  },
  66025: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(2808),
      wC = zC(66014),
      cC = zC(1449);

    function gC(CC) {
      let {
        status: FC,
        cards: zC
      } = CC;
      const gC = (0, IC.k)("localPlayerAlive");
      return (0, wC.m)() ? null : (0, cC.jsxs)(cC.Fragment, {
        children: [FC, gC && zC]
      })
    }
  },
  66033: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => PC,
      f: () => VC,
      g: () => UC,
      h: () => WC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1918),
      yC = zC(1644),
      kC = zC(7477),
      GC = zC(1470),
      vC = zC(43119),
      pC = zC(1245),
      nC = zC(29),
      MC = zC(1598),
      NC = zC(37),
      iC = zC(66037),
      tC = zC(66051),
      JC = zC(1449);
    const fC = 10;

    function UC(CC) {
      let {
        waiting: FC,
        waitingFor: zC,
        startsAt: wC,
        lead: cC,
        children: gC
      } = CC;
      const [vC, MC] = (0, IC.useState)(null), [fC, UC] = (0, IC.useState)(null), {
        isTouchScreen: PC
      } = (0, nC.q)(["isTouchScreen"]), WC = (0, pC.q)(GC.t) && PC, {
        top: VC,
        belowToasts: aC
      } = (0, kC.cb)(vC, fC, !1, WC);
      (0, iC.b)(WC ? null : vC, VC);
      const HC = null === aC ? VC : Math.max(null !== VC && void 0 !== VC ? VC : 0, aC);
      return (0, IC.useLayoutEffect)((() => {
        NC.k.sp(tC.b)
      }), [HC]), (0, JC.jsx)("div", {
        ref: UC,
        className: "LobbyStatusContainer",
        style: null === HC ? void 0 : {
          top: HC
        },
        children: (0, JC.jsxs)("div", {
          ref: MC,
          className: "LobbyStatus",
          children: [(0, JC.jsx)(SC, {
            waiting: FC,
            waitingFor: zC,
            startsAt: wC,
            lead: cC
          }), void 0 !== gC && (0, JC.jsx)(yC.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: gC
          })]
        })
      })
    }

    function SC(CC) {
      let {
        waiting: FC,
        waitingFor: zC,
        startsAt: IC,
        lead: wC
      } = CC;
      const {
        t: gC
      } = (0, MC.D)(), kC = (0, vC.h)(FC ? 0 : IC);
      return (0, JC.jsxs)(yC.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== wC && (0, JC.jsx)("span", {
          className: "LobbyCountdownLead",
          children: wC
        }), FC && (0, JC.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === zC ? gC("clientGameLobby:waiting") : gC(1 === zC ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: zC
          })
        }), !FC && (0, JC.jsxs)(JC.Fragment, {
          children: [(0, JC.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: gC("clientGameLobby:startingIn")
          }), (0, JC.jsx)("span", {
            className: cC()("LobbyCountdownTime", {
              Soon: kC < fC
            }),
            children: (0, vC.b)(kC)
          })]
        })]
      })
    }

    function PC(CC) {
      let {
        count: FC,
        cap: zC,
        mine: IC,
        style: wC,
        label: gC,
        className: yC,
        title: kC
      } = CC;
      const {
        t: GC
      } = (0, MC.D)();
      return (0, JC.jsxs)("span", {
        className: cC()("LobbyPad", yC, {
          Mine: IC,
          Full: FC >= zC
        }),
        style: wC,
        title: kC,
        children: [gC, (0, JC.jsx)("span", {
          className: "LobbyPadCount",
          children: GC("clientGameLobby:teamCount", {
            count: FC,
            cap: zC
          })
        })]
      })
    }

    function WC(CC) {
      let {
        onPad: FC
      } = CC;
      const {
        t: zC
      } = (0, MC.D)(), {
        isTouchScreen: IC
      } = (0, nC.q)(["isTouchScreen"]);
      return (0, JC.jsx)("span", {
        className: "LobbyTeamHint",
        children: zC(IC ? "clientGameLobby:teamHintTouch" : FC ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function VC(CC) {
      let {
        count: FC,
        max: zC
      } = CC;
      const {
        t: IC
      } = (0, MC.D)();
      return (0, JC.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, JC.jsx)(gC.d, {
          name: "user-group"
        }), IC("clientGameLobby:players", {
          count: FC,
          max: zC
        })]
      })
    }
  },
  66051: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      f: () => UC
    });
    var IC = zC(81),
      wC = zC(5257),
      cC = zC(2946),
      gC = zC(7226),
      yC = zC(4870),
      kC = zC(7477),
      GC = zC(1470),
      vC = zC(37);
    const pC = "lobbyStatusMoved",
      nC = 4,
      MC = 1e3,
      NC = [".LobbyStatus"],
      iC = [...NC, ".ChatIconWrapper", ".ChatInputWrapper"],
      tC = [...iC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JC = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      fC = [...JC, ".HotBarContainer.Touch .TouchInventoryKey"];

    function UC(CC, FC) {
      const [zC, UC] = (0, IC.useState)(null), SC = (0, IC.useRef)(!1);
      SC.current = null !== zC;
      const PC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        if (!CC) return;
        let zC = !1;
        const IC = () => {
            const FC = document.querySelector(kC.q);
            return SC.current && null !== FC && (0, kC.V)(FC, CC.getBoundingClientRect(), nC)
          },
          WC = () => {
            const CC = document.querySelector(kC.q),
              FC = CC && (0, kC.T)(CC);
            return zC = null !== FC && (zC || IC()), zC ? FC : null
          };
        let VC = [];
        const aC = () => {
          var zC;
          VC = (0, kC.O)(OC, VC, [...document.querySelectorAll(`${kC.o}, ${kC.q}`)]);
          const IC = CC.getBoundingClientRect(),
            wC = CC => [...document.querySelectorAll(CC.join(","))].flatMap((CC => {
              const FC = CC.getBoundingClientRect(),
                zC = (FC.left + FC.right) / 2,
                wC = (0, cC.d)(CC) && !CC.closest(".HudPreviewStage");
              return FC.width > 0 && FC.height > 0 && zC > IC.left && zC < IC.right && wC ? [FC] : []
            })),
            gC = FC && matchMedia("(orientation: portrait)").matches,
            yC = FC && ((0, GC.t)(window.innerWidth, window.innerHeight) || matchMedia(GC.c).matches);
          let vC = gC ? iC : NC;
          yC && (vC = tC);
          let pC = null !== (zC = WC()) && void 0 !== zC ? zC : 0;
          for (const CC of wC(vC)) pC = Math.max(pC, CC.bottom);
          let MC = gC && !yC ? window.innerHeight / 2 : window.innerHeight;
          for (const CC of wC(yC ? JC : fC)) MC = Math.min(MC, CC.top);
          const SC = {
            top: pC + nC,
            bottom: Math.max(pC + nC, MC - nC)
          };
          UC((CC => (null === CC || void 0 === CC ? void 0 : CC.top) === SC.top && CC.bottom === SC.bottom ? CC : SC))
        };
        let HC = 0;
        const RC = () => {
            cancelAnimationFrame(HC), HC = requestAnimationFrame(aC)
          },
          OC = new ResizeObserver(RC);
        aC(), PC.current = () => {
          !zC && IC() && aC()
        };
        const bC = (0, yC.e)(MC, aC),
          xC = (0, yC.n)(RC),
          ZC = [(0, vC.o)(wC.i, RC), (0, vC.o)(gC.c, RC), (0, vC.o)(pC, RC), (0, vC.o)(kC.h, RC)];
        return () => {
          PC.current = null, OC.disconnect(), bC(), cancelAnimationFrame(HC), xC();
          for (const CC of ZC) CC()
        }
      }), [CC, FC]), (0, IC.useLayoutEffect)((() => {
        var CC;
        null === (CC = PC.current) || void 0 === CC || CC.call(PC)
      }), [zC]), zC
    }
  },
  66014: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      h: () => tC,
      k: () => iC,
      l: () => MC,
      m: () => NC,
      q: () => pC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2808),
      yC = zC(3819),
      kC = zC(1644),
      GC = zC(1628),
      vC = zC(1449);

    function pC() {
      const CC = (0, gC.k)("hiddenPlayerNames");
      return (0, IC.useCallback)((FC => "" === FC ? "" : (0, GC.f)(FC, CC)), [CC])
    }

    function nC(CC) {
      var FC;
      let {
        playerId: zC
      } = CC;
      const IC = null === (FC = (0, gC.k)("players").byId[zC]) || void 0 === FC ? void 0 : FC.cosmetics;
      return (0, vC.jsx)(yC.c, {
        cosmetics: null !== IC && void 0 !== IC ? IC : {}
      })
    }

    function MC() {
      return (0, gC.j)("players", (CC => CC.localId))
    }

    function NC() {
      return (0, gC.j)("connectedGame", (CC => CC.replay))
    }

    function iC(CC) {
      let {
        icon: FC,
        value: zC,
        label: IC,
        gold: wC = !1,
        surface: gC
      } = CC;
      return (0, vC.jsxs)(kC.d, {
        level: 2,
        surface: gC,
        className: "MatchStat",
        children: [(0, vC.jsxs)("b", {
          className: cC()("FullyFancyText", {
            Gold: wC
          }),
          children: [FC, zC]
        }), (0, vC.jsx)("span", {
          className: "SmallTextBold",
          children: IC
        })]
      })
    }

    function tC(CC) {
      let {
        children: FC
      } = CC;
      return (0, vC.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: FC
      })
    }
  },
  66043: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(81),
      wC = zC(7477),
      cC = zC(37),
      gC = zC(2470),
      yC = zC(4870);

    function kC(CC, FC, zC, kC) {
      const GC = (0, IC.useRef)(kC);
      GC.current = kC, (0, IC.useLayoutEffect)((() => {
        if (!CC) return;
        const {
          offsetVar: FC,
          gapRem: IC,
          find: kC,
          watch: vC
        } = zC, pC = CC => {
          const zC = null === CC ? "" : `${CC}px`;
          document.body.style.getPropertyValue(FC) !== zC && (document.body.style.setProperty(FC, zC), cC.k.sp(wC.h))
        }, nC = new ResizeObserver((() => {
          iC()
        }));
        nC.observe(CC);
        let MC = [];
        const NC = () => {
            const CC = [wC.o, ...void 0 === vC ? [] : [vC]].map((CC => document.querySelector(CC))).filter((CC => null !== CC));
            MC = (0, wC.O)(nC, MC, CC)
          },
          iC = () => {
            var FC;
            NC();
            const zC = CC.getBoundingClientRect(),
              cC = kC(zC);
            if (null === (FC = GC.current) || void 0 === FC || FC.call(GC, cC ? {
                part: cC,
                rect: zC
              } : null), !cC) return void pC(null);
            const yC = IC * (0, gC.getRemInPx)(),
              vC = cC.getBoundingClientRect().top - parseFloat(getComputedStyle(cC).marginTop);
            pC(Math.max(Math.ceil(yC), Math.ceil(zC.bottom + wC.y - vC)))
          };
        iC();
        const tC = (0, yC.n)(iC),
          JC = (0, yC.e)(wC.d, iC);
        return () => {
          var CC;
          JC(), nC.disconnect(), tC(), pC(null), null === (CC = GC.current) || void 0 === CC || CC.call(GC, null)
        }
      }), [CC, FC, zC])
    }
  },
  66037: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(7477),
      wC = zC(66043);
    const cC = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: CC => {
        const FC = document.querySelector(IC.q);
        return FC && (0, IC.Q)(FC, CC) ? FC : null
      },
      watch: IC.q
    };

    function gC(CC, FC, zC) {
      (0, wC.c)(CC, FC, cC, zC && (CC => {
        zC(null !== CC && (0, IC.Z)(CC.part, CC.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);