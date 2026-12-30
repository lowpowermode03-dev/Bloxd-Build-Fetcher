export const id = 321;
export const ids = [320, 321];
export const modules = {
  45273: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      e: () => Bm
    });
    var dm = Um(5132),
      xm = Um(1471),
      Am = Um(42888),
      Dm = Um(1361);

    function Bm(mm) {
      return `AchievementDifficulty-${mm}`
    }

    function Pm(mm) {
      let {
        difficulty: Hm,
        labelShown: Um = !0
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), Lm = dm.e.indexOf(Hm) + 1;
      return (0, Dm.jsxs)("span", {
        className: `AchievementDifficultyPips ${Bm(Hm)}`,
        children: [(0, Dm.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: dm.e.map(((mm, Hm) => (0, Dm.jsx)("span", {
            className: Hm < Lm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, mm)))
        }), (0, Dm.jsx)("span", {
          className: Um ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Am.o)(Pm, Hm)
        })]
      })
    }
  },
  45258: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        value: Hm,
        target: Um,
        compact: dm = !1
      } = mm;
      const {
        t: Bm,
        selectedLanguage: Pm
      } = (0, Am.I)(), Lm = Bm("achievements:progress", {
        value: Hm.toLocaleString(Pm.code),
        target: Um.toLocaleString(Pm.code)
      });
      return (0, Dm.jsxs)("div", {
        className: xm()("AchievementProgress", {
          Compact: dm
        }),
        children: [(0, Dm.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Um,
          "aria-valuenow": Hm,
          "aria-valuetext": Lm,
          children: (0, Dm.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Hm/Um)}%`
            }
          })
        }), (0, Dm.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Lm
        })]
      })
    }
  },
  45295: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(1844),
      Bm = Um(42888),
      Pm = Um(1361);

    function Lm(mm) {
      let {
        rarity: Hm,
        className: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: Lm
      } = (0, Am.I)();
      return (0, Pm.jsxs)("span", {
        className: xm()("AchievementRarityLabel", `AchievementRarity-${Hm.tier}`, Um),
        children: [(0, Pm.jsx)(Dm.d, {
          name: "gem"
        }), (0, Bm.w)(dm, Lm.code, Hm)]
      })
    }
  },
  45284: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => km,
      C: () => Fm,
      c: () => am,
      g: () => hm,
      i: () => lm,
      l: () => Bm,
      n: () => bm,
      q: () => Im,
      t: () => Nm,
      u: () => Rm,
      x: () => Lm
    });
    var dm = Um(5132),
      xm = Um(45247),
      Am = Um(45289);

    function Dm(mm) {
      var Hm, Um;
      const dm = mm.filter((mm => null !== mm.unlockedAt)),
        xm = null !== (Hm = dm.at(-1)) && void 0 !== Hm ? Hm : mm[0],
        Am = null !== (Um = mm.slice(null === xm.unlockedAt ? 0 : mm.indexOf(xm) + 1).find((mm => null === mm.unlockedAt))) && void 0 !== Um ? Um : null,
        Dm = dm.filter((mm => mm.toClaim));
      return {
        key: mm[0].key,
        tiers: mm,
        face: xm,
        next: Am,
        toClaim: Dm
      }
    }

    function Bm(mm) {
      if (0 === mm.toClaim.length) return null;
      const Hm = mm.toClaim.filter((mm => mm.claimableHere)),
        Um = Hm.length > 0 ? Hm : mm.toClaim;
      let dm = 0;
      for (const xm of Um) dm += xm.xp;
      return {
        keys: Hm.map((mm => mm.key)),
        xp: dm,
        rewards: (0, xm.j)(Um.map((mm => mm.reward))),
        here: Hm.length > 0
      }
    }

    function Pm(mm) {
      let Hm = null;
      for (const Um of mm.toClaim) Um.claimableHere && (null === Hm || Um.unlockedAt > Hm) && (Hm = Um.unlockedAt);
      return Hm
    }

    function Lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return hm((0, Am.x)(mm, Hm, Um).filter((mm => !(0, dm.db)(mm.definition, Um))), (0, dm.Y)(Hm))
    }

    function Fm(mm, Hm) {
      return (0, dm._)(mm, Hm).length > 0
    }

    function hm(mm, Hm) {
      const Um = new Map(mm.map((mm => [mm.id, mm]))),
        dm = new Map;
      for (const Am of Hm) {
        const mm = Am.ids.flatMap((mm => {
          var Hm;
          return null !== (Hm = Um.get(mm)) && void 0 !== Hm ? Hm : []
        }));
        for (const Hm of Am.ids) dm.set(Hm, mm)
      }
      const xm = [];
      for (const Am of mm) {
        const mm = dm.get(Am.id);
        mm ? mm[0] === Am && xm.push(Dm(mm)) : xm.push(Dm([Am]))
      }
      return xm
    }

    function bm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Um = mm.scopes.filter((mm => mm !== dm.cb)),
        xm = mm => {
          if (mm.scope === dm.cb) return Um.length;
          const Hm = Um.indexOf(mm.scope);
          return -1 === Hm ? Um.length + 1 : Hm
        };
      return mm.shown.sets.filter((mm => Fm(mm, Hm))).sort(((mm, Hm) => xm(mm) - xm(Hm)))
    }

    function am(mm, Hm) {
      return mm.tiers.some((mm => mm.key === Hm))
    }

    function km(mm, Hm) {
      var Um;
      return null !== (Um = mm.tiers.find((mm => mm.key === Hm))) && void 0 !== Um ? Um : mm.face
    }

    function Rm(mm, Hm) {
      return mm.tiers.filter((mm => mm !== Hm))
    }

    function lm(mm, Hm) {
      var Um;
      return null !== (Um = mm.find((mm => am(mm, Hm)))) && void 0 !== Um ? Um : null
    }

    function Im(mm) {
      var Hm, Um;
      let dm = null;
      for (const Dm of mm) {
        var xm;
        const {
          next: mm
        } = Dm;
        if (!mm || !(0, Am.F)(mm)) continue;
        const Hm = null === (xm = dm) || void 0 === xm ? void 0 : xm.next;
        (!Hm || (0, Am.h)(mm, Hm) < 0) && (dm = Dm)
      }
      return null !== (Hm = null === (Um = dm) || void 0 === Um ? void 0 : Um.key) && void 0 !== Hm ? Hm : null
    }

    function Nm(mm, Hm) {
      var Um, dm, xm, Dm, Bm;
      let Lm = null;
      for (const Am of Hm) {
        const mm = Pm(Am);
        null !== mm && (null === Lm || mm > Lm.at) && (Lm = {
          key: Am.key,
          at: mm
        })
      }
      if (Lm) return Lm.key;
      const Fm = null === (Um = Hm[0]) || void 0 === Um ? void 0 : Um.face.scope,
        hm = void 0 !== Fm && mm.scopes.includes(Fm) ? Im(Hm) : null;
      if (null !== hm) return hm;
      const bm = null !== (dm = null !== (xm = null !== (Dm = Hm.find((mm => {
        let {
          next: Hm
        } = mm;
        return null !== Hm && (0, Am.F)(Hm)
      }))) && void 0 !== Dm ? Dm : Hm.find((mm => {
        let {
          next: Hm
        } = mm;
        return null !== Hm && !Hm.hidden
      }))) && void 0 !== xm ? xm : Hm.find((mm => {
        let {
          next: Hm
        } = mm;
        return null !== Hm
      }))) && void 0 !== dm ? dm : Hm[0];
      return null !== (Bm = null === bm || void 0 === bm ? void 0 : bm.key) && void 0 !== Bm ? Bm : null
    }
  },
  45229: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      f: () => Lm,
      i: () => am
    });
    var dm = Um(50),
      xm = Um(45238);

    function Am(mm) {
      let {
        achRarities: Hm
      } = mm;
      return new Map(Object.entries(Hm).map((mm => {
        let [Hm, {
          achPercent: Um,
          achTier: dm
        }] = mm;
        return [Hm, {
          percent: Um,
          tier: dm
        }]
      })))
    }
    var Dm = Um(1988),
      Bm = Um(1385),
      Pm = Um(14);

    function Lm() {
      const [mm, Hm] = (0, dm.useState)((() => xm.achievementClientState.getSnapshot()));
      return (0, dm.useEffect)((() => (Hm(xm.achievementClientState.getSnapshot()), xm.achievementClientState.subscribe((() => {
        Hm(xm.achievementClientState.getSnapshot())
      })))), []), mm
    }
    const Fm = new class {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = mm, this.now = Hm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      load() {
        const mm = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && mm - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = mm, this.fetchRarities().then((mm => {
          this.mocked || this.set(Am(mm))
        }), (mm => {
          console.error("Failed to load achievement rarities", mm)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(mm) {
        this.mocked = !0, this.set(Am(mm))
      }
      set(mm) {
        this.rarities = mm;
        for (const Hm of this.listeners) Hm()
      }
    }((async () => Dm.d.makeSocialApiRequest("/social/get-achievement-rarity", await Bm.userContextManager.getCurrentUserContext())));

    function hm() {
      const [mm, Hm] = (0, dm.useState)((() => Fm.get()));
      return (0, dm.useEffect)((() => (Fm.load(), Hm(Fm.get()), Fm.subscribe((() => {
        Hm(Fm.get())
      })))), []), mm
    }
    const bm = (0, dm.createContext)(null);

    function am() {
      const mm = (0, dm.useContext)(bm),
        {
          gameState: Hm
        } = (0, Pm.l)(["gameState"]),
        {
          hasRecord: Um
        } = Lm();
      return null !== mm && void 0 !== mm ? mm : "inGame" === Hm && Um
    }
  },
  45276: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      g: () => Rm,
      j: () => pm,
      k: () => Nm,
      n: () => Im,
      o: () => lm,
      q: () => Mm
    });
    var dm = Um(50),
      xm = Um(5132),
      Am = Um(45284),
      Dm = Um(42888),
      Bm = Um(45289);
    const Pm = 6e4,
      Lm = 60 * Pm,
      Fm = 24 * Lm;

    function hm(mm, Hm) {
      const Um = mm - Hm;
      return Um <= 0 ? null : Um >= Fm ? {
        unit: "days",
        count: Math.floor(Um / Fm)
      } : Um >= Lm ? {
        unit: "hours",
        count: Math.floor(Um / Lm)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Um / Pm))
      }
    }

    function bm(mm) {
      let {
        retiresAt: Hm
      } = mm;
      return void 0 === Hm ? null : Date.parse(Hm)
    }

    function am(mm) {
      return mm.hidesCountdown ? null : bm(mm)
    }

    function km(mm, Hm) {
      return (0, xm.db)(mm, Hm) ? null : am(mm)
    }

    function Rm(mm, Hm) {
      let Um = null;
      for (const dm of mm.tiers) {
        const mm = null === dm.unlockedAt ? km(dm.definition, Hm) : null;
        null !== mm && (null === Um || mm < Um) && (Um = mm)
      }
      return Um
    }

    function lm(mm) {
      const Hm = Object.values(mm.achievements).map((mm => {
        var Hm;
        return null !== (Hm = am(mm)) && void 0 !== Hm ? Hm : Number.NaN
      }));
      return Hm.length > 0 && !Number.isNaN(Hm[0]) && Hm.every((mm => mm === Hm[0])) ? Hm[0] : null
    }

    function Im(mm) {
      if (void 0 === mm.retiresAt) return null;
      const Hm = void 0 === mm.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(mm.addedAt);
      return Math.max(Hm, Date.parse(mm.retiresAt) - Fm)
    }

    function Nm(mm, Hm, Um, dm) {
      let {
        definition: Am,
        unlockedAt: Bm
      } = Um;
      const Pm = null === Bm ? km(Am, dm) : null,
        Lm = null === Pm ? null : hm(Pm, dm);
      if (null !== Lm) return (0, Dm.s)(mm, Hm, Lm);
      if (!(0, xm.db)(Am, dm)) return null;
      const Fm = Im(Am);
      return null === Fm ? mm("achievements:limitedTime") : mm("achievements:limitedTimeOn", {
        date: (0, Dm.f)(Hm, Fm)
      })
    }

    function sm(mm, Hm, Um) {
      const dm = Object.keys(Hm.achievements).filter((mm => (0, xm.db)(Hm.achievements[mm], Um))).map((Um => (0, Bm.p)(mm, Hm, Um))).filter((mm => null !== mm.unlockedAt)),
        Dm = Object.keys(Hm.counters).map((mm => ({
          counter: mm,
          ids: (0, xm.N)(Hm, mm)
        })));
      return (0, Am.g)(dm, Dm)
    }

    function pm(mm, Hm) {
      const Um = [],
        dm = [];
      for (const xm of mm.shown.sets) {
        const Dm = sm(mm, xm, Hm);
        0 !== Dm.length && ((0, Am.C)(xm, Hm) ? Um.push(...Dm) : dm.push({
          set: xm,
          badges: Dm
        }))
      }
      return Um.length > 0 ? [{
        set: null,
        badges: Um
      }, ...dm] : dm
    }

    function Mm(mm) {
      const [Hm, Um] = (0, dm.useState)(Date.now);
      let Am = Number.POSITIVE_INFINITY;
      for (const dm of mm)
        for (const mm of Object.values(dm.achievements)) {
          const Um = (0, xm.db)(mm, Hm) ? null : bm(mm);
          Am = Math.min(Am, null !== Um && void 0 !== Um ? Um : Number.POSITIVE_INFINITY)
        }
      return (0, dm.useEffect)((() => {
        if (Am === Number.POSITIVE_INFINITY) return;
        const mm = setTimeout((() => {
          Um(Date.now())
        }), Math.min(Pm, Am - Hm));
        return () => {
          clearTimeout(mm)
        }
      }), [Hm, Am]), Hm
    }
  },
  45289: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Rm,
      F: () => Km,
      I: () => pm,
      J: () => cm,
      e: () => km,
      h: () => Qm,
      l: () => Im,
      p: () => am,
      t: () => lm,
      x: () => sm
    });
    var dm = Um(135),
      xm = Um(5132),
      Am = Um(5127),
      Dm = Um(42873),
      Bm = Um(45209),
      Pm = Um(42411),
      Lm = Um(5121);
    const Fm = new Map;

    function hm(mm) {
      let Hm = Fm.get(mm);
      if (!Hm) {
        Hm = new Map;
        for (const Um of (0, xm.Y)(mm)) Um.ids.forEach(((mm, dm) => {
          Hm.set(mm, {
            index: dm + 1,
            count: Um.ids.length
          })
        }));
        Fm.set(mm, Hm)
      }
      return Hm
    }

    function bm(mm, Hm) {
      var Um;
      const dm = null === (Um = Hm.progress) || void 0 === Um ? void 0 : Um.counter;
      return mm.scope === xm.cb && void 0 !== dm && xm.B.includes(dm)
    }

    function am(mm, Hm, Um) {
      var Bm, Pm, Lm, Fm;
      const am = Hm.achievements[Um],
        km = (0, Am.h)(Hm.scope, Um),
        Rm = Object.hasOwn(mm.unlocks, km) ? mm.unlocks[km] : null,
        lm = mm.unclaimed.includes(km),
        Im = null !== (Bm = null === (Pm = am.progress) || void 0 === Pm ? void 0 : Pm.target) && void 0 !== Bm ? Bm : 0,
        Nm = am.progress && (0, Am.h)(Hm.scope, am.progress.counter),
        sm = Nm && Object.hasOwn(mm.counters, Nm) ? mm.counters[Nm] : 0,
        pm = void 0 !== mm.otherPlayer,
        Mm = !pm && null === Rm && void 0 !== am.progress && Im > 1;
      return {
        key: km,
        scope: Hm.scope,
        id: Um,
        definition: am,
        difficulty: (0, xm.K)(am),
        xp: (0, xm.Z)(am),
        unlockedAt: Rm,
        undated: pm && null !== Rm,
        toClaim: lm,
        claimableHere: lm && Dm.i.isClaimableIn(km, mm.rewardScopes),
        reward: Dm.i.getReward(km),
        progress: Mm ? {
          value: Math.min(sm, Im),
          target: Im
        } : null,
        tier: null !== (Lm = hm(Hm).get(Um)) && void 0 !== Lm ? Lm : null,
        hidden: null === Rm && !0 === am.secret,
        meta: bm(Hm, am),
        progressLimit: (0, xm.Q)(Hm, am),
        companion: null === Rm ? null : null !== (Fm = (0, dm.c)(mm.companions, km)) && void 0 !== Fm ? Fm : null,
        countsIn: (0, xm.H)(Hm, Um),
        countsInMaxPerMinute: (0, xm.T)(Hm, am)
      }
    }

    function km(mm, Hm, Um) {
      var xm, Am;
      const Lm = (0, dm.f)();
      for (const dm of Hm.achUnlocked) Lm[dm] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Um,
        shown: (0, Bm.b)(Dm.i, Um).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Lm,
        claims: Lm,
        counters: (0, dm.f)(),
        xp: null !== (xm = mm.achXp) && void 0 !== xm ? xm : 0,
        level: (0, Pm.o)(null !== (Am = mm.achXp) && void 0 !== Am ? Am : 0),
        unclaimed: [],
        claimable: [],
        showcase: mm.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, dm.f)(),
        otherPlayer: {
          secrets: Hm.achSecrets
        }
      }
    }

    function Rm(mm, Hm) {
      var Um, xm, Am;
      return null !== (Um = (0, dm.c)(null !== (xm = null === (Am = mm.otherPlayer) || void 0 === Am ? void 0 : Am.secrets) && void 0 !== xm ? xm : {}, Hm)) && void 0 !== Um ? Um : 0
    }

    function lm(mm) {
      const Hm = new Map;
      for (const {
          definition: dm
        }
        of mm) {
        var Um;
        if (dm.hint) Hm.set(dm.hint, (null !== (Um = Hm.get(dm.hint)) && void 0 !== Um ? Um : 0) + 1)
      }
      return [...Hm]
    }

    function Im(mm, Hm) {
      const Um = (0, Am.m)(Hm),
        dm = Um && mm.shown.getAchievementSet(Um.scope);
      return dm && Object.hasOwn(dm.achievements, Um.name) ? am(mm, dm, Um.name) : null
    }

    function Nm(mm, Hm) {
      return (0, Lm.f)(Hm) || Object.hasOwn(mm.unlocks, Hm)
    }

    function sm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Hm.achievements).map((Um => am(mm, Hm, Um))).filter((Hm => Nm(mm, Hm.key) && (!(0, xm.db)(Hm.definition, Um) || null !== Hm.unlockedAt)))
    }

    function pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        dm = 0,
        Dm = 0,
        Bm = 0;
      const Pm = [];
      for (const Lm of (0, xm._)(Hm, Um)) {
        const Um = (0, Am.h)(Hm.scope, Lm);
        if (!Nm(mm, Um)) continue;
        Pm.push(Lm);
        const Fm = (0, xm.Z)(Hm.achievements[Lm]);
        Bm += Fm, Object.hasOwn(mm.unlocks, Um) && (dm++, Dm += Object.hasOwn(mm.claims, Um) ? Fm : 0)
      }
      return dm = Math.min(Pm.length, dm + Rm(mm, Hm.scope)), {
        scope: Hm.scope,
        unlocked: dm,
        total: Pm.length,
        toClaim: mm.unclaimed.filter((mm => {
          const Um = (0, Am.m)(mm);
          return (null === Um || void 0 === Um ? void 0 : Um.scope) === Hm.scope && Pm.includes(Um.name)
        })).length,
        earnedXp: Dm,
        totalXp: Bm,
        fraction: 0 === Pm.length ? 0 : dm / Pm.length,
        mastered: Pm.length > 0 && dm === Pm.length
      }
    }

    function Mm(mm) {
      return null === mm.progress ? 0 : mm.progress.value / mm.progress.target
    }

    function Km(mm) {
      return null === mm.unlockedAt && !mm.hidden && !(0, xm.db)(mm.definition) && null !== mm.progress && mm.progress.value > 0
    }

    function Qm(mm, Hm) {
      return Mm(Hm) - Mm(mm) || mm.xp - Hm.xp
    }
    const qm = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function cm(mm) {
      let Hm = mm,
        Um = "";
      for (const [dm, xm] of qm)
        for (; Hm >= dm;) Um += xm, Hm -= dm;
      return Um
    }
  },
  42899: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      getPlayerAchievementsRequest: () => Mm,
      invalidatePlayerAchievements: () => Rm,
      prefetchPlayerAchievements: () => Km,
      usePlayerAchievements: () => Qm
    });
    var dm = Um(50),
      xm = Um(2238),
      Am = Um.n(xm),
      Dm = Um(454),
      Bm = Um(469),
      Pm = Um(2483),
      Lm = Um(1988),
      Fm = Um(2255),
      hm = Um(2251),
      bm = Um(1376);
    const am = new(Am())({
        ttl: 6e4,
        max: 100
      }),
      km = new Set;

    function Rm() {
      am.clear();
      for (const mm of km) mm()
    }

    function lm(mm) {
      var Hm, Um, dm;
      return `${null!==(Hm=mm.playerUrlId)&&void 0!==Hm?Hm:""}|${null!==(Um=mm.playerLowerCaseName)&&void 0!==Um?Um:""}|${null!==(dm=mm.achScope)&&void 0!==dm?dm:""}|${!0===mm.achAll}`
    }
    const Im = new Set([420, 435]),
      Nm = new WeakSet;
    const sm = 1500;

    function pm(mm, Hm) {
      const Um = lm(Hm),
        dm = am.get(Um);
      if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
      const xm = async function(mm, Hm) {
        try {
          return await mm()
        } catch (dm) {
          var Um;
          if (!(dm instanceof Dm.b) || 429 !== dm.httpCode) throw dm;
          if (await (0, Bm.P)((0, Fm.h)(Math.max(sm, null !== (Um = dm.retryAfterMs) && void 0 !== Um ? Um : 0))), !Hm()) throw Nm.add(dm), dm;
          return mm()
        }
      }((() => Lm.d.makeSocialApiRequest("/social/get-player-achievements", mm, Hm)), (() => {
        var mm;
        return (null === (mm = am.get(Um)) || void 0 === mm ? void 0 : mm.response) === xm
      })).then((mm => function(mm) {
        var Hm, Um;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
          achOwnAll: null !== (Um = mm.achOwnAll) && void 0 !== Um ? Um : null
        }
      }(mm)));
      return am.set(Um, {
        userContext: mm,
        response: xm
      }), xm.catch((mm => {
        var Hm;
        ! function(mm) {
          mm instanceof Dm.b && Im.has(mm.httpCode) || mm instanceof Error && Nm.has(mm) || (0, Pm.reportClientError)("uncaught", mm, `achievements_${(0,hm.d)(mm)}`)
        }(mm), (null === (Hm = am.get(Um)) || void 0 === Hm ? void 0 : Hm.response) === xm && am.delete(Um)
      })), xm
    }

    function Mm(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Km(mm, Hm) {
      pm(mm, Mm(Hm))
    }

    function Qm(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm(mm), [Lm, Fm] = (0, dm.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [hm, am] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        const mm = () => {
          am((mm => mm + 1))
        };
        return km.add(mm), () => {
          km.delete(mm)
        }
      }), []), (0, dm.useEffect)((() => {
        if (null === Pm || Um) return;
        let mm = !0;
        return Fm((mm => mm.key === Pm && mm.userContext === Hm && "loaded" === mm.state.status ? mm : {
          key: Pm,
          userContext: Hm,
          state: {
            status: "loading"
          }
        })), pm(Hm, {
          playerUrlId: xm,
          playerLowerCaseName: Am,
          achScope: Dm,
          achAll: Bm
        }).then((Um => {
          mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "loaded",
              response: Um
            }
          })
        })).catch((Um => {
          console.error("Failed to load player achievements", Um), mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Pm, Um, Hm, hm]), Lm.key === Pm ? Lm.state : {
        status: "loading"
      }
    }
  },
  43294: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      f: () => dm,
      j: () => Bm
    });
    const dm = "Plugin|Achievements",
      xm = 8,
      Am = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Dm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function Bm(mm) {
      return Dm(mm) && Am.includes(mm.achKind) ? mm : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45264: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);