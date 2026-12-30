export const id = 317;
export const ids = [317];
export const modules = {
  42506: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(42516),
      VK = iK(5207),
      rK = iK(42514),
      QK = iK(1884),
      WK = iK(1368);
    const UK = new Map;
    const vK = 128;
    let sK = 0;

    function jK(KK) {
      let {
        src: wK,
        silhouette: iK
      } = KK;
      const [aK] = (0, pK.useState)((() => sK++)), [AK, XK] = (0, pK.useState)(!1);
      if (AK) return null;
      const VK = `AchievementArtOutline${aK}${iK?"Silhouette":""}`;
      return (0, WK.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, WK.jsxs)("filter", {
          id: VK,
          colorInterpolationFilters: "sRGB",
          children: [(0, WK.jsx)("feComponentTransfer", {
            in: iK ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, WK.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, WK.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), iK ? (0, WK.jsxs)(WK.Fragment, {
            children: [(0, WK.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, WK.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, WK.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, WK.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, WK.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, VK), (0, WK.jsx)("image", {
          href: wK,
          width: vK,
          height: vK,
          filter: `url(#${VK})`,
          onError: () => {
            XK(!0)
          }
        })]
      })
    }
    const tK = (0, pK.memo)((function(KK) {
      let {
        scope: wK,
        id: iK,
        locked: aK,
        hidden: vK = !1,
        lockBadge: sK = !0,
        className: tK
      } = KK;
      const RK = function(KK) {
          var wK;
          const [iK, aK] = (0, pK.useState)(null);
          return (0, pK.useEffect)((() => {
            if (null === KK || UK.has(KK) || !(0, rK.c)(KK)) return;
            let wK = !0;
            return (0, rK.d)(KK).then((iK => {
              null !== iK && (UK.set(KK, iK), wK && aK({
                scope: KK,
                art: iK
              }))
            })), () => {
              wK = !1
            }
          }), [KK]), null === KK ? null : (null === iK || void 0 === iK ? void 0 : iK.scope) === KK ? iK.art : null !== (wK = UK.get(KK)) && void 0 !== wK ? wK : null
        }(vK ? null : wK),
        cK = RK && Object.hasOwn(RK, iK) ? RK[iK] : null,
        PK = vK ? null : function(KK, wK) {
          var iK, pK;
          return null !== (iK = null === (pK = XK.e.getDefinition((0, VK.e)(KK, wK))) || void 0 === pK ? void 0 : pK.category) && void 0 !== iK ? iK : null
        }(wK, iK);
      return (0, WK.jsxs)("span", {
        className: AK()("AchievementIcon", PK && `AchievementTile-${PK}`, tK, {
          AchievementIconLocked: aK
        }),
        "aria-hidden": "true",
        children: [(0, WK.jsxs)("span", {
          className: "AchievementIconFace",
          children: [vK && (0, WK.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== cK && (0, WK.jsx)(jK, {
            src: cK,
            silhouette: aK
          }, cK)]
        }), aK && sK && (0, WK.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, WK.jsx)(QK.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42514: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => XK
    });
    var pK = iK(5213);
    const aK = new Map([
      [pK.V, () => iK.e(358).then((() => iK(54878))).then((KK => KK.default))]
    ]);

    function AK(KK) {
      return aK.has(KK)
    }
    async function XK(KK) {
      const wK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK).get(KK);
      return wK ? wK().catch((wK => (console.error(`Failed to load achievement art for ${KK}`, wK), null))) : null
    }
  },
  42540: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => NK,
      F: () => YK,
      G: () => WK,
      K: () => RK,
      N: () => PK,
      P: () => sK,
      Q: () => cK,
      S: () => CK,
      U: () => vK,
      c: () => HK,
      e: () => hK,
      f: () => QK,
      j: () => gK,
      l: () => uK,
      n: () => bK,
      r: () => IK,
      v: () => LK,
      w: () => VK,
      y: () => qK
    });
    var pK = iK(5213),
      aK = iK(5207),
      AK = iK(42531),
      XK = iK(5300);

    function VK(KK, wK) {
      return KK(`achievements:set_${wK}`)
    }
    const rK = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function QK(KK, wK, iK) {
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const AK = KK(rK[wK], {
        game: VK(KK, iK),
        minutes: pK.j
      });
      return null === aK ? AK : KK("achievements:countsInWithMaxPerMinute", {
        where: AK,
        max: aK
      })
    }

    function WK(KK, wK, iK, AK) {
      const XK = AK.filter((KK => {
        var wK;
        return (null === (wK = (0, aK.j)(KK)) || void 0 === wK ? void 0 : wK.scope) === iK
      })).length;
      if (iK === pK.V) return 1 === XK ? KK("achievements:toastBackfillAccountOne") : KK("achievements:toastBackfillAccountMany", {
        count: XK.toLocaleString(wK)
      });
      const rK = VK(KK, iK);
      return 1 === XK ? KK("achievements:toastBackfillOne", {
        game: rK
      }) : KK("achievements:toastBackfillMany", {
        count: XK.toLocaleString(wK),
        game: rK
      })
    }

    function UK(KK, wK, iK) {
      const pK = iK.amount.toLocaleString(wK);
      return 1 === iK.amount ? KK(`achievements:reward_${iK.currency}_one`, {
        count: pK
      }) : KK(`achievements:reward_${iK.currency}_many`, {
        count: pK
      })
    }

    function vK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, AK.k)((0, XK.B)(KK))
    }

    function sK(KK, wK, iK) {
      return vK(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? jK(KK, wK, iK) : null
    }

    function jK(KK, wK, iK) {
      return iK > 0 ? KK("achievements:seasonPassXp", {
        xp: iK.toLocaleString(wK)
      }) : null
    }

    function tK(KK, wK, iK, pK) {
      const aK = null === iK ? [] : [iK];
      for (const AK of pK) aK.push(UK(KK, wK, AK));
      return aK
    }

    function RK(KK, wK, iK, pK) {
      return tK(KK, wK, sK(KK, wK, iK), pK)
    }

    function cK(KK, wK, iK, pK) {
      return tK(KK, wK, jK(KK, wK, iK), pK)
    }

    function PK(KK, wK, iK, pK, aK) {
      const AK = RK(KK, wK, iK, pK);
      if (0 === AK.length) return null;
      const XK = 1 === AK.length ? AK[0] : KK("achievements:claimAnd", {
        first: AK.slice(0, -1).join(", "),
        last: AK.at(-1)
      });
      return null === aK ? XK : KK("achievements:toastClaimIn", {
        what: XK,
        game: VK(KK, aK)
      })
    }

    function uK(KK, wK) {
      return KK(`achievements:difficulty_${wK}`)
    }

    function YK(KK, wK) {
      return wK.hidden ? KK("achievements:secretTitle") : wK.definition.title
    }

    function qK(KK, wK) {
      return KK("achievements:tier", {
        tier: `${wK.index}/${wK.count}`
      })
    }

    function gK(KK, wK) {
      return wK.hidden ? wK.definition.hint ? KK("achievements:secretHint", {
        hint: wK.definition.hint
      }) : "" : wK.definition.description
    }

    function IK(KK, wK) {
      return null !== wK.unlockedAt || wK.hidden || null === wK.progressLimit ? null : KK(`achievements:progressLimit_${wK.progressLimit}`)
    }

    function LK(KK, wK, iK) {
      const pK = KK(`achievements:rarity_${iK.tier}`);
      if (iK.percent > 0 && iK.percent < .1) return KK("achievements:rarityUnderTenth", {
        tier: pK
      });
      const aK = iK.percent < 1 ? 1 : 0;
      return KK("achievements:rarityLine", {
        tier: pK,
        percent: (Math.floor(iK.percent * 10 ** aK) / 10 ** aK).toLocaleString(wK, {
          maximumFractionDigits: aK
        })
      })
    }

    function HK(KK, wK) {
      return new Date(1e3 * wK).toLocaleDateString(KK, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function hK(KK, wK) {
      return new Date(wK).toLocaleDateString(KK, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function NK(KK, wK, iK) {
      return KK(`achievements:timeLeft_${iK.unit}`, {
        count: iK.count.toLocaleString(wK)
      })
    }

    function bK(KK, wK, iK) {
      return KK("achievements:endsIn", {
        time: NK(KK, wK, iK)
      })
    }

    function CK(KK, wK, iK) {
      return KK("achievements:levelProgress", {
        value: iK.xpIntoLevel.toLocaleString(wK),
        target: iK.xpForNextLevel.toLocaleString(wK),
        next: (iK.level + 1).toLocaleString(wK)
      })
    }
  },
  42496: (KK, wK, iK) => {
    const pK = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, iK(1496).c)(pK)
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);