export const id = 316;
export const ids = [316];
export const modules = {
  42152: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      getPlayerAchievementsRequest: () => Qt,
      invalidatePlayerAchievements: () => it,
      prefetchPlayerAchievements: () => wt,
      usePlayerAchievements: () => ht
    });
    var kt = Bt(69),
      St = Bt(2188),
      Nt = Bt.n(St),
      gt = Bt(459),
      Lt = Bt(467),
      Yt = Bt(2362),
      Dt = Bt(1960),
      dt = Bt(2200),
      xt = Bt(2194),
      nt = Bt(1366);
    const Ut = new(Nt())({
        ttl: 6e4,
        max: 100
      }),
      Mt = new Set;

    function it() {
      Ut.clear();
      for (const tt of Mt) tt()
    }

    function Wt(tt) {
      var rt, Bt, kt;
      return `${null!==(rt=tt.playerUrlId)&&void 0!==rt?rt:""}|${null!==(Bt=tt.playerLowerCaseName)&&void 0!==Bt?Bt:""}|${null!==(kt=tt.achScope)&&void 0!==kt?kt:""}|${!0===tt.achAll}`
    }
    const ft = new Set([420, 435]),
      Kt = new WeakSet;
    const Zt = 1500;

    function Xt(tt, rt) {
      const Bt = Wt(rt),
        kt = Ut.get(Bt);
      if ((null === kt || void 0 === kt ? void 0 : kt.userContext) === tt) return kt.response;
      const St = async function(tt, rt) {
        try {
          return await tt()
        } catch (kt) {
          var Bt;
          if (!(kt instanceof gt.c) || 429 !== kt.httpCode) throw kt;
          if (await (0, Lt.I)((0, dt.l)(Math.max(Zt, null !== (Bt = kt.retryAfterMs) && void 0 !== Bt ? Bt : 0))), !rt()) throw Kt.add(kt), kt;
          return tt()
        }
      }((() => Dt.e.makeSocialApiRequest("/social/get-player-achievements", tt, rt)), (() => {
        var tt;
        return (null === (tt = Ut.get(Bt)) || void 0 === tt ? void 0 : tt.response) === St
      })).then((tt => function(tt) {
        var rt, Bt;
        return null === tt.achView ? tt : {
          ...tt,
          achReleasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
          achOwnAll: null !== (Bt = tt.achOwnAll) && void 0 !== Bt ? Bt : null
        }
      }(tt)));
      return Ut.set(Bt, {
        userContext: tt,
        response: St
      }), St.catch((tt => {
        var rt;
        ! function(tt) {
          tt instanceof gt.c && ft.has(tt.httpCode) || tt instanceof Error && Kt.has(tt) || (0, Yt.reportClientError)("uncaught", tt, `achievements_${(0,xt.g)(tt)}`)
        }(tt), (null === (rt = Ut.get(Bt)) || void 0 === rt ? void 0 : rt.response) === St && Ut.delete(Bt)
      })), St
    }

    function Qt(tt) {
      return tt.urlId ? {
        playerUrlId: tt.urlId
      } : {
        playerLowerCaseName: tt.name.toLowerCase()
      }
    }

    function wt(tt, rt) {
      Xt(tt, Qt(rt))
    }

    function ht(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, nt.e)(), St = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, Nt = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, gt = null === tt || void 0 === tt ? void 0 : tt.achScope, Lt = null === tt || void 0 === tt ? void 0 : tt.achAll, Yt = tt && Wt(tt), [Dt, dt] = (0, kt.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xt, Ut] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          Ut((tt => tt + 1))
        };
        return Mt.add(tt), () => {
          Mt.delete(tt)
        }
      }), []), (0, kt.useEffect)((() => {
        if (null === Yt || Bt) return;
        let tt = !0;
        return dt((tt => tt.key === Yt && tt.userContext === rt && "loaded" === tt.state.status ? tt : {
          key: Yt,
          userContext: rt,
          state: {
            status: "loading"
          }
        })), Xt(rt, {
          playerUrlId: St,
          playerLowerCaseName: Nt,
          achScope: gt,
          achAll: Lt
        }).then((Bt => {
          tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "loaded",
              response: Bt
            }
          })
        })).catch((Bt => {
          console.error("Failed to load player achievements", Bt), tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "failed"
            }
          })
        })), () => {
          tt = !1
        }
      }), [Yt, Bt, rt, xt]), Dt.key === Yt ? Dt.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);