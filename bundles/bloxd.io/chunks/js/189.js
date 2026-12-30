export const id = 189;
export const ids = [189];
export const modules = {
  10811: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Zm
    });
    var am = Qm(54),
      Xm = Qm(2014),
      Om = Qm(2695),
      nm = Qm(1351),
      gm = Qm(1469),
      Ym = Qm(1835),
      cm = Qm(1949),
      Km = Qm(2007),
      ym = Qm(1934),
      em = Qm(7978),
      Fm = Qm(1394),
      bm = Qm(3834),
      Vm = Qm(10819),
      Dm = Qm(10945),
      um = Qm(7975),
      Pm = Qm(10953),
      tm = Qm(3937),
      Jm = Qm(10935),
      Am = Qm(1375);

    function Zm() {
      var mm;
      const {
        t: xm
      } = (0, gm.A)(), Qm = (0, Km.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
        urlId: km = ""
      } = (0, Xm.C)(), {
        userContext: om,
        isUserContextUpdating: Sm
      } = (0, Fm.d)(), [Tm, rm] = (0, am.useState)({
        status: "loading"
      }), [dm, sm] = (0, am.useState)(0), [Gm] = (0, am.useState)(Date.now);
      (0, am.useEffect)((() => {
        Om.gameBridge.send("leaveGame", {
          reloadPath: null
        }), nm.d.close({
          gameState: "landingPage"
        })
      }), [Zm.key]), (0, am.useEffect)((() => {
        if (Sm) return;
        let mm = !1;
        return rm({
          status: "loading"
        }), bm.e.get(om, {
          urlId: km
        }).then((xm => {
          mm || rm({
            status: "loaded",
            profile: xm
          })
        }), (xm => {
          console.warn("Failed to load the profile of a Match history page", xm), mm || rm({
            status: "failed"
          })
        })), () => {
          mm = !0
        }
      }), [km, om, Sm, dm]);
      const fm = "loaded" !== Tm.status || Sm ? null : Tm.profile,
        hm = null !== (mm = null === fm || void 0 === fm ? void 0 : fm.player.name) && void 0 !== mm ? mm : null,
        Um = null !== hm && om.getPlayerName().toLowerCase() === hm.toLowerCase(),
        Nm = (0, tm.g)("matchHistory"),
        wm = (0, am.useMemo)((() => null === hm ? null : (0, Pm.c)(om, {
          urlId: km
        }, Um, Nm)), [hm, km, om, Um, Nm]),
        Im = (0, um.i)(Zm.pathname),
        Em = (0, em.l)(Im);
      return (0, Am.jsxs)(Dm.h, {
        title: xm("matchHistory:title"),
        owner: null === hm || Um ? null : hm,
        goBack: Em,
        children: ["failed" === Tm.status && (0, Am.jsxs)(Dm.e, {
          children: [(0, Am.jsx)(Ym.d, {
            name: "face-dizzy"
          }), (0, Am.jsx)("div", {
            children: xm("matchHistory:loadFailed")
          }), (0, Am.jsx)(ym.f, {
            onClick: () => {
              sm(dm + 1)
            },
            children: xm("general:tryAgain")
          })]
        }), "failed" !== Tm.status && (null === hm || null === wm) && (0, Am.jsx)(Dm.e, {
          children: (0, Am.jsx)(cm.c, {})
        }), null !== hm && null !== wm && (0, Am.jsx)(Jm.e, {
          texts: (0, Vm.c)(xm, hm, Um),
          source: wm,
          now: Gm,
          onOpen: mm => {
            null !== hm && null !== wm && (0, Vm.g)({
              name: hm,
              isOwnProfile: Um,
              source: wm,
              start: {
                kind: "match",
                entry: mm
              },
              goTo: Qm
            })
          }
        }, `${km}:${String(Um)}:${String(Nm)}`)]
      })
    }
  },
  10945: (mm, xm, Qm) => {
    Qm.d(xm, {
      h: () => ym,
      e: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(7912),
      gm = Qm(1469),
      Ym = Qm(1934),
      cm = Qm(7705),
      Km = Qm(1375);

    function ym(mm) {
      let {
        title: xm,
        owner: Qm,
        goBack: am,
        children: ym
      } = mm;
      const {
        t: em
      } = (0, gm.A)();
      return (0, cm.c)(am), (0, Km.jsxs)("div", {
        className: Xm()("MatchListPage", (0, Om.o)()),
        children: [(0, Km.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Km.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${nm})`
            }
          })
        }), (0, Km.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Km.jsx)(Ym.e, {
            padBack: !0,
            onClick: am,
            children: em("general:back")
          })
        }), (0, Km.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Km.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [xm, null !== Qm && (0, Km.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Qm
            })]
          }), ym]
        })]
      })
    }

    function em(mm) {
      let {
        children: xm
      } = mm;
      return (0, Km.jsx)("div", {
        className: "MatchListPageMessage",
        children: xm
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);