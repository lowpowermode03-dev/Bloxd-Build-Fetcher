export const id = 314;
export const ids = [314];
export const modules = {
  42065: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      f: () => AF,
      g: () => rF
    });
    var EF = yF(4427);

    function VF(FF) {
      return Number.isInteger(FF) && FF > 0 && FF <= EF.u
    }

    function UF(FF, LF, yF, UF) {
      const uF = (0, EF.yb)(LF);
      return void 0 === LF.reward || UF && VF(LF.reward) || uF.push(`reward must be an integer 1-${EF.u}, in a set with a reward`), (0, EF.tb)(FF) || uF.push(`id must match ${EF.i} and not be a prototype key`), LF.progress && (Object.hasOwn(yF, LF.progress.counter) || uF.push(`progress counter "${LF.progress.counter}" is not declared`), (0, EF.ub)(LF.progress.target, EF.M) || uF.push(`progress target must be an integer ${EF.M}-${EF.q}`)), void 0 === LF.xp || Number.isInteger(LF.xp) && LF.xp > 0 && LF.xp <= EF.A || uF.push(`xp must be an integer 1-${EF.A}`), void 0 === LF.category || EF.d.includes(LF.category) || uF.push(`category must be one of ${EF.d.join(", ")}`), void 0 !== LF.addedAt && Number.isNaN(Date.parse(LF.addedAt)) && uF.push("addedAt must be an ISO date"), pF(LF.retiresAt) || uF.push(ZF), uF.map((LF => `${FF}: ${LF}`))
    }
    const ZF = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function pF(FF) {
      return void 0 === FF || /(Z|[+-]\d\d:\d\d)$/.test(FF) && !Number.isNaN(Date.parse(FF))
    }

    function uF(FF, LF) {
      return void 0 === LF || void 0 !== FF.retiresAt && Date.parse(FF.retiresAt) <= Date.parse(LF) ? FF : {
        ...FF,
        retiresAt: LF
      }
    }
    const HF = function(FF) {
        var LF, yF, HF, NF, rF;
        const AF = null !== (LF = FF.counters) && void 0 !== LF ? LF : {},
          CF = function(FF) {
            const LF = [],
              yF = FF.scope === EF.pb;
            (0, EF.tb)(FF.scope) || LF.push(`scope must match ${EF.i} and not be a prototype key`), yF !== (FF.games === EF.E) ? LF.push(`games is "${EF.E}" exactly for the ${EF.pb} set`) : 0 === FF.games.length && LF.push("games must list at least one analytics id"), Number.isNaN(Date.parse(FF.launchedAt)) && LF.push("launchedAt must be an ISO date"), pF(FF.retiresAt) || LF.push(ZF), void 0 === FF.killsPerVictim || Number.isInteger(FF.killsPerVictim) && FF.killsPerVictim > 0 || LF.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: VF = null
            } = FF;
            null === VF || Number.isInteger(VF) && VF > 0 || LF.push("seedVersion must be a positive integer");
            for (const UF in FF.counters) {
              (0, EF.tb)(UF) || LF.push(`counter ${UF} must match ${EF.i} and not be a prototype key`);
              const {
                kind: VF = "sum",
                mirrorsStat: ZF,
                mirrorsMatch: pF,
                maxPerMinute: uF,
                burstMinutes: HF,
                counts: NF,
                skipsCreative: rF,
                showsMaxPerMinute: AF
              } = FF.counters[UF];
              rF && !yF && LF.push(`counter ${UF}: only the ${EF.pb} set's counters skip creative (achievementsPlugin)`), "derived" !== VF || yF && EF.I.includes(UF) || LF.push(`counter ${UF}: only the ${EF.pb} set has derived counters, named ${EF.I.join(", ")}`), void 0 === ZF || !yF && "derived" !== VF && 0 !== ZF.length || LF.push(`counter ${UF}: only a game set's stored counters mirror a stat`), void 0 === pF || !yF && "sum" === VF && "won" === pF === ("matchResults" === NF) || LF.push(`counter ${UF}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === uF ? yF && "sum" === VF : "sum" !== VF || !(Number.isInteger(uF) && uF > 0)) && LF.push(`counter ${UF}: the ${EF.pb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === HF || void 0 !== uF && Number.isInteger(HF) && HF >= 1 || LF.push(`counter ${UF}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), AF && void 0 === uF && LF.push(`counter ${UF}: only a counter with a maxPerMinute shows it`), void 0 !== NF && "sum" !== VF && LF.push(`counter ${UF}: only a "sum" counter counts events`)
            }
            return LF
          }(FF),
          JF = null !== (yF = FF.reward) && void 0 !== yF ? yF : null,
          GF = JF && function(FF, LF) {
            return !LF && EF.y.includes(FF.currency) && EF.e.every((LF => {
              var yF;
              return VF(null === (yF = FF.byDifficulty) || void 0 === yF ? void 0 : yF[LF])
            }))
          }(JF, FF.scope === EF.pb) ? JF : null;
        null !== JF && null === GF && CF.push(`reward: only a game set pays one, in a known currency, an integer 1-${EF.u} for each difficulty`);
        const eF = pF(FF.retiresAt) ? FF.retiresAt : void 0,
          bF = {};
        for (const EF in FF.achievements) {
          const LF = UF(EF, FF.achievements[EF], AF, null !== JF);
          0 === LF.length && (bF[EF] = uF(FF.achievements[EF], eF)), CF.push(...LF)
        }
        if (CF.length > 0) {
          const LF = `Invalid achievement set "${FF.scope}":\n${CF.join("\n")}`;
          0, console.error(LF)
        }
        return {
          scope: FF.scope,
          games: FF.games,
          earnIn: null !== (HF = FF.earnIn) && void 0 !== HF ? HF : "publicLobbies",
          seedVersion: null !== (NF = FF.seedVersion) && void 0 !== NF ? NF : null,
          killsPerVictim: null !== (rF = FF.killsPerVictim) && void 0 !== rF ? rF : 3,
          reward: GF,
          launchedAt: FF.launchedAt,
          counters: AF,
          achievements: bF
        }
      }({
        scope: EF.pb,
        games: EF.E,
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
      NF = [{
        set: HF
      }],
      rF = NF.map((FF => {
        let {
          set: LF
        } = FF;
        return LF.scope
      }));

    function AF(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const VF = null === (yF = NF.find((LF => LF.set.scope === FF))) || void 0 === yF ? void 0 : yF.set;
      return void 0 !== VF && Object.hasOwn("achievement" === EF ? VF.achievements : VF.counters, LF)
    }
  },
  42070: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => ZF,
      k: () => uF,
      l: () => UF
    });
    var EF = yF(2075),
      VF = yF(4427);

    function UF(FF) {
      return null !== function(FF) {
        return (0, EF.f)(FF)
      }(FF)
    }

    function ZF(FF, LF) {
      return UF(LF) ? (0, VF.nb)(FF) : 0
    }

    function pF(FF, LF, yF) {
      return null !== LF || ZF(FF, yF) > 0
    }

    function uF(FF) {
      let LF = null;
      for (const {
          startsAtMs: yF,
          endsAtMs: VF
        }
        of EF.o)
        for (const EF of [yF, VF]) EF > FF && (null === LF || EF < LF) && (LF = EF);
      return LF
    }
  },
  42056: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => uF
    });
    var EF = yF(4422),
      VF = yF(4427),
      UF = yF(42065),
      ZF = yF(42070);
    class pF {
      constructor(FF) {
        this.sets = FF, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const LF = FF.filter((FF => FF.games === VF.E));
        if (1 !== LF.length) throw new Error(`Expected one global achievement set, got ${LF.length}`);
        this.globalSet = LF[0];
        for (const yF of FF) this.add(yF);
        for (const yF of this.setsByGame.values()) yF.sort(((FF, LF) => FF.games.length - LF.games.length))
      }
      add(FF) {
        if (this.setByScope.has(FF.scope) || (0, EF.e)(FF.scope)) throw new Error(`Achievement set scope ${FF.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(FF.scope, FF), FF.games !== VF.E)
          for (const yF of FF.games) {
            var LF;
            const EF = null !== (LF = this.setsByGame.get(yF)) && void 0 !== LF ? LF : [];
            EF.push(FF), this.setsByGame.set(yF, EF)
          }
      }
      getAchievementSet(FF) {
        var LF;
        return null !== (LF = this.setByScope.get(FF)) && void 0 !== LF ? LF : null
      }
      getAchievementSetsForGame(FF) {
        var LF;
        return null !== (LF = this.setsByGame.get(FF)) && void 0 !== LF ? LF : []
      }
      getModeKey(FF) {
        var LF, yF;
        return null !== (LF = null === (yF = this.getAchievementSetsForGame(FF)[0]) || void 0 === yF ? void 0 : yF.scope) && void 0 !== LF ? LF : FF
      }
      getDefinition(FF) {
        const LF = (0, EF.h)(FF),
          yF = LF && this.getAchievementSet(LF.scope);
        return yF && Object.hasOwn(yF.achievements, LF.name) ? yF.achievements[LF.name] : null
      }
      getReward(FF) {
        const LF = (0, EF.h)(FF),
          yF = LF && this.getAchievementSet(LF.scope);
        return yF ? (0, VF.cb)(yF, LF.name) : null
      }
      givesClaimAt(FF, LF) {
        const yF = this.getDefinition(FF);
        return null !== yF && (0, ZF.c)(yF, this.getReward(FF), LF)
      }
      isClaimableIn(FF, LF) {
        var yF;
        if (null === this.getReward(FF)) return !0;
        const VF = null === (yF = (0, EF.h)(FF)) || void 0 === yF ? void 0 : yF.scope;
        return void 0 !== VF && LF.includes(VF)
      }
      getKnownKeys(FF) {
        return FF.filter((FF => null !== this.getDefinition(FF)))
      }
    }
    const uF = new pF(UF.b.map((FF => {
      let {
        set: LF
      } = FF;
      return LF
    })).sort(((FF, LF) => Number(LF.games === VF.E) - Number(FF.games === VF.E) || (FF.scope < LF.scope ? -1 : FF.scope > LF.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);