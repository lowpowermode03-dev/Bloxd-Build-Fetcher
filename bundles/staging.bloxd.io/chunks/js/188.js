export const id = 188;
export const ids = [188];
export const modules = {
  10946: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => gK
    });
    var pK = iK(59),
      aK = iK(2037),
      AK = iK(2742),
      XK = iK(1342),
      VK = iK(1496),
      rK = iK(1884),
      QK = iK(1988),
      WK = iK(2029),
      UK = iK(1974),
      vK = iK(8030),
      sK = iK(1397),
      jK = iK(3822),
      tK = iK(10951),
      RK = iK(11087),
      cK = iK(8021),
      PK = iK(11095),
      uK = iK(3920),
      YK = iK(11075),
      qK = iK(1368);

    function gK() {
      var KK;
      const {
        t: wK
      } = (0, VK.C)(), iK = (0, WK.useNavigatePreserveSearch)(), gK = (0, aK.r)(), {
        urlId: IK = ""
      } = (0, aK.z)(), {
        userContext: LK,
        isUserContextUpdating: HK
      } = (0, sK.c)(), [hK, NK] = (0, pK.useState)({
        status: "loading"
      }), [bK, CK] = (0, pK.useState)(0), [DK] = (0, pK.useState)(Date.now);
      (0, pK.useEffect)((() => {
        AK.gameBridge.send("leaveGame", {
          reloadPath: null
        }), XK.h.close({
          gameState: "landingPage"
        })
      }), [gK.key]), (0, pK.useEffect)((() => {
        if (HK) return;
        let KK = !1;
        return NK({
          status: "loading"
        }), jK.b.get(LK, {
          urlId: IK
        }).then((wK => {
          KK || NK({
            status: "loaded",
            profile: wK
          })
        }), (wK => {
          console.warn("Failed to load the profile of a Match history page", wK), KK || NK({
            status: "failed"
          })
        })), () => {
          KK = !0
        }
      }), [IK, LK, HK, bK]);
      const JK = "loaded" !== hK.status || HK ? null : hK.profile,
        MK = null !== (KK = null === JK || void 0 === JK ? void 0 : JK.player.name) && void 0 !== KK ? KK : null,
        OK = null !== MK && LK.getPlayerName().toLowerCase() === MK.toLowerCase(),
        dK = (0, uK.h)("matchHistory"),
        fK = (0, pK.useMemo)((() => null === MK ? null : (0, PK.c)(LK, {
          urlId: IK
        }, OK, dK)), [MK, IK, LK, OK, dK]),
        eK = (0, cK.e)(gK.pathname),
        oK = (0, vK.j)(eK);
      return (0, qK.jsxs)(RK.d, {
        title: wK("matchHistory:title"),
        owner: null === MK || OK ? null : MK,
        goBack: oK,
        children: ["failed" === hK.status && (0, qK.jsxs)(RK.b, {
          children: [(0, qK.jsx)(rK.b, {
            name: "face-dizzy"
          }), (0, qK.jsx)("div", {
            children: wK("matchHistory:loadFailed")
          }), (0, qK.jsx)(UK.f, {
            onClick: () => {
              CK(bK + 1)
            },
            children: wK("general:tryAgain")
          })]
        }), "failed" !== hK.status && (null === MK || null === fK) && (0, qK.jsx)(RK.b, {
          children: (0, qK.jsx)(QK.e, {})
        }), null !== MK && null !== fK && (0, qK.jsx)(YK.d, {
          texts: (0, tK.c)(wK, MK, OK),
          source: fK,
          now: DK,
          onOpen: KK => {
            null !== MK && null !== fK && (0, tK.e)({
              name: MK,
              isOwnProfile: OK,
              source: fK,
              start: {
                kind: "match",
                entry: KK
              },
              goTo: iK
            })
          }
        }, `${IK}:${String(OK)}:${String(dK)}`)]
      })
    }
  },
  11087: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      b: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(7958),
      VK = iK(1496),
      rK = iK(1974),
      QK = iK(7725),
      WK = iK(1368);

    function UK(KK) {
      let {
        title: wK,
        owner: iK,
        goBack: pK,
        children: UK
      } = KK;
      const {
        t: vK
      } = (0, VK.C)();
      return (0, QK.c)(pK), (0, WK.jsxs)("div", {
        className: aK()("MatchListPage", (0, AK.o)()),
        children: [(0, WK.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, WK.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${XK})`
            }
          })
        }), (0, WK.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, WK.jsx)(rK.b, {
            onClick: pK,
            children: vK("general:back")
          })
        }), (0, WK.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, WK.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [wK, null !== iK && (0, WK.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: iK
            })]
          }), UK]
        })]
      })
    }

    function vK(KK) {
      let {
        children: wK
      } = KK;
      return (0, WK.jsx)("div", {
        className: "MatchListPageMessage",
        children: wK
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);