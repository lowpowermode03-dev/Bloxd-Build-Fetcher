export const id = 294;
export const ids = [293, 294, 315];
export const modules = {
  41928: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      e: () => HI,
      i: () => cI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(4328),
      KI = eI(41942),
      SI = eI(41970),
      fI = eI(1438),
      GI = eI(41934),
      uI = eI(41964),
      yI = eI(1336);

    function TI(II) {
      let {
        achievementKey: LI,
        unlockedAt: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, fI.C)(), SI = (0, aI.l)(LI), TI = KI.d.getDefinition(LI);
      if (!SI || !TI) return null;
      const HI = null === eI ? TI.title : `${TI.title}\n${AI("achievements:unlockedOn",{date:(0,uI.c)(XI.code,eI)})}`;
      return (0, yI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: HI,
        children: (0, yI.jsx)(GI.d, {
          scope: SI.scope,
          id: SI.name,
          locked: !1
        })
      })
    }

    function HI(II) {
      var LI;
      let {
        unlock: eI,
        onPick: AI
      } = II;
      const {
        t: XI
      } = (0, fI.C)(), aI = null === eI.achKey ? null : KI.d.getDefinition(eI.achKey);
      if (null !== eI.achKey && !aI) return null;
      const SI = null !== eI.achKey ? (0, yI.jsx)(TI, {
        achievementKey: eI.achKey,
        unlockedAt: eI.achUnlockedAt
      }) : (0, yI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: XI("achievements:secretTitle"),
        children: (0, yI.jsx)(vI, {
          scope: eI.achScope
        })
      });
      return AI ? (0, yI.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (LI = null === aI || void 0 === aI ? void 0 : aI.title) && void 0 !== LI ? LI : XI("achievements:secretTitle"),
        onClick: AI,
        children: SI
      }) : SI
    }

    function vI(II) {
      let {
        scope: LI
      } = II;
      return (0, yI.jsx)(GI.d, {
        scope: LI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function cI(II) {
      return KI.d.getKnownKeys(II)
    }

    function JI(II) {
      let {
        showcase: LI,
        compact: eI = !1,
        showsEmptySlots: AI = !1,
        onPick: aI
      } = II;
      const fI = cI(LI);
      return (0, yI.jsx)("div", {
        className: XI()("AchievementShowcaseBanner", {
          Compact: eI
        }),
        children: Array.from({
          length: AI ? SI.i : fI.length
        }, ((II, LI) => {
          const AI = LI < fI.length ? fI[LI] : null,
            SI = null === AI ? null : KI.d.getDefinition(AI),
            GI = (0, yI.jsxs)(yI.Fragment, {
              children: [null !== AI && (0, yI.jsx)(TI, {
                achievementKey: AI,
                unlockedAt: null
              }), !eI && SI && (0, yI.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: SI.title
              })]
            });
          return aI && null !== AI && SI ? (0, yI.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": SI.title,
            onClick: () => {
              aI(AI)
            },
            children: GI
          }, AI) : (0, yI.jsx)("div", {
            className: XI()("AchievementShowcaseSlot", {
              Empty: null === SI
            }),
            children: GI
          }, null !== AI && void 0 !== AI ? AI : `empty${LI}`)
        }))
      })
    }
  },
  41914: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ProfileCardAchievements: () => TI,
      default: () => yI
    });
    eI(41922);
    var AI = eI(41534),
      XI = eI(1438),
      aI = eI(1771),
      KI = eI(41928),
      SI = eI(41964),
      fI = eI(41975),
      GI = eI(41982),
      uI = eI(1336);

    function yI(II) {
      let {
        player: LI
      } = II;
      const eI = (0, fI.usePlayerAchievements)((0, fI.getPlayerAchievementsRequest)(LI));
      return "loaded" === eI.status && null !== eI.response.achView && (0, GI.p)(eI.response.achView, !1) ? (0, uI.jsx)(TI, {
        view: eI.response.achView
      }) : null
    }

    function TI(II) {
      var LI;
      let {
        view: eI
      } = II;
      const {
        t: fI,
        selectedLanguage: GI
      } = (0, XI.C)();
      if (!AI.b && 0 === eI.achShowcase.length) return null;
      const yI = (0, AI.e)(null !== (LI = eI.achXp) && void 0 !== LI ? LI : 0);
      return (0, uI.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [AI.b && (0, uI.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, SI.U)(fI, GI.code, yI),
          style: {
            color: (0, AI.d)(yI.level)
          },
          children: [(0, uI.jsx)(aI.d, {
            name: "trophy"
          }), fI("achievements:accountLevel", {
            level: yI.level.toLocaleString(GI.code)
          })]
        }), (0, uI.jsx)(KI.d, {
          showcase: eI.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41975: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      getPlayerAchievementsRequest: () => dI,
      invalidatePlayerAchievements: () => cI,
      prefetchPlayerAchievements: () => CI,
      usePlayerAchievements: () => wI
    });
    var AI = eI(73),
      XI = eI(2145),
      aI = eI.n(XI),
      KI = eI(707),
      SI = eI(725),
      fI = eI(2337),
      GI = eI(1905),
      uI = eI(2156),
      yI = eI(2151),
      TI = eI(1367);
    const HI = new(aI())({
        ttl: 6e4,
        max: 100
      }),
      vI = new Set;

    function cI() {
      HI.clear();
      for (const II of vI) II()
    }

    function JI(II) {
      var LI, eI, AI;
      return `${null!==(LI=II.playerUrlId)&&void 0!==LI?LI:""}|${null!==(eI=II.playerLowerCaseName)&&void 0!==eI?eI:""}|${null!==(AI=II.achScope)&&void 0!==AI?AI:""}|${!0===II.achAll}`
    }
    const BI = new Set([420, 435]),
      hI = new WeakSet;
    const pI = 1500;

    function zI(II, LI) {
      const eI = JI(LI),
        AI = HI.get(eI);
      if ((null === AI || void 0 === AI ? void 0 : AI.userContext) === II) return AI.response;
      const XI = async function(II, LI) {
        try {
          return await II()
        } catch (AI) {
          var eI;
          if (!(AI instanceof KI.d) || 429 !== AI.httpCode) throw AI;
          if (await (0, SI.L)((0, uI.k)(Math.max(pI, null !== (eI = AI.retryAfterMs) && void 0 !== eI ? eI : 0))), !LI()) throw hI.add(AI), AI;
          return II()
        }
      }((() => GI.b.makeSocialApiRequest("/social/get-player-achievements", II, LI)), (() => {
        var II;
        return (null === (II = HI.get(eI)) || void 0 === II ? void 0 : II.response) === XI
      })).then((II => function(II) {
        var LI, eI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (LI = II.achReleasedScopes) && void 0 !== LI ? LI : [],
          achOwnAll: null !== (eI = II.achOwnAll) && void 0 !== eI ? eI : null
        }
      }(II)));
      return HI.set(eI, {
        userContext: II,
        response: XI
      }), XI.catch((II => {
        var LI;
        ! function(II) {
          II instanceof KI.d && BI.has(II.httpCode) || II instanceof Error && hI.has(II) || (0, fI.reportClientError)("uncaught", II, `achievements_${(0,yI.k)(II)}`)
        }(II), (null === (LI = HI.get(eI)) || void 0 === LI ? void 0 : LI.response) === XI && HI.delete(eI)
      })), XI
    }

    function dI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function CI(II, LI) {
      zI(II, dI(LI))
    }

    function wI(II) {
      const {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, TI.d)(), XI = null === II || void 0 === II ? void 0 : II.playerUrlId, aI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, KI = null === II || void 0 === II ? void 0 : II.achScope, SI = null === II || void 0 === II ? void 0 : II.achAll, fI = II && JI(II), [GI, uI] = (0, AI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [yI, HI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        const II = () => {
          HI((II => II + 1))
        };
        return vI.add(II), () => {
          vI.delete(II)
        }
      }), []), (0, AI.useEffect)((() => {
        if (null === fI || eI) return;
        let II = !0;
        return uI((II => II.key === fI && II.userContext === LI && "loaded" === II.state.status ? II : {
          key: fI,
          userContext: LI,
          state: {
            status: "loading"
          }
        })), zI(LI, {
          playerUrlId: XI,
          playerLowerCaseName: aI,
          achScope: KI,
          achAll: SI
        }).then((eI => {
          II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "loaded",
              response: eI
            }
          })
        })).catch((eI => {
          console.error("Failed to load player achievements", eI), II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [fI, eI, LI, yI]), GI.key === fI ? GI.state : {
        status: "loading"
      }
    }
  },
  41982: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      g: () => fI,
      i: () => yI,
      l: () => GI,
      o: () => KI,
      p: () => SI
    });
    var AI = eI(41942),
      XI = eI(4335),
      aI = eI(4328);

    function KI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function SI(II, LI) {
      var eI;
      return LI || (null !== (eI = II.achXp) && void 0 !== eI ? eI : 0) > 0 || KI(II)
    }

    function fI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI.d;
      const KI = [],
        SI = [];
      let fI = 0;
      for (const AI of II) {
        const II = eI.getDefinition(AI);
        II && eI.givesClaimAt(AI, LI) && (eI.isClaimableIn(AI, []) ? (KI.push(AI), fI += (0, XI.bb)(II)) : SI.push((0, aI.l)(AI).scope))
      }
      if (0 === KI.length && 0 === SI.length) return null;
      const GI = new Set(SI);
      return {
        keys: KI,
        xp: fI,
        inGames: SI.length,
        inGameScope: 1 === GI.size ? [...GI][0] : null
      }
    }

    function GI(II) {
      return II.achSets.filter((II => II.achScope !== XI.eb && II.achUnlocked > 0)).sort(((II, LI) => LI.achUnlocked - II.achUnlocked || LI.achUnlocked / LI.achTotal - II.achUnlocked / II.achTotal))
    }
    const uI = 4;

    function yI(II) {
      return II > uI + 1 ? uI : II
    }

    function TI(II) {
      return II.achRecent.filter((LI => null === LI.achKey || !II.achShowcase.includes(LI.achKey)))
    }
  },
  41534: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => cI,
      d: () => vI,
      e: () => yI
    });
    var AI = eI(39339);
    const XI = !1,
      aI = 12e3,
      KI = 101,
      SI = AI.d,
      fI = (() => {
        const II = (aI / 1e3) ** (1 / (KI - 2)),
          LI = 1e3 / SI,
          eI = [0, 0];
        for (let AI = 2; AI <= KI; AI++) eI.push(eI[AI - 1] + Math.round(LI * II ** (AI - 2)) * SI);
        return eI
      })();

    function GI(II) {
      return II < KI ? fI[II + 1] - fI[II] : aI
    }

    function uI(II) {
      return II <= KI ? fI[Math.max(II, 1)] : fI[KI] + (II - KI) * aI
    }

    function yI(II) {
      let LI;
      if (II >= fI[KI]) LI = KI + Math.floor((II - fI[KI]) / aI);
      else
        for (LI = 1; fI[LI + 1] <= II;) LI++;
      return {
        level: LI,
        xpIntoLevel: II - uI(LI),
        xpForNextLevel: GI(LI)
      }
    }
    const TI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      HI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function vI(II) {
      return HI[function(II) {
        var LI;
        return (null !== (LI = TI.findLast((LI => {
          let [, eI] = LI;
          return II >= eI
        }))) && void 0 !== LI ? LI : TI[0])[0]
      }(II)]
    }
    const cI = "trophy"
  },
  41970: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      i: () => SI,
      l: () => TI,
      n: () => GI,
      r: () => HI
    });
    var AI = eI(162),
      XI = eI(4328),
      aI = eI(4335),
      KI = eI(4326);
    const SI = 3,
      fI = 64,
      GI = 20,
      uI = 64,
      yI = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function TI() {
      return {
        unlocks: (0, AI.h)(),
        claims: (0, AI.h)(),
        counters: (0, AI.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, AI.h)(),
        companions: (0, AI.h)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, AI.h)(),
        schema: yI,
        unknownFields: (0, AI.h)()
      }
    }

    function HI(II) {
      const LI = new Set(II.filter((II => {
          var LI;
          return "string" === typeof II && (null === (LI = (0, XI.l)(II)) || void 0 === LI ? void 0 : LI.scope) === aI.eb
        }))),
        eI = KI.i.filter((II => LI.has(II)));
      return [...new Set([...eI, ...LI])].slice(0, uI)
    }
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);