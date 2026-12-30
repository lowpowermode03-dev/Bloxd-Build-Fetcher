export const id = 323;
export const ids = [322, 323];
export const modules = {
  44864: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      f: () => gm
    });
    var am = Qm(5268),
      Xm = Qm(1469),
      Om = Qm(42456),
      nm = Qm(1375);

    function gm(mm) {
      return `AchievementDifficulty-${mm}`
    }

    function Ym(mm) {
      let {
        difficulty: xm,
        labelShown: Qm = !0
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)(), cm = am.g.indexOf(xm) + 1;
      return (0, nm.jsxs)("span", {
        className: `AchievementDifficultyPips ${gm(xm)}`,
        children: [(0, nm.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: am.g.map(((mm, xm) => (0, nm.jsx)("span", {
            className: xm < cm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, mm)))
        }), (0, nm.jsx)("span", {
          className: Qm ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Om.o)(Ym, xm)
        })]
      })
    }
  },
  44851: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(1375);

    function gm(mm) {
      let {
        value: xm,
        target: Qm,
        compact: am = !1
      } = mm;
      const {
        t: gm,
        selectedLanguage: Ym
      } = (0, Om.A)(), cm = gm("achievements:progress", {
        value: xm.toLocaleString(Ym.code),
        target: Qm.toLocaleString(Ym.code)
      });
      return (0, nm.jsxs)("div", {
        className: Xm()("AchievementProgress", {
          Compact: am
        }),
        children: [(0, nm.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qm,
          "aria-valuenow": xm,
          "aria-valuetext": cm,
          children: (0, nm.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*xm/Qm)}%`
            }
          })
        }), (0, nm.jsx)("span", {
          className: "AchievementProgressLabel",
          children: cm
        })]
      })
    }
  },
  44890: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(1835),
      gm = Qm(42456),
      Ym = Qm(1375);

    function cm(mm) {
      let {
        rarity: xm,
        className: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: cm
      } = (0, Om.A)();
      return (0, Ym.jsxs)("span", {
        className: Xm()("AchievementRarityLabel", `AchievementRarity-${xm.tier}`, Qm),
        children: [(0, Ym.jsx)(nm.d, {
          name: "gem"
        }), (0, gm.v)(am, cm.code, xm)]
      })
    }
  },
  44875: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Km,
      c: () => Fm,
      d: () => ym,
      e: () => Dm,
      i: () => gm,
      m: () => em,
      n: () => um,
      p: () => Pm,
      r: () => Vm,
      v: () => cm,
      y: () => bm
    });
    var am = Qm(5268),
      Xm = Qm(44843),
      Om = Qm(44884);

    function nm(mm) {
      var xm, Qm;
      const am = mm.filter((mm => null !== mm.unlockedAt)),
        Xm = null !== (xm = am.at(-1)) && void 0 !== xm ? xm : mm[0],
        Om = null !== (Qm = mm.slice(null === Xm.unlockedAt ? 0 : mm.indexOf(Xm) + 1).find((mm => null === mm.unlockedAt))) && void 0 !== Qm ? Qm : null,
        nm = am.filter((mm => mm.toClaim));
      return {
        key: mm[0].key,
        tiers: mm,
        face: Xm,
        next: Om,
        toClaim: nm
      }
    }

    function gm(mm) {
      if (0 === mm.toClaim.length) return null;
      const xm = mm.toClaim.filter((mm => mm.claimableHere)),
        Qm = xm.length > 0 ? xm : mm.toClaim;
      let am = 0;
      for (const Xm of Qm) am += Xm.xp;
      return {
        keys: xm.map((mm => mm.key)),
        xp: am,
        rewards: (0, Xm.e)(Qm.map((mm => mm.reward))),
        here: xm.length > 0
      }
    }

    function Ym(mm) {
      let xm = null;
      for (const Qm of mm.toClaim) Qm.claimableHere && (null === xm || Qm.unlockedAt > xm) && (xm = Qm.unlockedAt);
      return xm
    }

    function cm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return ym((0, Om.s)(mm, xm, Qm).filter((mm => !(0, am.cb)(mm.definition, Qm))), (0, am.U)(xm))
    }

    function Km(mm, xm) {
      return (0, am.Y)(mm, xm).length > 0
    }

    function ym(mm, xm) {
      const Qm = new Map(mm.map((mm => [mm.id, mm]))),
        am = new Map;
      for (const Om of xm) {
        const mm = Om.ids.flatMap((mm => {
          var xm;
          return null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : []
        }));
        for (const xm of Om.ids) am.set(xm, mm)
      }
      const Xm = [];
      for (const Om of mm) {
        const mm = am.get(Om.id);
        mm ? mm[0] === Om && Xm.push(nm(mm)) : Xm.push(nm([Om]))
      }
      return Xm
    }

    function em(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Qm = mm.scopes.filter((mm => mm !== am._)),
        Xm = mm => {
          if (mm.scope === am._) return Qm.length;
          const xm = Qm.indexOf(mm.scope);
          return -1 === xm ? Qm.length + 1 : xm
        };
      return mm.shown.sets.filter((mm => Km(mm, xm))).sort(((mm, xm) => Xm(mm) - Xm(xm)))
    }

    function Fm(mm, xm) {
      return mm.tiers.some((mm => mm.key === xm))
    }

    function bm(mm, xm) {
      var Qm;
      return null !== (Qm = mm.tiers.find((mm => mm.key === xm))) && void 0 !== Qm ? Qm : mm.face
    }

    function Vm(mm, xm) {
      return mm.tiers.filter((mm => mm !== xm))
    }

    function Dm(mm, xm) {
      var Qm;
      return null !== (Qm = mm.find((mm => Fm(mm, xm)))) && void 0 !== Qm ? Qm : null
    }

    function um(mm) {
      var xm, Qm;
      let am = null;
      for (const nm of mm) {
        var Xm;
        const {
          next: mm
        } = nm;
        if (!mm || !(0, Om.z)(mm)) continue;
        const xm = null === (Xm = am) || void 0 === Xm ? void 0 : Xm.next;
        (!xm || (0, Om.h)(mm, xm) < 0) && (am = nm)
      }
      return null !== (xm = null === (Qm = am) || void 0 === Qm ? void 0 : Qm.key) && void 0 !== xm ? xm : null
    }

    function Pm(mm, xm) {
      var Qm, am, Xm, nm, gm;
      let cm = null;
      for (const Om of xm) {
        const mm = Ym(Om);
        null !== mm && (null === cm || mm > cm.at) && (cm = {
          key: Om.key,
          at: mm
        })
      }
      if (cm) return cm.key;
      const Km = null === (Qm = xm[0]) || void 0 === Qm ? void 0 : Qm.face.scope,
        ym = void 0 !== Km && mm.scopes.includes(Km) ? um(xm) : null;
      if (null !== ym) return ym;
      const em = null !== (am = null !== (Xm = null !== (nm = xm.find((mm => {
        let {
          next: xm
        } = mm;
        return null !== xm && (0, Om.z)(xm)
      }))) && void 0 !== nm ? nm : xm.find((mm => {
        let {
          next: xm
        } = mm;
        return null !== xm && !xm.hidden
      }))) && void 0 !== Xm ? Xm : xm.find((mm => {
        let {
          next: xm
        } = mm;
        return null !== xm
      }))) && void 0 !== am ? am : xm[0];
      return null !== (gm = null === em || void 0 === em ? void 0 : em.key) && void 0 !== gm ? gm : null
    }
  },
  44831: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      f: () => cm,
      i: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(44834);

    function Om(mm) {
      let {
        achRarities: xm
      } = mm;
      return new Map(Object.entries(xm).map((mm => {
        let [xm, {
          achPercent: Qm,
          achTier: am
        }] = mm;
        return [xm, {
          percent: Qm,
          tier: am
        }]
      })))
    }
    var nm = Qm(1994),
      gm = Qm(1397),
      Ym = Qm(16);

    function cm() {
      const [mm, xm] = (0, am.useState)((() => Xm.achievementClientState.getSnapshot()));
      return (0, am.useEffect)((() => (xm(Xm.achievementClientState.getSnapshot()), Xm.achievementClientState.subscribe((() => {
        xm(Xm.achievementClientState.getSnapshot())
      })))), []), mm
    }
    const Km = new class {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = mm, this.now = xm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Om(mm))
        }), (mm => {
          console.error("Failed to load achievement rarities", mm)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(mm) {
        this.mocked = !0, this.set(Om(mm))
      }
      set(mm) {
        this.rarities = mm;
        for (const xm of this.listeners) xm()
      }
    }((async () => nm.b.makeSocialApiRequest("/social/get-achievement-rarity", await gm.userContextManager.getCurrentUserContext())));

    function ym() {
      const [mm, xm] = (0, am.useState)((() => Km.get()));
      return (0, am.useEffect)((() => (Km.load(), xm(Km.get()), Km.subscribe((() => {
        xm(Km.get())
      })))), []), mm
    }
    const em = (0, am.createContext)(null);

    function Fm() {
      const mm = (0, am.useContext)(em),
        {
          gameState: xm
        } = (0, Ym.s)(["gameState"]),
        {
          hasRecord: Qm
        } = cm();
      return null !== mm && void 0 !== mm ? mm : "inGame" === xm && Qm
    }
  },
  44869: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => ym,
      c: () => Vm,
      e: () => Jm,
      i: () => Pm,
      l: () => um,
      o: () => Dm,
      q: () => Am
    });
    var am = Qm(54),
      Xm = Qm(5268),
      Om = Qm(44875),
      nm = Qm(42456),
      gm = Qm(44884);
    const Ym = 6e4,
      cm = 60 * Ym,
      Km = 24 * cm;

    function ym(mm, xm) {
      const Qm = mm - xm;
      return Qm <= 0 ? null : Qm >= Km ? {
        unit: "days",
        count: Math.floor(Qm / Km)
      } : Qm >= cm ? {
        unit: "hours",
        count: Math.floor(Qm / cm)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Qm / Ym))
      }
    }

    function em(mm) {
      let {
        retiresAt: xm
      } = mm;
      return void 0 === xm ? null : Date.parse(xm)
    }

    function Fm(mm) {
      return mm.hidesCountdown ? null : em(mm)
    }

    function bm(mm, xm) {
      return (0, Xm.cb)(mm, xm) ? null : Fm(mm)
    }

    function Vm(mm, xm) {
      let Qm = null;
      for (const am of mm.tiers) {
        const mm = null === am.unlockedAt ? bm(am.definition, xm) : null;
        null !== mm && (null === Qm || mm < Qm) && (Qm = mm)
      }
      return Qm
    }

    function Dm(mm) {
      const xm = Object.values(mm.achievements).map((mm => {
        var xm;
        return null !== (xm = Fm(mm)) && void 0 !== xm ? xm : Number.NaN
      }));
      return xm.length > 0 && !Number.isNaN(xm[0]) && xm.every((mm => mm === xm[0])) ? xm[0] : null
    }

    function um(mm) {
      if (void 0 === mm.retiresAt) return null;
      const xm = void 0 === mm.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(mm.addedAt);
      return Math.max(xm, Date.parse(mm.retiresAt) - Km)
    }

    function Pm(mm, xm, Qm, am) {
      let {
        definition: Om,
        unlockedAt: gm
      } = Qm;
      const Ym = null === gm ? bm(Om, am) : null,
        cm = null === Ym ? null : ym(Ym, am);
      if (null !== cm) return (0, nm.p)(mm, xm, cm);
      if (!(0, Xm.cb)(Om, am)) return null;
      const Km = um(Om);
      return null === Km ? mm("achievements:limitedTime") : mm("achievements:limitedTimeOn", {
        date: (0, nm.h)(xm, Km)
      })
    }

    function tm(mm, xm, Qm) {
      const am = Object.keys(xm.achievements).filter((mm => (0, Xm.cb)(xm.achievements[mm], Qm))).map((Qm => (0, gm.n)(mm, xm, Qm))).filter((mm => null !== mm.unlockedAt)),
        nm = Object.keys(xm.counters).map((mm => ({
          counter: mm,
          ids: (0, Xm.J)(xm, mm)
        })));
      return (0, Om.d)(am, nm)
    }

    function Jm(mm, xm) {
      const Qm = [],
        am = [];
      for (const Xm of mm.shown.sets) {
        const nm = tm(mm, Xm, xm);
        0 !== nm.length && ((0, Om.B)(Xm, xm) ? Qm.push(...nm) : am.push({
          set: Xm,
          badges: nm
        }))
      }
      return Qm.length > 0 ? [{
        set: null,
        badges: Qm
      }, ...am] : am
    }

    function Am(mm) {
      const [xm, Qm] = (0, am.useState)(Date.now);
      let Om = Number.POSITIVE_INFINITY;
      for (const am of mm)
        for (const mm of Object.values(am.achievements)) {
          const Qm = (0, Xm.cb)(mm, xm) ? null : em(mm);
          Om = Math.min(Om, null !== Qm && void 0 !== Qm ? Qm : Number.POSITIVE_INFINITY)
        }
      return (0, am.useEffect)((() => {
        if (Om === Number.POSITIVE_INFINITY) return;
        const mm = setTimeout((() => {
          Qm(Date.now())
        }), Math.min(Ym, Om - xm));
        return () => {
          clearTimeout(mm)
        }
      }), [xm, Om]), xm
    }
  },
  44884: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Jm,
      G: () => Sm,
      e: () => bm,
      h: () => km,
      l: () => um,
      n: () => Fm,
      p: () => Dm,
      s: () => tm,
      w: () => Vm,
      z: () => Zm
    });
    var am = Qm(123),
      Xm = Qm(5268),
      Om = Qm(5261),
      nm = Qm(42432),
      gm = Qm(44811),
      Ym = Qm(42005),
      cm = Qm(5252);
    const Km = new Map;

    function ym(mm) {
      let xm = Km.get(mm);
      if (!xm) {
        xm = new Map;
        for (const Qm of (0, Xm.U)(mm)) Qm.ids.forEach(((mm, am) => {
          xm.set(mm, {
            index: am + 1,
            count: Qm.ids.length
          })
        }));
        Km.set(mm, xm)
      }
      return xm
    }

    function em(mm, xm) {
      var Qm;
      const am = null === (Qm = xm.progress) || void 0 === Qm ? void 0 : Qm.counter;
      return mm.scope === Xm._ && void 0 !== am && Xm.x.includes(am)
    }

    function Fm(mm, xm, Qm) {
      var gm, Ym, cm, Km;
      const Fm = xm.achievements[Qm],
        bm = (0, Om.h)(xm.scope, Qm),
        Vm = Object.hasOwn(mm.unlocks, bm) ? mm.unlocks[bm] : null,
        Dm = mm.unclaimed.includes(bm),
        um = null !== (gm = null === (Ym = Fm.progress) || void 0 === Ym ? void 0 : Ym.target) && void 0 !== gm ? gm : 0,
        Pm = Fm.progress && (0, Om.h)(xm.scope, Fm.progress.counter),
        tm = Pm && Object.hasOwn(mm.counters, Pm) ? mm.counters[Pm] : 0,
        Jm = void 0 !== mm.otherPlayer,
        Am = !Jm && null === Vm && void 0 !== Fm.progress && um > 1;
      return {
        key: bm,
        scope: xm.scope,
        id: Qm,
        definition: Fm,
        difficulty: (0, Xm.F)(Fm),
        xp: (0, Xm.X)(Fm),
        unlockedAt: Vm,
        undated: Jm && null !== Vm,
        toClaim: Dm,
        claimableHere: Dm && nm.f.isClaimableIn(bm, mm.rewardScopes),
        reward: nm.f.getReward(bm),
        progress: Am ? {
          value: Math.min(tm, um),
          target: um
        } : null,
        tier: null !== (cm = ym(xm).get(Qm)) && void 0 !== cm ? cm : null,
        hidden: null === Vm && !0 === Fm.secret,
        meta: em(xm, Fm),
        progressLimit: (0, Xm.N)(xm, Fm),
        companion: null === Vm ? null : null !== (Km = (0, am.b)(mm.companions, bm)) && void 0 !== Km ? Km : null,
        countsIn: (0, Xm.C)(xm, Qm),
        countsInMaxPerMinute: (0, Xm.Q)(xm, Fm)
      }
    }

    function bm(mm, xm, Qm) {
      var Xm, Om;
      const cm = (0, am.d)();
      for (const am of xm.achUnlocked) cm[am] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Qm,
        shown: (0, gm.e)(nm.f, Qm).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: cm,
        claims: cm,
        counters: (0, am.d)(),
        xp: null !== (Xm = mm.achXp) && void 0 !== Xm ? Xm : 0,
        level: (0, Ym.n)(null !== (Om = mm.achXp) && void 0 !== Om ? Om : 0),
        unclaimed: [],
        claimable: [],
        showcase: mm.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, am.d)(),
        otherPlayer: {
          secrets: xm.achSecrets
        }
      }
    }

    function Vm(mm, xm) {
      var Qm, Xm, Om;
      return null !== (Qm = (0, am.b)(null !== (Xm = null === (Om = mm.otherPlayer) || void 0 === Om ? void 0 : Om.secrets) && void 0 !== Xm ? Xm : {}, xm)) && void 0 !== Qm ? Qm : 0
    }

    function Dm(mm) {
      const xm = new Map;
      for (const {
          definition: am
        }
        of mm) {
        var Qm;
        if (am.hint) xm.set(am.hint, (null !== (Qm = xm.get(am.hint)) && void 0 !== Qm ? Qm : 0) + 1)
      }
      return [...xm]
    }

    function um(mm, xm) {
      const Qm = (0, Om.m)(xm),
        am = Qm && mm.shown.getAchievementSet(Qm.scope);
      return am && Object.hasOwn(am.achievements, Qm.name) ? Fm(mm, am, Qm.name) : null
    }

    function Pm(mm, xm) {
      return (0, cm.g)(xm) || Object.hasOwn(mm.unlocks, xm)
    }

    function tm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(xm.achievements).map((Qm => Fm(mm, xm, Qm))).filter((xm => Pm(mm, xm.key) && (!(0, Xm.cb)(xm.definition, Qm) || null !== xm.unlockedAt)))
    }

    function Jm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        am = 0,
        nm = 0,
        gm = 0;
      const Ym = [];
      for (const cm of (0, Xm.Y)(xm, Qm)) {
        const Qm = (0, Om.h)(xm.scope, cm);
        if (!Pm(mm, Qm)) continue;
        Ym.push(cm);
        const Km = (0, Xm.X)(xm.achievements[cm]);
        gm += Km, Object.hasOwn(mm.unlocks, Qm) && (am++, nm += Object.hasOwn(mm.claims, Qm) ? Km : 0)
      }
      return am = Math.min(Ym.length, am + Vm(mm, xm.scope)), {
        scope: xm.scope,
        unlocked: am,
        total: Ym.length,
        toClaim: mm.unclaimed.filter((mm => {
          const Qm = (0, Om.m)(mm);
          return (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === xm.scope && Ym.includes(Qm.name)
        })).length,
        earnedXp: nm,
        totalXp: gm,
        fraction: 0 === Ym.length ? 0 : am / Ym.length,
        mastered: Ym.length > 0 && am === Ym.length
      }
    }

    function Am(mm) {
      return null === mm.progress ? 0 : mm.progress.value / mm.progress.target
    }

    function Zm(mm) {
      return null === mm.unlockedAt && !mm.hidden && !(0, Xm.cb)(mm.definition) && null !== mm.progress && mm.progress.value > 0
    }

    function km(mm, xm) {
      return Am(xm) - Am(mm) || mm.xp - xm.xp
    }
    const om = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Sm(mm) {
      let xm = mm,
        Qm = "";
      for (const [am, Xm] of om)
        for (; xm >= am;) Qm += Xm, xm -= am;
      return Qm
    }
  },
  42472: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      getPlayerAchievementsRequest: () => Am,
      invalidatePlayerAchievements: () => Vm,
      prefetchPlayerAchievements: () => Zm,
      usePlayerAchievements: () => km
    });
    var am = Qm(54),
      Xm = Qm(2229),
      Om = Qm.n(Xm),
      nm = Qm(433),
      gm = Qm(447),
      Ym = Qm(2469),
      cm = Qm(1994),
      Km = Qm(2244),
      ym = Qm(2238),
      em = Qm(1394);
    const Fm = new(Om())({
        ttl: 6e4,
        max: 100
      }),
      bm = new Set;

    function Vm() {
      Fm.clear();
      for (const mm of bm) mm()
    }

    function Dm(mm) {
      var xm, Qm, am;
      return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
    }
    const um = new Set([420, 435]),
      Pm = new WeakSet;
    const tm = 1500;

    function Jm(mm, xm) {
      const Qm = Dm(xm),
        am = Fm.get(Qm);
      if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
      const Xm = async function(mm, xm) {
        try {
          return await mm()
        } catch (am) {
          var Qm;
          if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
          if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
          return mm()
        }
      }((() => cm.b.makeSocialApiRequest("/social/get-player-achievements", mm, xm)), (() => {
        var mm;
        return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
      })).then((mm => function(mm) {
        var xm, Qm;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
          achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
        }
      }(mm)));
      return Fm.set(Qm, {
        userContext: mm,
        response: Xm
      }), Xm.catch((mm => {
        var xm;
        ! function(mm) {
          mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
        }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
      })), Xm
    }

    function Am(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Zm(mm, xm) {
      Jm(mm, Am(xm))
    }

    function km(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm(mm), [cm, Km] = (0, am.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ym, Fm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        const mm = () => {
          Fm((mm => mm + 1))
        };
        return bm.add(mm), () => {
          bm.delete(mm)
        }
      }), []), (0, am.useEffect)((() => {
        if (null === Ym || Qm) return;
        let mm = !0;
        return Km((mm => mm.key === Ym && mm.userContext === xm && "loaded" === mm.state.status ? mm : {
          key: Ym,
          userContext: xm,
          state: {
            status: "loading"
          }
        })), Jm(xm, {
          playerUrlId: Xm,
          playerLowerCaseName: Om,
          achScope: nm,
          achAll: gm
        }).then((Qm => {
          mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "loaded",
              response: Qm
            }
          })
        })).catch((Qm => {
          console.error("Failed to load player achievements", Qm), mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Ym, Qm, xm, ym]), cm.key === Ym ? cm.state : {
        status: "loading"
      }
    }
  },
  42916: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      e: () => am,
      h: () => gm
    });
    const am = "Plugin|Achievements",
      Xm = 8,
      Om = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function nm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function gm(mm) {
      return nm(mm) && Om.includes(mm.achKind) ? mm : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44855: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);