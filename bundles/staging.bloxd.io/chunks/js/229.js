export const id = 229;
export const ids = [229];
export const modules = {
  42830: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      g: () => PK,
      j: () => sK,
      k: () => YK,
      o: () => vK,
      q: () => uK,
      r: () => cK
    });
    var pK = iK(39786),
      aK = iK(5036),
      AK = iK(5038),
      XK = iK(13716),
      VK = iK(1966),
      rK = iK(7344),
      QK = iK(59),
      WK = iK(78),
      UK = iK(1368);

    function vK() {
      var KK;
      return (0, VK.i)(aK.f, (0, aK.z)()), (0, UK.jsx)(UK.Fragment, {
        children: null === (KK = (0, aK.z)()) || void 0 === KK ? void 0 : KK.content
      })
    }

    function sK(KK) {
      var wK;
      let {
        show: iK
      } = KK;
      (0, VK.i)(aK.f, (0, aK.z)());
      const rK = null === (wK = (0, aK.z)()) || void 0 === wK ? void 0 : wK.menu;
      return (0, QK.useEffect)((() => {
        var KK;
        iK || (null === rK || void 0 === rK || null === (KK = rK.onClose) || void 0 === KK || KK.call(rK), (0, AK.h)())
      }), [iK, rK]), (0, QK.useEffect)((() => iK ? (0, XK.e)(AK.o, AK.c) : void 0), [iK]), (0, UK.jsx)(pK.c, {
        showing: iK,
        globallyUniqueKey: "clientGameMenu",
        children: null === rK || void 0 === rK ? void 0 : rK.content
      })
    }
    const jK = new Map;

    function tK(KK) {
      let wK = jK.get(KK);
      return wK || (wK = new rK.b, jK.set(KK, wK)), wK
    }

    function RK(KK) {
      let {
        placement: wK = "bottom"
      } = KK;
      const iK = (0, QK.useRef)(null);
      return (0, QK.useLayoutEffect)((() => tK(wK).claim(iK.current)), [wK]), (0, UK.jsx)("div", {
        ref: iK,
        id: `clientGameHud-${wK}`,
        style: {
          display: "contents"
        }
      })
    }

    function cK(KK) {
      return (0, rK.e)(tK(KK))
    }

    function PK(KK) {
      let {
        children: wK,
        placement: iK = "bottom"
      } = KK;
      const pK = cK(iK);
      return pK ? (0, WK.createPortal)(wK, pK) : null
    }
    const uK = new rK.b;

    function YK() {
      const KK = (0, rK.e)(uK);
      return (0, UK.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === KK ? void 0 : {
          "--top-hud-floor": `${KK}px`
        },
        children: (0, UK.jsx)(RK, {
          placement: "topCentre"
        })
      })
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  42840: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => aK,
      j: () => AK
    });
    var pK = iK(59);

    function aK(KK) {
      return VK(KK, rK)
    }

    function AK(KK) {
      return VK(KK, QK)
    }

    function XK(KK) {
      return `${Math.floor(KK/60)}:${String(KK%60).padStart(2,"0")}`
    }

    function VK(KK, wK) {
      const [, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if (0 === KK) return;
        const pK = window.setInterval((() => {
          const pK = wK(KK);
          iK((wK => (null === wK || void 0 === wK ? void 0 : wK.endsAt) === KK && wK.value === pK ? wK : {
            endsAt: KK,
            value: pK
          }))
        }), 250);
        return () => {
          window.clearInterval(pK)
        }
      }), [KK, wK]), wK(KK)
    }

    function rK(KK) {
      return (KK - performance.now()) / 1e3
    }

    function QK(KK) {
      return Math.max(0, Math.ceil(rK(KK)))
    }
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  66111: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    const pK = 1e3;

    function aK(KK, wK) {
      const iK = performance.now() + KK;
      return 0 !== wK && Math.abs(iK - wK) < pK ? wK : iK
    }
  },
  66118: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK
    });
    var pK = iK(2796),
      aK = iK(66101),
      AK = iK(1368);

    function XK(KK) {
      let {
        status: wK,
        cards: iK
      } = KK;
      const XK = (0, pK.k)("localPlayerAlive");
      return (0, aK.m)() ? null : (0, AK.jsxs)(AK.Fragment, {
        children: [wK, XK && iK]
      })
    }
  },
  66124: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => qK,
      e: () => IK,
      i: () => uK,
      m: () => gK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1884),
      VK = iK(1574),
      rK = iK(7335),
      QK = iK(1388),
      WK = iK(42840),
      UK = iK(1135),
      vK = iK(26),
      sK = iK(1496),
      jK = iK(29),
      tK = iK(66133),
      RK = iK(66151),
      cK = iK(1368);
    const PK = 10;

    function uK(KK) {
      let {
        waiting: wK,
        waitingFor: iK,
        startsAt: aK,
        lead: AK,
        children: XK
      } = KK;
      const [WK, sK] = (0, pK.useState)(null), [PK, uK] = (0, pK.useState)(null), {
        isTouchScreen: qK
      } = (0, vK.t)(["isTouchScreen"]), gK = (0, UK.l)(QK.s) && qK, {
        top: IK,
        belowToasts: LK
      } = (0, rK.ab)(WK, PK, !1, gK);
      (0, tK.b)(gK ? null : WK, IK);
      const HK = null === LK ? IK : Math.max(null !== IK && void 0 !== IK ? IK : 0, LK);
      return (0, pK.useLayoutEffect)((() => {
        jK.m.OU(RK.d)
      }), [HK]), (0, cK.jsx)("div", {
        ref: uK,
        className: "LobbyStatusContainer",
        style: null === HK ? void 0 : {
          top: HK
        },
        children: (0, cK.jsxs)("div", {
          ref: sK,
          className: "LobbyStatus",
          children: [(0, cK.jsx)(YK, {
            waiting: wK,
            waitingFor: iK,
            startsAt: aK,
            lead: AK
          }), void 0 !== XK && (0, cK.jsx)(VK.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: XK
          })]
        })
      })
    }

    function YK(KK) {
      let {
        waiting: wK,
        waitingFor: iK,
        startsAt: pK,
        lead: aK
      } = KK;
      const {
        t: XK
      } = (0, sK.C)(), rK = (0, WK.j)(wK ? 0 : pK);
      return (0, cK.jsxs)(VK.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== aK && (0, cK.jsx)("span", {
          className: "LobbyCountdownLead",
          children: aK
        }), wK && (0, cK.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === iK ? XK("clientGameLobby:waiting") : XK(1 === iK ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: iK
          })
        }), !wK && (0, cK.jsxs)(cK.Fragment, {
          children: [(0, cK.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: XK("clientGameLobby:startingIn")
          }), (0, cK.jsx)("span", {
            className: AK()("LobbyCountdownTime", {
              Soon: rK < PK
            }),
            children: (0, WK.e)(rK)
          })]
        })]
      })
    }

    function qK(KK) {
      let {
        count: wK,
        cap: iK,
        mine: pK,
        style: aK,
        label: XK,
        className: VK,
        title: rK
      } = KK;
      const {
        t: QK
      } = (0, sK.C)();
      return (0, cK.jsxs)("span", {
        className: AK()("LobbyPad", VK, {
          Mine: pK,
          Full: wK >= iK
        }),
        style: aK,
        title: rK,
        children: [XK, (0, cK.jsx)("span", {
          className: "LobbyPadCount",
          children: QK("clientGameLobby:teamCount", {
            count: wK,
            cap: iK
          })
        })]
      })
    }

    function gK(KK) {
      let {
        onPad: wK
      } = KK;
      const {
        t: iK
      } = (0, sK.C)(), {
        isTouchScreen: pK
      } = (0, vK.t)(["isTouchScreen"]);
      return (0, cK.jsx)("span", {
        className: "LobbyTeamHint",
        children: iK(pK ? "clientGameLobby:teamHintTouch" : wK ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function IK(KK) {
      let {
        count: wK,
        max: iK
      } = KK;
      const {
        t: pK
      } = (0, sK.C)();
      return (0, cK.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, cK.jsx)(XK.b, {
          name: "user-group"
        }), pK("clientGameLobby:players", {
          count: wK,
          max: iK
        })]
      })
    }
  },
  66151: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => PK
    });
    var pK = iK(59),
      aK = iK(5157),
      AK = iK(2925),
      XK = iK(7061),
      VK = iK(7335),
      rK = iK(1388),
      QK = iK(29);
    const WK = "lobbyStatusMoved",
      UK = 4,
      vK = 1e3,
      sK = [".LobbyStatus"],
      jK = [...sK, ".ChatIconWrapper", ".ChatInputWrapper"],
      tK = [...jK, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RK = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      cK = [...RK, ".HotBarContainer.Touch .TouchInventoryKey"];

    function PK(KK, wK) {
      const [iK, PK] = (0, pK.useState)(null), uK = (0, pK.useRef)(!1);
      uK.current = null !== iK;
      const YK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => {
        if (!KK) return;
        let iK = !1;
        const pK = () => {
          const wK = document.querySelector(VK.p);
          return uK.current && null !== wK && (0, VK.S)(wK, KK.getBoundingClientRect(), UK)
        };
        let qK = [];
        const gK = () => {
          var aK;
          qK = (0, VK.I)(HK, qK, [...document.querySelectorAll(`${VK.m}, ${VK.p}`)]);
          const XK = KK.getBoundingClientRect(),
            QK = KK => [...document.querySelectorAll(KK.join(","))].flatMap((KK => {
              const wK = KK.getBoundingClientRect(),
                iK = (wK.left + wK.right) / 2,
                pK = (0, AK.d)(KK) && !KK.closest(".HudPreviewStage");
              return wK.width > 0 && wK.height > 0 && iK > XK.left && iK < XK.right && pK ? [wK] : []
            })),
            WK = wK && matchMedia("(orientation: portrait)").matches,
            vK = wK && ((0, rK.s)(window.innerWidth, window.innerHeight) || matchMedia(rK.e).matches);
          let uK = WK ? jK : sK;
          vK && (uK = tK);
          let YK = null !== (aK = (() => {
            const KK = document.querySelector(VK.p),
              wK = KK && (0, VK.Q)(KK);
            return iK = null !== wK && (iK || pK()), iK ? wK : null
          })()) && void 0 !== aK ? aK : 0;
          for (const KK of QK(uK)) YK = Math.max(YK, KK.bottom);
          let gK = WK && !vK ? window.innerHeight / 2 : window.innerHeight;
          for (const KK of QK(vK ? RK : cK)) gK = Math.min(gK, KK.top);
          const IK = {
            top: YK + UK,
            bottom: Math.max(YK + UK, gK - UK)
          };
          PK((KK => (null === KK || void 0 === KK ? void 0 : KK.top) === IK.top && KK.bottom === IK.bottom ? KK : IK))
        };
        let IK = 0;
        const LK = () => {
            cancelAnimationFrame(IK), IK = requestAnimationFrame(gK)
          },
          HK = new ResizeObserver(LK);
        gK(), YK.current = () => {
          !iK && pK() && gK()
        };
        const hK = setInterval(gK, vK);
        window.addEventListener("resize", LK);
        const NK = [(0, QK.o)(aK.g, LK), (0, QK.o)(XK.d, LK), (0, QK.o)(WK, LK), (0, QK.o)(VK.e, LK)];
        return () => {
          YK.current = null, HK.disconnect(), clearInterval(hK), cancelAnimationFrame(IK), window.removeEventListener("resize", LK);
          for (const KK of NK) KK()
        }
      }), [KK, wK]), (0, pK.useLayoutEffect)((() => {
        var KK;
        null === (KK = YK.current) || void 0 === KK || KK.call(YK)
      }), [iK]), iK
    }
  },
  66101: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      h: () => RK,
      j: () => tK,
      k: () => sK,
      m: () => jK,
      n: () => UK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2796),
      VK = iK(3745),
      rK = iK(1574),
      QK = iK(1552),
      WK = iK(1368);

    function UK() {
      const KK = (0, XK.k)("hiddenPlayerNames");
      return (0, pK.useCallback)((wK => "" === wK ? "" : (0, QK.g)(wK, KK)), [KK])
    }

    function vK(KK) {
      var wK;
      let {
        playerId: iK
      } = KK;
      const pK = null === (wK = (0, XK.k)("players").byId[iK]) || void 0 === wK ? void 0 : wK.cosmetics;
      return (0, WK.jsx)(VK.b, {
        cosmetics: null !== pK && void 0 !== pK ? pK : {}
      })
    }

    function sK() {
      return (0, XK.h)("players", (KK => KK.localId))
    }

    function jK() {
      return (0, XK.h)("connectedGame", (KK => KK.replay))
    }

    function tK(KK) {
      let {
        icon: wK,
        value: iK,
        label: pK,
        gold: aK = !1,
        surface: XK
      } = KK;
      return (0, WK.jsxs)(rK.d, {
        level: 2,
        surface: XK,
        className: "MatchStat",
        children: [(0, WK.jsxs)("b", {
          className: AK()("FullyFancyText", {
            Gold: aK
          }),
          children: [wK, iK]
        }), (0, WK.jsx)("span", {
          className: "SmallTextBold",
          children: pK
        })]
      })
    }

    function RK(KK) {
      let {
        children: wK
      } = KK;
      return (0, WK.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: wK
      })
    }
  },
  66142: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(59),
      aK = iK(7335),
      AK = iK(29),
      XK = iK(2477);

    function VK(KK, wK, iK, VK) {
      const rK = (0, pK.useRef)(VK);
      rK.current = VK, (0, pK.useLayoutEffect)((() => {
        if (!KK) return;
        const {
          offsetVar: wK,
          gapRem: pK,
          find: VK,
          watch: QK
        } = iK, WK = KK => {
          const iK = null === KK ? "" : `${KK}px`;
          document.body.style.getPropertyValue(wK) !== iK && (document.body.style.setProperty(wK, iK), AK.m.OU(aK.e))
        }, UK = new ResizeObserver((() => {
          sK()
        }));
        UK.observe(KK);
        let vK = [];
        const sK = () => {
          var wK;
          (() => {
            const KK = [aK.m, ...void 0 === QK ? [] : [QK]].map((KK => document.querySelector(KK))).filter((KK => null !== KK));
            vK = (0, aK.I)(UK, vK, KK)
          })();
          const iK = KK.getBoundingClientRect(),
            AK = VK(iK);
          if (null === (wK = rK.current) || void 0 === wK || wK.call(rK, AK ? {
              part: AK,
              rect: iK
            } : null), !AK) return void WK(null);
          const sK = pK * (0, XK.getRemInPx)(),
            jK = AK.getBoundingClientRect().top - parseFloat(getComputedStyle(AK).marginTop);
          WK(Math.max(Math.ceil(sK), Math.ceil(iK.bottom + aK.v - jK)))
        };
        sK(), window.addEventListener("resize", sK);
        const jK = setInterval(sK, aK.d);
        return () => {
          var KK;
          clearInterval(jK), UK.disconnect(), window.removeEventListener("resize", sK), WK(null), null === (KK = rK.current) || void 0 === KK || KK.call(rK, null)
        }
      }), [KK, wK, iK])
    }
  },
  66133: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(7335),
      aK = iK(66142);
    const AK = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: KK => {
        const wK = document.querySelector(pK.p);
        return wK && (0, pK.M)(wK, KK) ? wK : null
      },
      watch: pK.p
    };

    function XK(KK, wK, iK) {
      (0, aK.c)(KK, wK, AK, iK && (KK => {
        iK(null !== KK && (0, pK.W)(KK.part, KK.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);