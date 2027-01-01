export const id = 300;
export const ids = [299, 300, 323];
export const modules = {
  42798: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      f: () => MC,
      j: () => iC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(5296),
      gC = zC(42808),
      yC = zC(42832),
      kC = zC(1598),
      GC = zC(42800),
      vC = zC(42824),
      pC = zC(1449);

    function nC(CC) {
      let {
        achievementKey: FC,
        unlockedAt: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, kC.D)(), yC = (0, cC.h)(FC), nC = gC.e.getDefinition(FC);
      if (!yC || !nC) return null;
      const MC = null === zC ? nC.title : `${nC.title}\n${IC("achievements:unlockedOn",{date:(0,vC.e)(wC.code,zC)})}`;
      return (0, pC.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: MC,
        children: (0, pC.jsx)(GC.b, {
          scope: yC.scope,
          id: yC.name,
          locked: !1
        })
      })
    }

    function MC(CC) {
      var FC;
      let {
        unlock: zC,
        onPick: IC
      } = CC;
      const {
        t: wC
      } = (0, kC.D)(), cC = null === zC.achKey ? null : gC.e.getDefinition(zC.achKey);
      if (null !== zC.achKey && !cC) return null;
      const yC = null !== zC.achKey ? (0, pC.jsx)(nC, {
        achievementKey: zC.achKey,
        unlockedAt: zC.achUnlockedAt
      }) : (0, pC.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: wC("achievements:secretTitle"),
        children: (0, pC.jsx)(NC, {
          scope: zC.achScope
        })
      });
      return IC ? (0, pC.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (FC = null === cC || void 0 === cC ? void 0 : cC.title) && void 0 !== FC ? FC : wC("achievements:secretTitle"),
        onClick: IC,
        children: yC
      }) : yC
    }

    function NC(CC) {
      let {
        scope: FC
      } = CC;
      return (0, pC.jsx)(GC.b, {
        scope: FC,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function iC(CC) {
      return gC.e.getKnownKeys(CC)
    }

    function tC(CC) {
      let {
        showcase: FC,
        compact: zC = !1,
        showsEmptySlots: IC = !1,
        onPick: cC
      } = CC;
      const kC = iC(FC);
      return (0, pC.jsx)("div", {
        className: wC()("AchievementShowcaseBanner", {
          Compact: zC
        }),
        children: Array.from({
          length: IC ? yC.g : kC.length
        }, ((CC, FC) => {
          const IC = FC < kC.length ? kC[FC] : null,
            yC = null === IC ? null : gC.e.getDefinition(IC),
            GC = (0, pC.jsxs)(pC.Fragment, {
              children: [null !== IC && (0, pC.jsx)(nC, {
                achievementKey: IC,
                unlockedAt: null
              }), !zC && yC && (0, pC.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: yC.title
              })]
            });
          return cC && null !== IC && yC ? (0, pC.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": yC.title,
            onClick: () => {
              cC(IC)
            },
            children: GC
          }, IC) : (0, pC.jsx)("div", {
            className: wC()("AchievementShowcaseSlot", {
              Empty: null === yC
            }),
            children: GC
          }, null !== IC && void 0 !== IC ? IC : `empty${FC}`)
        }))
      })
    }
  },
  42784: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ProfileCardAchievements: () => nC,
      default: () => pC
    });
    zC(42790);
    var IC = zC(42367),
      wC = zC(1598),
      cC = zC(1918),
      gC = zC(42798),
      yC = zC(42824),
      kC = zC(42835),
      GC = zC(42837),
      vC = zC(1449);

    function pC(CC) {
      let {
        player: FC
      } = CC;
      const zC = (0, kC.usePlayerAchievements)((0, kC.getPlayerAchievementsRequest)(FC));
      return "loaded" === zC.status && null !== zC.response.achView && (0, GC.q)(zC.response.achView, !1) ? (0, vC.jsx)(nC, {
        view: zC.response.achView
      }) : null
    }

    function nC(CC) {
      var FC;
      let {
        view: zC
      } = CC;
      const {
        t: kC,
        selectedLanguage: GC
      } = (0, wC.D)();
      if (!IC.b && 0 === zC.achShowcase.length) return null;
      const pC = (0, IC.j)(null !== (FC = zC.achXp) && void 0 !== FC ? FC : 0);
      return (0, vC.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [IC.b && (0, vC.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, yC.S)(kC, GC.code, pC),
          style: {
            color: (0, IC.f)(pC.level)
          },
          children: [(0, vC.jsx)(cC.d, {
            name: "trophy"
          }), kC("achievements:accountLevel", {
            level: pC.level.toLocaleString(GC.code)
          })]
        }), (0, vC.jsx)(gC.b, {
          showcase: zC.achShowcase,
          compact: !0
        })]
      })
    }
  },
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
  },
  42837: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      e: () => kC,
      h: () => pC,
      k: () => GC,
      n: () => gC,
      q: () => yC
    });
    var IC = zC(42808),
      wC = zC(5305),
      cC = zC(5296);

    function gC(CC) {
      return CC.achRecent.length > 0 || CC.achSets.some((CC => CC.achUnlocked > 0))
    }

    function yC(CC, FC) {
      var zC;
      return FC || (null !== (zC = CC.achXp) && void 0 !== zC ? zC : 0) > 0 || gC(CC)
    }

    function kC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC.e;
      const gC = [],
        yC = [];
      let kC = 0;
      for (const IC of CC) {
        const CC = zC.getDefinition(IC);
        CC && zC.givesClaimAt(IC, FC) && (zC.isClaimableIn(IC, []) ? (gC.push(IC), kC += (0, wC.X)(CC)) : yC.push((0, cC.h)(IC).scope))
      }
      if (0 === gC.length && 0 === yC.length) return null;
      const GC = new Set(yC);
      return {
        keys: gC,
        xp: kC,
        inGames: yC.length,
        inGameScope: 1 === GC.size ? [...GC][0] : null
      }
    }

    function GC(CC) {
      return CC.achSets.filter((CC => CC.achScope !== wC.db && CC.achUnlocked > 0)).sort(((CC, FC) => FC.achUnlocked - CC.achUnlocked || FC.achUnlocked / FC.achTotal - CC.achUnlocked / CC.achTotal))
    }
    const vC = 4;

    function pC(CC) {
      return CC > vC + 1 ? vC : CC
    }

    function nC(CC) {
      return CC.achRecent.filter((FC => null === FC.achKey || !CC.achShowcase.includes(FC.achKey)))
    }
  },
  42367: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => tC,
      f: () => iC,
      j: () => pC
    });
    var IC = zC(40189);
    const wC = !1,
      cC = 12e3,
      gC = 101,
      yC = IC.e,
      kC = (() => {
        const CC = (cC / 1e3) ** (1 / (gC - 2)),
          FC = 1e3 / yC,
          zC = [0, 0];
        for (let IC = 2; IC <= gC; IC++) zC.push(zC[IC - 1] + Math.round(FC * CC ** (IC - 2)) * yC);
        return zC
      })();

    function GC(CC) {
      return CC < gC ? kC[CC + 1] - kC[CC] : cC
    }

    function vC(CC) {
      return CC <= gC ? kC[Math.max(CC, 1)] : kC[gC] + (CC - gC) * cC
    }

    function pC(CC) {
      let FC;
      if (CC >= kC[gC]) FC = gC + Math.floor((CC - kC[gC]) / cC);
      else
        for (FC = 1; kC[FC + 1] <= CC;) FC++;
      return {
        level: FC,
        xpIntoLevel: CC - vC(FC),
        xpForNextLevel: GC(FC)
      }
    }
    const nC = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      MC = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function NC(CC) {
      var FC;
      return (null !== (FC = nC.findLast((FC => {
        let [, zC] = FC;
        return CC >= zC
      }))) && void 0 !== FC ? FC : nC[0])[0]
    }

    function iC(CC) {
      return MC[NC(CC)]
    }
    const tC = "trophy"
  },
  42832: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      g: () => yC,
      h: () => nC,
      k: () => GC,
      n: () => MC
    });
    var IC = zC(156),
      wC = zC(5296),
      cC = zC(5305),
      gC = zC(5289);
    const yC = 3,
      kC = 64,
      GC = 20,
      vC = 64,
      pC = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function nC() {
      return {
        unlocks: (0, IC.e)(),
        claims: (0, IC.e)(),
        counters: (0, IC.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, IC.e)(),
        companions: (0, IC.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, IC.e)(),
        schema: pC,
        unknownFields: (0, IC.e)()
      }
    }

    function MC(CC) {
      const FC = new Set(CC.filter((CC => {
          var FC;
          return "string" === typeof CC && (null === (FC = (0, wC.h)(CC)) || void 0 === FC ? void 0 : FC.scope) === cC.db
        }))),
        zC = gC.f.filter((CC => FC.has(CC)));
      return [...new Set([...zC, ...FC])].slice(0, vC)
    }
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);