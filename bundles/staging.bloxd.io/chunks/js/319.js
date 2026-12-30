export const id = 319;
export const ids = [319];
export const modules = {
  42614: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      e: () => bw,
      h: () => Hw
    });
    var sw = xw(5185);

    function Kw(ww) {
      return Number.isInteger(ww) && ww > 0 && ww <= sw.x
    }

    function ow(ww, dw, xw, ow) {
      const Ww = (0, sw.Jb)(dw);
      return void 0 === dw.reward || ow && Kw(dw.reward) || Ww.push(`reward must be an integer 1-${sw.x}, in a set with a reward`), (0, sw.Cb)(ww) || Ww.push(`id must match ${sw.h} and not be a prototype key`), dw.progress && (Object.hasOwn(xw, dw.progress.counter) || Ww.push(`progress counter "${dw.progress.counter}" is not declared`), (0, sw.Gb)(dw.progress.target, sw.O) || Ww.push(`progress target must be an integer ${sw.O}-${sw.t}`)), void 0 === dw.xp || Number.isInteger(dw.xp) && dw.xp > 0 && dw.xp <= sw.F || Ww.push(`xp must be an integer 1-${sw.F}`), void 0 === dw.category || sw.c.includes(dw.category) || Ww.push(`category must be one of ${sw.c.join(", ")}`), void 0 !== dw.addedAt && Number.isNaN(Date.parse(dw.addedAt)) && Ww.push("addedAt must be an ISO date"), Ow(dw.retiresAt) || Ww.push(vw), Ww.map((dw => `${ww}: ${dw}`))
    }
    const vw = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Ow(ww) {
      return void 0 === ww || /(Z|[+-]\d\d:\d\d)$/.test(ww) && !Number.isNaN(Date.parse(ww))
    }

    function Ww(ww, dw) {
      return void 0 === dw || void 0 !== ww.retiresAt && Date.parse(ww.retiresAt) <= Date.parse(dw) ? ww : {
        ...ww,
        retiresAt: dw
      }
    }
    const Sw = function(ww) {
        var dw, xw, Sw, Cw, Hw;
        const bw = null !== (dw = ww.counters) && void 0 !== dw ? dw : {},
          mw = function(ww) {
            const dw = [],
              xw = ww.scope === sw.vb;
            (0, sw.Cb)(ww.scope) || dw.push(`scope must match ${sw.h} and not be a prototype key`), xw !== (ww.games === sw.H) ? dw.push(`games is "${sw.H}" exactly for the ${sw.vb} set`) : 0 === ww.games.length && dw.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ww.launchedAt)) && dw.push("launchedAt must be an ISO date"), Ow(ww.retiresAt) || dw.push(vw), void 0 === ww.killsPerVictim || Number.isInteger(ww.killsPerVictim) && ww.killsPerVictim > 0 || dw.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Kw = null
            } = ww;
            null === Kw || Number.isInteger(Kw) && Kw > 0 || dw.push("seedVersion must be a positive integer");
            for (const ow in ww.counters) {
              (0, sw.Cb)(ow) || dw.push(`counter ${ow} must match ${sw.h} and not be a prototype key`);
              const {
                kind: Kw = "sum",
                mirrorsStat: vw,
                mirrorsMatch: Ow,
                maxPerMinute: Ww,
                burstMinutes: Sw,
                counts: Cw,
                skipsCreative: Hw,
                showsMaxPerMinute: bw
              } = ww.counters[ow];
              Hw && !xw && dw.push(`counter ${ow}: only the ${sw.vb} set's counters skip creative (achievementsPlugin)`), "derived" !== Kw || xw && sw.K.includes(ow) || dw.push(`counter ${ow}: only the ${sw.vb} set has derived counters, named ${sw.K.join(", ")}`), void 0 === vw || !xw && "derived" !== Kw && 0 !== vw.length || dw.push(`counter ${ow}: only a game set's stored counters mirror a stat`), void 0 === Ow || !xw && "sum" === Kw && "won" === Ow === ("matchResults" === Cw) || dw.push(`counter ${ow}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Ww ? xw && "sum" === Kw : "sum" !== Kw || !(Number.isInteger(Ww) && Ww > 0)) && dw.push(`counter ${ow}: the ${sw.vb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Sw || void 0 !== Ww && Number.isInteger(Sw) && Sw >= 1 || dw.push(`counter ${ow}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), bw && void 0 === Ww && dw.push(`counter ${ow}: only a counter with a maxPerMinute shows it`), void 0 !== Cw && "sum" !== Kw && dw.push(`counter ${ow}: only a "sum" counter counts events`)
            }
            return dw
          }(ww),
          Dw = null !== (xw = ww.reward) && void 0 !== xw ? xw : null,
          Yw = Dw && function(ww, dw) {
            return !dw && sw.B.includes(ww.currency) && sw.d.every((dw => {
              var xw;
              return Kw(null === (xw = ww.byDifficulty) || void 0 === xw ? void 0 : xw[dw])
            }))
          }(Dw, ww.scope === sw.vb) ? Dw : null;
        null !== Dw && null === Yw && mw.push(`reward: only a game set pays one, in a known currency, an integer 1-${sw.x} for each difficulty`);
        const tw = Ow(ww.retiresAt) ? ww.retiresAt : void 0,
          Mw = {};
        for (const sw in ww.achievements) {
          const dw = ow(sw, ww.achievements[sw], bw, null !== Dw);
          0 === dw.length && (Mw[sw] = Ww(ww.achievements[sw], tw)), mw.push(...dw)
        }
        if (mw.length > 0) {
          const dw = `Invalid achievement set "${ww.scope}":\n${mw.join("\n")}`;
          0, console.error(dw)
        }
        return {
          scope: ww.scope,
          games: ww.games,
          earnIn: null !== (Sw = ww.earnIn) && void 0 !== Sw ? Sw : "publicLobbies",
          seedVersion: null !== (Cw = ww.seedVersion) && void 0 !== Cw ? Cw : null,
          killsPerVictim: null !== (Hw = ww.killsPerVictim) && void 0 !== Hw ? Hw : 3,
          reward: Yw,
          launchedAt: ww.launchedAt,
          counters: bw,
          achievements: Mw
        }
      }({
        scope: sw.vb,
        games: sw.H,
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
      Cw = [{
        set: Sw
      }],
      Hw = Cw.map((ww => {
        let {
          set: dw
        } = ww;
        return dw.scope
      }));

    function bw(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Kw = null === (xw = Cw.find((dw => dw.set.scope === ww))) || void 0 === xw ? void 0 : xw.set;
      return void 0 !== Kw && Object.hasOwn("achievement" === sw ? Kw.achievements : Kw.counters, dw)
    }
  },
  42619: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => vw,
      i: () => Ww,
      k: () => ow
    });
    var sw = xw(2202),
      Kw = xw(5185);

    function ow(ww) {
      return null !== function(ww) {
        return (0, sw.i)(ww)
      }(ww)
    }

    function vw(ww, dw) {
      return ow(dw) ? (0, Kw.pb)(ww) : 0
    }

    function Ow(ww, dw, xw) {
      return null !== dw || vw(ww, xw) > 0
    }

    function Ww(ww) {
      let dw = null;
      for (const {
          startsAtMs: xw,
          endsAtMs: Kw
        }
        of sw.r)
        for (const sw of [xw, Kw]) sw > ww && (null === dw || sw < dw) && (dw = sw);
      return dw
    }
  },
  42611: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Ww
    });
    var sw = xw(5183),
      Kw = xw(5185),
      ow = xw(42614),
      vw = xw(42619);
    class Ow {
      constructor(ww) {
        this.sets = ww, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const dw = ww.filter((ww => ww.games === Kw.H));
        if (1 !== dw.length) throw new Error(`Expected one global achievement set, got ${dw.length}`);
        this.globalSet = dw[0];
        for (const xw of ww) this.add(xw);
        for (const xw of this.setsByGame.values()) xw.sort(((ww, dw) => ww.games.length - dw.games.length))
      }
      add(ww) {
        if (this.setByScope.has(ww.scope) || (0, sw.g)(ww.scope)) throw new Error(`Achievement set scope ${ww.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ww.scope, ww), ww.games !== Kw.H)
          for (const xw of ww.games) {
            var dw;
            const sw = null !== (dw = this.setsByGame.get(xw)) && void 0 !== dw ? dw : [];
            sw.push(ww), this.setsByGame.set(xw, sw)
          }
      }
      getAchievementSet(ww) {
        var dw;
        return null !== (dw = this.setByScope.get(ww)) && void 0 !== dw ? dw : null
      }
      getAchievementSetsForGame(ww) {
        var dw;
        return null !== (dw = this.setsByGame.get(ww)) && void 0 !== dw ? dw : []
      }
      getModeKey(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = this.getAchievementSetsForGame(ww)[0]) || void 0 === xw ? void 0 : xw.scope) && void 0 !== dw ? dw : ww
      }
      getDefinition(ww) {
        const dw = (0, sw.k)(ww),
          xw = dw && this.getAchievementSet(dw.scope);
        return xw && Object.hasOwn(xw.achievements, dw.name) ? xw.achievements[dw.name] : null
      }
      getReward(ww) {
        const dw = (0, sw.k)(ww),
          xw = dw && this.getAchievementSet(dw.scope);
        return xw ? (0, Kw.ib)(xw, dw.name) : null
      }
      givesClaimAt(ww, dw) {
        const xw = this.getDefinition(ww);
        return null !== xw && (0, vw.e)(xw, this.getReward(ww), dw)
      }
      isClaimableIn(ww, dw) {
        var xw;
        if (null === this.getReward(ww)) return !0;
        const Kw = null === (xw = (0, sw.k)(ww)) || void 0 === xw ? void 0 : xw.scope;
        return void 0 !== Kw && dw.includes(Kw)
      }
      getKnownKeys(ww) {
        return ww.filter((ww => null !== this.getDefinition(ww)))
      }
    }
    const Ww = new Ow(ow.c.map((ww => {
      let {
        set: dw
      } = ww;
      return dw
    })).sort(((ww, dw) => Number(dw.games === Kw.H) - Number(ww.games === Kw.H) || (ww.scope < dw.scope ? -1 : ww.scope > dw.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);