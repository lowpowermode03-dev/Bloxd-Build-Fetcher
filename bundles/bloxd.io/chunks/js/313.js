export const id = 313;
export const ids = [313];
export const modules = {
  42034: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(42039),
      li = Ui(4724),
      Gi = Ui(42036),
      Ii = Ui(1845),
      vi = Ui(1366);
    const Si = new Map;
    const Pi = 128;
    let Di = 0;

    function Zi(ii) {
      let {
        src: ui,
        silhouette: Ui
      } = ii;
      const [Ri] = (0, ei.useState)((() => Di++)), [Wi, mi] = (0, ei.useState)(!1);
      if (Wi) return null;
      const li = `AchievementArtOutline${Ri}${Ui?"Silhouette":""}`;
      return (0, vi.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, vi.jsxs)("filter", {
          id: li,
          colorInterpolationFilters: "sRGB",
          children: [(0, vi.jsx)("feComponentTransfer", {
            in: Ui ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, vi.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, vi.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ui ? (0, vi.jsxs)(vi.Fragment, {
            children: [(0, vi.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, vi.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, vi.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, vi.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, vi.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, li), (0, vi.jsx)("image", {
          href: ui,
          width: Pi,
          height: Pi,
          filter: `url(#${li})`,
          onError: () => {
            mi(!0)
          }
        })]
      })
    }
    const Xi = (0, ei.memo)((function(ii) {
      let {
        scope: ui,
        id: Ui,
        locked: Ri,
        hidden: Pi = !1,
        lockBadge: Di = !0,
        className: Xi
      } = ii;
      const Qi = function(ii) {
          var ui;
          const [Ui, Ri] = (0, ei.useState)(null);
          return (0, ei.useEffect)((() => {
            if (null === ii || Si.has(ii) || !(0, Gi.d)(ii)) return;
            let ui = !0;
            return (0, Gi.e)(ii).then((Ui => {
              null !== Ui && (Si.set(ii, Ui), ui && Ri({
                scope: ii,
                art: Ui
              }))
            })), () => {
              ui = !1
            }
          }), [ii]), null === ii ? null : (null === Ui || void 0 === Ui ? void 0 : Ui.scope) === ii ? Ui.art : null !== (ui = Si.get(ii)) && void 0 !== ui ? ui : null
        }(Pi ? null : ui),
        zi = Qi && Object.hasOwn(Qi, Ui) ? Qi[Ui] : null,
        Yi = Pi ? null : function(ii, ui) {
          var Ui, ei;
          return null !== (Ui = null === (ei = mi.g.getDefinition((0, li.c)(ii, ui))) || void 0 === ei ? void 0 : ei.category) && void 0 !== Ui ? Ui : null
        }(ui, Ui);
      return (0, vi.jsxs)("span", {
        className: Wi()("AchievementIcon", Yi && `AchievementTile-${Yi}`, Xi, {
          AchievementIconLocked: Ri
        }),
        "aria-hidden": "true",
        children: [(0, vi.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Pi && (0, vi.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zi && (0, vi.jsx)(Zi, {
            src: zi,
            silhouette: Ri
          }, zi)]
        }), Ri && Di && (0, vi.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, vi.jsx)(Ii.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42036: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi
    });
    var ei = Ui(4729);
    const Ri = new Map([
      [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
    ]);

    function Wi(ii) {
      return Ri.has(ii)
    }
    async function mi(ii) {
      const ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri).get(ii);
      return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
    }
  },
  42056: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => li,
      F: () => Oi,
      G: () => ki,
      I: () => si,
      L: () => vi,
      O: () => Qi,
      P: () => Yi,
      S: () => Di,
      V: () => zi,
      Z: () => ni,
      _: () => Pi,
      e: () => gi,
      g: () => ri,
      j: () => Ii,
      n: () => ti,
      o: () => di,
      s: () => ji,
      v: () => Ti,
      z: () => qi
    });
    var ei = Ui(4729),
      Ri = Ui(4724),
      Wi = Ui(42049),
      mi = Ui(5450);

    function li(ii, ui) {
      return ii(`achievements:set_${ui}`)
    }
    const Gi = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Ii(ii, ui, Ui) {
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Wi = ii(Gi[ui], {
        game: li(ii, Ui),
        minutes: ei.n
      });
      return null === Ri ? Wi : ii("achievements:countsInWithMaxPerMinute", {
        where: Wi,
        max: Ri
      })
    }

    function vi(ii, ui, Ui, Wi) {
      const mi = Wi.filter((ii => {
        var ui;
        return (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Ui
      })).length;
      if (Ui === ei.mb) return 1 === mi ? ii("achievements:toastBackfillAccountOne") : ii("achievements:toastBackfillAccountMany", {
        count: mi.toLocaleString(ui)
      });
      const Gi = li(ii, Ui);
      return 1 === mi ? ii("achievements:toastBackfillOne", {
        game: Gi
      }) : ii("achievements:toastBackfillMany", {
        count: mi.toLocaleString(ui),
        game: Gi
      })
    }

    function Si(ii, ui, Ui) {
      const ei = Ui.amount.toLocaleString(ui);
      return 1 === Ui.amount ? ii(`achievements:reward_${Ui.currency}_one`, {
        count: ei
      }) : ii(`achievements:reward_${Ui.currency}_many`, {
        count: ei
      })
    }

    function Pi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Wi.j)((0, mi.z)(ii))
    }

    function Di(ii, ui, Ui) {
      return Pi(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Zi(ii, ui, Ui) : null
    }

    function Zi(ii, ui, Ui) {
      return Ui > 0 ? ii("achievements:seasonPassXp", {
        xp: Ui.toLocaleString(ui)
      }) : null
    }

    function Xi(ii, ui, Ui, ei) {
      const Ri = null === Ui ? [] : [Ui];
      for (const Wi of ei) Ri.push(Si(ii, ui, Wi));
      return Ri
    }

    function Qi(ii, ui, Ui, ei) {
      return Xi(ii, ui, Di(ii, ui, Ui), ei)
    }

    function zi(ii, ui, Ui, ei) {
      return Xi(ii, ui, Zi(ii, ui, Ui), ei)
    }

    function Yi(ii, ui, Ui, ei, Ri) {
      const Wi = Qi(ii, ui, Ui, ei);
      if (0 === Wi.length) return null;
      const mi = 1 === Wi.length ? Wi[0] : ii("achievements:claimAnd", {
        first: Wi.slice(0, -1).join(", "),
        last: Wi.at(-1)
      });
      return null === Ri ? mi : ii("achievements:toastClaimIn", {
        what: mi,
        game: li(ii, Ri)
      })
    }

    function di(ii, ui) {
      return ii(`achievements:difficulty_${ui}`)
    }

    function si(ii, ui) {
      return ui.hidden ? ii("achievements:secretTitle") : ui.definition.title
    }

    function Oi(ii, ui) {
      return ii("achievements:tier", {
        tier: `${ui.index}/${ui.count}`
      })
    }

    function ti(ii, ui) {
      return ui.hidden ? ui.definition.hint ? ii("achievements:secretHint", {
        hint: ui.definition.hint
      }) : "" : ui.definition.description
    }

    function Ti(ii, ui) {
      return null !== ui.unlockedAt || ui.hidden || null === ui.progressLimit ? null : ii(`achievements:progressLimit_${ui.progressLimit}`)
    }

    function qi(ii, ui, Ui) {
      const ei = ii(`achievements:rarity_${Ui.tier}`);
      if (Ui.percent > 0 && Ui.percent < .1) return ii("achievements:rarityUnderTenth", {
        tier: ei
      });
      const Ri = Ui.percent < 1 ? 1 : 0;
      return ii("achievements:rarityLine", {
        tier: ei,
        percent: (Math.floor(Ui.percent * 10 ** Ri) / 10 ** Ri).toLocaleString(ui, {
          maximumFractionDigits: Ri
        })
      })
    }

    function gi(ii, ui) {
      return new Date(1e3 * ui).toLocaleDateString(ii, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ri(ii, ui) {
      return new Date(ui).toLocaleDateString(ii, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function ki(ii, ui, Ui) {
      return ii(`achievements:timeLeft_${Ui.unit}`, {
        count: Ui.count.toLocaleString(ui)
      })
    }

    function ji(ii, ui, Ui) {
      return ii("achievements:endsIn", {
        time: ki(ii, ui, Ui)
      })
    }

    function ni(ii, ui, Ui) {
      return ii("achievements:levelProgress", {
        value: Ui.xpIntoLevel.toLocaleString(ui),
        target: Ui.xpForNextLevel.toLocaleString(ui),
        next: (Ui.level + 1).toLocaleString(ui)
      })
    }
  },
  42023: (ii, ui, Ui) => {
    const ei = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Ui(1470).e)(ei)
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);