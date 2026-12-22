export const id = 315;
export const ids = [315];
export const modules = {
  42083: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      getPlayerAchievementsRequest: () => wF,
      invalidatePlayerAchievements: () => GF,
      prefetchPlayerAchievements: () => aF,
      usePlayerAchievements: () => RF
    });
    var EF = yF(70),
      VF = yF(2218),
      UF = yF.n(VF),
      ZF = yF(683),
      pF = yF(698),
      uF = yF(2426),
      HF = yF(1984),
      NF = yF(2235),
      rF = yF(2232),
      AF = yF(1374);
    const CF = new(UF())({
        ttl: 6e4,
        max: 100
      }),
      JF = new Set;

    function GF() {
      CF.clear();
      for (const FF of JF) FF()
    }

    function eF(FF) {
      var LF, yF, EF;
      return `${null!==(LF=FF.playerUrlId)&&void 0!==LF?LF:""}|${null!==(yF=FF.playerLowerCaseName)&&void 0!==yF?yF:""}|${null!==(EF=FF.achScope)&&void 0!==EF?EF:""}|${!0===FF.achAll}`
    }
    const bF = new Set([420, 435]),
      vF = new WeakSet;
    const QF = 1500;

    function MF(FF, LF) {
      const yF = eF(LF),
        EF = CF.get(yF);
      if ((null === EF || void 0 === EF ? void 0 : EF.userContext) === FF) return EF.response;
      const VF = async function(FF, LF) {
        try {
          return await FF()
        } catch (EF) {
          var yF;
          if (!(EF instanceof ZF.d) || 429 !== EF.httpCode) throw EF;
          if (await (0, pF.M)((0, NF.g)(Math.max(QF, null !== (yF = EF.retryAfterMs) && void 0 !== yF ? yF : 0))), !LF()) throw vF.add(EF), EF;
          return FF()
        }
      }((() => HF.b.makeSocialApiRequest("/social/get-player-achievements", FF, LF)), (() => {
        var FF;
        return (null === (FF = CF.get(yF)) || void 0 === FF ? void 0 : FF.response) === VF
      })).then((FF => function(FF) {
        var LF, yF;
        return null === FF.achView ? FF : {
          ...FF,
          achReleasedScopes: null !== (LF = FF.achReleasedScopes) && void 0 !== LF ? LF : [],
          achOwnAll: null !== (yF = FF.achOwnAll) && void 0 !== yF ? yF : null
        }
      }(FF)));
      return CF.set(yF, {
        userContext: FF,
        response: VF
      }), VF.catch((FF => {
        var LF;
        ! function(FF) {
          FF instanceof ZF.d && bF.has(FF.httpCode) || FF instanceof Error && vF.has(FF) || (0, uF.reportClientError)("uncaught", FF, `achievements_${(0,rF.h)(FF)}`)
        }(FF), (null === (LF = CF.get(yF)) || void 0 === LF ? void 0 : LF.response) === VF && CF.delete(yF)
      })), VF
    }

    function wF(FF) {
      return FF.urlId ? {
        playerUrlId: FF.urlId
      } : {
        playerLowerCaseName: FF.name.toLowerCase()
      }
    }

    function aF(FF, LF) {
      MF(FF, wF(LF))
    }

    function RF(FF) {
      const {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, AF.e)(), VF = null === FF || void 0 === FF ? void 0 : FF.playerUrlId, UF = null === FF || void 0 === FF ? void 0 : FF.playerLowerCaseName, ZF = null === FF || void 0 === FF ? void 0 : FF.achScope, pF = null === FF || void 0 === FF ? void 0 : FF.achAll, uF = FF && eF(FF), [HF, NF] = (0, EF.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [rF, CF] = (0, EF.useState)(0);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          CF((FF => FF + 1))
        };
        return JF.add(FF), () => {
          JF.delete(FF)
        }
      }), []), (0, EF.useEffect)((() => {
        if (null === uF || yF) return;
        let FF = !0;
        return NF((FF => FF.key === uF && FF.userContext === LF && "loaded" === FF.state.status ? FF : {
          key: uF,
          userContext: LF,
          state: {
            status: "loading"
          }
        })), MF(LF, {
          playerUrlId: VF,
          playerLowerCaseName: UF,
          achScope: ZF,
          achAll: pF
        }).then((yF => {
          FF && NF({
            key: uF,
            userContext: LF,
            state: {
              status: "loaded",
              response: yF
            }
          })
        })).catch((yF => {
          console.error("Failed to load player achievements", yF), FF && NF({
            key: uF,
            userContext: LF,
            state: {
              status: "failed"
            }
          })
        })), () => {
          FF = !1
        }
      }), [uF, yF, LF, rF]), HF.key === uF ? HF.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);