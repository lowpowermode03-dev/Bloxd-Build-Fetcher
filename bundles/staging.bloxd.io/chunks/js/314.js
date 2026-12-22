export const id = 314;
export const ids = [314];
export const modules = {
  41931: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      f: () => Mk,
      h: () => jk
    });
    var Qk = Gk(4458);

    function hk(kk) {
      return Number.isInteger(kk) && kk > 0 && kk <= Qk.m
    }

    function ck(kk, mk, Gk, ck) {
      const Jk = (0, Qk.lb)(mk);
      return void 0 === mk.reward || ck && hk(mk.reward) || Jk.push(`reward must be an integer 1-${Qk.m}, in a set with a reward`), (0, Qk.jb)(kk) || Jk.push(`id must match ${Qk.e} and not be a prototype key`), mk.progress && (Object.hasOwn(Gk, mk.progress.counter) || Jk.push(`progress counter "${mk.progress.counter}" is not declared`), (0, Qk.kb)(mk.progress.target, Qk.A) || Jk.push(`progress target must be an integer ${Qk.A}-${Qk.l}`)), void 0 === mk.xp || Number.isInteger(mk.xp) && mk.xp > 0 && mk.xp <= Qk.t || Jk.push(`xp must be an integer 1-${Qk.t}`), void 0 === mk.category || Qk.b.includes(mk.category) || Jk.push(`category must be one of ${Qk.b.join(", ")}`), void 0 !== mk.addedAt && Number.isNaN(Date.parse(mk.addedAt)) && Jk.push("addedAt must be an ISO date"), Hk(mk.retiresAt) || Jk.push(xk), Jk.map((mk => `${kk}: ${mk}`))
    }
    const xk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Hk(kk) {
      return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
    }

    function Jk(kk, mk) {
      return void 0 === mk || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(mk) ? kk : {
        ...kk,
        retiresAt: mk
      }
    }
    const dk = function(kk) {
        var mk, Gk, dk, Zk, jk;
        const Mk = null !== (mk = kk.counters) && void 0 !== mk ? mk : {},
          nk = function(kk) {
            const mk = [],
              Gk = kk.scope === Qk.cb;
            (0, Qk.jb)(kk.scope) || mk.push(`scope must match ${Qk.e} and not be a prototype key`), Gk !== (kk.games === Qk.w) ? mk.push(`games is "${Qk.w}" exactly for the ${Qk.cb} set`) : 0 === kk.games.length && mk.push("games must list at least one analytics id"), Number.isNaN(Date.parse(kk.launchedAt)) && mk.push("launchedAt must be an ISO date"), Hk(kk.retiresAt) || mk.push(xk), void 0 === kk.killsPerVictim || Number.isInteger(kk.killsPerVictim) && kk.killsPerVictim > 0 || mk.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: hk = null
            } = kk;
            null === hk || Number.isInteger(hk) && hk > 0 || mk.push("seedVersion must be a positive integer");
            for (const ck in kk.counters) {
              (0, Qk.jb)(ck) || mk.push(`counter ${ck} must match ${Qk.e} and not be a prototype key`);
              const {
                kind: hk = "sum",
                mirrorsStat: xk,
                mirrorsMatch: Hk,
                maxPerMinute: Jk,
                burstMinutes: dk,
                counts: Zk,
                skipsCreative: jk,
                showsMaxPerMinute: Mk
              } = kk.counters[ck];
              jk && !Gk && mk.push(`counter ${ck}: only the ${Qk.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== hk || Gk && Qk.x.includes(ck) || mk.push(`counter ${ck}: only the ${Qk.cb} set has derived counters, named ${Qk.x.join(", ")}`), void 0 === xk || !Gk && "derived" !== hk && 0 !== xk.length || mk.push(`counter ${ck}: only a game set's stored counters mirror a stat`), void 0 === Hk || !Gk && "sum" === hk && "won" === Hk === ("matchResults" === Zk) || mk.push(`counter ${ck}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Jk ? Gk && "sum" === hk : "sum" !== hk || !(Number.isInteger(Jk) && Jk > 0)) && mk.push(`counter ${ck}: the ${Qk.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === dk || void 0 !== Jk && Number.isInteger(dk) && dk >= 1 || mk.push(`counter ${ck}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), Mk && void 0 === Jk && mk.push(`counter ${ck}: only a counter with a maxPerMinute shows it`), void 0 !== Zk && "sum" !== hk && mk.push(`counter ${ck}: only a "sum" counter counts events`)
            }
            return mk
          }(kk),
          ek = null !== (Gk = kk.reward) && void 0 !== Gk ? Gk : null,
          Xk = ek && function(kk, mk) {
            return !mk && Qk.p.includes(kk.currency) && Qk.c.every((mk => {
              var Gk;
              return hk(null === (Gk = kk.byDifficulty) || void 0 === Gk ? void 0 : Gk[mk])
            }))
          }(ek, kk.scope === Qk.cb) ? ek : null;
        null !== ek && null === Xk && nk.push(`reward: only a game set pays one, in a known currency, an integer 1-${Qk.m} for each difficulty`);
        const Uk = Hk(kk.retiresAt) ? kk.retiresAt : void 0,
          gk = {};
        for (const Qk in kk.achievements) {
          const mk = ck(Qk, kk.achievements[Qk], Mk, null !== ek);
          0 === mk.length && (gk[Qk] = Jk(kk.achievements[Qk], Uk)), nk.push(...mk)
        }
        if (nk.length > 0) {
          const mk = `Invalid achievement set "${kk.scope}":\n${nk.join("\n")}`;
          0, console.error(mk)
        }
        return {
          scope: kk.scope,
          games: kk.games,
          earnIn: null !== (dk = kk.earnIn) && void 0 !== dk ? dk : "publicLobbies",
          seedVersion: null !== (Zk = kk.seedVersion) && void 0 !== Zk ? Zk : null,
          killsPerVictim: null !== (jk = kk.killsPerVictim) && void 0 !== jk ? jk : 3,
          reward: Xk,
          launchedAt: kk.launchedAt,
          counters: Mk,
          achievements: gk
        }
      }({
        scope: Qk.cb,
        games: Qk.w,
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
      Zk = [{
        set: dk
      }],
      jk = Zk.map((kk => {
        let {
          set: mk
        } = kk;
        return mk.scope
      }));

    function Mk(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const hk = null === (Gk = Zk.find((mk => mk.set.scope === kk))) || void 0 === Gk ? void 0 : Gk.set;
      return void 0 !== hk && Object.hasOwn("achievement" === Qk ? hk.achievements : hk.counters, mk)
    }
  },
  41936: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      i: () => Jk,
      k: () => ck
    });
    var Qk = Gk(2034),
      hk = Gk(4458);

    function ck(kk) {
      return null !== function(kk) {
        return (0, Qk.f)(kk)
      }(kk)
    }

    function xk(kk, mk) {
      return ck(mk) ? (0, hk.Y)(kk) : 0
    }

    function Hk(kk, mk, Gk) {
      return null !== mk || xk(kk, Gk) > 0
    }

    function Jk(kk) {
      let mk = null;
      for (const {
          startsAtMs: Gk,
          endsAtMs: hk
        }
        of Qk.p)
        for (const Qk of [Gk, hk]) Qk > kk && (null === mk || Qk < mk) && (mk = Qk);
      return mk
    }
  },
  41925: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(4454),
      hk = Gk(4458),
      ck = Gk(41931),
      xk = Gk(41936);
    class Hk {
      constructor(kk) {
        this.sets = kk, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const mk = kk.filter((kk => kk.games === hk.w));
        if (1 !== mk.length) throw new Error(`Expected one global achievement set, got ${mk.length}`);
        this.globalSet = mk[0];
        for (const Gk of kk) this.add(Gk);
        for (const Gk of this.setsByGame.values()) Gk.sort(((kk, mk) => kk.games.length - mk.games.length))
      }
      add(kk) {
        if (this.setByScope.has(kk.scope) || (0, Qk.h)(kk.scope)) throw new Error(`Achievement set scope ${kk.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(kk.scope, kk), kk.games !== hk.w)
          for (const Gk of kk.games) {
            var mk;
            const Qk = null !== (mk = this.setsByGame.get(Gk)) && void 0 !== mk ? mk : [];
            Qk.push(kk), this.setsByGame.set(Gk, Qk)
          }
      }
      getAchievementSet(kk) {
        var mk;
        return null !== (mk = this.setByScope.get(kk)) && void 0 !== mk ? mk : null
      }
      getAchievementSetsForGame(kk) {
        var mk;
        return null !== (mk = this.setsByGame.get(kk)) && void 0 !== mk ? mk : []
      }
      getModeKey(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = this.getAchievementSetsForGame(kk)[0]) || void 0 === Gk ? void 0 : Gk.scope) && void 0 !== mk ? mk : kk
      }
      getDefinition(kk) {
        const mk = (0, Qk.j)(kk),
          Gk = mk && this.getAchievementSet(mk.scope);
        return Gk && Object.hasOwn(Gk.achievements, mk.name) ? Gk.achievements[mk.name] : null
      }
      getReward(kk) {
        const mk = (0, Qk.j)(kk),
          Gk = mk && this.getAchievementSet(mk.scope);
        return Gk ? (0, hk.S)(Gk, mk.name) : null
      }
      givesClaimAt(kk, mk) {
        const Gk = this.getDefinition(kk);
        return null !== Gk && (0, xk.b)(Gk, this.getReward(kk), mk)
      }
      isClaimableIn(kk, mk) {
        var Gk;
        if (null === this.getReward(kk)) return !0;
        const hk = null === (Gk = (0, Qk.j)(kk)) || void 0 === Gk ? void 0 : Gk.scope;
        return void 0 !== hk && mk.includes(hk)
      }
      getKnownKeys(kk) {
        return kk.filter((kk => null !== this.getDefinition(kk)))
      }
    }
    const Jk = new Hk(ck.e.map((kk => {
      let {
        set: mk
      } = kk;
      return mk
    })).sort(((kk, mk) => Number(mk.games === hk.w) - Number(kk.games === hk.w) || (kk.scope < mk.scope ? -1 : kk.scope > mk.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);