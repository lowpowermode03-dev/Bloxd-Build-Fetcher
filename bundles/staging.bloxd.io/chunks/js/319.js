export const id = 319;
export const ids = [319];
export const modules = {
  42525: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      f: () => vK,
      i: () => UK
    });
    var pK = iK(5213);

    function aK(KK) {
      return Number.isInteger(KK) && KK > 0 && KK <= pK.l
    }

    function AK(KK, wK, iK, AK) {
      const rK = (0, pK.eb)(wK);
      return void 0 === wK.reward || AK && aK(wK.reward) || rK.push(`reward must be an integer 1-${pK.l}, in a set with a reward`), (0, pK.bb)(KK) || rK.push(`id must match ${pK.f} and not be a prototype key`), wK.progress && (Object.hasOwn(iK, wK.progress.counter) || rK.push(`progress counter "${wK.progress.counter}" is not declared`), (0, pK.cb)(wK.progress.target, pK.x) || rK.push(`progress target must be an integer ${pK.x}-${pK.k}`)), void 0 === wK.xp || Number.isInteger(wK.xp) && wK.xp > 0 && wK.xp <= pK.q || rK.push(`xp must be an integer 1-${pK.q}`), void 0 === wK.category || pK.b.includes(wK.category) || rK.push(`category must be one of ${pK.b.join(", ")}`), void 0 !== wK.addedAt && Number.isNaN(Date.parse(wK.addedAt)) && rK.push("addedAt must be an ISO date"), VK(wK.retiresAt) || rK.push(XK), rK.map((wK => `${KK}: ${wK}`))
    }
    const XK = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function VK(KK) {
      return void 0 === KK || /(Z|[+-]\d\d:\d\d)$/.test(KK) && !Number.isNaN(Date.parse(KK))
    }

    function rK(KK, wK) {
      return void 0 === wK || void 0 !== KK.retiresAt && Date.parse(KK.retiresAt) <= Date.parse(wK) ? KK : {
        ...KK,
        retiresAt: wK
      }
    }
    const QK = function(KK) {
        var wK, iK, QK, WK, UK;
        const vK = null !== (wK = KK.counters) && void 0 !== wK ? wK : {},
          sK = function(KK) {
            const wK = [],
              iK = KK.scope === pK.V;
            (0, pK.bb)(KK.scope) || wK.push(`scope must match ${pK.f} and not be a prototype key`), iK !== (KK.games === pK.s) ? wK.push(`games is "${pK.s}" exactly for the ${pK.V} set`) : 0 === KK.games.length && wK.push("games must list at least one analytics id"), Number.isNaN(Date.parse(KK.launchedAt)) && wK.push("launchedAt must be an ISO date"), VK(KK.retiresAt) || wK.push(XK), void 0 === KK.killsPerVictim || Number.isInteger(KK.killsPerVictim) && KK.killsPerVictim > 0 || wK.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: aK = null
            } = KK;
            null === aK || Number.isInteger(aK) && aK > 0 || wK.push("seedVersion must be a positive integer");
            for (const AK in KK.counters) {
              (0, pK.bb)(AK) || wK.push(`counter ${AK} must match ${pK.f} and not be a prototype key`);
              const {
                kind: aK = "sum",
                mirrorsStat: XK,
                mirrorsMatch: VK,
                maxPerMinute: rK,
                burstMinutes: QK,
                counts: WK,
                skipsCreative: UK,
                showsMaxPerMinute: vK
              } = KK.counters[AK];
              UK && !iK && wK.push(`counter ${AK}: only the ${pK.V} set's counters skip creative (achievementsPlugin)`), "derived" !== aK || iK && pK.w.includes(AK) || wK.push(`counter ${AK}: only the ${pK.V} set has derived counters, named ${pK.w.join(", ")}`), void 0 === XK || !iK && "derived" !== aK && 0 !== XK.length || wK.push(`counter ${AK}: only a game set's stored counters mirror a stat`), void 0 === VK || !iK && "sum" === aK && "won" === VK === ("matchResults" === WK) || wK.push(`counter ${AK}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === rK ? iK && "sum" === aK : "sum" !== aK || !(Number.isInteger(rK) && rK > 0)) && wK.push(`counter ${AK}: the ${pK.V} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === QK || void 0 !== rK && Number.isInteger(QK) && QK >= 1 || wK.push(`counter ${AK}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), vK && void 0 === rK && wK.push(`counter ${AK}: only a counter with a maxPerMinute shows it`), void 0 !== WK && "sum" !== aK && wK.push(`counter ${AK}: only a "sum" counter counts events`)
            }
            return wK
          }(KK),
          jK = null !== (iK = KK.reward) && void 0 !== iK ? iK : null,
          tK = jK && function(KK, wK) {
            return !wK && pK.n.includes(KK.currency) && pK.e.every((wK => {
              var iK;
              return aK(null === (iK = KK.byDifficulty) || void 0 === iK ? void 0 : iK[wK])
            }))
          }(jK, KK.scope === pK.V) ? jK : null;
        null !== jK && null === tK && sK.push(`reward: only a game set pays one, in a known currency, an integer 1-${pK.l} for each difficulty`);
        const RK = VK(KK.retiresAt) ? KK.retiresAt : void 0,
          cK = {};
        for (const pK in KK.achievements) {
          const wK = AK(pK, KK.achievements[pK], vK, null !== jK);
          0 === wK.length && (cK[pK] = rK(KK.achievements[pK], RK)), sK.push(...wK)
        }
        if (sK.length > 0) {
          const wK = `Invalid achievement set "${KK.scope}":\n${sK.join("\n")}`;
          0, console.error(wK)
        }
        return {
          scope: KK.scope,
          games: KK.games,
          earnIn: null !== (QK = KK.earnIn) && void 0 !== QK ? QK : "publicLobbies",
          seedVersion: null !== (WK = KK.seedVersion) && void 0 !== WK ? WK : null,
          killsPerVictim: null !== (UK = KK.killsPerVictim) && void 0 !== UK ? UK : 3,
          reward: tK,
          launchedAt: KK.launchedAt,
          counters: vK,
          achievements: cK
        }
      }({
        scope: pK.V,
        games: pK.s,
        launchedAt: "2026-11-12",
        seedVersion: 3,
        counters: {
          games_played: {
            maxPerMinute: 5,
            publicOnly: !0
          },
          wins: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          losses: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          play_minutes: {
            maxPerMinute: 5
          },
          blocks_placed: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          blocks_broken: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          player_kills: {
            maxPerMinute: 30,
            counts: "playerKills",
            publicOnly: !0
          },
          mob_kills: {
            maxPerMinute: 120,
            publicOnly: !0
          },
          items_crafted: {
            maxPerMinute: 100,
            burstMinutes: 1440,
            publicOnly: !0,
            showsMaxPerMinute: !0
          },
          fish_caught: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          chests_opened: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          emotes_played: {
            maxPerMinute: 6,
            publicOnly: !0
          },
          jumps: {
            maxPerMinute: 400,
            publicOnly: !0
          },
          modes_played: {
            kind: "derived",
            publicOnly: !0
          }
        },
        achievements: {
          welcome: {
            title: "Welcome to Bloxd",
            description: "Join your first game",
            category: "general"
          },
          games_10: {
            title: "Regular",
            description: "Play 10 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 10
            }
          },
          games_25: {
            title: "Back for More",
            description: "Play 25 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 25
            },
            addedAt: "2026-12-04"
          },
          games_100: {
            title: "Seasoned Player",
            description: "Play 100 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 100
            },
            difficulty: "medium"
          },
          games_1000: {
            title: "Bloxd Veteran",
            description: "Play 1,000 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 1e3
            },
            difficulty: "hard"
          },
          play_hour: {
            title: "Settling In",
            description: "Play for an hour in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 60
            }
          },
          play_3_hours: {
            title: "Getting Comfy",
            description: "Play for 3 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 180
            },
            addedAt: "2026-12-04"
          },
          play_10_hours: {
            title: "Time Flies",
            description: "Play for 10 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 600
            },
            difficulty: "hard"
          },
          first_win: {
            title: "Winner Winner",
            description: "Win a game",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 1
            }
          },
          wins_25: {
            title: "On a Roll",
            description: "Win 25 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 25
            },
            difficulty: "medium"
          },
          wins_250: {
            title: "Champion",
            description: "Win 250 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 250
            },
            difficulty: "hard"
          },
          try_again: {
            title: "Try, Try Again",
            description: "Play on through 10 lost matches. Every loss is practice!",
            category: "general",
            progress: {
              counter: "losses",
              target: 10
            },
            secret: !0,
            hint: "Keep going, even when it doesn't go your way",
            addedAt: "2026-11-12"
          },
          losses_100: {
            title: "Never Give Up",
            description: "Play on through 100 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Get back up, again and again",
            addedAt: "2026-12-04"
          },
          losses_1000: {
            title: "Unbreakable",
            description: "Play on through 1,000 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Nothing keeps you down for long",
            addedAt: "2026-12-04"
          },
          blocks_placed_100: {
            title: "Builder",
            description: "Place 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 100
            }
          },
          blocks_placed_10000: {
            title: "Master Builder",
            description: "Place 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e4
            },
            difficulty: "medium"
          },
          blocks_placed_100000: {
            title: "Grand Architect",
            description: "Place 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          blocks_broken_100: {
            title: "Breaking Ground",
            description: "Break 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 100
            }
          },
          blocks_broken_10000: {
            title: "Demolition Expert",
            description: "Break 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e4
            },
            difficulty: "medium"
          },
          blocks_broken_100000: {
            title: "Wrecking Ball",
            description: "Break 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          items_crafted_50: {
            title: "Crafty",
            description: "Craft 50 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          items_crafted_1000: {
            title: "Artisan",
            description: "Craft 1,000 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          items_crafted_10000: {
            title: "Crafting Legend",
            description: "Craft 10,000 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          first_player_kill: {
            title: "Worthy Opponent",
            description: "Defeat another player",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 1
            }
          },
          player_kills_50: {
            title: "Contender",
            description: "Defeat 50 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 50
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          player_kills_500: {
            title: "Battle Hardened",
            description: "Defeat 500 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 500
            },
            difficulty: "hard"
          },
          mob_kills_10: {
            title: "Mob Swatter",
            description: "Defeat 10 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 10
            },
            addedAt: "2026-12-04"
          },
          mob_kills_100: {
            title: "Monster Hunter",
            description: "Defeat 100 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 100
            },
            difficulty: "medium"
          },
          mob_kills_1000: {
            title: "Monster Slayer",
            description: "Defeat 1,000 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          fish_10: {
            title: "Gone Fishing",
            description: "Catch 10 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 10
            }
          },
          fish_100: {
            title: "Catch of the Day",
            description: "Catch 100 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 100
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          fish_1000: {
            title: "Master Angler",
            description: "Catch 1,000 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          chests_10: {
            title: "Sneak Peek",
            description: "Open 10 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 10
            },
            secret: !0,
            hint: "Some boxes are worth a look",
            addedAt: "2026-12-04"
          },
          chests_100: {
            title: "Treasure Seeker",
            description: "Open 100 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "What could be inside all those boxes?"
          },
          chests_1000: {
            title: "Treasure Hoarder",
            description: "Open 1,000 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Leave no lid unlifted",
            addedAt: "2026-12-04"
          },
          jumps_1000: {
            title: "Bouncy",
            description: "Jump 1,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 1e3
            }
          },
          jumps_25000: {
            title: "Spring Loaded",
            description: "Jump 25,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          jumps_250000: {
            title: "Defying Gravity",
            description: "Jump 250,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          first_emote: {
            title: "Express Yourself",
            description: "Play an emote",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 1
            },
            secret: !0,
            hint: "Show everyone how you feel"
          },
          emotes_100: {
            title: "Showstopper",
            description: "Play 100 emotes",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Keep the show going",
            addedAt: "2026-12-04"
          },
          modes_2: {
            title: "Day Tripper",
            description: "Play 2 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 2
            },
            addedAt: "2026-12-04"
          },
          explorer: {
            title: "Explorer",
            description: "Play 5 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 5
            },
            difficulty: "medium"
          },
          globetrotter: {
            title: "Globetrotter",
            description: "Play 15 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 15
            },
            difficulty: "hard"
          },
          logged_in: {
            title: "Making It Official",
            description: "Log in to your Bloxd account",
            category: "general",
            addedAt: "2026-11-17"
          },
          mobile_app: {
            title: "On the Go",
            description: "Play on the Bloxd mobile app",
            category: "general",
            addedAt: "2026-11-17"
          },
          own_world: {
            title: "Worldbuilder",
            description: "Create a world of your own",
            category: "building",
            addedAt: "2026-11-17"
          },
          create_party: {
            title: "Party Starter",
            description: "Create a party",
            category: "social",
            addedAt: "2026-11-17"
          },
          party_game: {
            title: "Better Together",
            description: "Join a game with a member of your party",
            category: "social",
            addedAt: "2026-11-17"
          },
          met_developer: {
            title: "Meet the Makers",
            description: "Play in the same game as a Bloxd developer",
            category: "social",
            secret: !0,
            hint: "Keep an eye out for someone with a wrench",
            addedAt: "2026-11-17"
          },
          defeat_founder: {
            title: "Kingslayer",
            description: "Defeat Arthur, the founder of Bloxd",
            category: "combat",
            difficulty: "medium",
            secret: !0,
            hint: "Even the one who built Bloxd can be beaten",
            addedAt: "2026-11-17",
            retired: !0,
            retiresAt: "2026-12-04T12:00:00Z"
          },
          defeat_slushie: {
            title: "Brain Freeze",
            description: "Defeat slushiegoose, a Bloxd developer",
            category: "combat",
            difficulty: "medium",
            addedAt: "2026-12-04",
            retiresAt: "2026-12-11T17:00:00Z",
            hidesCountdown: !0
          },
          add_friend: {
            title: "Friendly Face",
            description: "Become friends with another player",
            category: "social",
            addedAt: "2026-11-17"
          },
          publish_game: {
            title: "Game Maker",
            description: "Publish a custom game",
            category: "building",
            difficulty: "medium",
            addedAt: "2026-11-17"
          },
          youtube_visit: {
            title: "Tuned In",
            description: "Open our YouTube link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          },
          discord_visit: {
            title: "Come Say Hi",
            description: "Open our Discord link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          }
        }
      }),
      WK = [{
        set: QK
      }],
      UK = WK.map((KK => {
        let {
          set: wK
        } = KK;
        return wK.scope
      }));

    function vK(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const aK = null === (iK = WK.find((wK => wK.set.scope === KK))) || void 0 === iK ? void 0 : iK.set;
      return void 0 !== aK && Object.hasOwn("achievement" === pK ? aK.achievements : aK.counters, wK)
    }
  },
  42531: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => XK,
      j: () => rK,
      k: () => AK
    });
    var pK = iK(2095),
      aK = iK(5213);

    function AK(KK) {
      return null !== function(KK) {
        return (0, pK.g)(KK)
      }(KK)
    }

    function XK(KK, wK) {
      return AK(wK) ? (0, aK.Q)(KK) : 0
    }

    function VK(KK, wK, iK) {
      return null !== wK || XK(KK, iK) > 0
    }

    function rK(KK) {
      let wK = null;
      for (const {
          startsAtMs: iK,
          endsAtMs: aK
        }
        of pK.n)
        for (const pK of [iK, aK]) pK > KK && (null === wK || pK < wK) && (wK = pK);
      return wK
    }
  },
  42516: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => rK
    });
    var pK = iK(5207),
      aK = iK(5213),
      AK = iK(42525),
      XK = iK(42531);
    class VK {
      constructor(KK) {
        this.sets = KK, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const wK = KK.filter((KK => KK.games === aK.s));
        if (1 !== wK.length) throw new Error(`Expected one global achievement set, got ${wK.length}`);
        this.globalSet = wK[0];
        for (const iK of KK) this.add(iK);
        for (const iK of this.setsByGame.values()) iK.sort(((KK, wK) => KK.games.length - wK.games.length))
      }
      add(KK) {
        if (this.setByScope.has(KK.scope) || (0, pK.i)(KK.scope)) throw new Error(`Achievement set scope ${KK.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(KK.scope, KK), KK.games !== aK.s)
          for (const iK of KK.games) {
            var wK;
            const pK = null !== (wK = this.setsByGame.get(iK)) && void 0 !== wK ? wK : [];
            pK.push(KK), this.setsByGame.set(iK, pK)
          }
      }
      getAchievementSet(KK) {
        var wK;
        return null !== (wK = this.setByScope.get(KK)) && void 0 !== wK ? wK : null
      }
      getAchievementSetsForGame(KK) {
        var wK;
        return null !== (wK = this.setsByGame.get(KK)) && void 0 !== wK ? wK : []
      }
      getModeKey(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = this.getAchievementSetsForGame(KK)[0]) || void 0 === iK ? void 0 : iK.scope) && void 0 !== wK ? wK : KK
      }
      getDefinition(KK) {
        const wK = (0, pK.j)(KK),
          iK = wK && this.getAchievementSet(wK.scope);
        return iK && Object.hasOwn(iK.achievements, wK.name) ? iK.achievements[wK.name] : null
      }
      getReward(KK) {
        const wK = (0, pK.j)(KK),
          iK = wK && this.getAchievementSet(wK.scope);
        return iK ? (0, aK.N)(iK, wK.name) : null
      }
      givesClaimAt(KK, wK) {
        const iK = this.getDefinition(KK);
        return null !== iK && (0, XK.e)(iK, this.getReward(KK), wK)
      }
      isClaimableIn(KK, wK) {
        var iK;
        if (null === this.getReward(KK)) return !0;
        const aK = null === (iK = (0, pK.j)(KK)) || void 0 === iK ? void 0 : iK.scope;
        return void 0 !== aK && wK.includes(aK)
      }
      getKnownKeys(KK) {
        return KK.filter((KK => null !== this.getDefinition(KK)))
      }
    }
    const rK = new VK(AK.c.map((KK => {
      let {
        set: wK
      } = KK;
      return wK
    })).sort(((KK, wK) => Number(wK.games === aK.s) - Number(KK.games === aK.s) || (KK.scope < wK.scope ? -1 : KK.scope > wK.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);