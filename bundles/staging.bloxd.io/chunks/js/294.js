export const id = 294;
export const ids = [293, 294, 315];
export const modules = {
  42035: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF,
      f: () => CF,
      j: () => GF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(4422),
      ZF = yF(42056),
      pF = yF(42081),
      uF = yF(1469),
      HF = yF(42043),
      NF = yF(42075),
      rF = yF(1343);

    function AF(FF) {
      let {
        achievementKey: LF,
        unlockedAt: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, uF.H)(), pF = (0, UF.h)(LF), AF = ZF.d.getDefinition(LF);
      if (!pF || !AF) return null;
      const CF = null === yF ? AF.title : `${AF.title}\n${EF("achievements:unlockedOn",{date:(0,NF.c)(VF.code,yF)})}`;
      return (0, rF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: CF,
        children: (0, rF.jsx)(HF.c, {
          scope: pF.scope,
          id: pF.name,
          locked: !1
        })
      })
    }

    function CF(FF) {
      var LF;
      let {
        unlock: yF,
        onPick: EF
      } = FF;
      const {
        t: VF
      } = (0, uF.H)(), UF = null === yF.achKey ? null : ZF.d.getDefinition(yF.achKey);
      if (null !== yF.achKey && !UF) return null;
      const pF = null !== yF.achKey ? (0, rF.jsx)(AF, {
        achievementKey: yF.achKey,
        unlockedAt: yF.achUnlockedAt
      }) : (0, rF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: VF("achievements:secretTitle"),
        children: (0, rF.jsx)(JF, {
          scope: yF.achScope
        })
      });
      return EF ? (0, rF.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (LF = null === UF || void 0 === UF ? void 0 : UF.title) && void 0 !== LF ? LF : VF("achievements:secretTitle"),
        onClick: EF,
        children: pF
      }) : pF
    }

    function JF(FF) {
      let {
        scope: LF
      } = FF;
      return (0, rF.jsx)(HF.c, {
        scope: LF,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function GF(FF) {
      return ZF.d.getKnownKeys(FF)
    }

    function eF(FF) {
      let {
        showcase: LF,
        compact: yF = !1,
        showsEmptySlots: EF = !1,
        onPick: UF
      } = FF;
      const uF = GF(LF);
      return (0, rF.jsx)("div", {
        className: VF()("AchievementShowcaseBanner", {
          Compact: yF
        }),
        children: Array.from({
          length: EF ? pF.g : uF.length
        }, ((FF, LF) => {
          const EF = LF < uF.length ? uF[LF] : null,
            pF = null === EF ? null : ZF.d.getDefinition(EF),
            HF = (0, rF.jsxs)(rF.Fragment, {
              children: [null !== EF && (0, rF.jsx)(AF, {
                achievementKey: EF,
                unlockedAt: null
              }), !yF && pF && (0, rF.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: pF.title
              })]
            });
          return UF && null !== EF && pF ? (0, rF.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": pF.title,
            onClick: () => {
              UF(EF)
            },
            children: HF
          }, EF) : (0, rF.jsx)("div", {
            className: VF()("AchievementShowcaseSlot", {
              Empty: null === pF
            }),
            children: HF
          }, null !== EF && void 0 !== EF ? EF : `empty${LF}`)
        }))
      })
    }
  },
  42018: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ProfileCardAchievements: () => AF,
      default: () => rF
    });
    yF(42027);
    var EF = yF(41653),
      VF = yF(1469),
      UF = yF(1824),
      ZF = yF(42035),
      pF = yF(42075),
      uF = yF(42083),
      HF = yF(42089),
      NF = yF(1343);

    function rF(FF) {
      let {
        player: LF
      } = FF;
      const yF = (0, uF.usePlayerAchievements)((0, uF.getPlayerAchievementsRequest)(LF));
      return "loaded" === yF.status && null !== yF.response.achView && (0, HF.n)(yF.response.achView, !1) ? (0, NF.jsx)(AF, {
        view: yF.response.achView
      }) : null
    }

    function AF(FF) {
      var LF;
      let {
        view: yF
      } = FF;
      const {
        t: uF,
        selectedLanguage: HF
      } = (0, VF.H)();
      if (!EF.c && 0 === yF.achShowcase.length) return null;
      const rF = (0, EF.j)(null !== (LF = yF.achXp) && void 0 !== LF ? LF : 0);
      return (0, NF.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [EF.c && (0, NF.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, pF.Y)(uF, HF.code, rF),
          style: {
            color: (0, EF.f)(rF.level)
          },
          children: [(0, NF.jsx)(UF.b, {
            name: "trophy"
          }), uF("achievements:accountLevel", {
            level: rF.level.toLocaleString(HF.code)
          })]
        }), (0, NF.jsx)(ZF.e, {
          showcase: yF.achShowcase,
          compact: !0
        })]
      })
    }
  },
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
  },
  42089: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      e: () => uF,
      g: () => rF,
      i: () => HF,
      l: () => ZF,
      n: () => pF
    });
    var EF = yF(42056),
      VF = yF(4427),
      UF = yF(4422);

    function ZF(FF) {
      return FF.achRecent.length > 0 || FF.achSets.some((FF => FF.achUnlocked > 0))
    }

    function pF(FF, LF) {
      var yF;
      return LF || (null !== (yF = FF.achXp) && void 0 !== yF ? yF : 0) > 0 || ZF(FF)
    }

    function uF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF.d;
      const ZF = [],
        pF = [];
      let uF = 0;
      for (const EF of FF) {
        const FF = yF.getDefinition(EF);
        FF && yF.givesClaimAt(EF, LF) && (yF.isClaimableIn(EF, []) ? (ZF.push(EF), uF += (0, VF.nb)(FF)) : pF.push((0, UF.h)(EF).scope))
      }
      if (0 === ZF.length && 0 === pF.length) return null;
      const HF = new Set(pF);
      return {
        keys: ZF,
        xp: uF,
        inGames: pF.length,
        inGameScope: 1 === HF.size ? [...HF][0] : null
      }
    }

    function HF(FF) {
      return FF.achSets.filter((FF => FF.achScope !== VF.pb && FF.achUnlocked > 0)).sort(((FF, LF) => LF.achUnlocked - FF.achUnlocked || LF.achUnlocked / LF.achTotal - FF.achUnlocked / FF.achTotal))
    }
    const NF = 4;

    function rF(FF) {
      return FF > NF + 1 ? NF : FF
    }

    function AF(FF) {
      return FF.achRecent.filter((LF => null === LF.achKey || !FF.achShowcase.includes(LF.achKey)))
    }
  },
  41653: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => GF,
      f: () => JF,
      j: () => rF
    });
    var EF = yF(39442);
    const VF = !1,
      UF = 12e3,
      ZF = 101,
      pF = EF.c,
      uF = (() => {
        const FF = (UF / 1e3) ** (1 / (ZF - 2)),
          LF = 1e3 / pF,
          yF = [0, 0];
        for (let EF = 2; EF <= ZF; EF++) yF.push(yF[EF - 1] + Math.round(LF * FF ** (EF - 2)) * pF);
        return yF
      })();

    function HF(FF) {
      return FF < ZF ? uF[FF + 1] - uF[FF] : UF
    }

    function NF(FF) {
      return FF <= ZF ? uF[Math.max(FF, 1)] : uF[ZF] + (FF - ZF) * UF
    }

    function rF(FF) {
      let LF;
      if (FF >= uF[ZF]) LF = ZF + Math.floor((FF - uF[ZF]) / UF);
      else
        for (LF = 1; uF[LF + 1] <= FF;) LF++;
      return {
        level: LF,
        xpIntoLevel: FF - NF(LF),
        xpForNextLevel: HF(LF)
      }
    }
    const AF = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      CF = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JF(FF) {
      return CF[function(FF) {
        var LF;
        return (null !== (LF = AF.findLast((LF => {
          let [, yF] = LF;
          return FF >= yF
        }))) && void 0 !== LF ? LF : AF[0])[0]
      }(FF)]
    }
    const GF = "trophy"
  },
  42081: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => pF,
      i: () => AF,
      m: () => HF,
      n: () => CF
    });
    var EF = yF(144),
      VF = yF(4422),
      UF = yF(4427),
      ZF = yF(4415);
    const pF = 3,
      uF = 64,
      HF = 20,
      NF = 64,
      rF = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AF() {
      return {
        unlocks: (0, EF.e)(),
        claims: (0, EF.e)(),
        counters: (0, EF.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, EF.e)(),
        companions: (0, EF.e)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, EF.e)(),
        schema: rF,
        unknownFields: (0, EF.e)()
      }
    }

    function CF(FF) {
      const LF = new Set(FF.filter((FF => {
          var LF;
          return "string" === typeof FF && (null === (LF = (0, VF.h)(FF)) || void 0 === LF ? void 0 : LF.scope) === UF.pb
        }))),
        yF = ZF.f.filter((FF => LF.has(FF)));
      return [...new Set([...yF, ...LF])].slice(0, NF)
    }
  },
  39442: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);