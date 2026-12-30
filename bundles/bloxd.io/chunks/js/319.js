export const id = 319;
export const ids = [319];
export const modules = {
  42416: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(42432),
      gm = Qm(5261),
      Ym = Qm(42423),
      cm = Qm(1835),
      Km = Qm(1375);
    const ym = new Map;
    const em = 128;
    let Fm = 0;

    function bm(mm) {
      let {
        src: xm,
        silhouette: Qm
      } = mm;
      const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
      if (Om) return null;
      const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
      return (0, Km.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Km.jsxs)("filter", {
          id: gm,
          colorInterpolationFilters: "sRGB",
          children: [(0, Km.jsx)("feComponentTransfer", {
            in: Qm ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Km.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Km.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Qm ? (0, Km.jsxs)(Km.Fragment, {
            children: [(0, Km.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Km.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Km.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Km.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Km.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gm), (0, Km.jsx)("image", {
          href: xm,
          width: em,
          height: em,
          filter: `url(#${gm})`,
          onError: () => {
            nm(!0)
          }
        })]
      })
    }
    const Vm = (0, am.memo)((function(mm) {
      let {
        scope: xm,
        id: Qm,
        locked: Xm,
        hidden: em = !1,
        lockBadge: Fm = !0,
        className: Vm
      } = mm;
      const Dm = function(mm) {
          var xm;
          const [Qm, Xm] = (0, am.useState)(null);
          return (0, am.useEffect)((() => {
            if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
            let xm = !0;
            return (0, Ym.c)(mm).then((Qm => {
              null !== Qm && (ym.set(mm, Qm), xm && Xm({
                scope: mm,
                art: Qm
              }))
            })), () => {
              xm = !1
            }
          }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
        }(em ? null : xm),
        um = Dm && Object.hasOwn(Dm, Qm) ? Dm[Qm] : null,
        Pm = em ? null : function(mm, xm) {
          var Qm, am;
          return null !== (Qm = null === (am = nm.f.getDefinition((0, gm.h)(mm, xm))) || void 0 === am ? void 0 : am.category) && void 0 !== Qm ? Qm : null
        }(xm, Qm);
      return (0, Km.jsxs)("span", {
        className: Om()("AchievementIcon", Pm && `AchievementTile-${Pm}`, Vm, {
          AchievementIconLocked: Xm
        }),
        "aria-hidden": "true",
        children: [(0, Km.jsxs)("span", {
          className: "AchievementIconFace",
          children: [em && (0, Km.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== um && (0, Km.jsx)(bm, {
            src: um,
            silhouette: Xm
          }, um)]
        }), Xm && Fm && (0, Km.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Km.jsx)(cm.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42423: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      c: () => nm
    });
    var am = Qm(5268);
    const Xm = new Map([
      [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
    ]);

    function Om(mm) {
      return Xm.has(mm)
    }
    async function nm(mm) {
      const xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm).get(mm);
      return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
    }
  },
  42456: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Am,
      F: () => rm,
      G: () => Jm,
      I: () => Km,
      K: () => Dm,
      M: () => Pm,
      P: () => Fm,
      T: () => um,
      V: () => sm,
      Y: () => em,
      e: () => Sm,
      h: () => Tm,
      j: () => cm,
      n: () => Zm,
      o: () => tm,
      p: () => dm,
      s: () => km,
      v: () => om,
      y: () => gm
    });
    var am = Qm(5268),
      Xm = Qm(5261),
      Om = Qm(42447),
      nm = Qm(5355);

    function gm(mm, xm) {
      return mm(`achievements:set_${xm}`)
    }
    const Ym = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function cm(mm, xm, Qm) {
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Om = mm(Ym[xm], {
        game: gm(mm, Qm),
        minutes: am.n
      });
      return null === Xm ? Om : mm("achievements:countsInWithMaxPerMinute", {
        where: Om,
        max: Xm
      })
    }

    function Km(mm, xm, Qm, Om) {
      const nm = Om.filter((mm => {
        var xm;
        return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
      })).length;
      if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
        count: nm.toLocaleString(xm)
      });
      const Ym = gm(mm, Qm);
      return 1 === nm ? mm("achievements:toastBackfillOne", {
        game: Ym
      }) : mm("achievements:toastBackfillMany", {
        count: nm.toLocaleString(xm),
        game: Ym
      })
    }

    function ym(mm, xm, Qm) {
      const am = Qm.amount.toLocaleString(xm);
      return 1 === Qm.amount ? mm(`achievements:reward_${Qm.currency}_one`, {
        count: am
      }) : mm(`achievements:reward_${Qm.currency}_many`, {
        count: am
      })
    }

    function em() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Om.j)((0, nm.v)(mm))
    }

    function Fm(mm, xm, Qm) {
      return em(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? bm(mm, xm, Qm) : null
    }

    function bm(mm, xm, Qm) {
      return Qm > 0 ? mm("achievements:seasonPassXp", {
        xp: Qm.toLocaleString(xm)
      }) : null
    }

    function Vm(mm, xm, Qm, am) {
      const Xm = null === Qm ? [] : [Qm];
      for (const Om of am) Xm.push(ym(mm, xm, Om));
      return Xm
    }

    function Dm(mm, xm, Qm, am) {
      return Vm(mm, xm, Fm(mm, xm, Qm), am)
    }

    function um(mm, xm, Qm, am) {
      return Vm(mm, xm, bm(mm, xm, Qm), am)
    }

    function Pm(mm, xm, Qm, am, Xm) {
      const Om = Dm(mm, xm, Qm, am);
      if (0 === Om.length) return null;
      const nm = 1 === Om.length ? Om[0] : mm("achievements:claimAnd", {
        first: Om.slice(0, -1).join(", "),
        last: Om.at(-1)
      });
      return null === Xm ? nm : mm("achievements:toastClaimIn", {
        what: nm,
        game: gm(mm, Xm)
      })
    }

    function tm(mm, xm) {
      return mm(`achievements:difficulty_${xm}`)
    }

    function Jm(mm, xm) {
      return xm.hidden ? mm("achievements:secretTitle") : xm.definition.title
    }

    function Am(mm, xm) {
      return mm("achievements:tier", {
        tier: `${xm.index}/${xm.count}`
      })
    }

    function Zm(mm, xm) {
      return xm.hidden ? xm.definition.hint ? mm("achievements:secretHint", {
        hint: xm.definition.hint
      }) : "" : xm.definition.description
    }

    function km(mm, xm) {
      return null !== xm.unlockedAt || xm.hidden || null === xm.progressLimit ? null : mm(`achievements:progressLimit_${xm.progressLimit}`)
    }

    function om(mm, xm, Qm) {
      const am = mm(`achievements:rarity_${Qm.tier}`);
      if (Qm.percent > 0 && Qm.percent < .1) return mm("achievements:rarityUnderTenth", {
        tier: am
      });
      const Xm = Qm.percent < 1 ? 1 : 0;
      return mm("achievements:rarityLine", {
        tier: am,
        percent: (Math.floor(Qm.percent * 10 ** Xm) / 10 ** Xm).toLocaleString(xm, {
          maximumFractionDigits: Xm
        })
      })
    }

    function Sm(mm, xm) {
      return new Date(1e3 * xm).toLocaleDateString(mm, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Tm(mm, xm) {
      return new Date(xm).toLocaleDateString(mm, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function rm(mm, xm, Qm) {
      return mm(`achievements:timeLeft_${Qm.unit}`, {
        count: Qm.count.toLocaleString(xm)
      })
    }

    function dm(mm, xm, Qm) {
      return mm("achievements:endsIn", {
        time: rm(mm, xm, Qm)
      })
    }

    function sm(mm, xm, Qm) {
      return mm("achievements:levelProgress", {
        value: Qm.xpIntoLevel.toLocaleString(xm),
        target: Qm.xpForNextLevel.toLocaleString(xm),
        next: (Qm.level + 1).toLocaleString(xm)
      })
    }
  },
  42402: (mm, xm, Qm) => {
    const am = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Qm(1469).c)(am)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);