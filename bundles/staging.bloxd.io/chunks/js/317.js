export const id = 317;
export const ids = [317];
export const modules = {
  42858: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Rm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(42873),
      Bm = Um(5127),
      Pm = Um(42864),
      Lm = Um(1844),
      Fm = Um(1361);
    const hm = new Map;
    const bm = 128;
    let am = 0;

    function km(mm) {
      let {
        src: Hm,
        silhouette: Um
      } = mm;
      const [xm] = (0, dm.useState)((() => am++)), [Am, Dm] = (0, dm.useState)(!1);
      if (Am) return null;
      const Bm = `AchievementArtOutline${xm}${Um?"Silhouette":""}`;
      return (0, Fm.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Fm.jsxs)("filter", {
          id: Bm,
          colorInterpolationFilters: "sRGB",
          children: [(0, Fm.jsx)("feComponentTransfer", {
            in: Um ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Fm.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Fm.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Um ? (0, Fm.jsxs)(Fm.Fragment, {
            children: [(0, Fm.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Fm.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Fm.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Fm.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Fm.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Bm), (0, Fm.jsx)("image", {
          href: Hm,
          width: bm,
          height: bm,
          filter: `url(#${Bm})`,
          onError: () => {
            Dm(!0)
          }
        })]
      })
    }
    const Rm = (0, dm.memo)((function(mm) {
      let {
        scope: Hm,
        id: Um,
        locked: xm,
        hidden: bm = !1,
        lockBadge: am = !0,
        className: Rm
      } = mm;
      const lm = function(mm) {
          var Hm;
          const [Um, xm] = (0, dm.useState)(null);
          return (0, dm.useEffect)((() => {
            if (null === mm || hm.has(mm) || !(0, Pm.b)(mm)) return;
            let Hm = !0;
            return (0, Pm.e)(mm).then((Um => {
              null !== Um && (hm.set(mm, Um), Hm && xm({
                scope: mm,
                art: Um
              }))
            })), () => {
              Hm = !1
            }
          }), [mm]), null === mm ? null : (null === Um || void 0 === Um ? void 0 : Um.scope) === mm ? Um.art : null !== (Hm = hm.get(mm)) && void 0 !== Hm ? Hm : null
        }(bm ? null : Hm),
        Im = lm && Object.hasOwn(lm, Um) ? lm[Um] : null,
        Nm = bm ? null : function(mm, Hm) {
          var Um, dm;
          return null !== (Um = null === (dm = Dm.i.getDefinition((0, Bm.h)(mm, Hm))) || void 0 === dm ? void 0 : dm.category) && void 0 !== Um ? Um : null
        }(Hm, Um);
      return (0, Fm.jsxs)("span", {
        className: Am()("AchievementIcon", Nm && `AchievementTile-${Nm}`, Rm, {
          AchievementIconLocked: xm
        }),
        "aria-hidden": "true",
        children: [(0, Fm.jsxs)("span", {
          className: "AchievementIconFace",
          children: [bm && (0, Fm.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Im && (0, Fm.jsx)(km, {
            src: Im,
            silhouette: xm
          }, Im)]
        }), xm && am && (0, Fm.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Fm.jsx)(Lm.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42864: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      e: () => Dm
    });
    var dm = Um(5132);
    const xm = new Map([
      [dm.cb, () => Um.e(358).then((() => Um(54945))).then((mm => mm.default))]
    ]);

    function Am(mm) {
      return xm.has(mm)
    }
    async function Dm(mm) {
      const Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm).get(mm);
      return Hm ? Hm().catch((Hm => (console.error(`Failed to load achievement art for ${mm}`, Hm), null))) : null
    }
  },
  42888: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Bm,
      B: () => Mm,
      C: () => tm,
      D: () => pm,
      H: () => Fm,
      K: () => lm,
      M: () => Nm,
      Q: () => am,
      U: () => Im,
      W: () => Zm,
      Y: () => bm,
      d: () => cm,
      f: () => Xm,
      i: () => Lm,
      k: () => Km,
      o: () => sm,
      s: () => jm,
      t: () => Qm,
      w: () => qm
    });
    var dm = Um(5132),
      xm = Um(5127),
      Am = Um(42880),
      Dm = Um(5212);

    function Bm(mm, Hm) {
      return mm(`achievements:set_${Hm}`)
    }
    const Pm = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Lm(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Am = mm(Pm[Hm], {
        game: Bm(mm, Um),
        minutes: dm.n
      });
      return null === xm ? Am : mm("achievements:countsInWithMaxPerMinute", {
        where: Am,
        max: xm
      })
    }

    function Fm(mm, Hm, Um, Am) {
      const Dm = Am.filter((mm => {
        var Hm;
        return (null === (Hm = (0, xm.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope) === Um
      })).length;
      if (Um === dm.cb) return 1 === Dm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
        count: Dm.toLocaleString(Hm)
      });
      const Pm = Bm(mm, Um);
      return 1 === Dm ? mm("achievements:toastBackfillOne", {
        game: Pm
      }) : mm("achievements:toastBackfillMany", {
        count: Dm.toLocaleString(Hm),
        game: Pm
      })
    }

    function hm(mm, Hm, Um) {
      const dm = Um.amount.toLocaleString(Hm);
      return 1 === Um.amount ? mm(`achievements:reward_${Um.currency}_one`, {
        count: dm
      }) : mm(`achievements:reward_${Um.currency}_many`, {
        count: dm
      })
    }

    function bm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Am.l)((0, Dm.L)(mm))
    }

    function am(mm, Hm, Um) {
      return bm(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? km(mm, Hm, Um) : null
    }

    function km(mm, Hm, Um) {
      return Um > 0 ? mm("achievements:seasonPassXp", {
        xp: Um.toLocaleString(Hm)
      }) : null
    }

    function Rm(mm, Hm, Um, dm) {
      const xm = null === Um ? [] : [Um];
      for (const Am of dm) xm.push(hm(mm, Hm, Am));
      return xm
    }

    function lm(mm, Hm, Um, dm) {
      return Rm(mm, Hm, am(mm, Hm, Um), dm)
    }

    function Im(mm, Hm, Um, dm) {
      return Rm(mm, Hm, km(mm, Hm, Um), dm)
    }

    function Nm(mm, Hm, Um, dm, xm) {
      const Am = lm(mm, Hm, Um, dm);
      if (0 === Am.length) return null;
      const Dm = 1 === Am.length ? Am[0] : mm("achievements:claimAnd", {
        first: Am.slice(0, -1).join(", "),
        last: Am.at(-1)
      });
      return null === xm ? Dm : mm("achievements:toastClaimIn", {
        what: Dm,
        game: Bm(mm, xm)
      })
    }

    function sm(mm, Hm) {
      return mm(`achievements:difficulty_${Hm}`)
    }

    function pm(mm, Hm) {
      return Hm.hidden ? mm("achievements:secretTitle") : Hm.definition.title
    }

    function Mm(mm, Hm) {
      return mm("achievements:tier", {
        tier: `${Hm.index}/${Hm.count}`
      })
    }

    function Km(mm, Hm) {
      return Hm.hidden ? Hm.definition.hint ? mm("achievements:secretHint", {
        hint: Hm.definition.hint
      }) : "" : Hm.definition.description
    }

    function Qm(mm, Hm) {
      return null !== Hm.unlockedAt || Hm.hidden || null === Hm.progressLimit ? null : mm(`achievements:progressLimit_${Hm.progressLimit}`)
    }

    function qm(mm, Hm, Um) {
      const dm = mm(`achievements:rarity_${Um.tier}`);
      if (Um.percent > 0 && Um.percent < .1) return mm("achievements:rarityUnderTenth", {
        tier: dm
      });
      const xm = Um.percent < 1 ? 1 : 0;
      return mm("achievements:rarityLine", {
        tier: dm,
        percent: (Math.floor(Um.percent * 10 ** xm) / 10 ** xm).toLocaleString(Hm, {
          maximumFractionDigits: xm
        })
      })
    }

    function cm(mm, Hm) {
      return new Date(1e3 * Hm).toLocaleDateString(mm, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Xm(mm, Hm) {
      return new Date(Hm).toLocaleDateString(mm, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function tm(mm, Hm, Um) {
      return mm(`achievements:timeLeft_${Um.unit}`, {
        count: Um.count.toLocaleString(Hm)
      })
    }

    function jm(mm, Hm, Um) {
      return mm("achievements:endsIn", {
        time: tm(mm, Hm, Um)
      })
    }

    function Zm(mm, Hm, Um) {
      return mm("achievements:levelProgress", {
        value: Um.xpIntoLevel.toLocaleString(Hm),
        target: Um.xpForNextLevel.toLocaleString(Hm),
        next: (Um.level + 1).toLocaleString(Hm)
      })
    }
  },
  42846: (mm, Hm, Um) => {
    const dm = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Um(1471).d)(dm)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);