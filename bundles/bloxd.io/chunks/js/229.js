export const id = 229;
export const ids = [229];
export const modules = {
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
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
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
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  66090: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    const xh = 1e3;

    function Vh(hh, bh) {
      const Bh = performance.now() + hh;
      return 0 !== bh && Math.abs(Bh - bh) < xh ? bh : Bh
    }
  },
  66096: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(2706),
      Vh = Bh(66080),
      kh = Bh(1364);

    function Oh(hh) {
      let {
        status: bh,
        cards: Bh
      } = hh;
      const Oh = (0, xh.m)("localPlayerAlive");
      return (0, Vh.k)() ? null : (0, kh.jsxs)(kh.Fragment, {
        children: [bh, Oh && Bh]
      })
    }
  },
  66100: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => lh,
      c: () => ih,
      d: () => mh,
      e: () => Ch
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1835),
      vh = Bh(1546),
      Zh = Bh(7145),
      Rh = Bh(1384),
      nh = Bh(42848),
      oh = Bh(1114),
      Wh = Bh(19),
      Th = Bh(1467),
      Hh = Bh(23),
      th = Bh(66103),
      fh = Bh(66115),
      Xh = Bh(1364);
    const Kh = 10;

    function mh(hh) {
      let {
        waiting: bh,
        waitingFor: Bh,
        startsAt: Vh,
        lead: kh,
        children: Oh
      } = hh;
      const [nh, Th] = (0, xh.useState)(null), [Kh, mh] = (0, xh.useState)(null), {
        isTouchScreen: lh
      } = (0, Wh.m)(["isTouchScreen"]), Ch = (0, oh.k)(Rh.s) && lh, {
        top: ih,
        belowToasts: Yh
      } = (0, Zh.Y)(nh, Kh, !1, Ch);
      (0, th.b)(Ch ? null : nh, ih);
      const Qh = null === Yh ? ih : Math.max(null !== ih && void 0 !== ih ? ih : 0, Yh);
      return (0, xh.useLayoutEffect)((() => {
        Hh.i.OW(fh.b)
      }), [Qh]), (0, Xh.jsx)("div", {
        ref: mh,
        className: "LobbyStatusContainer",
        style: null === Qh ? void 0 : {
          top: Qh
        },
        children: (0, Xh.jsxs)("div", {
          ref: Th,
          className: "LobbyStatus",
          children: [(0, Xh.jsx)(wh, {
            waiting: bh,
            waitingFor: Bh,
            startsAt: Vh,
            lead: kh
          }), void 0 !== Oh && (0, Xh.jsx)(vh.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Oh
          })]
        })
      })
    }

    function wh(hh) {
      let {
        waiting: bh,
        waitingFor: Bh,
        startsAt: xh,
        lead: Vh
      } = hh;
      const {
        t: Oh
      } = (0, Th.D)(), Zh = (0, nh.i)(bh ? 0 : xh);
      return (0, Xh.jsxs)(vh.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Vh && (0, Xh.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Vh
        }), bh && (0, Xh.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Bh ? Oh("clientGameLobby:waiting") : Oh(1 === Bh ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Bh
          })
        }), !bh && (0, Xh.jsxs)(Xh.Fragment, {
          children: [(0, Xh.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Oh("clientGameLobby:startingIn")
          }), (0, Xh.jsx)("span", {
            className: kh()("LobbyCountdownTime", {
              Soon: Zh < Kh
            }),
            children: (0, nh.d)(Zh)
          })]
        })]
      })
    }

    function lh(hh) {
      let {
        count: bh,
        cap: Bh,
        mine: xh,
        style: Vh,
        label: Oh,
        className: vh,
        title: Zh
      } = hh;
      const {
        t: Rh
      } = (0, Th.D)();
      return (0, Xh.jsxs)("span", {
        className: kh()("LobbyPad", vh, {
          Mine: xh,
          Full: bh >= Bh
        }),
        style: Vh,
        title: Zh,
        children: [Oh, (0, Xh.jsx)("span", {
          className: "LobbyPadCount",
          children: Rh("clientGameLobby:teamCount", {
            count: bh,
            cap: Bh
          })
        })]
      })
    }

    function Ch(hh) {
      let {
        onPad: bh
      } = hh;
      const {
        t: Bh
      } = (0, Th.D)(), {
        isTouchScreen: xh
      } = (0, Wh.m)(["isTouchScreen"]);
      return (0, Xh.jsx)("span", {
        className: "LobbyTeamHint",
        children: Bh(xh ? "clientGameLobby:teamHintTouch" : bh ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function ih(hh) {
      let {
        count: bh,
        max: Bh
      } = hh;
      const {
        t: xh
      } = (0, Th.D)();
      return (0, Xh.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Xh.jsx)(Oh.b, {
          name: "user-group"
        }), xh("clientGameLobby:players", {
          count: bh,
          max: Bh
        })]
      })
    }
  },
  66115: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      c: () => Kh
    });
    var xh = Bh(52),
      Vh = Bh(5002),
      kh = Bh(2811),
      Oh = Bh(6915),
      vh = Bh(7145),
      Zh = Bh(1384),
      Rh = Bh(23);
    const nh = "lobbyStatusMoved",
      oh = 4,
      Wh = 1e3,
      Th = [".LobbyStatus"],
      Hh = [...Th, ".ChatIconWrapper", ".ChatInputWrapper"],
      th = [...Hh, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fh = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Xh = [...fh, ".HotBarContainer.Touch .TouchInventoryKey"];

    function Kh(hh, bh) {
      const [Bh, Kh] = (0, xh.useState)(null), mh = (0, xh.useRef)(!1);
      mh.current = null !== Bh;
      const wh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => {
        if (!hh) return;
        let Bh = !1;
        const xh = () => {
          const bh = document.querySelector(vh.p);
          return mh.current && null !== bh && (0, vh.S)(bh, hh.getBoundingClientRect(), oh)
        };
        let lh = [];
        const Ch = () => {
          var Vh;
          lh = (0, vh.L)(Qh, lh, [...document.querySelectorAll(`${vh.l}, ${vh.p}`)]);
          const Oh = hh.getBoundingClientRect(),
            Rh = hh => [...document.querySelectorAll(hh.join(","))].flatMap((hh => {
              const bh = hh.getBoundingClientRect(),
                Bh = (bh.left + bh.right) / 2,
                xh = (0, kh.c)(hh) && !hh.closest(".HudPreviewStage");
              return bh.width > 0 && bh.height > 0 && Bh > Oh.left && Bh < Oh.right && xh ? [bh] : []
            })),
            nh = bh && matchMedia("(orientation: portrait)").matches,
            Wh = bh && ((0, Zh.s)(window.innerWidth, window.innerHeight) || matchMedia(Zh.e).matches);
          let mh = nh ? Hh : Th;
          Wh && (mh = th);
          let wh = null !== (Vh = (() => {
            const hh = document.querySelector(vh.p),
              bh = hh && (0, vh.Q)(hh);
            return Bh = null !== bh && (Bh || xh()), Bh ? bh : null
          })()) && void 0 !== Vh ? Vh : 0;
          for (const hh of Rh(mh)) wh = Math.max(wh, hh.bottom);
          let Ch = nh && !Wh ? window.innerHeight / 2 : window.innerHeight;
          for (const hh of Rh(Wh ? fh : Xh)) Ch = Math.min(Ch, hh.top);
          const ih = {
            top: wh + oh,
            bottom: Math.max(wh + oh, Ch - oh)
          };
          Kh((hh => (null === hh || void 0 === hh ? void 0 : hh.top) === ih.top && hh.bottom === ih.bottom ? hh : ih))
        };
        let ih = 0;
        const Yh = () => {
            cancelAnimationFrame(ih), ih = requestAnimationFrame(Ch)
          },
          Qh = new ResizeObserver(Yh);
        Ch(), wh.current = () => {
          !Bh && xh() && Ch()
        };
        const Lh = setInterval(Ch, Wh);
        window.addEventListener("resize", Yh);
        const ph = [(0, Rh.m)(Vh.i, Yh), (0, Rh.m)(Oh.c, Yh), (0, Rh.m)(nh, Yh), (0, Rh.m)(vh.d, Yh)];
        return () => {
          wh.current = null, Qh.disconnect(), clearInterval(Lh), cancelAnimationFrame(ih), window.removeEventListener("resize", Yh);
          for (const hh of ph) hh()
        }
      }), [hh, bh]), (0, xh.useLayoutEffect)((() => {
        var hh;
        null === (hh = wh.current) || void 0 === hh || hh.call(wh)
      }), [Bh]), Bh
    }
  },
  66080: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      h: () => fh,
      i: () => th,
      j: () => Th,
      k: () => Hh,
      o: () => oh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2706),
      vh = Bh(3636),
      Zh = Bh(1546),
      Rh = Bh(1526),
      nh = Bh(1364);

    function oh() {
      const hh = (0, Oh.m)("hiddenPlayerNames");
      return (0, xh.useCallback)((bh => "" === bh ? "" : (0, Rh.f)(bh, hh)), [hh])
    }

    function Wh(hh) {
      var bh;
      let {
        playerId: Bh
      } = hh;
      const xh = null === (bh = (0, Oh.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.cosmetics;
      return (0, nh.jsx)(vh.e, {
        cosmetics: null !== xh && void 0 !== xh ? xh : {}
      })
    }

    function Th() {
      return (0, Oh.j)("players", (hh => hh.localId))
    }

    function Hh() {
      return (0, Oh.j)("connectedGame", (hh => hh.replay))
    }

    function th(hh) {
      let {
        icon: bh,
        value: Bh,
        label: xh,
        gold: Vh = !1,
        surface: Oh
      } = hh;
      return (0, nh.jsxs)(Zh.c, {
        level: 2,
        surface: Oh,
        className: "MatchStat",
        children: [(0, nh.jsxs)("b", {
          className: kh()("FullyFancyText", {
            Gold: Vh
          }),
          children: [bh, Bh]
        }), (0, nh.jsx)("span", {
          className: "SmallTextBold",
          children: xh
        })]
      })
    }

    function fh(hh) {
      let {
        children: bh
      } = hh;
      return (0, nh.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: bh
      })
    }
  },
  66107: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(7145),
      kh = Bh(23),
      Oh = Bh(2374);

    function vh(hh, bh, Bh, vh) {
      const Zh = (0, xh.useRef)(vh);
      Zh.current = vh, (0, xh.useLayoutEffect)((() => {
        if (!hh) return;
        const {
          offsetVar: bh,
          gapRem: xh,
          find: vh,
          watch: Rh
        } = Bh, nh = hh => {
          const Bh = null === hh ? "" : `${hh}px`;
          document.body.style.getPropertyValue(bh) !== Bh && (document.body.style.setProperty(bh, Bh), kh.i.OW(Vh.d))
        }, oh = new ResizeObserver((() => {
          Th()
        }));
        oh.observe(hh);
        let Wh = [];
        const Th = () => {
          var bh;
          (() => {
            const hh = [Vh.l, ...void 0 === Rh ? [] : [Rh]].map((hh => document.querySelector(hh))).filter((hh => null !== hh));
            Wh = (0, Vh.L)(oh, Wh, hh)
          })();
          const Bh = hh.getBoundingClientRect(),
            kh = vh(Bh);
          if (null === (bh = Zh.current) || void 0 === bh || bh.call(Zh, kh ? {
              part: kh,
              rect: Bh
            } : null), !kh) return void nh(null);
          const Th = xh * (0, Oh.getRemInPx)(),
            Hh = kh.getBoundingClientRect().top - parseFloat(getComputedStyle(kh).marginTop);
          nh(Math.max(Math.ceil(Th), Math.ceil(Bh.bottom + Vh.w - Hh)))
        };
        Th(), window.addEventListener("resize", Th);
        const Hh = setInterval(Th, Vh.c);
        return () => {
          var hh;
          clearInterval(Hh), oh.disconnect(), window.removeEventListener("resize", Th), nh(null), null === (hh = Zh.current) || void 0 === hh || hh.call(Zh, null)
        }
      }), [hh, bh, Bh])
    }
  },
  66103: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(7145),
      Vh = Bh(66107);
    const kh = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: hh => {
        const bh = document.querySelector(xh.p);
        return bh && (0, xh.M)(bh, hh) ? bh : null
      },
      watch: xh.p
    };

    function Oh(hh, bh, Bh) {
      (0, Vh.e)(hh, bh, kh, Bh && (hh => {
        Bh(null !== hh && (0, xh.U)(hh.part, hh.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);