export const id = 315;
export const ids = [315];
export const modules = {
  41951: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getPlayerAchievementsRequest: () => Ck,
      invalidatePlayerAchievements: () => Xk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => Pk
    });
    var Qk = Gk(68),
      hk = Gk(2161),
      ck = Gk.n(hk),
      xk = Gk(730),
      Hk = Gk(745),
      Jk = Gk(2349),
      dk = Gk(1958),
      Zk = Gk(2174),
      jk = Gk(2168),
      Mk = Gk(1355);
    const nk = new(ck())({
        ttl: 6e4,
        max: 100
      }),
      ek = new Set;

    function Xk() {
      nk.clear();
      for (const kk of ek) kk()
    }

    function Uk(kk) {
      var mk, Gk, Qk;
      return `${null!==(mk=kk.playerUrlId)&&void 0!==mk?mk:""}|${null!==(Gk=kk.playerLowerCaseName)&&void 0!==Gk?Gk:""}|${null!==(Qk=kk.achScope)&&void 0!==Qk?Qk:""}|${!0===kk.achAll}`
    }
    const gk = new Set([420, 435]),
      lk = new WeakSet;
    const pk = 1500;

    function qk(kk, mk) {
      const Gk = Uk(mk),
        Qk = nk.get(Gk);
      if ((null === Qk || void 0 === Qk ? void 0 : Qk.userContext) === kk) return Qk.response;
      const hk = async function(kk, mk) {
        try {
          return await kk()
        } catch (Qk) {
          var Gk;
          if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
          if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
          return kk()
        }
      }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
        var kk;
        return (null === (kk = nk.get(Gk)) || void 0 === kk ? void 0 : kk.response) === hk
      })).then((kk => function(kk) {
        var mk, Gk;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
          achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
        }
      }(kk)));
      return nk.set(Gk, {
        userContext: kk,
        response: hk
      }), hk.catch((kk => {
        var mk;
        ! function(kk) {
          kk instanceof xk.b && gk.has(kk.httpCode) || kk instanceof Error && lk.has(kk) || (0, Jk.reportClientError)("uncaught", kk, `achievements_${(0,jk.h)(kk)}`)
        }(kk), (null === (mk = nk.get(Gk)) || void 0 === mk ? void 0 : mk.response) === hk && nk.delete(Gk)
      })), hk
    }

    function Ck(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, mk) {
      qk(kk, Ck(mk))
    }

    function Pk(kk) {
      const {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, Mk.b)(), hk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, ck = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, xk = null === kk || void 0 === kk ? void 0 : kk.achScope, Hk = null === kk || void 0 === kk ? void 0 : kk.achAll, Jk = kk && Uk(kk), [dk, Zk] = (0, Qk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [jk, nk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          nk((kk => kk + 1))
        };
        return ek.add(kk), () => {
          ek.delete(kk)
        }
      }), []), (0, Qk.useEffect)((() => {
        if (null === Jk || Gk) return;
        let kk = !0;
        return Zk((kk => kk.key === Jk && kk.userContext === mk && "loaded" === kk.state.status ? kk : {
          key: Jk,
          userContext: mk,
          state: {
            status: "loading"
          }
        })), qk(mk, {
          playerUrlId: hk,
          playerLowerCaseName: ck,
          achScope: xk,
          achAll: Hk
        }).then((Gk => {
          kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "loaded",
              response: Gk
            }
          })
        })).catch((Gk => {
          console.error("Failed to load player achievements", Gk), kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Jk, Gk, mk, jk]), dk.key === Jk ? dk.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);