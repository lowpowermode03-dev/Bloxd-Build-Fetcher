export const id = 315;
export const ids = [315];
export const modules = {
  42044: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Pi,
      f: () => Si
    });
    var ei = Ui(4729);

    function Ri(ii) {
      return Number.isInteger(ii) && ii > 0 && ii <= ei.t
    }

    function Wi(ii, ui, Ui, Wi) {
      const Gi = (0, ei.ub)(ui);
      return void 0 === ui.reward || Wi && Ri(ui.reward) || Gi.push(`reward must be an integer 1-${ei.t}, in a set with a reward`), (0, ei.qb)(ii) || Gi.push(`id must match ${ei.f} and not be a prototype key`), ui.progress && (Object.hasOwn(Ui, ui.progress.counter) || Gi.push(`progress counter "${ui.progress.counter}" is not declared`), (0, ei.sb)(ui.progress.target, ei.J) || Gi.push(`progress target must be an integer ${ei.J}-${ei.p}`)), void 0 === ui.xp || Number.isInteger(ui.xp) && ui.xp > 0 && ui.xp <= ei.z || Gi.push(`xp must be an integer 1-${ei.z}`), void 0 === ui.category || ei.c.includes(ui.category) || Gi.push(`category must be one of ${ei.c.join(", ")}`), void 0 !== ui.addedAt && Number.isNaN(Date.parse(ui.addedAt)) && Gi.push("addedAt must be an ISO date"), li(ui.retiresAt) || Gi.push(mi), Gi.map((ui => `${ii}: ${ui}`))
    }
    const mi = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function li(ii) {
      return void 0 === ii || /(Z|[+-]\d\d:\d\d)$/.test(ii) && !Number.isNaN(Date.parse(ii))
    }

    function Gi(ii, ui) {
      return void 0 === ui || void 0 !== ii.retiresAt && Date.parse(ii.retiresAt) <= Date.parse(ui) ? ii : {
        ...ii,
        retiresAt: ui
      }
    }
    const Ii = function(ii) {
        var ui, Ui, Ii, vi, Si;
        const Pi = null !== (ui = ii.counters) && void 0 !== ui ? ui : {},
          Di = function(ii) {
            const ui = [],
              Ui = ii.scope === ei.mb;
            (0, ei.qb)(ii.scope) || ui.push(`scope must match ${ei.f} and not be a prototype key`), Ui !== (ii.games === ei.C) ? ui.push(`games is "${ei.C}" exactly for the ${ei.mb} set`) : 0 === ii.games.length && ui.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ii.launchedAt)) && ui.push("launchedAt must be an ISO date"), li(ii.retiresAt) || ui.push(mi), void 0 === ii.killsPerVictim || Number.isInteger(ii.killsPerVictim) && ii.killsPerVictim > 0 || ui.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Ri = null
            } = ii;
            null === Ri || Number.isInteger(Ri) && Ri > 0 || ui.push("seedVersion must be a positive integer");
            for (const Wi in ii.counters) {
              (0, ei.qb)(Wi) || ui.push(`counter ${Wi} must match ${ei.f} and not be a prototype key`);
              const {
                kind: Ri = "sum",
                mirrorsStat: mi,
                mirrorsMatch: li,
                maxPerMinute: Gi,
                burstMinutes: Ii,
                counts: vi,
                skipsCreative: Si,
                showsMaxPerMinute: Pi
              } = ii.counters[Wi];
              Si && !Ui && ui.push(`counter ${Wi}: only the ${ei.mb} set's counters skip creative (achievementsPlugin)`), "derived" !== Ri || Ui && ei.F.includes(Wi) || ui.push(`counter ${Wi}: only the ${ei.mb} set has derived counters, named ${ei.F.join(", ")}`), void 0 === mi || !Ui && "derived" !== Ri && 0 !== mi.length || ui.push(`counter ${Wi}: only a game set's stored counters mirror a stat`), void 0 === li || !Ui && "sum" === Ri && "won" === li === ("matchResults" === vi) || ui.push(`counter ${Wi}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Gi ? Ui && "sum" === Ri : "sum" !== Ri || !(Number.isInteger(Gi) && Gi > 0)) && ui.push(`counter ${Wi}: the ${ei.mb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Ii || void 0 !== Gi && Number.isInteger(Ii) && Ii >= 1 || ui.push(`counter ${Wi}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), Pi && void 0 === Gi && ui.push(`counter ${Wi}: only a counter with a maxPerMinute shows it`), void 0 !== vi && "sum" !== Ri && ui.push(`counter ${Wi}: only a "sum" counter counts events`)
            }
            return ui
          }(ii),
          Zi = null !== (Ui = ii.reward) && void 0 !== Ui ? Ui : null,
          Xi = Zi && function(ii, ui) {
            return !ui && ei.v.includes(ii.currency) && ei.d.every((ui => {
              var Ui;
              return Ri(null === (Ui = ii.byDifficulty) || void 0 === Ui ? void 0 : Ui[ui])
            }))
          }(Zi, ii.scope === ei.mb) ? Zi : null;
        null !== Zi && null === Xi && Di.push(`reward: only a game set pays one, in a known currency, an integer 1-${ei.t} for each difficulty`);
        const Qi = li(ii.retiresAt) ? ii.retiresAt : void 0,
          zi = {};
        for (const ei in ii.achievements) {
          const ui = Wi(ei, ii.achievements[ei], Pi, null !== Zi);
          0 === ui.length && (zi[ei] = Gi(ii.achievements[ei], Qi)), Di.push(...ui)
        }
        if (Di.length > 0) {
          const ui = `Invalid achievement set "${ii.scope}":\n${Di.join("\n")}`;
          0, console.error(ui)
        }
        return {
          scope: ii.scope,
          games: ii.games,
          earnIn: null !== (Ii = ii.earnIn) && void 0 !== Ii ? Ii : "publicLobbies",
          seedVersion: null !== (vi = ii.seedVersion) && void 0 !== vi ? vi : null,
          killsPerVictim: null !== (Si = ii.killsPerVictim) && void 0 !== Si ? Si : 3,
          reward: Xi,
          launchedAt: ii.launchedAt,
          counters: Pi,
          achievements: zi
        }
      }({
        scope: ei.mb,
        games: ei.C,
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
      vi = [{
        set: Ii
      }],
      Si = vi.map((ii => {
        let {
          set: ui
        } = ii;
        return ui.scope
      }));

    function Pi(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Ri = null === (Ui = vi.find((ui => ui.set.scope === ii))) || void 0 === Ui ? void 0 : Ui.set;
      return void 0 !== Ri && Object.hasOwn("achievement" === ei ? Ri.achievements : Ri.counters, ui)
    }
  },
  42049: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      e: () => mi,
      g: () => Gi,
      j: () => Wi
    });
    var ei = Ui(2080),
      Ri = Ui(4729);

    function Wi(ii) {
      return null !== function(ii) {
        return (0, ei.f)(ii)
      }(ii)
    }

    function mi(ii, ui) {
      return Wi(ui) ? (0, Ri.fb)(ii) : 0
    }

    function li(ii, ui, Ui) {
      return null !== ui || mi(ii, Ui) > 0
    }

    function Gi(ii) {
      let ui = null;
      for (const {
          startsAtMs: Ui,
          endsAtMs: Ri
        }
        of ei.k)
        for (const ei of [Ui, Ri]) ei > ii && (null === ui || ei < ui) && (ui = ei);
      return ui
    }
  },
  42039: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      g: () => Gi
    });
    var ei = Ui(4724),
      Ri = Ui(4729),
      Wi = Ui(42044),
      mi = Ui(42049);
    class li {
      constructor(ii) {
        this.sets = ii, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const ui = ii.filter((ii => ii.games === Ri.C));
        if (1 !== ui.length) throw new Error(`Expected one global achievement set, got ${ui.length}`);
        this.globalSet = ui[0];
        for (const Ui of ii) this.add(Ui);
        for (const Ui of this.setsByGame.values()) Ui.sort(((ii, ui) => ii.games.length - ui.games.length))
      }
      add(ii) {
        if (this.setByScope.has(ii.scope) || (0, ei.g)(ii.scope)) throw new Error(`Achievement set scope ${ii.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ii.scope, ii), ii.games !== Ri.C)
          for (const Ui of ii.games) {
            var ui;
            const ei = null !== (ui = this.setsByGame.get(Ui)) && void 0 !== ui ? ui : [];
            ei.push(ii), this.setsByGame.set(Ui, ei)
          }
      }
      getAchievementSet(ii) {
        var ui;
        return null !== (ui = this.setByScope.get(ii)) && void 0 !== ui ? ui : null
      }
      getAchievementSetsForGame(ii) {
        var ui;
        return null !== (ui = this.setsByGame.get(ii)) && void 0 !== ui ? ui : []
      }
      getModeKey(ii) {
        var ui, Ui;
        return null !== (ui = null === (Ui = this.getAchievementSetsForGame(ii)[0]) || void 0 === Ui ? void 0 : Ui.scope) && void 0 !== ui ? ui : ii
      }
      getDefinition(ii) {
        const ui = (0, ei.k)(ii),
          Ui = ui && this.getAchievementSet(ui.scope);
        return Ui && Object.hasOwn(Ui.achievements, ui.name) ? Ui.achievements[ui.name] : null
      }
      getReward(ii) {
        const ui = (0, ei.k)(ii),
          Ui = ui && this.getAchievementSet(ui.scope);
        return Ui ? (0, Ri.Y)(Ui, ui.name) : null
      }
      givesClaimAt(ii, ui) {
        const Ui = this.getDefinition(ii);
        return null !== Ui && (0, mi.b)(Ui, this.getReward(ii), ui)
      }
      isClaimableIn(ii, ui) {
        var Ui;
        if (null === this.getReward(ii)) return !0;
        const Ri = null === (Ui = (0, ei.k)(ii)) || void 0 === Ui ? void 0 : Ui.scope;
        return void 0 !== Ri && ui.includes(Ri)
      }
      getKnownKeys(ii) {
        return ii.filter((ii => null !== this.getDefinition(ii)))
      }
    }
    const Gi = new li(Wi.b.map((ii => {
      let {
        set: ui
      } = ii;
      return ui
    })).sort(((ii, ui) => Number(ui.games === Ri.C) - Number(ii.games === Ri.C) || (ii.scope < ui.scope ? -1 : ii.scope > ui.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);