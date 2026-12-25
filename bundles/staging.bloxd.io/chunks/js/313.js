export const id = 313;
export const ids = [313];
export const modules = {
  42105: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => it
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(42123),
      Lt = Bt(4607),
      Yt = Bt(42114),
      Dt = Bt(1815),
      dt = Bt(1338);
    const xt = new Map;
    const nt = 128;
    let Ut = 0;

    function Mt(tt) {
      let {
        src: rt,
        silhouette: Bt
      } = tt;
      const [St] = (0, kt.useState)((() => Ut++)), [Nt, gt] = (0, kt.useState)(!1);
      if (Nt) return null;
      const Lt = `AchievementArtOutline${St}${Bt?"Silhouette":""}`;
      return (0, dt.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, dt.jsxs)("filter", {
          id: Lt,
          colorInterpolationFilters: "sRGB",
          children: [(0, dt.jsx)("feComponentTransfer", {
            in: Bt ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, dt.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, dt.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Bt ? (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, dt.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, dt.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, dt.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, dt.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Lt), (0, dt.jsx)("image", {
          href: rt,
          width: nt,
          height: nt,
          filter: `url(#${Lt})`,
          onError: () => {
            gt(!0)
          }
        })]
      })
    }
    const it = (0, kt.memo)((function(tt) {
      let {
        scope: rt,
        id: Bt,
        locked: St,
        hidden: nt = !1,
        lockBadge: Ut = !0,
        className: it
      } = tt;
      const Wt = function(tt) {
          var rt;
          const [Bt, St] = (0, kt.useState)(null);
          return (0, kt.useEffect)((() => {
            if (null === tt || xt.has(tt) || !(0, Yt.b)(tt)) return;
            let rt = !0;
            return (0, Yt.e)(tt).then((Bt => {
              null !== Bt && (xt.set(tt, Bt), rt && St({
                scope: tt,
                art: Bt
              }))
            })), () => {
              rt = !1
            }
          }), [tt]), null === tt ? null : (null === Bt || void 0 === Bt ? void 0 : Bt.scope) === tt ? Bt.art : null !== (rt = xt.get(tt)) && void 0 !== rt ? rt : null
        }(nt ? null : rt),
        ft = Wt && Object.hasOwn(Wt, Bt) ? Wt[Bt] : null,
        Kt = nt ? null : function(tt, rt) {
          var Bt, kt;
          return null !== (Bt = null === (kt = gt.d.getDefinition((0, Lt.f)(tt, rt))) || void 0 === kt ? void 0 : kt.category) && void 0 !== Bt ? Bt : null
        }(rt, Bt);
      return (0, dt.jsxs)("span", {
        className: Nt()("AchievementIcon", Kt && `AchievementTile-${Kt}`, it, {
          AchievementIconLocked: St
        }),
        "aria-hidden": "true",
        children: [(0, dt.jsxs)("span", {
          className: "AchievementIconFace",
          children: [nt && (0, dt.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== ft && (0, dt.jsx)(Mt, {
            src: ft,
            silhouette: St
          }, ft)]
        }), St && Ut && (0, dt.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, dt.jsx)(Dt.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42114: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      e: () => gt
    });
    var kt = Bt(4610);
    const St = new Map([
      [kt.db, () => Bt.e(355).then((() => Bt(54198))).then((tt => tt.default))]
    ]);

    function Nt(tt) {
      return St.has(tt)
    }
    async function gt(tt) {
      const rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St).get(tt);
      return rt ? rt().catch((rt => (console.error(`Failed to load achievement art for ${tt}`, rt), null))) : null
    }
  },
  42139: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => ct,
      B: () => Xt,
      D: () => dt,
      F: () => Wt,
      J: () => Kt,
      M: () => Ut,
      P: () => ft,
      Q: () => mt,
      U: () => nt,
      c: () => jt,
      f: () => Pt,
      h: () => Dt,
      j: () => wt,
      m: () => Zt,
      p: () => bt,
      q: () => ht,
      r: () => Ot,
      t: () => Lt,
      w: () => Qt
    });
    var kt = Bt(4610),
      St = Bt(4607),
      Nt = Bt(42134),
      gt = Bt(5331);

    function Lt(tt, rt) {
      return tt(`achievements:set_${rt}`)
    }
    const Yt = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Dt(tt, rt, Bt) {
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Nt = tt(Yt[rt], {
        game: Lt(tt, Bt),
        minutes: kt.j
      });
      return null === St ? Nt : tt("achievements:countsInWithMaxPerMinute", {
        where: Nt,
        max: St
      })
    }

    function dt(tt, rt, Bt, Nt) {
      const gt = Nt.filter((tt => {
        var rt;
        return (null === (rt = (0, St.l)(tt)) || void 0 === rt ? void 0 : rt.scope) === Bt
      })).length;
      if (Bt === kt.db) return 1 === gt ? tt("achievements:toastBackfillAccountOne") : tt("achievements:toastBackfillAccountMany", {
        count: gt.toLocaleString(rt)
      });
      const Yt = Lt(tt, Bt);
      return 1 === gt ? tt("achievements:toastBackfillOne", {
        game: Yt
      }) : tt("achievements:toastBackfillMany", {
        count: gt.toLocaleString(rt),
        game: Yt
      })
    }

    function xt(tt, rt, Bt) {
      const kt = Bt.amount.toLocaleString(rt);
      return 1 === Bt.amount ? tt(`achievements:reward_${Bt.currency}_one`, {
        count: kt
      }) : tt(`achievements:reward_${Bt.currency}_many`, {
        count: kt
      })
    }

    function nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Nt.k)((0, gt.w)(tt))
    }

    function Ut(tt, rt, Bt) {
      return nt(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Mt(tt, rt, Bt) : null
    }

    function Mt(tt, rt, Bt) {
      return Bt > 0 ? tt("achievements:seasonPassXp", {
        xp: Bt.toLocaleString(rt)
      }) : null
    }

    function it(tt, rt, Bt, kt) {
      const St = null === Bt ? [] : [Bt];
      for (const Nt of kt) St.push(xt(tt, rt, Nt));
      return St
    }

    function Wt(tt, rt, Bt, kt) {
      return it(tt, rt, Ut(tt, rt, Bt), kt)
    }

    function ft(tt, rt, Bt, kt) {
      return it(tt, rt, Mt(tt, rt, Bt), kt)
    }

    function Kt(tt, rt, Bt, kt, St) {
      const Nt = Wt(tt, rt, Bt, kt);
      if (0 === Nt.length) return null;
      const gt = 1 === Nt.length ? Nt[0] : tt("achievements:claimAnd", {
        first: Nt.slice(0, -1).join(", "),
        last: Nt.at(-1)
      });
      return null === St ? gt : tt("achievements:toastClaimIn", {
        what: gt,
        game: Lt(tt, St)
      })
    }

    function Zt(tt, rt) {
      return tt(`achievements:difficulty_${rt}`)
    }

    function Xt(tt, rt) {
      return rt.hidden ? tt("achievements:secretTitle") : rt.definition.title
    }

    function Qt(tt, rt) {
      return tt("achievements:tier", {
        tier: `${rt.index}/${rt.count}`
      })
    }

    function wt(tt, rt) {
      return rt.hidden ? rt.definition.hint ? tt("achievements:secretHint", {
        hint: rt.definition.hint
      }) : "" : rt.definition.description
    }

    function ht(tt, rt) {
      return null !== rt.unlockedAt || rt.hidden || null === rt.progressLimit ? null : tt(`achievements:progressLimit_${rt.progressLimit}`)
    }

    function Ot(tt, rt, Bt) {
      const kt = tt(`achievements:rarity_${Bt.tier}`);
      if (Bt.percent > 0 && Bt.percent < .1) return tt("achievements:rarityUnderTenth", {
        tier: kt
      });
      const St = Bt.percent < 1 ? 1 : 0;
      return tt("achievements:rarityLine", {
        tier: kt,
        percent: (Math.floor(Bt.percent * 10 ** St) / 10 ** St).toLocaleString(rt, {
          maximumFractionDigits: St
        })
      })
    }

    function jt(tt, rt) {
      return new Date(1e3 * rt).toLocaleDateString(tt, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Pt(tt, rt) {
      return new Date(rt).toLocaleDateString(tt, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function ct(tt, rt, Bt) {
      return tt(`achievements:timeLeft_${Bt.unit}`, {
        count: Bt.count.toLocaleString(rt)
      })
    }

    function bt(tt, rt, Bt) {
      return tt("achievements:endsIn", {
        time: ct(tt, rt, Bt)
      })
    }

    function mt(tt, rt, Bt) {
      return tt("achievements:levelProgress", {
        value: Bt.xpIntoLevel.toLocaleString(rt),
        target: Bt.xpForNextLevel.toLocaleString(rt),
        next: (Bt.level + 1).toLocaleString(rt)
      })
    }
  },
  42091: (tt, rt, Bt) => {
    const kt = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Bt(1452).b)(kt)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);