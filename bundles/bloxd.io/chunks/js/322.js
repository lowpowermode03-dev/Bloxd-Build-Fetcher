export const id = 322;
export const ids = [322];
export const modules = {
  42812: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => nC,
      h: () => NC,
      j: () => MC
    });
    var IC = zC(5305);

    function wC(CC) {
      return Number.isInteger(CC) && CC > 0 && CC <= IC.o
    }

    function cC(CC, FC) {
      return !FC && IC.q.includes(CC.currency) && IC.e.every((FC => {
        var zC;
        return wC(null === (zC = CC.byDifficulty) || void 0 === zC ? void 0 : zC[FC])
      }))
    }

    function gC(CC, FC, zC, cC) {
      const gC = (0, IC.pb)(FC);
      return void 0 === FC.reward || cC && wC(FC.reward) || gC.push(`reward must be an integer 1-${IC.o}, in a set with a reward`), (0, IC.ib)(CC) || gC.push(`id must match ${IC.f} and not be a prototype key`), FC.progress && (Object.hasOwn(zC, FC.progress.counter) || gC.push(`progress counter "${FC.progress.counter}" is not declared`), (0, IC.lb)(FC.progress.target, IC.z) || gC.push(`progress target must be an integer ${IC.z}-${IC.k}`)), void 0 === FC.xp || Number.isInteger(FC.xp) && FC.xp > 0 && FC.xp <= IC.r || gC.push(`xp must be an integer 1-${IC.r}`), void 0 === FC.category || IC.d.includes(FC.category) || gC.push(`category must be one of ${IC.d.join(", ")}`), void 0 !== FC.addedAt && Number.isNaN(Date.parse(FC.addedAt)) && gC.push("addedAt must be an ISO date"), kC(FC.retiresAt) || gC.push(yC), gC.map((FC => `${CC}: ${FC}`))
    }
    const yC = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function kC(CC) {
      return void 0 === CC || /(Z|[+-]\d\d:\d\d)$/.test(CC) && !Number.isNaN(Date.parse(CC))
    }

    function GC(CC, FC) {
      return void 0 === FC || void 0 !== CC.retiresAt && Date.parse(CC.retiresAt) <= Date.parse(FC) ? CC : {
        ...CC,
        retiresAt: FC
      }
    }

    function vC(CC) {
      const FC = [],
        zC = CC.scope === IC.db;
      (0, IC.ib)(CC.scope) || FC.push(`scope must match ${IC.f} and not be a prototype key`), zC !== (CC.games === IC.t) ? FC.push(`games is "${IC.t}" exactly for the ${IC.db} set`) : 0 === CC.games.length && FC.push("games must list at least one analytics id"), Number.isNaN(Date.parse(CC.launchedAt)) && FC.push("launchedAt must be an ISO date"), kC(CC.retiresAt) || FC.push(yC), void 0 === CC.killsPerVictim || Number.isInteger(CC.killsPerVictim) && CC.killsPerVictim > 0 || FC.push("killsPerVictim must be a positive integer");
      const {
        seedVersion: wC = null
      } = CC;
      null === wC || Number.isInteger(wC) && wC > 0 || FC.push("seedVersion must be a positive integer");
      for (const cC in CC.counters) {
        (0, IC.ib)(cC) || FC.push(`counter ${cC} must match ${IC.f} and not be a prototype key`);
        const {
          kind: wC = "sum",
          mirrorsStat: gC,
          mirrorsMatch: yC,
          maxPerMinute: kC,
          burstMinutes: GC,
          counts: vC,
          skipsCreative: pC,
          showsMaxPerMinute: nC
        } = CC.counters[cC];
        pC && !zC && FC.push(`counter ${cC}: only the ${IC.db} set's counters skip creative (achievementsPlugin)`), "derived" !== wC || zC && IC.w.includes(cC) || FC.push(`counter ${cC}: only the ${IC.db} set has derived counters, named ${IC.w.join(", ")}`), void 0 === gC || !zC && "derived" !== wC && 0 !== gC.length || FC.push(`counter ${cC}: only a game set's stored counters mirror a stat`), void 0 === yC || !zC && "sum" === wC && "won" === yC === ("matchResults" === vC) || FC.push(`counter ${cC}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === kC ? zC && "sum" === wC : "sum" !== wC || !(Number.isInteger(kC) && kC > 0)) && FC.push(`counter ${cC}: the ${IC.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === GC || void 0 !== kC && Number.isInteger(GC) && GC >= 1 || FC.push(`counter ${cC}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), nC && void 0 === kC && FC.push(`counter ${cC}: only a counter with a maxPerMinute shows it`), void 0 !== vC && "sum" !== wC && FC.push(`counter ${cC}: only a "sum" counter counts events`)
      }
      return FC
    }
    const pC = function(CC) {
        var FC, zC, wC, yC, pC;
        const nC = null !== (FC = CC.counters) && void 0 !== FC ? FC : {},
          MC = vC(CC),
          NC = null !== (zC = CC.reward) && void 0 !== zC ? zC : null,
          iC = NC && cC(NC, CC.scope === IC.db) ? NC : null;
        null !== NC && null === iC && MC.push(`reward: only a game set pays one, in a known currency, an integer 1-${IC.o} for each difficulty`);
        const tC = kC(CC.retiresAt) ? CC.retiresAt : void 0,
          JC = {};
        for (const IC in CC.achievements) {
          const FC = gC(IC, CC.achievements[IC], nC, null !== NC);
          0 === FC.length && (JC[IC] = GC(CC.achievements[IC], tC)), MC.push(...FC)
        }
        if (MC.length > 0) {
          const FC = `Invalid achievement set "${CC.scope}":\n${MC.join("\n")}`;
          0, console.error(FC)
        }
        return {
          scope: CC.scope,
          games: CC.games,
          earnIn: null !== (wC = CC.earnIn) && void 0 !== wC ? wC : "publicLobbies",
          seedVersion: null !== (yC = CC.seedVersion) && void 0 !== yC ? yC : null,
          killsPerVictim: null !== (pC = CC.killsPerVictim) && void 0 !== pC ? pC : 3,
          reward: iC,
          launchedAt: CC.launchedAt,
          counters: nC,
          achievements: JC
        }
      }({
        scope: IC.db,
        games: IC.t,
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
      nC = [{
        set: pC
      }],
      MC = nC.map((CC => {
        let {
          set: FC
        } = CC;
        return FC.scope
      }));

    function NC(CC, FC) {
      var zC;
      let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const wC = null === (zC = nC.find((FC => FC.set.scope === CC))) || void 0 === zC ? void 0 : zC.set;
      return void 0 !== wC && Object.hasOwn("achievement" === IC ? wC.achievements : wC.counters, FC)
    }
  },
  42818: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      d: () => yC,
      h: () => GC,
      i: () => gC
    });
    var IC = zC(2141),
      wC = zC(5305);

    function cC(CC) {
      return (0, IC.i)(CC)
    }

    function gC(CC) {
      return null !== cC(CC)
    }

    function yC(CC, FC) {
      return gC(FC) ? (0, wC.X)(CC) : 0
    }

    function kC(CC, FC, zC) {
      return null !== FC || yC(CC, zC) > 0
    }

    function GC(CC) {
      let FC = null;
      for (const {
          startsAtMs: zC,
          endsAtMs: wC
        }
        of IC.q)
        for (const IC of [zC, wC]) IC > CC && (null === FC || IC < FC) && (FC = IC);
      return FC
    }
  },
  42808: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      e: () => kC
    });
    var IC = zC(5296),
      wC = zC(5305),
      cC = zC(42812),
      gC = zC(42818);
    class yC {
      constructor(CC) {
        this.sets = CC, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const FC = CC.filter((CC => CC.games === wC.t));
        if (1 !== FC.length) throw new Error(`Expected one global achievement set, got ${FC.length}`);
        this.globalSet = FC[0];
        for (const zC of CC) this.add(zC);
        for (const zC of this.setsByGame.values()) zC.sort(((CC, FC) => CC.games.length - FC.games.length))
      }
      add(CC) {
        if (this.setByScope.has(CC.scope) || (0, IC.g)(CC.scope)) throw new Error(`Achievement set scope ${CC.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(CC.scope, CC), CC.games !== wC.t)
          for (const zC of CC.games) {
            var FC;
            const IC = null !== (FC = this.setsByGame.get(zC)) && void 0 !== FC ? FC : [];
            IC.push(CC), this.setsByGame.set(zC, IC)
          }
      }
      getAchievementSet(CC) {
        var FC;
        return null !== (FC = this.setByScope.get(CC)) && void 0 !== FC ? FC : null
      }
      getAchievementSetsForGame(CC) {
        var FC;
        return null !== (FC = this.setsByGame.get(CC)) && void 0 !== FC ? FC : []
      }
      getModeKey(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = this.getAchievementSetsForGame(CC)[0]) || void 0 === zC ? void 0 : zC.scope) && void 0 !== FC ? FC : CC
      }
      getDefinition(CC) {
        const FC = (0, IC.h)(CC),
          zC = FC && this.getAchievementSet(FC.scope);
        return zC && Object.hasOwn(zC.achievements, FC.name) ? zC.achievements[FC.name] : null
      }
      getReward(CC) {
        const FC = (0, IC.h)(CC),
          zC = FC && this.getAchievementSet(FC.scope);
        return zC ? (0, wC.S)(zC, FC.name) : null
      }
      givesClaimAt(CC, FC) {
        const zC = this.getDefinition(CC);
        return null !== zC && (0, gC.c)(zC, this.getReward(CC), FC)
      }
      isClaimableIn(CC, FC) {
        var zC;
        if (null === this.getReward(CC)) return !0;
        const wC = null === (zC = (0, IC.h)(CC)) || void 0 === zC ? void 0 : zC.scope;
        return void 0 !== wC && FC.includes(wC)
      }
      getKnownKeys(CC) {
        return CC.filter((CC => null !== this.getDefinition(CC)))
      }
    }
    const kC = new yC(cC.e.map((CC => {
      let {
        set: FC
      } = CC;
      return FC
    })).sort(((CC, FC) => Number(FC.games === wC.t) - Number(CC.games === wC.t) || (CC.scope < FC.scope ? -1 : CC.scope > FC.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);