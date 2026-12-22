export const id = 314;
export const ids = [314];
export const modules = {
  41950: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      e: () => TI,
      h: () => yI
    });
    var AI = eI(4335);

    function XI(II) {
      return Number.isInteger(II) && II > 0 && II <= AI.r
    }

    function aI(II, LI, eI, aI) {
      const fI = (0, AI.lb)(LI);
      return void 0 === LI.reward || aI && XI(LI.reward) || fI.push(`reward must be an integer 1-${AI.r}, in a set with a reward`), (0, AI.ib)(II) || fI.push(`id must match ${AI.i} and not be a prototype key`), LI.progress && (Object.hasOwn(eI, LI.progress.counter) || fI.push(`progress counter "${LI.progress.counter}" is not declared`), (0, AI.jb)(LI.progress.target, AI.G) || fI.push(`progress target must be an integer ${AI.G}-${AI.p}`)), void 0 === LI.xp || Number.isInteger(LI.xp) && LI.xp > 0 && LI.xp <= AI.w || fI.push(`xp must be an integer 1-${AI.w}`), void 0 === LI.category || AI.c.includes(LI.category) || fI.push(`category must be one of ${AI.c.join(", ")}`), void 0 !== LI.addedAt && Number.isNaN(Date.parse(LI.addedAt)) && fI.push("addedAt must be an ISO date"), SI(LI.retiresAt) || fI.push(KI), fI.map((LI => `${II}: ${LI}`))
    }
    const KI = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function SI(II) {
      return void 0 === II || /(Z|[+-]\d\d:\d\d)$/.test(II) && !Number.isNaN(Date.parse(II))
    }

    function fI(II, LI) {
      return void 0 === LI || void 0 !== II.retiresAt && Date.parse(II.retiresAt) <= Date.parse(LI) ? II : {
        ...II,
        retiresAt: LI
      }
    }
    const GI = function(II) {
        var LI, eI, GI, uI, yI;
        const TI = null !== (LI = II.counters) && void 0 !== LI ? LI : {},
          HI = function(II) {
            const LI = [],
              eI = II.scope === AI.eb;
            (0, AI.ib)(II.scope) || LI.push(`scope must match ${AI.i} and not be a prototype key`), eI !== (II.games === AI.z) ? LI.push(`games is "${AI.z}" exactly for the ${AI.eb} set`) : 0 === II.games.length && LI.push("games must list at least one analytics id"), Number.isNaN(Date.parse(II.launchedAt)) && LI.push("launchedAt must be an ISO date"), SI(II.retiresAt) || LI.push(KI), void 0 === II.killsPerVictim || Number.isInteger(II.killsPerVictim) && II.killsPerVictim > 0 || LI.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: XI = null
            } = II;
            null === XI || Number.isInteger(XI) && XI > 0 || LI.push("seedVersion must be a positive integer");
            for (const aI in II.counters) {
              (0, AI.ib)(aI) || LI.push(`counter ${aI} must match ${AI.i} and not be a prototype key`);
              const {
                kind: XI = "sum",
                mirrorsStat: KI,
                mirrorsMatch: SI,
                maxPerMinute: fI,
                burstMinutes: GI,
                counts: uI,
                skipsCreative: yI,
                showsMaxPerMinute: TI
              } = II.counters[aI];
              yI && !eI && LI.push(`counter ${aI}: only the ${AI.eb} set's counters skip creative (achievementsPlugin)`), "derived" !== XI || eI && AI.C.includes(aI) || LI.push(`counter ${aI}: only the ${AI.eb} set has derived counters, named ${AI.C.join(", ")}`), void 0 === KI || !eI && "derived" !== XI && 0 !== KI.length || LI.push(`counter ${aI}: only a game set's stored counters mirror a stat`), void 0 === SI || !eI && "sum" === XI && "won" === SI === ("matchResults" === uI) || LI.push(`counter ${aI}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === fI ? eI && "sum" === XI : "sum" !== XI || !(Number.isInteger(fI) && fI > 0)) && LI.push(`counter ${aI}: the ${AI.eb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === GI || void 0 !== fI && Number.isInteger(GI) && GI >= 1 || LI.push(`counter ${aI}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), TI && void 0 === fI && LI.push(`counter ${aI}: only a counter with a maxPerMinute shows it`), void 0 !== uI && "sum" !== XI && LI.push(`counter ${aI}: only a "sum" counter counts events`)
            }
            return LI
          }(II),
          vI = null !== (eI = II.reward) && void 0 !== eI ? eI : null,
          cI = vI && function(II, LI) {
            return !LI && AI.s.includes(II.currency) && AI.f.every((LI => {
              var eI;
              return XI(null === (eI = II.byDifficulty) || void 0 === eI ? void 0 : eI[LI])
            }))
          }(vI, II.scope === AI.eb) ? vI : null;
        null !== vI && null === cI && HI.push(`reward: only a game set pays one, in a known currency, an integer 1-${AI.r} for each difficulty`);
        const JI = SI(II.retiresAt) ? II.retiresAt : void 0,
          BI = {};
        for (const AI in II.achievements) {
          const LI = aI(AI, II.achievements[AI], TI, null !== vI);
          0 === LI.length && (BI[AI] = fI(II.achievements[AI], JI)), HI.push(...LI)
        }
        if (HI.length > 0) {
          const LI = `Invalid achievement set "${II.scope}":\n${HI.join("\n")}`;
          0, console.error(LI)
        }
        return {
          scope: II.scope,
          games: II.games,
          earnIn: null !== (GI = II.earnIn) && void 0 !== GI ? GI : "publicLobbies",
          seedVersion: null !== (uI = II.seedVersion) && void 0 !== uI ? uI : null,
          killsPerVictim: null !== (yI = II.killsPerVictim) && void 0 !== yI ? yI : 3,
          reward: cI,
          launchedAt: II.launchedAt,
          counters: TI,
          achievements: BI
        }
      }({
        scope: AI.eb,
        games: AI.z,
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
      uI = [{
        set: GI
      }],
      yI = uI.map((II => {
        let {
          set: LI
        } = II;
        return LI.scope
      }));

    function TI(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const XI = null === (eI = uI.find((LI => LI.set.scope === II))) || void 0 === eI ? void 0 : eI.set;
      return void 0 !== XI && Object.hasOwn("achievement" === AI ? XI.achievements : XI.counters, LI)
    }
  },
  41956: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => KI,
      f: () => fI,
      h: () => aI
    });
    var AI = eI(1991),
      XI = eI(4335);

    function aI(II) {
      return null !== function(II) {
        return (0, AI.h)(II)
      }(II)
    }

    function KI(II, LI) {
      return aI(LI) ? (0, XI.bb)(II) : 0
    }

    function SI(II, LI, eI) {
      return null !== LI || KI(II, eI) > 0
    }

    function fI(II) {
      let LI = null;
      for (const {
          startsAtMs: eI,
          endsAtMs: XI
        }
        of AI.o)
        for (const AI of [eI, XI]) AI > II && (null === LI || AI < LI) && (LI = AI);
      return LI
    }
  },
  41942: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      d: () => fI
    });
    var AI = eI(4328),
      XI = eI(4335),
      aI = eI(41950),
      KI = eI(41956);
    class SI {
      constructor(II) {
        this.sets = II, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const LI = II.filter((II => II.games === XI.z));
        if (1 !== LI.length) throw new Error(`Expected one global achievement set, got ${LI.length}`);
        this.globalSet = LI[0];
        for (const eI of II) this.add(eI);
        for (const eI of this.setsByGame.values()) eI.sort(((II, LI) => II.games.length - LI.games.length))
      }
      add(II) {
        if (this.setByScope.has(II.scope) || (0, AI.k)(II.scope)) throw new Error(`Achievement set scope ${II.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(II.scope, II), II.games !== XI.z)
          for (const eI of II.games) {
            var LI;
            const AI = null !== (LI = this.setsByGame.get(eI)) && void 0 !== LI ? LI : [];
            AI.push(II), this.setsByGame.set(eI, AI)
          }
      }
      getAchievementSet(II) {
        var LI;
        return null !== (LI = this.setByScope.get(II)) && void 0 !== LI ? LI : null
      }
      getAchievementSetsForGame(II) {
        var LI;
        return null !== (LI = this.setsByGame.get(II)) && void 0 !== LI ? LI : []
      }
      getModeKey(II) {
        var LI, eI;
        return null !== (LI = null === (eI = this.getAchievementSetsForGame(II)[0]) || void 0 === eI ? void 0 : eI.scope) && void 0 !== LI ? LI : II
      }
      getDefinition(II) {
        const LI = (0, AI.l)(II),
          eI = LI && this.getAchievementSet(LI.scope);
        return eI && Object.hasOwn(eI.achievements, LI.name) ? eI.achievements[LI.name] : null
      }
      getReward(II) {
        const LI = (0, AI.l)(II),
          eI = LI && this.getAchievementSet(LI.scope);
        return eI ? (0, XI.Z)(eI, LI.name) : null
      }
      givesClaimAt(II, LI) {
        const eI = this.getDefinition(II);
        return null !== eI && (0, KI.c)(eI, this.getReward(II), LI)
      }
      isClaimableIn(II, LI) {
        var eI;
        if (null === this.getReward(II)) return !0;
        const XI = null === (eI = (0, AI.l)(II)) || void 0 === eI ? void 0 : eI.scope;
        return void 0 !== XI && LI.includes(XI)
      }
      getKnownKeys(II) {
        return II.filter((II => null !== this.getDefinition(II)))
      }
    }
    const fI = new SI(aI.b.map((II => {
      let {
        set: LI
      } = II;
      return LI
    })).sort(((II, LI) => Number(LI.games === XI.z) - Number(II.games === XI.z) || (II.scope < LI.scope ? -1 : II.scope > LI.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);