export const id = 188;
export const ids = [188];
export const modules = {
  10639: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Ch
    });
    var xh = Bh(52),
      Vh = Bh(1986),
      kh = Bh(2639),
      Oh = Bh(1334),
      vh = Bh(1467),
      Zh = Bh(1835),
      Rh = Bh(1937),
      nh = Bh(1974),
      oh = Bh(1924),
      Wh = Bh(7792),
      Th = Bh(1388),
      Hh = Bh(3701),
      th = Bh(10642),
      fh = Bh(10770),
      Xh = Bh(7789),
      Kh = Bh(10773),
      mh = Bh(3800),
      wh = Bh(10755),
      lh = Bh(1364);

    function Ch() {
      var hh;
      const {
        t: bh
      } = (0, vh.D)(), Bh = (0, nh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
        urlId: ih = ""
      } = (0, Vh.t)(), {
        userContext: Yh,
        isUserContextUpdating: Qh
      } = (0, Th.e)(), [Lh, ph] = (0, xh.useState)({
        status: "loading"
      }), [dh, Ih] = (0, xh.useState)(0), [Jh] = (0, xh.useState)(Date.now);
      (0, xh.useEffect)((() => {
        kh.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Oh.f.close({
          gameState: "landingPage"
        })
      }), [Ch.key]), (0, xh.useEffect)((() => {
        if (Qh) return;
        let hh = !1;
        return ph({
          status: "loading"
        }), Hh.d.get(Yh, {
          urlId: ih
        }).then((bh => {
          hh || ph({
            status: "loaded",
            profile: bh
          })
        }), (bh => {
          console.warn("Failed to load the profile of a Match history page", bh), hh || ph({
            status: "failed"
          })
        })), () => {
          hh = !0
        }
      }), [ih, Yh, Qh, dh]);
      const Sh = "loaded" !== Lh.status || Qh ? null : Lh.profile,
        ah = null !== (hh = null === Sh || void 0 === Sh ? void 0 : Sh.player.name) && void 0 !== hh ? hh : null,
        Nh = null !== ah && Yh.getPlayerName().toLowerCase() === ah.toLowerCase(),
        gh = (0, mh.d)("matchHistory"),
        Fh = (0, xh.useMemo)((() => null === ah ? null : (0, Kh.b)(Yh, {
          urlId: ih
        }, Nh, gh)), [ah, ih, Yh, Nh, gh]),
        sh = (0, Xh.i)(Ch.pathname),
        qh = (0, Wh.g)(sh);
      return (0, lh.jsxs)(fh.f, {
        title: bh("matchHistory:title"),
        owner: null === ah || Nh ? null : ah,
        goBack: qh,
        children: ["failed" === Lh.status && (0, lh.jsxs)(fh.e, {
          children: [(0, lh.jsx)(Zh.b, {
            name: "face-dizzy"
          }), (0, lh.jsx)("div", {
            children: bh("matchHistory:loadFailed")
          }), (0, lh.jsx)(oh.c, {
            onClick: () => {
              Ih(dh + 1)
            },
            children: bh("general:tryAgain")
          })]
        }), "failed" !== Lh.status && (null === ah || null === Fh) && (0, lh.jsx)(fh.e, {
          children: (0, lh.jsx)(Rh.c, {})
        }), null !== ah && null !== Fh && (0, lh.jsx)(wh.d, {
          texts: (0, th.e)(bh, ah, Nh),
          source: Fh,
          now: Jh,
          onOpen: hh => {
            null !== ah && null !== Fh && (0, th.g)({
              name: ah,
              isOwnProfile: Nh,
              source: Fh,
              start: {
                kind: "match",
                entry: hh
              },
              goTo: Bh
            })
          }
        }, `${ih}:${String(Nh)}:${String(gh)}`)]
      })
    }
  },
  10770: (hh, bh, Bh) => {
    Bh.d(bh, {
      f: () => oh,
      e: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(7726),
      vh = Bh(1467),
      Zh = Bh(1924),
      Rh = Bh(7526),
      nh = Bh(1364);

    function oh(hh) {
      let {
        title: bh,
        owner: Bh,
        goBack: xh,
        children: oh
      } = hh;
      const {
        t: Wh
      } = (0, vh.D)();
      return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
        className: Vh()("MatchListPage", (0, kh.o)()),
        children: [(0, nh.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, nh.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Oh})`
            }
          })
        }), (0, nh.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, nh.jsx)(Zh.b, {
            onClick: xh,
            children: Wh("general:back")
          })
        }), (0, nh.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, nh.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [bh, null !== Bh && (0, nh.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Bh
            })]
          }), oh]
        })]
      })
    }

    function Wh(hh) {
      let {
        children: bh
      } = hh;
      return (0, nh.jsx)("div", {
        className: "MatchListPageMessage",
        children: bh
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);