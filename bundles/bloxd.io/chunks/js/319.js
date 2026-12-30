export const id = 319;
export const ids = [319];
export const modules = {
  42875: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      f: () => bm,
      i: () => hm
    });
    var dm = Um(5132);

    function xm(mm) {
      return Number.isInteger(mm) && mm > 0 && mm <= dm.r
    }

    function Am(mm, Hm, Um, Am) {
      const Pm = (0, dm.mb)(Hm);
      return void 0 === Hm.reward || Am && xm(Hm.reward) || Pm.push(`reward must be an integer 1-${dm.r}, in a set with a reward`), (0, dm.gb)(mm) || Pm.push(`id must match ${dm.i} and not be a prototype key`), Hm.progress && (Object.hasOwn(Um, Hm.progress.counter) || Pm.push(`progress counter "${Hm.progress.counter}" is not declared`), (0, dm.ib)(Hm.progress.target, dm.C) || Pm.push(`progress target must be an integer ${dm.C}-${dm.o}`)), void 0 === Hm.xp || Number.isInteger(Hm.xp) && Hm.xp > 0 && Hm.xp <= dm.x || Pm.push(`xp must be an integer 1-${dm.x}`), void 0 === Hm.category || dm.c.includes(Hm.category) || Pm.push(`category must be one of ${dm.c.join(", ")}`), void 0 !== Hm.addedAt && Number.isNaN(Date.parse(Hm.addedAt)) && Pm.push("addedAt must be an ISO date"), Bm(Hm.retiresAt) || Pm.push(Dm), Pm.map((Hm => `${mm}: ${Hm}`))
    }
    const Dm = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Bm(mm) {
      return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
    }

    function Pm(mm, Hm) {
      return void 0 === Hm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(Hm) ? mm : {
        ...mm,
        retiresAt: Hm
      }
    }
    const Lm = function(mm) {
        var Hm, Um, Lm, Fm, hm;
        const bm = null !== (Hm = mm.counters) && void 0 !== Hm ? Hm : {},
          am = function(mm) {
            const Hm = [],
              Um = mm.scope === dm.cb;
            (0, dm.gb)(mm.scope) || Hm.push(`scope must match ${dm.i} and not be a prototype key`), Um !== (mm.games === dm.z) ? Hm.push(`games is "${dm.z}" exactly for the ${dm.cb} set`) : 0 === mm.games.length && Hm.push("games must list at least one analytics id"), Number.isNaN(Date.parse(mm.launchedAt)) && Hm.push("launchedAt must be an ISO date"), Bm(mm.retiresAt) || Hm.push(Dm), void 0 === mm.killsPerVictim || Number.isInteger(mm.killsPerVictim) && mm.killsPerVictim > 0 || Hm.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: xm = null
            } = mm;
            null === xm || Number.isInteger(xm) && xm > 0 || Hm.push("seedVersion must be a positive integer");
            for (const Am in mm.counters) {
              (0, dm.gb)(Am) || Hm.push(`counter ${Am} must match ${dm.i} and not be a prototype key`);
              const {
                kind: xm = "sum",
                mirrorsStat: Dm,
                mirrorsMatch: Bm,
                maxPerMinute: Pm,
                burstMinutes: Lm,
                counts: Fm,
                skipsCreative: hm,
                showsMaxPerMinute: bm
              } = mm.counters[Am];
              hm && !Um && Hm.push(`counter ${Am}: only the ${dm.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== xm || Um && dm.B.includes(Am) || Hm.push(`counter ${Am}: only the ${dm.cb} set has derived counters, named ${dm.B.join(", ")}`), void 0 === Dm || !Um && "derived" !== xm && 0 !== Dm.length || Hm.push(`counter ${Am}: only a game set's stored counters mirror a stat`), void 0 === Bm || !Um && "sum" === xm && "won" === Bm === ("matchResults" === Fm) || Hm.push(`counter ${Am}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Pm ? Um && "sum" === xm : "sum" !== xm || !(Number.isInteger(Pm) && Pm > 0)) && Hm.push(`counter ${Am}: the ${dm.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Lm || void 0 !== Pm && Number.isInteger(Lm) && Lm >= 1 || Hm.push(`counter ${Am}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), bm && void 0 === Pm && Hm.push(`counter ${Am}: only a counter with a maxPerMinute shows it`), void 0 !== Fm && "sum" !== xm && Hm.push(`counter ${Am}: only a "sum" counter counts events`)
            }
            return Hm
          }(mm),
          km = null !== (Um = mm.reward) && void 0 !== Um ? Um : null,
          Rm = km && function(mm, Hm) {
            return !Hm && dm.u.includes(mm.currency) && dm.e.every((Hm => {
              var Um;
              return xm(null === (Um = mm.byDifficulty) || void 0 === Um ? void 0 : Um[Hm])
            }))
          }(km, mm.scope === dm.cb) ? km : null;
        null !== km && null === Rm && am.push(`reward: only a game set pays one, in a known currency, an integer 1-${dm.r} for each difficulty`);
        const lm = Bm(mm.retiresAt) ? mm.retiresAt : void 0,
          Im = {};
        for (const dm in mm.achievements) {
          const Hm = Am(dm, mm.achievements[dm], bm, null !== km);
          0 === Hm.length && (Im[dm] = Pm(mm.achievements[dm], lm)), am.push(...Hm)
        }
        if (am.length > 0) {
          const Hm = `Invalid achievement set "${mm.scope}":\n${am.join("\n")}`;
          0, console.error(Hm)
        }
        return {
          scope: mm.scope,
          games: mm.games,
          earnIn: null !== (Lm = mm.earnIn) && void 0 !== Lm ? Lm : "publicLobbies",
          seedVersion: null !== (Fm = mm.seedVersion) && void 0 !== Fm ? Fm : null,
          killsPerVictim: null !== (hm = mm.killsPerVictim) && void 0 !== hm ? hm : 3,
          reward: Rm,
          launchedAt: mm.launchedAt,
          counters: bm,
          achievements: Im
        }
      }({
        scope: dm.cb,
        games: dm.z,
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
      Fm = [{
        set: Lm
      }],
      hm = Fm.map((mm => {
        let {
          set: Hm
        } = mm;
        return Hm.scope
      }));

    function bm(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const xm = null === (Um = Fm.find((Hm => Hm.set.scope === mm))) || void 0 === Um ? void 0 : Um.set;
      return void 0 !== xm && Object.hasOwn("achievement" === dm ? xm.achievements : xm.counters, Hm)
    }
  },
  42880: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Dm,
      j: () => Pm,
      l: () => Am
    });
    var dm = Um(2077),
      xm = Um(5132);

    function Am(mm) {
      return null !== function(mm) {
        return (0, dm.g)(mm)
      }(mm)
    }

    function Dm(mm, Hm) {
      return Am(Hm) ? (0, xm.Z)(mm) : 0
    }

    function Bm(mm, Hm, Um) {
      return null !== Hm || Dm(mm, Um) > 0
    }

    function Pm(mm) {
      let Hm = null;
      for (const {
          startsAtMs: Um,
          endsAtMs: xm
        }
        of dm.p)
        for (const dm of [Um, xm]) dm > mm && (null === Hm || dm < Hm) && (Hm = dm);
      return Hm
    }
  },
  42873: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm
    });
    var dm = Um(5127),
      xm = Um(5132),
      Am = Um(42875),
      Dm = Um(42880);
    class Bm {
      constructor(mm) {
        this.sets = mm, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Hm = mm.filter((mm => mm.games === xm.z));
        if (1 !== Hm.length) throw new Error(`Expected one global achievement set, got ${Hm.length}`);
        this.globalSet = Hm[0];
        for (const Um of mm) this.add(Um);
        for (const Um of this.setsByGame.values()) Um.sort(((mm, Hm) => mm.games.length - Hm.games.length))
      }
      add(mm) {
        if (this.setByScope.has(mm.scope) || (0, dm.j)(mm.scope)) throw new Error(`Achievement set scope ${mm.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(mm.scope, mm), mm.games !== xm.z)
          for (const Um of mm.games) {
            var Hm;
            const dm = null !== (Hm = this.setsByGame.get(Um)) && void 0 !== Hm ? Hm : [];
            dm.push(mm), this.setsByGame.set(Um, dm)
          }
      }
      getAchievementSet(mm) {
        var Hm;
        return null !== (Hm = this.setByScope.get(mm)) && void 0 !== Hm ? Hm : null
      }
      getAchievementSetsForGame(mm) {
        var Hm;
        return null !== (Hm = this.setsByGame.get(mm)) && void 0 !== Hm ? Hm : []
      }
      getModeKey(mm) {
        var Hm, Um;
        return null !== (Hm = null === (Um = this.getAchievementSetsForGame(mm)[0]) || void 0 === Um ? void 0 : Um.scope) && void 0 !== Hm ? Hm : mm
      }
      getDefinition(mm) {
        const Hm = (0, dm.m)(mm),
          Um = Hm && this.getAchievementSet(Hm.scope);
        return Um && Object.hasOwn(Um.achievements, Hm.name) ? Um.achievements[Hm.name] : null
      }
      getReward(mm) {
        const Hm = (0, dm.m)(mm),
          Um = Hm && this.getAchievementSet(Hm.scope);
        return Um ? (0, xm.U)(Um, Hm.name) : null
      }
      givesClaimAt(mm, Hm) {
        const Um = this.getDefinition(mm);
        return null !== Um && (0, Dm.d)(Um, this.getReward(mm), Hm)
      }
      isClaimableIn(mm, Hm) {
        var Um;
        if (null === this.getReward(mm)) return !0;
        const xm = null === (Um = (0, dm.m)(mm)) || void 0 === Um ? void 0 : Um.scope;
        return void 0 !== xm && Hm.includes(xm)
      }
      getKnownKeys(mm) {
        return mm.filter((mm => null !== this.getDefinition(mm)))
      }
    }
    const Pm = new Bm(Am.d.map((mm => {
      let {
        set: Hm
      } = mm;
      return Hm
    })).sort(((mm, Hm) => Number(Hm.games === xm.z) - Number(mm.games === xm.z) || (mm.scope < Hm.scope ? -1 : mm.scope > Hm.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);