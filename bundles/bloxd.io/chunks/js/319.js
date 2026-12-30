export const id = 319;
export const ids = [319];
export const modules = {
  42823: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(42840),
      vD = aD(5173),
      nD = aD(42832),
      sD = aD(1911),
      ID = aD(1435);
    const uD = new Map;
    const yD = 128;
    let SD = 0;

    function CD(DD) {
      let {
        src: ED,
        silhouette: aD
      } = DD;
      const [mD] = (0, cD.useState)((() => SD++)), [kD, TD] = (0, cD.useState)(!1);
      if (kD) return null;
      const vD = `AchievementArtOutline${mD}${aD?"Silhouette":""}`;
      return (0, ID.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, ID.jsxs)("filter", {
          id: vD,
          colorInterpolationFilters: "sRGB",
          children: [(0, ID.jsx)("feComponentTransfer", {
            in: aD ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, ID.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, ID.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), aD ? (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, ID.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, ID.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, ID.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, ID.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, vD), (0, ID.jsx)("image", {
          href: ED,
          width: yD,
          height: yD,
          filter: `url(#${vD})`,
          onError: () => {
            TD(!0)
          }
        })]
      })
    }
    const FD = (0, cD.memo)((function(DD) {
      let {
        scope: ED,
        id: aD,
        locked: mD,
        hidden: yD = !1,
        lockBadge: SD = !0,
        className: FD
      } = DD;
      const jD = function(DD) {
          var ED;
          const [aD, mD] = (0, cD.useState)(null);
          return (0, cD.useEffect)((() => {
            if (null === DD || uD.has(DD) || !(0, nD.c)(DD)) return;
            let ED = !0;
            return (0, nD.f)(DD).then((aD => {
              null !== aD && (uD.set(DD, aD), ED && mD({
                scope: DD,
                art: aD
              }))
            })), () => {
              ED = !1
            }
          }), [DD]), null === DD ? null : (null === aD || void 0 === aD ? void 0 : aD.scope) === DD ? aD.art : null !== (ED = uD.get(DD)) && void 0 !== ED ? ED : null
        }(yD ? null : ED),
        VD = jD && Object.hasOwn(jD, aD) ? jD[aD] : null,
        eD = yD ? null : function(DD, ED) {
          var aD, cD;
          return null !== (aD = null === (cD = TD.d.getDefinition((0, vD.f)(DD, ED))) || void 0 === cD ? void 0 : cD.category) && void 0 !== aD ? aD : null
        }(ED, aD);
      return (0, ID.jsxs)("span", {
        className: kD()("AchievementIcon", eD && `AchievementTile-${eD}`, FD, {
          AchievementIconLocked: mD
        }),
        "aria-hidden": "true",
        children: [(0, ID.jsxs)("span", {
          className: "AchievementIconFace",
          children: [yD && (0, ID.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== VD && (0, ID.jsx)(CD, {
            src: VD,
            silhouette: mD
          }, VD)]
        }), mD && SD && (0, ID.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, ID.jsx)(sD.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42832: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      f: () => TD
    });
    var cD = aD(5182);
    const mD = new Map([
      [cD.db, () => aD.e(360).then((() => aD(55121))).then((DD => DD.default))]
    ]);

    function kD(DD) {
      return mD.has(DD)
    }
    async function TD(DD) {
      const ED = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD).get(DD);
      return ED ? ED().catch((ED => (console.error(`Failed to load achievement art for ${DD}`, ED), null))) : null
    }
  },
  42854: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => tD,
      E: () => WD,
      F: () => ID,
      I: () => jD,
      J: () => eD,
      M: () => SD,
      Q: () => VD,
      S: () => HD,
      T: () => yD,
      c: () => ND,
      d: () => GD,
      h: () => sD,
      l: () => MD,
      n: () => bD,
      r: () => KD,
      u: () => AD,
      v: () => PD,
      w: () => vD,
      x: () => wD
    });
    var cD = aD(5182),
      mD = aD(5173),
      kD = aD(42852),
      TD = aD(5279);

    function vD(DD, ED) {
      return DD(`achievements:set_${ED}`)
    }
    const nD = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function sD(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const kD = DD(nD[ED], {
        game: vD(DD, aD),
        minutes: cD.l
      });
      return null === mD ? kD : DD("achievements:countsInWithMaxPerMinute", {
        where: kD,
        max: mD
      })
    }

    function ID(DD, ED, aD, kD) {
      const TD = kD.filter((DD => {
        var ED;
        return (null === (ED = (0, mD.k)(DD)) || void 0 === ED ? void 0 : ED.scope) === aD
      })).length;
      if (aD === cD.db) return 1 === TD ? DD("achievements:toastBackfillAccountOne") : DD("achievements:toastBackfillAccountMany", {
        count: TD.toLocaleString(ED)
      });
      const nD = vD(DD, aD);
      return 1 === TD ? DD("achievements:toastBackfillOne", {
        game: nD
      }) : DD("achievements:toastBackfillMany", {
        count: TD.toLocaleString(ED),
        game: nD
      })
    }

    function uD(DD, ED, aD) {
      const cD = aD.amount.toLocaleString(ED);
      return 1 === aD.amount ? DD(`achievements:reward_${aD.currency}_one`, {
        count: cD
      }) : DD(`achievements:reward_${aD.currency}_many`, {
        count: cD
      })
    }

    function yD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, kD.k)((0, TD.A)(DD))
    }

    function SD(DD, ED, aD) {
      return yD(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? CD(DD, ED, aD) : null
    }

    function CD(DD, ED, aD) {
      return aD > 0 ? DD("achievements:seasonPassXp", {
        xp: aD.toLocaleString(ED)
      }) : null
    }

    function FD(DD, ED, aD, cD) {
      const mD = null === aD ? [] : [aD];
      for (const kD of cD) mD.push(uD(DD, ED, kD));
      return mD
    }

    function jD(DD, ED, aD, cD) {
      return FD(DD, ED, SD(DD, ED, aD), cD)
    }

    function VD(DD, ED, aD, cD) {
      return FD(DD, ED, CD(DD, ED, aD), cD)
    }

    function eD(DD, ED, aD, cD, mD) {
      const kD = jD(DD, ED, aD, cD);
      if (0 === kD.length) return null;
      const TD = 1 === kD.length ? kD[0] : DD("achievements:claimAnd", {
        first: kD.slice(0, -1).join(", "),
        last: kD.at(-1)
      });
      return null === mD ? TD : DD("achievements:toastClaimIn", {
        what: TD,
        game: vD(DD, mD)
      })
    }

    function bD(DD, ED) {
      return DD(`achievements:difficulty_${ED}`)
    }

    function WD(DD, ED) {
      return ED.hidden ? DD("achievements:secretTitle") : ED.definition.title
    }

    function wD(DD, ED) {
      return DD("achievements:tier", {
        tier: `${ED.index}/${ED.count}`
      })
    }

    function MD(DD, ED) {
      return ED.hidden ? ED.definition.hint ? DD("achievements:secretHint", {
        hint: ED.definition.hint
      }) : "" : ED.definition.description
    }

    function AD(DD, ED) {
      return null !== ED.unlockedAt || ED.hidden || null === ED.progressLimit ? null : DD(`achievements:progressLimit_${ED.progressLimit}`)
    }

    function PD(DD, ED, aD) {
      const cD = DD(`achievements:rarity_${aD.tier}`);
      if (aD.percent > 0 && aD.percent < .1) return DD("achievements:rarityUnderTenth", {
        tier: cD
      });
      const mD = aD.percent < 1 ? 1 : 0;
      return DD("achievements:rarityLine", {
        tier: cD,
        percent: (Math.floor(aD.percent * 10 ** mD) / 10 ** mD).toLocaleString(ED, {
          maximumFractionDigits: mD
        })
      })
    }

    function ND(DD, ED) {
      return new Date(1e3 * ED).toLocaleDateString(DD, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function GD(DD, ED) {
      return new Date(ED).toLocaleDateString(DD, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function tD(DD, ED, aD) {
      return DD(`achievements:timeLeft_${aD.unit}`, {
        count: aD.count.toLocaleString(ED)
      })
    }

    function KD(DD, ED, aD) {
      return DD("achievements:endsIn", {
        time: tD(DD, ED, aD)
      })
    }

    function HD(DD, ED, aD) {
      return DD("achievements:levelProgress", {
        value: aD.xpIntoLevel.toLocaleString(ED),
        target: aD.xpForNextLevel.toLocaleString(ED),
        next: (aD.level + 1).toLocaleString(ED)
      })
    }
  },
  42806: (DD, ED, aD) => {
    const cD = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, aD(1522).b)(cD)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);