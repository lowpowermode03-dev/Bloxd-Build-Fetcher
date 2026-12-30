export const id = 320;
export const ids = [320];
export const modules = {
  42638: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      getPlayerAchievementsRequest: () => Nw,
      invalidatePlayerAchievements: () => Yw,
      prefetchPlayerAchievements: () => Pw,
      usePlayerAchievements: () => yw
    });
    var sw = xw(66),
      Kw = xw(2378),
      ow = xw.n(Kw),
      vw = xw(456),
      Ow = xw(476),
      Ww = xw(2606),
      Sw = xw(2100),
      Cw = xw(2394),
      Hw = xw(2388),
      bw = xw(1473);
    const mw = new(ow())({
        ttl: 6e4,
        max: 100
      }),
      Dw = new Set;

    function Yw() {
      mw.clear();
      for (const ww of Dw) ww()
    }

    function tw(ww) {
      var dw, xw, sw;
      return `${null!==(dw=ww.playerUrlId)&&void 0!==dw?dw:""}|${null!==(xw=ww.playerLowerCaseName)&&void 0!==xw?xw:""}|${null!==(sw=ww.achScope)&&void 0!==sw?sw:""}|${!0===ww.achAll}`
    }
    const Mw = new Set([420, 435]),
      nw = new WeakSet;
    const Vw = 1500;

    function Iw(ww, dw) {
      const xw = tw(dw),
        sw = mw.get(xw);
      if ((null === sw || void 0 === sw ? void 0 : sw.userContext) === ww) return sw.response;
      const Kw = async function(ww, dw) {
        try {
          return await ww()
        } catch (sw) {
          var xw;
          if (!(sw instanceof vw.d) || 429 !== sw.httpCode) throw sw;
          if (await (0, Ow.O)((0, Cw.g)(Math.max(Vw, null !== (xw = sw.retryAfterMs) && void 0 !== xw ? xw : 0))), !dw()) throw nw.add(sw), sw;
          return ww()
        }
      }((() => Sw.d.makeSocialApiRequest("/social/get-player-achievements", ww, dw)), (() => {
        var ww;
        return (null === (ww = mw.get(xw)) || void 0 === ww ? void 0 : ww.response) === Kw
      })).then((ww => function(ww) {
        var dw, xw;
        return null === ww.achView ? ww : {
          ...ww,
          achReleasedScopes: null !== (dw = ww.achReleasedScopes) && void 0 !== dw ? dw : [],
          achOwnAll: null !== (xw = ww.achOwnAll) && void 0 !== xw ? xw : null
        }
      }(ww)));
      return mw.set(xw, {
        userContext: ww,
        response: Kw
      }), Kw.catch((ww => {
        var dw;
        ! function(ww) {
          ww instanceof vw.d && Mw.has(ww.httpCode) || ww instanceof Error && nw.has(ww) || (0, Ww.reportClientError)("uncaught", ww, `achievements_${(0,Hw.h)(ww)}`)
        }(ww), (null === (dw = mw.get(xw)) || void 0 === dw ? void 0 : dw.response) === Kw && mw.delete(xw)
      })), Kw
    }

    function Nw(ww) {
      return ww.urlId ? {
        playerUrlId: ww.urlId
      } : {
        playerLowerCaseName: ww.name.toLowerCase()
      }
    }

    function Pw(ww, dw) {
      Iw(ww, Nw(dw))
    }

    function yw(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, bw.b)(), Kw = null === ww || void 0 === ww ? void 0 : ww.playerUrlId, ow = null === ww || void 0 === ww ? void 0 : ww.playerLowerCaseName, vw = null === ww || void 0 === ww ? void 0 : ww.achScope, Ow = null === ww || void 0 === ww ? void 0 : ww.achAll, Ww = ww && tw(ww), [Sw, Cw] = (0, sw.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Hw, mw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        const ww = () => {
          mw((ww => ww + 1))
        };
        return Dw.add(ww), () => {
          Dw.delete(ww)
        }
      }), []), (0, sw.useEffect)((() => {
        if (null === Ww || xw) return;
        let ww = !0;
        return Cw((ww => ww.key === Ww && ww.userContext === dw && "loaded" === ww.state.status ? ww : {
          key: Ww,
          userContext: dw,
          state: {
            status: "loading"
          }
        })), Iw(dw, {
          playerUrlId: Kw,
          playerLowerCaseName: ow,
          achScope: vw,
          achAll: Ow
        }).then((xw => {
          ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "loaded",
              response: xw
            }
          })
        })).catch((xw => {
          console.error("Failed to load player achievements", xw), ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ww = !1
        }
      }), [Ww, xw, dw, Hw]), Sw.key === Ww ? Sw.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);