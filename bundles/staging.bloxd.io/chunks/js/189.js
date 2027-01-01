export const id = 189;
export const ids = [189];
export const modules = {
  11076: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => SC
    });
    var IC = zC(81),
      wC = zC(2081),
      cC = zC(2744),
      gC = zC(1426),
      yC = zC(1598),
      kC = zC(2009),
      GC = zC(2068),
      vC = zC(8140),
      pC = zC(1473),
      nC = zC(3882),
      MC = zC(11079),
      NC = zC(11216),
      iC = zC(8131),
      tC = zC(11218),
      JC = zC(3969),
      fC = zC(11201),
      UC = zC(1449);

    function SC() {
      var CC;
      const {
        t: FC
      } = (0, yC.D)(), zC = (0, GC.useNavigatePreserveSearch)(), SC = (0, wC.t)(), {
        urlId: PC = ""
      } = (0, wC.C)(), {
        userContext: WC,
        isUserContextUpdating: VC
      } = (0, pC.d)(), [aC, HC] = (0, IC.useState)({
        status: "loading"
      }), [RC, OC] = (0, IC.useState)(0), [bC] = (0, IC.useState)(Date.now);
      (0, IC.useEffect)((() => {
        cC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gC.f.close({
          gameState: "landingPage"
        })
      }), [SC.key]), (0, IC.useEffect)((() => {
        if (VC) return;
        let CC = !1;
        return HC({
          status: "loading"
        }), nC.g.get(WC, {
          urlId: PC
        }).then((FC => {
          CC || HC({
            status: "loaded",
            profile: FC
          })
        }), (FC => {
          console.warn("Failed to load the profile of a Match history page", FC), CC || HC({
            status: "failed",
            error: FC
          })
        })), () => {
          CC = !0
        }
      }), [PC, WC, VC, RC]);
      const xC = "loaded" !== aC.status || VC ? null : aC.profile,
        ZC = null !== (CC = null === xC || void 0 === xC ? void 0 : xC.player.name) && void 0 !== CC ? CC : null,
        EC = null !== ZC && WC.getPlayerName().toLowerCase() === ZC.toLowerCase(),
        QC = (0, JC.d)("matchHistory"),
        DC = (0, IC.useMemo)((() => null === ZC ? null : (0, tC.b)(WC, {
          urlId: PC
        }, EC, QC)), [ZC, PC, WC, EC, QC]),
        uC = (0, iC.i)(SC.pathname),
        qC = (0, vC.i)(uC);
      return (0, UC.jsxs)(NC.i, {
        title: FC("matchHistory:title"),
        owner: null === ZC || EC ? null : ZC,
        goBack: qC,
        children: ["failed" === aC.status && (0, UC.jsx)(NC.c, {
          error: aC.error,
          onRetry: () => {
            OC(RC + 1)
          }
        }), "failed" !== aC.status && (null === ZC || null === DC) && (0, UC.jsx)(NC.g, {
          children: (0, UC.jsx)(kC.b, {})
        }), null !== ZC && null !== DC && (0, UC.jsx)(fC.b, {
          texts: (0, MC.c)(FC, ZC, EC),
          source: DC,
          now: bC,
          onOpen: CC => {
            null !== ZC && null !== DC && (0, MC.g)({
              name: ZC,
              isOwnProfile: EC,
              source: DC,
              start: {
                kind: "match",
                entry: CC
              },
              goTo: zC
            })
          }
        }, `${PC}:${String(EC)}:${String(QC)}`)]
      })
    }
  },
  11216: (CC, FC, zC) => {
    zC.d(FC, {
      i: () => MC,
      c: () => iC,
      g: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(8070),
      yC = zC(1598),
      kC = zC(3281),
      GC = zC(1918),
      vC = zC(1992),
      pC = zC(7872),
      nC = zC(1449);

    function MC(CC) {
      let {
        title: FC,
        owner: zC,
        goBack: IC,
        children: kC
      } = CC;
      const {
        t: GC
      } = (0, yC.D)();
      return (0, pC.d)(IC), (0, nC.jsxs)("div", {
        className: wC()("MatchListPage", (0, cC.l)()),
        children: [(0, nC.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, nC.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${gC})`
            }
          })
        }), (0, nC.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, nC.jsx)(vC.d, {
            padBack: !0,
            onClick: IC,
            children: GC("general:back")
          })
        }), (0, nC.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, nC.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [FC, null !== zC && (0, nC.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: zC
            })]
          }), kC]
        })]
      })
    }

    function NC(CC) {
      let {
        children: FC
      } = CC;
      return (0, nC.jsx)("div", {
        className: "MatchListPageMessage",
        children: FC
      })
    }

    function iC(CC) {
      let {
        error: FC,
        onRetry: zC
      } = CC;
      const {
        t: IC
      } = (0, yC.D)(), wC = (0, kC.h)(FC);
      return (0, nC.jsxs)(NC, {
        children: [(0, nC.jsx)(GC.d, {
          name: "face-dizzy"
        }), (0, nC.jsx)("div", {
          children: IC(wC ? "socialBar:playerDeletedAccount" : "matchHistory:loadFailed")
        }), !wC && (0, nC.jsx)(vC.h, {
          onClick: zC,
          children: IC("general:tryAgain")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);