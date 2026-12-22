export const id = 185;
export const ids = [185];
export const modules = {
  10071: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => MF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(2639),
      ZF = yF(1309),
      pF = yF(1469),
      uF = yF(1824),
      HF = yF(1945),
      NF = yF(2001),
      rF = yF(1936),
      AF = yF(1374),
      CF = yF(4903),
      JF = yF(10077),
      GF = yF(10192),
      eF = yF(7556),
      bF = yF(10194),
      vF = yF(10180),
      QF = yF(1343);

    function MF() {
      var FF;
      const {
        t: LF
      } = (0, pF.H)(), yF = (0, NF.useNavigatePreserveSearch)(), MF = (0, VF.l)(), {
        urlId: wF = ""
      } = (0, VF.s)(), {
        userContext: aF,
        isUserContextUpdating: RF
      } = (0, AF.e)(), [qF, gF] = (0, EF.useState)({
        status: "loading"
      }), [fF, tF] = (0, EF.useState)(0), [XF] = (0, EF.useState)(Date.now);
      (0, EF.useEffect)((() => {
        UF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ZF.e.close({
          gameState: "landingPage"
        })
      }), [MF.key]), (0, EF.useEffect)((() => {
        if (RF) return;
        let FF = !1;
        return gF({
          status: "loading"
        }), CF.b.get(aF, {
          urlId: wF
        }).then((LF => {
          FF || gF({
            status: "loaded",
            profile: LF
          })
        }), (LF => {
          console.warn("Failed to load the profile of a Match history page", LF), FF || gF({
            status: "failed"
          })
        })), () => {
          FF = !0
        }
      }), [wF, aF, RF, fF]);
      const kF = "loaded" !== qF.status || RF ? null : qF.profile,
        PF = null !== (FF = null === kF || void 0 === kF ? void 0 : kF.player.name) && void 0 !== FF ? FF : null,
        nF = null !== PF && aF.getPlayerName().toLowerCase() === PF.toLowerCase(),
        IF = (0, EF.useMemo)((() => null === PF ? null : (0, bF.c)(aF, {
          urlId: wF
        }, nF)), [PF, wF, aF, nF]),
        DF = (0, eF.h)(MF.pathname);
      return (0, QF.jsxs)(GF.e, {
        title: LF("matchHistory:title"),
        owner: null === PF || nF ? null : PF,
        goBack: () => {
          const FF = (0, NF.getPreviousLocation)();
          RF ? (0, NF.navigateToHomePage)() : null === FF || FF.startsWith("/play") ? yF(DF) : yF(-1)
        },
        children: ["failed" === qF.status && (0, QF.jsxs)(GF.c, {
          children: [(0, QF.jsx)(uF.b, {
            name: "face-dizzy"
          }), (0, QF.jsx)("div", {
            children: LF("matchHistory:loadFailed")
          }), (0, QF.jsx)(rF.d, {
            onClick: () => {
              tF(fF + 1)
            },
            children: LF("general:tryAgain")
          })]
        }), "failed" !== qF.status && (null === PF || null === IF) && (0, QF.jsx)(GF.c, {
          children: (0, QF.jsx)(HF.c, {})
        }), null !== PF && null !== IF && (0, QF.jsx)(vF.e, {
          texts: (0, JF.d)(LF, PF, nF),
          source: IF,
          now: XF,
          onOpen: FF => {
            null !== PF && null !== IF && (0, JF.h)({
              name: PF,
              isOwnProfile: nF,
              source: IF,
              start: {
                kind: "match",
                entry: FF
              },
              goTo: yF
            })
          }
        }, `${wF}:${String(nF)}`)]
      })
    }
  },
  10192: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF,
      c: () => HF
    });
    var EF = yF(7540),
      VF = yF(1469),
      UF = yF(1936),
      ZF = yF(7023),
      pF = yF(1343);

    function uF(FF) {
      let {
        title: LF,
        owner: yF,
        goBack: uF,
        children: HF
      } = FF;
      const {
        t: NF
      } = (0, VF.H)();
      return (0, ZF.b)(uF), (0, pF.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, pF.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, pF.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${EF})`
            }
          })
        }), (0, pF.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, pF.jsx)(UF.c, {
            onClick: uF,
            children: NF("general:back")
          })
        }), (0, pF.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, pF.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [LF, null !== yF && (0, pF.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: yF
            })]
          }), HF]
        })]
      })
    }

    function HF(FF) {
      let {
        children: LF
      } = FF;
      return (0, pF.jsx)("div", {
        className: "MatchListPageMessage",
        children: LF
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);