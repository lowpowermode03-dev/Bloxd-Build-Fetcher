export const id = 188;
export const ids = [188];
export const modules = {
  10378: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => si
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(2616),
      mi = Ui(1329),
      li = Ui(1470),
      Gi = Ui(1845),
      Ii = Ui(1956),
      vi = Ui(2013),
      Si = Ui(1939),
      Pi = Ui(1397),
      Di = Ui(5203),
      Zi = Ui(10382),
      Xi = Ui(10504),
      Qi = Ui(7832),
      zi = Ui(10507),
      Yi = Ui(10492),
      di = Ui(1366);

    function si() {
      var ii;
      const {
        t: ui
      } = (0, li.H)(), Ui = (0, vi.useNavigatePreserveSearch)(), si = (0, Ri.x)(), {
        urlId: Oi = ""
      } = (0, Ri.C)(), {
        userContext: ti,
        isUserContextUpdating: Ti
      } = (0, Pi.d)(), [qi, gi] = (0, ei.useState)({
        status: "loading"
      }), [ri, ki] = (0, ei.useState)(0), [ji] = (0, ei.useState)(Date.now);
      (0, ei.useEffect)((() => {
        Wi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), mi.h.close({
          gameState: "landingPage"
        })
      }), [si.key]), (0, ei.useEffect)((() => {
        if (Ti) return;
        let ii = !1;
        return gi({
          status: "loading"
        }), Di.d.get(ti, {
          urlId: Oi
        }).then((ui => {
          ii || gi({
            status: "loaded",
            profile: ui
          })
        }), (ui => {
          console.warn("Failed to load the profile of a Match history page", ui), ii || gi({
            status: "failed"
          })
        })), () => {
          ii = !0
        }
      }), [Oi, ti, Ti, ri]);
      const ni = "loaded" !== qi.status || Ti ? null : qi.profile,
        Vi = null !== (ii = null === ni || void 0 === ni ? void 0 : ni.player.name) && void 0 !== ii ? ii : null,
        Hi = null !== Vi && ti.getPlayerName().toLowerCase() === Vi.toLowerCase(),
        Ei = (0, ei.useMemo)((() => null === Vi ? null : (0, zi.d)(ti, {
          urlId: Oi
        }, Hi)), [Vi, Oi, ti, Hi]),
        fi = (0, Qi.h)(si.pathname);
      return (0, di.jsxs)(Xi.e, {
        title: ui("matchHistory:title"),
        owner: null === Vi || Hi ? null : Vi,
        goBack: () => {
          const ii = (0, vi.getPreviousLocation)();
          Ti ? (0, vi.navigateToHomePage)() : null === ii || ii.startsWith("/play") ? Ui(fi) : Ui(-1)
        },
        children: ["failed" === qi.status && (0, di.jsxs)(Xi.c, {
          children: [(0, di.jsx)(Gi.e, {
            name: "face-dizzy"
          }), (0, di.jsx)("div", {
            children: ui("matchHistory:loadFailed")
          }), (0, di.jsx)(Si.e, {
            onClick: () => {
              ki(ri + 1)
            },
            children: ui("general:tryAgain")
          })]
        }), "failed" !== qi.status && (null === Vi || null === Ei) && (0, di.jsx)(Xi.c, {
          children: (0, di.jsx)(Ii.e, {})
        }), null !== Vi && null !== Ei && (0, di.jsx)(Yi.c, {
          texts: (0, Zi.d)(ui, Vi, Hi),
          source: Ei,
          now: ji,
          onOpen: ii => {
            null !== Vi && null !== Ei && (0, Zi.f)({
              name: Vi,
              isOwnProfile: Hi,
              source: Ei,
              start: {
                kind: "match",
                entry: ii
              },
              goTo: Ui
            })
          }
        }, `${Oi}:${String(Hi)}`)]
      })
    }
  },
  10504: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      c: () => Ii
    });
    var ei = Ui(7820),
      Ri = Ui(1470),
      Wi = Ui(1939),
      mi = Ui(7315),
      li = Ui(1366);

    function Gi(ii) {
      let {
        title: ui,
        owner: Ui,
        goBack: Gi,
        children: Ii
      } = ii;
      const {
        t: vi
      } = (0, Ri.H)();
      return (0, mi.d)(Gi), (0, li.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, li.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, li.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ei})`
            }
          })
        }), (0, li.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, li.jsx)(Wi.b, {
            onClick: Gi,
            children: vi("general:back")
          })
        }), (0, li.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, li.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ui, null !== Ui && (0, li.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Ui
            })]
          }), Ii]
        })]
      })
    }

    function Ii(ii) {
      let {
        children: ui
      } = ii;
      return (0, li.jsx)("div", {
        className: "MatchListPageMessage",
        children: ui
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);