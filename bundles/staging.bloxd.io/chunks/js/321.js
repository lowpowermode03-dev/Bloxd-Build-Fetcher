export const id = 321;
export const ids = [320, 321];
export const modules = {
  44942: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      e: () => VK
    });
    var pK = iK(5213),
      aK = iK(1496),
      AK = iK(42540),
      XK = iK(1368);

    function VK(KK) {
      return `AchievementDifficulty-${KK}`
    }

    function rK(KK) {
      let {
        difficulty: wK,
        labelShown: iK = !0
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), QK = pK.e.indexOf(wK) + 1;
      return (0, XK.jsxs)("span", {
        className: `AchievementDifficultyPips ${VK(wK)}`,
        children: [(0, XK.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: pK.e.map(((KK, wK) => (0, XK.jsx)("span", {
            className: wK < QK ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, KK)))
        }), (0, XK.jsx)("span", {
          className: iK ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, AK.l)(rK, wK)
        })]
      })
    }
  },
  44932: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(1368);

    function VK(KK) {
      let {
        value: wK,
        target: iK,
        compact: pK = !1
      } = KK;
      const {
        t: VK,
        selectedLanguage: rK
      } = (0, AK.C)(), QK = VK("achievements:progress", {
        value: wK.toLocaleString(rK.code),
        target: iK.toLocaleString(rK.code)
      });
      return (0, XK.jsxs)("div", {
        className: aK()("AchievementProgress", {
          Compact: pK
        }),
        children: [(0, XK.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": iK,
          "aria-valuenow": wK,
          "aria-valuetext": QK,
          children: (0, XK.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*wK/iK)}%`
            }
          })
        }), (0, XK.jsx)("span", {
          className: "AchievementProgressLabel",
          children: QK
        })]
      })
    }
  },
  44962: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(1884),
      VK = iK(42540),
      rK = iK(1368);

    function QK(KK) {
      let {
        rarity: wK,
        className: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: QK
      } = (0, AK.C)();
      return (0, rK.jsxs)("span", {
        className: aK()("AchievementRarityLabel", `AchievementRarity-${wK.tier}`, iK),
        children: [(0, rK.jsx)(XK.b, {
          name: "gem"
        }), (0, VK.v)(pK, QK.code, wK)]
      })
    }
  },
  44956: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => sK,
      c: () => UK,
      g: () => RK,
      i: () => VK,
      k: () => vK,
      l: () => cK,
      m: () => PK,
      q: () => tK,
      r: () => QK,
      u: () => jK,
      x: () => WK
    });
    var pK = iK(5213),
      aK = iK(44926),
      AK = iK(44958);

    function XK(KK) {
      var wK, iK;
      const pK = KK.filter((KK => null !== KK.unlockedAt)),
        aK = null !== (wK = pK.at(-1)) && void 0 !== wK ? wK : KK[0],
        AK = null !== (iK = KK.slice(null === aK.unlockedAt ? 0 : KK.indexOf(aK) + 1).find((KK => null === KK.unlockedAt))) && void 0 !== iK ? iK : null,
        XK = pK.filter((KK => KK.toClaim));
      return {
        key: KK[0].key,
        tiers: KK,
        face: aK,
        next: AK,
        toClaim: XK
      }
    }

    function VK(KK) {
      if (0 === KK.toClaim.length) return null;
      const wK = KK.toClaim.filter((KK => KK.claimableHere)),
        iK = wK.length > 0 ? wK : KK.toClaim;
      let pK = 0;
      for (const aK of iK) pK += aK.xp;
      return {
        keys: wK.map((KK => KK.key)),
        xp: pK,
        rewards: (0, aK.f)(iK.map((KK => KK.reward))),
        here: wK.length > 0
      }
    }

    function rK(KK) {
      let wK = null;
      for (const iK of KK.toClaim) iK.claimableHere && (null === wK || iK.unlockedAt > wK) && (wK = iK.unlockedAt);
      return wK
    }

    function QK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return UK((0, AK.q)(KK, wK, iK).filter((KK => !(0, pK.Z)(KK.definition, iK))), (0, pK.P)(wK))
    }

    function WK(KK, wK) {
      return (0, pK.U)(KK, wK).length > 0
    }

    function UK(KK, wK) {
      const iK = new Map(KK.map((KK => [KK.id, KK]))),
        pK = new Map;
      for (const AK of wK) {
        const KK = AK.ids.flatMap((KK => {
          var wK;
          return null !== (wK = iK.get(KK)) && void 0 !== wK ? wK : []
        }));
        for (const wK of AK.ids) pK.set(wK, KK)
      }
      const aK = [];
      for (const AK of KK) {
        const KK = pK.get(AK.id);
        KK ? KK[0] === AK && aK.push(XK(KK)) : aK.push(XK([AK]))
      }
      return aK
    }

    function vK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const iK = KK.scopes.filter((KK => KK !== pK.V)),
        aK = KK => {
          if (KK.scope === pK.V) return iK.length;
          const wK = iK.indexOf(KK.scope);
          return -1 === wK ? iK.length + 1 : wK
        };
      return KK.shown.sets.filter((KK => WK(KK, wK))).sort(((KK, wK) => aK(KK) - aK(wK)))
    }

    function sK(KK, wK) {
      return KK.tiers.some((KK => KK.key === wK))
    }

    function jK(KK, wK) {
      var iK;
      return null !== (iK = KK.tiers.find((KK => KK.key === wK))) && void 0 !== iK ? iK : KK.face
    }

    function tK(KK, wK) {
      return KK.tiers.filter((KK => KK !== wK))
    }

    function RK(KK, wK) {
      var iK;
      return null !== (iK = KK.find((KK => sK(KK, wK)))) && void 0 !== iK ? iK : null
    }

    function cK(KK) {
      var wK, iK;
      let pK = null;
      for (const XK of KK) {
        var aK;
        const {
          next: KK
        } = XK;
        if (!KK || !(0, AK.v)(KK)) continue;
        const wK = null === (aK = pK) || void 0 === aK ? void 0 : aK.next;
        (!wK || (0, AK.f)(KK, wK) < 0) && (pK = XK)
      }
      return null !== (wK = null === (iK = pK) || void 0 === iK ? void 0 : iK.key) && void 0 !== wK ? wK : null
    }

    function PK(KK, wK) {
      var iK, pK, aK, XK, VK;
      let QK = null;
      for (const AK of wK) {
        const KK = rK(AK);
        null !== KK && (null === QK || KK > QK.at) && (QK = {
          key: AK.key,
          at: KK
        })
      }
      if (QK) return QK.key;
      const WK = null === (iK = wK[0]) || void 0 === iK ? void 0 : iK.face.scope,
        UK = void 0 !== WK && KK.scopes.includes(WK) ? cK(wK) : null;
      if (null !== UK) return UK;
      const vK = null !== (pK = null !== (aK = null !== (XK = wK.find((KK => {
        let {
          next: wK
        } = KK;
        return null !== wK && (0, AK.v)(wK)
      }))) && void 0 !== XK ? XK : wK.find((KK => {
        let {
          next: wK
        } = KK;
        return null !== wK && !wK.hidden
      }))) && void 0 !== aK ? aK : wK.find((KK => {
        let {
          next: wK
        } = KK;
        return null !== wK
      }))) && void 0 !== pK ? pK : wK[0];
      return null !== (VK = null === vK || void 0 === vK ? void 0 : vK.key) && void 0 !== VK ? VK : null
    }
  },
  44911: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => QK,
      f: () => sK
    });
    var pK = iK(59),
      aK = iK(44918);

    function AK(KK) {
      let {
        achRarities: wK
      } = KK;
      return new Map(Object.entries(wK).map((KK => {
        let [wK, {
          achPercent: iK,
          achTier: pK
        }] = KK;
        return [wK, {
          percent: iK,
          tier: pK
        }]
      })))
    }
    var XK = iK(2018),
      VK = iK(1403),
      rK = iK(26);

    function QK() {
      const [KK, wK] = (0, pK.useState)((() => aK.achievementClientState.getSnapshot()));
      return (0, pK.useEffect)((() => (wK(aK.achievementClientState.getSnapshot()), aK.achievementClientState.subscribe((() => {
        wK(aK.achievementClientState.getSnapshot())
      })))), []), KK
    }
    const WK = new class {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = KK, this.now = wK, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      load() {
        const KK = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && KK - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = KK, this.fetchRarities().then((KK => {
          this.mocked || this.set(AK(KK))
        }), (KK => {
          console.error("Failed to load achievement rarities", KK)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(KK) {
        this.mocked = !0, this.set(AK(KK))
      }
      set(KK) {
        this.rarities = KK;
        for (const wK of this.listeners) wK()
      }
    }((async () => XK.e.makeSocialApiRequest("/social/get-achievement-rarity", await VK.userContextManager.getCurrentUserContext())));

    function UK() {
      const [KK, wK] = (0, pK.useState)((() => WK.get()));
      return (0, pK.useEffect)((() => (WK.load(), wK(WK.get()), WK.subscribe((() => {
        wK(WK.get())
      })))), []), KK
    }
    const vK = (0, pK.createContext)(null);

    function sK() {
      const KK = (0, pK.useContext)(vK),
        {
          gameState: wK
        } = (0, rK.t)(["gameState"]),
        {
          hasRecord: iK
        } = QK();
      return null !== KK && void 0 !== KK ? KK : "inGame" === wK && iK
    }
  },
  44950: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK,
      g: () => tK,
      h: () => YK,
      i: () => PK,
      m: () => cK,
      n: () => RK,
      q: () => qK
    });
    var pK = iK(59),
      aK = iK(5213),
      AK = iK(44956),
      XK = iK(42540),
      VK = iK(44958);
    const rK = 6e4,
      QK = 60 * rK,
      WK = 24 * QK;

    function UK(KK, wK) {
      const iK = KK - wK;
      return iK <= 0 ? null : iK >= WK ? {
        unit: "days",
        count: Math.floor(iK / WK)
      } : iK >= QK ? {
        unit: "hours",
        count: Math.floor(iK / QK)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(iK / rK))
      }
    }

    function vK(KK) {
      let {
        retiresAt: wK
      } = KK;
      return void 0 === wK ? null : Date.parse(wK)
    }

    function sK(KK) {
      return KK.hidesCountdown ? null : vK(KK)
    }

    function jK(KK, wK) {
      return (0, aK.Z)(KK, wK) ? null : sK(KK)
    }

    function tK(KK, wK) {
      let iK = null;
      for (const pK of KK.tiers) {
        const KK = null === pK.unlockedAt ? jK(pK.definition, wK) : null;
        null !== KK && (null === iK || KK < iK) && (iK = KK)
      }
      return iK
    }

    function RK(KK) {
      const wK = Object.values(KK.achievements).map((KK => {
        var wK;
        return null !== (wK = sK(KK)) && void 0 !== wK ? wK : Number.NaN
      }));
      return wK.length > 0 && !Number.isNaN(wK[0]) && wK.every((KK => KK === wK[0])) ? wK[0] : null
    }

    function cK(KK) {
      if (void 0 === KK.retiresAt) return null;
      const wK = void 0 === KK.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(KK.addedAt);
      return Math.max(wK, Date.parse(KK.retiresAt) - WK)
    }

    function PK(KK, wK, iK, pK) {
      let {
        definition: AK,
        unlockedAt: VK
      } = iK;
      const rK = null === VK ? jK(AK, pK) : null,
        QK = null === rK ? null : UK(rK, pK);
      if (null !== QK) return (0, XK.n)(KK, wK, QK);
      if (!(0, aK.Z)(AK, pK)) return null;
      const WK = cK(AK);
      return null === WK ? KK("achievements:limitedTime") : KK("achievements:limitedTimeOn", {
        date: (0, XK.e)(wK, WK)
      })
    }

    function uK(KK, wK, iK) {
      const pK = Object.keys(wK.achievements).filter((KK => (0, aK.Z)(wK.achievements[KK], iK))).map((iK => (0, VK.m)(KK, wK, iK))).filter((KK => null !== KK.unlockedAt)),
        XK = Object.keys(wK.counters).map((KK => ({
          counter: KK,
          ids: (0, aK.F)(wK, KK)
        })));
      return (0, AK.c)(pK, XK)
    }

    function YK(KK, wK) {
      const iK = [],
        pK = [];
      for (const aK of KK.shown.sets) {
        const XK = uK(KK, aK, wK);
        0 !== XK.length && ((0, AK.x)(aK, wK) ? iK.push(...XK) : pK.push({
          set: aK,
          badges: XK
        }))
      }
      return iK.length > 0 ? [{
        set: null,
        badges: iK
      }, ...pK] : pK
    }

    function qK(KK) {
      const [wK, iK] = (0, pK.useState)(Date.now);
      let AK = Number.POSITIVE_INFINITY;
      for (const pK of KK)
        for (const KK of Object.values(pK.achievements)) {
          const iK = (0, aK.Z)(KK, wK) ? null : vK(KK);
          AK = Math.min(AK, null !== iK && void 0 !== iK ? iK : Number.POSITIVE_INFINITY)
        }
      return (0, pK.useEffect)((() => {
        if (AK === Number.POSITIVE_INFINITY) return;
        const KK = setTimeout((() => {
          iK(Date.now())
        }), Math.min(rK, AK - wK));
        return () => {
          clearTimeout(KK)
        }
      }), [wK, AK]), wK
    }
  },
  44958: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => HK,
      e: () => jK,
      f: () => IK,
      i: () => cK,
      m: () => sK,
      n: () => RK,
      q: () => uK,
      u: () => tK,
      v: () => gK,
      y: () => YK
    });
    var pK = iK(137),
      aK = iK(5213),
      AK = iK(5207),
      XK = iK(42516),
      VK = iK(44896),
      rK = iK(42099),
      QK = iK(5192);
    const WK = new Map;

    function UK(KK) {
      let wK = WK.get(KK);
      if (!wK) {
        wK = new Map;
        for (const iK of (0, aK.P)(KK)) iK.ids.forEach(((KK, pK) => {
          wK.set(KK, {
            index: pK + 1,
            count: iK.ids.length
          })
        }));
        WK.set(KK, wK)
      }
      return wK
    }

    function vK(KK, wK) {
      var iK;
      const pK = null === (iK = wK.progress) || void 0 === iK ? void 0 : iK.counter;
      return KK.scope === aK.V && void 0 !== pK && aK.w.includes(pK)
    }

    function sK(KK, wK, iK) {
      var VK, rK, QK, WK;
      const sK = wK.achievements[iK],
        jK = (0, AK.e)(wK.scope, iK),
        tK = Object.hasOwn(KK.unlocks, jK) ? KK.unlocks[jK] : null,
        RK = KK.unclaimed.includes(jK),
        cK = null !== (VK = null === (rK = sK.progress) || void 0 === rK ? void 0 : rK.target) && void 0 !== VK ? VK : 0,
        PK = sK.progress && (0, AK.e)(wK.scope, sK.progress.counter),
        uK = PK && Object.hasOwn(KK.counters, PK) ? KK.counters[PK] : 0,
        YK = void 0 !== KK.otherPlayer,
        qK = !YK && null === tK && void 0 !== sK.progress && cK > 1;
      return {
        key: jK,
        scope: wK.scope,
        id: iK,
        definition: sK,
        difficulty: (0, aK.E)(sK),
        xp: (0, aK.Q)(sK),
        unlockedAt: tK,
        undated: YK && null !== tK,
        toClaim: RK,
        claimableHere: RK && XK.e.isClaimableIn(jK, KK.rewardScopes),
        reward: XK.e.getReward(jK),
        progress: qK ? {
          value: Math.min(uK, cK),
          target: cK
        } : null,
        tier: null !== (QK = UK(wK).get(iK)) && void 0 !== QK ? QK : null,
        hidden: null === tK && !0 === sK.secret,
        meta: vK(wK, sK),
        progressLimit: (0, aK.I)(wK, sK),
        companion: null === tK ? null : null !== (WK = (0, pK.b)(KK.companions, jK)) && void 0 !== WK ? WK : null,
        countsIn: (0, aK.B)(wK, iK),
        countsInMaxPerMinute: (0, aK.J)(wK, sK)
      }
    }

    function jK(KK, wK, iK) {
      var aK, AK;
      const QK = (0, pK.f)();
      for (const pK of wK.achUnlocked) QK[pK] = 0;
      return {
        hasRecord: !0,
        releasedScopes: iK,
        shown: (0, VK.e)(XK.e, iK).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: QK,
        claims: QK,
        counters: (0, pK.f)(),
        xp: null !== (aK = KK.achXp) && void 0 !== aK ? aK : 0,
        level: (0, rK.f)(null !== (AK = KK.achXp) && void 0 !== AK ? AK : 0),
        unclaimed: [],
        claimable: [],
        showcase: KK.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, pK.f)(),
        otherPlayer: {
          secrets: wK.achSecrets
        }
      }
    }

    function tK(KK, wK) {
      var iK, aK, AK;
      return null !== (iK = (0, pK.b)(null !== (aK = null === (AK = KK.otherPlayer) || void 0 === AK ? void 0 : AK.secrets) && void 0 !== aK ? aK : {}, wK)) && void 0 !== iK ? iK : 0
    }

    function RK(KK) {
      const wK = new Map;
      for (const {
          definition: pK
        }
        of KK) {
        var iK;
        if (pK.hint) wK.set(pK.hint, (null !== (iK = wK.get(pK.hint)) && void 0 !== iK ? iK : 0) + 1)
      }
      return [...wK]
    }

    function cK(KK, wK) {
      const iK = (0, AK.j)(wK),
        pK = iK && KK.shown.getAchievementSet(iK.scope);
      return pK && Object.hasOwn(pK.achievements, iK.name) ? sK(KK, pK, iK.name) : null
    }

    function PK(KK, wK) {
      return (0, QK.f)(wK) || Object.hasOwn(KK.unlocks, wK)
    }

    function uK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(wK.achievements).map((iK => sK(KK, wK, iK))).filter((wK => PK(KK, wK.key) && (!(0, aK.Z)(wK.definition, iK) || null !== wK.unlockedAt)))
    }

    function YK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        pK = 0,
        XK = 0,
        VK = 0;
      const rK = [];
      for (const QK of (0, aK.U)(wK, iK)) {
        const iK = (0, AK.e)(wK.scope, QK);
        if (!PK(KK, iK)) continue;
        rK.push(QK);
        const WK = (0, aK.Q)(wK.achievements[QK]);
        VK += WK, Object.hasOwn(KK.unlocks, iK) && (pK++, XK += Object.hasOwn(KK.claims, iK) ? WK : 0)
      }
      return pK = Math.min(rK.length, pK + tK(KK, wK.scope)), {
        scope: wK.scope,
        unlocked: pK,
        total: rK.length,
        toClaim: KK.unclaimed.filter((KK => {
          const iK = (0, AK.j)(KK);
          return (null === iK || void 0 === iK ? void 0 : iK.scope) === wK.scope && rK.includes(iK.name)
        })).length,
        earnedXp: XK,
        totalXp: VK,
        fraction: 0 === rK.length ? 0 : pK / rK.length,
        mastered: rK.length > 0 && pK === rK.length
      }
    }

    function qK(KK) {
      return null === KK.progress ? 0 : KK.progress.value / KK.progress.target
    }

    function gK(KK) {
      return null === KK.unlockedAt && !KK.hidden && !(0, aK.Z)(KK.definition) && null !== KK.progress && KK.progress.value > 0
    }

    function IK(KK, wK) {
      return qK(wK) - qK(KK) || KK.xp - wK.xp
    }
    const LK = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function HK(KK) {
      let wK = KK,
        iK = "";
      for (const [pK, aK] of LK)
        for (; wK >= pK;) iK += aK, wK -= pK;
      return iK
    }
  },
  42552: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      getPlayerAchievementsRequest: () => qK,
      invalidatePlayerAchievements: () => tK,
      prefetchPlayerAchievements: () => gK,
      usePlayerAchievements: () => IK
    });
    var pK = iK(59),
      aK = iK(2255),
      AK = iK.n(aK),
      XK = iK(414),
      VK = iK(430),
      rK = iK(2512),
      QK = iK(2018),
      WK = iK(2277),
      UK = iK(2273),
      vK = iK(1397);
    const sK = new(AK())({
        ttl: 6e4,
        max: 100
      }),
      jK = new Set;

    function tK() {
      sK.clear();
      for (const KK of jK) KK()
    }

    function RK(KK) {
      var wK, iK, pK;
      return `${null!==(wK=KK.playerUrlId)&&void 0!==wK?wK:""}|${null!==(iK=KK.playerLowerCaseName)&&void 0!==iK?iK:""}|${null!==(pK=KK.achScope)&&void 0!==pK?pK:""}|${!0===KK.achAll}`
    }
    const cK = new Set([420, 435]),
      PK = new WeakSet;
    const uK = 1500;

    function YK(KK, wK) {
      const iK = RK(wK),
        pK = sK.get(iK);
      if ((null === pK || void 0 === pK ? void 0 : pK.userContext) === KK) return pK.response;
      const aK = async function(KK, wK) {
        try {
          return await KK()
        } catch (pK) {
          var iK;
          if (!(pK instanceof XK.b) || 429 !== pK.httpCode) throw pK;
          if (await (0, VK.Q)((0, WK.g)(Math.max(uK, null !== (iK = pK.retryAfterMs) && void 0 !== iK ? iK : 0))), !wK()) throw PK.add(pK), pK;
          return KK()
        }
      }((() => QK.e.makeSocialApiRequest("/social/get-player-achievements", KK, wK)), (() => {
        var KK;
        return (null === (KK = sK.get(iK)) || void 0 === KK ? void 0 : KK.response) === aK
      })).then((KK => function(KK) {
        var wK, iK;
        return null === KK.achView ? KK : {
          ...KK,
          achReleasedScopes: null !== (wK = KK.achReleasedScopes) && void 0 !== wK ? wK : [],
          achOwnAll: null !== (iK = KK.achOwnAll) && void 0 !== iK ? iK : null
        }
      }(KK)));
      return sK.set(iK, {
        userContext: KK,
        response: aK
      }), aK.catch((KK => {
        var wK;
        ! function(KK) {
          KK instanceof XK.b && cK.has(KK.httpCode) || KK instanceof Error && PK.has(KK) || (0, rK.reportClientError)("uncaught", KK, `achievements_${(0,UK.i)(KK)}`)
        }(KK), (null === (wK = sK.get(iK)) || void 0 === wK ? void 0 : wK.response) === aK && sK.delete(iK)
      })), aK
    }

    function qK(KK) {
      return KK.urlId ? {
        playerUrlId: KK.urlId
      } : {
        playerLowerCaseName: KK.name.toLowerCase()
      }
    }

    function gK(KK, wK) {
      YK(KK, qK(wK))
    }

    function IK(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, vK.c)(), aK = null === KK || void 0 === KK ? void 0 : KK.playerUrlId, AK = null === KK || void 0 === KK ? void 0 : KK.playerLowerCaseName, XK = null === KK || void 0 === KK ? void 0 : KK.achScope, VK = null === KK || void 0 === KK ? void 0 : KK.achAll, rK = KK && RK(KK), [QK, WK] = (0, pK.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [UK, sK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        const KK = () => {
          sK((KK => KK + 1))
        };
        return jK.add(KK), () => {
          jK.delete(KK)
        }
      }), []), (0, pK.useEffect)((() => {
        if (null === rK || iK) return;
        let KK = !0;
        return WK((KK => KK.key === rK && KK.userContext === wK && "loaded" === KK.state.status ? KK : {
          key: rK,
          userContext: wK,
          state: {
            status: "loading"
          }
        })), YK(wK, {
          playerUrlId: aK,
          playerLowerCaseName: AK,
          achScope: XK,
          achAll: VK
        }).then((iK => {
          KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "loaded",
              response: iK
            }
          })
        })).catch((iK => {
          console.error("Failed to load player achievements", iK), KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "failed"
            }
          })
        })), () => {
          KK = !1
        }
      }), [rK, iK, wK, UK]), QK.key === rK ? QK.state : {
        status: "loading"
      }
    }
  },
  42949: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      f: () => pK,
      i: () => VK
    });
    const pK = "Plugin|Achievements",
      aK = 8,
      AK = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function XK(KK) {
      return "object" === typeof KK && null !== KK && !Array.isArray(KK)
    }

    function VK(KK) {
      return XK(KK) && AK.includes(KK.achKind) ? KK : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44935: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);