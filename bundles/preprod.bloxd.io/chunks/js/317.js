export const id = 317;
export const ids = [317];
export const modules = {
  42527: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(42542),
      vh = Bh(5049),
      Zh = Bh(42535),
      Rh = Bh(1835),
      nh = Bh(1364);
    const oh = new Map;
    const Wh = 128;
    let Th = 0;

    function Hh(hh) {
      let {
        src: bh,
        silhouette: Bh
      } = hh;
      const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
      if (kh) return null;
      const vh = `AchievementArtOutline${Vh}${Bh?"Silhouette":""}`;
      return (0, nh.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, nh.jsxs)("filter", {
          id: vh,
          colorInterpolationFilters: "sRGB",
          children: [(0, nh.jsx)("feComponentTransfer", {
            in: Bh ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, nh.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, nh.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Bh ? (0, nh.jsxs)(nh.Fragment, {
            children: [(0, nh.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, nh.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, nh.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, nh.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, nh.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, vh), (0, nh.jsx)("image", {
          href: bh,
          width: Wh,
          height: Wh,
          filter: `url(#${vh})`,
          onError: () => {
            Oh(!0)
          }
        })]
      })
    }
    const th = (0, xh.memo)((function(hh) {
      let {
        scope: bh,
        id: Bh,
        locked: Vh,
        hidden: Wh = !1,
        lockBadge: Th = !0,
        className: th
      } = hh;
      const fh = function(hh) {
          var bh;
          const [Bh, Vh] = (0, xh.useState)(null);
          return (0, xh.useEffect)((() => {
            if (null === hh || oh.has(hh) || !(0, Zh.d)(hh)) return;
            let bh = !0;
            return (0, Zh.e)(hh).then((Bh => {
              null !== Bh && (oh.set(hh, Bh), bh && Vh({
                scope: hh,
                art: Bh
              }))
            })), () => {
              bh = !1
            }
          }), [hh]), null === hh ? null : (null === Bh || void 0 === Bh ? void 0 : Bh.scope) === hh ? Bh.art : null !== (bh = oh.get(hh)) && void 0 !== bh ? bh : null
        }(Wh ? null : bh),
        Xh = fh && Object.hasOwn(fh, Bh) ? fh[Bh] : null,
        Kh = Wh ? null : function(hh, bh) {
          var Bh, xh;
          return null !== (Bh = null === (xh = Oh.e.getDefinition((0, vh.i)(hh, bh))) || void 0 === xh ? void 0 : xh.category) && void 0 !== Bh ? Bh : null
        }(bh, Bh);
      return (0, nh.jsxs)("span", {
        className: kh()("AchievementIcon", Kh && `AchievementTile-${Kh}`, th, {
          AchievementIconLocked: Vh
        }),
        "aria-hidden": "true",
        children: [(0, nh.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Wh && (0, nh.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Xh && (0, nh.jsx)(Hh, {
            src: Xh,
            silhouette: Vh
          }, Xh)]
        }), Vh && Th && (0, nh.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, nh.jsx)(Rh.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42535: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh
    });
    var xh = Bh(5052);
    const Vh = new Map([
      [xh.qb, () => Bh.e(358).then((() => Bh(54835))).then((hh => hh.default))]
    ]);

    function kh(hh) {
      return Vh.has(hh)
    }
    async function Oh(hh) {
      const bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh).get(hh);
      return bh ? bh().catch((bh => (console.error(`Failed to load achievement art for ${hh}`, bh), null))) : null
    }
  },
  42561: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => nh,
      C: () => fh,
      F: () => Kh,
      J: () => Th,
      L: () => Xh,
      M: () => Ih,
      O: () => Wh,
      b: () => Qh,
      f: () => Lh,
      h: () => Rh,
      i: () => Ch,
      j: () => mh,
      n: () => dh,
      q: () => ih,
      s: () => Yh,
      t: () => vh,
      v: () => lh,
      w: () => ph,
      x: () => wh
    });
    var xh = Bh(5052),
      Vh = Bh(5049),
      kh = Bh(42555),
      Oh = Bh(5157);

    function vh(hh, bh) {
      return hh(`achievements:set_${bh}`)
    }
    const Zh = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Rh(hh, bh, Bh) {
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const kh = hh(Zh[bh], {
        game: vh(hh, Bh),
        minutes: xh.s
      });
      return null === Vh ? kh : hh("achievements:countsInWithMaxPerMinute", {
        where: kh,
        max: Vh
      })
    }

    function nh(hh, bh, Bh, kh) {
      const Oh = kh.filter((hh => {
        var bh;
        return (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === Bh
      })).length;
      if (Bh === xh.qb) return 1 === Oh ? hh("achievements:toastBackfillAccountOne") : hh("achievements:toastBackfillAccountMany", {
        count: Oh.toLocaleString(bh)
      });
      const Zh = vh(hh, Bh);
      return 1 === Oh ? hh("achievements:toastBackfillOne", {
        game: Zh
      }) : hh("achievements:toastBackfillMany", {
        count: Oh.toLocaleString(bh),
        game: Zh
      })
    }

    function oh(hh, bh, Bh) {
      const xh = Bh.amount.toLocaleString(bh);
      return 1 === Bh.amount ? hh(`achievements:reward_${Bh.currency}_one`, {
        count: xh
      }) : hh(`achievements:reward_${Bh.currency}_many`, {
        count: xh
      })
    }

    function Wh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, kh.i)((0, Oh.C)(hh))
    }

    function Th(hh, bh, Bh) {
      return Wh(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Hh(hh, bh, Bh) : null
    }

    function Hh(hh, bh, Bh) {
      return Bh > 0 ? hh("achievements:seasonPassXp", {
        xp: Bh.toLocaleString(bh)
      }) : null
    }

    function th(hh, bh, Bh, xh) {
      const Vh = null === Bh ? [] : [Bh];
      for (const kh of xh) Vh.push(oh(hh, bh, kh));
      return Vh
    }

    function fh(hh, bh, Bh, xh) {
      return th(hh, bh, Th(hh, bh, Bh), xh)
    }

    function Xh(hh, bh, Bh, xh) {
      return th(hh, bh, Hh(hh, bh, Bh), xh)
    }

    function Kh(hh, bh, Bh, xh, Vh) {
      const kh = fh(hh, bh, Bh, xh);
      if (0 === kh.length) return null;
      const Oh = 1 === kh.length ? kh[0] : hh("achievements:claimAnd", {
        first: kh.slice(0, -1).join(", "),
        last: kh.at(-1)
      });
      return null === Vh ? Oh : hh("achievements:toastClaimIn", {
        what: Oh,
        game: vh(hh, Vh)
      })
    }

    function mh(hh, bh) {
      return hh(`achievements:difficulty_${bh}`)
    }

    function wh(hh, bh) {
      return bh.hidden ? hh("achievements:secretTitle") : bh.definition.title
    }

    function lh(hh, bh) {
      return hh("achievements:tier", {
        tier: `${bh.index}/${bh.count}`
      })
    }

    function Ch(hh, bh) {
      return bh.hidden ? bh.definition.hint ? hh("achievements:secretHint", {
        hint: bh.definition.hint
      }) : "" : bh.definition.description
    }

    function ih(hh, bh) {
      return null !== bh.unlockedAt || bh.hidden || null === bh.progressLimit ? null : hh(`achievements:progressLimit_${bh.progressLimit}`)
    }

    function Yh(hh, bh, Bh) {
      const xh = hh(`achievements:rarity_${Bh.tier}`);
      if (Bh.percent > 0 && Bh.percent < .1) return hh("achievements:rarityUnderTenth", {
        tier: xh
      });
      const Vh = Bh.percent < 1 ? 1 : 0;
      return hh("achievements:rarityLine", {
        tier: xh,
        percent: (Math.floor(Bh.percent * 10 ** Vh) / 10 ** Vh).toLocaleString(bh, {
          maximumFractionDigits: Vh
        })
      })
    }

    function Qh(hh, bh) {
      return new Date(1e3 * bh).toLocaleDateString(hh, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Lh(hh, bh) {
      return new Date(bh).toLocaleDateString(hh, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function ph(hh, bh, Bh) {
      return hh(`achievements:timeLeft_${Bh.unit}`, {
        count: Bh.count.toLocaleString(bh)
      })
    }

    function dh(hh, bh, Bh) {
      return hh("achievements:endsIn", {
        time: ph(hh, bh, Bh)
      })
    }

    function Ih(hh, bh, Bh) {
      return hh("achievements:levelProgress", {
        value: Bh.xpIntoLevel.toLocaleString(bh),
        target: Bh.xpForNextLevel.toLocaleString(bh),
        next: (Bh.level + 1).toLocaleString(bh)
      })
    }
  },
  42515: (hh, bh, Bh) => {
    const xh = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Bh(1467).c)(xh)
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);