export const id = 321;
export const ids = [321];
export const modules = {
  42440: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km,
      g: () => em,
      j: () => ym
    });
    var am = Qm(5268);

    function Xm(mm) {
      return Number.isInteger(mm) && mm > 0 && mm <= am.q
    }

    function Om(mm, xm, Qm, Om) {
      const Ym = (0, am.fb)(xm);
      return void 0 === xm.reward || Om && Xm(xm.reward) || Ym.push(`reward must be an integer 1-${am.q}, in a set with a reward`), (0, am.db)(mm) || Ym.push(`id must match ${am.h} and not be a prototype key`), xm.progress && (Object.hasOwn(Qm, xm.progress.counter) || Ym.push(`progress counter "${xm.progress.counter}" is not declared`), (0, am.eb)(xm.progress.target, am.A) || Ym.push(`progress target must be an integer ${am.A}-${am.p}`)), void 0 === xm.xp || Number.isInteger(xm.xp) && xm.xp > 0 && xm.xp <= am.u || Ym.push(`xp must be an integer 1-${am.u}`), void 0 === xm.category || am.d.includes(xm.category) || Ym.push(`category must be one of ${am.d.join(", ")}`), void 0 !== xm.addedAt && Number.isNaN(Date.parse(xm.addedAt)) && Ym.push("addedAt must be an ISO date"), gm(xm.retiresAt) || Ym.push(nm), Ym.map((xm => `${mm}: ${xm}`))
    }
    const nm = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function gm(mm) {
      return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
    }

    function Ym(mm, xm) {
      return void 0 === xm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(xm) ? mm : {
        ...mm,
        retiresAt: xm
      }
    }
    const cm = function(mm) {
        var xm, Qm, cm, Km, ym;
        const em = null !== (xm = mm.counters) && void 0 !== xm ? xm : {},
          Fm = function(mm) {
            const xm = [],
              Qm = mm.scope === am._;
            (0, am.db)(mm.scope) || xm.push(`scope must match ${am.h} and not be a prototype key`), Qm !== (mm.games === am.v) ? xm.push(`games is "${am.v}" exactly for the ${am._} set`) : 0 === mm.games.length && xm.push("games must list at least one analytics id"), Number.isNaN(Date.parse(mm.launchedAt)) && xm.push("launchedAt must be an ISO date"), gm(mm.retiresAt) || xm.push(nm), void 0 === mm.killsPerVictim || Number.isInteger(mm.killsPerVictim) && mm.killsPerVictim > 0 || xm.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Xm = null
            } = mm;
            null === Xm || Number.isInteger(Xm) && Xm > 0 || xm.push("seedVersion must be a positive integer");
            for (const Om in mm.counters) {
              (0, am.db)(Om) || xm.push(`counter ${Om} must match ${am.h} and not be a prototype key`);
              const {
                kind: Xm = "sum",
                mirrorsStat: nm,
                mirrorsMatch: gm,
                maxPerMinute: Ym,
                burstMinutes: cm,
                counts: Km,
                skipsCreative: ym,
                showsMaxPerMinute: em
              } = mm.counters[Om];
              ym && !Qm && xm.push(`counter ${Om}: only the ${am._} set's counters skip creative (achievementsPlugin)`), "derived" !== Xm || Qm && am.x.includes(Om) || xm.push(`counter ${Om}: only the ${am._} set has derived counters, named ${am.x.join(", ")}`), void 0 === nm || !Qm && "derived" !== Xm && 0 !== nm.length || xm.push(`counter ${Om}: only a game set's stored counters mirror a stat`), void 0 === gm || !Qm && "sum" === Xm && "won" === gm === ("matchResults" === Km) || xm.push(`counter ${Om}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Ym ? Qm && "sum" === Xm : "sum" !== Xm || !(Number.isInteger(Ym) && Ym > 0)) && xm.push(`counter ${Om}: the ${am._} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === cm || void 0 !== Ym && Number.isInteger(cm) && cm >= 1 || xm.push(`counter ${Om}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), em && void 0 === Ym && xm.push(`counter ${Om}: only a counter with a maxPerMinute shows it`), void 0 !== Km && "sum" !== Xm && xm.push(`counter ${Om}: only a "sum" counter counts events`)
            }
            return xm
          }(mm),
          bm = null !== (Qm = mm.reward) && void 0 !== Qm ? Qm : null,
          Vm = bm && function(mm, xm) {
            return !xm && am.t.includes(mm.currency) && am.g.every((xm => {
              var Qm;
              return Xm(null === (Qm = mm.byDifficulty) || void 0 === Qm ? void 0 : Qm[xm])
            }))
          }(bm, mm.scope === am._) ? bm : null;
        null !== bm && null === Vm && Fm.push(`reward: only a game set pays one, in a known currency, an integer 1-${am.q} for each difficulty`);
        const Dm = gm(mm.retiresAt) ? mm.retiresAt : void 0,
          um = {};
        for (const am in mm.achievements) {
          const xm = Om(am, mm.achievements[am], em, null !== bm);
          0 === xm.length && (um[am] = Ym(mm.achievements[am], Dm)), Fm.push(...xm)
        }
        if (Fm.length > 0) {
          const xm = `Invalid achievement set "${mm.scope}":\n${Fm.join("\n")}`;
          0, console.error(xm)
        }
        return {
          scope: mm.scope,
          games: mm.games,
          earnIn: null !== (cm = mm.earnIn) && void 0 !== cm ? cm : "publicLobbies",
          seedVersion: null !== (Km = mm.seedVersion) && void 0 !== Km ? Km : null,
          killsPerVictim: null !== (ym = mm.killsPerVictim) && void 0 !== ym ? ym : 3,
          reward: Vm,
          launchedAt: mm.launchedAt,
          counters: em,
          achievements: um
        }
      }({
        scope: am._,
        games: am.v,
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
      Km = [{
        set: cm
      }],
      ym = Km.map((mm => {
        let {
          set: xm
        } = mm;
        return xm.scope
      }));

    function em(mm, xm) {
      var Qm;
      let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Xm = null === (Qm = Km.find((xm => xm.set.scope === mm))) || void 0 === Qm ? void 0 : Qm.set;
      return void 0 !== Xm && Object.hasOwn("achievement" === am ? Xm.achievements : Xm.counters, xm)
    }
  },
  42447: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => nm,
      h: () => Ym,
      j: () => Om
    });
    var am = Qm(2067),
      Xm = Qm(5268);

    function Om(mm) {
      return null !== function(mm) {
        return (0, am.f)(mm)
      }(mm)
    }

    function nm(mm, xm) {
      return Om(xm) ? (0, Xm.X)(mm) : 0
    }

    function gm(mm, xm, Qm) {
      return null !== xm || nm(mm, Qm) > 0
    }

    function Ym(mm) {
      let xm = null;
      for (const {
          startsAtMs: Qm,
          endsAtMs: Xm
        }
        of am.k)
        for (const am of [Qm, Xm]) am > mm && (null === xm || am < xm) && (xm = am);
      return xm
    }
  },
  42432: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      f: () => Ym
    });
    var am = Qm(5261),
      Xm = Qm(5268),
      Om = Qm(42440),
      nm = Qm(42447);
    class gm {
      constructor(mm) {
        this.sets = mm, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const xm = mm.filter((mm => mm.games === Xm.v));
        if (1 !== xm.length) throw new Error(`Expected one global achievement set, got ${xm.length}`);
        this.globalSet = xm[0];
        for (const Qm of mm) this.add(Qm);
        for (const Qm of this.setsByGame.values()) Qm.sort(((mm, xm) => mm.games.length - xm.games.length))
      }
      add(mm) {
        if (this.setByScope.has(mm.scope) || (0, am.j)(mm.scope)) throw new Error(`Achievement set scope ${mm.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(mm.scope, mm), mm.games !== Xm.v)
          for (const Qm of mm.games) {
            var xm;
            const am = null !== (xm = this.setsByGame.get(Qm)) && void 0 !== xm ? xm : [];
            am.push(mm), this.setsByGame.set(Qm, am)
          }
      }
      getAchievementSet(mm) {
        var xm;
        return null !== (xm = this.setByScope.get(mm)) && void 0 !== xm ? xm : null
      }
      getAchievementSetsForGame(mm) {
        var xm;
        return null !== (xm = this.setsByGame.get(mm)) && void 0 !== xm ? xm : []
      }
      getModeKey(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = this.getAchievementSetsForGame(mm)[0]) || void 0 === Qm ? void 0 : Qm.scope) && void 0 !== xm ? xm : mm
      }
      getDefinition(mm) {
        const xm = (0, am.m)(mm),
          Qm = xm && this.getAchievementSet(xm.scope);
        return Qm && Object.hasOwn(Qm.achievements, xm.name) ? Qm.achievements[xm.name] : null
      }
      getReward(mm) {
        const xm = (0, am.m)(mm),
          Qm = xm && this.getAchievementSet(xm.scope);
        return Qm ? (0, Xm.R)(Qm, xm.name) : null
      }
      givesClaimAt(mm, xm) {
        const Qm = this.getDefinition(mm);
        return null !== Qm && (0, nm.c)(Qm, this.getReward(mm), xm)
      }
      isClaimableIn(mm, xm) {
        var Qm;
        if (null === this.getReward(mm)) return !0;
        const Xm = null === (Qm = (0, am.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
        return void 0 !== Xm && xm.includes(Xm)
      }
      getKnownKeys(mm) {
        return mm.filter((mm => null !== this.getDefinition(mm)))
      }
    }
    const Ym = new gm(Om.d.map((mm => {
      let {
        set: xm
      } = mm;
      return xm
    })).sort(((mm, xm) => Number(xm.games === Xm.v) - Number(mm.games === Xm.v) || (mm.scope < xm.scope ? -1 : mm.scope > xm.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);