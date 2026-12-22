export const id = 185;
export const ids = [185];
export const modules = {
  9890: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => zI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(2532),
      KI = eI(1315),
      SI = eI(1438),
      fI = eI(1771),
      GI = eI(1864),
      uI = eI(1921),
      yI = eI(1853),
      TI = eI(1367),
      HI = eI(4826),
      vI = eI(9892),
      cI = eI(10004),
      JI = eI(7446),
      BI = eI(10009),
      hI = eI(9994),
      pI = eI(1336);

    function zI() {
      var II;
      const {
        t: LI
      } = (0, SI.C)(), eI = (0, uI.useNavigatePreserveSearch)(), zI = (0, XI.r)(), {
        urlId: dI = ""
      } = (0, XI.z)(), {
        userContext: CI,
        isUserContextUpdating: wI
      } = (0, TI.d)(), [mI, UI] = (0, AI.useState)({
        status: "loading"
      }), [sI, WI] = (0, AI.useState)(0), [FI] = (0, AI.useState)(Date.now);
      (0, AI.useEffect)((() => {
        aI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KI.h.close({
          gameState: "landingPage"
        })
      }), [zI.key]), (0, AI.useEffect)((() => {
        if (wI) return;
        let II = !1;
        return UI({
          status: "loading"
        }), HI.c.get(CI, {
          urlId: dI
        }).then((LI => {
          II || UI({
            status: "loaded",
            profile: LI
          })
        }), (LI => {
          console.warn("Failed to load the profile of a Match history page", LI), II || UI({
            status: "failed"
          })
        })), () => {
          II = !0
        }
      }), [dI, CI, wI, sI]);
      const lI = "loaded" !== mI.status || wI ? null : mI.profile,
        nI = null !== (II = null === lI || void 0 === lI ? void 0 : lI.player.name) && void 0 !== II ? II : null,
        DI = null !== nI && CI.getPlayerName().toLowerCase() === nI.toLowerCase(),
        OI = (0, AI.useMemo)((() => null === nI ? null : (0, BI.d)(CI, {
          urlId: dI
        }, DI)), [nI, dI, CI, DI]),
        MI = (0, JI.e)(zI.pathname);
      return (0, pI.jsxs)(cI.h, {
        title: LI("matchHistory:title"),
        owner: null === nI || DI ? null : nI,
        goBack: () => {
          const II = (0, uI.getPreviousLocation)();
          wI ? (0, uI.navigateToHomePage)() : null === II || II.startsWith("/play") ? eI(MI) : eI(-1)
        },
        children: ["failed" === mI.status && (0, pI.jsxs)(cI.e, {
          children: [(0, pI.jsx)(fI.d, {
            name: "face-dizzy"
          }), (0, pI.jsx)("div", {
            children: LI("matchHistory:loadFailed")
          }), (0, pI.jsx)(yI.f, {
            onClick: () => {
              WI(sI + 1)
            },
            children: LI("general:tryAgain")
          })]
        }), "failed" !== mI.status && (null === nI || null === OI) && (0, pI.jsx)(cI.e, {
          children: (0, pI.jsx)(GI.e, {})
        }), null !== nI && null !== OI && (0, pI.jsx)(hI.e, {
          texts: (0, vI.c)(LI, nI, DI),
          source: OI,
          now: FI,
          onOpen: II => {
            null !== nI && null !== OI && (0, vI.d)({
              name: nI,
              isOwnProfile: DI,
              source: OI,
              start: {
                kind: "match",
                entry: II
              },
              goTo: eI
            })
          }
        }, `${dI}:${String(DI)}`)]
      })
    }
  },
  10004: (II, LI, eI) => {
    eI.d(LI, {
      h: () => fI,
      e: () => GI
    });
    var AI = eI(7421),
      XI = eI(1438),
      aI = eI(1853),
      KI = eI(6855),
      SI = eI(1336);

    function fI(II) {
      let {
        title: LI,
        owner: eI,
        goBack: fI,
        children: GI
      } = II;
      const {
        t: uI
      } = (0, XI.C)();
      return (0, KI.e)(fI), (0, SI.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, SI.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, SI.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${AI})`
            }
          })
        }), (0, SI.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, SI.jsx)(aI.e, {
            onClick: fI,
            children: uI("general:back")
          })
        }), (0, SI.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, SI.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [LI, null !== eI && (0, SI.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: eI
            })]
          }), GI]
        })]
      })
    }

    function GI(II) {
      let {
        children: LI
      } = II;
      return (0, SI.jsx)("div", {
        className: "MatchListPageMessage",
        children: LI
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);