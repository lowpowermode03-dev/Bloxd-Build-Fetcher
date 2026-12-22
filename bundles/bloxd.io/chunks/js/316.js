export const id = 316;
export const ids = [315, 316];
export const modules = {
  44401: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      e: () => SI
    });
    var AI = eI(4335),
      XI = eI(1438),
      aI = eI(41964),
      KI = eI(1336);

    function SI(II) {
      return `AchievementDifficulty-${II}`
    }

    function fI(II) {
      let {
        difficulty: LI,
        labelShown: eI = !0
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), GI = AI.f.indexOf(LI) + 1;
      return (0, KI.jsxs)("span", {
        className: `AchievementDifficultyPips ${SI(LI)}`,
        children: [(0, KI.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: AI.f.map(((II, LI) => (0, KI.jsx)("span", {
            className: LI < GI ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, II)))
        }), (0, KI.jsx)("span", {
          className: eI ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, aI.l)(fI, LI)
        })]
      })
    }
  },
  44387: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1336);

    function SI(II) {
      let {
        value: LI,
        target: eI,
        compact: AI = !1
      } = II;
      const {
        t: SI,
        selectedLanguage: fI
      } = (0, aI.C)(), GI = SI("achievements:progress", {
        value: LI.toLocaleString(fI.code),
        target: eI.toLocaleString(fI.code)
      });
      return (0, KI.jsxs)("div", {
        className: XI()("AchievementProgress", {
          Compact: AI
        }),
        children: [(0, KI.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eI,
          "aria-valuenow": LI,
          "aria-valuetext": GI,
          children: (0, KI.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*LI/eI)}%`
            }
          })
        }), (0, KI.jsx)("span", {
          className: "AchievementProgressLabel",
          children: GI
        })]
      })
    }
  },
  44429: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1771),
      SI = eI(41964),
      fI = eI(1336);

    function GI(II) {
      let {
        rarity: LI,
        className: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: GI
      } = (0, aI.C)();
      return (0, fI.jsxs)("span", {
        className: XI()("AchievementRarityLabel", `AchievementRarity-${LI.tier}`, eI),
        children: [(0, fI.jsx)(KI.d, {
          name: "gem"
        }), (0, SI.t)(AI, GI.code, LI)]
      })
    }
  },
  44418: (II, LI, eI) => {
    eI.d(LI, {
      C: () => vI,
      D: () => uI,
      c: () => HI,
      d: () => yI,
      f: () => JI,
      j: () => SI,
      n: () => TI,
      r: () => BI,
      u: () => hI,
      x: () => cI,
      y: () => GI
    });
    var AI = eI(4335),
      XI = eI(44374),
      aI = eI(44423);

    function KI(II) {
      var LI, eI;
      const AI = II.filter((II => null !== II.unlockedAt)),
        XI = null !== (LI = AI.at(-1)) && void 0 !== LI ? LI : II[0],
        aI = null !== (eI = II.slice(null === XI.unlockedAt ? 0 : II.indexOf(XI) + 1).find((II => null === II.unlockedAt))) && void 0 !== eI ? eI : null,
        KI = AI.filter((II => II.toClaim));
      return {
        key: II[0].key,
        tiers: II,
        face: XI,
        next: aI,
        toClaim: KI
      }
    }

    function SI(II) {
      if (0 === II.toClaim.length) return null;
      const LI = II.toClaim.filter((II => II.claimableHere)),
        eI = LI.length > 0 ? LI : II.toClaim;
      let AI = 0;
      for (const XI of eI) AI += XI.xp;
      return {
        keys: LI.map((II => II.key)),
        xp: AI,
        rewards: (0, XI.k)(eI.map((II => II.reward))),
        here: LI.length > 0
      }
    }

    function fI(II) {
      let LI = null;
      for (const eI of II.toClaim) eI.claimableHere && (null === LI || eI.unlockedAt > LI) && (LI = eI.unlockedAt);
      return LI
    }

    function GI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return yI((0, aI.m)(II, LI, eI).filter((II => !(0, AI.hb)(II.definition, eI))), (0, AI.$)(LI))
    }

    function uI(II, LI) {
      return (0, AI.db)(II, LI).length > 0
    }

    function yI(II, LI) {
      const eI = new Map(II.map((II => [II.id, II]))),
        AI = new Map;
      for (const aI of LI) {
        const II = aI.ids.flatMap((II => {
          var LI;
          return null !== (LI = eI.get(II)) && void 0 !== LI ? LI : []
        }));
        for (const LI of aI.ids) AI.set(LI, II)
      }
      const XI = [];
      for (const aI of II) {
        const II = AI.get(aI.id);
        II ? II[0] === aI && XI.push(KI(II)) : XI.push(KI([aI]))
      }
      return XI
    }

    function TI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const eI = II.scopes.filter((II => II !== AI.eb)),
        XI = II => {
          if (II.scope === AI.eb) return eI.length;
          const LI = eI.indexOf(II.scope);
          return -1 === LI ? eI.length + 1 : LI
        };
      return II.shown.sets.filter((II => uI(II, LI))).sort(((II, LI) => XI(II) - XI(LI)))
    }

    function HI(II, LI) {
      return II.tiers.some((II => II.key === LI))
    }

    function vI(II, LI) {
      var eI;
      return null !== (eI = II.tiers.find((II => II.key === LI))) && void 0 !== eI ? eI : II.face
    }

    function cI(II, LI) {
      return II.tiers.filter((II => II !== LI))
    }

    function JI(II, LI) {
      var eI;
      return null !== (eI = II.find((II => HI(II, LI)))) && void 0 !== eI ? eI : null
    }

    function BI(II) {
      var LI, eI;
      let AI = null;
      for (const KI of II) {
        var XI;
        const {
          next: II
        } = KI;
        if (!II || !(0, aI.p)(II)) continue;
        const LI = null === (XI = AI) || void 0 === XI ? void 0 : XI.next;
        (!LI || (0, aI.f)(II, LI) < 0) && (AI = KI)
      }
      return null !== (LI = null === (eI = AI) || void 0 === eI ? void 0 : eI.key) && void 0 !== LI ? LI : null
    }

    function hI(II, LI) {
      var eI, AI, XI, KI, SI;
      let GI = null;
      for (const aI of LI) {
        const II = fI(aI);
        null !== II && (null === GI || II > GI.at) && (GI = {
          key: aI.key,
          at: II
        })
      }
      if (GI) return GI.key;
      const uI = null === (eI = LI[0]) || void 0 === eI ? void 0 : eI.face.scope,
        yI = void 0 !== uI && II.scopes.includes(uI) ? BI(LI) : null;
      if (null !== yI) return yI;
      const TI = null !== (AI = null !== (XI = null !== (KI = LI.find((II => {
        let {
          next: LI
        } = II;
        return null !== LI && (0, aI.p)(LI)
      }))) && void 0 !== KI ? KI : LI.find((II => {
        let {
          next: LI
        } = II;
        return null !== LI && !LI.hidden
      }))) && void 0 !== XI ? XI : LI.find((II => {
        let {
          next: LI
        } = II;
        return null !== LI
      }))) && void 0 !== AI ? AI : LI[0];
      return null !== (SI = null === TI || void 0 === TI ? void 0 : TI.key) && void 0 !== SI ? SI : null
    }
  },
  44369: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      f: () => GI,
      g: () => HI
    });
    var AI = eI(73),
      XI = eI(44371);

    function aI(II) {
      let {
        achRarities: LI
      } = II;
      return new Map(Object.entries(LI).map((II => {
        let [LI, {
          achPercent: eI,
          achTier: AI
        }] = II;
        return [LI, {
          percent: eI,
          tier: AI
        }]
      })))
    }
    var KI = eI(1905),
      SI = eI(1374),
      fI = eI(26);

    function GI() {
      const [II, LI] = (0, AI.useState)((() => XI.achievementClientState.getSnapshot()));
      return (0, AI.useEffect)((() => (LI(XI.achievementClientState.getSnapshot()), XI.achievementClientState.subscribe((() => {
        LI(XI.achievementClientState.getSnapshot())
      })))), []), II
    }
    const uI = new class {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = II, this.now = LI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load() {
        const II = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && II - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = II, this.fetchRarities().then((II => {
          this.mocked || this.set(aI(II))
        }), (II => {
          console.error("Failed to load achievement rarities", II)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(II) {
        this.mocked = !0, this.set(aI(II))
      }
      set(II) {
        this.rarities = II;
        for (const LI of this.listeners) LI()
      }
    }((async () => KI.b.makeSocialApiRequest("/social/get-achievement-rarity", await SI.userContextManager.getCurrentUserContext())));

    function yI() {
      const [II, LI] = (0, AI.useState)((() => uI.get()));
      return (0, AI.useEffect)((() => (uI.load(), LI(uI.get()), uI.subscribe((() => {
        LI(uI.get())
      })))), []), II
    }
    const TI = (0, AI.createContext)(null);

    function HI() {
      const II = (0, AI.useContext)(TI),
        {
          gameState: LI
        } = (0, fI.n)(["gameState"]),
        {
          hasRecord: eI
        } = GI();
      return null !== II && void 0 !== II ? II : "inGame" === LI && eI
    }
  },
  44410: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI,
      e: () => cI,
      h: () => zI,
      l: () => hI,
      m: () => BI,
      n: () => JI,
      r: () => dI
    });
    var AI = eI(73),
      XI = eI(4335),
      aI = eI(44418),
      KI = eI(41964),
      SI = eI(44423);
    const fI = 6e4,
      GI = 60 * fI,
      uI = 24 * GI;

    function yI(II, LI) {
      const eI = II - LI;
      return eI <= 0 ? null : eI >= uI ? {
        unit: "days",
        count: Math.floor(eI / uI)
      } : eI >= GI ? {
        unit: "hours",
        count: Math.floor(eI / GI)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(eI / fI))
      }
    }

    function TI(II) {
      let {
        retiresAt: LI
      } = II;
      return void 0 === LI ? null : Date.parse(LI)
    }

    function HI(II) {
      return II.hidesCountdown ? null : TI(II)
    }

    function vI(II, LI) {
      return (0, XI.hb)(II, LI) ? null : HI(II)
    }

    function cI(II, LI) {
      let eI = null;
      for (const AI of II.tiers) {
        const II = null === AI.unlockedAt ? vI(AI.definition, LI) : null;
        null !== II && (null === eI || II < eI) && (eI = II)
      }
      return eI
    }

    function JI(II) {
      const LI = Object.values(II.achievements).map((II => {
        var LI;
        return null !== (LI = HI(II)) && void 0 !== LI ? LI : Number.NaN
      }));
      return LI.length > 0 && !Number.isNaN(LI[0]) && LI.every((II => II === LI[0])) ? LI[0] : null
    }

    function BI(II) {
      if (void 0 === II.retiresAt) return null;
      const LI = void 0 === II.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(II.addedAt);
      return Math.max(LI, Date.parse(II.retiresAt) - uI)
    }

    function hI(II, LI, eI, AI) {
      let {
        definition: aI,
        unlockedAt: SI
      } = eI;
      const fI = null === SI ? vI(aI, AI) : null,
        GI = null === fI ? null : yI(fI, AI);
      if (null !== GI) return (0, KI.o)(II, LI, GI);
      if (!(0, XI.hb)(aI, AI)) return null;
      const uI = BI(aI);
      return null === uI ? II("achievements:limitedTime") : II("achievements:limitedTimeOn", {
        date: (0, KI.e)(LI, uI)
      })
    }

    function pI(II, LI, eI) {
      const AI = Object.keys(LI.achievements).filter((II => (0, XI.hb)(LI.achievements[II], eI))).map((eI => (0, SI.j)(II, LI, eI))).filter((II => null !== II.unlockedAt)),
        KI = Object.keys(LI.counters).map((II => ({
          counter: II,
          ids: (0, XI.R)(LI, II)
        })));
      return (0, aI.d)(AI, KI)
    }

    function zI(II, LI) {
      const eI = [],
        AI = [];
      for (const XI of II.shown.sets) {
        const KI = pI(II, XI, LI);
        0 !== KI.length && ((0, aI.D)(XI, LI) ? eI.push(...KI) : AI.push({
          set: XI,
          badges: KI
        }))
      }
      return eI.length > 0 ? [{
        set: null,
        badges: eI
      }, ...AI] : AI
    }

    function dI(II) {
      const [LI, eI] = (0, AI.useState)(Date.now);
      let aI = Number.POSITIVE_INFINITY;
      for (const AI of II)
        for (const II of Object.values(AI.achievements)) {
          const eI = (0, XI.hb)(II, LI) ? null : TI(II);
          aI = Math.min(aI, null !== eI && void 0 !== eI ? eI : Number.POSITIVE_INFINITY)
        }
      return (0, AI.useEffect)((() => {
        if (aI === Number.POSITIVE_INFINITY) return;
        const II = setTimeout((() => {
          eI(Date.now())
        }), Math.min(fI, aI - LI));
        return () => {
          clearTimeout(II)
        }
      }), [LI, aI]), LI
    }
  },
  44423: (II, LI, eI) => {
    eI.d(LI, {
      b: () => vI,
      f: () => wI,
      i: () => BI,
      j: () => HI,
      k: () => JI,
      m: () => pI,
      n: () => cI,
      p: () => CI,
      r: () => zI,
      u: () => UI
    });
    var AI = eI(162),
      XI = eI(4335),
      aI = eI(4328),
      KI = eI(41942),
      SI = eI(44349),
      fI = eI(41534),
      GI = eI(4324);
    const uI = new Map;

    function yI(II) {
      let LI = uI.get(II);
      if (!LI) {
        LI = new Map;
        for (const eI of (0, XI.$)(II)) eI.ids.forEach(((II, AI) => {
          LI.set(II, {
            index: AI + 1,
            count: eI.ids.length
          })
        }));
        uI.set(II, LI)
      }
      return LI
    }

    function TI(II, LI) {
      var eI;
      const AI = null === (eI = LI.progress) || void 0 === eI ? void 0 : eI.counter;
      return II.scope === XI.eb && void 0 !== AI && XI.C.includes(AI)
    }

    function HI(II, LI, eI) {
      var SI, fI, GI, uI;
      const HI = LI.achievements[eI],
        vI = (0, aI.g)(LI.scope, eI),
        cI = Object.hasOwn(II.unlocks, vI) ? II.unlocks[vI] : null,
        JI = II.unclaimed.includes(vI),
        BI = null !== (SI = null === (fI = HI.progress) || void 0 === fI ? void 0 : fI.target) && void 0 !== SI ? SI : 0,
        hI = HI.progress && (0, aI.g)(LI.scope, HI.progress.counter),
        pI = hI && Object.hasOwn(II.counters, hI) ? II.counters[hI] : 0,
        zI = void 0 !== II.otherPlayer,
        dI = !zI && null === cI && void 0 !== HI.progress && BI > 1;
      return {
        key: vI,
        scope: LI.scope,
        id: eI,
        definition: HI,
        difficulty: (0, XI.N)(HI),
        xp: (0, XI.bb)(HI),
        unlockedAt: cI,
        undated: zI && null !== cI,
        toClaim: JI,
        claimableHere: JI && KI.d.isClaimableIn(vI, II.rewardScopes),
        reward: KI.d.getReward(vI),
        progress: dI ? {
          value: Math.min(pI, BI),
          target: BI
        } : null,
        tier: null !== (GI = yI(LI).get(eI)) && void 0 !== GI ? GI : null,
        hidden: null === cI && !0 === HI.secret,
        meta: TI(LI, HI),
        progressLimit: (0, XI.T)(LI, HI),
        companion: null === cI ? null : null !== (uI = (0, AI.b)(II.companions, vI)) && void 0 !== uI ? uI : null,
        countsIn: (0, XI.K)(LI, eI),
        countsInMaxPerMinute: (0, XI.W)(LI, HI)
      }
    }

    function vI(II, LI, eI) {
      var XI, aI;
      const GI = (0, AI.h)();
      for (const AI of LI.achUnlocked) GI[AI] = 0;
      return {
        hasRecord: !0,
        releasedScopes: eI,
        shown: (0, SI.c)(KI.d, eI).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: GI,
        claims: GI,
        counters: (0, AI.h)(),
        xp: null !== (XI = II.achXp) && void 0 !== XI ? XI : 0,
        level: (0, fI.e)(null !== (aI = II.achXp) && void 0 !== aI ? aI : 0),
        unclaimed: [],
        claimable: [],
        showcase: II.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, AI.h)(),
        otherPlayer: {
          secrets: LI.achSecrets
        }
      }
    }

    function cI(II, LI) {
      var eI, XI, aI;
      return null !== (eI = (0, AI.b)(null !== (XI = null === (aI = II.otherPlayer) || void 0 === aI ? void 0 : aI.secrets) && void 0 !== XI ? XI : {}, LI)) && void 0 !== eI ? eI : 0
    }

    function JI(II) {
      const LI = new Map;
      for (const {
          definition: AI
        }
        of II) {
        var eI;
        if (AI.hint) LI.set(AI.hint, (null !== (eI = LI.get(AI.hint)) && void 0 !== eI ? eI : 0) + 1)
      }
      return [...LI]
    }

    function BI(II, LI) {
      const eI = (0, aI.l)(LI),
        AI = eI && II.shown.getAchievementSet(eI.scope);
      return AI && Object.hasOwn(AI.achievements, eI.name) ? HI(II, AI, eI.name) : null
    }

    function hI(II, LI) {
      return (0, GI.g)(LI) || Object.hasOwn(II.unlocks, LI)
    }

    function pI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(LI.achievements).map((eI => HI(II, LI, eI))).filter((LI => hI(II, LI.key) && (!(0, XI.hb)(LI.definition, eI) || null !== LI.unlockedAt)))
    }

    function zI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        AI = 0,
        KI = 0,
        SI = 0;
      const fI = [];
      for (const GI of (0, XI.db)(LI, eI)) {
        const eI = (0, aI.g)(LI.scope, GI);
        if (!hI(II, eI)) continue;
        fI.push(GI);
        const uI = (0, XI.bb)(LI.achievements[GI]);
        SI += uI, Object.hasOwn(II.unlocks, eI) && (AI++, KI += Object.hasOwn(II.claims, eI) ? uI : 0)
      }
      return AI = Math.min(fI.length, AI + cI(II, LI.scope)), {
        scope: LI.scope,
        unlocked: AI,
        total: fI.length,
        toClaim: II.unclaimed.filter((II => {
          const eI = (0, aI.l)(II);
          return (null === eI || void 0 === eI ? void 0 : eI.scope) === LI.scope && fI.includes(eI.name)
        })).length,
        earnedXp: KI,
        totalXp: SI,
        fraction: 0 === fI.length ? 0 : AI / fI.length,
        mastered: fI.length > 0 && AI === fI.length
      }
    }

    function dI(II) {
      return null === II.progress ? 0 : II.progress.value / II.progress.target
    }

    function CI(II) {
      return null === II.unlockedAt && !II.hidden && !(0, XI.hb)(II.definition) && null !== II.progress && II.progress.value > 0
    }

    function wI(II, LI) {
      return dI(LI) - dI(II) || II.xp - LI.xp
    }
    const mI = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function UI(II) {
      let LI = II,
        eI = "";
      for (const [AI, XI] of mI)
        for (; LI >= AI;) eI += XI, LI -= AI;
      return eI
    }
  },
  41975: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      getPlayerAchievementsRequest: () => dI,
      invalidatePlayerAchievements: () => cI,
      prefetchPlayerAchievements: () => CI,
      usePlayerAchievements: () => wI
    });
    var AI = eI(73),
      XI = eI(2145),
      aI = eI.n(XI),
      KI = eI(707),
      SI = eI(725),
      fI = eI(2337),
      GI = eI(1905),
      uI = eI(2156),
      yI = eI(2151),
      TI = eI(1367);
    const HI = new(aI())({
        ttl: 6e4,
        max: 100
      }),
      vI = new Set;

    function cI() {
      HI.clear();
      for (const II of vI) II()
    }

    function JI(II) {
      var LI, eI, AI;
      return `${null!==(LI=II.playerUrlId)&&void 0!==LI?LI:""}|${null!==(eI=II.playerLowerCaseName)&&void 0!==eI?eI:""}|${null!==(AI=II.achScope)&&void 0!==AI?AI:""}|${!0===II.achAll}`
    }
    const BI = new Set([420, 435]),
      hI = new WeakSet;
    const pI = 1500;

    function zI(II, LI) {
      const eI = JI(LI),
        AI = HI.get(eI);
      if ((null === AI || void 0 === AI ? void 0 : AI.userContext) === II) return AI.response;
      const XI = async function(II, LI) {
        try {
          return await II()
        } catch (AI) {
          var eI;
          if (!(AI instanceof KI.d) || 429 !== AI.httpCode) throw AI;
          if (await (0, SI.L)((0, uI.k)(Math.max(pI, null !== (eI = AI.retryAfterMs) && void 0 !== eI ? eI : 0))), !LI()) throw hI.add(AI), AI;
          return II()
        }
      }((() => GI.b.makeSocialApiRequest("/social/get-player-achievements", II, LI)), (() => {
        var II;
        return (null === (II = HI.get(eI)) || void 0 === II ? void 0 : II.response) === XI
      })).then((II => function(II) {
        var LI, eI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (LI = II.achReleasedScopes) && void 0 !== LI ? LI : [],
          achOwnAll: null !== (eI = II.achOwnAll) && void 0 !== eI ? eI : null
        }
      }(II)));
      return HI.set(eI, {
        userContext: II,
        response: XI
      }), XI.catch((II => {
        var LI;
        ! function(II) {
          II instanceof KI.d && BI.has(II.httpCode) || II instanceof Error && hI.has(II) || (0, fI.reportClientError)("uncaught", II, `achievements_${(0,yI.k)(II)}`)
        }(II), (null === (LI = HI.get(eI)) || void 0 === LI ? void 0 : LI.response) === XI && HI.delete(eI)
      })), XI
    }

    function dI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function CI(II, LI) {
      zI(II, dI(LI))
    }

    function wI(II) {
      const {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, TI.d)(), XI = null === II || void 0 === II ? void 0 : II.playerUrlId, aI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, KI = null === II || void 0 === II ? void 0 : II.achScope, SI = null === II || void 0 === II ? void 0 : II.achAll, fI = II && JI(II), [GI, uI] = (0, AI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [yI, HI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        const II = () => {
          HI((II => II + 1))
        };
        return vI.add(II), () => {
          vI.delete(II)
        }
      }), []), (0, AI.useEffect)((() => {
        if (null === fI || eI) return;
        let II = !0;
        return uI((II => II.key === fI && II.userContext === LI && "loaded" === II.state.status ? II : {
          key: fI,
          userContext: LI,
          state: {
            status: "loading"
          }
        })), zI(LI, {
          playerUrlId: XI,
          playerLowerCaseName: aI,
          achScope: KI,
          achAll: SI
        }).then((eI => {
          II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "loaded",
              response: eI
            }
          })
        })).catch((eI => {
          console.error("Failed to load player achievements", eI), II && uI({
            key: fI,
            userContext: LI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [fI, eI, LI, yI]), GI.key === fI ? GI.state : {
        status: "loading"
      }
    }
  },
  42527: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => AI,
      d: () => SI
    });
    const AI = "Plugin|Achievements",
      XI = 8,
      aI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function KI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function SI(II) {
      return KI(II) && aI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44396: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);