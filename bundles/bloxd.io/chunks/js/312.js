export const id = 312;
export const ids = [312];
export const modules = {
  41934: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(41942),
      SI = eI(4328),
      fI = eI(41937),
      GI = eI(1771),
      uI = eI(1336);
    const yI = new Map;
    const TI = 128;
    let HI = 0;

    function vI(II) {
      let {
        src: LI,
        silhouette: eI
      } = II;
      const [XI] = (0, AI.useState)((() => HI++)), [aI, KI] = (0, AI.useState)(!1);
      if (aI) return null;
      const SI = `AchievementArtOutline${XI}${eI?"Silhouette":""}`;
      return (0, uI.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, uI.jsxs)("filter", {
          id: SI,
          colorInterpolationFilters: "sRGB",
          children: [(0, uI.jsx)("feComponentTransfer", {
            in: eI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, uI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, uI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eI ? (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, uI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, uI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, uI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, uI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, SI), (0, uI.jsx)("image", {
          href: LI,
          width: TI,
          height: TI,
          filter: `url(#${SI})`,
          onError: () => {
            KI(!0)
          }
        })]
      })
    }
    const cI = (0, AI.memo)((function(II) {
      let {
        scope: LI,
        id: eI,
        locked: XI,
        hidden: TI = !1,
        lockBadge: HI = !0,
        className: cI
      } = II;
      const JI = function(II) {
          var LI;
          const [eI, XI] = (0, AI.useState)(null);
          return (0, AI.useEffect)((() => {
            if (null === II || yI.has(II) || !(0, fI.d)(II)) return;
            let LI = !0;
            return (0, fI.g)(II).then((eI => {
              null !== eI && (yI.set(II, eI), LI && XI({
                scope: II,
                art: eI
              }))
            })), () => {
              LI = !1
            }
          }), [II]), null === II ? null : (null === eI || void 0 === eI ? void 0 : eI.scope) === II ? eI.art : null !== (LI = yI.get(II)) && void 0 !== LI ? LI : null
        }(TI ? null : LI),
        BI = JI && Object.hasOwn(JI, eI) ? JI[eI] : null,
        hI = TI ? null : function(II, LI) {
          var eI, AI;
          return null !== (eI = null === (AI = KI.d.getDefinition((0, SI.g)(II, LI))) || void 0 === AI ? void 0 : AI.category) && void 0 !== eI ? eI : null
        }(LI, eI);
      return (0, uI.jsxs)("span", {
        className: aI()("AchievementIcon", hI && `AchievementTile-${hI}`, cI, {
          AchievementIconLocked: XI
        }),
        "aria-hidden": "true",
        children: [(0, uI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [TI && (0, uI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BI && (0, uI.jsx)(vI, {
            src: BI,
            silhouette: XI
          }, BI)]
        }), XI && HI && (0, uI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, uI.jsx)(GI.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41937: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI
    });
    var AI = eI(4335);
    const XI = new Map([
      [AI.eb, () => eI.e(354).then((() => eI(54278))).then((II => II.default))]
    ]);

    function aI(II) {
      return XI.has(II)
    }
    async function KI(II) {
      const LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI).get(II);
      return LI ? LI().catch((LI => (console.error(`Failed to load achievement art for ${II}`, LI), null))) : null
    }
  },
  41964: (II, LI, eI) => {
    eI.d(LI, {
      A: () => WI,
      C: () => zI,
      F: () => uI,
      H: () => JI,
      K: () => hI,
      N: () => HI,
      R: () => BI,
      U: () => lI,
      W: () => TI,
      c: () => UI,
      e: () => sI,
      h: () => GI,
      k: () => CI,
      l: () => pI,
      o: () => FI,
      r: () => wI,
      t: () => mI,
      x: () => SI,
      z: () => dI
    });
    var AI = eI(4335),
      XI = eI(4328),
      aI = eI(41956),
      KI = eI(5054);

    function SI(II, LI) {
      return II(`achievements:set_${LI}`)
    }
    const fI = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function GI(II, LI, eI) {
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const aI = II(fI[LI], {
        game: SI(II, eI),
        minutes: AI.m
      });
      return null === XI ? aI : II("achievements:countsInWithMaxPerMinute", {
        where: aI,
        max: XI
      })
    }

    function uI(II, LI, eI, aI) {
      const KI = aI.filter((II => {
        var LI;
        return (null === (LI = (0, XI.l)(II)) || void 0 === LI ? void 0 : LI.scope) === eI
      })).length;
      if (eI === AI.eb) return 1 === KI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
        count: KI.toLocaleString(LI)
      });
      const fI = SI(II, eI);
      return 1 === KI ? II("achievements:toastBackfillOne", {
        game: fI
      }) : II("achievements:toastBackfillMany", {
        count: KI.toLocaleString(LI),
        game: fI
      })
    }

    function yI(II, LI, eI) {
      const AI = eI.amount.toLocaleString(LI);
      return 1 === eI.amount ? II(`achievements:reward_${eI.currency}_one`, {
        count: AI
      }) : II(`achievements:reward_${eI.currency}_many`, {
        count: AI
      })
    }

    function TI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, aI.h)((0, KI.r)(II))
    }

    function HI(II, LI, eI) {
      return TI(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vI(II, LI, eI) : null
    }

    function vI(II, LI, eI) {
      return eI > 0 ? II("achievements:seasonPassXp", {
        xp: eI.toLocaleString(LI)
      }) : null
    }

    function cI(II, LI, eI, AI) {
      const XI = null === eI ? [] : [eI];
      for (const aI of AI) XI.push(yI(II, LI, aI));
      return XI
    }

    function JI(II, LI, eI, AI) {
      return cI(II, LI, HI(II, LI, eI), AI)
    }

    function BI(II, LI, eI, AI) {
      return cI(II, LI, vI(II, LI, eI), AI)
    }

    function hI(II, LI, eI, AI, XI) {
      const aI = JI(II, LI, eI, AI);
      if (0 === aI.length) return null;
      const KI = 1 === aI.length ? aI[0] : II("achievements:claimAnd", {
        first: aI.slice(0, -1).join(", "),
        last: aI.at(-1)
      });
      return null === XI ? KI : II("achievements:toastClaimIn", {
        what: KI,
        game: SI(II, XI)
      })
    }

    function pI(II, LI) {
      return II(`achievements:difficulty_${LI}`)
    }

    function zI(II, LI) {
      return LI.hidden ? II("achievements:secretTitle") : LI.definition.title
    }

    function dI(II, LI) {
      return II("achievements:tier", {
        tier: `${LI.index}/${LI.count}`
      })
    }

    function CI(II, LI) {
      return LI.hidden ? LI.definition.hint ? II("achievements:secretHint", {
        hint: LI.definition.hint
      }) : "" : LI.definition.description
    }

    function wI(II, LI) {
      return null !== LI.unlockedAt || LI.hidden || null === LI.progressLimit ? null : II(`achievements:progressLimit_${LI.progressLimit}`)
    }

    function mI(II, LI, eI) {
      const AI = II(`achievements:rarity_${eI.tier}`);
      if (eI.percent > 0 && eI.percent < .1) return II("achievements:rarityUnderTenth", {
        tier: AI
      });
      const XI = eI.percent < 1 ? 1 : 0;
      return II("achievements:rarityLine", {
        tier: AI,
        percent: (Math.floor(eI.percent * 10 ** XI) / 10 ** XI).toLocaleString(LI, {
          maximumFractionDigits: XI
        })
      })
    }

    function UI(II, LI) {
      return new Date(1e3 * LI).toLocaleDateString(II, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function sI(II, LI) {
      return new Date(LI).toLocaleDateString(II, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function WI(II, LI, eI) {
      return II(`achievements:timeLeft_${eI.unit}`, {
        count: eI.count.toLocaleString(LI)
      })
    }

    function FI(II, LI, eI) {
      return II("achievements:endsIn", {
        time: WI(II, LI, eI)
      })
    }

    function lI(II, LI, eI) {
      return II("achievements:levelProgress", {
        value: eI.xpIntoLevel.toLocaleString(LI),
        target: eI.xpForNextLevel.toLocaleString(LI),
        next: (eI.level + 1).toLocaleString(LI)
      })
    }
  },
  41922: (II, LI, eI) => {
    const AI = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, eI(1438).b)(AI)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);