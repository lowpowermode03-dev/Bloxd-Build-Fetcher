export const id = 189;
export const ids = [189];
export const modules = {
  10981: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => TU
    });
    var EU = aU(76),
      cU = aU(2082),
      XU = aU(2760),
      dU = aU(1428),
      HU = aU(1609),
      sU = aU(2027),
      hU = aU(2071),
      DU = aU(8121),
      vU = aU(1482),
      AU = aU(3855),
      nU = aU(10985),
      MU = aU(11106),
      KU = aU(8118),
      VU = aU(11108),
      bU = aU(3945),
      CU = aU(11095),
      rU = aU(1455);

    function TU() {
      var UU;
      const {
        t: pU
      } = (0, HU.J)(), aU = (0, hU.useNavigatePreserveSearch)(), TU = (0, cU.u)(), {
        urlId: fU = ""
      } = (0, cU.B)(), {
        userContext: WU,
        isUserContextUpdating: qU
      } = (0, vU.d)(), [lU, RU] = (0, EU.useState)({
        status: "loading"
      }), [FU, PU] = (0, EU.useState)(0), [IU] = (0, EU.useState)(Date.now);
      (0, EU.useEffect)((() => {
        XU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), dU.d.close({
          gameState: "landingPage"
        })
      }), [TU.key]), (0, EU.useEffect)((() => {
        if (qU) return;
        let UU = !1;
        return RU({
          status: "loading"
        }), AU.e.get(WU, {
          urlId: fU
        }).then((pU => {
          UU || RU({
            status: "loaded",
            profile: pU
          })
        }), (pU => {
          console.warn("Failed to load the profile of a Match history page", pU), UU || RU({
            status: "failed",
            error: pU
          })
        })), () => {
          UU = !0
        }
      }), [fU, WU, qU, FU]);
      const ZU = "loaded" !== lU.status || qU ? null : lU.profile,
        xU = null !== (UU = null === ZU || void 0 === ZU ? void 0 : ZU.player.name) && void 0 !== UU ? UU : null,
        zU = null !== xU && WU.getPlayerName().toLowerCase() === xU.toLowerCase(),
        BU = (0, bU.c)("matchHistory"),
        uU = (0, EU.useMemo)((() => null === xU ? null : (0, VU.c)(WU, {
          urlId: fU
        }, zU, BU)), [xU, fU, WU, zU, BU]),
        YU = (0, KU.j)(TU.pathname),
        NU = (0, DU.n)(YU);
      return (0, rU.jsxs)(MU.g, {
        title: pU("matchHistory:title"),
        owner: null === xU || zU ? null : xU,
        goBack: NU,
        children: ["failed" === lU.status && (0, rU.jsx)(MU.e, {
          error: lU.error,
          onRetry: () => {
            PU(FU + 1)
          }
        }), "failed" !== lU.status && (null === xU || null === uU) && (0, rU.jsx)(MU.f, {
          children: (0, rU.jsx)(sU.c, {})
        }), null !== xU && null !== uU && (0, rU.jsx)(CU.e, {
          texts: (0, nU.b)(pU, xU, zU),
          source: uU,
          now: IU,
          onOpen: UU => {
            null !== xU && null !== uU && (0, nU.c)({
              name: xU,
              isOwnProfile: zU,
              source: uU,
              start: {
                kind: "match",
                entry: UU
              },
              goTo: aU
            })
          }
        }, `${fU}:${String(zU)}:${String(BU)}`)]
      })
    }
  },
  11106: (UU, pU, aU) => {
    aU.d(pU, {
      g: () => nU,
      e: () => KU,
      f: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(8067),
      HU = aU(1609),
      sU = aU(3279),
      hU = aU(1932),
      DU = aU(2018),
      vU = aU(7844),
      AU = aU(1455);

    function nU(UU) {
      let {
        title: pU,
        owner: aU,
        goBack: EU,
        children: sU
      } = UU;
      const {
        t: hU
      } = (0, HU.J)();
      return (0, vU.c)(EU), (0, AU.jsxs)("div", {
        className: cU()("MatchListPage", (0, XU.k)()),
        children: [(0, AU.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, AU.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${dU})`
            }
          })
        }), (0, AU.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, AU.jsx)(DU.b, {
            padBack: !0,
            onClick: EU,
            children: hU("general:back")
          })
        }), (0, AU.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, AU.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [pU, null !== aU && (0, AU.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: aU
            })]
          }), sU]
        })]
      })
    }

    function MU(UU) {
      let {
        children: pU
      } = UU;
      return (0, AU.jsx)("div", {
        className: "MatchListPageMessage",
        children: pU
      })
    }

    function KU(UU) {
      let {
        error: pU,
        onRetry: aU
      } = UU;
      const {
        t: EU
      } = (0, HU.J)(), cU = (0, sU.g)(pU);
      return (0, AU.jsxs)(MU, {
        children: [(0, AU.jsx)(hU.d, {
          name: "face-dizzy"
        }), (0, AU.jsx)("div", {
          children: EU(cU ? "socialBar:playerDeletedAccount" : "matchHistory:loadFailed")
        }), !cU && (0, AU.jsx)(DU.c, {
          onClick: aU,
          children: EU("general:tryAgain")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);