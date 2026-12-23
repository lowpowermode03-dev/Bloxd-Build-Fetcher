export const id = 293;
export const ids = [292, 293, 314];
export const modules = {
  41930: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      g: () => LV,
      i: () => RV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(4497),
      fV = FV(41940),
      KV = FV(41970),
      yV = FV(1565),
      IV = FV(41933),
      dV = FV(41961),
      XV = FV(1444);

    function MV(VV) {
      let {
        achievementKey: GV,
        unlockedAt: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, yV.D)(), KV = (0, lV.n)(GV), MV = fV.e.getDefinition(GV);
      if (!KV || !MV) return null;
      const LV = null === FV ? MV.title : `${MV.title}\n${kV("achievements:unlockedOn",{date:(0,dV.e)(iV.code,FV)})}`;
      return (0, XV.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LV,
        children: (0, XV.jsx)(IV.d, {
          scope: KV.scope,
          id: KV.name,
          locked: !1
        })
      })
    }

    function LV(VV) {
      var GV;
      let {
        unlock: FV,
        onPick: kV
      } = VV;
      const {
        t: iV
      } = (0, yV.D)(), lV = null === FV.achKey ? null : fV.e.getDefinition(FV.achKey);
      if (null !== FV.achKey && !lV) return null;
      const KV = null !== FV.achKey ? (0, XV.jsx)(MV, {
        achievementKey: FV.achKey,
        unlockedAt: FV.achUnlockedAt
      }) : (0, XV.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: iV("achievements:secretTitle"),
        children: (0, XV.jsx)(jV, {
          scope: FV.achScope
        })
      });
      return kV ? (0, XV.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (GV = null === lV || void 0 === lV ? void 0 : lV.title) && void 0 !== GV ? GV : iV("achievements:secretTitle"),
        onClick: kV,
        children: KV
      }) : KV
    }

    function jV(VV) {
      let {
        scope: GV
      } = VV;
      return (0, XV.jsx)(IV.d, {
        scope: GV,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function RV(VV) {
      return fV.e.getKnownKeys(VV)
    }

    function eV(VV) {
      let {
        showcase: GV,
        compact: FV = !1,
        showsEmptySlots: kV = !1,
        onPick: lV
      } = VV;
      const yV = RV(GV);
      return (0, XV.jsx)("div", {
        className: iV()("AchievementShowcaseBanner", {
          Compact: FV
        }),
        children: Array.from({
          length: kV ? KV.i : yV.length
        }, ((VV, GV) => {
          const kV = GV < yV.length ? yV[GV] : null,
            KV = null === kV ? null : fV.e.getDefinition(kV),
            IV = (0, XV.jsxs)(XV.Fragment, {
              children: [null !== kV && (0, XV.jsx)(MV, {
                achievementKey: kV,
                unlockedAt: null
              }), !FV && KV && (0, XV.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KV.title
              })]
            });
          return lV && null !== kV && KV ? (0, XV.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KV.title,
            onClick: () => {
              lV(kV)
            },
            children: IV
          }, kV) : (0, XV.jsx)("div", {
            className: iV()("AchievementShowcaseSlot", {
              Empty: null === KV
            }),
            children: IV
          }, null !== kV && void 0 !== kV ? kV : `empty${GV}`)
        }))
      })
    }
  },
  41921: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ProfileCardAchievements: () => MV,
      default: () => XV
    });
    FV(41924);
    var kV = FV(41541),
      iV = FV(1565),
      lV = FV(1897),
      fV = FV(41930),
      KV = FV(41961),
      yV = FV(41979),
      IV = FV(41984),
      dV = FV(1444);

    function XV(VV) {
      let {
        player: GV
      } = VV;
      const FV = (0, yV.usePlayerAchievements)((0, yV.getPlayerAchievementsRequest)(GV));
      return "loaded" === FV.status && null !== FV.response.achView && (0, IV.p)(FV.response.achView, !1) ? (0, dV.jsx)(MV, {
        view: FV.response.achView
      }) : null
    }

    function MV(VV) {
      var GV;
      let {
        view: FV
      } = VV;
      const {
        t: yV,
        selectedLanguage: IV
      } = (0, iV.D)();
      if (!kV.b && 0 === FV.achShowcase.length) return null;
      const XV = (0, kV.h)(null !== (GV = FV.achXp) && void 0 !== GV ? GV : 0);
      return (0, dV.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [kV.b && (0, dV.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, KV.L)(yV, IV.code, XV),
          style: {
            color: (0, kV.e)(XV.level)
          },
          children: [(0, dV.jsx)(lV.e, {
            name: "trophy"
          }), yV("achievements:accountLevel", {
            level: XV.level.toLocaleString(IV.code)
          })]
        }), (0, dV.jsx)(fV.e, {
          showcase: FV.achShowcase,
          compact: !0
        })]
      })
    }
  },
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
  },
  41984: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      g: () => yV,
      i: () => XV,
      m: () => IV,
      n: () => fV,
      p: () => KV
    });
    var kV = FV(41940),
      iV = FV(4500),
      lV = FV(4497);

    function fV(VV) {
      return VV.achRecent.length > 0 || VV.achSets.some((VV => VV.achUnlocked > 0))
    }

    function KV(VV, GV) {
      var FV;
      return GV || (null !== (FV = VV.achXp) && void 0 !== FV ? FV : 0) > 0 || fV(VV)
    }

    function yV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.e;
      const fV = [],
        KV = [];
      let yV = 0;
      for (const kV of VV) {
        const VV = FV.getDefinition(kV);
        VV && FV.givesClaimAt(kV, GV) && (FV.isClaimableIn(kV, []) ? (fV.push(kV), yV += (0, iV.Q)(VV)) : KV.push((0, lV.n)(kV).scope))
      }
      if (0 === fV.length && 0 === KV.length) return null;
      const IV = new Set(KV);
      return {
        keys: fV,
        xp: yV,
        inGames: KV.length,
        inGameScope: 1 === IV.size ? [...IV][0] : null
      }
    }

    function IV(VV) {
      return VV.achSets.filter((VV => VV.achScope !== iV.V && VV.achUnlocked > 0)).sort(((VV, GV) => GV.achUnlocked - VV.achUnlocked || GV.achUnlocked / GV.achTotal - VV.achUnlocked / VV.achTotal))
    }
    const dV = 4;

    function XV(VV) {
      return VV > dV + 1 ? dV : VV
    }

    function MV(VV) {
      return VV.achRecent.filter((GV => null === GV.achKey || !VV.achShowcase.includes(GV.achKey)))
    }
  },
  41541: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => RV,
      e: () => jV,
      h: () => XV
    });
    var kV = FV(39427);
    const iV = !1,
      lV = 12e3,
      fV = 101,
      KV = kV.d,
      yV = (() => {
        const VV = (lV / 1e3) ** (1 / (fV - 2)),
          GV = 1e3 / KV,
          FV = [0, 0];
        for (let kV = 2; kV <= fV; kV++) FV.push(FV[kV - 1] + Math.round(GV * VV ** (kV - 2)) * KV);
        return FV
      })();

    function IV(VV) {
      return VV < fV ? yV[VV + 1] - yV[VV] : lV
    }

    function dV(VV) {
      return VV <= fV ? yV[Math.max(VV, 1)] : yV[fV] + (VV - fV) * lV
    }

    function XV(VV) {
      let GV;
      if (VV >= yV[fV]) GV = fV + Math.floor((VV - yV[fV]) / lV);
      else
        for (GV = 1; yV[GV + 1] <= VV;) GV++;
      return {
        level: GV,
        xpIntoLevel: VV - dV(GV),
        xpForNextLevel: IV(GV)
      }
    }
    const MV = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LV = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jV(VV) {
      return LV[function(VV) {
        var GV;
        return (null !== (GV = MV.findLast((GV => {
          let [, FV] = GV;
          return VV >= FV
        }))) && void 0 !== GV ? GV : MV[0])[0]
      }(VV)]
    }
    const RV = "trophy"
  },
  41970: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => KV,
      m: () => MV,
      o: () => IV,
      q: () => LV
    });
    var kV = FV(162),
      iV = FV(4497),
      lV = FV(4500),
      fV = FV(4493);
    const KV = 3,
      yV = 64,
      IV = 20,
      dV = 64,
      XV = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function MV() {
      return {
        unlocks: (0, kV.h)(),
        claims: (0, kV.h)(),
        counters: (0, kV.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kV.h)(),
        companions: (0, kV.h)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, kV.h)(),
        schema: XV,
        unknownFields: (0, kV.h)()
      }
    }

    function LV(VV) {
      const GV = new Set(VV.filter((VV => {
          var GV;
          return "string" === typeof VV && (null === (GV = (0, iV.n)(VV)) || void 0 === GV ? void 0 : GV.scope) === lV.V
        }))),
        FV = fV.g.filter((VV => GV.has(VV)));
      return [...new Set([...FV, ...GV])].slice(0, dV)
    }
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);