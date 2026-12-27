export const id = 314;
export const ids = [314];
export const modules = {
  42560: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(42574),
      yZ = QZ(4768),
      rZ = QZ(42565),
      NZ = QZ(1829),
      gZ = QZ(1395);
    const IZ = new Map;
    const CZ = 128;
    let KZ = 0;

    function vZ(ZZ) {
      let {
        src: fZ,
        silhouette: QZ
      } = ZZ;
      const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
      if (GZ) return null;
      const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
      return (0, gZ.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, gZ.jsxs)("filter", {
          id: yZ,
          colorInterpolationFilters: "sRGB",
          children: [(0, gZ.jsx)("feComponentTransfer", {
            in: QZ ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, gZ.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, gZ.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), QZ ? (0, gZ.jsxs)(gZ.Fragment, {
            children: [(0, gZ.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, gZ.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, gZ.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, gZ.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, gZ.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, yZ), (0, gZ.jsx)("image", {
          href: fZ,
          width: CZ,
          height: CZ,
          filter: `url(#${yZ})`,
          onError: () => {
            pZ(!0)
          }
        })]
      })
    }
    const uZ = (0, aZ.memo)((function(ZZ) {
      let {
        scope: fZ,
        id: QZ,
        locked: sZ,
        hidden: CZ = !1,
        lockBadge: KZ = !0,
        className: uZ
      } = ZZ;
      const qZ = function(ZZ) {
          var fZ;
          const [QZ, sZ] = (0, aZ.useState)(null);
          return (0, aZ.useEffect)((() => {
            if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
            let fZ = !0;
            return (0, rZ.i)(ZZ).then((QZ => {
              null !== QZ && (IZ.set(ZZ, QZ), fZ && sZ({
                scope: ZZ,
                art: QZ
              }))
            })), () => {
              fZ = !1
            }
          }), [ZZ]), null === ZZ ? null : (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === ZZ ? QZ.art : null !== (fZ = IZ.get(ZZ)) && void 0 !== fZ ? fZ : null
        }(CZ ? null : fZ),
        zZ = qZ && Object.hasOwn(qZ, QZ) ? qZ[QZ] : null,
        hZ = CZ ? null : function(ZZ, fZ) {
          var QZ, aZ;
          return null !== (QZ = null === (aZ = pZ.e.getDefinition((0, yZ.e)(ZZ, fZ))) || void 0 === aZ ? void 0 : aZ.category) && void 0 !== QZ ? QZ : null
        }(fZ, QZ);
      return (0, gZ.jsxs)("span", {
        className: GZ()("AchievementIcon", hZ && `AchievementTile-${hZ}`, uZ, {
          AchievementIconLocked: sZ
        }),
        "aria-hidden": "true",
        children: [(0, gZ.jsxs)("span", {
          className: "AchievementIconFace",
          children: [CZ && (0, gZ.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zZ && (0, gZ.jsx)(vZ, {
            src: zZ,
            silhouette: sZ
          }, zZ)]
        }), sZ && KZ && (0, gZ.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, gZ.jsx)(NZ.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42565: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(4775);
    const sZ = new Map([
      [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
    ]);

    function GZ(ZZ) {
      return sZ.has(ZZ)
    }
    async function pZ(ZZ) {
      const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
      return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
    }
  },
  42598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => JZ,
      C: () => LZ,
      D: () => nZ,
      H: () => gZ,
      J: () => qZ,
      L: () => hZ,
      P: () => KZ,
      Q: () => zZ,
      R: () => MZ,
      V: () => CZ,
      c: () => WZ,
      g: () => SZ,
      j: () => NZ,
      m: () => cZ,
      n: () => oZ,
      q: () => eZ,
      s: () => bZ,
      v: () => AZ,
      z: () => yZ
    });
    var aZ = QZ(4775),
      sZ = QZ(4768),
      GZ = QZ(42589),
      pZ = QZ(5046);

    function yZ(ZZ, fZ) {
      return ZZ(`achievements:set_${fZ}`)
    }
    const rZ = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function NZ(ZZ, fZ, QZ) {
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const GZ = ZZ(rZ[fZ], {
        game: yZ(ZZ, QZ),
        minutes: aZ.n
      });
      return null === sZ ? GZ : ZZ("achievements:countsInWithMaxPerMinute", {
        where: GZ,
        max: sZ
      })
    }

    function gZ(ZZ, fZ, QZ, GZ) {
      const pZ = GZ.filter((ZZ => {
        var fZ;
        return (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === QZ
      })).length;
      if (QZ === aZ.pb) return 1 === pZ ? ZZ("achievements:toastBackfillAccountOne") : ZZ("achievements:toastBackfillAccountMany", {
        count: pZ.toLocaleString(fZ)
      });
      const rZ = yZ(ZZ, QZ);
      return 1 === pZ ? ZZ("achievements:toastBackfillOne", {
        game: rZ
      }) : ZZ("achievements:toastBackfillMany", {
        count: pZ.toLocaleString(fZ),
        game: rZ
      })
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = QZ.amount.toLocaleString(fZ);
      return 1 === QZ.amount ? ZZ(`achievements:reward_${QZ.currency}_one`, {
        count: aZ
      }) : ZZ(`achievements:reward_${QZ.currency}_many`, {
        count: aZ
      })
    }

    function CZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, GZ.l)((0, pZ.x)(ZZ))
    }

    function KZ(ZZ, fZ, QZ) {
      return CZ(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vZ(ZZ, fZ, QZ) : null
    }

    function vZ(ZZ, fZ, QZ) {
      return QZ > 0 ? ZZ("achievements:seasonPassXp", {
        xp: QZ.toLocaleString(fZ)
      }) : null
    }

    function uZ(ZZ, fZ, QZ, aZ) {
      const sZ = null === QZ ? [] : [QZ];
      for (const GZ of aZ) sZ.push(IZ(ZZ, fZ, GZ));
      return sZ
    }

    function qZ(ZZ, fZ, QZ, aZ) {
      return uZ(ZZ, fZ, KZ(ZZ, fZ, QZ), aZ)
    }

    function zZ(ZZ, fZ, QZ, aZ) {
      return uZ(ZZ, fZ, vZ(ZZ, fZ, QZ), aZ)
    }

    function hZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = qZ(ZZ, fZ, QZ, aZ);
      if (0 === GZ.length) return null;
      const pZ = 1 === GZ.length ? GZ[0] : ZZ("achievements:claimAnd", {
        first: GZ.slice(0, -1).join(", "),
        last: GZ.at(-1)
      });
      return null === sZ ? pZ : ZZ("achievements:toastClaimIn", {
        what: pZ,
        game: yZ(ZZ, sZ)
      })
    }

    function oZ(ZZ, fZ) {
      return ZZ(`achievements:difficulty_${fZ}`)
    }

    function nZ(ZZ, fZ) {
      return fZ.hidden ? ZZ("achievements:secretTitle") : fZ.definition.title
    }

    function JZ(ZZ, fZ) {
      return ZZ("achievements:tier", {
        tier: `${fZ.index}/${fZ.count}`
      })
    }

    function cZ(ZZ, fZ) {
      return fZ.hidden ? fZ.definition.hint ? ZZ("achievements:secretHint", {
        hint: fZ.definition.hint
      }) : "" : fZ.definition.description
    }

    function bZ(ZZ, fZ) {
      return null !== fZ.unlockedAt || fZ.hidden || null === fZ.progressLimit ? null : ZZ(`achievements:progressLimit_${fZ.progressLimit}`)
    }

    function AZ(ZZ, fZ, QZ) {
      const aZ = ZZ(`achievements:rarity_${QZ.tier}`);
      if (QZ.percent > 0 && QZ.percent < .1) return ZZ("achievements:rarityUnderTenth", {
        tier: aZ
      });
      const sZ = QZ.percent < 1 ? 1 : 0;
      return ZZ("achievements:rarityLine", {
        tier: aZ,
        percent: (Math.floor(QZ.percent * 10 ** sZ) / 10 ** sZ).toLocaleString(fZ, {
          maximumFractionDigits: sZ
        })
      })
    }

    function WZ(ZZ, fZ) {
      return new Date(1e3 * fZ).toLocaleDateString(ZZ, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function SZ(ZZ, fZ) {
      return new Date(fZ).toLocaleDateString(ZZ, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function LZ(ZZ, fZ, QZ) {
      return ZZ(`achievements:timeLeft_${QZ.unit}`, {
        count: QZ.count.toLocaleString(fZ)
      })
    }

    function eZ(ZZ, fZ, QZ) {
      return ZZ("achievements:endsIn", {
        time: LZ(ZZ, fZ, QZ)
      })
    }

    function MZ(ZZ, fZ, QZ) {
      return ZZ("achievements:levelProgress", {
        value: QZ.xpIntoLevel.toLocaleString(fZ),
        target: QZ.xpForNextLevel.toLocaleString(fZ),
        next: (QZ.level + 1).toLocaleString(fZ)
      })
    }
  },
  42554: (ZZ, fZ, QZ) => {
    const aZ = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, QZ(1509).e)(aZ)
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);