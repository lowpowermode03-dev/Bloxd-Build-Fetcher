export const id = 305;
export const ids = [305];
export const modules = {
  41536: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => eE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(41542),
      UE = XE(4435),
      DE = XE(41540),
      qE = XE(1897),
      CE = XE(1412);
    const IE = new Map;
    const cE = 128;
    let LE = 0;

    function ME(EE) {
      let {
        src: mE,
        silhouette: XE
      } = EE;
      const [OE] = (0, uE.useState)((() => LE++)), [pE, lE] = (0, uE.useState)(!1);
      if (pE) return null;
      const UE = `AchievementArtOutline${OE}${XE?"Silhouette":""}`;
      return (0, CE.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, CE.jsxs)("filter", {
          id: UE,
          colorInterpolationFilters: "sRGB",
          children: [(0, CE.jsx)("feComponentTransfer", {
            in: XE ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, CE.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, CE.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), XE ? (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, CE.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, CE.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, CE.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, CE.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, UE), (0, CE.jsx)("image", {
          href: mE,
          width: cE,
          height: cE,
          filter: `url(#${UE})`,
          onError: () => {
            lE(!0)
          }
        })]
      })
    }
    const eE = (0, uE.memo)((function(EE) {
      let {
        scope: mE,
        id: XE,
        locked: OE,
        hidden: cE = !1,
        lockBadge: LE = !0,
        className: eE
      } = EE;
      const AE = function(EE) {
          var mE;
          const [XE, OE] = (0, uE.useState)(null);
          return (0, uE.useEffect)((() => {
            if (null === EE || IE.has(EE) || !(0, DE.c)(EE)) return;
            let mE = !0;
            return (0, DE.g)(EE).then((XE => {
              null !== XE && (IE.set(EE, XE), mE && OE({
                scope: EE,
                art: XE
              }))
            })), () => {
              mE = !1
            }
          }), [EE]), null === EE ? null : (null === XE || void 0 === XE ? void 0 : XE.scope) === EE ? XE.art : null !== (mE = IE.get(EE)) && void 0 !== mE ? mE : null
        }(cE ? null : mE),
        PE = AE && Object.hasOwn(AE, XE) ? AE[XE] : null,
        oE = cE ? null : function(EE, mE) {
          var XE, uE;
          return null !== (XE = null === (uE = lE.h.getDefinition((0, UE.c)(EE, mE))) || void 0 === uE ? void 0 : uE.category) && void 0 !== XE ? XE : null
        }(mE, XE);
      return (0, CE.jsxs)("span", {
        className: pE()("AchievementIcon", oE && `AchievementTile-${oE}`, eE, {
          AchievementIconLocked: OE
        }),
        "aria-hidden": "true",
        children: [(0, CE.jsxs)("span", {
          className: "AchievementIconFace",
          children: [cE && (0, CE.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== PE && (0, CE.jsx)(ME, {
            src: PE,
            silhouette: OE
          }, PE)]
        }), OE && LE && (0, CE.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, CE.jsx)(qE.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41540: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => lE
    });
    var uE = XE(4444);
    const OE = new Map([
      [uE.bb, () => XE.e(349).then((() => XE(53621))).then((EE => EE.default))]
    ]);

    function pE(EE) {
      return OE.has(EE)
    }
    async function lE(EE) {
      const mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE).get(EE);
      return mE ? mE().catch((mE => (console.error(`Failed to load achievement art for ${EE}`, mE), null))) : null
    }
  },
  41565: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => yE,
      D: () => QE,
      G: () => TE,
      K: () => CE,
      N: () => AE,
      Q: () => oE,
      S: () => LE,
      U: () => PE,
      V: () => iE,
      X: () => cE,
      c: () => jE,
      d: () => zE,
      g: () => qE,
      k: () => bE,
      o: () => JE,
      p: () => SE,
      r: () => HE,
      s: () => hE,
      w: () => UE
    });
    var uE = XE(4444),
      OE = XE(4435),
      pE = XE(41556),
      lE = XE(5164);

    function UE(EE, mE) {
      return EE(`achievements:set_${mE}`)
    }
    const DE = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function qE(EE, mE, XE) {
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const pE = EE(DE[mE], {
        game: UE(EE, XE),
        minutes: uE.l
      });
      return null === OE ? pE : EE("achievements:countsInWithMaxPerMinute", {
        where: pE,
        max: OE
      })
    }

    function CE(EE, mE, XE, pE) {
      const lE = pE.filter((EE => {
        var mE;
        return (null === (mE = (0, OE.f)(EE)) || void 0 === mE ? void 0 : mE.scope) === XE
      })).length;
      if (XE === uE.bb) return 1 === lE ? EE("achievements:toastBackfillAccountOne") : EE("achievements:toastBackfillAccountMany", {
        count: lE.toLocaleString(mE)
      });
      const DE = UE(EE, XE);
      return 1 === lE ? EE("achievements:toastBackfillOne", {
        game: DE
      }) : EE("achievements:toastBackfillMany", {
        count: lE.toLocaleString(mE),
        game: DE
      })
    }

    function IE(EE, mE, XE) {
      const uE = XE.amount.toLocaleString(mE);
      return 1 === XE.amount ? EE(`achievements:reward_${XE.currency}_one`, {
        count: uE
      }) : EE(`achievements:reward_${XE.currency}_many`, {
        count: uE
      })
    }

    function cE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, pE.m)((0, lE.C)(EE))
    }

    function LE(EE, mE, XE) {
      return cE(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? ME(EE, mE, XE) : null
    }

    function ME(EE, mE, XE) {
      return XE > 0 ? EE("achievements:seasonPassXp", {
        xp: XE.toLocaleString(mE)
      }) : null
    }

    function eE(EE, mE, XE, uE) {
      const OE = null === XE ? [] : [XE];
      for (const pE of uE) OE.push(IE(EE, mE, pE));
      return OE
    }

    function AE(EE, mE, XE, uE) {
      return eE(EE, mE, LE(EE, mE, XE), uE)
    }

    function PE(EE, mE, XE, uE) {
      return eE(EE, mE, ME(EE, mE, XE), uE)
    }

    function oE(EE, mE, XE, uE, OE) {
      const pE = AE(EE, mE, XE, uE);
      if (0 === pE.length) return null;
      const lE = 1 === pE.length ? pE[0] : EE("achievements:claimAnd", {
        first: pE.slice(0, -1).join(", "),
        last: pE.at(-1)
      });
      return null === OE ? lE : EE("achievements:toastClaimIn", {
        what: lE,
        game: UE(EE, OE)
      })
    }

    function JE(EE, mE) {
      return EE(`achievements:difficulty_${mE}`)
    }

    function TE(EE, mE) {
      return mE.hidden ? EE("achievements:secretTitle") : mE.definition.title
    }

    function yE(EE, mE) {
      return EE("achievements:tier", {
        tier: `${mE.index}/${mE.count}`
      })
    }

    function bE(EE, mE) {
      return mE.hidden ? mE.definition.hint ? EE("achievements:secretHint", {
        hint: mE.definition.hint
      }) : "" : mE.definition.description
    }

    function HE(EE, mE) {
      return null !== mE.unlockedAt || mE.hidden || null === mE.progressLimit ? null : EE(`achievements:progressLimit_${mE.progressLimit}`)
    }

    function hE(EE, mE, XE) {
      const uE = EE(`achievements:rarity_${XE.tier}`);
      if (XE.percent > 0 && XE.percent < .1) return EE("achievements:rarityUnderTenth", {
        tier: uE
      });
      const OE = XE.percent < 1 ? 1 : 0;
      return EE("achievements:rarityLine", {
        tier: uE,
        percent: (Math.floor(XE.percent * 10 ** OE) / 10 ** OE).toLocaleString(mE, {
          maximumFractionDigits: OE
        })
      })
    }

    function jE(EE, mE) {
      return new Date(1e3 * mE).toLocaleDateString(EE, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function zE(EE, mE) {
      return new Date(mE).toLocaleDateString(EE, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function QE(EE, mE, XE) {
      return EE(`achievements:timeLeft_${XE.unit}`, {
        count: XE.count.toLocaleString(mE)
      })
    }

    function SE(EE, mE, XE) {
      return EE("achievements:endsIn", {
        time: QE(EE, mE, XE)
      })
    }

    function iE(EE, mE, XE) {
      return EE("achievements:levelProgress", {
        value: XE.xpIntoLevel.toLocaleString(mE),
        target: XE.xpForNextLevel.toLocaleString(mE),
        next: (XE.level + 1).toLocaleString(mE)
      })
    }
  },
  41524: (EE, mE, XE) => {
    const uE = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, XE(1530).c)(uE)
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);