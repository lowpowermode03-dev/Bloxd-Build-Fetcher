export const id = 312;
export const ids = [312];
export const modules = {
  42043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(42056),
      pF = yF(4422),
      uF = yF(42051),
      HF = yF(1824),
      NF = yF(1343);
    const rF = new Map;
    const AF = 128;
    let CF = 0;

    function JF(FF) {
      let {
        src: LF,
        silhouette: yF
      } = FF;
      const [VF] = (0, EF.useState)((() => CF++)), [UF, ZF] = (0, EF.useState)(!1);
      if (UF) return null;
      const pF = `AchievementArtOutline${VF}${yF?"Silhouette":""}`;
      return (0, NF.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, NF.jsxs)("filter", {
          id: pF,
          colorInterpolationFilters: "sRGB",
          children: [(0, NF.jsx)("feComponentTransfer", {
            in: yF ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, NF.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, NF.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), yF ? (0, NF.jsxs)(NF.Fragment, {
            children: [(0, NF.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, NF.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, NF.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, NF.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, NF.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, pF), (0, NF.jsx)("image", {
          href: LF,
          width: AF,
          height: AF,
          filter: `url(#${pF})`,
          onError: () => {
            ZF(!0)
          }
        })]
      })
    }
    const GF = (0, EF.memo)((function(FF) {
      let {
        scope: LF,
        id: yF,
        locked: VF,
        hidden: AF = !1,
        lockBadge: CF = !0,
        className: GF
      } = FF;
      const eF = function(FF) {
          var LF;
          const [yF, VF] = (0, EF.useState)(null);
          return (0, EF.useEffect)((() => {
            if (null === FF || rF.has(FF) || !(0, uF.b)(FF)) return;
            let LF = !0;
            return (0, uF.f)(FF).then((yF => {
              null !== yF && (rF.set(FF, yF), LF && VF({
                scope: FF,
                art: yF
              }))
            })), () => {
              LF = !1
            }
          }), [FF]), null === FF ? null : (null === yF || void 0 === yF ? void 0 : yF.scope) === FF ? yF.art : null !== (LF = rF.get(FF)) && void 0 !== LF ? LF : null
        }(AF ? null : LF),
        bF = eF && Object.hasOwn(eF, yF) ? eF[yF] : null,
        vF = AF ? null : function(FF, LF) {
          var yF, EF;
          return null !== (yF = null === (EF = ZF.d.getDefinition((0, pF.d)(FF, LF))) || void 0 === EF ? void 0 : EF.category) && void 0 !== yF ? yF : null
        }(LF, yF);
      return (0, NF.jsxs)("span", {
        className: UF()("AchievementIcon", vF && `AchievementTile-${vF}`, GF, {
          AchievementIconLocked: VF
        }),
        "aria-hidden": "true",
        children: [(0, NF.jsxs)("span", {
          className: "AchievementIconFace",
          children: [AF && (0, NF.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== bF && (0, NF.jsx)(JF, {
            src: bF,
            silhouette: VF
          }, bF)]
        }), VF && CF && (0, NF.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, NF.jsx)(HF.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42051: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      f: () => ZF
    });
    var EF = yF(4427);
    const VF = new Map([
      [EF.pb, () => yF.e(354).then((() => yF(54257))).then((FF => FF.default))]
    ]);

    function UF(FF) {
      return VF.has(FF)
    }
    async function ZF(FF) {
      const LF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF).get(FF);
      return LF ? LF().catch((LF => (console.error(`Failed to load achievement art for ${FF}`, LF), null))) : null
    }
  },
  42075: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => pF,
      D: () => wF,
      G: () => tF,
      J: () => MF,
      L: () => NF,
      N: () => eF,
      P: () => vF,
      R: () => CF,
      V: () => bF,
      Y: () => kF,
      _: () => AF,
      c: () => gF,
      e: () => fF,
      i: () => HF,
      l: () => aF,
      m: () => QF,
      p: () => XF,
      t: () => RF,
      x: () => qF
    });
    var EF = yF(4427),
      VF = yF(4422),
      UF = yF(42070),
      ZF = yF(5131);

    function pF(FF, LF) {
      return FF(`achievements:set_${LF}`)
    }
    const uF = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function HF(FF, LF, yF) {
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const UF = FF(uF[LF], {
        game: pF(FF, yF),
        minutes: EF.n
      });
      return null === VF ? UF : FF("achievements:countsInWithMaxPerMinute", {
        where: UF,
        max: VF
      })
    }

    function NF(FF, LF, yF, UF) {
      const ZF = UF.filter((FF => {
        var LF;
        return (null === (LF = (0, VF.h)(FF)) || void 0 === LF ? void 0 : LF.scope) === yF
      })).length;
      if (yF === EF.pb) return 1 === ZF ? FF("achievements:toastBackfillAccountOne") : FF("achievements:toastBackfillAccountMany", {
        count: ZF.toLocaleString(LF)
      });
      const uF = pF(FF, yF);
      return 1 === ZF ? FF("achievements:toastBackfillOne", {
        game: uF
      }) : FF("achievements:toastBackfillMany", {
        count: ZF.toLocaleString(LF),
        game: uF
      })
    }

    function rF(FF, LF, yF) {
      const EF = yF.amount.toLocaleString(LF);
      return 1 === yF.amount ? FF(`achievements:reward_${yF.currency}_one`, {
        count: EF
      }) : FF(`achievements:reward_${yF.currency}_many`, {
        count: EF
      })
    }

    function AF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, UF.l)((0, ZF.C)(FF))
    }

    function CF(FF, LF, yF) {
      return AF(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? JF(FF, LF, yF) : null
    }

    function JF(FF, LF, yF) {
      return yF > 0 ? FF("achievements:seasonPassXp", {
        xp: yF.toLocaleString(LF)
      }) : null
    }

    function GF(FF, LF, yF, EF) {
      const VF = null === yF ? [] : [yF];
      for (const UF of EF) VF.push(rF(FF, LF, UF));
      return VF
    }

    function eF(FF, LF, yF, EF) {
      return GF(FF, LF, CF(FF, LF, yF), EF)
    }

    function bF(FF, LF, yF, EF) {
      return GF(FF, LF, JF(FF, LF, yF), EF)
    }

    function vF(FF, LF, yF, EF, VF) {
      const UF = eF(FF, LF, yF, EF);
      if (0 === UF.length) return null;
      const ZF = 1 === UF.length ? UF[0] : FF("achievements:claimAnd", {
        first: UF.slice(0, -1).join(", "),
        last: UF.at(-1)
      });
      return null === VF ? ZF : FF("achievements:toastClaimIn", {
        what: ZF,
        game: pF(FF, VF)
      })
    }

    function QF(FF, LF) {
      return FF(`achievements:difficulty_${LF}`)
    }

    function MF(FF, LF) {
      return LF.hidden ? FF("achievements:secretTitle") : LF.definition.title
    }

    function wF(FF, LF) {
      return FF("achievements:tier", {
        tier: `${LF.index}/${LF.count}`
      })
    }

    function aF(FF, LF) {
      return LF.hidden ? LF.definition.hint ? FF("achievements:secretHint", {
        hint: LF.definition.hint
      }) : "" : LF.definition.description
    }

    function RF(FF, LF) {
      return null !== LF.unlockedAt || LF.hidden || null === LF.progressLimit ? null : FF(`achievements:progressLimit_${LF.progressLimit}`)
    }

    function qF(FF, LF, yF) {
      const EF = FF(`achievements:rarity_${yF.tier}`);
      if (yF.percent > 0 && yF.percent < .1) return FF("achievements:rarityUnderTenth", {
        tier: EF
      });
      const VF = yF.percent < 1 ? 1 : 0;
      return FF("achievements:rarityLine", {
        tier: EF,
        percent: (Math.floor(yF.percent * 10 ** VF) / 10 ** VF).toLocaleString(LF, {
          maximumFractionDigits: VF
        })
      })
    }

    function gF(FF, LF) {
      return new Date(1e3 * LF).toLocaleDateString(FF, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function fF(FF, LF) {
      return new Date(LF).toLocaleDateString(FF, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function tF(FF, LF, yF) {
      return FF(`achievements:timeLeft_${yF.unit}`, {
        count: yF.count.toLocaleString(LF)
      })
    }

    function XF(FF, LF, yF) {
      return FF("achievements:endsIn", {
        time: tF(FF, LF, yF)
      })
    }

    function kF(FF, LF, yF) {
      return FF("achievements:levelProgress", {
        value: yF.xpIntoLevel.toLocaleString(LF),
        target: yF.xpForNextLevel.toLocaleString(LF),
        next: (yF.level + 1).toLocaleString(LF)
      })
    }
  },
  42027: (FF, LF, yF) => {
    const EF = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, yF(1469).d)(EF)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);