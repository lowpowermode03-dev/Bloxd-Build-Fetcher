export const id = 319;
export const ids = [319];
export const modules = {
  42551: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      e: () => Wh,
      h: () => oh
    });
    var xh = Bh(5052);

    function Vh(hh) {
      return Number.isInteger(hh) && hh > 0 && hh <= xh.x
    }

    function kh(hh, bh, Bh, kh) {
      const Zh = (0, xh.Bb)(bh);
      return void 0 === bh.reward || kh && Vh(bh.reward) || Zh.push(`reward must be an integer 1-${xh.x}, in a set with a reward`), (0, xh.xb)(hh) || Zh.push(`id must match ${xh.k} and not be a prototype key`), bh.progress && (Object.hasOwn(Bh, bh.progress.counter) || Zh.push(`progress counter "${bh.progress.counter}" is not declared`), (0, xh.Ab)(bh.progress.target, xh.L) || Zh.push(`progress target must be an integer ${xh.L}-${xh.t}`)), void 0 === bh.xp || Number.isInteger(bh.xp) && bh.xp > 0 && bh.xp <= xh.C || Zh.push(`xp must be an integer 1-${xh.C}`), void 0 === bh.category || xh.c.includes(bh.category) || Zh.push(`category must be one of ${xh.c.join(", ")}`), void 0 !== bh.addedAt && Number.isNaN(Date.parse(bh.addedAt)) && Zh.push("addedAt must be an ISO date"), vh(bh.retiresAt) || Zh.push(Oh), Zh.map((bh => `${hh}: ${bh}`))
    }
    const Oh = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function vh(hh) {
      return void 0 === hh || /(Z|[+-]\d\d:\d\d)$/.test(hh) && !Number.isNaN(Date.parse(hh))
    }

    function Zh(hh, bh) {
      return void 0 === bh || void 0 !== hh.retiresAt && Date.parse(hh.retiresAt) <= Date.parse(bh) ? hh : {
        ...hh,
        retiresAt: bh
      }
    }
    const Rh = function(hh) {
        var bh, Bh, Rh, nh, oh;
        const Wh = null !== (bh = hh.counters) && void 0 !== bh ? bh : {},
          Th = function(hh) {
            const bh = [],
              Bh = hh.scope === xh.qb;
            (0, xh.xb)(hh.scope) || bh.push(`scope must match ${xh.k} and not be a prototype key`), Bh !== (hh.games === xh.G) ? bh.push(`games is "${xh.G}" exactly for the ${xh.qb} set`) : 0 === hh.games.length && bh.push("games must list at least one analytics id"), Number.isNaN(Date.parse(hh.launchedAt)) && bh.push("launchedAt must be an ISO date"), vh(hh.retiresAt) || bh.push(Oh), void 0 === hh.killsPerVictim || Number.isInteger(hh.killsPerVictim) && hh.killsPerVictim > 0 || bh.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Vh = null
            } = hh;
            null === Vh || Number.isInteger(Vh) && Vh > 0 || bh.push("seedVersion must be a positive integer");
            for (const kh in hh.counters) {
              (0, xh.xb)(kh) || bh.push(`counter ${kh} must match ${xh.k} and not be a prototype key`);
              const {
                kind: Vh = "sum",
                mirrorsStat: Oh,
                mirrorsMatch: vh,
                maxPerMinute: Zh,
                burstMinutes: Rh,
                counts: nh,
                skipsCreative: oh,
                showsMaxPerMinute: Wh
              } = hh.counters[kh];
              oh && !Bh && bh.push(`counter ${kh}: only the ${xh.qb} set's counters skip creative (achievementsPlugin)`), "derived" !== Vh || Bh && xh.J.includes(kh) || bh.push(`counter ${kh}: only the ${xh.qb} set has derived counters, named ${xh.J.join(", ")}`), void 0 === Oh || !Bh && "derived" !== Vh && 0 !== Oh.length || bh.push(`counter ${kh}: only a game set's stored counters mirror a stat`), void 0 === vh || !Bh && "sum" === Vh && "won" === vh === ("matchResults" === nh) || bh.push(`counter ${kh}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Zh ? Bh && "sum" === Vh : "sum" !== Vh || !(Number.isInteger(Zh) && Zh > 0)) && bh.push(`counter ${kh}: the ${xh.qb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Rh || void 0 !== Zh && Number.isInteger(Rh) && Rh >= 1 || bh.push(`counter ${kh}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), Wh && void 0 === Zh && bh.push(`counter ${kh}: only a counter with a maxPerMinute shows it`), void 0 !== nh && "sum" !== Vh && bh.push(`counter ${kh}: only a "sum" counter counts events`)
            }
            return bh
          }(hh),
          Hh = null !== (Bh = hh.reward) && void 0 !== Bh ? Bh : null,
          th = Hh && function(hh, bh) {
            return !bh && xh.z.includes(hh.currency) && xh.g.every((bh => {
              var Bh;
              return Vh(null === (Bh = hh.byDifficulty) || void 0 === Bh ? void 0 : Bh[bh])
            }))
          }(Hh, hh.scope === xh.qb) ? Hh : null;
        null !== Hh && null === th && Th.push(`reward: only a game set pays one, in a known currency, an integer 1-${xh.x} for each difficulty`);
        const fh = vh(hh.retiresAt) ? hh.retiresAt : void 0,
          Xh = {};
        for (const xh in hh.achievements) {
          const bh = kh(xh, hh.achievements[xh], Wh, null !== Hh);
          0 === bh.length && (Xh[xh] = Zh(hh.achievements[xh], fh)), Th.push(...bh)
        }
        if (Th.length > 0) {
          const bh = `Invalid achievement set "${hh.scope}":\n${Th.join("\n")}`;
          0, console.error(bh)
        }
        return {
          scope: hh.scope,
          games: hh.games,
          earnIn: null !== (Rh = hh.earnIn) && void 0 !== Rh ? Rh : "publicLobbies",
          seedVersion: null !== (nh = hh.seedVersion) && void 0 !== nh ? nh : null,
          killsPerVictim: null !== (oh = hh.killsPerVictim) && void 0 !== oh ? oh : 3,
          reward: th,
          launchedAt: hh.launchedAt,
          counters: Wh,
          achievements: Xh
        }
      }({
        scope: xh.qb,
        games: xh.G,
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
      nh = [{
        set: Rh
      }],
      oh = nh.map((hh => {
        let {
          set: bh
        } = hh;
        return bh.scope
      }));

    function Wh(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Vh = null === (Bh = nh.find((bh => bh.set.scope === hh))) || void 0 === Bh ? void 0 : Bh.set;
      return void 0 !== Vh && Object.hasOwn("achievement" === xh ? Vh.achievements : Vh.counters, bh)
    }
  },
  42555: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Oh,
      h: () => Zh,
      i: () => kh
    });
    var xh = Bh(2038),
      Vh = Bh(5052);

    function kh(hh) {
      return null !== function(hh) {
        return (0, xh.e)(hh)
      }(hh)
    }

    function Oh(hh, bh) {
      return kh(bh) ? (0, Vh.mb)(hh) : 0
    }

    function vh(hh, bh, Bh) {
      return null !== bh || Oh(hh, Bh) > 0
    }

    function Zh(hh) {
      let bh = null;
      for (const {
          startsAtMs: Bh,
          endsAtMs: Vh
        }
        of xh.m)
        for (const xh of [Bh, Vh]) xh > hh && (null === bh || xh < bh) && (bh = xh);
      return bh
    }
  },
  42542: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      e: () => Zh
    });
    var xh = Bh(5049),
      Vh = Bh(5052),
      kh = Bh(42551),
      Oh = Bh(42555);
    class vh {
      constructor(hh) {
        this.sets = hh, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const bh = hh.filter((hh => hh.games === Vh.G));
        if (1 !== bh.length) throw new Error(`Expected one global achievement set, got ${bh.length}`);
        this.globalSet = bh[0];
        for (const Bh of hh) this.add(Bh);
        for (const Bh of this.setsByGame.values()) Bh.sort(((hh, bh) => hh.games.length - bh.games.length))
      }
      add(hh) {
        if (this.setByScope.has(hh.scope) || (0, xh.m)(hh.scope)) throw new Error(`Achievement set scope ${hh.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(hh.scope, hh), hh.games !== Vh.G)
          for (const Bh of hh.games) {
            var bh;
            const xh = null !== (bh = this.setsByGame.get(Bh)) && void 0 !== bh ? bh : [];
            xh.push(hh), this.setsByGame.set(Bh, xh)
          }
      }
      getAchievementSet(hh) {
        var bh;
        return null !== (bh = this.setByScope.get(hh)) && void 0 !== bh ? bh : null
      }
      getAchievementSetsForGame(hh) {
        var bh;
        return null !== (bh = this.setsByGame.get(hh)) && void 0 !== bh ? bh : []
      }
      getModeKey(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = this.getAchievementSetsForGame(hh)[0]) || void 0 === Bh ? void 0 : Bh.scope) && void 0 !== bh ? bh : hh
      }
      getDefinition(hh) {
        const bh = (0, xh.q)(hh),
          Bh = bh && this.getAchievementSet(bh.scope);
        return Bh && Object.hasOwn(Bh.achievements, bh.name) ? Bh.achievements[bh.name] : null
      }
      getReward(hh) {
        const bh = (0, xh.q)(hh),
          Bh = bh && this.getAchievementSet(bh.scope);
        return Bh ? (0, Vh.bb)(Bh, bh.name) : null
      }
      givesClaimAt(hh, bh) {
        const Bh = this.getDefinition(hh);
        return null !== Bh && (0, Oh.c)(Bh, this.getReward(hh), bh)
      }
      isClaimableIn(hh, bh) {
        var Bh;
        if (null === this.getReward(hh)) return !0;
        const Vh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.scope;
        return void 0 !== Vh && bh.includes(Vh)
      }
      getKnownKeys(hh) {
        return hh.filter((hh => null !== this.getDefinition(hh)))
      }
    }
    const Zh = new vh(kh.c.map((hh => {
      let {
        set: bh
      } = hh;
      return bh
    })).sort(((hh, bh) => Number(bh.games === Vh.G) - Number(hh.games === Vh.G) || (hh.scope < bh.scope ? -1 : hh.scope > bh.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);