export const id = 186;
export const ids = [186];
export const modules = {
  10165: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => oV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(2645),
      fV = FV(1422),
      KV = FV(1565),
      yV = FV(1897),
      IV = FV(1988),
      dV = FV(2043),
      XV = FV(1979),
      MV = FV(1472),
      LV = FV(4987),
      jV = FV(10169),
      RV = FV(10269),
      eV = FV(7641),
      gV = FV(10278),
      YV = FV(10254),
      wV = FV(1444);

    function oV() {
      var VV;
      const {
        t: GV
      } = (0, KV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), oV = (0, iV.o)(), {
        urlId: OV = ""
      } = (0, iV.r)(), {
        userContext: tV,
        isUserContextUpdating: qV
      } = (0, MV.e)(), [AV, TV] = (0, kV.useState)({
        status: "loading"
      }), [cV, pV] = (0, kV.useState)(0), [aV] = (0, kV.useState)(Date.now);
      (0, kV.useEffect)((() => {
        lV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), fV.f.close({
          gameState: "landingPage"
        })
      }), [oV.key]), (0, kV.useEffect)((() => {
        if (qV) return;
        let VV = !1;
        return TV({
          status: "loading"
        }), LV.e.get(tV, {
          urlId: OV
        }).then((GV => {
          VV || TV({
            status: "loaded",
            profile: GV
          })
        }), (GV => {
          console.warn("Failed to load the profile of a Match history page", GV), VV || TV({
            status: "failed"
          })
        })), () => {
          VV = !0
        }
      }), [OV, tV, qV, cV]);
      const BV = "loaded" !== AV.status || qV ? null : AV.profile,
        mV = null !== (VV = null === BV || void 0 === BV ? void 0 : BV.player.name) && void 0 !== VV ? VV : null,
        DV = null !== mV && tV.getPlayerName().toLowerCase() === mV.toLowerCase(),
        CV = (0, kV.useMemo)((() => null === mV ? null : (0, gV.b)(tV, {
          urlId: OV
        }, DV)), [mV, OV, tV, DV]),
        UV = (0, eV.j)(oV.pathname);
      return (0, wV.jsxs)(RV.e, {
        title: GV("matchHistory:title"),
        owner: null === mV || DV ? null : mV,
        goBack: () => {
          const VV = (0, dV.getPreviousLocation)();
          qV ? (0, dV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(UV) : FV(-1)
        },
        children: ["failed" === AV.status && (0, wV.jsxs)(RV.b, {
          children: [(0, wV.jsx)(yV.e, {
            name: "face-dizzy"
          }), (0, wV.jsx)("div", {
            children: GV("matchHistory:loadFailed")
          }), (0, wV.jsx)(XV.d, {
            onClick: () => {
              pV(cV + 1)
            },
            children: GV("general:tryAgain")
          })]
        }), "failed" !== AV.status && (null === mV || null === CV) && (0, wV.jsx)(RV.b, {
          children: (0, wV.jsx)(IV.c, {})
        }), null !== mV && null !== CV && (0, wV.jsx)(YV.c, {
          texts: (0, jV.d)(GV, mV, DV),
          source: CV,
          now: aV,
          onOpen: VV => {
            null !== mV && null !== CV && (0, jV.h)({
              name: mV,
              isOwnProfile: DV,
              source: CV,
              start: {
                kind: "match",
                entry: VV
              },
              goTo: FV
            })
          }
        }, `${OV}:${String(DV)}`)]
      })
    }
  },
  10269: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      b: () => IV
    });
    var kV = FV(7623),
      iV = FV(1565),
      lV = FV(1979),
      fV = FV(7053),
      KV = FV(1444);

    function yV(VV) {
      let {
        title: GV,
        owner: FV,
        goBack: yV,
        children: IV
      } = VV;
      const {
        t: dV
      } = (0, iV.D)();
      return (0, fV.e)(yV), (0, KV.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, KV.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, KV.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kV})`
            }
          })
        }), (0, KV.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, KV.jsx)(lV.c, {
            onClick: yV,
            children: dV("general:back")
          })
        }), (0, KV.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, KV.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [GV, null !== FV && (0, KV.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: FV
            })]
          }), IV]
        })]
      })
    }

    function IV(VV) {
      let {
        children: GV
      } = VV;
      return (0, KV.jsx)("div", {
        className: "MatchListPageMessage",
        children: GV
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);