export const id = 316;
export const ids = [316];
export const modules = {
  42068: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getPlayerAchievementsRequest: () => Oi,
      invalidatePlayerAchievements: () => Xi,
      prefetchPlayerAchievements: () => ti,
      usePlayerAchievements: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(2240),
      Wi = Ui.n(Ri),
      mi = Ui(433),
      li = Ui(458),
      Gi = Ui(2396),
      Ii = Ui(1996),
      vi = Ui(2248),
      Si = Ui(2246),
      Pi = Ui(1397);
    const Di = new(Wi())({
        ttl: 6e4,
        max: 100
      }),
      Zi = new Set;

    function Xi() {
      Di.clear();
      for (const ii of Zi) ii()
    }

    function Qi(ii) {
      var ui, Ui, ei;
      return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
    }
    const zi = new Set([420, 435]),
      Yi = new WeakSet;
    const di = 1500;

    function si(ii, ui) {
      const Ui = Qi(ui),
        ei = Di.get(Ui);
      if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
      const Ri = async function(ii, ui) {
        try {
          return await ii()
        } catch (ei) {
          var Ui;
          if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
          if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
          return ii()
        }
      }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
        var ii;
        return (null === (ii = Di.get(Ui)) || void 0 === ii ? void 0 : ii.response) === Ri
      })).then((ii => function(ii) {
        var ui, Ui;
        return null === ii.achView ? ii : {
          ...ii,
          achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
          achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
        }
      }(ii)));
      return Di.set(Ui, {
        userContext: ii,
        response: Ri
      }), Ri.catch((ii => {
        var ui;
        ! function(ii) {
          ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
        }(ii), (null === (ui = Di.get(Ui)) || void 0 === ui ? void 0 : ui.response) === Ri && Di.delete(Ui)
      })), Ri
    }

    function Oi(ii) {
      return ii.urlId ? {
        playerUrlId: ii.urlId
      } : {
        playerLowerCaseName: ii.name.toLowerCase()
      }
    }

    function ti(ii, ui) {
      si(ii, Oi(ui))
    }

    function Ti(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi(ii), [Ii, vi] = (0, ei.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Si, Di] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          Di((ii => ii + 1))
        };
        return Zi.add(ii), () => {
          Zi.delete(ii)
        }
      }), []), (0, ei.useEffect)((() => {
        if (null === Gi || Ui) return;
        let ii = !0;
        return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
          key: Gi,
          userContext: ui,
          state: {
            status: "loading"
          }
        })), si(ui, {
          playerUrlId: Ri,
          playerLowerCaseName: Wi,
          achScope: mi,
          achAll: li
        }).then((Ui => {
          ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "loaded",
              response: Ui
            }
          })
        })).catch((Ui => {
          console.error("Failed to load player achievements", Ui), ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ii = !1
        }
      }), [Gi, Ui, ui, Si]), Ii.key === Gi ? Ii.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);