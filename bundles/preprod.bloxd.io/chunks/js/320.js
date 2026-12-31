export const id = 320;
export const ids = [320];
export const modules = {
  43058: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(43069),
      HU = aU(5320),
      sU = aU(43066),
      hU = aU(1932),
      DU = aU(1455);
    const vU = new Map;

    function AU(UU) {
      var pU;
      const [aU, cU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (null === UU || vU.has(UU) || !(0, sU.b)(UU)) return;
        let pU = !0;
        return (0, sU.e)(UU).then((aU => {
          null !== aU && (vU.set(UU, aU), pU && cU({
            scope: UU,
            art: aU
          }))
        })), () => {
          pU = !1
        }
      }), [UU]), null === UU ? null : (null === aU || void 0 === aU ? void 0 : aU.scope) === UU ? aU.art : null !== (pU = vU.get(UU)) && void 0 !== pU ? pU : null
    }
    const nU = 128;
    let MU = 0;

    function KU(UU) {
      let {
        src: pU,
        silhouette: aU
      } = UU;
      const [cU] = (0, EU.useState)((() => MU++)), [XU, dU] = (0, EU.useState)(!1);
      if (XU) return null;
      const HU = `AchievementArtOutline${cU}${aU?"Silhouette":""}`;
      return (0, DU.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, DU.jsxs)("filter", {
          id: HU,
          colorInterpolationFilters: "sRGB",
          children: [(0, DU.jsx)("feComponentTransfer", {
            in: aU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, DU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, DU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), aU ? (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, DU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, DU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, DU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, DU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, HU), (0, DU.jsx)("image", {
          href: pU,
          width: nU,
          height: nU,
          filter: `url(#${HU})`,
          onError: () => {
            dU(!0)
          }
        })]
      })
    }

    function VU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === (EU = dU.h.getDefinition((0, HU.g)(UU, pU))) || void 0 === EU ? void 0 : EU.category) && void 0 !== aU ? aU : null
    }
    const bU = (0, EU.memo)((function(UU) {
      let {
        scope: pU,
        id: aU,
        locked: EU,
        hidden: cU = !1,
        lockBadge: dU = !0,
        className: HU
      } = UU;
      const sU = AU(cU ? null : pU),
        vU = sU && Object.hasOwn(sU, aU) ? sU[aU] : null,
        nU = cU ? null : VU(pU, aU);
      return (0, DU.jsxs)("span", {
        className: XU()("AchievementIcon", nU && `AchievementTile-${nU}`, HU, {
          AchievementIconLocked: EU
        }),
        "aria-hidden": "true",
        children: [(0, DU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [cU && (0, DU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== vU && (0, DU.jsx)(KU, {
            src: vU,
            silhouette: EU
          }, vU)]
        }), EU && dU && (0, DU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, DU.jsx)(hU.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  43066: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      e: () => dU
    });
    var EU = aU(5324);
    const cU = new Map([
      [EU.fb, () => aU.e(362).then((() => aU(55297))).then((UU => UU.default))]
    ]);

    function XU(UU) {
      return cU.has(UU)
    }
    async function dU(UU) {
      const pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU).get(UU);
      return pU ? pU().catch((pU => (console.error(`Failed to load achievement art for ${UU}`, pU), null))) : null
    }
  },
  43085: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => HU,
      D: () => fU,
      H: () => PU,
      K: () => TU,
      O: () => DU,
      R: () => VU,
      T: () => CU,
      V: () => nU,
      W: () => bU,
      _: () => ZU,
      ab: () => AU,
      b: () => RU,
      f: () => FU,
      j: () => hU,
      l: () => WU,
      p: () => rU,
      t: () => IU,
      w: () => qU,
      y: () => lU
    });
    var EU = aU(5324),
      cU = aU(5320),
      XU = aU(43083),
      dU = aU(5405);

    function HU(UU, pU) {
      return UU(`achievements:set_${pU}`)
    }
    const sU = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function hU(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const XU = UU(sU[pU], {
        game: HU(UU, aU),
        minutes: EU.m
      });
      return null === cU ? XU : UU("achievements:countsInWithMaxPerMinute", {
        where: XU,
        max: cU
      })
    }

    function DU(UU, pU, aU, XU) {
      const dU = XU.filter((UU => {
        var pU;
        return (null === (pU = (0, cU.l)(UU)) || void 0 === pU ? void 0 : pU.scope) === aU
      })).length;
      if (aU === EU.fb) return 1 === dU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
        count: dU.toLocaleString(pU)
      });
      const sU = HU(UU, aU);
      return 1 === dU ? UU("achievements:toastBackfillOne", {
        game: sU
      }) : UU("achievements:toastBackfillMany", {
        count: dU.toLocaleString(pU),
        game: sU
      })
    }

    function vU(UU, pU, aU) {
      const EU = aU.amount.toLocaleString(pU);
      return 1 === aU.amount ? UU(`achievements:reward_${aU.currency}_one`, {
        count: EU
      }) : UU(`achievements:reward_${aU.currency}_many`, {
        count: EU
      })
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, XU.k)((0, dU.A)(UU))
    }

    function nU(UU, pU, aU) {
      return AU(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? MU(UU, pU, aU) : null
    }

    function MU(UU, pU, aU) {
      return aU > 0 ? UU("achievements:seasonPassXp", {
        xp: aU.toLocaleString(pU)
      }) : null
    }

    function KU(UU, pU, aU, EU) {
      const cU = null === aU ? [] : [aU];
      for (const XU of EU) cU.push(vU(UU, pU, XU));
      return cU
    }

    function VU(UU, pU, aU, EU) {
      return KU(UU, pU, nU(UU, pU, aU), EU)
    }

    function bU(UU, pU, aU, EU) {
      return KU(UU, pU, MU(UU, pU, aU), EU)
    }

    function CU(UU, pU, aU, EU, cU) {
      const XU = VU(UU, pU, aU, EU);
      if (0 === XU.length) return null;
      const dU = 1 === XU.length ? XU[0] : UU("achievements:claimAnd", {
        first: XU.slice(0, -1).join(", "),
        last: XU.at(-1)
      });
      return null === cU ? dU : UU("achievements:toastClaimIn", {
        what: dU,
        game: HU(UU, cU)
      })
    }

    function rU(UU, pU) {
      return UU(`achievements:difficulty_${pU}`)
    }

    function TU(UU, pU) {
      return pU.hidden ? UU("achievements:secretTitle") : pU.definition.title
    }

    function fU(UU, pU) {
      return UU("achievements:tier", {
        tier: `${pU.index}/${pU.count}`
      })
    }

    function WU(UU, pU) {
      return pU.hidden ? pU.definition.hint ? UU("achievements:secretHint", {
        hint: pU.definition.hint
      }) : "" : pU.definition.description
    }

    function qU(UU, pU) {
      return null !== pU.unlockedAt || pU.hidden || null === pU.progressLimit ? null : UU(`achievements:progressLimit_${pU.progressLimit}`)
    }

    function lU(UU, pU, aU) {
      const EU = UU(`achievements:rarity_${aU.tier}`);
      if (aU.percent > 0 && aU.percent < .1) return UU("achievements:rarityUnderTenth", {
        tier: EU
      });
      const cU = aU.percent < 1 ? 1 : 0;
      return UU("achievements:rarityLine", {
        tier: EU,
        percent: (Math.floor(aU.percent * 10 ** cU) / 10 ** cU).toLocaleString(pU, {
          maximumFractionDigits: cU
        })
      })
    }

    function RU(UU, pU) {
      return new Date(1e3 * pU).toLocaleDateString(UU, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function FU(UU, pU) {
      return new Date(pU).toLocaleDateString(UU, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function PU(UU, pU, aU) {
      return UU(`achievements:timeLeft_${aU.unit}`, {
        count: aU.count.toLocaleString(pU)
      })
    }

    function IU(UU, pU, aU) {
      return UU("achievements:endsIn", {
        time: PU(UU, pU, aU)
      })
    }

    function ZU(UU, pU, aU) {
      return UU("achievements:levelProgress", {
        value: aU.xpIntoLevel.toLocaleString(pU),
        target: aU.xpForNextLevel.toLocaleString(pU),
        next: (aU.level + 1).toLocaleString(pU)
      })
    }
  },
  43047: (UU, pU, aU) => {
    const EU = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, aU(1609).e)(EU)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);