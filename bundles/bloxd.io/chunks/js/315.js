export const id = 315;
export const ids = [315];
export const modules = {
  42126: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      f: () => nt,
      j: () => xt
    });
    var kt = Bt(4610);

    function St(tt) {
      return Number.isInteger(tt) && tt > 0 && tt <= kt.n
    }

    function Nt(tt, rt, Bt, Nt) {
      const Yt = (0, kt.lb)(rt);
      return void 0 === rt.reward || Nt && St(rt.reward) || Yt.push(`reward must be an integer 1-${kt.n}, in a set with a reward`), (0, kt.fb)(tt) || Yt.push(`id must match ${kt.e} and not be a prototype key`), rt.progress && (Object.hasOwn(Bt, rt.progress.counter) || Yt.push(`progress counter "${rt.progress.counter}" is not declared`), (0, kt.jb)(rt.progress.target, kt.v) || Yt.push(`progress target must be an integer ${kt.v}-${kt.l}`)), void 0 === rt.xp || Number.isInteger(rt.xp) && rt.xp > 0 && rt.xp <= kt.r || Yt.push(`xp must be an integer 1-${kt.r}`), void 0 === rt.category || kt.b.includes(rt.category) || Yt.push(`category must be one of ${kt.b.join(", ")}`), void 0 !== rt.addedAt && Number.isNaN(Date.parse(rt.addedAt)) && Yt.push("addedAt must be an ISO date"), Lt(rt.retiresAt) || Yt.push(gt), Yt.map((rt => `${tt}: ${rt}`))
    }
    const gt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Lt(tt) {
      return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
    }

    function Yt(tt, rt) {
      return void 0 === rt || void 0 !== tt.retiresAt && Date.parse(tt.retiresAt) <= Date.parse(rt) ? tt : {
        ...tt,
        retiresAt: rt
      }
    }
    const Dt = function(tt) {
        var rt, Bt, Dt, dt, xt;
        const nt = null !== (rt = tt.counters) && void 0 !== rt ? rt : {},
          Ut = function(tt) {
            const rt = [],
              Bt = tt.scope === kt.db;
            (0, kt.fb)(tt.scope) || rt.push(`scope must match ${kt.e} and not be a prototype key`), Bt !== (tt.games === kt.s) ? rt.push(`games is "${kt.s}" exactly for the ${kt.db} set`) : 0 === tt.games.length && rt.push("games must list at least one analytics id"), Number.isNaN(Date.parse(tt.launchedAt)) && rt.push("launchedAt must be an ISO date"), Lt(tt.retiresAt) || rt.push(gt), void 0 === tt.killsPerVictim || Number.isInteger(tt.killsPerVictim) && tt.killsPerVictim > 0 || rt.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: St = null
            } = tt;
            null === St || Number.isInteger(St) && St > 0 || rt.push("seedVersion must be a positive integer");
            for (const Nt in tt.counters) {
              (0, kt.fb)(Nt) || rt.push(`counter ${Nt} must match ${kt.e} and not be a prototype key`);
              const {
                kind: St = "sum",
                mirrorsStat: gt,
                mirrorsMatch: Lt,
                maxPerMinute: Yt,
                burstMinutes: Dt,
                counts: dt,
                skipsCreative: xt,
                showsMaxPerMinute: nt
              } = tt.counters[Nt];
              xt && !Bt && rt.push(`counter ${Nt}: only the ${kt.db} set's counters skip creative (achievementsPlugin)`), "derived" !== St || Bt && kt.t.includes(Nt) || rt.push(`counter ${Nt}: only the ${kt.db} set has derived counters, named ${kt.t.join(", ")}`), void 0 === gt || !Bt && "derived" !== St && 0 !== gt.length || rt.push(`counter ${Nt}: only a game set's stored counters mirror a stat`), void 0 === Lt || !Bt && "sum" === St && "won" === Lt === ("matchResults" === dt) || rt.push(`counter ${Nt}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Yt ? Bt && "sum" === St : "sum" !== St || !(Number.isInteger(Yt) && Yt > 0)) && rt.push(`counter ${Nt}: the ${kt.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Dt || void 0 !== Yt && Number.isInteger(Dt) && Dt >= 1 || rt.push(`counter ${Nt}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), nt && void 0 === Yt && rt.push(`counter ${Nt}: only a counter with a maxPerMinute shows it`), void 0 !== dt && "sum" !== St && rt.push(`counter ${Nt}: only a "sum" counter counts events`)
            }
            return rt
          }(tt),
          Mt = null !== (Bt = tt.reward) && void 0 !== Bt ? Bt : null,
          it = Mt && function(tt, rt) {
            return !rt && kt.q.includes(tt.currency) && kt.c.every((rt => {
              var Bt;
              return St(null === (Bt = tt.byDifficulty) || void 0 === Bt ? void 0 : Bt[rt])
            }))
          }(Mt, tt.scope === kt.db) ? Mt : null;
        null !== Mt && null === it && Ut.push(`reward: only a game set pays one, in a known currency, an integer 1-${kt.n} for each difficulty`);
        const Wt = Lt(tt.retiresAt) ? tt.retiresAt : void 0,
          ft = {};
        for (const kt in tt.achievements) {
          const rt = Nt(kt, tt.achievements[kt], nt, null !== Mt);
          0 === rt.length && (ft[kt] = Yt(tt.achievements[kt], Wt)), Ut.push(...rt)
        }
        if (Ut.length > 0) {
          const rt = `Invalid achievement set "${tt.scope}":\n${Ut.join("\n")}`;
          0, console.error(rt)
        }
        return {
          scope: tt.scope,
          games: tt.games,
          earnIn: null !== (Dt = tt.earnIn) && void 0 !== Dt ? Dt : "publicLobbies",
          seedVersion: null !== (dt = tt.seedVersion) && void 0 !== dt ? dt : null,
          killsPerVictim: null !== (xt = tt.killsPerVictim) && void 0 !== xt ? xt : 3,
          reward: it,
          launchedAt: tt.launchedAt,
          counters: nt,
          achievements: ft
        }
      }({
        scope: kt.db,
        games: kt.s,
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
      dt = [{
        set: Dt
      }],
      xt = dt.map((tt => {
        let {
          set: rt
        } = tt;
        return rt.scope
      }));

    function nt(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const St = null === (Bt = dt.find((rt => rt.set.scope === tt))) || void 0 === Bt ? void 0 : Bt.set;
      return void 0 !== St && Object.hasOwn("achievement" === kt ? St.achievements : St.counters, rt)
    }
  },
  42134: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      h: () => Yt,
      k: () => Nt
    });
    var kt = Bt(2028),
      St = Bt(4610);

    function Nt(tt) {
      return null !== function(tt) {
        return (0, kt.c)(tt)
      }(tt)
    }

    function gt(tt, rt) {
      return Nt(rt) ? (0, St.Z)(tt) : 0
    }

    function Lt(tt, rt, Bt) {
      return null !== rt || gt(tt, Bt) > 0
    }

    function Yt(tt) {
      let rt = null;
      for (const {
          startsAtMs: Bt,
          endsAtMs: St
        }
        of kt.o)
        for (const kt of [Bt, St]) kt > tt && (null === rt || kt < rt) && (rt = kt);
      return rt
    }
  },
  42123: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      d: () => Yt
    });
    var kt = Bt(4607),
      St = Bt(4610),
      Nt = Bt(42126),
      gt = Bt(42134);
    class Lt {
      constructor(tt) {
        this.sets = tt, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const rt = tt.filter((tt => tt.games === St.s));
        if (1 !== rt.length) throw new Error(`Expected one global achievement set, got ${rt.length}`);
        this.globalSet = rt[0];
        for (const Bt of tt) this.add(Bt);
        for (const Bt of this.setsByGame.values()) Bt.sort(((tt, rt) => tt.games.length - rt.games.length))
      }
      add(tt) {
        if (this.setByScope.has(tt.scope) || (0, kt.i)(tt.scope)) throw new Error(`Achievement set scope ${tt.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(tt.scope, tt), tt.games !== St.s)
          for (const Bt of tt.games) {
            var rt;
            const kt = null !== (rt = this.setsByGame.get(Bt)) && void 0 !== rt ? rt : [];
            kt.push(tt), this.setsByGame.set(Bt, kt)
          }
      }
      getAchievementSet(tt) {
        var rt;
        return null !== (rt = this.setByScope.get(tt)) && void 0 !== rt ? rt : null
      }
      getAchievementSetsForGame(tt) {
        var rt;
        return null !== (rt = this.setsByGame.get(tt)) && void 0 !== rt ? rt : []
      }
      getModeKey(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = this.getAchievementSetsForGame(tt)[0]) || void 0 === Bt ? void 0 : Bt.scope) && void 0 !== rt ? rt : tt
      }
      getDefinition(tt) {
        const rt = (0, kt.l)(tt),
          Bt = rt && this.getAchievementSet(rt.scope);
        return Bt && Object.hasOwn(Bt.achievements, rt.name) ? Bt.achievements[rt.name] : null
      }
      getReward(tt) {
        const rt = (0, kt.l)(tt),
          Bt = rt && this.getAchievementSet(rt.scope);
        return Bt ? (0, St.R)(Bt, rt.name) : null
      }
      givesClaimAt(tt, rt) {
        const Bt = this.getDefinition(tt);
        return null !== Bt && (0, gt.b)(Bt, this.getReward(tt), rt)
      }
      isClaimableIn(tt, rt) {
        var Bt;
        if (null === this.getReward(tt)) return !0;
        const St = null === (Bt = (0, kt.l)(tt)) || void 0 === Bt ? void 0 : Bt.scope;
        return void 0 !== St && rt.includes(St)
      }
      getKnownKeys(tt) {
        return tt.filter((tt => null !== this.getDefinition(tt)))
      }
    }
    const Yt = new Lt(Nt.d.map((tt => {
      let {
        set: rt
      } = tt;
      return rt
    })).sort(((tt, rt) => Number(rt.games === St.s) - Number(tt.games === St.s) || (tt.scope < rt.scope ? -1 : tt.scope > rt.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);