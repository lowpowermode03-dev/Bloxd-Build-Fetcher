export const id = 312;
export const ids = [312];
export const modules = {
  41908: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(41925),
      Hk = Gk(4454),
      Jk = Gk(41917),
      dk = Gk(1807),
      Zk = Gk(1322);
    const jk = new Map;
    const Mk = 128;
    let nk = 0;

    function ek(kk) {
      let {
        src: mk,
        silhouette: Gk
      } = kk;
      const [hk] = (0, Qk.useState)((() => nk++)), [ck, xk] = (0, Qk.useState)(!1);
      if (ck) return null;
      const Hk = `AchievementArtOutline${hk}${Gk?"Silhouette":""}`;
      return (0, Zk.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Zk.jsxs)("filter", {
          id: Hk,
          colorInterpolationFilters: "sRGB",
          children: [(0, Zk.jsx)("feComponentTransfer", {
            in: Gk ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Zk.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Zk.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Gk ? (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Zk.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Zk.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Zk.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Zk.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Hk), (0, Zk.jsx)("image", {
          href: mk,
          width: Mk,
          height: Mk,
          filter: `url(#${Hk})`,
          onError: () => {
            xk(!0)
          }
        })]
      })
    }
    const Xk = (0, Qk.memo)((function(kk) {
      let {
        scope: mk,
        id: Gk,
        locked: hk,
        hidden: Mk = !1,
        lockBadge: nk = !0,
        className: Xk
      } = kk;
      const Uk = function(kk) {
          var mk;
          const [Gk, hk] = (0, Qk.useState)(null);
          return (0, Qk.useEffect)((() => {
            if (null === kk || jk.has(kk) || !(0, Jk.b)(kk)) return;
            let mk = !0;
            return (0, Jk.c)(kk).then((Gk => {
              null !== Gk && (jk.set(kk, Gk), mk && hk({
                scope: kk,
                art: Gk
              }))
            })), () => {
              mk = !1
            }
          }), [kk]), null === kk ? null : (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === kk ? Gk.art : null !== (mk = jk.get(kk)) && void 0 !== mk ? mk : null
        }(Mk ? null : mk),
        gk = Uk && Object.hasOwn(Uk, Gk) ? Uk[Gk] : null,
        lk = Mk ? null : function(kk, mk) {
          var Gk, Qk;
          return null !== (Gk = null === (Qk = xk.d.getDefinition((0, Hk.g)(kk, mk))) || void 0 === Qk ? void 0 : Qk.category) && void 0 !== Gk ? Gk : null
        }(mk, Gk);
      return (0, Zk.jsxs)("span", {
        className: ck()("AchievementIcon", lk && `AchievementTile-${lk}`, Xk, {
          AchievementIconLocked: hk
        }),
        "aria-hidden": "true",
        children: [(0, Zk.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Mk && (0, Zk.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gk && (0, Zk.jsx)(ek, {
            src: gk,
            silhouette: hk
          }, gk)]
        }), hk && nk && (0, Zk.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Zk.jsx)(dk.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41917: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      c: () => xk
    });
    var Qk = Gk(4458);
    const hk = new Map([
      [Qk.cb, () => Gk.e(354).then((() => Gk(54243))).then((kk => kk.default))]
    ]);

    function ck(kk) {
      return hk.has(kk)
    }
    async function xk(kk) {
      const mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk).get(kk);
      return mk ? mk().catch((mk => (console.error(`Failed to load achievement art for ${kk}`, mk), null))) : null
    }
  },
  41939: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Zk,
      C: () => Uk,
      F: () => lk,
      J: () => nk,
      M: () => gk,
      Q: () => Sk,
      R: () => Mk,
      e: () => ik,
      f: () => Ik,
      g: () => dk,
      k: () => Rk,
      m: () => pk,
      o: () => vk,
      p: () => Pk,
      q: () => Lk,
      s: () => Hk,
      u: () => Ck,
      y: () => Tk,
      z: () => qk
    });
    var Qk = Gk(4458),
      hk = Gk(4454),
      ck = Gk(41936),
      xk = Gk(5201);

    function Hk(kk, mk) {
      return kk(`achievements:set_${mk}`)
    }
    const Jk = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function dk(kk, mk, Gk) {
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ck = kk(Jk[mk], {
        game: Hk(kk, Gk),
        minutes: Qk.i
      });
      return null === hk ? ck : kk("achievements:countsInWithMaxPerMinute", {
        where: ck,
        max: hk
      })
    }

    function Zk(kk, mk, Gk, ck) {
      const xk = ck.filter((kk => {
        var mk;
        return (null === (mk = (0, hk.j)(kk)) || void 0 === mk ? void 0 : mk.scope) === Gk
      })).length;
      if (Gk === Qk.cb) return 1 === xk ? kk("achievements:toastBackfillAccountOne") : kk("achievements:toastBackfillAccountMany", {
        count: xk.toLocaleString(mk)
      });
      const Jk = Hk(kk, Gk);
      return 1 === xk ? kk("achievements:toastBackfillOne", {
        game: Jk
      }) : kk("achievements:toastBackfillMany", {
        count: xk.toLocaleString(mk),
        game: Jk
      })
    }

    function jk(kk, mk, Gk) {
      const Qk = Gk.amount.toLocaleString(mk);
      return 1 === Gk.amount ? kk(`achievements:reward_${Gk.currency}_one`, {
        count: Qk
      }) : kk(`achievements:reward_${Gk.currency}_many`, {
        count: Qk
      })
    }

    function Mk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, ck.k)((0, xk.z)(kk))
    }

    function nk(kk, mk, Gk) {
      return Mk(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? ek(kk, mk, Gk) : null
    }

    function ek(kk, mk, Gk) {
      return Gk > 0 ? kk("achievements:seasonPassXp", {
        xp: Gk.toLocaleString(mk)
      }) : null
    }

    function Xk(kk, mk, Gk, Qk) {
      const hk = null === Gk ? [] : [Gk];
      for (const ck of Qk) hk.push(jk(kk, mk, ck));
      return hk
    }

    function Uk(kk, mk, Gk, Qk) {
      return Xk(kk, mk, nk(kk, mk, Gk), Qk)
    }

    function gk(kk, mk, Gk, Qk) {
      return Xk(kk, mk, ek(kk, mk, Gk), Qk)
    }

    function lk(kk, mk, Gk, Qk, hk) {
      const ck = Uk(kk, mk, Gk, Qk);
      if (0 === ck.length) return null;
      const xk = 1 === ck.length ? ck[0] : kk("achievements:claimAnd", {
        first: ck.slice(0, -1).join(", "),
        last: ck.at(-1)
      });
      return null === hk ? xk : kk("achievements:toastClaimIn", {
        what: xk,
        game: Hk(kk, hk)
      })
    }

    function pk(kk, mk) {
      return kk(`achievements:difficulty_${mk}`)
    }

    function qk(kk, mk) {
      return mk.hidden ? kk("achievements:secretTitle") : mk.definition.title
    }

    function Ck(kk, mk) {
      return kk("achievements:tier", {
        tier: `${mk.index}/${mk.count}`
      })
    }

    function Rk(kk, mk) {
      return mk.hidden ? mk.definition.hint ? kk("achievements:secretHint", {
        hint: mk.definition.hint
      }) : "" : mk.definition.description
    }

    function Pk(kk, mk) {
      return null !== mk.unlockedAt || mk.hidden || null === mk.progressLimit ? null : kk(`achievements:progressLimit_${mk.progressLimit}`)
    }

    function Lk(kk, mk, Gk) {
      const Qk = kk(`achievements:rarity_${Gk.tier}`);
      if (Gk.percent > 0 && Gk.percent < .1) return kk("achievements:rarityUnderTenth", {
        tier: Qk
      });
      const hk = Gk.percent < 1 ? 1 : 0;
      return kk("achievements:rarityLine", {
        tier: Qk,
        percent: (Math.floor(Gk.percent * 10 ** hk) / 10 ** hk).toLocaleString(mk, {
          maximumFractionDigits: hk
        })
      })
    }

    function ik(kk, mk) {
      return new Date(1e3 * mk).toLocaleDateString(kk, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Ik(kk, mk) {
      return new Date(mk).toLocaleDateString(kk, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Tk(kk, mk, Gk) {
      return kk(`achievements:timeLeft_${Gk.unit}`, {
        count: Gk.count.toLocaleString(mk)
      })
    }

    function vk(kk, mk, Gk) {
      return kk("achievements:endsIn", {
        time: Tk(kk, mk, Gk)
      })
    }

    function Sk(kk, mk, Gk) {
      return kk("achievements:levelProgress", {
        value: Gk.xpIntoLevel.toLocaleString(mk),
        target: Gk.xpForNextLevel.toLocaleString(mk),
        next: (Gk.level + 1).toLocaleString(mk)
      })
    }
  },
  41897: (kk, mk, Gk) => {
    const Qk = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Gk(1424).c)(Qk)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);