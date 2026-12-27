export const id = 316;
export const ids = [316];
export const modules = {
  42582: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      g: () => CZ,
      k: () => IZ
    });
    var aZ = QZ(4775);

    function sZ(ZZ) {
      return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
    }

    function GZ(ZZ, fZ, QZ, GZ) {
      const rZ = (0, aZ.Ab)(fZ);
      return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`progress counter "${fZ.progress.counter}" is not declared`), (0, aZ.xb)(fZ.progress.target, aZ.I) || rZ.push(`progress target must be an integer ${aZ.I}-${aZ.r}`)), void 0 === fZ.xp || Number.isInteger(fZ.xp) && fZ.xp > 0 && fZ.xp <= aZ.B || rZ.push(`xp must be an integer 1-${aZ.B}`), void 0 === fZ.category || aZ.c.includes(fZ.category) || rZ.push(`category must be one of ${aZ.c.join(", ")}`), void 0 !== fZ.addedAt && Number.isNaN(Date.parse(fZ.addedAt)) && rZ.push("addedAt must be an ISO date"), yZ(fZ.retiresAt) || rZ.push(pZ), rZ.map((fZ => `${ZZ}: ${fZ}`))
    }
    const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function yZ(ZZ) {
      return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
    }

    function rZ(ZZ, fZ) {
      return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
        ...ZZ,
        retiresAt: fZ
      }
    }
    const NZ = function(ZZ) {
        var fZ, QZ, NZ, gZ, IZ;
        const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
          KZ = function(ZZ) {
            const fZ = [],
              QZ = ZZ.scope === aZ.pb;
            (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ZZ.launchedAt)) && fZ.push("launchedAt must be an ISO date"), yZ(ZZ.retiresAt) || fZ.push(pZ), void 0 === ZZ.killsPerVictim || Number.isInteger(ZZ.killsPerVictim) && ZZ.killsPerVictim > 0 || fZ.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: sZ = null
            } = ZZ;
            null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
            for (const GZ in ZZ.counters) {
              (0, aZ.tb)(GZ) || fZ.push(`counter ${GZ} must match ${aZ.j} and not be a prototype key`);
              const {
                kind: sZ = "sum",
                mirrorsStat: pZ,
                mirrorsMatch: yZ,
                maxPerMinute: rZ,
                burstMinutes: NZ,
                counts: gZ,
                skipsCreative: IZ,
                showsMaxPerMinute: CZ
              } = ZZ.counters[GZ];
              IZ && !QZ && fZ.push(`counter ${GZ}: only the ${aZ.pb} set's counters skip creative (achievementsPlugin)`), "derived" !== sZ || QZ && aZ.G.includes(GZ) || fZ.push(`counter ${GZ}: only the ${aZ.pb} set has derived counters, named ${aZ.G.join(", ")}`), void 0 === pZ || !QZ && "derived" !== sZ && 0 !== pZ.length || fZ.push(`counter ${GZ}: only a game set's stored counters mirror a stat`), void 0 === yZ || !QZ && "sum" === sZ && "won" === yZ === ("matchResults" === gZ) || fZ.push(`counter ${GZ}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === rZ ? QZ && "sum" === sZ : "sum" !== sZ || !(Number.isInteger(rZ) && rZ > 0)) && fZ.push(`counter ${GZ}: the ${aZ.pb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === NZ || void 0 !== rZ && Number.isInteger(NZ) && NZ >= 1 || fZ.push(`counter ${GZ}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), CZ && void 0 === rZ && fZ.push(`counter ${GZ}: only a counter with a maxPerMinute shows it`), void 0 !== gZ && "sum" !== sZ && fZ.push(`counter ${GZ}: only a "sum" counter counts events`)
            }
            return fZ
          }(ZZ),
          vZ = null !== (QZ = ZZ.reward) && void 0 !== QZ ? QZ : null,
          uZ = vZ && function(ZZ, fZ) {
            return !fZ && aZ.y.includes(ZZ.currency) && aZ.f.every((fZ => {
              var QZ;
              return sZ(null === (QZ = ZZ.byDifficulty) || void 0 === QZ ? void 0 : QZ[fZ])
            }))
          }(vZ, ZZ.scope === aZ.pb) ? vZ : null;
        null !== vZ && null === uZ && KZ.push(`reward: only a game set pays one, in a known currency, an integer 1-${aZ.v} for each difficulty`);
        const qZ = yZ(ZZ.retiresAt) ? ZZ.retiresAt : void 0,
          zZ = {};
        for (const aZ in ZZ.achievements) {
          const fZ = GZ(aZ, ZZ.achievements[aZ], CZ, null !== vZ);
          0 === fZ.length && (zZ[aZ] = rZ(ZZ.achievements[aZ], qZ)), KZ.push(...fZ)
        }
        if (KZ.length > 0) {
          const fZ = `Invalid achievement set "${ZZ.scope}":\n${KZ.join("\n")}`;
          0, console.error(fZ)
        }
        return {
          scope: ZZ.scope,
          games: ZZ.games,
          earnIn: null !== (NZ = ZZ.earnIn) && void 0 !== NZ ? NZ : "publicLobbies",
          seedVersion: null !== (gZ = ZZ.seedVersion) && void 0 !== gZ ? gZ : null,
          killsPerVictim: null !== (IZ = ZZ.killsPerVictim) && void 0 !== IZ ? IZ : 3,
          reward: uZ,
          launchedAt: ZZ.launchedAt,
          counters: CZ,
          achievements: zZ
        }
      }({
        scope: aZ.pb,
        games: aZ.D,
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
      gZ = [{
        set: NZ
      }],
      IZ = gZ.map((ZZ => {
        let {
          set: fZ
        } = ZZ;
        return fZ.scope
      }));

    function CZ(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const sZ = null === (QZ = gZ.find((fZ => fZ.set.scope === ZZ))) || void 0 === QZ ? void 0 : QZ.set;
      return void 0 !== sZ && Object.hasOwn("achievement" === aZ ? sZ.achievements : sZ.counters, fZ)
    }
  },
  42589: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      h: () => pZ,
      i: () => rZ,
      l: () => GZ
    });
    var aZ = QZ(2023),
      sZ = QZ(4775);

    function GZ(ZZ) {
      return null !== function(ZZ) {
        return (0, aZ.e)(ZZ)
      }(ZZ)
    }

    function pZ(ZZ, fZ) {
      return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
    }

    function yZ(ZZ, fZ, QZ) {
      return null !== fZ || pZ(ZZ, QZ) > 0
    }

    function rZ(ZZ) {
      let fZ = null;
      for (const {
          startsAtMs: QZ,
          endsAtMs: sZ
        }
        of aZ.l)
        for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
      return fZ
    }
  },
  42574: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      e: () => rZ
    });
    var aZ = QZ(4768),
      sZ = QZ(4775),
      GZ = QZ(42582),
      pZ = QZ(42589);
    class yZ {
      constructor(ZZ) {
        this.sets = ZZ, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const fZ = ZZ.filter((ZZ => ZZ.games === sZ.D));
        if (1 !== fZ.length) throw new Error(`Expected one global achievement set, got ${fZ.length}`);
        this.globalSet = fZ[0];
        for (const QZ of ZZ) this.add(QZ);
        for (const QZ of this.setsByGame.values()) QZ.sort(((ZZ, fZ) => ZZ.games.length - fZ.games.length))
      }
      add(ZZ) {
        if (this.setByScope.has(ZZ.scope) || (0, aZ.f)(ZZ.scope)) throw new Error(`Achievement set scope ${ZZ.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ZZ.scope, ZZ), ZZ.games !== sZ.D)
          for (const QZ of ZZ.games) {
            var fZ;
            const aZ = null !== (fZ = this.setsByGame.get(QZ)) && void 0 !== fZ ? fZ : [];
            aZ.push(ZZ), this.setsByGame.set(QZ, aZ)
          }
      }
      getAchievementSet(ZZ) {
        var fZ;
        return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
      }
      getAchievementSetsForGame(ZZ) {
        var fZ;
        return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
      }
      getModeKey(ZZ) {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
      }
      getDefinition(ZZ) {
        const fZ = (0, aZ.i)(ZZ),
          QZ = fZ && this.getAchievementSet(fZ.scope);
        return QZ && Object.hasOwn(QZ.achievements, fZ.name) ? QZ.achievements[fZ.name] : null
      }
      getReward(ZZ) {
        const fZ = (0, aZ.i)(ZZ),
          QZ = fZ && this.getAchievementSet(fZ.scope);
        return QZ ? (0, sZ.cb)(QZ, fZ.name) : null
      }
      givesClaimAt(ZZ, fZ) {
        const QZ = this.getDefinition(ZZ);
        return null !== QZ && (0, pZ.d)(QZ, this.getReward(ZZ), fZ)
      }
      isClaimableIn(ZZ, fZ) {
        var QZ;
        if (null === this.getReward(ZZ)) return !0;
        const sZ = null === (QZ = (0, aZ.i)(ZZ)) || void 0 === QZ ? void 0 : QZ.scope;
        return void 0 !== sZ && fZ.includes(sZ)
      }
      getKnownKeys(ZZ) {
        return ZZ.filter((ZZ => null !== this.getDefinition(ZZ)))
      }
    }
    const rZ = new yZ(GZ.d.map((ZZ => {
      let {
        set: fZ
      } = ZZ;
      return fZ
    })).sort(((ZZ, fZ) => Number(fZ.games === sZ.D) - Number(ZZ.games === sZ.D) || (ZZ.scope < fZ.scope ? -1 : ZZ.scope > fZ.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);