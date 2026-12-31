export const id = 300;
export const ids = [299, 300, 323];
export const modules = {
  43054: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      f: () => nU,
      j: () => KU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(5320),
      dU = aU(43069),
      HU = aU(43092),
      sU = aU(1609),
      hU = aU(43058),
      DU = aU(43085),
      vU = aU(1455);

    function AU(UU) {
      let {
        achievementKey: pU,
        unlockedAt: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, sU.J)(), HU = (0, XU.l)(pU), AU = dU.h.getDefinition(pU);
      if (!HU || !AU) return null;
      const nU = null === aU ? AU.title : `${AU.title}\n${EU("achievements:unlockedOn",{date:(0,DU.b)(cU.code,aU)})}`;
      return (0, vU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: nU,
        children: (0, vU.jsx)(hU.d, {
          scope: HU.scope,
          id: HU.name,
          locked: !1
        })
      })
    }

    function nU(UU) {
      var pU;
      let {
        unlock: aU,
        onPick: EU
      } = UU;
      const {
        t: cU
      } = (0, sU.J)(), XU = null === aU.achKey ? null : dU.h.getDefinition(aU.achKey);
      if (null !== aU.achKey && !XU) return null;
      const HU = null !== aU.achKey ? (0, vU.jsx)(AU, {
        achievementKey: aU.achKey,
        unlockedAt: aU.achUnlockedAt
      }) : (0, vU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: cU("achievements:secretTitle"),
        children: (0, vU.jsx)(MU, {
          scope: aU.achScope
        })
      });
      return EU ? (0, vU.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (pU = null === XU || void 0 === XU ? void 0 : XU.title) && void 0 !== pU ? pU : cU("achievements:secretTitle"),
        onClick: EU,
        children: HU
      }) : HU
    }

    function MU(UU) {
      let {
        scope: pU
      } = UU;
      return (0, vU.jsx)(hU.d, {
        scope: pU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function KU(UU) {
      return dU.h.getKnownKeys(UU)
    }

    function VU(UU) {
      let {
        showcase: pU,
        compact: aU = !1,
        showsEmptySlots: EU = !1,
        onPick: XU
      } = UU;
      const sU = KU(pU);
      return (0, vU.jsx)("div", {
        className: cU()("AchievementShowcaseBanner", {
          Compact: aU
        }),
        children: Array.from({
          length: EU ? HU.f : sU.length
        }, ((UU, pU) => {
          const EU = pU < sU.length ? sU[pU] : null,
            HU = null === EU ? null : dU.h.getDefinition(EU),
            hU = (0, vU.jsxs)(vU.Fragment, {
              children: [null !== EU && (0, vU.jsx)(AU, {
                achievementKey: EU,
                unlockedAt: null
              }), !aU && HU && (0, vU.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: HU.title
              })]
            });
          return XU && null !== EU && HU ? (0, vU.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": HU.title,
            onClick: () => {
              XU(EU)
            },
            children: hU
          }, EU) : (0, vU.jsx)("div", {
            className: cU()("AchievementShowcaseSlot", {
              Empty: null === HU
            }),
            children: hU
          }, null !== EU && void 0 !== EU ? EU : `empty${pU}`)
        }))
      })
    }
  },
  43041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ProfileCardAchievements: () => AU,
      default: () => vU
    });
    aU(43047);
    var EU = aU(42606),
      cU = aU(1609),
      XU = aU(1932),
      dU = aU(43054),
      HU = aU(43085),
      sU = aU(43099),
      hU = aU(43101),
      DU = aU(1455);

    function vU(UU) {
      let {
        player: pU
      } = UU;
      const aU = (0, sU.usePlayerAchievements)((0, sU.getPlayerAchievementsRequest)(pU));
      return "loaded" === aU.status && null !== aU.response.achView && (0, hU.o)(aU.response.achView, !1) ? (0, DU.jsx)(AU, {
        view: aU.response.achView
      }) : null
    }

    function AU(UU) {
      var pU;
      let {
        view: aU
      } = UU;
      const {
        t: sU,
        selectedLanguage: hU
      } = (0, cU.J)();
      if (!EU.e && 0 === aU.achShowcase.length) return null;
      const vU = (0, EU.m)(null !== (pU = aU.achXp) && void 0 !== pU ? pU : 0);
      return (0, DU.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [EU.e && (0, DU.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, HU._)(sU, hU.code, vU),
          style: {
            color: (0, EU.j)(vU.level)
          },
          children: [(0, DU.jsx)(XU.d, {
            name: "trophy"
          }), sU("achievements:accountLevel", {
            level: vU.level.toLocaleString(hU.code)
          })]
        }), (0, DU.jsx)(dU.b, {
          showcase: aU.achShowcase,
          compact: !0
        })]
      })
    }
  },
  43099: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getPlayerAchievementsRequest: () => lU,
      invalidatePlayerAchievements: () => VU,
      prefetchPlayerAchievements: () => RU,
      usePlayerAchievements: () => FU
    });
    var EU = aU(76),
      cU = aU(2302),
      XU = aU.n(cU),
      dU = aU(434),
      HU = aU(455),
      sU = aU(2526),
      hU = aU(2056),
      DU = aU(2322),
      vU = aU(2314),
      AU = aU(1482);

    function nU(UU) {
      var pU, aU;
      return null === UU.achView ? UU : {
        ...UU,
        achReleasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
        achOwnAll: null !== (aU = UU.achOwnAll) && void 0 !== aU ? aU : null
      }
    }
    const MU = new(XU())({
        ttl: 6e4,
        max: 100
      }),
      KU = new Set;

    function VU() {
      MU.clear();
      for (const UU of KU) UU()
    }

    function bU(UU) {
      var pU, aU, EU;
      return `${null!==(pU=UU.playerUrlId)&&void 0!==pU?pU:""}|${null!==(aU=UU.playerLowerCaseName)&&void 0!==aU?aU:""}|${null!==(EU=UU.achScope)&&void 0!==EU?EU:""}|${!0===UU.achAll}`
    }
    const CU = new Set([420, 435]),
      rU = new WeakSet;

    function TU(UU) {
      UU instanceof dU.c && CU.has(UU.httpCode) || UU instanceof Error && rU.has(UU) || (0, sU.reportClientError)("uncaught", UU, `achievements_${(0,vU.i)(UU)}`)
    }
    const fU = 1500;
    async function WU(UU, pU) {
      try {
        return await UU()
      } catch (EU) {
        var aU;
        if (!(EU instanceof dU.c) || 429 !== EU.httpCode) throw EU;
        if (await (0, HU.N)((0, DU.g)(Math.max(fU, null !== (aU = EU.retryAfterMs) && void 0 !== aU ? aU : 0))), !pU()) throw rU.add(EU), EU;
        return UU()
      }
    }

    function qU(UU, pU) {
      const aU = bU(pU),
        EU = MU.get(aU);
      if ((null === EU || void 0 === EU ? void 0 : EU.userContext) === UU) return EU.response;
      const cU = WU((() => hU.e.makeSocialApiRequest("/social/get-player-achievements", UU, pU)), (() => {
        var UU;
        return (null === (UU = MU.get(aU)) || void 0 === UU ? void 0 : UU.response) === cU
      })).then((UU => nU(UU)));
      return MU.set(aU, {
        userContext: UU,
        response: cU
      }), cU.catch((UU => {
        var pU;
        TU(UU), (null === (pU = MU.get(aU)) || void 0 === pU ? void 0 : pU.response) === cU && MU.delete(aU)
      })), cU
    }

    function lU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function RU(UU, pU) {
      qU(UU, lU(pU))
    }

    function FU(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, AU.d)(), cU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, XU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, dU = null === UU || void 0 === UU ? void 0 : UU.achScope, HU = null === UU || void 0 === UU ? void 0 : UU.achAll, sU = UU && bU(UU), [hU, DU] = (0, EU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [vU, nU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          nU((UU => UU + 1))
        };
        return KU.add(UU), () => {
          KU.delete(UU)
        }
      }), []), (0, EU.useEffect)((() => {
        if (null === sU || aU) return;
        let UU = !0;
        return DU((UU => UU.key === sU && UU.userContext === pU && "loaded" === UU.state.status ? UU : {
          key: sU,
          userContext: pU,
          state: {
            status: "loading"
          }
        })), qU(pU, {
          playerUrlId: cU,
          playerLowerCaseName: XU,
          achScope: dU,
          achAll: HU
        }).then((aU => {
          UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "loaded",
              response: aU
            }
          })
        })).catch((aU => {
          console.error("Failed to load player achievements", aU), UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [sU, aU, pU, vU]), hU.key === sU ? hU.state : {
        status: "loading"
      }
    }
  },
  43101: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => sU,
      h: () => vU,
      j: () => hU,
      n: () => dU,
      o: () => HU
    });
    var EU = aU(43069),
      cU = aU(5324),
      XU = aU(5320);

    function dU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function HU(UU, pU) {
      var aU;
      return pU || (null !== (aU = UU.achXp) && void 0 !== aU ? aU : 0) > 0 || dU(UU)
    }

    function sU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.h;
      const dU = [],
        HU = [];
      let sU = 0;
      for (const EU of UU) {
        const UU = aU.getDefinition(EU);
        UU && aU.givesClaimAt(EU, pU) && (aU.isClaimableIn(EU, []) ? (dU.push(EU), sU += (0, cU.bb)(UU)) : HU.push((0, XU.l)(EU).scope))
      }
      if (0 === dU.length && 0 === HU.length) return null;
      const hU = new Set(HU);
      return {
        keys: dU,
        xp: sU,
        inGames: HU.length,
        inGameScope: 1 === hU.size ? [...hU][0] : null
      }
    }

    function hU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== cU.fb && UU.achUnlocked > 0)).sort(((UU, pU) => pU.achUnlocked - UU.achUnlocked || pU.achUnlocked / pU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const DU = 4;

    function vU(UU) {
      return UU > DU + 1 ? DU : UU
    }

    function AU(UU) {
      return UU.achRecent.filter((pU => null === pU.achKey || !UU.achShowcase.includes(pU.achKey)))
    }
  },
  42606: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => VU,
      j: () => KU,
      m: () => vU
    });
    var EU = aU(40494);
    const cU = !1,
      XU = 12e3,
      dU = 101,
      HU = EU.d,
      sU = (() => {
        const UU = (XU / 1e3) ** (1 / (dU - 2)),
          pU = 1e3 / HU,
          aU = [0, 0];
        for (let EU = 2; EU <= dU; EU++) aU.push(aU[EU - 1] + Math.round(pU * UU ** (EU - 2)) * HU);
        return aU
      })();

    function hU(UU) {
      return UU < dU ? sU[UU + 1] - sU[UU] : XU
    }

    function DU(UU) {
      return UU <= dU ? sU[Math.max(UU, 1)] : sU[dU] + (UU - dU) * XU
    }

    function vU(UU) {
      let pU;
      if (UU >= sU[dU]) pU = dU + Math.floor((UU - sU[dU]) / XU);
      else
        for (pU = 1; sU[pU + 1] <= UU;) pU++;
      return {
        level: pU,
        xpIntoLevel: UU - DU(pU),
        xpForNextLevel: hU(pU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function MU(UU) {
      var pU;
      return (null !== (pU = AU.findLast((pU => {
        let [, aU] = pU;
        return UU >= aU
      }))) && void 0 !== pU ? pU : AU[0])[0]
    }

    function KU(UU) {
      return nU[MU(UU)]
    }
    const VU = "trophy"
  },
  43092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      f: () => HU,
      g: () => AU,
      h: () => hU,
      i: () => nU
    });
    var EU = aU(139),
      cU = aU(5320),
      XU = aU(5324),
      dU = aU(5314);
    const HU = 3,
      sU = 64,
      hU = 20,
      DU = 64,
      vU = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AU() {
      return {
        unlocks: (0, EU.k)(),
        claims: (0, EU.k)(),
        counters: (0, EU.k)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, EU.k)(),
        companions: (0, EU.k)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, EU.k)(),
        schema: vU,
        unknownFields: (0, EU.k)()
      }
    }

    function nU(UU) {
      const pU = new Set(UU.filter((UU => {
          var pU;
          return "string" === typeof UU && (null === (pU = (0, cU.l)(UU)) || void 0 === pU ? void 0 : pU.scope) === XU.fb
        }))),
        aU = dU.g.filter((UU => pU.has(UU)));
      return [...new Set([...aU, ...pU])].slice(0, DU)
    }
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);