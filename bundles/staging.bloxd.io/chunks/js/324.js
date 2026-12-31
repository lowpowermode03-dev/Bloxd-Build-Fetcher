export const id = 324;
export const ids = [323, 324];
export const modules = {
  45454: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => HU
    });
    var EU = aU(5324),
      cU = aU(1609),
      XU = aU(43085),
      dU = aU(1455);

    function HU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function sU(UU) {
      let {
        difficulty: pU,
        labelShown: aU = !0
      } = UU;
      const {
        t: sU
      } = (0, cU.J)(), hU = EU.f.indexOf(pU) + 1;
      return (0, dU.jsxs)("span", {
        className: `AchievementDifficultyPips ${HU(pU)}`,
        children: [(0, dU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: EU.f.map(((UU, pU) => (0, dU.jsx)("span", {
            className: pU < hU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, dU.jsx)("span", {
          className: aU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, XU.p)(sU, pU)
        })]
      })
    }
  },
  45444: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(1455);

    function HU(UU) {
      let {
        value: pU,
        target: aU,
        compact: EU = !1
      } = UU;
      const {
        t: HU,
        selectedLanguage: sU
      } = (0, XU.J)(), hU = HU("achievements:progress", {
        value: pU.toLocaleString(sU.code),
        target: aU.toLocaleString(sU.code)
      });
      return (0, dU.jsxs)("div", {
        className: cU()("AchievementProgress", {
          Compact: EU
        }),
        children: [(0, dU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aU,
          "aria-valuenow": pU,
          "aria-valuetext": hU,
          children: (0, dU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*pU/aU)}%`
            }
          })
        }), (0, dU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: hU
        })]
      })
    }
  },
  45470: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(1932),
      HU = aU(43085),
      sU = aU(1455);

    function hU(UU) {
      let {
        rarity: pU,
        className: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: hU
      } = (0, XU.J)();
      return (0, sU.jsxs)("span", {
        className: cU()("AchievementRarityLabel", `AchievementRarity-${pU.tier}`, aU),
        children: [(0, sU.jsx)(dU.d, {
          name: "gem"
        }), (0, HU.y)(EU, hU.code, pU)]
      })
    }
  },
  45461: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU,
      d: () => vU,
      f: () => VU,
      g: () => HU,
      j: () => AU,
      k: () => bU,
      n: () => CU,
      r: () => KU,
      t: () => hU,
      w: () => MU,
      z: () => DU
    });
    var EU = aU(5324),
      cU = aU(45434),
      XU = aU(45465);

    function dU(UU) {
      var pU, aU;
      const EU = UU.filter((UU => null !== UU.unlockedAt)),
        cU = null !== (pU = EU.at(-1)) && void 0 !== pU ? pU : UU[0],
        XU = null !== (aU = UU.slice(null === cU.unlockedAt ? 0 : UU.indexOf(cU) + 1).find((UU => null === UU.unlockedAt))) && void 0 !== aU ? aU : null,
        dU = EU.filter((UU => UU.toClaim));
      return {
        key: UU[0].key,
        tiers: UU,
        face: cU,
        next: XU,
        toClaim: dU
      }
    }

    function HU(UU) {
      if (0 === UU.toClaim.length) return null;
      const pU = UU.toClaim.filter((UU => UU.claimableHere)),
        aU = pU.length > 0 ? pU : UU.toClaim;
      let EU = 0;
      for (const cU of aU) EU += cU.xp;
      return {
        keys: pU.map((UU => UU.key)),
        xp: EU,
        rewards: (0, cU.g)(aU.map((UU => UU.reward))),
        here: pU.length > 0
      }
    }

    function sU(UU) {
      let pU = null;
      for (const aU of UU.toClaim) aU.claimableHere && (null === pU || aU.unlockedAt > pU) && (pU = aU.unlockedAt);
      return pU
    }

    function hU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return vU((0, XU.r)(UU, pU, aU).filter((UU => !(0, EU.ib)(UU.definition, aU))), (0, EU.Z)(pU))
    }

    function DU(UU, pU) {
      return (0, EU.eb)(UU, pU).length > 0
    }

    function vU(UU, pU) {
      const aU = new Map(UU.map((UU => [UU.id, UU]))),
        EU = new Map;
      for (const XU of pU) {
        const UU = XU.ids.flatMap((UU => {
          var pU;
          return null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : []
        }));
        for (const pU of XU.ids) EU.set(pU, UU)
      }
      const cU = [];
      for (const XU of UU) {
        const UU = EU.get(XU.id);
        UU ? UU[0] === XU && cU.push(dU(UU)) : cU.push(dU([XU]))
      }
      return cU
    }

    function AU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const aU = UU.scopes.filter((UU => UU !== EU.fb)),
        cU = UU => {
          if (UU.scope === EU.fb) return aU.length;
          const pU = aU.indexOf(UU.scope);
          return -1 === pU ? aU.length + 1 : pU
        };
      return UU.shown.sets.filter((UU => DU(UU, pU))).sort(((UU, pU) => cU(UU) - cU(pU)))
    }

    function nU(UU, pU) {
      return UU.tiers.some((UU => UU.key === pU))
    }

    function MU(UU, pU) {
      var aU;
      return null !== (aU = UU.tiers.find((UU => UU.key === pU))) && void 0 !== aU ? aU : UU.face
    }

    function KU(UU, pU) {
      return UU.tiers.filter((UU => UU !== pU))
    }

    function VU(UU, pU) {
      var aU;
      return null !== (aU = UU.find((UU => nU(UU, pU)))) && void 0 !== aU ? aU : null
    }

    function bU(UU) {
      var pU, aU;
      let EU = null;
      for (const dU of UU) {
        var cU;
        const {
          next: UU
        } = dU;
        if (!UU || !(0, XU.y)(UU)) continue;
        const pU = null === (cU = EU) || void 0 === cU ? void 0 : cU.next;
        (!pU || (0, XU.g)(UU, pU) < 0) && (EU = dU)
      }
      return null !== (pU = null === (aU = EU) || void 0 === aU ? void 0 : aU.key) && void 0 !== pU ? pU : null
    }

    function CU(UU, pU) {
      var aU, EU, cU, dU, HU;
      let hU = null;
      for (const XU of pU) {
        const UU = sU(XU);
        null !== UU && (null === hU || UU > hU.at) && (hU = {
          key: XU.key,
          at: UU
        })
      }
      if (hU) return hU.key;
      const DU = null === (aU = pU[0]) || void 0 === aU ? void 0 : aU.face.scope,
        vU = void 0 !== DU && UU.scopes.includes(DU) ? bU(pU) : null;
      if (null !== vU) return vU;
      const AU = null !== (EU = null !== (cU = null !== (dU = pU.find((UU => {
        let {
          next: pU
        } = UU;
        return null !== pU && (0, XU.y)(pU)
      }))) && void 0 !== dU ? dU : pU.find((UU => {
        let {
          next: pU
        } = UU;
        return null !== pU && !pU.hidden
      }))) && void 0 !== cU ? cU : pU.find((UU => {
        let {
          next: pU
        } = UU;
        return null !== pU
      }))) && void 0 !== EU ? EU : pU[0];
      return null !== (HU = null === AU || void 0 === AU ? void 0 : AU.key) && void 0 !== HU ? HU : null
    }
  },
  45423: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU,
      f: () => hU,
      g: () => nU
    });
    var EU = aU(76),
      cU = aU(45428);

    function XU(UU) {
      let {
        achRarities: pU
      } = UU;
      return new Map(Object.entries(pU).map((UU => {
        let [pU, {
          achPercent: aU,
          achTier: EU
        }] = UU;
        return [pU, {
          percent: aU,
          tier: EU
        }]
      })))
    }
    var dU = aU(2056),
      HU = aU(1484),
      sU = aU(28);

    function hU() {
      const [UU, pU] = (0, EU.useState)((() => cU.achievementClientState.getSnapshot()));
      return (0, EU.useEffect)((() => (pU(cU.achievementClientState.getSnapshot()), cU.achievementClientState.subscribe((() => {
        pU(cU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const DU = new class {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = pU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load() {
        const UU = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
          this.mocked || this.set(XU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(XU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const pU of this.listeners) pU()
      }
    }((async () => dU.e.makeSocialApiRequest("/social/get-achievement-rarity", await HU.userContextManager.getCurrentUserContext())));

    function vU() {
      const [UU, pU] = (0, EU.useState)((() => DU.get()));
      return (0, EU.useEffect)((() => (DU.load(), pU(DU.get()), DU.subscribe((() => {
        pU(DU.get())
      })))), []), UU
    }
    const AU = (0, EU.createContext)(null);

    function nU() {
      const UU = (0, EU.useContext)(AU),
        {
          gameState: pU
        } = (0, sU.o)(["gameState"]),
        {
          hasRecord: aU
        } = hU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === pU && aU
    }
  },
  45457: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU,
      e: () => KU,
      h: () => TU,
      l: () => CU,
      o: () => bU,
      p: () => VU,
      r: () => fU
    });
    var EU = aU(76),
      cU = aU(5324),
      XU = aU(45461),
      dU = aU(43085),
      HU = aU(45465);
    const sU = 6e4,
      hU = 60 * sU,
      DU = 24 * hU;

    function vU(UU, pU) {
      const aU = UU - pU;
      return aU <= 0 ? null : aU >= DU ? {
        unit: "days",
        count: Math.floor(aU / DU)
      } : aU >= hU ? {
        unit: "hours",
        count: Math.floor(aU / hU)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(aU / sU))
      }
    }

    function AU(UU) {
      let {
        retiresAt: pU
      } = UU;
      return void 0 === pU ? null : Date.parse(pU)
    }

    function nU(UU) {
      return UU.hidesCountdown ? null : AU(UU)
    }

    function MU(UU, pU) {
      return (0, cU.ib)(UU, pU) ? null : nU(UU)
    }

    function KU(UU, pU) {
      let aU = null;
      for (const EU of UU.tiers) {
        const UU = null === EU.unlockedAt ? MU(EU.definition, pU) : null;
        null !== UU && (null === aU || UU < aU) && (aU = UU)
      }
      return aU
    }

    function VU(UU) {
      const pU = Object.values(UU.achievements).map((UU => {
        var pU;
        return null !== (pU = nU(UU)) && void 0 !== pU ? pU : Number.NaN
      }));
      return pU.length > 0 && !Number.isNaN(pU[0]) && pU.every((UU => UU === pU[0])) ? pU[0] : null
    }

    function bU(UU) {
      if (void 0 === UU.retiresAt) return null;
      const pU = void 0 === UU.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(UU.addedAt);
      return Math.max(pU, Date.parse(UU.retiresAt) - DU)
    }

    function CU(UU, pU, aU, EU) {
      let {
        definition: XU,
        unlockedAt: HU
      } = aU;
      const sU = null === HU ? MU(XU, EU) : null,
        hU = null === sU ? null : vU(sU, EU);
      if (null !== hU) return (0, dU.t)(UU, pU, hU);
      if (!(0, cU.ib)(XU, EU)) return null;
      const DU = bU(XU);
      return null === DU ? UU("achievements:limitedTime") : UU("achievements:limitedTimeOn", {
        date: (0, dU.f)(pU, DU)
      })
    }

    function rU(UU, pU, aU) {
      const EU = Object.keys(pU.achievements).filter((UU => (0, cU.ib)(pU.achievements[UU], aU))).map((aU => (0, HU.n)(UU, pU, aU))).filter((UU => null !== UU.unlockedAt)),
        dU = Object.keys(pU.counters).map((UU => ({
          counter: UU,
          ids: (0, cU.L)(pU, UU)
        })));
      return (0, XU.d)(EU, dU)
    }

    function TU(UU, pU) {
      const aU = [],
        EU = [];
      for (const cU of UU.shown.sets) {
        const dU = rU(UU, cU, pU);
        0 !== dU.length && ((0, XU.z)(cU, pU) ? aU.push(...dU) : EU.push({
          set: cU,
          badges: dU
        }))
      }
      return aU.length > 0 ? [{
        set: null,
        badges: aU
      }, ...EU] : EU
    }

    function fU(UU) {
      const [pU, aU] = (0, EU.useState)(Date.now);
      let XU = Number.POSITIVE_INFINITY;
      for (const EU of UU)
        for (const UU of Object.values(EU.achievements)) {
          const aU = (0, cU.ib)(UU, pU) ? null : AU(UU);
          XU = Math.min(XU, null !== aU && void 0 !== aU ? aU : Number.POSITIVE_INFINITY)
        }
      return (0, EU.useEffect)((() => {
        if (XU === Number.POSITIVE_INFINITY) return;
        const UU = setTimeout((() => {
          aU(Date.now())
        }), Math.min(sU, XU - pU));
        return () => {
          clearTimeout(UU)
        }
      }), [pU, XU]), pU
    }
  },
  45465: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => TU,
      F: () => RU,
      d: () => MU,
      g: () => qU,
      k: () => bU,
      n: () => nU,
      q: () => VU,
      r: () => rU,
      v: () => KU,
      y: () => WU
    });
    var EU = aU(139),
      cU = aU(5324),
      XU = aU(5320),
      dU = aU(43069),
      HU = aU(45405),
      sU = aU(42606),
      hU = aU(5307);
    const DU = new Map;

    function vU(UU) {
      let pU = DU.get(UU);
      if (!pU) {
        pU = new Map;
        for (const aU of (0, cU.Z)(UU)) aU.ids.forEach(((UU, EU) => {
          pU.set(UU, {
            index: EU + 1,
            count: aU.ids.length
          })
        }));
        DU.set(UU, pU)
      }
      return pU
    }

    function AU(UU, pU) {
      var aU;
      const EU = null === (aU = pU.progress) || void 0 === aU ? void 0 : aU.counter;
      return UU.scope === cU.fb && void 0 !== EU && cU.D.includes(EU)
    }

    function nU(UU, pU, aU) {
      var HU, sU, hU, DU;
      const nU = pU.achievements[aU],
        MU = (0, XU.g)(pU.scope, aU),
        KU = Object.hasOwn(UU.unlocks, MU) ? UU.unlocks[MU] : null,
        VU = UU.unclaimed.includes(MU),
        bU = null !== (HU = null === (sU = nU.progress) || void 0 === sU ? void 0 : sU.target) && void 0 !== HU ? HU : 0,
        CU = nU.progress && (0, XU.g)(pU.scope, nU.progress.counter),
        rU = CU && Object.hasOwn(UU.counters, CU) ? UU.counters[CU] : 0,
        TU = void 0 !== UU.otherPlayer,
        fU = !TU && null === KU && void 0 !== nU.progress && bU > 1;
      return {
        key: MU,
        scope: pU.scope,
        id: aU,
        definition: nU,
        difficulty: (0, cU.J)(nU),
        xp: (0, cU.bb)(nU),
        unlockedAt: KU,
        undated: TU && null !== KU,
        toClaim: VU,
        claimableHere: VU && dU.h.isClaimableIn(MU, UU.rewardScopes),
        reward: dU.h.getReward(MU),
        progress: fU ? {
          value: Math.min(rU, bU),
          target: bU
        } : null,
        tier: null !== (hU = vU(pU).get(aU)) && void 0 !== hU ? hU : null,
        hidden: null === KU && !0 === nU.secret,
        meta: AU(pU, nU),
        progressLimit: (0, cU.O)(pU, nU),
        companion: null === KU ? null : null !== (DU = (0, EU.c)(UU.companions, MU)) && void 0 !== DU ? DU : null,
        countsIn: (0, cU.H)(pU, aU),
        countsInMaxPerMinute: (0, cU.R)(pU, nU)
      }
    }

    function MU(UU, pU, aU) {
      var cU, XU;
      const hU = (0, EU.k)();
      for (const EU of pU.achUnlocked) hU[EU] = 0;
      return {
        hasRecord: !0,
        releasedScopes: aU,
        shown: (0, HU.d)(dU.h, aU).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: hU,
        claims: hU,
        counters: (0, EU.k)(),
        xp: null !== (cU = UU.achXp) && void 0 !== cU ? cU : 0,
        level: (0, sU.m)(null !== (XU = UU.achXp) && void 0 !== XU ? XU : 0),
        unclaimed: [],
        claimable: [],
        showcase: UU.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, EU.k)(),
        otherPlayer: {
          secrets: pU.achSecrets
        }
      }
    }

    function KU(UU, pU) {
      var aU, cU, XU;
      return null !== (aU = (0, EU.c)(null !== (cU = null === (XU = UU.otherPlayer) || void 0 === XU ? void 0 : XU.secrets) && void 0 !== cU ? cU : {}, pU)) && void 0 !== aU ? aU : 0
    }

    function VU(UU) {
      const pU = new Map;
      for (const {
          definition: EU
        }
        of UU) {
        var aU;
        if (EU.hint) pU.set(EU.hint, (null !== (aU = pU.get(EU.hint)) && void 0 !== aU ? aU : 0) + 1)
      }
      return [...pU]
    }

    function bU(UU, pU) {
      const aU = (0, XU.l)(pU),
        EU = aU && UU.shown.getAchievementSet(aU.scope);
      return EU && Object.hasOwn(EU.achievements, aU.name) ? nU(UU, EU, aU.name) : null
    }

    function CU(UU, pU) {
      return (0, hU.e)(pU) || Object.hasOwn(UU.unlocks, pU)
    }

    function rU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(pU.achievements).map((aU => nU(UU, pU, aU))).filter((pU => CU(UU, pU.key) && (!(0, cU.ib)(pU.definition, aU) || null !== pU.unlockedAt)))
    }

    function TU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        EU = 0,
        dU = 0,
        HU = 0;
      const sU = [];
      for (const hU of (0, cU.eb)(pU, aU)) {
        const aU = (0, XU.g)(pU.scope, hU);
        if (!CU(UU, aU)) continue;
        sU.push(hU);
        const DU = (0, cU.bb)(pU.achievements[hU]);
        HU += DU, Object.hasOwn(UU.unlocks, aU) && (EU++, dU += Object.hasOwn(UU.claims, aU) ? DU : 0)
      }
      return EU = Math.min(sU.length, EU + KU(UU, pU.scope)), {
        scope: pU.scope,
        unlocked: EU,
        total: sU.length,
        toClaim: UU.unclaimed.filter((UU => {
          const aU = (0, XU.l)(UU);
          return (null === aU || void 0 === aU ? void 0 : aU.scope) === pU.scope && sU.includes(aU.name)
        })).length,
        earnedXp: dU,
        totalXp: HU,
        fraction: 0 === sU.length ? 0 : EU / sU.length,
        mastered: sU.length > 0 && EU === sU.length
      }
    }

    function fU(UU) {
      return null === UU.progress ? 0 : UU.progress.value / UU.progress.target
    }

    function WU(UU) {
      return null === UU.unlockedAt && !UU.hidden && !(0, cU.ib)(UU.definition) && null !== UU.progress && UU.progress.value > 0
    }

    function qU(UU, pU) {
      return fU(pU) - fU(UU) || UU.xp - pU.xp
    }
    const lU = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function RU(UU) {
      let pU = UU,
        aU = "";
      for (const [EU, cU] of lU)
        for (; pU >= EU;) aU += cU, pU -= EU;
      return aU
    }
  },
  43099: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getPlayerAchievementsRequest: () => lU,
      invalidatePlayerAchievements: () => VU,
      prefetchPlayerAchievements: () => RU,
      usePlayerAchievements: () => FU
    });
    var EU = aU(76),
      cU = aU(2302),
      XU = aU.n(cU),
      dU = aU(434),
      HU = aU(455),
      sU = aU(2526),
      hU = aU(2056),
      DU = aU(2322),
      vU = aU(2314),
      AU = aU(1482);

    function nU(UU) {
      var pU, aU;
      return null === UU.achView ? UU : {
        ...UU,
        achReleasedScopes: null !== (pU = UU.achReleasedScopes) && void 0 !== pU ? pU : [],
        achOwnAll: null !== (aU = UU.achOwnAll) && void 0 !== aU ? aU : null
      }
    }
    const MU = new(XU())({
        ttl: 6e4,
        max: 100
      }),
      KU = new Set;

    function VU() {
      MU.clear();
      for (const UU of KU) UU()
    }

    function bU(UU) {
      var pU, aU, EU;
      return `${null!==(pU=UU.playerUrlId)&&void 0!==pU?pU:""}|${null!==(aU=UU.playerLowerCaseName)&&void 0!==aU?aU:""}|${null!==(EU=UU.achScope)&&void 0!==EU?EU:""}|${!0===UU.achAll}`
    }
    const CU = new Set([420, 435]),
      rU = new WeakSet;

    function TU(UU) {
      UU instanceof dU.c && CU.has(UU.httpCode) || UU instanceof Error && rU.has(UU) || (0, sU.reportClientError)("uncaught", UU, `achievements_${(0,vU.i)(UU)}`)
    }
    const fU = 1500;
    async function WU(UU, pU) {
      try {
        return await UU()
      } catch (EU) {
        var aU;
        if (!(EU instanceof dU.c) || 429 !== EU.httpCode) throw EU;
        if (await (0, HU.N)((0, DU.g)(Math.max(fU, null !== (aU = EU.retryAfterMs) && void 0 !== aU ? aU : 0))), !pU()) throw rU.add(EU), EU;
        return UU()
      }
    }

    function qU(UU, pU) {
      const aU = bU(pU),
        EU = MU.get(aU);
      if ((null === EU || void 0 === EU ? void 0 : EU.userContext) === UU) return EU.response;
      const cU = WU((() => hU.e.makeSocialApiRequest("/social/get-player-achievements", UU, pU)), (() => {
        var UU;
        return (null === (UU = MU.get(aU)) || void 0 === UU ? void 0 : UU.response) === cU
      })).then((UU => nU(UU)));
      return MU.set(aU, {
        userContext: UU,
        response: cU
      }), cU.catch((UU => {
        var pU;
        TU(UU), (null === (pU = MU.get(aU)) || void 0 === pU ? void 0 : pU.response) === cU && MU.delete(aU)
      })), cU
    }

    function lU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function RU(UU, pU) {
      qU(UU, lU(pU))
    }

    function FU(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, AU.d)(), cU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, XU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, dU = null === UU || void 0 === UU ? void 0 : UU.achScope, HU = null === UU || void 0 === UU ? void 0 : UU.achAll, sU = UU && bU(UU), [hU, DU] = (0, EU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [vU, nU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          nU((UU => UU + 1))
        };
        return KU.add(UU), () => {
          KU.delete(UU)
        }
      }), []), (0, EU.useEffect)((() => {
        if (null === sU || aU) return;
        let UU = !0;
        return DU((UU => UU.key === sU && UU.userContext === pU && "loaded" === UU.state.status ? UU : {
          key: sU,
          userContext: pU,
          state: {
            status: "loading"
          }
        })), qU(pU, {
          playerUrlId: cU,
          playerLowerCaseName: XU,
          achScope: dU,
          achAll: HU
        }).then((aU => {
          UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "loaded",
              response: aU
            }
          })
        })).catch((aU => {
          console.error("Failed to load player achievements", aU), UU && DU({
            key: sU,
            userContext: pU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [sU, aU, pU, vU]), hU.key === sU ? hU.state : {
        status: "loading"
      }
    }
  },
  43518: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => EU,
      g: () => HU
    });
    const EU = "Plugin|Achievements",
      cU = 8,
      XU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function dU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function HU(UU) {
      return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45450: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);