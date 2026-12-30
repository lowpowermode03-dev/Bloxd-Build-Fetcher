export const id = 320;
export const ids = [320];
export const modules = {
  42899: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      getPlayerAchievementsRequest: () => Mm,
      invalidatePlayerAchievements: () => Rm,
      prefetchPlayerAchievements: () => Km,
      usePlayerAchievements: () => Qm
    });
    var dm = Um(50),
      xm = Um(2238),
      Am = Um.n(xm),
      Dm = Um(454),
      Bm = Um(469),
      Pm = Um(2483),
      Lm = Um(1988),
      Fm = Um(2255),
      hm = Um(2251),
      bm = Um(1376);
    const am = new(Am())({
        ttl: 6e4,
        max: 100
      }),
      km = new Set;

    function Rm() {
      am.clear();
      for (const mm of km) mm()
    }

    function lm(mm) {
      var Hm, Um, dm;
      return `${null!==(Hm=mm.playerUrlId)&&void 0!==Hm?Hm:""}|${null!==(Um=mm.playerLowerCaseName)&&void 0!==Um?Um:""}|${null!==(dm=mm.achScope)&&void 0!==dm?dm:""}|${!0===mm.achAll}`
    }
    const Im = new Set([420, 435]),
      Nm = new WeakSet;
    const sm = 1500;

    function pm(mm, Hm) {
      const Um = lm(Hm),
        dm = am.get(Um);
      if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
      const xm = async function(mm, Hm) {
        try {
          return await mm()
        } catch (dm) {
          var Um;
          if (!(dm instanceof Dm.b) || 429 !== dm.httpCode) throw dm;
          if (await (0, Bm.P)((0, Fm.h)(Math.max(sm, null !== (Um = dm.retryAfterMs) && void 0 !== Um ? Um : 0))), !Hm()) throw Nm.add(dm), dm;
          return mm()
        }
      }((() => Lm.d.makeSocialApiRequest("/social/get-player-achievements", mm, Hm)), (() => {
        var mm;
        return (null === (mm = am.get(Um)) || void 0 === mm ? void 0 : mm.response) === xm
      })).then((mm => function(mm) {
        var Hm, Um;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
          achOwnAll: null !== (Um = mm.achOwnAll) && void 0 !== Um ? Um : null
        }
      }(mm)));
      return am.set(Um, {
        userContext: mm,
        response: xm
      }), xm.catch((mm => {
        var Hm;
        ! function(mm) {
          mm instanceof Dm.b && Im.has(mm.httpCode) || mm instanceof Error && Nm.has(mm) || (0, Pm.reportClientError)("uncaught", mm, `achievements_${(0,hm.d)(mm)}`)
        }(mm), (null === (Hm = am.get(Um)) || void 0 === Hm ? void 0 : Hm.response) === xm && am.delete(Um)
      })), xm
    }

    function Mm(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Km(mm, Hm) {
      pm(mm, Mm(Hm))
    }

    function Qm(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm(mm), [Lm, Fm] = (0, dm.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [hm, am] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        const mm = () => {
          am((mm => mm + 1))
        };
        return km.add(mm), () => {
          km.delete(mm)
        }
      }), []), (0, dm.useEffect)((() => {
        if (null === Pm || Um) return;
        let mm = !0;
        return Fm((mm => mm.key === Pm && mm.userContext === Hm && "loaded" === mm.state.status ? mm : {
          key: Pm,
          userContext: Hm,
          state: {
            status: "loading"
          }
        })), pm(Hm, {
          playerUrlId: xm,
          playerLowerCaseName: Am,
          achScope: Dm,
          achAll: Bm
        }).then((Um => {
          mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "loaded",
              response: Um
            }
          })
        })).catch((Um => {
          console.error("Failed to load player achievements", Um), mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Pm, Um, Hm, hm]), Lm.key === Pm ? Lm.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);