export const id = 324;
export const ids = [323, 324];
export const modules = {
  45218: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      d: () => yC
    });
    var IC = zC(5305),
      wC = zC(1598),
      cC = zC(42824),
      gC = zC(1449);

    function yC(CC) {
      return `AchievementDifficulty-${CC}`
    }

    function kC(CC) {
      let {
        difficulty: FC,
        labelShown: zC = !0
      } = CC;
      const {
        t: kC
      } = (0, wC.D)(), GC = IC.e.indexOf(FC) + 1;
      return (0, gC.jsxs)("span", {
        className: `AchievementDifficultyPips ${yC(FC)}`,
        children: [(0, gC.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: IC.e.map(((CC, FC) => (0, gC.jsx)("span", {
            className: FC < GC ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, CC)))
        }), (0, gC.jsx)("span", {
          className: zC ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, cC.n)(kC, FC)
        })]
      })
    }
  },
  45206: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(1449);

    function yC(CC) {
      let {
        value: FC,
        target: zC,
        compact: IC = !1
      } = CC;
      const {
        t: yC,
        selectedLanguage: kC
      } = (0, cC.D)(), GC = yC("achievements:progress", {
        value: FC.toLocaleString(kC.code),
        target: zC.toLocaleString(kC.code)
      });
      return (0, gC.jsxs)("div", {
        className: wC()("AchievementProgress", {
          Compact: IC
        }),
        children: [(0, gC.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": zC,
          "aria-valuenow": FC,
          "aria-valuetext": GC,
          children: (0, gC.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*FC/zC)}%`
            }
          })
        }), (0, gC.jsx)("span", {
          className: "AchievementProgressLabel",
          children: GC
        })]
      })
    }
  },
  45237: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(1918),
      yC = zC(42824),
      kC = zC(1449);

    function GC(CC) {
      let {
        rarity: FC,
        className: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: GC
      } = (0, cC.D)();
      return (0, kC.jsxs)("span", {
        className: wC()("AchievementRarityLabel", `AchievementRarity-${FC.tier}`, zC),
        children: [(0, kC.jsx)(gC.d, {
          name: "gem"
        }), (0, yC.w)(IC, GC.code, FC)]
      })
    }
  },
  45227: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => MC,
      d: () => pC,
      e: () => tC,
      g: () => yC,
      h: () => nC,
      j: () => JC,
      m: () => fC,
      o: () => iC,
      s: () => GC,
      t: () => NC,
      u: () => vC
    });
    var IC = zC(5305),
      wC = zC(45201),
      cC = zC(45231);

    function gC(CC) {
      var FC, zC;
      const IC = CC.filter((CC => null !== CC.unlockedAt)),
        wC = null !== (FC = IC.at(-1)) && void 0 !== FC ? FC : CC[0],
        cC = null !== (zC = CC.slice(null === wC.unlockedAt ? 0 : CC.indexOf(wC) + 1).find((CC => null === CC.unlockedAt))) && void 0 !== zC ? zC : null,
        gC = IC.filter((CC => CC.toClaim));
      return {
        key: CC[0].key,
        tiers: CC,
        face: wC,
        next: cC,
        toClaim: gC
      }
    }

    function yC(CC) {
      if (0 === CC.toClaim.length) return null;
      const FC = CC.toClaim.filter((CC => CC.claimableHere)),
        zC = FC.length > 0 ? FC : CC.toClaim;
      let IC = 0;
      for (const wC of zC) IC += wC.xp;
      return {
        keys: FC.map((CC => CC.key)),
        xp: IC,
        rewards: (0, wC.h)(zC.map((CC => CC.reward))),
        here: FC.length > 0
      }
    }

    function kC(CC) {
      let FC = null;
      for (const zC of CC.toClaim) zC.claimableHere && (null === FC || zC.unlockedAt > FC) && (FC = zC.unlockedAt);
      return FC
    }

    function GC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return pC((0, cC.t)(CC, FC, zC).filter((CC => !(0, IC.hb)(CC.definition, zC))), (0, IC.V)(FC))
    }

    function vC(CC, FC) {
      return (0, IC.$)(CC, FC).length > 0
    }

    function pC(CC, FC) {
      const zC = new Map(CC.map((CC => [CC.id, CC]))),
        IC = new Map;
      for (const cC of FC) {
        const CC = cC.ids.flatMap((CC => {
          var FC;
          return null !== (FC = zC.get(CC)) && void 0 !== FC ? FC : []
        }));
        for (const FC of cC.ids) IC.set(FC, CC)
      }
      const wC = [];
      for (const cC of CC) {
        const CC = IC.get(cC.id);
        CC ? CC[0] === cC && wC.push(gC(CC)) : wC.push(gC([cC]))
      }
      return wC
    }

    function nC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const zC = CC.scopes.filter((CC => CC !== IC.db)),
        wC = CC => {
          if (CC.scope === IC.db) return zC.length;
          const FC = zC.indexOf(CC.scope);
          return -1 === FC ? zC.length + 1 : FC
        };
      return CC.shown.sets.filter((CC => vC(CC, FC))).sort(((CC, FC) => wC(CC) - wC(FC)))
    }

    function MC(CC, FC) {
      return CC.tiers.some((CC => CC.key === FC))
    }

    function NC(CC, FC) {
      var zC;
      return null !== (zC = CC.tiers.find((CC => CC.key === FC))) && void 0 !== zC ? zC : CC.face
    }

    function iC(CC, FC) {
      return CC.tiers.filter((CC => CC !== FC))
    }

    function tC(CC, FC) {
      var zC;
      return null !== (zC = CC.find((CC => MC(CC, FC)))) && void 0 !== zC ? zC : null
    }

    function JC(CC) {
      var FC, zC;
      let IC = null;
      for (const gC of CC) {
        var wC;
        const {
          next: CC
        } = gC;
        if (!CC || !(0, cC.y)(CC)) continue;
        const FC = null === (wC = IC) || void 0 === wC ? void 0 : wC.next;
        (!FC || (0, cC.i)(CC, FC) < 0) && (IC = gC)
      }
      return null !== (FC = null === (zC = IC) || void 0 === zC ? void 0 : zC.key) && void 0 !== FC ? FC : null
    }

    function fC(CC, FC) {
      var zC, IC, wC, gC, yC;
      let GC = null;
      for (const cC of FC) {
        const CC = kC(cC);
        null !== CC && (null === GC || CC > GC.at) && (GC = {
          key: cC.key,
          at: CC
        })
      }
      if (GC) return GC.key;
      const vC = null === (zC = FC[0]) || void 0 === zC ? void 0 : zC.face.scope,
        pC = void 0 !== vC && CC.scopes.includes(vC) ? JC(FC) : null;
      if (null !== pC) return pC;
      const nC = null !== (IC = null !== (wC = null !== (gC = FC.find((CC => {
        let {
          next: FC
        } = CC;
        return null !== FC && (0, cC.y)(FC)
      }))) && void 0 !== gC ? gC : FC.find((CC => {
        let {
          next: FC
        } = CC;
        return null !== FC && !FC.hidden
      }))) && void 0 !== wC ? wC : FC.find((CC => {
        let {
          next: FC
        } = CC;
        return null !== FC
      }))) && void 0 !== IC ? IC : FC[0];
      return null !== (yC = null === nC || void 0 === nC ? void 0 : nC.key) && void 0 !== yC ? yC : null
    }
  },
  45185: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      e: () => GC,
      f: () => MC
    });
    var IC = zC(81),
      wC = zC(45192);

    function cC(CC) {
      let {
        achRarities: FC
      } = CC;
      return new Map(Object.entries(FC).map((CC => {
        let [FC, {
          achPercent: zC,
          achTier: IC
        }] = CC;
        return [FC, {
          percent: zC,
          tier: IC
        }]
      })))
    }
    var gC = zC(2052),
      yC = zC(1479),
      kC = zC(29);

    function GC() {
      const [CC, FC] = (0, IC.useState)((() => wC.achievementClientState.getSnapshot()));
      return (0, IC.useEffect)((() => (FC(wC.achievementClientState.getSnapshot()), wC.achievementClientState.subscribe((() => {
        FC(wC.achievementClientState.getSnapshot())
      })))), []), CC
    }
    const vC = new class {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = CC, this.now = FC, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      load() {
        const CC = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && CC - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = CC, this.fetchRarities().then((CC => {
          this.mocked || this.set(cC(CC))
        }), (CC => {
          console.error("Failed to load achievement rarities", CC)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(CC) {
        this.mocked = !0, this.set(cC(CC))
      }
      set(CC) {
        this.rarities = CC;
        for (const FC of this.listeners) FC()
      }
    }((async () => gC.d.makeSocialApiRequest("/social/get-achievement-rarity", await yC.userContextManager.getCurrentUserContext())));

    function pC() {
      const [CC, FC] = (0, IC.useState)((() => vC.get()));
      return (0, IC.useEffect)((() => (vC.load(), FC(vC.get()), vC.subscribe((() => {
        FC(vC.get())
      })))), []), CC
    }
    const nC = (0, IC.createContext)(null);

    function MC() {
      const CC = (0, IC.useContext)(nC),
        {
          gameState: FC
        } = (0, kC.q)(["gameState"]),
        {
          hasRecord: zC
        } = GC();
      return null !== CC && void 0 !== CC ? CC : "inGame" === FC && zC
    }
  },
  45223: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      d: () => iC,
      h: () => SC,
      l: () => fC,
      m: () => JC,
      q: () => tC,
      r: () => PC
    });
    var IC = zC(81),
      wC = zC(5305),
      cC = zC(45227),
      gC = zC(42824),
      yC = zC(45231);
    const kC = 6e4,
      GC = 60 * kC,
      vC = 24 * GC;

    function pC(CC, FC) {
      const zC = CC - FC;
      return zC <= 0 ? null : zC >= vC ? {
        unit: "days",
        count: Math.floor(zC / vC)
      } : zC >= GC ? {
        unit: "hours",
        count: Math.floor(zC / GC)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(zC / kC))
      }
    }

    function nC(CC) {
      let {
        retiresAt: FC
      } = CC;
      return void 0 === FC ? null : Date.parse(FC)
    }

    function MC(CC) {
      return CC.hidesCountdown ? null : nC(CC)
    }

    function NC(CC, FC) {
      return (0, wC.hb)(CC, FC) ? null : MC(CC)
    }

    function iC(CC, FC) {
      let zC = null;
      for (const IC of CC.tiers) {
        const CC = null === IC.unlockedAt ? NC(IC.definition, FC) : null;
        null !== CC && (null === zC || CC < zC) && (zC = CC)
      }
      return zC
    }

    function tC(CC) {
      const FC = Object.values(CC.achievements).map((CC => {
        var FC;
        return null !== (FC = MC(CC)) && void 0 !== FC ? FC : Number.NaN
      }));
      return FC.length > 0 && !Number.isNaN(FC[0]) && FC.every((CC => CC === FC[0])) ? FC[0] : null
    }

    function JC(CC) {
      if (void 0 === CC.retiresAt) return null;
      const FC = void 0 === CC.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(CC.addedAt);
      return Math.max(FC, Date.parse(CC.retiresAt) - vC)
    }

    function fC(CC, FC, zC, IC) {
      let {
        definition: cC,
        unlockedAt: yC
      } = zC;
      const kC = null === yC ? NC(cC, IC) : null,
        GC = null === kC ? null : pC(kC, IC);
      if (null !== GC) return (0, gC.r)(CC, FC, GC);
      if (!(0, wC.hb)(cC, IC)) return null;
      const vC = JC(cC);
      return null === vC ? CC("achievements:limitedTime") : CC("achievements:limitedTimeOn", {
        date: (0, gC.h)(FC, vC)
      })
    }

    function UC(CC, FC, zC) {
      const IC = Object.keys(FC.achievements).filter((CC => (0, wC.hb)(FC.achievements[CC], zC))).map((zC => (0, yC.n)(CC, FC, zC))).filter((CC => null !== CC.unlockedAt)),
        gC = Object.keys(FC.counters).map((CC => ({
          counter: CC,
          ids: (0, wC.J)(FC, CC)
        })));
      return (0, cC.d)(IC, gC)
    }

    function SC(CC, FC) {
      const zC = [],
        IC = [];
      for (const wC of CC.shown.sets) {
        const gC = UC(CC, wC, FC);
        0 !== gC.length && ((0, cC.u)(wC, FC) ? zC.push(...gC) : IC.push({
          set: wC,
          badges: gC
        }))
      }
      return zC.length > 0 ? [{
        set: null,
        badges: zC
      }, ...IC] : IC
    }

    function PC(CC) {
      const [FC, zC] = (0, IC.useState)(Date.now);
      let cC = Number.POSITIVE_INFINITY;
      for (const IC of CC)
        for (const CC of Object.values(IC.achievements)) {
          const zC = (0, wC.hb)(CC, FC) ? null : nC(CC);
          cC = Math.min(cC, null !== zC && void 0 !== zC ? zC : Number.POSITIVE_INFINITY)
        }
      return (0, IC.useEffect)((() => {
        if (cC === Number.POSITIVE_INFINITY) return;
        const CC = setTimeout((() => {
          zC(Date.now())
        }), Math.min(kC, cC - FC));
        return () => {
          clearTimeout(CC)
        }
      }), [FC, cC]), FC
    }
  },
  45231: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => SC,
      F: () => HC,
      e: () => NC,
      i: () => VC,
      j: () => JC,
      n: () => MC,
      r: () => tC,
      t: () => UC,
      u: () => iC,
      y: () => WC
    });
    var IC = zC(156),
      wC = zC(5305),
      cC = zC(5296),
      gC = zC(42808),
      yC = zC(45170),
      kC = zC(42367),
      GC = zC(5287);
    const vC = new Map;

    function pC(CC) {
      let FC = vC.get(CC);
      if (!FC) {
        FC = new Map;
        for (const zC of (0, wC.V)(CC)) zC.ids.forEach(((CC, IC) => {
          FC.set(CC, {
            index: IC + 1,
            count: zC.ids.length
          })
        }));
        vC.set(CC, FC)
      }
      return FC
    }

    function nC(CC, FC) {
      var zC;
      const IC = null === (zC = FC.progress) || void 0 === zC ? void 0 : zC.counter;
      return CC.scope === wC.db && void 0 !== IC && wC.w.includes(IC)
    }

    function MC(CC, FC, zC) {
      var yC, kC, GC, vC;
      const MC = FC.achievements[zC],
        NC = (0, cC.e)(FC.scope, zC),
        iC = Object.hasOwn(CC.unlocks, NC) ? CC.unlocks[NC] : null,
        tC = CC.unclaimed.includes(NC),
        JC = null !== (yC = null === (kC = MC.progress) || void 0 === kC ? void 0 : kC.target) && void 0 !== yC ? yC : 0,
        fC = MC.progress && (0, cC.e)(FC.scope, MC.progress.counter),
        UC = fC && Object.hasOwn(CC.counters, fC) ? CC.counters[fC] : 0,
        SC = void 0 !== CC.otherPlayer,
        PC = !SC && null === iC && void 0 !== MC.progress && JC > 1;
      return {
        key: NC,
        scope: FC.scope,
        id: zC,
        definition: MC,
        difficulty: (0, wC.H)(MC),
        xp: (0, wC.X)(MC),
        unlockedAt: iC,
        undated: SC && null !== iC,
        toClaim: tC,
        claimableHere: tC && gC.e.isClaimableIn(NC, CC.rewardScopes),
        reward: gC.e.getReward(NC),
        progress: PC ? {
          value: Math.min(UC, JC),
          target: JC
        } : null,
        tier: null !== (GC = pC(FC).get(zC)) && void 0 !== GC ? GC : null,
        hidden: null === iC && !0 === MC.secret,
        meta: nC(FC, MC),
        progressLimit: (0, wC.N)(FC, MC),
        companion: null === iC ? null : null !== (vC = (0, IC.b)(CC.companions, NC)) && void 0 !== vC ? vC : null,
        countsIn: (0, wC.E)(FC, zC),
        countsInMaxPerMinute: (0, wC.Q)(FC, MC)
      }
    }

    function NC(CC, FC, zC) {
      var wC, cC;
      const GC = (0, IC.e)();
      for (const IC of FC.achUnlocked) GC[IC] = 0;
      return {
        hasRecord: !0,
        releasedScopes: zC,
        shown: (0, yC.e)(gC.e, zC).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: GC,
        claims: GC,
        counters: (0, IC.e)(),
        xp: null !== (wC = CC.achXp) && void 0 !== wC ? wC : 0,
        level: (0, kC.j)(null !== (cC = CC.achXp) && void 0 !== cC ? cC : 0),
        unclaimed: [],
        claimable: [],
        showcase: CC.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, IC.e)(),
        otherPlayer: {
          secrets: FC.achSecrets
        }
      }
    }

    function iC(CC, FC) {
      var zC, wC, cC;
      return null !== (zC = (0, IC.b)(null !== (wC = null === (cC = CC.otherPlayer) || void 0 === cC ? void 0 : cC.secrets) && void 0 !== wC ? wC : {}, FC)) && void 0 !== zC ? zC : 0
    }

    function tC(CC) {
      const FC = new Map;
      for (const {
          definition: IC
        }
        of CC) {
        var zC;
        if (IC.hint) FC.set(IC.hint, (null !== (zC = FC.get(IC.hint)) && void 0 !== zC ? zC : 0) + 1)
      }
      return [...FC]
    }

    function JC(CC, FC) {
      const zC = (0, cC.h)(FC),
        IC = zC && CC.shown.getAchievementSet(zC.scope);
      return IC && Object.hasOwn(IC.achievements, zC.name) ? MC(CC, IC, zC.name) : null
    }

    function fC(CC, FC) {
      return (0, GC.e)(FC) || Object.hasOwn(CC.unlocks, FC)
    }

    function UC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(FC.achievements).map((zC => MC(CC, FC, zC))).filter((FC => fC(CC, FC.key) && (!(0, wC.hb)(FC.definition, zC) || null !== FC.unlockedAt)))
    }

    function SC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        IC = 0,
        gC = 0,
        yC = 0;
      const kC = [];
      for (const GC of (0, wC.$)(FC, zC)) {
        const zC = (0, cC.e)(FC.scope, GC);
        if (!fC(CC, zC)) continue;
        kC.push(GC);
        const vC = (0, wC.X)(FC.achievements[GC]);
        yC += vC, Object.hasOwn(CC.unlocks, zC) && (IC++, gC += Object.hasOwn(CC.claims, zC) ? vC : 0)
      }
      return IC = Math.min(kC.length, IC + iC(CC, FC.scope)), {
        scope: FC.scope,
        unlocked: IC,
        total: kC.length,
        toClaim: CC.unclaimed.filter((CC => {
          const zC = (0, cC.h)(CC);
          return (null === zC || void 0 === zC ? void 0 : zC.scope) === FC.scope && kC.includes(zC.name)
        })).length,
        earnedXp: gC,
        totalXp: yC,
        fraction: 0 === kC.length ? 0 : IC / kC.length,
        mastered: kC.length > 0 && IC === kC.length
      }
    }

    function PC(CC) {
      return null === CC.progress ? 0 : CC.progress.value / CC.progress.target
    }

    function WC(CC) {
      return null === CC.unlockedAt && !CC.hidden && !(0, wC.hb)(CC.definition) && null !== CC.progress && CC.progress.value > 0
    }

    function VC(CC, FC) {
      return PC(FC) - PC(CC) || CC.xp - FC.xp
    }
    const aC = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function HC(CC) {
      let FC = CC,
        zC = "";
      for (const [IC, wC] of aC)
        for (; FC >= IC;) zC += wC, FC -= IC;
      return zC
    }
  },
  42835: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      getPlayerAchievementsRequest: () => aC,
      invalidatePlayerAchievements: () => tC,
      prefetchPlayerAchievements: () => HC,
      usePlayerAchievements: () => RC
    });
    var IC = zC(81),
      wC = zC(2279),
      cC = zC.n(wC),
      gC = zC(453),
      yC = zC(467),
      kC = zC(2511),
      GC = zC(2052),
      vC = zC(2289),
      pC = zC(2285),
      nC = zC(1473);

    function MC(CC) {
      var FC, zC;
      return null === CC.achView ? CC : {
        ...CC,
        achReleasedScopes: null !== (FC = CC.achReleasedScopes) && void 0 !== FC ? FC : [],
        achOwnAll: null !== (zC = CC.achOwnAll) && void 0 !== zC ? zC : null
      }
    }
    const NC = new(cC())({
        ttl: 6e4,
        max: 100
      }),
      iC = new Set;

    function tC() {
      NC.clear();
      for (const CC of iC) CC()
    }

    function JC(CC) {
      var FC, zC, IC;
      return `${null!==(FC=CC.playerUrlId)&&void 0!==FC?FC:""}|${null!==(zC=CC.playerLowerCaseName)&&void 0!==zC?zC:""}|${null!==(IC=CC.achScope)&&void 0!==IC?IC:""}|${!0===CC.achAll}`
    }
    const fC = new Set([420, 435]),
      UC = new WeakSet;

    function SC(CC) {
      CC instanceof gC.b && fC.has(CC.httpCode) || CC instanceof Error && UC.has(CC) || (0, kC.reportClientError)("uncaught", CC, `achievements_${(0,pC.i)(CC)}`)
    }
    const PC = 1500;
    async function WC(CC, FC) {
      try {
        return await CC()
      } catch (IC) {
        var zC;
        if (!(IC instanceof gC.b) || 429 !== IC.httpCode) throw IC;
        if (await (0, yC.I)((0, vC.m)(Math.max(PC, null !== (zC = IC.retryAfterMs) && void 0 !== zC ? zC : 0))), !FC()) throw UC.add(IC), IC;
        return CC()
      }
    }

    function VC(CC, FC) {
      const zC = JC(FC),
        IC = NC.get(zC);
      if ((null === IC || void 0 === IC ? void 0 : IC.userContext) === CC) return IC.response;
      const wC = WC((() => GC.d.makeSocialApiRequest("/social/get-player-achievements", CC, FC)), (() => {
        var CC;
        return (null === (CC = NC.get(zC)) || void 0 === CC ? void 0 : CC.response) === wC
      })).then((CC => MC(CC)));
      return NC.set(zC, {
        userContext: CC,
        response: wC
      }), wC.catch((CC => {
        var FC;
        SC(CC), (null === (FC = NC.get(zC)) || void 0 === FC ? void 0 : FC.response) === wC && NC.delete(zC)
      })), wC
    }

    function aC(CC) {
      return CC.urlId ? {
        playerUrlId: CC.urlId
      } : {
        playerLowerCaseName: CC.name.toLowerCase()
      }
    }

    function HC(CC, FC) {
      VC(CC, aC(FC))
    }

    function RC(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, nC.d)(), wC = null === CC || void 0 === CC ? void 0 : CC.playerUrlId, cC = null === CC || void 0 === CC ? void 0 : CC.playerLowerCaseName, gC = null === CC || void 0 === CC ? void 0 : CC.achScope, yC = null === CC || void 0 === CC ? void 0 : CC.achAll, kC = CC && JC(CC), [GC, vC] = (0, IC.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [pC, MC] = (0, IC.useState)(0);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          MC((CC => CC + 1))
        };
        return iC.add(CC), () => {
          iC.delete(CC)
        }
      }), []), (0, IC.useEffect)((() => {
        if (null === kC || zC) return;
        let CC = !0;
        return vC((CC => CC.key === kC && CC.userContext === FC && "loaded" === CC.state.status ? CC : {
          key: kC,
          userContext: FC,
          state: {
            status: "loading"
          }
        })), VC(FC, {
          playerUrlId: wC,
          playerLowerCaseName: cC,
          achScope: gC,
          achAll: yC
        }).then((zC => {
          CC && vC({
            key: kC,
            userContext: FC,
            state: {
              status: "loaded",
              response: zC
            }
          })
        })).catch((zC => {
          console.error("Failed to load player achievements", zC), CC && vC({
            key: kC,
            userContext: FC,
            state: {
              status: "failed"
            }
          })
        })), () => {
          CC = !1
        }
      }), [kC, zC, FC, pC]), GC.key === kC ? GC.state : {
        status: "loading"
      }
    }
  },
  43250: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => IC,
      e: () => yC
    });
    const IC = "Plugin|Achievements",
      wC = 8,
      cC = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function gC(CC) {
      return "object" === typeof CC && null !== CC && !Array.isArray(CC)
    }

    function yC(CC) {
      return gC(CC) && cC.includes(CC.achKind) ? CC : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45210: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);