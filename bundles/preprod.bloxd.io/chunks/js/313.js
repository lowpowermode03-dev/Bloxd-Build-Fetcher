export const id = 313;
export const ids = [313];
export const modules = {
  41945: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      g: () => MV,
      k: () => XV
    });
    var kV = FV(4500);

    function iV(VV) {
      return Number.isInteger(VV) && VV > 0 && VV <= kV.m
    }

    function lV(VV, GV, FV, lV) {
      const yV = (0, kV.gb)(GV);
      return void 0 === GV.reward || lV && iV(GV.reward) || yV.push(`reward must be an integer 1-${kV.m}, in a set with a reward`), (0, kV.ab)(VV) || yV.push(`id must match ${kV.f} and not be a prototype key`), GV.progress && (Object.hasOwn(FV, GV.progress.counter) || yV.push(`progress counter "${GV.progress.counter}" is not declared`), (0, kV.eb)(GV.progress.target, kV.y) || yV.push(`progress target must be an integer ${kV.y}-${kV.k}`)), void 0 === GV.xp || Number.isInteger(GV.xp) && GV.xp > 0 && GV.xp <= kV.q || yV.push(`xp must be an integer 1-${kV.q}`), void 0 === GV.category || kV.b.includes(GV.category) || yV.push(`category must be one of ${kV.b.join(", ")}`), void 0 !== GV.addedAt && Number.isNaN(Date.parse(GV.addedAt)) && yV.push("addedAt must be an ISO date"), KV(GV.retiresAt) || yV.push(fV), yV.map((GV => `${VV}: ${GV}`))
    }
    const fV = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function KV(VV) {
      return void 0 === VV || /(Z|[+-]\d\d:\d\d)$/.test(VV) && !Number.isNaN(Date.parse(VV))
    }

    function yV(VV, GV) {
      return void 0 === GV || void 0 !== VV.retiresAt && Date.parse(VV.retiresAt) <= Date.parse(GV) ? VV : {
        ...VV,
        retiresAt: GV
      }
    }
    const IV = function(VV) {
        var GV, FV, IV, dV, XV;
        const MV = null !== (GV = VV.counters) && void 0 !== GV ? GV : {},
          LV = function(VV) {
            const GV = [],
              FV = VV.scope === kV.V;
            (0, kV.ab)(VV.scope) || GV.push(`scope must match ${kV.f} and not be a prototype key`), FV !== (VV.games === kV.s) ? GV.push(`games is "${kV.s}" exactly for the ${kV.V} set`) : 0 === VV.games.length && GV.push("games must list at least one analytics id"), Number.isNaN(Date.parse(VV.launchedAt)) && GV.push("launchedAt must be an ISO date"), KV(VV.retiresAt) || GV.push(fV), void 0 === VV.killsPerVictim || Number.isInteger(VV.killsPerVictim) && VV.killsPerVictim > 0 || GV.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: iV = null
            } = VV;
            null === iV || Number.isInteger(iV) && iV > 0 || GV.push("seedVersion must be a positive integer");
            for (const lV in VV.counters) {
              (0, kV.ab)(lV) || GV.push(`counter ${lV} must match ${kV.f} and not be a prototype key`);
              const {
                kind: iV = "sum",
                mirrorsStat: fV,
                mirrorsMatch: KV,
                maxPerMinute: yV,
                burstMinutes: IV,
                counts: dV,
                skipsCreative: XV,
                showsMaxPerMinute: MV
              } = VV.counters[lV];
              XV && !FV && GV.push(`counter ${lV}: only the ${kV.V} set's counters skip creative (achievementsPlugin)`), "derived" !== iV || FV && kV.w.includes(lV) || GV.push(`counter ${lV}: only the ${kV.V} set has derived counters, named ${kV.w.join(", ")}`), void 0 === fV || !FV && "derived" !== iV && 0 !== fV.length || GV.push(`counter ${lV}: only a game set's stored counters mirror a stat`), void 0 === KV || !FV && "sum" === iV && "won" === KV === ("matchResults" === dV) || GV.push(`counter ${lV}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === yV ? FV && "sum" === iV : "sum" !== iV || !(Number.isInteger(yV) && yV > 0)) && GV.push(`counter ${lV}: the ${kV.V} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === IV || void 0 !== yV && Number.isInteger(IV) && IV >= 1 || GV.push(`counter ${lV}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), MV && void 0 === yV && GV.push(`counter ${lV}: only a counter with a maxPerMinute shows it`), void 0 !== dV && "sum" !== iV && GV.push(`counter ${lV}: only a "sum" counter counts events`)
            }
            return GV
          }(VV),
          jV = null !== (FV = VV.reward) && void 0 !== FV ? FV : null,
          RV = jV && function(VV, GV) {
            return !GV && kV.n.includes(VV.currency) && kV.e.every((GV => {
              var FV;
              return iV(null === (FV = VV.byDifficulty) || void 0 === FV ? void 0 : FV[GV])
            }))
          }(jV, VV.scope === kV.V) ? jV : null;
        null !== jV && null === RV && LV.push(`reward: only a game set pays one, in a known currency, an integer 1-${kV.m} for each difficulty`);
        const eV = KV(VV.retiresAt) ? VV.retiresAt : void 0,
          gV = {};
        for (const kV in VV.achievements) {
          const GV = lV(kV, VV.achievements[kV], MV, null !== jV);
          0 === GV.length && (gV[kV] = yV(VV.achievements[kV], eV)), LV.push(...GV)
        }
        if (LV.length > 0) {
          const GV = `Invalid achievement set "${VV.scope}":\n${LV.join("\n")}`;
          0, console.error(GV)
        }
        return {
          scope: VV.scope,
          games: VV.games,
          earnIn: null !== (IV = VV.earnIn) && void 0 !== IV ? IV : "publicLobbies",
          seedVersion: null !== (dV = VV.seedVersion) && void 0 !== dV ? dV : null,
          killsPerVictim: null !== (XV = VV.killsPerVictim) && void 0 !== XV ? XV : 3,
          reward: RV,
          launchedAt: VV.launchedAt,
          counters: MV,
          achievements: gV
        }
      }({
        scope: kV.V,
        games: kV.s,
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
      dV = [{
        set: IV
      }],
      XV = dV.map((VV => {
        let {
          set: GV
        } = VV;
        return GV.scope
      }));

    function MV(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const iV = null === (FV = dV.find((GV => GV.set.scope === VV))) || void 0 === FV ? void 0 : FV.set;
      return void 0 !== iV && Object.hasOwn("achievement" === kV ? iV.achievements : iV.counters, GV)
    }
  },
  41952: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => yV,
      o: () => lV
    });
    var kV = FV(2110),
      iV = FV(4500);

    function lV(VV) {
      return null !== function(VV) {
        return (0, kV.f)(VV)
      }(VV)
    }

    function fV(VV, GV) {
      return lV(GV) ? (0, iV.Q)(VV) : 0
    }

    function KV(VV, GV, FV) {
      return null !== GV || fV(VV, FV) > 0
    }

    function yV(VV) {
      let GV = null;
      for (const {
          startsAtMs: FV,
          endsAtMs: iV
        }
        of kV.n)
        for (const kV of [FV, iV]) kV > VV && (null === GV || kV < GV) && (GV = kV);
      return GV
    }
  },
  41940: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      e: () => yV
    });
    var kV = FV(4497),
      iV = FV(4500),
      lV = FV(41945),
      fV = FV(41952);
    class KV {
      constructor(VV) {
        this.sets = VV, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const GV = VV.filter((VV => VV.games === iV.s));
        if (1 !== GV.length) throw new Error(`Expected one global achievement set, got ${GV.length}`);
        this.globalSet = GV[0];
        for (const FV of VV) this.add(FV);
        for (const FV of this.setsByGame.values()) FV.sort(((VV, GV) => VV.games.length - GV.games.length))
      }
      add(VV) {
        if (this.setByScope.has(VV.scope) || (0, kV.j)(VV.scope)) throw new Error(`Achievement set scope ${VV.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(VV.scope, VV), VV.games !== iV.s)
          for (const FV of VV.games) {
            var GV;
            const kV = null !== (GV = this.setsByGame.get(FV)) && void 0 !== GV ? GV : [];
            kV.push(VV), this.setsByGame.set(FV, kV)
          }
      }
      getAchievementSet(VV) {
        var GV;
        return null !== (GV = this.setByScope.get(VV)) && void 0 !== GV ? GV : null
      }
      getAchievementSetsForGame(VV) {
        var GV;
        return null !== (GV = this.setsByGame.get(VV)) && void 0 !== GV ? GV : []
      }
      getModeKey(VV) {
        var GV, FV;
        return null !== (GV = null === (FV = this.getAchievementSetsForGame(VV)[0]) || void 0 === FV ? void 0 : FV.scope) && void 0 !== GV ? GV : VV
      }
      getDefinition(VV) {
        const GV = (0, kV.n)(VV),
          FV = GV && this.getAchievementSet(GV.scope);
        return FV && Object.hasOwn(FV.achievements, GV.name) ? FV.achievements[GV.name] : null
      }
      getReward(VV) {
        const GV = (0, kV.n)(VV),
          FV = GV && this.getAchievementSet(GV.scope);
        return FV ? (0, iV.L)(FV, GV.name) : null
      }
      givesClaimAt(VV, GV) {
        const FV = this.getDefinition(VV);
        return null !== FV && (0, fV.e)(FV, this.getReward(VV), GV)
      }
      isClaimableIn(VV, GV) {
        var FV;
        if (null === this.getReward(VV)) return !0;
        const iV = null === (FV = (0, kV.n)(VV)) || void 0 === FV ? void 0 : FV.scope;
        return void 0 !== iV && GV.includes(iV)
      }
      getKnownKeys(VV) {
        return VV.filter((VV => null !== this.getDefinition(VV)))
      }
    }
    const yV = new KV(lV.e.map((VV => {
      let {
        set: GV
      } = VV;
      return GV
    })).sort(((VV, GV) => Number(GV.games === iV.s) - Number(VV.games === iV.s) || (VV.scope < GV.scope ? -1 : VV.scope > GV.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);