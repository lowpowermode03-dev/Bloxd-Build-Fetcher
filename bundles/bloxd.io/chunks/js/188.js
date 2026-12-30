export const id = 188;
export const ids = [188];
export const modules = {
  10826: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Km
    });
    var dm = Um(50),
      xm = Um(2008),
      Am = Um(2704),
      Dm = Um(1321),
      Bm = Um(1471),
      Pm = Um(1844),
      Lm = Um(1957),
      Fm = Um(1997),
      hm = Um(1946),
      bm = Um(7958),
      am = Um(1376),
      km = Um(3815),
      Rm = Um(10831),
      lm = Um(10970),
      Im = Um(7953),
      Nm = Um(10972),
      sm = Um(3926),
      pm = Um(10953),
      Mm = Um(1361);

    function Km() {
      var mm;
      const {
        t: Hm
      } = (0, Bm.I)(), Um = (0, Fm.useNavigatePreserveSearch)(), Km = (0, xm.q)(), {
        urlId: Qm = ""
      } = (0, xm.A)(), {
        userContext: qm,
        isUserContextUpdating: cm
      } = (0, am.e)(), [Xm, tm] = (0, dm.useState)({
        status: "loading"
      }), [jm, Zm] = (0, dm.useState)(0), [Cm] = (0, dm.useState)(Date.now);
      (0, dm.useEffect)((() => {
        Am.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Dm.d.close({
          gameState: "landingPage"
        })
      }), [Km.key]), (0, dm.useEffect)((() => {
        if (cm) return;
        let mm = !1;
        return tm({
          status: "loading"
        }), km.e.get(qm, {
          urlId: Qm
        }).then((Hm => {
          mm || tm({
            status: "loaded",
            profile: Hm
          })
        }), (Hm => {
          console.warn("Failed to load the profile of a Match history page", Hm), mm || tm({
            status: "failed"
          })
        })), () => {
          mm = !0
        }
      }), [Qm, qm, cm, jm]);
      const nm = "loaded" !== Xm.status || cm ? null : Xm.profile,
        om = null !== (mm = null === nm || void 0 === nm ? void 0 : nm.player.name) && void 0 !== mm ? mm : null,
        zm = null !== om && qm.getPlayerName().toLowerCase() === om.toLowerCase(),
        Jm = (0, sm.f)("matchHistory"),
        um = (0, dm.useMemo)((() => null === om ? null : (0, Nm.d)(qm, {
          urlId: Qm
        }, zm, Jm)), [om, Qm, qm, zm, Jm]),
        Tm = (0, Im.j)(Km.pathname),
        em = (0, bm.m)(Tm);
      return (0, Mm.jsxs)(lm.h, {
        title: Hm("matchHistory:title"),
        owner: null === om || zm ? null : om,
        goBack: em,
        children: ["failed" === Xm.status && (0, Mm.jsxs)(lm.d, {
          children: [(0, Mm.jsx)(Pm.d, {
            name: "face-dizzy"
          }), (0, Mm.jsx)("div", {
            children: Hm("matchHistory:loadFailed")
          }), (0, Mm.jsx)(hm.d, {
            onClick: () => {
              Zm(jm + 1)
            },
            children: Hm("general:tryAgain")
          })]
        }), "failed" !== Xm.status && (null === om || null === um) && (0, Mm.jsx)(lm.d, {
          children: (0, Mm.jsx)(Lm.e, {})
        }), null !== om && null !== um && (0, Mm.jsx)(pm.b, {
          texts: (0, Rm.e)(Hm, om, zm),
          source: um,
          now: Cm,
          onOpen: mm => {
            null !== om && null !== um && (0, Rm.f)({
              name: om,
              isOwnProfile: zm,
              source: um,
              start: {
                kind: "match",
                entry: mm
              },
              goTo: Um
            })
          }
        }, `${Qm}:${String(zm)}:${String(Jm)}`)]
      })
    }
  },
  10970: (mm, Hm, Um) => {
    Um.d(Hm, {
      h: () => hm,
      d: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(7903),
      Bm = Um(1471),
      Pm = Um(1946),
      Lm = Um(7679),
      Fm = Um(1361);

    function hm(mm) {
      let {
        title: Hm,
        owner: Um,
        goBack: dm,
        children: hm
      } = mm;
      const {
        t: bm
      } = (0, Bm.I)();
      return (0, Lm.c)(dm), (0, Fm.jsxs)("div", {
        className: xm()("MatchListPage", (0, Am.k)()),
        children: [(0, Fm.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Fm.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Dm})`
            }
          })
        }), (0, Fm.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Fm.jsx)(Pm.b, {
            onClick: dm,
            children: bm("general:back")
          })
        }), (0, Fm.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Fm.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [Hm, null !== Um && (0, Fm.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Um
            })]
          }), hm]
        })]
      })
    }

    function bm(mm) {
      let {
        children: Hm
      } = mm;
      return (0, Fm.jsx)("div", {
        className: "MatchListPageMessage",
        children: Hm
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);