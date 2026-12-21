export const id = 308;
export const ids = [308];
export const modules = {
  41578: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      getPlayerAchievementsRequest: () => yE,
      invalidatePlayerAchievements: () => eE,
      prefetchPlayerAchievements: () => bE,
      usePlayerAchievements: () => HE
    });
    var uE = XE(86),
      OE = XE(2246),
      pE = XE.n(OE),
      lE = XE(739),
      UE = XE(756),
      DE = XE(2433),
      qE = XE(2032),
      CE = XE(2266),
      IE = XE(2260),
      cE = XE(1441);
    const LE = new(pE())({
        ttl: 6e4,
        max: 100
      }),
      ME = new Set;

    function eE() {
      LE.clear();
      for (const EE of ME) EE()
    }

    function AE(EE) {
      var mE, XE, uE;
      return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
    }
    const PE = new Set([420, 435]),
      oE = new WeakSet;
    const JE = 1500;

    function TE(EE, mE) {
      const XE = AE(mE),
        uE = LE.get(XE);
      if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
      const OE = async function(EE, mE) {
        try {
          return await EE()
        } catch (uE) {
          var XE;
          if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
          if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
          return EE()
        }
      }((() => qE.b.makeSocialApiRequest("/social/get-player-achievements", EE, mE)), (() => {
        var EE;
        return (null === (EE = LE.get(XE)) || void 0 === EE ? void 0 : EE.response) === OE
      })).then((EE => function(EE) {
        var mE, XE;
        return null === EE.achView ? EE : {
          ...EE,
          achReleasedScopes: null !== (mE = EE.achReleasedScopes) && void 0 !== mE ? mE : [],
          achOwnAll: null !== (XE = EE.achOwnAll) && void 0 !== XE ? XE : null
        }
      }(EE)));
      return LE.set(XE, {
        userContext: EE,
        response: OE
      }), OE.catch((EE => {
        var mE;
        ! function(EE) {
          EE instanceof lE.d && PE.has(EE.httpCode) || EE instanceof Error && oE.has(EE) || (0, DE.reportClientError)("uncaught", EE, `achievements_${(0,IE.j)(EE)}`)
        }(EE), (null === (mE = LE.get(XE)) || void 0 === mE ? void 0 : mE.response) === OE && LE.delete(XE)
      })), OE
    }

    function yE(EE) {
      return EE.urlId ? {
        playerUrlId: EE.urlId
      } : {
        playerLowerCaseName: EE.name.toLowerCase()
      }
    }

    function bE(EE, mE) {
      TE(EE, yE(mE))
    }

    function HE(EE) {
      const {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE(EE), [qE, CE] = (0, uE.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IE, LE] = (0, uE.useState)(0);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          LE((EE => EE + 1))
        };
        return ME.add(EE), () => {
          ME.delete(EE)
        }
      }), []), (0, uE.useEffect)((() => {
        if (null === DE || XE) return;
        let EE = !0;
        return CE((EE => EE.key === DE && EE.userContext === mE && "loaded" === EE.state.status ? EE : {
          key: DE,
          userContext: mE,
          state: {
            status: "loading"
          }
        })), TE(mE, {
          playerUrlId: OE,
          playerLowerCaseName: pE,
          achScope: lE,
          achAll: UE
        }).then((XE => {
          EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "loaded",
              response: XE
            }
          })
        })).catch((XE => {
          console.error("Failed to load player achievements", XE), EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "failed"
            }
          })
        })), () => {
          EE = !1
        }
      }), [DE, XE, mE, IE]), qE.key === DE ? qE.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);