export const id = 311;
export const ids = [311];
export const modules = {
  41933: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(41940),
      KV = FV(4497),
      yV = FV(41935),
      IV = FV(1897),
      dV = FV(1444);
    const XV = new Map;
    const MV = 128;
    let LV = 0;

    function jV(VV) {
      let {
        src: GV,
        silhouette: FV
      } = VV;
      const [iV] = (0, kV.useState)((() => LV++)), [lV, fV] = (0, kV.useState)(!1);
      if (lV) return null;
      const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
      return (0, dV.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, dV.jsxs)("filter", {
          id: KV,
          colorInterpolationFilters: "sRGB",
          children: [(0, dV.jsx)("feComponentTransfer", {
            in: FV ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, dV.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, dV.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FV ? (0, dV.jsxs)(dV.Fragment, {
            children: [(0, dV.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, dV.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, dV.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, dV.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, dV.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KV), (0, dV.jsx)("image", {
          href: GV,
          width: MV,
          height: MV,
          filter: `url(#${KV})`,
          onError: () => {
            fV(!0)
          }
        })]
      })
    }
    const RV = (0, kV.memo)((function(VV) {
      let {
        scope: GV,
        id: FV,
        locked: iV,
        hidden: MV = !1,
        lockBadge: LV = !0,
        className: RV
      } = VV;
      const eV = function(VV) {
          var GV;
          const [FV, iV] = (0, kV.useState)(null);
          return (0, kV.useEffect)((() => {
            if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
            let GV = !0;
            return (0, yV.f)(VV).then((FV => {
              null !== FV && (XV.set(VV, FV), GV && iV({
                scope: VV,
                art: FV
              }))
            })), () => {
              GV = !1
            }
          }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
        }(MV ? null : GV),
        gV = eV && Object.hasOwn(eV, FV) ? eV[FV] : null,
        YV = MV ? null : function(VV, GV) {
          var FV, kV;
          return null !== (FV = null === (kV = fV.e.getDefinition((0, KV.g)(VV, GV))) || void 0 === kV ? void 0 : kV.category) && void 0 !== FV ? FV : null
        }(GV, FV);
      return (0, dV.jsxs)("span", {
        className: lV()("AchievementIcon", YV && `AchievementTile-${YV}`, RV, {
          AchievementIconLocked: iV
        }),
        "aria-hidden": "true",
        children: [(0, dV.jsxs)("span", {
          className: "AchievementIconFace",
          children: [MV && (0, dV.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gV && (0, dV.jsx)(jV, {
            src: gV,
            silhouette: iV
          }, gV)]
        }), iV && LV && (0, dV.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, dV.jsx)(IV.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41935: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => fV
    });
    var kV = FV(4500);
    const iV = new Map([
      [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
    ]);

    function lV(VV) {
      return iV.has(VV)
    }
    async function fV(VV) {
      const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
      return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
    }
  },
  41961: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => dV,
      D: () => eV,
      G: () => YV,
      I: () => LV,
      K: () => gV,
      L: () => BV,
      N: () => MV,
      e: () => TV,
      g: () => cV,
      h: () => IV,
      l: () => tV,
      p: () => wV,
      q: () => aV,
      r: () => qV,
      s: () => AV,
      t: () => KV,
      v: () => OV,
      w: () => pV,
      x: () => oV
    });
    var kV = FV(4500),
      iV = FV(4497),
      lV = FV(41952),
      fV = FV(5190);

    function KV(VV, GV) {
      return VV(`achievements:set_${GV}`)
    }
    const yV = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function IV(VV, GV, FV) {
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const lV = VV(yV[GV], {
        game: KV(VV, FV),
        minutes: kV.i
      });
      return null === iV ? lV : VV("achievements:countsInWithMaxPerMinute", {
        where: lV,
        max: iV
      })
    }

    function dV(VV, GV, FV, lV) {
      const fV = lV.filter((VV => {
        var GV;
        return (null === (GV = (0, iV.n)(VV)) || void 0 === GV ? void 0 : GV.scope) === FV
      })).length;
      if (FV === kV.V) return 1 === fV ? VV("achievements:toastBackfillAccountOne") : VV("achievements:toastBackfillAccountMany", {
        count: fV.toLocaleString(GV)
      });
      const yV = KV(VV, FV);
      return 1 === fV ? VV("achievements:toastBackfillOne", {
        game: yV
      }) : VV("achievements:toastBackfillMany", {
        count: fV.toLocaleString(GV),
        game: yV
      })
    }

    function XV(VV, GV, FV) {
      const kV = FV.amount.toLocaleString(GV);
      return 1 === FV.amount ? VV(`achievements:reward_${FV.currency}_one`, {
        count: kV
      }) : VV(`achievements:reward_${FV.currency}_many`, {
        count: kV
      })
    }

    function MV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, lV.o)((0, fV.u)(VV))
    }

    function LV(VV, GV, FV) {
      return MV(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? jV(VV, GV, FV) : null
    }

    function jV(VV, GV, FV) {
      return FV > 0 ? VV("achievements:seasonPassXp", {
        xp: FV.toLocaleString(GV)
      }) : null
    }

    function RV(VV, GV, FV, kV) {
      const iV = null === FV ? [] : [FV];
      for (const lV of kV) iV.push(XV(VV, GV, lV));
      return iV
    }

    function eV(VV, GV, FV, kV) {
      return RV(VV, GV, LV(VV, GV, FV), kV)
    }

    function gV(VV, GV, FV, kV) {
      return RV(VV, GV, jV(VV, GV, FV), kV)
    }

    function YV(VV, GV, FV, kV, iV) {
      const lV = eV(VV, GV, FV, kV);
      if (0 === lV.length) return null;
      const fV = 1 === lV.length ? lV[0] : VV("achievements:claimAnd", {
        first: lV.slice(0, -1).join(", "),
        last: lV.at(-1)
      });
      return null === iV ? fV : VV("achievements:toastClaimIn", {
        what: fV,
        game: KV(VV, iV)
      })
    }

    function wV(VV, GV) {
      return VV(`achievements:difficulty_${GV}`)
    }

    function oV(VV, GV) {
      return GV.hidden ? VV("achievements:secretTitle") : GV.definition.title
    }

    function OV(VV, GV) {
      return VV("achievements:tier", {
        tier: `${GV.index}/${GV.count}`
      })
    }

    function tV(VV, GV) {
      return GV.hidden ? GV.definition.hint ? VV("achievements:secretHint", {
        hint: GV.definition.hint
      }) : "" : GV.definition.description
    }

    function qV(VV, GV) {
      return null !== GV.unlockedAt || GV.hidden || null === GV.progressLimit ? null : VV(`achievements:progressLimit_${GV.progressLimit}`)
    }

    function AV(VV, GV, FV) {
      const kV = VV(`achievements:rarity_${FV.tier}`);
      if (FV.percent > 0 && FV.percent < .1) return VV("achievements:rarityUnderTenth", {
        tier: kV
      });
      const iV = FV.percent < 1 ? 1 : 0;
      return VV("achievements:rarityLine", {
        tier: kV,
        percent: (Math.floor(FV.percent * 10 ** iV) / 10 ** iV).toLocaleString(GV, {
          maximumFractionDigits: iV
        })
      })
    }

    function TV(VV, GV) {
      return new Date(1e3 * GV).toLocaleDateString(VV, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function cV(VV, GV) {
      return new Date(GV).toLocaleDateString(VV, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function pV(VV, GV, FV) {
      return VV(`achievements:timeLeft_${FV.unit}`, {
        count: FV.count.toLocaleString(GV)
      })
    }

    function aV(VV, GV, FV) {
      return VV("achievements:endsIn", {
        time: pV(VV, GV, FV)
      })
    }

    function BV(VV, GV, FV) {
      return VV("achievements:levelProgress", {
        value: FV.xpIntoLevel.toLocaleString(GV),
        target: FV.xpForNextLevel.toLocaleString(GV),
        next: (FV.level + 1).toLocaleString(GV)
      })
    }
  },
  41924: (VV, GV, FV) => {
    const kV = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, FV(1565).e)(kV)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);