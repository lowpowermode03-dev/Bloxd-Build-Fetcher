export const id = 185;
export const ids = [185];
export const modules = {
  10108: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => qk
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(2579),
      xk = Gk(1298),
      Hk = Gk(1424),
      Jk = Gk(1807),
      dk = Gk(1922),
      Zk = Gk(1976),
      jk = Gk(1913),
      Mk = Gk(1355),
      nk = Gk(4941),
      ek = Gk(10115),
      Xk = Gk(10241),
      Uk = Gk(7555),
      gk = Gk(10247),
      lk = Gk(10228),
      pk = Gk(1322);

    function qk() {
      var kk;
      const {
        t: mk
      } = (0, Hk.F)(), Gk = (0, Zk.useNavigatePreserveSearch)(), qk = (0, hk.n)(), {
        urlId: Ck = ""
      } = (0, hk.v)(), {
        userContext: Rk,
        isUserContextUpdating: Pk
      } = (0, Mk.b)(), [Lk, ik] = (0, Qk.useState)({
        status: "loading"
      }), [Ik, Tk] = (0, Qk.useState)(0), [vk] = (0, Qk.useState)(Date.now);
      (0, Qk.useEffect)((() => {
        ck.gameBridge.send("leaveGame", {
          reloadPath: null
        }), xk.f.close({
          gameState: "landingPage"
        })
      }), [qk.key]), (0, Qk.useEffect)((() => {
        if (Pk) return;
        let kk = !1;
        return ik({
          status: "loading"
        }), nk.d.get(Rk, {
          urlId: Ck
        }).then((mk => {
          kk || ik({
            status: "loaded",
            profile: mk
          })
        }), (mk => {
          console.warn("Failed to load the profile of a Match history page", mk), kk || ik({
            status: "failed"
          })
        })), () => {
          kk = !0
        }
      }), [Ck, Rk, Pk, Ik]);
      const Sk = "loaded" !== Lk.status || Pk ? null : Lk.profile,
        uk = null !== (kk = null === Sk || void 0 === Sk ? void 0 : Sk.player.name) && void 0 !== kk ? kk : null,
        Dk = null !== uk && Rk.getPlayerName().toLowerCase() === uk.toLowerCase(),
        ak = (0, Qk.useMemo)((() => null === uk ? null : (0, gk.e)(Rk, {
          urlId: Ck
        }, Dk)), [uk, Ck, Rk, Dk]),
        wk = (0, Uk.e)(qk.pathname);
      return (0, pk.jsxs)(Xk.g, {
        title: mk("matchHistory:title"),
        owner: null === uk || Dk ? null : uk,
        goBack: () => {
          const kk = (0, Zk.getPreviousLocation)();
          Pk ? (0, Zk.navigateToHomePage)() : null === kk || kk.startsWith("/play") ? Gk(wk) : Gk(-1)
        },
        children: ["failed" === Lk.status && (0, pk.jsxs)(Xk.e, {
          children: [(0, pk.jsx)(Jk.c, {
            name: "face-dizzy"
          }), (0, pk.jsx)("div", {
            children: mk("matchHistory:loadFailed")
          }), (0, pk.jsx)(jk.d, {
            onClick: () => {
              Tk(Ik + 1)
            },
            children: mk("general:tryAgain")
          })]
        }), "failed" !== Lk.status && (null === uk || null === ak) && (0, pk.jsx)(Xk.e, {
          children: (0, pk.jsx)(dk.b, {})
        }), null !== uk && null !== ak && (0, pk.jsx)(lk.d, {
          texts: (0, ek.c)(mk, uk, Dk),
          source: ak,
          now: vk,
          onOpen: kk => {
            null !== uk && null !== ak && (0, ek.g)({
              name: uk,
              isOwnProfile: Dk,
              source: ak,
              start: {
                kind: "match",
                entry: kk
              },
              goTo: Gk
            })
          }
        }, `${Ck}:${String(Dk)}`)]
      })
    }
  },
  10241: (kk, mk, Gk) => {
    Gk.d(mk, {
      g: () => Jk,
      e: () => dk
    });
    var Qk = Gk(7534),
      hk = Gk(1424),
      ck = Gk(1913),
      xk = Gk(6983),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        title: mk,
        owner: Gk,
        goBack: Jk,
        children: dk
      } = kk;
      const {
        t: Zk
      } = (0, hk.F)();
      return (0, xk.c)(Jk), (0, Hk.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, Hk.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Hk.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Qk})`
            }
          })
        }), (0, Hk.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Hk.jsx)(ck.b, {
            onClick: Jk,
            children: Zk("general:back")
          })
        }), (0, Hk.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Hk.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [mk, null !== Gk && (0, Hk.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Gk
            })]
          }), dk]
        })]
      })
    }

    function dk(kk) {
      let {
        children: mk
      } = kk;
      return (0, Hk.jsx)("div", {
        className: "MatchListPageMessage",
        children: mk
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);