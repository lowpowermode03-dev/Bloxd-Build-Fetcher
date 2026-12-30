export const id = 321;
export const ids = [321];
export const modules = {
  42847: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => yD,
      h: () => uD
    });
    var cD = aD(5182);

    function mD(DD) {
      return Number.isInteger(DD) && DD > 0 && DD <= cD.q
    }

    function kD(DD, ED, aD, kD) {
      const nD = (0, cD.mb)(ED);
      return void 0 === ED.reward || kD && mD(ED.reward) || nD.push(`reward must be an integer 1-${cD.q}, in a set with a reward`), (0, cD.hb)(DD) || nD.push(`id must match ${cD.h} and not be a prototype key`), ED.progress && (Object.hasOwn(aD, ED.progress.counter) || nD.push(`progress counter "${ED.progress.counter}" is not declared`), (0, cD.jb)(ED.progress.target, cD.E) || nD.push(`progress target must be an integer ${cD.E}-${cD.p}`)), void 0 === ED.xp || Number.isInteger(ED.xp) && ED.xp > 0 && ED.xp <= cD.u || nD.push(`xp must be an integer 1-${cD.u}`), void 0 === ED.category || cD.d.includes(ED.category) || nD.push(`category must be one of ${cD.d.join(", ")}`), void 0 !== ED.addedAt && Number.isNaN(Date.parse(ED.addedAt)) && nD.push("addedAt must be an ISO date"), vD(ED.retiresAt) || nD.push(TD), nD.map((ED => `${DD}: ${ED}`))
    }
    const TD = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function vD(DD) {
      return void 0 === DD || /(Z|[+-]\d\d:\d\d)$/.test(DD) && !Number.isNaN(Date.parse(DD))
    }

    function nD(DD, ED) {
      return void 0 === ED || void 0 !== DD.retiresAt && Date.parse(DD.retiresAt) <= Date.parse(ED) ? DD : {
        ...DD,
        retiresAt: ED
      }
    }
    const sD = function(DD) {
        var ED, aD, sD, ID, uD;
        const yD = null !== (ED = DD.counters) && void 0 !== ED ? ED : {},
          SD = function(DD) {
            const ED = [],
              aD = DD.scope === cD.db;
            (0, cD.hb)(DD.scope) || ED.push(`scope must match ${cD.h} and not be a prototype key`), aD !== (DD.games === cD.x) ? ED.push(`games is "${cD.x}" exactly for the ${cD.db} set`) : 0 === DD.games.length && ED.push("games must list at least one analytics id"), Number.isNaN(Date.parse(DD.launchedAt)) && ED.push("launchedAt must be an ISO date"), vD(DD.retiresAt) || ED.push(TD), void 0 === DD.killsPerVictim || Number.isInteger(DD.killsPerVictim) && DD.killsPerVictim > 0 || ED.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: mD = null
            } = DD;
            null === mD || Number.isInteger(mD) && mD > 0 || ED.push("seedVersion must be a positive integer");
            for (const kD in DD.counters) {
              (0, cD.hb)(kD) || ED.push(`counter ${kD} must match ${cD.h} and not be a prototype key`);
              const {
                kind: mD = "sum",
                mirrorsStat: TD,
                mirrorsMatch: vD,
                maxPerMinute: nD,
                burstMinutes: sD,
                counts: ID,
                skipsCreative: uD,
                showsMaxPerMinute: yD
              } = DD.counters[kD];
              uD && !aD && ED.push(`counter ${kD}: only the ${cD.db} set's counters skip creative (achievementsPlugin)`), "derived" !== mD || aD && cD.A.includes(kD) || ED.push(`counter ${kD}: only the ${cD.db} set has derived counters, named ${cD.A.join(", ")}`), void 0 === TD || !aD && "derived" !== mD && 0 !== TD.length || ED.push(`counter ${kD}: only a game set's stored counters mirror a stat`), void 0 === vD || !aD && "sum" === mD && "won" === vD === ("matchResults" === ID) || ED.push(`counter ${kD}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === nD ? aD && "sum" === mD : "sum" !== mD || !(Number.isInteger(nD) && nD > 0)) && ED.push(`counter ${kD}: the ${cD.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === sD || void 0 !== nD && Number.isInteger(sD) && sD >= 1 || ED.push(`counter ${kD}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), yD && void 0 === nD && ED.push(`counter ${kD}: only a counter with a maxPerMinute shows it`), void 0 !== ID && "sum" !== mD && ED.push(`counter ${kD}: only a "sum" counter counts events`)
            }
            return ED
          }(DD),
          CD = null !== (aD = DD.reward) && void 0 !== aD ? aD : null,
          FD = CD && function(DD, ED) {
            return !ED && cD.s.includes(DD.currency) && cD.e.every((ED => {
              var aD;
              return mD(null === (aD = DD.byDifficulty) || void 0 === aD ? void 0 : aD[ED])
            }))
          }(CD, DD.scope === cD.db) ? CD : null;
        null !== CD && null === FD && SD.push(`reward: only a game set pays one, in a known currency, an integer 1-${cD.q} for each difficulty`);
        const jD = vD(DD.retiresAt) ? DD.retiresAt : void 0,
          VD = {};
        for (const cD in DD.achievements) {
          const ED = kD(cD, DD.achievements[cD], yD, null !== CD);
          0 === ED.length && (VD[cD] = nD(DD.achievements[cD], jD)), SD.push(...ED)
        }
        if (SD.length > 0) {
          const ED = `Invalid achievement set "${DD.scope}":\n${SD.join("\n")}`;
          0, console.error(ED)
        }
        return {
          scope: DD.scope,
          games: DD.games,
          earnIn: null !== (sD = DD.earnIn) && void 0 !== sD ? sD : "publicLobbies",
          seedVersion: null !== (ID = DD.seedVersion) && void 0 !== ID ? ID : null,
          killsPerVictim: null !== (uD = DD.killsPerVictim) && void 0 !== uD ? uD : 3,
          reward: FD,
          launchedAt: DD.launchedAt,
          counters: yD,
          achievements: VD
        }
      }({
        scope: cD.db,
        games: cD.x,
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
      ID = [{
        set: sD
      }],
      uD = ID.map((DD => {
        let {
          set: ED
        } = DD;
        return ED.scope
      }));

    function yD(DD, ED) {
      var aD;
      let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const mD = null === (aD = ID.find((ED => ED.set.scope === DD))) || void 0 === aD ? void 0 : aD.set;
      return void 0 !== mD && Object.hasOwn("achievement" === cD ? mD.achievements : mD.counters, ED)
    }
  },
  42852: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => TD,
      h: () => nD,
      k: () => kD
    });
    var cD = aD(2145),
      mD = aD(5182);

    function kD(DD) {
      return null !== function(DD) {
        return (0, cD.g)(DD)
      }(DD)
    }

    function TD(DD, ED) {
      return kD(ED) ? (0, mD._)(DD) : 0
    }

    function vD(DD, ED, aD) {
      return null !== ED || TD(DD, aD) > 0
    }

    function nD(DD) {
      let ED = null;
      for (const {
          startsAtMs: aD,
          endsAtMs: mD
        }
        of cD.o)
        for (const cD of [aD, mD]) cD > DD && (null === ED || cD < ED) && (ED = cD);
      return ED
    }
  },
  42840: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      d: () => nD
    });
    var cD = aD(5173),
      mD = aD(5182),
      kD = aD(42847),
      TD = aD(42852);
    class vD {
      constructor(DD) {
        this.sets = DD, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const ED = DD.filter((DD => DD.games === mD.x));
        if (1 !== ED.length) throw new Error(`Expected one global achievement set, got ${ED.length}`);
        this.globalSet = ED[0];
        for (const aD of DD) this.add(aD);
        for (const aD of this.setsByGame.values()) aD.sort(((DD, ED) => DD.games.length - ED.games.length))
      }
      add(DD) {
        if (this.setByScope.has(DD.scope) || (0, cD.j)(DD.scope)) throw new Error(`Achievement set scope ${DD.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(DD.scope, DD), DD.games !== mD.x)
          for (const aD of DD.games) {
            var ED;
            const cD = null !== (ED = this.setsByGame.get(aD)) && void 0 !== ED ? ED : [];
            cD.push(DD), this.setsByGame.set(aD, cD)
          }
      }
      getAchievementSet(DD) {
        var ED;
        return null !== (ED = this.setByScope.get(DD)) && void 0 !== ED ? ED : null
      }
      getAchievementSetsForGame(DD) {
        var ED;
        return null !== (ED = this.setsByGame.get(DD)) && void 0 !== ED ? ED : []
      }
      getModeKey(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = this.getAchievementSetsForGame(DD)[0]) || void 0 === aD ? void 0 : aD.scope) && void 0 !== ED ? ED : DD
      }
      getDefinition(DD) {
        const ED = (0, cD.k)(DD),
          aD = ED && this.getAchievementSet(ED.scope);
        return aD && Object.hasOwn(aD.achievements, ED.name) ? aD.achievements[ED.name] : null
      }
      getReward(DD) {
        const ED = (0, cD.k)(DD),
          aD = ED && this.getAchievementSet(ED.scope);
        return aD ? (0, mD.S)(aD, ED.name) : null
      }
      givesClaimAt(DD, ED) {
        const aD = this.getDefinition(DD);
        return null !== aD && (0, TD.e)(aD, this.getReward(DD), ED)
      }
      isClaimableIn(DD, ED) {
        var aD;
        if (null === this.getReward(DD)) return !0;
        const mD = null === (aD = (0, cD.k)(DD)) || void 0 === aD ? void 0 : aD.scope;
        return void 0 !== mD && ED.includes(mD)
      }
      getKnownKeys(DD) {
        return DD.filter((DD => null !== this.getDefinition(DD)))
      }
    }
    const nD = new vD(kD.c.map((DD => {
      let {
        set: ED
      } = DD;
      return ED
    })).sort(((DD, ED) => Number(ED.games === mD.x) - Number(DD.games === mD.x) || (DD.scope < ED.scope ? -1 : DD.scope > ED.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);