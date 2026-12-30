export const id = 322;
export const ids = [322];
export const modules = {
  42472: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      getPlayerAchievementsRequest: () => Am,
      invalidatePlayerAchievements: () => Vm,
      prefetchPlayerAchievements: () => Zm,
      usePlayerAchievements: () => km
    });
    var am = Qm(54),
      Xm = Qm(2229),
      Om = Qm.n(Xm),
      nm = Qm(433),
      gm = Qm(447),
      Ym = Qm(2469),
      cm = Qm(1994),
      Km = Qm(2244),
      ym = Qm(2238),
      em = Qm(1394);
    const Fm = new(Om())({
        ttl: 6e4,
        max: 100
      }),
      bm = new Set;

    function Vm() {
      Fm.clear();
      for (const mm of bm) mm()
    }

    function Dm(mm) {
      var xm, Qm, am;
      return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
    }
    const um = new Set([420, 435]),
      Pm = new WeakSet;
    const tm = 1500;

    function Jm(mm, xm) {
      const Qm = Dm(xm),
        am = Fm.get(Qm);
      if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
      const Xm = async function(mm, xm) {
        try {
          return await mm()
        } catch (am) {
          var Qm;
          if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
          if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
          return mm()
        }
      }((() => cm.b.makeSocialApiRequest("/social/get-player-achievements", mm, xm)), (() => {
        var mm;
        return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
      })).then((mm => function(mm) {
        var xm, Qm;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
          achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
        }
      }(mm)));
      return Fm.set(Qm, {
        userContext: mm,
        response: Xm
      }), Xm.catch((mm => {
        var xm;
        ! function(mm) {
          mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
        }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
      })), Xm
    }

    function Am(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Zm(mm, xm) {
      Jm(mm, Am(xm))
    }

    function km(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm(mm), [cm, Km] = (0, am.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ym, Fm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        const mm = () => {
          Fm((mm => mm + 1))
        };
        return bm.add(mm), () => {
          bm.delete(mm)
        }
      }), []), (0, am.useEffect)((() => {
        if (null === Ym || Qm) return;
        let mm = !0;
        return Km((mm => mm.key === Ym && mm.userContext === xm && "loaded" === mm.state.status ? mm : {
          key: Ym,
          userContext: xm,
          state: {
            status: "loading"
          }
        })), Jm(xm, {
          playerUrlId: Xm,
          playerLowerCaseName: Om,
          achScope: nm,
          achAll: gm
        }).then((Qm => {
          mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "loaded",
              response: Qm
            }
          })
        })).catch((Qm => {
          console.error("Failed to load player achievements", Qm), mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Ym, Qm, xm, ym]), cm.key === Ym ? cm.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);