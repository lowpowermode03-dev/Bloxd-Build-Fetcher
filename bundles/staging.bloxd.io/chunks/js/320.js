export const id = 320;
export const ids = [320];
export const modules = {
  42800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(42808),
      yC = zC(5296),
      kC = zC(42804),
      GC = zC(1918),
      vC = zC(1449);
    const pC = new Map;

    function nC(CC) {
      var FC;
      const [zC, wC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (null === CC || pC.has(CC) || !(0, kC.c)(CC)) return;
        let FC = !0;
        return (0, kC.e)(CC).then((zC => {
          null !== zC && (pC.set(CC, zC), FC && wC({
            scope: CC,
            art: zC
          }))
        })), () => {
          FC = !1
        }
      }), [CC]), null === CC ? null : (null === zC || void 0 === zC ? void 0 : zC.scope) === CC ? zC.art : null !== (FC = pC.get(CC)) && void 0 !== FC ? FC : null
    }
    const MC = 128;
    let NC = 0;

    function iC(CC) {
      let {
        src: FC,
        silhouette: zC
      } = CC;
      const [wC] = (0, IC.useState)((() => NC++)), [cC, gC] = (0, IC.useState)(!1);
      if (cC) return null;
      const yC = `AchievementArtOutline${wC}${zC?"Silhouette":""}`;
      return (0, vC.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, vC.jsxs)("filter", {
          id: yC,
          colorInterpolationFilters: "sRGB",
          children: [(0, vC.jsx)("feComponentTransfer", {
            in: zC ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, vC.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, vC.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), zC ? (0, vC.jsxs)(vC.Fragment, {
            children: [(0, vC.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, vC.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, vC.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, vC.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, vC.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, yC), (0, vC.jsx)("image", {
          href: FC,
          width: MC,
          height: MC,
          filter: `url(#${yC})`,
          onError: () => {
            gC(!0)
          }
        })]
      })
    }

    function tC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === (IC = gC.e.getDefinition((0, yC.e)(CC, FC))) || void 0 === IC ? void 0 : IC.category) && void 0 !== zC ? zC : null
    }
    const JC = (0, IC.memo)((function(CC) {
      let {
        scope: FC,
        id: zC,
        locked: IC,
        hidden: wC = !1,
        lockBadge: gC = !0,
        className: yC
      } = CC;
      const kC = nC(wC ? null : FC),
        pC = kC && Object.hasOwn(kC, zC) ? kC[zC] : null,
        MC = wC ? null : tC(FC, zC);
      return (0, vC.jsxs)("span", {
        className: cC()("AchievementIcon", MC && `AchievementTile-${MC}`, yC, {
          AchievementIconLocked: IC
        }),
        "aria-hidden": "true",
        children: [(0, vC.jsxs)("span", {
          className: "AchievementIconFace",
          children: [wC && (0, vC.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== pC && (0, vC.jsx)(iC, {
            src: pC,
            silhouette: IC
          }, pC)]
        }), IC && gC && (0, vC.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, vC.jsx)(GC.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42804: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => gC
    });
    var IC = zC(5305);
    const wC = new Map([
      [IC.db, () => zC.e(362).then((() => zC(54954))).then((CC => CC.default))]
    ]);

    function cC(CC) {
      return wC.has(CC)
    }
    async function gC(CC) {
      const FC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC).get(CC);
      return FC ? FC().catch((FC => (console.error(`Failed to load achievement art for ${CC}`, FC), null))) : null
    }
  },
  42824: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => yC,
      B: () => PC,
      E: () => OC,
      F: () => SC,
      I: () => vC,
      K: () => tC,
      L: () => fC,
      N: () => MC,
      Q: () => JC,
      S: () => xC,
      T: () => nC,
      e: () => HC,
      h: () => RC,
      i: () => GC,
      j: () => WC,
      n: () => UC,
      r: () => bC,
      s: () => VC,
      w: () => aC
    });
    var IC = zC(5305),
      wC = zC(5296),
      cC = zC(42818),
      gC = zC(5401);

    function yC(CC, FC) {
      return CC(`achievements:set_${FC}`)
    }
    const kC = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function GC(CC, FC, zC) {
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cC = CC(kC[FC], {
        game: yC(CC, zC),
        minutes: IC.i
      });
      return null === wC ? cC : CC("achievements:countsInWithMaxPerMinute", {
        where: cC,
        max: wC
      })
    }

    function vC(CC, FC, zC, cC) {
      const gC = cC.filter((CC => {
        var FC;
        return (null === (FC = (0, wC.h)(CC)) || void 0 === FC ? void 0 : FC.scope) === zC
      })).length;
      if (zC === IC.db) return 1 === gC ? CC("achievements:toastBackfillAccountOne") : CC("achievements:toastBackfillAccountMany", {
        count: gC.toLocaleString(FC)
      });
      const kC = yC(CC, zC);
      return 1 === gC ? CC("achievements:toastBackfillOne", {
        game: kC
      }) : CC("achievements:toastBackfillMany", {
        count: gC.toLocaleString(FC),
        game: kC
      })
    }

    function pC(CC, FC, zC) {
      const IC = zC.amount.toLocaleString(FC);
      return 1 === zC.amount ? CC(`achievements:reward_${zC.currency}_one`, {
        count: IC
      }) : CC(`achievements:reward_${zC.currency}_many`, {
        count: IC
      })
    }

    function nC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, cC.i)((0, gC.y)(CC))
    }

    function MC(CC, FC, zC) {
      return nC(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? NC(CC, FC, zC) : null
    }

    function NC(CC, FC, zC) {
      return zC > 0 ? CC("achievements:seasonPassXp", {
        xp: zC.toLocaleString(FC)
      }) : null
    }

    function iC(CC, FC, zC, IC) {
      const wC = null === zC ? [] : [zC];
      for (const cC of IC) wC.push(pC(CC, FC, cC));
      return wC
    }

    function tC(CC, FC, zC, IC) {
      return iC(CC, FC, MC(CC, FC, zC), IC)
    }

    function JC(CC, FC, zC, IC) {
      return iC(CC, FC, NC(CC, FC, zC), IC)
    }

    function fC(CC, FC, zC, IC, wC) {
      const cC = tC(CC, FC, zC, IC);
      if (0 === cC.length) return null;
      const gC = 1 === cC.length ? cC[0] : CC("achievements:claimAnd", {
        first: cC.slice(0, -1).join(", "),
        last: cC.at(-1)
      });
      return null === wC ? gC : CC("achievements:toastClaimIn", {
        what: gC,
        game: yC(CC, wC)
      })
    }

    function UC(CC, FC) {
      return CC(`achievements:difficulty_${FC}`)
    }

    function SC(CC, FC) {
      return FC.hidden ? CC("achievements:secretTitle") : FC.definition.title
    }

    function PC(CC, FC) {
      return CC("achievements:tier", {
        tier: `${FC.index}/${FC.count}`
      })
    }

    function WC(CC, FC) {
      return FC.hidden ? FC.definition.hint ? CC("achievements:secretHint", {
        hint: FC.definition.hint
      }) : "" : FC.definition.description
    }

    function VC(CC, FC) {
      return null !== FC.unlockedAt || FC.hidden || null === FC.progressLimit ? null : CC(`achievements:progressLimit_${FC.progressLimit}`)
    }

    function aC(CC, FC, zC) {
      const IC = CC(`achievements:rarity_${zC.tier}`);
      if (zC.percent > 0 && zC.percent < .1) return CC("achievements:rarityUnderTenth", {
        tier: IC
      });
      const wC = zC.percent < 1 ? 1 : 0;
      return CC("achievements:rarityLine", {
        tier: IC,
        percent: (Math.floor(zC.percent * 10 ** wC) / 10 ** wC).toLocaleString(FC, {
          maximumFractionDigits: wC
        })
      })
    }

    function HC(CC, FC) {
      return new Date(1e3 * FC).toLocaleDateString(CC, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function RC(CC, FC) {
      return new Date(FC).toLocaleDateString(CC, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function OC(CC, FC, zC) {
      return CC(`achievements:timeLeft_${zC.unit}`, {
        count: zC.count.toLocaleString(FC)
      })
    }

    function bC(CC, FC, zC) {
      return CC("achievements:endsIn", {
        time: OC(CC, FC, zC)
      })
    }

    function xC(CC, FC, zC) {
      return CC("achievements:levelProgress", {
        value: zC.xpIntoLevel.toLocaleString(FC),
        target: zC.xpForNextLevel.toLocaleString(FC),
        next: (zC.level + 1).toLocaleString(FC)
      })
    }
  },
  42790: (CC, FC, zC) => {
    const IC = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, zC(1598).e)(IC)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);