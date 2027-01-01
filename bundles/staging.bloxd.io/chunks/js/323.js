export const id = 323;
export const ids = [323];
export const modules = {
  42835: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      getPlayerAchievementsRequest: () => aC,
      invalidatePlayerAchievements: () => tC,
      prefetchPlayerAchievements: () => HC,
      usePlayerAchievements: () => RC
    });
    var IC = zC(81),
      wC = zC(2279),
      cC = zC.n(wC),
      gC = zC(453),
      yC = zC(467),
      kC = zC(2511),
      GC = zC(2052),
      vC = zC(2289),
      pC = zC(2285),
      nC = zC(1473);

    function MC(CC) {
      var FC, zC;
      return null === CC.achView ? CC : {
        ...CC,
        achReleasedScopes: null !== (FC = CC.achReleasedScopes) && void 0 !== FC ? FC : [],
        achOwnAll: null !== (zC = CC.achOwnAll) && void 0 !== zC ? zC : null
      }
    }
    const NC = new(cC())({
        ttl: 6e4,
        max: 100
      }),
      iC = new Set;

    function tC() {
      NC.clear();
      for (const CC of iC) CC()
    }

    function JC(CC) {
      var FC, zC, IC;
      return `${null!==(FC=CC.playerUrlId)&&void 0!==FC?FC:""}|${null!==(zC=CC.playerLowerCaseName)&&void 0!==zC?zC:""}|${null!==(IC=CC.achScope)&&void 0!==IC?IC:""}|${!0===CC.achAll}`
    }
    const fC = new Set([420, 435]),
      UC = new WeakSet;

    function SC(CC) {
      CC instanceof gC.b && fC.has(CC.httpCode) || CC instanceof Error && UC.has(CC) || (0, kC.reportClientError)("uncaught", CC, `achievements_${(0,pC.i)(CC)}`)
    }
    const PC = 1500;
    async function WC(CC, FC) {
      try {
        return await CC()
      } catch (IC) {
        var zC;
        if (!(IC instanceof gC.b) || 429 !== IC.httpCode) throw IC;
        if (await (0, yC.I)((0, vC.m)(Math.max(PC, null !== (zC = IC.retryAfterMs) && void 0 !== zC ? zC : 0))), !FC()) throw UC.add(IC), IC;
        return CC()
      }
    }

    function VC(CC, FC) {
      const zC = JC(FC),
        IC = NC.get(zC);
      if ((null === IC || void 0 === IC ? void 0 : IC.userContext) === CC) return IC.response;
      const wC = WC((() => GC.d.makeSocialApiRequest("/social/get-player-achievements", CC, FC)), (() => {
        var CC;
        return (null === (CC = NC.get(zC)) || void 0 === CC ? void 0 : CC.response) === wC
      })).then((CC => MC(CC)));
      return NC.set(zC, {
        userContext: CC,
        response: wC
      }), wC.catch((CC => {
        var FC;
        SC(CC), (null === (FC = NC.get(zC)) || void 0 === FC ? void 0 : FC.response) === wC && NC.delete(zC)
      })), wC
    }

    function aC(CC) {
      return CC.urlId ? {
        playerUrlId: CC.urlId
      } : {
        playerLowerCaseName: CC.name.toLowerCase()
      }
    }

    function HC(CC, FC) {
      VC(CC, aC(FC))
    }

    function RC(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, nC.d)(), wC = null === CC || void 0 === CC ? void 0 : CC.playerUrlId, cC = null === CC || void 0 === CC ? void 0 : CC.playerLowerCaseName, gC = null === CC || void 0 === CC ? void 0 : CC.achScope, yC = null === CC || void 0 === CC ? void 0 : CC.achAll, kC = CC && JC(CC), [GC, vC] = (0, IC.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [pC, MC] = (0, IC.useState)(0);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          MC((CC => CC + 1))
        };
        return iC.add(CC), () => {
          iC.delete(CC)
        }
      }), []), (0, IC.useEffect)((() => {
        if (null === kC || zC) return;
        let CC = !0;
        return vC((CC => CC.key === kC && CC.userContext === FC && "loaded" === CC.state.status ? CC : {
          key: kC,
          userContext: FC,
          state: {
            status: "loading"
          }
        })), VC(FC, {
          playerUrlId: wC,
          playerLowerCaseName: cC,
          achScope: gC,
          achAll: yC
        }).then((zC => {
          CC && vC({
            key: kC,
            userContext: FC,
            state: {
              status: "loaded",
              response: zC
            }
          })
        })).catch((zC => {
          console.error("Failed to load player achievements", zC), CC && vC({
            key: kC,
            userContext: FC,
            state: {
              status: "failed"
            }
          })
        })), () => {
          CC = !1
        }
      }), [kC, zC, FC, pC]), GC.key === kC ? GC.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);