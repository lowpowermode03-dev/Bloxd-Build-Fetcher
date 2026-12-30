export const id = 188;
export const ids = [188];
export const modules = {
  10738: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Pw
    });
    var sw = xw(66),
      Kw = xw(2138),
      ow = xw(2826),
      vw = xw(1417),
      Ow = xw(1567),
      Ww = xw(1943),
      Sw = xw(2059),
      Cw = xw(2125),
      Hw = xw(2053),
      bw = xw(7950),
      mw = xw(1473),
      Dw = xw(3835),
      Yw = xw(10742),
      tw = xw(10874),
      Mw = xw(7943),
      nw = xw(10877),
      Vw = xw(3943),
      Iw = xw(10861),
      Nw = xw(1446);

    function Pw() {
      var ww;
      const {
        t: dw
      } = (0, Ow.I)(), xw = (0, Cw.useNavigatePreserveSearch)(), Pw = (0, Kw.s)(), {
        urlId: yw = ""
      } = (0, Kw.C)(), {
        userContext: Ew,
        isUserContextUpdating: fw
      } = (0, mw.b)(), [Jw, pw] = (0, sw.useState)({
        status: "loading"
      }), [Tw, Uw] = (0, sw.useState)(0), [iw] = (0, sw.useState)(Date.now);
      (0, sw.useEffect)((() => {
        ow.gameBridge.send("leaveGame", {
          reloadPath: null
        }), vw.f.close({
          gameState: "landingPage"
        })
      }), [Pw.key]), (0, sw.useEffect)((() => {
        if (fw) return;
        let ww = !1;
        return pw({
          status: "loading"
        }), Dw.b.get(Ew, {
          urlId: yw
        }).then((dw => {
          ww || pw({
            status: "loaded",
            profile: dw
          })
        }), (dw => {
          console.warn("Failed to load the profile of a Match history page", dw), ww || pw({
            status: "failed"
          })
        })), () => {
          ww = !0
        }
      }), [yw, Ew, fw, Tw]);
      const aw = "loaded" !== Jw.status || fw ? null : Jw.profile,
        Aw = null !== (ww = null === aw || void 0 === aw ? void 0 : aw.player.name) && void 0 !== ww ? ww : null,
        jw = null !== Aw && Ew.getPlayerName().toLowerCase() === Aw.toLowerCase(),
        hw = (0, Vw.d)("matchHistory"),
        qw = (0, sw.useMemo)((() => null === Aw ? null : (0, nw.d)(Ew, {
          urlId: yw
        }, jw, hw)), [Aw, yw, Ew, jw, hw]),
        uw = (0, Mw.e)(Pw.pathname),
        rw = (0, bw.p)(uw);
      return (0, Nw.jsxs)(tw.d, {
        title: dw("matchHistory:title"),
        owner: null === Aw || jw ? null : Aw,
        goBack: rw,
        children: ["failed" === Jw.status && (0, Nw.jsxs)(tw.b, {
          children: [(0, Nw.jsx)(Ww.b, {
            name: "face-dizzy"
          }), (0, Nw.jsx)("div", {
            children: dw("matchHistory:loadFailed")
          }), (0, Nw.jsx)(Hw.f, {
            onClick: () => {
              Uw(Tw + 1)
            },
            children: dw("general:tryAgain")
          })]
        }), "failed" !== Jw.status && (null === Aw || null === qw) && (0, Nw.jsx)(tw.b, {
          children: (0, Nw.jsx)(Sw.b, {})
        }), null !== Aw && null !== qw && (0, Nw.jsx)(Iw.c, {
          texts: (0, Yw.d)(dw, Aw, jw),
          source: qw,
          now: iw,
          onOpen: ww => {
            null !== Aw && null !== qw && (0, Yw.g)({
              name: Aw,
              isOwnProfile: jw,
              source: qw,
              start: {
                kind: "match",
                entry: ww
              },
              goTo: xw
            })
          }
        }, `${yw}:${String(jw)}:${String(hw)}`)]
      })
    }
  },
  10874: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      b: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(7886),
      Ow = xw(1567),
      Ww = xw(2053),
      Sw = xw(7656),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        title: dw,
        owner: xw,
        goBack: sw,
        children: Hw
      } = ww;
      const {
        t: bw
      } = (0, Ow.I)();
      return (0, Sw.e)(sw), (0, Cw.jsxs)("div", {
        className: Kw()("MatchListPage", (0, ow.j)()),
        children: [(0, Cw.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Cw.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${vw})`
            }
          })
        }), (0, Cw.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Cw.jsx)(Ww.c, {
            onClick: sw,
            children: bw("general:back")
          })
        }), (0, Cw.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Cw.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [dw, null !== xw && (0, Cw.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: xw
            })]
          }), Hw]
        })]
      })
    }

    function bw(ww) {
      let {
        children: dw
      } = ww;
      return (0, Cw.jsx)("div", {
        className: "MatchListPageMessage",
        children: dw
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);