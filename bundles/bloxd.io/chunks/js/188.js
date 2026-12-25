export const id = 188;
export const ids = [188];
export const modules = {
  10383: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Xt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(2571),
      gt = Bt(1316),
      Lt = Bt(1452),
      Yt = Bt(1815),
      Dt = Bt(1912),
      dt = Bt(1977),
      xt = Bt(1902),
      nt = Bt(1366),
      Ut = Bt(5086),
      Mt = Bt(10386),
      it = Bt(10505),
      Wt = Bt(7783),
      ft = Bt(10510),
      Kt = Bt(10495),
      Zt = Bt(1338);

    function Xt() {
      var tt;
      const {
        t: rt
      } = (0, Lt.B)(), Bt = (0, dt.useNavigatePreserveSearch)(), Xt = (0, St.q)(), {
        urlId: Qt = ""
      } = (0, St.x)(), {
        userContext: wt,
        isUserContextUpdating: ht
      } = (0, nt.e)(), [Ot, jt] = (0, kt.useState)({
        status: "loading"
      }), [Pt, ct] = (0, kt.useState)(0), [bt] = (0, kt.useState)(Date.now);
      (0, kt.useEffect)((() => {
        Nt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gt.g.close({
          gameState: "landingPage"
        })
      }), [Xt.key]), (0, kt.useEffect)((() => {
        if (ht) return;
        let tt = !1;
        return jt({
          status: "loading"
        }), Ut.b.get(wt, {
          urlId: Qt
        }).then((rt => {
          tt || jt({
            status: "loaded",
            profile: rt
          })
        }), (rt => {
          console.warn("Failed to load the profile of a Match history page", rt), tt || jt({
            status: "failed"
          })
        })), () => {
          tt = !0
        }
      }), [Qt, wt, ht, Pt]);
      const mt = "loaded" !== Ot.status || ht ? null : Ot.profile,
        yt = null !== (tt = null === mt || void 0 === mt ? void 0 : mt.player.name) && void 0 !== tt ? tt : null,
        Ft = null !== yt && wt.getPlayerName().toLowerCase() === yt.toLowerCase(),
        pt = (0, kt.useMemo)((() => null === yt ? null : (0, ft.c)(wt, {
          urlId: Qt
        }, Ft)), [yt, Qt, wt, Ft]),
        st = (0, Wt.k)(Xt.pathname);
      return (0, Zt.jsxs)(it.g, {
        title: rt("matchHistory:title"),
        owner: null === yt || Ft ? null : yt,
        goBack: () => {
          const tt = (0, dt.getPreviousLocation)();
          ht ? (0, dt.navigateToHomePage)() : null === tt || tt.startsWith("/play") ? Bt(st) : Bt(-1)
        },
        children: ["failed" === Ot.status && (0, Zt.jsxs)(it.c, {
          children: [(0, Zt.jsx)(Yt.b, {
            name: "face-dizzy"
          }), (0, Zt.jsx)("div", {
            children: rt("matchHistory:loadFailed")
          }), (0, Zt.jsx)(xt.g, {
            onClick: () => {
              ct(Pt + 1)
            },
            children: rt("general:tryAgain")
          })]
        }), "failed" !== Ot.status && (null === yt || null === pt) && (0, Zt.jsx)(it.c, {
          children: (0, Zt.jsx)(Dt.c, {})
        }), null !== yt && null !== pt && (0, Zt.jsx)(Kt.d, {
          texts: (0, Mt.d)(rt, yt, Ft),
          source: pt,
          now: bt,
          onOpen: tt => {
            null !== yt && null !== pt && (0, Mt.g)({
              name: yt,
              isOwnProfile: Ft,
              source: pt,
              start: {
                kind: "match",
                entry: tt
              },
              goTo: Bt
            })
          }
        }, `${Qt}:${String(Ft)}`)]
      })
    }
  },
  10505: (tt, rt, Bt) => {
    Bt.d(rt, {
      g: () => Yt,
      c: () => Dt
    });
    var kt = Bt(7762),
      St = Bt(1452),
      Nt = Bt(1902),
      gt = Bt(7174),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        title: rt,
        owner: Bt,
        goBack: Yt,
        children: Dt
      } = tt;
      const {
        t: dt
      } = (0, St.B)();
      return (0, gt.e)(Yt), (0, Lt.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, Lt.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Lt.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kt})`
            }
          })
        }), (0, Lt.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Lt.jsx)(Nt.e, {
            onClick: Yt,
            children: dt("general:back")
          })
        }), (0, Lt.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Lt.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [rt, null !== Bt && (0, Lt.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Bt
            })]
          }), Dt]
        })]
      })
    }

    function Dt(tt) {
      let {
        children: rt
      } = tt;
      return (0, Lt.jsx)("div", {
        className: "MatchListPageMessage",
        children: rt
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);