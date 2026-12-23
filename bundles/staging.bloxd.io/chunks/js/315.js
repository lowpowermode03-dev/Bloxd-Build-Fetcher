export const id = 315;
export const ids = [314, 315];
export const modules = {
  44450: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => KV
    });
    var kV = FV(4500),
      iV = FV(1565),
      lV = FV(41961),
      fV = FV(1444);

    function KV(VV) {
      return `AchievementDifficulty-${VV}`
    }

    function yV(VV) {
      let {
        difficulty: GV,
        labelShown: FV = !0
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), IV = kV.e.indexOf(GV) + 1;
      return (0, fV.jsxs)("span", {
        className: `AchievementDifficultyPips ${KV(GV)}`,
        children: [(0, fV.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kV.e.map(((VV, GV) => (0, fV.jsx)("span", {
            className: GV < IV ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, VV)))
        }), (0, fV.jsx)("span", {
          className: FV ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, lV.p)(yV, GV)
        })]
      })
    }
  },
  44435: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1444);

    function KV(VV) {
      let {
        value: GV,
        target: FV,
        compact: kV = !1
      } = VV;
      const {
        t: KV,
        selectedLanguage: yV
      } = (0, lV.D)(), IV = KV("achievements:progress", {
        value: GV.toLocaleString(yV.code),
        target: FV.toLocaleString(yV.code)
      });
      return (0, fV.jsxs)("div", {
        className: iV()("AchievementProgress", {
          Compact: kV
        }),
        children: [(0, fV.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FV,
          "aria-valuenow": GV,
          "aria-valuetext": IV,
          children: (0, fV.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*GV/FV)}%`
            }
          })
        }), (0, fV.jsx)("span", {
          className: "AchievementProgressLabel",
          children: IV
        })]
      })
    }
  },
  44465: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1897),
      KV = FV(41961),
      yV = FV(1444);

    function IV(VV) {
      let {
        rarity: GV,
        className: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: IV
      } = (0, lV.D)();
      return (0, yV.jsxs)("span", {
        className: iV()("AchievementRarityLabel", `AchievementRarity-${GV.tier}`, FV),
        children: [(0, yV.jsx)(fV.e, {
          name: "gem"
        }), (0, KV.s)(kV, IV.code, GV)]
      })
    }
  },
  44458: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => LV,
      i: () => XV,
      k: () => eV,
      l: () => KV,
      p: () => MV,
      t: () => gV,
      u: () => YV,
      v: () => RV,
      w: () => IV,
      x: () => jV,
      z: () => dV
    });
    var kV = FV(4500),
      iV = FV(44417),
      lV = FV(44462);

    function fV(VV) {
      var GV, FV;
      const kV = VV.filter((VV => null !== VV.unlockedAt)),
        iV = null !== (GV = kV.at(-1)) && void 0 !== GV ? GV : VV[0],
        lV = null !== (FV = VV.slice(null === iV.unlockedAt ? 0 : VV.indexOf(iV) + 1).find((VV => null === VV.unlockedAt))) && void 0 !== FV ? FV : null,
        fV = kV.filter((VV => VV.toClaim));
      return {
        key: VV[0].key,
        tiers: VV,
        face: iV,
        next: lV,
        toClaim: fV
      }
    }

    function KV(VV) {
      if (0 === VV.toClaim.length) return null;
      const GV = VV.toClaim.filter((VV => VV.claimableHere)),
        FV = GV.length > 0 ? GV : VV.toClaim;
      let kV = 0;
      for (const iV of FV) kV += iV.xp;
      return {
        keys: GV.map((VV => VV.key)),
        xp: kV,
        rewards: (0, iV.h)(FV.map((VV => VV.reward))),
        here: GV.length > 0
      }
    }

    function yV(VV) {
      let GV = null;
      for (const FV of VV.toClaim) FV.claimableHere && (null === GV || FV.unlockedAt > GV) && (GV = FV.unlockedAt);
      return GV
    }

    function IV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return XV((0, lV.r)(VV, GV, FV).filter((VV => !(0, kV.Z)(VV.definition, FV))), (0, kV.P)(GV))
    }

    function dV(VV, GV) {
      return (0, kV.S)(VV, GV).length > 0
    }

    function XV(VV, GV) {
      const FV = new Map(VV.map((VV => [VV.id, VV]))),
        kV = new Map;
      for (const lV of GV) {
        const VV = lV.ids.flatMap((VV => {
          var GV;
          return null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : []
        }));
        for (const GV of lV.ids) kV.set(GV, VV)
      }
      const iV = [];
      for (const lV of VV) {
        const VV = kV.get(lV.id);
        VV ? VV[0] === lV && iV.push(fV(VV)) : iV.push(fV([lV]))
      }
      return iV
    }

    function MV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const FV = VV.scopes.filter((VV => VV !== kV.V)),
        iV = VV => {
          if (VV.scope === kV.V) return FV.length;
          const GV = FV.indexOf(VV.scope);
          return -1 === GV ? FV.length + 1 : GV
        };
      return VV.shown.sets.filter((VV => dV(VV, GV))).sort(((VV, GV) => iV(VV) - iV(GV)))
    }

    function LV(VV, GV) {
      return VV.tiers.some((VV => VV.key === GV))
    }

    function jV(VV, GV) {
      var FV;
      return null !== (FV = VV.tiers.find((VV => VV.key === GV))) && void 0 !== FV ? FV : VV.face
    }

    function RV(VV, GV) {
      return VV.tiers.filter((VV => VV !== GV))
    }

    function eV(VV, GV) {
      var FV;
      return null !== (FV = VV.find((VV => LV(VV, GV)))) && void 0 !== FV ? FV : null
    }

    function gV(VV) {
      var GV, FV;
      let kV = null;
      for (const fV of VV) {
        var iV;
        const {
          next: VV
        } = fV;
        if (!VV || !(0, lV.u)(VV)) continue;
        const GV = null === (iV = kV) || void 0 === iV ? void 0 : iV.next;
        (!GV || (0, lV.f)(VV, GV) < 0) && (kV = fV)
      }
      return null !== (GV = null === (FV = kV) || void 0 === FV ? void 0 : FV.key) && void 0 !== GV ? GV : null
    }

    function YV(VV, GV) {
      var FV, kV, iV, fV, KV;
      let IV = null;
      for (const lV of GV) {
        const VV = yV(lV);
        null !== VV && (null === IV || VV > IV.at) && (IV = {
          key: lV.key,
          at: VV
        })
      }
      if (IV) return IV.key;
      const dV = null === (FV = GV[0]) || void 0 === FV ? void 0 : FV.face.scope,
        XV = void 0 !== dV && VV.scopes.includes(dV) ? gV(GV) : null;
      if (null !== XV) return XV;
      const MV = null !== (kV = null !== (iV = null !== (fV = GV.find((VV => {
        let {
          next: GV
        } = VV;
        return null !== GV && (0, lV.u)(GV)
      }))) && void 0 !== fV ? fV : GV.find((VV => {
        let {
          next: GV
        } = VV;
        return null !== GV && !GV.hidden
      }))) && void 0 !== iV ? iV : GV.find((VV => {
        let {
          next: GV
        } = VV;
        return null !== GV
      }))) && void 0 !== kV ? kV : GV[0];
      return null !== (KV = null === MV || void 0 === MV ? void 0 : MV.key) && void 0 !== KV ? KV : null
    }
  },
  44403: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      d: () => IV,
      e: () => LV
    });
    var kV = FV(76),
      iV = FV(44411);

    function lV(VV) {
      let {
        achRarities: GV
      } = VV;
      return new Map(Object.entries(GV).map((VV => {
        let [GV, {
          achPercent: FV,
          achTier: kV
        }] = VV;
        return [GV, {
          percent: FV,
          tier: kV
        }]
      })))
    }
    var fV = FV(2019),
      KV = FV(1475),
      yV = FV(21);

    function IV() {
      const [VV, GV] = (0, kV.useState)((() => iV.achievementClientState.getSnapshot()));
      return (0, kV.useEffect)((() => (GV(iV.achievementClientState.getSnapshot()), iV.achievementClientState.subscribe((() => {
        GV(iV.achievementClientState.getSnapshot())
      })))), []), VV
    }
    const dV = new class {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = VV, this.now = GV, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      load() {
        const VV = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && VV - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = VV, this.fetchRarities().then((VV => {
          this.mocked || this.set(lV(VV))
        }), (VV => {
          console.error("Failed to load achievement rarities", VV)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(VV) {
        this.mocked = !0, this.set(lV(VV))
      }
      set(VV) {
        this.rarities = VV;
        for (const GV of this.listeners) GV()
      }
    }((async () => fV.e.makeSocialApiRequest("/social/get-achievement-rarity", await KV.userContextManager.getCurrentUserContext())));

    function XV() {
      const [VV, GV] = (0, kV.useState)((() => dV.get()));
      return (0, kV.useEffect)((() => (dV.load(), GV(dV.get()), dV.subscribe((() => {
        GV(dV.get())
      })))), []), VV
    }
    const MV = (0, kV.createContext)(null);

    function LV() {
      const VV = (0, kV.useContext)(MV),
        {
          gameState: GV
        } = (0, yV.l)(["gameState"]),
        {
          hasRecord: FV
        } = IV();
      return null !== VV && void 0 !== VV ? VV : "inGame" === GV && FV
    }
  },
  44455: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      e: () => RV,
      h: () => oV,
      i: () => YV,
      k: () => gV,
      o: () => eV,
      p: () => OV
    });
    var kV = FV(76),
      iV = FV(4500),
      lV = FV(44458),
      fV = FV(41961),
      KV = FV(44462);
    const yV = 6e4,
      IV = 60 * yV,
      dV = 24 * IV;

    function XV(VV, GV) {
      const FV = VV - GV;
      return FV <= 0 ? null : FV >= dV ? {
        unit: "days",
        count: Math.floor(FV / dV)
      } : FV >= IV ? {
        unit: "hours",
        count: Math.floor(FV / IV)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(FV / yV))
      }
    }

    function MV(VV) {
      let {
        retiresAt: GV
      } = VV;
      return void 0 === GV ? null : Date.parse(GV)
    }

    function LV(VV) {
      return VV.hidesCountdown ? null : MV(VV)
    }

    function jV(VV, GV) {
      return (0, iV.Z)(VV, GV) ? null : LV(VV)
    }

    function RV(VV, GV) {
      let FV = null;
      for (const kV of VV.tiers) {
        const VV = null === kV.unlockedAt ? jV(kV.definition, GV) : null;
        null !== VV && (null === FV || VV < FV) && (FV = VV)
      }
      return FV
    }

    function eV(VV) {
      const GV = Object.values(VV.achievements).map((VV => {
        var GV;
        return null !== (GV = LV(VV)) && void 0 !== GV ? GV : Number.NaN
      }));
      return GV.length > 0 && !Number.isNaN(GV[0]) && GV.every((VV => VV === GV[0])) ? GV[0] : null
    }

    function gV(VV) {
      if (void 0 === VV.retiresAt) return null;
      const GV = void 0 === VV.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(VV.addedAt);
      return Math.max(GV, Date.parse(VV.retiresAt) - dV)
    }

    function YV(VV, GV, FV, kV) {
      let {
        definition: lV,
        unlockedAt: KV
      } = FV;
      const yV = null === KV ? jV(lV, kV) : null,
        IV = null === yV ? null : XV(yV, kV);
      if (null !== IV) return (0, fV.q)(VV, GV, IV);
      if (!(0, iV.Z)(lV, kV)) return null;
      const dV = gV(lV);
      return null === dV ? VV("achievements:limitedTime") : VV("achievements:limitedTimeOn", {
        date: (0, fV.g)(GV, dV)
      })
    }

    function wV(VV, GV, FV) {
      const kV = Object.keys(GV.achievements).filter((VV => (0, iV.Z)(GV.achievements[VV], FV))).map((FV => (0, KV.k)(VV, GV, FV))).filter((VV => null !== VV.unlockedAt)),
        fV = Object.keys(GV.counters).map((VV => ({
          counter: VV,
          ids: (0, iV.H)(GV, VV)
        })));
      return (0, lV.i)(kV, fV)
    }

    function oV(VV, GV) {
      const FV = [],
        kV = [];
      for (const iV of VV.shown.sets) {
        const fV = wV(VV, iV, GV);
        0 !== fV.length && ((0, lV.z)(iV, GV) ? FV.push(...fV) : kV.push({
          set: iV,
          badges: fV
        }))
      }
      return FV.length > 0 ? [{
        set: null,
        badges: FV
      }, ...kV] : kV
    }

    function OV(VV) {
      const [GV, FV] = (0, kV.useState)(Date.now);
      let lV = Number.POSITIVE_INFINITY;
      for (const kV of VV)
        for (const VV of Object.values(kV.achievements)) {
          const FV = (0, iV.Z)(VV, GV) ? null : MV(VV);
          lV = Math.min(lV, null !== FV && void 0 !== FV ? FV : Number.POSITIVE_INFINITY)
        }
      return (0, kV.useEffect)((() => {
        if (lV === Number.POSITIVE_INFINITY) return;
        const VV = setTimeout((() => {
          FV(Date.now())
        }), Math.min(yV, lV - GV));
        return () => {
          clearTimeout(VV)
        }
      }), [GV, lV]), GV
    }
  },
  44462: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      f: () => qV,
      i: () => gV,
      k: () => LV,
      n: () => eV,
      r: () => wV,
      s: () => RV,
      u: () => tV,
      x: () => oV,
      y: () => TV
    });
    var kV = FV(162),
      iV = FV(4500),
      lV = FV(4497),
      fV = FV(41940),
      KV = FV(44382),
      yV = FV(41541),
      IV = FV(4489);
    const dV = new Map;

    function XV(VV) {
      let GV = dV.get(VV);
      if (!GV) {
        GV = new Map;
        for (const FV of (0, iV.P)(VV)) FV.ids.forEach(((VV, kV) => {
          GV.set(VV, {
            index: kV + 1,
            count: FV.ids.length
          })
        }));
        dV.set(VV, GV)
      }
      return GV
    }

    function MV(VV, GV) {
      var FV;
      const kV = null === (FV = GV.progress) || void 0 === FV ? void 0 : FV.counter;
      return VV.scope === iV.V && void 0 !== kV && iV.w.includes(kV)
    }

    function LV(VV, GV, FV) {
      var KV, yV, IV, dV;
      const LV = GV.achievements[FV],
        jV = (0, lV.g)(GV.scope, FV),
        RV = Object.hasOwn(VV.unlocks, jV) ? VV.unlocks[jV] : null,
        eV = VV.unclaimed.includes(jV),
        gV = null !== (KV = null === (yV = LV.progress) || void 0 === yV ? void 0 : yV.target) && void 0 !== KV ? KV : 0,
        YV = LV.progress && (0, lV.g)(GV.scope, LV.progress.counter),
        wV = YV && Object.hasOwn(VV.counters, YV) ? VV.counters[YV] : 0,
        oV = void 0 !== VV.otherPlayer,
        OV = !oV && null === RV && void 0 !== LV.progress && gV > 1;
      return {
        key: jV,
        scope: GV.scope,
        id: FV,
        definition: LV,
        difficulty: (0, iV.G)(LV),
        xp: (0, iV.Q)(LV),
        unlockedAt: RV,
        undated: oV && null !== RV,
        toClaim: eV,
        claimableHere: eV && fV.e.isClaimableIn(jV, VV.rewardScopes),
        reward: fV.e.getReward(jV),
        progress: OV ? {
          value: Math.min(wV, gV),
          target: gV
        } : null,
        tier: null !== (IV = XV(GV).get(FV)) && void 0 !== IV ? IV : null,
        hidden: null === RV && !0 === LV.secret,
        meta: MV(GV, LV),
        progressLimit: (0, iV.I)(GV, LV),
        companion: null === RV ? null : null !== (dV = (0, kV.d)(VV.companions, jV)) && void 0 !== dV ? dV : null,
        countsIn: (0, iV.E)(GV, FV),
        countsInMaxPerMinute: (0, iV.K)(GV, LV)
      }
    }

    function jV(VV, GV, FV) {
      var iV, lV;
      const IV = (0, kV.h)();
      for (const kV of GV.achUnlocked) IV[kV] = 0;
      return {
        hasRecord: !0,
        releasedScopes: FV,
        shown: (0, KV.e)(fV.e, FV).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: IV,
        claims: IV,
        counters: (0, kV.h)(),
        xp: null !== (iV = VV.achXp) && void 0 !== iV ? iV : 0,
        level: (0, yV.h)(null !== (lV = VV.achXp) && void 0 !== lV ? lV : 0),
        unclaimed: [],
        claimable: [],
        showcase: VV.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, kV.h)(),
        otherPlayer: {
          secrets: GV.achSecrets
        }
      }
    }

    function RV(VV, GV) {
      var FV, iV, lV;
      return null !== (FV = (0, kV.d)(null !== (iV = null === (lV = VV.otherPlayer) || void 0 === lV ? void 0 : lV.secrets) && void 0 !== iV ? iV : {}, GV)) && void 0 !== FV ? FV : 0
    }

    function eV(VV) {
      const GV = new Map;
      for (const {
          definition: kV
        }
        of VV) {
        var FV;
        if (kV.hint) GV.set(kV.hint, (null !== (FV = GV.get(kV.hint)) && void 0 !== FV ? FV : 0) + 1)
      }
      return [...GV]
    }

    function gV(VV, GV) {
      const FV = (0, lV.n)(GV),
        kV = FV && VV.shown.getAchievementSet(FV.scope);
      return kV && Object.hasOwn(kV.achievements, FV.name) ? LV(VV, kV, FV.name) : null
    }

    function YV(VV, GV) {
      return (0, IV.i)(GV) || Object.hasOwn(VV.unlocks, GV)
    }

    function wV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(GV.achievements).map((FV => LV(VV, GV, FV))).filter((GV => YV(VV, GV.key) && (!(0, iV.Z)(GV.definition, FV) || null !== GV.unlockedAt)))
    }

    function oV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        kV = 0,
        fV = 0,
        KV = 0;
      const yV = [];
      for (const IV of (0, iV.S)(GV, FV)) {
        const FV = (0, lV.g)(GV.scope, IV);
        if (!YV(VV, FV)) continue;
        yV.push(IV);
        const dV = (0, iV.Q)(GV.achievements[IV]);
        KV += dV, Object.hasOwn(VV.unlocks, FV) && (kV++, fV += Object.hasOwn(VV.claims, FV) ? dV : 0)
      }
      return kV = Math.min(yV.length, kV + RV(VV, GV.scope)), {
        scope: GV.scope,
        unlocked: kV,
        total: yV.length,
        toClaim: VV.unclaimed.filter((VV => {
          const FV = (0, lV.n)(VV);
          return (null === FV || void 0 === FV ? void 0 : FV.scope) === GV.scope && yV.includes(FV.name)
        })).length,
        earnedXp: fV,
        totalXp: KV,
        fraction: 0 === yV.length ? 0 : kV / yV.length,
        mastered: yV.length > 0 && kV === yV.length
      }
    }

    function OV(VV) {
      return null === VV.progress ? 0 : VV.progress.value / VV.progress.target
    }

    function tV(VV) {
      return null === VV.unlockedAt && !VV.hidden && !(0, iV.Z)(VV.definition) && null !== VV.progress && VV.progress.value > 0
    }

    function qV(VV, GV) {
      return OV(GV) - OV(VV) || VV.xp - GV.xp
    }
    const AV = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function TV(VV) {
      let GV = VV,
        FV = "";
      for (const [kV, iV] of AV)
        for (; GV >= kV;) FV += iV, GV -= kV;
      return FV
    }
  },
  41979: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      getPlayerAchievementsRequest: () => OV,
      invalidatePlayerAchievements: () => RV,
      prefetchPlayerAchievements: () => tV,
      usePlayerAchievements: () => qV
    });
    var kV = FV(76),
      iV = FV(2269),
      lV = FV.n(iV),
      fV = FV(453),
      KV = FV(472),
      yV = FV(2461),
      IV = FV(2019),
      dV = FV(2284),
      XV = FV(2279),
      MV = FV(1472);
    const LV = new(lV())({
        ttl: 6e4,
        max: 100
      }),
      jV = new Set;

    function RV() {
      LV.clear();
      for (const VV of jV) VV()
    }

    function eV(VV) {
      var GV, FV, kV;
      return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
    }
    const gV = new Set([420, 435]),
      YV = new WeakSet;
    const wV = 1500;

    function oV(VV, GV) {
      const FV = eV(GV),
        kV = LV.get(FV);
      if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
      const iV = async function(VV, GV) {
        try {
          return await VV()
        } catch (kV) {
          var FV;
          if (!(kV instanceof fV.e) || 429 !== kV.httpCode) throw kV;
          if (await (0, KV.J)((0, dV.k)(Math.max(wV, null !== (FV = kV.retryAfterMs) && void 0 !== FV ? FV : 0))), !GV()) throw YV.add(kV), kV;
          return VV()
        }
      }((() => IV.e.makeSocialApiRequest("/social/get-player-achievements", VV, GV)), (() => {
        var VV;
        return (null === (VV = LV.get(FV)) || void 0 === VV ? void 0 : VV.response) === iV
      })).then((VV => function(VV) {
        var GV, FV;
        return null === VV.achView ? VV : {
          ...VV,
          achReleasedScopes: null !== (GV = VV.achReleasedScopes) && void 0 !== GV ? GV : [],
          achOwnAll: null !== (FV = VV.achOwnAll) && void 0 !== FV ? FV : null
        }
      }(VV)));
      return LV.set(FV, {
        userContext: VV,
        response: iV
      }), iV.catch((VV => {
        var GV;
        ! function(VV) {
          VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
        }(VV), (null === (GV = LV.get(FV)) || void 0 === GV ? void 0 : GV.response) === iV && LV.delete(FV)
      })), iV
    }

    function OV(VV) {
      return VV.urlId ? {
        playerUrlId: VV.urlId
      } : {
        playerLowerCaseName: VV.name.toLowerCase()
      }
    }

    function tV(VV, GV) {
      oV(VV, OV(GV))
    }

    function qV(VV) {
      const {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV(VV), [IV, dV] = (0, kV.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [XV, LV] = (0, kV.useState)(0);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          LV((VV => VV + 1))
        };
        return jV.add(VV), () => {
          jV.delete(VV)
        }
      }), []), (0, kV.useEffect)((() => {
        if (null === yV || FV) return;
        let VV = !0;
        return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
          key: yV,
          userContext: GV,
          state: {
            status: "loading"
          }
        })), oV(GV, {
          playerUrlId: iV,
          playerLowerCaseName: lV,
          achScope: fV,
          achAll: KV
        }).then((FV => {
          VV && dV({
            key: yV,
            userContext: GV,
            state: {
              status: "loaded",
              response: FV
            }
          })
        })).catch((FV => {
          console.error("Failed to load player achievements", FV), VV && dV({
            key: yV,
            userContext: GV,
            state: {
              status: "failed"
            }
          })
        })), () => {
          VV = !1
        }
      }), [yV, FV, GV, XV]), IV.key === yV ? IV.state : {
        status: "loading"
      }
    }
  },
  42505: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      h: () => kV,
      l: () => KV
    });
    const kV = "Plugin|Achievements",
      iV = 8,
      lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function fV(VV) {
      return "object" === typeof VV && null !== VV && !Array.isArray(VV)
    }

    function KV(VV) {
      return fV(VV) && lV.includes(VV.achKind) ? VV : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44444: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);