export const id = 320;
export const ids = [320];
export const modules = {
  42568: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getPlayerAchievementsRequest: () => lh,
      invalidatePlayerAchievements: () => th,
      prefetchPlayerAchievements: () => Ch,
      usePlayerAchievements: () => ih
    });
    var xh = Bh(52),
      Vh = Bh(2185),
      kh = Bh.n(Vh),
      Oh = Bh(395),
      vh = Bh(419),
      Zh = Bh(2419),
      Rh = Bh(1965),
      nh = Bh(2198),
      oh = Bh(2192),
      Wh = Bh(1388);
    const Th = new(kh())({
        ttl: 6e4,
        max: 100
      }),
      Hh = new Set;

    function th() {
      Th.clear();
      for (const hh of Hh) hh()
    }

    function fh(hh) {
      var bh, Bh, xh;
      return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
    }
    const Xh = new Set([420, 435]),
      Kh = new WeakSet;
    const mh = 1500;

    function wh(hh, bh) {
      const Bh = fh(bh),
        xh = Th.get(Bh);
      if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
      const Vh = async function(hh, bh) {
        try {
          return await hh()
        } catch (xh) {
          var Bh;
          if (!(xh instanceof Oh.d) || 429 !== xh.httpCode) throw xh;
          if (await (0, vh.P)((0, nh.g)(Math.max(mh, null !== (Bh = xh.retryAfterMs) && void 0 !== Bh ? Bh : 0))), !bh()) throw Kh.add(xh), xh;
          return hh()
        }
      }((() => Rh.c.makeSocialApiRequest("/social/get-player-achievements", hh, bh)), (() => {
        var hh;
        return (null === (hh = Th.get(Bh)) || void 0 === hh ? void 0 : hh.response) === Vh
      })).then((hh => function(hh) {
        var bh, Bh;
        return null === hh.achView ? hh : {
          ...hh,
          achReleasedScopes: null !== (bh = hh.achReleasedScopes) && void 0 !== bh ? bh : [],
          achOwnAll: null !== (Bh = hh.achOwnAll) && void 0 !== Bh ? Bh : null
        }
      }(hh)));
      return Th.set(Bh, {
        userContext: hh,
        response: Vh
      }), Vh.catch((hh => {
        var bh;
        ! function(hh) {
          hh instanceof Oh.d && Xh.has(hh.httpCode) || hh instanceof Error && Kh.has(hh) || (0, Zh.reportClientError)("uncaught", hh, `achievements_${(0,oh.g)(hh)}`)
        }(hh), (null === (bh = Th.get(Bh)) || void 0 === bh ? void 0 : bh.response) === Vh && Th.delete(Bh)
      })), Vh
    }

    function lh(hh) {
      return hh.urlId ? {
        playerUrlId: hh.urlId
      } : {
        playerLowerCaseName: hh.name.toLowerCase()
      }
    }

    function Ch(hh, bh) {
      wh(hh, lh(bh))
    }

    function ih(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, Wh.e)(), Vh = null === hh || void 0 === hh ? void 0 : hh.playerUrlId, kh = null === hh || void 0 === hh ? void 0 : hh.playerLowerCaseName, Oh = null === hh || void 0 === hh ? void 0 : hh.achScope, vh = null === hh || void 0 === hh ? void 0 : hh.achAll, Zh = hh && fh(hh), [Rh, nh] = (0, xh.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [oh, Th] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        const hh = () => {
          Th((hh => hh + 1))
        };
        return Hh.add(hh), () => {
          Hh.delete(hh)
        }
      }), []), (0, xh.useEffect)((() => {
        if (null === Zh || Bh) return;
        let hh = !0;
        return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
          key: Zh,
          userContext: bh,
          state: {
            status: "loading"
          }
        })), wh(bh, {
          playerUrlId: Vh,
          playerLowerCaseName: kh,
          achScope: Oh,
          achAll: vh
        }).then((Bh => {
          hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "loaded",
              response: Bh
            }
          })
        })).catch((Bh => {
          console.error("Failed to load player achievements", Bh), hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "failed"
            }
          })
        })), () => {
          hh = !1
        }
      }), [Zh, Bh, bh, oh]), Rh.key === Zh ? Rh.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);