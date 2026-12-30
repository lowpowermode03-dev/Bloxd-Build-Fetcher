export const id = 229;
export const ids = [229];
export const modules = {
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  42896: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => Kw,
      l: () => ow
    });
    var sw = xw(66);

    function Kw(ww) {
      return Ow(ww, Ww)
    }

    function ow(ww) {
      return Ow(ww, Sw)
    }

    function vw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function Ow(ww, dw) {
      const [, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if (0 === ww) return;
        const sw = window.setInterval((() => {
          const sw = dw(ww);
          xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
            endsAt: ww,
            value: sw
          }))
        }), 250);
        return () => {
          window.clearInterval(sw)
        }
      }), [ww, dw]), dw(ww)
    }

    function Ww(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Sw(ww) {
      return Math.max(0, Math.ceil(Ww(ww)))
    }
  },
  13466: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      f: () => Kw
    });
    let sw = null;
    const Kw = function(ww) {
        const dw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return sw = dw, () => {
          sw === dw && (sw = null)
        }
      },
      ow = () => {
        var ww;
        return null !== (ww = sw) && void 0 !== ww && ww.canCycle() ? sw.cycle : null
      }
  },
  65709: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    const sw = 1e3;

    function Kw(ww, dw) {
      const xw = performance.now() + ww;
      return 0 !== dw && Math.abs(xw - dw) < sw ? dw : xw
    }
  },
  65711: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(2877),
      Kw = xw(65698),
      ow = xw(1446);

    function vw(ww) {
      let {
        status: dw,
        cards: xw
      } = ww;
      const vw = (0, sw.k)("localPlayerAlive");
      return (0, Kw.n)() ? null : (0, ow.jsxs)(ow.Fragment, {
        children: [dw, vw && xw]
      })
    }
  },
  65716: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Nw,
      i: () => yw,
      k: () => Vw,
      n: () => Pw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1943),
      Ow = xw(1649),
      Ww = xw(7265),
      Sw = xw(1470),
      Cw = xw(42896),
      Hw = xw(1189),
      bw = xw(14),
      mw = xw(1567),
      Dw = xw(17),
      Yw = xw(65718),
      tw = xw(65725),
      Mw = xw(1446);
    const nw = 10;

    function Vw(ww) {
      let {
        waiting: dw,
        waitingFor: xw,
        startsAt: Kw,
        lead: ow,
        children: vw
      } = ww;
      const [Cw, mw] = (0, sw.useState)(null), [nw, Vw] = (0, sw.useState)(null), {
        isTouchScreen: Nw
      } = (0, bw.o)(["isTouchScreen"]), Pw = (0, Hw.j)(Sw.l) && Nw, {
        top: yw,
        belowToasts: Ew
      } = (0, Ww._)(Cw, nw, !1, Pw);
      (0, Yw.e)(Pw ? null : Cw, yw);
      const fw = null === Ew ? yw : Math.max(null !== yw && void 0 !== yw ? yw : 0, Ew);
      return (0, sw.useLayoutEffect)((() => {
        Dw.m.Mb(tw.e)
      }), [fw]), (0, Mw.jsx)("div", {
        ref: Vw,
        className: "LobbyStatusContainer",
        style: null === fw ? void 0 : {
          top: fw
        },
        children: (0, Mw.jsxs)("div", {
          ref: mw,
          className: "LobbyStatus",
          children: [(0, Mw.jsx)(Iw, {
            waiting: dw,
            waitingFor: xw,
            startsAt: Kw,
            lead: ow
          }), void 0 !== vw && (0, Mw.jsx)(Ow.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: vw
          })]
        })
      })
    }

    function Iw(ww) {
      let {
        waiting: dw,
        waitingFor: xw,
        startsAt: sw,
        lead: Kw
      } = ww;
      const {
        t: vw
      } = (0, mw.I)(), Ww = (0, Cw.l)(dw ? 0 : sw);
      return (0, Mw.jsxs)(Ow.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Kw && (0, Mw.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Kw
        }), dw && (0, Mw.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === xw ? vw("clientGameLobby:waiting") : vw(1 === xw ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: xw
          })
        }), !dw && (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: vw("clientGameLobby:startingIn")
          }), (0, Mw.jsx)("span", {
            className: ow()("LobbyCountdownTime", {
              Soon: Ww < nw
            }),
            children: (0, Cw.d)(Ww)
          })]
        })]
      })
    }

    function Nw(ww) {
      let {
        count: dw,
        cap: xw,
        mine: sw,
        style: Kw,
        label: vw,
        className: Ow,
        title: Ww
      } = ww;
      const {
        t: Sw
      } = (0, mw.I)();
      return (0, Mw.jsxs)("span", {
        className: ow()("LobbyPad", Ow, {
          Mine: sw,
          Full: dw >= xw
        }),
        style: Kw,
        title: Ww,
        children: [vw, (0, Mw.jsx)("span", {
          className: "LobbyPadCount",
          children: Sw("clientGameLobby:teamCount", {
            count: dw,
            cap: xw
          })
        })]
      })
    }

    function Pw(ww) {
      let {
        onPad: dw
      } = ww;
      const {
        t: xw
      } = (0, mw.I)(), {
        isTouchScreen: sw
      } = (0, bw.o)(["isTouchScreen"]);
      return (0, Mw.jsx)("span", {
        className: "LobbyTeamHint",
        children: xw(sw ? "clientGameLobby:teamHintTouch" : dw ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function yw(ww) {
      let {
        count: dw,
        max: xw
      } = ww;
      const {
        t: sw
      } = (0, mw.I)();
      return (0, Mw.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Mw.jsx)(vw.b, {
          name: "user-group"
        }), sw("clientGameLobby:players", {
          count: dw,
          max: xw
        })]
      })
    }
  },
  65725: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      f: () => nw
    });
    var sw = xw(66),
      Kw = xw(5132),
      ow = xw(3009),
      vw = xw(6990),
      Ow = xw(7265),
      Ww = xw(1470),
      Sw = xw(17);
    const Cw = "lobbyStatusMoved",
      Hw = 4,
      bw = 1e3,
      mw = [".LobbyStatus"],
      Dw = [...mw, ".ChatIconWrapper", ".ChatInputWrapper"],
      Yw = [...Dw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      tw = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Mw = [...tw, ".HotBarContainer.Touch .TouchInventoryKey"];

    function nw(ww, dw) {
      const [xw, nw] = (0, sw.useState)(null), Vw = (0, sw.useRef)(!1);
      Vw.current = null !== xw;
      const Iw = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => {
        if (!ww) return;
        let xw = !1;
        const sw = () => {
          const dw = document.querySelector(Ow.p);
          return Vw.current && null !== dw && (0, Ow.S)(dw, ww.getBoundingClientRect(), Hw)
        };
        let Nw = [];
        const Pw = () => {
          var Kw;
          Nw = (0, Ow.J)(fw, Nw, [...document.querySelectorAll(`${Ow.l}, ${Ow.p}`)]);
          const vw = ww.getBoundingClientRect(),
            Sw = ww => [...document.querySelectorAll(ww.join(","))].flatMap((ww => {
              const dw = ww.getBoundingClientRect(),
                xw = (dw.left + dw.right) / 2,
                sw = (0, ow.e)(ww) && !ww.closest(".HudPreviewStage");
              return dw.width > 0 && dw.height > 0 && xw > vw.left && xw < vw.right && sw ? [dw] : []
            })),
            Cw = dw && matchMedia("(orientation: portrait)").matches,
            bw = dw && ((0, Ww.l)(window.innerWidth, window.innerHeight) || matchMedia(Ww.b).matches);
          let Vw = Cw ? Dw : mw;
          bw && (Vw = Yw);
          let Iw = null !== (Kw = (() => {
            const ww = document.querySelector(Ow.p),
              dw = ww && (0, Ow.O)(ww);
            return xw = null !== dw && (xw || sw()), xw ? dw : null
          })()) && void 0 !== Kw ? Kw : 0;
          for (const ww of Sw(Vw)) Iw = Math.max(Iw, ww.bottom);
          let Pw = Cw && !bw ? window.innerHeight / 2 : window.innerHeight;
          for (const ww of Sw(bw ? tw : Mw)) Pw = Math.min(Pw, ww.top);
          const yw = {
            top: Iw + Hw,
            bottom: Math.max(Iw + Hw, Pw - Hw)
          };
          nw((ww => (null === ww || void 0 === ww ? void 0 : ww.top) === yw.top && ww.bottom === yw.bottom ? ww : yw))
        };
        let yw = 0;
        const Ew = () => {
            cancelAnimationFrame(yw), yw = requestAnimationFrame(Pw)
          },
          fw = new ResizeObserver(Ew);
        Pw(), Iw.current = () => {
          !xw && sw() && Pw()
        };
        const Jw = setInterval(Pw, bw);
        window.addEventListener("resize", Ew);
        const pw = [(0, Sw.q)(Kw.d, Ew), (0, Sw.q)(vw.b, Ew), (0, Sw.q)(Cw, Ew), (0, Sw.q)(Ow.e, Ew)];
        return () => {
          Iw.current = null, fw.disconnect(), clearInterval(Jw), cancelAnimationFrame(yw), window.removeEventListener("resize", Ew);
          for (const ww of pw) ww()
        }
      }), [ww, dw]), (0, sw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Iw.current) || void 0 === ww || ww.call(Iw)
      }), [xw]), xw
    }
  },
  65698: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => tw,
      i: () => Yw,
      j: () => mw,
      n: () => Dw,
      r: () => Hw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2877),
      Ow = xw(3765),
      Ww = xw(1649),
      Sw = xw(1631),
      Cw = xw(1446);

    function Hw() {
      const ww = (0, vw.k)("hiddenPlayerNames");
      return (0, sw.useCallback)((dw => "" === dw ? "" : (0, Sw.g)(dw, ww)), [ww])
    }

    function bw(ww) {
      var dw;
      let {
        playerId: xw
      } = ww;
      const sw = null === (dw = (0, vw.k)("players").byId[xw]) || void 0 === dw ? void 0 : dw.cosmetics;
      return (0, Cw.jsx)(Ow.e, {
        cosmetics: null !== sw && void 0 !== sw ? sw : {}
      })
    }

    function mw() {
      return (0, vw.j)("players", (ww => ww.localId))
    }

    function Dw() {
      return (0, vw.j)("connectedGame", (ww => ww.replay))
    }

    function Yw(ww) {
      let {
        icon: dw,
        value: xw,
        label: sw,
        gold: Kw = !1,
        surface: vw
      } = ww;
      return (0, Cw.jsxs)(Ww.e, {
        level: 2,
        surface: vw,
        className: "MatchStat",
        children: [(0, Cw.jsxs)("b", {
          className: ow()("FullyFancyText", {
            Gold: Kw
          }),
          children: [dw, xw]
        }), (0, Cw.jsx)("span", {
          className: "SmallTextBold",
          children: sw
        })]
      })
    }

    function tw(ww) {
      let {
        children: dw
      } = ww;
      return (0, Cw.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: dw
      })
    }
  },
  65721: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(66),
      Kw = xw(7265),
      ow = xw(17),
      vw = xw(2579);

    function Ow(ww, dw, xw, Ow) {
      const Ww = (0, sw.useRef)(Ow);
      Ww.current = Ow, (0, sw.useLayoutEffect)((() => {
        if (!ww) return;
        const {
          offsetVar: dw,
          gapRem: sw,
          find: Ow,
          watch: Sw
        } = xw, Cw = ww => {
          const xw = null === ww ? "" : `${ww}px`;
          document.body.style.getPropertyValue(dw) !== xw && (document.body.style.setProperty(dw, xw), ow.m.Mb(Kw.e))
        }, Hw = new ResizeObserver((() => {
          mw()
        }));
        Hw.observe(ww);
        let bw = [];
        const mw = () => {
          var dw;
          (() => {
            const ww = [Kw.l, ...void 0 === Sw ? [] : [Sw]].map((ww => document.querySelector(ww))).filter((ww => null !== ww));
            bw = (0, Kw.J)(Hw, bw, ww)
          })();
          const xw = ww.getBoundingClientRect(),
            ow = Ow(xw);
          if (null === (dw = Ww.current) || void 0 === dw || dw.call(Ww, ow ? {
              part: ow,
              rect: xw
            } : null), !ow) return void Cw(null);
          const mw = sw * (0, vw.getRemInPx)(),
            Dw = ow.getBoundingClientRect().top - parseFloat(getComputedStyle(ow).marginTop);
          Cw(Math.max(Math.ceil(mw), Math.ceil(xw.bottom + Kw.x - Dw)))
        };
        mw(), window.addEventListener("resize", mw);
        const Dw = setInterval(mw, Kw.b);
        return () => {
          var ww;
          clearInterval(Dw), Hw.disconnect(), window.removeEventListener("resize", mw), Cw(null), null === (ww = Ww.current) || void 0 === ww || ww.call(Ww, null)
        }
      }), [ww, dw, xw])
    }
  },
  65718: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(7265),
      Kw = xw(65721);
    const ow = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ww => {
        const dw = document.querySelector(sw.p);
        return dw && (0, sw.K)(dw, ww) ? dw : null
      },
      watch: sw.p
    };

    function vw(ww, dw, xw) {
      (0, Kw.c)(ww, dw, ow, xw && (ww => {
        xw(null !== ww && (0, sw.U)(ww.part, ww.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);