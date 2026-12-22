export const id = 316;
export const ids = [315, 316];
export const modules = {
  44543: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => pF
    });
    var EF = yF(4427),
      VF = yF(1469),
      UF = yF(42075),
      ZF = yF(1343);

    function pF(FF) {
      return `AchievementDifficulty-${FF}`
    }

    function uF(FF) {
      let {
        difficulty: LF,
        labelShown: yF = !0
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), HF = EF.e.indexOf(LF) + 1;
      return (0, ZF.jsxs)("span", {
        className: `AchievementDifficultyPips ${pF(LF)}`,
        children: [(0, ZF.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: EF.e.map(((FF, LF) => (0, ZF.jsx)("span", {
            className: LF < HF ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, FF)))
        }), (0, ZF.jsx)("span", {
          className: yF ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, UF.m)(uF, LF)
        })]
      })
    }
  },
  44533: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1343);

    function pF(FF) {
      let {
        value: LF,
        target: yF,
        compact: EF = !1
      } = FF;
      const {
        t: pF,
        selectedLanguage: uF
      } = (0, UF.H)(), HF = pF("achievements:progress", {
        value: LF.toLocaleString(uF.code),
        target: yF.toLocaleString(uF.code)
      });
      return (0, ZF.jsxs)("div", {
        className: VF()("AchievementProgress", {
          Compact: EF
        }),
        children: [(0, ZF.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": yF,
          "aria-valuenow": LF,
          "aria-valuetext": HF,
          children: (0, ZF.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*LF/yF)}%`
            }
          })
        }), (0, ZF.jsx)("span", {
          className: "AchievementProgressLabel",
          children: HF
        })]
      })
    }
  },
  44568: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1824),
      pF = yF(42075),
      uF = yF(1343);

    function HF(FF) {
      let {
        rarity: LF,
        className: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: HF
      } = (0, UF.H)();
      return (0, uF.jsxs)("span", {
        className: VF()("AchievementRarityLabel", `AchievementRarity-${LF.tier}`, yF),
        children: [(0, uF.jsx)(ZF.b, {
          name: "gem"
        }), (0, pF.x)(EF, HF.code, LF)]
      })
    }
  },
  44553: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => NF,
      c: () => CF,
      d: () => rF,
      f: () => eF,
      i: () => pF,
      l: () => AF,
      p: () => bF,
      q: () => vF,
      t: () => GF,
      w: () => HF,
      x: () => JF
    });
    var EF = yF(4427),
      VF = yF(44517),
      UF = yF(44561);

    function ZF(FF) {
      var LF, yF;
      const EF = FF.filter((FF => null !== FF.unlockedAt)),
        VF = null !== (LF = EF.at(-1)) && void 0 !== LF ? LF : FF[0],
        UF = null !== (yF = FF.slice(null === VF.unlockedAt ? 0 : FF.indexOf(VF) + 1).find((FF => null === FF.unlockedAt))) && void 0 !== yF ? yF : null,
        ZF = EF.filter((FF => FF.toClaim));
      return {
        key: FF[0].key,
        tiers: FF,
        face: VF,
        next: UF,
        toClaim: ZF
      }
    }

    function pF(FF) {
      if (0 === FF.toClaim.length) return null;
      const LF = FF.toClaim.filter((FF => FF.claimableHere)),
        yF = LF.length > 0 ? LF : FF.toClaim;
      let EF = 0;
      for (const VF of yF) EF += VF.xp;
      return {
        keys: LF.map((FF => FF.key)),
        xp: EF,
        rewards: (0, VF.j)(yF.map((FF => FF.reward))),
        here: LF.length > 0
      }
    }

    function uF(FF) {
      let LF = null;
      for (const yF of FF.toClaim) yF.claimableHere && (null === LF || yF.unlockedAt > LF) && (LF = yF.unlockedAt);
      return LF
    }

    function HF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return rF((0, UF.o)(FF, LF, yF).filter((FF => !(0, EF.sb)(FF.definition, yF))), (0, EF.jb)(LF))
    }

    function NF(FF, LF) {
      return (0, EF.ob)(FF, LF).length > 0
    }

    function rF(FF, LF) {
      const yF = new Map(FF.map((FF => [FF.id, FF]))),
        EF = new Map;
      for (const UF of LF) {
        const FF = UF.ids.flatMap((FF => {
          var LF;
          return null !== (LF = yF.get(FF)) && void 0 !== LF ? LF : []
        }));
        for (const LF of UF.ids) EF.set(LF, FF)
      }
      const VF = [];
      for (const UF of FF) {
        const FF = EF.get(UF.id);
        FF ? FF[0] === UF && VF.push(ZF(FF)) : VF.push(ZF([UF]))
      }
      return VF
    }

    function AF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const yF = FF.scopes.filter((FF => FF !== EF.pb)),
        VF = FF => {
          if (FF.scope === EF.pb) return yF.length;
          const LF = yF.indexOf(FF.scope);
          return -1 === LF ? yF.length + 1 : LF
        };
      return FF.shown.sets.filter((FF => NF(FF, LF))).sort(((FF, LF) => VF(FF) - VF(LF)))
    }

    function CF(FF, LF) {
      return FF.tiers.some((FF => FF.key === LF))
    }

    function JF(FF, LF) {
      var yF;
      return null !== (yF = FF.tiers.find((FF => FF.key === LF))) && void 0 !== yF ? yF : FF.face
    }

    function GF(FF, LF) {
      return FF.tiers.filter((FF => FF !== LF))
    }

    function eF(FF, LF) {
      var yF;
      return null !== (yF = FF.find((FF => CF(FF, LF)))) && void 0 !== yF ? yF : null
    }

    function bF(FF) {
      var LF, yF;
      let EF = null;
      for (const ZF of FF) {
        var VF;
        const {
          next: FF
        } = ZF;
        if (!FF || !(0, UF.u)(FF)) continue;
        const LF = null === (VF = EF) || void 0 === VF ? void 0 : VF.next;
        (!LF || (0, UF.f)(FF, LF) < 0) && (EF = ZF)
      }
      return null !== (LF = null === (yF = EF) || void 0 === yF ? void 0 : yF.key) && void 0 !== LF ? LF : null
    }

    function vF(FF, LF) {
      var yF, EF, VF, ZF, pF;
      let HF = null;
      for (const UF of LF) {
        const FF = uF(UF);
        null !== FF && (null === HF || FF > HF.at) && (HF = {
          key: UF.key,
          at: FF
        })
      }
      if (HF) return HF.key;
      const NF = null === (yF = LF[0]) || void 0 === yF ? void 0 : yF.face.scope,
        rF = void 0 !== NF && FF.scopes.includes(NF) ? bF(LF) : null;
      if (null !== rF) return rF;
      const AF = null !== (EF = null !== (VF = null !== (ZF = LF.find((FF => {
        let {
          next: LF
        } = FF;
        return null !== LF && (0, UF.u)(LF)
      }))) && void 0 !== ZF ? ZF : LF.find((FF => {
        let {
          next: LF
        } = FF;
        return null !== LF && !LF.hidden
      }))) && void 0 !== VF ? VF : LF.find((FF => {
        let {
          next: LF
        } = FF;
        return null !== LF
      }))) && void 0 !== EF ? EF : LF[0];
      return null !== (pF = null === AF || void 0 === AF ? void 0 : AF.key) && void 0 !== pF ? pF : null
    }
  },
  44509: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      c: () => HF,
      g: () => CF
    });
    var EF = yF(70),
      VF = yF(44512);

    function UF(FF) {
      let {
        achRarities: LF
      } = FF;
      return new Map(Object.entries(LF).map((FF => {
        let [LF, {
          achPercent: yF,
          achTier: EF
        }] = FF;
        return [LF, {
          percent: yF,
          tier: EF
        }]
      })))
    }
    var ZF = yF(1984),
      pF = yF(1379),
      uF = yF(15);

    function HF() {
      const [FF, LF] = (0, EF.useState)((() => VF.achievementClientState.getSnapshot()));
      return (0, EF.useEffect)((() => (LF(VF.achievementClientState.getSnapshot()), VF.achievementClientState.subscribe((() => {
        LF(VF.achievementClientState.getSnapshot())
      })))), []), FF
    }
    const NF = new class {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = FF, this.now = LF, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      load() {
        const FF = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && FF - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = FF, this.fetchRarities().then((FF => {
          this.mocked || this.set(UF(FF))
        }), (FF => {
          console.error("Failed to load achievement rarities", FF)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(FF) {
        this.mocked = !0, this.set(UF(FF))
      }
      set(FF) {
        this.rarities = FF;
        for (const LF of this.listeners) LF()
      }
    }((async () => ZF.b.makeSocialApiRequest("/social/get-achievement-rarity", await pF.userContextManager.getCurrentUserContext())));

    function rF() {
      const [FF, LF] = (0, EF.useState)((() => NF.get()));
      return (0, EF.useEffect)((() => (NF.load(), LF(NF.get()), NF.subscribe((() => {
        LF(NF.get())
      })))), []), FF
    }
    const AF = (0, EF.createContext)(null);

    function CF() {
      const FF = (0, EF.useContext)(AF),
        {
          gameState: LF
        } = (0, uF.k)(["gameState"]),
        {
          hasRecord: yF
        } = HF();
      return null !== FF && void 0 !== FF ? FF : "inGame" === LF && yF
    }
  },
  44548: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => GF,
      l: () => MF,
      n: () => vF,
      q: () => bF,
      u: () => eF,
      x: () => wF
    });
    var EF = yF(70),
      VF = yF(4427),
      UF = yF(44553),
      ZF = yF(42075),
      pF = yF(44561);
    const uF = 6e4,
      HF = 60 * uF,
      NF = 24 * HF;

    function rF(FF, LF) {
      const yF = FF - LF;
      return yF <= 0 ? null : yF >= NF ? {
        unit: "days",
        count: Math.floor(yF / NF)
      } : yF >= HF ? {
        unit: "hours",
        count: Math.floor(yF / HF)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(yF / uF))
      }
    }

    function AF(FF) {
      let {
        retiresAt: LF
      } = FF;
      return void 0 === LF ? null : Date.parse(LF)
    }

    function CF(FF) {
      return FF.hidesCountdown ? null : AF(FF)
    }

    function JF(FF, LF) {
      return (0, VF.sb)(FF, LF) ? null : CF(FF)
    }

    function GF(FF, LF) {
      let yF = null;
      for (const EF of FF.tiers) {
        const FF = null === EF.unlockedAt ? JF(EF.definition, LF) : null;
        null !== FF && (null === yF || FF < yF) && (yF = FF)
      }
      return yF
    }

    function eF(FF) {
      const LF = Object.values(FF.achievements).map((FF => {
        var LF;
        return null !== (LF = CF(FF)) && void 0 !== LF ? LF : Number.NaN
      }));
      return LF.length > 0 && !Number.isNaN(LF[0]) && LF.every((FF => FF === LF[0])) ? LF[0] : null
    }

    function bF(FF) {
      if (void 0 === FF.retiresAt) return null;
      const LF = void 0 === FF.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(FF.addedAt);
      return Math.max(LF, Date.parse(FF.retiresAt) - NF)
    }

    function vF(FF, LF, yF, EF) {
      let {
        definition: UF,
        unlockedAt: pF
      } = yF;
      const uF = null === pF ? JF(UF, EF) : null,
        HF = null === uF ? null : rF(uF, EF);
      if (null !== HF) return (0, ZF.p)(FF, LF, HF);
      if (!(0, VF.sb)(UF, EF)) return null;
      const NF = bF(UF);
      return null === NF ? FF("achievements:limitedTime") : FF("achievements:limitedTimeOn", {
        date: (0, ZF.e)(LF, NF)
      })
    }

    function QF(FF, LF, yF) {
      const EF = Object.keys(LF.achievements).filter((FF => (0, VF.sb)(LF.achievements[FF], yF))).map((yF => (0, pF.i)(FF, LF, yF))).filter((FF => null !== FF.unlockedAt)),
        ZF = Object.keys(LF.counters).map((FF => ({
          counter: FF,
          ids: (0, VF.W)(LF, FF)
        })));
      return (0, UF.d)(EF, ZF)
    }

    function MF(FF, LF) {
      const yF = [],
        EF = [];
      for (const VF of FF.shown.sets) {
        const ZF = QF(FF, VF, LF);
        0 !== ZF.length && ((0, UF.A)(VF, LF) ? yF.push(...ZF) : EF.push({
          set: VF,
          badges: ZF
        }))
      }
      return yF.length > 0 ? [{
        set: null,
        badges: yF
      }, ...EF] : EF
    }

    function wF(FF) {
      const [LF, yF] = (0, EF.useState)(Date.now);
      let UF = Number.POSITIVE_INFINITY;
      for (const EF of FF)
        for (const FF of Object.values(EF.achievements)) {
          const yF = (0, VF.sb)(FF, LF) ? null : AF(FF);
          UF = Math.min(UF, null !== yF && void 0 !== yF ? yF : Number.POSITIVE_INFINITY)
        }
      return (0, EF.useEffect)((() => {
        if (UF === Number.POSITIVE_INFINITY) return;
        const FF = setTimeout((() => {
          yF(Date.now())
        }), Math.min(uF, UF - LF));
        return () => {
          clearTimeout(FF)
        }
      }), [LF, UF]), LF
    }
  },
  44561: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => JF,
      f: () => RF,
      h: () => bF,
      i: () => CF,
      k: () => eF,
      o: () => QF,
      s: () => GF,
      u: () => aF,
      v: () => MF,
      w: () => gF
    });
    var EF = yF(144),
      VF = yF(4427),
      UF = yF(4422),
      ZF = yF(42056),
      pF = yF(44493),
      uF = yF(41653),
      HF = yF(4413);
    const NF = new Map;

    function rF(FF) {
      let LF = NF.get(FF);
      if (!LF) {
        LF = new Map;
        for (const yF of (0, VF.jb)(FF)) yF.ids.forEach(((FF, EF) => {
          LF.set(FF, {
            index: EF + 1,
            count: yF.ids.length
          })
        }));
        NF.set(FF, LF)
      }
      return LF
    }

    function AF(FF, LF) {
      var yF;
      const EF = null === (yF = LF.progress) || void 0 === yF ? void 0 : yF.counter;
      return FF.scope === VF.pb && void 0 !== EF && VF.I.includes(EF)
    }

    function CF(FF, LF, yF) {
      var pF, uF, HF, NF;
      const CF = LF.achievements[yF],
        JF = (0, UF.d)(LF.scope, yF),
        GF = Object.hasOwn(FF.unlocks, JF) ? FF.unlocks[JF] : null,
        eF = FF.unclaimed.includes(JF),
        bF = null !== (pF = null === (uF = CF.progress) || void 0 === uF ? void 0 : uF.target) && void 0 !== pF ? pF : 0,
        vF = CF.progress && (0, UF.d)(LF.scope, CF.progress.counter),
        QF = vF && Object.hasOwn(FF.counters, vF) ? FF.counters[vF] : 0,
        MF = void 0 !== FF.otherPlayer,
        wF = !MF && null === GF && void 0 !== CF.progress && bF > 1;
      return {
        key: JF,
        scope: LF.scope,
        id: yF,
        definition: CF,
        difficulty: (0, VF.U)(CF),
        xp: (0, VF.nb)(CF),
        unlockedAt: GF,
        undated: MF && null !== GF,
        toClaim: eF,
        claimableHere: eF && ZF.d.isClaimableIn(JF, FF.rewardScopes),
        reward: ZF.d.getReward(JF),
        progress: wF ? {
          value: Math.min(QF, bF),
          target: bF
        } : null,
        tier: null !== (HF = rF(LF).get(yF)) && void 0 !== HF ? HF : null,
        hidden: null === GF && !0 === CF.secret,
        meta: AF(LF, CF),
        progressLimit: (0, VF.X)(LF, CF),
        companion: null === GF ? null : null !== (NF = (0, EF.b)(FF.companions, JF)) && void 0 !== NF ? NF : null,
        countsIn: (0, VF.R)(LF, yF),
        countsInMaxPerMinute: (0, VF._)(LF, CF)
      }
    }

    function JF(FF, LF, yF) {
      var VF, UF;
      const HF = (0, EF.e)();
      for (const EF of LF.achUnlocked) HF[EF] = 0;
      return {
        hasRecord: !0,
        releasedScopes: yF,
        shown: (0, pF.c)(ZF.d, yF).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: HF,
        claims: HF,
        counters: (0, EF.e)(),
        xp: null !== (VF = FF.achXp) && void 0 !== VF ? VF : 0,
        level: (0, uF.j)(null !== (UF = FF.achXp) && void 0 !== UF ? UF : 0),
        unclaimed: [],
        claimable: [],
        showcase: FF.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, EF.e)(),
        otherPlayer: {
          secrets: LF.achSecrets
        }
      }
    }

    function GF(FF, LF) {
      var yF, VF, UF;
      return null !== (yF = (0, EF.b)(null !== (VF = null === (UF = FF.otherPlayer) || void 0 === UF ? void 0 : UF.secrets) && void 0 !== VF ? VF : {}, LF)) && void 0 !== yF ? yF : 0
    }

    function eF(FF) {
      const LF = new Map;
      for (const {
          definition: EF
        }
        of FF) {
        var yF;
        if (EF.hint) LF.set(EF.hint, (null !== (yF = LF.get(EF.hint)) && void 0 !== yF ? yF : 0) + 1)
      }
      return [...LF]
    }

    function bF(FF, LF) {
      const yF = (0, UF.h)(LF),
        EF = yF && FF.shown.getAchievementSet(yF.scope);
      return EF && Object.hasOwn(EF.achievements, yF.name) ? CF(FF, EF, yF.name) : null
    }

    function vF(FF, LF) {
      return (0, HF.e)(LF) || Object.hasOwn(FF.unlocks, LF)
    }

    function QF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(LF.achievements).map((yF => CF(FF, LF, yF))).filter((LF => vF(FF, LF.key) && (!(0, VF.sb)(LF.definition, yF) || null !== LF.unlockedAt)))
    }

    function MF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        EF = 0,
        ZF = 0,
        pF = 0;
      const uF = [];
      for (const HF of (0, VF.ob)(LF, yF)) {
        const yF = (0, UF.d)(LF.scope, HF);
        if (!vF(FF, yF)) continue;
        uF.push(HF);
        const NF = (0, VF.nb)(LF.achievements[HF]);
        pF += NF, Object.hasOwn(FF.unlocks, yF) && (EF++, ZF += Object.hasOwn(FF.claims, yF) ? NF : 0)
      }
      return EF = Math.min(uF.length, EF + GF(FF, LF.scope)), {
        scope: LF.scope,
        unlocked: EF,
        total: uF.length,
        toClaim: FF.unclaimed.filter((FF => {
          const yF = (0, UF.h)(FF);
          return (null === yF || void 0 === yF ? void 0 : yF.scope) === LF.scope && uF.includes(yF.name)
        })).length,
        earnedXp: ZF,
        totalXp: pF,
        fraction: 0 === uF.length ? 0 : EF / uF.length,
        mastered: uF.length > 0 && EF === uF.length
      }
    }

    function wF(FF) {
      return null === FF.progress ? 0 : FF.progress.value / FF.progress.target
    }

    function aF(FF) {
      return null === FF.unlockedAt && !FF.hidden && !(0, VF.sb)(FF.definition) && null !== FF.progress && FF.progress.value > 0
    }

    function RF(FF, LF) {
      return wF(LF) - wF(FF) || FF.xp - LF.xp
    }
    const qF = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function gF(FF) {
      let LF = FF,
        yF = "";
      for (const [EF, VF] of qF)
        for (; LF >= EF;) yF += VF, LF -= EF;
      return yF
    }
  },
  42083: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      getPlayerAchievementsRequest: () => wF,
      invalidatePlayerAchievements: () => GF,
      prefetchPlayerAchievements: () => aF,
      usePlayerAchievements: () => RF
    });
    var EF = yF(70),
      VF = yF(2218),
      UF = yF.n(VF),
      ZF = yF(683),
      pF = yF(698),
      uF = yF(2426),
      HF = yF(1984),
      NF = yF(2235),
      rF = yF(2232),
      AF = yF(1374);
    const CF = new(UF())({
        ttl: 6e4,
        max: 100
      }),
      JF = new Set;

    function GF() {
      CF.clear();
      for (const FF of JF) FF()
    }

    function eF(FF) {
      var LF, yF, EF;
      return `${null!==(LF=FF.playerUrlId)&&void 0!==LF?LF:""}|${null!==(yF=FF.playerLowerCaseName)&&void 0!==yF?yF:""}|${null!==(EF=FF.achScope)&&void 0!==EF?EF:""}|${!0===FF.achAll}`
    }
    const bF = new Set([420, 435]),
      vF = new WeakSet;
    const QF = 1500;

    function MF(FF, LF) {
      const yF = eF(LF),
        EF = CF.get(yF);
      if ((null === EF || void 0 === EF ? void 0 : EF.userContext) === FF) return EF.response;
      const VF = async function(FF, LF) {
        try {
          return await FF()
        } catch (EF) {
          var yF;
          if (!(EF instanceof ZF.d) || 429 !== EF.httpCode) throw EF;
          if (await (0, pF.M)((0, NF.g)(Math.max(QF, null !== (yF = EF.retryAfterMs) && void 0 !== yF ? yF : 0))), !LF()) throw vF.add(EF), EF;
          return FF()
        }
      }((() => HF.b.makeSocialApiRequest("/social/get-player-achievements", FF, LF)), (() => {
        var FF;
        return (null === (FF = CF.get(yF)) || void 0 === FF ? void 0 : FF.response) === VF
      })).then((FF => function(FF) {
        var LF, yF;
        return null === FF.achView ? FF : {
          ...FF,
          achReleasedScopes: null !== (LF = FF.achReleasedScopes) && void 0 !== LF ? LF : [],
          achOwnAll: null !== (yF = FF.achOwnAll) && void 0 !== yF ? yF : null
        }
      }(FF)));
      return CF.set(yF, {
        userContext: FF,
        response: VF
      }), VF.catch((FF => {
        var LF;
        ! function(FF) {
          FF instanceof ZF.d && bF.has(FF.httpCode) || FF instanceof Error && vF.has(FF) || (0, uF.reportClientError)("uncaught", FF, `achievements_${(0,rF.h)(FF)}`)
        }(FF), (null === (LF = CF.get(yF)) || void 0 === LF ? void 0 : LF.response) === VF && CF.delete(yF)
      })), VF
    }

    function wF(FF) {
      return FF.urlId ? {
        playerUrlId: FF.urlId
      } : {
        playerLowerCaseName: FF.name.toLowerCase()
      }
    }

    function aF(FF, LF) {
      MF(FF, wF(LF))
    }

    function RF(FF) {
      const {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, AF.e)(), VF = null === FF || void 0 === FF ? void 0 : FF.playerUrlId, UF = null === FF || void 0 === FF ? void 0 : FF.playerLowerCaseName, ZF = null === FF || void 0 === FF ? void 0 : FF.achScope, pF = null === FF || void 0 === FF ? void 0 : FF.achAll, uF = FF && eF(FF), [HF, NF] = (0, EF.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [rF, CF] = (0, EF.useState)(0);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          CF((FF => FF + 1))
        };
        return JF.add(FF), () => {
          JF.delete(FF)
        }
      }), []), (0, EF.useEffect)((() => {
        if (null === uF || yF) return;
        let FF = !0;
        return NF((FF => FF.key === uF && FF.userContext === LF && "loaded" === FF.state.status ? FF : {
          key: uF,
          userContext: LF,
          state: {
            status: "loading"
          }
        })), MF(LF, {
          playerUrlId: VF,
          playerLowerCaseName: UF,
          achScope: ZF,
          achAll: pF
        }).then((yF => {
          FF && NF({
            key: uF,
            userContext: LF,
            state: {
              status: "loaded",
              response: yF
            }
          })
        })).catch((yF => {
          console.error("Failed to load player achievements", yF), FF && NF({
            key: uF,
            userContext: LF,
            state: {
              status: "failed"
            }
          })
        })), () => {
          FF = !1
        }
      }), [uF, yF, LF, rF]), HF.key === uF ? HF.state : {
        status: "loading"
      }
    }
  },
  42600: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      f: () => EF,
      j: () => pF
    });
    const EF = "Plugin|Achievements",
      VF = 8,
      UF = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function ZF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function pF(FF) {
      return ZF(FF) && UF.includes(FF.achKind) ? FF : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44541: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);