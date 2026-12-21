export const id = 213;
export const ids = [213];
export const modules = {
  41932: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => oE,
      i: () => LE,
      k: () => TE,
      m: () => cE,
      q: () => JE,
      t: () => PE
    });
    var uE = XE(38813),
      OE = XE(4274),
      pE = XE(4277),
      lE = XE(12529),
      UE = XE(1979),
      DE = XE(6676),
      qE = XE(86),
      CE = XE(105),
      IE = XE(1412);

    function cE() {
      var EE;
      return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
        children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
      })
    }

    function LE(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      (0, UE.f)(OE.g, (0, OE.C)());
      const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
      return (0, qE.useEffect)((() => {
        var EE;
        XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
      }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
        showing: XE,
        globallyUniqueKey: "clientGameMenu",
        children: null === DE || void 0 === DE ? void 0 : DE.content
      })
    }
    const ME = new Map;

    function eE(EE) {
      let mE = ME.get(EE);
      return mE || (mE = new DE.b, ME.set(EE, mE)), mE
    }

    function AE(EE) {
      let {
        placement: mE = "bottom"
      } = EE;
      const XE = (0, qE.useRef)(null);
      return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
        ref: XE,
        id: `clientGameHud-${mE}`,
        style: {
          display: "contents"
        }
      })
    }

    function PE(EE) {
      return (0, DE.d)(eE(EE))
    }

    function oE(EE) {
      let {
        children: mE,
        placement: XE = "bottom"
      } = EE;
      const uE = PE(XE);
      return uE ? (0, CE.createPortal)(mE, uE) : null
    }
    const JE = new DE.b;

    function TE() {
      const EE = (0, DE.d)(JE);
      return (0, IE.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === EE ? void 0 : {
          "--top-hud-floor": `${EE}px`
        },
        children: (0, IE.jsx)(AE, {
          placement: "topCentre"
        })
      })
    }
  },
  41962: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => OE,
      f: () => pE
    });
    var uE = XE(86);

    function OE(EE) {
      return UE(EE, DE)
    }

    function pE(EE) {
      return UE(EE, qE)
    }

    function lE(EE) {
      return `${Math.floor(EE/60)}:${String(EE%60).padStart(2,"0")}`
    }

    function UE(EE, mE) {
      const [, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        if (0 === EE) return;
        const uE = window.setInterval((() => {
          const uE = mE(EE);
          XE((mE => (null === mE || void 0 === mE ? void 0 : mE.endsAt) === EE && mE.value === uE ? mE : {
            endsAt: EE,
            value: uE
          }))
        }), 250);
        return () => {
          window.clearInterval(uE)
        }
      }), [EE, mE]), mE(EE)
    }

    function DE(EE) {
      return (EE - performance.now()) / 1e3
    }

    function qE(EE) {
      return Math.max(0, Math.ceil(DE(EE)))
    }
  },
  12529: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      h: () => OE
    });
    let uE = null;
    const OE = function(EE) {
        const mE = {
          cycle: EE,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return uE = mE, () => {
          uE === mE && (uE = null)
        }
      },
      pE = () => {
        var EE;
        return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
      }
  },
  64500: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    const uE = 1e3;

    function OE(EE, mE) {
      const XE = performance.now() + EE;
      return 0 !== mE && Math.abs(XE - mE) < uE ? mE : XE
    }
  },
  64507: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(2682),
      OE = XE(64488),
      pE = XE(1412);

    function lE(EE) {
      let {
        status: mE,
        cards: XE
      } = EE;
      const lE = (0, uE.k)("localPlayerAlive");
      return (0, OE.k)() ? null : (0, pE.jsxs)(pE.Fragment, {
        children: [mE, lE && XE]
      })
    }
  },
  64512: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => yE,
      d: () => HE,
      e: () => JE,
      i: () => bE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1897),
      UE = XE(1607),
      DE = XE(12805),
      qE = XE(1433),
      CE = XE(41962),
      IE = XE(1184),
      cE = XE(25),
      LE = XE(1530),
      ME = XE(33),
      eE = XE(64514),
      AE = XE(64522),
      PE = XE(1412);
    const oE = 10;

    function JE(EE) {
      let {
        waiting: mE,
        waitingFor: XE,
        startsAt: OE,
        lead: pE,
        children: lE
      } = EE;
      const [CE, LE] = (0, uE.useState)(null), [oE, JE] = (0, uE.useState)(null), {
        isTouchScreen: yE
      } = (0, cE.m)(["isTouchScreen"]), bE = (0, IE.q)(qE.r) && yE, {
        top: HE,
        belowToasts: hE
      } = (0, DE.M)(CE, oE, !1, bE);
      (0, eE.c)(bE ? null : CE, HE);
      const jE = null === hE ? HE : Math.max(null !== HE && void 0 !== HE ? HE : 0, hE);
      return (0, uE.useLayoutEffect)((() => {
        ME.n.DI(AE.b)
      }), [jE]), (0, PE.jsx)("div", {
        ref: JE,
        className: "LobbyStatusContainer",
        style: null === jE ? void 0 : {
          top: jE
        },
        children: (0, PE.jsxs)("div", {
          ref: LE,
          className: "LobbyStatus",
          children: [(0, PE.jsx)(TE, {
            waiting: mE,
            waitingFor: XE,
            startsAt: OE,
            lead: pE
          }), void 0 !== lE && (0, PE.jsx)(UE.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: lE
          })]
        })
      })
    }

    function TE(EE) {
      let {
        waiting: mE,
        waitingFor: XE,
        startsAt: uE,
        lead: OE
      } = EE;
      const {
        t: lE
      } = (0, LE.F)(), DE = (0, CE.f)(mE ? 0 : uE);
      return (0, PE.jsxs)(UE.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== OE && (0, PE.jsx)("span", {
          className: "LobbyCountdownLead",
          children: OE
        }), mE && (0, PE.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === XE ? lE("clientGameLobby:waiting") : lE(1 === XE ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: XE
          })
        }), !mE && (0, PE.jsxs)(PE.Fragment, {
          children: [(0, PE.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: lE("clientGameLobby:startingIn")
          }), (0, PE.jsx)("span", {
            className: pE()("LobbyCountdownTime", {
              Soon: DE < oE
            }),
            children: (0, CE.c)(DE)
          })]
        })]
      })
    }

    function yE(EE) {
      let {
        count: mE,
        cap: XE,
        mine: uE,
        style: OE,
        label: lE,
        className: UE,
        title: DE
      } = EE;
      const {
        t: qE
      } = (0, LE.F)();
      return (0, PE.jsxs)("span", {
        className: pE()("LobbyPad", UE, {
          Mine: uE,
          Full: mE >= XE
        }),
        style: OE,
        title: DE,
        children: [lE, (0, PE.jsx)("span", {
          className: "LobbyPadCount",
          children: qE("clientGameLobby:teamCount", {
            count: mE,
            cap: XE
          })
        })]
      })
    }

    function bE(EE) {
      let {
        onPad: mE
      } = EE;
      const {
        t: XE
      } = (0, LE.F)(), {
        isTouchScreen: uE
      } = (0, cE.m)(["isTouchScreen"]);
      return (0, PE.jsx)("span", {
        className: "LobbyTeamHint",
        children: XE(uE ? "clientGameLobby:teamHintTouch" : mE ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function HE(EE) {
      let {
        count: mE,
        max: XE
      } = EE;
      const {
        t: uE
      } = (0, LE.F)();
      return (0, PE.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, PE.jsx)(lE.d, {
          name: "user-group"
        }), uE("clientGameLobby:players", {
          count: mE,
          max: XE
        })]
      })
    }
  },
  64522: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      f: () => PE
    });
    var uE = XE(86),
      OE = XE(4396),
      pE = XE(2795),
      lE = XE(6448),
      UE = XE(1433),
      DE = XE(33);
    const qE = "lobbyStatusMoved",
      CE = 4,
      IE = 1e3,
      cE = [".LobbyStatus"],
      LE = [...cE, ".ChatIconWrapper", ".ChatInputWrapper"],
      ME = [...LE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      eE = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      AE = [...eE, ".HotBarContainer.Touch .TouchInventoryKey"];

    function PE(EE, mE) {
      const [XE, PE] = (0, uE.useState)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const XE = () => {
          const XE = EE.getBoundingClientRect(),
            uE = EE => [...document.querySelectorAll(EE.join(","))].flatMap((EE => {
              const mE = EE.getBoundingClientRect(),
                uE = (mE.left + mE.right) / 2,
                OE = (0, pE.d)(EE) && !EE.closest(".HudPreviewStage");
              return mE.width > 0 && mE.height > 0 && uE > XE.left && uE < XE.right && OE ? [mE] : []
            })),
            OE = mE && matchMedia("(orientation: portrait)").matches,
            lE = mE && ((0, UE.r)(window.innerWidth, window.innerHeight) || matchMedia(UE.c).matches);
          let DE = OE ? LE : cE;
          lE && (DE = ME);
          let qE = 0;
          for (const EE of uE(DE)) qE = Math.max(qE, EE.bottom);
          let IE = OE && !lE ? window.innerHeight / 2 : window.innerHeight;
          for (const EE of uE(lE ? eE : AE)) IE = Math.min(IE, EE.top);
          const oE = {
            top: qE + CE,
            bottom: Math.max(qE + CE, IE - CE)
          };
          PE((EE => (null === EE || void 0 === EE ? void 0 : EE.top) === oE.top && EE.bottom === oE.bottom ? EE : oE))
        };
        let uE = 0;
        const oE = () => {
          cancelAnimationFrame(uE), uE = requestAnimationFrame(XE)
        };
        XE();
        const JE = setInterval(XE, IE);
        window.addEventListener("resize", oE);
        const TE = [(0, DE.q)(OE.d, oE), (0, DE.q)(lE.e, oE), (0, DE.q)(qE, oE)];
        return () => {
          clearInterval(JE), cancelAnimationFrame(uE), window.removeEventListener("resize", oE);
          for (const EE of TE) EE()
        }
      }), [EE, mE]), XE
    }
  },
  64488: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      f: () => AE,
      h: () => eE,
      i: () => LE,
      k: () => ME,
      l: () => IE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(2682),
      UE = XE(4206),
      DE = XE(1607),
      qE = XE(1593),
      CE = XE(1412);

    function IE() {
      const EE = (0, lE.k)("hiddenPlayerNames");
      return (0, uE.useCallback)((mE => "" === mE ? "" : (0, qE.f)(mE, EE)), [EE])
    }

    function cE(EE) {
      var mE;
      let {
        playerId: XE
      } = EE;
      const uE = null === (mE = (0, lE.k)("players").byId[XE]) || void 0 === mE ? void 0 : mE.cosmetics;
      return (0, CE.jsx)(UE.e, {
        cosmetics: null !== uE && void 0 !== uE ? uE : {}
      })
    }

    function LE() {
      return (0, lE.j)("players", (EE => EE.localId))
    }

    function ME() {
      return (0, lE.j)("connectedGame", (EE => EE.replay))
    }

    function eE(EE) {
      let {
        icon: mE,
        value: XE,
        label: uE,
        gold: OE = !1,
        surface: lE
      } = EE;
      return (0, CE.jsxs)(DE.e, {
        level: 2,
        surface: lE,
        className: "MatchStat",
        children: [(0, CE.jsxs)("b", {
          className: pE()("FullyFancyText", {
            Gold: OE
          }),
          children: [mE, XE]
        }), (0, CE.jsx)("span", {
          className: "SmallTextBold",
          children: uE
        })]
      })
    }

    function AE(EE) {
      let {
        children: mE
      } = EE;
      return (0, CE.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: mE
      })
    }
  },
  64519: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(86),
      OE = XE(12805),
      pE = XE(33),
      lE = XE(2391);

    function UE(EE, mE, XE, UE) {
      const DE = (0, uE.useRef)(UE);
      DE.current = UE, (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const {
          offsetVar: mE,
          gapRem: uE,
          find: UE,
          watch: qE
        } = XE, CE = EE => {
          const XE = null === EE ? "" : `${EE}px`;
          document.body.style.getPropertyValue(mE) !== XE && (document.body.style.setProperty(mE, XE), pE.n.DI(OE.g))
        }, IE = new ResizeObserver((() => {
          LE()
        }));
        IE.observe(EE);
        let cE = [];
        const LE = () => {
          var mE;
          (() => {
            const EE = [OE.m, ...void 0 === qE ? [] : [qE]].map((EE => document.querySelector(EE))).filter((EE => null !== EE));
            cE = (0, OE.C)(IE, cE, EE)
          })();
          const XE = EE.getBoundingClientRect(),
            pE = UE(XE);
          if (null === (mE = DE.current) || void 0 === mE || mE.call(DE, pE ? {
              part: pE,
              rect: XE
            } : null), !pE) return void CE(null);
          const LE = uE * (0, lE.getRemInPx)(),
            ME = pE.getBoundingClientRect().top - parseFloat(getComputedStyle(pE).marginTop);
          CE(Math.max(Math.ceil(LE), Math.ceil(XE.bottom + OE.r - ME)))
        };
        LE(), window.addEventListener("resize", LE);
        const ME = setInterval(LE, OE.c);
        return () => {
          var EE;
          clearInterval(ME), IE.disconnect(), window.removeEventListener("resize", LE), CE(null), null === (EE = DE.current) || void 0 === EE || EE.call(DE, null)
        }
      }), [EE, mE, XE])
    }
  },
  64514: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(12805),
      OE = XE(64519);
    const pE = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: EE => {
        const mE = document.querySelector(uE.o);
        return mE && (0, uE.E)(mE, EE) ? mE : null
      },
      watch: uE.o
    };

    function lE(EE, mE, XE) {
      (0, OE.e)(EE, mE, pE, XE && (EE => {
        XE(null !== EE && (0, uE.F)(EE.part, EE.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);