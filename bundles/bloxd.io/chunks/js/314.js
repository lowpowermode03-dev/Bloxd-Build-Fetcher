export const id = 314;
export const ids = [314];
export const modules = {
  41979: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      getPlayerAchievementsRequest: () => OV,
      invalidatePlayerAchievements: () => RV,
      prefetchPlayerAchievements: () => tV,
      usePlayerAchievements: () => qV
    });
    var kV = FV(76),
      iV = FV(2269),
      lV = FV.n(iV),
      fV = FV(453),
      KV = FV(472),
      yV = FV(2461),
      IV = FV(2019),
      dV = FV(2284),
      XV = FV(2279),
      MV = FV(1472);
    const LV = new(lV())({
        ttl: 6e4,
        max: 100
      }),
      jV = new Set;

    function RV() {
      LV.clear();
      for (const VV of jV) VV()
    }

    function eV(VV) {
      var GV, FV, kV;
      return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
    }
    const gV = new Set([420, 435]),
      YV = new WeakSet;
    const wV = 1500;

    function oV(VV, GV) {
      const FV = eV(GV),
        kV = LV.get(FV);
      if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
      const iV = async function(VV, GV) {
        try {
          return await VV()
        } catch (kV) {
          var FV;
          if (!(kV instanceof fV.e) || 429 !== kV.httpCode) throw kV;
          if (await (0, KV.J)((0, dV.k)(Math.max(wV, null !== (FV = kV.retryAfterMs) && void 0 !== FV ? FV : 0))), !GV()) throw YV.add(kV), kV;
          return VV()
        }
      }((() => IV.e.makeSocialApiRequest("/social/get-player-achievements", VV, GV)), (() => {
        var VV;
        return (null === (VV = LV.get(FV)) || void 0 === VV ? void 0 : VV.response) === iV
      })).then((VV => function(VV) {
        var GV, FV;
        return null === VV.achView ? VV : {
          ...VV,
          achReleasedScopes: null !== (GV = VV.achReleasedScopes) && void 0 !== GV ? GV : [],
          achOwnAll: null !== (FV = VV.achOwnAll) && void 0 !== FV ? FV : null
        }
      }(VV)));
      return LV.set(FV, {
        userContext: VV,
        response: iV
      }), iV.catch((VV => {
        var GV;
        ! function(VV) {
          VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
        }(VV), (null === (GV = LV.get(FV)) || void 0 === GV ? void 0 : GV.response) === iV && LV.delete(FV)
      })), iV
    }

    function OV(VV) {
      return VV.urlId ? {
        playerUrlId: VV.urlId
      } : {
        playerLowerCaseName: VV.name.toLowerCase()
      }
    }

    function tV(VV, GV) {
      oV(VV, OV(GV))
    }

    function qV(VV) {
      const {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV(VV), [IV, dV] = (0, kV.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [XV, LV] = (0, kV.useState)(0);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          LV((VV => VV + 1))
        };
        return jV.add(VV), () => {
          jV.delete(VV)
        }
      }), []), (0, kV.useEffect)((() => {
        if (null === yV || FV) return;
        let VV = !0;
        return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
          key: yV,
          userContext: GV,
          state: {
            status: "loading"
          }
        })), oV(GV, {
          playerUrlId: iV,
          playerLowerCaseName: lV,
          achScope: fV,
          achAll: KV
        }).then((FV => {
          VV && dV({
            key: yV,
            userContext: GV,
            state: {
              status: "loaded",
              response: FV
            }
          })
        })).catch((FV => {
          console.error("Failed to load player achievements", FV), VV && dV({
            key: yV,
            userContext: GV,
            state: {
              status: "failed"
            }
          })
        })), () => {
          VV = !1
        }
      }), [yV, FV, GV, XV]), IV.key === yV ? IV.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);