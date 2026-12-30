export const id = 317;
export const ids = [317];
export const modules = {
  42597: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(42611),
      Ow = xw(5183),
      Ww = xw(42604),
      Sw = xw(1943),
      Cw = xw(1446);
    const Hw = new Map;
    const bw = 128;
    let mw = 0;

    function Dw(ww) {
      let {
        src: dw,
        silhouette: xw
      } = ww;
      const [Kw] = (0, sw.useState)((() => mw++)), [ow, vw] = (0, sw.useState)(!1);
      if (ow) return null;
      const Ow = `AchievementArtOutline${Kw}${xw?"Silhouette":""}`;
      return (0, Cw.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Cw.jsxs)("filter", {
          id: Ow,
          colorInterpolationFilters: "sRGB",
          children: [(0, Cw.jsx)("feComponentTransfer", {
            in: xw ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Cw.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Cw.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), xw ? (0, Cw.jsxs)(Cw.Fragment, {
            children: [(0, Cw.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Cw.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Cw.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Cw.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Cw.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ow), (0, Cw.jsx)("image", {
          href: dw,
          width: bw,
          height: bw,
          filter: `url(#${Ow})`,
          onError: () => {
            vw(!0)
          }
        })]
      })
    }
    const Yw = (0, sw.memo)((function(ww) {
      let {
        scope: dw,
        id: xw,
        locked: Kw,
        hidden: bw = !1,
        lockBadge: mw = !0,
        className: Yw
      } = ww;
      const tw = function(ww) {
          var dw;
          const [xw, Kw] = (0, sw.useState)(null);
          return (0, sw.useEffect)((() => {
            if (null === ww || Hw.has(ww) || !(0, Ww.c)(ww)) return;
            let dw = !0;
            return (0, Ww.g)(ww).then((xw => {
              null !== xw && (Hw.set(ww, xw), dw && Kw({
                scope: ww,
                art: xw
              }))
            })), () => {
              dw = !1
            }
          }), [ww]), null === ww ? null : (null === xw || void 0 === xw ? void 0 : xw.scope) === ww ? xw.art : null !== (dw = Hw.get(ww)) && void 0 !== dw ? dw : null
        }(bw ? null : dw),
        Mw = tw && Object.hasOwn(tw, xw) ? tw[xw] : null,
        nw = bw ? null : function(ww, dw) {
          var xw, sw;
          return null !== (xw = null === (sw = vw.h.getDefinition((0, Ow.e)(ww, dw))) || void 0 === sw ? void 0 : sw.category) && void 0 !== xw ? xw : null
        }(dw, xw);
      return (0, Cw.jsxs)("span", {
        className: ow()("AchievementIcon", nw && `AchievementTile-${nw}`, Yw, {
          AchievementIconLocked: Kw
        }),
        "aria-hidden": "true",
        children: [(0, Cw.jsxs)("span", {
          className: "AchievementIconFace",
          children: [bw && (0, Cw.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Mw && (0, Cw.jsx)(Dw, {
            src: Mw,
            silhouette: Kw
          }, Mw)]
        }), Kw && mw && (0, Cw.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Cw.jsx)(Sw.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42604: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => vw
    });
    var sw = xw(5185);
    const Kw = new Map([
      [sw.vb, () => xw.e(358).then((() => xw(54766))).then((ww => ww.default))]
    ]);

    function ow(ww) {
      return Kw.has(ww)
    }
    async function vw(ww) {
      const dw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw).get(ww);
      return dw ? dw().catch((dw => (console.error(`Failed to load achievement art for ${ww}`, dw), null))) : null
    }
  },
  42626: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => Nw,
      C: () => pw,
      E: () => Iw,
      G: () => Cw,
      H: () => tw,
      J: () => nw,
      M: () => mw,
      Q: () => Mw,
      T: () => Uw,
      X: () => bw,
      c: () => fw,
      f: () => Jw,
      i: () => Sw,
      k: () => Pw,
      l: () => Vw,
      p: () => Tw,
      s: () => yw,
      w: () => Ew,
      z: () => Ow
    });
    var sw = xw(5185),
      Kw = xw(5183),
      ow = xw(42619),
      vw = xw(5266);

    function Ow(ww, dw) {
      return ww(`achievements:set_${dw}`)
    }
    const Ww = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Sw(ww, dw, xw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ow = ww(Ww[dw], {
        game: Ow(ww, xw),
        minutes: sw.p
      });
      return null === Kw ? ow : ww("achievements:countsInWithMaxPerMinute", {
        where: ow,
        max: Kw
      })
    }

    function Cw(ww, dw, xw, ow) {
      const vw = ow.filter((ww => {
        var dw;
        return (null === (dw = (0, Kw.k)(ww)) || void 0 === dw ? void 0 : dw.scope) === xw
      })).length;
      if (xw === sw.vb) return 1 === vw ? ww("achievements:toastBackfillAccountOne") : ww("achievements:toastBackfillAccountMany", {
        count: vw.toLocaleString(dw)
      });
      const Ww = Ow(ww, xw);
      return 1 === vw ? ww("achievements:toastBackfillOne", {
        game: Ww
      }) : ww("achievements:toastBackfillMany", {
        count: vw.toLocaleString(dw),
        game: Ww
      })
    }

    function Hw(ww, dw, xw) {
      const sw = xw.amount.toLocaleString(dw);
      return 1 === xw.amount ? ww(`achievements:reward_${xw.currency}_one`, {
        count: sw
      }) : ww(`achievements:reward_${xw.currency}_many`, {
        count: sw
      })
    }

    function bw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, ow.k)((0, vw.D)(ww))
    }

    function mw(ww, dw, xw) {
      return bw(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Dw(ww, dw, xw) : null
    }

    function Dw(ww, dw, xw) {
      return xw > 0 ? ww("achievements:seasonPassXp", {
        xp: xw.toLocaleString(dw)
      }) : null
    }

    function Yw(ww, dw, xw, sw) {
      const Kw = null === xw ? [] : [xw];
      for (const ow of sw) Kw.push(Hw(ww, dw, ow));
      return Kw
    }

    function tw(ww, dw, xw, sw) {
      return Yw(ww, dw, mw(ww, dw, xw), sw)
    }

    function Mw(ww, dw, xw, sw) {
      return Yw(ww, dw, Dw(ww, dw, xw), sw)
    }

    function nw(ww, dw, xw, sw, Kw) {
      const ow = tw(ww, dw, xw, sw);
      if (0 === ow.length) return null;
      const vw = 1 === ow.length ? ow[0] : ww("achievements:claimAnd", {
        first: ow.slice(0, -1).join(", "),
        last: ow.at(-1)
      });
      return null === Kw ? vw : ww("achievements:toastClaimIn", {
        what: vw,
        game: Ow(ww, Kw)
      })
    }

    function Vw(ww, dw) {
      return ww(`achievements:difficulty_${dw}`)
    }

    function Iw(ww, dw) {
      return dw.hidden ? ww("achievements:secretTitle") : dw.definition.title
    }

    function Nw(ww, dw) {
      return ww("achievements:tier", {
        tier: `${dw.index}/${dw.count}`
      })
    }

    function Pw(ww, dw) {
      return dw.hidden ? dw.definition.hint ? ww("achievements:secretHint", {
        hint: dw.definition.hint
      }) : "" : dw.definition.description
    }

    function yw(ww, dw) {
      return null !== dw.unlockedAt || dw.hidden || null === dw.progressLimit ? null : ww(`achievements:progressLimit_${dw.progressLimit}`)
    }

    function Ew(ww, dw, xw) {
      const sw = ww(`achievements:rarity_${xw.tier}`);
      if (xw.percent > 0 && xw.percent < .1) return ww("achievements:rarityUnderTenth", {
        tier: sw
      });
      const Kw = xw.percent < 1 ? 1 : 0;
      return ww("achievements:rarityLine", {
        tier: sw,
        percent: (Math.floor(xw.percent * 10 ** Kw) / 10 ** Kw).toLocaleString(dw, {
          maximumFractionDigits: Kw
        })
      })
    }

    function fw(ww, dw) {
      return new Date(1e3 * dw).toLocaleDateString(ww, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Jw(ww, dw) {
      return new Date(dw).toLocaleDateString(ww, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function pw(ww, dw, xw) {
      return ww(`achievements:timeLeft_${xw.unit}`, {
        count: xw.count.toLocaleString(dw)
      })
    }

    function Tw(ww, dw, xw) {
      return ww("achievements:endsIn", {
        time: pw(ww, dw, xw)
      })
    }

    function Uw(ww, dw, xw) {
      return ww("achievements:levelProgress", {
        value: xw.xpIntoLevel.toLocaleString(dw),
        target: xw.xpForNextLevel.toLocaleString(dw),
        next: (xw.level + 1).toLocaleString(dw)
      })
    }
  },
  42584: (ww, dw, xw) => {
    const sw = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, xw(1567).e)(sw)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);