export const id = 323;
export const ids = [322, 323];
export const modules = {
  45292: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      e: () => vD
    });
    var cD = aD(5182),
      mD = aD(1522),
      kD = aD(42854),
      TD = aD(1435);

    function vD(DD) {
      return `AchievementDifficulty-${DD}`
    }

    function nD(DD) {
      let {
        difficulty: ED,
        labelShown: aD = !0
      } = DD;
      const {
        t: nD
      } = (0, mD.H)(), sD = cD.e.indexOf(ED) + 1;
      return (0, TD.jsxs)("span", {
        className: `AchievementDifficultyPips ${vD(ED)}`,
        children: [(0, TD.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: cD.e.map(((DD, ED) => (0, TD.jsx)("span", {
            className: ED < sD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, DD)))
        }), (0, TD.jsx)("span", {
          className: aD ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, kD.n)(nD, ED)
        })]
      })
    }
  },
  45283: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(1435);

    function vD(DD) {
      let {
        value: ED,
        target: aD,
        compact: cD = !1
      } = DD;
      const {
        t: vD,
        selectedLanguage: nD
      } = (0, kD.H)(), sD = vD("achievements:progress", {
        value: ED.toLocaleString(nD.code),
        target: aD.toLocaleString(nD.code)
      });
      return (0, TD.jsxs)("div", {
        className: mD()("AchievementProgress", {
          Compact: cD
        }),
        children: [(0, TD.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aD,
          "aria-valuenow": ED,
          "aria-valuetext": sD,
          children: (0, TD.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ED/aD)}%`
            }
          })
        }), (0, TD.jsx)("span", {
          className: "AchievementProgressLabel",
          children: sD
        })]
      })
    }
  },
  45314: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(1911),
      vD = aD(42854),
      nD = aD(1435);

    function sD(DD) {
      let {
        rarity: ED,
        className: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: sD
      } = (0, kD.H)();
      return (0, nD.jsxs)("span", {
        className: mD()("AchievementRarityLabel", `AchievementRarity-${ED.tier}`, aD),
        children: [(0, nD.jsx)(TD.e, {
          name: "gem"
        }), (0, vD.v)(cD, sD.code, ED)]
      })
    }
  },
  45305: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => SD,
      c: () => uD,
      d: () => jD,
      e: () => vD,
      h: () => yD,
      j: () => VD,
      m: () => eD,
      o: () => FD,
      s: () => sD,
      v: () => CD,
      x: () => ID
    });
    var cD = aD(5182),
      mD = aD(45273),
      kD = aD(45309);

    function TD(DD) {
      var ED, aD;
      const cD = DD.filter((DD => null !== DD.unlockedAt)),
        mD = null !== (ED = cD.at(-1)) && void 0 !== ED ? ED : DD[0],
        kD = null !== (aD = DD.slice(null === mD.unlockedAt ? 0 : DD.indexOf(mD) + 1).find((DD => null === DD.unlockedAt))) && void 0 !== aD ? aD : null,
        TD = cD.filter((DD => DD.toClaim));
      return {
        key: DD[0].key,
        tiers: DD,
        face: mD,
        next: kD,
        toClaim: TD
      }
    }

    function vD(DD) {
      if (0 === DD.toClaim.length) return null;
      const ED = DD.toClaim.filter((DD => DD.claimableHere)),
        aD = ED.length > 0 ? ED : DD.toClaim;
      let cD = 0;
      for (const mD of aD) cD += mD.xp;
      return {
        keys: ED.map((DD => DD.key)),
        xp: cD,
        rewards: (0, mD.g)(aD.map((DD => DD.reward))),
        here: ED.length > 0
      }
    }

    function nD(DD) {
      let ED = null;
      for (const aD of DD.toClaim) aD.claimableHere && (null === ED || aD.unlockedAt > ED) && (ED = aD.unlockedAt);
      return ED
    }

    function sD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return uD((0, kD.m)(DD, ED, aD).filter((DD => !(0, cD.fb)(DD.definition, aD))), (0, cD.Y)(ED))
    }

    function ID(DD, ED) {
      return (0, cD.cb)(DD, ED).length > 0
    }

    function uD(DD, ED) {
      const aD = new Map(DD.map((DD => [DD.id, DD]))),
        cD = new Map;
      for (const kD of ED) {
        const DD = kD.ids.flatMap((DD => {
          var ED;
          return null !== (ED = aD.get(DD)) && void 0 !== ED ? ED : []
        }));
        for (const ED of kD.ids) cD.set(ED, DD)
      }
      const mD = [];
      for (const kD of DD) {
        const DD = cD.get(kD.id);
        DD ? DD[0] === kD && mD.push(TD(DD)) : mD.push(TD([kD]))
      }
      return mD
    }

    function yD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const aD = DD.scopes.filter((DD => DD !== cD.db)),
        mD = DD => {
          if (DD.scope === cD.db) return aD.length;
          const ED = aD.indexOf(DD.scope);
          return -1 === ED ? aD.length + 1 : ED
        };
      return DD.shown.sets.filter((DD => ID(DD, ED))).sort(((DD, ED) => mD(DD) - mD(ED)))
    }

    function SD(DD, ED) {
      return DD.tiers.some((DD => DD.key === ED))
    }

    function CD(DD, ED) {
      var aD;
      return null !== (aD = DD.tiers.find((DD => DD.key === ED))) && void 0 !== aD ? aD : DD.face
    }

    function FD(DD, ED) {
      return DD.tiers.filter((DD => DD !== ED))
    }

    function jD(DD, ED) {
      var aD;
      return null !== (aD = DD.find((DD => SD(DD, ED)))) && void 0 !== aD ? aD : null
    }

    function VD(DD) {
      var ED, aD;
      let cD = null;
      for (const TD of DD) {
        var mD;
        const {
          next: DD
        } = TD;
        if (!DD || !(0, kD.o)(DD)) continue;
        const ED = null === (mD = cD) || void 0 === mD ? void 0 : mD.next;
        (!ED || (0, kD.f)(DD, ED) < 0) && (cD = TD)
      }
      return null !== (ED = null === (aD = cD) || void 0 === aD ? void 0 : aD.key) && void 0 !== ED ? ED : null
    }

    function eD(DD, ED) {
      var aD, cD, mD, TD, vD;
      let sD = null;
      for (const kD of ED) {
        const DD = nD(kD);
        null !== DD && (null === sD || DD > sD.at) && (sD = {
          key: kD.key,
          at: DD
        })
      }
      if (sD) return sD.key;
      const ID = null === (aD = ED[0]) || void 0 === aD ? void 0 : aD.face.scope,
        uD = void 0 !== ID && DD.scopes.includes(ID) ? VD(ED) : null;
      if (null !== uD) return uD;
      const yD = null !== (cD = null !== (mD = null !== (TD = ED.find((DD => {
        let {
          next: ED
        } = DD;
        return null !== ED && (0, kD.o)(ED)
      }))) && void 0 !== TD ? TD : ED.find((DD => {
        let {
          next: ED
        } = DD;
        return null !== ED && !ED.hidden
      }))) && void 0 !== mD ? mD : ED.find((DD => {
        let {
          next: ED
        } = DD;
        return null !== ED
      }))) && void 0 !== cD ? cD : ED[0];
      return null !== (vD = null === yD || void 0 === yD ? void 0 : yD.key) && void 0 !== vD ? vD : null
    }
  },
  45263: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      h: () => sD,
      k: () => SD
    });
    var cD = aD(70),
      mD = aD(45266);

    function kD(DD) {
      let {
        achRarities: ED
      } = DD;
      return new Map(Object.entries(ED).map((DD => {
        let [ED, {
          achPercent: aD,
          achTier: cD
        }] = DD;
        return [ED, {
          percent: aD,
          tier: cD
        }]
      })))
    }
    var TD = aD(2062),
      vD = aD(1456),
      nD = aD(25);

    function sD() {
      const [DD, ED] = (0, cD.useState)((() => mD.achievementClientState.getSnapshot()));
      return (0, cD.useEffect)((() => (ED(mD.achievementClientState.getSnapshot()), mD.achievementClientState.subscribe((() => {
        ED(mD.achievementClientState.getSnapshot())
      })))), []), DD
    }
    const ID = new class {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = DD, this.now = ED, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      load() {
        const DD = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
          this.mocked || this.set(kD(DD))
        }), (DD => {
          console.error("Failed to load achievement rarities", DD)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(DD) {
        this.mocked = !0, this.set(kD(DD))
      }
      set(DD) {
        this.rarities = DD;
        for (const ED of this.listeners) ED()
      }
    }((async () => TD.b.makeSocialApiRequest("/social/get-achievement-rarity", await vD.userContextManager.getCurrentUserContext())));

    function uD() {
      const [DD, ED] = (0, cD.useState)((() => ID.get()));
      return (0, cD.useEffect)((() => (ID.load(), ED(ID.get()), ID.subscribe((() => {
        ED(ID.get())
      })))), []), DD
    }
    const yD = (0, cD.createContext)(null);

    function SD() {
      const DD = (0, cD.useContext)(yD),
        {
          gameState: ED
        } = (0, nD.n)(["gameState"]),
        {
          hasRecord: aD
        } = sD();
      return null !== DD && void 0 !== DD ? DD : "inGame" === ED && aD
    }
  },
  45297: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      e: () => FD,
      f: () => WD,
      h: () => eD,
      j: () => VD,
      n: () => jD,
      q: () => wD
    });
    var cD = aD(70),
      mD = aD(5182),
      kD = aD(45305),
      TD = aD(42854),
      vD = aD(45309);
    const nD = 6e4,
      sD = 60 * nD,
      ID = 24 * sD;

    function uD(DD, ED) {
      const aD = DD - ED;
      return aD <= 0 ? null : aD >= ID ? {
        unit: "days",
        count: Math.floor(aD / ID)
      } : aD >= sD ? {
        unit: "hours",
        count: Math.floor(aD / sD)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(aD / nD))
      }
    }

    function yD(DD) {
      let {
        retiresAt: ED
      } = DD;
      return void 0 === ED ? null : Date.parse(ED)
    }

    function SD(DD) {
      return DD.hidesCountdown ? null : yD(DD)
    }

    function CD(DD, ED) {
      return (0, mD.fb)(DD, ED) ? null : SD(DD)
    }

    function FD(DD, ED) {
      let aD = null;
      for (const cD of DD.tiers) {
        const DD = null === cD.unlockedAt ? CD(cD.definition, ED) : null;
        null !== DD && (null === aD || DD < aD) && (aD = DD)
      }
      return aD
    }

    function jD(DD) {
      const ED = Object.values(DD.achievements).map((DD => {
        var ED;
        return null !== (ED = SD(DD)) && void 0 !== ED ? ED : Number.NaN
      }));
      return ED.length > 0 && !Number.isNaN(ED[0]) && ED.every((DD => DD === ED[0])) ? ED[0] : null
    }

    function VD(DD) {
      if (void 0 === DD.retiresAt) return null;
      const ED = void 0 === DD.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(DD.addedAt);
      return Math.max(ED, Date.parse(DD.retiresAt) - ID)
    }

    function eD(DD, ED, aD, cD) {
      let {
        definition: kD,
        unlockedAt: vD
      } = aD;
      const nD = null === vD ? CD(kD, cD) : null,
        sD = null === nD ? null : uD(nD, cD);
      if (null !== sD) return (0, TD.r)(DD, ED, sD);
      if (!(0, mD.fb)(kD, cD)) return null;
      const ID = VD(kD);
      return null === ID ? DD("achievements:limitedTime") : DD("achievements:limitedTimeOn", {
        date: (0, TD.d)(ED, ID)
      })
    }

    function bD(DD, ED, aD) {
      const cD = Object.keys(ED.achievements).filter((DD => (0, mD.fb)(ED.achievements[DD], aD))).map((aD => (0, vD.i)(DD, ED, aD))).filter((DD => null !== DD.unlockedAt)),
        TD = Object.keys(ED.counters).map((DD => ({
          counter: DD,
          ids: (0, mD.M)(ED, DD)
        })));
      return (0, kD.c)(cD, TD)
    }

    function WD(DD, ED) {
      const aD = [],
        cD = [];
      for (const mD of DD.shown.sets) {
        const TD = bD(DD, mD, ED);
        0 !== TD.length && ((0, kD.x)(mD, ED) ? aD.push(...TD) : cD.push({
          set: mD,
          badges: TD
        }))
      }
      return aD.length > 0 ? [{
        set: null,
        badges: aD
      }, ...cD] : cD
    }

    function wD(DD) {
      const [ED, aD] = (0, cD.useState)(Date.now);
      let kD = Number.POSITIVE_INFINITY;
      for (const cD of DD)
        for (const DD of Object.values(cD.achievements)) {
          const aD = (0, mD.fb)(DD, ED) ? null : yD(DD);
          kD = Math.min(kD, null !== aD && void 0 !== aD ? aD : Number.POSITIVE_INFINITY)
        }
      return (0, cD.useEffect)((() => {
        if (kD === Number.POSITIVE_INFINITY) return;
        const DD = setTimeout((() => {
          aD(Date.now())
        }), Math.min(nD, kD - ED));
        return () => {
          clearTimeout(DD)
        }
      }), [ED, kD]), ED
    }
  },
  45309: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => CD,
      f: () => AD,
      g: () => VD,
      i: () => SD,
      l: () => jD,
      m: () => bD,
      n: () => FD,
      o: () => MD,
      s: () => WD,
      w: () => ND
    });
    var cD = aD(140),
      mD = aD(5182),
      kD = aD(5173),
      TD = aD(42840),
      vD = aD(45244),
      nD = aD(42397),
      sD = aD(5162);
    const ID = new Map;

    function uD(DD) {
      let ED = ID.get(DD);
      if (!ED) {
        ED = new Map;
        for (const aD of (0, mD.Y)(DD)) aD.ids.forEach(((DD, cD) => {
          ED.set(DD, {
            index: cD + 1,
            count: aD.ids.length
          })
        }));
        ID.set(DD, ED)
      }
      return ED
    }

    function yD(DD, ED) {
      var aD;
      const cD = null === (aD = ED.progress) || void 0 === aD ? void 0 : aD.counter;
      return DD.scope === mD.db && void 0 !== cD && mD.A.includes(cD)
    }

    function SD(DD, ED, aD) {
      var vD, nD, sD, ID;
      const SD = ED.achievements[aD],
        CD = (0, kD.f)(ED.scope, aD),
        FD = Object.hasOwn(DD.unlocks, CD) ? DD.unlocks[CD] : null,
        jD = DD.unclaimed.includes(CD),
        VD = null !== (vD = null === (nD = SD.progress) || void 0 === nD ? void 0 : nD.target) && void 0 !== vD ? vD : 0,
        eD = SD.progress && (0, kD.f)(ED.scope, SD.progress.counter),
        bD = eD && Object.hasOwn(DD.counters, eD) ? DD.counters[eD] : 0,
        WD = void 0 !== DD.otherPlayer,
        wD = !WD && null === FD && void 0 !== SD.progress && VD > 1;
      return {
        key: CD,
        scope: ED.scope,
        id: aD,
        definition: SD,
        difficulty: (0, mD.K)(SD),
        xp: (0, mD._)(SD),
        unlockedAt: FD,
        undated: WD && null !== FD,
        toClaim: jD,
        claimableHere: jD && TD.d.isClaimableIn(CD, DD.rewardScopes),
        reward: TD.d.getReward(CD),
        progress: wD ? {
          value: Math.min(bD, VD),
          target: VD
        } : null,
        tier: null !== (sD = uD(ED).get(aD)) && void 0 !== sD ? sD : null,
        hidden: null === FD && !0 === SD.secret,
        meta: yD(ED, SD),
        progressLimit: (0, mD.O)(ED, SD),
        companion: null === FD ? null : null !== (ID = (0, cD.b)(DD.companions, CD)) && void 0 !== ID ? ID : null,
        countsIn: (0, mD.H)(ED, aD),
        countsInMaxPerMinute: (0, mD.P)(ED, SD)
      }
    }

    function CD(DD, ED, aD) {
      var mD, kD;
      const sD = (0, cD.e)();
      for (const cD of ED.achUnlocked) sD[cD] = 0;
      return {
        hasRecord: !0,
        releasedScopes: aD,
        shown: (0, vD.d)(TD.d, aD).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: sD,
        claims: sD,
        counters: (0, cD.e)(),
        xp: null !== (mD = DD.achXp) && void 0 !== mD ? mD : 0,
        level: (0, nD.o)(null !== (kD = DD.achXp) && void 0 !== kD ? kD : 0),
        unclaimed: [],
        claimable: [],
        showcase: DD.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, cD.e)(),
        otherPlayer: {
          secrets: ED.achSecrets
        }
      }
    }

    function FD(DD, ED) {
      var aD, mD, kD;
      return null !== (aD = (0, cD.b)(null !== (mD = null === (kD = DD.otherPlayer) || void 0 === kD ? void 0 : kD.secrets) && void 0 !== mD ? mD : {}, ED)) && void 0 !== aD ? aD : 0
    }

    function jD(DD) {
      const ED = new Map;
      for (const {
          definition: cD
        }
        of DD) {
        var aD;
        if (cD.hint) ED.set(cD.hint, (null !== (aD = ED.get(cD.hint)) && void 0 !== aD ? aD : 0) + 1)
      }
      return [...ED]
    }

    function VD(DD, ED) {
      const aD = (0, kD.k)(ED),
        cD = aD && DD.shown.getAchievementSet(aD.scope);
      return cD && Object.hasOwn(cD.achievements, aD.name) ? SD(DD, cD, aD.name) : null
    }

    function eD(DD, ED) {
      return (0, sD.e)(ED) || Object.hasOwn(DD.unlocks, ED)
    }

    function bD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(ED.achievements).map((aD => SD(DD, ED, aD))).filter((ED => eD(DD, ED.key) && (!(0, mD.fb)(ED.definition, aD) || null !== ED.unlockedAt)))
    }

    function WD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        cD = 0,
        TD = 0,
        vD = 0;
      const nD = [];
      for (const sD of (0, mD.cb)(ED, aD)) {
        const aD = (0, kD.f)(ED.scope, sD);
        if (!eD(DD, aD)) continue;
        nD.push(sD);
        const ID = (0, mD._)(ED.achievements[sD]);
        vD += ID, Object.hasOwn(DD.unlocks, aD) && (cD++, TD += Object.hasOwn(DD.claims, aD) ? ID : 0)
      }
      return cD = Math.min(nD.length, cD + FD(DD, ED.scope)), {
        scope: ED.scope,
        unlocked: cD,
        total: nD.length,
        toClaim: DD.unclaimed.filter((DD => {
          const aD = (0, kD.k)(DD);
          return (null === aD || void 0 === aD ? void 0 : aD.scope) === ED.scope && nD.includes(aD.name)
        })).length,
        earnedXp: TD,
        totalXp: vD,
        fraction: 0 === nD.length ? 0 : cD / nD.length,
        mastered: nD.length > 0 && cD === nD.length
      }
    }

    function wD(DD) {
      return null === DD.progress ? 0 : DD.progress.value / DD.progress.target
    }

    function MD(DD) {
      return null === DD.unlockedAt && !DD.hidden && !(0, mD.fb)(DD.definition) && null !== DD.progress && DD.progress.value > 0
    }

    function AD(DD, ED) {
      return wD(ED) - wD(DD) || DD.xp - ED.xp
    }
    const PD = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ND(DD) {
      let ED = DD,
        aD = "";
      for (const [cD, mD] of PD)
        for (; ED >= cD;) aD += mD, ED -= cD;
      return aD
    }
  },
  42866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getPlayerAchievementsRequest: () => wD,
      invalidatePlayerAchievements: () => FD,
      prefetchPlayerAchievements: () => MD,
      usePlayerAchievements: () => AD
    });
    var cD = aD(70),
      mD = aD(2295),
      kD = aD.n(mD),
      TD = aD(412),
      vD = aD(433),
      nD = aD(2536),
      sD = aD(2062),
      ID = aD(2315),
      uD = aD(2308),
      yD = aD(1454);
    const SD = new(kD())({
        ttl: 6e4,
        max: 100
      }),
      CD = new Set;

    function FD() {
      SD.clear();
      for (const DD of CD) DD()
    }

    function jD(DD) {
      var ED, aD, cD;
      return `${null!==(ED=DD.playerUrlId)&&void 0!==ED?ED:""}|${null!==(aD=DD.playerLowerCaseName)&&void 0!==aD?aD:""}|${null!==(cD=DD.achScope)&&void 0!==cD?cD:""}|${!0===DD.achAll}`
    }
    const VD = new Set([420, 435]),
      eD = new WeakSet;
    const bD = 1500;

    function WD(DD, ED) {
      const aD = jD(ED),
        cD = SD.get(aD);
      if ((null === cD || void 0 === cD ? void 0 : cD.userContext) === DD) return cD.response;
      const mD = async function(DD, ED) {
        try {
          return await DD()
        } catch (cD) {
          var aD;
          if (!(cD instanceof TD.e) || 429 !== cD.httpCode) throw cD;
          if (await (0, vD.S)((0, ID.j)(Math.max(bD, null !== (aD = cD.retryAfterMs) && void 0 !== aD ? aD : 0))), !ED()) throw eD.add(cD), cD;
          return DD()
        }
      }((() => sD.b.makeSocialApiRequest("/social/get-player-achievements", DD, ED)), (() => {
        var DD;
        return (null === (DD = SD.get(aD)) || void 0 === DD ? void 0 : DD.response) === mD
      })).then((DD => function(DD) {
        var ED, aD;
        return null === DD.achView ? DD : {
          ...DD,
          achReleasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
          achOwnAll: null !== (aD = DD.achOwnAll) && void 0 !== aD ? aD : null
        }
      }(DD)));
      return SD.set(aD, {
        userContext: DD,
        response: mD
      }), mD.catch((DD => {
        var ED;
        ! function(DD) {
          DD instanceof TD.e && VD.has(DD.httpCode) || DD instanceof Error && eD.has(DD) || (0, nD.reportClientError)("uncaught", DD, `achievements_${(0,uD.e)(DD)}`)
        }(DD), (null === (ED = SD.get(aD)) || void 0 === ED ? void 0 : ED.response) === mD && SD.delete(aD)
      })), mD
    }

    function wD(DD) {
      return DD.urlId ? {
        playerUrlId: DD.urlId
      } : {
        playerLowerCaseName: DD.name.toLowerCase()
      }
    }

    function MD(DD, ED) {
      WD(DD, wD(ED))
    }

    function AD(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, yD.d)(), mD = null === DD || void 0 === DD ? void 0 : DD.playerUrlId, kD = null === DD || void 0 === DD ? void 0 : DD.playerLowerCaseName, TD = null === DD || void 0 === DD ? void 0 : DD.achScope, vD = null === DD || void 0 === DD ? void 0 : DD.achAll, nD = DD && jD(DD), [sD, ID] = (0, cD.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [uD, SD] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        const DD = () => {
          SD((DD => DD + 1))
        };
        return CD.add(DD), () => {
          CD.delete(DD)
        }
      }), []), (0, cD.useEffect)((() => {
        if (null === nD || aD) return;
        let DD = !0;
        return ID((DD => DD.key === nD && DD.userContext === ED && "loaded" === DD.state.status ? DD : {
          key: nD,
          userContext: ED,
          state: {
            status: "loading"
          }
        })), WD(ED, {
          playerUrlId: mD,
          playerLowerCaseName: kD,
          achScope: TD,
          achAll: vD
        }).then((aD => {
          DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "loaded",
              response: aD
            }
          })
        })).catch((aD => {
          console.error("Failed to load player achievements", aD), DD && ID({
            key: nD,
            userContext: ED,
            state: {
              status: "failed"
            }
          })
        })), () => {
          DD = !1
        }
      }), [nD, aD, ED, uD]), sD.key === nD ? sD.state : {
        status: "loading"
      }
    }
  },
  43267: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      g: () => cD,
      k: () => vD
    });
    const cD = "Plugin|Achievements",
      mD = 8,
      kD = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function TD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function vD(DD) {
      return TD(DD) && kD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45285: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);