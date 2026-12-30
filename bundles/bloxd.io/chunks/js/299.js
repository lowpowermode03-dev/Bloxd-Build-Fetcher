export const id = 299;
export const ids = [298, 299, 322];
export const modules = {
  42814: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      f: () => SD,
      j: () => FD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(5173),
      TD = aD(42840),
      vD = aD(42857),
      nD = aD(1522),
      sD = aD(42823),
      ID = aD(42854),
      uD = aD(1435);

    function yD(DD) {
      let {
        achievementKey: ED,
        unlockedAt: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, nD.H)(), vD = (0, kD.k)(ED), yD = TD.d.getDefinition(ED);
      if (!vD || !yD) return null;
      const SD = null === aD ? yD.title : `${yD.title}\n${cD("achievements:unlockedOn",{date:(0,ID.c)(mD.code,aD)})}`;
      return (0, uD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: SD,
        children: (0, uD.jsx)(sD.d, {
          scope: vD.scope,
          id: vD.name,
          locked: !1
        })
      })
    }

    function SD(DD) {
      var ED;
      let {
        unlock: aD,
        onPick: cD
      } = DD;
      const {
        t: mD
      } = (0, nD.H)(), kD = null === aD.achKey ? null : TD.d.getDefinition(aD.achKey);
      if (null !== aD.achKey && !kD) return null;
      const vD = null !== aD.achKey ? (0, uD.jsx)(yD, {
        achievementKey: aD.achKey,
        unlockedAt: aD.achUnlockedAt
      }) : (0, uD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: mD("achievements:secretTitle"),
        children: (0, uD.jsx)(CD, {
          scope: aD.achScope
        })
      });
      return cD ? (0, uD.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ED = null === kD || void 0 === kD ? void 0 : kD.title) && void 0 !== ED ? ED : mD("achievements:secretTitle"),
        onClick: cD,
        children: vD
      }) : vD
    }

    function CD(DD) {
      let {
        scope: ED
      } = DD;
      return (0, uD.jsx)(sD.d, {
        scope: ED,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FD(DD) {
      return TD.d.getKnownKeys(DD)
    }

    function jD(DD) {
      let {
        showcase: ED,
        compact: aD = !1,
        showsEmptySlots: cD = !1,
        onPick: kD
      } = DD;
      const nD = FD(ED);
      return (0, uD.jsx)("div", {
        className: mD()("AchievementShowcaseBanner", {
          Compact: aD
        }),
        children: Array.from({
          length: cD ? vD.c : nD.length
        }, ((DD, ED) => {
          const cD = ED < nD.length ? nD[ED] : null,
            vD = null === cD ? null : TD.d.getDefinition(cD),
            sD = (0, uD.jsxs)(uD.Fragment, {
              children: [null !== cD && (0, uD.jsx)(yD, {
                achievementKey: cD,
                unlockedAt: null
              }), !aD && vD && (0, uD.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: vD.title
              })]
            });
          return kD && null !== cD && vD ? (0, uD.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": vD.title,
            onClick: () => {
              kD(cD)
            },
            children: sD
          }, cD) : (0, uD.jsx)("div", {
            className: mD()("AchievementShowcaseSlot", {
              Empty: null === vD
            }),
            children: sD
          }, null !== cD && void 0 !== cD ? cD : `empty${ED}`)
        }))
      })
    }
  },
  42801: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ProfileCardAchievements: () => yD,
      default: () => uD
    });
    aD(42806);
    var cD = aD(42397),
      mD = aD(1522),
      kD = aD(1911),
      TD = aD(42814),
      vD = aD(42854),
      nD = aD(42866),
      sD = aD(42868),
      ID = aD(1435);

    function uD(DD) {
      let {
        player: ED
      } = DD;
      const aD = (0, nD.usePlayerAchievements)((0, nD.getPlayerAchievementsRequest)(ED));
      return "loaded" === aD.status && null !== aD.response.achView && (0, sD.k)(aD.response.achView, !1) ? (0, ID.jsx)(yD, {
        view: aD.response.achView
      }) : null
    }

    function yD(DD) {
      var ED;
      let {
        view: aD
      } = DD;
      const {
        t: nD,
        selectedLanguage: sD
      } = (0, mD.H)();
      if (!cD.e && 0 === aD.achShowcase.length) return null;
      const uD = (0, cD.o)(null !== (ED = aD.achXp) && void 0 !== ED ? ED : 0);
      return (0, ID.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [cD.e && (0, ID.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, vD.S)(nD, sD.code, uD),
          style: {
            color: (0, cD.k)(uD.level)
          },
          children: [(0, ID.jsx)(kD.e, {
            name: "trophy"
          }), nD("achievements:accountLevel", {
            level: uD.level.toLocaleString(sD.code)
          })]
        }), (0, ID.jsx)(TD.c, {
          showcase: aD.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getPlayerAchievementsRequest: () => wD,
      invalidatePlayerAchievements: () => FD,
      prefetchPlayerAchievements: () => MD,
      usePlayerAchievements: () => AD
    });
    var cD = aD(70),
      mD = aD(2295),
      kD = aD.n(mD),
      TD = aD(412),
      vD = aD(433),
      nD = aD(2536),
      sD = aD(2062),
      ID = aD(2315),
      uD = aD(2308),
      yD = aD(1454);
    const SD = new(kD())({
        ttl: 6e4,
        max: 100
      }),
      CD = new Set;

    function FD() {
      SD.clear();
      for (const DD of CD) DD()
    }

    function jD(DD) {
      var ED, aD, cD;
      return `${null!==(ED=DD.playerUrlId)&&void 0!==ED?ED:""}|${null!==(aD=DD.playerLowerCaseName)&&void 0!==aD?aD:""}|${null!==(cD=DD.achScope)&&void 0!==cD?cD:""}|${!0===DD.achAll}`
    }
    const VD = new Set([420, 435]),
      eD = new WeakSet;
    const bD = 1500;

    function WD(DD, ED) {
      const aD = jD(ED),
        cD = SD.get(aD);
      if ((null === cD || void 0 === cD ? void 0 : cD.userContext) === DD) return cD.response;
      const mD = async function(DD, ED) {
        try {
          return await DD()
        } catch (cD) {
          var aD;
          if (!(cD instanceof TD.e) || 429 !== cD.httpCode) throw cD;
          if (await (0, vD.S)((0, ID.j)(Math.max(bD, null !== (aD = cD.retryAfterMs) && void 0 !== aD ? aD : 0))), !ED()) throw eD.add(cD), cD;
          return DD()
        }
      }((() => sD.b.makeSocialApiRequest("/social/get-player-achievements", DD, ED)), (() => {
        var DD;
        return (null === (DD = SD.get(aD)) || void 0 === DD ? void 0 : DD.response) === mD
      })).then((DD => function(DD) {
        var ED, aD;
        return null === DD.achView ? DD : {
          ...DD,
          achReleasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
          achOwnAll: null !== (aD = DD.achOwnAll) && void 0 !== aD ? aD : null
        }
      }(DD)));
      return SD.set(aD, {
        userContext: DD,
        response: mD
      }), mD.catch((DD => {
        var ED;
        ! function(DD) {
          DD instanceof TD.e && VD.has(DD.httpCode) || DD instanceof Error && eD.has(DD) || (0, nD.reportClientError)("uncaught", DD, `achievements_${(0,uD.e)(DD)}`)
        }(DD), (null === (ED = SD.get(aD)) || void 0 === ED ? void 0 : ED.response) === mD && SD.delete(aD)
      })), mD
    }

    function wD(DD) {
      return DD.urlId ? {
        playerUrlId: DD.urlId
      } : {
        playerLowerCaseName: DD.name.toLowerCase()
      }
    }

    function MD(DD, ED) {
      WD(DD, wD(ED))
    }

    function AD(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, yD.d)(), mD = null === DD || void 0 === DD ? void 0 : DD.playerUrlId, kD = null === DD || void 0 === DD ? void 0 : DD.playerLowerCaseName, TD = null === DD || void 0 === DD ? void 0 : DD.achScope, vD = null === DD || void 0 === DD ? void 0 : DD.achAll, nD = DD && jD(DD), [sD, ID] = (0, cD.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [uD, SD] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        const DD = () => {
          SD((DD => DD + 1))
        };
        return CD.add(DD), () => {
          CD.delete(DD)
        }
      }), []), (0, cD.useEffect)((() => {
        if (null === nD || aD) return;
        let DD = !0;
        return ID((DD => DD.key === nD && DD.userContext === ED && "loaded" === DD.state.status ? DD : {
          key: nD,
          userContext: ED,
          state: {
            status: "loading"
          }
        })), WD(ED, {
          playerUrlId: mD,
          playerLowerCaseName: kD,
          achScope: TD,
          achAll: vD
        }).then((aD => {
          DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "loaded",
              response: aD
            }
          })
        })).catch((aD => {
          console.error("Failed to load player achievements", aD), DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "failed"
            }
          })
        })), () => {
          DD = !1
        }
      }), [nD, aD, ED, uD]), sD.key === nD ? sD.state : {
        status: "loading"
      }
    }
  },
  42868: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      d: () => nD,
      g: () => uD,
      i: () => sD,
      j: () => TD,
      k: () => vD
    });
    var cD = aD(42840),
      mD = aD(5182),
      kD = aD(5173);

    function TD(DD) {
      return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
    }

    function vD(DD, ED) {
      var aD;
      return ED || (null !== (aD = DD.achXp) && void 0 !== aD ? aD : 0) > 0 || TD(DD)
    }

    function nD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD.d;
      const TD = [],
        vD = [];
      let nD = 0;
      for (const cD of DD) {
        const DD = aD.getDefinition(cD);
        DD && aD.givesClaimAt(cD, ED) && (aD.isClaimableIn(cD, []) ? (TD.push(cD), nD += (0, mD._)(DD)) : vD.push((0, kD.k)(cD).scope))
      }
      if (0 === TD.length && 0 === vD.length) return null;
      const sD = new Set(vD);
      return {
        keys: TD,
        xp: nD,
        inGames: vD.length,
        inGameScope: 1 === sD.size ? [...sD][0] : null
      }
    }

    function sD(DD) {
      return DD.achSets.filter((DD => DD.achScope !== mD.db && DD.achUnlocked > 0)).sort(((DD, ED) => ED.achUnlocked - DD.achUnlocked || ED.achUnlocked / ED.achTotal - DD.achUnlocked / DD.achTotal))
    }
    const ID = 4;

    function uD(DD) {
      return DD > ID + 1 ? ID : DD
    }

    function yD(DD) {
      return DD.achRecent.filter((ED => null === ED.achKey || !DD.achShowcase.includes(ED.achKey)))
    }
  },
  42397: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => FD,
      k: () => CD,
      o: () => uD
    });
    var cD = aD(40229);
    const mD = !1,
      kD = 12e3,
      TD = 101,
      vD = cD.e,
      nD = (() => {
        const DD = (kD / 1e3) ** (1 / (TD - 2)),
          ED = 1e3 / vD,
          aD = [0, 0];
        for (let cD = 2; cD <= TD; cD++) aD.push(aD[cD - 1] + Math.round(ED * DD ** (cD - 2)) * vD);
        return aD
      })();

    function sD(DD) {
      return DD < TD ? nD[DD + 1] - nD[DD] : kD
    }

    function ID(DD) {
      return DD <= TD ? nD[Math.max(DD, 1)] : nD[TD] + (DD - TD) * kD
    }

    function uD(DD) {
      let ED;
      if (DD >= nD[TD]) ED = TD + Math.floor((DD - nD[TD]) / kD);
      else
        for (ED = 1; nD[ED + 1] <= DD;) ED++;
      return {
        level: ED,
        xpIntoLevel: DD - ID(ED),
        xpForNextLevel: sD(ED)
      }
    }
    const yD = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      SD = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function CD(DD) {
      return SD[function(DD) {
        var ED;
        return (null !== (ED = yD.findLast((ED => {
          let [, aD] = ED;
          return DD >= aD
        }))) && void 0 !== ED ? ED : yD[0])[0]
      }(DD)]
    }
    const FD = "trophy"
  },
  42857: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      c: () => vD,
      d: () => yD,
      f: () => sD,
      j: () => SD
    });
    var cD = aD(140),
      mD = aD(5173),
      kD = aD(5182),
      TD = aD(5169);
    const vD = 3,
      nD = 64,
      sD = 20,
      ID = 64,
      uD = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function yD() {
      return {
        unlocks: (0, cD.e)(),
        claims: (0, cD.e)(),
        counters: (0, cD.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, cD.e)(),
        companions: (0, cD.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, cD.e)(),
        schema: uD,
        unknownFields: (0, cD.e)()
      }
    }

    function SD(DD) {
      const ED = new Set(DD.filter((DD => {
          var ED;
          return "string" === typeof DD && (null === (ED = (0, mD.k)(DD)) || void 0 === ED ? void 0 : ED.scope) === kD.db
        }))),
        aD = TD.f.filter((DD => ED.has(DD)));
      return [...new Set([...aD, ...ED])].slice(0, ID)
    }
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);