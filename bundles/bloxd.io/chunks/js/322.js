export const id = 322;
export const ids = [322];
export const modules = {
  43074: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      d: () => MU,
      g: () => nU
    });
    var EU = aU(5324);

    function cU(UU) {
      return Number.isInteger(UU) && UU > 0 && UU <= EU.t
    }

    function XU(UU, pU) {
      return !pU && EU.v.includes(UU.currency) && EU.f.every((pU => {
        var aU;
        return cU(null === (aU = UU.byDifficulty) || void 0 === aU ? void 0 : aU[pU])
      }))
    }

    function dU(UU, pU, aU, XU) {
      const dU = (0, EU.mb)(pU);
      return void 0 === pU.reward || XU && cU(pU.reward) || dU.push(`reward must be an integer 1-${EU.t}, in a set with a reward`), (0, EU.jb)(UU) || dU.push(`id must match ${EU.i} and not be a prototype key`), pU.progress && (Object.hasOwn(aU, pU.progress.counter) || dU.push(`progress counter "${pU.progress.counter}" is not declared`), (0, EU.kb)(pU.progress.target, EU.F) || dU.push(`progress target must be an integer ${EU.F}-${EU.p}`)), void 0 === pU.xp || Number.isInteger(pU.xp) && pU.xp > 0 && pU.xp <= EU.z || dU.push(`xp must be an integer 1-${EU.z}`), void 0 === pU.category || EU.d.includes(pU.category) || dU.push(`category must be one of ${EU.d.join(", ")}`), void 0 !== pU.addedAt && Number.isNaN(Date.parse(pU.addedAt)) && dU.push("addedAt must be an ISO date"), sU(pU.retiresAt) || dU.push(HU), dU.map((pU => `${UU}: ${pU}`))
    }
    const HU = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function sU(UU) {
      return void 0 === UU || /(Z|[+-]\d\d:\d\d)$/.test(UU) && !Number.isNaN(Date.parse(UU))
    }

    function hU(UU, pU) {
      return void 0 === pU || void 0 !== UU.retiresAt && Date.parse(UU.retiresAt) <= Date.parse(pU) ? UU : {
        ...UU,
        retiresAt: pU
      }
    }

    function DU(UU) {
      const pU = [],
        aU = UU.scope === EU.fb;
      (0, EU.jb)(UU.scope) || pU.push(`scope must match ${EU.i} and not be a prototype key`), aU !== (UU.games === EU.A) ? pU.push(`games is "${EU.A}" exactly for the ${EU.fb} set`) : 0 === UU.games.length && pU.push("games must list at least one analytics id"), Number.isNaN(Date.parse(UU.launchedAt)) && pU.push("launchedAt must be an ISO date"), sU(UU.retiresAt) || pU.push(HU), void 0 === UU.killsPerVictim || Number.isInteger(UU.killsPerVictim) && UU.killsPerVictim > 0 || pU.push("killsPerVictim must be a positive integer");
      const {
        seedVersion: cU = null
      } = UU;
      null === cU || Number.isInteger(cU) && cU > 0 || pU.push("seedVersion must be a positive integer");
      for (const XU in UU.counters) {
        (0, EU.jb)(XU) || pU.push(`counter ${XU} must match ${EU.i} and not be a prototype key`);
        const {
          kind: cU = "sum",
          mirrorsStat: dU,
          mirrorsMatch: HU,
          maxPerMinute: sU,
          burstMinutes: hU,
          counts: DU,
          skipsCreative: vU,
          showsMaxPerMinute: AU
        } = UU.counters[XU];
        vU && !aU && pU.push(`counter ${XU}: only the ${EU.fb} set's counters skip creative (achievementsPlugin)`), "derived" !== cU || aU && EU.D.includes(XU) || pU.push(`counter ${XU}: only the ${EU.fb} set has derived counters, named ${EU.D.join(", ")}`), void 0 === dU || !aU && "derived" !== cU && 0 !== dU.length || pU.push(`counter ${XU}: only a game set's stored counters mirror a stat`), void 0 === HU || !aU && "sum" === cU && "won" === HU === ("matchResults" === DU) || pU.push(`counter ${XU}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === sU ? aU && "sum" === cU : "sum" !== cU || !(Number.isInteger(sU) && sU > 0)) && pU.push(`counter ${XU}: the ${EU.fb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === hU || void 0 !== sU && Number.isInteger(hU) && hU >= 1 || pU.push(`counter ${XU}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), AU && void 0 === sU && pU.push(`counter ${XU}: only a counter with a maxPerMinute shows it`), void 0 !== DU && "sum" !== cU && pU.push(`counter ${XU}: only a "sum" counter counts events`)
      }
      return pU
    }
    const vU = function(UU) {
        var pU, aU, cU, HU, vU;
        const AU = null !== (pU = UU.counters) && void 0 !== pU ? pU : {},
          nU = DU(UU),
          MU = null !== (aU = UU.reward) && void 0 !== aU ? aU : null,
          KU = MU && XU(MU, UU.scope === EU.fb) ? MU : null;
        null !== MU && null === KU && nU.push(`reward: only a game set pays one, in a known currency, an integer 1-${EU.t} for each difficulty`);
        const VU = sU(UU.retiresAt) ? UU.retiresAt : void 0,
          bU = {};
        for (const EU in UU.achievements) {
          const pU = dU(EU, UU.achievements[EU], AU, null !== MU);
          0 === pU.length && (bU[EU] = hU(UU.achievements[EU], VU)), nU.push(...pU)
        }
        if (nU.length > 0) {
          const pU = `Invalid achievement set "${UU.scope}":\n${nU.join("\n")}`;
          0, console.error(pU)
        }
        return {
          scope: UU.scope,
          games: UU.games,
          earnIn: null !== (cU = UU.earnIn) && void 0 !== cU ? cU : "publicLobbies",
          seedVersion: null !== (HU = UU.seedVersion) && void 0 !== HU ? HU : null,
          killsPerVictim: null !== (vU = UU.killsPerVictim) && void 0 !== vU ? vU : 3,
          reward: KU,
          launchedAt: UU.launchedAt,
          counters: AU,
          achievements: bU
        }
      }({
        scope: EU.fb,
        games: EU.A,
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
      AU = [{
        set: vU
      }],
      nU = AU.map((UU => {
        let {
          set: pU
        } = UU;
        return pU.scope
      }));

    function MU(UU, pU) {
      var aU;
      let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const cU = null === (aU = AU.find((pU => pU.set.scope === UU))) || void 0 === aU ? void 0 : aU.set;
      return void 0 !== cU && Object.hasOwn("achievement" === EU ? cU.achievements : cU.counters, pU)
    }
  },
  43083: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      f: () => HU,
      i: () => hU,
      k: () => dU
    });
    var EU = aU(2141),
      cU = aU(5324);

    function XU(UU) {
      return (0, EU.g)(UU)
    }

    function dU(UU) {
      return null !== XU(UU)
    }

    function HU(UU, pU) {
      return dU(pU) ? (0, cU.bb)(UU) : 0
    }

    function sU(UU, pU, aU) {
      return null !== pU || HU(UU, aU) > 0
    }

    function hU(UU) {
      let pU = null;
      for (const {
          startsAtMs: aU,
          endsAtMs: cU
        }
        of EU.l)
        for (const EU of [aU, cU]) EU > UU && (null === pU || EU < pU) && (pU = EU);
      return pU
    }
  },
  43069: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => sU
    });
    var EU = aU(5320),
      cU = aU(5324),
      XU = aU(43074),
      dU = aU(43083);
    class HU {
      constructor(UU) {
        this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const pU = UU.filter((UU => UU.games === cU.A));
        if (1 !== pU.length) throw new Error(`Expected one global achievement set, got ${pU.length}`);
        this.globalSet = pU[0];
        for (const aU of UU) this.add(aU);
        for (const aU of this.setsByGame.values()) aU.sort(((UU, pU) => UU.games.length - pU.games.length))
      }
      add(UU) {
        if (this.setByScope.has(UU.scope) || (0, EU.k)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(UU.scope, UU), UU.games !== cU.A)
          for (const aU of UU.games) {
            var pU;
            const EU = null !== (pU = this.setsByGame.get(aU)) && void 0 !== pU ? pU : [];
            EU.push(UU), this.setsByGame.set(aU, EU)
          }
      }
      getAchievementSet(UU) {
        var pU;
        return null !== (pU = this.setByScope.get(UU)) && void 0 !== pU ? pU : null
      }
      getAchievementSetsForGame(UU) {
        var pU;
        return null !== (pU = this.setsByGame.get(UU)) && void 0 !== pU ? pU : []
      }
      getModeKey(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = this.getAchievementSetsForGame(UU)[0]) || void 0 === aU ? void 0 : aU.scope) && void 0 !== pU ? pU : UU
      }
      getDefinition(UU) {
        const pU = (0, EU.l)(UU),
          aU = pU && this.getAchievementSet(pU.scope);
        return aU && Object.hasOwn(aU.achievements, pU.name) ? aU.achievements[pU.name] : null
      }
      getReward(UU) {
        const pU = (0, EU.l)(UU),
          aU = pU && this.getAchievementSet(pU.scope);
        return aU ? (0, cU.V)(aU, pU.name) : null
      }
      givesClaimAt(UU, pU) {
        const aU = this.getDefinition(UU);
        return null !== aU && (0, dU.e)(aU, this.getReward(UU), pU)
      }
      isClaimableIn(UU, pU) {
        var aU;
        if (null === this.getReward(UU)) return !0;
        const cU = null === (aU = (0, EU.l)(UU)) || void 0 === aU ? void 0 : aU.scope;
        return void 0 !== cU && pU.includes(cU)
      }
      getKnownKeys(UU) {
        return UU.filter((UU => null !== this.getDefinition(UU)))
      }
    }
    const sU = new HU(XU.c.map((UU => {
      let {
        set: pU
      } = UU;
      return pU
    })).sort(((UU, pU) => Number(pU.games === cU.A) - Number(UU.games === cU.A) || (UU.scope < pU.scope ? -1 : UU.scope > pU.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);