export const id = 189;
export const ids = [189];
export const modules = {
  10855: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => MD
    });
    var cD = aD(70),
      mD = aD(2092),
      kD = aD(2772),
      TD = aD(1407),
      vD = aD(1522),
      nD = aD(1911),
      sD = aD(2025),
      ID = aD(2079),
      uD = aD(2012),
      yD = aD(7986),
      SD = aD(1454),
      CD = aD(3852),
      FD = aD(10858),
      jD = aD(10967),
      VD = aD(7984),
      eD = aD(10974),
      bD = aD(3966),
      WD = aD(10960),
      wD = aD(1435);

    function MD() {
      var DD;
      const {
        t: ED
      } = (0, vD.H)(), aD = (0, ID.useNavigatePreserveSearch)(), MD = (0, mD.o)(), {
        urlId: AD = ""
      } = (0, mD.z)(), {
        userContext: PD,
        isUserContextUpdating: ND
      } = (0, SD.d)(), [GD, tD] = (0, cD.useState)({
        status: "loading"
      }), [KD, HD] = (0, cD.useState)(0), [QD] = (0, cD.useState)(Date.now);
      (0, cD.useEffect)((() => {
        kD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), TD.f.close({
          gameState: "landingPage"
        })
      }), [MD.key]), (0, cD.useEffect)((() => {
        if (ND) return;
        let DD = !1;
        return tD({
          status: "loading"
        }), CD.b.get(PD, {
          urlId: AD
        }).then((ED => {
          DD || tD({
            status: "loaded",
            profile: ED
          })
        }), (ED => {
          console.warn("Failed to load the profile of a Match history page", ED), DD || tD({
            status: "failed"
          })
        })), () => {
          DD = !0
        }
      }), [AD, PD, ND, KD]);
      const rD = "loaded" !== GD.status || ND ? null : GD.profile,
        qD = null !== (DD = null === rD || void 0 === rD ? void 0 : rD.player.name) && void 0 !== DD ? DD : null,
        BD = null !== qD && PD.getPlayerName().toLowerCase() === qD.toLowerCase(),
        JD = (0, bD.g)("matchHistory"),
        RD = (0, cD.useMemo)((() => null === qD ? null : (0, eD.b)(PD, {
          urlId: AD
        }, BD, JD)), [qD, AD, PD, BD, JD]),
        XD = (0, VD.g)(MD.pathname),
        oD = (0, yD.h)(XD);
      return (0, wD.jsxs)(jD.h, {
        title: ED("matchHistory:title"),
        owner: null === qD || BD ? null : qD,
        goBack: oD,
        children: ["failed" === GD.status && (0, wD.jsxs)(jD.e, {
          children: [(0, wD.jsx)(nD.e, {
            name: "face-dizzy"
          }), (0, wD.jsx)("div", {
            children: ED("matchHistory:loadFailed")
          }), (0, wD.jsx)(uD.h, {
            onClick: () => {
              HD(KD + 1)
            },
            children: ED("general:tryAgain")
          })]
        }), "failed" !== GD.status && (null === qD || null === RD) && (0, wD.jsx)(jD.e, {
          children: (0, wD.jsx)(sD.c, {})
        }), null !== qD && null !== RD && (0, wD.jsx)(WD.d, {
          texts: (0, FD.d)(ED, qD, BD),
          source: RD,
          now: QD,
          onOpen: DD => {
            null !== qD && null !== RD && (0, FD.e)({
              name: qD,
              isOwnProfile: BD,
              source: RD,
              start: {
                kind: "match",
                entry: DD
              },
              goTo: aD
            })
          }
        }, `${AD}:${String(BD)}:${String(JD)}`)]
      })
    }
  },
  10967: (DD, ED, aD) => {
    aD.d(ED, {
      h: () => uD,
      e: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(7934),
      vD = aD(1522),
      nD = aD(2012),
      sD = aD(7739),
      ID = aD(1435);

    function uD(DD) {
      let {
        title: ED,
        owner: aD,
        goBack: cD,
        children: uD
      } = DD;
      const {
        t: yD
      } = (0, vD.H)();
      return (0, sD.b)(cD), (0, ID.jsxs)("div", {
        className: mD()("MatchListPage", (0, kD.p)()),
        children: [(0, ID.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, ID.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${TD})`
            }
          })
        }), (0, ID.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, ID.jsx)(nD.d, {
            padBack: !0,
            onClick: cD,
            children: yD("general:back")
          })
        }), (0, ID.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, ID.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ED, null !== aD && (0, ID.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: aD
            })]
          }), uD]
        })]
      })
    }

    function yD(DD) {
      let {
        children: ED
      } = DD;
      return (0, ID.jsx)("div", {
        className: "MatchListPageMessage",
        children: ED
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);